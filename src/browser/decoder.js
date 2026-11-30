import QrScanner from 'qr-scanner'

export async function startDecoder(video, onDecode) {
  const scanner = new QrScanner(video, result => onDecode(result.data), {
    preferredCamera: 'environment',
    returnDetailedScanResult: true,
    maxScansPerSecond: 8,
  })
  try {
    await scanner.start()
    return () => scanner.destroy()
  } catch (error) {
    scanner.destroy()
    throw error
  }
}
