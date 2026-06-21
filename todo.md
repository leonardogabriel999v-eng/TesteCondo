# Roblox Condo - TODO

## Backend
- [x] Schema do banco: tabelas visits, tokens, games
- [x] Migração SQL aplicada via webdev_execute_sql
- [x] Helper de DB: inserir visita, inserir token, listar jogos
- [x] Variável de ambiente DISCORD_WEBHOOK_URL configurada
- [x] Rota tRPC: games.list (listar jogos)
- [x] Rota tRPC: visits.track (registrar visita + geolocalização + enviar log Discord)
- [x] Rota tRPC: tokens.generate (gerar token único por sessão + registrar no DB)
- [x] Função de envio de embed Discord com IP, país, cidade, ISP, token, jogo
- [x] Coleta de geolocalização via ipapi.co

## Frontend
- [x] Tema dark vermelho/preto no index.css com variáveis CSS
- [x] Fontes Inter via Google Fonts no index.html
- [x] Página principal com header "Roblox Condo"
- [x] Badge de status com efeito pulse
- [x] Grid de cards de jogos com banner, nome, descrição, botão "Play Now"
- [x] Animações de entrada suaves nos cards (fade + translateY)
- [x] Modal de acesso ao jogo com geração de token único
- [x] Exibição do token gerado no modal
- [x] Botão "Access Game" no modal
- [x] Integração frontend → backend via tRPC para tracking e token

## Qualidade
- [x] Testes vitest para rotas de token e visitas
- [x] Checkpoint salvo
