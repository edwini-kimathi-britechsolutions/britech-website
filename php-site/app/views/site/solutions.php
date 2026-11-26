<?php defined('BRITECH') || exit; ?>
<?= page_hero('What we do', 'Integrated Expertise. Innovative Solutions. Sustainable Impact.', 'We combine digital transformation, engineering, and strategic advisory expertise to help organisations solve complex challenges, improve performance, and build a more resilient future.') ?>
<?php foreach (data('practices') as $i => $pr): $list = services_in($pr['slug']); ?>
<section id="<?= e($pr['slug']) ?>" class="scroll-mt-24 py-16 sm:py-20<?= $i % 2 ? ' bg-navy-50/50' : '' ?>">
  <div class="<?= CONTAINER ?>">
    <div class="grid gap-10 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <div class="flex items-center gap-4">
          <span class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-white"><?= icon($pr['icon'], 'h-7 w-7') ?></span>
          <span class="text-4xl font-extrabold tracking-tight text-navy-200"><?= e($pr['number']) ?></span>
        </div>
        <h2 class="mt-6 text-3xl font-bold tracking-tight text-navy-900"><?= e($pr['title']) ?></h2>
        <p class="mt-2 text-lg font-medium text-navy-700"><?= e($pr['tagline']) ?></p>
        <div class="mt-5 space-y-4 leading-relaxed text-navy-500">
          <?php foreach ($pr['intro'] as $p): ?><p><?= e($p) ?></p><?php endforeach; ?>
        </div>
      </div>
      <div class="lg:col-span-7">
        <ul class="grid gap-3 sm:grid-cols-2">
          <?php foreach ($pr['capabilities'] as $c): ?>
          <li class="flex gap-3 rounded-xl border border-navy-100 bg-white p-4 text-sm font-medium text-navy-800"><?= icon('Check', 'mt-0.5 h-4 w-4 shrink-0 text-navy-900') ?> <?= e($c) ?></li>
          <?php endforeach; ?>
        </ul>
        <p class="mt-6 leading-relaxed text-navy-600"><?= e($pr['closing']) ?></p>
      </div>
    </div>
    <?php if (count($list) === 1): ?>
      <a href="/solutions/<?= e($list[0]['slug']) ?>" class="mt-10 inline-flex items-center gap-1 font-semibold text-navy-900 underline-offset-4 hover:underline">More about <?= e($pr['title']) ?> <?= icon('ArrowRight', 'h-4 w-4') ?></a>
    <?php else: ?>
      <h3 class="mt-14 text-sm font-semibold uppercase tracking-[0.2em] text-navy-500"><?= e($pr['title']) ?> services</h3>
      <div class="mt-5 grid gap-5 md:grid-cols-2">
        <?php foreach ($list as $s): ?>
        <a href="/solutions/<?= e($s['slug']) ?>" class="group flex gap-6 rounded-2xl border border-navy-100 bg-white p-7 transition hover:-translate-y-1 hover:border-navy-300 hover:shadow-xl hover:shadow-navy-900/5">
          <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900"><?= icon($s['icon'], 'h-6 w-6') ?></span>
          <div>
            <h4 class="text-xl font-semibold text-navy-900"><?= e($s['title']) ?></h4>
            <p class="mt-2 leading-relaxed text-navy-500"><?= e($s['short']) ?></p>
            <span class="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy-900">Learn more <?= icon('ArrowRight', 'h-4 w-4 transition group-hover:translate-x-1') ?></span>
          </div>
        </a>
        <?php endforeach; ?>
      </div>
    <?php endif; ?>
  </div>
</section>
<?php endforeach; ?>
<?= cta() ?>
