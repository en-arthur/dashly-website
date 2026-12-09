import styles from './Coverage.module.css';

const cities = [
  {
    name: 'Sekondi-Takoradi',
    detail: 'City centre & surrounding neighbourhoods',
    status: 'Active at launch',
    active: true,
  },
  {
    name: 'Accra',
    detail: 'Phase 2 expansion',
    status: 'Coming soon',
    active: false,
  },
  {
    name: 'Kumasi',
    detail: 'Phase 2 expansion',
    status: 'Coming soon',
    active: false,
  },
  {
    name: 'More cities — TBA',
    detail: 'Request your city on the waitlist',
    status: 'Coming soon',
    active: false,
  },
];

export default function Coverage({ id = 'coverage' }) {
  return (
    <section id={id} className={`section ${styles.section}`} aria-labelledby="coverage-heading">
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.mapCard} aria-label="Coverage area indicator" role="img">
            <div className={styles.mapHeader}>
              <span className={styles.mapHeaderTitle}>Launch zone</span>
              <span className={styles.liveTag}>
                <span className={styles.liveDot} aria-hidden="true" />
                Phase 1 · Western Region
              </span>
            </div>

            <svg viewBox="0 0 400 260" className={styles.mapSvg} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="400" height="260" fill="#F4F4F5" rx="12" />
              {/* Subtle street grid */}
              <line x1="0" y1="70" x2="400" y2="70" stroke="#E4E4E7" strokeWidth="6" />
              <line x1="0" y1="130" x2="400" y2="130" stroke="#E4E4E7" strokeWidth="6" />
              <line x1="0" y1="195" x2="400" y2="195" stroke="#E4E4E7" strokeWidth="6" />
              <line x1="85" y1="0" x2="85" y2="260" stroke="#E4E4E7" strokeWidth="6" />
              <line x1="200" y1="0" x2="200" y2="260" stroke="#E4E4E7" strokeWidth="6" />
              <line x1="315" y1="0" x2="315" y2="260" stroke="#E4E4E7" strokeWidth="6" />

              {/* Outer & inner coverage zones */}
              <circle cx="200" cy="130" r="96" fill="rgba(9,9,11,0.04)" stroke="#A1A1AA" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="200" cy="130" r="64" fill="rgba(9,9,11,0.06)" stroke="#09090B" strokeWidth="1.5" strokeDasharray="6 4" />

              {/* Expansion nodes */}
              <circle cx="85" cy="70" r="5" fill="#D4D4D8" />
              <circle cx="315" cy="70" r="5" fill="#D4D4D8" />
              <circle cx="315" cy="195" r="5" fill="#D4D4D8" />

              {/* Active city pin */}
              <circle cx="200" cy="130" r="18" fill="rgba(22,163,74,0.16)" />
              <circle cx="200" cy="130" r="10" fill="#09090B" />
              <circle cx="200" cy="130" r="4" fill="#16A34A" />

              {/* City label */}
              <rect x="132" y="152" width="136" height="30" rx="8" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
              <text x="200" y="171" fill="#09090B" fontSize="11.5" fontWeight="600" fontFamily="system-ui, sans-serif" textAnchor="middle">
                Sekondi-Takoradi
              </text>
            </svg>
          </div>

          <div className={styles.text}>
            <span className="chip chip-neutral">Coverage</span>
            <h2 id="coverage-heading" className={`heading-lg ${styles.heading}`}>
              Starting in<br />Sekondi-Takoradi
            </h2>
            <p className={`body ${styles.sub}`}>
              Dashly launches first in Sekondi-Takoradi — covering the city and
              surrounding neighbourhoods. More cities will follow.
            </p>

            <ul className={styles.cityList} aria-label="Launch cities">
              {cities.map((city) => (
                <li
                  key={city.name}
                  className={`${styles.cityRow} ${city.active ? styles.cityRowActive : ''}`}
                >
                  <div className={styles.cityInfo}>
                    <span
                      className={`${styles.statusDot} ${city.active ? styles.statusDotActive : ''}`}
                      aria-hidden="true"
                    />
                    <div className={styles.cityMeta}>
                      <span className={styles.cityName}>{city.name}</span>
                      <span className={styles.cityDetail}>{city.detail}</span>
                    </div>
                  </div>
                  <span className={`chip ${city.active ? 'chip-active' : 'chip-outline'} ${styles.cityBadge}`}>
                    {city.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
