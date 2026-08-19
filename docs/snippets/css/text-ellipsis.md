# 文字溢出省略号

div 内文字溢出时用省略号 `...` 显示，分单行和多行两种写法。

## 单行省略

```css
.div {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
```

<DemoBox title="单行省略（容器 100% 宽）">
  <div class="te-single">
    这是一段很长很长的单行文字，超出容器宽度后会以省略号结尾，不会被换行显示。继续补充更多内容，确保在容器占满百分之百宽度时依然能够稳定触发溢出省略效果，再补一句兜底。
  </div>
</DemoBox>

## 多行省略

```css
.div {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-clamp: 3; /* 行数 */
  -webkit-line-clamp: 3;
}
```

<DemoBox title="多行省略（最多 3 行，容器 100% 宽）">
  <div class="te-multi-wrap">
    <div class="te-multi">
      这是一段很长很长的多行文字，用于演示多行溢出省略效果。当内容超过三行时，多余的部分会被隐藏并以省略号结尾。继续补充一些内容让它确实超过三行，这样才能看到省略号是否正常出现在第三行的末尾位置。再多加几句说明文字，确保容器占满百分之百宽度、每行能容纳更多字符时，总长度依然稳定超过三行，省略号始终出现在第三行末尾，而不会因为屏幕变宽、单行容量变大就失效。最后再补一句作为兜底，防止极端宽屏下不足三行。
    </div>
  </div>
</DemoBox>

::: warning 多行截断不要加垂直 padding
被 `-webkit-line-clamp` 截断的元素如果自身带垂直 `padding`，Chrome 会把溢出的内容排进 padding 区域，导致截断线下方多露出半行文字。需要留白时，把 padding 放到外层包裹元素上（如上方演示的 `.te-multi-wrap`）。
:::

<style scoped>
.te-single {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 10px 12px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.te-multi-wrap {
  padding: 10px 12px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
  font-size: 14px;
}

.te-multi {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-height: 1.5;
}
</style>
