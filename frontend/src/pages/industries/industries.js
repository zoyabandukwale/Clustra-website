/* ==========================================
   CLUSTRA — INDUSTRY DATA
   ========================================== */

const industries = [

    {
        id: 'manufacturing',
        name: 'Manufacturing & Industrial',
        image: 'manufacturing.jpg',

        description:
            'Workforce safety across factories, production lines and industrial facilities.',

        overview:
            'Manufacturing facilities involve employees working across machinery areas, assembly lines, storage zones and maintenance departments.',

        challenges: [
            [
                'Complex production environments',
                'Employees move between different operational areas throughout their shifts.'
            ],
            [
                'Machinery and maintenance risks',
                'Personnel may work around heavy equipment or in isolated maintenance areas.'
            ],
            [
                'Workforce coordination',
                'Large facilities can make employee location awareness challenging.'
            ]
        ],

        applications: [
            [
                'Production floors',
                'Support employee location awareness across different assembly and production areas.'
            ],
            [
                'Maintenance operations',
                'Help maintain awareness of personnel working in isolated operational areas.'
            ],
            [
                'Shift coordination',
                'Support workforce coordination across departments and working zones.'
            ]
        ]
    },

    {
        id: 'healthcare',
        name: 'Healthcare',
        image: 'healthcare.jpg',

        description:
            'Staff safety and coordination across hospitals and healthcare facilities.',

        overview:
            'Healthcare facilities operate across multiple departments, buildings and working shifts, requiring effective staff coordination.',

        challenges: [
            [
                'Multiple departments',
                'Healthcare staff frequently move between wards and operational areas.'
            ],
            [
                'Large medical facilities',
                'Multiple buildings and floors can make staff location awareness difficult.'
            ],
            [
                'Continuous operations',
                'Round-the-clock working environments require effective coordination.'
            ]
        ],

        applications: [
            [
                'Hospital departments',
                'Support staff location awareness across different hospital departments.'
            ],
            [
                'Night shifts',
                'Help maintain awareness of employees working during overnight shifts.'
            ],
            [
                'Facility operations',
                'Support coordination of operational and maintenance personnel.'
            ]
        ]
    },

    {
        id: 'construction',
        name: 'Construction & Infrastructure',
        image: 'construction.jpg',

        description:
            'Employee safety across construction sites and infrastructure projects.',

        overview:
            'Construction environments involve changing work areas, multiple teams and employees operating across different sections of a project.',

        challenges: [
            [
                'Changing work zones',
                'Construction activities frequently shift between different site areas.'
            ],
            [
                'Multiple working teams',
                'Different contractors and employees may operate simultaneously.'
            ],
            [
                'Isolated working areas',
                'Some personnel may work away from central operational areas.'
            ]
        ],

        applications: [
            [
                'Site coordination',
                'Support workforce awareness across different construction zones.'
            ],
            [
                'Project operations',
                'Help coordinate employees working across different project sections.'
            ],
            [
                'Safety planning',
                'Use workforce location information to support site safety planning.'
            ]
        ]
    },

    {
        id: 'logistics',
        name: 'Warehousing & Logistics',
        image: 'logistics.jpg',

        description:
            'Employee location awareness across warehouses and distribution centres.',

        overview:
            'Logistics facilities involve continuous employee movement between storage aisles, loading areas and distribution zones.',

        challenges: [
            [
                'Large storage facilities',
                'Extensive warehouse layouts can make employee location awareness challenging.'
            ],
            [
                'Vehicle movement',
                'Employees frequently work near loading equipment and moving vehicles.'
            ],
            [
                'Continuous workforce movement',
                'Personnel move between receiving, storage and dispatch areas.'
            ]
        ],

        applications: [
            [
                'Storage operations',
                'Support employee awareness across warehouse storage zones.'
            ],
            [
                'Loading areas',
                'Help maintain workforce visibility around loading and dispatch areas.'
            ],
            [
                'Distribution operations',
                'Support coordination across different operational teams.'
            ]
        ]
    },

    {
        id: 'corporate',
        name: 'Corporate & Commercial',
        image: 'corporate.jpg',

        description:
            'Workplace safety across offices, business parks and commercial buildings.',

        overview:
            'Large corporate environments include employees working across multiple floors, departments and commercial premises.',

        challenges: [
            [
                'Multi-floor workplaces',
                'Employees operate across different floors and office spaces.'
            ],
            [
                'Facility management',
                'Operational teams may work across multiple building areas.'
            ],
            [
                'Emergency preparedness',
                'Large workplaces require effective employee safety planning.'
            ]
        ],

        applications: [
            [
                'Office premises',
                'Support workforce location awareness across commercial buildings.'
            ],
            [
                'Facility operations',
                'Help coordinate facility and maintenance personnel.'
            ],
            [
                'Workplace preparedness',
                'Support employee location awareness as part of workplace safety planning.'
            ]
        ]
    },

    {
        id: 'education',
        name: 'Education & Campuses',
        image: 'education.jpg',

        description:
            'Staff safety and coordination across educational institutions and campuses.',

        overview:
            'Educational institutions often include multiple academic buildings, administrative departments and facility management areas.',

        challenges: [
            [
                'Large campus environments',
                'Employees work across multiple buildings and operational areas.'
            ],
            [
                'Distributed staff',
                'Administrative and maintenance personnel may work in different locations.'
            ],
            [
                'Campus operations',
                'Effective coordination is important across educational premises.'
            ]
        ],

        applications: [
            [
                'Administrative buildings',
                'Support employee location awareness across administrative departments.'
            ],
            [
                'Campus maintenance',
                'Help coordinate maintenance and operational personnel.'
            ],
            [
                'Staff safety',
                'Support workforce awareness across educational facilities.'
            ]
        ]
    }

];

















const industryContent = {

    manufacturing: {

        headline: 'Safety beyond the production line.',

        introduction:
            'Modern manufacturing facilities operate through interconnected production lines, maintenance departments, quality control stations and storage areas. Employees frequently move between these environments, making traditional supervision alone insufficient for maintaining workforce awareness. Location-based workforce management could provide an additional layer of information for industrial safety planning.',

        challenges: [
            [
                'Machinery-intensive environments',
                'Production personnel work around automated equipment, moving machinery and material-handling systems where strict safety procedures are essential.'
            ],
            [
                'Isolated maintenance activities',
                'Technicians may perform inspections and repairs in equipment rooms or restricted operational areas away from their teams.'
            ],
            [
                'Complex shift transitions',
                'Overlapping shifts, temporary assignments and departmental transfers can make workforce accountability difficult.'
            ]
        ],

        applicationTitle:
            'Supporting safety throughout the manufacturing process.',

        applications: [
            [
                'Production zone awareness',
                'Location information could help supervisors understand employee distribution across assembly, machining and processing areas.'
            ],
            [
                'Maintenance workforce coordination',
                'When technicians are assigned to isolated equipment areas, location awareness could provide useful context for supervisory teams.'
            ],
            [
                'Emergency response support',
                'During an industrial incident, available workforce location information could assist safety personnel in identifying areas requiring attention.'
            ],
            [
                'Departmental movement',
                'Understanding employee movement between operational departments could support the coordination of production and maintenance activities.'
            ]
        ],

        benefits: [
            [
                'Operational continuity',
                'Better-informed coordination during unexpected disruptions could support the safe continuation of production activities.'
            ],
            [
                'Workforce accountability',
                'Provide supervisors with additional context when managing personnel across multiple operational zones.'
            ],
            [
                'Stronger safety procedures',
                'Complement existing industrial safety protocols with relevant workforce information.'
            ],
            [
                'Management confidence',
                'Support planning decisions with a clearer understanding of workforce distribution.'
            ]
        ],

        environments: [
            'Automotive manufacturing',
            'Textile and garment factories',
            'Food processing plants',
            'Electronics assembly facilities',
            'Metal fabrication units',
            'Pharmaceutical manufacturing'
        ]

    },

    healthcare: {

        headline: 'Protecting the workforce behind patient care.',

        introduction:
            'Hospitals and medical institutions depend on a diverse workforce that includes clinical professionals, laboratory technicians, administrative employees and facility personnel. Unlike conventional workplaces, healthcare environments operate continuously and contain specialised departments with different access and safety requirements. Workforce location awareness could support staff coordination without interfering with clinical responsibilities.',

        challenges: [
            [
                'Complex departmental layouts',
                'Medical facilities often contain interconnected wards, laboratories, diagnostic departments and service corridors spread across several floors.'
            ],
            [
                'Unpredictable working schedules',
                'Emergency duties, extended shifts and overnight operations create changing patterns of staff availability.'
            ],
            [
                'Specialised working environments',
                'Laboratory technicians and facility personnel may work in areas requiring additional occupational safety precautions.'
            ]
        ],

        applicationTitle:
            'Supporting the people who keep healthcare running.',

        applications: [
            [
                'Interdepartmental coordination',
                'Staff location information could provide operational teams with context when coordinating activities across hospital departments.'
            ],
            [
                'After-hours staff awareness',
                'Supervisors could use workforce location information to support personnel assigned to overnight or isolated working areas.'
            ],
            [
                'Biomedical and facility maintenance',
                'Support coordination of technical employees responsible for maintaining medical equipment and essential building infrastructure.'
            ],
            [
                'Hospital emergency preparedness',
                'Workforce information could complement established emergency procedures during building-related incidents.'
            ]
        ],

        benefits: [
            [
                'Staff-centred operations',
                'Extend workplace safety planning beyond clinical activities to include administrative and support personnel.'
            ],
            [
                'Efficient resource coordination',
                'Support operational teams when organising staff across geographically separated departments.'
            ],
            [
                'Reduced coordination uncertainty',
                'Provide additional location context when personnel are assigned outside their usual departments.'
            ],
            [
                'Responsible facility management',
                'Support a structured approach to workforce safety while respecting employee privacy and clinical priorities.'
            ]
        ],

        environments: [
            'Multi-speciality hospitals',
            'Diagnostic and imaging centres',
            'Medical research laboratories',
            'Rehabilitation facilities',
            'Speciality clinics',
            'Medical college hospitals'
        ]

    },

    construction: {

        headline: 'Building safety into every stage of a project.',

        introduction:
            'Construction projects are temporary and continuously evolving workplaces. As excavation, structural development and finishing activities progress, the arrangement of work zones and employee responsibilities changes. With contractors, engineers and site workers operating simultaneously, workforce awareness could help site management adapt its safety planning to changing project conditions.',

        challenges: [
            [
                'Evolving site layouts',
                'Access routes, working platforms and operational boundaries change throughout different construction phases.'
            ],
            [
                'Multiple contractor teams',
                'Independent contractors and specialist teams may follow different schedules while sharing the same project site.'
            ],
            [
                'Separated working locations',
                'Employees may operate on different floors, remote project sections or areas with limited direct supervision.'
            ]
        ],

        applicationTitle:
            'Workforce awareness across changing project environments.',

        applications: [
            [
                'Construction phase coordination',
                'Employee location information could support supervisors as teams transition between excavation, structural and finishing activities.'
            ],
            [
                'Contractor workforce visibility',
                'Understand the distribution of participating teams across designated project areas.'
            ],
            [
                'Remote work assignments',
                'Support supervisory awareness of personnel assigned to less frequently occupied sections of a construction site.'
            ],
            [
                'Site incident coordination',
                'Available workforce information could assist designated safety personnel during established emergency response procedures.'
            ]
        ],

        benefits: [
            [
                'Adaptable safety planning',
                'Support safety arrangements that evolve alongside changing construction conditions.'
            ],
            [
                'Contractor accountability',
                'Provide additional workforce context when coordinating multiple independent teams.'
            ],
            [
                'Project coordination',
                'Help site management organise activities across geographically separated work areas.'
            ],
            [
                'Responsible project execution',
                'Complement existing occupational safety practices throughout the construction lifecycle.'
            ]
        ],

        environments: [
            'Commercial construction',
            'Residential developments',
            'Industrial infrastructure',
            'Road and highway projects',
            'Large engineering projects',
            'Building renovation sites'
        ]

    },

    logistics: {

        headline: 'People-first safety in high-movement facilities.',

        introduction:
            'Warehousing and logistics operations depend on the coordinated movement of inventory, employees, vehicles and material-handling equipment. Receiving, picking, packing and dispatch activities often occur simultaneously within extensive facilities. Workforce location awareness could help organisations consider employee distribution alongside their operational requirements.',

        challenges: [
            [
                'Shared pedestrian and vehicle areas',
                'Warehouse employees frequently operate near forklifts, loading vehicles and material-handling equipment.'
            ],
            [
                'High-density storage layouts',
                'Long storage aisles, shelving systems and separate inventory zones can limit direct visibility of personnel.'
            ],
            [
                'Demand-driven workforce movement',
                'Seasonal demand and dispatch schedules can result in changing employee assignments and operational workloads.'
            ]
        ],

        applicationTitle:
            'Connecting workforce information with warehouse operations.',

        applications: [
            [
                'Receiving and dispatch coordination',
                'Location awareness could provide additional context about employees assigned to inbound and outbound operational areas.'
            ],
            [
                'Picking and packing operations',
                'Understand workforce distribution across storage aisles, sorting stations and packaging departments.'
            ],
            [
                'Specialised storage environments',
                'Support awareness of personnel assigned to cold storage or less frequently occupied inventory areas.'
            ],
            [
                'Operational safety reviews',
                'Workforce distribution information could help management review existing safety arrangements around busy operational zones.'
            ]
        ],

        benefits: [
            [
                'Better workload coordination',
                'Support decisions about workforce allocation during changing operational demand.'
            ],
            [
                'Safer operational planning',
                'Consider employee distribution when reviewing pedestrian and material-handling arrangements.'
            ],
            [
                'Distribution continuity',
                'Support coordination between operational departments during unexpected disruptions.'
            ],
            [
                'Improved supervisory awareness',
                'Give warehouse managers additional context across extensive storage and distribution facilities.'
            ]
        ],

        environments: [
            'E-commerce fulfilment centres',
            'Regional distribution centres',
            'Cold chain warehouses',
            'Industrial storage facilities',
            'Freight handling terminals',
            'Third-party logistics centres'
        ]

    },

    corporate: {

        headline: 'A safer workplace is a stronger workplace.',

        introduction:
            'Corporate workplaces increasingly operate across multi-storey buildings, business parks and shared commercial campuses. Alongside office employees, security, housekeeping and technical teams support everyday building operations. Workforce location awareness could complement facility management strategies while helping organisations balance employee safety, privacy and operational requirements.',

        challenges: [
            [
                'Distributed office occupancy',
                'Flexible working arrangements and shared workspaces can create changing patterns of employee presence.'
            ],
            [
                'After-hours operations',
                'Security personnel, technical teams and employees working extended hours may occupy less populated building areas.'
            ],
            [
                'Complex building infrastructure',
                'Commercial premises often contain service rooms, parking levels and restricted maintenance areas.'
            ]
        ],

        applicationTitle:
            'Extending workplace safety beyond the office desk.',

        applications: [
            [
                'Multi-building workforce awareness',
                'Support location awareness across office towers, shared facilities and connected business campuses.'
            ],
            [
                'Facility service coordination',
                'Provide additional location context when organising maintenance, housekeeping and security activities.'
            ],
            [
                'Extended-hours employee support',
                'Help designated supervisors maintain awareness of authorised personnel working outside standard office hours.'
            ],
            [
                'Building emergency planning',
                'Workforce information could complement existing evacuation and employee accountability procedures.'
            ]
        ],

        benefits: [
            [
                'Employee confidence',
                'Support a workplace culture where employee well-being is considered alongside business performance.'
            ],
            [
                'Structured facility operations',
                'Provide useful workforce context for building management and administrative teams.'
            ],
            [
                'Flexible workplace management',
                'Support safety planning across changing occupancy patterns and working arrangements.'
            ],
            [
                'Responsible workforce governance',
                'Encourage appropriate access controls and privacy-conscious use of employee location information.'
            ]
        ],

        environments: [
            'Corporate headquarters',
            'Information technology parks',
            'Commercial office towers',
            'Shared business campuses',
            'Research and development centres',
            'Co-working facilities'
        ]

    },

    education: {

        headline: 'Supporting the people who keep campuses connected.',

        introduction:
            'Educational institutions function as distributed working environments containing academic departments, administrative offices, research laboratories and residential facilities. Teaching staff, technical employees and operational teams contribute to daily campus activities across multiple locations. Workforce location awareness could support institutional safety planning with a specific focus on authorised employees and support personnel.',

        challenges: [
            [
                'Geographically distributed campuses',
                'Academic buildings, libraries, laboratories and administrative departments may be located far apart.'
            ],
            [
                'Specialised research activities',
                'Laboratory technicians and research personnel may work independently in controlled or specialised environments.'
            ],
            [
                'Varied institutional schedules',
                'Academic sessions, examinations, research activities and maintenance operations follow different working schedules.'
            ]
        ],

        applicationTitle:
            'Connecting the workforce across academic environments.',

        applications: [
            [
                'Academic and administrative coordination',
                'Location awareness could support coordination of authorised employees working across separate institutional buildings.'
            ],
            [
                'Research personnel awareness',
                'Provide additional context for designated supervisors responsible for employees working in specialised laboratory areas.'
            ],
            [
                'Campus facility operations',
                'Support the organisation of maintenance, security and technical teams responsible for campus infrastructure.'
            ],
            [
                'Institutional emergency planning',
                'Available workforce information could complement established staff safety and campus emergency procedures.'
            ]
        ],

        benefits: [
            [
                'Continuity of campus operations',
                'Support coordination of essential employees responsible for maintaining institutional facilities.'
            ],
            [
                'Research workplace preparedness',
                'Complement occupational safety planning for specialised academic and technical environments.'
            ],
            [
                'Better institutional coordination',
                'Provide administrative teams with additional workforce context across distributed premises.'
            ],
            [
                'Privacy-conscious staff management',
                'Support responsible employee location awareness without assuming student monitoring or surveillance.'
            ]
        ],

        environments: [
            'Universities',
            'Engineering institutions',
            'Scientific research campuses',
            'Technical training centres',
            'Residential educational campuses',
            'Higher education complexes'
        ]

    }

};




























/* ==========================================
   GENERATE INDUSTRY CARDS
   ========================================== */

const imagePath = '/assets/images/industries/';

const industriesGrid =
    document.getElementById('industries-grid');

const listView =
    document.getElementById('industries-list-view');

const detailView =
    document.getElementById('industry-detail-view');

function renderIndustryCards() {

    industriesGrid.innerHTML = industries.map(industry => `

        <a class="industry-card"
           href="/pages/industries/?industry=${industry.id}">

            <div class="industry-card-image">

                <img
                    src="${imagePath}${industry.image}"
                    alt="${industry.name} workplace"
                    loading="lazy"
                >

            </div>

            <div class="industry-card-content">

                <h3>${industry.name}</h3>

                <p>${industry.description}</p>

                <div class="industry-learn-more">

                    Learn More

                    <span class="industry-arrow"
                          aria-hidden="true">
                        &#8599;
                    </span>

                </div>

            </div>

        </a>

    `).join('');

}


/* ==========================================
   GENERATE INDUSTRY DETAILS
   ========================================== */

// function renderIndustryDetails(industry) {

//     listView.hidden = true;
//     detailView.hidden = false;

//     document.title = `${industry.name} | CLUSTRA`;

//     detailView.innerHTML = `

//         <section class="industry-detail-hero">

//             <div class="container">

//                 <div class="industry-breadcrumb">

//                     <a href="/">Home</a>

//                     <span>/</span>

//                     <a href="/pages/industries/">
//                         Industries
//                     </a>

//                     <span>/</span>

//                     <span>${industry.name}</span>

//                 </div>

//                 <div class="industry-detail-hero-grid">

//                     <div>

//                         <span class="section-label">
//                             INDUSTRY APPLICATIONS
//                         </span>

//                         <h1>${industry.name}</h1>

//                         <p>${industry.description}</p>

//                         <a href="/pages/industries/"
//                            class="industry-back">

//                             &larr; Back to Industries

//                         </a>

//                     </div>

//                     <div class="industry-detail-image">

//                         <img
//                             src="${imagePath}${industry.image}"
//                             alt="${industry.name} workplace"
//                             fetchpriority="high"
//                         >

//                     </div>

//                 </div>

//             </div>

//         </section>


//         <section class="industry-challenges">

//             <div class="container">

//                 <div class="industry-challenges-grid">

//                     <div>

//                         <span class="section-label">
//                             UNDERSTANDING THE INDUSTRY
//                         </span>

//                         <h2>
//                             Workplace challenges.
//                         </h2>

//                         <p>${industry.overview}</p>

//                     </div>

//                     <div>

//                         ${industry.challenges.map((item, index) => `

//                             <article class="industry-challenge-item">

//                                 <span class="challenge-number"
//                                       aria-hidden="true">
//                                     ${String(index + 1).padStart(2, '0')}
//                                 </span>

//                                 <div>

//                                     <h3>${item[0]}</h3>

//                                     <p>${item[1]}</p>

//                                 </div>

//                             </article>

//                         `).join('')}

//                     </div>

//                 </div>

//             </div>

//         </section>


//         <section class="industry-applications">

//             <div class="container">

//                 <div class="industry-applications-heading">

//                     <span class="section-label">
//                         PRACTICAL APPLICATIONS
//                     </span>

//                     <h2>
//                         Where CLUSTRA could make a difference.
//                     </h2>

//                 </div>

//                 <div class="industry-application-list">

//                     ${industry.applications.map(item => `

//                         <article class="industry-application-item">

//                             <h3>${item[0]}</h3>

//                             <p>${item[1]}</p>

//                         </article>

//                     `).join('')}

//                 </div>

//             </div>

//         </section>

//     `;

// }

function renderIndustryDetails(industry) {

    const content = industryContent[industry.id];

    listView.hidden = true;
    detailView.hidden = false;

    document.title = `${industry.name} | CLUSTRA`;

    detailView.innerHTML = `

        <!-- INDUSTRY HERO -->

        <section class="industry-detail-hero">

            <div class="container">

                <div class="industry-breadcrumb">

                    <a href="/">Home</a>
                    <span>/</span>

                    <a href="/pages/industries/">Industries</a>
                    <span>/</span>

                    <span>${industry.name}</span>

                </div>

                <div class="industry-detail-hero-grid">

                    <div>

                        <span class="section-label">
                            INDUSTRY APPLICATIONS
                        </span>

                        <h1>${industry.name}</h1>

                        <p>${industry.description}</p>

                    </div>

                    <div class="industry-detail-image">

                        <img
                            src="${imagePath}${industry.image}"
                            alt="${industry.name} workplace"
                            fetchpriority="high"
                        >

                    </div>

                </div>

            </div>

        </section>


        <!-- INDUSTRY CHALLENGES -->

        <section class="rich-industry-overview">

            <div class="container">

                <div class="rich-overview-grid">

                    <div class="rich-overview-content">

                        <span class="rich-section-label">
                            UNDERSTANDING THE INDUSTRY
                        </span>

                        <h2>${content.headline}</h2>

                        <p>${content.introduction}</p>

                    </div>

                    <div class="rich-challenges">

                        ${content.challenges.map((item, index) => `

                            <article class="rich-challenge-item">

                                <span class="rich-challenge-number">
                                    ${String(index + 1).padStart(2, '0')}
                                </span>

                                <div>

                                    <h3>${item[0]}</h3>

                                    <p>${item[1]}</p>

                                </div>

                            </article>

                        `).join('')}

                    </div>

                </div>

            </div>

        </section>


        <!-- CLUSTRA IN ACTION -->

        <section class="rich-industry-applications">

            <div class="container">

                <div class="rich-section-heading">

                    <span class="rich-section-label">
                        CLUSTRA IN ACTION
                    </span>

                    <h2>${content.applicationTitle}</h2>

                    <p>
                        Explore potential applications of workforce
                        safety and location awareness in this industry.
                    </p>

                </div>

                <div class="rich-applications-grid">

                    <div class="rich-application-image">

                        <img
                            src="${imagePath}${industry.image}"
                            alt="${industry.name} operational environment"
                            loading="lazy"
                        >

                        <div class="rich-image-caption">
                            ${industry.name}
                        </div>

                    </div>

                    <div class="rich-application-items">

                        ${content.applications.map(item => `

                            <article class="rich-application-item">

                                <div class="rich-application-icon">

                                    <svg viewBox="0 0 24 24"
                                         fill="none"
                                         stroke="currentColor"
                                         stroke-width="1.7"
                                         aria-hidden="true">

                                        <circle cx="12" cy="12" r="9"/>

                                        <path d="m8 12 3 3 5-6"/>

                                    </svg>

                                </div>

                                <div>

                                    <h3>${item[0]}</h3>

                                    <p>${item[1]}</p>

                                </div>

                            </article>

                        `).join('')}

                    </div>

                </div>

            </div>

        </section>


        <!-- BUSINESS VALUE -->

        <section class="rich-industry-benefits">

            <div class="container">

                <div class="rich-section-heading">

                    <span class="rich-section-label">
                        BUSINESS VALUE
                    </span>

                    <h2>
                        Better awareness.
                        <span>Better decisions.</span>
                    </h2>

                    <p>
                        How workforce connectivity can support
                        your organisation's safety and operational goals.
                    </p>

                </div>

                <div class="rich-benefits-grid">

                    ${content.benefits.map((item, index) => `

                        <article class="rich-benefit-card">

                            <div class="rich-benefit-icon">

                                ${getIndustryBenefitIcon(index)}

                            </div>

                            <h3>${item[0]}</h3>

                            <p>${item[1]}</p>

                        </article>

                    `).join('')}

                </div>

            </div>

        </section>


        <!-- APPLICATION ENVIRONMENTS -->

        <section class="rich-industry-environments">

            <div class="container">

                <div class="rich-environments-wrapper">

                    <div class="rich-environments-heading">

                        <span class="rich-section-label">
                            APPLICATION ENVIRONMENTS
                        </span>

                        <h2>
                            Different facilities.
                            <span>Shared safety priorities.</span>
                        </h2>

                        <p>
                            Potential working environments where
                            CLUSTRA could be considered as part
                            of a workforce safety strategy.
                        </p>

                    </div>

                    <div class="rich-environments-grid">

                        ${content.environments.map(item => `

                            <div class="rich-environment-item">

                                <svg viewBox="0 0 24 24"
                                     fill="none"
                                     stroke="currentColor"
                                     stroke-width="1.8"
                                     aria-hidden="true">

                                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/>

                                    <circle cx="12" cy="10" r="2.5"/>

                                </svg>

                                <span>${item}</span>

                            </div>

                        `).join('')}

                    </div>

                </div>

            </div>

        </section>

    `;

}


/* BUSINESS VALUE ICONS */

function getIndustryBenefitIcon(index) {

    const icons = [

        `<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/>
         <path d="m9 12 2 2 4-4"/>`,

        `<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/>
         <circle cx="12" cy="12" r="3"/>`,

        `<circle cx="9" cy="7" r="3"/>
         <path d="M2 21v-3a7 7 0 0 1 14 0v3"/>
         <path d="M17 4a3 3 0 0 1 0 6M22 21v-3a6 6 0 0 0-4-6"/>`,

        `<rect x="4" y="3" width="16" height="19" rx="2"/>
         <path d="m8 12 2 2 5-5M8 18h8"/>`

    ];

    return `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            ${icons[index % icons.length]}

        </svg>
    `;

}

/* ==========================================
   DETECT SELECTED INDUSTRY
   ========================================== */

const params = new URLSearchParams(
    window.location.search
);

const selectedIndustry = industries.find(
    industry => industry.id === params.get('industry')
);

if (selectedIndustry) {

    renderIndustryDetails(selectedIndustry);

} else {

    renderIndustryCards();

}


/* ==========================================
   SCROLL ANIMATIONS
   ========================================== */

const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
).matches;

if ('IntersectionObserver' in window && !reducedMotion) {

    const revealElements = document.querySelectorAll(
        '.industry-card, ' +
        '.industry-challenge-item, ' +
        '.industry-application-item'
    );

    const observer = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },

        { threshold: 0.1 }

    );

    revealElements.forEach(element => {

        element.classList.add('industry-reveal');

        observer.observe(element);

    });

}


/* ==========================================
   MOBILE NAVIGATION
   ========================================== */

const menuToggle = document.querySelector('.menu-toggle');

const navigation = document.querySelector('.main-navigation');

if (menuToggle && navigation) {

    function closeMenu() {

        navigation.classList.remove('is-open');

        menuToggle.classList.remove('is-active');

        menuToggle.setAttribute('aria-expanded', 'false');

    }

    menuToggle.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('is-open');

        menuToggle.classList.toggle('is-active', isOpen);

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

    });

    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMenu);

    });

    document.addEventListener('click', event => {

        if (
            !navigation.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });

    document.addEventListener('keydown', event => {

        if (event.key === 'Escape') {

            closeMenu();

        }

    });

    window.addEventListener('resize', () => {

        if (window.innerWidth > 767) {

            closeMenu();

        }

    });

}

/* ==========================================
   RICH INDUSTRY CONTENT — SCROLL ANIMATION
   ========================================== */

const richIndustryElements = document.querySelectorAll(
    '.rich-overview-content, ' +
    '.rich-challenge-item, ' +
    '.rich-section-heading, ' +
    '.rich-application-image, ' +
    '.rich-application-item, ' +
    '.rich-benefit-card, ' +
    '.rich-environments-heading, ' +
    '.rich-environment-item'
);

if (
    'IntersectionObserver' in window &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {

    const richIndustryObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('is-visible');

                    observer.unobserve(entry.target);

                }

            });

        },
        { threshold: 0.1 }
    );

    richIndustryElements.forEach(element => {

        element.classList.add('rich-industry-reveal');

        richIndustryObserver.observe(element);

    });

}