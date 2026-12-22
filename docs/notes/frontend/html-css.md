# HTML + CSS

### 选择器
#### 后代选择器
<img src="./assets/1689756853720-f05bc829-28c6-4045-8623-4868d2299988.webp" width="618">

#### 子代选择器
<img src="./assets/1689756868144-c14b711f-3fe8-48db-a314-c2f0c0c8ba0f.webp" width="613">

#### 兄弟选择器
<img src="./assets/1689756878325-524425ce-0db2-4c9f-b887-7a2f495e8978.webp" width="605">

#### 属性选择器
<img src="./assets/1689756888775-28032811-6e28-435c-9b9d-5ef33b2e025c.webp" width="601">

#### 伪类选择器
<img src="./assets/1689756989973-e0181420-6224-490d-ae46-de6a3fb2e418.webp" width="610">

<img src="./assets/1689756995587-001e807c-b757-457f-89b8-d325234b85ce.webp" width="572">

<img src="./assets/1689757001356-6e4f3db3-2514-4655-90c5-efde3a1a2ef8.webp" width="561">

#### 伪元素选择器
<img src="./assets/1689757013728-345338a1-10b4-403e-9a94-a917f580739b.webp" width="610">

### 选择器的优先级（权重）
<img src="./assets/1695345376367-d35aac50-b7b5-484a-9a78-9457edebafa8.webp" width="546">

<img src="./assets/1695345747522-2157e831-f634-4daf-a02e-c1c71852f144.webp" width="554">

### 元素之间的空白问题
**产生原因：**

行内元素、行内块元素，彼此之间的换行会被浏览器解析为一个空白字符

**解决方案：**

1. 去掉换行和空格（不推荐）
2. 给父元素设置`font-size: 0`，再给需要显示文字的元素，单独设置字体大小（推荐）

### 行内块的幽灵空白问题
**产生原因：**

行内块元素与文本的基线对齐，而文本的基线与文本最底端之间是有一定距离的。

**解决方案：**

1. 给行内块设置`vertical`，值不为`baseline`即可，设置为`middle`、`bottom`、`top`均可
2. 若父元素中只有一张图片，设置图片为`display: block`
3. 给父元素设置`font-size: 0`；如果该行内块内部还有文本，则需单独设置字体大小

### HTML5兼容性处理
+ 添加元信息，让浏览器处于最优渲染模式

```html
<!-- 设置IE总是使用最新的文档模式进行渲染 -->
<meta http-equiv="X-UA-Compatible" content="IE=edge">

<!-- 优先使用webkit（Chromium）内核进行渲染，针对360等壳浏览器 -->
<meta name="renderer" content="webkit">
```

+ 使用`html5shiv`让低版本浏览器认识H5的语义化标签

```html
<!--[if lt ie 9]>
	<script src="html5shiv.js"></script>
<![endif]-->
```

+ 拓展

> `lt`小于
>
> `lte`小于等于
>
> `gt`大于
>
> `gte`大于等于
>
> `!`逻辑非
>

+ 示例

```html
<!--[if ie 8]> 仅IE8可见 <![endif]-->
<!--[if gt ie 8]> 仅IE8以上可见 <![endif]-->
<!--[if lt ie 8]> 仅IE8以下可见 <![endif]-->
<!--[if gte ie 8]> IE8及以上可见 <![endif]-->
<!--[if lte ie 8]> IE8及以下可见 <![endif]-->
<!--[if !ie 8]> 非IE8的IE可见 <![endif]-->
```

### 多列布局
**作用：** 专门用于实现类似于报纸的布局

<img src="./assets/1696317385120-1075ba03-bf8d-4542-b951-73c136aa233a.webp" width="612">

**属性：**

> `column-count`指定列数，值是数字。
>
> `column-width`指定列宽，值是长度。
>
> `columns`同时指定列宽和列数，复合属性；值没有数量和顺序要求。
>
> `column-gap`设置列边距，值是长度。
>
> `column-rule-style`设置列与列之间边框的风格，值与`border-style`一致。
>
> `column-rule-width`设置列与列之间边框的宽度，值是长度。
>
> `column-rule-color`设置列与列之间边框的颜色。
>
> `column-rule`设置列边框，复合属性。
>
> `column-span`指定是否跨列；值：`none`、`all`。
>

### BFC
**什么是BFC：**

1. `BFC`是`Block Formatting Context`**（块级格式上下文）**，可以理解成元素的一个“**特异功能**”。
2. 该“**特异功能**”，在默认的情况下处于关闭状态；当元素满足了某些条件后，该“**特异功能**”被激活。
3. 所谓激活“**特异功能**”，专业点说就是：该元素创建了`BFC`（又称：开启了`BFC`）。

**开启了BFC能解决什么问题：**

1. 元素开启`BFC`后，其子元素不会再产生`margin`塌陷问题。
2. 元素开启`BFC`后，自己不会被其他浮动元素所覆盖。
3. 元素开启`BFC`后，就算其子元素浮动，元素自身高度也不会塌陷。

**如何开启BFC：**

+ 根元素
+ 浮动元素
+ 绝对定位、固定定位的元素
+ 行内块元素
+ 表格单元格：`table`、`thead`、`tbody`、`tfoot`、`th`、`td`、`tr`、`caption`
+ `overflow`的值不为`visible`的块元素
+ 伸缩项目
+ 多列容器
+ `column-span`为`all`的元素（即使该元素没有包裹在多列容器中）
+ `display`的值，设置为`flow-root`
