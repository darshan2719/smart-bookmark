'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import Navbar from '../components/Navbar'
import BookmarkForm from '../components/BookmarkForm'
import BookmarkList from '../components/BookmarkList'
import LoginButton from '../components/LoginButton'

export default function Home() {
  const [user, setUser] = useState(null)
  const [bookmarks, setBookmarks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchBookmarks(session.user.id)
      } else {
        setLoading(false)
      }
    })

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) {
        fetchBookmarks(session.user.id)
      } else {
        setBookmarks([])
        setLoading(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) return

    // Subscribe to real-time changes
    const channel = supabase
      .channel('bookmarks-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'bookmarks',
          filter: `user_id=eq.${user.id}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setBookmarks((prev) => [payload.new, ...prev])
          } else if (payload.eventType === 'DELETE') {
            setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id))
          } else if (payload.eventType === 'UPDATE') {
            setBookmarks((prev) =>
              prev.map((b) => (b.id === payload.new.id ? payload.new : b))
            )
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user])

  const fetchBookmarks = async (userId) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('bookmarks')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setBookmarks(data || [])
    } catch (error) {
      console.error('Error fetching bookmarks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddBookmark = async (url, title) => {
    if (!user) return

    try {
      const { error } = await supabase.from('bookmarks').insert([
        {
          user_id: user.id,
          url,
          title,
        },
      ])

      if (error) throw error
      // Real-time subscription will handle adding to UI
    } catch (error) {
      console.error('Error adding bookmark:', error)
      alert('Failed to add bookmark: ' + error.message)
    }
  }

  const handleDeleteBookmark = async (id) => {
    try {
      const { error } = await supabase.from('bookmarks').delete().eq('id', id)

      if (error) throw error
      // Real-time subscription will handle removing from UI
    } catch (error) {
      console.error('Error deleting bookmark:', error)
      alert('Failed to delete bookmark: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar user={user} />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {!user ? (
          <div className="text-center py-20">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              📚 Smart Bookmark App
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Save and manage your bookmarks with real-time sync
            </p>
            <LoginButton />
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                My Bookmarks
              </h1>
              <p className="text-gray-600">
                {bookmarks.length} bookmark{bookmarks.length !== 1 ? 's' : ''} saved
              </p>
            </div>

            <BookmarkForm onAddBookmark={handleAddBookmark} />

            <BookmarkList
              bookmarks={bookmarks}
              onDeleteBookmark={handleDeleteBookmark}
            />

            {bookmarks.length === 0 && (
              <div className="text-center py-16">
                <p className="text-6xl mb-4">📑</p>
                <p className="text-xl text-gray-600">No bookmarks yet</p>
                <p className="text-gray-500 mt-2">
                  Add your first bookmark using the form above!
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer className="text-center py-8 text-gray-600 text-sm">
        <p>Built with Next.js, Supabase & Tailwind CSS</p>
      </footer>
    </div>
  )
}
