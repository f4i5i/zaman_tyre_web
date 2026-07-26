export const WHATSAPP_NUMBER = '923005888776'

export const waLink = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const formatTyreSize = (width: number, profile: number, rim: number): string =>
  `${width}/${profile}R${rim}`

export const tyreSizeMessage = (width: number, profile: number, rim: number): string =>
  `Hi Zaman Tyre Trader, I'm looking for tyres in size ${formatTyreSize(width, profile, rim)}. Which branch has them in stock and what's the price?`

export const serviceMessage = (title: string): string =>
  `Hi Zaman Tyre Trader, I'd like to book ${title}. What's the price and when can I come in?`

export const productMessage = (name: string, size?: string): string =>
  `Hi Zaman Tyre Trader, is the ${name}${size ? ` (${size})` : ''} in stock? What's the price?`

export const vehicleMessage = (make: string, model: string, size: string): string =>
  `Hi Zaman Tyre Trader, I drive a ${make} ${model} (tyre size ${size}). Which tyres do you recommend and what are the prices?`
