(function () {
  window.CH = window.CH || {};

  // Level 2 – Mirror Alignment Chambers
  // Phase 6 – The Mirror Gate (Level 2 Finale · Easy–Medium)
  //
  // TWO independent multi-bounce sunlight lanes must BOTH remain illuminated simultaneously
  // to keep the Ancient Mirror Gate unlocked! If either beam breaks, its collector cools
  // down and the massive bronze-and-stone gate seals again!
  //
  // Exact zero-crosstalk verified geometry:
  //   PATH 1 — High Sky Lane -> Upper Gate Collector (2040, 224):
  //     Roof Oculus 1 (420, 112) -> Lift Mirror M1 (420, rail y=268..454, starts blocked HIGH at y=276!)
  //       -> Lower M1 to y ≈ 444 & tilt RIGHT (43.9°..48.9°) under stone-west-hang -> hits Relay M2 (940, 466)!
  //       -> Tilt M2 steeply UP-RIGHT (-10.8°..-5.3°) OVER M4 -> hits Fixed Sky-Reflector M3 (1620, 214)!
  //       -> M3 (exact angle 2.9760 rad) beams straight RIGHT into Upper Gate Collector (2040, 224)!
  //     (Bonus Secret: Raise M1 to y=276 & tilt LEFT -42.5°..-34.0° -> hits West Relic Prism (172, 212)!)
  //
  //   PATH 2 — Low Hearth Lane -> Lower Gate Collector (2040, 434):
  //     Roof Oculus 2 (1380, 112) -> Sun-Mount M4 (1380, 418)
  //       -> Tilt RIGHT (45.3°..54.3°) -> hits Relay M5 (1680, 466)!
  //       -> Tilt M5 gently (-2.2°..6.8°) -> shoots cleanly beneath the gate divider into
  //          Lower Gate Collector (2040, 434)!
  window.CH.createLevel2Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l2p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor across the entire Mirror Gate Hall
      { id: 'l2p6-floor-main', x: 36, y: 560, w: 2660, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l2p6-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Secret Upper Alcove beneath the Relic Prism
      { id: 'l2p6-west-rack', x: 132, y: 468, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l2p6-west-alcove', x: 102, y: 374, w: 126, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Glazed mirror plinths
      { id: 'l2p6-m2-plinth', x: 866, y: 524, w: 148, h: 36, type: 'glazed', surface: 'stone' },
      { id: 'l2p6-m4-plinth', x: 1306, y: 486, w: 148, h: 74, type: 'glazed', surface: 'stone' },
      { id: 'l2p6-m5-plinth', x: 1606, y: 524, w: 148, h: 36, type: 'glazed', surface: 'stone' },

      // Carved sandstone obstacles
      { id: 'l2p6-stone-west', x: 650, y: 120, w: 66, h: 260, type: 'obstacle', surface: 'stone' },
      { id: 'l2p6-stone-divider', x: 1810, y: 294, w: 62, h: 68, type: 'obstacle', surface: 'stone' },

      // Ceremonial East Mirror Gate Dais & Lintel
      { id: 'l2p6-gate-dais', x: 2180, y: 520, w: 516, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l2p6-gate-lintel', x: 2212, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l2p6-wall-right', x: 2656, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // The Ancient Mirror Gate stays unlocked ONLY while BOTH sustained collectors stay lit!
    const doors = [
      {
        id: 'l2p6-mirror-gate',
        x: 2219,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requireSustained: true,
        requiresAllIds: ['l2p6-col-top', 'l2p6-col-bot'],
      },
    ];

    // Five bronze mirrors forming TWO zero-crosstalk lanes (High & Low)
    const mirrors = [
      // --- PATH 1: High Sky Lane ---
      {
        id: 'l2p6-m1',
        label: 'High Lift Mirror M1',
        x: 420,
        y: 276, // Starts HIGH -> blocked by hanging west stone! Slide down with W/S!
        pedestalBaseY: 560,
        railMinY: 268,
        railMaxY: 454,
        radius: 42,
        angle: 0.78, // ~44.7° — visually hits west stone monolith
        minAngle: -0.95,
        maxAngle: 1.05,
        receivesSunlight: true,
        sourceX: 420,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p6-m2',
        label: 'Sky Relay M2',
        x: 940,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.24, // starts pointing low — tilt up to ~-8.8° to hit Sky-Reflector M3!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l2p6-m3-fixed',
        label: 'Fixed Sky-Reflector',
        x: 1620,
        y: 214,
        ceilingMount: true,
        mountTopY: 120,
        radius: 44,
        // Exact bisector angle bouncing M2's ray straight RIGHT into Upper Gate Collector!
        angle: 2.9760,
        fixed: true,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },

      // --- PATH 2: Low Hearth Lane ---
      {
        id: 'l2p6-m4',
        label: 'Lower Sun Mirror M4',
        x: 1380,
        y: 418,
        pedestalBaseY: 486,
        radius: 42,
        angle: 0.22, // starts aimed high — tilt right to ~50° to hit Relay M5!
        minAngle: -0.85,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 1380,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l2p6-m5',
        label: 'Gate Relay M5',
        x: 1680,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: -0.35, // starts tilted up into divider — adjust near level (~2°) into Lower Collector!
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // Twin SUSTAINED Gate Collectors — both must stay illuminated to keep the Mirror Gate open!
    const receptors = [
      {
        id: 'l2p6-col-top',
        x: 2040,
        y: 224,
        radius: 42,
        kind: 'collector',
        label: 'Upper Gate Collector',
        required: true,
        sustained: true,
        decayRate: 0.28,
        charge: 0,
        chargeTime: 1.15,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p6-mirror-gate',
      },
      {
        id: 'l2p6-col-bot',
        x: 2040,
        y: 434,
        radius: 42,
        kind: 'collector',
        label: 'Lower Gate Collector',
        required: true,
        sustained: true,
        decayRate: 0.28,
        charge: 0,
        chargeTime: 1.15,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l2p6-mirror-gate',
      },
      {
        id: 'l2p6-secret-prism',
        x: 172,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Mirror Gate Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l2p6-s10',
      },
    ];

    const conduits = [
      {
        id: 'l2p6-cond-top',
        triggerId: 'l2p6-col-top',
        points: [
          { x: 2040, y: 180 },
          { x: 2040, y: 158 },
          { x: 2420, y: 158 },
          { x: 2420, y: 268 },
        ],
      },
      {
        id: 'l2p6-cond-bot',
        triggerId: 'l2p6-col-bot',
        points: [
          { x: 2040, y: 478 },
          { x: 2040, y: 500 },
          { x: 2180, y: 500 },
          { x: 2180, y: 444 },
          { x: 2420, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l2p6-s1', x: 212, y: 514, bob: 0.0 },
      { id: 'l2p6-s2', x: 544, y: 514, bob: 0.6 },
      { id: 'l2p6-s3', x: 760, y: 514, bob: 1.2 },
      { id: 'l2p6-s4', x: 940, y: 404, bob: 1.8 },
      { id: 'l2p6-s5', x: 1148, y: 454, bob: 2.4 },
      { id: 'l2p6-s6', x: 1380, y: 362, bob: 3.0 },
      { id: 'l2p6-s7', x: 1544, y: 514, bob: 3.6 },
      { id: 'l2p6-s8', x: 1680, y: 404, bob: 4.2 },
      { id: 'l2p6-s9', x: 2136, y: 514, bob: 4.8 },
      // Secret golden relic revealed by raising M1 and tilting leftward onto the West Prism!
      { id: 'l2p6-s10', x: 162, y: 326, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l2p6-secret-prism' },
    ];

    const pots = [
      { id: 'l2p6-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p6-p2', x: 1176, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l2p6-p3', x: 1940, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    const checkpoints = [
      { id: 'l2p6-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l2p6-cp-mid', x: 1126, y: 560, lit: false, glow: 0 },
      { id: 'l2p6-cp-east', x: 2112, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l2p6-tablet-1',
        x: 242,
        y: 560,
        tag: 'Chamber Log · VI',
        title: 'The Living Mirror Gate',
        body: 'Unlike earlier seals, the two Gate Collectors hold NO permanent charge. Both the High Sky Lane (M1 → M2 → Sky-Reflector) and the Low Hearth Lane (M4 → M5) must STAY illuminated simultaneously to keep the Ancient Mirror Gate unlocked!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l2p6-tablet-2',
        x: 1860,
        y: 560,
        tag: 'Final Seal Inscription',
        title: 'Unbroken Harmony',
        body: 'If either ray drifts away, its collector cools and the heavy bronze shutter descends once more. Maintain both steady shafts of golden light and step through to complete Level 2!',
        prompt: 'Read Seal',
      },
    ];

    const glyphs = [
      { id: 'l2p6-g-m1', x: 420, y: 212, kind: 'mirror', label: '1 · LOWER M1 & AIM → M2', keys: ['E', 'W/S'] },
      { id: 'l2p6-g-m2', x: 940, y: 374, kind: 'mirror', label: '2 · AIM HIGH → REFLECTOR', keys: ['E', '← / →'] },
      { id: 'l2p6-g-m4', x: 1380, y: 342, kind: 'mirror', label: '3 · M4 → M5', keys: ['E', '→'] },
      { id: 'l2p6-g-m5', x: 1680, y: 374, kind: 'mirror', label: '4 · LOWER COLLECTOR', keys: ['E', '← / →'] },
      { id: 'l2p6-g-col', x: 2040, y: 152, kind: 'target', label: 'KEEP BOTH LIT', keys: [] },
    ];

    const sunbeams = [
      { x: 168, width: 112, skew: 100, alpha: 0.1 },
      { x: 2390, width: 240, skew: 96, alpha: 0.25, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 160, color: '#a87d2d' },
      { kind: 'banner', x: 760, y: 124, len: 164, color: '#2e6b8a' },
      { kind: 'mosaic-panel', x: 1080, y: 238, w: 136, h: 100 },
      { kind: 'banner', x: 1860, y: 124, len: 154, color: '#a87d2d' },
      { kind: 'kiln-gate', x: 2420, y: 520 },
      { kind: 'amphora-cluster', x: 2318, y: 520 },
      { kind: 'amphora-cluster', x: 2522, y: 520 },
    ];

    const pillars = [310, 740, 1220, 1780, 2180, 2636];

    return {
      levelIndex: 2,
      phaseIndex: 6,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 2 · Phase 6',
      subtitle: 'The Mirror Gate',
      worldWidth: 2696,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2360, y: 360, w: 128, h: 162 },
      killY: 840,
      oculusXs: [420, 1380],
      platforms,
      doors,
      mirrors,
      receptors,
      conduits,
      shards,
      pots,
      checkpoints,
      tablets,
      glyphs,
      sunbeams,
      props,
      pillars,
    };
  };
})();
