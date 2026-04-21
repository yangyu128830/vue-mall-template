<template>
  <div class="after-sales">
    <div
      v-for="item in afterSalesData"
      :key="item.id"
      class="after-sales-item"
      @click="onItemClick(item)"
    >
      <div class="after-sales-item__left">
        <van-image
          :src="item.productImage"
          class="after-sales-item__image"
          round
          fit="cover"
        />
      </div>
      <div class="after-sales-item__center">
        <div class="after-sales-item__title">{{ item.title }}</div>
        <div class="after-sales-item__status" :class="getStatusClass(item.status)">
          {{ getStatusText(item.status) }}
        </div>
        <div class="after-sales-item__time">{{ item.time }}</div>
      </div>
      <div class="after-sales-item__right">
        <van-badge v-if="item.unread > 0" :value="item.unread" class="after-sales-item__badge" />
      </div>
    </div>
  </div>
</template>

<script>
import { Image, Badge } from 'vant'

export default {
  name: 'AfterSales',
  components: {
    [Image.name]: Image,
    [Badge.name]: Badge
  },
  data() {
    return {
      afterSalesData: [
        {
          id: 1,
          title: '您的退货申请已通过',
          status: 'approved',
          time: '2026-04-21 10:30',
          unread: 1,
          productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iphone%2015%20pro%20product%20photo%20white%20background&image_size=square'
        },
        {
          id: 2,
          title: '您的退款申请正在处理中',
          status: 'processing',
          time: '2026-04-20 15:45',
          unread: 0,
          productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=macbook%20laptop%20product%20photo%20white%20background&image_size=square'
        },
        {
          id: 3,
          title: '您的换货申请已被拒绝',
          status: 'rejected',
          time: '2026-04-19 09:20',
          unread: 0,
          productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20earbuds%20product%20photo%20white%20background&image_size=square'
        },
        {
          id: 4,
          title: '退款已到账',
          status: 'completed',
          time: '2026-04-18 14:10',
          unread: 0,
          productImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20watch%20product%20photo%20white%20background&image_size=square'
        }
      ]
    }
  },
  methods: {
    getStatusText(status) {
      const texts = {
        pending: '待处理',
        approved: '已通过',
        rejected: '已拒绝',
        processing: '处理中',
        completed: '已完成'
      }
      return texts[status] || '待处理'
    },
    getStatusClass(status) {
      return `after-sales-item__status--${status}`
    },
    onItemClick(item) {
      this.$toast(`查看售后详情：${item.title}`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.after-sales
  padding 16px

.after-sales-item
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

  &__image
    width 60px
    height 60px
    border-radius 8px

  &__center
    flex 1
    min-width 0
    display flex
    flex-direction column
    justify-content space-between

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 8px
    overflow hidden
    text-overflow ellipsis
    white-space nowrap

  &__status
    font-size 12px
    font-weight 500
    padding 4px 10px
    border-radius 4px
    margin-bottom 8px
    align-self flex-start

    &--pending
      background #fff7e6
      color #fa8c16

    &--approved
      background #f6ffed
      color #52c41a

    &--rejected
      background #fff2f0
      color #ff4d4f

    &--processing
      background #e6f7ff
      color #1890ff

    &--completed
      background #f0f0f0
      color #8c8c8c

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
