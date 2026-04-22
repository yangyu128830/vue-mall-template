<template>
  <div class="follow-shops">
    <van-nav-bar
      title="关注店铺"
      left-text="返回"
      left-arrow
      @click-left="onClickLeft"
    />

    <div class="follow-shops-content">
      <van-empty v-if="shops.length === 0" description="暂无关注店铺" />
      <div v-else class="shops-list">
        <div
          v-for="shop in shops"
          :key="shop.id"
          class="shop-item"
        >
          <div class="shop-item__header" @click="goToShop(shop.id)">
            <van-image round :src="shop.logo" class="shop-item__logo" />
            <div class="shop-item__info">
              <div class="shop-item__name">{{ shop.name }}</div>
              <div class="shop-item__desc">
                <span>粉丝 {{ shop.fans }}万</span>
                <span>商品 {{ shop.products }}件</span>
              </div>
            </div>
            <van-button
              size="small"
              round
              :type="shop.isFollowed ? 'default' : 'primary'"
              @click.stop="toggleFollow(shop)"
            >
              {{ shop.isFollowed ? '已关注' : '关注' }}
            </van-button>
          </div>

          <div class="shop-item__products" @click="goToShop(shop.id)">
            <van-image
              v-for="(product, index) in shop.recentProducts"
              :key="index"
              :src="product"
              class="shop-item__product-img"
              fit="cover"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { NavBar, Empty, Image, Button, Toast } from 'vant'

export default {
  name: 'FollowShops',
  components: {
    [NavBar.name]: NavBar,
    [Empty.name]: Empty,
    [Image.name]: Image,
    [Button.name]: Button
  },
  data() {
    return {
      shops: []
    }
  },
  created() {
    this.loadShops()
  },
  methods: {
    loadShops() {
      const shopNames = [
        '时尚女装旗舰店', '数码优品官方店', '家居生活馆',
        '美妆护肤专营店', '运动户外专卖店', '母婴优品馆'
      ]

      this.shops = shopNames.map((name, index) => ({
        id: index + 1,
        name,
        logo: `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=store%20logo%20shop%20icon%20minimalist%20professional&image_size=square`,
        fans: (Math.random() * 10 + 1).toFixed(1),
        products: Math.floor(Math.random() * 500) + 100,
        isFollowed: true,
        recentProducts: Array(3).fill().map((_, i) => 
          `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20product%20clothing%20accessory%20ecommerce&image_size=square`
        )
      }))
    },
    onClickLeft() {
      this.$router.back()
    },
    goToShop(id) {
      Toast('店铺页面开发中...')
    },
    toggleFollow(shop) {
      shop.isFollowed = !shop.isFollowed
      if (shop.isFollowed) {
        Toast('关注成功')
      } else {
        Toast('已取消关注')
      }
    }
  }
}
</script>

<style lang="stylus" scoped>
.follow-shops
  min-height 100vh
  background-color #f5f5f5

.follow-shops-content
  padding 16px

.shops-list
  display flex
  flex-direction column
  gap 12px

.shop-item
  background white
  border-radius 12px
  padding 16px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:hover
    box-shadow 0 4px 20px rgba(102, 126, 234, 0.15)

  &__header
    display flex
    align-items center
    cursor pointer

  &__logo
    width 56px
    height 56px
    border 2px solid #f0f0f0

  &__info
    flex 1
    margin-left 12px

  &__name
    font-size 15px
    font-weight 600
    color #333

  &__desc
    display flex
    gap 12px
    margin-top 4px
    font-size 12px
    color #999

  &__products
    display flex
    gap 8px
    margin-top 16px
    cursor pointer

  &__product-img
    width calc(33.333% - 5.333px)
    height 80px
    border-radius 8px
    overflow hidden

    >>>.van-image
      width 100%
      height 100%
</style>
