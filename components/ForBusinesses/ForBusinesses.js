import styles from './ForBusinesses.module.css';

const useCases = [
  {
    title: 'Retail shops',
    desc: 'Send orders out from your store every day without hiring your own rider.',
  },
  {
    title: 'Pharmacies',
    desc: 'Deliver prescriptions and health products to customers who cannot come in.',
  },
  {
    title: 'Food vendors',
    desc: 'Get hot meals to customers faster with live tracking and PIN confirmation.',
  },
  {
    title: 'Logistics hubs',
    desc: 'Collect from multiple suppliers and consolidate deliveries into one trip.',
  },
];

export default function ForBusinesses() {
  return (
    <section id="business" className="section" aria-labelledby="business-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.text}>
            <span className="chip chip-neutral">For businesses</span>
            <h2 id="business-heading" className="heading-lg" style={{ marginTop: 'var(--sp-4)' }}>
              You send a lot.<br />We make that easier.
            </h2>
            <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-4)', maxWidth: '440px' }}>
              Dashly works for shops, pharmacies, food vendors and any business that
              dispatches parcels regularly. Multi-stop, scheduled pickups and simple
              bulk booking — all in one place.
            </p>
            <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-3)', maxWidth: '440px' }}>
              Business accounts and volume pricing are coming at launch.
              Join the waitlist and tell us about your operation.
            </p>
          </div>

          <div className={styles.useCaseGrid} role="list">
            {useCases.map((u) => (
              <div key={u.title} className={styles.useCase} role="listitem">
                <h3 className="label">{u.title}</h3>
                <p className="caption" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-1)' }}>
                  {u.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
