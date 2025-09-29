import { EntitySchema } from "typeorm";

export const Setting = new EntitySchema({
  name: "Setting",
  tableName: "settings",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    AIModels: {
      type: "json",
      nullable: true,
    },
    content: {
      type: "json",
      nullable: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },
  relations: {
    store: {
      type: "many-to-one",
      target: "ShopifyStore",
      joinColumn: {
        name: "store_id",
      },
      nullable: false,
      eager: true,
    },
  },
});
