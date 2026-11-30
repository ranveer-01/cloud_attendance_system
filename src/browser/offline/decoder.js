export async function startDecoder(video, onDecode) {
  if (!globalThis.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera scanning is unavailable in this browser. Enter the session code below.')
  }
  const formats = await BarcodeDetector.getSupportedFormats()
  if (!formats.includes('qr_code')) {
    throw new Error('This browser cannot read QR codes. Enter the session code below.')
  }
  const detector = new BarcodeDetector({ formats: ['qr_code'] })
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: false, video: { facingMode: { ideal: 'environment' } },
  })
  video.srcObject = stream
  let running = true
  let timer

  function stop() {
    running = false
    clearTimeout(timer)
    stream.getTracks().forEach(track => track.stop())
    video.srcObject = null
  }

  async function scan() {
    if (!running) return
    const [result] = await detector.detect(video).catch(() => [])
    if (!running) return
    if (result) onDecode(result.rawValue)
    else timer = setTimeout(scan, 125)
  }

  try {
    await video.play()
    timer = setTimeout(scan, 125)
    return stop
  } catch (error) {
    stop()
    throw error
  }
}
