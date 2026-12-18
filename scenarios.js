(function (root) {
  const scenarios = [
    {
      id: "b2b-kayit",
      title: "B2B yeni müşteri kaydı",
      short: "B2B kayıt",
      summary: "IdeaSoft B2B başvurusundan operasyon onayına kadar.",
      stations: [
        {
          id: "basvuru",
          name: "Başvuru formu",
          system: "IdeaSoft B2B",
          open: false,
          input: "Kullanıcı siteye gelir ve yeni müşteri başvurusu yapar.",
          output: "Başvuru formu oluşur.",
          instruction: "B2B sitesinde yeni müşteri başvuru formunu doldurun ve gönderin."
        },
        {
          id: "operasyon",
          name: "Operasyon alır",
          system: "Operasyon ekibi",
          open: false,
          input: "Başvuru formu.",
          output: "Form operasyon kuyruğuna düşer.",
          instruction: "Operasyon ekibi gelen başvuruları kontrol eder."
        },
        {
          id: "admin",
          name: "Admin onayı",
          system: "IdeaSoft admin",
          open: false,
          input: "Başvuru kaydı.",
          output: "Müşteri kaydı onaylanır; uygun üye grubuna yerleştirilir.",
          instruction: "IdeaSoft admin paneline girin. Müşteri kaydını onaylayın ve doğru üye grubuna atayın."
        },
        {
          id: "acik-iam",
          name: "IAM / SSO",
          system: "Açık nokta",
          open: true,
          input: "Onaylanmış B2B müşteri kaydı.",
          output: "Henüz net değil. Eskiden entegratör üzerinden Jetstok + IAM kaydı oluşuyordu.",
          instruction: "Açık: Yeni yapıda Jetstok + IAM kaydı nasıl ilerleyecek? Değerlendirilen çözüm: B2C’deki SSO kayıt ve login kurgusunu B2B’ye uyarlamak."
        }
      ]
    },
    {
      id: "b2b-siparis",
      title: "B2B sipariş",
      short: "B2B sipariş",
      summary: "Girişten depoya ve site durum güncellemesine kadar.",
      stations: [
        {
          id: "giris",
          name: "Giriş",
          system: "IdeaSoft B2B",
          open: false,
          input: "Kullanıcı siteye giriş ister.",
          output: "Kimlik doğrulama yapılır; oturum açılır.",
          instruction: "B2B sitesinde giriş yapın. Kimlik doğrulama IdeaSoft üzerinden tamamlanır."
        },
        {
          id: "sepet",
          name: "Sepet",
          system: "IdeaSoft B2B",
          open: false,
          input: "Fiziki ve/veya dijital ürünler.",
          output: "Sepet hazırlanır. Şu an ağırlık fiziki kitapta olsa da dijital de eklenebilir.",
          instruction: "Sepete ürün ekleyin (fiziki kitap ve/veya dijital)."
        },
        {
          id: "adres",
          name: "Adres",
          system: "IdeaSoft B2B",
          open: false,
          input: "Mevcut adres veya yeni adres bilgisi.",
          output: "Teslimat adresi siparişe bağlanır.",
          instruction: "Mevcut adresi seçin veya yeni adres kaydı oluşturun."
        },
        {
          id: "odeme",
          name: "Ödeme",
          system: "IdeaSoft · operasyon",
          open: false,
          input: "Havale veya kredi kartı.",
          output: "Kart: sipariş otomatik onaylanır. Havale: operasyon bankada ödemeyi görür, admin panelden onaylar.",
          instruction: "Ödeme yöntemini seçin. Kartta otomatik onay; havalede operasyon banka kontrolü sonrası IdeaSoft admin’den siparişi onaylandı yapar."
        },
        {
          id: "entegrator",
          name: "Entegratör",
          system: "Yeni entegratör",
          open: false,
          input: "Onaylanmış sipariş.",
          output: "Sipariş tespit edilir; depoya paketleme için gönderilir.",
          instruction: "Sipariş onaylandıktan sonra entegratör siparişi alır ve depoya iletir."
        },
        {
          id: "depo",
          name: "Depo",
          system: "Ficommerce",
          open: false,
          input: "Paketleme emri.",
          output: "Paketleme yapılır; kargoya teslim edilir.",
          instruction: "Depo siparişi paketler ve kargoya verir."
        },
        {
          id: "durum",
          name: "Durum güncelleme",
          system: "Entegratör → IdeaSoft",
          open: false,
          input: "Depo sipariş durumları.",
          output: "Entegratör durumu sorgular ve IdeaSoft sitesine yazar.",
          instruction: "Entegratör depo durumunu takip eder; site sipariş durumunu günceller."
        },
        {
          id: "acik-fatura",
          name: "Fatura",
          system: "Açık nokta · Faz2",
          open: true,
          input: "Onaylı ve sevk edilen sipariş.",
          output: "Faz2 hazır olana kadar fatura kesimi net değil. Sipariş şu an Jetstok’ta yok.",
          instruction: "Açık: Faz2’ye kadar fatura nasıl kesilecek? Sipariş Jetstok’a gitmiyor."
        }
      ]
    },
    {
      id: "b2c-kayit",
      title: "B2C yeni müşteri kaydı",
      short: "B2C kayıt",
      summary: "IdeaSoft → IAM kayıt → IdeaSoft’a geri yazım.",
      stations: [
        {
          id: "kayit-istek",
          name: "Kayıt isteği",
          system: "IdeaSoft B2C",
          open: false,
          input: "Kullanıcı yeni kayıt oluşturmak ister.",
          output: "Kayıt akışı başlar; kullanıcı IAM’e yönlendirilir.",
          instruction: "B2C sitesinde yeni kullanıcı kaydı başlatın."
        },
        {
          id: "iam",
          name: "IAM kayıt",
          system: "IAM",
          open: false,
          input: "E-posta ve şifre.",
          output: "IAM üzerinde kullanıcı kaydı oluşur.",
          instruction: "IAM ekranında e-posta ve şifreyi belirleyin. Kayıt IAM’de oluşur."
        },
        {
          id: "ideasoft",
          name: "IdeaSoft kayıt",
          system: "IdeaSoft B2C",
          open: false,
          input: "IAM’de oluşan kullanıcı bilgisi.",
          output: "Kullanıcı bilgisi IdeaSoft’a da kaydedilir. Süreç biter.",
          instruction: "IAM kaydı sonrası kullanıcı bilgisi IdeaSoft’a yazılır. Ek adım yoktur."
        }
      ]
    },
    {
      id: "b2c-kitap",
      title: "B2C kitap siparişi",
      short: "B2C kitap",
      summary: "IAM girişinden depo ve durum güncellemesine kadar.",
      stations: [
        {
          id: "giris",
          name: "IAM giriş",
          system: "IdeaSoft → IAM",
          open: false,
          input: "Giriş bilgileri.",
          output: "IAM doğrular; yanıt döner; kullanıcı siteye girer.",
          instruction: "B2C sitesinde giriş yapın. Kimlik IAM’de doğrulanır."
        },
        {
          id: "sepet",
          name: "Sepet",
          system: "IdeaSoft B2C",
          open: false,
          input: "Fiziki ve/veya dijital kitaplar.",
          output: "Sepet hazırlanır.",
          instruction: "Sepete fiziki ve/veya dijital kitap ekleyin."
        },
        {
          id: "adres",
          name: "Adres",
          system: "IdeaSoft B2C",
          open: false,
          input: "Mevcut veya yeni adres.",
          output: "Teslimat adresi bağlanır.",
          instruction: "Adres seçin veya yeni adres oluşturun."
        },
        {
          id: "odeme",
          name: "Ödeme",
          system: "IdeaSoft · operasyon",
          open: false,
          input: "Havale veya kredi kartı.",
          output: "Kart: otomatik onay. Havale: operasyon banka + admin onayı.",
          instruction: "Ödeme yapın. Havalede operasyon bankada görüp IdeaSoft admin’den onaylar."
        },
        {
          id: "entegrator",
          name: "Entegratör",
          system: "Yeni entegratör",
          open: false,
          input: "Onaylanmış sipariş.",
          output: "Sipariş depoya paketleme için gönderilir.",
          instruction: "Entegratör onaylı siparişi tespit eder ve depoya iletir."
        },
        {
          id: "depo",
          name: "Depo",
          system: "Ficommerce",
          open: false,
          input: "Paketleme emri.",
          output: "Paketleme ve kargo teslimi.",
          instruction: "Depo paketler ve kargoya verir."
        },
        {
          id: "durum",
          name: "Durum güncelleme",
          system: "Entegratör → IdeaSoft",
          open: false,
          input: "Depo durumları.",
          output: "Güncel durum IdeaSoft sitesine yazılır.",
          instruction: "Entegratör durumu sorgular ve siteyi günceller."
        },
        {
          id: "acik-fatura",
          name: "Fatura",
          system: "Açık nokta · Faz2",
          open: true,
          input: "Onaylı sipariş.",
          output: "Faz2’ye kadar fatura kesimi net değil. Sipariş Jetstok’ta yok.",
          instruction: "Açık: Faz2 hazır olana kadar fatura nasıl kesilecek?"
        }
      ]
    },
    {
      id: "b2c-paket",
      title: "B2C eğitim paketi siparişi",
      short: "B2C paket",
      summary: "Eğitim paketi siparişi; depoda paket kitapları + Athena açık noktası.",
      stations: [
        {
          id: "giris",
          name: "IAM giriş",
          system: "IdeaSoft → IAM",
          open: false,
          input: "Giriş bilgileri.",
          output: "IAM doğrular; kullanıcı siteye girer.",
          instruction: "B2C sitesinde giriş yapın. Kimlik IAM’de doğrulanır."
        },
        {
          id: "sepet",
          name: "Sepet",
          system: "IdeaSoft B2C",
          open: false,
          input: "Eğitim paketi.",
          output: "Sepette eğitim paketi hazırdır.",
          instruction: "Sepete eğitim paketi ekleyin."
        },
        {
          id: "adres",
          name: "Adres",
          system: "IdeaSoft B2C",
          open: false,
          input: "Mevcut veya yeni adres.",
          output: "Teslimat adresi bağlanır.",
          instruction: "Adres seçin veya yeni adres oluşturun."
        },
        {
          id: "odeme",
          name: "Ödeme",
          system: "IdeaSoft · operasyon",
          open: false,
          input: "Havale veya kredi kartı.",
          output: "Kart: otomatik onay. Havale: operasyon banka + admin onayı.",
          instruction: "Ödeme yapın. Havalede operasyon bankada görüp IdeaSoft admin’den onaylar."
        },
        {
          id: "entegrator",
          name: "Entegratör",
          system: "Yeni entegratör",
          open: false,
          input: "Onaylanmış eğitim paketi siparişi.",
          output: "Paket içindeki kitaplar depoya paketleme için gönderilir.",
          instruction: "Entegratör siparişi alır; içindeki kitapları depoya iletir."
        },
        {
          id: "depo",
          name: "Depo",
          system: "Ficommerce",
          open: false,
          input: "Paket içi kitapların paketleme emri.",
          output: "Paketleme ve kargo teslimi.",
          instruction: "Depo kitapları paketler ve kargoya verir."
        },
        {
          id: "durum",
          name: "Durum güncelleme",
          system: "Entegratör → IdeaSoft",
          open: false,
          input: "Depo durumları.",
          output: "Güncel durum IdeaSoft sitesine yazılır.",
          instruction: "Entegratör durumu sorgular ve siteyi günceller."
        },
        {
          id: "acik-fatura",
          name: "Fatura",
          system: "Açık nokta · Faz2",
          open: true,
          input: "Onaylı sipariş.",
          output: "Faz2’ye kadar fatura kesimi net değil. Sipariş Jetstok’ta yok.",
          instruction: "Açık: Faz2 hazır olana kadar fatura nasıl kesilecek?"
        },
        {
          id: "acik-athena",
          name: "Athena kaydı",
          system: "Açık nokta",
          open: true,
          input: "Eğitim paketi satın alan müşteri.",
          output: "Athena kaydı gerekli. Eskiden Jetstok tetikliyordu. Şimdi kim gönderecek? Elle mi?",
          instruction: "Açık: Athena kaydını kim tetikleyecek — yeni entegratör mü, elle kayıt mı?"
        }
      ]
    }
  ];

  root.Scenarios = {
    list() { return scenarios; },
    get(id) { return scenarios.find((s) => s.id === id) || scenarios[0]; }
  };
})(window);
