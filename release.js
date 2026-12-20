// Fallback sem número de versão: se a API do GitHub falhar (ex.: limite de requisições),
// o botão leva à página da release mais recente, que nunca fica desatualizada.
window.BARBERTCHE_RELEASE = {
  apkUrl: "https://github.com/barbertcheapp/barbertche-downloads/releases/latest",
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
