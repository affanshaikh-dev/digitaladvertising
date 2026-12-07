'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

function isSafeImageUrl(value: string): boolean {
  if (!value) return true
  if (value.startsWith('/')) return !value.startsWith('//')
  try {
    const parsed = new URL(value)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:'
  } catch {
    return false
  }
}

export async function updateAboutUs(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser()

  if (authError || !user) {
    return { success: false, error: 'Unauthorized' }
  }

  const mainImageUrl = String(formData.get('main_image_url') ?? '').trim()
  if (!isSafeImageUrl(mainImageUrl)) {
    return { success: false, error: 'Invalid image URL' }
  }

  const getField = (key: string) => String(formData.get(key) ?? '').trim()

  const data = {
    header_label: getField('header_label'),
    header_title: getField('header_title'),
    header_description: getField('header_description'),
    main_image_url: mainImageUrl,
    mission_title: getField('mission_title'),
    mission_p1: getField('mission_p1'),
    mission_p2: getField('mission_p2'),
    approach_title: getField('approach_title'),
    approach_step1_title: getField('approach_step1_title'),
    approach_step1_desc: getField('approach_step1_desc'),
    approach_step2_title: getField('approach_step2_title'),
    approach_step2_desc: getField('approach_step2_desc'),
    approach_step3_title: getField('approach_step3_title'),
    approach_step3_desc: getField('approach_step3_desc'),
    updated_at: new Date().toISOString(),
  }

  const { error } = await supabase
    .from('about_us')
    .update(data)
    .eq('id', 1)

  if (error) {
    return { success: false, error: error.message }
  }

  // Revalidate the frontend about page so it updates instantly
  revalidatePath('/about')
  revalidatePath('/admin/about-us')

  return { success: true }
}
