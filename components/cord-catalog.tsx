"use client";

import { useState } from "react";
import { AmazonLink } from "@/components/amazon-link";
import { amazonSearchUrl } from "@/lib/affiliates";
import { outdoorModels, cordQuery } from "@/lib/outdoor-models";

export function CordCatalog() {
  const [length, setLength] = useState("");
  const [gauge, setGauge] = useState("");
  const rows = outdoorModels.filter(item =>
    (!length || item.length === Number(length)) && (!gauge || item.awg === Number(gauge)));
  return (
    <section className="catalog-board" aria-label="Southwire extension cords">
      <div className="catalog-filters">
        <label>Filter by length
          <select value={length} onChange={e => setLength(e.target.value)}>
            <option value="">All lengths</option>
            {[25, 50, 100].map(n => <option key={n} value={n}>{n} ft</option>)}
          </select>
        </label>
        <label>Filter by gauge
          <select value={gauge} onChange={e => setGauge(e.target.value)}>
            <option value="">All gauges</option>
            {[10, 12, 14, 16].map(n => <option key={n} value={n}>{n} AWG</option>)}
          </select>
        </label>
        <p role="status">{rows.length} of {outdoorModels.length} models</p>
        <button type="button" onClick={() => {setLength(""); setGauge("");}}>Show all</button>
      </div>
      <p className="band-note">As an Amazon Associate I earn from qualifying purchases. These links search Amazon by model. Check the selected variant and the ratings on the cord itself.</p>
      {!rows.length && <p className="band-note">No model in this list matches both choices. Don’t substitute a different gauge or length. Check the chart and the tool manual.</p>}
      <ul>
        {rows.map(row => (
          <li key={row.model} className="catalog-cord" id={row.model}>
            <div><span>{row.length} ft</span><strong>{row.awg}/3</strong></div>
            <div><h2>Southwire {row.model}</h2><p>{row.type} · {row.jacket}</p></div>
            <a className="text-link" href={row.source} aria-label={`Southwire specs for ${row.model}`}>Specs ↗</a>
            <AmazonLink label={cordQuery(row)} href={amazonSearchUrl(cordQuery(row))} />
          </li>
        ))}
      </ul>
    </section>
  );
}
