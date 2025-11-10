<template>
	<view class="page-container" :class="'theme-' + currentTheme" @click="handlePageClick">
		<!-- 顶部导航栏 -->
		<view class="navbar" :class="'theme-' + currentTheme">
			<view class="navbar-logo">
				<image src="https://static-redesign.cnbcfm.com/dist/7821ea3cb72f88388591.svg" class="logo-img" mode="widthFix"></image>
			</view>
			<view class="navbar-actions">
				<!-- 主题切换按钮 -->
				<view class="theme-toggle-btn" @click.stop="toggleTheme()">
					<view class="theme-icon-container">
						<!-- 太阳图标 (白天模式) - 黄色太阳 -->
						<svg v-if="currentTheme === 'light'" class="theme-icon theme-icon-sun" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<circle cx="12" cy="12" r="4" fill="#FFD700"/>
							<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" stroke="#FFA500" stroke-width="2" stroke-linecap="round"/>
						</svg>
						<!-- 月亮图标 (黑夜模式) -->
						<svg v-else class="theme-icon theme-icon-moon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor"/>
						</svg>
					</view>
				</view>
				
				<view class="language-trigger" @click.stop="lang()">
					<image class="current-flag-img" :src="getCurrentFlagImage()" mode="aspectFit"></image>
					<text class="current-lang">{{$t('locale.auto')}}</text>
					<text class="dropdown-arrow">▼</text>
				</view>
				<view class="locale-list" :style="dis" @click.stop>
					<view class="locale-item" v-for="(item, index) in locales" :key="index" @click="onLocaleChange(item)">
						<image class="flag-img" :src="item.flagImg" mode="aspectFit"></image>
						<text class="text">{{item.text}}</text>
					</view>
				</view>
			</view>
		</view>
	<!-- 自定义带标题的轮播图 -->
	<view class="custom-swiper-container">
		<swiper :indicator-dots="true" :autoplay="true" :interval="5000" :duration="300" :circular="true" 
			class="custom-swiper" @change="onSwiperChange" previous-margin="60rpx" next-margin="60rpx">
			<swiper-item v-for="(item, index) in bannerWithTitles" :key="index" class="custom-swiper-item">
				<view class="banner-card" :class="currentBannerIndex !== index ? 'banner-scale' : ''">
					<image :src="item.image" class="banner-image" mode="scaleToFill"></image>
					<view class="banner-title-overlay">
						<text class="banner-title">{{ item.title }}</text>
					</view>
				</view>
			</swiper-item>
		</swiper>
	</view>
	
	<view class="gong_div">
			<view class="announcement-icon">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
					<path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" fill="currentColor"/>
					<path d="M19 15L19.74 17.74L22.5 18.5L19.74 19.26L19 22L18.26 19.26L15.5 18.5L18.26 17.74L19 15Z" fill="currentColor"/>
					<path d="M19 8L19.74 5.26L22.5 4.5L19.74 3.74L19 1L18.26 3.74L15.5 4.5L18.26 5.26L19 8Z" fill="currentColor"/>
				</svg>
			</view>
			<marquee style="line-height: 44px;color: rgba(255, 255, 255, 0.8);margin-left: 10px;text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);font-size: 13px;">{{gong_text}}</marquee>
		</view>
		
		<!-- 功能按钮区域 -->
		<view class="function-buttons-container">
	<view class="function-button" @click="handleRecharge">
		<view class="function-icon" style="background: linear-gradient(105deg, rgb(37 45 81) 0%, rgb(106 41 172) 100%);">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
				<path d="M12 8v8m4-4H8m11 8H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</view>
		<text class="function-label">{{$t('function_recharge')}}</text>
	</view>
	
	<view class="function-button" @click="handleInvite">
		<view class="function-icon" style="background: linear-gradient(210deg, rgb(160 70 170) 0%, rgb(230 54 77) 100%);">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
				<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2m22-2v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</view>
		<text class="function-label">{{$t('function_invite')}}</text>
	</view>
	
	<view class="function-button" @click="handleTeam">
		<view class="function-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
				<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				<path d="M8 10h.01M12 10h.01M16 10h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</view>
		<text class="function-label">{{$t('function_team')}}</text>
	</view>
	
	<view class="function-button" @click="handleTask">
		<view class="function-icon" style="background: linear-gradient(261deg, rgb(196 205 34) 0%, rgb(238 193 80) 100%);">
			<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
				<path d="M22 12h-4l-3 9L9 3l-3 9H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</view>
		<text class="function-label">{{$t('function_task')}}</text>
	</view>
		
		<view class="function-button" @click="handleReward">
			<view class="function-icon" style="background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
					<path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
					<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 3.417 1.415 2 2 0 0 1-.587 1.415l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</view>
			<text class="function-label">{{$t('function_reward')}}</text>
		</view>
		
		<view class="function-button" @click="handleDownload">
			<view class="function-icon" style="background: linear-gradient(135deg, #ffd89b 0%, #19547b 100%);">
				<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="icon-svg">
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4m4-5l5 5 5-5m-5 5V3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
				</svg>
			</view>
			<text class="function-label">{{$t('function_download')}}</text>
		</view>
	</view>
		
		<!-- 热门板块（已注释） -->
		<!-- <view style="width: 85%;margin-left: 5%;margin-top: 10px;">
			<view style="display: flex;width: 100%;">
				<view style="width: 50%;">
					<span :class="div_f_v1">{{$t('index_text1')}}</span>
				</view>
			</view>
		</view>
		<view class="hot-quotes-container">
			<view class="hot-quotes-scroll">
				<view class="hot-quote-card" v-for="(item, index) in filteredData" :key="index" @click="go_k(item._originalKey)">
					<view class="hot-card-header">
						<view class="hot-quote-title">{{item.ptitle}}</view>
						<view class="hot-trend-badge">
							<view class="trend-icon-container">
								<image v-if="data_k_v[item._originalKey] == 2" 
									src="../../static/buytop.png" 
									class="trend-icon-image"
									mode="aspectFit"
								/>
								<image v-else-if="data_k_v[item._originalKey] == 1" 
									src="../../static/buydown.png" 
									class="trend-icon-image"
									mode="aspectFit"
								/>
							</view>
							<text class="trend-percent-text">{{getChangePercent(item._originalKey)}}</text>
						</view>
					</view>
					
					<view class="hot-quote-price" :class="getPriceClass(item._originalKey)">{{item.Price}}</view>
					
					<view class="hot-chart-container">
						<svg class="hot-price-chart" viewBox="0 0 110 38" :class="getTrendClass(item._originalKey)">
							<defs>
								<linearGradient :id="'hot-gradient-' + item._originalKey" x1="0%" y1="0%" x2="0%" y2="100%">
									<stop offset="0%" :stop-color="getChartColor(item._originalKey)" stop-opacity="0.4"/>
									<stop offset="100%" :stop-color="getChartColor(item._originalKey)" stop-opacity="0.1"/>
								</linearGradient>
							</defs>
							<path 
								:d="generateHotSVGPath(item._originalKey)" 
								fill="none" 
								:stroke="getChartColor(item._originalKey)" 
								stroke-width="1.5" 
								stroke-linecap="round"
								class="hot-chart-line"
							/>
							<path 
								:d="generateHotSVGFillPath(item._originalKey)" 
								:fill="'url(#hot-gradient-' + item._originalKey + ')'"
								class="hot-chart-fill"
							/>
						</svg>
					</view>
				</view>
			</view>
		</view> -->
		<!-- <image src="../../static/index_banner_u.png" style="width: 85%;margin-left: 7.5%;height: 80px;border-radius: 6px;margin-top: 15px;"></image> -->
		<!-- 行情按钮已注释 -->
		<!-- <view style="width: 85%;margin-left: 5%;margin-top: 10px;">
			<view style="display: flex;width: 100%;">
				<view style="width: 50%;">
					<span :class="div_f_v1" @click="z_an(0)">{{$t('index_text2')}}</span>
				</view>
				<view style="width: 50%;">
					<span :class="div_f_v2" @click="z_an(1)">{{$t('index_text2')}}</span>
				</view>
			</view>
		</view> -->
		
		<!-- 选项卡切换 -->
		<view class="market-tabs-container">
			<view class="market-tabs">
				<view 
					class="market-tab-item" 
					:class="{'market-tab-active': currentTab === 0}"
					@click="switchTab(0)"
				>
					<text class="market-tab-text">{{$t('index_tab1')}}</text>
					<view class="market-tab-indicator" v-if="currentTab === 0"></view>
				</view>
				<view 
					class="market-tab-item" 
					:class="{'market-tab-active': currentTab === 1}"
					@click="switchTab(1)"
				>
					<text class="market-tab-text">{{$t('index_tab2')}}</text>
					<view class="market-tab-indicator" v-if="currentTab === 1"></view>
				</view>
				<view 
					class="market-tab-item" 
					:class="{'market-tab-active': currentTab === 2}"
					@click="switchTab(2)"
				>
					<text class="market-tab-text">{{$t('index_tab3')}}</text>
					<view class="market-tab-indicator" v-if="currentTab === 2"></view>
				</view>
			</view>
		</view>
		
		<!-- <view class="div_top_span">
			<view style="width: 20%;">{{$t('index_text3')}}</view>
			<view style="width: 40%;margin-left: 10%;">{{$t('index_text4')}}</view>
			<view style="width: 30%;">{{low_High}}</view>
		</view> -->
		<view class="main-quotes-list">
			<view class="quote-item" :class="{'flipping': isFlipping}" :style="isFlipping ? `animation-delay: ${index * 0.03}s` : ''" v-for="(item, index) in filteredData" :key="index" @click="go_k(item._originalKey)">
				<view class="quote-main-card">
				<view class="quote-left-section">
					<view class="quote-symbol">
						<!-- 产品图标 - 方案A: 有图片时显示图片 -->
						<view class="product-icon product-icon-with-image" v-if="hasProductImage(item.ptitle)">
							<image 
								:src="getProductImagePath(item.ptitle)" 
								class="product-icon-image" 
								mode="aspectFit"
								:show-menu-by-longpress="false"
							></image>
						</view>
						<!-- 产品图标 - 方案B: 无图片时显示字母 -->
						<view class="product-icon" :style="getProductIconStyle(item.ptitle)" v-else>
							<text class="product-icon-text">{{getProductIconText(item.ptitle)}}</text>
						</view>
						<text class="symbol-name">{{item.ptitle}}</text>
					</view>
						<view class="quote-chart-container">
							<!-- SVG曲线图 -->
							<view class="svg-chart-container">
								<svg class="price-chart" viewBox="0 0 150 55" :class="getTrendClass(item._originalKey)">
									<defs>
										<linearGradient :id="'gradient-' + item._originalKey" x1="0%" y1="0%" x2="0%" y2="100%">
											<stop offset="0%" :stop-color="getChartColor(item._originalKey)" stop-opacity="0.3"/>
											<stop offset="100%" :stop-color="getChartColor(item._originalKey)" stop-opacity="0.05"/>
										</linearGradient>
										<linearGradient id="upGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#10B981"/>
											<stop offset="100%" stop-color="#059669"/>
										</linearGradient>
										<linearGradient id="downGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#EF4444"/>
											<stop offset="100%" stop-color="#DC2626"/>
										</linearGradient>
										<linearGradient id="flatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
											<stop offset="0%" stop-color="#6B7280"/>
											<stop offset="100%" stop-color="#4B5563"/>
										</linearGradient>
									</defs>
									<!-- 曲线路径 -->
									<path 
										:d="generateSVGPath(item._originalKey)" 
										fill="none" 
										:stroke="getChartColor(item._originalKey)" 
										stroke-width="2" 
										stroke-linecap="round"
										class="chart-line"
									/>
									<!-- 填充区域 -->
									<path 
										:d="generateSVGFillPath(item._originalKey)" 
										:fill="'url(#gradient-' + item._originalKey + ')'"
										class="chart-fill"
									/>
								</svg>
							</view>
						</view>
					</view>
					
					<view class="quote-right-section">
						<view class="quote-price-section">
							<text class="current-price" :class="getPriceClass(item._originalKey)">{{item.Price}}</text>
							<view class="price-change" :class="getTrendClass(item._originalKey)">
								<text class="change-arrow">{{getTrendArrow(item._originalKey)}}</text>
								<text class="change-percent">{{getChangePercent(item._originalKey)}}</text>
							</view>
						</view>
						<view class="quote-high-low" :class="dis_none1">
							<text class="high-low-label">{{$t('index_text4')}}</text>
							<text class="high-low-value" :class="getPriceClass(item._originalKey)">{{item.High}}</text>
						</view>
						<!-- 上涨/下跌图标 - 移至右下角 -->
						<view class="trend-badge-bottom">
							<!-- 上涨图片 -->
							<image v-if="data_k_v[item._originalKey] == 2" 
								src="../../static/buytop.png" 
								class="trend-badge-icon"
								mode="aspectFit"
							/>
							<!-- 下跌图片 -->
							<image v-else-if="data_k_v[item._originalKey] == 1" 
								src="../../static/buydown.png" 
								class="trend-badge-icon"
								mode="aspectFit"
							/>
						</view>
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
			priceHistory: {}, // 存储价格历史数据用于绘制图表
			chartContexts: {}, // 存储画布上下文
			currentTab: 0, // 当前选中的选项卡：0-加密货币，1-外汇，2-大宗
			currentTheme: 'dark', // 当前主题：'light' 或 'dark'
			isFlipping: false, // 是否正在翻转动画
			// 轮播图数据（带标题）
			bannerWithTitles: [
				{
					image: '../../static/lb01.png',
					title: 'Bitcoin Surges Past $70,000 - Institutional Investors Return'
				},
				{
					image: '../../static/lb02.png',
					title: 'Ethereum 2.0 Upgrade Delivers 40% Efficiency Boost'
				},
				{
					image: '../../static/lb03.png',
					title: 'Major Exchange Announces Enhanced Security Features'
				}
			],
			currentBannerIndex: 0, // 当前轮播图索引
			cryptoTitles: [
				"Bitcoin Surges Past $70,000 - Institutional Investors Return",
				"Ethereum 2.0 Upgrade Delivers 40% Efficiency Boost",
				"Major Exchange Announces Enhanced Security Features",
				"Prediction: Cryptocurrency Joins Top 5 by Market Cap",
				"SEC Approves First Spot Bitcoin ETF for Trading",
				"DeFi Protocol Records $2 Billion Trading Volume",
				"Ripple Wins Legal Battle - XRP Soars 85% in 24H",
				"Coinbase Expands to 15 New Countries Worldwide",
				"Solana Achieves 50,000 TPS Breaking Records",
				"Goldman Sachs Launches Crypto Trading Desk",
				"NFT Marketplace Reaches $10B Monthly Volume",
				"Cardano Smart Contracts Attract 1000+ DeFi Projects",
				"Polygon Integration Reduces Gas Fees by 90%",
				"Bitcoin Mining Difficulty Hits All-Time High",
				"Exchange Partners with Visa for Global Payments",
				"Chainlink Secures $75B in DeFi Value",
				"Crypto Market Cap Surpasses $3 Trillion Milestone",
				"EU Approves Comprehensive Crypto Framework",
				"Major Bank Launches Digital Asset Custody Service",
				"Decentralized Exchange Processes $1T in Trading"
			]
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
				},
				{
					text: this.$t('locale.pl'),
					code: 'pl',
					flagImg: '../../static/flags/pl.svg'
				},
				{
					text: this.$t('locale.nl'),
					code: 'nl',
					flagImg: '../../static/flags/nl.svg'
				},
				{
					text: this.$t('locale.tr'),
					code: 'tr',
					flagImg: '../../static/flags/tr.svg'
				},
				{
					text: this.$t('locale.el'),
					code: 'el',
					flagImg: '../../static/flags/el.svg'
				},
				{
					text: this.$t('locale.hu'),
					code: 'hu',
					flagImg: '../../static/flags/hu.svg'
				},
				{
					text: this.$t('locale.ro'),
					code: 'ro',
					flagImg: '../../static/flags/ro.svg'
				},
				{
					text: this.$t('locale.sv'),
					code: 'sv',
					flagImg: '../../static/flags/sv.svg'
				},
				{
					text: this.$t('locale.uk'),
					code: 'uk',
					flagImg: '../../static/flags/uk.svg'
				}
			]
		},
			// 根据当前选项卡过滤产品数据
			filteredData() {
				if (!this.data_k) return [];
				
				// 将对象转换为数组以便过滤
				const dataArray = Object.keys(this.data_k).map(key => ({
					...this.data_k[key],
					_originalKey: key
				}));
				
				// 根据当前选项卡过滤
				let filtered = [];
				if (this.currentTab === 0) {
					// 加密货币: proorder === 0
					filtered = dataArray.filter(item => item.proorder == 0);
				} else if (this.currentTab === 1) {
					// 外汇: proorder === 1
					filtered = dataArray.filter(item => item.proorder == 1);
				} else if (this.currentTab === 2) {
					// 大宗: proorder 不等于 0 和 1
					filtered = dataArray.filter(item => item.proorder != 0 && item.proorder != 1);
				}
				
				return filtered;
			}
		},
	onLoad() {
		let systemInfo = uni.getSystemInfoSync();
		this.systemLocale = systemInfo.language;
		this.applicationLocale = uni.getLocale();
		this.isAndroid = systemInfo.platform.toLowerCase() === 'android';
		
		// 读取保存的主题设置
		try {
			const savedTheme = uni.getStorageSync('theme');
			if (savedTheme) {
				this.currentTheme = savedTheme;
				// 根据保存的主题设置底部导航栏样式
				if (this.currentTheme === 'light') {
					// 白天模式：背景白色，文字紫色
					uni.setTabBarStyle({
						backgroundColor: '#ffffff',
						color: 'rgb(174, 109, 183)',
						selectedColor: 'rgb(174, 109, 183)',
						borderStyle: 'black',
						fontSize: '13px'
					});
				} else {
					// 黑夜模式：背景深色，文字白色
					uni.setTabBarStyle({
						backgroundColor: '#2c3e50',
						color: 'rgba(255, 255, 255, 0.6)',
						selectedColor: '#ffffff',
						borderStyle: 'white',
						fontSize: '13px'
					});
				}
				
				// 通过 DOM 操作设置文字粗细和图标颜色（仅 H5 有效）
				// #ifdef H5
				setTimeout(() => {
					// 设置文字粗细
					const tabBarItems = document.querySelectorAll('.uni-tabbar__label, .uni-tabbar-item__label, .uni-tabbar .uni-tabbar-item span');
					tabBarItems.forEach(item => {
						item.style.fontWeight = '700';
					});
					
					// 白天模式下设置选中图标颜色
					const tabbar = document.querySelector('.uni-tabbar');
					if (tabbar) {
						if (this.currentTheme === 'light') {
							tabbar.classList.add('theme-light-tabbar');
							// 直接设置选中图标的颜色为紫色
							const activeIcons = document.querySelectorAll('.uni-tabbar__item--active .uni-tabbar__icon img, .uni-tabbar-item-active .uni-tabbar__icon img');
							activeIcons.forEach(icon => {
								icon.style.filter = 'brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%)';
							});
						} else {
							tabbar.classList.remove('theme-light-tabbar');
						}
					}
				}, 100);
				// #endif
			}
		} catch (e) {
			console.log('读取主题设置失败', e);
		}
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
		
		// 根据保存的主题设置底部导航栏样式
		try {
			const savedTheme = uni.getStorageSync('theme');
			if (savedTheme === 'light') {
				// 白天模式：背景白色，文字紫色
				uni.setTabBarStyle({
					backgroundColor: '#ffffff',
					color: 'rgb(174, 109, 183)',
					selectedColor: 'rgb(174, 109, 183)',
					borderStyle: 'black',
					fontSize: '13px'
				});
			} else {
				// 黑夜模式：背景深色，文字白色
				uni.setTabBarStyle({
					backgroundColor: '#2c3e50',
					color: 'rgba(255, 255, 255, 0.6)',
					selectedColor: '#ffffff',
					borderStyle: 'white',
					fontSize: '13px'
				});
			}
			
			// 通过 DOM 操作设置文字粗细和图标颜色（仅 H5 有效）
			// #ifdef H5
			setTimeout(() => {
				// 设置文字粗细
				const tabBarItems = document.querySelectorAll('.uni-tabbar__label, .uni-tabbar-item__label, .uni-tabbar .uni-tabbar-item span');
				tabBarItems.forEach(item => {
					item.style.fontWeight = '700';
				});
				
				// 白天模式下设置选中图标颜色
				const tabbar = document.querySelector('.uni-tabbar');
				if (tabbar && savedTheme === 'light') {
					tabbar.classList.add('theme-light-tabbar');
					const activeIcons = document.querySelectorAll('.uni-tabbar__item--active .uni-tabbar__icon img, .uni-tabbar-item-active .uni-tabbar__icon img');
					activeIcons.forEach(icon => {
						icon.style.filter = 'brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%)';
					});
				} else if (tabbar) {
					tabbar.classList.remove('theme-light-tabbar');
				}
			}, 100);
			// #endif
		} catch (e) {
			console.log('设置主题失败', e);
		}
		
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
		    api.post('index/login/langSetting', {
    lang: lang
}, {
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
			// 轮播图切换事件
			onSwiperChange(e) {
				const index = e.detail.current;
				this.currentBannerIndex = index;
				// 随机更新当前轮播图的标题
				const randomTitle = this.cryptoTitles[Math.floor(Math.random() * this.cryptoTitles.length)];
				this.bannerWithTitles[index].title = randomTitle;
			},
			
			ajaxindexpro() {
				let this_ = this;
				var id = "";
				uni.getStorage({
					key: 'id',
					success: res => {
						id = res.data
					}
				})
				api.get('index/index/ajaxindexpro', {
					user_id: id
				}, {
					success: (res) => {
						var decryptStr = new Buffer(res.data, 'base64').toString('utf8')
						var result = JSON.parse(decryptStr);
						if(this_.data_k0 != ""){
							for(var i in result) {
								// 更新价格历史数据
								if (!this_.priceHistory[i]) {
									this_.priceHistory[i] = [];
								}
								this_.priceHistory[i].push(parseFloat(result[i].Price));
								// 保持最近20个数据点
								if (this_.priceHistory[i].length > 20) {
									this_.priceHistory[i].shift();
								}
								
								if(this_.data_k0[i].Price > result[i].Price){
									this_.data_k_v[i] = 1; // 下跌
								}else if(this_.data_k0[i].Price < result[i].Price){
									this_.data_k_v[i] = 2; // 上涨
								}else{
									if(!this_.data_k_v[i]){
										this_.data_k_v[i] = 0; // 平盘
									}
								}
							}
						} else {
							// 初始化价格历史数据，生成心电图数据
							for(var i in result) {
								if (!this_.priceHistory[i]) {
									this_.priceHistory[i] = [];
								}
								// 生成初始心电图数据
								this_.priceHistory[i] = this_.generateHeartbeatData(i);
							}
						}
						this_.data_k = result;
						// CSS动画会自动更新，无需手动绘制
					}
				});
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
				api.post('index/Config/index', {
					user_id: id
				}, {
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
				});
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
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "fr"){
				lang = "zh-fr";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "de"){
				lang = "zh-de";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "it"){
				lang = "zh-it";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "pt"){
				lang = "zh-pt";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "vi"){
				lang = "zh-vi";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "bn"){
				lang = "zh-bn";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "pl"){
				lang = "zh-pl";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "nl"){
				lang = "zh-nl";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "tr"){
				lang = "zh-tr";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "el"){
				lang = "zh-el";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "hu"){
				lang = "zh-hu";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "ro"){
				lang = "zh-ro";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "sv"){
				lang = "zh-sv";
				this_.gong_text = this_.gong_v[1]
			}else if(e.code == "uk"){
				lang = "zh-uk";
				this_.gong_text = this_.gong_v[1]
			}else{
				lang = "zh-cn";
				this_.gong_text = this_.gong_v[0]
			}
				
				// 关闭下拉菜单
				this.dis = "display: none"
				
				// 使用 nextTick 确保 DOM 更新后再保存设置
				this_.$nextTick(() => {
					// 异步调用API保存语言设置
					api.post('index/login/langSetting', {
						lang: lang
					}, {
						success: (res) => {
							// 语言设置已保存到服务器
						},
						fail: (err) => {
							// 语言设置保存失败
						}
					});
				});
			},
			
			// 处理页面点击事件，点击空白处关闭语言菜单
			handlePageClick() {
				if (this.dis === "display: block") {
					this.dis = "display: none";
				}
			},
			
		// 选项卡切换
		switchTab(tabIndex) {
			// 如果点击的是当前选项卡，不执行切换
			if (this.currentTab === tabIndex) return;
			
			// 触发翻转动画
			this.isFlipping = true;
			
			// 延迟切换选项卡内容，在翻转到一半时切换（优化为250ms）
			setTimeout(() => {
				this.currentTab = tabIndex;
				console.log('当前选项卡:', tabIndex === 0 ? '加密货币' : tabIndex === 1 ? '外汇' : '大宗');
			}, 250);
			
			// 动画完成后重置状态（优化时间为600ms）
			setTimeout(() => {
				this.isFlipping = false;
			}, 600);
		},
		
		// 主题切换
		toggleTheme() {
			// 切换主题
			this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
			
			// 保存主题设置到本地存储
			try {
				uni.setStorageSync('theme', this.currentTheme);
				console.log('主题已切换为:', this.currentTheme === 'light' ? '白天模式' : '黑夜模式');
				
				// 动态设置底部导航栏样式
				if (this.currentTheme === 'light') {
					// 白天模式：背景白色，文字紫色
					uni.setTabBarStyle({
						backgroundColor: '#ffffff',
						color: 'rgb(174, 109, 183)',
						selectedColor: 'rgb(174, 109, 183)',
						borderStyle: 'black',
						fontSize: '13px'
					});
				} else {
					// 黑夜模式：背景深色，文字白色
					uni.setTabBarStyle({
						backgroundColor: '#2c3e50',
						color: 'rgba(255, 255, 255, 0.6)',
						selectedColor: '#ffffff',
						borderStyle: 'white',
						fontSize: '13px'
					});
				}
				
				// 通过 DOM 操作设置文字粗细和图标颜色（仅 H5 有效）
				// #ifdef H5
				setTimeout(() => {
					// 设置文字粗细
					const tabBarItems = document.querySelectorAll('.uni-tabbar__label, .uni-tabbar-item__label, .uni-tabbar .uni-tabbar-item span');
					tabBarItems.forEach(item => {
						item.style.fontWeight = '700';
					});
					
					// 白天模式下设置选中图标颜色
					const tabbar = document.querySelector('.uni-tabbar');
					if (tabbar) {
						if (this.currentTheme === 'light') {
							tabbar.classList.add('theme-light-tabbar');
							// 直接设置选中图标的颜色为紫色
							const activeIcons = document.querySelectorAll('.uni-tabbar__item--active .uni-tabbar__icon img, .uni-tabbar-item-active .uni-tabbar__icon img');
							activeIcons.forEach(icon => {
								icon.style.filter = 'brightness(0) saturate(100%) invert(52%) sepia(24%) saturate(1048%) hue-rotate(256deg) brightness(92%) contrast(88%)';
							});
						} else {
							tabbar.classList.remove('theme-light-tabbar');
							// 恢复默认
							const activeIcons = document.querySelectorAll('.uni-tabbar__item--active .uni-tabbar__icon img, .uni-tabbar-item-active .uni-tabbar__icon img');
							activeIcons.forEach(icon => {
								icon.style.filter = '';
							});
						}
					}
				}, 100);
				// #endif
				
				// 可选：显示提示
				uni.showToast({
					title: this.currentTheme === 'light' ? '☀️ 白天模式' : '🌙 黑夜模式',
					icon: 'none',
					duration: 1500
				});
			} catch (e) {
				console.log('保存主题设置失败', e);
			}
		},
			
			// 图表相关方法
			getTrendClass(index) {
				if (this.data_k_v[index] == 2) return 'trend-up';
				if (this.data_k_v[index] == 1) return 'trend-down';
				return 'trend-flat';
			},
			
			getPriceClass(index) {
				if (this.data_k_v[index] == 2) return 'price-up';
				if (this.data_k_v[index] == 1) return 'price-down';
				return 'price-flat';
			},
			
			getTrendArrow(index) {
				if (this.data_k_v[index] == 2) return '↗';
				if (this.data_k_v[index] == 1) return '↘';
				return '→';
			},
			
			getTrendText(index) {
				if (this.data_k_v[index] == 2) return '涨';
				if (this.data_k_v[index] == 1) return '跌';
				return '平';
			},
			
		getChangePercent(index) {
			// 生成0到1之间的随机数，保留两位小数
			const randomValue = Math.random().toFixed(2);
			return randomValue + '%';
		},
			
			// SVG图表相关方法
			getChartColor(index) {
				const trendClass = this.getTrendClass(index);
				if (trendClass === 'trend-up') return '#10B981';
				if (trendClass === 'trend-down') return '#EF4444';
				return '#6B7280';
			},
			
			generateSVGPath(index) {
				const history = this.getChartData(index);
				if (!history || history.length < 2) return '';
				
				const width = 150;
				const height = 55;
				const padding = 3; // 减少padding让曲线更接近边缘
				
				const minPrice = Math.min(...history);
				const maxPrice = Math.max(...history);
				const priceRange = maxPrice - minPrice || 1;
				
				let path = '';
				
				for (let i = 0; i < history.length; i++) {
					const x = (i / (history.length - 1)) * (width - padding * 2) + padding;
					const y = height - padding - ((history[i] - minPrice) / priceRange) * (height - padding * 2);
					
					if (i === 0) {
						path += `M ${x} ${y}`;
					} else {
						// 使用平滑曲线
						const prevX = ((i - 1) / (history.length - 1)) * (width - padding * 2) + padding;
						const prevY = height - padding - ((history[i - 1] - minPrice) / priceRange) * (height - padding * 2);
						
						const cpX1 = prevX + (x - prevX) * 0.4;
						const cpY1 = prevY;
						const cpX2 = prevX + (x - prevX) * 0.6;
						const cpY2 = y;
						
						path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
					}
				}
				
				return path;
			},
			
			generateSVGFillPath(index) {
				const history = this.getChartData(index);
				if (!history || history.length < 2) return '';
				
				const linePath = this.generateSVGPath(index);
				if (!linePath) return '';
				
				const width = 150;
				const height = 55;
				const padding = 3; // 保持与generateSVGPath一致
				
				// 添加底部封闭路径
				const lastX = (history.length - 1) / (history.length - 1) * (width - padding * 2) + padding;
				const firstX = padding;
				const bottomY = height - padding;
				
				return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
			},
			
			getChartData(index) {
				// 生成稳定的价格波动数据
				if (!this.data_k || !this.data_k[index]) return [];
				
				const currentPrice = parseFloat(this.data_k[index].Price);
				const points = [];
				const numPoints = 35; // 增加数据点适应更长的曲线
				
				// 使用价格作为种子，确保同样价格生成同样的曲线
				const priceSeed = Math.abs(currentPrice * 1000) % 1000;
				
				for (let i = 0; i < numPoints; i++) {
					const progress = i / (numPoints - 1);
					let value = currentPrice;
					
					// 创建稳定的价格波动（不使用随机数）
					const wave1 = Math.sin(progress * Math.PI * 2.5) * 0.003;
					const wave2 = Math.sin(progress * Math.PI * 5) * 0.0015;
					const wave3 = Math.sin(progress * Math.PI * 8) * 0.0008;
					
					// 根据趋势添加方向性
					const trend = this.data_k_v[index] == 2 ? progress * 0.004 : 
								  this.data_k_v[index] == 1 ? -progress * 0.004 : 0;
					
					// 添加基于价格种子的稳定"随机"波动
					const pseudoRandom1 = Math.sin((priceSeed + i * 13.7) * 0.1) * 0.0012;
					const pseudoRandom2 = Math.cos((priceSeed + i * 7.3) * 0.05) * 0.0008;
					
					value += value * (wave1 + wave2 + wave3 + trend + pseudoRandom1 + pseudoRandom2);
					
					points.push(value);
				}
				
				return points;
			},
			
			// 热门板块专用的SVG路径生成方法
			generateHotSVGPath(index) {
				const history = this.getHotChartData(index);
				if (!history || history.length < 2) return '';
				
				const width = 110;
				const height = 38;
				const padding = 2; // 减少padding让曲线充满容器
				
				const minPrice = Math.min(...history);
				const maxPrice = Math.max(...history);
				const priceRange = maxPrice - minPrice || 1;
				
				let path = '';
				
				for (let i = 0; i < history.length; i++) {
					const x = (i / (history.length - 1)) * (width - padding * 2) + padding;
					const y = height - padding - ((history[i] - minPrice) / priceRange) * (height - padding * 2);
					
					if (i === 0) {
						path += `M ${x} ${y}`;
					} else {
						// 使用平滑曲线
						const prevX = ((i - 1) / (history.length - 1)) * (width - padding * 2) + padding;
						const prevY = height - padding - ((history[i - 1] - minPrice) / priceRange) * (height - padding * 2);
						
						const cpX1 = prevX + (x - prevX) * 0.5;
						const cpY1 = prevY;
						const cpX2 = prevX + (x - prevX) * 0.5;
						const cpY2 = y;
						
						path += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${x} ${y}`;
					}
				}
				
				return path;
			},
			
			generateHotSVGFillPath(index) {
				const history = this.getHotChartData(index);
				if (!history || history.length < 2) return '';
				
				const linePath = this.generateHotSVGPath(index);
				if (!linePath) return '';
				
				const width = 110;
				const height = 38;
				const padding = 2; // 保持与generateHotSVGPath一致
				
				// 添加底部封闭路径
				const lastX = (history.length - 1) / (history.length - 1) * (width - padding * 2) + padding;
				const firstX = padding;
				const bottomY = height - padding;
				
				return `${linePath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
			},
			
			getHotChartData(index) {
				// 为热门板块生成更简单的曲线数据
				if (!this.data_k || !this.data_k[index]) return [];
				
				const currentPrice = parseFloat(this.data_k[index].Price);
				const points = [];
				const numPoints = 22; // 增加数据点让曲线更长更平滑
				
				// 使用价格作为种子，确保同样价格生成同样的曲线
				const priceSeed = Math.abs(currentPrice * 1000) % 1000;
				
				for (let i = 0; i < numPoints; i++) {
					const progress = i / (numPoints - 1);
					let value = currentPrice;
					
					// 创建更复杂的价格波动
					const wave1 = Math.sin(progress * Math.PI * 2) * 0.0025;
					const wave2 = Math.sin(progress * Math.PI * 4) * 0.0012;
					const wave3 = Math.cos(progress * Math.PI * 3) * 0.0008;
					
					// 根据趋势添加方向性
					const trend = this.data_k_v[index] == 2 ? progress * 0.003 : 
								  this.data_k_v[index] == 1 ? -progress * 0.003 : 0;
					
					// 添加基于价格种子的稳定"随机"波动
					const pseudoRandom1 = Math.sin((priceSeed + i * 11.3) * 0.08) * 0.001;
					const pseudoRandom2 = Math.cos((priceSeed + i * 5.7) * 0.04) * 0.0006;
					
					value += value * (wave1 + wave2 + wave3 + trend + pseudoRandom1 + pseudoRandom2);
					
					points.push(value);
				}
				
				return points;
			},
			
			// 生成心电图式的模拟数据
			generateHeartbeatData(index) {
				if (!this.data_k || !this.data_k[index]) return [];
				
				const currentPrice = parseFloat(this.data_k[index].Price);
				const points = [];
				const numPoints = 15; // 数据点数量
				
				for (let i = 0; i < numPoints; i++) {
					let value = currentPrice;
					
					// 创建心电图式的波动
					const progress = i / (numPoints - 1);
					const wave1 = Math.sin(progress * Math.PI * 4) * 0.3;
					const wave2 = Math.sin(progress * Math.PI * 8) * 0.1;
					const wave3 = Math.sin(progress * Math.PI * 16) * 0.05;
					
					// 添加趋势
					const trend = this.data_k_v[index] == 2 ? 0.001 : 
								  this.data_k_v[index] == 1 ? -0.001 : 0;
					
					value += value * (wave1 + wave2 + wave3 + trend * i);
					
					// 添加随机心电图尖峰
					if (i % 4 === 2) {
						value += value * (Math.random() - 0.5) * 0.002;
					}
					
					points.push(value);
				}
				
				return points;
			},
			
			// 功能按钮处理方法
			handleRecharge() {
				// 立即充值
				uni.navigateTo({
					url: '/pages/chong/chong'
				});
			},
			
		handleInvite() {
			// 邀请好友 - 跳转到邀请页面
			uni.navigateTo({
				url: '/pages/invite/invite'
			});
		},
			
			handleTeam() {
				// 在线客服
				uni.navigateTo({
					url: '/pages/api/api'
				});
			},
			
			handleTask() {
				// 投资理财
				uni.navigateTo({
					url: '/pages/component/component'
				});
			},
			
			handleReward() {
				// 奖励活动
				uni.showToast({
					title: '奖励活动',
					icon: 'none'
				});
				// TODO: 跳转到奖励页面
			},
			
			handleDownload() {
				// APP下载
				uni.showToast({
					title: 'APP下载',
					icon: 'none'
				});
				// TODO: 显示下载二维码或跳转下载页面
			},
			
			// 检查产品是否有对应的图片文件
			hasProductImage(productTitle) {
				if (!productTitle) return false;
				
				// 提取产品代码（移除所有空格、特殊字符，只保留字母）
				const productCode = productTitle.replace(/[^a-zA-Z]/g, '').toUpperCase();
				
				// 可用图片的核心标识（包括加密货币、外汇货币对和贵金属）
				const availableImages = [
					'ADA', 'BCH', 'BTC', 'DOGE', 'ETH', 'LINK', 'LTC', 'SOL', 'TRX', 'XRP',
					'EURJPY', 'GBPJPY', 'USDJPY',
					'XAGUSD', 'XAUUSD'
				];
				
				// 检查产品代码是否包含任何可用图片的标识
				return availableImages.some(img => {
					// 检查是否包含该币种代码
					return productCode.includes(img) || productCode.startsWith(img) || productCode.endsWith(img);
				});
			},
			
			// 获取产品图片路径
			getProductImagePath(productTitle) {
				if (!productTitle) return '';
				
				// 提取产品代码（移除所有空格、特殊字符，只保留字母）
				const productCode = productTitle.replace(/[^a-zA-Z]/g, '').toUpperCase();
				
				// 产品代码映射到文件名（包括加密货币、外汇货币对和贵金属）
				const imageMap = {
					// 加密货币
					'ADA': 'ADAUSD.png',
					'BCH': 'BCHUSD.png',
					'BTC': 'BTCUSD.png',
					'DOGE': 'DOGEUSD.png',
					'ETH': 'ETHUSD.png',
					'LINK': 'LINKUSD.png',
					'LTC': 'LTCUSD.png',
					'SOL': 'SOLUSD.png',
					'TRX': 'TRXUSD.png',
					'XRP': 'XRPUSD.png',
					// 外汇货币对
					'EURJPY': 'EURJPY.png',
					'GBPJPY': 'GBPJPY.png',
					'USDJPY': 'USDJPY.png',
					// 贵金属
					'XAGUSD': 'XAGUSD.png',
					'XAUUSD': 'XAUUSD.png'
				};
				
				// 优先完全匹配外汇货币对和贵金属（6个字母）
				for (let key in imageMap) {
					if (key.length === 6 && productCode === key) {
						return '../../static/biao/' + imageMap[key];
					}
				}
				
				// 查找匹配的图片（按优先级匹配）
				for (let key in imageMap) {
					// 完全匹配 XXXUSD 格式
					if (productCode === key + 'USD') {
						return '../../static/biao/' + imageMap[key];
					}
				}
				
				// 如果没有完全匹配，尝试部分匹配
				for (let key in imageMap) {
					if (productCode.includes(key)) {
						return '../../static/biao/' + imageMap[key];
					}
				}
				
				return '';
			},
			
			// 获取产品图标文本（显示产品的首字母或简称）
			getProductIconText(productTitle) {
				if (!productTitle) return '';
				
				// 提取产品名称中的关键字
				const titleUpper = productTitle.toUpperCase();
				
				// 常见产品的简称映射
				const symbolMap = {
					// 加密货币
					'BTC': 'B',
					'ETH': 'E',
					'SOL': 'S',
					'TRX': 'T',
					'DOGE': 'D',
					'ADA': 'A',
					'BCH': 'B',
					'LINK': 'L',
					'LTC': 'L',
					'XRP': 'X',
					// 外汇货币对
					'EURJPY': 'E',
					'GBPJPY': 'G',
					'USDJPY': 'U',
					// 贵金属
					'XAGUSD': 'S',
					'XAUUSD': 'G'
				};
				
				// 遍历映射表
				for (let key in symbolMap) {
					if (titleUpper.includes(key)) {
						return symbolMap[key];
					}
				}
				
				// 如果没有匹配，返回第一个字母
				return productTitle.charAt(0).toUpperCase();
			},
			
			// 获取产品图标的样式（根据产品类型设置不同的渐变色）
			getProductIconStyle(productTitle) {
				if (!productTitle) return '';
				
				const titleUpper = productTitle.toUpperCase();
				
				// 为不同的产品定义不同的渐变色
				const colorMap = {
					// 加密货币
					'BTC': 'background: linear-gradient(135deg, #f7931a 0%, #ff9800 100%);',
					'ETH': 'background: linear-gradient(135deg, #627eea 0%, #8c9eff 100%);',
					'SOL': 'background: linear-gradient(135deg, #00d4aa 0%, #00ffa3 100%);',
					'TRX': 'background: linear-gradient(135deg, #ef0027 0%, #ff4569 100%);',
					'DOGE': 'background: linear-gradient(135deg, #ba9f33 0%, #ffd700 100%);',
					'ADA': 'background: linear-gradient(135deg, #0033ad 0%, #3468ff 100%);',
					'BCH': 'background: linear-gradient(135deg, #8dc351 0%, #a7d86b 100%);',
					'LINK': 'background: linear-gradient(135deg, #2a5ada 0%, #4c7eff 100%);',
					'LTC': 'background: linear-gradient(135deg, #345d9d 0%, #5b7fc7 100%);',
					'XRP': 'background: linear-gradient(135deg, #23292f 0%, #525c66 100%);',
					// 外汇货币对
					'EURJPY': 'background: linear-gradient(135deg, #0052b4 0%, #1976d2 100%);',
					'GBPJPY': 'background: linear-gradient(135deg, #c8102e 0%, #e91e63 100%);',
					'USDJPY': 'background: linear-gradient(135deg, #3c3b6e 0%, #5c6bc0 100%);',
					// 贵金属
					'XAGUSD': 'background: linear-gradient(135deg, #c0c0c0 0%, #e8e8e8 100%);',
					'XAUUSD': 'background: linear-gradient(135deg, #d4af37 0%, #ffd700 100%);'
				};
				
				// 遍历映射表查找匹配
				for (let key in colorMap) {
					if (titleUpper.includes(key)) {
						return colorMap[key];
					}
				}
				
				// 默认渐变色（紫色）
				return 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);';
			}
		}
	}
</script>

<style>
	/* ==================== 主题颜色变量 ==================== */
	
	/* 黑夜模式（默认） */
	.page-container.theme-dark {
		--bg-primary: linear-gradient(135deg, #1a1f2e 0%, #2c3e50 100%);
		--bg-secondary: rgba(255, 255, 255, 0.08);
		--bg-card: rgba(255, 255, 255, 0.08);
		--text-primary: rgba(255, 255, 255, 0.95);
		--text-secondary: rgba(255, 255, 255, 0.6);
		--text-muted: rgba(255, 255, 255, 0.4);
		--border-color: rgba(255, 255, 255, 0.1);
		--shadow: rgba(0, 0, 0, 0.08);
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
		--grid-color: rgba(255, 255, 255, 0.08);
	}
	
	/* 白天模式 */
	.page-container.theme-light {
		--bg-primary: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
		--bg-secondary: rgba(255, 255, 255, 0.9);
		--bg-card: rgba(255, 255, 255, 0.95);
		--text-primary: #1a202c;
		--text-secondary: #4a5568;
		--text-muted: #718096;
		--border-color: rgba(0, 0, 0, 0.08);
		--shadow: rgba(0, 0, 0, 0.1);
		--accent-primary: #667eea;
		--accent-secondary: #764ba2;
		--grid-color: rgba(0, 0, 0, 0.03);
	}
	
	/* 页面容器 */
	.page-container {
		min-height: 100vh;
		background: var(--bg-primary);
		padding: 0;
		box-sizing: border-box;
		position: relative;
		overflow-x: hidden;
		transition: background 0.3s ease;
	}
	
	/* 白天模式特殊处理 */
	.page-container.theme-light {
		background: linear-gradient(135deg, #f5f7fa 0%, #e8eef5 100%);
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
			linear-gradient(90deg, rgba(255, 255, 255, 0.05) 2px),
			/* 第三层网格 - 后层大错位 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px);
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
		bottom: 60px; /* 从底部导航栏上方开始 */
		height: 150px; /* 限制高度 */
		background: 
			/* 底部立体网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.06) 2px, transparent 2px),
			/* 错位背景网格 */
			linear-gradient(0deg, rgba(255, 255, 255, 0.03) 2px, transparent 2px),
			linear-gradient(90deg, rgba(255, 255, 255, 0.03) 2px);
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

	.dis_none{
		display: none;
	}
	
	/* ==================== 功能按钮区域样式 ==================== */
	.function-buttons-container {
		width: 90%;
		margin: 12px auto 8px;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px 16px;
		padding: 20px 16px;
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 16px;
		box-shadow: 0 2px 12px var(--shadow);
		border: 1px solid var(--border-color);
		transition: all 0.3s ease;
	}
	
	.function-button {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}
	
	.function-button:active {
		transform: scale(0.92);
	}
	
	.function-icon {
		width: 56px;
		height: 56px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 8px;
		box-shadow: 
			0 4px 12px rgba(0, 0, 0, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}
	
	.function-button:active .function-icon {
		transform: scale(0.9);
		box-shadow: 
			0 2px 8px rgba(0, 0, 0, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
	}
	
	.icon-svg {
		width: 28px;
		height: 28px;
		color: #ffffff;
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
	}
	
	.function-label {
		font-size: 12px;
		color: var(--text-primary);
		font-weight: 500;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		white-space: nowrap;
		transition: color 0.3s ease;
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.function-buttons-container {
			gap: 16px 12px;
			padding: 16px 12px;
		}
		
		.function-icon {
			width: 52px;
			height: 52px;
		}
		
		.icon-svg {
			width: 26px;
			height: 26px;
		}
		
		.function-label {
			font-size: 11px;
		}
	}
	
	@media (max-width: 480px) {
		.function-buttons-container {
			gap: 14px 10px;
			padding: 14px 10px;
		}
		
		.function-icon {
			width: 48px;
			height: 48px;
		}
		
		.icon-svg {
			width: 24px;
			height: 24px;
		}
		
		.function-label {
			font-size: 10px;
		}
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
		color: var(--text-primary);
		padding-left: 0;
		font-weight: bold;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		font-size: 16px;
		transition: color 0.3s ease;
	}
	.div_f_css{
		font-weight: bold;
		color: var(--text-secondary);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		font-size: 16px;
		transition: color 0.3s ease;
	}
	
	/* 选项卡容器样式 */
	.market-tabs-container {
		width: 90%;
		margin: 6px auto 0;
		position: relative;
	}
	
	.market-tabs {
		display: flex;
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 4px;
		box-shadow: 0 2px 8px var(--shadow);
		position: relative;
		border: 1px solid var(--border-color);
		transition: all 0.3s ease;
		/* GPU加速 */
		transform: translateZ(0);
		will-change: transform;
	}
	
	/* 容器悬停效果 */
	.market-tabs:hover {
		box-shadow: 0 4px 12px var(--shadow);
		transform: translateY(-1px) translateZ(0);
	}
	
	.market-tab-item {
		flex: 1;
		text-align: center;
		padding: 10px 0;
		border-radius: 10px;
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		position: relative;
		overflow: hidden;
		/* GPU加速 */
		transform: translateZ(0);
		will-change: transform;
	}
	
	/* 悬停效果 */
	.market-tab-item:hover:not(.market-tab-active) {
		background: rgba(255, 255, 255, 0.05);
		transform: translateY(-1px) translateZ(0);
	}
	
	/* 点击动画效果 */
	.market-tab-item:active {
		transform: scale(0.95) translateZ(0);
		transition: transform 0.1s cubic-bezier(0.4, 0, 0.2, 1);
	}
	
	/* 波纹效果容器 */
	.market-tab-item::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 50%;
		width: 0;
		height: 0;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.3);
		transform: translate(-50%, -50%);
		transition: width 0.6s ease, height 0.6s ease, opacity 0.6s ease;
		opacity: 0;
		pointer-events: none;
	}
	
	/* 点击时的波纹扩散 */
	.market-tab-item:active::before {
		width: 200px;
		height: 200px;
		opacity: 0.5;
		transition: width 0s, height 0s, opacity 0.3s ease;
	}
	
	.market-tab-text {
		font-size: 15px;
		font-weight: 600;
		color: #FFF;
		transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		position: relative;
		z-index: 2;
		display: inline-block;
		transform: translateZ(0);
	}
	
	/* 悬停时文字效果 */
	.market-tab-item:hover:not(.market-tab-active) .market-tab-text {
		transform: scale(1.05) translateZ(0);
		color: #FFF;
	}
	
	/* 点击时文字缩放效果 */
	.market-tab-item:active .market-tab-text {
		transform: scale(0.92) translateZ(0);
	}
	
	/* 白天模式下未选中的文字颜色 */
	.theme-light .market-tab-text {
		color: #232537;
	}
	
	.market-tab-item.market-tab-active {
		background: linear-gradient(135deg, rgb(174 109 183) 0%, rgb(174 109 183) 100%) !important;
		box-shadow: 
			0 4px 12px rgba(174, 109, 183, 0.4),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		animation: tabActivate 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	
	/* 选中时的激活动画 */
	@keyframes tabActivate {
		0% {
			transform: scale(0.9) translateZ(0);
			opacity: 0.7;
		}
		50% {
			transform: scale(1.05) translateZ(0);
		}
		100% {
			transform: scale(1) translateZ(0);
			opacity: 1;
		}
	}
	
	/* 白天模式下选中按钮的背景 */
	.theme-light .market-tab-item.market-tab-active {
		background: linear-gradient(135deg, rgb(174 109 183) 0%, rgb(174 109 183) 100%) !important;
		box-shadow: 
			0 4px 12px rgba(174, 109, 183, 0.5),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
	}
	
	.market-tab-item.market-tab-active .market-tab-text {
		color: #fff;
		font-weight: 700;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
		animation: textBounce 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	
	/* 选中文字的弹跳动画 */
	@keyframes textBounce {
		0% {
			transform: scale(0.7) translateY(3px) translateZ(0);
			opacity: 0.5;
		}
		50% {
			transform: scale(1.1) translateY(-2px) translateZ(0);
			opacity: 1;
		}
		70% {
			transform: scale(0.95) translateY(1px) translateZ(0);
		}
		100% {
			transform: scale(1) translateY(0) translateZ(0);
			opacity: 1;
		}
	}
	
	/* 白天模式下选中的文字颜色为白色 */
	.theme-light .market-tab-item.market-tab-active .market-tab-text {
		color: #FFF;
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
	}
	
	.market-tab-indicator {
		position: absolute;
		bottom: 6px;
		left: 50%;
		transform: translateX(-50%) translateZ(0);
		width: 20px;
		height: 3px;
		background: linear-gradient(90deg, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 1) 50%, rgba(255, 255, 255, 0.8) 100%);
		border-radius: 2px;
		box-shadow: 0 2px 6px rgba(255, 255, 255, 0.4);
		animation: indicatorGlow 2s ease-in-out infinite, indicatorSlide 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
	}
	
	/* 指示器滑入动画 */
	@keyframes indicatorSlide {
		0% {
			width: 0;
			opacity: 0;
		}
		50% {
			width: 30px;
			opacity: 1;
		}
		100% {
			width: 20px;
			opacity: 1;
		}
	}
	
	@keyframes indicatorGlow {
		0%, 100% {
			box-shadow: 0 2px 6px rgba(255, 255, 255, 0.4);
			opacity: 1;
		}
		50% {
			box-shadow: 0 2px 10px rgba(255, 255, 255, 0.6);
			opacity: 0.8;
		}
	}
	
	.market-tab-item:active {
		transform: scale(0.98);
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.market-tab-text {
			font-size: 14px;
		}
		
		.market-tab-item {
			padding: 8px 0;
		}
	}
	
	@media (max-width: 480px) {
		.market-tabs-container {
			width: 90%;
		}
		
		.market-tab-text {
			font-size: 13px;
		}
		
		.market-tab-item {
			padding: 7px 0;
		}
		
		.market-tab-indicator {
			width: 16px;
			height: 2.5px;
		}
	}
	/* 热门板块样式 */
	.hot-quotes-container {
		width: 90%;
		margin: 15px auto 0;
	}
	
	.hot-quotes-scroll {
		width: 100%;
		overflow-x: auto;
		white-space: nowrap;
		padding-bottom: 8px;
		-webkit-overflow-scrolling: touch;
	}
	
	.hot-quote-card {
		width: 110px;
		display: inline-block;
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin-right: 8px;
		padding: 12px 8px;
		box-shadow: 0 2px 8px var(--shadow);
		transition: all 0.3s ease;
		position: relative;
		overflow: hidden;
		border: 1px solid var(--border-color);
	}
	
	.hot-quote-card:hover {
		transform: scale(0.98);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
	}
	
	.hot-card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 6px;
	}
	
	.hot-quote-title {
		font-size: 10px;
		font-weight: 600;
		color: var(--text-primary);
		background: var(--bg-secondary);
		padding: 3px 6px;
		border-radius: 8px;
		flex: 1;
		text-align: center;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		margin-right: 4px;
		transition: all 0.3s ease;
	}
	
	/* 新的趋势徽章样式 */
	.hot-trend-badge {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1px;
		padding: 3px 4px;
		border-radius: 6px;
		min-width: 32px;
		transition: all 0.3s ease;
		background: transparent;
	}
	
	/* 图标容器 */
	.trend-icon-container {
		width: 14px;
		height: 14px;
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	
	/* 热门板块涨跌图标样式 */
	.trend-icon-image {
		width: 12px;
		height: 12px;
		transition: all 0.3s ease;
	}
	

	
	/* 百分比文字 */
	.trend-percent-text {
		font-size: 8px;
		font-weight: 700;
		line-height: 1;
		letter-spacing: 0.1px;
		color: rgb(255 255 255 / 65%);
	}
	

	
	.hot-quote-price {
		font-size: 13px;
		font-weight: 700;
		margin-bottom: 8px;
		text-align: center;
		color: var(--text-primary);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: all 0.3s ease;
	}
	
	.hot-quote-price.price-up {
		color: #22c55e;
		text-shadow: 0 2px 6px rgba(34, 197, 94, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}
	
	.hot-quote-price.price-down {
		color: #f87171;
		text-shadow: 0 2px 6px rgba(248, 113, 113, 0.4), 0 1px 3px rgba(0, 0, 0, 0.6);
	}
	
	.hot-quote-price.price-flat {
		color: #a1a1aa;
		text-shadow: 0 2px 4px rgba(0, 0, 0, 0.6);
	}
	
	.hot-chart-container {
		height: 32px;
		width: 100%;
		border-radius: 6px;
		overflow: hidden;
		background: rgba(102, 126, 234, 0.02);	
	}
	
	.hot-price-chart {
		width: 100%;
		height: 100%;
		display: block;
	}
	
	.hot-chart-line {
		stroke-dasharray: 150;
		stroke-dashoffset: 150;
		animation: drawHotLine 1.5s ease-in-out forwards;
	}
	
	.hot-chart-fill {
		opacity: 0;
		animation: fadeInHotFill 1.5s ease-in-out 0.8s forwards;
	}
	
	.hot-price-chart.trend-up .hot-chart-line {
		stroke: #10B981;
		filter: drop-shadow(0 0 2px rgba(16, 185, 129, 0.3));
	}
	
	.hot-price-chart.trend-down .hot-chart-line {
		stroke: #EF4444;
		filter: drop-shadow(0 0 2px rgba(239, 68, 68, 0.3));
	}
	
	.hot-price-chart.trend-flat .hot-chart-line {
		stroke: #6B7280;
		filter: drop-shadow(0 0 2px rgba(107, 114, 128, 0.3));
	}
	
	@keyframes drawHotLine {
		0% {
			stroke-dashoffset: 150;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}
	
	@keyframes fadeInHotFill {
		0% {
			opacity: 0;
		}
		100% {
			opacity: 1;
		}
	}
	
	/* 主行情列表样式 */
	.main-quotes-list {
		width: 90%;
		margin: 8px auto 0;
		/* 启用GPU加速，提升列表整体性能 */
		transform: translateZ(0);
		-webkit-transform: translateZ(0);
	}
	
	.quote-item {
		margin-bottom: 6px;
		perspective: 1200px;
		/* 开启GPU加速 */
		will-change: transform;
		transform: translateZ(0);
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
		-webkit-font-smoothing: antialiased;
		/* 性能优化：隔离布局和绘制 */
		contain: layout style paint;
	}
	
	/* 3D翻转动画 - 优化版，使用easeInOutCubic缓动 */
	.quote-item.flipping {
		animation: flip3dSmooth 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) both;
		animation-fill-mode: both;
	}
	
	/* 丝滑的3D翻转动画 - 简化版，只使用必要的变换 */
	@keyframes flip3dSmooth {
		0% {
			transform: perspective(1200px) rotateY(0deg) scale3d(1, 1, 1) translateZ(0);
			opacity: 1;
		}
		50% {
			transform: perspective(1200px) rotateY(90deg) scale3d(0.95, 0.95, 1) translateZ(0);
			opacity: 0.75;
		}
		100% {
			transform: perspective(1200px) rotateY(180deg) scale3d(1, 1, 1) translateZ(0);
			opacity: 1;
		}
	}
	
	.quote-main-card {
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		padding: 8px 12px;
		box-shadow: 0 2px 8px var(--shadow);
		display: flex;
		align-items: center;
		transition: transform 0.3s ease, box-shadow 0.3s ease;
		position: relative;
		overflow: hidden;
		border: 1px solid var(--border-color);
		/* GPU加速优化 */
		transform: translateZ(0);
		will-change: transform;
		backface-visibility: hidden;
		-webkit-backface-visibility: hidden;
		-webkit-font-smoothing: antialiased;
	}
	
	.quote-main-card:hover {
		transform: scale(0.98) translateZ(0);
		box-shadow: 0 1px 6px rgba(0, 0, 0, 0.12);
	}
	
	/* 防止动画期间hover影响 */
	.quote-item.flipping .quote-main-card:hover {
		transform: translateZ(0);
	}
	
	.quote-main-card:hover::before {
		opacity: 1;
	}
	
	.quote-left-section {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	
	.quote-symbol {
		display: flex;
		align-items: center;
		margin-bottom: 4px;
	}
	
	/* 产品图标样式 - 统一基础样式 */
	.product-icon {
		width: 36px;
		height: 36px;
		min-width: 36px;
		min-height: 36px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 10px;
		box-shadow: 
			0 4px 12px rgba(0, 0, 0, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		flex-shrink: 0;
		overflow: hidden;
		position: relative;
		box-sizing: border-box;
	}
	
	/* 有图片的产品图标样式 */
	.product-icon-with-image {
		background: #ffffff !important;
		padding: 4px;
		box-shadow: 
			0 4px 12px rgba(0, 0, 0, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);
	}
	
	/* 产品图标图片样式 */
	.product-icon-image {
		width: 28px;
		height: 28px;
		object-fit: contain;
		display: block;
	}
	
	/* 产品图标文字样式（字母方案） */
	.product-icon-text {
		font-size: 16px;
		font-weight: 800;
		color: #ffffff;
		text-shadow: 
			0 2px 4px rgba(0, 0, 0, 0.3),
			0 1px 2px rgba(0, 0, 0, 0.2);
		letter-spacing: 0.5px;
		line-height: 36px;
	}
	
	.quote-item:hover .product-icon {
		transform: scale(1.05);
		box-shadow: 
			0 6px 16px rgba(0, 0, 0, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.4);
	}
	
	.quote-item:hover .product-icon-with-image {
		transform: scale(1.05);
		box-shadow: 
			0 6px 16px rgba(0, 0, 0, 0.25),
			inset 0 1px 0 rgba(255, 255, 255, 0.6);
	}
	
	.symbol-name {
		font-size: 13px;
		font-weight: 800;
		color: var(--text-primary);
		margin-right: 10px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		letter-spacing: -0.5px;
		transition: color 0.3s ease;
		line-height: 36px;
		display: flex;
		align-items: center;
	}
	
	
	.quote-chart-container {
		height: 55px;
		width: 150px;
		border-radius: 12px;
		overflow: hidden;
		background: transparent;
		border: none;
		position: relative;
		transition: all 0.3s ease;
	}
	
	.main-mini-chart {
		width: 120px;
		height: 60px;
		display: block;
		border-radius: 16px;
		transition: all 0.3s ease;
	}
	
	.quote-chart-container:hover {
		transform: scale(1.02);
	}
	
	/* SVG曲线图样式 */
	.svg-chart-container {
		width: 100%;
		height: 100%;
		position: relative;
	}
	
	.price-chart {
		width: 100%;
		height: 100%;
		display: block;
	}
	
	.chart-line {
		stroke-dasharray: 350;
		stroke-dashoffset: 350;
		animation: drawLine 2.8s ease-in-out forwards;
		stroke-width: 2.5;
	}
	
	.chart-fill {
		opacity: 0;
		animation: fadeInFill 2s ease-in-out 1s forwards;
	}
	
	.price-chart.trend-up .chart-line {
		stroke: url(#upGradient);
		filter: drop-shadow(0 0 6px rgba(16, 185, 129, 0.4));
	}
	
	.price-chart.trend-down .chart-line {
		stroke: url(#downGradient);
		filter: drop-shadow(0 0 6px rgba(239, 68, 68, 0.4));
	}
	
	.price-chart.trend-flat .chart-line {
		stroke: url(#flatGradient);
		filter: drop-shadow(0 0 6px rgba(107, 114, 128, 0.4));
	}
	
	@keyframes drawLine {
		0% {
			stroke-dashoffset: 350;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}
	
	@keyframes fadeInFill {
		0% {
			opacity: 0;
		}
		100% {
			opacity: 1;
		}
	}
	
	.quote-right-section {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		justify-content: center;
		min-width: 90px;
		padding: 2px 6px;
		border-radius: 12px;
		position: relative;
	}
	
	.quote-price-section {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		margin-bottom: 3px;
		transform: translateY(-5px);
	}
	
	/* 右下角上涨/下跌图标容器 */
	.trend-badge-bottom {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0;
		background: transparent;
		min-width: 20px;
		min-height: 20px;
		position: absolute;
		top: 35px;
		right: 145px;
	}
	
	/* 右下角图标样式 */
	.trend-badge-icon {
		width: 20px;
		height: 20px;
		transition: all 0.3s ease;
	}
	
	.current-price {
		font-size: 15px;
		font-weight: 800;
		margin-bottom: 2px;
		letter-spacing: -0.5px;
		color: var(--text-primary);
		transition: all 0.3s ease;
	}
	
	.current-price.price-up {
		color: #22c55e;
	}
	
	.current-price.price-down {
		color: #f87171;
	}
	
	.current-price.price-flat {
		color: #a1a1aa;
	}
	
	.price-change {
		display: flex;
		align-items: center;
		font-size: 10px;
		font-weight: 700;
		padding: 3px 8px;
		border-radius: 8px;
		backdrop-filter: blur(6px);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
		transition: all 0.3s ease;
	}
	
	.price-change.trend-up {
		background: rgba(34, 197, 94, 0.25);
		color: #22c55e;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}
	
	.price-change.trend-down {
		background: rgba(248, 113, 113, 0.25);
		color: #f87171;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}
	
	.price-change.trend-flat {
		background: rgba(161, 161, 170, 0.25);
		color: #a1a1aa;
		border: 1px solid rgba(161, 161, 170, 0.4);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
	}
	
	.change-arrow {
		margin-right: 4px;
		font-size: 10px;
	}
	
	.change-percent {
		font-size: 12px;
	}
	
	.quote-high-low {
		font-size: 12px;
		text-align: right;
		display: flex;
		align-items: center;
		justify-content: flex-end;
		gap: 4px;
		margin-top: 6px;
	}
	
	/* 黑夜模式下的颜色 */
	.theme-dark .quote-high-low {
		color: #ffffff;
	}
	
	/* 白天模式下的颜色 */
	.theme-light .quote-high-low {
		color: #000000;
	}
	
	.high-low-label {
		display: inline-block;
		font-size: 10px;
		opacity: 0.7;
	}
	
	.high-low-value {
		font-weight: 600;
		display: inline-block;
		color: #999999 !important;
	}
	
	/* 响应式设计 - 产品图标 */
	@media (max-width: 768px) {
		.product-icon {
			width: 36px;
			height: 36px;
			min-width: 36px;
			min-height: 36px;
			margin-right: 10px;
		}
		
		.product-icon-with-image {
			padding: 5px;
		}
		
		.product-icon-image {
			width: 26px;
			height: 26px;
		}
		
		.product-icon-text {
			font-size: 16px;
			line-height: 36px;
		}
		
		.symbol-name {
			font-size: 13px;
		}
	}
	
	@media (max-width: 480px) {
		.product-icon {
			width: 32px;
			height: 32px;
			min-width: 32px;
			min-height: 32px;
			margin-right: 8px;
		}
		
		.product-icon-with-image {
			padding: 5px;
		}
		
		.product-icon-image {
			width: 22px;
			height: 22px;
		}
		
		.product-icon-text {
			font-size: 14px;
			line-height: 32px;
		}
		
		.symbol-name {
			font-size: 12px;
		}
	}
	
	/* 自定义轮播图容器样式 */
	.custom-swiper-container {
		width: 100%;
		padding: 20rpx 0;
		box-sizing: border-box;
		background: #ffffff14;
	}
	
	.custom-swiper {
		width: 100%;
		height: 190px;
	}
	
	.custom-swiper-item {
		padding: 0 16rpx;
		box-sizing: border-box;
	}
	
	.banner-card {
		width: 100%;
		height: 100%;
		border-radius: 12rpx;
		overflow: hidden;
		position: relative;
		transition: transform 0.3s ease;
	}
	
	.banner-scale {
		transform: scaleY(0.9);
		transform-origin: center center;
	}
	
	.banner-image {
		width: 100%;
		height: 100%;
		display: block;
		border-radius: 12rpx;
	}
	
	/* 标题叠加层 */
	.banner-title-overlay {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.6) 50%, transparent 100%);
		padding: 40rpx 24rpx 20rpx;
		z-index: 10;
	}
	
	.banner-title {
		font-size: 14px;
		font-weight: 700;
		color: #ffffff;
		line-height: 1.4;
		text-shadow: 
			0 2px 8px rgba(0, 0, 0, 0.6),
			0 1px 3px rgba(0, 0, 0, 0.8);
		letter-spacing: 0.3px;
		display: block;
		overflow: hidden;
		text-overflow: ellipsis;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.banner-title {
			font-size: 13px;
			padding: 35rpx 20rpx 18rpx;
		}
	}
	
	@media (max-width: 480px) {
		.banner-title {
			font-size: 12px;
		}
		
		.banner-title-overlay {
			padding: 30rpx 18rpx 16rpx;
		}
	}
	
	/* 轮播图指示器样式 */
	::v-deep .uni-swiper-dot {
		width: 8rpx;
		height: 8rpx;
		display: inline-flex;
		background: none;
		justify-content: space-between;
	}
	
	::v-deep .uni-swiper-dot::before {
		content: '';
		flex-grow: 1;
		background: rgba(255, 255, 255, 0.8);
		border-radius: 16rpx;
		overflow: hidden;
	}
	
	::v-deep .uni-swiper-dot-active::before {
		background: #fff;
	}
	
	::v-deep .uni-swiper-dot.uni-swiper-dot-active {
		width: 16rpx;
	}
	
	.gong_div{
		display: flex;
		width: 90%;
		height: 44px;
		background: var(--bg-card);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		margin: 5px 5% 0px 5%;
		box-shadow: 0 2px 8px var(--shadow);
		align-items: center;
		transition: all 0.3s ease;
	}
	
	/* 白天模式下的通知栏背景 */
	.theme-light .gong_div {
		background: rgb(156 75 166 / 80%);
		backdrop-filter: blur(10px);
	}
	
	.announcement-icon {
		width: 30px;
		height: 30px;
		margin-left: 12px;
		margin-right: 6px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--text-primary);
		animation: sparkle 3s ease-in-out infinite;
		filter: drop-shadow(0 2px 4px rgba(102, 126, 234, 0.3));
	}
	
	/* 白天模式下的通知图标为白色 */
	.theme-light .announcement-icon {
		color: #ffffff;
		filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
	}

	.announcement-icon svg {
		width: 100%;
		height: 100%;
	}

	@keyframes sparkle {
		0%, 100% {
			transform: rotate(0deg) scale(1);
			opacity: 0.8;
			filter: drop-shadow(0 2px 4px rgba(102, 126, 234, 0.3));
		}
		25% {
			transform: rotate(5deg) scale(1.05);
			opacity: 1;
			filter: drop-shadow(0 2px 6px rgba(102, 126, 234, 0.5));
		}
		50% {
			transform: rotate(0deg) scale(1.1);
			opacity: 0.9;
			filter: drop-shadow(0 2px 8px rgba(118, 75, 162, 0.4));
		}
		75% {
			transform: rotate(-5deg) scale(1.05);
			opacity: 1;
			filter: drop-shadow(0 2px 6px rgba(102, 126, 234, 0.5));
		}
	}
	/* ==================== 主题切换按钮样式 ==================== */
	.theme-toggle-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 40px;
		height: 40px;
		margin-right: 12px;
		background: var(--bg-secondary);
		backdrop-filter: blur(8px);
		border-radius: 50%;
		border: 1px solid var(--border-color);
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		box-shadow: 
			0 2px 8px var(--shadow),
			0 4px 16px rgba(0, 0, 0, 0.05),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
		position: relative;
		overflow: hidden;
	}
	
	.theme-toggle-btn:hover {
		background: var(--bg-card);
		border-color: var(--accent-primary);
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.2),
			0 8px 32px rgba(102, 126, 234, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		transform: translateY(-2px) scale(1.05);
	}
	
	.theme-toggle-btn:active {
		transform: translateY(-1px) scale(1.02);
	}
	
	.theme-icon-container {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
	}
	
	.theme-icon {
		width: 20px;
		height: 20px;
		color: var(--text-primary);
		transition: all 0.3s ease;
		animation: themeIconRotate 0.5s ease;
	}
	
	/* 黄色太阳图标样式 */
	.theme-icon-sun {
		filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.6));
		animation: themeIconRotate 0.5s ease, sunGlow 2s ease-in-out infinite;
	}
	
	/* 月亮图标样式 */
	.theme-icon-moon {
		color: var(--text-primary);
	}
	
	.theme-toggle-btn:hover .theme-icon {
		color: var(--accent-primary);
		transform: rotate(20deg) scale(1.1);
	}
	
	.theme-toggle-btn:hover .theme-icon-sun {
		filter: drop-shadow(0 0 12px rgba(255, 215, 0, 0.8));
		transform: rotate(20deg) scale(1.15);
	}
	
	/* 太阳发光动画 */
	@keyframes sunGlow {
		0%, 100% {
			filter: drop-shadow(0 0 8px rgba(255, 215, 0, 0.6));
		}
		50% {
			filter: drop-shadow(0 0 15px rgba(255, 215, 0, 0.9));
		}
	}
	
	@keyframes themeIconRotate {
		0% {
			transform: rotate(-180deg) scale(0.5);
			opacity: 0;
		}
		50% {
			transform: rotate(-90deg) scale(1.2);
		}
		100% {
			transform: rotate(0deg) scale(1);
			opacity: 1;
		}
	}
	
	/* 导航栏样式 */
	.navbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		height: 80px;
		padding: 0 20px;
		background: transparent;
		border-bottom: 1px solid var(--border-color);
		box-shadow: none;
		position: relative;
		z-index: 100;
		transition: all 0.3s ease;
	}
	
	/* 白天模式导航栏 */
	.navbar.theme-light {
		border-bottom: 1px solid rgba(0, 0, 0, 0.08);
		background: rgb(156 75 166 / 80%);
		backdrop-filter: blur(10px);
	}
	
	.navbar-logo {
		flex: 1;
		display: flex;
		justify-content: flex-start;
		align-items: center;
	}
	
	.logo-img {
		height: 50px;
		max-width: 280px;
	}
	
	.navbar-actions {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		min-width: 120px;
		position: relative;
		z-index: 1000000;
	}
</style>
<style>
	.locale-list {
		min-width: 200px;
		max-width: 240px;
		max-height: 400px;
		background: var(--bg-card);
		backdrop-filter: blur(12px);
		box-shadow: 
			0 4px 20px var(--shadow),
			0 8px 32px rgba(0, 0, 0, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
		border-radius: 12px;
		position: fixed;
		top: 80px;
		right: 20px;
		z-index: 999999;
		border: 1px solid var(--border-color);
		overflow-y: auto;
		overflow-x: hidden;
		animation: slideInFromTop 0.3s ease-out;
		scrollbar-width: thin;
		scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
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
		background: rgba(255, 255, 255, 0.3);
		border-radius: 3px;
		transition: all 0.3s ease;
	}
	
	.locale-list::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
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
		transition: all 0.3s ease;
		border-bottom: 1px solid var(--border-color);
		white-space: nowrap;
		position: relative;
	}
	
	.locale-item:last-child {
		border-bottom: none;
	}
	
	.locale-item:hover {
		background: var(--bg-secondary);
		transform: translateX(2px);
	}
	
	.locale-item:active {
		background: var(--accent-primary);
		transform: translateX(1px);
	}

	.flag-img {
		width: 20px;
		height: 14px;
		margin-right: 12px;
		border-radius: 3px;
		flex-shrink: 0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
		transition: all 0.3s ease;
	}

	.locale-item .text {
		color: var(--text-primary);
		font-size: 13px;
		font-weight: 500;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		transition: color 0.3s ease;
	}

	.language-trigger {
		display: flex;
		align-items: center;
		padding: 10px 14px;
		background: var(--bg-secondary);
		backdrop-filter: blur(8px);
		border-radius: 12px;
		border: 1px solid var(--border-color);
		cursor: pointer;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		white-space: nowrap;
		box-shadow: 
			0 2px 8px var(--shadow),
			0 4px 16px rgba(0, 0, 0, 0.05),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
		position: relative;
		overflow: hidden;
	}
	
	.language-trigger:hover {
		background: var(--bg-card);
		border-color: var(--accent-primary);
		box-shadow: 
			0 4px 16px rgba(102, 126, 234, 0.2),
			0 8px 32px rgba(102, 126, 234, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.2);
		transform: translateY(-2px) scale(1.02);
	}
	
	.language-trigger:active {
		background: rgba(255, 255, 255, 0.16);
		transform: translateY(-1px) scale(1.01);
		box-shadow: 
			0 2px 8px rgba(102, 126, 234, 0.3),
			0 4px 16px rgba(102, 126, 234, 0.15),
			inset 0 1px 0 rgba(255, 255, 255, 0.4);
	}
	
	.current-flag-img {
		width: 20px;
		height: 14px;
		margin-right: 8px;
		border-radius: 3px;
		flex-shrink: 0;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
		transition: all 0.3s ease;
	}
	
	.current-lang {
		font-size: 14px;
		color: var(--text-primary);
		margin-right: 8px;
		font-weight: 600;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		max-width: 90px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		letter-spacing: 0.2px;
		transition: all 0.3s ease;
	}
	
	.dropdown-arrow {
		font-size: 11px;
		color: var(--text-secondary);
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
		flex-shrink: 0;
		font-weight: 600;
	}
	
	/* 响应式设计 */
	@media (max-width: 768px) {
		.navbar {
			height: 60px;
			padding: 0 15px;
		}
		
		.logo-img {
			height: 35px;
			max-width: 200px;
		}
		
		.navbar-actions {
			min-width: 80px;
		}
		
		.theme-toggle-btn {
			width: 36px;
			height: 36px;
			margin-right: 10px;
		}
		
		.theme-icon {
			width: 18px;
			height: 18px;
		}
		
		.language-trigger {
			padding: 8px 10px;
		}
		
		.current-lang {
			font-size: 12px;
			max-width: 60px;
		}
		
		.current-flag-img {
			width: 18px;
			height: 12px;
			margin-right: 6px;
		}
		
		.locale-list {
			top: 60px;
			right: 15px;
			min-width: 180px;
		}
	}
	
	/* 极小屏幕优化 */
	@media (max-width: 480px) {
		.navbar {
			height: 55px;
			padding: 0 10px;
		}
		
		.logo-img {
			height: 30px;
			max-width: 160px;
		}
		
		.navbar-actions {
			min-width: 70px;
		}
		
		.theme-toggle-btn {
			width: 32px;
			height: 32px;
			margin-right: 8px;
		}
		
		.theme-icon {
			width: 16px;
			height: 16px;
		}
		
		.language-trigger {
			padding: 6px 8px;
		}
		
		.current-lang {
			font-size: 11px;
			max-width: 50px;
		}
		
		.current-flag-img {
			width: 14px;
			height: 10px;
			margin-right: 4px;
		}
		
		.dropdown-arrow {
			font-size: 9px;
		}
		
		.locale-list {
			top: 55px;
			right: 10px;
			min-width: 160px;
			max-width: 180px;
		}
		
		.locale-item {
			padding: 8px 10px;
		}
		
		.flag-img {
			width: 18px;
			height: 12px;
		}
		
		.locale-item .text {
			font-size: 12px;
		}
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
	
	/* 菜单动画效果 */
	@keyframes slideInFromTop {
		0% {
			opacity: 0;
			transform: translateY(-10px) scale(0.95);
		}
		100% {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}
	
	/* 增强菜单项的悬停效果 */
	.locale-item:hover .flag-img {
		transform: scale(1.1);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
	}
	
	.locale-item:hover .text {
		color: rgba(255, 255, 255, 1);
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
	}
	
	/* 按钮悬停时的特殊效果 */
	.language-trigger:hover .current-flag-img {
		transform: scale(1.05);
		box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
	}
	
	.language-trigger:hover .current-lang {
		color: rgba(255, 255, 255, 1);
		text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
	}
	
	.language-trigger:hover .dropdown-arrow {
		transform: rotate(180deg);
		color: rgba(255, 255, 255, 1);
	}
	
	/* 按钮激活时的箭头动画 */
	.language-trigger.active .dropdown-arrow {
		transform: rotate(180deg);
		color: rgba(102, 126, 234, 1);
	}
</style>

