<template>
	<view class="page-container">
		<!-- 顶部导航栏 -->
		<view class="header">
			<view class="header-left" @click="go_()">
				<image src="../../static/left.png" class="back-icon"></image>
			</view>
			<view class="header-title">{{$t('tis_text1')}}</view>
			<view class="header-right"></view>
		</view>
		<!-- 银行选择和省份选择 (隐藏但保留数据) -->
		<view style="display: none;">
			<select name="bankno" v-model="bankno">
				<option label="中国工商银行" value="1">中国工商银行</option>
				<option label="中国农业银行" value="2">中国农业银行</option>
				<option label="中国银行" value="3">中国银行</option>
				<option label="中国建设银行" value="4">中国建设银行</option>
				<option label="交通银行" value="5">交通银行</option>
				<option label="招商银行" value="6">招商银行</option>
				<option label="兴业银行" value="7">兴业银行</option>
				<option label="中国民生银行" value="8">中国民生银行</option>
				<option label="广东发展银行" value="9">广东发展银行</option>
				<option label="平安银行股份有限" value="10">平安银行股份有限</option>
				<option label="上海浦东发展银行" value="11">上海浦东发展银行</option>
				<option label="华夏银行" value="12">华夏银行</option>
				<option label="其他城市商业银行" value="13">其他城市商业银行</option>
				<option label="邯郸市城市信用社" value="14">邯郸市城市信用社</option>
				<option label="其他农村商业银行" value="15">其他农村商业银行</option>
				<option label="恒丰银行" value="16">恒丰银行</option>
				<option label="中国邮政储蓄银行" value="17">中国邮政储蓄银行</option>
				<option label="中国光大银行" value="18">中国光大银行</option>
				<option label="中信银行" value="19">中信银行</option>
				<option label="浙商银行股份有限" value="20">浙商银行股份有限</option>
				<option label="渤海银行股份有限" value="21">渤海银行股份有限</option>
				<option label="杭州市商业银行" value="22">杭州市商业银行</option>
				<option label="温州市商业银行" value="23">温州市商业银行</option>
				<option label="南京市商业银行" value="24">南京市商业银行</option>
				<option label="长沙市商业银行" value="25">长沙市商业银行</option>
				<option label="济南市商业银行" value="26">济南市商业银行</option>
				<option label="石家庄市商业银行" value="27">石家庄市商业银行</option>
				<option label="西宁市商业银行" value="28">西宁市商业银行</option>
				<option label="烟台市商业银行" value="29">烟台市商业银行</option>
				<option label="潍坊市商业银行" value="30">潍坊市商业银行</option>
				<option label="德州市商业银行" value="31">德州市商业银行</option>
				<option label="临沂市商业银行" value="32">临沂市商业银行</option>
				<option label="威海商业银行" value="33">威海商业银行</option>
				<option label="莱芜市商业银行" value="34">莱芜市商业银行</option>
				<option label="青岛市商业银行" value="35">青岛市商业银行</option>
				<option label="徽商银行" value="36">徽商银行</option>
				<option label="上海农村商业银行" value="37">上海农村商业银行</option>
			</select>
			
			<select v-model="province">
				<option value="1">北京市</option>
				<option value="20">天津市</option>
				<option value="39">河北省</option>
				<option value="233">山西省</option>
				<option value="375">内蒙古自治区</option>
				<option value="499">辽宁省</option>
				<option value="628">吉林省</option>
				<option value="706">黑龙江省</option>
				<option value="860">上海市</option>
				<option value="880">江苏省</option>
				<option value="1006">浙江省</option>
				<option value="1119">安徽省</option>
				<option value="1257">福建省</option>
				<option value="1361">江西省</option>
				<option value="1484">山东省</option>
				<option value="1656">河南省</option>
				<option value="1851">湖北省</option>
				<option value="1981">湖南省</option>
				<option value="2131">广东省</option>
				<option value="2292">广西壮族自治区</option>
				<option value="2431">海南省</option>
				<option value="2462">重庆市</option>
				<option value="2503">四川省</option>
				<option value="2726">贵州省</option>
				<option value="2829">云南省</option>
				<option value="2983">西藏自治区</option>
				<option value="3066">陕西省</option>
				<option value="3194">甘肃省</option>
				<option value="3307">青海省</option>
				<option value="3360">宁夏回族自治区</option>
				<option value="3393">新疆维吾尔自治区</option>
				<option value="3510">台湾省</option>
				<option value="3511">香港特别行政区</option>
				<option value="3512">澳门特别行政区</option>
			</select>
		</view>

		<!-- 银行详细信息卡片 -->
		<view class="bank-info-card">
			<view class="card-header">
				<view class="info-icon-wrapper">
					<view class="info-icon">💳</view>
				</view>
				<view class="info-title">{{$t('tis_text16')}}</view>
			</view>
			
			<view class="input-group">
				<view class="input-item">
					<input 
						type="text" 
						:placeholder="$t('tis_text4')" 
						v-model="address" 
						class="bank-input"
					/>
				</view>
				<view class="input-item">
					<input 
						type="text" 
						:placeholder="$t('tis_text5')" 
						v-model="accntnm" 
						class="bank-input"
					/>
				</view>
				<view class="input-item">
					<input 
						type="text" 
						:placeholder="$t('tis_text6')" 
						v-model="accntno" 
						class="bank-input"
					/>
				</view>
				<view class="input-item">
					<input 
						type="text" 
						:placeholder="$t('tis_text7')" 
						v-model="scard" 
						class="bank-input"
					/>
			</view>
				<view class="input-item">
					<input 
						type="text" 
						:placeholder="$t('tis_text8')" 
						v-model="phone" 
						class="bank-input"
					/>
			</view>
			</view>
			</view>

		<!-- 操作按钮 -->
		<view class="action-buttons">
			<view class="confirm-button" @click="qr()">
				<text class="confirm-text">{{$t('tis_text9')}}</text>
			</view>
			<view class="cancel-button" @click="go_()">
				<text class="cancel-text">{{$t('tis_text10')}}</text>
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
				bankno: "1",
				province: "1",
				address: "",
				accntnm: "",
				accntno: "",
				scard: "",
				phone: "",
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
				if (!this.address) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('tis_text11');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.accntnm) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('tis_text12');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.accntno) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('tis_text13');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.scard) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('tis_text14');
					this_.$refs.popup.open('center');
					return;
				}
				if (!this.phone) {
					this_.tan_type = "error";
					this_.tan_text = this_.$t('tis_text15');
					this_.$refs.popup.open('center');
					return;
				}
				uni.request({
					url: '/api/index/user/dobanks',
					method: 'POST',
					data: {
						user_id: id,
						uid: id,
						bankno: this.bankno,
						provinceid: this.province,
						address: this.address,
						accntnm: this.accntnm,
						accntno: this.accntno,
						scard: this.scard,
						phone: this.phone,
					},
					success: (res) => {
						if (res.data.type == 1) {
							this_.tan_type = "success";
						} else {
							this_.tan_type = "error";
						}
						this_.tan_text = res.data.data;
						this_.$refs.popup.open('center');
						if(res.data.type == 1){
							setTimeout(function() {
								uni.navigateBack();
							}, 2000);
						}

					}
				})
			},
			go_() {
				uni.navigateBack();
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

	.card-header {
		display: flex;
		align-items: center;
		margin-bottom: 12px;
	}

	/* 银行信息卡片 */
	.bank-info-card {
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

	.info-icon-wrapper {
		width: 48px;
		height: 48px;
		border-radius: 12px;
		background: 
			linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(33, 150, 243, 0.05) 100%);
		border: 1px solid rgba(33, 150, 243, 0.2);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 12px;
		box-shadow: 
			0 3px 8px rgba(33, 150, 243, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.4);
		position: relative;
		overflow: hidden;
	}

	.info-icon-wrapper::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		height: 1px;
		background: 
			linear-gradient(90deg, 
				transparent 0%, 
				rgba(33, 150, 243, 0.3) 50%, 
				transparent 100%);
		border-radius: 12px 12px 0 0;
	}

	.info-icon {
		font-size: 24px;
		line-height: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif;
		text-align: center;
		position: absolute;
		top: 40%;
		left: 50%;
		transform: translate(-50%, -50%);
	}

	.info-title {
		color: rgba(255, 255, 255, 0.95);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.3px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	.input-group {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.input-item {
		position: relative;
	}

	.bank-input {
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

	.bank-input:focus {
		border-color: rgba(102, 126, 234, 0.6);
		background: #ffffff;
		outline: none;
		box-shadow: 0 2px 8px rgba(102, 126, 234, 0.1);
	}

	.bank-input::placeholder {
		color: #95a5a6;
		font-weight: 500;
	}

	/* 操作按钮 */
	.action-buttons {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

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

	.cancel-button {
		background: rgba(255, 255, 255, 0.1);
		backdrop-filter: blur(4px);
		border-radius: 8px;
		margin: 0 0 16px 0;
		height: 40px;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.3s ease;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.2);
		cursor: pointer;
	}

	.cancel-button:active {
		transform: scale(0.98);
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
		background: rgba(255, 255, 255, 0.15);
	}

	.cancel-text {
		color: rgba(255, 255, 255, 0.9);
		font-size: 13px;
		font-weight: 600;
		letter-spacing: 0.4px;
		text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
	}

	/* 响应式设计 */
	@media (max-width: 375px) {
		.bank-info-card {
			margin: 6px 12px;
			padding: 10px 8px;
		}

		.info-icon-wrapper {
			width: 32px;
			height: 32px;
			margin-right: 8px;
		}

		.info-icon {
			font-size: 16px;
		}

		.info-title {
			font-size: 12px;
		}

		.bank-input {
			height: 34px;
			font-size: 13px;
		}

		.confirm-button,
		.cancel-button {
			margin: 0 12px 12px;
			height: 34px;
		}

		.confirm-text,
		.cancel-text {
			font-size: 12px;
		}
	}
</style>