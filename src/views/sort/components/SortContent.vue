<template>
  <div class="sort-content-wrapper">
    <van-image height="100" :src="banner" class="sort-banner" />
    <div class="sort-content__title">热门分类</div>
    <van-grid :column-num="3" :gutter="10" class="sort-content__grid">
      <van-grid-item
        v-for="item in items"
        :key="item.id"
        class="sort-item"
      >
        <div class="sort-item__icon-wrapper">
          <van-image lazy-load :src="item.image" class="sort-item__icon" />
        </div>
        <span class="sort-item__text">{{ item.title }}</span>
      </van-grid-item>
    </van-grid>
  </div>
</template>

<script>
import { getSorts } from '@/api'
import { Grid, GridItem, Image } from 'vant'
export default {
  name: 'SortContent',
  components: {
    [Grid.name]: Grid,
    [GridItem.name]: GridItem,
    [Image.name]: Image
  },
  props: {
    activeId: {
      type: Number,
      default: 1
    }
  },
  data: () => ({
    banner: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=clothing%20category%20banner%20fashion%20apparel%20collection&image_size=landscape_4_3',
    items: []
  }),
  watch: {
    activeId(val) {
      this.getDetail(val)
    }
  },
  created() {
    this.getDetail(this.activeId)
  },
  methods: {
    async getDetail(id) {
      const { data } = await getSorts(id)
      this.banner = data.banner.image
      this.items = data.sorts
    }
  }
}
</script>

<style lang="stylus" scoped>
.sort-content-wrapper
  padding 12px
  background-color #f5f5f5
  min-height 100vh

.sort-banner
  width 100%
  height 120px
  border-radius 16px
  overflow hidden
  box-shadow 0 4px 16px rgba(0, 0, 0, 0.08)
  margin-bottom 16px

.sort-content
  &__title
    font-size 15px
    font-weight 700
    color #333
    margin-bottom 12px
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

  &__grid
    >>>.van-grid-item__content
      padding 0
      background transparent

    >>>.van-grid-item__content::after
      border-width 0

.sort-item
  display flex
  flex-direction column
  align-items center
  background white
  border-radius 12px
  padding 12px 8px
  box-shadow 0 2px 8px rgba(0, 0, 0, 0.04)
  transition all 0.3s ease

  &:active
    transform scale(0.98)
    box-shadow 0 4px 16px rgba(0, 0, 0, 0.08)

  &__icon-wrapper
    width 52px
    height 52px
    background linear-gradient(135deg, #667eea 10%, #764ba2 100%)
    border-radius 14px
    display flex
    align-items center
    justify-content center
    margin-bottom 8px
    box-shadow 0 4px 12px rgba(102, 126, 234, 0.25)

  &__icon
    width 32px
    height 32px
    border-radius 8px
    object-fit cover

  &__text
    font-size 11px
    color #333
    font-weight 600
</style>
