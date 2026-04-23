<template>
  <div class="member-price">
    <div class="price-header">
      <div class="price-header__icon">
        <van-icon name="shopping-cart-o" size="40" color="#667eea" />
      </div>
      <div class="price-header__info">
        <div class="price-header__title">会员专享价</div>
        <div class="price-header__desc">当前等级：{{ currentLevel }} | 专属折扣：{{ currentDiscount }}</div>
      </div>
    </div>

    <div class="price-tabs">
      <van-tabs v-model="activeTab" :sticky="true" :offset-top="0">
        <van-tab title="会员价商品">
          <div class="price-section">
            <div class="price-section__header">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)">
                  <van-icon name="price-tag" size="18" color="#ff6b6b" />
                </div>
                <span>会员专属折扣价</span>
              </div>
              <div class="price-section__filter">
                <van-dropdown-menu>
                  <van-dropdown-item v-model="sortType" :options="sortOptions" />
                </van-dropdown-menu>
              </div>
            </div>
            <div class="price-products">
              <div
                v-for="product in memberPriceProducts"
                :key="product.id"
                class="price-product-card"
                @click="goToProductDetail(product)"
              >
                <div class="price-product-card__image">
                  <van-image :src="product.image" round fit="cover" />
                  <div v-if="product.tag" class="price-product-card__tag">{{ product.tag }}</div>
                </div>
                <div class="price-product-card__info">
                  <div class="price-product-card__name">{{ product.name }}</div>
                  <div class="price-product-card__desc">{{ product.description }}</div>
                  <div class="price-product-card__price">
                    <div class="price-product-card__price-current">
                      <span class="price-product-card__price-label">会员价</span>
                      <span class="price-product-card__price-value">¥{{ product.memberPrice }}</span>
                    </div>
                    <div class="price-product-card__price-original">
                      <span class="price-product-card__price-label">原价</span>
                      <span class="price-product-card__price-value">¥{{ product.originalPrice }}</span>
                      <span class="price-product-card__price-discount">{{ product.discount }}折</span>
                    </div>
                  </div>
                  <div class="price-product-card__sales">
                    <span>已售{{ product.sales }}件</span>
                    <span>|</span>
                    <span>库存{{ product.inventory }}件</span>
                  </div>
                </div>
                <van-button
                  type="primary"
                  size="small"
                  class="price-product-card__btn"
                  @click.stop="addToCart(product)"
                >
                  加入购物车
                </van-button>
              </div>
            </div>
          </div>
        </van-tab>

        <van-tab title="提前购买">
          <div class="price-section">
            <div class="price-section__header">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #fffacd 0%, #ffd700 100%)">
                  <van-icon name="new" size="18" color="#ffd700" />
                </div>
                <span>会员提前购</span>
              </div>
              <div class="price-section__desc">会员专享，快人一步购买新品</div>
            </div>

            <div class="early-purchase-info">
              <div class="early-purchase-info__icon">
                <van-icon name="clock-o" size="48" color="#667eea" />
              </div>
              <div class="early-purchase-info__text">
                <div class="early-purchase-info__title">您的提前购权益</div>
                <div class="early-purchase-info__desc">
                  作为{{ currentLevel }}，您可享受
                  <span class="early-purchase-info__highlight">{{ earlyPurchaseHours }}</span>
                  小时提前购买权
                </div>
                <div class="early-purchase-info__tip">
                  新品发售时，您可以比普通会员提前{{ earlyPurchaseHours }}小时购买
                </div>
              </div>
            </div>

            <div class="price-section__header" style="margin-top: 20px;">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #ffe0e0 0%, #ffb3b3 100%)">
                  <van-icon name="fire" size="18" color="#ff6b6b" />
                </div>
                <span>即将发售</span>
              </div>
              <van-tag type="danger" round size="mini">
                会员专享
              </van-tag>
            </div>
            <div class="early-purchase-products">
              <div
                v-for="product in earlyPurchaseProducts"
                :key="product.id"
                class="early-purchase-card"
              >
                <div class="early-purchase-card__image">
                  <van-image :src="product.image" round fit="cover" />
                  <div class="early-purchase-card__status" :class="product.status">{{ product.status }}</div>
                </div>
                <div class="early-purchase-card__info">
                  <div class="early-purchase-card__name">{{ product.name }}</div>
                  <div class="early-purchase-card__desc">{{ product.description }}</div>
                  <div class="early-purchase-card__tags">
                    <van-tag
                      v-for="tag in product.tags"
                      :key="tag"
                      type="primary"
                      size="mini"
                      plain
                    >
                      {{ tag }}
                    </van-tag>
                  </div>
                  <div class="early-purchase-card__price">
                    <span class="early-purchase-card__price-current">¥{{ product.price }}</span>
                    <span class="early-purchase-card__price-original">¥{{ product.originalPrice }}</span>
                  </div>
                  <div class="early-purchase-card__time">
                    <van-icon name="clock-o" size="12" color="#999" />
                    <span>发售时间：{{ product.releaseDate }}</span>
                  </div>
                  <div class="early-purchase-card__priority">
                    <van-icon name="medal" size="12" color="#ffd700" />
                    <span>{{ product.priorityLevel }}及以上可提前{{ earlyPurchaseHours }}小时购买</span>
                  </div>
                </div>
                <van-button
                  v-if="canPurchaseEarly(product)"
                  type="primary"
                  size="small"
                  class="early-purchase-card__btn"
                  :class="{ 'early-purchase-card__btn--available': isAvailableNow(product) }"
                  @click="purchaseEarly(product)"
                >
                  {{ isAvailableNow(product) ? '立即购买' : '预约提醒' }}
                </van-button>
                <van-button
                  v-else
                  type="default"
                  size="small"
                  class="early-purchase-card__btn early-purchase-card__btn--locked"
                  disabled
                >
                  需{{ product.priorityLevel }}
                </van-button>
              </div>
            </div>
          </div>
        </van-tab>

        <van-tab title="等级权益">
          <div class="price-section">
            <div class="price-section__header">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #fffacd 0%, #ffd700 100%)">
                  <van-icon name="medal" size="18" color="#ffd700" />
                </div>
                <span>各等级折扣对比</span>
              </div>
            </div>
            
            <div class="level-summary">
              <div
                v-for="(level, index) in levelDiscounts"
                :key="level.name"
                class="level-summary__item"
                :class="{ 'level-summary__item--current': level.name === currentLevel }"
              >
                <div class="level-summary__icon" :style="{ background: level.gradient }">
                  <span class="level-summary__rank">{{ index + 1 }}</span>
                </div>
                <div class="level-summary__info">
                  <div class="level-summary__name" :style="{ color: level.color }">{{ level.name }}</div>
                  <div class="level-summary__growth">
                    成长值：{{ level.minGrowth }}{{ level.maxGrowth === 999999 ? '+∞' : '-' + level.maxGrowth }}
                  </div>
                </div>
                <div class="level-summary__discount">
                  <span class="level-summary__discount-value">{{ level.discount }}</span>
                  <span class="level-summary__discount-label">专属折扣</span>
                </div>
              </div>
            </div>

            <div class="price-section__header" style="margin-top: 20px;">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)">
                  <van-icon name="info-o" size="18" color="#667eea" />
                </div>
                <span>各等级权益详情</span>
              </div>
            </div>
            
            <van-collapse v-model="activeCollapse">
              <van-collapse-item
                v-for="(level, index) in levelDiscounts"
                :key="level.name"
                :name="level.name"
                :title="level.name"
                :value="level.discount"
                :icon="level.name === currentLevel ? 'medal' : ''"
              >
                <div class="level-detail">
                  <div class="level-detail__info">
                    <div class="level-detail__info-item">
                      <van-icon name="growth" size="14" color="#667eea" />
                      <span>成长值范围：{{ level.minGrowth }}{{ level.maxGrowth === 999999 ? ' ~ +∞' : ' ~ ' + level.maxGrowth }}</span>
                    </div>
                    <div class="level-detail__info-item">
                      <van-icon name="price-tag" size="14" color="#ff6b6b" />
                      <span>购物折扣：{{ level.discount }}</span>
                    </div>
                    <div class="level-detail__info-item">
                      <van-icon name="clock-o" size="14" color="#ffd700" />
                      <span>提前购买：{{ getAdvanceHours(level.name) }}小时</span>
                    </div>
                  </div>
                  <div class="level-detail__benefits">
                    <div class="level-detail__benefits-title">专属权益：</div>
                    <div class="level-detail__benefits-list">
                      <div
                        v-for="(benefit, idx) in getLevelBenefits(level.name)"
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

            <div class="price-section__header" style="margin-top: 20px;">
              <div class="price-section__title">
                <div class="price-section__title-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                  <van-icon name="chart-trending-o" size="18" color="white" />
                </div>
                <span>升级省钱攻略</span>
              </div>
            </div>
            <div class="upgrade-guide">
              <div class="upgrade-guide__item">
                <div class="upgrade-guide__icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
                  <van-icon name="shopping-cart-o" size="24" color="white" />
                </div>
                <div class="upgrade-guide__info">
                  <div class="upgrade-guide__title">多购物</div>
                  <div class="upgrade-guide__desc">每消费1元获得1成长值，等级越高折扣越大</div>
                </div>
              </div>
              <div class="upgrade-guide__item">
                <div class="upgrade-guide__icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)">
                  <van-icon name="calendar" size="24" color="white" />
                </div>
                <div class="upgrade-guide__info">
                  <div class="upgrade-guide__title">每日签到</div>
                  <div class="upgrade-guide__desc">每日签到获得5成长值，连续签到有额外奖励</div>
                </div>
              </div>
              <div class="upgrade-guide__item">
                <div class="upgrade-guide__icon" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%)">
                  <van-icon name="comment-o" size="24" color="white" />
                </div>
                <div class="upgrade-guide__info">
                  <div class="upgrade-guide__title">评价商品</div>
                  <div class="upgrade-guide__desc">对已购买商品进行评价可获得10-20成长值</div>
                </div>
              </div>
            </div>
          </div>
        </van-tab>
      </van-tabs>
    </div>
  </div>
</template>

<script>
import { Icon, Image, Button, Tabs, Tab, Tag, DropdownMenu, DropdownItem, Collapse, CollapseItem, Toast } from 'vant'

export default {
  name: 'MemberPrice',
  components: {
    [Icon.name]: Icon,
    [Image.name]: Image,
    [Button.name]: Button,
    [Tabs.name]: Tabs,
    [Tab.name]: Tab,
    [Tag.name]: Tag,
    [DropdownMenu.name]: DropdownMenu,
    [DropdownItem.name]: DropdownItem,
    [Collapse.name]: Collapse,
    [CollapseItem.name]: CollapseItem
  },
  data() {
    return {
      currentLevel: '黄金会员',
      activeTab: 0,
      activeCollapse: ['黄金会员'],
      sortType: 0,
      sortOptions: [
        { text: '综合排序', value: 0 },
        { text: '价格从低到高', value: 1 },
        { text: '价格从高到低', value: 2 },
        { text: '销量优先', value: 3 }
      ],
      memberPriceProducts: [
        {
          id: 1,
          name: '时尚简约男士商务衬衫',
          description: '2024春季新款修身百搭，纯棉面料',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20men%20business%20shirt%20white%20cotton%20professional%20look&image_size=square',
          originalPrice: 259,
          memberPrice: 188,
          discount: 7.3,
          sales: 2580,
          inventory: 100,
          tag: '热卖'
        },
        {
          id: 2,
          name: '韩版潮流女士连衣裙',
          description: '气质优雅修身显瘦中长款，雪纺面料',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20women%20dress%20korean%20fashion%20pastel%20color&image_size=square',
          originalPrice: 399,
          memberPrice: 299,
          discount: 7.5,
          sales: 1890,
          inventory: 50,
          tag: '新品'
        },
        {
          id: 3,
          name: '运动休闲鞋',
          description: '透气网面男女同款跑步鞋，缓震舒适',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20sports%20sneakers%20white%20athletic%20shoes%20design&image_size=square',
          originalPrice: 459,
          memberPrice: 359,
          discount: 7.8,
          sales: 3560,
          inventory: 200,
          tag: '爆款'
        },
        {
          id: 4,
          name: '智能手表',
          description: '多功能运动监测防水长续航',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartwatch%20modern%20design%20fitness%20tracker%20black&image_size=square',
          originalPrice: 999,
          memberPrice: 799,
          discount: 8.0,
          sales: 980,
          inventory: 150,
          tag: '限量'
        },
        {
          id: 5,
          name: '保湿护肤套装',
          description: '补水滋润天然植物精华，温和配方',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20set%20natural%20plant%20based%20moisturizing%20products&image_size=square',
          originalPrice: 359,
          memberPrice: 269,
          discount: 7.5,
          sales: 5680,
          inventory: 300,
          tag: '热销'
        },
        {
          id: 6,
          name: '真皮单肩斜挎女包',
          description: '时尚轻奢大容量手提包，头层牛皮',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20leather%20handbag%20women%20fashion%20elegant%20design&image_size=square',
          originalPrice: 699,
          memberPrice: 529,
          discount: 7.6,
          sales: 1230,
          inventory: 80,
          tag: '精品'
        }
      ],
      earlyPurchaseProducts: [
        {
          id: 101,
          name: '高端智能手表 Pro',
          description: '最新旗舰智能手表，支持心率监测、血氧检测、GPS定位',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=premium%20smartwatch%20black%20sleek%20modern%20design&image_size=square',
          price: 1299,
          originalPrice: 1599,
          releaseDate: '2026-04-25 10:00',
          priorityLevel: '黄金会员',
          status: '预售中',
          tags: ['首发', '限量', '旗舰']
        },
        {
          id: 102,
          name: '无线降噪耳机 Ultra',
          description: '主动降噪技术，Hi-Fi音质，40小时超长续航',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wireless%20headphones%20noise%20cancelling%20premium%20white&image_size=square',
          price: 899,
          originalPrice: 1199,
          releaseDate: '2026-04-27 10:00',
          priorityLevel: '白银会员',
          status: '即将发售',
          tags: ['首发', '降噪']
        },
        {
          id: 103,
          name: '轻薄笔记本 Air',
          description: '13.3英寸超轻薄本，全金属机身，18小时续航',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=thin%20laptop%20silver%20modern%20sleek%20design&image_size=square',
          price: 4999,
          originalPrice: 5999,
          releaseDate: '2026-04-30 10:00',
          priorityLevel: '铂金会员',
          status: '预约中',
          tags: ['首发', '限量', '预约']
        },
        {
          id: 104,
          name: '智能家居套装',
          description: '包含智能音箱、智能灯泡、智能门锁三件套',
          image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20home%20devices%20speaker%20light%20lock%20modern&image_size=square',
          price: 1299,
          originalPrice: 1599,
          releaseDate: '2026-04-23 10:00',
          priorityLevel: '普通会员',
          status: '已发售',
          tags: ['热销']
        }
      ],
      levelDiscounts: [
        {
          name: '普通会员',
          color: '#8B4513',
          gradient: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)',
          minGrowth: 0,
          maxGrowth: 99,
          discount: '9.8折'
        },
        {
          name: '白银会员',
          color: '#C0C0C0',
          gradient: 'linear-gradient(135deg, #C0C0C0 0%, #DCDCDC 100%)',
          minGrowth: 100,
          maxGrowth: 499,
          discount: '9.5折'
        },
        {
          name: '黄金会员',
          color: '#FFD700',
          gradient: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
          minGrowth: 500,
          maxGrowth: 1999,
          discount: '9折'
        },
        {
          name: '铂金会员',
          color: '#E5E4E2',
          gradient: 'linear-gradient(135deg, #E5E4E2 0%, #C9C0BB 100%)',
          minGrowth: 2000,
          maxGrowth: 4999,
          discount: '8.7折'
        },
        {
          name: '钻石会员',
          color: '#B9F2FF',
          gradient: 'linear-gradient(135deg, #B9F2FF 0%, #87CEEB 100%)',
          minGrowth: 5000,
          maxGrowth: 9999,
          discount: '8.5折'
        },
        {
          name: '皇冠会员',
          color: '#FFD700',
          gradient: 'linear-gradient(135deg, #FFD700 0%, #FF8C00 100%)',
          minGrowth: 10000,
          maxGrowth: 999999,
          discount: '8折'
        }
      ]
    }
  },
  computed: {
    currentDiscount() {
      const discounts = {
        '普通会员': '9.8折',
        '白银会员': '9.5折',
        '黄金会员': '9折',
        '铂金会员': '8.7折',
        '钻石会员': '8.5折',
        '皇冠会员': '8折'
      }
      return discounts[this.currentLevel] || '9.8折'
    },
    earlyPurchaseHours() {
      const hours = {
        '普通会员': 0,
        '白银会员': 2,
        '黄金会员': 6,
        '铂金会员': 12,
        '钻石会员': 24,
        '皇冠会员': 48
      }
      return hours[this.currentLevel] || 0
    }
  },
  methods: {
    getAdvanceHours(levelName) {
      const hours = {
        '普通会员': 0,
        '白银会员': 2,
        '黄金会员': 6,
        '铂金会员': 12,
        '钻石会员': 24,
        '皇冠会员': 48
      }
      return hours[levelName] || 0
    },
    getLevelBenefits(levelName) {
      const benefits = {
        '普通会员': [
          '基础购物折扣9.8折',
          '每日签到获得5成长值',
          '评价商品获得10成长值',
          '基础客服服务'
        ],
        '白银会员': [
          '购物折扣9.5折',
          '每日签到获得8成长值',
          '评价商品获得15成长值',
          '连续签到额外奖励',
          '提前2小时购买新品'
        ],
        '黄金会员': [
          '购物折扣9折',
          '每日签到获得10成长值',
          '评价商品获得20成长值',
          '生日礼包权益',
          '提前6小时购买新品',
          '优先客服通道'
        ],
        '铂金会员': [
          '购物折扣8.7折',
          '每日签到获得12成长值',
          '评价商品获得25成长值',
          '豪华生日礼包',
          '提前12小时购买新品',
          '专属客服经理',
          '会员专属限量新品'
        ],
        '钻石会员': [
          '购物折扣8.5折',
          '每日签到获得15成长值',
          '评价商品获得30成长值',
          '钻石生日礼盒',
          '提前24小时购买新品',
          '专属客服经理全天候服务',
          '新品内测体验资格',
          '年度VIP礼盒'
        ],
        '皇冠会员': [
          '购物折扣8折',
          '每日签到获得20成长值',
          '评价商品获得50成长值',
          '至尊生日礼盒',
          '提前48小时购买新品',
          '专属客服经理24小时服务',
          '优先新品内测资格',
          '年度VIP礼盒优先选择权',
          '专属定制礼品',
          '邀请参加线下活动'
        ]
      }
      return benefits[levelName] || []
    },
    canPurchaseEarly(product) {
      const levelOrder = ['普通会员', '白银会员', '黄金会员', '铂金会员', '钻石会员', '皇冠会员']
      const currentIndex = levelOrder.indexOf(this.currentLevel)
      const requiredIndex = levelOrder.indexOf(product.priorityLevel)
      return currentIndex >= requiredIndex
    },
    isAvailableNow(product) {
      if (product.status === '已发售') {
        return true
      }
      const releaseTime = new Date(product.releaseDate).getTime()
      const now = Date.now()
      const earlyMilliseconds = this.earlyPurchaseHours * 60 * 60 * 1000
      return now >= (releaseTime - earlyMilliseconds)
    },
    goToProductDetail(product) {
      this.$router.push(`/product/${product.id}`)
    },
    addToCart(product) {
      Toast.success(`已将 "${product.name}" 加入购物车`)
    },
    purchaseEarly(product) {
      if (product.status === '已发售') {
        this.$router.push(`/product/${product.id}`)
        return
      }
      if (this.isAvailableNow(product)) {
        Toast.success('已开启提前购买通道，请前往商品详情页购买')
        this.$router.push(`/product/${product.id}`)
      } else {
        Toast.success('已设置预约提醒，发售前将通知您')
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.member-price
  min-height 100vh
  background-color #f5f5f5

.price-header
  display flex
  align-items center
  padding 20px 16px
  background linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)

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

.price-tabs
  background white
  margin-top 12px

.price-section
  padding 16px
  background #f5f5f5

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

  &__desc
    font-size 11px
    color #999

.price-products
  display flex
  flex-direction column
  gap 12px

.price-product-card
  display flex
  align-items center
  padding 12px
  background white
  border-radius 12px
  cursor pointer
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &:hover
    box-shadow 0 4px 16px rgba(102, 126, 234, 0.15)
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
    flex-direction column
    gap 4px
    margin-bottom 8px

  &__price-current
    display flex
    align-items baseline
    gap 4px

  &__price-label
    font-size 10px
    color #999

  &__price-value
    font-size 18px
    font-weight 700

    &.price-product-card__price-current &
      color #ff6b6b

    &.price-product-card__price-original &
      color #999
      text-decoration line-through
      font-size 12px

  &__price-original
    display flex
    align-items baseline
    gap 4px

  &__price-discount
    font-size 11px
    color #ff6b6b
    background #ffebeb
    padding 2px 6px
    border-radius 4px
    margin-left 8px

  &__sales
    font-size 11px
    color #999
    display flex
    gap 8px

  &__btn
    background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
    border none
    margin-left 8px

.early-purchase-info
  display flex
  align-items center
  padding 16px
  background linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%)
  border-radius 12px

  &__icon
    width 64px
    height 64px
    border-radius 50%
    background rgba(102, 126, 234, 0.1)
    display flex
    align-items center
    justify-content center

  &__text
    flex 1
    margin-left 12px

  &__title
    font-size 15px
    font-weight 700
    color #333
    margin-bottom 8px

  &__desc
    font-size 13px
    color #666
    margin-bottom 4px

  &__highlight
    color #667eea
    font-weight 700

  &__tip
    font-size 11px
    color #999

.early-purchase-products
  display flex
  flex-direction column
  gap 12px

.early-purchase-card
  display flex
  align-items center
  padding 12px
  background white
  border-radius 12px
  transition all 0.3s ease
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)

  &:hover
    box-shadow 0 4px 12px rgba(102, 126, 234, 0.1)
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

  &__status
    position absolute
    top 4px
    right 4px
    font-size 10px
    font-weight 600
    padding 2px 8px
    border-radius 4px

    &.预售中
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      color white

    &.即将发售
      background linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)
      color white

    &.预约中
      background linear-gradient(135deg, #fa709a 0%, #fee140 100%)
      color white

    &.已发售
      background linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)
      color #333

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

  &__tags
    display flex
    gap 4px
    margin-bottom 8px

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

  &__time
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999
    margin-bottom 4px

  &__priority
    display flex
    align-items center
    gap 4px
    font-size 11px
    color #999

  &__btn
    margin-left 8px

    &--available
      background linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)
      border none

    &--locked
      opacity 0.5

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

  &__growth
    font-size 11px
    color #999

  &__discount
    display flex
    flex-direction column
    align-items flex-end
    padding 8px 12px
    background linear-gradient(135deg, #fff5f5 0%, #ffe0e0 100%)
    border-radius 10px

    .level-summary__item--current &
      background linear-gradient(135deg, #fff8e1 0%, #ffecb3 100%)

  &__discount-value
    font-size 18px
    font-weight 700
    color #ff6b6b

    .level-summary__item--current &
      color #ff8c00

  &__discount-label
    font-size 10px
    color #ff6b6b
    opacity 0.8

    .level-summary__item--current &
      color #ff8c00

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

.upgrade-guide
  display flex
  flex-direction column
  gap 12px

.upgrade-guide__item
  display flex
  align-items center
  padding 12px
  background white
  border-radius 12px
  transition all 0.3s ease

  &:hover
    transform translateX(4px)
    box-shadow 0 4px 12px rgba(102, 126, 234, 0.1)

  &__icon
    width 48px
    height 48px
    border-radius 12px
    display flex
    align-items center
    justify-content center
    flex-shrink 0

  &__info
    flex 1
    margin-left 12px

  &__title
    font-size 14px
    font-weight 600
    color #333
    margin-bottom 4px

  &__desc
    font-size 12px
    color #999
    line-height 1.5
</style>
