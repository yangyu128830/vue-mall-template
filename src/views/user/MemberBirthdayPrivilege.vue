<template>
  <div class="member-birthday">
    <div class="birthday-header">
      <div class="birthday-header__icon">
        <van-icon name="like-o" size="40" color="#f093fb" />
      </div>
      <div class="birthday-header__info">
        <div class="birthday-header__title">生日特权</div>
        <div class="birthday-header__desc">生日当月专享好礼</div>
      </div>
    </div>

    <div v-if="!isBirthdayMonth" class="birthday-countdown">
      <div class="birthday-countdown__title">
        <div class="birthday-countdown__title-icon" style="background: linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)">
          <van-icon name="cake-o" size="24" color="#f093fb" />
        </div>
        <span>距离您的生日还有</span>
      </div>
      <div class="birthday-countdown__timer">
        <div class="birthday-countdown__item">
          <span class="birthday-countdown__number">{{ countdown.days }}</span>
          <span class="birthday-countdown__label">天</span>
        </div>
        <div class="birthday-countdown__item">
          <span class="birthday-countdown__number">{{ countdown.hours }}</span>
          <span class="birthday-countdown__label">时</span>
        </div>
        <div class="birthday-countdown__item">
          <span class="birthday-countdown__number">{{ countdown.minutes }}</span>
          <span class="birthday-countdown__label">分</span>
        </div>
      </div>
      <div class="birthday-countdown__date">
        您的生日：{{ userBirthday }}
      </div>
    </div>

    <div v-else class="birthday-banner">
      <div class="birthday-banner__content">
        <div class="birthday-banner__icon">
          <van-icon name="gift" size="48" color="white" />
        </div>
        <div class="birthday-banner__text">
          <div class="birthday-banner__title">生日快乐！</div>
          <div class="birthday-banner__desc">
            尊敬的{{ currentLevel }}，祝您生日快乐！生日当月专属好礼已为您准备好
          </div>
        </div>
      </div>
    </div>

    <div class="birthday-section">
      <div class="birthday-section__header">
        <div class="birthday-section__title">
          <div class="birthday-section__title-icon" style="background: linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)">
            <van-icon name="star-o" size="18" color="#f093fb" />
          </div>
          <span>您的专属生日礼包</span>
        </div>
        <div class="birthday-section__more">根据您的会员等级发放</div>
      </div>
      <div class="birthday-gifts">
        <div
          v-for="gift in birthdayGifts"
          :key="gift.id"
          class="birthday-gift-card"
          :class="{ 'birthday-gift-card--claimed': gift.claimed }"
        >
          <div class="birthday-gift-card__image">
            <van-image :src="gift.image" round fit="cover" />
          </div>
          <div class="birthday-gift-card__info">
            <div class="birthday-gift-card__name">{{ gift.name }}</div>
            <div class="birthday-gift-card__desc">{{ gift.description }}</div>
            <div class="birthday-gift-card__value">{{ gift.value }}</div>
          </div>
          <van-button
            v-if="!gift.claimed && isBirthdayMonth"
            type="primary"
            size="small"
            class="birthday-gift-card__btn"
            @click="claimGift(gift)"
          >
            领取
          </van-button>
          <span v-else-if="gift.claimed" class="birthday-gift-card__claimed">
            <van-icon name="checked" size="14" color="#07c160" />
            已领取
          </span>
          <span v-else class="birthday-gift-card__pending">
            生日当月可领
          </span>
        </div>
      </div>
    </div>

    <div class="birthday-section">
      <div class="birthday-section__header">
        <div class="birthday-section__title">
          <div class="birthday-section__title-icon" style="background: linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)">
            <van-icon name="heart-o" size="18" color="#ff6b6b" />
          </div>
          <span>根据您的喜好推荐</span>
        </div>
        <div class="birthday-section__more">基于您的浏览和购买历史</div>
      </div>

      <div class="preference-tags">
        <div
          v-for="(tag, index) in userPreferences"
          :key="index"
          class="preference-tag"
          :class="{ 'preference-tag--active': selectedPreferences.includes(tag) }"
          @click="togglePreference(tag)"
        >
          <van-icon :name="tag.icon" size="16" :color="selectedPreferences.includes(tag) ? 'white' : '#667eea'" />
          <span>{{ tag.name }}</span>
        </div>
      </div>

      <div class="preference-products">
        <div
          v-for="product in recommendedProducts"
          :key="product.id"
          class="preference-product-card"
          @click="goToProductDetail(product)"
        >
          <div class="preference-product-card__image">
            <van-image :src="product.image" round fit="cover" />
            <div class="preference-product-card__tag">
              <van-icon name="heart" size="10" color="#ff6b6b" />
              <span>推荐</span>
            </div>
          </div>
          <div class="preference-product-card__info">
            <div class="preference-product-card__name">{{ product.name }}</div>
            <div class="preference-product-card__desc">{{ product.description }}</div>
            <div class="preference-product-card__price">
              <span class="preference-product-card__price-current">¥{{ product.currentPrice }}</span>
              <span class="preference-product-card__price-original">¥{{ product.originalPrice }}</span>
              <span class="preference-product-card__price-birthday">生日特惠</span>
            </div>
            <div class="preference-product-card__tags">
              <van-tag
                v-for="tag in product.tags"
                :key="tag"
                type="danger"
                size="mini"
                round
              >
                {{ tag }}
              </van-tag>
            </div>
          </div>
          <van-button
            type="danger"
            size="small"
            class="preference-product-card__btn"
            @click.stop="addToCart(product)"
          >
            加入购物车
          </van-button>
        </div>
      </div>
    </div>

    <div class="birthday-section">
      <div class="birthday-section__header">
        <div class="birthday-section__title">
          <div class="birthday-section__title-icon" style="background: linear-gradient(135deg, #fffacd 0%, #ffd700 100%)">
            <van-icon name="gift" size="18" color="#ffd700" />
          </div>
          <span>更多生日福利</span>
        </div>
      </div>
      <van-grid :column-num="3" :border="false" class="birthday-benefits-grid">
        <van-grid-item v-for="benefit in otherBenefits" :key="benefit.id">
          <div class="birthday-benefit">
            <div
              class="birthday-benefit__icon"
              :style="{ background: benefit.bgColor }"
            >
              <van-icon :name="benefit.icon" size="28" color="white" />
            </div>
            <div class="birthday-benefit__name">{{ benefit.name }}</div>
            <div class="birthday-benefit__desc">{{ benefit.description }}</div>
          </div>
        </van-grid-item>
      </van-grid>
    </div>

    <div class="birthday-section">
      <div class="birthday-section__header">
        <div class="birthday-section__title">
          <div class="birthday-section__title-icon" style="background: linear-gradient(135deg, #fffacd 0%, #ffd700 100%)">
            <van-icon name="medal" size="18" color="#ffd700" />
          </div>
          <span>各等级生日特权对比</span>
        </div>
      </div>
      
      <div class="level-summary">
        <div
          v-for="(level, index) in levelBirthdayBenefits"
          :key="level.name"
          class="level-summary__item"
          :class="{ 'level-summary__item--current': level.name === currentLevel }"
        >
          <div class="level-summary__icon" :style="{ background: level.gradient }">
            <span class="level-summary__rank">{{ index + 1 }}</span>
          </div>
          <div class="level-summary__info">
            <div class="level-summary__name" :style="{ color: level.color }">{{ level.name }}</div>
            <div class="level-summary__count">
              <van-icon name="gift-o" size="12" color="#999" />
              <span>{{ level.benefits.length }}项专属权益</span>
            </div>
          </div>
          <van-icon name="arrow" size="16" color="#ccc" />
        </div>
      </div>

      <div class="birthday-section__header" style="margin-top: 20px;">
        <div class="birthday-section__title">
          <div class="birthday-section__title-icon" style="background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)">
            <van-icon name="info-o" size="18" color="#667eea" />
          </div>
          <span>各等级权益详情</span>
        </div>
      </div>
      
      <van-collapse v-model="activeCollapse">
        <van-collapse-item
          v-for="(level, index) in levelBirthdayBenefits"
          :key="level.name"
          :name="level.name"
          :title="level.name"
          :value="level.benefits.length + '项权益'"
          :icon="level.name === currentLevel ? 'medal' : ''"
        >
          <div class="level-detail">
            <div class="level-detail__info">
              <div class="level-detail__info-item">
                <van-icon name="medal" size="14" color="#ffd700" />
                <span>会员等级：{{ level.name }}</span>
              </div>
              <div class="level-detail__info-item">
                <van-icon name="gift-o" size="14" color="#f093fb" />
                <span>生日特权数量：{{ level.benefits.length }}项</span>
              </div>
              <div class="level-detail__info-item">
                <van-icon name="chart-trending-o" size="14" color="#667eea" />
                <span>等级排名：第 {{ index + 1 }} 档</span>
              </div>
            </div>
            <div class="level-detail__benefits">
              <div class="level-detail__benefits-title">专属生日特权：</div>
              <div class="level-detail__benefits-list">
                <div
                  v-for="(benefit, idx) in level.benefits"
                  :key="idx"
                  class="level-detail__benefits-item"
                >
                  <van-icon name="checked" size="12" color="#07c160" />
                  <span>{{ benefit }}</span>
                </div>
              </div>
            </div>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>
  </div>
</template>

<script>
import { Icon, Image, Button, Grid, GridItem, Tag, Collapse, CollapseItem, Toast } from 'vant'

export default {
  name: 'MemberBirthdayPrivilege',
  components: {
    [Icon.name]: Icon,
    [Image.name]: Image,
    [Button.name]: Button,
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Tag.name]: Tag,
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem
  },
  data() {
    return {
      currentLevel: '黄金会员',
      userBirthday: '01-15',
      activeCollapse: ['黄金会员'],
      countdown: {
        days: '00',
        hours: '00',
        minutes: '00'
      },
      timer: null,
      selectedPreferences: [],
      userPreferences: [
        { name: '时尚服饰', icon: 'shopping-cart-o' },
        { name: '美妆护肤', icon: 'apps-o' },
        { name: '数码电子', icon: 'phone-o' },
        { name: '家居生活', icon: 'home-o' },
        { name: '运动户外', icon: 'fire' },
        { name: '母婴用品', icon: 'smile-o' }
      ],
      birthdayGifts: [
        {
          id: 1,
          name: '生日积分礼包',
          description: '生日当月购物3倍积分',
          value: '3倍积分',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=birthday%20gift%20box%20gold%20coins%20premium%20celebration&image_size=square',
          claimed: false
        },
        {
          id: 2,
          name: '生日优惠券',
          description: '满299减50元生日专属券',
          value: '¥50',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=coupon%20voucher%20birthday%20celebration%20golden%20yellow&image_size=square',
          claimed: false
        },
        {
          id: 3,
          name: '免邮券礼包',
          description: '生日当月4张免邮券',
          value: '4张免邮券',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=free%20shipping%20icon%20truck%20delivery%20golden%20color&image_size=square',
          claimed: false
        },
        {
          id: 4,
          name: '专属生日礼盒',
          description: '黄金会员专属生日礼盒（需联系客服领取）',
          value: '专属礼盒',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20gift%20box%20golden%20ribbon%20luxury%20packaging&image_size=square',
          claimed: false
        }
      ],
      recommendedProducts: [
        {
          id: 1,
          name: '时尚简约男士商务衬衫',
          description: '2024春季新款修身百搭，纯棉面料',
          currentPrice: 188,
          originalPrice: 259,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
          tags: ['生日特惠', '限时8折']
        },
        {
          id: 2,
          name: '保湿护肤套装',
          description: '补水滋润天然植物精华，温和配方',
          currentPrice: 269,
          originalPrice: 359,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20natural%20plant%20based%20moisturizing%20products&image_size=square',
          tags: ['生日特惠', '买一送一']
        },
        {
          id: 3,
          name: '智能手表',
          description: '多功能运动监测防水长续航',
          currentPrice: 799,
          originalPrice: 999,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=square',
          tags: ['生日特惠', '立减200']
        },
        {
          id: 4,
          name: '运动休闲鞋',
          description: '透气网面男女同款跑步鞋，缓震舒适',
          currentPrice: 359,
          originalPrice: 459,
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
          tags: ['生日特惠', '限时优惠']
        }
      ],
      otherBenefits: [
        {
          id: 1,
          name: '积分翻倍',
          icon: 'gold-coin-o',
          description: '生日当月购物积分翻倍',
          bgColor: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)'
        },
        {
          id: 2,
          name: '专属折扣',
          icon: 'price-tag',
          description: '生日专属额外折扣',
          bgColor: 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)'
        },
        {
          id: 3,
          name: '免邮特权',
          icon: 'logistics',
          description: '生日当月无限免邮',
          bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
        },
        {
          id: 4,
          name: '专属客服',
          icon: 'service-o',
          description: '生日专属客服礼遇',
          bgColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        },
        {
          id: 5,
          name: '极速退款',
          icon: 'replay',
          description: '生日订单极速退款',
          bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
        },
        {
          id: 6,
          name: '新品优先',
          icon: 'new',
          description: '生日新品优先体验',
          bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
        }
      ],
      levelBirthdayBenefits: [
        {
          name: '普通会员',
          color: '#8B4513',
          gradient: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
          benefits: [
            '生日当月购物双倍积分',
            '满99减10元生日优惠券'
          ]
        },
        {
          name: '白银会员',
          color: '#C0C0C0',
          gradient: 'linear-gradient(135deg, #C0C0C0 0%, #DCDCDC 100%)',
          benefits: [
            '生日当月购物2.5倍积分',
            '满199减20元生日优惠券',
            '生日当月2张免邮券'
          ]
        },
        {
          name: '黄金会员',
          color: '#FFD700',
          gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
          benefits: [
            '生日当月购物3倍积分',
            '满299减50元生日优惠券',
            '生日当月4张免邮券',
            '专属生日礼盒'
          ]
        },
        {
          name: '铂金会员',
          color: '#E5E4E2',
          gradient: 'linear-gradient(135deg, #E5E4E2 0%, #C9C0BB 100%)',
          benefits: [
            '生日当月购物4倍积分',
            '满499减100元生日优惠券',
            '生日当月6张免邮券',
            '豪华生日礼盒',
            '专属客服礼遇'
          ]
        },
        {
          name: '钻石会员',
          color: '#B9F2FF',
          gradient: 'linear-gradient(135deg, #B9F2FF 0%, #87CEEB 100%)',
          benefits: [
            '生日当月购物5倍积分',
            '满699减150元生日优惠券',
            '生日当月无限免邮',
            '钻石生日礼盒',
            '专属客服经理服务'
          ]
        },
        {
          name: '皇冠会员',
          color: '#FFD700',
          gradient: 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
          benefits: [
            '生日当月购物10倍积分',
            '满999减200元生日优惠券',
            '生日当月无限免邮',
            '至尊生日礼盒',
            '专属客服经理全天候服务',
            '年度VIP礼盒优先选择权'
          ]
        }
      ]
    }
  },
  computed: {
    isBirthdayMonth() {
      const now = new Date()
      const currentMonth = now.getMonth() + 1
      const birthdayMonth = parseInt(this.userBirthday.split('-')[0])
      return currentMonth === birthdayMonth
    }
  },
  created() {
    if (!this.isBirthdayMonth) {
      this.startCountdown()
    }
  },
  beforeDestroy() {
    if (this.timer) {
      clearInterval(this.timer)
    }
  },
  methods: {
    startCountdown() {
      const updateCountdown = () => {
        const now = new Date()
        const [month, day] = this.userBirthday.split('-').map(Number)

        let targetDate = new Date(now.getFullYear(), month - 1, day, 0, 0, 0)

        if (targetDate <= now) {
          targetDate = new Date(now.getFullYear() + 1, month - 1, day, 0, 0, 0)
        }

        const diff = targetDate - now

        const days = Math.floor(diff / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

        this.countdown = {
          days: String(days).padStart(2, '0'),
          hours: String(hours).padStart(2, '0'),
          minutes: String(minutes).padStart(2, '0')
        }
      }

      updateCountdown()
      this.timer = setInterval(updateCountdown, 60000)
    },
    togglePreference(tag) {
      const index = this.selectedPreferences.indexOf(tag)
      if (index > -1) {
        this.selectedPreferences.splice(index, 1)
      } else {
        this.selectedPreferences.push(tag)
      }
    },
    claimGift(gift) {
      if (!this.isBirthdayMonth) {
        Toast('请在生日当月领取生日礼包')
        return
      }
      if (gift.claimed) {
        Toast('您已领取过此礼包')
        return
      }
      gift.claimed = true
      Toast.success(`成功领取 ${gift.name}！`)
    },
    goToProductDetail(product) {
      this.$router.push(`/product/${product.id}`)
    },
    addToCart(product) {
      Toast.success(`已将 "${product.name}" 加入购物车`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-birthday
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 20px

.birthday-header
  display flex
  align-items center
  padding 20px 16px
  background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)

  &__icon
    width 64px
    height 64px
    border-radius 50%
    background rgba(255, 255, 255, 0.2)
    display flex
    align-items center
    justify-content center

  &__info
    margin-left 16px
    flex 1

  &__title
    font-size 20px
    font-weight 700
    color white
    margin-bottom 4px

  &__desc
    font-size 12px
    color rgba(255, 255, 255, 0.9)

.birthday-countdown
  background linear-gradient(135deg, #fce7f3 0%, #fbcfe8 100%)
  padding 20px 16px
  text-align center

  &__title
    display flex
    align-items center
    justify-content center
    gap 10px
    font-size 16px
    font-weight 600
    color #333
    margin-bottom 16px

  &__title-icon
    width 36px
    height 36px
    border-radius 10px
    display flex
    align-items center
    justify-content center

  &__timer
    display flex
    align-items center
    justify-content center
    gap 12px

  &__item
    display flex
    flex-direction column
    align-items center

  &__number
    width 56px
    height 56px
    background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
    border-radius 12px
    display flex
    align-items center
    justify-content center
    font-size 28px
    font-weight 700
    color white

  &__label
    font-size 12px
    color #999
    margin-top 8px

  &__date
    font-size 12px
    color #999
    margin-top 16px

.birthday-banner
  background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
  padding 20px 16px

  &__content
    display flex
    align-items center

  &__icon
    width 80px
    height 80px
    border-radius 50%
    background rgba(255, 255, 255, 0.2)
    display flex
    align-items center
    justify-content center

  &__text
    margin-left 16px
    flex 1

  &__title
    font-size 24px
    font-weight 700
    color white
    margin-bottom 8px

  &__desc
    font-size 13px
    color rgba(255, 255, 255, 0.95)
    line-height 1.6

.birthday-section
  background white
  margin 12px
  border-radius 16px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition box-shadow 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.1)

  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 16px

  &__title
    display flex
    align-items center
    gap 10px
    font-size 15px
    font-weight 700
    color #333
    position relative
    padding-left 12px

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

  &__title-icon
    width 36px
    height 36px
    border-radius 10px
    display flex
    align-items center
    justify-content center

  &__more
    font-size 11px
    color #999

.birthday-gifts
  display flex
  flex-direction column
  gap 12px

.birthday-gift-card
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &--claimed
    opacity 0.6

  &:hover
    transform translateX(4px)
    box-shadow 0 4px 12px rgba(240, 147, 251, 0.1)

  &__image
    width 72px
    height 72px
    border-radius 12px
    overflow hidden
    flex-shrink 0

    >>>.van-image
      width 100%
      height 100%

  &__info
    flex 1
    margin-left 12px
    display flex
    flex-direction column
    justify-content center

  &__name
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 11px
    color #999
    margin-bottom 4px

  &__value
    font-size 14px
    font-weight 700
    color #ff6b6b

  &__btn
    background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
    border none
    margin-left 8px

  &__claimed
    display flex
    align-items center
    gap 4px
    font-size 14px
    color #07c160
    font-weight 500

  &__pending
    font-size 12px
    color #999

.preference-tags
  display flex
  flex-wrap wrap
  gap 8px
  margin-bottom 16px

.preference-tag
  display flex
  align-items center
  gap 6px
  padding 8px 14px
  background #f8f9fa
  border-radius 20px
  font-size 13px
  color #667eea
  cursor pointer
  transition all 0.3s ease

  &:hover
    background #f0f4ff

  &--active
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    color white

.preference-products
  display flex
  flex-direction column
  gap 12px

.preference-product-card
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px
  cursor pointer
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &:hover
    box-shadow 0 4px 16px rgba(240, 147, 251, 0.15)
    transform translateY(-2px)

  &__image
    width 100px
    height 100px
    border-radius 12px
    overflow hidden
    position relative
    flex-shrink 0

    >>>.van-image
      width 100%
      height 100%

  &__tag
    position absolute
    bottom 4px
    right 4px
    display flex
    align-items center
    gap 2px
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    color white
    font-size 10px
    font-weight 600
    padding 2px 6px
    border-radius 4px

  &__info
    flex 1
    margin-left 12px
    display flex
    flex-direction column
    justify-content center

  &__name
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px
    overflow hidden
    text-overflow ellipsis
    display -webkit-box
    -webkit-line-clamp 1
    -webkit-box-orient vertical

  &__desc
    font-size 11px
    color #999
    margin-bottom 8px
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

  &__price-birthday
    font-size 10px
    color white
    background linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
    padding 2px 6px
    border-radius 4px

  &__tags
    display flex
    gap 4px

  &__btn
    background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
    border none
    margin-left 8px

.birthday-benefits-grid
  >>>.van-grid-item__content
    padding 8px 4px

  >>>.van-grid-item__content::after
    border-width 0

.birthday-benefit
  display flex
  flex-direction column
  align-items center

  &__icon
    width 52px
    height 52px
    border-radius 50%
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    transition all 0.3s ease

    &:hover
      transform scale(1.1)

  &__name
    font-size 12px
    font-weight 600
    color #333
    margin-bottom 2px

  &__desc
    font-size 10px
    color #999

.level-summary
  display flex
  flex-direction column
  gap 8px

.level-summary__item
  display flex
  align-items center
  padding 12px
  background #f8f9fa
  border-radius 12px
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  cursor pointer

  &--current
    background linear-gradient(135deg, #fffdf0 0%, #fffde7 100%)
    box-shadow 0 4px 16px rgba(255, 215, 0, 0.25)
    border 2px solid #FFD700

    &:hover
      box-shadow 0 6px 20px rgba(255, 215, 0, 0.35)

  &:hover
    transform translateX(4px)
    box-shadow 0 4px 12px rgba(102, 126, 234, 0.1)

  &__icon
    width 40px
    height 40px
    border-radius 50%
    display flex
    align-items center
    justify-content center
    flex-shrink 0
    box-shadow 0 2px 8px rgba(0, 0, 0, 0.1)

    .level-summary__item--current &
      box-shadow 0 4px 12px rgba(255, 215, 0, 0.3)

  &__rank
    font-size 18px
    font-weight 700
    color white

  &__info
    flex 1
    margin-left 12px

  &__name
    font-size 15px
    font-weight 700
    margin-bottom 2px

  &__count
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999

.level-detail
  padding 8px 0

  &__info
    margin-bottom 12px
    padding 12px
    background #f8f9fa
    border-radius 10px

  &__info-item
    display flex
    align-items center
    gap 8px
    font-size 13px
    color #666
    margin-bottom 8px

    &:last-child
      margin-bottom 0

  &__benefits
    padding 0 4px

  &__benefits-title
    font-size 13px
    font-weight 600
    color #333
    margin-bottom 8px

  &__benefits-list
    display flex
    flex-wrap wrap
    gap 8px

  &__benefits-item
    display flex
    align-items center
    gap 6px
    font-size 12px
    color #666
    background #f0f9ff
    padding 6px 10px
    border-radius 8px
</style>
