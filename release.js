window.BARBERTCHE_RELEASE = {
  apkUrl: "https://github.com/barbertcheapp/barbertche-downloads/releases/download/v0.6.9/barbertche-0.6.9-7.apk",
  version: "0.6.9",
  size: "79,9 MB",
};

fetch("https://api.github.com/repos/barbertcheapp/barbertche-downloads/releases/latest")
  .then(r => r.json())
  .then(rel => {
    const apk = rel.assets.find(a => a.name.endsWith(".apk"));
    if (!apk) return;
    Object.assign(window.BARBERTCHE_RELEASE, {
      apkUrl: apk.browser_download_url,
      version: rel.tag_name.replace(/^v/, ""),
      size: (apk.size / 1048576).toFixed(1).replace(".", ",") + " MB",
    });
    window.dispatchEvent(new Event("barbertche-release"));
  })
  .catch(() => {});
