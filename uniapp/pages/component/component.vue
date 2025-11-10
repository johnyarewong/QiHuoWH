<template>
	<view class="container">
		<!-- 头部 -->
		<view class="header">
			<view class="header-title">{{$t('investment_products_title')}}</view>
			<view class="header-subtitle">{{$t('investment_subtitle')}}</view>
		</view>
		
		<!-- 资产概览卡片 -->
		<view class="asset-card">
			<view class="asset-header">
				<text class="asset-label">{{$t('component_text1')}}</text>
			</view>
			<view class="asset-amount">{{lixibao}}</view>
			<view class="asset-daily">
				<text class="daily-label">{{$t('component_text2')}} </text>
				<text class="daily-value">{{before_shouyi}}</text>
			</view>
			
			<view class="asset-info-row">
				<view class="asset-info-item">
					<text class="info-label-small">{{$t('component_text3')}}</text>
					<text class="info-value-small">{{shouyi}}</text>
				</view>
				<view class="asset-info-item">
					<text class="info-label-small">{{$t('component_text4')}}</text>
					<text class="info-value-small">{{lixibao_lv}}</text>
				</view>
			</view>
			
			<view class="asset-buttons">
				<view class="btn-transfer-in" @click="ru()">
					<text class="btn-transfer-text">{{$t('component_text5')}}</text>
				</view>
				<view class="btn-transfer-out" @click="chu()">
					<text class="btn-transfer-text">{{$t('component_text6')}}</text>
				</view>
			</view>
			
			<view class="records-link" @click="showRecords = !showRecords">
				<text class="records-text">{{$t('component_text7')}}</text>
				<text class="records-arrow">{{ showRecords ? '∧' : '∨' }}</text>
			</view>
			
			<!-- 收益记录列表 -->
			<view class="records-list" v-if="showRecords && shouyi_list.length > 0">
				<view class="records-header">
					<text class="records-col">{{$t('component_text8')}}</text>
					<text class="records-col">{{$t('component_text9')}}</text>
				</view>
				<view class="records-item" v-for="(item, index) in shouyi_list" :key="index">
					<text class="records-col">{{item.time | dateFormat}}</text>
					<text class="records-col amount">{{item.shouyi}}</text>
				</view>
			</view>
		</view>
		
		<!-- 产品列表标题 -->
		<view class="product-section-title">
			<text class="section-title-text">{{$t('hot_products')}}</text>
		</view>
		
		<!-- 产品列表 -->
		<view class="product-list">
			<view class="product-card" v-for="(item, index) in productList" :key="index">
				<view class="card-header">
					<text class="product-name">{{item.name}}</text>
					<view class="hot-tag" v-if="item.isHot">
						<text class="hot-text">{{$t('hot_tag')}}</text>
					</view>
				</view>
				
				<view class="card-content">
					<view class="coin-info">
						<view class="coin-icon">
							<image :src="item.icon" mode="aspectFill" class="coin-img"></image>
						</view>
						<view class="coin-name">{{item.coinName}}</view>
					</view>
					
					<view class="product-info">
						<view class="info-item">
							<text class="info-label">{{$t('daily_rate_label')}}</text>
							<text class="info-value rate">{{item.dailyRate}} %</text>
						</view>
						<view class="info-item">
							<text class="info-label">{{$t('lock_period_label')}}</text>
							<text class="info-value days">{{item.lockDays}}</text>
						</view>
						<view class="info-item">
							<text class="info-label">{{$t('min_amount_label')}}</text>
							<text class="info-value amount">{{item.minAmount}}</text>
						</view>
					</view>
				</view>
				
				<view class="card-footer">
					<view class="btn-purchase" @click="showPurchaseDialog(item)">
						<text class="btn-text">{{$t('purchase_btn')}}</text>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 申购弹窗 -->
		<view class="modal-overlay" v-if="showModal" @click="closeModal">
			<view class="modal-content" @click.stop>
				<view class="modal-header">
					<text class="modal-title">{{currentProduct.name}}</text>
					<view class="modal-close" @click="closeModal">×</view>
				</view>
				
				<view class="modal-body">
					<view class="modal-info">
						<text class="modal-label">预计日产:</text>
						<text class="modal-value">{{currentProduct.dailyRate}}%</text>
					</view>
					<view class="modal-info">
						<text class="modal-label">锁仓期至:</text>
						<text class="modal-value">{{currentProduct.lockDays}}</text>
					</view>
					<view class="modal-info">
						<text class="modal-label">起投金额:</text>
						<text class="modal-value">{{currentProduct.minAmount}}</text>
					</view>
					
					<view class="input-group">
						<text class="input-label">申购金额</text>
						<input type="number" class="modal-input" v-model="purchaseAmount" placeholder="请输入申购金额"/>
					</view>
				</view>
				
				<view class="modal-footer">
					<view class="btn-cancel" @click="closeModal">
						<text class="btn-text-secondary">取消</text>
					</view>
					<view class="btn-confirm" @click="confirmPurchase">
						<text class="btn-text">确认申购</text>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 转入/取出弹窗 -->
		<view class="modal-overlay" v-if="showTransferModal" @click="closeTransferModal">
			<view class="modal-content" @click.stop>
				<view class="modal-header">
					<text class="modal-title">{{transferTitle}}</text>
					<view class="modal-close" @click="closeTransferModal">×</view>
				</view>
				
				<view class="modal-body">
					<view class="input-group">
						<text class="input-label">金额</text>
						<input type="number" class="modal-input" v-model="transferAmount" placeholder="请输入金额"/>
					</view>
				</view>
				
				<view class="modal-footer">
					<view class="btn-cancel" @click="closeTransferModal">
						<text class="btn-text-secondary">取消</text>
					</view>
					<view class="btn-confirm" @click="confirmTransfer">
						<text class="btn-text">确认</text>
					</view>
				</view>
			</view>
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
				showModal: false,
				purchaseAmount: "",
				currentProduct: {},
				// 转入/取出相关
				showTransferModal: false,
				transferAmount: "",
				transferTitle: "",
				transferType: 0, // 1-转入  2-取出
				// 资产数据
				lixibao: "0",
				lixibao_lv: "0",
				before_shouyi: "0",
				shouyi: "0",
				shouyi_list: [],
				showRecords: false,
				// 假数据 - 投资产品列表
				productList: [
					{
						id: 1,
						name: "Bitcoin Staking-D365",
						coinName: "USDT",
						icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
						dailyRate: "0.45",
						lockDays: "10,000",
						minAmount: "100",
						isHot: true
					},
					{
						id: 2,
						name: "Bitcoin Staking-D180",
						coinName: "USDT",
						icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
						dailyRate: "0.3",
						lockDays: "10,000",
						minAmount: "100",
						isHot: false
					},
					{
						id: 3,
						name: "Ethereum Staking-D90",
						coinName: "USDT",
						icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
						dailyRate: "0.25",
						lockDays: "5,000",
						minAmount: "50",
						isHot: true
					},
					{
						id: 4,
						name: "USDT理财-D30",
						coinName: "USDT",
						icon: "https://cryptologos.cc/logos/tether-usdt-logo.png",
						dailyRate: "0.15",
						lockDays: "1,000",
						minAmount: "10",
						isHot: false
					},
					{
						id: 5,
						name: "BNB Staking-D60",
						coinName: "USDT",
						icon: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
						dailyRate: "0.35",
						lockDays: "3,000",
						minAmount: "200",
						isHot: true
					}
				]
			}
		},
		onLoad() {
			this.loading();
		},
		onShow() {
			this.loading();
		},
		methods: {
			// 加载资产数据
			loading() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				uni.request({
					url: '/api/index/user/user_info',
					method: 'POST',
					data: {
						user_id: id
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.lixibao = res.data.data.lixibao;
							this_.lixibao_lv = res.data.data.lixibao_lv;
						}
					}
				})
				uni.request({
					url: '/api/index/user/lixibao_shou',
					method: 'POST',
					data: {
						user_id: id
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.before_shouyi = res.data.data.before_shouyi;
							this_.shouyi = res.data.data.shouyi;
							this_.shouyi_list = res.data.data.shouyi_list;
						}
					}
				})
			},
			
			// 转入
			ru() {
				this.transferTitle = "转入";
				this.transferType = 1;
				this.showTransferModal = true;
				this.transferAmount = "";
			},
			
			// 取出
			chu() {
				this.transferTitle = "取出";
				this.transferType = 2;
				this.showTransferModal = true;
				this.transferAmount = "";
			},
			
			// 关闭转入/取出弹窗
			closeTransferModal() {
				this.showTransferModal = false;
				this.transferAmount = "";
			},
			
			// 确认转入/取出
			confirmTransfer() {
				if (!this.transferAmount || parseFloat(this.transferAmount) <= 0) {
					this.tan_type = "error";
					this.tan_text = "请输入有效的金额";
					this.$refs.popup.open('center');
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
				var url = "";
				if(this.transferType == 1){
					url = '/api/index/order/lixibao_in';
				}else{
					url = '/api/index/order/lixibao_out';
				}
				uni.request({
					url: url,
					method: 'POST',
					data: {
						user_id: id,
						money: this.transferAmount,
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.tan_type = "success";
						}else{
							this_.tan_type = "error";
						}
						this_.tan_text = res.data.data;
						this_.$refs.popup.open('center');
						this_.closeTransferModal();
						this_.loading();
					}
				})
			},
			
			// 显示申购弹窗
			showPurchaseDialog(product) {
				this.currentProduct = product;
				this.showModal = true;
				this.purchaseAmount = "";
			},
			
			// 关闭申购弹窗
			closeModal() {
				this.showModal = false;
				this.purchaseAmount = "";
			},
			
			// 确认申购
			confirmPurchase() {
				if (!this.purchaseAmount || parseFloat(this.purchaseAmount) <= 0) {
					this.tan_type = "error";
					this.tan_text = "请输入有效的申购金额";
					this.$refs.popup.open('center');
					return;
				}
				
				const minAmount = parseFloat(this.currentProduct.minAmount);
				if (parseFloat(this.purchaseAmount) < minAmount) {
					this.tan_type = "error";
					this.tan_text = `最低申购金额为 ${minAmount} USDT`;
					this.$refs.popup.open('center');
					return;
				}
				
				// 这里可以调用真实的API接口
				// 模拟申购成功
				this.tan_type = "success";
				this.tan_text = `成功申购 ${this.purchaseAmount} USDT`;
				this.$refs.popup.open('center');
				
				this.closeModal();
				
				// 可以在这里调用真实API
				/*
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				uni.request({
					url: '/api/index/order/product_purchase',
					method: 'POST',
					data: {
						user_id: id,
						product_id: this.currentProduct.id,
						amount: this.purchaseAmount,
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.tan_type = "success";
							this_.tan_text = res.data.data;
						} else {
							this_.tan_type = "error";
							this_.tan_text = res.data.data;
						}
						this_.$refs.popup.open('center');
						this_.closeModal();
					}
				})
				*/
			}
		},
		filters: {
			// 过滤器 用于格式化时间
			dateFormat: function(value) {
				var date = new Date(value * 1000); // 时间戳为10位需*1000，时间戳为13位的话不需乘1000
				var year = date.getFullYear();
				var month = ("0" + (date.getMonth() + 1)).slice(-2);
				var sdate = ("0" + date.getDate()).slice(-2);
				var hour = ("0" + date.getHours()).slice(-2);
				var minute = ("0" + date.getMinutes()).slice(-2);
				var second = ("0" + date.getSeconds()).slice(-2);
				// 拼接
				var result = year + "-" + month + "-" + sdate
				// 返回
				return result;
			},
		}
	}
</script>

<style scoped>
	/* 容器 */
	.container {
		min-height: 100vh;
		background: linear-gradient(180deg, #f5f7fa 0%, #e8ecf1 100%);
		padding-bottom: 20px;
	}
	
	/* 头部 */
	.header {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		padding: 40px 20px 30px;
		text-align: center;
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
	}
	
	.header-title {
		font-size: 28px;
		font-weight: bold;
		color: #ffffff;
		margin-bottom: 8px;
	}
	
	.header-subtitle {
		font-size: 14px;
		color: rgba(255, 255, 255, 0.9);
	}
	
	/* 资产概览卡片 */
	.asset-card {
		background: #ffffff;
		margin: 15px;
		margin-top: -20px;
		border-radius: 16px;
		padding: 25px 20px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
		position: relative;
		z-index: 10;
	}
	
	.asset-header {
		text-align: center;
		margin-bottom: 8px;
	}
	
	.asset-label {
		font-size: 14px;
		color: #666666;
	}
	
	.asset-amount {
		text-align: center;
		font-size: 36px;
		font-weight: bold;
		color: #333333;
		margin-bottom: 8px;
	}
	
	.asset-daily {
		text-align: center;
		background: #fff7e6;
		padding: 8px 20px;
		border-radius: 20px;
		margin: 0 auto 20px;
		display: inline-block;
		width: auto;
		margin-left: 50%;
		transform: translateX(-50%);
	}
	
	.daily-label {
		font-size: 13px;
		color: #999999;
	}
	
	.daily-value {
		font-size: 15px;
		color: #fa8c16;
		font-weight: bold;
	}
	
	.asset-info-row {
		display: flex;
		justify-content: space-around;
		padding: 15px 0;
		border-top: 1px solid #f0f0f0;
		border-bottom: 1px solid #f0f0f0;
		margin-bottom: 20px;
	}
	
	.asset-info-item {
		text-align: center;
	}
	
	.info-label-small {
		display: block;
		font-size: 13px;
		color: #999999;
		margin-bottom: 5px;
	}
	
	.info-value-small {
		display: block;
		font-size: 16px;
		font-weight: bold;
		color: #333333;
	}
	
	.asset-buttons {
		display: flex;
		gap: 12px;
		margin-bottom: 15px;
	}
	
	.btn-transfer-in {
		flex: 1;
		background: linear-gradient(135deg, #1890ff 0%, #36cfc9 100%);
		padding: 14px 0;
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 12px rgba(24, 144, 255, 0.3);
	}
	
	.btn-transfer-out {
		flex: 1;
		background: linear-gradient(135deg, #faad14 0%, #ffc53d 100%);
		padding: 14px 0;
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 12px rgba(250, 173, 20, 0.3);
	}
	
	.btn-transfer-text {
		font-size: 16px;
		font-weight: bold;
		color: #ffffff;
	}
	
	.records-link {
		display: flex;
		justify-content: center;
		align-items: center;
		padding: 12px 0;
		cursor: pointer;
	}
	
	.records-text {
		font-size: 14px;
		color: #667eea;
		margin-right: 5px;
	}
	
	.records-arrow {
		font-size: 12px;
		color: #667eea;
	}
	
	.records-list {
		margin-top: 15px;
		border-top: 1px solid #f0f0f0;
		padding-top: 15px;
	}
	
	.records-header {
		display: flex;
		justify-content: space-between;
		padding: 10px 0;
		border-bottom: 1px solid #f0f0f0;
	}
	
	.records-col {
		flex: 1;
		text-align: center;
		font-size: 14px;
		color: #999999;
	}
	
	.records-item {
		display: flex;
		justify-content: space-between;
		padding: 12px 0;
		border-bottom: 1px solid #f8f8f8;
	}
	
	.records-item .records-col {
		color: #333333;
	}
	
	.records-item .records-col.amount {
		color: #52c41a;
		font-weight: bold;
	}
	
	/* 产品列表标题 */
	.product-section-title {
		padding: 20px 15px 10px;
	}
	
	.section-title-text {
		font-size: 18px;
		font-weight: bold;
		color: #333333;
		position: relative;
		padding-left: 12px;
	}
	
	.section-title-text::before {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		transform: translateY(-50%);
		width: 4px;
		height: 18px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border-radius: 2px;
	}
	
	/* 产品列表 */
	.product-list {
		padding: 0 15px 15px;
	}
	
	/* 产品卡片 */
	.product-card {
		background: #ffffff;
		border-radius: 12px;
		margin-bottom: 15px;
		padding: 20px;
		box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
		transition: all 0.3s ease;
	}
	
	/* 卡片头部 */
	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20px;
		padding-bottom: 15px;
		border-bottom: 1px solid #f0f0f0;
	}
	
	.product-name {
		font-size: 18px;
		font-weight: bold;
		color: #333333;
	}
	
	.hot-tag {
		background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%);
		padding: 4px 12px;
		border-radius: 12px;
	}
	
	.hot-text {
		font-size: 12px;
		color: #ffffff;
	}
	
	/* 卡片内容 */
	.card-content {
		margin-bottom: 20px;
	}
	
	.coin-info {
		display: flex;
		align-items: center;
		margin-bottom: 20px;
	}
	
	.coin-icon {
		width: 50px;
		height: 50px;
		border-radius: 50%;
		background: linear-gradient(135deg, #f6d365 0%, #fda085 100%);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 15px;
	}
	
	.coin-img {
		width: 35px;
		height: 35px;
		border-radius: 50%;
	}
	
	.coin-name {
		font-size: 20px;
		font-weight: bold;
		color: #333333;
	}
	
	.product-info {
		background: #f8f9fa;
		border-radius: 8px;
		padding: 15px;
	}
	
	.info-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}
	
	.info-item:last-child {
		margin-bottom: 0;
	}
	
	.info-label {
		font-size: 14px;
		color: #666666;
	}
	
	.info-value {
		font-size: 15px;
		font-weight: bold;
		color: #333333;
	}
	
	.info-value.rate {
		color: #52c41a;
		font-size: 18px;
	}
	
	.info-value.days {
		color: #667eea;
	}
	
	.info-value.amount {
		color: #fa8c16;
	}
	
	/* 卡片底部 */
	.card-footer {
		display: flex;
		justify-content: center;
	}
	
	.btn-purchase {
		width: 100%;
		background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
		padding: 14px 0;
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 12px rgba(132, 250, 176, 0.4);
		transition: all 0.3s ease;
	}
	
	.btn-text {
		font-size: 16px;
		font-weight: bold;
		color: #ffffff;
	}
	
	/* 弹窗 */
	.modal-overlay {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: rgba(0, 0, 0, 0.6);
		display: flex;
		align-items: center;
		justify-content: center;
		z-index: 999;
	}
	
	.modal-content {
		width: 85%;
		max-width: 500px;
		background: #ffffff;
		border-radius: 16px;
		overflow: hidden;
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
	}
	
	.modal-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 20px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
	}
	
	.modal-title {
		font-size: 18px;
		font-weight: bold;
		color: #ffffff;
	}
	
	.modal-close {
		font-size: 28px;
		color: #ffffff;
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
	}
	
	.modal-body {
		padding: 20px;
	}
	
	.modal-info {
		display: flex;
		justify-content: space-between;
		padding: 12px 0;
		border-bottom: 1px solid #f0f0f0;
	}
	
	.modal-label {
		font-size: 14px;
		color: #666666;
	}
	
	.modal-value {
		font-size: 15px;
		font-weight: bold;
		color: #667eea;
	}
	
	.input-group {
		margin-top: 20px;
	}
	
	.input-label {
		display: block;
		font-size: 14px;
		color: #333333;
		margin-bottom: 8px;
		font-weight: 500;
	}
	
	.modal-input {
		width: 100%;
		height: 45px;
		border: 2px solid #e8ecf1;
		border-radius: 8px;
		padding: 0 15px;
		font-size: 15px;
		box-sizing: border-box;
		transition: all 0.3s ease;
	}
	
	.modal-footer {
		display: flex;
		padding: 15px 20px;
		gap: 10px;
		background: #f8f9fa;
	}
	
	.btn-cancel {
		flex: 1;
		background: #ffffff;
		border: 2px solid #e8ecf1;
		padding: 12px 0;
		border-radius: 8px;
		text-align: center;
	}
	
	.btn-text-secondary {
		font-size: 15px;
		color: #666666;
		font-weight: 500;
	}
	
	.btn-confirm {
		flex: 1;
		background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
		padding: 12px 0;
		border-radius: 8px;
		text-align: center;
		box-shadow: 0 4px 12px rgba(132, 250, 176, 0.4);
	}
</style>