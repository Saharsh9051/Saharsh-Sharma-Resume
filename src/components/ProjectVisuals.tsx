interface ProjectVisualProps {
  visualKey: 'portal' | 'technokart' | 'sarathi' | 'password-manager' | 'helmet-iot';
}

export function ProjectVisual({ visualKey }: ProjectVisualProps) {
  if (visualKey === 'portal') {
    return (
      <svg
        viewBox="0 0 640 280"
        role="img"
        aria-label="System schematic for Student Portal, Task Manager, Airtable Sync, Python SMTP, and Gemini AI Support"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="portalGlow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#050505" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="280" fill="#080B11" />
        <rect width="640" height="280" fill="url(#portalGlow)" />

        {/* Subtle grid */}
        <path
          d="M0 70 H640 M0 140 H640 M0 210 H640 M160 0 V280 M320 0 V280 M480 0 V280"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />

        {/* Flow connectors */}
        <path
          d="M175 140 H245 M395 105 H465 M395 175 H465"
          stroke="#3B82F6"
          strokeOpacity="0.55"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Left Node: React Portal */}
        <rect
          x="36"
          y="88"
          width="140"
          height="104"
          rx="12"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="52" y="114" fill="#60A5FA" fontSize="10" fontFamily="var(--font-mono)">
          REACT.JS HUB
        </text>
        <text x="52" y="138" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="var(--font-display)">
          Student Portal
        </text>
        <text x="52" y="158" fill="#9CA3AF" fontSize="11" fontFamily="var(--font-sans)">
          Task Assignment
        </text>
        <text x="52" y="174" fill="#9CA3AF" fontSize="11" fontFamily="var(--font-sans)">
          Onboarding Views
        </text>

        {/* Center Node: Airtable & REST Orchestrator */}
        <rect
          x="245"
          y="74"
          width="150"
          height="132"
          rx="12"
          fill="#111A2E"
          stroke="#3B82F6"
          strokeOpacity="0.65"
        />
        <text x="261" y="102" fill="#93C5FD" fontSize="10" fontFamily="var(--font-mono)">
          API CORE
        </text>
        <text x="261" y="128" fill="#FFFFFF" fontSize="14" fontWeight="600" fontFamily="var(--font-display)">
          Airtable + REST
        </text>
        <text x="261" y="150" fill="#D1D5DB" fontSize="11" fontFamily="var(--font-sans)">
          Cohort Pipelines
        </text>
        <text x="261" y="168" fill="#D1D5DB" fontSize="11" fontFamily="var(--font-sans)">
          Real-Time Sync
        </text>
        <text x="261" y="186" fill="#93C5FD" fontSize="10" fontFamily="var(--font-mono)">
          Production
        </text>

        {/* Top Right Node: Python SMTP */}
        <rect
          x="465"
          y="58"
          width="140"
          height="74"
          rx="10"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="480" y="84" fill="#60A5FA" fontSize="10" fontFamily="var(--font-mono)">
          PYTHON SMTP
        </text>
        <text x="480" y="108" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="var(--font-display)">
          Auto Notifications
        </text>

        {/* Bottom Right Node: Gemini Chatbots */}
        <rect
          x="465"
          y="148"
          width="140"
          height="74"
          rx="10"
          fill="#0F141F"
          stroke="rgba(96,165,250,0.4)"
        />
        <text x="480" y="174" fill="#60A5FA" fontSize="10" fontFamily="var(--font-mono)">
          GEMINI API
        </text>
        <text x="480" y="198" fill="#F8FAFC" fontSize="12" fontWeight="600" fontFamily="var(--font-display)">
          24/7 AI Support
        </text>
      </svg>
    );
  }

  if (visualKey === 'technokart') {
    return (
      <svg
        viewBox="0 0 420 220"
        role="img"
        aria-label="System schematic for TechnoKart 10-minute campus quick commerce with Firebase, GCP, and Gemini semantic search"
        className="h-full w-full"
      >
        <rect width="420" height="220" fill="#080B11" />
        <circle cx="330" cy="40" r="110" fill="#2563EB" fillOpacity="0.12" />

        {/* Delivery ETA Arc */}
        <path
          d="M42 148 C 125 98, 245 98, 368 134"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <circle cx="42" cy="148" r="5" fill="#60A5FA" />
        <circle cx="204" cy="108" r="6" fill="#2563EB" stroke="#93C5FD" strokeWidth="2" />
        <circle cx="368" cy="134" r="5" fill="#60A5FA" />

        {/* Metric Block */}
        <text x="32" y="38" fill="#60A5FA" fontSize="10" fontFamily="var(--font-mono)">
          CAMPUS QUICK COMMERCE
        </text>
        <text x="32" y="70" fill="#FFFFFF" fontSize="27" fontWeight="700" fontFamily="var(--font-display)">
          10-Min Delivery
        </text>

        {/* Bottom Stack Nodes */}
        <rect
          x="32"
          y="168"
          width="112"
          height="32"
          rx="6"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.12)"
        />
        <text x="88" y="188" textAnchor="middle" fill="#E5E7EB" fontSize="10" fontFamily="var(--font-mono)">
          React + Vite
        </text>

        <rect
          x="154"
          y="168"
          width="112"
          height="32"
          rx="6"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.12)"
        />
        <text x="210" y="188" textAnchor="middle" fill="#E5E7EB" fontSize="10" fontFamily="var(--font-mono)">
          Firebase + GCP
        </text>

        <rect
          x="276"
          y="168"
          width="112"
          height="32"
          rx="6"
          fill="#111A2E"
          stroke="#3B82F6"
          strokeOpacity="0.6"
        />
        <text x="332" y="188" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="var(--font-mono)">
          Gemini Search
        </text>
      </svg>
    );
  }

  if (visualKey === 'password-manager') {
    return (
      <svg
        viewBox="0 0 420 220"
        role="img"
        aria-label="System schematic for Password Manager encrypted vault with React UI, encryption protocols, Firebase, and SQL storage"
        className="h-full w-full"
      >
        <rect width="420" height="220" fill="#080B11" />
        <circle cx="210" cy="105" r="95" fill="#2563EB" fillOpacity="0.1" />

        {/* Connectors */}
        <path
          d="M126 105 H166 M254 105 H294"
          stroke="#60A5FA"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Left: Client Vault */}
        <rect
          x="26"
          y="72"
          width="100"
          height="66"
          rx="10"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="76" y="98" textAnchor="middle" fill="#60A5FA" fontSize="9.5" fontFamily="var(--font-mono)">
          CLIENT UI
        </text>
        <text x="76" y="118" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="600" fontFamily="var(--font-display)">
          React Vault
        </text>

        {/* Center: Encryption Core */}
        <rect
          x="166"
          y="58"
          width="88"
          height="94"
          rx="12"
          fill="#101829"
          stroke="#3B82F6"
          strokeOpacity="0.7"
          strokeWidth="1.5"
        />
        {/* Clean geometric shield glyph */}
        <path
          d="M210 76 L224 82 V95 C224 104 218 111 210 115 C202 111 196 104 196 95 V82 Z"
          fill="none"
          stroke="#93C5FD"
          strokeWidth="1.5"
        />
        <text x="210" y="136" textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="var(--font-mono)">
          ENCRYPTED
        </text>

        {/* Right: Dual Storage */}
        <rect
          x="294"
          y="60"
          width="100"
          height="38"
          rx="8"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="344" y="83" textAnchor="middle" fill="#E5E7EB" fontSize="11" fontFamily="var(--font-mono)">
          Firebase
        </text>

        <rect
          x="294"
          y="112"
          width="100"
          height="38"
          rx="8"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="344" y="135" textAnchor="middle" fill="#E5E7EB" fontSize="11" fontFamily="var(--font-mono)">
          SQL Store
        </text>

        <text x="210" y="188" textAnchor="middle" fill="#9CA3AF" fontSize="10.5" fontFamily="var(--font-mono)">
          PRIVACY-FIRST CREDENTIAL ARCHITECTURE
        </text>
      </svg>
    );
  }

  if (visualKey === 'helmet-iot') {
    return (
      <svg
        viewBox="0 0 420 220"
        role="img"
        aria-label="System schematic for Helmet-Based IoT safety system connecting helmet sensor via ESP32 and RF link to bike ignition interlock"
        className="h-full w-full"
      >
        <rect width="420" height="220" fill="#080B11" />
        <circle cx="210" cy="110" r="88" fill="#2563EB" fillOpacity="0.1" />

        {/* Wireless RF Signal Arcs */}
        <path
          d="M174 88 A 28 28 0 0 1 174 128"
          fill="none"
          stroke="#60A5FA"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M188 78 A 40 40 0 0 1 188 138"
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M232 138 A 40 40 0 0 1 232 78"
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <path
          d="M246 128 A 28 28 0 0 1 246 88"
          fill="none"
          stroke="#60A5FA"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Helmet Unit */}
        <rect
          x="26"
          y="68"
          width="126"
          height="80"
          rx="12"
          fill="#0F141F"
          stroke="rgba(255,255,255,0.14)"
        />
        <text x="89" y="94" textAnchor="middle" fill="#60A5FA" fontSize="9.5" fontFamily="var(--font-mono)">
          SMART HELMET
        </text>
        <text x="89" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">
          Wear Sensor
        </text>
        <text x="89" y="132" textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="var(--font-mono)">
          RF TX · ESP32
        </text>

        {/* Center RF Label */}
        <text x="210" y="112" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="var(--font-mono)">
          RF LINK
        </text>

        {/* Bike Ignition Interlock */}
        <rect
          x="268"
          y="68"
          width="126"
          height="80"
          rx="12"
          fill="#101829"
          stroke="#3B82F6"
          strokeOpacity="0.65"
        />
        <text x="331" y="94" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontFamily="var(--font-mono)">
          BIKE MODULE
        </text>
        <text x="331" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="600" fontFamily="var(--font-display)">
          Ignition Gate
        </text>
        <text x="331" y="132" textAnchor="middle" fill="#D1D5DB" fontSize="10" fontFamily="var(--font-mono)">
          Arduino · ESP32
        </text>

        <text x="210" y="188" textAnchor="middle" fill="#9CA3AF" fontSize="10.5" fontFamily="var(--font-mono)">
          REAL-TIME HARDWARE SAFETY INTERLOCK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 220"
      role="img"
      aria-label="System schematic for Sarathi AI Future Self recommendation engine generating exam prep, daily routines, and wellness plans"
      className="h-full w-full"
    >
      <rect width="420" height="220" fill="#080B11" />
      <circle cx="95" cy="110" r="85" fill="#2563EB" fillOpacity="0.11" />

      {/* Central ML Hub */}
      <circle cx="110" cy="110" r="44" fill="#101726" stroke="#3B82F6" strokeOpacity="0.7" strokeWidth="1.5" />
      <text x="110" y="106" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="var(--font-mono)">
        PYTHON ML
      </text>
      <text x="110" y="123" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="var(--font-display)">
        Sarathi AI
      </text>

      {/* Branch lines */}
      <path
        d="M154 96 L224 58 M154 110 L224 110 M154 124 L224 162"
        stroke="#60A5FA"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />

      {/* Three Personalized Plan Outputs */}
      <rect x="224" y="38" width="164" height="38" rx="8" fill="#0F141F" stroke="rgba(255,255,255,0.12)" />
      <text x="240" y="61" fill="#F8FAFC" fontSize="11.5" fontFamily="var(--font-sans)">
        Exam Prep Schedules
      </text>

      <rect x="224" y="91" width="164" height="38" rx="8" fill="#0F141F" stroke="rgba(255,255,255,0.12)" />
      <text x="240" y="114" fill="#F8FAFC" fontSize="11.5" fontFamily="var(--font-sans)">
        Adaptive Daily Routines
      </text>

      <rect x="224" y="144" width="164" height="38" rx="8" fill="#0F141F" stroke="rgba(255,255,255,0.12)" />
      <text x="240" y="167" fill="#F8FAFC" fontSize="11.5" fontFamily="var(--font-sans)">
        Student Wellness Plans
      </text>
    </svg>
  );
}
