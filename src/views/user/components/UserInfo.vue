<template>
  <div class="user-info-wrapper">
    <div class="user-info__header">
      <div class="user-info__profile">
        <van-image round :src="userAvatar" class="user-info__avatar" />
        <div class="user-info__text">
          <div class="user-info__name">{{ userName }}</div>
          <div class="user-info__level">VIP会员</div>
        </div>
      </div>
      <van-icon name="arrow" color="white" size="18" class="user-info__arrow" />
    </div>
    <div class="user-info__stats">
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">12</div>
        <div class="user-info__stat-label">收藏夹</div>
      </div>
      <div class="user-info__stat-divider"></div>
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">8</div>
        <div class="user-info__stat-label">关注店铺</div>
      </div>
      <div class="user-info__stat-divider"></div>
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">56</div>
        <div class="user-info__stat-label">足迹</div>
      </div>
      <div class="user-info__stat-divider"></div>
      <div class="user-info__stat-item">
        <div class="user-info__stat-value">3</div>
        <div class="user-info__stat-label">红包卡卷</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { Row, Col, Image, Icon } from 'vant'
export default {
  name: 'UserInfo',
  components: {
    [Row.name]: Row,
    [Col.name]: Col,
    [Image.name]: Image,
    [Icon.name]: Icon
  },
  computed: {
    ...mapGetters([
      'userName',
      'userAvatar'
    ])
  }
}
</script>

<style lang="stylus" scoped>
.user-info-wrapper
  background linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
  padding 24px
  padding-top 56px
  border-radius 0 0 24px 24px
  box-shadow 0 8px 24px rgba(102, 126, 234, 0.25)

.user-info
  &__header
    display flex
    align-items center
    justify-content space-between
    margin-bottom 20px

  &__profile
    display flex
    align-items center

  &__avatar
    width 68px
    height 68px
    border 3px solid rgba(255, 255, 255, 0.4)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.2)

  &__text
    margin-left 16px
    display flex
    flex-direction column
    justify-content center

  &__name
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.15)

  &__level
    font-size 12px
    color rgba(255, 255, 255, 0.8)
    background rgba(255, 255, 255, 0.2)
    padding 4px 12px
    border-radius 12px
    font-weight 500
    align-self flex-start

  &__arrow
    opacity 0.7

  &__stats
    display flex
    justify-content space-around
    align-items center
    background rgba(255, 255, 255, 0.15)
    backdrop-filter blur(10px)
    border-radius 16px
    padding 16px 8px

  &__stat-item
    display flex
    flex-direction column
    align-items center
    flex 1

  &__stat-value
    font-size 18px
    font-weight 800
    color white
    margin-bottom 4px
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.1)

  &__stat-label
    font-size 11px
    color rgba(255, 255, 255, 0.8)
    font-weight 500

  &__stat-divider
    width 1px
    height 24px
    background rgba(255, 255, 255, 0.3)
</style>
