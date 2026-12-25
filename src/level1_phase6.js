(function () {
  window.CH = window.CH || {};

  // Phase 6 – The First Kiln Activation (Level 1 Finale!)
  // Unites EVERY mechanic from Phases 1–5 inside the monumental Ancient Kiln Chamber:
  //   1. Polarity Bridge 1 (Gap 1: x=620..920, 300px unjumpable!):
  //      West Cliff has Brass Socket (x=562, y=512) facing Fixed Blue (-) Anchor (x=928, y=512).
  //      Place Red (+) (avoid Blue - decoy!) to crystallize Bridge 1 -> reach Oculus Tower.
  //   2. Two-Mirror Solar Relay:
  //      Mirror 1 (1070, 338) under vertical roof oculus beam d = (0, 1).
  //        -> Angle down-right (~51°) to feed Relay Mirror 2 (1560, 466)!
  //        -> Optional: Angle left (~-35°) to hit Secret Prism (700, 212) -> Relic Shard!
  //      Mirror 2 (1560, 466) on the Lower Relay Courtyard.
  //        -> Angle near level (~-3°) to beam UP-RIGHT straight onto First Kiln Collector (2090, 256)!
  //   3. Polarity Bridge 2 (Hearth Chasm: x=1760..2050, 290px unjumpable!):
  //      Carry/push the courtyard's loose Blue (-) block into Socket 2 (x=1702, y=512)
  //      facing the Kiln Cliff's Fixed Red (+) Anchor (x=2064, y=512) -> Bridge 2!
  //   4. Ancient Kiln Activation:
  //      Charging the Collector to 100% floods the bronze conduits with molten solar energy,
  //      ignites the roaring First Ancient Kiln hearth, and slides open the Kiln Core Door!
  window.CH.createLevel1Phase6 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'p6-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Act I: West Entry Cliff (holds Socket 1 + Red/Blue loose blocks)
      { id: 'p6-cliff-west', x: 36, y: 560, w: 586, h: 300, type: 'stone', surface: 'stone' },
      { id: 'p6-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Act II West: Sun-Oculus Tower Cliff (reached via Bridge 1!)
      { id: 'p6-oculus-base', x: 920, y: 560, w: 320, h: 300, type: 'stone', surface: 'stone' },
      // Comfy wooden rack climbing up to the Sun-Oculus Dais holding Mirror 1
      { id: 'p6-oculus-rack', x: 946, y: 482, w: 94, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'p6-oculus-dais', x: 990, y: 406, w: 210, h: 154, type: 'glazed', surface: 'stone' },
      // Optional high secret shelf underneath the Sun-Tower Prism
      { id: 'p6-secret-rack', x: 826, y: 344, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'p6-secret-shelf', x: 640, y: 294, w: 146, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Act II East / Act III: Lower Relay Courtyard (holds Mirror 2 + loose Blue block + Socket 2!)
      { id: 'p6-courtyard', x: 1320, y: 560, w: 446, h: 300, type: 'stone', surface: 'stone' },
      // Small return rack climbing from courtyard back up to Mirror 1 dais
      { id: 'p6-return-rack', x: 1222, y: 482, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      // Subtle raised plinth beneath Relay Mirror 2
      { id: 'p6-relay-plinth', x: 1484, y: 524, w: 152, h: 36, type: 'glazed', surface: 'stone' },

      // Act IV: Grand Ancient Kiln Sanctuary Platform (reached via Bridge 2!)
      { id: 'p6-kiln-cliff', x: 2050, y: 560, w: 810, h: 300, type: 'stone', surface: 'stone' },
      { id: 'p6-kiln-dais', x: 2210, y: 520, w: 650, h: 40, type: 'glazed', surface: 'stone' },
      // Energy-activated shortcut balcony appearing once Collector ignites!
      { id: 'p6-victory-balcony', x: 1824, y: 448, w: 170, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'p6-collector', active: false },

      // Overhead masonry lintel above the sealed Ancient Kiln Core Door
      { id: 'p6-gate-lintel', x: 2248, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      // Right boundary wall behind the grand ignited First Ancient Kiln
      { id: 'p6-wall-right', x: 2820, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Heavy stone-and-bronze shutter sealing the First Ancient Kiln until Collector ignites!
    const doors = [
      {
        id: 'p6-kiln-door',
        x: 2255,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'p6-collector',
      },
    ];

    // Bridge Sockets on the two unjumpable chasms
    const bridgeSockets = [
      {
        id: 'p6-sock-1',
        x: 562,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'pos',
        anchorId: 'p6-anchor-b1',
        bridgeId: 'p6-bridge-1',
        lockedBlockId: null,
        repelActive: false,
      },
      {
        id: 'p6-sock-2',
        x: 1702,
        y: 512,
        w: 48,
        h: 48,
        expectedPolarity: 'neg',
        anchorId: 'p6-anchor-r2',
        bridgeId: 'p6-bridge-2',
        lockedBlockId: null,
        repelActive: false,
      },
    ];

    // Stable crystallizing polarity bridges spanning both chasms
    const polarityBridges = [
      {
        id: 'p6-bridge-1',
        x: 610,
        y: 556,
        w: 318,
        h: 22,
        fromPolarity: 'pos',
        toPolarity: 'neg',
        active: false,
        progress: 0,
        label: 'Oculus Approach Bridge',
      },
      {
        id: 'p6-bridge-2',
        x: 1750,
        y: 556,
        w: 314,
        h: 22,
        fromPolarity: 'neg',
        toPolarity: 'pos',
        active: false,
        progress: 0,
        label: 'Hearth Chasm Bridge',
      },
    ];

    // Polarity Blocks (Fixed chasm anchors + loose carryable/pushable blocks)
    const polarityBlocks = [
      // Gap 1: East anchor (Blue -)
      {
        id: 'p6-anchor-b1',
        x: 928,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: true,
        minX: 928,
        maxX: 928,
        vx: 0,
      },
      // West Cliff loose blocks (Blue - decoy + required Red +!)
      {
        id: 'p6-w-blue',
        x: 316,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 316,
        homeY: 512,
        minX: 150,
        maxX: 568,
        vx: 0,
      },
      {
        id: 'p6-w-red',
        x: 422,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: false,
        homeX: 422,
        homeY: 512,
        minX: 150,
        maxX: 568,
        vx: 0,
      },

      // Gap 2 (Hearth Chasm): East anchor on Kiln Cliff (Red +)
      {
        id: 'p6-anchor-r2',
        x: 2064,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'pos',
        fixed: true,
        minX: 2064,
        maxX: 2064,
        vx: 0,
      },
      // Relay Courtyard loose Blue (-) block (carry past Mirror 2 plinth into Socket 2!)
      {
        id: 'p6-c-blue',
        x: 1384,
        y: 512,
        w: 48,
        h: 48,
        polarity: 'neg',
        fixed: false,
        homeX: 1384,
        homeY: 512,
        minX: 1332,
        maxX: 1712,
        vx: 0,
      },
    ];

    // Two-Mirror Solar Relay feeding the Ancient Kiln's First Collector!
    const mirrors = [
      {
        id: 'p6-mirror-1',
        label: 'Oculus Mirror',
        x: 1070,
        y: 338,
        pedestalBaseY: 406,
        radius: 42,
        angle: 0.14,
        minAngle: -0.95,
        maxAngle: 1.15,
        receivesSunlight: true,
        sourceX: 1070,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'p6-mirror-2',
        label: 'Kiln Relay Mirror',
        x: 1560,
        y: 466,
        pedestalBaseY: 524,
        radius: 42,
        angle: 0.3,
        minAngle: -0.85,
        maxAngle: 0.85,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        wasLit: false,
        rotatedAmount: 0,
      },
    ];

    // First Ancient Kiln Collector + optional Secret Sun-Tower Prism
    const receptors = [
      {
        id: 'p6-collector',
        x: 2090,
        y: 256,
        radius: 48,
        kind: 'collector',
        label: 'Ancient Kiln Collector',
        required: true,
        charge: 0,
        chargeTime: 1.5,
        active: false,
        litThisFrame: false,
        opensDoorId: 'p6-kiln-door',
      },
      {
        id: 'p6-secret-prism',
        x: 700,
        y: 212,
        radius: 26,
        kind: 'secret',
        label: 'Oculus Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'p6-s10',
      },
    ];

    // Monumental Conduit Pipe Network linking Collector -> Great First Ancient Kiln!
    const conduits = [
      {
        id: 'p6-conduit-top',
        triggerId: 'p6-collector',
        points: [
          { x: 2090, y: 204 },
          { x: 2090, y: 162 },
          { x: 2480, y: 162 },
          { x: 2480, y: 268 },
        ],
      },
      {
        id: 'p6-conduit-main',
        triggerId: 'p6-collector',
        points: [
          { x: 2090, y: 308 },
          { x: 2090, y: 454 },
          { x: 2480, y: 454 },
        ],
      },
      {
        id: 'p6-conduit-west',
        triggerId: 'p6-collector',
        points: [
          { x: 2090, y: 454 },
          { x: 1994, y: 454 },
          { x: 1994, y: 468 },
        ],
      },
    ];

    // 10 Sun-Glaze Shards celebrating every beat of the Level 1 finale
    const shards = [
      { id: 'p6-s1', x: 230, y: 514, bob: 0.0 },
      // Across Bridge 1
      { id: 'p6-s2', x: 710, y: 502, bob: 0.6 },
      { id: 'p6-s3', x: 822, y: 502, bob: 1.2 },
      // Sun-Oculus Tower
      { id: 'p6-s4', x: 1148, y: 356, bob: 1.9 },
      // Lower Relay Courtyard
      { id: 'p6-s5', x: 1450, y: 472, bob: 2.5 },
      { id: 'p6-s6', x: 1662, y: 472, bob: 3.1 },
      // Across Hearth Chasm Bridge 2
      { id: 'p6-s7', x: 1860, y: 502, bob: 3.8 },
      { id: 'p6-s8', x: 1958, y: 502, bob: 4.4 },
      // Approaching the roaring First Ancient Kiln
      { id: 'p6-s9', x: 2158, y: 514, bob: 5.0 },
      // Secret golden relic revealed by reflecting Mirror 1 leftward onto the Relic Prism!
      { id: 'p6-s10', x: 712, y: 244, bob: 5.7, isRelic: true, hidden: true, hiddenUntilSeal: 'p6-secret-prism' },
    ];

    const pots = [
      { id: 'p6-p1', x: 184, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p6-p2', x: 2180, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p6-p3', x: 2350, y: 520, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'p6-cp-west', x: 142, y: 560, lit: true, glow: 1 },
      { id: 'p6-cp-oculus', x: 1018, y: 406, lit: false, glow: 0 },
      { id: 'p6-cp-kiln', x: 2156, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'p6-tablet-finale',
        x: 248,
        y: 560,
        tag: 'Clay Tablet · VIII',
        title: 'Awakening the First Kiln',
        body: 'Everything you learned in the workshop converges here. Build the polarity bridges across the chasms, align both bronze heliostat mirrors into the great Collector dish, and watch the First Ancient Kiln roar back to life!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'p6-tablet-heart',
        x: 2190,
        y: 560,
        tag: 'Inscription of Fire',
        title: 'The Kiln Rekindled',
        body: 'Once the Collector spins at full charge, its solar conduits ignite the great hearth within the dome. Step through the awakened archway to conclude Level 1!',
        prompt: 'Read Inscription',
      },
    ];

    const glyphs = [
      { id: 'p6-g-b1', x: 562, y: 422, kind: 'connect', label: '1 · BRIDGE (+)', keys: ['E'] },
      { id: 'p6-g-m1', x: 1070, y: 240, kind: 'mirror', label: '2 · FEED RELAY', keys: ['E', '→'] },
      { id: 'p6-g-m2', x: 1560, y: 368, kind: 'mirror', label: '3 · AIM COLLECTOR', keys: ['E', '← / →'] },
      { id: 'p6-g-b2', x: 1702, y: 422, kind: 'connect', label: '4 · BRIDGE (−)', keys: ['E'] },
      { id: 'p6-g-col', x: 2090, y: 164, kind: 'target', label: 'KILN COLLECTOR', keys: [] },
    ];

    const sunbeams = [
      { x: 190, width: 145, skew: 120, alpha: 0.14 },
      { x: 760, width: 160, skew: 125, alpha: 0.13 },
      { x: 2440, width: 260, skew: 98, alpha: 0.28, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 472, y: 124, len: 162, color: '#b53f34' },
      { kind: 'banner', x: 960, y: 124, len: 162, color: '#2b6da8' },
      { kind: 'banner', x: 1368, y: 124, len: 162, color: '#a84b31' },
      { kind: 'mosaic-panel', x: 1480, y: 248, w: 142, h: 108 },
      { kind: 'banner', x: 1702, y: 124, len: 162, color: '#2b6da8' },
      { kind: 'kiln-gate', x: 2480, y: 520 },
      { kind: 'amphora-cluster', x: 2368, y: 520 },
      { kind: 'amphora-cluster', x: 2592, y: 520 },
    ];

    const pillars = [330, 610, 1280, 1750, 2220, 2760];

    return {
      phaseIndex: 6,
      name: 'Level 1 · Phase 6',
      subtitle: 'The First Kiln Activation',
      worldWidth: 2860,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2420, y: 360, w: 128, h: 162 },
      killY: 740,
      oculusX: 1070,
      platforms,
      doors,
      bridgeSockets,
      polarityBridges,
      polarityBlocks,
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
