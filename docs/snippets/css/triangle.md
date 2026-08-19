---
outline: false
---

# CSS 画三角形

利用 `border` 拼接处的斜切特性：宽高为 0 时，要画哪个方向的三角，就把**相反方向**的 border 设置颜色，其余三个方向设透明。

```css
/* 上三角（▲）：给相反方向的 border-bottom 着色 */
.topTriangle {
  width: 0;
  height: 0;
  border-top: 100px solid transparent;
  border-bottom: 100px solid #ccc;
  border-left: 100px solid transparent;
  border-right: 100px solid transparent;
}
```

::: warning
若给 `border-top` 着色，得到的是尖角朝下的 ▼，而不是上三角。记忆口诀：**着色边在尖角的反方向**。
:::

```html
<div class="topTriangle"></div>
```

<DemoBox title="四个方向的三角形">
  <div class="tri-row">
    <div class="tri tri-top"></div>
    <div class="tri tri-bottom"></div>
    <div class="tri tri-left"></div>
    <div class="tri tri-right"></div>
  </div>
</DemoBox>

<style scoped>
.tri-row {
  display: flex;
  align-items: center;
  gap: 40px;
  padding: 24px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
}

.tri {
  width: 0;
  height: 0;
}

/* 上三角：给相反方向的 border-bottom 着色 */
.tri-top {
  border-bottom: 50px solid var(--vp-c-brand-1);
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
}

.tri-bottom {
  border-top: 50px solid var(--vp-c-brand-1);
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
}

.tri-left {
  border-right: 50px solid var(--vp-c-brand-1);
  border-top: 50px solid transparent;
  border-bottom: 50px solid transparent;
}

.tri-right {
  border-left: 50px solid var(--vp-c-brand-1);
  border-top: 50px solid transparent;
  border-bottom: 50px solid transparent;
}
</style>
