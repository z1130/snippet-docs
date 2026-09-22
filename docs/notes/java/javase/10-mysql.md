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
