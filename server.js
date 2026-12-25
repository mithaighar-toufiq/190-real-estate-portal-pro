// 190 Real Estate Portal Pro (Nivaas Properties) - Express REST API backend
// Built by MITHAIGHAR TOUFIQ
// Demo portal: sample listings and prices in INR, no real transaction happens.
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

function seed() {
  return {
    nextPropertyId: 5, nextEnquiryId: 2,
    properties: [
      { id: 1, title: '3 BHK Apartment in Whitefield', city: 'Bengaluru', locality: 'Whitefield', type: 'Apartment', listingType: 'buy', bhk: 3, areaSqft: 1450, price: 12800000, furnishing: 'Semi-Furnished', description: 'Demo listing near IT parks.' },
      { id: 2, title: '2 BHK Flat in Kukatpally', city: 'Hyderabad', locality: 'Kukatpally', type: 'Apartment', listingType: 'rent', bhk: 2, areaSqft: 1050, price: 22000, furnishing: 'Fully Furnished', description: 'Demo rental listing, price is per month.' },
      { id: 3, title: '4 BHK Villa in Hinjewadi', city: 'Pune', locality: 'Hinjewadi', type: 'Villa', listingType: 'buy', bhk: 4, areaSqft: 2800, price: 24500000, furnishing: 'Unfurnished', description: 'Demo villa listing.' },
      { id: 4, title: 'Residential Plot in Devanahalli', city: 'Bengaluru', locality: 'Devanahalli', type: 'Plot', listingType: 'buy', bhk: 0, areaSqft: 2400, price: 9600000, furnishing: 'Unfurnished', description: 'Demo plot listing.' }
    ],
    enquiries: [
      { id: 1, propertyId: 1, name: 'Demo Buyer', phone: '9876543210', email: 'demo@example.com', visitDate: null, message: 'Interested, please call.', createdAt: new Date().toISOString() }
    ]
  };
}
let db;
try { db = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')); }
catch { db = seed(); save(); }
function save() { fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2)); }

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const bad = (res, msg) => res.status(400).json({ error: msg });
const notFound = (res, what) => res.status(404).json({ error: what + ' not found' });
const withRate = p => ({ ...p, pricePerSqft: p.areaSqft ? Math.round(p.price / p.areaSqft) : null });

app.get('/health', (req, res) => res.json({ status: 'ok', service: '190-real-estate-portal-pro' }));

app.get('/api/properties', (req, res) => {
  let list = db.properties;
  const q = req.query;
  if (q.city) list = list.filter(p => p.city.toLowerCase() === String(q.city).toLowerCase());
  if (q.type) list = list.filter(p => p.type.toLowerCase() === String(q.type).toLowerCase());
  if (q.listingType) list = list.filter(p => p.listingType === q.listingType);
  if (q.minBhk) list = list.filter(p => p.bhk >= Number(q.minBhk));
  if (q.maxPrice) list = list.filter(p => p.price <= Number(q.maxPrice));
  if (q.search) {
    const s = String(q.search).toLowerCase();
    list = list.filter(p => (p.title + ' ' + p.locality + ' ' + p.city).toLowerCase().includes(s));
  }
  res.json(list.map(withRate));
});

app.get('/api/properties/:id', (req, res) => {
  const p = db.properties.find(x => x.id === Number(req.params.id));
  if (!p) return notFound(res, 'Property');
  res.json(withRate(p));
});

function validateProperty(b) {
  if (!b || !b.title || typeof b.title !== 'string' || !b.title.trim()) return 'title is required';
  if (!b.city || typeof b.city !== 'string' || !b.city.trim()) return 'city is required';
  if (!['buy', 'rent'].includes(b.listingType)) return 'listingType must be buy or rent';
  if (typeof b.price !== 'number' || b.price <= 0) return 'price must be a positive number (INR; per month for rent)';
  if (typeof b.areaSqft !== 'number' || b.areaSqft <= 0) return 'areaSqft must be a positive number';
  if (b.bhk !== undefined && (!Number.isInteger(b.bhk) || b.bhk < 0 || b.bhk > 20)) return 'bhk must be an integer between 0 and 20';
  return null;
}
function propertyFrom(body, base) {
  return {
    title: (body.title || base.title).trim(), city: (body.city || base.city).trim(),
    locality: body.locality === undefined ? (base.locality || '') : body.locality,
    type: body.type === undefined ? (base.type || 'Apartment') : body.type,
    listingType: body.listingType || base.listingType,
    bhk: body.bhk === undefined ? (base.bhk || 0) : body.bhk,
    areaSqft: body.areaSqft === undefined ? base.areaSqft : body.areaSqft,
    price: body.price === undefined ? base.price : body.price,
    furnishing: body.furnishing === undefined ? (base.furnishing || 'Unfurnished') : body.furnishing,
    description: body.description === undefined ? (base.description || '') : body.description
  };
}

app.post('/api/properties', (req, res) => {
  const err = validateProperty(req.body);
  if (err) return bad(res, err);
  const p = { id: db.nextPropertyId++, ...propertyFrom(req.body, {}) };
  db.properties.push(p); save();
  res.status(201).json(withRate(p));
});

app.put('/api/properties/:id', (req, res) => {
  const p = db.properties.find(x => x.id === Number(req.params.id));
  if (!p) return notFound(res, 'Property');
  const merged = { ...p, ...req.body };
  const err = validateProperty(merged);
  if (err) return bad(res, err);
  Object.assign(p, propertyFrom(req.body, p));
  save(); res.json(withRate(p));
});

app.delete('/api/properties/:id', (req, res) => {
  const i = db.properties.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return notFound(res, 'Property');
  const [removed] = db.properties.splice(i, 1);
  db.enquiries = db.enquiries.filter(e => e.propertyId !== removed.id);
  save(); res.json({ deleted: removed });
});

app.post('/api/properties/:id/enquiries', (req, res) => {
  const p = db.properties.find(x => x.id === Number(req.params.id));
  if (!p) return notFound(res, 'Property');
  const { name, phone, email, visitDate, message } = req.body || {};
  if (!name || typeof name !== 'string' || !name.trim()) return bad(res, 'name is required');
  if (!phone || !/^[6-9]\d{9}$/.test(String(phone))) return bad(res, 'phone must be a 10-digit Indian mobile starting with 6-9');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad(res, 'email format is invalid');
  if (visitDate && isNaN(Date.parse(visitDate))) return bad(res, 'visitDate must be a valid date');
  const enquiry = {
    id: db.nextEnquiryId++, propertyId: p.id, name: name.trim(), phone: String(phone),
    email: email || null, visitDate: visitDate || null, message: message || '',
    createdAt: new Date().toISOString()
  };
  db.enquiries.push(enquiry); save();
  res.status(201).json(enquiry);
});

app.get('/api/enquiries', (req, res) => {
  let list = db.enquiries;
  if (req.query.propertyId) list = list.filter(e => e.propertyId === Number(req.query.propertyId));
  res.json(list);
});

app.delete('/api/enquiries/:id', (req, res) => {
  const i = db.enquiries.findIndex(x => x.id === Number(req.params.id));
  if (i === -1) return notFound(res, 'Enquiry');
  const [removed] = db.enquiries.splice(i, 1); save();
  res.json({ deleted: removed });
});

app.post('/api/emi-calculator', (req, res) => {
  const { principal, annualRatePercent, tenureYears } = req.body || {};
  if (typeof principal !== 'number' || principal <= 0) return bad(res, 'principal must be a positive number (INR)');
  if (typeof annualRatePercent !== 'number' || annualRatePercent < 0 || annualRatePercent > 50) return bad(res, 'annualRatePercent must be between 0 and 50');
  if (typeof tenureYears !== 'number' || tenureYears <= 0 || tenureYears > 40) return bad(res, 'tenureYears must be between 0 and 40');
  const n = Math.round(tenureYears * 12);
  const r = annualRatePercent / 1200;
  const emi = r === 0 ? principal / n : principal * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  res.json({
    principal, annualRatePercent, tenureYears, months: n,
    monthlyEmi: Math.round(emi), totalPayable: Math.round(emi * n),
    totalInterest: Math.round(emi * n - principal), currency: 'INR',
    note: 'Estimate only, not a loan offer'
  });
});

app.use('/api', (req, res) => notFound(res, 'Endpoint'));
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return bad(res, 'Invalid JSON body');
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => console.log('190 Real Estate Portal Pro running on http://localhost:' + PORT));
