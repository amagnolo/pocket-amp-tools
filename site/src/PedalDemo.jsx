import { useId, useState } from "react";
import { chain, colors, icon, models } from "./pedal.js";

// A starting value for each knob that differs per model, so switching models visibly moves them.
// Only for the demo: the pedal's real values come from each preset.
const start = (model, knob) => {
  let h = 7;
  for (const c of model + knob) h = (h * 31 + c.charCodeAt(0)) % 997;
  return 20 + (h % 61);
};

export default function PedalDemo({ t }) {
  const [block, setBlock] = useState("AMP");
  const [model, setModel] = useState(0);
  const [values, setValues] = useState({});
  const id = useId();
  const current = models[block][model];

  const pick = (next) => {
    setBlock(next);
    setModel(0);
  };
  // Arrow keys move between blocks, as in an ARIA tab list.
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = chain[(chain.indexOf(block) + step + chain.length) % chain.length];
    pick(next);
    document.getElementById(`${id}-${next}`)?.focus();
  };

  return (
    <figure className="pedal" style={{ "--block": colors[block] }}>
      <figcaption className="pedal-head">
        <span>{t.title}</span>
        <span className="pedal-note">{t.note}</span>
      </figcaption>
      <div className="pedal-chain" role="tablist" aria-label={t.chainLabel} onKeyDown={onKey}>
        {chain.map((b) => (
          <button
            key={b}
            id={`${id}-${b}`}
            type="button"
            role="tab"
            aria-selected={b === block}
            aria-controls={`${id}-panel`}
            tabIndex={b === block ? 0 : -1}
            className={t.files[b] ? "has-files" : undefined}
            style={{ "--c": colors[b] }}
            onClick={() => pick(b)}
          >
            <span className="pedal-icon" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icon(b) }} />
            {b}
          </button>
        ))}
      </div>
      <div className="pedal-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${block}`}>
        <label className="pedal-model">
          <span>{t.model(models[block].length)}</span>
          <select value={model} onChange={(e) => setModel(Number(e.target.value))}>
            {models[block].map((m, i) => <option key={m.name} value={i}>{m.name}</option>)}
          </select>
        </label>
        <div className="pedal-knobs">
          {current.knobs.map((k) => {
            const key = `${block}/${current.name}/${k}`;
            const v = values[key] ?? start(current.name, k);
            return (
              <label key={key} className="pedal-knob">
                <span>{k}</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={v}
                  onChange={(e) => setValues({ ...values, [key]: Number(e.target.value) })}
                  style={{ "--v": `${v}%` }}
                />
                <output>{v}</output>
              </label>
            );
          })}
        </div>
        <p className="pedal-files">{t.files[block] ?? t.live}</p>
      </div>
    </figure>
  );
}
