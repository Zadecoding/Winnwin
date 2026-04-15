'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { login } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FadeIn } from '@/components/animations/FadeIn'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  async function handleLogin(formData: FormData) {
    setIsLoading(true)
    const result = await login(formData)
    
    if (result?.error) {
      toast.error(result.error)
      setIsLoading(false)
    } 
  }

  return (
    <div className="min-h-screen grid place-items-center bg-background relative overflow-hidden px-4">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      <FadeIn className="w-full max-w-md z-10" duration={0.6}>
        <div className="glass-card rounded-2xl p-8 relative">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 tracking-tight text-glow">Welcome Back</h1>
            <p className="text-muted-foreground text-sm">Enter your credentials to continue</p>
          </div>

          <form action={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-muted-foreground">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="m@example.com" 
                required 
                className="bg-background/50 border-input/50 focus:border-primary"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
              </div>
              <Input 
                id="password" 
                name="password" 
                type="password" 
                required 
                className="bg-background/50 border-input/50 focus:border-primary"
              />
            </div>

            <Button type="submit" disabled={isLoading} className="w-full h-12 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:opacity-90 font-semibold text-lg hover:shadow-[0_0_20px_rgba(250,196,68,0.4)] transition-all">
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Log In'}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link href="/auth/register" className="text-primary hover:text-primary/80 font-medium hover:underline">
              Create one now
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
