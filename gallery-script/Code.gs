// Thobes Gallery, for the website's Thobes Paint.
//   GET  …/exec              the newest drawings: { drawings: [{ id, title, name, date, png }], more, total }
//   GET  …/exec?offset=24    the next page
//   POST …/exec              {"png": "data:image/png;base64,…", "title": "optional", "name": "optional"} saves a drawing
// Drawings are PNG files in the Thobes Gallery folder. Delete a file there and it leaves the site.
const FOLDER_ID = "1L4-7zRW7pIzO7qQl6M0Z14jYQyYP5mXT";
const PAGE = 24;
const MAX_BYTES = 200000;      // a drawing is usually 5–30 KB
const POSTS_PER_10_MIN = 30;   // a brake on floods of posts

function doGet(e) {
  const offset = Math.max(0, parseInt((e && e.parameter && e.parameter.offset) || "0", 10) || 0);
  const files = [];
  const it = DriveApp.getFolderById(FOLDER_ID).getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (!f.isTrashed() && f.getMimeType() === "image/png") files.push(f);
  }
  files.sort((a, b) => b.getDateCreated() - a.getDateCreated());
  const drawings = files.slice(offset, offset + PAGE).map((f) => {
    const about = describe(f);
    return {
      id: f.getId(),
      title: about.title,
      name: about.name,
      date: f.getDateCreated().toISOString(),
      png: Utilities.base64Encode(f.getBlob().getBytes()),
    };
  });
  return json({ drawings: drawings, more: files.length > offset + PAGE, total: files.length });
}

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json({ ok: false, error: "bad request" }); }
  if (data.website) return json({ ok: true });   // a hidden field only robots fill in
  const m = /^data:image\/png;base64,([A-Za-z0-9+\/=]+)$/.exec(String(data.png || ""));
  if (!m) return json({ ok: false, error: "not a drawing" });
  const bytes = Utilities.base64Decode(m[1]);
  if (bytes.length > MAX_BYTES) return json({ ok: false, error: "too big" });
  const png = [137, 80, 78, 71, 13, 10, 26, 10];
  for (let i = 0; i < 8; i++) if ((bytes[i] & 255) !== png[i]) return json({ ok: false, error: "not a drawing" });
  const w = u32(bytes, 16), h = u32(bytes, 20);
  if (w < 16 || h < 16 || w > 1024 || h > 1024) return json({ ok: false, error: "wrong size" });
  const name = clean(data.name, 40), title = clean(data.title, 60);

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json({ ok: false, error: "busy" });
  try {
    const cache = CacheService.getScriptCache();
    const recent = Number(cache.get("posts") || 0);
    if (recent >= POSTS_PER_10_MIN) return json({ ok: false, error: "busy" });
    cache.put("posts", String(recent + 1), 600);
    const stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd HH.mm.ss");
    const label = [title, name].filter(String).map((s) => s.replace(/[\/\\]/g, "-")).join(" – ");
    const file = DriveApp.getFolderById(FOLDER_ID)
      .createFile(Utilities.newBlob(bytes, "image/png", stamp + (label ? " – " + label : "") + ".png"));
    file.setDescription(JSON.stringify({ title: title, name: name }));
    return json({ ok: true, id: file.getId() });
  } finally {
    lock.releaseLock();
  }
}

// The title and signature are kept in the file's description. Older drawings hold just the signature.
function describe(f) {
  const d = f.getDescription() || "";
  try {
    const o = JSON.parse(d);
    if (o && typeof o === "object") return { title: String(o.title || ""), name: String(o.name || "") };
  } catch (err) { /* plain text */ }
  return { title: "", name: d };
}

function clean(v, max) {
  return String(v || "").replace(/[\u0000-\u001f\u007f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
}

function u32(b, i) { return (((b[i] & 255) << 24) | ((b[i + 1] & 255) << 16) | ((b[i + 2] & 255) << 8) | (b[i + 3] & 255)) >>> 0; }

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
