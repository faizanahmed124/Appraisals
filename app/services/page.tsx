import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, TrendingUp, Users, Calculator, ArrowRight, CheckCircle, Target, PieChart } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
 const services = [
  {
    slug: "real-estate-valuation",
    title: "Real Estate Valuation",
    description: "Residential Property Valuation (houses, apartments, plots).",
    icon: PieChart,
    color: "green",
    features: [
      "Commercial Property Valuation (offices, plazas, shops)",
      "Industrial Property Valuation (factories, warehouses)",
      "Agricultural Land Valuation",
      "Rental Value Assessment",
      "Market Value & Forced Sale Value (FSV)",
      "Project Feasibility & Development Appraisal",
    ],
    minInvestment: "₹25 Lakhs",
    managementFee: "1.5% - 2.5%",
  },
  {
    slug: "plant-machinery-valuation",
    title: "Plant & Machinery Valuation",
    description: "Comprehensive evaluation of plant and machinery assets for investment and financing purposes.",
    icon: Target,
    color: "green",
    features: [
      "Industrial Machinery Valuation",
      "Manufacturing Equipment Assessment",
      "Power Plant & Heavy Equipment Valuation",
      "Imported Machinery Assessment",
      "Insurance Valuation for Machinery",
      "Scrap Value Estimation",
      "Remaining Useful Life (RUL) Analysis",
    ],
    minInvestment: "₹10 Lakhs",
    managementFee: "Consultation Based",
  },
  {
    slug: "business-valuation",
    title: "Business Valuation",
    description: "Thorough evaluation of your business to optimize your investment strategy.",
    icon: Shield,
    color: "green",
    features: [
      "Startup Valuation",
      "SME & Corporate Business Valuation",
      "Mergers & Acquisitions (M&A) Valuation",
      "Financial Reporting Valuation (IFRS compliant)",
      "Goodwill & Intangible Asset Valuation",
      "Investment & Equity Valuation",
      "Exit Strategy Valuation",
    ],
    minInvestment: "₹5 Lakhs",
    managementFee: "₹25,000 - ₹50,000",
  },
  {
    slug: "asset-valuation",
    title: "Asset Valuation",
    description: "Accurate valuation of fixed and intangible assets for reporting, financing, and strategic decisions.",
    icon: Calculator,
    color: "green",
    features: [
      "Fixed Asset Valuation",
      "Inventory / Stock Valuation",
      "Furniture, Fixtures & Equipment (FF&E) Valuation",
      "IT Equipment & Technology Assets",
      "Infrastructure & Utilities Assets",
      "Intangible Assets (Brand, Patents, Licenses)",
    ],
    minInvestment: "₹15 Lakhs",
    managementFee: "0.5% - 1.0%",
  },
  {
    slug: "financial-compliance-valuation",
    title: "Financial & Compliance Valuation",
    description: "Regulatory and compliance-focused valuations for banks, auditors, tax authorities, and Islamic finance.",
    icon: PieChart,
    color: "green",
    features: [
      "Bank Loan & Mortgage Valuation",
      "Collateral Valuation for Financing",
      "Taxation & Regulatory Valuation",
      "Audit Support Valuation Reports",
      "IFRS / IAS Compliant Valuations",
      "Zakat & Wealth Assessment Valuation",
    ],
    minInvestment: "₹10 Lakhs",
    managementFee: "Consultation Based",
  },
  {
    slug: "insurance-valuation",
    title: "Insurance Valuation Services",
    description: "Specialized valuations supporting insurance coverage decisions, claims verification, and risk assessment.",
    icon: Target,
    color: "green",
    features: [
      "Insurance Coverage Valuation",
      "Replacement Cost Assessment",
      "Risk Assessment Reports",
      "Claims Verification & Loss Assessment",
    ],
    minInvestment: "₹5 Lakhs",
    managementFee: "₹25,000 - ₹50,000",
  },
  {
    slug: "feasibility-advisory",
    title: "Feasibility & Advisory Services",
    description: "Data-driven feasibility and advisory support to help clients make confident investment and business decisions.",
    icon: Shield,
    color: "green",
    features: [
      "Investment Feasibility Studies",
      "Cost-Benefit Analysis",
      "Financial Modeling",
      "Market Research & Industry Analysis",
      "Risk Assessment & Mitigation Planning",
    ],
    minInvestment: "₹15 Lakhs",
    managementFee: "0.5% - 1.0%",
  },
  {
    slug: "specialized-valuation",
    title: "Specialized Valuation Services",
    description: "Niche valuations for complex sectors including construction, energy, mining, hospitality, and logistics.",
    icon: Calculator,
    color: "green",
    features: [
      "Project Valuation (Construction & Infrastructure)",
      "Mining & Natural Resources Valuation",
      "Energy Sector Valuation (Oil, Gas, Power)",
      "Hospitality & Hotel Valuation",
      "Logistics & Fleet Valuation",
    ],
    minInvestment: "₹25 Lakhs",
    managementFee: "1.5% - 2.5%",
  },
  {
    slug: "legal-dispute-support",
    title: "Legal & Dispute Support",
    description: "Court-admissible valuation reports prepared by qualified experts for legal and arbitration proceedings.",
    icon: PieChart,
    color: "green",
    features: [
      "Litigation Support Valuation",
      "Arbitration & Dispute Resolution Reports",
      "Court-Admissible Valuation Reports",
      "Expert Witness Services",
    ],
    minInvestment: "₹10 Lakhs",
    managementFee: "Consultation Based",
  },
  {
    slug: "due-diligence",
    title: "Due Diligence Services",
    description: "Independent pre-investment and asset verification services to identify risks before commitment.",
    icon: Target,
    color: "green",
    features: [
      "Pre-Investment Due Diligence",
      "Asset Verification & Inspection",
      "Financial & Operational Review",
      "Risk Identification & Reporting",
    ],
    minInvestment: "₹5 Lakhs",
    managementFee: "₹25,000 - ₹50,000",
  },
   {
    slug: "Technology & Digital Asset Valuation",
    title: "Technology & Digital Asset Valuation",
    description: "Specialized valuations for technology and digital assets.",
    icon: Target,
    color: "green",
    features: [
      "Data & Analytics Assets Valuation",
      "Machinery Assets Valuation",
      "Financial valuation of business ",
      "Growth and Risk Management Valuation ",
    ],
    minInvestment: "₹5 Lakhs",
    managementFee: "₹25,000 - ₹50,000",
  },
   {
    slug: "Infrastructure & Public Sector Valuation",
    title: "Infrastructure & Public Sector Valuation",
    description: "Specialized valuations for infrastructure and public sector assets.",
    icon: Target,
    color: "green",
    features: [
      "Public-Private Partnership (PPP) Valuation",
      "Government Asset Valuation",
      "Infrastructure Project Valuation",
      "Public Sector Asset Management",
    ],
    minInvestment: "₹5 Lakhs",
    managementFee: "₹25,000 - ₹50,000",
  },
]

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Our <span className="text-green-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Comprehensive investment and wealth management services designed to help you achieve your financial goals
              with confidence and peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 ">
            {services.map((service) => {
              const IconComponent = service.icon
              const bgColor = service.color === "green" ? "bg-green-100" : "bg-green-100"
              const textColor = service.color === "green" ? "text-green-600" : "text-green-600"
              const borderColor = service.color === "green" ? "border-green-600" : "border-green-600"

              return (
                <Card key={service.slug} className="border-1 border-green-400 shadow-xl hover:shadow-2xl transition-shadow">
                  <CardHeader className="pb-4">
                    
                    <CardTitle className="text-2xl font-serif font-bold text-gray-900">{service.title}</CardTitle>
                    <p className="text-gray-600 font-sans leading-relaxed">{service.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-serif font-bold text-gray-900">Key Features:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center font-sans text-gray-600">
                            <CheckCircle className="h-4 w-4 text-green-600 mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
{/* 
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                      <div>
                        <p className="text-sm text-gray-500 font-sans">Minimum Investment</p>
                        <p className="font-serif font-bold text-gray-900">{service.minInvestment}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500 font-sans">Fee Structure</p>
                        <p className="font-serif font-bold text-gray-900">{service.managementFee}</p>
                      </div>
                    </div> */}

                    <Link href={`/services/${service.slug}`}>
                      {/* <Button
                        className={`w-full ${borderColor} ${textColor} hover:bg-green-50 bg-transparent`}
                        variant="outline"
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button> */}
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="py-20 bg-gray-50 ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Why Choose Our Services?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              We combine decades of experience with cutting-edge technology to deliver exceptional results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 border-green-500 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <TrendingUp className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Expert Team & Specialized Professionals</h3>
                <p className="text-gray-600 font-sans">
                  Our evaluations are conducted by highly qualified civil, mechanical, and electrical engineers with deep industry knowledge and practical experience.
                </p>
              </CardContent>
            </Card>

            <Card className=" border-2 border-green-500 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <Users className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Accuracy, Transparency & Compliance</h3>
                <p className="text-gray-600 font-sans">
                  We follow strict professional standards, industry regulations, and ethical practices to ensure reliable and transparent appraisal reports.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-green-500 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <Shield className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">Technology-Driven & Client-Focused Approach</h3>
                <p className="text-gray-600 font-sans">
                  By integrating modern appraisal tools and market analytics, we deliver efficient, data-driven evaluations tailored to client needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">Our Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              A systematic approach to understanding your needs and delivering exceptional results.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                1
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Initial Consultation</h3>
              <p className="text-gray-600 font-sans">
               Understanding client objectives, asset details, and evaluation scope to define a clear assessment strategy.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                2
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Data Collection & Site Inspection
</h3>
              <p className="text-gray-600 font-sans">
                Conducting physical inspections, gathering technical data, market information, and relevant documentation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                3
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Technical Evaluation & Market Analysis</h3>
              <p className="text-gray-600 font-sans">
                EPerforming detailed valuation using comparative analysis, depreciation assessment, financial review, and market trend evaluation.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-serif font-black">
                4
              </div>
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">Comprehensive Reporting & Recommendations</h3>
              <p className="text-gray-600 font-sans">
                Delivering a clear, structured report with valuation results, risk analysis, and strategic recommendations for asset optimization.
              </p>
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
          <p>📱 0308-4617881</p>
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
