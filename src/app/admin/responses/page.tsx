'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Trash2 } from 'lucide-react'

export default function ResponsesAdmin() {
  const [data, setData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const supabase = createClient()

  useEffect(() => { fetchData() }, [])

  const fetchData = async () => {
    setLoading(true)
    const { data: rows } = await supabase.from('responses').select('*').order('created_at', { ascending: false })
    if (rows) setData(rows)
    setLoading(false)
  }

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this response?')) {
      await supabase.from('responses').delete().eq('id', id)
      fetchData()
    }
  }

  const handleStatusChange = async (id: string, newStatus: string) => {
    await supabase.from('responses').update({ status: newStatus }).eq('id', id)
    fetchData()
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Contact Responses</h1>
      </div>

      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contact Details</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Message</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-right"></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((item) => (
              <tr key={item.id} className={item.status === 'new' ? 'bg-blue-50/50' : ''}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{item.name}</div>
                  <div className="text-sm text-gray-500">{item.email}</div>
                  <div className="text-xs text-gray-400 mt-1">{new Date(item.created_at).toLocaleString()}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 max-w-md">
                  {item.message}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <select 
                    value={item.status || 'new'} 
                    onChange={(e) => handleStatusChange(item.id, e.target.value)}
                    className={`text-xs rounded-full px-2 py-1 font-medium ${
                      item.status === 'new' ? 'bg-blue-100 text-blue-800 border-none' :
                      item.status === 'read' ? 'bg-green-100 text-green-800 border-none' :
                      'bg-gray-100 text-gray-800 border-none'
                    }`}
                  >
                    <option value="new">New</option>
                    <option value="read">Read</option>
                    <option value="archived">Archived</option>
                  </select>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:text-red-900"><Trash2 className="h-5 w-5" /></button>
                </td>
              </tr>
            ))}
            {data.length === 0 && !loading && <tr><td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">No responses yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
