---
outline: false
---

<script setup>
import { ref } from 'vue'

const min = ref(1)
const max = ref(100)
const result = ref('—')
const history = ref([])

function randomInt(x, y) {
  return Math.round(Math.random() * (y - x) + x)
}

function generate() {
  const r = randomInt(Number(min.value), Number(max.value))
  result.value = String(r)
  history.value.unshift(r)
  if (history.value.length > 10) history.value.pop()
}
</script>

# 数字方法

## 随机生成 x~y 之间的随机整数

```javascript
Math.round(Math.random() * (y - x) + x)
```

<DemoBox title="设定范围后点击生成（保留最近 10 次结果）">
  <div class="nm-panel">
    <label>
      x
      <input v-model="min" type="number" class="nm-input" />
    </label>
    <label>
      y
      <input v-model="max" type="number" class="nm-input" />
    </label>
    <button class="nm-btn" @click="generate">生成随机整数</button>
    <span class="nm-result">{{ result }}</span>
  </div>
  <div v-if="history.length" class="nm-history">
    最近结果：{{ history.join('、') }}
  </div>
</DemoBox>

::: warning 边界说明
`Math.round` 的取整特性导致**两端边界值（x 和 y）的概率是中间值的一半**。需要严格均匀分布时用 `Math.floor(Math.random() * (y - x + 1)) + x`。
:::

<style scoped>
.nm-panel {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.nm-panel label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.nm-input {
  width: 70px;
  padding: 4px 8px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.nm-btn {
  padding: 5px 14px;
  border: none;
  border-radius: 4px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.nm-btn:hover {
  background: var(--vp-c-brand-2);
}

.nm-result {
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.nm-history {
  margin-top: 8px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
</style>
