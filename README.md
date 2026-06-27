# Schumann Rezonansı & Kozmik Akış (Mobile Web SPA)

Bu proje, mobil uygulamadaki Schumann Rezonansı sayfasının doğrudan bağımsız bir mobil web uygulaması (Single Page Application - SPA) olarak tasarlanmış halidir.

## Özellikler

- **Premium Kozmik Arayüz:** Yıldızların ve manyetik alan dalgalanmalarının arka planda hareket ettiği, modern Outfit tipografisine ve cam morfizmine (glassmorphism) sahip lüks tasarım.
- **Duyarlı Tasarım (Responsive):** Masaüstü tarayıcılarda şık bir telefon çerçevesi (mockup) ile native hissi verirken, mobil cihazlarda ekranı tamamen kaplar.
- **Canlı NOAA Entegrasyonu:** Gerçek zamanlı güneş fırtınası ve iyonosfer hareketleri için NOAA Planetary K-Index verilerini anlık olarak çeker. CORS engeli durumunda kesintisiz yüksek çözünürlüklü yedek veri hattını devreye sokar.
- **İnteraktif Schumann Spektrogramı:** Canvas tabanlı rezonans şelale grafiği. Dokunarak veya sürükleyerek saatlik blokların detaylarını (Hz frekans genlikleri, Kp seviyesi ve enerjisel yorumları) inceleyebilirsiniz.
- **Jeomanyetik Kp Eğilim Grafiği:** Son 72 saatlik ölçümleri ve gelecek 24 saatlik tahmin bloklarını (kesikli sınır çizgileri ile) dinamik olarak listeler.
- **Kozmik Enerji Simülatörü:** Kp seviyesini manually (0.0 ile 9.0 arasında) değiştirerek, arayüz renklerinin, çakra uyarım derecelerinin ve spektrogramın bu duruma nasıl tepki verdiğini test etmenizi sağlar.
- **Simüle Bildirim Sistemi:** Kozmik uyanış portallarında ve jeomanyetik fırtınalarda tarayıcı veya in-app uyanış bildirimleri gönderir.

## Dosya Yapısı

- `index.html`: Uygulamanın temel iskeleti ve SEO meta verileri.
- `style.css`: Tüm CSS değişkenlerini, canlandırmaları (animasyonları) ve mobil şablon tasarım sistemini içerir.
- `app.js`: NOAA API entegrasyonunu, Canvas spektrogram çizim motorunu, yıldız canlandırmasını ve simülatör yönetimini kontrol eder.

## Nasıl Çalıştırılır?

Projeyi çalıştırmak için herhangi bir paket yüklemeye gerek yoktur. `index.html` dosyasını tarayıcınızda doğrudan açabilir veya yerel bir canlı sunucu (`live-server` veya `python -m http.server`) yardımıyla çalıştırabilirsiniz.
