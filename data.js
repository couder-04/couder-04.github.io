/* ============================================================
   data.js: edit this file to update the site.
   Add a project? Push an object into `featured` or `lab`.
   Everything else (lists, palette, agent mode) updates itself.
   ============================================================ */

window.SITE = {
  profile: {
    name: "Parth Tomar",
    first: "PARTH",
    last: "TOMAR",
    handle: "couder-04",
    role: "trains neural nets, builds things from scratch",
    location: "New Delhi, India",
    school: "CS @ IIT Patna",
    email: "parth04pt@gmail.com",
    bio: [
      "cs undergrad at <strong>iit patna</strong>. i mostly work on deep learning, computer vision and systems, and i usually build things from scratch to see how they work underneath.",
      "lately: a c++ deep learning library with its own tensor runtime, city-scale traffic intelligence, and harnesses that catch vision-language models making things up."
    ],
    links: {
      github: "https://github.com/couder-04",
      linkedin: "https://www.linkedin.com/in/parth-tomar-88b648298/",
      codeforces: "https://codeforces.com/profile/couder",
      resume: "https://drive.google.com/file/d/1YVgRysO-1A9xkLi3WpDnNoOQrYjPOfuO/view?usp=sharing"
    }
  },

  // short "▸" lines in the hero
  highlights: [
    "Writing <b>CortexCPP</b>, a deep learning library in C++17 with a custom tensor runtime",
    "Building <b>CrossSight</b>, city-wide ANPR + trajectory tracking for Indian roads",
    "Measuring VLM hallucination with scene graphs in <b>truthvis</b>",
    "B.Tech CS @ <b>IIT Patna</b>, 2025–"
  ],

  // big numbered list: your best work
  featured: [
    {
      title: "CortexCPP",
      repo: "couder-04/CortexCPP",
      year: "2026",
      status: "active",
      cat: "systems",
      tags: ["C++17", "Tensor runtime", "CNNs", "Autograd"],
      blurb: "A deep learning framework written from scratch in C++. It has its own tensor runtime, dynamic network and CNN construction, shape inference, architecture checks, model analysis, and full end-to-end training."
    },
    {
      title: "CrossSight",
      repo: "couder-04/CrossSight",
      year: "2026",
      status: "active",
      cat: "vision",
      tags: ["YOLO", "OCR", "FastAPI", "Next.js", "ClickHouse", "PostGIS"],
      blurb: "City-wide ANPR platform for Indian plates. It handles plate OCR, rebuilds vehicle trajectories across cameras, runs traffic analytics and real-time alerts, and shows it all on a GIS control-room dashboard."
    },
    {
      title: "CrossFlow + XtraFlow",
      repo: "couder-04/CrossFlow",
      extra: "couder-04/XtraFlow",
      year: "2026",
      status: "research",
      cat: "ml",
      tags: ["SUMO", "YOLO", "Signal control", "Benchmarks"],
      blurb: "Fuel-aware adaptive traffic signals. Intersection pressure is weighted by the idle-fuel class of the vehicles waiting, checked against locked SUMO benchmarks, and fed by YOLO-based CCTV sensing."
    },
    {
      title: "truthvis",
      repo: "couder-04/truthvis",
      year: "2026",
      status: "hackathon",
      cat: "ml",
      tags: ["VLMs", "Scene graphs", "Evaluation"],
      blurb: "A harness for catching VLM hallucination. It builds synthetic visual questions whose answers are known before any model sees the image, verifies them twice, and adds a no-image control. Built for the Innodata AI Hackathon."
    },
    {
      title: "AMU_EMU",
      repo: "couder-04/AMU_EMU",
      year: "2026",
      status: "done",
      cat: "systems",
      tags: ["C++11", "Assembler", "Emulator", "ISA"],
      blurb: "A two-pass assembler and cycle-accurate emulator for a custom processor ISA, written in dependency-free C++11."
    },
    {
      title: "circuit-vault",
      repo: "couder-04/circuit-vault",
      year: "2026",
      status: "tool",
      cat: "tools",
      tags: ["Python", "CLI", "Logisim", "Git"],
      blurb: "Version, protect and generate Logisim .circ circuits. It supports per-circuit finals, Git sync and import, and can build a circuit from a prompt."
    },
    {
      title: "NeuralAuth",
      repo: "couder-04/NeuralAuth",
      year: "2026",
      status: "done",
      cat: "ml",
      tags: ["PyTorch", "Multi-task", "Biometrics", "XAI"],
      blurb: "Multi-task deep learning for adaptive transaction authentication. It combines trust estimation, risk prediction, behavioral biometrics and explainable, policy-aware decisions."
    },
    {
      title: "nemo",
      repo: "couder-04/nemo",
      year: "2026",
      status: "contrib",
      cat: "tools",
      tags: ["SQLite FTS5", "Agents", "Memory"],
      blurb: "A local memory engine for agents and humans that cites its sources. Nemo never forgets."
    }
  ],

  // smaller cards: experiments, benchmarks, side quests
  lab: [
    { title: "ModelShrinker", repo: "couder-04/Hello-FOSS-26_ModelShrinker", cat: "ml", tags: ["PyTorch", "Pruning", "Quantization"], blurb: "Pruning + quantization toolkit with latency / FLOPs targets." },
    { title: "Mono3DBench", repo: "couder-04/Mono3DBench", cat: "vision", tags: ["3D detection", "Benchmark"], blurb: "Monocular 3D detection vs geometric cuboid estimation, under one unified eval." },
    { title: "GeoVision", repo: "couder-04/GeoVision", cat: "vision", tags: ["Satellite", "Change detection"], blurb: "Land-use classification, explanations, similar-region retrieval and change detection." },
    { title: "VisionBench", repo: "couder-04/VisionBench", cat: "vision", tags: ["ResNet", "EfficientNet", "ViT"], blurb: "Six architectures, from logistic regression to ViT-Base, on the same task." },
    { title: "NeuroSketch", repo: "couder-04/NeuroSketch", cat: "ml", tags: ["NumPy only", "MNIST"], blurb: "Neural net training in pure NumPy, plus an interactive digit canvas." },
    { title: "mario-game", repo: "couder-04/mario-game", cat: "ml", tags: ["Neuroevolution", "JS"], blurb: "Mario played by networks that evolve through natural selection. No backprop." },
    { title: "RepoRelic", repo: "couder-04/RepoRelic", cat: "tools", tags: ["LLMs", "Static analysis"], blurb: "Automated repository architecture + dependency analyzer." },
    { title: "TranscriptMind", repo: "couder-04/TranscriptMind", cat: "ml", tags: ["BART", "PEGASUS", "T5"], blurb: "Long transcript summarization compared across TextRank, BART, PEGASUS and T5." },
    { title: "Drive_auth_edge", repo: "couder-04/Drive_auth_edge", cat: "systems", tags: ["Crypto", "Edge"], blurb: "Offline-capable, secure transaction pipeline for in-car payments." },
    { title: "UNIHELP", repo: "couder-04/UNIHELP", cat: "tools", tags: ["Agents", "A2A"], blurb: "Agent-first campus operations platform. One A2A interface, multi-campus." },
    { title: "comfortos", repo: "couder-04/comfortos", cat: "systems", tags: ["Edge", "Control"], blurb: "Finds the lowest ceiling-fan speed that still keeps you thermally comfortable." },
    { title: "ai-ml-playground", repo: "couder-04/ai-ml-playground", cat: "ml", tags: ["Streamlit", "Learning"], blurb: "Interactive playground covering classical ML, CV, GenAI and tooling." }
  ],

  stack: {
    languages: ["Python", "C++", "TypeScript", "SQL", "JavaScript"],
    "ml / vision": ["PyTorch", "NumPy", "OpenCV", "YOLO", "Transformers", "scikit-learn"],
    "backend / sim": ["FastAPI", "Next.js", "ClickHouse", "PostGIS", "SUMO", "SQLite"],
    tooling: ["Docker", "Git", "Linux", "Jupyter"]
  }
};
