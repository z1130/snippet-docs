## 五、字符串操作
### 5.1 字符串创建
```java
String str1 = "abc";
String str2 = new String("abc");
```

### 5.2 常用方法
| 方法 | 说明 |
| --- | --- |
| `equals()` | 内容比较（String 等类已重写；Object 默认仍比较地址） |
| `matches()` | 正则匹配 |
| `isEmpty()` | 是否为空 |
| `replace()` / `replaceAll()` | 替换 |
| `split()` | 分割为数组 |
| `indexOf()` | 查找位置 |
| `concat()` | 拼接 |
| `String.join()` | 多字符串拼接 |
| `String.format()` | 格式化（类似模板字符串） |


### 5.3 高效拼接
```java
StringBuilder sb = new StringBuilder();
sb.append("Hello");
sb.append(" World");
String result = sb.toString();
```

---
