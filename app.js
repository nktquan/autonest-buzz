const PAYLOADS = {
  copart: {
    actor: "nktquan/copart-iaai-live-auction-scraper",
    latency: "1.18s",
    bytes: "442 B",
    price: "$1.50 / 1,000 search",
    searchRate: 1.5,
    detailRate: 4.0,
    json: {
      source: "copart",
      id: "84920145",
      title: "2022 TOYOTA CAMRY SE",
      vin: "4T1G11AK8NU648219",
      odometer: 41820,
      primary_damage: "FRONT END",
      title_type: "SALVAGE CERTIFICATE",
      run_and_drive: true,
      current_bid_usd: 7400,
      buy_it_now_usd: 11900,
      acv_usd: 22850,
      branch: "TX - DALLAS",
      detail_url: "https://www.copart.com/lot/84920145"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~copart-iaai-live-auction-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search","sources":["copart","iaai"],"make":"TOYOTA","model":"CAMRY","state":"TX","maxItemsPerSource":15}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/copart-iaai-live-auction-scraper").call(run_input={
    "mode": "search",
    "sources": ["copart", "iaai"],
    "make": "TOYOTA",
    "model": "CAMRY",
    "state": "TX",
    "maxItemsPerSource": 15,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  crexi: {
    actor: "nktquan/crexi-commercial-real-estate-scraper",
    latency: "0.57s",
    bytes: "468 B",
    price: "$1.40 / 1,000 search",
    searchRate: 1.4,
    detailRate: 4.0,
    json: {
      id: "2765572",
      name: "Single-Tenant NNN Retail Pad",
      property_type: "Retail",
      asking_price_usd: 2450000,
      cap_rate_pct: 6.75,
      noi_usd: 165375,
      sqft: 6200,
      price_per_sqft_usd: 395.16,
      price_per_acre_usd: 1960000,
      city: "Austin",
      state: "TX",
      opportunity_zone: true,
      broker: {
        name: "Marcus Vance",
        company: "Crexi Commercial Partners",
        profile_url: "https://www.crexi.com/profile/marcus-vance"
      }
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~crexi-commercial-real-estate-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search","states":["TX"],"types":["Retail","Industrial"],"capRateMin":6.0,"includeUnpriced":false,"maxItems":25}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/crexi-commercial-real-estate-scraper").call(run_input={
    "mode": "search",
    "states": ["TX"],
    "types": ["Retail", "Industrial"],
    "capRateMin": 6.0,
    "includeUnpriced": False,
    "maxItems": 25,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  cargurus: {
    actor: "nktquan/cargurus-used-car-scraper",
    latency: "1.03s",
    bytes: "364 B",
    price: "$1.20 / 1,000 search",
    searchRate: 1.2,
    detailRate: 3.5,
    json: {
      vin: "4T1B61HK9KU816795",
      title: "2019 Toyota Camry XSE FWD",
      price_usd: 10970,
      expected_price_usd: 14120,
      deal_rating: "GREAT_PRICE",
      mileage: 68410,
      days_on_market: 24,
      dealer_phone: "(817) 849-6804",
      accident_count: 0,
      owner_count: 1,
      city: "Arlington",
      state: "TX"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~cargurus-used-car-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search","zip":"75201","distance":50,"selectedEntity":"d292","maxPrice":30000,"maxItems":25}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/cargurus-used-car-scraper").call(run_input={
    "mode": "search",
    "zip": "75201",
    "distance": 50,
    "selectedEntity": "d292",
    "maxPrice": 30000,
    "maxItems": 25,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  offerup: {
    actor: "nktquan/offerup-marketplace-scraper",
    latency: "1.78s",
    bytes: "418 B",
    price: "$1.00 / 1,000 search",
    searchRate: 1.0,
    detailRate: 2.5,
    json: {
      listing_id: "37aa0785-e80c-360f-a921-2d726fa6e930",
      title: "iPhone 15",
      price_usd: 375.0,
      condition: "USED",
      is_firm_price: false,
      is_local_pickup: true,
      location_name: "Arlington, TX",
      zipcode: "76014",
      seller_name: "edgardo",
      seller_rating_avg: 5.0,
      seller_items_sold: 3,
      photo_count: 4,
      url: "https://offerup.com/item/detail/37aa0785-e80c-360f-a921-2d726fa6e930"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~offerup-marketplace-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search","query":"iphone 15","zipCode":"75201","distanceMiles":30,"sort":"-posted","maxItems":25}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/offerup-marketplace-scraper").call(run_input={
    "mode": "search",
    "query": "iphone 15",
    "zipCode": "75201",
    "distanceMiles": 30,
    "sort": "-posted",
    "maxItems": 25,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  redfin: {
    actor: "nktquan/redfin-real-estate-scraper",
    latency: "1.37s",
    bytes: "486 B",
    price: "$1.30 / 1,000 search",
    searchRate: 1.3,
    detailRate: 3.5,
    json: {
      property_id: "30809047",
      mls_id: "2254116157416994481",
      street_address: "4923 Homer St",
      city: "Dallas",
      state: "TX",
      zip_code: "75206",
      price_usd: 1099000,
      redfin_estimate_usd: 1085821.3,
      avm_spread_pct: 1.21,
      beds: 4,
      baths: 5.0,
      sqft: 3452,
      price_per_sqft_usd: 318,
      comps_count: 6,
      comps_median_price_usd: 1052500.0,
      url: "https://www.redfin.com/TX/Dallas/4923-Homer-St-75206/home/30809047"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~redfin-real-estate-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search_and_detail","zipCode":"75201","radiusMiles":5,"maxPrice":750000,"minBeds":3,"maxItems":15}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/redfin-real-estate-scraper").call(run_input={
    "mode": "search_and_detail",
    "zipCode": "75201",
    "radiusMiles": 5,
    "maxPrice": 750000,
    "minBeds": 3,
    "maxItems": 15,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  craigslist: {
    actor: "nktquan/craigslist-multi-category-scraper",
    latency: "1.42s",
    bytes: "438 B",
    price: "$1.00 / 1,000 search",
    searchRate: 1.0,
    detailRate: 2.5,
    json: {
      id: "8012750766",
      city: "dallas",
      category: "cto",
      title: "2011 toyota camry LE",
      price: 1500,
      location: "Dallas, TX",
      attributes: {
        odometer: "240337",
        title_status: "clean",
        transmission: "automatic",
        fuel: "gas",
        condition: "good"
      },
      image_count: 6,
      url: "https://dallas.craigslist.org/dal/cto/d/dallas-2011-toyota-camry-le/8012750766.html"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~craigslist-multi-category-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search_and_detail","city":"dallas","category":"cto","query":"toyota camry","maxPrice":12000,"hasPic":true,"maxItems":15}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/craigslist-multi-category-scraper").call(run_input={
    "mode": "search_and_detail",
    "city": "dallas",
    "category": "cto",
    "query": "toyota camry",
    "maxPrice": 12000,
    "hasPic": True,
    "maxItems": 15,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  },
  clutch: {
    actor: "nktquan/clutch-b2b-agency-lead-scraper",
    latency: "1.54s",
    bytes: "512 B",
    price: "$1.40 / 1,000 search",
    searchRate: 1.4,
    detailRate: 3.5,
    json: {
      provider_id: "623990",
      name: "Goji Labs",
      rating: 5.0,
      review_count: 93,
      verified: true,
      website: "https://gojilabs.com",
      phone: "2137877640",
      founded_year: 2014,
      hourly_rate: "$150 - $199",
      min_project_size: "$25,000+",
      employees: "50 - 249",
      location: "Los Angeles, CA",
      social_links: {
        linkedin: "https://www.linkedin.com/company/goji-labs-llc/",
        twitter: "https://twitter.com/gojilabs"
      },
      profile_url: "https://clutch.co/profile/goji-labs"
    },
    curl: `curl -X POST \\
  "https://api.apify.com/v2/acts/nktquan~clutch-b2b-agency-lead-scraper/run-sync-get-dataset-items?token=$APIFY_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"mode":"search_and_detail","categoryPath":"developers","country":"us","minProjectSize":"25000","minRating":4.7,"maxItems":15}'`,
    python: `from apify_client import ApifyClient

client = ApifyClient("YOUR_APIFY_TOKEN")
run = client.actor("nktquan/clutch-b2b-agency-lead-scraper").call(run_input={
    "mode": "search_and_detail",
    "categoryPath": "developers",
    "country": "us",
    "minProjectSize": "25000",
    "minRating": 4.7,
    "maxItems": 15,
})
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())`
  }
};

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightJson(obj) {
  const raw = escapeHtml(JSON.stringify(obj, null, 2));
  return raw.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
    (match) => {
      if (/^"/.test(match)) {
        return /:$/.test(match)
          ? `<span class="tok-key">${match}</span>`
          : `<span class="tok-str">${match}</span>`;
      }
      return `<span class="tok-num">${match}</span>`;
    }
  );
}

function highlightCurl(src) {
  const raw = escapeHtml(src);
  return raw.replace(
    /("[^"]*"|'[^']*')|\b(curl|POST)\b|(\s-[XHd])(?=\s|$)/g,
    (match, str, kw, flag) => {
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (flag) return `<span class="tok-flag">${flag}</span>`;
      return match;
    }
  );
}

function highlightPython(src) {
  const raw = escapeHtml(src);
  return raw.replace(
    /("[^"]*"|'[^']*')|\b(from|import|list|True|False)\b|\b(\d+(?:\.\d+)?)\b/g,
    (match, str, kw, num) => {
      if (str) return `<span class="tok-str">${str}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    }
  );
}

let activeApi = "copart";
let activeView = "json";

const inspectorEl = document.getElementById("inspector");
const codeEl = document.getElementById("inspector-code");
const actorEl = document.getElementById("inspector-actor");
const latencyEl = document.getElementById("inspector-latency");
const priceEl = document.getElementById("inspector-price");
const httpBadgeEl = document.getElementById("inspector-http");
const copyBtn = document.getElementById("copy-btn");
const runBtn = document.getElementById("run-btn");

function renderInspector() {
  const entry = PAYLOADS[activeApi];
  actorEl.textContent = entry.actor;
  latencyEl.textContent = `${entry.latency} · ${entry.bytes}`;
  priceEl.textContent = entry.price;

  if (activeView === "json") {
    codeEl.innerHTML = highlightJson(entry.json);
  } else if (activeView === "curl") {
    codeEl.innerHTML = highlightCurl(entry.curl);
  } else {
    codeEl.innerHTML = highlightPython(entry.python);
  }
}

function selectApiTab(apiKey) {
  activeApi = apiKey;
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.setAttribute("aria-selected", String(b.dataset.api === apiKey));
  });
  renderInspector();
}

let sampleRunTimer = null;
let sampleRunCount = 0;

function triggerSampleRun() {
  const entry = PAYLOADS[activeApi];
  if (sampleRunTimer) clearTimeout(sampleRunTimer);
  codeEl.classList.add("is-loading");
  httpBadgeEl.textContent = "RUNNING";
  runBtn.disabled = true;

  sampleRunTimer = setTimeout(() => {
    sampleRunCount += 1;
    const baseSec = parseFloat(entry.latency);
    const jitter = ((sampleRunCount % 5) - 2) * 0.02;
    const measured = Math.max(0.25, baseSec + jitter).toFixed(2);
    codeEl.classList.remove("is-loading");
    httpBadgeEl.textContent = "200 OK";
    latencyEl.textContent = `${measured}s · ${entry.bytes}`;
    inspectorEl.classList.add("is-flashing");
    runBtn.disabled = false;
    setTimeout(() => inspectorEl.classList.remove("is-flashing"), 500);
  }, 360);
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => selectApiTab(btn.dataset.api));
});

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeView = btn.dataset.view;
    document.querySelectorAll(".view-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b === btn));
    });
    renderInspector();
  });
});

runBtn.addEventListener("click", triggerSampleRun);

copyBtn.addEventListener("click", async () => {
  const entry = PAYLOADS[activeApi];
  const text = activeView === "json" ? JSON.stringify(entry.json, null, 2) : entry[activeView];
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied";
    setTimeout(() => { copyBtn.textContent = "Copy"; }, 1400);
  } catch {
    copyBtn.textContent = "Select text";
  }
});

// "Inspect payload" jump buttons on API rows
document.querySelectorAll("[data-inspect]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetApi = btn.dataset.inspect;
    activeView = "json";
    document.querySelectorAll(".view-btn").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.view === "json"));
    });
    selectApiTab(targetApi);
    document.getElementById("top").scrollIntoView({ behavior: "smooth" });
    setTimeout(triggerSampleRun, 350);
  });
});

// Interactive Pricing Estimator
let estApi = "offerup";
const estRange = document.getElementById("est-range");
const estDetail = document.getElementById("est-detail");
const estCountEl = document.getElementById("est-count");
const estCostEl = document.getElementById("est-cost");
const estNoteEl = document.getElementById("est-note");

function updateEstimator() {
  const count = Number(estRange.value);
  const cfg = PAYLOADS[estApi];
  const ratePer1k = estDetail.checked ? cfg.detailRate : cfg.searchRate;
  const total = (count / 1000) * ratePer1k + 0.00005;
  estCountEl.textContent = `${count.toLocaleString("en-US")} records`;
  estCostEl.textContent = `$${total.toFixed(2)}`;
  const modeLabel = estDetail.checked ? "Detail + Enrichment" : "Search mode";
  estNoteEl.textContent = `$${ratePer1k.toFixed(2)} / 1,000 (${modeLabel}) · $0 compute under 5s`;
}

document.querySelectorAll(".est-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    estApi = pill.dataset.estApi;
    document.querySelectorAll(".est-pill").forEach((p) => {
      p.setAttribute("aria-pressed", String(p === pill));
    });
    updateEstimator();
  });
});

estRange.addEventListener("input", updateEstimator);
estDetail.addEventListener("change", updateEstimator);

// Bundle spotlight cursor tracking (desktop pointer only)
const bundlePanel = document.querySelector(".bundle-panel");
if (bundlePanel && window.matchMedia("(pointer: fine)").matches) {
  bundlePanel.addEventListener("pointermove", (e) => {
    const rect = bundlePanel.getBoundingClientRect();
    bundlePanel.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    bundlePanel.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });
}

// Mobile navigation drawer
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");

function closeDrawer() {
  mobileDrawer.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {
  const open = mobileDrawer.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeDrawer();
});

// Scroll-spy for desktop navigation
const navAnchors = Array.from(document.querySelectorAll(".nav-links a"));
const observedSections = navAnchors
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navAnchors.forEach((a) => {
            a.classList.toggle("is-active", a.getAttribute("href") === id);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  observedSections.forEach((sec) => io.observe(sec));
}

renderInspector();
updateEstimator();
