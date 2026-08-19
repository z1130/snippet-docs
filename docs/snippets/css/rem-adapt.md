---
outline: false
---

# 一行 CSS 适配 rem

750 是设计稿的宽度：之后的单位直接 1:1 使用设计稿的大小，单位是 rem。

```css
html {
  font-size: calc(100vw / 750);
}
```

此时 `1rem = 100vw / 750`，设计稿上量出的 px 数值直接除以 100 写成 rem 即可（如设计稿 200px → `2rem`）。

::: warning
1rem 过小可能导致部分浏览器命中最小字号限制，实际项目常乘 100 放大（`calc(100vw / 750 * 100)`），此时设计稿数值直接以 px 转 rem（200px → `2rem`）。
:::
