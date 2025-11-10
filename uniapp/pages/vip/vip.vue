<template>
	<view>
		<view style="display: flex;height: 40px;">
			<image src="../../static/left.png" style="width: 25px;height: 25px;margin-left: 10px;margin-top: 7.5px;" @click="go_()"></image>
			<view style="width: 50%;margin-left: calc(25% - 35px);text-align: center;line-height: 40px;color: #0b7dd5;font-weight: 600;">
				{{$t('vip_text1')}}
			</view>
		</view>
		<view style="padding: 15px;background: #0b7dd5;color: #FFF;">
			<view style="background-image: url('../../static/pbg.png');background-size: cover;height: 155px;">
				<view style="padding: 10px 10px;">{{$t('vip_text2')}}</view>
				<view style="text-align: center;">
					<image src="../../static/v1.png" style="width: 70px;height: 70px;" v-if="level == 1"></image>
					<image src="../../static/v2.png" style="width: 70px;height: 70px;" v-if="level == 2"></image>
					<image src="../../static/v3.png" style="width: 70px;height: 70px;" v-if="level == 3"></image>
					<image src="../../static/v4.png" style="width: 70px;height: 70px;" v-if="level == 4"></image>
					<image src="../../static/v5.png" style="width: 70px;height: 70px;" v-if="level == 5"></image>
					<image src="../../static/v6.png" style="width: 70px;height: 70px;" v-if="level == 6"></image>
					<image src="../../static/v7.png" style="width: 70px;height: 70px;" v-if="level == 7"></image>
				</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 1">{{$t('vip_text4')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 2">{{$t('vip_text5')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 3">{{$t('vip_text6')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 4">{{$t('vip_text7')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 5">{{$t('vip_text8')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 6">{{$t('vip_text9')}}</view>
				<view style="text-align: center;font-size:18px;font-weight:bold;" v-if="level == 7">{{$t('vip_text10')}}</view>
				<view style="text-align: right;font-size: 14px;" @click="go_vip()">{{$t('vip_text3')}} ></view>
			</view>
		</view>
		<image src="../../static/vip.png" style="width: 100%;height:auto;" mode="widthFix"></image>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				level: 1,
			}
		},
		onLoad() {
			this.user_info();
		},
		methods: {
			user_info() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/user/user_info', {
					user_id: id
				}, {
					success: (res) => {
						this_.level = res.data.data.level;
					}
				});
			},
			go_vip(){
				uni.switchTab({
					url: '/pages/api/api'
				})
			},
			go_(){
				uni.navigateBack();
			}
		}
	}
</script>

<style>
	
</style>