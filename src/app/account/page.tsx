import AccountForm from './account-form'
import { createClient } from '@/lib/superbase/server'
import { redirect } from 'next/navigation'

export default async function Account() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()

  // 🔐 Protect route
  if (!user) {
    redirect('/login')
  }

  return <AccountForm user={user} />
}