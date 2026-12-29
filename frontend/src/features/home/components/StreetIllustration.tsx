type House = {
  x: number
  width: number
  height: number
  wall: string
  door: string
}

const GROUND = 220

const houses: House[] = [
  { x: 0, width: 170, height: 118, wall: 'fill-white', door: 'fill-brand' },
  { x: 170, width: 130, height: 168, wall: 'fill-clay', door: 'fill-ink' },
  { x: 300, width: 190, height: 104, wall: 'fill-brand', door: 'fill-sun' },
  { x: 640, width: 150, height: 146, wall: 'fill-white', door: 'fill-clay' },
  { x: 790, width: 180, height: 112, wall: 'fill-clay', door: 'fill-white' },
  { x: 970, width: 230, height: 172, wall: 'fill-brand', door: 'fill-clay' },
]

function House({ x, width, height, wall, door }: House) {
  const top = GROUND - height
  const hasUpperFloor = height > 140
  const windowClass = wall === 'fill-white' ? 'fill-ink' : 'fill-sun-soft'

  return (
    <g>
      <rect x={x} y={top} width={width} height={height} className={wall} />
      <rect
        x={x + width - 22}
        y={top}
        width="22"
        height={height}
        className="fill-ink/15"
      />
      <rect x={x - 4} y={top - 8} width={width + 8} height="12" className="fill-ink" />
      <rect x={x + 22} y={GROUND - 68} width="36" height="68" className={door} />
      <rect x={x + 78} y={GROUND - 66} width="30" height="30" className={windowClass} />
      {hasUpperFloor &&
        [22, 78].map((offset) => (
          <rect
            key={offset}
            x={x + offset}
            y={top + 22}
            width="30"
            height="30"
            className={windowClass}
          />
        ))}
    </g>
  )
}

/** Une rue de quartier, avec un artisan repéré sur l'une des maisons. */
export function StreetIllustration() {
  return (
    <svg
      viewBox="0 -36 1200 276"
      preserveAspectRatio="xMidYMax slice"
      className="block h-48 w-full md:h-auto"
      aria-hidden
    >
      {/* Baobab */}
      <g className="fill-ink">
        <path d="M540 220c10-34 8-62-2-88l-30-28 5-5 32 20-4-39h8l8 36 14-46 7 2-7 50 34-30 5 6-34 38c-8 26-6 54 6 84z" />
        <ellipse cx="505" cy="98" rx="24" ry="12" />
        <ellipse cx="545" cy="74" rx="28" ry="14" />
        <ellipse cx="586" cy="66" rx="26" ry="13" />
        <ellipse cx="616" cy="90" rx="24" ry="12" />
      </g>

      {houses.map((house) => (
        <House key={house.x} {...house} />
      ))}

      {/* Repère de l'artisan trouvé */}
      <path
        d="M715 62c-24-28-34-36-34-52a34 34 0 0 1 68 0c0 16-10 24-34 52z"
        className="fill-ink"
        transform="translate(0 6)"
      />
      <circle cx="715" cy="14" r="17" className="fill-sun" />

      <rect y={GROUND} width="1200" height="20" className="fill-ink" />
    </svg>
  )
}
