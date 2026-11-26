export const siteConfig = {
  name: 'Recanto do Sol',
  description: 'Espaço de Piscina & Lazer',
  headline: 'Seu momento de descanso começa aqui.',
  introduction: 'Conforto, diversão e tranquilidade em um só lugar.',
  heroPhotoUrl: process.env.NEXT_PUBLIC_HERO_PHOTO_URL ?? '',
  whatsappNumber: '558191393280',
  instagramUrl: 'https://www.instagram.com/recantodosolnso/',
  googleMapsUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ?? '',
  location: {
    reference: 'Por trás do Rei da Coxinha',
  },
  messages: {
    booking:
      'Olá! Vim pelo Instagram do Recanto do Sol e gostaria de consultar as datas disponíveis para realizar uma reserva.',
    information:
      'Olá! Gostaria de saber mais sobre os valores e as condições de locação do Recanto do Sol.',
    contact:
      'Olá! Vim pelo Instagram e gostaria de falar com o Recanto do Sol.',
    directions:
      'Olá! Gostaria de saber como chegar ao Recanto do Sol. A referência é por trás do Rei da Coxinha.',
  },
  galleryPhotos: [] as string[],
} as const

export function whatsappLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export function mapsLink() {
  if (siteConfig.googleMapsUrl) return siteConfig.googleMapsUrl
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.location.reference)}`
}
