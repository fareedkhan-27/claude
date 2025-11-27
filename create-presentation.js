const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_16x9";
pptx.title = "LR Markets GM Strategic Plan - Accelerating to $500M";
pptx.author = "BMS LR Markets";
pptx.company = "Bristol Myers Squibb";

// Color palette
const colors = {
  navy: "1B365D",
  navyLight: "2E5984",
  green: "2E7D32",
  greenLight: "4CAF50",
  white: "FFFFFF",
  gray: "5A6B7D",
  grayLight: "F0F4F8",
  red: "C41E3A"
};

// ============ SLIDE 1: Title ============
let slide1 = pptx.addSlide();
slide1.background = { color: colors.navy };

// Left accent bar
slide1.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 0.15, h: "100%", fill: { color: colors.green }
});

// Title content
slide1.addText("STRATEGIC GROWTH PLAN", {
  x: 0.5, y: 1.8, w: 9, h: 0.4,
  fontSize: 14, color: "A0B0C0", fontFace: "Arial",
  align: "center", charSpacing: 4
});

slide1.addText("ACCELERATING\nTO $500M", {
  x: 0.5, y: 2.3, w: 9, h: 1.8,
  fontSize: 60, bold: true, color: colors.white, fontFace: "Arial",
  align: "center", valign: "middle", lineSpacing: 65
});

slide1.addShape(pptx.shapes.RECTANGLE, {
  x: 4.3, y: 4.2, w: 1.4, h: 0.06, fill: { color: colors.green }
});

slide1.addText("LR Markets Leadership Plan | 24-Month Transformation", {
  x: 0.5, y: 4.4, w: 9, h: 0.4,
  fontSize: 18, color: colors.white, fontFace: "Arial", align: "center"
});

slide1.addText("Bristol Myers Squibb | Leadership Team Presentation", {
  x: 0.5, y: 5.0, w: 9, h: 0.3,
  fontSize: 11, color: "8090A0", fontFace: "Arial", align: "center"
});

// ============ SLIDE 2: The Challenge ============
let slide2 = pptx.addSlide();
slide2.addText("THE CHALLENGE", {
  x: 0.5, y: 0.3, w: 9, h: 0.6,
  fontSize: 34, bold: true, color: colors.navy, fontFace: "Arial"
});

// Left box - The Mandate
slide2.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.0, w: 4.4, h: 3.8,
  fill: { color: colors.grayLight },
  line: { color: colors.navy, pt: 3, dashType: "solid" }
});
slide2.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.0, w: 4.4, h: 0.08, fill: { color: colors.navy }
});

slide2.addText("THE MANDATE", {
  x: 0.7, y: 1.2, w: 4, h: 0.3,
  fontSize: 12, bold: true, color: colors.navy, fontFace: "Arial"
});

slide2.addText([
  { text: "$350M", options: { fontSize: 48, bold: true, color: colors.navy } },
  { text: "  →  ", options: { fontSize: 28, color: colors.green } },
  { text: "$500M", options: { fontSize: 48, bold: true, color: colors.green } }
], { x: 0.7, y: 1.6, w: 4, h: 0.8 });

slide2.addText([
  { text: "43% growth", options: { bold: true, color: colors.navy } },
  { text: " in 24 months\n", options: { color: colors.gray } },
  { text: "4 new brands", options: { bold: true, color: colors.navy } },
  { text: " to launch\n", options: { color: colors.gray } },
  { text: "30+ markets", options: { bold: true, color: colors.navy } },
  { text: " via distributors\n", options: { color: colors.gray } },
  { text: "50 people", options: { bold: true, color: colors.navy } },
  { text: " team to mobilize", options: { color: colors.gray } }
], { x: 0.7, y: 2.5, w: 4, h: 2, fontSize: 14, fontFace: "Arial", lineSpacing: 22 });

// Right box - 90-Day Reality
slide2.addShape(pptx.shapes.RECTANGLE, {
  x: 5.1, y: 1.0, w: 4.4, h: 3.8,
  fill: { color: "FFF5F5" },
  line: { color: colors.red, pt: 3, dashType: "solid" }
});
slide2.addShape(pptx.shapes.RECTANGLE, {
  x: 5.1, y: 1.0, w: 4.4, h: 0.08, fill: { color: colors.red }
});

slide2.addText("90-DAY REALITY", {
  x: 5.3, y: 1.2, w: 4, h: 0.3,
  fontSize: 12, bold: true, color: colors.red, fontFace: "Arial"
});

slide2.addText([
  { text: "✗ ", options: { color: colors.red, bold: true } },
  { text: "Distributors misaligned with growth ambitions\n\n", options: { color: "333333" } },
  { text: "✗ ", options: { color: colors.red, bold: true } },
  { text: "Internal teams siloed, limited collaboration\n\n", options: { color: "333333" } },
  { text: "✗ ", options: { color: colors.red, bold: true } },
  { text: "No clear roadmap to $500M\n\n", options: { color: "333333" } },
  { text: "✗ ", options: { color: colors.red, bold: true } },
  { text: "Team hesitant to take bold risks\n\n", options: { color: "333333" } },
  { text: "✗ ", options: { color: colors.red, bold: true } },
  { text: "Competitive & regulatory pressures rising", options: { color: "333333" } }
], { x: 5.3, y: 1.6, w: 4, h: 3, fontSize: 13, fontFace: "Arial", valign: "top" });

// ============ SLIDE 3: Strategic Response ============
let slide3 = pptx.addSlide();
slide3.background = { color: colors.navy };

slide3.addText("OUR STRATEGIC RESPONSE", {
  x: 0.5, y: 0.3, w: 9, h: 0.6,
  fontSize: 34, bold: true, color: colors.white, fontFace: "Arial"
});
slide3.addText("Four integrated pillars to achieve 43% growth in 24 months", {
  x: 0.5, y: 0.85, w: 9, h: 0.3,
  fontSize: 14, color: "A0B0C0", fontFace: "Arial"
});

// Four pillars
const pillars = [
  { num: "01", title: "PARTNER EXCELLENCE\nACCELERATOR", desc: "Transform distributor relationships from transactional to strategic", value: "$40-50M" },
  { num: "02", title: "LAUNCH\nEXCELLENCE HUB", desc: "Execute 4 brand launches with incomplete global plans", value: "$55-65M" },
  { num: "03", title: "ORGANIZATIONAL\nTRANSFORMATION", desc: "Break silos, create cross-functional Growth Pods", value: "Enabler" },
  { num: "04", title: "MARKET EXPANSION\n& ACCESS", desc: "Optimize pricing, accelerate reimbursement", value: "$30-55M" }
];

pillars.forEach((p, i) => {
  const x = 0.4 + (i * 2.35);
  slide3.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: 1.3, w: 2.2, h: 3.0, fill: { color: colors.white }, line: { color: "DDDDDD" }
  });
  slide3.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: 1.3, w: 2.2, h: 0.08, fill: { color: colors.green }
  });
  slide3.addText(p.num, {
    x: x + 0.1, y: 1.4, w: 2, h: 0.5,
    fontSize: 36, bold: true, color: colors.green, fontFace: "Arial", transparency: 70
  });
  slide3.addText(p.title, {
    x: x + 0.1, y: 1.95, w: 2, h: 0.7,
    fontSize: 12, bold: true, color: colors.navy, fontFace: "Arial", lineSpacing: 14
  });
  slide3.addText(p.desc, {
    x: x + 0.1, y: 2.7, w: 2, h: 0.8,
    fontSize: 11, color: colors.gray, fontFace: "Arial", lineSpacing: 14
  });
  slide3.addText(p.value, {
    x: x + 0.1, y: 3.6, w: 2, h: 0.4,
    fontSize: 16, bold: true, color: p.value === "Enabler" ? colors.gray : colors.green, fontFace: "Arial"
  });
});

// Bottom bar
slide3.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 4.55, w: 10, h: 0.5, fill: { color: "1A4D2E", transparency: 50 }
});
slide3.addText("Total Growth Potential: $140-170M    |    Target: $150M    |    Confidence: High", {
  x: 0.5, y: 4.6, w: 9, h: 0.4,
  fontSize: 13, color: colors.white, fontFace: "Arial", align: "center"
});

// ============ SLIDE 4: Revenue Bridge ============
let slide4 = pptx.addSlide();
slide4.addText("THE $150M REVENUE BRIDGE", {
  x: 0.5, y: 0.3, w: 9, h: 0.6,
  fontSize: 34, bold: true, color: colors.navy, fontFace: "Arial"
});
slide4.addText("Quantified path from $350M to $500M with clear accountability", {
  x: 0.5, y: 0.85, w: 9, h: 0.3,
  fontSize: 13, color: colors.gray, fontFace: "Arial"
});

// Revenue blocks
const revenues = [
  { label: "Current Base Revenue", value: "$350M", bg: "E8EDF2", accent: colors.navy },
  { label: "+ New Brand Launches", sub: "4 brands over 18-24 months", value: "$55-65M", bg: "E8F5E9", accent: colors.green },
  { label: "+ Partner Excellence Accelerator", sub: "Strategic distributor transformation", value: "$40-50M", bg: "E8F5E9", accent: colors.green },
  { label: "+ Organic Market Expansion", sub: "Deeper penetration in existing markets", value: "$30-35M", bg: "E8F5E9", accent: colors.green },
  { label: "+ Market Access & Pricing", sub: "Reimbursement acceleration", value: "$15-20M", bg: "E8F5E9", accent: colors.green }
];

revenues.forEach((r, i) => {
  const y = 1.2 + (i * 0.6);
  slide4.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: y, w: 5.5, h: 0.55, fill: { color: r.bg }
  });
  slide4.addShape(pptx.shapes.RECTANGLE, {
    x: 0.5, y: y, w: 0.06, h: 0.55, fill: { color: r.accent }
  });
  slide4.addText(r.label, {
    x: 0.65, y: y + (r.sub ? 0.02 : 0.1), w: 4, h: 0.25,
    fontSize: 12, bold: true, color: r.accent, fontFace: "Arial"
  });
  if (r.sub) {
    slide4.addText(r.sub, {
      x: 0.65, y: y + 0.28, w: 4, h: 0.2,
      fontSize: 10, color: colors.gray, fontFace: "Arial"
    });
  }
  slide4.addText(r.value, {
    x: 4.8, y: y + 0.1, w: 1.1, h: 0.35,
    fontSize: 16, bold: true, color: r.accent, fontFace: "Arial", align: "right"
  });
});

// Target box
slide4.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 4.25, w: 5.5, h: 0.6, fill: { color: colors.navy }
});
slide4.addText("TARGET REVENUE", {
  x: 0.65, y: 4.35, w: 3, h: 0.4,
  fontSize: 14, bold: true, color: colors.white, fontFace: "Arial"
});
slide4.addText("$500M+", {
  x: 4.5, y: 4.3, w: 1.4, h: 0.5,
  fontSize: 22, bold: true, color: colors.green, fontFace: "Arial", align: "right"
});

// Chart on right side
slide4.addChart(pptx.charts.BAR, [
  {
    name: "Revenue",
    labels: ["Base", "Launches", "Partners", "Organic", "Access"],
    values: [350, 60, 45, 32, 18]
  }
], {
  x: 6.2, y: 1.2, w: 3.5, h: 3.6,
  barDir: "bar",
  chartColors: [colors.navy, colors.green, colors.greenLight, "81C784", "A5D6A7"],
  showValue: true,
  dataLabelPosition: "outEnd",
  dataLabelFontSize: 10,
  dataLabelColor: colors.navy,
  showCatAxisTitle: false,
  catAxisHidden: false,
  valAxisHidden: true,
  showLegend: false,
  barGapWidthPct: 50
});

// ============ SLIDE 5: Partner Excellence Accelerator ============
let slide5 = pptx.addSlide();

// Top accent
slide5.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.08, fill: { color: colors.green }
});

slide5.addText("THE BOLD INITIATIVE", {
  x: 0.5, y: 0.25, w: 9, h: 0.25,
  fontSize: 11, bold: true, color: colors.green, fontFace: "Arial", charSpacing: 2
});
slide5.addText("PARTNER EXCELLENCE ACCELERATOR", {
  x: 0.5, y: 0.5, w: 9, h: 0.5,
  fontSize: 30, bold: true, color: colors.navy, fontFace: "Arial"
});

// Why it's bold box
slide5.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.05, w: 9, h: 0.7, fill: { color: "FFF8E1" }
});
slide5.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.05, w: 0.08, h: 0.7, fill: { color: "FF8F00" }
});
slide5.addText("WHY IT'S BOLD", {
  x: 0.7, y: 1.1, w: 8.7, h: 0.2,
  fontSize: 11, bold: true, color: "E65100", fontFace: "Arial"
});
slide5.addText("We're fundamentally changing how we work with distributors—from passive order-takers to strategic growth partners with shared accountability and consequences.", {
  x: 0.7, y: 1.35, w: 8.7, h: 0.35,
  fontSize: 12, color: "333333", fontFace: "Arial"
});

// Three pillars
const partnerPillars = [
  {
    num: "01",
    title: "TIERED PARTNERSHIP",
    content: "STRATEGIC (8 markets)\n60% of revenue, highest investment\n\nGROWTH (12 markets)\n25% of revenue, capability focus\n\nFOUNDATION (10+ markets)\n15% of revenue, efficiency mode"
  },
  {
    num: "02",
    title: "CO-INVESTMENT MODEL",
    content: "$5M\nBMS investment over 24 months\n\n• Training & capability building\n• Digital engagement tools\n• Market access expertise"
  },
  {
    num: "03",
    title: "SHARED ACCOUNTABILITY",
    content: "Performance-linked contracts\nMargin tiers tied to growth milestones\n\nQuarterly business reviews\nShared P&L visibility\n\nExit pathway\n6-month improvement plan"
  }
];

partnerPillars.forEach((p, i) => {
  const x = 0.5 + (i * 3.1);
  slide5.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: 1.9, w: 2.95, h: 2.5, fill: { color: colors.grayLight }
  });
  slide5.addText(p.num, {
    x: x + 0.1, y: 1.95, w: 2.7, h: 0.4,
    fontSize: 28, bold: true, color: colors.navy, fontFace: "Arial", transparency: 70
  });
  slide5.addText(p.title, {
    x: x + 0.1, y: 2.35, w: 2.7, h: 0.3,
    fontSize: 12, bold: true, color: colors.navy, fontFace: "Arial"
  });
  slide5.addText(p.content, {
    x: x + 0.1, y: 2.7, w: 2.7, h: 1.6,
    fontSize: 10, color: colors.gray, fontFace: "Arial", lineSpacing: 12, valign: "top"
  });
});

// Bottom impact bar
slide5.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 4.55, w: 10, h: 0.5, fill: { color: "E8F5E9" }
});
slide5.addText("Expected Impact: Strategic partners grow 15-20% annually vs. current 8-10%", {
  x: 0.5, y: 4.6, w: 6, h: 0.4,
  fontSize: 12, color: colors.navy, fontFace: "Arial"
});
slide5.addText("Revenue Contribution: $40-50M", {
  x: 7, y: 4.6, w: 2.7, h: 0.4,
  fontSize: 14, bold: true, color: colors.green, fontFace: "Arial", align: "right"
});

// ============ SLIDE 6: Launch Excellence Hub ============
let slide6 = pptx.addSlide();

slide6.addText("LAUNCH EXCELLENCE HUB", {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: colors.navy, fontFace: "Arial"
});
slide6.addText("Converting incomplete global plans into market-ready launches", {
  x: 0.5, y: 0.75, w: 9, h: 0.25,
  fontSize: 13, color: colors.gray, fontFace: "Arial"
});

// Problem box
slide6.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 9, h: 0.5, fill: { color: "FFF5F5" }
});
slide6.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 0.06, h: 0.5, fill: { color: colors.red }
});
slide6.addText([
  { text: "The Gap: ", options: { bold: true, color: colors.red } },
  { text: "Global brand teams deliver partially developed launch plans. We cannot wait for perfect plans—we must build local excellence.", options: { color: "333333" } }
], { x: 0.65, y: 1.2, w: 8.7, h: 0.3, fontSize: 12, fontFace: "Arial" });

// Central Hub
slide6.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.75, w: 3.2, h: 2.6, fill: { color: colors.navy }
});
slide6.addText("LAUNCH HUB", {
  x: 0.6, y: 1.85, w: 3, h: 0.25,
  fontSize: 11, color: "A0B0C0", fontFace: "Arial", charSpacing: 2
});
slide6.addText("4", {
  x: 0.6, y: 2.1, w: 3, h: 0.6,
  fontSize: 48, bold: true, color: colors.white, fontFace: "Arial"
});
slide6.addText("Dedicated Launch Specialists", {
  x: 0.6, y: 2.65, w: 3, h: 0.3,
  fontSize: 13, color: colors.white, fontFace: "Arial"
});
slide6.addText("✓ Create market-ready playbooks\n✓ Coordinate with global teams\n✓ Support regional execution\n✓ Track readiness metrics", {
  x: 0.6, y: 3.1, w: 3, h: 1.1,
  fontSize: 10, color: "CCCCCC", fontFace: "Arial", lineSpacing: 14
});

// Brand cards
const brands = [
  { name: "Brand A", ta: "Oncology", timing: "Q2 2026", value: "$18-22M" },
  { name: "Brand B", ta: "Immunology", timing: "Q3 2026", value: "$15-18M" },
  { name: "Brand C", ta: "Cardiovascular", timing: "Q1 2027", value: "$12-15M" },
  { name: "Brand D", ta: "Hematology", timing: "Q2 2027", value: "$10-12M" }
];

brands.forEach((b, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 3.9 + (col * 2.95);
  const y = 1.75 + (row * 1.35);

  slide6.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: y, w: 2.8, h: 1.2, fill: { color: colors.grayLight }
  });
  slide6.addText(b.name, {
    x: x + 0.15, y: y + 0.1, w: 2.5, h: 0.3,
    fontSize: 14, bold: true, color: colors.navy, fontFace: "Arial"
  });
  slide6.addText(b.ta + " | " + b.timing, {
    x: x + 0.15, y: y + 0.4, w: 2.5, h: 0.2,
    fontSize: 10, color: colors.gray, fontFace: "Arial"
  });
  slide6.addShape(pptx.shapes.RECTANGLE, {
    x: x + 0.15, y: y + 0.75, w: 1.3, h: 0.3, fill: { color: colors.green }
  });
  slide6.addText(b.value + " potential", {
    x: x + 0.2, y: y + 0.78, w: 1.2, h: 0.24,
    fontSize: 9, color: colors.white, fontFace: "Arial"
  });
});

// Bottom bar
slide6.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 4.55, w: 10, h: 0.5, fill: { color: "E8F5E9" }
});
slide6.addText("Launch Readiness Index tracked monthly across all brands and markets", {
  x: 0.5, y: 4.6, w: 5.5, h: 0.4,
  fontSize: 11, color: colors.navy, fontFace: "Arial"
});
slide6.addText("Combined Launch Revenue: $55-65M", {
  x: 6.5, y: 4.6, w: 3.2, h: 0.4,
  fontSize: 13, bold: true, color: colors.green, fontFace: "Arial", align: "right"
});

// ============ SLIDE 7: Organizational Transformation ============
let slide7 = pptx.addSlide();

slide7.addText("ORGANIZATIONAL TRANSFORMATION", {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: colors.navy, fontFace: "Arial"
});
slide7.addText("From silos to synergy: Cross-functional accountability for growth", {
  x: 0.5, y: 0.75, w: 9, h: 0.25,
  fontSize: 13, color: colors.gray, fontFace: "Arial"
});

// Current state
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 4.2, h: 1.4, fill: { color: "FFF5F5" }
});
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 4.2, h: 0.06, fill: { color: colors.red }
});
slide7.addText("CURRENT STATE", {
  x: 0.65, y: 1.2, w: 4, h: 0.25,
  fontSize: 11, bold: true, color: colors.red, fontFace: "Arial", charSpacing: 1
});
slide7.addText("Commercial    Medical    Access    Operations", {
  x: 0.65, y: 1.5, w: 4, h: 0.35,
  fontSize: 11, color: colors.gray, fontFace: "Arial"
});
slide7.addText("Fragmented meetings • No shared accountability • Slow decisions", {
  x: 0.65, y: 2.0, w: 4, h: 0.4,
  fontSize: 10, color: colors.red, fontFace: "Arial"
});

// Arrow
slide7.addText("↓", {
  x: 2.3, y: 2.5, w: 0.5, h: 0.4,
  fontSize: 28, color: colors.green, fontFace: "Arial", align: "center"
});

// Future state
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 2.95, w: 4.2, h: 1.5, fill: { color: "E8F5E9" }
});
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 2.95, w: 4.2, h: 0.06, fill: { color: colors.green }
});
slide7.addText("FUTURE STATE: GROWTH PODS", {
  x: 0.65, y: 3.05, w: 4, h: 0.25,
  fontSize: 11, bold: true, color: colors.green, fontFace: "Arial", charSpacing: 1
});
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 0.8, y: 3.4, w: 3.7, h: 0.55, fill: { color: colors.white }, line: { color: colors.green, pt: 2 }
});
slide7.addText("Integrated Growth Pod", {
  x: 0.85, y: 3.42, w: 3.6, h: 0.2,
  fontSize: 11, bold: true, color: colors.navy, fontFace: "Arial", align: "center"
});
slide7.addText("Commercial  Medical  Access  Ops", {
  x: 0.85, y: 3.65, w: 3.6, h: 0.25,
  fontSize: 9, color: colors.white, fontFace: "Arial", align: "center",
  fill: { color: colors.navy }
});
slide7.addText("Shared revenue targets • Joint decisions • Rapid execution", {
  x: 0.65, y: 4.05, w: 4, h: 0.35,
  fontSize: 10, color: colors.green, fontFace: "Arial"
});

// Regional pods
const regions = [
  { name: "MEA", markets: "12 markets", color: colors.navy },
  { name: "LATAM", markets: "11 markets", color: colors.navyLight },
  { name: "CEE", markets: "12 markets", color: "3D6A9F" },
  { name: "APAC", markets: "Emerging", color: "4A7AB5" }
];
regions.forEach((r, i) => {
  const x = 5 + (i * 1.2);
  slide7.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: 1.1, w: 1.1, h: 0.9, fill: { color: r.color }
  });
  slide7.addText(r.name, {
    x: x, y: 1.2, w: 1.1, h: 0.35,
    fontSize: 16, bold: true, color: colors.white, fontFace: "Arial", align: "center"
  });
  slide7.addText(r.markets, {
    x: x, y: 1.55, w: 1.1, h: 0.3,
    fontSize: 9, color: "CCCCCC", fontFace: "Arial", align: "center"
  });
});

// Governance rhythm
slide7.addShape(pptx.shapes.RECTANGLE, {
  x: 5, y: 2.15, w: 4.7, h: 2.3, fill: { color: colors.grayLight }
});
slide7.addText("GOVERNANCE RHYTHM", {
  x: 5.15, y: 2.25, w: 4.4, h: 0.3,
  fontSize: 12, bold: true, color: colors.navy, fontFace: "Arial"
});

const rhythm = [
  { freq: "Weekly", desc: "Launch pulse checks (15 min)" },
  { freq: "Monthly", desc: "Growth Pod reviews with metrics" },
  { freq: "Quarterly", desc: "Executive Business Reviews" },
  { freq: "Bi-annually", desc: "Partner Summit (top 20 distributors)" }
];
rhythm.forEach((r, i) => {
  const y = 2.6 + (i * 0.45);
  slide7.addText(r.freq, {
    x: 5.15, y: y, w: 1.3, h: 0.35,
    fontSize: 11, bold: true, color: colors.navy, fontFace: "Arial"
  });
  slide7.addText(r.desc, {
    x: 6.5, y: y, w: 3.1, h: 0.35,
    fontSize: 10, color: colors.gray, fontFace: "Arial"
  });
});

// ============ SLIDE 8: Success Metrics ============
let slide8 = pptx.addSlide();

slide8.addText("MEASURING SUCCESS", {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 32, bold: true, color: colors.navy, fontFace: "Arial"
});
slide8.addText("Clear milestones with leading and lagging indicators", {
  x: 0.5, y: 0.75, w: 9, h: 0.25,
  fontSize: 13, color: colors.gray, fontFace: "Arial"
});

// Year 1
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 2.9, h: 2.4, fill: { color: colors.grayLight }
});
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 1.1, w: 2.9, h: 0.08, fill: { color: colors.navyLight }
});
slide8.addText("YEAR 1 MILESTONES", {
  x: 0.6, y: 1.2, w: 2.7, h: 0.25,
  fontSize: 11, bold: true, color: colors.navyLight, fontFace: "Arial", charSpacing: 1
});
slide8.addText("$400M", {
  x: 0.6, y: 1.5, w: 2.7, h: 0.5,
  fontSize: 28, bold: true, color: colors.navy, fontFace: "Arial"
});
slide8.addText("Revenue target (+14%)", {
  x: 0.6, y: 1.95, w: 2.7, h: 0.2,
  fontSize: 10, color: colors.gray, fontFace: "Arial"
});
slide8.addText("✓ 2 brands launched successfully\n✓ 8 strategic partner agreements\n✓ Growth Pods operational\n✓ Launch Hub delivering playbooks", {
  x: 0.6, y: 2.3, w: 2.7, h: 1.1,
  fontSize: 10, color: "333333", fontFace: "Arial", lineSpacing: 14
});

// Year 2
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 3.55, y: 1.1, w: 2.9, h: 2.4, fill: { color: "E8F5E9" }
});
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 3.55, y: 1.1, w: 2.9, h: 0.08, fill: { color: colors.green }
});
slide8.addText("YEAR 2 MILESTONES", {
  x: 3.65, y: 1.2, w: 2.7, h: 0.25,
  fontSize: 11, bold: true, color: colors.green, fontFace: "Arial", charSpacing: 1
});
slide8.addText("$500M", {
  x: 3.65, y: 1.5, w: 2.7, h: 0.5,
  fontSize: 28, bold: true, color: colors.green, fontFace: "Arial"
});
slide8.addText("Revenue target (+25% from Y1)", {
  x: 3.65, y: 1.95, w: 2.7, h: 0.2,
  fontSize: 10, color: colors.gray, fontFace: "Arial"
});
slide8.addText("✓ All 4 brands launched\n✓ 20%+ growth in strategic partners\n✓ Full organizational alignment\n✓ Sustainable growth model proven", {
  x: 3.65, y: 2.3, w: 2.7, h: 1.1,
  fontSize: 10, color: "333333", fontFace: "Arial", lineSpacing: 14
});

// Leading indicators
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 6.6, y: 1.1, w: 3.1, h: 2.4, fill: { color: colors.navy }
});
slide8.addText("LEADING INDICATORS", {
  x: 6.7, y: 1.2, w: 2.9, h: 0.25,
  fontSize: 11, bold: true, color: "A0B0C0", fontFace: "Arial", charSpacing: 1
});
slide8.addText("Partner NPS Score\nQuarterly distributor satisfaction\n\nLaunch Readiness Index\nMonthly pre-launch tracker\n\nCross-Functional Velocity\nTime-to-decision metric\n\nPipeline Coverage\n3x pipeline to target ratio", {
  x: 6.7, y: 1.55, w: 2.9, h: 1.85,
  fontSize: 10, color: colors.white, fontFace: "Arial", lineSpacing: 13
});

// Sustaining momentum
slide8.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 3.65, w: 9.2, h: 1.15, fill: { color: "F8F9FA" }
});
slide8.addText("SUSTAINING MOMENTUM", {
  x: 0.65, y: 3.75, w: 9, h: 0.25,
  fontSize: 12, bold: true, color: colors.navy, fontFace: "Arial"
});

const momentum = [
  { title: "Visible Scoreboard", desc: "Real-time revenue tracker visible to all 50 team members" },
  { title: "Recognition Engine", desc: "Monthly \"Growth Champions\" for bold action" },
  { title: "Learning Loops", desc: "Quarterly post-mortems normalizing experimentation" }
];
momentum.forEach((m, i) => {
  const x = 0.65 + (i * 3.1);
  slide8.addText(m.title, {
    x: x, y: 4.05, w: 2.9, h: 0.2,
    fontSize: 11, bold: true, color: colors.green, fontFace: "Arial"
  });
  slide8.addText(m.desc, {
    x: x, y: 4.3, w: 2.9, h: 0.4,
    fontSize: 10, color: colors.gray, fontFace: "Arial", lineSpacing: 12
  });
});

// ============ SLIDE 9: The Ask ============
let slide9 = pptx.addSlide();
slide9.background = { color: colors.navy };

// Top accent
slide9.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 0, w: 10, h: 0.08, fill: { color: colors.green }
});

slide9.addText("THE ASK", {
  x: 0.5, y: 0.3, w: 9, h: 0.6,
  fontSize: 36, bold: true, color: colors.white, fontFace: "Arial"
});
slide9.addText("Three enablers to unlock $150M growth", {
  x: 0.5, y: 0.85, w: 9, h: 0.3,
  fontSize: 15, color: "A0B0C0", fontFace: "Arial"
});

// Three asks
const asks = [
  { num: "01", title: "INVESTMENT", desc: "$5M over 24 months for Partner Excellence Accelerator capability building", impact: "ROI: 8-10x on distributor growth" },
  { num: "02", title: "AUTHORITY", desc: "Mandate to restructure underperforming partner relationships with clear exit pathways", impact: "Impact: Portfolio optimization" },
  { num: "03", title: "COMMITMENT", desc: "Global Brand teams to co-create launch playbooks within 60 days of this approval", impact: "Outcome: Launch readiness" }
];

asks.forEach((a, i) => {
  const x = 0.5 + (i * 3.15);
  slide9.addShape(pptx.shapes.RECTANGLE, {
    x: x, y: 1.25, w: 3, h: 2.3, fill: { color: colors.white }
  });
  slide9.addText(a.num, {
    x: x + 0.15, y: 1.35, w: 2.7, h: 0.6,
    fontSize: 42, bold: true, color: colors.green, fontFace: "Arial"
  });
  slide9.addText(a.title, {
    x: x + 0.15, y: 1.95, w: 2.7, h: 0.3,
    fontSize: 14, bold: true, color: colors.navy, fontFace: "Arial"
  });
  slide9.addText(a.desc, {
    x: x + 0.15, y: 2.3, w: 2.7, h: 0.8,
    fontSize: 11, color: colors.gray, fontFace: "Arial", lineSpacing: 14
  });
  slide9.addShape(pptx.shapes.RECTANGLE, {
    x: x + 0.15, y: 3.15, w: 2.7, h: 0.01, fill: { color: "E0E0E0" }
  });
  slide9.addText(a.impact, {
    x: x + 0.15, y: 3.2, w: 2.7, h: 0.25,
    fontSize: 10, color: colors.green, fontFace: "Arial"
  });
});

// Closing statement
slide9.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 3.7, w: 9.2, h: 0.7, fill: { color: "FFFFFF", transparency: 90 }
});
slide9.addShape(pptx.shapes.RECTANGLE, {
  x: 0.5, y: 3.7, w: 0.06, h: 0.7, fill: { color: colors.green }
});
slide9.addText("With these enablers, we will not just reach $500M—we will build a scalable model for sustainable growth in LR markets that can be replicated globally.", {
  x: 0.65, y: 3.8, w: 8.9, h: 0.5,
  fontSize: 14, color: colors.white, fontFace: "Arial"
});

// Bottom bar
slide9.addShape(pptx.shapes.RECTANGLE, {
  x: 0, y: 4.55, w: 10, h: 0.5, fill: { color: "000000", transparency: 70 }
});
slide9.addText("Ready to execute upon approval", {
  x: 0.5, y: 4.65, w: 4, h: 0.3,
  fontSize: 12, color: "A0B0C0", fontFace: "Arial"
});
slide9.addText("$350M → $500M", {
  x: 6, y: 4.6, w: 2, h: 0.35,
  fontSize: 18, bold: true, color: colors.white, fontFace: "Arial", align: "right"
});
slide9.addText("24 MONTHS", {
  x: 8.1, y: 4.65, w: 1.5, h: 0.3,
  fontSize: 12, bold: true, color: colors.green, fontFace: "Arial"
});

// Save
pptx.writeFile("LR_Markets_GM_Strategic_Plan.pptx")
  .then(() => console.log("Presentation created successfully!"))
  .catch(err => console.error("Error:", err));
