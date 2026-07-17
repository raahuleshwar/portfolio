"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2 } from "lucide-react";

interface FormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    setIsLoading(true);
    // Simulate API request send
    console.log("Contact form submission:", data);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    reset();
    // Auto reset submission feedback after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 md:p-10 shadow-sm relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="contact-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-6"
            noValidate
          >
            {/* Form Fields: Row for Name and Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  {...register("name", { required: "Name is required" })}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-50 font-sans text-primary text-sm transition-all focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent ${
                    errors.name ? "border-red-500 focus:ring-red-500" : "border-slate-200"
                  }`}
                />
                {errors.name && (
                  <span className="text-xs text-red-500 font-medium font-sans mt-1">
                    {errors.name.message}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Your Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                      message: "Invalid email address",
                    },
                  })}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-50 font-sans text-primary text-sm transition-all focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent ${
                    errors.email ? "border-red-500 focus:ring-red-500" : "border-slate-200"
                  }`}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 font-medium font-sans mt-1">
                    {errors.email.message}
                  </span>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                placeholder="Collaboration Opportunity"
                {...register("subject", { required: "Subject is required" })}
                className={`w-full px-4 py-3 rounded-xl border bg-slate-50 font-sans text-primary text-sm transition-all focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent ${
                  errors.subject ? "border-red-500 focus:ring-red-500" : "border-slate-200"
                }`}
              />
              {errors.subject && (
                <span className="text-xs text-red-500 font-medium font-sans mt-1">
                  {errors.subject.message}
                </span>
              )}
            </div>

            {/* Message */}
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="I'd love to chat about a new AI automation pipeline..."
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message: "Message must be at least 10 characters long",
                  },
                })}
                className={`w-full px-4 py-3 rounded-xl border bg-slate-50 font-sans text-primary text-sm transition-all focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent resize-none ${
                  errors.message ? "border-red-500 focus:ring-red-500" : "border-slate-200"
                }`}
              />
              {errors.message && (
                <span className="text-xs text-red-500 font-medium font-sans mt-1">
                  {errors.message.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="mt-2 w-full bg-primary hover:bg-accent text-white py-3.5 px-6 rounded-full font-medium text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-sm hover:shadow disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success-message"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-12 px-4"
          >
            <div className="w-16 h-16 bg-green-50 border border-green-200 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="text-green-500" size={32} />
            </div>
            <h4 className="text-xl font-bold text-primary mb-2">Message Sent Successfully!</h4>
            <p className="text-secondary text-sm max-w-sm">
              Thank you for reaching out, Raahuleshwar will get back to you shortly.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
