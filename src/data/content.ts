export const personalInfo = {
  name: 'Sauraj Kumar Singh',
  handle: 'ksauraj',
  role: 'DevOps / Site Reliability Engineer',
  email: 'ksauraj1@gmail.com',
  location: 'Noida, India',
  logoName: 'Sauraj/>',
  logoSub: 'DevOps Engineer',
  mbti: {
    type: 'INTP',
    description: 'Introverted, Intuitive, Thinking, Perceiving'
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/ksauraj' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/sauraj-kumar-singh-807295226' },
    { label: 'Telegram', href: 'https://ksauraj.t.me' },
    { label: 'Twitter', href: 'https://twitter.com/k_sauraj' },
    { label: 'Instagram', href: 'https://instagram.com/ksauraj__' },
    { label: 'GitLab', href: 'https://gitlab.com/ksauraj' },
    { label: 'YouTube', href: 'https://www.youtube.com/c/SaurajGaming' },
    { label: 'Website', href: 'https://ksauraj.eu.org' }
  ]
}

// Animation Configurations
export const animationConfig = {
  // Centralized duration in milliseconds for the stats counting animation.
  // Set to a lower number (e.g., 1500) to speed up, or a higher number (e.g., 2500) to slow down.
  statsDuration: 2000,
  socials: {
    layoutRadius: 250,           // Base radius / spacing for initial layouts
    maxConnectionDist: 320,      // Max distance (in px) between nodes to draw connecting lines
    maxSimultaneousGlows: 4,     // Maximum number of lines that can glow randomly at once (n/2)
    glowSpawnProbability: 0.03,  // Probability per frame of spawning a new random line glow
    baseLineOpacity: 0.08,       // Base opacity of the static connection lines
    mouseSegmentThreshold: 150,  // Distance (in px) from cursor to line segment to activate it
    mouseGlowIntensity: 0.40,    // Extra line opacity added when cursor is near
    randomGlowIntensity: 0.45,   // Extra line opacity added during a random line glow
  }
}

export const heroPhrases = [
  '> Main character energy, but in the terminal',
  '> Deploying on Fridays, unbothered',
  '> Pipelines that ship while I sleep',
  '> Uptime is my love language',
  '> Dashboards that snitch before users do',
  '> Rooting phones before it was cool',
  '> If I do it twice, I automate it'
]
export const aboutContent = {
  bio: "Most of my job is making sure nothing interesting happens at 3 AM. Self-healing clusters, deploys that don't need a prayer, CI/CD pipelines that ship while I'm asleep. I write monitoring so good it catches fires before your users even smell smoke. Open source contributor, professional automator of things that shouldn't need a human.",
  education: {
    degree: 'Bachelor of Technology (B.Tech.)',
    major: 'Information Technology',
    institution: 'AKTU',
    period: '2023 - 2027'
  },
  stats: [
    { value: 2, label: 'Yrs Open Source', suffix: '+' },
    { value: 2, label: 'Internships', suffix: '' },
    { value: 20, label: 'Projects', suffix: '+' },
    { value: 40, label: 'Cloud Tools', suffix: '+' }
  ]
}

export const skills = {
  'Languages': ['Go', 'Python', 'Bash', 'C', 'JavaScript', 'SQL', 'YAML', 'HTML/CSS'],
  'DevOps': ['Kubernetes', 'Docker', 'Helm', 'Kustomize', 'Argo CD', 'GitHub Actions', 'GitLab CI', 'Terraform', 'Ansible', 'Renovate', 'Docker Compose', 'CI/CD Pipelines', 'Infrastructure as Code (IaC)'],
  'Cloud': ['AWS (EC2, S3, ECS, Fargate, IAM, ALB, Auto Scaling, CloudFront, CloudWatch)', 'Azure (AKS, VMSS, Application Gateway, VNet, Key Vault, Azure Database for PostgreSQL)', 'GCP', 'Oracle Cloud', 'Linode'],
  'Security': ['HashiCorp Vault', 'External Secrets', 'cert-manager', 'Secret Management', 'SBOM Generation', 'Container Security', 'Vulnerability Scanning', 'DDoS Detection', 'Access Control', 'PCI DSS Fundamentals'],
  'Observability': ['Prometheus', 'Alertmanager', 'Grafana', 'Loki', 'Grafana Alloy', 'Promtail', 'Node Exporter', 'cAdvisor', 'Wazuh', 'Log Aggregation', 'Alerting'],
  'Networking': ['TCP/IP', 'DNS', 'TLS/SSL', 'Load Balancing', 'Reverse Proxies', 'VPN', 'Kong API Gateway', 'Gateway API', 'Nginx', 'Caddy'],
  'Linux & Systems': ['Linux', 'Systemd', 'Shell Scripting', 'Tmux', 'Vim', 'Process Management', 'Server Administration'],
  'Databases & Tools': ['PostgreSQL', 'MySQL', 'Query Optimization', 'Git', 'REST APIs', 'Webhooks', 'Microsoft Graph API', 'Android Build System']
}
export const marqueeItems = [
  'Kubernetes', 'Argo CD', 'Helm', 'Kustomize', 'Docker', 'Terraform', 'AWS', 'Azure', 'AKS', 'Prometheus', 'Grafana', 'Loki', 'Vault', 'Go', 'Python', 'Bash', 'Linux', 'Nginx', 'Ansible'
]
export const experiences = [
  {
    role: 'Software Engineer Intern (DevOps)',
    company: 'ES Magico AI Studio',
    period: 'May 2025 - Present',
    type: 'Remote',
    bullets: [
      'Built and run a GitOps platform on private AKS dev and prod clusters, with API servers reachable only over VPN: Argo CD (app-of-apps), Helm, Kustomize, Kong Gateway (Gateway API), cert-manager, External Secrets with Azure Key Vault via managed identity, HPA, and Renovate image updates, delivered through GitHub Actions',
      'Migrated production PostgreSQL to Azure Database for PostgreSQL with zero data loss; protected data with Azure disk snapshots and Retain policies',
      "Designed three-level, declarative observability on Prometheus, Alertmanager, Grafana, Loki, and Grafana Alloy: 46 alert rules tested in CI with promtool and amtool, owner-based Slack routing to separate critical and warning channels, and suppression rules with noise tuning that cut one day's replayed alerts from 166 to 26",
      'Built and standardized CI/CD pipelines across multiple projects using Docker, GitHub Actions, Terraform, and Ansible, replacing manual, error-prone deployments with fully automated releases',
      'Architected highly available cloud infrastructure across AWS and Azure using ALB, Application Gateway, Auto Scaling Groups, and VMSS, eliminating single points of failure',
      'Migrated DNS to Cloudflare and integrated Kong API Gateway to centralize API routing and access control'
    ]
  },
  {
    role: 'Backend Developer Intern',
    company: 'Welmun-Tech India Pvt Ltd (Qwego)',
    period: 'Feb 2025 - Jun 2025',
    type: 'Remote',
    bullets: [
      'Cut overall AWS infrastructure costs by ~40% (up to 70% on individual services) by migrating to shared AWS Fargate and consolidating underutilized resources',
      'Fixed broken CI/CD pipelines, enabling reliable deployments without manual intervention'
    ]
  }
]
export const projects = [
  {
    title: 'telectl',
    stack: ['Go', 'client-go', 'Telegram API'],
    year: '2026',
    description: 'Telegram bot for managing Kubernetes clusters with interactive menus; talks to the API server directly via client-go. User allowlist, per-user rate limiting, and dry-run mode. CI via GitHub Actions, container image on GHCR, Helm install, tagged releases.',
    links: [
      { label: 'GitHub', href: 'https://github.com/ksauraj/telectl' }
    ],
    terminal: '$ helm install telectl ./charts/telectl -n telectl\n✓ image pulled from ghcr.io/ksauraj/telectl\n/get pods -n prod  →  rendered as an interactive menu'
  },
  {
    title: 'shellrecap',
    stack: ['Go', 'TUI'],
    year: '2024',
    description: 'Interactive terminal tool that analyzes shell history across bash, zsh, fish, PowerShell, and Nushell to surface usage patterns, tech stack, and productivity metrics.',
    links: [
      { label: 'GitHub', href: 'https://github.com/ksauraj/shellrecap' }
    ],
    terminal: '$ shellrecap\nReading history: bash · zsh · fish · PowerShell · Nushell\n✓ Usage patterns, tech stack and productivity metrics ready'
  },
  {
    title: 'stygian',
    stack: ['CSS', 'JavaScript', 'Jekyll'],
    year: '2026',
    description: 'Docs-first theme for Jekyll and GitHub Pages, drop-in compatible with just-the-docs: dark/light theming, client-side search, automatic SEO, zero runtime dependencies. RSpec-tested with CI on Ruby 3.2/3.3.',
    links: [
      { label: 'GitHub', href: 'https://github.com/ksauraj/stygian' }
    ],
    terminal: '$ echo \'remote_theme: ksauraj/stygian\' >> _config.yml\n✓ just-the-docs layouts resolved\n✓ rspec: Ruby 3.2 / 3.3 passing'
  },
  {
    title: 'ozip_decryption & ofp_to_zip',
    stack: ['GitHub Actions', 'Bash', 'Android Firmware Tooling'],
    year: '2021-2022',
    description: 'Maintain and extend workflows that decrypt Oppo/Realme OZIP and OFP firmware into flashable zips for the Android ROM community; 298 and 128 forks.',
    links: [
      { label: 'ozip_decryption', href: 'https://github.com/ksauraj/ozip_decryption' },
      { label: 'ofp_to_zip', href: 'https://github.com/ksauraj/ofp_to_zip' }
    ],
    terminal: '$ gh workflow run decrypt.yml -f url=<firmware.ozip>\n✓ OZIP decrypted\n✓ Flashable zip uploaded as a release artifact'
  },
  {
    title: 'ksau',
    stack: ['Go', 'Bash', 'Microsoft Graph API'],
    year: '2021-2025',
    description: 'CLI and web tool for OneDrive file uploads via Microsoft Graph API; migrated from Bash to Go for concurrency and maintainability. Deployed at ksau.ksauraj.eu.org.',
    links: [
      { label: 'GitHub', href: 'https://github.com/global-index-source/ksau-go' },
      { label: 'Live', href: 'https://ksau.ksauraj.eu.org' }
    ],
    terminal: '$ ksau upload --remote "OneDrive:/backup" ./infra\n✓ Uploading terraform.tfstate\n✓ Upload complete'
  }
]
export const openSource = [
  {
    title: 'CipherOS Maintainer',
    stack: ['Android', 'CI/CD', 'GitHub Actions', 'YAML'],
    year: '2021-2022',
    description: 'Maintained the Android ROM build and device tree for RMX2151, and ran GitHub Actions CI/CD workflows to automate build releases.',
    links: [
      { label: 'Website', href: 'https://cipheros.online' }
    ],
    terminal: '$ git clone https://github.com/CipherOS/manifest.git -b twelve\n✓ Fetching manifest...\n✓ Building CipherOS for RMX2151\n✓ Build successful! Uploading release...'
  },
  {
    title: 'PixelPlusUI Maintainer',
    stack: ['Android', 'Bash', 'OTA Updates', 'AOSP'],
    year: '2021-2022',
    description: 'Maintained Android ROM builds for RMX2151, shipped timely OTA updates to the community, and automated CI-based file uploads for build releases.',
    links: [
      { label: 'XDA Thread', href: 'https://xdaforums.com/t/rom-official-11-0-rmx2151-pixelplus-ui-3-9-aosp-2021-09-12.4283233/' },
      { label: 'Website', href: 'https://ppui.site' }
    ],
    terminal: '$ make ppui -j$(nproc)\n✓ Compilation completed\n✓ OTA package generated\n✓ Uploading to sourceforge...'
  }
]