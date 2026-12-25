(function () {
  window.CH = window.CH || {};

  // World coordinate system:
  // Baseline workshop floor y = 560. Smaller y is higher up.
  // Player jump apex is ~116px, full horizontal leap on flat ground is ~220px.
  // Every step-up is <= 90px and every horizontal gap is <= 132px for an inviting beginner feel.
  window.CH.createLevel1Phase1 = function () {
    const platforms = [
      // Left boundary masonry wall so player feels framed inside the ruined entryway
      { id: 'wall-left', x: -120, y: -120, w: 156, h: 900, type: 'wall', surface: 'stone' },

      // Zone 1: The Sunlit Threshold (basic walking & exploring)
      { id: 'floor-1', x: 36, y: 560, w: 860, h: 260, type: 'stone', surface: 'stone' },
      // Entry stone threshold step
      { id: 'entry-step', x: 36, y: 520, w: 94, h: 40, type: 'stone', surface: 'stone' },

      // Zone 2: The Drying Tables (first jumps over clay troughs)
      // Low stepped clay plinth (56px high)
      { id: 'plinth-1', x: 750, y: 504, w: 146, h: 56, type: 'clay', surface: 'clay' },
      // Shallow sunken clay trough floor beneath drying table (forgiving — never deadly!)
      { id: 'trough-1', x: 896, y: 604, w: 460, h: 216, type: 'clay', surface: 'clay' },
      // Rescue step inside trough
      { id: 'trough-step-1', x: 1210, y: 558, w: 92, h: 46, type: 'clay', surface: 'clay' },
      // Sturdy raised wooden drying bench across the trough (gap 108px)
      { id: 'table-1', x: 1004, y: 466, w: 204, h: 24, type: 'wood', surface: 'wood', oneWay: true, legsTo: 604 },
      // Landing stone terrace after the drying bench (gap 106px)
      { id: 'floor-2', x: 1314, y: 512, w: 410, h: 308, type: 'stone', surface: 'stone' },
      // Small clay crate step down/up on terrace
      { id: 'crate-1', x: 1554, y: 454, w: 98, h: 58, type: 'clay', surface: 'clay' },

      // Zone 3: The Kiln Scaffolding (multi-tier vertical platform navigation)
      // Lower workshop ground beneath scaffolding
      { id: 'floor-3', x: 1724, y: 560, w: 690, h: 260, type: 'stone', surface: 'stone' },
      // One-way cedar drying racks ascending toward upper clerestory
      { id: 'rack-1', x: 1756, y: 472, w: 152, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'rack-2', x: 1946, y: 392, w: 168, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'rack-3', x: 2154, y: 452, w: 178, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      // Optional high secret shelf with brass heliostat remnant & bonus Sun-Glaze Shard!
      { id: 'rack-secret-mid', x: 1768, y: 318, w: 118, h: 18, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'shelf-secret', x: 1510, y: 266, w: 206, h: 22, type: 'masonry', surface: 'stone', oneWay: true },
      // Solid sandstone masonry pier holding the mid-level Checkpoint Lantern
      { id: 'pier-checkpoint', x: 2380, y: 500, w: 256, h: 320, type: 'stone', surface: 'stone' },

      // Zone 4: The Cracked Cistern Stepping Stones (combined movement + jump timing)
      // Continuous shallow ash-cistern floor below with carved return stairs (beginner-friendly!)
      { id: 'cistern-floor', x: 2636, y: 636, w: 720, h: 184, type: 'clay', surface: 'clay' },
      // Stepping stone return stair on right edge of cistern if player drops down
      { id: 'cistern-stair-1', x: 3254, y: 586, w: 102, h: 50, type: 'stone', surface: 'stone' },
      // Return stair on left edge as well
      { id: 'cistern-stair-l', x: 2636, y: 576, w: 74, h: 60, type: 'stone', surface: 'stone' },

      // Sturdy stone plinth #1 across the cistern (gap 92px from pier)
      { id: 'step-stone-1', x: 2728, y: 472, w: 118, h: 36, type: 'masonry', surface: 'stone', pillarsTo: 636 },
      // Gently swaying suspended cedar beam (spring bounce when landed on!)
      { id: 'sway-plank-1', x: 2938, y: 446, w: 152, h: 20, type: 'sway', surface: 'wood', oneWay: true, baseY: 446, dip: 0, velY: 0, chainTopY: 132 },
      // Sturdy stone plinth #2 (gap 98px)
      { id: 'step-stone-2', x: 3188, y: 474, w: 122, h: 36, type: 'masonry', surface: 'stone', pillarsTo: 636 },

      // Zone 5: The Kiln Antechamber (Phase 1 Goal)
      { id: 'floor-kiln', x: 3356, y: 520, w: 720, h: 300, type: 'stone', surface: 'stone' },
      // Raised ceremonial kiln threshold
      { id: 'kiln-dais', x: 3580, y: 486, w: 496, h: 34, type: 'glazed', surface: 'stone' },
      // Right boundary wall behind the great Ancient Kiln archway
      { id: 'wall-right', x: 4030, y: -120, w: 160, h: 940, type: 'wall', surface: 'stone' },
    ];

    // Collectible Sun-Glaze Shards guiding the player's natural jump arcs
    const shards = [
      // Zone 1: Rewards first steps forward
      { id: 's1', x: 382, y: 516, bob: 0.0 },
      { id: 's2', x: 590, y: 516, bob: 0.9 },

      // Zone 2: Arc over the first low step & across the drying table
      { id: 's3', x: 822, y: 458, bob: 1.7 },
      { id: 's4', x: 960, y: 408, bob: 2.3 },
      { id: 's5', x: 1106, y: 416, bob: 3.1 },

      // Zone 3: Guiding vertical climb on the cedar drying racks
      { id: 's6', x: 1604, y: 406, bob: 0.4 },
      { id: 's7', x: 1832, y: 422, bob: 1.2 },
      { id: 's8', x: 2030, y: 342, bob: 2.0 },
      // Optional secret relic shard on high upper masonry shelf!
      { id: 's9', x: 1598, y: 214, bob: 2.8, isRelic: true },

      // Zone 4: Arcing across the cistern stepping stones & swaying plank
      { id: 's10', x: 2787, y: 420, bob: 3.5 },
      { id: 's11', x: 3014, y: 386, bob: 4.2 },
      { id: 's12', x: 3249, y: 422, bob: 5.0 },
    ];

    // Interactive decorative dry ceramic pots the player can playfully nudge/tumble
    const pots = [
      { id: 'p1', x: 468, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p2', x: 498, y: 560, kind: 'bowl', w: 22, h: 24, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p3', x: 1148, y: 466, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 466 },
      { id: 'p4', x: 1412, y: 512, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 512 },
      { id: 'p5', x: 1852, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p6', x: 2266, y: 452, kind: 'bowl', w: 22, h: 24, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 452 },
      { id: 'p7', x: 2566, y: 500, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 500 },
      { id: 'p8', x: 3464, y: 520, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 520 },
    ];

    // Checkpoints (warm clay lanterns that ignite on approach)
    const checkpoints = [
      { id: 'cp-start', x: 196, y: 560, lit: true, glow: 1 },
      { id: 'cp-mid', x: 2480, y: 500, lit: false, glow: 0 },
    ];

    // Inspectable clay tablets / workshop artifacts
    const tablets = [
      {
        id: 'tablet-entry',
        x: 298,
        y: 560,
        tag: 'Clay Tablet · I',
        title: 'The Sun-Catchers\' Workshop',
        body: 'Once, this courtyard workshop fired every glazed tile in the valley using focused noon sunlight. When the great bronze mirrors went dark, the kiln cooled and the apprentices left their vessels drying upon the racks. Follow the scattered sun-glaze shards toward the inner chamber.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'tablet-heliostat',
        x: 1554,
        y: 266,
        tag: 'Forgotten Artifact',
        title: 'Cracked Heliostat Disk',
        body: 'Tucked above the drying scaffolds rests a tarnished bronze mirror frame rimmed with cobalt glaze. Even dusted with clay, its curve catches a stubborn golden glint from the roof gap — proof that the workshop\'s light was once aimed straight into the Ancient Kiln.',
        prompt: 'Examine Mirror',
        isMirror: true,
      },
      {
        id: 'tablet-kiln',
        x: 3508,
        y: 520,
        tag: 'Clay Tablet · II',
        title: 'Threshold of the Ancient Kiln',
        body: 'The workshop shelves end here at the Kiln Antechamber. Above the arch wait empty mounting brackets for the heliostat array. Step through the sunlit archway to conclude Phase 1 and awaken the hall.',
        prompt: 'Read Inscription',
      },
    ];

    // Diegetic carved wall glyphs teaching movement seamlessly inside the world
    const glyphs = [
      { id: 'g-move', x: 246, y: 404, kind: 'move', label: 'MOVE', keys: ['A / D', '← / →'] },
      { id: 'g-jump', x: 786, y: 378, kind: 'jump', label: 'JUMP', keys: ['SPACE'] },
      { id: 'g-rack', x: 1852, y: 356, kind: 'rack', label: 'HOP THROUGH RACKS', keys: ['↑'] },
      { id: 'g-secret', x: 1712, y: 242, kind: 'arrow-left', label: '', keys: [] },
      { id: 'g-sway', x: 3014, y: 306, kind: 'balance', label: 'STEADY LEAP', keys: [] },
    ];

    // Angled volumetric sunbeams piercing broken roof tiles
    const sunbeams = [
      { x: 210, width: 170, skew: 145, alpha: 0.22 },
      { x: 640, width: 145, skew: 155, alpha: 0.17 },
      { x: 1090, width: 195, skew: 150, alpha: 0.2 },
      { x: 1620, width: 165, skew: 165, alpha: 0.22 },
      { x: 2040, width: 210, skew: 145, alpha: 0.19 },
      { x: 2510, width: 140, skew: 155, alpha: 0.18 },
      { x: 3020, width: 185, skew: 150, alpha: 0.19 },
      { x: 3680, width: 250, skew: 118, alpha: 0.26, warm: true },
    ];

    // Background & midground workshop storytelling props
    const props = [
      // Zone 1: Abandoned potter's wheel & tall storage shelves
      { kind: 'arch-door', x: 60, y: 560, w: 120, h: 250 },
      { kind: 'shelf', x: 336, y: 560, w: 132, h: 158 },
      { kind: 'wheel', x: 540, y: 560 },
      { kind: 'banner', x: 688, y: 126, len: 172, color: '#a84b31' },
      { kind: 'amphora-cluster', x: 648, y: 560 },

      // Zone 2: Timber drying frames & hanging ceramic baskets
      { kind: 'rope-basket', x: 1030, y: 122, len: 174 },
      { kind: 'shelf', x: 1336, y: 512, w: 122, h: 146 },
      { kind: 'banner', x: 1480, y: 120, len: 196, color: '#477688' },
      { kind: 'wheel', x: 1654, y: 512 },

      // Zone 3: Tall shelving, hanging pulleys, fallen bronze mirror
      { kind: 'shelf', x: 1954, y: 560, w: 150, h: 162 },
      { kind: 'rope-basket', x: 2180, y: 124, len: 158 },
      { kind: 'mirror-relic', x: 1554, y: 266 },
      { kind: 'banner', x: 2328, y: 120, len: 184, color: '#a84b31' },
      { kind: 'mosaic-panel', x: 2434, y: 318, w: 142, h: 112 },

      // Zone 4: Arched cistern columns & weathered rope lines
      { kind: 'cistern-pipe', x: 2660, y: 560 },
      { kind: 'rope-basket', x: 2860, y: 122, len: 168 },
      { kind: 'banner', x: 3254, y: 122, len: 190, color: '#477688' },

      // Zone 5: Kiln antechamber focal props
      { kind: 'mosaic-panel', x: 3424, y: 332, w: 118, h: 104 },
      { kind: 'kiln-gate', x: 3746, y: 486 },
      { kind: 'amphora-cluster', x: 3630, y: 486 },
      { kind: 'amphora-cluster', x: 3912, y: 486 },
    ];

    // Background colonnade pillars (world coordinates, drawn behind playable props)
    const pillars = [310, 740, 1180, 1610, 2060, 2490, 2940, 3380, 3960];

    return {
      name: 'Level 1 · Phase 1',
      subtitle: 'Enter the Ancient Workshop',
      worldWidth: 4076,
      worldHeight: 820,
      spawn: { x: 154, y: 512 },
      goal: { x: 3716, y: 340, w: 136, h: 148 },
      killY: 810,
      platforms,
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
