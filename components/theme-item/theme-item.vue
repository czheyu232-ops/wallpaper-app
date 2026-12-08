<template>
	<view class="themeItem">
		<navigator :url="'/pages/classlist/classlist?id='+item._id+'&name='+item.name" class="box" v-if="!isMore">
			<image class="pic" :src="item.picurl" mode="aspectFill"></image>
			<view class="mask">{{item.name}}</view>
			<view class="tab" v-if="formatTimeDiff(item.updateTime)">{{formatTimeDiff(item.updateTime)}}前更新</view>
		</navigator>
		<!-- 更多 -->
		<!-- 跳转到tabBar页面需要加open-type -->
		<navigator url="/pages/classify/classify" open-type="reLaunch" class="box more" v-if="isMore">
			<image class="pic" src="/common/images/Screenshot_20250426_150427_com_ss_android_ugc_awe.jpg" mode="aspectFill"></image>
			<view class="mask">
				<uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
				<view class="text">更多</view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
	import {formatTimeDiff} from "/utils/common.js"
	defineProps({
		isMore:{
			type:Boolean,
			default:false
		},
		item:{
			type:Object,
			default(){
				return{
					name:"默认名称",
					picurl:"/common/images/Screenshot_20250426_150407_com_ss_android_ugc_awe.jpg",
					updateTime:Date.now() - 1000*60*60*5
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
			// 半透明
			backdrop-filter: blur(50rpx);
			font-weight: 600;
		}
		.tab{
			position: absolute;
			left: 0;
			top: 0;
			background: rgba(250, 129, 90, 0.7);
			// 半透明
			backdrop-filter: blur(50rpx);
			color: #fff;
			// 最小字号
			font-size: 22rpx;
			padding: 6rpx 10rpx;
			border-radius: 0 0 20rpx 0;
			// 缩小字号
			transform: scale(0.8);
			transform-origin: left top
		}
	}
	// 既有box类又有more类
	.box.more{
		.mask{
			width: 100%;
			height: 100%;
			flex-direction: column;
		}
		.text{
			font-size: 28rpx;
		}
	}
}
</style>