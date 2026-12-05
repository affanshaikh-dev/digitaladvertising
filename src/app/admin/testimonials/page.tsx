'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react'
import { ImageUpload } from '@/components/ui/ImageUpload'

export default function TestimonialsAdmin() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  
  const [clientName, setClientName] = useState('')
  const [feedback, setFeedback] = useState('')
  const [rating, setRating] = useState('5')
  const [imageUrl, setImageUrl] = useState('')

  const supabase = createClient()

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data: rows } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false })
    if (rows) setData(rows)
    setLoading(false)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentId) {
      await supabase.from('testimonials').update({ client_name: clientName, feedback, rating: parseInt(rating), image_url: imageUrl }).eq('id', currentId)
    } else {
      await supabase.from('testimonials').insert([{ client_name: clientName, feedback, rating: parseInt(rating), image_url: imageUrl }])
    }
    closeModal()
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this testimonial?')) {
      await supabase.from('testimonials').delete().eq('id', id)
      fetchData()
    }
  }

  const openModal = (item?: any) => {
    if (item) {
      setCurrentId(item.id)
      setClientName(item.client_name)
      setFeedback(item.feedback)
      setRating(item.rating?.toString() || '5')
      setImageUrl(item.image_url || '')
    } else {
      setCurrentId(null)
      setClientName('')
      setFeedback('')
      setRating('5')
      setImageUrl('')
    }
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => {
      setCurrentId(null)
      setClientName('')
      setFeedback('')
      setRating('5')
      setImageUrl('')
    }, 200)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Testimonials</h1>
          <p className="text-sm text-gray-500 mt-1">Manage what your clients say about you</p>
        </div>
        <button onClick={() => openModal()} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-md text-white bg-brand-blue hover:bg-[#008bc7] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
          <Plus className="-ml-1 mr-2 h-5 w-5" /> Add Testimonial
        </button>
      </div>

      <div className="bg-white shadow-sm overflow-hidden sm:rounded-xl border border-gray-100">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Client</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Feedback & Rating</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    {item.image_url ? 
                      <img src={item.image_url} alt="" className="h-10 w-10 rounded-full object-cover shadow-sm border border-gray-100 mr-3" /> : 
                      <div className="h-10 w-10 bg-brand-light text-brand-blue rounded-full flex items-center justify-center font-bold mr-3">{item.client_name.charAt(0)}</div>
                    }
                    <div className="text-sm font-semibold text-gray-900">{item.client_name}</div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  <div className="flex text-yellow-400 mb-1 text-xs">
                    {'★'.repeat(item.rating)}{'☆'.repeat(5-item.rating)}
                  </div>
                  <div className="truncate max-w-sm">{item.feedback}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                  <button onClick={() => openModal(item)} className="text-brand-blue hover:text-[#008bc7] transition-colors bg-blue-50 p-2 rounded-lg hover:bg-blue-100"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 transition-colors bg-red-50 p-2 rounded-lg hover:bg-red-100"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
            {data.length === 0 && !loading && <tr><td colSpan={3} className="px-6 py-12 text-center text-sm text-gray-500">No testimonials found.</td></tr>}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">{currentId ? 'Edit Testimonial' : 'Add New Testimonial'}</h3>
              <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors bg-white hover:bg-gray-100 p-2 rounded-full shadow-sm"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Client Name</label>
                  <input required type="text" value={clientName} onChange={(e) => setClientName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Rating</label>
                  <select value={rating} onChange={(e) => setRating(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm text-yellow-500 font-bold">
                    <option value="1">★☆☆☆☆ (1)</option>
                    <option value="2">★★☆☆☆ (2)</option>
                    <option value="3">★★★☆☆ (3)</option>
                    <option value="4">★★★★☆ (4)</option>
                    <option value="5">★★★★★ (5)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Feedback</label>
                <textarea required value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={3} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Client Image (Optional)</label>
                <ImageUpload value={imageUrl} onChange={setImageUrl} />
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-100 space-x-3">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">Cancel</button>
                <button type="submit" className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-brand-blue hover:bg-[#008bc7] transition-colors">
                  <Save className="-ml-1 mr-2 h-4 w-4" /> Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
