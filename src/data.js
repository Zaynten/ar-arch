// Single source of truth for content. Swap `image` paths for real photography any time.
export const studio = {
  name: 'AR Architects',
  short: 'AR',
  location: 'Chennai, India',
  coords: '13.0827° N, 80.2707° E',
  email: 'studio@ararchitects.in',
  phone: '+91 95 2415 4159',
  address: 'Studio 4, Design Quarter, Nungambakkam, Chennai 600034',
  instagram: 'https://instagram.com/ararchitects',
  est: 2011,
  // Enquiry delivery: paste your free Web3Forms access key here (get it at web3forms.com).
  // Enquiries are then emailed to the address you registered there. Leave empty to use the visitor's mail app instead.
  formKey: '',
}

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Studio', href: '#studio' },
  { label: 'Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
]

export const projects = [
  {
    slug: 'the-courtyard-house', title: 'The Courtyard House', location: 'Chennai, India', category: 'Residential', year: '2023',
    image: '/images/courtyard.webp', alt: 'Brick and limestone house arranged around a central courtyard tree',
    concept: 'A family home organised around a single banyan-lit courtyard. Perforated jaali screens filter the afternoon sun, drawing cool air through every room without a single mechanical duct.',
    hero: '/images/courtyard.webp',
    overview: [
      'The brief asked for a house that felt open without losing the privacy of a dense Chennai street. We answered with a single courtyard at its centre — a room without a roof — around which living, dining and sleeping wings are arranged.',
      'A limestone jaali screen faces the street, filtering heat and glare while letting breeze pass through. Brick, lime plaster and stone were chosen for how they cool, age and are repaired, so the house improves with time rather than needing constant care.',
    ],
    facts: [['Site area', '420 sq m'], ['Built-up area', '310 sq m'], ['Status', 'Completed'], ['Materials', 'Brick, limestone, teak']],
    gallery: [
      { src: '/images/courtyard.webp', alt: 'Street elevation of the Courtyard House', caption: 'Street elevation — brick wings flank the limestone jaali screen.' },
      { src: '/images/courtyard-2.svg', alt: 'Corridor with jaali light patterns', caption: 'The jaali screen throws moving patterns across the corridor.' },
      { src: '/images/courtyard-plan.svg', alt: 'Ground floor plan of the Courtyard House', caption: 'Ground floor plan — every room opens to the courtyard.' },
    ],
  },
  {
    slug: 'house-of-light', title: 'House of Light', location: 'Bangalore, India', category: 'Residential', year: '2022',
    image: '/images/light.jpg', alt: 'Board-formed concrete wall cut by vertical slits of daylight',
    concept: 'Board-formed concrete walls are cut by slender vertical apertures. As the sun travels, light becomes the only ornament — drawing slow lines across stone floors.',
    hero: '/images/light-3.jpg',
    overview: [
      'On a tight urban plot, the clients wanted calm and daylight without exposing the house to its neighbours. Thick board-formed concrete walls give privacy and thermal mass; narrow vertical openings let in light in carefully measured amounts.',
      'There is almost no applied decoration. The architecture is the wall, the opening and the shadow between them — and the way that shadow moves from morning to dusk.',
    ],
    facts: [['Site area', '260 sq m'], ['Built-up area', '240 sq m'], ['Status', 'Completed'], ['Materials', 'Concrete, timber, stone']],
    gallery: [
      { src: '/images/light.jpg', alt: 'Concrete elevation with slit openings', caption: 'Concrete elevation at dusk — each slit lights a different room.' },
      { src: '/images/light-2.jpg', alt: 'Concrete stair lit by a single beam of light', caption: 'The stair, lit by a single shaft of daylight.' },
      { src: '/images/light-plan.svg', alt: 'Ground floor plan of the House of Light', caption: 'Ground floor plan — a compact, deep plan lit from the slits.' },
    ],
  },
  {
    slug: 'terra-residence', title: 'Terra Residence', location: 'Coimbatore, India', category: 'Residential · Landscape', year: '2024',
    image: '/images/terra.webp', alt: 'Stepped terracotta-toned volumes beneath a pale sky',
    concept: 'Stepped volumes of locally-sourced rammed earth rise with the contour of the site, keeping interiors naturally cool and the building quiet within its landscape.',
    hero: '/images/terra-3.jpg',
    overview: [
      'Terra Residence takes its colour and temperature from the ground it stands on. Walls of rammed earth, sourced within fifty kilometres of the site, step up the slope in three volumes.',
      'Deep eaves, a shaded pool court and planted terraces keep the house cool through the Coimbatore summer. The result is a home that looks settled in the landscape rather than placed upon it.',
    ],
    facts: [['Site area', '1,150 sq m'], ['Built-up area', '420 sq m'], ['Status', 'Completed'], ['Materials', 'Rammed earth, timber, glass']],
    gallery: [
      { src: '/images/terra.webp', alt: 'Stepped rammed-earth volumes', caption: 'Three rammed-earth volumes step up the contour.' },
      { src: '/images/terra-2.jpg', alt: 'Rammed-earth wall detail with window and planting', caption: 'Rammed-earth strata, deep-set glazing and planting.' },
      { src: '/images/terra-plan.svg', alt: 'Ground floor plan of Terra Residence', caption: 'Ground floor plan — living and pool court on one axis.' },
    ],
  },
  {
    slug: 'stillness-villa', title: 'Stillness Villa', location: 'Kerala, India', category: 'Hospitality', year: '2021',
    image: '/images/stillness.webp', alt: 'Low timber and glass pavilion reflected in a still pond among palms',
    concept: 'A low pavilion set along a backwater pond. Deep eaves, timber screens and mirrored water dissolve the line between shelter and landscape.',
    hero: '/images/stillness-3.webp',
    overview: [
      'Stillness Villa is a boutique retreat on the edge of a backwater pond. The brief was simple: slow guests down. The building is a single low pavilion, its roof floating above glass walls so that the landscape does most of the talking.',
      'Timber screens and deep eaves handle monsoon rain and tropical sun. At dusk the pavilion glows against the water and its reflection doubles the building.',
    ],
    facts: [['Site area', '2,400 sq m'], ['Built-up area', '520 sq m'], ['Status', 'Completed'], ['Materials', 'Timber, glass, laterite']],
    gallery: [
      { src: '/images/stillness.webp', alt: 'Pavilion reflected in the pond', caption: 'The pavilion and its reflection at blue hour.' },
      { src: '/images/stillness-2.webp', alt: 'Timber deck leading to the pavilion', caption: 'A timber deck leads guests towards the lit pavilion.' },
      { src: '/images/stillness-plan.svg', alt: 'Site plan of Stillness Villa', caption: 'Site plan — pavilion, deck and pond on a single line.' },
    ],
  },
]

export const principles = [
  { n: '01', title: 'Context', text: 'Every site holds a climate, a history and a horizon. We begin by listening to all three, so the building feels like it was always meant to be there.' },
  { n: '02', title: 'Material', text: 'Stone, timber, earth and concrete — chosen for how they age, not only how they look. Honest materials, detailed with patience.' },
  { n: '03', title: 'Experience', text: 'Light, proportion, sound and movement. We design the sequence of moments between arriving and being at home.' },
]

export const services = [
  { title: 'Architecture', note: 'Concept to completion' },
  { title: 'Interior Design', note: 'Spaces, furniture, detail' },
  { title: 'Landscape Architecture', note: 'Gardens, courts, water' },
  { title: 'Residential Design', note: 'Homes & villas' },
  { title: 'Commercial Projects', note: 'Workplaces & hospitality' },
  { title: 'Renovation & Restoration', note: 'Care for what endures' },
]

export const stats = [
  { value: 10, suffix: '', label: 'Years of practice' },
  { value: 22, suffix: '+', label: 'Projects completed' },
  { value: 4, suffix: '', label: 'Design awards' },
  { value: 6, suffix: '', label: 'Cities across South India' },
]

export const founder = {
  name: 'Abdul Azeem',
  role: 'Founder & Principal Architect',
  image: '/images/founder.svg',
  alt: 'Portrait of Arjun Ramanathan, founder of AR Architects',
  quote: 'A building should feel inevitable — as though the site had been waiting for it.',
}

export const projectTypes = ['Residential', 'Commercial', 'Interior', 'Landscape', 'Renovation', 'Other']
