---
outline: 'deep'
---

# CSS 选择符运用

## 相邻选择器

`+` 选中紧随其后的下一个兄弟元素。示例 HTML 结构：

```html
<ul>
  <li>1</li>
  <li class="lis2">2</li>
  <li>3</li>
  <li>4</li>
</ul>
```

### 选中 lis2 下一个 li 标签（即第 3 个）

```css
.lis2 + li {
  background-color: red;
}
```

<DemoBox title=".lis2 + li：只命中第 3 项">
  <ul class="sel-list sel-list--a">
    <li>1</li>
    <li class="lis2">2</li>
    <li>3（被选中）</li>
    <li>4</li>
  </ul>
</DemoBox>

### 排除第一个 li 标签，适用于加边框等操作

```css
ul li + li {
  background-color: red;
}
```

<DemoBox title="ul li + li：除第一项外都有背景色">
  <ul class="sel-list sel-list--b">
    <li>1</li>
    <li>2</li>
    <li>3</li>
    <li>4</li>
  </ul>
</DemoBox>

<style scoped>
.sel-list {
  list-style: none;
  margin: 0;
  padding: 0;
  font-size: 14px;
}

.sel-list li {
  padding: 6px 12px;
}

.sel-list--a .lis2 + li {
  background-color: red;
  color: #fff;
}

.sel-list--b li + li {
  background-color: red;
  color: #fff;
}
</style>
