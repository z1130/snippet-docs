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

## 三、异常处理
### 3.1 异常类型
```plain
Throwable
├── Exception
│   ├── RuntimeException（运行时异常 / 非受检）
│   │   ├── NullPointerException
│   │   ├── ArrayIndexOutOfBoundsException
│   │   └── ArithmeticException
│   └── 其他 Exception（受检异常，如 IOException、SQLException）
└── Error（严重错误，如 OutOfMemoryError、StackOverflowError）
```

### 3.2 try-catch-finally
```java
try {
    // 可能出错的代码
} catch (NullPointerException e) {
    // 处理空指针异常
} catch (Exception e) {
    // 处理其他异常
} finally {
    // 无论是否异常都会执行
}
```

**原则：**

+ 受检异常必须处理（try-catch 或 throws）
+ 运行时异常可不处理
+ 实际开发中建议自定义业务异常

```java
public class BusinessException extends RuntimeException {
    public BusinessException(String msg) {
        super(msg);
    }
}
```

---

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

## 七、IO 流与文件读写
### 7.1 流的概念
+ **输入流（InputStream）**：从外部读取数据到 Java 程序
+ **输出流（OutputStream）**：从 Java 程序写出数据到外部

### 7.2 文件读写
```java
// NIO（Java 7+，推荐）
Path path = Paths.get("a.txt");
Files.exists(path);           // 判断文件是否存在
Files.readAllLines(path);     // 读取所有行
Files.write(path, "内容".getBytes());  // 写入
```

**常用类：**

+ `FileInputStream` / `FileOutputStream`：文件字节流
+ `BufferedInputStream` / `BufferedOutputStream`：带缓冲（默认 8KB）
+ `Files`（NIO）：现代文件操作方式

### 7.3 第三方工具
```xml
<dependency>
    <groupId>org.apache.commons</groupId>
    <artifactId>commons-io</artifactId>
</dependency>

```

---

## 八、HTTP 服务
### 8.1 原生 HttpServer
```java
HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
server.createContext("/api1", exchange -> {
    // 获取请求
    String method = exchange.getRequestMethod();
    
    // 设置响应头
    String response = "Hello";
    exchange.getResponseHeaders().set("Content-Type", "text/plain");
    exchange.sendResponseHeaders(200, response.getBytes().length);
    
    // 写入响应
    OutputStream os = exchange.getResponseBody();
    os.write("Hello".getBytes());
    os.close();
});
server.start();
```

---

## 九、Maven 构建工具
### 9.1 Maven 是什么
Maven = npm（依赖管理） + webpack（构建打包）

### 9.2 核心配置 pom.xml
```xml
<dependencies>
    <dependency>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-web</artifactId>
        <version>3.0.0</version>
    </dependency>
</dependencies>

```

### 9.3 常用命令
```bash
mvn compile    # 编译
mvn package    # 打包（jar/war）
mvn clean      # 清理
mvn install    # 安装到本地仓库
```

### 9.4 坐标体系
+ `groupId`：组织 ID（如 `com.study`）
+ `artifactId`：项目 ID
+ `version`：版本号

> 查找依赖：`https://central.sonatype.com/`
>

---

## 十、MySQL 数据库
### 10.1 基本概念
+ **数据库**：一个项目对应一个数据库
+ **表**：存储具体数据（如用户表、订单表）
+ **字段**：表的列（如 id、username、password）

### 10.2 数据库操作
```sql
CREATE DATABASE myoa;     -- 创建库
DROP DATABASE myoa;       -- 删除库
SHOW DATABASES;           -- 查看所有库
USE myoa;                 -- 切换库
SHOW TABLES;              -- 查看所有表
```

### 10.3 建表
```sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**常用字段类型：**

| 类型 | 说明 |
| --- | --- |
| `INT` / `BIGINT` | 整数 |
| `FLOAT` / `DOUBLE` | 浮点数 |
| `VARCHAR(n)` | 可变长度字符串 |
| `CHAR(n)` | 固定长度字符串 |
| `TEXT` | 长文本 |
| `DATETIME` | 日期时间 |
| `TIMESTAMP` | 时间戳（自动更新） |


**约束：**

+ `PRIMARY KEY`：主键
+ `UNIQUE`：唯一
+ `NOT NULL`：非空
+ `DEFAULT`：默认值
+ `AUTO_INCREMENT`：自增
+ `FOREIGN KEY`：外键

### 10.4 增删改查
```sql
-- 增
INSERT INTO users (username, password) VALUES ('admin', '123456');

-- 删
DELETE FROM users WHERE id = 1;

-- 改
UPDATE users SET password = '654321' WHERE id = 1;

-- 查
SELECT * FROM users;
SELECT username, password FROM users WHERE id = 1;
```

### 10.5 条件查询
```sql
-- 比较
SELECT * FROM users WHERE age > 18;

-- 模糊查询
SELECT * FROM users WHERE username LIKE '%张%';
SELECT * FROM users WHERE username LIKE '张%';   -- 以张开头的
SELECT * FROM users WHERE username LIKE '%张';   -- 以张结尾的

-- 范围
SELECT * FROM users WHERE age BETWEEN 18 AND 30;
SELECT * FROM users WHERE id IN (1, 2, 3);

-- 多条件
SELECT * FROM users WHERE age > 18 AND name LIKE '%张%';
SELECT * FROM users WHERE age > 18 OR name = 'admin';

-- NULL 判断
SELECT * FROM users WHERE age IS NULL;
```

### 10.6 连表查询
```sql
-- 内连接（只返回匹配的数据）
SELECT u.id, u.username, c.company_name
FROM users AS u
INNER JOIN companys AS c ON u.company_id = c.company_id;

-- 左连接（以左表为主）
SELECT * FROM users u
LEFT JOIN user_info ui ON u.id = ui.user_id;

-- 右连接（以右表为主）
SELECT * FROM users u
RIGHT JOIN companys c ON u.company_id = c.company_id;
```

### 10.7 分组、排序、分页
```sql
-- 分组 + 聚合
SELECT company_id, AVG(salary) AS avg_salary
FROM users
GROUP BY company_id
HAVING avg_salary > 400;  -- 分组后筛选

-- 排序
SELECT * FROM users ORDER BY salary DESC;  -- 降序
SELECT * FROM users ORDER BY username ASC;  -- 升序

-- 分页
SELECT * FROM users LIMIT 10 OFFSET 20;  -- 第3页，每页10条
-- MySQL 简写：LIMIT 20, 10
```

### 10.8 索引
```sql
-- 创建普通索引
CREATE INDEX idx_create_time ON users(create_time);

-- 创建唯一索引
CREATE UNIQUE INDEX idx_username ON users(username);
```

**索引原则：**

+ 索引加快查询，但增加存储和写入开销
+ 不是所有字段都适合建索引
+ 主键、唯一约束自动创建索引

### 10.9 常用函数
**聚合函数：**

+ `COUNT(*)`：计数
+ `SUM(字段)`：求和
+ `AVG(字段)`：平均值
+ `MAX(字段)`：最大值
+ `MIN(字段)`：最小值

**字符串函数：**

+ `CONCAT(s1, s2)`：拼接
+ `LENGTH(s)`：长度
+ `UPPER(s)` / `LOWER(s)`：大小写转换
+ `SUBSTRING(s, start, len)`：截取

**时间函数：**

+ `NOW()` / `CURRENT_TIMESTAMP`：当前时间
+ `CURDATE()` / `CURRENT_DATE`：当前日期
+ `CURTIME()` / `CURRENT_TIME`：当前时间

---

## 十一、Spring Boot
### 11.1 创建项目
使用 Spring Initializr（<https://start.spring.io/>）或 IDE 插件创建。

**项目结构：**

```plain
src
├── main
│   ├── java
│   │   └── com/study/demo/          # 代码目录（按 groupId）
│   │       └── DemoApplication.java  # 启动类
│   └── resources
│       ├── static/                   # 静态资源
│       ├── templates/                # HTML 模板
│       └── application.yml           # 配置文件
└── test/                             # 测试
pom.xml                               # Maven 配置
```

### 11.2 第一个接口
```java
@RestController  // = @Controller + @ResponseBody
public class HelloController {
    
    @GetMapping("/hello")
    public String hello() {
        return "Hello World";
    }
    
    @PostMapping("/user")
    public User addUser(@RequestBody User user) {
        return user;
    }
}
```

**常用注解：**

| 注解 | 说明 |
| --- | --- |
| `@RestController` | 定义 REST 接口类 |
| `@GetMapping` | GET 请求 |
| `@PostMapping` | POST 请求 |
| `@RequestMapping` | 通用请求（可定义前缀） |
| `@RequestParam` | 获取 URL 参数 |
| `@RequestBody` | 获取 POST 请求体（JSON） |
| `@PathVariable` | 获取路径参数 |
| `@RequestHeader` | 获取请求头 |


### 11.3 请求参数处理
```java
// 1. Query 参数（GET）
@GetMapping("/user")
public User getUser(@RequestParam(name = "id", defaultValue = "0") Long id) {
    return userService.findById(id);
}

// 2. Body 参数（POST）
@PostMapping("/user")
public User addUser(@RequestBody User user) {
    return userService.save(user);
}

// 3. 路径参数
@GetMapping("/user/{id}")
public User getById(@PathVariable Long id) {
    return userService.findById(id);
}

// 4. 请求头
@GetMapping("/token")
public String getToken(@RequestHeader("Authorization") String token) {
    return token;
}
```

### 11.4 项目层级规范
```plain
controller/     # 控制器层：接收请求、返回响应
service/        # 业务层：处理业务逻辑
repository/     # 数据层（DAO）：数据库操作
model/
    ├── entity/     # 实体类：对应数据库表
    ├── dto/        # DTO：前端传入的数据结构
    └── vo/         # VO：返回给前端的数据结构
```

**调用关系：** `Controller` → `Service` → `Repository`

### 11.5 依赖注入（IOC）
Spring 的核心思想：**控制反转（IOC）**，不需要自己 `new` 对象，由 Spring 容器管理。

```java
@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public User findById(Long id) {
        return userRepository.findById(id).orElse(null);
    }
}
```

**常用注解：**

| 注解 | 说明 |
| --- | --- |
| `@Controller` / `@RestController` | 控制器 |
| `@Service` | 业务层 |
| `@Repository` | 数据层 |
| `@Component` | 通用组件 |
| `@Configuration` | 配置类 |
| `@Autowired` | 自动注入依赖 |
| `@Value` | 读取配置文件值 |


### 11.6 操作数据库
#### 配置数据源
```yaml
# application.yml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/db_name?useSSL=false
    username: root
    password: 123456
    driver-class-name: com.mysql.cj.jdbc.Driver
server:
  port: 8080
```

#### JPA 方式
```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
}

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
}
```

#### MyBatis-Plus 方式（推荐）
```java
@TableName("users")
public class User {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String username;
}

@Mapper
public interface UserMapper extends BaseMapper<User> {
}

@Service
public class UserService {
    @Autowired
    private UserMapper userMapper;
    
    public User getById(Long id) {
        return userMapper.selectById(id);
    }
}
```

**MyBatis-Plus 常用方法：**

| 方法 | 说明 |
| --- | --- |
| `selectById(id)` | 根据 ID 查询 |
| `selectOne(wrapper)` | 查询一条 |
| `selectList(wrapper)` | 查询列表 |
| `insert(entity)` | 插入 |
| `updateById(entity)` | 根据 ID 更新 |
| `deleteById(id)` | 根据 ID 删除 |


**QueryWrapper 条件构造：**

```java
QueryWrapper<User> wrapper = new QueryWrapper<>();
wrapper.eq("username", "admin")       // 等于
       .like("username", "张")        // 模糊查询
       .gt("age", 18)                  // 大于
       .orderByDesc("create_time");    // 降序

User user = userMapper.selectOne(wrapper);
List<User> list = userMapper.selectList(wrapper);
```

### 11.7 Lombok 简化代码
```xml
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
</dependency>

```

```java
@Data               // 自动生成 getter/setter/toString/equals/hashCode
@AllArgsConstructor // 全参构造
@NoArgsConstructor  // 无参构造
public class User {
    private Long id;
    private String username;
}
```

### 11.8 过滤器、拦截器与全局配置
#### 过滤器（Filter）
```java
@Component
@WebFilter(urlPatterns = "/*", filterName = "myFilter")
public class MyFilter implements Filter {
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain) 
            throws IOException, ServletException {
        // 前置处理
        chain.doFilter(request, response);  // 放行
        // 后置处理
    }
}
```

#### 拦截器（Interceptor）
```java
public class MyInterceptor implements HandlerInterceptor {
    @Override
    public boolean preHandle(HttpServletRequest request, HttpServletResponse response, Object handler) {
        // 控制器执行前
        return true;  // true 放行，false 拦截
    }
}

// 注册拦截器
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addInterceptors(InterceptorRegistry registry) {
        registry.addInterceptor(new MyInterceptor())
                .addPathPatterns("/**")
                .excludePathPatterns("/login", "/register");
    }
}
```

| 特性 | 过滤器 | 拦截器 |
| --- | --- | --- |
| 归属 | Servlet | Spring |
| 获取 Spring 对象 | 否 | 是 |
| 执行时机 | 请求进入 Servlet 前 | Controller 前后 |


### 11.9 CORS 跨域设置
```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/**")
                .allowedOrigins("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE")
                .allowedHeaders("*");
    }
}
```

### 11.10 Token 体系（JWT）
```xml
<!-- pom.xml -->
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.11.5</version>
</dependency>

```

```java
import io.jsonwebtoken.security.Keys;

// 准备密钥（jjwt 0.11.x 要求传入 Key 对象）
private static final Key secretKey = Keys.hmacShaKeyFor(
    "your-256-bit-secret-your-256-bit-secret".getBytes(StandardCharsets.UTF_8)
);

// 生成 Token
public String generateToken(User user) {
    return Jwts.builder()
        .setSubject(user.getId().toString())
        .claim("username", user.getUsername())
        .setExpiration(new Date(System.currentTimeMillis() + 86400000))  // 1天有效期
        .signWith(secretKey, SignatureAlgorithm.HS256)
        .compact();
}

// 验证 Token
public Claims parseToken(String token) {
    return Jwts.parserBuilder()
        .setSigningKey(secretKey)
        .build()
        .parseClaimsJws(token)
        .getBody();
}
```

### 11.11 Session 与验证码
```java
// 存储验证码到 Session
@GetMapping("/captcha")
public String getCaptcha(HttpSession session) {
    String code = generateCode();
    session.setAttribute("captcha", code);
    return code;
}

// 登录时验证
@PostMapping("/login")
public Result login(String code, HttpSession session) {
    String captcha = (String) session.getAttribute("captcha");
    if (!captcha.equals(code)) {
        return Result.fail("验证码错误");
    }
    // ...
}
```

---

## 十二、实战接口开发
### 12.1 登录与注册
**数据库设计：**

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | VARCHAR | 主键，UUID 生成 |
| username | VARCHAR(50) | 唯一 |
| password | VARCHAR(255) | 加密存储 |
| create_time | TIMESTAMP | 创建时间（默认当前时间） |
| update_time | TIMESTAMP | 更新时间（自动更新） |


**注册流程：**

1. 接收 username、password
2. 查询用户名是否已存在
3. 密码加密（如 MD5）
4. 插入数据库
5. 返回成功/失败

**登录流程：**

1. 接收 username、password
2. 根据用户名查询用户
3. 校验密码
4. 生成 Token 返回

### 12.2 用户列表查询（分页）
**请求参数：**

```json
{
    "pageNum": 1,
    "pageSize": 10,
    "username": "张",
    "startTime": "2025-01-01 00:00:00",
    "endTime": "2025-01-31 23:59:59"
}
```

**返回结构：**

```json
{
    "success": true,
    "msg": "成功",
    "data": {
        "total": 100,
        "list": [],
        "pageNum": 1,
        "pageSize": 10,
        "hasMore": true
    }
}
```

### 12.3 修改密码与注销
**修改密码流程：**

1. 接收 id、oldPassword、newPassword
2. 根据 id 查询用户
3. 校验旧密码
4. 更新为新密码

**注销（删除用户）：**

1. 接收 id
2. 查询用户是否存在
3. 执行删除

### 12.4 页面模块与权限
**典型权限表设计：**

+ **角色表（`roles`）**：定义角色
+ **用户角色表（`user_role`）**：用户与角色的关联
+ **角色页面表（`role_page`）**：角色可访问的页面
+ **页面表（`pages`）**：页面信息
+ **模块表（`modules`）**：模块信息

**查询用户权限 SQL：**

```sql
SELECT u.id, u.username, r.role_name, rp.page_id
FROM user u
LEFT JOIN user_role ur ON u.id = ur.user_id
LEFT JOIN roles r ON ur.role_id = r.role_id
LEFT JOIN role_page rp ON rp.role_id = ur.role_id
WHERE u.id = #{id};
```

### 12.5 统一响应格式
```java
@Data
public class Result<T> {
    private boolean success;
    private String msg;
    private T data;
    
    public static <T> Result<T> ok(T data) {
        Result<T> r = new Result<>();
        r.setSuccess(true);
        r.setMsg("成功");
        r.setData(data);
        return r;
    }
    
    public static <T> Result<T> fail(String msg) {
        Result<T> r = new Result<>();
        r.setSuccess(false);
        r.setMsg(msg);
        return r;
    }
}
```

---

## 附录
### 常用快捷键
| 快捷键 | 功能 |
| --- | --- |
| `psvm` + Tab | 生成 main 方法 |
| `sout` + Tab | 生成 System.out.println |
| `fori` + Tab | 生成 for 循环 |
| `iter` + Tab | 生成增强 for 循环 |
| `Ctrl + Alt + L` | 代码格式化 |


### 学习路线
```plain
Java 基础语法 → 面向对象 → 集合框架 → IO流 → 网络编程
    ↓
Maven 构建工具 → MySQL 数据库
    ↓
Servlet + Tomcat → Spring Boot
    ↓
JPA / MyBatis → 接口开发实战
    ↓
Token 认证 → 权限管理 → 完整项目
```

---

> **提示：** 本文档为速成笔记，涵盖核心知识点。实际开发中请结合官方文档和项目实践深入学习。
>
