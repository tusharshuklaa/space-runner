import { NearestFilter, SRGBColorSpace, type Texture } from "three";

export default function configurePixelTexture(texture: Texture, frames = 1): Texture {
  texture.magFilter = NearestFilter;
  texture.minFilter = NearestFilter;
  texture.generateMipmaps = false;
  texture.colorSpace = SRGBColorSpace;
  if (frames > 1) {
    texture.repeat.set(1 / frames, 1);
    texture.offset.set(0, 0);
  }
  texture.needsUpdate = true;
  return texture;
}
