<script setup>
import { RouterLink, RouterView } from 'vue-router'
import RouteShopify from './router/RouteShopify.vue';
import { AppProvider } from '@ownego/polaris-vue'
</script>

<template>
  <div class="main">
    <div class="content">
      <RouteShopify />
      <AppProvider :i18n="locales">
        <RouterView />
      </AppProvider>
      <Footer/>
    </div>
  </div>
</template>

<script>
import { AppProvider } from '@ownego/polaris-vue'
import Footer from './components/Footer/Footer.vue';
export default {
  components: {
    Footer,
    AppProvider
  },
}
</script>