<template>
    <Page title="Content" :backAction="{ onAction: goBack }">
        <Card>
            <CardSection>
                <FormLayout>
                    <Checkbox v-for="(checked, contentName) in content" :key="contentName" :label="contentName" v-model="content[contentName]" />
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
            content: {
                Products: false,
                Collections: false,
                Blogs: false,
                "All pages": false,
            },
            initialContent: {
                Products: false,
                Collections: false,
                Blogs: false,
                "All pages": false,
            },
        };
    },
    mounted() {
        axios.get('/settings').then(response => {
            if (response.setting?.content){
                this.content = response.setting.content;
                this.initialContent = JSON.parse(JSON.stringify(response.setting.content));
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
            axios.post('/settings', { content: this.content }).then(() => {
                this.initialContent = JSON.parse(JSON.stringify(this.content));
                const saveBar = document.getElementById('save-bar');
                saveBar?.hide();
            });
        },
        discard() {
            this.content = JSON.parse(JSON.stringify(this.initialContent));
            const saveBar = document.getElementById('save-bar');
            saveBar?.hide();
        }
    },
    computed: {
        isDirty() {
            const dirty = JSON.stringify(this.content) !== JSON.stringify(this.initialContent) 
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
