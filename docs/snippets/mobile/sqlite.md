# SQLite 本地数据库封装

基于 HTML5+ `plus.sqlite` 的本地数据库封装：统一管理数据库打开状态，提供 `selectSql`（查询）与 `executeSql`（增删改）两个 Promise 化入口，业务层按表拆分 Service。

::: tip 运行环境
`plus.*` 是 DCloud 5+ Runtime 的原生 API，仅能在 **uni-app App 端** 或 **5+App（HBuilder 打包）** 中运行，浏览器与普通移动端 H5 不可用（H5 场景请用 localStorage / IndexedDB）。
:::

## dbService.js

```javascript
const dbName = "test_db"
const dbPath = "_doc/test_db.db"

export const dbService = {
  /**
   * 判断数据库是否打开
   * @returns isOpen boolean
   */
  isOpen() {
    const isOpen = plus.sqlite.isOpenDatabase({
      name: dbName,
      path: dbPath,
    })
    return isOpen
  },

  /**
   * 打开数据库
   */
  openDB() {
    if (this.isOpen()) return Promise.resolve()
    return new Promise((resolve, reject) => {
      plus.sqlite.openDatabase({
        name: dbName,
        path: dbPath,
        success: resolve,
        fail: reject,
      })
    })
  },

  /**
   * 执行查询的SQL语句
   * @param {string} sql
   * @returns
   */
  selectSql(sql) {
    console.log("🚀 ~ Select SQL", sql)
    return new Promise((resolve, reject) => {
      plus.sqlite.selectSql({
        name: dbName,
        sql,
        success: resolve,
        fail: reject,
      })
    })
  },

  /**
   * 执行增删改等操作的SQL语句
   * @param {string} sql
   * @returns
   */
  executeSql(sql) {
    console.log("🚀 ~ Execute SQL", sql)
    return new Promise((resolve, reject) => {
      plus.sqlite.executeSql({
        name: dbName,
        sql,
        success: resolve,
        fail: reject,
      })
    })
  },
}
```

## 使用案例

```javascript
/**
 * 装备表: equipment
 * id
 * equipment_name 装备名称
 * equipment_category 装备类型
 * x 整车重心（X）
 * y 整车重心（Y）
 * z 整车重心（Z）
 * length 外形尺寸（长度）
 * width 外形尺寸（宽度）
 * height 外形尺寸（高度）
 * vehicleMass 整车质量
 * imageUrl 背景图
 * address 模型地址
 * address_name 模型名字
 * create_time 创建时间
 */
import { dbService } from "../index"

export const EquipmentService = {
  dropTable() {
    return dbService.executeSql(`drop table if exists equipment`)
  },

  createTable() {
    return dbService.executeSql(`
        create table if not exists equipment (
            id integer not null primary key autoincrement,
            equipment_name varchar(256) null,
            equipment_category integer null,
            x double null,
            y double null,
            z double null,
            length double null,
            width double null,
            height double null,
            vehicleMass double null,
            imageUrl varchar(256) null,
            address varchar(256) null,
            address_name varchar(256) null,
            create_time timestamp null
        )
    `)
  },

  /**
   * @param {{create_time:string,equipment_name:string,equipment_category:number}} params
   * @returns {array<object>}
   */
  getList(params) {
    return dbService.selectSql(
      `
        select
            id,
            equipment_name,
            equipment_category,
            x,
            y,
            z,
            length,
            width,
            height,
            vehicleMass,
            imageUrl,
            address,
            address_name,
            create_time
        from equipment
        where
            (create_time LIKE COALESCE(NULLIF('${params.create_time}', ''), create_time) || '%')
            and (equipment_name LIKE COALESCE(NULLIF('${params.equipment_name}', ''), equipment_name) || '%')
            and (equipment_category = COALESCE(NULLIF(${params.equipment_category}, ''), equipment_category))
        ORDER BY create_time DESC;
      `
    )
  },

  getInfoById(id) {
    return dbService.selectSql(`select * from equipment where id=${id};`)
  },

  getLastId() {
    // select MAX(id) as insert_id from equipment;
    return dbService.selectSql(`select last_insert_rowid() as insert_id;`)
  },

  add(data) {
    return dbService.executeSql(
      `insert into equipment values (
                    null,
                    ${data.equipment_name ? `'${data.equipment_name}'` : null},
                    ${
                      data.equipment_category || data.equipment_category == 0
                        ? `${data.equipment_category}`
                        : null
                    },
                    ${data.x ? `'${data.x}'` : null},
                    ${data.y ? `'${data.y}'` : null},
                    ${data.z ? `'${data.z}'` : null},
                    ${data.length ? `'${data.length}'` : null},
                    ${data.width ? `'${data.width}'` : null},
                    ${data.height ? `'${data.height}'` : null},
                    ${data.vehicleMass ? `'${data.vehicleMass}'` : null},
                    ${data.imageUrl ? `'${data.imageUrl}'` : null},
                    ${data.address ? `'${data.address}'` : null},
                    ${data.address_name ? `'${data.address_name}'` : null},
                    datetime('now', 'localtime')
        )`
    )
  },

  update(data) {
    return dbService.executeSql(
      `update equipment set
                equipment_name=${
                  data.equipment_name ? `'${data.equipment_name}'` : null
                },
                equipment_category=${
                  data.equipment_category || data.equipment_category == 0 ? `${data.equipment_category}` : null
                },
                x=${data.x ? `'${data.x}'` : null},
                y=${data.y ? `'${data.y}'` : null},
                z=${data.z ? `'${data.z}'` : null},
                length=${data.length ? `'${data.length}'` : null},
                width=${data.width ? `'${data.width}'` : null},
                height=${data.height ? `'${data.height}'` : null},
                vehicleMass=${
                  data.vehicleMass ? `'${data.vehicleMass}'` : null
                },
                imageUrl=${data.imageUrl ? `'${data.imageUrl}'` : null},
                address=${data.address ? `'${data.address}'` : null},
                address_name=${
                  data.address_name ? `'${data.address_name}'` : null
                }
          where id=${data.id}`
    )
  },

  deleteByIds(ids) {
    return dbService.executeSql(`delete from equipment where id in (${ids})`)
  },
}
```

::: warning 注意
示例中的 SQL 采用字符串拼接，字段值若来自用户输入需自行转义单引号，防止 SQL 注入与语法错误。
:::
