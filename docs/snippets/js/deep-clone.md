<script setup>
import { ref } from 'vue'

const source = {
  user: { name: '张三', tags: ['前端', 'Vue'] },
  count: 1,
}
const cloneDisplay = ref('')
const sourceDisplay = ref(JSON.stringify(source, null, 2))

function cloneAndMutate() {
  const cloned = structuredClone(source)
  cloned.user.tags.push('全栈')
  cloned.count = 999
  cloneDisplay.value = JSON.stringify(cloned, null, 2)
  sourceDisplay.value = JSON.stringify(source, null, 2)
}

function reset() {
  source.user.tags = ['前端', 'Vue']
  source.count = 1
  cloneDisplay.value = ''
  sourceDisplay.value = JSON.stringify(source, null, 2)
}
</script>

# 深拷贝

现代浏览器和 Node.js 17+ 原生支持 `structuredClone`，一行完成深拷贝：

```javascript
const cloned = structuredClone(this.data)
```

<DemoBox title="点击按钮：克隆后修改副本，原对象不受影响">
  <div class="dc-panel">
    <div class="dc-col">
      <div class="dc-label">原对象</div>
      <pre class="dc-pre">{{ sourceDisplay }}</pre>
    </div>
    <div class="dc-col">
      <div class="dc-label">克隆并修改后的副本</div>
      <pre class="dc-pre">{{ cloneDisplay || '（点击按钮查看）' }}</pre>
    </div>
  </div>
  <div class="dc-actions">
    <button class="dc-btn" @click="cloneAndMutate">克隆并修改副本</button>
    <button class="dc-btn dc-btn--ghost" @click="reset">重置</button>
  </div>
</DemoBox>

::: warning structuredClone 的局限
不能拷贝函数、DOM 节点、`Symbol` 为键的属性，也不保留原型链（类实例会变成普通对象）。涉及这些场景时用手写实现或 lodash 的 `cloneDeep`。
:::

## 手写实现（兼容旧环境）

用 Map 缓存已克隆的对象，可处理循环引用：

```javascript
export function deepClone(target, map = new Map()) {
  if (target !== null && typeof target === 'object') {
    // 从缓存容器中读取克隆对象
    let cloneTarget = map.get(target)
    // 如果存在, 返回前面缓存的克隆对象（处理循环引用）
    if (cloneTarget) {
      return cloneTarget
    }
    // 创建克隆对象(可能是{}或者[])
    if (target instanceof Array) {
      cloneTarget = []
      map.set(target, cloneTarget)
      target.forEach((item, index) => {
        cloneTarget[index] = deepClone(item, map)
      })
    } else {
      cloneTarget = {}
      map.set(target, cloneTarget)
      Object.keys(target).forEach(key => {
        cloneTarget[key] = deepClone(target[key], map)
      })
    }
    return cloneTarget
  }
  return target
}
```

<style scoped>
.dc-panel {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
}

.dc-col {
  flex: 1;
  min-width: 0;
}

.dc-label {
  font-size: 13px;
  color: var(--vp-c-text-2);
  margin-bottom: 6px;
}

.dc-pre {
  margin: 0;
  padding: 10px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  font-size: 12px;
  line-height: 1.6;
  overflow-x: auto;
}

.dc-actions {
  margin-top: 12px;
  display: flex;
  gap: 12px;
}

.dc-btn {
  padding: 6px 16px;
  border: none;
  border-radius: 4px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.dc-btn:hover {
  background: var(--vp-c-brand-2);
}

.dc-btn--ghost {
  background: transparent;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}
</style>
