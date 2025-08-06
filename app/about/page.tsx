"use client"

import { useState } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  const [currentCountry, setCurrentCountry] = useState("Australia")

  return (
    <div className="min-h-screen">
      <Navbar currentCountry={currentCountry} onCountryChange={setCurrentCountry} />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 z-0">
          <Image src="/images/guru-consciousness.jpg" alt="Shri Shivkrupanand Swami" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About Himalayan Meditation</h1>
          <p className="text-xl">Ancient wisdom for modern seekers</p>
        </div>
      </section>

      {/* About Shri Shivkrupanand Swami */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Shri Shivkrupanand Swami</h2>
              <div className="space-y-4 text-lg text-gray-600">
                <p>
                  Shri Shivkrupanand Swami is a realized master who spent 16 years in intense spiritual practice in the
                  sacred Himalayas, receiving wisdom from many enlightened beings.
                </p>
                <p>
                  After his profound spiritual journey, he emerged with the gift of Himalayan Meditation - a simple yet
                  powerful technique that requires no physical exercises, breathing practices, or rituals.
                </p>
                <p>
                  His mission is to share this ancient wisdom freely with humanity, helping seekers connect with their
                  inner self and experience lasting peace and spiritual growth.
                </p>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/images/guru-portrait.jpg"
                alt="Shri Shivkrupanand Swami"
                width={500}
                height={600}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Himalayan Journey */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">The Himalayan Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A 16-year spiritual odyssey in the sacred mountains
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🏔️</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Sacred Mountains</h3>
                <p className="text-gray-600">
                  Deep meditation practice in the pristine environment of the Himalayas, connecting with the ancient
                  spiritual energy of these sacred peaks.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">🧘‍♂️</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Silent Practice</h3>
                <p className="text-gray-600">
                  Years of silent meditation and inner exploration, developing profound spiritual insights and
                  connection with the divine consciousness.
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 hover:shadow-lg transition-shadow duration-300">
              <CardContent className="pt-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl">✨</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Divine Wisdom</h3>
                <p className="text-gray-600">
                  Receiving teachings from enlightened masters and developing the unique meditation technique that would
                  later benefit seekers worldwide.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Principles of Meditation */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Principles of Meditation</h2>
          </div>

          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">1</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">Universal Practice</h3>
                <p className="text-lg text-gray-600">
                  Himalayan Meditation is for everyone, regardless of age, background, religion, or belief system. It's
                  a universal path to inner peace and spiritual growth.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">2</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">Simple Technique</h3>
                <p className="text-lg text-gray-600">
                  No complex procedures, physical exercises, or breathing techniques required. Just pure focus and
                  connection with your inner self.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">3</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">Authentic Lineage</h3>
                <p className="text-lg text-gray-600">
                  Based on the true Guru-disciple tradition, preserving ancient wisdom passed down through generations
                  of enlightened masters.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">4</span>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">Freely Given</h3>
                <p className="text-lg text-gray-600">
                  This meditation is offered completely free of charge, with no commercialization or hidden costs. It's
                  a pure gift to humanity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Spread Across 50+ Countries</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              From its origins in the Himalayas, this meditation practice has touched millions of lives across the
              globe, creating a worldwide community of peace-seekers and spiritual practitioners.
            </p>

            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">50+</div>
                <div className="text-gray-600">Countries</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">1M+</div>
                <div className="text-gray-600">Practitioners</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">100+</div>
                <div className="text-gray-600">Centers</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-orange-600 mb-2">25+</div>
                <div className="text-gray-600">Years</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
