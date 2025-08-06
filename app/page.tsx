"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Navbar from "@/components/navbar"
import DonationPopup from "@/components/donation-popup"
import AnimatedBackground from "@/components/animated-background"

export default function HomePage() {
  const [currentCountry, setCurrentCountry] = useState("Australia")

  return (
    <div className="min-h-screen">
      <Navbar currentCountry={currentCountry} onCountryChange={setCurrentCountry} />
      <DonationPopup />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/himalayan-peaks.jpg" alt="Himalayan Mountains" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />
        </div>

        <AnimatedBackground />

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-in slide-in-from-bottom-8 duration-1000">
            Welcome to
            <span className="block bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent">
              Himalayan Meditation
            </span>
            <span className="text-2xl md:text-3xl font-normal block mt-2">{currentCountry}</span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 animate-in slide-in-from-bottom-8 duration-1000 delay-300 leading-relaxed">
            A profound journey inward, rooted in ancient wisdom passed down from the Himalayas by Shri Shivkrupanand
            Swami after 16 years of intense spiritual practice.
          </p>

          <div className="animate-in slide-in-from-bottom-8 duration-1000 delay-500">
            <Button
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-lg px-8 py-3"
            >
              Begin Your Journey
            </Button>
          </div>
        </div>
      </section>

      {/* What is Himalayan Meditation */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">What is Himalayan Meditation?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Himalayan Meditation is a simple and powerful technique, requiring no physical exercises, breathing
              practices, or rituals—just a few minutes of pure connection with your inner self.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🌍</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    Practiced in 50+ countries across the globe
                  </h3>
                  <p className="text-gray-600">A universal practice that transcends all boundaries</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🇮🇳</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Originated from India</h3>
                  <p className="text-gray-600">Ancient wisdom from the sacred Himalayas</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🙏</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Based on true Guru-disciple tradition</h3>
                  <p className="text-gray-600">Authentic spiritual lineage preserved through generations</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xl">🧘</span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    For all ages, backgrounds, and belief systems
                  </h3>
                  <p className="text-gray-600">Universal practice welcoming everyone</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/images/guru-meditation.jpg"
                alt="Shri Shivkrupanand Swami in meditation"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Key Principles</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🕊️</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Highest Service</h3>
                <p className="text-gray-600 text-sm">Meditation is the highest service to humanity</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🔄</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">No Changes Required</h3>
                <p className="text-gray-600 text-sm">No need to change religion, lifestyle, or beliefs</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">☮️</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Inner Peace</h3>
                <p className="text-gray-600 text-sm">Experience peace through inner connection</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">💝</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">Completely Free</h3>
                <p className="text-gray-600 text-sm">No fees or commercialization</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Country Specific Content */}
      {currentCountry === "Australia" && (
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Guru Shaktidham Australia</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                A spiritual center for community gatherings, daily meditation, workshops, and events.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Image
                  src="/images/guru-orange.jpg"
                  alt="Guru Shaktidham Australia"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-orange-100 to-pink-100 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">📍 Address</h3>
                  <p className="text-lg text-gray-700">
                    4 Tableland Road, Tarneit,
                    <br />
                    Victoria, Melbourne,
                    <br />
                    Australia 3029
                  </p>
                </div>
                <blockquote className="text-lg italic text-gray-600 border-l-4 border-orange-400 pl-4">
                  "This ashram is not just a building, it's a spiritual vibration hub that connects seekers with the
                  energy of the Himalayas."
                </blockquote>
              </div>
            </div>
          </div>
        </section>
      )}

      {currentCountry === "New Zealand" && (
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">Himalayan Meditation New Zealand</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Meditation circles and community sessions across Auckland and Wellington.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Image
                  src="/images/guru-pink.jpg"
                  alt="Himalayan Meditation New Zealand"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-lg"
                />
              </div>
              <div className="space-y-6">
                <div className="bg-gradient-to-r from-orange-100 to-pink-100 p-6 rounded-xl">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">📍 Locations</h3>
                  <p className="text-lg text-gray-700">
                    Auckland & Wellington
                    <br />
                    Weekly meditation sessions
                    <br />
                    Community centers across NZ
                  </p>
                </div>
                <div className="space-y-3">
                  <p className="text-lg text-gray-700">📧 nz@himalayanmeditation.org</p>
                  <p className="text-lg text-gray-700">📞 +64 XXXXX</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Himalayan Meditation</h3>
              <p className="text-gray-300">A profound journey inward, rooted in ancient wisdom from the Himalayas.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <a href="/about" className="block text-gray-300 hover:text-white transition-colors">
                  About
                </a>
                <a href="/projects" className="block text-gray-300 hover:text-white transition-colors">
                  Projects
                </a>
                <a href="/events" className="block text-gray-300 hover:text-white transition-colors">
                  Events
                </a>
                <a href="/contact" className="block text-gray-300 hover:text-white transition-colors">
                  Contact
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <div className="space-y-2">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Facebook
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Instagram
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  YouTube
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Himalayan Meditation. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
