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

## 📐 Matematiksel Çözüm Dokümanı

Bu bölümde uygulamada kullanılan genetik algoritmanın matematiksel modeli ve
operatörleri adım adım açıklanmaktadır.

### 1. Kromozom Tanımı

Her satır ve sütunda yalnızca bir vezir bulunduğundan, kromozom 1-8 arasındaki
sayıların tekrarsız 8 elemanlı permütasyonu olarak tanımlanır:

```text
X = [x0, x1, x2, x3, x4, x5, x6, x7]
xi ∈ {1, 2, 3, 4, 5, 6, 7, 8}
```

- `i` indeksi vezirin bulunduğu sütunu gösterir.
- `xi` değeri aynı sütundaki vezirin satırını gösterir.
- Permütasyon yapısı satır ve sütun çakışmalarını otomatik olarak engeller.

Örnek kromozom:

```text
X = [4, 2, 7, 3, 6, 8, 1, 5]
```

Bu kromozoma karşılık gelen vezir koordinatları:

```text
(0,4), (1,2), (2,7), (3,3), (4,6), (5,8), (6,1), (7,5)
```

### 2. Çapraz Çakışma ve Ceza Fonksiyonu

İki vezir `(i, xi)` ve `(j, xj)` yalnızca aşağıdaki koşul sağlandığında aynı
çapraz üzerindedir:

```text
|i - j| = |xi - xj|
```

Çiftlerin çakışma göstergesi:

```text
c(i,j) = 1, |i - j| = |xi - xj| ise
c(i,j) = 0, aksi halde
```

Toplam ceza fonksiyonu:

```text
C(X) = Σ(i=0→6) Σ(j=i+1→7) c(i,j)
```

8 vezirden oluşan toplam ikili çift sayısı:

```text
C(8,2) = 8 × 7 / 2 = 28
```

İsteğe bağlı uygunluk değeri `28 - C(X)` şeklinde tanımlanabilir. Hiçbir
çapraz çakışma olmadığı durumda `C(X) = 0` elde edilir.

### 3. Geçerli Çözümün Kontrolü

Örnek olarak `X = [4, 2, 7, 3, 6, 8, 1, 5]` kromozomu alınırsa tüm çakışma
kontrolleri şu şekilde değerlendirilir:

```text
|0-1| = 1 ≠ |4-2| = 2
|0-2| = 2 ≠ |4-7| = 3
|1-3| = 2 ≠ |2-3| = 1
...
```

Tüm 28 çift için çapraz farklar eşit olmadığında:

```text
C(X) = 0
```

Bu sonuç, kromozomun geçerli bir 8 vezir çözümü olduğunu gösterir.

### 4. Çaprazlama

Uygulama iki ebeveynden en az bir permütasyon bölümünü koruyan ve kalan
elemanları tekrarsız şekilde dolduran bir çaprazlama kullanır.

İki kesim noktası `a` ve `b` rastgele seçilir:

```text
0 ≤ a < b ≤ 7
```

İşlem:

1. Birinci ebeveynden `[a:b]` aralığı çocuğa aktarılır.
2. İkinci ebeveynde henüz kullanılmamış genler taranır.
3. Boş konumlar bu genlerle soldan sağa doldurulur.

Örnek:

```text
P1 = [1, 3, 5, 7, 2, 4, 6, 8]
P2 = [8, 6, 4, 2, 7, 5, 3, 1]
a = 2
b = 5
```

Birinci ebeveynden sabitlenen bölüm:

```text
[_ , _ , 5, 7, 2, _ , _ , _]
```

İkinci ebeveynden kullanılmayan genler:

```text
[8, 6, 4, 3, 1]
```

Örnek çocuk:

```text
Çocuk = [8, 6, 5, 7, 2, 4, 3, 1]
```

### 5. Mutasyon

Mutasyon olasılığı sağlandığında bireyde iki işlemden biri rastgele uygulanır.

**Swap (yer değiştirme):**

```text
[1, 3, 5, 7, 2, 4, 6, 8]
[1, 3, 2, 7, 5, 4, 6, 8]
```

**Insert (yerleştirme):**

```text
i. gen çıkarılır ve j. konuma eklenir.
```

Her iki işlem de kromozomu permütasyon olarak korur.

### 6. Elitist Yer Değiştirme

Yeni çocuk yalnızca kendi cezası mevcut popülasyonun en kötü bireyinden küçük
veya eşit olduğunda popülasyona eklenir:

```text
C(Çocuk) ≤ C(Xkötü)  ⇒  Xkötü ← Çocuk
```

Bu kural iyi bireylerin rastgele işlemler sırasında kaybolmasını önler.

### 7. Web ve Python Parametreleri

| Parametre | Python varsayılanı | Web arayüzü sınırı |
|-----------|--------------------|--------------------|
| Popülasyon büyüklüğü | `10` | `2-100` |
| Çaprazlama oranı | `0.60` | `%0-100` |
| Mutasyon oranı | `0.10` | `%0-100` |
| Maksimum iterasyon | `500` | `1-5000` |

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
