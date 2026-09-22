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
