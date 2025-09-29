// server.js (hoặc nơi bạn mount router)
import express from "express";
import { verifyWebhookHmac } from "../../midlewares/shopifyWebhook.js";

const router = express.Router();

// Webhook cần raw body:
router.post(
  "/api/shopify/webhooks/app_uninstalled",
  express.raw({ type: "application/json" }),
  verifyWebhookHmac,
  (req, res) => {
    const topic = req.get("X-Shopify-Topic");
    const shop = req.get("X-Shopify-Shop-Domain");
    const webhookId = req.get("X-Shopify-Webhook-Id");

    // TODO: mark install_status=false, revoke tokens, cleanup…
    // await shopifyStoreRepository.update({ store_url: shop }, { install_status: false, access_token: null })

    res.status(200).send("ok"); // trả lời nhanh để Shopify không retry
  }
);

router.post(
  "/api/shopify/webhooks/customers_data_request",
  express.raw({ type: "application/json" }),
  verifyWebhookHmac,
  (req, res) => {
    // TODO: phản hồi theo yêu cầu data request (ghi log, xử lý offline)
    res.status(200).send("ok");
  }
);

router.post(
  "/api/shopify/webhooks/customers_redact",
  express.raw({ type: "application/json" }),
  verifyWebhookHmac,
  (req, res) => {
    // TODO: xóa/ẩn dữ liệu khách hàng trong hệ thống của bạn
    res.status(200).send("ok");
  }
);

router.post(
  "/api/shopify/webhooks/shop_redact",
  express.raw({ type: "application/json" }),
  verifyWebhookHmac,
  (req, res) => {
    // TODO: xóa dữ liệu cửa hàng khi gỡ app vĩnh viễn
    res.status(200).send("ok");
  }
);

// (Tuỳ chọn) ví dụ orders/create
router.post(
  "/api/shopify/webhooks/orders_create",
  express.raw({ type: "application/json" }),
  verifyWebhookHmac,
  async (req, res) => {
    const payload = JSON.parse(req.body.toString());
    // TODO: xử lý order
    res.status(200).send("ok");
  }
);

export default router;