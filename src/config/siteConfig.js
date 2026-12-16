/**
 * CENTRALIZED SITE CONFIGURATION — ENGINEERING WORKS EDITION
 * Edit brand name, divisions, media paths, specs, and case studies in this single file
 * to customize the entire site while keeping the exact Anduril design system.
 */
export const siteConfig = {
  brand: {
    name: 'BHAVYA ENTERPRISES',
    subName: 'ENGINEERING WORKS',
    legalName: 'Bhavya Enterprises Engineering Works',
    shortTag: 'PRECISION & HEAVY ENGINEERING WORKS',
    tagline: 'Engineering critical infrastructure, heavy fabrication, and micron-precision machinery at industrial scale.',
    email: 'rfq@bhavyaenterprises.com',
    pressEmail: 'projects@bhavyaenterprises.com',
    location: 'ISO 9001 // ASME U-STAMP // HEAVY ENGINEERING WORKS',
    copyright: '© 2026 BHAVYA ENTERPRISES. ALL RIGHTS RESERVED.',
  },

  navDomains: [
    {
      id: 'fabrication',
      label: 'Fabrication',
      eyebrow: 'HEAVY STEEL & STRUCTURAL WORKS',
      summary:
        'High-tonnage structural steel fabrication, automated submerged-arc welding, pressure vessels, and complex box-girder assemblies engineered to strict ASME & AWS codes.',
      featured: {
        title: 'Heavy Structural Steel',
        subtitle: 'Up to 180-Ton Single-Lift Fabricated Assemblies',
        image: '/media/cap-structural.jpg',
        video: '/media/construction-steel.mp4',
        productId: 'structural-steel',
      },
      columns: [
        {
          heading: 'Disciplines',
          links: [
            { label: 'Bridge & Truss Girders', productId: 'structural-steel' },
            { label: 'Robotic Arc & TIG Welding', productId: 'robotic-welding' },
            { label: 'ASME Pressure Vessels', productId: 'process-piping' },
            { label: 'Marine & Offshore Hulls', productId: 'marine-works' },
          ],
        },
        {
          heading: 'Capabilities',
          links: [
            { label: 'Plate Rolling up to 140mm', href: '#products' },
            { label: 'NDT Ultrasonic & X-Ray QA', href: '#lattice-3d' },
            { label: 'Post-Weld Heat Treatment', href: '#arsenal' },
            { label: 'Heavy Cranage & Erection', href: '#news' },
          ],
        },
      ],
    },
    {
      id: 'machining',
      label: 'Machining',
      eyebrow: '5-AXIS CNC & MICRON METROLOGY',
      summary:
        'Multi-axis CNC milling, heavy horizontal boring, deep-hole drilling, and coordinate measuring inspection holding tolerances down to ±0.005 mm on exotic alloys.',
      featured: {
        title: '5-Axis CNC Machining',
        subtitle: 'Titanium, Inconel & Forged Alloy Precision Works',
        image: '/media/cap-cnc.jpg',
        productId: 'cnc-machining',
      },
      columns: [
        {
          heading: 'Processes',
          links: [
            { label: '5-Axis Simultaneous Milling', productId: 'cnc-machining' },
            { label: 'Heavy Horizontal Boring', productId: 'turbine-systems' },
            { label: 'CNC Turning & Grinding', productId: 'cnc-machining' },
            { label: 'CMM Laser Metrology', href: '#lattice-3d' },
          ],
        },
        {
          heading: 'Materials',
          links: [
            { label: 'Duplex & Super Duplex Steel', href: '#products' },
            { label: 'Inconel 718 & Titanium', href: '#products' },
            { label: 'Forged Alloy Crankshafts', href: '#products' },
            { label: 'Hardox Wear Components', href: '#products' },
          ],
        },
      ],
    },
    {
      id: 'automation',
      label: 'Automation',
      eyebrow: 'ROBOTICS & TURNKEY ASSEMBLY LINES',
      summary:
        'Custom robotic welding cells, PLC/SCADA plant controls, automated material handling gantries, and high-throughput industrial production lines.',
      featured: {
        title: 'Robotic Automation Cells',
        subtitle: '24/7 Lights-Out Industrial Welding & Assembly',
        image: '/media/cap-robotics.jpg',
        video: '/media/robotics-loop.mp4',
        productId: 'robotic-automation',
      },
      columns: [
        {
          heading: 'Systems',
          links: [
            { label: '6-Axis Robotic Workcells', productId: 'robotic-automation' },
            { label: 'PLC & SCADA Integration', productId: 'forge-os' },
            { label: 'Vision-Guided QA Inspection', productId: 'forge-os' },
            { label: 'Automated Gantry Cranes', href: '#arsenal' },
          ],
        },
        {
          heading: 'Sectors',
          links: [
            { label: 'Automotive & EV Chassis', href: '#products' },
            { label: 'Aerospace Tooling Jigs', href: '#products' },
            { label: 'Energy & Grid Switchgear', href: '#products' },
            { label: 'Heavy Equipment OEMs', href: '#products' },
          ],
        },
      ],
    },
    {
      id: 'digital-twin',
      label: 'ForgeOS',
      eyebrow: 'DIGITAL TWIN & CAD/CAM TELEMETRY',
      summary:
        'Unified plant operating software linking live CNC spindle telemetry, robotic cell OEE, laser-scanned as-built CAD models, and traceable mill certificates.',
      featured: {
        title: 'ForgeOS Digital Twin',
        subtitle: 'Real-Time Shop-Floor Telemetry & 3D CAD Inspection',
        image: '/media/plant-2.jpg',
        productId: 'forge-os',
      },
      columns: [
        {
          heading: 'Platform',
          links: [
            { label: '3D CAD Assembly Explorer', href: '#lattice-3d' },
            { label: 'Live Machine Telemetry', href: '#lattice-3d' },
            { label: 'Weld Traceability Ledger', href: '#arsenal' },
            { label: 'Predictive Maintenance AI', href: '#lattice-3d' },
          ],
        },
        {
          heading: 'Standards',
          links: [
            { label: 'ISO 9001:2015 Certified', href: '#manifesto' },
            { label: 'ASME Sec VIII Div 1 & 2', href: '#arsenal' },
            { label: 'EN 1090 Execution Class 4', href: '#arsenal' },
            { label: 'AS9100D Aerospace QA', href: '#manifesto' },
          ],
        },
      ],
    },
    {
      id: 'plants',
      label: 'Workshops',
      eyebrow: 'HEAVY ENGINEERING FABRICATION PLANTS',
      summary:
        'Purpose-built multi-bay manufacturing complexes equipped with 200-ton overhead cranes, climate-controlled metrology rooms, and deep-water barge loadouts.',
      featured: {
        title: 'Mega-Bay Plant 02',
        subtitle: '420,000 Sq Ft Heavy Fabrication & Heavy Lift Yard',
        image: '/media/announcement-plant.jpg',
        video: '/media/announcement-factory.mp4',
        href: '#arsenal',
      },
      columns: [
        {
          heading: 'Facilities',
          links: [
            { label: 'ForgeOS™ Production System', href: '#arsenal' },
            { label: 'Plant-01 Precision Machining', href: '#arsenal' },
            { label: 'Plant-02 Heavy Fabrication Bay', href: '#arsenal' },
            { label: 'Marine Loadout Quay', href: '#products' },
          ],
        },
        {
          heading: 'Technical Papers',
          links: [
            { label: 'PT 01 — Precision at Scale', href: '#manifesto' },
            { label: 'PT 02 — Rebuilding Heavy Industry', href: '#manifesto' },
          ],
        },
      ],
    },
  ],

  companyMenu: {
    title: 'Bhavya Enterprises',
    description:
      'An industrial engineering and heavy manufacturing enterprise delivering turnkey structural fabrication, 5-axis CNC machining, turbine works, and robotic automation.',
    links: [
      { label: 'Capabilities Overview', href: '#products' },
      { label: 'Interactive 3D CAD Studio', href: '#lattice-3d' },
      { label: 'Fabrication Plants', href: '#arsenal' },
      { label: 'Project Case Studies', href: '#news' },
      { label: 'Request Engineering RFQ', href: '#footer' },
    ],
  },

  hero: {
    eyebrow: 'HEAVY FABRICATION // 5-AXIS CNC // TURNKEY INDUSTRIAL ENGINEERING',
    headline: 'Engineering precision structures, heavy machinery, and automated factories built to endure.',
    video: '/media/hero-engineering.mp4',
    poster: '/media/hero-poster.jpg',
    telemetry: {
      system: 'FORGE.OS PLANT TELEMETRY',
      status: '28 CNC CELLS ONLINE',
      tracks: '±0.005 MM TOLERANCE',
      latency: '200-TON OVERHEAD LIFT',
    },
  },

  announcement: {
    tag: 'FLAGSHIP FACILITY // HEAVY ENGINEERING BAY',
    title: 'Mega-Bay Plant 02',
    description:
      '420,000 sq ft software-defined heavy fabrication & robotic assembly complex built for infrastructure, energy, and marine mega-projects.',
    video: '/media/announcement-factory.mp4',
    image: '/media/announcement-plant.jpg',
    cta: 'Tour Our Facilities',
    href: '#arsenal',
  },

  /**
   * 7-card exact Anduril asymmetric 12-column Bento Grid with real engineering photos & videos:
   * Cards 1-3: span-4 standard row
   * Card 4: layout='tall' (row-span-2 col-span-4)
   * Card 5: layout='wide' (col-span-8)
   * Cards 6-7: span-4 standard cards filling underneath card 5
   */
  products: [
    {
      id: 'cnc-machining',
      title: '5-Axis CNC Machining',
      description: 'Micron-tolerance milling, boring & turning',
      category: 'PRECISION MACHINING',
      layout: 'standard',
      image: '/media/cap-cnc.jpg',
      modelType: 'turbine',
      summary:
        'Simultaneous 5-axis CNC machining centers and heavy floor-type horizontal borers engineered for complex impellers, turbine casings, hydraulic manifolds, and aerospace fixtures.',
      specs: [
        { label: 'Tolerance', value: '±0.005 mm Certified' },
        { label: 'Max Envelope', value: '12,000 × 4,200 mm' },
        { label: 'Spindle Speed', value: 'Up to 24,000 RPM' },
        { label: 'Inspection', value: 'Zeiss CMM + Laser Tracker' },
      ],
      hotspots: [
        {
          id: 'spindle',
          label: 'High-Torque 5-Axis Head',
          detail: 'Simultaneous contouring in Titanium 6Al-4V, Inconel 718, and hardened tool steels.',
        },
        {
          id: 'cmm',
          label: 'In-Process Laser Probing',
          detail: 'Automated tool-wear compensation and real-time geometric tolerance verification.',
        },
        {
          id: 'pallet',
          label: 'Zero-Point Pallet Automation',
          detail: '24/7 lights-out multi-pallet FMS feeding repeatable batch and single-piece heavy parts.',
        },
      ],
    },
    {
      id: 'robotic-welding',
      title: 'Heavy Welding & Platework',
      description: 'Submerged-arc, TIG & automated multi-pass fabrication',
      category: 'METAL FABRICATION',
      layout: 'standard',
      image: '/media/cap-welding.jpg',
      video: '/media/hero-engineering.mp4',
      modelType: 'vessel',
      summary:
        'Code-stamped heavy steel plate rolling, CNC plasma/fiber-laser bevel cutting, and robotic multi-pass submerged-arc welding for pressure vessels, crane booms, and offshore structures.',
      specs: [
        { label: 'Plate Thickness', value: 'Up to 140 mm Cold Rolled' },
        { label: 'Standards', value: 'ASME VIII / AWS D1.1 / EN 1090' },
        { label: 'NDT Testing', value: '100% UT, RT, MT & PT In-House' },
        { label: 'Heat Treat', value: '18m Stress-Relief Furnace' },
      ],
      hotspots: [
        {
          id: 'seam',
          label: 'Submerged-Arc Seam Tracking',
          detail: 'Laser-guided weld seam tracking guaranteeing zero-porosity full-penetration joints.',
        },
        {
          id: 'nozzle',
          label: 'Forged Nozzle & Flange Fit-Up',
          detail: 'Precision CNC-beveled branches machined prior to automated orbital girth welding.',
        },
        {
          id: 'hydro',
          label: 'Hydrostatic Proof Testing',
          detail: 'High-pressure bay rated to 1,200 bar with digital strain-gauge certification.',
        },
      ],
    },
    {
      id: 'forge-os',
      title: 'ForgeOS Digital Twin',
      description: 'Live plant telemetry & traceable quality control',
      category: 'INDUSTRIAL SOFTWARE',
      layout: 'standard',
      image: '/media/plant-2.jpg',
      modelType: 'mesh',
      summary:
        'Our proprietary plant operating system synchronizing CAD/CAM toolpaths, CNC spindle load telemetry, digital weld maps, and real-time client project milestones across every workshop.',
      specs: [
        { label: 'Connected Assets', value: '140+ Machines & Cranes' },
        { label: 'Traceability', value: 'Heat-Number to Final Weld' },
        { label: 'CAD Formats', value: 'STEP, SolidWorks, Tekla, IFC' },
        { label: 'Client Portal', value: 'Live Inspection & NDT Logs' },
      ],
      hotspots: [
        {
          id: 'telemetry',
          label: 'Spindle & Vibration Analytics',
          detail: 'Continuous condition monitoring eliminates unplanned downtime during critical path runs.',
        },
        {
          id: 'twin',
          label: 'Laser-Scanned As-Built Twin',
          detail: 'Point-cloud scans overlaid on nominal 3D CAD models verify millimeter fit-up before shipment.',
        },
        {
          id: 'qa',
          label: 'Automated MDR Dossiers',
          detail: 'Instant compilation of MTCs, weld maps, NDT reports, and ASME data books.',
        },
      ],
    },
    {
      id: 'robotic-automation',
      title: 'Robotic Automation',
      description: 'Turnkey 6-axis workcells & PLC plant systems',
      category: 'INDUSTRIAL ROBOTICS',
      layout: 'tall',
      image: '/media/cap-robotics.jpg',
      video: '/media/robotics-loop.mp4',
      modelType: 'robot',
      summary:
        'Custom-engineered industrial robotics, high-payload gantries, vision-guided assembly lines, and UL-listed PLC/SCADA control panels designed, built, and commissioned end-to-end.',
      specs: [
        { label: 'Payload Class', value: '10 KG to 1,200 KG Robots' },
        { label: 'Repeatability', value: '±0.02 mm Cycle Accuracy' },
        { label: 'Controls', value: 'Siemens / Allen-Bradley / Beckhoff' },
        { label: 'Safety', value: 'ISO 10218 & Category 4 SIL-3' },
      ],
      hotspots: [
        {
          id: 'wrist',
          label: '6-Axis Articulated Wrist',
          detail: 'High-speed servo actuators with integrated force-torque sensing for precision assembly.',
        },
        {
          id: 'vision',
          label: '3D Structured-Light Vision',
          detail: 'Real-time part localization and automated weld-bead geometry inspection.',
        },
        {
          id: 'track',
          label: '7th-Axis Linear Gantry Rail',
          detail: 'Extends robotic working envelope up to 36 meters for heavy structural fabrications.',
        },
      ],
    },
    {
      id: 'structural-steel',
      title: 'Structural Steel & Bridges',
      description: 'Long-span box girders, trusses & mega infrastructure',
      category: 'CIVIL & STRUCTURAL',
      layout: 'wide',
      image: '/media/cap-structural.jpg',
      video: '/media/construction-steel.mp4',
      modelType: 'truss',
      summary:
        'Turnkey detailing, Tekla BIM engineering, heavy plate-girder fabrication, trial assembly, and on-site heavy erection for suspension bridges, industrial plants, and seismic megastructures.',
      specs: [
        { label: 'Annual Capacity', value: '65,000 Metric Tons / Yr' },
        { label: 'Max Single Lift', value: '180 Metric Tons' },
        { label: 'Surface Coating', value: 'NACE / SSPC Blast & Paint Bay' },
        { label: 'Execution Class', value: 'EXC-4 / AISC Major Bridges' },
      ],
      hotspots: [
        {
          id: 'chord',
          label: 'High-Strength Box Chords',
          detail: 'S460ML thermo-mechanically rolled steel fabricated with zero-distortion camber control.',
        },
        {
          id: 'gusset',
          label: 'CNC-Drilled Splice Nodes',
          detail: 'Laser-verified bolt-hole group alignment ensuring rapid zero-rework field erection.',
        },
        {
          id: 'bearing',
          label: 'Seismic Isolation Bearings',
          detail: 'Precision-machined elastomeric and spherical bearing seats engineered for 100-year life.',
        },
      ],
    },
    {
      id: 'turbine-systems',
      title: 'Turbine & Power Works',
      description: 'Rotors, heat exchangers & heavy mechanical overhauls',
      category: 'ENERGY & POWER',
      layout: 'standard',
      image: '/media/cap-turbine.jpg',
      modelType: 'turbine',
      summary:
        'Precision manufacturing, dynamic balancing, and lifecycle refurbishment of steam and hydro turbine rotors, industrial gearboxes, shell-and-tube heat exchangers, and balance-of-plant skids.',
      specs: [
        { label: 'Rotor Balance', value: 'ISO 1940 G1.0 up to 45 Tons' },
        { label: 'Output Class', value: '50 MW – 850 MW Power Units' },
        { label: 'Cladding', value: 'Laser & HVOF Thermal Spray' },
        { label: 'Turnaround', value: '24/7 Emergency Outage Crew' },
      ],
      hotspots: [
        {
          id: 'blades',
          label: '5-Axis Sculpted Rotor Blades',
          detail: 'Aerodynamic nickel-alloy airfoils milled and polished to Ra 0.4 surface finish.',
        },
        {
          id: 'shaft',
          label: 'Forged Main Drive Shaft',
          detail: 'Ultrasonically inspected alloy steel shafting dynamically balanced at operating RPM.',
        },
        {
          id: 'casing',
          label: 'Split High-Pressure Casing',
          detail: 'Horizontal-bored mating flanges achieving steam-tight metal-to-metal sealing.',
        },
      ],
    },
    {
      id: 'marine-works',
      title: 'Marine & Process Piping',
      description: 'Offshore modules, process skids & heavy drydock steel',
      category: 'EPC & MARINE',
      layout: 'standard',
      image: '/media/cap-marine.jpg',
      modelType: 'vessel',
      summary:
        'Modular process skids, high-pressure cryogenic & refinery pipe spools, offshore jacket nodes, and drydock hull blocks delivered pre-tested and ready for direct offshore or plant tie-in.',
      specs: [
        { label: 'Pipe Schedule', value: '2" to 72" Exotic & Alloy Spools' },
        { label: 'Certifications', value: 'ASME B31.3 / DNV-GL / ABS' },
        { label: 'Loadout', value: 'Direct Barge & Heavy Haul Quay' },
        { label: 'Testing', value: 'FAT, Hydro, Helium Leak Test' },
      ],
      hotspots: [
        {
          id: 'manifold',
          label: 'High-Pressure Process Manifold',
          detail: 'Orbital-welded duplex stainless spools rated for corrosive offshore environments.',
        },
        {
          id: 'skid',
          label: 'Modular Structural Skid Frame',
          detail: 'Single-point lift-engineered deck frame pre-wired with instrumentation and valves.',
        },
        {
          id: 'coat',
          label: 'Marine Epoxy Coating System',
          detail: 'ISO 12944 C5M multi-coat corrosion protection tested for 25-year offshore service.',
        },
      ],
    },
  ],

  arsenal: {
    eyebrow: 'MANUFACTURING INFRASTRUCTURE',
    heading: 'Heavy Engineering Facilities',
    items: [
      {
        index: '01',
        title: 'Plant-01 Precision',
        subtitle: 'Climate-Controlled 5-Axis CNC & Metrology Center',
        description:
          '180,000 sq ft temperature-stabilized machining complex housing 28 multi-axis CNC mills, floor-type horizontal borers, robotic pallet pools, and ISO-17025 metrology laboratories.',
        image: '/media/plant-1.jpg',
        video: '/media/factory-floor.mp4',
        cta: 'Explore Plant-01',
      },
      {
        index: '02',
        title: 'Plant-02 Heavy Bay',
        subtitle: '420,000 Sq Ft Heavy Fabrication, Blast & Heavy-Lift Complex',
        description:
          'Six parallel high-bay structural and vessel fabrication aisles with 200-ton synchronized overhead cranes, 140mm plate rolling presses, automated blast/paint booths, and direct heavy-haul rail access.',
        image: '/media/announcement-plant.jpg',
        video: '/media/announcement-factory.mp4',
        cta: 'Explore Plant-02',
      },
    ],
  },

  news: {
    heading: 'Projects & Insights',
    ctaLabel: 'All case studies',
    highlighted: {
      id: 'bridge-girder-contract',
      date: 'OCT 06, 2026',
      category: 'INFRASTRUCTURE',
      title: 'Bhavya Enterprises Completes 14,500-Ton Orthotropic Steel Deck Fabrication for North Harbor Crossing',
      excerpt:
        'Delivered six weeks ahead of schedule using automated submerged-arc gantry welding and 3D laser-scanned trial assembly across Plant-02.',
      image: '/media/news-bridge.jpg',
      readTime: '6 MIN READ',
      body: [
        'Large-span maritime bridge superstructures demand millimeter-level geometric fidelity across thousands of tons of high-strength thermo-mechanically rolled steel. For the North Harbor Crossing, Bhavya Enterprises fabricated 64 orthotropic box-girder segments weighing up to 175 metric tons each.',
        'Every girder underwent automated multi-wire submerged-arc welding monitored continuously by ForgeOS weld-parameter logging, followed by 100% phased-array ultrasonic inspection and full-scale digital trial fit-up using terrestrial laser scanners.',
        'By validating splice-plate alignment digitally prior to barge loadout, field erection crews achieved zero-rework bolting on site—compressing the critical-path marine lifting window by six full weeks.',
      ],
    },
    articles: [
      {
        id: 'turbine-overhaul-case',
        date: 'SEP 18, 2026',
        category: 'ENERGY',
        title: 'Emergency 42-Ton Steam Turbine Rotor Re-Blading & G1.0 Balancing Delivered in 19 Days',
        excerpt: '24/7 five-axis CNC machining and laser cladding restored a 600 MW baseload generator weeks ahead of outage forecast.',
        readTime: '4 MIN READ',
        image: '/media/cap-turbine.jpg',
        body: [
          'When an unscheduled outage sidelined a 600 MW combined-cycle turbine unit, Bhavya Enterprises mobilized three parallel shifts in Plant-01 to reverse-engineer, CNC-mill, and ultrasonically qualify 112 replacement nickel-alloy rotor blades.',
          'Following automated HVOF journal restoration and high-speed vacuum balancing to ISO 1940 G1.0, the rotor returned to service 11 days earlier than legacy OEM lead times.',
        ],
      },
      {
        id: 'robotic-cell-commissioning',
        date: 'AUG 29, 2026',
        category: 'AUTOMATION',
        title: 'Commissioning a 12-Robot Lights-Out Heavy Chassis Welding Line for Mining Equipment OEM',
        excerpt: 'Vision-guided seam tracking and 7th-axis gantries boosted structural weld throughput by 3.4x with zero defect escapes.',
        readTime: '5 MIN READ',
        image: '/media/cap-robotics.jpg',
        body: [
          'Heavy off-highway dump truck frames involve over 400 meters of thick-plate multi-pass structural welds. Bhavya Enterprises engineered and commissioned a synchronized 12-robot tandem welding complex integrated directly into the client’s ERP.',
          'Structured-light 3D vision compensates dynamically for thermal distortion, holding repeatable penetration and leg-length tolerances across 24-hour lights-out shifts.',
        ],
      },
      {
        id: 'refinery-piping-skids',
        date: 'JUL 14, 2026',
        category: 'EPC & PIPING',
        title: 'Modularizing 480 Tons of Duplex Cryogenic Process Skids for Offshore LNG Terminal',
        excerpt: 'Pre-insulated, hydro-tested, and instrumentation-verified process modules cut offshore hook-up hours by 61%.',
        readTime: '7 MIN READ',
        image: '/media/cap-piping.jpg',
        body: [
          'Executing complex alloy welding offshore multiplies cost and schedule risk. Bhavya Enterprises converted a stick-built piping package into 14 plug-and-play modular process skids fabricated under controlled workshop conditions.',
          'Every spool passed orbital weld radiography, helium leak verification, and full factory acceptance testing before direct roll-on/roll-off barge shipment.',
        ],
      },
    ],
  },

  manifestoCards: [
    {
      id: 'precision-at-scale',
      label: 'TECHNICAL PAPER\nPT — 01 / 02',
      title: 'Precision\nAt Scale',
      bgHex: '#505544',
      textHex: '#FFFFFF',
      cta: 'Read Technical Paper',
      image: '/media/manifesto-1.jpg',
      summary:
        'How digital metrology, 5-axis lights-out CNC automation, and closed-loop QA eliminate the tradeoff between heavy tonnage and micron accuracy.',
      paragraphs: [
        'Historically, heavy engineering shops split into two separate worlds: high-tonnage structural steel yards working to millimeter tolerances, and boutique precision machine shops limited to small batch parts.',
        'At Bhavya Enterprises, we fuse both disciplines under one roof—pairing 200-ton cranage and 140mm heavy plate fabrication with laser-tracked 5-axis machining and automated digital twin inspection.',
      ],
    },
    {
      id: 'rebuilding-industry',
      label: 'TECHNICAL PAPER\nPT — 02 / 02',
      title: 'Rebuilding\nHeavy Industry',
      bgHex: '#8E9291',
      textHex: '#010101',
      cta: 'Read Technical Paper',
      image: '/media/manifesto-2.jpg',
      summary:
        'Why software-defined fabrication plants, modular pre-assembly, and vertical supply chains are essential to deliver next-generation infrastructure on time.',
      paragraphs: [
        'Mega-projects routinely slip years behind schedule because engineering design, procurement, heavy fabrication, and field erection operate in disconnected silos.',
        'By uniting Tekla/CAD engineering, robotic fabrication, NDT certification, and modular trial assembly inside ForgeOS, Bhavya Enterprises compresses delivery timelines by up to 40% with complete material traceability.',
      ],
    },
  ],

  footer: {
    columns: [
      {
        title: 'Engineering',
        links: [
          { label: 'Heavy Fabrication', href: '#products' },
          { label: '5-Axis CNC Machining', href: '#products' },
          { label: 'Robotic Automation', href: '#products' },
          { label: 'Turbine & Energy', href: '#products' },
        ],
      },
      {
        title: 'Facilities',
        links: [
          { label: 'Plant-01 Precision', href: '#arsenal' },
          { label: 'Plant-02 Heavy Bay', href: '#arsenal' },
          { label: 'ForgeOS Digital Twin', href: '#lattice-3d' },
          { label: '3D CAD Explorer', href: '#lattice-3d' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'Case Studies', href: '#news' },
          { label: 'Technical Papers', href: '#manifesto' },
          { label: 'Quality & ISO/ASME', href: '#manifesto' },
          { label: 'Request RFQ', href: '#footer' },
        ],
      },
      {
        title: 'Connect',
        links: [
          { label: 'LinkedIn', href: '#footer', badge: 'LI' },
          { label: 'YouTube', href: '#footer', badge: 'YT' },
          { label: 'X / Twitter', href: '#footer', badge: 'X' },
          { label: 'Instagram', href: '#footer', badge: 'IG' },
        ],
      },
    ],
    legal: ['ISO 9001:2015', 'ASME U / U2 Stamp', 'EN 1090 EXC-4', 'HSE Policy', 'Terms & Conditions'],
  },
};
