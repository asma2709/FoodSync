import { ArrowLeft, Layers } from 'lucide-react'
import { Navbar } from '../components/layout/Navbar'
import { Footer } from '../components/layout/Footer'
import { Button } from '../components/common/Button'
import { Badge } from '../components/common/Badge'

export function ComingSoonPage({ title, description }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F8F8]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="max-w-lg w-full rounded-3xl border border-[#E9E9EB] bg-white p-8 sm:p-10 text-center shadow-sm">
          <Badge tone="orange" className="mb-4">
            <Layers className="h-3.5 w-3.5" />
            FoodSync Platform
          </Badge>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#282C3F]">
            {title}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#686B78]">
            {description}
          </p>
          <div className="mt-7 flex justify-center">
            <Button variant="primary" size="md" to="/">
              <ArrowLeft className="h-4 w-4" />
              Back to Landing Page
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
