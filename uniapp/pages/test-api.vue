<template>
	<view class="page-container">
		<view class="header-nav">
			<image class="back-button" src="../static/left.png" @click="goBack"></image>
			<view class="header-title">API测试页面</view>
		</view>
		
		<view class="content-section">
			<view class="section-title">API请求测试</view>
			<view class="test-card">
				<button class="test-button" @click="testUserInfo">测试用户信息API</button>
				<view class="result-container" v-if="userInfoResult">
					<text class="result-label">响应状态: </text>
					<text class="result-value" :class="{'success': userInfoResult.success, 'error': !userInfoResult.success}">
						{{ userInfoResult.success ? '成功' : '失败' }}
					</text>
					<text class="result-label">响应详情: </text>
					<text class="result-value">{{ userInfoResult.message }}</text>
				</view>
			</view>
			
			<view class="test-card">
				<view class="input-group">
					<text class="input-label">测试路径: </text>
					<input class="input-field" v-model="testUrl" placeholder="例如: index/user/user_info" />
				</view>
				<button class="test-button" @click="testCustomApi">发送测试请求</button>
				<view class="result-container" v-if="customApiResult">
					<text class="result-label">响应状态: </text>
					<text class="result-value" :class="{'success': customApiResult.success, 'error': !customApiResult.success}">
						{{ customApiResult.success ? '成功' : '失败' }}
					</text>
					<text class="result-label">响应详情: </text>
					<text class="result-value">{{ customApiResult.message }}</text>
					<text class="result-label">完整URL: </text>
					<text class="result-value">{{ customApiResult.url }}</text>
				</view>
			</view>
			
			<view class="test-card">
				<button class="test-button" @click="testDirectRequest">直接请求测试(绕过工具类)</button>
				<view class="result-container" v-if="directRequestResult">
					<text class="result-label">响应状态: </text>
					<text class="result-value" :class="{'success': directRequestResult.success, 'error': !directRequestResult.success}">
						{{ directRequestResult.success ? '成功' : '失败' }}
					</text>
					<text class="result-label">响应详情: </text>
					<text class="result-value">{{ directRequestResult.message }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import api from '../utils/api.js';
	
	export default {
		data() {
			return {
				testUrl: 'index/user/user_info',
				userInfoResult: null,
				customApiResult: null,
				directRequestResult: null
			}
		},
		methods: {
			goBack() {
				uni.navigateBack();
			},
			testUserInfo() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data;
						// 测试用户信息API
						api.post('index/user/user_info', {
							user_id: id
						}, {
							success: (res) => {
								console.log('API响应:', res);
								this_.userInfoResult = {
									success: res.statusCode === 200 && res.data && res.data.type === 1,
									message: JSON.stringify(res.data || res.errMsg || '未知错误')
								};
							},
							fail: (err) => {
								console.error('API错误:', err);
								this_.userInfoResult = {
									success: false,
									message: JSON.stringify(err)
								};
							}
						});
					},
					fail: (err) => {
						this_.userInfoResult = {
							success: false,
							message: '获取用户ID失败: ' + JSON.stringify(err)
						};
					}
				});
			},
			testCustomApi() {
				if (!this.testUrl) {
					this.customApiResult = {
						success: false,
						message: '请输入API路径'
					};
					return;
				}
				
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data;
						
						// 获取完整URL用于显示
						const baseURL = getApp().globalData.URL;
						let fullUrl = baseURL + '/' + this_.testUrl;
						fullUrl = fullUrl.replace(/(https?:\/\/)|(\/)+/g, function(match, protocol) {
							if (protocol) return protocol;
							else return '/';
						});
						
						// 测试自定义API
						api.post(this_.testUrl, {
							user_id: id
						}, {
							success: (res) => {
								console.log('自定义API响应:', res);
								this_.customApiResult = {
									success: res.statusCode === 200,
									message: JSON.stringify(res.data || res.errMsg || '未知错误'),
									url: fullUrl
								};
							},
							fail: (err) => {
								console.error('自定义API错误:', err);
								this_.customApiResult = {
									success: false,
									message: JSON.stringify(err),
									url: fullUrl
								};
							}
						});
					},
					fail: (err) => {
						this_.customApiResult = {
							success: false,
							message: '获取用户ID失败: ' + JSON.stringify(err)
						};
					}
				});
			},
			testDirectRequest() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data;
						// 直接使用uni.request
						uni.request({
							url: 'https://api.jpcryptoex.vip/index/user/user_info',
							method: 'POST',
							data: {
								user_id: id
							},
							success: (res) => {
								console.log('直接请求响应:', res);
								this_.directRequestResult = {
									success: res.statusCode === 200 && res.data && res.data.type === 1,
									message: JSON.stringify(res.data || res.errMsg || '未知错误')
								};
							},
							fail: (err) => {
								console.error('直接请求错误:', err);
								this_.directRequestResult = {
									success: false,
									message: JSON.stringify(err)
								};
							}
						});
					},
					fail: (err) => {
						this_.directRequestResult = {
							success: false,
							message: '获取用户ID失败: ' + JSON.stringify(err)
						};
					}
				});
			}
		}
	}
</script>

<style>
	.page-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		padding: 0;
		box-sizing: border-box;
	}
	
	.header-nav {
		display: flex;
		align-items: center;
		height: 60px;
		padding: 0 16px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
	}
	
	.back-button {
		width: 25px;
		height: 25px;
		filter: brightness(0) invert(1);
		opacity: 0.9;
	}
	
	.header-title {
		flex: 1;
		text-align: center;
		color: #ffffff;
		font-size: 16px;
		font-weight: 600;
		margin-left: -25px;
	}
	
	.content-section {
		padding: 20px;
	}
	
	.section-title {
		color: #ffffff;
		font-size: 18px;
		font-weight: 600;
		margin-bottom: 16px;
		text-align: center;
	}
	
	.test-card {
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 16px;
		margin-bottom: 20px;
	}
	
	.test-button {
		background: #4a90e2;
		color: white;
		border: none;
		border-radius: 8px;
		padding: 10px 0;
		font-size: 16px;
		font-weight: 500;
		margin-bottom: 16px;
	}
	
	.result-container {
		background: rgba(0, 0, 0, 0.2);
		padding: 12px;
		border-radius: 8px;
	}
	
	.result-label {
		color: rgba(255, 255, 255, 0.7);
		font-size: 14px;
		margin-right: 8px;
		display: block;
		margin-bottom: 4px;
	}
	
	.result-value {
		color: #ffffff;
		font-size: 14px;
		display: block;
		margin-bottom: 12px;
		word-break: break-all;
	}
	
	.success {
		color: #4cd964;
	}
	
	.error {
		color: #ff3b30;
	}
	
	.input-group {
		margin-bottom: 16px;
	}
	
	.input-label {
		color: rgba(255, 255, 255, 0.7);
		font-size: 14px;
		margin-bottom: 8px;
		display: block;
	}
	
	.input-field {
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 8px;
		height: 40px;
		width: 100%;
		padding: 0 12px;
		color: white;
	}
</style> 