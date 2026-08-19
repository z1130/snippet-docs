# Vite 常用配置

## 兼容低版本浏览器

### 背景

**低版本浏览器并不支持原生ESM导入的方式**

### 解决方案

#### 安装@vitejs/plugin-legacy

> `@vitejs/plugin-legacy`用来自动生成传统浏览器的`chunk`及与其相对应ES语言特性方面的`polyfill`。兼容版的`chunk`只会在不支持原生 ESM 的浏览器中进行按需加载。

```shell
npm install @vitejs/plugin-legacy -D
```

#### 安装terser

> **注意：必须安装 Terser，因为旧版插件使用 Terser 进行缩小。**

```shell
npm install terser -D
```

### 配置vite.config.ts

> modern chunk 的`build.target`保持`esnext`即可，无需降级编译。旧浏览器加载的是 plugin-legacy 生成的 legacy chunk，兼容性由它保证。

```typescript
import { defineConfig } from "vite";
import legacyPlugin from "@vitejs/plugin-legacy";
export default defineConfig({
  plugins: [
    // 浏览器兼容问题配置
    legacyPlugin({
      targets: ["defaults", "not IE 11"],
      additionalLegacyPolyfills: ["regenerator-runtime/runtime"],
      renderLegacyChunks: true,
      modernPolyfills: true,
    }),
  ],
  build: {
    target: "esnext",
    minify: "terser",
    terserOptions: {
      compress: {
        //  生产环境时移除console
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
});
```

## jsx中驼峰命名类名

```javascript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
export default defineConfig({
  plugins: [vue()],
  css: {
    modules: {
      localsConvention: "camelCase",
    },
  },
});
```

## 配置别名、自动打开浏览器、设置端口

```javascript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";
/*
  如果出现红色语法提示请安装: npm install @types/node -D
  @types/node是TypeScript的一个声明文件包，用于描述Node.js核心模块和常用的第三方库的类型信息
*/

export default defineConfig({
  plugins: [vue()],
  server: {
    host: "0.0.0.0", // 通过ip的形式访问
    port: 8080, // 设置端口号
    open: true, // 自动打开浏览器
  },
  // 配置别名
  resolve: {
    alias: {
      "@": path.resolve("./src"), // 相对路径别名配置，使用 @ 代替 src
    },
  },
});
```

以上`resolve.alias`只作用于 Vite 的构建和开发服务器。要让 IDE 可以对路径进行智能提示、`Ctrl + 鼠标`左键点击快速跳转到对应文件，还需在`tsconfig.json`中配置路径映射：

```jsonc
{
  "compilerOptions": {
    // 在compilerOptions中添加2个属性
    "baseUrl": "./", // 解析非相对模块的基地址，默认是当前目录
    "paths": {
      //路径映射，相对于baseUrl
      "@/*": ["src/*"]
    }
  }
}
```

如果还报错vue文件识别不了，需要在`env.d.ts`里加：

```typescript
/// <reference types="vite/client" />

declare module "*.vue" {
  import type { DefineComponent } from "vue";
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
```

## 配置postcss-pxtorem&flexible

1. 安装

```shell
npm install amfe-flexible postcss-pxtorem -D
```

2. 配置vite.config.ts

```typescript
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import postCssPxToRem from "postcss-pxtorem";

export default defineConfig({
  plugins: [vue()],
  css: {
    // 此代码为适配移动端px2rem
    postcss: {
      plugins: [
        postCssPxToRem({
          rootValue: 37.5, // 1rem的大小
          propList: ["*"], // 需要转换的属性，这里选择全部都进行转换
        }),
      ],
    },
  },
});
```

3. main.ts配置flexible

```typescript
import "amfe-flexible";
```

相关配置：[cssrem](/configs/cssrem)、[flexible.js](/snippets/js/flexible-js)、[一行 CSS 适配 rem](/snippets/css/rem-adapt)

## 生产环境下顶级await不可用

1. npm安装`vite-plugin-top-level-await`插件

```shell
npm install vite-plugin-top-level-await -D
```

2. 配置`vite.config.js`文件

```javascript
import { defineConfig } from "vite";
import topLevelAwait from "vite-plugin-top-level-await";

export default defineConfig({
  plugins: [
    topLevelAwait({
      promiseExportName: "__tla",
      promiseImportName: (i) => `__tla_${i}`,
    }),
  ],
});
```
