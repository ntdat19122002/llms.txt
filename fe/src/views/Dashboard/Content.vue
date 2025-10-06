<template>
    <Page title="Content" :backAction="{ onAction: goBack }">
        <Card>
            <CardSection>
                <FormLayout>
                    <!-- PRODUCTS -->
                    <div class="block">
                        <Checkbox :label="'Products'" v-model="content.products.status" />
                        <div v-if="content.products.status" class="mt-4">
                            <Select label="Apply to" :options="productOptions" v-model="content.products.applyTo" />
                            <div class="mt-16" v-if="content.products.applyTo === 'selectedProduct' ||
                                content.products.applyTo === 'exceptSelectedProduct'">
                                <SelectProducts v-model="content.products.applyObject" />
                            </div>
                        </div>
                    </div>

                    <!-- COLLECTIONS -->
                    <div class="block">
                        <Checkbox :label="'Collections'" v-model="content.collections.status" />
                        <div class="mt-16" v-if="content.collections.status">
                            <Select label="Apply to" :options="collectionOptions"
                                v-model="content.collections.applyTo" />
                            <div v-if="content.collections.applyTo === 'selectedCollection' ||
                                content.collections.applyTo === 'exceptSelectedCollection'" class="mt-4">
                                <SelectCollections v-model="content.collections.applyObject" />
                            </div>
                        </div>
                    </div>

                    <!-- BLOGS -->
                    <div class="block">
                        <Checkbox :label="'Blogs'" v-model="content.blogs.status" />
                        <div v-if="content.blogs.status" class="mt-4">
                            <Select label="Apply to" :options="blogOptions" v-model="content.blogs.applyTo" />
                            <div v-if="content.blogs.applyTo === 'selectedBlog' ||
                                content.blogs.applyTo === 'exceptSelectedBlog'" class="mt-4">
                                <SelectBlogs v-model="content.blogs.applyObject" />
                            </div>
                        </div>
                    </div>

                    <!-- ALL PAGES -->
                    <Checkbox :label="'All pages'" v-model="content.allPages" />
                </FormLayout>
            </CardSection>
        </Card>

        <FooterButton class="mt-16" @save="save" :disabled="!isDirty" />
    </Page>

    <ui-save-bar id="save-bar">
        <button variant="primary" @click="save">Save</button>
        <button @click="discard">Discard</button>
    </ui-save-bar>
</template>

<script>
import FooterButton from '@/components/Button/FooterButton.vue';
import axios from '@/axios';
import SelectProducts from '@/components/Select/SelectProducts.vue';
import SelectCollections from '@/components/Select/SelectCollections.vue';

export default {
    components: { FooterButton, SelectProducts, SelectCollections },
    data() {
        return {
            content: {
                products: {
                    status: false,
                    applyTo: 'allProduct',
                    applyObject: []
                },
                collections: {
                    status: false,
                    applyTo: 'allCollection',
                    applyObject: []
                },
                blogs: {
                    status: false,
                    applyTo: 'allBlog',
                    applyObject: []
                },
                allPages: false,
            },
            initialContent: {
                products: {
                    status: false,
                    applyTo: 'allProduct',
                    applyObject: []
                },
                collections: {
                    status: false,
                    applyTo: 'allCollection',
                    applyObject: []
                },
                blogs: {
                    status: false,
                    applyTo: 'allBlog',
                    applyObject: []
                },
                allPages: false,
            },
            productOptions: [
                { label: 'All products', value: 'allProduct' },
                { label: 'Selected products', value: 'selectedProduct' },
                { label: 'All except selected', value: 'exceptSelectedProduct' },
            ],
            collectionOptions: [
                { label: 'All collections', value: 'allCollection' },
                { label: 'Selected collections', value: 'selectedCollection' },
                { label: 'All except selected', value: 'exceptSelectedCollection' },
            ],
            blogOptions: [
                { label: 'All blogs', value: 'allBlog' },
                { label: 'Selected blogs', value: 'selectedBlog' },
                { label: 'All except selected', value: 'exceptSelectedBlog' },
            ],
        };
    },
    mounted() {
        axios.get('/settings').then(response => {
            this.content = response.setting.content;
            this.initialContent = JSON.parse(JSON.stringify(response.setting.content));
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
