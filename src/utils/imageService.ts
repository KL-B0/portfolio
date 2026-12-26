import type { LocalImageService } from "astro";
import { baseService } from "astro/assets";
import sharpService from "astro/assets/services/sharp";
import sharp from "sharp";

/** Changes each channel (red, green, blue) to `value * gain + offset` */
export type ColorGrade = {
  gain: number[];
  offset: number[];
};

/** The default image service of Astro, with an optional color correction. */
const imageService: LocalImageService = {
  ...sharpService,
  // Changing the correction generates new files, instead of using cached ones
  propertiesToHash: [...(baseService.propertiesToHash ?? []), "colorGrade"],
  getHTMLAttributes(options, imageConfig, logger) {
    const { colorGrade: _, ...rest } = options;
    return sharpService.getHTMLAttributes!(rest, imageConfig, logger);
  },
  async transform(inputBuffer, options, imageConfig, logger) {
    const colorGrade: ColorGrade | undefined = options.colorGrade;

    const input = colorGrade
      ? await sharp(inputBuffer)
          .rotate()
          .linear(colorGrade.gain, colorGrade.offset)
          .png()
          .toBuffer()
      : inputBuffer;

    return sharpService.transform(input, options, imageConfig, logger);
  },
};

export default imageService;
