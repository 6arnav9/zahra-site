import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { SITE_IMAGES } from "../app/lib/siteImages.ts";

const PUBLIC_DIR = path.resolve(process.cwd(), "public");
const MAX_BYTES = 250 * 1024;
const MIN_BANNER_WIDTH = 1600;

function readImageDimensions(filePath: string): { width: number; height: number } {
  const buf = fs.readFileSync(filePath);

  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    return {
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
  }

  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 8 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset += 1;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
        offset += 2;
        continue;
      }
      const segLength = buf.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xc3) {
        return {
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
        };
      }
      offset += 2 + segLength;
    }
  }

  throw new Error(`Unsupported or unreadable image format: ${filePath}`);
}

test("all non-placeholder siteImages exist, are <= 250 KB, and banners are >= 1600px wide", () => {
  const entries = Object.values(SITE_IMAGES);
  assert.ok(entries.length >= 21, `Expected at least 21 slots, found ${entries.length}`);

  for (const slot of entries) {
    if (slot.placeholder) continue;

    const rel = slot.src.replace(/^\/+/, "");
    const abs = path.join(PUBLIC_DIR, rel);
    assert.ok(fs.existsSync(abs), `Configured image missing on disk: ${slot.src}`);

    const sizeBytes = fs.statSync(abs).size;
    assert.ok(
      sizeBytes <= MAX_BYTES,
      `${slot.key} (${slot.src}) is ${(sizeBytes / 1024).toFixed(1)} KB, must be <= 250 KB`
    );

    const { width } = readImageDimensions(abs);
    if (slot.kind === "banner") {
      assert.ok(
        width >= MIN_BANNER_WIDTH,
        `Banner ${slot.key} (${slot.src}) width is ${width}px, must be >= ${MIN_BANNER_WIDTH}px`
      );
    }
  }
});
