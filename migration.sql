-- =============================================================
-- Roblox Condo — Script de Migração SQL
-- Compatível com: MySQL 8.0+ | PlanetScale | TiDB Cloud | Railway
-- Execute este script uma única vez no seu banco de dados.
-- =============================================================

-- -------------------------------------------------------------
-- Tabela: users
-- Armazena os usuários autenticados via OAuth.
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `id`            INT            NOT NULL AUTO_INCREMENT,
  `openId`        VARCHAR(64)    NOT NULL,
  `name`          TEXT           NULL,
  `email`         VARCHAR(320)   NULL,
  `loginMethod`   VARCHAR(64)    NULL,
  `role`          ENUM('user','admin') NOT NULL DEFAULT 'user',
  `createdAt`     TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updatedAt`     TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `lastSignedIn`  TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_openId_unique` (`openId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Tabela: games
-- Catálogo de jogos exibidos na listagem principal.
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `games` (
  `id`          INT           NOT NULL AUTO_INCREMENT,
  `name`        VARCHAR(128)  NOT NULL,
  `description` TEXT          NULL,
  `tag`         VARCHAR(64)   NULL,
  `banner`      TEXT          NULL,
  `active`      INT           NOT NULL DEFAULT 1,
  `createdAt`   TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Tabela: tokens
-- Tokens de acesso únicos gerados por sessão de visitante.
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `tokens` (
  `id`        INT           NOT NULL AUTO_INCREMENT,
  `token`     VARCHAR(64)   NOT NULL,
  `gameId`    INT           NULL,
  `gameName`  VARCHAR(128)  NULL,
  `ip`        VARCHAR(64)   NULL,
  `used`      INT           NOT NULL DEFAULT 0,
  `createdAt` TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `tokens_token_unique` (`token`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Tabela: visits
-- Registro de cada interação de visitante (log de acesso).
-- Inclui dados de geolocalização por IP e o token gerado.
-- -------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `visits` (
  `id`        INT           NOT NULL AUTO_INCREMENT,
  `ip`        VARCHAR(64)   NULL,
  `country`   VARCHAR(128)  NULL,
  `city`      VARCHAR(128)  NULL,
  `isp`       VARCHAR(256)  NULL,
  `gameId`    INT           NULL,
  `gameName`  VARCHAR(128)  NULL,
  `token`     VARCHAR(64)   NULL,
  `userAgent` TEXT          NULL,
  `createdAt` TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -------------------------------------------------------------
-- Dados iniciais: jogos padrão
-- Remova ou edite conforme necessário.
-- -------------------------------------------------------------
INSERT IGNORE INTO `games` (`name`, `description`, `tag`, `active`) VALUES
  ('Fun Combat',   'Jump into intense battles with friends. Fast-paced action with unique mechanics and epic arenas that keep you on the edge of your seat.', 'ACTION', 1),
  ('Social World', 'Explore a creative interactive world filled with challenges, surprises, and social gameplay. Connect with players from around the globe.', 'SOCIAL', 1),
  ('Sword Game',   'Master the art of blade combat. Duel opponents, unlock legendary weapons, and rise through the ranks to become the ultimate swordsman.', 'COMBAT', 1),
  ('Condo Party',  'Join the ultimate social experience. Meet new players, explore exclusive spaces, and enjoy a variety of mini-games together.', 'PARTY',  1);

-- =============================================================
-- Fim do script de migração
-- =============================================================
