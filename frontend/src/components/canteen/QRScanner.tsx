import { Html5Qrcode } from 'html5-qrcode'
import { Camera, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type QRScannerProps = {
  isOpen: boolean
  onClose: () => void
  onScanSuccess: (pickupCode: string) => void
}

function QRScanner({
  isOpen,
  onClose,
  onScanSuccess,
}: QRScannerProps) {
  const scannerRef = useRef<Html5Qrcode | null>(null)
  const hasScannedRef = useRef(false)

  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) return

    hasScannedRef.current = false
    setError('')

    const scanner = new Html5Qrcode('campusbite-qr-reader')
    scannerRef.current = scanner

    const startScanner = async () => {
      try {
        await scanner.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: {
              width: 250,
              height: 250,
            },
          },
          async (decodedText) => {
            if (hasScannedRef.current) return

            hasScannedRef.current = true

            try {
              await scanner.stop()
            } catch {
              // Scanner may already be stopped.
            }

            onScanSuccess(decodedText.trim())
          },
          () => {
            // Ignore individual scan-frame failures.
          }
        )
      } catch (err) {
        console.error('QR scanner failed:', err)

        setError(
          'Unable to access the camera. Please allow camera permission and try again.'
        )
      }
    }

    const timer = window.setTimeout(() => {
      startScanner()
    }, 100)

    return () => {
  window.clearTimeout(timer)

  const activeScanner = scannerRef.current

  if (activeScanner && activeScanner.isScanning) {
    activeScanner
      .stop()
      .catch(() => {})
  }

  scannerRef.current = null
}
  }, [isOpen, onScanSuccess])

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[2rem] bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-600">
              <Camera size={20} />

              <p className="text-sm font-bold">
                CampusBite Scanner
              </p>
            </div>

            <h2 className="mt-2 text-2xl font-black text-slate-950">
              Scan Pickup QR
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Point the camera at the student's CampusBite QR
              code.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200"
            aria-label="Close QR scanner"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl bg-slate-950 p-2">
          <div
            id="campusbite-qr-reader"
            className="overflow-hidden rounded-xl bg-white"
          />
        </div>

        {error && (
          <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">
            {error}
          </div>
        )}

        <p className="mt-4 text-center text-xs text-slate-400">
          The order will be verified after the QR code is
          scanned.
        </p>
      </div>
    </div>
  )
}

export default QRScanner