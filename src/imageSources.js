// Groups of images by where they are used. The files and sizes come from src/generated/images.js
// (npm run images); each value is an entry for <ResponsiveImage image={...}>.
import { IMAGES } from './generated/images.js'

export const productImages = {
  pineFusion: IMAGES.pineFusion,
  mangoEcstasy: IMAGES.mangoEcstasy,
  springRolls: IMAGES.springRolls,
  samosa: IMAGES.samosa,
}

export const blobImages = {
  ginger: IMAGES.ginger,
  pineapple: IMAGES.pineapple,
  mincedMeat: IMAGES.mincedMeat,
  friedSamosa: IMAGES.samosaFrying,
  mango: IMAGES.mango,
  uncookedRolls: IMAGES.uncookedRolls,
  mint: IMAGES.mint,
}

export const menuImages = {
  sobolo: IMAGES.sobolo,
  mashke: IMAGES.mashke,
  customOrder: IMAGES.customOrder,
}

export const aboutImages = {
  hero2: IMAGES.aboutHero2,
  hero3: IMAGES.aboutHero3,
  howItStarted: IMAGES.howItStarted,
}

export const whyImages = {
  natural: IMAGES.whyNatural,
  fresh: IMAGES.whyFresh,
  delivery: IMAGES.whyDelivery,
}
