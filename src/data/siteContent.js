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
    label: "Let's talk.",
    buttonText: 'Get in touch',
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
        "short_description": "Owner-side leadership from business planning and procurement through project delivery, digital integration and operational readiness.",
        "long_description": [
            "Providence Health Care, a publicly funded healthcare organization and the owner and operator of St. Paul’s Hospital, is undertaking one of British Columbia’s largest and most ambitious healthcare infrastructure developments.",
            "The new $2.27 billion, 548-bed hospital is the centrepiece of the Jim Pattison Medical Campus, an integrated health campus located in Vancouver’s False Creek Flats, on the traditional, ancestral and unceded territories of the Musqueam, Squamish and Tsleil-Waututh Nations.",
            "Procured through a Design-Build-Finance (DBF) delivery model and built around an ambitious digital vision, the new hospital is designed to transform care delivery, advance clinical innovation and integrate healthcare, technology, research and education. It is scheduled to welcome its first patients in 2027.",
            "J in Motion consultants held senior leadership roles within Providence Health Care’s project organization, bringing complementary expertise across three critical areas of the development.",
            "**Business Planning & Procurement:** Led business case development, executive and government approvals, procurement strategy and delivery model development. Directed the owner’s DBF procurement from procurement readiness through RFQ, RFP and evaluation, under independent fairness oversight, followed by contract negotiations and commercial execution through to financial close.",
            "**Project & Program Management:** Directed design management and led integrated project management and the Project Management Office (PMO), aligning strategic objectives, clinical requirements and project delivery. Oversaw critical planning, cross-functional coordination and decision-making, with executive reporting on governance, scope, schedule, budget and risk.",
            "**Digital & Technology Leadership:** Directed the owner’s $450 million information management and information technology (IMIT) portfolio, encompassing more than 50 concurrent projects. Led the integration of enterprise technology, command centres, security systems, digital infrastructure and the Cerner electronic health record, together with activation and go-live readiness.",
            "*Our collective experience on the New St. Paul’s Hospital demonstrates what J in Motion brings to owners: the ability to connect strategic ambition, complex delivery and operational outcomes across the full project lifecycle.*"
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
            "Business planning and government approvals",
            "DBF procurement through financial close",
            "Design management and PMO leadership",
            "Digital and technology integration",
            "Operational readiness and activation"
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
        "short_description": "Strategic advisory and operational readiness planning to support a coordinated transition from construction completion to opening day.",
        "long_description": [
            "Northern Health, the regional health authority responsible for delivering healthcare services across northern British Columbia, is developing a new $590 million hospital to replace the existing Dawson Creek & District Hospital.",
            "Located on a greenfield site within Treaty 8 territory, the new 263,000-square-foot, three-storey facility will expand healthcare capacity and improve access to care for communities across the Peace Region.",
            "Delivered through a Design-Build procurement model and targeting LEED Gold certification, the hospital will provide 70 inpatient beds, an expanded emergency department, surgical services, maternity care, mental health services, chemotherapy, diagnostic imaging and ambulatory care. The new facility is anticipated to welcome its first patients in 2027.",
            "J in Motion works alongside senior project leaders at Angus Connect, a division of H.H. Angus & Associates, and Northern Health to support operational readiness and transition planning.",
            "**Operational Readiness & Activation:** Providing strategic advice on the planning and coordination required to transition a newly constructed facility into a fully functioning hospital, connecting facility readiness with clinical, technology and operational requirements.",
            "**Integrated Roadmap & Transition Planning:** Developing the roadmap to opening day, establishing key milestones, sequencing activities, identifying critical dependencies and defining detailed project deliverables to support a coordinated transition into the new hospital.",
            "**Strategic Advisory & Decision Support:** Supporting senior project leadership in navigating complex readiness requirements, establishing delivery priorities and maintaining alignment between project and operational teams.",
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
            "Operational readiness and activation",
            "Integrated roadmap to opening day",
            "Transition planning and critical dependencies",
            "Strategic advisory and decision support",
            "Coordination with Angus Connect and Northern Health"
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
        "title": "BC Children’s & Women’s Hospital Redevelopment",
        "categories": [
            "infrastructure",
            "advisory"
        ],
        "year": "2017",
        "client": "Provincial Health Services Authority",
        "city": "Vancouver",
        "country": "Canada",
        "short_description": "Owner-side leadership across the full capital project lifecycle, from business planning, enabling works and P3 procurement through project delivery, technology integration, hospital activation and repurposing of existing facilities.",
        "long_description": [
            "The Provincial Health Services Authority (PHSA), responsible for delivering specialized healthcare services across British Columbia, undertook a major redevelopment of the BC Children’s Hospital and BC Women’s Hospital + Health Centre campus in Vancouver.",
            "Delivered through a Public-Private Partnership (P3) procurement model, the redevelopment included the eight-storey, 640,000-square-foot Teck Acute Care Centre, which opened in October 2017. The facility brings together specialized pediatric, maternity and neonatal services in a modern, technology-enabled environment designed to support patient- and family-centred care.",
            "The broader redevelopment encompassed enabling works, new hospital development, transition of clinical services and repurposing of existing facilities within an active healthcare campus.",
            "J in Motion consultants held senior leadership roles within PHSA’s project organization, leading the capital redevelopment and its associated technology and operational readiness programs across the full project lifecycle.",
            "**Business Planning & Procurement:** Led business case development, project definition, governance, executive and government approvals, and procurement strategy. Directed the owner’s P3 procurement, commercial negotiations and contractual arrangements, establishing the foundations for successful project delivery.",
            "**Enabling Works & Campus Redevelopment:** Led the planning and delivery of enabling works required to facilitate the new hospital development while maintaining continuity of clinical operations across an active healthcare campus. Directed the planning and repurposing of existing facilities to accommodate evolving clinical and operational requirements and realize the broader campus vision.",
            "**Capital Project Leadership & Contract Management:** Led overall project delivery on behalf of the owner, overseeing design, construction, scope, budget, schedule and risk. Directed contract management, commercial negotiations, issue resolution and stakeholder coordination throughout the delivery period, including the management of contractual obligations, project completion and contract closeout.",
            "**Digital & Technology Leadership:** Led the owner’s technology capital portfolio and execution of the P3 technology scope. Established a collaborative delivery framework between PHSA, the building consortium and subcontractors, integrating owner-side technology projects with the construction schedule. Translated clinical and operational requirements into technology deliverables and led future-state workflow redesign.",
            "**Operational Readiness & Activation:** Led IMIT transition, operational readiness and facility activation, integrating technology implementation, staff training, clinical workflows and go-live support. Coordinated transition and handover to operations to support continuity of care from opening day.",
            "*Our collective experience on the BC Children’s & Women’s Hospital Redevelopment demonstrates J in Motion’s ability to lead complex, multiphase healthcare developments, integrating capital delivery, commercial management, technology and operational transformation while maintaining continuity of patient care.*"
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
            "Business planning and P3 procurement",
            "Enabling works and campus redevelopment",
            "Capital project leadership and contract management",
            "Digital and technology leadership",
            "Operational readiness and activation",
            "Repurposing of existing facilities"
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
        "short_description": "Owner's-side leadership turning regional cancer care needs into a new cancer centre for the BC Interior",
        "long_description": [
            "The new $386 million BC Cancer centre at Royal Inland Hospital in Kamloops brings radiation therapy closer to home for patients across the Interior. It sits within the traditional, ancestral and unceded territory of the Tk̓emlúps te Secwépemc. It includes three linear accelerators, radiation therapy planning with a CT simulator, diagnostic MRI and an outpatient oncology unit. Operated by BC Cancer in partnership with Interior Health, it is scheduled to open to patients in 2028.",
            "J in Motion consultants held senior leadership roles on the owner's team for the BC Cancer Centre, from early planning through design and into construction.",
            "**Planning and business development:** led the strategic development of the BC Cancer Kamloops project, translating regional cancer care needs into a defined infrastructure solution: establishing the vision, directing concept development and business planning, defining the scope, capital budget and schedule, managing design on the owner's behalf, and securing executive and government approvals.",
            "**IMIT leadership:** led the owner's BC Cancer technology planning and delivery from business case through design and into construction, leading a $25 million IMIT program: defining technology scope and budget, integrating IMIT and clinical technology requirements, including radiation therapy systems, into design, and aligning technology procurement with the construction schedule.",
            "*Our work on Kamloops reflects what we bring to every owner: turning a regional need into an approved, buildable plan, and seeing it through to construction.*"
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
            "Project vision and concept",
            "Business plan and government approval",
            "Scope, budget and schedule",
            "Design management",
            "IMIT from business case through construction"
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
        "short_description": "Owner's-side leadership for a new regional cancer centre bringing radiation therapy and chemotherapy together on central Vancouver Island",
        "long_description": [
            "The new $311 million BC Cancer centre at Nanaimo Regional General Hospital brings radiation therapy and chemotherapy together in one location for patients on central Vancouver Island. It sits within the traditional territory of the Snuneymuxw First Nation. It includes four linear accelerator vaults, 16 systemic therapy bays, CT and PET/CT scanners, an oncology ambulatory care unit and an oncology pharmacy. Operated by BC Cancer in partnership with Island Health, it is scheduled to open in 2028.",
            "J in Motion consultants held senior leadership roles on the owner's team for the BC Cancer Centre, from early planning through design and into construction.",
            "**Planning and business development:** directed planning and development of the BC Cancer Nanaimo project, aligning regional service delivery objectives with infrastructure requirements: leading the business case and facility concept, defining the scope, capital budget and schedule, managing design on the owner's behalf, and leading executive and government approvals.",
            "**IMIT leadership:** led the owner's BC Cancer technology planning and delivery from business case through design and into construction, leading a $25 million IMIT program: defining technology scope and budget, integrating IMIT and clinical technology requirements, including radiation therapy and imaging systems, into design, and aligning technology procurement with the construction schedule.",
            "*Our work on Nanaimo reflects what we bring to every owner: aligning service goals, infrastructure and technology so care can be delivered closer to home.*"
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
            "Business case and facility concept",
            "Regional service alignment",
            "Scope, budget and schedule",
            "Design management",
            "IMIT from business case through construction"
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
        "short_description": "Owner's-side leadership for a new hospital and regional cancer centre serving one of BC's fastest-growing communities",
        "long_description": [
            "The new Surrey hospital and BC Cancer Centre in Cloverdale is a $2.88 billion, 168-bed acute care hospital with an integrated regional cancer centre. It sits within the traditional, ancestral and unceded shared territories of the Kwantlen, Katzie and Semiahmoo First Nations. Procured by Fraser Health as a design-build project, it is designed as a fully digital, all-electric facility, with construction completion expected in 2029 and first patients in 2030.",
            "J in Motion consultants held senior leadership roles on the owner's team for the BC Cancer Centre, from early planning through design and into construction.",
            "**Planning and business development:** led the planning and business development of the BC Cancer Surrey project to meet growing regional cancer care demand: shaping the strategic vision, infrastructure approach and concept, developing the business plan, scope, capital budget and schedule, managing design on the owner's behalf, and securing executive and government approvals.",
            "**IMIT leadership:** led the owner's BC Cancer technology planning and delivery from business case through design and into construction, leading a $30+ million IMIT program: defining technology scope and budget, integrating IMIT and clinical technology requirements into design, and aligning technology procurement with the construction schedule.",
            "*Our work on the Surrey project reflects what we bring to every owner: a clear, approved plan, from first concept through construction, for care that keeps pace with a growing region.*"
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
            "Strategic vision and concept plan",
            "Business plan and government approval",
            "Capital budget and schedule",
            "Design management",
            "IMIT from business case through construction"
        ],
        "deliveryModel": "Design-build",
        "projectValue": "$2.88B",
        "yearLabel": "First Patients",
        "perspective": "Owner's side"
    },
    {
        "id": "burnaby-cancer-centre",
        "methodologyStages": [
            "vision",
            "roadmap"
        ],
        "title": "Burnaby Hospital and BC Cancer Centre (Phase 2)",
        "categories": [
            "infrastructure"
        ],
        "client": "BC Cancer (PHSA), with Fraser Health",
        "city": "Burnaby",
        "country": "Canada",
        "short_description": "Owner's-side leadership taking an integrated hospital and cancer centre expansion from vision to approval and design",
        "long_description": [
            "Phase 2 of the Burnaby Hospital redevelopment is a $1.7 billion expansion, procured through an alliance model, combining a new inpatient tower with a new BC Cancer Centre. It sits within the traditional, ancestral and unceded territories of the Musqueam, Squamish and Tsleil-Waututh First Nations. The cancer centre was designed with 54 ambulatory care rooms, 31 chemotherapy chairs, space for five linear accelerators and two PET/CT scanners, an oncology pharmacy and research space. In 2026, the province re-paced the project into phases. The first phase, emergency and surgical upgrades, is funded; the BC Cancer Centre scope has not yet been approved under the new phasing.",
            "J in Motion consultants held senior leadership roles on the owner's team for the BC Cancer Centre, from initial vision through formal project approvals (2023) and design.",
            "**Planning and business development:** provided overall strategic and project leadership for the BC Cancer Burnaby initiative, ensuring alignment with organizational priorities and provincial healthcare objectives: leading business and concept planning, developing the investment case and capital budget, defining the scope and schedule, managing design on the owner's behalf, and overseeing formal project approvals.",
            "**IMIT leadership:** led the owner's BC Cancer technology planning from business case through design and procurement, leading a $30 million IMIT program: defining technology scope and budget, and integrating IMIT and clinical technology requirements, including radiation therapy and imaging systems, into design.",
            "*Our work on Burnaby reflects what we bring to every owner: a strong, well-defined foundation that can adapt as priorities change.*"
        ],
        "image": "/bc-cancer/burnaby.avif",
        "galleryImages": [],
        "features": [
            "5 linear accelerator spaces",
            "31 chemotherapy chairs",
            "2 PET/CT scanners"
        ],
        "scopeElements": [
            "Vision to formal approval",
            "Business and concept planning",
            "Investment case and budget",
            "Design management",
            "IMIT from business case through design"
        ],
        "deliveryModel": "Alliance",
        "projectValue": "$1.7B (Phase 2)",
        "status": "Re-paced in 2026; BC Cancer scope not yet approved",
        "perspective": "Owner's side"
    },
    {
        id: 'provincial-radiology-pacs',
        methodologyStages: ['vision', 'roadmap', 'implement', 'realize', 'celebrate'],
        title: 'Provincial Radiology Imaging',
        categories: ['digital'],
        year: '2019',
        client: 'Provincial Health Services Authority\nVancouver Coastal Health Authority\nProvidence Healthcare',
        city: 'Vancouver',
        country: 'Canada',
        short_description: 'Restoring control, transparency and momentum across two at-risk radiology technology programs.',
        long_description: [
            'The Provincial Radiology Imaging PACS Connecting DI initiative was a province-wide program delivered in partnership with the Ministry of Health and Canada Health Infoway. Its mandate was to replace critical radiology software across Vancouver-area health regions and implement a Provincial Diagnostic Imaging Repository.',
            'Running concurrently, the PACS Stabilization Program upgraded legacy Intelerad, Agfa and Philips software and supporting hardware across seven acute-care hospitals representing more than 2,100 beds.',
            'The programs involved complex technology integration across clinical and enterprise systems, medical imaging equipment, hospital infrastructure and multiple vendor platforms. Delivery also required careful coordination with radiologists and clinical teams to protect physician workflows and maintain the availability of systems essential to patient diagnosis and care.',
            'With both programs escalated and at risk of failure, J in Motion provided the leadership and delivery structure required to restore control, transparency and momentum.'
        ],
        image: '/radiology/radiology-service.jpg',
        features: [
            'Province-wide diagnostic imaging initiative',
            'Provincial Diagnostic Imaging Repository',
            'Seven acute-care hospitals',
            'More than 2,100 beds',
            'Intelerad, Agfa and Philips platforms',
            'Clinical and enterprise technology integration'
        ],
        scopeElements: [
            'Reporting on risks and decisions',
            'Funding approvals',
            'Specialist recruitment',
            'Radiology roadmap and health-region Board approval',
            'Oversight of mission-critical system stability and readiness'
        ],
        galleryLayout: 'logos',
        galleryImages: [
            '/radiology/intelerad-logo.png',
            '/radiology/960px-Agfa_logo.svg.webp',
            '/radiology/philips-logo.png'
        ],
        galleryImageAlts: ['Intelerad', 'Agfa', 'Philips']
    },
    {
        id: 'csrc',
        methodologyStages: ['vision', 'roadmap'],
        title: 'Clinical Support and Research Centre',
        categories: ['infrastructure', 'advisory'],
        client: 'Providence Health Care',
        city: 'Vancouver',
        country: 'Canada',
        short_description: 'Strategic planning and project leadership for a new hub connecting research, clinical services and innovation on the Jim Pattison Medical Campus.',
        long_description: [
            'Providence Health Care is developing the Clinical Support and Research Centre (CSRC), a state-of-the-art research, technology and medical complex beside the new St. Paul’s Hospital on the Jim Pattison Medical Campus in Vancouver. The 12-storey facility will span 34,400 square metres (370,000 square feet) and connect directly to the hospital by skybridge.',
            'At its heart will be an Innovation Centre, with a floor dedicated to collaboration, invention and dynamic events. The CSRC will bring together specialty medical services, physician workspace and exam rooms; extensive research facilities, including wet labs, dry labs and biobanks; corporate services; and a 49-space childcare centre.',
            'The centre will connect patients, physicians, researchers and academic partners to develop sustainable solutions to global health and well-being challenges. Infrastructure for emerging technologies, including 3D bioprinting, research data and analytics, will support medical discovery and attract leading care providers, scientists and industry partners to B.C.’s life sciences community.',
            'J in Motion provided strategic planning and project leadership, leading the development of the Development Plan, Concept Plan and Business Plan. This work established the strategic vision, project scope, functional requirements and business rationale to advance the initiative.',
            'We translated Providence’s clinical, research and innovation objectives into an integrated facility concept, aligned stakeholder needs with organizational priorities, and developed the planning and business framework to support project approval and implementation. This foundation supports closer integration of research, innovation and patient care.'
        ],
        // Replace with a CSRC project image when available.
        image: '/CSRC/CSRC-wide.jpeg',
        galleryImages: ['/CSRC/CSRC-day.jpg', '/CSRC/CSRC.jpg'],
        features: [
            '12-storey research, technology and medical complex',
            '34,400 m² / 370,000 sq. ft.',
            'Direct skybridge to St. Paul’s Hospital',
            'Innovation Centre and collaboration space',
            'Specialty medical services and physician workspace',
            'Wet labs, dry labs and biobanks',
            'Corporate services space',
            '49-space childcare centre'
        ],
        scopeElements: [
            'Vision',
            'Scope',
            'Funding strategies',
            'City engagement'
        ]
    },
    {
        id: 'electronic-medical-record',
        methodologyStages: ['vision', 'roadmap', 'implement', 'realize', 'celebrate'],
        title: 'Electronic Medical Record',
        categories: ['digital'],
        year: '2011',
        client: 'Fraser Health Authority',
        country: 'Canada',
        short_description: 'Digital project and change leadership for the transition from paper charts to an integrated electronic medical record at the Jim Pattison Outpatient Care and Surgery Centre.',
        long_description: [
            "The Jim Pattison Outpatient Care and Surgery Centre was the first facility of its kind in Fraser Health and opened in summer 2011. The centre brought together a comprehensive range of scheduled outpatient services, including day surgery, diagnostic services and specialized health clinics.",
            "As part of the facility opening, clinical programs transitioned from paper medical charts to a fully electronic medical record integrated with the hospital Admission, Discharge and Transfer system. This significant clinical and operational change required thoughtful leadership and collaboration across technology, physician workflows, patient care processes, new facility design and organizational readiness.",
            "J in Motion provided digital project and change leadership from early planning through implementation, supporting clinical teams as they prepared for a fully electronic medical record at their new clinic and a new way of delivering care.",
            "**Project and change leadership included:**\n- In collaboration with physician, facility and technology leadership, developed the end-to-end approach for technology implementation, including stakeholder engagement, requirements gathering, business case development, planning, testing, training, piloting and go-live.\n- Led complex project delivery and managed an integrated schedule connecting technology, clinical operations, facility readiness, training and implementation activities.\n- Designed and led patient and provider journey mapping to identify workflow challenges, dependencies and opportunities in collaboration with clinical leaders and key stakeholders.\n- Directed the transition from paper medical charts to a fully electronic medical record integrated with the hospital Admission, Discharge and Transfer system.\n- Applied structured project and change management methods to assess operational impacts, evaluate readiness, identify key stakeholders and support adoption across clinical programs.\n- Partnered with leadership to build visible sponsorship, strengthen staff engagement and prepare teams for new technology, workflows and models of care."
        ],
        image: '/emr/emr.jpg',
        // galleryImages: [
        //     '/emr/emr-2.jpg',
        //     '/emr/emr-3.svg'
        // ],
        features: [],
        scopeElements: [
            'Electronic Medical Record',
            'Complex Integrations',
            'Patient Journey Mapping'
        ]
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
        "title": "Your vision, in motion",
        "subtitle": "Driving ambitious priorities forward through practical roadmaps, disciplined execution, and measurable outcomes.",
        "btnPrimary": "Our Work",
        "btnSecondary": "About Us",
        "bgImage": "/NSPH-rendering.jpg",
        "bgAlt": "Hero Background"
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
        "heading": "Driving Momentum Across Complex Projects",
        "paragraphs": [
            "J in Motion is an infrastructure and technology advisory firm with a proven track record contributing to major public-sector programs representing more than $40 billion in capital infrastructure and enterprise technology portfolios across Canada.",
            "For over 20 years, we have partnered with health authorities, municipalities, and provincial governments to navigate complex infrastructure, enterprise technology, and organizational transformation initiatives. We bring strategic clarity, practical roadmaps, and disciplined execution to ambitious programs—turning complex challenges into tangible progress and measurable outcomes."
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
        "heading": "From vision to realization.",
        "steps": [
            {
                "number": "01",
                "id": "vision",
                "title": "Vision",
                "description": "Establish direction and define ambition.",
                "icon": "target",
                "items": [
                    "Research and site visits",
                    "Industry best practices",
                    "Executive and industry insights",
                    "Strategic direction and executive briefing"
                ]
            },
            {
                "number": "02",
                "id": "roadmap",
                "title": "Roadmap",
                "description": "Translate ambition into a clear path forward.",
                "icon": "trending-up",
                "items": [
                    "Strategic priorities and sequencing",
                    "Timelines and milestones",
                    "Critical path and dependencies",
                    "Key decisions and approvals"
                ]
            },
            {
                "number": "03",
                "id": "implement",
                "title": "Mobilize",
                "description": "Establish the foundations for successful delivery.",
                "icon": "grid",
                "items": [
                    "Project planning",
                    "Governance and resourcing",
                    "Budget and risk management",
                    "Performance and reporting frameworks"
                ]
            },
            {
                "number": "04",
                "id": "realize",
                "title": "Deliver",
                "description": "Drive execution with focus and discipline.",
                "icon": "arrow-right",
                "items": [
                    "Project and program leadership",
                    "Issue and risk resolution",
                    "Strategic decision support",
                    "Execution and performance oversight"
                ]
            },
            {
                "number": "05",
                "id": "celebrate",
                "title": "Celebrate",
                "description": "Demonstrate impact and recognize achievement.",
                "icon": "star",
                "items": [
                    "Project closeout and transition",
                    "Outcome measurement and benefits realization",
                    "Lessons learned and continuous improvement",
                    "Team recognition and celebration"
                ]
            }
        ]
    },
    portfolio: {
        heading: 'Selected Projects',
        viewMoreText: 'View more projects',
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
        "heading": "Building Momentum. Delivering Results.",
        "paragraphs": [
            "J in Motion is a collective of senior consultants specializing in complex capital infrastructure and enterprise technology initiatives from the owner’s perspective.",
            "We partner with health authorities, governments and public-sector organizations to move ambitious projects from initial vision to operational reality—from shaping strategy and developing business cases to leading procurement, overseeing delivery, and preparing people, technology and facilities for opening day.",
            "Our consultants have held senior leadership roles within owner organizations on some of Western Canada’s largest healthcare infrastructure projects, including the New St. Paul’s Hospital, BC Children’s and Women’s Hospital, BC Cancer facilities, Stanton Territorial Hospital and Dawson Creek & District Hospital.",
            "Together, we bring firsthand experience and complementary expertise across the full project lifecycle:"
        ],
        "lifecycle": [
            {
                "title": "Strategic visioning and master planning"
            },
            {
                "title": "Concept planning and business case development"
            },
            {
                "title": "Project governance and delivery strategy"
            },
            {
                "title": "Procurement and commercial management"
            },
            {
                "title": "Design and construction oversight"
            },
            {
                "title": "Enterprise technology and digital integration"
            },
            {
                "title": "Organizational change and transformation"
            },
            {
                "title": "Operational readiness, activation and transition"
            }
        ],
        "closing": "We understand the complexities, responsibilities and decisions that owners face because we have been on their side of the table."
    },
    stats: [
        {
            "value": "60+",
            "label": "Years of Collective Senior Leadership Experience"
        },
        {
            "value": "50+",
            "label": "Concurrent Projects Led Within a Single Integrated Portfolio"
        },
        {
            "value": "$40B+",
            "label": "Combined Value of Major Programs Supported"
        },
        {
            "value": "$450M",
            "label": "Technology Portfolio Led"
        }
    ],
    guidingPrinciples: {
        "heading": "Core Values",
        "principles": [
            {
                "title": "Lead with Honesty.",
                "description": "We give owners the full picture—the good news and the difficult news—as soon as we know it. Candid advice, sound judgment and transparent reporting are how we build trust and keep projects moving in the right direction."
            },
            {
                "title": "Drive It Together.",
                "description": "We bring energy, focus and persistence to complex work, working alongside our clients, partners and project teams. Meaningful progress comes from shared purpose, collective accountability and breaking down silos."
            },
            {
                "title": "Be Kind. Celebrate Often.",
                "description": "We treat people with respect and kindness, especially when the pressure is on. Major projects take years. We recognize the contributions, achievements and milestones along the way, from the first idea to opening day and beyond."
            }
        ],
        "closing": "The result is owners who can make decisions with confidence, teams united by a shared purpose, and projects that deliver on their original vision—with people proud of what they accomplished together."
    },
    team: {
        heading: 'Meet the Team',
        subtitle: 'The people behind J in Motion',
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
                    "Jeannie Gandham is an executive project and program leader with more than 20 years of experience advancing complex healthcare infrastructure, digital and enterprise transformation, and organizational change initiatives.",
                    "With an ability to bring structure and direction to complex environments, Jeannie translates ambitious strategies into actionable roadmaps. She works alongside executive teams to navigate competing priorities, mobilize resources and maintain momentum from early strategic planning and business case development through delivery, activation, go-live and stabilization.",
                    "Her inclusive, direct and outcomes-focused leadership style fosters shared accountability, strengthens organizational capability and builds the confidence teams need to deliver lasting results."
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
                    "Gina Pisoni is an executive technology and capital project leader with more than 15 years of experience delivering major healthcare redevelopments and digital modernization programs.",
                    "Gina specializes in bringing together the technology, infrastructure and operational components of complex capital investments. Working closely with health authority executives, clinicians and multidisciplinary delivery teams, she connects business case commitments with the practical requirements of design, construction, implementation and operational readiness.",
                    "She excels at building high-performing teams, creating effective delivery structures and coordinating complex, interdependent workstreams. Her focus is on ensuring that technology and facilities come together as intended, ready to support the people who deliver and receive care."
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
                    "Eleanor Lee is an infrastructure development and healthcare executive with more than 20 years of experience shaping and advancing major public-sector capital investments, including some of British Columbia’s most significant infrastructure programs.",
                    "Her experience encompasses strategic infrastructure planning, investment strategy, concept and business case development, financing, procurement and project delivery. She brings a comprehensive understanding of Canada's major procurement and delivery models, including Design-Build, Design-Build-Finance, Alliance, Construction Management and Public-Private Partnerships.",
                    "As a former healthcare executive, Eleanor brings an owner’s perspective to strategic advisory, board governance and government relations. She helps organizations navigate complex investment decisions, reconcile competing priorities and establish the strategic, financial and governance foundations necessary to move ambitious infrastructure initiatives from concept to completion."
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
        title: 'Projects',
        subtitle: 'Two Decades of Proven Delivery',
        bgImage: '/new-photos/interior.jpg',
        bgAlt: 'Projects Hero'
    },
    projects
};

export const getProjectData = (id) => projectDatabase.get(id);

export const servicesPage = {
    "hero": {
        "title": "Our Services",
        "subtitle": "We work alongside owners as an extension of their teams, bringing strategic insight, practical expertise and hands-on leadership to complex infrastructure, enterprise technology and organizational transformation initiatives.",
        "bgImage": "/new-photos/teck-wide.avif",
        "bgAlt": "Services Background"
    },
    "intro": {
        "heading": "What We Do",
        "description": "We turn complex strategic visions into high-performing physical and digital reality, bringing over two decades of capital delivery leadership to every stage of your project."
    },
    "categories": [
        {
            "id": "infrastructure",
            "title": "Capital Infrastructure",
            "icon": "building",
            "description": "We provide owner-side leadership and strategic advisory services across the full capital project lifecycle—from initial vision and investment decisions through planning, procurement, design, construction and operational readiness.\n\nWe bring together people, processes and decisions to navigate complexity, maintain momentum and deliver infrastructure that meets the owner's strategic, financial and operational objectives.",
            "servicesIncludeLabel": "Our infrastructure services include:",
            "items": [
                "Strategic visioning and master planning",
                "Project definition, concept planning and business case development",
                "Governance, delivery strategy and integrated project planning",
                "Procurement, commercial and contract management",
                "Design management and construction oversight",
                "Project controls, risk and performance management",
                "Clinical and operational planning",
                "Operational readiness, activation and transition",
                "Opening, stabilization and project closeout"
            ]
        },
        {
            "id": "digital",
            "title": "Digital & Enterprise Technology",
            "icon": "cpu",
            "description": "We lead complex enterprise technology and digital modernization programs on behalf of owners, aligning technology investments with organizational priorities, infrastructure and operational needs.\n\nFrom strategy and planning through implementation and go-live, we bring together systems, equipment, workflows and people to ensure technology enables effective operations.",
            "servicesIncludeLabel": "Our digital services include:",
            "items": [
                "Digital strategy and technology investment planning",
                "Enterprise technology portfolio and program leadership",
                "Smart hospital and intelligent building planning",
                "Technology requirements and procurement",
                "Systems integration and implementation oversight",
                "Testing, training and operational readiness",
                "Go-live, command centre and stabilization",
                "Transition and handover to operations"
            ]
        },
        {
            "id": "advisory",
            "title": "Advisory",
            "icon": "compass",
            "description": "We help leaders navigate complexity, make informed decisions and move ambitious initiatives forward. Drawing on firsthand senior leadership experience, we bring fresh perspectives, independent judgment and practical solutions to organizational and project challenges.\n\nWhether establishing a new direction, transforming an organization or recovering a project that has lost momentum, we bridge the gap between strategy and execution.",
            "servicesIncludeLabel": "Our advisory services include:",
            "items": [
                "Executive and strategic advisory",
                "Strategic visioning and organizational planning",
                "Research, benchmarking and best-practice review",
                "Options analysis and decision support",
                "Governance and delivery models",
                "Program roadmaps and mobilization",
                "Project assessment, recovery and issue resolution",
                "Stakeholder engagement and alignment",
                "Organizational transformation and change leadership",
                "Benefits realization and outcome measurement"
            ]
        }
    ]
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
