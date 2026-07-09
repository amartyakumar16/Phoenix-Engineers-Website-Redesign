// 18 systems / 5 families — PRD §3 / §6.3. Data pulled from the design prototype (CATS).
export const productFamilies = [
  {
    id: 'water-based',
    name: 'Water-Based Systems',
    icon: '/img/cat-water.png',
    blurb:
      'The backbone of industrial fire protection — pumps, mains and discharge systems sized by hydraulic calculation to your hazard class.',
  },
  {
    id: 'gas-special',
    name: 'Gas & Special Suppression',
    icon: '/img/cat-gas.png',
    blurb:
      'Clean, residue-free suppression for spaces where water is the wrong answer — electrical, electronics and high-value assets.',
  },
  {
    id: 'detection-alarm',
    name: 'Detection & Alarm',
    icon: '/img/cat-detection.png',
    blurb:
      'Seconds matter. Addressable detection and voice alarm that locate the event and move people before it grows.',
  },
  {
    id: 'security-automation',
    name: 'Security & Automation',
    icon: '/img/cat-security.png',
    blurb:
      'One contractor for life safety and site security — surveillance, access and plant automation on shared infrastructure.',
  },
  {
    id: 'industrial-utilities',
    name: 'Industrial Utilities',
    icon: '/img/cat-utilities.png',
    blurb: 'Supporting systems that keep working environments safe, cool and breathable.',
  },
]

export const products = [
  // Water-Based (6)
  { slug: 'fire-pump-room', code: 'WB-01', name: 'Fire Pump Room', family: 'water-based', summary: 'Main, jockey and diesel standby pumps with controllers, engineered as one package.' },
  { slug: 'fire-hydrant-system', code: 'WB-02', name: 'Fire Hydrant System', family: 'water-based', summary: 'Yard and wet-riser hydrant networks with hose stations across the facility.' },
  { slug: 'sprinkler-system', code: 'WB-03', name: 'Sprinkler System', family: 'water-based', summary: 'Automatic sprinklers for warehouses, plant rooms and occupied buildings.' },
  { slug: 'water-spray-mvws', code: 'WB-04', name: 'Water Spray (MVWS/HVWS)', family: 'water-based', summary: 'Deluge protection for transformers, conveyors and cable galleries.' },
  { slug: 'water-mist-system', code: 'WB-05', name: 'Water Mist System', family: 'water-based', summary: 'High-pressure mist for sensitive areas where water damage must stay minimal.' },
  { slug: 'foam-flooding-system', code: 'WB-06', name: 'Foam Flooding System', family: 'water-based', summary: 'Foam concentrate systems for fuel storage, dip tanks and flammable liquids.' },
  // Gas & Special (4)
  { slug: 'co2-flooding-system', code: 'GS-01', name: 'CO2 Flooding System', family: 'gas-special', summary: 'Total-flooding carbon dioxide for turbine enclosures and electrical rooms.' },
  { slug: 'clean-agent-system', code: 'GS-02', name: 'Clean Agent System', family: 'gas-special', summary: 'FM-200 / Novec-type agents for server rooms, control rooms and archives.' },
  { slug: 'nitrogen-injection-nifps', code: 'GS-03', name: 'Nitrogen Injection (NIFPS)', family: 'gas-special', summary: 'Transformer fire prevention and explosion protection per CBIP guidelines.' },
  { slug: 'portable-fire-extinguishers', code: 'GS-04', name: 'Portable Fire Extinguishers', family: 'gas-special', summary: 'Supply, installation and refilling — over one million serviced to date.' },
  // Detection & Alarm (3)
  { slug: 'addressable-fire-alarm', code: 'DA-01', name: 'Addressable Fire Alarm', family: 'detection-alarm', summary: 'Intelligent panels, detectors and sounders with device-level identification.' },
  { slug: 'optical-fiber-lhs', code: 'DA-02', name: 'Optical Fiber LHS', family: 'detection-alarm', summary: 'Linear heat sensing along conveyors, cable trays and tunnels.' },
  { slug: 'public-address-system', code: 'DA-03', name: 'Public Address System', family: 'detection-alarm', summary: 'Zoned voice evacuation and paging integrated with the alarm panel.' },
  // Security & Automation (3)
  { slug: 'cctv-access-control', code: 'SA-01', name: 'CCTV & Access Control', family: 'security-automation', summary: 'IP surveillance, recording and controlled entry for plants and offices.' },
  { slug: 'industrial-automation', code: 'SA-02', name: 'Industrial Automation', family: 'security-automation', summary: 'PLC/SCADA integration for utilities, pump houses and safety interlocks.' },
  { slug: 'iot-solutions', code: 'SA-03', name: 'IoT Solutions', family: 'security-automation', summary: 'Remote monitoring of pump status, tank levels and system health.' },
  // Industrial Utilities (2)
  { slug: 'hvac', code: 'IU-01', name: 'HVAC', family: 'industrial-utilities', summary: 'Heating, ventilation and air conditioning for industrial and commercial spaces.' },
  { slug: 'dust-suppression-system', code: 'IU-02', name: 'Dust Suppression System', family: 'industrial-utilities', summary: 'Fog and sprinkler-based dust control for material handling and crushers.' },
]

export const familyById = (id) => productFamilies.find((f) => f.id === id)
export const productsByFamily = (id) => products.filter((p) => p.family === id)
export const productBySlug = (slug) => products.find((p) => p.slug === slug)
