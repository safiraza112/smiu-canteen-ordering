# SMIU Canteen Ordering

A simple and user-friendly canteen ordering web app for SMIU students. Browse the menu, add food to the cart, watch the total update live, and place an order, all from a phone or laptop.

**Open Task - Web Technologies (Labs 08, 09 and 10)**

| | |
|---|---|
| **Name** | Safi Raza |
| **Roll No.** | BSE-24S-069 |
| **Section** | 6 (B) |

## Features

- Menu of 18 items in 3 categories (Meals, Snacks, Drinks)
- Live search and category filter
- Cart with add, remove and clear, with a live total and item count
- Checkout in a Bootstrap modal with a validated form (no empty fields, valid email, password of at least 6 characters)
- Error messages shown on the page (no `alert()`) and a success alert after ordering
- Dark mode toggle
- Complaint box in the footer
- Responsive at phone (360px), tablet (768px) and desktop (1200px)

## Technologies

- HTML5
- Bootstrap 5.3.3 (CDN)
- JavaScript (ES6)
- jQuery 3.7.1

All menu data is stored in a JavaScript array. No PHP or database is used.

## Project Structure

```
index.html
css/
  style.css
js/
  script.js
images/
  (food photos, logo, hero image)
```

## How to Run

1. Download or clone this repository.
2. Open `index.html` in any web browser (an internet connection is needed for the Bootstrap and jQuery CDN files).

## Lab Concepts Used

| Lab | Concept | Where |
|---|---|---|
| 10 | Bootstrap navbar, hero, cards, modal, alert, footer | `index.html` |
| 08 | `let`/`const`, functions, events, form validation | `js/script.js` |
| 09/11 | `$(document).ready()`, selectors, `.attr()`, `.prop()`, `.append()`, `.remove()`, effects | `js/script.js` |
| Own feature | Search, category filter, dark mode | `js/script.js` |

## Author

Safi Raza (BSE-24S-069), Sindh Madressatul Islam University
