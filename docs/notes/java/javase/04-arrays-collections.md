## 四、数组与集合
### 4.1 数组
```java
int[] arr1 = new int[4];           // 定义长度为 4 的数组
int[] arr2 = new int[]{1, 2, 3};   // 初始化赋值
int[] arr3 = {1, 2, 3};            // 简写
```

**特点：** 长度固定，同类型元素。

### 4.2 List（列表）
```java
List<String> list = new ArrayList<>();
list.add("a");
list.remove(0);
list.get(0);
```

**常用操作：**

+ 遍历：`for`、`for-each`、`forEach`（lambda）
+ 流式操作：`list.stream().filter(...).map(...).collect(Collectors.toList())`

**ArrayList vs LinkedList：**

+ `ArrayList`：数组实现，查询快，增删慢
+ `LinkedList`：链表实现，增删快

### 4.3 Set（集合）
+ 元素不重复
+ 常用：`HashSet`、`LinkedHashSet`、`TreeSet`

### 4.4 null 处理
```java
// Optional（Java 8+）
Optional<String> opt = Optional.ofNullable(str);
if (opt.isPresent()) {
    String value = opt.get();
}
String value = opt.orElse("default");  // 为空时返回默认值
```

---
