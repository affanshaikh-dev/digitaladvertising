'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function updateAboutUs(formData: FormData) {
  const supabase = await createClient()

  const data = {
    header_label: formData.get('header_label') as string,
    header_title: formData.get('header_title') as string,
    header_description: formData.get('header_description') as string,
    main_image_url: formData.get('main_image_url') as string,
    mission_title: formData.get('mission_title') as string,
    mission_p1: formData.get('mission_p1') as string,
    mission_p2: formData.get('mission_p2') as string,
    approach_title: formData.get('approach_title') as string,
    approach_step1_title: formData.get('approach_step1_title') as string,
    approach_step1_desc: formData.get('approach_step1_desc') as string,
    approach_step2_title: formData.get('approach_step2_title') as string,
    approach_step2_desc: formData.get('approach_step2_desc') as string,
    approach_step3_title: formData.get('approach_step3_title') as string,
    approach_step3_desc: formData.get('approach_step3_desc') as string,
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
