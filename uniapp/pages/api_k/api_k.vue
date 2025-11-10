<template>
	<view class="page-container" :class="'theme-' + currentTheme">
		<view class="header-nav">
			<image src="../../static/left.png" class="back-button" @click="go_()"></image>
			<view class="header-title">{{order_name}}</view>
		</view>
		<view class="kline-container">
			<!-- <web-view :src="url_k"></web-view> -->
			<iframe :src="url_k" class="kline-iframe" @message="handleMessage"></iframe>
		</view>
		
		<!-- 时间段显示区域 -->
		<view class="time-range-container">
			<view class="price-change-info">
				<text class="change-percent" :class="priceChangePercent >= 0 ? 'text-green' : 'text-red'">
					{{priceChangePercent >= 0 ? '+' : ''}}{{priceChangePercent}}%
				</text>
				<text class="current-price">{{newprice || '--'}}</text>
			</view>
			<view class="time-axis">
				<view class="time-point" v-for="(time, index) in timePoints" :key="index">
					<text class="time-label">{{time}}</text>
				</view>
			</view>
		</view>
		
		<!-- 订单表区域 -->
		<view class="orderbook-container">
			<view class="orderbook-content">
				<!-- 卖出订单（左侧） -->
				<view class="orderbook-side sell-side">
					<view class="orderbook-header">
						<text class="header-title">{{$t('orderbook_sell')}} ({{order_name}})</text>
					</view>
					<view class="orderbook-list">
						<view 
							class="orderbook-row" 
							v-for="(order, index) in sellOrders" 
							:key="'sell-' + index"
							:class="{'row-flash': order.flash}"
							:style="{'background': 'linear-gradient(to right, transparent ' + (100 - order.percent) + '%, rgba(239, 68, 68, 0.1) ' + (100 - order.percent) + '%)'}"
						>
							<text class="order-price text-red">{{order.price}}</text>
							<text class="order-amount">{{order.amount}}</text>
						</view>
					</view>
				</view>
				
				<!-- 买入订单（右侧） -->
				<view class="orderbook-side buy-side">
					<view class="orderbook-header">
						<text class="header-title">{{$t('orderbook_buy')}} ({{order_name}})</text>
					</view>
					<view class="orderbook-list">
						<view 
							class="orderbook-row" 
							v-for="(order, index) in buyOrders" 
							:key="'buy-' + index"
							:class="{'row-flash': order.flash}"
							:style="{'background': 'linear-gradient(to left, transparent ' + (100 - order.percent) + '%, rgba(16, 185, 129, 0.1) ' + (100 - order.percent) + '%)'}"
						>
							<text class="order-price text-green">{{order.price}}</text>
							<text class="order-amount">{{order.amount}}</text>
						</view>
					</view>
				</view>
			</view>
		</view>
		
		<div class="btns">
			<div @click="back0" class="btn btn-red">{{$t('api_k_text1')}}</div>
			<div @click="back1" class="btn btn-green">{{$t('api_k_text2')}}</div>
		</div>
		<view class="f_top_div" :style="dis_" @click="closeTradingModal">
			<view class="trading-modal" @click.stop>
				<view class="modal-header">
					<text class="modal-title">{{$t('api_k_text3')}}</text>
				</view>
				<view class="modal-content">
					<view class="info-row">
						<text class="info-label">{{$t('api_k_text4')}}</text>
						<view class="info-value">
							<text class="info-value-text">{{order_name}}</text>
						</view>
					</view>
					<view class="info-divider"></view>
					<view class="info-row">
						<text class="info-label">{{$t('api_k_text5')}}</text>
						<view class="info-value">
							<text class="direction-up" v-if="order_type == 0">{{$t('api_k_text6')}}</text>
							<text class="direction-down" v-if="order_type == 1">{{$t('api_k_text7')}}</text>
						</view>
					</view>
					<view class="info-divider"></view>
					<view class="info-row">
						<text class="info-label">{{$t('api_k_text8')}}</text>
						<view class="info-value">
							<text class="price-value">{{newprice}}</text>
						</view>
					</view>
					<view class="info-divider"></view>
					<view class="info-row">
						<text class="info-label">{{$t('api_k_text9')}}</text>
						<view class="info-value">
							<text class="amount-value">{{order_price}}</text>
						</view>
					</view>
				</view>
				<view class="section-divider"></view>
				
				<view class="selection-section">
					<text class="section-label">{{$t('api_k_text10')}}</text>
					<view class="time-options">
						<view class="xuan_div" v-for="(item, index) in xuan_s" :key="index" @click="xuan_f(index)">
							<view :class="item.if == 1? 'xuan_img':'xuan_normal'" class="xuan_content">
								<view>
									<span :style="item.if == 1? 'color: #000;' : 'color: #28B998;'">{{item.name}}</span>
								</view>
								<view style="display: flex; align-items: center; gap: 2px;">
									<span :style="'font-size: 16px;font-weight: 600;' + (item.if == 1? 'color: #000;' : 'color: #28B998;')">{{item.s}}</span>
									<span :style="'font-size: 10px;' + (item.if == 1? 'color: #000;' : 'color: #28B998;')">{{$t('api_k_text11')}}</span>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="section-divider"></view>
				
				<view class="selection-section">
					<text class="section-label">{{$t('api_k_text12')}}</text>
					<view class="amount-options">
						<view class="xuan_div2" v-for="(item, index) in xuan_m" :key="index"
							@click="xuan_m_f(index)">
							<view style="text-align: right;margin-top: -7px;margin-right: -8px;"
								v-if="item.if == 1">
								<image src="../../static/selection.png"
									style="width: 15px;height: 15px;border-radius: 0 2px 0 0;"></image>
							</view>
							<view :style="item.if == 1? 'margin-top: -8px':'margin-top: 3.5px'">
								<span>{{item.money}}</span>
							</view>
						</view>
					</view>
					<view class="input-container">
						<input type="number" class="amount-input" :placeholder="$t('api_k_text13')"
							placeholder-class="input-placeholder" @input="set_money()" @click="m_xuan_v()"
							v-model="xian_v" />
					</view>
				</view>
				
				<view class="balance-info">
					<text class="balance-label">{{$t('api_k_text14')}}：</text>
					<text class="balance-value">{{usermoney}}</text>
				</view>
				
				<view class="modal-actions">
					<view class="modal-button cancel-button" @click="q()">
						<text class="button-text">{{$t('api_k_text16')}}</text>
					</view>
					<view class="modal-button confirm-button" @click="qr()">
						<text class="button-text">{{$t('api_k_text17')}}</text>
					</view>
				</view>
				<!-- <view style="height: 30px;line-height: 30px;text-align: center;color: #0b7dd5;">
					<span>{{$t('api_k_text18')}}</span>
					<span>{{yuqi}}</span>
					<span style="margin-left: 15px;">{{$t('api_k_text19')}}:</span>
					<span>0.00</span>
				</view> -->
			</view>
		</view>
		<view class="f_top_div" :style="dis_2" @click="closeResultModal">
			<view class="result-modal" @click.stop>
				<view v-if="!tan_text && tan_text_s == 0" class="result-content">
					<!-- 倒计时容器 -->
					<view class="countdown-container">
						<view class="simple-countdown" v-if="dis_2 == 'display:block'">
							<text class="countdown-number">{{countdown_display}}</text>
							<text class="countdown-unit">秒</text>
						</view>
					</view>
					
					<!-- 交易信息容器 -->
					<view class="trade-info-container">
						<!-- 名称 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text4')}}</span>
							<view class="trade-info-value">{{order_name}}</view>
						</view>
						
						<!-- 方向 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text5')}}</span>
							<view class="trade-info-value">
								<span class="direction-up" v-if="order_type == 0">{{$t('api_k_text6')}}</span>
								<span class="direction-down" v-if="order_type == 1">{{$t('api_k_text7')}}</span>
							</view>
						</view>
						
						<!-- 建仓价 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text18')}}</span>
							<view class="trade-info-value price-highlight">{{newprice_s}}</view>
						</view>
						
						<!-- 现价 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text8')}}</span>
							<view class="trade-info-value price-highlight">{{newprice}}</view>
						</view>
						
						<!-- 金额 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text9')}}</span>
							<view class="trade-info-value">{{order_price}}</view>
						</view>
						
						<!-- 预计盈亏 -->
						<view class="trade-info-row">
							<span class="trade-info-label">{{$t('api_k_text19')}}</span>
							<view class="trade-info-value">
								<view class="loss-text" v-if="jie == 0">{{yuqi_s}}</view>
								<view class="profit-text" v-if="jie == 1">{{yuqi_s}}</view>
								<view class="draw-text" v-if="jie == 2">{{yuqi_s}}</view>
							</view>
						</view>
					</view>
					
				</view>
				<!-- <view style="height: 180px;text-align: center;width: 100%;" v-if="tan_text">
					<span style="color: #cc0000;font-size: 18px;line-height: 150px;">{{tan_text}}</span>
				</view> -->
				<view style="text-align: center;margin: 20px 0;" v-if="tan_text">
					<span style="color: #cc0000;font-size: 18px;">{{tan_text}}</span>
				</view>
				<view v-if="tan_text_s" style="text-align: center;">
					<!-- <view style="height: 2px;background: #0b7dd5;margin-top: 10px;"></view> -->
					<view style="display: inline-block;background: #28b998;border-radius: 100%;height: 80px;width: 80px;">
						<view style="color: #fff;font-weight: 500;font-size: 28px;line-height: 80px;" v-if="jie == 0">{{cheng_new_v}}</view>
						<view style="color: #fff;font-weight: 500;font-size: 28px;line-height: 80px;" v-if="jie == 1">{{cheng_new_v}}</view>
						<view style="color: #fff;font-weight: 500;font-size: 28px;line-height: 80px;" v-if="jie == 2">{{cheng_new_v}}</view>
						<!-- <view style="color: #0b7dd5;margin-top: 5px;">{{$t('api_k_text27')}}</view> -->
					</view>
					<view style="width: 100%;">
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text4')}}</span>
							<view style="text-align: right;width: 100%;font-weight: bold;">
								<view style="white-space: nowrap;overflow: hidden;text-overflow: ellipsis;width: 100%;">
									{{order_name}}</view>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin-top: 5px;"></view>
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text5')}}</span>
							<view style="text-align: right;width: 100%;font-weight: bold;">
								<span style="color: #10B981;" v-if="order_type == 0">{{$t('api_k_text6')}}</span>
								<span style="color: #EF4444;" v-if="order_type == 1">{{$t('api_k_text7')}}</span>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin-top: 5px;"></view>
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text18')}}</span>
							<view style="width: 100%;text-align: right;font-weight: bold;">
								<span style="color: #000;">{{newprice_s}}</span>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin-top: 5px;"></view>
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text20')}}</span>
							<view style="width: 100%;text-align: right;font-weight: bold;">
								<span style="color: #fa2e42;" v-if="jie == 0">{{cheng_new}}</span>
								<span style="color: #1fc65b;" v-if="jie == 1">{{cheng_new}}</span>
								<span style="color: #0b7dd5;" v-if="jie == 2">{{cheng_new}}</span>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin-top: 5px;"></view>
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text9')}}</span>
							<view style="width: 100%;text-align: right;font-weight: bold;">
								<span style="color: #000;">{{order_price}}</span>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin-top: 5px;"></view>
						<view style="width: 100%;display: flex;padding: 5px 0;">
							<span style="width: 100%;color: #9d9d9d;text-align: left;">{{$t('api_k_text21')}}</span>
							<view style="width: 100%;text-align: right;font-weight: bold;">
								<view style="color: #fa2e42;" v-if="jie == 0">{{cheng_new_v}}</view>
								<view style="color: #1fc65b;" v-if="jie == 1">{{cheng_new_v}}</view>
								<view style="color: #0b7dd5;" v-if="jie == 2">{{cheng_new_v}}</view>
							</view>
						</view>
						<view style="width: 100%;height: 1px;background: #eee;margin: 5px 0;"></view>
					</view>
				
				</view>
				<view class="div_an" @click="back0()" v-if="order_type == 0">
					<span>{{$t('api_k_text22')}}</span>
				</view>
				<view class="div_an" @click="back1()" v-if="order_type == 1">
					<span>{{$t('api_k_text22')}}</span>
				</view>
			</view>
		</view>
		<!-- 自定义错误提示弹框 -->
		<view class="custom-error-popup" v-show="showErrorPopup" @click="closeErrorPopup">
			<view class="error-popup-overlay">
				<view class="error-popup-content" @click.stop>
					<view class="error-icon">⚠️</view>
					<text class="error-message">{{tan_text}}</text>
					<view class="error-button" @click="closeErrorPopup">
						<text class="error-button-text">确定</text>
					</view>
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
				currentTheme: 'dark', // 当前主题：'light' 或 'dark'
				url_k: "",
				tan_type: "",
				tan_text: "",
				tan_text_s: 0,
				showErrorPopup: false,
				dis_: "display:none",
				dis_2: "display:none",
				order_type: 0,
				order_pid: 1,
				/* order_price: 1000, */
				order_price: 0,
				order_sen: 30,
				order_shouyi: 88,
				newprice: 0,
				countdown_display: 30,
				countdown_timer: null,
				xian_v: "",
				priceChangePercent: 0,
				openPrice: 0,
				timePoints: [],
				sellOrders: [],
				buyOrders: [],
				orderUpdateTimer: null,
				xuan_s: [{
						"if": 1,
						/* "name": this.$t('api_k_text24'), */
						"s": 30,
						"shou": "88",
					},
					{
						"if": 0,
						/* "name": this.$t('api_k_text25'), */
						"s": 60,
						"shou": "90",
					},
					{
						"if": 0,
						/* "name": this.$t('api_k_text26'), */
						"s": 180,
						"shou": "95",
					},
				],
				xuan_m: [{
						"if": 0,
						"money": 1000,
					},
					{
						"if": 0,
						"money": 2000,
					},
					{
						"if": 0,
						"money": 5000,
					},
					{
						"if": 0,
						"money": 10000,
					},
					{
						"if": 0,
						"money": 20000,
					},
					{
						"if": 0,
						"money": 50000,
					},
				],
				usermoney: "",
				order_name: "",
				yuqi: 0,
				timer_bodong: "",
				aaa: 1,
				newprice_s: 0,
				yuqi_s: 0,
				jie: 0,
				cheng_new_v: 0,
				cheng_new: 0,
				ceshi_id: 0,
				uni_1: "",
				uni_2: "",
			}
		},
		onLoad(options) {
			this.order_pid = options.id;
			this.ceshi_id = options.id;
			// 获取当前语言并传递给K线图页面
			const currentLocale = uni.getLocale();
			this.url_k = "./hybrid/html/local.html?id=" + options.id + "&locale=" + encodeURIComponent(currentLocale);
			// 读取存储的主题
			const savedTheme = uni.getStorageSync('theme');
			if (savedTheme) {
				this.currentTheme = savedTheme;
			}
			this.user_info();
			this.loading();
			this.yuqi_f();
			this.generateTimePoints();
			this.initOrderBook();
			let this_ = this;
			this.timer_bodong = setInterval(function(){
				this_.getprodata(200);
			},2000);
			this.orderUpdateTimer = setInterval(function(){
				this_.updateOrderBook();
			}, 1500);
			
			// 监听语言切换事件
			uni.onLocaleChange((res) => {
				// 更新K线图页面的URL以包含新的语言
				this_.url_k = "./hybrid/html/local.html?id=" + this_.order_pid + "&locale=" + encodeURIComponent(res.locale);
				
				// 向iframe发送语言切换消息
				this_.$nextTick(() => {
					const iframe = document.querySelector('.kline-iframe');
					if (iframe && iframe.contentWindow) {
						iframe.contentWindow.postMessage({
							type: 'localeChange',
							locale: res.locale
						}, '*');
					}
				});
			});
		},
		onShow() {
			// 每次页面显示时确保语言是最新的
			const currentLocale = uni.getLocale();
			this.url_k = "./hybrid/html/local.html?id=" + this.order_pid + "&locale=" + encodeURIComponent(currentLocale);
			// 读取存储的主题
			const savedTheme = uni.getStorageSync('theme');
			if (savedTheme) {
				this.currentTheme = savedTheme;
			}
		},
		methods: {
			// 处理iframe消息
			handleMessage(event) {
				// 处理来自K线图页面的消息
			},
			
			// 关闭错误提示弹框
			closeErrorPopup() {
				this.showErrorPopup = false;
			},
			
			// 关闭交易弹框
			closeTradingModal() {
				this.dis_ = "display:none";
			},
			
			// 关闭结果弹框
			closeResultModal() {
				this.dis_2 = "display:none";
			},
			
			// 开始简单倒计时
			startSimpleCountdown() {
				this.countdown_display = this.order_sen;
				if (this.countdown_timer) {
					clearInterval(this.countdown_timer);
				}
				this.countdown_timer = setInterval(() => {
					this.countdown_display--;
					if (this.countdown_display <= 0) {
						clearInterval(this.countdown_timer);
						this.end0();
					}
				}, 1000);
			},
			
			// 停止倒计时
			stopSimpleCountdown() {
				if (this.countdown_timer) {
					clearInterval(this.countdown_timer);
					this.countdown_timer = null;
				}
			},
			
			end0() {
				this.stopSimpleCountdown();
				var val = this.newprice;
				if(this.order_type == 1){//0涨1跌
					if (val > this.newprice_s) {
						this.jie = 1;
						this.cheng_new_v = 0 - (this.order_price * (this.order_shouyi / 100));
					}else if (val < this.newprice_s) {
						this.jie = 0;
						this.cheng_new_v = (this.order_price * (this.order_shouyi / 100)) + this.order_price;
					}else{
						this.jie = 2;
						this.cheng_new_v = this_.order_price;
					}
				}else{
					if (val > this.newprice_s) {
						this.jie = 0;
						this.cheng_new_v = (this.order_price * (this.order_shouyi / 100)) + this.order_price;
					}else if (val < this.newprice_s) {
						this.jie = 1;
						this.cheng_new_v = 0 - (this.order_price * (this.order_shouyi / 100));
					}else{
						this.jie = 2;
						this.cheng_new_v = this.order_price;
					}
				}
				this.cheng_new = val;
				this.tan_text_s = 1;
			},
			loading() {
				let this_ = this;
				uni.getStorage({
					key: 'order_name',
					success: res => {
						this_.order_name = res.data
					}
				})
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
			set_money() {
				// 处理输入值，确保为有效数字
				const inputValue = this.xian_v;
				if (inputValue === '' || inputValue === null || inputValue === undefined) {
					this.order_price = 0;
					this.Initialize2(); // 清空输入时，清除所有默认金额选择
				} else {
					const parsedValue = parseInt(inputValue);
					this.order_price = isNaN(parsedValue) || parsedValue < 0 ? 0 : parsedValue;
					// 如果输入有效金额，检查是否与某个默认金额匹配
					this.checkAndSelectMatchingAmount(this.order_price);
				}
				this.yuqi_f();
			},
			m_xuan_v() {
				this.Initialize2(); // 清除所有默认金额选择
			},
			xuan_f(x) {
				this.Initialize();
				this.xuan_s[x].if = 1;
				this.order_sen = this.xuan_s[x].s;
				this.order_shouyi = this.xuan_s[x].shou;
				this.yuqi_f();
			},
			xuan_m_f(x) {
				this.Initialize2();
				this.xuan_m[x].if = 1;
				this.order_price = this.xuan_m[x].money;
				this.xian_v = this.xuan_m[x].money.toString(); // 同步到输入框
				this.yuqi_f();
			},
			back0() {
				this.tan_text_s = 0;
				this.dis_2 = "display:none";
				this.getprodata(0);
			},
			back1() {
				this.tan_text_s = 0;
				this.dis_2 = "display:none";
				this.getprodata(1);
			},
			getprodata(x) {
				let this_ = this;
				var shijian = new Date().getTime();
				api.get('index/api/getprodata', {
					pid: this.order_pid,
					_: shijian
				}, {
					success: (res) => {
						this_.uni_1 = this_.$t('api_k_text1');
						var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
						var result = JSON.parse(decryptStr);
						var a = 0;
						// 1跌绿 2涨红
						if (result.now > this_.newprice.lastPrice) {
							a = 2
						} else if (result.now < this_.newprice.lastPrice) {
							a = 1
						} else {
							a = 1
						}
						if(this_.order_type == 1){//0涨1跌
							if (result.now > this_.newprice_s) {
								this_.jie = 1;
								this_.yuqi_s = 0 - (this_.order_price * (this_.order_shouyi / 100));
							}else if (result.now < this_.newprice_s) {
								this_.jie = 0;
								this_.yuqi_s = (this_.order_price * (this_.order_shouyi / 100)) + this_.order_price;
							}else{
								this_.jie = 2;
								this_.yuqi_s = this_.order_price;
							}
						}else{
							if (result.now > this_.newprice_s) {
								this_.jie = 0;
								this_.yuqi_s = (this_.order_price * (this_.order_shouyi / 100)) + this_.order_price;
							}else if (result.now < this_.newprice_s) {
								this_.jie = 1;
								this_.yuqi_s = 0 - (this_.order_price * (this_.order_shouyi / 100));
							}else{
								this_.jie = 2;
								this_.yuqi_s = this_.order_price;
							}
						}
						this_.aaa = a;
						
						// 如果是第一次获取价格（订单簿还是空的），则初始化订单簿
						const isFirstPrice = this_.newprice === 0 && result.now > 0;
						this_.newprice = result.now;
						
						// 计算价格变化百分比
						if (this_.openPrice === 0) {
							this_.openPrice = result.now;
						}
						if (this_.openPrice > 0) {
							const change = ((result.now - this_.openPrice) / this_.openPrice * 100).toFixed(2);
							this_.priceChangePercent = change;
						}
						
						// 第一次获取到价格时，用实际价格初始化订单簿
						if (isFirstPrice) {
							this_.initOrderBook(result.now);
						}
						
						if(x != 200){
							this_.order_type = x;
							this_.dis_ = "display:block";
						}
						this_.uni_2 = this_.$t('api_k_text2');
					}
				});
			},
			qr() {
				// 验证投资金额
				if (!this.order_price || this.order_price <= 0) {
					this.tan_type = 'error';
					this.tan_text = this.$t('api_k_text_amount_required') || '请输入有效的投资金额';
					this.showErrorPopup = true;
					return;
				}
				
				// 验证用户余额是否足够
				if (this.order_price > this.usermoney) {
					this.tan_type = 'error';
					this.tan_text = this.$t('api_k_text_insufficient_balance') || '余额不足，请充值后再试';
					this.showErrorPopup = true;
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
				api.post('index/order/addorder', {
					user_id: id,
					order_type: this.order_type, //0涨1跌
					order_pid: this.order_pid, //id
					order_price: this.order_price, //金额
					order_sen: this.order_sen, //时间
					order_shouyi: this.order_shouyi, //收益
					newprice: this.newprice, //当前金额
				}, {
					success: (res) => {
						if (res.data.type == 1) {
							this_.tan_text = "";
							this_.dis_ = "display:none";
							this_.dis_2 = "display:block";
							this_.newprice_s = this_.newprice;
							setTimeout(function(){
								this_.startSimpleCountdown();
							},500);
						} else {
							this_.dis_ = "display:none";
							this_.dis_2 = "display:block";
							this_.tan_text = res.data.data;
						}
					}
				});
			},
			onHide () {
				clearTimeout(this.timer_bodong); 
				this.timer_bodong = "";
				clearTimeout(this.orderUpdateTimer); 
				this.orderUpdateTimer = null;
				this.stopSimpleCountdown();
			},
			onUnload() {
				clearTimeout(this.timer_bodong); 
				this.timer_bodong = "";
				clearTimeout(this.orderUpdateTimer); 
				this.orderUpdateTimer = null;
				this.stopSimpleCountdown();
			},
			end() {
				this.$refs.countDown.refresh()
			},
			q() {
				this.dis_ = "display:none";
			},
			yuqi_f() {
				this.yuqi = (this.order_price + (this.order_price * (this.order_shouyi / 100))).toFixed(2);
			},
			Initialize() {
				for (var i = 0; i < 3; i++) {
					this.xuan_s[i].if = 0;
				}
			},
			Initialize2() {
				for (var i = 0; i < 6; i++) {
					this.xuan_m[i].if = 0;
				}
			},
			checkAndSelectMatchingAmount(amount) {
				// 检查输入的金额是否与某个默认金额匹配，如果匹配则选中
				this.Initialize2(); // 先清除所有选择
				for (var i = 0; i < this.xuan_m.length; i++) {
					if (this.xuan_m[i].money === amount) {
						this.xuan_m[i].if = 1;
						break;
					}
				}
			},
		go_() {
			// 直接返回到首页
			uni.switchTab({
				url: '/pages/index/index'
			});
		},
			// 生成时间点数组
			generateTimePoints() {
				const now = new Date();
				const points = [];
				const intervals = 5; // 5个时间点
				const totalMinutes = 240; // 4小时的时间范围
				
				for (let i = 0; i < intervals; i++) {
					const time = new Date(now.getTime() - (totalMinutes - (i * totalMinutes / (intervals - 1))) * 60000);
					const hours = String(time.getHours()).padStart(2, '0');
					const minutes = String(time.getMinutes()).padStart(2, '0');
					points.push(`${hours}:${minutes}`);
				}
				
				this.timePoints = points;
			},
			// 初始化订单簿
			initOrderBook(basePrice = null) {
				// 如果没有传入basePrice且当前价格为0，则不初始化
				if (!basePrice && !this.newprice) {
					return;
				}
				
				// 确保价格是数字类型
				const price = parseFloat(basePrice || this.newprice);
				if (isNaN(price) || price <= 0) {
					return;
				}
				
				this.sellOrders = [];
				this.buyOrders = [];
				
				// 生成10条卖单（价格递增）
				for (let i = 0; i < 10; i++) {
					const sellPrice = (price + (i + 1) * (Math.random() * 0.5 + 0.1)).toFixed(1);
					const amount = (Math.random() * 0.5).toFixed(5);
					this.sellOrders.push({
						price: sellPrice,
						amount: amount,
						percent: Math.random() * 60 + 20,
						flash: false
					});
				}
				
				// 生成10条买单（价格递减）
				for (let i = 0; i < 10; i++) {
					const buyPrice = (price - (i + 1) * (Math.random() * 0.5 + 0.1)).toFixed(1);
					const amount = (Math.random() * 0.5).toFixed(5);
					this.buyOrders.push({
						price: buyPrice,
						amount: amount,
						percent: Math.random() * 60 + 20,
						flash: false
					});
				}
			},
			// 更新订单簿（模拟实时变化）
			updateOrderBook() {
				// 如果还没有价格数据，不更新
				if (!this.newprice || this.sellOrders.length === 0 || this.buyOrders.length === 0) {
					return;
				}
				
				// 确保价格是数字类型
				const currentPrice = parseFloat(this.newprice);
				if (isNaN(currentPrice) || currentPrice <= 0) {
					return;
				}
				
				// 随机更新卖单
				const sellIndex = Math.floor(Math.random() * this.sellOrders.length);
				if (this.sellOrders[sellIndex]) {
					// 基于当前价格更新卖单价格
					const newSellPrice = (currentPrice + (sellIndex + 1) * (Math.random() * 0.5 + 0.1)).toFixed(1);
					this.sellOrders[sellIndex].price = newSellPrice;
					this.sellOrders[sellIndex].amount = (Math.random() * 0.5).toFixed(5);
					this.sellOrders[sellIndex].percent = Math.random() * 60 + 20;
					this.sellOrders[sellIndex].flash = true;
					setTimeout(() => {
						if (this.sellOrders[sellIndex]) {
							this.sellOrders[sellIndex].flash = false;
						}
					}, 300);
				}
				
				// 随机更新买单
				const buyIndex = Math.floor(Math.random() * this.buyOrders.length);
				if (this.buyOrders[buyIndex]) {
					// 基于当前价格更新买单价格
					const newBuyPrice = (currentPrice - (buyIndex + 1) * (Math.random() * 0.5 + 0.1)).toFixed(1);
					this.buyOrders[buyIndex].price = newBuyPrice;
					this.buyOrders[buyIndex].amount = (Math.random() * 0.5).toFixed(5);
					this.buyOrders[buyIndex].percent = Math.random() * 60 + 20;
					this.buyOrders[buyIndex].flash = true;
					setTimeout(() => {
						if (this.buyOrders[buyIndex]) {
							this.buyOrders[buyIndex].flash = false;
						}
					}, 300);
				}
			}
		}
	}
</script>

<style>
	/* 页面容器 - 黑夜模式（默认） */
	.page-container {
		min-height: 100vh;
		background: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		padding: 0;
		box-sizing: border-box;
		position: relative;
		overflow-x: hidden;
		transition: background 0.3s ease;
	}

	/* 页面容器 - 白天模式 */
	.page-container.theme-light {
		background: linear-gradient(135deg, #f0f4f8 0%, #e6eaf0 100%);
	}

	/* 背景装饰纹理 */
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
		/* 统一的透明度，不再使用渐变遮罩 */
		opacity: 0.5;
		pointer-events: none;
		z-index: 0;
		transition: background 0.3s ease, opacity 0.3s ease;
	}
	
	/* 立体格子背景 - 白天模式 */
	.page-container.theme-light::before {
		content: '';
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		background: 
			/* 第一层网格 - 暗灰色细线 */
			linear-gradient(0deg, rgba(75, 85, 99, 0.08) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(75, 85, 99, 0.08) 1.5px, transparent 1.5px),
			/* 第二层网格 - 中灰色错位网格 */
			linear-gradient(0deg, rgba(100, 116, 139, 0.06) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(100, 116, 139, 0.06) 1.5px, transparent 1.5px),
			/* 第三层网格 - 浅灰色大错位网格 */
			linear-gradient(0deg, rgba(148, 163, 184, 0.04) 1.5px, transparent 1.5px),
			linear-gradient(90deg, rgba(148, 163, 184, 0.04) 1.5px, transparent 1.5px);
		background-size: 
			50px 50px, 50px 50px,
			70px 70px, 70px 70px,
			90px 90px, 90px 90px;
		background-position:
			0 0, 0 0,
			22px 15px, 15px 22px,
			-30px 40px, 40px -30px;
		/* 轻微的立体阴影 */
		filter: drop-shadow(0 0.5px 1px rgba(0, 0, 0, 0.05));
		opacity: 0.5;
		pointer-events: none;
		z-index: 0;
		animation: gridFloat 8s ease-in-out infinite;
	}
	
	/* 白天模式网格浮动动画 */
	@keyframes gridFloat {
		0%, 100% {
			transform: translate(0, 0);
		}
		25% {
			transform: translate(2px, 2px);
		}
		50% {
			transform: translate(0, 4px);
		}
		75% {
			transform: translate(-2px, 2px);
		}
	}

	.page-container > * {
		position: relative;
		z-index: 1;
	}

	/* 立体网格数据装饰层 - 已移除以统一背景色 */
	/* .page-container::after {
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
	} */

	/* 顶部导航栏 - 黑夜模式 */
	.header-nav {
		display: flex;
		align-items: center;
		height: 60px;
		padding: 0 16px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(8px);
		border-radius: 0;
		box-shadow: 0 4px 24px rgba(0, 0, 0, 0.12);
		transition: all 0.3s ease;
	}

	/* 顶部导航栏 - 白天模式 */
	.theme-light .header-nav {
		background: rgb(156 75 166 / 80%);
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
	}

	.back-button {
		width: 25px;
		height: 25px;
		filter: brightness(0) invert(1);
		opacity: 0.9;
		transition: all 0.2s ease;
	}

	/* 白天模式下的返回按钮 - 白色 */
	.theme-light .back-button {
		filter: brightness(0) invert(1);
		opacity: 1;
	}

	.back-button:active {
		opacity: 1;
		transform: scale(0.95);
	}

	.header-title {
		flex: 1;
		text-align: center;
		color: #ffffff;
		font-size: 17px !important;
		font-weight: 600;
		margin-left: -25px; /* 平衡返回按钮的宽度 */
		transition: color 0.3s ease;
	}

	/* 白天模式下的标题 */
	.theme-light .header-title {
		color: #FFF;
	}

	/* K线容器 */
	.kline-container {
		background: transparent;
		backdrop-filter: none;
		border-radius: 0 !important;
		box-shadow: none;
		overflow: hidden;
	}

	.kline-iframe {
		width: 100%;
		height: 540px;
		border: 0;
		border-radius: 0 !important;
	}

	/* 时间段显示容器 - 超紧凑版 */
	.time-range-container {
		background: rgba(255, 255, 255, 0.05);
		backdrop-filter: blur(8px);
		margin: 0;
		padding: 1px 16px 0px;
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		position: relative;
		transition: all 0.3s ease;
	}

	/* 白天模式下的时间段容器 */
	.theme-light .time-range-container {
		background: rgba(255, 255, 255, 0.7);
		border-top: 1px solid rgba(0, 0, 0, 0.08);
	}

	/* 价格变化信息 */
	.price-change-info {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 0px;
		line-height: 1;
		padding: 1px 0;
	}

	.change-percent {
		font-size: 10px;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
	}

	.text-green {
		color: rgba(16, 185, 129, 0.75);
	}

	.text-red {
		color: rgba(239, 68, 68, 0.75);
	}

	.current-price {
		font-size: 11px;
		font-weight: 700;
		color: #EF4444;
		text-shadow: 0 1px 2px rgba(239, 68, 68, 0.3);
		transition: color 0.3s ease;
	}

	/* 白天模式下的价格文字 */
	.theme-light .current-price {
		color: #EF4444;
		text-shadow: 0 1px 2px rgba(239, 68, 68, 0.2);
	}

	/* 时间轴 */
	.time-axis {
		display: flex;
		justify-content: space-between;
		align-items: center;
		position: relative;
		padding: 1px 0 0px;
	}

	.time-axis::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, 
			transparent 0%, 
			rgba(255, 255, 255, 0.2) 10%, 
			rgba(255, 255, 255, 0.2) 90%, 
			transparent 100%);
	}

	.time-point {
		flex: 1;
		text-align: center;
		position: relative;
	}

	.time-point::before {
		content: '';
		position: absolute;
		top: -1px;
		left: 50%;
		transform: translateX(-50%);
		width: 1px;
		height: 2px;
		background: rgba(255, 255, 255, 0.3);
	}

	.time-label {
		font-size: 8px;
		color: rgba(255, 255, 255, 0.5);
		font-weight: 500;
		letter-spacing: 0.2px;
		line-height: 1;
		transition: color 0.3s ease;
	}

	/* 白天模式下的时间标签 */
	.theme-light .time-label {
		color: rgba(0, 0, 0, 0.5);
	}

	/* 订单簿容器 */
	.orderbook-container {
		background: rgba(255, 255, 255, 0.05);
		backdrop-filter: blur(8px);
		border-top: 1px solid rgba(255, 255, 255, 0.08);
		padding: 8px 0;
		margin-bottom: 60px;
		transition: all 0.3s ease;
	}

	/* 白天模式下的订单簿容器 */
	.theme-light .orderbook-container {
		background: rgba(255, 255, 255, 0.7);
		border-top: 1px solid rgba(0, 0, 0, 0.08);
	}

	.orderbook-content {
		display: flex;
		gap: 8px;
		padding: 0 8px;
	}

	.orderbook-side {
		flex: 1;
		background: rgba(0, 0, 0, 0.2);
		border-radius: 4px;
		overflow: hidden;
		transition: background 0.3s ease;
	}

	/* 白天模式下的订单簿侧边 */
	.theme-light .orderbook-side {
		background: rgba(255, 255, 255, 0.5);
		border: 1px solid rgba(0, 0, 0, 0.05);
	}

	.orderbook-header {
		background: rgba(255, 255, 255, 0.08);
		padding: 4px 8px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		text-align: center;
		transition: all 0.3s ease;
	}

	/* 白天模式下的订单簿标题栏 */
	.theme-light .orderbook-header {
		background: rgba(0, 0, 0, 0.03);
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
	}

	.header-title {
		font-size: 11px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.7);
		display: block;
		text-align: center;
		transition: color 0.3s ease;
	}

	/* 白天模式下的标题文字 */
	.theme-light .orderbook-header .header-title {
		color: rgba(0, 0, 0, 0.7);
	}

	/* 白天模式下的卖出订单标题 */
	.theme-light .sell-side .orderbook-header .header-title {
		color: #EF4444;
	}

	/* 白天模式下的买入订单标题 */
	.theme-light .buy-side .orderbook-header .header-title {
		color: #10B981;
	}

	.orderbook-list {
		max-height: 200px;
		overflow-y: auto;
	}

	.orderbook-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 3px 8px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.03);
		position: relative;
		transition: all 0.3s ease;
	}

	.orderbook-row:last-child {
		border-bottom: none;
	}

	/* 闪烁动画效果 */
	.row-flash {
		animation: flashRow 0.3s ease;
	}

	@keyframes flashRow {
		0% { background-color: rgba(255, 255, 255, 0.2); }
		100% { background-color: transparent; }
	}

	.order-price {
		font-size: 11px;
		font-weight: 600;
		font-family: 'Courier New', monospace;
		letter-spacing: 0.3px;
	}

	.order-amount {
		font-size: 10px;
		color: rgba(255, 255, 255, 0.6);
		font-family: 'Courier New', monospace;
		transition: color 0.3s ease;
	}

	/* 白天模式下的订单金额 */
	.theme-light .order-amount {
		color: rgba(0, 0, 0, 0.5);
	}

	/* 卖单红色 */
	.sell-side .text-red {
		color: rgba(239, 68, 68, 0.85);
	}

	/* 白天模式下的卖单红色 */
	.theme-light .sell-side .text-red {
		color: red;
	}

	/* 买单绿色 */
	.buy-side .text-green {
		color: rgba(16, 185, 129, 0.85);
	}

	/* 白天模式下的买单绿色 */
	.theme-light .buy-side .text-green {
		color: rgb(13, 136, 95);
	}

	.div_yuan {
		width: 100px;
		height: 100px;
		margin-top: 15px;
		text-align: center;
	}

	.div_an {
		width: 80%;
		margin-left: 10%;
		height: 40px;
		border-radius: 4px;
		margin-top: 20px;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border: 1px solid rgba(102, 126, 234, 0.3);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
		text-align: center;
		font-size: 14px;
		color: rgba(255, 255, 255, 0.95);
		font-weight: 600;
		transition: all 0.2s ease;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.div_an:active {
		transform: scale(0.98);
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
	}
	.div_anq {
		width: 80%;
		margin-left: 10%;
		height: 40px;
		border-radius: 4px;
		margin-top: 20px;
		background: #eee;
		text-align: center;
		font-size: 14px;
	}

	.input-placeholder {
		color: #fff;
	}

	.money_inp {
		height: 31.6px;
		/* background: #f7f7ff; */
		border:1px solid #eee;
		width: 100%;
		margin-top: 10px;
		border-radius: 5px;
		color: #000;
		font-weight: bold;
		text-align: center;
		font-size: 12px;
	}

	/* 通用内容容器 */
	.xuan_content {
		width: 100%;
		height: 100%;
		border-radius: 4px;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 2px 4px;
		box-sizing: border-box;
	}

	/* 选中状态 */
	.xuan_img {
		background-color: #88eec8;
		background-size: contain;
		background-repeat: no-repeat;
	}

	/* 正常状态 */
	.xuan_normal {
		background-color: transparent;
	}

	.xuan_div {
		/* width: 85px;
		height: 85px;
		background: #0b7dd5; */
		min-width: 50px;
		max-width: 120px;
		width: auto;
		height: 25px;
		border: 1px solid #28B998;
		border-radius: 4px;
		padding: 0;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		position: relative;
	}

	.xuan_div2 {
		padding: 2px 6px;
		background: #0b7dd5;
		border-radius: 3px;
		text-align: center;
		color: #FFF;
		font-size: 10px;
		font-weight: 500;
		white-space: nowrap;
		min-width: 32px;
		max-width: 50px;
		flex: 1;
		transition: all 0.2s ease;
		box-shadow: 0 2px 4px rgba(11, 125, 213, 0.3);
		position: relative;
		overflow: hidden;
		line-height: 1.4;
	}

	.xuan_div2:active {
		transform: scale(0.98);
		box-shadow: 0 1px 2px rgba(11, 125, 213, 0.4);
	}

	/* 弹框容器样式 - 绝对居中 */
	.f_top_div {
		width: 100vw;
		height: 100vh;
		background: rgba(0, 0, 0, 0.5);
		backdrop-filter: blur(4px);
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 9999;
		font-size: 12px;
		overflow: hidden;
	}

	/* 白天模式下的弹框背景 */
	.theme-light .f_top_div {
		background: rgba(0, 0, 0, 0.3);
	}
</style>
<style>
	.imgs {
		background: url("../../static/icon.png") no-repeat;
		background-position: 0 -40px;
		cursor: pointer;
		width: 16px;
		height: 16px;
		margin-left: calc(100% - 16px);
	}



	/* 交易弹框样式 - 绝对居中 */
	.trading-modal {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) scale(0.9);
		width: 90%;
		max-width: 360px;
		background: rgba(255, 255, 255, 0.08);
		backdrop-filter: blur(16px);
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.1);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
		overflow: hidden;
		opacity: 0;
		animation: modalSlideIn 0.3s ease-out forwards;
	}
	
	/* 白天模式下的交易弹框背景 */
	.theme-light .trading-modal {
		background: rgb(66, 63, 85);
		backdrop-filter: blur(16px);
		border: 1px solid rgba(255, 255, 255, 0.15);
		box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
	}
	
	/* 白天模式下的结果弹框背景 */
	.theme-light .result-modal {
		background: rgb(66, 63, 85);
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.15);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5), 0 4px 16px rgba(0, 0, 0, 0.3);
	}
	
	/* 白天模式下的弹框头部背景 */
	.theme-light .modal-header {
		background: rgba(255, 255, 255, 0.08);
		border-bottom: 1px solid rgba(255, 255, 255, 0.15);
	}

	/* 响应式设计：确保在所有屏幕尺寸下都完美居中 */
	@media screen and (max-width: 400px) {
		.trading-modal,
		.result-modal {
			width: 95%;
			max-width: 340px;
		}
	}

	@media screen and (max-height: 600px) {
		.trading-modal,
		.result-modal {
			max-height: 90vh;
			overflow-y: auto;
		}
	}

	.modal-header {
		padding: 12px 16px 8px;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(255, 255, 255, 0.05);
		text-align: center;
	}

	.modal-title {
		font-size: 15px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.95);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
		text-align: center;
		margin: 0;
		line-height: 1.2;
	}

	.modal-content {
		padding: 12px 16px;
	}

	.info-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 6px 0;
	}

	.info-label {
		font-size: 13px;
		color: rgba(255, 255, 255, 0.7);
		font-weight: 500;
	}

	.info-value {
		text-align: right;
	}

	.info-value-text {
		font-size: 13px;
		color: rgba(255, 255, 255, 0.95);
		font-weight: 600;
	}

	.direction-up {
		color: #10B981;
		font-weight: 600;
		font-size: 13px;
		text-shadow: 0 1px 2px rgba(16, 185, 129, 0.3);
	}

	.direction-down {
		color: #EF4444;
		font-weight: 600;
		font-size: 13px;
		text-shadow: 0 1px 2px rgba(239, 68, 68, 0.3);
	}

	.price-value {
		color: #F59E0B;
		font-weight: 600;
		font-size: 13px;
		text-shadow: 0 1px 2px rgba(245, 158, 11, 0.3);
	}

	.amount-value {
		color: rgba(255, 255, 255, 0.95);
		font-weight: 600;
		font-size: 13px;
	}

	.info-divider {
		height: 1px;
		background: rgba(255, 255, 255, 0.1);
		margin: 0;
	}

	.section-divider {
		height: 1px;
		background: rgba(255, 255, 255, 0.1);
		margin: 4px 16px;
	}

	.selection-section {
		padding: 0 16px 6px;
	}

	.section-label {
		font-size: 12px;
		color: rgba(255, 255, 255, 0.7);
		font-weight: 500;
		margin-bottom: 4px;
		display: block;
		line-height: 1.2;
	}

	.time-options {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-bottom: 6px;
	}

	.amount-options {
		display: flex;
		flex-wrap: wrap;
		gap: 4px;
		margin-bottom: 6px;
		max-height: none;
		overflow: visible;
	}

	.input-container {
		width: 100%;
	}

	.amount-input {
		width: 100%;
		height: 32px;
		background: rgba(255, 255, 255, 0.08);
		border: 1px solid rgba(255, 255, 255, 0.2);
		border-radius: 4px;
		color: rgba(255, 255, 255, 0.95);
		font-weight: 600;
		text-align: center;
		font-size: 13px;
		box-sizing: border-box;
		transition: all 0.2s ease;
	}

	.amount-input:focus {
		border-color: rgba(102, 126, 234, 0.5);
		background: rgba(255, 255, 255, 0.12);
		box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
	}

	.balance-info {
		padding: 8px 16px;
		background: rgba(255, 255, 255, 0.03);
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.balance-label {
		font-size: 12px;
		color: rgba(255, 255, 255, 0.7);
		font-weight: 500;
	}

	.balance-value {
		font-size: 13px;
		color: #10B981;
		font-weight: 600;
		text-shadow: 0 1px 2px rgba(16, 185, 129, 0.3);
	}

	.modal-actions {
		padding: 12px 16px;
		display: flex;
		gap: 8px;
		border-top: 1px solid rgba(255, 255, 255, 0.1);
		background: rgba(255, 255, 255, 0.03);
	}

	.modal-button {
		flex: 1;
		height: 36px;
		border-radius: 4px;
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.2s ease;
		font-weight: 600;
	}

	.cancel-button {
		background: rgba(255, 255, 255, 0.1);
		border: 1px solid rgba(255, 255, 255, 0.2);
	}

	.cancel-button:active {
		transform: scale(0.98);
		background: rgba(255, 255, 255, 0.15);
	}

	.confirm-button {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border: 1px solid rgba(102, 126, 234, 0.3);
		box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
	}

	.confirm-button:active {
		transform: scale(0.98);
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
	}

	.button-text {
		font-size: 13px;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.95);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 结果弹框样式 - 精美优化版 */
	.result-modal {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%) scale(0.9);
		width: 90%;
		max-width: 360px;
		min-width: 300px;
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.08) 100%);
		backdrop-filter: blur(20px);
		border-radius: 16px;
		border: 1px solid rgba(255, 255, 255, 0.15);
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 4px 16px rgba(0, 0, 0, 0.2);
		overflow: hidden;
		opacity: 0;
		animation: modalSlideIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
		padding: 24px 20px;
		text-align: center;
		box-sizing: border-box;
	}

	.result-modal::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
	}

	.result-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 16px;
		width: 100%;
	}

	/* 简洁倒计时样式 */
	.result-modal .countdown-container {
		padding: 4px 0;
		margin-bottom: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.simple-countdown {
		display: flex;
		align-items: baseline;
		justify-content: center;
		gap: 4px;
		padding: 4px 8px;
		background: rgba(59, 130, 246, 0.08);
		border-radius: 6px;
		border: 1px solid rgba(59, 130, 246, 0.15);
		backdrop-filter: blur(4px);
	}

	.countdown-number {
		font-size: 24px;
		font-weight: 700;
		color: #3B82F6;
		text-shadow: 0 1px 4px rgba(59, 130, 246, 0.2);
		line-height: 1;
		letter-spacing: -1px;
	}

	.countdown-unit {
		font-size: 12px;
		font-weight: 500;
		color: rgba(59, 130, 246, 0.8);
		margin-left: 2px;
		align-self: flex-end;
		margin-bottom: 2px;
	}

	/* 交易信息行样式优化 */
	.result-modal .trade-info-container {
		width: 100%;
		max-width: 100%;
		background: rgba(255, 255, 255, 0.05);
		border-radius: 12px;
		padding: 16px;
		border: 1px solid rgba(255, 255, 255, 0.08);
		box-sizing: border-box;
		overflow: hidden;
	}

	.result-modal .trade-info-row {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 8px 0;
		border-bottom: 1px solid rgba(255, 255, 255, 0.08);
		position: relative;
		width: 100%;
		box-sizing: border-box;
	}

	.result-modal .trade-info-row:last-child {
		border-bottom: none;
		margin-bottom: 0;
	}

	.result-modal .trade-info-label {
		color: rgba(255, 255, 255, 0.65);
		font-size: 13px;
		font-weight: 500;
		flex-shrink: 0;
		width: 80px;
		text-align: left;
		letter-spacing: 0.5px;
	}

	.result-modal .trade-info-value {
		color: rgba(255, 255, 255, 0.95);
		font-size: 14px;
		font-weight: 600;
		text-align: right;
		flex: 1;
		margin-left: 12px;
		min-width: 0;
		word-break: break-all;
		overflow-wrap: break-word;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
	}

	/* 方向和盈亏颜色优化 */
	.result-modal .direction-up,
	.result-modal .profit-text {
		color: #10B981 !important;  /* 标准绿色-涨 */
		text-shadow: 0 0 8px rgba(16, 185, 129, 0.3);
	}

	.result-modal .direction-down,
	.result-modal .loss-text {
		color: #EF4444 !important;  /* 标准红色-跌 */
		text-shadow: 0 0 8px rgba(239, 68, 68, 0.3);
	}

	.result-modal .draw-text {
		color: #6B7280 !important;  /* 平局用灰色 */
		text-shadow: 0 0 8px rgba(107, 114, 128, 0.3);
	}

	/* 价格数值强调 */
	.result-modal .price-highlight {
		color: #FFD700 !important;
		font-weight: 700;
		text-shadow: 0 0 8px rgba(255, 215, 0, 0.2);
	}

	@keyframes modalSlideIn {
		0% {
			opacity: 0;
			transform: translate(-50%, -50%) scale(0.9);
		}
		60% {
			transform: translate(-50%, -50%) scale(1.02);
		}
		100% {
			opacity: 1;
			transform: translate(-50%, -50%) scale(1);
		}
	}

	/* 自定义错误提示弹框样式 */
	.custom-error-popup {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 999999;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.6);
		backdrop-filter: blur(4px);
	}

	.error-popup-overlay {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		padding: 20px;
		box-sizing: border-box;
	}

	.error-popup-content {
		background: linear-gradient(145deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%);
		backdrop-filter: blur(20px);
		border-radius: 12px;
		border: 1px solid rgba(255, 255, 255, 0.2);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
		padding: 16px;
		min-width: 240px;
		max-width: 280px;
		text-align: center;
		animation: errorPopupSlideIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		position: relative;
		z-index: 1000000;
	}

	.error-icon {
		font-size: 24px;
		margin-bottom: 8px;
		line-height: 1;
	}

	.error-message {
		color: #DC2626;
		font-size: 14px;
		font-weight: 500;
		line-height: 1.4;
		margin-bottom: 16px;
		display: block;
		text-align: center;
	}

	.error-button {
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		border: 1px solid rgba(102, 126, 234, 0.3);
		border-radius: 6px;
		padding: 8px 20px;
		cursor: pointer;
		transition: all 0.2s ease;
		box-shadow: 0 3px 8px rgba(102, 126, 234, 0.3);
	}

	.error-button:active {
		transform: scale(0.98);
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.4);
	}

	.error-button-text {
		color: rgba(255, 255, 255, 0.95);
		font-size: 13px;
		font-weight: 600;
	}

	@keyframes errorPopupSlideIn {
		0% {
			opacity: 0;
			transform: scale(0.8) translateY(20px);
		}
		100% {
			opacity: 1;
			transform: scale(1) translateY(0);
		}
	}

	.btns {
		position: fixed;
		z-index: 9000;
		left: 0;
		right: 0;
		bottom: 0;
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		padding: 10px;
		box-sizing: border-box;
		background: transparent;
	}

	.btn {
		flex: 1;
		height: 40px;
		border-radius: 4px;
		line-height: 40px;
		text-align: center;
		color: #fff;
		font-size: 16px;
	}

	.btn-green {
		background-color: #38ad70 !important;
	}

	.btn-red {
		margin-right: 20px;
		background-color: #fe5c57 !important;
	}

	/* 确保按钮在黑夜模式下保持原色 */
	.theme-dark .btn-green {
		background-color: #38ad70 !important;
		color: #fff !important;
	}

	.theme-dark .btn-red {
		background-color: #fe5c57 !important;
		color: #fff !important;
	}

	/* 白天模式下的按钮样式 */
	.theme-light .btns {
		background: transparent;
	}

	.theme-light .btn {
		display: flex;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s ease;
		background: rgb(114 25 144);
		/*border: 1px solid rgb(39 37 37 / 58%);*/
		border-radius: 20px !important;
		backdrop-filter: blur(10px);
	}

	.theme-light .btn-green {
		background: rgb(114 25 144);
		color: #fff !important;
	}

	.theme-light .btn-red {
		background: rgb(114 25 144);
		margin-right: 20px;
		color: #fff !important;
	}
</style>
</style>