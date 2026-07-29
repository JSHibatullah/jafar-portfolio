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
  assert.match(html, /Terbuka untuk kolaborasi/);
  assert.match(html, /CV-Jafar-Shodiq-Hibatullah\.docx/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|taking shape/i);
});
