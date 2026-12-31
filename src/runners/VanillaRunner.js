const { exec } = require('child_process');
const path = require('path');

// Çalıştırmak istediğin tag'i buraya yazabilirsin
// İstersen boş bırakıp ('') tüm testleri çalıştırabilirsin
const tagName = '@products';

// Tag boş bırakılırsa --grep parametresini ekleme
const command = tagName
    ? `npx playwright test --grep "${tagName}"`
    : `npx playwright test`;

// Dosya src/runners içinde olduğu için çalışma dizinini proje köküne (2 üst klasör) ayarla
const projectRoot = path.resolve(__dirname, '../../');

console.log(`🚀 Test başlatılıyor... Komut: ${command}\n`);

exec(command, { cwd: projectRoot }, (error, stdout, stderr) => {
    // Test çıktısını konsola yazdır
    if (stdout) {
        console.log(stdout);
    }

    // Hata çıktısı varsa (genelde uyarılar buraya düşer) yazdır
    if (stderr) {
        console.error(stderr);
    }

    // Komut bittiğinde (hata ile veya başarılı) mesaj ver
    if (error) {
        console.error(`\n❌ Testler çalışırken hata oluştu: ${error.message}`);
        process.exit(1); // Hata kodu ile çık
    } else {
        console.log(`\n✅ Testler başarıyla tamamlandı!`);
    }
});