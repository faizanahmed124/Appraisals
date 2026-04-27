import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ArrowRight, Shield, TrendingUp, Users, CheckCircle, Star } from "lucide-react"
import Navigation from "@/components/navigation"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-2xl  font-black text-gray-500 mb-3">Established since 1997</h2>
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Independent Evaluation <span className="text-green-700"> You Can Trust </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Evaluation , Stock Inspection, Income Estimation & Maccadum Search Report   SECP  FBR Market checking & Cheching of Personal Assets &  Expenses of People Approved by PBA (Panel | , || , |||) NAB ,KAPRA , SBP, PCATP, PEC , NBFI Leasing Company,  FI & Banking Courts 
            </p>
            <h2 className="text-4xl  font-bold font-black text-gray-900 mb-3">No limit / Any Amount Company</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg">
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 text-lg bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-black text-gray-900 mb-6">Who We Are</h2>
              <p className="text-lg text-gray-600 mb-6 font-sans leading-relaxed">
              M/s Appraisals is a trusted evaluation firm providing accurate and reliable property and asset appraisal services across agricultural, residential, commercial, industrial, 
              and government sectors. Led by experienced engineers and sector specialists, the company delivers precise valuations
               using modern technologies, market analysis, and industry best practices.
              </p>
              <p className="text-lg text-gray-600 mb-8 font-sans leading-relaxed">
              “Delivering accurate, technology-driven evaluations with professional integrity to
               maximize asset value and support informed decision-making.”
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-green-600">28+</div>
                  <div className="text-sm text-gray-600 font-sans">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-green-600">4000+</div>
                  <div className="text-sm text-gray-600 font-sans">Total Evaluations Every Year</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-green-600">4000+</div>
                  <div className="text-sm text-gray-600 font-sans">Satisfied Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://i.pinimg.com/1200x/53/9a/c3/539ac34671cc795e04470940e8a8bff1.jpg"
                alt="Professional financial advisors"
                className="rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose us Card  */}
      <section id="services" className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
        Why Choose Us?
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
        M/s Appraisals stands out as a reliable partner for accurate and
        professional evaluation services. Our commitment to quality,
        transparency, and client satisfaction ensures dependable results for
        every project.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Card 1 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Expert Team
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Highly qualified civil, mechanical, and electrical engineers with deep industry knowledge and practical experience.
          </p>
        </CardContent>
      </Card>

      {/* Card 2 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="h-8 w-8 text-amber-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Multi-Sector Expertise
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Specialized evaluations for residential, commercial, industrial, and government sector projects.
          </p>
        </CardContent>
      </Card>

      {/* Card 3 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Trusted by Diverse Clients
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Proven track record working with individuals, businesses, and government organizations.
          </p>
        </CardContent>
      </Card>

      {/* Card 4 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Advanced Technology
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Modern appraisal tools and digital evaluation methods ensure high accuracy, efficiency, and timely reporting.
          </p>
        </CardContent>
      </Card>

      {/* Card 5 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Ethical & Professional Standards
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Strict adherence to industry regulations, transparency, and professional ethics in every evaluation process.
          </p>
        </CardContent>
      </Card>

      {/* Card 6 */}
      <Card className="border-2 border-green-600 shadow-lg hover:shadow-xl transition-shadow">
        <CardHeader className="text-center pb-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="h-8 w-8 text-green-600" />
          </div>
          <CardTitle className="text-xl font-serif font-bold">
            Comprehensive Reporting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 font-sans text-center">
            Detailed evaluation reports with clear insights and strategic recommendations to maximize asset value.
          </p>
        </CardContent>
      </Card>

    </div>
  </div>
</section>

     {/* Our SOPs */}
<section id="sops" className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
        Our SOPs
      </h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
        Our Standard Operating Procedures ensure a structured, transparent,
        and efficient evaluation process from request initiation to final reporting.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      
      {/* SOP Points */}
      <div>
        <div className="space-y-6">

          <div className="flex items-start space-x-4">
            <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                Request & Documentation
              </h3>
              <p className="text-gray-600 font-sans">
                Receiving evaluation requests and collecting required legal and technical documents.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                Technical Assessment
              </h3>
              <p className="text-gray-600 font-sans">
                Assigning specialized engineers to analyze assets based on type and condition.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                Site Inspection & Verification
              </h3>
              <p className="text-gray-600 font-sans">
                Conducting on-site visits, physical verification, and operational assessment.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <CheckCircle className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                Final Evaluation & Reporting
              </h3>
              <p className="text-gray-600 font-sans">
                Determining market value and submitting comprehensive reports with recommendations.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* SOP Diagram Image */}
    <div>
  <img
    src="/images/flowchart.png"
    alt="Standard Operating Procedure Flowchart"
    className="rounded-lg"
  />
</div>

    </div>
  </div>
</section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              A professional appraisal process that combines expert analysis, advanced technology, and transparent communication to deliver accurate valuations and actionable insights.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                1
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Engagement & Assigment Initiation </h3>
              <p className="text-gray-600 font-sans">
                Issue engagement letter and agree on timelines & terms.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                2
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Regularity & Compilance Check</h3>
              <p className="text-gray-600 font-sans">
                Verify client requirements based on bank or institutional panel standards
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                3
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Data Collection & Documentation</h3>
              <p className="text-gray-600 font-sans">
                Obtain legal documents (ownership, registry, approvals) Collect financial and technical details of assets
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                4
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Site Inspection & Verification</h3>
              <p className="text-gray-600 font-sans">
                Regular monitoring, rebalancing, and reporting to ensure optimal performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Client Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
             Achievements of M/S Appraisals in evaluation across various sectors :
             </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "M/S Appraisals successfully valued the Pakistan Railway
                 Project, which involved assessing the tangible assets toprovide a comprehensive evaluation report."
                </p>
                <div className="flex items-center">
                  <img src="data:image/jpeg;base64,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" alt="Client" className="w-14 h-14 rounded-full mr-4" />
                  <div>
                    <div className="font-serif font-bold text-gray-900">Pakistan Railway Project</div>
                    
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "M/S Appraisals conducted a thorough evaluation of DHA's
properties and assets, including land, infrastructure, andreal estate, to determine its overall financial position andmarket value.
                </p>
                <div className="flex items-center">
                  <img src="data:image/jpeg;base64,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" alt="Client" className="w-14 h-14 rounded-full mr-4" />
                  <div>
                    <div className="font-serif font-bold text-gray-900">Evaluation of DHA (Defence Housing Authority)</div>
                    
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "  M/s Appraisals carried out a detailed evaluation of PIA,
                      including its fleet, routes, brand value, and operational assets, to determine its true value in the market."
                </p>
                <div className="flex items-center">
                  <img src="data:image/png;base64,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" alt="Client" className="w-14 h-14 rounded-full mr-4" />
                  <div>
                    <div className="font-serif font-bold text-gray-900">Evaluation of PIA (Pakistan International Airlines):</div>
                    
                  </div>
                </div>
              </CardContent>
            </Card>
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
            ))}
          </div>
          <p className="text-gray-600 font-sans mb-4 italic">
            "M/S Appraisals successfully valued under Enaara Developers project which is involved in processig the Commercial Land , Building , ( Apparments , Shops ) and other assets of the project."
          </p>
          <div className="flex items-center">
            <img src="data:image/png;base64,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" alt="client"   className="w-14 h-14 rounded-full mr-4" />
            <div>
              <div className="font-serif font-bold text-gray-900">Enaara Developers</div>
              
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
            ))}
          </div>
          <p className="text-gray-600 font-sans mb-4 italic">
            "M/S Appraisals successfully valued the   Flying Cement, which involved assessing the tangible assets toprovide a comprehensive evaluation report."
          </p>
          <div className="flex items-center">
           <img src="data:image/png;base64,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" alt="client"   className="w-16 h-16 rounded-full mr-4" />
            <div>
              <div className="font-serif font-bold text-gray-900">Flying Cement</div>
              
            </div>
          </div>
        </CardContent>
      </Card>
      <Card className="border-0 shadow-lg">
        <CardContent className="pt-6">
          <div className="flex items-center mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 text-amber-500 fill-current" />
            ))}
          </div>
          <p className="text-gray-600 font-sans mb-4 italic">
            "M/S Appraisals successfully valued the Islamabad Marriott Hotel, which involved assessing the tangible assets toprovide a comprehensive evaluation report."
          </p>
          <div className="flex items-center">
<img src="https://media.licdn.com/dms/image/v2/C560BAQGVtBPYnX3c5g/company-logo_200_200/company-logo_200_200/0/1630652408374?e=2147483647&v=beta&t=sojzR05qdU-3wxV9StHKPLeXKEcsVFdQNKzW0CbYDFc" alt="client"   className="w-14 h-14 rounded-full mr-4" />
            <div>
              <div className="font-serif font-bold text-gray-900">Islamabad Marriott Hotel</div>
              
            </div>
          </div>
        </CardContent>
      </Card>
          </div>
        </div>
      </section>

      {/* Plans & Fees */}
      {/* <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Plans & Fees Overview</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
            Transparent pricing structure designed to align our success with yours.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 border-gray-200 hover:border-green-600 transition-colors">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-serif font-bold">Essential</CardTitle>
                <CardDescription className="font-sans">For growing portfolios</CardDescription>
                <div className="text-4xl font-serif font-black text-green-600 mt-4">2.5%</div>
                <div className="text-sm text-gray-600 font-sans">Annual management fee</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Minimum investment: ₹25 Lakhs
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Quarterly portfolio reviews
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Online portfolio access
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Email support
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-600 relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-amber-500">Most Popular</Badge>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-serif font-bold">Premium</CardTitle>
                <CardDescription className="font-sans">For serious investors</CardDescription>
                <div className="text-4xl font-serif font-black text-green-600 mt-4">2.0%</div>
                <div className="text-sm text-gray-600 font-sans">Annual management fee</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Minimum investment: ₹50 Lakhs
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Monthly portfolio reviews
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Dedicated relationship manager
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Priority phone support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Tax optimization strategies
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">Get Started</Button>
              </CardContent>
            </Card>

            <Card className="border-2 border-gray-200 hover:border-green-600 transition-colors">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-serif font-bold">Elite</CardTitle>
                <CardDescription className="font-sans">For high net worth individuals</CardDescription>
                <div className="text-4xl font-serif font-black text-green-600 mt-4">1.5%</div>
                <div className="text-sm text-gray-600 font-sans">Annual management fee</div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 font-sans">
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Minimum investment: ₹1 Crore
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Weekly portfolio monitoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Senior portfolio manager
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    24/7 concierge support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Estate planning assistance
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                    Alternative investments access
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-green-600 hover:bg-green-700">Get Started</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section> */}

      {/* FAQs */}
      <section className="py-20 bg-white">
  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    
    <div className="text-center mb-16">
      <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
        Frequently Asked Questions
      </h2>

      <p className="text-xl text-gray-600 font-sans">
        Find answers to common questions about our appraisal, valuation, and consultancy services.
      </p>
    </div>

    <Accordion type="single" collapsible className="space-y-4">

      {/* FAQ 1 */}
      <AccordionItem value="item-1" className="border border-gray-200 rounded-lg px-6">
        <AccordionTrigger className="text-left font-serif font-bold text-gray-900 hover:text-green-600">
          What types of valuation services do you provide?
        </AccordionTrigger>

        <AccordionContent className="text-gray-600 font-sans">
          We provide comprehensive valuation services including land and building valuation,
          commercial and residential property assessment, plant & machinery valuation,
          business evaluation, stock and inventory assessment, and project feasibility analysis.
        </AccordionContent>
      </AccordionItem>

      {/* FAQ 2 */}
      <AccordionItem value="item-2" className="border border-gray-200 rounded-lg px-6">
        <AccordionTrigger className="text-left font-serif font-bold text-gray-900 hover:text-green-600">
          How long does a valuation process take?
        </AccordionTrigger>

        <AccordionContent className="text-gray-600 font-sans">
          The timeline depends on the complexity and type of asset being evaluated.
          Most standard property valuations are completed within 3–5 working days,
          while large industrial or project evaluations may require additional time
          for detailed analysis and reporting.
        </AccordionContent>
      </AccordionItem>

      {/* FAQ 3 */}
      <AccordionItem value="item-3" className="border border-gray-200 rounded-lg px-6">
        <AccordionTrigger className="text-left font-serif font-bold text-gray-900 hover:text-green-600">
          Are your valuation reports acceptable for banks and government institutions?
        </AccordionTrigger>

        <AccordionContent className="text-gray-600 font-sans">
          Yes. Our reports follow professional standards and industry regulations,
          making them suitable for banking purposes, financial institutions,
          legal documentation, audits, and government sector requirements.
        </AccordionContent>
      </AccordionItem>

      {/* FAQ 4 */}
      <AccordionItem value="item-4" className="border border-gray-200 rounded-lg px-6">
        <AccordionTrigger className="text-left font-serif font-bold text-gray-900 hover:text-green-600">
          What factors are considered during an appraisal?
        </AccordionTrigger>

        <AccordionContent className="text-gray-600 font-sans">
          Our evaluations consider market trends, location value, asset condition,
          depreciation, demand analysis, comparative market data, future projections,
          regulatory policies, and overall financial risk assessment to ensure
          accurate and reliable results.
        </AccordionContent>
      </AccordionItem>

      {/* FAQ 5 */}
      <AccordionItem value="item-5" className="border border-gray-200 rounded-lg px-6">
        <AccordionTrigger className="text-left font-serif font-bold text-gray-900 hover:text-green-600">
          How can I schedule a consultation or request a valuation?
        </AccordionTrigger>

        <AccordionContent className="text-gray-600 font-sans">
          You can schedule a consultation through our website form, call our office
          directly, or email us with your requirements. Our team will review your
          request and arrange a consultation at your convenience.
        </AccordionContent>
      </AccordionItem>

    </Accordion>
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
