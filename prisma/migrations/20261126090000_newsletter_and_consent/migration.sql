-- CreateTable
CREATE TABLE `Subscriber` (
    `id` VARCHAR(191) NOT NULL,
    `email` VARCHAR(191) NOT NULL,
    `name` VARCHAR(120) NULL,
    `source` VARCHAR(40) NOT NULL,
    `token` VARCHAR(64) NOT NULL,
    `ip` VARCHAR(64) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `unsubscribedAt` DATETIME(3) NULL,

    UNIQUE INDEX `Subscriber_email_key`(`email`),
    UNIQUE INDEX `Subscriber_token_key`(`token`),
    INDEX `Subscriber_unsubscribedAt_createdAt_idx`(`unsubscribedAt`, `createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Consent` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `email` VARCHAR(191) NOT NULL,
    `kind` ENUM('PRIVACY', 'MARKETING', 'MEDIA') NOT NULL,
    `granted` BOOLEAN NOT NULL,
    `source` VARCHAR(40) NOT NULL,
    `inquiryId` VARCHAR(191) NULL,
    `version` VARCHAR(20) NOT NULL,
    `ip` VARCHAR(64) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Consent_email_kind_createdAt_idx`(`email`, `kind`, `createdAt`),
    INDEX `Consent_inquiryId_idx`(`inquiryId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

