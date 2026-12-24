/* ============================================================
   data.js: single source of truth for couder-04.github.io
   Powers Hero, Plate Showreel, About, Experience & Leadership,
   Selected Work + Specs Drawer, Interactive VisionBench Arena,
   Lab, Connected Stack, Command Palette, and Agent Markdown Mode.
   ============================================================ */

window.SITE = {
  profile: {
    name: "Parth Tomar",
    pronouns: "He/Him",
    first: "PARTH",
    last: "TOMAR",
    initials: "PT",
    yearTag: "©26",
    handle: "couder-04",
    headline: "CSE '29 @ IIT Patna · Prev Intern @ Elevatics AI · Overall Organiser @ GDGoC IITP · ML Sub-Coord @ NJACK",
    role: "trains neural nets & robot policies, ships AI developer tools, builds systems from scratch",
    builds: [
      "blind 50 Hz quadruped locomotion",
      "zero-dependency C++17 ML engines",
      "multi-agent A2A campus platforms",
      "PPO adaptive traffic & PlateOCR vision",
      "AI-powered VS Code codebase explorers",
      "dual-verified VLM hallucination harnesses"
    ],
    location: "Delhi, India",
    workModes: "On-site · Hybrid · Remote",
    school: "CSE '29 @ IIT Patna",
    schoolFull: "Indian Institute of Technology Patna",
    degree: "B.Tech Computer Science & Engineering · Batch of 2029",
    statusText: "OPEN TO WORK · ON-SITE / HYBRID / REMOTE (DELHI, IN)",
    heroBadge: "Inter IIT 15.0 (4th/23 IITs) · TechQuest '26 (2nd Prize) · Integral Cup AIR 146",
    email: "parth04pt@gmail.com",
    followers: "3,138",
    connections: "500+",
    impressions: "25.1K+",
    bio: [
      "sophomore b.tech cse undergrad at <strong>iit patna ('29)</strong> &amp; former intern at <strong>elevatics ai</strong>. i work across real-time ai systems, sim-to-real reinforcement learning, computer vision, agentic platforms and low-level c++ engineering — while actively practising competitive programming.",
      "recent highlights: <strong>DHAV-Hy</strong> (blind 50 Hz quadruped locomotion — <strong>4th of 23 IITs</strong>), <strong>UNIHELP</strong> (<strong>2nd Prize, TechQuest '26</strong> · A2A agent mesh at $4/day for 3K users), <strong>CortexCPP v1</strong> (stdlib-only C++17 ML/DL library), <strong>CrossFlow</strong> (PPO traffic control w/ <strong>11.8% fuel savings</strong> &amp; 92.7% CCT PlateOCR), and <strong>RepoRelic</strong> (published on VS Code Marketplace &amp; Open VSX)."
    ],
    aboutStatement:
      "At <span class='hl'>IIT Patna</span> I engineer <span class='hl'>real-time AI &amp; robotic policies</span>, <span class='hl2'>zero-dependency C++17 ML frameworks</span>, and <span class='hl'>autonomous developer &amp; multi-agent tools</span> — pairing under-the-hood systems rigor with community leadership across <span class='hl2'>GDGoC</span>, <span class='hl2'>NJACK</span>, <span class='hl2'>Team Phoenix (Robocon '26)</span>, and <span class='hl2'>QTC</span>.",
    links: {
      github: "https://github.com/couder-04",
      linkedin: "https://www.linkedin.com/in/parth-tomar-iitp",
      codeforces: "https://codeforces.com/profile/couder",
      openvsx: "https://open-vsx.org/extension/YAP/reporelic",
      resume: "https://drive.google.com/file/d/1YVgRysO-1A9xkLi3WpDnNoOQrYjPOfuO/view?usp=sharing"
    }
  },

  // Jayinaksha "Plate"-inspired media-forward showreel bento grid
  showreel: [
    {
      plate: "PANEL // 01 · PHYSICAL AI",
      title: "DHAV-Hy · Blind 50 Hz Quadruped Gallop",
      badge: "4TH / 23 IITs",
      kpi: "8.2 m/s peak · 7.1 ms Pi 4",
      summary: "Proprioception-only 16-joint wheeled-quadruped policy blending 4 PPO experts + 30 ms CBF supervisor inside one TorchScript module.",
      media: "assets/dhav-hy.gif",
      wide: true,
      specIdx: 0
    },
    {
      plate: "PANEL // 02 · VISION + PPO TRAFFIC",
      title: "CrossFlow · PlateOCR CCT & SUMO Signal RL",
      badge: "-11.8% FUEL",
      kpi: "92.7% char · 72.7% plate exact",
      summary: "Compact Convolutional Transformer ANPR on 1,684 Indian plates paired with PPO & fuel-weighted SUMO signal control.",
      media: "assets/xtraflow.gif",
      wide: true,
      specIdx: 2
    },
    {
      plate: "PANEL // 03 · AGENTIC A2A SYSTEMS",
      title: "UNIHELP · 7-Service Campus Agent Mesh",
      badge: "2ND PRIZE · TECHQUEST '26",
      kpi: "$4/day @ 3,000 users · -60–80% cost",
      summary: "Unified Agent-to-Agent hierarchy (Student–Faculty–Admin) handling ~45,000 req/day with semantic prompt/data caching.",
      media: "assets/plate-unihelp.svg?v=10",
      wide: false,
      specIdx: 3
    },
    {
      plate: "PANEL // 04 · AI DEV TOOLS",
      title: "RepoRelic · VS Code Knowledge Graph",
      badge: "VS CODE + OPEN VSX",
      kpi: "TS Extension + Python AST Engine",
      summary: "Static code analyzer, interactive dependency/knowledge graphs, autonomous test synthesis & failure diagnostics.",
      media: "assets/plate-reporelic.svg?v=10",
      wide: false,
      specIdx: 4
    },
    {
      plate: "PANEL // 05 · C++17 ML SYSTEMS",
      title: "CortexCPP v1 · From NumPy to Pointers",
      badge: "V1 RELEASED",
      kpi: "0 Deps · 6 Optimizers · 13 Metrics",
      summary: "Six months of pure C++17 engineering: strided tensors, MLP/CNN design, LinReg/LogReg & numerical-gradient verified backprop.",
      media: "https://raw.githubusercontent.com/couder-04/CortexCPP/main/assets/logo/cortexcpp-social-preview.png",
      wide: false,
      specIdx: 1
    },
    {
      plate: "PANEL // 06 · URBAN GIS WALL",
      title: "CrossSight · Multi-Camera ANPR Control Room",
      badge: "LIVE VERCEL APP",
      kpi: "PostGIS Trajectories + ClickHouse",
      summary: "City-wide vehicle trajectory reconstruction across CCTV graphs with live geofence hotlist alerts.",
      media: "assets/crosssight.jpg",
      wide: false,
      specIdx: 2
    }
  ],

  // 6-cell measured impact metrics in About
  metrics: [
    {
      num: "4th",
      sup: "/ 23 IITs",
      desc: "Inter IIT Tech Meet 15.0 — blind 50 Hz wheeled-quadruped high-speed locomotion (DHAV-Hy)"
    },
    {
      num: "2nd",
      sup: "Prize",
      desc: "TechQuest 2026 with UNIHELP — 60–80% LLM cost reduction ($4/day @ 3,000 users & 45K req/day)"
    },
    {
      num: "11.8",
      sup: "% less fuel",
      desc: "CrossFlow PPO + SUMO adaptive signal benchmark vs. tuned fixed-time control, plus 92.7% PlateOCR char acc"
    },
    {
      num: "146",
      sup: "AIR / 7.5K+",
      desc: "All India Rank 146 in Integral Cup 2026 among 7,500+ competing students nationwide"
    },
    {
      num: "0",
      sup: "deps",
      desc: "external libraries in CortexCPP v1 (C++17 ML/DL engine) & AMU_EMU (32-bit custom ISA toolchain)"
    },
    {
      num: "3.1K",
      sup: "+ followers",
      desc: "3,138 LinkedIn followers, 500+ connections & 25,100+ impressions across deep-dive engineering posts"
    }
  ],

  // recognition & competition honors
  honors: [
    {
      tag: "INTER IIT 15.0",
      title: "4th of 23 IITs · DHAV-Hy High-Speed Locomotion",
      detail: "Single blind 50 Hz TorchScript checkpoint (4 PPO experts + CBF supervisor) reaching 8.2 m/s peak gallop & 7.1 ms Pi 4 compute.",
      target: "#work-01"
    },
    {
      tag: "TECHQUEST 2026",
      title: "2nd Prize Winner · UNIHELP Campus Agent Mesh",
      detail: "Agent-first A2A platform across 7 campus services with Student–Faculty–Admin RBAC, cutting latency & token spend by 60–80%.",
      target: "#work-04"
    },
    {
      tag: "INTEGRAL CUP 2026",
      title: "All India Rank 146 · Among 7,500+ Students",
      detail: "Placed in the top ~2% nationwide in quantitative problem-solving & competitive mathematical/algorithmic rigor.",
      target: "#experience"
    },
    {
      tag: "GSSOC 2026",
      title: "Selected Contributor / Mentee · AI & Agents Track",
      detail: "Selected for GirlScript Summer of Code 2026 focusing on open-source agentic AI architectures and multimodal tooling.",
      target: "#experience"
    },
    {
      tag: "CORTEXCPP V1",
      title: "Released v1 After ~6 Months of C++17 Systems Work",
      detail: "Zero-dependency ML/DL engine with CNN/MLP design, 6 optimizers, 13 distance kernels & numerical-gradient verified backprop.",
      target: "#work-02"
    },
    {
      tag: "MARKETPLACE SHIP",
      title: "RepoRelic Published on VS Code & Open VSX",
      detail: "Co-built YAP.reporelic with Ayaan Mustafa: hybrid TypeScript + Python AST static analyzer, knowledge graph & auto-test runner.",
      target: "#work-05"
    }
  ],

  // work experience & positions of responsibility (from LinkedIn)
  experience: [
    {
      org: "Elevatics AI",
      role: "AI / Machine Learning Intern",
      period: "Internship · 2026",
      cat: "industry",
      badge: "INDUSTRY INTERN",
      detail: "Worked on applied AI workflows, real-time model pipelines, and production-oriented machine learning engineering.",
      tags: ["Applied AI", "Python", "ML Pipelines", "Real-Time Systems"]
    },
    {
      org: "Google Developer Group on Campus (GDGoC), IIT Patna",
      role: "Overall Organiser",
      period: "Sep 2026 – Present",
      cat: "leadership",
      badge: "OVERALL LEAD",
      detail: "Leading campus-wide developer engineering culture, flagship hackathons, Google Cloud Learn with Communities skill cohorts, and technical workshops.",
      tags: ["Community Leadership", "Google Cloud", "Hackathons", "GenAI"]
    },
    {
      org: "NJACK, IIT Patna (Official Computer Science Club)",
      role: "Machine Learning Sub-Coordinator",
      period: "Jun 2026 – Present",
      cat: "research",
      badge: "ML SUB-COORD",
      detail: "Driving ML, Deep Learning & Generative AI mentorship, technical workshops, benchmark sprints, and open-source project cohorts.",
      tags: ["Machine Learning", "Deep Learning", "Open Source", "Mentorship"]
    },
    {
      org: "Team Phoenix, IIT Patna (DD Robocon)",
      role: "Core Robotics Member · Computer Vision",
      period: "May 2026 – Present",
      cat: "industry",
      badge: "ROBOCON '26",
      detail: "Engineered real-time onboard computer vision & object perception pipelines for IIT Patna's autonomous & teleoperated Robocon '26 robots.",
      tags: ["Robocon '26", "Computer Vision", "YOLO / OpenCV", "Embodied AI"]
    },
    {
      org: "Quantum Technology Club, IIT Patna",
      role: "Sub-Coordinator (Research)",
      period: "Jun 2026 – Present",
      cat: "research",
      badge: "RESEARCH",
      detail: "Coordinating student research groups, paper discussions, and exploratory projects across quantum algorithms and quantum machine learning.",
      tags: ["Quantum Computing", "Research Wing", "QML"]
    },
    {
      org: "Academic and Career Council (ACC), IIT Patna",
      role: "Sub-Coordinator (Career Development Wing)",
      period: "May 2026 – Present",
      cat: "leadership",
      badge: "CAREER WING",
      detail: "Organizing technical career readiness programs, peer preparation initiatives, and student-industry connects at IIT Patna.",
      tags: ["Career Development", "Campus Ops", "Mentorship"]
    }
  ],

  // Technical writing & LinkedIn engineering post traction
  communityPulse: {
    stats: [
      { k: "Followers", v: "3,138" },
      { k: "Connections", v: "500+" },
      { k: "7d Profile Views", v: "418" },
      { k: "7d Search Hits", v: "61" }
    ],
    posts: [
      { title: "6-Arch ML & ViT Benchmark (25K imgs)", views: 6115, target: "#work-07" },
      { title: "Integral Cup 2026 · AIR 146 / 7,500+", views: 4440, target: "#experience" },
      { title: "Circuit Vault · Logisim GUI & Claude Gen", views: 3180, target: "#work-06" },
      { title: "UNIHELP · 2nd Prize TechQuest '26 A2A", views: 3100, target: "#work-04" },
      { title: "GDGoC IIT Patna · Overall Organiser", views: 2685, target: "#experience" },
      { title: "RepoRelic · VS Code & Open VSX Launch", views: 2657, target: "#work-05" },
      { title: "CortexCPP v1 · Neural Nets in C++17", views: 1509, target: "#work-02" },
      { title: "CrossFlow · PlateOCR CCT & SUMO PPO", views: 1429, target: "#work-03" }
    ]
  },

  // Interactive 6-Architecture VisionBench dataset (25,000 Cat & Dog Images)
  visionBench: {
    dataset: "25,000 Cat & Dog Images · PyTorch Unified Eval Harness · 9 Axes Measured",
    metrics: [
      { id: "acc", label: "Test Accuracy", unit: "%", max: 100, higherBetter: true },
      { id: "f1", label: "Macro F1 Score", unit: "", max: 1.0, higherBetter: true },
      { id: "lat", label: "Inference Latency", unit: "ms/img", max: 14, higherBetter: false },
      { id: "params", label: "Parameters", unit: "M", max: 90, higherBetter: false },
      { id: "flops", label: "Forward Compute", unit: "GFLOPs", max: 18, higherBetter: false }
    ],
    models: [
      {
        name: "ViT-Base/Patch16-224",
        family: "Vision Transformer",
        acc: 98.7,
        f1: 0.987,
        lat: 12.4,
        params: 85.8,
        flops: 17.56,
        note: "Highest accuracy & F1 via global self-attention patches, at 16x EfficientNet compute."
      },
      {
        name: "EfficientNet-B0",
        family: "Compound-Scaled CNN",
        acc: 97.9,
        f1: 0.979,
        lat: 3.1,
        params: 5.29,
        flops: 0.39,
        note: "Pareto-optimal sweet spot: within 0.8% of ViT-Base using 94% fewer parameters & 45x fewer FLOPs."
      },
      {
        name: "ResNet-34",
        family: "Residual ConvNet",
        acc: 96.8,
        f1: 0.968,
        lat: 4.4,
        params: 21.8,
        flops: 3.67,
        note: "Fast residual convergence and rock-solid precision/recall balance across illumination shifts."
      },
      {
        name: "Custom 1M-Param CNN",
        family: "From-Scratch ConvNet",
        acc: 91.4,
        f1: 0.913,
        lat: 1.2,
        params: 1.02,
        flops: 0.18,
        note: "Hand-designed 1M-parameter baseline beating classical pixel classifiers by +23% at 1.2 ms."
      },
      {
        name: "SVM (PyTorch Hinge)",
        family: "Classical ML in PyTorch",
        acc: 68.2,
        f1: 0.679,
        lat: 0.4,
        params: 0.15,
        flops: 0.02,
        note: "GPU-accelerated max-margin baseline exposing lack of spatial translation invariance."
      },
      {
        name: "Logistic Reg (PyTorch)",
        family: "Classical Linear Baseline",
        acc: 64.5,
        f1: 0.641,
        lat: 0.3,
        params: 0.15,
        flops: 0.01,
        note: "Sub-millisecond linear floor establishing confusion-matrix & calibration baselines."
      }
    ]
  },

  // short "▸" lines in About
  highlights: [
    "Placed <b>4th of 23 IITs</b> at Inter IIT Tech Meet 15.0 with <b>DHAV-Hy</b> (blind 50 Hz quadruped locomotion) &amp; <b>AIR 146</b> in Integral Cup 2026 (7,500+ students)",
    "Won <b>2nd Prize at TechQuest 2026</b> with <b>UNIHELP</b> — A2A multi-agent campus platform ($4/day @ 3,000 users, 60–80% cache savings)",
    "Released <b>CortexCPP v1</b> after 6 months: zero-dependency C++17 ML/DL engine with 6 optimizers, 13 distance metrics &amp; numerical-grad verified backprop",
    "Built <b>CrossFlow (CrossSight + XtraFlow)</b>: 92.7% char-accurate CCT PlateOCR on 1,684 Indian plates + PPO SUMO signal control saving <b>11.8% fuel</b>",
    "Published <b>RepoRelic</b> (<code>YAP.reporelic</code>) on <b>VS Code Marketplace &amp; Open VSX</b>; worked on <b>Robocon '26</b> CV pipelines at <b>Team Phoenix</b>",
    "<b>Overall Organiser</b> @ GDGoC IITP · <b>ML Sub-Coordinator</b> @ NJACK · Prev Intern @ <b>Elevatics AI</b> · Selected for <b>GSSoC '26 (AI &amp; Agents)</b>"
  ],

  // bold alternating marquee items
  marquee: [
    "SIM-TO-REAL RL",
    "C++17 ML RUNTIMES",
    "AGENTIC A2A MESH",
    "COMPUTER VISION",
    "ROBOCON '26 CV",
    "VS CODE AI TOOLS",
    "PPO TRAFFIC CTRL",
    "VLM HALLUCINATION"
  ],

  // 10 flagship showcases (every card has visual Plate media + interactive Specs & Arch modal)
  featured: [
    {
      title: "DHAV-Hy",
      subtitle: "Blind 50 Hz high-speed locomotion for a 16-joint wheeled quadruped · 4th of 23 IITs",
      eyebrow: "Inter IIT Tech Meet 15.0 · Robotics & RL",
      award: "4th / 23 IITs",
      repo: "couder-04/DHAV-Hy",
      year: "2026",
      status: "active",
      cat: "robotics",
      tags: ["PPO", "MuJoCo", "Isaac Sim", "TorchScript", "50 Hz", "Pi 4 HIL", "CBF"],
      blurb: "Proprioception-only locomotion controller for the 22.9 kg, 16-joint DHAV-Hy wheeled quadruped — no camera, no heightmap. Compiles four PPO regime experts (ROLL, CLIMB, MID, HIGH) and a deterministic cross-fading supervisor with a 30 ms wheel self-collision barrier into one self-contained TorchScript module running at 7.1 ms median on a Raspberry Pi 4.",
      code: `python runners/run_policy.py --policy final.pt --ticks 500 --cmd_vx 7.5\n# 360-dim obs (6x60) -> 4-expert supervisor + CBF -> 12 leg pos + 4 wheel vel @ 50 Hz`,
      media: "assets/dhav-hy.gif",
      mediaCaption: "Single blind policy across slalom, hills, mud, stairs & 8.2 m/s (30 km/h) sprint gallop",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/DHAV-Hy" },
        { label: "Technical Report ↗", url: "https://github.com/couder-04/DHAV-Hy/blob/main/docs/reports/5709-technical-report.pdf" }
      ],
      specs: {
        summary: "Wheels alone saturate at ~3.0 m/s (33–35 rad/s). To sprint faster without vision, final.pt stacks 6 frames of 60-dim proprioception (IMU, joint states, last action, velocity command) and dynamically blends rolling, stair-climbing, payload-galloping, and high-speed sprint experts inside a single 50 Hz checkpoint.",
        diagram: `IMU + 16-Joint State + Vel Cmd  -->  6 x 60 Frame Stack (360 inputs)
                                            |
        +------------------------------ final.pt ------------------------------+
        |  [ROLL 0-2.4m/s]   [CLIMB steps/slopes]   [MID payload]   [HIGH >5.5]|
        |         \\                 |                  |               /       |
        |     Deterministic Supervisor: dwell hysteresis + cross-fade + yaw    |
        |     30 ms Forward Wheel-to-Wheel Control Barrier Function (CBF)      |
        +-----------------------------------+----------------------------------+
                                            v
                  12 Leg PD Targets + 4 Wheel Speeds @ 50 Hz (7.1 ms on Pi 4)`,
        benchmarks: [
          { k: "Inter IIT 15.0", v: "4th / 23 IITs" },
          { k: "100m Dash (18 runs)", v: "16.2–21.2 s · 0 falls" },
          { k: "Peak Gallop Speed", v: "8.2 m/s (30 km/h)" },
          { k: "7–12 kg Payload", v: "0 falls / 40 runs" },
          { k: "Pi 4 HIL Compute", v: "7.1 ms median" },
          { k: "Isaac Sim 100m", v: "18.6–20.2 s · 0 falls" }
        ],
        bullets: [
          "Multi-stage curriculum PPO warm-starting across friction, 0–10 kg CoM-shifted payloads, actuator torque-speed curves, latency & 250 N pushes.",
          "Zero mode-switching burden on operator: gyro bias calibration, heading hold, hysteresis cross-fade, and payload lock all compile into TorchScript.",
          "Hardware-in-the-loop (HIL) rig separates REAL onboard Pi 4 compute (7.1 ms median, 0 dropped ticks) from CAN/actuator plant latency."
        ]
      }
    },
    {
      title: "CortexCPP",
      subtitle: "From NumPy to Pointers: zero-dependency C++17 ML & deep learning library (v1 released)",
      eyebrow: "Stdlib-only C++17 · ML Systems",
      award: "v1 Released",
      repo: "couder-04/CortexCPP",
      year: "2026",
      status: "active",
      cat: "systems",
      tags: ["C++17", "Zero Deps", "CNN & MLP", "6 Optimizers", "13 Distance Metrics", "Numerical Grad Check"],
      blurb: "Custom machine learning and neural network framework built completely from scratch in modern C++17 with zero external dependencies after six months of systems work. Ships CNN & MLP architecture design, Linear & Logistic Regression, 13 distance metrics, 6 optimizers (SGD, Momentum, Nesterov, Adagrad, RMSProp, Adam), multiple activations/losses, and backpropagation rigorously verified against numerical finite-difference gradients.",
      code: `NeuralNet net({2, 8, 1}, {Activations::Kind::Tanh, Activations::Kind::Sigmoid});\nOptim::Adam opt(0.03); // SGD | Momentum | Nesterov | Adagrad | RMSProp | Adam\nauto losses = net.train(X, Y, Losses::Kind::BinaryCrossEntropy, opt, 1000);`,
      media: "https://raw.githubusercontent.com/couder-04/CortexCPP/main/assets/logo/cortexcpp-social-preview.png",
      mediaCaption: "v1 shipped in pure C++17 stdlib · Next on roadmap: Conv2D/Pool kernels, BatchNorm & Autograd",
      links: [
        { label: "GitHub (v1) ↗", url: "https://github.com/couder-04/CortexCPP" }
      ],
      specs: {
        summary: "Engineered without BLAS, Eigen, or Python bindings to master strided contiguous memory layouts, cache-friendly tensor ops, and exact analytical gradients in pure C++17.",
        diagram: `Contiguous Strided Tensor<float>  -->  CNN / MLP Shape Validator + LinReg / LogReg
                                                |
   13 Distance Kernels + Activations  -->  Static FLOPs & Parameter Memory Profiler
                                                |
   Analytical Backprop (Grad-Checked) -->  SGD | Momentum | NAG | Adagrad | RMSProp | Adam`,
        benchmarks: [
          { k: "Release Milestone", v: "v1 (6 mos build)" },
          { k: "External Deps", v: "0 (C++17 stdlib)" },
          { k: "Optimizers", v: "6 built-in" },
          { k: "Distance Metrics", v: "13 kernels" },
          { k: "Grad Verification", v: "Numerical finite-diff" },
          { k: "v2 Roadmap", v: "Conv · BN · Autograd" }
        ],
        bullets: [
          "Covers both classical ML (Linear & Logistic Regression, 13 distance metrics) and deep architectures (MLP & CNN shape/FLOPs design).",
          "Every analytical backward pass is unit-tested against centered numerical finite-difference gradients (ε = 1e-5) to guarantee zero silent gradient bugs.",
          "Next milestone under active development: full Conv2D/Pooling execution kernels, Batch Normalization, and dynamic tape-based Autograd."
        ]
      }
    },
    {
      title: "CrossFlow (CrossSight + XtraFlow)",
      subtitle: "Smart traffic PPO control (-11.8% fuel) & CCT PlateOCR Indian ANPR (92.7% char accuracy)",
      eyebrow: "Computer Vision + SUMO + PPO RL",
      award: "-11.8% Fuel",
      repo: "couder-04/CrossFlow",
      extra: "couder-04/CrossSight",
      year: "2026",
      status: "active",
      cat: "vision",
      tags: ["YOLO", "PlateOCR (CCT)", "PPO RL", "SUMO", "PostGIS", "ClickHouse"],
      blurb: "End-to-end smart urban mobility stack uniting two coupled engines: CrossSight (vehicle detection, multi-class classification, Indian ANPR via a Compact Convolutional Transformer PlateOCR hitting 72.7% exact-match and 92.7% character accuracy across 1,684 Indian plate crops, plus PostGIS/ClickHouse trajectory GIS) and XtraFlow (SUMO simulation + PPO & fuel-weighted traffic signal control achieving 11.8% lower fuel burn than tuned fixed-time control).",
      code: `# PlateOCR (Compact Conv Transformer): 72.7% exact | 92.7% char on 1,684 Indian crops\n# SUMO + PPO Signal Policy: -11.8% total fuel burned vs. tuned fixed-time baseline`,
      media: "assets/xtraflow.gif",
      mediaCaption: "Locked-seed SUMO benchmark: fixed-time control (left) vs. CrossFlow adaptive fuel control (right)",
      links: [
        { label: "Live GIS Wall ↗", url: "https://crosssight.vercel.app/" },
        { label: "CrossFlow ↗", url: "https://github.com/couder-04/CrossFlow" },
        { label: "CrossSight ↗", url: "https://github.com/couder-04/CrossSight" },
        { label: "XtraFlow ↗", url: "https://github.com/couder-04/XtraFlow" }
      ],
      specs: {
        summary: "Combines multi-camera Indian license plate intelligence (CrossSight) with reinforcement-learned & idle-fuel-weighted intersection signal control (XtraFlow) in SUMO.",
        diagram: `CCTV Feeds --> YOLO Vehicle/Class Det --> PlateOCR (Compact Conv Transformer: 92.7% char)
                     |                                              |
                     v                                              v
     SUMO + PPO / Fuel-Weighted Signal RL             PostGIS Graph + ClickHouseGIS Wall
     (-11.8% fuel vs tuned fixed-time)                (Multi-camera trajectory stitching)`,
        benchmarks: [
          { k: "End-to-End Fuel", v: "-11.8% vs fixed-time" },
          { k: "PlateOCR Char Acc", v: "92.7% (1,684 crops)" },
          { k: "Plate Exact Match", v: "72.7% Indian plates" },
          { k: "OCR Architecture", v: "Compact Conv Transf." },
          { k: "RL / Simulator", v: "PPO + SUMO TraCI" },
          { k: "GIS Analytics", v: "PostGIS + ClickHouse" }
        ],
        bullets: [
          "PlateOCR trains a Compact Convolutional Transformer (CCT) tailored to noisy, non-standardized Indian RTO license plate crops.",
          "PPO & fuel-weighted pressure controllers prioritize high-burn diesel buses/trucks over 2-wheelers while enforcing deterministic starvation guards.",
          "CrossSight live Next.js control room reconstructs cross-junction paths and fires real-time hotlist geofence alerts."
        ]
      }
    },
    {
      title: "UNIHELP",
      subtitle: "Agent-first A2A campus operations platform across 7 services · 2nd Prize, TechQuest 2026",
      eyebrow: "TechQuest 2026 Winner · Agentic AI",
      award: "2nd Prize · TechQuest '26",
      repo: "couder-04/UNIHELP",
      year: "2026",
      status: "active",
      cat: "agents",
      tags: ["Agentic AI", "A2A Protocol", "RBAC", "Prompt Caching", "SQL", "Python"],
      blurb: "Agent-first campus operations platform built around a unified Agent-to-Agent (A2A) interface orchestrating seven core services — Bus, Mess, Attendance, Timetable, Complaints, Notices, and Room Booking. Enforces a Student–Faculty–Admin agent hierarchy with role-based permissions, plugs directly into external coding agents, and cuts latency & LLM costs by 60–80% via layered prompt/data caching ($4/day for 3,000 users & ~45,000 requests/day).",
      code: `# Unified A2A Router -> Student | Faculty | Admin RBAC -> 7 Campus Micro-Agents\n# Semantic + Data Cache: -60..80% latency & token cost -> ~$4/day @ 45,000 req/day`,
      media: "assets/plate-unihelp.svg?v=10",
      mediaCaption: "Unified A2A hierarchy across 7 campus services · $4/day estimated ops at 3,000 users",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/UNIHELP" }
      ],
      specs: {
        summary: "Replaces fragmented campus portals with a config-driven A2A multi-agent mesh that human interfaces and external coding/CLI agents query under strict cryptographic role boundaries.",
        diagram: `User / External Coding Agent --> Unified A2A Gateway + RBAC (Student | Faculty | Admin)
                                                |
                                  Prompt + Hot-State Cache (-60–80% cost)
                                                |
         +----------+---------+------------+----+-------+------------+------------+
         v          v         v            v            v            v            v
       [Bus]     [Mess]  [Attendance] [Timetable] [Complaints]   [Notices]  [Room Book]`,
        benchmarks: [
          { k: "TechQuest 2026", v: "2nd Prize Winner" },
          { k: "Campus Services", v: "7 unified A2A agents" },
          { k: "Cost & Latency Cut", v: "60–80% via caching" },
          { k: "Daily Ops Cost", v: "~$4/day @ 3,000 users" },
          { k: "Throughput Budget", v: "~45,000 req / day" },
          { k: "Interoperability", v: "Ext coding agents" }
        ],
        bullets: [
          "Three-tier Student–Faculty–Admin agent hierarchy guarantees least-privilege execution (e.g., room approvals & attendance mutations locked to authorized roles).",
          "Exposes standardized A2A schemas so external coding agents and terminal assistants can invoke campus workflows natively.",
          "Prefix prompt caching + deterministic SQL hot-data caching slash redundant LLM calls on high-frequency bus, mess, and timetable queries."
        ]
      }
    },
    {
      title: "RepoRelic",
      subtitle: "AI-powered VS Code codebase explorer, knowledge graph & autonomous test synthesizer",
      eyebrow: "VS Code Marketplace & Open VSX · DevTools",
      award: "Published Extension",
      repo: "couder-04/RepoRelic",
      year: "2026",
      status: "active",
      cat: "tools",
      tags: ["TypeScript", "Python AST", "VS Code Ext", "Knowledge Graphs", "Auto-Testing", "LLMs"],
      blurb: "AI-powered VS Code extension (YAP.reporelic) co-developed with Ayaan Mustafa, pairing a TypeScript extension frontend with a Python static-intelligence engine. Builds interactive dependency and knowledge graphs, autonomously generates and executes unit tests, diagnoses runtime failures, and produces AI architectural risk insights — live on VS Code Marketplace and Open VSX.",
      code: `code --install-extension YAP.reporelic\n# AST Static Scan -> Dependency & Knowledge Graph -> Auto Pytest Synth + Failure RCA`,
      media: "assets/plate-reporelic.svg?v=10",
      mediaCaption: "Published on VS Code Marketplace & Open VSX (Cursor, Windsurf, VSCodium compatible)",
      links: [
        { label: "Open VSX ↗", url: "https://open-vsx.org/extension/YAP/reporelic" },
        { label: "VS Code Marketplace ↗", url: "https://marketplace.visualstudio.com/items?itemName=YAP.reporelic" },
        { label: "GitHub ↗", url: "https://github.com/couder-04/RepoRelic" }
      ],
      specs: {
        summary: "Bridges deterministic Python AST static analysis with LLM reasoning inside VS Code so engineers can visualize coupled modules, auto-generate tests, and debug failures in one panel.",
        diagram: `VS Code Webview (TypeScript) <--> Python Intelligence Engine (Static AST + Call Graph)
                                              |
           +----------------------------------+----------------------------------+
           v                                  v                                  v
  Dependency & Knowledge Graph     Autonomous Test Gen & Runner      Failure RCA & Risk Report`,
        benchmarks: [
          { k: "Extension ID", v: "YAP.reporelic" },
          { k: "Registries", v: "VS Code + Open VSX" },
          { k: "Architecture", v: "TypeScript + Python" },
          { k: "Graphs", v: "Dependency + Knowledge" },
          { k: "Testing Loop", v: "Auto-gen + Failure RCA" },
          { k: "Collaborator", v: "w/ Ayaan Mustafa" }
        ],
        bullets: [
          "Extracts module- and symbol-level dependency & knowledge graphs to spotlight circular imports and high-blast-radius files.",
          "Autonomously drafts unit tests, runs them in an isolated subprocess, and feeds tracebacks into a failure diagnostics loop.",
          "Emits structured architectural health and refactoring risk reports directly inside VS Code and Open VSX editors."
        ]
      }
    },
    {
      title: "Circuit Vault",
      subtitle: "Cross-platform GUI & CLI for Logisim Evolution: per-circuit restore, Git sync & Claude synthesis",
      eyebrow: "Developer Productivity · Digital Logic",
      repo: "couder-04/circuit-vault",
      year: "2026",
      status: "tool",
      cat: "tools",
      tags: ["Python", "GUI + CLI", "Logisim Evolution", "GitHub Sync", "Claude AI", "Cross-Platform"],
      blurb: "Full GUI and CLI suite for Logisim and Logisim Evolution across Windows, macOS, and Linux. Versions individual subcircuits inside monolithic .circ XML files so you can lock or restore a single circuit without mutating the rest of the file — complete with automatic GitHub synchronization, safe circuit import/merging, and AI-assisted circuit generation via Claude prompts.",
      code: `circuit-vault restore alu.circ --circuit 16bit_CLA --rev v4  # sibling XML untouched\ncircuit-vault synth "4-bit synchronous up-counter with enable" --claude`,
      media: "assets/plate-circuit-vault.svg?v=10",
      mediaCaption: "Surgical single-circuit restore, automatic GitHub sync & Claude prompt-to-circuit generation",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/circuit-vault" }
      ],
      specs: {
        summary: "Solves Logisim's biggest pain point — breaking a working subcircuit or corrupting XML diffs while editing another circuit in the same .circ project.",
        diagram: `GUI / CLI (Win · macOS · Linux) <--> .circ XML Subcircuit AST Parser & Lock Guard
                                                  |
             +------------------------------------+------------------------------------+
             v                                    v                                    v
  Surgical Single-Circuit Restore     Import / Merge + GitHub Sync        Claude Prompt -> .circ Synth`,
        benchmarks: [
          { k: "Interface", v: "Desktop GUI + CLI" },
          { k: "Compatibility", v: "Logisim + Evolution" },
          { k: "OS Support", v: "Win · macOS · Linux" },
          { k: "Granularity", v: "Single-circuit restore" },
          { k: "AI Synthesis", v: "Claude prompt -> XML" },
          { k: "Post Reach", v: "3,180+ impressions" }
        ],
        bullets: [
          "Restores or locks individual circuits inside a multi-circuit .circ file while leaving every sibling subcircuit 100% intact.",
          "Canonicalizes wire/component XML ordering and automates background GitHub commits and subcircuit merges.",
          "Translates natural-language digital logic specs into valid Logisim schematics through structured Claude prompting."
        ]
      }
    },
    {
      title: "VisionBench",
      subtitle: "6-paradigm ML, CNN & Vision Transformer head-to-head across 25,000 images",
      eyebrow: "PyTorch Benchmarking · 6,115+ Impressions",
      award: "6.1K+ Reads",
      repo: "couder-04/VisionBench",
      year: "2026",
      status: "research",
      cat: "vision",
      tags: ["PyTorch", "ViT-Base/16", "EfficientNet-B0", "ResNet-34", "Custom 1M CNN", "FLOPs"],
      blurb: "Controlled PyTorch benchmark on 25,000 cat & dog images pitting six distinct paradigms against identical splits: Logistic Regression and SVM implemented directly in PyTorch, a custom 1M-parameter CNN, ResNet-34, EfficientNet-B0, and ViT-Base/Patch16-224 — measuring accuracy, precision, recall, F1, training time, inference latency, parameter count, FLOPs, and confusion matrices.",
      code: `python bench.py --dataset dogs_vs_cats_25k --models logreg svm cnn1m resnet34 effnet_b0 vit_b16\n# Evaluates: Acc | Prec | Rec | F1 | Train s | Latency ms | Params | FLOPs | Confusion Matrix`,
      media: "assets/plate-visionbench.svg?v=10",
      mediaCaption: "Explore the live interactive 6-architecture metric comparator below in Section 04",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/VisionBench" },
        { label: "Interactive Chart ↓", url: "#bench-arena" }
      ],
      specs: {
        summary: "Built to quantify the exact compute-vs-accuracy Pareto frontier from linear pixel classifiers up to 86M-parameter Vision Transformers on 25,000 real images.",
        diagram: `25,000 Images (Unified Splits) --> [PyTorch LogReg | PyTorch SVM | Custom 1M CNN]
                               --> [ResNet-34 | EfficientNet-B0 | ViT-Base/Patch16-224]
                                                |
          9-Axis Profiler: Acc · Prec · Rec · F1 · Train/Infer Time · Params · FLOPs · CM`,
        benchmarks: [
          { k: "Dataset Scale", v: "25,000 images" },
          { k: "Architectures", v: "6 (Linear -> ViT)" },
          { k: "Top Accuracy", v: "98.7% (ViT-Base/16)" },
          { k: "Best Pareto", v: "97.9% (EffNet-B0, 5.3M)" },
          { k: "Custom 1M CNN", v: "91.4% @ 1.2 ms" },
          { k: "Community Reach", v: "6,115+ impressions" }
        ],
        bullets: [
          "Implements Logistic Regression and Hinge-Loss SVM in pure PyTorch tensors so hardware & dataloader overhead stay identical across all 6 runs.",
          "Demonstrates why EfficientNet-B0 (5.3M params, 0.39 GFLOPs) captures 99.2% of ViT-Base's accuracy at a fraction of latency.",
          "Logs full confusion matrices, per-epoch wall-clock curves, and theoretical FLOPs vs. measured GPU throughput."
        ]
      }
    },
    {
      title: "truthvis",
      subtitle: "Dual-verified synthetic scene-graph harness for catching VLM hallucinations",
      eyebrow: "Innodata AI Hackathon · Multimodal Eval",
      repo: "couder-04/truthvis",
      year: "2026",
      status: "hackathon",
      cat: "ml",
      tags: ["VLMs", "Scene Graphs", "Multimodal Eval", "Python"],
      blurb: "Generates visual questions whose ground-truth answers are mathematically and pixel-wise proven before any model sees the image. An independent scene-graph checker and pixel measurement verify every template, while a blind no-image control exposes language-prior guessing.",
      code: `# ground-truth scene graph -> dual pixel + graph checker -> VLM + blind control\nbash scripts/demo.sh   # reproducible offline evaluation harness`,
      media: "assets/plate-truthvis.svg?v=10",
      mediaCaption: "Isolates true visual grounding by subtracting image-ablated blind language-prior accuracy",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/truthvis" }
      ],
      specs: {
        summary: "Separates genuine visual grounding from lucky language-prior guesses by pairing dual-verified programmatic scenes with image-ablated blind controls.",
        diagram: `Programmatic Scene Graph --> Renderer --> Dual Verifier (Graph Logic + Pixel Check)
                                                  |
                         +------------------------+------------------------+
                         v                                                 v
               VLM (Image + Prompt)                              Blind Control (Prompt Only)
                         \\                                                 /
                          +-----> Grounded Accuracy vs. Prior Bias -------+`,
        benchmarks: [
          { k: "Ground Truth", v: "Dual-verified" },
          { k: "Bias Probe", v: "Blind no-image run" },
          { k: "Axes", v: "Count · Spatial · Attr" },
          { k: "Execution", v: "100% reproducible" }
        ],
        bullets: [
          "Rejects ambiguous renders automatically when pixel-level occlusion or margin checks disagree with symbolic scene state.",
          "Quantifies hallucination rate across object counting, spatial relations, attribute binding, and negation."
        ]
      }
    },
    {
      title: "AMU_EMU",
      subtitle: "Two-pass assembler and cycle-accurate emulator for a 32-bit custom ISA",
      eyebrow: "Bare-Metal Systems · CS2102",
      repo: "couder-04/AMU_EMU",
      year: "2026",
      status: "done",
      cat: "systems",
      tags: ["C++11", "Assembler", "Cycle Emulator", "Custom 32-Bit ISA"],
      blurb: "Dependency-free C++11 toolchain implementing a 21-instruction custom processor. Resolves forward labels and PC-relative branches into .o binaries and .lst bit listings, then executes with per-cycle register traces, memory dumps, and fault diagnostics.",
      code: `./asm bub.asm             # -> bub.o (binary) + bub.lst (32-bit listing)\n./emu -trace -dump bub.o  # per-instruction trace, register state & dump`,
      media: "assets/plate-amu-emu.svg?v=10",
      mediaCaption: "Zero-dependency two-pass assembler + cycle-by-cycle register (A, B, PC, SP) & memory trace",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/AMU_EMU" }
      ],
      specs: {
        summary: "Complete bare-metal assembler + CPU emulator toolchain in pure C++11 capable of assembling and cycle-tracing sorting algorithms, recursive routines, and fault-injection suites.",
        diagram: `Source (.asm) --> Pass 1: Symbol Table & Diagnostics --> Pass 2: 32-bit Opcode/Offset Gen
                                                                    |
                                                       .o Binary + .lst Listing
                                                                    |
                                              Cycle Emulator (A, B, PC, SP + Memory Trace)`,
        benchmarks: [
          { k: "Instruction Set", v: "21 32-bit ops" },
          { k: "Dependencies", v: "0 (C++11 stdlib)" },
          { k: "Passes", v: "2-pass label res" },
          { k: "Telemetry", v: "Cycle trace + dump" }
        ],
        bullets: [
          "Detects duplicate labels, undefined symbols, malformed operands, and out-of-range branch offsets with line-level diagnostics.",
          "Cycle-by-cycle register trace (`A`, `B`, `PC`, `SP`) and hex memory inspection for verifying bubble sort and pointer arithmetic."
        ]
      }
    },
    {
      title: "NeuralAuth",
      subtitle: "Multi-task deep learning for transaction risk & behavioral authentication",
      eyebrow: "Applied DL · Explainable AI",
      repo: "couder-04/NeuralAuth",
      year: "2026",
      status: "done",
      cat: "ml",
      tags: ["PyTorch", "Multi-Task DL", "Biometrics", "Explainable AI"],
      blurb: "Jointly trains trust estimation, anomaly/risk scoring, behavioral biometrics, and policy-aware step-up authentication heads with human-readable decision attribution.",
      media: "assets/plate-neuralauth.svg?v=10",
      mediaCaption: "Shared representation trunk driving 4 specialized risk/biometric heads + per-event XAI",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/NeuralAuth" }
      ],
      specs: {
        summary: "Replaces brittle static fraud thresholds with a shared representation trunk and four specialized heads coupled to feature-level XAI attribution.",
        diagram: `Session + Behavioral Telemetry --> Shared Trunk --> [Trust | Anomaly | Biometric | Step-Up] + XAI`,
        benchmarks: [
          { k: "Architecture", v: "4-head multi-task" },
          { k: "Framework", v: "PyTorch" },
          { k: "Explainability", v: "Per-decision XAI" },
          { k: "Action", v: "Adaptive step-up" }
        ],
        bullets: [
          "Balances false-friction rate against fraud catch rate via policy-calibrated step-up authentication triggers.",
          "Emits human-readable attribution factors alongside every risk score."
        ]
      }
    }
  ],

  // lab experiments, benchmarks, and side quests
  lab: [
    { title: "NeuroSketch", repo: "couder-04/NeuroSketch", cat: "ml", tags: ["NumPy only", "97.6% MNIST"], blurb: "End-to-end MNIST training pipeline in pure NumPy with hand-written backprop and live drawing canvas." },
    { title: "ModelShrinker", repo: "couder-04/Hello-FOSS-26_ModelShrinker", cat: "ml", tags: ["PyTorch", "Pruning", "Quantization"], blurb: "Structured pruning + quantization toolkit targeting strict latency and FLOPs budgets." },
    { title: "Mono3DBench", repo: "couder-04/Mono3DBench", cat: "vision", tags: ["3D detection", "Benchmark"], blurb: "Monocular 3D vehicle detection vs. geometric cuboid estimation under one unified harness." },
    { title: "GeoVision", repo: "couder-04/GeoVision", cat: "vision", tags: ["Satellite", "Change detection"], blurb: "Satellite land-use classification, embedding region retrieval and temporal change detection." },
    { title: "mario-game", repo: "couder-04/mario-game", cat: "ml", tags: ["Neuroevolution", "JavaScript"], blurb: "Agents learn Super Mario via natural selection across generations — zero backprop." },
    { title: "nemo", repo: "couder-04/nemo", cat: "agents", tags: ["Memory", "LLM Agents", "Python"], blurb: "Adaptive long-horizon episodic memory layer built for autonomous LLM agents." },
    { title: "TranscriptMind", repo: "couder-04/TranscriptMind", cat: "ml", tags: ["BART", "PEGASUS", "T5"], blurb: "Long-form transcript summarization benchmarked across TextRank, BART, PEGASUS & T5." },
    { title: "Drive_auth_edge", repo: "couder-04/Drive_auth_edge", cat: "systems", tags: ["Crypto", "Edge"], blurb: "Offline-capable cryptographic signing flow for in-vehicle edge telemetry & payments." },
    { title: "comfortos", repo: "couder-04/comfortos", cat: "systems", tags: ["Edge", "Control"], blurb: "Closed-loop edge controller finding the minimum BLDC fan power that maintains thermal comfort." },
    { title: "ai-ml-playground", repo: "couder-04/ai-ml-playground", cat: "ml", tags: ["Streamlit", "Interactive"], blurb: "Interactive visual playgrounds spanning classical ML, computer vision, and Generative AI." }
  ],

  // connected interactive stack
  stack: {
    "robotics, rl & sim": [
      {
        name: "PPO & Reinforcement Learning",
        used: "Trained 4 blind 50 Hz quadruped locomotion experts in <b>DHAV-Hy</b> (4th/23 IITs) and adaptive traffic signal policies saving 11.8% fuel in <b>CrossFlow (CrossSight + XtraFlow)</b>.",
        projects: ["DHAV-Hy", "CrossFlow (CrossSight + XtraFlow)"]
      },
      {
        name: "MuJoCo & Isaac Sim",
        used: "Actuator-calibrated multi-stage training and cross-simulator transfer validation (0 falls across 100 m sprints) in <b>DHAV-Hy</b>.",
        projects: ["DHAV-Hy"]
      },
      {
        name: "SUMO",
        used: "Microscopic urban intersection simulation for PPO &amp; fuel-weighted signal benchmarks (-11.8% fuel vs. tuned fixed-time) in <b>CrossFlow (CrossSight + XtraFlow)</b>.",
        projects: ["CrossFlow (CrossSight + XtraFlow)"]
      },
      {
        name: "Raspberry Pi HIL & Robocon CV",
        used: "7.1 ms median TorchScript HIL control loop in <b>DHAV-Hy</b> plus real-time onboard computer vision pipelines for <b>Team Phoenix (Robocon '26)</b>.",
        projects: ["DHAV-Hy", "comfortos"]
      }
    ],
    "languages & core": [
      {
        name: "C++17",
        used: "Built <b>CortexCPP</b> v1 from scratch (0 deps, CNN/MLP, 6 optimizers, 13 distance metrics, numerical grad checks) and <b>AMU_EMU</b>'s 32-bit assembler &amp; CPU emulator; daily <b>Competitive Programming</b> language.",
        projects: ["CortexCPP", "AMU_EMU"]
      },
      {
        name: "Python",
        used: "Core AI, RL, AST &amp; backend language across <b>DHAV-Hy</b>, <b>UNIHELP</b>, <b>CrossFlow (CrossSight + XtraFlow)</b>, <b>RepoRelic</b>, <b>Circuit Vault</b>, <b>VisionBench</b> and <b>truthvis</b>.",
        projects: ["DHAV-Hy", "UNIHELP", "RepoRelic", "Circuit Vault", "VisionBench"]
      },
      {
        name: "TypeScript",
        used: "VS Code extension frontend &amp; interactive graph webviews in <b>RepoRelic</b> (<code>YAP.reporelic</code>) plus live Next.js GIS operator wall in <b>CrossFlow (CrossSight + XtraFlow)</b>.",
        projects: ["RepoRelic", "CrossFlow (CrossSight + XtraFlow)"]
      },
      {
        name: "SQL (PostGIS & ClickHouse)",
        used: "Multi-camera spatial path stitching &amp; high-ingest corridor analytics in <b>CrossFlow (CrossSight + XtraFlow)</b> and RBAC state in <b>UNIHELP</b>.",
        projects: ["CrossFlow (CrossSight + XtraFlow)", "UNIHELP"]
      }
    ],
    "ml, vision & genai": [
      {
        name: "PyTorch & TorchScript",
        used: "50 Hz policy compilation in <b>DHAV-Hy</b>, 6-paradigm benchmarking (LogReg/SVM/CNN/ResNet/EffNet/ViT) on 25K images in <b>VisionBench</b>, and multi-task XAI in <b>NeuralAuth</b>.",
        projects: ["DHAV-Hy", "VisionBench", "NeuralAuth", "ModelShrinker"]
      },
      {
        name: "Agentic AI & A2A",
        used: "7-service Student–Faculty–Admin multi-agent campus mesh with 60–80% prompt/data cache savings in <b>UNIHELP</b> (2nd Prize, TechQuest '26) and memory layers in <b>nemo</b>.",
        projects: ["UNIHELP", "nemo"]
      },
      {
        name: "YOLO, ResNet, EfficientNet & ViT",
        used: "Multi-class vehicle perception &amp; 92.7%-char-accurate CCT <b>PlateOCR</b> in <b>CrossFlow (CrossSight + XtraFlow)</b>, Robocon '26 CV, and 25K-image trials in <b>VisionBench</b>.",
        projects: ["CrossFlow (CrossSight + XtraFlow)", "VisionBench", "Mono3DBench", "GeoVision"]
      },
      {
        name: "LLMs, VLMs & Claude Synthesis",
        used: "Dual-verified VLM hallucination audits in <b>truthvis</b>, autonomous test &amp; risk synthesis in <b>RepoRelic</b>, and prompt-to-Logisim circuit generation in <b>Circuit Vault</b>.",
        projects: ["truthvis", "RepoRelic", "Circuit Vault"]
      },
      {
        name: "ML Evaluation & Profiling",
        used: "Rigorous Accuracy, Precision, Recall, F1, Confusion Matrix, FLOPs, parameter &amp; latency profiling across <b>VisionBench</b> and <b>CortexCPP</b>.",
        projects: ["VisionBench", "CortexCPP"]
      }
    ],
    "devtools & systems": [
      {
        name: "VS Code Extensions & Static Analysis",
        used: "Published <b>RepoRelic</b> on VS Code Marketplace &amp; Open VSX: Python AST parsing, dependency/knowledge graphs, auto-testing and failure RCA.",
        projects: ["RepoRelic"]
      },
      {
        name: "Git, CLI & XML AST Tooling",
        used: "Surgical single-circuit Logisim XML locking, isolated restore, and automated GitHub sync across Windows/macOS/Linux in <b>Circuit Vault</b>.",
        projects: ["Circuit Vault"]
      },
      {
        name: "FastAPI, Next.js & Docker",
        used: "Full-stack real-time ANPR ingestion, geofence alerting, and reproducible containerized deployments in <b>CrossFlow (CrossSight + XtraFlow)</b>.",
        projects: ["CrossFlow (CrossSight + XtraFlow)"]
      }
    ]
  }
};
