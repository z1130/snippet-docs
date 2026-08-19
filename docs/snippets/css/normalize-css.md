---
outline: false
---

# normalize.css

normalize.css 提供了跨浏览器的样式一致性。

```bash
# 安装
npm install --save normalize.css
```

```javascript
// main.js 引入
import 'normalize.css/normalize.css'
```

如果引入报错，可能没有安装 css-loader 和 style-loader 或者 sass-loader：

```bash
npm install css-loader style-loader
```
