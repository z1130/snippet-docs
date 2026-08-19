<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const p2 = (n) => String(n).padStart(2, '0')

function getNowTime() {
  const d = new Date()
  return `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}:${p2(d.getSeconds())}`
}
const now = ref('')
let timer
onMounted(() => {
  now.value = getNowTime()
  timer = setInterval(() => (now.value = getNowTime()), 1000)
})
onUnmounted(() => clearInterval(timer))

function daysDistance(date1, date2) {
  date1 = Date.parse(date1)
  date2 = Date.parse(date2)
  var ms = Math.abs(date2 - date1)
  return Math.floor(ms / (24 * 3600 * 1000))
}
const day1 = ref('2026-08-01')
const day2 = ref('2026-08-19')
const daysResult = computed(() => {
  if (!day1.value || !day2.value) return '—'
  const r = daysDistance(day1.value, day2.value)
  return Number.isNaN(r) ? '日期格式不正确' : r + ' 天'
})

function getPreMonth(date) {
  let arr = date.split('-')
  let year = arr[0]
  let month = arr[1]
  let day = arr[2]
  let days = new Date(year, month, 0)
  days = days.getDate()
  let year2 = year
  let month2 = parseInt(month) - 1
  if (month2 == 0) {
    year2 = parseInt(year2) - 1
    month2 = 12
  }
  let day2 = day
  let days2 = new Date(year2, month2, 0)
  days2 = days2.getDate()
  if (day2 > days2) {
    day2 = days2
  }
  if (month2 < 10) {
    month2 = '0' + month2
  }
  return year2 + '-' + month2 + '-' + day2
}
const preMonthInput = ref('2026-08-19')
const preMonthResult = computed(() => (preMonthInput.value ? getPreMonth(preMonthInput.value) : '—'))

function getMonday(date) {
  var dd = new Date(date)
  var week = dd.getDay()
  var minus = week ? week - 1 : 6
  dd.setDate(dd.getDate() - minus)
  return dd.getFullYear() + '-' + p2(dd.getMonth() + 1) + '-' + p2(dd.getDate())
}
function getSunday(date) {
  var dd = new Date(date)
  var week = dd.getDay()
  var minus = week ? week - 1 : 6
  dd.setDate(dd.getDate() - minus)
  dd.setDate(dd.getDate() + 6)
  return dd.getFullYear() + '-' + p2(dd.getMonth() + 1) + '-' + p2(dd.getDate())
}
const weekInput = ref('2026-08-19')
const mondayResult = computed(() => (weekInput.value ? getMonday(weekInput.value) : '—'))
const sundayResult = computed(() => (weekInput.value ? getSunday(weekInput.value) : '—'))

function formatTimestamp(timestamp) {
  let date
  const len = timestamp.toString().length
  if (len === 10 || len === 11) {
    date = new Date(timestamp * 1000)
  } else if (len === 12 || len === 13) {
    date = new Date(timestamp)
  } else if (len === 19) {
    date = new Date(Math.floor(timestamp / 1000000))
  } else {
    return '时间戳不合法'
  }
  return `${date.getFullYear()}-${p2(date.getMonth() + 1)}-${p2(date.getDate())} ${p2(date.getHours())}:${p2(date.getMinutes())}:${p2(date.getSeconds())}`
}
const tsInput = ref('1716257398000')
const tsResult = computed(() => {
  const n = Number(tsInput.value.trim())
  if (!tsInput.value.trim() || Number.isNaN(n)) return '请输入数字时间戳'
  return formatTimestamp(n)
})
</script>

# 日期时间方法

## 获取当前详细时间

格式如 `2021-10-27 17:52:59`，月/日/时/分/秒的个位数需补零，用 `padStart` 实现：

```javascript
// 获取当前详细时间 如：2021-10-27 17:52:59
function getNowTime() {
  const d = new Date()
  const p = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}
```

<DemoBox title="实时时钟">
  <div class="dt-now">{{ now }}</div>
</DemoBox>

## 计算 2 个日期相差的天数

```javascript
// date1和date2是'2021-10-27'格式，date2 - date1
function daysDistance(date1, date2) {
  // parse() 是 Date 的一个静态方法 , 所以应该使用 Date.parse() 来调用，而不是作为 Date 的实例方法。
  // 返回该日期距离 1970/1/1 午夜时间的毫秒数
  date1 = Date.parse(date1);
  date2 = Date.parse(date2);
  //计算两个日期之间相差的毫秒数的绝对值
  var ms = Math.abs(date2 - date1);
  //毫秒数除以一天的毫秒数,就得到了天数
  var days = Math.floor(ms / (24 * 3600 * 1000));
  return days;
}
```

<DemoBox title="选择两个日期，实时计算相差天数">
  <div class="dt-panel">
    <input v-model="day1" type="date" class="dt-input" />
    <input v-model="day2" type="date" class="dt-input" />
    <span>相差 <b class="dt-highlight">{{ daysResult }}</b></span>
  </div>
</DemoBox>

## 获取当前日期的前一个月

```javascript
// date是"2022-10-01"的格式
function getPreMonth(date) {
  let arr = date.split('-')
  let year = arr[0] //获取当前日期的年份
  let month = arr[1] //获取当前日期的月份
  let day = arr[2] //获取当前日期的日
  let days = new Date(year, month, 0)
  days = days.getDate() //获取当前日期中月的天数
  let year2 = year
  let month2 = parseInt(month) - 1
  if (month2 == 0) {
    year2 = parseInt(year2) - 1
    month2 = 12
  }
  let day2 = day
  let days2 = new Date(year2, month2, 0)
  days2 = days2.getDate()
  if (day2 > days2) {
    day2 = days2
  }
  if (month2 < 10) {
    month2 = '0' + month2
  }
  let t2 = year2 + '-' + month2 + '-' + day2
  return t2
}
```

<DemoBox title="选择日期，计算前一个月（自动处理月末天数差异）">
  <div class="dt-panel">
    <input v-model="preMonthInput" type="date" class="dt-input" />
    <span>前一个月：<b class="dt-highlight">{{ preMonthResult }}</b></span>
  </div>
</DemoBox>

## 获取指定日期的周一和周日

```javascript
// date是"2022-10-01"的格式
// 获取周一
function getMonday(date) {
  var dd = new Date(date)
  var week = dd.getDay(); //获取时间的星期数
  var minus = week ? week - 1 : 6;
  dd.setDate(dd.getDate() - minus); //获取周一日期
  var y = dd.getFullYear();
  var m = dd.getMonth() + 1 < 10 ? "0" + (dd.getMonth() + 1) : dd.getMonth() + 1;
  var d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate();
  return y + "-" + m + "-" + d;
}
// 获取周日
function getSunday(date) {
  var dd = new Date(date)
  var week = dd.getDay(); //获取时间的星期数
  var minus = week ? week - 1 : 6;
  dd.setDate(dd.getDate() - minus);//获取周一日期
  dd.setDate(dd.getDate() + 6)//加6得到周日日期
  var y = dd.getFullYear();
  var m = dd.getMonth() + 1 < 10 ? "0" + (dd.getMonth() + 1) : dd.getMonth() + 1;
  var d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate();
  return y + "-" + m + "-" + d;
}
```

<DemoBox title="选择日期，显示所在周的周一和周日">
  <div class="dt-panel">
    <input v-model="weekInput" type="date" class="dt-input" />
    <span>周一 <b class="dt-highlight">{{ mondayResult }}</b></span>
    <span>周日 <b class="dt-highlight">{{ sundayResult }}</b></span>
  </div>
</DemoBox>

## 将时间戳转换成时间（支持秒/毫秒/纳秒）

```javascript
function formatTimestamp(timestamp) {
	let date;
  if (timestamp.toString().length === 10 || timestamp.toString().length === 11) {
      date = new Date(timestamp * 1000);
  } else if (timestamp.toString().length === 12 || timestamp.toString().length === 13) {
      date = new Date(timestamp);
  } else if (timestamp.toString().length === 19) {
      date = new Date(Math.floor(timestamp / 1000000));
  } else {
      return "时间戳不合法";
  }

	const year = date.getFullYear();
	const month = (date.getMonth() + 1).toString().padStart(2, '0');
	const day = date.getDate().toString().padStart(2, '0');
	const hours = date.getHours().toString().padStart(2, '0');
	const minutes = date.getMinutes().toString().padStart(2, '0');
	const seconds = date.getSeconds().toString().padStart(2, '0');

	return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

console.log(formatTimestamp(1716257393000000000)); // "2024-05-21 10:09:53"
console.log(formatTimestamp(1716257398000)); // "2024-05-21 10:09:58"
console.log(formatTimestamp(1716257401)); // "2024-05-21 10:10:01"
```

<DemoBox title="输入时间戳（秒 10 位 / 毫秒 13 位 / 纳秒 19 位），实时转换">
  <div class="dt-panel">
    <input v-model="tsInput" class="dt-input dt-input--wide" placeholder="如 1716257398000" />
    <span>结果：<b class="dt-highlight">{{ tsResult }}</b></span>
  </div>
</DemoBox>

::: warning 纳秒精度
19 位纳秒时间戳超过 `Number.MAX_SAFE_INTEGER`（16 位），直接转 `Number` 会丢失末几位精度。对精度敏感的场景改用 `BigInt` 处理后再除。
:::

<style scoped>
.dt-now {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 20px;
  font-weight: 600;
  font-family: var(--vp-font-family-mono);
  text-align: center;
  color: var(--vp-c-brand-1);
}

.dt-panel {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.dt-input {
  padding: 5px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 13px;
}

.dt-input--wide {
  width: 220px;
  font-family: var(--vp-font-family-mono);
}

.dt-highlight {
  color: var(--vp-c-brand-1);
}
</style>
