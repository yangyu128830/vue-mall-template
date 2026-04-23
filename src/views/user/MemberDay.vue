<template>
  <div class="member-day">
    <van-nav-bar
      title="会员日"
      left-arrow
      class="member-day-nav-bar"
      @click-left="onClickLeft"
    >
      <template #right>
        <van-icon name="question-o" size="20" color="white" @click="showRules = true" />
      </template>
    </van-nav-bar>

    <div v-if="!isMemberDay" class="member-day-countdown">
      <div class="member-day-countdown__title">
        <van-icon name="calendar" size="18" color="white" />
        <span>距离下一个会员日</span>
      </div>
      <div class="member-day-countdown__timer">
        <div class="member-day-countdown__item">
          <span class="member-day-countdown__number">{{ countdown.days }}</span>
          <span class="member-day-countdown__label">天</span>
        </div>
        <span class="member-day-countdown__colon">:</span>
        <div class="member-day-countdown__item">
          <span class="member-day-countdown__number">{{ countdown.hours }}</span>
          <span class="member-day-countdown__label">时</span>
        </div>
        <span class="member-day-countdown__colon">:</span>
        <div class="member-day-countdown__item">
          <span class="member-day-countdown__number">{{ countdown.minutes }}</span>
          <span class="member-day-countdown__label">分</span>
        </div>
        <span class="member-day-countdown__colon">:</span>
        <div class="member-day-countdown__item">
          <span class="member-day-countdown__number">{{ countdown.seconds }}</span>
          <span class="member-day-countdown__label">秒</span>
        </div>
      </div>
      <div class="member-day-countdown__next-date">
        下一个会员日：{{ nextMemberDay }}
      </div>
    </div>

    <div v-else class="member-day-banner">
      <div class="member-day-banner__content">
        <div class="member-day-banner__icon">
          <van-icon name="fire" size="40" color="white" />
        </div>
        <div class="member-day-banner__text">
          <div class="member-day-banner__title">会员日进行中！</div>
          <div class="member-day-banner__desc">
            今天是会员日，全场88折起，更多专属权益等你来享！
          </div>
        </div>
      </div>
    </div>

    <div class="member-day-level-card">
      <div class="member-day-level-card__header">
        <div class="member-day-level-card__current">
          <div class="member-day-level-card__icon">
            <van-icon name="medal" size="20" color="#ffd700" />
          </div>
          <span class="member-day-level-card__label">当前等级</span>
          <span class="member-day-level-card__level">{{ currentLevel }}</span>
        </div>
        <div class="member-day-level-card__discount">
          <span class="member-day-level-card__discount-label">会员日专享</span>
          <span class="member-day-level-card__discount-value">{{ currentDiscount }}</span>
        </div>
      </div>
    </div>

    <div class="member-day-benefits-card">
      <div class="member-day-benefits-card__header">
        <van-icon name="gift-o" size="18" color="#a1c4fd" />
        <span>会员日专属权益</span>
      </div>
      <van-grid :column-num="2" :border="false">
        <van-grid-item
          v-for="benefit in memberDayData.benefits"
          :key="benefit.id"
        >
          <div class="member-day-benefit">
            <div
              class="member-day-benefit__icon"
              :style="{ background: benefit.color + '20' }"
            >
              <van-icon :name="benefit.icon" size="28" :color="benefit.color" />
            </div>
            <div class="member-day-benefit__name">{{ benefit.name }}</div>
            <div class="member-day-benefit__desc">{{ benefit.description }}</div>
          </div>
        </van-grid-item>
      </van-grid>
    </div>

    <div class="member-day-coupons-card">
      <div class="member-day-coupons-card__header">
        <van-icon name="coupon" size="18" color="#ff6b6b" />
        <span>会员日专属优惠券</span>
      </div>
      <div class="member-day-coupons-list">
        <div
          v-for="coupon in memberDayData.coupons"
          :key="coupon.id"
          class="member-day-coupon"
          :class="{
            'member-day-coupon--claimed': coupon.claimed,
            'member-day-coupon--locked': !canUseCoupon(coupon)
          }"
        >
          <div class="member-day-coupon__left">
            <div class="member-day-coupon__amount">¥{{ coupon.amount }}</div>
            <div class="member-day-coupon__condition">
              {{ coupon.condition > 0 ? `满${coupon.condition}可用` : '无门槛' }}
            </div>
          </div>
          <div class="member-day-coupon__divider">
            <div class="member-day-coupon__circle top" />
            <div class="member-day-coupon__circle bottom" />
          </div>
          <div class="member-day-coupon__right">
            <div v-if="!canUseCoupon(coupon)" class="member-day-coupon__require">
              <van-icon name="lock" size="12" color="#999" />
              <span>需{{ coupon.requiredLevel }}</span>
            </div>
            <div v-else class="member-day-coupon__stock">
              剩余 {{ coupon.stock }} 张
            </div>
            <van-button
              v-if="!coupon.claimed && canUseCoupon(coupon)"
              type="danger"
              size="small"
              class="member-day-coupon__btn"
              :disabled="!isMemberDay"
              @click="claimCoupon(coupon)"
            >
              {{ isMemberDay ? '立即领取' : '敬请期待' }}
            </van-button>
            <span v-else-if="coupon.claimed" class="member-day-coupon__claimed">
              已领取
            </span>
            <span v-else class="member-day-coupon__locked">
              等级不足
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="member-day-flash-card">
      <div class="member-day-flash-card__header">
        <van-icon name="fire" size="18" color="#ff6b6b" />
        <span>会员日限时秒杀</span>
        <van-tag type="danger" round size="mini">
          {{ isMemberDay ? '进行中' : '即将开始' }}
        </van-tag>
      </div>
      <div class="member-day-flash-list">
        <div
          v-for="product in memberDayData.flashSaleProducts"
          :key="product.id"
          class="member-day-flash-item"
        >
          <div class="member-day-flash-item__image">
            <van-image :src="product.image" round fit="cover" />
            <div class="member-day-flash-item__discount">{{ product.discount }}</div>
          </div>
          <div class="member-day-flash-item__info">
            <div class="member-day-flash-item__name">{{ product.name }}</div>
            <div class="member-day-flash-item__price">
              <span class="member-day-flash-item__price-current">¥{{ product.price }}</span>
              <span class="member-day-flash-item__price-original">¥{{ product.originalPrice }}</span>
            </div>
            <div class="member-day-flash-item__progress">
              <van-progress
                :percentage="(product.sold / (product.sold + product.stock)) * 100"
                stroke-width="6"
                color="#ff6b6b"
                track-color="#ffebee"
              />
              <span class="member-day-flash-item__progress-text">
                已抢{{ product.sold }}件
              </span>
            </div>
          </div>
          <van-button
            type="danger"
            size="small"
            class="member-day-flash-item__btn"
            :disabled="!isMemberDay || product.stock === 0"
            @click="flashBuy(product)"
          >
            {{ product.stock === 0 ? '已抢光' : '立即抢购' }}
          </van-button>
        </div>
      </div>
    </div>

    <van-popup
      v-model="showRules"
      position="bottom"
      round
      :style="{ height: '60%' }"
    >
      <div class="member-day-rules">
        <div class="member-day-rules__header">
          <span class="member-day-rules__title">会员日规则</span>
          <van-icon name="cross" size="20" color="#999" @click="showRules = false" />
        </div>
        <div class="member-day-rules__content">
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">1. 会员日时间</div>
            <div class="member-day-rules__item-desc">
              每月8日、18日、28日为会员日，当天00:00-23:59开放所有会员日权益。
            </div>
          </div>
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">2. 会员日折扣</div>
            <div class="member-day-rules__item-desc">
              普通会员9折、白银会员8.9折、黄金会员8.8折、铂金会员8.7折、钻石会员8.6折、皇冠会员8.5折。
            </div>
          </div>
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">3. 专属优惠券</div>
            <div class="member-day-rules__item-desc">
              会员日可领取专属大额优惠券，等级越高，优惠券面额越大。数量有限，先到先得。
            </div>
          </div>
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">4. 限时秒杀</div>
            <div class="member-day-rules__item-desc">
              会员日当天有限时秒杀商品，低至5折起，每个ID限购1件。
            </div>
          </div>
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">5. 积分翻倍</div>
            <div class="member-day-rules__item-desc">
              会员日购物积分翻倍，最高可达10倍（根据会员等级）。
            </div>
          </div>
          <div class="member-day-rules__item">
            <div class="member-day-rules__item-title">6. 免邮服务</div>
            <div class="member-day-rules__item-desc">
              会员日当天所有订单免邮费，不限金额。
            </div>
          </div>
        </div>
      </div>
    </van-popup>
  </div>
</template>

<script>
import { NavBar, Icon, Button, Image, Grid, GridItem, Tag, Progress, Popup, Toast } from 'vant'
import { mockMemberDay } from '@/data/mock'

export default {
  name: 'MemberDay',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Button.name]: Button,
    [Image.name]: Image,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Tag.name]: Tag,
    [Progress.name]: Progress,
    [Popup.name]: Popup
  },
  data() {
    return {
      currentLevel: '黄金会员',
      memberDayData: {},
      showRules: false,
      countdown: {
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00'
      },
      timer: null
    }
  },
  computed: {
    isMemberDay() {
      const today = new Date()
      const day = today.getDate()
      return day === 8 || day === 18 || day === 28
    },
    nextMemberDay() {
      return this.memberDayData.nextMemberDay || '2026-05-08'
    },
    currentDiscount() {
      const discounts = {
        '普通会员': '9折',
        '白银会员': '8.9折',
        '黄金会员': '8.8折',
        '铂金会员': '8.7折',
        '钻石会员': '8.6折',
        '皇冠会员': '8.5折'
      }
      return discounts[this.currentLevel] || '9折'
    }
  },
  created() {
    this.memberDayData = JSON.parse(JSON.stringify(mockMemberDay))
  },
  mounted() {
    if (!this.isMemberDay) {
      this.startCountdown()
    }
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    onClickLeft() {
      this.$router.go(-1)
    },
    startCountdown() {
      const updateCountdown = () => {
        const now = new Date()
        const day = now.getDate()
        let nextDay = 8

        if (day >= 8 && day < 18) {
          nextDay = 18
        } else if (day >= 18 && day < 28) {
          nextDay = 28
        } else if (day >= 28) {
          nextDay = 8
        }

        let targetDate = new Date(now.getFullYear(), now.getMonth(), nextDay, 0, 0, 0)

        if (targetDate <= now) {
          targetDate = new Date(now.getFullYear(), now.getMonth() + 1, 8, 0, 0, 0)
        }

        const diff = targetDate - now

        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((diff % (1000 * 60)) / 1000)

        this.countdown = {
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0'),
          seconds: String(seconds).padStart(2, '0')
        }
      }

      updateCountdown()
      this.timer = setInterval(updateCountdown, 1000)
    },
    canUseCoupon(coupon) {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      const requiredIndex = levelOrder.indexOf(coupon.requiredLevel)
      return currentIndex >= requiredIndex
    },
    claimCoupon(coupon) {
      if (!this.isMemberDay) {
        Toast('请在会员日当天领取优惠券')
        return
      }
      if (!this.canUseCoupon(coupon)) {
        Toast(`需要${coupon.requiredLevel}及以上才能领取此优惠券`)
        return
      }
      if (coupon.claimed) {
        Toast('您已领取过此优惠券')
        return
      }
      if (coupon.stock === 0) {
        Toast('优惠券已被抢光')
        return
      }

      coupon.claimed = true
      coupon.stock--
      Toast.success(`成功领取 ¥${coupon.amount} 优惠券！`)
    },
    flashBuy(product) {
      if (!this.isMemberDay) {
        Toast('限时秒杀将在会员日当天开始')
        return
      }
      if (product.stock === 0) {
        Toast('商品已抢光')
        return
      }

      product.stock--
      product.sold++
      Toast.success('抢购成功！')
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-day
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 20px

.member-day-nav-bar
  background linear-gradient(90deg, #a1c4fd 0%, #c2e9fb 100%)

  >>>.van-nav-bar__title
    color white
    font-weight 600

  >>>.van-icon-arrow-left
    color white

.member-day-countdown
  background linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)
  padding 20px 16px
  text-align center

  &__title
    display flex
    align-items center
    justify-content center
    gap 8px
    font-size 14px
    color white
    margin-bottom 16px

  &__timer
    display flex
    align-items center
    justify-content center
    gap 8px

  &__item
    display flex
    flex-direction column
    align-items center

  &__number
    width 48px
    height 48px
    background rgba(255, 255, 255, 0.3)
    border-radius 8px
    display flex
    align-items center
    justify-content center
    font-size 24px
    font-weight 700
    color white

  &__label
    font-size 11px
    color rgba(255, 255, 255, 0.8)
    margin-top 4px

  &__colon
    font-size 24px
    font-weight 700
    color white
    margin-top -16px

  &__next-date
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    margin-top 16px

.member-day-banner
  background linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)
  padding 20px 16px

  &__content
    display flex
    align-items center

  &__icon
    width 64px
    height 64px
    border-radius 50%
    background rgba(255, 255, 255, 0.3)
    display flex
    align-items center
    justify-content center

  &__text
    margin-left 16px
    flex 1

  &__title
    font-size 20px
    font-weight 700
    color white
    margin-bottom 6px

  &__desc
    font-size 12px
    color rgba(255, 255, 255, 0.9)
    line-height 1.5

.member-day-level-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    justify-content space-between
    align-items center

  &__current
    display flex
    align-items center
    gap 8px

  &__icon
    width 32px
    height 32px
    border-radius 8px
    background linear-gradient(135deg, #fffacd 0%, #ffd700 100%)
    display flex
    align-items center
    justify-content center

  &__label
    font-size 12px
    color #999

  &__level
    font-size 16px
    font-weight 700
    color #ffd700

  &__discount
    display flex
    flex-direction column
    align-items flex-end

  &__discount-label
    font-size 11px
    color #999

  &__discount-value
    font-size 18px
    font-weight 700
    color #a1c4fd

.member-day-benefits-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    align-items center
    gap 8px
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 12px

.member-day-benefit
  display flex
  flex-direction column
  align-items center
  padding 8px

  &__icon
    width 56px
    height 56px
    border-radius 50%
    display flex
    align-items center
    justify-content center
    margin-bottom 8px

  &__name
    font-size 13px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 11px
    color #999
    text-align center
    line-height 1.4

.member-day-coupons-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    align-items center
    gap 8px
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 12px

.member-day-coupons-list
  display flex
  flex-direction column
  gap 12px

.member-day-coupon
  display flex
  border-radius 12px
  overflow hidden
  position relative
  background linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)

  &--claimed
    filter grayscale(50%)
    opacity 0.7

  &--locked
    filter grayscale(80%)
    opacity 0.6

  &__left
    padding 16px 12px
    display flex
    flex-direction column
    justify-content center
    align-items center
    min-width 90px

  &__amount
    font-size 28px
    font-weight 700
    color #ff6b6b
    line-height 1

  &__condition
    font-size 11px
    color #999
    margin-top 4px

  &__divider
    width 2px
    position relative

    &:before
      content ''
      position absolute
      top 50%
      left 50%
      transform translate(-50%, -50%)
      width 1px
      height 80%
      background dashed #ddd

  &__circle
    position absolute
    left 50%
    transform translateX(-50%)
    width 16px
    height 16px
    border-radius 50%
    background #f5f5f5

    &.top
      top -8px

    &.bottom
      bottom -8px

  &__right
    flex 1
    padding 12px 16px
    display flex
    flex-direction column
    justify-content center
    align-items flex-end

  &__require
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999
    margin-bottom 8px

  &__stock
    font-size 11px
    color #999
    margin-bottom 8px

  &__btn
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    border none

  &__claimed
    font-size 14px
    color #07c160
    font-weight 500

  &__locked
    font-size 14px
    color #999

.member-day-flash-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    align-items center
    gap 8px
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 12px

.member-day-flash-list
  display flex
  flex-direction column
  gap 12px

.member-day-flash-item
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px

  &__image
    width 80px
    height 80px
    border-radius 12px
    overflow hidden
    position relative
    flex-shrink 0

    >>>.van-image
      width 100%
      height 100%

  &__discount
    position absolute
    top 4px
    left 4px
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    color white
    font-size 10px
    font-weight 700
    padding 2px 6px
    border-radius 4px

  &__info
    flex 1
    margin-left 12px

  &__name
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 6px
    overflow hidden
    text-overflow ellipsis
    display -webkit-box
    -webkit-line-clamp 1
    -webkit-box-orient vertical

  &__price
    display flex
    align-items baseline
    gap 6px
    margin-bottom 8px

  &__price-current
    font-size 18px
    font-weight 700
    color #ff6b6b

  &__price-original
    font-size 12px
    color #999
    text-decoration line-through

  &__progress-text
    font-size 10px
    color #999
    margin-top 4px

  &__btn
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    border none
    margin-left 8px

.member-day-rules
  height 100%
  display flex
  flex-direction column
  background white

  &__header
    display flex
    justify-content space-between
    align-items center
    padding 16px
    border-bottom 1px solid #f0f0f0

  &__title
    font-size 16px
    font-weight 600
    color #333

  &__content
    flex 1
    overflow-y auto
    padding 16px

  &__item
    margin-bottom 16px

  &__item-title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 8px

  &__item-desc
    font-size 13px
    color #666
    line-height 1.6
</style>
