# Real Estate Platform — MVC Full-Stack Web App 🚧

A full-stack real estate web application built using **Node.js**, **Express**, and the **Model-View-Controller (MVC)** architectural pattern. This project enables property management and user interaction with secure authentication workflows.

> **Project Status:** 🟡 *In Active Development* — Core user authentication modules are currently implemented.

## ✨ Implemented Features

- **User Registration:** Account creation with form validation (`express-validator`), password hashing (`bcrypt`), and email confirmation tokens.
- **Secure Login:** User authentication flow with cookie session handling (`cookie-parser`) and CSRF protection (`csurf`).
- **Password Recovery:** Automated password reset workflow via email verification tokens powered by `Nodemailer`.
- **MVC Architecture:** Clean separation of concerns across Models, Views, Controllers, and Routing layers.
- **Server-Side Rendering & Styling:** Dynamic templates rendered with Pug and styled with Tailwind CSS.

## 🗺️ Upcoming Roadmap

- [ ] User dashboard for property management (CRUD operations).
- [ ] Property image uploads and gallery views.
- [ ] Public property catalog with search and category filters.
- [ ] Interactive map integration for property locations.
- [ ] Direct messaging system between buyers and sellers.

## 🛠️ Tech Stack

- **Backend Runtime & Framework:** Node.js, Express.js
- **Architecture:** Model-View-Controller (MVC)
- **View Engine:** Pug
- **Styling:** Tailwind CSS (compiled via PostCSS)
- **Database & ORM:** MySQL (`mysql2`) & Sequelize
- **Security & Utilities:** `bcrypt`, `csurf`, `cookie-parser`, `express-validator`, `dotenv`, `Nodemailer` (Mailtrap)

## ⚙️ Development & Local Setup

To run this project locally:

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/jesusmoreno71/real-estate-mvc.git](https://github.com/jesusmoreno71/real-estate-mvc.git)