import type { PlanMeta, PlanStep } from '../types/plan'

export const planMeta: PlanMeta = {
  version: { en: 'v3 (Audit-complete)', fr: 'v3 (Audit complété)' },
  date: { en: 'May 8, 2026', fr: '8 mai 2026' },
  status: { en: 'Ready to share', fr: 'Prêt à partager' },
  authors: { en: 'Lead developer & AI research assistant', fr: 'Développeur principal et assistant IA' },
}

export const planSteps: PlanStep[] = [
  {
    id: 'welcome',
    icon: '🎬',
    title: { en: 'Executive Summary', fr: 'Résumé exécutif' },
    subtitle: {
      en: 'A rock-solid subscription platform for Frissons TV',
      fr: 'Une plateforme d\'abonnement solide pour Frissons TV',
    },
    metrics: [
      { label: { en: 'Sub price', fr: 'Prix abonnement' }, value: { en: '$4.99 CAD/mo', fr: '4,99 $/mois' } },
      { label: { en: 'Monthly infra', fr: 'Infra mensuelle' }, value: { en: '~$285–310 CAD', fr: '~285–310 $ CAD' }, highlight: true },
      { label: { en: 'Timeline', fr: 'Échéancier' }, value: { en: 'Sep 2026 – Jan 2027', fr: 'Sept. 2026 – janv. 2027' }, highlight: true },
      { label: { en: 'Stripe fee', fr: 'Frais Stripe' }, value: { en: '~3.6% + $0.30', fr: '~3,6 % + 0,30 $' } },
    ],
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Rebuild Frissons TV\'s broken WordPress payment system with a purpose-built subscription API hosted in Canada, fronted by Cloudflare, and powered by Stripe. Users migrate transparently on first login. The architecture supports future iOS/Android apps without App Store commission.',
          fr: 'Reconstruire le système de paiement WordPress défaillant de Frissons TV avec une API d\'abonnement sur mesure hébergée au Canada, protégée par Cloudflare et alimentée par Stripe. Les utilisateurs migrent de façon transparente à leur première connexion. L\'architecture supporte les futures applications iOS/Android sans commission App Store.',
        },
      },
      {
        type: 'callout',
        variant: 'success',
        title: { en: 'Key outcome', fr: 'Résultat clé' },
        content: {
          en: 'Replace the unstable Nuvei/WordPress stack with a clean NestJS modular monolith on AWS ECS Fargate in ca-central-1, backed by RDS PostgreSQL and ElastiCache Redis.',
          fr: 'Remplacer la pile instable Nuvei/WordPress par un monolithe modulaire NestJS propre sur AWS ECS Fargate en ca-central-1, avec RDS PostgreSQL et ElastiCache Redis.',
        },
      },
    ],
  },
  {
    id: 'problem',
    icon: '⚠️',
    title: { en: 'Problem Statement', fr: 'Énoncé du problème' },
    subtitle: {
      en: 'Why the current system fails',
      fr: 'Pourquoi le système actuel échoue',
    },
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Frissons TV relies on WordPress with WooCommerce Subscriptions, chained to payment processors through fragile plugins. Moneris and Nuvei integrations have proven unstable — poor tokenization, long stabilization cycles, and unreliable auto-renewals. Billing cannot be trusted, and the stack was never designed for what comes next.',
          fr: 'Frissons TV repose sur WordPress avec WooCommerce Subscriptions, enchaîné à des processeurs de paiement via des plugins fragiles. Les intégrations Moneris et Nuvei se sont révélées instables — mauvaise tokenisation, longs cycles de stabilisation et renouvellements automatiques peu fiables. La facturation ne peut pas être fiable, et la pile n\'a jamais été conçue pour la suite.',
        },
      },
      {
        type: 'callout',
        variant: 'warning',
        title: { en: 'Core problem', fr: 'Problème central' },
        content: {
          en: 'WordPress is not a payment platform. Payment plugins are poorly supported, processors keep failing, and there is no viable bridge for future mobile apps to manage subscriptions outside Apple/Google in-app purchase rules.',
          fr: 'WordPress n\'est pas une plateforme de paiement. Les plugins de paiement sont mal supportés, les processeurs échouent régulièrement, et il n\'existe aucun pont viable pour que de futures applications mobiles gèrent les abonnements en dehors des règles IAP d\'Apple/Google.',
        },
      },
      {
        type: 'list',
        items: [
          { en: 'Moneris: poor tokenization and inadequate vendor support', fr: 'Moneris : mauvaise tokenisation et support fournisseur insuffisant' },
          { en: 'Nuvei: unstable integration, months to stabilize', fr: 'Nuvei : intégration instable, des mois pour se stabiliser' },
          { en: 'WooCommerce Subscriptions + payment plugins: not built for production billing at scale', fr: 'WooCommerce Subscriptions + plugins de paiement : non conçus pour une facturation de production à l\'échelle' },
          { en: 'Auto-renewal is fragile — subscribers cannot be charged reliably', fr: 'Le renouvellement automatique est fragile — les abonnés ne peuvent pas être facturés de façon fiable' },
          { en: 'No path to mobile: WordPress cannot serve as a subscription API for iOS/Android apps', fr: 'Aucune voie mobile : WordPress ne peut pas servir d\'API d\'abonnement pour les apps iOS/Android' },
          { en: 'Future apps would be blocked by 30% IAP commission without a dedicated subscription backend', fr: 'Les futures apps seraient bloquées par la commission IAP de 30 % sans backend d\'abonnement dédié' },
        ],
      },
    ],
  },
  {
    id: 'solution',
    icon: '💡',
    title: { en: 'Solution Overview', fr: 'Aperçu de la solution' },
    subtitle: {
      en: 'Headless NestJS subscription API',
      fr: 'API d\'abonnement NestJS headless',
    },
    blocks: [
      {
        type: 'list',
        items: [
          { en: 'Owns user accounts, authentication, and subscription state', fr: 'Gère les comptes, l\'authentification et l\'état des abonnements' },
          { en: 'Handles all payments via Stripe (direct API, not a plugin)', fr: 'Gère tous les paiements via Stripe (API directe, pas de plugin)' },
          { en: 'Gates video streaming via 5centsCDN HMAC-signed tokens', fr: 'Contrôle le streaming vidéo via des jetons HMAC 5centsCDN' },
          { en: 'Migrates WordPress users transparently (JIT, no downtime)', fr: 'Migre les utilisateurs WordPress de façon transparente (JIT, sans interruption)' },
          { en: 'Hosted in AWS ca-central-1 for Law 25 data residency', fr: 'Hébergé dans AWS ca-central-1 pour la résidence des données (Loi 25)' },
          { en: 'Fronted by Cloudflare for WAF, DDoS, and rate-limit protection', fr: 'Protégé par Cloudflare pour WAF, DDoS et limitation de débit' },
        ],
      },
      {
        type: 'callout',
        variant: 'info',
        content: {
          en: 'WordPress continues to serve frissonstv.com marketing pages. Users are seamlessly redirected to app.frissonstv.com for account management.',
          fr: 'WordPress continue de servir les pages marketing de frissonstv.com. Les utilisateurs sont redirigés vers app.frissonstv.com pour la gestion de compte.',
        },
      },
    ],
  },
  {
    id: 'architecture',
    icon: '🏗️',
    title: { en: 'Architecture', fr: 'Architecture' },
    subtitle: {
      en: 'System context and data flows',
      fr: 'Contexte système et flux de données',
    },
    blocks: [
      { type: 'architecture' },
      {
        type: 'text',
        content: {
          en: 'End users reach the NestJS API through Cloudflare Pro (WAF, DDoS, rate-limiting). The API runs on ECS Fargate (2–6 tasks) behind an ALB with TLS 1.3. PostgreSQL and Redis provide persistence and caching. External integrations: Stripe, 5centsCDN, SES, and read-only WordPress MySQL for JIT migration.',
          fr: 'Les utilisateurs accèdent à l\'API NestJS via Cloudflare Pro (WAF, DDoS, limitation de débit). L\'API tourne sur ECS Fargate (2–6 tâches) derrière un ALB avec TLS 1.3. PostgreSQL et Redis assurent la persistance et le cache. Intégrations externes : Stripe, 5centsCDN, SES et MySQL WordPress en lecture seule pour la migration JIT.',
        },
      },
    ],
  },
  {
    id: 'tech-stack',
    icon: '⚙️',
    title: { en: 'Tech Stack', fr: 'Pile technologique' },
    subtitle: {
      en: 'Proven technologies, Canadian residency',
      fr: 'Technologies éprouvées, résidence canadienne',
    },
    blocks: [
      {
        type: 'table',
        headers: [
          { en: 'Layer', fr: 'Couche' },
          { en: 'Technology', fr: 'Technologie' },
          { en: 'Rationale', fr: 'Justification' },
        ],
        rows: [
          { cells: [{ en: 'API', fr: 'API' }, { en: 'NestJS 11, Node 20', fr: 'NestJS 11, Node 20' }, { en: 'Structured, testable', fr: 'Structuré, testable' }] },
          { cells: [{ en: 'ORM', fr: 'ORM' }, { en: 'Prisma 6', fr: 'Prisma 6' }, { en: 'Type-safe migrations', fr: 'Migrations typées' }] },
          { cells: [{ en: 'Database', fr: 'Base de données' }, { en: 'RDS PostgreSQL 16 Multi-AZ', fr: 'RDS PostgreSQL 16 Multi-AZ' }, { en: 'Relational billing data', fr: 'Données de facturation relationnelles' }] },
          { cells: [{ en: 'Cache', fr: 'Cache' }, { en: 'ElastiCache Redis 7', fr: 'ElastiCache Redis 7' }, { en: 'Sessions, idempotency', fr: 'Sessions, idempotence' }] },
          { cells: [{ en: 'Runtime', fr: 'Exécution' }, { en: 'ECS Fargate ca-central-1', fr: 'ECS Fargate ca-central-1' }, { en: 'Law 25 residency', fr: 'Résidence Loi 25' }] },
          { cells: [{ en: 'Edge', fr: 'Edge' }, { en: 'Cloudflare Pro', fr: 'Cloudflare Pro' }, { en: 'WAF, DDoS, Turnstile', fr: 'WAF, DDoS, Turnstile' }] },
          { cells: [{ en: 'Payment', fr: 'Paiement' }, { en: 'Stripe Billing + Checkout', fr: 'Stripe Billing + Checkout' }, { en: 'SAQ A PCI scope', fr: 'Portée PCI SAQ A' }] },
          { cells: [{ en: 'Auth', fr: 'Auth' }, { en: 'JWT + refresh tokens', fr: 'JWT + jetons de rafraîchissement' }, { en: 'Cookies web, bearer mobile', fr: 'Cookies web, bearer mobile' }] },
          { cells: [{ en: 'IaC / CI', fr: 'IaC / CI' }, { en: 'Terraform + GitHub Actions', fr: 'Terraform + GitHub Actions' }, { en: 'Version-controlled infra', fr: 'Infra versionnée' }] },
        ],
      },
    ],
  },
  {
    id: 'decisions',
    icon: '📋',
    title: { en: 'Key Decisions', fr: 'Décisions clés' },
    subtitle: {
      en: 'Architecture decision records (ADRs)',
      fr: 'Registres de décisions architecturales (ADR)',
    },
    blocks: [
      {
        type: 'table',
        headers: [
          { en: 'Decision', fr: 'Décision' },
          { en: 'Choice', fr: 'Choix' },
        ],
        rows: [
          { cells: [{ en: 'Payment processor', fr: 'Processeur de paiement' }, { en: 'Stripe (not Moneris/Nuvei)', fr: 'Stripe (pas Moneris/Nuvei)' }] },
          { cells: [{ en: 'Hosting', fr: 'Hébergement' }, { en: 'AWS ca-central-1 Fargate', fr: 'AWS ca-central-1 Fargate' }] },
          { cells: [{ en: 'HA strategy', fr: 'Stratégie HA' }, { en: 'Single region, Multi-AZ', fr: 'Région unique, Multi-AZ' }] },
          { cells: [{ en: 'WP migration', fr: 'Migration WP' }, { en: 'JIT (not big-bang)', fr: 'JIT (pas big-bang)' }] },
          { cells: [{ en: 'Mobile IAP', fr: 'IAP mobile' }, { en: 'Apple Reader App entitlement', fr: 'Entitlement Apple Reader App' }] },
          { cells: [{ en: 'Auth', fr: 'Auth' }, { en: 'JWT + rotating refresh', fr: 'JWT + refresh rotatif' }] },
          { cells: [{ en: 'Email', fr: 'Courriel' }, { en: 'AWS SES (Postmark fallback)', fr: 'AWS SES (secours Postmark)' }] },
        ],
      },
    ],
  },
  {
    id: 'security',
    icon: '🔒',
    title: { en: 'Security', fr: 'Sécurité' },
    subtitle: {
      en: 'Defense in depth',
      fr: 'Défense en profondeur',
    },
    blocks: [
      {
        type: 'table',
        headers: [
          { en: 'Control', fr: 'Contrôle' },
          { en: 'Implementation', fr: 'Implémentation' },
        ],
        rows: [
          { cells: [{ en: 'Edge WAF', fr: 'WAF edge' }, { en: 'Cloudflare Pro + OWASP ruleset', fr: 'Cloudflare Pro + règles OWASP' }] },
          { cells: [{ en: 'Rate limiting', fr: 'Limitation de débit' }, { en: '5 req/min login, 10 req/5min checkout', fr: '5 req/min connexion, 10 req/5min paiement' }] },
          { cells: [{ en: 'Bot protection', fr: 'Protection bots' }, { en: 'Cloudflare Turnstile', fr: 'Cloudflare Turnstile' }] },
          { cells: [{ en: 'TLS', fr: 'TLS' }, { en: 'TLS 1.3 + HSTS', fr: 'TLS 1.3 + HSTS' }] },
          { cells: [{ en: 'PII at rest', fr: 'PII au repos' }, { en: 'AES-256-GCM via KMS', fr: 'AES-256-GCM via KMS' }] },
          { cells: [{ en: 'Passwords', fr: 'Mots de passe' }, { en: 'Argon2id (3× OWASP minimum)', fr: 'Argon2id (3× minimum OWASP)' }] },
          { cells: [{ en: 'PCI scope', fr: 'Portée PCI' }, { en: 'SAQ A — Stripe handles cards', fr: 'SAQ A — Stripe gère les cartes' }] },
          { cells: [{ en: 'Audit log', fr: 'Journal d\'audit' }, { en: 'Append-only, DB trigger protected', fr: 'Append-only, protégé par trigger DB' }] },
        ],
      },
    ],
  },
  {
    id: 'compliance',
    icon: '⚖️',
    title: { en: 'Compliance', fr: 'Conformité' },
    subtitle: {
      en: 'Quebec and Canadian requirements',
      fr: 'Exigences québécoises et canadiennes',
    },
    blocks: [
      {
        type: 'table',
        headers: [
          { en: 'Requirement', fr: 'Exigence' },
          { en: 'Status', fr: 'Statut' },
        ],
        rows: [
          { cells: [{ en: 'Quebec Law 25', fr: 'Loi 25 du Québec' }, { en: 'PIA, Privacy Officer, erasure endpoints', fr: 'EIVP, responsable vie privée, endpoints d\'effacement' }] },
          { cells: [{ en: 'Quebec LPC', fr: 'LPC du Québec' }, { en: 'Disclosure, easy cancel (max 2 steps)', fr: 'Divulgation, annulation facile (max 2 étapes)' }] },
          { cells: [{ en: 'Bill 96', fr: 'Loi 96' }, { en: 'FR-CA default UI, receipts, emails', fr: 'UI FR-CA par défaut, reçus, courriels' }] },
          { cells: [{ en: 'PCI DSS', fr: 'PCI DSS' }, { en: 'SAQ A via Stripe Checkout', fr: 'SAQ A via Stripe Checkout' }] },
          { cells: [{ en: '6-year billing retention', fr: 'Conservation 6 ans' }, { en: 'Financial records retained, PII pseudonymized', fr: 'Dossiers financiers conservés, PII pseudonymisée' }] },
          { cells: [{ en: 'Apple Reader App', fr: 'Apple Reader App' }, { en: 'Filed at mobile kickoff, no IAP in API', fr: 'Déposé au lancement mobile, pas d\'IAP dans l\'API' }] },
        ],
      },
    ],
  },
  {
    id: 'timeline',
    icon: '📅',
    title: { en: 'Timeline', fr: 'Échéancier' },
    subtitle: {
      en: 'Late September 2026 – early January 2027',
      fr: 'Fin septembre 2026 – début janvier 2027',
    },
    eta: { en: 'Late Sep – early Jan (+2 week buffer)', fr: 'Fin sept. – début janv. (+2 sem. tampon)' },
    subSteps: [
      {
        id: 'phase-0',
        title: { en: 'Phase 0: Setup', fr: 'Phase 0 : Configuration' },
        eta: { en: 'Late Sep – early Oct 2026', fr: 'Fin sept. – début oct. 2026' },
        description: {
          en: 'Kickoff in the last two weeks of September — Stripe KYC, AWS, Terraform, CI',
          fr: 'Lancement les deux dernières semaines de septembre — KYC Stripe, AWS, Terraform, CI',
        },
      },
      {
        id: 'phase-1',
        title: { en: 'Phase 1: Core API', fr: 'Phase 1 : API principale' },
        eta: { en: 'Early – mid Oct 2026', fr: 'Début – mi-octobre 2026' },
        description: {
          en: 'Domain model, auth, Stripe, CDN tokens, WP bridge',
          fr: 'Modèle de domaine, auth, Stripe, jetons CDN, pont WP',
        },
      },
      {
        id: 'phase-2',
        title: { en: 'Phase 2: Portal + Admin', fr: 'Phase 2 : Portail + Admin' },
        eta: { en: 'Mid Oct – late Nov 2026', fr: 'Mi-oct. – fin nov. 2026' },
        description: {
          en: 'Next.js portal, admin dashboard, transactional emails',
          fr: 'Portail Next.js, tableau de bord admin, courriels transactionnels',
        },
      },
      {
        id: 'phase-3',
        title: { en: 'Phase 3: Hardening + Launch', fr: 'Phase 3 : Durcissement + Lancement' },
        eta: { en: 'Late Nov – late Dec 2026', fr: 'Fin nov. – fin déc. 2026' },
        description: {
          en: 'Load tests, security scans, monitoring, production cutover',
          fr: 'Tests de charge, scans sécurité, monitoring, bascule production',
        },
      },
      {
        id: 'buffer',
        title: { en: 'Buffer', fr: 'Tampon' },
        eta: { en: '+2 weeks (early Jan 2027)', fr: '+2 semaines (début janv. 2027)' },
        description: {
          en: 'Contingency for surprises, blockers, or scope adjustments during development',
          fr: 'Marge pour imprévus, blocages ou ajustements de portée pendant le développement',
        },
      },
    ],
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Development kicks off in the last two weeks of September 2026. A 2-week buffer at the end absorbs surprises or unexpected blockers without compressing quality.',
          fr: 'Le développement débute les deux dernières semaines de septembre 2026. Un tampon de 2 semaines en fin de projet absorbe les imprévus ou blocages sans compromettre la qualité.',
        },
      },
      {
        type: 'table',
        headers: [
          { en: 'Phase', fr: 'Phase' },
          { en: 'Period', fr: 'Période' },
          { en: 'Deliverables', fr: 'Livrables' },
        ],
        rows: [
          {
            cells: [
              { en: 'Phase 0: Setup', fr: 'Phase 0 : Configuration' },
              { en: 'Late Sep – early Oct 2026', fr: 'Fin sept. – début oct. 2026' },
              { en: 'Stripe KYC, AWS setup, GitHub repo, Terraform base, CI skeleton, Stripe test mode', fr: 'KYC Stripe, config AWS, dépôt GitHub, base Terraform, CI, mode test Stripe' },
            ],
          },
          {
            cells: [
              { en: 'Phase 1: Core API', fr: 'Phase 1 : API principale' },
              { en: 'Early – mid Oct 2026', fr: 'Début – mi-octobre 2026' },
              { en: 'Prisma schema, Auth (JWT), Stripe Checkout, Webhooks, 5centsCDN tokens, WP JIT migration', fr: 'Schéma Prisma, Auth (JWT), Stripe Checkout, Webhooks, jetons 5centsCDN, migration JIT WP' },
            ],
          },
          {
            cells: [
              { en: 'Phase 2: Portal + Admin', fr: 'Phase 2 : Portail + Admin' },
              { en: 'Mid Oct – late Nov 2026', fr: 'Mi-oct. – fin nov. 2026' },
              { en: 'Next.js portal, Admin dashboard, 10 email templates (FR-CA + EN-CA)', fr: 'Portail Next.js, tableau de bord admin, 10 modèles courriel (FR-CA + EN-CA)' },
            ],
          },
          {
            cells: [
              { en: 'Phase 3: Hardening + Launch', fr: 'Phase 3 : Durcissement + Lancement' },
              { en: 'Late Nov – late Dec 2026', fr: 'Fin nov. – fin déc. 2026' },
              { en: 'k6 load test, OWASP ZAP, Snyk, PagerDuty alarms, staging→prod cutover, migration emails', fr: 'Test charge k6, OWASP ZAP, Snyk, alarmes PagerDuty, bascule staging→prod, courriels migration' },
            ],
          },
          {
            cells: [
              { en: 'Buffer', fr: 'Tampon' },
              { en: '+2 weeks (early Jan 2027)', fr: '+2 semaines (début janv. 2027)' },
              { en: 'Contingency for surprises, blockers, or last-minute fixes before handoff', fr: 'Marge pour imprévus, blocages ou correctifs de dernière minute avant la livraison' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'investments',
    icon: '💼',
    title: { en: 'Investments', fr: 'Investissements' },
    subtitle: {
      en: 'Development services payment schedule',
      fr: 'Calendrier de paiement des services de développement',
    },
    metrics: [
      { label: { en: 'Subtotal', fr: 'Sous-total' }, value: { en: '$35,000 CAD', fr: '35 000 $ CAD' } },
      { label: { en: 'TPS + TVQ', fr: 'TPS + TVQ' }, value: { en: '$5,241.25', fr: '5 241,25 $' } },
      { label: { en: 'Grand total', fr: 'Total général' }, value: { en: '$40,241.25 CAD', fr: '40 241,25 $ CAD' }, highlight: true },
      { label: { en: 'Payments', fr: 'Versements' }, value: { en: '5 milestones', fr: '5 étapes' } },
    ],
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Development services are billed in five milestones aligned with project progress. All amounts are in CAD. Quebec taxes apply: TPS (GST) 5% and TVQ (QST) 9.975% on each payment subtotal.',
          fr: 'Les services de développement sont facturés en cinq étapes alignées sur l\'avancement du projet. Tous les montants sont en CAD. Taxes du Québec : TPS 5 % et TVQ 9,975 % sur le sous-total de chaque versement.',
        },
      },
      { type: 'investment-schedule' },
    ],
  },
  {
    id: 'out-of-scope',
    icon: '🚫',
    title: { en: 'Out of Scope (v1)', fr: 'Hors portée (v1)' },
    subtitle: {
      en: 'Deferred to future phases',
      fr: 'Reporté aux phases futures',
    },
    blocks: [
      {
        type: 'list',
        items: [
          { en: 'Multi-currency (CAD only in v1)', fr: 'Multi-devises (CAD seulement en v1)' },
          { en: 'Cross-region disaster recovery', fr: 'Reprise après sinistre inter-régions' },
          { en: 'Pre-authorized debit / ACSS Debit (v2 candidate)', fr: 'Prélèvement préautorisé / Débit ACSS (candidat v2)' },
          { en: 'Account analytics (PostHog / Plausible)', fr: 'Analytique de compte (PostHog / Plausible)' },
          { en: 'Native mobile apps — separate engagement (Q3–Q4 2026)', fr: 'Apps mobiles natives — engagement séparé (T3–T4 2026)' },
          { en: 'Family / multi-seat plans', fr: 'Forfaits familiaux / multi-sièges' },
          { en: 'TOTP 2FA — architecture supports it; not built in v1', fr: '2FA TOTP — architecture compatible ; non construit en v1' },
        ],
      },
    ],
  },
  {
    id: 'pricing',
    icon: '💰',
    title: { en: 'Operating Costs', fr: 'Coûts d\'exploitation' },
    subtitle: {
      en: 'Monthly infrastructure — scales with your audience',
      fr: 'Infrastructure mensuelle — évolue avec votre audience',
    },
    metrics: [
      { label: { en: 'Baseline stack', fr: 'Pile de base' }, value: { en: '~$285 CAD/mo', fr: '~285 $/mois' }, highlight: true },
      { label: { en: 'At 100 subs', fr: 'À 100 abonnés' }, value: { en: '~$278–298/mo', fr: '~278–298 $/mois' } },
      { label: { en: 'At 1,500 subs', fr: 'À 1 500 abonnés' }, value: { en: '~$342–395/mo', fr: '~342–395 $/mois' } },
      { label: { en: 'Infra / sub at scale', fr: 'Infra / abonné à l\'échelle' }, value: { en: '↓ to ~$0.23', fr: '↓ à ~0,23 $' } },
    ],
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Infrastructure runs on a high-availability stack from day one (Multi-AZ RDS, Redis, 2+ Fargate tasks). Because the API is not on the video path, costs grow slowly as subscribers increase — most of your monthly bill is fixed.',
          fr: 'L\'infrastructure repose sur une pile haute disponibilité dès le jour 1 (RDS Multi-AZ, Redis, 2+ tâches Fargate). Comme l\'API n\'est pas sur le chemin vidéo, les coûts augmentent lentement avec les abonnés — la majorité de la facture mensuelle est fixe.',
        },
      },
      {
        type: 'table',
        headers: [
          { en: 'Item', fr: 'Poste' },
          { en: 'Monthly (CAD)', fr: 'Mensuel (CAD)' },
        ],
        rows: [
          { cells: [{ en: 'AWS ECS Fargate (2–4 tasks)', fr: 'AWS ECS Fargate (2–4 tâches)' }, { en: '$30–50', fr: '30–50 $' }] },
          { cells: [{ en: 'ALB', fr: 'ALB' }, { en: '$25–35', fr: '25–35 $' }] },
          { cells: [{ en: 'RDS PostgreSQL Multi-AZ', fr: 'RDS PostgreSQL Multi-AZ' }, { en: '$80–120', fr: '80–120 $' }] },
          { cells: [{ en: 'RDS Proxy', fr: 'RDS Proxy' }, { en: '$15–25', fr: '15–25 $' }] },
          { cells: [{ en: 'ElastiCache Redis', fr: 'ElastiCache Redis' }, { en: '$40–60', fr: '40–60 $' }] },
          { cells: [{ en: 'AWS SES + S3 + CloudWatch + KMS', fr: 'AWS SES + S3 + CloudWatch + KMS' }, { en: '~$16–26', fr: '~16–26 $' }] },
          { cells: [{ en: 'Cloudflare Pro + Sentry', fr: 'Cloudflare Pro + Sentry' }, { en: '~$70', fr: '~70 $' }] },
          { cells: [{ en: 'Data transfer', fr: 'Transfert de données' }, { en: '$10–20', fr: '10–20 $' }] },
        ],
      },
      { type: 'infra-scale' },
      {
        type: 'callout',
        variant: 'info',
        content: {
          en: 'At $4.99/month per subscriber: Stripe fee ≈ $0.48 → net revenue ≈ $4.51/month before infra. Effective Stripe rate: ~3.6% + $0.30 CAD (domestic).',
          fr: 'À 4,99 $/mois par abonné : frais Stripe ≈ 0,48 $ → revenu net ≈ 4,51 $/mois avant infra. Taux Stripe effectif : ~3,6 % + 0,30 $ CAD (domestique).',
        },
      },
    ],
  },
  {
    id: 'operating-costs',
    icon: '📊',
    title: { en: 'Revenue vs. Costs', fr: 'Revenus vs. coûts' },
    subtitle: {
      en: 'What you keep at key growth milestones',
      fr: 'Ce que vous conservez aux étapes clés de croissance',
    },
    metrics: [
      { label: { en: 'At 500 subs', fr: 'À 500 abonnés' }, value: { en: '~$2,005/mo net', fr: '~2 005 $/mois net' } },
      { label: { en: 'At 1,000 subs', fr: 'À 1 000 abonnés' }, value: { en: '~$4,170/mo net', fr: '~4 170 $/mois net' }, highlight: true },
      { label: { en: 'Infra as % at 1,000', fr: 'Infra en % à 1 000' }, value: { en: '~7%', fr: '~7 %' } },
    ],
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Compare gross subscription revenue against Stripe processing fees and infrastructure at four milestones. Infrastructure stays a small fraction of revenue as you grow.',
          fr: 'Comparez le revenu d\'abonnement brut aux frais Stripe et à l\'infrastructure à quatre étapes clés. L\'infrastructure reste une faible fraction du revenu à mesure que vous grandissez.',
        },
      },
      { type: 'operating-scenarios' },
    ],
  },
  {
    id: 'migration',
    icon: '🔄',
    title: { en: 'WordPress Migration', fr: 'Migration WordPress' },
    subtitle: {
      en: 'Zero downtime, just-in-time',
      fr: 'Sans interruption, juste-à-temps',
    },
    blocks: [
      {
        type: 'list',
        items: [
          { en: 'Zero downtime: WordPress stays live during migration', fr: 'Sans interruption : WordPress reste en ligne pendant la migration' },
          { en: 'JIT: each user migrates on first login', fr: 'JIT : chaque utilisateur migre à la première connexion' },
          { en: 'Passwords: phpass, bcrypt $wp$, and MD5 → re-hashed to Argon2id', fr: 'Mots de passe : phpass, bcrypt $wp$, et MD5 → re-hachés en Argon2id' },
          { en: 'Subscriptions: WooCommerce HPOS and legacy schema supported', fr: 'Abonnements : schémas HPOS et legacy WooCommerce supportés' },
          { en: 'Nuvei tokens non-portable → Stripe Checkout on renewal + 14-day email', fr: 'Jetons Nuvei non portables → Stripe Checkout au renouvellement + courriel 14 jours' },
          { en: 'Migration window: ~60–90 days after launch', fr: 'Fenêtre de migration : ~60–90 jours après le lancement' },
        ],
      },
    ],
  },
  {
    id: 'hla',
    icon: '🏛️',
    title: { en: 'High-Level Architecture', fr: 'Architecture de haut niveau' },
    subtitle: {
      en: 'Components to develop — interactive diagrams',
      fr: 'Composants à développer — diagrammes interactifs',
    },
    blocks: [
      {
        type: 'text',
        content: {
          en: 'Explore the five main component groups to be built: platform layers, NestJS API modules, account portal, admin dashboard, and infrastructure. Use the tabs below to navigate between diagrams.',
          fr: 'Explorez les cinq groupes de composants principaux à construire : couches plateforme, modules API NestJS, portail compte, tableau de bord admin et infrastructure. Utilisez les onglets ci-dessous pour naviguer entre les diagrammes.',
        },
      },
      { type: 'hla-architecture' },
      {
        type: 'callout',
        variant: 'info',
        title: { en: '5 components to build', fr: '5 composants à construire' },
        content: {
          en: '1) NestJS API (Phase 1) · 2) Next.js Portal (Phase 2) · 3) Admin Dashboard (Phase 2) · 4) Terraform + CI/CD (Phase 0) · 5) Hardening & monitoring (Phase 3)',
          fr: '1) API NestJS (Phase 1) · 2) Portail Next.js (Phase 2) · 3) Tableau de bord admin (Phase 2) · 4) Terraform + CI/CD (Phase 0) · 5) Durcissement et monitoring (Phase 3)',
        },
      },
    ],
  },
]
