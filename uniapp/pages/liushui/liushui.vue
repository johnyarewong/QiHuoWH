<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('liushui_text1')}}</view>
			<view class="header-right"></view>
		</view>

		<!-- 流水记录列表 -->
		<view class="record-list" v-if="data && data.length > 0">
			<view class="record-card" v-for="(item, index) in data" :key="index">
				<!-- 卡片装饰元素 -->
				<view class="card-decoration">
					<view class="decoration-line"></view>
				</view>
				
				<!-- 记录内容 -->
				<view class="record-content">
					<!-- 金额和类型 -->
					<view class="amount-section">
						<view class="amount-wrapper">
							<view class="amount-icon" :class="item.bptype == 1 ? 'deposit' : 'withdraw'">
								{{item.bptype == 1 ? '+' : '-'}}
							</view>
							<view class="amount-info">
								<view class="amount-value" :class="item.bptype == 1 ? 'deposit' : 'withdraw'">
									{{item.bptype == 1 ? '+' : '-'}}{{item.bpprice}}
								</view>
								<view class="amount-type">
									{{item.bptype == 1 ? $t('liushui_text2') : $t('liushui_text3')}}
								</view>
							</view>
						</view>
					</view>

					<!-- 状态信息 -->
					<view class="status-section">
						<view class="status-badge" :class="getStatusClass(item)">
							<view class="status-dot"></view>
							<text class="status-text">{{getStatusText(item)}}</text>
						</view>
					</view>

					<!-- 详细信息 -->
					<view class="details-section">
						<view class="detail-row" v-if="item.bptype == 0 && item.remarks">
							<view class="detail-label">{{$t('liushui_text8')}}</view>
							<view class="detail-value">{{item.remarks}}</view>
						</view>
						<view class="detail-row">
							<view class="detail-label">{{$t('liushui_text9')}}</view>
							<view class="detail-value">{{item.bptime | dateFormat}}</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<!-- 空状态 -->
		<view class="empty-state" v-else-if="!isLoading">
			<view class="empty-icon">📋</view>
			<view class="empty-title">{{$t('liushui_text10')}}</view>
			<view class="empty-subtitle">{{$t('liushui_text11')}}</view>
		</view>

		<!-- 加载状态 -->
		<view class="loading-state" v-if="isLoading">
			<view class="loading-card" v-for="i in 3" :key="i">
				<view class="loading-shimmer"></view>
			</view>
		</view>
	</view>
</template>

<script>
	import api from '../../utils/api.js';
	
	export default {
		data() {
			return {
				data: [],
				isLoading: false,
			}
		},
		onLoad() {
			this.loadData();
		},
		methods: {
			loadData() {
				this.isLoading = true;
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.post('index/user/zijinliushui', {
					user_id: id
				}, {
					success: (res) => {
						this_.isLoading = false;
						if (res.data.type == 1) {
							this_.data = res.data.data || [];
						} else {
							this_.data = [];
						}
					},
					fail: () => {
						this_.isLoading = false;
						this_.data = [];
					}
				});
			},
			getStatusClass(item) {
				if (item.bptype == 0 && item.isverified == 0) {
					return 'pending';
				} else if (item.bptype == 1 && item.isverified == 1) {
					return 'success';
				} else if (item.isverified == 2) {
					return 'failed';
				}
				return 'success';
			},
			getStatusText(item) {
				if (item.bptype == 0 && item.isverified == 0) {
					return this.$t('liushui_text5');
				} else if (item.bptype == 1 && item.isverified == 1) {
					return this.$t('liushui_text6');
				} else if (item.isverified == 2) {
					return this.$t('liushui_text7');
				}
				return this.$t('liushui_text6');
			},
			go_(){
				uni.navigateBack();
			},
		},
		filters: {
			//过滤器 用于格式化时间
			dateFormat: function(value) {
				var date = new Date(value * 1000); //时间戳为10位需*1000，时间戳为13位的话不需乘1000
				var year = date.getFullYear();
				var month = ("0" + (date.getMonth() + 1)).slice(-2);
				var sdate = ("0" + date.getDate()).slice(-2);
				var hour = ("0" + date.getHours()).slice(-2);
				var minute = ("0" + date.getMinutes()).slice(-2);
				var second = ("0" + date.getSeconds()).slice(-2);
				// 拼接
				var result = year + "-" + month + "-" + sdate + ' ' + hour + ':' + minute + ':' + second
				// 返回
				return result;
			},
		},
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

	/* 记录列表容器 */
	.record-list {
		padding: 0 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	/* 记录卡片 */
	.record-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 0;
		position: relative;
		overflow: hidden;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		transition: all 0.3s ease;
	}

	.record-card:active {
		transform: scale(0.98);
		background: rgba(255, 255, 255, 0.12);
		box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
	}

	/* 卡片装饰 */
	.card-decoration {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 3px;
		z-index: 1;
	}

	.decoration-line {
		width: 100%;
		height: 100%;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(102, 126, 234, 0.6) 20%, 
				rgba(118, 75, 162, 0.6) 50%, 
				rgba(102, 126, 234, 0.6) 80%, 
				transparent 100%);
		border-radius: 12px 12px 0 0;
	}

	/* 记录内容 */
	.record-content {
		padding: 16px 18px;
		position: relative;
		z-index: 2;
	}

	/* 金额区域 */
	.amount-section {
		margin-bottom: 12px;
	}

	.amount-wrapper {
		display: flex;
		align-items: center;
		gap: 12px;
	}

	.amount-icon {
		width: 48px;
		height: 48px;
		border-radius: 12px;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 24px;
		font-weight: 700;
		color: #ffffff;
		position: relative;
		box-shadow: 
			0 4px 12px rgba(0, 0, 0, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
	}

	.amount-icon.deposit {
		background: 
			linear-gradient(135deg, #00c851 0%, #007e33 100%);
		box-shadow: 
			0 4px 12px rgba(0, 200, 81, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
	}

	.amount-icon.withdraw {
		background: 
			linear-gradient(135deg, #ff4444 0%, #cc0000 100%);
		box-shadow: 
			0 4px 12px rgba(255, 68, 68, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
	}

	.amount-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.amount-value {
		font-size: 16px;
		font-weight: 700;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	.amount-value.deposit {
		color: #00c851;
	}

	.amount-value.withdraw {
		color: #ff4444;
	}

	.amount-type {
		color: rgba(255, 255, 255, 0.7);
		font-size: 11px;
		font-weight: 500;
		text-transform: uppercase;
		letter-spacing: 0.5px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 状态区域 */
	.status-section {
		margin-bottom: 12px;
		display: flex;
		justify-content: flex-end;
	}

	.status-badge {
		display: flex;
		align-items: center;
		gap: 6px;
		padding: 4px 8px;
		border-radius: 12px;
		font-size: 11px;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.3px;
	}

	.status-badge.pending {
		background: rgba(255, 193, 7, 0.1);
		color: #ff8f00;
		border: 1px solid rgba(255, 193, 7, 0.3);
	}

	.status-badge.success {
		background: rgba(76, 175, 80, 0.1);
		color: #388e3c;
		border: 1px solid rgba(76, 175, 80, 0.3);
	}

	.status-badge.failed {
		background: rgba(244, 67, 54, 0.1);
		color: #d32f2f;
		border: 1px solid rgba(244, 67, 54, 0.3);
	}

	.status-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
		box-shadow: 0 0 4px currentColor;
	}

	.status-text {
		font-size: 10px;
		font-weight: 600;
	}

	/* 详细信息区域 */
	.details-section {
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		padding-top: 12px;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.detail-row {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 12px;
	}

	.detail-label {
		color: rgba(255, 255, 255, 0.6);
		font-size: 11px;
		font-weight: 600;
		flex-shrink: 0;
		min-width: 60px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	.detail-value {
		color: rgba(255, 255, 255, 0.9);
		font-size: 11px;
		font-weight: 500;
		text-align: right;
		flex: 1;
		word-break: break-all;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 空状态 */
	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 60px 20px;
		min-height: 50vh;
	}

	.empty-icon {
		font-size: 48px;
		margin-bottom: 16px;
		opacity: 0.6;
		filter: grayscale(1) brightness(0.8);
	}

	.empty-title {
		color: rgba(255, 255, 255, 0.9);
		font-size: 14px;
		font-weight: 600;
		margin-bottom: 8px;
		text-align: center;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.empty-subtitle {
		color: rgba(255, 255, 255, 0.7);
		font-size: 12px;
		text-align: center;
		line-height: 1.4;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 加载状态 */
	.loading-state {
		padding: 0 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.loading-card {
		height: 120px;
		border-radius: 12px;
		background: rgba(255, 255, 255, 0.05);
		backdrop-filter: blur(8px);
		position: relative;
		overflow: hidden;
	}

	.loading-shimmer {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
		animation: loading-shimmer 1.5s infinite;
	}

	@keyframes loading-shimmer {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.page-container {
			padding: 10px 10px;
		}
		
		.header {
			margin-bottom: 12px;
		}
		
		.record-list {
			padding: 0 0;
			gap: 8px;
		}
		
		.record-card {
			border-radius: 10px;
		}
		
		.record-content {
			padding: 12px 14px;
		}
		
		.amount-icon {
			width: 42px;
			height: 42px;
			font-size: 20px;
		}
		
		.amount-value {
			font-size: 18px;
		}
		
		.amount-type {
			font-size: 11px;
		}
		
		.detail-label, .detail-value {
			font-size: 11px;
		}
		
		.header-title {
			font-size: 16px;
		}
		
		.empty-icon {
			font-size: 42px;
		}
		
		.empty-title {
			font-size: 14px;
		}
		
		.empty-subtitle {
			font-size: 12px;
		}
	}
</style>