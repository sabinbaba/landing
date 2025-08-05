import { Calendar, Target, BarChart3, Brain } from "lucide-react"

const features = [
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "AI-powered scheduling that adapts to your lifestyle and priorities for optimal time management.",
    color: "primary",
    delay: "0.1s",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description: "Set, track, and achieve your personal and professional goals with detailed progress insights.",
    color: "secondary",
    delay: "0.2s",
  },
  {
    icon: BarChart3,
    title: "Life Balance Metrics",
    description: "Visual analytics showing how well you're balancing work, health, relationships, and personal time.",
    color: "accent",
    delay: "0.3s",
  },
  {
    icon: Brain,
    title: "Daily Insights",
    description: "Personalized recommendations and insights to help you make better decisions every day.",
    color: "purple",
    delay: "0.4s",
  },
]

const colorClasses = {
  primary: {
    bg: "bg-primary-100",
    hoverBg: "group-hover:bg-primary-200",
    icon: "text-primary-600",
    border: "hover:border-primary-300",
  },
  secondary: {
    bg: "bg-secondary-100",
    hoverBg: "group-hover:bg-secondary-200",
    icon: "text-secondary-600",
    border: "hover:border-secondary-300",
  },
  accent: {
    bg: "bg-accent-100",
    hoverBg: "group-hover:bg-accent-200",
    icon: "text-accent-600",
    border: "hover:border-accent-300",
  },
  purple: {
    bg: "bg-purple-100",
    hoverBg: "group-hover:bg-purple-200",
    icon: "text-purple-600",
    border: "hover:border-purple-300",
  },
}

export default function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-primary-50 via-white to-secondary  ">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-balance">
            Everything You Need for Perfect Balance
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            Powerful features designed to help you organize your life, track your progress, and maintain the perfect
            work-life balance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            const colors = colorClasses[feature.color]

            return (
              <div
                key={index}
                className={`card card-hover group ${colors.border} animate-slide-up`}
                style={{ animationDelay: feature.delay }}
              >
                <div className="p-6 text-center">
                  <div
                    className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mx-auto mb-4 ${colors.hoverBg} transition-all duration-300 group-hover:scale-110 transform`}
                  >
                    <Icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
