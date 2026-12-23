export const company = {
  name: "Venora Builders",
  legal: "Venora Builders (SMC-PVT) Ltd.",
  tagline: "Building Trust. Creating Landmarks.",
  founded: 2019,
  headquarters: "Islamabad, Pakistan",
  regions: ["Islamabad", "Rawalpindi"],
  email: "info@venorabuilders.com",
  phones: ["+92 308 6176888"],
  whatsapp: "923086176888",
  socials: [
    { label: "WhatsApp", url: "https://wa.me/923086176888" },
    { label: "Instagram", url: "https://www.instagram.com/venorabuilders" },
    { label: "LinkedIn", url: "https://www.linkedin.com/company/venora-builders" },
  ],
  website: "https://venorabuilders.com",
  greyRateFrom: 2950,
  leaders: [
    {
      name: "Dr. Muhammad Hussain",
      role: "Chairman",
      message:
        "Venora exists to put senior engineering judgment behind every pour. We build master estates and commercial blocks with seismic-aware structure, traceable materials, and a budget the client can actually audit.",
    },
    {
      name: "Uzair Ahmad",
      role: "Chief Executive Officer",
      message:
        "A landmark is a promise kept in concrete. From the first site walk to key handover, our job is clarity: a real schedule, a real bill of quantities, and a team that answers when the work is underway.",
    },
  ],
};

export const stats = [
  { value: "100,000+", label: "Sq. ft. constructed" },
  { value: "140+", label: "Clients served" },
  { value: "2019", label: "Established" },
  { value: "Rs 2,950", label: "Starting from, per sq. ft." },
];

export const highlights = [
  {
    kicker: "Residential",
    title: "Grey structure starting from Rs 2,950 per sq. ft.",
    text: "Grade-60 steel, supervised pours, and a rate you can see before the first meeting.",
    to: "/calculator",
    link: "View details",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    kicker: "Partnership",
    title: "Established in 2019",
    text: "Residential and commercial work from Islamabad, with the same supervised team on the pour.",
    to: "/about",
    link: "View details",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    kicker: "Site",
    title: "Engineers on the pour",
    text: "Civil engineers review the concrete on site, and the bill of quantities stays open while the work runs.",
    to: "/contact",
    link: "View details",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
  },
];

export const pillars = [
  {
    title: "As a builder",
    text: "Grey structure and turnkey construction in Islamabad and Rawalpindi. Foundations, reinforced concrete, masonry, and finishing under one supervised team.",
  },
  {
    title: "As a designer",
    text: "Architectural plans, 3D elevations, and interiors shaped around how a family or a business actually uses the building.",
  },
  {
    title: "As a project partner",
    text: "Scheduling, bill-of-quantities tracking, authority liaison, and weekly progress so the client sees the work, not just the invoice.",
  },
];

export const services = [
  {
    slug: "construction",
    code: "01",
    title: "Construction Services",
    summary:
      "Premium residential construction, custom villas, and structural execution in Islamabad and Rawalpindi.",
    detail:
      "We take a house from excavated ground to a structure you can finish or occupy. Scope covers layout coordination, concrete frames, brickwork, and site supervision by engineers who stay on the job, not only on the drawing.",
    points: ["Custom villas and family homes", "DHA, Bahria, and city sectors", "Supervised pours and material logs"],
    image:
      "/projects/slab-crew.jpg",
  },
  {
    slug: "commercial",
    code: "02",
    title: "Commercial Construction",
    summary:
      "Plazas, office buildings, and commercial floors planned around rental yield, access, and code compliance.",
    detail:
      "Commercial work is judged on time and lettable area. We plan floor plates, vertical circulation, and services so a plaza or office block can open without a second structural campaign.",
    points: ["Plazas and office blocks", "Code and authority compliance", "Schedules tied to handover"],
    image:
      "/projects/commercial-plaza.jpg",
  },
  {
    slug: "grey-structure",
    code: "03",
    title: "Grey Structure",
    summary:
      "Foundations, reinforced concrete, brickwork, and slab roofs. Rates starting from Rs 2,950 per sq. ft.",
    detail:
      "The grey structure is the part of the building you cannot cheaply redo. We specify Grade-60 deformed steel, known cement sources, and cylinder testing so the frame matches the drawing.",
    points: ["Published starting rate", "Grade-60 reinforcement", "Foundation to roof slab"],
    image:
      "/projects/slab-pour.jpg",
  },
  {
    slug: "turnkey",
    code: "04",
    title: "Turnkey Construction",
    summary:
      "Design, approvals, structure, finishing, and handover under a single team and a single bill of quantities.",
    detail:
      "Turnkey means one party owns the sequence: drawings, permissions, construction, finishes, and the day you receive the keys. The bill of quantities stays visible through the job.",
    points: ["One contract, one schedule", "Approvals liaison", "Finish and handover"],
    image:
      "/projects/turnkey-bahria-front.jpg",
  },
  {
    slug: "architecture",
    code: "05",
    title: "Architectural Design",
    summary:
      "Floor plans, elevations, and spatial layouts for 5-marla homes through multi-acre and commercial plots.",
    detail:
      "Plans are drawn for the plot you own: sun, access, bylaws, and the rooms you will actually live in. Elevations follow the structure, so the facade is buildable.",
    points: ["Working floor plans", "Front elevations", "Bylaw-aware layouts"],
    image:
      "/projects/stone-entrance.jpg",
  },
  {
    slug: "interiors",
    code: "06",
    title: "Interior Design",
    summary:
      "Kitchens, lighting, stone, and joinery specified so the interior matches the architecture.",
    detail:
      "Interiors are coordinated with the structure: wet areas, electrical points, and ceiling heights are decided before plaster locks them in. The result is a finished room, not a catalogue pasted onto a shell.",
    points: ["Kitchens and wardrobes", "Lighting plans", "Material boards"],
    image:
      "/projects/kitchen.jpg",
  },
  {
    slug: "renovation",
    code: "07",
    title: "Renovation & Remodeling",
    summary:
      "Facade updates, bathroom and kitchen rebuilds, and expansions of houses already standing.",
    detail:
      "Remodeling starts with what the existing structure can carry. We open rooms, replace finishes, and extend only where the frame and the authority allow it.",
    points: ["Facade modernization", "Kitchen and bath rebuilds", "House extensions"],
    image:
      "/projects/bath-marble.jpg",
  },
  {
    slug: "project-management",
    code: "08",
    title: "Project Management",
    summary:
      "Progress tracking, material cost control, and site safety for owners who are not on site every day.",
    detail:
      "Owners away from the city still need a record. We run the schedule, photograph progress, and keep the cost ledger aligned with the bill of quantities.",
    points: ["Milestone schedules", "Cost ledgers", "Site safety checks"],
    image:
      "/projects/damp-course.jpg",
  },
  {
    slug: "consultancy",
    code: "09",
    title: "Construction Consultancy",
    summary:
      "Material pricing reviews, structural checks, and feasibility before you commit capital.",
    detail:
      "Before a contract is signed, a short consultancy can test whether the plot, the budget, and the drawing agree. We review rates, structure, and whether the scheme is worth building.",
    points: ["Rate and BOQ audits", "Structural reviews", "Feasibility notes"],
    image:
      "/projects/brick-house.jpg",
  },
];

export const projects = [
  {
    slug: "renovation-gulraiz",
    title: "Renovation, Gulraiz",
    category: "Residential",
    status: "Completed",
    location: "Gulraiz, Rawalpindi",
    plot: "Residential",
    area: "Renovation",
    year: "2026",
    image: "/projects/renovation-gulraiz.jpg",
    gallery: [],
    summary: "A family house in Gulraiz renovated with a new front, a patterned screen, and a rebuilt boundary wall and gate.",
    story:
      "The existing structure was kept and the front was reworked: fresh render, a decorative screen on the upper floor, green glazing on the stair tower, and an arched boundary wall with a new gate.",
    services: ["Renovation & remodeling", "Finishing"],
  },
  {
    slug: "turnkey-bahria-town",
    title: "Turnkey Project, Bahria Town",
    category: "Residential",
    status: "Completed",
    location: "Bahria Town, Rawalpindi",
    plot: "Residential",
    area: "Turnkey",
    year: "2026",
    image: "/projects/turnkey-bahria-front.jpg",
    gallery: [],
    summary: "A modern house in Bahria Town delivered turnkey, from the grey structure to the front elevation, lawn, and gate.",
    story:
      "The front elevation pairs white and grey render with a glass balcony rail and a slatted gate. The drive is paved in red tile beside a front lawn, finished before handover.",
    services: ["Turnkey", "Grey structure", "Finishing"],
  },
  {
    slug: "grey-structure-islamabad",
    title: "Grey Structure, Islamabad",
    category: "Grey Structure",
    status: "Grey structure",
    location: "Islamabad",
    plot: "Residential",
    area: "Grey structure",
    year: "2025",
    image: "/projects/grey-structure-islamabad.jpg",
    gallery: [],
    summary: "A residential frame in Islamabad: RCC columns, slabs, and brickwork with the cantilevered roof in place.",
    story:
      "The structure was taken from foundations to roof slab, with brick infill between the RCC frame and a deep cantilever over the front porch.",
    services: ["Grey structure", "Project management"],
  },
  {
    slug: "finishing-islamabad",
    title: "Finishing, Islamabad",
    category: "Residential",
    status: "Completed",
    location: "Islamabad",
    plot: "Residential",
    area: "Finishing",
    year: "2025",
    image: "/projects/finishing-islamabad.jpg",
    gallery: [],
    summary: "A house in Islamabad finished with white render, stone cladding, and a full-width gate and boundary wall.",
    story:
      "Finishing covered the facade, stone cladding at the base, balcony rails, the boundary wall, and the paved approach.",
    services: ["Finishing", "Interior fit-out"],
  },
  {
    slug: "commercial-plaza-islamabad",
    title: "Commercial Plaza, Islamabad",
    category: "Commercial",
    status: "Grey structure",
    location: "Islamabad",
    plot: "Commercial plaza",
    area: "Grey structure",
    year: "2024",
    image: "/projects/commercial-plaza.jpg",
    gallery: [],
    summary: "The grey structure of a commercial plaza in Islamabad, with the RCC frame raised floor by floor.",
    story:
      "The plaza frame was built in reinforced concrete, with columns and slabs set out for open commercial floors.",
    services: ["Commercial construction", "Grey structure"],
  },
  {
    slug: "turnkey-islamabad",
    title: "Turnkey Project, Islamabad",
    category: "Residential",
    status: "Completed",
    location: "Islamabad",
    plot: "Residential",
    area: "Turnkey",
    year: "2023",
    image: "/projects/brick-house.jpg",
    gallery: [],
    summary: "A brick and cream house in Islamabad with a black gate, a tiled approach, and a planted front court.",
    story:
      "Brick bands wrap the balconies and the parapet. The ground floor sits behind a timber-framed gate, with the drive and the front garden finished before handover.",
    services: ["Turnkey", "Grey structure"],
  },
  {
    slug: "arched-villa",
    title: "Turnkey Villa",
    category: "Residential",
    status: "Completed",
    location: "Islamabad & Rawalpindi",
    plot: "Family house",
    area: "Turnkey residence",
    year: "Delivered",
    image: "/projects/arched-drive.jpg",
    gallery: [
      { src: "/projects/arched-angle.jpg", alt: "The villa seen from the driveway" },
      { src: "/projects/arched-front.jpg", alt: "Upper floors, arched windows, and the gate" },
      { src: "/projects/lounge-tv.jpg", alt: "Drawing room with a marble feature wall" },
      { src: "/projects/kitchen.jpg", alt: "Fitted kitchen with warm cabinet lighting" },
      { src: "/projects/bedroom-wood.jpg", alt: "Bedroom with a wood wardrobe and cove lighting" },
      { src: "/projects/bath-marble.jpg", alt: "Bathroom finished in marble-look tile" },
    ],
    summary: "A finished family house with an arched front, a tiled roof, and a black gate on a red drive.",
    story:
      "The elevation is cream render and tile, with arched openings on both floors. Inside, the drawing room, kitchen, and bedrooms are finished with marble floors, cove lighting, and fitted joinery.",
    services: ["Turnkey", "Architectural design", "Interior design"],
  },
  {
    slug: "stone-corner-house",
    title: "Turnkey House, Stone Front",
    category: "Residential",
    status: "Completed",
    location: "Islamabad & Rawalpindi",
    plot: "Family house",
    area: "Stone and plaster finish",
    year: "Delivered",
    image: "/projects/stone-entrance.jpg",
    gallery: [],
    summary: "A modern house with a stone-clad corner, a carved timber door, and a glass balcony rail.",
    story:
      "The entrance is stone, grey tile, and dark marble steps. The carved door opens under a glass balcony, with the upper floor left in plain plaster.",
    services: ["Turnkey", "Architectural design"],
  },
  {
    slug: "finished-rooms",
    title: "Interior Finishing",
    category: "Interior",
    status: "Completed",
    location: "Islamabad & Rawalpindi",
    plot: "Family houses",
    area: "Interior finish",
    year: "Delivered",
    image: "/projects/lounge-star.jpg",
    gallery: [
      { src: "/projects/hall-marble.jpg", alt: "Hall with a coffered ceiling and marble floor" },
      { src: "/projects/bedroom-wardrobe.jpg", alt: "Bedroom with a built-in wardrobe" },
    ],
    summary: "Drawing rooms and bedrooms handed over with marble floors, coffered ceilings, and built-in wardrobes.",
    story:
      "These rooms are from finished Venora houses: a star-pattern floor in the lounge, a long marble hall, and a bedroom with a full-height wardrobe.",
    services: ["Interior design", "Turnkey"],
  },
  {
    slug: "roof-slab",
    title: "Grey Structure, Roof Slab",
    category: "Grey Structure",
    status: "Structure in progress",
    location: "Islamabad & Rawalpindi",
    plot: "Family house",
    area: "Grey structure",
    year: "On site",
    image: "/projects/slab-pour.jpg",
    gallery: [
      { src: "/projects/slab-crew.jpg", alt: "Formwork and props under a roof slab" },
      { src: "/projects/damp-course.jpg", alt: "Damp-proof membrane on a brick wall" },
    ],
    summary: "A residential frame at roof-slab stage, with shuttering, props, and the damp-proof course in place.",
    story:
      "The slab is shuttered and propped over the brick walls. Earlier in the job, the damp-proof membrane was laid on the masonry before the next course.",
    services: ["Grey structure", "Project management"],
  },
];

export const testimonials = [
  {
    quote:
      "Our grey structure was built with Grade-60 steel and proper curing. The bill of quantities was clear from the start, and the work matched what was agreed.",
    name: "Waqar Shah",
    meta: "Grey structure client",
  },
  {
    quote:
      "The grey structure went up on schedule. Engineers were on site for every pour, and we were shown the steel before the concrete went in.",
    name: "Ali Raza",
    meta: "Grey structure client",
  },
  {
    quote:
      "Venora handled our house from drawings to handover. The structure, finishes, and approvals were all managed by one team, and the result came out exactly as planned.",
    name: "M Sajjad",
    meta: "Turnkey project client",
  },
  {
    quote:
      "From the first drawing to the keys, the turnkey work was handled for us. Honest pricing, regular progress updates, and a team that picks up the phone.",
    name: "M Ramez Kayani",
    meta: "Turnkey project client",
  },
];

export const process = [
  { step: "01", title: "Consultation", text: "A working session on plot, rooms, finish level, and budget." },
  { step: "02", title: "Site & soil", text: "Walk the plot, check structure feasibility, and note authority rules." },
  { step: "03", title: "Design", text: "Floor plans and elevations you can approve before a rupee of concrete." },
  { step: "04", title: "BOQ", text: "A line-by-line bill of quantities. The calculator on this site is only a first sketch." },
  { step: "05", title: "Approvals", text: "Authority drawings for CDA or RDA, filed before excavation starts." },
  { step: "06", title: "Inspection", text: "Concrete tests, leakage checks, and a snagging list before handover." },
  { step: "07", title: "Handover", text: "Clean site, a walkthrough of the work, and the keys." },
];

export const reasons = [
  { title: "Engineers on the work", text: "Civil engineers review the pours, not only the proposal." },
  { title: "Known materials", text: "Grade-60 steel, specified cement, and bricks from traceable sources." },
  { title: "Open pricing", text: "A bill of quantities you can read. Changes are written, not absorbed quietly." },
  { title: "A dated schedule", text: "Milestones are set before work starts and reported while it runs." },
  { title: "CDA and RDA drawings", text: "Plans are filed with CDA or RDA before the first excavation." },
];

export const slides = [
  {
    image: "/projects/arched-front.jpg",
    kicker: "Islamabad & Rawalpindi",
    title: "Building trust. Creating landmarks.",
    text: "Houses, grey structure, and turnkey work from one team.",
    primary: { label: "Our projects", to: "/projects" },
    secondary: { label: "Inquire now", to: "/contact" },
  },
  {
    image: "/projects/slab-crew.jpg",
    kicker: "Residential grey structure",
    title: "From Rs\u00a02,950 per\u00a0sq.\u00a0ft.",
    text: "Foundations, reinforced concrete, and roof slabs with Grade-60 steel.",
    primary: { label: "Calculate cost", to: "/calculator" },
    secondary: { label: "Grey structure", to: "/services#grey-structure" },
  },
  {
    image: "/projects/turnkey-bahria-front.jpg",
    kicker: "Design to handover",
    title: "Turnkey homes",
    text: "Drawings, approvals, structure, and finishes under one team.",
    primary: { label: "Our services", to: "/services" },
    secondary: { label: "Book a consultation", to: "/contact" },
  },
  {
    image: "/projects/brick-house.jpg",
    kicker: "On site",
    title: "The frame, then the finish.",
    text: "The houses and slabs are in the project gallery.",
    primary: { label: "View projects", to: "/projects" },
    secondary: { label: "Get a quote", to: "/contact" },
  },
];

export const plotPresets = [
  { id: "5-marla", label: "5 Marla house", covered: 1650 },
  { id: "8-marla", label: "8 Marla house", covered: 2350 },
  { id: "10-marla", label: "10 Marla house", covered: 2800 },
  { id: "14-marla", label: "14 Marla house", covered: 3700 },
  { id: "custom", label: "Custom area", covered: 3000 },
];

// Per sq. ft. rates. The same card applies to every project type and city,
// except where a city discount (Rs per sq. ft.) is listed below.
export const rateCard = {
  grey: { Standard: 2950, Premium: 3600, Luxury: 4250 },
  finishing: { Standard: 2700, Premium: 3500, Luxury: 4100 },
  turnkey: { Standard: 5500, Premium: 6200, Luxury: 7000 },
  cities: ["Islamabad", "Rawalpindi"],
  cityDiscount: { Rawalpindi: 100 },
  addons: {
    basement: { label: "Basement", factor: 0.42, note: "Applied to one floor of covered area" },
    boundary: { label: "Boundary wall & gate", flat: 850000 },
    solar: { label: "Solar-ready electrical", perSqft: 120 },
    kitchen: { label: "Premium kitchen", flat: 950000, needsFinish: true },
  },
};
