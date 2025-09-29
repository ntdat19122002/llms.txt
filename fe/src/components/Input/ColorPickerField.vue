<template>
    <TextField :label="label" autoComplete="off" :disabled="disabled" v-model="local"
        class="input_color_block">
        <template #prefix>
            <div class="gallery-div-color">
                <input type="color" v-model="local" :disabled="disabled" class="gallery-input-color" />
            </div>
        </template>
    </TextField>
</template>
<script>
import { Popover, ColorPicker, BlockStack } from "@ownego/polaris-vue"
import { computed, ref } from "vue"

export default {
    setup(props, { emit }) {
        const isColorPickerActive = ref(false)
        const colorValue = computed({
            get: () => props.modelValue,
            set: (value) => emit('update:modelValue', value)
        })

        const displayColor = computed(() => {
            if (!props.modelValue) return '#000000'

            let color = props.modelValue.toString().trim()
            if (color.startsWith('#')) {
                color = color.substring(1)
            }
            if (!/^[0-9A-Fa-f]{3}$|^[0-9A-Fa-f]{6}$/.test(color)) {
                return '#000000'
            }
            if (color.length == 3) {
                color = color.split('').map(char => char + char).join('')
            }
            return `#${color}`
        })

        const toggleColorPicker = () => {
            isColorPickerActive.value = !isColorPickerActive.value
        }

        const closeColorPicker = () => {
            isColorPickerActive.value = false
        }

        const updateColor = (value) => {
            emit('update:modelValue', value)
        }

        return {
            isColorPickerActive,
            colorValue,
            displayColor,
            toggleColorPicker,
            closeColorPicker,
            updateColor
        }
    },
    name: "colorPickerField",
    components: { BlockStack, Popover, ColorPicker },
    props: {
        disabled: { type: Boolean, default: false },
        modelValue: { type: String, default: '#000000' },
        label: String
    },
    emits: ['update:modelValue'],
    data() {
        return { local: this.modelValue }
    },
    watch: {
        local(val) {
            this.$emit('update:modelValue', val)
        },
        modelValue(val) {
            this.local = val
        }
    }
}
</script>

<style>
.input_color_block .Polaris-TextField__Prefix {
    margin-left: 1px;
}

.gallery-input-color {
    width: 100px;
    height: 100px;
    top: -20px;
    left: -20px;
    position: absolute
}

.gallery-div-color {
    position: relative;
    height: 30px;
    width: 32px;
    overflow: hidden;
    border-bottom-left-radius: 7px;
    border-top-left-radius: 7px;
    border-right: 1px solid #8A8A8A;
}

@media (max-width: 767px) {
    .gallery-div-color {
        height: 34px;
        width: 36px;
    }
}
</style>