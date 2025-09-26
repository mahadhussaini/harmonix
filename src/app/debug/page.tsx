"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Loader2, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface TestResult {
  endpoint: string
  status: 'pending' | 'success' | 'error'
  message: string
  data?: unknown
}

export default function DebugPage() {
  const [results, setResults] = useState<TestResult[]>([])
  const [isRunning, setIsRunning] = useState(false)

  const testEndpoints = [
    { name: 'General Test', endpoint: '/api/test', method: 'GET' },
    { name: 'Projects List', endpoint: '/api/projects', method: 'GET' },
    { name: 'User Authentication', endpoint: '/api/auth/me', method: 'GET' },
    { name: 'Analytics', endpoint: '/api/analytics', method: 'GET' },
    { name: 'Collaboration Invites', endpoint: '/api/collaborations/invites', method: 'GET' },
    { name: 'Voice Clones', endpoint: '/api/voice-clones', method: 'GET' },
    { name: 'Learn Lessons', endpoint: '/api/learn', method: 'GET' },
    { name: 'Challenges', endpoint: '/api/challenges', method: 'GET' }
  ]

  const testEndpoint = async (endpoint: string, method: string = 'GET') => {
    try {
      const response = await fetch(endpoint, {
        method,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      })

      const data = await response.json()

      if (response.ok) {
        return {
          status: 'success',
          message: `✅ ${response.status} - Success`,
          data
        }
      } else {
        return {
          status: 'error',
          message: `❌ ${response.status} - ${data.error || 'API Error'}`,
          data
        }
      }
    } catch (error) {
      return {
        status: 'error',
        message: `💥 Network Error - ${error instanceof Error ? error.message : 'Unknown error'}`,
        data: null
      }
    }
  }

  const runTests = async () => {
    setIsRunning(true)
    setResults([])

    for (const test of testEndpoints) {
      setResults(prev => [...prev, {
        endpoint: test.name,
        status: 'pending',
        message: `Testing ${test.endpoint}...`
      }])

      const result = await testEndpoint(test.endpoint, test.method)

      setResults(prev => prev.map(r =>
        r.endpoint === test.name
          ? { ...r, status: result.status as 'error' | 'pending' | 'success', message: result.message, data: result.data }
          : r
      ))

      // Small delay to show progress
      await new Promise(resolve => setTimeout(resolve, 500))
    }

    setIsRunning(false)
  }

  const clearResults = () => {
    setResults([])
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Backend Debug</h1>
          <p className="text-muted-foreground mt-2">
            Test all API endpoints to verify backend functionality
          </p>
        </div>
        <div className="flex gap-2">
          <Button onClick={clearResults} variant="outline">
            Clear Results
          </Button>
          <Button onClick={runTests} disabled={isRunning}>
            {isRunning && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {isRunning ? 'Running Tests...' : 'Run All Tests'}
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {results.map((result, index) => (
          <Card key={index} className={`transition-colors ${
            result.status === 'success' ? 'border-green-200 bg-green-50' :
            result.status === 'error' ? 'border-red-200 bg-red-50' :
            'border-gray-200'
          }`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-2">
                  {result.status === 'success' && <CheckCircle className="w-5 h-5 text-green-600" />}
                  {result.status === 'error' && <XCircle className="w-5 h-5 text-red-600" />}
                  {result.status === 'pending' && <AlertCircle className="w-5 h-5 text-yellow-600" />}
                  {result.endpoint}
                </CardTitle>
                <Badge variant={
                  result.status === 'success' ? 'default' :
                  result.status === 'error' ? 'destructive' : 'secondary'
                }>
                  {result.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                {result.message}
              </p>
              {result.data ? (
                <details className="mt-2">
                  <summary className="text-sm font-medium cursor-pointer">
                    View Response Data
                  </summary>
                  <pre className="mt-2 p-2 bg-muted rounded text-xs overflow-auto">
                    {JSON.stringify(result.data as unknown, null, 2)}
                  </pre>
                </details>
              ) : null}
            </CardContent>
          </Card>
        ))}

        {results.length === 0 && (
          <Card>
            <CardContent className="text-center py-8">
              <AlertCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">
                Click &quot;Run All Tests&quot; to check backend functionality
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>API Endpoints</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Core APIs</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• GET /api/test - Backend status</li>
                <li>• GET /api/auth/me - User authentication</li>
                <li>• GET/POST /api/projects - Project management</li>
                <li>• GET/PUT/DELETE /api/projects/[id] - Individual projects</li>
                <li>• GET/POST /api/projects/[projectId]/tracks - Track management</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">Feature APIs</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• GET /api/analytics - User analytics</li>
                <li>• GET/POST /api/collaborations/invites - Collaboration invites</li>
                <li>• GET/POST /api/challenges - Challenge system</li>
                <li>• GET/POST /api/voice-clones - Voice cloning</li>
                <li>• GET/POST /api/learn - Learning platform</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
