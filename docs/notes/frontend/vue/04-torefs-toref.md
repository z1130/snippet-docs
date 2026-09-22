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
