<template>
	<view class="myLayout">
		<view class="header">
			<view class="left">
				<text class="title">{{ pageTitle }}</text>
				<text class="count">共 {{ list.length }} 张</text>
			</view>
			<view class="clear" v-if="list.length" @click="onClear">清空</view>
		</view>

		<view class="list" v-if="list.length">
			<view class="item" v-for="(item, index) in list" :key="item._id" @click="goPreview(index)">
				<image :src="item.smallPicurl || item.picurl" mode="aspectFill"></image>
				<view class="score" v-if="type === 'score'">{{ item.userScore }} 分</view>
			</view>
		</view>

		<view class="empty" v-else>
			<text>{{ type === 'score' ? '还没有评分记录，去预览页打个分吧' : '还没有下载记录' }}</text>
		</view>
	</view>
</template>

<script setup>
	import { ref } from 'vue'
	import { onLoad, onShow } from '@dcloudio/uni-app'
	import { getRecordList, clearRecords } from '@/utils/storage.js'

	const type = ref('download')
	const list = ref([])
	const pageTitle = ref('我的收藏')

	onLoad((e) => {
		type.value = e.type === 'score' ? 'score' : 'download'
		pageTitle.value = type.value === 'score' ? '我的评分' : '我的下载'
		uni.setNavigationBarTitle({ title: pageTitle.value })
	})

	// 从预览页返回时刷新
	onShow(() => {
		list.value = getRecordList(type.value === 'score' ? 'myScores' : 'myDownloads')
	})

	// 把当前列表写入缓存，预览页据此支持左右滑动
	const goPreview = (index) => {
		const wall = list.value[index]
		if (!wall) return
		uni.setStorageSync('storgClassList', list.value)
		uni.navigateTo({
			url: `/pages/preview/preview?id=${wall._id}`
		})
	}

	const onClear = () => {
		uni.showModal({
			title: '提示',
			content: `确定清空${pageTitle.value}吗？`,
			success: res => {
				if (!res.confirm) return
				clearRecords(type.value === 'score' ? 'myScores' : 'myDownloads')
				list.value = []
			}
		})
	}
</script>

<style lang="scss" scoped>
.myLayout{
	padding: 20rpx;
	.header{
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10rpx 10rpx 24rpx;
		.left{
			display: flex;
			align-items: baseline;
			.title{
				font-size: 36rpx;
				font-weight: 600;
				color: #333;
			}
			.count{
				font-size: 24rpx;
				color: #999;
				margin-left: 16rpx;
			}
		}
		.clear{
			font-size: 26rpx;
			color: #e16a5a;
		}
	}
	.list{
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 6rpx;
		.item{
			position: relative;
			height: 440rpx;
			border-radius: 6rpx;
			overflow: hidden;
			background: #f3f3f3;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
			.score{
				position: absolute;
				right: 0;
				bottom: 0;
				padding: 4rpx 14rpx;
				font-size: 22rpx;
				color: #fff;
				background: rgba(0, 0, 0, 0.45);
				border-radius: 6rpx 0 0 0;
			}
		}
	}
	.empty{
		padding: 240rpx 0;
		text-align: center;
		color: #999;
		font-size: 28rpx;
	}
}
</style>
