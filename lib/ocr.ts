import Tesseract from 'tesseract.js'

export async function processImage(file: File): Promise<string> {
    // Preprocess image in a canvas
    const imageBitmap = await createImageBitmap(file)
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!

    canvas.width = imageBitmap.width
    canvas.height = imageBitmap.height
    ctx.drawImage(imageBitmap, 0, 0)

    // Grayscale & Contrast
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const data = imageData.data

    for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] + data[i + 1] + data[i + 2]) / 3
        // Contrast
        const factor = (259 * (128 + 255)) / (255 * (259 - 128))
        const color = factor * (avg - 128) + 128

        data[i] = color     // r
        data[i + 1] = color // g
        data[i + 2] = color // b
    }

    ctx.putImageData(imageData, 0, 0)

    // OCR
    const result = await Tesseract.recognize(
        canvas,
        'eng',
        {
            logger: m => console.log(m) // Optional logging
        }
    )

    return result.data.text
}
