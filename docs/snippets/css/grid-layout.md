# 网格布局示例

## 自适应列数网格

自适应列数的卡片网格，无需媒体查询。

```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
}
```

<DemoBox title="自适应网格（拖动窗口宽度试试）">
  <div class="gl-grid">
    <div class="gl-card" v-for="i in 6" :key="i">卡片 {{ i }}</div>
  </div>
</DemoBox>

## 固定宽度 + 两端对齐

单元格大小固定、容器宽度不确定时，用 `auto-fill` 自动填充列数，配合 `justify-content: space-between` 让每行两端对齐。

```css
.container {
  display: grid;
  justify-content: space-between;
  /* 第一个属性：行与行间隔，第二个属性：列与列间隔 */
  gap: 20px 20px;
  /* auto-fill 表示自动填充，200px 为 item 的宽度 */
  grid-template-columns: repeat(auto-fill, 200px);
}

.container > .item {
  width: 200px;
  background-color: #ccc;
}
```

```html
<div class="container">
  <div class="item" v-for="item in 21" :key="item">{{ item }}</div>
</div>
```

<DemoBox title="固定 200px 列宽 + 两端对齐（末行不满时向左贴齐需注意）">
  <div class="gl-fixed">
    <div class="gl-fixed-item" v-for="i in 8" :key="i">{{ i }}</div>
  </div>
</DemoBox>

::: tip
`space-between` 会让**末行**也两端对齐——末行不满时元素会被拉散（如上方演示的第 2 行）。若需末行左对齐，去掉 `justify-content: space-between`，仅靠固定 `gap` 控制间距即可。
:::

<style scoped>
.gl-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
}

.gl-card {
  display: grid;
  place-items: center;
  height: 80px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 14px;
}

.gl-fixed {
  display: grid;
  justify-content: space-between;
  gap: 20px 20px;
  grid-template-columns: repeat(auto-fill, 200px);
}

.gl-fixed-item {
  display: grid;
  place-items: center;
  width: 200px;
  height: 60px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
}
</style>
