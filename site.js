function aplicarRelease() {
  const release = window.BARBERTCHE_RELEASE;
  if (!release?.apkUrl) return;

  let url;
  try {
    url = new URL(release.apkUrl);
  } catch {
    return;
  }
  if (url.protocol !== "https:" || url.username || url.password) return;

  const link = document.getElementById("download-link");
  link.href = url.href;
  link.hidden = false;
  document.getElementById("download-pending").hidden = true;
  document.getElementById("download-status").textContent =
    "Baixe o arquivo APK e siga as instruções abaixo para instalar.";
  const details = [
    release.version ? `Versão ${release.version}` : "",
    release.size || "",
  ].filter(Boolean);
  if (details.length) {
    const element = document.getElementById("release-details");
    element.textContent = details.join(" · ");
    element.hidden = false;
  }
}
aplicarRelease();
window.addEventListener("barbertche-release", aplicarRelease);

const iphoneDialog = document.getElementById("iphone-dialog");
document.getElementById("iphone-open").addEventListener("click", () => iphoneDialog.showModal());
document.getElementById("iphone-close").addEventListener("click", () => iphoneDialog.close());
iphoneDialog.addEventListener("click", (event) => {
  if (event.target === iphoneDialog) iphoneDialog.close();
});
