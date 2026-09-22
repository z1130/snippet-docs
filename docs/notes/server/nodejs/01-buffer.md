# Nodejs

### Buffer
####  创建
1. Buffer.alloc

```javascript
// 创建了一个长度为10字节的Buffer,相当于申请了10个字节的内存空间,每个字节的值为0
let buf = Buffer.alloc(10); // <Buffer 00 00 00 00 00 00 00 00 00 00>
```

2. Buffer.allocUnsafe

```javascript
// 创建了一个长度为10字节的Buffer,buffer中可能存在旧的数据,可能会影响执行结果,所以叫unsafe
let buf = Buffer.allocUnsafe(10); // <Buffer 00 00 00 00 00 00 00 00 00 00>
```

3. Buffer.from

```javascript
// 通过字符串创建Buffer
let buf_1 = Buffer.from('hello') // <Buffer 68 65 6c 6c 6f>
// 通过数组创建Buffer
let buf_2 = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117]) // <Buffer 69 6c 6f 76 65 79 6f 75>
```

#### **与字符串的转化**
我们可以借助`toString`方法将 Buffer 转为字符串

```javascript
let buf = Buffer.from([105, 108, 111, 118, 101, 121, 111, 117])
console.log(buf.toString()) // iloveyou
```

> toString 默认是按照`utf-8`编码方式进行转换的。
>

#### **读写**
Buffer 可以直接通过`[]`的方式对数据进行处理

```javascript
//读取
console.log(buf[1]); // 108
//修改
buf[1] = 97;
//查看字符串结果
console.log(buf.toString()); // iaoveyou
```

> 注意: 
>
> 1. 如果修改的数值超过`255`，则超过 8 位数据会被舍弃 
>
> 2. 一个 utf-8 的字符`一般`占 3 个字节 
>
