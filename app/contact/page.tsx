"use client"

import type React from "react"

import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, Calendar, Users, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    investmentAmount: "",
    message: "",
    preferredContact: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission logic here
    console.log("Contact form submission:", formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />

        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-md w-full text-center">
            <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-black text-gray-900 mb-4">Thank You!</h2>
            <p className="text-gray-600 font-sans mb-8">
              We've received your message and will get back to you within 24 hours.
            </p>
            <div className="space-y-4">
              <Link href="/">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Return to Homepage</Button>
              </Link>
              <Button
                variant="outline"
                onClick={() => setIsSubmitted(false)}
                className="w-full border-green-600 text-green-600 hover:bg-green-50"
              >
                Send Another Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Get In <span className="text-green-600">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Ready to start your investment journey? Our team of experts is here to help you achieve your financial
              goals.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 font-sans mb-4">Speak directly with our investment advisors</p>
                <a href="tel:+923084617881" className="text-green-600 hover:text-green-700 font-sans font-medium text-lg">
                  +92 3084617881
                </a>
                <p className="text-sm text-gray-500 font-sans mt-2">Mon-Fri: 9:00 AM - 6:00 PM</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600 font-sans mb-4">Send us your questions anytime</p>
                <a
                  href="mailto:appraisals786@gmail.com"
                  className="text-green-600 hover:text-green-700 font-sans font-medium"
                >
                  appraisals786@gmail.com                </a>
                <p className="text-sm text-gray-500 font-sans mt-2">We respond within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center hover:shadow-xl transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Schedule Meeting</h3>
                <p className="text-gray-600 font-sans mb-4">Book a consultation at your convenience</p>
                <Button className="bg-green-600 hover:bg-green-700 text-white">
                  Book Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Office Locations */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="border-0 shadow-xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif font-bold text-gray-900 flex items-center">
                    <MessageSquare className="h-6 w-6 text-green-600 mr-3" />
                    Send Us a Message
                  </CardTitle>
                  <p className="text-gray-600 font-sans">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 font-sans">
                          First Name *
                        </Label>
                        <Input
                          id="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans"
                          placeholder="Your first name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 font-sans">
                          Last Name *
                        </Label>
                        <Input
                          id="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans"
                          placeholder="Your last name"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-medium text-gray-700 font-sans">
                          Email Address *
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans"
                          placeholder="your.email@example.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium text-gray-700 font-sans">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject" className="text-sm font-medium text-gray-700 font-sans">
                        Subject *
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("subject", value)}>
                        <SelectTrigger className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="consultation">Schedule a Consultation</SelectItem>
                          <SelectItem value="portfolio-review">Portfolio Review</SelectItem>
                          <SelectItem value="investment-planning">Investment Planning</SelectItem>
                          <SelectItem value="tax-optimization">Tax Optimization</SelectItem>
                          <SelectItem value="general-inquiry">General Inquiry</SelectItem>
                          <SelectItem value="support">Technical Support</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="investmentAmount" className="text-sm font-medium text-gray-700 font-sans">
                        Investment Amount Range
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("investmentAmount", value)}>
                        <SelectTrigger className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans">
                          <SelectValue placeholder="Select investment range (optional)" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="25-50-lakhs">₹25 - ₹50 Lakhs</SelectItem>
                          <SelectItem value="50-lakhs-1-crore">₹50 Lakhs - ₹1 Crore</SelectItem>
                          <SelectItem value="1-2-crores">₹1 - ₹2 Crores</SelectItem>
                          <SelectItem value="2-5-crores">₹2 - ₹5 Crores</SelectItem>
                          <SelectItem value="5-crores-plus">₹5 Crores+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="preferredContact" className="text-sm font-medium text-gray-700 font-sans">
                        Preferred Contact Method
                      </Label>
                      <Select onValueChange={(value) => handleInputChange("preferredContact", value)}>
                        <SelectTrigger className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans">
                          <SelectValue placeholder="How would you like us to contact you?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="email">Email</SelectItem>
                          <SelectItem value="phone">Phone Call</SelectItem>
                          <SelectItem value="whatsapp">WhatsApp</SelectItem>
                          <SelectItem value="in-person">In-Person Meeting</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium text-gray-700 font-sans">
                        Message *
                      </Label>
                      <Textarea
                        id="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 font-sans resize-none"
                        placeholder="Tell us about your investment goals, questions, or how we can help you..."
                      />
                    </div>

                    <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-3 font-sans">
                      Send Message
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Office Locations */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-black text-gray-900 mb-8">Our Offices</h2>

                {/* Main Office */}
                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Head Office</h3>
                        <div className="space-y-2 text-gray-600 font-sans">
                          <p className="flex items-start">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                            1st Floor, Building #99, Block K, Phase 1C, Near PTCL Office, DHA, Lahore.
                            <br />
                          </p>
                          <p className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            042-35709939, 35709807  , 
                            0325-4820000
                          </p>
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Rwalpindi Islamabad Locations */}'
                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Rawalpindi Islamabad Branch</h3>
                        <br />                     <div className="space-y-2 text-gray-600 font-sans">
                          <p className="flex items-start">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                            Flat No. 03, 2nd Floor, Chaudhary
                            Plaza, Mareer Hassan Chowk, Near
                            Quetta Bolan Cafe, Rawalpindi.
                            <br />
                          </p>
                          <p className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            Branch Manager, <br /> Mr. Asad Rehman  0308-7575848
                          </p>
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>


                {/* Faisalabad Locations */}

                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Faisalabad Branch</h3>
                        <br />                     <div className="space-y-2 text-gray-600 font-sans">
                          <p className="flex items-start">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                            Office # 37, 2
                            nd Floor, Media Com
                            Plaza Koh-e-Noor, Faisalabad.
                            <br />
                          </p>
                          <p className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            Branch Manager, <br /> Mr. Zaid Mehboob
                            0315-4408136
                          </p>
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Multan Locations */}

                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Multan Branch</h3>
                        <br />                     <div className="space-y-2 text-gray-600 font-sans">
                          <p className="flex items-start">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                            Property No. 171/A-9, Shaheen
                            Street, Gulgasht Colony, Multan.
                            <br />
                          </p>
                          <p className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            Branch Manager, <br /> Mr. Kamran Mumtaz
                            0341-7279010
                            <br />
                            0306-9170843
                          </p>
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>


                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Peshawar Branch</h3>
                        <br />                     <div className="space-y-2 text-gray-600 font-sans">
                       
                          <p className="flex items-center">
                            <Phone className="h-4 w-4 text-gray-400 mr-2" />
                            Branch Manager, <br /> Muhammad Saeed
                            0341-7279010
                            <br />
                            0306-9170843
                          </p>
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sialkot Locations */}
                <Card className="border-0 shadow-lg mb-6">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Gujranwala Branch</h3>
                        <br />                     <div className="space-y-2 text-gray-600 font-sans">
                          <p className="flex items-start">
                            <MapPin className="h-4 w-4 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                            Property No. 05, Street No. 08,
                            Mandi Sheikhan, Morr Aminabad,
                            Gujranwala.
                            <br />
                          </p>
                          
                          <p className="flex items-center">
                            <Mail className="h-4 w-4 text-gray-400 mr-2" />
                            appraisals786@gmail.com
                          </p>
                          <p className="flex items-center">
                            <Clock className="h-4 w-4 text-gray-400 mr-2" />
                            Mon-Fri: 9:00 AM - 6:00 PM
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>










                
              </div>
            </div>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

            {/* Company Info */}
            <div>
              <h3 className="text-2xl font-serif font-black text-green-400 mb-4">
                M/s Appraisals
              </h3>
              <p className="text-gray-400 font-sans mb-4">
                Providing accurate, reliable, and professional property and asset
                evaluation services with integrity, expertise, and industry compliance.
              </p>
              <div className="text-sm text-gray-400 font-sans">
                <p>Professional Property & Asset Evaluation Services</p>
                <p>Trusted by Individuals, Businesses & Government Entities</p>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 font-sans">
                <li>
                  <Link href="/services/property-evaluation" className="hover:text-green-400 transition-colors">
                    Property Evaluation
                  </Link>
                </li>
                <li>
                  <Link href="/services/project-assessment" className="hover:text-green-400 transition-colors">
                    Project Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/services/machinery-valuation" className="hover:text-green-400 transition-colors">
                    Machinery Valuation
                  </Link>
                </li>
                <li>
                  <Link href="/services/financial-analysis" className="hover:text-green-400 transition-colors">
                    Financial & Risk Analysis
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 font-sans">
                <li>
                  <Link href="/about" className="hover:text-green-400 transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/about#mission" className="hover:text-green-400 transition-colors">
                    Mission & Vision
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-green-400 transition-colors">
                    Our Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-green-400 transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-serif font-bold mb-4">Contact Info</h4>
              <div className="space-y-2 text-gray-400 font-sans">
                <p>📧 appraisals786@gmail.com</p>
                <p>📞 042-35709939, 042-35709807</p>
                <p>📱 0325-4820000</p>
                <p>
                  📍 Head Office: 1st Floor, Building #99, Block K, Phase 1C,
                  Near PTCL Office, DHA, Lahore.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-sans">
              © {new Date().getFullYear()} M/s Appraisals. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
