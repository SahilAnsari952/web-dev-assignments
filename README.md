# Web Development Assignments

Code and screenshot PDFs for my web development course assignments (HTML, CSS, JavaScript, Fetch API).

Each assignment folder has its code and the screenshot PDF that was submitted (`AssignmentN-Screenshots.pdf`).

## Screenshots

GitHub's built-in PDF viewer often fails to show these PDFs. Use the **Open PDF** links below (they work on phones too), or open an assignment's folder to see every page as an image:

| Assignment | View pages | PDF |
|---|---|---|
| 2 | [View](Assignment-2-Netflix/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-2-Netflix/Assignment2-Screenshots.pdf) |
| 3 | [View](Assignment-3-HTML-CSS/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-3-HTML-CSS/Assignment3-Screenshots.pdf) |
| 4 | [View](Assignment-4-JavaScript/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-4-JavaScript/Assignment4-Screenshots.pdf) |
| 5 | [View](Assignment-5-JavaScript-HTML5/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-5-JavaScript-HTML5/Assignment5-Screenshots.pdf) |
| 6 | [View](Assignment-6-Promises-Async-Fetch/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-6-Promises-Async-Fetch/Assignment6-Screenshots.pdf) |
| 7 | [View](Assignment-7-ShopEase-Map-Filter-Reduce/README.md) | [Open PDF](https://sahilansari952.github.io/web-dev-assignments/Assignment-7-ShopEase-Map-Filter-Reduce/Assignment7-Screenshots.pdf) |

## Live pages

Open these in any browser, including on a phone:

- Assignment 2 – [Netflix landing page](https://sahilansari952.github.io/web-dev-assignments/Assignment-2-Netflix/)
- Assignment 3 – [Movie layout](https://sahilansari952.github.io/web-dev-assignments/Assignment-3-HTML-CSS/PS2-Movie-Layout/) · [Pop-up box](https://sahilansari952.github.io/web-dev-assignments/Assignment-3-HTML-CSS/PS3-Popup-Box/) · [Responsive footer](https://sahilansari952.github.io/web-dev-assignments/Assignment-3-HTML-CSS/PS4-Responsive-Footer/) · [Tom & Jerry](https://sahilansari952.github.io/web-dev-assignments/Assignment-3-HTML-CSS/PS5-Tom-and-Jerry/)
- Assignment 5 – [Product cards](https://sahilansari952.github.io/web-dev-assignments/Assignment-5-JavaScript-HTML5/1-Product-Cards/) · [localStorage Q1–Q5](https://sahilansari952.github.io/web-dev-assignments/Assignment-5-JavaScript-HTML5/2-LocalStorage/) · [TechFest registration](https://sahilansari952.github.io/web-dev-assignments/Assignment-5-JavaScript-HTML5/3-College-Event-Registration/) · [Explore Manali](https://sahilansari952.github.io/web-dev-assignments/Assignment-5-JavaScript-HTML5/4-Travel-Destination-Portal/)
- Assignment 7 – [ShopEase store](https://sahilansari952.github.io/web-dev-assignments/Assignment-7-ShopEase-Map-Filter-Reduce/ShopEase/)

The Assignment 6 Student Management System needs its Python server, so it only runs on your own computer (see "How to run").

## Assignments

| # | Folder | Topics | What's inside |
|---|--------|--------|---------------|
| 2 | [Assignment-2-Netflix](Assignment-2-Netflix) | HTML, CSS, Flexbox, `<details>` FAQ | Netflix-style landing page |
| 3 | [Assignment-3-HTML-CSS](Assignment-3-HTML-CSS) | Flexbox, Grid, media queries, animations | PS2 movie layout, PS3 pop-up box, PS4 responsive footer, PS5 Tom & Jerry animation (PS1 was the Flexbox Froggy game: screenshots only) |
| 4 | [Assignment-4-JavaScript](Assignment-4-JavaScript) | Arrays, functions, objects | `rearrangeFruits.js`, `studentManagement.js`, `array.js` (functions), `objects.js` |
| 5 | [Assignment-5-JavaScript-HTML5](Assignment-5-JavaScript-HTML5) | DOM, localStorage, semantic HTML5, forms, media | Product cards, localStorage Q1–Q5, TechFest 2027 event registration, Explore Manali travel portal |
| 6 | [Assignment-6-Promises-Async-Fetch](Assignment-6-Promises-Async-Fetch) | Promises, async/await, Fetch API, REST | `q1.js`–`q8.js`, Student Management System with a mock REST API |
| 7 | [Assignment-7-ShopEase-Map-Filter-Reduce](Assignment-7-ShopEase-Map-Filter-Reduce) | Fetch API, `map()`, `filter()`, `reduce()` | ShopEase store (Fake Store API), `map-filter-reduce.js` |

> Assignment 1 is not included.

## How to run

- **HTML/CSS pages:** open the `index.html` file in a browser.
- **JavaScript files (Assignments 4, 6 Q1–Q8, 7):** run with Node.js, e.g. `node array.js`, or paste into the browser console.
- **Student Management System (Assignment 6):**
  ```
  cd Assignment-6-Promises-Async-Fetch/Student-Management-System
  python mock_server.py
  ```
  Then open http://localhost:3000. The API is at http://localhost:3000/students (GET, POST, PUT, DELETE) and stores data in `db.json`.
- **ShopEase (Assignment 7):** open `ShopEase/index.html` (needs internet for https://fakestoreapi.com). The cart is saved in localStorage under `shopEaseCart`.

## Notes

- Image, video and audio files used by some pages (movie posters, Tom & Jerry images, footer logos, product photos, gallery media) are not in this repository, so those spots show alt text or empty players.
- The code for Assignments 2, 3, 4, 6 (Q1–Q8) and 7 (`map-filter-reduce.js`) was recovered from the code shown in the screenshot PDFs.
- The PDFs for Assignment 5 (all four projects), Assignment 6 (Student Management System) and Assignment 7 (ShopEase) show only the finished pages, not the code. That code was rebuilt to match the screenshots, so it may differ in small details from the original.
