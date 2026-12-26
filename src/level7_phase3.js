(function () {
  window.CH = window.CH || {};

  // Level 7 – Advanced Heliostat Chambers (Hard)
  // Phase 3 – Changing Reflection Angles
  //
  // A live celestial sun aperture glides smoothly across the West sky arc
  // (period: 30s, Dawn -> Noon -> Dusk), continuously changing the incoming
  // sunlight angle on Tracking Mirror 1 (520, 444):
  //   - Dawn (u=0.00): Mirror 1 needs ~+73.9° to hit Relay Mirror 2 (1120, 444)
  //   - Noon (u=0.50): Mirror 1 needs ~+50.3°
  //   - Dusk (u=1.00): Mirror 1 needs ~+25.9°
  //
  // Hanging stone monolith Obs 1 (820..874, y: 80..410) blocks any direct
  // M1 -> Collector shot, forcing the player to aim Mirror 2 (-9.1°) into
  // the Meridian Collector (1680, 260) and repeatedly adjust Mirror 1 as
  // the sun angle shifts until the collector charges to 100%!
  window.CH.createLevel7Phase3 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l7p3-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor
      { id: 'l7p3-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l7p3-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Mirror 1 Tracking Dais (x: 520)
      { id: 'l7p3-m1-step-l', x: 388, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p3-m1-dais', x: 446, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p3-m1-step-r', x: 594, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Hanging Stone Obstacle blocking direct M1 -> Collector (150px headroom below!)
      { id: 'l7p3-obs-1', x: 820, y: 80, w: 54, h: 330, type: 'obstacle', surface: 'stone' },

      // Mirror 2 Relay Dais (x: 1120)
      { id: 'l7p3-m2-step-l', x: 988, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l7p3-m2-dais', x: 1046, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l7p3-m2-step-r', x: 1194, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Optional elevated observation rack
      { id: 'l7p3-east-rack', x: 1380, y: 472, w: 130, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l7p3-gate-dais', x: 1840, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l7p3-gate-lintel', x: 1870, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l7p3-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l7p3-angle-door',
        x: 1877,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        requiresAllIds: ['l7p3-collector'],
      },
    ];

    const movingSun = {
      mirrorId: 'l7p3-m1',
      centerX: 520,
      centerY: 444,
      radiusX: 260,
      radiusY: 240,
      startAngle: -0.60,
      endAngle: -2.20,
      period: 30,
      syncWindow: true,
    };

    const mirrors = [
      {
        id: 'l7p3-m1',
        label: 'Tracking Heliostat 1',
        x: 520,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.88, // starts offset; tracks +73.9° -> +25.9° as sun moves
        minAngle: -0.1,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 735,
        sourceY: 308,
        incomingDir: { x: -0.844, y: 0.537 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
      {
        id: 'l7p3-m2',
        label: 'Relay Mirror 2',
        x: 1120,
        y: 444,
        pedestalBaseY: 512,
        radius: 48,
        angle: 0.16, // aligns at ~-9.1°
        minAngle: -0.7,
        maxAngle: 0.7,
        receivesSunlight: false,
        lastTickStep: 0,
        isLit: false,
        rotatedAmount: 0,
      },
    ];

    const receptors = [
      {
        id: 'l7p3-collector',
        x: 1680,
        y: 260,
        radius: 46,
        kind: 'collector',
        label: 'Meridian Collector',
        stageLabel: 'TRACK 100%',
        required: true,
        charge: 0,
        chargeTime: 3.0,
        decayRate: 0.22,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l7p3-angle-door',
      },
    ];

    const conduits = [
      {
        id: 'l7p3-cond-1',
        triggerId: 'l7p3-collector',
        points: [
          { x: 1680, y: 308 },
          { x: 1680, y: 500 },
          { x: 1840, y: 500 },
          { x: 1840, y: 444 },
          { x: 2050, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l7p3-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l7p3-s2', x: 340, y: 514, bob: 0.6 },
      { id: 'l7p3-s3', x: 520, y: 374, bob: 1.2 },
      { id: 'l7p3-s4', x: 847, y: 454, bob: 1.8 },
      { id: 'l7p3-s5', x: 1120, y: 374, bob: 2.4 },
      { id: 'l7p3-s6', x: 1445, y: 422, bob: 3.0 },
      { id: 'l7p3-s7', x: 1620, y: 514, bob: 3.6 },
      { id: 'l7p3-s8', x: 1740, y: 514, bob: 4.2 },
      { id: 'l7p3-s9', x: 1800, y: 514, bob: 4.8 },
      { id: 'l7p3-s10', x: 1940, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l7p3-p1', x: 288, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p3-p2', x: 1320, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l7p3-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l7p3-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l7p3-cp-mid', x: 930, y: 560, lit: false, glow: 0 },
      { id: 'l7p3-cp-east', x: 1796, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l7p3-tablet-1',
        x: 244,
        y: 560,
        tag: 'Heliostat Log · VII-3',
        title: 'Shifting Reflection Angles',
        body: 'As the sun glides overhead, Mirror 1 loses alignment with Mirror 2! Set Mirror 2 (-9°) toward the collector first, then return to Mirror 1 and track the changing sun angle!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l7p3-tablet-2',
        x: 1266,
        y: 560,
        tag: 'Tracking Tip',
        title: 'Hold Until 100%',
        body: 'The Meridian Collector needs 3 seconds of steady illumination. Keep adjusting Mirror 1 smoothly (+74° down toward +26°) so the relay stays locked onto Mirror 2!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l7p3-g-m1', x: 520, y: 340, kind: 'mirror', label: 'TRACK SUN TO M2 →', keys: ['E', 'A/D'] },
      { id: 'l7p3-g-m2', x: 1120, y: 340, kind: 'mirror', label: 'BOUNCE TO COLLECTOR ↗', keys: ['E', 'A/D'] },
    ];

    const sunbeams = [
      { x: 520, width: 150, skew: 40, alpha: 0.09, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 320, y: 124, len: 158, color: '#e6a83e' },
      { kind: 'mosaic-panel', x: 1400, y: 214, w: 142, h: 104 },
      { kind: 'banner', x: 1740, y: 124, len: 164, color: '#52c4e8' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1948, y: 520 },
      { kind: 'amphora-cluster', x: 2152, y: 520 },
    ];

    const pillars = [310, 920, 1520, 1840, 2196];

    return {
      levelIndex: 7,
      phaseIndex: 3,
      sunTheme: 'moving',
      sunWindows: [{ x: 735, y: 308, rx: 24, ry: 24 }],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 7 · Phase 3',
      subtitle: 'Changing Reflection Angles',
      worldWidth: 2256,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 1990, y: 360, w: 128, h: 162 },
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
