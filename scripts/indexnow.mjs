// Tells Bing and the other IndexNow search engines about every page in the live sitemap.
// Run after publishing changed pages: npm run indexnow
import { readdirSync } from "node:fs";
const host = "sauditaxiksa.com";
const key = readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const file = await fetch(`https://${host}/${key}.txt`);
if (!file.ok || (await file.text()).trim() !== key) throw new Error("The key file is not live yet. Publish the site first.");
const urlList = [...(await (await fetch(`https://${host}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(`${urlList.length} addresses sent, answer ${r.status} ${await r.text()}`);
if (!r.ok) process.exit(1);
