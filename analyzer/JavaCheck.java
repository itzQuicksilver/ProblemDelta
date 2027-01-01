import java.io.*;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.*;
import javax.tools.*;
import com.sun.source.util.JavacTask;

// This trusted helper parses and attributes a single in-memory file. No project classpath,
// no annotation processors, no class generation and no execution of the supplied source.
class JavaCheck {
  public static void main(String[] args) throws Exception {
    String src = new String(System.in.readAllBytes(), StandardCharsets.UTF_8);
    String name = args.length > 0 && args[0].matches("[A-Za-z_$][A-Za-z0-9_$]*\\.java") ? args[0] : "Source.java";
    JavaCompiler c = ToolProvider.getSystemJavaCompiler();
    if (c == null) System.exit(2);
    DiagnosticCollector<JavaFileObject> ds = new DiagnosticCollector<>();
    JavaFileObject file = new SimpleJavaFileObject(URI.create("mem:///"+name), JavaFileObject.Kind.SOURCE) {
      @Override public CharSequence getCharContent(boolean ignore) { return src; }
    };
    try (StandardJavaFileManager fm = c.getStandardFileManager(ds, Locale.ROOT, StandardCharsets.UTF_8)) {
      JavacTask task = (JavacTask)c.getTask(new StringWriter(), fm, ds,
        Arrays.asList("-proc:none", "-implicit:none", "-classpath", args[1], "-sourcepath", args[1], "-Xmaxerrs", "80"), null, Arrays.asList(file));
      try { task.parse(); task.analyze(); } catch (RuntimeException ex) { /* return available diagnostics */ }
    }
    for (Diagnostic<?> d: ds.getDiagnostics()) {
      if (d.getKind() != Diagnostic.Kind.ERROR && d.getKind() != Diagnostic.Kind.WARNING && d.getKind() != Diagnostic.Kind.MANDATORY_WARNING) continue;
      String message = Base64.getEncoder().encodeToString(d.getMessage(Locale.ROOT).getBytes(StandardCharsets.UTF_8));
      System.out.println(d.getLineNumber()+"\t"+d.getColumnNumber()+"\t"+d.getCode()+"\t"+message);
    }
  }
}
