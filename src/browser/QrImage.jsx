import { QRCodeCanvas } from 'qrcode.react'

export default function QrImage({ value, size = 208 }) {
  return <QRCodeCanvas value={value} size={size} bgColor="#ffffff" fgColor="#172b4d" marginSize={4}
    level="M" role="img" aria-label="Attendance QR code" />
}
