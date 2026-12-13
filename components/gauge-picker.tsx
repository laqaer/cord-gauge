"use client";

import Link from "next/link";
import { outdoorModels } from "@/lib/outdoor-models";
import { useState } from "react";
import { AmazonLink } from "@/components/amazon-link";
import { CordSearch } from "@/components/shop-cords";
import { CrossSection } from "@/components/marks";
import { selectProducts } from "@/lib/affiliates";
import {
  formatDrop,
  lengthsFt,
  loadAmps,
  recommendAwg,
  voltageDropPercent,
  type LengthFt,
  type LoadAmps,
} from "@/lib/cords";

export function GaugePicker() {
  const [amps, setAmps] = useState<LoadAmps>(15);
  const [lengthFt, setLengthFt] = useState<LengthFt>(50);
  const pick = recommendAwg(amps, lengthFt);
  const match = outdoorModels.find(row => row.awg === pick && row.length === lengthFt);
  const shop = selectProducts({ pick, lengthFt, amps });

  return (
    <form className="instrument" onSubmit={(event) => event.preventDefault()}>
      <div className="instrument-head">
        <div>
          <h2>Gauge calculator</h2>
          <p>
            Planning estimate for a 120 V copper cord. The marked ampacity on the cord still wins if it
            is lower. This does not size a new circuit.
          </p>
        </div>
        <div className="instrument-face" aria-hidden="true">
          <CrossSection awg={pick} />
          <span>{pick} AWG</span>
        </div>
      </div>
      <div className="instrument-fields">
        <label>
          Nameplate amps
          <select
            name="amps"
            value={amps}
            onChange={(event) => setAmps(Number(event.target.value) as LoadAmps)}
          >
            {loadAmps.map((value) => (
              <option key={value} value={value}>
                {value} A
              </option>
            ))}
          </select>
        </label>
        <label>
          Run length, outlet to tool
          <select
            name="length"
            value={lengthFt}
            onChange={(event) => setLengthFt(Number(event.target.value) as LengthFt)}
          >
            {lengthsFt.map((value) => (
              <option key={value} value={value}>
                {value} ft
              </option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite">
        <div key={`${amps}-${lengthFt}`} className="motion-result">
          <p className="instrument-pick">
            Shop pick: <span>{pick} AWG</span>
          </p>
          <p className="instrument-drop">
            {pick} AWG drop at {amps} A · {lengthFt} ft: {formatDrop(pick, amps, lengthFt)}
          </p>
        </div>
        <dl className="drop-grid">
          {([14, 12, 10] as const).map((awg) => {
            const percent = voltageDropPercent(awg, amps, lengthFt);
            const width = Math.min(100, (percent / 8) * 100);
            return (
              <div key={awg} className={awg === pick ? "drop-cell is-pick" : "drop-cell"}>
                <dt>{awg} AWG</dt>
                <dd>{formatDrop(awg, amps, lengthFt)}</dd>
                <div className="drop-track" aria-hidden="true">
                  <span className="drop-fill" style={{ width: `${width}%` }} />
                </div>
              </div>
            );
          })}
        </dl>
      </div>
      <p className="instrument-note">As an Amazon Associate I earn from qualifying purchases.</p>
      {shop.search ? <CordSearch search={shop.search} /> : (
        <ul className="shop-list">
          {shop.products.map((product) => (
            <li key={product.asin} className="shop-row">
              <div>
                <p className="shop-label">{product.label}</p>
                <p className="shop-spec">
                  {product.awg} AWG · {product.lengthFt} ft · {product.jacket}
                </p>
              </div>
              <AmazonLink asin={product.asin} label={product.label} />
            </li>
          ))}
        </ul>
      )}
      {match && (
        <Link className="text-link bench-match" href={`/outdoor-extension-cords#${match.model}`}>
          See Southwire {match.model} · {lengthFt} ft, {pick}/3 →
        </Link>
      )}
    </form>
  );
}
