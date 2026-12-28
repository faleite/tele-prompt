Concluímos a **fase 01 — Prova de conceito**. Publicamos o tele-prompt no GitHub Pages por HTTPS e testamos a gravação e a reprodução no iPhone. O próximo passo é criar o editor de roteiro da **fase 02 — Motor do teleprompter**.

| Fase | Objetivo | Estado |
|---|---|---|
| 01 · Prova de conceito | Capturar áudio e vídeo, gravar e validar no iPhone | **Concluída** |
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
- [x] 7. Publicar a prova de conceito no GitHub Pages por HTTPS e testar no iPhone.

## Fase 02 em detalhe

- [ ] 1. Criar uma área para digitar, colar e editar o roteiro.
- [ ] 2. Exibir o roteiro em modo de leitura e preservar as quebras de linha e os parágrafos.
- [ ] 3. Iniciar, pausar e retomar a rolagem automática a partir da posição atual.
- [ ] 4. Ajustar a velocidade durante a leitura e manter a rolagem uniforme com `requestAnimationFrame`.
- [ ] 5. Alterar o tamanho da fonte sem perder o trecho em leitura.
- [ ] 6. Parar a rolagem no fim do roteiro e permitir voltar ao início.
- [ ] 7. Ler um roteiro longo no iPhone, testar os ajustes e conferir a legibilidade nas duas orientações.

## Fase 03 em detalhe

- [ ] 1. Sobrepor o roteiro à prévia da câmera frontal.
- [ ] 2. Ajustar o contraste do texto e manter os controles de gravação acessíveis durante a leitura.
- [ ] 3. Iniciar a rolagem quando o `MediaRecorder` começar a gravar.
- [ ] 4. Permitir pausar e retomar a rolagem enquanto a gravação continua.
- [ ] 5. Ao chegar ao fim do roteiro, manter a gravação ativa até o usuário tocar em **Parar gravação**.
- [ ] 6. Interromper a rolagem quando a gravação terminar ou a captura falhar.
- [ ] 7. Gravar uma leitura no iPhone e conferir se o clipe contém apenas a imagem da câmera e o áudio do microfone.

## Fase 04 em detalhe

- [ ] 1. Manter as gravações da sessão disponíveis ao voltar à câmera.
- [ ] 2. Listar os clipes com horário e tamanho e permitir escolher qual reproduzir.
- [ ] 3. Exportar o clipe selecionado com um nome de arquivo e uma extensão compatível com o formato gravado.
- [ ] 4. Verificar o suporte ao compartilhamento de arquivos com `navigator.canShare()` e abrir o menu nativo com `navigator.share()`.
- [ ] 5. Manter o clipe disponível se o usuário cancelar o compartilhamento ou a exportação falhar.
- [ ] 6. Permitir excluir uma gravação e liberar a memória usada pelo clipe.
- [ ] 7. Gravar dois clipes no iPhone, exportar um para Arquivos, compartilhar o outro e conferir a reprodução de ambos fora do app.

## Fase 05 em detalhe

- [ ] 1. Criar o banco local no `IndexedDB` para armazenar roteiros e preferências.
- [ ] 2. Salvar cada roteiro com título, texto e data da última edição.
- [ ] 3. Listar os roteiros pela edição mais recente e permitir abrir e atualizar um roteiro salvo.
- [ ] 4. Permitir renomear e excluir roteiros.
- [ ] 5. Salvar e restaurar a velocidade de rolagem e o tamanho da fonte.
- [ ] 6. Avisar quando o salvamento falhar e manter o texto no editor para uma nova tentativa.
- [ ] 7. Fechar e reabrir o app no iPhone e conferir os roteiros e as preferências salvas.

## Fase 06 em detalhe

- [ ] 1. Criar o manifesto da PWA com nome, ícones, cores e endereço inicial em `/tele-prompt/`.
- [ ] 2. Configurar a abertura em modo independente e adicionar o ícone da Tela de Início do iPhone.
- [ ] 3. Registrar um service worker com escopo limitado a `/tele-prompt/`.
- [ ] 4. Armazenar em cache os arquivos necessários para abrir e usar o app offline.
- [ ] 5. Atualizar o cache após cada publicação e remover os arquivos de versões antigas.
- [ ] 6. Instalar o app pelo Safari, ativar o modo avião, abrir um roteiro salvo, gravar e reproduzir um clipe.
- [ ] 7. Reconectar o iPhone e conferir se o app recebe uma nova versão e preserva os roteiros e as preferências.

## Fase 07 em detalhe

- [ ] 1. Adicionar uma contagem regressiva opcional antes de iniciar a gravação e a rolagem.
- [ ] 2. Permitir cancelar a contagem e voltar à prévia da câmera.
- [ ] 3. Permitir espelhar a prévia da câmera e manter o texto legível e a orientação original do clipe.
- [ ] 4. Verificar se o navegador oferece reconhecimento de voz e disponibilizar o modo por voz quando houver suporte.
- [ ] 5. Identificar o trecho falado no roteiro e avançar a rolagem conforme a leitura.
- [ ] 6. Permitir voltar à rolagem por velocidade a partir do trecho atual se o reconhecimento falhar.
- [ ] 7. Testar no iPhone a contagem, o espelhamento e a leitura com pausas e repetições e conferir o áudio da gravação.
