export function ArchitectureDiagram() {
  return (
    <div className="surface overflow-x-auto rounded-xl p-6 sm:p-8">
      <svg
        viewBox="0 0 920 320"
        className="mx-auto w-full min-w-[640px] max-w-4xl"
        role="img"
        aria-label="Siamese ResNet18 architecture"
      >
        <defs>
          <linearGradient id="branch" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#5eead4" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Pre branch */}
        <rect x="20" y="36" width="120" height="72" rx="10" fill="url(#branch)" stroke="#22d3ee" />
        <text x="80" y="68" textAnchor="middle" fill="#f8fafc" fontSize="14" fontFamily="DM Sans, sans-serif">
          PRE image
        </text>
        <text x="80" y="88" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="DM Sans, sans-serif">
          224×224
        </text>

        <rect x="20" y="212" width="120" height="72" rx="10" fill="url(#branch)" stroke="#5eead4" />
        <text x="80" y="244" textAnchor="middle" fill="#f8fafc" fontSize="14" fontFamily="DM Sans, sans-serif">
          POST image
        </text>
        <text x="80" y="264" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="DM Sans, sans-serif">
          224×224
        </text>

        {/* Shared encoder */}
        <rect x="200" y="100" width="180" height="120" rx="12" fill="#122538" stroke="#22d3ee" strokeWidth="1.5" />
        <text x="290" y="145" textAnchor="middle" fill="#22d3ee" fontSize="12" letterSpacing="0.12em" fontFamily="Syne, sans-serif">
          SHARED
        </text>
        <text x="290" y="168" textAnchor="middle" fill="#f8fafc" fontSize="16" fontFamily="Syne, sans-serif">
          ResNet18
        </text>
        <text x="290" y="190" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="DM Sans, sans-serif">
          tied weights
        </text>

        <path d="M140 72 H170 V160 H200" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <path d="M140 248 H170 V160" fill="none" stroke="#64748b" strokeWidth="1.5" />

        {/* Features */}
        <rect x="430" y="48" width="100" height="56" rx="8" fill="#163049" stroke="#475569" />
        <text x="480" y="82" textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="DM Sans, sans-serif">
          f_pre
        </text>
        <rect x="430" y="216" width="100" height="56" rx="8" fill="#163049" stroke="#475569" />
        <text x="480" y="250" textAnchor="middle" fill="#f8fafc" fontSize="13" fontFamily="DM Sans, sans-serif">
          f_post
        </text>

        <path d="M380 140 H405 V76 H430" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <path d="M380 180 H405 V244 H430" fill="none" stroke="#64748b" strokeWidth="1.5" />

        {/* Abs diff */}
        <rect x="580" y="124" width="120" height="72" rx="10" fill="#0b1c2d" stroke="#5eead4" strokeWidth="1.5" />
        <text x="640" y="156" textAnchor="middle" fill="#5eead4" fontSize="13" fontFamily="Syne, sans-serif">
          |f_pre − f_post|
        </text>
        <text x="640" y="176" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="DM Sans, sans-serif">
          abs feature diff
        </text>

        <path d="M530 76 H555 V160 H580" fill="none" stroke="#64748b" strokeWidth="1.5" />
        <path d="M530 244 H555 V160" fill="none" stroke="#64748b" strokeWidth="1.5" />

        {/* Head */}
        <rect x="750" y="100" width="150" height="120" rx="12" fill="#122538" stroke="#22d3ee" />
        <text x="825" y="140" textAnchor="middle" fill="#f8fafc" fontSize="14" fontFamily="Syne, sans-serif">
          MLP head
        </text>
        <text x="825" y="164" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="DM Sans, sans-serif">
          512 → 256 → 4
        </text>
        <text x="825" y="188" textAnchor="middle" fill="#22d3ee" fontSize="12" fontFamily="DM Sans, sans-serif">
          damage class
        </text>

        <path d="M700 160 H750" fill="none" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrow)" />
      </svg>
      <p className="mt-4 text-center text-sm text-mute">
        Siamese twin encoders share ResNet18 weights; absolute difference drives the 4-class head.
      </p>
    </div>
  );
}
