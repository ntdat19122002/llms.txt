<script setup>
import XIcon from '@shopify/polaris-icons/dist/svg/XIcon.svg'
</script>


<template>
  <div>
    <div class="flex w-100">
      <TextField class="mr-8 w-70" :placeholder="placeholder" @focus="openPicker" :value="''" readonly />
      <Button @click="openPicker">{{ addButtonText }}</Button>
    </div>

    <div>
      <div class="mt-16" v-for="p in localValue" :key="p.id">
        <Divider />
        <div class="space-between align-center mr-8 mt-8 mt-16">
          <div class="align-center">
            <img class="mr-8" :src="p.image_url"/>
            {{ p.title }}
          </div>
          <div>
            <Icon class="pointer" :source="XIcon" @click="remove(p.id)"></Icon>
          </div>
        </div>
      </div>
    </div>

    <EmptyState v-if="!localValue.length" image="@/assets/img/image.png">
      <p>There are no products.</p>
    </EmptyState>
  </div>
</template>

<script>
import { TextField, Button, Tag } from "@ownego/polaris-vue";

export default {
  components: { TextField, Button, Tag },
  props: {
    modelValue: { type: Array, required: true }, // [{ id, handle }]
    limit: { type: Number },
    placeholder: { type: String, default: "Search products" },
    addButtonText: { type: String, default: "+ Add product" },
    disableVariants: { type: Boolean, default: true },
  },
  data() {
    return {
      localValue: [...this.modelValue],
      picking: false,
    };
  },
  watch: {
    modelValue(val) {
      this.localValue = [...val];
    },
  },
  methods: {
    async openPicker() {
      if (this.picking) return;
      this.picking = true;
      try {
        const opts = {
          type: "product",
          multiple: this.limit,
          selectionIds: this.localValue.map((it) => ({ id: it.id })),
        };
        if (this.disableVariants) opts.filter = { variants: false };
        const selected = await shopify.resourcePicker(opts);
        console.log(selected);
        const next = selected.map((it) => ({ id: it.id, title: it.title, image_url: it?.images ? it.images[0].originalSrc : null }));
        this.localValue = next;
        this.$emit("update:modelValue", next);
      } catch (e) {
        // cancelled
      } finally {
        this.picking = false;
      }
    },
    remove(id) {
      const next = this.localValue.filter((x) => x.id !== id);
      this.localValue = next;
      this.$emit("update:modelValue", next);
    },
  },
};
</script>

<style scoped>
img{
  width: 40px;
  height: 40px;
  border-radius: 8px;
}
</style>