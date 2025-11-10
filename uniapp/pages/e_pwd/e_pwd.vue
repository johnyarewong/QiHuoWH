<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('e_text1')}}</view>
			<view class="header-right"></view>
		</view>

		<!-- 密码类型选择卡片 -->
		<view class="type-card">
			<view class="tab-container">
				<view class="tab-button" :class="{'active': !selectd}" @click="selectd = 0">
					<text class="tab-text">{{$t('e_text2')}}</text>
				</view>
				<view class="tab-button" :class="{'active': selectd}" @click="selectd = 1">
					<text class="tab-text">{{$t('e_text3')}}</text>
				</view>
			</view>
		</view>

		<!-- 密码输入卡片 -->
		<view class="password-card">
			<view class="card-header">
				<view class="header-title-text">{{$t('e_text9')}}</view>
			</view>
			
			<view class="input-group">
				<view class="input-container">
					<input 
						v-model="upwd" 
						type="password" 
						:placeholder="$t('e_text5')" 
						class="password-input"
					/>
				</view>
				
				<view class="input-container">
					<input 
						v-model="upwd2" 
						type="password" 
						:placeholder="$t('e_text7')" 
						class="password-input"
					/>
				</view>
			</view>
		</view>

		<!-- 确认按钮 -->
		<view class="confirm-button" @click="qr()">
			<text class="confirm-text">{{$t('e_text8')}}</text>
		</view>

		<uni-popup ref="popup" type="message">
			<uni-popup-message :type="tan_type" :message="tan_text" :duration="2000"></uni-popup-message>
		</uni-popup>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				tan_type: "",
				tan_text: "",
				upwd: "",
				upwd2: "",
				selectd:0
			}
		},
		methods: {
			qr() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				if(!this.selectd){
					uni.request({
						url: '/api/index/login/respass',
						method: 'POST',
						data: {
							upwd: this.upwd,
							upwd2: this.upwd2,
							user_id: id
						},
						success: (res) => {
							if (res.data.type == 1) {
								this_.tan_type = "success";
								this_.tan_text = res.data.data;
								this_.$refs.popup.open('center');
								setTimeout(function() {
									uni.switchTab({
										url: '/pages/schema/schema'
									})
								}, 1000);
							}else{
								this_.tan_type = "error";
								this_.tan_text = res.data.data;
								this_.$refs.popup.open('center');
							}
						}
					})
					return;
				}else{
					
					uni.request({
						url: '/api/index/login/repaypass',
						method: 'POST',
						data: {
							upwd: this.upwd,
							upwd2: this.upwd2,
							user_id: id
						},
						success: (res) => {
							if (res.data.type == 1) {
								this_.tan_type = "success";
								this_.tan_text = res.data.data;
								this_.$refs.popup.open('center');
								return;
								setTimeout(function() {
									uni.switchTab({
										url: '/pages/schema/schema'
									})
								}, 1000);
							}else{
								this_.tan_type = "error";
								this_.tan_text = res.data.data;
								this_.$refs.popup.open('center');
							}
						}
					})
				}
				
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
	.type-card, .password-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 0;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		position: relative;
		overflow: hidden;
		transition: all 0.3s ease;
	}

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

	/* 选项卡容器 */
	.tab-container {
		display: flex;
		padding: 16px 16px;
		gap: 12px;
	}

	.tab-button {
		flex: 1;
		height: 40px;
		border-radius: 8px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(4px);
		cursor: pointer;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
	}

	.tab-button.active {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
	}

	.tab-text {
		font-size: 13px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.8);
		transition: color 0.3s ease;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.tab-button.active .tab-text {
		color: #ffffff;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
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

	.password-input {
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

	.password-input:focus {
		border-color: rgba(102, 126, 234, 0.6);
		background: #ffffff;
		outline: none;
		box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
	}

	.password-input::placeholder {
		color: #95a5a6;
		font-weight: 500;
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
		
		.type-card, .password-card {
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
		
		.password-input {
			height: 40px;
			font-size: 14px;
		}
		
		.tab-container {
			padding: 12px 12px;
			gap: 8px;
		}
		
		.tab-button {
			height: 40px;
		}
		
		.tab-text {
			font-size: 13px;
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
	}
</style>