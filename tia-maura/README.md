# Site-convite da tia Maura

Homenagem e convite da turma do 9º ano para a professora Maura,
em forma de "viagem pela galáxia" (3D com three.js, sem build).

- `public/` é o site inteiro (abrir `index.html` por um servidor local).
- Dados do convite (data, horário, local, WhatsApp): objeto `CONFIG` no topo de `public/app.js`.
- Textos de cada parada: lista `PARADAS` em `public/app.js`.
- Fotos (`public/fotos/agua.jpg`, `livro.jpg`, `pascoa.jpg`) e `public/og.jpg` ficam fora do git
  (fotos de alunos, repositório público). Cópia delas está no site publicado.
- Publicado em 2026-12-10 em https://nexcode.pedrohenriquesa607.workers.dev/tia-maura/
  (`python3 tasks/tasks_cli.py site-publish tia-maura tia-maura/public`), autorizado pelo usuário
  porque o prazo era o dia seguinte e não havia como criar um site novo sem chave da Cloudflare.
- Para ter um link sem "nexcode": enviar a pasta `public/` pelo painel da Cloudflare
  (Workers e Pages > Criar > Pages > Enviar ativos), projeto `tia-maura`.
- Ao mudar app.js ou estilo.css, aumentar o `?v=` em index.html: o servidor deixa o navegador guardar esses arquivos por 1 hora.
- Música de fundo: `public/musica.mp4` (só áudio, AAC 64k mono; .mp4 porque o servidor dos sites só reconhece esse tipo de mídia). Fica fora do git; veio do vídeo "tia maura" no Google Drive do usuário.
