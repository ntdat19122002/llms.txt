import { shopifyStoreRepository } from "../dabtabase/db.js";

export async function getStoreByUrl(storeUrl) {
    const store = await shopifyStoreRepository.findOne({
        where: { store_url: storeUrl },
    });
    return store
}

import { shopifyApi, ApiVersion } from "@shopify/shopify-api";

export function getAdminClient(store) {
    console.log(store);
    const shopify = shopifyApi({
        apiKey: process.env.SHOPIFY_API_KEY,
        apiSecretKey: process.env.SHOPIFY_API_SECRET,
        hostName: store.store_url,
        apiVersion: ApiVersion.October25,
    });
    console.log('ok');
    return new shopify.clients.Graphql({
        session: {
            shop: store.myshopifyDomain,              // ví dụ: "haibra.myshopify.com"
            accessToken: store.adminAccessToken,      // token Admin offline
            isOnline: false,
            id: `offline_${store.myshopifyDomain}`,
            state: "",hostName: store.domain,
        },
    });
}