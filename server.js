import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import loggingMiddleware from './middlewares/logger.js';
import shorturlsRoutes from './routes/shorturls.js';

dotenv.config();
const app = express();

app.use(express.json());
app.use(loggingMiddleware);

// 📌 Landing page route
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>URL Shortener Microservice</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f4f4;
                    color: #333;
                    max-width: 800px;
                    margin: auto;
                    padding: 20px;
                }
                h1 {
                    color: #4CAF50;
                    text-align: center;
                }
                h2 {
                    margin-top: 30px;
                    color: #444;
                }
                ul {
                    background: #fff;
                    padding: 15px;
                    border-radius: 8px;
                    list-style: none;
                    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                }
                li {
                    margin-bottom: 15px;
                    padding-bottom: 10px;
                    border-bottom: 1px solid #ddd;
                }
                li:last-child {
                    border-bottom: none;
                }
                code {
                    background: #eee;
                    padding: 2px 6px;
                    border-radius: 4px;
                }
                pre {
                    background: #272822;
                    color: #f8f8f2;
                    padding: 10px;
                    border-radius: 6px;
                    overflow-x: auto;
                }
                footer {
                    text-align: center;
                    font-size: 0.9em;
                    margin-top: 40px;
                    color: #777;
                }
            </style>
        </head>
        <body>
            <h1>🚀 URL Shortener Microservice</h1>
            <p>Welcome! This is your HTTP URL Shortener API.</p>
            <h2>Available Endpoints:</h2>
            <ul>
                <li>
                    <strong>POST <code>/shorturls</code></strong> – Create a new short URL<br>
                    <em>Body (JSON):</em> { "url": "https://example.com", "validity": 60, "shortcode": "custom" }
                </li>
                <li>
                    <strong>GET <code>/shorturls/:shortcode</code></strong> – Get stats for a shortcode
                </li>
                <li>
                    <strong>GET <code>/:shortcode</code></strong> – Redirect to the original URL
                </li>
            </ul>
            <h2>Example cURL Request:</h2>
            <pre>
curl -X POST http://localhost:${process.env.PORT || 3000}/shorturls \\
-H "Content-Type: application/json" \\
-d '{"url":"https://example.com","validity":60}'
            </pre>
            <footer>© ${new Date().getFullYear()} URL Shortener Microservice</footer>
        </body>
        </html>
    `);
});

// 📌 API routes
app.use('/', shorturlsRoutes);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB connected');
        app.listen(process.env.PORT, () => {
            console.log(`Server running at ${process.env.HOST}`);
        });
    })
    .catch(err => console.error(err));