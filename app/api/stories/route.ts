import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const aboutDir = path.join(process.cwd(), "public", "about");
    const kitchenDir = path.join(process.cwd(), "public", "kitchen");
    const validExts = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];

    let aboutImages: string[] = [];
    if (fs.existsSync(aboutDir)) {
      aboutImages = fs
        .readdirSync(aboutDir)
        .filter((file) => validExts.includes(path.extname(file).toLowerCase()))
        .map((file) => `/about/${file}`);
    }

    let kitchenImages: string[] = [];
    if (fs.existsSync(kitchenDir)) {
      kitchenImages = fs
        .readdirSync(kitchenDir)
        .filter((file) => validExts.includes(path.extname(file).toLowerCase()))
        .map((file) => `/kitchen/${file}`);
    }

    return NextResponse.json({ aboutImages, kitchenImages });
  } catch (error) {
    console.error("Error reading stories directory:", error);
    return NextResponse.json({ aboutImages: [], kitchenImages: [] }, { status: 500 });
  }
}
