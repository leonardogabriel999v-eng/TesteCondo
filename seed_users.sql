-- =============================================================
-- Roblox Condo — Seed: Tabela `users`
-- Dados de exemplo para desenvolvimento e testes.
-- Use INSERT IGNORE para evitar duplicatas em re-execuções.
-- =============================================================

INSERT IGNORE INTO `users`
  (`openId`, `name`, `email`, `loginMethod`, `role`, `createdAt`, `updatedAt`, `lastSignedIn`)
VALUES
  -- Administrador principal
  ('openid_admin_001',
   'Leonardo Gabriel',
   'leonardo@example.com',
   'manus',
   'admin',
   '2025-01-10 08:00:00',
   '2025-01-10 08:00:00',
   '2026-06-20 14:30:00'),

  -- Usuários comuns
  ('openid_user_002',
   'Carlos Henrique',
   'carlos.henrique@example.com',
   'manus',
   'user',
   '2025-03-15 10:22:00',
   '2025-03-15 10:22:00',
   '2026-06-18 09:45:00'),

  ('openid_user_003',
   'Ana Paula',
   'ana.paula@example.com',
   'manus',
   'user',
   '2025-04-02 16:05:00',
   '2025-04-02 16:05:00',
   '2026-06-21 11:10:00'),

  ('openid_user_004',
   'Marcos Vinicius',
   'marcos.vinicius@example.com',
   'manus',
   'user',
   '2025-05-20 13:40:00',
   '2025-05-20 13:40:00',
   '2026-06-19 20:55:00'),

  ('openid_user_005',
   'Juliana Ferreira',
   'juliana.ferreira@example.com',
   'manus',
   'user',
   '2025-06-08 09:15:00',
   '2025-06-08 09:15:00',
   '2026-06-22 08:30:00'),

  ('openid_user_006',
   'Rafael Souza',
   'rafael.souza@example.com',
   'manus',
   'user',
   '2025-07-14 18:00:00',
   '2025-07-14 18:00:00',
   '2026-06-17 22:00:00'),

  ('openid_user_007',
   'Beatriz Lima',
   'beatriz.lima@example.com',
   'manus',
   'user',
   '2025-08-30 07:50:00',
   '2025-08-30 07:50:00',
   '2026-06-21 17:25:00'),

  ('openid_user_008',
   'Pedro Alves',
   'pedro.alves@example.com',
   'manus',
   'user',
   '2025-09-11 12:30:00',
   '2025-09-11 12:30:00',
   '2026-06-20 06:15:00'),

  ('openid_user_009',
   'Fernanda Costa',
   'fernanda.costa@example.com',
   'manus',
   'user',
   '2025-10-05 15:45:00',
   '2025-10-05 15:45:00',
   '2026-06-22 10:00:00'),

  ('openid_user_010',
   'Thiago Rocha',
   'thiago.rocha@example.com',
   'manus',
   'user',
   '2025-11-22 20:10:00',
   '2025-11-22 20:10:00',
   '2026-06-16 19:40:00');

-- =============================================================
-- Verificação: exibe os registros inseridos
-- =============================================================
SELECT `id`, `name`, `email`, `role`, `lastSignedIn`
FROM `users`
ORDER BY `id`;

-- =============================================================
-- Fim do seed
-- =============================================================
