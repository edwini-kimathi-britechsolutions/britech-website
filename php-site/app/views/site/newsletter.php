<?php
defined('BRITECH') || exit;
/** @var bool $ok @var ?string $error */
?>
<section class="py-20 sm:py-28">
  <div class="<?= CONTAINER ?> max-w-2xl">
    <h1 class="text-3xl font-bold tracking-tight text-navy-900">Stay informed</h1>
    <p class="mt-3 text-navy-600">Company news, project insights, service updates and event invitations from Britech Solutions.</p>
    <div class="mt-8 rounded-2xl bg-navy-950 p-6 sm:p-8">
      <?php if ($ok): ?>
      <p role="status" class="flex items-start gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm text-white"><?= icon('CheckCircle2', 'mt-0.5 h-4 w-4 shrink-0') ?> Thank you for subscribing. You can unsubscribe at any time from the link in our emails.</p>
      <?php else: ?>
      <?= newsletter_form($error) ?>
      <?php endif; ?>
    </div>
  </div>
</section>
