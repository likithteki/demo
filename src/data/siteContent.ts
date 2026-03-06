export interface ContentCategory {
    title: string;
    keywords: string[];
    response: string;
    subCategories?: {
        title: string;
        keywords: string[];
        response: string;
    }[];
}

export const siteKnowledge: Record<string, ContentCategory> = {
    soc: {
        title: "SOC (Security Operations Center)",
        keywords: ["soc", "managed", "detection", "response", "mdr", "threat hunting", "siem", "soar", "monitoring"],
        response: "Our SOC provides 24/7 Managed Detection & Response (MDR). We combine SIEM/SOAR automation with human expertise for threat hunting, real-time alert correlation, and rapid incident response to secure your infrastructure."
    },
    noc: {
        title: "NOC (Network Operations Center)",
        keywords: ["noc", "network", "monitoring", "uptime", "infrastructure", "performance", "availability"],
        response: "Nexacore's 24/7 NOC ensures 99.99% uptime through proactive health monitoring, network performance optimization, and rapid incident triage. We manage your infrastructure so you can focus on growth."
    },
    m365: {
        title: "Microsoft 365 Security",
        keywords: ["m365", "microsoft 365", "office 365", "defender", "azure", "tenant hardening", "hardening"],
        response: "We specialize in M365 Tenant Hardening, implementing Defender for Endpoint/Identity, advanced email security, and Conditional Access policies to prevent data leakage and account takeovers."
    },
    vapt: {
        title: "VAPT (Offensive Security)",
        keywords: ["vapt", "penetration testing", "pentest", "vulnerability assessment", "offensive", "hack", "security audit"],
        response: "Our VAPT services go beyond automated scans. We provide specialized manual testing for Web Apps, Mobile Apps, and APIs, focusing on business logic flaws and impact-centric risk analysis.",
        subCategories: [
            {
                title: "Web App Pentesting",
                keywords: ["web", "website", "webapp", "owasp"],
                response: "We test for OWASP Top 10, broken access control, authentication bypasses, and complex injection vectors specifically in web applications."
            },
            {
                title: "Mobile App Pentesting",
                keywords: ["mobile", "android", "ios", "apk", "ipa", "app"],
                response: "Our mobile audits include reverse engineering binaries, root/jailbreak bypass testing, and deep-dive analysis into insecure local storage and inter-process communication."
            },
            {
                title: "API Pentesting",
                keywords: ["api", "rest", "graphql", "soap", "backend", "endpoint"],
                response: "We secure API ecosystems by identifying BOLA/IDOR flaws, testing JWT validation, and preventing rate-limit bypasses across REST, GraphQL, and microservices."
            }
        ]
    },
    azure: {
        title: "Azure Consulting",
        keywords: ["azure", "cloud", "migration", "architecture", "cost ops", "cloud consulting"],
        response: "We provide end-to-end Azure Consulting & Managed Services. This includes cloud migration, precision architecture (Landing Zones, Entra ID, AKS), cost optimization, and 24/7 monitoring."
    },
    backup: {
        title: "Backup Management",
        keywords: ["backup", "recovery", "disaster", "datto", "veeam", "continuity", "restore"],
        response: "Our Backup Management for MSPs guarantees zero backup failures. We provide 24x7 real-time monitoring, 100% restore validation, and ransomware protection across environments like Datto, Veeam, M365, and NAS/SAN."
    },
    maintenance: {
        title: "Website Maintenance",
        keywords: ["maintenance", "wordpress", "update", "website", "uptime", "performance"],
        response: "We offer Enterprise WordPress Care including core & plugin management, security monitoring, daily backups, and performance optimization to ensure a 99.9% uptime commitment."
    },
    partnership: {
        title: "Partnership Program",
        keywords: ["partner", "partnership", "affiliate", "reseller", "consultant"],
        response: "Join NexaCore's elite ecosystem. We partner with Strategic Consultants and Technology Partners, offering access to our offensive research and veteran security engineers to enhance your enterprise defense offerings."
    },
    about: {
        title: "About Nexacore",
        keywords: ["about", "who are you", "mission", "values", "intelligence core", "difference"],
        response: "Nexacore is an elite security intelligence firm. We dedicate 20% of our engineering capacity to zero-day research. Our 'Intel Core' methodology ensures we find what automated scanners miss using offensive precision and absolute transparency."
    },
    careers: {
        title: "Careers",
        keywords: ["career", "job", "hiring", "apply", "join", "work", "resume"],
        response: "We are always looking for exceptional security talent. While we have no active openings at this moment, you can send your resume to careers@nexacore.io for future consideration. We offer a collaborative environment with a focus on professional development."
    },
    contact: {
        title: "Contact",
        keywords: ["contact", "email", "address", "phone", "help", "support", "talk", "quote"],
        response: "You can reach our engineering team directly at info@nexacoreitsol.com or book a scoping call through our Contact page. We are headquartered in Chennai, India."
    }
};

export const defaultResponses = {
    greeting: "Hello! I'm the Nexacore Assistant. How can I help you secure your digital assets today?",
    fallback: "I'm not sure about that specific detail. Would you like to speak with one of our security engineers? You can contact us at info@nexacoreitsol.com.",
    services_overview: "We provide comprehensive enterprise security & IT solutions including VAPT (Web/Mobile/API), Managed SOC, 24/7 NOC, M365 Hardening, Azure Consulting, Backup Management, and Website Maintenance."
};
