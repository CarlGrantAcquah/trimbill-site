import fs from "node:fs";
import path from "node:path";
const today = new Date().toISOString().slice(0, 10);
const queue = JSON.parse(fs.readFileSync("keywords.json", "utf8"));
const next = queue.find(k => !fs.existsSync(path.join(k.slug, "index.html")));
if (!next) { console.log("All queued keywords already published."); process.exit(0); }
fs.mkdirSync(next.slug, { recursive: true });
const nav = "<nav><div class=\"nav-in\"><a class=\"brand\" href=\"/\"><img src=\"/assets/icon.png\" alt=\"TrimBill\">TrimBill</a><div class=\"nav-links\"><a class=\"hide-sm\" href=\"/#preview\">App Preview</a><a class=\"hide-sm\" href=\"/#calculator\">Calculator</a><a href=\"/blog/\">Blog</a><a class=\"btn\" href=\"mailto:carl@trimbill.online?subject=TrimBill%20Free%20Audit\">Get Free Audit</a></div></div></nav>";
const author = "<div class=\"author-pro\"><img src=\"/assets/author.png\" alt=\"Carl Grant-Acquah\"><div><strong style=\"font-size:17px\">Built by Carl Grant-Acquah</strong><p class=\"muted\" style=\"margin:5px 0 0\">Independent builder based in Accra, Ghana. Building TrimBill so Shopify brands stop overpaying for bloated Klaviyo profile bills.</p><div class=\"apills\"><a class=\"apill\" href=\"mailto:carl@trimbill.online\">carl@trimbill.online</a><a class=\"apill\" href=\"/author/\">Full Bio</a><a class=\"apill\" href=\"https://github.com/CarlGrantAcquah\">GitHub</a><a class=\"apill\" href=\"https://x.com/PapaCarl2\">X (@PapaCarl2)</a><a class=\"apill\" href=\"https://books2read.com/u/WKjAQ1\">Calm in Chaos</a><a class=\"apill\" href=\"https://paystack.shop/pay/supporttrimbill\" style=\"background:var(--green-bg);border-color:var(--green-line);color:var(--green)\">Support via Paystack</a></div></div></div>";
const foot = "<footer><div class=\"foot-in\"><span>&copy; 2027 TrimBill</span><span><a href=\"/blog/\">Blog</a> &middot; <a href=\"https://trimbill-shopify.onrender.com/privacy\">Privacy</a> &middot; <a href=\"mailto:carl@trimbill.online\">carl@trimbill.online</a></span></div></footer>";
const body = [
  "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">",
  "<title>" + next.title + " | TrimBill</title>",
  "<meta name=\"description\" content=\"" + next.summary + "\">",
  "<link rel=\"canonical\" href=\"https://trimbill.online/" + next.slug + "/\">",
  "<link rel=\"icon\" type=\"image/png\" href=\"/assets/icon.png\"><link rel=\"stylesheet\" href=\"/assets/site.css\">",
  "<style>table{width:100%;border-collapse:collapse;margin:18px 0;font-size:14px;background:#fff}th,td{border:1px solid var(--line);padding:10px 12px;text-align:left}th{background:#f3f4f6}blockquote{margin:18px 0;padding:14px 18px;border-left:4px solid var(--green);background:var(--green-bg);border-radius:8px}h2{margin-top:34px}</style></head><body>",
  nav,
  "<article class=\"narrow\" style=\"padding:44px 22px\">",
  "<a href=\"/blog/\" class=\"muted\" style=\"text-decoration:none\">&larr; All Posts</a>",
  "<h1 style=\"font-size:clamp(28px,4vw,40px);line-height:1.15;margin:12px 0 6px\">" + next.title + "</h1>",
  "<div class=\"muted\">Updated " + today + " &middot; By Carl Grant-Acquah &middot; TrimBill</div>",
  "<blockquote><strong>TL;DR:</strong> " + next.summary + " Always check Shopify LTV first, export a dated backup CSV, and verify Klaviyo auto-downgrade before renewal.</blockquote>",
  "<h2>What Competing Pages Miss</h2><p>Generic guides look at email opens alone and skip two costly realities: suppressing profiles does not automatically lower your Klaviyo tier without auto-downgrade enabled, and open-rate rules alone can mistakenly suppress seasonal or high-LTV Shopify buyers.</p>",
  "<h2>Comparison: Manual Process vs. TrimBill</h2><table><tr><th>Check</th><th>Manual Segment</th><th>TrimBill</th></tr><tr><td>Shopify LTV Protection</td><td>Spreadsheet VLOOKUP</td><td>Live GraphQL amountSpent &amp; lastOrder</td></tr><tr><td>Backup CSV</td><td>Easy to forget</td><td>Exported before every cleanup</td></tr><tr><td>Billing-Cliff View</td><td>Manual tier lookup</td><td>Built-in Klaviyo tier calculator</td></tr><tr><td>Downgrade Check</td><td>Often skipped</td><td>Guided checklist inside app</td></tr></table>",
  "<h2>Actionable Steps</h2><ol><li>Audit your current active-profile count against the next Klaviyo billing tier.</li><li>Pick a conservative inactivity window (180+ days recommended first).</li><li>Exclude high-LTV and recent Shopify buyers automatically.</li><li>Export a dated backup CSV snapshot.</li><li>Suppress cleanly in bulk and confirm auto-downgrade is enabled.</li></ol>",
  "<h2>Before You Launch: 10-Point Checklist</h2><ul><li>Check renewal date.</li><li>Disable unwanted email-send auto-upgrades.</li><li>Enable profile auto-downgrade.</li><li>Start at 180+ days unengaged.</li><li>Protect VIPs above LTV threshold.</li><li>Exclude recent seasonal buyers.</li><li>Archive dated backup CSV.</li><li>Spot-check 10 flagged emails.</li><li>Log bulk suppression job ID.</li><li>Recheck active count 24 hours later.</li></ul>",
  "<h2>Limits and Human Verification</h2><p>Inactivity rules cannot detect offline wholesale orders or open support disputes. Review flagged VIP domains manually before suppressing large batches.</p>",
  "<h2>FAQ</h2><p><strong>Does suppression delete order history?</strong> No &mdash; Klaviyo keeps historical order records while excluding suppressed contacts from active billing.</p><p><strong>When does the lower bill apply?</strong> On your next billing cycle after auto-downgrade is enabled.</p><p><strong>Can TrimBill audit my store free?</strong> Yes &mdash; email <a href=\"mailto:carl@trimbill.online\">carl@trimbill.online</a> for a free waste audit and custom install link.</p>",
  "<p><a class=\"btn btn-green\" href=\"mailto:carl@trimbill.online?subject=TrimBill%20Free%20Audit\">Get a Free TrimBill Waste Audit</a></p>",
  author, "</article>", foot, "</body></html>"
].join("\n") + "\n";
fs.writeFileSync(path.join(next.slug, "index.html"), body);
let blog = fs.readFileSync("blog/index.html", "utf8");
const card = "  <a href=\"/" + next.slug + "/\" class=\"card\" style=\"display:block;text-decoration:none;color:var(--ink);margin-top:16px\"><h2 style=\"margin:0 0 6px;font-size:20px\">" + next.title + "</h2><div class=\"muted\">" + today + " &middot; trimbill.online/" + next.slug + "/</div></a>\n";
blog = blog.replace("  <div class=\"author\">", card + "  <div class=\"author\">").replace("  <div class=\"author-pro\">", card + "  <div class=\"author-pro\">");
fs.writeFileSync("blog/index.html", blog);
let sm = fs.readFileSync("sitemap.xml", "utf8");
if (!sm.includes("/" + next.slug + "/")) { sm = sm.replace("</urlset>", "  <url><loc>https://trimbill.online/" + next.slug + "/</loc><lastmod>" + today + "</lastmod></url>\n</urlset>"); fs.writeFileSync("sitemap.xml", sm); }
const qDir = path.join("social-queue", today);
fs.mkdirSync(qDir, { recursive: true });
fs.writeFileSync(path.join(qDir, "posts.md"), [
  "# Social Queue (" + today + ")",
  "Source: https://trimbill.online/" + next.slug + "/",
  "",
  "## X (@PapaCarl2)",
  next.title + " — " + next.summary + " https://trimbill.online/" + next.slug + "/",
  "",
  "## LinkedIn (Carl Grant-Acquah)",
  "Most Shopify stores miss a costly Klaviyo billing trap: " + next.summary + " Full guide: https://trimbill.online/" + next.slug + "/",
  "",
  "## Reddit (no outbound link in fresh posts)",
  "Tip for anyone cleaning Klaviyo lists on Shopify: suppressions alone do not lower your bill unless auto-downgrade is enabled, and always check real Shopify LTV before suppressing seasonal buyers.",
  "",
  "## Dev.to / Hashnode Canonical URL",
  "https://trimbill.online/" + next.slug + "/"
].join("\n") + "\n");
console.log("PUBLISHED:", next.slug);
