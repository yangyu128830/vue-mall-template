<template>
  <div class="customer-service">
    <div
      v-for="item in chatList"
      :key="item.id"
      class="chat-item"
      :class="{ 'chat-item--unread': item.unread > 0 }"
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
      <div class="chat-item__right">
        <van-icon v-if="item.unread === 0" name="arrow" class="chat-item__arrow" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { Image, Badge, Icon } from 'vant'

export default {
  name: 'CustomerService',
  components: {
    [Image.name]: Image,
    [Badge.name]: Badge,
    [Icon.name]: Icon
  },
  computed: {
    ...mapGetters(['chatList'])
  },
  methods: {
    onItemClick(item) {
      this.$router.push({
        name: 'chatDetail',
        params: { id: item.id }
      })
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

  &--unread
    border-left 4px solid #667eea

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

  &__right
    margin-left 12px
    display flex
    align-items center
    justify-content center
    min-width 24px
    height 48px

  &__arrow
    color #c8c9cc
    font-size 16px
</style>
