# URL Shortener Microservice

A simple **URL Shortener Microservice** built with Node.js, Express, and MongoDB.  
This project allows users to shorten long URLs, set expiry times, and track click analytics with geo‑location data.

---

## 🚀 Features
- Shorten long URLs into unique shortcodes.
- Auto-expiry for shortened URLs (default: 30 minutes).
- Redirect users seamlessly to the original link.
- Track number of clicks and basic analytics (timestamp, referrer, location).
- Simple landing page with project explanation.
- RESTful API with JSON responses.

---

## 🛠️ Technologies Used
- **Node.js + Express** – REST API framework
- **MongoDB + Mongoose** – Database & schema management
- **Nanoid** – Unique shortcode generator
- **Axios** – Geo‑location API calls
- **dotenv** – Environment configuration
- **Custom Middleware** – Request logging

---

## 📂 Project Structure
```
url-shortener-microservice/
│── controllers/        # Business logic for routes
│── models/             # Mongoose schemas
│── routes/             # API route definitions
│── middlewares/        # Custom logger middleware
│── public/             # Static landing page (HTML, CSS)
│── .env                # Environment variables
│── server.js           # Entry point of the app
│── package.json        # Dependencies & scripts
│── README.md           # Project documentation
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/A2305322041.git
cd A2305322041/url-shortener-microservice
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the project root with:
```
PORT=3000
HOST=http://localhost:3000
MONGO_URI=<your-mongodb-connection-string>
GEO_API_KEY=<your-geo-api-key>
```

### 4. Start the server
```bash
npm start
```
Server will run at: `http://localhost:3000`

---

## 📡 API Endpoints

### 1. Create a short URL
**POST** `/shorturls`
```json
{
  "originalUrl": "https://example.com",
  "expiry": "2025-08-26T12:00:00Z"
}
```

### 2. Access short URL
**GET** `/:shortcode` → Redirects to original URL

### 3. Get analytics
**GET** `/shorturls/:shortcode/analytics` → Returns click count & logs

---

## 🧪 Testing with Postman
- **POST** → `http://localhost:3000/shorturls`
- **GET** → `http://localhost:3000/<shortcode>`
- **GET** → `http://localhost:3000/shorturls/<shortcode>/analytics`

Set **Headers → Content-Type: application/json** for POST requests.

---

## 📜 License
This project is licensed under the MIT License.

---

## 👤 Author
Developed by **Arush Singh**
