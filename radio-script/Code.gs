// Thobes Radio, for the website.
//   …/exec          lists the MP3s in the Thobes Radio folder, sorted by name
//   …/exec?id=FILE  sends one of those MP3s (as base64 text), so the site can play it
const FOLDER_ID = "1780iIjtNkTL42Jrb810PPeSoH4mCABwn";

function doGet(e) {
  const id = e && e.parameter && e.parameter.id;
  if (id) return song(id);
  const files = DriveApp.getFolderById(FOLDER_ID).getFiles();
  const tracks = [];
  while (files.hasNext()) {
    const f = files.next();
    if (f.isTrashed() || !/\.mp3$/i.test(f.getName())) continue;
    tracks.push({ name: f.getName(), id: f.getId() });
  }
  tracks.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return ContentService.createTextOutput(JSON.stringify(tracks))
    .setMimeType(ContentService.MimeType.JSON);
}

// Only songs inside the Thobes Radio folder are ever sent; nothing else in your Drive.
function song(id) {
  let file;
  try { file = DriveApp.getFileById(id); } catch (err) { return notFound(); }
  if (file.isTrashed() || !/\.mp3$/i.test(file.getName())) return notFound();
  const parents = file.getParents();
  let inFolder = false;
  while (parents.hasNext()) if (parents.next().getId() === FOLDER_ID) inFolder = true;
  if (!inFolder) return notFound();
  return ContentService.createTextOutput(Utilities.base64Encode(file.getBlob().getBytes()))
    .setMimeType(ContentService.MimeType.TEXT);
}

function notFound() {
  return ContentService.createTextOutput(JSON.stringify({ error: "not found" }))
    .setMimeType(ContentService.MimeType.JSON);
}
