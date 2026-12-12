import { useEffect, useRef } from 'react';

export default function Tilt({
  children,
  max = 8,
  scale = 1.02,
  className = '',
}: {
  children: React.ReactNode;
  max?: number;
  scale?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = useRef(false);
  const state = useRef({ rx: 0, ry: 0, s: 1, trx: 0, try_: 0, ts: 1, raf: 0 });

  useEffect(() => {
    enabled.current =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const tick = () => {
    const st = state.current;
    st.rx += (st.trx - st.rx) * 0.14;
    st.ry += (st.try_ - st.ry) * 0.14;
    st.s += (st.ts - st.s) * 0.14;
    const el = ref.current;
    if (el) {
      el.style.transform = `perspective(1000px) rotateX(${st.rx.toFixed(2)}deg) rotateY(${st.ry.toFixed(2)}deg) scale(${st.s.toFixed(3)})`;
    }
    const settled =
      Math.abs(st.trx - st.rx) < 0.05 &&
      Math.abs(st.try_ - st.ry) < 0.05 &&
      Math.abs(st.ts - st.s) < 0.001;
    if (settled) {
      st.raf = 0;
      if (el) {
        el.style.transform = `perspective(1000px) rotateX(${st.trx}deg) rotateY(${st.try_}deg) scale(${st.ts})`;
      }
      return;
    }
    st.raf = requestAnimationFrame(tick);
  };

  const start = () => {
    if (!state.current.raf) state.current.raf = requestAnimationFrame(tick);
  };

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || !enabled.current) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const st = state.current;
    st.try_ = px * max * 2;
    st.trx = -py * max * 2;
    st.ts = scale;
    el.style.setProperty('--glare-x', `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${((py + 0.5) * 100).toFixed(1)}%`);
    start();
  };

  const onLeave = () => {
    if (!enabled.current) return;
    const st = state.current;
    st.trx = 0;
    st.try_ = 0;
    st.ts = 1;
    start();
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={`tilt ${className}`}>
      {children}
      <span className="tilt-glare" aria-hidden="true" />
    </div>
  );
}
