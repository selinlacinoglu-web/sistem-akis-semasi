# Senaryo bazlı akışlar — tasarım

Tarih: 2026-12-18  
Durum: kullanıcı onaylı  
Kapsam: IdeaSoft merkezli operasyon; istasyon hattı + açık noktalar + uygulama talimatı metni

## Amaç

Her senaryoyu tek tek ele almak. Kullanıcının yazdığı detaylı akış istasyonlara bölünür, açık noktalar ayrı renkte gösterilir. Aynı içerik ileride uygulama talimatına dönüştürülebilir.

Önceki “tek hat + çok seçenek” yolculuk sayfası bu ihtiyacı karşılamadı; yerini senaryo sekmeli yapı alır.

## Görsel dil

- Üstte senaryo sekmeleri (bir seferde bir senaryo).
- Ortada soldan sağa istasyon hattı.
- Açık nokta istasyonları / notları **amber / sarı** (kesik çerçeve).
- Normal istasyonlar net mavi/gri.
- Altında iki panel: **İstasyon detayı** (giren/çıkan) ve **Uygulama talimatı** (aynı adımların talimat metni).
- İleri/geri veya istasyona tıklama ile ilerleme.

## Senaryolar

### 1 · B2B yeni müşteri kaydı
1. IdeaSoft B2B — başvuru formu  
2. Operasyon — formu alır  
3. IdeaSoft admin — kaydı onaylar + üye grubuna yerleştirir  
4. **Açık** — Yeni yapıda Jetstok + IAM kaydı nasıl? (öneri: B2C SSO kayıt/login kurgusunu B2B’ye uyarlamak)

### 2 · B2B sipariş
1. IdeaSoft B2B — giriş / kimlik doğrulama  
2. Sepet (fiziki ve/veya dijital)  
3. Adres seçimi / yeni adres  
4. Ödeme — kart → otomatik onay **veya** havale → operasyon banka kontrolü + admin onayı  
5. Entegratör — onaylı siparişi tespit eder  
6. Depo — paketleme + kargo  
7. Entegratör — durum sorgusu → site güncelleme  
8. **Açık** — Faz2’ye kadar fatura nasıl? Sipariş Jetstok’ta yok

### 3 · B2C yeni müşteri kaydı
1. IdeaSoft B2C — kayıt isteği  
2. IAM — yönlendirme, e-posta + şifre, kayıt oluşur  
3. IdeaSoft — kullanıcı bilgisi kaydedilir  
4. Bitti

### 4 · B2C kitap siparişi
1. IdeaSoft → IAM giriş doğrulama  
2. Sepet (fiziki ve/veya dijital)  
3. Adres  
4. Ödeme (kart / havale + operasyon onayı)  
5. Entegratör → depo paket/kargo → durum siteye  
6. **Açık** — Faz2’ye kadar fatura

### 5 · B2C eğitim paketi siparişi
1–7 senaryo 4 omurgası; sepet = eğitim paketi; depoda paket içindeki kitaplar  
**Açık 1** — Faz2’ye kadar fatura  
**Açık 2** — Athena kaydını kim tetikler? (eski: Jetstok; şimdi: entegratör mü, elle mi?)

## Yayın sırası

1. Senaryo 1 sayfası (sekme iskeleti + senaryo 1 dolu)  
2. Senaryo 2–5 aynı yapıya eklenir  
3. GitHub Pages güncellenir  

## Kapsam dışı (şimdi)

- Eski journey.js çoklu seçimli yolculuk modeli  
- Ürün tanım / stok master data hattı  
- İade senaryoları  
