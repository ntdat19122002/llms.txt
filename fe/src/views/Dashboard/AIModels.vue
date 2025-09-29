<template>
    <Page title="Content" :backAction="{ onAction: goBack }">
        <Card>
            <CardSection>
                <FormLayout>
                    <Checkbox v-for="(checked, modelName) in AIModels" :key="modelName" :label="modelName" v-model="AIModels[modelName]" />
                </FormLayout>
            </CardSection>
        </Card>
        <FooterButton class="mt-16" @save="save" :disabled="!isDirty"></FooterButton>
    </Page>
    <ui-save-bar id="save-bar">
        <button variant="primary" @click="save">Save</button>
        <button @click="discard">Discard</button>
    </ui-save-bar>
</template>

<script>
import FooterButton from '@/components/Button/FooterButton.vue';
import axios from '@/axios';

export default {
    components: { FooterButton },
    data() {
        return {
            AIModels: {
                ChatGPT: false,
                Claude: false,
                Gemini: false,
                Perplexity: false,
                DeepSeek: false,
            },
            initialAIModels: {
                ChatGPT: false,
                Claude: false,
                Gemini: false,
                Perplexity: false,
                DeepSeek: false,
            },
        };
    },
    mounted() {
        axios.get('/settings').then(response => {
            if (response.data.setting && response.data.setting.AIModels) {
                this.AIModels = response.data.setting.AIModels;
                this.initialAIModels = JSON.parse(JSON.stringify(response.data.setting.AIModels));
            }
        });
    },
    methods: {
        goBack() {
            const saveBar = document.getElementById('save-bar');
            saveBar?.hide();
            this.$router.push('/');
        },
        save() {
            axios.post('/settings', { AIModels: this.AIModels }).then(() => {
                this.initialAIModels = JSON.parse(JSON.stringify(this.AIModels));
                const saveBar = document.getElementById('save-bar');
                saveBar?.hide();
            });
        },
    },
    computed: {
        isDirty() {
            const dirty = JSON.stringify(this.AIModels) !== JSON.stringify(this.initialAIModels) 
            const saveBar = document.getElementById('save-bar');
            if (saveBar) {
                if (dirty) {
                    saveBar.show();
                } else {
                    saveBar.hide();
                }
            }
            return dirty;
        }
    },
};
</script>
