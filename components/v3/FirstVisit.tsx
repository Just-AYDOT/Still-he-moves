"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fire from "./Fire";
import { useMember } from "./useMember";
import { CATEGORIES } from "@/lib/site";

// First visit after joining (Figma "Join · welcome, first visit" 169:2520): a card over the feed,
// three things you can do, and one kind of testimony to start with. Native <dialog>: focus trap, Esc closes.
const STEPS = [
  { t: "Read and say Amen", d: "Real testimonies, each one read by our team first." },
  { t: "Pray for someone", d: "Tap I prayed on the wall. They get a note that you prayed." },
  { t: "Tell what God did", d: "Write, or post a prayer request." },
];

export default function FirstVisit() {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const me = useMember();
  const [pick, setPick] = useState<string | null>(null);
  const first = me.name && me.name !== "Anonymous" ? me.name.split(" ")[0] : "";

  useEffect(() => { ref.current?.showModal(); }, []);

  const done = useRef(false);
  const finish = () => {
    if (done.current) return;
    done.current = true;
    ref.current?.close();
    router.replace(pick ? `/stories?category=${encodeURIComponent(pick)}` : "/stories", { scroll: false });
  };

  return (
    <dialog ref={ref} className="fv" aria-labelledby="fv-h" onClose={finish} onClick={(e) => e.target === e.currentTarget && finish()}>
      <div className="fv-card">
        <p className="fv-lit"><Fire seed={5} /> Your flame is lit</p>
        <h2 id="fv-h" tabIndex={-1} autoFocus>{first ? `Welcome, ${first}` : "Welcome"}</h2>
        <ol className="fv-steps">
          {STEPS.map((s, i) => (
            <li key={s.t}><span className="fv-n" aria-hidden="true">{i + 1}</span><span><b>{s.t}</b><span>{s.d}</span></span></li>
          ))}
        </ol>
        <fieldset className="fv-kinds">
          <legend>What would you like to see first?</legend>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="fv-chip press" aria-pressed={pick === c} onClick={() => setPick(pick === c ? null : c)}>
              {pick === c && <span aria-hidden="true">✓ </span>}{c}
            </button>
          ))}
        </fieldset>
        <div className="fv-foot">
          <span className="muted">You can change this later</span>
          <button type="button" className="btn btn-primary no-arrow press" onClick={finish}>Start reading</button>
        </div>
      </div>
    </dialog>
  );
}
