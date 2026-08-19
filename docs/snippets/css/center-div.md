# 居中一个元素

<script setup>
import { ref } from 'vue'

const methods = [
  { key: 'grid', label: 'Grid' },
  { key: 'flex', label: 'Flex' },
  { key: 'flexauto', label: 'flex + margin auto' },
  { key: 'table', label: 'table' },
  { key: 'abstransform', label: 'absolute + transform' },
  { key: 'absauto', label: 'absolute + margin auto' },
]
const active = ref('grid')
</script>

<DemoBox title="居中效果（点击切换实现方案）">
  <div class="cd-tabs">
    <button
      v-for="m in methods"
      :key="m.key"
      type="button"
      class="cd-tab"
      :class="{ 'is-active': active === m.key }"
      @click="active = m.key"
    >{{ m.label }}</button>
  </div>
  <div class="cd-outer" :class="`cd-m-${active}`">
    <div class="cd-stage">
      <div class="cd-box">水平 + 垂直居中</div>
    </div>
  </div>
</DemoBox>

## Grid 方案（推荐）

最推荐的现代写法：**Grid 两行搞定**。

```css
.container {
  display: grid;
  place-items: center;
}
```

若只需居中多个子项中的某一个，改为在子元素上写 `align-self: center; justify-self: center;`。

## Flexbox 方案

```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

## flex + margin auto 法

```css
.fa {
  display: flex;
  height: 100px;
}
.son {
  margin: auto;
}
```

## table 法

```css
.fa {
  display: table-cell;
  text-align: center;
  vertical-align: middle;
}
.son {
  display: inline-block;
}
```

## absolute + transform 法

```css
.fa {
  position: relative;
}
.son {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%); /* 50% 为自身尺寸的一半 */
}
```

## absolute + margin auto 法

```css
.fa {
  position: relative;
}
.son {
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  margin: auto;
}
```

<style scoped>
/* 切换按钮 */
.cd-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.cd-tab {
  padding: 4px 12px;
  font-size: 13px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: transparent;
  color: var(--vp-c-text-2);
  cursor: pointer;
}

.cd-tab.is-active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

/* 公共舞台与盒子 */
.cd-stage {
  height: 140px;
  background: var(--vp-c-bg-soft);
  border-radius: 6px;
}

.cd-box {
  padding: 10px 20px;
  background: var(--vp-c-brand-1);
  color: #fff;
  border-radius: 6px;
  font-size: 14px;
}

/* Grid */
.cd-m-grid .cd-stage {
  display: grid;
  place-items: center;
}

/* Flex */
.cd-m-flex .cd-stage {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* flex + margin auto */
.cd-m-flexauto .cd-stage {
  display: flex;
}
.cd-m-flexauto .cd-box {
  margin: auto;
}

/* table */
.cd-m-table.cd-outer {
  display: table;
  width: 100%;
}
.cd-m-table .cd-stage {
  display: table-cell;
  text-align: center;
  vertical-align: middle;
}
.cd-m-table .cd-box {
  display: inline-block;
}

/* absolute + transform */
.cd-m-abstransform .cd-stage {
  position: relative;
}
.cd-m-abstransform .cd-box {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}

/* absolute + margin auto */
.cd-m-absauto .cd-stage {
  position: relative;
}
.cd-m-absauto .cd-box {
  position: absolute;
  inset: 0;
  margin: auto;
  /* margin auto 法要求元素有确定尺寸 */
  width: fit-content;
  height: fit-content;
}
</style>
