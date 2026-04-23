<template>
  <div class="member-new-product">
    <van-nav-bar
      title="新品优先"
      left-arrow
      class="new-product-nav-bar"
      @click-left="onClickLeft"
    />

    <div class="new-product-banner">
      <div class="new-product-banner__content">
        <div class="new-product-banner__icon">
          <van-icon name="new" size="40" color="white" />
        </div>
        <div class="new-product-banner__text">
          <div class="new-product-banner__title">新品优先权益</div>
          <div class="new-product-banner__desc">
            高等级会员可提前预约或购买新品，快人一步体验最新商品
          </div>
        </div>
      </div>
    </div>

    <div class="new-product-level-card">
      <div class="new-product-level-card__header">
        <div class="new-product-level-card__current">
          <div class="new-product-level-card__icon">
            <van-icon name="medal" size="20" color="#ffd700" />
          </div>
          <span class="new-product-level-card__label">当前等级</span>
          <span class="new-product-level-card__level">{{ currentLevel }}</span>
        </div>
        <div class="new-product-level-card__priority">
          <span class="new-product-level-card__priority-label">优先购买权限</span>
          <span class="new-product-level-card__priority-value">{{ currentPriority }}</span>
        </div>
      </div>
      <div class="new-product-level-card__rules">
        <van-icon name="info-o" size="14" color="#667eea" />
        <span>会员等级越高，可优先购买的新品越多，提前时间越长</span>
      </div>
    </div>

    <div class="new-product-tabs-card">
      <van-tabs v-model="activeTab" color="#a8edea">
        <van-tab title="即将发售">
          <div class="new-product-list">
            <div
              v-for="product in upcomingProducts"
              :key="product.id"
              class="new-product-item"
            >
              <div class="new-product-item__image">
                <van-image :src="product.image" round fit="cover" />
                <div class="new-product-item__tags">
                  <span
                    v-for="(tag, index) in product.tags"
                    :key="index"
                    class="new-product-item__tag"
                    :class="tag.toLowerCase()"
                  >
                    {{ tag }}
                  </span>
                </div>
              </div>
              <div class="new-product-item__info">
                <div class="new-product-item__name">{{ product.name }}</div>
                <div class="new-product-item__desc">{{ product.description }}</div>
                <div class="new-product-item__meta">
                  <div class="new-product-item__price">
                    <span class="new-product-item__price-current">¥{{ product.price }}</span>
                    <span class="new-product-item__price-original">¥{{ product.originalPrice }}</span>
                  </div>
                  <div class="new-product-item__date">
                    <van-icon name="clock" size="12" color="#999" />
                    <span>{{ product.releaseDate }}</span>
                  </div>
                </div>
              </div>
              <div class="new-product-item__action">
                <div v-if="!canAccessProduct(product)" class="new-product-item__priority">
                  <van-icon name="lock" size="14" color="#999" />
                  <span>需{{ product.priorityLevel }}及以上</span>
                </div>
                <van-button
                  v-else-if="product.status === '预售中'"
                  type="warning"
                  size="small"
                  @click="preOrderProduct(product)"
                >
                  立即预约
                </van-button>
                <van-button
                  v-else-if="product.status === '预约中'"
                  type="primary"
                  size="small"
                  @click="subscribeProduct(product)"
                >
                  预约提醒
                </van-button>
                <van-button
                  v-else
                  type="default"
                  size="small"
                  plain
                >
                  {{ product.status }}
                </van-button>
              </div>
            </div>
          </div>
        </van-tab>

        <van-tab title="已优先购买">
          <div class="new-product-list">
            <div
              v-for="product in purchasedProducts"
              :key="product.id"
              class="new-product-item"
            >
              <div class="new-product-item__image">
                <van-image :src="product.image" round fit="cover" />
                <div class="new-product-item__tags">
                  <span class="new-product-item__tag purchased">已购买</span>
                </div>
              </div>
              <div class="new-product-item__info">
                <div class="new-product-item__name">{{ product.name }}</div>
                <div class="new-product-item__desc">{{ product.description }}</div>
                <div class="new-product-item__meta">
                  <div class="new-product-item__price">
                    <span class="new-product-item__price-current">¥{{ product.price }}</span>
                  </div>
                  <div class="new-product-item__date">
                    <van-icon name="success" size="12" color="#07c160" />
                    <span>优先购买成功</span>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="purchasedProducts.length === 0" class="new-product-empty">
              <van-icon name="new" size="48" color="#ddd" />
              <span>暂无已优先购买的商品</span>
            </div>
          </div>
        </van-tab>
      </van-tabs>
    </div>

    <div class="new-product-priority-card">
      <div class="new-product-priority-card__header">
        <van-icon name="upgrade" size="18" color="#a8edea" />
        <span>各等级优先权限</span>
      </div>
      <van-collapse v-model="activeCollapse">
        <van-collapse-item
          v-for="level in priorityLevels"
          :key="level.id"
          :name="level.id"
          :title="level.name"
          :value="level.priority"
          :icon="level.isCurrent ? 'medal' : ''"
        >
          <div class="new-product-priority-detail">
            <div class="new-product-priority-detail__item">
              <van-icon name="checked" size="14" color="#07c160" />
              <span>提前{{ level.advanceDays }}天预约新品</span>
            </div>
            <div class="new-product-priority-detail__item">
              <van-icon name="checked" size="14" color="#07c160" />
              <span>优先购买{{ level.productLevel }}新品</span>
            </div>
            <div v-if="level.hasExclusive" class="new-product-priority-detail__item">
              <van-icon name="checked" size="14" color="#07c160" />
              <span>会员专属限量新品购买权</span>
            </div>
            <div v-if="level.hasEarlyAccess" class="new-product-priority-detail__item">
              <van-icon name="checked" size="14" color="#07c160" />
              <span>新品内测体验资格</span>
            </div>
          </div>
        </van-collapse-item>
      </van-collapse>
    </div>
  </div>
</template>

<script>
import { NavBar, Icon, Button, Image, Tabs, Tab, Collapse, CollapseItem, Toast } from 'vant'
import { mockNewProducts, mockMemberLevels } from '@/data/mock'

export default {
  name: 'MemberNewProduct',
  components: {
    [NavBar.name]: NavBar,
    [Icon.name]: Icon,
    [Button.name]: Button,
    [Image.name]: Image,
    [Tabs.name]: Tabs,
    [Tab.name]: Tab,
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem
  },
  data() {
    return {
      currentLevel: '黄金会员',
      activeTab: 0,
      activeCollapse: [],
      products: []
    }
  },
  computed: {
    currentPriority() {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      if (currentIndex >= 5) return '全部新品'
      if (currentIndex >= 3) return '大部分新品'
      if (currentIndex >= 1) return '部分新品'
      return '基础新品'
    },
    upcomingProducts() {
      return this.products.filter(p => p.status !== '已发售' || !p.purchased)
    },
    purchasedProducts() {
      return this.products.filter(p => p.purchased)
    },
    priorityLevels() {
      const priorityConfig = [
        { advanceDays: 1, productLevel: '普通款', hasExclusive: false, hasEarlyAccess: false },
        { advanceDays: 2, productLevel: '热门款', hasExclusive: false, hasEarlyAccess: false },
        { advanceDays: 3, productLevel: '限量款', hasExclusive: false, hasEarlyAccess: false },
        { advanceDays: 5, productLevel: '高端款', hasExclusive: true, hasEarlyAccess: false },
        { advanceDays: 7, productLevel: '旗舰款', hasExclusive: true, hasEarlyAccess: true },
        { advanceDays: 10, productLevel: '全部', hasExclusive: true, hasEarlyAccess: true }
      ]

      return mockMemberLevels.map((level, index) => ({
        id: level.id,
        name: level.name,
        isCurrent: level.name === this.currentLevel,
        priority: `提前${priorityConfig[index].advanceDays}天`,
        ...priorityConfig[index]
      }))
    }
  },
  watch: {
    currentLevel: {
      immediate: true,
      handler() {
        this.products = JSON.parse(JSON.stringify(mockNewProducts))
        this.products.forEach((p, index) => {
          if (index < 2) {
            p.purchased = Math.random() > 0.5
          } else {
            p.purchased = false
          }
        })
      }
    }
  },
  methods: {
    onClickLeft() {
      this.$router.go(-1)
    },
    canAccessProduct(product) {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      const requiredIndex = levelOrder.indexOf(product.priorityLevel)
      return currentIndex >= requiredIndex
    },
    preOrderProduct(product) {
      if (!this.canAccessProduct(product)) {
        Toast(`需要${product.priorityLevel}及以上才能预约此商品`)
        return
      }
      Toast.success(`已成功预约 ${product.name}，开售时将第一时间通知您！`)
    },
    subscribeProduct(product) {
      if (!this.canAccessProduct(product)) {
        Toast(`需要${product.priorityLevel}及以上才能预约提醒`)
        return
      }
      Toast.success(`已设置开售提醒，${product.releaseDate} 将第一时间通知您！`)
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-new-product
  min-height 100vh
  background-color #f5f5f5
  padding-bottom 20px

.new-product-nav-bar
  background linear-gradient(90deg, #a8edea 0%, #fed6e3 100%)

  >>>.van-nav-bar__title
    color #333
    font-weight 600

  >>>.van-icon-arrow-left
    color #333

.new-product-banner
  background linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)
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
    font-size 18px
    font-weight 700
    color #333
    margin-bottom 6px

  &__desc
    font-size 12px
    color #666
    line-height 1.5

.new-product-level-card
  background white
  margin 12px
  border-radius 16px
  padding 16px

  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 12px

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

  &__priority
    display flex
    flex-direction column
    align-items flex-end

  &__priority-label
    font-size 11px
    color #999

  &__priority-value
    font-size 14px
    font-weight 600
    color #a8edea

  &__rules
    display flex
    align-items flex-start
    gap 6px
    padding 12px
    background #f8f9fa
    border-radius 8px
    font-size 12px
    color #666
    line-height 1.5

.new-product-tabs-card
  background white
  margin 12px
  border-radius 16px
  overflow hidden

.new-product-list
  padding 12px

.new-product-item
  display flex
  padding 12px
  background #f8f9fa
  border-radius 12px
  margin-bottom 12px

  &:last-child
    margin-bottom 0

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

  &__tags
    position absolute
    top 6px
    left 6px
    display flex
    gap 4px

  &__tag
    font-size 10px
    padding 2px 6px
    border-radius 4px
    color white
    font-weight 500

    &.首发
      background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)

    &.限量
      background linear-gradient(135deg, #a55eea 0%, #8854d0 100%)

    &.预约
      background linear-gradient(135deg, #54a0ff 0%, #2e86de 100%)

    &.热销
      background linear-gradient(135deg, #ff9f43 0%, #ee5a24 100%)

    &.purchased
      background linear-gradient(135deg, #07c160 0%, #059669 100%)

  &__info
    flex 1
    margin-left 12px
    display flex
    flex-direction column
    justify-content space-between

  &__name
    font-size 14px
    font-weight 600
    color #333
    line-height 1.4
    overflow hidden
    text-overflow ellipsis
    display -webkit-box
    -webkit-line-clamp 2
    -webkit-box-orient vertical

  &__desc
    font-size 11px
    color #999
    line-height 1.4
    margin-top 4px
    overflow hidden
    text-overflow ellipsis
    display -webkit-box
    -webkit-line-clamp 1
    -webkit-box-orient vertical

  &__meta
    display flex
    justify-content space-between
    align-items center
    margin-top 8px

  &__price
    display flex
    align-items baseline
    gap 6px

  &__price-current
    font-size 16px
    font-weight 700
    color #ff6b6b

  &__price-original
    font-size 12px
    color #999
    text-decoration line-through

  &__date
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999

  &__action
    margin-left 12px
    display flex
    flex-direction column
    justify-content center
    align-items flex-end
    flex-shrink 0

  &__priority
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999
    padding 6px 10px
    background #f0f0f0
    border-radius 8px

.new-product-empty
  display flex
  flex-direction column
  align-items center
  justify-content center
  padding 40px 20px
  color #999
  font-size 14px
  gap 12px

.new-product-priority-card
  background white
  margin 12px
  border-radius 16px
  overflow hidden

  &__header
    display flex
    align-items center
    gap 8px
    padding 16px
    font-size 14px
    font-weight 600
    color #333
    border-bottom 1px solid #f0f0f0

.new-product-priority-detail
  display flex
  flex-direction column
  gap 12px
  padding 8px 0

  &__item
    display flex
    align-items center
    gap 8px
    font-size 13px
    color #666
</style>
