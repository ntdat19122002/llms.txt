// llms.service.js
import { getAdminClient } from "./shopifyStoreServiece.js";
import { llmsTxtRepository, settingRepository } from "../dabtabase/db.js";

export async function updateLlmsTxt(settingContent, store) {
  const adminContent = settingContent;

  const client = getAdminClient(store);

  const qProducts = `#graphql
    query ($first:Int!) {
      products(first: $first, sortKey: UPDATED_AT, reverse: true) {
        edges { node { id title handle } }
      }
    }
  `;

  const qCollections = `#graphql
    query ($first:Int!) {
      collections(first: $first, sortKey: UPDATED_AT, reverse: true) {
        edges { node { id title handle } }
      }
    }
  `;

  const qBlogs = `#graphql
    query ($first:Int!, $firstArticles:Int!) {
      blogs(first: $first) {
        edges {
          node {
            id
            title
            handle
            articles(first: $firstArticles, sortKey: UPDATED_AT, reverse: true) {
              edges { node { id title handle } }
            }
          }
        }
      }
    }
  `;

  const [pRes, cRes, bRes] = await Promise.all([
    client.query({ data: { query: qProducts, variables: { first: 50 } } }),
    client.query({ data: { query: qCollections, variables: { first: 50 } } }),
    client.query({ data: { query: qBlogs, variables: { first: 10, firstArticles: 5 } } }),
  ]);

  const products = (pRes?.body?.data?.products?.edges || []).map(e => e.node);
  const collections = (cRes?.body?.data?.collections?.edges || []).map(e => e.node);
  const blogs = (bRes?.body?.data?.blogs?.edges || []).map(e => ({
    ...e.node,
    articles: (e.node.articles?.edges || []).map(a => a.node),
  }));

  // 3) Tổng hợp nội dung cho llms.txt (text/plain)
  const lines = [];
  lines.push(`# llms.txt for ${store.myshopifyDomain}`);
  lines.push(`# Generated at: ${new Date().toISOString()}`);
  if (adminContent) {
    lines.push("");
    lines.push("## Admin Content");
    lines.push(adminContent);
  }

  lines.push("");
  lines.push("## Products");
  products.forEach(p => lines.push(`- ${p.title} | /products/${p.handle}`));

  lines.push("");
  lines.push("## Collections");
  collections.forEach(c => lines.push(`- ${c.title} | /collections/${c.handle}`));

  lines.push("");
  lines.push("## Blogs & Articles");
  blogs.forEach(b => {
    lines.push(`- Blog: ${b.title} | /blogs/${b.handle}`);
    (b.articles || []).forEach(a => {
      lines.push(`  * ${a.title} | /blogs/${b.handle}/${a.handle}`);
    });
  });

  const content = lines.join("\n");

  // 4) Lưu vào DB (versioning + isActive)
  const llmsTxt = await llmsTxtRepository.findOne({
    where: { store: { id: store.id } },
  });
  
  if (llmsTxt) {
    await llmsTxtRepository.update(
      { store: { id: store.id } },
      { content }
    );
  } else {
    await llmsTxtRepository.insert({ store: { id: store.id }, content });
  }
}
