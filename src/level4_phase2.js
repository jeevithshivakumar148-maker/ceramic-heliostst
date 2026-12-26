(function () {
  window.CH = window.CH || {};

  // Level 4 – Moving Sun Chambers
  // Phase 2 – Changing Sun Position (Medium)
  //
  // A living celestial sun aperture glides smoothly overhead from
  //   EAST (Morning, u=0.00 -> mirror ≈ +74.6°)
  //     -> NOON (Midday, u=0.50 -> mirror ≈ +49.4°)
  //     -> WEST (Late Afternoon, u=1.00 -> mirror ≈ +11.6°)!
  //
  // As the incoming sunlight angle gradually changes, the player must gently track
  // and adjust the bronze heliostat mirror (1100, 444) to keep the reflected beam
  // locked onto the Solar Collector (1680, 296) long enough to charge it to 100%
  // and unseal the Meridian Exit Gate!
  window.CH.createLevel4Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l4p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main gallery floor
      { id: 'l4p2-floor-main', x: 36, y: 560, w: 2220, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l4p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Optional West Observation Scaffolding
      { id: 'l4p2-west-rack', x: 344, y: 472, w: 120, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'l4p2-west-ledge', x: 492, y: 392, w: 146, h: 20, type: 'masonry', surface: 'stone', oneWay: true },

      // Glazed Heliostat Tracking Dais (focal center of the celestial arc!)
      { id: 'l4p2-m1-step-l', x: 968, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },
      { id: 'l4p2-m1-dais', x: 1026, y: 512, w: 148, h: 48, type: 'glazed', surface: 'stone' },
      { id: 'l4p2-m1-step-r', x: 1174, y: 534, w: 58, h: 26, type: 'stone', surface: 'stone' },

      // Optional high balcony beneath the Solar Collector (appears on Dial activation!)
      { id: 'l4p2-sun-bridge', x: 1348, y: 466, w: 176, h: 20, type: 'sunbridge', surface: 'wood', oneWay: true, triggerId: 'l4p2-dial', active: false },

      // Ceremonial East Exit Dais & Sealed Gate Lintel
      { id: 'l4p2-gate-dais', x: 1840, y: 520, w: 416, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l4p2-gate-lintel', x: 1870, y: -120, w: 56, h: 468, type: 'wall', surface: 'stone' },
      { id: 'l4p2-wall-right', x: 2216, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    const doors = [
      {
        id: 'l4p2-meridian-door',
        x: 1877,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 182,
        openAmount: 0,
        open: false,
        triggerId: 'l4p2-collector',
      },
    ];

    // Gliding celestial sun aperture sweeping smoothly across the vaulted sky arc!
    const movingSun = {
      mirrorId: 'l4p2-m1',
      centerX: 1100,
      centerY: 444,
      radiusX: 520,
      radiusY: 280,
      startAngle: -0.52, // Morning East
      endAngle: -2.18,   // Late Afternoon West
      period: 32,        // calm, deeply satisfying tracking cadence
      syncWindow: true,
    };

    const mirrors = [
      {
        id: 'l4p2-m1',
        label: 'Tracking Heliostat',
        x: 1100,
        y: 444,
        pedestalBaseY: 512,
        radius: 44,
        angle: 0.72, // starts ~+41° — invites smooth manual tracking toward Collector as sun drifts!
        minAngle: -0.6,
        maxAngle: 1.4,
        receivesSunlight: true,
        sourceX: 1551,
        sourceY: 305,
        incomingDir: { x: -0.96, y: 0.29 },
        lastTickStep: 0,
        isLit: true,
        rotatedAmount: 0,
      },
    ];

    // Collector takes 2.2s of steady tracked light (and cools down gently if beam drifts off!)
    const receptors = [
      {
        id: 'l4p2-collector',
        x: 1680,
        y: 296,
        radius: 46,
        kind: 'collector',
        label: 'Meridian Collector',
        required: true,
        charge: 0,
        chargeTime: 2.2,
        active: false,
        litThisFrame: false,
        opensDoorId: 'l4p2-meridian-door',
      },
      {
        id: 'l4p2-dial',
        x: 1560,
        y: 498,
        radius: 28,
        kind: 'dial',
        label: 'Horizon Sun-Dial',
        required: false,
        charge: 0,
        chargeTime: 0.65,
        active: false,
        litThisFrame: false,
      },
    ];

    const conduits = [
      {
        id: 'l4p2-cond-top',
        triggerId: 'l4p2-collector',
        points: [
          { x: 1680, y: 248 },
          { x: 1680, y: 162 },
          { x: 2050, y: 162 },
          { x: 2050, y: 268 },
        ],
      },
      {
        id: 'l4p2-cond-low',
        triggerId: 'l4p2-collector',
        points: [
          { x: 1680, y: 344 },
          { x: 1680, y: 500 },
          { x: 1840, y: 500 },
          { x: 1840, y: 444 },
          { x: 2050, y: 444 },
        ],
      },
    ];

    const shards = [
      { id: 'l4p2-s1', x: 222, y: 514, bob: 0.0 },
      { id: 'l4p2-s2', x: 404, y: 420, bob: 0.6 },
      { id: 'l4p2-s3', x: 564, y: 340, bob: 1.2 },
      { id: 'l4p2-s4', x: 760, y: 514, bob: 1.8 },
      { id: 'l4p2-s5', x: 938, y: 494, bob: 2.4 },
      { id: 'l4p2-s6', x: 1100, y: 374, bob: 3.0 },
      { id: 'l4p2-s7', x: 1320, y: 514, bob: 3.6 },
      { id: 'l4p2-s8', x: 1436, y: 414, bob: 4.2 },
      { id: 'l4p2-s9', x: 1756, y: 514, bob: 4.8 },
      { id: 'l4p2-s10', x: 1940, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l4p2-p1', x: 294, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p2-p2', x: 1410, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l4p2-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l4p2-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l4p2-cp-mid', x: 912, y: 560, lit: false, glow: 0 },
      { id: 'l4p2-cp-east', x: 1796, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l4p2-tablet-1',
        x: 244,
        y: 560,
        tag: 'Solar Log · Meridian',
        title: 'The Drifting Sun',
        body: 'Watch the bronze sun aperture gliding along the dashed celestial arc overhead. Because the incoming angle shifts continuously from East to West, a stationary mirror quickly loses the collector!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l4p2-tablet-2',
        x: 1266,
        y: 560,
        tag: 'Heliostat Mastery',
        title: 'Track the Beam',
        body: 'Hold E (or drag directly on the mirror dish) and smoothly sweep your angle as the sky shifts from Dawn to Noon to Dusk. Once the Meridian Collector hits 100%, the East Gate locks open permanently!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l4p2-g-m1', x: 1100, y: 340, kind: 'mirror', label: 'TRACK THE MOVING SUN →', keys: ['E', 'A/D'] },
      { id: 'l4p2-g-col', x: 1680, y: 204, kind: 'target', label: 'HOLD TO 100%', keys: [] },
    ];

    const sunbeams = [
      { x: 1080, width: 170, skew: 70, alpha: 0.1, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 356, y: 124, len: 160, color: '#d48a42' },
      { kind: 'mosaic-panel', x: 740, y: 256, w: 138, h: 102 },
      { kind: 'banner', x: 1440, y: 124, len: 164, color: '#b55242' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1948, y: 520 },
      { kind: 'amphora-cluster', x: 2152, y: 520 },
    ];

    const pillars = [310, 700, 1480, 1840, 2196];

    return {
      levelIndex: 4,
      phaseIndex: 2,
      sunTheme: 'moving',
      sunWindows: [{ x: 1551, y: 305, rx: 24, ry: 24 }],
      movingSun,
      hudSealMode: 'collectors',
      wideMirrorLook: true,
      name: 'Level 4 · Phase 2',
      subtitle: 'Changing Sun Position',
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
