<?php
defined('BRITECH') || exit;
$policy = data('privacyPolicy');
$updated = gmdate('j F Y', strtotime($policy['updated'] . ' 00:00:00 UTC'));

/** Escapes text and turns bare URLs and email addresses into links. */
$linkify = function (string $text): string {
    $parts = preg_split('~(https?://\S+|[\w.+-]+@[\w-]+\.[\w.]+)~', $text, -1, PREG_SPLIT_DELIM_CAPTURE);
    $out = '';
    foreach ($parts as $p) {
        if (preg_match('~^https?://~', $p)) {
            $out .= '<a href="' . e($p) . '" target="_blank" rel="noopener noreferrer" class="font-medium text-navy-900 underline underline-offset-2">' . e($p) . '</a>';
        } elseif (preg_match('~^[\w.+-]+@[\w-]+\.[\w.]+$~', $p)) {
            $out .= '<a href="mailto:' . e($p) . '" class="font-medium text-navy-900 underline underline-offset-2">' . e($p) . '</a>';
        } else {
            $out .= e($p);
        }
    }
    return $out;
};
?>
<?= page_hero('Legal', 'Privacy Policy', 'Britech Solutions Ltd · Last updated ' . $updated) ?>
<section class="py-16 sm:py-20">
  <div class="<?= CONTAINER ?> grid gap-12 lg:grid-cols-12">
    <nav aria-label="Sections" class="hidden lg:col-span-4 lg:block">
      <ol class="sticky top-28 space-y-1.5 text-sm">
        <?php foreach ($policy['sections'] as $i => $s): ?>
        <li><a href="#section-<?= $i + 1 ?>" class="text-navy-500 hover:text-navy-900"><?= $i + 1 ?>. <?= e($s['title']) ?></a></li>
        <?php endforeach; ?>
      </ol>
    </nav>
    <article class="leading-relaxed text-navy-600 lg:col-span-8">
      <?php foreach ($policy['sections'] as $i => $s): ?>
      <section id="section-<?= $i + 1 ?>" class="scroll-mt-28 border-b border-navy-100 pb-8 pt-8 first:pt-0 last:border-0">
        <h2 class="text-xl font-bold text-navy-900"><?= $i + 1 ?>. <?= e($s['title']) ?></h2>
        <?php foreach ($s['blocks'] as $b): ?>
          <?php if (isset($b['h'])): ?>
          <h3 class="mt-6 font-semibold text-navy-900"><?= e($b['h']) ?></h3>
          <?php elseif (isset($b['ul'])): ?>
          <ul class="mt-3 list-disc space-y-1.5 pl-6 marker:text-navy-300">
            <?php foreach ($b['ul'] as $li): ?><li><?= $linkify($li) ?></li><?php endforeach; ?>
          </ul>
          <?php elseif (isset($b['address'])): ?>
          <address class="mt-3 rounded-xl border border-navy-100 bg-navy-50/60 p-5 not-italic">
            <?php foreach ($b['address'] as $line): ?><span class="block"><?= $linkify($line) ?></span><?php endforeach; ?>
          </address>
          <?php else: ?>
          <p class="mt-3"><?= $linkify($b['p']) ?></p>
          <?php endif; ?>
        <?php endforeach; ?>
      </section>
      <?php endforeach; ?>
      <div class="mt-10 rounded-2xl bg-navy-900 p-7 text-navy-200">
        <?php foreach ($policy['closing'] as $i => $line): ?>
        <p class="<?= $i === 0 ? 'font-semibold text-white' : 'mt-1' ?>"><?= e($line) ?></p>
        <?php endforeach; ?>
      </div>
    </article>
  </div>
</section>
