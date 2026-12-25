# 190 Real Estate Portal Pro (Nivaas Properties)

Built by MITHAIGHAR TOUFIQ

Real Node.js backend (Express) for this project, serving the frontend from `public/` and a REST API backed by a JSON file store (`data.json`, auto-created with seed data on first run).

Demo portal: sample property listings and prices in INR. No real property, broker contact or transaction.

## How to run

```bash
npm install
npm start
```

Then open http://localhost:3000 in a browser. Set the `PORT` environment variable to use a different port, for example `PORT=4000 npm start`.

## API endpoints

- `GET /health` - health check
- `GET /api/properties` - list properties (optional ?city=, ?type=, ?listingType=buy|rent, ?minBhk=, ?maxPrice=, ?search=)
- `GET /api/properties/:id` - one property with pricePerSqft
- `POST /api/properties` - body {title, city, locality, type, listingType, bhk, areaSqft, price, furnishing, description} (price per month for rent)
- `PUT /api/properties/:id` - update a property
- `DELETE /api/properties/:id` - delete a property and its enquiries
- `POST /api/properties/:id/enquiries` - body {name, phone, email, visitDate, message}
- `GET /api/enquiries` - list enquiries (optional ?propertyId= filter)
- `DELETE /api/enquiries/:id` - delete an enquiry
- `POST /api/emi-calculator` - body {principal, annualRatePercent, tenureYears}, returns monthly EMI estimate

Invalid input returns 400, a missing record returns 404, and a conflicting state change returns 409. Errors are JSON: `{ "error": "..." }`.

## Data store

`data.json` is created automatically with seed data when the server first starts and is updated on every write. Delete it to reset to the seed data. It is gitignored, along with `node_modules/`.
