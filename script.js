(() => {
  const PROJECTS = [
    // GIS MAPS (4)
    {
      id: "allegheny-hydrology",
      category: "gis-maps",
      categoryLabel: "GIS MAPS",
      meta: "HYDROLOGY & MUNICIPAL CHOROPLETH · PENNSYLVANIA",
      title: "Allegheny County Municipalities & Hydrology",
      summary:
        "County-wide GIS map overlaying Allegheny County impervious surface percentages by municipality alongside major rivers, streams, and labeled municipal boundaries.",
      highlights: [
        "Symbolizes municipal impervious surface across four classed bins (≤13.29% to ≤66.28%).",
        "Overlays detailed stream and river hydrology against named boroughs and townships.",
        "Includes 0–8 Miles scale bar, north arrow, and Esri/HERE/OpenStreetMap basemap context."
      ],
      tags: ["Choropleth Mapping", "Hydrology", "Impervious Surface", "Municipal GIS"],
      preview: "assets/previews/allegheny-hydrology.png",
      pdf: "GIS Maps/Allegheny County, PA Municipalities and Hydrology.pdf"
    },
    {
      id: "chiricahua-monument",
      category: "gis-maps",
      categoryLabel: "GIS MAPS",
      meta: "TOPOGRAPHIC CARTOGRAPHY · ARIZONA",
      title: "Chiricahua National Monument Topographic Map",
      summary:
        "Topographic basemap of Chiricahua National Monument combining a 30% transparent Digital Elevation Model (DEM) over hillshade and curvature layers across a green-to-brown elevation gradient.",
      highlights: [
        "Displays labeled contour intervals (1600–2100), mountain peaks (Sugarloaf Mountain, Riggs Mountain, Garfield Peak), springs, and canyons.",
        "Blends elevation, hillshade, and curvature layers to communicate terrain roughness, slope, and relief.",
        "Includes 0–2 Miles scale bar, north arrow, numbered trail/feature markers, and Esri/USGS/USDA imagery credit."
      ],
      tags: ["ArcGIS Pro", "DEM & Hillshade", "Terrain Curvature", "Topography"],
      preview: "assets/previews/chiricahua-monument.png",
      pdf: "GIS Maps/Chiricahua National Monument GIS Map.pdf"
    },
    {
      id: "sierra-nevada-terrains",
      category: "gis-maps",
      categoryLabel: "GIS MAPS",
      meta: "MULTI-PANEL TERRAIN COMPARISON · 1:70,000",
      title: "Sierra Nevada Terrain Basemap Design",
      summary:
        "Seven-panel comparative terrain visualization layout at 1:70,000 scale testing different cartographic layer combinations across the Sierra Nevada region.",
      highlights: [
        "Compares Elevation + Hillshade, Contours + Hillshade, Contours + Classed Elevation, and Hillshade + Labeled Contours.",
        "Also evaluates Hillshade + Curvature, Elevation + Hillshade + Curvature, and Elevation + Curvature.",
        "Demonstrates how color ramps and shading layers affect landform readability at identical map scale."
      ],
      tags: ["ArcGIS Pro", "1:70,000 Scale", "DEM & Contours", "Cartographic Design"],
      preview: "assets/previews/sierra-nevada-terrains.png",
      pdf: "GIS Maps/Sierra Nevada Terrains.pdf"
    },
    {
      id: "virginia-education",
      category: "gis-maps",
      categoryLabel: "GIS MAPS",
      meta: "DEMOGRAPHIC SMALL MULTIPLES · VIRGINIA",
      title: "Virginia Educational Attainment by Gender",
      summary:
        "2×2 small-multiples county choropleth series comparing Virginia male and female educational attainment across no-diploma (grades 9–12) and bachelor's degree categories.",
      highlights: [
        "Uses a standardized five-class sequential ramp (≤5%, 6–10%, 11–15%, 16–25%, 26–38%) across all four panels.",
        "Enables direct visual comparison across urban, suburban, and rural Virginia counties.",
        "Formatted with 0–100 Miles scale bar, north arrow, and balanced legend hierarchy."
      ],
      tags: ["Demographic Analysis", "Small Multiples", "County Choropleth", "Cartography"],
      preview: "assets/previews/virginia-education.png",
      pdf: "GIS Maps/Virginia Educational Attainment.pdf"
    },

    // REMOTE SENSING (3)
    {
      id: "ndvi-vegetation",
      category: "remote-sensing",
      categoryLabel: "REMOTE SENSING",
      meta: "GEOG 362 LAB 1 · QGIS & CRS ANALYSIS · 2019",
      title: "NDVI Vegetation Index & Projection Distortion",
      summary:
        "QGIS workflow visualizing 1-month NASA Terra/MODIS Normalized Difference Vegetation Index (July 2019) and GEBCO bathymetric coastlines across geographic and projected coordinate systems.",
      highlights: [
        "Processed NEO GeoTIFF vegetation index rasters (-0.1 to 0.9 Leaf Area Index scale) in QGIS.",
        "Compared spatial representation between EPSG:4326 (WGS 84 Geographic) and EPSG:32028 (NAD27 / Pennsylvania North Projected).",
        "Integrated GEBCO 30 arc-second bathymetric elevation rasters with Natural Earth 10m coastlines (with Marc-Anthony Di Placido)."
      ],
      tags: ["QGIS", "Terra/MODIS NDVI", "EPSG Projections", "GEBCO Bathymetry"],
      preview: "assets/previews/ndvi-vegetation.png",
      pdf: "Remote Sensing & Image Analysis/NDVI Vegetation Index (QGIS).pdf"
    },
    {
      id: "oceanic-cbofs-modis",
      category: "remote-sensing",
      categoryLabel: "REMOTE SENSING",
      meta: "GEOG 362 LAB 7 · CHESAPEAKE BAY · 2019",
      title: "Oceanic Observation: CBOFS, MODIS SST & Buoy Data",
      summary:
        "Multi-source sea surface temperature (SST) analysis in RStudio comparing NOAA Chesapeake Bay Operational Forecast System (CBOFS) models, MODIS satellite rasters, and National Data Buoy Center observations.",
      highlights: [
        "Mapped Chesapeake Bay SST gradients using ColorBrewer palettes across CBOFS (approx. 12–32 °C) and MODIS (22.5–30 °C).",
        "Extracted 2016 and 2018 seasonal SST time-series at the Thomas Point buoy location to evaluate satellite smoothing versus in-situ buoy variability.",
        "Co-authored with Marc-Anthony DiPlacido at Penn State Department of Geography."
      ],
      tags: ["RStudio", "MODIS SST", "NOAA CBOFS", "Buoy Time-Series"],
      preview: "assets/previews/oceanic-cbofs-modis.png",
      pdf: "Remote Sensing & Image Analysis/Oceanic Observation - CBOFS, MODIS, & Buoy Data.pdf"
    },
    {
      id: "blackbody-multilayer",
      category: "remote-sensing",
      categoryLabel: "REMOTE SENSING",
      meta: "GEOG 362 LAB 2 · R PROGRAMMING · 2019",
      title: "Blackbody Radiation, Color Theory & RGB Composites",
      summary:
        "RStudio remote sensing lab modeling blackbody spectral curves, evaluating ColorBrewer and 180-degree complementary color schemes, and aligning multi-band Prokudin-Gorskii glass plates.",
      highlights: [
        "Analyzed electromagnetic spectrum ratios across 0.4–0.7 micron visible bounds and Planck intensity shifts across temperatures (2,800 K to 10,000 K).",
        "Tested complementary hex schemes and ColorBrewer palettes on irrigated agriculture imagery to sharpen feature contrast.",
        "Assembled grayscale RGB filter plates from the Library of Congress Prokudin-Gorskii Collection using Monte Carlo and manual shift alignment."
      ],
      tags: ["RStudio", "ColorBrewer", "RGB Alignment", "EM Spectrum"],
      preview: "assets/previews/blackbody-multilayer.png",
      pdf: "Remote Sensing & Image Analysis/Blackbody Radiation, Color Theory, Multi-Layered Images.pdf"
    },

    // RESEARCH & ANALYSIS (4)
    {
      id: "jakarta-flood-poster",
      category: "research-analysis",
      categoryLabel: "RESEARCH & ANALYSIS",
      meta: "RESEARCH POSTER · PENN STATE GEOGRAPHY · 2019",
      title: "Climate Change & April 2019 Jakarta Flooding Analysis",
      summary:
        "Research poster combining MODIS-Aqua sea surface temperature deltas, multi-year DEM subsidence comparisons, Landsat 8 NIR water reflectance, and QGIS urban infrastructure risk evaluation.",
      highlights: [
        "Compared April 2008 vs. April 2018 MODIS-Aqua SST via NASA Giovanni, documenting +1 °C warming near Jakarta and +2 °C+ in surrounding waters.",
        "Evaluated USGS 1997 vs. 2010 DEM hillshades in ArcGIS Pro and Landsat 8 Band 5 NIR imagery in RStudio.",
        "Analyzed OpenStreetMap waterways and buildings in QGIS, estimating 160,000–250,000+ structures at flood risk ($2B–$4B+ potential damage). Co-authored with M. Di Placido & I. Kennedy."
      ],
      tags: ["ArcGIS Pro & QGIS", "MODIS-Aqua SST", "Landsat 8 NIR", "Research Poster"],
      preview: "assets/previews/jakarta-flood-poster.png",
      pdf: "Research Reports/Climate Change Analysis of Jakarta, Indonesia POSTER.pdf"
    },
    {
      id: "pa-fracking-voter-shifts",
      category: "research-analysis",
      categoryLabel: "RESEARCH & ANALYSIS",
      meta: "SPATIAL ANALYSIS & AUTOCORRELATION · MAY 2020",
      title: "PA Fracking Sites & 2012–2016 Presidential Voter Shifts",
      summary:
        "Statewide GIS and spatial statistical investigation across all 67 Pennsylvania counties examining whether hydraulic fracking facility density correlated with county-level presidential vote shifts from 2012 to 2016.",
      highlights: [
        "Mapped 2011 fracking facilities, computed geographic mean center, and calculated county Democratic margin shifts (DemLoss field) in ArcGIS Pro.",
        "Ran Global Moran's I spatial autocorrelation (KNN = 4) in GeoDa on 206,692+ 2020 drilling locations, finding strong clustering (Moran's I = 0.992, p = 0.01).",
        "Observed only two counties (Fayette and Greene) in both the Top 10 fracking counties and Top 10 Republican-shift counties."
      ],
      tags: ["ArcGIS Pro", "GeoDa", "Moran's I (0.992)", "Political Geography"],
      preview: "assets/previews/pa-fracking-voter-shifts.png",
      pdf: "Research Reports/PA Fracking Sites and Voter Shifts (Spatial Analysis) 2.pdf"
    },
    {
      id: "lycoming-fracking-report",
      category: "research-analysis",
      categoryLabel: "RESEARCH & ANALYSIS",
      meta: "58-PAGE POLICY REPORT · GEOTECH 2019",
      title: "Marcellus Shale Hydraulic Fracking in Lycoming County, PA",
      summary:
        "Comprehensive economic, environmental, and human health assessment prepared with GeoTech 2019 for Lycoming County Government and Pennsylvania Trout Unlimited.",
      highlights: [
        "Evaluated boom-and-bust employment (peaking at ~1,899 direct jobs and $165M wages in 2014) and Act 13 impact fee returns (0.33% effective local tax rate).",
        "Assessed threats across five county watersheds (Pine, Larrys, Lycoming, Loyalsock, Muncy Creeks), 600+ violations (2009–2011), culvert barriers, and USGS groundwater tests.",
        "Delivered six actionable policy recommendations balancing local watershed conservation, regulatory oversight, and fiscal diversification."
      ],
      tags: ["Policy Analysis", "Watershed GIS", "BLS & Act 13 Data", "58-Page Report"],
      preview: "assets/previews/lycoming-fracking-report.png",
      pdf: "Research Reports/Impacts of Marcellus Shale Hydraulic Fracking in Lycoming County, PA.pdf"
    },
    {
      id: "spatial-cognition-space",
      category: "research-analysis",
      categoryLabel: "RESEARCH & ANALYSIS",
      meta: "22-PAGE RESEARCH PAPER · PENN STATE · 2019",
      title: "Spatial Cognition Influences in Space Exploration & Travel",
      summary:
        "Interdisciplinary research paper examining how human spatial cognition and geographic reasoning shape astronomical discovery, planetary remote sensing, mission planning, and space exploration.",
      highlights: [
        "Connects evolutionary and cognitive spatial theory to early celestial navigation and geocentric-to-heliocentric scientific shifts.",
        "Examines modern remote sensing of planetary surfaces (including Mars Valles Marineris terrain and slope analysis) alongside Mars orbital transfer calculations.",
        "Synthesizes technical and cognitive challenges in planetary defense, relativistic travel constraints, and long-horizon exploration."
      ],
      tags: ["Spatial Cognition", "Planetary Geography", "Science Writing", "22-Page Paper"],
      preview: "assets/previews/spatial-cognition-space.png",
      pdf: "Research Reports/Spatial Cognition in Space Exploration.pdf"
    }
  ];

  const CATEGORY_GRIDS = {
    "gis-maps": document.querySelector('[data-grid="gis-maps"]'),
    "remote-sensing": document.querySelector('[data-grid="remote-sensing"]'),
    "research-analysis": document.querySelector('[data-grid="research-analysis"]')
  };

  function encodeRelPath(path) {
    return path
      .split("/")
      .map((part) => encodeURIComponent(part))
      .join("/");
  }

  function createCard(project, index) {
    const pdfHref = encodeRelPath(project.pdf);
    const card = document.createElement("article");
    card.className = "project-card";

    card.innerHTML = `
      <div class="card-preview" role="button" tabindex="0" data-open-index="${index}" aria-label="Preview ${project.title}">
        <img src="${encodeRelPath(project.preview)}" alt="${project.title} preview" loading="lazy" />
        <span class="preview-overlay">Inspect Plate &nearr;</span>
      </div>
      <div class="card-body">
        <h4 class="card-title">${project.title}</h4>
        <p class="card-desc">${project.summary}</p>
        <ul class="card-tags">
          ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
        </ul>
        <div class="card-actions">
          <button type="button" class="btn btn-secondary btn-sm card-btn" data-open-index="${index}">
            Details &amp; Preview
          </button>
          <a href="${pdfHref}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm card-btn">
            Open PDF &nearr;
          </a>
        </div>
      </div>
    `;
    return card;
  }

  PROJECTS.forEach((project, idx) => {
    const grid = CATEGORY_GRIDS[project.category];
    if (grid) {
      grid.appendChild(createCard(project, idx));
    }
  });

  // Navigation toggle (mobile)
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    primaryNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Category filter pills
  const filterButtons = document.querySelectorAll(".filter-pill");
  const subsections = document.querySelectorAll(".project-subsection");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      subsections.forEach((sec) => {
        const show = target === "all" || sec.dataset.category === target;
        sec.hidden = !show;
      });
    });
  });

  // Modal viewer
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalCategory = document.getElementById("modal-category");
  const modalImg = document.getElementById("modal-img");
  const modalIframe = document.getElementById("modal-iframe");
  const modalOpenPdf = document.getElementById("modal-open-pdf");
  const modalDesc = document.getElementById("modal-desc");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalHighlightsWrap = document.getElementById("modal-highlights-wrap");
  const modalTags = document.getElementById("modal-tags");
  const modalNav = document.getElementById("modal-nav");
  const modalCounter = document.getElementById("modal-counter");
  const modalPrev = document.getElementById("modal-prev");
  const modalNext = document.getElementById("modal-next");
  const viewSwitch = document.getElementById("modal-view-switch");
  const switchBtns = viewSwitch ? viewSwitch.querySelectorAll(".switch-btn") : [];

  let activeIndex = 0;
  let isResumeMode = false;
  let lastTriggerEl = null;

  function setViewMode(mode) {
    switchBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.view === mode);
    });

    if (mode === "pdf") {
      modalImg.hidden = true;
      modalIframe.hidden = false;
    } else {
      modalImg.hidden = false;
      modalIframe.hidden = true;
    }
  }

  function openProjectModal(index) {
    isResumeMode = false;
    activeIndex = (index + PROJECTS.length) % PROJECTS.length;
    const item = PROJECTS[activeIndex];
    const pdfHref = encodeRelPath(item.pdf);

    modalCategory.textContent = item.categoryLabel;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.summary;
    modalHighlightsWrap.hidden = false;
    modalHighlights.innerHTML = item.highlights.map((h) => `<li>${h}</li>`).join("");
    modalTags.innerHTML = item.tags.map((t) => `<li>${t}</li>`).join("");
    modalImg.src = encodeRelPath(item.preview);
    modalImg.alt = `${item.title} preview`;
    modalIframe.src = pdfHref;
    modalOpenPdf.href = pdfHref;
    modalCounter.textContent = `${activeIndex + 1} / ${PROJECTS.length}`;

    if (viewSwitch) viewSwitch.hidden = false;
    if (modalNav) modalNav.hidden = false;
    setViewMode("preview");
    showModal();
  }

  function openResumeModal() {
    isResumeMode = true;
    modalCategory.textContent = "CURRICULUM VITAE · PDF";
    modalTitle.textContent = "Ethan Culver — Resume";
    modalDesc.textContent =
      "Geographic Information Science graduate (The Pennsylvania State University, 2020) with skills across ArcGIS Pro, QGIS, SQL, R, remote sensing, cartography, science instruction, and digital media.";
    modalHighlightsWrap.hidden = true;
    modalHighlights.innerHTML = "";
    modalTags.innerHTML = [
      "B.S. Geography (Penn State)",
      "Political Science Minor",
      "4 Academic Certificates",
      "AAG & Gamma Theta Upsilon"
    ]
      .map((t) => `<li>${t}</li>`)
      .join("");
    modalImg.hidden = true;
    modalIframe.hidden = false;
    modalIframe.src = "EthanCulverResume.pdf";
    modalOpenPdf.href = "EthanCulverResume.pdf";

    if (viewSwitch) viewSwitch.hidden = true;
    if (modalNav) modalNav.hidden = true;
    showModal();
  }

  function showModal() {
    lastTriggerEl = document.activeElement;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalIframe.src = "about:blank";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  function openDiplomaModal(title, src) {
    isResumeMode = true;
    modalCategory.textContent = "PENN STATE UNIVERSITY · CREDENTIAL";
    modalTitle.textContent = title;
    modalDesc.textContent = "Official Penn State University diploma / academic certificate.";
    modalHighlightsWrap.hidden = true;
    modalHighlights.innerHTML = "";
    modalTags.innerHTML = "";
    modalImg.src = src;
    modalImg.alt = title;
    modalImg.hidden = false;
    modalIframe.hidden = true;
    modalIframe.src = "about:blank";
    modalOpenPdf.textContent = "Open Image ↗";
    modalOpenPdf.href = src;

    if (viewSwitch) viewSwitch.hidden = true;
    if (modalNav) modalNav.hidden = true;
    showModal();
  }

  document.addEventListener("click", (event) => {
    const diplomaTrigger = event.target.closest("[data-diploma-src]");
    if (diplomaTrigger) {
      openDiplomaModal(diplomaTrigger.dataset.diplomaTitle, diplomaTrigger.dataset.diplomaSrc);
      return;
    }

    const trigger = event.target.closest("[data-open-index]");
    if (trigger) {
      modalOpenPdf.textContent = "Open PDF ↗";
      openProjectModal(Number(trigger.dataset.openIndex));
      return;
    }

    if (event.target.closest("[data-close-modal]")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.target.matches(".card-preview") && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openProjectModal(Number(event.target.dataset.openIndex));
      return;
    }

    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
    } else if (!isResumeMode && event.key === "ArrowLeft") {
      openProjectModal(activeIndex - 1);
    } else if (!isResumeMode && event.key === "ArrowRight") {
      openProjectModal(activeIndex + 1);
    }
  });

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => setViewMode(btn.dataset.view));
  });

  if (modalPrev) {
    modalPrev.addEventListener("click", () => openProjectModal(activeIndex - 1));
  }

  if (modalNext) {
    modalNext.addEventListener("click", () => openProjectModal(activeIndex + 1));
  }

  const openResumeNav = document.getElementById("open-resume-nav");
  const openResumeHero = document.getElementById("open-resume-hero");
  if (openResumeNav) openResumeNav.addEventListener("click", openResumeModal);
  if (openResumeHero) openResumeHero.addEventListener("click", openResumeModal);
})();
