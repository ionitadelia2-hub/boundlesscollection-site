import heartMaterialVariants from "../heart-material-variants.js";
import heartCardVariants from "../heart-card-variants.js";
import bowMartisorVariants from "../bow-martisor-variants.js";
import businessCards from "../business-card-personalization.js";
import partySets from "../party-set-variants.js";
import blankHearts from "../blank-heart-variants.js";
import waxGiftBoxes from "../wax-gift-boxes.js";
import freshenerScents from "../freshener-scents.js";
import nicolaeVariants from "../nicolae-variants.js";
import { readFileSync } from "node:fs";
import envelopePaperOptions from "../envelope-paper-options.js";
import woodenOrnamentVariants from "../wooden-ornament-variants.js";
import candyBoxVariants from "../candy-box-variants.js";
import woodenTreePacks from "../wooden-tree-packs.js";
import waxTreeColors from "../wax-tree-colors.js";
import miniFloralColors from "../mini-floral-colors.js";
import floralPotModels from "../floral-pot-variants.js";
import daisyColors from "../daisy-color-variants.js";
import butterflyColors from "../butterfly-color-variants.js";
import familyStockingVariants from "../family-stocking-variants.js";
import gnomeFamilyVariants from "../gnome-family-variants.js";
import topperPersonalization from "../topper-personalization.js";

const catalog = JSON.parse(
  readFileSync(
    new URL("../content/products.json", import.meta.url),
    "utf8"
  )
);

const productsById = new Map(
  catalog.flatMap(heartCardVariants.expandHeartCardVariants).flatMap(heartMaterialVariants.expandHeartMaterialVariants).flatMap(bowMartisorVariants.expandBowMartisorVariants).flatMap(partySets.expandPartySets).flatMap(blankHearts.expandBlankVariants).flatMap(envelopePaperOptions.expandEnvelopeVariants).flatMap(candyBoxVariants.expandCandyBoxVariants).flatMap(nicolaeVariants.expandNicolaeVariants).flatMap(woodenOrnamentVariants.expandWoodenOrnamentVariants).flatMap(woodenTreePacks.expandWoodenTreePacks).flatMap(waxTreeColors.expandWaxTreeColors).flatMap(miniFloralColors.expandMiniFloralColors).flatMap(floralPotModels.expandFloralPotModels).flatMap(daisyColors.expandDaisyColors).flatMap(butterflyColors.expandButterflyColors).flatMap(familyStockingVariants.expandFamilyStockingVariants).flatMap(gnomeFamilyVariants.expandGnomeFamilyVariants).flatMap(waxGiftBoxes.expandWaxGiftBoxes).map(product => [product.id, product])
);

const caricatureImagesByTheme = new Map([
  ["Crăciun", "/images/caricaturi/caricatura-craciun-noua.png"],
  ["Valentine's Day", "/images/caricaturi/caricatura-valentines-day-noua.png"],
  ["Cuplu", "/images/caricaturi/caricatura-cuplu-noua.png"],
  ["Meserii", "/images/caricaturi/caricatura-meserii-noua.png"],
  ["Zi de naștere", "/images/caricaturi/caricatura-zi-de-nastere-noua.png"]
]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      error: "Method not allowed"
    });
  }

  try {
    let {
  orderId,
  caricaturePhotos,
  ornamentPhotos,
  businessCardFiles,
  customer,
  products,
  subtotal,
  shipping,
  total,
  personalization,
  deliveryNotes,
  payment
} = req.body || {};
if (req.body?.website) {
  return res.status(400).json({
    ok: false,
    error: "Comandă invalidă."
  });
}

    if (!customer?.email) {
      return res.status(400).json({
        ok: false,
        error: "Email client lipsă"
      });
    }

    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        ok: false,
        error: "Comanda nu conține produse"
      });
    }

    const checkedProducts = [];
const seenIds = new Set();

for (const [orderProductIndex, item] of products.entries()) {
  const product = productsById.get(item?.id);
  const quantity = item?.quantity;
  const isCaricature = product?.id?.startsWith("caricatura-personalizata-");
  const theme = isCaricature && caricatureImagesByTheme.has(item?.theme) ? item.theme : "";
  if (isCaricature && !theme) {
    return res.status(400).json({
      ok: false,
      error: "Alege tematica fiecărei caricaturi pe pagina produsului și adaugă din nou produsul în coș."
    });
  }
  const isTopper = topperPersonalization.isPersonalizedTopper(product);
  const topperDetails = isTopper ? topperPersonalization.parse(item?.personalization) : null;
  if (isTopper && !topperDetails) {
    return res.status(400).json({ ok: false, error: "Completează numele și vârsta pe pagina fiecărui topper și adaugă-l din nou în coș." });
  }
  const partyDetails = product?.party_set ? partySets.parse(item?.personalization) : null;
  if (product?.party_set && !partyDetails) {
    return res.status(400).json({ok:false,error:"Completează numele și vârsta pentru fiecare set aniversar."});
  }
  const businessDetails = product?.id === businessCards.ID ? businessCards.parse(item?.personalization) : null;
  if (product?.id === businessCards.ID && !businessDetails) return res.status(400).json({ok:false,error:"Completează telefonul și textul pentru cărțile de vizită."});
  const productName = product?.id === businessCards.ID ? businessDetails.text : product?.party_set ? partyDetails.text : isTopper ? topperDetails.text : product?.personalization_required && typeof item?.personalization === "string"
    ? item.personalization.trim().replace(/\s+/g, " ")
    : "";
  if (product?.personalization_required && (!productName || productName.length > (product.personalization_max_length || 40) || /[\u0000-\u001f\u007f]/.test(productName))) {
    return res.status(400).json({ ok: false, error: "Scrie un text valid pentru fiecare produs personalizat (maximum " + (product.personalization_max_length || 40) + " de caractere)." });
  }
  const fragrance = freshenerScents.hasSelectableScent(product) ? freshenerScents.findFragrance(item?.scent) : null;
  if (freshenerScents.hasSelectableScent(product) && !fragrance) {
    return res.status(400).json({ ok: false, error: "Alege aroma fiecărui odorizant pe pagina produsului și adaugă-l din nou în coș." });
  }
  const uniqueKey = JSON.stringify([product?.id, theme, productName, fragrance?.id || "", (product?.photo_required || product?.id === businessCards.ID) ? orderProductIndex : null]);

  const minimum = Math.max(
    1,
    Number(product?.min_quantity) || 1
  );

  if (
    !product ||
    seenIds.has(uniqueKey) ||
    !Number.isSafeInteger(quantity) ||
    quantity < minimum ||
    quantity > 10000 ||
    !Number.isFinite(product.price) ||
    product.price < 0
  ) {
    return res.status(400).json({
      ok: false,
      error: "Produs sau cantitate invalidă."
    });
  }

  seenIds.add(uniqueKey);

  checkedProducts.push({
    id: product.id,
    scent: fragrance?.id || "",
    title: product.title + (fragrance ? " — Aromă: " + fragrance.label : "") + (theme ? " — tematică: " + theme : "") + (productName ? " — " + (product.personalization_label || "Nume") + ": " + productName : ""),
    price: blankHearts.priceForVariant(product.id,quantity,product.price),
    quantity,
    image: isCaricature ? caricatureImagesByTheme.get(theme) : product.images?.[0] || ""
  });
}

products = checkedProducts;

const subtotalCents = products.reduce(
  (sum, item) =>
    sum + Math.round(item.price * 100) * item.quantity,
  0
);

subtotal = subtotalCents / 100;
const digitalProductIds = new Set([
  "invitatie-digitala-nunta-muzica-animatii-whatsapp",
  "caricatura-personalizata-digital"
]);

const needsShipping = products.some(
  item => !digitalProductIds.has(item.id)
);

shipping = needsShipping ? 30 : 0;
total = (subtotalCents + shipping * 100) / 100;

    const advancePercent = needsShipping ? 50 : 100;
const advanceAmount = total * advancePercent / 100;

payment = needsShipping
  ? "50% avans + 50% inainte de expediere"
  : "100% avans - produs digital";

const paymentDescription = needsShipping
  ? "La confirmarea comenzii se achită 50% avans, iar diferența de 50% înainte de expediere."
  : "Pentru produsele digitale se achită 100% avans după confirmarea comenzii, înainte de realizare.";

    const escapeHtml = (value = "") =>
      String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");

    const money = (value) =>
      Number(value || 0).toFixed(2);


    // Fotografii pentru caricaturi: verificare strictă, fără stocare publică.
    const hasCaricature = products.some(item => item.id.startsWith("caricatura-personalizata-"));
    const uploaded = caricaturePhotos === undefined ? [] : caricaturePhotos;
    if (!Array.isArray(uploaded) || uploaded.length > 3 || (hasCaricature && uploaded.length === 0) || (!hasCaricature && uploaded.length)) {
      return res.status(400).json({ ok: false, error: "Fotografiile pentru caricatură lipsesc sau sunt invalide." });
    }
    const photoAttachments = [];
    for (let i = 0; i < uploaded.length; i++) {
      const photo = uploaded[i];
      if (!photo || photo.contentType !== "image/jpeg" || typeof photo.content !== "string" || !/^[A-Za-z0-9+/]+={0,2}$/.test(photo.content) || photo.content.length > 850000) {
        return res.status(400).json({ ok: false, error: "Format fotografie invalid." });
      }
      const bytes = Buffer.from(photo.content, "base64");
      if (bytes.length < 100 || bytes.length > 640000 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
        return res.status(400).json({ ok: false, error: "Fotografie JPEG invalidă sau prea mare." });
      }
      const caricatureProducts = products.filter(item => item.id.startsWith("caricatura-personalizata-"));
      const assignedIndex = Number(photo.productIndex ?? 0);
      if (!Number.isInteger(assignedIndex) || assignedIndex < 0 || assignedIndex >= caricatureProducts.length) {
        return res.status(400).json({ ok: false, error: "Asocierea fotografiei cu produsul este invalidă." });
      }
      photoAttachments.push({ filename: "caricatura-" + String(assignedIndex + 1) + "-foto-" + String(i + 1) + ".jpg", content: photo.content, productIndex: assignedIndex });
    }

    const caricatureProductsForPhotos = products.filter(item => item.id.startsWith("caricatura-personalizata-"));
    const photoAssignmentHtml = photoAttachments.length ? "<h2>Fotografii asociate produselor</h2><ul>" + photoAttachments.map((photo, i) => "<li>" + escapeHtml(photo.filename) + " → " + escapeHtml(caricatureProductsForPhotos[photo.productIndex]?.title || "") + "</li>").join("") + "</ul>" : "";
    // Fotografii pentru globuri: asociate explicit liniei din comandă, trimise doar magazinului.
    const ornamentUploads = ornamentPhotos === undefined ? [] : ornamentPhotos;
    const photoProductIndexes = checkedProducts.map((item, index) => productsById.get(item.id)?.photo_required ? index : -1).filter(index => index >= 0);
    if (!Array.isArray(ornamentUploads) || ornamentUploads.length > 3 || ornamentUploads.length !== photoProductIndexes.length) {
      return res.status(400).json({ ok: false, error: "Încarcă o fotografie pentru fiecare model de glob personalizat (maximum 3 fotografii diferite)." });
    }
    const ornamentAttachments = [];
    const assignedOrnaments = new Set();
    for (const photo of ornamentUploads) {
      const index = photo?.productIndex;
      if (!Number.isInteger(index) || !photoProductIndexes.includes(index) || assignedOrnaments.has(index) || photo.contentType !== "image/jpeg" || typeof photo.content !== "string" || !/^[A-Za-z0-9+/]+={0,2}$/.test(photo.content) || photo.content.length > 700000) {
        return res.status(400).json({ ok: false, error: "Fotografia pentru glob este invalidă sau nu este asociată corect produsului." });
      }
      const bytes = Buffer.from(photo.content, "base64");
      if (bytes.length < 100 || bytes.length > 525000 || bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
        return res.status(400).json({ ok: false, error: "Fotografia pentru glob trebuie să fie un fișier JPEG valid." });
      }
      assignedOrnaments.add(index);
      ornamentAttachments.push({ filename: "glob-produs-" + (index + 1) + ".jpg", content: photo.content, productIndex: index });
    }
    const businessUploads = businessCardFiles === undefined ? [] : businessCardFiles;
    let businessAttachments;
    try { businessAttachments = businessCards.validateUploads(businessUploads, products); }
    catch (error) { return res.status(400).json({ok:false,error:error.message}); }
    if ([...uploaded, ...ornamentUploads, ...businessUploads].reduce((sum, photo) => sum + photo.content.length, 0) > 3500000) {
      return res.status(400).json({ ok: false, error: "Fotografiile depășesc limita unei comenzi. Alege imagini mai mici sau plasează comenzi separate." });
    }
    const ornamentAssignmentHtml = ornamentAttachments.length ? "<h2>Fotografii pentru globuri</h2><ul>" + ornamentAttachments.map(photo => "<li>" + escapeHtml(photo.filename) + " → Produsul " + (photo.productIndex + 1) + ": " + escapeHtml(products[photo.productIndex].title) + " (" + products[photo.productIndex].quantity + " buc.)</li>").join("") + "</ul>" : "";
    const productAttachments = [];

const productRows = products.map((item, index) => {
  let imageUrl = "";

  if (item.image) {
    try {
      imageUrl = new URL(
        item.image,
        "https://boundlesscollection.ro"
      ).href;
    } catch {
      imageUrl = "";
    }
  }

  const imageCid = `product-image-${index}`;

  if (imageUrl) {
    productAttachments.push({
      path: imageUrl,
      filename: `produs-${index + 1}.jpg`,
      content_id: imageCid
    });
  }

  return `
    <tr>
      <td style="
        padding:18px 0;
        border-bottom:1px solid #f1dce4;
      ">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>

            <td width="110" valign="top">
              ${
                imageUrl
                  ? `<img
                      src="cid:${imageCid}"
                      alt="${escapeHtml(item.title)}"
                      width="90"
                      height="90"
                      style="
                        width:90px;
                        height:90px;
                        object-fit:cover;
                        border-radius:12px;
                        display:block;
                      "
                    >`
                  : ""
              }
            </td>

            <td valign="top" style="
              font-family:Arial,sans-serif;
              color:#222;
              line-height:1.6;
            ">
              <strong style="font-size:16px;">
                ${escapeHtml(item.title)}
              </strong>

              <br>

              Cantitate:
              <strong>${Number(item.quantity || 1)} buc.</strong>

              <br>

              Preț:
              ${money(item.price)} RON / buc.

              <br>

              <strong>
                Subtotal:
                ${money(
                  Number(item.price || 0) *
                  Number(item.quantity || 0)
                )} RON
              </strong>

              ${item.id.startsWith("caricatura-personalizata-") ? (() => {
                const caricatureIndex = caricatureProductsForPhotos.indexOf(item);
                const assignedPhotos = photoAttachments.filter(photo => photo.productIndex === caricatureIndex);
                return assignedPhotos.length
                  ? '<div style="margin-top:10px;padding:9px 11px;background:#fff7fa;border-radius:8px;font-size:13px;"><strong>Fotografii asociate:</strong><br>' + assignedPhotos.map(photo => escapeHtml(photo.filename)).join('<br>') + '</div>'
                  : '<div style="margin-top:8px;font-size:13px;color:#777;">Nicio fotografie asociată</div>';
              })() : ""}
            </td>

          </tr>
        </table>
      </td>
    </tr>
  `;
}).join("");

    const customerEmailHtml = `
      <!DOCTYPE html>
      <html lang="ro">
      <body style="
        margin:0;
        padding:0;
        background:#fff8fa;
        font-family:Arial,sans-serif;
        color:#262124;
      ">

        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" style="padding:30px 15px;">

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                style="
                  max-width:650px;
                  background:#ffffff;
                  border-radius:18px;
                  overflow:hidden;
                  border:1px solid #f3dce5;
                "
              >

                <tr>
                  <td align="center" style="
                    padding:32px 25px 20px;
                    background:#fffafb;
                  ">
                    <div style="
                      font-family:Georgia,serif;
                      font-size:28px;
                      color:#191416;
                    ">
                      Boundless Collection
                    </div>

                    <div style="
                      margin-top:8px;
                      font-size:12px;
                      text-transform:uppercase;
                      letter-spacing:2px;
                      color:#b76782;
                    ">
                      Comandă înregistrată
                    </div>
                  </td>
                </tr>

                <tr>
                  <td style="padding:30px;">

                    <h1 style="
                      font-family:Georgia,serif;
                      font-weight:normal;
                      font-size:25px;
                      margin:0 0 15px;
                    ">
                      Îți mulțumim pentru comandă 🤍
                    </h1>

                    <p style="line-height:1.7;color:#555;">
                      Bună, ${escapeHtml(customer.name || "")}.
                      Am primit comanda ta și vom verifica
                      toate detaliile înainte de confirmarea finală.
                    </p>

                    <p style="line-height:1.7;">
                      Număr comandă:
                      <strong>${escapeHtml(orderId || "")}</strong>
                    </p>

                    <table width="100%" cellpadding="0" cellspacing="0">
                      ${productRows}
                    </table>

                    <table
                      width="100%"
                      cellpadding="8"
                      cellspacing="0"
                      style="margin-top:25px;background:#fff7fa;border-radius:12px;"
                    >
                      <tr>
                        <td>Produse</td>
                        <td align="right">${money(subtotal)} RON</td>
                      </tr>

                      <tr>
                        <td>Livrare</td>
                        <td align="right">${money(shipping)} RON</td>
                      </tr>

                      <tr>
                        <td style="font-size:18px;">
                          <strong>Total</strong>
                        </td>
                        <td align="right" style="font-size:18px;">
                          <strong>${money(total)} RON</strong>
                        </td>
                      </tr>

                      <tr>
  <td style="font-size:18px;">
    <strong>Avans ${advancePercent}%</strong>
  </td>
  <td align="right" style="font-size:18px;">
    <strong>${money(advanceAmount)} RON</strong>
  </td>
</tr>
                    </table>

                    <div style="
                      margin-top:25px;
                      padding:18px;
                      border-radius:12px;
                      background:#fff4f7;
                      line-height:1.7;
                    ">
                      ${escapeHtml(paymentDescription)}
                    </div>

                    <p style="
                      margin-top:28px;
                      line-height:1.7;
                      color:#555;
                    ">
                      Te vom contacta pentru confirmarea
                      personalizării și a detaliilor comenzii.
                    </p>

                    <p style="
                      margin-top:30px;
                      font-family:Georgia,serif;
                      font-size:18px;
                    ">
                      Cu drag,<br>
                      <strong>Boundless Collection</strong>
                    </p>

                  </td>
                </tr>
              </table>

            </td>
          </tr>
        </table>

      </body>
      </html>
    `;

    const adminEmailHtml = `
      <!DOCTYPE html>
      <html lang="ro">
      <body style="
        margin:0;
        padding:25px;
        background:#f7f7f7;
        font-family:Arial,sans-serif;
        color:#222;
      ">

        <div style="
          max-width:750px;
          margin:auto;
          background:#fff;
          padding:30px;
          border-radius:16px;
        ">

          <h1 style="margin-top:0;">
            🛍️ Comandă nouă
          </h1>

          <p>
            <strong>ID comandă:</strong>
            ${escapeHtml(orderId || "")}
          </p>

          <h2>Client</h2>

          <p>
            <strong>Nume:</strong>
            ${escapeHtml(customer.name || "")}<br>

            <strong>Email:</strong>
            ${escapeHtml(customer.email || "")}<br>

            <strong>Telefon:</strong>
            ${escapeHtml(customer.phone || "")}<br>

            <strong>Adresă:</strong>
            ${escapeHtml(customer.address || "")}
          </p>

          <h2>Observații pentru livrare</h2>

<p style="white-space:pre-wrap;">
  ${escapeHtml(deliveryNotes || "Fără observații")}
</p>

<h2>Modalitate de plată</h2>

<p>
  ${escapeHtml(payment || "Nespecificată")}
</p>

          <h2>Produse</h2>

          <table width="100%" cellpadding="0" cellspacing="0">
            ${productRows}
          </table>

          ${
            personalization
              ? `
                <h2>Detalii personalizare</h2>
                <div style="
                  white-space:pre-wrap;
                  padding:15px;
                  background:#fff7fa;
                  border-radius:10px;
                ">
                  ${escapeHtml(personalization)}
                </div>
              `
              : ""
          }

          ${photoAssignmentHtml}
          ${ornamentAssignmentHtml}
          <h2>Total</h2>

          <p>
            Produse: <strong>${money(subtotal)} RON</strong><br>
            Livrare: <strong>${money(shipping)} RON</strong><br><br>

            <span style="font-size:20px;">
              Total:
              <strong>${money(total)} RON</strong>
            </span>
          </p>

          <p>
            Avans ${advancePercent}%:
            <strong>${money(advanceAmount)} RON</strong>
          </p>

        </div>
      </body>
      </html>
    `;

    const headers = {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    };


    // Email către magazin
    const adminEmail = process.env.ORDER_NOTIFICATION_EMAIL;

    if (!adminEmail) {
      throw new Error(
        "ORDER_NOTIFICATION_EMAIL nu este configurat"
      );
    }

    const adminResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          from: "Boundless Collection <comenzi@boundlesscollection.ro>",
          to: [adminEmail],
          reply_to: customer.email,
          subject: `🛍️ Comandă nouă ${orderId || ""} - ${customer.name || ""}`,
          html: adminEmailHtml,
  attachments: [...productAttachments, ...businessAttachments, ...photoAttachments.map(({ productIndex, ...attachment }) => attachment), ...ornamentAttachments.map(({ productIndex, ...attachment }) => attachment)]
        })
      }
    );

    if (!adminResponse.ok) {
      const error = await adminResponse.text();

      console.error(
        "Eroare email magazin:",
        error
      );

      throw new Error("Emailul magazinului nu a putut fi trimis");
    }

        try {
  // Email către client
    const clientResponse = await fetch(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          from: "Boundless Collection <comenzi@boundlesscollection.ro>",
          to: [customer.email],
          subject: `Comanda ta ${orderId || ""} • Boundless Collection`,
          html: customerEmailHtml,
attachments: productAttachments
        })
      }
    );

    if (!clientResponse.ok) {
      const error = await clientResponse.text();

      console.error(
        "Eroare email client:",
        error
      );

      throw new Error("Emailul clientului nu a putut fi trimis");
    }
} catch (clientError) {
  console.error(
    "Comanda a fost trimisă magazinului, dar confirmarea clientului a eșuat:",
    clientError.message
  );
}

    return res.status(200).json({
      ok: true, orderId, products: checkedProducts, subtotal, shipping, total, payment
    });

  } catch (error) {
    console.error("SEND ORDER ERROR:", error);

    return res.status(500).json({
      ok: false,
      error: "Comanda nu a putut fi trimisă."
    });
  }
}
