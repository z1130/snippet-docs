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
