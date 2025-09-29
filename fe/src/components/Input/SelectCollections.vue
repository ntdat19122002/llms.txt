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
      <div class="mt-16" v-for="co in localValue" :key="co.id">
        <Divider/>
        <div class="space-between align-center mr-8 mt-8 mt-16" >
          <div>
            {{ co.title }}
          </div>
          <div>
            <Icon class="pointer" :source="XIcon" @click="remove(co.id)"></Icon>
          </div>
        </div>
      </div>
    </div>
    <EmptyState v-if="!localValue.length" image="@/assets/img/image.png">
      <p>There are no collections.</p>
    </EmptyState>
  </div>
</template>

<script>
import { Divider, Icon } from '@ownego/polaris-vue';
import { TextField, Button, Tag } from "@ownego/polaris-vue";

export default {
  components: { TextField, Button, Tag, Divider },
  props: {
    modelValue: { type: Array, required: true }, // [{ id, title }]
    limit: { type: Number},
    placeholder: { type: String, default: "Search collections" },
    addButtonText: { type: String, default: "+ Add collection" },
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
        const selected = await shopify.resourcePicker({
          type: "collection",
          multiple: this.limit,
          selectionIds: this.localValue.map((it) => ({ id: it.id })),
        });
        console.log(selected);
        const next = selected.map((it) => ({ id: it.id, title: it.title }));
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