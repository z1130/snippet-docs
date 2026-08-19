<script setup>
import { ref, onUnmounted } from 'vue'

function throttle(callback, wait) {
  let start = 0
  return function (event) {
    const current = Date.now()
    if (current - start > wait) {
      callback.call(this, event)
      start = current
    }
  }
}

function debounce(callback, wait) {
  let timeoutId = -1
  return function (event) {
    if (timeoutId !== -1) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      callback.call(this, event)
      timeoutId = -1
    }, wait)
  }
}

const clickCount = ref(0)
const throttledCount = ref(0)
const onThrottledClick = throttle(() => throttledCount.value++, 1000)
function handleThrottleClick() {
  clickCount.value++
  onThrottledClick()
}
function resetThrottle() {
  clickCount.value = 0
  throttledCount.value = 0
}

const inputCount = ref(0)
const debouncedCount = ref(0)
const keyword = ref('')
const onDebouncedInput = debounce(() => debouncedCount.value++, 500)
function handleInput() {
  inputCount.value++
  onDebouncedInput()
}

onUnmounted(() => {})
</script>

# 函数节流与防抖

## 函数节流

```javascript
/* 
实现函数节流（单位时间内事件只能触发一次）
- 语法: throttle(callback, wait)
- 功能: 创建一个节流函数，在 wait 毫秒内最多执行 `callback` 一次
- 场景：窗口调整（resize）、页面滚动（scroll）、DOM 元素的拖拽功能实现（mousemove）、抢购疯狂点击（click）
*/
export function throttle(callback, wait) {
  let start = 0
  // 返回一个事件监听函数(也就是节流函数)
  return function (event) {
    // 只有当距离上次处理的时间间隔超过了wait时, 才执行处理事件的函数
    const current = Date.now()
    if (current - start > wait) {
      callback.call(this, event) // 需要指定this和参数
      start = current
    }
  }
}
```

```javascript
// 由于 throttle 的返回值是一个function，所以不能在方法内部使用
// 如果在Vue中无法获取this，则要将箭头函数换成声明式函数
throttleClick: throttle(() => {
  console.log('throttle')
}, 1000),
```

<DemoBox title="连续快速点击按钮：点击次数被节流到 1 秒 1 次">
  <div class="td-panel">
    <button class="td-btn" @click="handleThrottleClick">快速点我</button>
    <button class="td-btn td-btn--ghost" @click="resetThrottle">重置</button>
    <span>原始点击：<b>{{ clickCount }}</b> 次</span>
    <span>实际执行：<b class="td-highlight">{{ throttledCount }}</b> 次</span>
  </div>
</DemoBox>

## 函数防抖

```javascript
/*
实现函数防抖（只有最后一次触发生效，前面N多次的触发都会被忽略）
- 语法: debounce(callback, wait)
- 功能: 创建一个防抖动函数，该函数会从上一次被调用后，延迟 `wait` 毫秒后调用 `callback`
- 场景：输入框实时搜索联想（keyup/input）
*/
export function debounce(callback, wait) {
  // 用来保存定时器任务的标识id
  let timeoutId = -1
  // 返回一个事件监听函数(也就是防抖函数)
  return function (event) {
    // 清除未执行的定时器任务
    if (timeoutId !== -1) {
      clearTimeout(timeoutId)
    }
    // 启动延迟 await 时间后执行的定时器任务
    timeoutId = setTimeout(() => {
      // 调用 callback 处理事件
      callback.call(this, event)
      // 处理完后重置标识
      timeoutId = -1
    }, wait)
  }
}
```

```javascript
// 由于 debounce 的返回值是一个function，所以不能在方法内部使用
// 如果在Vue中无法获取this，则要将箭头函数换成声明式函数
debounceClick: debounce(() => {
  console.log('debounce')
}, 500),
```

<DemoBox title="在输入框连续输入：停止输入 500ms 后才触发一次">
  <div class="td-panel">
    <input v-model="keyword" class="td-input" placeholder="连续输入几个字试试" @input="handleInput" />
    <span>原始输入：<b>{{ inputCount }}</b> 次</span>
    <span>实际触发：<b class="td-highlight">{{ debouncedCount }}</b> 次</span>
  </div>
</DemoBox>

::: tip 节流 vs 防抖
- **节流**是「按固定频率执行」——持续触发期间也会规律地执行（滚动加载）。
- **防抖**是「等触发停止后才执行」——只有最后一次生效（搜索联想）。
:::

<style scoped>
.td-panel {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.td-btn {
  padding: 6px 16px;
  border: none;
  border-radius: 4px;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-size: 14px;
  cursor: pointer;
}

.td-btn:hover {
  background: var(--vp-c-brand-2);
}

.td-btn--ghost {
  background: transparent;
  color: var(--vp-c-text-2);
  border: 1px solid var(--vp-c-divider);
}

.td-input {
  width: 200px;
  padding: 6px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
  outline: none;
}

.td-highlight {
  color: var(--vp-c-brand-1);
}
</style>
