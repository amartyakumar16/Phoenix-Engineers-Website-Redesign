import { useEffect } from 'react'
import AboutHero from '../components/about/AboutHero.jsx'
import MissionQuality from '../components/about/MissionQuality.jsx'
import Timeline from '../components/about/Timeline.jsx'
import Values from '../components/about/Values.jsx'
import Standards from '../components/about/Standards.jsx'
import OneContractComparison from '../components/about/OneContractComparison.jsx'
import TeamOnSite from '../components/about/TeamOnSite.jsx'
import CareersTeaser from '../components/about/CareersTeaser.jsx'

/** Section order matches Phoenix Inner Pages.dc.html (About) — PRD §6.1. */
export default function About() {
  useEffect(() => { document.title = 'About — Phoenix Engineers' }, [])
  return (
    <>
      <AboutHero />
      <MissionQuality />
      <Timeline />
      <Values />
      <Standards />
      <OneContractComparison />
      <TeamOnSite />
      <CareersTeaser />
    </>
  )
}
