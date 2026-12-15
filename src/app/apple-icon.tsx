import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

/** Apple touch icon — same e-Library mark as the SVG favicon. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(145deg, #0B3A4A 0%, #0F5C4C 100%)',
          borderRadius: 40,
        }}
      >
        <div
          style={{
            display: 'flex',
            width: 132,
            height: 132,
            borderRadius: 28,
            background: 'rgba(6,40,50,0.35)',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
          }}
        >
          {/* Left page */}
          <div
            style={{
              position: 'absolute',
              left: 22,
              top: 28,
              width: 44,
              height: 78,
              background: '#F8FAFC',
              borderRadius: '4px 0 0 4px',
              transform: 'skewY(-4deg)',
            }}
          />
          {/* Right page */}
          <div
            style={{
              position: 'absolute',
              right: 22,
              top: 28,
              width: 44,
              height: 78,
              background: '#E2E8F0',
              borderRadius: '0 4px 4px 0',
              transform: 'skewY(4deg)',
            }}
          />
          {/* Spine */}
          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 26,
              width: 4,
              height: 82,
              background: '#0F766E',
              borderRadius: 2,
            }}
          />
          {/* e badge */}
          <div
            style={{
              position: 'absolute',
              right: 10,
              bottom: 10,
              width: 36,
              height: 36,
              borderRadius: 18,
              background: 'linear-gradient(145deg, #2DD4BF, #34D399)',
              color: '#042F2E',
              fontSize: 22,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'Arial, sans-serif',
            }}
          >
            e
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
