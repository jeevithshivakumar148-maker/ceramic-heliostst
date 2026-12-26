(function () {
  window.CH = window.CH || {};

  // Level 8 – The Cracked Kiln Network (Very Hard · Grand Finale)
  // Phase 6 – The Ancient Kiln Network
  //
  // Restore three interconnected kiln chambers in sequence, activating each
  // chamber's bridge system, mirrors, and collector:
  //   - CHAMBER 1 (West Hearth): Time pulsing vent l8p6-tc-1, cross unstable slab u1
  //     to retrieve Blue (-), lock into Socket 1 (448, 456) to bridge Chasm 1
  //     (500..780), then align Mirror 1 (+19.5°) to ignite Collector 1 (1200, 260),
  //     unsealing Gate 1 (1307, 288).
  //   - CHAMBER 2 (Central Kiln): Cross u2 above thermal crack l8p6-tc-2 to
  //     retrieve Red (+), lock into Socket 2 (1808, 456) to bridge Chasm 2
  //     (1860..2140), then route Mirror 2 (+35.9°) under Stone Monolith -> Mirror 3
  //     (-31.6°) to ignite Collector 2 (2610, 230), unsealing Gate 2 (2687, 288).
  //   - CHAMBER 3 (East Sanctuary): Cross u3 above thermal crack l8p6-tc-4 to
  //     retrieve Blue (-), lock into Socket 3 (3188, 456) to bridge Chasm 3
  //     (3240..3520), then align Mirror 4 (+16.9°) to ignite Collector 3 (3860, 240)
  //     and unseal the Grand Ancient Kiln Gate (3957, 288)!
  window.CH.createLevel8Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l8p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // CHAMBER 1: West Hearth (x: 36..500, y=500)
      { id: 'l8p6-c1-west', x: 36, y: 500, w: 464, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-u1', x: 240, y: 428, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p6-c1-shelf', x: 356, y: 396, w: 114, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 500..780)
      { id: 'l8p6-pit-1', x: 500, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Chamber 1 East + Chamber 2 West (x: 780..1860, y=500)
      { id: 'l8p6-c1-east', x: 780, y: 500, w: 1080, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p6-m1-dais', x: 876, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-lintel-1', x: 1300, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // CHAMBER 2: Central Kiln West Shelf
      { id: 'l8p6-u2', x: 1450, y: 428, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p6-c2-shelf', x: 1576, y: 384, w: 144, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1860..2140)
      { id: 'l8p6-pit-2', x: 1860, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Chamber 2 East + Chamber 3 West (x: 2140..3240, y=500)
      { id: 'l8p6-c2-east', x: 2140, y: 500, w: 1100, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p6-m2-dais', x: 2176, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-obs-2', x: 2360, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l8p6-m3-dais', x: 2446, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-lintel-2', x: 2680, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // CHAMBER 3: East Sanctuary West Shelf
      { id: 'l8p6-u3', x: 2830, y: 428, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.4 },
      { id: 'l8p6-c3-shelf', x: 2956, y: 384, w: 144, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 3 (x: 3240..3520)
      { id: 'l8p6-pit-3', x: 3240, y: 636, w: 280, h: 224, type: 'stone', surface: 'stone' },

      // Chamber 3 East & Grand Ancient Kiln Gate (x: 3520..4280, y=500)
      { id: 'l8p6-c3-east', x: 3520, y: 500, w: 760, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l8p6-m4-dais', x: 3556, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-gate-dais', x: 3920, y: 460, w: 360, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l8p6-lintel-exit', x: 3950, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l8p6-wall-right', x: 4240, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l8p6-gate-1',
        x: 1307,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p6-col-1'],
        requiresAllSockets: ['l8p6-sock-1'],
      },
      {
        id: 'l8p6-gate-2',
        x: 2687,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p6-col-1', 'l8p6-col-2'],
        requiresAllSockets: ['l8p6-sock-1', 'l8p6-sock-2'],
      },
      {
        id: 'l8p6-gate-exit',
        x: 3957,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l8p6-col-1', 'l8p6-col-2', 'l8p6-col-3'],
        requiresAllSockets: ['l8p6-sock-1', 'l8p6-sock-2', 'l8p6-sock-3'],
      },
    ];

    const thermalCracks = [
      { id: 'l8p6-tc-1', x: 170, y: 500, w: 90, h: 16, state: 'cool', cyclePeriod: 5.0, activeDuration: 2.0, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l8p6-tc-chasm1', x: 506, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l8p6-tc-2', x: 1490, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l8p6-tc-chasm2', x: 1866, y: 636, w: 268, h: 16, state: 'active' },
      { id: 'l8p6-tc-3', x: 2340, y: 500, w: 96, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.8, warningDuration: 1.0, phaseOffset: 1.1 },
      { id: 'l8p6-tc-4', x: 2870, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l8p6-tc-chasm3', x: 3246, y: 636, w: 268, h: 16, state: 'active' },
    ];

    const polarityBlocks = [
      // Chamber 1: Blue (-) on shelf + Red (+) anchor across Chasm 1
      { id: 'l8p6-b-c1-blue', polarity: 'neg', x: 392, y: 352, w: 44, h: 44, homeX: 392, homeY: 352, minX: 280, maxX: 484, fixed: false },
      { id: 'l8p6-b-c1-anchor', polarity: 'pos', x: 786, y: 456, w: 44, h: 44, homeX: 786, homeY: 456, minX: 786, maxX: 786, fixed: true },

      // Chamber 2: Red (+) on shelf + Blue (-) decoy + Blue (-) anchor across Chasm 2
      { id: 'l8p6-b-c2-red', polarity: 'pos', x: 1628, y: 340, w: 44, h: 44, homeX: 1628, homeY: 340, minX: 1560, maxX: 1844, fixed: false },
      { id: 'l8p6-b-c2-decoy', polarity: 'neg', x: 1680, y: 456, w: 44, h: 44, homeX: 1680, homeY: 456, minX: 1640, maxX: 1844, fixed: false },
      { id: 'l8p6-b-c2-anchor', polarity: 'neg', x: 2146, y: 456, w: 44, h: 44, homeX: 2146, homeY: 456, minX: 2146, maxX: 2146, fixed: true },

      // Chamber 3: Blue (-) on shelf + Red (+) decoy + Red (+) anchor across Chasm 3
      { id: 'l8p6-b-c3-blue', polarity: 'neg', x: 3008, y: 340, w: 44, h: 44, homeX: 3008, homeY: 340, minX: 2940, maxX: 3224, fixed: false },
      { id: 'l8p6-b-c3-decoy', polarity: 'pos', x: 3060, y: 456, w: 44, h: 44, homeX: 3060, homeY: 456, minX: 3020, maxX: 3224, fixed: false },
      { id: 'l8p6-b-c3-anchor', polarity: 'pos', x: 3526, y: 456, w: 44, h: 44, homeX: 3526, homeY: 456, minX: 3526, maxX: 3526, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l8p6-sock-1', x: 448, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p6-b-c1-anchor', bridgeId: 'l8p6-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l8p6-sock-2', x: 1808, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l8p6-b-c2-anchor', bridgeId: 'l8p6-br-2', lockedBlockId: null, repelActive: false },
      { id: 'l8p6-sock-3', x: 3188, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l8p6-b-c3-anchor', bridgeId: 'l8p6-br-3', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l8p6-br-1', x: 500, y: 500, w: 280, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l8p6-br-2', x: 1860, y: 500, w: 280, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
      { id: 'l8p6-br-3', x: 3240, y: 500, w: 280, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l8p6-m1',
        label: 'Chamber 1 Mirror',
        x: 940,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.08, // aligns at +19.5° (0.340 rad)
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 840,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p6-m2',
        label: 'Chamber 2 Relay Mirror',
        x: 2240,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.16, // aligns at +35.9° (0.627 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2140,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l8p6-m3',
        label: 'Chamber 2 Collector Mirror',
        x: 2510,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.12, // aligns at -31.6° (-0.552 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l8p6-m4',
        label: 'Chamber 3 Sanctuary Mirror',
        x: 3620,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +16.9° (0.294 rad)
        minAngle: -0.5,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 3520,
        sourceY: 124,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l8p6-col-1',
        x: 1200,
        y: 260,
        radius: 44,
        kind: 'collector',
        label: 'Chamber 1 Collector',
        stageLabel: 'CH 1',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p6-gate-1',
      },
      {
        id: 'l8p6-col-2',
        x: 2610,
        y: 230,
        radius: 44,
        kind: 'collector',
        label: 'Chamber 2 Collector',
        stageLabel: 'CH 2',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p6-gate-2',
      },
      {
        id: 'l8p6-col-3',
        x: 3860,
        y: 240,
        radius: 44,
        kind: 'collector',
        label: 'Chamber 3 Collector',
        stageLabel: 'CH 3',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l8p6-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l8p6-cond-1', triggerId: 'l8p6-col-1', points: [{ x: 1200, y: 212 }, { x: 1200, y: 120 }, { x: 4120, y: 120 }, { x: 4120, y: 240 }] },
      { id: 'l8p6-cond-2', triggerId: 'l8p6-col-2', points: [{ x: 2610, y: 184 }, { x: 2610, y: 148 }, { x: 4120, y: 148 }, { x: 4120, y: 290 }] },
      { id: 'l8p6-cond-3', triggerId: 'l8p6-col-3', points: [{ x: 3860, y: 288 }, { x: 3860, y: 460 }, { x: 3920, y: 460 }, { x: 3920, y: 420 }, { x: 4120, y: 420 }] },
    ];

    const shards = [
      { id: 'l8p6-s1', x: 288, y: 378, bob: 0.0 },
      { id: 'l8p6-s2', x: 640, y: 454, bob: 0.5 },
      { id: 'l8p6-s3', x: 940, y: 358, bob: 1.0 },
      { id: 'l8p6-s4', x: 1498, y: 378, bob: 1.5 },
      { id: 'l8p6-s5', x: 1648, y: 312, bob: 2.0 },
      { id: 'l8p6-s6', x: 2000, y: 454, bob: 2.5 },
      { id: 'l8p6-s7', x: 2510, y: 358, bob: 3.0 },
      { id: 'l8p6-s8', x: 2878, y: 378, bob: 3.5 },
      { id: 'l8p6-s9', x: 3380, y: 454, bob: 4.0 },
      { id: 'l8p6-s10', x: 4016, y: 412, bob: 4.5, isRelic: true },
    ];

    const pots = [
      { id: 'l8p6-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p6-p2', x: 1412, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p6-p3', x: 2796, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l8p6-p4', x: 4060, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l8p6-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l8p6-cp-2', x: 1390, y: 500, lit: false, glow: 0 },
      { id: 'l8p6-cp-3', x: 2770, y: 500, lit: false, glow: 0 },
      { id: 'l8p6-cp-4', x: 3860, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l8p6-tablet-1',
        x: 324,
        y: 500,
        tag: 'Grand Network · VIII-6',
        title: 'Three Interconnected Chambers',
        body: 'Restore Chamber 1 (Blue - bridge + Mirror 1 at +19.5°), then Chamber 2 (Red + bridge + two-mirror relay), then Chamber 3 to awaken the Ancient Kiln Network!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l8p6-tablet-2',
        x: 1736,
        y: 500,
        tag: 'Chamber 2 Relay',
        title: 'Under the Monolith',
        body: 'Bridge Chasm 2 with the Red (+) block, then aim Mirror 2 (+36°) beneath the stone monolith to Mirror 3 (-32°) to ignite Collector 2!',
        prompt: 'Read Tip',
      },
      {
        id: 'l8p6-tablet-3',
        x: 3116,
        y: 500,
        tag: 'Chamber 3 Sanctuary',
        title: 'Final Kiln Ignition',
        body: 'Bridge Chasm 3 with the Blue (-) block and align Mirror 4 (+17°) to ignite Collector 3 and unseal the Grand Ancient Kiln Gate!',
        prompt: 'Read Final Tip',
      },
    ];

    const glyphs = [
      { id: 'l8p6-g-s1', x: 470, y: 394, kind: 'bridge', label: 'CH 1 BRIDGE (- / +)', keys: ['E'] },
      { id: 'l8p6-g-m1', x: 940, y: 326, kind: 'mirror', label: 'IGNITE CH 1 →', keys: ['E', 'A/D'] },
      { id: 'l8p6-g-s2', x: 1830, y: 394, kind: 'bridge', label: 'CH 2 BRIDGE (+ / -)', keys: ['E'] },
      { id: 'l8p6-g-m2', x: 2240, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l8p6-g-m3', x: 2510, y: 326, kind: 'mirror', label: 'IGNITE CH 2 ↗', keys: ['E', 'A/D'] },
      { id: 'l8p6-g-s3', x: 3210, y: 394, kind: 'bridge', label: 'CH 3 BRIDGE (- / +)', keys: ['E'] },
      { id: 'l8p6-g-m4', x: 3620, y: 326, kind: 'mirror', label: 'IGNITE CH 3 →', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 840, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 2140, width: 136, skew: 36, alpha: 0.1, warm: true },
      { x: 3520, width: 136, skew: 36, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 640, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'mosaic-panel', x: 1060, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 2000, y: 124, len: 164, color: '#e89b42' },
      { kind: 'banner', x: 3380, y: 124, len: 168, color: '#ffd97d' },
      { kind: 'kiln-gate', x: 4120, y: 460 },
      { kind: 'amphora-cluster', x: 4016, y: 460 },
      { kind: 'amphora-cluster', x: 4206, y: 460 },
    ];

    const pillars = [310, 1080, 1600, 2580, 2960, 3740, 3920, 4220];

    return {
      levelIndex: 8,
      phaseIndex: 6,
      sunTheme: 'evening',
      sunWindows: [
        { x: 840, y: 124, rx: 32, ry: 22 },
        { x: 2140, y: 124, rx: 32, ry: 22 },
        { x: 3520, y: 124, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 8 · Phase 6',
      subtitle: 'The Ancient Kiln Network',
      worldWidth: 4280,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 4060, y: 300, w: 128, h: 162 },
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
