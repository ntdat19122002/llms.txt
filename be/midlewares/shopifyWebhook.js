import crypto from "crypto";

const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;

/**
 * Middleware verify HMAC cho webhook Shopify
 * Lưu ý: req.body phải là Buffer (dùng express.raw)
 */
export function verifyWebhookHmac(req, res, next) {
  try {
    const hmacHeader = req.get("X-Shopify-Hmac-Sha256");
    if (!hmacHeader) {
      return res.status(401).send("Missing HMAC header");
    }

    const digest = crypto
      .createHmac("sha256", SHOPIFY_API_SECRET)
      .update(req.body, "utf8")
      .digest("base64");

    if (crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(hmacHeader))) {
      return next();
    } else {
      return res.status(401).send("Invalid HMAC");
    }
  } catch (err) {
    console.error("Webhook HMAC verify error:", err.message);
    return res.status(401).send("Unauthorized");
  }
}
