import { createClient } from '@/lib/supabase/server'
import { AboutUsForm } from './AboutUsForm'

export default async function AboutUsAdmin() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('about_us')
    .select('*')
    .eq('id', 1)
    .single()

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">About Us Management</h1>
      </div>

      {error && error.code !== 'PGRST116' ? (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <p className="text-sm text-yellow-700">
            Cannot load About Us content. Ensure you have run the latest `supabase-about-us-update.sql` script.
            <br />
            Error: {error.message}
          </p>
        </div>
      ) : null}

      <AboutUsForm data={data || {}} />
    </div>
  )
}

