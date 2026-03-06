export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    readTime: string;
    author: {
        name: string;
        role: string;
        initial: string;
    };
    content: {
        type: 'paragraph' | 'heading' | 'list' | 'code' | 'highlight';
        text?: string;
        items?: string[];
        language?: string;
        code?: string;
    }[];
}

export const blogPosts: BlogPost[] = [
    {
        slug: "supply-chain-attack",
        title: "Deconstructing the Latest Supply Chain Attack: A Red Team Perspective",
        excerpt: "An in-depth technical analysis of how adversaries compromised the CI/CD pipeline of a major SaaS provider, bypassing traditional EDR solutions.",
        category: "Zero-Day Analysis",
        date: "Nov 15, 2024",
        readTime: "12 min read",
        author: {
            name: "Elena Rostova",
            role: "Principal Security Researcher",
            initial: "E"
        },
        content: [
            { type: 'paragraph', text: "Contrary to early industry reports attributing the breach to a zero-day vulnerability in the edge firewall, our forensic timeline indicates the initial compromise occurred via a highly targeted spear-phishing campaign directed at a senior DevOps engineer." },
            { type: 'heading', text: "The Initial Foothold" },
            { type: 'paragraph', text: "The payload was a seemingly benign configuration script that, when executed, performed a defense evasion technique known as DLL search order hijacking to load a malicious driver into the kernel space." },
            { type: 'code', language: 'cpp', code: "// Deobfuscated excerpt of the payload\nHMODULE hMod = LoadLibraryEx(\"legitimate_lib.dll\", NULL, LOAD_WITH_ALTERED_SEARCH_PATH);\nif (hMod != NULL) {\n    FARPROC pFunc = GetProcAddress(hMod, \"InitializeConfig\");\n    if (pFunc != NULL) pFunc();\n}" },
            { type: 'heading', text: "Lateral Movement and CI/CD Compromise" },
            { type: 'paragraph', text: "Once inside the perimeter, the threat actor did not immediately target the production databases. Instead, they mapped the internal network over a period of 14 days, specifically seeking out the Jenkins automation servers and GitHub Actions runners." },
            { type: 'highlight', text: "By extracting temporary OAuth tokens from memory, they were able to assume the identity of trusted automation workflows." },
            { type: 'heading', text: "Key Indicators of Compromise (IoCs)" },
            {
                type: 'list', items: [
                    "Anomalous API Calls: Unusual DescribeInstances calls originating from non-standard IP ranges.",
                    "Token Persistence: Long-lived refresh tokens created outside of standard provisioning flows.",
                    "Code Injection: Unsigned binaries introduced deeply inside legitimate .tar.gz artifacts."
                ]
            },
            { type: 'heading', text: "Defensive Recommendations" },
            { type: 'paragraph', text: "Organizations must implement zero-trust principles at the pipeline level. This includes cryptographic signing of all artifacts, ephemeral runner instances, and enforcing least privilege on service accounts." }
        ]
    },
    {
        slug: "soc2-compliance",
        title: "Why SOC2 Compliance Does Not Equal Security",
        excerpt: "We consistently breach companies with flawless SOC2 Type II reports. Here is why compliance frameworks fail to stop determined attackers.",
        category: "Compliance",
        date: "Aug 02, 2025",
        readTime: "8 min read",
        author: {
            name: "James Chen",
            role: "VAPT Lead",
            initial: "J"
        },
        content: [
            { type: 'paragraph', text: "In the world of enterprise security, there's a dangerous misconception that holding a SOC2 Type II certificate means your infrastructure is 'secure'. In reality, compliance is a snapshot of policy adherence, while security is an ongoing tactical battle." },
            { type: 'heading', text: "The Compliance Gap" },
            { type: 'paragraph', text: "Compliancy frameworks often focus on the existence of controls rather than their effectiveness. An auditor might check if you have a firewall, but they rarely test if the firewall rules can be bypassed via fragmented packet injection." },
            { type: 'highlight', text: "Compliance is a checkbox; security is a mindset. Attackers don't care about your audit reports." },
            { type: 'heading', text: "Case Study: The 'Compliant' Breach" },
            { type: 'paragraph', text: "Last year, we performed a VAPT for a fintech firm that had just passed their SOC2 audit. Within 4 hours, we gained Domain Admin privileges. The entry point? A legacy Jenkins server that was 'out of scope' for the audit but remained connected to the production VLAN." },
            { type: 'heading', text: "Strategic Shift: Evidence-Based Security" },
            { type: 'paragraph', text: "Organizations should move beyond static audits toward continuous security validation. This includes regular red teaming, automated breach and attack simulation (BAS), and a robust bug bounty program." },
            {
                type: 'list', items: [
                    "Audit the 'un-auditable' shadow IT.",
                    "Prioritize tactical detection over policy documentation.",
                    "Assume breach and test internal segmentation."
                ]
            }
        ]
    },
    {
        slug: "graphql-bypasses",
        title: "Bypassing WAFs using GraphQL Introspection Logic Flaws",
        excerpt: "A technical guide on how modern WAFs struggle with complex GraphQL queries and nested object authorization.",
        category: "VAPT",
        date: "Jan 24, 2026",
        readTime: "15 min read",
        author: {
            name: "Elena Rostova",
            role: "Principal Security Researcher",
            initial: "E"
        },
        content: [
            { type: 'paragraph', text: "GraphQL adoption is skyrocketing, but security configurations are lagging behind. Most Web Application Firewalls (WAFs) are designed for RESTful paradigms and struggle with the flexibility of GraphQL's query language." },
            { type: 'heading', text: "The Introspection Attack Vector" },
            { type: 'paragraph', text: "By default, many GraphQL servers leave introspection enabled, allowing anyone to map the entire schema. Even when disabled, logic flaws in how queries are parsed can lead to data exposure." },
            { type: 'code', language: 'graphql', code: "query { \n  __schema { \n    types { \n      name \n      fields { \n        name \n      } \n    } \n  } \n}" },
            { type: 'heading', text: "WAF Evasion Techniques" },
            { type: 'paragraph', text: "One common method to bypass WAFs is using query nesting. By deeply nesting objects, an attacker can create a query that exceeds the WAF's inspection depth while remaining valid for the backend server." },
            { type: 'highlight', text: "A WAF that only looks at the first 4KB of a POST body can easily be bypassed by padding the GraphQL query with comments." },
            { type: 'heading', text: "Hardening GraphQL Endpoints" },
            {
                type: 'list', items: [
                    "Disable introspection in production environments.",
                    "Implement query depth and complexity limiting.",
                    "Use persisted queries to only allowed pre-approved operations.",
                    "Apply field-level authorization logic."
                ]
            }
        ]
    },
    {
        slug: "cloudtrail-detection",
        title: "Detecting Threat Actors in AWS CloudTrail",
        excerpt: "Essential correlation rules to detect Cloud deployment misconfigurations and privilege escalation attempts before data exfiltration occurs.",
        category: "Cloud Security",
        date: "July 15, 2024",
        readTime: "10 min read",
        author: {
            name: "Marcus Vance",
            role: "Head of SOC",
            initial: "M"
        },
        content: [
            { type: 'paragraph', text: "CloudTrail is the 'black box' of your AWS environment. If an attacker gains access, CloudTrail is where the breadcrumbs are hidden. However, the volume of logs can be overwhelming without the right correlation rules." },
            { type: 'heading', text: "Anomalous Login Detection" },
            { type: 'paragraph', text: "Look for 'ConsoleLogin' events that occur without a preceding 'GetSessionToken' or 'AssumeRole' from a known IP range. Attackers often use stolen session cookies to bypass MFA." },
            { type: 'heading', text: "Privilege Escalation Patterns" },
            { type: 'paragraph', text: "One of the most critical events to monitor is 'CreatePolicyVersion'. An attacker with limited permissions might try to create a new version of an existing policy that gives them 'AdministratorAccess'." },
            { type: 'code', language: 'json', code: "{\n  \"eventSource\": \"iam.amazonaws.com\",\n  \"eventName\": \"CreatePolicyVersion\",\n  \"requestParameters\": {\n    \"policyArn\": \"arn:aws:iam::123456789012:policy/MyPolicy\",\n    \"setAsDefault\": true\n  }\n}" },
            { type: 'highlight', text: "Immediate alerts should be triggered if any user outside of the 'Cloud-Ops' group attempts to modify IAM policies." },
            { type: 'heading', text: "Best Practices for Cloud Visibility" },
            {
                type: 'list', items: [
                    "Enable CloudTrail in all regions.",
                    "Stream logs to a centralized, write-once S3 bucket.",
                    "Implement automated logic to detect 'StopLogging' events.",
                    "Correlate CloudTrail with VPC Flow Logs for network context."
                ]
            }
        ]
    },
    {
        slug: "bec-anatomy",
        title: "The Anatomy of a Business Email Compromise",
        excerpt: "A post-mortem of a $2M wire fraud incident. How the attackers bypassed MFA and why legacy protocols are the weakest link.",
        category: "SOC",
        date: "Sept 05, 2025",
        readTime: "7 min read",
        author: {
            name: "Sarah Jenkins",
            role: "Incident Response",
            initial: "S"
        },
        content: [
            { type: 'paragraph', text: "Business Email Compromise (BEC) remains one of the most financially damaging types of cybercrime. In this case study, we examine how a sophisticated threat actor defrauded a mid-sized corporation of $2.4 million." },
            { type: 'heading', text: "The Entry: AiTM Phishing" },
            { type: 'paragraph', text: "The attacker used an Adversary-in-the-Middle (AiTM) phishing kit. When the victim entered their credentials and MFA code on a fake login page, the attacker proxied the session cookie in real-time, effectively bypassing MFA." },
            { type: 'heading', text: "The Persistence: Legacy Protocols" },
            { type: 'paragraph', text: "Once the session was hijacked, the attacker enabled IMAP/SMTP on the mailbox. These legacy protocols often lack the same security controls as modern OAuth-based access, allowing the attacker to maintain access even after the user changed their password." },
            { type: 'highlight', text: "Legacy protocols like IMAP and POP3 are the 'backdoor' of modern email suites. Disable them immediately." },
            { type: 'heading', text: "The Payoff: Invoice Manipulation" },
            { type: 'paragraph', text: "The attacker sat dormant for 3 weeks, reading emails to understand the company's billing cycle. When a large invoice was due, they sent a modified version from the internal account, changing the banking details." },
            { type: 'heading', text: "Prevention Strategies" },
            {
                type: 'list', items: [
                    "Enforce FIDO2-based hardware security keys (no codes).",
                    "Disable all legacy authentication protocols (IMAP/POP/SMTP).",
                    "Implement 'External Sender' warnings for all incoming mail.",
                    "Establish strict out-of-band verification for all banking changes."
                ]
            }
        ]
    }
];
