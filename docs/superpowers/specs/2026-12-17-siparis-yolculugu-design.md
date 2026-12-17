# Sipariş yolculuğu — tasarım

Tarih: 2026-12-17  
Durum: kullanıcı onaylı tasarım  
Kapsam: GitHub Pages’te yayınlanan tek sayfalık, senaryo seçimli sipariş/aktivasyon yolculuğu

## Amaç

Tonguçworks hedef mimarisinde bir müşteri siparişinin (ve sonrasında kitap aktivasyonunun) hangi sistemlerden geçtiğini istasyon istasyon göstermek. Kaynaklar:

- `Jetstoktan_Cikis_Plani_Rev03.docx`
- `Tongucworks_Kurumsal_Sistem_Mimarisi_Teknik_Dokuman_v2.docx`
- Kullanıcının netleştirdiği kurallar (IdeaSoft merkezli entegratör, IAM/SSO, Athena kaydı)
- Görsel referans: Claude artifact “Bir Sorunun Yolculuğu” (senaryo seçimi, hat, jeton, tezgâh, kayıt)

## Netleşen kurallar

1. İki satış kanalı vardır: Tonguç Akademi (B2C) ve Doğrukaynak (B2B). İkisi de IdeaSoft üzerindedir. Ortak sistem ikisini de kapsar. Tek hat çizilir; kayıtta kanal etiketi gösterilir.
2. Başlangıç noktası IdeaSoft’tur.
3. Her iki siteyi ortak besleyen, IdeaSoft merkezli bir **entegratör** vardır.
   - Ürünler entegratörde tanımlanır ve ilgili siteyi besler.
   - Entegratör depodan stok sorgular, güncel stoku sitede günceller.
   - İki siteyi dinler, siparişleri çeker.
   - Sipariş onaylandıktan sonra depoya paketleme için gönderir.
   - Depoya gitmiş siparişlerin durumunu takip eder, sitede günceller.
   - Sipariş sonrası Logo’ya fatura için bilgi gönderir. Logo’da tahsilat ve fatura oluşur. Fatura bilgisi siteye geri döner.
4. Müşteri girişi ve yeni kayıt IAM üzerindendir. Diğer sistemlerde SSO çalışır.
5. Kitap aktivasyonu merkezi yapıda, birleştirilmiş sipariş + depo verisi üzerinden yapılır. Aktivasyon kaydı merkezi yapıdadır; erişim hakkı Entitlement’a yazılır.
6. Sipariş **online eğitim paketi** ise Dershane portalı (Athena) kaydı oluşturulur. Bu ayrı bir istasyondur.

## Sayfa iskeleti

Tek sayfa. Üstte üç seçim:

| Seçim | Değerler |
| --- | --- |
| Senaryo | Yeni müşteri siparişi · Mevcut müşteri siparişi · Sipariş sonrası kitap aktivasyonu |
| Ürün tipi | Fiziki kitap · Dijital kitap · Online eğitim paketi · Karışık sepet |
| Ödeme | Online kart · Havale/EFT |

Kontroller: Yolculuğu başlat / Geri / İleri / Baştan.

Gövde:

- **Hat:** soldan sağa istasyonlar; jeton ilerler; o kombinasyonda kullanılmayan istasyon soluk kalır.
- **Tezgâh:** aktif istasyonda giren → çıkan ve konuşan sistem.
- **Kayıt:** müşteri, kanal (B2C/B2B), sipariş no, ödeme, depo, fatura, erişim hakkı, Athena kaydı.

Seçim değişince hat o kombinasyona göre yeniden kurulur.

## İstasyonlar

### Ortak sipariş omurgası

1. IAM — giriş / kayıt  
2. IdeaSoft site — sepet / sipariş  
3. Ödeme — online veya havale/EFT onayı  
4. Entegratör — siparişi çeker  
5. Logo — tahsilat + fatura; fatura siteye döner  
6. Karşılama — ürün tipine göre dallanır  

### Ürün tipine göre karşılama

- **Fiziki kitap:** entegratör onaylı siparişi Ficommerce’e gönderir → depo statüleri siteye yazılır → teslim. Bu senaryoda aktivasyon yoktur.
- **Dijital kitap:** depo adımı yoktur. Merkezi kayıt + Entitlement hakkı.
- **Online eğitim paketi:** Entitlement hakkı ve Dershane/Athena kaydı.
- **Karışık sepet:** fiziki kitap + dijital kitap birlikte ilerler (depo + Entitlement). Athena yalnızca ayrıca “sepette online eğitim paketi de var” işaretlenirse çalışır.

### Senaryo farkları

- **Yeni müşteri:** IAM’de yeni kayıt oluşur, sonra mevcut müşteri hattıyla aynı ilerler.
- **Mevcut müşteri:** IAM doğrular; yeni kayıt yoktur.
- **Kitap aktivasyonu:** müşteri daha önce sipariş vermiştir. Hat: IAM giriş → aktivasyon (kod/QR) → merkezi yapı sipariş+depo birleştirir → kontrol → Entitlement. Eğitim paketine bağlıysa Athena da açılır; değilse Athena soluk kalır. Ödeme ve Logo bu senaryoda çalışmaz.

Onaysız sipariş depoya ve faturaya gitmez.

## Giren / çıkan

**IAM**  
Giren: e-posta veya telefon, site oturumu.  
Çıkan: doğrulanmış müşteri kimliği; yeni müşteride yeni IAM kaydı. SSO.

**IdeaSoft site**  
Giren: müşteri kimliği, ürünler, adres, kanal.  
Çıkan: sipariş kaydı.

**Ödeme**  
Online: IdeaSoft ödeme altyapısı → ödendi.  
Havale/EFT: iş birimi kontrol + panel onayı → onaylandı.

**Entegratör**  
Giren: onaylı sipariş.  
Çıkan: merkezi sipariş kaydı; tipe göre dallanma. Stok güncellemesi arka planda Ficommerce → entegratör → site olarak kayıtta belirtilir.

**Logo**  
Giren: sipariş, tutar, müşteri, ödeme referansı.  
Çıkan: tahsilat + fatura; fatura bilgisi siteye yazılır.

**Ficommerce**  
Giren: paketleme emri.  
Çıkan: toplama, paket, kargo statüleri; entegratör siteyi günceller.

**Entitlement**  
Giren: müşteri kimliği + ürün/paket.  
Çıkan: erişim hakkı.

**Athena**  
Giren: müşteri kimliği + eğitim paketi.  
Çıkan: Athena öğrenci/paket kaydı.

**Aktivasyon**  
Giren: kitap kodu/QR + müşteri kimliği.  
Çıkan: merkezi kontrol sonucu + Entitlement hakkı.

## Görsel dil ve yayın

- Referans yolculuk sayfasına yakın, açık ve okunaklı hat.
- Ana sayfa (`index.html`) bu yolculuk olur.
- Eski IdeaSoft şeması yayında durmaz.
- Mevcut GitHub Pages adresi güncellenir: `https://selinlacinoglu-web.github.io/sistem-akis-semasi/`

## Kapsam dışı

- Ürün tanım hattının ayrı yolculuğu (entegratörün ürün beslemesi kayıt notunda geçer, ayrı senaryo değildir).
- İade, IVR, B2B proforma iade.
- CMS içerik üretim hattı.
- Eski senaryo 1 / senaryo 2 şemalarının yayında tutulması.
