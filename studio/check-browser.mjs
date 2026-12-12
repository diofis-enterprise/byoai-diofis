import chromium from "@sparticuz/chromium";
import { chromium as engine } from "playwright-core";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
const b = await engine.launch({
  args: chromium.args,
  executablePath: await chromium.executablePath(),
  headless: true,
});
const p = await b.newPage();
let requests = [];
p.on("request", (r) => {
  if (r.url().startsWith("http")) requests.push(r.url());
});
p.on("pageerror", (e) => {
  throw e;
});
p.setDefaultTimeout(2500);
for (const width of [360, 1280]) {
  await p.setViewportSize({ width, height: 850 });
  await p.goto(pathToFileURL("docs/studio.html").href);
  assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
  await p.click("#example");
  assert.match(await p.inputValue("#prompt"), /BUAT BARU/);
  await p.getByText("Perbaiki modul", { exact: true }).click();
  await p.click("#example");
  await p.click("#copy");
  assert.match(await p.inputValue("#prompt"), /REVISI guided-app-builder/);
  assert.match(await p.inputValue("#prompt"), /Adaptive discovery/);
  await p.selectOption("#target", "fleet-downtime");
  assert.match(await p.inputValue("#prompt"), /REVISI fleet-downtime/);
  await p.fill("#draft", "# Tes\n## Tujuan\ncek");
  await p.locator("#review summary").click();
  await p.click("#share");
  assert(await p.isHidden("#issue"));
  const data =
    "# Tes\n" +
    ["Tujuan", "Wawancara", "Hasil", "Kasus uji", "Riwayat"]
      .map((h) => "## " + h + "\ncontoh")
      .join("\n");
  await p.fill("#draft", data);
  await p.click("#reuse");
  await p.check("#consent");
  await p.click("#share");
  assert(await p.isVisible("#issue"));
  const d = p.waitForEvent("download");
  await p.click("#save");
  const path = await (await d).path();
  await p.fill("#draft", "");
  assert(await p.isHidden("#issue"));
  await p.setInputFiles("#file", path);
  await p.waitForFunction(
    () => document.querySelector("#draft").value.length > 0,
  );
  assert.equal(await p.inputValue("#draft"), data);
  await p.getByText("Pakai modul", { exact: true }).click();
  assert(await p.isHidden("#review"));
  assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
  console.log(width, "OK");
}
assert.deepEqual(requests, []);
await b.close();
