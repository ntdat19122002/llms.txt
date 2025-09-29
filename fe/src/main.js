import './assets/in_app/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import PolarisVue from '@ownego/polaris-vue'
import '@ownego/polaris-vue/dist/style.css'
import {createApp as createAppBridge} from '@shopify/app-bridge'
import store from "./store/store";

const apiKey = document.querySelector('meta[name="shopify-api-key"]')?.content 
|| window.__APP_CONFIG__?.SHOPIFY_API_KEY || '' 

const app = createApp(App)
const appBridge = createAppBridge({
    apiKey: apiKey,
    host: new URLSearchParams(location.search).get("host"),
    forceRedirect: true
})
store.commit('setAppBridge', appBridge);
app.use(store).use(PolarisVue).use(router).mount('#app')
