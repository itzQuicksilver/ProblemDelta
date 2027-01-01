"""Local standard VSIX assembly; use official vsce for release validation."""
import json, zipfile, pathlib, xml.etree.ElementTree as E, sys
root=pathlib.Path(__file__).resolve().parents[1]
out=pathlib.Path(sys.argv[1]).resolve() if len(sys.argv)>1 else root/'problemdelta-0.5.0.vsix'
p=json.loads((root/'package.json').read_text())
files=[f for f in root.rglob('*') if f.is_file() and not any(part in {'.git','.vscode','test','scripts','node_modules','__pycache__'} for part in f.relative_to(root).parts) and f.suffix not in {'.vsix','.zip'}]
ns='http://schemas.microsoft.com/developer/vsx-schema/2011'; E.register_namespace('',ns)
def tag(x):return '{'+ns+'}'+x
m=E.Element(tag('PackageManifest'),{'Version':'2.0.0'}); meta=E.SubElement(m,tag('Metadata')); E.SubElement(meta,tag('Identity'),{'Id':p['name'],'Version':p['version'],'Language':'en-US','Publisher':p['publisher']}); E.SubElement(meta,tag('DisplayName')).text=p['displayName']; E.SubElement(meta,tag('Description'),{'xml:space':'preserve'}).text=p['description']; E.SubElement(meta,tag('Tags')).text=','.join(p['keywords']); E.SubElement(meta,tag('Categories')).text=','.join(p['categories']); E.SubElement(meta,tag('GalleryFlags')).text='Public'; E.SubElement(meta,tag('License')).text='extension/LICENSE'; E.SubElement(meta,tag('Icon')).text='extension/media/icon.png'; props=E.SubElement(meta,tag('Properties'))
for k,v in {'Microsoft.VisualStudio.Code.Engine':p['engines']['vscode'],'Microsoft.VisualStudio.Code.ExtensionDependencies':'','Microsoft.VisualStudio.Code.ExtensionPack':'','Microsoft.VisualStudio.Code.ExtensionKind':'workspace','Microsoft.VisualStudio.Services.Links.Source':p['repository']['url'],'Microsoft.VisualStudio.Services.Links.Getstarted':p['homepage'],'Microsoft.VisualStudio.Services.Links.Support':p['bugs']['url']}.items():E.SubElement(props,tag('Property'),{'Id':k,'Value':v})
i=E.SubElement(m,tag('Installation'));E.SubElement(i,tag('InstallationTarget'),{'Id':'Microsoft.VisualStudio.Code'});E.SubElement(m,tag('Dependencies'));assets=E.SubElement(m,tag('Assets'))
for t,f in [('Microsoft.VisualStudio.Code.Manifest','package.json'),('Microsoft.VisualStudio.Services.Content.Details','README.md'),('Microsoft.VisualStudio.Services.Content.Changelog','CHANGELOG.md'),('Microsoft.VisualStudio.Services.Content.License','LICENSE'),('Microsoft.VisualStudio.Services.Icons.Default','media/icon.png')]:E.SubElement(assets,tag('Asset'),{'Type':t,'Path':'extension/'+f,'Addressable':'true'})
cts='http://schemas.openxmlformats.org/package/2006/content-types'; E.register_namespace('',cts); ct=E.Element('{'+cts+'}Types');types={'vsixmanifest':'text/xml','json':'application/json','js':'application/javascript','md':'text/markdown','txt':'text/plain','png':'image/png','svg':'image/svg+xml','py':'text/plain','ts':'text/plain','java':'text/plain'}
for ext,mime in types.items():E.SubElement(ct,'{'+cts+'}Default',{'Extension':ext,'ContentType':mime})
E.SubElement(ct,'{'+cts+'}Override',{'PartName':'/extension/LICENSE','ContentType':'text/plain'})
# ElementTree default namespace registration is global: explicit namespaces remain valid even if prefixed.
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
 z.writestr('extension.vsixmanifest',E.tostring(m,encoding='utf-8',xml_declaration=True));z.writestr('[Content_Types].xml',E.tostring(ct,encoding='utf-8',xml_declaration=True));
 for f in sorted(files):z.write(f,'extension/'+f.relative_to(root).as_posix())
with zipfile.ZipFile(out) as z:assert z.testzip() is None;assert json.loads(z.read('extension/package.json'))['version']==p['version']; E.fromstring(z.read('extension.vsixmanifest'));E.fromstring(z.read('[Content_Types].xml'))
print(out,out.stat().st_size)
