# 大屏自适应缩放框架

```vue
<template>
    <div class="container">
        <div class="screen" ref="screenRef">
            <div class="top"></div>
            <div class="bottom">
                <div class="left"></div>
                <div class="center"></div>
                <div class="right"></div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Index',
    components: {},
    data() {
        return {};
    },
    mounted() {
        this.$refs.screenRef.style.transform = `scale(${this.getScale()}) translate(-50%,-50%)`;
        window.onresize = () => {
            this.$refs.screenRef.style.transform = `scale(${this.getScale()}) translate(-50%,-50%)`;
        };
    },
    methods: {
        getScale(w = 1920, h = 1080) {
            let ww = window.innerWidth / w;
            let hh = window.innerHeight / h;
            return ww < hh ? ww : hh;
        },
    },
};
</script>

<style scoped lang="scss">
.container {
    width: 100vw;
    height: 100vh;
    background-color: #000;
    .screen {
        position: fixed;
        width: 1920px;
        height: 1080px;
        top: 50%;
        left: 50%;
        transform-origin: left top;
        .top {
            width: 100%;
            height: 40px;
            background-color: #ebeddf;
        }
        .bottom {
            display: flex;
            padding: 12px 42px 20px;
            background-color: #eaeef1;
            .left {
                width: 400px;
                display: flex;
                flex-direction: column;
                height: calc(1080px - 40px - 12px - 20px);
                margin-right: 40px;
                background-color: #eeead9;
            }
            .center {
                flex: 1;
                background-color: #ebe3c7;
            }
            .right {
                width: 400px;
                margin-left: 40px;
                background-color: #d4dde1;
            }
        }
    }
}
</style>
```
