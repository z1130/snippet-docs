---
outline: deep
---

# 动态配置 API 地址

### 1. 在 public 文件夹中，新建一个 `config.js`

<img src="/images/engineering/dynamic-config-1.png" width="313">

### 2. config.js 写入可配置的 api 地址

<img src="/images/engineering/dynamic-config-2.png" width="544">

```javascript
window.g = {
  BASE_URL: 'http://172.16.40.40:88888888'
}
```

### 3. 在 `index.html` 中引入刚刚定义的 config.js（要最先引入）

<img src="/images/engineering/dynamic-config-3.png" width="945">

```html
<script type="text/javascript">
  document.write("<script src='/config.js?v=" + new Date().getTime() + "'><\/script>");
</script>
```

### 4. 在 `request.js` 中使用

<img src="/images/engineering/dynamic-config-4.png" width="1197">

```javascript
// Vite 项目使用 import.meta.env
// process.env 是 Vue CLI（webpack）的写法，在 Vite 项目中虽然部分场景能用（Vite 做了兼容），但属于遗留写法，不要依赖它。
baseURL: process.env.NODE_ENV == 'production' ? window.g.BASE_URL + '/api' : process.env.VUE_APP_BASE_URL + '/api'
```

### 5. 项目运行打包后，dist 文件夹会多一个文件，这个可以进行动态配置

<img src="/images/engineering/dynamic-config-5.png" width="201">
