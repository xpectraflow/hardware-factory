# Assets and media inventory

## Asset strategy in the reference

The repository uses three media families:

1. **Real/representational hardware imagery** for industries and test environments.
2. **Product UI captures** for proof of software capability.
3. **Generated technical mockups** for telemetry, qualification, and validation scenarios.

For the new AI Factory site, the visual treatment is reusable, but asset selection must change to match CAD, PCB/DFM, firmware, BOM/procurement, evals, orchestration, and sovereign deployment.

## Brand and identity

- `logo.svg` — multicolor Xpectra mark on near-black base.
- `favicon.ico` — application/site icon.
- `manifest.json` — application metadata.
- `robots.txt` — crawl rules.
- `og-image.png` is referenced by metadata but is not present in the repository snapshot.

## Primary homepage media

- `hero.png` — dark telemetry dashboard with synchronized graphs and rocket-fire video.
- `video.engin.mp4` — product/test playback media.
- `propulsion.jpg` — wide propulsion/test image.
- `hero-sensor.png`, `hero-sensor2.png` — sensor/test-facility imagery.
- `satellite.webp` — high-resolution satellite photograph.
- `drone.jpg` — UAV imagery.
- `automobile.jpg` — automotive imagery.
- `robots.jpg` — robotics imagery.

## Product UI and architecture media

- `dashboard-preview.png`
- `client-engine-preview.png`
- `realtime-preview.png`
- `stats-engine-preview.png`
- `playground-payoff.png`
- `playground-payof.png` — likely older/duplicate misspelled variant.
- `xpectra-core-diagram.jpg`
- `network-telemetry.jpg`
- `aerospace-ui.png`
- `hardware-daq.png`
- `timestamp-sync.png`
- `transient-capture.png`
- `airgapped-nvme.png`
- `stage-hardware-binding.png`
- `stage-realtime-ingest.png`
- `stage-hotfire-analytics.png`
- `stage-compliance-archival.png`

## Integrations media

- `labview.webp`
- `labview_plugin.png`
- `labview-full.png`
- Python, C++, and National Instruments marks are loaded from remote CDN URLs rather than stored locally.

## Propulsion and engine media

- `hotfire-stand.png`
- `rocket-engine-hotfire-stand.png`
- `solid-rocket-booster-static-test.png`
- `spacex-mcgregor-rocket-test-stand.png`
- `isro-lpsc-cryo-hat-stand.png`
- `rocket-tvc-gimbal-combustion-transient.png`
- `gas-turbine-engine-testbed.png`
- `core-engine-gas-generator-test.png`
- `component-compressor-combustor-rig.png`
- `engine-blade-containment-vibration-test.png`
- `engine-operability-fod-icing-test.png`
- `gtre-atf-altitude-vacuum.png`
- `fadec-hil-ehms-simulation.png`
- `il76-ftb-flying-test-bed.png`

## Satellite media

- `satellite-sensor.png`
- `satellite-tvac-chamber.png`
- `satellite-emc-chamber.png`
- `satellite-on-orbit-telemetry.png`

## Drone/UAV media

- `xpectra-drone-iron-bird-hil-rig.png`
- `xpectra-drone-flight-telemetry-gcs.png`
- `xpectra-drone-catapult-launch-telemetry.png`
- `xpectra-drone-envelope-expansion-telemetry.png`
- `xpectra-drone-runway-taxi-telemetry.png`
- `xpectra-drone-stealth-rcs-anechoic.png`
- `xpectra-drone-swarm-mesh-telemetry.png`

## Defence media

- `defence-military-system-eqt-test.png`
- `defence-missile-radar-firing-range-telemetry.png`
- `defence-tactical-airgapped-hardware.png`
- `defence-gsqr-documentation-audit.png`
- `defence-naval-sonar-underwater-trials.png`
- `xpectra-defence-tactical-telemetry-daq.png`

## Energy media

- `xpectra-energy-substation-transformer-telemetry.png`
- `xpectra-energy-scada-control-room-audit.png`
- `xpectra-energy-power-plant-telemetry.png`
- `xpectra-energy-renewable-solar-wind-grid.png`

## Automotive media

- `xpectra-automotive-engine-dyno-bs6.png`
- `xpectra-automotive-4post-shaker-rig.png`
- `xpectra-automotive-battery-thermal-runaway.png`
- `xpectra-automotive-arai-homologation-track.png`
- `xpectra-automotive-dvpr-cae-audit.png`
- `xpectra-automotive-ecu-hil-canfd-telemetry.png`
- `xpectra-automotive-ev-powertrain-telemetry.png`
- `xpectra-automotive-proving-ground-natrax.png`
- `xpectra-automotive-transmission-driveline-rig.png`

## People and miscellaneous

- `arush.jpg`, `aaryansh.jpg` — team portraits.
- `file.svg`, `globe.svg`, `window.svg`, `next.svg`, `vercel.svg` — generic/bootstrap icons; not central to the brand language.
- `Screen Recording 2026-07-23 at 10.16.58 AM.mov` — repository recording; not inspected because this extraction was intentionally source-only.

## Media dimensions and patterns

- Most generated industry images are square 1024×1024 JPEG content stored with `.png` filenames.
- Wide product UI captures range around 1024×546 to 2880×1620.
- Homepage photographs use varied wide aspect ratios and are cropped into 16:9 or split-panel containers.
- The source uses raw `<img>` in several interactive components and `next/image` elsewhere.

## Asset-quality findings

- Several `.png` files are actually JPEG-encoded. Normalize formats during the rebuild.
- `playground-payof.png` and `playground-payoff.png` appear to be duplicate/variant names.
- `og-image.png` is referenced but missing.
- `playback.mp4` is referenced in solution data but absent; `video.engin.mp4` is present.
- Remote third-party logos create an external dependency and should be vendored or replaced with approved local assets.
- The old media library is heavily telemetry/test focused. Reuse only assets that remain relevant to the AI Factory story and have verified usage rights.

## Recommended new asset families

- CAD assembly and tolerance analysis views.
- PCB schematic, layout, DFM, Gerber, and manufacturing-readiness views.
- Firmware pull request, HIL test, and repository-context views.
- BOM risk, lifecycle, alternate-part, and supplier lead-time views.
- Continuous eval dashboards with deterministic checks and fallback routing.
- Cross-system orchestration graphs connecting CAD, ECAD, Git, PLM, ERP, and testbeds.
- Air-gapped/VPC deployment diagrams.
- Program-level WBS, critical path, ECO impact, and evidence/provenance views.
