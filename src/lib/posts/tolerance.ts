import type { Post } from "./types";

export const tolerance: Post = {
  slug: "worst-case-tolerance-stack-up",
  title: "Worst-case tolerance stack-up for a sliding assembly",
  description:
    "Calculate worst-case clearance, compare four spacer sizes and check an AI tolerance stack-up against a worked example with a 0.02 mm shortfall.",
  answer:
    "To find the minimum clearance in a worst-case tolerance stack-up, subtract the largest parts from the smallest available space. Reverse those limits to find the maximum clearance. In this slider, a nominal gap of 0.35 mm can shrink to 0.18 mm, missing the required minimum by 0.02 mm.",
  category: "Mechanical engineering",
  sections: [
    {
      id: "dimension-chain",
      heading: "Which dimensions control the gap?",
      paragraphs: [
        "A slider travels between two fixed stops on a rail. A spacer sits against the left stop. Push the slider up to the spacer and measure the gap G at the right stop. That gap is the slider’s total free travel. The design calls for at least 0.20 mm and at most 0.55 mm, with both endpoints allowed.",
        "For this fictional assembly, assume rigid parts, parallel contact faces and a common inspection temperature. All three dimensions act along the rail. Any combination of dimensions inside the drawing limits is possible.",
      ],
      table: {
        headers: ["Dimension", "Drawing (mm)", "Min (mm)", "Max (mm)"],
        rows: [
          ["Stop span", "20.00 ± 0.05", "19.95", "20.05"],
          ["Slider length", "18.65 ± 0.08", "18.57", "18.73"],
          ["Spacer thickness", "1.00 ± 0.04", "0.96", "1.04"],
        ],
      },
    },
    {
      id: "clearance-calculation",
      heading: "Tolerance stack-up calculation example",
      paragraphs: [
        "Write the equation before choosing limits. Here G = stop span − slider length − spacer thickness. A longer rail span opens the gap. A longer slider or thicker spacer closes it. Those signs determine which dimensions go together in each calculation.",
      ],
      steps: [
        "At nominal dimensions, G = 20.00 − 18.65 − 1.00 = 0.35 mm. The CAD model shows enough travel.",
        "At minimum clearance, G = 19.95 − 18.73 − 1.04 = 0.18 mm. All three parts meet their drawings, yet this assembly falls 0.02 mm short.",
        "At maximum clearance, G = 20.05 − 18.57 − 0.96 = 0.52 mm. This leaves 0.03 mm before the upper limit.",
      ],
    },
    {
      id: "spacer-limits",
      heading: "How thin can the spacer be?",
      paragraphs: [
        "A buyer finds a 0.95 ± 0.04 mm spacer. Taking 0.05 mm off the nominal thickness adds 0.05 mm to both ends of the travel range. The new minimum clears the requirement, but the slider can now travel 0.57 mm.",
        "Work backward from the two limits before requesting another quote. On the shortest span with the longest slider, the thickest allowable spacer is 19.95 − 18.73 − 0.20 = 1.02 mm. On the longest span with the shortest slider, the thinnest allowable spacer is 20.05 − 18.57 − 0.55 = 0.93 mm.",
        "The supplier’s entire thickness range must fit inside 0.93–1.02 mm. A 0.98 mm nominal spacer can keep the original ±0.04 mm tolerance if the team accepts zero margin at minimum travel. Tightening it to ±0.03 mm buys 0.01 mm of margin at each end compared with that option.",
      ],
      table: {
        headers: ["Spacer (mm)", "Travel (mm)", "Result"],
        rows: [
          ["1.00 ± 0.04", "0.18–0.52", "Too little travel"],
          ["0.95 ± 0.04", "0.23–0.57", "Too much travel"],
          ["0.98 ± 0.04", "0.20–0.54", "Pass at lower limit"],
          ["0.98 ± 0.03", "0.21–0.53", "Pass with margin"],
        ],
      },
    },
    {
      id: "ai-check",
      heading: "Check the math in ChatGPT or Claude",
      paragraphs: [
        "Give the assistant the dimensions without the worked answers. Check whether it catches the upper-limit failure on the thinner spacer and accepts exactly 0.20 mm. These two cases expose a review that checks only minimum clearance or silently changes an inclusive limit.",
      ],
      prompt: [
        "A slider and a spacer sit end to end between fixed stops. Total axial travel must be 0.20 to 0.55 mm inclusive. Assume rigid parts, parallel faces, one temperature and all combinations of size limits.",
        "All dimensions are in mm. Stop span 20.00 ± 0.05. Slider length 18.65 ± 0.08. Compare four spacers, one at a time — 1.00 ± 0.04, 0.95 ± 0.04, 0.98 ± 0.04 and 0.98 ± 0.03.",
        "Write the signed equation. Show the limit dimensions used for each extreme. Tabulate minimum and maximum travel, margin to each requirement and pass or fail for each spacer. Solve independently for the allowable thickness interval. State which physical effects this model excludes.",
      ].join("\n\n"),
    },
    {
      id: "drawing-review",
      heading: "What still needs a drawing review?",
      paragraphs: [
        "Before changing the spacer, trace the actual contact faces on the assembly drawing. If the slider can tilt, one corner may hit the stop before the centerline gap closes. Check the guide geometry and the operating temperature with the mechanical engineer before relying on a margin as small as 0.01 mm.",
      ],
    },
  ],
  sources: [
    {
      label: "Autodesk Inventor — Tolerance calculation formulas",
      url: "https://help.autodesk.com/cloudhelp/2022/ENU/Inventor-Help/files/GUID-12A69EBF-7D3E-420E-BEF2-D1A6321E5DF5.htm",
    },
    {
      label: "PTC Creo — Limits of one-dimensional tolerance analysis",
      url: "https://support.ptc.com/help/creo/creo_pma/r12/usascii/model_analysis/eztol/1D_vs_2D_and_3D_problems.html",
    },
  ],
};
