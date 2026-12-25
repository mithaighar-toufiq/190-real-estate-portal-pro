"use strict";
(function () {
  var STORE_KEY = "nivaas190-v1";
  var CITIES = ["Ahmedabad", "Bengaluru", "Chennai", "Delhi", "Hyderabad", "Jaipur", "Kochi", "Lucknow", "Mumbai", "Pune"];
  var BUDGET_STOPS = [20000, 30000, 50000, 75000, 100000, 2500000, 5000000, 7500000, 10000000, 15000000, 20000000, 30000000, 50000000, Infinity];
  /* Sample listings. Invented properties and prices for demo only. */
  var SEED = [
    ["r01", "Skyline Heights 3 BHK", "Buy", "Apartment", "Bengaluru", "Whitefield", 3, 1620, 12800000, "Semi-Furnished", "East", "12 of 18", "2 years", true, ["Lift", "Power Backup", "Gym", "Covered Parking", "Clubhouse"], "Sample listing near IT parks with metro access."],
    ["r02", "Lakeview Residency 2 BHK", "Rent", "Apartment", "Hyderabad", "Kondapur", 2, 1150, 32000, "Furnished", "North", "6 of 11", "4 years", true, ["Lift", "Gym", "Security", "Modular Kitchen"], "Furnished flat near HITEC City, ready to move in."],
    ["r03", "Palm Grove Villa", "Buy", "Villa", "Chennai", "ECR, Injambakkam", 4, 3400, 28500000, "Furnished", "East", "Ground + 1", "5 years", true, ["Private Garden", "Terrace", "Servant Room", "2 Car Parking"], "Independent villa close to the beach road."],
    ["r04", "Metro Nest 1 BHK", "Rent", "Apartment", "Pune", "Hinjewadi Phase 2", 1, 620, 16000, "Semi-Furnished", "West", "3 of 7", "3 years", false, ["Lift", "Security", "Water Purifier"], "Compact flat suited for IT professionals."],
    ["r05", "Heritage Courtyard House", "Buy", "Independent House", "Jaipur", "Malviya Nagar", 4, 2600, 16500000, "Unfurnished", "North-East", "Ground + 2", "12 years", false, ["Courtyard", "Borewell", "Terrace", "Store Room"], "Spacious family house in an established colony."],
    ["r06", "Sea Breeze Tower 3 BHK", "Buy", "Apartment", "Mumbai", "Powai", 3, 1480, 32500000, "Furnished", "West", "21 of 30", "6 years", true, ["Lake View", "Gym", "Pool", "2 Car Parking", "Concierge"], "High-rise home overlooking Powai lake."],
    ["r07", "Green Acre Plot", "Buy", "Plot", "Hyderabad", "Shadnagar", 0, 2400, 4800000, "Unfurnished", "East", "Not applicable", "New layout", false, ["Compound Wall", "Water Line", "Street Lights"], "DTCP-style sample layout plot near highway."],
    ["r08", "Canal Side 2 BHK", "Rent", "Apartment", "Kochi", "Kakkanad", 2, 1020, 21000, "Semi-Furnished", "South", "4 of 9", "5 years", false, ["Lift", "Covered Parking", "Security"], "Quiet flat near Infopark."],
    ["r09", "Capital Enclave 3 BHK", "Buy", "Apartment", "Delhi", "Dwarka Sector 6", 3, 1750, 19800000, "Semi-Furnished", "South-East", "8 of 14", "8 years", false, ["Lift", "Park Facing", "Power Backup", "Visitor Parking"], "Society flat with park view and metro nearby."],
    ["r10", "Student Studio Room", "Rent", "Apartment", "Bengaluru", "Koramangala", 1, 450, 14500, "Furnished", "East", "2 of 5", "7 years", false, ["Bed and Wardrobe", "Wi-Fi Ready", "Security"], "Studio unit near colleges and cafes."],
    ["r11", "Riverbend Villa", "Rent", "Villa", "Pune", "Koregaon Park", 4, 3100, 85000, "Furnished", "North", "Ground + 1", "9 years", true, ["Private Garden", "Terrace", "Servant Room", "3 Car Parking"], "Premium villa in a leafy lane."],
    ["r12", "Sunrise Enclave 2 BHK", "Buy", "Apartment", "Ahmedabad", "Gota", 2, 1080, 5600000, "Unfurnished", "East", "5 of 12", "1 year", false, ["Lift", "Gas Pipeline", "Children Play Area"], "New tower flat with good ventilation."],
    ["r13", "Old City Heritage Home", "Buy", "Independent House", "Lucknow", "Hazratganj", 5, 2900, 14200000, "Unfurnished", "West", "Ground + 1", "25 years", false, ["Courtyard", "Terrace", "Store Room"], "Large old home in a central locality."],
    ["r14", "Tech Park Residences 2 BHK", "Rent", "Apartment", "Chennai", "Sholinganallur OMR", 2, 980, 24000, "Furnished", "North", "9 of 16", "3 years", false, ["Gym", "Pool", "Power Backup", "Covered Parking"], "Furnished flat on the IT corridor."],
    ["r15", "Hill Crest Plot", "Buy", "Plot", "Pune", "Wagholi", 0, 1800, 3900000, "Unfurnished", "North", "Not applicable", "New layout", false, ["Compound Wall", "Water Line"], "Corner plot in a developing area."],
    ["r16", "Garden City 4 BHK Penthouse", "Buy", "Apartment", "Bengaluru", "Indiranagar", 4, 2850, 46000000, "Furnished", "East", "14 of 14", "4 years", true, ["Private Terrace", "Jacuzzi", "3 Car Parking", "Clubhouse"], "Penthouse with a large private terrace."],
    ["r17", "Family Home 3 BHK", "Rent", "Independent House", "Jaipur", "Vaishali Nagar", 3, 1900, 38000, "Semi-Furnished", "South", "Ground + 1", "10 years", false, ["Terrace", "Borewell", "Car Parking"], "Independent house for families."],
    ["r18", "Budget 1 BHK near Station", "Buy", "Apartment", "Mumbai", "Thane West", 1, 540, 7200000, "Semi-Furnished", "West", "4 of 7", "15 years", false, ["Lift", "Security"], "Starter home near Thane station."]
  ].map(function (r) {
    return {
      id: r[0], title: r[1], mode: r[2], type: r[3], city: r[4], locality: r[5], bhk: r[6],
      area: r[7], price: r[8], furnish: r[9], facing: r[10], floor: r[11], age: r[12],
      featured: r[13], amenities: r[14], desc: r[15], own: false, mobile: "9000000000"
    };
  });

  var state = { own: [], favs: [], compare: [], enquiries: [] };
  var ui = { search: "", mode: "All", city: "All", type: "All", bhk: 0, furnish: "All", budgetIdx: BUDGET_STOPS.length - 1, sort: "featured", favOnly: false, editingId: null, modalId: null };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rs(n) { return "Rs." + Math.round(n).toLocaleString("en-IN"); }
  function formatPrice(p) {
    if (p.mode === "Rent") return rs(p.price);
    if (p.price >= 10000000) return "Rs." + (p.price / 10000000).toFixed(2).replace(/0+$/, "").replace(/\.$/, "") + " Crore";
    if (p.price >= 100000) return "Rs." + (p.price / 100000).toFixed(1).replace(/\.0$/, "") + " Lakh";
    return rs(p.price);
  }
  function ppsf(p) { return p.area > 0 ? Math.round(p.price / p.area) : 0; }
  function computeEmi(principal, annualRatePct, years) {
    var n = Math.round(years * 12);
    if (!(principal > 0) || !(n > 0)) return { emi: 0, totalInterest: 0, totalPayable: 0 };
    var r = annualRatePct / 1200;
    var emi = r === 0 ? principal / n : principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    return { emi: Math.round(emi), totalInterest: Math.round(emi * n - principal), totalPayable: Math.round(emi * n) };
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable: run in memory */ }
  }
  function validListing(p) {
    return p && typeof p.id === "string" && typeof p.title === "string" && p.price > 0 && p.area > 0 &&
      (p.mode === "Buy" || p.mode === "Rent") && CITIES.indexOf(p.city) >= 0;
  }
  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object") return;
      if (Array.isArray(d.own)) state.own = d.own.filter(validListing);
      if (Array.isArray(d.favs)) state.favs = d.favs.filter(function (x) { return typeof x === "string"; });
      if (Array.isArray(d.compare)) state.compare = d.compare.filter(function (x) { return typeof x === "string"; }).slice(0, 3);
      if (Array.isArray(d.enquiries)) state.enquiries = d.enquiries.filter(function (e) { return e && e.id && e.propertyTitle; });
    } catch (e) { /* corrupted storage: start fresh */ }
  }
  function listings() { return state.own.concat(SEED); }
  function findListing(id) {
    var all = listings();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }
  function isFav(id) { return state.favs.indexOf(id) >= 0; }
  function toggleFav(id) {
    var i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
    save(); renderAll();
  }
  function toggleCompare(id) {
    var i = state.compare.indexOf(id);
    if (i >= 0) { state.compare.splice(i, 1); save(); renderAll(); return { ok: true }; }
    if (state.compare.length >= 3) return { ok: false, error: "Compare holds up to 3 properties. Remove one first." };
    state.compare.push(id); save(); renderAll(); return { ok: true };
  }
  function visibleListings() {
    var q = ui.search.trim().toLowerCase();
    var cap = BUDGET_STOPS[ui.budgetIdx];
    var list = listings().filter(function (p) {
      if (ui.mode !== "All" && p.mode !== ui.mode) return false;
      if (ui.city !== "All" && p.city !== ui.city) return false;
      if (ui.type !== "All" && p.type !== ui.type) return false;
      if (p.bhk < ui.bhk) return false;
      if (ui.furnish !== "All" && p.furnish !== ui.furnish) return false;
      if (p.price > cap) return false;
      if (ui.favOnly && !isFav(p.id)) return false;
      if (q && (p.title + " " + p.locality + " " + p.city + " " + p.type).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    list.sort(function (a, b) {
      if (ui.sort === "priceAsc") return a.price - b.price;
      if (ui.sort === "priceDesc") return b.price - a.price;
      if (ui.sort === "areaDesc") return b.area - a.area;
      if (ui.sort === "ppsfAsc") return ppsf(a) - ppsf(b);
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.price - b.price;
    });
    return list;
  }
  function validateEnquiry(v) {
    var errors = {};
    if (!v.name || v.name.trim().length < 3) errors.eqName = "Enter your full name (at least 3 characters).";
    if (!/^[6-9][0-9]{9}$/.test(v.mobile || "")) errors.eqMobile = "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email || "")) errors.eqEmail = "Enter a valid email address.";
    if (!v.date) errors.eqDate = "Pick a preferred visit date.";
    else {
      var today = new Date(); today.setHours(0, 0, 0, 0);
      var picked = new Date(v.date + "T00:00:00");
      if (isNaN(picked.getTime()) || picked < today) errors.eqDate = "Visit date cannot be in the past.";
    }
    if (v.message && v.message.trim().length > 0 && v.message.trim().length < 10) errors.eqMessage = "Message is too short, or leave it blank.";
    return errors;
  }
  function validateSell(v) {
    var errors = {};
    if (!v.title || v.title.trim().length < 8) errors.spTitle = "Title needs at least 8 characters.";
    if (CITIES.indexOf(v.city) < 0) errors.spCity = "Select a city.";
    if (!v.locality || v.locality.trim().length < 3) errors.spLocality = "Enter the locality.";
    if (!(v.bhk >= 0 && v.bhk <= 10) || Math.floor(v.bhk) !== v.bhk) errors.spBhk = "BHK must be a whole number from 0 to 10.";
    else if (v.type !== "Plot" && v.bhk < 1) errors.spBhk = "BHK must be at least 1 unless this is a plot.";
    if (!(v.area >= 100)) errors.spArea = "Area must be at least 100 sq ft.";
    if (!(v.price > 0)) errors.spPrice = "Price must be above Rs.0.";
    else if (v.mode === "Buy" && v.price < 100000) errors.spPrice = "Buy price looks too low. Enter the full price in INR, e.g. 8500000.";
    else if (v.mode === "Rent" && v.price < 1000) errors.spPrice = "Monthly rent looks too low. Enter rent per month in INR.";
    if (!/^[6-9][0-9]{9}$/.test(v.mobile || "")) errors.spMobile = "Enter a valid 10-digit Indian mobile number.";
    if (!v.desc || v.desc.trim().length < 15) errors.spDesc = "Description needs at least 15 characters.";
    return errors;
  }

  /* ---------- rendering ---------- */
  function artSvg(p) {
    var skies = ["#dcebf0", "#f3e6cf", "#e2efe4", "#f6e3da", "#e6e9f2"];
    var walls = ["#8fa8b3", "#c2a878", "#7d9b8a", "#b98d7a", "#93a0bd"];
    var h = 0;
    for (var i = 0; i < p.id.length; i++) h = (h * 31 + p.id.charCodeAt(i)) % 997;
    var sky = skies[h % skies.length], wall = walls[h % walls.length];
    var seed = h + 7;
    function rnd() { seed = (seed * 73 + 41) % 997; return seed / 997; }
    var buildings = "";
    if (p.type === "Plot") {
      buildings = '<rect x="0" y="92" width="320" height="38" fill="#a9c48f"/>' +
        '<path d="M40 92h240" stroke="#6d8a55" stroke-width="4" stroke-dasharray="10 7"/>' +
        '<rect x="140" y="52" width="40" height="40" fill="none" stroke="#6d8a55" stroke-width="3"/>' +
        '<circle cx="272" cy="34" r="15" fill="#e8b64c"/>';
    } else if (p.type === "Villa" || p.type === "Independent House") {
      buildings = '<rect x="0" y="104" width="320" height="26" fill="#a9c48f"/>' +
        '<path d="M96 62 160 26l64 36" fill="none" stroke="#7a4a35" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="110" y="62" width="100" height="46" fill="' + wall + '"/>' +
        '<rect x="150" y="82" width="20" height="26" fill="#5d4037"/>' +
        '<rect x="122" y="74" width="16" height="14" fill="#f7e8b0"/><rect x="182" y="74" width="16" height="14" fill="#f7e8b0"/>' +
        '<circle cx="52" cy="78" r="20" fill="#7ba05b"/><rect x="49" y="92" width="6" height="16" fill="#6d4c41"/>' +
        '<circle cx="272" cy="34" r="15" fill="#e8b64c"/>';
    } else {
      var x = 18;
      while (x < 290) {
        var bw = 44 + Math.floor(rnd() * 30), bh = 58 + Math.floor(rnd() * 52);
        buildings += '<rect x="' + x + '" y="' + (130 - bh) + '" width="' + bw + '" height="' + bh + '" fill="' + wall + '"/>';
        for (var wy = 130 - bh + 9; wy < 118; wy += 15) {
          for (var wx = x + 7; wx < x + bw - 9; wx += 14) {
            buildings += '<rect x="' + wx + '" y="' + wy + '" width="8" height="9" fill="' + (rnd() > 0.45 ? "#f7e8b0" : "#5d7683") + '"/>';
          }
        }
        x += bw + 12;
      }
      buildings += '<rect x="0" y="126" width="320" height="4" fill="#7d8a80"/>';
    }
    return '<svg viewBox="0 0 320 130" preserveAspectRatio="none" aria-hidden="true"><rect width="320" height="130" fill="' + sky + '"/>' + buildings + "</svg>";
  }
  function heartSvg(filled) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C6 16.5 3 13.2 3 9.6 3 6.9 5 5 7.6 5c1.7 0 3.4 1 4.4 2.5C13 6 14.7 5 16.4 5 19 5 21 6.9 21 9.6c0 3.6-3 6.9-9 10.9Z" fill="' + (filled ? "#b3261e" : "none") + '" stroke="' + (filled ? "#b3261e" : "#68757c") + '" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  }
  function renderGrid() {
    var list = visibleListings();
    $("resultCount").textContent = "Showing " + list.length + " of " + listings().length + " sample listings.";
    $("gridEmpty").hidden = list.length > 0;
    $("grid").innerHTML = list.map(function (p) {
      var fav = isFav(p.id), inCompare = state.compare.indexOf(p.id) >= 0;
      return '<article class="card" data-id="' + esc(p.id) + '">' +
        '<div class="art">' + artSvg(p) +
        '<span class="mode-tag' + (p.mode === "Rent" ? " rent" : "") + '">' + (p.mode === "Rent" ? "FOR RENT" : "FOR SALE") + "</span>" +
        (p.featured ? '<span class="feat-tag">Featured</span>' : "") + "</div>" +
        '<div class="card-body"><h3>' + esc(p.title) + "</h3>" +
        '<span class="loc">' + esc(p.locality) + ", " + esc(p.city) + (p.own ? " | Your listing" : "") + "</span>" +
        '<span class="price">' + formatPrice(p) + (p.mode === "Rent" ? ' <span class="per">per month</span>' : "") + "</span>" +
        '<span class="ppsf">' + rs(ppsf(p)) + " per sq ft" + (p.mode === "Rent" ? " per month" : "") + "</span>" +
        '<div class="specs"><span>' + (p.bhk > 0 ? p.bhk + " BHK" : "Plot") + "</span><span>" + p.area.toLocaleString("en-IN") + " sq ft</span><span>" + esc(p.type) + "</span><span>" + esc(p.furnish) + "</span></div>" +
        '<div class="amenities">' + (p.amenities || []).slice(0, 4).map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + "</div>" +
        '<div class="card-actions">' +
        '<button type="button" class="btn primary viewBtn">View Details</button>' +
        '<button type="button" class="btn ghost fav-btn favBtn" aria-label="Toggle favourite">' + heartSvg(fav) + (fav ? "Saved" : "Save") + "</button>" +
        '<button type="button" class="btn ghost compareBtn' + (inCompare ? " active-toggle" : "") + '">' + (inCompare ? "In Compare" : "Compare") + "</button>" +
        "</div></div></article>";
    }).join("");
  }
  function renderCompare() {
    $("compareBadge").textContent = state.compare.length;
    var items = state.compare.map(findListing).filter(Boolean);
    $("compareEmpty").hidden = items.length >= 2;
    if (items.length < 2) { $("compareWrap").innerHTML = items.length === 1 ? '<p class="muted">1 property selected. Add one more to compare.</p>' : ""; return; }
    function bestIdx(vals, pickMin) {
      var best = 0;
      vals.forEach(function (v, i) { if (pickMin ? v < vals[best] : v > vals[best]) best = i; });
      return best;
    }
    var rows = [
      ["Price", items.map(function (p) { return formatPrice(p) + (p.mode === "Rent" ? " / month" : ""); }), bestIdx(items.map(function (p) { return p.price; }), true)],
      ["Rate per sq ft", items.map(function (p) { return rs(ppsf(p)); }), bestIdx(items.map(ppsf), true)],
      ["Area", items.map(function (p) { return p.area.toLocaleString("en-IN") + " sq ft"; }), bestIdx(items.map(function (p) { return p.area; }), false)],
      ["BHK", items.map(function (p) { return p.bhk > 0 ? String(p.bhk) : "Plot"; }), bestIdx(items.map(function (p) { return p.bhk; }), false)],
      ["Mode", items.map(function (p) { return p.mode; }), -1],
      ["Type", items.map(function (p) { return p.type; }), -1],
      ["Location", items.map(function (p) { return p.locality + ", " + p.city; }), -1],
      ["Furnishing", items.map(function (p) { return p.furnish; }), -1],
      ["Facing", items.map(function (p) { return p.facing || "-"; }), -1],
      ["Floor", items.map(function (p) { return p.floor || "-"; }), -1],
      ["Amenities", items.map(function (p) { return (p.amenities || []).join(", ") || "-"; }), bestIdx(items.map(function (p) { return (p.amenities || []).length; }), false)]
    ];
    var head = "<tr><th>Compare</th>" + items.map(function (p) {
      return "<th>" + esc(p.title) + '<br><button type="button" class="mini cmpRemove" data-id="' + esc(p.id) + '">Remove</button></th>';
    }).join("") + "</tr>";
    var body = rows.map(function (r) {
      return '<tr><td class="rowhead">' + r[0] + "</td>" + r[1].map(function (v, i) {
        return '<td class="' + (i === r[2] ? "best" : "") + '">' + esc(v) + "</td>";
      }).join("") + "</tr>";
    }).join("");
    $("compareWrap").innerHTML = '<table class="compare"><thead>' + head + "</thead><tbody>" + body + "</tbody></table>";
  }
  function renderMyListings() {
    $("myListingsEmpty").hidden = state.own.length > 0;
    $("myListings").innerHTML = state.own.map(function (p) {
      return '<div class="my-row" data-id="' + esc(p.id) + '"><strong>' + esc(p.title) + "</strong>" +
        '<div class="muted small">' + p.mode + " | " + esc(p.locality) + ", " + esc(p.city) + " | " + formatPrice(p) + (p.mode === "Rent" ? " per month" : "") + "</div>" +
        '<div class="actions"><button type="button" class="mini editOwn">Edit</button>' +
        '<button type="button" class="mini danger delOwn">Delete</button></div></div>';
    }).join("");
  }
  function renderEnquiries() {
    $("enquiriesEmpty").hidden = state.enquiries.length > 0;
    $("enquiryList").innerHTML = state.enquiries.map(function (e) {
      return '<div class="enquiry" data-id="' + esc(e.id) + '"><strong>' + esc(e.propertyTitle) + "</strong>" +
        '<div class="muted small">Sent ' + esc(e.sentOn) + " (demo, not delivered to any broker) | Preferred visit: " + esc(e.date) + "</div>" +
        '<div class="small">From: ' + esc(e.name) + " | " + esc(e.mobile) + " | " + esc(e.email) + "</div>" +
        (e.message ? '<p class="small">' + esc(e.message) + "</p>" : "") +
        '<button type="button" class="mini danger delEnquiry">Delete enquiry</button></div>';
    }).join("");
  }
  function renderStats() {
    var all = listings();
    var buys = all.filter(function (p) { return p.mode === "Buy"; });
    var avg = buys.length ? Math.round(buys.reduce(function (s, p) { return s + ppsf(p); }, 0) / buys.length) : 0;
    var cities = {};
    all.forEach(function (p) { cities[p.city] = true; });
    $("statListings").textContent = all.length;
    $("statCities").textContent = Object.keys(cities).length;
    $("statAvgPpsf").textContent = rs(avg);
    $("statFavs").textContent = state.favs.length;
  }
  function budgetLabel() {
    var cap = BUDGET_STOPS[ui.budgetIdx];
    $("budgetLabel").textContent = cap === Infinity ? "No limit" : "Up to " + formatPrice({ mode: "Buy", price: cap });
  }
  function renderAll() { budgetLabel(); renderGrid(); renderCompare(); renderMyListings(); renderEnquiries(); renderStats(); }

  /* ---------- modal ---------- */
  function openModal(id) {
    var p = findListing(id);
    if (!p) return;
    ui.modalId = id;
    var fav = isFav(id);
    var emiHtml = "";
    if (p.mode === "Buy") {
      var loan = Math.round(p.price * 0.8);
      var e = computeEmi(loan, 8.5, 20);
      emiHtml = '<div class="emi-box"><h3>Home Loan EMI Calculator (estimate)</h3>' +
        '<div class="form-row"><label>Loan amount (INR)<input id="emiLoan" type="number" min="0" step="1000" value="' + loan + '"></label>' +
        '<label>Interest rate (% per year)<input id="emiRate" type="number" min="0" max="30" step="0.1" value="8.5"></label></div>' +
        '<label>Tenure (years)<input id="emiYears" type="number" min="1" max="35" step="1" value="20"></label>' +
        '<p id="emiMsg" class="msg"></p>' +
        '<div class="emi-out"><div><strong id="emiMonthly">' + rs(e.emi) + '</strong><span>Monthly EMI</span></div>' +
        '<div><strong id="emiInterest">' + rs(e.totalInterest) + '</strong><span>Total interest</span></div>' +
        '<div><strong id="emiTotal">' + rs(e.totalPayable) + '</strong><span>Total payable</span></div></div>' +
        '<p class="muted small">Estimate only. Actual bank rates, eligibility, and charges differ.</p></div>';
    }
    $("modalBody").innerHTML =
      "<h2 id=\"modalTitle\">" + esc(p.title) + "</h2>" +
      '<p class="loc">' + esc(p.locality) + ", " + esc(p.city) + " | " + (p.mode === "Rent" ? "For Rent" : "For Sale") + (p.own ? " | Your listing" : " | Sample listing") + "</p>" +
      '<p class="price">' + formatPrice(p) + (p.mode === "Rent" ? ' <span class="per">per month</span>' : "") +
      ' <span class="ppsf">' + rs(ppsf(p)) + " per sq ft</span></p>" +
      '<div class="spec-grid">' +
      "<div><span>Type</span><strong>" + esc(p.type) + "</strong></div>" +
      "<div><span>BHK</span><strong>" + (p.bhk > 0 ? p.bhk : "Plot") + "</strong></div>" +
      "<div><span>Area</span><strong>" + p.area.toLocaleString("en-IN") + " sq ft</strong></div>" +
      "<div><span>Furnishing</span><strong>" + esc(p.furnish) + "</strong></div>" +
      "<div><span>Facing</span><strong>" + esc(p.facing || "-") + "</strong></div>" +
      "<div><span>Floor</span><strong>" + esc(p.floor || "-") + "</strong></div>" +
      "<div><span>Age</span><strong>" + esc(p.age || "-") + "</strong></div>" +
      "<div><span>Demo contact</span><strong>" + esc(p.mobile || "-") + "</strong></div></div>" +
      "<p>" + esc(p.desc || "") + "</p>" +
      '<div class="amenities">' + (p.amenities || []).map(function (a) { return "<span>" + esc(a) + "</span>"; }).join("") + "</div>" +
      '<div class="btn-row"><button type="button" class="btn ghost fav-btn" id="modalFav">' + heartSvg(fav) + (fav ? "Saved to favourites" : "Save to favourites") + "</button>" +
      '<button type="button" class="btn brass" id="modalCompare">' + (state.compare.indexOf(id) >= 0 ? "Remove from Compare" : "Add to Compare") + "</button></div>" +
      emiHtml +
      '<h3>Send Enquiry (demo)</h3><p class="muted small">This enquiry is saved in your browser only. No broker or owner receives it.</p>' +
      '<form id="enquiryForm" novalidate>' +
      '<div class="form-row"><label>Full name<input id="eqName" type="text" placeholder="e.g. Toufiq M"><span class="err" id="err-eqName"></span></label>' +
      '<label>Mobile (10 digits)<input id="eqMobile" type="tel" inputmode="numeric" maxlength="10" placeholder="e.g. 9876543210"><span class="err" id="err-eqMobile"></span></label></div>' +
      '<div class="form-row"><label>Email<input id="eqEmail" type="email" placeholder="e.g. you@example.com"><span class="err" id="err-eqEmail"></span></label>' +
      '<label>Preferred visit date<input id="eqDate" type="date"><span class="err" id="err-eqDate"></span></label></div>' +
      '<label>Message (optional)<textarea id="eqMessage" rows="3" placeholder="I want to visit this weekend..."></textarea><span class="err" id="err-eqMessage"></span></label>' +
      '<p id="enquiryMsg" class="msg" role="status"></p>' +
      '<button type="submit" class="btn primary">Save Demo Enquiry</button></form>';
    $("modalBack").hidden = false;
    bindModal(p);
  }
  function bindModal(p) {
    $("modalFav").addEventListener("click", function () { toggleFav(p.id); openModal(p.id); });
    $("modalCompare").addEventListener("click", function () {
      var res = toggleCompare(p.id);
      if (!res.ok) { window.alert(res.error); return; }
      openModal(p.id);
    });
    ["emiLoan", "emiRate", "emiYears"].forEach(function (fid) {
      var el = $(fid);
      if (!el) return;
      el.addEventListener("input", function () {
        var loan = parseFloat($("emiLoan").value), rate = parseFloat($("emiRate").value), years = parseFloat($("emiYears").value);
        var msg = $("emiMsg");
        if (!(loan > 0) || !(rate >= 0 && rate <= 30) || !(years >= 1 && years <= 35)) {
          msg.textContent = "Enter a loan above Rs.0, rate 0 to 30%, tenure 1 to 35 years.";
          msg.className = "msg bad"; return;
        }
        msg.textContent = ""; msg.className = "msg";
        var e = computeEmi(loan, rate, years);
        $("emiMonthly").textContent = rs(e.emi);
        $("emiInterest").textContent = rs(e.totalInterest);
        $("emiTotal").textContent = rs(e.totalPayable);
      });
    });
    $("enquiryForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = { name: $("eqName").value, mobile: $("eqMobile").value.trim(), email: $("eqEmail").value.trim(), date: $("eqDate").value, message: $("eqMessage").value };
      var errors = validateEnquiry(v);
      ["eqName", "eqMobile", "eqEmail", "eqDate", "eqMessage"].forEach(function (f) { $("err-" + f).textContent = errors[f] || ""; });
      var msg = $("enquiryMsg");
      if (Object.keys(errors).length) { msg.textContent = "Please fix the highlighted fields."; msg.className = "msg bad"; return; }
      state.enquiries.unshift({
        id: "e" + Date.now().toString(36), propertyId: p.id, propertyTitle: p.title,
        name: v.name.trim(), mobile: v.mobile, email: v.email, date: v.date, message: v.message.trim(),
        sentOn: new Date().toLocaleString("en-IN")
      });
      save(); renderEnquiries();
      msg.textContent = "Demo enquiry saved. See the My Enquiries tab. Nobody was contacted.";
      msg.className = "msg ok";
      ev.target.reset();
    });
  }
  function closeModal() { $("modalBack").hidden = true; ui.modalId = null; }
  $("modalClose").addEventListener("click", closeModal);
  $("modalBack").addEventListener("click", function (e) { if (e.target === this) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  /* ---------- events ---------- */
  function switchTab(name) {
    document.querySelectorAll(".tab").forEach(function (t) { t.classList.toggle("active", t.dataset.tab === name); });
    document.querySelectorAll(".tabpane").forEach(function (p) { p.classList.toggle("active", p.id === "tab-" + name); });
  }
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () { switchTab(t.dataset.tab); });
  });
  $("fCity").innerHTML = '<option value="All">All cities</option>' + CITIES.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
  $("spCity").innerHTML = '<option value="">Select city</option>' + CITIES.map(function (c) { return "<option>" + esc(c) + "</option>"; }).join("");
  var budget = $("fBudget");
  budget.max = BUDGET_STOPS.length - 1;
  budget.value = ui.budgetIdx;
  $("search").addEventListener("input", function () { ui.search = this.value; renderGrid(); });
  $("fMode").addEventListener("change", function () { ui.mode = this.value; renderGrid(); });
  $("fCity").addEventListener("change", function () { ui.city = this.value; renderGrid(); });
  $("fType").addEventListener("change", function () { ui.type = this.value; renderGrid(); });
  $("fBhk").addEventListener("change", function () { ui.bhk = parseInt(this.value, 10); renderGrid(); });
  $("fFurnish").addEventListener("change", function () { ui.furnish = this.value; renderGrid(); });
  budget.addEventListener("input", function () { ui.budgetIdx = parseInt(this.value, 10); budgetLabel(); renderGrid(); });
  $("sortSel").addEventListener("change", function () { ui.sort = this.value; renderGrid(); });
  $("favOnly").addEventListener("change", function () { ui.favOnly = this.checked; renderGrid(); });
  $("btnResetFilters").addEventListener("click", function () {
    ui.search = ""; ui.mode = "All"; ui.city = "All"; ui.type = "All"; ui.bhk = 0;
    ui.furnish = "All"; ui.budgetIdx = BUDGET_STOPS.length - 1; ui.sort = "featured"; ui.favOnly = false;
    $("search").value = ""; $("fMode").value = "All"; $("fCity").value = "All"; $("fType").value = "All";
    $("fBhk").value = "0"; $("fFurnish").value = "All"; budget.value = ui.budgetIdx;
    $("sortSel").value = "featured"; $("favOnly").checked = false;
    renderAll();
  });
  $("grid").addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (!card) return;
    var id = card.dataset.id;
    if (e.target.closest(".viewBtn")) openModal(id);
    else if (e.target.closest(".favBtn")) toggleFav(id);
    else if (e.target.closest(".compareBtn")) {
      var res = toggleCompare(id);
      if (!res.ok) window.alert(res.error);
    }
  });
  $("compareWrap").addEventListener("click", function (e) {
    var b = e.target.closest(".cmpRemove");
    if (!b) return;
    toggleCompare(b.dataset.id);
  });
  $("btnClearCompare").addEventListener("click", function () { state.compare = []; save(); renderAll(); });
  $("spMode").addEventListener("change", function () {
    $("spPriceHint").textContent = this.value === "Rent" ? "rent per month for Rent" : "total price for Buy";
  });
  function resetSellForm() {
    ui.editingId = null;
    $("sellForm").reset();
    $("sellTitle").textContent = "List Your Property (demo)";
    $("btnSellSubmit").textContent = "Publish Demo Listing";
    $("btnSellCancel").hidden = true;
    $("spPriceHint").textContent = "total price for Buy";
  }
  $("btnSellCancel").addEventListener("click", function () { resetSellForm(); $("sellMsg").textContent = ""; });
  $("sellForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var v = {
      title: $("spTitle").value, mode: $("spMode").value, type: $("spType").value,
      city: $("spCity").value, locality: $("spLocality").value,
      bhk: parseFloat($("spBhk").value), area: parseFloat($("spArea").value),
      price: parseFloat($("spPrice").value), furnish: $("spFurnish").value,
      mobile: $("spMobile").value.trim(), desc: $("spDesc").value
    };
    var errors = validateSell(v);
    ["spTitle", "spCity", "spLocality", "spBhk", "spArea", "spPrice", "spMobile", "spDesc"].forEach(function (f) {
      $("err-" + f).textContent = errors[f] || "";
    });
    var msg = $("sellMsg");
    if (Object.keys(errors).length) { msg.textContent = "Please fix the highlighted fields."; msg.className = "msg bad"; return; }
    var data = {
      title: v.title.trim(), mode: v.mode, type: v.type, city: v.city, locality: v.locality.trim(),
      bhk: v.bhk, area: Math.round(v.area), price: Math.round(v.price), furnish: v.furnish,
      facing: "-", floor: "-", age: "Listed by you", featured: false, amenities: ["Listed by owner (demo)"],
      desc: v.desc.trim(), own: true, mobile: v.mobile
    };
    if (ui.editingId) {
      var idx = state.own.findIndex(function (p) { return p.id === ui.editingId; });
      if (idx >= 0) { data.id = ui.editingId; state.own[idx] = data; }
      msg.textContent = "Listing updated. See it in Browse.";
    } else {
      data.id = "own" + Date.now().toString(36);
      state.own.unshift(data);
      msg.textContent = "Demo listing published in this browser. See it in Browse.";
    }
    msg.className = "msg ok";
    save(); resetSellForm(); renderAll();
    $("sellMsg").textContent = msg.textContent; $("sellMsg").className = "msg ok";
  });
  $("myListings").addEventListener("click", function (e) {
    var row = e.target.closest(".my-row");
    if (!row) return;
    var p = findListing(row.dataset.id);
    if (!p) return;
    if (e.target.classList.contains("delOwn")) {
      state.own = state.own.filter(function (x) { return x.id !== p.id; });
      state.favs = state.favs.filter(function (x) { return x !== p.id; });
      state.compare = state.compare.filter(function (x) { return x !== p.id; });
      if (ui.editingId === p.id) resetSellForm();
      save(); renderAll();
    } else if (e.target.classList.contains("editOwn")) {
      ui.editingId = p.id;
      $("spTitle").value = p.title; $("spMode").value = p.mode; $("spType").value = p.type;
      $("spCity").value = p.city; $("spLocality").value = p.locality; $("spBhk").value = p.bhk;
      $("spArea").value = p.area; $("spPrice").value = p.price; $("spFurnish").value = p.furnish;
      $("spMobile").value = p.mobile; $("spDesc").value = p.desc;
      $("sellTitle").textContent = "Edit Your Listing";
      $("btnSellSubmit").textContent = "Save Changes";
      $("btnSellCancel").hidden = false;
      $("spPriceHint").textContent = p.mode === "Rent" ? "rent per month for Rent" : "total price for Buy";
      switchTab("sell");
    }
  });
  $("enquiryList").addEventListener("click", function (e) {
    if (!e.target.classList.contains("delEnquiry")) return;
    var id = e.target.closest(".enquiry").dataset.id;
    state.enquiries = state.enquiries.filter(function (x) { return x.id !== id; });
    save(); renderEnquiries();
  });
  $("btnClearEnquiries").addEventListener("click", function () { state.enquiries = []; save(); renderEnquiries(); });

  load();
  renderAll();
  window.__app = {
    state: state, ui: ui, listings: listings, visibleListings: visibleListings,
    computeEmi: computeEmi, formatPrice: formatPrice, ppsf: ppsf,
    validateEnquiry: validateEnquiry, validateSell: validateSell,
    toggleFav: toggleFav, toggleCompare: toggleCompare, openModal: openModal,
    BUDGET_STOPS: BUDGET_STOPS, switchTab: switchTab
  };
})();
