import React from 'react'

type BrandMarkProps = {
  className?: string
  /** full = color SVG; mono = currentColor for dark headers */
  variant?: 'full' | 'mono'
  title?: string
}

/** Shared e-Library mark — reuse across syllabi and future tools. */
export function BrandMark({
  className = 'h-9 w-9',
  variant = 'full',
  title = 'BGFC e-Library',
}: BrandMarkProps) {
  const src =
    variant === 'mono'
      ? '/brand/elibrary-mark-mono.svg'
      : '/brand/elibrary-mark.svg'

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={title}
      title={title}
      className={`shrink-0 ${className}`.trim()}
      width={64}
      height={64}
      decoding="async"
    />
  )
}
