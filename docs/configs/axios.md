# Axios

## 携带 cookie

```javascript
axios.defaults.withCredentials = true;
```

## GET 请求传递数组 `paramsSerializer` 序列化参数

```javascript
import axios from "axios";
import qs from "qs";

const params = {
  ids: [1, 2, 3],
};
axios.create({
  baseURL: "",
  url: "www.baidu.com",
  method: "get",
  params,
  // paramsSerializer: (params) => qs.stringify(params, {arrayFormat: 'repeat'}),
});
```

```javascript
// ?ids=1&ids=2&ids=3
qs.stringify({ ids: [1, 2, 3] }, { indices: false });
qs.stringify({ ids: [1, 2, 3] }, { arrayFormat: "repeat" });

// ?ids[]=1&ids[]=2&ids[]=3
qs.stringify({ ids: [1, 2, 3] }, { arrayFormat: "brackets" });
// 不处理的情况下是这种情况

// ?ids[0]=1&ids[1]=2&ids[2]=3
qs.stringify({ ids: [1, 2, 3] }, { arrayFormat: "indices" });
```
