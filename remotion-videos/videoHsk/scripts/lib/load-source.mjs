import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

export const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const modules = new Map();

// Dùng TypeScript sẵn có để scripts và Remotion đọc cùng một registry.
export const loadSource = (file) => {
  const absolute = path.resolve(projectRoot, file);
  if (modules.has(absolute)) return modules.get(absolute).exports;
  const require = createRequire(absolute);
  if (!/\.tsx?$/.test(absolute)) return require(absolute);
  const result = ts.transpileModule(readFileSync(absolute, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2018,
      jsx: ts.JsxEmit.ReactJSX,
    },
    reportDiagnostics: true,
    fileName: absolute,
  });
  const errors = result.diagnostics?.filter(
    (diagnostic) => diagnostic.category === ts.DiagnosticCategory.Error,
  );
  if (errors?.length) {
    throw new Error(
      ts.formatDiagnostics(errors, {
        getCanonicalFileName: (name) => name,
        getCurrentDirectory: () => projectRoot,
        getNewLine: () => "\n",
      }),
    );
  }
  const module = { exports: {} };
  modules.set(absolute, module);
  const localRequire = (specifier) => {
    if (!specifier.startsWith(".")) return require(specifier);
    const base = path.resolve(path.dirname(absolute), specifier);
    const resolved = [
      base,
      `${base}.ts`,
      `${base}.tsx`,
      `${base}.js`,
      `${base}.json`,
      path.join(base, "index.ts"),
    ].find((candidate) => existsSync(candidate) && path.extname(candidate));
    if (!resolved)
      throw new Error(`Không tìm thấy module ${specifier} từ ${absolute}.`);
    return loadSource(resolved);
  };
  try {
    new Function("exports", "require", "module", result.outputText)(
      module.exports,
      localRequire,
      module,
    );
    return module.exports;
  } catch (error) {
    modules.delete(absolute);
    throw error;
  }
};
