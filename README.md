# Real Estate Platform — MVC Full-Stack Web App 🚧

A full-stack real estate web application built using **Node.js**, **Express**, and the **Model-View-Controller (MVC)** architectural pattern. This project enables property management and user interaction with secure authentication workflows.

> **Project Status:** 🟡 *In Active Development* — User authentication is complete, and the property creation workflow, Sequelize models, CLI database seeders, and admin dashboard are currently underway.

## ✨ Implemented Features

- **User Registration:** Account creation with form validation (`express-validator`), password hashing (`bcrypt`), and email confirmation tokens.
- **Secure Login & JWT Authentication:** Stateless user authentication powered by **JSON Web Tokens (`jsonwebtoken`)** stored in HTTP-only cookies (`cookie-parser`), alongside CSRF protection (`csurf`).
- **Route Protection Middleware:** Custom authentication middleware verifying active JWT sessions to protect private views and user dashboards.
- **Password Recovery:** Automated password reset workflow via email verification tokens powered by `Nodemailer`.
- **Database Models & Concurrent CLI Seeding:** Relational Sequelize models (`Usuario`, `Propiedad`, `Categoria`, `Precio`) in MySQL paired with a CLI-driven `seed/` module (`categorias.js`, `precios.js`, and `seeder.js`) supporting `-i` import flags via `process.argv` and concurrent bulk insertion using `Promise.all()`.
- **Property Management & Creation Flow:** Dedicated routing (`propiedadesRoutes`), controller handlers (`admin`, `crear`), administration panel (`admin.pug`), and property creation form (`crear.pug`) featuring ad title, description (`textarea`), category, price, dynamically rendered Pug selectors (`while` loops) for bedrooms, parking spaces, and bathrooms (WC), and an interactive **Leaflet** map (`#mapa`) with a draggable pin (`L.marker`) that extracts real-time latitude/longitude coordinates, performs reverse geocoding (`Esri Leaflet Geocoder`), displays the resolved street address in the UI (`.calle`) and marker popup (`LongLabel`), and populates hidden form inputs (`#calle`, `#lat`, `#lng`) for database persistence.
- **Client-Side Asset Bundling & Concurrent Watchers:** Modular JavaScript (`src/js/mapa.js`) compiled via Webpack (`webpack.config.js`) alongside Tailwind CSS (`PostCSS`), unified under a single concurrent watch script (`concurrently`).
- **Modular Layout & Conditional Navigation:** Reusable Pug header partial (`header.pug`) dynamically rendered via state flags (`barra`), plus extensible `block styles` and `block scripts` hooks in the base layout (`index.pug`) for view-specific CSS libraries and client-side scripts.
- **MVC Architecture:** Clean separation of concerns across Models, Views, Controllers, and Routing layers.
- **Server-Side Rendering & Styling:** Dynamic templates rendered with Pug and styled with Tailwind CSS.

## 🗺️ Upcoming Roadmap

- [ ] Add database wipe/reset CLI flag to seeder, Sequelize model associations, and backend validation/persistence for new property listings.
- [ ] Property image uploads (Dropzone / Multer) and gallery views.
- [ ] Full CRUD operations (edit, delete, and toggle publication status) from the user dashboard.
- [ ] Public property catalog with search and category filters.

## 🛠️ Tech Stack

- **Backend Runtime & Framework:** Node.js, Express.js
- **Architecture:** Model-View-Controller (MVC)
- **View Engine:** Pug
- **Styling, Bundling & Tooling:** Tailwind CSS (PostCSS), Webpack (`webpack`, `webpack-cli`), `concurrently`
- **Database & ORM:** MySQL (`mysql2`) & Sequelize
- **Authentication & Security:** `jsonwebtoken` (JWT), `bcrypt`, `csurf`, `cookie-parser`, `express-validator`
- **Maps & Geolocation:** Leaflet.js & Esri Leaflet Geocoder
- **Utilities & Email:** `dotenv`, `Nodemailer` (Mailtrap)

## ⚙️ Development & Local Setup

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/jesusmoreno71/real-estate-mvc.git](https://github.com/jesusmoreno71/real-estate-mvc.git)