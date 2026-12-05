import { createClient } from '@/lib/supabase/server'
import {
  Wrench,
  Building2,
  Settings,
  Briefcase,
  MessageSquareQuote,
  ImageIcon,
  FileText,
  MessageCircle,
} from 'lucide-react'
import Link from 'next/link'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // We could fetch actual counts here if tables were ready.
  // For now, we display static 0s to avoid breaking if tables don't exist yet.
  const stats = [
    { name: 'Services', value: '0', icon: Wrench, href: '/admin/services', color: 'bg-blue-500' },
    { name: 'Industries', value: '0', icon: Building2, href: '/admin/industries', color: 'bg-indigo-500' },
    { name: 'Machines', value: '0', icon: Settings, href: '/admin/machines', color: 'bg-purple-500' },
    { name: 'Projects', value: '0', icon: Briefcase, href: '/admin/projects', color: 'bg-pink-500' },
    { name: 'Testimonials', value: '0', icon: MessageSquareQuote, href: '/admin/testimonials', color: 'bg-orange-500' },
    { name: 'Client Images', value: '0', icon: ImageIcon, href: '/admin/client-images', color: 'bg-green-500' },
    { name: 'Blogs', value: '0', icon: FileText, href: '/admin/blogs', color: 'bg-teal-500' },
    { name: 'Responses', value: '0', icon: MessageCircle, href: '/admin/responses', color: 'bg-red-500' },
  ]

  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <div className="space-y-6">
      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome to Admin Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">
          Logged in as: <span className="font-medium text-gray-900">{user?.email || 'Admin'}</span>
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon
          return (
            <Link
              key={item.name}
              href={item.href}
              className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-5">
                <div className="flex items-center">
                  <div className={`flex-shrink-0 p-3 rounded-md ${item.color}`}>
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">{item.name}</dt>
                      <dd>
                        <div className="text-lg font-medium text-gray-900">{item.value}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-5 py-3 border-t border-gray-100">
                <div className="text-sm">
                  <span className="font-medium text-blue-600 hover:text-blue-500">
                    Manage {item.name} &rarr;
                  </span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
