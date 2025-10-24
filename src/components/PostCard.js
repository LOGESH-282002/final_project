'use client'

import Link from 'next/link'
import { Calendar, User, Edit, Trash2 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth()
  const isAuthor = user && user.id === post.users.id

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      onDelete(post.id)
    }
  }

  return (
    <article className="card hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-4">
        <Link href={`/posts/${post.id}`}>
          <h2 className="text-xl font-semibold text-gray-900 hover:text-primary-600 transition-colors cursor-pointer">
            {post.title}
          </h2>
        </Link>
        
        {isAuthor && (
          <div className="flex items-center space-x-2">
            <Link 
              href={`/posts/${post.id}/edit`}
              className="p-2 text-gray-400 hover:text-primary-600 transition-colors"
            >
              <Edit className="h-4 w-4" />
            </Link>
            <button
              onClick={handleDelete}
              className="p-2 text-gray-400 hover:text-red-600 transition-colors"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <p className="text-gray-600 mb-4 leading-relaxed">
        {post.excerpt}
      </p>

      <div className="flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <User className="h-4 w-4" />
            <span>{post.users.name}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.created_at)}</span>
          </div>
        </div>
        
        <Link 
          href={`/posts/${post.id}`}
          className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          Read more →
        </Link>
      </div>
    </article>
  )
}