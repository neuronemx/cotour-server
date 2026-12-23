const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");
const sharp = require("sharp");
const multer = require("multer");
const { detectLogo } = require("./brand-mentions-api");

const maxImages = 40;
const maxFileSize = 10 * 1024 * 1024;
const maxPixels = 32 * 1024 * 1024;
const organizerId = /^slide-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

function imageError(statusCode, code, message) {
  return Object.assign(new Error(message), { statusCode, code });
}

function receiveSlideImages(tmpDir, handle, sendError) {
  const upload = multer({
    storage: multer.diskStorage({
      destination: (req, _file, callback) => callback(null, req.slideUploadDir),
      filename: (_req, _file, callback) => callback(null, randomUUID())
    }),
    limits: { files: maxImages, fileSize: maxFileSize, fields: 2, fieldSize: 2 * 1024 * 1024, fieldNameSize: 100 }
  }).any();
  return async (req, res) => {
    if (!req.is("multipart/form-data")) return handle(req, res);
    try {
      req.slideUploadDir = await fs.mkdtemp(path.join(tmpDir, "slide-images-"));
      await new Promise((resolve, reject) => upload(req, res, error => error ? reject(error) : resolve()));
      return await handle(req, res);
    } catch (error) {
      if (error instanceof multer.MulterError) {
        return sendError(res, imageError(413, "SLIDE_UPLOAD_LIMIT", "Puedes guardar hasta 40 imágenes por vez, de máximo 10 MB cada una."));
      }
      return sendError(res, error);
    } finally {
      if (req.slideUploadDir) {
        await fs.rm(req.slideUploadDir, { recursive: true, force: true }).catch(error => console.error("Unable to remove staged slide images", error));
      }
    }
  };
}

async function stageSlideImage(file, directory) {
  const stem = "organized-" + randomUUID() + ".webp";
  const src = "slides/" + stem;
  const thumb = "thumbs/" + stem;
  const source = path.join(directory, src);
  const thumbnail = path.join(directory, thumb);
  const label = path.basename(file.originalname).slice(0, 200);
  let image, metadata;
  try {
    const buffer = await fs.readFile(file.path);
    const { width, height } = detectLogo(buffer);
    if (!width || !height || width * height > maxPixels) throw new Error("Unsupported image dimensions");
    image = sharp(buffer, { limitInputPixels: maxPixels, failOn: "warning" });
    metadata = await image.metadata();
    if ((metadata.pages || 1) > 1) throw new Error("Animated slides are unsupported");
  } catch (error) {
    if (error.code && error.code !== "INVALID_LOGO") throw error;
    throw imageError(422, "INVALID_SLIDE_IMAGE", "«" + label + "» debe ser una imagen JPG, PNG o WebP válida de hasta 32 megapíxeles.");
  }
  await fs.mkdir(path.dirname(source), { recursive: true });
  await fs.mkdir(path.dirname(thumbnail), { recursive: true });
  let full, preview;
  try {
    full = await image.clone().autoOrient().resize({ width: 1920, height: 1920, fit: "inside", withoutEnlargement: true }).webp({ quality: 90 }).toFile(source);
    preview = await image.clone().autoOrient().resize({ width: 320, height: 320, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(thumbnail);
  } catch (error) {
    if (error.code) throw error;
    throw imageError(422, "INVALID_SLIDE_IMAGE", "No se pudo procesar «" + label + "».");
  }
  const orientation = full.height > full.width ? "portrait" : "landscape";
  return { src, thumb, orientation, bytes: full.size + preview.size, title: path.parse(label).name };
}

module.exports = { receiveSlideImages, stageSlideImage, organizerId };
