// Réduit l’image et, si demandé, rend transparent le fond clair relié aux bords.
export async function prepare(file: File, cut: boolean, tol: number) {
 const img = await createImageBitmap(file)
 const k = Math.min(1, 1200 / Math.max(img.width, img.height))
 const c = document.createElement('canvas')
 const w = c.width = Math.round(img.width * k), h = c.height = Math.round(img.height * k)
 const x = c.getContext('2d')!
 x.drawImage(img, 0, 0, w, h)
 if (cut) {
  const d = x.getImageData(0, 0, w, h), a = d.data, seen = new Uint8Array(w * h), todo: number[] = []
  for (let i = 0; i < w; i++) todo.push(i, i + w * (h - 1))
  for (let j = 0; j < h; j++) todo.push(j * w, j * w + w - 1)
  while (todo.length) {
   const p = todo.pop()!, o = p * 4
   if (seen[p]) continue
   seen[p] = 1
   if (a[o + 3] > 0 && Math.min(a[o], a[o + 1], a[o + 2]) < 255 - tol) continue
   a[o + 3] = 0
   if (p % w > 0) todo.push(p - 1)
   if (p % w < w - 1) todo.push(p + 1)
   if (p >= w) todo.push(p - w)
   if (p < w * (h - 1)) todo.push(p + w)
  }
  x.putImageData(d, 0, 0)
 }
 return c.toDataURL('image/webp', 0.9)
}
