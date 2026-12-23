# ITower

Bilişim temalı, tek dokunuşla oynanan bir kule dizme oyunu. Vinçteki sunucuyu doğru anda bırak, kuleyi yükselt.

![Açılış ekranı, üçlü güvenlik zinciri, virüs uyarısı ve görevler](docs/ekranlar.png)

- **Özgün kural:** Aynı modüller (kod, veri, güvenlik) üst üste gelince kablolarla bağlanır. Üçlü zincir özel güç verir: yavaş vinç, onarım ya da kalkan.
- **Sürpriz olaylar:** Virüslü sunucular ve elektrik kesintisi.
- **Geri dönme nedeni:** Günlük görevler, gün serisi, unvanlar ve açılan renkler.
- **Bildirimler:** Yalnızca izin verilirse, günde üç kez (09.00, 13.00, 20.00) ve oyuncunun yazdığı adla: "Günaydın, Ada!". Sunucu yok, veri telefondan çıkmaz.
- **Gizlilik:** İlk açılışta onay istenir. Kabul edilmezse oyun oynanır ama hiçbir şey kaydedilmez.

## Tasarım kararları

- **Anlamlı seçim:** Beklemek doğru modülü getirir ama vinci hızlandırır. Oyuncu her katta riskle ödül arasında karar verir.
- **Oynanıştan gelen düzeltmeler:** İlk denemede eşleşmelerin hiç gelmediği görüldü. Modüller rastgele gelmeye başladı, vince sıradaki modülü gösteren bir balon eklendi. Kaybolan virüs uyarısı da oyun içinde sabit bir etikete dönüştü.
- **Sade araçlar:** Oyun motoru yok. Çizim Canvas 2D, ses Web Audio ile yapılır, uygulama Capacitor ile paketlenir.

Oyunun fikri, teması ve yönü özge soğancı'ya aittir. Kod, yapay zekâ (Claude) ile birlikte geliştirildi.

## Yapı

| Dosya | Görevi |
|---|---|
| `src/index.html` | Oyunun tamamı: kurallar, çizim, ses, görevler |
| `src/mobil.js` | iPhone köprüsü: bildirim ve titreşim |
| `scripts/build.mjs` | Oyunu internetsiz çalışacak biçimde `www/` klasörüne hazırlar |
| `ios/` | Xcode projesi (Capacitor) |

## iPhone'da çalıştırma (Mac gerekir)

1. [Node.js](https://nodejs.org) 22 ve App Store'dan Xcode'u kur.
2. Bu klasörde `npm ci`, sonra `npm run ios` çalıştır. Xcode açılır.
3. Xcode'da **App > Signing & Capabilities > Team** alanından Apple hesabını seç. "Bundle Identifier" kullanımda uyarısı çıkarsa `com.adin.itower` gibi bir şey yaz.
4. iPhone'unu kabloyla bağla, üstten seç ve ▶ düğmesine bas.
