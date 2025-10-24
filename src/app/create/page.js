'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import PostForm from '@/components/PostForm'
import { PenTool } from 'lucide-react'

export default function CreatePostPage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  const handlePostCreated = (post) => {
    router.push(`/posts/${post.id}`)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <PenTool className="h-8 w-8 text-primary-600" />
          <h1 className="text-3xl font-bold text-gray-900">Create New Post</h1>
        </div>
        <p className="text-gray-600">
          Share your thoughts and stories with the community
        </p>
      </div>

      <div className="card">
        <PostForm onSubmit={handlePostCreated} />
      </div>
    </div>
  )
}