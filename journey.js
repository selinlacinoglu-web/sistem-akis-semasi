(function (root) {
  const STATIONS = {
    iam: { name: "IAM" },
    site: { name: "IdeaSoft site" },
    odeme: { name: "Ödeme" },
    entegrator: { name: "Entegratör" },
    logo: { name: "Logo" },
    depo: { name: "Ficommerce" },
    teslim: { name: "Teslim" },
    entitlement: { name: "Entitlement" },
    athena: { name: "Athena" },
    aktivasyon: { name: "Aktivasyon" },
    merkezi: { name: "Merkezi yapı" }
  };

  function needsDepo(ctx) {
    return ctx.productType === "fiziki" || ctx.productType === "karisik";
  }

  function needsEntitlement(ctx) {
    return ctx.productType === "dijital" || ctx.productType === "paket" || ctx.productType === "karisik";
  }

  function needsAthena(ctx) {
    if (ctx.scenario === "aktivasyon") {
      return ctx.productType === "paket" || ctx.mixedHasPackage === true;
    }
    return ctx.productType === "paket" || (ctx.productType === "karisik" && ctx.mixedHasPackage === true);
  }

  function buildStations(ctx) {
    const order = ctx.scenario === "aktivasyon"
      ? ["iam", "aktivasyon", "merkezi", "entitlement", "athena"]
      : ["iam", "site", "odeme", "entegrator", "logo", "depo", "teslim", "entitlement", "athena"];

    return order.map((id) => {
      let active = true;
      if (id === "depo" || id === "teslim") active = needsDepo(ctx);
      if (id === "entitlement") active = ctx.scenario === "aktivasyon" ? true : needsEntitlement(ctx);
      if (id === "athena") active = needsAthena(ctx);
      return { id, name: STATIONS[id].name, active };
    });
  }

  function stationDetail(id, ctx) {
    const channel = ctx.channel === "b2b" ? "Doğrukaynak (B2B)" : "Tonguç Akademi (B2C)";
    const pay = ctx.payment === "havale" ? "Havale/EFT" : "Online kart";
    const map = {
      iam: {
        title: "Kimlik ve kayıt",
        system: "IAM",
        input: "E-posta veya telefon, site oturumu.",
        output: ctx.scenario === "yeni"
          ? "Yeni IAM kaydı oluşur; müşteri kimliği doğrulanır. SSO ile diğer sistemlere geçilir."
          : "Mevcut müşteri IAM üzerinden doğrulanır. SSO ile diğer sistemlere geçilir."
      },
      site: {
        title: "Sepet ve sipariş",
        system: "IdeaSoft · " + channel,
        input: "Müşteri kimliği, ürünler, adres, kanal.",
        output: "Sipariş kaydı oluşur; ödeme beklenir."
      },
      odeme: {
        title: "Ödeme ve onay",
        system: "IdeaSoft ödeme",
        input: "Sipariş tutarı, yöntem: " + pay + ".",
        output: ctx.payment === "havale"
          ? "İş birimi ödemeyi kontrol eder, panelden onaylar. Onaysız sipariş depoya ve faturaya gitmez."
          : "Kart ödemesi IdeaSoft altyapısında tamamlanır. Sipariş ödendi durumuna geçer."
      },
      entegrator: {
        title: "Siparişi çekme",
        system: "IdeaSoft merkezli entegratör",
        input: "Onaylı sipariş; her iki site dinlenir.",
        output: "Merkezi sipariş kaydı oluşur; ürün tipine göre hat dallanır. Stok Ficommerce’ten çekilip sitede güncellenir."
      },
      logo: {
        title: "Tahsilat ve fatura",
        system: "Logo",
        input: "Sipariş, tutar, müşteri, ödeme referansı.",
        output: "Tahsilat ve fatura oluşur; fatura bilgisi siteye geri yazılır."
      },
      depo: {
        title: "Paketleme",
        system: "Ficommerce",
        input: "Paketleme emri: ürün, adet, adres.",
        output: "Toplama, paket ve kargo statüleri üretilir; entegratör siteyi günceller."
      },
      teslim: {
        title: "Teslim",
        system: "Ficommerce → site",
        input: "Kargo statüsü.",
        output: "Sipariş teslim edilir; ticari takip IdeaSoft panelinde kalır."
      },
      entitlement: {
        title: "Erişim hakkı",
        system: "Entitlement Service",
        input: "Müşteri kimliği + ürün/paket.",
        output: "Erişim hakkı yazılır; TATS ve içerik portalı bu hakkı sorgular."
      },
      athena: {
        title: "Dershane kaydı",
        system: "Athena",
        input: "Müşteri kimliği + online eğitim paketi.",
        output: "Athena’da öğrenci ve paket kaydı oluşturulur."
      },
      aktivasyon: {
        title: "Kitap aktivasyonu",
        system: "Merkezi yapı",
        input: "Kitap kodu veya QR + müşteri kimliği.",
        output: "Aktivasyon talebi merkezi kayda düşer."
      },
      merkezi: {
        title: "Sipariş ve depo birleşimi",
        system: "Merkezi yapı",
        input: "Sipariş kaydı + depo hareketleri.",
        output: "Veriler birleştirilir; koşullar sağlanırsa aktivasyon onaylanır."
      }
    };
    return map[id];
  }

  function buildRecord(ctx, stepIndex) {
    const stations = buildStations(ctx).filter((s) => s.active);
    const reached = stations.slice(0, Math.max(0, stepIndex + 1)).map((s) => s.id);
    const has = (id) => reached.includes(id);
    const channel = ctx.channel === "b2b" ? "B2B · Doğrukaynak" : "B2C · Tonguç Akademi";
    const product = {
      fiziki: "Fiziki kitap",
      dijital: "Dijital kitap",
      paket: "Online eğitim paketi",
      karisik: ctx.mixedHasPackage ? "Karışık sepet + eğitim paketi" : "Karışık sepet"
    }[ctx.productType];

    return {
      musteri: ctx.scenario === "yeni" ? (has("iam") ? "Yeni müşteri · IAM kaydı var" : "Kayıt bekleniyor")
        : (has("iam") ? "Mevcut müşteri · doğrulandı" : "Giriş bekleniyor"),
      kanal: channel,
      urun: product,
      siparis: ctx.scenario === "aktivasyon" ? "Mevcut sipariş · aktivasyon" : (has("site") ? "TW-10467" : "—"),
      odeme: ctx.scenario === "aktivasyon" ? "Bu senaryoda yok"
        : has("odeme") ? (ctx.payment === "havale" ? "Havale onaylandı" : "Kart ile ödendi")
        : "Bekliyor",
      depo: !needsDepo(ctx) || ctx.scenario === "aktivasyon" ? "Gerekmez"
        : has("teslim") ? "Teslim edildi"
        : has("depo") ? "Paketlemede"
        : "Bekliyor",
      fatura: ctx.scenario === "aktivasyon" ? "Bu senaryoda yok"
        : has("logo") ? "FTR-2026-10467 · siteye yazıldı"
        : "Bekliyor",
      erisim: has("entitlement") ? "Hak tanımlandı" : (needsEntitlement(ctx) || ctx.scenario === "aktivasyon" ? "Bekliyor" : "Gerekmez"),
      athena: needsAthena(ctx) ? (has("athena") ? "Kayıt oluştu" : "Bekliyor") : "Gerekmez",
      stokNotu: "Entegratör stoku Ficommerce’ten çeker, sitelerde günceller."
    };
  }

  root.Journey = { buildStations, stationDetail, buildRecord };
})(window);
