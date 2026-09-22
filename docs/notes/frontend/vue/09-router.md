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
