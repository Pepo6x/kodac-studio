'use client'

import React, { useState } from 'react'

type Service = {
  name: string
  price: number
}

const services: Service[] = [
  { name: 'طباعة 10x15', price: 30 },
  { name: 'طباعة 13x18', price: 50 },
  { name: 'طباعة 15x21', price: 50 },
  { name: 'طباعة 20x25', price: 75 },
  { name: 'طباعة 20x30', price: 75 },
  { name: 'طباعة 30x40', price: 150 },
  { name: 'بورواز 40x50', price: 210 },
  { name: 'بورواز 50x70', price: 260 },
  { name: 'مج أبيض', price: 160 },
  { name: 'مج سحري', price: 200 },
  { name: 'مرايا', price: 275 },
  { name: 'سوفت الصورة', price: 35 },
  { name: 'تركيب بدلة (مدني / ملكي)', price: 50 },
]

export default function BillingPage() {
  const [customerName, setCustomerName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [selectedService, setSelectedService] = useState('')
  const [orderItems, setOrderItems] = useState<{ name: string; price: number }[]>([])
  const [total, setTotal] = useState(0)
  const [notes, setNotes] = useState('')

  const handleAddService = () => {
    const service = services.find(s => s.name === selectedService)
    if (service) {
      const updated = [...orderItems, service]
      setOrderItems(updated)
      setTotal(updated.reduce((sum, item) => sum + item.price, 0))
      setSelectedService('')
    }
  }

  const handleRemove = (index: number) => {
    const updated = orderItems.filter((_, i) => i !== index)
    setOrderItems(updated)
    setTotal(updated.reduce((sum, item) => sum + item.price, 0))
  }

  const handleSendWhatsApp = () => {
    const adminPhone = '201022496913' // 🔹 Replace with YOUR WhatsApp number (without +)
    const message =
      `فاتورة كوداك ستوديو 🧾\n\n` +
      `👤 الاسم: ${customerName}\n` +
      `📞 رقم الهاتف: ${phoneNumber}\n\n` +
      `🛍️ الخدمات:\n${orderItems.map(i => `• ${i.name} - ${i.price} جنيه`).join('\n')}\n\n` +
      `💰 الإجمالي: ${total} جنيه\n\n` +
      (notes ? `📝 ملاحظات: ${notes}\n\n` : '') +
      `تم الإرسال من نظام الفواتير الخاص بك ✅`

    const whatsappUrl = `https://wa.me/${adminPhone}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  return (
    <main dir="rtl" className="min-h-screen bg-black text-white p-8">
      <div className="max-w-3xl mx-auto bg-neutral-900 p-6 rounded-2xl shadow-lg border border-yellow-700">
        <h1 className="text-3xl text-center text-yellow-400 font-bold mb-8">فاتورة كوداك ستوديو</h1>

        {/* Customer info */}
        <div className="space-y-4 mb-8">
          <div>
            <label className="block mb-1 text-yellow-300">الاسم</label>
            <input
              type="text"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
              className="w-full p-2 rounded bg-neutral-800 border border-yellow-700 focus:outline-none focus:border-yellow-400"
              placeholder="اكتب اسم العميل"
            />
          </div>
          <div>
            <label className="block mb-1 text-yellow-300">رقم الهاتف</label>
            <input
              type="tel"
              value={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
              className="w-full p-2 rounded bg-neutral-800 border border-yellow-700 focus:outline-none focus:border-yellow-400"
              placeholder="0123xxxxxxx"
            />
          </div>
        </div>

        {/* Add Service */}
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-8">
          <div className="flex-1">
            <label className="block mb-1 text-yellow-300">اختر الخدمة</label>
            <select
              value={selectedService}
              onChange={e => setSelectedService(e.target.value)}
              className="w-full p-2 rounded bg-neutral-800 border border-yellow-700 focus:outline-none focus:border-yellow-400"
            >
              <option value="">-- اختر خدمة --</option>
              {services.map((s, i) => (
                <option key={i} value={s.name}>
                  {s.name} — {s.price} جنيه
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleAddService}
            disabled={!selectedService}
            className="bg-yellow-500 text-black font-semibold px-6 py-2 rounded-lg hover:bg-yellow-400 disabled:opacity-50"
          >
            إضافة
          </button>
        </div>

        {/* Order List */}
        {orderItems.length > 0 && (
          <div className="mb-8">
            <table className="w-full border border-yellow-700 rounded-xl text-center">
              <thead className="bg-neutral-800 text-yellow-400">
                <tr>
                  <th className="p-2">الخدمة</th>
                  <th className="p-2">السعر</th>
                  <th className="p-2">حذف</th>
                </tr>
              </thead>
              <tbody>
                {orderItems.map((item, i) => (
                  <tr key={i} className="border-t border-yellow-700 hover:bg-neutral-800">
                    <td className="p-2">{item.name}</td>
                    <td className="p-2">{item.price}</td>
                    <td className="p-2">
                      <button
                        onClick={() => handleRemove(i)}
                        className="text-red-400 hover:text-red-300"
                      >
                        ✖
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Notes */}
        <div className="mb-8">
          <label className="block mb-1 text-yellow-300">ملاحظات</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            className="w-full h-24 p-2 rounded bg-neutral-800 border border-yellow-700 focus:outline-none focus:border-yellow-400"
            placeholder="اكتب ملاحظات إضافية للطلب (اختياري)"
          />
        </div>

        {/* Total */}
        <div className="text-2xl font-semibold text-yellow-400 text-center mb-8">
          الإجمالي: {total} جنيه
        </div>

        {/* Save & WhatsApp */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleSendWhatsApp}
            disabled={!customerName || !phoneNumber || orderItems.length === 0}
            className="flex-1 bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-400 transition disabled:opacity-50"
          >
            طلب 💬
          </button>
        </div>
      </div>
    </main>
  )
}
