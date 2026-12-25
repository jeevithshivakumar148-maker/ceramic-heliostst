(function () {
  window.CH = window.CH || {};

  // Phase 2 – Discover the Sun Mirror
  // World coordinate system matches Phase 1 (floor y = 560).
  // Math check for mirror reflection (incoming beam straight down d = (0, 1)):
  //   If mirror normal is n = (sin(a), -cos(a)), then reflected ray is:
  //     r = d - 2*(d·n)*n = (sin(2a), -cos(2a))
  //   So mirror tilt angle `a` (radians from flat horizontal):
  //     a =  0.00 rad (  0°): beam reflects straight UP (0, -1)
  //     a = +0.55 rad (+31°): beam points upper-right (dx=0.89, dy=-0.45)
  //     a = +0.785 rad(+45°): beam points pure RIGHT (1, 0)
  //     a = +0.92 rad (+53°): beam points slightly down-right (0.96, 0.27)
  //     a = -0.52 rad (-30°): beam points upper-left (-0.87, -0.50)
  //
  // We position the three Sun Receptors exactly along these crisp intuitive angles!
  //   Mirror center: (960, 444)
  //   1. Practice Sun-Dial (right, lower):  angle ≈ +0.86 rad (+49.3°)
  //      r = (0.988, +0.151) -> hits (1490, 525) right near the floor pedestal!
  //      Lighting it awakens the Sun-Bridge shelf & reveals a ceramic glaze mural.
  //   2. Upper Kiln Seal (right, high):     angle ≈ +0.62 rad (+35.5°)
  //      r = (0.946, -0.325) -> hits (1570, 234) on the upper sanctuary arch wall!
  //      Lighting it unseals the Kiln Sanctuary Door at x = 1694!
  //   3. Secret West Prism (left, high):    angle ≈ -0.60 rad (-34.4°)
  //      r = (-0.932, -0.362) -> hits (386, 222) on the ruined west wall alcove!
  //      Rotating leftward rewards curious players with a glowing Sun-Glaze Relic!
  window.CH.createLevel1Phase2 = function () {
    const platforms = [
      // Left boundary wall
      { id: 'p2-wall-left', x: -120, y: -120, w: 156, h: 920, type: 'wall', surface: 'stone' },

      // Left gallery floor leading from Phase 1 doorway
      { id: 'p2-floor-west', x: 36, y: 560, w: 724, h: 260, type: 'stone', surface: 'stone' },
      // Entry threshold step from Phase 1 antechamber
      { id: 'p2-entry-step', x: 36, y: 520, w: 96, h: 40, type: 'glazed', surface: 'stone' },

      // Optional west upper balcony leading to the secret sunlight-revealed relic alcove
      { id: 'p2-west-rack', x: 240, y: 462, w: 128, h: 20, type: 'rack', surface: 'wood', oneWay: true, legsTo: 560 },
      { id: 'p2-west-shelf', x: 396, y: 372, w: 136, h: 20, type: 'rack', surface: 'wood', oneWay: true },
      { id: 'p2-west-alcove', x: 230, y: 294, w: 146, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Raised central Sun-Mirror Dais (grand focal stage!)
      { id: 'p2-dais-step-l', x: 760, y: 526, w: 68, h: 34, type: 'stone', surface: 'stone' },
      { id: 'p2-dais-main', x: 828, y: 500, w: 264, h: 320, type: 'glazed', surface: 'stone' },
      { id: 'p2-dais-step-r', x: 1092, y: 526, w: 68, h: 34, type: 'stone', surface: 'stone' },

      // East gallery floor across to the Kiln Sanctuary Gate
      { id: 'p2-floor-east', x: 1160, y: 560, w: 920, h: 260, type: 'stone', surface: 'stone' },

      // Sun-activated ceramic/timber terrace (slides upward/extends smoothly once Seal 1 lights up!)
      { id: 'p2-sun-bridge', x: 1272, y: 472, w: 168, h: 22, type: 'sunbridge', surface: 'wood', oneWay: true, hiddenByDoor: false, triggerId: 'seal-low', active: false },
      { id: 'p2-high-ledge', x: 1464, y: 392, w: 132, h: 22, type: 'masonry', surface: 'stone', oneWay: true },

      // Raised sanctuary threshold & inner Kiln passage wall
      { id: 'p2-sanctuary-dais', x: 1680, y: 520, w: 400, h: 40, type: 'glazed', surface: 'stone' },
      // Overhead masonry lintel above the sealed sanctuary door (stops walking over the door!)
      { id: 'p2-gate-lintel', x: 1692, y: -120, w: 54, h: 468, type: 'wall', surface: 'stone' },
      // Solid right boundary wall behind the Phase 2 exit archway
      { id: 'p2-wall-right', x: 2040, y: -120, w: 160, h: 940, type: 'wall', surface: 'stone' },
    ];

    // Movable heavy stone door that slides UP into the lintel once the main Upper Sun Seal ignites
    const doors = [
      {
        id: 'kiln-shutter',
        x: 1698,
        y: 348,
        w: 42,
        h: 172,
        closedY: 348,
        openY: 184,
        openAmount: 0,
        open: false,
        triggerId: 'seal-high',
      },
    ];

    // Interactive Bronze Heliostat Mirror(s)
    // Incoming sunlight drops almost straight down from the circular roof oculus at (960, 118)
    const mirrors = [
      {
        id: 'mirror-1',
        x: 960,
        y: 432,
        pedestalBaseY: 500,
        radius: 44,
        // Angle in radians: 0 = horizontal (reflects straight up), + turns beam right, - turns beam left
        angle: 0.14,
        minAngle: -0.92,
        maxAngle: 1.05,
        sourceX: 960,
        sourceY: 112,
        incomingDir: { x: 0.0, y: 1.0 },
        lastTickStep: 0,
        beamIntensity: 1,
        glow: 0,
        rotatedAmount: 0,
      },
    ];

    // Ceramic Sun Receptors that heat up and activate when struck by the reflected sunbeam!
    const receptors = [
      {
        id: 'seal-low',
        x: 1486,
        y: 525,
        radius: 30,
        kind: 'dial',
        label: 'Practice Sun-Dial',
        required: true,
        charge: 0,
        chargeTime: 0.65,
        active: false,
        litThisFrame: false,
        hintAngleDeg: 49,
      },
      {
        id: 'seal-high',
        x: 1568,
        y: 234,
        radius: 34,
        kind: 'arch',
        label: 'Sanctuary Sun Seal',
        required: true,
        charge: 0,
        chargeTime: 0.85,
        active: false,
        litThisFrame: false,
        opensDoorId: 'kiln-shutter',
        hintAngleDeg: 35,
      },
      {
        id: 'seal-secret',
        x: 386,
        y: 222,
        radius: 26,
        kind: 'secret',
        label: 'West Moon-Glaze Prism',
        required: false,
        charge: 0,
        chargeTime: 0.55,
        active: false,
        litThisFrame: false,
        revealsShardId: 'p2-s8',
        hintAngleDeg: -34,
      },
    ];

    // Sun-Glaze Shards encouraging exploration & rewarding mirror discoveries
    const shards = [
      { id: 'p2-s1', x: 248, y: 514, bob: 0.0 },
      { id: 'p2-s2', x: 560, y: 514, bob: 0.8 },
      { id: 'p2-s3', x: 878, y: 454, bob: 1.6 },
      { id: 'p2-s4', x: 1044, y: 454, bob: 2.3 },
      { id: 'p2-s5', x: 1236, y: 506, bob: 3.1 },
      // Elevated reward along the sun-bridge awakened by the Practice Sun-Dial
      { id: 'p2-s6', x: 1356, y: 420, bob: 3.9 },
      { id: 'p2-s7', x: 1530, y: 340, bob: 4.5 },
      // Secret golden relic shard revealed when reflecting light LEFT onto the West Prism!
      { id: 'p2-s8', x: 300, y: 246, bob: 5.1, isRelic: true, hidden: true, hiddenUntilSeal: 'seal-secret' },
    ];

    // Interactive dry ceramic pots
    const pots = [
      { id: 'p2-p1', x: 432, y: 560, kind: 'amphora', w: 26, h: 42, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p2-p2', x: 654, y: 560, kind: 'vase', w: 20, h: 34, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p2-p3', x: 1196, y: 560, kind: 'bowl', w: 22, h: 24, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
      { id: 'p2-p4', x: 1620, y: 560, kind: 'urn', w: 28, h: 38, vx: 0, vy: 0, rot: 0, vrot: 0, knocked: false, broken: false, homeY: 560 },
    ];

    // Starting lantern checkpoint
    const checkpoints = [
      { id: 'p2-cp-start', x: 166, y: 560, lit: true, glow: 1 },
    ];

    // Lore clay tablets explaining the heliostat mechanism
    const tablets = [
      {
        id: 'p2-tablet-intro',
        x: 690,
        y: 560,
        tag: 'Clay Tablet · III',
        title: 'The Bronze Heliostat',
        body: 'Before you stands the workshop\'s first intact sun mirror, aligned beneath a narrow roof oculus. Its geared bronze cradle turns smoothly under an apprentice\'s hands. Hold E near the pedestal (or drag the mirror directly) and watch how tilting the disk bends the noon beam across the gallery.',
        prompt: 'Inspect Tablet',
      },
      {
        id: 'p2-tablet-west',
        x: 262,
        y: 294,
        tag: 'Apprentice Margin Note',
        title: 'A Stray Ray Westward',
        body: '"Even a mirror meant for the kiln holds secrets if turned the other way. One afternoon I tilted the disk west and watched the pale prism on the far wall sing with cobalt fire."',
        prompt: 'Read Note',
      },
    ];

    // Diegetic wall glyphs teaching rotation & sunlight targeting
    const glyphs = [
      { id: 'p2-g-mirror', x: 960, y: 318, kind: 'mirror', label: 'TURN THE SUN MIRROR', keys: ['E', '← / →'] },
      { id: 'p2-g-dial', x: 1486, y: 454, kind: 'target', label: 'AIM LIGHT HERE', keys: [] },
      { id: 'p2-g-west', x: 526, y: 274, kind: 'arrow-left', label: '?', keys: [] },
    ];

    // Soft ambient roof beams framing the gallery (distinct from the focused mirror beam!)
    const sunbeams = [
      { x: 180, width: 140, skew: 120, alpha: 0.14 },
      { x: 1260, width: 130, skew: 110, alpha: 0.11 },
      { x: 1810, width: 200, skew: 100, alpha: 0.2, warm: true },
    ];

    // Storytelling props
    const props = [
      { kind: 'arch-door', x: 56, y: 560, w: 116, h: 242 },
      { kind: 'mosaic-panel', x: 486, y: 368, w: 128, h: 102 },
      { kind: 'banner', x: 786, y: 124, len: 162, color: '#477688' },
      { kind: 'banner', x: 1134, y: 124, len: 162, color: '#a84b31' },
      { kind: 'shelf', x: 1192, y: 560, w: 108, h: 136 },
      { kind: 'kiln-gate', x: 1872, y: 520 },
      { kind: 'amphora-cluster', x: 1776, y: 520 },
      { kind: 'amphora-cluster', x: 1966, y: 520 },
    ];

    // Colonnade pillars framing the mirror gallery cleanly (leaving central sightlines unobstructed!)
    const pillars = [310, 620, 1290, 1650, 2000];

    return {
      phaseIndex: 2,
      name: 'Level 1 · Phase 2',
      subtitle: 'Discover the Sun Mirror',
      worldWidth: 2080,
      worldHeight: 820,
      spawn: { x: 124, y: 512 },
      goal: { x: 1812, y: 360, w: 128, h: 162 },
      killY: 810,
      oculusX: 960,
      platforms,
      doors,
      mirrors,
      receptors,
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
