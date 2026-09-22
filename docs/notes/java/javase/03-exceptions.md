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
