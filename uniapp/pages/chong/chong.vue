<template>
	<view class="page-container" :class="'theme-' + currentTheme">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('chong_text1')}}</view>
			<view class="header-right"></view>
		</view>
		<!-- {{$t('chong_text5')}} -->
		<view class="amount-card">
			<view class="card-header">
				<view class="amount-icon-wrapper">
					<view class="amount-icon-text">￥</view>
				</view>
				<view class="amount-title">{{$t('chong_text2')}}</view>
			</view>
			
			<view class="input-container">
				<input 
					type="number" 
					:placeholder="$t('chong_text3')" 
					class="amount-input" 
					v-model="money"
				/>
			</view>
			
			<view class="balance-info">
				<text class="balance-label">{{$t('chong_text4')}}：</text>
				<text class="balance-value">{{usermoney}}</text>
			</view>
		</view>

		<!-- 温馨提示卡片 -->
		<view class="notice-card">
			<view class="notice-header">
				<view class="notice-icon">!</view>
				<view class="notice-title">{{$t('chong_text5')}}</view>
			</view>
			<view class="notice-content">{{$t('chong_text6')}}</view>
		</view>

		<!-- 确认按钮 -->
		<view class="confirm-button" @click="qr()">
			<text class="confirm-text">{{$t('chong_text7')}}</text>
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
				usermoney: "",
				WIDout_trade_no: "",
				money: "",
				paytype: 2,
				currentTheme: 'dark', // 当前主题：'light' 或 'dark'
			}
		},
		onLoad() {
			// 读取保存的主题设置
			try {
				const savedTheme = uni.getStorageSync('theme');
				if (savedTheme) {
					this.currentTheme = savedTheme;
				}
			} catch (e) {
				console.log('读取主题设置失败', e);
			}
			
			this.dan();
			this.user_info();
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
				if (!this.money) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('chong_text8');
					this_.$refs.popup.open('center');
					return;
				}
				api.post('index/user/addbalance', {
					user_id: id,
					uid: id,
					paytype: this.paytype,
					rechargemoney: this.money,
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							this_.tan_type = "success";
						}else{
							this_.tan_type = "error";
						}
						this_.tan_text = res.data.data;
						this_.$refs.popup.open('center');
						if(res.data.type == 1){
							setTimeout(function() {
								uni.switchTab({
									url: '/pages/api/api'
								})
							}, 2000);
						}
					}
				});
			},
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
						if (res.data.type == 1) {
							this_.usermoney = res.data.data.usermoney;
						}
					}
				});
			},
			dan() {
				var timestamp = Date.now();
				let str = '0123456789';
				var num = "";
				for(let i =0;i<4;i++){
					num +=str.charAt(Math.floor(Math.random() * str.length));
				}
				this.WIDout_trade_no = 2023 + timestamp + num;
			},
			go_(){
				uni.navigateBack();
			}
		}
	}
</script>

<style>
	/* ==================== 主题颜色变量 ==================== */
	
	/* 黑夜模式（默认） */
	.page-container.theme-dark {
		--bg-primary: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		--bg-card: rgba(255, 255, 255, 0.08);
		--text-primary: rgba(255, 255, 255, 0.95);
		--text-secondary: rgba(255, 255, 255, 0.8);
		--border-color: rgba(255, 255, 255, 0.1);
		--input-bg: #ffffff;
		--input-text: #2c3e50;
		--grid-color: rgba(255, 255, 255, 0.08);
	}
	
	/* 白天模式 */
	.page-container.theme-light {
		--bg-primary: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
		--bg-card: rgba(255, 255, 255, 0.95);
		--text-primary: #1a202c;
		--text-secondary: #4a5568;
		--border-color: rgba(0, 0, 0, 0.08);
		--input-bg: #ffffff;
		--input-text: #2c3e50;
		--grid-color: rgba(0, 0, 0, 0.03);
	}
	
	/* 页面容器 */
	.page-container {
		min-height: 100vh;
		background: var(--bg-primary);
		padding: 12px 12px;
		box-sizing: border-box;
		position: relative;
		overflow-x: hidden;
		transition: background 0.3s ease;
	}

	/* 立体错位网格背景 - 黑夜模式 */
	.page-container.theme-dark::before {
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

	/* 立体错位网格背景 - 白天模式 */
	.page-container.theme-light::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 第一层网格 - 基础层（最前） */
			linear-gradient(0deg, rgba(0, 0, 0, 0.05) 2px, transparent 2px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.05) 2px, transparent 2px),
			/* 第二层网格 - 中层错位 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.03) 2px, transparent 2px),
			/* 第三层网格 - 后层大错位 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.02) 2px, transparent 2px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.02) 2px, transparent 2px);
		background-size: 
			80px 80px, 80px 80px,
			80px 80px, 80px 80px,
			80px 80px, 80px 80px;
		background-position:
			0 0, 0 0,
			30px 20px, 20px 30px,
			-40px 50px, 50px -40px;
		/* 增强立体感的阴影效果 */
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.05));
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

	/* 立体网格数据装饰层 - 黑夜模式 */
	.page-container.theme-dark::after {
		content: '';
		position: fixed;
		top: auto;
		left: 0;
		right: 0;
		bottom: 60px; /* 从底部导航栏上方开始 */
		height: 150px; /* 限制高度 */
		background: 
			/* 底部立体网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			/* 错位背景网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px);
		background-size: 
			50px 50px, 50px 50px,
			50px 50px, 50px 50px;
		background-position: 
			0 0, 0 0,
			20px 15px, 15px 20px;
		background-repeat: repeat;
		/* 底部立体阴影 */
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
		pointer-events: none;
		z-index: 0;
		opacity: 0.5;
	}

	/* 立体网格数据装饰层 - 白天模式 */
	.page-container.theme-light::after {
		content: '';
		position: fixed;
		top: auto;
		left: 0;
		right: 0;
		bottom: 60px; /* 从底部导航栏上方开始 */
		height: 150px; /* 限制高度 */
		background: 
			/* 底部立体网格 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.04) 2px, transparent 2px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.04) 2px, transparent 2px),
			/* 错位背景网格 */
			linear-gradient(0deg, rgba(0, 0, 0, 0.02) 2px, transparent 2px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.02) 2px, transparent 2px);
		background-size: 
			50px 50px, 50px 50px,
			50px 50px, 50px 50px;
		background-position: 
			0 0, 0 0,
			20px 15px, 15px 20px;
		background-repeat: repeat;
		/* 底部立体阴影 */
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08));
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
		color: var(--text-primary);
		position: absolute;
		left: 50%;
		transform: translateX(-50%);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}

	.header-right {
		width: 40px;
	}

	/* 金额卡片 */
	.amount-card {
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 16px 16px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		position: relative;
		overflow: hidden;
		transition: all 0.3s ease;
		border: 1px solid var(--border-color);
	}

	.card-header {
		display: flex;
		align-items: center;
		margin-bottom: 12px;
		padding-bottom: 12px;
		border-bottom: 1px solid var(--border-color);
		background: var(--bg-card);
		margin: -16px -16px 12px -16px;
		padding: 16px 16px;
		transition: all 0.3s ease;
	}

	.amount-icon-wrapper {
		width: 32px;
		height: 32px;
		border-radius: 6px;
		background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(102, 126, 234, 0.05) 100%);
		border: 1px solid rgba(102, 126, 234, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 10px;
	}

	.amount-icon-text {
		font-size: 16px;
		font-weight: 700;
		color: rgba(235 192 18);
		text-shadow: 0 1px 3px rgba(102, 126, 234, 0.3);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: "Microsoft YaHei", "PingFang SC", "Helvetica Neue", Arial, sans-serif;
	}

	.amount-title {
		color: var(--text-primary);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}

	.input-container {
		margin-bottom: 10px;
	}

	.amount-input {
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

	.amount-input:focus {
		border-color: rgba(102, 126, 234, 0.6);
		background: #ffffff;
		outline: none;
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
	}

	.amount-input::placeholder {
		color: #95a5a6;
		font-weight: 500;
	}

	.balance-info {
		display: flex;
		align-items: center;
		padding: 6px 8px;
		background: rgba(26, 26, 26, 0.03);
		border-radius: 4px;
		gap: 4px;
	}

	.balance-label {
		color: var(--text-primary);
		font-size: 12px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}

	.balance-value {
		color: #f1c40f;
		font-size: 13px;
		font-weight: 700;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	/* 温馨提示卡片 */
	.notice-card {
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 10px;
		margin: 0 0 14px 0;
		padding: 14px 16px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		border: 1px solid var(--border-color);
		transition: all 0.3s ease;
	}

	.notice-header {
		display: flex;
		align-items: center;
		margin-bottom: 8px;
	}

	.notice-icon {
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background: rgba(102, 126, 234, 0.8);
		color: #ffffff;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 10px;
		font-weight: 600;
		margin-right: 8px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.notice-title {
		color: var(--text-primary);
		font-size: 12px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		transition: color 0.3s ease;
	}

	.notice-content {
		color: var(--text-secondary);
		font-size: 11px;
		line-height: 1.4;
		margin-left: 24px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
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
		
		.amount-card {
			margin: 0 0 12px 0;
			padding: 12px 12px;
		}
		
		.card-header {
			margin: -12px -12px 10px -12px;
			padding: 12px 12px;
		}
		
		.notice-card {
			margin: 0 0 12px 0;
			padding: 12px 12px;
		}
		
		.confirm-button {
			margin: 0 0 12px 0;
			height: 36px;
		}
		
		.amount-input {
			height: 36px;
			font-size: 13px;
		}
		
		.amount-title {
			font-size: 12px;
		}

		.amount-icon-text {
			font-size: 15px;
		}
		
		.confirm-text {
			font-size: 12px;
		}
	}

	/* ==================== 白天模式特殊处理 ==================== */
	
	/* 白天模式下的返回图标 */
	.page-container.theme-light .back-icon {
		filter: brightness(0) invert(0);
	}
	
	/* 白天模式下的头部左侧按钮 */
	.page-container.theme-light .header-left {
		background: rgba(0, 0, 0, 0.05);
	}
	
	.page-container.theme-light .header-left:active {
		background: rgba(0, 0, 0, 0.1);
	}
	
	/* 白天模式下的金额图标文字 - 保持金色 */
	.page-container.theme-light .amount-icon-text {
		color: rgb(235 192 18);
	}
	
	/* 白天模式下的余额数值 - 保持金色 */
	.page-container.theme-light .balance-value {
		color: #f1c40f;
	}
	
	/* 白天模式下的通知图标背景 */
	.page-container.theme-light .notice-icon {
		background: rgba(102, 126, 234, 0.9);
		color: #ffffff;
	}
	
	/* 白天模式下的确认按钮 */
	.page-container.theme-light .confirm-button {
		background: linear-gradient(135deg, rgb(174 109 183) 0%, rgb(174 109 183) 100%);
		box-shadow: 
			0 4px 16px rgba(174, 109, 183, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
	}
	
	.page-container.theme-light .confirm-button:active {
		box-shadow: 
			0 2px 8px rgba(174, 109, 183, 0.5),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
	}
	
	/* 白天模式下的输入框 */
	.page-container.theme-light .amount-input {
		background: #ffffff;
		border-color: rgba(0, 0, 0, 0.1);
		color: #2c3e50;
	}
	
	.page-container.theme-light .amount-input:focus {
		border-color: rgba(174, 109, 183, 0.6);
		box-shadow: 0 2px 8px rgba(174, 109, 183, 0.2);
	}
</style>