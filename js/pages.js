export const pages = {
    pocketchef: {
        tabImg: "/svg/tab.svg",
        title: "PocketChef -<br>Recipe & Meal Planning App",
        heroBackgroundColor: "linear-gradient(to bottom, #BFBBAF, #CE9A00)",
        backgroundColor: "#CE9A00",
        heroDesc: "I led research and designed end-to-end<br>workflows for an AI-powered meal planning experience.",
        role: "Product Designer",
        context: "Class Project: AI for HCI",
        timeline: "January – April 2026",
        logo: "/images/pocketchef-logo.webp",
        logoAlt: "PocketChef logo",
        heroLink: "https://www.figma.com/proto/LuysxxgvINMgyiW4gxUMeo/Pocket-Chef---Recipe---Meal-Planning-App?node-id=243-3138&p=f&t=5rxyoYshYqfZrGcp-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
        sections: [
            {
                heading: "Responsibilities",
                text: "I was responsible for conducting user research through survey responses, defining UX strategy, and designing the end-to-end mobile application experience."
            },
            {
                type: "video",
                src: "/videos/pocketchef-demo.mp4",
                alt: "Video of Figma presentation showing PocketChef App screens presented on iPhone 16 devices"
            },
            {
                heading: "Problem",
                text: `Users often rely on fragmented tools like search engines, social media, screenshots, and printed recipes to discover, save, and manage meals. This creates disorganized workflows, inconsistent planning habits, and friction throughout the cooking process. PocketChef explored how AI-assisted workflows could unify recipe discovery, meal planning, grocery management, and cooking into a more streamlined and personalized experience.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-storyboard.webp",
                alt: "Storyboard of a user struggling to find recipes, plan meals, and cook efficiently"
            },
            {
                heading: "User Journey",
                text: `The user journey revealed friction across every stage of the cooking workflow — from endlessly scrolling for recipes and forgetting saved meals to disorganized grocery shopping and stressful cooking experiences.<br><br>

                Common pain points included:
                <ol>
                    <li>Recipe overload and decision fatigue</li>
                    <li>Scattered recipe storage across platforms</li>
                    <li>Forgotten or duplicate grocery items</li>
                    <li>Difficulty following recipes while cooking</li>
                </ol>
                <br>
                These insights informed features like guided cooking, ingredient-based search, automatic grocery lists, and centralized recipe organization.`
            },
            {
                type: "image",
                src: "/images/pocketchef-user-journey.webp",
                alt: "Recipe and meal planning user journey"
            },
            {
                heading: "Survey Insights",
                text: `Survey results showed that meal planning and recipe management were highly inconsistent across users. Most participants relied on general-purpose tools rather than dedicated cooking platforms, while common frustrations included long preparation times, missing ingredients, and disorganized recipe storage. Users responded most positively to ingredient-based recommendations, grocery list generation, and simplified meal planning tools. While there was cautious openness to AI assistance, users consistently prioritized clarity, speed, and convenience.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-survey-insights.webp",
                alt: "PocketChef recipe & meal planning app survey insights"
            },
            {
                heading: "Market Research",
                text: `Market research revealed that existing recipe and meal planning apps often excelled in individual features but lacked a cohesive end-to-end experience. While AI capabilities were beginning to emerge, they were typically limited to basic recommendations with minimal personalization or transparency. Common pain points included fragmented workflows, overwhelming recipe libraries, and disconnected meal planning tools. These findings highlighted an opportunity to leverage AI to simplify recipe discovery, personalize meal planning, and unify grocery management within a single intuitive platform.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-market-research.webp",
                alt: "Competitive analysis and market research of recipe & meal planning apps"
            },
            {
                heading: "Design Challenges",
                text: "One of the primary challenges was balancing feature depth with usability. Because the platform combined recipe discovery, meal planning, grocery management, and AI-assisted recommendations, the experience risked becoming overly complex. The design process focused heavily on simplifying navigation, reducing cognitive load, and maintaining clarity across interconnected workflows."
            },
            {
                heading: "Wireframing & Information Architecture",
                text: "Early wireframes focused on organizing PocketChef's interconnected workflows into a structure that felt approachable rather than overwhelming. Because the product combined recipe discovery, meal planning, grocery management, and AI-assisted recommendations, I explored multiple navigation patterns, screen hierarchies, and task flows to determine how users could move efficiently between planning, shopping, and cooking activities. These low-fidelity concepts helped validate feature organization and identify opportunities to reduce friction before investing in high-fidelity design."
            },
            {
                type: "image",
                src: "/images/pocketchef-wireframes.webp",
                alt: "Initial versions of PocketChef UI screens for: logo screen, recipes, recipe details, nutrition, imports, cookbooks, AI-generated meal plans, diet plans, filter by ingredients, and grocery list"
            },
            {
                heading: "Interactive Components",
                text: "As the product evolved, I focused on creating reusable interface patterns in Figma that could scale across the experience. Interactive components such as recipe cards, dietary filters, navigation states, grocery checklist items, planner modules, and onboarding selections were designed as reusable building blocks rather than one-off screens. This approach improved consistency, accelerated iteration, and helped establish a foundation for a scalable design system that could support future product growth."
            },
            {
                type: "image",
                src: "/images/pocketchef-ui-kit.gif",
                alt: "PocketChef UI kit with reusable components including search bar, weekly meal plans, grocery list generation, nutrition information, and guided cooking step-through",
                className: "pocketchef-ui-kit"
            },
            {
                heading: `Onboarding & Discovery`,
                text: `The onboarding experience personalizes recommendations through dietary preferences, allergies, and cooking skill level to tailor recipe discovery from the start. Discovery focuses on intention-based browsing through filters like Fast, Easy, Healthy, and Stocked, helping users quickly find contextually relevant meals. Ingredient-based search and recipe imports further simplify discovery by centralizing recipes typically scattered across websites, screenshots, and social media.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-app-setup.webp",
                alt: "PocketChef setup with user preferences, discovery feed, filter by ingredients, and import screens"
            },
            {
                heading: `Recipes & Meal Planning`,
                text: `PocketChef centers around recipe saving, personalized cookbooks, meal planning, and guided cooking workflows. Recipe pages include ingredient lists, nutrition information, and adjustable serving sizes, while guided cooking mode improves readability through larger text, timers, and read-aloud instructions. The Meal Planner provides a visual weekly overview for organizing breakfast, lunch, and dinner, while the Grocery List automatically compiles ingredients into categorized, checkable shopping lists to streamline planning and execution.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-app-features.webp",
                alt: "PocketChef core features including Recipes with a description, nutrition information, step-by-step instructions and guided mode, and Meal Planner and Grocery List features"
            },
            {
                heading: "Design System",
                text: `The PocketChef design system established a scalable foundation through semantic design tokens, reusable UI components, and standardized typography, spacing, color, and radius systems. The interface combined Poppins, Lexend, and Plus Jakarta Sans to reinforce hierarchy, readability, and brand identity. Reusable components including buttons, recipe cards, dietary tags, navigation states, and progress indicators helped ensure consistency, accessibility, and efficient iteration across the product experience.`,
            },
            {
                type: "image",
                src: "/images/pocketchef-design-system.webp",
                alt: "PocketChef design system"
            },
            {
                heading: "Reflection",
                text: `PocketChef explored how AI-assisted workflows could simplify the end-to-end cooking experience by unifying recipe discovery, meal planning, grocery management, and guided cooking into a single system. Through research-driven UX decisions, intention-based discovery, accessibility-focused cooking tools, and streamlined planning workflows, the project transformed fragmented cooking behaviors into a more organized and intuitive experience.`,
            },
        ]
    },
    navimental: {
        tabImg: "/svg/tab.svg",
        title: "Navimental -<br>Mental Health Dashboard",
        heroBackgroundColor: "linear-gradient(to bottom, #BFBBAF, #647BFF)",
        backgroundColor: "#647BFF",
        heroDesc: "As Product Designer, I focused on designing the journal dashboard<br>experience, improving usability across key wellness tracking workflows.",
        role: "Product Designer",
        context: "Freelance Work",
        timeline: "Sept 2024 – June 2025",
        logo: "/images/navi-logo.webp",
        logoAlt: "Navimental stars logo",
        heroLink: "https://navimental.com",
        sections: [
            {
                heading: "Responsibilities",
                text: "I was responsible for dashboard UX strategy, data visualization exploration, wireframing, interface design, and iterative refinement across the journal analytics experience."
            },
            {
                type: "video",
                src: "/videos/navi-demo.mp4",
                alt: "Video of Navimental journal data dashboard"
            },
            {
                heading: "Problem",
                text: `In 2024, Navimental emerged from a hackathon focused on addressing youth mental health challenges. 
                       While the initial product framework was established, the unpublished journal dashboard remained incomplete and needed redesign to better organize and visualize behavioral data for parents and family support navigators before release.
                       <br><br>
                       The platform needed a clearer, more approachable way to surface trends, improve usability, and support informed decision-making without feeling overly clinical or data-heavy.
                       This project focused on designing an intuitive dashboard experience that transformed raw journal data into accessible, actionable insights.`
            },
            {
                heading: "Tracked Metrics",
                text: `
                    The journal form captures key behavioral and wellness data, including: 
                    <ol>
                        <li>Mood</li>
                        <li>Activities</li>
                        <li>Sleep</li>
                        <li>Symptoms</li>
                        <li>Quick Note</li>
                    </ol>
                    These inputs required thoughtful data visualization and information hierarchy to help parents track trends, monitor progress, and surface actionable insights for conversations with family support navigators.
                `,
            },
            {
                type: "image",
                src: "/images/navi-journal-entry.webp",
                alt: "Navimental data entry input form for journal"
            },
            {
                heading: "Design Considerations",
                text: "Because journal entries were fragmented across multiple inputs, parents and caregivers could struggle to identify meaningful emotional or behavioral patterns over time. The dashboard needed clearer information hierarchy, trend visualization, and a more approachable way to surface insights."
            },
            {
                type: "image",
                src: "/images/navi-dashboard-features.webp",
                alt: "Navimental dashboard features including mood meter, sleep and mood trends, and mood drivers"
            },
            {
                heading: "Competitive Audit",
                text: `I audited competitor and adjacent wellness dashboard experiences, including <a href="https://www.figma.com/community/file/1387088393212336453" target="_blank" style="color: #00c3ff">Lumio - Mood Tracker App UI Kit</a>, to identify effective visualization patterns for surfacing behavioral trends and insights.`
            },
            {
                type: "image",
                src: "/images/lumio-ui-kit.webp",
                alt: "Lumio - Mood Tracker App UI Kit on Figma"
            },
            {
                heading: "Design Exploration",
                text: "I explored multiple approaches for organizing wellness metrics, balancing visual clarity with emotional accessibility. Early iterations experimented with different chart styles, summary cards, mood indicators, and dashboard layouts to determine which combinations surfaced insights most effectively without overwhelming users."
            },
            {
                type: "image",
                src: "/images/navi-design-iterations.webp",
                alt: "Average mood dial component design iterations"
            },
            {
                heading: "Visualization Strategy",
                text: "I prioritized lightweight visualizations that emphasized trend recognition over dense analytics. Time-series controls, summary cards, and simplified mood indicators were designed to improve scannability while reducing cognitive overload for caregivers reviewing emotional patterns over time."
            },
            {
                heading: "Final Design",
                text: "The final dashboard consolidated journal inputs into a structured, approachable analytics experience that helped surface emotional and behavioral trends over time. Through clearer hierarchy, simplified visualizations, and supportive UI patterns, the experience transformed fragmented wellness data into more accessible insights for parents and family support navigators."
            },
            {
                type: "image",
                src: "/images/navi-streak.webp",
                alt: "Hot streak for posting journal entries"
            },
            {
                type: "image",
                src: "/images/navi-dashboard.webp",
                alt: "Navimental journal data dashboard"
            },
            {
                heading: "Supporting Features & Testimonials",
                text: "Insights gathered through user interviews and feedback that helped shape and refine the final product experience."
            },
            {
                type: "image",
                src: "/images/navimental-website.webp",
                alt: "Navimental website: navigate your child's mental health journey with confidence"
            },
            {
                type: "carousel",
                images: [
                    "/images/navi-peer-sessions.webp",
                    "/images/navi-care-plan.webp",
                    "/images/navi-parent-community.webp",
                    "/images/navi-guides.webp"
                ]
            },
            {
                heading: "Project Partners",
                text: "Navimental was accepted into the 2025 Future of Healthcare Founder Residency at Northeastern University’s campus in Portland, Maine in collaboration with several regional partner organizations.",
            },
            {
                type: "image",
                src: "/images/navi-partners.webp",
                alt: "Partnering with Maine's leading organizations: MaineHealth, Northern Light Health, Maine Venture Fund, Northeastern University's Roux Institute"
            },
            {
                heading: "Reflection",
                text: "One of the biggest lessons I learned from this project was the importance of defining clear scope within ambiguous problem spaces. I also learned that even polished early designs are stepping stones toward stronger solutions shaped through feedback and iteration. Effective product design requires adaptability — continuously refining ideas based on user needs, collaboration, and evolving project goals.",
            },
        ]
    },
    via: {
        tabImg: "/svg/tab.svg",
        title: "Boredom-Blaster -<br>AI-Powered Chatbot",
        heroBackgroundColor: "linear-gradient(to bottom, #BFBBAF, #E79003)",
        backgroundColor: "#E79003",
        heroDesc: "As a Creative Technology Intern at The<br>VIA Agency, I developed web components<br>for the redesigned company website, and built a chatbot for a client.",
        role: "Creative Technology Intern",
        context: "Internship",
        timeline: "May – August 2024",
        logo: "/images/chatbot-logo.webp",
        logoAlt: "Boredom-Blaster chatbot robot head logo",
        heroLink: "https://cdn.botpress.cloud/webchat/v2/shareable.html?botId=4c581baa-e3ee-47c6-a7e3-604474bb3b8f",
        sections: [
            {
                heading: "Responsibilities",
                text: "I contributed to the redesign of a client-facing website through responsive web component development and supported the design and implementation of an AI-powered chatbot experience. I worked cross-functionally with designers and developers to translate UX requirements into production-ready interfaces."
            },
            {
                type: "video",
                src: "/videos/via-demo.mp4",
                alt: "Video of The VIA Agency's new website and my coding contributions"
            },
            {
                heading: "The Challenge",
                text: `I began my position as Creative Technology Intern at The VIA Agency by developing mobile-friendly web components for the redesigned company <a href="https://www.theviaagency.com" target="_blank" style="color: #00c3ff">website</a>. Once the new site had launched, a company challenge emerged – AI-infused July, a team challege to integrate AI in useful ways to enhance advertising.<br><br>
                       Our team chose to build an AI-powered chatbot to assist our client – ARM & HAMMER<sup style="font-size: 0.7em;">™</sup> Baking Soda, in generating in-depth responses to customer's questions, and for embedding on their product's <a href="https://www.armandhammer.com/en/for-everything-soda" target="_blank" style="color: #00c3ff">webpage</a>.`,
            },
            {
                heading: "Problem",
                text: `Users visiting product pages often have repetitive or unclear questions and limited time to explore detailed content. The challenge was to design a conversational interface that could surface relevant information quickly while feeling engaging, helpful, and on-brand for ARM & HAMMER<sup style="font-size: 0.7em;">™</sup> Baking Soda.`
            },
            {
                type: "image",
                src: "/images/chatbot.gif",
                alt: "Image of full chatbot robot logo with chat bubbles next to the chatbot user interface displayed on an iPhone screen"
            },
            {
                heading: "Ideation & Flow Exploration",
                text: "I explored how users might interact with the chatbot by mapping common queries such as product use cases, project suggestions, and general FAQs. These interactions were translated into structured conversation flows using Botpress nodes to ensure predictable and helpful responses."
            },
            {
                type: "image",
                src: "/images/chatbot-flowchart.webp",
                alt: "Flowchart diagram of user flow using Botpress chatbot"
            },
            {
                heading: "Design Approach",
                text: "I approached the chatbot as a guided conversational experience rather than an open-ended AI tool. The focus was on structuring clear user intents, defining conversation pathways, and ensuring responses stayed aligned with brand tone and product information."
            },
            {
                type: "image",
                src: "/images/chatbot-figma.webp",
                alt: "Chatbot mockup design in Figma"
            },
            {
                heading: "Build & Implementation",
                text: `I created an initial mockup design in Figma to share with the team. After this was approved, a team member created a logo for the chatbot that we dubbed the "Boredom-Blaster". Development was done using the <a href="https://www.botpress.com/" target="_blank" style="color: #00c3ff">Botpress</a> platform. This involved connecting nodes to direct the flow of the conversation, training the knowledge base to access web page data containing project examples, and adding a policy agent to avoid discussing competitors.`,
            },
            {
                type: "image",
                src: "/images/botpress.webp",
                alt: "Screenshot of building on Botpress platform"
            },
            {
                heading: "Final Chatbot Experience",
                text: `
                    After adding styling the chatbot was completed. Powered by ChatGPT, it is able propose project ideas, offer recipe suggestions, and respond to other requests for information about ARM & HAMMER<sup style="font-size: 0.7em;">™</sup> Baking Soda. Check out the chat icon embedded at the top of this page, or click below to start a conversation in a new window!<br><br>
                    <a 
                    href="https://cdn.botpress.cloud/webchat/v2/shareable.html?botId=4c581baa-e3ee-47c6-a7e3-604474bb3b8f"
                    class="chatbot-btn"
                    target="_blank"
                    rel="noopener noreferrer"
                    >
                    💬 Chat with Boredom-Blaster!
                    </a>
                `,
            },
            {
                heading: "Reflection",
                text: "This project reinforced the importance of cross-functional collaboration and rapid ideation when developing AI-powered experiences. Our team pitched the concept internally, presented early design ideas, and iterated collaboratively across strategy, design, and development disciplines to shape the final product direction. Building the chatbot also required thinking beyond conversational responses by considering user intent, content structure, interaction flow, and guardrails for a client-facing experience."
            }
        ]
    },
    esol: {
        tabImg: "/svg/tab.svg",
        title: "Communication<br>App for Language Educators",
        heroBackgroundColor: "linear-gradient(to bottom, #30A5B6, #017579)",
        backgroundColor: "#017579",
        heroDesc: "I led this Capstone project to design and<br>develop a centralized communication<br>platform for Portland, Maine’s ESOL Collaborative.",
        role: "Fullstack Developer",
        context: "Capstone Project",
        timeline: "September 2024 – April 2025",
        logo: "/images/esol-logo.webp",
        logoAlt: "Portland Maine ESOL Collaborative chat bubbles logo",
        heroLink: "https://github.com/treaddevs/esol-app/tree/main",
        sections: [
            {
                heading: "Product Overview",
                text: "The ESOL Communication App is a centralized platform designed for educators and coordinators in Portland, Maine’s ESOL Collaborative. The goal was to improve communication, resource sharing, and scheduling across distributed language education teams."
            },
            {
                type: "video",
                src: "/videos/esol-demo.mp4",
                alt: "Video of the Communication App for ESOL Educators"
            },
            {
                heading: "The Challenge",
                text: "Designing a unified communication system for educators and coordinators that supports real-time messaging, resource sharing, and scheduling while addressing fragmented workflows and inconsistent information flow across the organization."
            },
            {
                heading: "Discovery & Requirements",
                text: `Through stakeholder meetings with the ESOL Collaborative, we identified key communication and workflow challenges across educators and administrators.<br><br>
                The system needed to support three primary functions:
                <ol>
                    <li>Communication between educators and coordinators</li>
                    <li>Centralized resource sharing</li>
                    <li>Scheduling and coordination workflows</li>
                </ol>
                <br>
                Core needs included improved communication channels, centralized resource sharing, and better coordination of scheduling and attendance tracking.`
            },
            {
                type: "image",
                src: "/images/esol-collaborative.webp",
                alt: "Portland Maine ESOL Collaborative logo"
            },
            {
                heading: "Design Approach",
                text: "I focused on designing a unified, social-like interface that balanced familiarity with functional communication tools. The goal was to reduce friction between educators while supporting structured information sharing, scheduling, and collaboration."
            },
            {
                heading: "Communication System",
                text: "The home feed acts as the central hub for educator communication, enabling posts, comments, likes, and saved content. Hashtags and trending topics help surface relevant discussions, while filtering allows users to explore specific educational themes."
            },
            {
                type: "image",
                src: "/images/esol-home.webp",
                alt: "Screenshot of app homepage feed"
            },
            {
                heading: "Resource Sharing",
                text: "The platform supports image and video uploads to enable educators to share classroom materials and resources. A drag-and-drop interface simplifies uploading, while backend file handling ensures efficient storage and cleanup of unused media."
            },
            {
                type: "image",
                src: "/images/esol-drag-drop.webp",
                alt: "Screenshot of drag-and-drop file behavior for uploading"
            },
            {
                type: "image",
                src: "/images/esol-media.webp",
                alt: "Screenshot of posts with picture and video attachments"
            },
            {
                heading: "Scheduling & Messaging",
                text: "Real-time messaging enables direct communication between educators and coordinators, supporting coordination and scheduling discussions. This system was built using a third-party chat SDK to enable scalable, reliable messaging functionality."
            },
            {
                type: "image",
                src: "/images/esol-chat.webp",
                alt: "Screenshot of users chatting in messages using the Stream Chat software development kit"
            },
            {
                heading: "Technical Implementation",
                text: "The application integrates third-party services for real-time chat, file uploads, and media handling. UploadThing was used for secure media uploads, while Stream Chat SDK powered real-time messaging functionality. Automated background processes handle cleanup of unused media to maintain system efficiency."
            },
            {
                heading: "Reflection",
                text: "This project highlighted the importance of designing for real users within organizational workflows rather than abstract personas. Working with stakeholders helped define clear functional requirements, and building a full-stack communication system reinforced the importance of balancing UX design with scalable technical architecture."
            }
        ]
    },
    canopy: {
        tabImg: "/svg/tab.svg",
        title: "Canopy -<br>Mobile Banking App",
        heroBackgroundColor: "linear-gradient(to bottom, #BFBBAF, #468A24)",
        backgroundColor: "#468A24",
        heroDesc: "I designed end-to-end onboarding,<br>account access, and transaction flows for<br>a mobile banking application.",
        role: "Product Designer",
        context: "Solo Project",
        timeline: "January – February 2026",
        logo: "/images/canopy-logo.webp",
        logoAlt: "Canopy Banking logo",
        heroLink: "https://www.figma.com/board/WUE8RneYcQNQmPTElQTUuo/Canopy-Banking-App?node-id=0-1&t=ZhAkmDOMkfc4gNzJ-1",
        sections: [
            {
                heading: "Product Overview",
                text: "Canopy is a mobile banking concept designed to streamline core financial tasks including onboarding, account management, transactions, and savings tracking. The goal was to create a clear, intuitive banking experience that balances usability, trust, and information hierarchy."
            },
            {
                type: "video",
                src: "/videos/canopy-demo.mp4",
                alt: "Video of Figma presentation showing Canopy App screens presented on iPhone 16 devices"
            },
            {
                heading: "The Challenge",
                text: "Designing a mobile banking experience that feels simple, trustworthy, and intuitive while supporting complex financial actions such as transactions, savings management, and account insights. The challenge was to reduce cognitive load while maintaining clarity and control across sensitive financial workflows."
            },
            {
                type: "image",
                src: "/images/canopy-debit-card.webp",
                alt: "Canopy debit card"
            },
            {
                heading: "Design Approach",
                text: "I approached the design by prioritizing clarity, hierarchy, and trust. Banking interfaces require high information accuracy and low friction, so I focused on simplifying navigation, structuring financial data clearly, and ensuring users could quickly access key actions without confusion."
            },
            {
                heading: "Onboarding Experience",
                text: "The onboarding flow introduces users to Canopy and guides them through account creation with a focus on simplicity and trust. Users can sign up using basic credentials and enable Face ID for faster authentication. The flow was designed to reduce friction while maintaining a secure, familiar banking experience."
            },
            {
                type: "image",
                src: "/images/canopy-onboarding.webp",
                alt: "Canopy onboarding screens including sign up and sign in interfaces"
            },
            {
                heading: "Account Structure & Navigation",
                text: "The account dashboard organizes checking and savings accounts into a unified overview, allowing users to quickly access balances, recent activity, and financial insights. Navigation was designed to minimize friction between core banking tasks while keeping key actions easily accessible."
            },
            {
                type: "image",
                src: "/images/canopy-checking.webp",
                alt: "Canopy account screens including account balance, checking, and spending insights screens"
            },
            {
                heading: "Financial Insights",
                text: "To help users better understand spending behavior, I designed an insights view that surfaces transaction patterns and financial trends. The goal was to transform raw transaction data into simple, actionable summaries without overwhelming the user."
            },
            {
                type: "image",
                src: "/images/canopy-savings.webp",
                alt: "Canopy account screens including account balance, savings, and spending goal screens"
            },
            {
                heading: "Transactions & Actions",
                text: "Key banking actions including deposits, transfers, bill pay, and card management were structured into distinct workflows to reduce complexity. Each flow was designed to be predictable and task-focused, ensuring users could complete financial actions quickly and with confidence."
            },
            {
                type: "image",
                src: "/images/canopy-nav.webp",
                alt: "Navbar buttons for deposit, transfer, bill pay, insights, and card"
            },
            {
                type: "image",
                src: "/images/canopy-transactions.webp",
                alt: "Transaction screens for depositing checks, transferring money, bill pay, card managment, and menu settings"
            },
            {
                heading: "Reflection",
                text: "This project reinforced the importance of clarity and hierarchy in high-trust systems like banking. Even small design decisions such as spacing, labeling, and navigation structure have a major impact on usability. I learned how to simplify complex financial workflows while maintaining functionality and user confidence."
            }
        ]
    },
    solana: {
        tabImg: "/svg/tab.svg",
        title: "Solana Solar -<br>Home Energy Dashboard",
        heroBackgroundColor: "linear-gradient(to bottom, #BFBBAF, #27898A)",
        backgroundColor: "#27898A",
        heroDesc: "I created a solar dashboard to display<br>controls and check on system operations.",
        role: "UX/UI Designer",
        context: "Solo Project",
        timeline: "August 2024",
        logo: "/images/solana-logo.webp",
        logoAlt: "Solar home logo",
        heroLink: "https://www.figma.com/board/sEIZQN6ilYyNPCUMOeAWxs/Home-Solar-App?node-id=0-1&t=tJj9TqlUsaUHv2B5-1",
        sections: [
            {
                heading: "Product Overview",
                text: "Solana is a home solar dashboard concept designed to help users monitor energy generation, system performance, and environmental conditions in real time. The goal was to create a centralized, intuitive control interface for managing distributed solar data."
            },
            {
                type: "image",
                src: "/images/solana.webp",
                alt: "Dashboard display with controls as widgets in user interface"
            },
            {
                heading: "The Challenge",
                text: "Designing a unified dashboard for complex solar system data that allows users to quickly interpret real-time performance metrics, monitor environmental conditions, and adjust system controls without overwhelming cognitive load."
            },
            {
                type: "image",
                src: "/images/solana-user.webp",
                alt: "User interacting with the dashboard on a tablet device"
            },
            {
                heading: "Design Approach",
                text: "I approached the dashboard by prioritizing clarity, modularity, and real-time readability. Because solar systems generate continuous streams of data, the interface needed to surface key insights quickly while allowing deeper exploration when needed."
            },
            {
                heading: "Visualization Strategy",
                text: "I focused on translating complex energy and environmental data into readable, glanceable UI components. The design emphasizes hierarchy and modular widgets to ensure users can interpret system performance without needing technical expertise."
            },
            {
                type: "image",
                src: "/images/solana-components.webp",
                alt: "Image of home solar array and dashboard components including power generation, current state, temperature, weather conditions, power, yield daily, and energy metering"
            },
            {
                heading: "System Control & Overview",
                text: "The dashboard consolidates system controls and performance metrics into a modular widget-based layout. This allows users to quickly access critical information, compare live data points, and respond to system changes efficiently."
            },
            {
                type: "image",
                src: "/images/solar-worker.webp",
                alt: "Photo of man installing solar panels on the roof of a multi-unit building"
            },
            {
                heading: "System Metrics",
                text: `
                    The dashboard tracks key solar system data, including:
                    <ol>
                        <li>Power Generation</li>
                        <li>System Status</li>
                        <li>Temperature</li>
                        <li>Weather Conditions</li>
                        <li>Energy Metering</li>
                    </ol>
                    <br>
                    These metrics are organized into a unified dashboard view to support real-time monitoring and decision-making.
                `
            },
            {
                type: "image",
                src: "/images/solar-carport.webp",
                alt: "Solar panels over a carport with a white SUV parked underneath"
            },
            {
                heading: "System Adaptability",
                text: "The dashboard is designed to be flexible, allowing users to customize which metrics are displayed and how information is prioritized. This supports different user needs, from quick monitoring to detailed system analysis."
            },
            {
                type: "image",
                src: "/images/solar-farm.webp",
                alt: "Solar panels on farmland with Fall foliage in background"
            },
            {
                heading: "Reflection",
                text: "This project reinforced the importance of hierarchy and simplicity when designing data-heavy interfaces. Even in systems with complex real-time inputs, effective design depends on reducing cognitive load and surfacing only the most relevant information at the right time."
            }
        ]
    }
}