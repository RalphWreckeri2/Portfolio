/* ============================================================
   CERTIFICATE WALLET
   Data + interactions for the wallet and spotlight gallery.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const certificates = [
    {
      src: "assets/CERTS/Waterfall and Agile.png",
      title: "Basic Agile and Waterfall Management",
      issuer: "Ask Lex PH Academy | ALPHA",
      date: "Dec 10, 2026",
      kind: "Certification",
      meta: "Completed the course requirements for Basic Agile and Waterfall Management. Certification No. BAWM-121026-2612080002.",
      alt: "Basic Agile and Waterfall Management certificate from Ask Lex PH Academy | ALPHA",
    },
    {
      src: "assets/CERTS/POWER BI Exploration.png",
      title: "Exploring The Power of Power BI: A Business Intelligence Tool",
      issuer: "Ask Lex PH Academy | ALPHA",
      date: "Dec 9, 2026",
      kind: "Certification",
      meta: "Completed the course requirements for Exploring The Power of Power BI: A Business Intelligence Tool. Certification No. ETPPB-120926-2612080002.",
      alt: "Power BI exploration certificate from Ask Lex PH Academy | ALPHA",
    },
    {
      src: "assets/CERTS/LSS White belt.png",
      title: "Lean Six Sigma White Belt Certification",
      issuer: "Ask Lex PH Academy | ALPHA",
      date: "Dec 8, 2026",
      kind: "Certification",
      meta: "Completed the 4-hour training, examination, and certification requirements. Certification No. LSSWB-120826-2612080002.",
      alt: "Lean Six Sigma White Belt certificate from Ask Lex PH Academy | ALPHA",
    },
    {
      src: "assets/CERTS/LSS Yellow belt.png",
      title: "Six Sigma Yellow Belt",
      issuer: "6sigma.study",
      date: "Dec 8, 2026",
      kind: "Certification",
      meta: "Passed the certification exam and designated as a Six Sigma Yellow Belt Professional. Certificate ID: 1216485.",
      alt: "Six Sigma Yellow Belt Professional certificate from 6sigma.study",
    },
    {
      src: "assets/CERTS/Screenshot 2026-11-19 172611.png",
      title: "ConvergeIT Conference 2026",
      issuer: "Batangas Information Technology Society",
      date: "Oct 17, 2026",
      kind: "Participation",
      meta: 'Certificate of participation — "Converging Technologies for a Responsible, Secure, and Sustainable Digital Future."',
      alt: "ConvergeIT Conference 2026 certificate of participation",
    },
    {
      src: "assets/CERTS/1790251863997.jpg",
      title:
        "Microsoft Applied Skills: Accelerate AI-assisted Development with GitHub Copilot",
      issuer: "Microsoft",
      date: "Sep 24, 2026",
      kind: "Certification",
      meta: "Applied Skills credential in Application Development and Artificial Intelligence (AI). Credential ID: 6AF06C0C667FA89D.",
      alt: "Microsoft Applied Skills certificate for GitHub Copilot",
    },
    {
      src: "assets/CERTS/1790171261514.png",
      title: "Red Hat Application Development I: Programming in Java EE",
      issuer: "Red Hat Academy",
      date: "Jul 17, 2026",
      kind: "Certification",
      meta: "Certificate of attendance — AD183 - RHA, Ver. 7.0, 32 credit hours.",
      alt: "Red Hat certificate of attendance for Java EE application development",
    },
    {
      src: "assets/CERTS/1791552200246.jpg",
      title: "Blockchain4Youth Learning Hub Semester 2 Program",
      issuer: "Bitget",
      date: "2026",
      kind: "Certification",
      meta: "Completed the Blockchain4Youth Learning Hub Semester 2 Program — blockchain and real-world asset (RWA) fundamentals. Certificate ID: B4Y-2026CEM-000115.",
      alt: "Bitget Blockchain4Youth Semester 2 certificate of completion",
    },
    {
      src: "assets/CERTS/1790730192539.jpg",
      title: "Blockchain4Youth Learning Hub Program",
      issuer: "Bitget",
      date: "2026",
      kind: "Certification",
      meta: "Completed the Blockchain4Youth Learning Hub Program — foundational blockchain and Web3 knowledge. Certificate ID: B4Y-2026-010094.",
      alt: "Bitget Blockchain4Youth Learning Hub certificate of completion",
    },
    {
      src: "assets/CERTS/476eda37-3094-47ad-86fa-a335b784829c.jpg",
      title: "BITCON 2025 — Batangas Information Technology Conference",
      issuer: "Batangas Information Technology Society",
      date: "Apr 26, 2025",
      kind: "Event",
      meta: 'Certificate of participation for the conference themed "Building a Connected Tomorrow: IoT Innovations and Beyond."',
      alt: "BITCON 2025 certificate of participation",
    },
    {
      src: "assets/CERTS/1790171859338.jpg",
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "Jan 30, 2024",
      kind: "Certification",
      meta: "Developer Certification covering HTML5 and Cascading Style Sheets (CSS), representing approximately 300 hours of work.",
      alt: "freeCodeCamp Responsive Web Design developer certification",
    },
  ];

  const wallet = document.getElementById("wallet-trigger");
  const spotlight = document.getElementById("cert-spotlight");
  const inner = document.getElementById("cert-spotlight-inner");
  const grid = document.getElementById("cert-grid");
  const closeBtn = document.getElementById("cert-close");

  const viewer = document.getElementById("cert-viewer");
  const viewerImg = document.getElementById("cert-viewer-img");
  const viewerCount = document.getElementById("cert-viewer-count");
  const viewerIssuer = document.getElementById("cert-viewer-issuer");
  const viewerTitle = document.getElementById("cert-viewer-title");
  const viewerMeta = document.getElementById("cert-viewer-meta");
  const viewerLink = document.getElementById("cert-viewer-link");
  const viewerClose = document.getElementById("cert-viewer-close");
  const viewerPrev = document.getElementById("cert-viewer-prev");
  const viewerNext = document.getElementById("cert-viewer-next");

  const portfolioBuddy = document.getElementById("portfolio-buddy");

  if (portfolioBuddy) {
    const profilePicture = document.querySelector(".profile-pic");
    const buddyMessage = portfolioBuddy.querySelector(
      ".portfolio-buddy-message"
    );
    const buddyEmote = portfolioBuddy.querySelector(".portfolio-buddy-emote");
    let reactionTimer = null;
    let emoteTimer = null;
    let angryTimer = null;
    let lastEmoteTime = 0;
    let lastScrollY = window.scrollY;
    let emoteIndex = 0;
    let activeSide = "right";
    let pendingSide = null;
    let sideChangeTimer = null;
    let pokeTimes = [];
    let lastPokeMessage = "";
    let isAngry = false;
    const emotes = ["♡", "✨", "☺", "♪", ":3"];
    const pokeMessages = [
      "Uy, hello sa'yo! ✨",
      "Poke received! Hehe",
      "Nandito lang ako~",
      "Mukhang gusto mo ng attention ah 😌",
      "Salamat sa pagbisita! 💖",
    ];
    const angryMessages = [
      "Hoy! Dahan-dahan naman 😤",
      "Sabi ko tama na muna! 😠",
      "Pahinga muna kamay mo, please 😾",
    ];

    function getRandomMessage(messages) {
      const availableMessages = messages.filter(
        (message) => message !== lastPokeMessage
      );
      const message =
        availableMessages[Math.floor(Math.random() * availableMessages.length)];
      lastPokeMessage = message;
      return message;
    }

    function showBuddyMessage(message) {
      buddyMessage.textContent = message;
      window.clearTimeout(reactionTimer);
      portfolioBuddy.classList.remove("is-reacting");
      void portfolioBuddy.offsetWidth;
      portfolioBuddy.classList.add("is-reacting");

      reactionTimer = window.setTimeout(() => {
        portfolioBuddy.classList.remove("is-reacting");
      }, 2400);
    }

    function handleBuddyPoke() {
      const now = Date.now();

      if (isAngry) {
        showBuddyMessage(getRandomMessage(angryMessages));
        window.clearTimeout(angryTimer);
        angryTimer = window.setTimeout(() => {
          isAngry = false;
          portfolioBuddy.classList.remove("is-angry");
        }, 3500);
        return;
      }

      pokeTimes = pokeTimes.filter((time) => now - time < 4500);
      pokeTimes.push(now);

      if (pokeTimes.length >= 5) {
        pokeTimes = [];
        isAngry = true;
        portfolioBuddy.classList.add("is-angry");
        showScrollEmote("💢");
        showBuddyMessage(getRandomMessage(angryMessages));
        angryTimer = window.setTimeout(() => {
          isAngry = false;
          portfolioBuddy.classList.remove("is-angry");
        }, 3500);
        return;
      }

      showBuddyMessage(getRandomMessage(pokeMessages));
    }

    function moveBuddyToSide(side) {
      if (side === pendingSide || (side === activeSide && !pendingSide)) return;

      window.clearTimeout(sideChangeTimer);
      pendingSide = side;
      portfolioBuddy.classList.add("is-switching-side");

      sideChangeTimer = window.setTimeout(() => {
        activeSide = side;
        pendingSide = null;
        portfolioBuddy.classList.toggle("is-on-left", side === "left");
        portfolioBuddy.classList.toggle("is-on-right", side === "right");

        window.requestAnimationFrame(() => {
          portfolioBuddy.classList.remove("is-switching-side");
        });
      }, 120);
    }

    function placeBuddyBesidePhoto() {
      const pictureRect = profilePicture
        ? profilePicture.getBoundingClientRect()
        : null;
      const left = pictureRect
        ? Math.min(pictureRect.right - 26, window.innerWidth - 72)
        : window.innerWidth - 80;
      const top = pictureRect
        ? pictureRect.top + pictureRect.height * 0.54 - 37
        : window.innerHeight * 0.3;

      portfolioBuddy.style.left = Math.max(8, left) + "px";
      portfolioBuddy.style.top =
        Math.max(72, Math.min(top, window.innerHeight - 84)) + "px";
      const messageStart = Math.max(8, left) + 64 + 9;
      const messageWidth = Math.max(
        32,
        Math.min(180, window.innerWidth - messageStart - 8)
      );
      portfolioBuddy.style.setProperty(
        "--portfolio-buddy-message-max-width",
        messageWidth + "px"
      );
    }

    function updateBuddyPosition() {
      if (window.scrollY > 140) {
        portfolioBuddy.classList.add("is-docked");
        portfolioBuddy.style.removeProperty("left");
        portfolioBuddy.style.removeProperty("top");
        portfolioBuddy.style.setProperty(
          "--portfolio-buddy-message-max-width",
          Math.max(32, Math.min(180, window.innerWidth - 72)) + "px"
        );
        const segmentLength = Math.max(window.innerHeight * 0.75, 360);
        const segment = Math.floor((window.scrollY - 140) / segmentLength);
        moveBuddyToSide(segment % 2 === 0 ? "right" : "left");
      } else {
        portfolioBuddy.classList.remove("is-docked");
        window.clearTimeout(sideChangeTimer);
        activeSide = "right";
        pendingSide = null;
        portfolioBuddy.classList.remove(
          "is-switching-side",
          "is-on-left"
        );
        portfolioBuddy.classList.add("is-on-right");
        placeBuddyBesidePhoto();
      }
    }

    function showScrollEmote(emote) {
      window.clearTimeout(emoteTimer);
      portfolioBuddy.classList.remove("is-showing-emote");
      void portfolioBuddy.offsetWidth;
      buddyEmote.textContent =
        emote || emotes[emoteIndex++ % emotes.length];
      portfolioBuddy.classList.add("is-showing-emote");

      emoteTimer = window.setTimeout(() => {
        portfolioBuddy.classList.remove("is-showing-emote");
      }, 1000);
    }

    portfolioBuddy.addEventListener("click", handleBuddyPoke);

    updateBuddyPosition();
    portfolioBuddy.classList.add("is-ready");
    window.requestAnimationFrame(() =>
      showBuddyMessage("Hi! Thanks for visiting.")
    );

    window.addEventListener(
      "scroll",
      () => {
        const currentScrollY = window.scrollY;
        updateBuddyPosition();

        if (
          currentScrollY > lastScrollY &&
          currentScrollY > 140 &&
          Date.now() - lastEmoteTime > 1400
        ) {
          showScrollEmote();
          lastEmoteTime = Date.now();
        }

        lastScrollY = currentScrollY;
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      updateBuddyPosition();
    });
  }

  const filterGroup = document.getElementById("certification-filters");
  const certificationTimeline = document.getElementById(
    "certification-timeline"
  );
  const certificationCount = document.getElementById("certification-count");

  if (filterGroup && certificationTimeline) {
    const filterButtons = Array.from(
      filterGroup.querySelectorAll("[data-cert-filter]")
    );
    const timelineItems = Array.from(
      certificationTimeline.querySelectorAll("[data-cert-category]")
    );

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.certFilter;
        const visibleItems = timelineItems.filter(
          (item) =>
            category === "all" || item.dataset.certCategory === category
        );

        timelineItems.forEach((item) => {
          item.hidden = !visibleItems.includes(item);
        });

        filterButtons.forEach((filterButton) => {
          const isActive = filterButton === button;
          filterButton.classList.toggle("is-active", isActive);
          filterButton.setAttribute("aria-pressed", String(isActive));
        });

        if (certificationCount) {
          certificationCount.textContent =
            String(visibleItems.length).padStart(2, "0") + " credentials";
        }
      });
    });

    filterGroup.hidden = false;
  }

  if (!wallet || !spotlight || !inner || !grid || !viewer) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  let lastFocused = null;
  let openTimer = null;
  let isOpen = false;
  let isViewerOpen = false;
  let viewerIndex = 0;
  let viewerReturnFocus = null;
  let galleryScroll = 0;

  const pad = (value) => String(value).padStart(2, "0");

  /* ----------------------------------------------------------
     Build the certificate grid
     ---------------------------------------------------------- */
  const zoomIcon = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round"
      stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7"></circle>
      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      <line x1="11" y1="8" x2="11" y2="14"></line>
      <line x1="8" y1="11" x2="14" y2="11"></line>
    </svg>`;

  certificates.forEach((cert, index) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "cert-tile";
    tile.style.setProperty("--i", index);
    tile.dataset.index = String(index);
    tile.setAttribute("aria-label", "View " + cert.title + " certificate");
    tile.innerHTML = `
      <span class="cert-tile-thumb">
        <img alt="" loading="lazy" />
        <span class="cert-tile-kind"></span>
        <span class="cert-tile-zoom" aria-hidden="true">${zoomIcon}</span>
      </span>
      <span class="cert-tile-body">
        <span class="cert-tile-issuer"></span>
        <span class="cert-tile-title"></span>
        <span class="cert-tile-date"></span>
      </span>`;

    tile.querySelector("img").src = cert.src;
    tile.querySelector(".cert-tile-kind").textContent = cert.kind;
    tile.querySelector(".cert-tile-issuer").textContent = cert.issuer;
    tile.querySelector(".cert-tile-title").textContent = cert.title;
    tile.querySelector(".cert-tile-date").textContent = cert.date;

    grid.appendChild(tile);
  });

  const placeholder = document.createElement("div");
  placeholder.className = "cert-placeholder";
  placeholder.setAttribute("aria-hidden", "true");
  placeholder.innerHTML = `
    <span class="cert-placeholder-icon">+</span>
    <span class="cert-placeholder-title">Always learning</span>
    <span class="cert-placeholder-text">More credentials on the way.</span>`;
  grid.appendChild(placeholder);

  const tiles = Array.from(grid.querySelectorAll(".cert-tile"));

  /* ----------------------------------------------------------
     Spotlight
     ---------------------------------------------------------- */
  function openSpotlight() {
    if (isOpen) return;

    lastFocused = wallet;
    isOpen = true;
    wallet.classList.add("is-opening");
    wallet.setAttribute("aria-expanded", "true");

    const delay = reduceMotion ? 0 : 280;
    openTimer = window.setTimeout(() => {
      openTimer = null;
      spotlight.hidden = false;
      spotlight.scrollTop = 0;
      document.body.classList.add("spotlight-open");

      // Replay the staggered entrance each time the wallet opens.
      tiles.forEach((tile) => {
        tile.style.animation = "none";
        void tile.offsetWidth;
        tile.style.animation = "";
      });

      closeBtn.focus();
    }, delay);
  }

  function closeSpotlight() {
    if (!isOpen) return;

    if (isViewerOpen) closeViewer(false);

    isOpen = false;

    if (openTimer) {
      window.clearTimeout(openTimer);
      openTimer = null;
    }

    spotlight.hidden = true;
    document.body.classList.remove("spotlight-open");
    wallet.classList.remove("is-opening");
    wallet.setAttribute("aria-expanded", "false");

    const focusTarget =
      lastFocused && lastFocused !== document.body ? lastFocused : wallet;
    focusTarget.focus();
    lastFocused = null;
  }

  /* ----------------------------------------------------------
     Full-size viewer
     ---------------------------------------------------------- */
  function showViewerAt(index) {
    viewerIndex = (index + certificates.length) % certificates.length;
    const cert = certificates[viewerIndex];
    const total = pad(certificates.length);

    viewerImg.src = cert.src;
    viewerImg.alt = cert.alt;
    viewerCount.textContent = pad(viewerIndex + 1) + " / " + total;
    viewerIssuer.textContent = cert.issuer + " · " + cert.date;
    viewerTitle.textContent = cert.title;
    viewerMeta.textContent = cert.meta;
    viewerLink.href = cert.src;

    // Preload the neighbouring certificates for instant navigation.
    [viewerIndex + 1, viewerIndex - 1].forEach((neighbour) => {
      const next = certificates[(neighbour + certificates.length) % certificates.length];
      const img = new Image();
      img.src = next.src;
    });
  }

  function openViewer(index, trigger) {
    viewerReturnFocus = trigger || document.activeElement;
    galleryScroll = spotlight.scrollTop;
    showViewerAt(index);

    viewer.hidden = false;
    isViewerOpen = true;
    spotlight.classList.add("viewer-open");
    inner.inert = true;
    inner.setAttribute("aria-hidden", "true");

    viewerClose.focus();
  }

  function closeViewer(restoreFocus = true) {
    if (!isViewerOpen) return;

    isViewerOpen = false;
    viewer.hidden = true;
    spotlight.classList.remove("viewer-open");
    spotlight.scrollTop = galleryScroll;
    viewerImg.removeAttribute("src");
    viewerImg.alt = "";

    inner.inert = false;
    inner.removeAttribute("aria-hidden");

    if (restoreFocus && viewerReturnFocus) {
      viewerReturnFocus.focus();
    }
    viewerReturnFocus = null;
  }

  /* ----------------------------------------------------------
     Events
     ---------------------------------------------------------- */
  wallet.addEventListener("click", openSpotlight);

  spotlight.addEventListener("click", (event) => {
    if (event.target.closest("[data-cert-close]")) {
      closeSpotlight();
      return;
    }

    const tile = event.target.closest(".cert-tile");
    if (tile && !isViewerOpen) {
      openViewer(Number(tile.dataset.index), tile);
    }
  });

  viewerClose.addEventListener("click", () => closeViewer());
  viewerPrev.addEventListener("click", () => showViewerAt(viewerIndex - 1));
  viewerNext.addEventListener("click", () => showViewerAt(viewerIndex + 1));

  // Clicking the empty space around the enlarged certificate returns to
  // the gallery, the same way the spotlight backdrop does.
  viewer.addEventListener("click", (event) => {
    const target = event.target;
    if (
      target === viewer ||
      target.classList.contains("cert-viewer-stage") ||
      target.classList.contains("cert-viewer-figure")
    ) {
      closeViewer();
    }
  });

  function trapFocus(event, container) {
    if (event.key !== "Tab") return;

    const focusables = Array.from(
      container.querySelectorAll(
        'button, [href], [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.disabled && el.offsetParent !== null);

    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("keydown", (event) => {
    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      if (isViewerOpen) {
        closeViewer();
      } else {
        closeSpotlight();
      }
      return;
    }

    if (isViewerOpen) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        showViewerAt(viewerIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showViewerAt(viewerIndex - 1);
      }
      trapFocus(event, viewer);
    } else {
      trapFocus(event, inner);
    }
  });

  /* ----------------------------------------------------------
     Access card / credential wallet switcher
     ---------------------------------------------------------- */
  const carousel = document.getElementById("card-carousel");

  if (carousel) {
    const viewport = document.getElementById("card-carousel-viewport");
    const track = document.getElementById("card-carousel-track");
    const slides = track ? Array.from(track.children) : [];
    const dots = Array.from(
      document.querySelectorAll("#card-carousel-dots .card-dot")
    );
    const prevButton = document.getElementById("card-prev");
    const nextButton = document.getElementById("card-next");

    if (viewport && track && slides.length > 1) {
      let activeIndex = 0;
      let isDragging = false;
      let hasPointerCapture = false;
      let suppressClick = false;
      let startX = 0;
      let startY = 0;
      let deltaX = 0;
      let swipeThreshold = 50;

      function goToSlide(nextIndex, animate = true) {
        activeIndex =
          ((nextIndex % slides.length) + slides.length) % slides.length;

        if (!animate) {
          track.style.transition = "none";
        }

        track.style.transform = `translateX(-${activeIndex * 100}%)`;

        if (!animate) {
          void track.offsetWidth;
          track.style.transition = "";
        }

        slides.forEach((slide, index) => {
          const active = index === activeIndex;
          slide.classList.toggle("is-active", active);
          slide.toggleAttribute("inert", !active);
          slide.setAttribute("aria-hidden", String(!active));
        });

        dots.forEach((dot, index) => {
          const active = index === activeIndex;
          dot.classList.toggle("is-active", active);
          if (active) {
            dot.setAttribute("aria-current", "true");
          } else {
            dot.removeAttribute("aria-current");
          }
        });
      }

      function finishDrag(event) {
        if (!isDragging) return;

        isDragging = false;
        track.classList.remove("is-dragging");

        if (deltaX < -swipeThreshold) {
          goToSlide(activeIndex + 1);
        } else if (deltaX > swipeThreshold) {
          goToSlide(activeIndex - 1);
        } else {
          goToSlide(activeIndex);
        }

        if (
          hasPointerCapture &&
          event &&
          viewport.hasPointerCapture &&
          viewport.hasPointerCapture(event.pointerId)
        ) {
          viewport.releasePointerCapture(event.pointerId);
        }

        hasPointerCapture = false;
      }

      prevButton?.addEventListener("click", () =>
        goToSlide(activeIndex - 1)
      );
      nextButton?.addEventListener("click", () =>
        goToSlide(activeIndex + 1)
      );

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => goToSlide(index));
      });

      viewport.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;

        isDragging = true;
        hasPointerCapture = false;
        suppressClick = false;
        startX = event.clientX;
        startY = event.clientY;
        deltaX = 0;
        swipeThreshold = Math.min(60, Math.max(36, viewport.clientWidth * 0.16));
        track.classList.add("is-dragging");
      });

      viewport.addEventListener("pointermove", (event) => {
        if (!isDragging) return;

        const moveX = event.clientX - startX;
        const moveY = event.clientY - startY;

        if (Math.abs(moveX) < 8 && Math.abs(moveY) < 8) return;

        // Let vertical gestures scroll the page instead of moving the card.
        if (Math.abs(moveY) > Math.abs(moveX)) return;

        deltaX = moveX;

        if (Math.abs(deltaX) > 10) {
          suppressClick = true;
        }

        // Capture only after a horizontal gesture has started. Capturing on
        // pointerdown would retarget a simple tap's click and break the wallet.
        if (!hasPointerCapture) {
          try {
            viewport.setPointerCapture(event.pointerId);
            hasPointerCapture = true;
          } catch (error) {
            // Pointer capture is unavailable in some browsers.
          }
        }

        track.style.transform = `translateX(calc(-${
          activeIndex * 100
        }% + ${deltaX}px))`;
      });

      viewport.addEventListener("pointerup", finishDrag);
      viewport.addEventListener("pointercancel", finishDrag);

      // A swipe must not count as a tap on the wallet.
      viewport.addEventListener(
        "click",
        (event) => {
          if (!suppressClick) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick = false;
        },
        true
      );

      // Tapping the access card is a shortcut to the wallet.
      slides[0].addEventListener("click", (event) => {
        if (event.target.closest("a, button")) return;
        goToSlide(1);
      });

      goToSlide(0, false);
    }
  }
});
