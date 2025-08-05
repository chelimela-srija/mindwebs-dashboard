'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'

type Project = {
  id: number
  title: string
  status: string
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState('In Progress')

  // ✅ Safe Fetch Projects
  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:3001/projects')
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
      const data = await res.json()
      setProjects(data)
    } catch (err) {
      console.error('❌ Failed to fetch projects:', err)
      setProjects([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProjects()
  }, [])

  // ✅ Add new project
  const handleAddProject = async () => {
    if (!title) return

    const newProject = { title, status }

    try {
      const res = await fetch('http://localhost:3001/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newProject),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const data = await res.json()
      setProjects((prev) => [...prev, data])
      setTitle('')
      setStatus('In Progress')
    } catch (err) {
      console.error('❌ Error adding project:', err)
    }
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold text-primary">📁 Projects</h1>

      {/* 📝 Form */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div>
            <Label htmlFor="title">Project Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter project name"
            />
          </div>

          <div>
            <Label htmlFor="status">Status</Label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button onClick={handleAddProject}>Add Project</Button>
        </CardContent>
      </Card>

      {/* 📄 Project List */}
      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </div>
      ) : projects.length > 0 ? (
        projects.map((project) => (
          <Card key={project.id}>
            <CardContent className="p-4">
              <h2 className="text-lg font-bold">{project.title}</h2>
              <p className="text-muted-foreground">Status: {project.status}</p>
            </CardContent>
          </Card>
        ))
      ) : (
        <p className="text-muted-foreground">No projects found.</p>
      )}
    </div>
  )
}

