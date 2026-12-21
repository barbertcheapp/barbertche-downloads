// Fallback (atualizar a versão a cada release): se a API do GitHub falhar (ex.: limite de requisições),
// o botão baixa direto o APK da release mais recente (arquivo de nome fixo, sem depender da API).
window.BARBERTCHE_RELEASE = {
  apkUrl: "https://github.com/barbertcheapp/barbertche-downloads/releases/latest/download/barbertche.apk",
  version: "0.8.5",
  size: "80,3 MB",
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
