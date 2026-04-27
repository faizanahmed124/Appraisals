"use client"

import useEmblaCarousel from "embla-carousel-react"
import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const values = [
  {
    title: "PAKISTAN BANKS' AsSOCIATION (PBA)",
    desc: "We operate with transparency and highest ethical standards.",
    image:
      "https://propakistani.pk/wp-content/uploads/2024/10/PBA.png",
  },
  {
    title: "BANKING SECTORS LISTED BY THE STATE BANK OF PAKISTAN (SBР)",
    desc: "Continuous improvement and quality service delivery.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJAb7Dx1hq8nRjbyicGyDIQnfm7NfywdzMSw&s",
  },
  {
    title: "THE PAKISTAN ENGINEERING COUNCIL (PЕC)",
    desc: "Client success remains our top priority.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFq6E01Y-U70PWTLCfXk_N-tQ867_wLEJyfg&s",
  },
  {
    title: "ALL LEASING COMPANIES (NBFI & MODARABA)",
    desc: "Building long-term trusted relationships.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm5JTuX5uxw5lFeCES7G_X-271q3XcfViEjg&s",
  },
  {
    title: "PAKISTAN COUNCIL OF ARCHITECTS AND TOWN PLANNERS(PCAТР)",
    desc: "Using modern tools for accurate evaluations.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlM31rOJESK9NNISQPmAwe4XmAEZBUFOmeyQ&s",
  },
 
 
]

export default function ValuesCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  })

  // ✅ Auto sliding
  useEffect(() => {
    if (!emblaApi) return

    const interval = setInterval(() => {
      emblaApi.scrollNext()
    }, 3000) // Change slide every 30 seconds

    return () => clearInterval(interval)
  }, [emblaApi])

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex gap-6">
        {values.map((value, index) => (
          <div
            key={index}
            className="min-w-[280px] md:min-w-[320px]"
          >
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full">

              {/* IMAGE */}
              <img
                src={value.image}
                alt={value.title}
                className="w-full h-32 object-cover"
              />

              {/* TITLE */}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-xl font-serif font-bold">
                  {value.title}
                </CardTitle>
              </CardHeader>

              {/* DESCRIPTION */}
              <CardContent>
                <p className="text-gray-700 font-sans text-center">
                  {value.desc}
                </p>
              </CardContent>

            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}