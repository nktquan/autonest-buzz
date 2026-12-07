const PAYLOADS = {
  copart: {
    actor: "nktquan/copart-iaai-live-auction-scraper",
    latency: "~1.2s avg",
    price: "$1.50 / 1,000 search",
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
    latency: "~0.6s avg",
    price: "$1.40 / 1,000 search",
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
    latency: "~1.0s avg",
    price: "$1.20 / 1,000 search",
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
    latency: "~1.8s / page",
    price: "$1.00 / 1,000 search",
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
        if (/:$/.test(match)) {
          return `<span class="tok-key">${match}</span>`;
        }
        return `<span class="tok-str">${match}</span>`;
      }
      return `<span class="tok-num">${match}</span>`;
    }
  );
}

let activeApi = "copart";
let activeView = "json";

const codeEl = document.getElementById("inspector-code");
const actorEl = document.getElementById("inspector-actor");
const latencyEl = document.getElementById("inspector-latency");
const priceEl = document.getElementById("inspector-price");
const copyBtn = document.getElementById("copy-btn");

function renderInspector() {
  const entry = PAYLOADS[activeApi];
  actorEl.textContent = entry.actor;
  latencyEl.textContent = entry.latency;
  priceEl.textContent = entry.price;

  if (activeView === "json") {
    codeEl.innerHTML = highlightJson(entry.json);
  } else {
    codeEl.textContent = entry[activeView];
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeApi = btn.dataset.api;
    document.querySelectorAll(".tab-btn").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    renderInspector();
  });
});

document.querySelectorAll(".view-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeView = btn.dataset.view;
    document.querySelectorAll(".view-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderInspector();
  });
});

copyBtn.addEventListener("click", async () => {
  const entry = PAYLOADS[activeApi];
  const text = activeView === "json" ? JSON.stringify(entry.json, null, 2) : entry[activeView];
  try {
    await navigator.clipboard.writeText(text);
    copyBtn.textContent = "Copied";
    setTimeout(() => {
      copyBtn.textContent = "Copy";
    }, 1500);
  } catch {
    copyBtn.textContent = "Select to copy";
  }
});

renderInspector();
