import './globals.css'
import React from 'react'
import Header from '../components/Header'  // ← updated import path

export const metadata = {
  title: 'Kodac Studio',
  description: 'Luxury Photography & Printing Services',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-black text-white">
        <Header />
        {children}
      </body>
    </html>
  )
}
