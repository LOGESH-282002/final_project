'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { useAuth } from '@/contexts/AuthContext'

export default function PostForm({ post, onSubmit, isEditing = false }) {
  const { token } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: post?.title || '',
      content: post?.content || '',
    },
  })

  const onFormSubmit = async (data) => {
    if (!token) {
      toast.error('Please login to continue')
      return
    }

    setIsSubmitting(true)
    
    try {
      const url = isEditing ? `/api/posts/${post.id}` : '/api/posts'
      const method = isEditing ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        // If authentication error, suggest re-login
        if (response.status === 401) {
          toast.error('Session expired. Please login again.')
        } else {
          toast.error(result.error || 'Failed to save post')
        }
        return
      }

      toast.success(isEditing ? 'Post updated successfully!' : 'Post created successfully!')
      onSubmit(result.post)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          id="title"
          {...register('title', {
            required: 'Title is required',
            minLength: {
              value: 3,
              message: 'Title must be at least 3 characters long',
            },
          })}
          className="input-field"
          placeholder="Enter your post title..."
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
          Content
        </label>
        <textarea
          id="content"
          rows={12}
          {...register('content', {
            required: 'Content is required',
            minLength: {
              value: 10,
              message: 'Content must be at least 10 characters long',
            },
          })}
          className="input-field resize-none"
          placeholder="Write your post content here..."
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
        )}
      </div>

      <div className="flex items-center justify-end space-x-4">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="btn-secondary"
          disabled={isSubmitting}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="btn-primary"
          disabled={isSubmitting}
        >
          {isSubmitting 
            ? (isEditing ? 'Updating...' : 'Publishing...') 
            : (isEditing ? 'Update Post' : 'Publish Post')
          }
        </button>
      </div>
    </form>
  )
}