(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Medium–Hard)
  // Phase 1 – First Thermal Cracks
  //
  // The player enters the subterranean Thermal Crack Passage and discovers
  // glowing molten floor fissures. Five thermal crack sections teach the player
  // to spot hazardous floor zones, time clean leaps, use safe stepping piers
  // over wide fissures, and reach the Passage Archway!
  window.CH.createLevel5Phase1 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p1-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // Continuous main basalt gallery floor (thermal cracks sit flush on y=560)
      { id: 'l5p1-floor-main', x: 36, y: 560, w: 2260, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l5p1-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Safe stepping shelf before Crack 2
      { id: 'l5p1-step-2', x: 560, y: 492, w: 96, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },

      // Raised basalt causeway & high optional shard scaffold over Cracks 3 & 4
      { id: 'l5p1-causeway-l', x: 912, y: 526, w: 96, h: 34, type: 'stone', surface: 'stone' },
      { id: 'l5p1-causeway-mid', x: 1132, y: 514, w: 116, h: 46, type: 'glazed', surface: 'stone' },
      { id: 'l5p1-high-rack', x: 1110, y: 428, w: 154, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'l5p1-causeway-r', x: 1372, y: 526, w: 96, h: 34, type: 'stone', surface: 'stone' },

      // Central Stepping Pedestal inside the Wide Kiln Fissure (Crack 5)
      { id: 'l5p1-fissure-pier', x: 1702, y: 492, w: 68, h: 68, type: 'glazed', surface: 'stone' },

      // Ceremonial Exit Dais
      { id: 'l5p1-exit-dais', x: 1960, y: 520, w: 336, h: 40, type: 'glazed', surface: 'stone' },
      { id: 'l5p1-wall-right', x: 2256, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Five glowing thermal cracks teaching hazard recognition & safe-zone routing
    const thermalCracks = [
      { id: 'l5p1-tc1', x: 360, y: 560, w: 96, h: 16, state: 'active' },
      { id: 'l5p1-tc2', x: 680, y: 560, w: 120, h: 16, state: 'active' },
      { id: 'l5p1-tc3', x: 1014, y: 560, w: 112, h: 16, state: 'active' },
      { id: 'l5p1-tc4', x: 1254, y: 560, w: 112, h: 16, state: 'active' },
      { id: 'l5p1-tc5', x: 1610, y: 560, w: 252, h: 16, state: 'active' },
    ];

    const shards = [
      { id: 'l5p1-s1', x: 220, y: 514, bob: 0.0 },
      { id: 'l5p1-s2', x: 408, y: 462, bob: 0.6 },
      { id: 'l5p1-s3', x: 608, y: 444, bob: 1.2 },
      { id: 'l5p1-s4', x: 740, y: 462, bob: 1.8 },
      { id: 'l5p1-s5', x: 1070, y: 454, bob: 2.4 },
      { id: 'l5p1-s6', x: 1188, y: 380, bob: 3.0 },
      { id: 'l5p1-s7', x: 1310, y: 454, bob: 3.6 },
      { id: 'l5p1-s8', x: 1540, y: 514, bob: 4.2 },
      { id: 'l5p1-s9', x: 1736, y: 440, bob: 4.8 },
      { id: 'l5p1-s10', x: 1996, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p1-p1', x: 294, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l5p1-p2', x: 1510, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l5p1-p3', x: 2042, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l5p1-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l5p1-cp-mid', x: 874, y: 560, lit: false, glow: 0 },
      { id: 'l5p1-cp-east', x: 1564, y: 560, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p1-tablet-1',
        x: 244,
        y: 560,
        tag: 'Hazard Log · Kiln Crust',
        title: 'Glowing Thermal Cracks',
        body: 'Molten heat bleeds upward through fractured ceramic floor seams. Avoid stepping on glowing orange fissures — leap cleanly across them from solid basalt!',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p1-tablet-2',
        x: 1500,
        y: 560,
        tag: 'Passage Warning',
        title: 'Wide Fissure Pier',
        body: 'The widest thermal crack ahead spans more than a single leap. Land on the glazed stone pier in the center before jumping to the far bank!',
        prompt: 'Read Warning',
      },
    ];

    const glyphs = [
      { id: 'l5p1-g-jump', x: 408, y: 408, kind: 'jump', label: 'LEAP THERMAL CRACKS', keys: ['Space'] },
    ];

    const sunbeams = [
      { x: 540, width: 130, skew: 30, alpha: 0.08, warm: true },
      { x: 1220, width: 150, skew: -24, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 380, y: 124, len: 156, color: '#d4522a' },
      { kind: 'mosaic-panel', x: 860, y: 256, w: 138, h: 102 },
      { kind: 'banner', x: 1620, y: 124, len: 162, color: '#b83c24' },
      { kind: 'kiln-gate', x: 2110, y: 520 },
      { kind: 'amphora-cluster', x: 2006, y: 520 },
      { kind: 'amphora-cluster', x: 2210, y: 520 },
    ];

    const pillars = [310, 840, 1490, 1940, 2236];

    return {
      levelIndex: 5,
      phaseIndex: 1,
      sunTheme: 'evening',
      hudSealMode: 'none',
      name: 'Level 5 · Phase 1',
      subtitle: 'First Thermal Cracks',
      worldWidth: 2296,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 2050, y: 360, w: 128, h: 162 },
      killY: 820,
      platforms,
      thermalCracks,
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
