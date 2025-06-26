"use client"

export function HeroVisual() {
  return (
    <div className="relative w-full h-full flex items-center justify-center px-4 py-8 md:px-8 lg:px-0">
      {/* Main Content Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
        {/* Code Editor Card */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-xl p-6 transform md:hover:scale-105 transition-all duration-300">
          {/* Editor Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-400 rounded-full" />
              <div className="w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="w-3 h-3 bg-green-400 rounded-full" />
            </div>
            <div className="text-xs text-gray-500 font-mono">main.js</div>
          </div>

          {/* Code Lines */}
          <div className="space-y-2 font-mono text-sm">
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">1</span>
              <span className="text-purple-600">const</span>
              <span className="text-blue-600">career</span>
              <span className="text-gray-800">=</span>
              <span className="text-green-600">&quot;success&quot;</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">2</span>
              <span className="text-purple-600">function</span>
              <span className="text-blue-600">learnWithRKdemy</span>
              <span className="text-gray-800">() {`{`}</span>
            </div>
            <div className="flex items-center space-x-2 pl-4">
              <span className="text-gray-400">3</span>
              <span className="text-purple-600">return</span>
              <span className="text-orange-600">career</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">4</span>
              <span className="text-gray-800">{`}`}</span>
            </div>
          </div>

          {/* Terminal Output */}
          <div className="mt-4 bg-gray-900 rounded-lg p-3">
            <div className="text-green-400 font-mono text-xs space-y-1">
              <div>$ npm run build</div>
              <div className="text-gray-400">Building for production...</div>
              <div className="text-green-400">✓ Build successful!</div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="space-y-4">
          {/* Students Card */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-4 text-white transform md:hover:scale-105 transition-all duration-300">
            <div className="text-2xl font-bold">500K+</div>
            <div className="text-sm opacity-90">Students</div>
            <div className="mt-2 flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-1 h-4 bg-white/30 rounded-full" />
              ))}
            </div>
          </div>

          {/* Companies Card */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl p-4 text-white transform md:hover:scale-105 transition-all duration-300">
            <div className="text-2xl font-bold">1200+</div>
            <div className="text-sm opacity-90">Companies</div>
            <div className="mt-2 w-full bg-white/20 rounded-full h-2">
              <div className="bg-white h-2 rounded-full w-4/5" />
            </div>
          </div>

          {/* Success Rate Card */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-xl p-4 text-white transform md:hover:scale-105 transition-all duration-300">
            <div className="text-2xl font-bold">95%</div>
            <div className="text-sm opacity-90">Success Rate</div>
            <div className="mt-2 flex justify-center">
              <div className="w-8 h-8 border-2 border-white rounded-full flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
