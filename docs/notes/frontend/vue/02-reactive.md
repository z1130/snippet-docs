## reactive赋值
`reactive`重新分配一个新对象，会**失去**响应式（可以使用`Object.assign`去整体替换）

```javascript
let person = reactive({
  name: "张三",
  age: 18
})

Object.assign(person, { name: "李四", age: 80 })
```
