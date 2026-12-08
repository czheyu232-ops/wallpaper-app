<template>
	<view class="classlist">
		<view class="loadingLayout" v-if="!classList.length && !noData">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="content" v-if="classList.length">
			<navigator :url="'/pages/preview/preview?id='+item._id" class="item" v-for="item in classList" :key="item._id">
				<image :src="item.smallPicurl" mode="aspectFill"></image>
			</navigator>
		</view>
		<view class="empty" v-if="noData && !classList.length">
			<text>这个分类还没有壁纸</text>
		</view>
		<view class="loadingLayout" v-if="classList.length">
			<uni-load-more :status="noData?'noMore':'loading'"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { onLoad, onReachBottom } from '@dcloudio/uni-app'
import { apiGetClassList } from "@/api/api.js"

	const classList = ref([])
	const noData = ref(false)

	// 查询参数
	const queryParams = {
		pageNum: 1,
		pageSize: 12
	}

	onLoad((e) => {
		const { id = null, name = '' } = e
		queryParams.classid = id
		if (name) {
			uni.setNavigationBarTitle({ title: name })
		}
		// setup 的执行早于 onLoad，所以请求放在这里
		getClassList()
	})

	onReachBottom(() => {
		if (noData.value) return;
		queryParams.pageNum++
		getClassList()
	})

	const getClassList = async () => {
		try {
			const res = await apiGetClassList(queryParams)
			const list = res.data || []
			classList.value = [...classList.value, ...list]
			// 返回的条数小于一页，说明已经到底
			if (list.length < queryParams.pageSize) noData.value = true
			// 缓存给预览页使用
			uni.setStorageSync("storgClassList", classList.value)
		} catch (err) {
			console.warn('[classlist] 加载失败', err)
			noData.value = true
		}
	}
</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding: 5rpx;
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
	.empty{
		padding: 200rpx 0;
		text-align: center;
		color: #999;
		font-size: 28rpx;
	}
}
</style>
