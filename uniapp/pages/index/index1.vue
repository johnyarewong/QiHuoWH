<template>
	<view>
		<!-- 固定在右上角的语言选择器 -->
		<view class="language-selector-fixed">
			<view class="language-trigger" @click="lang()">
				<image class="current-flag-img" :src="getCurrentFlagImage()" mode="aspectFit"></image>
				<text class="current-lang">{{$t('locale.auto')}}</text>
				<text class="dropdown-arrow">▼</text>
			</view>
			<view class="locale-list" :style="dis">
				<view class="locale-item" v-for="(item, index) in locales" :key="index" @click="onLocaleChange(item)">
					<image class="flag-img" :src="item.flagImg" mode="aspectFit"></image>
					<text class="text">{{item.text}}</text>
				</view>
			</view>
		</view>
		
		<view class="top_div">
			<view>
				<image src="../../static/avator.png"></image>
			</view>
			<!-- <view>
			<span style="margin-left: -60%;">{{username}}</span>
			</view> -->
		</view>
		<l-swiper type="card" :banner="banner" v-model="curr" :interval="5000" :height="120"></l-swiper>
		<view class="gong_div">
			<image src="../../static/gonggao.png"></image>
			<marquee style="line-height: 40px;color: #999;margin-left: 10px;">{{gong_text}}</marquee>
		</view>
		<view style="width: 85%;margin-left: 5%;margin-top: 10px;">
			<view style="display: flex;width: 100%;">
				<view style="width: 50%;">
					<span :class="div_f_v1">{{$t('index_text1')}}</span>
				</view>
			</view>
		</view>
		<view class="div_k">
			<view class="div_overflow">
				<view class="div_overflow_z" v-for="(item, index) in data_k" :key="index" @click="go_k(item.pid)">
					<view class="div_overflow_span1">{{item.ptitle}}</view>
					<view class="div_overflow_span2" v-if="data_k_v[index] == 1 || data_k_v[index] == 0" style="color: #0ab45b;">{{item.Price}}</view>
					<view class="div_overflow_span2" v-if="data_k_v[index] == 2" style="color: #fe5c57;">{{item.Price}}</view>
					<view class="div_overflow_span3" v-if="data_k_v[index] == 1 || data_k_v[index] == 0" style="color: #0ab45b;"><image src="../../static/rise.png"></image></view>
					<view class="div_overflow_span3" v-if="data_k_v[index] == 2" style="color: #fe5c57;"><image src="../../static/decline.png"></image></view>
				</view>
			</view>
		</view>
		<!-- <image src="../../static/index_banner_u.png" style="width: 85%;margin-left: 7.5%;height: 80px;border-radius: 6px;margin-top: 15px;"></image> -->
		<view style="width: 85%;margin-left: 5%;margin-top: 10px;">
			<view style="display: flex;width: 100%;">
				<view style="width: 50%;">
					<span :class="div_f_v1" @click="z_an(0)">{{$t('index_text2')}}</span>
				</view>
				
			</view>
		</view>
		<view v-for="(item, index) in data_k" :key="index" @click="go_k(item.pid)">
			<view style="width: 90%;margin-left: 5%;">
				<view style="padding: 15px 0;display: flex;background-color: #f7f7ff;border-radius: 10px;margin: 15px 0;">
					<view style="width: 40%;line-height: 30px;font-weight: bold;padding-left: 10px;">
						<span>{{item.ptitle}}</span>
					</view>
					<!-- <view style="width: 30%;">
						<span style="margin-left: 10px;font-size: 16px;color: #0ab45b;" v-if="data_k_v[index] == 1 || data_k_v[index] == 0">{{item.Price}}</span>
						<span style="margin-left: 10px;font-size: 16px;color: #fe5c57;" v-if="data_k_v[index] == 2">{{item.Price}}</span>
					</view> -->
					<view style="width: 30%;line-height: 30px;text-align: center;" :class="dis_none1">
						<span style="font-size: 16px;color: #0ab45b;" v-if="data_k_v[index] == 1 || data_k_v[index] == 0">{{item.High}}</span>
						<span style="font-size: 16px;color: #fe5c57;" v-if="data_k_v[index] == 2">{{item.High}}</span>
					</view>
					<view style="width: 30%;text-align: center;padding-right: 10px;">
						<view style="background: #31cf9c;width: 85px;margin-left: calc(100% - 85px);height: 30px;border-radius: 4px;" v-if="data_k_v[index] == 1 || data_k_v[index] == 0">
							<span style="line-height: 30px;font-size: 16px;" >{{item.Price}}</span>
						</view>
						<view style="background: #ef5929;;width: 85px;margin-left: calc(100% - 85px);height: 30px;border-radius: 4px;" v-if="data_k_v[index] == 2">
							<span style="line-height: 30px;font-size: 16px;">{{item.Price}}</span>
						</view>
					</view>
				</view>
			</view>
			
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				systemLocale: '',
				applicationLocale: '',
				dis: "display: none",
				div_f_v1: "div_f_css_x",
				div_f_v2: "div_f_css",
				banner: ['../../static/lb01.png','../../static/lb02.png','../../static/lb03.png'],
				curr: 0,
				gong_text: "",
				gong_v: ["",""],
				data_k: "",
				data_k0: "",
				data_k_v: [],
				low_v: [this.$t('index_text3'),this.$t('index_text4')],
				low_High: "",
				dis_none1: "dis_none",
				dis_none2: "dis_none",
				timer: "",
				an_v: 0,
			}
		},
		computed: {
			locales() {
				return [{
						text: this.$t('locale.zh-hans'),
						code: 'zh-Hans',
						flagImg: '../../static/flags/cn.svg'
					},
					{
						text: this.$t('locale.zh-hant'),
						code: 'zh-Hant',
						flagImg: '../../static/flags/tw.svg'
					},
					{
						text: this.$t('locale.en'),
						code: 'en',
						flagImg: '../../static/flags/us.svg'
					},
					{
						text: this.$t('locale.ja'),
						code: 'ja',
						flagImg: '../../static/flags/jp.svg'
					},
					{
						text: this.$t('locale.th'),
						code: 'th',
						flagImg: '../../static/flags/th.svg'
					},
					{
						text: this.$t('locale.hi'),
						code: 'hi',
						flagImg: '../../static/flags/in.svg'
					},
					{
						text: this.$t('locale.ms'),
						code: 'ms',
						flagImg: '../../static/flags/my.svg'
					},
					{
						text: this.$t('locale.ru'),
						code: 'ru',
						flagImg: '../../static/flags/ru.svg'
					},
				{
					text: this.$t('locale.ko'),
					code: 'ko',
					flagImg: '../../static/flags/kr.svg'
				},
			{
				text: this.$t('locale.es'),
				code: 'es',
				flagImg: '../../static/flags/es.svg'
			},
			{
				text: this.$t('locale.fr'),
				code: 'fr',
				flagImg: '../../static/flags/fr.svg'
			},
			{
				text: this.$t('locale.de'),
				code: 'de',
				flagImg: '../../static/flags/de.svg'
			},
			{
				text: this.$t('locale.it'),
				code: 'it',
				flagImg: '../../static/flags/it.svg'
			},
			{
				text: this.$t('locale.pt'),
				code: 'pt',
				flagImg: '../../static/flags/pt.svg'
			},
			{
				text: this.$t('locale.vi'),
				code: 'vi',
				flagImg: '../../static/flags/vn.svg'
			},
			{
				text: this.$t('locale.bn'),
				code: 'bn',
				flagImg: '../../static/flags/bd.svg'
			}
		]
	}
},
		onLoad() {
			let systemInfo = uni.getSystemInfoSync();
			this.systemLocale = systemInfo.language;
			this.applicationLocale = uni.getLocale();
			this.isAndroid = systemInfo.platform.toLowerCase() === 'android';
			uni.onLocaleChange((e) => {
				this.applicationLocale = e.locale;
			})
			let this_ = this;
			uni.getStorage({
				key: 'id',
				success: res => {
					this_.get_gong();
					this_.z_an(0);
					this_.timer = setInterval(function(){
						this_.data_k0 = this_.data_k;
						this_.z_an(200);
					},2000);
				},
				fail: function () {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
			})
		},
		onShow() {
			let this_ = this;
			uni.getStorage({
				key: 'id',
				success: res => {
					this_.get_gong();
					this_.z_an(0);
					this_.timer = setInterval(function(){
						this_.data_k0 = this_.data_k;
						this_.z_an(200);
					},2000);
				},
				fail: function () {
					uni.navigateTo({
						url: '/pages/login/login'
					})
				}
			})
			var lang = "";
			if(this.$t('locale.en') == "English"){
				lang = "zh-en";
				this_.gong_text = this_.gong_v[1]
			}else if(this.$t('locale.ja') == "日本語"){
				lang = "zh-ja";
				this_.gong_text = this_.gong_v[2]
			}else{
				lang = "zh-cn";
				this_.gong_text = this_.gong_v[0]
			}
			uni.request({
				url: '/api/index/login/langSetting',
				method: 'POST',
				data: {
					lang: lang
				},
				success: (res) => {
					
				}
			})
		},
		onHide () {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		onUnload() {
			clearTimeout(this.timer); 
			this.timer = "";
		},
		methods: {
			ajaxindexpro() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				uni.request({
					url: '/api/index/index/ajaxindexpro',
					method: 'GET',
					data: {
						user_id: id
					},
					success: (res) => {
						var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
						var result = JSON.parse(decryptStr);
						if(this_.data_k0 != ""){
							for(var i in result) {
								if(this_.data_k0[i].Price > result[i].Price){
									this_.data_k_v[i] = 1;
								}else if(this_.data_k0[i].Price < result[i].Price){
									this_.data_k_v[i] = 2;
								}else{
									if(!this_.data_k_v[i]){
										this_.data_k_v[i] = 0;
									}
								}
							}
						}
						this_.data_k = result;
					}
				})
			},
			get_gong() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				uni.request({
					url: '/api/index/Config/index',
					method: 'POST',
					data: {
						user_id: id
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.gong_v[2] = res.data.data[7].value;
							this_.gong_v[0] = res.data.data[6].value;
							this_.gong_v[1] = res.data.data[2].value;
							if(this_.$t('locale.auto') == "Japanese"){
								this_.gong_text = this_.gong_v[2]
							}else if(this_.$t('locale.auto') == "Chinese"){
								this_.gong_text = this_.gong_v[0]
							}else{
								this_.gong_text = this_.gong_v[1]
							}
						}
					}
				})
			},
			z_an(x) {
				if(x == 200){
					x = this.an_v;
				}
				if(x == 0){
					this.dis_none1 = "";
					this.dis_none2 = "dis_none";
					this.div_f_v1 = "div_f_css_x";
					this.div_f_v2 = "div_f_css";
				}else{
					this.dis_none2 = "";
					this.dis_none1 = "dis_none";
					this.div_f_v2 = "div_f_css_x";
					this.div_f_v1 = "div_f_css";
				}
				this.low_High = this.low_v[x];
				this.an_v = x;
				this.ajaxindexpro();
			},
			go_k(x) {
				let this_ = this;
				uni.setStorage({
					key: 'order_name',
					data: this_.data_k[x].ptitle,
					success () {
						uni.navigateTo({
							url: '/pages/api_k/api_k?id='+x
						})
					}
				})
			},
			getCurrentFlagImage() {
				const currentLocale = uni.getLocale();
				const currentLang = this.locales.find(item => item.code === currentLocale);
				return currentLang ? currentLang.flagImg : '../../static/flags/default.svg';
			},
			login() {
				uni.navigateTo({
					url: '/pages/login/login'
				})
			},
			lang() {
				if (this.dis == "display: block") {
					this.dis = "display: none"
				} else {
					this.dis = "display: block"
				}
			},
			onLocaleChange(e) {
				let this_ = this;
				var lang = "";
				
				// 统一处理语言设置，确保在所有平台上都生效
				uni.setLocale(e.code);
				if (this_.$i18n) {
					this_.$i18n.locale = e.code;
				}
				
				// 强制触发响应式更新
				this_.$forceUpdate();
				
				// 更新公告文本和语言代码
				if(e.code == "ja"){
					lang = "zh-ja";
					this_.gong_text = this_.gong_v[2]
				}else if(e.code == "en"){
					lang = "zh-en";
					this_.gong_text = this_.gong_v[1]
				}else if(e.code == "zh-Hant"){
					lang = "zh-tw";
					this_.gong_text = this_.gong_v[0] // 使用中文公告
				}else if(e.code == "th"){
					lang = "zh-th";
					this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
				}else if(e.code == "hi"){
					lang = "zh-hi";
					this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
				}else if(e.code == "ms"){
					lang = "zh-ms";
					this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
				}else if(e.code == "ru"){
					lang = "zh-ru";
					this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
			}else if(e.code == "ko"){
				lang = "zh-ko";
				this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "es"){
			lang = "zh-es";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "fr"){
			lang = "zh-fr";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "de"){
			lang = "zh-de";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "it"){
			lang = "zh-it";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "pt"){
			lang = "zh-pt";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "vi"){
			lang = "zh-vi";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else if(e.code == "bn"){
			lang = "zh-bn";
			this_.gong_text = this_.gong_v[1] // 使用英文公告，可根据需要调整
		}else{
			lang = "zh-cn";
			this_.gong_text = this_.gong_v[0]
		}
		
		// 关闭下拉菜单
				this.dis = "display: none"
				
				// 使用 nextTick 确保 DOM 更新后再保存设置
				this_.$nextTick(() => {
					// 异步调用API保存语言设置
					uni.request({
						url: '/api/index/login/langSetting',
						method: 'POST',
						data: {
							lang: lang
						},
						success: (res) => {
							// 语言设置已保存到服务器
						},
						fail: (err) => {
							// 语言设置保存失败
						}
					})
				});
			}
		}
	}
</script>

<style>
	.dis_none{
		display: none;
	}
	.div_top_span{
		width: 85%;
		margin-left: 7.5%;
		background: #f7f7fa;
		display: flex;
		text-align: center;
		padding: 5px 0;
		margin-top: 12px;
		border-radius: 2px;
	}
	.div_top_span view{
		font-size: 0.24rem;
		color: #90a2b0;
	}
	.div_f_css_x{
		border-left: 3px solid #0b7dd5;
		color: #000;
		/* padding: 10px 30px; */
		padding-left: 5px;
		font-weight: bold;
	}
	.div_f_css{
		font-weight: bold;
		color: #90A2B0;
	}
	.div_k{
		width: 90%;
		margin-left: 5%;
		margin-top: 20px;
	}
	.div_overflow{
		width: 100%;
		overflow-x: auto;
		white-space: nowrap;
		padding-bottom: 10px;
	}
	.div_overflow_z{
		width: 120px;
		text-align: center;
		display: inline-block;
		background-color: #f7f7ff;
		border-radius: 5px;
		margin-left: 5px;
	}
	.div_overflow_span1{
		font-size: 13px;
		font-weight: bold;
		background-color: #163643;
		border-radius: 50px;
		margin: 5px 10px 5px 10px;
		color: #fff;
	}
	.div_overflow_span2{
		margin-bottom: 2px;
		font-size: 16px;
		font-weight: bold;
		color: #0ab45b;
	}
	.div_overflow_span3{
		font-size: 13px;
		color: #0ab45b;
		width: 120px;
		height: 40px;
	}
	.div_overflow_span3 image{
		font-size: 13px;
		color: #0ab45b;
		width: 100px;
		height: 35px;
		border-radius: 2px;
	}
	.gong_div{
		display: flex;
		width: 90%;
		height: 40px;
		background: #F5F5F5;
		border-radius: 10px;
		margin-left: 5%;
	}
	.gong_div image{
		width: 24px;
		height: 24px;
		margin: 8px 0 0 10px;
	}
	.top_div {
		display: flex;
		/* height: 90px; */
		height: 40px;
	}

	.top_div view {
		width: 50%;
	}

	.top_div view image {
		border-radius: 50%;
		width: 30px;
		height: 30px;
		/* width: 140px;
		height: 60px; */
		margin-left: 10px;
		margin-top: 10px;
	}

	.top_div view span {
		line-height: 50px;
		/* margin-right: 40px; */
		margin-right: 10px;
		color: #259fdd;
		font-size: 16px;
		font-weight: bold;
	}
</style>
<style>
	.language-selector-fixed {
		position: fixed;
		top: 10px;
		right: 15px;
		z-index: 10000;
	}

	.locale-list {
		min-width: 200px;
		max-width: 240px;
		max-height: 400px;
		background: #fff;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
		border-radius: 8px;
		position: absolute;
		top: 45px;
		right: 0;
		z-index: 9999;
		border: 1px solid #e1e5e9;
		overflow-y: auto;
		overflow-x: hidden;
		scrollbar-width: thin;
		scrollbar-color: rgba(102, 126, 234, 0.3) transparent;
	}
	
	/* 自定义滚动条样式 */
	.locale-list::-webkit-scrollbar {
		width: 6px;
	}
	
	.locale-list::-webkit-scrollbar-track {
		background: transparent;
		border-radius: 3px;
	}
	
	.locale-list::-webkit-scrollbar-thumb {
		background: rgba(102, 126, 234, 0.3);
		border-radius: 3px;
		transition: all 0.3s ease;
	}
	
	.locale-list::-webkit-scrollbar-thumb:hover {
		background: rgba(102, 126, 234, 0.5);
	}

	.title {
		font-size: 16px;
		font-weight: bold;
		margin-bottom: 15px;
	}

	.description {
		font-size: 14px;
		opacity: 0.6;
		margin-bottom: 15px;
	}

	.detail-link {
		font-size: 14px;
		word-break: break-all;
	}

	.link {
		color: #007AFF;
		margin-left: 10px;
	}

	.locale-setting {
		font-size: 16px;
		font-weight: bold;
		margin-top: 25px;
		margin-bottom: 5px;
		padding-bottom: 5px;
		border-bottom: 1px solid #f0f0f0;
	}

	.list-item {
		font-size: 14px;
		padding: 10px 0;
	}

	.list-item .v {
		margin-left: 5px;
	}

	.locale-item {
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 12px 16px;
		cursor: pointer;
		transition: all 0.2s ease;
		border-bottom: 1px solid #f0f0f0;
	}
	
	.locale-item:last-child {
		border-bottom: none;
	}
	
	.locale-item:hover {
		background-color: #f8f9fa;
	}
	
	.locale-item:active {
		background-color: #e9ecef;
	}

	.locale-item .flag {
		font-size: 18px;
		margin-right: 12px;
		line-height: 1;
	}

	.language-trigger {
		display: flex;
		align-items: center;
		padding: 8px 12px;
		background: rgba(255, 255, 255, 0.95);
		border-radius: 6px;
		border: 1px solid #e1e5e9;
		cursor: pointer;
		transition: all 0.2s ease;
		backdrop-filter: blur(10px);
		white-space: nowrap;
	}
	
	.language-trigger:hover {
		background: rgba(255, 255, 255, 1);
		border-color: #259fdd;
		box-shadow: 0 2px 8px rgba(37, 159, 221, 0.2);
	}
	
	.current-flag-img {
		width: 18px;
		height: 12px;
		margin-right: 6px;
		border-radius: 2px;
		flex-shrink: 0;
	}
	
	.current-lang {
		font-size: 13px;
		color: #333;
		margin-right: 6px;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 80px;
	}
	
	.dropdown-arrow {
		font-size: 10px;
		color: #666;
		transition: transform 0.2s ease;
		flex-shrink: 0;
	}

	.flag-img {
		width: 20px;
		height: 14px;
		margin-right: 10px;
		border-radius: 2px;
		flex-shrink: 0;
	}

	.locale-item .text {
		color: #333;
		font-size: 13px;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.icon-check {
		margin-right: 5px;
		border: 2px solid #007aff;
		border-left: 0;
		border-top: 0;
		height: 12px;
		width: 6px;
		transform-origin: center;
		/* #ifndef APP-NVUE */
		transition: all 0.3s;
		/* #endif */
		transform: rotate(45deg);
	}
</style>