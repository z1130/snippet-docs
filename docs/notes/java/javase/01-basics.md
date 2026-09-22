# JavaSE

> 本笔记基于课程 PPT 整理，涵盖 Java 基础、面向对象、IO、网络、Maven、MySQL、Spring Boot 等内容。
>

---

## 一、Java 基础
### 1.1 安装与准备
+ 安装 JDK（推荐 Java 8），从 Oracle 官网下载 Windows 安装包
+ 配置环境变量：`JAVA_HOME` 和 `PATH`
+ 验证安装：`java -version`

### 1.2 Java 基本写法
```java
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

**核心结构：**

+ 一切代码写在类中
+ 入口方法：`public static void main(String[] args)`
+ 一个 `.java` 文件中只能有一个 `public` 类，且类名与文件名一致

### 1.3 运行 Java 程序
```bash
javac Hello.java      # 编译，生成 Hello.class
java Hello            # 运行（注意不加 .class 后缀）
```

> 注意：编译时需指定编码 `javac -encoding UTF-8 Hello.java`
>

### 1.4 包的概念
+ 包（package）相当于 JavaScript 的模块，用于组织代码
+ 同一包内的类可直接访问
+ 不同包需使用 `import` 导入

```java
package com.study.demo;
import java.util.List;
```

### 1.5 修饰符
| 访问修饰符 | 范围 |
| --- | --- |
| `public` | 任何地方 |
| `protected` | 同包 + 子类 |
| 默认（不写） | 同包 |
| `private` | 仅当前类 |


**非访问修饰符：**

+ `static`：静态属性，属于类而不是对象
+ `final`：不可修改（常量、不可重写、不可继承）
+ `abstract`：抽象

### 1.6 基本数据类型
| 类型 | 大小 | 范围 |
| --- | --- | --- |
| `byte` | 1 字节 | -128 ~ 127 |
| `short` | 2 字节 | -2<sup>15</sup>到2<sup>15</sup>-1 |
| `int` | 4 字节 | -2<sup>31</sup>到2<sup>31</sup>-1，默认整数类型 |
| `long` | 8 字节 | -2<sup>63</sup>到2<sup>63</sup>-1，极大整数，后缀加 `L` |
| `float` | 4 字节 | 单精度浮点，后缀加 `F`，最大精度6-7位（含整数部分） |
| `double` | 8 字节 | 默认浮点类型，最大精度15-16位（含整数部分） |
| `boolean` | 1 字节（JVM 中通常） | `true` / `false` |
| `char` | 2 字节 | 单个字符，0到65,535（Unicode） |


**类型转换：**

+ 自动转换：小 → 大（`byte` → `int` → `long`）
+ 强制转换：大 → 小，可能丢失数据 `int a = (int) 3.14;`

### 1.7 类和对象
```java
public class User {
    // 属性
    private String name;
    
    // 构造方法
    public User(String name) {
        this.name = name;
    }
    
    // 方法
    public void sayHello() {
        System.out.println("Hello, " + name);
    }
}
```

**重要概念：**

+ 所有类都继承自 `Object`
+ `==` 比较内存地址，`equals()` 比较内容
+ 对象赋值是引用传递

---
