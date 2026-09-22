## 二、面向对象
### 2.1 构造函数
+ 方法名与类名相同，无返回值
+ 可重载（多个不同参数的构造方法）
+ 不写任何构造方法时，Java 提供默认无参构造；一旦写了有参构造，默认无参构造就不再自动提供，需要手动补充

```java
public User() {}                    // 无参构造
public User(String name) {          // 有参构造
    this.name = name;
}
```

### 2.2 继承（extends）
```java
public class Admin extends User {
    public Admin(String name) {
        super(name);  // 调用父类构造
    }
}
```

**注意：**

+ Java 只支持单继承
+ 子类可访问父类 `public` 和 `protected` 成员
+ `private` 成员不可继承

### 2.3 重载与重写
|     | 重载（Overload） | 重写（Override） |
| --- | --- | --- |
| 位置 | 同一类中 | 子类对父类 |
| 方法名 | 相同 | 相同 |
| 参数 | 不同 | 相同 |
| 返回值 | 可不同 | 相同或子类型 |
| 修饰符 | 可不同 | 不能更严格 |


```java
// 重写标注
@Override
protected int doCalc(int a, int b) {
    return a - b;
}
```

### 2.4 抽象类与接口
**抽象类（abstract class）：**

+ 不能被实例化
+ 可以有抽象方法和普通方法
+ 子类必须实现抽象方法

```java
public abstract class Animal {
    public abstract void speak();  // 抽象方法
    public void run() {}           // 普通方法
}
```

**接口（interface）：**

+ Java 8 之前只能有抽象方法；Java 8+ 可有默认方法（default）和静态方法
+ 一个类可实现多个接口
+ 接口中的方法默认 `public`

```java
public interface Flyable {
    void fly();
}
```

| 特性 | 抽象类 | 接口 |
| --- | --- | --- |
| 多继承 | 不支持 | 支持 |
| 构造方法 | 有 | 无 |
| 方法实现 | 可以有 | Java 8 前不可以 |


---
