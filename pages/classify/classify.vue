<template>
	<view class="classLayout pageBg">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="loadingLayout" v-if="!classifyList.length && !loaded">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="classify" v-if="classifyList.length">
			<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
		</view>
		<view class="empty" v-if="loaded && !classifyList.length">
			<text>暂无分类数据，下拉重试</text>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onPullDownRefresh } from '@dcloudio/uni-app'
	import { apiGetClassify } from "@/api/api.js"

	const classifyList = ref([])
	const loaded = ref(false)

	const getClassify = async () => {
		try {
			const res = await apiGetClassify({
				pageSize: 15
			})
			classifyList.value = res.data || []
		} catch (err) {
			console.warn('[classify] 加载失败', err)
		} finally {
			loaded.value = true
		}
	}

	onLoad(() => {
		getClassify()
	})

	onPullDownRefresh(async () => {
		await getClassify()
		uni.stopPullDownRefresh()
	})
</script>

<style lang="scss" scoped>
	.classify{
		padding: 30rpx;
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 15rpx;
	}
	.loadingLayout{
		padding-top: 200rpx;
	}
	.empty{
		padding: 200rpx 0;
		text-align: center;
		color: #999;
		font-size: 28rpx;
	}
</style>
