document.addEventListener("DOMContentLoaded", () => {
  const cover = document.getElementById("cover");
  const yearButtons = document.querySelectorAll(".year-pill");
  const yearPages = document.querySelectorAll(".year-page");
  const backButtons = document.querySelectorAll(".back-to-cover");

  const dayModal = document.getElementById("day-modal");
  const modalDate = dayModal.querySelector(".modal-date");
  const modalTitle = dayModal.querySelector(".modal-title");
  const modalText = dayModal.querySelector(".modal-text");
  const modalClose = dayModal.querySelector(".modal-close");
  const modalMedia = dayModal.querySelector(".modal-media");

  const MONTH_NAMES = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const WEEKDAY_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

  // Build internal map of events from EVENTS_CONFIG (defined in events-config.js)
  const events = {
    2022: {},
    2023: {},
    2024: {},
    2025: {},
    2026: {},
  };

  if (typeof EVENTS_CONFIG !== "undefined" && Array.isArray(EVENTS_CONFIG)) {
    EVENTS_CONFIG.forEach((entry) => {
      if (!entry || !entry.date) return;
      const year = parseInt(entry.date.slice(0, 4), 10);
      if (!events[year]) return; // ignore years outside 2022–2026
      events[year][entry.date] = {
        title: entry.title || "What happened on this day?",
        text:
          entry.text ||
          "You can write about this day here later – what you did, how you felt, or any tiny moment that mattered.",
        mediaType: entry.mediaType,
        mediaSrc: entry.mediaSrc,
      };
    });
  }

  function extractDriveFileId(value) {
    if (!value || typeof value !== "string") return "";
    const trimmed = value.trim();
    const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match) return match[1];
    if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;
    return trimmed;
  }

  function resolveMediaUrl(mediaSrc, mediaType) {
    if (!mediaSrc) return mediaSrc;
    if (typeof USE_GOOGLE_DRIVE_ASSETS === "undefined" || !USE_GOOGLE_DRIVE_ASSETS || typeof DRIVE_FILE_IDS === "undefined") {
      return mediaSrc;
    }
    if (!mediaSrc.toLowerCase().startsWith("assets/")) return mediaSrc;
    const filename = mediaSrc.replace(/^[^/]*\//, "");
    let rawId = DRIVE_FILE_IDS[filename];
    if (rawId == null || rawId === "") {
      const lower = filename.toLowerCase();
      for (const [key, val] of Object.entries(DRIVE_FILE_IDS)) {
        if (key.toLowerCase() === lower && val) {
          rawId = val;
          break;
        }
      }
    }
    const id = extractDriveFileId(rawId);
    if (!id) return mediaSrc;
    if (mediaType === "video") {
      return "https://drive.google.com/file/d/" + id + "/preview";
    }
    if (filename.toLowerCase().endsWith(".heic")) {
      return "https://drive.google.com/uc?export=download&id=" + id + "&confirm=t";
    }
    return "https://drive.google.com/thumbnail?id=" + id + "&sz=w2000";
  }

  function getDriveThumbnailUrl(mediaSrc) {
    if (!mediaSrc || !mediaSrc.toLowerCase().startsWith("assets/") || typeof DRIVE_FILE_IDS === "undefined") return null;
    const filename = mediaSrc.replace(/^[^/]*\//, "");
    let rawId = DRIVE_FILE_IDS[filename];
    if (rawId == null || rawId === "") {
      const lower = filename.toLowerCase();
      for (const [key, val] of Object.entries(DRIVE_FILE_IDS)) {
        if (key.toLowerCase() === lower && val) { rawId = val; break; }
      }
    }
    const id = extractDriveFileId(rawId);
    return id ? "https://drive.google.com/thumbnail?id=" + id + "&sz=w2000" : null;
  }

  function showCover() {
    cover.classList.add("active");
    yearPages.forEach((page) => page.classList.remove("active"));
  }

  function showYear(year) {
    cover.classList.remove("active");
    yearPages.forEach((page) => {
      if (page.dataset.yearPage === String(year)) {
        page.classList.add("active");
      } else {
        page.classList.remove("active");
      }
    });
  }

  yearButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const year = btn.dataset.year;
      showYear(year);
    });
  });

  backButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      showCover();
    });
  });

  function openDayModal(dateString, year, monthIndex, dayNumber) {
    const prettyDate = new Date(year, monthIndex, dayNumber).toLocaleDateString(
      undefined,
      { year: "numeric", month: "long", day: "numeric" }
    );

    modalDate.textContent = prettyDate;

    const evt = events[year] && events[year][dateString] ? events[year][dateString] : null;

    modalTitle.textContent =
      (evt && evt.title) || "What happened on this day?";

    const text =
      (evt && evt.text) ||
      "You can write about this day here later – what you did, how you felt, or any tiny moment that mattered.";
    modalText.textContent = text;

    // Show "Open a special question" only on February 12th
    const valentineCta = document.getElementById("modal-valentine-cta");
    if (valentineCta) {
      if (monthIndex === 1 && dayNumber === 12) {
        valentineCta.classList.remove("hidden");
      } else {
        valentineCta.classList.add("hidden");
      }
    }

    // Clear previous media
    modalMedia.innerHTML = "";

    if (evt && evt.mediaType && evt.mediaSrc) {
      const src = resolveMediaUrl(evt.mediaSrc, evt.mediaType);
      if (evt.mediaType === "image") {
        const img = document.createElement("img");
        img.alt = evt.title || "Day photo";
        const isHeic = /\.heic$/i.test(evt.mediaSrc);

        if (isHeic && typeof heic2any === "function") {
          img.classList.add("modal-media-loading");
          modalMedia.appendChild(img);
          (async () => {
            try {
              const res = await fetch(src, { referrerPolicy: "no-referrer" });
              const blob = await res.blob();
              const converted = await heic2any({ blob, toType: "image/jpeg", quality: 0.92 });
              const outBlob = Array.isArray(converted) ? converted[0] : converted;
              const url = URL.createObjectURL(outBlob);
              if (currentHeicObjectUrl) URL.revokeObjectURL(currentHeicObjectUrl);
              currentHeicObjectUrl = url;
              img.src = url;
              img.classList.add("heic-rotated");
              img.classList.remove("modal-media-loading");
            } catch (err) {
              const thumbSrc = getDriveThumbnailUrl(evt.mediaSrc);
              if (thumbSrc) {
                img.src = thumbSrc;
                img.referrerPolicy = "no-referrer";
                img.classList.add("heic-rotated");
              } else {
                img.alt = "Could not load image";
              }
              img.classList.remove("modal-media-loading");
            }
          })();
        } else {
          img.src = src;
          if (src.includes("drive.google.com")) img.referrerPolicy = "no-referrer";
          modalMedia.appendChild(img);
        }
      } else if (evt.mediaType === "video") {
        if (src.includes("drive.google.com") && src.includes("/preview")) {
          const iframe = document.createElement("iframe");
          iframe.src = src;
          iframe.setAttribute("allow", "autoplay");
          iframe.title = evt.title || "Video";
          iframe.className = "modal-media-iframe";
          modalMedia.appendChild(iframe);
        } else {
          const video = document.createElement("video");
          video.src = src;
          video.controls = true;
          modalMedia.appendChild(video);
        }
      }
    }

    dayModal.classList.remove("hidden");
  }

  let currentHeicObjectUrl = null;

  function closeDayModal() {
    if (currentHeicObjectUrl) {
      URL.revokeObjectURL(currentHeicObjectUrl);
      currentHeicObjectUrl = null;
    }
    dayModal.classList.add("hidden");
  }

  modalClose.addEventListener("click", closeDayModal);

  dayModal.addEventListener("click", (e) => {
    if (e.target === dayModal || e.target.classList.contains("modal-backdrop")) {
      closeDayModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDayModal();
      closeValentineModal();
    }
  });

  // Valentine modal (Feb 12 special)
  const valentineModal = document.getElementById("valentine-modal");
  const valentineQuestionState = document.getElementById("valentine-question-state");
  const valentineSuccessState = document.getElementById("valentine-success-state");
  const valentineRibbons = document.getElementById("valentine-ribbons");
  const valentineNoWrapper = document.getElementById("valentine-no-wrapper");
  const valentineNoBtn = document.getElementById("valentine-no-btn");

  function openValentineModal() {
    valentineQuestionState.classList.remove("hidden");
    valentineSuccessState.classList.add("hidden");
    valentineRibbons.classList.remove("valentine-ribbons-visible");
    valentineNoBtn.style.left = "";
    valentineNoBtn.style.top = "";
    valentineModal.classList.remove("hidden");
  }

  function closeValentineModal() {
    valentineModal.classList.add("hidden");
  }

  document.getElementById("modal-valentine-cta")?.querySelector(".valentine-cta-button")?.addEventListener("click", () => {
    openValentineModal();
  });

  valentineModal.addEventListener("click", (e) => {
    if (e.target === valentineModal || e.target.classList.contains("valentine-backdrop")) {
      closeValentineModal();
    }
  });

  valentineNoBtn.addEventListener("mouseenter", () => {
    const wrapper = valentineNoWrapper.getBoundingClientRect();
    const btn = valentineNoBtn.getBoundingClientRect();
    const maxX = wrapper.width - btn.width;
    const maxY = wrapper.height - btn.height;
    const left = Math.random() * Math.max(0, maxX);
    const top = Math.random() * Math.max(0, maxY);
    valentineNoBtn.style.left = `${left}px`;
    valentineNoBtn.style.top = `${top}px`;
  });

  document.querySelector(".valentine-yes-btn")?.addEventListener("click", () => {
    valentineQuestionState.classList.add("hidden");
    valentineSuccessState.classList.remove("hidden");
    valentineRibbons.classList.add("valentine-ribbons-visible");
    setTimeout(() => {
      valentineRibbons.classList.remove("valentine-ribbons-visible");
    }, 5000);
  });

  function monthHasEntries(year, monthIndex) {
    const monthStr = String(monthIndex + 1).padStart(2, "0");
    const prefix = `${year}-${monthStr}-`;
    return Object.keys(events[year] || {}).some((key) => key.startsWith(prefix));
  }

  function buildYearCalendars() {
    const calendarContainers = document.querySelectorAll(".calendar-year");

    calendarContainers.forEach((container) => {
      const year = parseInt(container.dataset.calendarYear, 10);

      MONTH_NAMES.forEach((monthName, monthIndex) => {
        if (!monthHasEntries(year, monthIndex)) return;

        const monthCard = document.createElement("div");
        monthCard.className = "month-card";

        const header = document.createElement("div");
        header.className = "month-header";

        const titleEl = document.createElement("div");
        titleEl.className = "month-name";
        titleEl.textContent = monthName;

        const yearLabel = document.createElement("div");
        yearLabel.className = "month-year-label";
        yearLabel.textContent = year;

        header.appendChild(titleEl);
        header.appendChild(yearLabel);

        const weekdaysRow = document.createElement("div");
        weekdaysRow.className = "weekdays";
        WEEKDAY_SHORT.forEach((d) => {
          const w = document.createElement("div");
          w.className = "weekday";
          w.textContent = d;
          weekdaysRow.appendChild(w);
        });

        const daysGrid = document.createElement("div");
        daysGrid.className = "days-grid";

        const firstDay = new Date(year, monthIndex, 1).getDay();
        const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

        // Empty cells before first day
        for (let i = 0; i < firstDay; i++) {
          const cell = document.createElement("div");
          cell.className = "day-cell";
          const span = document.createElement("span");
          span.className = "day-button empty";
          cell.appendChild(span);
          daysGrid.appendChild(cell);
        }

        // Actual days: only entry days are clickable
        for (let day = 1; day <= daysInMonth; day++) {
          const cell = document.createElement("div");
          cell.className = "day-cell";

          const monthString = String(monthIndex + 1).padStart(2, "0");
          const dayString = String(day).padStart(2, "0");
          const dateKey = `${year}-${monthString}-${dayString}`;
          const hasEntry = events[year] && events[year][dateKey];

          if (hasEntry) {
            const btn = document.createElement("button");
            btn.className = "day-button has-entry";
            btn.textContent = day;
            btn.addEventListener("click", () => {
              openDayModal(dateKey, year, monthIndex, day);
            });
            cell.appendChild(btn);
          } else {
            const span = document.createElement("span");
            span.className = "day-button day-button-no-entry";
            span.textContent = day;
            cell.appendChild(span);
          }

          daysGrid.appendChild(cell);
        }

        monthCard.appendChild(header);
        monthCard.appendChild(weekdaysRow);
        monthCard.appendChild(daysGrid);
        container.appendChild(monthCard);
      });
    });
  }

  buildYearCalendars();

  // Cursor-following hearts
  let lastHeartTime = 0;
  document.addEventListener("pointermove", (event) => {
    const now = Date.now();
    if (now - lastHeartTime < 80) return;
    lastHeartTime = now;

    const heart = document.createElement("span");
    heart.className = "cursor-heart";

    const size = 14 + Math.random() * 10;
    heart.style.setProperty("--heart-size", `${size}px`);

    const x = event.clientX;
    const y = event.clientY;
    heart.style.left = `${x}px`;
    heart.style.top = `${y}px`;

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1700);
  });
});

