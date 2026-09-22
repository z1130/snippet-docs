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
