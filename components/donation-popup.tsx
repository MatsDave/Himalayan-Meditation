"use client"

import { useState, useEffect } from "react"
import { X, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function DonationPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedAmount, setSelectedAmount] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 10000) // Show after 10 seconds

    return () => clearTimeout(timer)
  }, [])

  if (!isOpen) return null

  const amounts = ["25", "50", "100", "250"]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <Card className="w-full max-w-md mx-4 animate-in slide-in-from-bottom-4 duration-500">
        <CardHeader className="relative">
          <Button variant="ghost" size="icon" className="absolute right-0 top-0" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
          <div className="flex items-center space-x-2">
            <Heart className="w-6 h-6 text-pink-500" />
            <CardTitle className="text-xl">Support Our Mission</CardTitle>
          </div>
          <CardDescription>
            Help us spread the gift of Himalayan Meditation worldwide. Your donation supports free meditation sessions,
            ashram maintenance, and community outreach.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">Select Amount (AUD)</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {amounts.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmount === amount ? "default" : "outline"}
                  onClick={() => setSelectedAmount(amount)}
                  className="h-12"
                >
                  ${amount}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <Label htmlFor="custom-amount">Custom Amount</Label>
            <Input
              id="custom-amount"
              type="number"
              placeholder="Enter amount"
              value={selectedAmount}
              onChange={(e) => setSelectedAmount(e.target.value)}
              className="mt-1"
            />
          </div>

          <div className="space-y-2">
            <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
              Donate ${selectedAmount || "0"}
            </Button>
            <Button variant="outline" className="w-full bg-transparent" onClick={() => setIsOpen(false)}>
              Maybe Later
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            All donations are used for spiritual activities and ashram maintenance. Tax receipts available for
            Australian donations.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
