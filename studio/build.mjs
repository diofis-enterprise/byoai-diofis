import { readFileSync as read, writeFileSync } from "node:fs";
const modules = {};
for (const name of ["fleet-downtime", "guided-app-builder", "module-author"]) {
  if (!/^[a-z0-9-]+$/.test(name)) throw Error(name);
  modules[name] = read("skills/" + name + "/SKILL.md", "utf8").replace(
    /^---[^]*?\n---\s*/,
    "",
  );
}
const page = read("studio/template.html", "utf8").replace(
  "__PUBLIC_MODULES__",
  () => JSON.stringify(modules).replaceAll("<", "\\u003c"),
);
if (process.argv.includes("--check")) {
  if (page !== read("docs/studio.html", "utf8"))
    throw Error("Run node studio/build.mjs");
} else writeFileSync("docs/studio.html", page);
