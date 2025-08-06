"use client"

import { useState } from "react"
import Image from "next/image"
import Navbar from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProjectsPage() {
  const [currentCountry, setCurrentCountry] = useState("Australia")

  return (
    <div className="min-h-screen">
      <Navbar currentCountry={currentCountry} onCountryChange={setCurrentCountry} />

      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 z-0">
          <Image src="/images/himalayan-mountains.jpg" alt="Himalayan Mountains" fill className="object-cover" />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Projects</h1>
          <p className="text-xl">Spreading peace and wisdom across the globe</p>
        </div>
      </section>

      {/* Projects Content */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <Tabs defaultValue="australia" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-12">
              <TabsTrigger value="australia" className="text-lg">
                🇦🇺 Australia Projects
              </TabsTrigger>
              <TabsTrigger value="newzealand" className="text-lg">
                🇳🇿 New Zealand Projects
              </TabsTrigger>
            </TabsList>

            <TabsContent value="australia" className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Projects in Australia</h2>
                <p className="text-xl text-gray-600">
                  Building spiritual communities and spreading meditation across Australia
                </p>
              </div>

              {/* Guru Shaktidham Australia */}
              <Card className="overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <Image
                      src="/images/guru-orange.jpg"
                      alt="Guru Shaktidham Australia"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <CardHeader className="p-0 mb-6">
                      <CardTitle className="text-3xl text-gray-800">Guru Shaktidham Australia</CardTitle>
                      <CardDescription className="text-lg">
                        A spiritual center for community gatherings, daily meditation, workshops, and events.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4">
                      <div className="bg-gradient-to-r from-orange-100 to-pink-100 p-4 rounded-lg">
                        <h4 className="font-semibold text-gray-800 mb-2">📍 Address</h4>
                        <p className="text-gray-700">
                          4 Tableland Road, Tarneit,
                          <br />
                          Victoria, Melbourne,
                          <br />
                          Australia 3029
                        </p>
                      </div>
                      <blockquote className="italic text-gray-600 border-l-4 border-orange-400 pl-4">
                        "This ashram is not just a building, it's a spiritual vibration hub that connects seekers with
                        the energy of the Himalayas."
                      </blockquote>
                    </CardContent>
                  </div>
                </div>
              </Card>

              {/* School Outreach Program */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">School Outreach Program</CardTitle>
                  <CardDescription>Bringing meditation and mindfulness to Australian schools</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">🏫</span>
                      </div>
                      <h4 className="font-semibold mb-2">School Visits</h4>
                      <p className="text-gray-600 text-sm">
                        Regular visits to schools across Victoria to introduce students to meditation
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">👨‍🏫</span>
                      </div>
                      <h4 className="font-semibold mb-2">Teacher Training</h4>
                      <p className="text-gray-600 text-sm">
                        Training educators to incorporate mindfulness in their teaching
                      </p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">📚</span>
                      </div>
                      <h4 className="font-semibold mb-2">Resources</h4>
                      <p className="text-gray-600 text-sm">Providing meditation resources and materials for schools</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Community Centers */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Community Meditation Centers</CardTitle>
                  <CardDescription>Local centers across Australia for regular meditation sessions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Melbourne Region</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Tarneit - Guru Shaktidham (Main Center)</li>
                        <li>• Werribee - Community Hall</li>
                        <li>• Point Cook - Local Center</li>
                        <li>• Hoppers Crossing - Weekly Sessions</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Other States</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Sydney - Monthly Gatherings</li>
                        <li>• Brisbane - Community Sessions</li>
                        <li>• Perth - Meditation Circles</li>
                        <li>• Adelaide - Weekly Meetings</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="newzealand" className="space-y-12">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-800 mb-4">Projects in New Zealand</h2>
                <p className="text-xl text-gray-600">Establishing meditation communities across New Zealand</p>
              </div>

              {/* Meditation Circles */}
              <Card className="overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <Image src="/images/guru-pink.jpg" alt="New Zealand Meditation" fill className="object-cover" />
                  </div>
                  <div className="p-8">
                    <CardHeader className="p-0 mb-6">
                      <CardTitle className="text-3xl text-gray-800">Meditation Circles</CardTitle>
                      <CardDescription className="text-lg">
                        Regular meditation gatherings in Auckland and Wellington
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-4">
                      <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">📍</span>
                          <div>
                            <h4 className="font-semibold">Auckland Circle</h4>
                            <p className="text-gray-600">Every Saturday 10:00 AM</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">📍</span>
                          <div>
                            <h4 className="font-semibold">Wellington Circle</h4>
                            <p className="text-gray-600">Every Sunday 2:00 PM</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </div>
              </Card>

              {/* NZ School Programs */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">NZ School Programs</CardTitle>
                  <CardDescription>Mindfulness and meditation programs for New Zealand schools</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">🌱</span>
                      </div>
                      <h4 className="font-semibold mb-2">Youth Programs</h4>
                      <p className="text-gray-600 text-sm">Special meditation programs designed for young people</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">🎓</span>
                      </div>
                      <h4 className="font-semibold mb-2">University Outreach</h4>
                      <p className="text-gray-600 text-sm">Meditation sessions at universities across New Zealand</p>
                    </div>
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl">🤝</span>
                      </div>
                      <h4 className="font-semibold mb-2">Community Events</h4>
                      <p className="text-gray-600 text-sm">Public meditation events and workshops</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Regional Centers */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Regional Centers</CardTitle>
                  <CardDescription>Meditation centers across New Zealand</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">North Island</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Auckland - Main Circle</li>
                        <li>• Wellington - Capital Circle</li>
                        <li>• Hamilton - Community Center</li>
                        <li>• Tauranga - Coastal Sessions</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">South Island</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Christchurch - Garden City Circle</li>
                        <li>• Dunedin - University Sessions</li>
                        <li>• Queenstown - Mountain Meditation</li>
                        <li>• Nelson - Nature Circle</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
