<template>
<Layout/>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import Layout from './views/Layout.vue'
export default defineComponent({
  components: {Layout}
})
</script>

<style>
/* 全局样式 */
html, body {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', Arial, sans-serif;
}

#app {
  height: 100%;
}
</style>
