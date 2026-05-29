import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import type { Localized } from '../types/plan'

interface HlaNode {
  id: string
  icon: string
  label: Localized
  phase?: Localized
  variant?: 'primary' | 'secondary' | 'external'
}

interface HlaLayer {
  label: Localized
  nodes: HlaNode[]
  variant?: 'edge' | 'platform' | 'external' | 'frontend' | 'data'
}

interface HlaDiagram {
  id: string
  title: Localized
  description: Localized
  layout: 'stack' | 'grid' | 'columns'
  layers: HlaLayer[]
}

const hlaDiagrams: HlaDiagram[] = [
  {
    id: 'platform',
    title: { en: 'Platform overview', fr: 'Vue d\'ensemble de la plateforme' },
    description: {
      en: 'Four layers to build — presentation, API, data, and external integrations.',
      fr: 'Quatre couches à construire — présentation, API, données et intégrations externes.',
    },
    layout: 'stack',
    layers: [
      {
        label: { en: 'Presentation layer', fr: 'Couche présentation' },
        variant: 'frontend',
        nodes: [
          { id: 'wp', icon: '📝', label: { en: 'WordPress (marketing)', fr: 'WordPress (marketing)' }, variant: 'secondary' },
          { id: 'portal', icon: '🖥️', label: { en: 'Next.js Account Portal', fr: 'Portail compte Next.js' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'admin', icon: '⚙️', label: { en: 'Admin Dashboard', fr: 'Tableau de bord admin' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
        ],
      },
      {
        label: { en: 'Edge & API', fr: 'Edge et API' },
        variant: 'edge',
        nodes: [
          { id: 'cf', icon: '☁️', label: { en: 'Cloudflare Pro', fr: 'Cloudflare Pro' }, phase: { en: 'Phase 0', fr: 'Phase 0' }, variant: 'secondary' },
          { id: 'api', icon: '🚀', label: { en: 'NestJS Subscription API', fr: 'API abonnement NestJS' }, phase: { en: 'Phase 1', fr: 'Phase 1' }, variant: 'primary' },
        ],
      },
      {
        label: { en: 'Data layer', fr: 'Couche données' },
        variant: 'data',
        nodes: [
          { id: 'pg', icon: '🗄️', label: { en: 'PostgreSQL 16', fr: 'PostgreSQL 16' }, phase: { en: 'Phase 1', fr: 'Phase 1' }, variant: 'primary' },
          { id: 'redis', icon: '⚡', label: { en: 'Redis 7', fr: 'Redis 7' }, phase: { en: 'Phase 1', fr: 'Phase 1' }, variant: 'primary' },
          { id: 'wpdb', icon: '🔗', label: { en: 'WP MySQL (read-only)', fr: 'WP MySQL (lecture seule)' }, phase: { en: 'Phase 1', fr: 'Phase 1' }, variant: 'secondary' },
        ],
      },
      {
        label: { en: 'External services', fr: 'Services externes' },
        variant: 'external',
        nodes: [
          { id: 'stripe', icon: '💳', label: { en: 'Stripe Billing', fr: 'Stripe Billing' }, variant: 'external' },
          { id: 'cdn', icon: '🎥', label: { en: '5centsCDN', fr: '5centsCDN' }, variant: 'external' },
          { id: 'ses', icon: '📧', label: { en: 'AWS SES', fr: 'AWS SES' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'external' },
        ],
      },
    ],
  },
  {
    id: 'api-modules',
    title: { en: 'NestJS API modules', fr: 'Modules API NestJS' },
    description: {
      en: 'Modular monolith — each module is a deliverable component of the core API.',
      fr: 'Monolithe modulaire — chaque module est un composant livrable de l\'API principale.',
    },
    layout: 'grid',
    layers: [
      {
        label: { en: 'Core modules (Phase 1)', fr: 'Modules principaux (Phase 1)' },
        variant: 'platform',
        nodes: [
          { id: 'auth', icon: '🔐', label: { en: 'Auth Module', fr: 'Module Auth' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'primary' },
          { id: 'billing', icon: '💳', label: { en: 'Billing / Stripe', fr: 'Facturation / Stripe' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'primary' },
          { id: 'webhooks', icon: '📨', label: { en: 'Webhook + Outbox', fr: 'Webhook + Outbox' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'primary' },
          { id: 'stream', icon: '🎬', label: { en: 'Stream Token (CDN)', fr: 'Jeton stream (CDN)' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'primary' },
          { id: 'migration', icon: '🔄', label: { en: 'WP Migration Bridge', fr: 'Pont migration WP' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'primary' },
          { id: 'audit', icon: '📋', label: { en: 'Audit Log', fr: 'Journal d\'audit' }, phase: { en: 'Wk 2–4', fr: 'Sem. 2–4' }, variant: 'secondary' },
        ],
      },
      {
        label: { en: 'Portal modules (Phase 2)', fr: 'Modules portail (Phase 2)' },
        variant: 'frontend',
        nodes: [
          { id: 'admin-api', icon: '👤', label: { en: 'Admin API', fr: 'API Admin' }, phase: { en: 'Wk 4–7', fr: 'Sem. 4–7' }, variant: 'primary' },
          { id: 'email', icon: '✉️', label: { en: 'Email Service (SES)', fr: 'Service courriel (SES)' }, phase: { en: 'Wk 4–7', fr: 'Sem. 4–7' }, variant: 'primary' },
          { id: 'users', icon: '📊', label: { en: 'User & Subscription Mgmt', fr: 'Gestion users & abonnements' }, phase: { en: 'Wk 4–7', fr: 'Sem. 4–7' }, variant: 'primary' },
        ],
      },
    ],
  },
  {
    id: 'portal',
    title: { en: 'Account Portal (Next.js)', fr: 'Portail compte (Next.js)' },
    description: {
      en: 'User-facing application at app.frissonstv.com — built in Phase 2.',
      fr: 'Application utilisateur sur app.frissonstv.com — construite en Phase 2.',
    },
    layout: 'grid',
    layers: [
      {
        label: { en: 'Pages & flows', fr: 'Pages et parcours' },
        variant: 'frontend',
        nodes: [
          { id: 'signup', icon: '✨', label: { en: 'Signup', fr: 'Inscription' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'login', icon: '🔑', label: { en: 'Login + Turnstile', fr: 'Connexion + Turnstile' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'subscribe', icon: '🛒', label: { en: 'Subscribe / Checkout', fr: 'Abonnement / Paiement' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'dashboard', icon: '📱', label: { en: 'Account Dashboard', fr: 'Tableau de bord compte' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'cancel', icon: '❌', label: { en: 'Cancel / Plan Switch', fr: 'Annuler / Changer forfait' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'secondary' },
        ],
      },
      {
        label: { en: 'Communications', fr: 'Communications' },
        variant: 'external',
        nodes: [
          { id: 'emails', icon: '📬', label: { en: '10 Email Templates', fr: '10 modèles courriel' }, phase: { en: 'FR-CA + EN-CA', fr: 'FR-CA + EN-CA' }, variant: 'primary' },
        ],
      },
    ],
  },
  {
    id: 'admin',
    title: { en: 'Admin Dashboard', fr: 'Tableau de bord admin' },
    description: {
      en: 'Internal tools for subscription operations and support — Phase 2 deliverable.',
      fr: 'Outils internes pour les opérations d\'abonnement et le support — livrable Phase 2.',
    },
    layout: 'grid',
    layers: [
      {
        label: { en: 'Admin components', fr: 'Composants admin' },
        variant: 'platform',
        nodes: [
          { id: 'user-list', icon: '👥', label: { en: 'User List & Search', fr: 'Liste et recherche utilisateurs' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'sub-mgmt', icon: '📋', label: { en: 'Subscription Management', fr: 'Gestion abonnements' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'refunds', icon: '💰', label: { en: 'Refund Processing', fr: 'Traitement remboursements' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
          { id: 'failed', icon: '⚠️', label: { en: 'Failed Payment Queue', fr: 'File paiements échoués' }, phase: { en: 'Phase 2', fr: 'Phase 2' }, variant: 'primary' },
        ],
      },
    ],
  },
  {
    id: 'infra',
    title: { en: 'Infrastructure & DevOps', fr: 'Infrastructure et DevOps' },
    description: {
      en: 'AWS ca-central-1 hosting, Terraform IaC, and CI/CD pipeline — Phase 0 through launch.',
      fr: 'Hébergement AWS ca-central-1, IaC Terraform et pipeline CI/CD — Phase 0 jusqu\'au lancement.',
    },
    layout: 'columns',
    layers: [
      {
        label: { en: 'Phase 0 — Setup', fr: 'Phase 0 — Configuration' },
        variant: 'edge',
        nodes: [
          { id: 'terraform', icon: '🏗️', label: { en: 'Terraform Base', fr: 'Base Terraform' }, phase: { en: 'Wk 1–2', fr: 'Sem. 1–2' }, variant: 'primary' },
          { id: 'github', icon: '🐙', label: { en: 'GitHub Repo + CI', fr: 'Dépôt GitHub + CI' }, phase: { en: 'Wk 1–2', fr: 'Sem. 1–2' }, variant: 'primary' },
          { id: 'stripe-kyc', icon: '✅', label: { en: 'Stripe KYC + Test Mode', fr: 'KYC Stripe + mode test' }, phase: { en: 'Wk 1–2', fr: 'Sem. 1–2' }, variant: 'secondary' },
        ],
      },
      {
        label: { en: 'Runtime (AWS ca-central-1)', fr: 'Exécution (AWS ca-central-1)' },
        variant: 'platform',
        nodes: [
          { id: 'ecs', icon: '🚀', label: { en: 'ECS Fargate (2–6 tasks)', fr: 'ECS Fargate (2–6 tâches)' }, variant: 'primary' },
          { id: 'alb', icon: '⚖️', label: { en: 'ALB + TLS 1.3', fr: 'ALB + TLS 1.3' }, variant: 'primary' },
          { id: 'rds', icon: '🗄️', label: { en: 'RDS Multi-AZ', fr: 'RDS Multi-AZ' }, variant: 'primary' },
          { id: 'cache', icon: '⚡', label: { en: 'ElastiCache Redis', fr: 'ElastiCache Redis' }, variant: 'primary' },
        ],
      },
      {
        label: { en: 'Phase 3 — Hardening', fr: 'Phase 3 — Durcissement' },
        variant: 'external',
        nodes: [
          { id: 'k6', icon: '📈', label: { en: 'Load Tests (k6)', fr: 'Tests de charge (k6)' }, phase: { en: 'Wk 7–10', fr: 'Sem. 7–10' }, variant: 'secondary' },
          { id: 'zap', icon: '🛡️', label: { en: 'OWASP ZAP Scan', fr: 'Scan OWASP ZAP' }, phase: { en: 'Wk 7–10', fr: 'Sem. 7–10' }, variant: 'secondary' },
          { id: 'pager', icon: '🔔', label: { en: 'PagerDuty Alarms', fr: 'Alarmes PagerDuty' }, phase: { en: 'Wk 7–10', fr: 'Sem. 7–10' }, variant: 'secondary' },
        ],
      },
    ],
  },
]

function DiagramNode({ node }: { node: HlaNode }) {
  const { t } = useLanguage()

  return (
    <div className={`hla-node${node.variant ? ` hla-node-${node.variant}` : ''}`}>
      <span className="hla-node-icon">{node.icon}</span>
      <span className="hla-node-label">{t(node.label)}</span>
      {node.phase && <span className="hla-node-phase">{t(node.phase)}</span>}
    </div>
  )
}

function DiagramLayer({ layer, layout }: { layer: HlaLayer; layout: HlaDiagram['layout'] }) {
  const { t } = useLanguage()

  return (
    <div className={`hla-layer${layer.variant ? ` hla-layer-${layer.variant}` : ''}`}>
      <span className="hla-layer-label">{t(layer.label)}</span>
      <div className={`hla-nodes hla-layout-${layout}`}>
        {layer.nodes.map((node) => (
          <DiagramNode key={node.id} node={node} />
        ))}
      </div>
    </div>
  )
}

export function HighLevelArchitecture() {
  const { t } = useLanguage()
  const [activeId, setActiveId] = useState(hlaDiagrams[0].id)
  const active = hlaDiagrams.find((d) => d.id === activeId) ?? hlaDiagrams[0]

  return (
    <div className="hla-section">
      <div className="hla-tabs" role="tablist">
        {hlaDiagrams.map((diagram) => (
          <button
            key={diagram.id}
            type="button"
            role="tab"
            aria-selected={activeId === diagram.id}
            className={activeId === diagram.id ? 'active' : ''}
            onClick={() => setActiveId(diagram.id)}
          >
            {t(diagram.title)}
          </button>
        ))}
      </div>

      <div className="hla-diagram-card" role="tabpanel">
        <div className="hla-diagram-header">
          <h4>{t(active.title)}</h4>
          <p>{t(active.description)}</p>
        </div>

        <div className={`hla-diagram hla-diagram-${active.layout}`}>
          {active.layout === 'stack' &&
            active.layers.map((layer, i) => (
              <div key={layer.label.en} className="hla-stack-item">
                <DiagramLayer layer={layer} layout={active.layout} />
                {i < active.layers.length - 1 && <div className="hla-arrow">↓</div>}
              </div>
            ))}

          {active.layout === 'grid' &&
            active.layers.map((layer) => (
              <DiagramLayer key={layer.label.en} layer={layer} layout={active.layout} />
            ))}

          {active.layout === 'columns' && (
            <div className="hla-columns">
              {active.layers.map((layer) => (
                <DiagramLayer key={layer.label.en} layer={layer} layout={active.layout} />
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="hla-legend">
        {t({
          en: 'Phase badges indicate when each component is delivered in the 3-month timeline.',
          fr: 'Les badges de phase indiquent quand chaque composant est livré dans l\'échéancier de 3 mois.',
        })}
      </p>
    </div>
  )
}
