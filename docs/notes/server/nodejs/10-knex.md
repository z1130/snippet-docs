### knex
`pnpm install knex --save`

#### 定义表结构
```sql
db.schema.createTable('list', (table) => {
    table.increments('id') //id自增
    table.integer('age') //age 整数
    table.string('name') //name 字符串
    table.string('hobby') //hobby 字符串
    table.timestamps(true,true) //创建时间和更新时间
}).then(() => {
    console.log('创建成功')
})
// 必须使用.then
```

#### 实现增删改差
```javascript
import knex from "knex"
import jsyaml from "js-yaml"
import express from "express"
import fs from "fs"

const yaml = fs.readFileSync("./db.config.yaml")
const config = jsyaml.load(yaml)
const db = knex({
  client: "mysql2",
  connection: {
    ...config.db,
  },
})

db.schema
  .createTableIfNotExists("list", (table) => {
    table.increments("id") //id自增
    table.integer("age") //age 整数
    table.string("name") //name 字符串
    table.string("address") //address 字符串
    table.timestamps(true, true) //创建时间和更新时间
  })
  .then(() => {
    console.log("创建成功")
  })

const app = express()
app.use(express.json())

// 查询所有
app.get("/", async (req, res) => {
  const data = await db("list").select()
  const total = await db("list").count("* as total")
  // 写sql语句
  //   db.raw("select * from list").then((data) => {
  //     console.log(data)
  //   })
  res.send({
    code: 200,
    msg: "success",
    data,
    total: total[0].total,
    // sql: db("list").select().toSQL().sql, // 用于调试
  })
})

// 查询单个
app.get("/user/:id", async (req, res) => {
  const data = await db("list").select().where({ id: req.params.id })
  res.send({
    code: 200,
    msg: "success",
    data,
  })
})

// 添加
app.post("/user", async (req, res) => {
  const { name, age, address } = req.body
  await db("list").insert({ name, age, address })
  res.send({
    code: 200,
    msg: "success",
  })
})

// 修改
app.put("/user", async (req, res) => {
  const { id, name, age, address } = req.body
  await db("list").update({ name, age, address }).where({ id })
  res.send({
    code: 200,
    msg: "success",
  })
})

// 删除
app.delete("/user", async (req, res) => {
  const { id } = req.body
  await db("list").delete().where({ id })
  res.send({
    code: 200,
    msg: "success",
  })
})

app.listen(3000, () => {
  console.log("Server is running on port http://127.0.0.1:3000")
})
```

#### 事务
你可以使用事务来确保一组数据库操作的原子性，即要么全部成功提交，要么全部回滚。

例如A给B转钱，需要两条语句，如果A语句成功了，B语句因为一些场景失败了，那这钱就丢了，所以事务就是为了解决这个问题，要么都成功，要么都回滚，保证金钱不会丢失。

```javascript
//伪代码
db.transaction(async (trx) => {
  try {
    await trx("list").update({ money: -100 }).where({ id: 1 }) //A
    await trx("list").update({ money: +100 }).where({ id: 2 }) //B
    await trx.commit() //提交事务
  } catch (err) {
    await trx.rollback() //回滚事务
  }
})
```
