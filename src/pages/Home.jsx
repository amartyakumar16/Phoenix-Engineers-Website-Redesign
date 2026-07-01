import { useEffect } from 'react'
import Hero from '../components/home/Hero.jsx'
import ClientStrip from '../components/home/ClientStrip.jsx'
import Certifications from '../components/home/Certifications.jsx'
import GalleryStrip from '../components/home/GalleryStrip.jsx'
import LiveSchematic from '../components/home/LiveSchematic.jsx'
import Process from '../components/home/Process.jsx'
import StatsBand from '../components/home/StatsBand.jsx'
import WhyPhoenix from '../components/home/WhyPhoenix.jsx'
import VideoSection from '../components/home/VideoSection.jsx'
import EmergencyBar from '../components/home/EmergencyBar.jsx'
import ProjectsPreview from '../components/home/ProjectsPreview.jsx'
import CaseStudy from '../components/home/CaseStudy.jsx'
import TestimonialsIndustries from '../components/home/TestimonialsIndustries.jsx'
import FAQSection from '../components/home/FAQSection.jsx'
import CTABand from '../components/ui/CTABand.jsx'

/** Section order matches Phoenix Homepage.dc.html exactly — PRD §5. */
export default function Home() {
  useEffect(() => {
    document.title = 'Phoenix Engineers — Fire protection, engineered end-to-end'
  }, [])
  return (
    <>
      <Hero />
      <ClientStrip />
      <Certifications />
      <GalleryStrip />
      <LiveSchematic />
      <Process />
      <StatsBand />
      <WhyPhoenix />
      <VideoSection />
      <EmergencyBar />
      <ProjectsPreview />
      <CaseStudy />
      <TestimonialsIndustries />
      <FAQSection />
      <CTABand />
    </>
  )
}
