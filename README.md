# 8 Vezir Problemi - Genetik Algoritma Çözümü

## Web uygulaması (Vercel)

Proje, aynı genetik algoritmayı tarayıcıda görselleştiren statik bir web arayüzü içerir.
Uygulamayı bilgisayarınızda açmak için `index.html` dosyasını tarayıcıda açmanız yeterlidir.
Simülasyon tamamen tarayıcıda çalışır; sunucu, Python kurulumu veya ek paket gerekmez.
Arayüzdeki **Algoritma Ayarları** bölümünden birey sayısı (2–100), çaprazlama ve mutasyon
yüzdeleri (%0–100) ile maksimum iterasyon (1–5000) değiştirilebilir. Değerler yeni
çalıştırmada uygulanır; mevcut denemenin parametreleri değiştirilmez.

Vercel'e dağıtmak için:

1. Projeyi bir GitHub deposuna gönderin ve Vercel'de **Add New Project** ile depoyu içe aktarın.
2. **Framework Preset** olarak **Other** seçin.
3. Build komutunu boş bırakın; **Output Directory** değerini `.` yapın.
4. **Deploy** düğmesine basın.

Vercel proje kökündeki `index.html`, `style.css` ve `app.js` dosyalarını statik olarak yayınlar.
`8 vezir.py` dosyası, terminalde çalıştırılabilen özgün Python sürümü olarak korunmuştur.

## 📋 Proje Hakkında

Bu proje, **klasik bilgisayar bilimi problemi** olan **8 Vezir Problemi**'ni **Genetik Algoritma** kullanarak çözen bir Python uygulamasıdır. Proje, üniversite ders kapsamında yapay zeka ve Genetik algoritmalar konusunu uygulamalı olarak anlatmak için geliştirilmiştir.

## 🎯 Problemin Tanımı

**8 Vezir Problemi**, 8×8 satranç tahtasına 8 veziri öyle yerleştirme problemidir ki:
- Hiçbir iki vezir aynı satırda olmayacak
- Hiçbir iki vezir aynı sütunda olmayacak  
- Hiçbir iki vezir aynı çapraz çizgide olmayacak

Bu problem 92 farklı çözüme sahiptir.

## 🧬 Kullanılan Yöntem: Genetik Algoritma

Genetik Algoritma, doğadaki evrim sürecinden ilham alan bir meta-sezgisel arama algoritmasıdır. Bu uygulamada:

### 1. **Popülasyon (Population)**
- Başlangıçta rastgele 10 birey (kromozom) oluşturulur
- Her birey, 1-8 arası sırası değiştirilmiş sayılar listesi

### 2. **Uygunluk Fonksiyonu (Fitness)**
- Ceza hesaplanır: Çakışan vezir çiftleri ne kadar fazlaysa, ceza o kadar yüksek
- Hedef: Ceza = 0 (geçerli bir çözüm)

### 3. **Seçilim (Selection)**
- Popülasyon her iterasyonda ceza değerine göre sıralanır
- En uygun bireylerin çoğalması sağlanır

### 4. **Çaprazlama (Crossover)**
- İki ebeveynden rastgele seçilen bir bölge korunur
- Kalan kısım diğer ebeveyinden aktarılır
- **Crossover Oranı:** %60

### 5. **Mutasyon (Mutation)**
- Rastgele birey üzerinde değişiklikler yapılır
- İki işlem: Swap (yer değiştirme) veya Insert (yerleştirme)
- **Mutasyon Oranı:** %10

## 🚀 Çalıştırma

### Gereksinimler
- Python 3.6+
- Hiçbir dış kütüphane gerekmez (sadece `random` ve `time` stdlib)

### Kullanım
```bash
python "8 vezir.py"
```

### Çıktı
Program her iterasyonda:
- Mevcut iterasyon numarasını
- En iyi çözümün kromozomunu
- Ceza değerini
- Satranç tahtasının görsel temsilini (♛ = vezir, · = açık kare, ▪ = koyu kare)

Görüntüler arasında 0.05 saniye bekleme süresi vardır.

## 📊 Parametreler

| Parametre | Değer | Açıklama |
|-----------|-------|----------|
| `N` | 10 | Popülasyon büyüklüğü |
| `CROSSOVER_RATE` | 0.60 | Çaprazlama olasılığı (%60) |
| `MUTATION_RATE` | 0.1 | Mutasyon olasılığı (%10) |
| `MAX_ITER` | 500 | Maksimum iterasyon sayısı |
| `gecikme` | 0.05 | Görüntüleme arasında bekleme (saniye) |

## 📈 Beklenen Sonuç

Algoritma genellikle **80-110 iterasyon** içinde geçerli bir çözüm bulur:

```
=== İTERASYON 85 | Kromozom: [1, 5, 8, 6, 3, 7, 2, 4] | Ceza: 0 ===
✔ ÇÖZÜM 85. İTERASYONDA BULUNDU!
```

## 💡 Öğrenme Hedefleri

Bu proje aracılığıyla şunları öğrenciler:
- ✅ Genetik algoritmaların nasıl çalıştığını
- ✅ Popülasyon tabanlı arama stratejilerini
- ✅ Kombinatoryal optimizasyon problemlerini
- ✅ Mutasyon ve çaprazlama işlemlerini
- ✅ Uygunluk seçiliminin rolünü

## 🔧 Kod Yapısı

| Fonksiyon | Görev |
|-----------|-------|
| `ceza_hesapla()` | Bir bireyin ceza değerini hesaplar |
| `caprazla()` | İki ebeveynden yeni bir birey oluşturur |
| `mutasyon()` | Bir bireye rastgele değişiklik uygular |
| `tahta_ciz()` | Satranç tahtasını ve çözümü görüntüler |
| `calistir()` | Ana algoritma döngüsü |

## 📚 Kaynaklar

- Holland, J. H. (1975). Adaptation in Natural and Artificial Systems
- Goldberg, D. E. (1989). Genetic Algorithms in Search, Optimization, and Machine Learning
- Classic 8-Queens Problem

## 📝 Lisans

Bu proje eğitim amaçlı kullanılabilir.

---

**Yapım:** Mustafa Efe Aydın  
**Tarih:** 2026  
**Ders:** Yapay Zeka / Genetik Algoritmalar
