import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Marketing Manager",
    initials: "SM",
    gradient: "from-primary-400 to-primary-600",
    content:
      "LifeBalance Hub completely transformed how I manage my time. I finally feel in control of my schedule and have more time for what matters most.",
    delay: "0.1s",
  },
  {
    name: "David Johnson",
    role: "Entrepreneur",
    initials: "DJ",
    gradient: "from-secondary-400 to-secondary-600",
    content:
      "The goal tracking feature is incredible. I've achieved more in the past 3 months than I did in the entire previous year. Highly recommend!",
    delay: "0.2s",
  },
  {
    name: "Emily Rodriguez",
    role: "Working Parent",
    initials: "ER",
    gradient: "from-purple-400 to-purple-600",
    content:
      "As a busy parent, this app helps me balance work and family time perfectly. The insights are spot-on and really helpful.",
    delay: "0.3s",
  },
]

const stats = [
  { value: "50K+", label: "Active Users", color: "text-primary-600", delay: "0.1s" },
  { value: "4.8", label: "App Store Rating", color: "text-secondary-600", delay: "0.2s" },
  { value: "1M+", label: "Goals Achieved", color: "text-accent-600", delay: "0.3s" },
  { value: "95%", label: "User Satisfaction", color: "text-purple-600", delay: "0.4s" },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-primary-50 via-white to-secondary" >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 text-balance">
            Loved by Thousands of Users
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 text-balance">
            See what our community says about their life balance transformation
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card card-hover animate-slide-up" style={{ animationDelay: testimonial.delay }}>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${testimonial.gradient} rounded-full flex items-center justify-center text-white font-bold text-sm mr-3 animate-pulse-gentle`}
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-12 lg:mt-16 pt-12 lg:pt-16 border-t border-gray-200 bg-gradient-to-br from-primary-50 via-white to-secondary">
          {stats.map((stat, index) => (
            <div key={index} className="text-center animate-slide-up group" style={{ animationDelay: stat.delay }}>
              <div
                className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${stat.color} mb-2 group-hover:scale-110 transition-transform duration-200`}
              >
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
