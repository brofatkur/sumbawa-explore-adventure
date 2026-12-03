// Official WhatsApp number in international digits without '+'
const WA_NUMBER = '6285971670807';

const PACKAGES = [
  {
    id: 'half-day',
    name: 'Half-Day Whale Shark Experience',
    shortName: 'Half-Day Whale Shark',
    badge: 'Most Popular',
    duration: 'Half Day (04:00 – 10:00)',
    departure: 'Daily Departure',
    pickup: 'Labuan Jambu Village, Tarano',
    image: 'assets/img/pkg-halfday.webp',
    startPrice: 500,
    summary: 'Board a traditional local fishing boat at dawn from Labuan Jambu to Saleh Bay and snorkel alongside gentle whale sharks near the Bagang platforms.',
    tiers: { 1: 2500, 2: 1400, 3: 1000, 4: 800, 5: 700, 6: 600, 7: 550, 8: 500 },
    itinerary: [
      {
        day: '04:00 AM – Meeting Point (Labuan Jambu Village)',
        items: [
          'Meet our team at Labuan Jambu Village, Tarano, Sumbawa (recommended arriving the night before and staying at a local homestay).',
          '04:30 AM: Short guide briefing before boarding a traditional local fishing boat to Saleh Bay.'
        ]
      },
      {
        day: '06:00 AM – Whale Shark Search & Snorkeling',
        items: [
          'Arrive at the whale shark area in Saleh Bay and visit traditional fishing platforms (Bagang).',
          '06:30 AM: Snorkel with whale sharks in their natural habitat (sightings last approx. 1–2 hours).'
        ]
      },
      {
        day: '07:30 AM – Breakfast & Return',
        items: [
          'Enjoy fresh breakfast, seasonal fruits, coffee, and tea on board while relaxing.',
          '08:30 AM: Cruise back to Labuan Jambu Village (~09:30–10:00 AM arrival & tour ends).'
        ]
      }
    ]
  },
  {
    id: '2-days',
    name: 'Sumbawa 2-Day Exploration',
    shortName: 'Sumbawa 2-Day Tour',
    badge: 'Airport Pickup',
    duration: '2 Days 1 Night',
    departure: 'Daily Departure',
    pickup: 'Sumbawa Besar Airport',
    image: 'assets/img/pkg-2day.webp',
    startPrice: 1100,
    summary: 'Seamless 2-day getaway with Sumbawa Besar Airport pickup, hotel stay, and an early-morning whale shark snorkeling expedition in Saleh Bay.',
    tiers: { 1: 4300, 2: 2250, 3: 1750, 4: 1500, 5: 1450, 6: 1300, 7: 1200, 8: 1100 },
    itinerary: [
      {
        day: 'Day 1 – Arrival in Sumbawa',
        items: [
          'Airport pick-up at Sumbawa Besar Airport.',
          'Transfer to the hotel, check-in, and free time to relax before the early departure.'
        ]
      },
      {
        day: 'Day 2 – Whale Shark Experience, Saleh Bay & Departure',
        items: [
          'Early morning departure for a memorable whale shark snorkeling experience in Saleh Bay.',
          'Return to the hotel and check out.',
          'Transfer back to Sumbawa Besar Airport according to your departure flight.'
        ]
      }
    ]
  },
  {
    id: '3-days',
    name: 'Moyo Island & Whale Shark Journey',
    shortName: 'Moyo & Whale Shark 3D',
    badge: 'Island + Waterfall',
    duration: '3 Days 2 Nights',
    departure: 'Daily Departure',
    pickup: 'Sumbawa Besar Airport',
    image: 'assets/img/pkg-3day-moyo.webp',
    startPrice: 2850,
    summary: 'Combine crystal-clear snorkeling at Takat Sagele and Mata Jitu Waterfall on Moyo Island with an unforgettable morning whale shark swim in Saleh Bay.',
    tiers: { 1: 9700, 2: 4900, 3: 4250, 4: 3650, 5: 3500, 6: 3250, 7: 3100, 8: 2850 },
    itinerary: [
      {
        day: 'Day 1 – Sumbawa Besar Airport & Moyo Island (11:30 AM – 5:00 PM)',
        items: [
          'Pick-up at Sumbawa Besar Airport.',
          'Explore Moyo Island and visit the iconic Mata Jitu Waterfall.',
          'Enjoy snorkeling at Takat Sagele reef.',
          'Return and transfer to your accommodation.'
        ]
      },
      {
        day: 'Day 2 – Whale Shark Experience, Saleh Bay (2:00 AM – 12:00 PM)',
        items: [
          'Early morning pick-up from your accommodation.',
          'Snorkel and swim alongside whale sharks in Saleh Bay.',
          'Return to your accommodation for rest.'
        ]
      },
      {
        day: 'Day 3 – Departure (Sumbawa Besar Airport)',
        items: [
          'Breakfast and hotel check-out.',
          'Transfer to Sumbawa Besar Airport. End of the journey.'
        ]
      }
    ]
  },
  {
    id: '4-days',
    name: 'Explore Sumbawa – 4 Days',
    shortName: 'Explore Sumbawa 4D',
    badge: 'Complete Adventure',
    duration: '4 Days 3 Nights',
    departure: 'Daily Departure',
    pickup: 'Sumbawa Besar Airport',
    image: 'assets/img/pkg-4day-kenawa.webp',
    startPrice: 3250,
    summary: 'The ultimate Sumbawa expedition: Moyo Island & Takat Sagele, Saleh Bay whale sharks, and full-day Gili Balu island hopping (Belang, Paserang & Kenawa).',
    tiers: { 1: 12600, 2: 6700, 3: 5300, 4: 4450, 5: 4250, 6: 3850, 7: 3550, 8: 3250 },
    itinerary: [
      {
        day: 'Day 1 – Sumbawa Besar Airport & Moyo Island (11:30 AM – 5:00 PM)',
        items: [
          'Pick-up at Sumbawa Besar Airport.',
          'Explore Moyo Island and visit its lush waterfalls.',
          'Snorkel at Takat Sagele and transfer to accommodation.'
        ]
      },
      {
        day: 'Day 2 – Whale Shark Experience, Saleh Bay (2:00 AM – 12:00 PM)',
        items: [
          'Early morning pick-up from accommodation.',
          'Snorkel and swim with whale sharks in Saleh Bay.',
          'Return to accommodation.'
        ]
      },
      {
        day: 'Day 3 – Island Hopping Gili Balu (8:00 AM – 6:00 PM)',
        items: [
          'Explore Belang Island with a soft trekking experience.',
          'Discover underwater coral reefs at Paserang Island.',
          'Snorkel, hike, and relax at Kenawa Island before returning to accommodation.'
        ]
      },
      {
        day: 'Day 4 – Departure (Sumbawa Besar Airport)',
        items: [
          'Breakfast and check-out.',
          'Transfer to Sumbawa Besar Airport. End of the journey.'
        ]
      }
    ]
  }
];

const REVIEWS = [
  { name: 'James Anderson', country: 'United Kingdom', quote: 'An absolutely unforgettable experience! Swimming alongside whale sharks in Sumbawa was beyond anything I had ever imagined. The team was professional, friendly, and made us feel safe throughout the journey.' },
  { name: 'Sophie Williams', country: 'Australia', quote: 'One of the most magical moments of my life! The whale sharks were breathtaking, and the entire trip was perfectly organized. I would highly recommend SEA to anyone visiting Sumbawa.' },
  { name: 'Lucas Martin', country: 'France', quote: 'Sumbawa is truly a hidden paradise. SEA gave us the opportunity to discover incredible places and experience authentic local hospitality. I cannot wait to come back!' },
  { name: 'Oliver Schmidt', country: 'Germany', quote: 'Excellent service from beginning to end. Our guide was knowledgeable, attentive, and genuinely passionate about showing us the beauty of Sumbawa. Everything felt smooth and well organized.' },
  { name: 'Emily Tan', country: 'Singapore', quote: 'From the warm welcome to the amazing adventure, everything was wonderful. The team made sure every detail was taken care of. Definitely an experience worth traveling for!' },
  { name: 'Isabella de Vries', country: 'Netherlands', quote: 'If you are looking for something beyond ordinary tourism, SEA is the perfect choice. Beautiful destinations, great people, and unforgettable memories. Highly recommended!' },
  { name: 'Daniel Foster', country: 'USA', quote: 'A once-in-a-lifetime adventure. Truly exceptional!' },
  { name: 'Amelia Roberts', country: 'United Kingdom', quote: 'Beautiful moments, wonderful people, unforgettable Sumbawa.' },
  { name: 'Ethan Canada', country: 'Australia', quote: 'A fantastic journey! The whale shark encounter was breathtaking. Thank you, SEA, for an incredible experience!' },
  { name: 'Chloe Laurent', country: 'France', quote: 'Professional guides, flexible itinerary, and unforgettable memories. SEA made our Sumbawa trip truly special!' },
  { name: 'Mia Nakamura', country: 'Japan', quote: 'Amazing hospitality and a once-in-a-lifetime experience. Sumbawa is truly beautiful. I hope to return someday!' },
  { name: 'Noah Bennett', country: 'Australia', quote: 'The SEA team was kind, patient, and very helpful throughout the trip. I felt comfortable knowing that the team was taking care of the details and guiding us along the way.' }
];

let selectedPax = '2';
let reviewPage = 0;

function formatK(k) {
  return `IDR ${k.toLocaleString('en-US')}K`;
}

function getPackageById(id) {
  return PACKAGES.find((p) => p.id === id) || PACKAGES[0];
}

function getRate(pkg, pax) {
  if (pax === '9+') return null;
  const n = Math.min(8, Math.max(1, parseInt(pax, 10) || 2));
  return pkg.tiers[n];
}

function openWhatsApp(message) {
  const cleanDigits = WA_NUMBER.replace(/\D/g, '');
  if (cleanDigits.length >= 8) {
    const url = `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener');
    return;
  }
  const previewModal = document.getElementById('wa-preview-modal');
  const previewText = document.getElementById('wa-preview-text');
  if (previewModal && previewText) {
    previewText.textContent = message;
    previewModal.hidden = false;
  }
}

function renderPackages() {
  const grid = document.getElementById('pkg-grid');
  if (!grid) return;
  grid.innerHTML = PACKAGES.map((pkg) => {
    const rate = getRate(pkg, selectedPax);
    const paxCount = selectedPax === '9+' ? null : parseInt(selectedPax, 10);
    const quoteText = rate
      ? `${formatK(rate)} / pax · Total ${formatK(rate * paxCount)}`
      : 'Custom Group Quote (9+ Pax)';
    return `
      <article class="card pkg-card">
        <div class="pkg-card__media">
          <img src="${pkg.image}" alt="${pkg.name}" loading="lazy">
          <span class="pkg-card__badge">${pkg.badge}</span>
          <div class="pkg-card__price-overlay">
            <small>Start from</small>
            <strong>${formatK(pkg.startPrice)} / pax</strong>
          </div>
        </div>
        <div class="pkg-card__body">
          <h3 class="pkg-card__title">${pkg.name}</h3>
          <div class="pkg-card__meta">
            <span><svg class="ico"><use href="#ico-clock"/></svg>${pkg.duration}</span>
            <span><svg class="ico"><use href="#ico-pin"/></svg>${pkg.pickup}</span>
          </div>
          <p class="pkg-card__desc">${pkg.summary}</p>
          <div class="pkg-card__calc">
            <span>${selectedPax === '9+' ? '9+ Guests' : `${selectedPax} Guest${paxCount > 1 ? 's' : ''}`}:</span>
            <strong>${quoteText}</strong>
          </div>
          <div class="pkg-card__actions">
            <button type="button" class="btn btn--outline btn--sm js-open-pkg" data-pkg="${pkg.id}">
              Detail Packages
            </button>
            <button type="button" class="btn btn--wa btn--sm js-book-pkg" data-pkg="${pkg.id}">
              <svg class="ico"><use href="#ico-wa"/></svg> Book by WA
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function updateFormsQuote() {
  document.querySelectorAll('.booking-form').forEach((form) => {
    const pkgId = form.querySelector('.js-pkg-select')?.value || 'half-day';
    const paxVal = form.querySelector('.js-pax-select')?.value || '2';
    const pkg = getPackageById(pkgId);
    const rate = getRate(pkg, paxVal);
    const perEl = form.querySelector('.js-quote-per-pax');
    const totEl = form.querySelector('.js-quote-total');
    if (perEl && totEl) {
      if (rate) {
        const count = parseInt(paxVal, 10);
        perEl.textContent = `${formatK(rate)} / person`;
        totEl.textContent = formatK(rate * count);
      } else {
        perEl.textContent = 'Custom group rate';
        totEl.textContent = 'Confirm via WA';
      }
    }
  });
}

function syncPaxAcrossUI(pax) {
  selectedPax = pax;
  document.querySelectorAll('#global-pax-pills .pill').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.pax === pax);
  });
  document.querySelectorAll('.js-pax-select').forEach((sel) => {
    sel.value = pax;
  });
  renderPackages();
  updateFormsQuote();
}

function openPackageModal(pkgId) {
  const pkg = getPackageById(pkgId);
  const modal = document.getElementById('package-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) return;

  const tiersRows = Object.entries(pkg.tiers).map(([pax, price]) => {
    const active = String(pax) === String(selectedPax) ? 'is-selected' : '';
    return `<tr class="${active}"><td>${pax} Person${pax > 1 ? 's' : ''}</td><td>${formatK(price)} / person</td><td>${formatK(price * Number(pax))}</td></tr>`;
  }).join('');

  const itineraryHtml = pkg.itinerary.map((block) => `
    <div class="itinerary-day">
      <h4>${block.day}</h4>
      <ul>${block.items.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>
  `).join('');

  body.innerHTML = `
    <span class="eyebrow">Package Details</span>
    <h2 id="modal-title">${pkg.name}</h2>
    <div class="modal__meta">
      <span>${pkg.duration}</span>
      <span>${pkg.departure}</span>
      <span>Pick Up: ${pkg.pickup}</span>
    </div>
    <p>${pkg.summary}</p>
    <h3>Tour Itinerary</h3>
    ${itineraryHtml}
    <h3>Price / Person (IDR)</h3>
    <table class="tier-table">
      <thead><tr><th>Group Size</th><th>Rate / Person</th><th>Total</th></tr></thead>
      <tbody>${tiersRows}</tbody>
    </table>
    <button type="button" class="btn btn--wa btn--block btn--lg js-modal-book" data-pkg="${pkg.id}">
      <svg class="ico"><use href="#ico-wa"/></svg> Book ${pkg.shortName} via WhatsApp
    </button>
  `;
  modal.hidden = false;
}

function renderReviews() {
  const track = document.getElementById('reviews-track');
  const counter = document.getElementById('rev-counter');
  if (!track || !counter) return;
  const pageSize = 3;
  const totalPages = Math.ceil(REVIEWS.length / pageSize);
  reviewPage = ((reviewPage % totalPages) + totalPages) % totalPages;
  const start = reviewPage * pageSize;
  const slice = REVIEWS.slice(start, start + pageSize);
  track.innerHTML = slice.map((r) => `
    <article class="card review-card">
      <div class="review-card__stars" aria-label="5 stars">★★★★★</div>
      <p class="review-card__quote">"${r.quote}"</p>
      <div class="review-card__author">
        <strong>${r.name}</strong>
        <span>${r.country}</span>
      </div>
    </article>
  `).join('');
  counter.textContent = `${start + 1}–${start + slice.length} of ${REVIEWS.length}`;
}

function buildQuickMessage(pkgId) {
  const pkg = getPackageById(pkgId);
  const rate = getRate(pkg, selectedPax);
  const rateLine = rate ? `${formatK(rate)} / pax (Est. Total ${formatK(rate * parseInt(selectedPax, 10))})` : '9+ Group Custom Quote';
  return [
    `Hello SEA (Sumbawa Explore & Adventure),`,
    `I would like to book / ask availability for:`,
    `- Package: ${pkg.name}`,
    `- Group Size: ${selectedPax} Person(s)`,
    `- Quoted Rate: ${rateLine}`,
    ``,
    `Could you please confirm availability? Thank you!`
  ].join('\n');
}

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Set min travel date to today
  const today = new Date().toISOString().split('T')[0];
  document.querySelectorAll('input[type="date"]').forEach((inp) => {
    inp.min = today;
    if (!inp.value) inp.value = today;
  });

  renderPackages();
  updateFormsQuote();
  renderReviews();

  // Mobile nav
  const burger = document.getElementById('burger-btn');
  const nav = document.getElementById('nav-menu');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        burger.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }

  // Group size pill selector
  document.getElementById('global-pax-pills')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (pill) syncPaxAcrossUI(pill.dataset.pax);
  });

  // Form select sync
  document.querySelectorAll('.js-pkg-select, .js-pax-select').forEach((sel) => {
    sel.addEventListener('change', (e) => {
      if (e.target.classList.contains('js-pax-select')) {
        syncPaxAcrossUI(e.target.value);
      } else {
        document.querySelectorAll('.js-pkg-select').forEach((s) => { s.value = e.target.value; });
        updateFormsQuote();
      }
    });
  });

  // Package grid clicks
  document.getElementById('pkg-grid')?.addEventListener('click', (e) => {
    const detailBtn = e.target.closest('.js-open-pkg');
    if (detailBtn) return openPackageModal(detailBtn.dataset.pkg);
    const bookBtn = e.target.closest('.js-book-pkg');
    if (bookBtn) openWhatsApp(buildQuickMessage(bookBtn.dataset.pkg));
  });

  // Modal close & modal book
  document.getElementById('package-modal')?.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-modal')) {
      document.getElementById('package-modal').hidden = true;
    }
    const bookBtn = e.target.closest('.js-modal-book');
    if (bookBtn) {
      document.getElementById('package-modal').hidden = true;
      openWhatsApp(buildQuickMessage(bookBtn.dataset.pkg));
    }
  });

  // Quick WA buttons
  document.querySelectorAll('[data-wa-quick]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const type = btn.dataset.waQuick;
      if (type === 'custom') {
        e.preventDefault();
        openWhatsApp('Hello SEA (Sumbawa Explore & Adventure), I would like to inquire about a custom / 9+ group tour in Sumbawa.');
      } else if (WA_NUMBER.replace(/\D/g, '').length >= 8) {
        e.preventDefault();
        openWhatsApp(buildQuickMessage('half-day'));
      }
    });
  });

  // Booking forms submit -> WhatsApp
  document.querySelectorAll('.booking-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const pkg = getPackageById(fd.get('package'));
      const pax = fd.get('pax');
      const rate = getRate(pkg, pax);
      const rateText = rate ? `${formatK(rate)} / pax (Total: ${formatK(rate * parseInt(pax, 10))})` : '9+ Group (Custom Quote)';
      const lines = [
        `Hello SEA (Sumbawa Explore & Adventure),`,
        `I would like to book a tour:`,
        `- Package: ${pkg.name}`,
        `- Guests: ${pax} Person(s)`,
        `- Estimated Price: ${rateText}`,
        `- Travel Date: ${fd.get('date') || '-'}`,
        `- Name: ${fd.get('name') || '-'}`,
        fd.get('email') ? `- Email: ${fd.get('email')}` : null,
        fd.get('phone') ? `- WhatsApp: ${fd.get('phone')}` : null,
        fd.get('notes') ? `- Special Requests: ${fd.get('notes')}` : null
      ].filter(Boolean);
      openWhatsApp(lines.join('\n'));
    });
  });

  // Gallery Lightbox
  const lb = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-caption');
  document.getElementById('gallery-strip')?.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item || !lb || !lbImg || !lbCap) return;
    lbImg.src = item.dataset.img;
    lbImg.alt = item.dataset.caption || '';
    lbCap.textContent = item.dataset.caption || '';
    lb.hidden = false;
  });
  lb?.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-lightbox')) lb.hidden = true;
  });

  // WA Preview modal
  const waPrev = document.getElementById('wa-preview-modal');
  waPrev?.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-wa-preview')) waPrev.hidden = true;
  });
  document.getElementById('copy-wa-msg')?.addEventListener('click', async () => {
    const txt = document.getElementById('wa-preview-text')?.textContent || '';
    try {
      await navigator.clipboard.writeText(txt);
      document.getElementById('copy-wa-msg').textContent = 'Copied!';
      setTimeout(() => { document.getElementById('copy-wa-msg').textContent = 'Copy Booking Message'; }, 1800);
    } catch (_) {}
  });

  // Reviews pager
  document.getElementById('rev-prev')?.addEventListener('click', () => { reviewPage -= 1; renderReviews(); });
  document.getElementById('rev-next')?.addEventListener('click', () => { reviewPage += 1; renderReviews(); });

  // Escape key closes open modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal').forEach((m) => { m.hidden = true; });
    }
  });
});
