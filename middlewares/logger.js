import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const logFilePath = path.join(__dirname, '../server.log');

function loggingMiddleware(req, res, next) {
    const start = Date.now();
    res.on('finish', () => {
        const log = `${new Date().toISOString()} | ${req.method} ${req.originalUrl} | Status: ${res.statusCode} | Time: ${Date.now() - start}ms\n`;
        fs.appendFileSync(logFilePath, log);
    });
    next();
}

export default loggingMiddleware;