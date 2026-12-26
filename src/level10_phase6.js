(function () {
  window.CH = window.CH || {};

  // Level 10 – The Grand Sunlit Kiln (Final Level · Adventure Finale)
  // Phase 6 – The Grand Kiln Restoration
  //
  // Complete the final I -> II -> III activation sequence, restore the ancient
  // pottery workshop, and finish the entire adventure:
  //   - STAGE I (West Hearth): Time pulsing vent tc-1, cross unstable slab u1
  //     for Blue (-), lock Socket 1 (468, 456) to bridge Chasm 1 (520..820), then
  //     align Mirror 1 (+15.5°) -> RESTORE I (1160, 220), unsealing Gate 1.
  //   - STAGE II (Central Grand Hearth): Cross u2 over magma pit tc-2 for Red (+),
  //     lock Socket 2 (1768, 456) to bridge Chasm 2 (1820..2120), then route
  //     Mirror 2 (+35.9°) under Grand Monolith obs-1 -> Mirror 3 (-27.7°) ->
  //     RESTORE II (2600, 210, requires RESTORE I), unsealing Gate 2.
  //   - STAGE III (Grand Sunlit Kiln Core): Route Mirror 4 (+19.5°) up to the
  //     Sanctuary Balcony Mirror 5 (+187.1°) -> RESTORE III (3320, 410, requires
  //     RESTORE II) to awaken the Grand Kiln and finish the entire adventure!
  window.CH.createLevel10Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l10p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // STAGE I: West Kiln Hearth (x: 36..520, y=500)
      { id: 'l10p6-west', x: 36, y: 500, w: 484, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p6-entry-step', x: 36, y: 460, w: 94, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-u1', x: 244, y: 424, w: 96, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p6-loft-1', x: 364, y: 384, w: 122, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 1 (x: 520..820)
      { id: 'l10p6-pit-1', x: 520, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Stage I East + Stage II West (x: 820..1820, y=500)
      { id: 'l10p6-mid-pier', x: 820, y: 500, w: 1000, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p6-m1-dais', x: 856, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-lintel-1', x: 1260, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p6-u2', x: 1410, y: 424, w: 98, h: 20, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.3, respawnTime: 2.2 },
      { id: 'l10p6-loft-2', x: 1536, y: 380, w: 144, h: 24, type: 'glazed', surface: 'stone', oneWay: true },

      // Chasm 2 (x: 1820..2120)
      { id: 'l10p6-pit-2', x: 1820, y: 636, w: 300, h: 224, type: 'stone', surface: 'stone' },

      // Stage II East + Stage III Grand Core (x: 2120..3800, y=500)
      { id: 'l10p6-east-pier', x: 2120, y: 500, w: 1680, h: 360, type: 'stone', surface: 'stone' },
      { id: 'l10p6-m2-dais', x: 2136, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-obs-1', x: 2310, y: 80, w: 54, h: 290, type: 'obstacle', surface: 'stone' },
      { id: 'l10p6-m3-dais', x: 2386, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-lintel-2', x: 2700, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },

      // Stage III: Mirror 4 + Sanctuary Balcony Mirror 5 + Grand Core Collector
      { id: 'l10p6-m4-dais', x: 2856, y: 496, w: 128, h: 4, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-step-5', x: 3000, y: 416, w: 92, h: 20, type: 'masonry', surface: 'stone', oneWay: true },
      { id: 'l10p6-balcony', x: 3100, y: 332, w: 160, h: 22, type: 'glazed', surface: 'stone', oneWay: true },

      // Ceremonial Grand Restoration Exit Dais & Gate Lintel
      { id: 'l10p6-gate-dais', x: 3420, y: 460, w: 380, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l10p6-lintel-exit', x: 3450, y: -120, w: 56, h: 408, type: 'wall', surface: 'stone' },
      { id: 'l10p6-wall-right', x: 3760, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l10p6-gate-1',
        x: 1267,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p6-col-1'],
        requiresAllSockets: ['l10p6-sock-1'],
      },
      {
        id: 'l10p6-gate-2',
        x: 2707,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p6-col-1', 'l10p6-col-2'],
        requiresAllSockets: ['l10p6-sock-1', 'l10p6-sock-2'],
      },
      {
        id: 'l10p6-gate-exit',
        x: 3457,
        y: 288,
        w: 42,
        h: 172,
        closedY: 288,
        openY: 122,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l10p6-col-1', 'l10p6-col-2', 'l10p6-col-3'],
        requiresAllSockets: ['l10p6-sock-1', 'l10p6-sock-2'],
      },
    ];

    const thermalCracks = [
      { id: 'l10p6-tc-1', x: 174, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.8, activeDuration: 1.9, warningDuration: 1.0, phaseOffset: 0.2 },
      { id: 'l10p6-tc-ch1', x: 526, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p6-tc-2', x: 1450, y: 500, w: 130, h: 16, state: 'active' },
      { id: 'l10p6-tc-ch2', x: 1826, y: 636, w: 288, h: 16, state: 'active' },
      { id: 'l10p6-tc-3', x: 2290, y: 500, w: 92, h: 16, state: 'cool', cyclePeriod: 4.6, activeDuration: 1.8, warningDuration: 0.9, phaseOffset: 1.0 },
    ];

    const polarityBlocks = [
      { id: 'l10p6-b-1', polarity: 'neg', x: 404, y: 340, w: 44, h: 44, homeX: 404, homeY: 340, minX: 290, maxX: 504, fixed: false },
      { id: 'l10p6-b-1-anchor', polarity: 'pos', x: 826, y: 456, w: 44, h: 44, homeX: 826, homeY: 456, minX: 826, maxX: 826, fixed: true },

      { id: 'l10p6-b-2', polarity: 'pos', x: 1588, y: 336, w: 44, h: 44, homeX: 1588, homeY: 336, minX: 1520, maxX: 1804, fixed: false },
      { id: 'l10p6-b-2-decoy', polarity: 'neg', x: 1640, y: 456, w: 44, h: 44, homeX: 1640, homeY: 456, minX: 1600, maxX: 1804, fixed: false },
      { id: 'l10p6-b-2-anchor', polarity: 'neg', x: 2126, y: 456, w: 44, h: 44, homeX: 2126, homeY: 456, minX: 2126, maxX: 2126, fixed: true },
    ];

    const bridgeSockets = [
      { id: 'l10p6-sock-1', x: 468, y: 456, w: 44, h: 44, expectedPolarity: 'neg', anchorId: 'l10p6-b-1-anchor', bridgeId: 'l10p6-br-1', lockedBlockId: null, repelActive: false },
      { id: 'l10p6-sock-2', x: 1768, y: 456, w: 44, h: 44, expectedPolarity: 'pos', anchorId: 'l10p6-b-2-anchor', bridgeId: 'l10p6-br-2', lockedBlockId: null, repelActive: false },
    ];

    const polarityBridges = [
      { id: 'l10p6-br-1', x: 520, y: 500, w: 300, h: 20, fromPolarity: 'neg', toPolarity: 'pos', active: false, progress: 0 },
      { id: 'l10p6-br-2', x: 1820, y: 500, w: 300, h: 20, fromPolarity: 'pos', toPolarity: 'neg', active: false, progress: 0 },
    ];

    const mirrors = [
      {
        id: 'l10p6-m1',
        label: 'Restoration Mirror 1',
        x: 920,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.10, // aligns at +15.5° (+0.2697 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 820,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p6-m2',
        label: 'Restoration Mirror 2',
        x: 2200,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: 0.14, // aligns at +35.9° (+0.6267 rad)
        minAngle: -0.4,
        maxAngle: 1.2,
        receivesSunlight: true,
        sourceX: 2100,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p6-m3',
        label: 'Restoration Mirror 3',
        x: 2450,
        y: 428,
        pedestalBaseY: 496,
        radius: 46,
        angle: 0.12, // aligns at -27.7° (-0.4841 rad)
        minAngle: -0.9,
        maxAngle: 0.8,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
      {
        id: 'l10p6-m4',
        label: 'Restoration Mirror 4',
        x: 2920,
        y: 428,
        pedestalBaseY: 496,
        radius: 44,
        angle: -0.06, // aligns at +19.5° (+0.3399 rad)
        minAngle: -0.5,
        maxAngle: 1.1,
        receivesSunlight: true,
        sourceX: 2820,
        sourceY: 110,
        incomingDir: { x: 0.312, y: 0.950 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l10p6-m5',
        label: 'Sanctuary Balcony Mirror 5',
        x: 3180,
        y: 260,
        pedestalBaseY: 332,
        radius: 46,
        angle: 2.75, // aligns at +187.1° (+3.2647 rad)
        minAngle: 2.4,
        maxAngle: 4.0,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l10p6-col-1',
        x: 1160,
        y: 220,
        radius: 44,
        kind: 'collector',
        label: 'Restoration Collector I',
        stageLabel: 'RESTORE I',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p6-gate-1',
      },
      {
        id: 'l10p6-col-2',
        x: 2600,
        y: 210,
        radius: 44,
        kind: 'collector',
        label: 'Restoration Collector II',
        stageLabel: 'RESTORE II',
        requiresPreviousId: 'l10p6-col-1',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p6-gate-2',
      },
      {
        id: 'l10p6-col-3',
        x: 3320,
        y: 410,
        radius: 46,
        kind: 'collector',
        label: 'Grand Sunlit Kiln Core',
        stageLabel: 'RESTORE III',
        requiresPreviousId: 'l10p6-col-2',
        required: true,
        charge: 0,
        chargeTime: 1.6,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l10p6-gate-exit',
      },
    ];

    const conduits = [
      { id: 'l10p6-cond-1', triggerId: 'l10p6-col-1', points: [{ x: 1160, y: 172 }, { x: 1160, y: 110 }, { x: 3640, y: 110 }, { x: 3640, y: 230 }] },
      { id: 'l10p6-cond-2', triggerId: 'l10p6-col-2', points: [{ x: 2600, y: 162 }, { x: 2600, y: 138 }, { x: 3640, y: 138 }, { x: 3640, y: 280 }] },
      { id: 'l10p6-cond-3', triggerId: 'l10p6-col-3', points: [{ x: 3320, y: 458 }, { x: 3420, y: 458 }, { x: 3420, y: 420 }, { x: 3640, y: 420 }] },
    ];

    const shards = [
      { id: 'l10p6-s1', x: 292, y: 374, bob: 0.0 },
      { id: 'l10p6-s2', x: 670, y: 454, bob: 0.5 },
      { id: 'l10p6-s3', x: 920, y: 358, bob: 1.0 },
      { id: 'l10p6-s4', x: 1458, y: 374, bob: 1.5 },
      { id: 'l10p6-s5', x: 1608, y: 310, bob: 2.0 },
      { id: 'l10p6-s6', x: 1970, y: 454, bob: 2.5 },
      { id: 'l10p6-s7', x: 2450, y: 358, bob: 3.0 },
      { id: 'l10p6-s8', x: 2920, y: 358, bob: 3.5 },
      { id: 'l10p6-s9', x: 3180, y: 190, bob: 4.0 },
      { id: 'l10p6-s10', x: 3526, y: 412, bob: 4.5, isRelic: true },
    ];

    const pots = [
      { id: 'l10p6-p1', x: 146, y: 500, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p6-p2', x: 1372, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p6-p3', x: 2796, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l10p6-p4', x: 3574, y: 460, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 460 },
    ];

    const checkpoints = [
      { id: 'l10p6-cp-1', x: 112, y: 500, lit: true, glow: 1 },
      { id: 'l10p6-cp-2', x: 1350, y: 500, lit: false, glow: 0 },
      { id: 'l10p6-cp-3', x: 2770, y: 500, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l10p6-tablet-1',
        x: 334,
        y: 500,
        tag: 'Grand Restoration · X-6',
        title: 'The Final Activation Sequence',
        body: 'Ignite RESTORE I → II → III in sequence: build Bridge 1 (Blue -) and align Mirror 1 (+15.5°) first to unseal the Central Grand Hearth!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l10p6-tablet-2',
        x: 1696,
        y: 500,
        tag: 'Stage II · Grand Hearth',
        title: 'Bridge 2 & Monolith Relay',
        body: 'Build Bridge 2 (Red +), then route Mirror 2 (+35.9°) beneath the Grand Monolith to Mirror 3 (-27.7°) to ignite RESTORE II!',
        prompt: 'Read Tip',
      },
      {
        id: 'l10p6-tablet-3',
        x: 3010,
        y: 500,
        tag: 'Stage III · Ancient Workshop',
        title: 'Awaken the Grand Sunlit Kiln',
        body: 'Aim Mirror 4 (+19.5°) up to the Sanctuary Balcony Mirror 5 (+187.1°) to ignite the Grand Kiln Core and restore the ancient pottery workshop!',
        prompt: 'Read Final Words',
      },
    ];

    const glyphs = [
      { id: 'l10p6-g-s1', x: 490, y: 394, kind: 'bridge', label: 'BRIDGE 1 (- / +)', keys: ['E'] },
      { id: 'l10p6-g-m1', x: 920, y: 326, kind: 'mirror', label: 'RESTORE I ↗', keys: ['E', 'A/D'] },
      { id: 'l10p6-g-s2', x: 1790, y: 394, kind: 'bridge', label: 'BRIDGE 2 (+ / -)', keys: ['E'] },
      { id: 'l10p6-g-m2', x: 2200, y: 326, kind: 'mirror', label: 'UNDER STONE →', keys: ['E', 'A/D'] },
      { id: 'l10p6-g-m3', x: 2450, y: 326, kind: 'mirror', label: 'RESTORE II ↗', keys: ['E', 'A/D'] },
      { id: 'l10p6-g-m4', x: 2920, y: 326, kind: 'mirror', label: 'AIM UP ↗ M5', keys: ['E', 'A/D'] },
      { id: 'l10p6-g-m5', x: 3180, y: 158, kind: 'mirror', label: 'RESTORE III ↘', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 820, width: 136, skew: 36, alpha: 0.12, warm: true },
      { x: 2100, width: 136, skew: 36, alpha: 0.12, warm: true },
      { x: 2820, width: 136, skew: 36, alpha: 0.12, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 500, w: 112, h: 240 },
      { kind: 'banner', x: 670, y: 124, len: 158, color: '#52a6f5' },
      { kind: 'mosaic-panel', x: 1040, y: 214, w: 132, h: 96 },
      { kind: 'banner', x: 1970, y: 124, len: 164, color: '#ffd35c' },
      { kind: 'banner', x: 3260, y: 124, len: 168, color: '#fff4bd' },
      { kind: 'kiln-gate', x: 3640, y: 460 },
      { kind: 'amphora-cluster', x: 3526, y: 460 },
      { kind: 'amphora-cluster', x: 3720, y: 460 },
    ];

    const pillars = [210, 440, 1060, 1600, 2540, 3000, 3420, 3740];

    return {
      levelIndex: 10,
      phaseIndex: 6,
      sunTheme: 'noon',
      sunWindows: [
        { x: 820, y: 110, rx: 32, ry: 22 },
        { x: 2100, y: 110, rx: 32, ry: 22 },
        { x: 2820, y: 110, rx: 32, ry: 22 },
      ],
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 10 · Phase 6',
      subtitle: 'The Grand Kiln Restoration',
      worldWidth: 3800,
      worldHeight: 860,
      spawn: { x: 104, y: 452 },
      goal: { x: 3580, y: 300, w: 128, h: 162 },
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
