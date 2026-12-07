/* Fotos del héroe: de día (base) y de noche (bajo el cursor o la estela). */
const BLOB = 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com';
export const HERO_IMAGES = {
  dayBlur: `${BLOB}/HERO%20BORROSA.jpg`,
  nightDesktop: `${BLOB}/HERO%20DESKTOP%20NITIDO.jpg`,
  dayMobile: `${BLOB}/HERO%20CELULAR.jpg`,
  nightMobile: `${BLOB}/HERO%20CELULAR%20NITIDA.jpg`,
};

/* Hoja de vida en PDF (public/). Se regenera cuando cambie el contenido. */
export const CV_PDF = '/Juan-Vasquez-Hoja-de-vida.pdf';
