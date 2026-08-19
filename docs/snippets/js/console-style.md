---
outline: false
---

<script setup>
const consoleName = 'Version'
const consoleValue = '2023-08-09 10:30:00'

function print() {
  console.log(
    `%c ${consoleName} %c ${consoleValue} %c`,
    'background:#35495e ; padding: 1px; border-radius: 3px 0 0 3px;  color: #fff',
    'background:#41b883 ; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff',
    'background:transparent'
  )
}
</script>

# 控制台打印带样式的信息

利用 `console.log` 的 `%c` 占位符为各段文本分别指定 CSS 样式，常用于打印版本信息。

```javascript
// 打印版本信息
const consoleName = 'Version'
const consoleValue = "2023-08-09 10:30:00"
console.log(
  `%c ${consoleName} %c ${consoleValue} %c`,
  'background:#35495e ; padding: 1px; border-radius: 3px 0 0 3px;  color: #fff',
  'background:#41b883 ; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff',
  'background:transparent'
)
```

<DemoBox title="控制台中的实际显示效果（模拟）">
  <div class="cs-preview">
    <span class="cs-name">{{ consoleName }}</span><span class="cs-value">{{ consoleValue }}</span>
  </div>
  <button class="cs-btn" @click="print">在真实控制台打印（F12 查看）</button>
</DemoBox>

::: tip
`%c` 之后的每段文本依次对应一个样式参数，末尾的空 `%c` 用于重置后续输出的样式。该特性仅 Chrome / Edge / Firefox 等桌面浏览器控制台支持，不影响功能、可安全留在生产代码中。
:::

<style scoped>
.cs-preview {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 13px;
  font-family: var(--vp-font-family-mono);
}

.cs-name {
  background: #35495e;
  padding: 1px 4px;
  border-radius: 3px 0 0 3px;
  color: #fff;
}

.cs-value {
  background: #41b883;
  padding: 1px 4px;
  border-radius: 0 3px 3px 0;
  color: #fff;
}

.cs-btn {
  margin-top: 12px;
  padding: 5px 14px;
  border: none;
  border-radius: 4px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.cs-btn:hover {
  background: var(--vp-c-brand-2);
}
</style>
