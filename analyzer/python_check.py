"""Parse source from stdin only. Never import, run or write project code."""
import ast, builtins, difflib, json, keyword, pathlib, re, symtable, sys
CAT=json.loads(pathlib.Path(__file__).with_name('python-members.json').read_text(encoding='utf-8'))['members']
BUILTINS=set(dir(builtins))|{'__file__','__name__','__package__','__spec__','__builtins__','__cached__','__loader__','__annotations__','__doc__'}
KEYWORDS=set(keyword.kwlist)|{'match','case'}

def closest(name, options):
    opts=[x for x in options if isinstance(x,str) and x!=name and not x.startswith('_')]
    return difflib.get_close_matches(name, sorted(set(opts)), n=3, cutoff=.72 if len(name)>3 else .8)

def analyze(text):
    out=[]; lines=text.splitlines(); seen=set()
    def column(row, byte):
        s=lines[row] if 0<=row<len(lines) else ''
        return len(s.encode('utf-8')[:byte].decode('utf-8','ignore').encode('utf-16-le'))//2
    def emit(node, code, msg, why, fix=None, *, col=None, end=None, confidence='Likely — review saved code'):
        row=max(0,(getattr(node,'lineno',1) or 1)-1); pos=column(row,getattr(node,'col_offset',0)) if col is None else col
        stop=column(row,getattr(node,'end_col_offset',getattr(node,'col_offset',0)+1)) if end is None else end
        if getattr(node,'end_lineno',row+1)!=row+1 and end is None:stop=pos+1
        key=(row,pos,code,msg)
        if key in seen or len(out)>=150:return
        seen.add(key)
        d={'line':row,'column':pos,'endLine':row,'endColumn':max(pos+1,stop),'severity':1,'kind':'predicted','source':'ProblemDelta Python AST','code':code,'language':'python','message':msg,'detail':why,'specific':{'why':why,'steps':['Review the highlighted expression and the suggested correction.'],'verify':'Save the correction and rerun the relevant check or test.','confidence':confidence}}
        if fix:d['localFixes']=[{'line':row,'start':pos,'end':stop,'expected':fix[0],'replacement':fix[1],'label':fix[2],'confidence':confidence}]
        out.append(d)
    def syntax_error(e):
        row=max(0,(e.lineno or 1)-1); line=lines[row] if row<len(lines) else ''; pos=max(0,(e.offset or 1)-1); node=ast.Pass(lineno=row+1,col_offset=pos,end_col_offset=pos+1,end_lineno=row+1)
        m=re.match(r'\s*([A-Za-z_]\w*)\b',line)
        if m and m[1] not in KEYWORDS:
            token=m[1]; candidates=closest(token,KEYWORDS)
            # Validate replacement using Python's parser; do not guess arbitrary text.
            for cand in candidates:
                patched=lines[:];patched[row]=line[:m.start(1)]+cand+line[m.end(1):]
                try:ast.parse('\n'.join(patched))
                except SyntaxError:continue
                emit(node,'PD-PY-KEYWORD',f"SyntaxError: '{token}' is not a Python keyword. Did you mean '{cand}'?",f"'{token}' is invalid in this statement. Replacing it with '{cand}' makes the source parse.",(token,cand,f"Replace '{token}' with '{cand}'"),col=m.start(1),end=m.end(1),confidence='High — replacement parses');return
        if 'expected' in e.msg and ':' in e.msg and line.strip():
            pos=len(line.split('#',1)[0].rstrip());patched=lines[:];patched[row]=line[:pos]+':'+line[pos:]
            try:ast.parse('\n'.join(patched));fix=('',':','Add missing colon')
            except SyntaxError:fix=None
            emit(node,'PD-PY-COLON','SyntaxError: missing block colon', 'Python block headers must end with a colon.',fix,col=pos,end=pos,confidence='High — parser evidence');return
        emit(node,'PD-PY-SYNTAX',f'{type(e).__name__}: {e.msg}',f'Python parser rejected line {row+1}: {e.msg}.',col=pos,end=pos+1,confidence='High — parser evidence')
    try:
        tree=ast.parse(text,filename='<saved source>'); compile(tree,'<saved source>','exec'); top=symtable.symtable(text,'<saved source>','exec')
    except SyntaxError as e:syntax_error(e);return out
    except (ValueError,RecursionError,MemoryError):return out
    # Conservative literal type/value evaluation. No eval of source expressions.
    def literal(n):
        if isinstance(n,ast.Constant):return (True,n.value)
        if isinstance(n,(ast.List,ast.Tuple,ast.Set,ast.Dict)) and len(getattr(n,'elts',getattr(n,'keys',[])))<=100:
            try:return (True,ast.literal_eval(n))
            except (ValueError,TypeError,RecursionError):pass
        if isinstance(n,ast.UnaryOp) and isinstance(n.op,(ast.USub,ast.UAdd)) and isinstance(n.operand,ast.Constant) and type(n.operand.value) in (int,float):return (True,-n.operand.value if isinstance(n.op,ast.USub) else n.operand.value)
        return (False,None)
    # Precompute explicit imports and simple type bindings by lexical scope; unknown assignments invalidate them.
    class Scope:
        def __init__(self,table,parent=None):self.table=table;self.parent=parent;self.alias={};self.types={};self.bound=set();self.star=False;self.used_children=set()
        def setalias(self,k,v):self.alias[k]=v if k not in self.alias or self.alias[k]==v else None
        def settype(self,k,v):self.types[k]=v if k not in self.types or self.types[k]==v else None
        def lookup(self,k,attr):
            cur=self
            while cur:
                dic=getattr(cur,attr)
                if k in dic:return dic[k]
                try:s=cur.table.lookup(k);local=s.is_local() or s.is_parameter() or s.is_imported()
                except KeyError:local=False
                if local:return None
                cur=cur.parent
            return None
    def child_scope(s,node,name):
        for t in s.table.get_children():
            ident=t.get_id()
            if ident not in s.used_children and t.get_lineno()==node.lineno and t.get_name()==name:
                s.used_children.add(ident);return Scope(t,s if str(s.table.get_type()) not in ('class','SymbolTableType.CLASS') else s.parent)
        return None
    def has_name(s,name):
        if name in BUILTINS:return True
        cur=s
        while cur:
            if cur.star:return True
            try:
                sym=cur.table.lookup(name)
                if sym.is_parameter() or sym.is_imported() or sym.is_assigned() or sym.is_namespace() or sym.is_free() or sym.is_nonlocal():return True
            except KeyError:pass
            cur=cur.parent
        return False
    def names(s):
        n=set(BUILTINS);cur=s
        while cur:
            n.update(x.get_name() for x in cur.table.get_symbols() if x.is_parameter() or x.is_imported() or x.is_assigned() or x.is_namespace());cur=cur.parent
        return n
    class Visit(ast.NodeVisitor):
        def __init__(self,s):self.s=s;self.early={};self.current_row=None
        def prep(self,body):
            # Collect possible assignments in same scope (including branches); avoid nested scopes.
            def walk(n):
                if isinstance(n,(ast.FunctionDef,ast.AsyncFunctionDef,ast.ClassDef,ast.Lambda,ast.ListComp,ast.SetComp,ast.DictComp,ast.GeneratorExp)):
                    if hasattr(n,'name'):self.s.setalias(n.name,None);self.s.settype(n.name,None)
                    return
                if isinstance(n,ast.Import):
                    for a in n.names:self.s.setalias(a.asname or a.name.split('.')[0],a.name if a.asname else a.name.split('.')[0]);self.s.settype(a.asname or a.name.split('.')[0],None)
                elif isinstance(n,ast.ImportFrom):
                    if any(a.name=='*' for a in n.names):self.s.star=True
                    for a in n.names:self.s.setalias(a.asname or a.name,(n.module+'.'+a.name) if not n.level and n.module else None);self.s.settype(a.asname or a.name,None)
                elif isinstance(n,(ast.Assign,ast.AnnAssign,ast.AugAssign)):
                    val=getattr(n,'value',None);ok,v=literal(val);typ=type(v).__name__ if ok else None
                    for target in getattr(n,'targets',[getattr(n,'target',None)]):
                        for x in ast.walk(target) if target is not None else []:
                            if isinstance(x,ast.Name) and isinstance(x.ctx,ast.Store):self.s.setalias(x.id,None);self.s.settype(x.id,typ if isinstance(target,ast.Name) and not isinstance(n,ast.AugAssign) else None)
                for x in ast.iter_child_nodes(n):walk(x)
            for n in body:walk(n)
        def body(self,body):
            self.prep(body)
            # For straight-line blocks only, a load before its first later assignment is a probable failure.
            simple=(ast.Assign,ast.AnnAssign,ast.AugAssign,ast.Expr,ast.Return,ast.Pass,ast.Import,ast.ImportFrom)
            if all(isinstance(n,simple) for n in body):
                first={}
                for st in body:
                    if isinstance(st,(ast.Import,ast.ImportFrom)):
                        for a in st.names:first.setdefault(a.asname or a.name.split('.')[0],st.lineno)
                    else:
                        for q in ast.walk(st):
                            if isinstance(q,ast.Name) and isinstance(q.ctx,ast.Store):first.setdefault(q.id,q.lineno)
                for name,row in first.items():
                    try:sym=self.s.table.lookup(name)
                    except KeyError:continue
                    if not sym.is_parameter() and not sym.is_nonlocal() and not sym.is_declared_global():self.early[name]=row
            for n in body:self.visit(n)
        def visit_Name(self,n):
            if not isinstance(n.ctx,ast.Load):return
            if n.id in self.early and n.lineno<self.early[n.id] and n.id not in BUILTINS:
                emit(n,'PD-PY-BEFORE-ASSIGN',f"Potential name error: '{n.id}' is used before its first assignment",f"This straight-line block first assigns '{n.id}' on line {self.early[n.id]}. Move or initialize the declaration before this use if intended.");return
            if has_name(self.s,n.id):return
            candidates=closest(n.id,names(self.s));fix=None
            if candidates:
                cand=candidates[0];fix=(n.id,cand,f"Use '{cand}' instead of '{n.id}'")
            emit(n,'PD-NAME',f"Potential NameError: name '{n.id}' is not defined"+(f". Did you mean '{candidates[0]}'?" if candidates else ''),f"No declaration for '{n.id}' was found in this lexical scope or built-ins. "+(f"A similar available name is '{candidates[0]}'." if candidates else 'Define or import it before use, or check the spelling.'),fix)
        def module_of(self,n):
            if isinstance(n,ast.Name):return self.s.lookup(n.id,'alias')
            if isinstance(n,ast.Attribute):
                base=self.module_of(n.value);return base+'.'+n.attr if base else None
            return None
        def type_of(self,n):
            ok,v=literal(n)
            if ok:return type(v).__name__
            if isinstance(n,ast.Name):return self.s.lookup(n.id,'types')
            return None
        def visit_Attribute(self,n):
            if isinstance(n.ctx,ast.Load):
                mod=self.module_of(n.value);typ=self.type_of(n.value);label=mod or ('type:'+typ if typ else None);members=CAT.get(label)
                # Unknown or dynamic modules and private attributes are deliberately not diagnosed.
                if members is not None and n.attr not in members and not n.attr.startswith('_'):
                    candidates=closest(n.attr,members);cand=candidates[0] if candidates else None
                    pos=column(n.end_lineno-1,n.end_col_offset)-len(n.attr)
                    if n.end_lineno==n.lineno:
                        fix=(n.attr,cand,f"Replace '{n.attr}' with '{cand}'") if cand else None
                        emit(n,'PD-PY-ATTRIBUTE',f"Potential AttributeError: {mod or typ} has no known member '{n.attr}'"+(f". Did you mean '{cand}'?" if cand else ''),f"'{n.attr}' is not in the bundled standard-library/type member index for {mod or typ}. "+(f"'{cand}' is a known member; confirm your installed Python version." if cand else 'Check the actual receiver type and installed version.'),fix,col=pos,end=pos+len(n.attr))
            self.visit(n.value)
        def visit_ImportFrom(self,n):
            if not n.level and n.module in CAT:
                for a in n.names:
                    if a.name=='*' or a.name in CAT[n.module] or a.name.startswith('_'):continue
                    c=closest(a.name,CAT[n.module]);
                    if c:emit(a,'PD-PY-IMPORT',f"Potential ImportError: '{a.name}' is not a known member of {n.module}. Did you mean '{c[0]}'?",f"The standard-library index for {n.module} contains '{c[0]}', not '{a.name}'.",(a.name,c[0],f"Import '{c[0]}'"),end=column(a.lineno-1,a.col_offset)+len(a.name))
        def visit_BinOp(self,n):
            ok,v=literal(n.right)
            if isinstance(n.op,(ast.Div,ast.FloorDiv,ast.Mod)) and ok and type(v) in (int,float,complex) and v==0:emit(n.right,'PD-DIVZERO','Potential ZeroDivisionError: divisor is zero','The divisor is a literal zero. Choose a non-zero divisor or handle the zero case.')
            a,x=literal(n.left);b,y=literal(n.right)
            if a and b and isinstance(n.op,ast.Add) and (isinstance(x,str) and type(y) in (int,float) or isinstance(y,str) and type(x) in (int,float)):emit(n,'PD-PY-TYPE','Potential TypeError: cannot add text and a number','Convert the number to text for concatenation, or parse the string for arithmetic, according to intent.')
            self.generic_visit(n)
        def visit_Subscript(self,n):
            a,x=literal(n.value);b,y=literal(n.slice)
            if a and b:
                if isinstance(x,(list,tuple,str,bytes)) and type(y) is int and not -len(x)<=y<len(x):emit(n,'PD-PY-INDEX','Potential IndexError: index outside literal sequence','The literal sequence does not have an element at this index. Check the length and intended index.')
                elif isinstance(x,dict):
                    try:
                        if y not in x:emit(n,'PD-PY-KEY','Potential KeyError: key not in literal dictionary','The requested key is absent from the literal dictionary. Check spelling or handle missing keys.')
                    except TypeError:pass
            self.generic_visit(n)
        def visit_Call(self,n):
            name=self.module_of(n.func)
            if not name and isinstance(n.func,ast.Name) and n.func.id in BUILTINS:
                cur=self.s;shadowed=False
                while cur:
                    try:
                        sy=cur.table.lookup(n.func.id);shadowed=shadowed or sy.is_assigned() or sy.is_parameter() or sy.is_imported()
                    except KeyError:pass
                    cur=cur.parent
                if not shadowed:name=n.func.id
            # Only stable standard calls with obvious literal mistakes; do not infer arbitrary signatures.
            if name in ('time.sleep','random.randint','math.sqrt','int','float','len') and not n.keywords and not any(isinstance(a,ast.Starred) for a in n.args):
                count=len(n.args);bounds={'time.sleep':(1,1),'random.randint':(2,2),'math.sqrt':(1,1),'int':(0,2),'float':(0,1),'len':(1,1)}[name]
                if not bounds[0]<=count<=bounds[1]:emit(n,'PD-PY-ARGUMENTS',f'Potential TypeError: {name} received {count} positional arguments',f'{name} expects '+(str(bounds[0]) if bounds[0]==bounds[1] else f'{bounds[0]}–{bounds[1]}')+' positional arguments in this call.')
                elif count:
                    ok,v=literal(n.args[0])
                    if ok and name=='time.sleep' and (not isinstance(v,(int,float)) or v<0):emit(n.args[0],'PD-PY-ARGUMENT-TYPE','Potential error: sleep duration must be a non-negative number','Pass a non-negative numeric duration in seconds.')
                    if ok and name=='math.sqrt' and isinstance(v,(int,float)) and v<0:emit(n.args[0],'PD-PY-DOMAIN','Potential ValueError: square root of negative real number','math.sqrt expects a non-negative real number; use complex arithmetic only if intended.')
                    if ok and name in ('int','float') and isinstance(v,str) and len(v)<200 and count==1:
                        try:(int if name=='int' else float)(v)
                        except ValueError:emit(n.args[0],'PD-PY-CONVERSION',f'Potential ValueError: invalid literal for {name}()',f'The supplied literal string cannot be converted by {name}(). Validate the input before conversion.')
            self.generic_visit(n)
        def visit_FunctionDef(self,n):
            for x in n.decorator_list+n.args.defaults+[x for x in n.args.kw_defaults if x is not None]:self.visit(x)
            s=child_scope(self.s,n,n.name)
            if s:Visit(s).body(n.body)
        visit_AsyncFunctionDef=visit_FunctionDef
        def visit_ClassDef(self,n):
            for x in n.bases+n.decorator_list:self.visit(x)
            s=child_scope(self.s,n,n.name)
            if s:Visit(s).body(n.body)
        def visit_Lambda(self,n):
            for x in n.args.defaults+[x for x in n.args.kw_defaults if x is not None]:self.visit(x)
            s=child_scope(self.s,n,'lambda')
            if s:Visit(s).visit(n.body)
        def comp(self,n,name):
            self.visit(n.generators[0].iter);s=child_scope(self.s,n,name)
            if s:
                v=Visit(s)
                for i,g in enumerate(n.generators):
                    if i:v.visit(g.iter)
                    for cond in g.ifs:v.visit(cond)
                if isinstance(n,ast.DictComp):v.visit(n.key);v.visit(n.value)
                else:v.visit(n.elt)
        def visit_ListComp(self,n):self.comp(n,'listcomp')
        def visit_SetComp(self,n):self.comp(n,'setcomp')
        def visit_DictComp(self,n):self.comp(n,'dictcomp')
        def visit_GeneratorExp(self,n):self.comp(n,'genexpr')
    Visit(Scope(top)).body(tree.body)
    return out

if __name__=='__main__':
    try:
        text=sys.stdin.buffer.read(650001).decode('utf-8')
        print(json.dumps({'issues':analyze(text) if len(text)<=600000 else [],'python':'.'.join(map(str,sys.version_info[:3]))}))
    except Exception as e:
        print(json.dumps({'error':type(e).__name__}));sys.exit(1)
