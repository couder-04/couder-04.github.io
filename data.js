/* ============================================================
   data.js: edit this file to update the site.
   Add a project? Push an object into `featured` or `lab`.
   Everything else (lists, specs drawer, stack links, palette, agent mode) updates itself.
   ============================================================ */

window.SITE = {
  profile: {
    name: "Parth Tomar",
    first: "PARTH",
    last: "TOMAR",
    initials: "PT",
    yearTag: "©26",
    handle: "couder-04",
    role: "trains neural nets & robot policies, builds systems from scratch",
    builds: [
      "blind 50 Hz quadruped locomotion",
      "deep learning runtimes in C++17",
      "city-scale computer vision",
      "VLM hallucination harnesses",
      "custom ISA assemblers & emulators",
      "adaptive traffic signal simulations"
    ],
    location: "New Delhi, IN",
    school: "CS @ IIT Patna",
    schoolFull: "Indian Institute of Technology Patna",
    degree: "B.Tech CSE · 2025 – present",
    statusText: "OPEN TO ML, ROBOTICS & SYSTEMS INTERNSHIPS",
    heroBadge: "Inter IIT Tech Meet 15.0 · 4th of 23 IITs (DHAV-Hy Locomotion)",
    email: "parth04pt@gmail.com",
    bio: [
      "cs undergrad at <strong>iit patna</strong>. i work across reinforcement-learned robotics, deep learning runtimes, computer vision and bare-metal systems — usually building the layer underneath from scratch.",
      "most recently: <strong>DHAV-Hy</strong> (blind 50 Hz wheeled-quadruped locomotion — <strong>4th of 23 IITs</strong> at Inter IIT 15.0), <strong>CortexCPP</strong> (stdlib-only C++17 deep learning engine), and <strong>truthvis</strong> (scene-graph VLM hallucination evals)."
    ],
    aboutStatement:
      "At <span class='hl'>IIT Patna</span> I build <span class='hl'>sim-to-real locomotion policies</span>, <span class='hl2'>zero-dependency deep learning runtimes</span> and real-world computer vision systems — because I care most about the unglamorous layer underneath: how a policy meets a 20 ms Raspberry Pi budget, how a tensor sits in contiguous memory, and how models behave when reality gets noisy.",
    links: {
      github: "https://github.com/couder-04",
      linkedin: "https://www.linkedin.com/in/parth-tomar-88b648298/",
      codeforces: "https://codeforces.com/profile/couder",
      resume: "https://drive.google.com/file/d/1YVgRysO-1A9xkLi3WpDnNoOQrYjPOfuO/view?usp=sharing"
    }
  },

  // 4-column impact metrics in About (100% real measured numbers)
  metrics: [
    {
      num: "4th",
      sup: "/ 23 IITs",
      desc: "Inter IIT Tech Meet 15.0 — blind 50 Hz wheeled-quadruped high-speed locomotion (DHAV-Hy)"
    },
    {
      num: "7.1",
      sup: "ms",
      desc: "median onboard Raspberry Pi 4 TorchScript compute for 4-expert + CBF locomotion control"
    },
    {
      num: "0",
      sup: "deps",
      desc: "external libraries in CortexCPP & AMU_EMU — pure C++ stdlib tensor & ISA engines from scratch"
    },
    {
      num: "97.6",
      sup: "%",
      desc: "MNIST test accuracy trained in pure NumPy with hand-written backprop (NeuroSketch)"
    }
  ],

  // recognition & milestones strip
  honors: [
    {
      tag: "INTER IIT 15.0",
      title: "4th of 23 IITs · xTerra High-Speed Locomotion",
      detail: "Shipped a single blind 50 Hz TorchScript checkpoint (4 PPO experts + CBF supervisor) reaching 8.2 m/s peak gallop & 7.1 ms Pi 4 compute.",
      target: "#work-01"
    },
    {
      tag: "INNODATA HACKATHON",
      title: "Dual-Verified VLM Hallucination Harness",
      detail: "Built truthvis: synthetic scene-graph + pixel-verified VQA generator with blind no-image controls to isolate language-prior guessing.",
      target: "#work-05"
    },
    {
      tag: "FROM-SCRATCH SYSTEMS",
      title: "Stdlib-Only C++17 DL Runtime & 32-Bit ISA",
      detail: "Engineered CortexCPP (strided tensors, CNNs, 6 optimizers) and AMU_EMU (21-op two-pass assembler & cycle-traced emulator) with zero dependencies.",
      target: "#work-02"
    }
  ],

  // short "▸" lines in About
  highlights: [
    "Placed <b>4th of 23 IITs</b> at Inter IIT Tech Meet 15.0 with <b>DHAV-Hy</b> — blind 50 Hz wheeled-quadruped locomotion",
    "Writing <b>CortexCPP</b>, a zero-dependency C++17 deep learning framework &amp; strided tensor runtime",
    "Building <b>CrossSight</b>, city-wide Indian ANPR + multi-camera PostGIS/ClickHouse trajectory intelligence",
    "Measuring VLM hallucination with dual-verified synthetic scene graphs in <b>truthvis</b>",
    "B.Tech CSE @ <b>IIT Patna</b> · 2025 – present"
  ],

  // bold alternating marquee items
  marquee: [
    "SIM-TO-REAL RL",
    "QUAD LOCOMOTION",
    "TENSOR RUNTIMES",
    "COMPUTER VISION",
    "CUSTOM ISAs",
    "VLM EVALS",
    "50 HZ ONBOARD",
    "FROM SCRATCH"
  ],

  // flagship showcases (supports media, code, links, and interactive specs drawer)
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
      subtitle: "Zero-dependency deep learning framework & strided tensor runtime in C++17",
      eyebrow: "Stdlib-only C++17 · ML Systems",
      repo: "couder-04/CortexCPP",
      year: "2026",
      status: "active",
      cat: "systems",
      tags: ["C++17", "Tensor runtime", "CNNs", "6 Optimizers", "Backprop"],
      blurb: "A modular deep learning & ML engine built from scratch in pure C++17. Contiguous float tensor storage with strides, CNN/MLP shape inference & FLOPs analyzer, 13 distance metrics, and hand-written backprop with SGD, Momentum, Nesterov, RMSProp and Adam.",
      code: `NeuralNet net({2, 4, 1}, {Activations::Kind::Tanh, Activations::Kind::Sigmoid});\nOptim::Adam opt(0.05);\nauto losses = net.train(X, Y, Losses::Kind::BinaryCrossEntropy, opt, 1000);`,
      media: "https://raw.githubusercontent.com/couder-04/CortexCPP/main/assets/logo/cortexcpp-social-preview.png",
      mediaCaption: "Zero external dependencies beyond the C++17 standard library",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/CortexCPP" }
      ],
      specs: {
        summary: "Written without BLAS, Eigen, or PyTorch bindings to understand every memory layout and gradient buffer directly in modern C++17.",
        diagram: `Contiguous Float Buffer + Strides  -->  Shape Inference & Architecture Validator
                                              |
     Dense / Conv2D / MaxPool / Flatten  -->  FLOPs & Parameter Memory Profiler
                                              |
     Forward & Reverse-Mode Backprop     -->  SGD | Momentum | NAG | RMSProp | Adam`,
        benchmarks: [
          { k: "External Deps", v: "0 (C++17 stdlib)" },
          { k: "Optimizers", v: "6 built-in" },
          { k: "Distance Metrics", v: "13 kernels" },
          { k: "Diagnostics", v: "Shape + FLOPs" }
        ],
        bullets: [
          "N-dimensional Tensor runtime with contiguous storage, stride computation, broadcasting helpers and bounds-checked views.",
          "Compile- and runtime architecture validator catches channel/spatial mismatches before a single training epoch starts.",
          "Static model profiler reports per-layer parameter counts, activation footprints, and forward-pass FLOPs."
        ]
      }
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
      mediaCaption: "Live GIS control-room dashboard — camera health, plate reads & geofence alerts",
      links: [
        { label: "Live Dashboard ↗", url: "https://crosssight.vercel.app/" },
        { label: "GitHub ↗", url: "https://github.com/couder-04/CrossSight" }
      ],
      specs: {
        summary: "Designed for non-standardized Indian registration plates across multi-intersection CCTV feeds, pairing spatial topology in PostGIS with high-ingest columnar analytics in ClickHouse.",
        diagram: `CCTV Streams --> YOLO Vehicle/Plate Det --> Crop Rectification + Indian Format OCR
                                                      |
                  +-----------------------------------+----------------------------------+
                  v                                                                      v
       PostGIS Camera Graph                                                   ClickHouse Event Store
  (Spatiotemporal Path Stitching)                                        (Corridor Flow & Hotlist Alerts)
                  \\                                                                      /
                   +------------------> Next.js Live GIS Control Room <-----------------+`,
        benchmarks: [
          { k: "Storage Split", v: "PostGIS + ClickHouse" },
          { k: "OCR Target", v: "Indian RTO syntax" },
          { k: "Live Frontend", v: "Next.js GIS wall" },
          { k: "Alerting", v: "Real-time geofence" }
        ],
        bullets: [
          "Regex + character-confusion normalization corrects common Indian state/district plate OCR ambiguities under motion blur.",
          "Reconstructs cross-junction vehicle trajectories and travel-time anomalies over spatial camera graphs.",
          "Operator control room surfaces camera health, watch-list hits, and corridor heatmaps in real time."
        ]
      }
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
      mediaCaption: "Same traffic demand: fixed timer (left) vs. fuel-weighted adaptive control (right)",
      links: [
        { label: "CrossFlow ↗", url: "https://github.com/couder-04/CrossFlow" },
        { label: "XtraFlow ↗", url: "https://github.com/couder-04/XtraFlow" }
      ],
      specs: {
        summary: "Standard queue-length controllers treat a heavy diesel bus/truck and a two-wheeler identically. XtraFlow weights lane pressure by class-specific idle fuel rate under minimum/maximum green safety bounds.",
        diagram: `Approach CCTV / SUMO Detectors --> Class-Resolved Queue Counts (2W / Car / Bus / Truck)
                                              |
                            Idle-Fuel-Weighted Pressure Scorer + Starvation Guard
                                              |
                            Adaptive Phase Switcher (TraCI) vs. Locked Fixed-Time Baseline`,
        benchmarks: [
          { k: "Simulator", v: "SUMO + TraCI" },
          { k: "Perception", v: "Multi-class YOLO" },
          { k: "Objective", v: "Idle fuel + wait" },
          { k: "Evaluation", v: "Locked seeds" }
        ],
        bullets: [
          "Prevents phase starvation with deterministic max-wait overrides and amber/all-red clearance invariants.",
          "Locked demand seeds guarantee apples-to-apples comparisons between fixed-cycle and fuel-aware scheduling."
        ]
      }
    },
    {
      title: "truthvis",
      subtitle: "Synthetic scene-graph harness for catching VLM hallucinations",
      eyebrow: "Innodata AI Hackathon · Multimodal Eval",
      repo: "couder-04/truthvis",
      year: "2026",
      status: "hackathon",
      cat: "ml",
      tags: ["VLMs", "Scene graphs", "Multimodal eval", "Python"],
      blurb: "Generates visual questions whose ground-truth answers are proven before any model sees the image. An independent scene-graph checker and pixel measurement verify every template, while a blind no-image control exposes language-prior guessing.",
      code: `# ground-truth scene graph -> dual pixel + graph checker -> VLM + blind control\nbash scripts/demo.sh   # reproducible offline evaluation harness`,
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
      eyebrow: "Systems · CS2102",
      repo: "couder-04/AMU_EMU",
      year: "2026",
      status: "done",
      cat: "systems",
      tags: ["C++11", "Assembler", "Cycle emulator", "Custom ISA"],
      blurb: "Dependency-free C++11 toolchain implementing a 21-instruction custom processor. Resolves forward labels and PC-relative branches into .o binaries and .lst bit listings, then executes with per-cycle register traces, memory dumps, and fault diagnostics.",
      code: `./asm bub.asm             # -> bub.o (binary) + bub.lst (32-bit listing)\n./emu -trace -dump bub.o  # per-instruction trace, register state & dump`,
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
      title: "circuit-vault",
      subtitle: "Git-backed CLI to version, lock and prompt-generate Logisim .circ files",
      eyebrow: "Developer CLI · Digital logic",
      repo: "couder-04/circuit-vault",
      year: "2026",
      status: "tool",
      cat: "tools",
      tags: ["Python", "CLI", "Logisim", "Git sync"],
      blurb: "Built after breaking digital-logic lab circuits one too many times. Protects per-circuit final snapshots inside .circ XML, syncs clean diffs to Git, imports subcircuits safely, and synthesizes new circuits from natural-language prompts.",
      links: [
        { label: "GitHub ↗", url: "https://github.com/couder-04/circuit-vault" }
      ],
      specs: {
        summary: "Treats fragile Logisim XML files like first-class modular code with snapshot locking, subcircuit dependency imports, and natural-language circuit scaffolding.",
        diagram: `Logisim (.circ XML) <--> AST Canonicalizer & Lock Guard <--> Clean Git Diff & Snapshot Vault`,
        benchmarks: [
          { k: "Format", v: "Logisim .circ XML" },
          { k: "Protection", v: "Per-circuit locks" },
          { k: "Workflow", v: "Git-backed CLI" },
          { k: "Synthesis", v: "Prompt -> .circ" }
        ],
        bullets: [
          "Prevents accidental edits to verified subcircuits while keeping experimental scratch circuits editable in the same workspace.",
          "Normalizes XML wire/component ordering so Git commits stay readable."
        ]
      }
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
      blurb: "Jointly trains trust estimation, anomaly/risk scoring, behavioral biometrics, and policy-aware step-up authentication heads with human-readable decision attribution.",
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

  // smaller cards: experiments, benchmarks, side quests
  lab: [
    { title: "ModelShrinker", repo: "couder-04/Hello-FOSS-26_ModelShrinker", cat: "ml", tags: ["PyTorch", "Pruning", "Quantization"], blurb: "Pruning + quantization toolkit targeting latency and FLOPs budgets." },
    { title: "Mono3DBench", repo: "couder-04/Mono3DBench", cat: "vision", tags: ["3D detection", "Benchmark"], blurb: "Monocular 3D vehicle detection vs. geometric cuboid estimation under one eval." },
    { title: "GeoVision", repo: "couder-04/GeoVision", cat: "vision", tags: ["Satellite", "Change detection"], blurb: "Satellite land-use classification, region retrieval and temporal change detection." },
    { title: "VisionBench", repo: "couder-04/VisionBench", cat: "vision", tags: ["ResNet-34", "EfficientNet", "ViT"], blurb: "Six paradigms — Logistic Regression, SVM, CNN, ResNet, EfficientNet & ViT — head to head." },
    { title: "NeuroSketch", repo: "couder-04/NeuroSketch", cat: "ml", tags: ["NumPy only", "97.6% MNIST"], blurb: "End-to-end MNIST training pipeline in pure NumPy with an interactive drawing canvas." },
    { title: "mario-game", repo: "couder-04/mario-game", cat: "ml", tags: ["Neuroevolution", "JavaScript"], blurb: "Agents learn Super Mario via natural selection across generations — zero backprop." },
    { title: "nemo", repo: "couder-04/nemo", cat: "tools", tags: ["Memory", "Agents", "Python"], blurb: "Adaptive long-horizon memory layer built for LLM agents and human workflows." },
    { title: "RepoRelic", repo: "couder-04/RepoRelic", cat: "tools", tags: ["LLMs", "Static analysis"], blurb: "Multi-stage autonomous analyzer for repository architecture and dependency graphs." },
    { title: "TranscriptMind", repo: "couder-04/TranscriptMind", cat: "ml", tags: ["BART", "PEGASUS", "T5"], blurb: "Long-form transcript summarization benchmarked across TextRank, BART, PEGASUS & T5." },
    { title: "Drive_auth_edge", repo: "couder-04/Drive_auth_edge", cat: "systems", tags: ["Crypto", "Edge"], blurb: "Offline-capable cryptographic signing flow for in-vehicle payments." },
    { title: "UNIHELP", repo: "couder-04/UNIHELP", cat: "tools", tags: ["Agents", "A2A", "SQL"], blurb: "Config-driven multi-campus operations platform over a unified agent-to-agent interface." },
    { title: "comfortos", repo: "couder-04/comfortos", cat: "systems", tags: ["Edge", "Control"], blurb: "Edge controller finding the minimum BLDC fan speed that maintains thermal comfort." },
    { title: "ai-ml-playground", repo: "couder-04/ai-ml-playground", cat: "ml", tags: ["Streamlit", "Interactive"], blurb: "Interactive visual notes from classical ML through computer vision to GenAI." }
  ],

  // interactive stack: hover or tap any tool to see where Parth used it + jump straight to projects
  stack: {
    "robotics & rl": [
      {
        name: "MuJoCo & mjlab",
        used: "Trained multi-stage PPO locomotion experts and ran 86-scenario actuator-calibrated sim-to-sim benchmarks in <b>DHAV-Hy</b>.",
        projects: ["DHAV-Hy"]
      },
      {
        name: "Isaac Sim",
        used: "Cross-simulator transfer validation (18.6–20.2 s 100 m dash, 0 falls) for the blind 16-joint policy in <b>DHAV-Hy</b>.",
        projects: ["DHAV-Hy"]
      },
      {
        name: "PPO & TorchScript",
        used: "Compiled 4 regime experts, hysteresis supervisor &amp; 30 ms self-collision barrier into a single 50 Hz checkpoint in <b>DHAV-Hy</b>.",
        projects: ["DHAV-Hy"]
      },
      {
        name: "Raspberry Pi HIL",
        used: "Hardware-in-the-loop timing &amp; closed-loop deployment rig achieving 7.1 ms median onboard inference in <b>DHAV-Hy</b>.",
        projects: ["DHAV-Hy", "comfortos"]
      }
    ],
    languages: [
      {
        name: "C++17",
        used: "Built <b>CortexCPP</b>'s zero-dependency tensor runtime &amp; backprop engine, plus <b>AMU_EMU</b>'s 2-pass assembler and cycle-accurate CPU emulator.",
        projects: ["CortexCPP", "AMU_EMU"]
      },
      {
        name: "Python",
        used: "Primary research &amp; systems glue across <b>DHAV-Hy</b>, <b>CrossSight</b>, <b>truthvis</b>, <b>CrossFlow + XtraFlow</b>, <b>circuit-vault</b> and <b>NeuralAuth</b>.",
        projects: ["DHAV-Hy", "CrossSight", "truthvis", "circuit-vault"]
      },
      {
        name: "TypeScript",
        used: "Typed GIS control-room frontend, live alert feeds and operator workflows in <b>CrossSight</b>.",
        projects: ["CrossSight"]
      },
      {
        name: "JavaScript",
        used: "Real-time browser neuroevolution loop in <b>mario-game</b> and the live 50 Hz quadruped + MLP canvases on this site.",
        projects: ["mario-game"]
      },
      {
        name: "SQL",
        used: "Spatial &amp; analytical schemas across <b>CrossSight</b> (PostGIS + ClickHouse) and <b>UNIHELP</b>.",
        projects: ["CrossSight", "UNIHELP"]
      }
    ],
    "ml & vision": [
      {
        name: "PyTorch",
        used: "PPO policies in <b>DHAV-Hy</b>, multi-task risk heads in <b>NeuralAuth</b>, compression in <b>ModelShrinker</b>, and 6-paradigm evals in <b>VisionBench</b>.",
        projects: ["DHAV-Hy", "NeuralAuth", "ModelShrinker", "VisionBench"]
      },
      {
        name: "NumPy",
        used: "Hand-wrote dense layers, activations, losses and experiment tracking from scratch for 97.6% MNIST accuracy in <b>NeuroSketch</b>.",
        projects: ["NeuroSketch"]
      },
      {
        name: "YOLO",
        used: "Real-time Indian vehicle &amp; plate detection in <b>CrossSight</b> and multi-class CCTV queue sensing in <b>CrossFlow + XtraFlow</b>.",
        projects: ["CrossSight", "CrossFlow + XtraFlow"]
      },
      {
        name: "OpenCV",
        used: "Plate crop rectification, video ingestion, 3D cuboid projection in <b>Mono3DBench</b> and satellite change analysis in <b>GeoVision</b>.",
        projects: ["CrossSight", "Mono3DBench", "GeoVision"]
      },
      {
        name: "Transformers & VLMs",
        used: "Benchmarked ViT-Base in <b>VisionBench</b>, BART/PEGASUS/T5 in <b>TranscriptMind</b>, and multimodal VLMs in <b>truthvis</b>.",
        projects: ["truthvis", "VisionBench", "TranscriptMind"]
      },
      {
        name: "scikit-learn",
        used: "Classical ML baselines (Logistic Regression, SVM, calibration metrics) in <b>VisionBench</b> and <b>ai-ml-playground</b>.",
        projects: ["VisionBench", "ai-ml-playground"]
      }
    ],
    "systems & infra": [
      {
        name: "FastAPI",
        used: "Low-latency inference, ANPR ingestion and telemetry APIs in <b>CrossSight</b> and <b>CrossFlow + XtraFlow</b>.",
        projects: ["CrossSight", "CrossFlow + XtraFlow"]
      },
      {
        name: "Next.js",
        used: "Operator GIS map dashboard, camera health wall and trajectory explorer in <b>CrossSight</b>.",
        projects: ["CrossSight"]
      },
      {
        name: "ClickHouse",
        used: "High-throughput columnar analytics over plate reads and corridor flow metrics in <b>CrossSight</b>.",
        projects: ["CrossSight"]
      },
      {
        name: "PostGIS",
        used: "Geospatial camera topology, corridor geofences and multi-camera path reconstruction in <b>CrossSight</b>.",
        projects: ["CrossSight"]
      },
      {
        name: "SUMO",
        used: "Microscopic urban traffic simulation for idle-fuel-weighted adaptive signal control in <b>CrossFlow + XtraFlow</b>.",
        projects: ["CrossFlow + XtraFlow"]
      },
      {
        name: "Docker & Linux",
        used: "Reproducible multi-service stacks in <b>CrossSight</b>, distributed training farms in <b>DHAV-Hy</b>, and C++ toolchains.",
        projects: ["DHAV-Hy", "CrossSight", "CortexCPP"]
      }
    ]
  }
};
