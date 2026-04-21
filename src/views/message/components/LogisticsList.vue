<template>
  <div class="logistics-list">
    <div
      v-for="item in logisticsData"
      :key="item.id"
      class="logistics-item"
      @click="onItemClick(item)"
    >
      <div class="logistics-item__left">
        <div class="logistics-item__icon-wrapper" :style="getIconStyle(item.status)">
          <van-icon :name="getIconName(item.status)" class="logistics-item__icon" />
        </div>
      </div>
      <div class="logistics-item__center">
        <div class="logistics-item__title">{{ item.title }}</div>
        <div class="logistics-item__desc">{{ item.desc }}</div>
        <div class="logistics-item__time">{{ item.time }}</div>
      </div>
      <div class="logistics-item__right">
        <van-badge v-if="item.unread > 0" :value="item.unread" class="logistics-item__badge" />
      </div>
    </div>
  </div>
</template>

<script>
import { Icon, Badge } from 'vant'

export default {
  name: 'LogisticsList',
  components: {
    [Icon.name]: Icon,
    [Badge.name]: Badge
  },
  data() {
    return {
      logisticsData: [
        {
          id: 1,
          title: '您的包裹正在派送中',
          desc: '快递员张三正在派送，请保持电话畅通',
          time: '2026-04-21 14:30',
          status: 'shipping',
          unread: 1
        },
        {
          id: 2,
          title: '您的包裹已签收',
          desc: '包裹已被代收点签收，请及时领取',
          time: '2026-04-20 09:15',
          status: 'received',
          unread: 0
        },
        {
          id: 3,
          title: '您的包裹已发货',
          desc: '卖家已发货，物流单号：SF1234567890',
          time: '2026-04-19 16:45',
          status: 'sent',
          unread: 0
        },
        {
          id: 4,
          title: '您的订单已发货',
          desc: '您购买的iPhone 15 Pro已发货',
          time: '2026-04-18 11:20',
          status: 'sent',
          unread: 0
        }
      ]
    }
  },
  methods: {
    getIconName(status) {
      const icons = {
        pending: 'pending',
        sent: 'gift',
        shipping: 'truck',
        received: 'checked'
      }
      return icons[status] || 'pending'
    },
    getIconStyle(status) {
      const styles = {
        pending: 'background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);',
        sent: 'background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);',
        shipping: 'background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);',
        received: 'background: linear-gradient(135deg, #c3cfe2 0%, #c3cfe2 100%);'
      }
      return styles[status] || styles.pending
    },
    onItemClick(item) {
      this.$toast(`查看物流详情：${item.title}`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.logistics-list
  padding 16px

.logistics-item
  display flex
  align-items flex-start
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:active
    transform scale(0.98)

  &__left
    margin-right 12px

  &__icon-wrapper
    width 48px
    height 48px
    border-radius 12px
    display flex
    align-items center
    justify-content center

  &__icon
    color white
    font-size 24px

  &__center
    flex 1
    min-width 0

  &__title
    font-size 15px
    font-weight 600
    color #333
    margin-bottom 6px
    overflow hidden
    text-overflow ellipsis
    white-space nowrap

  &__desc
    font-size 13px
    color #666
    margin-bottom 6px
    overflow hidden
    text-overflow ellipsis
    white-space nowrap

  &__time
    font-size 12px
    color #999

  &__right
    margin-left 12px
    display flex
    align-items center
    justify-content center
    min-width 24px

  &__badge
    >>>.van-badge__content
      background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
      font-size 11px
      min-width 18px
      height 18px
      line-height 18px
</style>
