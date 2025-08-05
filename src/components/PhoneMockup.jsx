export default function PhoneMockup() {
    return (
      <div className="relative mx-auto w-72 h-80 sm:w-80 sm:h-96 lg:w-96 lg:h-[500px] animate-float bg-gradient-to-br from-primary-50 via-white to-secondary">
        {/* Phone Shadow */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[2.5rem] shadow-2xl transform rotate-3 transition-transform duration-300 hover:rotate-2"></div>
  
        {/* Phone Body */}
        <div className="absolute inset-2 bg-white rounded-[2rem] overflow-hidden shadow-xl">
          {/* App Interface */}
          <div className="w-full h-full bg-gradient-to-br from-primary-50 to-secondary-50 flex flex-col">
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-4 text-center">
              <h3 className="font-semibold text-lg">Today's Balance</h3>
              <p className="text-primary-100 text-sm mt-1">Your integrated life domains</p>
            </div>
  
            {/* Content */}
            <div className="flex-1 p-4 sm:p-6 space-y-4">
              {/* Work Domain */}
              <div className="card p-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-secondary-500 rounded-full animate-pulse-gentle"></div>
                    <span className="text-sm font-semibold text-gray-800">Work Tasks</span>
                  </div>
                  <span className="text-xs font-bold text-secondary-600 bg-secondary-50 px-2 py-1 rounded-full">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-secondary-400 to-secondary-500 h-2 rounded-full w-3/4 transition-all duration-1000"></div>
                </div>
              </div>
  
              {/* Personal Domain */}
              <div className="card p-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary-500 rounded-full animate-pulse-gentle"></div>
                    <span className="text-sm font-semibold text-gray-800">Personal Time</span>
                  </div>
                  <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded-full">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-primary-400 to-primary-500 h-2 rounded-full w-3/5 transition-all duration-1000"></div>
                </div>
              </div>
  
              {/* Health Domain */}
              <div className="card p-4 animate-slide-up" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-accent-500 rounded-full animate-pulse-gentle"></div>
                    <span className="text-sm font-semibold text-gray-800">Health & Fitness</span>
                  </div>
                  <span className="text-xs font-bold text-accent-600 bg-accent-50 px-2 py-1 rounded-full">90%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-accent-400 to-accent-500 h-2 rounded-full w-9/10 transition-all duration-1000"></div>
                </div>
              </div>
  
              {/* Relationships Domain */}
              <div className="card p-4 animate-slide-up" style={{ animationDelay: "0.4s" }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse-gentle"></div>
                    <span className="text-sm font-semibold text-gray-800">Relationships</span>
                  </div>
                  <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded-full">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-purple-400 to-purple-500 h-2 rounded-full w-4/5 transition-all duration-1000"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }
  