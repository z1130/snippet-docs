---
outline: false
---

# label 文字两端对齐

表单 label 字数不一致时（如「姓名」「手机号」），让文字左右撑开，统一宽度展示。

```css
.label {
  min-width: 70px;
  max-width: 70px;
  display: inline-block;
  text-align: justify;
  text-align-last: justify;
  word-break: break-all;
  text-justify: distribute; /* 兼容火狐浏览器 */
  text-justify: distribute-all-lines; /* 兼容 IE 浏览器 */
  position: relative;
  padding-right: 8px;

  &::after {
    content: ':';
    position: absolute;
    right: 0;
  }
}
```

::: tip
`&::after` 是 SCSS 嵌套写法，纯 CSS 中需展开为 `.label::after`。
:::

<DemoBox title="不同字数的 label 等宽对齐">
  <div class="lj-form">
    <div class="lj-row"><span class="lj-label">姓名</span><input placeholder="请输入姓名" /></div>
    <div class="lj-row"><span class="lj-label">电话</span><input placeholder="请输入电话" /></div>
    <div class="lj-row"><span class="lj-label">手机号</span><input placeholder="请输入手机号" /></div>
  </div>
</DemoBox>

<style scoped>
.lj-form {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.lj-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lj-row + .lj-row {
  margin-top: 10px;
}

.lj-label {
  min-width: 70px;
  max-width: 70px;
  display: inline-block;
  text-align: justify;
  text-align-last: justify;
  word-break: break-all;
  position: relative;
  padding-right: 8px;
}

.lj-label::after {
  content: ':';
  position: absolute;
  right: 0;
}

.lj-row input {
  flex: 1;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  outline: none;
}
</style>
