/* ============================================================
   data.js: edit this file to update the site.
   Add a project? Push an object into `featured` or `lab`.
   Everything else (lists, stack hints, palette, agent mode) updates itself.
   ============================================================ */

window.SITE = {
  profile: {
    name: "Parth Tomar",
    first: "PARTH",
    last: "TOMAR",
    initials: "PT",
    yearTag: "©26",
    handle: "couder-04",
    role: "trains neural nets, builds things from scratch",
    builds: [
      "deep learning runtimes in C++",
      "city-scale computer vision",
      "VLM hallucination harnesses",
      "custom ISA assemblers & emulators",
      "adaptive traffic signal simulations"
    ],
    location: "New Delhi, IN",
    school: "CS @ IIT Patna",
    schoolFull: "Indian Institute of Technology Patna",
    degree: "B.Tech CSE · 2025 – present",
    statusText: "OPEN TO ML & SYSTEMS INTERNSHIPS",
    email: "parth04pt@gmail.com",
    bio: [
      "cs undergrad at <strong>iit patna</strong>. i mostly work on deep learning, computer vision and systems, and i usually build things from scratch to see how they work underneath.",
      "lately: a zero-dependency C++17 deep learning engine, city-scale ANPR &amp; fuel-weighted traffic intelligence, and harnesses that catch vision-language models making things up."
    ],
    aboutStatement:
      "At <span class='hl'>IIT Patna</span> I build <span class='hl'>deep learning runtimes</span>, <span class='hl2'>computer vision pipelines</span> and bare-metal systems — and I like the unglamorous layer underneath best. How a tensor sits in contiguous memory, how gradients flow through hand-written C++, and how a model behaves when the real world gets noisy.",
    links: {
      github: "https://github.com/couder-04",
      linkedin: "https://www.linkedin.com/in/parth-tomar-88b648298/",
      codeforces: "https://codeforces.com/profile/couder",
      resume: "https://drive.google.com/file/d/1YVgRysO-1A9xkLi3WpDnNoOQrYjPOfuO/view?usp=sharing"
    }
  },

  // 4-column impact metrics in About (100% real project numbers)
  metrics: [
    {
      num: "0",
      sup: "deps",
      desc: "external libraries in CortexCPP & AMU_EMU — pure C++ stdlib from scratch"
    },
    {
      num: "97.6",
      sup: "%",
      desc: "MNIST test accuracy trained in pure NumPy with hand-written backprop (NeuroSketch)"
    },
    {
      num: "6",
      sup: "×",
      desc: "optimizers & vision architectures implemented and benchmarked up to ViT-Base"
    },
    {
      num: "21",
      sup: "ops",
      desc: "custom 32-bit ISA instructions assembled and cycle-traced in AMU_EMU"
    }
  ],

  // short "▸" lines in the hero
  highlights: [
    "Writing <b>CortexCPP</b>, a zero-dependency C++17 deep learning framework &amp; tensor runtime",
    "Building <b>CrossSight</b>, city-wide ANPR + multi-camera trajectory tracking for Indian roads",
    "Measuring VLM hallucination with dual-verified scene graphs in <b>truthvis</b>",
    "B.Tech CSE @ <b>IIT Patna</b> · 2025 – present"
  ],

  // bold alternating marquee items
  marquee: [
    "DEEP LEARNING",
    "TENSOR RUNTIMES",
    "COMPUTER VISION",
    "CUSTOM ISAs",
    "VLM EVALS",
    "TRAFFIC SIMULATION",
    "FROM SCRATCH"
  ],

  // big numbered showcase: your best work
  featured: [
    {
      title: "CortexCPP",
      subtitle: "Zero-dependency deep learning framework & tensor runtime in C++17",
      eyebrow: "Stdlib-only C++17",
      repo: "couder-04/CortexCPP",
      year: "2026",
      status: "active",
      cat: "systems",
      tags: ["C++17", "Tensor runtime", "CNNs", "6 Optimizers", "Backprop"],
      blurb: "A modular deep learning & ML engine built from scratch in pure C++17. Contiguous float tensor storage with strides, CNN/MLP shape inference & FLOPs analyzer, 13 distance metrics, and hand-written backprop with SGD, Momentum, Nesterov, RMSProp and Adam.",
      code: `NeuralNet net({2, 4, 1}, {Activations::Kind::Tanh, Activations::Kind::Sigmoid});\nOptim::Adam opt(0.05);\nauto losses = net.train(X, Y, Losses::Kind::BinaryCrossEntropy, opt, 1000);`,
      media: "https://raw.githubusercontent.com/couder-04/CortexCPP/main/assets/logo/cortexcpp-social-preview.png",
      mediaCaption: "Zero external dependencies beyond the C++17 standard library"
    },
    {
      title: "CrossSight",
      subtitle: "City-wide ANPR, multi-camera trajectory reconstruction & GIS control room",
      eyebrow: "Urban vision · Full-stack",
      repo: "couder-04/CrossSight",
      year: "2026",
      status: "active",
      cat: "vision",
      tags: ["YOLO", "Plate OCR", "FastAPI", "Next.js", "ClickHouse", "PostGIS"],
      blurb: "End-to-end license plate intelligence built for Indian roads. Reads plates under real CCTV conditions, stitches vehicle paths across camera nodes in PostGIS, streams analytics through ClickHouse, and surfaces geofence alerts on a live map dashboard.",
      media: "https://raw.githubusercontent.com/couder-04/couder-04/main/assets/demos/crosssight.jpg",
      mediaCaption: "Live GIS control-room dashboard — camera health, plate reads & geofence alerts"
    },
    {
      title: "CrossFlow + XtraFlow",
      subtitle: "Fuel-weighted adaptive traffic signal control with YOLO CCTV sensing",
      eyebrow: "SUMO · Smart mobility",
      repo: "couder-04/CrossFlow",
      extra: "couder-04/XtraFlow",
      year: "2026",
      status: "research",
      cat: "ml",
      tags: ["SUMO", "YOLO", "Max-pressure", "Locked benchmarks"],
      blurb: "Adaptive intersection control where queue pressure is weighted by each vehicle class's idle fuel burn rather than raw car count — validated against locked fixed-time baselines in SUMO and paired with a YOLO camera-sensing pipeline.",
      media: "https://raw.githubusercontent.com/couder-04/couder-04/main/assets/demos/xtraflow.gif",
      mediaCaption: "Same traffic demand: fixed timer (left) vs. fuel-weighted adaptive control (right)"
    },
    {
      title: "truthvis",
      subtitle: "Synthetic scene-graph harness for catching VLM hallucinations",
      eyebrow: "Innodata AI Hackathon",
      repo: "couder-04/truthvis",
      year: "2026",
      status: "hackathon",
      cat: "ml",
      tags: ["VLMs", "Scene graphs", "Multimodal eval", "Python"],
      blurb: "Generates visual questions whose ground-truth answers are proven before any model sees the image. An independent scene-graph checker and pixel measurement verify every template, while a blind no-image control exposes language-prior guessing.",
      code: `# ground-truth scene graph → dual checker → VLM + blind no-image control\nbash scripts/demo.sh   # reproducible offline evaluation harness`
    },
    {
      title: "AMU_EMU",
      subtitle: "Two-pass assembler and cycle-accurate emulator for a 32-bit custom ISA",
      eyebrow: "Systems · CS2102",
      repo: "couder-04/AMU_EMU",
      year: "2026",
      status: "done",
      cat: "systems",
      tags: ["C++11", "Assembler", "Cycle emulator", "Custom ISA"],
      blurb: "Dependency-free C++11 toolchain implementing a 21-instruction custom processor. Resolves forward labels and PC-relative branches into .o binaries and .lst bit listings, then executes with per-cycle register traces, memory dumps, and fault diagnostics.",
      code: `./asm bub.asm             # -> bub.o (binary) + bub.lst (32-bit listing)\n./emu -trace -dump bub.o  # per-instruction trace, register state & dump`
    },
    {
      title: "circuit-vault",
      subtitle: "Git-backed CLI to version, lock and prompt-generate Logisim .circ files",
      eyebrow: "Developer CLI · Digital logic",
      repo: "couder-04/circuit-vault",
      year: "2026",
      status: "tool",
      cat: "tools",
      tags: ["Python", "CLI", "Logisim", "Git sync"],
      blurb: "Built after breaking digital-logic lab circuits one too many times. Protects per-circuit final snapshots inside .circ XML, syncs clean diffs to Git, imports subcircuits safely, and synthesizes new circuits from natural-language prompts."
    },
    {
      title: "NeuralAuth",
      subtitle: "Multi-task deep learning for transaction risk & behavioral authentication",
      eyebrow: "Applied DL · XAI",
      repo: "couder-04/NeuralAuth",
      year: "2026",
      status: "done",
      cat: "ml",
      tags: ["PyTorch", "Multi-task", "Biometrics", "Explainable AI"],
      blurb: "Jointly trains trust estimation, anomaly/risk scoring, behavioral biometrics, and policy-aware step-up authentication heads with human-readable decision attribution."
    }
  ],

  // smaller cards: experiments, benchmarks, side quests
  lab: [
    { title: "ModelShrinker", repo: "couder-04/Hello-FOSS-26_ModelShrinker", cat: "ml", tags: ["PyTorch", "Pruning", "Quantization"], blurb: "Pruning + quantization toolkit targeting latency and FLOPs budgets." },
    { title: "Mono3DBench", repo: "couder-04/Mono3DBench", cat: "vision", tags: ["3D detection", "Benchmark"], blurb: "Monocular 3D vehicle detection vs. geometric cuboid estimation under one eval." },
    { title: "GeoVision", repo: "couder-04/GeoVision", cat: "vision", tags: ["Satellite", "Change detection"], blurb: "Satellite land-use classification, region retrieval and temporal change detection." },
    { title: "VisionBench", repo: "couder-04/VisionBench", cat: "vision", tags: ["ResNet-34", "EfficientNet", "ViT"], blurb: "Six paradigms — Logistic Regression, SVM, CNN, ResNet, EfficientNet & ViT — head to head." },
    { title: "NeuroSketch", repo: "couder-04/NeuroSketch", cat: "ml", tags: ["NumPy only", "97.6% MNIST"], blurb: "End-to-end MNIST training pipeline in pure NumPy with an interactive drawing canvas." },
    { title: "mario-game", repo: "couder-04/mario-game", cat: "ml", tags: ["Neuroevolution", "JavaScript"], blurb: "Agents learn Super Mario via natural selection across generations — zero backprop." },
    { title: "RepoRelic", repo: "couder-04/RepoRelic", cat: "tools", tags: ["LLMs", "Static analysis"], blurb: "Multi-stage autonomous analyzer for repository architecture and dependency graphs." },
    { title: "TranscriptMind", repo: "couder-04/TranscriptMind", cat: "ml", tags: ["BART", "PEGASUS", "T5"], blurb: "Long-form transcript summarization benchmarked across TextRank, BART, PEGASUS & T5." },
    { title: "Drive_auth_edge", repo: "couder-04/Drive_auth_edge", cat: "systems", tags: ["Crypto", "Edge"], blurb: "Offline-capable cryptographic signing flow for in-vehicle payments." },
    { title: "UNIHELP", repo: "couder-04/UNIHELP", cat: "tools", tags: ["Agents", "A2A", "SQL"], blurb: "Config-driven multi-campus operations platform over a unified agent-to-agent interface." },
    { title: "comfortos", repo: "couder-04/comfortos", cat: "systems", tags: ["Edge", "Control"], blurb: "Edge controller finding the minimum BLDC fan speed that maintains thermal comfort." },
    { title: "ai-ml-playground", repo: "couder-04/ai-ml-playground", cat: "ml", tags: ["Streamlit", "Interactive"], blurb: "Interactive visual notes from classical ML through computer vision to GenAI." }
  ],

  // interactive stack: hover or tap any tool to see where Parth used it
  stack: {
    languages: [
      { name: "C++17", used: "Built <b>CortexCPP</b>'s zero-dependency tensor runtime &amp; backprop engine, plus <b>AMU_EMU</b>'s 2-pass assembler and cycle-accurate CPU emulator." },
      { name: "Python", used: "Primary research &amp; backend language across <b>CrossSight</b>, <b>truthvis</b>, <b>XtraFlow</b>, <b>circuit-vault</b> and <b>NeuralAuth</b>." },
      { name: "TypeScript", used: "Typed GIS control-room frontend, live alert feeds and operator workflows in <b>CrossSight</b>." },
      { name: "JavaScript", used: "Real-time browser neuroevolution loop in <b>mario-game</b> and this zero-framework portfolio." },
      { name: "SQL", used: "Spatial &amp; analytical schemas across <b>CrossSight</b> (PostGIS + ClickHouse) and <b>UNIHELP</b>." }
    ],
    "ml & vision": [
      { name: "PyTorch", used: "Multi-task authentication in <b>NeuralAuth</b>, pruning/quantization in <b>ModelShrinker</b>, and 6-architecture benchmarks in <b>VisionBench</b>." },
      { name: "NumPy", used: "Hand-wrote dense layers, activations, losses and experiment tracking from scratch for 97.6% MNIST accuracy in <b>NeuroSketch</b>." },
      { name: "YOLO", used: "Real-time Indian vehicle &amp; plate detection in <b>CrossSight</b> and CCTV queue sensing in <b>XtraFlow</b>." },
      { name: "OpenCV", used: "Plate crop rectification, video ingestion, cuboid projection in <b>Mono3DBench</b> and satellite preprocessing in <b>GeoVision</b>." },
      { name: "Transformers", used: "Benchmarked ViT-Base in <b>VisionBench</b>, BART/PEGASUS/T5 in <b>TranscriptMind</b>, and multimodal VLMs in <b>truthvis</b>." },
      { name: "scikit-learn", used: "Classical ML baselines (Logistic Regression, SVM, metrics) in <b>VisionBench</b> and <b>ai-ml-playground</b>." }
    ],
    "systems & data": [
      { name: "FastAPI", used: "Low-latency inference, ANPR ingestion and telemetry APIs in <b>CrossSight</b> and <b>CrossFlow</b>." },
      { name: "Next.js", used: "Operator map dashboard, camera health wall and trajectory explorer in <b>CrossSight</b>." },
      { name: "ClickHouse", used: "High-throughput columnar analytics over plate reads and corridor flow metrics in <b>CrossSight</b>." },
      { name: "PostGIS", used: "Geospatial camera topology, corridor geofences and multi-camera path reconstruction in <b>CrossSight</b>." },
      { name: "SUMO", used: "Microscopic urban traffic simulation for idle-fuel-weighted adaptive signal control in <b>CrossFlow</b> &amp; <b>XtraFlow</b>." }
    ],
    tooling: [
      { name: "Docker", used: "Reproducible multi-service stacks (API + ClickHouse + PostGIS + dashboard) in <b>CrossSight</b>." },
      { name: "Linux", used: "Daily driver for C++ toolchains, shell harnesses, headless benchmarks and training runs." },
      { name: "Git", used: "Version control everywhere — and programmatic repo sync inside <b>circuit-vault</b> and <b>RepoRelic</b>." }
    ]
  }
};
