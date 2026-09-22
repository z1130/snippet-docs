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
