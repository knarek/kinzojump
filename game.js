(() => {
  const translations = {
    "pt-BR": {
      pageTitle: "Kinzo Jump — uma aventura sem fim",
      description: "Corra com Kinzo por montanhas, pedras e mesas com gatos em uma aventura sem fim.",
      brandAria: "Kinzo Jump, início",
      languageLabel: "Idioma",
      installApp: "Instalar app",
      pauseGame: "Pausar jogo",
      resumeGame: "Continuar jogo",
      tagline: "uma aventura sem fim",
      gameSection: "Jogo Kinzo Jump",
      eyebrow: "O pequeno aventureiro",
      headingStart: "Pule, Kinzo,",
      headingEnd: "pule!",
      distance: "DISTÂNCIA",
      best: "RECORDE",
      sceneDescription: "Kinzo correndo por uma trilha entre árvores e montanhas, às vezes com corvos pousados ou rasantes",
      sceneCaption: "trilha da serra",
      timeDusk: "ANOITECENDO",
      timeAfternoon: "FIM DE TARDE",
      daylightSunset: "O sol está se pondo",
      daylightPassing: "O dia está passando",
      daylightHigh: "O sol ainda está alto",
      startEyebrow: "seu parceiro de aventuras",
      startTitle: "Pequeno no tamanho.",
      startTitleAccent: "Gigante na coragem.",
      instructions: "Pule pedras pequenas e médias; acelere para saltar as grandes. Abaixe-se nas mesas e nos rasantes; pule se um corvo pousar!",
      startButton: "Começar aventura",
      startHint: "⏎ ou aperte espaço",
      pauseEyebrow: "pausa para um petisco?",
      pauseTitle: "Respira, Kinzo.",
      pauseCopy: "A trilha fica por aqui. Quando estiver pronto, é só continuar.",
      resumeButton: "Continuar",
      gameoverEyebrow: "toda aventura merece uma pausa",
      gameoverNewTitle: "Novo recorde, Kinzo!",
      gameoverTitle: "Ops, Kinzo!",
      gameoverNewCopy: "Você correu {distance} metros! Que aventura incrível.",
      gameoverCopy: "Uma trilha e tanto: {distance} metros! Que tal tentar mais uma vez?",
      restartButton: "Tentar de novo",
      touchControls: "Controles táteis",
      slowDown: "Diminuir velocidade",
      crouch: "Abaixar e andar devagar",
      jump: "Pular",
      run: "Correr",
      obstacleWarning: "cuidado com pedras, mesas e corvos",
      controlsTitle: "Como brincar",
      controlsSubtitle: "você no controle!",
      paceTitle: "Dosar o passo",
      paceCopy: "acelere nas pedras grandes",
      jumpCopy: "pedras e corvos pousados",
      crouchTitle: "Abaixar",
      crouchCopy: "mesas e corvos rasantes",
      footerMade: "feito com carinho para o Kinzo",
      footerTagline: "UMA TRILHA, INFINITAS AVENTURAS",
      byAuthor: "por Kosh Narek",
    },
    en: {
      pageTitle: "Kinzo Jump — an endless adventure",
      description: "Run with Kinzo through mountains, rocks, and tables with cats in an endless adventure.",
      brandAria: "Kinzo Jump, home",
      languageLabel: "Language",
      installApp: "Install app",
      pauseGame: "Pause game",
      resumeGame: "Resume game",
      tagline: "an endless adventure",
      gameSection: "Kinzo Jump game",
      eyebrow: "The little adventurer",
      headingStart: "Jump, Kinzo,",
      headingEnd: "jump!",
      distance: "DISTANCE",
      best: "BEST",
      sceneDescription: "Kinzo running along a trail between trees and mountains, with crows sometimes perched or swooping",
      sceneCaption: "mountain trail",
      timeDusk: "DUSK",
      timeAfternoon: "LATE AFTERNOON",
      daylightSunset: "The sun is setting",
      daylightPassing: "The day is moving along",
      daylightHigh: "The sun is still high",
      startEyebrow: "your adventure buddy",
      startTitle: "Small in size.",
      startTitleAccent: "Big on courage.",
      instructions: "Jump over small and medium rocks; speed up to clear the big ones. Crouch to duck under tables and swooping crows; jump if a crow lands on the trail!",
      startButton: "Start adventure",
      startHint: "⏎ or press space",
      pauseEyebrow: "time for a snack break?",
      pauseTitle: "Take a breather, Kinzo.",
      pauseCopy: "The trail can wait. When you're ready, keep going.",
      resumeButton: "Continue",
      gameoverEyebrow: "every adventure deserves a break",
      gameoverNewTitle: "New record, Kinzo!",
      gameoverTitle: "Oops, Kinzo!",
      gameoverNewCopy: "You ran {distance} meters! What an adventure!",
      gameoverCopy: "What a trail: {distance} meters! Want to try again?",
      restartButton: "Try again",
      touchControls: "Touch controls",
      slowDown: "Slow down",
      crouch: "Crouch and slow down",
      jump: "Jump",
      run: "Run",
      obstacleWarning: "watch out for rocks, tables, and crows",
      controlsTitle: "How to play",
      controlsSubtitle: "you're in control!",
      paceTitle: "Set your pace",
      paceCopy: "speed up for large rocks",
      jumpCopy: "rocks and perched crows",
      crouchTitle: "Crouch",
      crouchCopy: "tables and swooping crows",
      footerMade: "made with love for Kinzo",
      footerTagline: "ONE TRAIL, ENDLESS ADVENTURES",
      byAuthor: "by Kosh Narek",
    },
  };
  const SVG_NS = "http://www.w3.org/2000/svg";
  const scene = document.querySelector("#scene");
  const dog = document.querySelector("#dog");
  const dogBody = document.querySelector("#dog-body");
  const dogHead = document.querySelector("#dog-head");
  const dogCollar = document.querySelector("#dog-collar");
  const dogTail = document.querySelector("#dog-tail");
  const dogLegs = [
    { element: document.querySelector("#leg-back-left"), x: -19, phase: 1, front: false, standingPath: "M0 0v12", crawlingPath: "M0 0v3q0 4-5 4h-4" },
    { element: document.querySelector("#leg-back-right"), x: -5, phase: -1, front: false, standingPath: "M0 0v12", crawlingPath: "M0 0v3q0 4-5 4h-4" },
    { element: document.querySelector("#leg-front-left"), x: 10, phase: -1, front: true, standingPath: "M0 0v12", crawlingPath: "M0 0v3q0 3 5 3h5" },
    { element: document.querySelector("#leg-front-right"), x: 24, phase: 1, front: true, standingPath: "M0 0v11", crawlingPath: "M0 0v3q0 3 5 3h5" },
  ];
  const dogShadow = document.querySelector("#dog-shadow");
  const obstaclesLayer = document.querySelector("#obstacles");
  const sceneryLayer = document.querySelector("#scenery");
  const nightOverlay = document.querySelector("#night-overlay");
  const stars = document.querySelector("#stars");
  const sun = document.querySelector("#sun");
  const distanceLabel = document.querySelector("#distance");
  const bestLabel = document.querySelector("#best");
  const timeLabel = document.querySelector("#time-of-day");
  const daylightLabel = document.querySelector("#daylight-label");
  const daylightProgress = document.querySelector("#daylight-progress");
  const startOverlay = document.querySelector("#start-overlay");
  const pauseOverlay = document.querySelector("#pause-overlay");
  const gameoverOverlay = document.querySelector("#gameover-overlay");
  const pauseButton = document.querySelector("#pause-button");
  const languageSelect = document.querySelector("#language-select");
  const installButton = document.querySelector("#install-button");
  const gameoverTitleLabel = document.querySelector("#gameover-title");
  const gameoverCopyLabel = document.querySelector("#gameover-copy");
  const startButton = document.querySelector("#start-button");
  const resumeButton = document.querySelector("#resume-button");
  const restartButton = document.querySelector("#restart-button");

  const playerX = 203;
  const groundY = 438;
  const obstacleSpawnX = 1060;
  const minimumObstacleGap = 440;
  const maxDusk = 0.64;
  const keys = new Set();
  const obstacles = [];
  const scenery = [];
  const best = Number(localStorage.getItem("kinzo-best") || 0);
  const rockVariants = {
    small: {
      width: 54,
      height: 24,
      path: "M3 433 7 423 16 419 22 414 31 416 39 421 48 425 51 434Z",
      highlights: ["M20 417 28 415 33 420 26 423Z", "M37 423 45 425 41 428 34 426Z"],
    },
    medium: {
      width: 74,
      height: 38,
      path: "M4 433 8 417 18 410 27 400 39 404 51 414 65 418 71 434Z",
      highlights: ["M19 411 28 402 39 407 33 416Z", "M46 410 56 416 65 418 58 422 45 417Z"],
    },
    large: {
      width: 94,
      height: 60,
      path: "M4 433 8 414 17 406 24 395 36 386 48 378 60 383 72 388 81 403 88 412 92 433Z",
      highlights: ["M25 398 36 388 47 384 51 394 40 403Z", "M62 386 73 391 80 404 72 407 60 397Z"],
    },
  };
  const tableVariants = {
    small: { width: 112, top: 360 },
    medium: { width: 150, top: 362 },
    large: { width: 220, top: 350 },
  };

  let state = "ready";
  let language = localStorage.getItem("kinzo-language") === "en" ? "en" : "pt-BR";
  let installPrompt = null;
  let gameResult = null;
  let lastFrame = 0;
  let elapsed = 0;
  let distance = 0;
  let speed = 180;
  let jumpVelocity = 0;
  let jumpHeight = 0;
  let spawnIn = 2.6;
  let mountainOffset = 0;
  let forestOffset = 0;
  let sceneryIn = 0.2;
  let runningTime = 0;
  let crouchPose = 0;

  bestLabel.textContent = String(best);

  function t(key) {
    return translations[language][key];
  }

  function renderGameOver() {
    if (!gameResult) return;
    gameoverTitleLabel.textContent = t(gameResult.newRecord ? "gameoverNewTitle" : "gameoverTitle");
    gameoverCopyLabel.textContent = t(gameResult.newRecord ? "gameoverNewCopy" : "gameoverCopy")
      .replace("{distance}", String(gameResult.distance));
  }

  function applyLanguage() {
    const messages = translations[language];
    document.documentElement.lang = language;
    document.title = messages.pageTitle;
    languageSelect.value = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = messages[element.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      element.setAttribute("content", messages[element.dataset.i18nContent]);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", messages[element.dataset.i18nAriaLabel]);
    });
    pauseButton.setAttribute("aria-label", t(state === "paused" ? "resumeGame" : "pauseGame"));
    renderGameOver();
    updateDusk(0);
  }

  applyLanguage();

  function svgElement(tag, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  }

  function makeCowcat(x, yOffset, minX, maxX) {
    const element = svgElement("g", {
      class: "cowcat",
      transform: `translate(${x} ${yOffset})`,
    });
    const artwork = svgElement("g", { class: "cowcat-art" });
    const tail = svgElement("g", { class: "cowcat-tail" });
    tail.append(
      svgElement("path", {
        d: "M15 349q15 0 17-11t-5-13q-6-1-6 5",
        fill: "none",
        stroke: "#292a2e",
        "stroke-width": "5",
        "stroke-linecap": "round",
      }),
      svgElement("path", {
        d: "M24 326q5-1 7 3",
        fill: "none",
        stroke: "#fffaf0",
        "stroke-width": "4",
        "stroke-linecap": "round",
      }),
    );

    const legs = [
      { x: -13, phase: 1 },
      { x: -5, phase: -1 },
      { x: 8, phase: -1 },
      { x: 15, phase: 1 },
    ].map(({ x, phase }) => {
      const leg = svgElement("g");
      leg.append(
        svgElement("path", {
          d: "M0 0v7",
          fill: "none",
          stroke: x < 0 ? "#292a2e" : "#f7f2e8",
          "stroke-width": "4.5",
          "stroke-linecap": "round",
        }),
      );
      return { element: leg, x, phase };
    });

    const body = svgElement("g");
    body.append(
      svgElement("ellipse", { cx: 0, cy: 349, rx: 19, ry: 12, fill: "#fffaf0" }),
      svgElement("path", { d: "M-17 347q-2-10 7-11 8 1 8 8l-8 7Z", fill: "#292a2e" }),
      svgElement("path", { d: "M4 341q10-5 15 3l-5 10-13-3Z", fill: "#292a2e" }),
      svgElement("path", {
        d: "M-8 350q8 4 17 0l1 4q-9 5-19 0Z",
        fill: "#d99a54",
      }),
      svgElement("circle", { cx: 4, cy: 354, r: 1.7, fill: "#fff0c8" }),
    );

    const head = svgElement("g", { class: "cowcat-head" });
    head.append(
      svgElement("path", { d: "m-25 333-4-13 12 8Z", fill: "#292a2e" }),
      svgElement("path", { d: "m-18 328 8-10 5 15Z", fill: "#292a2e" }),
      svgElement("path", { d: "m-25 329-2-5 5 3Z", fill: "#e7a2a0" }),
      svgElement("path", { d: "m-16 327 4-5 1 7Z", fill: "#e7a2a0" }),
      svgElement("ellipse", { cx: -17, cy: 338, rx: 12, ry: 11, fill: "#fffaf0" }),
      svgElement("path", { d: "M-28 333q6-9 12-4l-2 8-10 4Z", fill: "#292a2e" }),
      svgElement("circle", { cx: -22, cy: 336, r: 1.8, fill: "#fffaf0" }),
      svgElement("circle", { cx: -21, cy: 336, r: 0.9, fill: "#292a2e" }),
      svgElement("circle", { cx: -12, cy: 335, r: 1.5, fill: "#292a2e" }),
      svgElement("path", { d: "m-28 339 3-2 3 2-3 2Z", fill: "#d78e91" }),
      svgElement("path", {
        d: "m-30 340-6-2m6 5-7 1m11-3-7 5",
        fill: "none",
        stroke: "#817d75",
        "stroke-width": "1",
        "stroke-linecap": "round",
      }),
      svgElement("path", { d: "M-15 345q3 3 6 0", fill: "none", stroke: "#49413c", "stroke-width": "1.2", "stroke-linecap": "round" }),
    );

    artwork.append(tail, ...legs.map((leg) => leg.element), body, head);
    element.append(artwork);
    return {
      element,
      artwork,
      head,
      tail,
      legs,
      x,
      yOffset,
      minX,
      maxX,
      direction: Math.random() > 0.5 ? 1 : -1,
      phase: Math.random() * Math.PI * 2,
      willLook: Math.random() > 0.4,
      isLooking: false,
      hasLooked: false,
      lookTimer: 0,
    };
  }

  function makeOrangeTabby(x, yOffset) {
    const element = svgElement("g", {
      class: "orange-tabby",
      transform: `translate(${x} ${yOffset})`,
    });
    const artwork = svgElement("g", { class: "orange-tabby-art" });
    const tail = svgElement("path", {
      d: "M36 350q15 0 17-11t-7-13",
      fill: "none",
      stroke: "#d97838",
      "stroke-width": "6",
      "stroke-linecap": "round",
    });
    const legs = svgElement("g");
    legs.append(
      svgElement("path", { d: "M11 355v7m9-7v7m17-7v7m8-7v7", stroke: "#d97838", "stroke-width": "5", "stroke-linecap": "round" }),
    );
    const body = svgElement("g");
    body.append(
      svgElement("ellipse", { cx: 27, cy: 349, rx: 19, ry: 11, fill: "#e9914d" }),
      svgElement("path", { d: "M14 341q4 5 1 11m9-13q5 7 1 15m10-15q5 5 3 11", fill: "none", stroke: "#b65a32", "stroke-width": "3", "stroke-linecap": "round" }),
      svgElement("path", { d: "M14 354q10 3 19 0", fill: "none", stroke: "#fff0d6", "stroke-width": "2", "stroke-linecap": "round" }),
    );
    const head = svgElement("g", { class: "orange-tabby-head" });
    head.append(
      svgElement("path", { d: "m-1 334-2-13 11 8Zm12-6 9-9 3 14Z", fill: "#cf7138" }),
      svgElement("path", { d: "m1 328-1-5 5 3Zm13-1 4-5 1 6Z", fill: "#f0aaa0" }),
      svgElement("ellipse", { cx: 9, cy: 339, rx: 12, ry: 11, fill: "#ed9c58" }),
      svgElement("path", { d: "M0 333q5-7 10-3l-1 8-8 3Z", fill: "#bd5e32" }),
      svgElement("path", { d: "M5 329q4 4 2 9m10-8q-4 4-2 9", fill: "none", stroke: "#bd5e32", "stroke-width": "2", "stroke-linecap": "round" }),
      svgElement("circle", { cx: 4, cy: 337, r: 1.6, fill: "#fff5df" }),
      svgElement("circle", { cx: 4.5, cy: 337, r: 0.8, fill: "#332a27" }),
      svgElement("circle", { cx: 14, cy: 336, r: 1.4, fill: "#332a27" }),
      svgElement("ellipse", { cx: 1, cy: 342, rx: 5, ry: 4, fill: "#ffe0bb" }),
      svgElement("path", { d: "m-2 341 3-2 3 2-3 2Z", fill: "#a84d43" }),
      svgElement("path", { d: "M-3 344q3 3 6 0", fill: "none", stroke: "#633b31", "stroke-width": "1.2", "stroke-linecap": "round" }),
    );
    const paw = svgElement("g", { class: "orange-tabby-paw", transform: "translate(3 344)" });
    paw.append(
      svgElement("path", { d: "M0 0q0 17-7 38", fill: "none", stroke: "#e9914d", "stroke-width": "6", "stroke-linecap": "round" }),
      svgElement("ellipse", { cx: -7, cy: 39, rx: 6, ry: 4.5, fill: "#e9914d" }),
      svgElement("path", { d: "m-11 42-1 3m5-2v4m4-5 1 3", stroke: "#fff0d6", "stroke-width": "1.5", "stroke-linecap": "round" }),
    );

    artwork.append(tail, paw, legs, body, head);
    element.append(artwork);
    return {
      element,
      artwork,
      head,
      paw,
      phase: Math.random() * Math.PI * 2,
      swipeDelay: 0.3 + Math.random() * 1.1,
      swipeTimer: 0,
      isSwiping: false,
    };
  }

  function makeCrow() {
    const element = svgElement("g", { class: "crow", transform: "translate(40 300)" });
    const farWing = svgElement("g", { class: "crow-wing crow-wing-far" });
    farWing.append(
      svgElement("path", {
        d: "M-5 0Q-16-18-34-24l8 13-16-3 13 10-11 3 19 6 16 2Z",
        fill: "#3d4149",
        stroke: "#25272e",
        "stroke-width": "2",
        "stroke-linejoin": "round",
      }),
    );
    const nearWing = svgElement("g", { class: "crow-wing crow-wing-near" });
    nearWing.append(
      svgElement("path", {
        d: "M-3 0Q7-18 24-21l-7 11 16-2L21-2l10 3L13 6-4 6Z",
        fill: "#292c34",
        stroke: "#1d2027",
        "stroke-width": "2",
        "stroke-linejoin": "round",
      }),
    );
    const tail = svgElement("path", {
      d: "M-15 1-37-5l15 11-13 3 21-1Z",
      fill: "#252830",
      stroke: "#17191f",
      "stroke-width": "1.5",
      "stroke-linejoin": "round",
    });
    const body = svgElement("path", {
      d: "M-18 0Q-9-10 3-8q12 0 18 7-5 11-19 12Q-10 10-18 0Z",
      fill: "#292c34",
      stroke: "#191b21",
      "stroke-width": "2",
    });
    const head = svgElement("g");
    head.append(
      svgElement("circle", { cx: 15, cy: -7, r: 7, fill: "#292c34", stroke: "#191b21", "stroke-width": "2" }),
      svgElement("path", { d: "m20-8 15 3-14 4Z", fill: "#d99b50", stroke: "#8e6638", "stroke-width": "1", "stroke-linejoin": "round" }),
      svgElement("circle", { cx: 17, cy: -9, r: 1.5, fill: "#f5ebd4" }),
      svgElement("circle", { cx: 17.5, cy: -9, r: 0.7, fill: "#202127" }),
    );
    const feet = svgElement("path", {
      d: "M1 8v5l-4 2m4-2 4 2m6-7v5l-4 2m4-2 4 2",
      fill: "none",
      stroke: "#b47b43",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
    });
    element.append(farWing, nearWing, tail, body, feet, head);
    return {
      element,
      farWing,
      nearWing,
      baseY: 300,
      phase: Math.random() * Math.PI * 2,
      y: 300,
      isLow: false,
      behavior: Math.random() < 0.12 ? "perched" : "dive",
    };
  }

  function makeObstacle(type, x, size) {
    const group = svgElement("g", { transform: `translate(${x} 0)` });
    let cat = null;
    let orangeCat = null;
    let crow = null;
    let width;
    let height = 0;
    if (type === "rock") {
      const variant = rockVariants[size];
      width = variant.width;
      height = variant.height;
      group.setAttribute("class", `rock-obstacle rock-${size}`);
      group.setAttribute("data-size", size);
      group.append(
        svgElement("ellipse", { cx: width / 2, cy: 437, rx: width / 2 + 5, ry: 5, fill: "#57453c", opacity: ".2" }),
        svgElement("path", {
          d: variant.path,
          fill: "#81766a",
          stroke: "#66594e",
          "stroke-width": "3",
          "stroke-linejoin": "round",
        }),
        ...variant.highlights.map((path, index) =>
          svgElement("path", {
            d: path,
            fill: index === 0 ? "#b5a28a" : "#a19380",
            opacity: index === 0 ? ".8" : ".85",
          }),
        ),
      );
    } else if (type === "table") {
      const variant = tableVariants[size];
      width = variant.width;
      const tabletopY = variant.top;
      const tabletopCurve = width - 4;
      const legTop = tabletopY + 13;
      const legLength = 434 - legTop;
      const leftLeg = 12;
      const rightLeg = width - 24;
      const yOffset = tabletopY - 367;
      group.setAttribute("class", `table-obstacle table-${size}`);
      group.setAttribute("data-size", size);
      group.append(
        svgElement("ellipse", { cx: width / 2, cy: 437, rx: width / 2 + 8, ry: 5, fill: "#57453c", opacity: ".2" }),
        svgElement("path", {
          d: `M${leftLeg} ${legTop}h14l-2 ${legLength}h-10ZM${rightLeg} ${legTop}h14l-2 ${legLength}h-10Z`,
          fill: "#8d5937",
        }),
        svgElement("path", {
          d: `M${leftLeg - 1} 430h13v5H${leftLeg - 2}ZM${rightLeg - 1} 430h13v5h-14Z`,
          fill: "#70452f",
        }),
        svgElement("path", {
          d: `M${leftLeg + 8} ${Math.round(tabletopY + (434 - tabletopY) * 0.48)}h${rightLeg - leftLeg - 8}v7H${leftLeg + 8}Z`,
          fill: "#a5663e",
        }),
        svgElement("path", {
          d: `M2 ${tabletopY}q${tabletopCurve / 2} -8 ${tabletopCurve} 0l-3 15q-${tabletopCurve / 2} 8 -${tabletopCurve} 0Z`,
          fill: "#bd794a",
          stroke: "#8f593b",
          "stroke-width": "2",
          "stroke-linejoin": "round",
        }),
        svgElement("path", {
          d: `M9 ${tabletopY + 3}q${(width - 18) / 2} -7 ${width - 18} 0`,
          fill: "none",
          stroke: "#e0a16a",
          "stroke-width": "2",
          "stroke-linecap": "round",
          opacity: ".8",
        }),
      );
      const hasOrangeCat = size === "large" && Math.random() < 0.58;
      cat = makeCowcat(width * 0.68, yOffset, hasOrangeCat ? width * 0.57 : 34, width - 34);
      group.append(cat.element);
      if (hasOrangeCat) {
        orangeCat = makeOrangeTabby(31, yOffset);
        group.append(orangeCat.element);
      }
    } else {
      width = 80;
      group.setAttribute("class", "crow-obstacle");
      crow = makeCrow();
      group.append(crow.element);
    }

    obstaclesLayer.append(group);
    return { type, x, size, width, height, element: group, passed: false, cat, orangeCat, crow };
  }

  function animateCowcat(obstacle, dt) {
    const cat = obstacle.cat;
    if (!cat) return;

    if (cat.willLook && !cat.hasLooked && obstacle.x < playerX + 260 && obstacle.x > playerX - 100) {
      cat.hasLooked = true;
      cat.isLooking = true;
      cat.lookTimer = 2.5 + Math.random() * 1.3;
    } else if (cat.isLooking) {
      cat.lookTimer -= dt;
      if (cat.lookTimer <= 0) {
        cat.isLooking = false;
        cat.direction = -1;
      }
    }

    if (!cat.isLooking) {
      cat.x += cat.direction * 36 * dt;
      if (cat.x > 109) cat.direction = -1;
      if (cat.x < 39) cat.direction = 1;
    }
    cat.phase += dt * (cat.isLooking ? 2 : 11);
    const facing = cat.isLooking || cat.direction < 0 ? 1 : -1;
    cat.element.setAttribute("transform", `translate(${cat.x} ${cat.yOffset}) scale(${facing} 1)`);
    cat.artwork.setAttribute("transform", `translate(0 ${cat.isLooking ? 0 : Math.abs(Math.sin(cat.phase * 2)) * 0.9})`);
    cat.head.setAttribute("transform", cat.isLooking ? "rotate(9 -17 338)" : "");
    cat.tail.setAttribute("transform", `rotate(${Math.sin(cat.phase) * (cat.isLooking ? 8 : 18)} 15 349)`);
    for (const leg of cat.legs) {
      const stride = cat.isLooking ? 0 : Math.sin(cat.phase) * 13 * leg.phase;
      leg.element.setAttribute("transform", `translate(${leg.x} 356) rotate(${stride})`);
    }
  }

  function animateOrangeCat(obstacle, dt) {
    const cat = obstacle.orangeCat;
    if (!cat) return;

    const nearKinzo = obstacle.x < playerX + 300 && obstacle.x > playerX - 160;
    cat.phase += dt * (nearKinzo ? 11 : 3);
    if (nearKinzo) {
      if (cat.isSwiping) {
        cat.swipeTimer -= dt;
        if (cat.swipeTimer <= 0) {
          cat.isSwiping = false;
          cat.swipeDelay = 0.55 + Math.random() * 1.2;
        }
      } else {
        cat.swipeDelay -= dt;
        if (cat.swipeDelay <= 0) {
          cat.isSwiping = true;
          cat.swipeTimer = 0.65;
        }
      }
    } else {
      cat.isSwiping = false;
      cat.swipeDelay = Math.max(cat.swipeDelay, 0.2);
    }

    const progress = cat.isSwiping ? 1 - cat.swipeTimer / 0.65 : 0;
    const pawAngle = cat.isSwiping ? Math.sin(progress * Math.PI) * 43 : Math.sin(cat.phase) * 2;
    cat.paw.setAttribute("transform", `translate(3 344) rotate(${pawAngle})`);
    cat.artwork.setAttribute("transform", `translate(0 ${cat.isSwiping ? -Math.sin(progress * Math.PI) * 1.5 : 0})`);
    cat.head.setAttribute("transform", nearKinzo ? "rotate(5 9 339)" : "");
  }

  function animateCrow(obstacle, dt) {
    const bird = obstacle.crow;
    if (!bird) return;

    const distanceAhead = obstacle.x - playerX;
    const perches = bird.behavior === "perched";
    const landed = perches && distanceAhead <= 350 && distanceAhead > -120;
    const landingHeight = groundY - 15;
    const heightChange = perches ? landingHeight - bird.baseY : 62;
    let diveProgress = 0;
    let tilt = 0;
    if (distanceAhead > 350) {
      const descentStart = perches ? 600 : 650;
      const descentDistance = perches ? 250 : 300;
      diveProgress = Math.max(0, Math.min(1, (descentStart - distanceAhead) / descentDistance));
      const eased = diveProgress * diveProgress * (3 - 2 * diveProgress);
      bird.y = bird.baseY + heightChange * eased;
      tilt = perches ? 0 : 14 * eased;
    } else if (distanceAhead > -120) {
      bird.y = perches ? landingHeight : bird.baseY + heightChange;
      tilt = perches ? 0 : 14;
    } else {
      const recovery = Math.max(0, Math.min(1, (-120 - distanceAhead) / 180));
      const eased = recovery * recovery * (3 - 2 * recovery);
      bird.y = bird.baseY + heightChange * (1 - eased);
      tilt = perches ? 0 : 14 * (1 - eased);
    }

    bird.isLow = !perches && bird.y > bird.baseY + 48;
    bird.phase += dt * 13;
    const flap = Math.sin(bird.phase) * (landed ? 2 : 48);
    bird.farWing.setAttribute("transform", `rotate(${landed ? -52 + flap : flap} -5 0) scale(${landed ? 0.55 : 1})`);
    bird.nearWing.setAttribute("transform", `rotate(${landed ? 52 - flap : -flap * 0.8} -3 0) scale(${landed ? 0.55 : 1})`);
    bird.element.setAttribute("transform", `translate(40 ${bird.y}) rotate(${tilt} 0 0)`);
  }

  function makeScenery() {
    const x = 1020 + Math.random() * 140;
    const bush = svgElement("g", { transform: `translate(${x} 0)` });
    const size = 0.65 + Math.random() * 0.6;
    bush.setAttribute("opacity", String(0.7 + Math.random() * 0.3));
    bush.append(
      svgElement("ellipse", { cx: 22, cy: 437, rx: 32 * size, ry: 5, fill: "#51473b", opacity: ".22" }),
      svgElement("path", {
        d: `M0 436q-2-22 18-28 2-17 19-15 17-2 19 19 18 2 17 24Z`,
        fill: Math.random() > 0.5 ? "#60734d" : "#7c8655",
      }),
      svgElement("circle", { cx: 19, cy: 409, r: 5 * size, fill: "#91a06a", opacity: ".85" }),
    );
    sceneryLayer.append(bush);
    return { x, element: bush };
  }

  function setDogPose(dt = 1) {
    const targetCrouch = keys.has("ArrowDown") && state === "running" ? 1 : 0;
    crouchPose += (targetCrouch - crouchPose) * Math.min(dt * 12, 1);
    const crawling = crouchPose > 0.5;
    const pace = speed > 255 ? 1 : 0;
    const gaitPhase = runningTime * 8.5;
    const stride = crawling ? 12 : 17 + pace * 18;
    const bounce = jumpHeight === 0
      ? Math.abs(Math.sin(gaitPhase * 2)) * (crawling ? 0.5 : 1.3 + pace * 1.5)
      : 0;
    dog.setAttribute("transform", `translate(${playerX} ${groundY - jumpHeight - bounce})`);
    dogBody.setAttribute("transform", `translate(0 ${5 * crouchPose})`);
    dogHead.setAttribute("transform", `translate(0 ${23 * crouchPose}) rotate(${4 * crouchPose} 13 -47)`);
    dogCollar.setAttribute("transform", `translate(0 ${12 * crouchPose})`);
    dogTail.setAttribute("transform", `translate(0 ${5 * crouchPose}) rotate(${Math.sin(gaitPhase) * (8 + pace * 5)} -27 -30)`);
    for (const leg of dogLegs) {
      const swing = Math.sin(gaitPhase) * stride * leg.phase;
      const path = leg.element.firstElementChild;
      path.setAttribute("d", crawling ? leg.crawlingPath : leg.standingPath);
      leg.element.setAttribute("transform", `translate(${leg.x} ${crawling ? (leg.front ? -6 : -8) : -13}) rotate(${swing})`);
    }
    dogShadow.setAttribute("rx", String(34 + jumpHeight * 0.12));
    dogShadow.setAttribute("opacity", String(Math.max(0.1, 0.26 - jumpHeight / 500)));
  }

  function startGame() {
    gameResult = null;
    elapsed = 0;
    distance = 0;
    speed = 180;
    jumpVelocity = 0;
    jumpHeight = 0;
    spawnIn = 2.3;
    runningTime = 0;
    mountainOffset = 0;
    forestOffset = 0;
    sceneryIn = 0.2;
    obstacles.splice(0);
    scenery.splice(0);
    obstaclesLayer.replaceChildren();
    sceneryLayer.replaceChildren();
    distanceLabel.textContent = "0";
    state = "running";
    startOverlay.classList.add("hidden");
    pauseOverlay.classList.add("hidden");
    gameoverOverlay.classList.add("hidden");
    pauseButton.disabled = false;
    pauseButton.setAttribute("aria-label", t("pauseGame"));
    keys.clear();
    lastFrame = performance.now();
    requestAnimationFrame(frame);
  }

  function endGame() {
    state = "gameover";
    keys.clear();
    pauseButton.disabled = true;
    const roundedDistance = Math.floor(distance);
    gameResult = { newRecord: roundedDistance > best, distance: roundedDistance };
    renderGameOver();
    if (roundedDistance > best) {
      localStorage.setItem("kinzo-best", String(roundedDistance));
      bestLabel.textContent = String(roundedDistance);
    }
    gameoverOverlay.classList.remove("hidden");
  }

  function setPaused(paused) {
    if (paused && state === "running") {
      state = "paused";
      keys.clear();
      pauseOverlay.classList.remove("hidden");
      pauseButton.setAttribute("aria-label", t("resumeGame"));
    } else if (!paused && state === "paused") {
      state = "running";
      pauseOverlay.classList.add("hidden");
      pauseButton.setAttribute("aria-label", t("pauseGame"));
      lastFrame = performance.now();
      requestAnimationFrame(frame);
    }
  }

  function spawnObstacle() {
    const previousGroundObstacle = [...obstacles].reverse().find((obstacle) => obstacle.type === "rock" || obstacle.type === "table");
    const previousObstacle = obstacles.at(-1);
    const crowChance = Math.min(0.32, Math.max(0, (elapsed - 30) / 80) * 0.32);
    const spawnCrow =
      elapsed >= 30 && previousObstacle?.type !== "crow" && Math.random() < crowChance;
    const type = spawnCrow
      ? "crow"
      : previousGroundObstacle?.type === "rock"
        ? "table"
        : previousGroundObstacle?.type === "table"
          ? "rock"
          : Math.random() > 0.5
            ? "rock"
            : "table";
    const sizeRoll = type === "crow" ? 0.5 : Math.random();
    const size = type === "crow" ? "medium" : sizeRoll < 0.3 ? "small" : sizeRoll < 0.75 ? "medium" : "large";
    obstacles.push(makeObstacle(type, obstacleSpawnX, size));
    const difficulty = Math.min(elapsed / 140, 0.8);
    spawnIn = 1.8 + Math.random() * 1.2 - difficulty * 0.5;
  }

  function checkCollision(obstacle) {
    const isRock = obstacle.type === "rock";
    const isCrow = obstacle.type === "crow";
    if (isCrow && obstacle.crow.behavior === "perched") {
      if (obstacle.x + 75 < playerX - 20 || obstacle.x + 3 > playerX + 22) return false;
      return jumpHeight < 32;
    }
    const left = obstacle.x + 4;
    const right = obstacle.x + obstacle.width;
    const playerLeft = playerX - (isRock ? 20 : 28);
    const playerRight = playerX + (isRock ? 22 : 34);
    if (right < playerLeft || left > playerRight) return false;
    if (isCrow) return obstacle.crow.isLow && !(keys.has("ArrowDown") && state === "running");
    if (isRock) {
      if (obstacle.size === "large" && speed < 320) return true;
      return jumpHeight < Math.max(0, obstacle.height - 4);
    }
    return !(keys.has("ArrowDown") && state === "running");
  }

  function updateDusk(dt) {
    const dusk = Math.min(elapsed / 175, 1) * maxDusk;
    nightOverlay.setAttribute("opacity", dusk.toFixed(3));
    stars.setAttribute("opacity", Math.max(0, (dusk - 0.2) / 0.8).toFixed(2));
    sun.setAttribute("cy", String(128 + dusk * 190));
    sun.setAttribute("opacity", String(Math.max(0, 0.9 - dusk * 1.5)));
    daylightProgress.style.width = `${Math.max(0, 100 - (dusk / maxDusk) * 100)}%`;
    if (dusk > 0.46) {
      timeLabel.textContent = t("timeDusk");
      daylightLabel.textContent = t("daylightSunset");
    } else if (dusk > 0.08) {
      timeLabel.textContent = t("timeAfternoon");
      daylightLabel.textContent = t("daylightPassing");
    } else {
      timeLabel.textContent = t("timeAfternoon");
      daylightLabel.textContent = t("daylightHigh");
    }
  }

  function update(dt) {
    elapsed += dt;
    const accelerating = keys.has("ArrowRight");
    const braking = keys.has("ArrowLeft");
    const crouching = keys.has("ArrowDown");
    const targetSpeed = crouching ? 105 : braking && !accelerating ? 105 : accelerating ? 340 : 195;
    speed += (targetSpeed - speed) * Math.min(dt * 3.2, 1);
    runningTime += dt * (speed / 195);
    distance += speed * dt / 10;

    if (jumpVelocity > 0 || jumpHeight > 0) {
      jumpHeight += jumpVelocity * dt;
      jumpVelocity -= 1050 * dt;
      if (jumpHeight <= 0) {
        jumpHeight = 0;
        jumpVelocity = 0;
      }
    }
    setDogPose(dt);

    mountainOffset = (mountainOffset + speed * dt * 0.06) % 1000;
    forestOffset = (forestOffset + speed * dt * 0.25) % 1000;
    document.querySelector("#mountains").setAttribute("transform", `translate(${-mountainOffset} 0)`);
    document.querySelector("#forest").setAttribute("transform", `translate(${-forestOffset} 0)`);

    spawnIn -= dt;
    const previousObstacle = obstacles.at(-1);
    const hasRoomForNextObstacle =
      !previousObstacle ||
      previousObstacle.x + previousObstacle.width <= obstacleSpawnX - minimumObstacleGap;
    if (spawnIn <= 0 && hasRoomForNextObstacle) spawnObstacle();
    sceneryIn -= dt;
    if (sceneryIn <= 0) {
      scenery.push(makeScenery());
      sceneryIn = 0.75 + Math.random() * 1.1;
    }

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obstacle = obstacles[i];
      obstacle.x -= speed * dt;
      obstacle.element.setAttribute("transform", `translate(${obstacle.x} 0)`);
      animateCowcat(obstacle, dt);
      animateOrangeCat(obstacle, dt);
      animateCrow(obstacle, dt);
      if (checkCollision(obstacle)) {
        endGame();
        return;
      }
      if (!obstacle.passed && obstacle.x + obstacle.width < playerX) obstacle.passed = true;
      if (obstacle.x < -160) {
        obstacle.element.remove();
        obstacles.splice(i, 1);
      }
    }

    for (let i = scenery.length - 1; i >= 0; i--) {
      const detail = scenery[i];
      detail.x -= speed * dt;
      detail.element.setAttribute("transform", `translate(${detail.x} 0)`);
      if (detail.x < -110) {
        detail.element.remove();
        scenery.splice(i, 1);
      }
    }

    distanceLabel.textContent = String(Math.floor(distance));
    updateDusk(dt);
  }

  function frame(timestamp) {
    if (state !== "running") return;
    const dt = Math.min((timestamp - lastFrame) / 1000, 0.04);
    lastFrame = timestamp;
    update(dt);
    if (state === "running") requestAnimationFrame(frame);
  }

  function keyDown(event) {
    if (event.target === languageSelect) return;
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
    if (event.key === "Escape" || event.key.toLowerCase() === "p") {
      setPaused(state === "running");
      return;
    }
    if (event.key === " " && (state === "ready" || state === "gameover")) {
      startGame();
      return;
    }
    if (event.key === " " && state === "paused") {
      setPaused(false);
      return;
    }
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) {
      const isNewPress = !keys.has(event.key);
      if (state === "ready") startGame();
      keys.add(event.key);
      if (isNewPress && event.key === "ArrowUp" && jumpHeight === 0 && !keys.has("ArrowDown")) {
        jumpVelocity = 430;
      }
    }
  }

  function keyUp(event) {
    if (event.target === languageSelect) return;
    keys.delete(event.key);
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", " "].includes(event.key)) event.preventDefault();
  }

  window.addEventListener("keydown", keyDown);
  window.addEventListener("keyup", keyUp);
  window.addEventListener("blur", () => keys.clear());
  startButton.addEventListener("click", startGame);
  restartButton.addEventListener("click", startGame);
  resumeButton.addEventListener("click", () => setPaused(false));
  pauseButton.addEventListener("click", () => setPaused(state === "running"));
  languageSelect.addEventListener("change", () => {
    language = languageSelect.value;
    localStorage.setItem("kinzo-language", language);
    applyLanguage();
  });

  installButton.addEventListener("click", async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installButton.hidden = true;
  });

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    installPrompt = event;
    installButton.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    installPrompt = null;
    installButton.hidden = true;
  });

  document.querySelectorAll("[data-control]").forEach((button) => {
    const key = button.dataset.control;
    button.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      button.setPointerCapture(event.pointerId);
      button.classList.add("pressed");
      const isNewPress = !keys.has(key);
      keys.add(key);
      if (state === "ready") startGame();
      if (isNewPress && key === "ArrowUp" && jumpHeight === 0 && !keys.has("ArrowDown")) {
        jumpVelocity = 430;
      }
    });
    const release = () => {
      keys.delete(key);
      button.classList.remove("pressed");
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });

  setDogPose();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./service-worker.js")
        .catch((error) => console.error("Kinzo Jump: não foi possível registrar o service worker.", error));
    });
  }
})();
