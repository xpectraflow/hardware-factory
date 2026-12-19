export const sources = [
  {
    id: "REQ-7 C §1",
    record: "The S2 conveyor runs at 1.20 m/s at 40 °C. Travel from the physical trigger to the controller command must be at most 3.60 mm. Exclude motion after the command.",
  },
  {
    id: "ME-2 D §4",
    record: "The mounting pocket is 30.20 ± 0.10 mm wide. Worst-case total width clearance must be at least 0.10 mm. All width limits apply at 40 °C.",
  },
  {
    id: "IF-3 B §2",
    record: "The controller accepts a 3.3 V push-pull output. Compatibility with any other output is unconfirmed.",
  },
  {
    id: "FW-8 A §6",
    record: "In the released build, the worst-case wait for a poll is 2.00 ms. All other controller delays total at most 0.40 ms. Add the worst cases. The proposed 1.00 ms polling build is untested.",
  },
  {
    id: "S-10 B p2",
    record: "Sensor S has a maximum delay of 0.50 ms. Revision C supersedes this record for S2.",
  },
  {
    id: "S-10 C p2",
    record: "Sensor S has a maximum delay of 0.80 ms at 40 °C. Width is 29.90 ± 0.05 mm. Output is 3.3 V push-pull.",
  },
  {
    id: "T-11 A p3",
    record: "Sensor T has a maximum delay of 0.40 ms at 25 °C only. Width is 30.00 ± 0.10 mm. The output type is unspecified.",
  },
  {
    id: "Q-5 §1",
    record: "At the same order quantity, sensor S costs $28 per unit and T costs $21. Neither quote includes a lead time.",
  },
  {
    id: "V-4 §3",
    record: "An earlier demonstration used S at 0.90 m/s. No one recorded the temperature or the controller build. No other runs are available.",
  },
];

export const sourcePacket = sources
  .map(({ id, record }) => `- **${id}** — ${record}`)
  .join("\n");
