'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles, Mail, Lock, User, Eye, EyeOff, AlertCircle, CheckCircle2, Inbox } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

function SignUpForm() {
  const {
    user,
    isAuthenticated,
    loading,
    signUp,
    error: authError,
    message: authMessage,
    clearMessages,
  } = useAuth();

  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/dashboard';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [fullNameError, setFullNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');
  const [verificationSent, setVerificationSent] = useState(false);

  // Clear global auth messages on mount/unmount
  useEffect(() => {
    clearMessages();
    return () => clearMessages();
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace(redirectPath);
    }
  }, [isAuthenticated, loading, redirectPath, router]);

  const validateForm = () => {
    let valid = true;
    setFullNameError('');
    setEmailError('');
    setPasswordError('');
    setConfirmPasswordError('');
    setLocalError('');

    if (!fullName.trim()) {
      setFullNameError('Full name is required.');
      valid = false;
    } else if (fullName.trim().length < 2) {
      setFullNameError('Name must be at least 2 characters.');
      valid = false;
    }

    if (!email.trim()) {
      setEmailError('Email address is required.');
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      valid = false;
    }

    if (!password) {
      setPasswordError('Password is required.');
      valid = false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      valid = false;
    } else if (!/(?=.*[a-zA-Z])(?=.*[0-9])/.test(password)) {
      setPasswordError('Password must contain both letters and numbers.');
      valid = false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      valid = false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      valid = false;
    }

    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(false);
    setIsSubmitting(true);
    setLocalError('');
    clearMessages();

    try {
      const res = await signUp(email.trim(), password, fullName.trim());
      if (res.success) {
        if (res.requiresVerification) {
          setVerificationSent(true);
        } else {
          router.push(redirectPath);
        }
      }
    } catch (err: any) {
      setLocalError(err.message || 'An unexpected error occurred during signup.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeError = authError || localError;

  if (verificationSent) {
    return (
      <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
        {/* Sleek background design elements */}
        <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

        <div className="sm:mx-auto sm:w-full sm:max-w-md z-10 text-center px-4 sm:px-0">
          <div className="flex items-center justify-center gap-2.5 group mb-6">
            <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="font-semibold text-xl tracking-tight text-white">
              ResearchMind <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AI</span>
            </span>
          </div>

          <Card className="border-zinc-800/80 bg-zinc-950/60 p-8 shadow-2xl shadow-black/85 text-center" glow>
            <div className="mx-auto h-14 w-14 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-5">
              <Inbox className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Check your email</h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              We have sent a verification link to <span className="text-zinc-200 font-medium">{email}</span>. Please click the link in the email to activate your account.
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/login" className="w-full">
                <Button variant="primary" fullWidth>
                  Proceed to Sign In
                </Button>
              </Link>
              <button
                onClick={() => setVerificationSent(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors py-1"
              >
                Change email or sign up again
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
      {/* Sleek background design elements */}
      <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-indigo-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md z-10">
        <Link href="/" className="flex items-center justify-center gap-2.5 group">
          <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="font-semibold text-xl tracking-tight text-white">
            ResearchMind <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">AI</span>
          </span>
        </Link>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-white">
          Create your account
        </h2>
        <p className="mt-1.5 text-center text-xs text-zinc-500">
          Already have an account?{' '}
          <Link href={`/login?redirect=${encodeURIComponent(redirectPath)}`} className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
            Sign in instead
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        <Card className="border-zinc-800/80 bg-zinc-950/60 p-8 shadow-2xl shadow-black/85" glow>
          {activeError && (
            <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-xs text-red-400 animate-in fade-in duration-200">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{activeError}</span>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (fullNameError) setFullNameError('');
                  }}
                  className={`
                    block w-full pl-9 pr-3 py-2 border rounded-lg bg-zinc-900/60 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-1 transition-all duration-150
                    ${fullNameError 
                      ? 'border-red-500/40 focus:ring-red-500/40 focus:border-red-500/40' 
                      : 'border-zinc-800 focus:ring-indigo-500/40 focus:border-indigo-500/40'
                    }
                  `}
                  placeholder="Alex Mercer"
                />
              </div>
              {fullNameError && (
                <p className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {fullNameError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  className={`
                    block w-full pl-9 pr-3 py-2 border rounded-lg bg-zinc-900/60 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-1 transition-all duration-150
                    ${emailError 
                      ? 'border-red-500/40 focus:ring-red-500/40 focus:border-red-500/40' 
                      : 'border-zinc-800 focus:ring-indigo-500/40 focus:border-indigo-500/40'
                    }
                  `}
                  placeholder="name@university.edu"
                />
              </div>
              {emailError && (
                <p className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {emailError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  className={`
                    block w-full pl-9 pr-10 py-2 border rounded-lg bg-zinc-900/60 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-1 transition-all duration-150
                    ${passwordError 
                      ? 'border-red-500/40 focus:ring-red-500/40 focus:border-red-500/40' 
                      : 'border-zinc-800 focus:ring-indigo-500/40 focus:border-indigo-500/40'
                    }
                  `}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {passwordError ? (
                <p className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {passwordError}
                </p>
              ) : (
                <p className="mt-1 text-[10px] text-zinc-500 leading-normal">
                  Minimum 6 characters, including at least one letter and one number.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-zinc-500" />
                </div>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (confirmPasswordError) setConfirmPasswordError('');
                  }}
                  className={`
                    block w-full pl-9 pr-10 py-2 border rounded-lg bg-zinc-900/60 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-1 transition-all duration-150
                    ${confirmPasswordError 
                      ? 'border-red-500/40 focus:ring-red-500/40 focus:border-red-500/40' 
                      : 'border-zinc-800 focus:ring-indigo-500/40 focus:border-indigo-500/40'
                    }
                  `}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {confirmPasswordError && (
                <p className="mt-1.5 text-[11px] text-red-400 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" /> {confirmPasswordError}
                </p>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={isSubmitting}
              className="mt-3 py-2"
            >
              {isSubmitting ? 'Creating account...' : 'Create Account'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function SignUpPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent" />
      </div>
    }>
      <SignUpForm />
    </Suspense>
  );
}
