<?php
defined('BRITECH') || exit;

/*
 * Newsletter sign-ups and the consent log (same tables as the Node.js version).
 * Sites installed before these tables existed get them created on first use.
 */

const NEWSLETTER_WINDOW = 3600;
const NEWSLETTER_MAX_PER_HOUR = 5;
const NEWSLETTER_MIN_FILL_SECONDS = 2;

function ensure_newsletter_tables(): void
{
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;
    db()->exec("CREATE TABLE IF NOT EXISTS `Subscriber` (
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
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    db()->exec("CREATE TABLE IF NOT EXISTS `Consent` (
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
    ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
}

/** @param array<string, bool> $items kind => granted, e.g. ['PRIVACY' => true, 'MARKETING' => false] */
function record_consents(string $email, array $items, string $source, ?string $ip = null, ?string $inquiryId = null): void
{
    ensure_newsletter_tables();
    $version = data('consents')['version'];
    foreach ($items as $kind => $granted) {
        db_insert('Consent', [
            'email' => $email,
            'kind' => $kind,
            'granted' => (bool) $granted,
            'source' => $source,
            'inquiryId' => $inquiryId,
            'version' => $version,
            'ip' => $ip !== null ? mb_substr($ip, 0, 64) : null,
            'createdAt' => now_utc(),
        ]);
    }
}

/** Adds or re-activates a subscriber. Silent for addresses already on the list. */
function newsletter_subscribe(string $email, ?string $name, string $source, ?string $ip = null): void
{
    ensure_newsletter_tables();
    $existing = row('SELECT id, unsubscribedAt FROM `Subscriber` WHERE email = ?', [$email]);
    if ($existing) {
        if ($existing['unsubscribedAt'] !== null) {
            q('UPDATE `Subscriber` SET unsubscribedAt = NULL, source = ? WHERE id = ?', [$source, $existing['id']]);
        }
        return;
    }
    db_insert('Subscriber', [
        'id' => new_id(),
        'email' => $email,
        'name' => $name ?: null,
        'source' => $source,
        'token' => bin2hex(random_bytes(24)),
        'ip' => $ip !== null ? mb_substr($ip, 0, 64) : null,
        'createdAt' => now_utc(),
    ]);
}

function unsubscribe_url(string $token): string
{
    return site_url() . '/newsletter/unsubscribe?token=' . $token;
}

/** Footer form handler. Returns an error message, or null on success. */
function submit_newsletter(): ?string
{
    if (input('website') !== '') {
        return null;
    }
    $age = form_token_age(input('t', 200));
    if ($age === null || $age > 86400) {
        return 'This form has expired. Please try again.';
    }
    if ($age < NEWSLETTER_MIN_FILL_SECONDS) {
        return 'Please try again in a moment.';
    }
    if (input('consent_marketing') !== 'on') {
        return 'Please tick the box to agree to receive our updates.';
    }
    $email = mb_strtolower(input_trim('email', 400));
    if (!is_email($email) || mb_strlen($email) > 191) {
        return 'Enter a valid email address.';
    }
    $ip = client_ip();
    $key = "nl:{$ip}";
    if (attempts_since($key, NEWSLETTER_WINDOW) >= NEWSLETTER_MAX_PER_HOUR) {
        return 'Too many sign-ups from your connection. Please try again later.';
    }
    record_attempt($key);
    newsletter_subscribe($email, null, 'newsletter', $ip);
    record_consents($email, ['MARKETING' => true], 'newsletter', $ip);
    return null;
}
