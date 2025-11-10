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

		<!-- 银行卡信息卡片 -->
		<view class="bank-card" @click="go_tis">
			<!-- 银行信息区域 -->
			<view class="bank-header">
				<view class="bank-icon-wrapper">
					<view class="bank-icon">💳</view>
				</view>
				<view class="bank-type">
					<view class="bank-label">{{$t('ti2_text9')}}</view>
					<view class="bank-status">{{$t('ti2_text10')}}</view>
				</view>
				<view class="action-button">
					<view class="action-icon">›</view>
				</view>
			</view>
			
			<!-- 银行卡详情 -->
			<view class="bank-details">
				<view class="bank-info-row">
					<view class="info-label">{{$t('ti2_text11')}}</view>
					<view class="info-value" :class="{'loading': isLoading}">{{address || $t('ti2_text12')}}</view>
				</view>
				<view class="bank-info-row">
					<view class="info-label">{{$t('ti2_text13')}}</view>
					<view class="info-value card-number" :class="{'loading': isLoading}">{{scard || '****'}}</view>
				</view>
			</view>
		</view>

		<!-- 提现金额卡片 -->
		<view class="amount-card">
			<view class="card-header">
				<view class="card-title">{{$t('ti2_text1')}}</view>
			</view>
			
			<view class="input-container">
				<input 
					type="text" 
					:placeholder="$t('ti2_text2')" 
					class="amount-input" 
					v-model="money" 
					@input="set_money()"
				/>
			</view>
			
			<view class="balance-info">
				<text class="balance-label">{{$t('ti2_text3')}}：</text>
				<text class="balance-value" :class="{'loading': isLoading}">{{usermoney}}</text>
			</view>
		</view>

		<!-- 支付密码卡片 -->
		<view class="password-card">
			<view class="card-header">
				<view class="card-title">{{$t('ti2_text4')}}</view>
			</view>
			
			<view class="input-container">
				<input 
					type="password" 
					:placeholder="$t('ti2_text5')" 
					class="password-input" 
					v-model="paypwd"
				/>
			</view>
		</view>

		<!-- 确认按钮 -->
		<view class="confirm-button" @click="qr()">
			<text class="confirm-text">{{$t('ti2_text6')}}</text>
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
			accntno: "",
			accntnm: "",
			bank_nm: "",
			reg_par: "",
			money: "",
			money_s: "",
			usermoney: "",
			dis_: "display:none",
			paypwd: "",
			address: "",
			scard: "",
			isLoading: false,
		}
	},
		onLoad() {
			this.loading();
		},
		methods: {
			kai() {
				this.dis_ = "display:block";
			},
			q() {
				this.dis_ = "display:none";
			},
			qr() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				
				// 检查是否绑定了银行卡
				if (!this.accntno) {
					this_.tan_type = "error";
					this_.tan_text = "请先绑定银行卡信息";
					this_.$refs.popup.open('center');
					return;
				}
				
				if (!this.money) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('ti2_text7');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.paypwd) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('ti2_text8');
					this_.$refs.popup.open('center');
					return;
				}
				uni.request({
					url: '/api/index/user/cash',
					method: 'POST',
					data: {
						user_id: id,
						price: this.money,
						paypwd: this.paypwd,
					},
					success: (res) => {
						if (res.data && res.data.type == 1) {
							this_.tan_type = "success";
							this_.tan_text = res.data.data || "提现申请已提交";
							this_.$refs.popup.open('center');
							setTimeout(function() {
								uni.navigateBack();
							}, 2000);
						}else{
							this_.tan_type = "error";
							this_.tan_text = res.data && res.data.data ? res.data.data : "提现失败，请重试";
							this_.$refs.popup.open('center');
						}
						if(this_.paypwd){
							this_.dis_ = "display:none";
						}
					},
					fail: (err) => {
						// 提现请求失败
						this_.tan_type = "error";
						this_.tan_text = "网络错误，请重试";
						this_.$refs.popup.open('center');
					}
				})
			},
			set_money() {
				this.money_s = (this.money * this.reg_par / 100).toFixed(2);
			},
					loading() {
			let this_ = this;
			this_.isLoading = true;
			var id = "";
			uni.getStorage({
				key: 'id',
				success: res => {
					id = res.data
				}
			})
			
			let requestCount = 0;
			const totalRequests = 3;
			
			const checkComplete = () => {
				requestCount++;
				if (requestCount >= totalRequests) {
					this_.isLoading = false;
				}
			};
			
			uni.request({
				url: '/api/index/user/user_info',
				method: 'POST',
				data: {
					user_id: id
				},
				success: (res) => {
					if (res.data.type == 1) {
						this_.usermoney = res.data.data.usermoney;
					}
					checkComplete();
				},
				fail: () => {
					checkComplete();
				}
			})
			uni.request({
				url: '/api/index/Config/get_config',
				method: 'POST',
				data: {
					user_id: id,
					name: "reg_par",
				},
				success: (res) => {
					if (res.data.type == 1) {
						this_.reg_par = res.data.data.value;
					}
					checkComplete();
				},
				fail: () => {
					checkComplete();
				}
			})
			uni.request({
				url: '/api/index/user/user_bank_info',
				method: 'POST',
				data: {
					user_id: id
				},
				success: (res) => {
					if (res.data.type == 1 && res.data.data) {
						this_.accntno = res.data.data.accntno || '';
						this_.accntnm = res.data.data.accntnm || '';
						this_.bank_nm = res.data.data.bank_nm || '';
						this_.address = res.data.data.address || '';
						this_.scard = res.data.data.scard || '';
					} else {
						// 如果没有银行卡信息，设置默认值
						this_.accntno = '';
						this_.accntnm = '';
						this_.bank_nm = '';
						this_.address = '';
						this_.scard = '';
					}
					checkComplete();
				},
				fail: (err) => {
					// 获取银行卡信息失败
					// 设置默认值
					this_.accntno = '';
					this_.accntnm = '';
					this_.bank_nm = '';
					this_.address = '';
					this_.scard = '';
					checkComplete();
				}
			})
		},
			go_(){
				uni.navigateBack();
			},
			go_tis(){
				uni.navigateTo({
					url: '/pages/tis/tis'
				});
			},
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

	/* 银行卡信息卡片 */
	.bank-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 16px;
		display: flex;
		flex-direction: column;
		transition: all 0.3s ease;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		position: relative;
		overflow: hidden;
		cursor: pointer;
		min-height: 100px;
	}

	.bank-card:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);
		background: rgba(255, 255, 255, 0.1);
	}

	.bank-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(241, 196, 15, 0.5) 20%, 
				#f1c40f 50%, 
				rgba(241, 196, 15, 0.5) 80%, 
				transparent 100%);
		border-radius: 16px 16px 0 0;
	}

	.bank-card::after {
		content: '';
		position: absolute;
		top: 50%;
		right: -20px;
		width: 80px;
		height: 80px;
		background: 
			conic-gradient(from 45deg, 
				transparent 0deg, 
				rgba(241, 196, 15, 0.1) 90deg, 
				rgba(241, 196, 15, 0.2) 180deg, 
				rgba(241, 196, 15, 0.1) 270deg, 
				transparent 360deg);
		border-radius: 50%;
		transform: translateY(-50%);
		pointer-events: none;
		filter: blur(1px);
	}



	.bank-card:active {
		transform: translateY(2px) scale(0.99);
		box-shadow: 
			0 4px 20px rgba(26, 26, 26, 0.6),
			0 2px 8px rgba(241, 196, 15, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
	}

	/* 卡片装饰元素 */
	.card-decoration {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 4px;
		padding: 8px 0 4px 0;
		position: relative;
		z-index: 2;
	}

	.decoration-dot {
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background: 
			radial-gradient(circle, 
				rgba(241, 196, 15, 0.8) 0%, 
				rgba(241, 196, 15, 0.4) 70%, 
				transparent 100%);
		box-shadow: 
			0 0 4px rgba(241, 196, 15, 0.6),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
	}

	/* 银行头部信息 */
	.bank-header {
		display: flex;
		align-items: center;
		padding: 12px 18px 8px 18px;
		position: relative;
		z-index: 2;
	}

	.bank-icon-wrapper {
		width: 48px;
		height: 48px;
		border-radius: 14px;
		background: 
			linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0.05) 100%),
			radial-gradient(circle at 30% 30%, rgba(241, 196, 15, 0.3) 0%, transparent 70%);
		border: 2px solid rgba(241, 196, 15, 0.5);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 12px;
		box-shadow: 
			0 6px 16px rgba(241, 196, 15, 0.4),
			0 2px 6px rgba(0, 0, 0, 0.3),
			inset 0 1px 0 rgba(255, 255, 255, 0.4),
			inset 0 -1px 0 rgba(0, 0, 0, 0.2);
		position: relative;
		overflow: hidden;
	}

	.bank-icon-wrapper::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 2px;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(241, 196, 15, 0.8) 50%, 
				transparent 100%);
		border-radius: 14px 14px 0 0;
	}

	.icon-glow {
		position: absolute;
		top: 50%;
		left: 50%;
		width: 80%;
		height: 80%;
		background: 
			radial-gradient(circle, 
				rgba(241, 196, 15, 0.2) 0%, 
				transparent 70%);
		border-radius: 50%;
		transform: translate(-50%, -50%);
		pointer-events: none;
		animation: iconGlow 3s ease-in-out infinite;
	}

	@keyframes iconGlow {
		0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
		50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.1); }
	}

	.bank-icon {
		font-size: 28px;
		line-height: 1;
		font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
		text-align: center;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
		position: absolute;
		top: 35%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 2;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	/* 银行类型信息 */
	.bank-type {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.bank-label {
		color: #ffffff;
		font-size: 14px;
		font-weight: 600;
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.7),
			0 0 8px rgba(241, 196, 15, 0.4);
		letter-spacing: 0.5px;
	}

	.bank-status {
		color: rgba(241, 196, 15, 0.9);
		font-size: 11px;
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
		letter-spacing: 0.3px;
	}

	/* 操作按钮 */
	.action-button {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		width: 50px;
		height: 40px;
		background: transparent;
		border: none;
		border-radius: 50%;
		transition: all 0.2s ease;
		position: relative;
		overflow: hidden;
		padding-right: 8px;
	}

	.action-button:active {
		transform: scale(0.9);
		background: rgba(241, 196, 15, 0.2);
	}

	.action-icon {
		color: #f1c40f;
		font-size: 36px;
		font-weight: 400;
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.7),
			0 0 12px rgba(241, 196, 15, 0.8);
		line-height: 1;
		transition: all 0.2s ease;
	}

	.action-button:hover .action-icon {
		transform: translateX(4px);
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.7),
			0 0 16px rgba(241, 196, 15, 1);
	}

	/* 银行详情区域 */
	.bank-details {
		padding: 12px 18px 16px 18px;
		position: relative;
		z-index: 2;
		background: 
			linear-gradient(135deg, 
				rgba(255, 255, 255, 0.05) 0%, 
				rgba(255, 255, 255, 0.02) 50%, 
				rgba(0, 0, 0, 0.02) 100%);
		border-radius: 8px;
		margin: 8px 12px 0 12px;
		border: 1px solid rgba(241, 196, 15, 0.2);
	}

	.bank-info-row {
		display: flex;
		align-items: flex-start;
		margin-bottom: 10px;
		padding: 6px 8px;
		background: rgba(0, 0, 0, 0.1);
		border-radius: 6px;
	}

	.bank-info-row:last-child {
		margin-bottom: 0;
	}

	.info-label {
		color: rgba(241, 196, 15, 0.9);
		font-size: 12px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
		letter-spacing: 0.3px;
		min-width: 80px;
		flex-shrink: 0;
		margin-right: 12px;
	}

	.info-value {
		color: #ffffff;
		font-size: 13px;
		font-weight: 600;
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.6),
			0 0 8px rgba(255, 255, 255, 0.2);
		letter-spacing: 0.2px;
		flex: 1;
		word-break: break-all;
		line-height: 1.4;
		max-width: calc(100% - 92px);
	}

	.card-number {
		font-family: 'Courier New', monospace;
		letter-spacing: 1.5px;
		color: rgba(241, 196, 15, 1) !important;
		text-shadow: 
			0 1px 3px rgba(0, 0, 0, 0.8),
			0 0 12px rgba(241, 196, 15, 0.6) !important;
		font-weight: 700 !important;
	}

	/* 底部装饰线 */
	.card-bottom-decoration {
		height: 3px;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(241, 196, 15, 0.3) 20%, 
				rgba(241, 196, 15, 0.6) 50%, 
				rgba(241, 196, 15, 0.3) 80%, 
				transparent 100%);
		border-radius: 0 0 16px 16px;
		position: relative;
		z-index: 2;
	}

	/* 响应式设计 */
	@media screen and (max-width: 430px) {
		.bank-card {
			margin: 6px 12px;
			min-height: 110px;
		}

		.bank-header {
			padding: 10px 16px 6px 16px;
		}

		.bank-icon-wrapper {
			width: 44px;
			height: 44px;
			margin-right: 10px;
		}

		.bank-icon {
			font-size: 30px;
		}

		.bank-label {
		font-size: 13px;
		}

		.bank-status {
			font-size: 10px;
		}

		.action-button {
			width: 46px;
			height: 36px;
			padding-right: 6px;
		}

		.action-icon {
			font-size: 38px;
		}

		.bank-details {
			padding: 10px 16px 14px 16px;
			margin: 6px 10px 0 10px;
		}

		.bank-info-row {
			padding: 5px 6px;
			margin-bottom: 8px;
		}

		.info-label {
			font-size: 11px;
			min-width: 70px;
			margin-right: 10px;
		}

		.info-value {
			font-size: 12px;
			max-width: calc(100% - 80px);
		}

		.decoration-dot {
			width: 3px;
			height: 3px;
		}
	}

	/* 提现金额卡片 */
	.amount-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 16px 16px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		position: relative;
		overflow: hidden;
		transition: all 0.3s ease;
	}

	/* 支付密码卡片 */
	.password-card {
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 0 0 14px 0;
		padding: 16px 16px;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
		position: relative;
		overflow: hidden;
		transition: all 0.3s ease;
	}

	.card-header {
		display: flex;
		align-items: center;
		margin-bottom: 12px;
		padding-bottom: 8px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
	}

	.amount-icon-wrapper, .password-icon-wrapper {
		width: 32px;
		height: 32px;
		border-radius: 6px;
		background: 
			linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(33, 150, 243, 0.05) 100%);
		border: 1px solid rgba(33, 150, 243, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 8px;
	}

	.password-icon-wrapper {
		background: 
			linear-gradient(135deg, rgba(231, 76, 60, 0.1) 0%, rgba(231, 76, 60, 0.05) 100%);
		border-color: rgba(231, 76, 60, 0.1);
	}

	.amount-icon, .password-icon {
		width: 16px;
		height: 16px;
		filter: brightness(0) invert(0.2);
	}

	.amount-icon-text {
		font-size: 16px;
		font-weight: 700;
		color: #2196f3;
		text-shadow: 
			0 1px 3px rgba(33, 150, 243, 0.3),
			0 0 8px rgba(33, 150, 243, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
		font-family: "Microsoft YaHei", "PingFang SC", "Helvetica Neue", Arial, sans-serif;
	}

	.password-icon {
		filter: brightness(0) invert(0.2) sepia(1) hue-rotate(320deg) saturate(2);
	}

	.card-title {
		color: #ffffff;
		font-size: 14px;
		font-weight: 700;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
	}

	.input-container {
		margin-bottom: 10px;
	}

	.amount-input, .password-input {
		width: 100%;
		height: 38px;
		border: 1px solid #e8e9ea;
		border-radius: 6px;
		padding: 0 10px;
		font-size: 14px;
		font-weight: 600;
		color: #2c3e50;
		background: #ffffff;
		transition: all 0.3s ease;
		box-sizing: border-box;
	}

	.amount-input:focus {
		border-color: #f1c40f;
		background: rgba(241, 196, 15, 0.02);
		outline: none;
	}

	.password-input:focus {
		border-color: #e74c3c;
		background: rgba(231, 76, 60, 0.02);
		outline: none;
	}

	.amount-input::placeholder, .password-input::placeholder {
		color: #2c3e50;
		font-weight: 600;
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
		color: #ffffff;
		font-size: 12px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.balance-value {
		color: #f1c40f;
		font-size: 13px;
		font-weight: 700;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
	}

	/* 加载状态样式 */
	.loading {
		position: relative;
		overflow: hidden;
		color: transparent !important;
	}

	.loading::after {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
		animation: loading-shimmer 1.5s infinite;
		border-radius: 3px;
	}

	@keyframes loading-shimmer {
		0% {
			transform: translateX(-100%);
		}
		100% {
			transform: translateX(100%);
		}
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
		letter-spacing: 0.4px;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.bank-card {
			margin: 6px 12px;
			padding: 12px 14px;
		}
		
		.bank-icon-wrapper {
			width: 44px;
			height: 44px;
			margin-right: 12px;
		}
		
		.bank-icon {
			font-size: 26px;
		}
		
		.bank-name {
			font-size: 13px;
		}
		
		.bank-number {
			font-size: 11px;
		}
		
		.amount-card, .password-card {
			margin: 0 12px 8px;
			padding: 10px 8px;
		}
		
		.confirm-button {
			margin: 0 12px 12px;
			height: 34px;
		}
		
		.amount-input, .password-input {
			height: 34px;
			font-size: 13px;
		}
		
		.header-title {
			font-size: 16px;
		}
		
		.card-title {
			font-size: 13px;
		}

		.amount-icon-text {
			font-size: 18px;
		}
	}
</style>