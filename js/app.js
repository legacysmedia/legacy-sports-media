/**
 * Legacy Sports Media - Client Application
 * Official Handles: Instagram @legacysmedia | X @legacysmedia | Email contact@legacysports.media
 */

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioFilter();
  initModals();
  initPackageSelection();
  initIntakeForm();
  initFaqAccordion();
  initMobileMenu();
  initScrollEffects();
  initFormatSelectors();
  initPaymentSelectors();
});

// REAL ATHLETE ROSTER PRIORITIZING HIGH-PROFILE D1 / OTE / PRO STARS & PLAYABLE GOOGLE DRIVE REELS
const portfolioItems = [
  {
    id: 1,
    athleteName: "Cruz Davis",
    shortcode: "DfllKALldfk",
    title: "Cruz Davis – Texas Tech Upset Over #3 Illinois",
    subtitle: "Big 12 Top Performer • 2026 CAA Player of the Year",
    category: "gameday",
    badge: "Big 12 Upset #3",
    badgeColor: "bg-red-500/20 text-red-400 border-red-500/40",
    image: "assets/cruz-davis.jpg",
    postUrl: "https://www.instagram.com/p/DfllKALldfk/?img_index=1",
    stats: "2026 CAA Player of the Year • Big 12 Lockdown Guard",
    description: "High-contrast gameday graphic and stat breakdown highlighting Cruz Davis leading Texas Tech to a landmark upset victory over #3 ranked Illinois.",
    athlete: {
      name: "Cruz Davis",
      level: "NCAA Division I (Big 12)",
      team: "Texas Tech Red Raiders",
      hometown: "Plano, TX",
      accolades: "2026 CAA Player of the Year, First Team All-CAA, Top Perimeter Defender"
    }
  },
  {
    id: 2,
    athleteName: "Vieux Sanneh",
    shortcode: "DefECGzCZNM",
    title: "Vieux Sanneh – 50\" Vertical JUCO Phenom",
    subtitle: "Pratt Community College • 2025 Ballislife Dunk Contest Champ",
    category: "mixtapes",
    badge: "50\" Vertical Dunk Champ",
    badgeColor: "bg-[#FF5500]/20 text-[#FF5500] border-[#FF5500]/40",
    image: "assets/vieux-sanneh.jpg",
    video: "assets/videos/vieux-sanneh-full.mp4",
    postUrl: "https://www.instagram.com/p/DefECGzCZNM/?img_index=1",
    stats: "6'5\" Forward • 50+ In Measured Vert • 16+ PPG",
    description: "Viral highlight reel showcasing Vieux Sanneh's explosive athleticism, rim-rattling dunks, and elite transition scoring at Pratt CC.",
    athlete: {
      name: "Vieux Sanneh",
      level: "NJCAA / JUCO Standout",
      team: "Pratt CC Beavers",
      hometown: "Palmdale, CA",
      accolades: "2025 Ballislife Dunk Contest Champion, Quai 54 Paris Finalist"
    }
  },
  {
    id: 3,
    athleteName: "Fatt Hill",
    shortcode: "DWhrPZPCfez",
    title: "Fatt Hill – George Mason Patriots",
    subtitle: "Official NCAA Division I Commitment & Full Highlight Reel",
    category: "commitments",
    badge: "Atlantic 10 (A-10)",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
    image: "assets/fatt-hill.jpg",
    video: "assets/videos/fatt-hill-full.mp4",
    postUrl: "https://www.instagram.com/p/DWhrPZPCfez/?img_index=1",
    stats: "NCAA Division I Guard • Full Mixtape + Card",
    description: "Official commitment announcement graphic and full highlight tape celebrating Fatt Hill signing with the George Mason Patriots in the Atlantic 10.",
    athlete: {
      name: "Fatt Hill",
      level: "NCAA Division I (Atlantic 10)",
      team: "George Mason Patriots",
      hometown: "Fairfax, VA",
      accolades: "A-10 Prospect, Explosive Open-Floor Finisher, Dynamic Two-Way Guard"
    }
  },
  {
    id: 4,
    athleteName: "Santonio Waide",
    shortcode: "Der6Q9-CV7p",
    title: "Santonio Waide – Overtime Elite to Gulf Coast State",
    subtitle: "Former HS 3-Star • Overtime Elite Playmaker • Full Reel",
    category: "mixtapes",
    badge: "Overtime Elite Alum",
    badgeColor: "bg-[#FF5500]/20 text-[#FF5500] border-[#FF5500]/40",
    image: "assets/santonio-waide.jpg",
    video: "assets/videos/santonio-waide-full.mp4",
    postUrl: "https://www.instagram.com/p/Der6Q9-CV7p/?img_index=1",
    stats: "3-Star Guard • Full Highlight Tape",
    description: "Electrifying highlight reel and visual brand drop featuring former Overtime Elite guard Santonio Waide running the show for Gulf Coast State.",
    athlete: {
      name: "Santonio Waide",
      level: "NJCAA Division I (Panhandle Conference)",
      team: "Gulf Coast State Commodores",
      hometown: "Panama City, FL",
      accolades: "Former Overtime Elite (Cold Hearts), 3-Star High School Prospect, Elite Shot Creator"
    }
  },
  {
    id: 5,
    athleteName: "Zine Eddine Bedri",
    shortcode: "DVWcDsYCTtI",
    title: "Zine Eddine Bedri – San Jose State & Qatar National Team",
    subtitle: "Columbia (Ivy League) -> SJSU (MWC) • Qatar Senior National Team",
    category: "pro",
    badge: "Qatar National Team",
    badgeColor: "bg-red-500/20 text-red-400 border-red-500/40",
    image: "assets/zine-eddine-bedri.jpg",
    postUrl: "https://www.instagram.com/p/DVWcDsYCTtI/?img_index=1",
    stats: "6'9\" Forward • FIBA International • Mountain West",
    description: "International athlete spotlight featuring 6'9\" Qatar Senior National Team forward Zine Eddine Bedri during his transition from Columbia to San Jose State.",
    athlete: {
      name: "Zine Eddine Bedri",
      level: "FIBA International & NCAA D1 (Mountain West)",
      team: "San Jose State Spartans / Qatar National Team",
      hometown: "Doha, Qatar / Annaba, Algeria",
      accolades: "Qatar Senior Men's National Team (FIBA Asia Cup), Ivy League Veteran at Columbia"
    }
  },
  {
    id: 6,
    athleteName: "Rocco Lamuno",
    shortcode: "DVhSek9CUPG",
    title: "Rocco Lamuno – Spring Hill to Bucknell Bison",
    subtitle: "D2 to D1 Transfer Announcement & Full Highlight Tape",
    category: "commitments",
    badge: "Bucknell (Patriot League)",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/40",
    image: "assets/rocco-lamuno.jpg",
    video: "assets/videos/rocco-lamuno-full.mp4",
    postUrl: "https://www.instagram.com/p/DVhSek9CUPG/?img_index=1",
    stats: "Perimeter Marksman • Full D1 Transfer Reel",
    description: "Graphic identity package and full highlight reel announcing sharpshooter Rocco Lamuno's transfer from Spring Hill College (D2) to the Bucknell Bison in Division I.",
    athlete: {
      name: "Rocco Lamuno",
      level: "NCAA Division I (Patriot League)",
      team: "Bucknell Bison (Ex-Spring Hill)",
      hometown: "Lewisburg, PA",
      accolades: "Elite 3-Point Specialist, Transfer Portal Standout, SIAC All-Freshman"
    }
  },
  {
    id: 7,
    athleteName: "Nick Jefferson",
    shortcode: "DUUPJGYCQNN",
    title: "Nick Jefferson – Salt Lake CC to Hofstra Pride",
    subtitle: "Official CAA Transfer Signing & Graphic",
    category: "commitments",
    badge: "Hofstra (CAA)",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/40",
    image: "assets/nick-jefferson.jpg",
    postUrl: "https://www.instagram.com/p/DUUPJGYCQNN/?img_index=1",
    stats: "6'5\" Wing • NJCAA Region 18 Champ",
    description: "High-impact transfer graphic showcasing Nick Jefferson's move from junior college powerhouse Salt Lake CC to the Hofstra Pride.",
    athlete: {
      name: "Nick Jefferson",
      level: "NCAA Division I (CAA)",
      team: "Hofstra Pride (Ex-Salt Lake CC)",
      hometown: "Hempstead, NY",
      accolades: "NJCAA Top 25 Nationally Ranked Contender at SLCC, CAA Newcomer"
    }
  },
  {
    id: 8,
    athleteName: "Djahi Binet",
    shortcode: "DVeqt0hCT97",
    title: "Djahi Binet – Pro Player Spotlight (Denmark / FIBA)",
    subtitle: "Bakken Bears • Former Southern Miss & Alcorn Star",
    category: "pro",
    badge: "FIBA Europe Pro",
    badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/40",
    image: "assets/djahi-binet.jpg",
    postUrl: "https://www.instagram.com/p/DVeqt0hCT97/?img_index=1",
    stats: "6'7\" Forward • FIBA Europe Cup • Sun Belt POTW",
    description: "Pro athlete branding kit featuring 6'7\" French forward Djahi Binet after dominant 31-point NCAA outings and signing overseas with Danish powerhouse Bakken Bears.",
    athlete: {
      name: "Djahi Binet",
      level: "FIBA Europe & BasketLigaen Pro",
      team: "Bakken Bears (Aarhus, Denmark)",
      hometown: "Nice, France",
      accolades: "Sun Belt Player of the Week (31 pts, 15 reb), Southern Miss Graduate"
    }
  },
  {
    id: 9,
    athleteName: "Chris Mpaka",
    shortcode: "DWrJGqLlTQd",
    title: "Chris Mpaka – Pro Player Spotlight (France Pro B)",
    subtitle: "Rouen Métropole Basket • Former Tarleton State Star",
    category: "pro",
    badge: "Pro Series (France)",
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
    image: "assets/chris-mpaka.jpg",
    postUrl: "https://www.instagram.com/p/DWrJGqLlTQd/?img_index=1",
    stats: "Elite Rim Protector • LNB Pro B Europe",
    description: "Pro signing graphic and defensive mixtape package for Chris Mpaka as he launched his European professional career with Rouen Métropole.",
    athlete: {
      name: "Chris Mpaka",
      level: "European Professional (France LNB Pro B)",
      team: "Rouen Métropole Basket",
      hometown: "Kinshasa, DR Congo",
      accolades: "Tarleton State Leader in Blocks & Rebounds, Frank Phillips CC Standout"
    }
  },
  {
    id: 10,
    athleteName: "Gavin Welch",
    shortcode: "DXHpe9HFUWj",
    title: "Gavin Welch – Eastern Illinois Commit",
    subtitle: "Official OVC Transfer Commitment & Player Card",
    category: "commitments",
    badge: "Eastern Illinois (OVC)",
    badgeColor: "bg-blue-500/20 text-blue-400 border-blue-500/40",
    image: "assets/gavin-welch.jpg",
    postUrl: "https://www.instagram.com/p/DXHpe9HFUWj/?img_index=1",
    stats: "6'6\" Forward • OVC Newcomer of the Week",
    description: "Transfer portal commitment design announcing Gavin Welch joining coach Marty Simmons and the Eastern Illinois Panthers.",
    athlete: {
      name: "Gavin Welch",
      level: "NCAA Division I (OVC)",
      team: "Eastern Illinois Panthers",
      hometown: "New Castle, IN",
      accolades: "NCAA D2 Tournament Standout at Lake Erie, Elite Perimeter Marksman"
    }
  },
  {
    id: 11,
    athleteName: "Isaiah Broady",
    shortcode: "DU8rCvviRFD",
    title: "Isaiah Broady – Cal State Dominguez Hills",
    subtitle: "Official NCAA D2 Commitment & Signing Graphic",
    category: "commitments",
    badge: "CSUDH Commit",
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/40",
    image: "assets/isaiah-broady.jpg",
    postUrl: "https://www.instagram.com/p/DU8rCvviRFD/?img_index=1",
    stats: "6'7\" Forward • All-Lone Star Honors",
    description: "Official commitment announcement graphic designed for Isaiah Broady's transfer commitment to the CSUDH Toros.",
    athlete: {
      name: "Isaiah Broady",
      level: "NCAA D2 Transfer",
      team: "Cal State Dominguez Hills",
      hometown: "Chandler, AZ (AZ Compass Prep)",
      accolades: "Third Team All-Lone Star Conference, Scottsdale CC Standout"
    }
  },
  {
    id: 12,
    athleteName: "DeMarco Hunter",
    shortcode: "demarco-hunter",
    title: "DeMarco Hunter – Game Breakdown @ Butler CC",
    subtitle: "Full Scouting Film • Single Game Edit & Cut",
    category: "mixtapes",
    badge: "Game Reel (1080p)",
    badgeColor: "bg-[#FF5500]/20 text-[#FF5500] border-[#FF5500]/40",
    image: null,
    video: "assets/videos/demarco-hunter-butler-cc.mp4",
    postUrl: "https://instagram.com/legacysmedia",
    stats: "Single Game Evaluation • 92MB Master",
    description: "Full single-game scouting and breakdown edit for DeMarco Hunter against Butler CC, packaged for collegiate recruiting evaluators.",
    athlete: {
      name: "DeMarco Hunter",
      level: "Collegiate Prospect",
      team: "Butler CC Matchup",
      hometown: "Legacy Sports Media Vault",
      accolades: "Recruitment Film Package, Multi-Angle Capture"
    }
  }
];

// Portfolio Filter Logic: Renders high-res native graphics in 100% black cards
function initPortfolioFilter() {
  const container = document.getElementById('portfolio-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  if (!container) return;

  function renderGrid(filter = 'all') {
    container.innerHTML = '';
    const filtered = filter === 'all' 
      ? portfolioItems 
      : portfolioItems.filter(item => item.category === filter);

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = "group relative rounded-3xl overflow-hidden card-glass border border-white/10 flex flex-col justify-between bg-[#0e0e13] hover:border-[#FF5500]/60 transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF5500]/10 cursor-pointer";
      card.onclick = () => openItemModal(item);

      card.innerHTML = `
        <!-- High-Res Native Graphic or Video Preview with Seamless Pitch-Black Styling -->
        <div class="relative w-full aspect-[4/5] overflow-hidden bg-black">
          ${item.image ? `
            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover filter brightness-95 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500" loading="lazy">
          ` : `
            <video src="${item.video}#t=2.5" preload="metadata" muted playsinline class="w-full h-full object-cover filter brightness-90 group-hover:brightness-105 group-hover:scale-105 transition-all duration-500"></video>
          `}
          
          <!-- Smooth Dark Gradient Overlay -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#0e0e13] via-transparent to-black/40"></div>
          
          <!-- Top Badges Bar -->
          <div class="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span class="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border ${item.badgeColor} backdrop-blur-md bg-black/70 shadow-lg">
              ${item.badge}
            </span>
            <a href="${item.postUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation();" class="p-2.5 rounded-full bg-black/80 border border-white/20 text-white hover:text-[#FF5500] hover:bg-black transition-colors shadow-lg" title="Open on Instagram @legacysmedia">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>

          <!-- Center Expand / Play Icon -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div class="w-14 h-14 rounded-full bg-[#FF5500] text-white flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform">
              ${item.video ? `
                <svg class="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              ` : `
                <svg class="w-6 h-6 ml-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              `}
            </div>
          </div>

          ${item.video ? `
            <div class="absolute bottom-3 right-3">
              <span class="px-2.5 py-1 rounded-md text-[10px] font-bold bg-[#FF5500] text-white flex items-center gap-1 shadow-lg">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                <span>WATCH REEL</span>
              </span>
            </div>
          ` : ''}
        </div>

        <!-- Content Area: Clean, Spaced, Zero Cramping -->
        <div class="p-6 flex flex-col justify-between flex-grow">
          <div>
            <div class="text-[11px] font-mono-stats text-[#FF5500] uppercase font-bold tracking-wider mb-2">
              ${item.athlete.level} • ${item.athlete.team}
            </div>
            <h3 class="text-xl font-bold text-white group-hover:text-[#FF5500] transition-colors leading-snug">
              ${item.title}
            </h3>
            <p class="text-sm text-zinc-400 mt-2 leading-relaxed">
              ${item.description}
            </p>
          </div>

          <div class="pt-5 mt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono-stats">
            <span class="text-zinc-400 truncate max-w-[210px]">${item.stats}</span>
            <span class="text-white font-bold group-hover:text-[#FF5500] flex items-center gap-1.5 flex-shrink-0">
              ${item.video ? 'Watch Tape' : 'View Asset'} <svg class="w-4 h-4 inline transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active', 'bg-white', 'text-black'));
      filterButtons.forEach(b => b.classList.add('bg-zinc-900', 'text-zinc-400', 'border-white/10'));
      btn.classList.add('active', 'bg-white', 'text-black');
      btn.classList.remove('bg-zinc-900', 'text-zinc-400');
      const filter = btn.getAttribute('data-filter');
      renderGrid(filter);
    });
  });

  renderGrid('all');
}

// ── Hero Spotlight Inline Player ──────────────────────────────────────────────
window.playHeroSpotlight = () => {
  const posterView = document.getElementById('hero-poster-view');
  const videoView  = document.getElementById('hero-video-view');
  const video      = document.getElementById('hero-active-video');
  if (!posterView || !videoView || !video) return;
  posterView.style.opacity = '0';
  posterView.style.pointerEvents = 'none';
  setTimeout(() => posterView.classList.add('hidden'), 400);
  videoView.classList.remove('hidden');
  videoView.classList.add('flex');
  video.play().catch(() => {});
};

window.closeHeroSpotlight = () => {
  const posterView = document.getElementById('hero-poster-view');
  const videoView  = document.getElementById('hero-video-view');
  const video      = document.getElementById('hero-active-video');
  if (!posterView || !videoView || !video) return;
  video.pause();
  video.currentTime = 0;
  videoView.classList.add('hidden');
  videoView.classList.remove('flex');
  posterView.classList.remove('hidden');
  posterView.style.opacity = '1';
  posterView.style.pointerEvents = 'auto';
};

// Modal handling — image for graphics, inline video for tape items
function initModals() {
  const modal = document.getElementById('media-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const modalContent = document.getElementById('modal-dynamic-content');

  window.openItemModal = (item) => {
    if (!modal || !modalContent) return;
    // pause hero reel if playing
    const heroVid = document.getElementById('hero-active-video');
    if (heroVid) heroVid.pause();

    const mediaPanelHtml = item.video
      ? `<div class="relative w-full rounded-2xl overflow-hidden bg-black border border-[#FF5500]/30 shadow-2xl">
           <video class="w-full h-auto" style="max-height:65vh;" controls playsinline preload="metadata">
             <source src="${item.video}" type="video/mp4">
           </video>
           <div class="absolute top-0 left-0 m-3">
             <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 border border-[#FF5500]/40 text-[#FF5500] text-[10px] font-bold font-mono-stats uppercase backdrop-blur-sm">
               <svg class="w-3 h-3 fill-[#FF5500]" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
               Legacy Vault — 1080p Master
             </span>
           </div>
         </div>`
      : `<div class="relative w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl flex items-center justify-center max-h-[75vh]">
           <img src="${item.image}" alt="${item.title}" class="w-full h-auto max-h-[75vh] object-contain">
         </div>`;

    modalContent.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-start text-left">
        ${mediaPanelHtml}

        <!-- Athlete Details & Instagram Callout -->
        <div class="flex flex-col justify-between space-y-6">
          <div>
            <div class="flex items-center gap-2 mb-3">
              <span class="inline-block px-3 py-1 text-xs font-bold rounded-full ${item.badgeColor} bg-black/60 border">
                ${item.badge}
              </span>
              <span class="text-xs font-mono-stats text-zinc-400">@legacysmedia</span>
            </div>

            <h3 class="text-2xl sm:text-3xl font-bold text-white leading-tight">${item.title}</h3>
            <p class="text-sm text-[#FFB703] font-semibold mt-1">${item.subtitle}</p>

            <!-- Detailed Breakdown Card -->
            <div class="mt-5 p-4 rounded-2xl bg-zinc-900/90 border border-white/10 space-y-2.5 text-xs font-mono-stats">
              <div class="flex justify-between">
                <span class="text-zinc-400">Athlete:</span>
                <span class="text-white font-bold">${item.athlete.name}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-zinc-400">Team / Program:</span>
                <span class="text-white">${item.athlete.team}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-zinc-400">Level:</span>
                <span class="text-[#FF5500] font-semibold">${item.athlete.level}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-zinc-400">Hometown:</span>
                <span class="text-zinc-300">${item.athlete.hometown}</span>
              </div>
              <div class="flex justify-between border-t border-white/5 pt-2">
                <span class="text-zinc-400">Accolades:</span>
                <span class="text-amber-400 text-right max-w-[220px] font-semibold">${item.athlete.accolades}</span>
              </div>
            </div>

            <p class="text-sm text-zinc-300 mt-5 leading-relaxed">${item.description}</p>
          </div>

          <div class="pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center gap-4">
            <a href="${item.postUrl}" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-6 py-3.5 rounded-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:opacity-90 text-white text-xs font-bold transition-opacity flex items-center justify-center gap-2 shadow-lg">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              <span>View On Instagram</span>
            </a>
            <button onclick="scrollToIntake('${item.category === 'commitments' ? 'The Recruiter Package' : 'The All-American Brand Kit'}')" class="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#FF5500] hover:bg-[#e04b00] text-white text-xs font-bold transition-colors shadow-lg">
              Book A Package Like This
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  window.closeModal = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (modalContent) modalContent.innerHTML = '';
    document.body.style.overflow = 'auto';
  };

  if (closeBtn) closeBtn.onclick = closeModal;
  if (modal) {
    modal.onclick = (e) => {
      if (e.target === modal) closeModal();
    };
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

// Package Selection syncing to Intake Form
function initPackageSelection() {
  window.scrollToIntake = (packageName) => {
    closeModal();
    const select = document.getElementById('package-select');
    const formSection = document.getElementById('booking');
    if (select && packageName) {
      select.value = packageName;
      select.classList.add('ring-2', 'ring-[#FF5500]');
      setTimeout(() => select.classList.remove('ring-2', 'ring-[#FF5500]'), 2000);
    }
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
}

// Video Format Selection Buttons in Intake Form (9:16 Vertical or 3:4 Portrait only)
function initFormatSelectors() {
  const formatButtons = document.querySelectorAll('.format-option-btn');
  const formatInput = document.getElementById('preferred-format');

  formatButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      formatButtons.forEach(b => {
        b.classList.remove('border-[#FF5500]', 'bg-[#FF5500]/15', 'text-white');
        b.classList.add('border-white/10', 'bg-black/40', 'text-zinc-400');
      });
      btn.classList.add('border-[#FF5500]', 'bg-[#FF5500]/15', 'text-white');
      btn.classList.remove('border-white/10', 'bg-black/40', 'text-zinc-400');
      if (formatInput) {
        formatInput.value = btn.getAttribute('data-format') || '9:16 Vertical (Instagram Reels / X mobile)';
      }
    });
  });
}

// Payment Selection Buttons in Intake Form
function initPaymentSelectors() {
  const payButtons = document.querySelectorAll('.payment-method-btn');
  const payInput = document.getElementById('preferred-payment');

  payButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      payButtons.forEach(b => {
        b.classList.remove('border-[#FF5500]', 'bg-[#FF5500]/15', 'text-white');
        b.classList.add('border-white/10', 'bg-black/40', 'text-zinc-400');
      });
      btn.classList.add('border-[#FF5500]', 'bg-[#FF5500]/15', 'text-white');
      btn.classList.remove('border-white/10', 'bg-black/40', 'text-zinc-400');
      if (payInput) {
        payInput.value = btn.getAttribute('data-method') || 'Square Invoice';
      }
    });
  });
}

// Intake Form Submitting & Confirmation Modal
function initIntakeForm() {
  const form = document.getElementById('athlete-intake-form');
  const confirmModal = document.getElementById('confirm-modal');
  const confirmDetails = document.getElementById('confirm-details');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const athleteName = document.getElementById('athlete-name')?.value || 'Athlete';
    const email = document.getElementById('athlete-email')?.value || 'contact@legacysports.media';
    const phone = document.getElementById('athlete-phone')?.value || '';
    const gradClass = document.getElementById('athlete-class')?.value || '2026';
    const position = document.getElementById('athlete-pos')?.value || 'G';
    const team = document.getElementById('athlete-team')?.value || '';
    const packageChosen = document.getElementById('package-select')?.value || 'The Recruiter Package';
    const videoFormat = document.getElementById('preferred-format')?.value || '9:16 Vertical (Instagram Reels / X mobile)';
    const paymentMethod = document.getElementById('preferred-payment')?.value || 'Square Invoice';
    const footageLink = document.getElementById('footage-link')?.value || 'Google Drive / Dropbox / iMessage';
    const notes = document.getElementById('athlete-notes')?.value || 'None';

    const orderId = 'LSM-' + Math.floor(1000 + Math.random() * 9000);

    if (confirmDetails) {
      confirmDetails.innerHTML = `
        <div class="bg-zinc-900/90 border border-white/10 rounded-2xl p-5 text-left space-y-3 font-mono-stats text-sm">
          <div class="flex justify-between border-b border-white/10 pb-2">
            <span class="text-zinc-400">Order Reference:</span>
            <span class="text-[#FF5500] font-bold">${orderId}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Athlete:</span>
            <span class="text-white font-semibold">${athleteName} (${position} • Class of ${gradClass})</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Team / School:</span>
            <span class="text-white">${team || 'Independent'}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Package:</span>
            <span class="text-emerald-400 font-semibold">${packageChosen}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Video Format:</span>
            <span class="text-white font-semibold">${videoFormat}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Payment Via:</span>
            <span class="text-[#FFB703] font-semibold">${paymentMethod}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Contact Email:</span>
            <span class="text-white truncate max-w-[200px]">${email}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-zinc-400">Footage Source:</span>
            <span class="text-amber-400 truncate max-w-[200px]">${footageLink}</span>
          </div>
        </div>
        <div class="mt-4 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-400 text-left">
          <strong class="text-white">Next Step:</strong> We will review your footage and reach out to <span class="text-white">${email}</span> with your ${paymentMethod} details to begin your tape!
        </div>
      `;
    }

    if (confirmModal) {
      confirmModal.classList.remove('hidden');
      confirmModal.classList.add('flex');
    }
  });

  window.closeConfirmModal = () => {
    if (!confirmModal) return;
    confirmModal.classList.add('hidden');
    confirmModal.classList.remove('flex');
    form.reset();
  };
}

// FAQ Accordion
function initFaqAccordion() {
  const faqToggles = document.querySelectorAll('.faq-toggle');
  faqToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const content = toggle.nextElementSibling;
      const icon = toggle.querySelector('.faq-icon');
      const isOpen = !content.classList.contains('hidden');

      document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
      document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotate-180'));

      if (!isOpen) {
        content.classList.remove('hidden');
        if (icon) icon.classList.add('rotate-180');
      }
    });
  });
}

// Mobile Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// Header blur & scroll triggers
function initScrollEffects() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('bg-black/90', 'border-b', 'border-white/10', 'backdrop-blur-md');
      header?.classList.remove('bg-transparent');
    } else {
      header?.classList.remove('bg-black/90', 'border-b', 'border-white/10');
      header?.classList.add('bg-transparent');
    }
  });
}
