import styles from './Coverage.module.css';

export default function Coverage() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="coverage-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.map} aria-label="Coverage area indicator" role="img">
            {/* Simple abstract map graphic */}
            <svg viewBox="0 0 400 280" className={styles.mapSvg} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              {/* Background */}
              <rect width="400" height="280" fill="#F4F4F5" rx="16"/>
              {/* Road grid */}
              <line x1="0" y1="100" x2="400" y2="100" stroke="#E4E4E7" strokeWidth="8"/>
              <line x1="0" y1="160" x2="400" y2="160" stroke="#E4E4E7" strokeWidth="8"/>
              <line x1="0" y1="220" x2="400" y2="220" stroke="#E4E4E7" strokeWidth="8"/>
              <line x1="80" y1="0" x2="80" y2="280" stroke="#E4E4E7" strokeWidth="8"/>
              <line x1="180" y1="0" x2="180" y2="280" stroke="#E4E4E7" strokeWidth="8"/>
              <line x1="300" y1="0" x2="300" y2="280" stroke="#E4E4E7" strokeWidth="8"/>
              {/* Coverage circle */}
              <circle cx="200" cy="140" r="100" fill="rgba(9,9,11,0.06)" stroke="#09090B" strokeWidth="1.5" strokeDasharray="6 4"/>
              {/* City center pin */}
              <circle cx="200" cy="140" r="12" fill="#09090B"/>
              <circle cx="200" cy="140" r="5" fill="#fff"/>
              {/* City name label */}
              <rect x="140" y="162" width="120" height="28" rx="6" fill="#fff" stroke="#E4E4E7" strokeWidth="1"/>
              <text x="200" y="181" fill="#09090B" fontSize="11" fontWeight="600" fontFamily="system-ui" textAnchor="middle">Sekondi-Takoradi</text>
              {/* Coming soon pins */}
              <circle cx="80" cy="60" r="6" fill="#D4D4D8"/>
              <circle cx="330" cy="55" r="6" fill="#D4D4D8"/>
              <circle cx="350" cy="200" r="6" fill="#D4D4D8"/>
            </svg>
          </div>

          <div className={styles.text}>
            <span className="chip chip-neutral">Coverage</span>
            <h2 id="coverage-heading" className="heading-lg" style={{ marginTop: 'var(--sp-4)' }}>
              Starting in<br />Sekondi-Takoradi
            </h2>
            <p className="body" style={{ color: 'var(--text-secondary)', marginTop: 'var(--sp-4)' }}>
              Dashly launches first in Sekondi-Takoradi — covering the city and
              surrounding neighbourhoods. More cities will follow.
            </p>

            <div className={styles.cityList}>
              <div className={styles.cityRow}>
                <span className="chip chip-active">Active at launch</span>
                <span className="label">Sekondi-Takoradi</span>
              </div>
              <div className={styles.cityRow}>
                <span className="chip chip-outline">Coming soon</span>
                <span className="label" style={{ color: 'var(--text-secondary)' }}>Accra</span>
              </div>
              <div className={styles.cityRow}>
                <span className="chip chip-outline">Coming soon</span>
                <span className="label" style={{ color: 'var(--text-secondary)' }}>Kumasi</span>
              </div>
              <div className={styles.cityRow}>
                <span className="chip chip-outline">Coming soon</span>
                <span className="label" style={{ color: 'var(--text-secondary)' }}>More cities — TBA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
