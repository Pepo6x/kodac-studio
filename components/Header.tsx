'use client'

import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

export default function Header() {
  return (
    <header className="flex justify-between items-center p-4 bg-black text-yellow-400 border-b border-yellow-700">
      <div className="flex items-center gap-3">
        <Image
          src="/kodac-logo.png"
          alt="Kodac Studio Logo"
          width={48}
          height={48}
          className="rounded-full"
        />
        <h1 className="text-2xl font-bold">Kodac Studio</h1>
      </div>

      <nav className="flex gap-6 text-lg font-medium">
        <Link href="/">الرئيسية</Link>
        <Link href="/services">الخدمات</Link>
<Link href="/billing" className="hover:text-yellow-400 transition">الطلبات</Link>

        <Link href="/contact">اتصل بنا</Link>
      </nav>
    </header>
  )
}
