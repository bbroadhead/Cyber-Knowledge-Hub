/* Original Security+ reference; source coverage not yet audited. */
const securityAcronyms=[
  [
    "3DES",
    "Triple Data Encryption Standard",
    "Legacy repeated DES construction.",
    "Deprecated encryption."
  ],
  [
    "AAA",
    "Authentication, Authorization and Accounting",
    "Verifies identity, grants permissions and records activity.",
    "RADIUS and TACACS+ provide centralized AAA."
  ],
  [
    "ABAC",
    "Attribute-Based Access Control",
    "Evaluates attributes of subject, resource and environment.",
    "Context-aware authorization."
  ],
  [
    "ACK",
    "Acknowledgment",
    "TCP flag acknowledging received data.",
    "TCP handshake and packet analysis."
  ],
  [
    "ACL",
    "Access Control List",
    "Rules permitting or denying access.",
    "Router packet filtering or filesystem permissions."
  ],
  [
    "AD",
    "Active Directory",
    "Microsoft directory service.",
    "Domain identities and Group Policy."
  ],
  [
    "AES",
    "Advanced Encryption Standard",
    "Symmetric block cipher.",
    "Encrypt disks and bulk data."
  ],
  [
    "AES128",
    "Advanced Encryption Standard 128-bit",
    "AES using a 128-bit key.",
    "Symmetric encryption."
  ],
  [
    "AES256",
    "Advanced Encryption Standard 256-bit",
    "AES using a 256-bit key.",
    "Symmetric encryption."
  ],
  [
    "AH",
    "Authentication Header",
    "IPsec protocol providing integrity and authentication without encryption.",
    "Contrast with ESP."
  ],
  [
    "AI",
    "Artificial Intelligence",
    "Computational systems performing tasks associated with intelligence.",
    "Security analytics and adversarial manipulation."
  ],
  [
    "ALE",
    "Annualized Loss Expectancy",
    "Expected annual monetary loss.",
    "SLE multiplied by ARO."
  ],
  [
    "AP",
    "Access Point",
    "Connects wireless clients to a network.",
    "Rogue AP and evil twin."
  ],
  [
    "API",
    "Application Programming Interface",
    "Defined interface for software interaction.",
    "Authentication and input validation."
  ],
  [
    "APK",
    "Android Package Kit",
    "Android application package format.",
    "Sideloading risks."
  ],
  [
    "APT",
    "Advanced Persistent Threat",
    "Long-running targeted intrusion campaign.",
    "Often associated with well-resourced adversaries."
  ],
  [
    "ARO",
    "Annualized Rate of Occurrence",
    "Expected incidents per year.",
    "Quantitative risk calculation."
  ],
  [
    "ARP",
    "Address Resolution Protocol",
    "Maps IPv4 addresses to local MAC addresses.",
    "ARP poisoning redirects local traffic."
  ],
  [
    "ASLR",
    "Address Space Layout Randomization",
    "Randomizes memory locations.",
    "Exploit mitigation."
  ],
  [
    "ATT&CK",
    "Adversarial Tactics, Techniques and Common Knowledge",
    "MITRE knowledge base of adversary behavior.",
    "Map detections to techniques."
  ],
  [
    "AUP",
    "Acceptable Use Policy",
    "Rules for appropriate use of resources.",
    "Employee security policy."
  ],
  [
    "AV",
    "Antivirus",
    "Detects and removes malicious software.",
    "Endpoint protection."
  ],
  [
    "BCP",
    "Business Continuity Plan",
    "Plan to sustain critical operations during disruption.",
    "Broader than disaster recovery."
  ],
  [
    "BEC",
    "Business Email Compromise",
    "Fraud using impersonated or compromised business email.",
    "Verify payment changes independently."
  ],
  [
    "BGP",
    "Border Gateway Protocol",
    "Routing protocol between autonomous systems.",
    "Route hijacking."
  ],
  [
    "BIA",
    "Business Impact Analysis",
    "Identifies disruption impacts and critical dependencies.",
    "Informs recovery priorities."
  ],
  [
    "BIOS",
    "Basic Input/Output System",
    "Legacy system startup firmware.",
    "Firmware security."
  ],
  [
    "BPA",
    "Business Partners Agreement",
    "Agreement defining business partner responsibilities.",
    "Third-party risk."
  ],
  [
    "BYOD",
    "Bring Your Own Device",
    "Personal devices used for work.",
    "MDM and separation of business data."
  ],
  [
    "C2",
    "Command and Control",
    "Communication used to direct compromised systems.",
    "Beaconing and threat hunting."
  ],
  [
    "CA",
    "Certificate Authority",
    "Issues and signs digital certificates.",
    "Trust chains in PKI."
  ],
  [
    "CASB",
    "Cloud Access Security Broker",
    "Enforces security policy for cloud usage.",
    "Shadow IT and DLP."
  ],
  [
    "CBC",
    "Cipher Block Chaining",
    "Block cipher mode chaining ciphertext blocks.",
    "Requires appropriate IV and integrity protection."
  ],
  [
    "CCPA",
    "California Consumer Privacy Act",
    "California consumer privacy law.",
    "Data access and deletion rights."
  ],
  [
    "CCTV",
    "Closed-Circuit Television",
    "Video surveillance system.",
    "Detective physical control."
  ],
  [
    "CEO",
    "Chief Executive Officer",
    "Senior executive responsible for organization leadership.",
    "Whaling target."
  ],
  [
    "CER",
    "Crossover Error Rate",
    "Point where biometric false acceptance and rejection rates coincide.",
    "Compare biometric systems."
  ],
  [
    "CERT",
    "Computer Emergency Response Team",
    "Team coordinating computer security incident response.",
    "Incident handling."
  ],
  [
    "CI/CD",
    "Continuous Integration and Continuous Delivery or Deployment",
    "Automated build, test and release workflows.",
    "Secure software supply chain."
  ],
  [
    "CIA",
    "Confidentiality, Integrity and Availability",
    "Three core information security objectives.",
    "Disclosure, modification and disruption respectively."
  ],
  [
    "CIO",
    "Chief Information Officer",
    "Executive overseeing information technology.",
    "Governance."
  ],
  [
    "CIPA",
    "Children's Internet Protection Act",
    "US law imposing internet safety requirements on certain schools and libraries.",
    "Content filtering."
  ],
  [
    "CIRT",
    "Computer Incident Response Team",
    "Team handling computer security incidents.",
    "Containment and recovery."
  ],
  [
    "CIS",
    "Center for Internet Security",
    "Publishes security benchmarks and controls.",
    "System hardening."
  ],
  [
    "CMDB",
    "Configuration Management Database",
    "Repository of configuration items and relationships.",
    "Asset and change management."
  ],
  [
    "CN",
    "Common Name",
    "Name attribute in a certificate or directory distinguished name.",
    "Modern TLS hostname checks use subject alternative names."
  ],
  [
    "COBO",
    "Corporate-Owned, Business-Only",
    "Employer-owned devices restricted to work use.",
    "Mobile deployment."
  ],
  [
    "COOP",
    "Continuity of Operations Plan",
    "Plan to sustain essential functions during disruption.",
    "Continuity planning."
  ],
  [
    "COPE",
    "Corporate-Owned, Personally Enabled",
    "Employer-owned device allowing personal use.",
    "Mobile deployment model."
  ],
  [
    "COPPA",
    "Children's Online Privacy Protection Act",
    "US law regulating certain online collection of children's personal information.",
    "Privacy compliance."
  ],
  [
    "CPU",
    "Central Processing Unit",
    "Processor executing instructions.",
    "Hardware vulnerabilities."
  ],
  [
    "CRL",
    "Certificate Revocation List",
    "Published list of revoked certificates.",
    "Check certificate validity."
  ],
  [
    "CSA",
    "Cloud Security Alliance",
    "Organization publishing cloud security guidance.",
    "Cloud governance."
  ],
  [
    "CSIRT",
    "Computer Security Incident Response Team",
    "Team coordinating security incident handling.",
    "Incident response."
  ],
  [
    "CSO",
    "Chief Security Officer",
    "Executive overseeing security.",
    "Governance responsibility."
  ],
  [
    "CSR",
    "Certificate Signing Request",
    "Request containing a public key and identity information.",
    "Submit to a CA for issuance."
  ],
  [
    "CSRF",
    "Cross-Site Request Forgery",
    "Induces a browser to submit an unwanted authenticated request.",
    "Anti-CSRF tokens."
  ],
  [
    "CVE",
    "Common Vulnerabilities and Exposures",
    "Identifiers for publicly disclosed vulnerabilities.",
    "Track a specific flaw."
  ],
  [
    "CVSS",
    "Common Vulnerability Scoring System",
    "Standardized vulnerability severity scoring.",
    "Prioritize alongside business risk."
  ],
  [
    "CYOD",
    "Choose Your Own Device",
    "Users select from approved devices.",
    "Controlled mobile deployment."
  ],
  [
    "DAC",
    "Discretionary Access Control",
    "Resource owners determine access.",
    "File owner permissions."
  ],
  [
    "DAST",
    "Dynamic Application Security Testing",
    "Tests a running application.",
    "Identify runtime vulnerabilities."
  ],
  [
    "DBMS",
    "Database Management System",
    "Software managing databases.",
    "SQL injection and access controls."
  ],
  [
    "DC",
    "Domain Controller",
    "Server providing domain authentication and directory services.",
    "Active Directory security."
  ],
  [
    "DDoS",
    "Distributed Denial of Service",
    "Multiple sources overwhelm a service.",
    "Availability attack."
  ],
  [
    "DEP",
    "Data Execution Prevention",
    "Prevents execution in designated memory regions.",
    "Exploit mitigation."
  ],
  [
    "DES",
    "Data Encryption Standard",
    "Obsolete symmetric cipher.",
    "Replace with AES."
  ],
  [
    "DGA",
    "Domain Generation Algorithm",
    "Algorithm generating domain names.",
    "Malware command-and-control resilience."
  ],
  [
    "DHCP",
    "Dynamic Host Configuration Protocol",
    "Automatically assigns network configuration.",
    "Rogue DHCP servers can redirect clients."
  ],
  [
    "DHE",
    "Diffie-Hellman Ephemeral",
    "Temporary Diffie-Hellman key agreement.",
    "Forward secrecy."
  ],
  [
    "DKIM",
    "DomainKeys Identified Mail",
    "Cryptographically signs email on behalf of a domain.",
    "Email authentication."
  ],
  [
    "DLL",
    "Dynamic-Link Library",
    "Shared executable code module.",
    "DLL hijacking risks."
  ],
  [
    "DLP",
    "Data Loss Prevention",
    "Detects or prevents unauthorized data disclosure.",
    "Block sensitive uploads."
  ],
  [
    "DMARC",
    "Domain-based Message Authentication, Reporting and Conformance",
    "Email policy and reporting using aligned SPF or DKIM.",
    "Reduce domain spoofing."
  ],
  [
    "DNS",
    "Domain Name System",
    "Resolves names and other resource records.",
    "Poisoning, tunneling and filtering."
  ],
  [
    "DNSBL",
    "Domain Name System Blocklist",
    "DNS-based reputation list.",
    "Email filtering."
  ],
  [
    "DNSSEC",
    "Domain Name System Security Extensions",
    "Authenticates DNS data using signatures.",
    "Integrity, not confidentiality."
  ],
  [
    "DoS",
    "Denial of Service",
    "Disrupts access to a service.",
    "Availability loss."
  ],
  [
    "DPP",
    "Device Provisioning Protocol",
    "Wi-Fi onboarding protocol using public-key mechanisms.",
    "Wi-Fi Easy Connect."
  ],
  [
    "DRP",
    "Disaster Recovery Plan",
    "Procedures to restore systems after disruption.",
    "Restore infrastructure and data."
  ],
  [
    "DSS",
    "Digital Signature Standard",
    "US standard specifying digital signature algorithms.",
    "Authenticity and integrity."
  ],
  [
    "DSS",
    "Data Security Standard",
    "Security requirements in PCI DSS context.",
    "Payment card protection."
  ],
  [
    "EAP",
    "Extensible Authentication Protocol",
    "Framework for network authentication methods.",
    "802.1X wireless or wired access."
  ],
  [
    "ECC",
    "Elliptic Curve Cryptography",
    "Public-key cryptography based on elliptic curves.",
    "Smaller keys for comparable security."
  ],
  [
    "ECDHE",
    "Elliptic Curve Diffie-Hellman Ephemeral",
    "Ephemeral elliptic-curve key agreement.",
    "TLS forward secrecy."
  ],
  [
    "EDR",
    "Endpoint Detection and Response",
    "Endpoint telemetry, detection and response.",
    "Investigate and isolate compromised hosts."
  ],
  [
    "EF",
    "Exposure Factor",
    "Fraction of asset value lost in an event.",
    "Quantitative risk calculation."
  ],
  [
    "EOL",
    "End of Life",
    "Stage when a product is retired or unsupported.",
    "Legacy vulnerability risk."
  ],
  [
    "ESI",
    "Electronically Stored Information",
    "Digital information relevant to legal or investigative processes.",
    "E-discovery."
  ],
  [
    "ESP",
    "Encapsulating Security Payload",
    "IPsec protocol providing confidentiality and optional integrity/authentication.",
    "VPN traffic protection."
  ],
  [
    "ETSI",
    "European Telecommunications Standards Institute",
    "Standards organization for telecommunications and related technology.",
    "IoT security standards."
  ],
  [
    "EXIF",
    "Exchangeable Image File Format",
    "Image metadata format.",
    "Photos may disclose location."
  ],
  [
    "FAR",
    "False Acceptance Rate",
    "Rate at which unauthorized biometric attempts are accepted.",
    "Biometric security."
  ],
  [
    "FDE",
    "Full Disk Encryption",
    "Encrypts entire storage volumes.",
    "Protect data on lost devices."
  ],
  [
    "FERPA",
    "Family Educational Rights and Privacy Act",
    "US law protecting education records.",
    "Student privacy."
  ],
  [
    "FIDO",
    "Fast Identity Online",
    "Standards for strong public-key authentication.",
    "Passkeys and security keys."
  ],
  [
    "FIPS",
    "Federal Information Processing Standards",
    "US federal information processing standards.",
    "FIPS 140 cryptographic module validation."
  ],
  [
    "FQDN",
    "Fully Qualified Domain Name",
    "Complete hierarchical DNS name.",
    "Certificate identity and DNS."
  ],
  [
    "FRR",
    "False Rejection Rate",
    "Rate at which legitimate biometric attempts are rejected.",
    "Biometric usability."
  ],
  [
    "FTP",
    "File Transfer Protocol",
    "Transfers files without inherent encryption.",
    "Prefer SFTP or FTPS."
  ],
  [
    "FTPS",
    "File Transfer Protocol Secure",
    "FTP protected with TLS.",
    "Different from SFTP."
  ],
  [
    "GCM",
    "Galois/Counter Mode",
    "Authenticated encryption mode.",
    "AES-GCM in TLS."
  ],
  [
    "GDPR",
    "General Data Protection Regulation",
    "European personal data protection law.",
    "Privacy rights and breach obligations."
  ],
  [
    "GPG",
    "GNU Privacy Guard",
    "Open-source OpenPGP implementation.",
    "File encryption and signatures."
  ],
  [
    "GPO",
    "Group Policy Object",
    "Windows centralized configuration policy.",
    "Enforce security baselines."
  ],
  [
    "GPS",
    "Global Positioning System",
    "Satellite positioning system.",
    "Geofencing and device location."
  ],
  [
    "GRC",
    "Governance, Risk and Compliance",
    "Coordinated management of oversight, risk and obligations.",
    "Security program management."
  ],
  [
    "GUI",
    "Graphical User Interface",
    "Visual interface for interacting with software.",
    "Administrative tools."
  ],
  [
    "HA",
    "High Availability",
    "Design minimizing service downtime.",
    "Redundancy and failover."
  ],
  [
    "HIDS",
    "Host-based Intrusion Detection System",
    "Detects suspicious activity on a host.",
    "Monitor files and logs."
  ],
  [
    "HIPAA",
    "Health Insurance Portability and Accountability Act",
    "US law governing protected health information among other matters.",
    "Healthcare privacy and security."
  ],
  [
    "HIPS",
    "Host-based Intrusion Prevention System",
    "Blocks suspicious activity on a host.",
    "Endpoint prevention."
  ],
  [
    "HMAC",
    "Hash-based Message Authentication Code",
    "Keyed integrity and authenticity check.",
    "Verify messages with a shared secret."
  ],
  [
    "HOTP",
    "HMAC-Based One-Time Password",
    "OTP derived from a counter and shared secret.",
    "Hardware or software tokens."
  ],
  [
    "HSM",
    "Hardware Security Module",
    "Protected hardware for cryptographic keys and operations.",
    "CA key protection."
  ],
  [
    "HTML5",
    "Hypertext Markup Language 5",
    "Web document markup standard.",
    "Browser application security."
  ],
  [
    "HTTP",
    "Hypertext Transfer Protocol",
    "Web application communication protocol.",
    "Cleartext unless protected by TLS."
  ],
  [
    "HTTPS",
    "Hypertext Transfer Protocol Secure",
    "HTTP over TLS.",
    "Protect web traffic."
  ],
  [
    "I2P",
    "Invisible Internet Project",
    "Privacy-oriented overlay network.",
    "Anonymity technologies."
  ],
  [
    "IaaS",
    "Infrastructure as a Service",
    "Cloud virtual infrastructure.",
    "Customer generally manages guest OS."
  ],
  [
    "IaC",
    "Infrastructure as Code",
    "Defines infrastructure in machine-readable configuration.",
    "Repeatable secure deployments."
  ],
  [
    "IAM",
    "Identity and Access Management",
    "Manages identities and permissions.",
    "Provisioning and least privilege."
  ],
  [
    "ICMP",
    "Internet Control Message Protocol",
    "Network diagnostics and error reporting.",
    "Ping and filtering."
  ],
  [
    "ICS",
    "Industrial Control System",
    "Controls industrial processes.",
    "Segmentation and safety."
  ],
  [
    "IDS",
    "Intrusion Detection System",
    "Detects and alerts on suspicious activity.",
    "Usually does not block inline."
  ],
  [
    "IEEE",
    "Institute of Electrical and Electronics Engineers",
    "Professional and standards organization.",
    "802.1X and 802.11."
  ],
  [
    "IKE",
    "Internet Key Exchange",
    "Negotiates IPsec security associations and keys.",
    "VPN establishment."
  ],
  [
    "IMAP",
    "Internet Message Access Protocol",
    "Accesses mail stored on a server.",
    "Use TLS for protection."
  ],
  [
    "IMAPS",
    "Internet Message Access Protocol Secure",
    "IMAP over TLS.",
    "Secure mailbox access."
  ],
  [
    "IoC",
    "Indicator of Compromise",
    "Evidence suggesting compromise.",
    "Malicious hashes or domains."
  ],
  [
    "IoT",
    "Internet of Things",
    "Network-connected embedded devices.",
    "Default credentials and patching risks."
  ],
  [
    "IP",
    "Internet Protocol",
    "Network-layer addressing and delivery.",
    "Packet routing."
  ],
  [
    "IPFIX",
    "Internet Protocol Flow Information Export",
    "Standard for exporting network flow records.",
    "Traffic analysis."
  ],
  [
    "IPS",
    "Intrusion Prevention System",
    "Detects and blocks suspicious traffic.",
    "Inline network protection."
  ],
  [
    "IPsec",
    "Internet Protocol Security",
    "Protects IP traffic cryptographically.",
    "Site-to-site VPN."
  ],
  [
    "IR",
    "Incident Response",
    "Process for handling security incidents.",
    "Containment, eradication and recovery."
  ],
  [
    "IRP",
    "Incident Response Plan",
    "Documented procedures for handling incidents.",
    "Roles and escalation."
  ],
  [
    "ISA",
    "Interconnection Security Agreement",
    "Defines security requirements for interconnected systems.",
    "Third-party connectivity."
  ],
  [
    "ISO",
    "International Organization for Standardization",
    "International standards organization; ISO is its universal short name.",
    "ISO/IEC 27001."
  ],
  [
    "ISP",
    "Internet Service Provider",
    "Organization providing internet connectivity.",
    "External network dependency."
  ],
  [
    "ISSO",
    "Information Systems Security Officer",
    "Role overseeing information system security.",
    "Compliance and authorization."
  ],
  [
    "IT",
    "Information Technology",
    "Computing and information systems.",
    "Contrast with OT."
  ],
  [
    "IV",
    "Initialization Vector",
    "Input used to initialize a cryptographic mode.",
    "Uniqueness or unpredictability depends on mode."
  ],
  [
    "JRE",
    "Java Runtime Environment",
    "Runtime for Java applications.",
    "Patch vulnerable runtimes."
  ],
  [
    "JSON",
    "JavaScript Object Notation",
    "Structured data interchange format.",
    "API payloads."
  ],
  [
    "JWT",
    "JSON Web Token",
    "Compact claims token that may be signed or encrypted.",
    "API authentication and authorization."
  ],
  [
    "KDC",
    "Key Distribution Center",
    "Kerberos service issuing tickets.",
    "Centralized authentication."
  ],
  [
    "KMIP",
    "Key Management Interoperability Protocol",
    "Standard for communicating with key management systems.",
    "Centralized cryptographic key lifecycle."
  ],
  [
    "KPI",
    "Key Performance Indicator",
    "Metric tracking performance against objectives.",
    "Security program measurement."
  ],
  [
    "KRI",
    "Key Risk Indicator",
    "Metric signaling changing risk exposure.",
    "Governance monitoring."
  ],
  [
    "LAN",
    "Local Area Network",
    "Network within a limited area.",
    "Segmentation and access controls."
  ],
  [
    "LDAP",
    "Lightweight Directory Access Protocol",
    "Queries and manages directory services.",
    "Centralized identity lookup."
  ],
  [
    "MAC",
    "Mandatory Access Control",
    "Access enforced by centrally defined labels.",
    "Classified information systems."
  ],
  [
    "MAC",
    "Media Access Control",
    "Link-layer addressing and access mechanisms.",
    "MAC spoofing or filtering."
  ],
  [
    "MAC",
    "Message Authentication Code",
    "Keyed message integrity and authenticity value.",
    "Cryptographic verification."
  ],
  [
    "MD5",
    "Message Digest 5",
    "Broken collision-resistant hash function.",
    "Avoid for security integrity."
  ],
  [
    "MDM",
    "Mobile Device Management",
    "Centralized management of mobile devices.",
    "Remote wipe and policy enforcement."
  ],
  [
    "MDR",
    "Managed Detection and Response",
    "Outsourced threat detection and response.",
    "SOC support."
  ],
  [
    "MFA",
    "Multifactor Authentication",
    "Authentication using distinct factor categories.",
    "Password plus hardware token."
  ],
  [
    "MIME",
    "Multipurpose Internet Mail Extensions",
    "Standard extending email content formats.",
    "Attachments and S/MIME."
  ],
  [
    "MITM",
    "Man-in-the-Middle",
    "Interception or alteration between communicating parties.",
    "On-path attacks."
  ],
  [
    "ML",
    "Machine Learning",
    "Algorithms learning patterns from data.",
    "Anomaly detection."
  ],
  [
    "MOA",
    "Memorandum of Agreement",
    "Document recording agreed responsibilities.",
    "Third-party agreements."
  ],
  [
    "MOU",
    "Memorandum of Understanding",
    "Documents mutual understanding between parties.",
    "Third-party governance."
  ],
  [
    "MSA",
    "Master Service Agreement",
    "Umbrella contract for service relationships.",
    "Vendor governance."
  ],
  [
    "MSP",
    "Managed Service Provider",
    "External provider managing IT services.",
    "Third-party risk."
  ],
  [
    "MSSP",
    "Managed Security Service Provider",
    "External provider operating security services.",
    "Outsourced monitoring."
  ],
  [
    "MTBF",
    "Mean Time Between Failures",
    "Average operating time between failures.",
    "Reliability planning."
  ],
  [
    "MTD",
    "Maximum Tolerable Downtime",
    "Longest disruption an organization can tolerate.",
    "Business impact analysis."
  ],
  [
    "MTTR",
    "Mean Time to Repair",
    "Average time to restore or repair a failed system.",
    "Operational recovery metric."
  ],
  [
    "MX",
    "Mail Exchange",
    "DNS record identifying mail servers.",
    "Email routing."
  ],
  [
    "NAC",
    "Network Access Control",
    "Controls network admission based on identity or posture.",
    "Quarantine noncompliant endpoints."
  ],
  [
    "NAS",
    "Network Attached Storage",
    "Network-accessible file storage.",
    "Secure backups and permissions."
  ],
  [
    "NAT",
    "Network Address Translation",
    "Translates IP addresses.",
    "Private-to-public address mapping."
  ],
  [
    "NBAD",
    "Network Behavior Anomaly Detection",
    "Detects deviations from normal network activity.",
    "Identify unusual flows."
  ],
  [
    "NDA",
    "Non-Disclosure Agreement",
    "Contract restricting disclosure.",
    "Protect confidential information."
  ],
  [
    "NERC",
    "North American Electric Reliability Corporation",
    "Organization establishing bulk power reliability standards.",
    "Critical infrastructure compliance."
  ],
  [
    "NFC",
    "Near Field Communication",
    "Short-range wireless communication.",
    "Contactless credentials."
  ],
  [
    "NGFW",
    "Next-Generation Firewall",
    "Firewall incorporating application-aware inspection and additional controls.",
    "Network threat prevention."
  ],
  [
    "NIDS",
    "Network Intrusion Detection System",
    "Monitors network traffic for suspicious activity.",
    "Passive network sensors."
  ],
  [
    "NIST",
    "National Institute of Standards and Technology",
    "Publishes cybersecurity standards and guidance.",
    "Risk and incident response frameworks."
  ],
  [
    "NTLM",
    "New Technology LAN Manager",
    "Legacy Windows authentication protocol family.",
    "Prefer modern authentication where possible."
  ],
  [
    "NTP",
    "Network Time Protocol",
    "Synchronizes clocks.",
    "Accurate log correlation."
  ],
  [
    "NVD",
    "National Vulnerability Database",
    "US repository of vulnerability information.",
    "CVE enrichment and CVSS."
  ],
  [
    "OAuth",
    "Open Authorization",
    "Delegated authorization framework; name commonly expanded this way.",
    "Grant limited application access."
  ],
  [
    "OCSP",
    "Online Certificate Status Protocol",
    "Queries certificate revocation status.",
    "Alternative to downloading CRLs."
  ],
  [
    "OIDC",
    "OpenID Connect",
    "Identity layer over OAuth 2.0.",
    "Federated authentication."
  ],
  [
    "OOB",
    "Out of Band",
    "Communication through a separate channel.",
    "Independent verification or management."
  ],
  [
    "OS",
    "Operating System",
    "Manages hardware and application execution.",
    "Hardening and patching."
  ],
  [
    "OSI",
    "Open Systems Interconnection",
    "Seven-layer networking reference model.",
    "Locate controls by network layer."
  ],
  [
    "OSINT",
    "Open-source Intelligence",
    "Intelligence derived from publicly available sources.",
    "Reconnaissance and threat intelligence."
  ],
  [
    "OT",
    "Operational Technology",
    "Technology controlling physical processes.",
    "Industrial availability and safety."
  ],
  [
    "OTP",
    "One-Time Password",
    "Authentication secret valid for one use or short interval.",
    "Authenticator codes."
  ],
  [
    "OU",
    "Organizational Unit",
    "Directory container for organizing objects.",
    "Group Policy scope."
  ],
  [
    "OVAL",
    "Open Vulnerability and Assessment Language",
    "Machine-readable language for system assessment.",
    "SCAP component."
  ],
  [
    "P2P",
    "Peer to Peer",
    "Network model where peers communicate directly.",
    "Unmanaged file sharing."
  ],
  [
    "PaaS",
    "Platform as a Service",
    "Managed application runtime and platform.",
    "Customer manages application and data."
  ],
  [
    "PAM",
    "Privileged Access Management",
    "Controls and monitors elevated access.",
    "Vault and rotate administrator credentials."
  ],
  [
    "PAM",
    "Pluggable Authentication Modules",
    "Modular authentication framework on Unix-like systems.",
    "Linux authentication policy."
  ],
  [
    "PBQ",
    "Performance-Based Question",
    "Exam task requiring practical application.",
    "Match controls or analyze logs."
  ],
  [
    "PCI",
    "Payment Card Industry",
    "Payment card industry context.",
    "PCI DSS compliance."
  ],
  [
    "PCI DSS",
    "Payment Card Industry Data Security Standard",
    "Security requirements for payment card data.",
    "Cardholder data environment."
  ],
  [
    "PEM",
    "Privacy-Enhanced Mail",
    "Common text encoding format for cryptographic objects.",
    "Certificates and keys."
  ],
  [
    "PFS",
    "Perfect Forward Secrecy",
    "Past session keys remain protected if long-term keys are compromised.",
    "Ephemeral key exchange."
  ],
  [
    "PGP",
    "Pretty Good Privacy",
    "Public-key and symmetric message protection system.",
    "Email and file encryption."
  ],
  [
    "PHI",
    "Protected Health Information",
    "Individually identifiable health information subject to HIPAA rules.",
    "Healthcare data classification."
  ],
  [
    "PII",
    "Personally Identifiable Information",
    "Information that identifies a person.",
    "Privacy and data classification."
  ],
  [
    "PIN",
    "Personal Identification Number",
    "Numeric authentication secret.",
    "Something you know."
  ],
  [
    "PKCS",
    "Public-Key Cryptography Standards",
    "Family of public-key cryptography specifications.",
    "Key and certificate formats."
  ],
  [
    "PKI",
    "Public Key Infrastructure",
    "System of certificates, keys and trust authorities.",
    "Certificate-based authentication."
  ],
  [
    "PKIX",
    "Public Key Infrastructure X.509",
    "Standards framework for X.509-based PKI.",
    "Certificate validation."
  ],
  [
    "PLC",
    "Programmable Logic Controller",
    "Industrial controller executing automation logic.",
    "ICS safety and segmentation."
  ],
  [
    "PoC",
    "Proof of Concept",
    "Demonstration that a concept or vulnerability works.",
    "Validate findings safely."
  ],
  [
    "POP",
    "Post Office Protocol",
    "Email retrieval protocol.",
    "Prefer protected connections."
  ],
  [
    "PSK",
    "Pre-Shared Key",
    "Shared secret established before communication.",
    "Personal Wi-Fi authentication."
  ],
  [
    "PTR",
    "Pointer",
    "DNS record commonly used for reverse lookup.",
    "Mail server validation."
  ],
  [
    "PUP",
    "Potentially Unwanted Program",
    "Software that may be undesirable or risky.",
    "Endpoint hygiene."
  ],
  [
    "RADIUS",
    "Remote Authentication Dial-In User Service",
    "Centralized network AAA protocol.",
    "802.1X network access."
  ],
  [
    "RAID",
    "Redundant Array of Independent Disks",
    "Combines disks for performance or redundancy.",
    "Not a substitute for backups."
  ],
  [
    "RAM",
    "Random Access Memory",
    "Volatile working memory.",
    "Collect before shutdown during forensics."
  ],
  [
    "RAT",
    "Remote Access Trojan",
    "Malware enabling remote control.",
    "Unauthorized endpoint access."
  ],
  [
    "RBAC",
    "Role-Based Access Control",
    "Permissions assigned through job roles.",
    "Simplifies access provisioning."
  ],
  [
    "RCE",
    "Remote Code Execution",
    "Execution of code on a remote target.",
    "Critical vulnerability impact."
  ],
  [
    "RDP",
    "Remote Desktop Protocol",
    "Remote graphical desktop access protocol.",
    "Restrict exposure and require strong authentication."
  ],
  [
    "REST",
    "Representational State Transfer",
    "Architectural style for networked APIs.",
    "API access control."
  ],
  [
    "RFID",
    "Radio Frequency Identification",
    "Radio-based identification tags.",
    "Physical access badges."
  ],
  [
    "RPO",
    "Recovery Point Objective",
    "Maximum tolerable data loss expressed in time.",
    "Backup frequency."
  ],
  [
    "RSA",
    "Rivest, Shamir and Adleman",
    "Public-key algorithm named for its inventors.",
    "Encryption and digital signatures."
  ],
  [
    "RTO",
    "Recovery Time Objective",
    "Target time to restore service.",
    "Disaster recovery planning."
  ],
  [
    "RTOS",
    "Real-Time Operating System",
    "Operating system designed for predictable timing.",
    "Embedded and industrial systems."
  ],
  [
    "S/MIME",
    "Secure/Multipurpose Internet Mail Extensions",
    "Certificate-based email signing and encryption.",
    "Protect message contents."
  ],
  [
    "SA",
    "Security Association",
    "Agreed security parameters for protected communication.",
    "IPsec negotiation."
  ],
  [
    "SaaS",
    "Software as a Service",
    "Provider-hosted application.",
    "Customer manages users and data access."
  ],
  [
    "SAE",
    "Simultaneous Authentication of Equals",
    "Password-authenticated key exchange used by WPA3-Personal.",
    "Resists offline password guessing."
  ],
  [
    "SAML",
    "Security Assertion Markup Language",
    "XML-based identity federation standard.",
    "Enterprise single sign-on."
  ],
  [
    "SAN",
    "Storage Area Network",
    "Dedicated block-storage network.",
    "Storage access isolation."
  ],
  [
    "SASE",
    "Secure Access Service Edge",
    "Combines network connectivity and cloud-delivered security.",
    "Distributed workforce access."
  ],
  [
    "SAST",
    "Static Application Security Testing",
    "Analyzes code without executing it.",
    "Find coding weaknesses early."
  ],
  [
    "SBOM",
    "Software Bill of Materials",
    "Inventory of software components.",
    "Dependency and supply-chain risk."
  ],
  [
    "SCADA",
    "Supervisory Control and Data Acquisition",
    "Industrial monitoring and supervisory control.",
    "Critical infrastructure."
  ],
  [
    "SCAP",
    "Security Content Automation Protocol",
    "Standards for automated security configuration and assessment.",
    "Baseline compliance scanning."
  ],
  [
    "SD-WAN",
    "Software-Defined Wide Area Network",
    "Software-managed WAN connectivity.",
    "Branch networking and policy."
  ],
  [
    "SDLC",
    "Software Development Life Cycle",
    "Stages of software development and maintenance.",
    "Integrate security throughout."
  ],
  [
    "SDN",
    "Software-Defined Networking",
    "Separates network control from forwarding.",
    "Centralized policy."
  ],
  [
    "SFTP",
    "SSH File Transfer Protocol",
    "File transfer over SSH.",
    "Secure alternative to FTP."
  ],
  [
    "SHA",
    "Secure Hash Algorithm",
    "Family of cryptographic hash functions.",
    "Integrity checks."
  ],
  [
    "SHA256",
    "Secure Hash Algorithm 256-bit",
    "SHA-2 hash function producing a 256-bit digest.",
    "Integrity verification."
  ],
  [
    "SID",
    "Security Identifier",
    "Windows identifier for a security principal.",
    "Access control and accounts."
  ],
  [
    "SIEM",
    "Security Information and Event Management",
    "Centralizes and correlates security events.",
    "Alert triage and investigation."
  ],
  [
    "SIP",
    "Session Initiation Protocol",
    "Establishes multimedia sessions.",
    "VoIP signaling."
  ],
  [
    "SLA",
    "Service Level Agreement",
    "Contractual service performance commitments.",
    "Availability and response targets."
  ],
  [
    "SLE",
    "Single Loss Expectancy",
    "Expected monetary loss per event.",
    "Asset value multiplied by exposure factor."
  ],
  [
    "SMS",
    "Short Message Service",
    "Mobile text messaging.",
    "OTP delivery vulnerable to interception or SIM swapping."
  ],
  [
    "SMTP",
    "Simple Mail Transfer Protocol",
    "Transfers email between systems.",
    "Open relay and email security."
  ],
  [
    "SMTPS",
    "Simple Mail Transfer Protocol Secure",
    "SMTP protected by implicit TLS.",
    "Secure mail submission."
  ],
  [
    "SNMP",
    "Simple Network Management Protocol",
    "Monitors and manages network devices.",
    "Prefer authenticated encrypted SNMPv3."
  ],
  [
    "SOAP",
    "Simple Object Access Protocol",
    "XML-based messaging protocol.",
    "Web services security."
  ],
  [
    "SOAR",
    "Security Orchestration, Automation and Response",
    "Coordinates automated security workflows.",
    "Incident response playbooks."
  ],
  [
    "SOC",
    "Security Operations Center",
    "Team or facility monitoring and responding to threats.",
    "Alert triage."
  ],
  [
    "SOHO",
    "Small Office/Home Office",
    "Small-scale office network environment.",
    "Router hardening."
  ],
  [
    "SOP",
    "Standard Operating Procedure",
    "Documented repeatable process.",
    "Operational consistency."
  ],
  [
    "SOW",
    "Statement of Work",
    "Defines work scope and deliverables.",
    "Vendor agreements."
  ],
  [
    "SPAN",
    "Switched Port Analyzer",
    "Switch feature mirroring traffic to a monitoring port.",
    "Network IDS visibility."
  ],
  [
    "SPF",
    "Sender Policy Framework",
    "DNS policy identifying authorized sending hosts.",
    "Email spoofing prevention."
  ],
  [
    "SPN",
    "Service Principal Name",
    "Identifier for a Kerberos service instance.",
    "Service authentication."
  ],
  [
    "SQL",
    "Structured Query Language",
    "Language for relational database queries.",
    "SQL injection alters query behavior."
  ],
  [
    "SSH",
    "Secure Shell",
    "Encrypted remote access protocol.",
    "Secure administration."
  ],
  [
    "SSID",
    "Service Set Identifier",
    "Wireless network name.",
    "Evil twin attacks."
  ],
  [
    "SSL",
    "Secure Sockets Layer",
    "Obsolete predecessor to TLS.",
    "Replace legacy SSL."
  ],
  [
    "SSO",
    "Single Sign-On",
    "One authentication session accesses multiple services.",
    "Identity federation."
  ],
  [
    "SSRF",
    "Server-Side Request Forgery",
    "Induces a server to make unintended requests.",
    "Restrict access to internal services and metadata."
  ],
  [
    "STIG",
    "Security Technical Implementation Guide",
    "DISA secure configuration guidance.",
    "DoD system hardening."
  ],
  [
    "SYN",
    "Synchronize",
    "TCP flag initiating sequence-number synchronization.",
    "TCP handshake and SYN floods."
  ],
  [
    "TACACS+",
    "Terminal Access Controller Access-Control System Plus",
    "Centralized AAA protocol with separate functions.",
    "Network device administration."
  ],
  [
    "TAP",
    "Test Access Point",
    "Device or mechanism copying network traffic for monitoring.",
    "Passive network visibility."
  ],
  [
    "TCP",
    "Transmission Control Protocol",
    "Reliable connection-oriented transport.",
    "Stateful firewall rules."
  ],
  [
    "TGT",
    "Ticket-Granting Ticket",
    "Kerberos ticket used to request service tickets.",
    "Single sign-on."
  ],
  [
    "TLS",
    "Transport Layer Security",
    "Cryptographic protection for communications.",
    "HTTPS and secure email."
  ],
  [
    "TOCTOU",
    "Time of Check to Time of Use",
    "Race condition between validation and subsequent use.",
    "Avoid non-atomic security checks."
  ],
  [
    "Tor",
    "The Onion Router",
    "Anonymity network using layered routing.",
    "Privacy and threat intelligence."
  ],
  [
    "TOTP",
    "Time-Based One-Time Password",
    "OTP derived from time and shared secret.",
    "Authenticator applications."
  ],
  [
    "TPM",
    "Trusted Platform Module",
    "Hardware-backed cryptographic and platform trust functions.",
    "Measured boot and disk encryption."
  ],
  [
    "TTP",
    "Tactics, Techniques and Procedures",
    "Patterns describing adversary behavior.",
    "Threat intelligence and detection."
  ],
  [
    "TXT",
    "Text",
    "DNS record containing text data.",
    "SPF and domain verification."
  ],
  [
    "U2F",
    "Universal Second Factor",
    "Public-key second-factor authentication standard.",
    "Phishing-resistant hardware keys."
  ],
  [
    "UAC",
    "User Account Control",
    "Windows elevation control.",
    "Limit administrative execution."
  ],
  [
    "UAT",
    "User Acceptance Testing",
    "Users validate a system against requirements.",
    "Change management."
  ],
  [
    "UAV",
    "Unmanned Aerial Vehicle",
    "Aircraft operating without onboard pilot.",
    "Physical security and surveillance."
  ],
  [
    "UBA",
    "User Behavior Analytics",
    "Analyzes user activity for anomalies.",
    "Compromised accounts."
  ],
  [
    "UDP",
    "User Datagram Protocol",
    "Connectionless transport protocol.",
    "DNS and real-time traffic."
  ],
  [
    "UEBA",
    "User and Entity Behavior Analytics",
    "Analyzes behavior to identify anomalies.",
    "Insider threats and compromised accounts."
  ],
  [
    "UEFI",
    "Unified Extensible Firmware Interface",
    "Modern firmware interface.",
    "Secure Boot."
  ],
  [
    "UPS",
    "Uninterruptible Power Supply",
    "Provides temporary backup power.",
    "Availability and graceful shutdown."
  ],
  [
    "URI",
    "Uniform Resource Identifier",
    "Identifier for a resource.",
    "Web application security."
  ],
  [
    "URL",
    "Uniform Resource Locator",
    "Address of a resource.",
    "Phishing and web filtering."
  ],
  [
    "USB",
    "Universal Serial Bus",
    "Peripheral connection standard.",
    "Removable media risks."
  ],
  [
    "UTF",
    "Unicode Transformation Format",
    "Encoding family for Unicode text.",
    "Input handling and canonicalization."
  ],
  [
    "UTM",
    "Unified Threat Management",
    "Combines multiple network security functions.",
    "Integrated firewall and filtering."
  ],
  [
    "VDI",
    "Virtual Desktop Infrastructure",
    "Centralized hosted desktops.",
    "Remote access and data isolation."
  ],
  [
    "VLAN",
    "Virtual Local Area Network",
    "Logical link-layer network segmentation.",
    "Separate trust zones."
  ],
  [
    "VM",
    "Virtual Machine",
    "Software-defined computer instance.",
    "Hypervisor isolation."
  ],
  [
    "VoIP",
    "Voice over Internet Protocol",
    "Voice communication over IP networks.",
    "Vishing and voice security."
  ],
  [
    "VPC",
    "Virtual Private Cloud",
    "Logically isolated cloud network.",
    "Cloud segmentation."
  ],
  [
    "VPN",
    "Virtual Private Network",
    "Protected logical network connection.",
    "Remote access and site-to-site tunnels."
  ],
  [
    "WAF",
    "Web Application Firewall",
    "Filters web application traffic.",
    "Mitigates common web attacks."
  ],
  [
    "WAN",
    "Wide Area Network",
    "Network spanning geographically separated locations.",
    "Branch connectivity."
  ],
  [
    "WAP",
    "Wireless Access Point",
    "Device providing wireless network access.",
    "Secure wireless configuration."
  ],
  [
    "WEP",
    "Wired Equivalent Privacy",
    "Obsolete wireless encryption.",
    "Insecure legacy Wi-Fi."
  ],
  [
    "WLAN",
    "Wireless Local Area Network",
    "Local wireless network.",
    "Wireless access controls."
  ],
  [
    "WMI",
    "Windows Management Instrumentation",
    "Windows management and instrumentation framework.",
    "Administration and suspicious activity monitoring."
  ],
  [
    "WPA",
    "Wi-Fi Protected Access",
    "Wireless security protocol family.",
    "Prefer modern WPA3 where supported."
  ],
  [
    "WPA2",
    "Wi-Fi Protected Access 2",
    "Wireless security generation commonly using AES-CCMP.",
    "Prefer WPA3 when supported."
  ],
  [
    "WPA3",
    "Wi-Fi Protected Access 3",
    "Modern wireless security generation.",
    "SAE in personal mode."
  ],
  [
    "WPS",
    "Wi-Fi Protected Setup",
    "Simplifies wireless enrollment.",
    "PIN-based enrollment risks."
  ],
  [
    "XCCDF",
    "Extensible Configuration Checklist Description Format",
    "Machine-readable security checklist format.",
    "SCAP compliance assessment."
  ],
  [
    "XDR",
    "Extended Detection and Response",
    "Correlates detection and response across security layers.",
    "Combine endpoint and network telemetry."
  ],
  [
    "XML",
    "Extensible Markup Language",
    "Structured markup format.",
    "SAML and XML parsing risks."
  ],
  [
    "XSRF",
    "Cross-Site Request Forgery",
    "Alternate abbreviation for CSRF.",
    "Unwanted authenticated browser requests."
  ],
  [
    "XSS",
    "Cross-Site Scripting",
    "Injection of script into web content.",
    "Output encoding and content security policy."
  ],
  [
    "XXE",
    "XML External Entity",
    "XML parsing vulnerability involving external entities.",
    "Disable unsafe external entity processing."
  ]
];
function renderAcronyms(){return '<h1>Acronym reference</h1><div class="card"><p class="muted">Security+ SY0-701 reference. Compared with indexed lesson slides and Messer question bank; full PDF coverage is not yet verified. Multiple meanings are listed separately.</p><label for="acronym-search">Search acronyms, names, meanings and context</label><input id="acronym-search" type="search" placeholder="e.g. RPO, encryption" oninput="filterAcronyms(this.value)" style="width:100%"><p id="acronym-count" aria-live="polite">'+securityAcronyms.length+' entries</p><div id="acronym-results">'+acronymCards(securityAcronyms)+'</div></div>'} function acronymCards(rows){return rows.map(r=>'<details class="topic"><summary><strong>'+esc(r[0])+'</strong> — '+esc(r[1])+'</summary><p><strong>Meaning:</strong> '+esc(r[2])+'</p><p><strong>Context:</strong> '+esc(r[3])+'</p></details>').join('')||'<p>No matching acronyms.</p>'} function filterAcronyms(value){const q=value.trim().toLowerCase();const rows=securityAcronyms.filter(r=>r.join(" ").toLowerCase().includes(q));document.getElementById("acronym-count").textContent=rows.length+" entries";document.getElementById("acronym-results").innerHTML=acronymCards(rows)}
