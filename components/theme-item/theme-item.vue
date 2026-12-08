<template>
	<view class="themeItem">
		<navigator :url="'/pages/classlist/classlist?id='+item._id+'&name='+item.name" class="box" v-if="!isMore">
			<image class="pic" :src="item.picurl" mode="aspectFill"></image>
			<view class="mask">{{item.name}}</view>
			<view class="tab" v-if="formatTimeDiff(item.updateTime)">{{formatTimeDiff(item.updateTime)}}前更新</view>
		</navigator>
		<!-- 更多：跳转到 tabBar 页面需要用 reLaunch -->
		<navigator url="/pages/classify/classify" open-type="reLaunch" class="box more" v-if="isMore">
			<view class="mask">
				<uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
				<view class="text">更多</view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
	import { formatTimeDiff } from "@/utils/common.js"

	defineProps({
		isMore: {
			type: Boolean,
			default: false
		},
		item: {
			type: Object,
			default() {
				return {
					name: "默认名称",
					picurl: "/common/images/wall-02.jpg",
					updateTime: Date.now() - 1000 * 60 * 60 * 5
				}
			}
		}
	})
</script>

<style lang="scss" scoped>
.themeItem{
	.box{
		height: 340rpx;
		border-radius: 10rpx;
		overflow: hidden;
		position: relative;
		background: #f3f3f3;
		.pic{
			width: 100%;
			height: 100%;
		}
		.mask{
			width: 100%;
			height: 70rpx;
			position: absolute;
			bottom: 0;
			left: 0;
			background: rgba(0, 0, 0, 0.2);
			color: #fff;
			display: flex;
			align-items: center;
			justify-content: center;
			// 半透明毛玻璃
			backdrop-filter: blur(50rpx);
			font-weight: 600;
		}
		.tab{
			position: absolute;
			left: 0;
			top: 0;
			background: rgba(250, 129, 90, 0.7);
			backdrop-filter: blur(50rpx);
			color: #fff;
			font-size: 22rpx;
			padding: 6rpx 10rpx;
			border-radius: 0 0 20rpx 0;
			transform: scale(0.8);
			transform-origin: left top
		}
	}
	// 既有 box 类又有 more 类
	.box.more{
		background: linear-gradient(135deg, #beecd8 20%, #F4E2D8);
		.mask{
			width: 100%;
			height: 100%;
			flex-direction: column;
			background: transparent;
		}
		.text{
			font-size: 28rpx;
		}
	}
}
</style>
