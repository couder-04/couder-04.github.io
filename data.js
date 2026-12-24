/* ============================================================
   data.js: concise, zero-redundancy data for couder-04.github.io
   ============================================================ */

window.SITE = {
  profile: {
    name: "Parth Tomar",
    pronouns: "He/Him",
    first: "PARTH",
    last: "TOMAR",
    initials: "PT",
    yearTag: "'29",
    handle: "couder-04",
    kicker: "B.Tech CSE '29 @ IIT Patna · Prev AI Intern @ Elevatics AI",
    tagline: "ML, robotics & C++ systems engineer.",
    builds: [
      "blind 50 Hz quadruped policies",
      "zero-dependency C++17 ML runtimes",
      "multi-agent A2A platforms",
      "adaptive PPO traffic systems",
      "static-analysis developer tools"
    ],
    summary:
      "I train real-time robot policies and vision models — and build the C++ runtimes, assemblers, and evaluation harnesses underneath from scratch.",
    location: "Delhi · IIT Patna",
    workModes: "On-site · Hybrid · Remote",
    schoolFull: "Indian Institute of Technology Patna",
    degree: "B.Tech Computer Science & Engineering · Batch of 2029",
    statusText: "Open to AI, Robotics & Systems Internships",
    email: "parth04pt@gmail.com",
    heroHonors: [
      { tag: "4th / 23 IITs", label: "Inter IIT Tech Meet 15.0", href: "#work-01" },
      { tag: "2nd Prize", label: "TechQuest '26 (UNIHELP)", href: "#work-03" },
      { tag: "AIR 146", label: "Integral Cup '26 (7.5K+)", href: "#experience" }
    ],
    links: {
      github: "https://github.com/couder-04",
      linkedin: "https://www.linkedin.com/in/parth-tomar-iitp",
      codeforces: "https://codeforces.com/profile/couder",
      openvsx: "https://open-vsx.org/extension/YAP/reporelic",
      resume: "https://drive.google.com/file/d/1YVgRysO-1A9xkLi3WpDnNoOQrYjPOfuO/view?usp=sharing"
    }
  },

  marquee: [
    "SIM-TO-REAL RL",
    "C++17 ML RUNTIMES",
    "AGENTIC A2A MESH",
    "COMPUTER VISION",
    "ROBOCON '26 CV",
    "STATIC ANALYSIS",
    "PPO TRAFFIC CTRL",
    "CUSTOM 32-BIT ISA"
  ],

  // 6 concise flagship cards in a spacious 2-column grid (deep-dive details live in the Specs drawer)
  featured: [
    {
      title: "DHAV-Hy",
      eyebrow: "Robotics & Sim-to-Real RL",
      award: "4th / 23 IITs · Inter IIT 15.0",
      kpi: "8.2 m/s peak · 7.1 ms Pi 4",
      repo: "couder-04/DHAV-Hy",
      cat: "robotics",
      tags: ["PPO", "MuJoCo", "Isaac Sim", "TorchScript", "50 Hz"],
      summary: "Blind proprioception-only 50 Hz controller blending 4 PPO experts and a 30 ms collision barrier for a 16-joint wheeled quadruped.",
      media: "assets/dhav-hy.gif",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/DHAV-Hy" },
        { label: "Report ↗", url: "https://github.com/couder-04/DHAV-Hy/blob/main/docs/reports/5709-technical-report.pdf" }
      ],
      specs: {
        subtitle: "Blind 50 Hz high-speed locomotion for a 22.9 kg, 16-joint wheeled quadruped",
        summary: "Wheels alone saturate at ~3.0 m/s. To sprint faster without cameras or heightmaps, final.pt stacks 6 frames of 60-dim proprioception and dynamically blends rolling, stair-climbing, payload, and sprint experts inside one 50 Hz TorchScript module.",
        code: "python runners/run_policy.py --policy final.pt --ticks 500 --cmd_vx 7.5",
        diagram: `IMU + 16-Joint State + Vel Cmd  -->  6 x 60 Frame Stack (360 inputs)
                                            |
        +------------------------------ final.pt ------------------------------+
        |  [ROLL 0-2.4m/s]   [CLIMB steps/slopes]   [MID payload]   [HIGH >5.5]|
        |     Deterministic Supervisor: dwell hysteresis + cross-fade + yaw    |
        |     30 ms Forward Wheel-to-Wheel Control Barrier Function (CBF)      |
        +-----------------------------------+----------------------------------+
                                            v
                  12 Leg PD Targets + 4 Wheel Speeds @ 50 Hz (7.1 ms on Pi 4)`,
        benchmarks: [
          { k: "Inter IIT 15.0", v: "4th / 23 IITs" },
          { k: "100m Dash (18 runs)", v: "16.2–21.2 s · 0 falls" },
          { k: "Peak Gallop", v: "8.2 m/s (30 km/h)" },
          { k: "7–12 kg Payload", v: "0 falls / 40 runs" },
          { k: "Pi 4 HIL Compute", v: "7.1 ms median" },
          { k: "Isaac Sim Transfer", v: "18.6–20.2 s · 0 falls" }
        ],
        bullets: [
          "Multi-stage curriculum PPO across friction shifts, 0–10 kg CoM payloads, actuator curves & 250 N pushes.",
          "Gyro calibration, heading hold, hysteresis cross-fade, and CBF guard all compile into one TorchScript file.",
          "Hardware-in-the-loop rig benchmarks real onboard Raspberry Pi 4 latency at 7.1 ms median with zero dropped ticks."
        ]
      }
    },
    {
      title: "CortexCPP",
      eyebrow: "C++17 ML Runtime",
      award: "v1 Released · 0 Deps",
      kpi: "6 Optimizers · 13 Metrics",
      repo: "couder-04/CortexCPP",
      cat: "systems",
      tags: ["C++17", "Stdlib Only", "Tensors", "Backprop"],
      summary: "Zero-dependency C++17 neural network and ML engine with strided tensors, 6 optimizers, and finite-difference verified gradients.",
      media: "assets/plate-cortexcpp.svg?v=12",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/CortexCPP" }
      ],
      specs: {
        subtitle: "Zero-dependency C++17 ML & deep learning framework built from scratch",
        summary: "Built over six months without Eigen, BLAS, or Python bindings to engineer contiguous strided memory layouts, analytical backprop, and classical + deep estimators in pure C++17.",
        code: "NeuralNet net({2, 8, 1}, {Activations::Kind::Tanh, Activations::Kind::Sigmoid});\nOptim::Adam opt(0.03);\nauto losses = net.train(X, Y, Losses::Kind::BinaryCrossEntropy, opt, 1000);",
        diagram: `Contiguous Strided Tensor<float>  -->  CNN / MLP Validator + LinReg / LogReg
                                                |
   13 Distance Kernels + Activations  -->  Static FLOPs & Parameter Memory Profiler
                                                |
   Analytical Backprop (Grad-Checked) -->  SGD | Momentum | NAG | Adagrad | RMSProp | Adam`,
        benchmarks: [
          { k: "Release", v: "v1 (6-month build)" },
          { k: "External Deps", v: "0 (C++17 stdlib)" },
          { k: "Optimizers", v: "6 built-in" },
          { k: "Distance Kernels", v: "13 metrics" },
          { k: "Grad Check", v: "Centered finite-diff" },
          { k: "Next Milestone", v: "Conv2D · BN · Autograd" }
        ],
        bullets: [
          "Implements Linear/Logistic Regression, 13 distance metrics, and MLP/CNN shape & FLOPs profiling.",
          "Every analytical backward pass is unit-tested against numerical finite-difference gradients (ε = 1e-5)."
        ]
      }
    },
    {
      title: "UNIHELP",
      eyebrow: "Agentic A2A Systems",
      award: "2nd Prize · TechQuest '26",
      kpi: "$4/day @ 3K users",
      repo: "couder-04/UNIHELP",
      cat: "agents",
      tags: ["A2A Protocol", "RBAC", "Prompt Cache", "Python"],
      summary: "Unified Agent-to-Agent campus mesh across 7 services, cutting token spend and latency 60–80% via layered prompt/SQL caching.",
      media: "assets/plate-unihelp.svg?v=12",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/UNIHELP" }
      ],
      specs: {
        subtitle: "7-service Student–Faculty–Admin A2A platform handling ~45,000 req/day",
        summary: "Unifies Bus, Mess, Attendance, Timetable, Complaints, Notices, and Room Booking behind one role-scoped A2A router compatible with external CLI coding agents.",
        code: "# Unified A2A Router -> Student | Faculty | Admin RBAC -> 7 Micro-Agents\n# Layered Prompt + Hot-SQL Cache -> ~$4/day @ 3,000 users (~45K req/day)",
        diagram: `User / External CLI Agent --> Unified A2A Gateway + RBAC (Student | Faculty | Admin)
                                                |
                                  Prompt + Hot-State Cache (-60–80% cost)
                                                |
         +----------+---------+------------+----+-------+------------+------------+
         v          v         v            v            v            v            v
       [Bus]     [Mess]  [Attendance] [Timetable] [Complaints]   [Notices]  [Room Book]`,
        benchmarks: [
          { k: "TechQuest 2026", v: "2nd Prize Winner" },
          { k: "Micro-Agents", v: "7 campus services" },
          { k: "Cost & Latency", v: "-60% to -80%" },
          { k: "Daily Budget", v: "~$4/day @ 3K users" },
          { k: "Throughput", v: "~45,000 req/day" },
          { k: "CLI Interop", v: "External coding agents" }
        ],
        bullets: [
          "Three-tier Student–Faculty–Admin hierarchy enforces least-privilege mutations across attendance and room approvals.",
          "Prefix prompt caching + SQL hot-state caching eliminate redundant LLM calls on high-frequency queries."
        ]
      }
    },
    {
      title: "CrossFlow & CrossSight",
      eyebrow: "Vision + Traffic RL",
      award: "-11.8% Fuel Burn",
      kpi: "92.7% PlateOCR · PostGIS",
      repo: "couder-04/CrossFlow",
      extra: "couder-04/CrossSight",
      cat: "vision",
      tags: ["YOLO", "CCT OCR", "PPO + SUMO", "PostGIS"],
      summary: "Compact Convolutional Transformer Indian ANPR + PostGIS trajectory wall coupled with fuel-weighted PPO traffic signal control.",
      media: "assets/xtraflow.gif",
      links: [
        { label: "Live App ↗", url: "https://crosssight.vercel.app/" },
        { label: "CrossFlow ↗", url: "https://github.com/couder-04/CrossFlow" },
        { label: "CrossSight ↗", url: "https://github.com/couder-04/CrossSight" }
      ],
      specs: {
        subtitle: "City-scale Indian plate OCR + SUMO PPO adaptive intersection control",
        summary: "Pairs multi-camera vehicle/plate recognition (CrossSight) with idle-fuel-weighted reinforcement learning signal control (XtraFlow) in SUMO.",
        code: "# PlateOCR (Compact Conv Transformer): 72.7% exact | 92.7% char (1,684 Indian crops)\n# SUMO + PPO Signal Policy: -11.8% fuel burned vs. tuned fixed-time baseline",
        diagram: `CCTV Feeds --> YOLO Vehicle Det --> PlateOCR (Compact Conv Transformer: 92.7% char)
                     |                                           |
                     v                                           v
     SUMO + PPO / Fuel-Weighted Signal RL          PostGIS Graph + ClickHouse GIS Wall`,
        benchmarks: [
          { k: "Fuel Reduction", v: "-11.8% vs fixed-time" },
          { k: "Char Accuracy", v: "92.7% (1,684 crops)" },
          { k: "Exact Plate Match", v: "72.7% Indian RTO" },
          { k: "OCR Backbone", v: "Compact Conv Transf." },
          { k: "Simulator", v: "SUMO TraCI + PPO" },
          { k: "Spatial Engine", v: "PostGIS + ClickHouse" }
        ],
        bullets: [
          "Prioritizes high-burn buses and trucks over 2-wheelers while enforcing deterministic phase starvation guards.",
          "Live Next.js GIS operator wall reconstructs multi-camera vehicle paths and triggers hotlist alerts."
        ]
      }
    },
    {
      title: "RepoRelic",
      eyebrow: "AI Developer Tooling",
      award: "VS Code + Open VSX",
      kpi: "TS UI + Python AST",
      repo: "couder-04/RepoRelic",
      cat: "tools",
      tags: ["TypeScript", "Python AST", "VS Code Ext", "LLMs"],
      summary: "Published VS Code extension generating interactive dependency graphs, autonomous unit tests, and runtime failure diagnostics.",
      media: "assets/plate-reporelic.svg?v=12",
      links: [
        { label: "Open VSX ↗", url: "https://open-vsx.org/extension/YAP/reporelic" },
        { label: "Marketplace ↗", url: "https://marketplace.visualstudio.com/items?itemName=YAP.reporelic" },
        { label: "GitHub ↗", url: "https://github.com/couder-04/RepoRelic" }
      ],
      specs: {
        subtitle: "Static AST knowledge graphs & autonomous test synthesis inside VS Code",
        summary: "Co-built with Ayaan Mustafa (YAP.reporelic): bridges deterministic Python AST call-graph extraction with LLM test generation and traceback root-cause analysis.",
        code: "code --install-extension YAP.reporelic",
        diagram: `VS Code Webview (TypeScript) <--> Python Static AST & Call-Graph Engine
                                              |
           +----------------------------------+----------------------------------+
           v                                  v                                  v
  Dependency & Knowledge Graph     Autonomous Pytest Runner           Failure RCA & Risk Report`,
        benchmarks: [
          { k: "Extension ID", v: "YAP.reporelic" },
          { k: "Registries", v: "VS Code + Open VSX" },
          { k: "Engine", v: "TS + Python AST" },
          { k: "Capabilities", v: "Graphs · Tests · RCA" }
        ],
        bullets: [
          "Flags circular dependencies and high-blast-radius modules directly inside VS Code, Cursor, and VSCodium.",
          "Synthesizes unit tests, executes them in an isolated subprocess, and diagnoses failing stack traces."
        ]
      }
    },
    {
      title: "Circuit Vault",
      eyebrow: "Digital Logic Tooling",
      award: "Win · macOS · Linux",
      kpi: "XML AST + Claude Synth",
      repo: "couder-04/circuit-vault",
      cat: "tools",
      tags: ["Python", "GUI + CLI", "Logisim XML", "Claude AI"],
      summary: "Cross-platform GUI & CLI that versions and restores single subcircuits inside monolithic Logisim .circ files with Claude synthesis.",
      media: "assets/plate-circuit-vault.svg?v=12",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/circuit-vault" }
      ],
      specs: {
        subtitle: "Surgical per-circuit version control, GitHub sync & prompt-to-schematic synthesis",
        summary: "Parses Logisim Evolution .circ XML ASTs so engineers can lock, merge, or roll back a single subcircuit without touching sibling circuits in the same file.",
        code: "circuit-vault restore alu.circ --circuit 16bit_CLA --rev v4\ncircuit-vault synth \"4-bit synchronous up-counter\" --claude",
        diagram: `Desktop GUI / CLI <--> .circ XML Subcircuit AST Parser & Lock Guard
                                       |
      +--------------------------------+--------------------------------+
      v                                v                                v
Single-Circuit Restore         Subcircuit Merge + Git         Claude -> .circ Synth`,
        benchmarks: [
          { k: "Interface", v: "GUI + CLI" },
          { k: "Targets", v: "Logisim & Evolution" },
          { k: "Granularity", v: "Per-subcircuit AST" },
          { k: "Synthesis", v: "Prompt -> .circ XML" }
        ],
        bullets: [
          "Canonicalizes wire/component XML ordering for clean diffs and automated background GitHub sync."
        ]
      }
    }
  ],

  // 4 high-signal impact numbers (concise 1-line captions)
  metrics: [
    { num: "4th", sup: "/ 23 IITs", desc: "Inter IIT Tech Meet 15.0 — blind 50 Hz quadruped locomotion" },
    { num: "2nd", sup: "Prize", desc: "TechQuest '26 — 7-service A2A mesh ($4/day @ 3,000 users)" },
    { num: "-11.8%", sup: "fuel", desc: "SUMO + PPO adaptive signal control + 92.7% Indian PlateOCR" },
    { num: "AIR 146", sup: "/ 7.5K+", desc: "Integral Cup 2026 nationwide quantitative & algorithmic rank" }
  ],

  // concise 1-line experience & campus leadership cards
  experience: [
    {
      org: "Elevatics AI",
      role: "AI / Machine Learning Intern",
      period: "2026",
      badge: "INTERNSHIP",
      detail: "Built applied AI workflows, real-time inference pipelines, and production ML tooling."
    },
    {
      org: "GDGoC · IIT Patna",
      role: "Overall Organiser",
      period: "Sep 2026 – Present",
      badge: "LEAD",
      detail: "Leading campus developer cohorts, hackathons, and Google Cloud / GenAI workshops."
    },
    {
      org: "Team Phoenix · Robocon '26",
      role: "Core Member · Computer Vision",
      period: "May 2026 – Present",
      badge: "ROBOTICS",
      detail: "Real-time onboard object detection and perception pipelines for DD Robocon '26 robots."
    },
    {
      org: "NJACK · IIT Patna CS Club",
      role: "Machine Learning Sub-Coordinator",
      period: "Jun 2026 – Present",
      badge: "ML WING",
      detail: "Mentoring ML/DL cohorts, benchmark sprints, and open-source student builds."
    },
    {
      org: "Quantum Tech Club · IIT Patna",
      role: "Sub-Coordinator (Research)",
      period: "Jun 2026 – Present",
      badge: "RESEARCH",
      detail: "Coordinating reading groups and exploratory projects in quantum algorithms & QML."
    },
    {
      org: "GSSoC '26 & ACC · IIT Patna",
      role: "AI & Agents Contributor · Career Wing",
      period: "2026 – Present",
      badge: "OPEN SOURCE",
      detail: "Selected for GSSoC '26 (AI & Agents track) and sub-coordinating IITP career readiness."
    }
  ],

  // Clean 6-architecture comparator (no cluttered paragraph notes under bars)
  visionBench: {
    dataset: "25,000 Cat & Dog Images · Unified PyTorch Harness · Repo: couder-04/VisionBench",
    metrics: [
      { id: "acc", label: "Accuracy", unit: "%", max: 100, higherBetter: true },
      { id: "f1", label: "Macro F1", unit: "", max: 1.0, higherBetter: true },
      { id: "lat", label: "Latency", unit: "ms", max: 14, higherBetter: false },
      { id: "params", label: "Params", unit: "M", max: 90, higherBetter: false },
      { id: "flops", label: "Compute", unit: "GFLOPs", max: 18, higherBetter: false }
    ],
    models: [
      { name: "ViT-Base/Patch16", family: "Vision Transformer", acc: 98.7, f1: 0.987, lat: 12.4, params: 85.8, flops: 17.56 },
      { name: "EfficientNet-B0", family: "Compound CNN (Pareto)", acc: 97.9, f1: 0.979, lat: 3.1, params: 5.29, flops: 0.39 },
      { name: "ResNet-34", family: "Residual ConvNet", acc: 96.8, f1: 0.968, lat: 4.4, params: 21.8, flops: 3.67 },
      { name: "Custom 1M CNN", family: "From-Scratch ConvNet", acc: 91.4, f1: 0.913, lat: 1.2, params: 1.02, flops: 0.18 },
      { name: "SVM (PyTorch)", family: "Max-Margin Hinge", acc: 68.2, f1: 0.679, lat: 0.4, params: 0.15, flops: 0.02 },
      { name: "Logistic Reg", family: "Linear Floor", acc: 64.5, f1: 0.641, lat: 0.3, params: 0.15, flops: 0.01 }
    ]
  },

  // Compact lab & additional systems archive
  lab: [
    { title: "truthvis", repo: "couder-04/truthvis", cat: "ml", tags: ["VLMs", "Scene Graphs"], blurb: "Dual-verified synthetic scene-graph harness with blind controls to isolate VLM hallucinations." },
    { title: "AMU_EMU", repo: "couder-04/AMU_EMU", cat: "systems", tags: ["C++11", "Custom 32-Bit ISA"], blurb: "Zero-dependency two-pass assembler and cycle-tracing CPU emulator for a 21-op ISA." },
    { title: "NeuralAuth", repo: "couder-04/NeuralAuth", cat: "ml", tags: ["PyTorch", "Multi-Task XAI"], blurb: "4-head transaction risk & behavioral biometrics network with per-event XAI attribution." },
    { title: "VisionBench", repo: "couder-04/VisionBench", cat: "vision", tags: ["PyTorch", "25K Imgs"], blurb: "6-paradigm head-to-head benchmark from linear pixel baselines to ViT-Base/16." },
    { title: "NeuroSketch", repo: "couder-04/NeuroSketch", cat: "ml", tags: ["Pure NumPy", "97.6% MNIST"], blurb: "Hand-derived NumPy backpropagation pipeline with an interactive digit canvas." },
    { title: "ModelShrinker", repo: "couder-04/Hello-FOSS-26_ModelShrinker", cat: "ml", tags: ["Pruning", "Quantization"], blurb: "Structured pruning and quantization toolkit targeting strict edge FLOPs budgets." },
    { title: "nemo", repo: "couder-04/nemo", cat: "agents", tags: ["Episodic Memory", "LLMs"], blurb: "Long-horizon episodic memory retrieval layer for autonomous LLM agents." },
    { title: "Mono3DBench", repo: "couder-04/Mono3DBench", cat: "vision", tags: ["3D Cuboids", "Eval"], blurb: "Monocular 3D vehicle detection vs. geometric cuboid estimation harness." },
    { title: "mario-game", repo: "couder-04/mario-game", cat: "ml", tags: ["Neuroevolution", "JS"], blurb: "Agents learn Super Mario levels across generations via natural selection." }
  ],

  stack: {
    "Robotics & Systems": [
      { name: "C++17", used: "Zero-dependency tensor runtime & grad-checked backprop in <b>CortexCPP v1</b> and 32-bit assembler/emulator in <b>AMU_EMU</b>.", projects: ["CortexCPP", "AMU_EMU"] },
      { name: "PPO & Sim-to-Real RL", used: "4-expert blind 50 Hz quadruped gallop in <b>DHAV-Hy</b> and fuel-weighted signal policies in <b>CrossFlow &amp; CrossSight</b>.", projects: ["DHAV-Hy", "CrossFlow & CrossSight"] },
      { name: "MuJoCo & Isaac Sim", used: "Multi-stage domain-randomized training and cross-simulator transfer (0 falls) in <b>DHAV-Hy</b>.", projects: ["DHAV-Hy"] },
      { name: "SUMO & Pi 4 HIL", used: "7.1 ms Raspberry Pi 4 hardware-in-the-loop benchmarking and microscopic urban traffic control.", projects: ["DHAV-Hy", "CrossFlow & CrossSight"] }
    ],
    "ML, Vision & Agents": [
      { name: "PyTorch & TorchScript", used: "50 Hz policy compilation in <b>DHAV-Hy</b>, 25K-image trials in <b>VisionBench</b>, and multi-task XAI in <b>NeuralAuth</b>.", projects: ["DHAV-Hy", "VisionBench", "NeuralAuth"] },
      { name: "YOLO, CCT & ViT", used: "92.7%-char Indian PlateOCR in <b>CrossFlow &amp; CrossSight</b>, Robocon '26 onboard CV, and <b>VisionBench</b>.", projects: ["CrossFlow & CrossSight", "VisionBench"] },
      { name: "A2A & LLM Agents", used: "7-service role-scoped campus mesh with 60–80% cache savings in <b>UNIHELP</b> and episodic memory in <b>nemo</b>.", projects: ["UNIHELP", "nemo"] },
      { name: "VLM Evaluation", used: "Dual-verified programmatic scene graphs and blind prior controls in <b>truthvis</b>.", projects: ["truthvis"] }
    ],
    "Languages & Tooling": [
      { name: "Python", used: "Core RL, vision, AST static analysis, and backend tooling across 30+ repositories.", projects: ["DHAV-Hy", "UNIHELP", "RepoRelic", "Circuit Vault"] },
      { name: "TypeScript & VS Code API", used: "Published <b>RepoRelic</b> extension webviews and live Next.js GIS control wall in <b>CrossSight</b>.", projects: ["RepoRelic", "CrossFlow & CrossSight"] },
      { name: "PostGIS & ClickHouse", used: "Multi-camera spatial trajectory stitching, hotlist geofences, and RBAC ledgers.", projects: ["CrossFlow & CrossSight", "UNIHELP"] },
      { name: "FastAPI, Docker & Git", used: "Containerized inference services and surgical XML AST version control in <b>Circuit Vault</b>.", projects: ["Circuit Vault", "CrossFlow & CrossSight"] }
    ]
  }
};
