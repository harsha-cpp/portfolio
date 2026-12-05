"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function NotFound() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the homepage
    router.push("/")
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="font-pixel text-4xl font-semibold mb-4">Page Not Found</h1>
        <p className="mb-8">Redirecting to homepage...</p>
      </div>
    </div>
  )
}
