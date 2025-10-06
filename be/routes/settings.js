import express from "express";
import { llmsTxtRepository, settingRepository } from '../dabtabase/db.js';
import { getStoreByUrl } from "../services/shopifyStoreServiece.js";
import { updateLlmsTxt } from "../services/llms.services.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const existingStore = await getStoreByUrl(req.storeUrl);
        let setting = await settingRepository.findOne({ where: { store: { id: existingStore.id } } });
        let { AIModels, content } = req.body
        if (setting) {
            // Update existing setting
            if (AIModels)
                setting.AIModels = AIModels;
            if (req.body?.content)
                setting.content = content;

            await updateLlmsTxt(content, existingStore)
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

router.get("/", async (req, res) => {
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
