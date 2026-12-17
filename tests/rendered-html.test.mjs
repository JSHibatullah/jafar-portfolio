import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the finished portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Ja(?:'|&#x27;)far Shodiq Hibatullah/);
  assert.match(html, /Mahasiswa Teknologi Informasi/);
  assert.match(html, /Karya pilihan/);
  assert.match(html, /id="awards"/);
  assert.equal((html.match(/class="award-card"/g) ?? []).length, 40);
  for (const year of [2026, 2025, 2024, 2023, 2022]) {
    assert.match(html, new RegExp(`id="awards-${year}"`));
    assert.match(html, new RegExp(`href="#awards-${year}"`));
  }
  for (const competition of [
    "Proyek Sosial PF Muda",
    "PIONEERS",
    "GEMASTIK",
    "MTQ Nasional XXXI",
    "Top Student Olympiad",
    "Madrasah Young Researchers Supercamp",
  ]) {
    assert.ok(html.includes(competition));
  }
  assert.match(html, /award-result-selection">Finalis/);
  assert.match(html, /award-result-funding">Pendanaan PKM-KC/);
  assert.match(html, /40\+\+/);
  assert.doesNotMatch(html, /Hibatullah\.<\/span>/);
  assert.doesNotMatch(html, /EMYX/);
  assert.doesNotMatch(html, /SMART Scholarship Awardee/);
  assert.equal((html.match(/class="ip-card"/g) ?? []).length, 6);
  assert.match(html, /5 hak cipta · 1 paten/);
  assert.match(html, /BIPO-SENSE/);
  assert.match(html, /Wangi\.mu/);
  assert.match(html, /Terbuka untuk kolaborasi/);
  assert.match(html, /CV-Jafar-Shodiq-Hibatullah\.docx/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|taking shape/i);
});
