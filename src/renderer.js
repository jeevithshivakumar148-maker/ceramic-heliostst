(function () {
  window.CH = window.CH || {};

  class WorkshopRenderer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.viewW = 1280;
      this.viewH = 720;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.noisePattern = null;
      this.stonePattern = null;
      this._buildPatterns();
    }

    _buildPatterns() {
      // Subtle ceramic/plaster grain tile for warm tactile surfaces
      const gCanvas = document.createElement('canvas');
      gCanvas.width = 96;
      gCanvas.height = 96;
      const g = gCanvas.getContext('2d');
      for (let i = 0; i < 420; i++) {
        const x = Math.random() * 96;
        const y = Math.random() * 96;
        const a = Math.random() * 0.08;
        g.fillStyle = i % 2 === 0 ? `rgba(255,232,190,${a})` : `rgba(20,10,6,${a * 1.4})`;
        g.fillRect(x, y, 2, 2);
      }
      this.noisePattern = this.ctx.createPattern(gCanvas, 'repeat');

      // Warm weathered sandstone ashlar texture
      const sCanvas = document.createElement('canvas');
      sCanvas.width = 128;
      sCanvas.height = 64;
      const s = sCanvas.getContext('2d');
      s.fillStyle = '#5c3c2e';
      s.fillRect(0, 0, 128, 64);
      s.strokeStyle = 'rgba(26, 16, 12, 0.36)';
      s.lineWidth = 2;
      s.strokeRect(1, 1, 62, 30);
      s.strokeRect(65, 1, 62, 30);
      s.strokeRect(-31, 33, 62, 30);
      s.strokeRect(33, 33, 62, 30);
      s.strokeRect(97, 33, 62, 30);
      // Slight sunlit upper bevels
      s.fillStyle = 'rgba(247, 217, 150, 0.06)';
      s.fillRect(2, 2, 60, 4);
      s.fillRect(66, 2, 60, 4);
      s.fillRect(34, 34, 60, 4);
      this.stonePattern = this.ctx.createPattern(sCanvas, 'repeat');
    }

    resize(w, h) {
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.viewW = w;
      this.viewH = h;
      this.canvas.width = Math.max(1, Math.floor(w * this.dpr));
      this.canvas.height = Math.max(1, Math.floor(h * this.dpr));
    }

    render(state) {
      const ctx = this.ctx;
      const { level, camera, player, particles, motes, time, mode, nearbyTablet } = state;

      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      // Compute balanced responsive world scale so vertical workshop reads majestically on every screen
      const scale = Math.max(0.76, Math.min(1.22, this.viewH / 680));
      const worldViewW = this.viewW / scale;
      const worldViewH = this.viewH / scale;

      // 1. Exterior sky + distant canyon ruins seen through tall workshop arches
      this._drawBackdrop(ctx, camera, time, worldViewW, worldViewH, level, state.sunProgress);

      // Transform into world camera coordinates
      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(-camera.x + camera.shakeX, -camera.y + camera.shakeY);

      // 2. Interior workshop back wall, arches, ceiling beams & pillars
      this._drawWorkshopArchitecture(ctx, level, camera, worldViewW, time);

      // 3. Back volumetric sunbeams (soft haze behind props)
      this._drawSunbeams(ctx, level, time, 0.55);

      // 4. Diegetic carved wall glyphs (tutorial prompts integrated onto sandstone)
      this._drawGlyphs(ctx, level, state, time);

      // 5. Storytelling workshop props behind playable objects
      this._drawProps(ctx, level, time, mode === 'complete' || state.kilnAwakened);

      // 6. Checkpoints (clay lanterns)
      this._drawCheckpoints(ctx, level, time);

      // 6a. Phase 3 Energy Conduit Pipe Network (connects Collector -> Kiln Hearth)
      if (level.conduits) {
        this._drawConduits(ctx, level, time);
      }

      // 6b. Phase 2/3 Ceramic Sun Receptors, Collector & Sliding Doors
      if (level.receptors) {
        this._drawReceptors(ctx, level.receptors, time);
      }
      if (level.doors) {
        this._drawDoors(ctx, level.doors);
      }

      // 7. Inspectable clay tablets & mirror relic highlights
      this._drawTablets(ctx, level, nearbyTablet, time);

      // 8. Playable platforms, drying racks, swaying timber beams, & glazed kiln dais
      this._drawPlatforms(ctx, level, time);

      // 8a. Glowing Thermal Cracks (Level 5 hazard floor sections)
      if (level.thermalCracks) {
        this._drawThermalCracks(ctx, level.thermalCracks, time);
      }

      // 8b. Phase 2/3 Bronze Heliostat Mirrors (pedestal + rotating reflective disk)
      if (level.mirrors) {
        this._drawMirrors(ctx, level.mirrors, state, time);
      }

      // 8c. Phase 5 Polarity Bridge Sockets & Crystallized Bridges
      if (level.bridgeSockets) {
        this._drawBridgeSockets(ctx, level.bridgeSockets, level.polarityBlocks, time);
      }
      if (level.polarityBridges) {
        this._drawPolarityBridges(ctx, level.polarityBridges, time);
      }

      // 9. Interactive clay pots
      this._drawPots(ctx, level);

      // 9b. Phase 4 Polarity Connection Arcs & Repulsion Sparks (drawn behind/between blocks)
      if (state.polarityLinks && state.polarityLinks.length > 0) {
        this._drawPolarityLinks(ctx, state.polarityLinks, time);
      }

      // 9c. Phase 4 Red (+) & Blue (-) Glazed Polarity Blocks
      if (level.polarityBlocks) {
        this._drawPolarityBlocks(ctx, level.polarityBlocks, state, time);
      }

      // 10. Collectible Sun-Glaze Shards
      this._drawShards(ctx, level, time);

      // 11. Player character (apprentice with dynamic physics scarf)
      this._drawPlayer(ctx, player, time);

      // 11b. Live focused sunlight beams (incoming oculus ray + reflected raycast beam)
      if (state.beams && state.beams.length > 0) {
        this._drawLiveBeams(ctx, state.beams, time);
      }

      // 12. Particles (dust puffs, clay shards, golden glaze sparkles)
      this._drawParticles(ctx, particles);

      // 13. Front sunbeams & floating workshop dust motes
      this._drawSunbeams(ctx, level, time, 0.45);
      this._drawMotes(ctx, motes, time);

      // 14. Foreground rafters & vignette edge masonry
      this._drawForegroundRafters(ctx, level, camera, worldViewW);

      ctx.restore(); // exit world transform

      // 15. Subtle warm kiln glow & cinematic vignette framing
      this._drawAtmosphereOverlay(ctx, player, level, time, state.kilnAwakened);

      ctx.restore();
    }

    _drawBackdrop(ctx, camera, time, worldViewW, worldViewH, level, sunProgress) {
      const w = this.viewW;
      const h = this.viewH;
      const sunTheme = (level && level.sunTheme) || 'default';
      const u = typeof sunProgress === 'number' ? Math.max(0, Math.min(1, sunProgress)) : 0.5;

      // Sky gradient shifts beautifully for Moving Sun Chambers (Morning / Noon / Evening / Dynamic)!
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      if (sunTheme === 'moving') {
        // Interpolate live sky tones smoothly as the sun glides east (0) -> noon (0.5) -> west (1)!
        const topR = Math.round(73 + (1 - Math.abs(u - 0.5) * 2) * 18);
        const topG = Math.round(84 + (1 - Math.abs(u - 0.5) * 2) * 32);
        const topB = Math.round(134 - u * 26);
        const midR = Math.round(188 + (1 - Math.abs(u - 0.5) * 2) * 24);
        const midG = Math.round(124 + (1 - Math.abs(u - 0.5) * 2) * 46 - u * 18);
        const midB = Math.round(118 - Math.abs(u - 0.5) * 24);
        sky.addColorStop(0, `rgb(${topR},${topG},${topB})`);
        sky.addColorStop(0.32, `rgb(${midR},${midG},${midB})`);
        sky.addColorStop(0.62, '#e8a866');
        sky.addColorStop(0.86, '#5c3329');
        sky.addColorStop(1, '#201312');
      } else if (sunTheme === 'morning') {
        sky.addColorStop(0, '#495a84');
        sky.addColorStop(0.28, '#ba7c79');
        sky.addColorStop(0.56, '#f4ba7c');
        sky.addColorStop(0.84, '#6d3f31');
        sky.addColorStop(1, '#261513');
      } else if (sunTheme === 'evening') {
        sky.addColorStop(0, '#2a2244');
        sky.addColorStop(0.32, '#8b3e4c');
        sky.addColorStop(0.62, '#df7941');
        sky.addColorStop(0.86, '#4d2620');
        sky.addColorStop(1, '#1a0e0e');
      } else {
        sky.addColorStop(0, '#4f6d82');
        sky.addColorStop(0.28, '#9b8e78');
        sky.addColorStop(0.58, '#d4a66a');
        sky.addColorStop(0.84, '#593b2d');
        sky.addColorStop(1, '#241714');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Soft sun disc follows sun arc when sunTheme === 'moving'!
      const baseSunX = sunTheme === 'moving'
        ? (0.82 - u * 0.64)
        : (sunTheme === 'morning' ? 0.84 : (sunTheme === 'evening' ? 0.16 : 0.62));
      const baseSunY = sunTheme === 'moving'
        ? (0.36 - Math.sin(u * Math.PI) * 0.16)
        : (sunTheme === 'morning' ? 0.34 : (sunTheme === 'evening' ? 0.38 : 0.24));
      const sunX = w * baseSunX - camera.x * 0.03;
      const sunY = h * baseSunY;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 14, sunX, sunY, 260);
      sunGrad.addColorStop(0, 'rgba(255, 244, 206, 0.92)');
      sunGrad.addColorStop(0.28, sunTheme === 'morning' ? 'rgba(255, 198, 128, 0.44)' : 'rgba(247, 211, 134, 0.35)');
      sunGrad.addColorStop(1, 'rgba(247, 211, 134, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, w, h);

      // Distant parallax terracotta mesa silhouettes
      ctx.fillStyle = 'rgba(130, 88, 66, 0.52)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      const px1 = -camera.x * 0.08;
      for (let x = -120; x <= w + 240; x += 120) {
        const idx = Math.floor((x - px1) / 120);
        const ridge = Math.sin(idx * 1.3) * 34 + Math.cos(idx * 0.55) * 26;
        ctx.lineTo(x + (px1 % 120), h * 0.52 + ridge);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Closer canyon ruins & aqueduct arches silhouette
      ctx.fillStyle = 'rgba(72, 47, 38, 0.65)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      const px2 = -camera.x * 0.16;
      for (let x = -140; x <= w + 280; x += 140) {
        const idx = Math.floor((x - px2) / 140);
        const step = Math.sin(idx * 0.9 + 1.2) * 24 + (idx % 3 === 0 ? -36 : 0);
        ctx.lineTo(x + (px2 % 140), h * 0.62 + step);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Warm ambient workshop dust wash
      ctx.fillStyle = `rgba(242, 198, 128, ${0.045 + Math.sin(time * 0.4) * 0.01})`;
      ctx.fillRect(0, 0, w, h);
    }

    _drawWorkshopArchitecture(ctx, level, camera, worldViewW, time) {
      const startX = Math.max(-160, camera.x - 220);
      const endX = Math.min(level.worldWidth + 220, camera.x + worldViewW + 220);

      // Upper ceiling & broken roof band (lets sunlight pour through gaps)
      ctx.fillStyle = '#241714';
      ctx.fillRect(-180, -180, level.worldWidth + 420, 310);

      // Slats/openings in ceiling aligned with sunbeams
      for (const beam of level.sunbeams) {
        ctx.fillStyle = 'rgba(248, 220, 152, 0.34)';
        ctx.beginPath();
        ctx.moveTo(beam.x - 24, 96);
        ctx.lineTo(beam.x + beam.width * 0.56, 96);
        ctx.lineTo(beam.x + beam.width * 0.62, 134);
        ctx.lineTo(beam.x - 10, 134);
        ctx.closePath();
        ctx.fill();
      }

      // Circular roof oculus skylight(s) directly over primary sunlit heliostats
      const oculi = Array.isArray(level.oculusXs)
        ? level.oculusXs
        : (typeof level.oculusX === 'number' ? [level.oculusX] : []);
      for (const ox of oculi) {
        ctx.fillStyle = '#fff0c2';
        ctx.fillRect(ox - 34, 94, 68, 42);
        ctx.strokeStyle = '#9f7845';
        ctx.lineWidth = 4;
        ctx.strokeRect(ox - 36, 114, 72, 20);
      }

      // Directional bronze sun-aperture windows (single or multiple synchronized celestial arcs!)
      if (level.movingSun) {
        const ms = level.movingSun;
        const arcs = Array.isArray(ms.paths) ? ms.paths : [ms];
        ctx.save();
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 8]);
        for (const arc of arcs) {
          ctx.strokeStyle = arc.arcColor || 'rgba(247, 217, 150, 0.35)';
          ctx.beginPath();
          const anticlockwise = arc.endAngle < arc.startAngle;
          ctx.ellipse(arc.centerX, arc.centerY, arc.radiusX, arc.radiusY, 0, arc.startAngle, arc.endAngle, anticlockwise);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.restore();
      }
      if (Array.isArray(level.sunWindows)) {
        for (const win of level.sunWindows) {
          ctx.save();
          const wg = ctx.createRadialGradient(win.x, win.y, 8, win.x, win.y, 88);
          wg.addColorStop(0, 'rgba(255, 246, 206, 0.96)');
          wg.addColorStop(0.45, 'rgba(255, 198, 118, 0.45)');
          wg.addColorStop(1, 'rgba(255, 168, 86, 0)');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.arc(win.x, win.y, 88, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#fff4cf';
          ctx.beginPath();
          ctx.ellipse(win.x, win.y, win.rx || 26, win.ry || 44, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#b4874b';
          ctx.lineWidth = 7;
          ctx.stroke();
          // Decorative brass lattice crosshair
          ctx.strokeStyle = '#755233';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(win.x - (win.rx || 26), win.y);
          ctx.lineTo(win.x + (win.rx || 26), win.y);
          ctx.moveTo(win.x, win.y - (win.ry || 44));
          ctx.lineTo(win.x, win.y + (win.ry || 44));
          ctx.stroke();
          ctx.restore();
        }
      }

      // Main recessed workshop wall with tall open sunlit arched windows
      ctx.save();
      ctx.beginPath();
      ctx.rect(startX, 120, endX - startX, 660);

      // Cut out arched window bays between pillars so desert sky shines through
      for (let i = 0; i < level.pillars.length - 1; i++) {
        const px = level.pillars[i] + 56;
        const pw = level.pillars[i + 1] - level.pillars[i] - 112;
        if (pw < 120) continue;
        // Closed wall in the deep Kiln Antechamber for dramatic contrast
        if (level.pillars[i] >= 3380) continue;
        const archW = Math.min(230, pw - 24);
        const ax = px + (pw - archW) / 2;
        const topY = 198;
        const botY = 472;
        const r = archW / 2;
        ctx.moveTo(ax, botY);
        ctx.lineTo(ax, topY + r);
        ctx.arc(ax + r, topY + r, r, Math.PI, 0, false);
        ctx.lineTo(ax + archW, botY);
        ctx.closePath();
      }

      const wallGrad = ctx.createLinearGradient(0, 120, 0, 740);
      wallGrad.addColorStop(0, '#3a2620');
      wallGrad.addColorStop(0.45, '#59392b');
      wallGrad.addColorStop(0.85, '#3b241c');
      wallGrad.addColorStop(1, '#1d120f');
      ctx.fillStyle = wallGrad;
      ctx.fill('evenodd');

      if (this.noisePattern) {
        ctx.fillStyle = this.noisePattern;
        ctx.fill('evenodd');
      }
      ctx.restore();

      // Glazed cobalt-and-ochre decorative frieze band running along the workshop wall
      const friezeY = 152;
      ctx.fillStyle = '#2d1c17';
      ctx.fillRect(startX, friezeY - 6, endX - startX, 26);
      ctx.fillStyle = '#3f7285';
      ctx.fillRect(startX, friezeY, endX - startX, 14);
      // Repeating diamond ceramic tile motif
      const firstTile = Math.floor(startX / 36) * 36;
      for (let tx = firstTile; tx < endX; tx += 36) {
        ctx.fillStyle = (tx / 36) % 2 === 0 ? '#e3b568' : '#c8653d';
        ctx.beginPath();
        ctx.moveTo(tx + 18, friezeY + 2);
        ctx.lineTo(tx + 24, friezeY + 7);
        ctx.lineTo(tx + 18, friezeY + 12);
        ctx.lineTo(tx + 12, friezeY + 7);
        ctx.closePath();
        ctx.fill();
      }

      // Sandstone arched window frames & colonnade pillars
      for (const px of level.pillars) {
        if (px + 100 < startX || px - 100 > endX) continue;
        const pGrad = ctx.createLinearGradient(px - 26, 0, px + 26, 0);
        pGrad.addColorStop(0, '#2a1a15');
        pGrad.addColorStop(0.32, '#7d543c');
        pGrad.addColorStop(0.62, '#a3714e');
        pGrad.addColorStop(1, '#311e18');
        ctx.fillStyle = pGrad;
        ctx.fillRect(px - 24, 128, 48, 560);

        // Capital & base blocks
        ctx.fillStyle = '#996a4a';
        ctx.fillRect(px - 32, 128, 64, 16);
        ctx.fillStyle = '#d9ae6d';
        ctx.fillRect(px - 30, 144, 60, 5);
        ctx.fillStyle = '#3f7285';
        ctx.fillRect(px - 26, 152, 52, 6);

        // Subtle warm highlight rim facing the sun
        ctx.fillStyle = 'rgba(247, 217, 150, 0.16)';
        ctx.fillRect(px + 16, 148, 6, 520);
      }

      // Overhead aged cedar ceiling beams
      ctx.fillStyle = '#2d1c15';
      ctx.fillRect(startX, 118, endX - startX, 18);
      ctx.fillStyle = '#472d21';
      ctx.fillRect(startX, 118, endX - startX, 5);

      // Gentle warm rim glow from the dormant Ancient Kiln chamber ahead
      const kilnProp = level.props.find((p) => p.kind === 'kiln-gate');
      const kilnGlowX = kilnProp ? kilnProp.x : level.worldWidth - 320;
      const pulse = 0.92 + Math.sin(time * 1.4) * 0.08;
      const kg = ctx.createRadialGradient(kilnGlowX, 420, 20, kilnGlowX, 420, 380);
      kg.addColorStop(0, `rgba(255, 168, 82, ${0.22 * pulse})`);
      kg.addColorStop(0.5, `rgba(210, 96, 46, ${0.1 * pulse})`);
      kg.addColorStop(1, 'rgba(210, 96, 46, 0)');
      ctx.fillStyle = kg;
      ctx.fillRect(kilnGlowX - 400, 120, 800, 620);
    }

    _drawSunbeams(ctx, level, time, weight) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (const b of level.sunbeams) {
        const shimmer = 0.88 + Math.sin(time * 0.6 + b.x * 0.01) * 0.12;
        const a = b.alpha * weight * shimmer;
        const grad = ctx.createLinearGradient(b.x, 120, b.x + b.skew, 660);
        if (b.warm) {
          grad.addColorStop(0, `rgba(255, 224, 142, ${a * 1.25})`);
          grad.addColorStop(0.65, `rgba(244, 166, 86, ${a * 0.55})`);
          grad.addColorStop(1, 'rgba(244, 166, 86, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 232, 168, ${a})`);
          grad.addColorStop(0.6, `rgba(242, 198, 122, ${a * 0.42})`);
          grad.addColorStop(1, 'rgba(242, 198, 122, 0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(b.x - 16, 118);
        ctx.lineTo(b.x + b.width * 0.62, 118);
        ctx.lineTo(b.x + b.width + b.skew, 690);
        ctx.lineTo(b.x + b.skew - 36, 690);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    _drawGlyphs(ctx, level, state, time) {
      ctx.save();
      for (const g of level.glyphs) {
        // Gently soften movement/jump tutorial glyphs once the player has clearly mastered them
        let alpha = 0.82;
        if (g.id === 'g-move' && state.movedDistance > 260) {
          alpha = Math.max(0.26, 0.82 - (state.movedDistance - 260) / 500);
        } else if (g.id === 'g-jump' && state.jumps >= 2) {
          alpha = Math.max(0.28, 0.82 - (state.jumps - 2) * 0.14);
        } else if (g.id === 'p2-g-mirror' && state.mirrorTurns > 1.2) {
          alpha = Math.max(0.25, 0.82 - (state.mirrorTurns - 1.2) * 0.25);
        } else if (g.id === 'p2-g-dial') {
          const dial = level.receptors && level.receptors.find((r) => r.id === 'seal-low');
          if (dial && dial.active) alpha = 0.12;
        } else if (g.id === 'p2-g-west') {
          const west = level.receptors && level.receptors.find((r) => r.id === 'seal-secret');
          if (west && west.active) alpha = 0.1;
        } else if (g.id === 'p3-g-m1') {
          const m2 = level.mirrors && level.mirrors.find((m) => m.id === 'p3-mirror-2');
          if (m2 && m2.isLit) alpha = 0.2;
        } else if (g.id === 'p3-g-m2' || g.id === 'p3-g-col') {
          const col = level.receptors && level.receptors.find((r) => r.id === 'collector-1');
          if (col && col.active) alpha = 0.16;
        } else if (g.id === 'p4-g-repel' || g.id === 'p4-g-connect') {
          const c1 = level.polarityCircuits && level.polarityCircuits.find((c) => c.id === 'bond-west');
          if (c1 && c1.active) alpha = 0.18;
        } else if (g.id === 'p4-g-chain') {
          const c2 = level.polarityCircuits && level.polarityCircuits.find((c) => c.id === 'bond-east');
          if (c2 && c2.active) alpha = 0.18;
        } else if (g.id === 'p5-g-1') {
          const b1 = level.polarityBridges && level.polarityBridges.find((b) => b.id === 'bridge-1');
          if (b1 && b1.active) alpha = 0.16;
        } else if (g.id === 'p5-g-2a') {
          const b2 = level.polarityBridges && level.polarityBridges.find((b) => b.id === 'bridge-2a');
          if (b2 && b2.active) alpha = 0.16;
        } else if (g.id === 'p5-g-2b') {
          const b3 = level.polarityBridges && level.polarityBridges.find((b) => b.id === 'bridge-2b');
          if (b3 && b3.active) alpha = 0.16;
        } else if (g.id === 'p6-g-b1') {
          const b1 = level.polarityBridges && level.polarityBridges.find((b) => b.id === 'p6-bridge-1');
          if (b1 && b1.active) alpha = 0.15;
        } else if (g.id === 'p6-g-b2') {
          const b2 = level.polarityBridges && level.polarityBridges.find((b) => b.id === 'p6-bridge-2');
          if (b2 && b2.active) alpha = 0.15;
        } else if (g.id === 'p6-g-m1') {
          const m2 = level.mirrors && level.mirrors.find((m) => m.id === 'p6-mirror-2');
          if (m2 && m2.isLit) alpha = 0.18;
        } else if (g.id === 'p6-g-m2' || g.id === 'p6-g-col') {
          const col = level.receptors && level.receptors.find((r) => r.id === 'p6-collector');
          if (col && col.active) alpha = 0.15;
        }
        const float = Math.sin(time * 1.6 + g.x * 0.02) * 2;
        ctx.globalAlpha = alpha;
        ctx.textAlign = 'center';

        // Subtle chalk/ochre etched panel halo
        if (g.label) {
          ctx.fillStyle = 'rgba(248, 224, 168, 0.92)';
          ctx.font = '600 11px system-ui, -apple-system, sans-serif';
          ctx.fillText(g.label, g.x, g.y - 16 + float);
        }

        if (g.keys && g.keys.length > 0) {
          const totalW = g.keys.length * 64 - 8;
          let kx = g.x - totalW / 2;
          for (const k of g.keys) {
            ctx.fillStyle = 'rgba(28, 18, 14, 0.62)';
            ctx.strokeStyle = 'rgba(247, 217, 150, 0.72)';
            ctx.lineWidth = 1.4;
            this._roundRect(ctx, kx, g.y - 4 + float, 56, 24, 5);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#f8df9c';
            ctx.font = '700 10px system-ui, -apple-system, sans-serif';
            ctx.fillText(k, kx + 28, g.y + 12 + float);
            kx += 64;
          }
        }

        // Small hand-carved chalk arc/arrow hint
        if (g.kind === 'jump') {
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.55)';
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(g.x + 12, g.y + 42);
          ctx.quadraticCurveTo(g.x + 76, g.y - 26, g.x + 132, g.y + 38);
          ctx.stroke();
          ctx.setLineDash([]);
        } else if (g.kind === 'rack') {
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.62)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(g.x, g.y + 52);
          ctx.lineTo(g.x, g.y + 26);
          ctx.moveTo(g.x - 6, g.y + 34);
          ctx.lineTo(g.x, g.y + 26);
          ctx.lineTo(g.x + 6, g.y + 34);
          ctx.stroke();
        } else if (g.kind === 'arrow-left') {
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.7)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(g.x + 20, g.y + float);
          ctx.lineTo(g.x - 16, g.y + float);
          ctx.moveTo(g.x - 8, g.y - 7 + float);
          ctx.lineTo(g.x - 16, g.y + float);
          ctx.lineTo(g.x - 8, g.y + 7 + float);
          ctx.stroke();
        } else if (g.kind === 'target') {
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(g.x, g.y + 10 + float);
          ctx.lineTo(g.x, g.y + 34 + float);
          ctx.moveTo(g.x - 6, g.y + 26 + float);
          ctx.lineTo(g.x, g.y + 34 + float);
          ctx.lineTo(g.x + 6, g.y + 26 + float);
          ctx.stroke();
        } else if (g.kind === 'mirror') {
          // Subtle curved rotation arrow hint above mirror
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(g.x, g.y + 84, 58, Math.PI * 1.18, Math.PI * 1.82);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    _drawProps(ctx, level, time, kilnAwakened) {
      for (const p of level.props) {
        if (p.kind === 'arch-door') {
          this._drawEntryArch(ctx, p.x, p.y, p.w, p.h);
        } else if (p.kind === 'shelf') {
          this._drawShelf(ctx, p.x, p.y, p.w, p.h);
        } else if (p.kind === 'wheel') {
          this._drawPottersWheel(ctx, p.x, p.y);
        } else if (p.kind === 'banner') {
          this._drawBanner(ctx, p.x, p.y, p.len, p.color, time);
        } else if (p.kind === 'rope-basket') {
          this._drawRopeBasket(ctx, p.x, p.y, p.len, time);
        } else if (p.kind === 'amphora-cluster') {
          this._drawAmphoraCluster(ctx, p.x, p.y);
        } else if (p.kind === 'mosaic-panel') {
          this._drawMosaicPanel(ctx, p.x, p.y, p.w, p.h);
        } else if (p.kind === 'mirror-relic') {
          this._drawMirrorRelic(ctx, p.x, p.y, time);
        } else if (p.kind === 'cistern-pipe') {
          this._drawCisternPipe(ctx, p.x, p.y);
        } else if (p.kind === 'kiln-gate') {
          this._drawKilnGate(ctx, p.x, p.y, time, kilnAwakened);
        }
      }
    }

    _drawEntryArch(ctx, x, y, w, h) {
      ctx.save();
      const top = y - h;
      const r = w / 2;
      // Glowing sunlit exterior threshold
      const g = ctx.createLinearGradient(x, top, x + w, y);
      g.addColorStop(0, '#fae2a6');
      g.addColorStop(0.55, '#dfa461');
      g.addColorStop(1, '#9d623b');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, top + r);
      ctx.arc(x + r, top + r, r, Math.PI, 0, false);
      ctx.lineTo(x + w, y);
      ctx.closePath();
      ctx.fill();

      // Thick stone voussoir surround
      ctx.strokeStyle = '#6c4734';
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.strokeStyle = '#c49762';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }

    _drawShelf(ctx, x, y, w, h) {
      const top = y - h;
      ctx.fillStyle = '#3d251b';
      ctx.fillRect(x, top, 10, h);
      ctx.fillRect(x + w - 10, top, 10, h);
      ctx.fillStyle = '#533325';
      const rows = 3;
      for (let i = 0; i < rows; i++) {
        const sy = top + 20 + i * ((h - 32) / rows);
        ctx.fillRect(x - 4, sy, w + 8, 8);
        // Silhouetted resting clay jars on each shelf
        for (let j = 0; j < 4; j++) {
          const jx = x + 16 + j * ((w - 36) / 3.2);
          const jh = 18 + ((i * 7 + j * 5) % 14);
          ctx.fillStyle = (i + j) % 3 === 0 ? '#9c4e32' : (i + j) % 2 === 0 ? '#4e7787' : '#b77f51';
          ctx.beginPath();
          ctx.ellipse(jx + 7, sy - jh * 0.42, 7.5, jh * 0.45, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillRect(jx + 3, sy - jh, 8, 6);
        }
        ctx.fillStyle = '#533325';
      }
    }

    _drawPottersWheel(ctx, x, y) {
      ctx.save();
      // Heavy wooden frame
      ctx.fillStyle = '#4c2f22';
      ctx.fillRect(x - 32, y - 34, 8, 34);
      ctx.fillRect(x + 24, y - 34, 8, 34);
      ctx.fillRect(x - 38, y - 36, 76, 8);
      // Lower flywheel stone disc
      ctx.fillStyle = '#756151';
      ctx.fillRect(x - 28, y - 14, 56, 7);
      // Central spindle
      ctx.fillStyle = '#2d1c15';
      ctx.fillRect(x - 3, y - 48, 6, 42);
      // Upper throwing wheel
      ctx.fillStyle = '#a3896e';
      ctx.fillRect(x - 24, y - 48, 48, 6);
      // Unfinished slumped wet clay vessel on the wheel
      ctx.fillStyle = '#b96743';
      ctx.beginPath();
      ctx.moveTo(x - 10, y - 48);
      ctx.quadraticCurveTo(x - 14, y - 62, x - 6, y - 68);
      ctx.lineTo(x + 7, y - 66);
      ctx.quadraticCurveTo(x + 14, y - 58, x + 10, y - 48);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawBanner(ctx, x, y, len, color, time) {
      const sway = Math.sin(time * 1.1 + x * 0.015) * 9;
      ctx.save();
      // Mounting crossbar
      ctx.fillStyle = '#5c3c29';
      ctx.fillRect(x - 24, y, 48, 6);
      // Hanging linen banner with split swallowtail
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x - 18, y + 6);
      ctx.lineTo(x + 18, y + 6);
      ctx.quadraticCurveTo(x + 18 + sway * 0.5, y + len * 0.55, x + 18 + sway, y + len);
      ctx.lineTo(x + sway * 0.9, y + len - 24);
      ctx.lineTo(x - 18 + sway, y + len);
      ctx.quadraticCurveTo(x - 18 + sway * 0.5, y + len * 0.55, x - 18, y + 6);
      ctx.closePath();
      ctx.fill();
      // Sun emblem painted on banner
      ctx.strokeStyle = 'rgba(247, 217, 150, 0.72)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + sway * 0.35, y + 66, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    _drawRopeBasket(ctx, x, y, len, time) {
      const swing = Math.sin(time * 0.9 + x * 0.02) * 0.055;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(swing);
      ctx.strokeStyle = '#8b6a48';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, len - 28);
      ctx.lineTo(-18, len - 8);
      ctx.moveTo(0, len - 28);
      ctx.lineTo(18, len - 8);
      ctx.stroke();
      // Woven basket
      ctx.fillStyle = '#7b5233';
      ctx.beginPath();
      ctx.moveTo(-22, len - 8);
      ctx.lineTo(22, len - 8);
      ctx.lineTo(16, len + 12);
      ctx.lineTo(-16, len + 12);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#c49663';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-20, len);
      ctx.lineTo(20, len);
      ctx.stroke();
      // Small amphora nestled inside basket
      ctx.fillStyle = '#c3643e';
      ctx.beginPath();
      ctx.ellipse(0, len - 14, 9, 12, 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawAmphoraCluster(ctx, x, y) {
      ctx.save();
      // Tall terracotta amphora
      ctx.fillStyle = '#a85334';
      ctx.beginPath();
      ctx.ellipse(x, y - 24, 14, 24, -0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(x - 6, y - 56, 12, 12);
      ctx.fillStyle = '#d38a57';
      ctx.fillRect(x - 8, y - 58, 16, 4);
      // Glazed cobalt band
      ctx.fillStyle = '#477c8f';
      ctx.fillRect(x - 13, y - 29, 26, 6);

      // Leaning smaller urn beside it
      ctx.save();
      ctx.translate(x + 24, y - 14);
      ctx.rotate(0.28);
      ctx.fillStyle = '#8b462c';
      ctx.beginPath();
      ctx.ellipse(0, 0, 11, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(-5, -20, 10, 7);
      ctx.restore();
      ctx.restore();
    }

    _drawMosaicPanel(ctx, x, y, w, h) {
      ctx.save();
      ctx.fillStyle = '#2d1e19';
      ctx.fillRect(x - 5, y - 5, w + 10, h + 10);
      ctx.fillStyle = '#3b6a7d';
      ctx.fillRect(x, y, w, h);
      // Stylized heliostat sun radiating over kiln arch
      const cx = x + w / 2;
      const cy = y + h * 0.44;
      ctx.strokeStyle = '#f1ca79';
      ctx.lineWidth = 2;
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16);
        ctx.lineTo(cx + Math.cos(ang) * 32, cy + Math.sin(ang) * 32);
        ctx.stroke();
      }
      ctx.fillStyle = '#e7b15f';
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
      // Kiln arch silhouette at bottom of mosaic
      ctx.fillStyle = '#b95835';
      ctx.beginPath();
      ctx.arc(cx, y + h, 26, Math.PI, 0, false);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    _drawMirrorRelic(ctx, x, y, time) {
      ctx.save();
      ctx.translate(x, y - 24);
      ctx.rotate(-0.18);
      // Bronze tripod mount
      ctx.strokeStyle = '#6c5132';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-14, 26);
      ctx.moveTo(0, 0);
      ctx.lineTo(14, 26);
      ctx.stroke();
      // Tarnished bronze mirror rim
      ctx.fillStyle = '#9e7743';
      ctx.beginPath();
      ctx.ellipse(0, -14, 22, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Reflective polished core with animated glint
      const glint = 0.55 + Math.sin(time * 2.4) * 0.25;
      ctx.fillStyle = `rgba(176, 224, 238, ${glint})`;
      ctx.beginPath();
      ctx.ellipse(0, -14, 15, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      // Specular sun streak
      ctx.strokeStyle = `rgba(255, 247, 210, ${0.4 + Math.sin(time * 3.1) * 0.3})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-7, -23);
      ctx.lineTo(6, -6);
      ctx.stroke();
      ctx.restore();
    }

    _drawCisternPipe(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = '#6c4936';
      ctx.fillRect(x - 16, y - 16, 44, 16);
      ctx.fillStyle = '#3f6d7d';
      ctx.fillRect(x - 14, y - 12, 40, 6);
      ctx.restore();
    }

    _drawKilnGate(ctx, x, y, time, awakened) {
      ctx.save();
      const archW = 148;
      const archH = 178;
      const top = y - archH;
      const r = archW / 2;

      // Monumental terraced brick kiln dome rising behind the archway
      const domeGrad = ctx.createRadialGradient(x, y - 120, 18, x, y - 120, 210);
      domeGrad.addColorStop(0, awakened ? '#c96f3f' : '#854c33');
      domeGrad.addColorStop(0.6, '#4d2b1f');
      domeGrad.addColorStop(1, '#261612');
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.moveTo(x - 154, y);
      ctx.lineTo(x - 142, y - 170);
      ctx.quadraticCurveTo(x, y - 340, x + 142, y - 170);
      ctx.lineTo(x + 154, y);
      ctx.closePath();
      ctx.fill();

      // Glazed cobalt-and-gold arch ring decoration
      ctx.strokeStyle = '#3e7487';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(x - r - 20, y);
      ctx.lineTo(x - r - 20, top + r);
      ctx.arc(x, top + r, r + 20, Math.PI, 0, false);
      ctx.lineTo(x + r + 20, y);
      ctx.stroke();

      ctx.strokeStyle = '#e5b86c';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 10]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Empty bronze heliostat mounting brackets above the kiln arch (foreshadowing Phase 2+)
      const bracketPositions = [
        { bx: x - 110, by: y - 216 },
        { bx: x, by: y - 252 },
        { bx: x + 110, by: y - 216 },
      ];
      for (const b of bracketPositions) {
        ctx.fillStyle = '#8b683b';
        ctx.beginPath();
        ctx.arc(b.bx, b.by, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#251713';
        ctx.beginPath();
        ctx.arc(b.bx, b.by, 8, 0, Math.PI * 2);
        ctx.fill();
        if (awakened) {
          ctx.fillStyle = `rgba(255, 228, 152, ${0.5 + Math.sin(time * 3) * 0.25})`;
          ctx.beginPath();
          ctx.arc(b.bx, b.by, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Inner Kiln Chamber Portal Glow
      const glowPulse = awakened ? 0.95 + Math.sin(time * 2.5) * 0.05 : 0.72 + Math.sin(time * 1.5) * 0.1;
      const portalGrad = ctx.createRadialGradient(x, y - 64, 8, x, y - 64, 128);
      if (awakened) {
        portalGrad.addColorStop(0, `rgba(255, 244, 198, ${glowPulse})`);
        portalGrad.addColorStop(0.45, `rgba(244, 152, 66, ${glowPulse * 0.8})`);
        portalGrad.addColorStop(1, 'rgba(130, 48, 22, 0.2)');
      } else {
        portalGrad.addColorStop(0, `rgba(247, 200, 122, ${glowPulse * 0.8})`);
        portalGrad.addColorStop(0.48, `rgba(176, 86, 42, ${glowPulse * 0.45})`);
        portalGrad.addColorStop(1, 'rgba(32, 18, 14, 0.9)');
      }
      ctx.fillStyle = portalGrad;
      ctx.beginPath();
      ctx.moveTo(x - r, y);
      ctx.lineTo(x - r, top + r);
      ctx.arc(x, top + r, r, Math.PI, 0, false);
      ctx.lineTo(x + r, y);
      ctx.closePath();
      ctx.fill();

      // Masonry arch rim
      ctx.strokeStyle = '#9c6844';
      ctx.lineWidth = 10;
      ctx.stroke();

      // Rising kiln beckoning embers
      for (let i = 0; i < 6; i++) {
        const ey = y - 18 - ((time * 28 + i * 31) % 135);
        const ex = x + Math.sin(time * 1.4 + i * 2.1) * 34;
        const ea = (1 - (y - ey) / 155) * (awakened ? 0.9 : 0.45);
        ctx.fillStyle = `rgba(255, 214, 128, ${ea})`;
        ctx.beginPath();
        ctx.arc(ex, ey, awakened ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawCheckpoints(ctx, level, time) {
      for (const cp of level.checkpoints) {
        const x = cp.x;
        const y = cp.y;
        ctx.save();
        // Terracotta lantern pedestal
        ctx.fillStyle = '#5c3c2e';
        ctx.fillRect(x - 10, y - 52, 20, 52);
        ctx.fillStyle = '#8b5b41';
        ctx.fillRect(x - 14, y - 56, 28, 7);
        ctx.fillRect(x - 13, y - 6, 26, 6);
        // Brass lantern cage
        ctx.fillStyle = cp.lit ? '#f8d278' : '#3d302a';
        ctx.fillRect(x - 8, y - 74, 16, 18);
        ctx.fillStyle = '#755233';
        ctx.beginPath();
        ctx.moveTo(x - 13, y - 74);
        ctx.lineTo(x, y - 86);
        ctx.lineTo(x + 13, y - 74);
        ctx.closePath();
        ctx.fill();

        if (cp.glow > 0.02) {
          const flicker = 0.9 + Math.sin(time * 7 + x) * 0.1;
          const r = 68 * cp.glow * flicker;
          const lg = ctx.createRadialGradient(x, y - 65, 4, x, y - 65, r);
          lg.addColorStop(0, `rgba(255, 224, 134, ${0.55 * cp.glow})`);
          lg.addColorStop(0.5, `rgba(232, 132, 56, ${0.2 * cp.glow})`);
          lg.addColorStop(1, 'rgba(232, 132, 56, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath();
          ctx.arc(x, y - 65, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawTablets(ctx, level, nearbyTablet, time) {
      for (const t of level.tablets) {
        if (t.isMirror) {
          // Subtle pulse indicator on mirror artifact when close
          if (nearbyTablet && nearbyTablet.id === t.id) {
            ctx.save();
            ctx.strokeStyle = `rgba(255, 232, 158, ${0.55 + Math.sin(time * 5) * 0.3})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(t.x, t.y - 38, 30, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }
          continue;
        }
        const x = t.x;
        const y = t.y;
        const active = nearbyTablet && nearbyTablet.id === t.id;
        ctx.save();
        // Low stone stand
        ctx.fillStyle = '#5c3f30';
        ctx.fillRect(x - 16, y - 22, 32, 22);
        // Upright rounded clay tablet
        ctx.fillStyle = active ? '#cf8b57' : '#a86b42';
        this._roundRect(ctx, x - 14, y - 50, 28, 34, 6);
        ctx.fill();
        ctx.strokeStyle = active ? '#fae2a6' : '#53301f';
        ctx.lineWidth = active ? 2 : 1.5;
        ctx.stroke();
        // Tiny carved horizontal lines
        ctx.fillStyle = 'rgba(44, 24, 15, 0.55)';
        ctx.fillRect(x - 8, y - 41, 16, 2);
        ctx.fillRect(x - 8, y - 35, 13, 2);
        ctx.fillRect(x - 8, y - 29, 15, 2);
        // Soft beckoning shimmer above un-inspected tablet
        if (!t.read) {
          const glowY = y - 62 + Math.sin(time * 3 + x) * 3;
          ctx.fillStyle = `rgba(247, 217, 150, ${0.55 + Math.sin(time * 4) * 0.3})`;
          ctx.beginPath();
          ctx.arc(x, glowY, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawThermalCracks(ctx, cracks, time) {
      for (const c of cracks) {
        const state = c.state || 'active';
        const h = c.h || 16;
        const pulse = 0.72 + Math.sin(time * 6 + c.x * 0.03) * 0.28;
        ctx.save();

        // Charred basalt recess cut into floor
        ctx.fillStyle = '#1c100d';
        ctx.fillRect(c.x, c.y - 2, c.w, h + 4);

        if (state === 'active') {
          // Rising molten heat aura above hazardous floor section
          const glowH = 38 + pulse * 14;
          const hg = ctx.createLinearGradient(c.x, c.y - glowH, c.x, c.y + 8);
          hg.addColorStop(0, 'rgba(255, 84, 34, 0)');
          hg.addColorStop(0.65, `rgba(255, 108, 42, ${0.28 * pulse})`);
          hg.addColorStop(1, `rgba(255, 178, 72, ${0.68 * pulse})`);
          ctx.fillStyle = hg;
          ctx.fillRect(c.x - 4, c.y - glowH, c.w + 8, glowH + 8);

          // Glowing magma core bed
          const mg = ctx.createLinearGradient(c.x, c.y, c.x, c.y + h);
          mg.addColorStop(0, '#ffd478');
          mg.addColorStop(0.45, '#ff682b');
          mg.addColorStop(1, '#8c1d10');
          ctx.fillStyle = mg;
          ctx.fillRect(c.x + 2, c.y, c.w - 4, h);

          // Jagged glowing ceramic fissure veins
          ctx.strokeStyle = '#fff3bf';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          const segs = Math.max(4, Math.floor(c.w / 18));
          for (let i = 0; i <= segs; i++) {
            const px = c.x + 4 + ((c.w - 8) * i) / segs;
            const py = c.y + 3 + (i % 2 === 0 ? 1 : 6);
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.stroke();

          // Rising ember sparks
          const sparkCount = Math.max(2, Math.floor(c.w / 28));
          for (let i = 0; i < sparkCount; i++) {
            const frac = ((time * 0.75 + i / sparkCount) % 1);
            const sx = c.x + 12 + ((c.w - 24) * ((i * 0.618) % 1));
            const sy = c.y - frac * 34;
            ctx.fillStyle = `rgba(255, 214, 118, ${(1 - frac) * 0.9})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.1, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (state === 'warning') {
          const warnPulse = 0.5 + 0.5 * Math.sin(time * 18);
          ctx.fillStyle = `rgba(255, 134, 56, ${0.35 + warnPulse * 0.45})`;
          ctx.fillRect(c.x + 2, c.y, c.w - 4, h);
          ctx.strokeStyle = '#ffbc6b';
          ctx.lineWidth = 2;
          ctx.strokeRect(c.x + 2, c.y, c.w - 4, h);
        } else {
          // Cooled dark basalt seam
          ctx.fillStyle = '#332420';
          ctx.fillRect(c.x + 2, c.y + 2, c.w - 4, h - 4);
          ctx.strokeStyle = 'rgba(255, 128, 72, 0.22)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(c.x + 6, c.y + 6);
          ctx.lineTo(c.x + c.w - 6, c.y + 6);
          ctx.stroke();
        }

        // Scorched stone rim caps on left & right edges
        ctx.fillStyle = '#472c23';
        ctx.fillRect(c.x - 4, c.y - 3, 7, 10);
        ctx.fillRect(c.x + c.w - 3, c.y - 3, 7, 10);
        ctx.restore();
      }
    }

    _drawPlatforms(ctx, level, time) {
      for (const p of level.platforms) {
        if (p.type === 'wall') {
          ctx.fillStyle = '#241714';
          ctx.fillRect(p.x, p.y, p.w, p.h);
          continue;
        }

        if (p.type === 'obstacle') {
          // Carved sandstone light-blocking monolith (clearly legible optical obstacle!)
          const oGrad = ctx.createLinearGradient(p.x, p.y, p.x + p.w, p.y);
          oGrad.addColorStop(0, '#3a241c');
          oGrad.addColorStop(0.22, '#7d523a');
          oGrad.addColorStop(0.7, '#583829');
          oGrad.addColorStop(1, '#261612');
          ctx.fillStyle = oGrad;
          ctx.fillRect(p.x, p.y, p.w, p.h);
          if (this.stonePattern) {
            ctx.save();
            ctx.globalAlpha = 0.52;
            ctx.fillStyle = this.stonePattern;
            ctx.fillRect(p.x + 2, p.y + 2, p.w - 4, p.h - 4);
            ctx.restore();
          }
          // Heavy bronze framing bands top & bottom
          ctx.fillStyle = '#a67b45';
          ctx.fillRect(p.x - 4, p.y, p.w + 8, 9);
          ctx.fillRect(p.x - 4, p.y + p.h - 9, p.w + 8, 9);
          ctx.fillStyle = '#3d7285';
          ctx.fillRect(p.x, p.y + 11, p.w, 6);
          ctx.fillRect(p.x, p.y + p.h - 17, p.w, 6);
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.28)';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(p.x + 1, p.y + 1, p.w - 2, p.h - 2);
          continue;
        }

        // Draw supporting legs/pillars behind one-way wooden drying tables & masonry stones
        if (p.legsTo) {
          ctx.fillStyle = '#4a2c1f';
          ctx.fillRect(p.x + 12, p.y + p.h - 2, 12, p.legsTo - (p.y + p.h) + 2);
          ctx.fillRect(p.x + p.w - 24, p.y + p.h - 2, 12, p.legsTo - (p.y + p.h) + 2);
          // Cross bracing
          ctx.strokeStyle = '#3b2218';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(p.x + 18, p.y + p.h + 18);
          ctx.lineTo(p.x + p.w - 18, p.y + p.h + 44);
          ctx.stroke();
        }
        if (p.pillarsTo) {
          ctx.fillStyle = '#53392c';
          ctx.fillRect(p.x + 22, p.y + p.h - 2, p.w - 44, p.pillarsTo - (p.y + p.h) + 4);
          if (this.stonePattern) {
            ctx.save();
            ctx.globalAlpha = 0.4;
            ctx.fillStyle = this.stonePattern;
            ctx.fillRect(p.x + 22, p.y + p.h - 2, p.w - 44, p.pillarsTo - (p.y + p.h) + 4);
            ctx.restore();
          }
        }

        if (p.type === 'sway') {
          // Rope/chain suspension rising up to ceiling beams
          const drawY = p.y;
          const sway = Math.sin(time * 1.4 + p.x * 0.01) * 1.2;
          ctx.strokeStyle = '#8b6a48';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(p.x + 16, p.chainTopY);
          ctx.lineTo(p.x + 16 + sway, drawY + 2);
          ctx.moveTo(p.x + p.w - 16, p.chainTopY);
          ctx.lineTo(p.x + p.w - 16 + sway, drawY + 2);
          ctx.stroke();
          // Brass rings
          ctx.fillStyle = '#c49752';
          ctx.beginPath();
          ctx.arc(p.x + 16, drawY + 3, 5, 0, Math.PI * 2);
          ctx.arc(p.x + p.w - 16, drawY + 3, 5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (p.type === 'sunbridge') {
          if (!p.active) {
            // Dormant outline showing where sunlight will materialize the ceramic bridge
            ctx.save();
            ctx.strokeStyle = 'rgba(247, 217, 150, 0.32)';
            ctx.lineWidth = 2;
            ctx.setLineDash([7, 7]);
            this._roundRect(ctx, p.x, p.y, p.w, p.h, 4);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
            continue;
          }
          ctx.save();
          const bAlpha = p.appearAlpha !== undefined ? p.appearAlpha : 1;
          ctx.globalAlpha = bAlpha;
          const sg = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          sg.addColorStop(0, '#fae09b');
          sg.addColorStop(0.35, '#d38a4a');
          sg.addColorStop(1, '#5d3420');
          ctx.fillStyle = sg;
          this._roundRect(ctx, p.x, p.y, p.w, p.h, 4);
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 240, 192, 0.78)';
          ctx.lineWidth = 1.6;
          ctx.stroke();
          // Glowing glaze inlay underside
          ctx.fillStyle = `rgba(255, 224, 134, ${0.2 + Math.sin(time * 3) * 0.08})`;
          ctx.fillRect(p.x + 8, p.y + p.h, p.w - 16, 4);
          ctx.restore();
          continue;
        }

        if (p.type === 'unstable') {
          if (p.collapsed) {
            ctx.save();
            ctx.strokeStyle = 'rgba(255, 132, 72, 0.28)';
            ctx.lineWidth = 2;
            ctx.setLineDash([6, 6]);
            this._roundRect(ctx, p.x, p.y, p.w, p.h, 4);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
            continue;
          }
          const ratio = p.triggered ? Math.min(1, (p.unstableTimer || 0) / (p.stableTime || 1.25)) : 0;
          const jitter = ratio > 0.35 ? Math.sin(time * 46 + p.x) * (ratio * 3.2) : 0;
          ctx.save();
          ctx.translate(jitter, 0);
          const ug = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          ug.addColorStop(0, ratio > 0.5 ? '#c4643e' : '#7b5441');
          ug.addColorStop(1, '#36211c');
          ctx.fillStyle = ug;
          this._roundRect(ctx, p.x, p.y, p.w, p.h, 4);
          ctx.fill();
          // Glowing thermal fracture lines intensifying before collapse
          ctx.strokeStyle = ratio > 0.45
            ? `rgba(255, 188, 92, ${0.45 + ratio * 0.55})`
            : 'rgba(255, 118, 62, 0.45)';
          ctx.lineWidth = 1.6 + ratio * 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x + p.w * 0.24, p.y + 2);
          ctx.lineTo(p.x + p.w * 0.34, p.y + p.h * 0.55);
          ctx.lineTo(p.x + p.w * 0.28, p.y + p.h - 2);
          ctx.moveTo(p.x + p.w * 0.68, p.y + 2);
          ctx.lineTo(p.x + p.w * 0.6, p.y + p.h * 0.6);
          ctx.lineTo(p.x + p.w * 0.74, p.y + p.h - 2);
          ctx.stroke();
          ctx.strokeStyle = ratio > 0.5 ? '#ffaa5c' : '#9c6e4e';
          ctx.lineWidth = 1.5;
          this._roundRect(ctx, p.x, p.y, p.w, p.h, 4);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        if (p.type === 'wood' || p.type === 'rack' || p.type === 'sway') {
          // Aged cedar plank surface
          const wGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          wGrad.addColorStop(0, '#ab7447');
          wGrad.addColorStop(0.5, '#7a4b2c');
          wGrad.addColorStop(1, '#4c2c1b');
          ctx.fillStyle = wGrad;
          this._roundRect(ctx, p.x, p.y, p.w, p.h, 3);
          ctx.fill();
          // Sunlit upper lip
          ctx.fillStyle = 'rgba(248, 224, 168, 0.45)';
          ctx.fillRect(p.x + 2, p.y, p.w - 4, 3);
          // Plank grain slats
          ctx.fillStyle = 'rgba(32, 18, 12, 0.35)';
          for (let sx = p.x + 28; sx < p.x + p.w - 12; sx += 34) {
            ctx.fillRect(sx, p.y + 4, 2, p.h - 6);
          }
          // Subtle brackets under one-way rack
          if (p.type === 'rack') {
            ctx.fillStyle = '#3b241b';
            ctx.fillRect(p.x + 10, p.y + p.h, 8, 8);
            ctx.fillRect(p.x + p.w - 18, p.y + p.h, 8, 8);
          }
        } else if (p.type === 'clay') {
          // Sun-baked terracotta plinth / clay trough
          const cGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          cGrad.addColorStop(0, '#c86f44');
          cGrad.addColorStop(0.28, '#97492c');
          cGrad.addColorStop(1, '#3d1f16');
          ctx.fillStyle = cGrad;
          ctx.fillRect(p.x, p.y, p.w, p.h);
          // Dusty sandy ochre cap edge
          ctx.fillStyle = '#e0a96b';
          ctx.fillRect(p.x, p.y, p.w, 6);
          ctx.fillStyle = 'rgba(255, 232, 186, 0.24)';
          ctx.fillRect(p.x, p.y, p.w, 2);
          if (this.noisePattern) {
            ctx.fillStyle = this.noisePattern;
            ctx.fillRect(p.x, p.y, p.w, p.h);
          }
        } else if (p.type === 'glazed') {
          // Ceremonial cobalt-and-terracotta glazed dais leading into the Ancient Kiln
          ctx.fillStyle = '#533528';
          ctx.fillRect(p.x, p.y, p.w, p.h);
          ctx.fillStyle = '#3e778c';
          ctx.fillRect(p.x, p.y, p.w, 12);
          ctx.fillStyle = '#f2cc7c';
          ctx.fillRect(p.x, p.y, p.w, 4);
          for (let tx = p.x + 12; tx < p.x + p.w - 12; tx += 28) {
            ctx.fillStyle = '#c9623b';
            ctx.fillRect(tx, p.y + 5, 14, 6);
          }
        } else {
          // Solid sandstone flagstone masonry
          const mGrad = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
          mGrad.addColorStop(0, '#8d6447');
          mGrad.addColorStop(0.18, '#5f4030');
          mGrad.addColorStop(1, '#261714');
          ctx.fillStyle = mGrad;
          ctx.fillRect(p.x, p.y, p.w, p.h);
          if (this.stonePattern) {
            ctx.save();
            ctx.globalAlpha = 0.55;
            ctx.fillStyle = this.stonePattern;
            ctx.fillRect(p.x, p.y + 10, p.w, p.h - 10);
            ctx.restore();
          }
          // Sun-dusted flagstone top lip
          ctx.fillStyle = '#c99b68';
          ctx.fillRect(p.x, p.y, p.w, 7);
          ctx.fillStyle = 'rgba(255, 236, 194, 0.32)';
          ctx.fillRect(p.x, p.y, p.w, 2);
          // Flagstone seam notches along top
          ctx.fillStyle = 'rgba(38, 22, 16, 0.45)';
          for (let sx = p.x + 42; sx < p.x + p.w - 12; sx += 56) {
            ctx.fillRect(sx, p.y, 2, 10);
          }
        }
      }
    }

    _drawConduits(ctx, level, time) {
      for (const c of level.conduits) {
        const pts = c.points;
        if (!pts || pts.length < 2) continue;
        const trigger =
          (level.receptors && level.receptors.find((r) => r.id === c.triggerId)) ||
          (level.polarityCircuits && level.polarityCircuits.find((r) => r.id === c.triggerId)) ||
          (level.bridgeSockets && level.bridgeSockets.find((s) => s.id === c.triggerId));
        const charge = trigger ? (trigger.active ? 1 : (trigger.charge || 0)) : 0;
        const isAwake = Boolean(trigger && trigger.active);

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Heavy outer bronze-and-stone conduit housing
        ctx.strokeStyle = '#36221b';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();

        // Recessed copper-and-cobalt glaze trough
        ctx.strokeStyle = isAwake ? '#c47b3b' : '#4a6e7c';
        ctx.lineWidth = 9;
        ctx.stroke();

        // Glowing golden solar fluid racing down conduits as Collector charges & runs!
        if (charge > 0.03) {
          ctx.strokeStyle = isAwake
            ? `rgba(255, 224, 132, ${0.88 + Math.sin(time * 5) * 0.12})`
            : `rgba(255, 204, 102, ${0.25 + charge * 0.6})`;
          ctx.lineWidth = 5;
          ctx.stroke();

          // Travelling glowing pulse beads along pipe segments
          const speed = isAwake ? 190 : 95;
          for (let i = 0; i < pts.length - 1; i++) {
            const ax = pts[i].x;
            const ay = pts[i].y;
            const bx = pts[i + 1].x;
            const by = pts[i + 1].y;
            const len = Math.hypot(bx - ax, by - ay);
            const steps = Math.max(1, Math.floor(len / 90));
            for (let k = 0; k < steps; k++) {
              const t = ((time * speed) / Math.max(40, len) + k / steps) % 1;
              const px = ax + (bx - ax) * t;
              const py = ay + (by - ay) * t;
              ctx.fillStyle = '#fff5cf';
              ctx.beginPath();
              ctx.arc(px, py, isAwake ? 4.2 : 3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }

        // Bronze junction collars at vertices
        for (const p of pts) {
          ctx.fillStyle = isAwake ? '#d8a65a' : '#785838';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = isAwake ? '#fff0bd' : '#2d1c15';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawReceptors(ctx, receptors, time) {
      for (const r of receptors) {
        if (r.kind === 'collector') {
          this._drawCollector(ctx, r, time);
          continue;
        }
        ctx.save();
        const isLit = r.litThisFrame || r.active;
        const charge = r.active ? 1 : r.charge;
        const pulse = 0.9 + Math.sin(time * 4 + r.x * 0.02) * 0.1;

        // Supporting bronze bracket or floor pedestal
        if (r.kind === 'dial') {
          ctx.fillStyle = '#5c3f30';
          ctx.fillRect(r.x - 10, r.y + 8, 20, 32);
          ctx.fillStyle = '#8b5e40';
          ctx.fillRect(r.x - 18, r.y + 28, 36, 10);
        } else {
          ctx.fillStyle = '#472c21';
          ctx.fillRect(r.x - 8, r.y - r.radius - 10, 16, 14);
        }

        // Outer ceramic glaze medallion ring
        ctx.fillStyle = '#33201a';
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius + 7, 0, Math.PI * 2);
        ctx.fill();

        // Warm radiant glow when receiving light or awakened
        if (charge > 0.02) {
          const gr = (r.radius + 42) * (0.6 + charge * 0.5) * pulse;
          const hg = ctx.createRadialGradient(r.x, r.y, 4, r.x, r.y, gr);
          const coreColor = r.kind === 'secret' ? '156, 224, 248' : '255, 222, 132';
          hg.addColorStop(0, `rgba(${coreColor}, ${0.78 * charge})`);
          hg.addColorStop(0.5, `rgba(232, 142, 54, ${0.32 * charge})`);
          hg.addColorStop(1, 'rgba(232, 142, 54, 0)');
          ctx.fillStyle = hg;
          ctx.beginPath();
          ctx.arc(r.x, r.y, gr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Glazed center face (transitions from dormant cobalt/clay to incandescent gold!)
        ctx.fillStyle = r.active
          ? (r.kind === 'secret' ? '#9be7fa' : '#ffe296')
          : isLit
            ? '#d9a452'
            : (r.kind === 'secret' ? '#3d6d82' : '#5f4030');
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.fill();

        // Concentric ceramic inlay sun emblem
        ctx.strokeStyle = r.active ? '#fff7dc' : '#c99b62';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.62, 0, Math.PI * 2);
        ctx.stroke();

        // 8 radial glaze notches
        ctx.lineWidth = 2;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + (r.active ? time * 0.5 : 0);
          ctx.beginPath();
          ctx.moveTo(r.x + Math.cos(a) * (r.radius * 0.66), r.y + Math.sin(a) * (r.radius * 0.66));
          ctx.lineTo(r.x + Math.cos(a) * (r.radius * 0.94), r.y + Math.sin(a) * (r.radius * 0.94));
          ctx.stroke();
        }

        // Live radial charge progress ring when heating up
        if (charge > 0.01 && !r.active) {
          ctx.strokeStyle = '#fff1bd';
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius + 5, -Math.PI / 2, -Math.PI / 2 + charge * Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }
    }

    _drawCollector(ctx, r, time) {
      ctx.save();
      const charge = r.active ? 1 : r.charge;
      const isLit = r.litThisFrame || r.active;
      const spinSpeed = r.active ? 3.8 : isLit ? (0.4 + charge * 3.0) : 0.08;
      const spin = time * spinSpeed;

      // Moving collector rail track OR static masonry mount housing
      if (r.motion) {
        const m = r.motion;
        const dx = m.endX - m.startX;
        const dy = m.endY - m.startY;
        const len = Math.hypot(dx, dy) || 1;
        const ang = Math.atan2(dy, dx);
        ctx.save();
        ctx.translate(m.startX, m.startY);
        ctx.rotate(ang);
        // Heavy recessed bronze rail beam
        ctx.fillStyle = '#2d1c15';
        ctx.fillRect(-20, -18, len + 40, 36);
        ctx.fillStyle = '#5c3b2c';
        ctx.fillRect(-14, -12, len + 28, 24);
        // Twin polished brass guide rails
        ctx.fillStyle = r.active ? '#f4c86c' : '#a87d44';
        ctx.fillRect(-10, -10, len + 20, 4);
        ctx.fillRect(-10, 6, len + 20, 4);
        // Glowing energy guide slot along center of track
        ctx.fillStyle = charge > 0.03
          ? `rgba(255, 224, 132, ${0.32 + charge * 0.62})`
          : 'rgba(78, 197, 193, 0.35)';
        ctx.fillRect(0, -3, len, 6);
        // Precision tick notches along track
        ctx.fillStyle = 'rgba(255, 236, 196, 0.32)';
        for (let tx = 0; tx <= len; tx += 28) {
          ctx.fillRect(tx - 1, -15, 2, 4);
          ctx.fillRect(tx - 1, 11, 2, 4);
        }
        // Brass end-stop bumpers
        ctx.fillStyle = '#e0b369';
        ctx.fillRect(-24, -22, 10, 44);
        ctx.fillRect(len + 14, -22, 10, 44);
        ctx.restore();

        // Compact sliding bronze carriage yoke behind moving collector
        ctx.fillStyle = '#3b241d';
        this._roundRect(ctx, r.x - 42, r.y - 42, 84, 84, 14);
        ctx.fill();
        ctx.strokeStyle = '#c89b5a';
        ctx.lineWidth = 3;
        ctx.stroke();
        // Sliding brass roller bearings
        ctx.fillStyle = '#e5bd75';
        ctx.beginPath();
        ctx.arc(r.x - 28, r.y - 34, 5, 0, Math.PI * 2);
        ctx.arc(r.x + 28, r.y - 34, 5, 0, Math.PI * 2);
        ctx.arc(r.x - 28, r.y + 34, 5, 0, Math.PI * 2);
        ctx.arc(r.x + 28, r.y + 34, 5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Towering masonry collector mount housing behind the parabolic core
        ctx.fillStyle = '#3b241d';
        ctx.fillRect(r.x - 36, r.y - 68, 72, 138);
        ctx.fillStyle = '#5c3b2c';
        ctx.fillRect(r.x - 28, r.y - 62, 56, 126);
      }
      // Heavy bronze intake ring brackets
      ctx.strokeStyle = '#9f7540';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius + 15, 0, Math.PI * 2);
      ctx.stroke();

      // Expansive radiant halo when charging or fully activated
      if (charge > 0.02) {
        const pulse = 0.9 + Math.sin(time * 6) * 0.1;
        const gr = (r.radius + 88) * (0.55 + charge * 0.65) * pulse;
        const hg = ctx.createRadialGradient(r.x, r.y, 10, r.x, r.y, gr);
        hg.addColorStop(0, `rgba(255, 240, 178, ${0.85 * charge})`);
        hg.addColorStop(0.45, `rgba(244, 154, 58, ${0.42 * charge})`);
        hg.addColorStop(1, 'rgba(244, 154, 58, 0)');
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(r.x, r.y, gr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer dark ceramic collector bowl
      ctx.fillStyle = '#291b16';
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius + 8, 0, Math.PI * 2);
      ctx.fill();

      // Cobalt-to-incandescent-gold energized glaze disk
      const diskGrad = ctx.createRadialGradient(r.x, r.y, 4, r.x, r.y, r.radius);
      if (r.active) {
        diskGrad.addColorStop(0, '#fff9dc');
        diskGrad.addColorStop(0.55, '#f6be58');
        diskGrad.addColorStop(1, '#c95c2d');
      } else if (charge > 0.05) {
        diskGrad.addColorStop(0, '#fff0c2');
        diskGrad.addColorStop(0.5, '#d19242');
        diskGrad.addColorStop(1, '#3d6f82');
      } else {
        diskGrad.addColorStop(0, '#5d9cb0');
        diskGrad.addColorStop(0.65, '#335d6e');
        diskGrad.addColorStop(1, '#1f3640');
      }
      ctx.fillStyle = diskGrad;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.fill();

      // Rotating bronze solar turbine blades inside the collector!
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.rotate(spin);
      const bladeCount = 6;
      for (let i = 0; i < bladeCount; i++) {
        ctx.rotate((Math.PI * 2) / bladeCount);
        ctx.fillStyle = r.active ? '#fff0c2' : '#c69553';
        ctx.beginPath();
        ctx.moveTo(0, -10);
        ctx.lineTo(12, -r.radius + 8);
        ctx.lineTo(-4, -r.radius + 5);
        ctx.closePath();
        ctx.fill();
      }
      // Central glowing ceramic lens core
      ctx.fillStyle = r.active ? '#ffffff' : isLit ? '#ffe6a3' : '#9ad8e8';
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Crisp radial charge ring around collector rim
      if (charge > 0.01 && !r.active) {
        ctx.strokeStyle = '#fff3c4';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius + 10, -Math.PI / 2, -Math.PI / 2 + charge * Math.PI * 2);
        ctx.stroke();
      }

      // Activated halo ring pulsing around the ignited First Collector
      if (r.active) {
        ctx.strokeStyle = `rgba(255, 240, 184, ${0.7 + Math.sin(time * 5) * 0.25})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius + 10, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (r.stageLabel) {
        ctx.font = '700 10px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = r.active ? '#fff4c8' : (r.sequenceBlocked ? '#ff8b78' : (isLit ? '#ffd87a' : 'rgba(245, 234, 214, 0.72)'));
        ctx.fillText(r.sequenceBlocked ? `${r.stageLabel} · LOCKED` : r.stageLabel, r.x, r.y - r.radius - 26);
      }

      ctx.restore();
    }

    _drawDoors(ctx, doors) {
      for (const d of doors) {
        ctx.save();
        // Heavy carved stone-and-bronze sanctuary shutter
        const g = ctx.createLinearGradient(d.x, d.y, d.x + d.w, d.y);
        g.addColorStop(0, '#3a251d');
        g.addColorStop(0.5, '#6e4936');
        g.addColorStop(1, '#2b1b15');
        ctx.fillStyle = g;
        ctx.fillRect(d.x, d.y, d.w, d.h);

        // Cobalt ceramic bands & bronze rivets
        ctx.fillStyle = '#3f7688';
        ctx.fillRect(d.x + 3, d.y + 24, d.w - 6, 12);
        ctx.fillRect(d.x + 3, d.y + d.h - 36, d.w - 6, 12);
        ctx.strokeStyle = d.open ? '#fae1a2' : '#9c7442';
        ctx.lineWidth = 2;
        ctx.strokeRect(d.x + 1, d.y + 1, d.w - 2, d.h - 2);

        // Center sun-seal emblem locked onto door
        const cx = d.x + d.w / 2;
        const cy = d.y + d.h / 2;
        ctx.fillStyle = d.open ? '#ffe49e' : '#b88547';
        ctx.beginPath();
        ctx.arc(cx, cy, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawMirrors(ctx, mirrors, state, time) {
      for (const m of mirrors) {
        const isActive = state.activeMirror && state.activeMirror.id === m.id;
        const isNear = state.nearbyMirror && state.nearbyMirror.id === m.id;
        ctx.save();

        // Subtle protractor arc behind adjustable pedestals showing rotatable range
        if (!m.fixed && (isActive || isNear)) {
          const arcAlpha = isActive ? 0.58 : 0.28;
          ctx.strokeStyle = `rgba(247, 217, 150, ${arcAlpha})`;
          ctx.lineWidth = 2;
          ctx.setLineDash([5, 6]);
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius + 32, Math.PI * 1.12, Math.PI * 1.88);
          ctx.stroke();
          ctx.setLineDash([]);

          // Active glowing brass ring halo around pedestal
          const hr = m.radius + 26 + Math.sin(time * 4) * 3;
          ctx.strokeStyle = isActive ? 'rgba(255, 232, 156, 0.85)' : 'rgba(247, 217, 150, 0.45)';
          ctx.lineWidth = isActive ? 2.5 : 1.5;
          ctx.beginPath();
          ctx.arc(m.x, m.y, hr, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw vertical elevator rail behind mirrors with railMinY/railMaxY
        if (typeof m.railMinY === 'number' && typeof m.railMaxY === 'number') {
          ctx.fillStyle = '#332019';
          ctx.fillRect(m.x - 10, m.railMinY - 12, 20, (m.railMaxY - m.railMinY) + 24);
          ctx.fillStyle = '#9f7540';
          ctx.fillRect(m.x - 6, m.railMinY - 12, 4, (m.railMaxY - m.railMinY) + 24);
          ctx.fillRect(m.x + 2, m.railMinY - 12, 4, (m.railMaxY - m.railMinY) + 24);
          // Bronze upper & lower travel stops
          ctx.fillStyle = '#d9ae6d';
          ctx.fillRect(m.x - 16, m.railMinY - 16, 32, 8);
          ctx.fillRect(m.x - 16, m.railMaxY + 8, 32, 8);
          // Subtle tick notches along elevator column
          ctx.fillStyle = 'rgba(255, 232, 178, 0.35)';
          for (let ry = m.railMinY; ry <= m.railMaxY; ry += 28) {
            ctx.fillRect(m.x - 13, ry, 4, 2);
            ctx.fillRect(m.x + 9, ry, 4, 2);
          }
        }

        // Draw horizontal sliding rail track under floor-carriage mirrors
        if (typeof m.railMinX === 'number' && typeof m.railMaxX === 'number') {
          const trackY = (m.pedestalBaseY || 528) - 8;
          ctx.fillStyle = '#2d1c15';
          ctx.fillRect(m.railMinX - 24, trackY, (m.railMaxX - m.railMinX) + 48, 12);
          ctx.fillStyle = '#c49752';
          ctx.fillRect(m.railMinX - 20, trackY + 2, (m.railMaxX - m.railMinX) + 40, 4);
          ctx.fillStyle = '#3f7688';
          ctx.fillRect(m.railMinX - 18, trackY + 7, (m.railMaxX - m.railMinX) + 36, 3);
          // End stoppers
          ctx.fillStyle = '#e5bd75';
          ctx.fillRect(m.railMinX - 28, trackY - 6, 8, 18);
          ctx.fillRect(m.railMaxX + 20, trackY - 6, 8, 18);
        }

        // Fixed overhead ceiling mount bracket OR classic standing pedestal
        if (m.ceilingMount) {
          const topY = m.mountTopY || 120;
          ctx.fillStyle = '#4e3325';
          ctx.fillRect(m.x - 16, topY, 32, m.y - topY - 12);
          ctx.fillStyle = '#8b683b';
          ctx.fillRect(m.x - 24, topY, 48, 12);
          // Bronze fixed cradle yoke dropping from ceiling
          ctx.strokeStyle = '#b4874b';
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x - 32, m.y);
          ctx.quadraticCurveTo(m.x - 28, m.y - 30, m.x, m.y - 30);
          ctx.quadraticCurveTo(m.x + 28, m.y - 30, m.x + 32, m.y);
          ctx.stroke();
          // Bolted brass collar indicating locked reflection point
          ctx.fillStyle = m.isLit ? '#f4c86c' : '#85653b';
          ctx.beginPath();
          ctx.arc(m.x, m.y - 26, 9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Stone-and-bronze pedestal base (or telescoping bronze lift column for vertical rail!)
          const baseY = m.pedestalBaseY;
          if (typeof m.railMinY === 'number') {
            ctx.fillStyle = '#5c3f2e';
            ctx.fillRect(m.x - 14, m.y + 8, 28, Math.max(0, baseY - m.y - 8));
            ctx.fillStyle = '#8b5e3f';
            ctx.fillRect(m.x - 24, baseY - 14, 48, 14);
          } else {
            ctx.fillStyle = '#573a2c';
            ctx.fillRect(m.x - 30, baseY - 14, 60, 14);
            ctx.fillStyle = '#8b5e3f';
            ctx.fillRect(m.x - 22, baseY - 56, 44, 42);
            if (typeof m.railMinX === 'number') {
              // Brass rolling carriage wheels
              ctx.fillStyle = '#e3b366';
              ctx.beginPath();
              ctx.arc(m.x - 18, baseY - 6, 6, 0, Math.PI * 2);
              ctx.arc(m.x + 18, baseY - 6, 6, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#2d1c15';
              ctx.beginPath();
              ctx.arc(m.x - 18, baseY - 6, 2.2, 0, Math.PI * 2);
              ctx.arc(m.x + 18, baseY - 6, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          // Bronze yoke cradling the mirror pivot
          ctx.strokeStyle = '#b4874b';
          ctx.lineWidth = 7;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x - 32, m.y);
          ctx.quadraticCurveTo(m.x - 28, m.y + 28, m.x, m.y + 28);
          ctx.quadraticCurveTo(m.x + 28, m.y + 28, m.x + 32, m.y);
          ctx.stroke();

          // Spinning bronze gear wheel attached to mirror carriage
          ctx.save();
          ctx.translate(m.x, typeof m.railMinY === 'number' ? m.y + 26 : baseY - 34);
          ctx.rotate(m.angle * 3.0);
          ctx.fillStyle = isActive ? '#e3b366' : '#9c7542';
          ctx.beginPath();
          ctx.arc(0, 0, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#2d1c15';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-11, 0);
          ctx.lineTo(11, 0);
          ctx.moveTo(0, -11);
          ctx.lineTo(0, 11);
          ctx.stroke();
          ctx.restore();
        }

        // Rotatable heliostat mirror dish assembly
        ctx.save();
        ctx.translate(m.x, m.y);
        ctx.rotate(m.angle);

        // Bronze rear dish backing
        ctx.fillStyle = '#6c4f2e';
        this._roundRect(ctx, -m.radius, 0, m.radius * 2, 13, 6);
        ctx.fill();
        ctx.strokeStyle = '#c89b5a';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Cobalt glazed ornamental rim
        ctx.fillStyle = '#3f7688';
        ctx.fillRect(-m.radius + 4, 2, m.radius * 2 - 8, 5);

        // Mirror polished face (faces local UP: normal = (sin(a), -cos(a)))
        const litFace = m.isLit !== false;
        ctx.fillStyle = litFace ? '#d9f0f7' : '#5e8896';
        this._roundRect(ctx, -m.radius + 2, -6, m.radius * 2 - 4, 8, 3);
        ctx.fill();
        // Incandescent sun glint hitting the mirror surface center only when receiving sunlight!
        if (litFace) {
          ctx.fillStyle = '#fff9df';
          ctx.fillRect(-20, -7, 40, 5);
        } else {
          ctx.fillStyle = 'rgba(200, 232, 242, 0.35)';
          ctx.fillRect(-14, -6, 28, 3);
        }
        // Subtle normal tick mark pointing outward so rotation angle reads effortlessly
        ctx.fillStyle = '#f7d996';
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.lineTo(-4, -8);
        ctx.lineTo(4, -8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Pivot cap bolts
        ctx.fillStyle = '#e8c179';
        ctx.beginPath();
        ctx.arc(m.x - 32, m.y, 4.5, 0, Math.PI * 2);
        ctx.arc(m.x + 32, m.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    _drawLiveBeams(ctx, beams, time) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.lineCap = 'round';

      for (const b of beams) {
        const flicker = 0.92 + Math.sin(time * 9 + b.sx * 0.03) * 0.08;
        const wOuter = (b.isIncoming ? 34 : 28) * flicker;
        const wMid = (b.isIncoming ? 14 : 11) * flicker;
        const wCore = b.isIncoming ? 5 : 4.5;

        // Soft wide outer amber scatter
        ctx.strokeStyle = b.hitReceptor
          ? 'rgba(255, 224, 128, 0.32)'
          : 'rgba(250, 206, 114, 0.22)';
        ctx.lineWidth = wOuter;
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(b.ex, b.ey);
        ctx.stroke();

        // Crisp golden middle shaft
        ctx.strokeStyle = b.hitReceptor
          ? 'rgba(255, 236, 168, 0.72)'
          : 'rgba(255, 222, 138, 0.56)';
        ctx.lineWidth = wMid;
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(b.ex, b.ey);
        ctx.stroke();

        // Pure incandescent inner sunlight core
        ctx.strokeStyle = 'rgba(255, 252, 235, 0.95)';
        ctx.lineWidth = wCore;
        ctx.beginPath();
        ctx.moveTo(b.sx, b.sy);
        ctx.lineTo(b.ex, b.ey);
        ctx.stroke();

        // Travelling light motes flowing along direction of beam
        const dx = b.ex - b.sx;
        const dy = b.ey - b.sy;
        const dist = Math.hypot(dx, dy);
        const count = Math.max(2, Math.floor(dist / 95));
        for (let i = 0; i < count; i++) {
          const t = ((time * 0.95 + i / count) % 1);
          const mx = b.sx + dx * t;
          const my = b.sy + dy * t;
          ctx.fillStyle = `rgba(255, 250, 224, ${0.75 * Math.sin(t * Math.PI)})`;
          ctx.beginPath();
          ctx.arc(mx, my, 2.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Hit impact starburst / bounce flare
        const flareR = (b.hitReceptor ? 34 : 20) * flicker;
        const fg = ctx.createRadialGradient(b.ex, b.ey, 2, b.ex, b.ey, flareR);
        fg.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
        fg.addColorStop(0.45, 'rgba(255, 206, 102, 0.45)');
        fg.addColorStop(1, 'rgba(255, 206, 102, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(b.ex, b.ey, flareR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawPots(ctx, level) {
      for (const pot of level.pots) {
        if (pot.broken) continue;
        ctx.save();
        ctx.translate(pot.x, pot.y - pot.h / 2);
        ctx.rotate(pot.rot);
        const bodyColor = pot.kind === 'bowl' ? '#518191' : pot.kind === 'vase' ? '#c56b43' : '#ad5635';
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.ellipse(0, 3, pot.w * 0.48, pot.h * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        // Neck & lip
        ctx.fillRect(-pot.w * 0.24, -pot.h * 0.5, pot.w * 0.48, pot.h * 0.22);
        ctx.fillStyle = '#e2b073';
        ctx.fillRect(-pot.w * 0.3, -pot.h * 0.52, pot.w * 0.6, 4);
        // Glazed highlight streak
        ctx.fillStyle = 'rgba(255, 236, 196, 0.28)';
        ctx.beginPath();
        ctx.ellipse(-pot.w * 0.16, 2, 3, pot.h * 0.22, -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    _drawBridgeSockets(ctx, sockets, blocks, time) {
      for (const s of sockets) {
        ctx.save();
        const isLocked = Boolean(s.lockedBlockId);
        const isPos = s.expectedPolarity === 'pos';
        const pulse = 0.65 + Math.sin(time * 4.5 + s.x * 0.02) * 0.35;

        // Recessed brass floor mounting plate
        ctx.fillStyle = '#473022';
        ctx.fillRect(s.x - 8, s.y + s.h - 5, s.w + 16, 11);
        ctx.fillStyle = isLocked ? '#e8c179' : '#9c7542';
        ctx.fillRect(s.x - 5, s.y + s.h - 1, s.w + 10, 4);

        if (!isLocked) {
          // Subtle glowing silhouette outline showing the socket awaits opposite polarity
          const tint = s.repelActive
            ? '255, 112, 92'
            : (isPos ? '255, 118, 96' : '94, 186, 255');
          ctx.strokeStyle = `rgba(${tint}, ${0.42 + pulse * 0.42})`;
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 5]);
          this._roundRect(ctx, s.x + 1, s.y + 1, s.w - 2, s.h - 2, 7);
          ctx.stroke();
          ctx.setLineDash([]);

          // Faint polarity emblem inside empty socket
          const cx = s.x + s.w / 2;
          const cy = s.y + s.h / 2;
          ctx.strokeStyle = `rgba(${tint}, ${0.35 + pulse * 0.35})`;
          ctx.lineWidth = 3.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy);
          ctx.lineTo(cx + 8, cy);
          if (isPos) {
            ctx.moveTo(cx, cy - 8);
            ctx.lineTo(cx, cy + 8);
          }
          ctx.stroke();
        }

        // Cross-chasm repulsion arcs if wrong polarity is placed near socket!
        if (s.repelActive && blocks) {
          const anchor = blocks.find((b) => b.id === s.anchorId);
          if (anchor) {
            const ax = s.x + s.w;
            const ay = s.y + s.h / 2;
            const bx = anchor.x;
            const by = anchor.y + anchor.h / 2;
            const mx = (ax + bx) / 2;
            const my = (ay + by) / 2;
            const repelCol = isPos ? '#73c6ff' : '#ff7b66';
            ctx.strokeStyle = repelCol;
            ctx.globalAlpha = 0.6 + Math.sin(time * 20) * 0.35;
            ctx.lineWidth = 3;
            for (const dir of [-1, 1]) {
              const cx = mx + dir * 16;
              ctx.beginPath();
              ctx.moveTo(cx - dir * 8, my - 13);
              ctx.lineTo(cx, my);
              ctx.lineTo(cx - dir * 8, my + 13);
              ctx.stroke();
            }
          }
        }

        ctx.restore();
      }
    }

    _drawPolarityBridges(ctx, bridges, time) {
      for (const br of bridges) {
        ctx.save();
        if (!br.active) {
          // Blueprint ghost outline across chasm so player immediately sees the gap to span!
          ctx.strokeStyle = 'rgba(247, 217, 150, 0.25)';
          ctx.lineWidth = 2;
          ctx.setLineDash([8, 8]);
          this._roundRect(ctx, br.x, br.y, br.w, br.h, 4);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
          continue;
        }

        const curW = br.w * Math.min(1, br.progress);
        const colL = br.fromPolarity === 'pos' ? '#ff6d5a' : '#4fa8ff';
        const colR = br.toPolarity === 'pos' ? '#ff6d5a' : '#4fa8ff';

        // Soft radiant glow under the stable energy deck
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const under = ctx.createLinearGradient(br.x, br.y, br.x + curW, br.y);
        under.addColorStop(0, br.fromPolarity === 'pos' ? 'rgba(255, 110, 88, 0.42)' : 'rgba(84, 178, 255, 0.42)');
        under.addColorStop(0.5, 'rgba(255, 232, 168, 0.5)');
        under.addColorStop(1, br.toPolarity === 'pos' ? 'rgba(255, 110, 88, 0.42)' : 'rgba(84, 178, 255, 0.42)');
        ctx.fillStyle = under;
        ctx.fillRect(br.x, br.y - 6, curW, br.h + 18);
        ctx.restore();

        // Solid crystallized ceramic-energy deck gradient
        const deckGrad = ctx.createLinearGradient(br.x, br.y, br.x + br.w, br.y);
        deckGrad.addColorStop(0, colL);
        deckGrad.addColorStop(0.5, '#f8e0a0');
        deckGrad.addColorStop(1, colR);
        ctx.fillStyle = deckGrad;
        this._roundRect(ctx, br.x, br.y, curW, br.h, 5);
        ctx.fill();

        // Bright white-gold walkable top surface
        ctx.fillStyle = 'rgba(255, 250, 232, 0.85)';
        ctx.fillRect(br.x + 2, br.y + 1, Math.max(0, curW - 4), 4);

        // Beveled interlocking energy tile seams
        ctx.fillStyle = 'rgba(38, 20, 18, 0.22)';
        for (let tx = br.x + 28; tx < br.x + curW - 10; tx += 30) {
          ctx.fillRect(tx, br.y + 4, 2, br.h - 6);
        }

        // Animated golden shimmer nodes floating underneath the bridge
        const count = Math.max(2, Math.floor(curW / 54));
        for (let i = 0; i < count; i++) {
          const sx = br.x + 24 + i * 54;
          const sy = br.y + br.h + 7 + Math.sin(time * 4 + i * 1.1) * 3;
          ctx.fillStyle = 'rgba(255, 236, 176, 0.62)';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    _drawPolarityLinks(ctx, links, time) {
      ctx.save();
      ctx.lineCap = 'round';
      for (const link of links) {
        const ax = link.a.x + link.a.w / 2;
        const ay = link.a.y + link.a.h / 2;
        const bx = link.b.x + link.b.w / 2;
        const by = link.b.y + link.b.h / 2;
        const dist = Math.hypot(bx - ax, by - ay);
        const mx = (ax + bx) / 2;
        const my = (ay + by) / 2;

        if (link.kind === 'connect') {
          // Braided glowing Red (+) <-> Blue (-) magnetic connection bridge!
          ctx.save();
          ctx.globalCompositeOperation = 'screen';

          // Soft wide energy glow along the bond
          const grad = ctx.createLinearGradient(ax, ay, bx, by);
          const colA = link.a.polarity === 'pos' ? 'rgba(255, 108, 86, 0.55)' : 'rgba(84, 178, 255, 0.55)';
          const colB = link.b.polarity === 'pos' ? 'rgba(255, 108, 86, 0.55)' : 'rgba(84, 178, 255, 0.55)';
          grad.addColorStop(0, colA);
          grad.addColorStop(0.5, 'rgba(255, 232, 168, 0.65)');
          grad.addColorStop(1, colB);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 18;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();

          // Twin undulating sinusoidal strands wrapping around each other
          const nx = -(by - ay) / (dist || 1);
          const ny = (bx - ax) / (dist || 1);
          const steps = 16;
          for (let strand = 0; strand < 2; strand++) {
            const phase = strand * Math.PI;
            ctx.strokeStyle = strand === 0 ? '#ff9d8a' : '#8fd2ff';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            for (let i = 0; i <= steps; i++) {
              const t = i / steps;
              const env = Math.sin(t * Math.PI);
              const wave = Math.sin(t * 10 - time * 9 + phase) * 9 * env;
              const px = ax + (bx - ax) * t + nx * wave;
              const py = ay + (by - ay) * t + ny * wave;
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.stroke();
          }

          // Crisp golden core line
          ctx.strokeStyle = 'rgba(255, 250, 224, 0.92)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();

          // Orbiting midpoint energy spark halo
          const r = 13 + Math.sin(time * 8) * 3;
          const mg = ctx.createRadialGradient(mx, my, 1, mx, my, r);
          mg.addColorStop(0, 'rgba(255, 252, 232, 0.95)');
          mg.addColorStop(1, 'rgba(247, 206, 114, 0)');
          ctx.fillStyle = mg;
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (link.kind === 'repel') {
          // Same-polarity jagged repulsion spark arc pushing outward!
          const sameColor = link.a.polarity === 'pos' ? '#ff6f5c' : '#6cbfff';
          const ux = (bx - ax) / (dist || 1);
          const uy = (by - ay) / (dist || 1);
          const nx = -uy;
          const ny = ux;
          const pulse = 0.55 + Math.sin(time * 18) * 0.35;
          ctx.save();
          ctx.globalAlpha = pulse;
          ctx.strokeStyle = sameColor;
          ctx.lineWidth = 2.6;
          // Two opposing repelling chevron arcs right in the gap
          for (const dir of [-1, 1]) {
            const cx = mx + ux * dir * 10;
            const cy = my + uy * dir * 10;
            ctx.beginPath();
            ctx.moveTo(cx + nx * 10 - ux * dir * 6, cy + ny * 10 - uy * dir * 6);
            ctx.lineTo(cx, cy);
            ctx.lineTo(cx - nx * 10 - ux * dir * 6, cy - ny * 10 - uy * dir * 6);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
      ctx.restore();
    }

    _drawPolarityBlocks(ctx, blocks, state, time) {
      for (const b of blocks) {
        const isPos = b.polarity === 'pos';
        const isNear = state.nearbyBlock && state.nearbyBlock.id === b.id;
        const isCarried = state.carriedBlock && state.carriedBlock.id === b.id;
        const cx = b.x + b.w / 2;
        const cy = b.y + b.h / 2;

        ctx.save();

        // Fixed floor anchor brass mounting socket
        if (b.fixed) {
          ctx.fillStyle = '#4e3325';
          ctx.fillRect(b.x - 8, b.y + b.h - 6, b.w + 16, 12);
          ctx.fillStyle = '#b4874b';
          ctx.fillRect(b.x - 5, b.y + b.h - 2, b.w + 10, 5);
        }

        // Subtle glowing ceramic polarity aura
        const pulse = 0.85 + Math.sin(time * 4 + b.x * 0.02) * 0.15;
        const auraR = (isCarried || isNear) ? 46 : b.connected ? 42 : 34;
        const ag = ctx.createRadialGradient(cx, cy, 4, cx, cy, auraR * pulse);
        if (isPos) {
          ag.addColorStop(0, `rgba(255, 108, 86, ${b.connected ? 0.55 : 0.28})`);
          ag.addColorStop(1, 'rgba(255, 108, 86, 0)');
        } else {
          ag.addColorStop(0, `rgba(82, 178, 255, ${b.connected ? 0.55 : 0.28})`);
          ag.addColorStop(1, 'rgba(82, 178, 255, 0)');
        }
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.arc(cx, cy, auraR * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Beveled glazed ceramic block body
        const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
        if (isPos) {
          grad.addColorStop(0, b.connected ? '#ff7d66' : '#e15744');
          grad.addColorStop(0.55, '#b83529');
          grad.addColorStop(1, '#661d18');
        } else {
          grad.addColorStop(0, b.connected ? '#6fc4ff' : '#3a8fd6');
          grad.addColorStop(0.55, '#2062a3');
          grad.addColorStop(1, '#12365e');
        }
        ctx.fillStyle = grad;
        this._roundRect(ctx, b.x, b.y, b.w, b.h, 7);
        ctx.fill();

        // Highlighted rim (bright golden-white when connected or ready to pick up!)
        ctx.strokeStyle = isNear || isCarried
          ? '#fff3c4'
          : b.connected
            ? (isPos ? '#ffc5b6' : '#bde3ff')
            : (isPos ? '#a12d22' : '#1b4f82');
        ctx.lineWidth = isNear || isCarried ? 3 : 2;
        ctx.stroke();

        // Inner ceramic frame recess
        ctx.strokeStyle = 'rgba(255, 245, 224, 0.22)';
        ctx.lineWidth = 1.5;
        this._roundRect(ctx, b.x + 6, b.y + 6, b.w - 12, b.h - 12, 4);
        ctx.stroke();

        // Corner brass rivets (4 heavier corner bolts on fixed anchor blocks!)
        const rivetColor = b.fixed ? '#e8c076' : 'rgba(247, 217, 150, 0.5)';
        const rr = b.fixed ? 3.2 : 2;
        ctx.fillStyle = rivetColor;
        for (const [rx, ry] of [
          [b.x + 7, b.y + 7],
          [b.x + b.w - 7, b.y + 7],
          [b.x + 7, b.y + b.h - 7],
          [b.x + b.w - 7, b.y + b.h - 7],
        ]) {
          ctx.beginPath();
          ctx.arc(rx, ry, rr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bold glowing polarity symbol: Red (+) or Blue (-)
        ctx.strokeStyle = '#fff9ee';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        // Horizontal bar (both + and -)
        ctx.moveTo(cx - 10, cy);
        ctx.lineTo(cx + 10, cy);
        if (isPos) {
          // Vertical bar for +
          ctx.moveTo(cx, cy - 10);
          ctx.lineTo(cx, cy + 10);
        }
        ctx.stroke();

        // Small sliding runner mark beneath loose (pushable/carryable) blocks
        if (!b.fixed && !isCarried) {
          ctx.fillStyle = '#d9ae6d';
          ctx.fillRect(b.x + 8, b.y + b.h - 2, 10, 3);
          ctx.fillRect(b.x + b.w - 18, b.y + b.h - 2, 10, 3);
        }

        ctx.restore();
      }
    }

    _drawShards(ctx, level, time) {
      for (const s of level.shards) {
        if (s.collected || s.hidden) continue;
        const bob = Math.sin(time * 3.1 + s.bob) * 5;
        const x = s.x;
        const y = s.y + bob;
        const pulse = 0.85 + Math.sin(time * 4.5 + s.bob) * 0.15;

        ctx.save();
        // Radial warm-blue glaze halo
        const r = s.isRelic ? 42 : 28;
        const hg = ctx.createRadialGradient(x, y, 2, x, y, r * pulse);
        if (s.isRelic) {
          hg.addColorStop(0, 'rgba(255, 236, 152, 0.82)');
          hg.addColorStop(0.5, 'rgba(235, 160, 72, 0.35)');
          hg.addColorStop(1, 'rgba(235, 160, 72, 0)');
        } else {
          hg.addColorStop(0, 'rgba(164, 228, 244, 0.72)');
          hg.addColorStop(0.5, 'rgba(79, 139, 160, 0.28)');
          hg.addColorStop(1, 'rgba(79, 139, 160, 0)');
        }
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
        ctx.fill();

        // Faceted diamond shard silhouette
        ctx.translate(x, y);
        ctx.rotate(Math.sin(time * 2 + s.bob) * 0.1);
        const sz = s.isRelic ? 1.25 : 1.0;
        ctx.scale(sz, sz);

        ctx.fillStyle = s.isRelic ? '#f4c55b' : '#4fa1ba';
        ctx.strokeStyle = '#fff2c9';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(10, -2);
        ctx.lineTo(0, 14);
        ctx.lineTo(-10, -2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Bright inner facet
        ctx.fillStyle = s.isRelic ? '#fff5cf' : '#c2f0fb';
        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(5, -2);
        ctx.lineTo(0, 6);
        ctx.lineTo(-5, -2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    }

    _drawPlayer(ctx, player, time) {
      const cx = player.x + player.w / 2;
      const bottom = player.y + player.h;

      // Ground contact shadow directly beneath feet
      if (player.onGround) {
        ctx.fillStyle = 'rgba(18, 10, 8, 0.42)';
        ctx.beginPath();
        ctx.ellipse(cx, bottom + 1, 16 * player.scaleX, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dynamic trailing cerulean glaze scarf (world coordinates)
      if (player.scarf && player.scarf.length > 1) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Outer deep glaze tone
        ctx.strokeStyle = '#2d687b';
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.moveTo(player.scarf[0].x, player.scarf[0].y);
        for (let i = 1; i < player.scarf.length; i++) {
          ctx.lineTo(player.scarf[i].x, player.scarf[i].y);
        }
        ctx.stroke();
        // Brighter inner glaze thread
        ctx.strokeStyle = '#73c6d9';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      }

      ctx.save();
      ctx.translate(cx, bottom);
      ctx.scale(player.facing * player.scaleX, player.scaleY);

      const speedRatio = Math.min(1, Math.abs(player.vx) / 260);
      const runCycle = Math.sin(player.animTime * 11) * speedRatio;
      const idleBreath = Math.sin(time * 2.6) * (1 - speedRatio) * 1.2;

      // Boots / Legs
      ctx.strokeStyle = '#2d1c17';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const leftLeg = player.onGround ? runCycle * 8 : -5;
      const rightLeg = player.onGround ? -runCycle * 8 : 6;
      ctx.beginPath();
      ctx.moveTo(-4, -14);
      ctx.lineTo(-4 + leftLeg, -2);
      ctx.moveTo(4, -14);
      ctx.lineTo(4 + rightLeg, -2);
      ctx.stroke();

      // Layered terracotta apprentice cloak
      ctx.fillStyle = '#c96238';
      ctx.beginPath();
      ctx.moveTo(-12, -11 + idleBreath);
      ctx.lineTo(-9, -32 + idleBreath);
      ctx.lineTo(9, -32 + idleBreath);
      ctx.lineTo(13, -11 + idleBreath);
      ctx.quadraticCurveTo(0, -8 + idleBreath, -12, -11 + idleBreath);
      ctx.closePath();
      ctx.fill();

      // Sun-gold cloak trim & sash
      ctx.fillStyle = '#f2cb79';
      ctx.fillRect(-10, -14 + idleBreath, 20, 3);
      ctx.fillStyle = '#e7a955';
      ctx.beginPath();
      ctx.arc(3, -24 + idleBreath, 3, 0, Math.PI * 2);
      ctx.fill();

      // Glaze blue shoulder wrap
      ctx.fillStyle = '#3f7c91';
      ctx.beginPath();
      ctx.ellipse(0, -31 + idleBreath, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head & warm skin
      ctx.fillStyle = '#dfb086';
      ctx.beginPath();
      ctx.arc(1, -40 + idleBreath, 7.5, 0, Math.PI * 2);
      ctx.fill();

      // Apprentice traveler hood
      ctx.fillStyle = '#9c4327';
      ctx.beginPath();
      ctx.arc(-1, -41 + idleBreath, 8.6, Math.PI * 0.85, Math.PI * 2.15, false);
      ctx.lineTo(-10, -34 + idleBreath);
      ctx.closePath();
      ctx.fill();

      // Determined expressive eye
      ctx.fillStyle = '#261714';
      ctx.beginPath();
      ctx.arc(5, -40 + idleBreath, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawParticles(ctx, particles) {
      for (const p of particles) {
        const lifeRatio = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = lifeRatio * p.alpha;
        ctx.fillStyle = p.color;
        if (p.shape === 'diamond') {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot || 0);
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.4 + lifeRatio * 0.6), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawMotes(ctx, motes, time) {
      ctx.save();
      for (const m of motes) {
        const a = m.alpha * (0.55 + Math.sin(time * 1.4 + m.phase) * 0.45);
        ctx.fillStyle = `rgba(255, 232, 174, ${a})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawForegroundRafters(ctx, level, camera, worldViewW) {
      // Subtle dark silhouette beam ends at very top edge for parallax depth
      ctx.save();
      ctx.fillStyle = 'rgba(20, 12, 10, 0.72)';
      const first = Math.floor(camera.x / 520) * 520;
      for (let x = first; x < camera.x + worldViewW + 520; x += 520) {
        ctx.fillRect(x, 60, 22, 66);
      }
      ctx.restore();
    }

    _drawAtmosphereOverlay(ctx, player, level, time, kilnAwakened) {
      const w = this.viewW;
      const h = this.viewH;
      const progress = Math.max(0, Math.min(1, player.x / level.worldWidth));

      // Gentle amber warmth deepens as the apprentice nears the Ancient Kiln
      if (progress > 0.62 || kilnAwakened) {
        const warmth = kilnAwakened
          ? 0.14 + Math.sin(time * 2) * 0.02
          : (progress - 0.62) * 0.28;
        const g = ctx.createRadialGradient(w * 0.85, h * 0.55, 40, w * 0.85, h * 0.55, w * 0.7);
        g.addColorStop(0, `rgba(245, 164, 72, ${warmth})`);
        g.addColorStop(1, 'rgba(245, 164, 72, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Soft cinematic vignette
      const vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.34, w / 2, h / 2, Math.max(w, h) * 0.74);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(14, 8, 6, 0.48)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    _roundRect(ctx, x, y, w, h, r) {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.beginPath();
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }
  }

  window.CH.WorkshopRenderer = WorkshopRenderer;
})();
