# Página de download BarberTchê

Site estático preparado para GitHub Pages. Publique o conteúdo desta pasta na raiz de um repositório dedicado à distribuição.

1. Adicione o APK assinado e validado como arquivo de uma release pública no repositório de distribuição.
2. Preencha `apkUrl`, `version` e `size` em `release.js` com o link HTTPS, a versão e o tamanho reais do APK.
3. Em Settings → Pages do repositório de distribuição, selecione Deploy from a branch, a branch principal e a pasta raiz.
4. Confira o endereço gerado em um celular Android, faça o download e teste a instalação.

O botão de download fica indisponível enquanto `apkUrl` estiver vazio ou inválido. A página informa que a versão está em preparação.

Para uma prévia local, abra `index.html` no navegador. Os arquivos usam caminhos relativos para funcionar também em páginas de projeto do GitHub.

As páginas de privacidade e exclusão usam as rotas públicas do backend atual. Confira sua disponibilidade antes de divulgar a página.

## Aviso de versão nova no app
O app lê `version.json` (raiz do site) ao abrir. A cada release, atualize `versionCode` (o mesmo do `app.json` do app) e `versionName` neste arquivo.
