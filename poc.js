
window.__ctfXssLoaded = true;

document.body.insertAdjacentHTML(
  "beforeend",
  "<h2 id='poc-status'>External JavaScript berhasil dijalankan!</h2>"
);

console.log("CTF XSS POC loaded");

