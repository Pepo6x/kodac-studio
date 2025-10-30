'use client'

import React from 'react'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white p-8">
      <section className="max-w-5xl mx-auto text-right">
        <h1 className="text-5xl font-bold mb-4 text-yellow-400">استوديو كوداك</h1>
        <p className="text-lg mb-8 text-gray-300">
          مرحباً بك في كوداك — حيث نلتقط لحظاتك بأناقة وفخامة.
        </p>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">طباعة الصور</h2>
            <p className="text-gray-400">مقاسات مختلفة بجودة عالية وأسعار تنافسية.</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">تصميم الألبومات</h2>
            <p className="text-gray-400">تصاميم فاخرة تناسب جميع المناسبات.</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">تصوير الجلسات</h2>
            <p className="text-gray-400">جلسات تصوير احترافية بأحدث التقنيات.</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">نقش بالليزر</h2>
            <p className="text-gray-400">نقوش دقيقة على الخشب والمعدن والهدايا.</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">الطباعة على المجات</h2>
            <p className="text-gray-400">اطبع صورك أو لوجو شركتك على المجات بألوان زاهية.</p>
          </div>

          <div className="card">
            <h2 className="text-2xl font-semibold text-yellow-300 mb-2">بورتريهات خشب</h2>
            <p className="text-gray-400">تصميمات خشبية فنية بأبعاد مختلفة لتزيين منزلك.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
