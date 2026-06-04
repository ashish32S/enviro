// main.js - Global Interactions & Animations for Enviro Technologies Redesign

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initNavbar(); // Render dynamic navigation header first
  initTheme();
  initCursor();
  initLenis();
  initThreeBackground();
  initMagneticButtons();
  initGSAPAnimations();
  initPageTransitions();
});

// 1. Page Loader
function initLoader() {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 500);
    });
    // Fallback if load event takes too long
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
    }, 2500);
  }
}

// 2. Theme Management (Corporate Light vs Premium Black & White Dark)
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const currentTheme = localStorage.getItem('theme') || 'corporate-light';

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeUI(currentTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'premium-dark' ? 'corporate-light' : 'premium-dark';
      
      // Page transition trigger on theme switch for slickness
      gsap.to('.transition-overlay', {
        y: '0%',
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          document.documentElement.setAttribute('data-theme', newTheme);
          localStorage.setItem('theme', newTheme);
          updateThemeUI(newTheme);
          updateParticleTheme(newTheme);
          // Notify navbar scroll-state handler of theme change
          document.documentElement.dispatchEvent(new CustomEvent('themechange'));
          
          gsap.to('.transition-overlay', {
            y: '-100%',
            duration: 0.4,
            delay: 0.1,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set('.transition-overlay', { y: '100%' });
            }
          });
        }
      });
    });
  });
}

function updateThemeUI(theme) {
  const themeIcons = document.querySelectorAll('.theme-toggle-icon');
  themeIcons.forEach(icon => {
    if (theme === 'premium-dark') {
      icon.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path></svg>`; // Sun icon
    } else {
      icon.innerHTML = `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path></svg>`; // Moon icon
    }
  });
}

// 3. Custom Interactive Cursor
function initCursor() {
  const cursor = document.createElement('div');
  cursor.classList.add('custom-cursor');
  const follower = document.createElement('div');
  follower.classList.add('custom-cursor-follower');

  document.body.appendChild(cursor);
  document.body.appendChild(follower);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  // Smooth animation loop for follower
  function updateCursor() {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const color = activeTheme === 'premium-dark' ? '#FFFFFF' : '#00A651';
    document.documentElement.style.setProperty('--cursor-color', color);

    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';

    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Add hover effects on links/buttons
  const interactives = document.querySelectorAll('a, button, input, select, textarea, .interactive-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hovering-link');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hovering-link');
    });
  });
}

// 4. Lenis Smooth Scroll Integration
let lenis;
function initLenis() {
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
  }
}

// 5. Three.js Animated Particles Canvas for Hero — Interactive & Theme-Adaptive
let particleMaterial = null;
let particleColors = null;
let particleCount = 0;
let particleGeometry = null; // store geometry reference for color needsUpdate

function updateParticleTheme(theme) {
  if (!particleMaterial || !particleColors || !particleCount || !particleGeometry) return;

  const isDark = theme === 'premium-dark';

  // Update each particle color
  for (let i = 0; i < particleCount; i++) {
    if (isDark) {
      // Neon greens and electric cyans for dark theme
      const rand = Math.random();
      if (rand < 0.55) {
        // Neon green range
        particleColors[i * 3]     = 0.0;
        particleColors[i * 3 + 1] = 0.85 + Math.random() * 0.15;
        particleColors[i * 3 + 2] = 0.25 + Math.random() * 0.35;
      } else if (rand < 0.85) {
        // Electric cyan
        particleColors[i * 3]     = 0.0;
        particleColors[i * 3 + 1] = 0.6 + Math.random() * 0.35;
        particleColors[i * 3 + 2] = 0.88 + Math.random() * 0.12;
      } else {
        // Bright white-green accent
        particleColors[i * 3]     = 0.7 + Math.random() * 0.3;
        particleColors[i * 3 + 1] = 1.0;
        particleColors[i * 3 + 2] = 0.7 + Math.random() * 0.3;
      }
    } else {
      // Deep forest greens and teal for light theme
      const rand = Math.random();
      if (rand < 0.5) {
        // Deep forest green
        particleColors[i * 3]     = 0.0;
        particleColors[i * 3 + 1] = 0.45 + Math.random() * 0.25;
        particleColors[i * 3 + 2] = 0.15 + Math.random() * 0.2;
      } else {
        // Teal / navy-cyan
        particleColors[i * 3]     = 0.0;
        particleColors[i * 3 + 1] = 0.35 + Math.random() * 0.3;
        particleColors[i * 3 + 2] = 0.40 + Math.random() * 0.4;
      }
    }
  }

  // Correctly notify Three.js of color buffer update via geometry
  if (particleGeometry.attributes && particleGeometry.attributes.color) {
    particleGeometry.attributes.color.needsUpdate = true;
  }

  // Update blending mode and size per theme
  if (isDark) {
    particleMaterial.blending = THREE.AdditiveBlending;
    particleMaterial.size = 0.08;
    particleMaterial.opacity = 0.92;
  } else {
    particleMaterial.blending = THREE.NormalBlending;
    particleMaterial.size = 0.11;
    particleMaterial.opacity = 0.78;
  }
  particleMaterial.needsUpdate = true;
}

function initThreeBackground() {
  const canvasContainer = document.getElementById('hero-canvas');
  if (!canvasContainer || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.style.pointerEvents = 'none';
  canvasContainer.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(75, canvasContainer.clientWidth / canvasContainer.clientHeight, 0.1, 1000);
  camera.position.z = 8;

  // Particle System
  particleCount = 1400;
  const geometry = new THREE.BufferGeometry();
  const positions    = new Float32Array(particleCount * 3);
  const velocities   = new Float32Array(particleCount * 3); // per-particle velocity for smooth physics
  const originalPositions = new Float32Array(particleCount * 3);
  const colors       = new Float32Array(particleCount * 3);

  // Generate particle positions & colors
  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 18;
    const y = (Math.random() - 0.5) * 9;
    const z = (Math.random() - 0.5) * 7;

    positions[i * 3]     = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    originalPositions[i * 3]     = x;
    originalPositions[i * 3 + 1] = y;
    originalPositions[i * 3 + 2] = z;
    velocities[i * 3]     = 0;
    velocities[i * 3 + 1] = 0;
    velocities[i * 3 + 2] = 0;

    // Light theme initial colors (deep forest green / teal)
    const rand = Math.random();
    if (rand < 0.5) {
      colors[i * 3]     = 0.0;
      colors[i * 3 + 1] = 0.45 + Math.random() * 0.25;
      colors[i * 3 + 2] = 0.15 + Math.random() * 0.2;
    } else {
      colors[i * 3]     = 0.0;
      colors[i * 3 + 1] = 0.35 + Math.random() * 0.3;
      colors[i * 3 + 2] = 0.40 + Math.random() * 0.4;
    }
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Store geometry reference globally for theme switching
  particleGeometry = geometry;

  // Canvas circular particle texture with soft glow
  const pCanvas = document.createElement('canvas');
  pCanvas.width = 32;
  pCanvas.height = 32;
  const pCtx = pCanvas.getContext('2d');
  const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0,   'rgba(255,255,255,1)');
  grad.addColorStop(0.4, 'rgba(255,255,255,0.6)');
  grad.addColorStop(1,   'rgba(255,255,255,0)');
  pCtx.fillStyle = grad;
  pCtx.fillRect(0, 0, 32, 32);
  const texture = new THREE.CanvasTexture(pCanvas);

  const material = new THREE.PointsMaterial({
    size: 0.11,
    vertexColors: true,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.NormalBlending,
    map: texture,
    sizeAttenuation: true
  });

  // Store references for theme switching
  particleMaterial = material;
  particleColors   = colors;

  const particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);

  // Apply initial theme immediately
  const initialTheme = document.documentElement.getAttribute('data-theme') || 'corporate-light';
  updateParticleTheme(initialTheme);

  // ── Global mouse tracking in world-space coordinates ──────────────────────
  // Using window-level mousemove so particles react even outside the hero section
  let mouseWorldX = 0;
  let mouseWorldY = 0;
  let mouseActive = false; // true when cursor is over the hero canvas area

  const heroSection = canvasContainer.closest('section') || document.body;

  window.addEventListener('mousemove', (e) => {
    // Map viewport coords → canvas-relative → normalized device → world space
    const rect = canvasContainer.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // NDC in [-1,1] (y flipped)
    const ndcX = ((e.clientX - rect.left) / rect.width)  * 2 - 1;
    const ndcY = -((e.clientY - rect.top)  / rect.height) * 2 + 1;

    // Unproject at z=0 plane (depth of particle system)
    const vector = new THREE.Vector3(ndcX, ndcY, 0.5);
    vector.unproject(camera);
    const dir = vector.sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;
    const worldPos = camera.position.clone().add(dir.multiplyScalar(distance));

    mouseWorldX = worldPos.x;
    mouseWorldY = worldPos.y;

    // Determine if mouse is over the hero section
    const heroRect = heroSection.getBoundingClientRect();
    mouseActive = (
      e.clientX >= heroRect.left && e.clientX <= heroRect.right &&
      e.clientY >= heroRect.top  && e.clientY <= heroRect.bottom
    );
  });

  window.addEventListener('mouseleave', () => {
    mouseActive = false;
  });

  // ── Physics constants ────────────────────────────────────────────────────
  const REPULSION_RADIUS   = 2.8;   // world units — radius of influence
  const ATTRACTION_RADIUS  = 5.5;   // wider pull zone
  const REPULSION_STRENGTH = 1.4;   // force magnitude for push
  const ATTRACTION_STRENGTH = 0.18; // gentle pull towards cursor
  const DAMPING            = 0.88;  // velocity damping (0–1, lower = more friction)
  const RETURN_FORCE       = 0.032; // spring back to origin
  const MAX_VELOCITY       = 0.28;  // velocity cap

  // ── Animation loop ───────────────────────────────────────────────────────
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;

    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      const iy = i * 3 + 1;
      const iz = i * 3 + 2;

      // Organic wave base trajectory
      const ox = originalPositions[ix];
      const oy = originalPositions[iy];
      const oz = originalPositions[iz];

      const waveOffsetY = Math.sin(ox * 0.35 + elapsedTime * 0.75) * 0.7
                        + Math.cos(oz * 0.28 + elapsedTime * 0.48) * 0.38;
      const waveOffsetX = Math.cos(oy * 0.25 + elapsedTime * 0.55) * 0.25;

      // Rest position with gentle drift
      const restX = ox + waveOffsetX;
      const restY = oy + waveOffsetY;

      // Current position
      let px = posAttr.getX(i);
      let py = posAttr.getY(i);

      // Spring force towards rest
      let forceX = (restX - px) * RETURN_FORCE;
      let forceY = (restY - py) * RETURN_FORCE;

      if (mouseActive) {
        const dx   = px - mouseWorldX;
        const dy   = py - mouseWorldY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0.001) {
          const nx = dx / dist;
          const ny = dy / dist;

          if (dist < REPULSION_RADIUS) {
            // Strong push away — quadratic falloff for a crisp boundary
            const falloff = Math.pow((REPULSION_RADIUS - dist) / REPULSION_RADIUS, 1.6);
            forceX += nx * falloff * REPULSION_STRENGTH;
            forceY += ny * falloff * REPULSION_STRENGTH;
          } else if (dist < ATTRACTION_RADIUS) {
            // Soft pull inward in the outer ring
            const pullFalloff = 1.0 - (dist - REPULSION_RADIUS) / (ATTRACTION_RADIUS - REPULSION_RADIUS);
            forceX -= nx * pullFalloff * ATTRACTION_STRENGTH;
            forceY -= ny * pullFalloff * ATTRACTION_STRENGTH;
          }
        }
      }

      // Integrate velocity
      velocities[ix] = (velocities[ix] + forceX) * DAMPING;
      velocities[iy] = (velocities[iy] + forceY) * DAMPING;

      // Clamp velocity
      const speed = Math.sqrt(velocities[ix] * velocities[ix] + velocities[iy] * velocities[iy]);
      if (speed > MAX_VELOCITY) {
        velocities[ix] = (velocities[ix] / speed) * MAX_VELOCITY;
        velocities[iy] = (velocities[iy] / speed) * MAX_VELOCITY;
      }

      posAttr.setX(i, px + velocities[ix]);
      posAttr.setY(i, py + velocities[iy]);
    }
    posAttr.needsUpdate = true;

    // Slow system rotation
    particleSystem.rotation.y = elapsedTime * 0.018;
    particleSystem.rotation.x = elapsedTime * 0.005;

    renderer.render(scene, camera);
  }
  animate();

  // Resize Handler
  window.addEventListener('resize', () => {
    camera.aspect = canvasContainer.clientWidth / canvasContainer.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  });
}

// 6. Sticky Transparent/Blur Navbar & Mobile Navigation — Floating Design
function initNavbar() {
  const navbar = document.querySelector('.sticky-nav');
  if (!navbar) return;

  // Determine active page link
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const getActiveBorderClass = (page) => {
    return currentPath === page ? 'border-b-2 border-emerald-500 pb-1 text-emerald-500' : 'hover:text-emerald-500 transition-colors pb-1';
  };
  const getActiveMobileClass = (page) => {
    return currentPath === page ? 'text-emerald-500 font-bold' : 'hover:text-emerald-500 transition-colors';
  };

  // Render the header inner HTML dynamically
  navbar.innerHTML = `
    <!-- Desktop Header Container -->
    <div class="max-w-7xl mx-auto w-full flex items-center justify-between gap-4 relative">
      
      <!-- Brand Logo (matching screenshot layout) -->
      <div class="flex items-center gap-2">
        <a href="index.html" class="flex items-center gap-2 group">
          <!-- Logo Symbol: split arrows -->
          <svg class="w-8 h-8 shrink-0 transition-transform duration-500 group-hover:rotate-12" viewBox="0 0 100 100" fill="none">
            <path d="M50 15 L80 45 L50 45 Z" fill="#009FE3" />
            <path d="M50 85 L20 55 L50 55 Z" fill="#FFC72C" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" stroke-width="4" />
            <path d="M50 45 L65 50 L50 55 Z" fill="#00A651" />
          </svg>
          <div class="flex flex-col text-left">
            <span class="font-extrabold text-xl tracking-tight text-themeText leading-none">enviro</span>
            <span class="text-[9px] text-themeMuted tracking-widest font-bold leading-none uppercase">technologies</span>
          </div>
        </a>
      </div>
      
      <!-- Desktop Navigation Menu -->
      <ul class="hidden xl:flex items-center gap-8 text-xs font-bold uppercase tracking-wider text-themeText">
        <li><a href="about.html" class="${getActiveBorderClass('about.html')}">About us</a></li>
        
        <!-- Products Mega Menu Trigger -->
        <li class="group mega-menu-trigger">
          <button class="hover:text-emerald-500 transition-colors flex items-center gap-1 py-2 text-xs font-bold uppercase tracking-wider text-themeText" aria-haspopup="true">
            Products <i class="fa fa-chevron-down text-[10px]"></i>
          </button>
          
          <!-- Mega Menu Container -->
          <div class="mega-menu-container absolute top-full left-1/2 -translate-x-1/2 w-[1040px] bg-themeCard border border-themeBorder rounded-2xl shadow-2xl overflow-hidden hidden group-hover:flex z-50">
            <!-- Left Tabs (Blue) -->
            <div class="w-[320px] bg-[#007bc4] text-white flex flex-col font-semibold">
              <button class="mega-tab-btn px-6 py-4 text-left border-b border-white/10 hover:bg-[#0069a8] flex items-center justify-between text-xs transition-colors active-mega-tab bg-[#005d95]" data-tab="tab-monitoring">
                <span>Environmental Monitoring &amp; Data Acquisition</span> <i class="fa fa-chevron-right text-[10px]"></i>
              </button>
              <button class="mega-tab-btn px-6 py-4 text-left border-b border-white/10 hover:bg-[#0069a8] flex items-center justify-between text-xs transition-colors" data-tab="tab-control">
                <span>Control &amp; Instrumentation</span> <i class="fa fa-chevron-right text-[10px]"></i>
              </button>
              <button class="mega-tab-btn px-6 py-4 text-left border-b border-white/10 hover:bg-[#0069a8] flex items-center justify-between text-xs transition-colors" data-tab="tab-time">
                <span>Time Synchronization</span> <i class="fa fa-chevron-right text-[10px]"></i>
              </button>
              <button class="mega-tab-btn px-6 py-4 text-left hover:bg-[#0069a8] flex items-center justify-between text-xs transition-colors" data-tab="tab-oem">
                <span>OEM Solutions for Precision Control</span> <i class="fa fa-chevron-right text-[10px]"></i>
              </button>
            </div>
            
            <!-- Right Content Panels (White/Light) -->
            <div class="w-[720px] p-8 grid grid-cols-3 gap-6 text-left text-themeText bg-themeBg text-[11px] font-medium leading-relaxed">
              
              <!-- Tab Panel 1: Environmental Monitoring -->
              <div id="tab-monitoring" class="mega-tab-panel col-span-3 grid grid-cols-3 gap-6">
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Clean Room Display Unit CD</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/envirodpms-lcd.html" class="hover:text-emerald-500">enviroDPMS LCD</a></li>
                    <li><a href="products/envirodpms-led.html" class="hover:text-emerald-500">enviroDPMS LED</a></li>
                    <li><a href="products/envirodpms-lcd-wl.html" class="hover:text-emerald-500">enviroDPMS LCD WL</a></li>
                    <li><a href="products/envirodpms-lcd-eth.html" class="hover:text-emerald-500">enviroDPMS LCD ETH</a></li>
                    <li><a href="products/envirodpms-lcd-flp.html" class="hover:text-emerald-500">enviroDPMS LCD FLP</a></li>
                    <li><a href="products/envirodpms-led-flp.html" class="hover:text-emerald-500">enviroDPMS LED FLP</a></li>
                    <li><a href="products/envirodpms-round.html" class="hover:text-emerald-500">enviroDPMS (Round)</a></li>
                    <li><a href="products/envirodpms-annunciator.html" class="hover:text-emerald-500">enviroANNUNCIATOR</a></li>
                  </ul>
                  <div class="mt-4 pt-3 border-t border-themeBorder">
                    <span class="text-sky-500 font-bold block mb-1">Paired Software</span>
                    <a href="products/enviro-unisoft.html" class="text-themeMuted hover:text-emerald-500 flex items-center gap-1">&rarr; Enviro Unisoft</a>
                  </div>
                </div>
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Multi-Channel Data Loggers</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/enviroscan.html" class="hover:text-emerald-500">enviroSCAN - 4/8/16/32</a></li>
                    <li><a href="products/enviroscan-wireless.html" class="hover:text-emerald-500">enviroSCAN - 4 to 32 (W)</a></li>
                  </ul>
                  <div class="mt-4 pt-3 border-t border-themeBorder">
                    <span class="text-sky-500 font-bold block mb-1">Paired Software</span>
                    <a href="products/enviro-unisoft.html" class="text-themeMuted hover:text-emerald-500 flex items-center gap-1">&rarr; Enviro Unisoft</a>
                  </div>
                </div>
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Portable T/RH Indicators</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/envilog-pdl.html" class="hover:text-emerald-500">enviLOG-PDL</a></li>
                    <li><a href="products/envilog-pdi.html" class="hover:text-emerald-500">enviLOG-PDI</a></li>
                    <li><a href="products/sudl-518.html" class="hover:text-emerald-500">SUDL 518</a></li>
                  </ul>
                  <div class="mt-4 pt-3 border-t border-themeBorder">
                    <span class="text-sky-500 font-bold block mb-1">Paired Software</span>
                    <a href="products/enviro-unisoft.html" class="text-themeMuted hover:text-emerald-500 flex items-center gap-1">&rarr; EnviLog PDL Software</a>
                  </div>
                  <div class="mt-4 pt-3 border-t border-themeBorder">
                    <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-1">Sensors</h4>
                    <a href="products/temperature-humidity-transmitter.html" class="text-themeMuted hover:text-emerald-500">Temperature &amp; Humidity transmitter</a>
                  </div>
                </div>
                <!-- View all link -->
                <div class="col-span-3 pt-3 border-t border-themeBorder">
                  <a href="products/index.html" class="text-xs font-bold text-emerald-500 hover:underline flex items-center gap-1">&rarr; View all environmental monitoring products</a>
                </div>
              </div>
              
              <!-- Tab Panel 2: Control -->
              <div id="tab-control" class="mega-tab-panel col-span-3 grid grid-cols-3 gap-6 hidden">
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Controllers &amp; Indicators</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/process-indicators.html" class="hover:text-emerald-500">Process Indicators</a></li>
                    <li><a href="products/universal-controllers.html" class="hover:text-emerald-500">Universal Controllers</a></li>
                    <li><a href="products/flameproof-indicators.html" class="hover:text-emerald-500">Flameproof Indicators</a></li>
                  </ul>
                </div>
                <div class="col-span-3 pt-3 border-t border-themeBorder mt-3">
                  <a href="products/index.html#control" class="text-xs font-bold text-sky-500 hover:underline flex items-center gap-1">&rarr; View all control & instrumentation products</a>
                </div>
              </div>
              
              <!-- Tab Panel 3: Time Sync -->
              <div id="tab-time" class="mega-tab-panel col-span-3 grid grid-cols-3 gap-6 hidden">
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Master Clocks</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/gps-master-clock.html" class="hover:text-emerald-500">GPS Master Clock</a></li>
                    <li><a href="products/digital-slave-clocks.html" class="hover:text-emerald-500">Digital Slave Clocks</a></li>
                    <li><a href="products/analogue-slave-clocks.html" class="hover:text-emerald-500">Analogue Slave Clocks</a></li>
                  </ul>
                </div>
                <div class="col-span-3 pt-3 border-t border-themeBorder mt-3">
                  <a href="products/index.html#time" class="text-xs font-bold text-indigo-500 hover:underline flex items-center gap-1">&rarr; View all time synchronization products</a>
                </div>
              </div>
              
              <!-- Tab Panel 4: OEM -->
              <div id="tab-oem" class="mega-tab-panel col-span-3 grid grid-cols-3 gap-6 hidden">
                <div>
                  <h4 class="font-bold text-xs text-themeText uppercase tracking-wider mb-3">Precision Control</h4>
                  <ul class="flex flex-col gap-2 text-themeMuted font-semibold">
                    <li><a href="products/oem-controllers.html" class="hover:text-emerald-500">OEM Customized Controllers</a></li>
                    <li><a href="products/sensor-development-boards.html" class="hover:text-emerald-500">Sensor Development Boards</a></li>
                  </ul>
                </div>
                <div class="col-span-3 pt-3 border-t border-themeBorder mt-3">
                  <a href="products/index.html#oem" class="text-xs font-bold text-purple-500 hover:underline flex items-center gap-1">&rarr; View all OEM solutions</a>
                </div>
              </div>
              
            </div>
          </div>
        </li>
        
        <!-- Industries Dropdown (matching screenshot) -->
        <li class="relative group">
          <button class="hover:text-emerald-500 transition-colors flex items-center gap-1 py-2 text-xs font-bold uppercase tracking-wider text-themeText">
            Industries <i class="fa fa-chevron-down text-[10px]"></i>
          </button>
          <ul class="absolute top-full left-0 w-48 bg-themeCard border border-themeBorder rounded-lg shadow-xl py-2 hidden group-hover:block z-50 text-left normal-case text-xs font-semibold">
            <li><a href="industries.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Pharmaceutical</a></li>
            <li><a href="industries.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Healthcare</a></li>
            <li><a href="industries.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Food</a></li>
            <li><a href="industries.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Data Center</a></li>
          </ul>
        </li>
        
        <!-- Resources Dropdown (matching screenshot) -->
        <li class="relative group">
          <button class="hover:text-emerald-500 transition-colors flex items-center gap-1 py-2 text-xs font-bold uppercase tracking-wider text-themeText">
            Resources <i class="fa fa-chevron-down text-[10px]"></i>
          </button>
          <ul class="absolute top-full left-0 w-48 bg-themeCard border border-themeBorder rounded-lg shadow-xl py-2 hidden group-hover:block z-50 text-left normal-case text-xs font-semibold">
            <li><a href="blog.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Articles and Blogs</a></li>
            <li><a href="projects.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Case Studies</a></li>
            <li><a href="solutions.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Softwares</a></li>
            <li><a href="solutions.html" class="block px-4 py-2 hover:bg-themeHover hover:text-emerald-500 transition-all">Manuals</a></li>
          </ul>
        </li>
        
        <li><a href="services.html" class="${getActiveBorderClass('services.html')}">Services</a></li>
        <li><a href="contact.html" class="${getActiveBorderClass('contact.html')}">Contact</a></li>
      </ul>
      
      <!-- Right Side Search & Actions -->
      <div class="flex items-center gap-4">
        
        <!-- Search Bar Form (matching screenshot) -->
        <form class="hidden xl:flex items-center border border-themeBorder rounded-lg overflow-hidden bg-themeCard shadow-sm" onsubmit="event.preventDefault(); alert('Searching database...');">
          <input type="text" placeholder="Search for products" class="px-3 py-1.5 text-xs text-themeText bg-transparent outline-none w-44" />
          <button type="submit" class="px-3 py-1.5 bg-[#007bc4] hover:bg-[#0069a8] text-white transition-colors" aria-label="Search">
            <i class="fa fa-search"></i>
          </button>
        </form>
        
        <!-- Theme Toggle -->
        <button class="theme-toggle-btn p-2 rounded-full border border-themeBorder text-themeText hover:bg-themeHover transition-colors" aria-label="Toggle Theme">
          <span class="theme-toggle-icon"></span>
        </button>
        
        <!-- Mobile Trigger -->
        <button id="mobile-menu-toggle" class="xl:hidden p-2 text-themeText" aria-label="Open Mobile Menu">
          <i class="fa fa-bars text-xl"></i>
        </button>
      </div>

    </div>

    <!-- Mobile Slide Menu -->
    <div id="mobile-menu" class="hidden fixed top-0 left-0 w-full h-screen bg-themeBg z-40 flex flex-col p-8 pt-24 overflow-y-auto">
      <ul class="flex flex-col gap-5 text-sm font-bold uppercase tracking-wider text-themeText">
        <li><a href="index.html" class="${getActiveMobileClass('index.html')}">Home</a></li>
        <li><a href="about.html" class="${getActiveMobileClass('about.html')}">About Us</a></li>
        <li><a href="services.html" class="${getActiveMobileClass('services.html')}">Services</a></li>
        <li><a href="solutions.html" class="${getActiveMobileClass('solutions.html')}">Solutions</a></li>
        <li><a href="industries.html" class="${getActiveMobileClass('industries.html')}">Industries</a></li>
        <li><a href="projects.html" class="${getActiveMobileClass('projects.html')}">Projects</a></li>
        <li><a href="certifications.html" class="${getActiveMobileClass('certifications.html')}">Certifications</a></li>
        <li><a href="gallery.html" class="${getActiveMobileClass('gallery.html')}">Gallery</a></li>
        <li><a href="blog.html" class="${getActiveMobileClass('blog.html')}">Blog</a></li>
        <li><a href="career.html" class="${getActiveMobileClass('career.html')}">Career</a></li>
        <li><a href="contact.html" class="${getActiveMobileClass('contact.html')}">Contact</a></li>
      </ul>
      
      <!-- Mobile Search -->
      <form class="flex items-center border border-themeBorder rounded-lg overflow-hidden bg-themeCard mt-8 shadow-sm w-full" onsubmit="event.preventDefault();">
        <input type="text" placeholder="Search for products" class="px-3 py-2 text-xs text-themeText bg-transparent outline-none w-full" />
        <button type="submit" class="px-4 py-2 bg-[#007bc4] text-white" aria-label="Search">
          <i class="fa fa-search"></i>
        </button>
      </form>
    </div>
  `;

  // Attach tab switching hover handlers to Products mega menu
  const tabBtns = navbar.querySelectorAll('.mega-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
      const tabId = btn.getAttribute('data-tab');
      
      tabBtns.forEach(b => {
        b.classList.remove('active-mega-tab', 'bg-[#005d95]');
      });
      btn.classList.add('active-mega-tab', 'bg-[#005d95]');
      
      const panels = navbar.querySelectorAll('.mega-tab-panel');
      panels.forEach(p => p.classList.add('hidden'));
      
      const targetPanel = navbar.querySelector(`#${tabId}`);
      if (targetPanel) {
        targetPanel.classList.remove('hidden');
      }
    });
  });

  // Re-attach theme toggle click listeners on newly rendered buttons
  const themeToggleBtns = navbar.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'premium-dark' ? 'corporate-light' : 'premium-dark';
      
      gsap.to('.transition-overlay', {
        y: '0%',
        duration: 0.4,
        ease: 'power2.inOut',
        onComplete: () => {
          document.documentElement.setAttribute('data-theme', newTheme);
          localStorage.setItem('theme', newTheme);
          updateThemeUI(newTheme);
          updateParticleTheme(newTheme);
          // Notify navbar scroll-state handler of theme change
          document.documentElement.dispatchEvent(new CustomEvent('themechange'));
          
          gsap.to('.transition-overlay', {
            y: '-100%',
            duration: 0.4,
            delay: 0.1,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set('.transition-overlay', { y: '100%' });
            }
          });
        }
      });
    });
  });

  // Re-attach mobile slide menu toggle handler
  const mobileMenuToggle = navbar.querySelector('#mobile-menu-toggle');
  const mobileMenu = navbar.querySelector('#mobile-menu');

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
      
      if (!isExpanded) {
        mobileMenu.classList.remove('hidden');
        gsap.fromTo(mobileMenu, { y: '-100%', opacity: 0 }, { y: '0%', opacity: 1, duration: 0.4, ease: 'power3.out' });
      } else {
        gsap.to(mobileMenu, {
          y: '-100%',
          opacity: 0,
          duration: 0.3,
          ease: 'power3.in',
          onComplete: () => mobileMenu.classList.add('hidden')
        });
      }
    });
  }

  // Scroll blur effect — floating header gains blurred glass + full border matching active theme
  function applyNavScrollState() {
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'corporate-light';
    const isDark = activeTheme === 'premium-dark';

    if (window.scrollY > 50) {
      navbar.classList.add('scrolled-nav');
      navbar.style.backgroundColor = 'var(--navbar-bg)';
      // Theme-aware border glow on scroll
      navbar.style.borderColor = isDark ? 'rgba(0,255,128,0.18)' : 'rgba(0,166,81,0.18)';
      navbar.style.boxShadow   = isDark
        ? '0 8px 32px rgba(0,255,128,0.08), 0 2px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)'
        : '0 8px 32px rgba(0,166,81,0.08), 0 2px 8px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.6)';
    } else {
      navbar.classList.remove('scrolled-nav');
      navbar.style.backgroundColor = 'transparent';
      navbar.style.borderColor = '';
      navbar.style.boxShadow   = '';
    }
  }

  window.addEventListener('scroll', applyNavScrollState, { passive: true });

  // Re-apply on theme change so the border colour updates instantly
  document.documentElement.addEventListener('themechange', applyNavScrollState);

  applyNavScrollState(); // run once on init
}

// 7. Magnetic Button Effects
function initMagneticButtons() {
  const magneticElements = document.querySelectorAll('.magnetic-btn');
  magneticElements.forEach(elem => {
    elem.addEventListener('mousemove', e => {
      const rect = elem.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Move slightly towards mouse
      gsap.to(elem, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.3,
        ease: 'power2.out'
      });
    });

    elem.addEventListener('mouseleave', () => {
      gsap.to(elem, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: 'elastic.out(1, 0.3)'
      });
    });
  });
}

// 8. GSAP ScrollTrigger Animations
function initGSAPAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Give Lenis & layout time to settle before computing scroll positions
  setTimeout(() => {
    ScrollTrigger.refresh();
  }, 300);

  // Stagger Reveal Text / Cards (Fade Up)
  const fadeUpElements = document.querySelectorAll('.gsap-fade-up');
  fadeUpElements.forEach(el => {
    gsap.fromTo(el,
      { y: 40, opacity: 0, immediateRender: false },
      {
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
      }
    );
  });

  // Stagger Cards Reveal
  const staggers = document.querySelectorAll('.gsap-stagger');
  staggers.forEach(parent => {
    const children = parent.querySelectorAll('.gsap-stagger-item');
    if (!children.length) return;

    // Set initial state via CSS so GSAP doesn't immediately wipe opacity to 0
    children.forEach(child => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(50px)';
    });

    gsap.fromTo(children,
      { y: 50, opacity: 0 },
      {
        scrollTrigger: {
          trigger: parent,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            // Safety fallback: ensure cards are visible after trigger
            setTimeout(() => {
              children.forEach(child => {
                child.style.opacity = '';
                child.style.transform = '';
              });
            }, 1500);
          }
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        onComplete: () => {
          // Clear inline styles after animation to avoid specificity conflicts
          children.forEach(child => {
            child.style.opacity = '';
            child.style.transform = '';
          });
        }
      }
    );
  });

  // Scale In animations
  const scaleElements = document.querySelectorAll('.gsap-scale-in');
  scaleElements.forEach(el => {
    gsap.from(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      scale: 0.9,
      opacity: 0,
      duration: 0.8,
      ease: 'back.out(1.4)'
    });
  });

  // Horizontal Scroll Section (solutions.html / Home Solutions)
  const horizontalSection = document.querySelector('.gsap-horizontal-scroll');
  if (horizontalSection) {
    const container = horizontalSection.querySelector('.gsap-horizontal-container');
    const cards = container.querySelectorAll('.horizontal-card');
    const totalWidth = container.scrollWidth - window.innerWidth + 120; // offset

    gsap.to(container, {
      scrollTrigger: {
        trigger: horizontalSection,
        start: 'top top',
        end: `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
      x: -totalWidth,
      ease: 'none'
    });
  }

  // Card Stacking Pin and Scale Effect
  const stackCards = document.querySelectorAll('.stack-card');
  if (stackCards.length > 0) {
    stackCards.forEach((card, index) => {
      // Avoid pinning the last card
      if (index < stackCards.length - 1) {
        gsap.to(card, {
          scrollTrigger: {
            trigger: card,
            start: 'top 120px',
            endTrigger: '.stack-cards-container',
            end: 'bottom bottom',
            pin: true,
            pinSpacing: false,
            scrub: true
          },
          scale: 0.95 - (stackCards.length - index) * 0.02,
          opacity: 0.9,
          ease: 'none'
        });
      }
    });
  }
}

// 9. Premium Page Transitions
function initPageTransitions() {
  const links = document.querySelectorAll('a[href]');
  links.forEach(link => {
    const href = link.getAttribute('href');
    
    // Ignore internal page hash links, mailto, tel, target="_blank", or external URLs
    if (
      href.startsWith('#') || 
      href.startsWith('mailto:') || 
      href.startsWith('tel:') || 
      link.getAttribute('target') === '_blank' ||
      href.includes('javascript:void(0)')
    ) {
      return;
    }

    link.addEventListener('click', e => {
      e.preventDefault();
      
      gsap.to('.transition-overlay', {
        y: '0%',
        duration: 0.5,
        ease: 'power3.inOut',
        onComplete: () => {
          window.location.href = href;
        }
      });
    });
  });
}
