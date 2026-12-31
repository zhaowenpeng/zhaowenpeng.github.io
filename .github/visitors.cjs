const fs = require("node:fs");
const { execFileSync } = require("node:child_process");
const url = "https://s05.flagcounter.com/countries/aZb5/";
const html = execFileSync("curl", ["-fsSL", "--max-time", "25", "--retry", "2", url], {encoding:"utf8"});
const range = html.match(/Countries\s+1\s*-\s*(\d+)\s+of\s+(\d+)/i);
const rows = [...html.matchAll(/<td[^>]*>\s*(?:<font[^>]*>)?([\d,]+)(?:<\/font>)?\s*<\/td>\s*<td[^>]*>\s*<a href=["']?\/detail30\/([a-z]{2})\/aZb5/gi)];
const countries = new Set(rows.map(r => r[2])).size;
if (!range || countries !== rows.length || countries !== Number(range[2]) || !countries) {
  throw new Error("Incomplete country table, retaining previous totals");
}
const visitors = rows.reduce((sum,r) => sum + Number(r[1].replaceAll(",", "")), 0);
if (!Number.isSafeInteger(visitors) || visitors < countries) throw new Error("Invalid visitor total");
const data = JSON.stringify({visitors,countries}) + "\n";
fs.writeFileSync(process.argv[2], data);
console.log(data);
