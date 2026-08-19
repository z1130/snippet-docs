---
outline: false
---

<script setup>
import { ref } from 'vue'

const search = ref('?nid=123&name=%E4%B8%AD%E6%96%87')
const param = ref('nid')
const result = ref('')

function parse() {
  const r = new URLSearchParams(search.value).get(param.value)
  result.value = r === null ? 'null（未找到该参数）' : r
}

parse()
</script>

# 原生 JavaScript

## html 页面传值 GetQueryString

```javascript
/*父页面传nid值*/
str += "<li><a href='newsDetail.html?nid=" + id + "' target='_blank'>" + docName + "</a></li>";

/*子页面接收nid值，一行搞定*/
const nid = new URLSearchParams(window.location.search).get('nid')
```

<DemoBox title="输入查询串和参数名，实时解析">
  <div class="qs-panel">
    <label class="qs-row">
      <span class="qs-label">location.search</span>
      <input v-model="search" class="qs-input qs-input--wide" @input="parse" />
    </label>
    <label class="qs-row">
      <span class="qs-label">参数名</span>
      <input v-model="param" class="qs-input" @input="parse" />
    </label>
    <div class="qs-row">
      <span class="qs-label">解析结果</span>
      <code class="qs-result">{{ result }}</code>
    </div>
  </div>
</DemoBox>

::: tip
上方演示为了可交互，把 `window.location.search` 换成了可输入的参数，解析逻辑与代码块一致（`URLSearchParams` 自动处理 URL 解码）。
:::

<style scoped>
.qs-panel {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.qs-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.qs-row + .qs-row {
  margin-top: 10px;
}

.qs-label {
  flex-shrink: 0;
  width: 110px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.qs-input {
  width: 120px;
  padding: 5px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-family: var(--vp-font-family-mono);
}

.qs-input--wide {
  width: 100%;
}

.qs-result {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
</style>
