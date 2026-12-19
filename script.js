document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // PWA install platform tabs (iOS / Android)
  const tabButtons = document.querySelectorAll('.tab-btn[data-tab-target]');
  const tabPanels = document.querySelectorAll('.install-panel');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-tab-target');

      tabButtons.forEach((b) => {
        b.setAttribute('aria-selected', String(b === btn));
      });

      tabPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  // Accessible FAQ accordion
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      const icon = trigger.querySelector('.faq-plus');

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.hidden = expanded;
      if (icon) icon.textContent = expanded ? '+' : '−';
    });
  });

  // Interactive Example Map (Torino — illustrative data)
  const mapEl = document.getElementById('torino-map');
  if (mapEl && typeof window.L !== 'undefined') {
    const sampleZones = {
      san_salvario: {
        name: 'San Salvario',
        coords: [45.0560, 7.6833],
        radius: 360,
        color: '#e5a93c',
        status: 'Vivace',
        count: 42,
        desc: 'Cocktail bar e serate tra via Madama Cristina e Largo Saluzzo.',
        emojis: ['🍸', '🔥', '🎶', '✨']
      },
      vanchiglia: {
        name: 'Vanchiglia',
        coords: [45.0680, 7.6970],
        radius: 320,
        color: '#3cb371',
        status: 'Molto attiva',
        count: 29,
        desc: 'Piazze, birre e locali universitari intorno a Santa Giulia.',
        emojis: ['🍺', '🎸', '🥂', '😎']
      },
      centro: {
        name: 'Centro',
        coords: [45.0677, 7.6824],
        radius: 340,
        color: '#e63956',
        status: 'Piena',
        count: 35,
        desc: 'Aperitivi, serate e incontri tra Piazza Castello e via Po.',
        emojis: ['🔥', '🎉', '🍸', '🕺']
      },
      millefonti: {
        name: 'Millefonti',
        coords: [45.03752, 7.66924],
        radius: 260,
        color: '#64748b',
        status: 'Calma',
        count: 12,
        desc: 'Zona chill vicino alla metro La Spezia, ideale per un drink tranquillo.',
        emojis: ['🍷', '😌', '☕']
      }
    };

    const map = L.map(mapEl, {
      center: [45.057, 7.683],
      zoom: 13,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18
    }).addTo(map);

    const detailName = document.getElementById('map-detail-name');
    const detailStatus = document.getElementById('map-detail-status');
    const detailDesc = document.getElementById('map-detail-desc');
    const detailCount = document.getElementById('map-detail-count');
    const detailEmojis = document.getElementById('map-detail-emojis');
    const zoneButtons = document.querySelectorAll('.map-zone-btn[data-zone]');
    const zoneCircles = {};

    const selectZone = (zoneId, shouldPan = true) => {
      const z = sampleZones[zoneId];
      if (!z) return;

      if (detailName) detailName.textContent = z.name;
      if (detailStatus) detailStatus.textContent = z.status;
      if (detailDesc) detailDesc.textContent = z.desc;
      if (detailCount) detailCount.textContent = String(z.count);
      if (detailEmojis) detailEmojis.textContent = z.emojis.join(' ');

      zoneButtons.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-zone') === zoneId);
      });

      Object.entries(zoneCircles).forEach(([id, circle]) => {
        circle.setStyle({
          weight: id === zoneId ? 2.5 : 1.5,
          fillOpacity: id === zoneId ? 0.34 : 0.16
        });
      });

      if (shouldPan) {
        map.flyTo(z.coords, 14, { duration: 0.6 });
      }
    };

    const emojiOffsets = [
      [0.0014, -0.0016],
      [-0.0012, 0.0017],
      [0.0016, 0.0012],
      [-0.0015, -0.0011]
    ];

    Object.entries(sampleZones).forEach(([zoneId, z]) => {
      const circle = L.circle(z.coords, {
        radius: z.radius,
        color: z.color,
        weight: 1.5,
        fillColor: z.color,
        fillOpacity: 0.16
      }).addTo(map);

      circle.on('click', () => selectZone(zoneId));
      zoneCircles[zoneId] = circle;

      z.emojis.forEach((emoji, idx) => {
        const off = emojiOffsets[idx % emojiOffsets.length];
        const icon = L.divIcon({
          className: 'emoji-pin-wrap',
          html: `<div class="emoji-pin">${emoji}</div>`,
          iconSize: [28, 28],
          iconAnchor: [14, 14]
        });
        L.marker([z.coords[0] + off[0], z.coords[1] + off[1]], { icon })
          .addTo(map)
          .on('click', () => selectZone(zoneId));
      });
    });

    zoneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectZone(btn.getAttribute('data-zone'));
      });
    });

    selectZone('san_salvario', false);
  }
});
