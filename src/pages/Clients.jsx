import { useEffect } from 'react'
import ClientsHero from '../components/clients/ClientsHero.jsx'
import LogoWall from '../components/clients/LogoWall.jsx'
import JoinList from '../components/clients/JoinList.jsx'

/** Logo wall + AMC renewal proof — PRD §6.5. */
export default function Clients() {
  useEffect(() => { document.title = 'Clients — Phoenix Engineers' }, [])
  return (
    <>
      <ClientsHero />
      <LogoWall />
      <JoinList />
    </>
  )
}
