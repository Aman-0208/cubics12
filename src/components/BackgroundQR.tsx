const SIZE = 21;

function isFinder(r: number, c: number): boolean {
  const inFinder = (fr: number, fc: number) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7;
  if (!inFinder(0, 0) && !inFinder(0, SIZE - 7) && !inFinder(SIZE - 7, 0)) return false;
  const fr = inFinder(0, 0) ? 0 : inFinder(0, SIZE - 7) ? 0 : SIZE - 7;
  const fc = inFinder(0, 0) ? 0 : inFinder(0, SIZE - 7) ? SIZE - 7 : 0;
  const lr = r - fr;
  const lc = c - fc;
  const ring = Math.min(lr, lc, 6 - lr, 6 - lc);
  return ring === 0 || ring === 1 || ring === 3;
}

function isCellOn(r: number, c: number): boolean {
  if (isFinder(r, c)) return true;
  const timing = r === 6 || c === 6;
  if (timing) return (r + c) % 2 === 0;
  return ((r * 31 + c * 17 + ((r * c) % 7)) % 3) === 0;
}

const cells: { x: number; y: number }[] = [];
for (let r = 0; r < SIZE; r++) {
  for (let c = 0; c < SIZE; c++) {
    if (isCellOn(r, c)) cells.push({ x: c, y: r });
  }
}

export default function BackgroundQR() {
  return (
    <div className="bg-qr-scene" aria-hidden="true">
      <div className="bg-qr-float">
        <div className="bg-qr-tilt">
          <div className="bg-qr-card">
            <svg viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} className="h-full w-full">
              {cells.map((p) => (
                <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={1} height={1} rx={0.18} />
              ))}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
