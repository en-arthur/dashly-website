'use client';

import { motion } from 'framer-motion';
import styles from './PhoneMockup.module.css';

/* SVG phone mockup showing a live-tracking screen */
export default function PhoneMockup() {
  return (
    <motion.div
      className={styles.wrap}
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 320 620"
        className={styles.phone}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Phone mockup showing Dashly live rider tracking"
      >
        {/* Phone shell */}
        <rect x="2" y="2" width="316" height="616" rx="40" fill="#09090B" />
        <rect x="10" y="10" width="300" height="600" rx="34" fill="#18181B" />

        {/* Screen area */}
        <rect x="12" y="12" width="296" height="596" rx="32" fill="#FAFAFA" />

        {/* Status bar */}
        <rect x="12" y="12" width="296" height="40" rx="0" fill="#FAFAFA" />
        <text x="28" y="34" fill="#09090B" fontSize="11" fontWeight="600" fontFamily="system-ui">9:41</text>
        {/* Battery */}
        <rect x="263" y="23" width="22" height="11" rx="2" fill="none" stroke="#09090B" strokeWidth="1.5" />
        <rect x="285" y="26" width="2" height="5" rx="1" fill="#09090B" />
        <rect x="265" y="25" width="16" height="7" rx="1" fill="#16A34A" />
        {/* Signal */}
        <rect x="246" y="28" width="2" height="6" rx="1" fill="#09090B" />
        <rect x="250" y="25" width="2" height="9" rx="1" fill="#09090B" />
        <rect x="254" y="22" width="2" height="12" rx="1" fill="#09090B" />
        {/* Dynamic island */}
        <rect x="120" y="18" width="80" height="22" rx="11" fill="#09090B" />

        {/* App header */}
        <rect x="12" y="52" width="296" height="52" fill="#FFFFFF" />
        <image href="/images/brand/dashly-icon-mark.png" x="28" y="61" width="16" height="16" />
        <text x="50" y="74" fill="#09090B" fontSize="14" fontWeight="700" fontFamily="system-ui">Dashly</text>
        <text x="28" y="92" fill="#71717A" fontSize="11" fontFamily="system-ui">Live tracking</text>
        {/* Rider avatar circle */}
        <circle cx="280" cy="78" r="18" fill="#F4F4F5" />
        <circle cx="280" cy="74" r="8" fill="#D4D4D8" />
        <ellipse cx="280" cy="94" rx="12" ry="7" fill="#D4D4D8" />

        {/* Map background */}
        <rect x="12" y="104" width="296" height="240" fill="#F4F4F5" />

        {/* Map roads */}
        <line x1="12" y1="180" x2="308" y2="180" stroke="#E4E4E7" strokeWidth="8" />
        <line x1="12" y1="230" x2="308" y2="230" stroke="#E4E4E7" strokeWidth="8" />
        <line x1="100" y1="104" x2="100" y2="344" stroke="#E4E4E7" strokeWidth="8" />
        <line x1="200" y1="104" x2="200" y2="344" stroke="#E4E4E7" strokeWidth="8" />
        <line x1="12" y1="290" x2="308" y2="290" stroke="#E4E4E7" strokeWidth="8" />

        {/* Route line */}
        <polyline points="80,310 80,230 160,230 160,165" fill="none" stroke="#09090B" strokeWidth="2.5" strokeDasharray="6,4" strokeLinecap="round" />

        {/* Destination pin */}
        <circle cx="160" cy="155" r="12" fill="#09090B" />
        <circle cx="160" cy="155" r="5" fill="#FFFFFF" />
        <line x1="160" y1="167" x2="160" y2="175" stroke="#09090B" strokeWidth="2" />

        {/* Rider dot */}
        <motion.circle
          cx="80"
          cy="315"
          r="14"
          fill="rgba(9, 9, 11, 0.12)"
          animate={{ scale: [1, 1.45, 1], opacity: [0.55, 0, 0.55] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '80px 315px' }}
        />
        <circle cx="80" cy="315" r="14" fill="#FFFFFF" stroke="#09090B" strokeWidth="2" />
        <circle cx="80" cy="315" r="6" fill="#09090B" />
        {/* Direction arrow */}
        <polygon points="80,297 86,308 74,308" fill="#09090B" />

        {/* ETA badge on map */}
        <rect x="176" y="118" width="118" height="36" rx="8" fill="#FFFFFF" stroke="#E4E4E7" strokeWidth="1" />
        <text x="186" y="133" fill="#71717A" fontSize="9" fontFamily="system-ui">Estimated arrival</text>
        <text x="186" y="148" fill="#09090B" fontSize="12" fontWeight="700" fontFamily="system-ui">~[X] mins</text>

        {/* Bottom panel */}
        <rect x="12" y="344" width="296" height="264" rx="0" fill="#FFFFFF" />

        {/* Order info card */}
        <rect x="24" y="356" width="272" height="80" rx="12" fill="#FAFAFA" />
        <text x="40" y="380" fill="#71717A" fontSize="10" fontFamily="system-ui">Rider</text>
        <text x="40" y="397" fill="#09090B" fontSize="13" fontWeight="600" fontFamily="system-ui">Kwame A.</text>
        <text x="40" y="412" fill="#71717A" fontSize="10" fontFamily="system-ui">Electric bike · En route</text>
        {/* Rider avatar mini */}
        <circle cx="264" cy="390" r="18" fill="#E4E4E7" />
        <circle cx="264" cy="385" r="7" fill="#A1A1AA" />
        <ellipse cx="264" cy="402" rx="10" ry="6" fill="#A1A1AA" />

        {/* Delivery PIN */}
        <text x="24" y="460" fill="#71717A" fontSize="10" fontFamily="system-ui" fontWeight="500">DELIVERY PIN</text>
        <rect x="24" y="468" width="272" height="52" rx="12" fill="#09090B" />
        <text x="160" y="500" fill="#FFFFFF" fontSize="22" fontWeight="700" fontFamily="system-ui" textAnchor="middle" letterSpacing="8">4 7 2 1</text>

        {/* Share PIN button */}
        <rect x="24" y="532" width="272" height="44" rx="12" fill="#F4F4F5" />
        <text x="160" y="559" fill="#09090B" fontSize="12" fontWeight="500" fontFamily="system-ui" textAnchor="middle">Share PIN with recipient</text>

        {/* Bottom home indicator */}
        <rect x="130" y="590" width="60" height="4" rx="2" fill="#D4D4D8" />

        {/* Phone side buttons */}
        <rect x="0" y="140" width="3" height="40" rx="1.5" fill="#3F3F46" />
        <rect x="0" y="192" width="3" height="60" rx="1.5" fill="#3F3F46" />
        <rect x="0" y="264" width="3" height="60" rx="1.5" fill="#3F3F46" />
        <rect x="317" y="200" width="3" height="80" rx="1.5" fill="#3F3F46" />
      </svg>
    </motion.div>
  );
}
