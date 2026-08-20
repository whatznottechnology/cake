import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const galleryDir = path.join(process.cwd(), "public", "gallery");
    
    if (!fs.existsSync(galleryDir)) {
      return NextResponse.json({ images: [] });
    }

    const files = fs.readdirSync(galleryDir);
    const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];

    const images = files
      .filter((file) => validExtensions.includes(path.extname(file).toLowerCase()))
      .map((file) => `/gallery/${file}`);

    return NextResponse.json({ images });
  } catch (error) {
    console.error("Error reading gallery directory:", error);
    return NextResponse.json({ images: [] }, { status: 500 });
  }
}
