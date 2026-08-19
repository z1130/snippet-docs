# uni-app 吸顶 tabs（滑动、自动居中）


## 组件使用

```vue
<tabs :title="title" :listActive="titleIndex" @titleClick="titleClick"></tabs>
```

## 组件封装

```vue
<template>
  <!-- 吸顶 -->
  <view class="sticky-box">
    <!-- 滑动区域 -->
    <scroll-view
      class="scroll-view_H"
      style="width: 100%"
      show-scrollbar="false"
      scroll-x="true"
      scroll-with-animation
      :scroll-left="tabsScrollLeft"
      @scroll="scroll"
    >
      <view class="tab" id="tab_list">
        <view
          id="tab_item"
          :class="{ active: listActive == index, tab__item: true }"
          v-for="(item, index) in title"
          :key="index"
          @click="clickSort(item, index)"
        >
          {{ item.name }}
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script>
export default {
  props: ['title', 'listActive'],
  data() {
    return {
      // listActive: 1, // 当前选中项
      tabsScrollLeft: 0, // tabs当前偏移量
      scrollLeft: 0,
      lineStyle: {}, // 下划线位置--动态甲酸
      duration: 0.2, // 下划线动画时长
    }
  },
  watch: {
    listActive(newVal) {
      // 监听当前选中项
      this.setTabList()
    },
  },
  onShow() {
    console.log(this.listActive)

    this.setTabList()
  },
  methods: {
    clickSort(item, index) {
      // this.listActive = index
      this.$emit('titleClick', item)
    },
    // scroll-view滑动事件
    scroll(e) {
      this.scrollLeft = e.detail.scrollLeft
    },
    setTabList() {
      this.$nextTick(() => {
        this.scrollIntoView()
      })
    },
    // 计算tabs位置
    scrollIntoView() {
      // item滚动
      setTimeout(() => {
        let lineLeft = 0
        this.getElementData('#tab_list', (data) => {
          let list = data[0]

          this.getElementData(`#tab_item`, (data) => {
            let el = data[this.listActive]
            lineLeft =
              el.width / 2 +
              -list.left +
              el.left -
              list.width / 2 -
              this.scrollLeft
            this.tabsScrollLeft = this.scrollLeft + lineLeft
          })
        })
      }, 300)
    },
    getElementData(el, callback) {
      uni
        .createSelectorQuery()
        .in(this)
        .selectAll(el)
        .boundingClientRect()
        .exec((data) => {
          callback(data[0])
        })
    },
  },
}
</script>

<style lang="scss">
.sticky-box {
  display: flex;
  position: -webkit-sticky;
  position: sticky;
  top: var(--window-top);
  z-index: 99;
  flex-direction: row;
  margin: 0px;
  background-color: rgba(89, 167, 255, 1);
  padding: 5px 10px 0 10px;
}

.tab {
  position: relative;
  display: flex;
  font-size: 28rpx;
  // padding-bottom: 10rpx;
  white-space: nowrap;

  &__item {
    flex: 1;
    padding: 0 20rpx;
    text-align: center;
    height: 60rpx;
    line-height: 60rpx;
    color: #fff;

    &.active {
      color: #000;
      background-color: #fff;
      border-radius: 4px 4px 0 0;
    }
  }
}

.scroll-view_H {
  /* 文本不会换行，文本会在在同一行上继续，直到遇到 <br> 标签为止。 */
  white-space: nowrap;
  width: 100%;
}
</style>
<style>
/deep/.uni-scroll-view ::-webkit-scrollbar {
  display: none;
  width: 0;
  height: 0;
  color: transparent;
  background: transparent;
}
</style>
```
