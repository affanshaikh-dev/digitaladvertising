'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react'
import { ImageUpload } from '@/components/ui/ImageUpload'

export default function BlogsAdmin() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [author, setAuthor] = useState('')
  const [coverImage, setCoverImage] = useState('')

  const supabase = createClient()

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data: rows } = await supabase.from('blogs').select('*').order('published_date', { ascending: false })
    if (rows) setData(rows)
    setLoading(false)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentId) {
      await supabase.from('blogs').update({ title, content, author, cover_image: coverImage }).eq('id', currentId)
    } else {
      await supabase.from('blogs').insert([{ title, content, author, cover_image: coverImage }])
    }
    closeModal()
    fetchData()
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this blog post?')) {
      await supabase.from('blogs').delete().eq('id', id)
      fetchData()
    }
  }

  const openModal = (item?: any) => {
    if (item) {
      setCurrentId(item.id)
      setTitle(item.title)
      setContent(item.content)
      setAuthor(item.author || '')
      setCoverImage(item.cover_image || '')
    } else {
      setCurrentId(null)
      setTitle('')
      setContent('')
      setAuthor('')
      setCoverImage('')
    }
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setTimeout(() => {
      setCurrentId(null)
      setTitle('')
      setContent('')
      setAuthor('')
      setCoverImage('')
    }, 200)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blogs</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your news and articles</p>
        </div>
        <button onClick={() => openModal()} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-md text-white bg-brand-blue hover:bg-[#008bc7] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue">
          <Plus className="-ml-1 mr-2 h-5 w-5" /> Add Blog Post
        </button>
      </div>

      <div className="bg-white shadow-sm overflow-hidden sm:rounded-xl border border-gray-100">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title & Date</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Author</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="text-sm font-semibold text-gray-900">{item.title}</div>
                  <div className="text-xs text-gray-500 mt-1">{new Date(item.published_date).toLocaleDateString()}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{item.author || 'Admin'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                  <button onClick={() => openModal(item)} className="text-brand-blue hover:text-[#008bc7] transition-colors bg-blue-50 p-2 rounded-lg hover:bg-blue-100"><Pencil className="h-4 w-4" /></button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700 transition-colors bg-red-50 p-2 rounded-lg hover:bg-red-100"><Trash2 className="h-4 w-4" /></button>
                </td>
              </tr>
            ))}
            {data.length === 0 && !loading && <tr><td colSpan={3} className="px-6 py-12 text-center text-sm text-gray-500">No blog posts found.</td></tr>}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50 shrink-0">
              <h3 className="text-xl font-bold text-gray-900">{currentId ? 'Edit Post' : 'Add New Post'}</h3>
              <button type="button" onClick={closeModal} className="text-gray-400 hover:text-gray-600 transition-colors bg-white hover:bg-gray-100 p-2 rounded-full shadow-sm"><X className="h-5 w-5" /></button>
            </div>
            <div className="overflow-y-auto p-6 flex-1">
              <form id="blog-form" onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
                  <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Author Name</label>
                    <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm" placeholder="e.g. John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Cover Image</label>
                    <ImageUpload value={coverImage} onChange={setCoverImage} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Content (HTML/Markdown)</label>
                  <textarea required value={content} onChange={(e) => setContent(e.target.value)} rows={12} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-brand-blue focus:border-transparent transition-all sm:text-sm font-mono text-sm" placeholder="<p>Write your blog content here...</p>" />
                </div>
              </form>
            </div>
            <div className="flex justify-end p-6 border-t border-gray-100 bg-gray-50/50 shrink-0 space-x-3">
              <button type="button" onClick={closeModal} className="px-5 py-2.5 border border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">Cancel</button>
              <button type="submit" form="blog-form" className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-brand-blue hover:bg-[#008bc7] transition-colors">
                <Save className="-ml-1 mr-2 h-4 w-4" /> Save Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
