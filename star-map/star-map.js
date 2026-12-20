(function () {
  "use strict";

  var THREE = window.THREE;
  var sceneEl = document.getElementById("scene");
  var canvas = document.getElementById("star-canvas");
  var labelsEl = document.getElementById("labels");
  var panelEl = document.getElementById("panel");
  var hoverTipEl = document.getElementById("hover-tip");
  var hudBack = document.getElementById("hud-back");
  var hudCrumb = document.getElementById("hud-crumb");
  var panelReopen = document.getElementById("panel-reopen");
  var constellationBar = document.getElementById("constellation-bar");
  var loadingEl = document.getElementById("loading");
  var fallbackEl = document.getElementById("webgl-fallback");
  var announcer = document.getElementById("announcer");
  var sceneHint = document.getElementById("scene-hint");

  if (!THREE) {
    showFallback();
    return;
  }

  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reducedMotion = reducedMotionQuery.matches;

  var TAG_LABELS = {
    "greenfield-to-production": "Greenfield \u2192 Production",
    "reliability-observability": "Reliability & Observability",
    "ai-assisted-delivery": "AI-Assisted Delivery",
    "healthcare-payments": "Healthcare Payments Depth"
  };

  var TAG_COLORS = {
    "greenfield-to-production": "#5eea7a",
    "reliability-observability": "#38bdf8",
    "ai-assisted-delivery": "#f472b6",
    "healthcare-payments": "#fbbf24"
  };

  var GALAXY_DATA = [
    {
      id: "chicken",
      name: "The Chicken API",
      mobileName: "Chicken API",
      color: "#fbbf24",
      color2: "#f97316",
      shape: "spiral",
      seed: 1.2,
      spinSpeed: 0.065,
      tilt: { x: 0.18, y: -0.28, z: 0.1 },
      description:
        "Open-source, AI-driven data platform for chicken breeds and individual bird tracking - automated research agents that discover, filter, and publish validated breed data.",
      links: [
        {
          label: "VISIT",
          href: "https://chickenapi.com",
          aria: "Visit The Chicken API website (opens in new tab)"
        },
        {
          label: "SOURCE",
          href: "https://github.com/qWeX23/chicken-api",
          aria: "View The Chicken API source code on GitHub (opens in new tab)"
        }
      ],
      stars: [
        {
          id: "chicken-1",
          text: "Automated research agents that discover, filter, validate, and publish breed data",
          weight: 1.15,
          tags: ["greenfield-to-production", "ai-assisted-delivery"]
        },
        {
          id: "chicken-2",
          text: "Individual bird identity records, not just static breed metadata",
          weight: 0.95,
          tags: ["greenfield-to-production"]
        },
        {
          id: "chicken-3",
          text: "Kotlin / Spring Boot backend, designed as a public API",
          weight: 1.0,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "chicken-4",
          text: "KOOG agent framework with Ollama as the LLM inference layer",
          weight: 1.0,
          tags: ["ai-assisted-delivery"]
        },
        {
          id: "chicken-5",
          text: "Dockerized deployment on Render, fully open source",
          weight: 0.85,
          tags: ["reliability-observability", "greenfield-to-production"]
        }
      ]
    },
    {
      id: "valeria",
      name: "Valeria: Card Kingdoms Score Card",
      mobileName: "Valeria Score Card",
      color: "#f472b6",
      color2: "#a855f7",
      shape: "ring",
      seed: 2.4,
      spinSpeed: 0.048,
      tilt: { x: 0.42, y: 0.26, z: -0.15 },
      description: "Score tracker for Valeria: Card Kingdoms with Duke selection and live scoring.",
      links: [
        {
          label: "VISIT",
          href: "https://qwex.co/symmetrical-robot/",
          aria: "Visit Valeria: Card Kingdoms Score Card website (opens in new tab)"
        },
        {
          label: "SOURCE",
          href: "https://github.com/qWeX23/symmetrical-robot",
          aria: "View Valeria score card source code on GitHub (opens in new tab)"
        }
      ],
      stars: [
        {
          id: "valeria-1",
          text: "Duke selector with portrait art and rule-accurate scoring",
          weight: 1.1,
          tags: ["greenfield-to-production"]
        },
        {
          id: "valeria-2",
          text: "Quick +/- counters for resources, monsters, and domain points",
          weight: 0.85,
          tags: ["greenfield-to-production"]
        },
        {
          id: "valeria-3",
          text: "Live total score updates for endgame scoring",
          weight: 0.95,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "valeria-4",
          text: "Built for fast tabletop use on mobile",
          weight: 1.0,
          tags: ["greenfield-to-production"]
        },
        {
          id: "valeria-5",
          text: "React (Create React App) frontend",
          weight: 0.85,
          tags: ["greenfield-to-production"]
        },
        {
          id: "valeria-6",
          text: "Custom Duke scoring engine",
          weight: 1.05,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "valeria-7",
          text: "Asset-driven UI with game artwork",
          weight: 0.85,
          tags: ["greenfield-to-production"]
        },
        {
          id: "valeria-8",
          text: "Deployed on GitHub Pages",
          weight: 0.8,
          tags: ["reliability-observability"]
        }
      ]
    },
    {
      id: "tanks",
      name: "Tanks",
      mobileName: "Tanks",
      color: "#5eea7a",
      color2: "#2dd4bf",
      shape: "oval",
      seed: 3.6,
      spinSpeed: 0.056,
      tilt: { x: -0.22, y: 0.32, z: 0.12 },
      description: "A command center for running AI-driven tank battles.",
      links: [
        {
          label: "VISIT",
          href: "https://tanks.qwex.co/",
          aria: "Visit Tanks website (opens in new tab)"
        }
      ],
      stars: [
        {
          id: "tanks-1",
          text: "Configure Red/Blue commanders with scripted archetypes or LLM-driven strategies",
          weight: 1.15,
          tags: ["ai-assisted-delivery", "greenfield-to-production"]
        },
        {
          id: "tanks-2",
          text: "Live battle runs with manual and AI control options",
          weight: 1.1,
          tags: ["ai-assisted-delivery", "greenfield-to-production"]
        },
        {
          id: "tanks-3",
          text: "Battle history with detailed match records",
          weight: 0.95,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "tanks-4",
          text: "Strategy guide with unit roles, tactics, and balance tables",
          weight: 0.95,
          tags: ["greenfield-to-production"]
        },
        {
          id: "tanks-5",
          text: "HTML5 canvas single-page battle view with custom multi-layer rendering",
          weight: 1.0,
          tags: ["greenfield-to-production"]
        },
        {
          id: "tanks-6",
          text: "Server-rendered pages for setup, guide, and history",
          weight: 0.9,
          tags: ["reliability-observability"]
        },
        {
          id: "tanks-7",
          text: "TypeScript engine and API running on Bun",
          weight: 1.0,
          tags: ["greenfield-to-production"]
        },
        {
          id: "tanks-8",
          text: "LLM-driven commanders via Ollama",
          weight: 1.05,
          tags: ["ai-assisted-delivery"]
        },
        {
          id: "tanks-9",
          text: "SQLite for battle storage",
          weight: 0.85,
          tags: ["reliability-observability"]
        },
        {
          id: "tanks-10",
          text: "Self-hosted behind Cloudflare Tunnel",
          weight: 0.85,
          tags: ["reliability-observability"]
        }
      ]
    },
    {
      id: "music",
      name: "Music Link Swap",
      mobileName: "Music Link Swap",
      color: "#38bdf8",
      color2: "#818cf8",
      shape: "binary",
      seed: 4.8,
      spinSpeed: 0.06,
      tilt: { x: 0.24, y: -0.18, z: -0.1 },
      description: "Convert music links between streaming services.",
      links: [
        {
          label: "VISIT",
          href: "https://music-link-swap.qwex.co/",
          aria: "Visit Music Link Swap website (opens in new tab)"
        }
      ],
      stars: [
        {
          id: "music-1",
          text: "Dead simple app to swap between Spotify and Apple Music",
          weight: 1.1,
          tags: ["greenfield-to-production"]
        },
        {
          id: "music-2",
          text: "Convert links from service to service quickly and easily",
          weight: 1.0,
          tags: ["greenfield-to-production"]
        },
        {
          id: "music-3",
          text: "Clean, shareable URLs for sending to friends",
          weight: 0.95,
          tags: ["greenfield-to-production"]
        },
        {
          id: "music-4",
          text: "Go backend API serving HTML and JSON",
          weight: 0.95,
          tags: ["reliability-observability", "greenfield-to-production"]
        },
        {
          id: "music-5",
          text: "HTMX frontend for partial page updates",
          weight: 0.85,
          tags: ["greenfield-to-production"]
        },
        {
          id: "music-6",
          text: "Custom Spotify/Apple Music link resolver",
          weight: 1.05,
          tags: ["reliability-observability"]
        },
        {
          id: "music-7",
          text: "Self-hosted behind Cloudflare Tunnel",
          weight: 0.85,
          tags: ["reliability-observability"]
        }
      ]
    },
    {
      id: "aiffl",
      name: "AIFFL: AI Fantasy Football League",
      mobileName: "AIFFL",
      color: "#c084fc",
      color2: "#6366f1",
      shape: "ripple",
      seed: 6.0,
      spinSpeed: 0.052,
      tilt: { x: 0.3, y: -0.22, z: 0.14 },
      description:
        "AI-run fantasy football league where all 12 team managers are LLM agents, simulating a full NFL season with a live spectator UI.",
      links: [
        {
          label: "VISIT",
          href: "https://aiffl.qwex.co/",
          aria: "Visit AIFFL website (opens in new tab)"
        }
      ],
      stars: [
        {
          id: "aiffl-1",
          text: "12 LLM team managers with distinct personalities draft, set lineups, claim waivers, and trade through a constrained tool interface",
          weight: 1.2,
          tags: ["ai-assisted-delivery", "greenfield-to-production"]
        },
        {
          id: "aiffl-2",
          text: "Full fantasy season engine: snake draft, weekly matchups, waivers, trades, playoffs, and live standings",
          weight: 1.1,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "aiffl-3",
          text: "Automated weekly scheduling and nflverse stats ingestion to score matchups",
          weight: 1.0,
          tags: ["reliability-observability"]
        },
        {
          id: "aiffl-4",
          text: "Public spectator dashboard surfacing standings, matchups, transactions, agent rationale, and league feed",
          weight: 1.05,
          tags: ["ai-assisted-delivery", "greenfield-to-production"]
        },
        {
          id: "aiffl-5",
          text: "Kotlin / Spring Boot backend with PostgreSQL and Flyway migrations",
          weight: 0.95,
          tags: ["greenfield-to-production", "reliability-observability"]
        },
        {
          id: "aiffl-6",
          text: "Thymeleaf + HTMX + Alpine.js frontend",
          weight: 0.85,
          tags: ["greenfield-to-production"]
        },
        {
          id: "aiffl-7",
          text: "Python data ingestion pipeline using nflverse data",
          weight: 0.9,
          tags: ["reliability-observability"]
        },
        {
          id: "aiffl-8",
          text: "LLM agents via an OpenAI-compatible gateway with validated tool calls",
          weight: 1.0,
          tags: ["ai-assisted-delivery"]
        },
        {
          id: "aiffl-9",
          text: "Self-hosted behind Cloudflare Tunnel",
          weight: 0.85,
          tags: ["reliability-observability"]
        }
      ]
    }
  ];

  var EXPERIENCE_DATA = [
    {
      id: "exp-paytient",
      company: "Paytient",
      title: "Senior Software Engineer (Remote)",
      dates: "Mar 2024 \u2013 Present",
      years: 2.8,
      current: true,
      color: "#5eea7a",
      orbit: 1.1,
      angle: 0.45,
      speed: 0.024,
      description:
        "Backend systems for claims, billing, and member cost-share at a healthcare payments platform. Java/Kotlin on Spring Boot, Postgres, AWS ECS. Greenfield work from zero to production in a HIPAA-regulated, high-volume financial domain. Promoted from Software Engineer II.",
      tags: ["healthcare-payments", "greenfield-to-production", "reliability-observability"]
    },
    {
      id: "exp-myndshft",
      company: "Myndshft",
      title: "Senior Software Engineer (Remote)",
      dates: "Nov 2023 \u2013 Feb 2024",
      years: 0.3,
      current: false,
      color: "#38bdf8",
      orbit: 1.5,
      angle: 2.35,
      speed: 0.021,
      description:
        "Healthcare workflow automation, including portal submission capabilities. Kotlin, Spring Boot, Postgres, Kubernetes, GCP; cross-functional technical planning.",
      tags: ["healthcare-payments"]
    },
    {
      id: "exp-cigna",
      company: "Cigna / MDLive",
      title: "Senior Software Engineer, Contract (Remote)",
      dates: "Mar \u2013 Nov 2023",
      years: 0.7,
      current: false,
      color: "#818cf8",
      orbit: 1.9,
      angle: 4.15,
      speed: 0.018,
      description:
        "FHIR data-sync proof of concept between a legacy Rails monolith and a FHIR server. Go/Gin APIs, Kubernetes, HL7 FHIR appointment-booking integrations.",
      tags: ["healthcare-payments", "reliability-observability"]
    },
    {
      id: "exp-jumpcloud",
      company: "JumpCloud",
      title: "Software Engineer (Remote)",
      dates: "Aug 2021 \u2013 Jan 2023",
      years: 1.4,
      current: false,
      color: "#f472b6",
      orbit: 2.3,
      angle: 1.25,
      speed: 0.016,
      description:
        "Go CLIs and Terraform/CI templating that cut new microservice setup from months to days. CircleCI automation generating PRs across 50+ repositories. Developer office hours for an organization of roughly 400 engineers.",
      tags: ["reliability-observability"]
    },
    {
      id: "exp-actigraph",
      company: "ActiGraph",
      title: "Software Engineer (Pensacola, FL)",
      dates: "Apr 2018 \u2013 Aug 2021",
      years: 3.4,
      current: false,
      color: "#fbbf24",
      orbit: 2.7,
      angle: 3.45,
      speed: 0.014,
      description:
        "C#/Azure data-processing for clinical-trial wearables - terabytes of batch uploads across hundreds of studies. Defined SLIs and built job-monitoring dashboards for scaling and incident response.",
      tags: ["reliability-observability"]
    },
    {
      id: "exp-cgi",
      company: "CGI",
      title: "Software Engineer / Consultant (Mobile, AL)",
      dates: "Apr 2016 \u2013 Apr 2018",
      years: 2.0,
      current: false,
      color: "#fb923c",
      orbit: 3.1,
      angle: 5.45,
      speed: 0.012,
      description:
        "Enterprise software for insurance and healthcare clients. C# features and SQL/ETL workflows for EHR, billing, and financial reporting systems.",
      tags: ["healthcare-payments", "reliability-observability"]
    }
  ];

  var CONSTELLATION_DATA = [
    {
      id: "greenfield-to-production",
      shortLabel: "GREENFIELD",
      name: "Greenfield \u2192 Production",
      color: "#5eea7a",
      description: "Shipping greenfield systems from zero to production.",
      nodes: ["exp-paytient", "chicken-1", "tanks-2", "aiffl-2", "music-1", "valeria-4"]
    },
    {
      id: "reliability-observability",
      shortLabel: "RELIABILITY",
      name: "Reliability & Observability",
      color: "#38bdf8",
      description: "Operating, observing, and keeping systems dependable.",
      nodes: ["valeria-8", "chicken-5", "exp-actigraph", "aiffl-7", "tanks-10", "music-7"]
    },
    {
      id: "ai-assisted-delivery",
      shortLabel: "AI DELIVERY",
      name: "AI-Assisted Delivery",
      color: "#f472b6",
      description: "Building with LLM-driven agents and commanders.",
      nodes: ["chicken-1", "chicken-4", "aiffl-1", "aiffl-8", "tanks-1", "tanks-8"]
    },
    {
      id: "healthcare-payments",
      shortLabel: "HEALTHCARE",
      name: "Healthcare Payments Depth",
      color: "#fbbf24",
      description: "Healthcare payments, claims, and clinical-data systems.",
      nodes: ["exp-paytient", "exp-myndshft", "exp-cigna", "exp-cgi"]
    }
  ];

  var LAYOUT_DESKTOP = {
    mobile: false,
    compact: false,
    galaxyScale: 1,
    galaxies: {
      chicken: [-6.2, 2.0, 0.2],
      valeria: [-2.7, -2.1, 0.8],
      tanks: [2.7, -2.1, -0.4],
      music: [6.2, 1.8, 0.4],
      aiffl: [0, -3.8, 0.25]
    },
    experience: [0, 4.05, -1.1],
    experienceScale: 0.82,
    overviewTarget: [0, 0.2, 0],
    overviewHalfWidth: 11.8,
    overviewMinRadius: 17.2,
    focusGalaxyRadius: 4.4,
    focusExperienceRadius: 6.2,
    panelShiftX: 0.72,
    panelShiftY: 0
  };

  var LAYOUT_MOBILE = {
    mobile: true,
    compact: false,
    galaxyScale: 1,
    galaxies: {
      chicken: [-2.25, 2.5, 0],
      valeria: [-2.25, -0.4, 0.4],
      tanks: [2.25, -0.4, -0.3],
      music: [2.25, 2.5, 0.2],
      aiffl: [0, -3.05, 0.2]
    },
    experience: [0, 5.25, -0.8],
    experienceScale: 0.5,
    overviewTarget: [0, 1.5, 0],
    overviewHalfWidth: 4.4,
    overviewMinRadius: 18.5,
    focusGalaxyRadius: 6.3,
    focusExperienceRadius: 8.4,
    panelShiftX: 0,
    panelShiftY: 1.1
  };

  var LAYOUT_MOBILE_COMPACT = {
    mobile: true,
    compact: true,
    galaxyScale: 0.72,
    galaxies: {
      chicken: [-2.45, 2.05, 0],
      valeria: [-2.45, -0.95, 0.4],
      tanks: [2.45, -0.95, -0.3],
      music: [2.45, 2.05, 0.2],
      aiffl: [0, -3.9, 0.2]
    },
    experience: [0, 4.55, -0.8],
    experienceScale: 0.4,
    overviewTarget: [0, 1.25, 0],
    overviewHalfWidth: 4.4,
    overviewMinRadius: 21.5,
    focusGalaxyRadius: 5.6,
    focusExperienceRadius: 7.6,
    panelShiftX: 0,
    panelShiftY: 1.1
  };

  var state = {
    mode: "overview",
    focusId: null,
    activeConstellation: null,
    selectedStar: null,
    selectedPlanet: null,
    panelClosed: false,
    transitioning: false,
    transition: null,
    blend: 0,
    theta: 0,
    phi: 1.32,
    radius: 17.5,
    target: new THREE.Vector3(0, 0.8, 0),
    interacted: false,
    lastInteraction: 0,
    lastOriginButton: null,
    time: 0,
    lastNow: 0,
    renderTime: 0
  };

  var view = {
    width: 1,
    height: 1,
    aspect: 1,
    layout: LAYOUT_DESKTOP,
    isMobile: false
  };

  var renderer;
  var scene;
  var camera;
  var glowTexture;
  var bgGroup;
  var bgCloud;
  var experienceGroup;
  var sunMesh;
  var sunGlow;
  var orbitMaterials = [];
  var planetEntities = {};
  var galaxyEntities = {};
  var starLookup = {};
  var allStarEntries = [];
  var markerEntries = [];
  var markerCloud;
  var selectionGlow;
  var constellationEntities = {};
  var pointMaterials = [];
  var tmpVecA = new THREE.Vector3();
  var tmpVecB = new THREE.Vector3();
  var tmpVecC = new THREE.Vector3();
  var tmpVecD = new THREE.Vector3();

  function shouldUseMobileLayout() {
    return window.innerWidth < 860 && window.innerHeight > window.innerWidth * 0.9;
  }

  function showFallback() {
    if (loadingEl) {
      loadingEl.classList.add("is-hidden");
      loadingEl.hidden = true;
    }
    if (fallbackEl) {
      fallbackEl.hidden = false;
    }
    if (sceneEl) {
      sceneEl.classList.add("is-fallback");
    }
  }

  function mulberry32(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6d2b79f5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gauss(rng) {
    var u = 1 - rng();
    var v = rng();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function shortestAngle(from, to) {
    var d = to - from;
    return Math.atan2(Math.sin(d), Math.cos(d));
  }

  function setBodyMode(mode) {
    document.body.classList.toggle("mode-focus", mode === "overview" ? false : true);
    document.body.classList.toggle("mode-galaxy", mode === "galaxy");
    document.body.classList.toggle("mode-experience", mode === "experience");
  }

  function announce(message) {
    if (!announcer) {
      return;
    }
    announcer.textContent = "";
    window.setTimeout(function () {
      announcer.textContent = message;
    }, 30);
  }

  /* ---------- Textures and point materials ---------- */

  function createGlowTexture() {
    var size = 64;
    var c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    var ctx = c.getContext("2d");
    var g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.16, "rgba(255,255,255,0.92)");
    g.addColorStop(0.38, "rgba(255,255,255,0.34)");
    g.addColorStop(0.68, "rgba(255,255,255,0.08)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    var tex = new THREE.CanvasTexture(c);
    return tex;
  }

  var POINT_VERTEX_SHADER = [
    "attribute float aSize;",
    "attribute float aPhase;",
    "attribute float aAlpha;",
    "attribute vec3 aColor;",
    "uniform float uTime;",
    "uniform float uPixelRatio;",
    "uniform float uPointScale;",
    "uniform float uTwinkle;",
    "uniform float uOpacity;",
    "varying vec3 vColor;",
    "varying float vAlpha;",
    "void main() {",
    "  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);",
    "  gl_Position = projectionMatrix * mvPosition;",
    "  float tw = 1.0 + uTwinkle * sin(uTime * 1.7 + aPhase);",
    "  float pulse = 0.94 + 0.06 * sin(uTime * 0.9 + aPhase * 0.5);",
    "  gl_PointSize = aSize * uPixelRatio * (uPointScale / max(0.6, -mvPosition.z)) * mix(0.92, 1.08, pulse);",
    "  vColor = aColor;",
    "  vAlpha = aAlpha * uOpacity * clamp(tw, 0.4, 1.4);",
    "}"
  ].join("\n");

  var POINT_FRAGMENT_SHADER = [
    "uniform sampler2D uMap;",
    "varying vec3 vColor;",
    "varying float vAlpha;",
    "void main() {",
    "  vec4 tex = texture2D(uMap, gl_PointCoord);",
    "  float strength = tex.a * vAlpha;",
    "  if (strength < 0.008) discard;",
    "  gl_FragColor = vec4(vColor * strength, 1.0);",
    "  #include <colorspace_fragment>",
    "}"
  ].join("\n");

  function makePointMaterial(pointScale, twinkle, opacity) {
    var mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: 1 },
        uPointScale: { value: pointScale },
        uTwinkle: { value: twinkle },
        uOpacity: { value: opacity === undefined ? 1 : opacity },
        uMap: { value: glowTexture }
      },
      vertexShader: POINT_VERTEX_SHADER,
      fragmentShader: POINT_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending
    });
    pointMaterials.push(mat);
    return mat;
  }

  function makeCloud(positions, colors, sizes, phases, alphas, pointScale, twinkle, opacity) {
    var geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute("aColor", new THREE.Float32BufferAttribute(colors, 3));
    geom.setAttribute("aSize", new THREE.Float32BufferAttribute(sizes, 1));
    geom.setAttribute("aPhase", new THREE.Float32BufferAttribute(phases, 1));
    geom.setAttribute("aAlpha", new THREE.Float32BufferAttribute(alphas, 1));
    var mat = makePointMaterial(pointScale, twinkle, opacity);
    var points = new THREE.Points(geom, mat);
    points.frustumCulled = false;
    return {
      points: points,
      geometry: geom,
      material: mat
    };
  }

  function makeSpriteGlow(colorHex, opacity, scale) {
    var mat = new THREE.SpriteMaterial({
      map: glowTexture,
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    var sprite = new THREE.Sprite(mat);
    sprite.scale.set(scale, scale, 1);
    sprite.frustumCulled = false;
    return sprite;
  }

  /* ---------- Scene construction ---------- */

  function initScene() {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
    renderer.setClearColor(0x050806, 1);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(50, 1, 0.1, 420);

    glowTexture = createGlowTexture();

    buildBackground();
    buildGalaxies();
    buildExperience();
    buildOverviewMarkers();
    buildConstellationLines();
    buildSelectionGlow();
    buildLabels();
    buildConstellationBar();
    bindUi();
    resize();
    applyLayout(false);
    state.theta = view.layout.mobile ? 0.02 : 0;
    state.phi = 1.32;
    setViewToOverviewInstant();
    updateStarAlphas();
    updateUiForMode();
    showLabelsForMode();
    applyCamera();
    scene.updateMatrixWorld(true);
    updateOverlayPositions();
    renderer.render(scene, camera);
  }

  function buildBackground() {
    var rng = mulberry32(42);
    var count = shouldUseMobileLayout() ? 850 : 1400;
    var positions = [];
    var colors = [];
    var sizes = [];
    var phases = [];
    var alphas = [];
    var tintA = new THREE.Color("#bfe8ff");
    var tintB = new THREE.Color("#fff2c8");
    var tintC = new THREE.Color("#b8ffcf");
    var white = new THREE.Color("#ffffff");
    for (var i = 0; i < count; i++) {
      var u = rng() * 2 - 1;
      var theta = rng() * Math.PI * 2;
      var r = 68 + rng() * 56;
      var s = Math.sqrt(1 - u * u);
      positions.push(Math.cos(theta) * s * r, u * r, Math.sin(theta) * s * r);
      var col = white.clone();
      var pick = rng();
      if (pick < 0.18) {
        col.lerp(tintA, rng() * 0.55);
      } else if (pick < 0.32) {
        col.lerp(tintB, rng() * 0.45);
      } else if (pick < 0.46) {
        col.lerp(tintC, rng() * 0.4);
      }
      col.multiplyScalar(0.55 + rng() * 0.55);
      colors.push(col.r, col.g, col.b);
      sizes.push(0.5 + rng() * 0.85);
      phases.push(rng() * Math.PI * 2);
      alphas.push(0.4 + rng() * 0.55);
    }
    bgCloud = makeCloud(positions, colors, sizes, phases, alphas, 235, 0.3, 1);
    bgGroup = new THREE.Group();
    bgGroup.add(bgCloud.points);
    scene.add(bgGroup);
  }

  function generateGalaxyDust(shape, rng, count) {
    var positions = [];
    var colors = [];
    var sizes = [];
    var phases = [];
    var alphas = [];
    var g = generateGalaxyDust.currentGalaxy;
    var colA = new THREE.Color(g.color);
    var colB = new THREE.Color(g.color2);
    var white = new THREE.Color("#ffffff");
    var col = new THREE.Color();
    for (var i = 0; i < count; i++) {
      var x;
      var y;
      var z;
      var t = rng();
      if (shape === "spiral") {
        var arms = 3;
        var td = Math.pow(rng(), 0.62);
        var rr = 0.1 + 1.18 * td;
        var arm = Math.floor(rng() * arms);
        var ang = arm * ((Math.PI * 2) / arms) + td * 3.5 + gauss(rng) * 0.28;
        x = Math.cos(ang) * rr;
        y = Math.sin(ang) * rr * 0.82;
        z = gauss(rng) * 0.045 + 0.04 * Math.sin(ang * 2);
      } else if (shape === "ring") {
        var u = rng();
        if (u < 0.58) {
          var ringR = 0.78 + rng() * 0.34;
          var ringAng = rng() * Math.PI * 2;
          x = Math.cos(ringAng) * ringR;
          y = Math.sin(ringAng) * ringR * 0.72;
          z = gauss(rng) * 0.045;
        } else if (u < 0.86) {
          x = (rng() * 2 - 1) * 0.68;
          y = gauss(rng) * 0.1;
          z = gauss(rng) * 0.05;
        } else {
          var coreR = Math.sqrt(rng()) * 0.45;
          var coreAng = rng() * Math.PI * 2;
          x = Math.cos(coreAng) * coreR;
          y = Math.sin(coreAng) * coreR;
          z = gauss(rng) * 0.04;
        }
      } else if (shape === "oval") {
        var ovalR = Math.pow(rng(), 0.55) * 1.22;
        var ovalAng = rng() * Math.PI * 2 + 0.8 * Math.log(ovalR + 0.15);
        x = Math.cos(ovalAng) * ovalR * 1.12;
        y = Math.sin(ovalAng) * ovalR * 0.7;
        z = gauss(rng) * 0.055 + 0.04 * Math.sin(ovalAng * 3);
      } else if (shape === "ripple") {
        var band = rng();
        if (band < 0.32) {
          var discR = Math.pow(rng(), 0.7) * 0.62;
          var discAng = rng() * Math.PI * 2;
          x = Math.cos(discAng) * discR * 1.08;
          y = Math.sin(discAng) * discR * 0.76;
          z = gauss(rng) * 0.055;
        } else if (band < 0.74) {
          var lensR = 0.82 + gauss(rng) * 0.09;
          var lensAng = rng() * Math.PI * 2;
          x = Math.cos(lensAng) * lensR * 1.12;
          y = Math.sin(lensAng) * lensR * 0.68;
          z = gauss(rng) * 0.045;
        } else {
          var rippleR = 1.05 + rng() * 0.18;
          var rippleAng = rng() * Math.PI * 2;
          x = Math.cos(rippleAng) * rippleR * 1.04;
          y = Math.sin(rippleAng) * rippleR * 0.74;
          z = gauss(rng) * 0.04 + 0.03 * Math.sin(rippleAng * 4);
        }
      } else {
        if (rng() < 0.6) {
          var center = rng() < 0.5 ? -1 : 1;
          var cx = center * 0.42;
          var cy = center * 0.05;
          var binR = Math.abs(gauss(rng)) * 0.32;
          var binAng = rng() * Math.PI * 2;
          x = cx + Math.cos(binAng) * binR * 1.15;
          y = cy + Math.sin(binAng) * binR * 0.78;
          z = gauss(rng) * 0.07;
        } else {
          var streamT = rng() * 2 - 1;
          x = streamT * 0.92 + gauss(rng) * 0.08;
          y = 0.16 * Math.sin(streamT * Math.PI * 1.5) + gauss(rng) * 0.11;
          z = gauss(rng) * 0.06;
        }
      }
      positions.push(x, y, z);
      col.copy(colA).lerp(colB, rng());
      if (rng() < 0.12) {
        col.lerp(white, 0.55);
      }
      var brightness = 0.45 + rng() * 0.6;
      colors.push(col.r * brightness, col.g * brightness, col.b * brightness);
      sizes.push(1.25 + rng() * 1.9 + (rng() < 0.08 ? 1.0 : 0));
      phases.push(rng() * Math.PI * 2);
      var radialFade = 0.12 + rng() * 0.3;
      alphas.push(radialFade * (0.65 + 0.35 * (1 - Math.min(1, Math.sqrt(x * x + y * y) / 1.3))));
    }
    return { positions: positions, colors: colors, sizes: sizes, phases: phases, alphas: alphas };
  }

  function buildGalaxies() {
    var mobile = shouldUseMobileLayout();
    var dustCount = mobile ? 380 : 620;

    GALAXY_DATA.forEach(function (g, galaxyIndex) {
      var outer = new THREE.Group();
      var spin = new THREE.Group();
      outer.add(spin);

      var dustGroup = new THREE.Group();
      spin.add(dustGroup);

      var rng = mulberry32(100 + galaxyIndex * 31);
      generateGalaxyDust.currentGalaxy = g;
      var dust = generateGalaxyDust(g.shape, rng, dustCount);
      var dustCloud = makeCloud(
        dust.positions,
        dust.colors,
        dust.sizes,
        dust.phases,
        dust.alphas,
        9,
        0.22,
        1
      );
      dustGroup.add(dustCloud.points);

      var coreGlow = makeSpriteGlow(g.color, 0.34, 2.2);
      coreGlow.position.set(0, 0, 0);
      spin.add(coreGlow);

      var starCount = g.stars.length;
      var starPositions = [];
      var starColors = [];
      var starSizes = [];
      var starPhases = [];
      var starAlphas = [];
      var baseColor = new THREE.Color(g.color);
      var white = new THREE.Color("#ffffff");

      g.stars.forEach(function (star, i) {
        star.index = i;
        var angle = i * 2.399963229728653 + g.seed * 0.9;
        var frac = (i + 0.5) / starCount;
        var radius = 0.36 + 0.62 * Math.sqrt(frac);
        var sx = Math.cos(angle) * radius + 0.06 * Math.sin(i * 3.1 + g.seed);
        var sy = Math.sin(angle) * radius * 0.86 + 0.05 * Math.cos(i * 2.3 + g.seed);
        var sz = 0.2 * Math.sin(i * 1.7 + g.seed);
        star.local = new THREE.Vector3(sx, sy, sz);
        star.galaxyId = g.id;
        var col = baseColor.clone().lerp(white, 0.56 + 0.16 * ((i % 3) / 2));
        star.color = "#" + col.clone().convertLinearToSRGB().getHexString();
        starPositions.push(sx, sy, sz);
        starColors.push(col.r, col.g, col.b);
        starSizes.push(2.5 + star.weight * 2.6);
        starPhases.push(i * 1.37 + g.seed);
        starAlphas.push(1);
        starLookup[star.id] = { kind: "star", galaxy: g, star: star };
        allStarEntries.push(star);
      });

      var starCloud = makeCloud(
        starPositions,
        starColors,
        starSizes,
        starPhases,
        starAlphas,
        10.5,
        0.24,
        0
      );
      spin.add(starCloud.points);

      outer.rotation.set(g.tilt.x, g.tilt.y, g.tilt.z);
      scene.add(outer);

      galaxyEntities[g.id] = {
        data: g,
        group: outer,
        spinGroup: spin,
        dustGroup: dustGroup,
        dustCloud: dustCloud,
        starCloud: starCloud,
        coreGlow: coreGlow,
        baseCoreOpacity: 0.34,
        dustOpacity: 1,
        starOpacity: 0
      };
    });
  }

  function buildExperience() {
    experienceGroup = new THREE.Group();
    experienceGroup.rotation.set(0.55, -0.25, 0.04);
    scene.add(experienceGroup);

    var sunRadius = 0.22;
    sunMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1, 20, 14),
      new THREE.MeshBasicMaterial({ color: new THREE.Color("#fbbf24"), transparent: true, opacity: 1 })
    );
    sunMesh.scale.set(sunRadius, sunRadius, sunRadius);
    sunMesh.position.set(0, 0, 0);
    experienceGroup.add(sunMesh);

    sunGlow = makeSpriteGlow("#fbbf24", 0.62, 1.5);
    sunGlow.position.set(0, 0, 0);
    experienceGroup.add(sunGlow);

    EXPERIENCE_DATA.forEach(function (role) {
      var orbitMaterial = new THREE.LineBasicMaterial({
        color: new THREE.Color("#7f9482"),
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      orbitMaterials.push({ material: orbitMaterial, baseOpacity: 0.2 });
      var pts = [];
      var segments = 96;
      for (var i = 0; i <= segments; i++) {
        var a = (i / segments) * Math.PI * 2;
        pts.push(Math.cos(a) * role.orbit, Math.sin(a) * role.orbit, 0);
      }
      var orbitGeom = new THREE.BufferGeometry();
      orbitGeom.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
      var orbitLine = new THREE.Line(orbitGeom, orbitMaterial);
      orbitLine.frustumCulled = false;
      experienceGroup.add(orbitLine);

      var radius = 0.1 + Math.sqrt(role.years) * 0.085;
      var planetMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(role.color),
        transparent: true,
        opacity: 1
      });
      var mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), planetMat);
      mesh.scale.set(radius, radius, radius);
      mesh.position.set(Math.cos(role.angle) * role.orbit, Math.sin(role.angle) * role.orbit, 0);
      experienceGroup.add(mesh);

      var glowOpacity = role.current ? 0.9 : 0.48;
      var glow = makeSpriteGlow(role.color, glowOpacity, radius * (role.current ? 4.6 : 3.5));
      glow.position.copy(mesh.position);
      experienceGroup.add(glow);

      planetEntities[role.id] = {
        kind: "planet",
        data: role,
        mesh: mesh,
        material: planetMat,
        glow: glow,
        baseGlowOpacity: glowOpacity,
        baseMaterialOpacity: 1,
        radius: radius
      };
    });
  }

  function buildOverviewMarkers() {
    var seen = {};
    var entries = [];
    CONSTELLATION_DATA.forEach(function (c) {
      c.nodes.forEach(function (nodeId) {
        var entry = starLookup[nodeId];
        if (entry && !seen[nodeId]) {
          seen[nodeId] = true;
          entries.push(entry);
        }
      });
    });
    markerEntries = entries;
    var positions = [];
    var colors = [];
    var sizes = [];
    var phases = [];
    var alphas = [];
    var col = new THREE.Color();
    entries.forEach(function (entry, i) {
      positions.push(0, 0, 0);
      col.set(entry.star.color);
      colors.push(col.r, col.g, col.b);
      sizes.push(3.4 + entry.star.weight * 1.7);
      phases.push(i * 1.21 + 0.5);
      alphas.push(0.6);
    });
    markerCloud = makeCloud(positions, colors, sizes, phases, alphas, 10.5, 0.28, 1);
    scene.add(markerCloud.points);
  }

  function buildConstellationLines() {
    CONSTELLATION_DATA.forEach(function (c, index) {
      var maxSegments = 190;
      var maxVerts = maxSegments * 2;
      var positions = new Float32Array(maxVerts * 3);
      var geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geom.setDrawRange(0, 0);
      var mat = new THREE.LineBasicMaterial({
        color: new THREE.Color(c.color),
        transparent: true,
        opacity: 0.16,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      var lines = new THREE.LineSegments(geom, mat);
      lines.frustumCulled = false;
      scene.add(lines);
      constellationEntities[c.id] = {
        data: c,
        line: lines,
        geometry: geom,
        material: mat,
        positions: positions
      };
    });
  }

  function buildSelectionGlow() {
    selectionGlow = makeSpriteGlow("#ffffff", 0.8, 1.0);
    selectionGlow.visible = false;
    scene.add(selectionGlow);
  }

  /* ---------- Layout / camera ---------- */

  function getLayout() {
    if (!shouldUseMobileLayout()) {
      return LAYOUT_DESKTOP;
    }
    return window.innerHeight < 700 ? LAYOUT_MOBILE_COMPACT : LAYOUT_MOBILE;
  }

  function applyLayout(updateCameraState) {
    var layout = view.layout;
    document.body.classList.toggle("layout-compact", !!(layout.compact || (window.innerHeight < 700 && !layout.mobile)));
    GALAXY_DATA.forEach(function (g) {
      var entity = galaxyEntities[g.id];
      var pos = layout.galaxies[g.id];
      entity.group.position.set(pos[0], pos[1], pos[2]);
      var scale = layout.galaxyScale || 1;
      entity.group.scale.set(scale, scale, scale);
    });
    experienceGroup.position.set(layout.experience[0], layout.experience[1], layout.experience[2]);
    experienceGroup.scale.set(layout.experienceScale, layout.experienceScale, layout.experienceScale);

    if (updateCameraState) {
      if (state.mode === "overview") {
        var ov = getOverviewView();
        state.target.copy(ov.target);
        state.radius = ov.radius;
      } else {
        var fv = getFocusView(state.mode, state.focusId);
        state.target.copy(fv.target);
        state.radius = fv.radius;
      }
    }
  }

  function getOverviewView() {
    var layout = view.layout;
    var tanHalfFov = Math.tan((camera.fov * Math.PI) / 360);
    var radius = Math.max(
      layout.overviewMinRadius,
      layout.overviewHalfWidth / (tanHalfFov * Math.max(0.3, view.aspect))
    );
    var targetY = layout.overviewTarget[1];
    if (!layout.mobile && window.innerHeight < 520) {
      radius = Math.max(radius, 25);
      targetY = 0.6;
    }
    return {
      target: new THREE.Vector3(layout.overviewTarget[0], targetY, layout.overviewTarget[2]),
      theta: layout.mobile ? 0.02 : 0,
      phi: 1.32,
      radius: radius
    };
  }

  function getFocusView(mode, focusId) {
    var layout = view.layout;
    var targetPos;
    if (mode === "galaxy") {
      targetPos = galaxyEntities[focusId].group.position.clone();
    } else {
      targetPos = experienceGroup.position.clone();
    }
    var radius = mode === "galaxy" ? layout.focusGalaxyRadius : layout.focusExperienceRadius;
    var target = targetPos.clone();
    if (layout.mobile) {
      target.y -= mode === "galaxy" ? layout.panelShiftY : layout.panelShiftY + 0.85;
    } else {
      target.x += mode === "galaxy" ? layout.panelShiftX : layout.panelShiftX + 0.08;
    }
    return {
      target: target,
      theta: 0,
      phi: 1.32,
      radius: radius
    };
  }

  function setViewToOverviewInstant() {
    var ov = getOverviewView();
    state.target.copy(ov.target);
    state.theta = ov.theta;
    state.phi = ov.phi;
    state.radius = ov.radius;
  }

  function applyCamera() {
    var sinPhi = Math.sin(state.phi);
    camera.position.set(
      state.target.x + state.radius * sinPhi * Math.sin(state.theta),
      state.target.y + state.radius * Math.cos(state.phi),
      state.target.z + state.radius * sinPhi * Math.cos(state.theta)
    );
    camera.lookAt(state.target);
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
  }

  function resize() {
    var width = Math.max(1, sceneEl.clientWidth);
    var height = Math.max(1, sceneEl.clientHeight);
    var oldLayout = view.layout;
    var oldMobile = view.isMobile;
    view.width = width;
    view.height = height;
    view.aspect = width / height;
    view.isMobile = shouldUseMobileLayout();
    view.layout = getLayout();

    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
      camera.aspect = view.aspect;
      camera.fov = view.isMobile ? 52 : 50;
      camera.updateProjectionMatrix();
      var pr = renderer.getPixelRatio();
      pointMaterials.forEach(function (mat) {
        mat.uniforms.uPixelRatio.value = pr;
      });
    }

    if (oldLayout !== view.layout || oldMobile !== view.isMobile) {
      applyLayout(true);
      if (state.mode !== "overview") {
        var fv = getFocusView(state.mode, state.focusId);
        state.target.copy(fv.target);
        state.radius = fv.radius;
      } else {
        setViewToOverviewInstant();
      }
      if (state.transitioning) {
        finishTransition();
      }
    }
  }

  /* ---------- UI labels and panel ---------- */

  function buildLabels() {
    GALAXY_DATA.forEach(function (g) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "entity-hit galaxy-hit";
      btn.style.setProperty("--entity-color", g.color);
      btn.hidden = true;

      var pin = document.createElement("span");
      pin.className = "galaxy-pin";
      pin.setAttribute("aria-hidden", "true");
      var name = document.createElement("span");
      name.className = "galaxy-name";
      var fullName = document.createElement("span");
      fullName.className = "galaxy-name-full";
      fullName.textContent = g.name;
      var shortName = document.createElement("span");
      shortName.className = "galaxy-name-short";
      shortName.textContent = g.mobileName || g.name;
      name.appendChild(fullName);
      name.appendChild(shortName);
      var meta = document.createElement("span");
      meta.className = "galaxy-meta";
      meta.textContent = g.stars.length + " STARS";
      btn.appendChild(pin);
      btn.appendChild(name);
      btn.appendChild(meta);
      btn.setAttribute("aria-label", "Open project galaxy: " + g.name + ", " + g.stars.length + " stars");

      btn.addEventListener("click", function () {
        if (state.mode !== "overview" || state.transitioning) {
          return;
        }
        state.lastOriginButton = btn;
        flyTo("galaxy", g.id);
      });

      labelsEl.appendChild(btn);
      galaxyEntities[g.id].label = btn;
    });

    var expBtn = document.createElement("button");
    expBtn.type = "button";
    expBtn.className = "entity-hit experience-hit";
    expBtn.hidden = true;
    var expPin = document.createElement("span");
    expPin.className = "galaxy-pin";
    expPin.setAttribute("aria-hidden", "true");
    var expName = document.createElement("span");
    expName.className = "galaxy-name";
    var expFull = document.createElement("span");
    expFull.className = "galaxy-name-full";
    expFull.textContent = "Experience Solar System";
    var expShort = document.createElement("span");
    expShort.className = "galaxy-name-short";
    expShort.textContent = "Experience";
    expName.appendChild(expFull);
    expName.appendChild(expShort);
    var expMeta = document.createElement("span");
    expMeta.className = "galaxy-meta";
    expMeta.textContent = "6 ROLES · 10+ YEARS";
    expBtn.appendChild(expPin);
    expBtn.appendChild(expName);
    expBtn.appendChild(expMeta);
    expBtn.setAttribute("aria-label", "Open experience solar system, 6 roles");
    expBtn.addEventListener("click", function () {
      if (state.mode !== "overview" || state.transitioning) {
        return;
      }
      state.lastOriginButton = expBtn;
      flyTo("experience", null);
    });
    labelsEl.appendChild(expBtn);
    state.experienceBtn = expBtn;

    GALAXY_DATA.forEach(function (g) {
      g.stars.forEach(function (star) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "entity-hit star-hit";
        btn.style.setProperty("--star-color", star.color);
        btn.hidden = true;
        var marker = document.createElement("span");
        marker.className = "star-marker";
        marker.setAttribute("aria-hidden", "true");
        btn.appendChild(marker);
        btn.setAttribute("aria-label", "Star: " + star.text);
        star.btn = btn;

        btn.addEventListener("mouseenter", function () {
          showTip(star.galaxyId ? galaxyNameById(star.galaxyId) + " // STAR " + (star.index + 1) : "STAR", star.text, "Click for details", star);
        });
        btn.addEventListener("mouseleave", hideTip);
        btn.addEventListener("focus", function () {
          showTip(galaxyNameById(star.galaxyId) + " // STAR " + (star.index + 1), star.text, "Enter opens details", star);
        });
        btn.addEventListener("blur", hideTip);
        btn.addEventListener("click", function (event) {
          event.stopPropagation();
          hideTip();
          if (state.mode === "galaxy" && state.focusId === star.galaxyId && !state.transitioning) {
            selectStar(galaxyEntities[star.galaxyId].data, star);
          }
        });
        labelsEl.appendChild(btn);
      });
    });

    EXPERIENCE_DATA.forEach(function (role) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "entity-hit planet-hit";
      btn.style.setProperty("--star-color", role.color);
      btn.hidden = true;
      var dot = document.createElement("span");
      dot.className = "planet-dot";
      dot.setAttribute("aria-hidden", "true");
      var label = document.createElement("span");
      label.textContent = role.company;
      btn.appendChild(dot);
      btn.appendChild(label);
      if (role.current) {
        var currentTag = document.createElement("span");
        currentTag.className = "planet-current";
        currentTag.textContent = "CURRENT";
        btn.appendChild(currentTag);
      }
      btn.setAttribute(
        "aria-label",
        "Planet: " + role.company + ", " + role.title + ", " + role.dates + (role.current ? ", current role" : "")
      );
      role.btn = btn;

      btn.addEventListener("mouseenter", function () {
        showTip("EXPERIENCE // PLANET", role.company + " — " + role.title + " · " + role.dates, "Click for details", role);
      });
      btn.addEventListener("mouseleave", hideTip);
      btn.addEventListener("focus", function () {
        showTip("EXPERIENCE // PLANET", role.company + " — " + role.title + " · " + role.dates, "Enter opens details", role);
      });
      btn.addEventListener("blur", hideTip);
      btn.addEventListener("click", function (event) {
        event.stopPropagation();
        hideTip();
        if (state.mode === "experience" && !state.transitioning) {
          selectPlanet(role);
        }
      });
      labelsEl.appendChild(btn);
    });
  }

  function galaxyNameById(id) {
    for (var i = 0; i < GALAXY_DATA.length; i++) {
      if (GALAXY_DATA[i].id === id) {
        return GALAXY_DATA[i].name.toUpperCase();
      }
    }
    return "GALAXY";
  }

  function buildConstellationBar() {
    CONSTELLATION_DATA.forEach(function (c) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "constellation-btn";
      btn.style.setProperty("--c", c.color);
      btn.setAttribute("aria-pressed", "false");
      btn.title = c.name + " — " + c.description;
      var dot = document.createElement("span");
      dot.className = "c-dot";
      dot.setAttribute("aria-hidden", "true");
      var text = document.createElement("span");
      text.textContent = c.shortLabel;
      btn.appendChild(dot);
      btn.appendChild(text);
      btn.setAttribute("aria-label", "Highlight constellation: " + c.name);
      btn.addEventListener("click", function () {
        toggleConstellation(c.id);
      });
      constellationBar.appendChild(btn);
      c.button = btn;
    });
  }

  function updateConstellationButtons() {
    CONSTELLATION_DATA.forEach(function (c) {
      var pressed = state.activeConstellation === c.id;
      c.button.setAttribute("aria-pressed", pressed ? "true" : "false");
    });
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) {
      el.className = className;
    }
    if (text !== undefined && text !== null) {
      el.textContent = text;
    }
    return el;
  }

  function makeExternalLink(label, href, ariaLabel) {
    var a = document.createElement("a");
    a.className = label === "VISIT" ? "btn-link" : "btn-outline";
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = label;
    if (ariaLabel) {
      a.setAttribute("aria-label", ariaLabel);
    }
    return a;
  }

  function panelStart(kicker, title, subtitle) {
    panelEl.innerHTML = "";
    panelEl.hidden = false;
    panelEl.scrollTop = 0;
    state.panelClosed = false;
    if (panelReopen) {
      panelReopen.hidden = true;
    }
    var close = createEl("button", "panel-close", "\u00d7");
    close.type = "button";
    close.setAttribute("aria-label", "Close details");
    close.addEventListener("click", closePanel);
    panelEl.appendChild(close);
    panelEl.appendChild(createEl("p", "panel-kicker", kicker));
    var h = createEl("h2", null, title);
    h.id = "panel-title";
    panelEl.appendChild(h);
    panelEl.setAttribute("aria-labelledby", "panel-title");
    if (subtitle) {
      panelEl.appendChild(createEl("p", "panel-subtitle", subtitle));
    }
  }

  function panelTags(tags) {
    if (!tags || !tags.length) {
      return;
    }
    panelEl.appendChild(createEl("p", "panel-section-label", "Related themes"));
    var ul = createEl("ul", "panel-tags");
    tags.forEach(function (tagId) {
      var li = createEl("li", "panel-tag", TAG_LABELS[tagId] || tagId);
      li.style.setProperty("--tag-color", TAG_COLORS[tagId] || "#5eea7a");
      ul.appendChild(li);
    });
    panelEl.appendChild(ul);
  }

  function panelActions(links) {
    if (!links || !links.length) {
      return;
    }
    var wrap = createEl("div", "panel-actions");
    links.forEach(function (link) {
      wrap.appendChild(makeExternalLink(link.label, link.href, link.aria));
    });
    panelEl.appendChild(wrap);
  }

  function showGalaxyIntro(galaxy) {
    var index = GALAXY_DATA.indexOf(galaxy) + 1;
    panelStart(
      "PROJECT GALAXY // " + ("0" + index).slice(-2),
      galaxy.name,
      galaxy.stars.length + " stars · select a star to read a highlight"
    );
    panelEl.appendChild(createEl("p", "panel-desc", galaxy.description));
    panelActions(galaxy.links);
    panelEl.appendChild(
      createEl(
        "p",
        "panel-hint",
        "Hover or focus a star to preview its bullet; click or press Enter to open its details. Press Esc to return to overview."
      )
    );
  }

  function showStarPanel(galaxy, star) {
    panelStart(
      galaxy.name.toUpperCase() + " // STAR " + (star.index + 1) + " / " + galaxy.stars.length,
      "Highlight",
      null
    );
    panelEl.appendChild(createEl("p", "panel-star-text", star.text));
    panelTags(star.tags);
    panelActions(galaxy.links);
    var back = createEl("button", "btn-outline", "\u2190 Back to " + galaxy.name);
    back.type = "button";
    back.addEventListener("click", function () {
      clearSelection();
      showGalaxyIntro(galaxy);
    });
    var wrap = createEl("div", "panel-actions");
    wrap.appendChild(back);
    panelEl.appendChild(wrap);
    panelEl.appendChild(createEl("p", "panel-hint", "Press Esc to return to overview."));
  }

  function showExperienceIntro() {
    panelStart("EXPERIENCE SOLAR SYSTEM", "Experience", "6 roles · planet size = tenure · orbit distance = recency");
    panelEl.appendChild(
      createEl(
        "p",
        "panel-desc",
        "One planet per role. The current role is the brightest planet; planet size reflects tenure and orbit distance reflects recency."
      )
    );
    var ul = createEl("ul", "panel-list");
    EXPERIENCE_DATA.forEach(function (role) {
      ul.appendChild(createEl("li", null, role.company + " — " + role.dates));
    });
    panelEl.appendChild(ul);
    panelEl.appendChild(
      createEl("p", "panel-hint", "Select a planet to read the role details. Press Esc to return to overview.")
    );
  }

  function showPlanetPanel(role) {
    panelStart("EXPERIENCE // PLANET" + (role.current ? " // CURRENT" : ""), role.company, role.title + " · " + role.dates);
    panelEl.appendChild(createEl("p", "panel-desc", role.description));
    panelTags(role.tags);
    var back = createEl("button", "btn-outline", "\u2190 Back to Experience");
    back.type = "button";
    back.addEventListener("click", function () {
      clearSelection();
      showExperienceIntro();
    });
    var wrap = createEl("div", "panel-actions");
    wrap.appendChild(back);
    panelEl.appendChild(wrap);
    panelEl.appendChild(createEl("p", "panel-hint", "Press Esc to return to overview."));
  }

  function closePanel() {
    panelEl.hidden = true;
    panelEl.innerHTML = "";
    state.panelClosed = true;
    clearSelection();
    if (state.mode !== "overview") {
      panelReopen.hidden = false;
    }
  }

  function reopenPanel() {
    if (state.mode === "galaxy") {
      showGalaxyIntro(galaxyEntities[state.focusId].data);
    } else if (state.mode === "experience") {
      showExperienceIntro();
    }
  }

  function clearSelection() {
    state.selectedStar = null;
    state.selectedPlanet = null;
    if (selectionGlow) {
      selectionGlow.visible = false;
    }
    allStarEntries.forEach(function (star) {
      if (star.btn) {
        star.btn.classList.remove("is-selected");
      }
    });
    EXPERIENCE_DATA.forEach(function (role) {
      if (role.btn) {
        role.btn.classList.remove("is-selected");
      }
    });
    updateStarAlphas();
  }

  function selectStar(galaxy, star) {
    state.selectedStar = { galaxyId: galaxy.id, starId: star.id };
    state.selectedPlanet = null;
    allStarEntries.forEach(function (s) {
      if (s.btn) {
        s.btn.classList.toggle("is-selected", s === star);
      }
    });
    EXPERIENCE_DATA.forEach(function (role) {
      if (role.btn) {
        role.btn.classList.remove("is-selected");
      }
    });
    selectionGlow.material.color.set(star.color);
    selectionGlow.visible = true;
    showStarPanel(galaxy, star);
    updateStarAlphas();
    announce(galaxy.name + " star: " + star.text);
  }

  function selectPlanet(role) {
    state.selectedPlanet = role.id;
    state.selectedStar = null;
    allStarEntries.forEach(function (s) {
      if (s.btn) {
        s.btn.classList.remove("is-selected");
      }
    });
    EXPERIENCE_DATA.forEach(function (r) {
      if (r.btn) {
        r.btn.classList.toggle("is-selected", r.id === role.id);
      }
    });
    selectionGlow.material.color.set(role.color);
    selectionGlow.visible = true;
    showPlanetPanel(role);
    announce("Experience: " + role.company + ", " + role.title + ", " + role.dates);
  }

  /* ---------- Tooltip ---------- */

  var activeTipOwner = null;

  function showTip(kicker, text, hint, owner) {
    if (window.matchMedia("(hover: none)").matches) {
      return;
    }
    activeTipOwner = owner;
    hoverTipEl.innerHTML = "";
    hoverTipEl.appendChild(createEl("span", "tip-kicker", kicker));
    hoverTipEl.appendChild(document.createTextNode(text));
    if (hint) {
      hoverTipEl.appendChild(createEl("span", "tip-hint", hint));
    }
    hoverTipEl.hidden = false;
    positionTip(owner);
  }

  function positionTip(owner) {
    if (!owner || hoverTipEl.hidden) {
      return;
    }
    var sx = owner.screenX;
    var sy = owner.screenY;
    if (sx === undefined || sy === undefined) {
      return;
    }
    var tipW = hoverTipEl.offsetWidth;
    var tipH = hoverTipEl.offsetHeight;
    var left = clamp(sx, tipW / 2 + 8, Math.max(tipW / 2 + 8, view.width - tipW / 2 - 8));
    var placeBelow = sy - tipH - 28 < 54;
    var top = placeBelow ? sy + 26 : sy - 24;
    hoverTipEl.style.left = left + "px";
    hoverTipEl.style.top = top + "px";
    hoverTipEl.style.transform = placeBelow ? "translate(-50%, 0)" : "translate(-50%, -100%)";
  }

  function hideTip() {
    activeTipOwner = null;
    hoverTipEl.hidden = true;
  }

  /* ---------- Constellation logic ---------- */

  function toggleConstellation(id) {
    state.activeConstellation = state.activeConstellation === id ? null : id;
    updateConstellationButtons();
    updateStarAlphas();
    hideTip();
    if (state.activeConstellation) {
      var c = CONSTELLATION_DATA.filter(function (item) {
        return item.id === state.activeConstellation;
      })[0];
      if (c) {
        announce("Highlighting constellation: " + c.name + ". " + c.description);
      }
    } else {
      announce("Constellation highlight cleared.");
    }
  }

  function constellationNodes(c) {
    var set = {};
    c.nodes.forEach(function (id) {
      set[id] = true;
    });
    return set;
  }

  function updateStarAlphas() {
    GALAXY_DATA.forEach(function (g) {
      var entity = galaxyEntities[g.id];
      var geo = entity.starCloud.geometry;
      var attr = geo.getAttribute("aAlpha");
      if (!attr) {
        return;
      }
      var focusGalaxy = state.mode === "galaxy" && state.focusId === g.id;
      var active = state.activeConstellation
        ? constellationNodes(
            CONSTELLATION_DATA.filter(function (c) {
              return c.id === state.activeConstellation;
            })[0]
          )
        : null;
      g.stars.forEach(function (star, i) {
        var alpha = 1;
        if (focusGalaxy) {
          if (active) {
            alpha = active[star.id] ? 1.1 : 0.16;
          } else {
            alpha = 1;
          }
        }
        attr.array[i] = alpha;
      });
      attr.needsUpdate = true;
    });

    if (markerCloud) {
      var markerAttr = markerCloud.geometry.getAttribute("aAlpha");
      var activeSet = null;
      if (state.activeConstellation) {
        var activeC = CONSTELLATION_DATA.filter(function (c) {
          return c.id === state.activeConstellation;
        })[0];
        activeSet = constellationNodes(activeC);
      }
      var focusNodes = null;
      if (state.mode === "galaxy") {
        focusNodes = {};
        CONSTELLATION_DATA.forEach(function (c) {
          var involves = c.nodes.some(function (nodeId) {
            return nodeId.indexOf("exp-") !== 0 && starLookup[nodeId].galaxy.id === state.focusId;
          });
          if (involves) {
            c.nodes.forEach(function (nodeId) {
              focusNodes[nodeId] = true;
            });
          }
        });
      } else if (state.mode === "experience") {
        focusNodes = {};
        CONSTELLATION_DATA.forEach(function (c) {
          var involves = c.nodes.some(function (nodeId) {
            return nodeId.indexOf("exp-") === 0;
          });
          if (involves) {
            c.nodes.forEach(function (nodeId) {
              focusNodes[nodeId] = true;
            });
          }
        });
      }

      markerEntries.forEach(function (entry, i) {
        var id = entry.star.id;
        var alpha = 0.6;
        if (state.mode === "overview") {
          if (activeSet) {
            alpha = activeSet[id] ? 1.1 : 0.08;
          } else {
            alpha = 0.58;
          }
        } else if (state.mode === "galaxy") {
          if (activeSet) {
            alpha = activeSet[id] ? 0.85 : 0.02;
          } else {
            alpha = focusNodes && focusNodes[id] ? 0.26 : 0.02;
          }
        } else {
          if (activeSet) {
            alpha = activeSet[id] ? 0.75 : 0.02;
          } else {
            alpha = focusNodes && focusNodes[id] ? 0.2 : 0.02;
          }
        }
        markerAttr.array[i] = alpha;
      });
      markerAttr.needsUpdate = true;
    }
  }

  /* ---------- View navigation ---------- */

  function setHudForMode() {
    if (state.mode === "overview") {
      hudBack.hidden = true;
      hudCrumb.textContent = "OVERVIEW // 5 GALAXIES + EXPERIENCE";
      panelReopen.hidden = true;
      sceneHint.textContent = "Drag to orbit · Scroll to zoom · Select a galaxy or planet";
    } else if (state.mode === "galaxy") {
      hudBack.hidden = false;
      hudCrumb.textContent = "GALAXY // " + galaxyEntities[state.focusId].data.name.toUpperCase();
      panelReopen.hidden = state.panelClosed ? false : true;
      sceneHint.textContent = "Drag to orbit · Scroll to zoom · Select a star";
    } else {
      hudBack.hidden = false;
      hudCrumb.textContent = "EXPERIENCE // SOLAR SYSTEM";
      panelReopen.hidden = state.panelClosed ? false : true;
      sceneHint.textContent = "Drag to orbit · Scroll to zoom · Select a planet";
    }
  }

  function hideAllEntityButtons() {
    GALAXY_DATA.forEach(function (g) {
      galaxyEntities[g.id].label.hidden = true;
      g.stars.forEach(function (star) {
        star.btn.hidden = true;
        star.btn.classList.remove("is-visible");
      });
    });
    state.experienceBtn.hidden = true;
    EXPERIENCE_DATA.forEach(function (role) {
      role.btn.hidden = true;
    });
  }

  function showLabelsForMode() {
    if (state.mode === "overview") {
      GALAXY_DATA.forEach(function (g) {
        galaxyEntities[g.id].label.hidden = false;
      });
      state.experienceBtn.hidden = false;
      EXPERIENCE_DATA.forEach(function (role) {
        role.btn.hidden = true;
      });
    } else if (state.mode === "galaxy") {
      var focusGalaxy = galaxyEntities[state.focusId];
      state.experienceBtn.hidden = true;
      GALAXY_DATA.forEach(function (g) {
        galaxyEntities[g.id].label.hidden = true;
        g.stars.forEach(function (star) {
          var visible = g.id === state.focusId;
          star.btn.hidden = !visible;
          star.btn.classList.toggle("is-visible", visible);
        });
      });
      focusGalaxy.label.hidden = true;
      EXPERIENCE_DATA.forEach(function (role) {
        role.btn.hidden = true;
      });
    } else {
      GALAXY_DATA.forEach(function (g) {
        galaxyEntities[g.id].label.hidden = true;
        g.stars.forEach(function (star) {
          star.btn.hidden = true;
          star.btn.classList.remove("is-visible");
        });
      });
      state.experienceBtn.hidden = true;
      EXPERIENCE_DATA.forEach(function (role) {
        role.btn.hidden = false;
      });
    }
  }

  function updateUiForMode() {
    setBodyMode(state.mode);
    setHudForMode();
    updateConstellationButtons();
  }

  function flyTo(mode, focusId) {
    if (state.transitioning) {
      return;
    }
    hideTip();
    var now = performance.now();
    var targetBlend = mode === "overview" ? 0 : 1;
    var to = mode === "overview" ? getOverviewView() : getFocusView(mode, focusId);
    var from = {
      theta: state.theta,
      phi: state.phi,
      radius: state.radius,
      target: state.target.clone()
    };
    var duration = reducedMotion ? 0 : 1600;

    state.mode = mode;
    state.focusId = focusId;
    state.blendFrom = state.blend;
    state.blendTo = targetBlend;
    state.selectedStar = null;
    state.selectedPlanet = null;
    selectionGlow.visible = false;
    allStarEntries.forEach(function (star) {
      if (star.btn) {
        star.btn.classList.remove("is-selected");
      }
    });
    EXPERIENCE_DATA.forEach(function (role) {
      role.btn.classList.remove("is-selected");
    });
    state.transition = {
      start: now,
      duration: duration,
      from: from,
      to: to,
      blendFrom: state.blend,
      blendTo: targetBlend
    };

    hideAllEntityButtons();
    updateUiForMode();
    updateStarAlphas();

    if (mode === "galaxy") {
      var galaxy = galaxyEntities[focusId].data;
      state.panelClosed = false;
      showGalaxyIntro(galaxy);
      announce("Flying to project galaxy: " + galaxy.name + ". " + galaxy.stars.length + " stars.");
    } else if (mode === "experience") {
      state.panelClosed = false;
      showExperienceIntro();
      announce("Flying to the experience solar system. 6 roles.");
    } else {
      panelEl.hidden = true;
      panelEl.innerHTML = "";
      panelReopen.hidden = true;
      state.panelClosed = false;
      announce("Returned to overview.");
    }

    if (duration === 0) {
      state.transitioning = true;
      finishTransition();
    } else {
      state.transitioning = true;
    }
  }

  function finishTransition() {
    var tr = state.transition;
    if (!tr) {
      return;
    }
    state.target.copy(tr.to.target);
    state.theta = tr.to.theta;
    state.phi = tr.to.phi;
    state.radius = tr.to.radius;
    state.blend = tr.blendTo;
    state.transition = null;
    state.transitioning = false;
    state.lastInteraction = performance.now();
    showLabelsForMode();
    updateStarAlphas();
    updateUiForMode();

    if (state.mode !== "overview") {
      hudBack.focus({ preventScroll: true });
    } else {
      if (state.lastOriginButton && !state.lastOriginButton.hidden) {
        state.lastOriginButton.focus({ preventScroll: true });
      }
      state.lastOriginButton = null;
    }
  }

  function returnToOverview() {
    if (state.mode === "overview" || state.transitioning) {
      return;
    }
    flyTo("overview", null);
  }

  /* ---------- Interaction ---------- */

  function markInteraction() {
    state.interacted = true;
    state.lastInteraction = performance.now();
  }

  function getZoomBounds() {
    if (state.mode === "overview") {
      var base = view.layout.mobile
        ? Math.max(view.layout.overviewMinRadius, view.layout.overviewHalfWidth / (Math.tan((camera.fov * Math.PI) / 360) * Math.max(0.3, view.aspect)))
        : getOverviewView().radius;
      return { min: base * 0.62, max: base * 1.55 };
    }
    var focusBase =
      state.mode === "galaxy" ? view.layout.focusGalaxyRadius : view.layout.focusExperienceRadius;
    return { min: focusBase * 0.62, max: focusBase * 1.75 };
  }

  function bindUi() {
    hudBack.addEventListener("click", returnToOverview);
    panelReopen.addEventListener("click", reopenPanel);

    sceneEl.addEventListener("pointermove", markInteraction, { passive: true });
    sceneEl.addEventListener("pointerdown", markInteraction, { passive: true });
    sceneEl.addEventListener("focusin", markInteraction);

    window.addEventListener("keydown", function (event) {
      markInteraction();
      if (event.key === "Escape") {
        if (!hoverTipEl.hidden) {
          hideTip();
        }
        if (state.mode !== "overview") {
          event.preventDefault();
          returnToOverview();
        }
      }
    });

    var pointers = {};
    var pointerCount = 0;
    var lastPinchDist = 0;
    var multiTouchUsed = false;
    var dragState = {
      active: false,
      pointerId: null,
      lastX: 0,
      lastY: 0,
      moved: 0
    };

    function handleCanvasClick(clientX, clientY) {
      if (state.transitioning) {
        return;
      }
      var rect = sceneEl.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      if (state.mode === "overview") {
        var bestGalaxy = null;
        var bestDist = Infinity;
        GALAXY_DATA.forEach(function (g) {
          var entity = galaxyEntities[g.id];
          if (entity.screenX === undefined) {
            return;
          }
          var dx = x - entity.screenX;
          var dy = y - entity.screenY;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var threshold = Math.max(42, (entity.screenRadius || 36) * 1.18);
          if (dist < threshold && dist < bestDist) {
            bestDist = dist;
            bestGalaxy = entity;
          }
        });
        if (bestGalaxy) {
          state.lastOriginButton = bestGalaxy.label;
          flyTo("galaxy", bestGalaxy.data.id);
          return;
        }
        var expEntity = state.experienceBtn;
        if (expEntity && expEntity.screenX !== undefined) {
          var ex = x - expEntity.screenX;
          var ey = y - expEntity.screenY;
          var eDist = Math.sqrt(ex * ex + ey * ey);
          var eThreshold = Math.max(46, (expEntity.screenRadius || 50) * 1.1);
          if (eDist < eThreshold) {
            state.lastOriginButton = expEntity;
            flyTo("experience", null);
          }
        }
      } else if (state.mode === "galaxy") {
        var focus = galaxyEntities[state.focusId];
        focus.data.stars.forEach(function (star) {
          if (star.screenX === undefined || star.btn.hidden) {
            return;
          }
          var sx = x - star.screenX;
          var sy = y - star.screenY;
          if (Math.sqrt(sx * sx + sy * sy) < 24) {
            selectStar(focus.data, star);
          }
        });
      } else if (state.mode === "experience") {
        EXPERIENCE_DATA.forEach(function (role) {
          if (role.screenX === undefined || role.btn.hidden) {
            return;
          }
          var px = x - role.screenX;
          var py = y - role.screenY;
          if (Math.sqrt(px * px + py * py) < 22) {
            selectPlanet(role);
          }
        });
      }
    }

    function pointerDistance() {
      var keys = Object.keys(pointers);
      if (keys.length < 2) {
        return 0;
      }
      var a = pointers[keys[0]];
      var b = pointers[keys[1]];
      var dx = a.x - b.x;
      var dy = a.y - b.y;
      return Math.sqrt(dx * dx + dy * dy);
    }

    canvas.addEventListener("pointerdown", function (event) {
      if (state.transitioning) {
        return;
      }
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }
      pointers[event.pointerId] = { x: event.clientX, y: event.clientY };
      pointerCount = Object.keys(pointers).length;
      canvas.setPointerCapture(event.pointerId);
      markInteraction();
      if (pointerCount === 1) {
        multiTouchUsed = false;
        dragState.active = true;
        dragState.pointerId = event.pointerId;
        dragState.lastX = event.clientX;
        dragState.lastY = event.clientY;
        dragState.moved = 0;
      } else if (pointerCount === 2) {
        multiTouchUsed = true;
        dragState.active = false;
        lastPinchDist = pointerDistance();
      }
    });

    canvas.addEventListener("pointermove", function (event) {
      if (!pointers[event.pointerId]) {
        return;
      }
      pointers[event.pointerId].x = event.clientX;
      pointers[event.pointerId].y = event.clientY;
      var count = Object.keys(pointers).length;
      if (count === 2) {
        var dist = pointerDistance();
        if (lastPinchDist > 0 && dist > 0) {
          var bounds = getZoomBounds();
          state.radius = clamp(state.radius * (lastPinchDist / dist), bounds.min, bounds.max);
        }
        lastPinchDist = dist;
        markInteraction();
        return;
      }
      if (!dragState.active || dragState.pointerId !== event.pointerId) {
        return;
      }
      var dx = event.clientX - dragState.lastX;
      var dy = event.clientY - dragState.lastY;
      dragState.lastX = event.clientX;
      dragState.lastY = event.clientY;
      dragState.moved += Math.abs(dx) + Math.abs(dy);
      if (dragState.moved > 2) {
        state.theta -= dx * 0.0052;
        state.phi = clamp(state.phi - dy * 0.0045, 0.55, 2.45);
        markInteraction();
      }
    });

    function releasePointer(event) {
      if (pointers[event.pointerId]) {
        delete pointers[event.pointerId];
        try {
          canvas.releasePointerCapture(event.pointerId);
        } catch (err) {
          // Ignore capture release errors.
        }
      }
      pointerCount = Object.keys(pointers).length;
      if (pointerCount < 2) {
        lastPinchDist = 0;
      }
      if (dragState.pointerId === event.pointerId) {
        dragState.active = false;
        dragState.pointerId = null;
      }
    }

    canvas.addEventListener("pointerup", function (event) {
      var wasMoved = dragState.moved;
      var wasActive = dragState.active && dragState.pointerId === event.pointerId;
      releasePointer(event);
      if (event.type === "pointerup" && wasActive && !multiTouchUsed && wasMoved < 7) {
        handleCanvasClick(event.clientX, event.clientY);
      }
    });
    canvas.addEventListener("pointercancel", releasePointer);
    // pointerup is handled above so taps and drags can be distinguished.
    canvas.addEventListener("lostpointercapture", function (event) {
      if (pointers[event.pointerId]) {
        delete pointers[event.pointerId];
      }
      pointerCount = Object.keys(pointers).length;
      if (dragState.pointerId === event.pointerId) {
        dragState.active = false;
        dragState.pointerId = null;
      }
    });

    canvas.addEventListener(
      "wheel",
      function (event) {
        event.preventDefault();
        if (state.transitioning) {
          return;
        }
        markInteraction();
        var bounds = getZoomBounds();
        var factor = Math.exp(event.deltaY * 0.0009);
        state.radius = clamp(state.radius * factor, bounds.min, bounds.max);
      },
      { passive: false }
    );

    canvas.addEventListener("webglcontextlost", function (event) {
      event.preventDefault();
      showFallback();
    });

    window.addEventListener("resize", function () {
      resize();
    });

    if (window.ResizeObserver) {
      var resizeTimer = null;
      var observer = new ResizeObserver(function () {
        if (resizeTimer) {
          window.cancelAnimationFrame(resizeTimer);
        }
        resizeTimer = window.requestAnimationFrame(function () {
          resizeTimer = null;
          resize();
        });
      });
      observer.observe(sceneEl);
    }

    var onMotionChange = function (event) {
      reducedMotion = event.matches;
    };
    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", onMotionChange);
    } else if (reducedMotionQuery.addListener) {
      reducedMotionQuery.addListener(onMotionChange);
    }
  }

  /* ---------- Per-frame updates ---------- */

  function updateMotion(now, dt) {
    state.time += dt;

    if (!reducedMotion) {
      GALAXY_DATA.forEach(function (g) {
        if (state.mode === "galaxy" && state.focusId === g.id) {
          return;
        }
        var entity = galaxyEntities[g.id];
        entity.spinGroup.rotation.z += g.spinSpeed * dt;
      });
      bgGroup.rotation.y += dt * 0.004;
      bgGroup.rotation.x += dt * 0.0015;

      if (state.mode !== "experience") {
        EXPERIENCE_DATA.forEach(function (role) {
          role.angle += role.speed * dt;
          var mesh = planetEntities[role.id].mesh;
          mesh.position.set(Math.cos(role.angle) * role.orbit, Math.sin(role.angle) * role.orbit, 0);
          planetEntities[role.id].glow.position.copy(mesh.position);
        });
      }
    }
  }

  function updateCameraState(now, dt) {
    if (state.transition) {
      var tr = state.transition;
      var t = tr.duration > 0 ? clamp((now - tr.start) / tr.duration, 0, 1) : 1;
      var e = easeInOutCubic(t);
      state.target.lerpVectors(tr.from.target, tr.to.target, e);
      state.theta = tr.from.theta + shortestAngle(tr.from.theta, tr.to.theta) * e;
      state.phi = lerp(tr.from.phi, tr.to.phi, e);
      state.radius = lerp(tr.from.radius, tr.to.radius, e);
      state.blend = lerp(tr.blendFrom, tr.blendTo, e);
      if (t >= 1) {
        finishTransition();
      }
    } else if (!reducedMotion && !state.transitioning) {
      var idle = !state.interacted || now - state.lastInteraction > 14000;
      if (idle) {
        var drift = state.mode === "overview" ? 0.006 : 0.003;
        state.theta += dt * drift;
      }
    }
  }

  function updateVisualState() {
    var blend = state.blend;
    var focusGalaxyId = state.mode === "galaxy" ? state.focusId : null;
    var focusExperience = state.mode === "experience";

    GALAXY_DATA.forEach(function (g) {
      var entity = galaxyEntities[g.id];
      var isFocus = focusGalaxyId === g.id;
      var dim;
      if (state.mode === "overview") {
        dim = 1;
      } else if (isFocus) {
        dim = 1;
      } else {
        dim = lerp(1, 0.13, blend);
      }
      entity.dustOpacity = dim;
      entity.starOpacity = isFocus ? blend : 0;
      entity.dustCloud.material.uniforms.uOpacity.value = dim;
      entity.starCloud.material.uniforms.uOpacity.value = entity.starOpacity;
      entity.coreGlow.material.opacity = entity.baseCoreOpacity * dim;
    });

    if (bgCloud) {
      bgCloud.material.uniforms.uOpacity.value = lerp(1, 0.72, blend);
    }

    var expDim;
    if (state.mode === "overview" || focusExperience) {
      expDim = 1;
    } else {
      expDim = lerp(1, 0.14, blend);
    }
    sunMesh.material.opacity = expDim;
    sunGlow.material.opacity = 0.62 * expDim;
    orbitMaterials.forEach(function (item) {
      item.material.opacity = item.baseOpacity * expDim;
    });
    EXPERIENCE_DATA.forEach(function (role) {
      var pe = planetEntities[role.id];
      pe.material.opacity = expDim;
      pe.glow.material.opacity = pe.baseGlowOpacity * expDim;
    });

    if (markerCloud) {
      markerCloud.material.uniforms.uOpacity.value = state.mode === "overview" ? 1 : 0.85;
    }

    // Selection glow
    if (state.selectedStar) {
      var sel = starLookup[state.selectedStar.starId];
      if (sel) {
        var spin = galaxyEntities[sel.galaxy.id].spinGroup;
        tmpVecA.copy(sel.star.local);
        spin.localToWorld(tmpVecA);
        selectionGlow.position.copy(tmpVecA);
        selectionGlow.material.opacity = reducedMotion ? 0.85 : 0.72 + 0.16 * Math.sin(state.time * 3.2);
        var baseScale = 0.22 + sel.star.weight * 0.09;
        var s = reducedMotion ? baseScale : baseScale * (0.94 + 0.08 * Math.sin(state.time * 3.2));
        selectionGlow.scale.set(s, s, 1);
      }
    } else if (state.selectedPlanet) {
      var peSel = planetEntities[state.selectedPlanet];
      if (peSel) {
        peSel.mesh.getWorldPosition(tmpVecA);
        selectionGlow.position.copy(tmpVecA);
        selectionGlow.material.opacity = reducedMotion ? 0.85 : 0.72 + 0.16 * Math.sin(state.time * 3.2);
        var ps = peSel.radius * (reducedMotion ? 4.2 : 3.9 + 0.35 * Math.sin(state.time * 3.2));
        selectionGlow.scale.set(ps, ps, 1);
      }
    }
  }

  function getNodeWorldPosition(nodeId, out) {
    if (nodeId.indexOf("exp-") === 0) {
      var pe = planetEntities[nodeId];
      if (!pe) {
        return out.set(0, 0, 0);
      }
      return pe.mesh.getWorldPosition(out);
    }
    var entry = starLookup[nodeId];
    if (!entry) {
      return out.set(0, 0, 0);
    }
    out.copy(entry.star.local);
    return galaxyEntities[entry.galaxy.id].spinGroup.localToWorld(out);
  }

  function constellationInvolvesFocus(c) {
    if (state.mode === "overview") {
      return true;
    }
    if (state.mode === "galaxy") {
      return c.nodes.some(function (nodeId) {
        if (nodeId.indexOf("exp-") === 0) {
          return false;
        }
        var entry = starLookup[nodeId];
        return entry && entry.galaxy.id === state.focusId;
      });
    }
    return c.nodes.some(function (nodeId) {
      return nodeId.indexOf("exp-") === 0;
    });
  }

  function updateConstellationLines() {
    CONSTELLATION_DATA.forEach(function (c) {
      var ce = constellationEntities[c.id];
      var active = state.activeConstellation === c.id;
      var involves = constellationInvolvesFocus(c);
      var opacity;
      if (state.mode === "overview") {
        opacity = active ? 0.9 : state.activeConstellation ? 0.055 : 0.15;
      } else {
        if (active) {
          opacity = 0.85;
        } else if (involves) {
          opacity = state.activeConstellation ? 0.06 : 0.24;
        } else {
          opacity = 0.015;
        }
      }
      ce.material.opacity = opacity;
      ce.line.visible = opacity > 0.01;
      if (!ce.line.visible) {
        return;
      }
      var lineAttr = ce.geometry.getAttribute("position");
      var array = lineAttr.array;
      var vertexCount = 0;
      var maxVerts = array.length / 3;
      var dashLen = 0.2;
      var gapLen = 0.15;
      for (var i = 0; i < c.nodes.length - 1 && vertexCount < maxVerts - 2; i++) {
        getNodeWorldPosition(c.nodes[i], tmpVecA);
        getNodeWorldPosition(c.nodes[i + 1], tmpVecB);
        var dx = tmpVecB.x - tmpVecA.x;
        var dy = tmpVecB.y - tmpVecA.y;
        var dz = tmpVecB.z - tmpVecA.z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.001) {
          continue;
        }
        var step = dashLen + gapLen;
        var segments = Math.max(1, Math.floor(dist / step));
        var actualStep = dist / Math.max(1, segments);
        var dashFrac = dashLen / step;
        for (var s = 0; s < segments && vertexCount < maxVerts - 2; s++) {
          var t0 = (s + (1 - dashFrac) * 0.5) / segments;
          var t1 = (s + (1 + dashFrac) * 0.5) / segments;
          array[vertexCount * 3] = tmpVecA.x + dx * t0;
          array[vertexCount * 3 + 1] = tmpVecA.y + dy * t0;
          array[vertexCount * 3 + 2] = tmpVecA.z + dz * t0;
          vertexCount++;
          array[vertexCount * 3] = tmpVecA.x + dx * t1;
          array[vertexCount * 3 + 1] = tmpVecA.y + dy * t1;
          array[vertexCount * 3 + 2] = tmpVecA.z + dz * t1;
          vertexCount++;
        }
      }
      ce.geometry.setDrawRange(0, vertexCount);
      lineAttr.needsUpdate = true;
    });
  }

  function projectPoint(worldVec, out) {
    tmpVecD.copy(worldVec).project(camera);
    out.x = (tmpVecD.x * 0.5 + 0.5) * view.width;
    out.y = (-tmpVecD.y * 0.5 + 0.5) * view.height;
    out.visible = tmpVecD.z > -1 && tmpVecD.z < 1 && out.x > -80 && out.x < view.width + 80 && out.y > -80 && out.y < view.height + 80;
    return out;
  }

  var projA = { x: 0, y: 0, visible: false };
  var projB = { x: 0, y: 0, visible: false };
  var projC = { x: 0, y: 0, visible: false };

  function updateOverlayPositions() {
    if (state.mode === "overview") {
      GALAXY_DATA.forEach(function (g) {
        var entity = galaxyEntities[g.id];
        var centerWorld = entity.group.position;
        projectPoint(centerWorld, projA);
        entity.screenX = projA.x;
        entity.screenY = projA.y;
        tmpVecC.set(1.15, 0, 0);
        entity.group.localToWorld(tmpVecC);
        projectPoint(tmpVecC, projC);
        entity.screenRadius = Math.sqrt(
          Math.pow(projC.x - projA.x, 2) + Math.pow(projC.y - projA.y, 2)
        );
        tmpVecB.set(0, -1.42, 0);
        entity.group.localToWorld(tmpVecB);
        projectPoint(tmpVecB, projB);
        var x = projA.x;
        var y = projB.y + (view.isMobile ? 8 : 10);
        entity.label.style.transform = "translate3d(" + x + "px," + y + "px,0) translate(-50%, 0)";
        entity.label.style.visibility = projA.visible ? "visible" : "hidden";
      });
      projectPoint(experienceGroup.position, projA);
      state.experienceBtn.screenX = projA.x;
      state.experienceBtn.screenY = projA.y;
      tmpVecC.set(3.1, 0, 0);
      experienceGroup.localToWorld(tmpVecC);
      projectPoint(tmpVecC, projC);
      state.experienceBtn.screenRadius = Math.sqrt(
        Math.pow(projC.x - projA.x, 2) + Math.pow(projC.y - projA.y, 2)
      );
      tmpVecB.set(0, -3.45, 0);
      experienceGroup.localToWorld(tmpVecB);
      projectPoint(tmpVecB, projB);
      state.experienceBtn.style.transform =
        "translate3d(" + projA.x + "px," + (projB.y + (view.isMobile ? 8 : 10)) + "px,0) translate(-50%, 0)";
      state.experienceBtn.style.visibility = projA.visible ? "visible" : "hidden";
    } else if (state.mode === "galaxy" && !state.transitioning) {
      var gEnt = galaxyEntities[state.focusId];
      gEnt.data.stars.forEach(function (star) {
        tmpVecA.copy(star.local);
        gEnt.spinGroup.localToWorld(tmpVecA);
        projectPoint(tmpVecA, projA);
        star.screenX = projA.x;
        star.screenY = projA.y;
        star.btn.style.transform = "translate3d(" + projA.x + "px," + projA.y + "px,0) translate(-50%, -50%)";
        star.btn.style.visibility = projA.visible ? "visible" : "hidden";
      });
    } else if (state.mode === "experience" && !state.transitioning) {
      EXPERIENCE_DATA.forEach(function (role) {
        var pe = planetEntities[role.id];
        pe.mesh.getWorldPosition(tmpVecA);
        projectPoint(tmpVecA, projA);
        role.screenX = projA.x;
        role.screenY = projA.y;
        var flip = projA.x > view.width - (view.isMobile ? 110 : 150);
        var offset = flip ? -12 : 12;
        role.btn.style.transform =
          "translate3d(" + (projA.x + offset) + "px," + projA.y + "px,0) translate(" + (flip ? "-100%" : "0") + ", -50%)";
        role.btn.style.visibility = projA.visible ? "visible" : "hidden";
      });
    }

    if (activeTipOwner) {
      positionTip(activeTipOwner);
    }
  }

  function updateMarkerPositions() {
    if (!markerCloud) {
      return;
    }
    var attr = markerCloud.geometry.getAttribute("position");
    var array = attr.array;
    for (var i = 0; i < markerEntries.length; i++) {
      var entry = markerEntries[i];
      var spin = galaxyEntities[entry.galaxy.id].spinGroup;
      tmpVecA.copy(entry.star.local);
      spin.localToWorld(tmpVecA);
      array[i * 3] = tmpVecA.x;
      array[i * 3 + 1] = tmpVecA.y;
      array[i * 3 + 2] = tmpVecA.z;
    }
    attr.needsUpdate = true;
  }

  function updateUniforms() {
    var t = reducedMotion ? 0 : state.time;
    var pr = renderer.getPixelRatio();
    pointMaterials.forEach(function (mat) {
      mat.uniforms.uTime.value = t;
      mat.uniforms.uPixelRatio.value = pr;
    });
  }

  function tick(now) {
    window.requestAnimationFrame(tick);
    var dt = state.lastNow ? Math.min(0.05, (now - state.lastNow) / 1000) : 0;
    state.lastNow = now;

    updateCameraState(now, dt);
    updateMotion(now, dt);
    applyCamera();
    scene.updateMatrixWorld(true);
    updateVisualState();
    updateMarkerPositions();
    updateConstellationLines();
    updateUniforms();
    updateOverlayPositions();
    renderer.render(scene, camera);

    if (!state.ready) {
      state.ready = true;
      state.lastInteraction = performance.now();
      document.body.classList.add("is-ready");
      loadingEl.classList.add("is-hidden");
      window.setTimeout(function () {
        loadingEl.hidden = true;
      }, 650);
    }
  }

  function start() {
    try {
      initScene();
      state.lastNow = performance.now();
      state.lastInteraction = state.lastNow;
      window.requestAnimationFrame(tick);
    } catch (err) {
      showFallback();
      if (window.console && console.warn) {
        console.warn("Star map unavailable:", err);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
