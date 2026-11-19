import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FontAwesomeIcon,
  faBullseye,
  faHeartPulse,
  faUtensils,
  faShieldHalved,
  faCertificate,
  faArrowRight,
} from "@/components/ui/font-awesome-icons";
import { APP_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Coach Naveen & BMYFIT | Evidence-Based Indian Fitness",
  description:
    "Learn about Coach Naveen, Certified Fitness Coach & Sports Nutritionist, Blaze Gym founder, and BMYFIT's mission to make elite fitness guidance accessible to every Indian for ₹99.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Coach Naveen & BMYFIT | Evidence-Based Indian Fitness",
    description:
      "Evidence-based fitness guidance and customized nutrition plans calibrated for Indian bodies by Coach Naveen.",
    url: "https://bmyfit.in/about",
    images: [
      {
        url: "/images/coach-portrait-v4.jpg",
        width: 1200,
        height: 630,
        alt: "Coach Naveen - BMYFIT Head Coach",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-50 dark:bg-surface-950">
      <SiteHeader />
      <main className="flex-1 py-12 lg:py-16">
        <div className="container max-w-3xl lg:max-w-5xl space-y-8 lg:space-y-12">
          <Card className="p-8 lg:p-12 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400">
                Our Story &amp; Mission
              </span>
              <h1 className="text-3xl lg:text-4xl font-black text-ink dark:text-white mt-1">
                About {APP_CONFIG.brandName}
              </h1>
              <p className="text-sm lg:text-base text-ink-muted dark:text-surface-400 mt-1">
                {APP_CONFIG.tagline}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-ink-muted dark:text-surface-300 leading-relaxed border-t border-surface-200 dark:border-surface-800 pt-6">
              <div className="bg-surface-50 dark:bg-surface-900/50 p-5 rounded-2xl border border-surface-200/60 dark:border-surface-800/60 space-y-2">
                <h3 className="text-base font-bold text-ink dark:text-white flex items-center gap-2">
                  <FontAwesomeIcon icon={faBullseye} className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Our Mission</span>
                </h3>
                <p>
                  {APP_CONFIG.description} Most fitness programs in India are either expensive personal training packages or generic generic charts that ignore South Asian body compositions. We built {APP_CONFIG.brandName} to democratize science-backed fitness insights at an affordable, one-time price of just {APP_CONFIG.pricing.formatted}.
                </p>
              </div>

              <div className="bg-surface-50 dark:bg-surface-900/50 p-5 rounded-2xl border border-surface-200/60 dark:border-surface-800/60 space-y-2">
                <h3 className="text-base font-bold text-ink dark:text-white flex items-center gap-2">
                  <FontAwesomeIcon icon={faHeartPulse} className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Why Body Fat % &amp; BMI Matter</span>
                </h3>
                <p>
                  Standard BMI scales often fail to differentiate between lean muscle mass and visceral fat. By combining standard Clinical BMI with the established US Navy Body Circumference method, {APP_CONFIG.brandName} provides a clearer picture of your body fat percentage and true metabolic health.
                </p>
              </div>

              <div className="bg-surface-50 dark:bg-surface-900/50 p-5 rounded-2xl border border-surface-200/60 dark:border-surface-800/60 space-y-2">
                <h3 className="text-base font-bold text-ink dark:text-white flex items-center gap-2">
                  <FontAwesomeIcon icon={faUtensils} className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Personalized For Indian Diets</span>
                </h3>
                <p>
                  Whether you follow a traditional Indian Vegetarian diet, Eggetarian, Vegan, or Non-Vegetarian lifestyle, our tailored nutrition recommendations match authentic Indian meal choices while hitting ideal macronutrient ratios.
                </p>
              </div>

              <div className="bg-surface-50 dark:bg-surface-900/50 p-5 rounded-2xl border border-surface-200/60 dark:border-surface-800/60 space-y-2">
                <h3 className="text-base font-bold text-ink dark:text-white flex items-center gap-2">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Privacy-First Architecture</span>
                </h3>
                <p>
                  We believe your health metrics belong to you. We do not sell your personal data, spam your inbox, or lock your metrics behind recurring monthly subscriptions.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-surface-200 dark:border-surface-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink dark:text-white">Ready to know your body?</p>
                <p className="text-xs text-ink-muted dark:text-surface-400">Take the 2-minute quick assessment.</p>
              </div>
              <Button href="/details" className="w-full sm:w-auto gap-2">
                <span>Start Your Assessment</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
              </Button>
            </div>
          </Card>
          {/* Leadership & Head Coach: Coach Naveen */}
          <Card className="overflow-hidden border border-emerald-500/20 bg-gradient-to-br from-white via-surface-50 to-emerald-950/5 dark:from-surface-900 dark:via-surface-950 dark:to-emerald-950/20 p-8 sm:p-10 shadow-lg space-y-6">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="relative shrink-0">
                <div className="w-36 sm:w-44 aspect-[3/4.4] rounded-2xl overflow-hidden ring-4 ring-emerald-500/30 shadow-xl bg-surface-900 relative">
                  <Image
                    src="/images/coach-naveen-v4.jpg"
                    alt="Coach Naveen - Blaze Gym Owner & Head Coach"
                    fill
                    className="w-full h-full object-cover object-[center_10%]"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white rounded-full p-1.5 shadow-lg">
                  <span className="block w-2.5 h-2.5 bg-white rounded-full" />
                </div>
              </div>
              <div className="space-y-2 text-center md:text-left flex-1">
                <Badge variant="emerald" className="gap-1.5 px-3 py-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <FontAwesomeIcon icon={faCertificate} className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span>Blaze Gym Owner &amp; Head Coach</span>
                </Badge>
                <h2 className="text-2xl font-black text-ink dark:text-white">
                  Meet Coach Naveen
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                  Certified Fitness Coach &amp; Sports Nutritionist · Multi-Gym Founder
                </p>
                <p className="text-xs sm:text-sm text-ink-muted dark:text-surface-300 leading-relaxed">
                  &ldquo;Sustainable fitness isn&apos;t about starving or spending hours in the gym. It&apos;s about scientifically aligning your authentic Indian diet, structured progressive overload, and consistent daily habits.&rdquo;
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-surface-200 dark:border-surface-800">
              <div className="rounded-xl bg-surface-100/70 dark:bg-surface-900/60 p-3 text-center">
                <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">Blaze Gym</p>
                <p className="text-[11px] text-ink-muted dark:text-surface-400">Head Coach &amp; Founder</p>
              </div>
              <div className="rounded-xl bg-surface-100/70 dark:bg-surface-900/60 p-3 text-center">
                <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">Certified</p>
                <p className="text-[11px] text-ink-muted dark:text-surface-400">Sports Nutritionist</p>
              </div>
              <div className="rounded-xl bg-surface-100/70 dark:bg-surface-900/60 p-3 text-center">
                <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">Custom Diet</p>
                <p className="text-[11px] text-ink-muted dark:text-surface-400">Vegetarian &amp; Non-Veg</p>
              </div>
              <div className="rounded-xl bg-surface-100/70 dark:bg-surface-900/60 p-3 text-center">
                <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">Tailored Splits</p>
                <p className="text-[11px] text-ink-muted dark:text-surface-400">Gym, Home &amp; Bodyweight</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
