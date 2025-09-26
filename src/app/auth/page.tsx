"use client"

import { useState } from 'react'
import Image from 'next/image'
import { LoginForm } from '@/components/forms/login-form'
import { RegisterForm } from '@/components/forms/register-form'

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">

      <div className="relative z-10 w-full max-w-md lg:max-w-4xl">
        <div className="text-center mb-6 lg:mb-8">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.svg"
              alt="Harmonix"
              width={200}
              height={60}
              priority
              className="h-12 lg:h-16 w-auto"
            />
          </div>
          <p className="text-white/80 text-base lg:text-lg px-4">
            Create, collaborate, and share music with AI-powered tools
          </p>
        </div>

        {isLogin ? (
          <LoginForm onSwitchToRegister={() => setIsLogin(false)} />
        ) : (
          <RegisterForm onSwitchToLogin={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  )
}
