'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signup, verifyOtp } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { FadeIn } from '@/components/animations/FadeIn'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [email, setEmail] = useState('')
  const router = useRouter()

  async function handleSignup(formData: FormData) {
    setIsLoading(true)

    // Basic password validation
    const password = formData.get('password') as string
    const confirm = formData.get('passwordConfirm') as string

    if (password !== confirm) {
      toast.error('Passwords do not match')
      setIsLoading(false)
      return
    }

    const result = await signup(formData)
    
    if (result?.error) {
      toast.error(result.error)
      setIsLoading(false)
      return
    }

    setEmail(formData.get('email') as string)
    setIsOtpSent(true)
    setIsLoading(false)
    toast.success('Registration successful. Please check your email for the OTP.')
  }

  async function handleVerifyOtp(formData: FormData) {
    setIsLoading(true)
    formData.append('email', email)
    const result = await verifyOtp(formData)

    if (result?.error) {
      toast.error(result.error)
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-background relative overflow-hidden px-4 py-12">
      {/* Background Glows */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      <FadeIn className="w-full max-w-md z-10" duration={0.6}>
        <div className="glass-card rounded-2xl p-8 relative">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 tracking-tight text-glow">
              {isOtpSent ? 'Verify Email' : 'Create Account'}
            </h1>
            <p className="text-muted-foreground text-sm">
              {isOtpSent ? 'Enter the OTP sent to your email' : 'Join WinnWin and start your premium journey'}
            </p>
          </div>

          {!isOtpSent ? (
            <form action={handleSignup} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-muted-foreground">Username</Label>
                <Input 
                  id="username" 
                  name="username" 
                  type="text" 
                  placeholder="lucky_winner_77" 
                  required 
                  className="bg-background/50 border-input/50 focus:border-primary"
                />
              </div>
              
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
                <Label htmlFor="password" className="text-muted-foreground">Password</Label>
                <Input 
                  id="password" 
                  name="password" 
                  type="password" 
                  required 
                  minLength={6}
                  className="bg-background/50 border-input/50 focus:border-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="passwordConfirm" className="text-muted-foreground">Confirm Password</Label>
                <Input 
                  id="passwordConfirm" 
                  name="passwordConfirm" 
                  type="password" 
                  required 
                  minLength={6}
                  className="bg-background/50 border-input/50 focus:border-primary"
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full h-12 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:opacity-90 font-semibold text-lg hover:shadow-[0_0_20px_rgba(250,196,68,0.4)] transition-all mt-4">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Register'}
              </Button>
            </form>
          ) : (
            <form action={handleVerifyOtp} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-muted-foreground">One-Time Password (OTP)</Label>
                <Input 
                  id="otp" 
                  name="otp" 
                  type="text"
                  inputMode="numeric"
                  placeholder="Enter 6-digit OTP" 
                  required 
                  minLength={6}
                  maxLength={6}
                  className="bg-background/50 border-input/50 focus:border-primary text-center text-lg tracking-widest"
                />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full h-12 text-black bg-gradient-to-r from-primary to-[oklch(0.7_0.15_95)] hover:opacity-90 font-semibold text-lg hover:shadow-[0_0_20px_rgba(250,196,68,0.4)] transition-all mt-4">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Verify OTP'}
              </Button>
            </form>
          )}

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-primary hover:text-primary/80 font-medium hover:underline">
              Log in securely
            </Link>
          </div>
        </div>
      </FadeIn>
    </div>
  )
}
