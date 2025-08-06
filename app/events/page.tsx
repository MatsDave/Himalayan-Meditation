"use client"

import { useState } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MapPin } from "lucide-react"

export default function EventsPage() {
  const [currentCountry, setCurrentCountry] = useState("Australia")

  const australianEvents = [
    {
      title: "Weekly Group Meditation",
      date: "Every Saturday",
      time: "10:00 AM - 11:30 AM",
      location: "Guru Shaktidham Australia, Tarneit",
      type: "Regular",
      description: "Join our weekly community meditation sessions. All levels welcome.",
    },
    {
      title: "Introduction to Himalayan Meditation",
      date: "September 15, 2024",
      time: "2:00 PM - 4:00 PM",
      location: "Guru Shaktidham Australia, Tarneit",
      type: "Workshop",
      description: "Learn the basics of Himalayan Meditation in this comprehensive introduction.",
    },
    {
      title: "Spiritual Retreat",
      date: "October 20-22, 2024",
      time: "Full Weekend",
      location: "Guru Shaktidham Australia, Tarneit",
      type: "Retreat",
      description: "A transformative weekend retreat with advanced meditation practices.",
    },
    {
      title: "International Meditation Day",
      date: "December 21, 2024",
      time: "9:00 AM - 6:00 PM",
      location: "Guru Shaktidham Australia, Tarneit",
      type: "Special",
      description: "Celebrate the winter solstice with a day of meditation and spiritual activities.",
    },
  ]

  const newZealandEvents = [
    {
      title: "Auckland Meditation Circle",
      date: "Every Saturday",
      time: "10:00 AM - 11:30 AM",
      location: "Auckland Community Center",
      type: "Regular",
      description: "Weekly meditation sessions in Auckland. Newcomers always welcome.",
    },
    {
      title: "Wellington Meditation Circle",
      date: "Every Sunday",
      time: "2:00 PM - 3:30 PM",
      location: "Wellington Community Hall",
      type: "Regular",
      description: "Sunday afternoon meditation sessions in the capital.",
    },
    {
      title: "Full Moon Group Meditation",
      date: "September 29, 2024",
      time: "7:00 PM - 8:30 PM",
      location: "Auckland Waterfront",
      type: "Special",
      description: "Special full moon meditation session by the water.",
    },
    {
      title: "NZ Meditation Workshop",
      date: "October 12, 2024",
      time: "1:00 PM - 5:00 PM",
      location: "Wellington Convention Center",
      type: "Workshop",
      description: "Comprehensive workshop on Himalayan Meditation techniques.",
    },
  ]

  const events = currentCountry === "Australia" ? australianEvents : newZealandEvents

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Regular":
        return "bg-green-100 text-green-800"
      case "Workshop":
        return "bg-blue-100 text-blue-800"
      case "Retreat":
        return "bg-purple-100 text-purple-800"
      case "Special":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen">
      <Navbar currentCountry={currentCountry} onCountryChange={setCurrentCountry} />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 z-0">
          <Image src="/images/guru-indoor.jpg" alt="Meditation Events" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Events & Sessions</h1>
          <p className="text-xl">Join our meditation community in {currentCountry}</p>
        </div>
      </section>

      {/* Events Content */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Upcoming Events in {currentCountry}</h2>
            <p className="text-xl text-gray-600">
              All events are free and open to everyone, guided by experienced volunteers
            </p>
          </div>

          <div className="grid gap-8">
            {events.map((event, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <CardTitle className="text-2xl text-gray-800 mb-2">{event.title}</CardTitle>
                      <CardDescription className="text-lg">{event.description}</CardDescription>
                    </div>
                    <Badge className={getTypeColor(event.type)}>{event.type}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="font-semibold text-gray-800">Date</p>
                        <p className="text-gray-600">{event.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="font-semibold text-gray-800">Time</p>
                        <p className="text-gray-600">{event.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="font-semibold text-gray-800">Location</p>
                        <p className="text-gray-600">{event.location}</p>
                      </div>
                    </div>
                  </div>
                  <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600">
                    Register / Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Types of Events</h2>
            <p className="text-xl text-gray-600">Various ways to connect with our meditation community</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔄</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Regular Sessions</h3>
                <p className="text-gray-600 text-sm">Weekly group meditations and ongoing community gatherings</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">📚</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Workshops</h3>
                <p className="text-gray-600 text-sm">Learn meditation techniques and deepen your practice</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🏔️</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Retreats</h3>
                <p className="text-gray-600 text-sm">Intensive spiritual experiences with advanced practitioners</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">✨</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Special Events</h3>
                <p className="text-gray-600 text-sm">Celebrations, festivals, and unique spiritual gatherings</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Event Guidelines</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">All Events Are Free</h3>
                <p className="text-gray-600">
                  Every meditation session, workshop, and retreat is offered completely free of charge. This is our gift
                  to the community.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Open to Everyone</h3>
                <p className="text-gray-600">
                  Regardless of your background, experience level, or beliefs, you are welcome to join any of our
                  events.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Guided by Volunteers</h3>
                <p className="text-gray-600">
                  All sessions are led by experienced volunteers who have been practicing Himalayan Meditation for
                  years.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-sm">✓</span>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Registration Required</h3>
                <p className="text-gray-600">
                  Simply arrive at the scheduled time. For special events and retreats, we recommend contacting us in
                  advance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
