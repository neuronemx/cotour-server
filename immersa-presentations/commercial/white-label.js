const sharp = require("sharp");
const { normalizeLogoFile } = require("../brand-mentions-api");
const { catalogError } = require("./catalog");

const COLOR = /^#[0-9a-f]{6}$/i;
const logoSource = (logo) => "data:image/webp;base64," + logo.toString("base64");

async function prepareBrand({ name, primary, accent }, file) {
  const cleanName = typeof name === "string" ? name.trim() : "";
  if (!cleanName || cleanName.length > 100 || /[\u0000-\u001f\u007f]/.test(cleanName)) {
    throw catalogError("Indica un nombre de marca de hasta 100 caracteres.");
  }
  if (typeof primary !== "string" || typeof accent !== "string" || !COLOR.test(primary) || !COLOR.test(accent)) {
    throw catalogError("Selecciona un color principal y un color de acento válidos.");
  }
  let logo;
  if (file) {
    try {
      normalizeLogoFile(file);
      logo = await sharp(file.buffer)
        .rotate()
        .resize({ width: 384, height: 384, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 85 }).toBuffer();
    } catch {
      throw catalogError("Sube un logo válido en PNG, JPEG o WebP, de hasta 5 MB y 4096 × 4096 píxeles.");
    }
  }
  return { name: cleanName, primary: primary.toLowerCase(), accent: accent.toLowerCase(), logo };
}

function publicBrand(row) {
  return row?.brand_name ? {
    name: row.brand_name, primary: row.primary_color, accent: row.accent_color, logoSrc: logoSource(row.logo)
  } : null;
}

const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

function readableText(color) {
  const [r, g, b] = color.slice(1).match(/../g).map((hex) => {
    const srgb = parseInt(hex, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? "#000" : "#fff";
}

function applyBusinessBrand(html, brand) {
  if (!brand) return html;
  const { primary, accent, logoSrc } = brand;
  const name = escapeHtml(brand.name);
  const stylesheet = '<link rel="stylesheet" href="/commercial/white-label.css?v=2">'
    + `<style>:root{--brand-primary:${primary};--brand-on-primary:${readableText(primary)};--brand-accent:${accent};}</style>`;
  return html
    .replace("</head>", () => `${stylesheet}\n</head>`)
    .replace(/<body(?=[\s>])/, '<body data-business-brand')
    .replace(/<title>Immersa (Live|Speaker|Backstage|Pantalla)<\/title>/, (_tag, role) =>
      `<title>${name} · ${role === "Live" ? "En vivo" : role}</title>`)
    .replace('aria-label="Immersa Backstage"', () => `aria-label="${name} Backstage"`)
    .replace(/<img\s[^>]*\bdata-business-brand-mark\b[^>]*>/g, (tag) => tag
      .replace(/\bsrc="[^"]*"/, () => `src="${logoSrc}"`)
      .replace(/\balt="[^"]*"/, () => `alt="${name}"`))
    .replace(/<strong data-business-brand-name>[^<]*<\/strong>/g, () => `<strong data-business-brand-name>${name}</strong>`)
    .replace(/<!-- business-brand-qr -->/g, () => `<img class="business-brand-qr-logo" src="${logoSrc}" alt="">`);
}

module.exports = { prepareBrand, publicBrand, applyBusinessBrand };
