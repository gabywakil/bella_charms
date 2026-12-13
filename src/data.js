const img = (n) => `${import.meta.env.BASE_URL}img/${n}.jpg`

const raw = [
  ['Pulseras', 'Pulsera corazón circones', 'Tallas 18 y 19 cm', 80, 'corazon-circones'],
  ['Pulseras', 'Pulsera barril brillante', 'Talla 17 cm', 80, 'barril-brillante'],
  ['Pulseras', 'Pulsera corazón grande', 'Talla 18 cm', 80, 'corazon-grande'],
  ['Pulseras', 'Pulsera doble barril brillos', 'Tallas 18 y 20 cm', 95, 'doble-barril'],
  ['Pulseras', 'Pulsera corazón colgante', 'Talla 18 cm', 80, 'corazon-colgante'],
  ['Pulseras', 'Pulsera aplastada', 'Tallas 18 y 19 cm', 80, 'aplastada'],
  ['Pulseras', 'Pulsera balines', 'Tallas 18 y 19 cm', 80, 'balines'],
  ['Pulseras', 'Pulsera eslabones lisa', 'Talla 18 cm', 80, 'eslabones-lisa'],
  ['Pulseras', 'Pulsera eslabones rayas', 'Talla 18 cm', 85],
  ['Pulseras', 'Pulsera brillante de piedras', '', 95],
  ['Pulseras', 'Pulsera de cuero negra', 'Talla 20 cm', 60, 'cuero-negra'],
  ['Pulseras', 'Pulsera doble cuero rosa', '', 65],
  ['Anillos', 'Anillo pavé ancho', '', 60],
  ['Anillos', 'Anillo corazón anudado', '', 60, 'anillo-nudo'],
  ['Anillos', 'Anillo halo rectangular brillante', '', 60, 'anillo-halo'],
  ['Anillos', 'Anillo corazones tenis', '', 60, 'anillo-tenis'],
  ['Collares', 'Collar barril brillos', '', 120, 'collar-barril'],
  ...[
    ['Rosa', 45, 'rosa'], ['Aguacate', 50, 'aguacate'], ['Cangrejo', 45, 'cangrejo'], ['Manzana brillos', 55, 'manzana'], ['Cafetera', 50, 'cafetera'],
    ['Llave corazón', 50, 'llave-corazon'], ['Clip corazón rosé', 50], ['Colibrí', 55, 'colibri'], ['Globo de oso', 55, 'globo-oso'],
    ['Corazón candado', 55, 'corazon-candado'], ['Vaso', 50, 'vaso'], ['Torre Eiffel', 45, 'eiffel'],
    ['Maleta avión', 50, 'maleta'], ['Sol y luna', 45, 'solluna'], ['Luciérnaga', 45, 'luciernaga'], ['Flor brillante', 55, 'flor'],
    ['Bombilla', 50, 'bombilla'], ['Mano', 45, 'mano'], ['Corazón colgante rosé', 50, 'corazon-colgante-rose'], ['Regalo globo', 50, 'regalo-globo'],
    ['Spiderman', 50, 'spiderman'], ['Cactus', 50, 'cactus'], ['Motocicleta', 55, 'moto'], ['Corazón llave', 55],
    ['Pasaporte', 45], ['Llave rosé', 50, 'llave-rose'], ['Clip cadena', 55, 'clip-cadena'],
    ['Candado redondo rosé', 45, 'candado-redondo'], ['Clips (2 modelos)', 45, 'clips'],
  ].map(([n, p, i, f]) => ['Dijes', `Dije ${n}`, '', p, i, f]),
]

export const PRODUCTS = raw.map(([cat, name, meta, price, pic, featured], id) => ({
  id, cat, name, meta, price, img: pic ? img(pic) : null, featured: !!featured,
}))

export const CATS = ['Todas', 'Pulseras', 'Dijes', 'Anillos', 'Collares']

export const PAY = ['Pago Móvil a tasa euro', 'Zelle', 'Binance (USDT)', 'Efectivo']
export const HERO = img('hero')
// Escribe aquí el usuario de Instagram sin @ (ej: 'bellacharms.ve') para que el botón abra el DM directo
export const IG = 'bellacharms_store'
export const DM = IG ? `https://ig.me/m/${IG}` : 'https://www.instagram.com/direct/inbox/'
