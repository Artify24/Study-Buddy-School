"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
      <h3 className="text-2xl font-bold mb-2">FOR FREE JOB ALERTS</h3>
      <p className="text-purple-100 mb-6">REGISTER NOW</p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder="Your Name *"
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            required
          />
        </div>
        <div>
          <Input
            type="email"
            placeholder="Email *"
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            required
          />
        </div>
        <div>
          <Input
            type="tel"
            placeholder="Phone *"
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            className="bg-white/10 border-white/20 text-white placeholder:text-white/70"
            required
          />
        </div>
        <div>
          <Select onValueChange={(value) => handleInputChange("qualification", value)}>
            <SelectTrigger className="bg-white/10 border-white/20 text-white">
              <SelectValue placeholder="Qualification" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="graduate">Graduate</SelectItem>
              <SelectItem value="postgraduate">Post Graduate</SelectItem>
              <SelectItem value="diploma">Diploma</SelectItem>
              <SelectItem value="12th">12th Pass</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" className="w-full bg-white text-purple-600 hover:bg-gray-100 font-semibold">
          Register Now
        </Button>
      </form>
    </div>
  )
}
