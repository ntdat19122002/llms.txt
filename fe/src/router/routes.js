import Dashboard from "@/views/Dashboard/Dashboard.vue";
import AIModels from "@/views/Dashboard/AIModels.vue";
import Content from "@/views/Dashboard/Content.vue";

export const routes = [
  {
    path: "/",
    name: "home",
    component: Dashboard,
  },
  {
    path: "/ai-models",
    name: "ai-models",
    component: AIModels,
  },
  {
    path: "/content",
    name: "content",
    component: Content,
  },
];