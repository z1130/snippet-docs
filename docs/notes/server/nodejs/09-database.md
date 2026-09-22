### 数据库
#### 数据库
```sql
// 创建数据库
create database <库>;

// 避免重复创建报错的问题
create database if not exists <库>;

// 添加字符集 utf-8
create database <库> default character set = 'utf8mb4';

// 删除库
drop database <库>;
```

#### 数据表
:::info
`NOT NULL`：不能为空

`AUTO_INCREMENT`：自增

`PRIMARY KEY`：设为主键

`COMMENT`：注释

`DEFAULT CURRENT_TIMESTAMP`：自动填充创建时间

:::

```sql
// 创建表
CREATE TABLE `user`(
	id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
	name VARCHAR(100) COMMENT "姓名",
	age INT COMMENT "年龄",
	address VARCHAR(255) COMMENT "姓名",
	create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT "创建时间"
) COMMENT "用户表";

// 修改表名
ALTER TABLE <表> RENAME <新表>;

// 增加列
ALTER TABLE <表> Add COLUMN <列> VARCHAR(200) ;

// 删除列
ALTER TABLE <表> DROP COLUMN <列>;

// 编辑列
ALTER TABLE <表> MODIFY COLUMN <列> VARCHAR(255) NULL COMMENT <注释>;
```

#### 查询
```sql
// 查询单个列
SELECT <字段> FROM <表>;
// 查询多个列，逗号隔开即可
SELECT <字段1>,<字段2>,<字段3> FROM <表>;

// 列的别名 as
SELECT <字段1> as <字段1别名>,<字段2> as <字段2别名> FROM <表>;

// 排序 desc:降序(从大到小)  asc:升序(从小到大)
SELECT * FROM <表> ORDER BY <字段> DESC;

// 限制查询结果 
// limit [开始行] [限制条数]
// 使用limit的时候是从0开始的跟数组一样
SELECT * FROM <表> LIMIT 1,3

// 条件查询
SELECT * FROM <表> WHERE name = "XXX";

// 多个条件联合查询
SELECT * FROM <表> WHERE name = 'XXX' AND age <= 20;
SELECT * FROM <表> WHERE name = 'XXX' OR age <= 22;

// 模糊查询
SELECT * FROM <表> WHERE name LIKE '%哈%';
```

:::info
在MySQL中，`LIKE`操作符用于模糊匹配字符串。而百分号`%`是用作通配符，表示任意字符（包括零个字符或多个字符）的占位符。

:::

+ "哈%"：匹配以"哈"开头的字符串，后面可以是任意字符。
+ "%哈"：匹配以"哈"结尾的字符串，前面可以是任意字符。
+ "%哈%"：匹配包含"哈"的任意位置的字符串，前后可以是任意字符。

#### 增删改
```sql
// 新增单条数据，字段和值需要对应
INSERT INTO user(<字段1>,<字段2>,<字段3>) VALUES(<值1>,<值2>,<值3>)
// 新增多条数据,逗号隔开即可
INSERT INTO user(<字段1>,<字段2>,<字段3>) VALUES(<值1>,<值2>,<值3>),(<值1>,<值2>,<值3>)

// 删除
DELETE FROM <字段> WHERE id=11; 
// 批量删除
DELETE FROM <字段> WHERE id IN (8,9,10);

// 更新
UPDATE <字段> SET name='XXX',age=30,hobby='XX' WHERE id=12;
```

#### 表达式
1. 算术表达式：可以执行基本的数学运算，例如加法、减法、乘法和除法。例如：`SELECT col1 + col2 AS sum FROM table_name;`
2. 字符串表达式：可以对字符串进行操作，例如连接、截取和替换。例如：`SELECT CONCAT(first_name, ' ', last_name) AS full_name FROM table_name;`
3. 逻辑表达式：用于执行条件判断，返回布尔值（TRUE或FALSE）。例如：`SELECT * FROM table_name WHERE age > 18 AND gender = 'Male';`
4. 条件表达式：用于根据条件返回不同的结果。例如：`SELECT CASE WHEN age < 18 THEN 'Minor' ELSE 'Adult' END AS age_group FROM table_name;`
5. 聚合函数表达式：用于计算数据集的聚合值，例如求和、平均值、最大值和最小值。例如：`SELECT AVG(salary) AS average_salary FROM table_name;`
6. 时间和日期表达式：用于处理时间和日期数据，例如提取年份、月份或计算日期差值。例如：`SELECT YEAR(date_column) AS year FROM table_name;`

#### 函数
1. 字符串函数
+ `CONCAT(str1, str2, ...)`：将多个字符串连接起来。
+ `SUBSTRING(str, start, length)`：从字符串中提取子字符串。
+ `UPPER(str)`：将字符串转换为大写。
+ `LOWER(str)`：将字符串转换为小写。
+ `LENGTH(str)`：返回字符串的长度。
2. 数值函数
+ `ABS(x)`：返回x的绝对值。
+ `ROUND(x,d)`：将x四舍五入为d位小数。
+ `CEILING(x)`：返回不小于x的最小整数。
+ `FLOOR(x)`：返回不大于x的最大整数。
+ `RAND()`：返回一个随机数。
3. 日期和时间函数
+ `NOW()`：返回当前日期和时间。
+ `CURDATE()`：返回当前日期。
+ `CURTIME()`：返回当前时间。
+ `DATE_FORMAT(date, format)`：将日期格式化为指定的格式。
+ `DATEDIFF(date1, date2)`：计算两个日期之间的天数差。
4. 条件函数
+ `IF(condition, value_if_true, value_if_false)`：根据条件返回不同的值。
+ `CASE WHEN condition1 THEN result1 WHEN condition2 THEN result2 ELSE result END`：根据条件返回不同的结果。
5. 聚合函数
+ `COUNT(expr)`：计算满足条件的行数。
+ `SUM(expr)`：计算表达式的总和。
+ `AVG(expr)`：计算表达式的平均值。
+ `MAX(expr)`：返回表达式的最大值。
+ `MIN(expr)`：返回表达式的最小值。

#### 子查询和连表
##### 子查询
```sql
SELECT * FROM `photo` WHERE `user_id` = (SELECT id FROM `user` WHERE name = '小满')
```

##### 连表
Mysql的连表分为`内连接`，`外连接`，`交叉连接`

1. 对于`内连接`的两个表，驱动表中的记录在被驱动表中找不到匹配的记录，该记录不会加入到最后的结果集。
2. 对于`外连接`的两个表，驱动表中的记录即使在被驱动表中没有匹配的记录，也仍然需要加入到结果集。
3. `交叉连接`是指在两张或多张表之间没有任何连接条件的连接。简单来说，交叉连接可以让你查询所有可能的组合。

```sql
SELECT * FROM `user`, `photo` WHERE `user`.`id` = `photo`.`user_id`
```

```sql
// 以第一个表作为驱动表 被驱动表如果没有值则补充null
SELECT * FROM `user` LEFT JOIN `table` ON `user`.`id` = `table`.`user_id`
```

```sql
// 以第二个表作为驱动表 被驱动表如果没有值则忽略
SELECT * FROM `user` RIGHT JOIN `table` ON `user`.`id` = `table`.`user_id`
```

#### mysql2
`pnpm install mysql2 express js-yaml`

```yaml
db:
  host: localhost #主机
  port: 3306 #端口
  user: root #账号
  password: "root" #密码 一定要字符串
  database: zhy # 库
```

```javascript
import mysql2 from "mysql2/promise"
import jsyaml from "js-yaml"
import express from "express"
import fs from "fs"

const yaml = fs.readFileSync("./db.config.yaml")
const config = jsyaml.load(yaml)
const sql = await mysql2.createConnection({
  ...config.db,
})
const app = express()
app.use(express.json())

// 查询所有
app.get("/", async (req, res) => {
  const [data] = await sql.query("select * from user")
  const [total] = await sql.query("select COUNT(*) as total from user")
  res.send({
    code: 200,
    msg: "success",
    data,
    total: total[0].total,
  })
})

// 查询单个
app.get("/user/:id", async (req, res) => {
  const [data] = await sql.query("select * from user where id = ?", [
    req.params.id,
  ])
  res.send({
    code: 200,
    msg: "success",
    data,
  })
})

// 添加
app.post("/user", async (req, res) => {
  const { name, age, address } = req.body
  await sql.query("insert into user (name, age, address) values (?, ?, ?)", [
    name,
    age,
    address,
  ])
  res.send({
    code: 200,
    msg: "success",
  })
})

// 修改
app.put("/user", async (req, res) => {
  const { id, name, age, address } = req.body
  await sql.query(
    "update user set name = ?, age = ?, address = ? where id = ?",
    [name, age, address, id]
  )
  res.send({
    code: 200,
    msg: "success",
  })
})

// 删除
app.delete("/user", async (req, res) => {
  const { id } = req.body
  await sql.query("delete from user where id = ?", [id])
  res.send({
    code: 200,
    msg: "success",
  })
})

app.listen(3000, () => {
  console.log("Server is running on port http://127.0.0.1:3000")
})
```
