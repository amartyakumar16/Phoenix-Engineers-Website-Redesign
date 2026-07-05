// Case studies — PRD §6.4 / §10.3. Copy from the Inner Pages prototype.
export const projects = [
  {
    id: 'tata-steel',
    client: 'Tata Steel',
    industry: 'Steel & Metals',
    tags: ['Hydrant', 'LHS'],
    image: '/img/proj-furnace.png',
    result: 'Hydrant network & linear heat sensing retrofit — Jamshedpur works.',
  },
  {
    id: 'jindal',
    client: 'Jindal Steel & Power',
    industry: 'Steel & Metals',
    tags: ['Water Spray'],
    image: '/img/proj-spray.png',
    result: 'MVWS deluge protection for conveyor & cable galleries — Barbil.',
  },
  {
    id: 'lnt',
    client: 'Larsen & Toubro',
    industry: 'Infrastructure',
    tags: ['Detection', 'Alarm'],
    image: '/img/proj-radar.png',
    result: 'Addressable fire alarm & PA package for project site facilities.',
  },
  {
    id: 'adani-power',
    client: 'Adani Power',
    industry: 'Power & Energy',
    tags: ['NIFPS'],
    image: '/img/gal-gear.png',
    result: 'Nitrogen injection fire prevention for oil-filled transformers.',
  },
  {
    id: 'hindalco',
    client: 'Hindalco',
    industry: 'Manufacturing',
    tags: ['Sprinkler', 'Pump Room'],
    image: '/img/gal-sprinkler.png',
    result: 'Sprinkler coverage & fire pump house for warehouse block.',
  },
  {
    id: 'multi-site-amc',
    client: 'Multi-site AMC',
    industry: 'Multi-industry',
    tags: ['Extinguishers', 'AMC'],
    image: '/img/gal-extinguishers.png',
    result: 'Over one million portable extinguishers supplied, installed & refilled.',
  },
]

export const caseStudy = {
  eyebrow: 'CASE STUDY',
  title: 'Steel plant, live conveyors, zero shutdown days.',
  steps: [
    { n: '1', title: 'The problem', body: "Kilometres of coal conveyor galleries with no detection — a belt fire would run the gallery's length before anyone knew." },
    { n: '2', title: 'The Phoenix answer', body: 'Fibre-optic linear heat sensing along every belt, zoned MVWS deluge triggered automatically — installed during running operations, night shifts only.' },
    { n: '3', title: 'The result', body: 'Full gallery coverage commissioned with zero production days lost — now under Phoenix AMC with quarterly full-flow testing.' },
  ],
  stats: [
    { value: '4.2', unit: 'km', label: 'LHS cable laid' },
    { value: '14', unit: '', label: 'Deluge zones' },
    { value: '0', unit: '', label: 'Shutdown days' },
  ],
}
