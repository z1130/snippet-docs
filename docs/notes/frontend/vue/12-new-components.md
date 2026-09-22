## Vue3新组件
### Teleport
Teleport 是一种能够将我们的组件html结构移动到指定位置的技术。

```html
<teleport to='body' >
    <div class="modal" v-show="isShow">
      <h2>我是一个弹窗</h2>
      <p>我是弹窗中的一些内容</p>
      <button @click="isShow = false">关闭弹窗</button>
    </div>
</teleport>
```

### Suspense 异步组件
等待异步组件时渲染一些额外内容，让应用有更好的用户体验。

```vue
<template>
  <Suspense>
    <!-- 也可写成 v-slot:default  -->
    <template #default>
      <AsyncComponent />
    </template>
    <!-- 也可写成 v-slot:fallback  -->
    <template #fallback>
      <div>Loading...</div>
    </template>
  </Suspense>
</template>

<script setup>
import { defineAsyncComponent } from "vue";
const AsyncComponent = defineAsyncComponent(() => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      let subComponent = await import("./components/child.vue");
      resolve(subComponent);
    }, 3000);
  });
});
</script>
```
