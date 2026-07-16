'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles, Mail, AlertCircle, CheckCircle2, ArrowLeft, KeyRound } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function ForgotPasswordPage() {
  const {
    forgotPassword,
    error: authError,
    message: authMessage,
    clearMessages,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  // Clear messages on mount/unmount
  useEffect(() => {
    clearMessages();
    return () => clearMessages();
  }, []);

  const validateForm = () => {
    setEmailError('');
    setLocalError('');

    if (!email.trim()) {
      setEmailError('Email address is required.');
      return false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('Please enter a valid email address.');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setLocalError('');
    clearMessages();

    try {
      const res = await forgotPassword(email.trim());
      if (res.success) {
        setEmailSent(true);
      }
    } catch (err: any) {
      setLocalError(err.message || 'An unexpected error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeError = authError || localError;

  if (emailSent) {
    return (
      <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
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
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-white mb-2">Instructions Sent</h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              If an account exists for <span className="text-zinc-200 font-medium">{email}</span>, we have sent instructions to reset your password.
            </p>
            <div className="flex flex-col gap-3">
              <Link href="/login" className="w-full">
                <Button variant="primary" fullWidth>
                  Back to Sign In
                </Button>
              </Link>
              <button
                onClick={() => setEmailSent(false)}
                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors py-1"
              >
                Send link again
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
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-white font-sans">
          Reset your password
        </h2>
        <p className="mt-1.5 text-center text-xs text-zinc-500">
          Enter your email to receive recovery instructions.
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

          <form className="space-y-5" onSubmit={handleSubmit} noValidate>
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

            <Button
              type="submit"
              variant="primary"
              fullWidth
              disabled={isSubmitting}
              className="py-2"
            >
              {isSubmitting ? 'Sending instructions...' : 'Send Recovery Link'}
            </Button>

            <div className="text-center pt-2">
              <Link href="/login" className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors">
                <ArrowLeft className="h-3 w-3" /> Back to Sign In
              </Link>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
