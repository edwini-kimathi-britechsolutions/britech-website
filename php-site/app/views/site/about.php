<?php
defined('BRITECH') || exit;
$about = data('about');
$company = data('company');
?>
<?= page_hero('About Britech', $company['motto'], 'Britech Solutions Ltd is ' . preg_replace('/^A /', 'a ', $company['summary'])) ?>

<!-- Who we are -->
<section class="py-20 sm:py-24">
  <div class="<?= CONTAINER ?> grid gap-14 lg:grid-cols-2 lg:items-start">
    <div>
      <?= section_heading('Who we are', 'Integrated expertise for complex challenges', '', false) ?>
      <div class="mt-6 space-y-4 text-lg leading-relaxed text-navy-500">
        <?php foreach ($about['whoWeAre'] as $p): ?><p><?= e($p) ?></p><?php endforeach; ?>
      </div>
    </div>
    <div class="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 lg:sticky lg:top-28">
      <?php foreach (data('stats') as $st): ?>
      <div class="bg-white p-8">
        <?= count_up($st['value'], 'block text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl') ?>
        <p class="mt-2 text-navy-500"><?= e($st['label']) ?></p>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- Vision, mission, purpose -->
<section class="pb-20 sm:pb-24">
  <div class="<?= CONTAINER ?> grid gap-6 lg:grid-cols-3">
    <?php foreach ([
        ['Eye', 'Our vision', '', [$about['vision']]],
        ['Target', 'Our mission', '', [$about['mission']]],
        ['Compass', 'Our purpose', $about['purposeTitle'], $about['purpose']],
    ] as [$ic, $title, $lead, $body]): ?>
    <div class="rounded-3xl border border-navy-100 bg-white p-8">
      <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-900"><?= icon($ic, 'h-6 w-6') ?></span>
      <h2 class="mt-5 text-2xl font-bold text-navy-900"><?= e($title) ?></h2>
      <?php if ($lead): ?><p class="mt-3 font-semibold text-navy-800"><?= e($lead) ?></p><?php endif; ?>
      <?php foreach ($body as $p): ?><p class="mt-3 leading-relaxed text-navy-600"><?= e($p) ?></p><?php endforeach; ?>
    </div>
    <?php endforeach; ?>
  </div>
</section>

<!-- Practices -->
<section class="border-y border-navy-100 bg-navy-50/50 py-20 sm:py-24">
  <div class="<?= CONTAINER ?>">
    <?= section_heading('What we do', 'Three practices, one integrated team', '', false) ?>
    <p class="mt-6 max-w-3xl text-lg leading-relaxed text-navy-500"><?= e(data('positioning')[1]) ?></p>
    <div class="mt-12 grid gap-5 lg:grid-cols-3">
      <?php foreach (data('practices') as $pr): ?>
      <a href="<?= e(practice_href($pr)) ?>" class="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-7 transition hover:border-navy-300 hover:shadow-lg hover:shadow-navy-900/5">
        <div class="flex items-center justify-between">
          <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white"><?= icon($pr['icon'], 'h-6 w-6') ?></span>
          <span class="text-3xl font-extrabold tracking-tight text-navy-100"><?= e($pr['number']) ?></span>
        </div>
        <h3 class="mt-5 text-lg font-semibold text-navy-900"><?= e($pr['title']) ?></h3>
        <p class="mt-1 font-medium text-navy-700"><?= e($pr['tagline']) ?></p>
        <p class="mt-3 flex-1 leading-relaxed text-navy-500"><?= e($pr['short']) ?></p>
        <span class="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-900">Learn more <?= icon('ArrowRight', 'h-4 w-4 transition group-hover:translate-x-1') ?></span>
      </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- Approach -->
<section class="py-20 sm:py-24">
  <div class="<?= CONTAINER ?>">
    <?= section_heading('Our approach', e($about['approachTitle']), $about['approachIntro'], false) ?>
    <ol class="mt-12 grid gap-px overflow-hidden rounded-3xl border border-navy-100 bg-navy-100 sm:grid-cols-2 lg:grid-cols-5">
      <?php foreach (data('engagementProcess') as $i => $step): ?>
      <li class="bg-white p-7">
        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-sm font-semibold text-white"><?= $i + 1 ?></span>
        <h3 class="mt-5 font-semibold text-navy-900"><?= e($step['title']) ?></h3>
        <p class="mt-2 text-sm leading-relaxed text-navy-500"><?= e($step['text']) ?></p>
      </li>
      <?php endforeach; ?>
    </ol>
  </div>
</section>

<!-- Why partner -->
<section class="border-y border-navy-100 bg-navy-50/50 py-20 sm:py-24">
  <div class="<?= CONTAINER ?>">
    <?= section_heading('Why Britech', 'Why partner with Britech?') ?>
    <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <?php foreach (data('highlights') as $h): ?>
      <div class="rounded-2xl border border-navy-100 bg-white p-7">
        <span class="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white"><?= icon($h['icon'], 'h-6 w-6') ?></span>
        <h3 class="mt-5 text-lg font-semibold text-navy-900"><?= e($h['title']) ?></h3>
        <p class="mt-2 leading-relaxed text-navy-500"><?= e($h['text']) ?></p>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- Values -->
<section class="py-20 sm:py-24">
  <div class="<?= CONTAINER ?>">
    <?= section_heading('Our core values', 'What we stand for') ?>
    <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      <?php foreach (data('values') as $v): ?>
      <div class="border-t-2 border-navy-100 pt-5">
        <h3 class="text-lg font-semibold text-navy-900"><?= e($v['title']) ?></h3>
        <p class="mt-2 text-sm leading-relaxed text-navy-500"><?= e($v['text']) ?></p>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- Commitment + team -->
<section class="pb-8">
  <div class="<?= CONTAINER ?> space-y-6">
    <div class="rounded-3xl border border-navy-100 bg-navy-50/60 p-8 sm:p-12">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-navy-500">Our commitment</p>
      <h2 class="mt-4 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl"><?= e($about['commitmentTitle']) ?></h2>
      <p class="mt-5 max-w-4xl text-lg leading-relaxed text-navy-600"><?= e($about['commitment']) ?></p>
    </div>
    <div class="rounded-3xl bg-navy-900 p-8 sm:p-12">
      <p class="text-xs font-semibold uppercase tracking-[0.2em] text-white">Our team</p>
      <p class="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">“Run it like you own it.”</p>
      <p class="mt-5 max-w-3xl text-lg leading-relaxed text-navy-200">The key to our success lies in our passionate, professional, and highly skilled team, which brings together years of experience across transformative projects. Our team blends youthful energy and innovation with the depth and wisdom of seasoned experts, united by a shared vision, creativity, and purpose.</p>
    </div>
  </div>
</section>

<section class="py-16">
  <div class="<?= CONTAINER ?>"><p class="mb-6 text-center text-sm font-medium text-navy-400">Technology partners we work with</p></div>
  <?= partner_marquee() ?>
</section>

<?= cta() ?>
