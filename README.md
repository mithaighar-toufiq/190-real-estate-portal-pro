# #190 Real Estate Portal Pro - Advanced

**Nivaas Properties** - a real estate portal in plain HTML, CSS, and JavaScript. Open `index.html` directly in a browser (file:// works). No server, no CDN, no external assets, fonts, images, or APIs. Property artwork is generated inline SVG (apartment skyline, villa, or plot) per listing.

Built by MITHAIGHAR TOUFIQ

## Honesty note - demo portal

This is a **demo portal with sample property listings and sample prices in INR**. These are not real properties for sale or rent, no broker or owner is contacted, and no transaction, booking, or site visit happens here. Enquiries and your own listings are saved only in this browser. A banner at the top of the page and the footer repeat this.

## Features

- 18 sample listings across 10 Indian cities (Ahmedabad, Bengaluru, Chennai, Delhi, Hyderabad, Jaipur, Kochi, Lucknow, Mumbai, Pune): apartments, villas, independent houses, and plots, for Buy and Rent
- Indian price formatting: buy prices in Lakh and Crore (for example Rs.1.28 Crore, Rs.48 Lakh), rent per month, and rate per sq ft on every card
- Filters: search by title/locality/city, Buy/Rent, city, property type, minimum BHK, furnishing, maximum budget slider with INR stops, favourites-only, plus sorting by featured, price, area, or rate per sq ft, and one-click filter reset
- Property detail modal with full specs (type, BHK, area, furnishing, facing, floor, age, demo contact), description, and amenities
- Home loan EMI calculator on Buy listings: loan amount (defaults to 80% of price), interest rate, and tenure, showing monthly EMI, total interest, and total payable with input validation; labelled as an estimate
- Favourites with an SVG heart toggle, persisted across reloads
- Compare up to 3 properties side by side in a table; best price, rate per sq ft, area, BHK, and amenity count are highlighted; a fourth property is rejected with a message
- Enquiry form in the detail modal with validation: name, 10-digit Indian mobile starting with 6-9, email format, preferred visit date not in the past, optional message; saved enquiries can be reviewed and deleted in My Enquiries
- Sell / Rent Out flow: add your own listing with validation (title length, city, locality, BHK rules including 0 only for plots, minimum area, price sanity checks that catch lakh-vs-full-price mistakes, mobile, description); your listings appear in Browse, can be edited with a prefilled form, and can be deleted (which also clears them from favourites and compare)
- Header stats: listing count, cities covered, average buy rate per sq ft, your favourites count
- All user-entered text is HTML-escaped before rendering
- Persistence in localStorage (your listings, favourites, compare selection, enquiries), guarded with try/catch so the page still runs where storage is unavailable; stored data is shape-validated on load
- Responsive layout for phone and desktop

## How to run

Double-click `index.html`, or open it with any modern browser. Everything works offline.

## Architecture

- `index.html` - page structure: header stats, demo banner, four tabs (Browse, Compare, Sell / Rent Out, My Enquiries), detail modal shell, footer credit
- `style.css` - navy, brass, and sand theme; listing cards, filter bar, compare table, modal, EMI box; responsive breakpoints
- `script.js` - single IIFE: seed listings, price/EMI math, filter and sort logic, favourites/compare state, modal with EMI calculator and enquiry form, sell/edit/delete flow, guarded localStorage persistence

## Honest limits

- Sample data only: listings, prices, and contact numbers are invented for demonstration
- EMI figures are estimates from the standard amortisation formula; real bank rates, eligibility, processing fees, and insurance are not included
- No map, no photos, no verification of ownership or legal title, no broker network, and no backend; nothing leaves this browser
- Budget slider applies the same INR cap to buy prices and monthly rents, so low stops mainly surface rental listings
