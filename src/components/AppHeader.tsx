'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { BookOpen, LayoutTemplate } from 'lucide-react'
import { BrandMark } from '@/components/BrandMark'

const APP_TITLE = 'e-Library Syllabi Management System for BGFC'

type AppHeaderProps = {
  subtitle?: string
  /** Larger home-style header; default is compact (editor / manual). */
  variant?: 'hero' | 'compact'
  children?: React.ReactNode
}

function NavLink({
  href,
  label,
  icon,
  active,
}: {
  href: '/' | '/manual'
  label: string
  icon: React.ReactNode
  active: boolean
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm transition-colors ${
        active
          ? 'border-primary-foreground/50 bg-primary-foreground/15'
          : 'border-primary-foreground/30 hover:bg-primary-foreground/10'
      }`}
    >
      {icon}
      {label}
    </Link>
  )
}

export function AppHeader({
  subtitle,
  variant = 'compact',
  children,
}: AppHeaderProps) {
  const pathname = usePathname()
  const isTemplates = pathname === '/'
  const isManual = pathname === '/manual' || pathname.startsWith('/manual/')

  const nav = (
    <nav className="flex shrink-0 flex-wrap items-center gap-2">
      <NavLink
        href="/"
        label="Templates"
        icon={<LayoutTemplate className="h-4 w-4" />}
        active={isTemplates}
      />
      <NavLink
        href="/manual"
        label="User Manual"
        icon={<BookOpen className="h-4 w-4" />}
        active={isManual}
      />
    </nav>
  )

  if (variant === 'hero') {
    return (
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <BrandMark className="mt-0.5 h-12 w-12" variant="full" />
              <div className="min-w-0">
                <h1 className="text-3xl font-bold tracking-tight">
                  {APP_TITLE}
                </h1>
                {subtitle && (
                  <p className="mt-2 max-w-2xl text-sm opacity-90">{subtitle}</p>
                )}
              </div>
            </div>
            {nav}
          </div>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="flex flex-wrap items-start justify-between gap-4 px-6 py-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <BrandMark className="mt-0.5 h-10 w-10" variant="full" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold">{APP_TITLE}</h1>
            {subtitle && <p className="text-sm opacity-90">{subtitle}</p>}
          </div>
        </div>
        {nav}
      </div>
      {children}
    </div>
  )
}
