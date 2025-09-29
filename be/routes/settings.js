import express from "express";
import { settingRepository } from '../dabtabase/db.js';
import { getStoreByUrl } from "../services/shopifyStoreServiece.js";
import verifySessionToken from "../midlewares/sessionToken.js";

const router = express.Router();

router.post("/", verifySessionToken, async (req, res) => {
    try {
        const existingStore = await getStoreByUrl(req.storeUrl);
        let setting = await settingRepository.findOne({ where: { store: { id: existingStore.id } } });

        if (setting) {
            // Update existing setting
            setting.AIModels = req.body.AIModels;
        } else {
            // Create new setting
            setting = settingRepository.create({
                AIModels: req.body.AIModels,
                store: existingStore
            });
        }

        await settingRepository.save(setting);
        return res.json({ success: true, setting });
    } catch (error) {
        console.error("Error saving setting:", error);
        return res.status(500).json({ error: "Failed to save setting." });
    }
});

router.get("/", verifySessionToken, async (req, res) => {
    try {
        const existingStore = await getStoreByUrl(req.storeUrl);
        const setting = await settingRepository.findOne({
            where: {
                store: { id: existingStore.id },
            },
        });
        return res.json({ success: true, setting });
    } catch (error) {
        console.error("Error fetching setting:", error);
        return res.status(500).json({ error: "Failed to fetch setting." });
    }
});

export default router;
