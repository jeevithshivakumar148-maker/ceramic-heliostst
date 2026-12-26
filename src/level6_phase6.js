(function () {
  window.CH = window.CH || {};

  // Level 6 – Dual Collector Challenge (Finale)
  // Phase 6 – The Twin Kiln System (Hard)
  //
  // Both collectors must remain continuously illuminated (sustained: true)
  // while the player completes the final polarity bridge connection across the
  // 300px Kiln Hearth Chasm (x: 1860..2160):
  //   1. Align Kiln Mirror 1 (460, 444 -> +24.5°) to sustain Kiln Collector 1 (880, 260).
  //   2. Align Kiln Mirror 2 (1240, 444 -> +24.5°) to sustain Kiln Collector 2 (1660, 260).
  //   3. Carry the Blue (-) block (1720, 456) into Socket 1 (1808, 456) to bond
  //      with the Fixed Red (+) anchor (2166, 456) and crystallize the final bridge,
  //      restoring the Twin Kiln System and unsealing the Grand Twin Kiln Gate!
  window.CH.createLevel6Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l6p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Twin Kiln Gallery (x: 36..1860, y: 500)
      { id: 'l6p6-west-floor', x: 36, y: 500, w: 1824, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l6p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Kiln Mirror 1 Dais (x: 460, floor y=500 -> dais y=496)
      { id: 'l6p6-m1-dais', x: 396, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Overhead Stone Baffle separating Kiln 1 & Kiln 2 wings (140px headroom below!)
      { id: 'l6p6-wing-baffle', x: 990, y: 80, w: 54, h: 280, type: 'obstacle', surface: 'stone' },

      // Kiln Mirror 2 Dais (x: 1240)
      { id: 'l6p6-m2-dais', x: 1176, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },

      // Sunken Kiln Hearth Chasm (x: 1860..2160)
      { id: 'l6p6-hearth-pit', x: 1860, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // East Twin Kiln Sanctuary (x: 2160..2680, y: 500)
      { id: 'l6p6-east-floor', x: 2160, y: 500, w: 520, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l6p6-gate-dais', x: 2280, y: 460, w: 400, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l6p6-gate-lintel', x: 2310, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l6p6-wall-right', x: 2640, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l6p6-twin-door',
        x: 2317,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requireSustained: true,
        requiresAllIds: ['l6p6-col-1', 'l6p6-col-2'],
        requiresAllSockets: ['l6p6-sock-1'],
      },
    ];

    const thermalCracks = [
      { id: 'l6p6-tc-hearth', x: 1866, y: 636, w: 288, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Blue (-) block on West lip of Kiln Hearth Chasm
      { id: 'l6p6-b-blue', polarity: 'neg', x: 1706, y: 456, w: 44, h: 44, homeX: 1706, homeY: 456, minX: 1320, maxX: 1844, fixed: false },
      // Fixed Red (+) anchor on East lip of Kiln Hearth Chasm
      { id: 'l6p6-b-anchor', polarity: 'pos', x: 2166, y: 456, w: 44, h: 44, homeX: 2166, homeY: 456, minX: 2166, maxX: 2166, fixed: true },
    ];

    const bridgeSockets = [
      {
        id: 'l6p6-sock-1',
        x: 1808,
        y: 456,
        w: 44,
        h: 44,
        expectedPolarity: 'neg',
        anchorId: 'l6p6-b-anchor',
        bridgeId: 'l6p6-br-1',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    const polarityBridges = [
      {
        id: 'l6p6-br-1',
        x: 1860,
        y: 500,
        w: 300,
        h: 20,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
      },
    ];

    const mirrors = [
      {
        id: 'l6p6-m1',
        label: 'Kiln Mirror 1',
        x: 460,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.04, // aligns at ~+24.5°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 360,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l6p6-m2',
        label: 'Kiln Mirror 2',
        x: 1240,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.04, // aligns at ~+24.5°
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1140,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    // Both collectors must remain continuously illuminated (sustained: true)!
    const receptors = [
      {
        id: 'l6p6-col-1',
        x: 880,
        y: 244,
        radius: 44,
        kind: 'collector',
        label: 'Kiln Collector 1',
        stageLabel: 'KILN 1 · HOLD',
        sustained: true,
        decayRate: 0.25,
        required: true,
        charge: 0,
        chargeTime: 1.4,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p6-twin-door',
      },
      {
        id: 'l6p6-col-2',
        x: 1660,
        y: 244,
        radius: 44,
        kind: 'collector',
        label: 'Kiln Collector 2',
        stageLabel: 'KILN 2 · HOLD',
        sustained: true,
        decayRate: 0.25,
        required: true,
        charge: 0,
        chargeTime: 1.4,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l6p6-twin-door',
      },
    ];

    const conduits = [
      { id: 'l6p6-cond-1', triggerId: 'l6p6-col-1', points: [{ x: 880, y: 196 }, { x: 880, y: 118 }, { x: 2480, y: 118 }, { x: 2480, y: 260 }] },
      { id: 'l6p6-cond-2', triggerId: 'l6p6-col-2', points: [{ x: 1660, y: 196 }, { x: 1660, y: 146 }, { x: 2480, y: 146 }, { x: 2480, y: 260 }] },
      { id: 'l6p6-cond-3', triggerId: 'l6p6-sock-1', points: [{ x: 2188, y: 456 }, { x: 2188, y: 420 }, { x: 2480, y: 420 }] },
    ];

    const shards = [
      { id: 'l6p6-s1', x: 210, y: 454, bob: 0.0 },
      { id: 'l6p6-s2', x: 460, y: 358, bob: 0.6 },
      { id: 'l6p6-s3', x: 740, y: 454, bob: 1.2 },
      { id: 'l6p6-s4', x: 1017, y: 422, bob: 1.8 },
      { id: 'l6p6-s5', x: 1240, y: 358, bob: 2.4 },
      { id: 'l6p6-s6', x: 1520, y: 454, bob: 3.0 },
      { id: 'l6p6-s7', x: 1940, y: 454, bob: 3.6 },
      { id: 'l6p6-s8', x: 2010, y: 454, bob: 4.2 },
      { id: 'l6p6-s9', x: 2080, y: 454, bob: 4.8 },
      { id: 'l6p6-s10', x: 2376, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l6p6-p1', x: 288, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l6p6-p2', x: 1100, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l6p6-p3', x: 2422, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l6p6-cp-west', x: 146, y: 500, lit: true, glow: 1 },
      { id: 'l6p6-cp-mid', x: 1080, y: 500, lit: false, glow: 0 },
      { id: 'l6p6-cp-east', x: 2220, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l6p6-tablet-1',
        x: 244,
        y: 500,
        tag: 'Twin Kiln Log · Finale',
        title: 'Sustained Illumination',
        body: 'Both Kiln Collectors require continuous sunlight! Keep Mirror 1 and Mirror 2 steadily aimed at their collectors while you complete the final polarity bridge ahead.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l6p6-tablet-2',
        x: 1620,
        y: 500,
        tag: 'Final Connection',
        title: 'The Twin Kiln Bridge',
        body: 'With both collectors illuminated (2 / 2), lock this Blue (-) block into the chasm socket to bond with the Red (+) anchor and restore the Twin Kiln System!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l6p6-g-m1', x: 460, y: 326, kind: 'mirror', label: '1. SUSTAIN KILN 1 →', keys: ['E', 'A/D'] },
      { id: 'l6p6-g-m2', x: 1240, y: 326, kind: 'mirror', label: '2. SUSTAIN KILN 2 →', keys: ['E', 'A/D'] },
      { id: 'l6p6-g-sock', x: 1830, y: 394, kind: 'bridge', label: 'FINAL BRIDGE (- / +)', keys: ['E'] },
    ];

    const sunbeams = [
      { x: 360, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 1140, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#3b8ad4' },
      { kind: 'mosaic-panel', x: 640, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1500, y: 124, len: 166, color: '#f3c654' },
      { kind: 'kiln-gate', x: 2480, y: 460 },
      { kind: 'amphora-cluster', x: 2376, y: 460 },
      { kind: 'amphora-cluster', x: 2570, y: 460 },
    ];

    const pillars = [310, 740, 1460, 2280, 2620];

    return {
      levelIndex: 6,
      phaseIndex: 6,
      sunTheme: 'default',
      sunWindows: [
        { x: 360, y: 124, rx: 32, ry: 22 },
        { x: 1140, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 6 · Phase 6',
      subtitle: 'The Twin Kiln System',
      worldWidth: 2680,
      worldHeight: 860,
      spawn: { x: 108, y: 452 },
      goal: { x: 2420, y: 300, w: 128, h: 162 },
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
