"use client"

export function StatsVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Dashboard Mockup */}
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-lg transform hover:scale-105 transition-all duration-300">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-800">Learning Dashboard</h3>
          <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">📊</span>
          </div>
        </div>

        {/* Progress Rings */}
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <div className="w-20 h-20 rounded-full border-4 border-gray-200"></div>
              <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-blue-500 border-t-transparent transform rotate-45"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-blue-600">85%</span>
              </div>
            </div>
            <div className="text-xs text-gray-600">Course Progress</div>
          </div>
          <div className="text-center">
            <div className="relative w-20 h-20 mx-auto mb-2">
              <div className="w-20 h-20 rounded-full border-4 border-gray-200"></div>
              <div className="absolute top-0 left-0 w-20 h-20 rounded-full border-4 border-emerald-500 border-t-transparent transform rotate-90"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-emerald-600">92%</span>
              </div>
            </div>
            <div className="text-xs text-gray-600">Skill Level</div>
          </div>
        </div>

        {/* Achievement Badges */}
        <div className="flex justify-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">🏆</span>
          </div>
          <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">⭐</span>
          </div>
          <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">🎯</span>
          </div>
        </div>
      </div>
    </div>
  )
}
