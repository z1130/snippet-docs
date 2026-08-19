---
outline: false
---

# 禁止 HTML 页面的部分操作

通过 `body` 上的两个内联事件，禁止文本选择和鼠标右键菜单。

```html
<body onselectstart="return false" oncontextmenu="return false">
    <!--
      禁止选择：onselectstart="return false"
      禁止鼠标右键：oncontextmenu="return false"
    -->
</body>
```

<DemoBox title="在下方区域尝试选中文字或点击右键">
  <div class="dpa-zone" onselectstart="return false" oncontextmenu="return false">
    这段文字无法被选中，区域内右键菜单也被禁用。
  </div>
</DemoBox>

<style scoped>
.dpa-zone {
  padding: 24px 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}
</style>
