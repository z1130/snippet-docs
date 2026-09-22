## 六、Map 与枚举
### 6.1 Map（键值对）
```java
Map<String, Integer> map = new HashMap<>();
map.put("a", 123);
map.get("a");              // 取值
map.remove("a");           // 删除
map.containsKey("a");      // 判断是否包含 key
map.keySet();              // 获取所有 key
map.values();              // 获取所有 value
map.entrySet();            // 获取键值对集合
```

**常用实现类：**

+ `HashMap`：无序，最常用
+ `LinkedHashMap`：按插入顺序
+ `TreeMap`：按 key 排序

### 6.2 枚举（enum）
```java
public enum OrderStatus {
    UNFINISH("未完成", "UNFINISH"),
    FINISH("完成", "FINISH"),
    FAIL("失败", "FAIL");

    public String name;
    public String code;

    OrderStatus(String name, String code) {
        this.name = name;
        this.code = code;
    }
}

// 使用
OrderStatus.FAIL.name;  // "失败"
```

---
