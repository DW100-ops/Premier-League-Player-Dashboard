import React from 'react';

// ---------------------------------------------------------------------------
// Type definitions
// ---------------------------------------------------------------------------

/**
 * @typedef {Object} Player
 * @property {string}  name
 * @property {string}  [photo]
 * @property {string}  [position]
 * @property {number}  [age]
 * @property {string}  [citizenship]
 * @property {string}  [club]
 * @property {number}  [rating]
 */

/**
 * @typedef {Object} FormationSlot
 * @property {number} number  - Shirt number 1–11
 * @property {number} x       - Horizontal % (0–100) within the pitch container
 * @property {number} y       - Vertical   % (0–100) within the pitch container
 */

// ---------------------------------------------------------------------------
// Pitch dimensions
// ---------------------------------------------------------------------------

const W  = 520;   // pitch container width  (px)
const H  = 780;   // pitch container height (px)
const CX = W / 2; // 260

// Field boundary (white border rect)
const FX = 20;           // left edge
const FY = 20;           // top edge
const FW = W - FX * 2;  // 480
const FH = H - FY * 2;  // 740

// Halfway line
const MID_Y = FY + FH / 2; // 390

// Centre circle
const CC_R = 55;

// Penalty areas — same dimensions at both ends, mirrored
const PB_W  = 240;  // penalty box width
const PB_H  = 130;  // penalty box depth into field
const PB_X  = CX - PB_W / 2; // 140  (left edge)

// Goal area (six-yard box)
const GA_W  = 120;
const GA_H  = 50;
const GA_X  = CX - GA_W / 2; // 200

// Penalty spot distance from goal line (inside the box)
const PS_DIST = 88;

// Penalty arc radius (same as centre circle for realism)
const ARC_R = 55;

// Corner arc radius
const CORNER_R = 10;

// Goal rectangles (outside the field)
const GOAL_W = 80;
const GOAL_H = 16;
const GOAL_X = CX - GOAL_W / 2; // 220

// ---------------------------------------------------------------------------
// 4-4-2 formation slots
// y% is tuned for the taller (780px) portrait pitch.
// Row order top→bottom: Forwards → Midfielders → Defenders → Goalkeeper
// ---------------------------------------------------------------------------

/** @type {FormationSlot[]} */
const FORMATION = [
  // Forwards (2) — ~16%
  { number: 10, x: 31, y: 15 },
  { number: 11, x: 69, y: 15 },

  // Midfielders (4) — ~35%
  { number:  7, x: 14, y: 35 },
  { number:  8, x: 38, y: 35 },
  { number:  6, x: 62, y: 35 },
  { number: 11, x: 86, y: 35 },

  // Defenders (4) — ~57%
  { number:  2, x: 14, y: 57 },
  { number:  5, x: 38, y: 57 },
  { number:  4, x: 62, y: 57 },
  { number:  3, x: 86, y: 57 },

  // Goalkeeper (1) — ~80%
  { number:  1, x: 50, y: 80 },
].map((s, i) => ({ ...s, number: i + 1 }));

// ---------------------------------------------------------------------------
// Inline styles
// ---------------------------------------------------------------------------

const S = {
  // Outer wrapper — adds vertical room for the goal tabs
  wrapper: {
    width: W,
    maxWidth: '100%',
    margin: '2rem auto',
    paddingTop: GOAL_H,
    paddingBottom: GOAL_H,
    boxSizing: 'content-box',
  },

  // The green pitch
  pitch: {
    position: 'relative',
    width: W,
    maxWidth: '100%',
    height: H,
    borderRadius: 12,
    // Crisp white border rendered as box-shadow so it sits outside overflow:hidden
    boxShadow:
      '0 0 0 3px #fff,' +
      'inset 0 0 60px rgba(0,0,0,0.18),' +
      '0 12px 40px rgba(0,0,0,0.45)',
    overflow: 'visible',   // let goal tabs poke outside
    background: 'linear-gradient(180deg, #4caf50 0%, #388e3c 50%, #2e7d32 100%)',
  },

  // Alternating mow stripes (horizontal bands)
  stripes: {
    position: 'absolute',
    inset: 0,
    borderRadius: 12,
    background:
      'repeating-linear-gradient(' +
      '180deg,' +
      'transparent 0px,transparent 65px,' +
      'rgba(0,0,0,0.06) 65px,rgba(0,0,0,0.06) 130px' +
      ')',
    pointerEvents: 'none',
    overflow: 'hidden',
  },

  // SVG overlay layer (covers entire pitch + goal overhang)
  svg: {
    position: 'absolute',
    top: -GOAL_H,
    left: 0,
    pointerEvents: 'none',
    overflow: 'visible',
  },

  emptyMsg: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '0.02em',
    textAlign: 'center',
    padding: '0 2.5rem',
  },

  /** @param {number} xPct @param {number} yPct */
  pin: (xPct, yPct) => ({
    position: 'absolute',
    left: `${xPct}%`,
    top: `${yPct}%`,
    transform: 'translate(-50%, -50%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 3,
    cursor: 'default',
    zIndex: 2,
  }),

  ring: {
    position: 'relative',
    width: 40,
    height: 40,
    borderRadius: '50%',
    border: '2px solid rgba(255,255,255,0.9)',
    boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
    overflow: 'hidden',
    background: '#1b5e20',
    flexShrink: 0,
  },

  photo: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  placeholder: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    color: 'rgba(255,255,255,0.45)',
  },

  /** @param {number} num */
  badge: (num) => ({
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 14,
    height: 14,
    borderRadius: '50%',
    background: num === 1 ? '#f59e0b' : '#2563eb',
    border: '1.5px solid #fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 8,
    fontWeight: 700,
    color: '#fff',
    lineHeight: 1,
  }),

  label: {
    fontSize: 9,
    fontWeight: 600,
    color: '#fff',
    textShadow: '0 1px 4px rgba(0,0,0,0.9)',
    textAlign: 'center',
    maxWidth: 64,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    letterSpacing: '0.02em',
  },
};

// ---------------------------------------------------------------------------
// SVG helpers
// ---------------------------------------------------------------------------

/**
 * Builds an SVG arc path string.
 * @param {number} cx @param {number} cy @param {number} r
 * @param {number} startDeg @param {number} endDeg
 * @param {0|1} sweep - 0 = counter-clockwise, 1 = clockwise
 */
function arcPath(cx, cy, r, startDeg, endDeg, sweep = 1) {
  const toRad = (d) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  const large = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} ${sweep} ${x2} ${y2}`;
}

// ---------------------------------------------------------------------------
// FieldMarkings — all geometry derived from the constants at the top
// ---------------------------------------------------------------------------

function FieldMarkings() {
  // SVG coordinate system starts GOAL_H above the pitch top edge
  // so the goal tabs render correctly. We offset all pitch-relative
  // y coordinates by +GOAL_H inside the SVG.
  const OY = GOAL_H; // y-offset: pitch top is at SVG y = OY

  const line = { stroke: '#fff', strokeWidth: 1.8, fill: 'none', strokeLinecap: 'round' };
  const spot = { fill: '#fff' };

  // Derived y positions (in SVG space)
  const fy   = FY  + OY;          // field top    (40)
  const fyB  = fy + FH;           // field bottom (780)
  const midY = MID_Y + OY;        // halfway line (406)

  // TOP penalty area
  const tPB_top    = fy;
  const tPB_bot    = fy + PB_H;                    // bottom edge of top penalty box
  const tPS_y      = fy + PS_DIST;                 // top penalty spot
  // Arc centre = penalty spot; arc curves AWAY from goal (downward), flat at tPB_bot
  // The arc intersects the penalty box line: points where circle(tPS_y, r=ARC_R) meets y=tPB_bot
  // x offset = sqrt(ARC_R² - (tPB_bot - tPS_y)²)
  const tArc_dy    = tPB_bot - tPS_y;
  const tArc_dx    = Math.sqrt(Math.max(0, ARC_R * ARC_R - tArc_dy * tArc_dy));

  // BOTTOM penalty area (mirrored)
  const bPB_top    = fyB - PB_H;
  const bPS_y      = fyB - PS_DIST;
  const bArc_dy    = bPS_y - bPB_top;
  const bArc_dx    = Math.sqrt(Math.max(0, ARC_R * ARC_R - bArc_dy * bArc_dy));

  return (
    <svg
      style={S.svg}
      width={W}
      height={H + GOAL_H * 2}
      viewBox={`0 0 ${W} ${H + GOAL_H * 2}`}
    >
      {/* ── Goal nets (outside field) ── */}
      {/* Top goal */}
      <rect
        x={GOAL_X} y={0}
        width={GOAL_W} height={GOAL_H}
        fill="rgba(255,255,255,0.15)"
        stroke="#fff" strokeWidth={1.5}
      />
      {/* Net lines — horizontal */}
      {[4, 8, 12].map((dy) => (
        <line key={`tgh${dy}`} x1={GOAL_X} y1={dy} x2={GOAL_X + GOAL_W} y2={dy}
          stroke="#fff" strokeWidth={0.5} opacity={0.5} />
      ))}
      {/* Net lines — vertical */}
      {Array.from({ length: 7 }, (_, i) => GOAL_X + (i + 1) * (GOAL_W / 8)).map((gx, i) => (
        <line key={`tgv${i}`} x1={gx} y1={0} x2={gx} y2={GOAL_H}
          stroke="#fff" strokeWidth={0.5} opacity={0.5} />
      ))}

      {/* Bottom goal */}
      <rect
        x={GOAL_X} y={H + GOAL_H}
        width={GOAL_W} height={GOAL_H}
        fill="rgba(255,255,255,0.15)"
        stroke="#fff" strokeWidth={1.5}
      />
      {[4, 8, 12].map((dy) => (
        <line key={`bgh${dy}`}
          x1={GOAL_X} y1={H + GOAL_H + dy}
          x2={GOAL_X + GOAL_W} y2={H + GOAL_H + dy}
          stroke="#fff" strokeWidth={0.5} opacity={0.5} />
      ))}
      {Array.from({ length: 7 }, (_, i) => GOAL_X + (i + 1) * (GOAL_W / 8)).map((gx, i) => (
        <line key={`bgv${i}`}
          x1={gx} y1={H + GOAL_H}
          x2={gx} y2={H + GOAL_H * 2}
          stroke="#fff" strokeWidth={0.5} opacity={0.5} />
      ))}

      {/* ── Field boundary ── */}
      <rect x={FX} y={fy} width={FW} height={FH} {...line} strokeWidth={2} />

      {/* ── Halfway line ── */}
      <line x1={FX} y1={midY} x2={FX + FW} y2={midY} {...line} />

      {/* ── Centre circle + spot ── */}
      <circle cx={CX} cy={midY} r={CC_R} {...line} />
      <circle cx={CX} cy={midY} r={3.5} {...spot} />

      {/* ══ TOP penalty area ══ */}
      {/* Penalty box */}
      <rect x={PB_X} y={tPB_top} width={PB_W} height={PB_H} {...line} />
      {/* Goal area */}
      <rect x={GA_X} y={tPB_top} width={GA_W} height={GA_H} {...line} />
      {/* Penalty spot */}
      <circle cx={CX} cy={tPS_y} r={3} {...spot} />
      {/* Penalty arc — curves AWAY from goal (downward = into field) */}
      <path
        d={`M ${CX - tArc_dx} ${tPB_bot} A ${ARC_R} ${ARC_R} 0 0 0 ${CX + tArc_dx} ${tPB_bot}`}
        {...line}
      />

      {/* ══ BOTTOM penalty area ══ */}
      <rect x={PB_X} y={bPB_top} width={PB_W} height={PB_H} {...line} />
      <rect x={GA_X} y={fyB - GA_H} width={GA_W} height={GA_H} {...line} />
      <circle cx={CX} cy={bPS_y} r={3} {...spot} />
      {/* Penalty arc — curves AWAY from goal (upward = into field) */}
      <path
        d={`M ${CX - bArc_dx} ${bPB_top} A ${ARC_R} ${ARC_R} 0 0 1 ${CX + bArc_dx} ${bPB_top}`}
        {...line}
      />

      {/* ── Corner arcs ── */}
      {/* Top-left  */ }
      <path d={arcPath(FX, fy, CORNER_R, 0, 90)} {...line} />
      {/* Top-right */}
      <path d={arcPath(FX + FW, fy, CORNER_R, 90, 180)} {...line} />
      {/* Bottom-left */}
      <path d={arcPath(FX, fyB, CORNER_R, 270, 360)} {...line} />
      {/* Bottom-right */}
      <path d={arcPath(FX + FW, fyB, CORNER_R, 180, 270)} {...line} />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// PlayerPin
// ---------------------------------------------------------------------------

/** @param {{ slot: FormationSlot, player: Player }} props */
function PlayerPin({ slot, player }) {
  return (
    <div style={S.pin(slot.x, slot.y)}>
      <div style={S.ring}>
        {player.photo
          ? <img src={player.photo} alt={player.name} style={S.photo} />
          : <div style={S.placeholder}>?</div>
        }
        <div style={S.badge(slot.number)}>{slot.number}</div>
      </div>
      <span style={S.label}>{player.name}</span>
    </div>
  );
}

// ---------------------------------------------------------------------------
// FormationBoard
// ---------------------------------------------------------------------------

/**
 * Renders a regulation-proportion football pitch with a 4-4-2 formation.
 *
 * @param {{ players: Player[] }} props
 */
function FormationBoard({ players = [] }) {
  const hasPlayers = players.length > 0;

  return (
    <div style={S.wrapper}>
      <div style={S.pitch}>
        <div style={S.stripes} />
        <FieldMarkings />

        {hasPlayers ? (
          FORMATION.map((slot, i) => {
            const player = players[i];
            if (!player) return null;
            return <PlayerPin key={slot.number} slot={slot} player={player} />;
          })
        ) : (
          <div style={S.emptyMsg}>
            Click &ldquo;Generate Random Team&rdquo; to see the formation
          </div>
        )}
      </div>
    </div>
  );
}

export default FormationBoard;
