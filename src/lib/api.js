export async function api(method, path, body) {
  let res
  const raw = body instanceof Blob
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: raw || !body ? {} : { 'Content-Type': 'application/json' },
      body: raw ? body : body && JSON.stringify(body),
    })
  } catch {
    throw new Error('No connection. Check your internet and try again.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || 'Something went wrong. Try again.')
    err.status = res.status
    throw err
  }
  return data
}

// Phone photos are often 5 to 10 MB. Shrink them here so the site stays fast and free.
export async function uploadImage(file) {
  let bitmap
  try {
    bitmap = await createImageBitmap(file)
  } catch {
    throw new Error(`${file.name} could not be opened. Use a JPG, PNG or WebP image.`)
  }
  const scale = Math.min(1, 1800 / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise((done) => canvas.toBlob(done, 'image/webp', 0.86))
  const { key } = await api('POST', '/admin/images', blob)
  return { key, width: canvas.width, height: canvas.height, alt: '' }
}
