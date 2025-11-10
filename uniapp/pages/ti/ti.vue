<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('ti_text1')}}</view>
			<view class="header-right"></view>
		</view>
		
		<!-- 绑定银行卡内容区域 -->
		<view class="content-area">
			<view class="ifnone" @click="go_tis()">
				<span class="if_1">+</span>
				<view class="if_2">{{$t('ti_text2')}}</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			}
		},
			onLoad() {
		// 移除自动跳转，让用户手动点击绑定银行卡
		// this.go_tis()
	},
		methods: {
			go_(){
				uni.navigateBack();
			},
			go_tis(){
				uni.navigateTo({
					url: '/pages/tis/tis'
				})
			}
		}
	}
</script>

<style>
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

	/* 内容区域 */
	.content-area {
		width: 100%;
		margin: 0;
		font-size: 14px;
	}

	.ifnone{
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border: 2px dashed rgba(102, 126, 234, 0.3);
		border-radius: 12px;
		text-align: center;
		padding: 24px 16px;
		transition: all 0.3s ease;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		cursor: pointer;
		position: relative;
		overflow: hidden;
	}

	.ifnone:hover {
		border-color: rgba(102, 126, 234, 0.6);
		background: rgba(102, 126, 234, 0.1);
		transform: translateY(-2px);
		box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
	}

	.ifnone::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.03) 100%);
		z-index: 0;
	}

	.ifnone > * {
		position: relative;
		z-index: 1;
	}

	.if_1{
		width: 100%;
		font-size: 50px;
		height: 50px;
		color: rgba(102, 126, 234, 0.8);
		line-height: 50px;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
		font-weight: 300;
		margin-bottom: 8px;
	}
	
	.if_2{
		font-size: 12px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.9);
		margin-bottom: 0;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		letter-spacing: 0.3px;
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 10px 10px;
		}
		
		.header {
			margin-bottom: 12px;
		}
		
		.header-title {
			font-size: 14px;
		}
		
		.ifnone {
			padding: 20px 12px;
		}
		
		.if_1 {
			font-size: 40px;
			height: 40px;
			line-height: 40px;
		}
		
		.if_2 {
			font-size: 11px;
		}
	}
</style>