---
outline: false
---

# flexible.js

移动端 rem 适配方案（手淘 lib-flexible 的精简版）：把视口宽度 10 等分作为 `1rem`，配合 [一行 CSS 适配 rem](/snippets/css/rem-adapt) 的思路一致，但额外处理了 DPR 字体和 0.5px 高清屏边框问题。

```javascript
(function flexible(window, document) {
  var docEl = document.documentElement; // 返回文档的root元素
  var dpr = window.devicePixelRatio || 1; // 获取设备的dpr，即当前设置下物理像素与虚拟像素的比值

  // adjust body font size 设置默认字体大小，默认的字体大小继承自body
  function setBodyFontSize() {
    if (document.body) {
      document.body.style.fontSize = 12 * dpr + "px";
    } else {
      document.addEventListener("DOMContentLoaded", setBodyFontSize);
    }
  }
  setBodyFontSize();

  // set 1rem = viewWidth / 10
  function setRemUnit() {
    // 这里默认是10等份，此时1rem=750/10px即基准值为75px。（设计稿是750px的）
    var rem = docEl.clientWidth / 10;
    docEl.style.fontSize = rem + "px";
  }

  setRemUnit();

  // reset rem unit on page resize
  window.addEventListener("resize", setRemUnit);
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      setRemUnit();
    }
  });

  // detect 0.5px supports 检测是否支持0.5像素，解决1px在高清屏多像素问题，需要css的配合。
  if (dpr >= 2) {
    var fakeBody = document.createElement("body");
    var testElement = document.createElement("div");
    testElement.style.border = ".5px solid transparent";
    fakeBody.appendChild(testElement);
    docEl.appendChild(fakeBody);
    if (testElement.offsetHeight === 1) {
      docEl.classList.add("hairlines");
    }
    docEl.removeChild(fakeBody);
  }
})(window, document);
```

## 使用方式

在 `<head>` 中内联引入（要早于其他样式和脚本），之后按 `设计稿 px / 75 = rem` 换算，或配合 `postcss-pxtorem` 自动转换。

::: tip
新项目更推荐纯 CSS 的 `font-size: calc(100vw / 750 * 100)` 方案（见[一行 CSS 适配 rem](/snippets/css/rem-adapt)），无需引入 JS；flexible.js 的价值主要在于兼容旧设备和 0.5px 边框检测。
:::
