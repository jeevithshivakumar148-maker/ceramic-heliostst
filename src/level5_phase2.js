(function () {
  window.CH = window.CH || {};

  // Level 5 – Thermal Crack Passage (Medium–Hard)
  // Phase 2 – Unstable Platforms
  //
  // Fractured basalt-and-ceramic slabs span molten thermal trenches. Stepping on
  // an unstable slab starts its thermal fracture countdown (1.05s–1.35s) before
  // it collapses for 2.6s and reforms. Keep moving across two multi-slab spans
  // to reach the East Passage Archway!
  window.CH.createLevel5Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'l5p2-wall-left', x: -120, y: -120, w: 156, h: 980, type: 'wall', surface: 'stone' },

      // West Safe Entry Pier
      { id: 'l5p2-west-pier', x: 36, y: 560, w: 324, h: 300, type: 'stone', surface: 'stone' },
      { id: 'l5p2-entry-step', x: 36, y: 520, w: 94, h: 40, type: 'glazed', surface: 'stone' },

      // Sunken thermal trench floor beneath Pit 1 (x: 360..800)
      { id: 'l5p2-pit1-floor', x: 360, y: 636, w: 440, h: 224, type: 'stone', surface: 'stone' },

      // Pit 1 Unstable Slabs
      { id: 'l5p2-u1', x: 420, y: 516, w: 112, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.35, respawnTime: 2.5 },
      { id: 'l5p2-u2', x: 610, y: 472, w: 112, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.30, respawnTime: 2.5 },

      // Central Safe Basalt Sanctuary Pier (Checkpoint 2)
      { id: 'l5p2-mid-pier', x: 800, y: 500, w: 240, h: 360, type: 'glazed', surface: 'stone' },

      // Sunken thermal trench floor beneath Pit 2 (x: 1040..1848)
      { id: 'l5p2-pit2-floor', x: 1040, y: 636, w: 808, h: 224, type: 'stone', surface: 'stone' },

      // Pit 2 Four-Slab Unstable Crossing (tighter timings as you advance!)
      { id: 'l5p2-u3', x: 1100, y: 468, w: 108, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.15, respawnTime: 2.6 },
      { id: 'l5p2-u4', x: 1290, y: 432, w: 108, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.10, respawnTime: 2.6 },
      { id: 'l5p2-u5', x: 1480, y: 468, w: 108, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.10, respawnTime: 2.6 },
      { id: 'l5p2-u6', x: 1666, y: 504, w: 104, h: 22, type: 'unstable', surface: 'clay', oneWay: true, stableTime: 1.05, respawnTime: 2.6 },

      // Ceremonial East Exit Pier
      { id: 'l5p2-exit-pier', x: 1848, y: 520, w: 392, h: 340, type: 'glazed', surface: 'stone' },
      { id: 'l5p2-wall-right', x: 2200, y: -120, w: 160, h: 980, type: 'wall', surface: 'stone' },
    ];

    // Molten thermal cracks lining the bottom of both trenches
    const thermalCracks = [
      { id: 'l5p2-tc-pit1', x: 368, y: 636, w: 424, h: 16, state: 'active' },
      { id: 'l5p2-tc-pit2', x: 1048, y: 636, w: 792, h: 16, state: 'active' },
    ];

    const shards = [
      { id: 'l5p2-s1', x: 210, y: 514, bob: 0.0 },
      { id: 'l5p2-s2', x: 476, y: 466, bob: 0.6 },
      { id: 'l5p2-s3', x: 666, y: 422, bob: 1.2 },
      { id: 'l5p2-s4', x: 876, y: 454, bob: 1.8 },
      { id: 'l5p2-s5', x: 966, y: 454, bob: 2.4 },
      { id: 'l5p2-s6', x: 1154, y: 418, bob: 3.0 },
      { id: 'l5p2-s7', x: 1344, y: 382, bob: 3.6 },
      { id: 'l5p2-s8', x: 1534, y: 418, bob: 4.2 },
      { id: 'l5p2-s9', x: 1718, y: 454, bob: 4.8 },
      { id: 'l5p2-s10', x: 1936, y: 472, bob: 5.4, isRelic: true },
    ];

    const pots = [
      { id: 'l5p2-p1', x: 294, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'l5p2-p2', x: 920, y: 500, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'l5p2-p3', x: 1986, y: 520, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    const checkpoints = [
      { id: 'l5p2-cp-west', x: 146, y: 560, lit: true, glow: 1 },
      { id: 'l5p2-cp-mid', x: 842, y: 500, lit: false, glow: 0 },
      { id: 'l5p2-cp-east', x: 1894, y: 520, lit: false, glow: 0 },
    ];

    const tablets = [
      {
        id: 'l5p2-tablet-1',
        x: 244,
        y: 560,
        tag: 'Structural Log · Kiln Crust',
        title: 'Fractured Slabs',
        body: 'Stepping onto a cracked clay-basalt platform heats its seams until it shatters! Keep your momentum and leap to the next slab before it drops into the thermal trench.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'l5p2-tablet-2',
        x: 996,
        y: 500,
        tag: 'Crossing Note',
        title: 'Reforming Bridges',
        body: 'Collapsed slabs cool and reform after a few moments. If one breaks behind you, press onward across the four-slab span to the East Sanctuary!',
        prompt: 'Read Tip',
      },
    ];

    const glyphs = [
      { id: 'l5p2-g-u1', x: 476, y: 404, kind: 'jump', label: 'KEEP MOVING →', keys: ['Space'] },
    ];

    const sunbeams = [
      { x: 560, width: 140, skew: 34, alpha: 0.08, warm: true },
      { x: 1380, width: 160, skew: -28, alpha: 0.08, warm: true },
    ];

    const props = [
      { kind: 'arch-door', x: 52, y: 560, w: 112, h: 240 },
      { kind: 'banner', x: 340, y: 124, len: 158, color: '#d4522a' },
      { kind: 'mosaic-panel', x: 840, y: 236, w: 138, h: 102 },
      { kind: 'banner', x: 1640, y: 124, len: 164, color: '#c47b32' },
      { kind: 'kiln-gate', x: 2050, y: 520 },
      { kind: 'amphora-cluster', x: 1946, y: 520 },
      { kind: 'amphora-cluster', x: 2150, y: 520 },
    ];

    const pillars = [310, 820, 1020, 1860, 2180];

    return {
      levelIndex: 5,
      phaseIndex: 2,
      sunTheme: 'evening',
      hudSealMode: 'none',
      name: 'Level 5 · Phase 2',
      subtitle: 'Unstable Platforms',
      worldWidth: 2240,
      worldHeight: 860,
      spawn: { x: 108, y: 512 },
      goal: { x: 1990, y: 360, w: 128, h: 162 },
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
