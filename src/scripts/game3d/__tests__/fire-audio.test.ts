import { describe, expect, test } from "bun:test";

describe("fire.wav", () => {
  test("exists with a valid 16-bit mono PCM RIFF/WAVE header", async () => {
    const file = Bun.file(new URL("../../../../dist/assets/audio/fire.wav", import.meta.url));
    expect(await file.exists()).toBe(true);
    const bytes = new Uint8Array(await file.arrayBuffer());
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const ascii = (offset: number, length: number) =>
      String.fromCharCode(...bytes.slice(offset, offset + length));

    expect(bytes.length).toBeGreaterThan(44);
    expect(ascii(0, 4)).toBe("RIFF");
    expect(view.getUint32(4, true)).toBe(bytes.length - 8);
    expect(ascii(8, 4)).toBe("WAVE");
    expect(ascii(12, 4)).toBe("fmt ");
    expect(view.getUint32(16, true)).toBe(16);
    expect(view.getUint16(20, true)).toBe(1); // PCM
    expect(view.getUint16(22, true)).toBe(1); // mono
    expect(view.getUint16(34, true)).toBe(16); // 16-bit
    expect(ascii(36, 4)).toBe("data");
    expect(view.getUint32(40, true)).toBe(bytes.length - 44);
  });
});
