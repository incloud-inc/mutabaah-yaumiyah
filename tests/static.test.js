const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

const appJs = read('app.js');
const indexHtml = read('index.html');
const swJs = read('sw.js');
const readme = read('README.md');
const stylesCss = read('styles.css');

test('Export/Import JSON tetap dihapus secara sengaja', () => {
  assert.doesNotMatch(appJs, /exportBackup|importBackup|importFileInput|btnExportData/);
  assert.doesNotMatch(indexHtml, /btnExportData|importFileInput|Ekspor Cadangan|Impor Cadangan/);
  assert.match(readme, /Export\/Import JSON sudah dihapus secara sengaja/i);
});

test('Data demo palsu tidak lagi di-seed pada pengguna baru', () => {
  assert.doesNotMatch(appJs, /seedDemoActivity/);
  assert.match(appJs, /First run starts with an empty, honest record/);
});

test('Validasi payload Google Drive bersifat ketat dan dipakai sebelum merge', () => {
  assert.match(appJs, /validateBackupSchema\(remotePayload\)/);
  assert.match(appJs, /TASK_ID_REGEX = \/\^\[A-Za-z0-9_-\]\{1,64\}\$\//);
  assert.match(appJs, /MAX_IMAGE_DATA_URL_LENGTH/);
  assert.match(appJs, /MAX_TASKS/);
  assert.match(appJs, /ALLOWED_TASK_CATEGORIES/);
});

test('Access token Google Drive tidak disimpan di localStorage', () => {
  assert.match(appJs, /const GDRIVE_CONFIG_KEY = 'mutabaah_gdrive_config'/);
  assert.doesNotMatch(appJs, /GDRIVE_SESSION_KEY/);

  const saveConfigBlock = appJs.match(/saveGdriveConfig\(\) \{[\s\S]*?\n  \}/);
  assert.ok(saveConfigBlock, 'saveGdriveConfig tidak ditemukan');
  assert.doesNotMatch(saveConfigBlock[0], /token:/);
  assert.match(saveConfigBlock[0], /Never persist access tokens/);
});

test('Atribut ID amalan di-escape sebelum masuk ke DOM', () => {
  assert.match(appJs, /data-task-id="\$\{escapedTaskId\}"/);
  assert.match(appJs, /data-id="\$\{escapedTaskId\}"/);
  assert.match(appJs, /data-task-id="\$\{escapedItemId\}"/);
});

test('Metadata sosial menunjuk ke deployment yang aktif dan bukan domain mati', () => {
  assert.doesNotMatch(indexHtml, /mastatag\.com/);
  assert.match(indexHtml, /https:\/\/mutabaah-yaumiyah-one\.vercel\.app\//);
  assert.match(indexHtml, /property="og:image"/);
  assert.match(indexHtml, /name="twitter:image"/);
});

test('Zoom browser tidak dimatikan', () => {
  assert.doesNotMatch(indexHtml, /user-scalable=no|maximum-scale=1/);
});

test('Service Worker memakai strategi baru dan versi cache yang dinaikkan', () => {
  const cacheVersion = swJs.match(/CACHE_NAME = 'mutabaah-cache-v(\d+)'/);
  assert.ok(cacheVersion, 'CACHE_NAME tidak ditemukan');
  assert.ok(Number(cacheVersion[1]) >= 31, 'CACHE_NAME harus >= v31');
  assert.match(swJs, /handleNavigation/);
  assert.match(swJs, /handleAsset/);
  assert.match(swJs, /event\.request\.mode === 'navigate'/);
  assert.match(swJs, /stale-while-revalidate/);
});

test('Manifest PWA valid dan aset inti tersedia', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.equal(manifest.short_name, 'Mutabaah');
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);

  for (const asset of [
    'index.html',
    'styles.css',
    'app.js',
    'sw.js',
    'manifest.json',
    'og-image.png',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'qris.jpeg',
    'LICENSE'
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, asset)), `Aset hilang: ${asset}`);
  }
});

test('Tema gelap-tema tidak dipaksa menjadi kartu putih', () => {
  assert.doesNotMatch(
    stylesCss,
    /body\.mode-theme-dark[^{]*\{[^}]*background:\s*#ffffff\s*!important/i
  );
  assert.match(stylesCss, /body\.modal-open/);
  assert.match(appJs, /trapModalFocus/);
});

test('Ukuran heatmap selaras dengan tinggi label hari', () => {
  assert.match(stylesCss, /grid-template-rows:\s*repeat\(7,\s*18px\)/);
  assert.match(stylesCss, /grid-auto-columns:\s*18px/);
  assert.match(stylesCss, /\.heatmap-cell\s*\{[^}]*width:\s*18px;[^}]*height:\s*18px;/s);
  assert.match(stylesCss, /\.heatmap-days-legend\s*\{[^}]*height:\s*150px;/s);
  assert.match(stylesCss, /nth-child\(1\)\s*\{\s*grid-row:\s*1;/);
  assert.match(stylesCss, /nth-child\(2\)\s*\{\s*grid-row:\s*3;/);
  assert.match(stylesCss, /nth-child\(3\)\s*\{\s*grid-row:\s*5;/);
  assert.match(stylesCss, /nth-child\(4\)\s*\{\s*grid-row:\s*7;/);
});

test('Aksen teks memakai shade kontras dan mendukung mode tema lama', () => {
  assert.match(appJs, /--theme-primary-strong/);
  assert.match(stylesCss, /var\(--theme-primary-strong,\s*var\(--theme-primary\)\)/);
  assert.match(appJs, /LEGACY_THEME_MODES/);
});

test('README mencerminkan arsitektur saat ini', () => {
  assert.match(readme, /Google Drive/);
  assert.match(readme, /8 kategori/i);
  assert.match(readme, /MIT License/i);
});

test('Kotak Sedekah Subuh memuat tautan Fidyah dan Lain-lain', () => {
  assert.match(appJs, /class="btn-sedekah-action btn-fidyah"/);
  assert.match(appJs, /class="btn-sedekah-action btn-lainnya"/);
  assert.ok(appJs.includes('https://sedekah.id/campaigns/tunaikan-fidyah?ref=tatag-wara-95aw&amp;'));
  assert.ok(appJs.includes('https://sedekah.id/?ref=tatag-wara-95aw&amp;'));
  assert.match(stylesCss, /\.btn-fidyah\s*\{/);
  assert.match(stylesCss, /\.btn-lainnya\s*\{/);
});
