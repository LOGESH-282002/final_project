'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { useAuth } from '@/contexts/AuthContext'
import PostForm from '@/components/PostForm'
import { Edit } from 'lucide-react'

export default function EditPostPage() {
  const params = useParams()
  const router = useRouter()
  const { user, token, loading } = useAuth()
  const [post, setPost] = useState(null)
  const [postLoading, setPostLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    if (params.id && user) {
      fetchPost()
    }
  }, [params.id, user, loading])

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/posts/${params.id}`)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch post')
      }

      // Check if user is the author
      if (data.post.users.id !== user.id) {
        toast.error('You are not authorized to edit this post')
        router.push(`/posts/${params.id}`)
        return
      }

      setPost(data.post)
    } catch (error) {
      toast.error(error.message)
      router.push('/')
    } finally {
      setPostLoading(false)
    }
  }

  const handlePostUpdated = (updatedPost) => {
    router.push(`/posts/${updatedPost.id}`)
  }

  if (loading || postLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!user || !post) {
    return null
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Edit className="h-8 w-8 text-primary-600" />
          <h1 className="text-3xl font-bold text-gray-900">Edit Post</h1>
        </div>
        <p className="text-gray-600">
          Make changes to your post
        </p>
      </div>

      <div className="card">
        <PostForm 
          post={post} 
          onSubmit={handlePostUpdated} 
          isEditing={true} 
        />
      </div>
    </div>
  )
}