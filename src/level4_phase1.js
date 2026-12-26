(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers
  // Phase 1 – Morning Sunlight (Medium)
  //
  // Golden-rose MORNING sunlight pours diagonally LEFT-and-DOWN from the Eastern Chamber
  // sun window (1860, 214) into the Bronze Heliostat Mirror (1260, 444)!
  //   - Incoming direction vector: (-0.9353, +0.3539)
  //   - Rotate Mirror 1 cleanly to catch the low dawn shaft and deflect it across the hall:
  //       * -6.6° .. -1.6° -> ignites the West Morning Collector (580, 290) -> unseals East Dawn Gate!
  //       * -15.1° .. -11.1° -> lights the Dawn Sun-Dial (690, 496) -> raises golden Sun-Bridge shortcut!
  //       * +11.4° .. +18.4° -> strikes High Dawn Relic Prism (1060, 198) -> reveals Relic Shard!
  window.CH.createLevel4Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor across the Dawn Chamber
      { id: 'l4p1-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Elevated West Collector Observation Ledge (reached easily via Sun-Bridge or racks!)
      { id: 'l4p1-west-rack', x: 380, y: 472, w: 112, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l4p1-sun-bridge', x: 526, y: 406, w: 168, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'l4p1-dial', active: false },

      // Framing upper sandstone baffle above the reflected beam path
      { id: 'l4p1-baffle', x: 960, y: 120, w: 62, h: 134, type: 'obstacle', surface: 'stone' },

      // Glazed Dawn Mirror Dais
      { id: 'l4p1-m1-step-l', x: 1128, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p1-m1-dais', x: 1186, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p1-m1-step-r', x: 1334, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Ceremonial East Dawn Gate Dais & Lintel (under the glowing Eastern Morning Window!)
      { id: 'l4p1-gate-dais', x: 1740, y: 520, w: 516, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p1-gate-lintel', x: 1770, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p1-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p1-dawn-door',
        x: 1777,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l4p1-collector',
      },
    ];

    // Morning mirror receiving slanted EAST-TO-WEST dawn sunlight!
    const mirrors = [
      {
        id: 'l4p1-m1',
        label: 'Morning Sun Mirror',
        x: 1260,
        y: 444,
        pedestalBaseY: 512,
        lookLeft: true,
        radius: 44,
        angle: -0.34, // ~-19.5° starts tilted too low toward floor — rotate UP to ~-4°!
        minAngle: -0.62,
        maxAngle: 0.62,
        receivesSunlight: true,
        sourceX: 1860,
        sourceY: 214,
        incomingDir: { x: -0.9353, y: 0.3539 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    // West Morning Collector + optional Sun-Dial + optional Dawn Relic Prism
    const receptors = [
      {
        id: 'l4p1-collector',
        x: 580,
        y: 290,
        radius: 46,
        kind: 'collector',
        label: 'Morning Collector',
        required: true,
        charge: 0,
        chargeTime: 1.35,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p1-dawn-door',
      },
      {
        id: 'l4p1-dial',
        x: 690,
        y: 496,
        radius: 28,
        kind: 'dial',
        label: 'Dawn Sun-Dial',
        required: false,
        charge: 0,
        chargeTime: 0.6,
        active: false,
        litThisFrame: false,
      },
      {
        id: 'l4p1-secret-prism',
        x: 1060,
        y: 198,
        radius: 26,
        kind: 'secret',
        label: 'Dawn Relic Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'l4p1-s10',
      },
    ];

    // Glowing dawn energy conduits sweeping from West Collector all the way to the East Gate!
    const conduits = [
      {
        id: 'l4p1-cond-top',
        triggerId: 'l4p1-collector',
        points: [
          { x: 580, y: 242 },
          { x: 580, y: 158 },
          { x: 2010, y: 158 },
          { x: 2010, y: 268 },
        ],
      },
      {
        id: 'l4p1-cond-low',
        triggerId: 'l4p1-collector',
        points: [
          { x: 580, y: 338 },
          { x: 580, y: 588 },
          { x: 2010, y: 588 },
          { x: 2010, y: 460 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p1-s1', x: 212, y: 514, bob: 0.0 },
      { id: 'l4p1-s2', x: 436, y: 420, bob: 0.6 },
      { id: 'l4p1-s3', x: 610, y: 356, bob: 1.2 },
      { id: 'l4p1-s4', x: 848, y: 514, bob: 1.8 },
      { id: 'l4p1-s5', x: 1030, y: 514, bob: 2.4 },
      { id: 'l4p1-s6', x: 1260, y: 378, bob: 3.0 },
      { id: 'l4p1-s7', x: 1478, y: 514, bob: 3.6 },
      { id: 'l4p1-s8', x: 1626, y: 472, bob: 4.2 },
      { id: 'l4p1-s9', x: 1900, y: 514, bob: 4.8 },
      // Secret golden relic appearing near Mirror 1 when Dawn Prism ignites!
      { id: 'l4p1-s10', x: 1072, y: 338, bob: 5.5, isRelic: true, hidden: true, hiddenUntilSeal: 'l4p1-secret-prism' },
    ];

    const pots = [
      { id: 'l4p1-p1', x: 294, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p1-p2', x: 1560, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p1-p3', x: 1924, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l4p1-cp-mid', x: 1120, y: 560, lit: false, glow: 0 },
      { id: 'l4p1-cp-east', x: 1700, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p1-tablet-1',
        x: 244,
        y: 560,
        tag: 'Solar Log · Morning',
        title: 'Eastern Dawn Sunlight',
        body: 'In the Moving Sun Chambers, light no longer drops straight from overhead! At dawn, low amber sunbeams pour IN from the eastern window. Travel east to the Morning Mirror and bounce that slanted shaft back left into the West Collector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p1-tablet-2',
        x: 1384,
        y: 560,
        tag: 'Heliostat Tip',
        title: 'Slanted Reflection',
        body: 'Sweep the morning ray slowly! Aiming slightly downward touches the Dawn Sun-Dial, level-left strikes the Morning Collector, and angling higher reveals a secret relic prism near the ceiling baffle.',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p1-g-col', x: 580, y: 198, kind: 'target', label: 'MORNING COLLECTOR', keys: [] },
      { id: 'l4p1-g-m1', x: 1260, y: 344, kind: 'mirror', label: 'AIM DAWN BEAM ←', keys: ['E', '← / →'] },
      { id: 'l4p1-g-win', x: 1860, y: 286, kind: 'target', label: 'EAST WINDOW', keys: [] },
    ];

    const sunbeams = [
      { x: 1620, width: 190, skew: -195, alpha: 0.22, warm: true },
      { x: 1960, width: 220, skew: -160, alpha: 0.2, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 356, y: 124, len: 160, color: '#c45a4f' },
      { kind: 'mosaic-panel', x: 786, y: 256, w: 138, h: 102 },
      { kind: 'banner', x: 1510, y: 124, len: 164, color: '#e49a4c' },
      { kind: 'kiln-gate', x: 2010, y: 520 },
      { kind: 'amphora-cluster', x: 1908, y: 520 },
      { kind: 'amphora-cluster', x: 2110, y: 520 },
    ];

    const pillars = [310, 740, 1260, 1740, 2196];

    return {
      levelIndex: 4,
      phaseIndex: 1,
      sunTheme: 'morning',
      sunWindows: [{ x: 1860, y: 214, rx: 28, ry: 48 }],
      hudSealMode: 'collectors',
      name: 'Level 4 · Phase 1',
      subtitle: 'Morning Sunlight',
      worldWidth: 2256,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 1950, y: 360, w: 128, h: 162 },
      killY: 820,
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
