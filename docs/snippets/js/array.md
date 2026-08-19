<script setup>
const source = [5, 4, 7, 8, 9, 2, 7, 5]
const dedupeRows = [
  { method: 'filter + indexOf', result: JSON.stringify(source.filter((item, index, arr) => arr.indexOf(item) === index)) },
  { method: '[...new Set(array)]', result: JSON.stringify([...new Set(source)]) },
  { method: 'Array.from(new Set(array))', result: JSON.stringify(Array.from(new Set(source))) },
]

const genRows = [
  { expr: 'Array.from({ length: 5 }, (_, i) => i)', result: JSON.stringify(Array.from({ length: 5 }, (_, i) => i)) },
  { expr: 'Array.from({ length: 5 }, (_, i) => i + 1)', result: JSON.stringify(Array.from({ length: 5 }, (_, i) => i + 1)) },
]
</script>

# 数组方法

## 数组去重

```javascript
const array = [5, 4, 7, 8, 9, 2, 7, 5]

const newArr = array.filter((item, index, arr) => arr.indexOf(item) === index)
// or
const newArr2 = [...new Set(array)]
// or
const newArr3 = Array.from(new Set(array))
// 输出: [5, 4, 7, 8, 9, 2]
```

<DemoBox title="源数组 [5, 4, 7, 8, 9, 2, 7, 5]，三种写法结果一致">
  <table class="am-table">
    <thead>
      <tr><th>写法</th><th>结果</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in dedupeRows" :key="row.method">
        <td><code>{{ row.method }}</code></td>
        <td><code>{{ row.result }}</code></td>
      </tr>
    </tbody>
  </table>
</DemoBox>

## 生成指定长度的数组

```javascript
Array.from({ length: 5 }, (_, i) => i)      // 输出[0,1,2,3,4]
Array.from({ length: 5 }, (_, i) => i + 1)  // 输出[1,2,3,4,5]
```

<DemoBox title="实时计算结果">
  <table class="am-table">
    <thead>
      <tr><th>表达式</th><th>结果</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in genRows" :key="row.expr">
        <td><code>{{ row.expr }}</code></td>
        <td><code>{{ row.result }}</code></td>
      </tr>
    </tbody>
  </table>
</DemoBox>

<style scoped>
.am-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  display: table;
}

.am-table th,
.am-table td {
  text-align: left;
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
}

.am-table th {
  background: var(--vp-c-bg-soft);
}
</style>
