<template>
	<view class="classLayout">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classify">
			<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
	import {apiGetClassify} from "../../api/api.js"
	import { ref } from 'vue'
	const classifyList = ref([])
	
	const getClassify = async ()=>{
		let res = await apiGetClassify({
			pageSize:15
		})
		classifyList.value = res.data
	}
	
	getClassify()
</script>

<style lang="scss" scoped>
	.classify{
		padding: 30rpx;
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 15rpx;
	}
</style>