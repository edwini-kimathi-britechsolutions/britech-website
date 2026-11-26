<?php
defined('BRITECH') || exit;
/** @var ?array $sub @var string $token @var bool $done */
$masked = $sub ? preg_replace('/^(.)[^@]*(@.*)$/', '$1***$2', $sub['email']) : '';
?>
<section class="py-20 sm:py-28">
  <div class="<?= CONTAINER ?> max-w-xl">
    <h1 class="text-3xl font-bold tracking-tight text-navy-900">Newsletter preferences</h1>
    <?php if (!$sub): ?>
      <p class="mt-4 text-navy-600">This unsubscribe link isn’t valid. If you keep receiving emails you don’t want, contact us at <a href="mailto:info@britechsolutions.co.tz" class="font-medium text-navy-900 underline">info@britechsolutions.co.tz</a>.</p>
    <?php elseif ($done): ?>
      <p role="status" class="mt-6 flex items-start gap-2 rounded-xl bg-navy-50 px-5 py-4 text-navy-800"><?= icon('CheckCircle2', 'mt-0.5 h-5 w-5 shrink-0') ?> You’ve been unsubscribed and won’t receive further newsletters from us.</p>
    <?php elseif ($sub['unsubscribedAt'] !== null): ?>
      <p class="mt-4 text-navy-600"><?= e($masked) ?> is already unsubscribed.</p>
    <?php else: ?>
      <p class="mt-4 text-navy-600">Unsubscribe <span class="font-semibold text-navy-900"><?= e($masked) ?></span> from Britech Solutions newsletters and updates?</p>
      <form method="post" action="/newsletter/unsubscribe" class="mt-6">
        <input type="hidden" name="token" value="<?= e($token) ?>">
        <button type="submit" class="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 font-semibold text-white transition hover:bg-navy-800">Unsubscribe</button>
      </form>
    <?php endif; ?>
    <p class="mt-10 text-sm text-navy-500"><a href="/privacy" class="underline">Privacy Policy</a></p>
  </div>
</section>
