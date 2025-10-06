import 'dotenv/config'

import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { db } from './dabtabase/db.js';
const app = express();
const PORT = process.env.PORT;


import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename)

app.use(cors());
app.use(bodyParser.json());

// Cho phép truy cập tệp tĩnh trong thư mục "public"
app.use(express.static(path.join(__dirname, 'public')));

// Ensure the DB is connected before starting the server
db.initialize()
    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
        process.exit(1);
    });

// Setup EJS
app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

// Route chính
import shopifyRoutes from "./routes/shopify/auth.js";
import webhookShopifyRoutes from "./routes/shopify/webhook.js";
import settingsRoutes from './routes/settings.js'
import verifySessionToken from './midlewares/sessionToken.js';
import llmsRoutes from './routes/llms.js'

app.use("/api/shopify", shopifyRoutes);
app.use("/api/shopify", webhookShopifyRoutes);
app.use("/api/settings", verifySessionToken, settingsRoutes)
app.use("/ai/llms.txt", llmsRoutes)

// API 404 (trả JSON đúng chuẩn)
app.use((req, res, next) => {
    if (req.path.startsWith('/api/')) {
        return res.status(404).json({ error: 'Not found' })
    }
    next()
})

// SPA fallback (để CUỐI CÙNG)
app.get(/^\/(?!api\/).*/, (_req, res) => {
    res.render('index', {
        SHOPIFY_API_KEY: process.env.SHOPIFY_API_KEY
    })
})

app.listen(PORT, () => {
    console.log(`Server running at alo http://localhost:${PORT}`);
});
