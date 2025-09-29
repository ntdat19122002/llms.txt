<script setup>
import CheckCircleIcon from '@shopify/polaris-icons/dist/svg/CheckCircleIcon.svg';
</script>


<template>
    <Page title="AI llms.txt" subtitle="Configure AI llms.txt and robots.txt for better AI visibility">
        <BlockStack gap="400">
            <Card>
                <BlockStack gap="400">
                    <Text as="h2" variant="headingMd">Turn product data and store information into instant answers with
                        AI llms.txt</Text>
                    <CardSection>
                        <p>AI llms.txt is a simple but powerful Shopify app that generates and manages a structured
                            knowledge file for your store. Think of it like robots.txt, but for AI and search
                            engines—making your store smarter, more discoverable, and easier to integrate with the next
                            generation of AI-driven shopping experiences.</p>
                    </CardSection>
                    <Card background="bg-surface-info">
                        <BlockStack gap="200">
                            <div class="flex" v-for="effect of llmsEffects">
                                <span class="mr-8">
                                    <Icon :source="CheckCircleIcon" tone='text-info'></Icon>
                                </span>
                                <p>{{ effect }}</p>
                            </div>
                        </BlockStack>
                    </Card>
                </BlockStack>

            </Card>
            <Card title="llms.txt Status">
                <BlockStack gap="200">
                    <InlineGrid columns="1fr auto">
                        <div class="align-center">
                            <div class="mr-8">
                                <Text as="h2" variant="headingSm">
                                    llms.txt status
                                </Text>
                            </div>

                            <Badge progress="complete" v-if="status == 'active'" tone="success">Active</Badge>
                            <Badge progress="complete" v-else>Inactive</Badge>
                        </div>
                        <Button variant="primary">
                            Activate
                        </Button>
                    </InlineGrid>
                    <Text as="p" tone="subdued">Active llms.txt by clicking the “Activate” button.</Text>
                    <Text as="p" variant="bodyMd">
                        llms.txt content preview
                    </Text>
                    <Card background="bg-surface-disabled">
                        {{ content }}
                    </Card>
                </BlockStack>
            </Card>
            <Card title="Setting">
                <Text as="h2" variant="headingMd">Turn product data and store information into instant answers with
                    Settings</Text>
                <div class="mt-16">
                    <Divider></Divider>
                    <div class="setting-item" @click="$router.push(`/ai-models`)">
                        <div class="mr-16">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"
                                fill="none">
                                <rect width="32" height="32" rx="8" fill="url(#paint0_linear_22_990)" />
                                <path d="M7 25H23.5V12.3824L19.6176 8.5H7V25Z" fill="white" />
                                <path
                                    d="M19.6172 7.5L19.7168 7.50488C19.9456 7.52767 20.1612 7.62895 20.3252 7.79297L24.207 11.6748C24.3946 11.8623 24.5 12.1176 24.5 12.3828V25C24.5 25.5523 24.0523 26 23.5 26H7C6.44772 26 6 25.5523 6 25V8.5C6 7.94772 6.44772 7.5 7 7.5H19.6172ZM8 24H22.5V12.7969L19.2031 9.5H8V24Z"
                                    fill="#303030" />
                                <path
                                    d="M20.5 3C20.8611 3 21.1538 3.29274 21.1538 3.65385C21.1538 5.40273 22.0348 7.2064 23.4142 8.58579C24.7936 9.96518 26.5973 10.8462 28.3462 10.8462C28.7073 10.8462 29 11.1389 29 11.5C29 11.8611 28.7073 12.1538 28.3462 12.1538C26.5973 12.1538 24.7936 13.0348 23.4142 14.4142C22.0348 15.7936 21.1538 17.5973 21.1538 19.3462C21.1538 19.7073 20.8611 20 20.5 20C20.1389 20 19.8462 19.7073 19.8462 19.3462C19.8462 17.5973 18.9652 15.7936 17.5858 14.4142C16.2064 13.0348 14.4027 12.1538 12.6538 12.1538C12.2927 12.1538 12 11.8611 12 11.5C12 11.1389 12.2927 10.8462 12.6538 10.8462C14.4027 10.8462 16.2064 9.96518 17.5858 8.58579C18.9652 7.2064 19.8462 5.40273 19.8462 3.65385C19.8462 3.29274 20.1389 3 20.5 3Z"
                                    fill="white" />
                                <path
                                    d="M20.5 8.10547C20.0729 8.79549 19.5652 9.43479 19 10C18.4348 10.5652 17.7955 11.0729 17.1055 11.5C17.7955 11.9271 18.4348 12.4348 19 13C19.565 13.565 20.073 14.2038 20.5 14.8936C20.927 14.2038 21.435 13.565 22 13C22.565 12.435 23.2038 11.927 23.8936 11.5C23.2038 11.073 22.565 10.565 22 10C21.4348 9.43479 20.9271 8.79549 20.5 8.10547ZM21.1641 3.98242C21.2659 5.62663 22.1211 7.29264 23.4142 8.58579C24.7936 9.96518 26.5973 10.8462 28.3462 10.8462C28.7073 10.8462 29 11.1389 29 11.5L28.9863 11.6318C28.9253 11.9297 28.6621 12.1538 28.3462 12.1538L28.0176 12.1641C26.3734 12.2659 24.7074 13.1211 23.4142 14.4142C22.0348 15.7936 21.1538 17.5973 21.1538 19.3462L21.1406 19.4775C21.0798 19.7757 20.8161 20 20.5 20L20.3682 19.9863C20.0703 19.9253 19.8462 19.6621 19.8462 19.3462C19.846 17.7068 19.072 16.0187 17.8389 14.6777L17.5858 14.4142C16.2926 13.1211 14.6266 12.2659 12.9824 12.1641L12.6538 12.1538C12.2927 12.1538 12 11.8611 12 11.5C12 11.1839 12.2243 10.9202 12.5225 10.8594L12.6538 10.8462C14.2932 10.846 15.9813 10.072 17.3223 8.83887L17.5858 8.58579C18.8789 7.29264 19.7341 5.62663 19.8359 3.98242L19.8462 3.65385C19.8462 3.29274 20.1389 3 20.5 3C20.8611 3 21.1538 3.29274 21.1538 3.65385L21.1641 3.98242Z"
                                    fill="#303030" />
                                <path
                                    d="M13.5 15C13.6487 15 13.7692 15.1205 13.7692 15.2692C13.7692 15.9894 14.132 16.732 14.7 17.3C15.268 17.868 16.0106 18.2308 16.7308 18.2308C16.8795 18.2308 17 18.3513 17 18.5C17 18.6487 16.8795 18.7692 16.7308 18.7692C16.0106 18.7692 15.268 19.132 14.7 19.7C14.132 20.268 13.7692 21.0106 13.7692 21.7308C13.7692 21.8795 13.6487 22 13.5 22C13.3513 22 13.2308 21.8795 13.2308 21.7308C13.2308 21.0106 12.868 20.268 12.3 19.7C11.732 19.132 10.9894 18.7692 10.2692 18.7692C10.1205 18.7692 10 18.6487 10 18.5C10 18.3513 10.1205 18.2308 10.2692 18.2308C10.9894 18.2308 11.732 17.868 12.3 17.3C12.868 16.732 13.2308 15.9894 13.2308 15.2692C13.2308 15.1205 13.3513 15 13.5 15Z"
                                    fill="#303030" />
                                <defs>
                                    <linearGradient id="paint0_linear_22_990" x1="4.64245" y1="4.6116" x2="25.1865"
                                        y2="28.9893" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#D1C5FF" />
                                        <stop offset="0.465176" stop-color="#CBF6F6" />
                                        <stop offset="1" stop-color="#F9F2C8" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div>
                            <div>
                                <Text as="p">AI model</Text>
                                <Text as="p" tone="subdued">AI model allowed to access your store: ChatGPT, Claude,
                                    Gemini, Perplexity, DeepSeek</Text>
                            </div>
                        </div>
                    </div>
                    <Divider></Divider>
                    <div class="setting-item" @click="$router.push(`/content`)">
                        <Divider></Divider>
                        <div class="mr-16">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"
                                fill="none">
                                <rect width="32" height="32" rx="8" fill="url(#paint0_linear_22_1076)" />
                                <path
                                    d="M19.7998 6.32129C22.0087 6.32155 23.7998 8.11231 23.7998 10.3213V22.3721H19.7861V25.2539H8.00488V9.20215H12.0186V6.32129H19.7998Z"
                                    fill="white" />
                                <path
                                    d="M20.5 18C21.0523 18 21.5 18.4477 21.5 19C21.5 19.5523 21.0523 20 20.5 20H15C14.4477 20 14 19.5523 14 19C14 18.4477 14.4477 18 15 18H20.5Z"
                                    fill="#303030" />
                                <path
                                    d="M20.5 14.5C21.0523 14.5 21.5 14.9477 21.5 15.5C21.5 16.0523 21.0523 16.5 20.5 16.5H15C14.4477 16.5 14 16.0523 14 15.5C14 14.9477 14.4477 14.5 15 14.5H20.5Z"
                                    fill="#303030" />
                                <path
                                    d="M20.5 11C21.0523 11 21.5 11.4477 21.5 12C21.5 12.5523 21.0523 13 20.5 13H15C14.4477 13 14 12.5523 14 12C14 11.4477 14.4477 11 15 11H20.5Z"
                                    fill="#303030" />
                                <path fill-rule="evenodd" clip-rule="evenodd"
                                    d="M20.75 5C21.0178 5 21.2749 5.10702 21.4629 5.29785L24.7129 8.59863C24.8969 8.78563 24.9999 9.03747 25 9.2998V22.5C25 23.0523 24.5523 23.5 24 23.5H21.5V26C21.5 26.5523 21.0523 27 20.5 27H8C7.44772 27 7 26.5523 7 26V9.5C7 8.94772 7.44772 8.5 8 8.5H10.5V6C10.5 5.44772 10.9477 5 11.5 5H20.75ZM9 10.5V25H19.5V23.5H11.5C10.9477 23.5 10.5 23.0523 10.5 22.5V10.5H9ZM12.5 21.5H23V9.70996L20.3301 7H12.5V21.5Z"
                                    fill="#303030" />
                                <defs>
                                    <linearGradient id="paint0_linear_22_1076" x1="4.64245" y1="4.6116" x2="25.1865"
                                        y2="28.9893" gradientUnits="userSpaceOnUse">
                                        <stop stop-color="#D1C5FF" />
                                        <stop offset="0.465176" stop-color="#CBF6F6" />
                                        <stop offset="1" stop-color="#F9F2C8" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                        <div>
                            <div>
                                <Text as="p">Content</Text>
                                <Text as="p" tone="subdued">Content available to AI assistants: Products, Collections,
                                    Blogs, Pages</Text>
                            </div>
                        </div>
                    </div>
                    <Divider></Divider>
                </div>

            </Card>
        </BlockStack>
    </Page>
</template>

<script>
export default {
    name: "Dashboard",
    data() {
        return {
            llmsEffects: [
                'Boost discoverability – Optimize how AI systems and search tools understand your store.',
                'Smarter product answers – Give AI chatbots, search, and apps the right information about your catalog, policies, and brand.',
                'No coding needed – Instantly generate and update your llms.txt file from your Shopify admin.',
                'Future-ready – Stay ahead as AI-powered search and assistants become the new way customers shop.'
            ],
            content: 'Empty content'
        }
    }
};
</script>

<style scoped>
.setting-item{
    padding: 8px 12px;
    display: flex;
    align-items: center;
    cursor: pointer;
}
</style>
