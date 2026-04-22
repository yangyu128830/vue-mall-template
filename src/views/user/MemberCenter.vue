<template>
  <div class="member-center">
    <van-nav-bar
      title="会员中心"
      left-text="返回"
      left-arrow
      @click-left="onClickLeft"
    />

    <div class="member-content">
      <div class="member-header">
        <div class="member-header__bg" />
        <div class="member-header__info">
          <div class="member-header__avatar">
            <van-image round :src="userAvatar" />
            <div class="member-header__vip-badge">VIP</div>
          </div>
          <div class="member-header__text">
            <div class="member-header__name">{{ userName }}</div>
            <div class="member-header__level">
              <van-icon name="medal" size="12" color="#ffd700" />
              <span>黄金会员</span>
            </div>
          </div>
          <div class="member-header__upgrade" @click="upgrade">
            升级会员
          </div>
        </div>

        <div class="member-stats">
          <div class="member-stats__item">
            <div class="member-stats__value">{{ points }}</div>
            <div class="member-stats__label">积分</div>
          </div>
          <div class="member-stats__divider" />
          <div class="member-stats__item">
            <div class="member-stats__value">{{ growth }}</div>
            <div class="member-stats__label">成长值</div>
          </div>
          <div class="member-stats__divider" />
          <div class="member-stats__item">
            <div class="member-stats__value">{{ balance }}</div>
            <div class="member-stats__label">余额</div>
          </div>
        </div>

        <div class="member-progress">
          <div class="member-progress__text">
            <span>距离铂金会员还需</span>
            <span class="member-progress__highlight">500</span>
            <span>成长值</span>
          </div>
          <van-progress
            :percentage="progressPercent"
            stroke-width="8"
            color="linear-gradient(to right, #ffd700, #ff8c00)"
            track-color="rgba(255, 255, 255, 0.3)"
          />
        </div>
      </div>

      <div class="member-card">
        <div class="member-card__title">会员特权</div>
        <van-grid :column-num="4" :border="false" class="member-card__grid">
          <van-grid-item
            v-for="privilege in privileges"
            :key="privilege.name"
            @click="handlePrivilegeClick(privilege)"
          >
            <div class="member-privilege">
              <div
                class="member-privilege__icon"
                :style="{ background: privilege.bgColor }"
              >
                <van-icon :name="privilege.icon" size="20" color="white" />
              </div>
              <div class="member-privilege__name">{{ privilege.name }}</div>
            </div>
          </van-grid-item>
        </van-grid>
      </div>

      <div class="member-card">
        <div class="member-card__title">会员专享</div>
        <div class="member-exclusive">
          <div class="member-exclusive__item" @click="goToExclusive('coupon')">
            <div class="member-exclusive__icon coupon">
              <van-icon name="gift-o" size="24" color="#ff6b6b" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">每月礼包</div>
              <div class="member-exclusive__desc">每月领取专属优惠券</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
          <div class="member-exclusive__item" @click="goToExclusive('price')">
            <div class="member-exclusive__icon price">
              <van-icon name="shopping-cart-o" size="24" color="#667eea" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">会员价</div>
              <div class="member-exclusive__desc">精选商品专享折扣</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
          <div class="member-exclusive__item" @click="goToExclusive('birthday')">
            <div class="member-exclusive__icon birthday">
              <van-icon name="like-o" size="24" color="#f093fb" />
            </div>
            <div class="member-exclusive__info">
              <div class="member-exclusive__title">生日特权</div>
              <div class="member-exclusive__desc">生日当月好礼相送</div>
            </div>
            <van-icon name="arrow" color="#ccc" size="16" />
          </div>
        </div>
      </div>

      <div class="member-card">
        <div class="member-card__title">我的账单</div>
        <van-cell-group class="member-bills">
          <van-cell title="充值记录" is-link @click="goToBill('recharge')" />
          <van-cell title="消费记录" is-link @click="goToBill('consume')" />
          <van-cell title="积分明细" is-link @click="goToBill('points')" />
        </van-cell-group>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { NavBar, Image, Icon, Progress, Grid, GridItem, CellGroup, Cell, Toast } from 'vant'

export default {
  name: 'MemberCenter',
  components: {
    [NavBar.name]: NavBar,
    [Image.name]: Image,
    [Icon.name]: Icon,
    [Progress.name]: Progress,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [CellGroup.name]: CellGroup,
    [Cell.name]: Cell
  },
  computed: {
    ...mapState('user', ['name', 'avatar']),
    userName() {
      return this.name || '未登录'
    },
    userAvatar() {
      return this.avatar || 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar%20icon%20professional%20portrait%20minimalist&image_size=square'
    },
    progressPercent() {
      return Math.floor((this.growth / (this.growth + 500)) * 100)
    }
  },
  data() {
    return {
      points: 2580,
      growth: 1500,
      balance: 128.50,
      privileges: [
        { name: '专属客服', icon: 'service-o', bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { name: '极速退款', icon: 'balance-pay', bgColor: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { name: '免运费', icon: 'logistics', bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { name: '生日礼', icon: 'gift', bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        { name: '积分加倍', icon: 'gold-coin-o', bgColor: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)' },
        { name: '新品优先', icon: 'new', bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' },
        { name: '专属折扣', icon: 'price-tag', bgColor: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)' },
        { name: '会员日', icon: 'calendar', bgColor: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' }
      ]
    }
  },
  methods: {
    onClickLeft() {
      this.$router.back()
    },
    upgrade() {
      Toast('升级会员功能开发中...')
    },
    handlePrivilegeClick(privilege) {
      Toast(`${privilege.name}功能开发中...`)
    },
    goToExclusive(type) {
      const names = {
        coupon: '每月礼包',
        price: '会员价',
        birthday: '生日特权'
      }
      Toast(`${names[type]}功能开发中...`)
    },
    goToBill(type) {
      const names = {
        recharge: '充值记录',
        consume: '消费记录',
        points: '积分明细'
      }
      Toast(`${names[type]}功能开发中...`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-center
  min-height 100vh
  background-color #f5f5f5

.member-content
  padding-bottom 20px

.member-header
  position relative
  padding 20px 16px
  padding-bottom 0
  overflow hidden

  &__bg
    position absolute
    top 0
    left 0
    right 0
    bottom 0
    background linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
    z-index -1

    &:before
      content ''
      position absolute
      bottom -50px
      left -50%
      width 200%
      height 100px
      border-radius 50%
      background #f5f5f5

  &__info
    display flex
    align-items center
    margin-bottom 20px

  &__avatar
    position relative

    >>>.van-image
      width 64px
      height 64px
      border 3px solid rgba(255, 255, 255, 0.4)

  &__vip-badge
    position absolute
    bottom -2px
    right -2px
    background linear-gradient(135deg, #ffd700 0%, #ff8c00 100%)
    color white
    font-size 10px
    font-weight 700
    padding 2px 6px
    border-radius 6px
    box-shadow 0 2px 8px rgba(255, 140, 0, 0.4)

  &__text
    flex 1
    margin-left 12px

  &__name
    font-size 18px
    font-weight 700
    color white
    text-shadow 0 2px 8px rgba(0, 0, 0, 0.15)

  &__level
    display flex
    align-items center
    gap 4px
    margin-top 4px
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    background rgba(255, 215, 0, 0.2)
    padding 4px 10px
    border-radius 12px
    align-self flex-start

  &__upgrade
    background rgba(255, 255, 255, 0.2)
    color white
    font-size 13px
    font-weight 500
    padding 8px 16px
    border-radius 20px
    backdrop-filter blur(10px)
    cursor pointer
    transition all 0.3s ease

    &:hover
      background rgba(255, 255, 255, 0.3)
      transform scale(1.05)

.member-stats
  display flex
  justify-content space-around
  align-items center
  background rgba(255, 255, 255, 0.15)
  backdrop-filter blur(10px)
  border-radius 16px
  padding 16px 8px
  margin-bottom 16px

  &__item
    display flex
    flex-direction column
    align-items center
    flex 1

  &__value
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px

  &__label
    font-size 11px
    color rgba(255, 255, 255, 0.8)

  &__divider
    width 1px
    height 24px
    background rgba(255, 255, 255, 0.3)

.member-progress
  background rgba(255, 255, 255, 0.15)
  backdrop-filter blur(10px)
  border-radius 12px
  padding 12px 16px
  margin-bottom 16px

  &__text
    display flex
    align-items baseline
    gap 4px
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    margin-bottom 8px

  &__highlight
    font-size 16px
    font-weight 700
    color #ffd700

.member-card
  background white
  margin 12px
  border-radius 16px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition box-shadow 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)

  &__title
    font-size 15px
    font-weight 700
    color #333
    position relative
    padding-left 12px
    margin-bottom 16px

    &:before
      content ''
      position absolute
      left 0
      top 50%
      transform translateY(-50%)
      width 4px
      height 14px
      background linear-gradient(180deg, #667eea 0%, #764ba2 100%)
      border-radius 2px

  &__grid
    >>>.van-grid-item__content
      padding 8px 4px
      cursor pointer

    >>>.van-grid-item__content::after
      border-width 0

.member-privilege
  display flex
  flex-direction column
  align-items center

  &__icon
    width 44px
    height 44px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    transition all 0.3s ease

    &:hover
      transform scale(1.1)

  &__name
    font-size 11px
    color #666
    font-weight 500

.member-exclusive
  display flex
  flex-direction column
  gap 12px

  &__item
    display flex
    align-items center
    padding 12px
    background #f8f9fa
    border-radius 12px
    cursor pointer
    transition all 0.3s ease

    &:hover
      background #f0f2f5
      transform translateX(4px)

  &__icon
    width 48px
    height 48px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    margin-right 12px

    &.coupon
      background linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)

    &.price
      background linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)

    &.birthday
      background linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)

  &__info
    flex 1

  &__title
    font-size 14px
    font-weight 600
    color #333

  &__desc
    font-size 12px
    color #999
    margin-top 4px

.member-bills
  border-radius 12px
  overflow hidden
</style>
