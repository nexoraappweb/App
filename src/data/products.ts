export type Product = { id: string; name: string; cat: string; family: string; price: number; was?: number; hue: number; stock?: number; images?: string[]; desc?: string; specs?: string; box?: string; variants?: string; best?: boolean }
const rows: [string, string, string, number, number, number?][] = [
 ['ps5-standard','PlayStation 5 Standard','PlayStation 5 Standard',549,262],
 ['ps5-slim','PlayStation 5 Slim','PlayStation 5 Slim',499,215],
 ['ps5-digital','PlayStation 5 Digital Edition','PlayStation 5 Digital Edition',449,192],
 ['ps5-pro','PlayStation 5 Pro','PlayStation 5 Pro',799,285],
 ['dualsense','Manette DualSense','Manettes DualSense',69,230,79],
 ['casque','Casque Halo sans fil','Casques',129,300,159],
 ['station','Station de charge','Accessoires',34,188],
 ['support','Support vertical','Accessoires',29,248],
 ['bundle-duo','Bundle Duo','Bundles',599,320,649],
 ['bundle-studio','Bundle Studio','Bundles',929,272],
]
export const products: Product[] = rows.map(([id, name, cat, price, hue, was]) => ({ id, name, cat, price, hue, was,
 family: cat.startsWith('PlayStation') ? 'Consoles' : cat === 'Bundles' ? 'Bundles' : 'Accessoires' }))
export const euro = (n: number) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
