import express from "express";
const router = express.Router();
import crypto from "crypto";
const APP_SECRET = process.env.SHOPIFY_APP_SECRET;

// Verify App Proxy signature
function verifyAppProxy(req) {
    const { signature, ...rest } = req.query;
    const payload = Object.keys(rest)
      .sort()
      .map(k => `${k}=${rest[k]}`)
      .join('');
    const digest = crypto.createHmac('sha256', APP_SECRET).update(payload).digest('hex');
    try {
      return crypto.timingSafeEqual(Buffer.from(digest, 'hex'), Buffer.from(signature, 'hex'));
    } catch {
      return false;
    }
  }

router.get("/", async (req, res) => {
    try {
        if (!verifyAppProxy(req)) return res.status(401).type("text/plain").send("Unauthorized");

        const shop = String(req.query.shop || req.headers["x-shop-domain"] || "");
        // Tùy bạn: có thể trả mỗi domain, hoặc thêm gì đó
        res.setHeader("Cache-Control", "public, max-age=60"); // cache nhẹ 60s
        
        res.type("text/plain").send('');
    } catch (error) {
        console.error("Error fetching setting:", error);
        return res.status(500).json({ error: "Failed to fetch setting." });
    }
});

export default router;
