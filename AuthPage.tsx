'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  FileCheck2,
  GraduationCap,
  ShieldCheck,
  UserRound,
  UsersRound,
} from 'lucide-react'
import Brand from './Brand'

type Props = { mode: 'login' | 'register' }

export default function AuthPage({ mode }: Props) {
  const isRegister = mode === 'register'
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setMessage('')
    const data = new FormData(event.currentTarget)
    const email = String(data.get('email') ?? '').trim()
    const password = String(data.get('password') ?? '')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address to continue.')
      return
    }
    if (password.length < 8) {
      setError('Your password must be at least 8 characters.')
      return
    }
    if (isRegister && data.get('password') !== data.get('confirmPassword')) {
      setError('Those passwords do not match. Please try again.')
      return
    }
    setMessage(
      isRegister
        ? 'Your details look good. Account registration is ready for the connected authentication flow.'
        : 'Your details look good. Login is ready for the connected authentication flow.',
    )
  }

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <div className="grid min-h-screen lg:grid-cols-[minmax(390px,.9fr)_1.1fr]">
        <section className="relative hidden overflow-hidden bg-[#142B4A] px-12 py-10 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-36 top-20 size-[480px] rounded-full border border-white/[.07]" />
          <div className="absolute -right-20 top-36 size-[350px] rounded-full border border-white/[.07]" />
          <div className="absolute -right-5 top-52 size-[230px] rounded-full border border-white/[.07]" />
          <div className="relative">
            <Brand light />
          </div>
          <div className="relative max-w-md">
            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-white/10 text-teal-300">
              <ShieldCheck size={25} />
            </div>
            <h2 className="text-[42px] font-semibold leading-[1.12] tracking-tight">
              {isRegister ? 'Build trust into every credential.' : 'Good to see you again.'}
            </h2>
            <p className="mt-5 text-[15px] leading-7 text-blue-100/75">
              {isRegister
                ? 'Join a more trusted network for the documents that matter. Verify with confidence from day one.'
                : 'Your trusted workspace for issuing and verifying authentic credentials.'}
            </p>
            <div className="mt-9 space-y-4">
              {[
                'Issuer records are the source of truth',
                'Secure, signature-backed verification',
                'Clear results in just a few seconds',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-blue-50/90">
                  <span className="grid size-6 place-items-center rounded-full bg-teal-400/15 text-teal-300">
                    <ShieldCheck size={14} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex items-center gap-2 text-xs text-blue-100/60">
            <ShieldCheck size={15} /> Your credentials. Your trust. Always.
          </div>
        </section>

        <section className="flex min-h-screen flex-col px-5 py-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between lg:hidden">
            <Brand />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500"
            >
              <ArrowLeft size={15} /> Home
            </Link>
          </div>
          <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-10">
            <Link
              href="/"
              className="mb-9 hidden items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-blue-700 lg:inline-flex"
            >
              <ArrowLeft size={15} /> Back to home
            </Link>
            <div className="mb-8">
              <span className="grid size-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                {isRegister ? <UsersRound size={21} /> : <ShieldCheck size={22} />}
              </span>
              <h1 className="mt-6 text-[30px] font-semibold tracking-tight text-[#142B4A]">
                {isRegister ? 'Create your account' : 'Welcome back'}
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                {isRegister
                  ? 'Start building trust with your documents.'
                  : 'Sign in to continue to your DocuVerify workspace.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {isRegister && (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Full name
                    </span>
                    <input
                      name="fullName"
                      required
                      autoComplete="name"
                      placeholder="Alex Morgan"
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </label>
                </>
              )}
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Email address
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-slate-700">Password</span>
                <span className="relative block">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    placeholder="At least 8 characters"
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 pr-11 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </span>
              </label>
              {isRegister && (
                <>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Confirm password
                    </span>
                    <input
                      name="confirmPassword"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Re-enter your password"
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Organization <span className="font-normal text-slate-400">(optional)</span>
                    </span>
                    <input
                      name="organization"
                      autoComplete="organization"
                      placeholder="Organization name"
                      className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                  </label>
                  <fieldset>
                    <legend className="mb-2 text-xs font-semibold text-slate-700">
                      Account type
                    </legend>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { value: 'student', title: 'Student', icon: GraduationCap },
                        { value: 'verifier', title: 'Verifier', icon: UserRound },
                        { value: 'institution', title: 'Institution', icon: Building2 },
                      ].map(({ value, title, icon: Icon }, index) => (
                        <label key={value} className="cursor-pointer">
                          <input
                            defaultChecked={index === 0}
                            type="radio"
                            name="accountType"
                            value={value}
                            className="peer sr-only"
                          />
                          <span className="flex min-h-[70px] flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white text-[10px] font-medium text-slate-500 transition peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 peer-focus-visible:ring-4 peer-focus-visible:ring-blue-500/20 sm:text-[11px]">
                            <Icon size={17} />
                            {title}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}
              {!isRegister && (
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <label className="flex items-center gap-2 text-slate-600">
                    <input
                      type="checkbox"
                      name="remember"
                      className="size-3.5 rounded border-slate-300 accent-blue-600"
                    />
                    Remember me
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setMessage(
                        'For this demo, contact your organization administrator to reset your password.',
                      )
                    }
                    className="font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Forgot password?
                  </button>
                </div>
              )}
              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs text-red-700"
                >
                  {error}
                </p>
              )}
              {message && (
                <p
                  role="status"
                  className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-2.5 text-xs leading-5 text-teal-800"
                >
                  {message}
                </p>
              )}
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-blue-600 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/25"
              >
                {isRegister ? 'Create account' : 'Log in'} <ArrowRight size={16} />
              </button>
              <p className="pt-1 text-center text-[11px] leading-5 text-slate-400">
                By continuing, you agree to our{' '}
                <Link
                  href="/"
                  className="text-slate-600 underline underline-offset-2 hover:text-blue-700"
                >
                  Terms
                </Link>{' '}
                and{' '}
                <Link
                  href="/"
                  className="text-slate-600 underline underline-offset-2 hover:text-blue-700"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </form>
            <p className="mt-7 text-center text-sm text-slate-500">
              {isRegister ? 'Already have an account?' : 'New to DocuVerify?'}{' '}
              <Link
                href={isRegister ? '/login' : '/register'}
                className="font-semibold text-blue-600 hover:text-blue-800"
              >
                {isRegister ? 'Log in' : 'Create an account'}
              </Link>
            </p>
          </div>
          <div className="mx-auto flex w-full max-w-[440px] items-center justify-center gap-1.5 border-t border-slate-200 py-4 text-[11px] text-slate-400">
            <ShieldCheck size={13} /> Protected by secure, trusted verification
          </div>
        </section>
      </div>
    </main>
  )
}
