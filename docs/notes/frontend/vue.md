# Vue3

## setup配置
1. 方法一

```vue
<!-- 仅支持 Vue 3.3+ -->
<script setup>
  defineOptions({
    name: 'Test',
    // inheritAttrs: false,
  })
</script>
```

2. 方法二
    1. 安装

`npm i vite-plugin-vue-setup-extend -D`

    2. 配置`vite.config.ts`

```vue
import { defineConfig } from 'vite'
import VueSetupExtend from 'vite-plugin-vue-setup-extend'

export default defineConfig({
    plugins: [VueSetupExtend()]
})
```

```vue
<script setup name="App"></script>
```

## reactive赋值
`reactive`重新分配一个新对象，会**失去**响应式（可以使用`Object.assign`去整体替换）

```javascript
let person = reactive({
  name: "张三",
  age: 18
})

Object.assign(person, { name: "李四", age: 80 })
```

## 异步组件
```vue

```

## toRefs 与 toRef
+ 作用：将一个响应式对象中的每一个属性，转换为`ref`对象。
+ 备注：`toRefs`与`toRef`功能一致，但`toRefs`可以批量转换。

```vue
<script setup>
  import {ref,reactive,toRefs,toRef} from 'vue'
  let person = reactive({name:'张三', age:18, gender:'男'})
  // 通过toRefs将person对象中的n个属性批量取出，且依然保持响应式的能力
  let {name,gender} =  toRefs(person)
  // 通过toRef将person对象中的age属性取出，且依然保持响应式的能力
  let age = toRef(person,'age')
</script>
```

## computed
作用：根据已有数据计算出新数据（和`Vue2`中的`computed`作用一致）。

```vue
<template>
  <div class="person">
    姓：<input type="text" v-model="firstName"> <br>
    名：<input type="text" v-model="lastName"> <br>
    全名：<span>{{fullName}}</span> <br>
  </div>
</template>

<script setup lang="ts" name="App">
  import {ref,computed} from 'vue'

  let firstName = ref('zhang')
  let lastName = ref('san')

  // 计算属性——只读取，不修改
  /* let fullName = computed(()=>{
    return firstName.value + '-' + lastName.value
  }) */

  // 计算属性——既读取又修改
  let fullName = computed({
    // 读取
    get(){
      return firstName.value + '-' + lastName.value
    },
    // 修改
    set(val){
      console.log('有人修改了fullName',val)
      firstName.value = val.split('-')[0]
      lastName.value = val.split('-')[1]
    }
  })
</script>
```

## watch
+ 作用：监视数据的变化（和`Vue2`中的`watch`作用一致）
+ 特点：`Vue3`中的`watch`只能监视以下**四种数据**：

> 1. `ref`定义的数据。
> 2. `reactive`定义的数据。
> 3. 函数返回一个值（`getter`函数）。
> 4. 一个包含上述内容的数组。
>

我们在`Vue3`中使用`watch`的时候，通常会遇到以下几种情况：

### * 情况一
监视`ref`定义的【基本类型】数据：直接写数据名即可，监视的是其`value`值的改变。

```vue
<template>
  <div class="person">
    <h1>情况一：监视【ref】定义的【基本类型】数据</h1>
    <h2>当前求和为：{{sum}}</h2>
    <button @click="changeSum">点我sum+1</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {ref,watch} from 'vue'
  // 数据
  let sum = ref(0)
  // 方法
  function changeSum(){
    sum.value += 1
  }
  // 监视，情况一：监视【ref】定义的【基本类型】数据
  const stopWatch = watch(sum,(newValue,oldValue)=>{
    console.log('sum变化了',newValue,oldValue)
    if(newValue >= 10){
      stopWatch()
    }
  })
</script>
```

### * 情况二
监视`ref`定义的【对象类型】数据：直接写数据名，监视的是对象的【地址值】，若想监视对象内部的数据，要手动开启深度监视。

> 注意：
>
> +  若修改的是`ref`定义的对象中的属性，`newValue` 和 `oldValue` 都是新值，因为它们是同一个对象。 
> +  若修改整个`ref`定义的对象，`newValue` 是新值， `oldValue` 是旧值，因为不是同一个对象了。 
>

```vue
<template>
  <div class="person">
    <h1>情况二：监视【ref】定义的【对象类型】数据</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄：{{ person.age }}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changePerson">修改整个人</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {ref,watch} from 'vue'
  // 数据
  let person = ref({
    name:'张三',
    age:18
  })
  // 方法
  function changeName(){
    person.value.name += '~'
  }
  function changeAge(){
    person.value.age += 1
  }
  function changePerson(){
    person.value = {name:'李四',age:90}
  }
  /* 
    监视，情况一：监视【ref】定义的【对象类型】数据，监视的是对象的地址值，若想监视对象内部属性的变化，需要手动开启深度监视
    watch的第一个参数是：被监视的数据
    watch的第二个参数是：监视的回调
    watch的第三个参数是：配置对象（deep、immediate等等.....） 
  */
  watch(person,(newValue,oldValue)=>{
    console.log('person变化了',newValue,oldValue)
  },{deep:true})
  
</script>
```

### *  情况三
监视`reactive`定义的【对象类型】数据，且默认开启了深度监视。

```vue
<template>
  <div class="person">
    <h1>情况三：监视【reactive】定义的【对象类型】数据</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄：{{ person.age }}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changePerson">修改整个人</button>
    <hr>
    <h2>测试：{{obj.a.b.c}}</h2>
    <button @click="test">修改obj.a.b.c</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {reactive,watch} from 'vue'
  // 数据
  let person = reactive({
    name:'张三',
    age:18
  })
  let obj = reactive({
    a:{
      b:{
        c:666
      }
    }
  })
  // 方法
  function changeName(){
    person.name += '~'
  }
  function changeAge(){
    person.age += 1
  }
  function changePerson(){
    Object.assign(person,{name:'李四',age:80})
  }
  function test(){
    obj.a.b.c = 888
  }

  // 监视，情况三：监视【reactive】定义的【对象类型】数据，且默认是开启深度监视的
  watch(person,(newValue,oldValue)=>{
    console.log('person变化了',newValue,oldValue)
  })
  watch(obj,(newValue,oldValue)=>{
    console.log('Obj变化了',newValue,oldValue)
  })
</script>
```

### * 情况四
监视`ref`或`reactive`定义的【对象类型】数据中的**某个属性**，注意点如下：

1. 若该属性值**不是**【对象类型】，需要写成函数形式。
2. 若该属性值是**依然**是【对象类型】，可直接写，也可写成函数，建议写成函数。

结论：监视的要是对象里的属性，那么最好写函数式，注意点：若是对象监视的是地址值，需要关注对象内部，需要手动开启深度监视。

```vue
<template>
  <div class="person">
    <h1>情况四：监视【ref】或【reactive】定义的【对象类型】数据中的某个属性</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄：{{ person.age }}</h2>
    <h2>汽车：{{ person.car.c1 }}、{{ person.car.c2 }}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changeC1">修改第一台车</button>
    <button @click="changeC2">修改第二台车</button>
    <button @click="changeCar">修改整个车</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {reactive,watch} from 'vue'

  // 数据
  let person = reactive({
    name:'张三',
    age:18,
    car:{
      c1:'奔驰',
      c2:'宝马'
    }
  })
  // 方法
  function changeName(){
    person.name += '~'
  }
  function changeAge(){
    person.age += 1
  }
  function changeC1(){
    person.car.c1 = '奥迪'
  }
  function changeC2(){
    person.car.c2 = '大众'
  }
  function changeCar(){
    person.car = {c1:'雅迪',c2:'爱玛'}
  }

  // 监视，情况四：监视响应式对象中的某个属性，且该属性是基本类型的，要写成函数式
  /* watch(()=> person.name,(newValue,oldValue)=>{
    console.log('person.name变化了',newValue,oldValue)
  }) */

  // 监视，情况四：监视响应式对象中的某个属性，且该属性是对象类型的，可以直接写，也能写函数，更推荐写函数
  watch(()=>person.car,(newValue,oldValue)=>{
    console.log('person.car变化了',newValue,oldValue)
  },{deep:true})
</script>
```

### * 情况五
监视上述的多个数据

```vue
<template>
  <div class="person">
    <h1>情况五：监视上述的多个数据</h1>
    <h2>姓名：{{ person.name }}</h2>
    <h2>年龄：{{ person.age }}</h2>
    <h2>汽车：{{ person.car.c1 }}、{{ person.car.c2 }}</h2>
    <button @click="changeName">修改名字</button>
    <button @click="changeAge">修改年龄</button>
    <button @click="changeC1">修改第一台车</button>
    <button @click="changeC2">修改第二台车</button>
    <button @click="changeCar">修改整个车</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {reactive,watch} from 'vue'

  // 数据
  let person = reactive({
    name:'张三',
    age:18,
    car:{
      c1:'奔驰',
      c2:'宝马'
    }
  })
  // 方法
  function changeName(){
    person.name += '~'
  }
  function changeAge(){
    person.age += 1
  }
  function changeC1(){
    person.car.c1 = '奥迪'
  }
  function changeC2(){
    person.car.c2 = '大众'
  }
  function changeCar(){
    person.car = {c1:'雅迪',c2:'爱玛'}
  }

  // 监视，情况五：监视上述的多个数据
  watch([()=>person.name,person.car],(newValue,oldValue)=>{
    console.log('person.car变化了',newValue,oldValue)
  },{deep:true})

</script>
```

## watchEffect
+  官网：立即运行一个函数，同时响应式地追踪其依赖，并在依赖更改时重新执行该函数。 
+  `watch`对比`watchEffect` 

> 1.  都能监听响应式数据的变化，不同的是监听数据变化的方式不同 
> 2.  `watch`：要明确指出监视的数据 
> 3.  `watchEffect`：不用明确指出监视的数据（函数中用到哪些属性，那就监视哪些属性）。 
>

+  示例代码： 

```vue
<template>
  <div class="person">
    <h1>需求：水温达到50℃，或水位达到20cm，则联系服务器</h1>
    <h2 id="demo">水温：{{temp}}</h2>
    <h2>水位：{{height}}</h2>
    <button @click="changePrice">水温+1</button>
    <button @click="changeSum">水位+10</button>
  </div>
</template>

<script lang="ts" setup name="Person">
  import {ref,watch,watchEffect} from 'vue'
  // 数据
  let temp = ref(0)
  let height = ref(0)

  // 方法
  function changePrice(){
    temp.value += 10
  }
  function changeSum(){
    height.value += 1
  }

  // 用watch实现，需要明确的指出要监视：temp、height
  watch([temp,height],(value)=>{
    // 从value中获取最新的temp值、height值
    const [newTemp,newHeight] = value
    // 室温达到50℃，或水位达到20cm，立刻联系服务器
    if(newTemp >= 50 || newHeight >= 20){
      console.log('联系服务器')
    }
  })

  // 用watchEffect实现，不用
  const stopWtach = watchEffect(()=>{
    // 室温达到50℃，或水位达到20cm，立刻联系服务器
    if(temp.value >= 50 || height.value >= 20){
      console.log(document.getElementById('demo')?.innerText)
      console.log('联系服务器')
    }
    // 水温达到100，或水位达到50，取消监视
    if(temp.value === 100 || height.value === 50){
      console.log('清理了')
      stopWtach()
    }
  })
</script>
```

## props
```typescript
// 定义一个接口，限制每个Person对象的格式
export interface PersonInter {
  id: string
  name: string
  age: number
}

// 定义一个自定义类型Persons
export type Persons = Array<PersonInter>
```

```vue
<template>
  <Person :list="persons" />
</template>

<script lang="ts" setup name="App">
import Person from './components/Person.vue'
import { reactive } from 'vue'
import { type Persons } from './types'

let persons = reactive<Persons>([
  { id: 'e98219e12', name: '张三', age: 18 },
  { id: 'e98219e13', name: '李四', age: 19 },
  { id: 'e98219e14', name: '王五', age: 20 },
])
</script>
```

```vue
<template>
  <div class="person">
    <ul>
      <li v-for="item in list" :key="item.id">
        {{ item.name }}--{{ item.age }}
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup name="Child">
import { withDefaults } from 'vue'
import { type PersonInter } from '@/types'

// 第一种写法：仅接收
// const props = defineProps(['list'])

// 第二种写法：接收+限制类型
// defineProps<{list:Persons}>()

// 第三种写法：接收+限制类型+指定默认值+限制必要性
let props = withDefaults(defineProps<{ list?: Persons }>(), {
  list: () => [{ id: 'asdasg01', name: '小猪佩奇', age: 18 }],
})
console.log(props)
</script>
```

## 路由
### to的两种写法
```vue
<!-- 第一种：to的字符串写法 -->
<router-link active-class="active" to="/home">主页</router-link>

<!-- 第二种：to的对象写法 -->
<router-link active-class="active" :to="{path:'/home'}">Home</router-link>
```

### 命名路由
```vue
<!--简化前：嵌套路由需要写完整的路径（to的字符串写法） -->
<router-link to="/news/detail">跳转</router-link>

<!--简化后：直接通过名字跳转（to的对象写法配合name属性） -->
<router-link :to="{name:'guanyu'}">跳转</router-link>
```

### 路由传参
#### query参数
```vue
<!-- 跳转并携带query参数（to的字符串写法） -->
<router-link to="/news/detail?a=1&b=2&content=欢迎你">跳转</router-link>
<!-- 跳转并携带query参数（to的对象写法） -->
<router-link
  :to="{
    //name:'xiang', //用name也可以跳转
    path: '/news/detail',
    query: {
      id: news.id,
      title: news.title,
      content: news.content,
    },
  }"
>
  {{ news.title }}
</router-link>
```

```javascript
import {useRoute} from 'vue-router'
const route = useRoute()
// 打印query参数
console.log(route.query)
```

#### params参数
```vue
<!-- 跳转并携带params参数（to的字符串写法） -->
<router-link :to="`/news/detail/001/新闻001/内容001`">{{ news.title }}</router-link>
<!-- 跳转并携带params参数（to的对象写法） -->
<router-link
  :to="{
    name: 'xiang', //用name跳转
    params: {
      id: news.id,
      title: news.title,
      content: news.title,
    },
  }"
>
  {{ news.title }}
</router-link>
```

```javascript
import {useRoute} from 'vue-router'
const route = useRoute()
// 打印params参数
console.log(route.params)
```

> 备注1：传递`params`参数时，若使用`to`的对象写法，**必须使用**`name`配置项，不能用`path`。
>
> 备注2：传递`params`参数时，需要提前在规则中占位。
>

### 路由的props配置
作用：让路由组件更方便的收到参数（可以将路由参数作为`props`传给组件）

```javascript
{
	name:'xiang',
	path:'detail/:id/:title/:content',
	component:Detail,

  // props的对象写法，作用：把对象中的每一组key-value作为props传给Detail组件
  // props:{a:1,b:2,c:3}, 

  // props的布尔值写法，作用：把收到了每一组params参数，作为props传给Detail组件
  // props:true
  
  // props的函数写法，作用：把返回的对象中每一组key-value作为props传给Detail组件
  props(route){
    return route.query
  }
}
```

## 组件通信
### props
+ 若父传子：属性值是`非函数`
+ 若子传父：属性值是`函数`

```vue
<template>
  <div class="father">
    <h3>父组件，</h3>
		<h4>我的车：{{ car }}</h4>
		<h4>儿子给的玩具：{{ toy }}</h4>
		<Child :car="car" :getToy="getToy"/>
  </div>
</template>

<script setup lang="ts" name="Father">
	import Child from './Child.vue'
	import { ref } from "vue";
	// 数据
	const car = ref('奔驰')
	const toy = ref()
	// 方法
	function getToy(value:string){
		toy.value = value
	}
</script>
```

```vue
<template>
  <div class="child">
    <h3>子组件</h3>
		<h4>我的玩具：{{ toy }}</h4>
		<h4>父给我的车：{{ car }}</h4>
		<button @click="getToy(toy)">玩具给父亲</button>
  </div>
</template>

<script setup lang="ts" name="Child">
	import { ref } from "vue";
	const toy = ref('奥特曼')
	
	defineProps(['car','getToy'])
</script>
```

### 自定义事件
+ 原生事件
    - 事件名是特定的（`click`、`mosueenter`等等）
    - 事件对象`$event`: 是包含事件相关信息的对象（`pageX`、`pageY`、`target`、`keyCode`）
+ 自定义事件
    - 事件名是任意名称
    - 事件对象`$event`: 是调用`emit`时所提供的数据，可以是任意类型！！！

```vue
<template>
  <Child @send-toy="getToy" />
</template>

<script setup>
const getToy = val => {
  console.log(val);
};
</script>
```

```javascript
const emits = defineEmits(["send-toy"]);
const haha = () => {
  emits("send-toy", 具体数据);
};
```

### mitt
```javascript
// 安装npm i mitt
// 引入mitt
import mitt from "mitt";

// 创建emitter
const emitter = mitt()

/*
// 绑定事件
emitter.on('abc',(value)=>{
  console.log('abc事件被触发',value)
})

setInterval(() => {
  // 触发事件
  emitter.emit('abc',666)
}, 1000);

setTimeout(() => {
  // 清除所有事件
  emitter.all.clear()
}, 3000); 
*/

// 创建并暴露mitt
export default emitter
```

```vue
<script>
  import emitter from "@/utils/emitter";
  import { onUnmounted } from "vue";
  
  // 绑定事件
  emitter.on('send-toy',(value)=>{
    console.log('send-toy事件被触发',value)
  })
  
  onUnmounted(()=>{
    // 解绑事件
    emitter.off('send-toy')
  })
</script>
```

```vue
<script>
  import emitter from "@/utils/emitter";

  function sendToy(){
    // 触发事件
    emitter.emit('send-toy',toy.value)
  }
</script>
```

### v-model
```vue
<!-- 组件标签上使用v-model指令 -->
<Son v-model="userName"/>

<!-- 组件标签上v-model的本质 -->
<Son :modelValue="userName" @update:model-value="userName = $event"/>
```

```vue
<template>
  <div class="box">
    <!--将接收的value值赋给input元素的value属性，目的是：为了呈现数据 -->
		<!--给input元素绑定原生input事件，触发input事件时，进而触发update:model-value事件-->
    <input 
       type="text" 
       :value="modelValue" 
       @input="emit('update:model-value',$event.target.value)"
    >
  </div>
</template>

<script setup lang="ts" name="Son">
  // 接收props
  defineProps(['modelValue'])
  // 声明事件
  const emit = defineEmits(['update:model-value'])
</script>
```

```vue
<!-- 也可以更换value，例如改成abc-->
<Son v-model:abc="userName"/>

<!-- 上面代码的本质如下 -->
<Son :abc="userName" @update:abc="userName = $event"/>
```

```vue
<template>
  <div class="box">
    <input 
       type="text" 
       :value="abc" 
       @input="emit('update:abc',$event.target.value)"
    >
  </div>
</template>

<script setup lang="ts" name="Son">
  // 接收props
  defineProps(['abc'])
  // 声明事件
  const emit = defineEmits(['update:abc'])
</script>
```

```vue
<Son v-model:abc="userName" v-model:xyz="password"/>
```

> **3.4+版本中，使用defineModel()方案**
>

```vue
<template>
    <Child v-model="count" v-model:username="username" />
</template>

<script setup>
const count = ref(0);
const username = ref("张三");
</script>
```

```vue
<template>
  <button @click="changeCount">changeCount</button>
  <button @click="changeName">changeName</button>
</template>

<script setup>
  const count = defineModel();
  const username = defineModel("username");
  
  function changeCount() {
    count.value++;
  }
  function changeName() {
    username.value += "~";
  }
</script>
```

### $attrs
> `$attrs`是一个对象，包含所有父组件传入的标签属性。会自动排除`props`中声明的属性
>

```vue
<template>
  <div class="father">
    <h3>父组件</h3>
		<Child :a="a" :b="b" :c="c" :d="d" v-bind="{x:100,y:200}" :updateA="updateA"/>
  </div>
</template>

<script setup lang="ts" name="Father">
	import Child from './Child.vue'
	import { ref } from "vue";
	let a = ref(1)
	let b = ref(2)
	let c = ref(3)
	let d = ref(4)

	function updateA(value){
		a.value = value
	}
</script>
```

```vue
<template>
	<div class="child">
		<h3>子组件</h3>
		<GrandChild v-bind="$attrs"/>
	</div>
</template>

<script setup lang="ts" name="Child">
	import GrandChild from './GrandChild.vue'
</script>
```

```vue
<template>
	<div class="grand-child">
		<h3>孙组件</h3>
		<h4>a：{{ a }}</h4>
		<h4>b：{{ b }}</h4>
		<h4>c：{{ c }}</h4>
		<h4>d：{{ d }}</h4>
		<h4>x：{{ x }}</h4>
		<h4>y：{{ y }}</h4>
		<button @click="updateA(666)">点我更新A</button>
	</div>
</template>

<script setup lang="ts" name="GrandChild">
	defineProps(['a','b','c','d','x','y','updateA'])
</script>
```

### $refs、$parent
| 属性 | 用途 | 说明 |
| --- | --- | --- |
| $refs | 父 → 子 | 值为对象，包含所有被`ref`属性标识的DOM元素或组件实例。 |
| $parent | 子 → 父 | 值为对象，当前组件的父组件实例对象。 |


```vue
<template>
  <Child ref="c1" />
  <button @click="getChild($refs)">getChild</button>
</template>

<script setup>
const parentBook = ref(0);
const c1 = ref();

const getChild = $refs => {
  console.log($refs.c1.childBook); // 12
};
  
defineExpose({
  parentBook,
});
</script>
```

```vue
<template>
  <button @click="getParent($parent)">getParent</button>
</template>

<script setup>
const childBook = ref(12);

const getParent = $parent => {
  console.log($parent.parentBook); // 0
};

defineExpose({
  childBook,
});
</script>
```

### provide、inject
```vue
<template>
  <div class="father">
    <h3>父组件</h3>
    <h4>资产：{{ money }}</h4>
    <h4>汽车：{{ car }}</h4>
    <button @click="money += 1">资产+1</button>
    <button @click="car.price += 1">汽车价格+1</button>
    <Child />
  </div>
</template>

<script setup name="Father">
  import Child from "./testChild.vue";
  import { ref, reactive, provide } from "vue";
  // 数据
  let money = ref(100);
  let car = reactive({
    brand: "奔驰",
    price: 100,
  });
  // 用于更新money的方法
  function updateMoney(value) {
    money.value += value;
  }
  // 提供数据
  provide("moneyContext", { money, updateMoney });
  provide("car", car);
</script>
```

> 注意：子组件中不用编写任何东西，是不受到任何打扰的
>

```vue
<template>
  <div class="grand-child">
    <h3>我是孙组件</h3>
    <h4>资产：{{ money }}</h4>
    <h4>汽车：{{ car }}</h4>
    <button @click="updateMoney(6)">点我</button>
  </div>
</template>

<script setup name="GrandChild">
  import { inject } from "vue";
  // 注入数据
  let { money, updateMoney } = inject("moneyContext", { money: 0, updateMoney: x => {} });
  let car = inject("car");
</script>
```

### pinia
1. 搭建环境

```shell
npm install pinia
```

```javascript
import { createApp } from 'vue'
import App from './App.vue'

/* 引入createPinia，用于创建pinia */
import { createPinia } from 'pinia'

/* 创建pinia */
const pinia = createPinia()
const app = createApp(App)

/* 使用插件 */
app.use(pinia)
app.mount('#app')
```

2. 存储 + 读取数据

```javascript
// 引入defineStore用于创建store
import {defineStore} from 'pinia'

// 定义并暴露一个store
export const useSumStore = defineStore('count',{
  // 动作
  actions:{},
  // 状态
  state(){
    return {
      sum:6
    }
  },
  // 计算
  getters:{}
})
```

```vue
<template>
  <h2>当前求和为：{{ sumStore.sum }}</h2>
</template>

<script setup lang="ts" name="Count">
  // 引入对应的useXxxxxStore	
  import {useSumStore} from '@/store/sum'
  
  // 调用useXxxxxStore得到对应的store
  const sumStore = useSumStore()
</script>
```

3. 修改数据（三种方式）

```javascript
sumStore.sum = 666
```

```javascript
sumStore.$patch({
  sum:999,
  school:'atguigu'
})
```

```javascript
import { defineStore } from 'pinia'

export const useCountStore = defineStore('count', {
  actions: {
    //加
    increment(value:number) {
      if (this.sum < 10) {
        //操作countStore中的sum
        this.sum += value
      }
    },
    //减
    decrement(value:number){
      if(this.sum > 1){
        this.sum -= value
      }
    }
  },
})


// 组件中调用action即可
// 使用countStore
const countStore = useCountStore()
// 调用对应action
countStore.incrementOdd(n.value)
```

4. storeToRefs

```vue
<template>
	<div class="count">
		<h2>当前求和为：{{sum}}</h2>
	</div>
</template>

<script setup lang="ts" name="Count">
  import { useCountStore } from '@/store/count'
  /* 引入storeToRefs */
  import { storeToRefs } from 'pinia'

	/* 得到countStore */
  const countStore = useCountStore()
  /* 使用storeToRefs转换countStore，随后解构 */
  const {sum} = storeToRefs(countStore)
</script>
```

5. getters

```javascript
// 引入defineStore用于创建store
import {defineStore} from 'pinia'

// 定义并暴露一个store
export const useCountStore = defineStore('count',{
  // 动作
  actions:{
    /************/
  },
  // 状态
  state(){
    return {
      sum:1,
      school:'atguigu'
    }
  },
  // 计算
  getters:{
    bigSum:(state):number => state.sum *10,
    upperSchool():string{
      return this. school.toUpperCase()
    }
  }
})
```

```javascript
const countStore = useCountStore()
const {increment,decrement} = countStore
let {sum,school,bigSum,upperSchool} = storeToRefs(countStore)
```

6. $subscribe

```javascript
talkStore.$subscribe((mutate,state)=>{
  console.log('LoveTalk',mutate,state)
  localStorage.setItem('talk',JSON.stringify(state.talkList.value))
})
```

7. store的组合式写法

```javascript
import { defineStore } from 'pinia'
import axios from 'axios'
import { nanoid } from 'nanoid'
import { reactive } from 'vue'

export const useTalkStore = defineStore('talk', () => {
    // talkList就是state
    const talkList = reactive(
        JSON.parse(localStorage.getItem('talkList')) || []
    )

    // getATalk函数相当于action
    async function getATalk() {
        // 发请求，下面这行的写法是：连续解构赋值+重命名
        let { data: { content: title } } = await axios.get('https://api.uomg.com/api/rand.qinghua?format=json')
        // 把请求回来的字符串，包装成一个对象
        let obj = { id: nanoid(), title }
        // 放到数组中
        talkList.unshift(obj)
    }
    return { talkList, getATalk }
})
```

### slot
1. 默认插槽

```vue
<template>
  <Category title="今日热门游戏">
      <span>哈哈哈</span>
  </Category>
</template>
```

```vue
<template>
  <div class="item">
    <slot>默认内容</slot>
  </div>
</template>
```

2. 具名插槽

```vue
<template>
  <Category title="今日热门游戏">
      <template v-slot:s1>
          <ul>
          <li v-for="g in games" :key="g.id">{{ g.name }}</li>
          </ul>
      </template>
      <template #s2>
          <a href="">更多</a>
      </template>
  </Category>
</template>
```

```vue
<template>
  <div class="item">
    <h3>{{ title }}</h3>
    <slot name="s1"></slot>
    <slot name="s2"></slot>
  </div>
</template>
```

3. 作用域插槽

> 数据在组件的自身，但根据数据生成的结构需要组件的使用者来决定。
>

```vue
<template>
  <Game v-slot="params">
      <!-- <Game v-slot:default="params"> -->
      <!-- <Game #default="params"> -->
      <ul>
          <li v-for="g in params.games" :key="g.id">{{ g.name }}</li>
      </ul>
  </Game>
</template>
```

```vue
 <template>
  <div class="category">
    <h2>今日游戏榜单</h2>
    <slot :games="games" a="哈哈"></slot>
  </div>
</template>

<script setup lang="ts" name="Category">
  import {reactive} from 'vue'
  let games = reactive([
    {id:'asgdytsa01',name:'英雄联盟'},
    {id:'asgdytsa02',name:'王者荣耀'},
    {id:'asgdytsa03',name:'红色警戒'},
    {id:'asgdytsa04',name:'斗罗大陆'}
  ])
</script>
```

## 其它API
### shallowRef 与 shallowReactive
shallowRef：创建一个响应式数据，但只对顶层属性进行响应式处理。  
shallowReactive：创建一个浅层响应式对象，只会使对象的最顶层属性变成响应式的，对象内部的嵌套属性则不会变成响应式的。

### readonly 与 shallowReadonly
readonly：用于创建一个对象的深只读副本，对象的所有嵌套属性都将变为只读。

```javascript
const original = reactive({ ... });
const readOnlyCopy = readonly(original);
```

shallowReadonly：与`readonly`类似，但只作用于对象的顶层属性。

```javascript
const original = reactive({ ... });
const shallowReadOnlyCopy = shallowReadonly(original);
```

### toRaw 与 markRaw
toRaw：用于获取一个响应式对象的原始对象，`toRaw`返回的对象不再是响应式的，不会触发视图更新。

> 何时使用？ —— 在需要将响应式对象传递给非`Vue`的库或外部系统时，使用`toRaw`可以确保它们收到的是普通对象
>

markRaw：标记一个对象，使其**永远不会**变成响应式的。

### customRef
创建一个自定义的`ref`，并对其依赖项跟踪和更新触发进行逻辑控制。

```javascript
import {customRef } from "vue";

export default function(initValue,delay){
  let msg = customRef((track,trigger)=>{
    let timer
    return {
      get(){
        track() // 告诉Vue数据msg很重要，要对msg持续关注，一旦变化就更新
        return initValue
      },
      set(value){
        clearTimeout(timer)
        timer = setTimeout(() => {
          initValue = value
          trigger() //通知Vue数据msg变化了
        }, delay);
      }
    }
  }) 
  return {msg}
}
```

## Vue3新组件
### Teleport
Teleport 是一种能够将我们的组件html结构移动到指定位置的技术。

```html
<teleport to='body' >
    <div class="modal" v-show="isShow">
      <h2>我是一个弹窗</h2>
      <p>我是弹窗中的一些内容</p>
      <button @click="isShow = false">关闭弹窗</button>
    </div>
</teleport>
```

### Suspense 异步组件
等待异步组件时渲染一些额外内容，让应用有更好的用户体验。

```vue
<template>
  <Suspense>
    <!-- 也可写成 v-slot:default  -->
    <template #default>
      <AsyncComponent />
    </template>
    <!-- 也可写成 v-slot:fallback  -->
    <template #fallback>
      <div>Loading...</div>
    </template>
  </Suspense>
</template>

<script setup>
import { defineAsyncComponent } from "vue";
const AsyncComponent = defineAsyncComponent(() => {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      let subComponent = await import("./components/child.vue");
      resolve(subComponent);
    }, 3000);
  });
});
</script>
```
