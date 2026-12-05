'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react'
import { ImageUpload } from '@/components/ui/ImageUpload'

export default function ClientImagesAdmin() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  
  const [name, setName] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  const supabase = createClient()

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data: rows } = await supabase.from('client_images').select('*').order('created_at', { ascending: false })
    if (rows) setData(rows)
    setLoading(false)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentId) {
      await supabase.from('client_images').update({ name, image_url: imageUrl }).eq('id', currentId)
    } else {
      await supabase.from('client_images').insert([{ name, image_url: imageUrl }])
    }
    closeModal()
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      await supabase.from('client_images').delete().eq('id', id)
      fetchData()
    }
  }

  const openModal = (item?: any) => {
    if (item) {
      setCurrentId(item.id)
      setName(item.name)
      setImageUrl(item.image_url)
    } else {
      setCurrentId(null)
      setName('')
      setImageUrl('')
    }
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => {
      setCurrentId(null)
      setName('')
      setImageUrl('')
    }, 200)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Client Logos / Gallery</h1>
          <p className="text-sm text-gray-500 mt-1">Manage logos and gallery images</p>
        </div>
        <button onClick={() => openModal()} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-md text-white bg-brand-blue hover:bg-[#008bc7] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
          <Plus className="-ml-1 mr-2 h-5 w-5" /> Add Image
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {data.map((item) => (
          <div key={item.id} className="relative group bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100 aspect-square flex flex-col">
            <div className="flex-1 w-full bg-gray-50 flex items-center justify-center p-4">
              <img src={item.image_url} alt={item.name} className="max-w-full max-h-full object-contain mix-blend-multiply" />
            </div>
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-white font-medium mb-3 truncate text-center">{item.name}</p>
              <div className="flex gap-2 justify-center">
                <button onClick={() => openModal(item)} className="bg-white/20 hover:bg-white text-white hover:text-brand-blue p-2 rounded-lg transition-colors"><Pencil className="w-5 h-5" /></button>
                <button onClick={() => handleDelete(item.id)} className="bg-white/20 hover:bg-white text-white hover:text-red-500 p-2 rounded-lg transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
            </div>
          </div>
        ))}
        {data.length === 0 && !loading && (
          <div className="col-span-full py-20 text-center text-sm text-gray-500 bg-white shadow-sm rounded-xl border border-dashed border-gray-300">
            No images found. Click 'Add Image' to upload one.
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
              <h3 className="text-xl font-bold text-gray-900">{currentId ? 'Edit Image' : 'Add New Image'}</h3>
              <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors bg-white hover:bg-gray-100 p-2 rounded-full shadow-sm"><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Image Name / Alt Text</label>
                <input required type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm" placeholder="e.g. Acme Corp Logo" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Upload File</label>
                <ImageUpload value={imageUrl} onChange={setImageUrl} />
              </div>
              <div className="flex justify-end pt-4 border-t border-gray-100 space-x-3">
                <button type="button" onClick={closeModal} className="px-5 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">Cancel</button>
                <button type="submit" disabled={!imageUrl} className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-brand-blue hover:bg-[#008bc7] transition-colors disabled:opacity-50">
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
