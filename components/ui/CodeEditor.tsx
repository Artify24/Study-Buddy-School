"use client"

import { useState, useEffect } from "react"

export function CodeEditor() {
  const [currentLine, setCurrentLine] = useState(0)

  const codeLines = [
    { text: 'const student = "you"', color: "text-blue-400" },
    { text: 'const training = "RKdemy"', color: "text-green-400" },
    { text: "function getJob() {", color: "text-yellow-400" },
    { text: "  return student + training", color: "text-purple-400" },
    { text: "}", color: "text-white" },
    { text: "// Output: Dream Job! 🎉", color: "text-green-400" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev + 1) % codeLines.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [codeLines.length])

  return (
    <div className="bg-gray-900 rounded-2xl p-8 font-mono text-sm shadow-2xl border border-gray-700 hover:scale-105 transition-transform duration-300">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
        <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse delay-100"></div>
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse delay-200"></div>
        <span className="text-gray-400 ml-4 text-xs">career-success.js</span>
      </div>

      {/* Code Content */}
      <div className="space-y-3">
        {codeLines.map((line, index) => (
          <div
            key={index}
            className={`transition-all duration-500 ${
              index === currentLine
                ? `${line.color} scale-105 font-bold`
                : index < currentLine
                  ? line.color
                  : "text-gray-600"
            }`}
          >
            <span className="text-gray-500 mr-4">{String(index + 1).padStart(2, "0")}</span>
            {line.text}
            {index === currentLine && <span className="inline-block w-2 h-5 bg-white ml-1 animate-pulse"></span>}
          </div>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="mt-6 p-4 bg-gray-800 rounded-lg border border-gray-700">
        <div className="text-green-400 text-xs mb-2">
          <span className="text-gray-400">$</span> npm run career
        </div>
        <div className="text-gray-400 text-xs">Building your future...</div>
        <div className="text-green-400 text-xs mt-2 animate-pulse">✓ Career transformation successful!</div>
        <div className="text-blue-400 text-xs mt-1">→ Package: ₹8.5L average</div>
      </div>
    </div>
  )
}
