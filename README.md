# Mini Renk Seçici

Windows için küçük bir masaüstü renk yakalama ve CSS palet aracı. Kaynak arayüz, sağlanan `color.html` dosyasındaki renk teorisi seçenekleri ve palet mantığı temel alınarak yeniden düzenlendi.

## Özellikler
- Windows masaüstünün ekran görüntüsü üzerinden nokta seçerek renk yakalama (Electron `desktopCapturer`).
- HEX ve RGB değerlerini görüntüleme; HEX kopyalama.
- Analog, monokrom, tamamlayıcı ve üçlü renk paletleri.
- Rastgele renk üretme.
- Küçük, yeniden boyutlandırılabilir pencere.

## Geliştirme
Node.js LTS kurulu olmalı. Proje klasöründe:

```bash
npm install
npm start
```

## Windows EXE kurulum dosyası
Windows üzerinde:

```bash
npm run dist
```

Kurulum dosyası `dist/` klasörüne çıkar. GitHub Actions kullanmadan da yerel olarak oluşturabilirsin. GitHub'a kaynak kodunu yüklediğinde `.exe` otomatik oluşmaz; EXE üretmek için yukarıdaki komutu Windows'ta çalıştır veya GitHub Actions iş akışı ekle.

## Ekrandan renk seçme
“Windows ekranından seç” düğmesi ana ekranın görüntüsünü alır ve görüntüyü tam ekran kaplama olarak gösterir. İstediğin piksele tıklayınca o noktanın rengi seçilir. Bu sürüm birincil ekranı hedefler. Çoklu monitör desteği sonraki geliştirmede eklenebilir.

## Güvenlik
Ekran görüntüsü yalnızca yerel uygulama içinde işlenir; bir sunucuya gönderilmez.


## Uygulama ikonu

Windows EXE, `assets/icon.ico` dosyasındaki özel renk çarkı ve damlalık ikonunu kullanır. Kaynak PNG: `assets/icon.png`.
