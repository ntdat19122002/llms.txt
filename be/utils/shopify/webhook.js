// shopify_webhook.js
import crypto from "crypto";
import axios from "axios";
const SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION || "2024-04";
const SHOPIFY_API_SECRET = process.env.SHOPIFY_API_SECRET;
const BASE_URL = process.env.BASE_URL;

/**
 * Đăng ký các webhook cần thiết. Idempotent: kiểm tra tồn tại trước khi tạo.
 */
export async function ensureWebhooks(shop, accessToken) {
  const topics = [
    { topic: "app/uninstalled",        path: "/api/shopify/webhooks/app_uninstalled" },
    { topic: "customers/data_request",  path: "/api/shopify/webhooks/customers_data_request" },
    { topic: "customers/redact",        path: "/api/shopify/webhooks/customers_redact" },
    { topic: "shop/redact",             path: "/api/shopify/webhooks/shop_redact" },
    // Thêm ví dụ:
    // { topic: "orders/create", path: "/api/shopify/webhooks/orders_create" },
  ];

  // Lấy webhook hiện có
  const existing = await axios.get(
    `https://${shop}/admin/api/${SHOPIFY_API_VERSION}/webhooks.json`,
    { headers: { "X-Shopify-Access-Token": accessToken } }
  );
  const current = existing.data?.webhooks || [];

  // Tạo những webhook chưa có
  for (const { topic, path } of topics) {
    const address = `${BASE_URL}${path}`;
    const found = current.find(w => w.topic === topic && w.address === address);
    if (!found) {
      await axios.post(
        `https://${shop}/admin/api/${SHOPIFY_API_VERSION}/webhooks.json`,
        {
          webhook: {
            topic,
            address,
            format: "json",
          },
        },
        { headers: { "X-Shopify-Access-Token": accessToken } }
      );
    }
  }
}

/**
 * Middleware verify HMAC cho webhook (X-Shopify-Hmac-Sha256).
 * Dùng với express.raw({ type: 'application/json' }) để lấy raw body.
 */
export function verifyWebhookHmac(req, res, next) {
  try {
    const hmacHeader = req.get("X-Shopify-Hmac-Sha256");
    const body = req.body; // raw Buffer (do dùng express.raw)
    const digest = crypto
      .createHmac("sha256", SHOPIFY_API_SECRET)
      .update(body, "utf8")
      .digest("base64");
    if (crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(hmacHeader))) {
      return next();
    }
  } catch (e) {}
  return res.status(401).send("Unauthorized");
}
