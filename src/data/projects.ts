import pharmacyDelivery from '../assets/work/pharmacy-delivery-hero.jpg'
import pharmacyDeliveryCard from '../assets/work/pharmacy-delivery-cover.jpg'
import laundryManagement from '../assets/work/laundry-management.jpg'
import laundryManagementCard from '../assets/work/laundry-management-card.jpg'
import softLaunch from '../assets/work/soft-launch.png'
import softLaunchCard from '../assets/work/soft-launch-card.jpg'
import forestDemo from '../assets/work/forest-demo-smooth.mp4'
import romanceBookish from '../assets/work/romance-bookish.png'
import goCompare from '../assets/work/go-compare.jpg'
import groovyClub from '../assets/work/groovy-club.png'

export type WorkKind = 'software' | 'creative'

export type Project = {
  slug: string
  kind: WorkKind
  title: string
  /** Card headline, one string per line (two or three lines). */
  lines: readonly string[]
  cover: string
  card?: string
  /** Optional screen recording shown in the creative modal. */
  demo?: string
  /** Modal copy, when it should differ from the case study. */
  modalPull?: string
  modalSummary?: string
  modalBy?: string
  modalHref?: string
  services: string[]
  role: string
  year?: string
  scope: string
  tools: string[]
  summary: string
  challenge: string
  approach: string
  outcome: string
  pull: string
  accent: string
  galleryNote: string
}

export const projects: Project[] = [
  {
    slug: 'pharmacy-delivery',
    kind: 'software',
    title: 'Pharmacy Delivery Platform',
    lines: ['One order,', 'five roles,', 'three surfaces'] as const,
    cover: pharmacyDelivery,
    card: pharmacyDeliveryCard,
    services: ['Product design', 'Web portal', 'Driver app'],
    role: 'Product designer',
    scope: 'Web portal + driver app',
    tools: ['Figma'],
    summary:
      'Pharmacy home delivery runs on calls, paper and spreadsheets, so four parties working on the same order never see the same truth. I designed one system where every order, driver and dollar is visible to the people who need it, and to no one else.',
    challenge:
      'Medication delivery is time-sensitive and involves patient data and cash at the door, so every miss is costly: failed deliveries, unbilled fees, unreconciled collections and privacy exposure. Pharmacies could not book or reconcile, franchise operators dispatched by phone, drivers missed door notes, and head office had no view across franchises.',
    approach:
      'I designed around the next action per role per status, not data tables. A shared status model decides what each of five roles can do, fee verification stays a human step, delivery needs a signature or photo, and drivers check in before any delivery action — across a web portal and a one-handed driver app.',
    outcome:
      'Success was defined up front: 100% proof-of-delivery coverage enforced by the product, faster dispatch, weekly active pharmacies and driver check-ins on shift days. In a multi-role product, the hard design problem is the shared model underneath, not any single screen.',
    pull: 'One order, five roles, three surfaces.',
    accent: '#7FD1B9',
    galleryNote: 'Portal and driver app frames',
  },
  {
    slug: 'laundry-management',
    kind: 'software',
    title: 'Laundry Management System',
    lines: ['From counter', 'to doorstep'] as const,
    cover: laundryManagement,
    card: laundryManagementCard,
    services: ['Product design', 'Admin system', 'Customer web app'],
    role: 'Product designer',
    scope: 'Admin system + customer web app',
    tools: ['Figma'],
    summary:
      'A laundry order crosses billing, processing, payment and delivery, and nobody can see where it is or what is still owed. I designed one system from counter to doorstep, plus a simple way for customers to track their laundry.',
    challenge:
      'Staff lose time billing at the counter, the floor cannot see basket capacity, managers cannot see pending payments across stores, and customers phone to ask if their clothes are ready.',
    approach:
      'An order is a promise with a state. I designed each role’s view around the order’s stage and the balance due, not around separate modules: one short counter-billing flow, baskets grouped by process, payment tied to status, store-scoped access and a no-login tracking app for customers.',
    outcome:
      'Measured by time to bill an order, status enquiry calls and enquiry-to-order conversion. In operations software, the best interface tells people the next step.',
    pull: 'From counter to doorstep.',
    accent: '#A9C7FB',
    galleryNote: 'Admin system and customer tracking frames',
  },
  {
    slug: 'soft-launch',
    kind: 'creative',
    title: 'Soft Launch',
    lines: ['A collective', 'of emerging', 'artists'] as const,
    cover: softLaunch,
    card: softLaunchCard,
    demo: forestDemo,
    modalPull: 'A forest you can turn, and weather you can set.',
    modalSummary:
      'An interactive 3D forest. Drag to rotate, right-click to pan, and scroll to zoom. Climate controls change the time of day, temperature, season, weather, fog, wind, and lightning.',
    modalBy: '',
    modalHref: 'https://fit-lapel-77653426.figma.site/',
    services: ['Brand', 'Product', 'Art direction'],
    role: 'Product & brand design',
    year: '2024',
    scope: 'Identity + launch site',
    tools: ['Figma', 'Framer', 'Notion'],
    summary:
      'A home for emerging artists who needed more than a portfolio dump — a soft place to land work, find collaborators, and feel seen before the big stage.',
    challenge:
      'Talent was scattered across Instagram, Drive folders and half-finished sites. Collectors and curators had no clean way to discover new voices without wading through noise.',
    approach:
      'We built a quiet brand system and a product that treats each artist like a mini-show: strong cover, short story, and a path to follow or commission. Motion and type do the talking; chrome stays out of the way.',
    outcome:
      'Launch week brought a waitlist of artists and early curator interest. The site became the shared link for studios pitching residencies and group shows.',
    pull: 'A collective that feels like a gallery opening — not a spreadsheet of bios.',
    accent: '#D0E0F6',
    galleryNote: 'Cover art and launch frames',
  },
  {
    slug: 'romance-bookish',
    kind: 'creative',
    title: 'Romance Bookish',
    lines: ['For the stories', "you can't", 'shut up about'] as const,
    cover: romanceBookish,
    services: ['Product design', 'UX writing', 'Visual system'],
    role: 'Lead product design',
    year: '2025',
    scope: 'Reader community app',
    tools: ['Figma', 'FigJam', 'Maze'],
    summary:
      'A reading community for people who annotate in the margins, spoil carefully, and need a place where romance isn’t treated as a guilty pleasure.',
    challenge:
      'Existing book apps felt cold or algorithmic. Readers wanted vibe-first discovery, spoiler-safe discussion, and shelves that looked as obsessive as their TBR piles.',
    approach:
      'We mapped the emotional arc of a bookish night — browse, spiral, discuss — then designed shelves, tropes and club flows around that rhythm. Warm type, soft surfaces, sharp hierarchy.',
    outcome:
      'Prototype testing showed readers staying longer in discussion threads and inventing club names unprompted. The visual language carried into social templates the community still uses.',
    pull: 'For the stories you can’t shut up about — and the friends who get it.',
    accent: '#F7A3C5',
    galleryNote: 'App frames and shelf moments',
  },
  {
    slug: 'go-compare',
    kind: 'software',
    title: 'Go.Compare',
    lines: ['Travel insurance', 'without the', 'turmoil'] as const,
    cover: goCompare,
    services: ['UX', 'UI system', 'Prototype'],
    role: 'Product designer',
    year: '2024',
    scope: 'Compare & checkout flow',
    tools: ['Figma', 'ProtoPie', 'Jira'],
    summary:
      'Travel insurance that stops sounding like a policy document and starts feeling like packing a bag — clear coverage, honest tradeoffs, done before the Uber arrives.',
    challenge:
      'Comparison tables buried the decisions that mattered. Users bounced when faced with jargon, identical-looking plans, and a checkout that felt like paperwork.',
    approach:
      'We reframed compare as a guided choice: trip context first, then coverage stories in plain language, then a calm checkout. Components were rebuilt as a token-led system for reuse across markets.',
    outcome:
      'Stakeholder demos shifted from “explain the table” to “pick a trip.” Engineering adopted the component set for the next market launch.',
    pull: 'Travel insurance without the turmoil — compare once, leave knowing.',
    accent: '#C4E04F',
    galleryNote: 'Compare flow and coverage cards',
  },
  {
    slug: 'groovy-club',
    kind: 'creative',
    title: 'Groovy Club',
    lines: ['Keep it cool', 'let the good', 'music roll'] as const,
    cover: groovyClub,
    services: ['Brand', 'Campaign', 'Digital'],
    role: 'Art direction + UI',
    year: '2025',
    scope: 'Membership & drop site',
    tools: ['Figma', 'After Effects', 'Webflow'],
    summary:
      'A membership club for people who collect vinyl, playlists and late-night sets — built to feel like a door stamp, not a SaaS dashboard.',
    challenge:
      'The brand had energy offline but online felt like a generic ticketing page. Members needed drops, events and perks without killing the vibe.',
    approach:
      'We leaned into saturated color, display type and poster-like layouts. Membership states, drops and event RSVPs share one loud system that still reads on mobile.',
    outcome:
      'The refreshed site became the campaign hub for two seasonal drops. Sign-ups tracked above the previous ticketing funnel, with stronger social reuse of the visual kit.',
    pull: 'Keep it cool. Let the good music roll.',
    accent: '#F9B73F',
    galleryNote: 'Poster frames and membership UI',
  },
]

export function projectBySlug(slug: string | null | undefined) {
  if (!slug) return null
  return projects.find((p) => p.slug === slug) ?? null
}
