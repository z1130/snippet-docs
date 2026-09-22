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
