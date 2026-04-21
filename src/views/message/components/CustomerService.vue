<template>
  <div class="customer-service">
    <div
      v-for="item in chatList"
      :key="item.id"
      class="chat-item"
      @click="onItemClick(item)"
    >
      <div class="chat-item__left">
        <van-image
          :src="item.avatar"
          class="chat-item__avatar"
          round
          width="48"
          height="48"
        />
        <van-badge v-if="item.unread > 0" :value="item.unread" class="chat-item__badge" />
      </div>
      <div class="chat-item__center">
        <div class="chat-item__header">
          <span class="chat-item__name">{{ item.name }}</span>
          <span class="chat-item__time">{{ item.time }}</span>
        </div>
        <div class="chat-item__content">
          <span class="chat-item__last-msg">{{ item.lastMsg }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Image, Badge } from 'vant'

export default {
  name: 'CustomerService',
  components: {
    [Image.name]: Image,
    [Badge.name]: Badge
  },
  data() {
    return {
      chatList: [
        {
          id: 1,
          name: '苹果官方旗舰店客服',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20woman%20smiling%20portrait&image_size=square',
          lastMsg: '您好，您咨询的退款问题已经处理完毕，退款将在1-3个工作日内到账。',
          time: '刚刚',
          unread: 2
        },
        {
          id: 2,
          name: '华为官方旗舰店客服',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20man%20friendly%20portrait&image_size=square',
          lastMsg: '好的，我们会尽快为您安排换货，请您保持电话畅通。',
          time: '10分钟前',
          unread: 0
        },
        {
          id: 3,
          name: '小米官方旗舰店客服',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20customer%20service%20avatar%20young%20woman%20portrait&image_size=square',
          lastMsg: '感谢您的理解和支持，如有其他问题欢迎随时咨询。',
          time: '1小时前',
          unread: 0
        },
        {
          id: 4,
          name: '平台官方客服',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=official%20platform%20customer%20service%20avatar%20support%20icon&image_size=square',
          lastMsg: '温馨提示：您有一笔订单即将超时，请及时处理。',
          time: '昨天',
          unread: 1
        }
      ]
    }
  },
  methods: {
    onItemClick(item) {
      this.$toast(`打开聊天：${item.name}`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.customer-service
  padding 16px

.chat-item
  display flex
  align-items center
  background white
  border-radius 12px
  padding 16px
  margin-bottom 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:active
    transform scale(0.98)

  &__left
    position relative
    margin-right 12px

  &__avatar
    border-radius 12px

  &__badge
    position absolute
    top -4px
    right -4px

    >>>.van-badge__content
      background linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%)
      font-size 11px
      min-width 18px
      height 18px
      line-height 18px

  &__center
    flex 1
    min-width 0

  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 6px

  &__name
    font-size 15px
    font-weight 600
    color #333
    overflow hidden
    text-overflow ellipsis
    white-space nowrap

  &__time
    font-size 12px
    color #999
    white-space nowrap
    margin-left 8px

  &__content
    display flex
    align-items center

  &__last-msg
    font-size 13px
    color #666
    overflow hidden
    text-overflow ellipsis
    white-space nowrap
</style>
