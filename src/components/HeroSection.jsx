import { Users, Star, Award, ArrowRight } from "lucide-react"
import PhoneMockup from "./PhoneMockup"

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 sm:py-28 lg:py-36">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-gentle"></div>
      <div
        className="absolute top-1/3 right-1/4 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse-gentle"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left order-2 lg:order-1 animate-slide-in-left">
            <div className="inline-flex items-center mb-8 glass px-6 py-3 rounded-full text-sm font-semibold text-primary-700 shadow-glow animate-bounce-gentle">
              <span className="mr-2">🎯</span>
              Master Your Life Balance
              <ArrowRight className="w-4 h-4 ml-2" />
            </div>

            <h1 className="text-hero text-gray-900 leading-tight mb-8 text-balance">
              Organize Your Life, <span className="gradient-text">Achieve Your Goals</span>
            </h1>

            <p className="text-subtitle text-gray-600 mb-10 max-w-2xl mx-auto lg:mx-0 text-balance">
              Transform your daily routine with smart scheduling, goal tracking, and personalized insights. Join
              thousands who've found their perfect life balance.
            </p>

            {/* CTA Button */}
            <div className="flex justify-center lg:justify-start mb-12">
              <button className="btn btn-primary px-8 py-4 text-lg font-semibold shadow-glow">Get Started Free</button>
            </div>

            {/* Trust Indicators */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-8 text-sm text-gray-600 animate-fade-in"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="p-2 bg-primary-100 rounded-full group-hover:bg-primary-200 transition-colors duration-200">
                  <Users className="w-5 h-5 text-primary-600 group-hover:scale-110 transition-transform duration-200" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">50K+</div>
                  <div className="text-xs text-gray-500">Active Users</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="p-2 bg-yellow-100 rounded-full group-hover:bg-yellow-200 transition-colors duration-200">
                  <Star className="w-5 h-5 fill-yellow-500 text-yellow-500 group-hover:scale-110 transition-transform duration-200" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">4.8</div>
                  <div className="text-xs text-gray-500">App Rating</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="p-2 bg-secondary-100 rounded-full group-hover:bg-secondary-200 transition-colors duration-200">
                  <Award className="w-5 h-5 text-secondary-600 group-hover:scale-110 transition-transform duration-200" />
                </div>
                <div>
                  <div className="font-bold text-gray-900">App of the Day</div>
                  <div className="text-xs text-gray-500">Featured</div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone Mockup */}
          <div className="relative order-1 lg:order-2 animate-slide-in-right">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
