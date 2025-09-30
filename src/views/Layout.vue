<template>
    <navigator/>
    <RouterView/>
</template>

<script lang="ts">
import { RouterView } from 'vue-router';
import navigator from './components/navigator.vue'
import  { defineComponent } from 'vue';
export default defineComponent({
    components:{navigator}
})

</script>