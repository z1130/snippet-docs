<script setup>
const opObj = { a: null, b: 0, c: '' }
const opRows = [
  { expr: 'null ?? "默认值"', result: String(null ?? '默认值') },
  { expr: '0 ?? "默认值"', result: String(0 ?? '默认值') },
  { expr: 'let a = null; a ??= 5', result: String((() => { let a = null; a ??= 5; return a })()) },
  { expr: 'let b = 0; b ??= 5', result: String((() => { let b = 0; b ??= 5; return b })()) },
  { expr: 'let c = 1; c &&= 9', result: String((() => { let c = 1; c &&= 9; return c })()) },
  { expr: "let d = ''; d ||= 'fallback'", result: String((() => { let d = ''; d ||= 'fallback'; return d })()) },
]

const obj = { name: 'John', age: 30, city: 'New York' }
const keysRows = [
  { method: 'Object.keys(obj)', result: JSON.stringify(Object.keys(obj)) },
  { method: 'Object.getOwnPropertyNames(obj)', result: JSON.stringify(Object.getOwnPropertyNames(obj)) },
  { method: 'for...in 收集', result: JSON.stringify((() => { const k = []; for (const i in obj) k.push(i); return k })()) },
]

const hasRows = [
  { method: "Object.hasOwn(obj, 'name')", result: String(Object.hasOwn(obj, 'name')) },
  { method: "obj.hasOwnProperty('name')", result: String(obj.hasOwnProperty('name')) },
  { method: "Object.prototype.hasOwnProperty.call(obj, 'name')", result: String(Object.prototype.hasOwnProperty.call(obj, 'name')) },
  { method: "'name' in obj", result: String('name' in obj) },
  { method: "'toString' in obj（in 会查原型链）", result: String('toString' in obj) },
  { method: "Object.hasOwn(obj, 'toString')", result: String(Object.hasOwn(obj, 'toString')) },
]

function omit(obj, fields) {
  if (typeof obj !== 'object' || obj === null) {
    throw new TypeError('第一个参数必须是一个非空对象')
  }
  if (!Array.isArray(fields)) {
    throw new TypeError('第二个参数必须是一个数组')
  }
  const fieldsToOmit = new Set(fields)
  const result = {}
  Reflect.ownKeys(obj).forEach((key) => {
    if (!fieldsToOmit.has(key)) {
      result[key] = obj[key]
    }
  })
  return result
}

const omitSource = {
  id: 12,
  name: '张三',
  age: 12,
  tel: '13298989999',
  email: 'a491@14t6f26.com',
}
const omitResult = JSON.stringify(omit(omitSource, ['id', 'email']))
</script>

# 对象方法

## 表达式或运算符

```javascript
// ??   空值合并运算符，只处理左侧为null或者undefined
// ??=  逻辑空赋值运算符，只处理左侧为null或者undefined
// &&=  逻辑与赋值运算符，处理左侧为真值
// ||=  逻辑或赋值运算符，处理左侧为假值
```

<DemoBox title="各表达式求值结果（注意 0 和 '' 的区别）">
  <table class="om-table">
    <thead>
      <tr><th>表达式</th><th>结果</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in opRows" :key="row.expr">
        <td><code>{{ row.expr }}</code></td>
        <td><code>{{ row.result }}</code></td>
      </tr>
    </tbody>
  </table>
</DemoBox>

## 获取对象中的属性名（返回数组）

```javascript
let obj = {
  name: 'John',
  age: 30,
  city: 'New York',
}

// 方法1
Object.keys(obj);
// 方法2
Object.getOwnPropertyNames(obj); // 如果obj是Vue的响应式数据，这个方法的返回值会多一个'__ob__'属性
// 方法3
let keys =[];
for(let i in obj){
  keys.push(i);
}
```

<DemoBox title="三种方法的返回值（均为实时计算）">
  <table class="om-table">
    <thead>
      <tr><th>方法</th><th>返回值</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in keysRows" :key="row.method">
        <td><code>{{ row.method }}</code></td>
        <td><code>{{ row.result }}</code></td>
      </tr>
    </tbody>
  </table>
</DemoBox>

## 判断属性在对象中是否存在（返回布尔值）

```javascript
let obj = {
  name: 'John',
  age: 30,
  city: 'New York',
}

// 方法1
Object.hasOwn(obj, 'name')
// 方法2
obj.hasOwnProperty('name')
// 方法3
Object.prototype.hasOwnProperty.call(obj, 'name')
// 方法4
'name' in obj


// 应用：根据已有表单字段剔除后台返回的无用字段
//form：原表单数据容器 data：接口返回数据
for(var k in form){
  if(data.hasOwnProperty(k)){
    form[k] = data[k];
  }
}
```

<DemoBox title="四种方法对比（注意 in 会查原型链）">
  <table class="om-table">
    <thead>
      <tr><th>方法</th><th>结果</th></tr>
    </thead>
    <tbody>
      <tr v-for="row in hasRows" :key="row.method">
        <td><code>{{ row.method }}</code></td>
        <td><code>{{ row.result }}</code></td>
      </tr>
    </tbody>
  </table>
</DemoBox>

::: tip
`in` 运算符会沿原型链查找（`'toString' in obj` 为 `true`），其余三种只查自身属性。需要「自身属性」语义时优先用 `Object.hasOwn`（ES2022），避免直接调 `obj.hasOwnProperty`——对象若没有原型（`Object.create(null)`）或属性名被覆盖时会报错。
:::

## omit 字段剔除

```javascript
/**
 * 从对象中忽略指定的字段。
 * @param {Object} obj - 原始对象。
 * @param {Array} fields - 要忽略的键数组。
 * @returns {Object} - 返回一个新的对象，其中指定的键已被忽略。
 */
export function omit(obj, fields) {
	// 验证输入参数
	if (typeof obj !== 'object' || obj === null) {
		throw new TypeError('第一个参数必须是一个非空对象');
	}
	if (!Array.isArray(fields)) {
		throw new TypeError('第二个参数必须是一个数组');
	}

	// 将字段数组转换为 Set 集合以加快查找速度
	const fieldsToOmit = new Set(fields);
	const result = {};

	// 遍历对象的自有属性（包括符号）
	Reflect.ownKeys(obj).forEach((key) => {
		// 如果键不在要忽略的字段中，则将其添加到结果对象中
		if (!fieldsToOmit.has(key)) {
			result[key] = obj[key];
		}
	});

	return result;
}
```

```javascript
const obj = {
	id: 12,
	name: "张三",
	age: 12,
	tel: "13298989999",
	email: "a491@14t6f26.com"
}
omit(obj, ['id', "email"]) // {"name":"张三","age":12,"tel":"13298989999"}
```

<DemoBox title="omit(obj, ['id', 'email']) 实时计算结果">
  <div class="om-omit">
    <code>{{ omitResult }}</code>
  </div>
</DemoBox>

<style scoped>
.om-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
  display: table;
}

.om-table th,
.om-table td {
  text-align: left;
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
}

.om-table th {
  background: var(--vp-c-bg-soft);
}

.om-omit {
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 13px;
  color: var(--vp-c-brand-1);
  word-break: break-all;
}
</style>
