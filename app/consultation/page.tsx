import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Clock, Phone, Mail, MapPin, CheckCircle, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* HERO */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
            Schedule Your <span className="text-green-600">Consultation</span>
          </h1>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
            Get professional guidance for property valuation, asset appraisal,
            and business evaluation services. Our certified experts provide
            accurate, transparent, and industry-compliant consultancy solutions.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12">
          {/* FORM */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-3xl font-serif font-bold">
                Book Your Consultation
              </CardTitle>

              <p className="text-gray-600 font-sans">
                Fill out the form and our team will contact you within 24 hours.
              </p>
            </CardHeader>

            <CardContent>
              <form className="space-y-6">
                {/* Name */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label>First Name *</Label>
                    <Input placeholder="Enter first name" required />
                  </div>
                  <div>
                    <Label>Last Name *</Label>
                    <Input placeholder="Enter last name" required />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <Label>Email *</Label>
                  <Input type="email" placeholder="Enter email" required />
                </div>

                {/* Phone */}
                <div>
                  <Label>Phone *</Label>
                  <Input placeholder="0300 0000000" required />
                </div>

                {/* Service */}
                <div>
                  <Label>Service Required</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="property">
                        Property Valuation
                      </SelectItem>
                      <SelectItem value="business">
                        Business Evaluation
                      </SelectItem>
                      <SelectItem value="asset">
                        Asset Appraisal
                      </SelectItem>
                      <SelectItem value="machinery">
                        Plant & Machinery Valuation
                      </SelectItem>
                      <SelectItem value="consultancy">
                        General Consultancy
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Meeting */}
                <div>
                  <Label>Meeting Preference</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select meeting type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="office">
                        Office Visit (Lahore)
                      </SelectItem>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="phone">Phone Call</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Message */}
                <div>
                  <Label>Additional Information</Label>
                  <Textarea
                    rows={4}
                    placeholder="Describe your valuation or consultancy requirements..."
                  />
                </div>

                {/* Terms */}
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the{" "}
                    <Link href="/privacy" className="text-green-600">
                      Privacy Policy
                    </Link>
                  </Label>
                </div>

                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 text-lg">
                  Schedule Consultation
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* RIGHT SIDE */}
          <div className="space-y-8">
            {/* What to Expect */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-serif font-bold">
                  What to Expect
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                {[
                  "Detailed assessment of your valuation requirements",
                  "Professional and certified appraisal process",
                  "Transparent reporting and expert recommendations",
                ].map((text, i) => (
                  <div key={i} className="flex space-x-4">
                    <CheckCircle className="text-green-600 mt-1" />
                    <p className="text-gray-600">{text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* CONTACT INFO */}
            <Card className="shadow-lg border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-serif font-bold">
                  Contact Information
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex space-x-4">
                  <Phone className="text-green-600" />
                  <div>
                    <p>042-35709939, 35709807</p>
                    <p>03084617881</p>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Mail className="text-green-600" />
                  <p>appraisals786@gmail.com</p>
                </div>

                <div className="flex space-x-4">
                  <MapPin className="text-green-600" />
                  <p>
                    1st Floor, Building #99, Block K, Phase 1C,
                    Near PTCL Office, DHA, Lahore
                  </p>
                </div>

                <div className="flex space-x-4">
                  <Clock className="text-green-600" />
                  <p>Mon – Sat : 9 AM – 6 PM</p>
                </div>
              </CardContent>
            </Card>

            {/* WHY CHOOSE */}
            <Card className="bg-gradient-to-br from-green-50 to-gray-50 border-0 shadow-lg">
              <CardContent className="pt-6 text-center space-y-4">
                <TrendingUp className="mx-auto text-green-600 h-12 w-12" />
                <h3 className="text-xl font-serif font-bold">
                  Why Choose Us?
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-2xl font-black text-green-600">10+</p>
                    <p className="text-sm text-gray-600">Years Experience</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-green-600">500+</p>
                    <p className="text-sm text-gray-600">Projects Completed</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-green-600">300+</p>
                    <p className="text-sm text-gray-600">Satisfied Clients</p>
                  </div>
                  <div>
                    <p className="text-2xl font-black text-green-600">100%</p>
                    <p className="text-sm text-gray-600">Professional Reports</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Appraisals & Consultancy Services. All
          Rights Reserved.
        </p>
      </footer>
    </div>
  )
}