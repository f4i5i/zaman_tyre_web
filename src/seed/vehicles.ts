// Fitment guide for vehicles common on Pakistani roads. Sizes are the usual
// factory fitments — the UI always tells customers to confirm against their
// door sticker / sidewall, and the admin can correct any entry in the CMS.

type VehicleSeed = {
  make: string
  model: string
  type: 'hatchback' | 'sedan' | 'crossover' | 'suv' | 'pickup' | 'jeep' | 'van' | 'minitruck'
  sizes: { size: string; note?: string }[]
  tyreType: string
  terrain: string
  brands: string
  note?: string
}

export const vehicles: VehicleSeed[] = [
  // ——— Suzuki ———
  { make: 'Suzuki', model: 'Mehran', type: 'hatchback', sizes: [{ size: '145/70R12' }], tyreType: 'Eco / City', terrain: 'City driving', brands: 'General, Triangle, imported budget', note: 'Light car — even budget tyres last long if balanced properly.' },
  { make: 'Suzuki', model: 'Alto', type: 'hatchback', sizes: [{ size: '145/80R13', note: '2019+ (660cc)' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, General, Triangle' },
  { make: 'Suzuki', model: 'Cultus', type: 'hatchback', sizes: [{ size: '165/65R14' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, Dunlop, General' },
  { make: 'Suzuki', model: 'WagonR', type: 'hatchback', sizes: [{ size: '145/80R13' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, General, Triangle' },
  { make: 'Suzuki', model: 'Swift', type: 'hatchback', sizes: [{ size: '185/55R16', note: '2022+' }, { size: '185/65R15', note: 'older models' }], tyreType: 'Touring / Comfort', terrain: 'City & motorway', brands: 'Yokohama, Dunlop, Hankook' },
  { make: 'Suzuki', model: 'Bolan', type: 'van', sizes: [{ size: '145R12 LT (6PR)' }], tyreType: 'Light Truck (reinforced)', terrain: 'City loads & rough lanes', brands: 'General, Triangle', note: 'Always use 6PR-rated tyres — passenger tyres fail under load.' },
  { make: 'Suzuki', model: 'Ravi', type: 'minitruck', sizes: [{ size: '145R12 LT (6PR)' }], tyreType: 'Light Truck (reinforced)', terrain: 'Loading & rough roads', brands: 'General, Triangle' },
  { make: 'Suzuki', model: 'Jimny', type: 'jeep', sizes: [{ size: '195/80R15' }], tyreType: 'All-Terrain (A/T)', terrain: 'Mixed on/off-road', brands: 'Yokohama Geolandar, Kumho, Hankook' },

  // ——— Toyota ———
  { make: 'Toyota', model: 'Corolla', type: 'sedan', sizes: [{ size: '195/65R15', note: 'GLi / Altis 1.6' }, { size: '205/55R16', note: 'Altis Grande' }], tyreType: 'Touring / Comfort', terrain: 'City & motorway', brands: 'Michelin, Yokohama, Dunlop' },
  { make: 'Toyota', model: 'Yaris', type: 'sedan', sizes: [{ size: '185/60R15' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, Dunlop, Hankook' },
  { make: 'Toyota', model: 'Hilux Revo', type: 'pickup', sizes: [{ size: '265/65R17' }], tyreType: 'All-Terrain (A/T)', terrain: 'Highway + off-road & loads', brands: 'Yokohama Geolandar, Bridgestone, Hankook Dynapro' },
  { make: 'Toyota', model: 'Fortuner', type: 'suv', sizes: [{ size: '265/65R17' }], tyreType: 'Highway (H/T) or A/T', terrain: 'Mostly city → H/T; northern trips → A/T', brands: 'Bridgestone, Yokohama, Dunlop' },
  { make: 'Toyota', model: 'Prado', type: 'suv', sizes: [{ size: '265/65R17' }], tyreType: 'Highway (H/T) or A/T', terrain: 'City comfort or mixed terrain', brands: 'Michelin, Bridgestone, Yokohama' },
  { make: 'Toyota', model: 'Land Cruiser', type: 'suv', sizes: [{ size: '285/60R18' }], tyreType: 'Highway (H/T) or A/T', terrain: 'Executive city use or expedition', brands: 'Michelin, Bridgestone, Yokohama' },

  // ——— Honda ———
  { make: 'Honda', model: 'City', type: 'sedan', sizes: [{ size: '185/60R15', note: '2021+' }, { size: '175/65R15', note: 'older models' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, Dunlop, Hankook' },
  { make: 'Honda', model: 'Civic', type: 'sedan', sizes: [{ size: '215/50R17', note: '2022+' }, { size: '215/55R16', note: '2016–21' }], tyreType: 'Touring / Performance', terrain: 'City & motorway', brands: 'Michelin, Yokohama, Hankook Ventus' },
  { make: 'Honda', model: 'BR-V', type: 'crossover', sizes: [{ size: '195/60R16' }], tyreType: 'Touring', terrain: 'City & family trips', brands: 'Yokohama, Dunlop, Kumho' },
  { make: 'Honda', model: 'Vezel / HR-V', type: 'crossover', sizes: [{ size: '215/60R16' }], tyreType: 'Touring / Comfort', terrain: 'City & motorway', brands: 'Yokohama, Dunlop, Hankook' },

  // ——— KIA / Hyundai ———
  { make: 'KIA', model: 'Picanto', type: 'hatchback', sizes: [{ size: '175/65R14' }], tyreType: 'Eco / City', terrain: 'City driving', brands: 'Kumho, General, Yokohama' },
  { make: 'KIA', model: 'Sportage', type: 'crossover', sizes: [{ size: '225/60R17' }], tyreType: 'Highway Touring (H/T)', terrain: 'City & motorway', brands: 'Kumho Crugen, Yokohama, Hankook' },
  { make: 'KIA', model: 'Stonic', type: 'crossover', sizes: [{ size: '205/55R17' }], tyreType: 'Touring', terrain: 'City & motorway', brands: 'Kumho, Hankook, Yokohama' },
  { make: 'Hyundai', model: 'Tucson', type: 'crossover', sizes: [{ size: '225/60R17' }], tyreType: 'Highway Touring (H/T)', terrain: 'City & motorway', brands: 'Hankook, Kumho, Michelin' },
  { make: 'Hyundai', model: 'Elantra', type: 'sedan', sizes: [{ size: '205/60R16' }], tyreType: 'Touring / Comfort', terrain: 'City & motorway', brands: 'Hankook, Yokohama, Michelin' },

  // ——— Chinese & others ———
  { make: 'Changan', model: 'Alsvin', type: 'sedan', sizes: [{ size: '185/60R15' }], tyreType: 'Eco / Touring', terrain: 'City & motorway', brands: 'Yokohama, Kumho, General' },
  { make: 'Changan', model: 'Karvaan', type: 'van', sizes: [{ size: '165/70R13 LT' }], tyreType: 'Light Truck (reinforced)', terrain: 'Family & cargo use', brands: 'General, Triangle' },
  { make: 'MG', model: 'HS', type: 'crossover', sizes: [{ size: '235/50R18' }], tyreType: 'Highway Touring (H/T)', terrain: 'City & motorway', brands: 'Michelin, Hankook, Kumho' },
  { make: 'Haval', model: 'H6', type: 'crossover', sizes: [{ size: '225/60R18' }], tyreType: 'Highway Touring (H/T)', terrain: 'City & motorway', brands: 'Hankook, Kumho, Triangle' },
  { make: 'Daihatsu', model: 'Mira', type: 'hatchback', sizes: [{ size: '145/80R13' }], tyreType: 'Eco / City', terrain: 'City driving', brands: 'Yokohama, General, Triangle' },
  { make: 'FAW', model: 'Carrier', type: 'minitruck', sizes: [{ size: '165R13 LT (8PR)' }], tyreType: 'Light Truck (reinforced)', terrain: 'Loading & rough roads', brands: 'General, Triangle' },
  { make: 'Jeep', model: 'Wrangler', type: 'jeep', sizes: [{ size: '255/75R17' }], tyreType: 'A/T or Mud-Terrain (M/T)', terrain: 'Serious off-road', brands: 'Yokohama Geolandar, BFGoodrich-class imports' },
]
