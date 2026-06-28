import React from "react";
import {
  Code,
  Cloud,
  Database,
  Layers,
  Shield,
  Smartphone,
} from "lucide-react";

export const servicesData = [
  {
    id: "software-engineering",
    icon: <Code size={32} />,
    title: "Software Engineering",
    subtitle: "Architecting the Digital Core of Your Enterprise",
    shortDesc:
      "We build robust, scalable, and secure software solutions tailored to your unique enterprise requirements.",
    overview:
      "In an era where every company is a software company, off-the-shelf solutions often fail to provide the competitive edge needed to lead. AnnapurnaByte delivers bespoke software engineering services that align perfectly with your business goals. We don't just write code; we architect systems that are resilient, scalable, and maintainable.",
    heroImage:
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      {
        title: "Custom Enterprise Platforms",
        desc: "Tailor-made ERP, CRM, and BPM solutions that map exactly to your workflows.",
      },
      {
        title: "Legacy Modernization",
        desc: "Transforming monolithic legacy systems into agile, microservices-based architectures.",
      },
      {
        title: "API Ecosystems",
        desc: "Designing secure, documented, and high-performance APIs for internal and external integration.",
      },
      {
        title: "High-Performance Computing",
        desc: "Systems designed for extreme load, low latency, and high availability.",
      },
    ],
    approach: [
      {
        title: "Domain-Driven Design",
        desc: "We model software to match your business domain, ensuring communication clarity between tech and business teams.",
      },
      {
        title: "Test-Driven Development",
        desc: "Quality is not an afterthought. We write tests before code to ensure stability and reduce regression.",
      },
      {
        title: "Agile with Discipline",
        desc: "Iterative delivery with strict adherence to architectural standards and code quality metrics.",
      },
    ],
    techStack: [
      "React",
      "Next.js",
      "Node.js",
      "Python",
      "Go",
      "Java",
      "PostgreSQL",
      "Redis",
      "GraphQL",
    ],
    industries: ["FinTech", "Healthcare", "Logistics", "E-commerce"],
  },
  {
    id: "cloud-devops",
    icon: <Cloud size={32} />,
    title: "Cloud & DevOps",
    subtitle: "Accelerating Delivery with Resilient Infrastructure",
    shortDesc:
      "Accelerate your delivery pipeline with our DevOps expertise. We manage cloud infrastructure on AWS, Azure, and GCP.",
    overview:
      "Speed and stability should not be a tradeoff. Our Cloud & DevOps practice focuses on automating the path from code to production, ensuring that your infrastructure scales effortlessly with your ambition. We treat infrastructure as code, bringing the same rigor to your servers as we do to your application logic.",
    heroImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      { title: "Cloud Migration", desc: "Seamless " },
      {
        title: "CI/CD Pipelines",
        desc: "Automated build, test, and deploy workflows that reduce release time from days to minutes.",
      },
      {
        title: "Infrastructure as Code",
        desc: "Provisioning environments using Terraform or Pulumi for consistency and speed.",
      },
      {
        title: "Site Reliability Engineering",
        desc: "Proactive monitoring, alerting, and self-healing systems to ensure 99.99% uptime.",
      },
    ],
    approach: [
      {
        title: "Automation First",
        desc: "If we have to do it twice, we automate it. This reduces human error and frees up talent.",
      },
      {
        title: "Security by Design",
        desc: "Integrating security scans and compliance checks directly into the deployment pipeline (DevSecOps).",
      },
      {
        title: "Cost Optimization",
        desc: "Continuous monitoring of cloud resources to ensure you only pay for what you use.",
      },
    ],
    techStack: [
      "AWS",
      "Google Cloud",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Jenkins",
      "GitHub Actions",
      "Prometheus",
    ],
    industries: ["SaaS", "Banking", "Media", "Retail"],
  },
  {
    id: "data-ai",
    icon: <Database size={32} />,
    title: "Data & AI",
    subtitle: "Turning Information into Intelligent Action",
    shortDesc:
      "Unlock the power of your data. We engineer data pipelines and implement Machine Learning models that drive insights.",
    overview:
      "Data is the new oil, but it needs refining. We help organizations modernize their data architecture and leverage Artificial Intelligence to predict trends, automate decisions, and personalize experiences. From raw telemetry to actionable dashboards, we handle the full data lifecycle.",
    heroImage:
      "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      {
        title: "Data Lakes & Warehouses",
        desc: "Centralized repositories (Snowflake, BigQuery) for structured and unstructured data.",
      },
      {
        title: "ETL/ELT Pipelines",
        desc: "Robust data ingestion and transformation workflows.",
      },
      {
        title: "Machine Learning Models",
        desc: "Custom models for forecasting, recommendation engines, and anomaly detection.",
      },
      {
        title: "Business Intelligence",
        desc: "Interactive dashboards that visualize KPIs in real-time.",
      },
    ],
    approach: [
      {
        title: "Data Governance",
        desc: "Ensuring data quality, security, and compliance (GDPR/HIPAA) from day one.",
      },
      {
        title: "Scalable Architecture",
        desc: "Building systems that handle terabytes of data without performance degradation.",
      },
      {
        title: "Pragmatic AI",
        desc: "Focusing on high-impact use cases that deliver ROI, rather than hype.",
      },
    ],
    techStack: [
      "Python",
      "TensorFlow",
      "PyTorch",
      "Apache Spark",
      "Snowflake",
      "dbt",
      "Tableau",
      "PowerBI",
    ],
    industries: ["Insurance", "Manufacturing", "Marketing", "Research"],
  },
  {
    id: "product-design",
    icon: <Layers size={32} />,
    title: "Product Design",
    subtitle: "Crafting Intuitive Digital Experiences",
    shortDesc:
      "Human-centric UI/UX design that delights users. We combine aesthetics with usability to create engaging experiences.",
    overview:
      "Great technology fails without great design. Our design philosophy bridges the gap between user needs and business goals. We create interfaces that are not just beautiful, but intuitive, accessible, and conversion-focused.",
    heroImage:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      {
        title: "User Research",
        desc: "In-depth interviews, persona creation, and journey mapping.",
      },
      {
        title: "Wireframing & Prototyping",
        desc: "Low and high-fidelity prototypes to validate concepts before code.",
      },
      {
        title: "Design Systems",
        desc: "Scalable component libraries that ensure consistency across all products.",
      },
      {
        title: "Visual Design",
        desc: "Pixel-perfect interfaces that reflect your brand identity.",
      },
    ],
    approach: [
      {
        title: "Empathy-Led",
        desc: "We design for the human on the other side of the screen.",
      },
      {
        title: "Data-Informed",
        desc: "Using analytics and heatmaps to iterate and improve designs.",
      },
      {
        title: "Collaborative",
        desc: "Designers working alongside developers to ensure feasibility and fidelity.",
      },
    ],
    techStack: [
      "Figma",
      "Adobe XD",
      "Sketch",
      "Framer",
      "Storybook",
      "Tailwind CSS",
    ],
    industries: ["Consumer Apps", "Enterprise SaaS", "E-commerce", "Education"],
  },
  {
    id: "cybersecurity",
    icon: <Shield size={32} />,
    title: "Cybersecurity",
    subtitle: "Protecting Your Digital Frontier",
    shortDesc:
      "Safeguard your digital assets. We provide comprehensive security audits, penetration testing, and compliance strategies.",
    overview:
      "In a hyper-connected world, security cannot be an afterthought. We take a proactive approach to cybersecurity, identifying vulnerabilities before they can be exploited. We help you build trust with your customers by ensuring their data is safe.",
    heroImage:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      {
        title: "Penetration Testing",
        desc: "Simulated attacks to find and fix weak points in your system.",
      },
      {
        title: "Security Audits",
        desc: "Comprehensive review of code, infrastructure, and processes.",
      },
      {
        title: "Compliance Readiness",
        desc: "Preparing your organization for ISO 27001, SOC 2, and GDPR certification.",
      },
      {
        title: "Incident Response",
        desc: "Planning and support for when security breaches occur.",
      },
    ],
    approach: [
      {
        title: "Zero Trust",
        desc: "Assuming breach and verifying every request, regardless of origin.",
      },
      {
        title: "Defense in Depth",
        desc: "Layered security controls to provide redundancy.",
      },
      {
        title: "Continuous Monitoring",
        desc: "Real-time threat detection and automated response.",
      },
    ],
    techStack: [
      "Kali Linux",
      "Burp Suite",
      "Metasploit",
      "Wireshark",
      "SonarQube",
      "OWASP ZAP",
    ],
    industries: ["Banking", "Government", "Healthcare", "Legal"],
  },
  {
    id: "mobile-solutions",
    icon: <Smartphone size={32} />,
    title: "Mobile Solutions",
    subtitle: "Engaging Users Everywhere",
    shortDesc:
      "Native and cross-platform mobile applications that provide seamless experiences across all devices.",
    overview:
      "Mobile is often the primary touchpoint for modern users. We build high-performance mobile applications that feel native on every device. Whether you need a consumer-facing app or a rugged enterprise tool, we deliver seamless mobile experiences.",
    heroImage:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2000&auto=format&fit=crop",
    deliverables: [
      {
        title: "Native iOS & Android",
        desc: "High-performance apps leveraging platform-specific features.",
      },
      {
        title: "Cross-Platform Dev",
        desc: "Using Flutter or React Native to ship to both platforms with a single codebase.",
      },
      {
        title: "Mobile Strategy",
        desc: "Consulting on monetization, retention, and app store optimization (ASO).",
      },
      {
        title: "IoT Integration",
        desc: "Apps that connect with smart devices and wearables.",
      },
    ],
    approach: [
      {
        title: "Offline First",
        desc: "Ensuring core functionality works even without an internet connection.",
      },
      {
        title: "Performance Obsessed",
        desc: "Optimizing startup time, battery usage, and frame rates.",
      },
      {
        title: "Security Focus",
        desc: "Secure local storage and encrypted communication.",
      },
    ],
    techStack: [
      "Swift",
      "Kotlin",
      "React Native",
      "Flutter",
      "Firebase",
      "SQLite",
      "Realm",
    ],
    industries: [
      "Travel",
      "On-Demand Services",
      "Social Media",
      "Field Operations",
    ],
  },
];
