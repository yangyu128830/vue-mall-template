<template>
  <div class="cart-action-wrapper">
    <van-submit-bar :price="totalAmount" button-text="提交订单" class="cart-action-bar" @submit="handleSubmit">
      <template #left>
        <div class="cart-action__left">
          <van-checkbox :value="checkAll" class="cart-action__checkbox" @click.prevent="handleCheckAll">
            <span class="cart-action__checkbox-text">全选</span>
          </van-checkbox>
          <div class="cart-action__total">
            <span class="cart-action__total-label">合计：</span>
            <span class="cart-action__total-symbol">¥</span>
            <span class="cart-action__total-price">{{ (totalAmount / 100).toFixed(2) }}</span>
          </div>
        </div>
      </template>
    </van-submit-bar>
  </div>
</template>

<script>
import { SubmitBar, Checkbox } from 'vant'
import { mapGetters } from 'vuex'
export default {
  components: {
    [SubmitBar.name]: SubmitBar,
    [Checkbox.name]: Checkbox
  },
  data: () => ({
    toPay: ''
  }),
  computed: {
    ...mapGetters([
      'checked',
      'checkAll'
    ]),
    totalAmount() {
      let total = 0
      for (const item of this.checked) {
        total += item.nums * item.present * 100
      }
      return total
    }
  },
  methods: {
    handleSubmit() {
      this.$toast(`合计：${this.totalAmount / 100}￥`)
    },
    handleCheckAll() {
      this.$store.dispatch('cart/setCheckAll')
    }
  }
}
</script>

<style lang="stylus" scoped>
.cart-action-wrapper
  position fixed
  bottom 0
  left 0
  right 0
  z-index 100

.cart-action-bar
  >>>.van-submit-bar
    bottom 50px
    background white
    box-shadow 0 -4px 20px rgba(0, 0, 0, 0.08)
    border-radius 20px 20px 0 0
    padding 12px 16px

    >>>.van-submit-bar__text
      padding 0

    >>>.van-submit-bar__button
      background linear-gradient(135deg, #667eea 0%, #764ba2 100%)
      border-radius 24px
      height 44px
      line-height 44px
      margin 0
      font-size 16px
      font-weight 600
      box-shadow 0 4px 12px rgba(102, 126, 234, 0.4)

.cart-action
  &__left
    display flex
    align-items center
    flex 1

  &__checkbox
    display flex
    align-items center

  &__checkbox-text
    font-size 14px
    color #333
    font-weight 600
    margin-left 6px

  &__total
    display flex
    align-items baseline
    margin-left 16px

  &__total-label
    font-size 14px
    color #666
    margin-right 4px

  &__total-symbol
    font-size 12px
    color #ff4d4f
    font-weight 700
    margin-right 2px

  &__total-price
    font-size 20px
    color #ff4d4f
    font-weight 800
</style>
