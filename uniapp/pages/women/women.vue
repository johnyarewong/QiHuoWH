<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('women_text1')}}</view>
			<view class="header-right"></view>
		</view>

		<!-- 关于我们内容卡片 -->
		<view class="content-card">
			<view class="card-header">
				<view class="header-title-text">{{$t('women_text2')}}</view>
			</view>
			
			<view class="content-container">
				<view class="content-text" v-if="text">{{text}}</view>
				<view class="loading-placeholder" v-else>
					<view class="loading-animation"></view>
					<text class="loading-text">{{$t('women_text3')}}</text>
				</view>
			</view>
		</view>

		<!-- 公司信息卡片 -->
		<view class="info-card">
			<view class="card-header">
				<view class="header-title-text">{{$t('women_text4')}}</view>
			</view>
			
			<view class="info-content">
				<view class="info-item">
					<view class="info-label">{{$t('women_text5')}}</view>
					<view class="info-value">www.fca-trade.com</view>
				</view>
				<view class="info-item">
					<view class="info-label">{{$t('women_text6')}}</view>
					<view class="info-value">{{$t('women_text7')}}</view>
				</view>
				<view class="info-item">
					<view class="info-label">{{$t('women_text8')}}</view>
					<view class="info-value">{{$t('women_text9')}}</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				text: "",
			}
		},
		onLoad() {
			this.get_gong();
		},
		methods: {
			get_gong() {
				let this_ = this;
				api.post('index/Config/index', {
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							if(this_.$t('locale.auto') == "English"){
								this_.text = res.data.data[5].value;
							} else if(this_.$t('locale.auto') == "Chinese"){
								this_.text = res.data.data[4].value;
							}else{
								this_.text = res.data.data[8].value;
							}
						}
					}
				});
			},
			go_(){
				uni.navigateBack();
			},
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
	.content-card, .info-card {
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

	/* 内容容器 */
	.content-container {
		padding: 16px 16px;
		min-height: 120px;
	}

	.content-text {
		color: rgba(255, 255, 255, 0.9);
		font-size: 13px;
		line-height: 1.6;
		letter-spacing: 0.3px;
		text-align: justify;
		word-break: break-word;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 加载状态 */
	.loading-placeholder {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 24px;
	}

	.loading-animation {
		width: 32px;
		height: 32px;
		border: 3px solid rgba(102, 126, 234, 0.2);
		border-top: 3px solid rgba(102, 126, 234, 0.8);
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin-bottom: 12px;
	}

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}

	.loading-text {
		color: rgba(255, 255, 255, 0.7);
		font-size: 11px;
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 信息内容 */
	.info-content {
		padding: 16px 16px;
	}

	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 10px 14px;
		background: rgba(255, 255, 255, 0.05);
		border-radius: 8px;
		margin-bottom: 10px;
		backdrop-filter: blur(4px);
	}

	.info-item:last-child {
		margin-bottom: 0;
	}

	.info-label {
		color: rgba(255, 255, 255, 0.7);
		font-size: 11px;
		font-weight: 500;
		flex-shrink: 0;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.info-value {
		color: rgba(255, 255, 255, 0.95);
		font-size: 12px;
		font-weight: 600;
		text-align: right;
		flex: 1;
		margin-left: 12px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 10px 10px;
		}
		
		.header {
			margin-bottom: 12px;
		}
		
		.content-card, .info-card {
			margin: 0 0 12px 0;
		}
		
		.card-header {
			padding: 12px 12px;
		}
		
		.header-title-text {
			font-size: 12px;
		}
		
		.content-container {
			padding: 12px 12px;
			min-height: 100px;
		}
		
		.content-text {
			font-size: 12px;
		}
		
		.info-content {
			padding: 12px 12px;
		}
		
		.info-item {
			padding: 8px 10px;
		}
		
		.info-label {
			font-size: 10px;
		}
		
		.info-value {
			font-size: 11px;
		}
		
		.header-title {
			font-size: 16px;
		}
		
		.loading-animation {
			width: 24px;
			height: 24px;
		}
		
		.loading-text {
			font-size: 10px;
		}
	}
</style>