(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Finale)
  // Phase 6 – The Thermal Kiln Escape (Medium–Hard)
  //
  // Combines all Level 5 mechanics into one cohesive escape sequence:
  //   1. Time the pulsing thermal vent (l5p6-tc-cycle-1) and sprint across two
  //      unstable ceramic slabs (l5p6-u1, l5p6-u2) over the West magma trench.
  //   2. On Central Pier, carry the Red (+) block from the raised terrace into
  //      Socket 1 (1308, 456) to bond with the East Blue (-) anchor and span
  //      the 320px Wide Kiln Chasm.
  //   3. Cross into the East Kiln Chamber, leap the active thermal crack, and
  //      align Mirror 1 (+36.7°) under the stone baffle to Mirror 2 (-14.7°),
  //      charging the Escape Collector (2480, 260) and unsealing the Kiln Escape Gate!
  window.CH.createLevel5Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Entry Pier (x: 36..440, y: 500)
      { id: 'l5p6-west-pier', x: 36, y: 500, w: 404, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // West Unstable Trench Floor (x: 440..820)
      { id: 'l5p6-trench-1', x: 440, y: 636, w: 380, h: 224, type: 'stone', surface: 'stone' },
      { id: 'l5p6-u1', x: 500, y: 464, w: 108, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.15, respawnTime: 2.4 },
      { id: 'l5p6-u2', x: 670, y: 464, w: 108, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.15, respawnTime: 2.4 },

      // Central Polarity Pier (x: 820..1360, y: 500)
      { id: 'l5p6-center-pier', x: 820, y: 500, w: 540, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p6-center-terrace', x: 940, y: 432, w: 160, h: 68, type: 'glazed', surface: 'stone' },

      // Wide Kiln Chasm Floor (x: 1360..1680)
      { id: 'l5p6-chasm-floor', x: 1360, y: 636, w: 320, h: 224, type: 'stone', surface: 'stone' },

      // East Heated Kiln Chamber (x: 1680..2980, y: 500)
      { id: 'l5p6-east-cliff', x: 1680, y: 500, w: 1300, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l5p6-m1-dais', x: 1780, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l5p6-m2-dais', x: 2120, y: 496, w: 120, h: 4, type: 'glazed', surface: 'stone' },

      // Hanging Stone Baffle blocking direct M1 -> Collector ray (104px headroom below!)
      { id: 'l5p6-baffle', x: 1986, y: 80, w: 52, h: 316, type: 'wall', surface: 'stone' },

      // Ceremonial Escape Dais & Sealed Kiln Gate Lintel
      { id: 'l5p6-gate-dais', x: 2600, y: 460, w: 380, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p6-gate-lintel', x: 2630, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l5p6-wall-right', x: 2940, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l5p6-escape-door',
        x: 2637,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l5p6-collector'],
        requiresAllSockets: ['l5p6-sock-1'],
      },
    ];

    const thermalCracks = [
      // Pulsing cycling thermal fissure on West Pier!
      { id: 'l5p6-tc-cycle-1', x: 264, y: 500, w: 100, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.1, warningDuration: 1.0, phaseOffset: 0.4 },
      { id: 'l5p6-tc-trench-1', x: 446, y: 636, w: 368, h: 16, state: 'active' },
      { id: 'l5p6-tc-chasm', x: 1366, y: 636, w: 308, h: 16, state: 'active' },
      { id: 'l5p6-tc-east', x: 1960, y: 500, w: 104, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      { id: 'l5p6-b-red', polarity: 'pos', x: 998, y: 388, w: 44, h: 44, homeX: 998, homeY: 388, minX: 840, maxX: 1344, fixed: false },
      { id: 'l5p6-b-decoy', polarity: 'neg', x: 1148, y: 456, w: 44, h: 44, homeX: 1148, homeY: 456, minX: 840, maxX: 1344, fixed: false },
      { id: 'l5p6-b-anchor', polarity: 'neg', x: 1686, y: 456, w: 44, h: 44, homeX: 1686, homeY: 456, minX: 1686, maxX: 1686, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l5p6-sock-1', x: 1308, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l5p6-b-anchor', bridgeId: 'l5p6-br-1', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l5p6-br-1', x: 1360, y: 500, w: 320, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l5p6-m1',
        label: 'Kiln West Mirror',
        x: 1840,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.24, // starts tilted away; aligns at ~+36.7°
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 1750,
        sourceY: 124,
        incomingDir: { x: 0.284, y: 0.959 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l5p6-m2',
        label: 'Kiln Escape Mirror',
        x: 2180,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.26, // starts tilted low; aligns at ~-14.7°
        minAngle: -0.8,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l5p6-collector',
        x: 2480,
        y: 260,
        radius: 46,
        kind: 'collector',
        label: 'Kiln Escape Collector',
        required: true,
        charge: 0,
        chargeTime: 2.0,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l5p6-escape-door',
      },
    ];

    const conduits = [
      { id: 'l5p6-cond-bridge', triggerId: 'l5p6-sock-1', points: [{ x: 1708, y: 456 }, { x: 1708, y: 152 }, { x: 2790, y: 152 }, { x: 2790, y: 260 }] },
      { id: 'l5p6-cond-col', triggerId: 'l5p6-collector', points: [{ x: 2480, y: 308 }, { x: 2480, y: 460 }, { x: 2600, y: 460 }, { x: 2600, y: 420 }, { x: 2790, y: 420 }] },
    ];

    const shards = [
      { id: 'l5p6-s1', x: 314, y: 448, bob: 0.0 },
      { id: 'l5p6-s2', x: 554, y: 414, bob: 0.6 },
      { id: 'l5p6-s3', x: 724, y: 414, bob: 1.2 },
      { id: 'l5p6-s4', x: 1020, y: 336, bob: 1.8 },
      { id: 'l5p6-s5', x: 1244, y: 454, bob: 2.4 },
      { id: 'l5p6-s6', x: 1520, y: 454, bob: 3.0 },
      { id: 'l5p6-s7', x: 1840, y: 358, bob: 3.6 },
      { id: 'l5p6-s8', x: 2012, y: 438, bob: 4.2 },
      { id: 'l5p6-s9', x: 2180, y: 358, bob: 4.8 },
      { id: 'l5p6-s10', x: 2696, y: 412, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p6-p1', x: 196, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p6-p2', x: 1740, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p6-p3', x: 2742, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l5p6-cp-west', x: 146, y: 500, lit: true, glow: 1 },
      { id: 'l5p6-cp-center', x: 876, y: 500, lit: false, glow: 0 },
      { id: 'l5p6-cp-east', x: 1736, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p6-tablet-1',
        x: 224,
        y: 500,
        tag: 'Escape Log · Finale',
        title: 'Pulsing Thermal Vent',
        body: 'This floor vent cycles between molten heat and cooled basalt. Wait for the orange glow to cool, cross the unstable slabs, and bridge the wide kiln chasm!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p6-tablet-2',
        x: 1764,
        y: 500,
        tag: 'Final Escape',
        title: 'Ignite the Escape Collector',
        body: 'Align Mirror 1 beneath the hanging stone baffle to hit Mirror 2, then angle Mirror 2 upward to charge the Kiln Escape Collector and unseal the exit!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l5p6-g-sock', x: 1330, y: 394, kind: 'bridge', label: 'LOCK RED (+) TO BRIDGE', keys: ['E'] },
      { id: 'l5p6-g-m1', x: 1840, y: 326, kind: 'mirror', label: '1. UNDER BAFFLE →', keys: ['E', 'A/D'] },
      { id: 'l5p6-g-m2', x: 2180, y: 326, kind: 'mirror', label: '2. TO COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 1750, width: 140, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 420, y: 124, len: 158, color: '#d4522a' },
      { kind: 'mosaic-panel', x: 1000, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2340, y: 124, len: 166, color: '#e8a83b' },
      { kind: 'kiln-gate', x: 2790, y: 460 },
      { kind: 'amphora-cluster', x: 2686, y: 460 },
      { kind: 'amphora-cluster', x: 2880, y: 460 },
    ];

    const pillars = [390, 900, 1480, 1920, 2320, 2600, 2920];

    return {
      levelIndex: 5,
      phaseIndex: 6,
      sunTheme: 'evening',
      sunWindows: [{ x: 1750, y: 124, rx: 32, ry: 22 }],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 5 · Phase 6',
      subtitle: 'The Thermal Kiln Escape',
      worldWidth: 2980,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 2730, y: 300, w: 128, h: 162 },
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
