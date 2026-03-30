import sharp from 'sharp'

const input = 'public/logo.png'

const sizes = [42, 72, 84, 144]

for (const size of sizes) {
  const pipeline = sharp(input)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
      withoutEnlargement: true,
    })

  await pipeline.clone().webp({ quality: 82 }).toFile(`public/logo-${size}.webp`)
  await pipeline.clone().avif({ quality: 60 }).toFile(`public/logo-${size}.avif`)
}

console.log('Generated logo variants:', sizes.join(', '))
