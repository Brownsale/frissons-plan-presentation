export function ArchitectureDiagram() {
  return (
    <div className="architecture-diagram">
      <div className="arch-layer">
        <span className="arch-label">Users</span>
        <div className="arch-nodes">
          <div className="arch-node">🌐 Web Browser</div>
          <div className="arch-node">📱 Mobile App</div>
        </div>
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-layer edge">
        <span className="arch-label">Edge</span>
        <div className="arch-nodes">
          <div className="arch-node primary">☁️ Cloudflare Pro</div>
        </div>
        <span className="arch-sub">WAF · DDoS · Rate-Limit · Turnstile</span>
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-layer platform">
        <span className="arch-label">AWS ca-central-1</span>
        <div className="arch-nodes">
          <div className="arch-node">⚖️ ALB</div>
          <div className="arch-node primary">🚀 NestJS API</div>
          <div className="arch-node">🗄️ PostgreSQL</div>
          <div className="arch-node">⚡ Redis</div>
        </div>
      </div>
      <div className="arch-arrow">↓</div>
      <div className="arch-layer external">
        <span className="arch-label">External</span>
        <div className="arch-nodes">
          <div className="arch-node">💳 Stripe</div>
          <div className="arch-node">🎥 5centsCDN</div>
          <div className="arch-node">📧 AWS SES</div>
          <div className="arch-node">📝 WordPress</div>
        </div>
      </div>
    </div>
  )
}
