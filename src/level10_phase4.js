(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level)
  // Phase 4 – The Last Thermal Passage
  //
  // Navigate the final thermal crack gauntlet (3160px) to reach and awaken
  // the Central Sunlight Control System:
  //   1. Sector 1 (36..920): Staggered pulsing vents tc-1/tc-2 & unstable slabs u1/u2.
  //   2. Sector 2 (920..1760): Cross unstable slabs u3/u4 over active magma pit tc-3
  //      to retrieve Blue (-) from loft-1 -> Socket 1 (1408, 456) to bridge Chasm 1.
  //   3. Sector 3 (1760..3160): Cross pulsing vent tc-4 & u5 into the Central Sunlight
  //      Control System, aligning Control Mirror 1 (+35.9°) beneath obs-1 ->
  //      Control Mirror 2 (-26.9°) -> Central Control Collector (2740, 210)!
  window.CH.createLevel10Phase4 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p4-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Sector 1 & 2 Pier (x: 36..1460, y=500)
      { id: 'l10p4-west', x: 36, y: 500, w: 1424, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p4-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p4-u1', x: 320, y: 422, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p4-u2', x: 520, y: 396, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p4-safe-1', x: 700, y: 458, w: 140, h: 42, type: 'glazed', surface: 'stone' },

      // Sector 2 Over-Pit Stepping Stones -> Polarity Loft
      { id: 'l10p4-u3', x: 960, y: 422, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l10p4-u4', x: 1120, y: 374, w: 94, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.25, respawnTime: 2.2 },
      { id: 'l10p4-loft-1', x: 1250, y: 336, w: 132, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 1460..1760)
      { id: 'l10p4-pit-1', x: 1460, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Sector 3: Central Sunlight Control System (x: 1760..3160, y=500)
      { id: 'l10p4-east', x: 1760, y: 500, w: 1400, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p4-u5', x: 1930, y: 422, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p4-m1-dais', x: 2176, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p4-obs-1', x: 2420, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l10p4-m2-dais', x: 2516, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Ceremonial Control Gate Dais & Lintel
      { id: 'l10p4-gate-dais', x: 2830, y: 460, w: 330, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p4-gate-lintel', x: 2860, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p4-wall-right', x: 3120, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p4-gate',
        x: 2867,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p4-col-1'],
        requiresAllSockets: ['l10p4-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p4-tc-1', x: 280, y: 500, w: 110, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 0.2 },
      { id: 'l10p4-tc-2', x: 490, y: 500, w: 120, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 2.0 },
      { id: 'l10p4-tc-3', x: 930, y: 500, w: 300, h: 16, state: 'active' },
      { id: 'l10p4-tc-ch1', x: 1466, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p4-tc-4', x: 1920, y: 500, w: 120, h: 16, state: 'cool', cyclePeriod: 4.4, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 0.8 },
    ];

    const polarityBlocks = [
      { id: 'l10p4-b-1', polarity: 'neg', x: 1294, y: 292, w: 44, h: 44, homeX: 1294, homeY: 292, minX: 1230, maxX: 1444, fixed: false },
      { id: 'l10p4-b-1-anchor', polarity: 'pos', x: 1766, y: 456, w: 44, h: 44, homeX: 1766, homeY: 456, minX: 1766, maxX: 1766, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l10p4-sock-1', x: 1408, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l10p4-b-1-anchor', bridgeId: 'l10p4-br-1', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l10p4-br-1', x: 1460, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l10p4-m1',
        label: 'Control Mirror 1',
        x: 2240,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2140,
        sourceY: 120,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p4-m2',
        label: 'Control Mirror 2',
        x: 2580,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.16, // aligns at -26.9° (-0.4688 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l10p4-col-1',
        x: 2740,
        y: 210,
        radius: 44,
        kind: 'collector',
        label: 'Central Control Collector',
        stageLabel: 'CONTROL',
        required: true,
        charge: 0,
        chargeTime: 1.7,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p4-gate',
      },
    ];

    const conduits = [
      { id: 'l10p4-cond-1', triggerId: 'l10p4-col-1', points: [{ x: 2740, y: 258 }, { x: 2740, y: 460 }, { x: 2830, y: 460 }, { x: 2830, y: 420 }, { x: 3000, y: 420 }] },
    ];

    const shards = [
      { id: 'l10p4-s1', x: 367, y: 372, bob: 0.0 },
      { id: 'l10p4-s2', x: 567, y: 346, bob: 0.6 },
      { id: 'l10p4-s3', x: 770, y: 410, bob: 1.2 },
      { id: 'l10p4-s4', x: 1007, y: 372, bob: 1.8 },
      { id: 'l10p4-s5', x: 1167, y: 324, bob: 2.4 },
      { id: 'l10p4-s6', x: 1610, y: 454, bob: 3.0 },
      { id: 'l10p4-s7', x: 1978, y: 372, bob: 3.6 },
      { id: 'l10p4-s8', x: 2240, y: 358, bob: 4.2 },
      { id: 'l10p4-s9', x: 2580, y: 358, bob: 4.8 },
      { id: 'l10p4-s10', x: 2920, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l10p4-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p4-p2', x: 730, y: 458, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 458 },
      { id: 'l10p4-p3', x: 2964, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l10p4-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p4-cp-2', x: 770, y: 458, lit: false, glow: 0 },
      { id: 'l10p4-cp-3', x: 1844, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p4-tablet-1',
        x: 214,
        y: 500,
        tag: 'Last Thermal Passage · X-4',
        title: 'Through the Final Heat',
        body: 'Cross the pulsing thermal vents and unstable clay steps to reach the Central Sunlight Control System. Lock Blue (-) across the chasm along the way!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l10p4-tablet-2',
        x: 2104,
        y: 500,
        tag: 'Sunlight Control',
        title: 'Awaken Central Control',
        body: 'Aim Control Mirror 1 (+35.9°) beneath the stone monolith to Control Mirror 2 (-26.9°) and ignite the Central Control Collector!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l10p4-g-s1', x: 1430, y: 394, kind: 'bridge', label: 'THERMAL BRIDGE (- / +)', keys: ['E'] },
      { id: 'l10p4-g-m1', x: 2240, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l10p4-g-m2', x: 2580, y: 326, kind: 'mirror', label: 'IGNITE CONTROL ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 2140, width: 136, skew: 36, alpha: 0.11, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 1080, y: 124, len: 158, color: '#ff5c39' },
      { kind: 'banner', x: 1610, y: 124, len: 164, color: '#f08a42' },
      { kind: 'mosaic-panel', x: 2360, y: 214, w: 132, h: 96 },
      { kind: 'kiln-gate', x: 3000, y: 460 },
      { kind: 'amphora-cluster', x: 2920, y: 460 },
      { kind: 'amphora-cluster', x: 3086, y: 460 },
    ];

    const pillars = [420, 880, 1340, 2060, 2720, 3100];

    return {
      levelIndex: 10,
      phaseIndex: 4,
      sunTheme: 'evening',
      sunWindows: [
        { x: 2140, y: 120, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 4',
      subtitle: 'The Last Thermal Passage',
      worldWidth: 3160,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2940, y: 300, w: 128, h: 162 },
      killY: 820,
      platforms,
      doors,
      thermalCracks,
      polarityBlocks,
      bridgeSockets,
      polarityBridges,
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
