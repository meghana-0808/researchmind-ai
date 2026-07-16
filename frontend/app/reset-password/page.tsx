'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Sparkles, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, KeyRound } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function ResetPasswordPage() {
  const {
    isAuthenticated,
    loading,
    resetPassword,
    error: authError,
    message: authMessage,
    clearMessages,
  } = useAuth();

  const router = useRouter();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordError, setPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [localError, setLocalError] = useState('');
  const [successReset, setSuccessReset] = useState(false);

  // Clear messages on mount/unmount
  useEffect(() => {
    clearMessages();
    return () => clearMessages();
  }, []);

  const validateForm = () => {
    setPasswordError('');
    setConfirmPasswordError('');
    setLocalError('');

    if (!password) {
      setPasswordError('Password is required.');
      return false;
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return false;
    } else if (!/(?=.*[a-zA-Z])(?=.*[0-9])/.test(password)) {
      setPasswordError('Password must contain both letters and numbers.');
      return false;
    }

    if (!confirmPassword) {
      setConfirmPasswordError('Please confirm your password.');
      return false;
    } else if (password !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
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
      const res = await resetPassword(password);
      if (res.success) {
        setSuccessReset(true);
      }
    } catch (err: any) {
      setLocalError(err.message || 'An unexpected error occurred during password reset.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeError = authError || localError;

  // Render a specific screen if recovery session is missing and loading is complete
  const showInvalidSession = !loading && !isAuthenticated && !successReset;

  if (successReset) {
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
            <h2 className="text-xl font-bold text-white mb-2">Password Reset Successful</h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Your password has been updated. You can now log in with your new password.
            </p>
            <Link href="/login" className="w-full">
              <Button variant="primary" fullWidth>
                Log In
              </Button>
            </Link>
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
          Choose a new password
        </h2>
        <p className="mt-1.5 text-center text-xs text-zinc-500">
          Please enter your new password below.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md z-10 px-4 sm:px-0">
        <Card className="border-zinc-800/80 bg-zinc-950/60 p-8 shadow-2xl shadow-black/85" glow>
          {showInvalidSession ? (
            <div className="text-center py-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 mb-4">
                <AlertCircle className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">Invalid or Expired Link</h3>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                Your password reset session is invalid or has expired. Please request another reset link.
              </p>
              <Link href="/forgot-password" className="w-full">
                <Button variant="secondary" fullWidth>
                  Request Reset Link
                </Button>
              </Link>
            </div>
          ) : (
            <>
              {activeError && (
                <div className="mb-5 p-3 rounded-lg bg-red-500/10 border border-red-500/25 flex items-start gap-2.5 text-xs text-red-400 animate-in fade-in duration-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{activeError}</span>
                </div>
              )}

              {authMessage && (
                <div className="mb-5 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-start gap-2.5 text-xs text-emerald-400 animate-in fade-in duration-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{authMessage}</span>
                </div>
              )}

              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="password" className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                    New Password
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
                  {isSubmitting ? 'Resetting password...' : 'Update Password'}
                </Button>
              </form>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
