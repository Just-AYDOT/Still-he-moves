"use client";
import { useEffect, useRef, useState } from "react";

// How we check, on phones: the four steps sit side by side and you swipe through them.
// The step bar above fills as you go, and each step name is a button that jumps there.
export default function JourneyRail({ steps, children }: { steps: string[]; children: React.ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const items = Array.from(ol.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setAt(items.indexOf(e.target as HTMLElement)); }),
      { root: ol, threshold: 0.6 }
    );
    items.forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  function go(i: number) {
    const li = list.current?.children[i] as HTMLElement | undefined;
    const ol = list.current;
    if (!li || !ol) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    ol.scrollTo({ left: li.offsetLeft - ol.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="j-rail">
      <div className="j-steps" role="group" aria-label="Steps">
        <span className="j-fill" aria-hidden="true" style={{ transform: `scaleX(${steps.length > 1 ? at / (steps.length - 1) : 1})` }} />
        {steps.map((s, i) => (
          <button key={s} type="button" className={i <= at ? "on" : ""} aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>
            <span className="dot" aria-hidden="true">{i + 1}</span>
            <span className="lbl">{s}</span>
          </button>
        ))}
      </div>
      <ol className="journey" ref={list}>{children}</ol>
    </div>
  );
}
