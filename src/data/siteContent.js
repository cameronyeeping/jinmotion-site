// ============================================================
// J IN MOTION — SITE CONTENT
// Edit this file to update all text, images, and data across the site.
// ============================================================

export const siteMeta = {
    brandName: 'J in Motion',
    logoText: 'JiM',
    tagline: 'Infrastructure | Digital | Advisory',
    copyright: '© 2026 J in Motion. All rights reserved.',
};

export const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/services', label: 'Services' },
    { to: '/projects', label: 'Projects' },
    { to: '/team', label: 'Team' },
    { to: '/engagements', label: 'Engagements' },
    // { to: '/community', label: 'Community' },
];

export const connectLinks = [
    { label: 'jim@jinmotion.co', href: 'mailto:jim@jinmotion.co', external: false }, // TODO: Replace with shared mailbox when active
    { label: '604-506-8638', href: 'tel:+16045068638', external: false },
];

export const ctaBanner = {
    "label": "Let’s move your project forward.",
    "buttonText": "Get in touch"
};

export const contactContent = {
    "heading": "Tell us what you’re working on.",
    "introduction": "Whether you are defining a new initiative, navigating a complex investment decision, mobilizing a project or addressing delivery challenges, we would welcome a conversation about how we can help."
};

export const projectCategories = [
    { id: 'infrastructure', label: 'Infrastructure' },
    { id: 'digital', label: 'Digital' },
    { id: 'advisory', label: 'Advisory' }
];

export const getProjectCategory = (id) => projectCategories.find((category) => category.id === id);

// Assign one or more category IDs from projectCategories to each project.
// Highlighted methodology stage IDs: vision, roadmap, implement, realize, celebrate.
// An empty list leaves all stages grey until participation is configured.
export const projects = [
    {
        "id": "st-pauls",
        "methodologyStages": [
            "vision",
            "roadmap",
            "implement",
            "realize",
            "celebrate"
        ],
        "title": "New St. Paul’s Hospital",
        "categories": [
            "infrastructure",
            "digital",
            "advisory"
        ],
        "year": "2027",
        "client": "Providence Health Care",
        "city": "Vancouver",
        "country": "Canada",
        "short_description": "Owner-side leadership connecting strategic investment, capital delivery and digital readiness.",
        "long_description": [
            "Providence Health Care is developing the New St. Paul’s Hospital as the centrepiece of the Jim Pattison Medical Campus in Vancouver’s False Creek Flats, on the traditional, ancestral and unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations.",
            "The hospital is designed to transform care delivery, advance clinical innovation and integrate healthcare, technology, research and education. It is scheduled to welcome its first patients in 2027.",
            "J in Motion consultants held senior leadership roles within Providence Health Care’s project organization, with complementary responsibilities across business planning, procurement, project delivery and digital integration.",
            "**Business planning & procurement:** Led business case development, executive and government approvals, procurement strategy and delivery model development. Directed the owner’s Design-Build-Finance procurement from readiness through requests for qualifications, proposals and evaluation under independent fairness oversight, followed by contract negotiations and financial close.",
            "**Project & program leadership:** Directed design management and led integrated project management and the Project Management Office, coordinating clinical requirements, strategic objectives and delivery activities. Provided executive reporting on governance, scope, schedule, budget and risk.",
            "**Digital & technology leadership:** Directed the $450 million digital and technology portfolio of more than 50 concurrent projects, integrating enterprise systems, command centres, security, digital infrastructure and the Cerner electronic health record with activation and go-live readiness.",
            "*Our collective experience on the New St. Paul’s Hospital demonstrates how J in Motion connects investment decisions, complex delivery and operational requirements across the project lifecycle.*"
        ],
        "image": "/nsph/nsph.jpeg",
        "galleryImages": [
            "/nsph/nsph-1.avif",
            "/nsph/nsph-2.jpg"
        ],
        "features": [
            "548 beds",
            "Single patient rooms",
            "Command centre",
            "$450M technology portfolio"
        ],
        "scopeElements": [
            "Business planning & procurement",
            "Project & program leadership",
            "Digital & technology leadership"
        ],
        "yearLabel": "Opening year",
        "projectValue": "$2.27B",
        "deliveryModel": "Design-Build-Finance (DBF)"
    },
    {
        "id": "dawson-creek",
        "methodologyStages": [],
        "title": "Dawson Creek & District Hospital",
        "categories": [
            "infrastructure"
        ],
        "year": "2027",
        "client": "Northern Health",
        "city": "Dawson Creek",
        "country": "Canada",
        "short_description": "Strategic advisory and integrated readiness planning for a coordinated transition to opening day.",
        "long_description": [
            "Northern Health is developing a new 263,000-square-foot, three-storey hospital on a greenfield site within Treaty 8 territory to replace the existing facility and improve access to care across the Peace Region.",
            "Targeting LEED Gold certification, the hospital will provide an expanded emergency department, surgery, maternity care, mental health services, chemotherapy, diagnostic imaging and ambulatory care. It is anticipated to welcome its first patients in 2027.",
            "J in Motion works alongside senior project leaders at Angus Connect, a division of H.H. Angus & Associates, and Northern Health to support operational readiness and transition planning.",
            "**Operational readiness & activation:** Provide strategic advice on the planning and coordination required to bring a newly constructed facility into operation, connecting facility readiness with clinical, technology and operational requirements.",
            "**Integrated roadmap & transition planning:** Develop the roadmap to opening day, sequencing activities, defining milestones and deliverables, and identifying critical dependencies across the transition program.",
            "**Strategic advisory & decision support:** Help senior project leaders navigate readiness requirements, prioritize delivery activities and maintain alignment between project and operational teams.",
            "*Our work on the Dawson Creek & District Hospital reflects J in Motion’s understanding that successful infrastructure delivery extends beyond construction completion—it is about preparing people, technology and facilities to deliver care from opening day.*"
        ],
        "image": "/dawson/dawson-creek-render.jpg",
        "galleryImages": [
            "/dawson/dawson-2.jpg",
            "/dawson/dawson-3.jpeg"
        ],
        "features": [
            "Greenfield hospital",
            "263,000 sq. ft. across three storeys",
            "70 inpatient beds",
            "15 emergency treatment spaces",
            "Two operating rooms and a procedure room",
            "Designed to meet LEED Gold certification",
            "Opening spring 2027"
        ],
        "scopeElements": [
            "Operational readiness & activation",
            "Integrated roadmap & transition planning",
            "Strategic advisory & decision support"
        ],
        "projectValue": "$590M",
        "deliveryModel": "Design-Build",
        "yearLabel": "First Patients"
    },
    {
        "id": "bc-childrens",
        "methodologyStages": [
            "vision",
            "roadmap",
            "implement",
            "realize",
            "celebrate"
        ],
        "title": "BC Children’s and BC Women’s Hospital Redevelopment",
        "categories": [
            "infrastructure",
            "advisory"
        ],
        "year": "2017",
        "client": "Provincial Health Services Authority",
        "city": "Vancouver",
        "country": "Canada",
        "short_description": "Comprehensive capital leadership within an active healthcare campus, from procurement to activation and closeout.",
        "long_description": [
            "The Provincial Health Services Authority (PHSA) undertook a major redevelopment of the BC Children’s Hospital and BC Women’s Hospital + Health Centre campus. Its eight-storey Teck Acute Care Centre opened in October 2017, bringing together specialized pediatric, maternity and neonatal services in a patient- and family-centred environment.",
            "The broader redevelopment included enabling works, new hospital development, clinical transition and repurposing of existing facilities within an operating healthcare campus.",
            "J in Motion consultants held senior leadership roles within PHSA’s project organization, leading the capital redevelopment and associated digital and operational readiness programs.",
            "**Business planning & procurement:** Led project definition, business case development, governance, executive and government approvals, P3 procurement and commercial negotiations.",
            "**Enabling works & campus redevelopment:** Directed enabling works and the planning and repurposing of existing facilities while maintaining continuity of clinical operations.",
            "**Capital delivery & contract management:** Led overall owner-side delivery, overseeing design, construction, scope, budget, schedule and risk. Managed contractual obligations, commercial negotiations, issue resolution, project completion and contract closeout.",
            "**Digital & technology leadership:** Led the owner’s digital and technology capital portfolio and P3 technology scope, coordinating the building consortium, subcontractors and owner-side teams to integrate clinical and operational requirements with construction delivery.",
            "**Operational readiness & activation:** Led digital transition, workflow redesign, staff training coordination, readiness, go-live support and handover to operations.",
            "*Our collective experience on this redevelopment demonstrates the importance of integrating capital delivery, commercial management, technology and clinical transition while protecting continuity of patient care.*"
        ],
        "image": "/bc-childrens/bc-childrens.jpg",
        "galleryImages": [
            "/bc-childrens/bc-childrens-2.jpeg",
            "/bc-childrens/bc-childrens-3.jpg"
        ],
        "features": [
            "Eight-storey Teck Acute Care Centre",
            "640,000 sq. ft.",
            "Specialized pediatric, maternity and neonatal services",
            "Active healthcare campus redevelopment",
            "Opened October 2017"
        ],
        "scopeElements": [
            "Business planning & procurement",
            "Enabling works & campus redevelopment",
            "Capital delivery & contract management",
            "Digital & technology leadership",
            "Operational readiness & activation"
        ],
        "deliveryModel": "Public-Private Partnership (P3)"
    },
    {
        id: 'stanton',
        methodologyStages: [],
        title: 'Stanton Territorial Hospital Renewal',
        categories: ['infrastructure', 'advisory'],
        year: '2019',
        client: 'Government of Northwest Territories',
        city: 'Yellowknife',
        country: 'Canada',
        short_description: 'A $350 million fast-track P3 hospital project serving the Northwest Territories and the Kitikmeot Region of Nunavut.',
        long_description: [
            'Completed in 2019, the Stanton Territorial Hospital Renewal was a $350 million greenfield hospital project delivered through a fast-track Public-Private Partnership (P3) model. The project addressed the increasing healthcare needs of residents of the Northwest Territories and the Kitikmeot Region of Nunavut.',
            'The new 27,270-square-metre structural steel facility consists of a two-storey podium and a three-storey inpatient tower. A freestanding mass timber entrance, wooden cladding and other wood elements create a welcoming atmosphere.',
            'The hospital provides outpatient services and 105 inpatient beds, with departments including medical imaging, dialysis, obstetrics, pediatrics, cardiology and mental health. The design also includes an expanded emergency department with two trauma bays, along with day procedure and surgery suites.',
            'As clinical program lead reporting to the Assistant Deputy Minister and hospital Chief Executive Officer, J in Motion managed a $41 million capital and operational budget. We led project teams to design and operationalize the facility with new healthcare models, and consulted Indigenous communities and clinical staff to integrate culturally sensitive care practices into the building design.'
        ],
        image: '/stanton/stanton-territorial.jpg',
        galleryImages: [
            '/stanton/stanton-1.avif',
            '/stanton/stanton-2.jpg'
        ],
        features: [
            'Greenfield regional hospital',
            '$350M redevelopment',
            '27,270 m² facility',
            '105 inpatient beds',
            'Two-storey podium and three-storey inpatient tower',
            'Mass timber entrance and wooden cladding',
            'Expanded emergency department with two trauma bays',
            'Fast-track P3 delivery model',
            'Completed 2019'
        ],
        scopeElements: [
            '$41M capital and operational budget',
            'Clinical program leadership',
            'Facility design and operationalization',
            'New healthcare models',
            'Indigenous community and clinical consultation',
            'Culturally sensitive care planning'
        ]
    },
    {
        "id": "kamloops-cancer-centre",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "BC Cancer Kamloops",
        "categories": [
            "infrastructure"
        ],
        "year": "2028",
        "client": "BC Cancer (PHSA), with Interior Health",
        "city": "Kamloops",
        "country": "Canada",
        "short_description": "Translating provincial cancer care priorities into a new regional treatment centre.",
        "long_description": [
            "The new BC Cancer centre at Royal Inland Hospital will expand access to specialized cancer care across the BC Interior. Located within the traditional, ancestral and unceded territory of the Tk̓emlúps te Secwépemc, the centre will provide radiation therapy, diagnostic imaging and outpatient oncology services, including three linear accelerators, a CT simulator and diagnostic MRI.",
            "Operated by BC Cancer in partnership with Interior Health, it is scheduled to open in 2028. The project is one of four developments identified through the provincial cancer care infrastructure strategy.",
            "J in Motion consultants provided senior owner-side leadership from project initiation through business planning, design and construction.",
            "**Project initiation & governance:** Established the project vision, delivery strategy and decision-making framework; built multidisciplinary project teams; and implemented executive reporting and accountability structures.",
            "**Planning & capital delivery:** Directed concept and business plan development, defined scope, capital budget and schedule, managed stakeholder engagement and design development, and secured executive and government approvals.",
            "**Digital & technology leadership:** Led the $25 million digital health and technology portfolio, defining strategy, scope and budget, integrating specialized clinical and radiation therapy systems into design, and coordinating procurement and implementation with construction.",
            "*Our work on BC Cancer Kamloops demonstrates how J in Motion turns provincial healthcare priorities into approved, deliverable infrastructure plans that bring specialized care closer to home.*"
        ],
        "image": "/bc-cancer/kamloops.png",
        "galleryImages": [
            "/bc-cancer/kamloops2.png",
            "/bc-cancer/kamloops3.png"
        ],
        "features": [
            "3 linear accelerators",
            "CT simulator",
            "MRI",
            "Oncology ambulatory care"
        ],
        "scopeElements": [
            "Project initiation & governance",
            "Planning & capital delivery",
            "Digital & technology leadership"
        ],
        "deliveryModel": "Design-build",
        "projectValue": "$386M",
        "yearLabel": "First Patients",
        "perspective": "Owner's side"
    },
    {
        "id": "nanaimo-cancer-centre",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "BC Cancer Nanaimo",
        "categories": [
            "infrastructure"
        ],
        "year": "2028",
        "client": "BC Cancer (PHSA), with Island Health",
        "city": "Nanaimo",
        "country": "Canada",
        "short_description": "Aligning clinical service needs, capital planning and digital delivery to expand cancer care on Vancouver Island.",
        "long_description": [
            "The new BC Cancer centre at Nanaimo Regional General Hospital will bring radiation therapy and chemotherapy together for patients across central Vancouver Island. Situated within the traditional territory of the Snuneymuxw First Nation, the facility will accommodate four linear accelerator vaults, 16 systemic therapy bays, CT and PET/CT imaging, an oncology ambulatory care unit and an oncology pharmacy.",
            "A priority within the provincial cancer care infrastructure strategy, the centre will be operated by BC Cancer in partnership with Island Health and is scheduled to open in 2028.",
            "J in Motion consultants held senior roles on the owner’s team, guiding the development from inception and mobilization through planning, design and into construction.",
            "**Project mobilization & governance:** Established the project mandate and organizational structure, assembled and directed multidisciplinary teams, and introduced executive reporting, risk management and project controls.",
            "**Planning & investment approvals:** Translated regional clinical objectives into facility requirements, led concept and business case development, established scope, budget and schedule, and oversaw design and executive and government approvals.",
            "**Digital & technology leadership:** Directed the $25 million digital health and technology program, coordinating digital infrastructure planning, clinical systems integration and procurement with oncology, imaging and construction requirements.",
            "*Our work on BC Cancer Nanaimo reflects J in Motion’s integrated approach to planning infrastructure and technology around the clinical services patients and communities need.*"
        ],
        "image": "/bc-cancer/nanaimo.jpg",
        "galleryImages": [
            "/bc-cancer/nanaimo2.jpg",
            "/bc-cancer/nanaimo3.jpg"
        ],
        "features": [
            "4 linear accelerator vaults",
            "16 systemic therapy bays",
            "CT and PET/CT scanners",
            "Oncology pharmacy"
        ],
        "scopeElements": [
            "Project mobilization & governance",
            "Planning & investment approvals",
            "Digital & technology leadership"
        ],
        "deliveryModel": "Construction management",
        "projectValue": "$311M",
        "yearLabel": "First Patients",
        "perspective": "Owner's side"
    },
    {
        "id": "surrey-cancer-centre",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "New Surrey Hospital and BC Cancer Centre",
        "categories": [
            "infrastructure"
        ],
        "year": "2030",
        "client": "BC Cancer (PHSA), with Fraser Health",
        "city": "Surrey",
        "country": "Canada",
        "short_description": "Integrating a regional cancer centre within a major new acute care hospital.",
        "long_description": [
            "The new Surrey Hospital and BC Cancer Centre in Cloverdale will comprise a 168-bed acute care hospital and integrated regional cancer centre serving one of British Columbia’s fastest-growing communities. Located within the traditional, ancestral and unceded shared territories of the Kwantlen, Katzie and Semiahmoo First Nations, the Fraser Health-led project is designed as a fully digital, all-electric facility.",
            "Construction completion is expected in 2029, with first patients in 2030. The cancer centre forms part of the provincial cancer care infrastructure strategy.",
            "J in Motion consultants provided senior owner-side leadership for the cancer centre scope, from project initiation and strategic development through business planning, design and construction.",
            "**Governance & integrated delivery:** Established governance and organizational structures, mobilized multidisciplinary teams, and implemented executive reporting and project controls while aligning cancer care requirements with the wider hospital program.",
            "**Planning & capital development:** Directed concept and business plan development, defined scope, capital budget and schedule, managed stakeholder engagement and design, and secured executive and government approvals.",
            "**Digital & technology leadership:** Led a digital health and technology portfolio valued at more than $30 million, defining infrastructure strategy, scope and budget, integrating clinical and technology requirements into design, and coordinating procurement and delivery with the hospital construction schedule.",
            "*Our work on the Surrey BC Cancer Centre illustrates J in Motion’s ability to coordinate complex interfaces between organizations, specialized clinical services and digital systems within an integrated capital development.*"
        ],
        "image": "/bc-cancer/cloverdale-2.avif",
        "galleryImages": [
            "/bc-cancer/cloverdale.webp",
            "/bc-cancer/cloverdale-1.jpeg"
        ],
        "features": [
            "5 linear accelerators",
            "2 PET/CT scanners",
            "Cyclotron",
            "MRI",
            "Chemotherapy treatment spaces",
            "Research and clinical trials space"
        ],
        "scopeElements": [
            "Governance & integrated delivery",
            "Planning & capital development",
            "Digital & technology leadership"
        ],
        "deliveryModel": "Design-build",
        "projectValue": "$2.88B (overall hospital and cancer centre)",
        "yearLabel": "First Patients",
        "perspective": "Owner's side"
    },
    {
        "id": "burnaby-cancer-centre",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "Burnaby Hospital and BC Cancer Centre — Phase 2",
        "categories": [
            "infrastructure"
        ],
        "client": "BC Cancer (PHSA), with Fraser Health",
        "city": "Burnaby",
        "country": "Canada",
        "short_description": "Advancing an integrated hospital and cancer centre investment from vision to approval and design.",
        "long_description": [
            "Phase 2 of the Burnaby Hospital redevelopment was conceived to integrate a new inpatient tower with a regional BC Cancer Centre. Situated within the traditional, ancestral and unceded territories of the Musqueam, Squamish and Tsleil-Waututh First Nations, the cancer centre was designed with 54 ambulatory care rooms, 31 chemotherapy chairs, space for five linear accelerators and two PET/CT scanners, an oncology pharmacy and dedicated research space.",
            "The cancer centre was identified as a priority within the provincial cancer care infrastructure strategy.",
            "J in Motion consultants provided strategic and executive-level project leadership for the cancer centre from initial vision through formal approvals in 2023 and subsequent design development.",
            "**Project initiation & governance:** Established the mandate and governance framework, assembled multidisciplinary teams, and developed executive reporting, risk management and accountability processes.",
            "**Business planning & design:** Led concept and business planning, developed the investment case, defined scope, capital budget and implementation schedule, and managed design and approval processes.",
            "**Digital & technology leadership:** Directed the $30 million digital health and technology program, defining requirements and procurement strategies and integrating oncology, radiation therapy and diagnostic imaging systems into facility design.",
            "**Project status:** In 2026, the province restructured delivery into phases. Initial emergency and surgical upgrades are funded; the cancer centre remains subject to approval under the revised implementation strategy.",
            "*Our work on BC Cancer Burnaby demonstrates the value of rigorous investment planning and design development in establishing a foundation that can adapt as healthcare priorities evolve.*"
        ],
        "image": "/bc-cancer/burnaby.avif",
        "galleryImages": [],
        "features": [
            "5 linear accelerator spaces",
            "31 chemotherapy chairs",
            "2 PET/CT scanners"
        ],
        "scopeElements": [
            "Project initiation & governance",
            "Business planning & design",
            "Digital & technology leadership"
        ],
        "deliveryModel": "Alliance",
        "projectValue": "$1.7B (original Phase 2 program)",
        "status": "In 2026, the province restructured delivery into phases. Initial emergency and surgical upgrades are funded; the cancer centre remains subject to approval under the revised implementation strategy.",
        "perspective": "Owner's side"
    },
    {
        "id": "provincial-radiology-pacs",
        "methodologyStages": [
            "vision",
            "roadmap",
            "implement",
            "realize",
            "celebrate"
        ],
        "title": "Provincial Diagnostic Imaging Program",
        "categories": [
            "digital"
        ],
        "year": "2019",
        "client": "Provincial Health Services Authority\nVancouver Coastal Health Authority\nProvidence Healthcare",
        "city": "British Columbia",
        "country": "Canada",
        "short_description": "Restoring direction and accountability to two critical, at-risk digital health initiatives.",
        "long_description": [
            "The Provincial Diagnostic Imaging Program comprised two concurrent initiatives. Delivered in partnership with the Ministry of Health and Canada Health Infoway, Connecting Diagnostic Imaging involved replacing radiology software across Vancouver-area health authorities and establishing a Provincial Diagnostic Imaging Repository.",
            "The concurrent Picture Archiving and Communication System (PACS) Stabilization Program involved upgrading legacy software and infrastructure across seven acute care hospitals representing more than 2,100 inpatient beds.",
            "With both programs escalated and at significant risk of failure, J in Motion provided strategic leadership and program recovery expertise to restore control, transparency and delivery confidence.",
            "**Program recovery & governance:** Restructured governance, clarified roles and accountabilities, strengthened executive reporting and developed integrated implementation schedules.",
            "**Digital integration & delivery:** Coordinated clinical, technical and vendor teams, addressed complex system integration requirements and managed interdependencies and delivery risks.",
            "**Clinical continuity:** Worked with radiologists, clinical leaders and technology partners to align implementation with clinical workflows and operational requirements, prioritizing continuity of diagnostic services.",
            "*Our work on the Provincial Diagnostic Imaging Program demonstrates how J in Motion helps owners regain control of complex digital initiatives while keeping patient care at the centre of delivery decisions.*"
        ],
        "image": "/radiology/radiology-service.jpg",
        "features": [
            "Province-wide diagnostic imaging initiative",
            "Provincial Diagnostic Imaging Repository",
            "Seven acute-care hospitals",
            "More than 2,100 beds",
            "Intelerad, Agfa and Philips platforms",
            "Clinical and enterprise technology integration"
        ],
        "scopeElements": [
            "Program recovery & governance",
            "Digital integration & delivery",
            "Clinical continuity"
        ],
        "galleryLayout": "logos",
        "galleryImages": [
            "/radiology/intelerad-logo.png",
            "/radiology/960px-Agfa_logo.svg.webp",
            "/radiology/philips-logo.png"
        ],
        "galleryImageAlts": [
            "Intelerad",
            "Agfa",
            "Philips"
        ]
    },
    {
        "id": "csrc",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "Clinical Support and Research Centre",
        "categories": [
            "infrastructure",
            "advisory"
        ],
        "client": "Providence Health Care",
        "city": "Vancouver",
        "country": "Canada",
        "short_description": "Strategic development of an integrated facility for clinical care, research and innovation.",
        "long_description": [
            "Providence Health Care’s Clinical Support and Research Centre (CSRC) is a 12-storey research, clinical and innovation development on the Jim Pattison Medical Campus, adjacent to the New St. Paul’s Hospital and connected to it by skybridge.",
            "The facility is designed to bring together specialty clinical services, research laboratories, biobanks, physician workspace, corporate services and a 49-space childcare centre, strengthening collaboration across healthcare, academia and industry.",
            "J in Motion provided strategic planning and owner-side project leadership, advancing the initiative from the initial vision and development strategy through comprehensive business planning.",
            "**Project initiation & governance:** Established the mandate and vision, developed the organizational and governance framework, mobilized multidisciplinary teams and coordinated executive reporting and decision-making.",
            "**Development & investment planning:** Led the Development Plan, Concept Plan and Business Plan, defining functional requirements, scope, capital investment requirements and implementation strategies.",
            "**Stakeholder alignment:** Translated clinical, research, academic and innovation priorities into an integrated facility concept and a strategic business framework to support investment decisions and implementation.",
            "*Our work on the CSRC reflects J in Motion’s ability to bring diverse institutional priorities together and translate them into a coherent development strategy that supports future collaboration.*"
        ],
        "image": "/CSRC/CSRC-wide.jpeg",
        "galleryImages": [
            "/CSRC/CSRC-day.jpg",
            "/CSRC/CSRC.jpg"
        ],
        "features": [
            "12-storey research, technology and medical complex",
            "34,400 m² / 370,000 sq. ft.",
            "Direct skybridge to St. Paul’s Hospital",
            "Innovation Centre and collaboration space",
            "Specialty medical services and physician workspace",
            "Wet labs, dry labs and biobanks",
            "Corporate services space",
            "49-space childcare centre"
        ],
        "scopeElements": [
            "Project initiation & governance",
            "Development & investment planning",
            "Stakeholder alignment"
        ]
    },
    {
        "id": "electronic-medical-record",
        "methodologyStages": [
            "vision",
            "roadmap",
            "implement",
            "realize",
            "celebrate"
        ],
        "title": "Electronic Medical Record Transformation",
        "categories": [
            "digital"
        ],
        "year": "2011",
        "client": "Fraser Health Authority",
        "country": "Canada",
        "short_description": "Leading digital and organizational change to enable new clinical workflows and models of care.",
        "long_description": [
            "Fraser Health’s Jim Pattison Outpatient Care and Surgery Centre opened in 2011, bringing together scheduled outpatient services, day surgery, diagnostic services and specialized clinical programs.",
            "A central component of the opening was the transition from paper charts to a fully electronic medical record integrated with the hospital’s admission, discharge and transfer system. The change required coordination across clinical workflows, digital technology, facility readiness and patient care processes.",
            "J in Motion provided digital project and change leadership from strategic planning and business case development through implementation and operational activation.",
            "**Integrated project delivery:** Developed the implementation strategy, coordinated multidisciplinary teams and managed a schedule integrating technology, clinical operations, facility readiness and training.",
            "**Clinical workflow & digital implementation:** Led patient and provider journey mapping, workflow redesign, requirements development, testing, piloting and go-live activities.",
            "**Change leadership & adoption:** Worked with physician and executive leadership to assess organizational readiness, strengthen sponsorship and prepare clinical teams for new digital workflows and models of care.",
            "*Our work on this transformation reinforces J in Motion’s understanding that digital success depends not simply on implementing a system, but on preparing people and clinical processes to use it effectively.*"
        ],
        "image": "/emr/emr.jpg",
        "features": [],
        "scopeElements": [
            "Integrated project delivery",
            "Clinical workflow & digital implementation",
            "Change leadership & adoption"
        ],
        "city": "Surrey"
    },
    {
        id: 'provincial-emr-identity-management',
        methodologyStages: ['vision', 'roadmap', 'implement', 'realize', 'celebrate'],
        title: 'Provincial Electronic Medical Record and Identity Management',
        categories: ['digital'],
        year: '2012',
        client: 'Provincial Health Services Authority',
        country: 'Canada',
        short_description: 'Provincial project leadership for electronic medical record implementation and a single, reliable source of user identity across hospital and ambulatory clinical records.',
        long_description: [
            "Provincial Health Services Authority prioritized the digitization of clinical records to improve the quality, consistency and safety of care across its hospitals, clinics and specialized programs.",
            "The organization selected Oracle Cerner as its electronic medical record platform. Successful implementation required a single, reliable source of user identity to provide secure and consistent access across hospital health records and ambulatory clinic medical records.",
            "J in Motion provided project leadership to establish the provincial approach and implementation structure for this complex technology initiative.",
            "**Project leadership included:**\n- Reported to the Chief Information Officer and Technology Directors, providing leadership and direction throughout planning and delivery.\n- Developed the end-to-end implementation approach, including stakeholder engagement, requirements gathering, business case development, planning, testing, training, piloting and implementation.\n- Led complex project delivery and managed an integrated schedule connecting technology, clinical operations, security, identity management, training and organizational readiness.\n- Established a provincial approach for EMR implementation, creating consistency across sites while addressing the operational requirements of diverse clinical programs.\n- Coordinated the development of a single source of technical user identity to support secure access across hospital and ambulatory clinical records.\n- Aligned clinical, operational and technology stakeholders around shared requirements, key decisions and implementation priorities."
        ],
        image: '/emr/emr-2.jpg',
        galleryImages: [],
        features: [],
        scopeElements: [
            'Electronic Medical Record',
            'Hospital Medical Record',
            'Complex Integrations',
            'Patient Journey Mapping'
        ]
    },
    /* Temporarily hidden from the site. Uncomment to restore BC Hydro.
    {
        id: 'bc-hydro-it-governance',
        methodologyStages: ['vision', 'roadmap', 'implement', 'realize'],
        title: 'BC Hydro: IT Governance Platform',
        categories: ['digital', 'advisory'],
        client: 'BC Hydro',
        country: 'Canada',
        short_description: 'An IT Governance platform aligning technology project demand, approvals, and delivery with business goals.',
        long_description: [
            'BC Hydro implemented an IT Governance (ITG) platform to manage demand and intake for its technology projects and align IT operations with business goals. The system governed each project from initial intake through planning, approval, and procurement to operational handover, automating policy tracking, reviews, and risk management along the way. Shared dashboards gave more than 100 users, including technology VPs, directors, managers, and project managers, clear visibility into the status of approvals and projects.',
            'As a key lead across the full development lifecycle, from requirements through deployment, we managed multiple concurrent technology projects aligned with BC Hydro\'s business objectives, requirements, and milestones. As primary liaison between operational leadership and technical teams, we built consensus on project vision, requirements, and delivery priorities, and led a team of four business analysts and developers throughout delivery.'
        ],
        image: '/bc-hydro/bc-hydro-logo.webp',
        galleryImages: [
            '/bc-hydro/ITG.jpeg',
            '/bc-hydro/it-governance-software.webp'
        ],
        features: [
            'IT Governance platform',
            'More than 100 users',
            'Demand and project intake management',
            'Automated policy tracking and risk management',
            'Shared approval and project dashboards'
        ],
        scopeElements: [
            'Requirements through deployment',
            'Concurrent technology project delivery',
            'Operational and technical team liaison',
            'Consensus on vision and delivery priorities',
            'Leadership of four business analysts and developers'
        ]
    }
    */

];

export const homePage = {
    hero: {
        "title": "Your vision, in motion.",
        "subtitle": "Senior leadership for complex infrastructure, digital technology and transformation.",
        "btnPrimary": "Explore our services",
        "btnSecondary": "View projects",
        "bgImage": "/NSPH-rendering.jpg",
        "bgAlt": "Hero Background",
        "primaryTo": "/services",
        "secondaryTo": "/projects"
    },
    clients: {
        heading: 'Our Partners',
        items: [
            {
                name: 'Fraser Health Authority',
                logo: '/client-logos/Fraser-Health-Authority.png',
                logoScale: 1.15
            },
            {
                name: 'BC Cancer',
                logo: '/client-logos/bc-cancer-logo.webp'
            },
            {
                name: 'Provincial Health Services Authority',
                logo: '/client-logos/phsa-logo.png'
            },
            {
                name: 'Providence Health Care',
                logo: '/client-logos/providence-logo.png'
            },
            {
                name: 'Vancouver Coastal Health',
                logo: '/client-logos/vancouver-coastal-health-logo.png'
            },
            {
                name: 'Northern Health',
                logo: '/client-logos/nh-logo.png'
            },
            {
                name: 'Interior Health',
                logo: '/client-logos/interior-health-logo.avif'
            },
            {
                name: 'Infrastructure BC',
                logo: '/client-logos/infrastructure-bc.png'
            },
            {
                name: 'British Columbia Ministry of Health',
                logo: '/client-logos/ministry-of-health.png',
                logoScale: 1.2
            },
            {
                name: 'Government of Northwest Territories',
                logo: '/client-logos/govt-northwest-territories.png'
            },
            {
                name: 'Government of Manitoba',
                logo: '/client-logos/manitoba.jpeg'
            },
            {
                name: 'Humber River Hospital',
                logo: '/client-logos/humber-river.png',
                logoScale: 1.35
            },
            {
                name: 'London Health Sciences Centre',
                logo: '/client-logos/lhsc-logo.png'
            },
            {
                name: 'HH Angus',
                logo: '/client-logos/hh-angus.png',
                logoScale: 1.9
            },
            {
                name: 'Arcadis',
                logo: '/client-logos/arcadis-logo.webp'
            },
        ]
    },
    approach: {
        "heading": "When the stakes are high",
        "paragraphs": [
            "Owners need more than a strategy. They need experienced partners who can make it happen.",
            "J in Motion is an infrastructure and technology advisory firm. We work alongside health organizations, governments, municipalities and public-sector entities to turn complex priorities into clear decisions, coordinated plans and successful delivery.",
            "Our consultants bring firsthand owner-side leadership experience, with more than 20 years of experience partnering with public-sector organizations and collective experience contributing to programs representing more than $10 billion in capital infrastructure and enterprise technology portfolios across Canada."
        ],
        "image": "/CanadaHealthcareInnovationSummit2023-3.jpg",
        "imageAlt": "Studio Approach"
    },
    values: {
        heading: 'Our Commitments',
        cards: [
            {
                title: 'Clarity in Complexity',
                paragraphs: [
                    'We take the time to understand the complete picture, identify what matters most and turn complexity into a clear path forward. Our clients receive practical advice, transparent communication and plans that support confident decisions.'
                ]
            },
            {
                title: 'Momentum with Purpose',
                paragraphs: [
                    'We believe progress should be thoughtful, measurable and connected to meaningful outcomes. We stay engaged from vision through realization, helping teams maintain momentum, resolve challenges and carry the work through to completion.'
                ]
            }
        ]
    },
    methodology: {
        "heading": "From vision to results",
        "steps": [
            {
                "number": "01",
                "id": "vision",
                "title": "Vision",
                "description": "Establish a shared direction.",
                "icon": "target",
                "items": [
                    "Research and site visits",
                    "industry best practices",
                    "executive and industry insights",
                    "strategic direction and executive briefings"
                ]
            },
            {
                "number": "02",
                "id": "roadmap",
                "title": "Roadmap",
                "description": "Turn ambition into a clear plan.",
                "icon": "trending-up",
                "items": [
                    "Strategic priorities and sequencing",
                    "timelines and milestones",
                    "critical dependencies",
                    "key decisions and approvals"
                ]
            },
            {
                "number": "03",
                "id": "implement",
                "title": "Mobilize",
                "description": "Put the right foundations in place.",
                "icon": "grid",
                "items": [
                    "Project planning",
                    "governance and resourcing",
                    "budget and risk management",
                    "performance and reporting frameworks"
                ]
            },
            {
                "number": "04",
                "id": "realize",
                "title": "Deliver",
                "description": "Lead execution with focus and discipline.",
                "icon": "arrow-right",
                "items": [
                    "Project and program leadership",
                    "issue and risk resolution",
                    "strategic decision support",
                    "delivery and performance oversight"
                ]
            },
            {
                "number": "05",
                "id": "celebrate",
                "title": "Celebrate",
                "description": "Demonstrate results and recognize contributions.",
                "icon": "star",
                "items": [
                    "Project closeout and transition",
                    "benefits realization and outcome measurement",
                    "lessons learned",
                    "team recognition and celebration"
                ]
            }
        ],
        "introduction": "Every engagement is different. We work with you to identify what is needed, establish a practical path forward and build the conditions for successful delivery. Our five-stage approach can support an entire project lifecycle or a specific challenge within it.",
        "closing": "We work with your team to build confidence, sustain momentum and deliver meaningful results."
    },
    help: {
        "heading": "How we can help",
        "items": [
            {
                "title": "Capital Infrastructure",
                "description": "Advance capital investments from strategic planning and business case development through procurement, construction and operational readiness."
            },
            {
                "title": "Digital & Enterprise Technology",
                "description": "Align digital investment, infrastructure, systems and people to deliver technology that supports effective operations."
            },
            {
                "title": "Advisory",
                "description": "Make informed decisions, establish a clear direction, mobilize teams or recover a complex program that has lost momentum."
            }
        ],
        "whyHeading": "Why J in Motion",
        "whyDescription": "We have been in the owner’s seat. We understand the pressures of executive decision-making, the importance of public accountability and the practical challenges of delivering complex projects. We bring senior expertise, candid advice and hands-on leadership to the work that matters most to you."
    },
    portfolio: {
        heading: "Projects",
        viewMoreText: "View more projects",
        featuredIds: ["st-pauls", "dawson-creek", "bc-childrens", "stanton"],
        projects
    }
};
export const aboutPage = {
    hero: {
        title: 'About Us',
        subtitle: 'Our Mission and Experience',
        bgImage: '/new-photos/red-shirts.jpeg',
        bgAlt: 'A team in red shirts working together in a hospital technology operations room'
    },
    content: {
        "heading": "Experience on your side of the table",
        "paragraphs": [
            "J in Motion is a collective of senior consultants who have led complex capital infrastructure and enterprise technology initiatives from the owner’s perspective. We partner with organizations to move projects from initial vision to operational reality, combining strategic advice with practical delivery expertise.",
            "Our consultants have held senior leadership roles on major healthcare infrastructure programs, including the New St. Paul’s Hospital, BC Children’s and BC Women’s Hospital Redevelopment and BC Cancer facilities. Our experience also encompasses Stanton and Dawson Creek hospital projects.",
            "We bring complementary expertise across the full project lifecycle:"
        ],
        "lifecycle": [
            {
                "title": "Strategic planning"
            },
            {
                "title": "Investment decisions"
            },
            {
                "title": "Governance"
            },
            {
                "title": "Procurement and commercial management"
            },
            {
                "title": "Design and construction oversight"
            },
            {
                "title": "Digital integration"
            },
            {
                "title": "Organizational transformation"
            },
            {
                "title": "Operational activation"
            }
        ],
        "closing": "We understand how these disciplines intersect and where decisions can affect the success of an entire program."
    },
    stats: [
        {
            "value": "60+",
            "label": "Years of Collective Senior Leadership Experience"
        },
        {
            "value": "$10B+",
            "label": "Combined Value of Major Programs Supported"
        },
        {
            "value": "$590M+",
            "label": "Digital and Technology Portfolio Led"
        }
    ],
    guidingPrinciples: {
        "heading": "Core Values",
        "principles": [
            {
                "title": "Lead with Honesty",
                "description": "We provide candid advice and transparent reporting, including difficult news, so owners can make informed decisions with confidence."
            },
            {
                "title": "Drive It Together",
                "description": "We work alongside clients, partners and project teams to break down silos, align priorities and build shared accountability. Progress is a collective achievement."
            },
            {
                "title": "Be Kind. Celebrate Often.",
                "description": "We treat people with respect, especially under pressure. We recognize contributions and milestones throughout the journey, from first concept to opening day and beyond."
            }
        ],
        "closing": "Our aim is to leave owners positioned to make informed decisions, teams united around a shared purpose and projects equipped to deliver on their vision."
    },
    team: {
        heading: 'Meet the Team',
        subtitle: "Senior leaders. Complementary expertise.",
        introduction: "Our leadership team brings complementary experience in capital investment, digital delivery and organizational transformation. Together, we offer owners an integrated perspective from strategy through operational readiness.",
        bgImage: '/new-photos/construction.jpeg',
        bgAlt: 'A project team in safety equipment outside a hospital under construction',
        image: '/CanadaHealthcareInnovationSummit-4.jpg',
        imageAlt: 'Two attendees at the Canada Healthcare Innovation Summit',
        members: [
            {
                "id": "jeannie-gandham",
                "name": "Jeannie Gandham",
                "email": "jeannie.gandham@jinmotion.co",
                "title": "Consultant",
                "image": "/profiles/jeannie_headshot.jpeg",
                "alt": "Jeannie Gandham",
                "bio": [
                    "Jeannie is an executive project and program leader with more than 20 years of experience advancing healthcare infrastructure, digital and enterprise transformation, and organizational change initiatives.",
                    "She specializes in turning ambitious strategies into practical roadmaps, establishing delivery priorities and bringing teams together to navigate complex, interdependent programs. Her experience spans strategic planning and business case development through implementation, activation, go-live and stabilization.",
                    "Jeannie brings an inclusive, direct and outcomes-focused leadership style, helping executive teams build shared accountability, strengthen organizational capability and sustain momentum through change."
                ],
                "expertise": [
                    "Complex program leadership",
                    "Executive advisory & governance",
                    "Hospital redevelopment",
                    "Stakeholder engagement",
                    "Digital-health strategy",
                    "Clinical service design",
                    "Operational readiness & activation",
                    "Change & capability building"
                ],
                "experience": [
                    {
                        "projectId": "st-pauls"
                    },
                    {
                        "projectId": "dawson-creek"
                    },
                    {
                        "projectId": "bc-childrens"
                    },
                    {
                        "projectId": "stanton"
                    }
                ],
                "credentials": [
                    "B.Sc., UBC",
                    "Project Management Certificate, UBC Sauder",
                    "Prosci Change Management",
                    "Value-Based Health Care Training, UT Austin"
                ],
                "profilePdf": "/resumes/jeannie-resume.pdf"
            },
            {
                "id": "gina-pisoni",
                "name": "Gina Pisoni",
                "email": "gina.pisoni@jinmotion.co",
                "title": "Consultant",
                "image": "/profiles/gina_headshot_bg_change.jpg",
                "alt": "Gina Pisoni",
                "bio": [
                    "Gina is an executive technology and capital project leader with more than 15 years of experience delivering major healthcare redevelopments and digital modernization programs.",
                    "She specializes in integrating digital systems, infrastructure and operational requirements within complex capital investments. Working with executives, clinicians and delivery teams, she connects business case commitments with design, construction, implementation and readiness.",
                    "Gina builds effective delivery teams and coordinates interdependent workstreams, focusing on ensuring technology and facilities are ready to support the people who deliver and receive care."
                ],
                "expertise": [
                    "Executive leadership & governance",
                    "Digital Strategy & Transformation",
                    "Operational Readiness & Facility Activation",
                    "Multidisciplinary Program & Team Leadership",
                    "Business Case Development",
                    "PMO Leadership & Integrated Project Delivery",
                    "Clinical & Technology Alignment",
                    "Stakeholder Engagement & Change Management"
                ],
                "experience": [
                    {
                        "projectId": "kamloops-cancer-centre"
                    },
                    {
                        "projectId": "nanaimo-cancer-centre"
                    },
                    {
                        "projectId": "st-pauls"
                    },
                    {
                        "projectId": "bc-childrens"
                    }
                ],
                "credentials": [
                    "Healthcare Facilities Planning and Design: Focus on Leadership Certificate, Cornell University",
                    "San'yas Indigenous Cultural Safety Training, Core and Advanced, Provincial Health Services Authority",
                    "PMP exam preparation complete (eligible to sit the exam)",
                    "Computer Information Systems Diploma, Langara College"
                ],
                "profilePdf": "/resumes/gina-resume.pdf"
            },
            {
                "id": "eleanor-lee",
                "name": "Eleanor Lee",
                "email": "eleanor.lee@jinmotion.co",
                "title": "Consultant",
                "image": "/elee.jpg",
                "alt": "Eleanor Lee",
                "bio": [
                    "Eleanor is an infrastructure development and healthcare executive with more than 20 years of experience shaping and advancing major public-sector capital investments, including some of British Columbia’s largest infrastructure programs.",
                    "Her expertise spans strategic infrastructure planning, investment strategy, concept and business case development, financing, procurement and project delivery. She brings extensive knowledge of Canadian delivery models, including Design-Build, Design-Build-Finance, Alliance, Construction Management and Public-Private Partnerships.",
                    "As a former healthcare executive, Eleanor brings an owner’s perspective to strategic advisory, board governance and government relations, helping organizations establish the strategic, financial and governance foundations for major investment decisions and successful delivery."
                ],
                "expertise": [
                    "Executive advisory & governance",
                    "Concept and business plans",
                    "Master planning and zoning analysis",
                    "Design management",
                    "Contract negotiations and contract management",
                    "Procurement procedures and analysis",
                    "Project implementation",
                    "Operational readiness"
                ],
                "experience": [
                    {
                        "projectId": "nanaimo-cancer-centre"
                    },
                    {
                        "projectId": "burnaby-cancer-centre"
                    },
                    {
                        "projectId": "st-pauls"
                    },
                    {
                        "projectId": "csrc"
                    },
                    {
                        "projectId": "bc-childrens"
                    }
                ],
                "profilePdf": "resumes/eleanor-resume.pdf",
                "credentials": [
                    "Registered Architect (Retired), Architectural Institute of BC",
                    "Leadership in Energy and Environmental Design (LEED), Canada Green Building Council",
                    "Evidence Based Design Accreditation and Certification (EDAC), The Center for Health Design",
                    "Project Management Professional (PMP), education complete; eligible for PMP designation",
                    "San’yas Indigenous Cultural Safety Training, Core and Advanced, Provincial Health Services Authority",
                    "Bachelor of Architecture (post-graduate professional program), University of British Columbia",
                    "Bachelor of Commerce, International Business and Marketing, McGill University, Montreal",
                    "Prosci Change Management"
                ]
            },
            /* Temporarily hidden from the site. Uncomment to restore Cameron's profile.
            {
                id: 'cameron-yee-ping',
                name: 'Cameron Yee-Ping',
                email: 'cameron.yee-ping@jinmotion.co',
                title: 'Consultant',
                image: '/profiles/cam_profile_edited.png',
                alt: 'Cameron Yee-Ping',
                bio: [
                    'Cameron Yee-Ping is a systems and technology associate with a background in computing science, data optimization, and complex technical workflows.',
                    'He supports project delivery teams by translating technical and operational requirements into streamlined, data-driven solutions by analyzing workflows, resolving system bottlenecks, and ensuring tools and processes are built for peak operational performance.',
                    'Cameron is known for a rigorous analytical approach, clear technical communication, and a proactive mindset for turning complex data and system challenges into reliable, well-structured outcomes.'
                ],
                expertise: [
                    'Requirements Gathering',
                    'Technical Training',
                    'Technical Analysis',
                    'Full-Stack Development',
                    'Systems Architecture',
                    'Cross-Functional Technical Collaboration',
                    'Troubleshooting, QA, & Visual Debugging',
                    'Data Modeling'
                ],
                experience: [
                    {
                        project: '3D Interactive Scene Viewer',
                    },
                    {
                        project: 'Reinforcement Learning Software Developer',
                    },
                    {
                        project: 'Computer Science Teaching Assistant',
                    },
                    {
                        project: 'Activity and Fitness Tracker',
                    }

                ],
                credentials: [
                    'B.Sc., SFU'
                ]
            }
            */

        ]
    }
};

const teamDatabase = new Map(aboutPage.team.members.map((member) => [member.id, member]));

export const getTeamMember = (id) => teamDatabase.get(id);

const projectDatabase = new Map(projects.map((project) => [project.id, project]));

export const getProjectsByCategory = (categoryId) => getProjectCategory(categoryId)
    ? projects.filter((project) => project.categories.includes(categoryId))
    : projects;

export const projectsPage = {
    hero: {
        "title": "Projects",
        "subtitle": "Experience that makes a difference to your project.",
        "bgImage": "/new-photos/interior.jpg",
        "bgAlt": "Projects Hero"
    },
    introduction: "Our portfolio brings together the experience of J in Motion consultants in both senior owner-side leadership roles and direct advisory engagements. From major hospital redevelopments and provincial infrastructure strategies to digital transformation and operational readiness, these projects illustrate how we help owners make complex decisions, align partners and advance delivery.",
    projects
};

export const getProjectData = (id) => projectDatabase.get(id);

export const servicesPage = {
    "hero": {
        "title": "Our Services",
        "subtitle": "Expertise where you need it most",
        "bgImage": "/new-photos/teck-wide.avif",
        "bgAlt": "Services Background"
    },
    "intro": {
        "description": "We work as an extension of your team, bringing senior leadership, independent judgment and hands-on expertise to an entire program or a specific phase, decision or delivery challenge."
    },
    "categories": [
        {
            "id": "infrastructure",
            "title": "Capital Infrastructure",
            "icon": "building",
            "description": "We help owners define, approve and deliver capital projects that meet strategic, financial and operational objectives. Our experience spans the full lifecycle, including the transition from construction to operations.",
            "servicesIncludeLabel": "Our infrastructure services include:",
            "items": [
                "Strategic visioning and master planning",
                "Project definition, concept plans and business cases",
                "Governance, delivery strategy and integrated planning",
                "Procurement, commercial and contract management",
                "Design management and construction oversight",
                "Project controls, risk and performance management",
                "Clinical and operational planning",
                "Readiness, activation, transition and closeout"
            ]
        },
        {
            "id": "digital",
            "title": "Digital & Enterprise Technology",
            "icon": "cpu",
            "description": "We lead complex technology investments from strategy through implementation and go-live, aligning enterprise systems, equipment, facilities and workflows with organizational needs.",
            "servicesIncludeLabel": "Our digital services include:",
            "items": [
                "Digital strategy and investment planning",
                "Enterprise technology portfolio leadership",
                "Smart hospitals and intelligent buildings",
                "Requirements and procurement",
                "Systems integration and implementation",
                "Testing, training and operational readiness",
                "Go-live, command centres and stabilization",
                "Transition and handover"
            ]
        },
        {
            "id": "advisory",
            "title": "Advisory",
            "icon": "compass",
            "description": "We help executive teams make difficult decisions, establish a clear direction and regain momentum when projects or organizations face uncertainty. Our advice is grounded in firsthand leadership experience.",
            "servicesIncludeLabel": "Our advisory services include:",
            "items": [
                "Executive and strategic advisory",
                "Organizational planning",
                "Research and benchmarking",
                "Options analysis and decision support",
                "Governance and delivery models",
                "Roadmaps and mobilization",
                "Project assessment and recovery",
                "Stakeholder alignment",
                "Organizational transformation and change leadership",
                "Benefits realization and outcome measurement"
            ]
        }
    ],
    "cta": {
        "label": "Have a complex project or decision ahead?",
        "description": "Get in touch to discuss how we can support your team."
    }
};
// List conferences, workshops, presentations, etc.
export const outreachPage = {
    hero: {
        title: 'Engagements',
        subtitle: 'Workshops and ideas shared with our professional community.',
        bgImage: '/vancouver.webp',
        bgAlt: 'Vancouver cityscape'
    },
    // Each workshop opens at /outreach/:id. Add description paragraphs below.
    workshops: [
        {
            id: 'hospitals-going-smart',
            title: 'Hospitals Going Smart Digital Infrastructure and Innovative Equipment',
            image: '/outreach/canadian-healthcare-innovation-summit.jpeg',
            imageAlt: 'Hospitals Going Smart at the Canadian Healthcare Innovation Summit',
            description: []
        },
        {
            id: 'icat',
            title: 'From Vision to Roadmap: Planning ICAT for Healthcare Infrastructure',
            image: '/outreach/infrastructure-crop.jpeg',
            imageAlt: 'Jeannie Gandham and Nancy Nguyen',
            description: [
                'Join Jeannie Gandham and Nancy Nguyen of Providence Health Care for an interactive workshop using the New St. Paul’s Hospital journey as a real-world example.',
                'Bring a technology idea, use case or goal from your own organization and begin transforming it into a clear vision and agile roadmap you can take back to your team.'
            ],
            registration: {
                text: 'To add this to your conference experience,',
                label: 'register here',
                href: 'https://lnkd.in/gZqSXs6W'
            }
        },
        {
            id: 'women-in-healthcare-infrastructure',
            title: 'Women in Healthcare Infrastructure Insight Series: Leadership & Networking Reception',
            image: '/outreach/women-in-leadership-crop.jpeg',
            imageAlt: 'Women in Healthcare Infrastructure leadership and networking reception',
            description: [
                'Levelling Up, Leading Change and Building High-Performing Healthcare Organizations for the Future. An evening of connection with fellow women leaders in healthcare infrastructure to exchange ideas, foster collaboration, and shape the future of healthcare facilities in Canada.',
                'Featuring Nadine Bernard, Denise Flemming, Eleanor Lee, Rebecca Repa, and Kristine Jarvi, RN, BNSc, MBA, CHE.',
                'Pre-registration required online.'
            ]
        }
    ]
};

// Retained community draft content; the current community page uses its own copy.
export const communityPage = {
    hero: {
        title: 'Community & Impact',
        subtitle: 'Investing in the health, people, and future of the communities where we live and work.',
        bgImage: '/vancouver.webp',
        bgAlt: 'Community Impact Hero'
    },
    intro: {
        eyebrow: 'OUR PURPOSE',
        heading: 'Community-First Infrastructure',
        summary: 'True progress extends beyond capital delivery. We partner with healthcare foundations, regional charities, and youth initiatives to leave a lasting, positive footprint in every community we touch.',
        featuredImage: '/HOSPITAL1.jpg',
        featuredImageAlt: 'Community healthcare in action'
    },
    stats: [
        { value: '15+', label: 'Charities Supported' },
        { value: '500+', label: 'Annual Volunteer Hours' },
        { value: '100%', label: 'Regional Focus' }
    ],
    pillars: [
        {
            id: 'healthcare-foundations',
            title: 'Healthcare & Patient Care',
            icon: 'heart',
            image: '/HOSPITAL1.jpg',
            description: 'Direct support for hospital foundations, specialized pediatric care, and frontline clinical comfort.'
        },
        {
            id: 'indigenous-partnerships',
            title: 'Indigenous Partnerships',
            icon: 'users',
            image: '/vancouver.webp',
            description: 'Collaborating with First Nations to embed cultural wellness, sacred spaces, and health equity.'
        },
        {
            id: 'youth-mentorship',
            title: 'Youth & STEM Mentorship',
            icon: 'graduation-cap',
            image: '/bc-childrens/bc-childrens-2.jpeg',
            description: 'Mentoring next-generation leaders through project management outreach and educational pathways.'
        },
        {
            id: 'social-equity',
            title: 'Regional Relief & Wellness',
            icon: 'building-2',
            image: '/stanton/stanton-territorial.jpg',
            description: 'Supporting local food security, family relief programs, and grassroots community health.'
        }
    ],
    charities: [
        {
            name: 'St. Paul’s Foundation',
            category: 'Hospital Innovation',
            image: '/nsph/nsph.jpeg',
            description: 'Fueling medical research and compassionate patient care at the New St. Paul’s Hospital.',
            link: 'https://helpstpauls.com/'
        },
        {
            name: 'BC Children’s Hospital Foundation',
            category: 'Pediatric Care',
            image: '/bc-childrens/bc-childrens.jpg',
            description: 'Supporting specialized care, pediatric research, and support for families across BC and Yukon.',
            link: 'https://www.bcchf.ca/'
        },
        {
            name: 'BC Cancer Foundation',
            category: 'Cancer Research',
            image: '/bc-cancer/cloverdale.webp',
            description: 'Advancing breakthrough oncology research and expanding access to world-class treatment.',
            link: 'https://bccancerfoundation.com/'
        },
        {
            name: 'Stanton Territorial Hospital Foundation',
            category: 'Northern Health',
            image: '/stanton/stanton-territorial.jpg',
            description: 'Enhancing patient care and medical technology for communities across the Northwest Territories.',
            link: 'https://www.stantonfoundation.ca/'
        },
        {
            name: 'Fraser Health Foundations',
            category: 'Community Hospitals',
            image: '/surrey/surrey.jpg',
            description: 'Empowering regional healthcare teams and clinical equipment across the Fraser Valley.',
            link: 'https://www.fraserhealth.ca/'
        },
        {
            name: 'Regional Food & Relief Programs',
            category: 'Community Aid',
            image: '/dawson/dawson-creek.jpg',
            description: 'Backing local food drives, family relief funds, and emergency community wellness initiatives.',
            link: ''
        }
    ],
    gallery: [
        {
            image: '/bc-childrens/bc-childrens-3.jpg',
            title: 'Pediatric & Child Health',
            caption: 'Fostering nurturing, world-class clinical environments for children.'
        },
        {
            image: '/nsph/nsph-birdseye-toppedout-scaled.jpg',
            title: 'Major Healthcare Redevelopment',
            caption: 'Transforming health infrastructure for generations to come.'
        },
        {
            image: '/stanton/stanton-1.avif',
            title: 'Northern Community Care',
            caption: 'Strengthening regional healthcare access across the North.'
        },
        {
            image: '/bc-cancer/cloverdale-1.jpeg',
            title: 'Innovative Cancer Facilities',
            caption: 'Expanding specialized regional care and supportive therapies.'
        }
    ]
};
