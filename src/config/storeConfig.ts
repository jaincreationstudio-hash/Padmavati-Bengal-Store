/**
 * Centralized Store Configuration
 * Replace image paths or YOUTUBE_VIDEO_ID here anytime to update store media.
 */

export const YOUTUBE_VIDEO_ID = '3af_Bbm3Wfw';
export const YOUTUBE_WATCH_URL = `https://www.youtube.com/watch?v=${YOUTUBE_VIDEO_ID}`;
export const YOUTUBE_EMBED_URL = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

export const STORE_INFO = {
  name: 'Padmavati Bengal Store',
  owner: 'Ajit Jain',
  city: 'Kalaburagi',
  cityAlt: 'Gulbarga',
  state: 'Karnataka',
  country: 'India',
  phoneDisplay: '+91 9423601391',
  phoneHref: 'tel:+919423601391',
  whatsappNumber: '919423601391',
  coordinates: {
    lat: 17.3333492,
    lng: 76.8269043,
  },
  googleMapsUrl:
    "https://www.google.com/maps/place/17%C2%B020'00.1%22N+76%C2%B049'36.9%22E/@17.3333492,76.8243294,1076m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d17.3333492!4d76.8269043",
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=17.3333492,76.8269043',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=17.3333492,76.8269043&z=16&output=embed',
} as const;

export const STORE_MEDIA = {
  padmavatiPoster: './assets/aistudio/IMG_5702_d33ae7aa.jpeg',
  hero: './src/assets/images/hero_bangles_editorial_1798636195368.jpg',
  bangles: './src/assets/images/collection_bangles_1798636196157.jpg',
  jewellery: './src/assets/images/collection_jewellery_1798636197834.jpg',
  fancy: './src/assets/images/collection_fancy_accessories_1798636196703.jpg',
  beauty: './src/assets/images/collection_beauty_cosmetics_rich_1798637621738.jpg',
} as const;

export const STORE_PHOTOS = {
  ownerPhoto: './assets/aistudio/IMG_5731_c809cafa.jpeg',
  counterMain: './assets/aistudio/IMG_5732_f95bca4c.jpeg',
  exteriorNight: './assets/aistudio/IMG_5738_5f2c74ad.jpeg',
  banglesWall: './assets/aistudio/IMG_5727_7432c494.jpeg',
  banglesCorner: './assets/aistudio/IMG_5730_ec83ee69.jpeg',
  banglesWide: './assets/aistudio/IMG_5726_30d820c3.jpeg',
  entranceCounter: './assets/aistudio/IMG_5739_c0795a1f.jpeg',
  banglesRoom: './assets/aistudio/IMG_5728_88cd1e24.jpeg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encoded}`;
}
