(function () {
  window.CH = window.CH || {};

  // Ray-vs-AABB slab intersection returning smallest positive t in [0, maxT]
  function rayRect(ox, oy, dx, dy, rx, ry, rw, rh, maxT) {
    let tmin = 0;
    let tmax = maxT;
    if (Math.abs(dx) < 1e-6) {
      if (ox < rx || ox > rx + rw) return null;
    } else {
      let t1 = (rx - ox) / dx;
      let t2 = (rx + rw - ox) / dx;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
    if (Math.abs(dy) < 1e-6) {
      if (oy < ry || oy > ry + rh) return null;
    } else {
      let t1 = (ry - oy) / dy;
      let t2 = (ry + rh - oy) / dy;
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
    return tmin > 1 ? tmin : null;
  }

  // Ray-vs-Circle intersection returning smallest positive t in [0, maxT]
  function rayCircle(ox, oy, dx, dy, cx, cy, cr, maxT) {
    const fx = ox - cx;
    const fy = oy - cy;
    const b = 2 * (fx * dx + fy * dy);
    const c = fx * fx + fy * fy - cr * cr;
    const disc = b * b - 4 * c;
    if (disc < 0) return null;
    const sq = Math.sqrt(disc);
    let t = (-b - sq) * 0.5;
    if (t < 2) t = (-b + sq) * 0.5;
    if (t >= 2 && t <= maxT) return t;
    return null;
  }

  class WorkshopGame {
    constructor(canvas, ui, options = {}) {
      this.canvas = canvas;
      this.ui = ui;
      this.options = options;
      this.renderer = new window.CH.WorkshopRenderer(canvas);
      this.audio = new window.CH.WorkshopAudio();

      this.phase = options.initialPhase || 1;
      this.level = null;
      this.mode = options.initialMode || 'title'; // 'title' | 'playing' | 'inspect' | 'controls' | 'complete'
      this.lastTime = 0;
      this.rafId = 0;
      this.elapsed = 0;
      this.runTime = 0;

      // Player physics state
      this.player = null;
      this.respawnPoint = { x: 154, y: 512 };
      this.camera = { x: 0, y: 0, shake: 0, shakeX: 0, shakeY: 0 };

      // Dynamic VFX pools
      this.particles = [];
      this.motes = [];
      this.beams = [];
      this.polarityLinks = [];

      // Stats & contextual state
      this.jumps = 0;
      this.potsNudged = 0;
      this.movedDistance = 0;
      this.mirrorTurns = 0;
      this.polarityConnectionsMade = 0;
      this.bridgesBuilt = 0;
      this.kilnAwakened = false;
      this.sunTimer = 0;
      this.sunProgress = 0.5;
      this.nearbyTablet = null;
      this.nearbyMirror = null;
      this.activeMirror = null;
      this.nearbyBlock = null;
      this.carriedBlock = null;
      this.pointerDraggingMirror = false;
      this.lastPointerX = 0;
      this.beamPulseTimer = 0;
      this.blockSlideTimer = 0;
      this.repelSoundTimer = 0;

      // Input state
      this.keys = { left: false, right: false, jump: false };
      this.jumpBuffer = 0;
      this.coyoteTimer = 0;
      this.stepTimer = 0;

      this._resizeBound = () => this.resize();
      this._loopBound = (ts) => this._loop(ts);

      this.loadPhase(this.phase, this.mode);
      this.resize();
      window.addEventListener('resize', this._resizeBound);
      this._bindInputs();
      this.rafId = requestAnimationFrame(this._loopBound);
    }

    loadPhase(phaseNum, nextMode = 'playing') {
      this.phase = phaseNum;
      if (this.options && typeof this.options.levelFactory === 'function') {
        this.level = this.options.levelFactory();
      } else if (phaseNum === 6) {
        this.level = window.CH.createLevel1Phase6();
      } else if (phaseNum === 5) {
        this.level = window.CH.createLevel1Phase5();
      } else if (phaseNum === 4) {
        this.level = window.CH.createLevel1Phase4();
      } else if (phaseNum === 3) {
        this.level = window.CH.createLevel1Phase3();
      } else if (phaseNum === 2) {
        this.level = window.CH.createLevel1Phase2();
      } else {
        this.level = window.CH.createLevel1Phase1();
      }

      this.mode = nextMode;
      this.runTime = 0;
      this.jumps = 0;
      this.potsNudged = 0;
      this.movedDistance = 0;
      this.mirrorTurns = 0;
      this.polarityConnectionsMade = 0;
      this.bridgesBuilt = 0;
      this.kilnAwakened = false;
      this.sunTimer = 0;
      this.sunProgress = 0;
      this.nearbyTablet = null;
      this.nearbyMirror = null;
      this.activeMirror = null;
      this.nearbyBlock = null;
      this.carriedBlock = null;
      this.pointerDraggingMirror = false;
      this.particles = [];
      this.beams = [];
      this.polarityLinks = [];
      this.keys.left = false;
      this.keys.right = false;
      this.keys.jump = false;
      this.jumpBuffer = 0;
      this.coyoteTimer = 0;

      this.respawnPoint = { x: this.level.spawn.x, y: this.level.spawn.y };
      this.player = this._createPlayer(this.level.spawn.x, this.level.spawn.y);
      this._seedMotes();

      // Snap camera cleanly on start
      const scale = this._getScale();
      const vw = this.renderer.viewW / scale;
      const vh = this.renderer.viewH / scale;
      this.camera.x = this._clamp(this.player.x - vw * 0.32, 0, Math.max(0, this.level.worldWidth - vw));
      this.camera.y = this._clamp(560 - vh * 0.78, 40, Math.max(40, this.level.worldHeight - vh));
      this.camera.shake = 0;

      if (this.level.mirrors) {
        this._updateBeams(0);
      }
      if (this.level.polarityBlocks) {
        this._updatePolarity(0);
      }

      this._syncOverlays();
      this._updateHUD();
    }

    _createPlayer(x, y) {
      const scarf = [];
      for (let i = 0; i < 6; i++) {
        scarf.push({ x: x + 12 - i * 6, y: y + 18 });
      }
      return {
        x,
        y,
        w: 24,
        h: 48,
        vx: 0,
        vy: 0,
        facing: 1,
        onGround: false,
        surface: 'stone',
        scaleX: 1,
        scaleY: 1,
        animTime: 0,
        scarf,
        standingPlatform: null,
      };
    }

    _seedMotes() {
      this.motes = [];
      const count = Math.min(72, Math.floor(this.level.worldWidth / 52));
      for (let i = 0; i < count; i++) {
        this.motes.push({
          x: Math.random() * this.level.worldWidth,
          y: 130 + Math.random() * 440,
          r: 1.1 + Math.random() * 1.9,
          vx: 6 + Math.random() * 12,
          vy: -4 + Math.random() * 8,
          alpha: 0.16 + Math.random() * 0.32,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    start(phaseNum) {
      this.audio.unlock();
      if (phaseNum && phaseNum !== this.phase) {
        this.loadPhase(phaseNum, 'playing');
      } else {
        this.mode = 'playing';
        this._syncOverlays();
      }
      this.audio.playCheckpoint();
    }

    restartPhase() {
      this.audio.unlock();
      this.audio.playSoftReset();
      this.loadPhase(this.phase, 'playing');
    }

    switchPhase(targetPhase) {
      this.audio.unlock();
      const target = targetPhase || (this.phase < 6 ? this.phase + 1 : 1);
      if (this.options && typeof this.options.onNavigate === 'function') {
        this.options.onNavigate(target);
        return;
      }
      this.loadPhase(target, 'playing');
      this.audio.playCheckpoint();
    }

    keepExploring() {
      this.mode = 'playing';
      this._syncOverlays();
    }

    toggleControls() {
      if (this.mode === 'title' || this.mode === 'complete') return;
      if (this.mode === 'controls') {
        this.mode = 'playing';
      } else {
        this.mode = 'controls';
        this._releaseMirror();
      }
      this._syncOverlays();
    }

    closeInspect() {
      if (this.mode === 'inspect') {
        this.mode = 'playing';
        this._syncOverlays();
      }
    }

    toggleAudio() {
      this.audio.unlock();
      const muted = this.audio.toggleMute();
      this.ui.setMuted(muted);
    }

    resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      this.renderer.resize(w, h);
    }

    _getScale() {
      return Math.max(0.76, Math.min(1.22, this.renderer.viewH / 680));
    }

    _screenToWorld(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const scale = this._getScale();
      return {
        x: (clientX - rect.left) / scale + this.camera.x,
        y: (clientY - rect.top) / scale + this.camera.y,
      };
    }

    _bindInputs() {
      window.addEventListener('keydown', (e) => {
        const code = e.code;
        if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(code)) {
          e.preventDefault();
        }
        this.audio.unlock();

        if (code === 'KeyM') {
          this.toggleAudio();
          return;
        }

        if (code === 'Slash' && e.shiftKey || code === 'F1') {
          this.toggleControls();
          return;
        }

        if (code === 'Escape') {
          if (this.activeMirror) {
            this._releaseMirror();
          } else if (this.mode === 'inspect') {
            this.closeInspect();
          } else if (this.mode === 'controls') {
            this.toggleControls();
          }
          return;
        }

        if (this.mode === 'title' && (code === 'Enter' || code === 'Space')) {
          this.start(this.phase);
          return;
        }

        if (this.mode === 'inspect' && (code === 'KeyE' || code === 'Enter' || code === 'Space')) {
          this.closeInspect();
          return;
        }

        if (this.mode === 'controls' && (code === 'Enter' || code === 'Space')) {
          this.toggleControls();
          return;
        }

        if (code === 'KeyR' && (this.mode === 'playing' || this.mode === 'complete')) {
          this.restartPhase();
          return;
        }

        if (this.mode !== 'playing') return;

        if (code === 'ArrowLeft' || code === 'KeyA') this.keys.left = true;
        if (code === 'ArrowRight' || code === 'KeyD') this.keys.right = true;
        if (code === 'ArrowUp' || code === 'KeyW') this.keys.up = true;
        if (code === 'ArrowDown' || code === 'KeyS') this.keys.down = true;

        if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
          const slidingRail =
            this.activeMirror &&
            (code === 'ArrowUp' || code === 'KeyW') &&
            (typeof this.activeMirror.railMinY === 'number' || typeof this.activeMirror.railMinX === 'number');
          if (!slidingRail) {
            if (this.activeMirror) {
              this._releaseMirror();
            }
            if (!this.keys.jump) {
              this.jumpBuffer = 0.14;
            }
            this.keys.jump = true;
          }
        }

        if (code === 'KeyE') {
          this._handleInteract();
        }
      });

      window.addEventListener('keyup', (e) => {
        const code = e.code;
        if (code === 'ArrowLeft' || code === 'KeyA') this.keys.left = false;
        if (code === 'ArrowRight' || code === 'KeyD') this.keys.right = false;
        if (code === 'ArrowUp' || code === 'KeyW') this.keys.up = false;
        if (code === 'ArrowDown' || code === 'KeyS') this.keys.down = false;
        if (code === 'Space' || code === 'ArrowUp' || code === 'KeyW') {
          this.keys.jump = false;
          // Variable jump height cut
          if (this.player && this.player.vy < -170) {
            this.player.vy *= 0.56;
          }
        }
      });

      // Allow intuitive direct mouse/touch dragging on adjustable Bronze Heliostat Mirrors!
      this.canvas.addEventListener('pointerdown', (e) => {
        if (this.mode !== 'playing' || !this.level.mirrors) return;
        this.audio.unlock();
        const wp = this._screenToWorld(e.clientX, e.clientY);
        for (const m of this.level.mirrors) {
          if (m.fixed) continue;
          const distDish = Math.hypot(wp.x - m.x, wp.y - m.y);
          const nearCarriage =
            typeof m.railMinX === 'number' &&
            Math.abs(wp.x - m.x) <= 44 &&
            wp.y >= m.y + 18 &&
            wp.y <= (m.pedestalBaseY || m.y + 60) + 18;
          if (distDish <= m.radius + 48 || nearCarriage) {
            this.activeMirror = m;
            this.pointerDraggingMirror = true;
            this.pointerDraggingRail = Boolean(e.shiftKey || (nearCarriage && distDish > m.radius + 16));
            this.lastPointerX = e.clientX;
            this.lastPointerY = e.clientY;
            this.audio.playMirrorGrab(true);
            this._syncPromptUI();
            this.canvas.setPointerCapture(e.pointerId);
            e.preventDefault();
            return;
          }
        }
      });

      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.pointerDraggingMirror || !this.activeMirror) return;
        const dx = e.clientX - this.lastPointerX;
        const dy = e.clientY - this.lastPointerY;
        this.lastPointerX = e.clientX;
        this.lastPointerY = e.clientY;
        if (this.pointerDraggingRail) {
          if (typeof this.activeMirror.railMinY === 'number') {
            this._slideMirror(this.activeMirror, 'y', dy / this._getScale());
          } else if (typeof this.activeMirror.railMinX === 'number') {
            this._slideMirror(this.activeMirror, 'x', dx / this._getScale());
          }
        } else {
          this._rotateMirror(this.activeMirror, dx * 0.0085);
        }
      });

      const endDrag = () => {
        if (this.pointerDraggingMirror) {
          this.pointerDraggingMirror = false;
          this.pointerDraggingRail = false;
          // Keep keyboard control if player is standing next to mirror; otherwise release cleanly
          if (!this.nearbyMirror) {
            this._releaseMirror();
          }
        }
      };
      this.canvas.addEventListener('pointerup', endDrag);
      this.canvas.addEventListener('pointercancel', endDrag);
    }

    handleTouchButton(action, pressed) {
      this.audio.unlock();
      if (action === 'left') this.keys.left = pressed;
      if (action === 'right') this.keys.right = pressed;
      if (action === 'jump') {
        if (pressed) {
          if (this.activeMirror) this._releaseMirror();
          this.jumpBuffer = 0.14;
          this.keys.jump = true;
        } else {
          this.keys.jump = false;
          if (this.player && this.player.vy < -170) this.player.vy *= 0.56;
        }
      }
      if (action === 'interact' && pressed && this.mode === 'playing') {
        this._handleInteract();
      }
    }

    _handleInteract() {
      if (this.activeMirror) {
        this._releaseMirror();
        return;
      }
      if (this.carriedBlock) {
        this._dropCarriedBlock();
        return;
      }
      if (this.nearbyMirror) {
        this.activeMirror = this.nearbyMirror;
        this.player.vx = 0;
        this.audio.playMirrorGrab(true);
        this._syncPromptUI();
        return;
      }
      if (this.nearbyBlock) {
        this.carriedBlock = this.nearbyBlock;
        this.carriedBlock.vx = 0;
        this.audio.playMirrorGrab(true);
        this._syncPromptUI();
        return;
      }
      if (this.nearbyTablet) {
        this.nearbyTablet.read = true;
        this.audio.playInspect();
        this.mode = 'inspect';
        this.ui.showInspect(this.nearbyTablet);
        this._syncOverlays();
      }
    }

    _dropCarriedBlock() {
      const b = this.carriedBlock;
      if (!b) return;
      const p = this.player;
      // Place slightly ahead of player, clamped neatly within track bounds & resting cleanly on platform!
      let targetX = p.x + p.w / 2 + p.facing * (b.w * 0.65 + 14) - b.w / 2;
      targetX = this._clamp(targetX, b.minX, b.maxX);
      // Drop onto exact floor/platform surface below player (supports elevated secret shelves!)
      const footY = p.y + p.h;
      let targetY = footY - b.h;
      const dropCenterX = targetX + b.w / 2;
      let bestFloorY = null;
      for (const plat of this.level.platforms) {
        if (plat.type === 'wall') continue;
        if (plat.type === 'sunbridge' && !plat.active) continue;
        if (dropCenterX >= plat.x && dropCenterX <= plat.x + plat.w && plat.y >= footY - 12) {
          if (bestFloorY === null || plat.y < bestFloorY) bestFloorY = plat.y;
        }
      }
      if (bestFloorY !== null) targetY = bestFloorY - b.h;
      // Avoid overlapping another block horizontally on drop — nudge gently aside if overlapping
      for (const other of this.level.polarityBlocks || []) {
        if (other === b) continue;
        if (Math.abs(targetY - other.y) < 30 && Math.abs(targetX - other.x) < (b.w + other.w) * 0.52) {
          const pushDir = targetX >= other.x ? 1 : -1;
          targetX = this._clamp(other.x + pushDir * (other.w + 8), b.minX, b.maxX);
        }
      }
      b.x = targetX;
      b.y = targetY;
      b.vx = 0;
      this.carriedBlock = null;
      this.audio.playLand(0.45, 'clay');
      this._spawnDustBurst(b.x + b.w / 2, b.y + b.h, 6, b.polarity === 'pos' ? 'rgba(255, 140, 120, 0.72)' : 'rgba(130, 198, 255, 0.72)');
      this._syncPromptUI();
    }

    _releaseMirror() {
      if (!this.activeMirror) return;
      this.activeMirror = null;
      this.pointerDraggingMirror = false;
      this.audio.playMirrorGrab(false);
      this._syncPromptUI();
    }

    _rotateMirror(mirror, deltaRad) {
      const prev = mirror.angle;
      mirror.angle = this._clamp(mirror.angle + deltaRad, mirror.minAngle, mirror.maxAngle);
      const actual = Math.abs(mirror.angle - prev);
      if (actual > 0.0001) {
        this.mirrorTurns += actual;
        const step = Math.round(mirror.angle / 0.09);
        if (step !== mirror.lastTickStep) {
          mirror.lastTickStep = step;
          const norm = (mirror.angle - mirror.minAngle) / (mirror.maxAngle - mirror.minAngle);
          this.audio.playMirrorTick(norm);
        }
        this._spawnDustBurst(mirror.x, mirror.y, 1, 'rgba(247, 217, 150, 0.7)');
      }
    }

    _loop(timestamp) {
      if (!this.lastTime) this.lastTime = timestamp;
      const dt = Math.min(0.04, Math.max(0.001, (timestamp - this.lastTime) / 1000));
      this.lastTime = timestamp;
      this.elapsed += dt;

      this._update(dt);
      this._render();

      this.rafId = requestAnimationFrame(this._loopBound);
    }

    _update(dt) {
      // Ambient dust motes always drift softly
      for (const m of this.motes) {
        m.x += m.vx * dt;
        m.y += (m.vy + Math.sin(this.elapsed * 0.8 + m.phase) * 5) * dt;
        if (m.x > this.level.worldWidth) m.x = 0;
        if (m.y < 120) m.y = 560;
        if (m.y > 580) m.y = 140;
      }

      // Always simulate live sunlight beams & polarity arcs (even on title screen for living beauty!)
      if (this.level.movingSun) {
        this._updateMovingSun(this.mode === 'playing' ? dt : dt * 0.35);
      }
      if (this.level.receptors) {
        this._updateMovingReceptors(this.mode === 'playing' ? dt : dt * 0.35);
      }
      if (this.level.mirrors) {
        this._updateBeams(dt);
      }

      if (this.mode === 'playing') {
        this.runTime += dt;
        this._updateActiveMirrorInput(dt);
        this._updatePlayer(dt);
        if (this.level.polarityBlocks) {
          this._updatePolarity(dt);
        }
        this._updatePlatforms(dt);
        this._updateDoors(dt);
        this._updatePots(dt);
        this._updateShards();
        this._updateThermalCracks(dt);
        this._updateCheckpoints(dt);
        this._updateProximity();
        this._checkGoal();
      } else {
        // Gentle idle breathing for scarf/dust even during title/overlay
        this._updateScarf(dt);
        if (this.level.polarityBlocks) {
          this._updatePolarity(0);
        }
        this._updatePlatforms(dt);
        this._updateDoors(dt);
      }

      this._updateParticles(dt);
      this._updateCamera(dt);
      this._updateHUD();
      this._syncPromptUI();
    }

    _slideMirror(mirror, axis, deltaPx) {
      if (axis === 'y' && typeof mirror.railMinY === 'number') {
        const prev = mirror.y;
        mirror.y = this._clamp(mirror.y + deltaPx, mirror.railMinY, mirror.railMaxY);
        if (Math.abs(mirror.y - prev) > 0.05) {
          this.mirrorSlides = (this.mirrorSlides || 0) + Math.abs(mirror.y - prev);
          this.blockSlideTimer -= 0.016;
          if (this.blockSlideTimer <= 0) {
            this.blockSlideTimer = 0.14;
            this.audio.playBlockSlide();
          }
        }
      } else if (axis === 'x' && typeof mirror.railMinX === 'number') {
        const prev = mirror.x;
        mirror.x = this._clamp(mirror.x + deltaPx, mirror.railMinX, mirror.railMaxX);
        if (Math.abs(mirror.x - prev) > 0.05) {
          this.mirrorSlides = (this.mirrorSlides || 0) + Math.abs(mirror.x - prev);
          this.blockSlideTimer -= 0.016;
          if (this.blockSlideTimer <= 0) {
            this.blockSlideTimer = 0.14;
            this.audio.playBlockSlide();
          }
        }
      }
    }

    _updateActiveMirrorInput(dt) {
      if (!this.activeMirror) return;
      const m = this.activeMirror;
      const rotDir = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
      if (rotDir !== 0) {
        this._rotateMirror(m, rotDir * 1.15 * dt);
      }
      const railDir = (this.keys.down ? 1 : 0) - (this.keys.up ? 1 : 0);
      if (railDir !== 0) {
        if (typeof m.railMinY === 'number') {
          this._slideMirror(m, 'y', railDir * 155 * dt);
        } else if (typeof m.railMinX === 'number') {
          this._slideMirror(m, 'x', -railDir * 165 * dt);
        }
      }
      // Also auto-update player facing toward mirror center
      const pCx = this.player.x + this.player.w / 2;
      if (Math.abs(pCx - m.x) > 4) {
        this.player.facing = pCx < m.x ? 1 : -1;
      }
    }

    _updatePlayer(dt) {
      const p = this.player;
      const prevBottom = p.y + p.h;
      const prevX = p.x;

      if (this.activeMirror) {
        // Hold steady while turning the heliostat wheel
        p.vx *= Math.pow(0.001, dt);
      } else {
        const moveInput = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
        const maxSpeed = 278;
        const accel = p.onGround ? 1950 : 1280;
        const decel = p.onGround ? 2100 : 520;

        if (moveInput !== 0) {
          p.vx += moveInput * accel * dt;
          p.vx = this._clamp(p.vx, -maxSpeed, maxSpeed);
          p.facing = moveInput;
        } else {
          if (Math.abs(p.vx) <= decel * dt) {
            p.vx = 0;
          } else {
            p.vx -= Math.sign(p.vx) * decel * dt;
          }
        }
      }

      // Coyote time & jump buffer for responsive, joyful beginner platforming
      if (p.onGround) {
        this.coyoteTimer = 0.12;
      } else {
        this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
      }
      if (this.jumpBuffer > 0) {
        this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
      }

      if (this.jumpBuffer > 0 && this.coyoteTimer > 0 && !this.activeMirror) {
        p.vy = -515;
        p.onGround = false;
        p.standingPlatform = null;
        this.coyoteTimer = 0;
        this.jumpBuffer = 0;
        this.jumps++;
        p.scaleX = 0.82;
        p.scaleY = 1.2;
        this.audio.playJump();
        this._spawnDustBurst(p.x + p.w / 2, p.y + p.h, 7, 'rgba(232, 198, 146, 0.72)');
      }

      // Gravity
      const gravity = p.vy < 0 ? 1120 : 1380;
      p.vy = Math.min(760, p.vy + gravity * dt);

      // Build list of solid blockers (platforms + closed sanctuary doors + uncarried polarity blocks)
      const solidX = [];
      for (const plat of this.level.platforms) {
        if (plat.oneWay) continue;
        if (plat.type === 'sunbridge' && !plat.active) continue;
        if (plat.type === 'unstable' && plat.collapsed) continue;
        solidX.push(plat);
      }
      if (this.level.doors) {
        for (const d of this.level.doors) {
          if (d.openAmount < 0.75) {
            solidX.push({ x: d.x, y: d.y, w: d.w, h: d.h });
          }
        }
      }
      if (this.level.polarityBlocks) {
        for (const b of this.level.polarityBlocks) {
          if (this.carriedBlock === b) continue;
          solidX.push({ x: b.x, y: b.y, w: b.w, h: b.h, isPolarityBlock: true, ref: b });
        }
      }

      // Horizontal move & collide (plus silky block pushing!)
      p.x += p.vx * dt;
      for (const b of solidX) {
        if (this._overlap(p.x, p.y, p.w, p.h, b.x, b.y, b.w, b.h)) {
          if (b.isPolarityBlock && !b.ref.fixed && p.onGround && Math.abs(p.vx) > 20) {
            const pb = b.ref;
            const pushDir = p.vx > 0 ? 1 : -1;
            const prevBx = pb.x;
            pb.x = this._clamp(pb.x + p.vx * 0.62 * dt, pb.minX, pb.maxX);
            // Stop cleanly against neighboring blocks on the same row
            for (const other of this.level.polarityBlocks) {
              if (other === pb || this.carriedBlock === other) continue;
              if (this._overlap(pb.x, pb.y, pb.w, pb.h, other.x, other.y, other.w, other.h)) {
                pb.x = pushDir > 0 ? other.x - pb.w : other.x + other.w;
              }
            }
            if (Math.abs(pb.x - prevBx) > 0.05) {
              this.blockSlideTimer -= dt;
              if (this.blockSlideTimer <= 0) {
                this.blockSlideTimer = 0.14;
                this.audio.playBlockSlide();
                this._spawnDustBurst(pb.x + pb.w / 2, pb.y + pb.h, 2, 'rgba(222, 184, 134, 0.52)');
              }
            }
          }
          if (p.vx > 0) {
            p.x = b.x - p.w;
          } else if (p.vx < 0) {
            p.x = b.x + b.w;
          }
          p.vx = 0;
        }
      }

      // Vertical move & collide
      const wasGround = p.onGround;
      const fallSpeed = p.vy;
      p.y += p.vy * dt;
      p.onGround = false;
      p.standingPlatform = null;

      const allY = [...this.level.platforms];
      if (this.level.doors) {
        for (const d of this.level.doors) {
          if (d.openAmount < 0.75) {
            allY.push({ x: d.x, y: d.y, w: d.w, h: d.h, surface: 'stone' });
          }
        }
      }
      if (this.level.polarityBlocks) {
        for (const b of this.level.polarityBlocks) {
          if (this.carriedBlock === b) continue;
          allY.push({ x: b.x, y: b.y, w: b.w, h: b.h, surface: 'clay' });
        }
      }
      if (this.level.polarityBridges) {
        for (const br of this.level.polarityBridges) {
          if (br.active && br.progress > 0.35) {
            allY.push({ x: br.x, y: br.y, w: br.w * br.progress, h: br.h, oneWay: true, surface: 'stone' });
          }
        }
      }

      for (const plat of allY) {
        if (plat.type === 'sunbridge' && !plat.active) continue;
        if (plat.type === 'unstable' && plat.collapsed) continue;
        if (plat.oneWay) {
          if (p.vy >= 0 && prevBottom <= plat.y + 12 &&
            p.x + p.w > plat.x + 2 && p.x < plat.x + plat.w - 2 &&
            p.y + p.h >= plat.y && p.y + p.h <= plat.y + plat.h + 18) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.onGround = true;
            p.surface = plat.surface || 'wood';
            p.standingPlatform = plat;
          }
          continue;
        }

        if (this._overlap(p.x, p.y, p.w, p.h, plat.x, plat.y, plat.w, plat.h)) {
          if (p.vy >= 0 && prevBottom <= plat.y + 20) {
            p.y = plat.y - p.h;
            p.vy = 0;
            p.onGround = true;
            p.surface = plat.surface || 'stone';
            p.standingPlatform = plat;
          } else if (p.vy < 0) {
            p.y = plat.y + plat.h;
            p.vy = 0;
          }
        }
      }

      // Soft landing polish + audio + swaying plank spring dip
      if (p.onGround && !wasGround && fallSpeed > 130) {
        const impact = this._clamp(fallSpeed / 560, 0.25, 1);
        p.scaleX = 1 + 0.18 * impact;
        p.scaleY = 1 - 0.18 * impact;
        this.audio.playLand(impact, p.surface);
        this._spawnDustBurst(p.x + p.w / 2, p.y + p.h, Math.floor(4 + impact * 6), 'rgba(222, 184, 134, 0.65)');
        if (p.standingPlatform && p.standingPlatform.type === 'sway') {
          p.standingPlatform.velY += 130 * impact;
        }
      }

      // Footstep foley & subtle dust puffs while walking
      if (p.onGround && Math.abs(p.vx) > 45) {
        p.animTime += dt * (Math.abs(p.vx) / 220);
        this.stepTimer -= dt;
        if (this.stepTimer <= 0) {
          this.stepTimer = 0.28 / Math.max(0.7, Math.abs(p.vx) / 240);
          this.audio.playStep(p.surface);
          this._spawnDustBurst(p.x + p.w / 2, p.y + p.h, 2, 'rgba(218, 178, 128, 0.45)');
        }
      } else {
        this.stepTimer = 0.08;
      }

      this.movedDistance += Math.abs(p.x - prevX);

      // Squash-and-stretch spring recovery
      p.scaleX += (1 - p.scaleX) * Math.min(1, dt * 14);
      p.scaleY += (1 - p.scaleY) * Math.min(1, dt * 14);

      // Safety fallback respawn if ever outside bounds (never lose placed blocks!)
      if (p.y > this.level.killY) {
        this._respawnPlayer();
      }

      this._updateScarf(dt);
    }

    _respawnPlayer() {
      const p = this.player;
      p.x = this.respawnPoint.x;
      p.y = this.respawnPoint.y;
      p.vx = 0;
      p.vy = 0;
      if (this.carriedBlock && typeof this.carriedBlock.homeX === 'number') {
        this.carriedBlock.x = this.carriedBlock.homeX;
        this.carriedBlock.y = this.carriedBlock.homeY;
        this.carriedBlock = null;
      }
      this.audio.playSoftReset();
    }

    _updateThermalCracks(dt) {
      const cracks = this.level.thermalCracks;
      if (!cracks || !cracks.length) return;
      const p = this.player;
      for (const c of cracks) {
        if (c.cyclePeriod) {
          c.timer = ((c.timer || 0) + dt) % c.cyclePeriod;
          const activeDur = c.activeDuration || c.cyclePeriod * 0.45;
          const warnDur = c.warningDuration || 1.2;
          const t = (c.timer + (c.phaseOffset || 0)) % c.cyclePeriod;
          if (t < activeDur) {
            c.state = 'active';
          } else if (t > c.cyclePeriod - warnDur) {
            c.state = 'warning';
          } else {
            c.state = 'cool';
          }
        } else {
          c.state = c.state || 'active';
        }

        if (c.state === 'active') {
          const hitX = p.x + 4 < c.x + c.w - 4 && p.x + p.w - 4 > c.x + 4;
          const hitY = p.y + p.h > c.y - 3 && p.y < c.y + (c.h || 16);
          if (hitX && hitY) {
            this._spawnBurst(p.x + p.w / 2, p.y + p.h, 22, '#ff7b3b');
            this.camera.shake = Math.max(this.camera.shake, 8);
            this._respawnPlayer();
            return;
          }
        }
      }
    }

    _updateScarf(dt) {
      const p = this.player;
      const anchorX = p.x + p.w / 2 - p.facing * 5;
      const anchorY = p.y + 18;
      p.scarf[0].x = anchorX;
      p.scarf[0].y = anchorY;

      for (let i = 1; i < p.scarf.length; i++) {
        const prev = p.scarf[i - 1];
        const curr = p.scarf[i];
        // Soft workshop breeze drifting right-to-left or opposite player velocity
        curr.x += (-p.facing * 26 - p.vx * 0.14) * dt;
        curr.y += (Math.sin(this.elapsed * 3.5 + i * 0.9) * 18 + 14) * dt;
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const dist = Math.hypot(dx, dy) || 1;
        const target = 6.2;
        if (dist > target) {
          curr.x = prev.x + (dx / dist) * target;
          curr.y = prev.y + (dy / dist) * target;
        }
      }
    }

    _updatePlatforms(dt) {
      for (const plat of this.level.platforms) {
        if (plat.type === 'sway') {
          const k = 42;
          const damp = 4.6;
          const targetDip = (this.player && this.player.standingPlatform === plat) ? 10 : 0;
          const force = (targetDip - plat.dip) * k - plat.velY * damp;
          plat.velY += force * dt;
          plat.dip += plat.velY * dt;
          const newY = plat.baseY + plat.dip;
          const dy = newY - plat.y;
          plat.y = newY;
          if (this.player && this.player.standingPlatform === plat) {
            this.player.y += dy;
          }
        } else if (plat.type === 'sunbridge' && plat.active) {
          plat.appearAlpha = Math.min(1, (plat.appearAlpha || 0) + dt * 2.2);
        } else if (plat.type === 'unstable') {
          const standing = Boolean(this.player && this.player.standingPlatform === plat);
          const stableTime = plat.stableTime || 1.25;
          const respawnTime = plat.respawnTime || 2.6;
          if (plat.collapsed) {
            plat.collapseTimer = (plat.collapseTimer || 0) - dt;
            if (plat.collapseTimer <= 0) {
              plat.collapsed = false;
              plat.triggered = false;
              plat.unstableTimer = 0;
            }
          } else {
            if (standing || plat.autoCycle) {
              plat.triggered = true;
            }
            if (plat.triggered) {
              plat.unstableTimer = (plat.unstableTimer || 0) + dt;
              if (plat.unstableTimer >= stableTime) {
                plat.collapsed = true;
                plat.collapseTimer = respawnTime;
                this._spawnBurst(plat.x + plat.w / 2, plat.y + plat.h / 2, 16, '#ff7d40');
              }
            }
          }
        }
      }
    }

    _updateDoors(dt) {
      if (!this.level.doors) return;
      for (const d of this.level.doors) {
        const target = d.open ? 1 : 0;
        d.openAmount += (target - d.openAmount) * Math.min(1, dt * 2.4);
        d.y = d.closedY + (d.openY - d.closedY) * d.openAmount;
      }
    }

    _updateMovingSun(dt) {
      const ms = this.level.movingSun;
      if (!ms) return;
      this.sunTimer += dt;
      const cycle = ms.period || 28;
      const u = 0.5 - 0.5 * Math.cos((this.sunTimer / cycle) * Math.PI * 2);
      this.sunProgress = u;

      const paths = Array.isArray(ms.paths) ? ms.paths : [ms];
      for (let i = 0; i < paths.length; i++) {
        const p = paths[i];
        const ang = p.startAngle + (p.endAngle - p.startAngle) * u;
        const sx = p.centerX + Math.cos(ang) * p.radiusX;
        const sy = p.centerY + Math.sin(ang) * p.radiusY;

        const mirror = (this.level.mirrors || []).find((m) => m.id === p.mirrorId);
        if (mirror) {
          mirror.sourceX = sx;
          mirror.sourceY = sy;
          const dx = mirror.x - sx;
          const dy = (mirror.y - 3) - sy;
          const len = Math.hypot(dx, dy) || 1;
          mirror.incomingDir = { x: dx / len, y: dy / len };
        }

        const winIdx = typeof p.windowIndex === 'number' ? p.windowIndex : i;
        if ((p.syncWindow || ms.syncWindow) && Array.isArray(this.level.sunWindows) && this.level.sunWindows[winIdx]) {
          this.level.sunWindows[winIdx].x = sx;
          this.level.sunWindows[winIdx].y = sy;
        }
      }
    }

    _updateMovingReceptors(dt) {
      const receptors = this.level.receptors || [];
      for (const r of receptors) {
        const m = r.motion;
        if (!m) continue;
        if (m.stopWhenActive && r.active) continue;
        r.motionTimer = (r.motionTimer || 0) + dt;
        const period = m.period || 12;
        const phase = m.phaseOffset || 0;
        const u = 0.5 - 0.5 * Math.cos(((r.motionTimer + phase) / period) * Math.PI * 2);
        r.x = m.startX + (m.endX - m.startX) * u;
        r.y = m.startY + (m.endY - m.startY) * u;
        r.motionProgress = u;
      }
    }

    _updateBeams(dt) {
      this.beams = [];
      const mirrors = this.level.mirrors || [];
      const receptors = this.level.receptors || [];

      for (const r of receptors) {
        r.litThisFrame = false;
      }
      for (const m of mirrors) {
        m.wasLit = Boolean(m.isLit);
        m.isLit = m.receivesSunlight !== false;
      }

      // Trace every primary sunlit mirror with recursive multi-bounce raycasting (up to 8 bounces)
      for (const sourceMirror of mirrors) {
        if (sourceMirror.receivesSunlight === false) continue;

        this.beams.push({
          sx: sourceMirror.sourceX,
          sy: sourceMirror.sourceY,
          ex: sourceMirror.x,
          ey: sourceMirror.y - 3,
          isIncoming: true,
          hitReceptor: false,
        });

        let curMirror = sourceMirror;
        let hitX = sourceMirror.x;
        let hitY = sourceMirror.y - 3;
        let dx = sourceMirror.incomingDir.x;
        let dy = sourceMirror.incomingDir.y;
        const visited = new Set([curMirror.id]);

        for (let bounce = 0; bounce < 8; bounce++) {
          // True law of reflection off mirror normal n = (sin(a), -cos(a))
          const nx = Math.sin(curMirror.angle);
          const ny = -Math.cos(curMirror.angle);
          const dot = dx * nx + dy * ny;
          // Stop cleanly if ray hits the dark rear backing of a relay mirror
          if (bounce > 0 && dot >= 0.04) {
            break;
          }
          const rx = dx - 2 * dot * nx;
          const ry = dy - 2 * dot * ny;
          const rLen = Math.hypot(rx, ry) || 1;
          const ux = rx / rLen;
          const uy = ry / rLen;

          let bestT = 1350;
          let hitReceptor = null;
          let hitMirror = null;

          // Check solid world geometry
          for (const p of this.level.platforms) {
            if (p.oneWay || p.type === 'sunbridge') continue;
            const t = rayRect(hitX, hitY, ux, uy, p.x, p.y, p.w, p.h, bestT);
            if (t !== null && t < bestT) bestT = t;
          }
          // Ceiling line
          if (uy < -0.001) {
            const tCeil = (122 - hitY) / uy;
            if (tCeil > 2 && tCeil < bestT) bestT = tCeil;
          }
          // Closed sanctuary doors
          if (this.level.doors) {
            for (const d of this.level.doors) {
              if (d.openAmount < 0.75) {
                const t = rayRect(hitX, hitY, ux, uy, d.x, d.y, d.w, d.h, bestT);
                if (t !== null && t < bestT) bestT = t;
              }
            }
          }

          // Check other relay mirrors!
          for (const other of mirrors) {
            if (visited.has(other.id)) continue;
            const t = rayCircle(hitX, hitY, ux, uy, other.x, other.y, other.radius + 10, bestT);
            if (t !== null && t < bestT) {
              bestT = t;
              hitMirror = other;
              hitReceptor = null;
            }
          }

          // Check ceramic sun receptors & Solar Collector core
          for (const r of receptors) {
            const hitPad = r.kind === 'collector' ? 16 : 14;
            const t = rayCircle(hitX, hitY, ux, uy, r.x, r.y, r.radius + hitPad, bestT);
            if (t !== null && t <= bestT) {
              bestT = t;
              hitReceptor = r;
              hitMirror = null;
            }
          }

          const ex = hitMirror ? hitMirror.x : hitX + ux * bestT;
          const ey = hitMirror ? hitMirror.y : hitY + uy * bestT;

          this.beams.push({
            sx: hitX,
            sy: hitY,
            ex,
            ey,
            isIncoming: false,
            hitReceptor: Boolean(hitReceptor || hitMirror),
          });

          if (hitMirror) {
            hitMirror.isLit = true;
            if (!hitMirror.wasLit && dt > 0 && this.mode === 'playing') {
              this.audio.playRelayAwaken();
              this._spawnBurst(hitMirror.x, hitMirror.y, 16, '#ffe59c');
            }
            visited.add(hitMirror.id);
            curMirror = hitMirror;
            hitX = hitMirror.x;
            hitY = hitMirror.y;
            dx = ux;
            dy = uy;
            continue;
          }

          if (hitReceptor) {
            hitReceptor.litThisFrame = true;
            if (dt > 0 && Math.random() < 0.45) {
              const col = hitReceptor.kind === 'secret' ? 'rgba(156, 232, 250, 0.85)' : 'rgba(255, 224, 134, 0.92)';
              this._spawnDustBurst(ex, ey, 1, col);
            }
          }
          break;
        }
      }

      // Charge / cool down receptors & First Solar Collector
      if (dt > 0) {
        let chargingMax = 0;
        let anyCharging = false;
        let chargingCollector = false;

        for (const r of receptors) {
          if (r.active) {
            if (r.sustained) {
              if (r.litThisFrame) {
                r.charge = 1;
              } else {
                r.charge = Math.max(0, r.charge - dt * (r.decayRate || 0.28));
                if (r.charge < 0.95) {
                  r.active = false;
                }
              }
            }
            continue;
          }
          const inSunStage =
            typeof r.minSunU !== 'number' ||
            (this.sunProgress >= r.minSunU && this.sunProgress <= r.maxSunU);
          const seqReady =
            !r.requiresPreviousId ||
            Boolean((receptors.find((x) => x.id === r.requiresPreviousId) || {}).active);
          r.sequenceBlocked = Boolean(r.litThisFrame && inSunStage && !seqReady);
          if (r.litThisFrame && inSunStage && seqReady) {
            r.charge = Math.min(1, r.charge + dt / r.chargeTime);
            anyCharging = true;
            chargingMax = Math.max(chargingMax, r.charge);
            if (r.kind === 'collector') chargingCollector = true;
            if (r.charge >= 1) {
              this._activateReceptor(r);
            }
          } else {
            const defaultDecay = r.kind === 'collector' ? 0.35 : 0.65;
            r.charge = Math.max(0, r.charge - dt * (typeof r.decayRate === 'number' ? r.decayRate : defaultDecay));
          }
        }

        // Continuously keep sustained Mirror Gate doors synced to live dual-collector illumination & sockets!
        if (this.level.doors) {
          for (const door of this.level.doors) {
            if (!door.requireSustained) continue;
            const allMet = this._doorRequirementsMet(door);
            if (allMet && !door.open) {
              door.open = true;
              this.kilnAwakened = true;
              this.audio.playDoorOpen();
            } else if (!allMet && door.open) {
              door.open = false;
              this.kilnAwakened = false;
            }
          }
        }

        if (anyCharging && this.mode === 'playing') {
          this.beamPulseTimer -= dt;
          if (this.beamPulseTimer <= 0) {
            this.beamPulseTimer = 0.16;
            if (chargingCollector) {
              this.audio.playCollectorHum(chargingMax);
            } else {
              this.audio.playBeamPulse(chargingMax);
            }
          }
        }
      }
    }

    _activateReceptor(r) {
      r.active = true;
      r.charge = 1;
      const isCollector = r.kind === 'collector';
      const isMain = r.id === 'seal-high' || isCollector;
      if (isCollector) {
        this.audio.playKilnIgnite();
      } else {
        this.audio.playReceptorIgnite(isMain);
      }
      this.camera.shake = Math.max(this.camera.shake, isCollector ? 11 : isMain ? 7 : 4);
      this._spawnBurst(r.x, r.y, isCollector ? 40 : isMain ? 28 : 18, r.kind === 'secret' ? '#9ce6fa' : '#ffe294');

      // Awaken linked sun-bridge / energy-bridge platforms
      for (const p of this.level.platforms) {
        if (p.triggerId === r.id && !p.active) {
          p.active = true;
          p.appearAlpha = 0.1;
          this._spawnBurst(p.x + p.w / 2, p.y + 10, 18, '#f6cd72');
        }
      }

      // Slide open linked sanctuary shutter door (supports single trigger, requiresAllIds, & requiresAllSockets!)
      if (r.opensDoorId && this.level.doors) {
        const door = this.level.doors.find((d) => d.id === r.opensDoorId);
        if (door && !door.open && this._doorRequirementsMet(door)) {
          door.open = true;
          this.kilnAwakened = true;
          this.audio.playDoorOpen();
        }
      }

      // Reveal secret Sun-Glaze Relic shard!
      if (r.revealsShardId) {
        const shard = this.level.shards.find((s) => s.id === r.revealsShardId);
        if (shard) {
          shard.hidden = false;
          this._spawnBurst(shard.x, shard.y, 18, '#9ce6fa');
        }
      }
    }

    _updatePots(dt) {
      const p = this.player;
      for (const pot of this.level.pots) {
        if (pot.broken) continue;
        // Player nudge check
        const dx = pot.x - (p.x + p.w / 2);
        const dy = (pot.y - pot.h / 2) - (p.y + p.h / 2);
        if (Math.abs(dx) < (p.w + pot.w) * 0.48 && Math.abs(dy) < (p.h + pot.h) * 0.48 && Math.abs(p.vx) > 25) {
          pot.vx += p.vx * 0.42;
          pot.vrot += (p.vx > 0 ? 1 : -1) * 3.8;
          if (!pot.knocked) {
            pot.knocked = true;
            this.potsNudged++;
            this.audio.playPotClink(false);
          }
        }
        pot.x += pot.vx * dt;
        pot.vx *= Math.pow(0.08, dt);
        pot.rot = this._clamp(pot.rot + pot.vrot * dt, -1.2, 1.2);
        pot.vrot *= Math.pow(0.06, dt);
        if (Math.abs(pot.rot) > 0.25 && Math.abs(pot.rot) < 1.15) {
          pot.vrot += Math.sign(pot.rot) * 5.2 * dt;
        }
      }
    }

    _updateShards() {
      const cx = this.player.x + this.player.w / 2;
      const cy = this.player.y + this.player.h / 2;
      for (const s of this.level.shards) {
        if (s.collected || s.hidden) continue;
        if (s.hiddenUntilSeal) {
          const seal =
            (this.level.receptors && this.level.receptors.find((r) => r.id === s.hiddenUntilSeal)) ||
            (this.level.polarityCircuits && this.level.polarityCircuits.find((c) => c.id === s.hiddenUntilSeal)) ||
            (this.level.bridgeSockets && this.level.bridgeSockets.find((k) => k.id === s.hiddenUntilSeal));
          if (seal && !seal.active) continue;
        }
        if (Math.hypot(cx - s.x, cy - s.y) < 34) {
          s.collected = true;
          this.audio.playShard();
          this._spawnBurst(s.x, s.y, s.isRelic ? 22 : 12, s.isRelic ? '#ffe182' : '#96e4f7');
        }
      }
    }

    _updateCheckpoints(dt) {
      const cx = this.player.x + this.player.w / 2;
      for (const cp of this.level.checkpoints) {
        if (!cp.lit && Math.abs(cx - cp.x) < 46 && Math.abs(this.player.y + this.player.h - cp.y) < 70) {
          cp.lit = true;
          this.respawnPoint = { x: cp.x - 12, y: cp.y - this.player.h };
          this.audio.playCheckpoint();
          this._spawnBurst(cp.x, cp.y - 65, 16, '#ffd67d');
        }
        cp.glow += ((cp.lit ? 1 : 0) - cp.glow) * Math.min(1, dt * 4);
      }
    }

    _updatePolarity(dt) {
      const blocks = this.level.polarityBlocks || [];
      const circuits = this.level.polarityCircuits || [];

      // Keep carried block floating neatly above player's head
      if (this.carriedBlock) {
        this.carriedBlock.x = this.player.x + this.player.w / 2 - this.carriedBlock.w / 2;
        this.carriedBlock.y = this.player.y - this.carriedBlock.h - 8;
        this.carriedBlock.vx = 0;
      }

      const prevLinkKeys = new Set(
        this.polarityLinks.filter((l) => l.kind === 'connect').map((l) => l.key)
      );
      this.polarityLinks = [];
      for (const b of blocks) b.connected = false;

      const adj = new Map();
      for (const b of blocks) adj.set(b.id, []);

      let repelledNow = false;
      for (let i = 0; i < blocks.length; i++) {
        for (let j = i + 1; j < blocks.length; j++) {
          const a = blocks[i];
          const b = blocks[j];
          const ax = a.x + a.w / 2;
          const ay = a.y + a.h / 2;
          const bx = b.x + b.w / 2;
          const by = b.y + b.h / 2;
          const dx = bx - ax;
          const dy = by - ay;
          const dist = Math.hypot(dx, dy);

          // Same-axis proximity check (prevents accidental diagonal links across floors)
          const sameRow = Math.abs(dy) < 62;
          const opposite = a.polarity !== b.polarity;

          if (opposite && sameRow && dist <= 238) {
            const key = `${a.id}|${b.id}`;
            this.polarityLinks.push({ kind: 'connect', a, b, key });
            a.connected = true;
            b.connected = true;
            adj.get(a.id).push(b.id);
            adj.get(b.id).push(a.id);

            if (dt > 0 && !prevLinkKeys.has(key) && this.mode === 'playing') {
              this.polarityConnectionsMade++;
              this.audio.playPolarityConnect();
              this._spawnBurst((ax + bx) / 2, (ay + by) / 2, 12, '#ffe5a3');
            }
          } else if (!opposite && sameRow && dist <= 160 && dist > 1) {
            this.polarityLinks.push({ kind: 'repel', a, b, key: `${a.id}~${b.id}` });
            if (dt > 0 && this.mode === 'playing' && dist < 138) {
              repelledNow = true;
              // Soft tactile repulsion push on loose blocks
              const push = (138 - dist) * 0.45 * dt;
              const dir = dx >= 0 ? 1 : -1;
              if (!a.fixed && this.carriedBlock !== a) {
                a.x = this._clamp(a.x - dir * push, a.minX, a.maxX);
              }
              if (!b.fixed && this.carriedBlock !== b) {
                b.x = this._clamp(b.x + dir * push, b.minX, b.maxX);
              }
            }
          }
        }
      }

      if (repelledNow) {
        this.repelSoundTimer -= dt;
        if (this.repelSoundTimer <= 0) {
          this.repelSoundTimer = 0.72;
          this.audio.playPolarityRepel();
        }
      } else {
        this.repelSoundTimer = Math.max(0, this.repelSoundTimer - dt);
      }

      // Snap-to-socket check for Phase 5 Polarity Bridges!
      if (this.level.bridgeSockets) {
        this._updateBridgeSockets(dt);
      }

      // Verify required & secret polarity circuits using BFS graph traversal!
      for (const circuit of circuits) {
        if (circuit.active) continue;
        const queue = [circuit.fromId];
        const visited = new Set([circuit.fromId]);
        let found = false;
        while (queue.length > 0) {
          const cur = queue.shift();
          if (cur === circuit.toId) {
            found = true;
            break;
          }
          for (const nxt of adj.get(cur) || []) {
            if (!visited.has(nxt)) {
              visited.add(nxt);
              queue.push(nxt);
            }
          }
        }
        if (found) {
          this._activateCircuit(circuit);
        }
      }
    }

    _updateBridgeSockets(dt) {
      const sockets = this.level.bridgeSockets || [];
      const blocks = this.level.polarityBlocks || [];
      const bridges = this.level.polarityBridges || [];

      for (const sock of sockets) {
        sock.repelActive = false;
        if (sock.lockedBlockId) continue;

        for (const b of blocks) {
          if (b.fixed || this.carriedBlock === b) continue;
          const dist = Math.hypot((b.x + b.w / 2) - (sock.x + sock.w / 2), (b.y + b.h / 2) - (sock.y + sock.h / 2));
          if (dist < 42) {
            if (b.polarity === sock.expectedPolarity) {
              // Lock polarity block neatly into designated socket!
              b.x = sock.x;
              b.y = sock.y;
              b.vx = 0;
              b.fixed = true;
              sock.lockedBlockId = b.id;
              sock.active = true;
              this.polarityConnectionsMade++;

              const br = sock.bridgeId ? bridges.find((x) => x.id === sock.bridgeId) : null;
              if (br && !br.active) {
                br.active = true;
                br.progress = 0.08;
                this.bridgesBuilt++;
                this.audio.playBridgeBuild();
                this.camera.shake = Math.max(this.camera.shake, 7.5);
                this._spawnBurst(sock.x + sock.w, sock.y + sock.h / 2, 26, '#ffe59c');
                this._spawnBurst(br.x + br.w / 2, br.y + br.h / 2, 22, b.polarity === 'pos' ? '#ff8b78' : '#7ac8ff');
              } else {
                this.audio.playPolarityConnect();
                this.camera.shake = Math.max(this.camera.shake, 4.5);
                this._spawnBurst(sock.x + sock.w / 2, sock.y + sock.h / 2, 22, b.polarity === 'pos' ? '#ff8b78' : '#7ac8ff');
              }

              // Awaken any sunbridge platforms linked to this socket
              for (const p of this.level.platforms) {
                if (p.triggerId === sock.id && !p.active) {
                  p.active = true;
                  p.appearAlpha = 0.1;
                  this._spawnBurst(p.x + p.w / 2, p.y + 10, 16, '#ffe294');
                }
              }

              // Reveal any secret shard linked to this socket
              if (sock.revealsShardId) {
                const shard = this.level.shards.find((s) => s.id === sock.revealsShardId);
                if (shard) {
                  shard.hidden = false;
                  this._spawnBurst(shard.x, shard.y, 20, '#ffe182');
                }
              }

              // Open doors waiting for all designated sockets (and any required collectors!)
              if (this.level.doors) {
                for (const door of this.level.doors) {
                  if (!door.open && this._doorRequirementsMet(door)) {
                    door.open = true;
                    this.kilnAwakened = true;
                    this.audio.playDoorOpen();
                  }
                }
              }
              break;
            } else {
              // Same polarity as the far chasm anchor -> show cross-chasm repulsion sparks!
              sock.repelActive = true;
              if (dt > 0 && this.mode === 'playing') {
                this.repelSoundTimer -= dt;
                if (this.repelSoundTimer <= 0) {
                  this.repelSoundTimer = 0.72;
                  this.audio.playPolarityRepel();
                }
                b.x = this._clamp(b.x - 18 * dt, b.minX, b.maxX);
              }
            }
          }
        }
      }

      // Smoothly expand crystallized bridges across the chasm
      for (const br of bridges) {
        if (br.active && br.progress < 1) {
          br.progress = Math.min(1, br.progress + dt * 1.9);
        }
      }
    }

    _activateCircuit(circuit) {
      circuit.active = true;
      const isMain = circuit.id === 'bond-east';
      this.audio.playCircuitComplete();
      this.camera.shake = Math.max(this.camera.shake, isMain ? 9 : 5);

      const fromBlock = (this.level.polarityBlocks || []).find((b) => b.id === circuit.fromId);
      const toBlock = (this.level.polarityBlocks || []).find((b) => b.id === circuit.toId);
      if (fromBlock && toBlock) {
        this._spawnBurst((fromBlock.x + toBlock.x + toBlock.w) / 2, fromBlock.y + 12, isMain ? 30 : 20, '#ffe39c');
      }

      for (const p of this.level.platforms) {
        if (p.triggerId === circuit.id && !p.active) {
          p.active = true;
          p.appearAlpha = 0.1;
          this._spawnBurst(p.x + p.w / 2, p.y + 10, 16, '#ffe294');
        }
      }

      if (circuit.opensDoorId && this.level.doors) {
        const door = this.level.doors.find((d) => d.id === circuit.opensDoorId);
        if (door && !door.open) {
          door.open = true;
          this.kilnAwakened = true;
          this.audio.playDoorOpen();
        }
      }

      if (circuit.revealsShardId) {
        const shard = this.level.shards.find((s) => s.id === circuit.revealsShardId);
        if (shard) {
          shard.hidden = false;
          this._spawnBurst(shard.x, shard.y, 18, '#9ce6fa');
        }
      }
    }

    _updateProximity() {
      const cx = this.player.x + this.player.w / 2;
      const cy = this.player.y + this.player.h / 2;

      this.nearbyMirror = null;
      if (this.level.mirrors) {
        for (const m of this.level.mirrors) {
          if (m.fixed) continue;
          const baseDist = Math.hypot(cx - m.x, cy - (m.y + 34));
          const railDist = (typeof m.railMinY === 'number' || typeof m.railMinX === 'number')
            ? Math.hypot(cx - m.x, cy - ((m.pedestalBaseY || m.y + 40) - 24))
            : Infinity;
          if (baseDist < 98 || railDist < 96) {
            this.nearbyMirror = m;
            break;
          }
        }
      }
      if (this.activeMirror && !this.nearbyMirror && !this.pointerDraggingMirror) {
        this._releaseMirror();
      }

      this.nearbyBlock = null;
      if (!this.carriedBlock && this.level.polarityBlocks) {
        let bestD = 72;
        for (const b of this.level.polarityBlocks) {
          if (b.fixed) continue;
          const d = Math.hypot(cx - (b.x + b.w / 2), cy - (b.y + b.h / 2));
          if (d < bestD) {
            bestD = d;
            this.nearbyBlock = b;
          }
        }
      }

      this.nearbyTablet = null;
      if (!this.nearbyMirror && !this.nearbyBlock && !this.carriedBlock) {
        for (const t of this.level.tablets) {
          if (Math.hypot(cx - t.x, cy - (t.y - 26)) < 68) {
            this.nearbyTablet = t;
            break;
          }
        }
      }
    }

    _checkGoal() {
      if (this.mode !== 'playing' || this.completeShown) return;
      const g = this.level.goal;
      if (this._overlap(this.player.x, this.player.y, this.player.w, this.player.h, g.x, g.y, g.w, g.h)) {
        this.kilnAwakened = true;
        this.completeShown = true;
        this.mode = 'complete';
        this._releaseMirror();
        this.audio.playComplete();
        this._spawnBurst(g.x + g.w / 2, g.y + g.h * 0.5, 34, '#ffe18f');
        const collected = this.level.shards.filter((s) => s.collected).length;
        const requiredSeals = (this.level.receptors || []).filter((r) => r.required);
        const litSeals = requiredSeals.filter((r) => r.active).length;
        const collectors = (this.level.receptors || []).filter((r) => r.kind === 'collector');
        const litCollectors = collectors.filter((r) => r.active).length;
        const litMirrors = (this.level.mirrors || []).filter((m) => m.isLit).length;
        const requiredCircuits = (this.level.polarityCircuits || []).filter((c) => c.required);
        const litCircuits = requiredCircuits.filter((c) => c.active).length;
        const bridges = this.level.polarityBridges || [];
        const builtBridges = bridges.filter((b) => b.active).length;
        const reqSockets = (this.level.bridgeSockets || []).filter((s) => !s.optional);
        const lockedSockets = reqSockets.filter((s) => s.lockedBlockId).length;
        this.ui.showComplete({
          phase: this.phase,
          shards: `${collected} / ${this.level.shards.length}`,
          time: this._formatTime(this.runTime),
          jumps: this.jumps,
          pots: this.potsNudged,
          seals: `${litSeals} / ${requiredSeals.length}`,
          collectors: `${litCollectors} / ${collectors.length}`,
          litMirrors: `${litMirrors} / ${(this.level.mirrors || []).length}`,
          circuits: `${litCircuits} / ${requiredCircuits.length}`,
          bridges: `${builtBridges} / ${bridges.length}`,
          sockets: `${lockedSockets} / ${reqSockets.length}`,
          bondsMade: this.polarityConnectionsMade,
          angleChanges: Math.round(this.mirrorTurns * 57.3),
        });
        this._syncOverlays();
      }
    }

    _updateParticles(dt) {
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += pt.gravity * dt;
      }
    }

    _updateCamera(dt) {
      const scale = this._getScale();
      const vw = this.renderer.viewW / scale;
      const vh = this.renderer.viewH / scale;

      let focusX = this.player.x + this.player.w / 2 + this.player.facing * 70;
      let focusY = this.player.y - 36;

      // In Phase 2/3/6/L2/L4 while rotating a mirror, shift sightline toward the target!
      if (this.activeMirror) {
        if (this.activeMirror.lookLeft) {
          focusX = this.activeMirror.x - 280;
          focusY = 345;
        } else {
          const wideLook = this.phase === 3 || this.phase === 6 || (this.level && this.level.wideMirrorLook);
          focusX = this.activeMirror.x + (wideLook ? 290 : 210);
          focusY = wideLook ? 355 : 390;
        }
      } else if (this.mode === 'title' && this.phase === 1) {
        focusX = 520 + Math.sin(this.elapsed * 0.25) * 140;
      }

      const targetX = this._clamp(focusX - vw * 0.44, 0, Math.max(0, this.level.worldWidth - vw));
      const targetY = this._clamp(focusY - vh * 0.56, 36, Math.max(36, this.level.worldHeight - vh));
      const smooth = 1 - Math.exp(-dt * 5.2);
      this.camera.x += (targetX - this.camera.x) * smooth;
      this.camera.y += (targetY - this.camera.y) * smooth;

      if (this.camera.shake > 0.05) {
        this.camera.shakeX = (Math.random() - 0.5) * this.camera.shake * 2;
        this.camera.shakeY = (Math.random() - 0.5) * this.camera.shake * 2;
        this.camera.shake *= Math.pow(0.02, dt);
      } else {
        this.camera.shake = 0;
        this.camera.shakeX = 0;
        this.camera.shakeY = 0;
      }
    }

    _spawnDustBurst(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y - Math.random() * 6,
          vx: (Math.random() - 0.5) * 70,
          vy: -20 - Math.random() * 55,
          size: 2.5 + Math.random() * 3.5,
          alpha: 0.78,
          color,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.7,
          gravity: 50,
          shape: 'circle',
        });
      }
    }

    _spawnBurst(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const spd = 45 + Math.random() * 145;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 35,
          size: 3.5 + Math.random() * 4.5,
          alpha: 0.95,
          color,
          life: 0.45 + Math.random() * 0.5,
          maxLife: 0.95,
          gravity: 160,
          shape: 'diamond',
          rot: Math.random() * Math.PI,
        });
      }
    }

    _render() {
      this.renderer.render({
        level: this.level,
        camera: this.camera,
        player: this.player,
        particles: this.particles,
        motes: this.motes,
        beams: this.beams,
        time: this.elapsed,
        mode: this.mode,
        nearbyTablet: this.nearbyTablet,
        nearbyMirror: this.nearbyMirror,
        activeMirror: this.activeMirror,
        nearbyBlock: this.nearbyBlock,
        carriedBlock: this.carriedBlock,
        polarityLinks: this.polarityLinks,
        movedDistance: this.movedDistance,
        jumps: this.jumps,
        mirrorTurns: this.mirrorTurns,
        kilnAwakened: this.kilnAwakened,
        sunProgress: this.sunProgress,
      });
    }

    _syncOverlays() {
      this.ui.syncMode(this.mode, this.phase);
      this.completeShown = this.mode === 'complete';
    }

    _syncPromptUI() {
      if (this.mode !== 'playing') {
        this.ui.hidePrompt();
        this.ui.hideMirrorDial();
        return;
      }
      if (this.activeMirror) {
        this.ui.hidePrompt();
        const deg = Math.round((this.activeMirror.angle * 180) / Math.PI);
        const railHint = typeof this.activeMirror.railMinY === 'number'
          ? 'W/S Lift Rail'
          : (typeof this.activeMirror.railMinX === 'number' ? 'W/S Slide Rail' : '');
        this.ui.showMirrorDial(deg, this.activeMirror.label, railHint);
      } else if (this.carriedBlock) {
        this.ui.hideMirrorDial();
        const sign = this.carriedBlock.polarity === 'pos' ? 'Red (+)' : 'Blue (−)';
        this.ui.showPrompt('E', `Place ${sign} Block`);
      } else if (this.nearbyMirror) {
        this.ui.hideMirrorDial();
        this.ui.showPrompt('E', this.nearbyMirror.label ? `Rotate ${this.nearbyMirror.label}` : 'Rotate Sun Mirror');
      } else if (this.nearbyBlock) {
        this.ui.hideMirrorDial();
        const sign = this.nearbyBlock.polarity === 'pos' ? 'Red (+)' : 'Blue (−)';
        this.ui.showPrompt('E', `Pick Up ${sign} Block (or Push)`);
      } else if (this.nearbyTablet) {
        this.ui.hideMirrorDial();
        this.ui.showPrompt('E', this.nearbyTablet.prompt || 'Inspect');
      } else {
        this.ui.hideMirrorDial();
        this.ui.hidePrompt();
      }
    }

    _updateHUD() {
      const collected = this.level.shards.filter((s) => s.collected).length;
      const requiredSeals = (this.level.receptors || []).filter((r) => r.required);
      const litSeals = requiredSeals.filter((r) => r.active).length;
      const litMirrors = (this.level.mirrors || []).filter((m) => m.isLit).length;
      const requiredCircuits = (this.level.polarityCircuits || []).filter((c) => c.required);
      const litCircuits = requiredCircuits.filter((c) => c.active).length;
      const bridges = this.level.polarityBridges || [];
      const builtBridges = bridges.filter((b) => b.active).length;
      const reqSockets = (this.level.bridgeSockets || []).filter((s) => !s.optional);
      const lockedSockets = reqSockets.filter((s) => s.lockedBlockId).length;
      const collectors = (this.level.receptors || []).filter((r) => r.kind === 'collector');
      const litCollectors = collectors.filter((r) => r.active).length;
      const collectorCharge = collectors.length > 0
        ? collectors.reduce((sum, r) => sum + (r.active ? 1 : r.charge), 0) / collectors.length
        : 0;
      const progress = this._clamp(
        (this.player.x - this.level.spawn.x) / (this.level.goal.x - this.level.spawn.x),
        0,
        1
      );
      const sealCount = this.level.hudSealMode === 'mirrors'
        ? litMirrors
        : (this.level.hudSealMode === 'collectors'
          ? litCollectors
          : (this.level.hudSealMode === 'sockets'
            ? lockedSockets
            : ((this.phase === 5 || this.phase === 6) ? builtBridges : (this.phase === 4 ? litCircuits : litSeals))));
      const sealMax = this.level.hudSealMode === 'mirrors'
        ? (this.level.mirrors || []).length
        : (this.level.hudSealMode === 'collectors'
          ? collectors.length
          : (this.level.hudSealMode === 'sockets'
            ? reqSockets.length
            : ((this.phase === 5 || this.phase === 6) ? bridges.length : (this.phase === 4 ? requiredCircuits.length : requiredSeals.length))));
      this.ui.updateHUD({
        phase: this.phase,
        shards: collected,
        totalShards: this.level.shards.length,
        seals: sealCount,
        totalSeals: sealMax,
        collectorCharge,
        progress,
        sunProgress: this.sunProgress,
      });
    }

    _doorRequirementsMet(door) {
      const hasIds = Array.isArray(door.requiresAllIds) && door.requiresAllIds.length > 0;
      const hasSockets = Array.isArray(door.requiresAllSockets) && door.requiresAllSockets.length > 0;
      if (!hasIds && !hasSockets) return true;
      if (hasIds) {
        const allIds = door.requiresAllIds.every((id) => {
          const target = (this.level.receptors || []).find((x) => x.id === id);
          return Boolean(target && target.active);
        });
        if (!allIds) return false;
      }
      if (hasSockets) {
        const allSocks = door.requiresAllSockets.every((sid) => {
          const st = (this.level.bridgeSockets || []).find((s) => s.id === sid);
          return Boolean(st && st.lockedBlockId);
        });
        if (!allSocks) return false;
      }
      return true;
    }

    _overlap(ax, ay, aw, ah, bx, by, bw, bh) {
      return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
    }

    _clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }

    _formatTime(sec) {
      const s = Math.max(0, Math.floor(sec));
      const m = Math.floor(s / 60);
      const rem = s % 60;
      return `${m}:${rem < 10 ? '0' : ''}${rem}`;
    }
  }

  window.CH.WorkshopGame = WorkshopGame;
})();
