<template>
  <div class="hot-category-wrapper">
    <div class="hot-category__header">
      <span class="hot-category__title">热门分类</span>
      <span class="hot-category__more">更多 ></span>
    </div>
    <van-grid class="hot-category-list" :column-num="5" :border="false" :gutter="10">
      <van-grid-item
        v-for="category in categories"
        :key="category.id"
        class="hot-category-item"
      >
        <div class="hot-category-item__icon-wrapper">
          <van-image lazy-load :src="category.image" class="hot-category-item__icon" />
        </div>
        <span class="hot-category-item__text">{{ category.title }}</span>
      </van-grid-item>
    </van-grid>
  </div>
</template>

<script>
import { Grid, GridItem, Image } from 'vant'
export default {
  name: 'HotCategory',
  components: {
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Image.name]: Image
  },
  props: {
    categories: {
      type: Array,
      default: () => []
    }
  }
}
</script>

<style lang="stylus" scoped>
.hot-category-wrapper
  background white
  margin 0 12px
  margin-bottom 12px
  border-radius 16px
  padding 16px 12px
  box-shadow 0 2px 12px rgba(0, 0, 0, 0.06)

.hot-category
  &__header
    display flex
    justify-content space-between
    align-items center
    margin-bottom 16px
    padding 0 8px

  &__title
    font-size 16px
    font-weight 700
    color #333

  &__more
    font-size 12px
    color #999

  &-list
    padding-bottom 4px

  &-item
    display flex
    flex-direction column
    align-items center
    justify-content center
    padding 8px 4px

    &__icon-wrapper
      width 56px
      height 56px
      border-radius 16px
      background linear-gradient(135deg, #667eea 10%, #764ba2 100%)
      display flex
      align-items center
      justify-content center
      margin-bottom 8px
      box-shadow 0 4px 12px rgba(102, 126, 234, 0.3)
      transition all 0.3s ease

      &:active
        transform scale(0.95)
        box-shadow 0 2px 8px rgba(102, 126, 234, 0.2)

    &__icon
      width 36px
      height 36px
      border-radius 8px
      object-fit cover

    &__text
      font-size 12px
      color #666
      font-weight 500
</style>
