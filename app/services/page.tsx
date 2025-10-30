'use client'

import React from 'react'

export default function ServicesPage() {
  const services = [
    { name: 'طباعة الصور', desc: 'مقاسات مختلفة وجودة فائقة', price: 'من 10 EGP للصورة' },
    { name: 'تصميم الألبومات', desc: 'ألبومات فخمة وتصميم أنيق', price: 'من 350 EGP' },
    { name: 'بورتريهات خشب', desc: 'نقش وطباعة على الخشب الفاخر', price: 'من 250 EGP' },
    { name: 'الطباعة على المجات', desc: 'صورك أو لوجو شركتك على الماج', price: 'من 160 EGP' },
    { name: 'نقش بالليزر', desc: 'نقوش دقيقة على الخشب والمعادن', price: 'من 175 EGP' },
    { name: 'جلسات تصوير', desc: 'تصوير احترافي داخل وخارج الاستوديو', price: 'من 800 EGP للجلسة' },
  ]

  return (
    <main className="min-h-screen bg-black text-white p-8 text-right">
      <h1 className="text-4xl font-bold text-yellow-400 mb-8">خدمات كوداك ستوديو</h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {services.map((s, i) => (
          <div key={i} className="card border border-yellow-700 hover:border-yellow-400 transition">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">{s.name}</h2>
            <p className="text-gray-400 mb-3">{s.desc}</p>
            <p className="text-yellow-400 font-bold">{s.price}</p>
          </div>
        ))}
      </div>
    </main>
  )
}
