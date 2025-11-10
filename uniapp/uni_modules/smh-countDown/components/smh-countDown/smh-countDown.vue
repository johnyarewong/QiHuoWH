<template>
	<view class="flex" :style="{width:radius+'rpx',height:radius+'rpx'}">
		<text class="second" :style="{fontSize:fontSize+'rpx'}" :class="{font:classStatus}">{{second1}}</text>
		<canvas type="2d" style="width: 100%;height:100%; " id="countDown" canvas-id="countDown"></canvas>
	</view>
</template>
<script>
	export default{
		props:{
			radius:{
				type:Number,
				default:100
			},
			second:{
				type:Number,
				default:10
			},
			fontSize:{
				type:Number,
				default:30
			},
			color:{
				type:String,
				default:'#0A84FF'
			},
			bgcolor:{
				type:String,
				default:'#f2f2f2'
			},
			lineWidth:{
				type:Number,
				default:5
			}
		},
		watch:{
			second:function(){
				this.second1=this.second
				this.millisecond = this.second1*5
				this.process = 1/this.millisecond
				clearInterval(this.time)
				clearInterval(this.time1)
				this.index=1
				this.index1=1
				this.pauseStatus=false
				this.countDown()
			}
		},
		data(){
			return{
				second1:this.second,
				second_copy:this.second,
				index:1,
				time:null,
				time1:null,
				index1:1,
				millisecond:null,
				process:null,
				pauseStatus:false,
				ctx:null,
				center:0,
				classStatus:false,
				width:null,
				height:null,
				dpr:null,
				rorateStatus:false
			}
		},
		// #ifdef H5 || APP-PLUS
		onReady() {
			this.millisecond = this.second1*5
			this.process = 1/this.millisecond
			this.init().then(res=>{
				this.countDown()
			})
		},
		// #endif
		mounted(){
			this.millisecond = this.second1*5
			this.process = 1/this.millisecond
			this.init().then(res=>{
				this.countDown()
			})
		},
		methods:{
			init(){
				return new Promise((resolve,reject)=>{
					let that = this
					// #ifdef APP-PLUS || H5
					const query= uni.createSelectorQuery().in(this);
					// #endif
					
					// #ifdef MP 
					const query = this.createSelectorQuery()
					// #endif
					query.select('#countDown')
					  .fields({ node: true, size: true})
					  .exec((res) => {
						 // #ifdef MP
						 const canvas = res[0].node
						 // #endif
						
						// #ifdef H5 || APP-PLUS
						 const canvas = uni.createCanvasContext('countDown', that);
						// #endif
						
						// #ifdef H5 || APP-PLUS
						const ctx = uni.createCanvasContext('countDown', that);
						// #endif
						
						// #ifdef MP
						const ctx = canvas.getContext('2d')
						// #endif
						
						let height = res[0].height
						let width = res[0].width
						let center = parseInt(width/2)
						that.center=center
						let dpr = 1
						// #ifdef H5
						dpr=1
						// #endif
						canvas.width = res[0].width*dpr
						canvas.height = res[0].height*dpr
						that.width=width
						that.height=height
						that.dpr=dpr
						ctx.scale(dpr, dpr)
						that.ctx=ctx
						resolve('1')
					})
				})
			},
			countDown(){
				if(this.index1==1){
					this.ctx.beginPath()
					
					this.ctx.translate(this.center,this.center)
					// #ifdef MP || APP-PLUS
					if(!this.rorateStatus){
						this.ctx.rotate(-90 * Math.PI / 180)
					}
					// #endif
					
					// #ifdef H5
					this.ctx.rotate(-90 * Math.PI / 180)
					// #endif
					
					this.ctx.translate(-this.center,-this.center)
					this.ctx.arc(this.center,this.center, this.center-5, 0, 2 * Math.PI,false)
					this.rorateStatus=true
					
					// #ifdef MP
					this.ctx.strokeStyle=this.color
					this.ctx.lineWidth=this.lineWidth
					this.ctx.stroke()
					// #endif
					
					// #ifdef H5 || APP-PLUS
					this.ctx.setStrokeStyle(this.color)
					this.ctx.setLineWidth(this.lineWidth)
					this.ctx.stroke()
					this.ctx.draw()
					// #endif
				}
				this.time = setInterval(()=>{
					this.ctx.beginPath()
					
					this.ctx.arc(this.center,this.center, this.center-5, 0, (this.index*this.process) * Math.PI,false)
					if((this.index*this.process)>1.5){
						this.classStatus=true
					}
					// #ifdef MP
					this.ctx.strokeStyle=this.bgcolor
					this.ctx.lineWidth=this.lineWidth+1
					this.ctx.stroke()
					// #endif
					
					// #ifdef H5 || APP-PLUS
					this.ctx.setStrokeStyle(this.bgcolor)
					this.ctx.setLineWidth(this.lineWidth)
					this.ctx.stroke()
					this.ctx.draw(true)
					// #endif
					let number = this.index/10
					this.second1=this.second-parseInt(number)
					if(this.index*this.process>=2){
						clearInterval(this.time)
						this.classStatus=false
						
						this.$emit('end')
					}else{
						this.index++
					}
				},100)
			},
			refresh(){
				clearInterval(this.time)
				clearInterval(this.time1)
				this.second1=this.second
				this.index=1
				this.index1=1
				this.pauseStatus=false
				this.classStatus=false
				this.countDown()
			},
			pause(){
				if(!this.pauseStatus){
					clearInterval(this.time)
					this.index1=this.index
					clearInterval(this.time1)
					this.second_copy=this.second1
					this.second1=this.second_copy
					this.pauseStatus=true
				}
			},
			play(){
				if(this.pauseStatus){
					this.countDown()
					this.pauseStatus=false
				}
			}
		}
	}
</script>
<style scoped>
.flex{
	display: flex;
	justify-content: center;
	align-items: center;
	position: relative;
}
.second{
	margin-top: -20px;
	font-size: 28rpx;
	color:#0b7dd5;
	position: absolute;
}
#countDown{
	/* transform: rotateX(-90deg); */
}
@keyframes scan {
	from{
		transform:scale(1);
	}
	to{
		transform:scale(1.5);
	}
}
.font{
	animation: scan .9s infinite;
}
</style>
