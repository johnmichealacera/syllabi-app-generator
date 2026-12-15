'use client'

import React from 'react'
import {
  PROPRIETARY_NOTICE_BODY,
  PROPRIETARY_NOTICE_TITLE,
} from '@/lib/proprietary-notice'

/** Page footer for print / PDF (rendered via repeating table tfoot). */
export function ProprietaryFooter() {
  return (
    <div
      className="print-page-footer"
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      <p className="font-bold tracking-wide">{PROPRIETARY_NOTICE_TITLE}</p>
      <p>{PROPRIETARY_NOTICE_BODY}</p>
    </div>
  )
}
