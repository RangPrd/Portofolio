/* ==========================================================================
   Rangga Priyadinata — Cosmic Dark & Interactive 3D Physics Lanyard Engine
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Preloader (0% -> 100%)
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const preloaderNum = document.getElementById('preloaderNum');
  const preloaderBar = document.getElementById('preloaderBar');

  let loadPct = 0;
  const loadTimer = setInterval(() => {
    loadPct = Math.min(100, loadPct + Math.floor(Math.random() * 14) + 9);
    if (preloaderNum) preloaderNum.textContent = String(loadPct);
    if (preloaderBar) preloaderBar.style.width = `${loadPct}%`;
    if (loadPct >= 100) {
      clearInterval(loadTimer);
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('done');
          setTimeout(() => {
            preloader.style.display = 'none';
          }, 480);
        }
      }, 120);
    }
  }, 55);

  // --------------------------------------------------------------------------
  // 2. Interactive Cosmic Starfield & Luminous Shooting Meteors Canvas
  // --------------------------------------------------------------------------
  let pointerX = -9999;
  let pointerY = -9999;
  window.addEventListener(
    'pointermove',
    (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    },
    { passive: true }
  );

  const starCanvas = document.getElementById('starfield');
  if (starCanvas) {
    const sCtx = starCanvas.getContext('2d');
    let sw = 0;
    let sh = 0;
    let stars = [];
    let meteors = [];

    function resizeStarfield() {
      sw = window.innerWidth;
      sh = window.innerHeight;
      starCanvas.width = sw;
      starCanvas.height = sh;
      const count = Math.min(155, Math.floor((sw * sh) / 10000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * sw,
        y: Math.random() * sh,
        r: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.68 + 0.2,
        speed: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
      }));
    }

    function maybeSpawnMeteor() {
      if (meteors.length < 3 && Math.random() < 0.022) {
        meteors.push({
          x: Math.random() * sw * 0.85,
          y: Math.random() * sh * 0.35,
          len: Math.random() * 115 + 85,
          vx: Math.random() * 6.5 + 7.5,
          vy: Math.random() * 4.5 + 5,
          life: 1
        });
      }
    }

    function drawStars() {
      sCtx.clearRect(0, 0, sw, sh);
      const litStars = [];

      for (const st of stars) {
        st.alpha += st.speed;
        if (st.alpha > 0.92 || st.alpha < 0.16) st.speed *= -1;

        const dx = st.x - pointerX;
        const dy = st.y - pointerY;
        const dist = Math.hypot(dx, dy);
        const boost = dist < 175 ? (1 - dist / 175) : 0;
        const radius = st.r + boost * 1.35;
        const alpha = Math.min(1, st.alpha + boost * 0.6);

        if (boost > 0.15) {
          litStars.push({ x: st.x, y: st.y, b: boost });
          sCtx.beginPath();
          sCtx.arc(st.x, st.y, radius * 3.2, 0, Math.PI * 2);
          sCtx.fillStyle = `rgba(56, 189, 248, ${(boost * 0.22).toFixed(2)})`;
          sCtx.fill();
        }

        sCtx.beginPath();
        sCtx.arc(st.x, st.y, radius, 0, Math.PI * 2);
        sCtx.fillStyle = boost > 0.2
          ? `rgba(186, 230, 253, ${alpha.toFixed(2)})`
          : `rgba(226, 238, 255, ${alpha.toFixed(2)})`;
        sCtx.fill();
      }

      // Subtle cursor-reactive constellation threads
      for (let i = 0; i < litStars.length; i++) {
        for (let j = i + 1; j < litStars.length; j++) {
          const a = litStars[i];
          const b = litStars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 115) {
            const lineAlpha = (1 - d / 115) * Math.min(a.b, b.b) * 0.34;
            sCtx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha.toFixed(2)})`;
            sCtx.lineWidth = 0.85;
            sCtx.beginPath();
            sCtx.moveTo(a.x, a.y);
            sCtx.lineTo(b.x, b.y);
            sCtx.stroke();
          }
        }
      }

      maybeSpawnMeteor();
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.018;
        if (m.life <= 0 || m.x > sw + 150 || m.y > sh + 150) {
          meteors.splice(i, 1);
          continue;
        }
        const tx = m.x - m.len;
        const ty = m.y - m.len * 0.66;
        const grad = sCtx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(224, 242, 254, ${m.life.toFixed(2)})`);
        grad.addColorStop(0.35, `rgba(96, 165, 250, ${(m.life * 0.62).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        sCtx.save();
        sCtx.shadowColor = 'rgba(100, 164, 255, 0.75)';
        sCtx.shadowBlur = 10;
        sCtx.strokeStyle = grad;
        sCtx.lineWidth = 2;
        sCtx.lineCap = 'round';
        sCtx.beginPath();
        sCtx.moveTo(m.x, m.y);
        sCtx.lineTo(tx, ty);
        sCtx.stroke();
        sCtx.restore();
      }

      requestAnimationFrame(drawStars);
    }

    window.addEventListener('resize', resizeStarfield);
    resizeStarfield();
    requestAnimationFrame(drawStars);
  }

  // --------------------------------------------------------------------------
  // 3. Typewriter Animated Subtitle
  // --------------------------------------------------------------------------
  const phrases = [
    'International Relations Student',
    'Public Relations & Cultural Liaison',
    'PDD, Media & Event Operations',
    'Policy & Geopolitics Researcher'
  ];
  const typeEl = document.getElementById('typewriterText');
  if (typeEl) {
    let pIdx = 0;
    let cIdx = phrases[0].length;
    let deleting = true;

    function tickTypewriter() {
      const current = phrases[pIdx];
      if (!deleting) {
        cIdx++;
        typeEl.textContent = current.slice(0, cIdx);
        if (cIdx >= current.length) {
          deleting = true;
          setTimeout(tickTypewriter, 2000);
          return;
        }
        setTimeout(tickTypewriter, 52);
      } else {
        cIdx--;
        typeEl.textContent = current.slice(0, cIdx);
        if (cIdx <= 0) {
          deleting = false;
          pIdx = (pIdx + 1) % phrases.length;
          setTimeout(tickTypewriter, 260);
          return;
        }
        setTimeout(tickTypewriter, 28);
      }
    }
    setTimeout(tickTypewriter, 2100);
  }

  // --------------------------------------------------------------------------
  // 4. Interactive 3D Spring-Pendulum Lanyard ID Card
  // --------------------------------------------------------------------------
  const stage = document.getElementById('lanyardStage');
  const lCanvas = document.getElementById('lanyardCanvas');
  const cardEl = document.getElementById('lanyardCard');
  const glareEl = document.getElementById('idGlare');
  const hintEl = document.getElementById('lanyardHint');

  if (stage && lCanvas && cardEl) {
    const ctx = lCanvas.getContext('2d');
    const CARD_W = 248;
    const CARD_H = 356;

    let stageW = 480;
    let stageH = 590;
    let anchorX = 240;
    const anchorY = 0;
    const restLen = 172;

    // Bob position = clasp point at top-center of card
    let bobX = 248;
    let bobY = restLen;
    let vx = 1.8; // slight initial entrance swing
    let vy = 0;
    let dragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let spinY = 0;
    let spinVelY = 0;
    let timeTick = 0;

    const TOP_EXT = 150;

    function syncLanyardSize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stageW = rect.width || 440;
      stageH = rect.height || 560;
      lCanvas.width = stageW * dpr;
      lCanvas.height = (stageH + TOP_EXT) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      anchorX = stageW * 0.54;
      if (!dragging && timeTick === 0) {
        bobX = anchorX + 24;
        bobY = restLen;
      }
    }

    function drawWovenStrap(ax, ay, bx, by) {
      ctx.clearRect(0, 0, stageW, stageH + TOP_EXT);
      const cAy = 0; // very top of extended ceiling canvas
      const cBy = by + TOP_EXT;

      // Control point for natural catenary/slack curve
      const midX = (ax + bx) * 0.5 + (bx - ax) * 0.08;
      const midY = (cAy + cBy) * 0.5 + 14;

      // Back strap shadow/loop
      ctx.save();
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ax + 14, cAy - 6);
      ctx.quadraticCurveTo(midX + 7, midY, bx + 3, cBy - 16);
      ctx.strokeStyle = '#090f1f';
      ctx.lineWidth = 17;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Main front black woven strap
      ctx.beginPath();
      ctx.moveTo(ax - 10, cAy - 6);
      ctx.quadraticCurveTo(midX - 3, midY, bx - 2, cBy - 16);
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 19;
      ctx.stroke();

      // Subtle woven edge highlight
      ctx.beginPath();
      ctx.moveTo(ax - 10, cAy - 6);
      ctx.quadraticCurveTo(midX - 3, midY, bx - 2, cBy - 16);
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.16)';
      ctx.lineWidth = 17;
      ctx.setLineDash([2, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Printed text along lanyard strap ("RANGGA PRIYADINATA ✦")
      const angle = Math.atan2(cBy - 16 - cAy, bx - (ax - 10));
      const dist = Math.hypot(bx - (ax - 10), cBy - 16 - cAy);
      if (dist > 80) {
        ctx.save();
        const tx = (ax - 10 + bx - 2) * 0.5 - 1;
        const ty = (cAy + cBy - 16) * 0.52;
        ctx.translate(tx, ty);
        ctx.rotate(angle);
        ctx.fillStyle = 'rgba(241, 245, 249, 0.86)';
        ctx.font = '700 9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RANGGA PRIYADINATA  ✦  UPNVY HI', 0, 0);
        ctx.restore();
      }

      // Metallic D-ring hook above clasp
      ctx.beginPath();
      ctx.arc(bx, cBy - 18, 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }

    function stepLanyard() {
      timeTick += 0.025;

      if (!dragging) {
        const dx = bobX - anchorX;
        const dy = bobY - anchorY;
        const dist = Math.max(20, Math.hypot(dx, dy));

        // Hooke's spring force along the strap
        const stretch = dist - restLen;
        const k = 0.085;
        const fxSpring = -(dx / dist) * stretch * k;
        const fySpring = -(dy / dist) * stretch * k;

        // Gravity + subtle cosmic breeze
        const gravity = 0.72;
        const idleBreeze = Math.sin(timeTick) * 0.045;

        vx = (vx + fxSpring + idleBreeze) * 0.945;
        vy = (vy + fySpring + gravity) * 0.945;

        bobX += vx;
        bobY += vy;

        spinVelY = (spinVelY - spinY * 0.06 + vx * 0.14) * 0.9;
        spinY += spinVelY;
      }

      const dx = bobX - anchorX;
      const dy = Math.max(40, bobY - anchorY);
      const swingDeg = Math.max(-34, Math.min(34, (-Math.atan2(dx, dy) * 180) / Math.PI * 0.85));
      const tiltX = Math.max(-18, Math.min(18, (vy * -1.4)));
      const tiltY = Math.max(-26, Math.min(26, spinY));

      const cardLeft = bobX - CARD_W * 0.5;
      const cardTop = bobY;

      cardEl.style.transformOrigin = '50% -18px';
      cardEl.style.transform = `translate3d(${cardLeft.toFixed(1)}px, ${cardTop.toFixed(1)}px, 0) rotateZ(${swingDeg.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;

      if (glareEl) {
        const gx = 50 + tiltY * 1.5;
        const gy = 30 - tiltX * 1.5;
        glareEl.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.48), transparent 62%)`;
      }

      drawWovenStrap(anchorX, anchorY, bobX, bobY);
      requestAnimationFrame(stepLanyard);
    }

    cardEl.addEventListener('pointerdown', (e) => {
      dragging = true;
      cardEl.setPointerCapture(e.pointerId);
      const sRect = stage.getBoundingClientRect();
      const px = e.clientX - sRect.left;
      const py = e.clientY - sRect.top;
      dragOffsetX = px - bobX;
      dragOffsetY = py - bobY;
      vx = 0;
      vy = 0;
      if (hintEl) hintEl.style.opacity = '0.35';
    });

    cardEl.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const sRect = stage.getBoundingClientRect();
      const px = e.clientX - sRect.left;
      const py = e.clientY - sRect.top;
      const nextX = Math.max(CARD_W * 0.35, Math.min(stageW - CARD_W * 0.35, px - dragOffsetX));
      const nextY = Math.max(55, Math.min(stageH - CARD_H * 0.55, py - dragOffsetY));
      spinY = Math.max(-28, Math.min(28, (nextX - bobX) * 1.9));
      vx = (nextX - bobX) * 0.65;
      vy = (nextY - bobY) * 0.65;
      bobX = nextX;
      bobY = nextY;
    });

    const endDrag = () => {
      dragging = false;
    };
    cardEl.addEventListener('pointerup', endDrag);
    cardEl.addEventListener('pointercancel', endDrag);

    window.addEventListener('resize', syncLanyardSize);
    syncLanyardSize();
    requestAnimationFrame(stepLanyard);
  }

  // --------------------------------------------------------------------------
  // 5. IndexedDB Helper for High-Res Profile & PDD Photos
  // --------------------------------------------------------------------------
  const DB_NAME = 'rangga_cosmic_portfolio_db';
  const DB_VER = 1;

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(DB_NAME, DB_VER);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        if (!db.objectStoreNames.contains('pdd')) db.createObjectStore('pdd', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function dbGet(store, key) {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    });
  }

  async function dbSet(store, key, val) {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(store, 'readwrite');
      if (key !== null) tx.objectStore(store).put(val, key);
      else tx.objectStore(store).put(val);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  async function dbGetAll(store) {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(store, 'readonly');
      const req = tx.objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  }

  async function dbDelete(store, key) {
    const db = await openDb();
    return new Promise((resolve) => {
      const tx = db.transaction(store, 'readwrite');
      tx.objectStore(store).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  }

  // --------------------------------------------------------------------------
  // 6. Profile Photo Loader (Static assets/profile.jpg + Live Upload)
  // --------------------------------------------------------------------------
  const profileInput = document.getElementById('profileFileInput');
  const lanyardImg = document.getElementById('lanyardPhotoImg');
  const lanyardFallback = document.getElementById('lanyardPhotoFallback');
  const aboutImg = document.getElementById('aboutPhotoImg');
  const aboutFallback = document.getElementById('aboutPhotoFallback');

  function applyProfileSrc(src) {
    [
      [lanyardImg, lanyardFallback],
      [aboutImg, aboutFallback]
    ].forEach(([img, fb]) => {
      if (!img) return;
      const markReady = () => {
        if (img.naturalWidth > 0) {
          img.classList.add('loaded');
          if (fb) fb.style.display = 'none';
        }
      };
      img.onload = markReady;
      img.onerror = () => {
        img.classList.remove('loaded');
        if (fb) fb.style.display = 'flex';
      };
      if (img.getAttribute('src') !== src) {
        img.src = src;
      }
      if (img.complete && img.naturalWidth > 0) {
        markReady();
      }
    });
  }

  // Check static assets/profile.jpg or stored IndexedDB override
  (async () => {
    try {
      const savedProfile = await dbGet('kv', 'profileDataUrl');
      if (savedProfile) {
        applyProfileSrc(savedProfile);
        return;
      }
    } catch {}
    applyProfileSrc('assets/profile.jpg');
  })();

  ['QuickPhotoBtn', 'changeProfileBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn && profileInput) {
      btn.addEventListener('click', () => profileInput.click());
    }
  });

  const lanyardPhotoBox = document.getElementById('lanyardPhotoBox');
  if (lanyardPhotoBox && profileInput) {
    lanyardPhotoBox.addEventListener('dblclick', () => profileInput.click());
  }

  if (profileInput) {
    profileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result;
        applyProfileSrc(dataUrl);
        try {
          await dbSet('kv', 'profileDataUrl', dataUrl);
        } catch {}
        showToast('Foto profil berhasil dipasang di Lanyard & About Me!');
      };
      reader.readAsDataURL(file);
    });
  }

  // --------------------------------------------------------------------------
  // 7. Portfolio Data: Projects, Activities, Achievements, Skills Stack
  // --------------------------------------------------------------------------
  const PROJECTS = [
    {
      slug: 'sinergi-nikel',
      theme: 'theme-policy',
      badge: 'ACTION UNS 2026 · Turnitin 4%',
      thumbTitle: 'SINERGI-NIKEL Journal Paper',
      thumbSub: 'Data Processing · Core Paper Framework · GVC Policy',
      title: 'SINERGI-NIKEL — LKTI ACTION UNS 2026',
      shortDesc:
        'Mengolah dataset utama (BKPM, UN Comtrade, Badan Geologi) dan merancang sebagian besar kerangka jurnal ilmiah 15 halaman bertema Asta Cita Presiden (Turnitin 4%).',
      role: 'Ketua Tim · Pengolah Data & Perancang Kerangka Utama Jurnal',
      fullDesc:
        'Karya Tulis Ilmiah yang dikompetisikan pada ajang nasional ACTION UNS 2026 (Universitas Sebelas Maret, 14 November 2026) dengan tingkat orisinalitas Turnitin 4% Overall Similarity. Sebagai Ketua Tim, saya mengolah data empiris lintas lembaga dan menyusun sebagian besar kerangka utama jurnal ilmiah mengenai strategi dekonsentrasi rantai nilai dan tata kelola keuangan digital hilirisasi nikel Indonesia.',
      highlights: [
        'Mengolah dan menyintesis data investasi 477 proyek LKPM BKPM (2025), matriks ekspor UN Comtrade/WITS (HS 720260, HS 750110, HS 750210), serta neraca Badan Geologi & USGS.',
        'Merancang sebagian besar kerangka jurnal paper, rumusan masalah, arsitektur argumen Global Value Chains (GVC) & Asymmetric Interdependence, serta analisis regulasi WTO WT/DS592/R, IRA AS (FEOC ≥25%), dan EU Battery Regulation.',
        'Merumuskan sintesis solusi 3 pilar SINERGI-NIKEL: Joint Venture Trilateral (≤24% FEOC), audit akuntansi keberlanjutan SAK/IFRS S1–S2, dan Blockchain Digital Battery Passport.'
      ],
      tech: ['Data Processing', 'Journal Architecture', 'Global Value Chains', 'WTO & IRA Policy', 'Turnitin 4%'],
      pdf: 'assets/SINERGI-NIKEL_Research_Paper_2026.pdf'
    },
    {
      slug: 'burger-bangor-jaff',
      theme: 'theme-festival',
      cover: 'assets/pdd/pdd-01.jpg',
      badge: 'Individual Sponsorship Task',
      thumbTitle: 'Burger Bangor × JAFF Kids',
      thumbSub: 'Individual Sponsorship Video Production & Edit',
      title: 'Video Sponsorship Burger Bangor — JAFF Kids',
      shortDesc:
        'Penugasan individu memproduksi dan menyunting video promosi sponsorship brand Burger Bangor pada rangkaian JAFF Kids 2026.',
      role: 'Individual Video Editor & Sponsorship Content Creator',
      fullDesc:
        'Selama pelaksanaan JAFF Kids (21st Jogja-NETPAC Asian Film Festival), saya mendapat tugas secara individu untuk menggarap video sponsorship bagi mitra brand Burger Bangor — mulai dari pemilihan footage, ritme pemotongan visual, hingga pengemasan pesan sponsor agar selaras dengan atmosfer meriah festival.',
      highlights: [
        'Mengerjakan penyuntingan video sponsorship Burger Bangor secara mandiri sesuai kebutuhan eksposur mitra di JAFF Kids.',
        'Memadukan momen antusiasme pengunjung festival dengan identitas visual brand sponsor secara dinamis dan menarik.',
        'Menyelesaikan produksi tepat waktu di tengah padatnya jadwal operasional harian festival.'
      ],
      tech: ['Video Editing', 'Brand Sponsorship', 'Visual Storytelling', 'Color & Pacing', 'PDD Media'],
      video: '../KUMUPULAN%20FOTO%20DAN%20VIDEO/HASIL%20EDIT%20DUBBING/SPONSOR%20SHIP%20BANGOR.mp4'
    },
    {
      slug: 'animasi-workshop-jaff',
      theme: 'theme-media',
      cover: 'assets/pdd/pdd-03.jpg',
      badge: 'Motion Visual & Operator',
      thumbTitle: 'Animasi Pemateri Workshop',
      thumbSub: 'Interactive Presentation & Live Workshop Operator',
      title: 'Animasi Materi Pemateri & Operator Workshop JAFF',
      shortDesc:
        'Membuat animasi presentasi pemateri (“Membawa Karakter Hidup dengan Suaramu!”) agar lebih hidup dan menarik, sekaligus bertugas sebagai Operator workshop.',
      role: 'Motion Presentation Designer & Workshop Operator',
      fullDesc:
        'Pada sesi lokakarya sulih suara (dubbing) anak di JAFF Kids 2026, saya merancang animasi materi presentasi pemateri agar tampil interaktif dan memikat audiens anak-anak, sekaligus mengawal jalannya sesi sebagai Operator layar dan perangkat teknis di ruang workshop.',
      highlights: [
        'Mendesain gerakan animasi visual pada slide materi pemateri sehingga penyampaian materi jauh lebih ekspresif bagi peserta anak.',
        'Bertugas langsung sebagai Operator teknis selama sesi workshop berlangsung, mengatur transisi materi, pemutaran klip, dan kesiapan layar proyeksi.'
      ],
      tech: ['Presentation Animation', 'Motion Graphics', 'Workshop Operator', 'Screen Control', 'Visual Design'],
      video: 'assets/videos/animasi-ppt-workshop.mp4'
    },
    {
      slug: 'dubbing-workshop-jaff',
      theme: 'theme-tech',
      cover: 'assets/pdd/pdd-07.jpg',
      badge: 'Audio-Visual Dubbing Edit',
      thumbTitle: 'Edit Hasil Dubbing Workshop',
      thumbSub: 'Voice-Over Sync & Post-Production · JAFF Kids',
      title: 'Penyuntingan Video Hasil Dubbing Workshop JAFF',
      shortDesc:
        'Menyunting dan menyelaraskan rekaman suara hasil praktik dubbing peserta menjadi karya video akhir sesi lokakarya JAFF Kids.',
      role: 'Video & Audio Sync Editor — JAFF Kids Workshop',
      fullDesc:
        'Setelah peserta anak-anak mempraktikkan pengisian suara karakter bersama pemateri di workshop JAFF Kids, saya menyunting dan menyinkronkan rekaman vokal dubbing tersebut dengan adegan animasi/film sehingga menjadi hasil karya yang utuh untuk ditayangkan.',
      highlights: [
        'Menyelaraskan timing dialog (lip-sync & ekspresi suara) hasil rekaman peserta dengan potongan adegan visual.',
        'Merapikan level audio dan transisi video dengan cepat agar hasil karya peserta siap diputar.'
      ],
      tech: ['Dubbing Audio Sync', 'Video Editing', 'Sound Balancing', 'Fast Turnaround'],
      video: '../KUMUPULAN%20FOTO%20DAN%20VIDEO/HASIL%20EDIT%20DUBBING/WORKSHOP%20DUBING.mp4'
    },
    {
      slug: 'jaff-kids-2026',
      theme: 'theme-festival',
      cover: 'assets/pdd/act-jaff-profile.jpg',
      badge: '28 Nov – 2 Des 2026',
      thumbTitle: 'JAFF 21 “INFLUX” & JAFF Kids',
      thumbSub: 'PDD DSLR Photography · Usher/LO · Screen Operator',
      title: 'JAFF Kids (JAFF 21) — PDD, Usher/LO & Operator Layar',
      shortDesc:
        'Dokumentasi fotografi DSLR panggung utama, pameran instalasi, talkshow sineas, pendampingan tamu/penonton (Usher/LO), dan operator layar.',
      role: 'Volunteer — Usher/LO, PDD Fotografi/Video & Operator Layar',
      fullDesc:
        'Kontribusi menyeluruh selama lima hari penyelenggaraan JAFF Kids dalam rangkaian 21st Jogja-NETPAC Asian Film Festival (“INFLUX”), mencakup fotografi dokumentasi PDD, keramahtamahan penonton anak & keluarga sebagai Usher/LO, serta pengoperasian layar.',
      highlights: [
        'PDD Fotografi DSLR: Mengabadikan momen panggung utama JAFF 21 INFLUX, instalasi seni anak, workshop dubbing, dan sesi diskusi panelis/sineas.',
        'Usher & Liaison Officer (LO): Memandu audiens anak, orang tua, tamu undangan, dan pemateri agar alur acara kondusif dan ramah.',
        'Operator Layar: Mengoperasikan perangkat proyeksi dan layar pemutaran selama sesi pemutaran film maupun lokakarya.'
      ],
      tech: ['DSLR Photography', 'Usher & LO', 'Screen Operation', 'Event Hospitality', 'PDD']
    },
    {
      slug: 'diplomasi-budaya',
      theme: 'theme-diplomacy',
      cover: 'assets/pdd/act-isafis-fasilitator.jpg',
      badge: '2025 – 2026',
      thumbTitle: 'UniSZA · AIESEC · ISAFIS',
      thumbSub: 'Cross-Cultural Diplomacy & Liaison',
      title: 'Kolaborasi Internasional UniSZA, AIESEC & ISAFIS',
      shortDesc:
        'Rangkaian peran Sekretaris Seminar Internasional UniSZA Malaysia, Fasilitator Budaya AIESEC & ISAFIS, serta Pemandu Tamu Internasional.',
      role: 'Sekretaris Panitia · Fasilitator · International Guest Guide · Talent',
      fullDesc:
        'Melalui Laboratorium Antar Budaya dan Swaramandala UPN “Veteran” Yogyakarta, saya terlibat aktif menjembatani pertukaran akademik dan seni budaya Indonesia bersama mahasiswa serta delegasi mancanegara.',
      highlights: [
        'Kelas Seminar Umum UniSZA Malaysia (15 Sep 2026): Sekretaris Panitia yang mengelola persuratan resmi, daftar hadir, dan dokumentasi akademik.',
        'Swaramandala × AIESEC (20 Jul 2026): Fasilitator pertukaran budaya dan pengenalan praktik gamelan bagi peserta internasional.',
        'Swaramandala × ISAFIS (25 & 27 Okt 2025): Fasilitator Workshop budaya (27 Okt), Talent Acara Puncak (25 Okt), serta International Guest Guide bagi delegasi Polandia, Jepang, Korea Selatan, dan negara-negara Afrika.'
      ],
      tech: ['Cultural Diplomacy', 'Liaison Officer', 'Secretarial Admin', 'Facilitation', 'Cross-Cultural Comm']
    },
    {
      slug: 'talent-kampus-upnvy',
      theme: 'theme-media',
      cover: 'assets/pdd/act-prawisuda.jpg',
      badge: '2025 – 2026',
      thumbTitle: 'Pra-Wisuda · Dies Natalis · HUT HI',
      thumbSub: 'Gamelan Swaramandala & Campus Stage Talent',
      title: 'Talent & Pengiring Panggung — Pra-Wisuda, Dies Natalis & HUT HI',
      shortDesc:
        'Tampil sebagai pengiring karawitan/gamelan dan talent panggung pada prosesi Pra-Wisuda UPNVY, Dies Natalis Universitas, serta HUT Jurusan HI.',
      role: 'Accompanist (Talent) & Cultural Stage Performer',
      fullDesc:
        'Berperan aktif mewakili Swaramandala dan mahasiswa Ilmu Hubungan Internasional dalam berbagai agenda seremonial resmi universitas maupun perayaan jurusan di UPN “Veteran” Yogyakarta.',
      highlights: [
        'Pra-Wisuda UPNVY (28 Nov 2026): Pengiring (Talent) dalam prosesi seremonial pelepasan calon wisudawan.',
        'Dies Natalis UPNVY (13 Des 2025) & HUT Jurusan HI (13 Sep 2025): Talent penampil panggung bersama ansambel karawitan Swaramandala.'
      ],
      tech: ['Cultural Performance', 'Gamelan Ensemble', 'Stage Coordination', 'Team Discipline']
    },
    {
      slug: 'project-aksi-pr',
      theme: 'theme-pr',
      cover: 'assets/pdd/act-aksi.jpg',
      badge: '10 Mei 2026',
      thumbTitle: 'Project Aksi Social PR',
      thumbSub: 'Public Relations & Community Outreach',
      title: 'Project Aksi — Kegiatan Sosial Panti Asuhan',
      shortDesc:
        'Mengelola strategi komunikasi eksternal, koordinasi mitra, dan publikasi kegiatan sosial panti asuhan bersama tim lintas divisi.',
      role: 'Panitia — Divisi Public Relations',
      fullDesc:
        'Project Aksi merupakan inisiatif pengabdian sosial panti asuhan di Yogyakarta. Sebagai anggota Divisi Public Relations, saya bertanggung jawab menjaga kelancaran komunikasi dengan pihak eksternal serta memastikan pesan kegiatan tersampaikan dengan baik.',
      highlights: [
        'Menangani hubungan masyarakat (PR), komunikasi eksternal, dan koordinasi pemangku kepentingan panti asuhan.',
        'Bekerja sama dengan divisi acara dan PDD dalam penyebaran publikasi serta kelancaran operasional di lapangan.'
      ],
      tech: ['Public Relations', 'Stakeholder Outreach', 'Event Publication', 'Team Coordination']
    },
    {
      slug: 'creative-tech-early',
      theme: 'theme-tech',
      badge: '2022 – 2025',
      thumbTitle: 'Smart Home & Video Marketing',
      thumbSub: 'PN Electrochic · Pusat Cepu · SSC · Multimedia Lab',
      title: 'Smart Home Prototype & Magang Video Marketing',
      shortDesc:
        'Pengembangan purwarupa smart-home hemat energi (PN Electrochic Challenge), magang video marketing di Pusat Cepu & SSC, serta asisten lab 3 tahun.',
      role: 'Video Marketing Intern · Programming Team · Lab Assistant',
      fullDesc:
        'Fondasi kuat di bidang produksi konten pemasaran video dan rekayasa teknologi melalui magang kreatif di Pusat Cepu dan SSC, kompetisi PN Electrochic Challenge (“Saving Energy for World”), serta Asisten Laboratorium Multimedia & Informatika SMAN 1 Cepu selama 3 tahun.',
      highlights: [
        'Merancang, merekam, dan menyunting video promosi digital di Pusat Cepu & SSC.',
        'Menangani pemrograman dan desain model smart-home fokus efisiensi energi pada PN Electrochic Challenge.',
        'Menjaga kesiapan komputer dan fasilitas multimedia pembelajaran selama 3 tahun di SMAN 1 Cepu.'
      ],
      tech: ['Video Marketing', 'Basic Programming', 'Smart Home Design', 'Multimedia Lab', 'Canva']
    }
  ];

  const ACTIVITIES = [
    {
      tag: 'Organisasi · UPNVY',
      date: '2026 – Sekarang',
      title: 'Laboratorium Antar Budaya — UPN “Veteran” Yogyakarta',
      role: 'Secretary & Public Relations',
      bullets: [
        'Mengelola administrasi laboratorium, dokumentasi, korespondensi, dan pencatatan kegiatan.',
        'Mengoordinasikan komunikasi dengan mahasiswa, organisasi, mitra komunitas, dan pemangku kepentingan eksternal.'
      ]
    },
    {
      tag: 'Organisasi · UPNVY',
      date: '2025 – 2026',
      title: 'Swaramandala — Laboratorium Antar Budaya',
      role: 'Head of Inventory, Logistics & Equipment Division',
      bullets: [
        'Memimpin pencatatan inventaris, sirkulasi alat, prosedur peminjaman, serta kesiapan teknis sebelum latihan dan pementasan.'
      ]
    },
    {
      tag: 'Akademik · HI UPNVY',
      date: '2025 – Sekarang',
      title: 'HI-H, Ilmu Hubungan Internasional UPNVY',
      role: 'Class Coordinator / Person in Charge',
      bullets: [
        'Menjadi penghubung komunikasi akademik antara dosen dan mahasiswa serta mengoordinasikan jadwal dan informasi kelas.'
      ]
    },
    {
      tag: 'Volunteer Festival',
      date: '28 Nov – 2 Des 2026',
      title: 'JAFF Kids — 21st Jogja-NETPAC Asian Film Festival',
      role: 'Volunteer — Usher/LO, PDD, Video Sponsor, Animator & Operator',
      bullets: [
        '<strong>Sponsorship &amp; Motion:</strong> Penugasan individu membuat video sponsor <em>Burger Bangor</em>, animasi presentasi pemateri workshop, serta edit hasil video dubbing.',
        '<strong>Usher/LO, PDD &amp; Operator:</strong> Dokumentasi fotografi DSLR, memandu audiens/tamu, dan menjadi operator layar pemutaran maupun sesi workshop.'
      ]
    },
    {
      tag: 'Lomba Karya Tulis Ilmiah',
      date: '14 Nov 2026',
      title: 'LKTI ACTION UNS 2026 — Jurnal SINERGI-NIKEL',
      role: 'Ketua Tim · Pengolah Data & Perancang Kerangka Utama',
      bullets: [
        'Mengolah dataset investasi-perdagangan (BKPM, UN Comtrade, Badan Geologi) dan merancang sebagian besar kerangka jurnal ilmiah (Turnitin 4%).'
      ]
    },
    {
      tag: 'Talent Kampus',
      date: '28 Nov 2026',
      title: 'Pra-Wisuda — UPN “Veteran” Yogyakarta',
      role: 'Pengiring (Talent)',
      bullets: [
        'Tampil sebagai pengiring (talent) dalam prosesi seremonial Pra-Wisuda universitas.'
      ]
    },
    {
      tag: 'Pelatihan HI',
      date: '1 Nov 2026',
      title: 'Pelatihan Simulasi Resolusi Konflik',
      role: 'Peserta',
      bullets: [
        'Mengikuti simulasi negosiasi, mediasi, diplomasi, dan penyelesaian konflik terstruktur.'
      ]
    },
    {
      tag: 'Seminar Internasional',
      date: '15 Sep 2026',
      title: 'Kelas Seminar Umum UniSZA (Malaysia)',
      role: 'Panitia — Sekretaris',
      bullets: [
        'Mengelola administrasi kesekretariatan, surat-menyurat resmi, daftar hadir, dan dokumentasi seminar bersama UniSZA Malaysia.'
      ]
    },
    {
      tag: 'Pertukaran Budaya',
      date: '20 Jul 2026',
      title: 'Swaramandala × AIESEC',
      role: 'Fasilitator',
      bullets: [
        'Memfasilitasi pengenalan budaya Indonesia dan praktik gamelan bagi peserta pertukaran internasional.'
      ]
    },
    {
      tag: 'Kepanitiaan Sosial',
      date: '10 Mei 2026',
      title: 'Project Aksi — Kegiatan Sosial Panti Asuhan',
      role: 'Panitia — Public Relations',
      bullets: [
        'Mengelola komunikasi eksternal, koordinasi mitra, dan publikasi kegiatan sosial.'
      ]
    },
    {
      tag: 'Kepanitiaan Acara',
      date: '9 Mei 2026',
      title: 'Angkringan Party',
      role: 'Panitia — Divisi P3K',
      bullets: [
        'Menyiapkan perlengkapan P3K dan kesiapsiagaan kesehatan/keselamatan selama acara.'
      ]
    },
    {
      tag: 'Kepanitiaan Kampus',
      date: '2025 – 2026',
      title: 'Essay Competition — UPN “Veteran” Yogyakarta',
      role: 'Committee Member',
      bullets: [
        'Mendukung persiapan lomba, kebutuhan teknis acara, dan komunikasi pemangku kepentingan.'
      ]
    },
    {
      tag: 'Talent Universitas',
      date: '13 Des 2025',
      title: 'Dies Natalis UPN “Veteran” Yogyakarta',
      role: 'Talent',
      bullets: [
        'Tampil mengisi panggung perayaan Dies Natalis UPNVY bersama tim penampil.'
      ]
    },
    {
      tag: 'Workshop Internasional',
      date: '27 Okt 2025',
      title: 'Swaramandala × ISAFIS Workshop',
      role: 'Fasilitator',
      bullets: [
        'Memfasilitasi sesi lokakarya budaya interaktif bersama delegasi internasional ISAFIS.'
      ]
    },
    {
      tag: 'Puncak Internasional',
      date: '25 Okt 2025',
      title: 'Swaramandala × ISAFIS Puncak & Guest Guide',
      role: 'Talent & International Guest Guide',
      bullets: [
        'Tampil pada malam puncak sekaligus mendampingi tamu asal Polandia, Jepang, Korea Selatan, dan Afrika.'
      ]
    },
    {
      tag: 'Talent Jurusan',
      date: '13 Sep 2025',
      title: 'HUT Hubungan Internasional (Jurusan) UPNVY',
      role: 'Talent',
      bullets: [
        'Berpartisipasi sebagai penampil panggung dalam perayaan ulang tahun jurusan HI.'
      ]
    },
    {
      tag: 'Organisasi & Lab SMA',
      date: '2022 – 2025',
      title: 'Drum Band Gita Patrabhakti, PMR, Karang Taruna & Asisten Lab',
      role: 'Kepala Perlengkapan, SDM, P3K & Laboratory Assistant',
      bullets: [
        'Aktif 3 tahun di tiga divisi Drum Band, PMR Wira Kartika, Karang Taruna, Tata Boga, dan Asisten Lab Multimedia SMAN 1 Cepu.'
      ]
    }
  ];

  const ACHIEVEMENTS = [
    {
      badge: 'Tingkat Nasional · 2022',
      title: 'Juara 3 Nasional — Garuda Cup Championship (Karate)',
      sub: 'Male Kata – Cadet Category · Jepara, Indonesia',
      desc: 'Meraih peringkat ketiga tingkat nasional kategori Kata Putra Kadet, membuktikan kedisiplinan, konsistensi, fokus tinggi, dan ketangguhan mental di bawah tekanan kompetisi.'
    },
    {
      badge: 'LKTI Nasional · 14 Nov 2026',
      title: 'Ketua Tim LKTI — ACTION UNS 2026 (Turnitin 4%)',
      sub: 'Model Kebijakan SINERGI-NIKEL · UPNVY & UNS',
      desc: 'Mengolah data kuantitatif lintas lembaga dan merancang sebagian besar kerangka jurnal ilmiah 15 halaman mengenai dekonsentrasi rantai nilai dan tata kelola keuangan digital hilirisasi nikel.'
    },
    {
      badge: 'Sertifikasi / Pelatihan · 1 Nov 2026',
      title: 'Pelatihan Simulasi Resolusi Konflik',
      sub: 'Peserta Aktif · Yogyakarta',
      desc: 'Menyelesaikan pelatihan simulasi resolusi konflik yang mengasah teknik negosiasi, mediasi, diplomasi, dan pengambilan keputusan kolaboratif.'
    }
  ];

  const STACK_ITEMS = [
    {
      name: 'CapCut',
      sub: 'Video Editing',
      glow: 'rgba(226, 232, 240, 0.55)',
      svg: `<img src="assets/logos/capcut.png" alt="Logo CapCut" data-logo-slot="capcut" />`
    },
    {
      name: 'Canva',
      sub: 'Graphic & PDD',
      glow: 'rgba(0, 196, 204, 0.6)',
      svg: `<img src="assets/logos/canva.jpg" alt="Logo Canva" data-logo-slot="canva" />`
    },
    {
      name: 'VS Code',
      sub: 'Basic Coding',
      glow: 'rgba(35, 169, 242, 0.6)',
      svg: `<img src="assets/logos/vscode.png" alt="Logo VS Code" data-logo-slot="vscode" />`
    },
    {
      name: 'Microsoft Word',
      sub: 'Admin & Paper',
      glow: 'rgba(43, 124, 211, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="14" y="6" width="28" height="36" rx="4" fill="#2B7CD3"/>
        <path d="M14 15H42V24H14V15Z" fill="#185ABD"/>
        <path d="M14 24H42V33H14V24Z" fill="#103F91"/>
        <rect x="6" y="13" width="20" height="22" rx="3.5" fill="#185ABD" stroke="#93C5FD" stroke-width="0.8"/>
        <path d="M10.5 18.5L13 29.5L16 20.8L19 29.5L21.5 18.5" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      name: 'Microsoft Excel',
      sub: 'Data & Inventory',
      glow: 'rgba(33, 163, 102, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="14" y="6" width="28" height="36" rx="4" fill="#33C481"/>
        <path d="M14 15H42V24H14V15Z" fill="#21A366"/>
        <path d="M14 24H42V33H14V24Z" fill="#107C41"/>
        <rect x="6" y="13" width="20" height="22" rx="3.5" fill="#107C41" stroke="#86EFAC" stroke-width="0.8"/>
        <path d="M11.5 18.5L20.5 29.5M20.5 18.5L11.5 29.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'PowerPoint',
      sub: 'Slide Animation',
      glow: 'rgba(235, 108, 77, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <circle cx="27" cy="24" r="16" fill="#EB6C4D"/>
        <path d="M27 8A16 16 0 0 1 43 24H27V8Z" fill="#FF8F6B"/>
        <rect x="6" y="13" width="20" height="22" rx="3.5" fill="#C43E1C" stroke="#FDBA74" stroke-width="0.8"/>
        <path d="M12.5 29.5V18.5H16.8C18.8 18.5 20 19.7 20 21.5C20 23.3 18.8 24.5 16.8 24.5H12.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      name: 'Microsoft Teams',
      sub: 'Collaboration',
      glow: 'rgba(123, 131, 235, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <circle cx="33" cy="14" r="5" fill="#7B83EB"/>
        <rect x="25" y="21" width="16" height="15" rx="4" fill="#5059C9"/>
        <circle cx="22" cy="12" r="5.5" fill="#9EA5F9"/>
        <rect x="6" y="14" width="20" height="20" rx="4" fill="#4B53BC" stroke="#C7D2FE" stroke-width="0.8"/>
        <path d="M11.5 19.5H20.5M16 19.5V29.5" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'DSLR Camera',
      sub: 'PDD Photography',
      glow: 'rgba(96, 165, 250, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="5" y="13" width="38" height="26" rx="6" fill="#1E293B" stroke="#60A5FA" stroke-width="2"/>
        <path d="M16 13L19 8H29L32 13H16Z" fill="#3B82F6"/>
        <circle cx="24" cy="26" r="8.5" fill="#0F172A" stroke="#38BDF8" stroke-width="2.4"/>
        <circle cx="24" cy="26" r="4" fill="#60A5FA"/>
        <circle cx="36.5" cy="19" r="2" fill="#F43F5E"/>
      </svg>`
    },
    {
      name: 'Audio & Dubbing',
      sub: 'Voice Sync Edit',
      glow: 'rgba(168, 85, 247, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="18" y="7" width="12" height="20" rx="6" fill="#A855F7"/>
        <path d="M12 23C12 29.6 17.4 35 24 35C30.6 35 36 29.6 36 23" stroke="#C084FC" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M24 35V41M17 41H31" stroke="#E9D5FF" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M7 21V27M41 21V27" stroke="#38BDF8" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Screen Operator',
      sub: 'Live Projection',
      glow: 'rgba(245, 158, 11, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="6" y="9" width="36" height="23" rx="4" fill="#0F172A" stroke="#FBBF24" stroke-width="2.2"/>
        <polygon points="21,16 30,20.5 21,25" fill="#F59E0B"/>
        <path d="M16 39L24 32L32 39M24 32V41" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
    },
    {
      name: 'Public Relations',
      sub: 'Media & Sponsor',
      glow: 'rgba(244, 63, 94, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <path d="M10 20H16L33 11V35L16 26H10C8.3 26 7 24.7 7 23C7 21.3 8.3 20 10 20Z" fill="#F43F5E"/>
        <path d="M14 26L17 37H21.5L19 26" fill="#FB7185"/>
        <path d="M37 17C39.5 19.5 39.5 26.5 37 29" stroke="#FDA4AF" stroke-width="2.6" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Diplomacy',
      sub: 'Cross-Cultural',
      glow: 'rgba(16, 185, 129, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="16" stroke="#34D399" stroke-width="2.4" fill="rgba(16,185,129,0.12)"/>
        <ellipse cx="24" cy="24" rx="7.5" ry="16" stroke="#6EE7B7" stroke-width="2"/>
        <path d="M8.5 24H39.5M11 17H37M11 31H37" stroke="#6EE7B7" stroke-width="1.8"/>
      </svg>`
    },
    {
      name: 'Liaison Officer',
      sub: 'Usher & Guest LO',
      glow: 'rgba(59, 130, 246, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <path d="M11 25V22C11 14.8 16.8 9 24 9C31.2 9 37 14.8 37 22V25" stroke="#60A5FA" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="8" y="23" width="6" height="10" rx="3" fill="#3B82F6"/>
        <rect x="34" y="23" width="6" height="10" rx="3" fill="#3B82F6"/>
        <path d="M37 32C37 36 33 38 26 38H22" stroke="#93C5FD" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="22" cy="38" r="2.5" fill="#60A5FA"/>
      </svg>`
    },
    {
      name: 'Event Ops',
      sub: 'Stage & Rundown',
      glow: 'rgba(251, 191, 36, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="8" y="11" width="32" height="29" rx="5" fill="rgba(251,191,36,0.14)" stroke="#FBBF24" stroke-width="2.2"/>
        <path d="M16 7V14M32 7V14M8 19H40" stroke="#FDE68A" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="24,23 26.2,27.5 31,28.2 27.5,31.6 28.3,36.4 24,34.1 19.7,36.4 20.5,31.6 17,28.2 21.8,27.5" fill="#FBBF24"/>
      </svg>`
    },
    {
      name: 'Video Marketing',
      sub: 'Brand & Promo',
      glow: 'rgba(236, 72, 153, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="7" y="14" width="34" height="25" rx="4" fill="#831843" stroke="#F472B6" stroke-width="2"/>
        <path d="M7 21H41M15 14L19 21M27 14L31 21" stroke="#FBCFE8" stroke-width="2"/>
        <polygon points="21,25 30,30 21,35" fill="#F472B6"/>
      </svg>`
    },
    {
      name: 'Logistics & Inv',
      sub: 'Equipment Lead',
      glow: 'rgba(249, 115, 22, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <path d="M24 7L40 15.5V32.5L24 41L8 32.5V15.5L24 7Z" fill="rgba(249,115,22,0.18)" stroke="#FB923C" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M8 15.5L24 24L40 15.5M24 24V41M16 11.2L32 19.8" stroke="#FDBA74" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'First Aid (P3K)',
      sub: 'Safety Readiness',
      glow: 'rgba(239, 68, 68, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <path d="M24 6L39 12V23C39 32.5 32.6 39.5 24 42C15.4 39.5 9 32.5 9 23V12L24 6Z" fill="rgba(239,68,68,0.18)" stroke="#EF4444" stroke-width="2.3"/>
        <path d="M24 17V31M17 24H31" stroke="#FCA5A5" stroke-width="3.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      name: 'Bilingual Comm',
      sub: 'ID & English',
      glow: 'rgba(56, 189, 248, 0.55)',
      svg: `<svg viewBox="0 0 48 48" fill="none">
        <rect x="6" y="9" width="22" height="17" rx="4" fill="#2563EB"/>
        <rect x="20" y="21" width="22" height="17" rx="4" fill="#0EA5E9" stroke="#0B1326" stroke-width="1.5"/>
        <text x="17" y="20.5" fill="#ffffff" font-size="8.5" font-weight="800" font-family="sans-serif" text-anchor="middle">ID</text>
        <text x="31" y="32.5" fill="#ffffff" font-size="8.5" font-weight="800" font-family="sans-serif" text-anchor="middle">EN</text>
      </svg>`
    }
  ];

  // Render Projects
  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    projectsGrid.innerHTML = PROJECTS.map(
      (p) => {
        const coverStyle = p.cover ? `style="background-image:url('${p.cover}');"` : '';
        const photoClass = p.cover ? ' has-photo' : '';
        return `
      <article class="glass-card project-card">
        <div>
          <div class="project-thumb ${p.theme}${photoClass}" ${coverStyle}>
            <span class="thumb-badge">${p.badge}</span>
            <div>
              <div class="thumb-graphic-title">${p.thumbTitle}</div>
              <div class="thumb-graphic-sub">${p.thumbSub}</div>
            </div>
          </div>
          <div class="project-body" style="margin-top:0.95rem;">
            <h3>${p.title}</h3>
            <p>${p.shortDesc}</p>
          </div>
        </div>
        <div class="project-footer">
          <button type="button" class="btn btn-dark btn-sm" data-open-project="${p.slug}">
            <span>${p.video ? '▶ Watch & Details' : 'Details →'}</span>
          </button>
          ${
            p.pdf
              ? `<a href="${p.pdf}" target="_blank" rel="noopener" class="btn btn-blue btn-sm">PDF &nearr;</a>`
              : ''
          }
        </div>
      </article>
    `;
      }
    ).join('');
  }

  // Render Activities
  const activitiesGrid = document.getElementById('activitiesGrid');
  if (activitiesGrid) {
    activitiesGrid.innerHTML = ACTIVITIES.map(
      (a) => `
      <article class="glass-card act-card">
        <div class="act-top">
          <span class="act-tag">${a.tag}</span>
          <span class="act-date">${a.date}</span>
        </div>
        <h4>${a.title}</h4>
        <div class="act-role">${a.role}</div>
        <ul>${a.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>
      </article>
    `
    ).join('');
  }

  // Render Achievements
  const achievementsGrid = document.getElementById('achievementsGrid');
  if (achievementsGrid) {
    achievementsGrid.innerHTML = ACHIEVEMENTS.map(
      (ac) => `
      <article class="glass-card project-card">
        <div>
          <div class="project-thumb theme-policy" style="height:135px;">
            <span class="thumb-badge">${ac.badge}</span>
            <div class="thumb-graphic-title" style="font-size:1.02rem;">${ac.sub}</div>
          </div>
          <div class="project-body" style="margin-top:0.95rem;">
            <h3>${ac.title}</h3>
            <p>${ac.desc}</p>
          </div>
        </div>
      </article>
    `
    ).join('');
  }

  // Render Stack with Full-Color Brand & Tool Logos
  const stackGrid = document.getElementById('stackGrid');
  if (stackGrid) {
    stackGrid.innerHTML = STACK_ITEMS.map(
      (s) => `
      <div class="glass-card stack-tile" style="--tile-glow:${s.glow};">
        <div class="stack-icon">${s.svg}</div>
        <div class="stack-name">${s.name}</div>
        <div class="stack-sub">${s.sub}</div>
      </div>
    `
    ).join('');
  }

  // Optional Double-Click Custom Logo Override (Persisted in IndexedDB)
  const customLogoInput = document.getElementById('customLogoInput');
  let activeLogoSlot = null;

  (async () => {
    const slots = document.querySelectorAll('img[data-logo-slot]');
    for (const imgEl of slots) {
      const slot = imgEl.dataset.logoSlot;
      try {
        const saved = await dbGet('kv', `logo_${slot}`);
        if (saved) imgEl.src = saved;
      } catch {}
    }
  })();

  document.addEventListener('dblclick', (e) => {
    const badge = e.target.closest('.inst-badge, .stack-icon');
    if (!badge || !customLogoInput) return;
    const slotImg = badge.querySelector('img[data-logo-slot]');
    if (!slotImg) return;
    activeLogoSlot = slotImg.dataset.logoSlot;
    customLogoInput.click();
  });

  customLogoInput?.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file || !activeLogoSlot) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result;
      document.querySelectorAll(`img[data-logo-slot="${activeLogoSlot}"]`).forEach((el) => {
        el.src = dataUrl;
      });
      try {
        await dbSet('kv', `logo_${activeLogoSlot}`, dataUrl);
      } catch {}
      showToast(`Logo ${activeLogoSlot.toUpperCase()} berhasil diperbarui!`);
    };
    reader.readAsDataURL(file);
    customLogoInput.value = '';
  });

  // --------------------------------------------------------------------------
  // 8. Project Detail Sub-View Overlay (Matches /project/<name> in Video)
  // --------------------------------------------------------------------------
  const detailOverlay = document.getElementById('projectDetailOverlay');
  const detailContent = document.getElementById('projectDetailContent');

  function openProjectDetail(slug) {
    const p = PROJECTS.find((item) => item.slug === slug);
    if (!p || !detailOverlay || !detailContent) return;

    detailContent.innerHTML = `
      <div class="detail-breadcrumb">
        <button type="button" class="btn btn-dark btn-sm" id="closeDetailBtn">&larr; Back</button>
        <span class="detail-crumb-trail">Projects &gt; <strong>${p.title}</strong></span>
      </div>

      <div class="detail-grid">
        <div>
          <h2 class="detail-title" id="detailTitle">${p.title}</h2>
          <div class="detail-role">${p.role}</div>
          <p class="detail-desc">${p.fullDesc}</p>
          <ul class="detail-list">
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>

          <div class="detail-tech-label">&lt;/&gt; Skills &amp; Instruments Used</div>
          <div class="detail-pills">
            ${p.tech.map((t) => `<span class="detail-pill">${t}</span>`).join('')}
          </div>

          <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
            ${
              p.pdf
                ? `<a href="${p.pdf}" target="_blank" rel="noopener" class="btn btn-blue">Buka Dokumen Lengkap (PDF) &nearr;</a>`
                : ''
            }
            <a href="#contact" class="btn btn-dark" id="detailContactBtn">Diskusikan Projek Ini</a>
          </div>
        </div>

        <div class="detail-preview-card">
          ${
            p.video
              ? `<div style="border-radius:12px; overflow:hidden; border:1px solid var(--border-subtle); margin-bottom:1rem; background:#020617;">
                   <video controls autoplay preload="metadata" poster="${p.cover || ''}" src="${p.video}" style="width:100%; max-height:340px; display:block;"></video>
                 </div>`
              : `<div class="project-thumb ${p.theme}${p.cover ? ' has-photo' : ''}" style="height:260px; margin-bottom:1.1rem; ${p.cover ? `background-image:url('${p.cover}');` : ''}">
                   <span class="thumb-badge">${p.badge}</span>
                   <div>
                     <div class="thumb-graphic-title" style="font-size:1.55rem;">${p.thumbTitle}</div>
                     <div class="thumb-graphic-sub">${p.thumbSub}</div>
                   </div>
                 </div>`
          }
          <p style="margin:0; font-size:0.84rem; color:var(--text-muted);">
            Karya &amp; dokumentasi terverifikasi <strong>Rangga Priyadinata</strong> — Ilmu Hubungan Internasional, UPN “Veteran” Yogyakarta.
          </p>
        </div>
      </div>
    `;

    detailOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    document.getElementById('closeDetailBtn').addEventListener('click', closeProjectDetail);
    const dContact = document.getElementById('detailContactBtn');
    if (dContact) dContact.addEventListener('click', closeProjectDetail);
  }

  function closeProjectDetail() {
    if (!detailOverlay) return;
    detailOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-project]');
    if (btn) openProjectDetail(btn.dataset.openProject);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectDetail();
      document.getElementById('pddUploadModal')?.classList.remove('open');
      document.getElementById('lightboxModal')?.classList.remove('open');
    }
  });

  // --------------------------------------------------------------------------
  // 9. PDD / Photo Documentation Gallery (12 Curated JAFF 21 Photos + Uploads)
  // --------------------------------------------------------------------------
  const pddGrid = document.getElementById('pddGalleryGrid');
  let currentPddCat = 'all';

  const CURATED_JAFF_PHOTOS = [
    {
      id: 'act-01',
      cat: 'stage',
      catLabel: 'Fasilitator · ISAFIS',
      title: 'Fasilitator Workshop Gamelan — Swaramandala × ISAFIS',
      desc: 'Mendampingi langsung peserta internasional mempraktikkan instrumen gamelan di Laboratorium Antar Budaya UPNVY.',
      src: 'assets/pdd/act-isafis-fasilitator.jpg',
      isStatic: true
    },
    {
      id: 'act-02',
      cat: 'stage',
      catLabel: 'Diplomasi Budaya · ISAFIS',
      title: 'Delegasi Internasional di Laboratorium Antar Budaya UPNVY',
      desc: 'Foto bersama peserta mancanegara (Eropa & Asia Timur) pada program pertukaran budaya Gamelan Swaramandala × ISAFIS.',
      src: 'assets/pdd/act-isafis-group.jpg',
      isStatic: true
    },
    {
      id: 'act-03',
      cat: 'stage',
      catLabel: 'UniSZA Malaysia · Sekretaris',
      title: 'Kolaborasi & Kunjungan Akademik Delegasi UniSZA Malaysia',
      desc: 'Rangkaian kegiatan bersama delegasi Universiti Sultan Zainal Abidin (UniSZA), Malaysia di UPN “Veteran” Yogyakarta.',
      src: 'assets/pdd/act-unisza-1.jpg',
      isStatic: true
    },
    {
      id: 'act-04',
      cat: 'stage',
      catLabel: 'Pra-Wisuda · Pengiring',
      title: 'Ansambel Pengiring (Talent) Pra-Wisuda UPN “Veteran” Yogyakarta',
      desc: 'Penampilan tim karawitan pada prosesi seremonial Pra-Wisuda UPNVY (28 November 2026).',
      src: 'assets/pdd/act-prawisuda.jpg',
      isStatic: true
    },
    {
      id: 'act-05',
      cat: 'stage',
      catLabel: 'Dies Natalis · Talent',
      title: 'Penampilan Panggung Dies Natalis UPN “Veteran” Yogyakarta',
      desc: 'Tampil langsung sebagai talent karawitan dalam perayaan Dies Natalis universitas.',
      src: 'assets/pdd/act-diesnatalis-stage.jpg',
      isStatic: true
    },
    {
      id: 'act-06',
      cat: 'stage',
      catLabel: 'Acara Puncak · ISAFIS',
      title: 'Pementasan Seni Budaya — Malam Puncak Swaramandala × ISAFIS',
      desc: 'Sajian vokal dan karawitan Indonesia bagi tamu delegasi internasional pada acara puncak.',
      src: 'assets/pdd/act-isafis-talent.jpg',
      isStatic: true
    },
    {
      id: 'act-07',
      cat: 'stage',
      catLabel: 'Cultural Liaison · ISAFIS',
      title: 'Sesi Dialog & Pendampingan Lintas Budaya Bersama Delegasi',
      desc: 'Komunikasi interaktif dan penjelasan materi budaya bersama peserta internasional.',
      src: 'assets/pdd/act-isafis-liaison.jpg',
      isStatic: true
    },
    {
      id: 'act-08',
      cat: 'stage',
      catLabel: 'Public Relations · Project Aksi',
      title: 'Tim Panitia Project Aksi — Kegiatan Sosial Panti Asuhan',
      desc: 'Kebersamaan tim lintas divisi dan Public Relations pada pelaksanaan kegiatan sosial Project Aksi.',
      src: 'assets/pdd/act-aksi.jpg',
      isStatic: true
    },
    {
      id: 'act-09',
      cat: 'stage',
      catLabel: 'Backstage · Talent Kampus',
      title: 'Persiapan Tim Talent Karawitan Sebelum Pementasan',
      desc: 'Koordinasi akhir dan kesiapan busana adat sebelum tampil pada agenda seremonial kampus.',
      src: 'assets/pdd/act-diesnatalis-team.jpg',
      isStatic: true
    },
    {
      id: 'jaff-01',
      cat: 'event',
      catLabel: 'Main Stage · JAFF 21',
      title: 'Panggung Utama JAFF 21 “INFLUX” & Antusiasme Penonton',
      desc: 'Dokumentasi kemeriahan panggung utama 21st Jogja-NETPAC Asian Film Festival bersama pengunjung.',
      src: 'assets/pdd/pdd-01.jpg',
      isStatic: true
    },
    {
      id: 'jaff-02',
      cat: 'candid',
      catLabel: 'Human Interest · Exhibition',
      title: 'Ekspresi Anak di Ruang Instalasi Terumbu Karang JAFF Kids',
      desc: 'Potret candid low-light melalui kaca instalasi seni rajut laut pada program JAFF Kids.',
      src: 'assets/pdd/pdd-02.jpg',
      isStatic: true
    },
    {
      id: 'jaff-03',
      cat: 'workshop',
      catLabel: 'Workshop & Animasi Materi',
      title: 'Workshop Dubbing: “Membawa Karakter Hidup dengan Suaramu!”',
      desc: 'Sesi lokakarya dubbing di mana saya merancang animasi slide pemateri sekaligus bertugas sebagai Operator.',
      src: 'assets/pdd/pdd-03.jpg',
      isStatic: true
    },
    {
      id: 'jaff-04',
      cat: 'event',
      catLabel: 'Main Stage · Host',
      title: 'Interaksi Pemandu Acara di Panggung Utama INFLUX',
      desc: 'Dokumentasi PDD panggung utama dengan latar visual LED tematik JAFF 21.',
      src: 'assets/pdd/pdd-04.jpg',
      isStatic: true
    },
    {
      id: 'jaff-05',
      cat: 'talkshow',
      catLabel: 'Talkshow & Sineas',
      title: 'Sesi Diskusi Panelis — 21st Jogja-NETPAC Asian Film Festival',
      desc: 'Komposisi wide-shot jajaran pembicara pada sesi bincang sinema JAFF 21 (28 Nov – 5 Des 2026).',
      src: 'assets/pdd/pdd-05.jpg',
      isStatic: true
    },
    {
      id: 'jaff-06',
      cat: 'candid',
      catLabel: 'Exhibition · JAFF Kids',
      title: 'Keluarga & Anak Menjelajahi Instalasi Seni JAFF Kids',
      desc: 'Dokumentasi interaksi hangat pengunjung keluarga di ruang pameran visual festival.',
      src: 'assets/pdd/pdd-06.jpg',
      isStatic: true
    },
    {
      id: 'jaff-07',
      cat: 'workshop',
      catLabel: 'Workshop Dubbing',
      title: 'Demonstrasi Vokal Karakter oleh Pemateri Workshop',
      desc: 'Momen ekspresif pemateri saat membimbing peserta anak sebelum penyuntingan video dubbing.',
      src: 'assets/pdd/pdd-07.jpg',
      isStatic: true
    },
    {
      id: 'jaff-08',
      cat: 'event',
      catLabel: 'Stage Moment',
      title: 'Sapaan Pembicara di Panggung Terbuka JAFF 21',
      desc: 'Tangkap momen ekspresi narasumber di panggung terbuka dengan pencahayaan sore.',
      src: 'assets/pdd/pdd-08.jpg',
      isStatic: true
    },
    {
      id: 'jaff-09',
      cat: 'talkshow',
      catLabel: 'Q&A Forum',
      title: 'Forum Tanya Jawab Interaktif Bersama Empat Narasumber',
      desc: 'Dokumentasi suasana diskusi publik dan berbagi perspektif industri kreatif film Asia.',
      src: 'assets/pdd/pdd-09.jpg',
      isStatic: true
    },
    {
      id: 'jaff-10',
      cat: 'candid',
      catLabel: 'Human Interest',
      title: 'Rasa Ingin Tahu Audiens Cilik pada Detail Instalasi',
      desc: 'Pengambilan sudut dekat yang menonjolkan fokus dan antusiasme penonton anak-anak.',
      src: 'assets/pdd/pdd-10.jpg',
      isStatic: true
    },
    {
      id: 'jaff-11',
      cat: 'talkshow',
      catLabel: 'Framing · Talkshow',
      title: 'Over-the-Shoulder Framing — Pemaparan Narasumber',
      desc: 'Teknik framing siluet audiens di latar depan untuk memberi kedalaman ruang diskusi.',
      src: 'assets/pdd/pdd-11.jpg',
      isStatic: true
    },
    {
      id: 'jaff-12',
      cat: 'talkshow',
      catLabel: 'Panel Dialogue',
      title: 'Dialog Penutup Sesi Bincang Komunitas & Sineas',
      desc: 'Dokumentasi PDD rangkaian diskusi panelis pada perhelatan JAFF 21 Yogyakarta.',
      src: 'assets/pdd/pdd-12.jpg',
      isStatic: true
    }
  ];

  async function renderPddGallery() {
    if (!pddGrid) return;
    let uploaded = [];
    try {
      uploaded = await dbGetAll('pdd');
      uploaded.sort((a, b) => b.createdAt - a.createdAt);
    } catch {}

    const sourceList = [...uploaded, ...CURATED_JAFF_PHOTOS];
    const filtered = sourceList.filter((item) => currentPddCat === 'all' || item.cat === currentPddCat);

    pddGrid.innerHTML = filtered
      .map((item) => `
          <article class="glass-card pdd-card">
            <div class="pdd-img-wrap" data-lightbox-src="${item.src}" data-lightbox-cap="${item.title}">
              <span class="pdd-cat-badge">${item.catLabel || item.cat}</span>
              <img src="${item.src}" alt="${item.title}" />
              ${
                !item.isStatic
                  ? `<button type="button" class="pdd-delete-btn" data-del-pdd="${item.id}" title="Hapus foto">&times;</button>`
                  : ''
              }
            </div>
            <div class="pdd-caption-box">
              <h4>${item.title}</h4>
              <p>${item.desc || 'Dokumentasi PDD · Rangga Priyadinata'}</p>
            </div>
          </article>
        `)
      .join('');
  }

  renderPddGallery();

  // PDD Filter Chips
  document.querySelectorAll('.pdd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      currentPddCat = chip.dataset.pddCat;
      document.querySelectorAll('.pdd-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderPddGallery();
    });
  });

  // PDD Upload Modal & Lightbox
  const pddModal = document.getElementById('pddUploadModal');
  const pddForm = document.getElementById('pddUploadForm');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  document.getElementById('openPddModalBtn')?.addEventListener('click', () => pddModal?.classList.add('open'));
  document.getElementById('closePddModalBtn')?.addEventListener('click', () => pddModal?.classList.remove('open'));
  document.getElementById('cancelPddModalBtn')?.addEventListener('click', () => pddModal?.classList.remove('open'));

  pddGrid?.addEventListener('click', async (e) => {
    const delBtn = e.target.closest('[data-del-pdd]');
    if (delBtn) {
      e.stopPropagation();
      await dbDelete('pdd', delBtn.dataset.delPdd);
      renderPddGallery();
      showToast('Foto dihapus dari galeri.');
      return;
    }

    if (e.target.closest('[data-trigger-pdd-upload]')) {
      pddModal?.classList.add('open');
      return;
    }

    const lb = e.target.closest('[data-lightbox-src]');
    if (lb && lightboxModal && lightboxImg) {
      lightboxImg.src = lb.dataset.lightboxSrc;
      if (lightboxCaption) lightboxCaption.textContent = lb.dataset.lightboxCap || '';
      lightboxModal.classList.add('open');
    }
  });

  document.getElementById('closeLightboxBtn')?.addEventListener('click', () => lightboxModal?.classList.remove('open'));
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('open');
  });

  pddForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const files = Array.from(document.getElementById('pddPhotoFiles').files || []);
    const baseTitle = document.getElementById('pddTitleInput').value.trim();
    const cat = document.getElementById('pddCatSelect').value;
    const catMap = {
      event: 'Event & Festival',
      stage: 'Panggung & Budaya',
      candid: 'Human Interest / LO',
      design: 'Publikasi & Desain'
    };
    const desc = document.getElementById('pddDescInput').value.trim() || 'Dokumentasi Visual / PDD';

    for (let i = 0; i < files.length; i++) {
      const dataUrl = await new Promise((res) => {
        const r = new FileReader();
        r.onload = () => res(r.result);
        r.readAsDataURL(files[i]);
      });
      await dbSet('pdd', null, {
        id: `pdd-${Date.now()}-${i}`,
        title: files.length > 1 ? `${baseTitle} (${i + 1})` : baseTitle,
        cat,
        catLabel: catMap[cat],
        desc,
        src: dataUrl,
        createdAt: Date.now() + i
      });
    }

    pddForm.reset();
    pddModal?.classList.remove('open');
    renderPddGallery();
    showToast(`${files.length} foto karya PDD berhasil ditambahkan!`);
  });

  // --------------------------------------------------------------------------
  // 10. Portfolio Tab Switching & Quick Jump to PDD
  // --------------------------------------------------------------------------
  function activatePortfolioTab(tabName) {
    document.querySelectorAll('.port-tab-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tabName);
    });
    document.querySelectorAll('.port-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${tabName}`);
    });
  }

  document.querySelectorAll('.port-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => activatePortfolioTab(btn.dataset.tab));
  });

  document.getElementById('jumpPddBtn')?.addEventListener('click', () => {
    activatePortfolioTab('pdd');
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  });

  if (window.location.hash === '#pdd') {
    activatePortfolioTab('pdd');
    setTimeout(() => document.getElementById('portfolio')?.scrollIntoView(), 100);
  } else if (window.location.hash === '#stack') {
    activatePortfolioTab('stack');
    setTimeout(() => document.getElementById('portfolio')?.scrollIntoView(), 100);
  }

  // --------------------------------------------------------------------------
  // 11. Contact Form & Live Visitor Comments Widget
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const msg = document.getElementById('senderMsg').value.trim();
    const subject = encodeURIComponent(`Pesan Portofolio Web dari ${name}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\nPesan:\n${msg}`);
    window.location.href = `mailto:Ranggapriyadinata.rp@gmail.com?subject=${subject}&body=${body}`;
    showToast('Membuka aplikasi email untuk mengirim pesan...');
    contactForm.reset();
  });

  const COMMENTS_KEY = 'rangga_portfolio_comments_v1';
  const defaultComments = [
    {
      name: 'Rangga Priyadinata',
      text: 'Halo! Selamat datang di website portofolio saya 👋 Silakan jelajahi projek, kegiatan, dan galeri PDD.',
      time: 'Pinned',
      avatar: ''
    }
  ];

  let pendingCommentAvatar = '';
  const commentAvatarInput = document.getElementById('commentAvatarInput');
  const commentAvatarBtn = document.getElementById('commentAvatarBtn');
  const commentAvatarLabel = document.getElementById('commentAvatarLabel');

  commentAvatarBtn?.addEventListener('click', () => commentAvatarInput?.click());
  commentAvatarInput?.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (f.size > 5 * 1024 * 1024) {
      showToast('Ukuran foto melebihi 5 MB.');
      return;
    }
    const r = new FileReader();
    r.onload = () => {
      pendingCommentAvatar = r.result;
      if (commentAvatarLabel) commentAvatarLabel.textContent = f.name;
    };
    r.readAsDataURL(f);
  });

  function loadComments() {
    try {
      const raw = localStorage.getItem(COMMENTS_KEY);
      return raw ? JSON.parse(raw) : defaultComments;
    } catch {
      return defaultComments;
    }
  }

  function renderComments() {
    const list = loadComments();
    const countEl = document.getElementById('commentCount');
    const wrap = document.getElementById('commentsList');
    if (countEl) countEl.textContent = String(list.length);
    if (!wrap) return;

    wrap.innerHTML = list
      .map((c) => {
        const initials = (c.name || 'U')
          .split(' ')
          .map((w) => w[0])
          .join('')
          .slice(0, 2)
          .toUpperCase();
        const avatarInner = c.avatar ? `<img src="${c.avatar}" alt="${c.name}" />` : initials;
        return `
          <div class="comment-item">
            <div class="comment-avatar">${avatarInner}</div>
            <div>
              <div class="comment-meta">
                <strong>${c.name.replace(/</g, '&lt;')}</strong>
                <span>${c.time}</span>
              </div>
              <p class="comment-text">${c.text.replace(/</g, '&lt;')}</p>
            </div>
          </div>
        `;
      })
      .join('');
  }

  document.getElementById('commentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('commentName').value.trim();
    const text = document.getElementById('commentText').value.trim();
    if (!name || !text) return;
    const list = loadComments();
    list.unshift({
      name,
      text,
      time: 'Baru saja',
      avatar: pendingCommentAvatar
    });
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(list.slice(0, 25)));
    } catch {}
    pendingCommentAvatar = '';
    if (commentAvatarLabel) commentAvatarLabel.textContent = 'Pilih Foto Profil';
    e.target.reset();
    renderComments();
    showToast('Komentar berhasil dikirim!');
  });

  renderComments();

  // --------------------------------------------------------------------------
  // 12. Ambient Cosmic Web-Audio Pad Toggle & Scroll Spy
  // --------------------------------------------------------------------------
  let audioCtx = null;
  let masterGain = null;
  let isPlaying = false;
  const audioBtn = document.getElementById('audioToggleBtn');
  const iconOff = document.getElementById('audioIconOff');
  const iconOn = document.getElementById('audioIconOn');

  audioBtn?.addEventListener('click', () => {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.0001;
      masterGain.connect(audioCtx.destination);

      // Warm cosmic chord (Dmaj9 pad)
      [146.83, 220.0, 277.18, 329.63].forEach((freq) => {
        const osc = audioCtx.createOscillator();
        const filter = audioCtx.createBiquadFilter();
        osc.type = 'sine';
        osc.frequency.value = freq;
        filter.type = 'lowpass';
        filter.frequency.value = 620;
        osc.connect(filter);
        filter.connect(masterGain);
        osc.start();
      });
    }

    if (audioCtx.state === 'suspended') audioCtx.resume();
    isPlaying = !isPlaying;
    masterGain.gain.setTargetAtTime(isPlaying ? 0.035 : 0.0001, audioCtx.currentTime, 0.4);
    audioBtn.classList.toggle('playing', isPlaying);
    if (iconOff) iconOff.style.display = isPlaying ? 'none' : 'block';
    if (iconOn) iconOn.style.display = isPlaying ? 'block' : 'none';
    showToast(isPlaying ? 'Ambient cosmic audio: ON' : 'Ambient cosmic audio: OFF');
  });

  // Scroll Spy for Top Pill Nav
  const secs = ['home', 'about', 'portfolio', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
  const navLinks = document.querySelectorAll('.pill-nav a[data-nav]');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === en.target.id));
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );
    secs.forEach((s) => obs.observe(s));
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // --------------------------------------------------------------------------
  // 13. Reactive Luminous Engine (Cursor Spotlight, Proximity Glow & 3D Tilt)
  // --------------------------------------------------------------------------
  const cursorSpotlight = document.getElementById('cursorSpotlight');
  const aboutPortraitFrame = document.querySelector('.about-portrait-frame');

  function attachLiquidMetalRims() {
    document.querySelectorAll('.metric-card, .project-card').forEach((card) => {
      if (!card.querySelector('.liquid-metal-rim')) {
        const rim = document.createElement('span');
        rim.className = 'liquid-metal-rim';
        rim.setAttribute('aria-hidden', 'true');
        card.appendChild(rim);
      }
    });
  }

  attachLiquidMetalRims();

  let glowRafPending = false;
  let lastClientX = window.innerWidth * 0.5;
  let lastClientY = window.innerHeight * 0.35;
  let activeTiltCard = null;

  function updateReactiveGlow() {
    glowRafPending = false;
    const cx = lastClientX;
    const cy = lastClientY;

    if (cursorSpotlight) {
      cursorSpotlight.style.setProperty('--cursor-x', `${cx.toFixed(1)}px`);
      cursorSpotlight.style.setProperty('--cursor-y', `${cy.toFixed(1)}px`);
    }

    if (aboutPortraitFrame) {
      const pr = aboutPortraitFrame.getBoundingClientRect();
      if (pr.bottom > -80 && pr.top < window.innerHeight + 80) {
        const px = cx - pr.left;
        const py = cy - pr.top;
        const inside = px >= -40 && px <= pr.width + 40 && py >= -40 && py <= pr.height + 40;
        if (inside) {
          aboutPortraitFrame.style.setProperty('--mx', `${px.toFixed(1)}px`);
          aboutPortraitFrame.style.setProperty('--my', `${py.toFixed(1)}px`);
          aboutPortraitFrame.style.setProperty('--inner-alpha', '0.88');
        } else {
          aboutPortraitFrame.style.setProperty('--inner-alpha', '0.35');
        }
      }
    }

    const cards = document.querySelectorAll('.glass-card');
    const PROXIMITY = 195;

    for (const card of cards) {
      if (card.offsetParent === null) continue;
      const rect = card.getBoundingClientRect();
      if (rect.bottom < -PROXIMITY || rect.top > window.innerHeight + PROXIMITY) continue;

      const mx = cx - rect.left;
      const my = cy - rect.top;

      // Distance from cursor to card's bounding box (0 when inside)
      const dx = Math.max(rect.left - cx, 0, cx - rect.right);
      const dy = Math.max(rect.top - cy, 0, cy - rect.bottom);
      const dist = Math.hypot(dx, dy);

      const isStack = card.classList.contains('stack-tile');

      if (dist < PROXIMITY) {
        const prox = 1 - dist / PROXIMITY;
        const edgeAlpha = dist === 0 ? 1 : Math.min(0.92, prox * prox * 1.15);
        const innerAlpha = dist === 0 ? 1 : prox * 0.42;

        card.style.setProperty('--mx', `${mx.toFixed(1)}px`);
        card.style.setProperty('--my', `${my.toFixed(1)}px`);
        card.style.setProperty('--edge-alpha', edgeAlpha.toFixed(3));
        card.style.setProperty('--inner-alpha', innerAlpha.toFixed(3));

        if (isStack) {
          const angle = (Math.atan2(my - rect.height * 0.5, mx - rect.width * 0.5) * 180) / Math.PI + 90;
          card.style.setProperty('--cursor-angle', `${angle.toFixed(1)}deg`);
        }
      } else {
        card.style.setProperty('--edge-alpha', isStack ? '0.22' : '0');
        card.style.setProperty('--inner-alpha', '0');
      }
    }
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      lastClientX = e.clientX;
      lastClientY = e.clientY;
      if (!glowRafPending) {
        glowRafPending = true;
        requestAnimationFrame(updateReactiveGlow);
      }

      const tiltTarget = e.target.closest?.('.project-card, .metric-card');
      if (activeTiltCard && activeTiltCard !== tiltTarget) {
        activeTiltCard.classList.remove('is-tilting');
        activeTiltCard.style.transform = '';
        activeTiltCard = null;
      }

      if (tiltTarget) {
        activeTiltCard = tiltTarget;
        const r = tiltTarget.getBoundingClientRect();
        const nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
        const ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
        const rx = (-ny * 7.5).toFixed(2);
        const ry = (nx * 7.5).toFixed(2);
        tiltTarget.classList.add('is-tilting');
        tiltTarget.style.transform = `translateY(-4px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      if (!glowRafPending) {
        glowRafPending = true;
        requestAnimationFrame(updateReactiveGlow);
      }
    },
    { passive: true }
  );

  requestAnimationFrame(updateReactiveGlow);
})();
