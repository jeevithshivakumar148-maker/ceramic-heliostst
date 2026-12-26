(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard)
  // Phase 1 – Connected Kiln Chambers
  //
  // Interconnected kiln rooms separated by an interior sealed Chamber Gate:
  //   - Room 1 (West Thermal Atrium, x: 36..1080): Navigate the pulsing thermal
  //     crack and align Atrium Mirror 1 (500, 444 -> +23.4°) to ignite the
  //     First Collector (880, 260), unsealing the Interior Chamber Gate (1087, 388)!
  //   - Room 2 (East Kiln Vault, x: 1136..2290): Cross the unstable slab over
  //     Trench 2 and align Vault Mirror 2 (1800, 444 -> +22.8°) to ignite the
  //     Vault Collector (2160, 260), unsealing the Network Exit Gate (2297, 348)!
  window.CH.createLevel8Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Room 1: West Thermal Atrium (x: 36..1420, y=560)
      { id: 'l8p1-floor-west', x: 36, y: 560, w: 1384, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l8p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Atrium Mirror 1 Dais (x: 500)
      { id: 'l8p1-m1-step-l', x: 368, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l8p1-m1-dais', x: 426, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l8p1-m1-step-r', x: 574, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Optional upper Atrium scaffold
      { id: 'l8p1-west-rack', x: 690, y: 472, w: 124, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Interior Chamber Wall & Gate Lintel separating Room 1 & Room 2
      { id: 'l8p1-mid-lintel', x: 1080, y: -120, w: 56, h: 508, type: 'wall', surface: 'stone' },

      // Room 2: Trench 2 Unstable Crossing (x: 1420..1620, y=636)
      { id: 'l8p1-trench-2', x: 1420, y: 636, w: 200, h: 224, type: 'stone', surface: 'stone' },
      { id: 'l8p1-u1', x: 1468, y: 512, w: 104, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.4 },

      // Room 2: East Kiln Vault Floor (x: 1620..2680, y=560)
      { id: 'l8p1-floor-east', x: 1620, y: 560, w: 1060, h: 300, type: 'stone', surface: 'stone' },

      // Vault Mirror 2 Dais (x: 1800)
      { id: 'l8p1-m2-step-l', x: 1668, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l8p1-m2-dais', x: 1726, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l8p1-m2-step-r', x: 1874, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Exit Dais & Sealed Network Gate Lintel
      { id: 'l8p1-gate-dais', x: 2260, y: 520, w: 420, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p1-gate-lintel', x: 2290, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l8p1-wall-right', x: 2640, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p1-gate-mid',
        x: 1087,
        y: 388,
        w: 42,
        h: 172,
        closedY: 388,
        openY: 222,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p1-col-1'],
      },
      {
        id: 'l8p1-gate-exit',
        x: 2297,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p1-col-1', 'l8p1-col-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p1-tc-1', x: 256, y: 560, w: 92, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 0.3 },
      { id: 'l8p1-tc-2', x: 1426, y: 636, w: 188, h: 16, state: 'active' },
      { id: 'l8p1-tc-3', x: 1966, y: 560, w: 96, h: 16, state: 'active' },
    ];

    const mirrors = [
      {
        id: 'l8p1-m1',
        label: 'Atrium Mirror 1',
        x: 500,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: -0.06, // aligns at ~+23.4°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 400,
        sourceY: 124,
        incomingDir: { x: 0.298, y: 0.954 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p1-m2',
        label: 'Vault Mirror 2',
        x: 1800,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: -0.06, // aligns at ~+22.8°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1700,
        sourceY: 124,
        incomingDir: { x: 0.298, y: 0.954 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l8p1-col-1',
        x: 880,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Atrium Collector 1',
        stageLabel: 'ROOM 1',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p1-gate-mid',
      },
      {
        id: 'l8p1-col-2',
        x: 2160,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Vault Collector 2',
        stageLabel: 'ROOM 2',
        required: true,
        charge: 0,
        chargeTime: 1.8,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p1-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l8p1-cond-1', triggerId: 'l8p1-col-1', points: [{ x: 880, y: 308 }, { x: 880, y: 460 }, { x: 1108, y: 460 }, { x: 1108, y: 388 }] },
      { id: 'l8p1-cond-2', triggerId: 'l8p1-col-2', points: [{ x: 2160, y: 308 }, { x: 2160, y: 500 }, { x: 2260, y: 500 }, { x: 2260, y: 444 }, { x: 2470, y: 444 }] },
    ];

    const shards = [
      { id: 'l8p1-s1', x: 204, y: 514, bob: 0.0 },
      { id: 'l8p1-s2', x: 500, y: 374, bob: 0.6 },
      { id: 'l8p1-s3', x: 752, y: 422, bob: 1.2 },
      { id: 'l8p1-s4', x: 960, y: 514, bob: 1.8 },
      { id: 'l8p1-s5', x: 1240, y: 514, bob: 2.4 },
      { id: 'l8p1-s6', x: 1520, y: 462, bob: 3.0 },
      { id: 'l8p1-s7', x: 1800, y: 374, bob: 3.6 },
      { id: 'l8p1-s8', x: 2014, y: 492, bob: 4.2 },
      { id: 'l8p1-s9', x: 2180, y: 514, bob: 4.8 },
      { id: 'l8p1-s10', x: 2360, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l8p1-p1', x: 192, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l8p1-p2', x: 1310, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l8p1-p3', x: 2406, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l8p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l8p1-cp-mid', x: 1220, y: 560, lit: false, glow: 0 },
      { id: 'l8p1-cp-east', x: 2210, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p1-tablet-1',
        x: 210,
        y: 560,
        tag: 'Network Log · VIII-1',
        title: 'Connected Kiln Chambers',
        body: 'This subterranean network links sealed chambers by solar gates. Ignite Atrium Collector 1 (+23.4°) to unseal the Interior Chamber Gate into the East Kiln Vault!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p1-tablet-2',
        x: 1280,
        y: 560,
        tag: 'Vault Access',
        title: 'East Kiln Vault',
        body: 'Cross the unstable ceramic span over the thermal trench and ignite Vault Collector 2 (+22.8°) to unseal the exit!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p1-g-m1', x: 500, y: 340, kind: 'mirror', label: 'ROOM 1 · UNSEAL INNER GATE →', keys: ['E', 'A/D'] },
      { id: 'l8p1-g-m2', x: 1800, y: 340, kind: 'mirror', label: 'ROOM 2 · UNSEAL EXIT →', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 400, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 1700, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#ff5c39' },
      { kind: 'mosaic-panel', x: 700, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1940, y: 124, len: 164, color: '#e6a83e' },
      { kind: 'kiln-gate', x: 2470, y: 520 },
      { kind: 'amphora-cluster', x: 2366, y: 520 },
      { kind: 'amphora-cluster', x: 2570, y: 520 },
    ];

    const pillars = [310, 880, 1340, 1980, 2260, 2620];

    return {
      levelIndex: 8,
      phaseIndex: 1,
      sunTheme: 'evening',
      sunWindows: [
        { x: 400, y: 124, rx: 32, ry: 22 },
        { x: 1700, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 8 · Phase 1',
      subtitle: 'Connected Kiln Chambers',
      worldWidth: 2680,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2410, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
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
