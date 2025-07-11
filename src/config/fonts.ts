import { Eater, Prata, Rubik_Pixels, Rubik_Wet_Paint, Splash, Syne_Mono } from 'next/font/google';

const eater = Eater({
  weight: '400',
  subsets: ['latin'],
});

const RubikWetPaint = Prata({
  weight: '400',
  subsets: ['latin'],
});

export const FONTS = {
  EATER: eater.style.fontFamily,
  RUBIK_WET_PAINT: RubikWetPaint.style.fontFamily,
};
