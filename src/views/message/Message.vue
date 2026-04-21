<template>
  <div class="message">
    <van-tabs v-model="activeTab" color="#667eea" class="message-tabs">
      <van-tab title="物流动态">
        <logistics-list />
      </van-tab>
      <van-tab title="售后保障">
        <after-sales />
      </van-tab>
      <van-tab title="客服对话">
        <customer-service />
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
import { Tab, Tabs } from 'vant'
import LogisticsList from './components/LogisticsList'
import AfterSales from './components/AfterSales'
import CustomerService from './components/CustomerService'

export default {
  name: 'Message',
  components: {
    [Tab.name]: Tab,
    [Tabs.name]: Tabs,
    LogisticsList,
    AfterSales,
    CustomerService
  },
  data() {
    return {
      activeTab: 0
    }
  }
}
</script>

<style lang="stylus" scoped>
.message
  background-color #f5f5f5
  min-height 100vh
  padding-bottom 60px

.message-tabs
  >>>.van-tabs__nav
    background white
    padding 0 16px

  >>>.van-tab
    font-size 14px
    font-weight 500

  >>>.van-tabs__line
    background linear-gradient(90deg, #667eea 0%, #764ba2 100%)
    height 3px
    border-radius 2px
</style>
