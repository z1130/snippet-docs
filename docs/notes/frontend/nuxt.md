---
outline: [1, 2]
---

# 静态路由（嵌套路由）
1. `app`路径下需要新建`pages`文件夹用于存放页面，文件夹或者文件的名字就是路由地址。
2. `app.vue`的组件需要替换成`<NuxtPage />`

# 动态路由
+ 文件命名为`[id].vue`或者`user-[id]`的格式
+ 文件夹命名为`[id]`或者`user-[id]`的格式

# 参数获取
模板中：<code v-pre>{{ $route.params.id }}</code>

脚本中：`const route = useRoute(); const id = route.params.id;`

# 全路由捕获
文件命名为`[...name].vue`，获取参数得到的是一个数组。比如“user/name/gender/age”路由获取到的参数是 ["name", "gender", "age"]。

# SEO 与 Meta
```javascript
useHead({
  titleTemplate: "Nuxtjs Study - %s",
  meta: [{ name: "description", content: "My Nuxtjs study site." }],
  link: [
    {
      rel: "stylesheet",
      href: "https://cdn.jsdelivr.net/npm/reset-css@5.0.2/reset.min.css",
    },
  ],
});

useSeoMeta({
  title: 'My Amazing Site',
  ogTitle: 'My Amazing Site',
  description: 'This is my amazing site, let me tell you all about it.',
  ogDescription: 'This is my amazing site, let me tell you all about it.',
  ogImage: 'https://example.com/image.png',
  twitterCard: 'summary_large_image',
})
```

# 页面元数据
```javascript
const route = useRoute();
useHead(route.meta);

definePageMeta({
  title: "Page Goods",
  meta: [{ name: "description", content: "Goods page." }],
  something: "This is Goods page.",
  layout: "[layout-name]",
});
```

# 布局
1. app路径下需要新建layouts文件夹用于存放布局页面
2. 可以设置<code v-pre>&lt;NuxtLayout name="default"&gt;</code>，也可以通过`setPageLayout`方法设置布局

# 组件
```javascript
/* components/user/profile.vue */

// 方式一 不用引入，模板中直接写<UserProfile />
import { UserProfile } from "#components"; // 方式二
import Profile from "~/components/user/profile.vue"; // 方式三
```

# 自定义组件
```typescript
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  components: [
    {
      path: "~/components",
      pathPrefix: false, // 关闭组件的前缀写法
    },
    {
      path: "~/otherComponents" // 让nuxt对自定义组件文件夹进行扫描
    }
  ],
});
```

# 样式
**方式一**

```vue
<script setup>
  useHead({
    title: "首页",
    link: [
      {
        rel: "stylesheet",
        href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
      },
    ],
  });
</script>

<style scoped>
  @import "~/assets/index.css";
</style>
```

**方式二**

```typescript
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/index.css"],
  app: {
    head: {
      link: [
        {
          rel: "stylesheet",
          href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css",
        },
      ],
    },
  },
});
```

# 全局中间件
1. 命名需要按如下规则：`[name].global.ts`
2. 全局中间件自动执行

# 命名中间件和本地中间件
1. 命名需要按如下规则：`[name].ts`
2. 命名中间件和本地中间件需要手动执行

**命名中间件**

```javascript
definePageMeta({
  middleware: [name],
});
```

**本地中间件**

```javascript
definePageMeta({
  middleware: [
    () => {
      console.log("local middleware");
    },
  ],
});
```

