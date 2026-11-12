"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Mail, CheckCircle2, Send } from "lucide-react";
import { passwordResetSchema, type PasswordResetInput } from "@/lib/validation/auth";
import { Button, Input, useToast } from "@/components/ui";

export default function ResetPasswordPage() {
  const toast = useToast();
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PasswordResetInput>({
    resolver: zodResolver(passwordResetSchema),
  });

  const onSubmit = async (data: PasswordResetInput) => {
    // Simulate reset link dispatch
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedEmail(data.email);
    toast.success("Reset Link Sent", "Check your inbox for password recovery instructions.");
  };

  return (
    <div className="space-y-6">
      <Link
        href="/login"
        className="text-xs text-charcoal-500 hover:text-forest-700 inline-flex items-center gap-1 font-display transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to sign in</span>
      </Link>

      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 tracking-tight">
          Reset Your Password
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600">
          Enter your registered email address and we will send you a secure link to reset your credentials.
        </p>
      </div>

      {submittedEmail ? (
        <div className="rounded-xl border border-status-success-border bg-status-success-bg p-6 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-white text-status-success-text mx-auto flex items-center justify-center shadow-xs">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-sm text-status-success-text">
            Instructions Dispatched
          </h3>
          <p className="text-xs text-charcoal-700 max-w-sm mx-auto leading-relaxed">
            We have sent a password reset link to <strong>{submittedEmail}</strong>. Please check your inbox and spam folders.
          </p>
          <div className="pt-2">
            <Link href="/login">
              <Button variant="secondary" size="sm">
                Return to Sign In
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Account Email"
            type="email"
            placeholder="your.email@example.com"
            leftIcon={<Mail className="w-4 h-4" />}
            error={errors.email?.message}
            {...register("email")}
          />

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full justify-center"
            isLoading={isSubmitting}
            rightIcon={<Send className="w-4 h-4" />}
          >
            Send Password Reset Link
          </Button>
        </form>
      )}
    </div>
  );
}

