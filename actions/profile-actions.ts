"use server";

import { Profile } from "@/types";

async function getProfiles(vanityId?: string) {
  type ProfileMap = {
    [key: string]: Profile;
  };

  const profiles: ProfileMap = {
    "alex-morgan": {
      name: "Alex Morgan",
      title: "Product Manager",
      company: "TechInnovate",
      avatar: "/placeholder.svg?height=150&width=150",
      location: "San Francisco, CA",
      bio: "Product leader with 8+ years of experience in SaaS and fintech. Passionate about creating intuitive user experiences and solving complex problems. Previously led product teams at Stripe and Square. Looking to connect with designers, engineers, and other product folks to discuss emerging tech trends and potential collaborations.",
      connections: 187,
      mutualConnections: 12,
      isConnected: false,
      company_type: "startup",
      company_info: {
        name: "TechInnovate",
        industry: "Financial Technology",
        website: "techinnovate.com",
        founded: "2018",
        size: "50-100 employees",
        description:
          "TechInnovate is revolutionizing financial services through intuitive, AI-powered solutions.",
      },
      for_startups: {
        product_prototype:
          "/placeholder.svg?height=300&width=500&text=Product+Demo",
        video_url: "https://example.com/product-demo",
        product_description:
          "Our platform helps startups streamline their financial operations with AI-powered insights and automated workflows.",
        key_features: [
          "Automated bookkeeping",
          "Cash flow forecasting",
          "Expense management",
          "Investor reporting",
        ],
      },
      contact: {
        email: "alex.morgan@example.com",
        phone: "+1 (555) 123-4567",
        linkedin: "linkedin.com/in/alexmorgan",
        twitter: "twitter.com/alexmorgan",
        privacy: {
          email: "public",
          phone: "connections",
          linkedin: "public",
          twitter: "public",
        },
      },
    },
    "sarah-chen": {
      name: "Sarah Chen",
      title: "CEO",
      company: "VectorDB",
      avatar: "/placeholder.svg?height=150&width=150",
      location: "Palo Alto, CA",
      bio: "Serial entrepreneur and AI enthusiast. Building the future of vector databases and semantic search. Previously founded two successful startups in the ML space. Always excited to discuss AI infrastructure, startup challenges, and the future of data.",
      connections: 342,
      mutualConnections: 8,
      isConnected: true,
      company_type: "startup",
      company_info: {
        name: "VectorDB",
        industry: "AI Infrastructure",
        website: "vectordb.com",
        founded: "2021",
        size: "25-50 employees",
        description:
          "VectorDB provides scalable vector database solutions for AI applications, enabling efficient similarity search and recommendation systems.",
      },
      for_startups: {
        product_prototype:
          "/placeholder.svg?height=300&width=500&text=VectorDB+Demo",
        video_url: "https://example.com/vectordb-demo",
        product_description:
          "Our vector database solution helps startups implement advanced AI features without massive infrastructure investments.",
        key_features: [
          "Semantic search",
          "Recommendation engines",
          "Content similarity",
          "Multi-modal embeddings",
        ],
      },
      contact: {
        email: "sarah@vectordb.com",
        phone: "+1 (555) 987-6543",
        linkedin: "linkedin.com/in/sarahchen",
        twitter: "twitter.com/sarahchen",
        instagram: "instagram.com/sarahchen",
        privacy: {
          email: "public",
          phone: "connections",
          linkedin: "public",
          twitter: "public",
          instagram: "connections",
        },
      },
    },
    "david-park": {
      name: "David Park",
      title: "Partner",
      company: "Growth Capital",
      avatar: "/placeholder.svg?height=150&width=150",
      location: "Menlo Park, CA",
      bio: "Venture capitalist focused on early-stage B2B SaaS and AI infrastructure companies. Previously founded and exited two enterprise software companies. Passionate about helping founders scale their businesses and navigate the challenges of rapid growth.",
      connections: 892,
      mutualConnections: 23,
      isConnected: false,
      company_type: "vc",
      company_info: {
        name: "Growth Capital",
        industry: "Venture Capital",
        website: "growthcapital.com",
        founded: "2015",
        size: "11-50 employees",
        description:
          "Growth Capital is a leading venture capital firm focused on early-stage technology companies with exceptional growth potential.",
      },
      for_vcs: {
        highlights: [
          "Led investments in 15+ unicorn companies",
          "Portfolio companies have raised $2.5B+ in follow-on funding",
          "Average portfolio company growth rate of 300% YoY",
          "Strategic partnerships with Fortune 500 companies",
        ],
        investment_focus: [
          "B2B SaaS",
          "AI/ML Infrastructure",
          "Fintech",
          "Developer Tools",
        ],
        check_size: "$1M - $10M",
        stage: "Seed to Series A",
      },
      contact: {
        email: "david@growthcapital.com",
        phone: "+1 (555) 234-5678",
        linkedin: "linkedin.com/in/davidpark",
        twitter: "twitter.com/davidpark",
        privacy: {
          email: "public",
          phone: "connections",
          linkedin: "public",
          twitter: "public",
        },
      },
    },
    "lisa-zhang": {
      name: "Lisa Zhang",
      title: "Managing Director",
      company: "TechAccelerator",
      avatar: "/placeholder.svg?height=150&width=150",
      location: "San Francisco, CA",
      bio: "Managing Director at TechAccelerator with 12+ years of experience in startup ecosystem development. Former founder of two successful startups. Passionate about mentoring early-stage entrepreneurs and helping them navigate the challenges of building scalable businesses.",
      connections: 567,
      mutualConnections: 15,
      isConnected: true,
      company_type: "accelerator",
      company_info: {
        name: "TechAccelerator",
        industry: "Startup Accelerator",
        website: "techaccelerator.com",
        founded: "2012",
        size: "25-50 employees",
        description:
          "TechAccelerator is a premier startup accelerator program that helps early-stage companies scale their businesses through mentorship, funding, and strategic partnerships.",
      },
      for_accelerators: {
        highlights: [
          "Accelerated 200+ startups with 85% success rate",
          "Portfolio companies have raised $500M+ in total funding",
          "Average program completion leads to 10x revenue growth",
          "Strong network of 500+ mentors and industry experts",
        ],
        program_details: {
          duration: "3 months",
          investment: "$100K for 6% equity",
          batch_size: "15-20 companies",
          focus_areas: ["B2B SaaS", "Consumer Tech", "Healthcare", "Fintech"],
        },
        mentorship_areas: [
          "Product development",
          "Go-to-market strategy",
          "Fundraising",
          "Team building",
        ],
      },
      contact: {
        email: "lisa@techaccelerator.com",
        phone: "+1 (555) 345-6789",
        linkedin: "linkedin.com/in/lisazhang",
        twitter: "twitter.com/lisazhang",
        privacy: {
          email: "public",
          phone: "connections",
          linkedin: "public",
          twitter: "public",
        },
      },
    },
    me: {
      name: "Guest User",
      title: "Attendee",
      company: "ProtoFrame",
      avatar: "/placeholder.svg?height=150&width=150",
      location: "San Francisco, CA",
      bio: "Event networking enthusiast exploring new connections and opportunities in the tech space.",
      connections: 0,
      mutualConnections: 0,
      isConnected: false,
      company_type: "startup",
      company_info: {
        name: "ProtoFrame",
        industry: "Event Technology",
        website: "protoframe.com",
        founded: "2023",
        size: "1-10 employees",
        description:
          "ProtoFrame is revolutionizing event networking through intelligent matchmaking and seamless connections.",
      },
      for_startups: {
        product_prototype:
          "/placeholder.svg?height=300&width=500&text=ProtoFrame+Demo",
        video_url: "https://example.com/protoframe-demo",
        product_description:
          "Our platform helps event attendees make meaningful connections through AI-powered matchmaking.",
        key_features: [
          "AI matchmaking",
          "Digital business cards",
          "Follow-up automation",
          "Event analytics",
        ],
      },
      contact: {
        email: "guest@protoframe.com",
        phone: "+1 (555) 000-0000",
        linkedin: "linkedin.com/in/guestuser",
        twitter: "twitter.com/protoframe",
        privacy: {
          email: "public",
          phone: "private",
          linkedin: "public",
          twitter: "public",
        },
      },
    },
  };

  if (vanityId) {
    return profiles[vanityId] || null;
  }
}
