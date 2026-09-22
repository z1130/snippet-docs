# Vue3

## setup配置
1. 方法一

```vue
<!-- 仅支持 Vue 3.3+ -->
<script setup>
  defineOptions({
    name: 'Test',
    // inheritAttrs: false,
  })
</script>
```

2. 方法二
    1. 安装

`npm i vite-plugin-vue-setup-extend -D`

    2. 配置`vite.config.ts`

```vue
import { defineConfig } from 'vite'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

export default defineConfig({
    plugins: [VueSetupExtend()]
})
```

```vue
<script setup name="App"></script>
```
