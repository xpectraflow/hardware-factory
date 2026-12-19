import styles from "./page.module.css";

export function LineDiagram() {
  return (
    <svg className={styles.diagram} viewBox="0 0 500 296" role="img"
      aria-label="S2 bottling line. A sensor triggers as each bottle passes at 1.20 metres per second at 40 degrees Celsius.">
      <defs>
        <linearGradient id="s2-glass">
          <stop stopColor="#202326" />
          <stop offset=".14" stopColor="#3b4046" />
          <stop offset=".28" stopColor="#25282c" />
          <stop offset=".79" stopColor="#141619" />
          <stop offset=".97" stopColor="#303337" />
          <stop offset="1" stopColor="#191c1f" />
        </linearGradient>
        <g id="s2-bottle" strokeWidth="1.3">
          <path d="M-13 133h26v9c0 15 15 17 15 30v52q0 7-7 7h-42q-7 0-7-7v-52c0-13 15-15 15-30Z" fill="url(#s2-glass)" />
          <rect x="-15" y="122" width="30" height="12" rx="2" fill="url(#s2-glass)" />
          <path d="M-15 138h30M-28 177h56m0 38h-56m1 10h54M-10 125v6m5 0v-6m5 0v6m5 0v-6m5 0v6" opacity=".55" />
          <path d="M-18 171q0-4 7-11m-7 22v29" opacity=".4" />
        </g>
        <g id="s2-roller" stroke="#676a70" fill="#16181b">
          <circle r="7" /><circle r="2.5" />
        </g>
      </defs>
      <g fill="none" stroke="#56595d">
        <path d="M17 231h466M17 254h466M250 9v270" strokeDasharray="3 5" opacity=".5" />
        <path d="M225 9h50v26h-50zM250 46h81l20-20h41M404 27h55" />
        <rect x="210" y="34" width="80" height="30" rx="3" stroke="#c9cace" fill="#282b30" />
        <rect x="219" y="64" width="62" height="8" fill="#151719" />
        <path d="M238 72h24l-3 9h-18z" fill="#512611" stroke="var(--accent)" />
        <circle cx="220" cy="49" r="3" /><circle cx="280" cy="49" r="3" />
        <path d="M234 43h32m-32 6h32m-32 6h32" />
        <path d="M250 81v41" stroke="var(--accent)" strokeWidth="2" />
        <path d="M247 81h6l7 41h-20Z" fill="var(--accent)" fillOpacity=".12" stroke="none" />
        <path d="M39 83h118l-7-5m7 5-7 5" stroke="#d7d8da" strokeWidth="1.3" />
        <use href="#s2-bottle" x="64" opacity=".53" />
        <use href="#s2-bottle" x="157" stroke="#86898e" />
        <use href="#s2-bottle" x="250" stroke="var(--accent)" />
        <use href="#s2-bottle" x="343" stroke="#86898e" />
        <use href="#s2-bottle" x="436" opacity=".53" />
        <rect x="28" y="231" width="444" height="23" rx="11.5" stroke="#92969b" />
        {Array.from({ length: 20 }, (_, i) => (
          <use key={i} href="#s2-roller" x={41 + i * 22} y="242.5" />
        ))}
        <path d="M64 255v24h28v-24m316 0v24h28v-24" />
      </g>
      <g fill="#d7d8da" fontSize="15" fontFamily="var(--mono)">
        <text x="39" y="68">1.20 m/s</text>
        <text x="351" y="54">Sensor S / T</text>
        <text x="351" y="76" fill="#a7acb0">40 °C</text>
      </g>
    </svg>
  );
}
