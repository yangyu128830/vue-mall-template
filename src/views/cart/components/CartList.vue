<template>
  <div class="cart-list-wrapper">
    <van-checkbox-group v-model="result">
      <van-cell-group class="cart-list-group">
        <div v-for="(item, index) in carts" :key="item.id" class="cart-item-wrapper" clickable @click="toggle(index)">
          <van-checkbox ref="checkboxes" class="cart-item__checkbox" :name="item" />
          <van-card
            :num="item.nums"
            :price="item.present"
            :origin-price="item.origin"
            :desc="item.modle"
            :title="item.title"
            :thumb="item.image"
            class="cart-item__card"
          >
            <template #num>
              <div class="cart-item__num-wrapper">
                <van-icon name="minus" class="cart-item__num-btn" />
                <span class="cart-item__num">{{ item.nums }}</span>
                <van-icon name="plus" class="cart-item__num-btn" />
              </div>
            </template>
          </van-card>
        </div>
      </van-cell-group>
    </van-checkbox-group>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { Checkbox, CheckboxGroup, Cell, CellGroup, Card, Icon } from 'vant'
export default {
  components: {
    [Checkbox.name]: Checkbox,
    [CheckboxGroup.name]: CheckboxGroup,
    [Cell.name]: Cell,
    [CellGroup.name]: CellGroup,
    [Card.name]: Card,
    [Icon.name]: Icon
  },
  data: () => ({
    result: []
  }),
  computed: {
    ...mapGetters([
      'carts',
      'checked',
      'checkAll'
    ])
  },
  watch: {
    result(val) {
      this.$store.dispatch('cart/setChecked', val)
    },
    checkAll(val) {
      if (val) {
        this.result = this.carts
      } else {
        this.result = this.checked
      }
    }
  },
  methods: {
    toggle(index) {
      this.$refs.checkboxes[index].toggle()
    }
  }
}
</script>

<style lang="stylus" scoped>
.cart-list-wrapper
  padding 12px
  padding-top 58px
  padding-bottom 120px
  background-color #f5f5f5
  min-height 100vh

.cart-list-group
  background-color transparent
  border-radius 12px
  overflow hidden

.cart-item-wrapper
  background-color white
  border-radius 12px
  margin-bottom 10px
  padding 16px
  display flex
  align-items center
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:active
    transform scale(0.99)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.08)

.cart-item
  &__checkbox
    margin-right 12px
    align-self flex-start
    margin-top 8px

  &__card
    background-color transparent
    padding 0
    flex 1

    >>>.van-card
      &__thumb
        width 80px
        height 80px
        border-radius 12px
        overflow hidden
        box-shadow 0 2px 8px rgba(0, 0, 0, 0.08)

      &__content
        padding 4px 0 4px 12px
        display flex
        flex-direction column
        justify-content space-between

      &__title
        font-size 14px
        font-weight 600
        color #333
        line-height 1.5
        height 42px
        overflow hidden
        display -webkit-box
        -webkit-line-clamp 2
        -webkit-box-orient vertical

      &__desc
        font-size 12px
        color #999
        background-color #f5f5f5
        padding 2px 8px
        border-radius 4px
        margin-top 4px
        display inline-block

      &__price
        color #ff4d4f
        font-size 16px
        font-weight 800

      &__origin-price
        color #999
        font-size 12px
        margin-left 4px

      &__num
        font-size 14px
        color #333
        font-weight 600
        min-width 24px
        text-align center

  &__num-wrapper
    display flex
    align-items center
    justify-content flex-end
    margin-top 8px

  &__num-btn
    font-size 14px
    color #666
    background-color #f5f5f5
    padding 6px
    border-radius 4px
    transition all 0.2s ease

    &:active
      background-color #e5e5e5
</style>
