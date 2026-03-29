import fs from "fs";
import path from "path";

export function getUploads() {
  const uploadDir = path.join(process.cwd(), "public/uploads");

  if (!fs.existsSync(uploadDir)) {
    return [];
  }

  const files = fs.readdirSync(uploadDir);

  return files.map((file) => ({
    name: file,
    url: `/uploads/${file}`,
  }));
}
