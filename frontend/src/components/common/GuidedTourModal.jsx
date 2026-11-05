import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import Button from './Button';
import { Sparkles, Palette, Send, BarChart3, CheckCircle, ArrowRight, X } from 'lucide-react';

export default function GuidedTourModal() {
  const { isGuidedTourOpen, setGuidedTourOpen } = useAppStore();
  const [currentStep, setCurrentStep] = useState(0);

  if (!isGuidedTourOpen) return null;

  const steps = [
    {
      title: "Welcome to MarketMate AI, Priya! 🥐✨",
      subtitle: "Your AI marketing copilot crafted specifically for Indian small businesses.",
      icon: Sparkles,
      color: "from-brand-500 to-indigo-600",
      description: "Manage your bakery's festive campaigns, Instagram growth, bulk WhatsApp/SMS, and posters in one unified, human-friendly workspace."
    },
    {
      title: "AI Studio & Poster Studio",
      subtitle: "Instant captions in Hinglish, English, and Marathi tone.",
      icon: Palette,
      color: "from-indigo-600 to-peach-500",
      description: "Generate 3 variations with live Instagram, Email, and SMS phone mockups. Open any design in our built-in canvas editor with 1-click brand colors."
    },
    {
      title: "Bulk Messaging with DLT Compliance",
      subtitle: "Reach hundreds of local Pune customers in seconds.",
      icon: Send,
      color: "from-teal-500 to-emerald-600",
      description: "Upload customer CSVs, auto-map columns, insert {{name}} variables, and watch real-time simulated delivery stats across Email and SMS."
    },
    {
      title: "Smart Calendar & Prime Time Heatmap",
      subtitle: "Know exactly when Pune foodies are browsing.",
      icon: BarChart3,
      color: "from-peach-500 to-rose-600",
      description: "Get reminded 30 mins before peak posting hours (like Saturday 7 PM). Copy captions and download high-res creatives in 1 tap!"
    }
  ];

  const step = steps[currentStep];
  const StepIcon = step.icon;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setGuidedTourOpen(false);
      setCurrentStep(0);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 dark:border-slate-800 animate-in zoom-in-95 duration-200">
        <div className={`p-8 bg-gradient-to-br ${step.color} text-white relative`}>
          <button
            onClick={() => setGuidedTourOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-4">
            <StepIcon className="w-6 h-6 text-white" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-white/80">
            Step {currentStep + 1} of {steps.length}
          </span>
          <h2 className="text-2xl font-bold mt-1 text-white">{step.title}</h2>
          <p className="text-white/90 text-sm mt-1">{step.subtitle}</p>
        </div>

        <div className="p-6 space-y-6">
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {step.description}
          </p>

          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-1.5">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === currentStep ? "w-6 bg-brand-600" : "w-2 bg-slate-200 dark:bg-slate-700"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Back
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={handleNext}
                rightIcon={currentStep === steps.length - 1 ? CheckCircle : ArrowRight}
              >
                {currentStep === steps.length - 1 ? "Get Started" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
