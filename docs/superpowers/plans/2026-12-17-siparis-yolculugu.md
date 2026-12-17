# Sipariş yolculuğu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** IdeaSoft merkezli sipariş ve kitap aktivasyonu yolculuğunu, senaryo seçimli istasyon hattı olarak tek HTML sayfada göstermek ve GitHub Pages’te yayınlamak.

**Architecture:** Saf yolculuk kuralları `journey.js` içinde tutulur. `index.html` seçimleri, hattı, tezgâhı ve kaydı çizer. Eski şema sayfaları yayından çıkarılır.

**Tech Stack:** Statik HTML/CSS/JS, GitHub Pages. Node yok; kural testleri tarayıcıda `tests/journey-test.html` ile çalışır.

## Global Constraints

- İki kanal tek hatta; kayıtta B2C/B2B etiketi.
- Başlangıç IdeaSoft; ortak merkez entegratör.
- IAM giriş/kayıt; diğer sistemlerde SSO.
- Online eğitim paketinde Athena istasyonu zorunlu.
- Aktivasyonda ödeme ve Logo çalışmaz.
- Onaysız sipariş depoya ve faturaya gitmez.
- Ana sayfa yolculuk olur; eski IdeaSoft şeması yayında durmaz.
- Yayın adresi: `https://selinlacinoglu-web.github.io/sistem-akis-semasi/`
- Commit yalnızca kullanıcı isterse.

## File Structure

- Create: `journey.js` — senaryo kombinasyonundan istasyon listesi, aktif/soluk, giren/çıkan, kayıt durumu
- Create: `tests/journey-test.html` — kural testleri
- Modify: `index.html` — yolculuk arayüzü
- Modify: `senaryo-2.html` — ana sayfaya yönlendirme kalır
- Modify: `.gitignore` — gerekirse

---

### Task 1: Yolculuk kuralları ve testler

**Files:**
- Create: `journey.js`
- Create: `tests/journey-test.html`

**Interfaces:**
- Produces:
  - `Journey.buildStations({ scenario, productType, payment, mixedHasPackage })` → `{ id, name, active }[]`
  - `Journey.stationDetail(stationId, ctx)` → `{ title, system, input, output }`
  - `Journey.buildRecord(ctx, stepIndex)` → kayıt alanları

- [ ] **Step 1: Write the failing test**

`tests/journey-test.html` şu iddiaları kontrol eder:

- `yeni + fiziki + online` istasyonları: iam, site, odeme, entegrator, logo, depo, teslim
- `mevcut + dijital` içinde `depo` ve `athena` yok; `entitlement` var
- `mevcut + paket` içinde `entitlement` ve `athena` var
- `karisik` + `mixedHasPackage=false` → depo + entitlement, athena yok
- `karisik` + `mixedHasPackage=true` → athena var
- `aktivasyon` içinde odeme, logo, depo yok; iam, aktivasyon, merkezi, entitlement var
- `aktivasyon` + paket → athena var

- [ ] **Step 2: Open test page, confirm FAIL** (`journey.js` yok)

- [ ] **Step 3: Implement `journey.js`** with the functions above

- [ ] **Step 4: Open test page, confirm PASS**

---

### Task 2: Yolculuk arayüzü

**Files:**
- Modify: `index.html` (tamamen yeni içerik)
- Consumes: `Journey.buildStations`, `Journey.stationDetail`, `Journey.buildRecord`

- [ ] **Step 1:** Üst seçimler, başlat/geri/ileri/baştan, hat, tezgâh, kayıt iskeleti
- [ ] **Step 2:** Seçim değişince hattın yeniden kurulması; jeton ilerleyişi
- [ ] **Step 3:** Soluk istasyonlar, tezgâh giren→çıkan, kayıt güncellemesi
- [ ] **Step 4:** Tarayıcıda üç senaryo + ürün tipi + ödeme kombinasyonlarını tıkla

---

### Task 3: Yayın

**Files:**
- Modify: `index.html`, `journey.js`, `senaryo-2.html`

- [ ] **Step 1:** `senaryo-2.html` ana sayfaya yönlendirir
- [ ] **Step 2:** Kullanıcı onayıyla `main`e gönder
- [ ] **Step 3:** Canlı URL’de başlığın “Sipariş yolculuğu” olduğunu doğrula
