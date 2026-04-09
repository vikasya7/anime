'use client'

import { useCallback, useEffect, useState } from 'react'
import { createClient } from '@/lib/superbase/client'
import { User } from '@supabase/supabase-js'
import Avatar from './avatar'

export default function AccountForm({ user }: { user: User }) {
  const supabase = createClient()

  const [loading, setLoading] = useState(true)
  const [fullname, setFullname] = useState<string | null>(null)
  const [username, setUsername] = useState<string | null>(null)
  const [website, setWebsite] = useState<string | null>(null)
  const [avatar_url, setAvatarUrl] = useState<string | null>(null)

  // 🔥 Fetch profile
  const getProfile = useCallback(async () => {
    try {
      setLoading(true)

      const { data, error } = await supabase
        .from('profiles')
        .select(`full_name, username, website, avatar_url`)
        .eq('id', user.id)
        .single()

      if (error) throw error

      if (data) {
        setFullname(data.full_name)
        setUsername(data.username)
        setWebsite(data.website)
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      console.log('Error loading profile:', error)
    } finally {
      setLoading(false)
    }
  }, [user.id, supabase])

  useEffect(() => {
    getProfile()
  }, [getProfile])

  // 🔥 Update profile
  async function updateProfile() {
    try {
      setLoading(true)

      const { error } = await supabase.from('profiles').upsert({
        id: user.id,
        full_name: fullname,
        username,
        website,
        avatar_url,
        updated_at: new Date().toISOString(),
      })

      if (error) throw error

      alert('Profile updated!')
    } catch (error) {
      console.log('Error updating profile:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex justify-center items-center p-6">

      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 space-y-8">

        {/* ================= PROFILE SECTION ================= */}

        <h1 className="text-2xl font-bold text-white text-center">
          Your Profile 👤
        </h1>

        {/* Avatar */}
        <div className="flex justify-center">
          <Avatar
            uid={user.id}
            url={avatar_url}
            size={120}
            onUpload={(url) => setAvatarUrl(url)}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="text-gray-300 text-sm mb-1">Email</label>
          <input
            value={user.email ?? ''}
            disabled
            className="p-3 rounded-lg bg-gray-800 text-gray-400 border border-gray-700"
          />
        </div>

        {/* Full Name */}
        <div className="flex flex-col">
          <label className="text-gray-300 text-sm mb-1">Full Name</label>
          <input
            value={fullname || ''}
            onChange={(e) => setFullname(e.target.value)}
            className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        {/* Username */}
        <div className="flex flex-col">
          <label className="text-gray-300 text-sm mb-1">Username</label>
          <input
            value={username || ''}
            onChange={(e) => setUsername(e.target.value)}
            className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        

        {/* Buttons */}
        <div className="flex flex-col gap-3 pt-4">
          <button
            onClick={updateProfile}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-700 transition text-white font-semibold shadow-lg"
          >
            {loading ? 'Updating...' : 'Update Profile'}
          </button>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 transition text-white font-semibold"
            >
              Sign Out
            </button>
          </form>
        </div>

        {/* ================= DASHBOARD SECTION ================= */}

        <div className="pt-10 space-y-8">

          {/* Favorites */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">
              ❤️ Your Favorites
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition cursor-pointer"
                >
                  <div className="h-40 bg-gray-700 flex items-center justify-center text-gray-400">
                    Anime {item}
                  </div>
                  <p className="p-2 text-sm text-white">Anime Title</p>
                </div>
              ))}
            </div>
          </div>

          {/* Continue Watching */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">
              🕒 Continue Watching
            </h2>

            <div className="space-y-4">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="bg-gray-800 rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-24 h-16 bg-gray-700 rounded" />

                  <div className="flex-1">
                    <p className="text-white text-sm">Anime Episode {item}</p>

                    <div className="w-full h-2 bg-gray-700 rounded mt-2">
                      <div className="h-2 bg-purple-500 rounded w-1/2" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}