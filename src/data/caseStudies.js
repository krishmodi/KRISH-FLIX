
export const caseStudies = {

    vaynex: {
        introduction:
            'VAYNEX is a conceptual multi-asset proprietary trading ecosystem designed to bring trading, funded account management, performance analytics, risk monitoring and financial operations into one unified platform. The vision is to create a seamless financial technology experience where traders can manage their trading journey without navigating disconnected platforms or fragmented financial information.',

        overview: {
            title: 'Simplifying modern proprietary trading.',
            description:
                'Designed around a mobile-first approach with a responsive desktop experience, VAYNEX connects Forex, Stocks, Cryptocurrency and Futures through a consistent interface. The concept also introduces a dedicated operational environment for trading firms to manage evaluations, monitor account health, oversee risk exposure and process payouts.',
        },

        challenge: {
            title: 'Making complexity easier to navigate',
            description:
                'The challenge was to organize multiple financial workflows into a connected product experience without overwhelming traders or firm operators.',

            points: [
                'Fragmented user experience across account management, performance and financial activities.',
                'Information overload caused by dense financial metrics, charts and account information.',
                'Unclear risk communication around drawdown limits, daily loss allowances and restrictions.',
                'Complicated evaluation workflows involving challenge stages, targets and trading requirements.',
                'Inconsistent multi-asset experiences across Forex, Stocks, Cryptocurrency and Futures.',
                'Operational complexity for firms managing traders, accounts, risk and payouts.',
            ],
        },

        approach: {
            title: 'One connected financial ecosystem',
            description:
                'I structured VAYNEX around three interconnected product environments, each designed for a different user context while following a shared design language and account data structure.',

            note:
                'The design direction prioritizes clear information hierarchy, understandable financial indicators, responsive layouts and consistent interaction patterns. The trader experience follows a mobile-first philosophy, while trading and firm operations accommodate desktop-oriented workflows.',
        },

        process: [
            {
                number: '01',
                title: 'Product discovery',
                description:
                    'Explored the proprietary trading ecosystem, its users, financial workflows and the relationships between traders and trading firms.',
            },
            {
                number: '02',
                title: 'UX exploration',
                description:
                    'Identified navigation challenges, information overload, risk communication issues and opportunities to simplify evaluation journeys.',
            },
            {
                number: '03',
                title: 'Product architecture',
                description:
                    'Organized the product into the Trader Application, Trading Workspace and Firm Operations Dashboard.',
            },
            {
                number: '04',
                title: 'Interface design',
                description:
                    'Developed a consistent fintech interface language with structured dashboards, financial cards, market information and performance visualizations.',
            },
            {
                number: '05',
                title: 'Responsive experience',
                description:
                    'Established a mobile-first design direction for account management alongside desktop-friendly trading and operational environments.',
            },
        ],

        decisions: [
            {
                title: 'Information hierarchy',
                description:
                    'Prioritized important account information, performance indicators and actionable financial data to make complex dashboards easier to scan.',
            },
            {
                title: 'Risk transparency',
                description:
                    'Designed risk information around clearly communicated limits, utilization and remaining allowances rather than isolated percentages.',
            },
            {
                title: 'Connected architecture',
                description:
                    'Separated trader, trading and firm operations into distinct environments while maintaining a consistent product experience.',
            },
            {
                title: 'Consistent design language',
                description:
                    'Used reusable interface patterns and shared visual principles to create consistency across different product environments.',
            },
        ],

        reflection: {
            title: 'Make complex trading operations feel simple.',
            description:
                'VAYNEX explores how a connected product ecosystem can make sophisticated financial workflows more understandable. The concept brings together trading, account management, analytics, risk visibility and operational workflows under one coherent design direction.',
        },

        galleryTitle: 'Inside the VAYNEX ecosystem',

        galleryDescription:
            'A selection of desktop trader portal screens covering account overview, market monitoring, trading programs, performance analytics and wallet management.',
    },

    'farm-admin': {
        label: 'SAAS ADMIN PLATFORM CASE STUDY',

        introduction:
            'FARM is an administrative platform for betting operations, designed around secure access and structured management workflows. The interface brings user administration, access profiles and event-related navigation into a central workspace.',

        overview: {
            title: 'One workspace. Complete operational visibility.',
            description:
                'The project explores an admin experience where operators can navigate management modules, review user information, understand account statuses and access key administrative actions through a structured dashboard.',
        },

        challenge: {
            title: 'Making complex administration easier to navigate',
            description:
                'Design an administrative interface that presents detailed operational information in a clear, organised and accessible way.',

            points: [
                'Create a clear and focused login experience.',
                'Present user information in a structured data table.',
                'Make account status and user categories easy to identify.',
                'Organise administrative modules through consistent navigation.',
                'Provide clear visual access to common user-management actions.',
            ],
        },

        approach: {
            title: 'Structure, visibility and control.',
            description:
                'The interface combines a dedicated login screen with a dashboard-led administrative experience. The dashboard uses navigation, summary cards, search, status indicators and structured tables to support information scanning and user management.',

            note:
                'This case study presents the interface shown in the available project screens. Additional workflow details, user research, usability testing and implementation outcomes can be added when supporting project material is available.',
        },

        process: [
            {
                number: '01',
                title: 'UNDERSTAND',
                description:
                    'Explore the administrative interface requirements and the information operators need to access.',
            },
            {
                number: '02',
                title: 'STRUCTURE',
                description:
                    'Organise navigation, user information, status indicators and administrative actions into a clear hierarchy.',
            },
            {
                number: '03',
                title: 'DESIGN',
                description:
                    'Develop the login experience, dashboard layout, summary cards, data table and interface components.',
            },
            {
                number: '04',
                title: 'REFINE',
                description:
                    'Improve visual consistency, spacing, readability and the presentation of important information.',
            },
        ],

        decisions: [
            {
                title: 'Clear dashboard hierarchy',
                description:
                    'Use a structured layout to separate navigation, page context, summary information and detailed records.',
            },
            {
                title: 'Scannable data tables',
                description:
                    'Organise user information into aligned columns with clear labels and consistent row spacing.',
            },
            {
                title: 'Visual status indicators',
                description:
                    'Use distinct status treatments to make account states and user categories easier to recognise.',
            },
            {
                title: 'Consistent action patterns',
                description:
                    'Keep common administrative actions visually grouped and easy to locate.',
            },
            {
                title: 'Focused authentication',
                description:
                    'Give the login screen a clear visual hierarchy, with dedicated username, password and verification areas.',
            },
        ],

        galleryTitle: 'Inside the FARM platform',

        galleryDescription:
            'A closer look at the authentication experience and user-management dashboard.',

        reflection: {
            title: 'Better structure. Clearer administration.',
            description:
                'This project explores the design of a detailed administrative interface, balancing information density with visual clarity. It brings together authentication, dashboard navigation, user records and status communication in a consistent product experience.',
        },
    },

    orbit: {
        label: 'SAAS PRODUCT DESIGN CASE STUDY',

        introduction:
            'ORBIT is a product launch management platform concept designed to bring planning, team coordination and launch visibility into one connected workspace. The experience combines a marketing website with a dashboard that helps teams understand what needs to happen before a launch.',

        overview: {
            title: 'Every launch. In sync.',
            description:
                'The concept explores how teams can coordinate product launches without relying on disconnected tools and scattered updates. ORBIT brings milestones, dependencies, readiness and collaboration into a single product experience.',
        },

        challenge: {
            title: 'Making launches easier to manage',
            description:
                'Design a digital workspace that helps teams understand launch progress, coordinate responsibilities and keep important information visible.',
            points: [
                'Bring launch planning and milestone tracking into one workspace.',
                'Make dependencies between tasks easier to understand.',
                'Present launch readiness through clear visual indicators.',
                'Support collaboration across different team functions.',
                'Explain the product clearly through a focused marketing website.',
            ],
        },

        approach: {
            title: 'Clarity at every stage of the launch.',
            description:
                'The design connects a product marketing website with a dashboard experience. The website introduces the platform, its features and pricing, while the product interface focuses on planning, dependencies, readiness and team collaboration.',
            note:
                'This case study describes the design concept and interface shown in the project. Research findings, usability testing and business outcomes can be added when supporting records are available.',
        },

        process: [
            {
                number: '01',
                title: 'DISCOVER',
                description:
                    'Explore the product launch workflow and identify the information teams need to coordinate their work.',
            },
            {
                number: '02',
                title: 'STRUCTURE',
                description:
                    'Organise the product experience into planning, dependencies, readiness and collaboration.',
            },
            {
                number: '03',
                title: 'DESIGN',
                description:
                    'Develop the marketing website, dashboard layouts, interface components and visual language.',
            },
            {
                number: '04',
                title: 'REFINE',
                description:
                    'Bring the screens together into a consistent experience with clear hierarchy and visual communication.',
            },
        ],

        decisions: [
            {
                title: 'One connected workspace',
                description:
                    'Present launch information in one central environment instead of separating important workflows across unrelated views.',
            },
            {
                title: 'Visible progress',
                description:
                    'Use timelines, progress indicators and status labels to make launch activity easier to scan.',
            },
            {
                title: 'Clear dependencies',
                description:
                    'Represent relationships between tasks so teams can understand how work connects.',
            },
            {
                title: 'Consistent visual language',
                description:
                    'Use a restrained palette, clear typography, structured spacing and reusable interface patterns.',
            },
        ],

        galleryTitle: 'Inside the ORBIT experience',

        galleryDescription:
            'Explore the marketing website, launch dashboard, planning timeline, dependency views, readiness indicators and collaboration interface.',

        reflection: {
            title: 'Better visibility creates better coordination.',
            description:
                'ORBIT was an opportunity to explore a SaaS product across both its marketing presence and core application. The project brings together website design, dashboard structure and information hierarchy to communicate a complex workflow through a clear interface.',
        },
    },

    chatnation: {
        label: 'PRODUCT DESIGN CASE STUDY',
        introduction:
            'ChatNation is a chat application concept designed from scratch. The project explored how a familiar messaging experience could be shaped through user research, thoughtful interface design and a clear visual language.',

        overview: {
            title: 'Rethinking everyday conversations.',
            description:
                'The goal was to design a messaging experience that feels simple to use, easy to understand and visually consistent. The work began with user research and continued through product thinking and interface design.'
        },

        challenge: {
            title: 'The challenge',
            description:
                'Explore the needs and expectations people have when using a messaging application, then translate those insights into a clear and intuitive product experience.',
            points: [
                'Understand how people use messaging applications.',
                'Explore user expectations and communication habits.',
                'Create a clear and consistent interface.',
                'Design a connected experience across key app screens.'
            ]
        },

        approach: {
            title: 'Start with people, not pixels.',
            description:
                'User research was part of the early design process. It helped inform the product direction and the interface decisions.',
            note:
                'The research details, specific methods and participant findings can be added when the original research records are ready.'
        },

        process: [
            {
                number: '01',
                title: 'DISCOVER',
                description:
                    'Explore the messaging experience, understand user needs and identify opportunities for improvement.'
            },
            {
                number: '02',
                title: 'DEFINE',
                description:
                    'Organise research findings and establish the product direction, priorities and experience goals.'
            },
            {
                number: '03',
                title: 'DESIGN',
                description:
                    'Develop the interface, visual system and key screens that bring the product experience together.'
            },
            {
                number: '04',
                title: 'REFINE',
                description:
                    'Review the interface, improve consistency and prepare the final design presentation.'
            }
        ],

        decisions: [
            {
                title: 'Clear conversations',
                description:
                    'Keep the messaging experience easy to scan, with a clear visual hierarchy.'
            },
            {
                title: 'Familiar interactions',
                description:
                    'Use recognisable interface patterns to make the product easier to navigate.'
            },
            {
                title: 'Consistent visual language',
                description:
                    'Build a cohesive interface through typography, spacing, colour and reusable components.'
            }
        ],

        galleryTitle: 'Inside the interface',
        galleryDescription:
            'Explore the key screens and visual details created for ChatNation.',

        reflection: {
            title: 'What this project taught me.',
            description:
                'Designing ChatNation gave me the opportunity to take a product from an initial idea through research and interface design. It reinforced the importance of understanding the experience before focusing on its visual appearance.'
        }
    },

    saas: {
        label: 'DIGITAL EXPERIENCE COLLECTION',
        introduction:
            'A collection of SaaS website redesigns and newly designed digital experiences, focused on interface design, usability and visual presentation.',

        overview: {
            title: 'Rethinking digital experiences.',
            description:
                'This collection brings together work across existing SaaS interfaces and new website designs. Each project presents a different opportunity to explore structure, visual hierarchy and digital communication.'
        },

        challenge: {
            title: 'The design focus',
            description:
                'Create digital experiences that communicate information clearly and present products through thoughtful interface design.',
            points: [
                'Explore website structure and content hierarchy.',
                'Improve the clarity of interface layouts.',
                'Create consistent visual presentation.',
                'Design responsive digital experiences.'
            ]
        },

        approach: {
            title: 'Structure meets visual clarity.',
            description:
                'The work focuses on interface structure, visual hierarchy and the presentation of digital products across website experiences.',
            note:
                'Individual product names, original screens and redesign comparisons can be added as the project materials are organised.'
        },

        process: [
            {
                number: '01',
                title: 'UNDERSTAND',
                description:
                    'Review the existing or proposed digital experience and understand its content and structure.'
            },
            {
                number: '02',
                title: 'STRUCTURE',
                description:
                    'Organise the page hierarchy and establish a clear direction for the interface.'
            },
            {
                number: '03',
                title: 'DESIGN',
                description:
                    'Develop the visual layouts and interface elements for the digital experience.'
            },
            {
                number: '04',
                title: 'PRESENT',
                description:
                    'Bring the design together into a consistent and cohesive website experience.'
            }
        ],

        decisions: [
            {
                title: 'Visual hierarchy',
                description:
                    'Give important content a clear position within the page structure.'
            },
            {
                title: 'Interface consistency',
                description:
                    'Use coherent typography, spacing and visual elements throughout the experience.'
            },
            {
                title: 'Responsive thinking',
                description:
                    'Consider how the interface adapts across different screen sizes.'
            }
        ],

        galleryTitle: 'A closer look at the interfaces',
        galleryDescription:
            'Website layouts, interface explorations and selected design screens.',

        reflection: {
            title: 'Every interface has a story.',
            description:
                'Working across SaaS and website design brings together visual communication, interface structure and the challenge of making digital information easier to navigate.'
        }
    },

    'film-studio': {
        label: 'BRAND IDENTITY PROJECT',
        introduction:
            'Shree Parijat Motion LLP is a film studio branding project centred on building a distinctive visual identity for a creative production brand.',

        overview: {
            title: 'Stories deserve an identity.',
            description:
                'The creative work includes the studio logo and main branding, promotional posters, pitch decks and production-related visual materials.'
        },

        challenge: {
            title: 'Building a recognisable identity',
            description:
                'Bring the different creative materials together under a consistent identity that reflects the studio and its storytelling focus.',
            points: [
                'Develop a distinctive studio logo.',
                'Establish a consistent visual identity.',
                'Create supporting promotional graphics.',
                'Carry the identity across presentation materials.'
            ]
        },

        approach: {
            title: 'A visual identity for storytelling.',
            description:
                'The work spans logo design, brand identity and supporting creative materials for the film studio.',
            note:
                'The final brand guidelines, logo variations and individual production assets can be added to the visual archive.'
        },

        process: [
            {
                number: '01',
                title: 'IDENTITY',
                description:
                    'Explore the brand direction and develop the core logo identity.'
            },
            {
                number: '02',
                title: 'VISUAL SYSTEM',
                description:
                    'Establish the visual language used across the studio materials.'
            },
            {
                number: '03',
                title: 'APPLICATION',
                description:
                    'Apply the identity to posters, pitch decks and supporting graphics.'
            },
            {
                number: '04',
                title: 'PRESENTATION',
                description:
                    'Bring the creative materials together into a cohesive brand presentation.'
            }
        ],

        decisions: [
            {
                title: 'Distinctive identity',
                description:
                    'Create a recognisable visual starting point for the film studio.'
            },
            {
                title: 'Consistent branding',
                description:
                    'Keep the visual identity connected across different creative materials.'
            },
            {
                title: 'Editorial presentation',
                description:
                    'Present brand and production materials with a considered visual hierarchy.'
            }
        ],

        galleryTitle: 'The brand in motion',
        galleryDescription:
            'A selection of identity, promotional and presentation work for Shree Parijat.',

        reflection: {
            title: 'One identity. Many stories.',
            description:
                'This project brings together identity design and creative production materials, showing how a brand can provide a consistent visual foundation for different forms of storytelling.'
        }
    },

    navratri: {
        label: 'EVENT BRANDING & PRESENTATION',
        introduction:
            'PARAMPARA NAVRATRI is an event branding and presentation design project centred on a cultural celebration and its sponsorship communication.',

        overview: {
            title: 'A celebration of culture.',
            description:
                'The work includes Navratri event creative direction and sponsorship pitch decks, bringing event communication and visual presentation together.'
        },

        challenge: {
            title: 'Creating a visual celebration',
            description:
                'Develop a distinctive presentation style that communicates the event identity and presents sponsorship information clearly.',
            points: [
                'Establish a recognisable event identity.',
                'Create a cohesive visual direction.',
                'Organise sponsorship information into a presentation.',
                'Maintain consistency across the deck.'
            ]
        },

        approach: {
            title: 'Tradition meets presentation.',
            description:
                'The project combines event-focused graphic design with structured sponsorship presentation materials.',
            note:
                'Individual slide designs, sponsorship categories and event artwork can be added to the archive as the final assets are collected.'
        },

        process: [
            {
                number: '01',
                title: 'CONCEPT',
                description:
                    'Establish the event identity and the visual direction for the presentation.'
            },
            {
                number: '02',
                title: 'STRUCTURE',
                description:
                    'Organise the event and sponsorship information into a clear deck structure.'
            },
            {
                number: '03',
                title: 'DESIGN',
                description:
                    'Develop the presentation layouts and supporting graphic elements.'
            },
            {
                number: '04',
                title: 'POLISH',
                description:
                    'Refine the slide layouts and maintain consistency throughout the deck.'
            }
        ],

        decisions: [
            {
                title: 'Cultural expression',
                description:
                    'Use a visual direction that reflects the spirit of a Navratri celebration.'
            },
            {
                title: 'Clear communication',
                description:
                    'Present event and sponsorship information in a structured format.'
            },
            {
                title: 'Visual consistency',
                description:
                    'Maintain a connected design language throughout the presentation.'
            }
        ],

        galleryTitle: 'The celebration in frames',
        galleryDescription:
            'Selected event identity, presentation layouts and creative materials.',

        reflection: {
            title: 'Design that brings people together.',
            description:
                'This project explores how event branding and presentation design can work together to communicate a cultural celebration and its sponsorship opportunities.'
        }
    }


}
