/**
 * NorthBridge Bilingual Dictionary (EN / FR)
 * Covers all UI copy, headings, labels, audience tabs, city tour preview, and forms.
 */
(function () {
  var igHandle =
    (window.NB_CONFIG && window.NB_CONFIG.instagramHandle) || 'north.bridgeofficiel';

  window.NB_TRANSLATIONS = {
  en: {
    a11y: {
      skip: 'Skip to main content'
    },
    brand: {
      taglineShort: 'Tech that connects'
    },
    nav: {
      poles: 'Poles',
      why: 'Why Us',
      audience: 'Ecosystem',
      tour: 'City Tour',
      team: 'Team',
      sponsors: 'Sponsors',
      program: 'Program',
      faq: 'FAQ',
      community: 'Community',
      contact: 'Contact',
      summit2027: 'Summit 2027'
    },
    cta: {
      instagram: 'Follow @' + igHandle
    },
    summitBanner: {
      eyebrow: 'Flagship Event · Jan 30–31, 2027 · Tangier',
      title: 'NorthBridge CyberAI Summit 2027 — Hôtel Barceló Tanger',
      desc: '520+ expected attendees, Keynotes, Talk & Show Project, AI Hackathon ("AI Against Digital Fraud") & CTF ("Operation NorthBridge") with 21,000 DH in prizes.',
      cta: 'Go to Event Website'
    },
    hero: {
      badge: 'Born in Northern Morocco · Nationwide Tech Tour',
      taglinePrimary: 'Where events become opportunities',
      taglineSecondary: 'Tech that connects — IT · AI · Cybersecurity · Robotics',
      description:
        'NorthBridge bridges the gap between ambitious students, young tech talents, universities, and recruiting companies. Starting from Tétouan & Tangier to reach cities across Morocco, we turn live hackathons, CTFs, and training into direct career pathways.',
      ctaExplore: 'Explore Our 7 Poles',
      ctaSummit: 'CyberAI Summit 2027',
      ctaJoin: 'Join / Partner With Us',
      ctaInstagram: 'Instagram',
      stat1: 'Activity Poles',
      stat2: 'Moroccan Tour Cities',
      stat3: 'Practice & Employability',
      cardSub: 'Tech that connects · SARL Initiative',
      chip1: 'AI & Cyber CTFs',
      chip2: 'PFE / PFA & Talent Bridge'
    },
    poles: {
      eyebrow: 'What We Do',
      title: 'Our 7 Activity Poles',
      subtitle:
        'An integrated ecosystem combining live competitions, academic partnerships, corporate innovation, hands-on training, and a mobile tech festival.',
      filterAll: 'All 7 Poles',
      filterComp: 'Competitions & Remote',
      filterPartners: 'Schools & Companies',
      filterTraining: 'Training & Showcase',
      filterFestival: 'Carnaval Tech',
      p1: {
        title: 'Tech Events & Competitions',
        desc: 'High-energy challenges designed to test real engineering reflexes under pressure and spotlight top problem solvers.'
      },
      p2: {
        title: 'Schools & Universities',
        desc: 'Direct campus collaborations with ENSA, FST, 1337, and engineering schools to turn academic theory into real-world practice.',
        t1: 'Workshops',
        t2: 'Tech Days',
        t3: 'Mini-Hackathons',
        t4: 'School CTFs',
        t5: 'Career Days',
        t6: 'Practical Projects'
      },
      p3: {
        title: 'Companies & Startups',
        desc: 'Tailored B2B tech programs helping recruiters evaluate talent in action and elevate their employer brand across Morocco.',
        t1: 'Corporate Hackathons',
        t2: 'Company CTFs',
        t3: 'Showcases',
        t4: 'Talent Discovery',
        t5: 'Sponsored Challenges',
        t6: 'Networking'
      },
      p4: {
        title: 'Training & Skill Development',
        desc: 'Intensive hands-on bootcamps and workshops led by partner trainers and industry experts on emerging technologies.',
        t1: 'Cybersecurity',
        t2: 'AI / GenAI',
        t3: 'Robotics'
      },
      p5: {
        badge: 'Flagship',
        title: 'Annual Tech Festival — Carnaval Tech',
        desc: 'Our signature 2-day mobile tech festival traveling from city to city with a full production kit, uniting competition, demos, and hiring.',
        t1: 'Tech Talks',
        t2: 'AI & Robotics Zones',
        t3: 'Exhibitions',
        t4: 'Awards'
      },
      p6: {
        title: 'Online Challenges',
        desc: 'Remote coding, AI, and security challenges open simultaneously across multiple Moroccan cities via our Knowledge Hub.',
        t1: 'Multi-City Access',
        t2: 'Remote CTF',
        t3: 'Live Streaming',
        t4: 'Knowledge Hub'
      },
      p7: {
        title: 'Tech Project Showcase',
        desc: 'A dedicated exhibition space where student builders present working apps, AI prototypes, robots, and security tools to recruiters.',
        t1: 'Web & Mobile Apps',
        t2: 'AI Prototypes',
        t3: 'Robotics',
        t4: 'Cybersecurity'
      }
    },
    why: {
      eyebrow: 'Our Differentiator',
      title: 'Why NorthBridge?',
      subtitle:
        'Built to overcome geographic centralization, passive paper resumes, and disconnected online formats.',
      traditionalLabel: 'Traditional Model',
      nbLabel: 'NorthBridge Approach',
      c1: {
        badge: 'Geographic Equity',
        title: 'Mobile Regional Tour vs. Static Events',
        old: 'Centralized salons in Casablanca & Marrakech with high travel barriers for students in Tétouan, Tangier, Fes, or Oujda.',
        new: 'An agile mobile festival traveling directly to regional campuses beyond the Casa-Rabat axis with zero travel hurdles.'
      },
      c2: {
        badge: 'Merit Through Practice',
        title: 'Live Technical Proof vs. Passive CVs',
        old: 'Static PDF resumes dropped at booths where qualified regional talent gets lost in the crowd.',
        new: 'Recruiters observe candidates live during AI hackathons, Cyber CTFs, and live coding challenges before hiring.'
      },
      c3: {
        badge: 'Carnaval Tech Spirit',
        title: 'Immersive Community vs. Purely Virtual',
        old: 'Isolated webinars or fragmented campus club activities with limited corporate ties and short lifespan.',
        new: 'High-energy 2-day in-person festivals backed by a hybrid Knowledge Hub platform for continuous year-round engagement.'
      },
      logisticsTitle: 'How Our Mobile Festival Works — 3-Step Agile Logistics',
      logisticsTag: '2-Day Edition Blueprint',
      step1: {
        title: 'Prepare',
        desc: 'Select the host city, align with local university partners, and mobilize sponsors & volunteers.'
      },
      step2: {
        title: 'Transport & Setup',
        desc: 'Deploy the mobile tech kit (screens, audio, workstations) with full pre-event technical checks.'
      },
      step3: {
        title: 'Animate & Capitalize',
        desc: 'Run 2 days of challenges, Career Corner & talks, then measure hiring & Kaizen metrics.'
      }
    },
    audience: {
      eyebrow: 'Built For Everyone',
      title: 'Value Across the Tech Ecosystem',
      subtitle:
        'Every stakeholder gains concrete, measurable outcomes — from first PFE internships to qualified engineering hires.',
      tabs: {
        students: 'Students & Talents',
        schools: 'Schools & Universities',
        companies: 'Companies & Startups',
        experts: 'Experts & Mentors'
      },
      cards: {
        students: {
          kicker: 'For Students & Young Tech Talents',
          title: 'Prove your code. Land your PFE, PFA, or first tech job.',
          lead: 'Skip generic resume queues. Demonstrate real problem-solving in AI, Cybersecurity, Web, and Robotics directly in front of hiring tech leads.',
          benefits: [
            { title: 'Direct PFE / PFA & Job Access', desc: 'Connect with recruiting startups and tech employers at Career Corner without intermediaries.' },
            { title: 'Live Skill Proof', desc: 'Build undeniable credibility through ranked CTF flags, hackathon prototypes, and Project Showcase demos.' },
            { title: 'Practical Upskilling', desc: 'Learn Cybersecurity, GenAI, Cloud, Python, Git/GitHub, and Robotics with seasoned practitioners.' },
            { title: 'Zero Travel Barrier', desc: 'Access national-caliber tech events right in your region, from northern Morocco to every tour stop.' }
          ],
          shortTitle: 'Students',
          shortDesc: 'Direct PFE/PFA & first-job access through live technical proof.'
        },
        schools: {
          kicker: 'For Schools & Universities (ENSA, FST, 1337...)',
          title: 'Elevate campus tech culture with turnkey industry events.',
          lead: 'Partner with NorthBridge to bring structured competitions, practical workshops, and real IT recruiters onto your campus.',
          benefits: [
            { title: 'Co-Branded Tech Days & CTFs', desc: 'Host professionally organized mini-hackathons, school CTFs, and hands-on workshops.' },
            { title: 'Stronger Graduate Employability', desc: 'Bridge coursework and industry expectations via Career Days and company-sponsored challenges.' },
            { title: 'Student Project Visibility', desc: 'Spotlight your top student innovators inside the Tech Project Showcase.' },
            { title: 'National Network Reach', desc: 'Plug your campus into a growing inter-university Moroccan tech community.' }
          ],
          shortTitle: 'Schools & Universities',
          shortDesc: 'Turnkey tech days, school CTFs, workshops & Career Days.'
        },
        companies: {
          kicker: 'For Companies, Startups & Sponsors',
          title: 'Source qualified IT talent by watching them build.',
          lead: 'Cut hiring time and recruitment guesswork by evaluating engineers live in realistic technical scenarios across under-tapped Moroccan talent hubs.',
          benefits: [
            { title: 'Qualified Regional Sourcing', desc: 'Access high-potential profiles in Tétouan, Tangier, Fes, Agadir, and Marrakech beyond Casa-Rabat.' },
            { title: 'Real-Time Technical Evaluation', desc: 'Observe coding discipline, teamwork, and security mindset during Corporate Hackathons & CTFs.' },
            { title: 'High-Impact Employer Branding', desc: 'Position your engineering brand in front of hundreds of future Moroccan tech leaders.' },
            { title: 'Sponsored Innovation Challenges', desc: 'Turn your real business problems into hackathon tracks with Company Showcases.' }
          ],
          shortTitle: 'Companies & Startups',
          shortDesc: 'Qualified IT sourcing, lower hiring cost & employer branding.'
        },
        experts: {
          kicker: 'For Experts, Trainers & Mentors',
          title: 'Share your craft and shape Morocco’s next tech generation.',
          lead: 'Join our speaker and trainer roster to deliver masterclasses, mentor hackathon squads, and judge live engineering demos.',
          benefits: [
            { title: 'High-Engagement Tech Talks', desc: 'Speak to motivated, technical student and junior-developer audiences.' },
            { title: 'Hands-On Bootcamp Delivery', desc: 'Lead specialized workshops in GenAI, Zero-day security, Cloud, or Robotics.' },
            { title: 'Jury & Talent Mentoring', desc: 'Guide teams during 24h/48h sprints and identify standout engineers early.' },
            { title: 'Hybrid Knowledge Hub Reach', desc: 'Amplify your sessions regionally and online through live streaming.' }
          ],
          shortTitle: 'Experts & Trainers',
          shortDesc: 'High-impact talks, mentorship, jury roles & regional influence.'
        }
      }
    },
    tour: {
      eyebrow: 'Regional Roadmap & Platform',
      title: 'City Tour & Live Dashboard Preview',
      subtitle:
        'Starting in Tétouan and Tangier before expanding across Morocco. Select a city below to preview its live tour metrics and platform status.',
      status: {
        active: 'Launch Hub',
        next: 'Next Stop',
        planned: 'Phase 2',
        expansion: 'Phase 3'
      },
      dash: {
        navDashboard: 'Dashboard',
        navEvents: 'Events',
        navRegs: 'Registrations',
        navCompanies: 'Companies',
        navTraining: 'Training',
        navTour: 'City Tour',
        illustrative: 'Illustrative preview metrics',
        bannerEyebrow: 'NorthBridge Knowledge Hub',
        kpiParticipants: 'Participants',
        kpiTeams: 'Teams',
        kpiEvents: 'Events',
        kpiPartners: 'Partner Companies',
        chartTitle: 'Registration Growth (W1 – W6)',
        mapTitle: 'Morocco City Tour',
        mapBadge: 'North → National',
        progressTitle: 'Platform & Knowledge Hub Rollout',
        m1: 'Design & Prototype',
        m2: 'Core Development',
        m3: 'Pilot Testing',
        m4: 'Public Launch'
      },
      cities: {
        tetouan: {
          name: 'Tétouan',
          bannerTitle: 'Edition Overview — Tétouan',
          bannerSub: 'ENSA Tétouan · FST · Northern Morocco Launch Hub',
          statusBadge: 'Active Launch Hub',
          participants: '2,850',
          participantsTrend: '+12%',
          teams: '45',
          teamsTrend: '+8%',
          events: '12',
          eventsTrend: '+10%',
          partners: '320',
          partnersTrend: '+15%',
          peak: 'Peak: 2,850',
          progress: 75,
          series: [1150, 1520, 1980, 2240, 2510, 2850]
        },
        tangier: {
          name: 'Tangier',
          bannerTitle: 'Edition Overview — Tangier',
          bannerSub: 'ENSA Tanger · FSTT · Technopark Northern Corridor',
          statusBadge: 'Next Tour Stop',
          participants: '2,140',
          participantsTrend: '+18%',
          teams: '38',
          teamsTrend: '+14%',
          events: '9',
          eventsTrend: '+12%',
          partners: '260',
          partnersTrend: '+11%',
          peak: 'Target: 2,140',
          progress: 80,
          series: [840, 1120, 1390, 1680, 1910, 2140]
        },
        fes: {
          name: 'Fes',
          bannerTitle: 'Edition Overview — Fes',
          bannerSub: 'ENSA Fès · USMBA · Central-North Campus Tour',
          statusBadge: 'Phase 2 Scheduled',
          participants: '1,760',
          participantsTrend: '+14%',
          teams: '32',
          teamsTrend: '+9%',
          events: '7',
          eventsTrend: '+8%',
          partners: '190',
          partnersTrend: '+10%',
          peak: 'Target: 1,760',
          progress: 65,
          series: [620, 880, 1080, 1320, 1540, 1760]
        },
        marrakech: {
          name: 'Marrakech',
          bannerTitle: 'Edition Overview — Marrakech',
          bannerSub: 'ENSA · FSTG · Regional Carnaval Tech Stop',
          statusBadge: 'Phase 2 Scheduled',
          participants: '2,320',
          participantsTrend: '+16%',
          teams: '41',
          teamsTrend: '+11%',
          events: '10',
          eventsTrend: '+13%',
          partners: '245',
          partnersTrend: '+14%',
          peak: 'Target: 2,320',
          progress: 60,
          series: [780, 1090, 1410, 1720, 2040, 2320]
        },
        agadir: {
          name: 'Agadir',
          bannerTitle: 'Edition Overview — Agadir',
          bannerSub: 'ENSA Agadir · UIZ · Southern Expansion Hub',
          statusBadge: 'Phase 3 Expansion',
          participants: '1,620',
          participantsTrend: '+21%',
          teams: '29',
          teamsTrend: '+15%',
          events: '6',
          eventsTrend: '+12%',
          partners: '175',
          partnersTrend: '+16%',
          peak: 'Target: 1,620',
          progress: 55,
          series: [490, 720, 940, 1180, 1410, 1620]
        }
      }
    },
    team: {
      eyebrow: 'Governance & Organization',
      title: 'Leadership Team & 6 Departments',
      subtitle:
        'A 5-associate SARL leadership team organized across 6 operational departments to deliver regional tech events, practical training, and employer partnerships.',
      membersTitle: 'Founding Leadership Team',
      adjustNote: '* Assignment split between Events & Competitions and Training & Content can be fine-tuned per edition.',
      m1: {
        name: 'Majida',
        fullName: 'Abdelouahab Majida',
        role: 'CEO · Tech & Digital Platform Dept.',
        desc: 'Leads overall strategy, Knowledge Hub & digital platform architecture, and co-manages Finance & Administration.'
      },
      m2: {
        name: 'Raouia',
        fullName: 'Bouajaj Raouia',
        role: 'Deputy CEO & HR · Partnerships & Commercial Dept.',
        desc: 'Heads HR, university & corporate partnerships, commercial sponsorships, and co-manages Finance & Administration.'
      },
      m3: {
        name: 'Aya',
        fullName: 'El Mtili Aya',
        role: 'Marketing, Communication & Media Dept.',
        desc: 'Drives brand identity, digital campaigns, Instagram community growth, and visual event coverage.'
      },
      m4: {
        name: 'Mariam & Yassmina',
        fullName: 'Ouattassi Mariam · Sghiar Yassmina',
        role: 'Events & Competitions + Training & Content Depts.',
        desc: 'Coordinate 1) Events & Competitions (hackathons, CTFs, festival logistics) and 2) Training & Content (AI, Cyber, Robotics workshops & curricula).'
      },
      deptsTitle: 'Our 6 Structured Departments',
      d1: {
        num: '01',
        title: 'Events & Competitions Dept.',
        desc: 'Hackathons, Cyber CTFs, coding/robotics challenges, festival logistics, and on-site jury execution.'
      },
      d2: {
        num: '02',
        title: 'Training & Content Dept.',
        desc: 'Hands-on bootcamps, technical workshops (AI, Cyber, Python, Cloud, Robotics), and speaker curation.'
      },
      d3: {
        num: '03',
        title: 'Tech & Digital Platform Dept.',
        desc: 'NorthBridge web platform, Knowledge Hub, online challenge infrastructure, and live dashboards.'
      },
      d4: {
        num: '04',
        title: 'Partnerships & Commercial Dept.',
        desc: 'Corporate sponsoring, Career Corner recruitment packs, and institutional agreements with schools.'
      },
      d5: {
        num: '05',
        title: 'Marketing & Communication Dept.',
        desc: 'Brand strategy, @north.bridgeofficiel social media, campus outreach, and event media production.'
      },
      d6: {
        num: '06',
        title: 'Finance & Administrative Dept.',
        desc: 'SARL governance, event budgeting, sponsor invoicing, and agile Kaizen cost control.'
      }
    },
    sponsors: {
      eyebrow: 'Sponsor Kit',
      title: 'Sponsoring Packs (Bronze · Silver · Gold)',
      subtitle:
        'Connect directly with top regional engineering & IT talent across Morocco through tailored sponsorship packages ranging from 3,000 to 50,000 MAD per event.',
      bronze: {
        tier: 'Pack Bronze',
        price: 'From 3,000 MAD',
        summary: 'Essential brand presence and ecosystem visibility during an edition.',
        b1: 'Logo placement on digital & event communication materials',
        b2: 'Official partner mention during opening & social posts',
        b3: 'Access to Career Corner & networking sessions'
      },
      silver: {
        tier: 'Pack Silver',
        price: '10,000 – 20,000 MAD',
        summary: 'Active campus engagement, booth presence, and talent sourcing.',
        b1: 'Enhanced branding on stage backdrops & event banners',
        b2: 'Dedicated booth / showcase corner (depending on venue)',
        b3: 'Company pitch or technical workshop slot',
        b4: 'Curated access to participant CVs & top competition profiles'
      },
      gold: {
        badge: 'Maximum Impact',
        tier: 'Pack Gold',
        price: '35,000 – 50,000 MAD',
        summary: 'Headline co-branding, flagship challenge ownership, and priority hiring.',
        b1: 'Major event sponsor / co-branding across all media & press',
        b2: 'Flagship keynote talk, sponsored hackathon/CTF track & jury seat',
        b3: 'Premium booth & priority PFE/PFA recruitment corner',
        b4: 'Maximum employer branding & post-event talent report'
      },
      note: 'Note: Sponsorship amounts and deliverables adapt flexibly to each event format (3,000 to 50,000 MAD per event).',
      cta: 'Request Sponsor Kit / Partner Now'
    },
    program: {
      eyebrow: 'Festival Blueprint',
      title: 'Typical 2-Day Festival Program',
      subtitle:
        'An action-packed 48-hour Carnaval Tech format combining high-level talks, live engineering competitions, hands-on workshops, and direct hiring.',
      day1Tab: 'Day 1 · Launch & Build',
      day2Tab: 'Day 2 · Demos & Hiring',
      day1: {
        badge: 'Day 1 — Kickoff, Talks & Challenge Launch',
        items: [
          { time: '08:30 – 09:30', title: 'Welcome, Badges & Team Check-In', desc: 'Participant onboarding, kit distribution, and campus networking coffee.' },
          { time: '09:30 – 10:30', title: 'Opening Ceremony & Keynote Talk', desc: 'Welcome word from NorthBridge, host university, and headline sponsors.' },
          { time: '10:45 – 12:30', title: 'Tech Panels & Practical Workshops', desc: 'Parallel sessions on GenAI, Zero-Day Cybersecurity, Cloud, and Git/GitHub.' },
          { time: '14:00 – 18:00', title: 'Hackathon, Cyber CTF & Robotics Kickoff', desc: 'Official launch of live coding, AI, and security challenges with mentor support.' },
          { time: '18:00 – 19:30', title: 'Networking & Speed-Mentoring', desc: 'Informal exchanges between students, trainers, startups, and recruiters.' }
        ]
      },
      day2: {
        badge: 'Day 2 — Final Sprint, Career Corner & Awards',
        items: [
          { time: '09:00 – 12:00', title: 'Final Sprint & AI / Robotics Zones', desc: 'Last build hours for teams alongside open AI, Robotics & Project Showcase booths.' },
          { time: '12:00 – 14:30', title: 'Career Corner & PFE / PFA Interviews', desc: 'Live technical conversations and internship/job matching with partner companies.' },
          { time: '14:30 – 16:30', title: 'Team Pitches & Live Jury Demos', desc: 'Finalist teams present working prototypes and CTF write-ups to industry judges.' },
          { time: '16:45 – 17:45', title: 'Awards Ceremony & Partner Prizes', desc: 'Announcement of Hackathon, CTF, and Project Showcase winners + certificates.' },
          { time: '17:45 – 18:30', title: 'Closing & Community Photo', desc: 'Official wrap-up, next city tour announcement, and Kaizen feedback collection.' }
        ]
      }
    },
    faq: {
      eyebrow: 'Questions & Answers',
      title: 'Frequently Asked Questions',
      subtitle: 'Everything students, schools, and partner companies ask before joining a NorthBridge edition.',
      items: [
        {
          q: 'Is it paid or free?',
          a: 'Access depends on the profile and event format: campus talks, visitor zones, and several student initiatives are free or offered at accessible student rates, while specialized bootcamps or specific competition passes are clearly detailed per edition.'
        },
        {
          q: 'Do I need to be an IT student to join?',
          a: 'No! NorthBridge is open to motivated students from all academic backgrounds (engineering, science, business, design, communication) as well as young self-taught talents and tech professionals interested in AI, cybersecurity, product, and innovation.'
        },
        {
          q: 'How can I register for upcoming hackathons, CTFs, or workshops?',
          a: 'Simply fill out the registration form below choosing your profile (Student, School, Company, or Expert) and follow @north.bridgeofficiel on Instagram for open registration links and edition dates.'
        },
        {
          q: 'Which cities does NorthBridge cover?',
          a: 'We start in northern Morocco (Tétouan & Tangier) and travel across the Kingdom (Fes, Marrakech, Agadir, and more) through our mobile Carnaval Tech tour, alongside remote Online Challenges open to all Moroccan cities.'
        },
        {
          q: 'How can a company or school become a partner or sponsor?',
          a: 'Companies can choose from our Bronze, Silver, or Gold packs (3,000 to 50,000 MAD per event) or sponsor custom challenges, while schools can co-host Tech Days and Career Days. Reach out via the form below or email contact@northbridge.ma.'
        }
      ]
    },
    community: {
      eyebrow: 'Community & Live Updates',
      title: 'Join the NorthBridge Community on Instagram',
      desc: 'Follow behind-the-scenes preparations, hackathon recaps, upcoming CTF announcements, speaker reveals, and open PFE/PFA challenges directly on our official Instagram page.',
      cta: '@' + igHandle + ' on Instagram',
      ctaSecondary: 'Get Involved',
      handleSub: 'Where events become opportunities',
      h1: 'Hackathon & CTF Highlights',
      h2: 'Carnaval Tech Tour Dates',
      h3: 'Campus Workshops & PFE Offers',
      teamLabel: 'Founded & driven by a 5-associate SARL team:'
    },
    contact: {
      eyebrow: 'Take Action',
      title: 'Join, Host, or Sponsor an Edition',
      subtitle:
        'Whether you are a student ready to prove your skills, a school wanting to host a Tech Day, or a company looking for top IT/AI/Cyber talent, let’s build the next bridge together.',
      card1Title: 'For Students & Talents',
      card1Desc: 'Register early for CTFs, hackathons, training bootcamps, and project showcases.',
      card2Title: 'For Schools & Companies',
      card2Desc: 'Co-organize campus events, sponsor challenges, or recruit directly at Career Corner.',
      emailLabel: 'Direct Contact Email',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      socialPrompt: 'Prefer reaching out on Instagram?'
    },
    form: {
      roleLabel: 'I am joining as',
      roleStudent: 'Student / Talent',
      roleSchool: 'School / University',
      roleCompany: 'Company / Sponsor',
      roleExpert: 'Expert / Trainer',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g., Youssef El Amrani',
      emailLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      orgLabel: 'School / Company / Track',
      orgPlaceholder: 'e.g., ENSA Tétouan, AI / Cyber',
      cityLabel: 'City',
      cityOther: 'Other Moroccan City',
      messageLabel: 'Message / Interest',
      messagePlaceholder: 'Tell us about your interest (CTF, PFE, sponsorship, workshop...)',
      submit: 'Send Registration / Inquiry',
      errorRequired: 'Please enter your name, a valid email address, and a short message.',
      successTitle: 'Request Received!',
      successBody:
        'Thank you for connecting with NorthBridge. Our team will reach out shortly with next steps for your selected track.',
      sendAnother: 'Submit Another Request',
      rolePlaceholders: {
        student: {
          org: 'e.g., ENSA Tétouan · Cybersecurity / AI',
          msg: 'I want to participate in upcoming hackathons, CTFs, or PFE opportunities...'
        },
        school: {
          org: 'e.g., FST / ENSA / University Club',
          msg: 'We would like to host a Tech Day, school CTF, or Career Day on our campus...'
        },
        company: {
          org: 'e.g., Tech Startup / Enterprise Name',
          msg: 'We want to sponsor a challenge, host a corporate hackathon, or recruit IT/AI talent...'
        },
        expert: {
          org: 'e.g., Senior Cloud / GenAI / Security Engineer',
          msg: 'I would like to lead a workshop, deliver a tech talk, or mentor participants...'
        }
      }
    },
    footer: {
      mission:
        '"Where events become opportunities" — Connecting Moroccan tech talent, schools, and companies from northern Morocco to the entire Kingdom.',
      linksTitle: 'Navigation',
      citiesTitle: 'Tour Hubs',
      socialTitle: 'Connect',
      legal: 'SARL Initiative · Northern Morocco',
      rights: 'All rights reserved.'
    }
  },

  fr: {
    a11y: {
      skip: 'Aller au contenu principal'
    },
    brand: {
      taglineShort: 'Tech that connects'
    },
    nav: {
      poles: 'Pôles',
      why: 'Pourquoi nous',
      audience: 'Écosystème',
      tour: 'Tournée',
      team: 'Équipe',
      sponsors: 'Sponsors',
      program: 'Programme',
      faq: 'FAQ',
      community: 'Communauté',
      contact: 'Contact',
      summit2027: 'Summit 2027'
    },
    cta: {
      instagram: 'Suivre @' + igHandle
    },
    summitBanner: {
      eyebrow: 'Événement Phare · 30–31 Janv. 2027 · Tanger',
      title: 'NorthBridge CyberAI Summit 2027 — Hôtel Barceló Tanger',
      desc: '520+ participants prévus, Conférences, Talk & Show Project, Hackathon IA (« L’IA contre la fraude numérique ») & CTF (« Opération NorthBridge ») avec 21 000 DH de prix.',
      cta: 'Accéder au site de l’événement'
    },
    hero: {
      badge: 'Né dans le Nord du Maroc · Tournée Tech Nationale',
      taglinePrimary: 'Where events become opportunities',
      taglineSecondary: 'Tech that connects — IT · IA · Cybersécurité · Robotique',
      description:
        'NorthBridge relie les étudiants ambitieux, les jeunes talents tech, les écoles/universités et les entreprises qui recrutent. En partant de Tétouan et Tanger pour toucher tout le Maroc, nous transformons hackathons, CTF et formations en passerelles concrètes vers l’emploi.',
      ctaExplore: 'Découvrir nos 7 pôles',
      ctaSummit: 'CyberAI Summit 2027',
      ctaJoin: 'Rejoindre / Partenaire',
      ctaInstagram: 'Instagram',
      stat1: 'Pôles d’activité',
      stat2: 'Villes de la tournée',
      stat3: 'Pratique & Employabilité',
      cardSub: 'Tech that connects · Initiative SARL',
      chip1: 'IA & Cyber CTF',
      chip2: 'Stages PFE / PFA & Emploi'
    },
    poles: {
      eyebrow: 'Nos Activités',
      title: 'Nos 7 Pôles d’Activité',
      subtitle:
        'Un écosystème complet réunissant compétitions en direct, partenariats académiques, défis entreprises, formations pratiques et festival itinérant.',
      filterAll: 'Tous les 7 pôles',
      filterComp: 'Compétitions & Online',
      filterPartners: 'Écoles & Entreprises',
      filterTraining: 'Formation & Showcase',
      filterFestival: 'Carnaval Tech',
      p1: {
        title: 'Événements & Compétitions Tech',
        desc: 'Des défis intensifs conçus pour tester les vrais réflexes techniques sous pression et révéler les meilleurs talents.'
      },
      p2: {
        title: 'Collaboration Écoles & Universités',
        desc: 'Partenariats directs avec les campus (ENSA, FST, 1337, universités) pour relier la formation académique au terrain.',
        t1: 'Workshops',
        t2: 'Journées Tech',
        t3: 'Mini-Hackathons',
        t4: 'CTF d’école',
        t5: 'Career Days',
        t6: 'Projets pratiques'
      },
      p3: {
        title: 'Collaboration Entreprises & Startups',
        desc: 'Programmes B2B sur mesure permettant aux recruteurs d’évaluer les candidats sur le concret et de valoriser leur marque employeur.',
        t1: 'Corporate Hackathons',
        t2: 'CTF Entreprises',
        t3: 'Company Showcases',
        t4: 'Talent Discovery',
        t5: 'Challenges sponsorisés',
        t6: 'Networking'
      },
      p4: {
        title: 'Formation & Développement des Compétences',
        desc: 'Ateliers et bootcamps pratiques animés par des formateurs et experts partenaires sur les technologies émergentes.',
        t1: 'Cybersécurité',
        t2: 'IA / GenAI',
        t3: 'Robotique'
      },
      p5: {
        badge: 'Événement Phare',
        title: 'Festival Technologique Annuel — Carnaval Tech',
        desc: 'Notre grand festival itinérant de 2 jours voyageant de ville en ville avec un kit mobile complet : compétitions, démos et recrutement.',
        t1: 'Conférences Tech',
        t2: 'Zones IA & Robotique',
        t3: 'Expositions',
        t4: 'Remise de prix'
      },
      p6: {
        title: 'Online Challenges',
        desc: 'Défis de programmation, d’IA et de sécurité à distance ouverts simultanément aux étudiants de plusieurs villes du Maroc.',
        t1: 'Multi-villes',
        t2: 'CTF à distance',
        t3: 'Live Streaming',
        t4: 'Knowledge Hub'
      },
      p7: {
        title: 'Tech Project Showcase',
        desc: 'Un espace d’exposition dédié où les étudiants présentent leurs applications, prototypes IA, robots et outils cyber aux recruteurs.',
        t1: 'Apps Web & Mobile',
        t2: 'Prototypes IA',
        t3: 'Robotique',
        t4: 'Cybersécurité'
      }
    },
    why: {
      eyebrow: 'Notre Différence',
      title: 'Pourquoi NorthBridge ?',
      subtitle:
        'Pensé pour dépasser la centralisation géographique, les CV papier passifs et les formats purement virtuels.',
      traditionalLabel: 'Modèle Classique',
      nbLabel: 'Approche NorthBridge',
      c1: {
        badge: 'Équité Territoriale',
        title: 'Itinérant vs Salons Statiques',
        old: 'Des salons centralisés sur l’axe Casablanca-Marrakech avec des frais de déplacement élevés pour les étudiants de Tétouan, Tanger, Fès ou Oujda.',
        new: 'Un festival mobile agile qui se déplace directement vers les régions hors axe Casa-Rabat, sans frais de transport pour les étudiants.'
      },
      c2: {
        badge: 'Mérite par la Pratique',
        title: 'Preuve Technique vs CV Papier',
        old: 'Un dépôt passif de CV où les meilleurs profils régionaux restent noyés dans la masse.',
        new: 'Une évaluation en direct : les recruteurs observent les candidats coder, résoudre des CTF et concevoir des solutions IA en situation réelle.'
      },
      c3: {
        badge: 'Esprit Carnaval Tech',
        title: 'Immersion Physique vs Virtualité',
        old: 'Des webinaires isolés ou des événements de clubs locaux à portée limitée et sans pont durable vers l’emploi.',
        new: 'Une vraie rencontre humaine de 2 jours sur le terrain, prolongée toute l’année par notre plateforme hybride Knowledge Hub.'
      },
      logisticsTitle: 'Notre Logistique Mobile — 3 Étapes Agiles',
      logisticsTag: 'Format Édition 2 Jours',
      step1: {
        title: 'Préparer',
        desc: 'Choisir la ville d’accueil, mobiliser les partenaires universitaires locaux, sponsors et bénévoles.'
      },
      step2: {
        title: 'Transporter & Installer',
        desc: 'Acheminer le kit mobile (écrans, son, postes) et effectuer les tests techniques complets avant ouverture.'
      },
      step3: {
        title: 'Animer & Capitaliser',
        desc: 'Piloter 2 jours de défis, Career Corner et conférences, puis analyser les résultats et retours RH (Kaizen).'
      }
    },
    audience: {
      eyebrow: 'Pour Chaque Acteur',
      title: 'Valeur Ajoutée pour Tout l’Écosystème',
      subtitle:
        'Chaque participant repart avec des résultats concrets : du décrochage d’un stage PFE/PFA au recrutement de profils IT qualifiés.',
      tabs: {
        students: 'Étudiants & Talents',
        schools: 'Écoles & Universités',
        companies: 'Entreprises & Startups',
        experts: 'Experts & Formateurs'
      },
      cards: {
        students: {
          kicker: 'Pour les Étudiants & Jeunes Talents',
          title: 'Prouvez vos compétences en direct. Décrochez votre PFE ou emploi.',
          lead: 'Ne laissez plus votre potentiel résumé sur une feuille A4. Démontrez votre niveau en IA, Cybersécurité, Dev et Robotique face aux recruteurs.',
          benefits: [
            { title: 'Accès direct PFE / PFA & Emploi', desc: 'Rencontrez les entreprises partenaires au Career Corner et accédez aux offres sans intermédiaires.' },
            { title: 'Preuve de compétence en direct', desc: 'Validez votre savoir-faire via des classements CTF, hackathons et démos au Project Showcase.' },
            { title: 'Montée en compétences pratique', desc: 'Formez-vous en Cybersécurité, GenAI, Cloud, Python, Git/GitHub et Robotique avec des experts.' },
            { title: 'Proximité régionale', desc: 'Vivez des événements de niveau national directement dans votre ville, du Nord à tout le Royaume.' }
          ],
          shortTitle: 'Étudiants',
          shortDesc: 'Accès direct PFE/PFA et premier emploi grâce à la preuve technique.'
        },
        schools: {
          kicker: 'Pour les Écoles & Universités (ENSA, FST, 1337...)',
          title: 'Dynamisez vos campus avec des événements tech clés en main.',
          lead: 'Collaborez avec NorthBridge pour offrir à vos étudiants des compétitions structurées, des ateliers pratiques et des rencontres directes avec le marché.',
          benefits: [
            { title: 'Journées Tech & CTF de campus', desc: 'Organisez des mini-hackathons, CTF d’école et ateliers encadrés de qualité professionnelle.' },
            { title: 'Insertion professionnelle renforcée', desc: 'Connectez vos promotions aux entreprises IT via des Career Days et challenges sponsorisés.' },
            { title: 'Valorisation des projets étudiants', desc: 'Exposez les meilleures réalisations de vos élèves ingénieurs au Tech Project Showcase.' },
            { title: 'Rayonnement inter-régional', desc: 'Intégrez votre établissement dans un réseau national dynamique d’écoles et de talents.' }
          ],
          shortTitle: 'Écoles & Universités',
          shortDesc: 'Journées tech, CTF d’école, ateliers pratiques et Career Days.'
        },
        companies: {
          kicker: 'Pour les Entreprises, Startups & Sponsors',
          title: 'Recrutez des profils IT qualifiés en les voyant coder.',
          lead: 'Réduisez vos délais et coûts de recrutement en évaluant les candidats sur des cas techniques concrets au cœur des viviers régionaux marocains.',
          benefits: [
            { title: 'Sourcing qualifié hors Casa-Rabat', desc: 'Accédez à des talents motivés à Tétouan, Tanger, Fès, Agadir et Marrakech.' },
            { title: 'Évaluation technique réelle', desc: 'Observez le code, l’esprit d’équipe et la rigueur cyber pendant des Corporate Hackathons & CTF.' },
            { title: 'Marque employeur valorisée', desc: 'Affirmez votre leadership technologique auprès des futurs ingénieurs du Maroc.' },
            { title: 'Challenges sponsorisés sur mesure', desc: 'Soumettez vos problématiques métiers et repérez les meilleures équipes lors des Company Showcases.' }
          ],
          shortTitle: 'Entreprises & Startups',
          shortDesc: 'Sourcing IT qualifié, coûts réduits et marque employeur.'
        },
        experts: {
          kicker: 'Pour les Experts, Formateurs & Mentors',
          title: 'Partagez votre expertise et inspirez la relève tech marocaine.',
          lead: 'Rejoignez notre réseau d’intervenants pour animer des conférences, encadrer des ateliers pratiques et faire partie des jurys techniques.',
          benefits: [
            { title: 'Talks à fort impact', desc: 'Intervenez devant un public étudiant et développeur passionné et pragmatique.' },
            { title: 'Animation de bootcamps', desc: 'Transmettez les dernières pratiques en GenAI, sécurité Zero-day, Cloud ou Robotique.' },
            { title: 'Mentorat & Jury technique', desc: 'Accompagnez les équipes pendant les sprints et repérez les talents prometteurs.' },
            { title: 'Diffusion sur le Knowledge Hub', desc: 'Étendez l’impact de vos sessions grâce au streaming et à l’apprentissage hybride.' }
          ],
          shortTitle: 'Experts & Formateurs',
          shortDesc: 'Conférences, mentorat, jurys techniques et rayonnement régional.'
        }
      }
    },
    tour: {
      eyebrow: 'Feuille de Route & Plateforme',
      title: 'Tournée des Villes & Aperçu du Tableau de Bord',
      subtitle:
        'Un lancement à Tétouan et Tanger avant de rayonner dans tout le Maroc. Sélectionnez une ville pour visualiser ses indicateurs et l’avancement.',
      status: {
        active: 'Pôle Lancement',
        next: 'Prochaine Étape',
        planned: 'Phase 2',
        expansion: 'Phase 3'
      },
      dash: {
        navDashboard: 'Tableau de bord',
        navEvents: 'Événements',
        navRegs: 'Inscriptions',
        navCompanies: 'Entreprises',
        navTraining: 'Formation',
        navTour: 'Tournée des villes',
        illustrative: 'Données illustratives de démonstration',
        bannerEyebrow: 'NorthBridge Knowledge Hub',
        kpiParticipants: 'Participants',
        kpiTeams: 'Équipes',
        kpiEvents: 'Événements',
        kpiPartners: 'Entreprises partenaires',
        chartTitle: 'Évolution des inscriptions (S1 – S6)',
        mapTitle: 'Tournée des villes du Maroc',
        mapBadge: 'Nord → National',
        progressTitle: 'Avancement du site web & de la plateforme',
        m1: 'Maquette & Design',
        m2: 'Développement',
        m3: 'Tests pilotes',
        m4: 'Mise en ligne'
      },
      cities: {
        tetouan: {
          name: 'Tétouan',
          bannerTitle: 'Tableau de bord — Tétouan',
          bannerSub: 'ENSA Tétouan · FST · Pôle de lancement Nord',
          statusBadge: 'Pôle Actif (Lancement)',
          participants: '2 850',
          participantsTrend: '+12%',
          teams: '45',
          teamsTrend: '+8%',
          events: '12',
          eventsTrend: '+10%',
          partners: '320',
          partnersTrend: '+15%',
          peak: 'Pic : 2 850',
          progress: 75,
          series: [1150, 1520, 1980, 2240, 2510, 2850]
        },
        tangier: {
          name: 'Tanger',
          bannerTitle: 'Tableau de bord — Tanger',
          bannerSub: 'ENSA Tanger · FSTT · Corridor Technologique du Nord',
          statusBadge: 'Prochaine Étape',
          participants: '2 140',
          participantsTrend: '+18%',
          teams: '38',
          teamsTrend: '+14%',
          events: '9',
          eventsTrend: '+12%',
          partners: '260',
          partnersTrend: '+11%',
          peak: 'Objectif : 2 140',
          progress: 80,
          series: [840, 1120, 1390, 1680, 1910, 2140]
        },
        fes: {
          name: 'Fès',
          bannerTitle: 'Tableau de bord — Fès',
          bannerSub: 'ENSA Fès · USMBA · Étape Universitaire Centre-Nord',
          statusBadge: 'Phase 2 Planifiée',
          participants: '1 760',
          participantsTrend: '+14%',
          teams: '32',
          teamsTrend: '+9%',
          events: '7',
          eventsTrend: '+8%',
          partners: '190',
          partnersTrend: '+10%',
          peak: 'Objectif : 1 760',
          progress: 65,
          series: [620, 880, 1080, 1320, 1540, 1760]
        },
        marrakech: {
          name: 'Marrakech',
          bannerTitle: 'Tableau de bord — Marrakech',
          bannerSub: 'ENSA · FSTG · Étape Régionale Carnaval Tech',
          statusBadge: 'Phase 2 Planifiée',
          participants: '2 320',
          participantsTrend: '+16%',
          teams: '41',
          teamsTrend: '+11%',
          events: '10',
          eventsTrend: '+13%',
          partners: '245',
          partnersTrend: '+14%',
          peak: 'Objectif : 2 320',
          progress: 60,
          series: [780, 1090, 1410, 1720, 2040, 2320]
        },
        agadir: {
          name: 'Agadir',
          bannerTitle: 'Tableau de bord — Agadir',
          bannerSub: 'ENSA Agadir · UIZ · Pôle d’Expansion Sud',
          statusBadge: 'Phase 3 Expansion',
          participants: '1 620',
          participantsTrend: '+21%',
          teams: '29',
          teamsTrend: '+15%',
          events: '6',
          eventsTrend: '+12%',
          partners: '175',
          partnersTrend: '+16%',
          peak: 'Objectif : 1 620',
          progress: 55,
          series: [490, 720, 940, 1180, 1410, 1620]
        }
      }
    },
    team: {
      eyebrow: 'Gouvernance & Organisation',
      title: 'Notre Équipe & Nos 6 Départements',
      subtitle:
        'Une équipe dirigeante SARL de 5 associées structurée autour de 6 départements complémentaires pour orchestrer nos événements tech, formations et partenariats.',
      membersTitle: 'L’équipe dirigeante',
      adjustNote: '* La répartition entre Événements & Compétitions et Formation & Contenu reste modulable selon chaque édition.',
      m1: {
        name: 'Majida',
        fullName: 'Abdelouahab Majida',
        role: 'CEO · Département Tech & Plateforme Numérique',
        desc: 'Pilote la vision stratégique, la plateforme numérique Knowledge Hub et co-gère le département Finance & Administratif.'
      },
      m2: {
        name: 'Raouia',
        fullName: 'Bouajaj Raouia',
        role: 'Sous-CEO & RH · Département Partenariats & Commercial',
        desc: 'Supervise les RH, les partenariats écoles/entreprises, les offres de sponsoring et co-gère Finance & Administratif.'
      },
      m3: {
        name: 'Aya',
        fullName: 'El Mtili Aya',
        role: 'Département Marketing & Communication / Média',
        desc: 'Dirige l’image de marque, les campagnes digitales, la communauté @north.bridgeofficiel et la couverture média.'
      },
      m4: {
        name: 'Mariam & Yassmina',
        fullName: 'Ouattassi Mariam · Sghiar Yassmina',
        role: 'Dépts. Événements & Compétitions · Formation & Contenu',
        desc: 'Coordonnent 1) le Département Événements & Compétitions et 2) le Département Formation & Contenu (hackathons, CTF, ateliers IA/Cyber/Robotique).'
      },
      deptsTitle: 'Les 6 Départements NorthBridge',
      d1: {
        num: '01',
        title: 'Département Événements & Compétitions',
        desc: 'Conception et logistique des Hackathons, Cyber CTF, défis IA/Robotique et du festival itinérant.'
      },
      d2: {
        num: '02',
        title: 'Département Formation & Contenu',
        desc: 'Programmes pédagogiques, workshops pratiques (Cybersécurité, IA, Python, Cloud, Robotique) et experts.'
      },
      d3: {
        num: '03',
        title: 'Département Tech & Plateforme Numérique',
        desc: 'Développement du site, plateforme Knowledge Hub, défis en ligne et tableaux de bord temps réel.'
      },
      d4: {
        num: '04',
        title: 'Département Partenariats & Commercial',
        desc: 'Sponsoring entreprises (Bronze, Argent, Or), Career Corner et conventions avec les écoles/universités.'
      },
      d5: {
        num: '05',
        title: 'Département Marketing & Communication',
        desc: 'Communication digitale, animation Instagram, mobilisation des campus et relations média.'
      },
      d6: {
        num: '06',
        title: 'Département Finance & Administratif',
        desc: 'Gestion financière SARL, facturation sponsors, maîtrise des coûts et amélioration continue Kaizen.'
      }
    },
    sponsors: {
      eyebrow: 'Kit Sponsor',
      title: 'Offres de Sponsoring (Bronze · Argent · Or)',
      subtitle:
        'Associez votre marque aux futurs talents IT, IA et Cybersécurité du Maroc grâce à des formules modulables entre 3 000 et 50 000 MAD par événement.',
      bronze: {
        tier: 'Pack Bronze',
        price: 'À partir de 3 000 MAD',
        summary: 'Visibilité essentielle sur l’événement et présence au sein de l’écosystème.',
        b1: 'Présence du logo sur les supports digitaux et événementiels',
        b2: 'Mention partenaire officielle lors de l’ouverture et sur nos réseaux',
        b3: 'Accès aux sessions de networking'
      },
      silver: {
        tier: 'Pack Argent',
        price: '10 000 – 20 000 MAD',
        summary: 'Présence renforcée sur place, stand dédié et accès direct aux talents.',
        b1: 'Visibilité renforcée sur scène, bannières et supports de communication',
        b2: 'Stand ou espace dédié selon la configuration de l’événement',
        b3: 'Créneau de pitch entreprise ou atelier pratique',
        b4: 'Accès qualifié aux CV et profils techniques des participants'
      },
      gold: {
        badge: 'Impact Maximal',
        tier: 'Pack Or',
        price: '35 000 – 50 000 MAD',
        summary: 'Sponsoring majeur, co-branding complet et priorité recrutement PFE/Emploi.',
        b1: 'Co-branding majeur de l’événement sur tous les supports & médias',
        b2: 'Prise de parole / atelier flagship, challenge sponsorisé & place au jury',
        b3: 'Stand premium et accès prioritaire au Career Corner',
        b4: 'Visibilité marque employeur maximale & bilan talents post-événement'
      },
      note: 'Note : Les montants et contreparties s’adaptent au format et à l’envergure de chaque événement (3 000 à 50 000 MAD).',
      cta: 'Demander le Kit Sponsor / Devenir Partenaire'
    },
    program: {
      eyebrow: 'Format Festival',
      title: 'Programme Type sur 2 Jours',
      subtitle:
        'Un condensé de 48 heures alliant conférences tech, compétitions en direct, ateliers pratiques, Career Corner et remise de prix.',
      day1Tab: 'Jour 1 · Lancement & Défis',
      day2Tab: 'Jour 2 · Pitchs & Recrutement',
      day1: {
        badge: 'Jour 1 — Accueil, Conférences & Lancement des Défis',
        items: [
          { time: '08h30 – 09h30', title: 'Accueil, Badges & Check-in', desc: 'Enregistrement des participants, kits de bienvenue et café networking.' },
          { time: '09h30 – 10h30', title: 'Ouverture & Keynote d’Inspiration', desc: 'Mot d’accueil NorthBridge, partenaires académiques et sponsors majeurs.' },
          { time: '10h45 – 12h30', title: 'Panels Tech & Ateliers Pratiques', desc: 'Sessions parallèles : GenAI, Cybersécurité Zero-Day, Cloud et Git/GitHub.' },
          { time: '14h00 – 18h00', title: 'Lancement Hackathon, CTF & Robotique', desc: 'Top départ des défis techniques en équipe avec accompagnement des mentors.' },
          { time: '18h00 – 19h30', title: 'Networking & Mentorat Rapide', desc: 'Échanges directs entre étudiants, formateurs, startups et recruteurs.' }
        ]
      },
      day2: {
        badge: 'Jour 2 — Sprint Final, Career Corner & Remise des Prix',
        items: [
          { time: '09h00 – 12h00', title: 'Sprint Final & Zones IA / Robotique', desc: 'Dernière ligne droite des compétitions et ouverture des stands Project Showcase.' },
          { time: '12h00 – 14h30', title: 'Career Corner & Entretiens PFE / Emploi', desc: 'Rencontres directes entre candidats évalués sur le terrain et entreprises partenaires.' },
          { time: '14h30 – 16h30', title: 'Pitchs & Démos devant le Jury', desc: 'Présentation des prototypes, applications et résolutions CTF face aux experts.' },
          { time: '16h45 – 17h45', title: 'Remise des Prix & Distinctions', desc: 'Récompenses des meilleures équipes Hackathon, CTF et Project Showcase.' },
          { time: '17h45 – 18h30', title: 'Clôture & Bilan Communautaire', desc: 'Mot de fin, annonce de la prochaine ville étape et retours d’expérience.' }
        ]
      }
    },
    faq: {
      eyebrow: 'Questions Fréquentes',
      title: 'Foire Aux Questions (FAQ)',
      subtitle: 'Les réponses essentielles pour les étudiants, écoles et entreprises avant de rejoindre une édition.',
      items: [
        {
          q: 'C’est payant ?',
          a: 'L’accès varie selon le profil et le format : les conférences, espaces découvertes et plusieurs journées campus sont gratuits ou proposés à tarif étudiant très accessible, tandis que les formations certifiantes ou certains pass compétition sont précisés à chaque édition.'
        },
        {
          q: 'Je dois être étudiant en IT ?',
          a: 'Non ! L’initiative est ouverte aux étudiants de toutes filières motivés par la tech, l’IA, la cybersécurité, le produit, le design ou le business/communication, ainsi qu’aux jeunes talents autodidactes et professionnels.'
        },
        {
          q: 'Comment s’inscrire aux prochains événements et défis ?',
          a: 'Remplissez le formulaire ci-dessous en sélectionnant votre profil (Étudiant, École, Entreprise ou Expert) et suivez @north.bridgeofficiel sur Instagram pour recevoir les liens d’inscription dès l’ouverture.'
        },
        {
          q: 'Dans quelles villes organisez-vous vos événements ?',
          a: 'Nous démarrons dans le Nord du Maroc (Tétouan et Tanger) avant de rayonner vers Fès, Marrakech, Agadir et d’autres villes grâce à notre format itinérant, complété par des Online Challenges accessibles partout au Maroc.'
        },
        {
          q: 'Comment devenir sponsor, partenaire ou intervenant ?',
          a: 'Les entreprises peuvent choisir nos Packs Bronze, Argent ou Or (3 000 à 50 000 MAD par événement) et les écoles peuvent co-organiser des Tech Days. Contactez-nous via le formulaire ou directement à contact@northbridge.ma.'
        }
      ]
    },
    community: {
      eyebrow: 'Communauté & Actualités',
      title: 'Rejoignez la Communauté NorthBridge sur Instagram',
      desc: 'Suivez les coulisses des préparatifs, les retours de hackathons, les annonces de CTF, les portraits d’intervenants et les opportunités PFE/PFA en direct sur notre page officielle.',
      cta: '@' + igHandle + ' sur Instagram',
      ctaSecondary: 'Participer',
      handleSub: 'Where events become opportunities',
      h1: 'Temps forts Hackathons & CTF',
      h2: 'Dates de la tournée Carnaval Tech',
      h3: 'Ateliers Campus & Offres PFE',
      teamLabel: 'Fondé et porté par une équipe SARL de 5 associées :'
    },
    contact: {
      eyebrow: 'Passer à l’Action',
      title: 'Participer, Accueillir ou Sponsoriser une Édition',
      subtitle:
        'Étudiant prêt à relever un défi technique, école souhaitant co-organiser un Tech Day ou entreprise en quête de talents IT/IA/Cyber : construisons le pont ensemble.',
      card1Title: 'Pour les Étudiants & Talents',
      card1Desc: 'Pré-inscrivez-vous aux CTF, hackathons, bootcamps et au Tech Project Showcase.',
      card2Title: 'Pour les Écoles & Entreprises',
      card2Desc: 'Co-organisez des journées tech, sponsorisez un challenge ou recrutez au Career Corner.',
      emailLabel: 'E-mail de contact professionnel',
      copyEmail: 'Copier l’adresse',
      copiedEmail: 'Copié !',
      socialPrompt: 'Vous préférez nous écrire sur Instagram ?'
    },
    form: {
      roleLabel: 'Je rejoins en tant que',
      roleStudent: 'Étudiant / Talent',
      roleSchool: 'École / Université',
      roleCompany: 'Entreprise / Sponsor',
      roleExpert: 'Expert / Formateur',
      nameLabel: 'Nom complet',
      namePlaceholder: 'ex. Youssef El Amrani',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'vous@exemple.com',
      orgLabel: 'École / Entreprise / Domaine',
      orgPlaceholder: 'ex. ENSA Tétouan, IA / Cyber',
      cityLabel: 'Ville',
      cityOther: 'Autre ville au Maroc',
      messageLabel: 'Message / Intérêt',
      messagePlaceholder: 'Précisez votre intérêt (CTF, stage PFE, sponsoring, workshop...)',
      submit: 'Envoyer mon inscription / demande',
      errorRequired: 'Veuillez saisir votre nom, une adresse e-mail valide et un court message.',
      successTitle: 'Demande bien reçue !',
      successBody:
        'Merci d’avoir contacté NorthBridge. Notre équipe reviendra vers vous très rapidement pour la suite.',
      sendAnother: 'Envoyer une autre demande',
      rolePlaceholders: {
        student: {
          org: 'ex. ENSA Tétouan · Cybersécurité / IA',
          msg: 'Je souhaite participer aux prochains hackathons, CTF ou opportunités PFE...'
        },
        school: {
          org: 'ex. FST / ENSA / Club Étudiant',
          msg: 'Nous souhaitons accueillir un Tech Day, un CTF d’école ou un Career Day...'
        },
        company: {
          org: 'ex. Startup / Entreprise Tech',
          msg: 'Nous souhaitons sponsoriser un challenge, organiser un hackathon ou recruter des profils IT/IA...'
        },
        expert: {
          org: 'ex. Ingénieur Senior Cloud / GenAI / Cyber',
          msg: 'Je souhaite animer un workshop, donner une conférence ou être membre du jury...'
        }
      }
    },
    footer: {
      mission:
        '« Where events become opportunities » — Relier les talents tech, écoles et entreprises du Nord du Maroc à tout le Royaume.',
      linksTitle: 'Navigation',
      citiesTitle: 'Villes Étapes',
      socialTitle: 'Réseaux',
      legal: 'Initiative SARL · Nord du Maroc',
      rights: 'Tous droits réservés.'
    }
  }
};
})();
