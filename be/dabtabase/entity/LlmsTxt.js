import { EntitySchema } from "typeorm";

export const LlmsTxt = new EntitySchema({
  name: "LlmsTxt",
  tableName: "llms_txt",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    content: {
      type: "text",
    },
  },
  relations: {
    store: {
      type: "one-to-one",
      target: "ShopifyStore",
      joinColumn: {
        name: "store_id",
        referencedColumnName: "id",
      },
    },
  },
});
