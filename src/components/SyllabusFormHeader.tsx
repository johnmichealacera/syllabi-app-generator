'use client'

import React from 'react'
import Image from 'next/image'

/** Static BGFC course syllabus form control header (F-ASA-013). */
export function SyllabusFormHeader({
  className = '',
  pagesLabel = '_ of 9',
}: {
  className?: string
  /** Shown in the Pages value cell (e.g. "_ of 9"). */
  pagesLabel?: string
}) {
  return (
    <table
      className={`w-full border-collapse border border-gray-800 text-[12pt] ${className}`.trim()}
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      <tbody>
        <tr>
          <td
            rowSpan={3}
            className="border border-gray-800 p-2 w-[88px] align-middle text-center"
          >
            <Image
              src="/school-logo.png"
              alt="BGFC logo"
              width={72}
              height={72}
              className="mx-auto object-contain"
            />
          </td>
          <td className="border border-gray-800 px-2 py-1 align-middle text-center">
            <p className="font-bold leading-tight tracking-wide">
              BUCAS GRANDE FOUNDATION COLLEGE
            </p>
          </td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap font-semibold">
            Doc. No.
          </td>
          <td className="border border-gray-800 px-1 py-1 text-center w-4">:</td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap">
            F-ASA-013
          </td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap font-semibold">
            Eff. Date
          </td>
          <td className="border border-gray-800 px-1 py-1 text-center w-4">:</td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap">
            03-26-26
          </td>
        </tr>
        <tr>
          <td className="border border-gray-800 px-2 py-1 font-semibold text-center">
            FORMS
          </td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap font-semibold">
            Rev. No.
          </td>
          <td className="border border-gray-800 px-1 py-1 text-center">:</td>
          <td className="border border-gray-800 px-2 py-1">00</td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap font-semibold">
            Pages
          </td>
          <td className="border border-gray-800 px-1 py-1 text-center">:</td>
          <td className="border border-gray-800 px-2 py-1 whitespace-nowrap">
            {pagesLabel}
          </td>
        </tr>
        <tr>
          <td
            colSpan={7}
            className="border border-gray-800 px-2 py-2 text-center font-bold tracking-wide"
          >
            COURSE SYLLABUS
          </td>
        </tr>
      </tbody>
    </table>
  )
}
