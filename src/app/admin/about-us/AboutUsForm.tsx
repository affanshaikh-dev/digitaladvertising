'use client'

import { useState } from 'react'
import { Save } from 'lucide-react'
import { updateAboutUs } from './actions'
import { ImageUpload } from '@/components/ui/ImageUpload'

export function AboutUsForm({ data }: { data: any }) {
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)
  const [mainImageUrl, setMainImageUrl] = useState(data?.main_image_url || '')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    const formData = new FormData(e.currentTarget)
    const result = await updateAboutUs(formData)

    if (result.success) {
      setMessage({ type: 'success', text: 'About Us page updated successfully! The live website has been updated.' })
    } else {
      setMessage({ type: 'error', text: result.error || 'Something went wrong.' })
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {message && (
        <div className={`p-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {message.text}
        </div>
      )}

      {/* Header Section */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 border border-gray-100">
        <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-4 mb-4">Header Section</h3>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700">Small Label</label>
            <input type="text" name="header_label" defaultValue={data?.header_label} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Main Title (can include HTML like &lt;br/&gt;)</label>
            <input type="text" name="header_title" defaultValue={data?.header_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="header_description" rows={3} defaultValue={data?.header_description} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Main Image</label>
            <input type="hidden" name="main_image_url" value={mainImageUrl} />
            <ImageUpload value={mainImageUrl} onChange={setMainImageUrl} />
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 border border-gray-100">
        <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-4 mb-4">Our Mission Section</h3>
        <div className="grid grid-cols-1 gap-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Mission Title</label>
            <input type="text" name="mission_title" defaultValue={data?.mission_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Paragraph 1</label>
            <textarea name="mission_p1" rows={3} defaultValue={data?.mission_p1} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Paragraph 2</label>
            <textarea name="mission_p2" rows={3} defaultValue={data?.mission_p2} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
        </div>
      </div>

      {/* Approach Section */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6 border border-gray-100">
        <h3 className="text-lg leading-6 font-medium text-gray-900 border-b pb-4 mb-4">Our Approach Section</h3>
        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Approach Title</label>
            <input type="text" name="approach_title" defaultValue={data?.approach_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
          </div>
          
          {/* Step 1 */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h4 className="font-medium text-gray-900 mb-3">Step 01</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700">Title</label>
                <input type="text" name="approach_step1_title" defaultValue={data?.approach_step1_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">Description</label>
                <textarea name="approach_step1_desc" rows={2} defaultValue={data?.approach_step1_desc} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h4 className="font-medium text-gray-900 mb-3">Step 02</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700">Title</label>
                <input type="text" name="approach_step2_title" defaultValue={data?.approach_step2_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">Description</label>
                <textarea name="approach_step2_desc" rows={2} defaultValue={data?.approach_step2_desc} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-gray-50 p-4 rounded-md">
            <h4 className="font-medium text-gray-900 mb-3">Step 03</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-700">Title</label>
                <input type="text" name="approach_step3_title" defaultValue={data?.approach_step3_title} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700">Description</label>
                <textarea name="approach_step3_desc" rows={2} defaultValue={data?.approach_step3_desc} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm" />
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="flex justify-end pb-10">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
        >
          {loading ? 'Saving...' : (
            <>
              <Save className="-ml-1 mr-2 h-5 w-5" aria-hidden="true" />
              Save Changes
            </>
          )}
        </button>
      </div>
    </form>
  )
}
