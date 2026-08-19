---
outline: deep
---

<script setup>
import { ref } from 'vue'

// 表格时间格式化(时间戳转"2023-09-14 15:17:44"格式)
function formatDate(cellValue) {
  if (cellValue == null || cellValue == "") return "";
  var date = new Date(cellValue)
  var year = date.getFullYear()
  var month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
  var day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  var hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
  var minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
  var seconds = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
  return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds
}

const consoleName = 'Version'
const consoleValue = ref(formatDate(Date.now()))

function print() {
  console.log(
    `%c ${consoleName} %c ${consoleValue.value} %c`,
    'background:#35495e ; padding: 1px; border-radius: 3px 0 0 3px;  color: #fff',
    'background:#41b883 ; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff',
    'background:transparent'
  )
}
</script>

# 控制台打印版本打包时间

### 在 public 文件夹的 index.html 中

```html
<script>
  // 获取当前版本打包时间
  window.versionTime = parseInt('<%=new Date().getTime()%>');
</script>
```

### 根据需求在合适的位置添加打印代码（可放在 getInfo 接口中）

```javascript
// 打印版本信息
if (process.env.NODE_ENV === 'production') {
  const consoleName = 'Version'
  const consoleValue = formatDate(window.versionTime)
  console.log(
    `%c ${consoleName} %c ${consoleValue} %c`,
    'background:#35495e ; padding: 1px; border-radius: 3px 0 0 3px;  color: #fff',
    'background:#41b883 ; padding: 1px; border-radius: 0 3px 3px 0;  color: #fff',
    'background:transparent'
  )
}
```

<DemoBox title="控制台中的实际显示效果（模拟）">
  <div class="vt-preview">
    <span class="vt-name">{{ consoleName }}</span><span class="vt-value">{{ consoleValue }}</span>
  </div>
  <button class="vt-btn" @click="print">在真实控制台打印（F12 查看）</button>
</DemoBox>

```javascript
// 表格时间格式化(时间戳转"2023-09-14 15:17:44"格式)
export function formatDate(cellValue) {
  if (cellValue == null || cellValue == "") return "";
  var date = new Date(cellValue)
  var year = date.getFullYear()
  var month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
  var day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate()
  var hours = date.getHours() < 10 ? '0' + date.getHours() : date.getHours()
  var minutes = date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()
  var seconds = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds()
  return year + '-' + month + '-' + day + ' ' + hours + ':' + minutes + ':' + seconds
}
```

<style scoped>
.vt-preview {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 13px;
  font-family: var(--vp-font-family-mono);
}

.vt-name {
  background: #35495e;
  padding: 1px 4px;
  border-radius: 3px 0 0 3px;
  color: #fff;
}

.vt-value {
  background: #41b883;
  padding: 1px 4px;
  border-radius: 0 3px 3px 0;
  color: #fff;
}

.vt-btn {
  margin-top: 12px;
  padding: 5px 14px;
  border: none;
  border-radius: 4px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.vt-btn:hover {
  background: var(--vp-c-brand-2);
}
</style>
