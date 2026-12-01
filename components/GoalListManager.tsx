'use client'

import { useCallback, useEffect, useState } from 'react'
import { getGoalLists, createGoalList, updateGoalList, deleteGoalList } from '@/lib/goals'
import type { GoalList } from '@/lib/types'
import type { User } from '@supabase/supabase-js'
import BrandLoader from './BrandLoader'

interface Props {
  user: User
  onSelectGoalList: (goalList: GoalList) => void
}

export default function GoalListManager({ user, onSelectGoalList }: Props) {
  const [goalLists, setGoalLists] = useState<GoalList[]>([])
  const [loading, setLoading] = useState(true)
  const [newTitle, setNewTitle] = useState('')
  const [editingId, setEditingId] = useState<string | null>(null)

  const loadGoalLists = useCallback(async () => {
    try {
      const lists = await getGoalLists(user.id)
      setGoalLists(lists)
    } catch (error) {
      console.error('Error loading goal lists:', error)
    } finally {
      setLoading(false)
    }
  }, [user.id])

  useEffect(() => {
    loadGoalLists()
  }, [loadGoalLists])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    try {
      const newList = await createGoalList(user.id, newTitle.trim())
      setGoalLists([newList, ...goalLists])
      setNewTitle('')
      onSelectGoalList(newList)  // Jump directly to the new list
    } catch (error) {
      console.error('Error creating goal list:', error)
    }
  }

  const handleUpdate = async (id: string, title: string) => {
    if (!title.trim()) return

    try {
      const updated = await updateGoalList(id, title.trim())
      setGoalLists(goalLists.map(list => list.id === id ? updated : list))
      setEditingId(null)
    } catch (error) {
      console.error('Error updating goal list:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this goal list and all its goals?')) return

    try {
      await deleteGoalList(id)
      setGoalLists(goalLists.filter(list => list.id !== id))
    } catch (error) {
      console.error('Error deleting goal list:', error)
    }
  }

  if (loading) {
    return <BrandLoader label="Loading your goal lists" className="min-h-[calc(100vh-16rem)] -translate-y-8" />
  }

  return (
    <div className="space-y-6">
      {goalLists.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No goal lists yet. Create your first one below!
        </div>
      ) : (
        <div className="space-y-2">
          {goalLists.map((list) => (
            <div key={list.id} className="p-3 border border-gray-300 hover:bg-gray-50">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                {editingId === list.id ? (
                  <input
                    type="text"
                    defaultValue={list.title}
                    onBlur={(e) => handleUpdate(list.id, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleUpdate(list.id, e.currentTarget.value)
                      } else if (e.key === 'Escape') {
                        setEditingId(null)
                      }
                    }}
                    className="flex-1 px-2 py-1 border border-gray-400 focus:outline-none focus:border-gray-600"
                    autoFocus
                  />
                ) : (
                  <h3
                    className="flex-1 text-lg font-normal cursor-pointer hover:text-neutral-800"
                    onClick={() => onSelectGoalList(list)}
                  >
                    {list.title}
                  </h3>
                )}
                
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setEditingId(editingId === list.id ? null : list.id)}
                    className="flex-1 sm:flex-none px-2 py-1 text-sm text-gray-600 hover:text-neutral-800 border border-gray-400 bg-white hover:bg-gray-100 whitespace-nowrap"
                  >
                    {editingId === list.id ? 'Cancel' : 'Edit'}
                  </button>
                  
                  <button
                    onClick={() => handleDelete(list.id)}
                    className="flex-1 sm:flex-none px-2 py-1 text-sm text-gray-600 hover:text-neutral-800 border border-gray-400 bg-white hover:bg-gray-100 whitespace-nowrap"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <form onSubmit={handleCreate} className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder={`E.g. ${new Date().getFullYear() + 1} Goals`}
          className="flex-1 px-3 py-2 border border-gray-400 focus:outline-none focus:border-gray-600 placeholder:text-gray-300"
        />
        <button
          type="submit"
          className="px-4 py-2 border-2 border-neutral-800 bg-white hover:bg-gray-100 text-neutral-800 font-medium whitespace-nowrap"
        >
          Create List
        </button>
      </form>
    </div>
  )
}
