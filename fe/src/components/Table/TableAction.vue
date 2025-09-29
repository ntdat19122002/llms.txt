<template>
    <Popover
        :active="popoverActive"
        autofocusTarget="first-node"
        @close="togglePopoverActive"
    >
        <template #activator>
            <svg class="pointer" @click="togglePopoverActive"
                 xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path
                    d="M12 4.5C12 5.32843 11.3284 6 10.5 6C9.67157 6 9 5.32843 9 4.5C9 3.67157 9.67157 3 10.5 3C11.3284 3 12 3.67157 12 4.5Z"
                    fill="#4A4A4A"/>
                <path
                    d="M12 10C12 10.8284 11.3284 11.5 10.5 11.5C9.67157 11.5 9 10.8284 9 10C9 9.17157 9.67157 8.5 10.5 8.5C11.3284 8.5 12 9.17157 12 10Z"
                    fill="#4A4A4A"/>
                <path
                    d="M12 15.5C12 16.3284 11.3284 17 10.5 17C9.67157 17 9 16.3284 9 15.5C9 14.6716 9.67157 14 10.5 14C11.3284 14 12 14.6716 12 15.5Z"
                    fill="#4A4A4A"/>
            </svg>
        </template>
        <div class="action-list-item" @click="$emit('edit',id)">
            <svg class="mr-8"
                 xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M16.1554 4.34439C15.1031 3.29209 13.397 3.2921 12.3447 4.34442L11.7462 4.94293L11.7374 4.93418L10.6768 5.99484L10.6855 6.00361L4.80546 11.8839C4.28975 12.3996 4.00003 13.099 4.00003 13.8284V15.75C4.00003 15.9489 4.07905 16.1396 4.2197 16.2803C4.36035 16.421 4.55112 16.5 4.75003 16.5L6.67159 16.5C7.40095 16.5 8.10043 16.2102 8.61616 15.6945L16.1554 8.15501C17.2076 7.10273 17.2076 5.39667 16.1554 4.34439ZM11.7462 7.06427L5.86613 12.9445C5.63172 13.1789 5.50003 13.4969 5.50003 13.8284L5.50003 15H6.67159C7.00311 15 7.32106 14.8683 7.55548 14.6338L13.4355 8.7536L11.7462 7.06427ZM14.4962 7.69293L15.0947 7.09437C15.5612 6.62787 15.5612 5.87154 15.0947 5.40505C14.6282 4.93855 13.8718 4.93855 13.4054 5.40506L12.8068 6.00359L14.4962 7.69293Z"
                      fill="#4A4A4A"/>
            </svg>
            <div>
                Edit
            </div>
        </div>
        <div class="action-list-item" @click="activeDeleteModal = true">
            <svg class="mr-8"
                 xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path
                    d="M12.0001 8.25C12.4143 8.25 12.7501 8.58579 12.7501 9V13.25C12.7501 13.6642 12.4143 14 12.0001 14C11.5858 14 11.2501 13.6642 11.2501 13.25V9C11.2501 8.58579 11.5858 8.25 12.0001 8.25Z"
                    fill="#8E1F0B"/>
                <path
                    d="M9.75006 9C9.75006 8.58579 9.41427 8.25 9.00006 8.25C8.58585 8.25 8.25006 8.58579 8.25006 9V13.25C8.25006 13.6642 8.58585 14 9.00006 14C9.41427 14 9.75006 13.6642 9.75006 13.25V9Z"
                    fill="#8E1F0B"/>
                <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M7.75 5.25C7.75 3.73122 8.98122 2.5 10.5 2.5C12.0188 2.5 13.25 3.73122 13.25 5.25H16.2501C16.6643 5.25 17.0001 5.58579 17.0001 6C17.0001 6.41421 16.6643 6.75 16.2501 6.75H15.5L15.4999 12.2001C15.4998 13.8802 15.4998 14.7203 15.1728 15.362C14.8852 15.9265 14.4262 16.3854 13.8618 16.673C13.22 17 12.38 17 10.6998 17H10.3C8.61984 17 7.77974 17 7.13799 16.673C6.57349 16.3854 6.11455 15.9264 5.82693 15.3619C5.49995 14.7202 5.49997 13.8801 5.5 12.1999L5.50011 6.75H4.75006C4.33585 6.75 4.00006 6.41421 4.00006 6C4.00006 5.58579 4.33585 5.25 4.75006 5.25H7.75ZM9.25 5.25C9.25 4.55964 9.80964 4 10.5 4C11.1904 4 11.75 4.55964 11.75 5.25H9.25ZM7.00013 6.75H14L13.9998 12.2001C13.9998 13.0649 13.9986 13.6233 13.9639 14.0483C13.9306 14.4558 13.8741 14.6068 13.8363 14.681C13.6925 14.9632 13.463 15.1927 13.1808 15.3365C13.1066 15.3743 12.9555 15.4308 12.548 15.4641C12.123 15.4988 11.5646 15.5 10.6998 15.5H10.3C9.43519 15.5 8.87677 15.4988 8.45175 15.4641C8.04424 15.4308 7.89316 15.3743 7.81899 15.3365C7.53674 15.1927 7.30727 14.9632 7.16346 14.681C7.12567 14.6068 7.06916 14.4557 7.03587 14.0482C7.00115 13.6232 7 13.0648 7.00002 12.1999L7.00013 6.75Z"
                      fill="#8E1F0B"/>
            </svg>
            <div class="color-critical">
                Delete
            </div>
        </div>
    </Popover>
    <Modal
        sectioned
        :open="activeDeleteModal"
        :primary-action="primaryAction"
        :secondary-actions="secondaryActions"
        @close="activeDeleteModal = false"
    >
        <template #title>
            Delete {{name}}
        </template>

        <p>
            Are you sure you want to delete {{ object }} <b>{{ name }}</b>? This action cannot be resersed
        </p>
    </Modal>
</template>

<script>
import {Popover} from '@ownego/polaris-vue'

export default {
    components: {Popover},
    props: ['id','object','name'],
    emits: ['delete', 'edit'],
    data() {
        return {
            popoverActive: false,
            activeDeleteModal: false,
            primaryAction: {
                content: 'Delete',
                onAction: () => {
                    this.$emit('delete',this.id)
                    this.activeDeleteModal=false
                },
                destructive: true,
            },
            secondaryActions :[
                {
                    content: 'Cancel',
                    onAction: () => {
                        this.activeDeleteModal=false
                    },
                },
            ]
        }
    },
    methods: {
        togglePopoverActive() {
            this.popoverActive = !this.popoverActive;
        }
    }
}
</script>

<style scoped>
.action-list-item {
    min-width: 140px;
    display: flex;
    padding: 6px;
    align-items: center;
    align-self: stretch;
    cursor: pointer;
}
</style>