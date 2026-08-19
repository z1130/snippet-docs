import DefaultTheme from 'vitepress/theme'
import DemoBox from './components/DemoBox.vue'
import './styles/custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DemoBox', DemoBox)
  },
}
