# Sala do Lima — V3 Studio

Aplicativo de voz, vídeo, tela compartilhada e chat, sem conta. Interface em português, adaptada a desktop e celular. O projeto contém apenas arquivos na raiz.

## Publicar
1. Extraia o ZIP e envie todos os arquivos soltos para a raiz do seu repositório GitHub.
2. Na Netlify, importe o repositório. Use o diretório de publicação `.` e deixe o comando de build vazio. O `netlify.toml` já contém esses valores.
3. Abra o endereço HTTPS gerado. Crie uma sala e copie o convite para outro dispositivo. Não é necessário instalar Node no computador para hospedar ou usar.

## Studio
- Microfone com pedido de 48 kHz mono, cancelamento de eco, supressão de ruído e AGC do navegador. Processamento Web Audio com ganho de 0–200%, compressor e medidor. Desative AGC se preferir ganho manual. Use fones para reduzir retorno.
- Push-to-talk: ative o microfone, ligue PTT nos ajustes e segure V para falar. M alterna microfone, D alterna áudio. Soltar V, perder foco ou esconder a página interrompe PTT. A função Liberar dispositivo encerra a captura do microfone.
- Transmissão: presets 720p30, 1080p30, 1080p60 e 1440p60, bitrate máximo solicitado, áudio da fonte quando suportado. Reinicie a captura após alterar perfil. O navegador e a rede negociam a resolução, FPS, codec e bitrate efetivos; os presets não são garantia de desempenho.
- Tela cheia de cada transmissão, destaque fixável, volume individual, volume geral, seleção de dispositivos (saída quando suportada), lista de participantes, chat, mensagens rápidas e contador de mensagens não lidas. Ajustes salvos localmente no navegador.
- Dados de conexão: RTT médio das conexões diretas, perda acumulada de pacotes recebidos e estimativa de taxa total de envio. Sem dados quando indisponíveis.

## Rede e limites
Trystero 0.27.0 é carregado por CDN; usa WebRTC e relays públicos de sinalização. Não existe backend próprio, armazenamento de mensagens ou serviço TURN contratado. Salas de até 8 usuários configuradas; para grupos grandes e redes restritivas, uma infraestrutura SFU/TURN é recomendada. A transmissão de tela pode não estar disponível em navegadores móveis. Qualidade real não garantida. O código mantém o namespace das salas V2 para facilitar transição; recomenda-se todos na V3.

## Validação
`node --test tests.js`: 6 testes unitários aprovados. Sintaxe JS verificada. Interface exercitada em Chromium com transporte, captura e Fullscreen API simulados devido às políticas do ambiente: entrada, lista de participantes, mic/mute, câmera, silenciar áudio, fixar tela, seleção da tela remota para fullscreen, chat, mensagens rápidas, configuração, PTT, saída e layout móvel. Sem exceções JS durante o teste. Não foi possível testar o CDN, os relays, chamadas pela internet, fullscreen nativo, dispositivos físicos ou medir qualidade real. Antes de usar com o grupo, teste duas redes distintas e compartilhe uma tela com áudio. A prévia HTML fornecida separadamente é demonstrativa e não deve ser publicada como o aplicativo de produção.
