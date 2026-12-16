// Decorative SVG illustrations shown on the blue gradient project tiles.
const W = '#fff'
const GOLD = '#e8b13c'

export default function ProjectArt({ kind }) {
  return (
    <svg viewBox="0 0 400 400" className="art" aria-hidden="true" fill="none" stroke={W} strokeWidth="2">
      {kind === 'agents' && (
        <g>
          <circle cx="200" cy="210" r="110" strokeDasharray="3 6" opacity=".7" />
          <line x1="200" y1="210" x2="200" y2="100" />
          <line x1="200" y1="210" x2="100" y2="165" stroke={GOLD} />
          <line x1="200" y1="210" x2="300" y2="165" stroke={GOLD} />
          <circle cx="200" cy="100" r="13" fill={W} />
          <circle cx="100" cy="165" r="13" fill={W} />
          <circle cx="300" cy="165" r="13" fill={W} />
          <circle cx="200" cy="230" r="46" fill="#2a3ad8" />
          <text x="200" y="237" textAnchor="middle" fill={W} stroke="none" fontSize="20" fontWeight="700" fontFamily="Archivo Variable, Arial">LLM</text>
        </g>
      )}
      {kind === 'geo' && (
        <g opacity=".95">
          {[80, 125, 170, 215, 260, 305].map((p) => <line key={'v' + p} x1={p} y1="85" x2={p} y2="300" opacity=".55" />)}
          {[85, 130, 175, 220, 265, 300].map((p) => <line key={'h' + p} x1="80" y1={p} x2="305" y2={p} opacity=".55" />)}
          <path d="M200 255 C170 215 150 195 150 165 a50 50 0 1 1 100 0 C250 195 230 215 200 255Z" fill={W} stroke="none" />
          <circle cx="200" cy="165" r="17" fill="#2a3ad8" stroke="none" />
          <rect x="190" y="252" width="20" height="8" fill={GOLD} stroke="none" />
        </g>
      )}
      {kind === 'integration' && (
        <g>
          {[110, 165, 220].map((y) => <rect key={y} x="55" y={y - 22} width="74" height="44" rx="6" />)}
          <path d="M129 88 C190 88 170 165 215 165" /><path d="M129 143 C165 143 170 165 215 165" /><path d="M129 198 C190 198 170 165 215 165" />
          <circle cx="215" cy="165" r="22" fill={GOLD} stroke="none" />
          <text x="215" y="170" textAnchor="middle" fill="#2b2b2b" stroke="none" fontSize="13" fontFamily="Georgia, serif">dedup</text>
          <path d="M237 165 C265 165 255 165 275 165" />
          <rect x="275" y="125" width="85" height="80" rx="6" />
          <text x="318" y="170" textAnchor="middle" fill={W} stroke="none" fontSize="15" fontFamily="Georgia, serif">schema</text>
        </g>
      )}
      {kind === 'contracts' && (
        <g>
          <rect x="110" y="70" width="140" height="180" rx="10" />
          <rect x="140" y="95" width="120" height="180" rx="10" opacity=".6" />
          <line x1="130" y1="105" x2="215" y2="105" /><line x1="130" y1="135" x2="215" y2="135" /><line x1="130" y1="165" x2="190" y2="165" />
          <circle cx="262" cy="258" r="30" fill={GOLD} stroke="none" />
          <line x1="262" y1="244" x2="262" y2="260" stroke="#222" strokeWidth="5" strokeLinecap="round" />
          <circle cx="262" cy="271" r="3" fill="#222" stroke="none" />
        </g>
      )}
    </svg>
  )
}
