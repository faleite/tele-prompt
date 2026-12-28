Estamos na **fase 01 — Prova de conceito**. Os quatro passos da prévia da câmera estão implementados. O próximo passo é gravar um clipe com áudio e vídeo.

| Fase | Objetivo | Estado |
|---|---|---|
| 01 · Prova de conceito | Capturar áudio e vídeo, gravar e validar no iPhone | **Em andamento** |
| 02 · Motor do teleprompter | Editar o roteiro e controlar rolagem, velocidade e tamanho da fonte | Pendente |
| 03 · Integração | Sobrepor o roteiro à câmera e sincronizar a rolagem com a gravação | Pendente |
| 04 · Gestão de gravações | Reproduzir, exportar e compartilhar vídeos | Pendente |
| 05 · Persistência local | Salvar e gerenciar roteiros e preferências | Pendente |
| 06 · PWA | Instalar no iPhone e usar offline | Pendente |
| 07 · Melhorias | Adicionar contagem regressiva, espelhamento e rolagem por reconhecimento de voz | Pendente |

## Fase 01 em detalhe

- [x] 1. Criar o botão, a prévia de vídeo e a área de mensagens.
- [x] 2. Pedir acesso à câmera frontal e ao microfone e exibir a prévia.
- [x] 3. Mostrar o estado do áudio e do vídeo e permitir nova tentativa em caso de falha.
- [x] 4. Adaptar a interface a telas pequenas e à orientação horizontal.
- [x] 5. Iniciar e parar uma gravação com `MediaRecorder`.
- [x] 6. Reproduzir o clipe na página para conferir imagem e som.
- [ ] 7. Publicar a prova de conceito no GitHub Pages por HTTPS e testar no iPhone.