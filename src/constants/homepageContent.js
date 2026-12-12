import { heroSample2 } from "@/assets/images";
import { hrmsScreen } from "@/assets/images";

export const homepageContent = {
  navigation: {
    brand: "EmptyFill",
    brandHref: "/",
    links: [
      {
        href: "#services",
        items: [
          { href: "#services", label: "Recruitment, Staffing & HR Support" },
          { href: "#technology", label: "Workforce Technology" },
        ],
        label: "Solutions",
      },
      { href: "#industries", label: "Industries" },
      { href: "#process", label: "How We Work" },
      { href: "#contact", label: "Contact" },
    ],
    primaryCta: {
      href: "#contact",
      label: "Start a conversation",
    },
  },
  hero: {
    eyebrow: "Technology-enabled workforce solutions",
    headline: "Recruitment, staffing and HR support for teams across India.",
    description:
      "EmptyFill helps founders and HR leaders build reliable teams with practical hiring, flexible staffing and HR operations that stay close to people.",
    primaryCta: { href: "#contact", label: "Plan your workforce" },
    secondaryCta: { href: "#process", label: "See how EmptyFill works" },
    media: {
      alt: "Workforce planning discussion in a modern workplace",
      aspect: "standard",
      assetPath: "src/assets/images/illustrations/heroSample2.png",
      fallbackLabel: "Hero Image",
      src: heroSample2,
    },
  },
  trust: {
    eyebrow: "Built for accountable workforce decisions",
    headline: "Clear operating support, from the first brief onward.",
    description:
      "EmptyFill brings structured delivery, PAN India workforce context and human support to the decisions that shape a team.",
    items: [
      {
        description:
          "Recruitment, staffing and HR conversations stay connected around the work that needs to move.",
        icon: "Workflow",
        title: "Connected workforce support",
      },
      {
        description:
          "Distributed teams can plan with national reach while keeping local operating needs visible.",
        icon: "MapPinned",
        title: "PAN India context",
      },
      {
        description:
          "Technology keeps handoffs and next steps clearer without removing human judgement.",
        icon: "MonitorCog",
        title: "Technology with judgement",
      },
    ],
  },
  services: {
    description:
      "Choose focused support for hiring, staffing or day-to-day HR operations. EmptyFill can work alongside your existing team or help establish a more dependable operating rhythm.",
    eyebrow: "What we do",
    headline: "Workforce support that meets the work where it is.",
    primaryCta: { href: "#contact", label: "Explore our services" },
    items: [
      {
        description:
          "Structured search, screening and coordination for roles that require both capability and context.",
        icon: "SearchCheck",
        title: "Recruitment",
      },
      {
        description:
          "Flexible staffing support for changing business demand, with attention to onboarding and continuity.",
        icon: "UsersRound",
        title: "Staffing",
      },
      {
        description:
          "Practical HR support for policies, documentation, employee coordination and manager visibility.",
        icon: "ClipboardCheck",
        title: "HR as a Service",
      },
    ],
  },
  industries: {
    description:
      "EmptyFill adapts recruitment, staffing and HR support to the pace, roles and operating realities of each business.",
    eyebrow: "Built around operating context",
    headline: "Different industries need different workforce rhythms.",
    primaryCta: { href: "#contact", label: "Discuss your industry needs" },
    items: [
      {
        description:
          "Support for teams balancing specialist hiring, growth plans and evolving role definitions.",
        icon: "Code2",
        title: "Technology and SaaS",
      },
      {
        description:
          "Workforce coordination for role-critical operations, staffing shifts and distributed sites.",
        icon: "Factory",
        title: "Manufacturing and Operations",
      },
      {
        description:
          "Hiring and staffing support for customer-facing teams that need responsive workforce planning.",
        icon: "Store",
        title: "Retail and Consumer",
      },
      {
        description:
          "People operations support for service-led teams where consistency and care matter every day.",
        icon: "HeartPulse",
        title: "Healthcare and Services",
      },
    ],
  },
  whyEmptyFill: {
    description:
      "EmptyFill combines local delivery, accountable processes and technology that keeps the next step visible to the people doing the work.",
    eyebrow: "Why teams choose EmptyFill",
    headline: "A clearer way to run the people side of growth.",
    primaryCta: { href: "#contact", label: "Talk through your workforce plan" },
    items: [
      {
        description:
          "Keep hiring, staffing and HR conversations connected instead of managing them as isolated handoffs.",
        icon: "Workflow",
        title: "One view of the work",
      },
      {
        description: "Support a distributed workforce while keeping local operating needs in view.",
        icon: "MapPinned",
        title: "PAN India, close to the context",
      },
      {
        description:
          "Use structured information to make work easier to follow without removing the human decisions that matter.",
        icon: "MonitorCog",
        title: "Technology that supports judgement",
      },
      {
        description:
          "Bring practical guidance to moments where candidates, employees and managers need clarity.",
        icon: "Handshake",
        title: "Human support at every handoff",
      },
    ],
  },
  process: {
    description:
      "EmptyFill begins with the operating context, then builds a clear plan for delivery, ownership and feedback.",
    eyebrow: "How we work",
    headline: "A workforce process that starts with the real requirement.",
    primaryCta: { href: "#contact", label: "Start with a workforce brief" },
    steps: [
      {
        description:
          "Clarify the roles, locations, timelines, operating constraints and people involved.",
        icon: "MessagesSquare",
        title: "Understand the requirement",
      },
      {
        description:
          "Agree the search, staffing or HR operating approach, responsibilities and checkpoints.",
        icon: "Route",
        title: "Design the delivery plan",
      },
      {
        description:
          "Coordinate the work through clear updates, shared context and accountable next steps.",
        icon: "ListChecks",
        title: "Execute with visibility",
      },
      {
        description:
          "Review what is working, address friction and refine the operating rhythm over time.",
        icon: "RefreshCw",
        title: "Improve through feedback",
      },
    ],
  },
  technology: {
    description:
      "EmptyFill is building a connected foundation for recruitment, staffing and HR operations so teams can move from handoffs to shared context.",
    eyebrow: "Where EmptyFill is going",
    headline: "HR technology should make work easier to run, not harder to explain.",
    primaryCta: { href: "#contact", label: "Discuss your operating model" },
    secondaryCta: { href: "#services", label: "Explore workforce support" },
    media: {
      alt: "EmptyFill platform dashboard preview",
      aspect: "standard",
      assetPath: "src/assets/images/dashboard/hrmsScreen.png",
      fallbackLabel: "Dashboard Preview",
      src: hrmsScreen,
    },
    items: [
      {
        description:
          "Bring role requirements, candidate progress and hiring decisions into a more consistent working flow.",
        icon: "GitBranch",
        title: "Connected hiring",
      },
      {
        description:
          "Create an accountable view of the information teams need to support people and operations.",
        icon: "FolderKanban",
        title: "Clear workforce records",
      },
      {
        description:
          "Surface the next work to be done so managers can spend less time chasing context.",
        icon: "Gauge",
        title: "Actionable operations",
      },
    ],
  },
  statistics: {
    description:
      "These capability highlights show the areas EmptyFill brings together. Verified performance metrics can replace them when approved.",
    eyebrow: "Capability highlights",
    headline: "A connected view of workforce support.",
    items: [
      { label: "Structured hiring support", value: "Recruitment" },
      { label: "Flexible workforce planning", value: "Staffing" },
      { label: "Dependable people operations", value: "HR support" },
      { label: "Distributed workforce context", value: "PAN India" },
    ],
  },
  testimonials: {
    description:
      "Verified client feedback will appear here after customer approval. Until then, the design retains its intended layout without creating fictional reviews.",
    eyebrow: "Client perspective",
    headline: "Work is better when expectations are clear.",
    primaryCta: { href: "#contact", label: "Share your workforce requirement" },
    items: [
      {
        initials: "CT",
        name: "Client feedback A",
        quote: "Client testimonial placeholder",
        role: "Verified client feedback placeholder A",
      },
      {
        initials: "CT",
        name: "Client feedback B",
        quote: "Client testimonial placeholder",
        role: "Verified client feedback placeholder B",
      },
      {
        initials: "CT",
        name: "Client feedback C",
        quote: "Client testimonial placeholder",
        role: "Verified client feedback placeholder C",
      },
    ],
  },
  faq: {
    description:
      "These answers stay practical and aligned with the services EmptyFill is ready to deliver.",
    eyebrow: "Questions, answered clearly",
    headline: "What HR leaders usually ask before we begin.",
    primaryCta: { href: "#contact", label: "Talk to EmptyFill" },
    items: [
      {
        content:
          "EmptyFill supports recruitment, staffing and HR operations. The right starting point depends on the roles, locations, timelines and internal capability involved.",
        id: "workforce-needs",
        title: "Which workforce needs does EmptyFill support?",
      },
      {
        content:
          "EmptyFill is designed for PAN India workforce needs. Engagement planning confirms the locations, operating context and support model required for each business.",
        id: "multi-location",
        title: "Can EmptyFill support teams across multiple Indian locations?",
      },
      {
        content:
          "HR as a Service can help when a business needs more consistent HR operations without immediately building a broad in-house function. EmptyFill begins by understanding the processes and employee touchpoints already in place.",
        id: "hr-as-a-service",
        title: "When should we consider HR as a Service?",
      },
      {
        content:
          "The first conversation covers the workforce requirement, operating constraints, decision-makers and the outcome the business needs to move toward. From there, EmptyFill proposes a practical delivery plan.",
        id: "new-engagement",
        title: "How does a new engagement begin?",
      },
      {
        content:
          "Technology helps keep information, handoffs and next steps easier to follow. It supports human judgement rather than replacing the conversations that matter in hiring and people operations.",
        id: "technology",
        title: "How does technology fit into the EmptyFill approach?",
      },
    ],
  },
  finalCta: {
    description:
      "Tell us where hiring, staffing or HR operations are creating friction. We will start with the context, then define a practical next step.",
    eyebrow: "Start with the work in front of you",
    headline: "Let’s make your workforce plan easier to run.",
    primaryCta: { href: "#contact", label: "Start a conversation" },
    secondaryCta: { href: "#services", label: "View our services" },
  },
  footer: {
    brand: "EmptyFill",
    legal: "EmptyFill. All rights reserved.",
    linkGroups: [
      {
        links: [
          { href: "#services", label: "Recruitment, Staffing & HR Support" },
          { href: "#technology", label: "Workforce Technology" },
        ],
        title: "Solutions",
      },
      {
        links: [
          { href: "#industries", label: "Industries" },
          { href: "#process", label: "How We Work" },
        ],
        title: "EmptyFill",
      },
      {
        links: [{ href: "#contact", label: "Contact" }],
        title: "Connect",
      },
    ],
    tagline: "The Right Talent. Every Time.",
  },
};
