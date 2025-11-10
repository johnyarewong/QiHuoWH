<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('renz_text1')}}</view>
			<view class="header-right"></view>
		</view>

		<!-- 个人信息卡片 -->
		<view class="info-card">
			<view class="card-header">
				<view class="header-title-text">{{$t('renz_text13')}}</view>
			</view>
			
			<view class="input-group">
				<view class="input-container">
					<input 
						type="text" 
						:placeholder="$t('renz_text2')" 
						v-model="name" 
						class="form-input"
						:class="{'disabled': status != 404 && status != 2}"
						:disabled="status != 404 && status != 2"
					/>
				</view>
				
				<view class="input-container">
					<input 
						type="text" 
						:placeholder="$t('renz_text3')" 
						v-model="scard" 
						class="form-input"
						:class="{'disabled': status != 404 && status != 2}"
						:disabled="status != 404 && status != 2"
					/>
				</view>
			</view>
		</view>

		<!-- 证件照片卡片 -->
		<view class="photo-card">
			<view class="card-header">
				<view class="header-title-text">{{$t('renz_text14')}}</view>
			</view>
			
			<view class="photo-grid">
				<view class="photo-item" @click="up_img(1)">
					<view class="photo-container">
						<image :src="img1" class="photo-image" v-if="img1" mode="aspectFill"></image>
						<view class="photo-placeholder" v-else>
							<image src="../../static/z1.png" class="placeholder-icon"></image>
							<text class="placeholder-text">{{$t('renz_text15')}}</text>
						</view>
						<view class="photo-overlay" v-if="status == 404 || status == 2">
							<text class="overlay-text">{{$t('renz_text16')}}</text>
						</view>
					</view>
				</view>
				
				<view class="photo-item" @click="up_img(2)">
					<view class="photo-container">
						<image :src="img2" class="photo-image" v-if="img2" mode="aspectFill"></image>
						<view class="photo-placeholder" v-else>
							<image src="../../static/z2.png" class="placeholder-icon"></image>
							<text class="placeholder-text">{{$t('renz_text17')}}</text>
						</view>
						<view class="photo-overlay" v-if="status == 404 || status == 2">
							<text class="overlay-text">{{$t('renz_text16')}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 状态提示卡片 -->
		<view class="status-card" v-if="status == 2">
			<view class="status-header error">
				<view class="status-icon">⚠️</view>
				<view class="status-title">{{$t('renz_text18')}}</view>
			</view>
			<view class="status-content">{{cash_content}}</view>
		</view>

		<view class="status-card" v-if="status == 0">
			<view class="status-header pending">
				<view class="status-icon">⏳</view>
				<view class="status-title">{{$t('renz_text19')}}</view>
			</view>
			<view class="status-content">{{$t('renz_text5')}}</view>
		</view>

		<view class="status-card" v-if="status == 1">
			<view class="status-header success">
				<view class="status-icon">✅</view>
				<view class="status-title">{{$t('renz_text20')}}</view>
			</view>
			<view class="status-content">{{$t('renz_text6')}}</view>
		</view>

		<!-- 提交按钮 -->
		<view class="confirm-button" @click="qr()" v-if="status == 404 || status == 2">
			<text class="confirm-text">{{$t('renz_text4')}}</text>
		</view>
		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="tan_type" :message="tan_text" :duration="2000"></uni-popup-message>
		</uni-popup>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				tan_type: "",
				tan_text: "",
				scard: "",
				name: "",
				is_up: "",
				idid: "",
				img1: "",
				img2: "",
				user_img_v1: "",
				user_img_v2: "",
				status: 404,
				cash_content: "",
			}
		},
		onLoad() {
			let this_ = this;
			uni.getStorage({
				key: 'id',
				success: res => {
					this_.idid = res.data
				}
			})
			this.loading();
		},
		methods: {
			up_img(x) {
				if(this.status == 0 || this.status == 1){
					return;
				}
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				uni.chooseImage({
					success: (chooseImageRes) => {
						const tempFilePaths = chooseImageRes.tempFilePaths;
						uni.uploadFile({
							url: '/api/index/index/uploadImg', //仅为示例，非真实的接口地址
							filePath: tempFilePaths[0],
							name: 'file',
							formData: {
								user_id: id,
								uid: id,
							},
							success: (res) => {
								try {
									const uploadResult = JSON.parse(res.data);
									if (uploadResult && uploadResult.type == 1 && uploadResult.data) {
										this_.tan_type = "success";
										this_.tan_text = this_.$t('renz_text7');
										if(x == 1){
											this_.img1 = getApp().globalData.URL + uploadResult.data;
											this_.user_img_v1 = uploadResult.data;
										}else{
											this_.img2 = getApp().globalData.URL + uploadResult.data;
											this_.user_img_v2 = uploadResult.data;
										}
									} else {
										this_.tan_text = uploadResult.message || this_.$t('renz_text8');
										this_.tan_type = "error";
									}
															} catch(error) {
								// 解析上传结果时出错
									this_.tan_text = this_.$t('renz_text8');
									this_.tan_type = "error";
								}
								this_.$refs.popup.open('center');
							},
							fail: (error) => {
								// 上传图片失败
								this_.tan_text = this_.$t('renz_text8');
								this_.tan_type = "error";
								this_.$refs.popup.open('center');
							}
						});
					}
				});
			},
			loading(){
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/user/shi_info', {
					user_id: id,
					uid: id,
				}, {
					success: (res) => {
						try {
							// 检查响应数据结构
							if(res && res.data && res.data.data && res.data.data.list) {
								const data = res.data.data.list;
								this_.status = data.status || 404;
								this_.scard = data.code || '';
								this_.name = data.name || '';
								this_.img1 = data.img1 ? getApp().globalData.URL + data.img1 : '';
								this_.img2 = data.img2 ? getApp().globalData.URL + data.img2 : '';
								this_.user_img_v1 = data.img1 || '';
								this_.user_img_v2 = data.img2 || '';
								this_.cash_content = data.cash_content || '';
							} else {
								// 设置默认值
								this_.status = 404;
								this_.scard = '';
								this_.name = '';
								this_.img1 = '';
								this_.img2 = '';
								this_.user_img_v1 = '';
								this_.user_img_v2 = '';
								this_.cash_content = '';
							}
						} catch(error) {
							// 处理实名认证数据时出错
							// 设置默认值防止页面崩溃
							this_.status = 404;
							this_.scard = '';
							this_.name = '';
							this_.img1 = '';
							this_.img2 = '';
							this_.user_img_v1 = '';
							this_.user_img_v2 = '';
							this_.cash_content = '';
						}
					},
					fail: (error) => {
						// 获取实名认证信息失败
						// 网络请求失败时的默认值
						this_.status = 404;
						this_.scard = '';
						this_.name = '';
						this_.img1 = '';
						this_.img2 = '';
						this_.user_img_v1 = '';
						this_.user_img_v2 = '';
						this_.cash_content = '';
					}
				});
			},
			qr() {
				let this_ = this;
				if(this.is_up == 1){
					this_.tan_type = "error";
					this_.tan_text = this_.$t('renz_text9');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.scard) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('renz_text10');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.name) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('renz_text11');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.user_img_v1 || !this.user_img_v2) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('renz_text12');
					this_.$refs.popup.open('center');
					return;
				}
				api.post('index/user/shi', {
					user_id: this.idid,
					uid: this.idid,
					code: this.scard,
					name: this.name,
					img1: this.user_img_v1,
					img2: this.user_img_v2,
				}, {
					success: (res) => {
						try {
							if (res && res.data) {
								if (res.data.type == 1) {
									this_.tan_type = "success";
								} else {
									this_.tan_type = "error";
								}
								this_.tan_text = res.data.data || res.data.message || '操作完成';
								this_.$refs.popup.open('center');
								if(res.data.type == 1){
									setTimeout(function() {
										uni.navigateBack();
									}, 2000);
								}
							} else {
								this_.tan_type = "error";
								this_.tan_text = '提交失败，请重试';
								this_.$refs.popup.open('center');
							}
						} catch(error) {
							// 处理实名认证提交结果时出错
							this_.tan_type = "error";
							this_.tan_text = '提交失败，请重试';
							this_.$refs.popup.open('center');
						}
					},
					fail: (error) => {
						// 提交实名认证失败
						this_.tan_type = "error";
						this_.tan_text = '网络请求失败，请检查网络连接';
						this_.$refs.popup.open('center');
					}
				});
			},
			go_() {
				uni.navigateBack();
			}
		}
	}
</script>

<style>
	/* 页面容器 */
	.page-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		padding: 12px 12px;
		box-sizing: border-box;
		position: relative;
		overflow-x: hidden;
	}

	/* 立体错位网格背景 */
	.page-container::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 第一层网格 - 基础层（最前） */
			linear-gradient(0deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.08) 2px, transparent 2px),
			/* 第二层网格 - 中层错位 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 2px, transparent 2px),
			/* 第三层网格 - 后层大错位 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px);
		background-size: 
			80px 80px, 80px 80px,
			80px 80px, 80px 80px,
			80px 80px, 80px 80px;
		background-position:
			0 0, 0 0,
			30px 20px, 20px 30px,
			-40px 50px, 50px -40px;
		/* 增强立体感的阴影效果 */
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1));
		/* 从底部到顶部的渐变遮罩 */
		mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 40%, 
			rgba(0,0,0,0.5) 70%, 
			rgba(0,0,0,0.3) 90%, 
			rgba(0,0,0,0.1) 100%);
		-webkit-mask: linear-gradient(to top, 
			rgba(0,0,0,0.9) 0%, 
			rgba(0,0,0,0.7) 40%, 
			rgba(0,0,0,0.5) 70%, 
			rgba(0,0,0,0.3) 90%, 
			rgba(0,0,0,0.1) 100%);
		pointer-events: none;
		z-index: 0;
	}

	.page-container > * {
		position: relative;
		z-index: 1;
	}

	/* 立体网格数据装饰层 */
	.page-container::after {
		content: '';
		position: fixed;
		top: auto;
		left: 0;
		right: 0;
		bottom: 60px;
		height: 150px;
		background: 
			linear-gradient(0deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px);
		background-size: 
			50px 50px, 50px 50px,
			50px 50px, 50px 50px;
		background-position: 
			0 0, 0 0,
			20px 15px, 15px 20px;
		background-repeat: repeat;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
		pointer-events: none;
		z-index: 0;
		opacity: 0.5;
	}

	/* 顶部导航栏 */
	.header {
		height: 60px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		margin-bottom: 16px;
	}

	.header-left {
		width: 40px;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 8px;
		transition: background 0.2s ease;
		background: rgba(255, 255, 255, 0.1);
	}

	.header-left:active {
		background: rgba(255, 255, 255, 0.15);
		transform: scale(0.98);
	}

	.back-icon {
		width: 20px;
		height: 20px;
		filter: brightness(0) invert(1);
	}

	.header-title {
		font-size: 16px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.95);
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.header-right {
		width: 40px;
	}

	/* 卡片通用样式 */
	.info-card, .photo-card, .status-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 0;
		position: relative;
		overflow: hidden;
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		transition: all 0.3s ease;
	}

	/* 卡片头部 */
	.card-header {
		display: flex;
		align-items: center;
		padding: 16px 16px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(255, 255, 255, 0.03);
	}

	.header-title-text {
		color: rgba(255, 255, 255, 0.95);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 输入组 */
	.input-group {
		padding: 16px 16px;
	}

	.input-container {
		margin-bottom: 14px;
	}

	.input-container:last-child {
		margin-bottom: 0;
	}

	.form-input {
		width: 100%;
		height: 40px;
		border: 1px solid #e8e9ea;
		border-radius: 8px;
		padding: 0 14px;
		font-size: 14px;
		font-weight: 500;
		color: #2c3e50;
		background: #ffffff;
		transition: all 0.3s ease;
		box-sizing: border-box;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	}

	.form-input:focus {
		border-color: rgba(102, 126, 234, 0.6);
		background: #ffffff;
		outline: none;
		box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
	}

	.form-input.disabled {
		background: #f8f9fa;
		color: #95a5a6;
		cursor: not-allowed;
		border-color: #e8e9ea;
	}

	.form-input::placeholder {
		color: #95a5a6;
		font-weight: 500;
	}

	/* 照片网格 */
	.photo-grid {
		display: flex;
		gap: 14px;
		padding: 16px 16px;
	}

	.photo-item {
		flex: 1;
		cursor: pointer;
	}

	.photo-container {
		position: relative;
		height: 90px;
		border-radius: 10px;
		overflow: hidden;
		border: 2px dashed #e8e9ea;
		transition: all 0.3s ease;
		background: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	}

	.photo-container:hover {
		border-color: rgba(102, 126, 234, 0.6);
		background: rgba(102, 126, 234, 0.05);
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(102, 126, 234, 0.2);
	}

	.photo-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.photo-placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		text-align: center;
	}

	.placeholder-icon {
		width: 140px;
		height: 65px;
		opacity: 0.5;
		margin-bottom: 4px;
	}

	.placeholder-text {
		color: #7f8c8d;
		font-size: 11px;
		font-weight: 500;
	}

	.photo-overlay {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(102, 126, 234, 0.85);
		display: flex;
		align-items: center;
		justify-content: center;
		opacity: 0;
		transition: all 0.3s ease;
		backdrop-filter: blur(2px);
	}

	.photo-container:hover .photo-overlay {
		opacity: 1;
	}

	.overlay-text {
		color: #ffffff;
		font-size: 11px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
		letter-spacing: 0.3px;
	}

	/* 状态卡片 */
	.status-header {
		display: flex;
		align-items: center;
		padding: 16px 16px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.status-header.error {
		background: rgba(244, 67, 54, 0.1);
		border-bottom-color: rgba(244, 67, 54, 0.2);
	}

	.status-header.pending {
		background: rgba(255, 193, 7, 0.1);
		border-bottom-color: rgba(255, 193, 7, 0.2);
	}

	.status-header.success {
		background: rgba(76, 175, 80, 0.1);
		border-bottom-color: rgba(76, 175, 80, 0.2);
	}

	.status-icon {
		font-size: 18px;
		margin-right: 12px;
		filter: brightness(1.1);
	}

	.status-title {
		font-size: 13px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.95);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.status-content {
		padding: 16px 16px;
		color: rgba(255, 255, 255, 0.8);
		font-size: 12px;
		line-height: 1.5;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 确认按钮 */
	.confirm-button {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 8px;
		margin: 0 0 16px 0;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		position: relative;
		overflow: hidden;
		cursor: pointer;
	}

	.confirm-button:active {
		transform: scale(0.98);
		box-shadow: 
			0 2px 8px rgba(102, 126, 234, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
	}

	.confirm-text {
		color: #ffffff;
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.5px;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 10px 10px;
		}
		
		.header {
			margin-bottom: 12px;
		}
		
		.info-card, .photo-card, .status-card {
			margin: 0 0 12px 0;
		}
		
		.card-header {
			padding: 12px 12px;
		}
		
		.header-title-text {
			font-size: 13px;
		}
		
		.input-group {
			padding: 12px 12px;
		}
		
		.form-input {
			height: 40px;
			font-size: 14px;
		}
		
		.photo-grid {
			padding: 12px 12px;
			gap: 10px;
		}
		
		.photo-container {
			height: 90px;
		}
		
		.placeholder-icon {
			width: 120px;
			height: 55px;
		}
		
		.placeholder-text {
			font-size: 11px;
		}
		
		.confirm-button {
			margin: 0 0 12px 0;
			height: 44px;
		}
		
		.confirm-text {
			font-size: 14px;
		}
		
		.header-title {
			font-size: 16px;
		}
		
		.status-header {
			padding: 12px 12px;
		}
		
		.status-content {
			padding: 12px 12px;
		}
	}
</style>