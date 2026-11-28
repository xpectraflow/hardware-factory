import Image from "next/image";
import {
  Activity, ArrowDown, ArrowRight, ArrowUpRight, Box, Check, CircuitBoard, Cloud,
  Cpu, GitBranch, LockKeyhole, Network, PackageSearch, Radio, Server, ShieldCheck, TriangleAlert,
} from "lucide-react";
import { Architecture } from "@/components/architecture";
import { OrchestrationTerminal } from "@/components/orchestration-terminal";
import { SiteHeader, Wordmark } from "@/components/site-header";

const problems = [
  { icon: Network, title: "Fragmented engineering context", copy: "CAD, ECAD, firmware, and procurement each hold a different piece of the program. Isolated copilots add another place to check." },
  { icon: TriangleAlert, title: "Silent pipeline breakage", copy: "A model update can invalidate a tolerance check or miss a DFM rule. Generic evaluations rarely catch hardware-specific failures." },
  { icon: LockKeyhole, title: "Sensitive IP stays locked out", copy: "Schematics, BOMs, and test data need controlled access. Teams can’t paste restricted program data into a public chat tool." },
];

const modelRows = [
  { name: "CAD-Geometry-v2", check: "Tolerance constraints", pass: "99.8%", latency: "84 ms", status: "Verified" },
  { name: "PCB-DFM-Checker", check: "Manufacturing rules", pass: "100%", latency: "112 ms", status: "Verified" },
  { name: "BOM-Risk-Agent", check: "Lifecycle & sourcing", pass: "98.4%", latency: "190 ms", status: "Fallback" },
  { name: "Firmware-HIL-Coder", check: "HIL regression suite", pass: "99.6%", latency: "146 ms", status: "Verified" },
];

const deployment = [
  { icon: Server, name: "Air-gapped on-prem", detail: "Run on your own GPU servers inside a restricted network." },
  { icon: Cloud, name: "Private VPC", detail: "Deploy within your AWS, Google Cloud, or Azure account." },
  { icon: Cpu, name: "Self-hosted open models", detail: "Serve approved open-weight models on compute you control." },
  { icon: GitBranch, name: "Frontier LLM routing", detail: "Route permitted workloads through the model gateway." },
];

const industries = [
  { name: "Aerospace & Propulsion", image: "/industries/propulsion.jpg", detail: "Connect mechanical, firmware, and test evidence across design-to-hot-fire iterations." },
  { name: "Satellites & Space", image: "/industries/satellite.webp", detail: "Plan payload programs, identify BOM risks, and trace evidence through FlatSat validation." },
  { name: "Robotics & Drones", image: "/industries/robots.jpg", detail: "Coordinate mechanical, PCB, and embedded software changes in one engineering loop." },
  { name: "Defense & Critical Hardware", image: "/industries/airgapped-hardware.jpg", detail: "Run governed engineering workflows inside restricted infrastructure." },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div id="top" />
      <SiteHeader />
      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true" />
          <div className="shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span /> The AI Factory for Hardware Development</p>
              <h1 id="hero-title"><span>Make your</span>{" "}<span>hardware company</span>{" "}<span>AI-native.</span></h1>
              <p className="hero-description">Deploy specialized AI for CAD, PCB manufacturing, firmware, and procurement. Validate every workflow and orchestrate systems engineering across your company.</p>
              <div className="hero-actions">
                <a className="button primary" href="#pilot">Request 30-day pilot <ArrowUpRight size={17} aria-hidden="true" /></a>
                <a className="button secondary" href="#platform">Explore architecture <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <OrchestrationTerminal />
          </div>
          <div className="hero-rail">
            <div className="shell source-rail">
              <span className="eyebrow">One engineering context</span>
              <ul aria-label="Connected engineering disciplines">
                <li><Box size={17} aria-hidden="true" /> CAD &amp; mechanical</li>
                <li><CircuitBoard size={17} aria-hidden="true" /> PCB &amp; DFM</li>
                <li><GitBranch size={17} aria-hidden="true" /> Firmware</li>
                <li><PackageSearch size={17} aria-hidden="true" /> Procurement</li>
                <li><Activity size={17} aria-hidden="true" /> Test &amp; telemetry</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section shell" aria-labelledby="problem-title">
          <div className="section-head split-head">
            <div>
              <p className="eyebrow section-label">The hardware gap</p>
              <h2 id="problem-title">Software became AI-native.<br /><span>Hardware got left behind.</span></h2>
            </div>
            <p>Hardware teams need AI that understands engineering constraints, follows revisions across tools, and runs where their IP lives.</p>
          </div>
          <div className="problem-grid">
            {problems.map(({ icon: Icon, title, copy }) => (
              <article className="problem-card" key={title}>
                <span className="icon-tile"><Icon size={21} aria-hidden="true" /></span>
                <h3>{title}</h3><p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section platform-section" id="platform" aria-labelledby="platform-title">
          <div className="shell">
            <div className="section-head">
              <p className="eyebrow section-label">Platform architecture</p>
              <h2 id="platform-title">One AI Factory.<br /><span>Every engineering discipline.</span></h2>
            </div>
            <Architecture />
          </div>
        </section>

        <section className="section shell eval-section" id="evals" aria-labelledby="eval-title">
          <div className="section-head">
            <p className="eyebrow section-label">Continuous evaluations</p>
            <h2 id="eval-title">Catch drift before it<br /><span>breaks your pipeline.</span></h2>
            <p>Check every model upgrade against the engineering rules and historical cases your team relies on.</p>
            <ul className="check-list">
              {["Deterministic physics and rule checks", "Golden dataset regressions", "Automatic fallback routing"].map((item) => (
                <li key={item}><Check size={16} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
          <div className="eval-panel">
            <div className="eval-panel-head"><span><Activity size={17} aria-hidden="true" /> Model pipeline health</span><span className="demo-label">Sample data</span></div>
            <div className="eval-table-scroll" tabIndex={0} role="region" aria-label="Example model pipeline metrics">
              <table>
                <thead><tr><th scope="col">Pipeline</th><th scope="col">Pass rate</th><th scope="col">Latency</th><th scope="col">State</th></tr></thead>
                <tbody>
                  {modelRows.map((row) => (
                    <tr key={row.name}>
                      <th scope="row">{row.name}<small>{row.check}</small></th>
                      <td>{row.pass}</td><td>{row.latency}</td>
                      <td><span className={row.status === "Fallback" ? "pipeline-status fallback" : "pipeline-status"}>{row.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="eval-panel-note"><Radio size={15} aria-hidden="true" /> BOM sourcing drift detected · Routed to verified model</p>
          </div>
        </section>

        <section className="section deployment-section" id="security" aria-labelledby="deployment-title">
          <div className="shell">
            <div className="section-head">
              <p className="eyebrow section-label">Security &amp; deployment</p>
              <h2 id="deployment-title">Deployed where your IP lives.</h2>
              <p>Choose where each workload runs and control which data can leave your environment.</p>
            </div>
            <div className="deployment-grid">
              {deployment.map(({ icon: Icon, name, detail }) => (
                <article key={name}><Icon size={23} aria-hidden="true" /><h3>{name}</h3><p>{detail}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section shell" id="industries" aria-labelledby="industry-title">
          <div className="section-head">
            <p className="eyebrow section-label">Industries</p>
            <h2 id="industry-title">Built for complex hardware.</h2>
          </div>
          <div className="industry-grid">
            {industries.map(({ name, image, detail }) => (
              <article className="industry-card" key={name}>
                <div className="industry-image">
                  <Image src={image} alt="" fill sizes="(max-width: 560px) 92vw, (max-width: 950px) 45vw, 290px" />
                  <span className="image-corners" aria-hidden="true" />
                </div>
                <div className="industry-copy"><h3>{name}</h3><p>{detail}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="pilot-section" id="pilot" aria-labelledby="pilot-title">
          <div className="shell pilot-card">
            <div>
              <p className="eyebrow section-label">30-day AI Factory pilot</p>
              <h2 id="pilot-title">Deploy your AI Factory.</h2>
              <p>One pilot. Your engineering stack. Deployed in your infrastructure in 30 days.</p>
            </div>
            <div className="pilot-actions">
              <a className="button primary" href="mailto:arush@xpectraflow.com?subject=XpectraFlow%2030-day%20pilot">Request pilot <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="pilot-email" href="mailto:arush@xpectraflow.com">arush@xpectraflow.com</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-main">
          <div className="footer-brand"><Wordmark /><p>The AI Factory for Hardware Development.</p></div>
          <nav aria-label="Platform links"><h2>Platform</h2><a href="#platform">Architecture</a><a href="#orchestration">Orchestration</a><a href="#evals">Continuous evals</a></nav>
          <nav aria-label="Resource links"><h2>Resources</h2><a href="https://docs.xpectraflow.com">Docs</a><a href="#security">Deployment</a><a href="#industries">Industries</a></nav>
          <nav aria-label="Contact links"><h2>Get in touch</h2><a href="#pilot">30-day pilot</a><a href="mailto:arush@xpectraflow.com">Contact us</a></nav>
        </div>
        <div className="shell footer-bottom"><small>© 2026 SPANDRA LABS PRIVATE LIMITED</small><span><ShieldCheck size={15} aria-hidden="true" /> XpectraFlow</span></div>
        <div className="footer-watermark" aria-hidden="true">XPECTRAFLOW</div>
      </footer>
    </>
  );
}
