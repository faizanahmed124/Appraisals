import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ValuesCarousel from "@/components/values-carousel"
import { CheckCircle, Award, Shield, Target } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              About <span className="text-green-700">APPRAISALS Evaluation Services</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto font-sans">
              Specialized expertise in government sector property
              evaluations and project assessments.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-black text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-700 mb-6 font-sans leading-relaxed">
                 M/s Appraisals is a renowned and trusted entity dedicated to providing accurate and
reliable evaluation services across diverse sectors. With a commitment to upholding
professional standards and ensuring client satisfaction, we offer comprehensive
property evaluation services for residential, commercial, and industrial properties. Our
specialized expertise extends to government sector property evaluations and project
assessments.
              </p>
              <p className="text-lg text-gray-700 mb-6 font-sans leading-relaxed">
                Led by a team of highly qualified and experienced engineers with a deep understanding
of market dynamics, we provide tailored and insightful evaluations by employing
specialized professionals for different sectors, including civil engineers, mechanical
engineers, and electrical engineers. Our technology integration ensures efficiency and
accuracy, with the continuous adaptation of cutting-edge appraisal tools and
technologies.
              </p>
              <p className="text-lg text-gray-700 mb-8 font-sans leading-relaxed">
                M/s Appraisals excels in land, building, machinery, stocks, and inventory evaluation,
offering comprehensive financial analysis and risk assessments. Our evaluations factor
in market trends, demand dynamics, comparative analysis, future projections,
depreciation and amortization, technological relevance, employee expertise, exit
strategies, governmental policies, feedback from stakeholders, and contingency
planning.
              </p>
            </div>
            <div className="relative">
              <img
                src="/images/pms-img-1.jpg"
                alt="PMS Investment Services office"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
   <section className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
        Our Core Values
      </h2>
      <p className="text-xl text-gray-700 max-w-3xl mx-auto font-sans">
        The principles that guide every decision we make.
      </p>
    </div>

    <ValuesCarousel />
  </div>
</section>

      {/* Leadership Team */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-sans">
              Meet the experienced professionals who guide our investment strategies and client relationships.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                 src="/images/avatar/avatar3.jpg"
                  alt="Rajesh Mehta"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Mr. Mazhar Abbas Naqvi</h3>
                <p className="text-green-700 font-sans mb-4">Partner</p>
                <p className="text-gray-700 font-sans text-sm">
                  25+ years in investment management. Former VP at Goldman Sachs. CFA charterholder with expertise in
                  equity research and portfolio construction.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Mr. Haseeb Haider</h3>
                <p className="text-green-700 font-sans mb-4">Partner</p>
                <p className="text-gray-700 font-sans text-sm">
                  20+ years in asset management. Former fund manager at HDFC AMC. Specializes in risk management and
                  alternative investments.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar-girl.jpg"
                  alt="Priya Sharma"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Ms. Sabeen Yasir</h3>
                <p className="text-green-700 font-sans mb-4">Partner</p>
                <p className="text-gray-700 font-sans text-sm">
                  15+ years in equity research. Former analyst at Morgan Stanley. Expert in fundamental analysis and
                  sector rotation strategies.
                </p>
              </CardContent>
            </Card>
              <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar-girl.jpg"
                  alt="Priya Sharma"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Ms. Hurria  Yasir</h3>
                <p className="text-green-700 font-sans mb-4">Partner</p>
                <p className="text-gray-700 font-sans text-sm">
                  15+ years in equity research. Former analyst at Morgan Stanley. Expert in fundamental analysis and
                  sector rotation strategies.
                </p>
              </CardContent>
            </Card>


            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Choudhary Yasir Arfat</h3>
                <p className="text-green-700 font-sans mb-4">Chief Executive Officer</p>
                <p className="text-gray-700 font-sans text-sm">
                  20+ years in asset management. Former fund manager at HDFC AMC. Specializes in risk management and
                  alternative investments.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Mr. Ashraf Ali</h3>
                <p className="text-green-700 font-sans mb-4">General Manager</p>
                <p className="text-gray-700 font-sans text-sm">
                  20+ years in asset management. Former fund manager at HDFC AMC. Specializes in risk management and
                  alternative investments.
                </p>
              </CardContent>
            </Card>

                <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Mr. Usman Ashfaq Baig</h3>
                <p className="text-green-700 font-sans mb-4">Senior Surveyor</p>
                <p className="text-gray-700 font-sans text-sm">
                  20+ years in asset management. Former fund manager at HDFC AMC. Specializes in risk management and
                  alternative investments.
                </p>
              </CardContent>
            </Card>

                 <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Mr. Zaid Mehboob Ansari</h3>
                <p className="text-green-700 font-sans mb-4">Mechanical Engineer</p>
                <p className="text-gray-700 font-sans text-sm">
                  20+ years in asset management. Former fund manager at HDFC AMC. Specializes in risk management and
                  alternative investments.
                </p>
              </CardContent>
            </Card>
            
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Mission & Vision Statement:</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-sans">
             </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Deliver Accurate & Reliable Evaluations</h3>
                    <p className="text-gray-700 font-sans">
                     To provide precise, transparent, and dependable property and asset evaluation services across agricultural,  residential, commercial, industrial, and government sectors.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Maintain Professional & Ethical Standards</h3>
                    <p className="text-gray-700 font-sans">
                     To uphold the highest industry regulations, ethical practices, and professional integrity while ensuring complete client satisfaction.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Leverage Expertise & Technology</h3>
                    <p className="text-gray-700 font-sans">
                      To combine the knowledge of specialized engineers with advanced appraisal technologies for efficient and data-driven assessments.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Support Clients with Strategic Insights</h3>
                    <p className="text-gray-700 font-sans">
                      To empower individuals, businesses, and government entities through comprehensive financial analysis, risk assessment, and value optimization strategies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/pms-img-1.jpg"
                alt="Investment research and analysis"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Our Track Record</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-sans">
              Numbers that speak to our commitment to excellence and client success.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-green-700 mb-2">28+</div>
              <div className="text-gray-700 font-sans">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-green-700 mb-2">4000+</div>
              <div className="text-gray-700 font-sans">Assets Successfully Evaluated</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-green-700 mb-2">4000+</div>
              <div className="text-gray-700 font-sans">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-green-700 mb-2">100%</div>
              <div className="text-gray-700 font-sans">ACompliance & Reporting Accuracy </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* Footer */}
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
