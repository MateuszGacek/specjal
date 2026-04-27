import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = new URL('../public/', import.meta.url);

const crcTable = new Uint32Array(256);

for (let n = 0; n < 256; n += 1) {
  let c = n;

  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }

  crcTable[n] = c >>> 0;
}

const crc32 = (buffer) => {
  let c = 0xffffffff;

  for (const byte of buffer) {
    c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  }

  return (c ^ 0xffffffff) >>> 0;
};

const chunk = (type, data) => {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);

  length.writeUInt32BE(data.length, 0);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);

  return Buffer.concat([length, typeBuffer, data, crc]);
};

const writePng = (fileName, size) => {
  const red = [184, 67, 47, 255];
  const darkRed = [143, 47, 34, 255];
  const white = [255, 248, 238, 255];
  const shadow = [110, 35, 25, 140];
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const centerX = size / 2;
  const centerY = size / 2;
  const fontScale = size / 512;

  for (let y = 0; y < size; y += 1) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0;

    for (let x = 0; x < size; x += 1) {
      const index = rowStart + 1 + x * 4;
      const mix = (x + y) / (size * 2);
      const color = red.map((channel, channelIndex) =>
        Math.round(channel * (1 - mix) + darkRed[channelIndex] * mix),
      );
      const dx = x - centerX;
      const dy = y - centerY;
      const radius = Math.sqrt(dx * dx + dy * dy);
      const vignette = Math.max(0, Math.min(1, (radius - size * 0.2) / (size * 0.55)));

      raw[index] = Math.round(color[0] * (1 - vignette * 0.16));
      raw[index + 1] = Math.round(color[1] * (1 - vignette * 0.16));
      raw[index + 2] = Math.round(color[2] * (1 - vignette * 0.16));
      raw[index + 3] = 255;

      const sX = x / fontScale;
      const sY = y / fontScale;
      const inTop = sX > 162 && sX < 360 && sY > 120 && sY < 180;
      const inMiddle = sX > 142 && sX < 342 && sY > 226 && sY < 284;
      const inBottom = sX > 150 && sX < 360 && sY > 334 && sY < 394;
      const inLeft = sX > 128 && sX < 192 && sY > 152 && sY < 260;
      const inRight = sX > 320 && sX < 384 && sY > 252 && sY < 366;
      const roundLeftTop = (sX - 176) ** 2 + (sY - 176) ** 2 < 58 ** 2;
      const roundRightBottom = (sX - 334) ** 2 + (sY - 336) ** 2 < 58 ** 2;
      const isLetter = inTop || inMiddle || inBottom || inLeft || inRight || roundLeftTop || roundRightBottom;
      const isCounter =
        sX > 198 && sX < 326 && sY > 182 && sY < 226 ||
        sX > 182 && sX < 304 && sY > 288 && sY < 332;

      if (isLetter && !isCounter) {
        const shadowOffset = size >= 64 ? 5 : 1;

        if (x + shadowOffset < size && y + shadowOffset < size) {
          const shadowIndex = (y + shadowOffset) * (size * 4 + 1) + 1 + (x + shadowOffset) * 4;
          raw[shadowIndex] = shadow[0];
          raw[shadowIndex + 1] = shadow[1];
          raw[shadowIndex + 2] = shadow[2];
          raw[shadowIndex + 3] = shadow[3];
        }

        raw[index] = white[0];
        raw[index + 1] = white[1];
        raw[index + 2] = white[2];
        raw[index + 3] = white[3];
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);

  writeFileSync(join(outputDir.pathname, fileName), png);

  return png;
};

mkdirSync(outputDir, { recursive: true });

const png16 = writePng('favicon-16x16.png', 16);
writePng('favicon-32x32.png', 32);
writePng('apple-touch-icon.png', 180);
writePng('android-chrome-192x192.png', 192);
writePng('android-chrome-512x512.png', 512);

const icoHeader = Buffer.alloc(6);
icoHeader.writeUInt16LE(0, 0);
icoHeader.writeUInt16LE(1, 2);
icoHeader.writeUInt16LE(1, 4);

const icoDirectory = Buffer.alloc(16);
icoDirectory[0] = 16;
icoDirectory[1] = 16;
icoDirectory[2] = 0;
icoDirectory[3] = 0;
icoDirectory.writeUInt16LE(1, 4);
icoDirectory.writeUInt16LE(32, 6);
icoDirectory.writeUInt32LE(png16.length, 8);
icoDirectory.writeUInt32LE(22, 12);

writeFileSync(join(outputDir.pathname, 'favicon.ico'), Buffer.concat([icoHeader, icoDirectory, png16]));
