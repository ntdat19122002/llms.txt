<template>
    <div class="page-footer mt-16">
        <p>Need help? Please <a @click="trigger_crisp('mp_onboarding')">contact us</a></p>
    </div>
</template>
<script >
export default {
    props: ['link'],
    methods:{
        trigger_crisp: function (event) {
          $crisp.push(["set", "session:event", [event]]);
          $crisp.push(['do', 'chat:open']);
        }
    }
}
</script>

<style scoped>
.page-footer{
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 24px;
}

a{
    cursor: pointer;
    text-decoration-line: underline;
    color: #005BD3;
}
</style>