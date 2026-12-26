/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare namespace Astro {
  interface CustomImageProps {
    /** Color correction, applied at build time by `utils/imageService.ts` */
    colorGrade?: import("./utils/imageService").ColorGrade;
  }
}
