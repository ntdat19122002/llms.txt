<template>
    <Page title="Content" :backAction="{ onAction: goBack }">
        <Card>
            <Text as="h2" variant="headingMd">AI model</Text>
            <CardSection>
                <FormLayout>
                    <Checkbox v-for="contentType in contentTypes" :key="contentType.value" :label="contentType.label"
                        v-model="contentType.checked" />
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
export default {
    data() {
        return {
            contentTypes: [
                { label: "Products", value: "products", checked: false },
                { label: "Collections", value: "collections", checked: false },
                { label: "Blogs", value: "blogs", checked: false },
                { label: "All pages", value: "all_pages", checked: false },
            ],
        };
    },
    methods: {
        goBack() {
            const saveBar = document.getElementById('save-bar');
            saveBar?.hide();
            this.$router.push('/');
        },
        save() {
            const selectedContentTypes = this.contentTypes
                .filter((contentType) => contentType.checked)
                .map((contentType) => contentType.value);
            console.log("Selected content types:", selectedContentTypes);
            // Here you would typically save the selected content types to your backend.
        },
    },
    computed: {
        isDirty() {
            const dirty = JSON.stringify(this.general) !== JSON.stringify(this.initialGeneral) ||
                JSON.stringify(this.design) !== JSON.stringify(this.initialDesign);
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
