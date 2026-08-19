# SASS

## 两种注释
+ 单行注释`//...`不会编译到.css文件
+ 多行注释`/*...*/`会编译到.css文件中

## CSS变量的定义与书写
### CSS定义变量的方法
```css
:root {
  --color: #f00;
}

div {
  color: var(--color);
}
```

### 使用`!global`标志定义全局变量
```scss
div {
  $height: 100px !global;
  height: $height;
}

/* 等同于 */
$height: 100px;
div {
    height: $height;
}
```

### 使用`!default`标志定义全局变量
```scss
$color: #333;
$color: #999 !default;
div {
  color: $color;
}
```

## 属性嵌套
```scss
div{
  /* 注意font：后面要加一个空格 */
  font: {
    family: '微软雅黑';
    size: 20px;
    weight: bold;
  }
}

/* 等同于 */
div{
  font-family: "微软雅黑";
  font-size: 20px;
  font-weight: bold;
}
```

```scss
div{
  border: 2px solid #bfa {
    top: 0;
    bottom: 0;
  }
}

/* 等同于 */
div{
  border: 2px solid #bfa;
  border-top: 0;
  border-bottom: 0;
}
```

## 导入`@import`
> 导入方式
>

```scss
/* css导入 */
@import url(public);

/* sass导入 */
@import "public";
```

> 如下几种方式，都将作为普通的 CSS 语句，不会导入任何 Sass 文件
>

```scss
/* 1. 文件拓展名是.css */
@import "public.css";

/* 2. 文件名是 url() */
@import url(public);

/* 3. 文件名以 http:// 开头 */
@import "http://xxx.com/xxx";

/* 4. @import包含media queries */
@import 'landscape' screen and (orientation:landscape);
```

## 混合`@mixin`
```scss
@mixin alert {
  color: #bfa;
  background-color: hotpink;
}
div{
  @include alert;
}

/* 等同于 */
div{
  color: #bfa;
  background-color: hotpink;
}
```

```scss
@mixin alert($text-color, $bac-color) {
  color: $text-color;
  background-color: $bac-color;
}
div{
  @include alert(#bfa,hotpink);
}

/* 等同于 */
div{
  color: #bfa;
  background-color: hotpink;
}
```

## 继承`@extend`
```scss
.bac {
  background-color: #bfa;
  font-weight: bold;
}
div{
  padding: 10px;
  @extend .bac;
}

/* 等同于 */
.bac, .div {
  background-color: #bfa;
  font-weight: bold;
}
div{
  padding: 10px;
}
```

## 占位符选择器 `%foo` 必须通过`@extend`
> 有时，需要定义一套样式并不是给某个元素用，而是只通过 `@extend` 指令使用，尤其是在制作 Sass 样式库的时候，希望 Sass 能够忽略用不到的样式。
>

```scss
%base {
    display: inline-block;
    margin-bottom: 0;
    font-weight: normal;
    text-align: center;
    white-space: nowrap;
    vertical-align: middle;
    -ms-touch-action: manipulation;
    touch-action: manipulation;
    cursor: pointer;
    background-image: none;
    border: 1px solid transparent;
    padding: 6px 12px;
    font-size: 14px;
    line-height: 1.42857143;
    border-radius: 4px;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
}

.btn-default {
    @extend %base;
    color: #333;
    background-color: #eee;
    border-color: #ccc;
}

.btn-success {
    @extend %base;
    color: #fff;
    background-color: #5cb85c;
    border-color: #4cae4c;
}

.btn-danger {
    @extend %base;
    color: #fff;
    background-color: #d9534f;
    border-color: #d43f3a;
}
```

## 运算符Operations
```scss
$theme: 1;
.container {
    @if $theme==1 {
        background-color: red;
    } @else {
        background-color: blue;
    }
}
```

### 等号操作符
| **符号** | **说明** |
| --- | --- |
| == | 等于 |
| != | 不等于 |


### 关系（比较）运行符
| **符号** | **说明** |
| --- | --- |
| < (lt) | 小于 |
| > (gt) | 大于 |
| <= (lte) | 小于等于 |
| >= (gte) | 大于等于 |


### 逻辑运行符
| **符号** | **说明** |
| --- | --- |
| and | 逻辑与 |
| or | 逻辑或 |
| not | 逻辑非 |


### 数字操作符
| **符号** | **说明** |
| --- | --- |
| + | 加 |
| - | 减 |
| * | 乘 |
| / | 除 |
| % | 取模 |


**以下三种情况 / 将被视为除法运算符号：**

+ 如果值或值的一部分，是变量或者函数的返回值
+ 如果值被圆括号包裹
+ 如果值是算数表达式的一部分

```scss
$width: 1000px;
div {
    font: 16px/30px Arial, Helvetica, sans-serif; /* 不运算 */
    width: ($width/2); /* 使用变量与括号 */
    z-index: round(10) / 2; /* 使用了函数 */
    height: (500px/2); /* 使用了括号 */
    margin-left: 5px + 8px/2px; /* 使用了+表达式 */
}
```

> 如果需要使用变量，同时又要确保`/`不做除法运算而是完整地编译到 CSS 文件中，只需要用`#{}`插值语句将变量包裹。
>

### 字符串运算
**注意：**

> 有引号字符串 + 无引号字符串，运算结果有引号；
>
> 无引号字符串 + 有引号字符串，运算结果没有引号。
>

```scss
div {
    content: 'Foo' + Bar; /* "FooBar" */
    content: Foo + 'Bar'; /* FooBar */
    content: Foo + Bar; /* FooBar */
    content: 'Foo' + 'Bar'; /* "FooBar" */
}
```

## 插值语句`#{}`
> 通过`#{}`插值语句可以在选择器、属性名、属性值、注释中使用变量：
>

```scss
$class-name: danger;
$attr: color;
$author: 'zhy';
/* 
  @author: #{$author}
*/
a.#{$class-name} {
    border-#{$attr}: #f00;
}
```

## 常见函数的基本使用
### 颜色函数
```scss
div {
    /* lighten：让颜色变亮 */
    background-color: lighten(#5c7a29, 30%);
  	/* darken：让颜色变暗，通常使用color.scale()代替该方案 */
    background-color: darken(#5c7a29, 15%);
  	/* opacify：降低颜色透明度，通常使用color.scale()代替该方案 */
    /* background-color: opacify(#5c7a29,0.5); */
    background-color: opacify(rgba(#5c7a29, 0.1), 0.5);
}
```

### 字符串函数
```scss
div {
    &:after {
      	/* quote：向字符串添加引号 */
        content: quote(这是里面的内容);
    }
  	/* unquote： 给字符串取消引号 */
    background-color: unquote($string: '#F00');
  	/* str-length：获取字符串长度*/
    z-index: str-length('sass学习');
}
```

### 数值函数
```scss
div {
    z-index: abs($number: -15);
    z-index: ceil(5.8);
    z-index: max(5, 1, 6, 8, 3);
    opacity: random();
}
```

### List函数
```scss
div {
  	/* length：返回列表长度 */
    z-index: length(12px);
    z-index: length(12px 5px 8px);
  	/* index：返回元素在列表中的位置 */
    z-index: index(a b c d, c);
  	/* append：在列表末尾添加一个值 */
    padding: append(10px 20px, 30px);
  	/* nth：返回列表中的特定项 */
    color: nth($list: red blue green, $n: 2);
}
```

### Map函数
```scss
$font-sizes: (
    'small': 12px,
    'normal': 18px,
    'large': 24px,
);
$padding: (
    top: 10px,
    right: 20px,
    bottom: 10px,
    left: 30px,
);
div {
  	/* 根据键值获取map中的对应值 */
    font-size: map-get($font-sizes, 'normal');
    @if map-has-key($padding, 'right') {
        padding-right: map-get($padding, 'right');
    }
    &:after {
        content: map-keys($font-sizes) + ' ' + map-values($padding) + '';
    }
}
```

### 选择器函数
```scss
div {
    background-color: #000;
  	/* 将一个选择符附加到另一个选择符 */
    content: selector-append('.a', '.b', '.c') + ''; /* ".a.b.c" */
  	/* 将两组选择器合成一个复合选择器 */
    content: selector-unify('a', '.disabled') + ''; /* "a.disabled" */
}
```

### 自检函数
> 自检函数通常用在代码的调试上
>

```scss
$color: #f00;
@mixin padding($left: 0, $top: 0, $right: 0, $bottom: 0) {
    padding: $top $right $bottom $left;
}

div {
    /* 检查当前作用域中是否存在某个变量 */
    @if variable-exists(color) {
        color: $color;
    } @else {
        content: '$color不存在';
    }
  	/* 检查某个mixin是否存在 */
    @if mixin-exists(padding) {
        @include padding($left: 10px, $right: 10px);
    }
}
```

## 流程控制指令
### `@if`
```scss
@if(/* 条件 */){
    /* ... */
}@else if(/* 条件 */){
    /* ... */
}@else{
    /* ... */
}
```

```scss
/* 定义一个css的三角形@mixin声明 */
@mixin triangle($direction: top, $size: 30px, $border-color: black) {
    width: 0px;
    height: 0px;
    display: inline-block;
    border-width: $size;
    border-#{$direction}-width: 0;
    @if ($direction==top) {
        border-color: transparent transparent $border-color transparent;
        border-style: dashed dashed solid dashed;
    } @else if($direction==right) {
        border-color: transparent transparent transparent $border-color;
        border-style: dashed dashed dashed solid;
    } @else if($direction==bottom) {
        border-color: $border-color transparent transparent transparent;
        border-style: solid dashed dashed dashed;
    } @else if($direction==left) {
        border-color: transparent $border-color transparent transparent;
        border-style: dashed solid dashed dashed;
    }
}
```

### `@for`
> @for $var from `<start>` through `<end>`
>
> @for $var from `<start>` to `<end>` 
>

**区别:**

+ 当使用through时，条件范围包含`<start>`与`<end>`的值。
+ 而使用to时条件范围只包含`<start>`的值不包含`<end>`的值。
+ 另外，$var可以是任何变量，比如 $i；`<start>`和`<end>`必须是整数值。

**例1：**

```scss
@for $i from 1 to 4 {
    .p#{$i} {
        width: 10px * $i;
        height: 30px;
        background-color: red;
    }
}

@for $i from 1 through 3 {
    .p#{$i} {
        width: 10px * $i;
        height: 30px;
        background-color: red;
    }
}
```

**例2：**

```scss
#loading span:nth-child(1) {
    left: 0;
    animation-delay: 0s;
}

#loading span:nth-child(2) {
    left: 20px;
    animation-delay: 0.2s;
}

#loading span:nth-child(3) {
    left: 40px;
    animation-delay: 0.4s;
}

#loading span:nth-child(4) {
    left: 60px;
    animation-delay: 0.6s;
}

#loading span:nth-child(5) {
    left: 80px;
    animation-delay: 0.8s;
}

/* 用@for改进 */
@for $i from 1 to 6 {
    #loading span:nth-child(#{$i}) {
        left: 20 * ($i - 1) + px;
        /* animation-delay: 20 * ($i - 1) / 100 + s; */
        animation-delay: unquote($string: '0.') + ($i - 1) * 2 + s;
    }
}
```

### `@each`
```scss
.p0 {
    background-color: red;
}
.p1 {
    background-color: green;
}
.p2 {
    background-color: blue;
}

.p3 {
    background-color: turquoise;
}

.p4 {
    background-color: darkmagenta;
}

/* 用@each改进 */
$color-list: red green blue turquoise darkmagenta;
@each $color in $color-list {
    $index: index($color-list, $color);
    .p#{$index - 1} {
        background-color: $color;
    }
}
```

### `@while`
```scss
.col-sm-12 {
    width: 100%;
}

.col-sm-11 {
    width: 91.66666667%;
}

.col-sm-10 {
    width: 83.33333333%;
}

.col-sm-9 {
    width: 75%;
}

.col-sm-8 {
    width: 66.66666667%;
}

.col-sm-7 {
    width: 58.33333333%;
}

.col-sm-6 {
    width: 50%;
}

.col-sm-5 {
    width: 41.66666667%;
}

.col-sm-4 {
    width: 33.33333333%;
}

.col-sm-3 {
    width: 25%;
}

.col-sm-2 {
    width: 16.66666667%;
}

.col-sm-1 {
    width: 8.33333333%;
}

/* 用@while改进 */
$column: 12;
@while $column>0 {
    .col-sm-#{$column} {
        width: percentage($number: $column / 12);
  			/* width: $column / 12 * 100%; */
        /* width: $column / 12 * 100 + %; 会标红 */
        /* width: $column / 12 * 100#{'%'}; */
        /* width: unquote($string: $column / 12 * 100 + '%'); */
    }
    $column: $column - 1;
}
```

## 函数`@function`
```scss
@function function-name([$param1,$param2,...]){
    ...
    @return $value;
}
```

## 三元条件函数`if`
```scss
/* 
	if($condition,$if-true,$if-false);
	判断$condition：
		 如果条件成立，则返回$if-true的结果；
     如果条件不成立，则返回$if-false的结果。 
*/

$theme: 'light';
div {
    color: if($theme == 'light', #000, #fff);
}
```

## `@use`
+ `@use`引入同一个文件多次，不会重复引入，而`@import`会重复引入
+ `@use`引入的文件都是一个模块，默认以文件名作为模块名，可通过`as`取别名
+ `@use`引入多个文件时，每个文件都是单独的模块，相同变量名不会覆盖，通过模块名访问；而`@import`变量会被覆盖
+ `@use`方式可通过 `@use 'xxx' as *`来取消命名空间，建议不要这么做
+ `@use`模块内可通过`$-` 或`$`来定义私有成员
+ `@use`模块内变量可通过`!default`定义默认值，引入时可通用`with（...）`的方式修改
+ 可定义`-index.scss`或`_index.scss`来合并多个scss文件，它是`@use`默认加载文件
