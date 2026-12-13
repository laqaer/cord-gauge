export const outdoorModels = [
  { model: "2687SW0002", awg: 10, length: 25, jacket: "SJTW", type: "Lighted end",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-10-3-sjtw-25-yellow-outdoor-extension-cord-with-power-lighttindicator/p/2687SW0002" },
  { model: "2587SW8802", awg: 12, length: 25, jacket: "SJTW", type: "Heavy-duty",
    source: "https://www.southwire.com/power-management/extension-cords/25-heavy-duty-extension-cord/p/2587SW8802" },
  { model: "2407SW8804", awg: 14, length: 25, jacket: "SJTW", type: "All-purpose",
    source: "https://www.southwire.com/power-management/extension-cords/25-all-purpose-extension-cord/p/2407SW8804" },
  { model: "2307SW8803", awg: 16, length: 25, jacket: "SJTW", type: "Standard",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-16-3-sjtw-25-orange-standard-outdoor-extension-cord/p/2307SW8803" },
  { model: "2688SW0002", awg: 10, length: 50, jacket: "SJTW", type: "Lighted end",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-10-3-sjtw-50-yellow-outdoor-extension-cord-with-power-lightindicator/p/2688SW0002" },
  { model: "3588SW0002", awg: 10, length: 50, jacket: "SJEOW", type: "Polar Solar · Tri-tap",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-polar-solar-10-3-sjeow-50-yellow-tritap-outdoor-cold-weather-extension-cord-with-power-light-indicator/p/3588SW0002" },
  { model: "2588SW0002", awg: 12, length: 50, jacket: "SJTW", type: "Heavy-duty",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-12-3-sjtw-50-yellow-outdoor-extension-cord-with-power-lightindicator/p/2588SW0002" },
  { model: "2408SW8804", awg: 14, length: 50, jacket: "SJTW", type: "All-purpose",
    source: "https://www.southwire.com/power-management/extension-cords/14-3-all-purpose-50ft-ext-cord/p/2408SW8804" },
  { model: "2488SW8804", awg: 14, length: 50, jacket: "SJTW", type: "Lighted end",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-14-3-sjtw-50-red-outdoor-extension-cord-with-power-lightindicator/p/2488SW8804" },
  { model: "2689SW0002", awg: 10, length: 100, jacket: "SJTW", type: "Lighted end",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-10-3-sjtw-100-yellow-outdoor-extension-cord-with-power-lightindicator/p/2689SW0002" },
  { model: "3589SW0002", awg: 10, length: 100, jacket: "SJEOW", type: "Polar Solar · Tri-tap",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-polar-solar-10-3-sjeow-100-yellow-tritap-outdoor-cold-weather-extension-cord-with-power-light-indicator/p/3589SW0002" },
  { model: "2589SW0002", awg: 12, length: 100, jacket: "SJTW", type: "Heavy-duty",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-12-3-sjtw-100-yellow-outdoor-extension-cord-with-power-light-indicator/p/2589SW0002" },
  { model: "2409SW8804", awg: 14, length: 100, jacket: "SJTW", type: "All-purpose",
    source: "https://www.southwire.com/power-management/extension-cords/14-3-all-purpose-100ft-ext-cord/p/2409SW8804" },
  { model: "2489SW8804", awg: 14, length: 100, jacket: "SJTW", type: "Lighted end",
    source: "https://www.southwire.com/power-management/extension-cords/southwire-14-3-sjtw-100-red-outdoor-extension-cord-with-power-lightindicator/p/2489SW8804" },
] as const;

export function cordQuery(row: (typeof outdoorModels)[number]) {
  return `Southwire ${row.model} ${row.length} ft ${row.awg}/3 ${row.jacket} extension cord`;
}
