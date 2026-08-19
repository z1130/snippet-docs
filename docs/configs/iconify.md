---
outline: [2, 3]
---

# Iconify 图标按需引入

## 插件下载

```shell
# 所有图标库的json数据，离线时需要下载
pnpm i @iconify/json

# iconify 组件
pnpm install @iconify/vue -D

# 按需自动导入图标组件
pnpm install unplugin-icons -D

# 按需自动导入组件(可选)
pnpm install unplugin-vue-components -D
```

## 配置 vite.config.ts

```typescript
import { defineConfig } from "vite";
import Components from "unplugin-vue-components/vite";
import Icons from "unplugin-icons/vite";
import IconsResolver from "unplugin-icons/resolver";

export default defineConfig({
  plugins: [
    Components({
      resolvers: [
        // 自动按需加载iconify图标库图标
        IconsResolver(),
      ],
    }),
    Icons({
      // 自动安装图标
      autoInstall: true,
    }),
  ],
});
```

## 使用

### 方式一：组件内直接使用，支持离线

```html
<!--
  <i-图标集-标图名/>
      如Ant Design的图标: <i-ant-design-user-outlined/>
      如Element Plus的图标: <i-ep-user/>
-->
<template>
  <i-ant-design-apple-filled />
</template>
```

### 方式二：Unplugin Icons

```vue
<template>
  <AntDesignAppleFilled />
</template>

<script setup>
import AntDesignAppleFilled from "~icons/ant-design/apple-filled";
</script>
```

### 方式三：Iconify Icon，不支持离线

封装组件 `@/components/IconifyIcon/index.vue`：

```vue
<template>
  <Icon :icon="props.name" :color="props.color" :style="props.iconStyle" />
</template>

<script setup>
import { Icon } from "@iconify/vue";

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  color: {
    type: String,
  },
  iconStyle: {
    type: Object,
    default: {
      width: "20px",
      height: "20px",
    },
  },
});
</script>

<style>
svg {
  display: inline-block;
  width: 1em;
  height: 1em;
  vertical-align: -0.15em;
  fill: currentColor;
  overflow: hidden;
}
</style>
```

使用封装组件：

```vue
<template>
  <IconifyIcon
    name="logos:webstorm"
    :icon-style="{ width: '80px', height: '80px' }"
  />
</template>

<script setup name="IconifyIcon">
import IconifyIcon from "@/components/IconifyIcon/index.vue";
</script>
```
