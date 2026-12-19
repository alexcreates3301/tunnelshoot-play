import{Bn as e,C as t,Fa as n,Ir as r,Jr as i,K as a,P as o,Pa as s,T as c,Va as l,Wn as u,Yr as d,ci as f,di as p,fi as m,ft as h,gr as g,gt as _,hi as v,pi as y,rt as b,si as x,ut as S,yn as C}from"./sceneLoader-CLXsWNEb.js";import{t as w}from"./preload-helper-CLLuAA4I.js";import{S as T,c as E,d as D,i as O,l as k,n as A,o as j,r as M,u as N,x as P}from"./gaussianSplattingMesh.pure-hu_SvfFp.js";import{i as ee,n as te,t as ne}from"./gaussianSplattingUboDeclaration-BcC2dILL.js";import{t as re}from"./sceneUboDeclaration-DtJVHIU4.js";import{t as ie}from"./meshUboDeclaration-UFVB_3fY.js";import{r as ae,t as oe}from"./gaussianSplatting-Bbl7BnwK.js";import{t as se}from"./logDepthFragment-D4ALD9ys.js";import{t as ce}from"./fogFragment-DqdJRC9N.js";import{t as le}from"./gaussianSplattingFragmentDeclaration-CQi9C3-m.js";import{t as ue}from"./sceneUboDeclaration-BX7HPXVJ.js";import{t as de}from"./meshUboDeclaration-3YIT5mBD.js";import{n as et}from"./linesMesh.pure-DEzFXAbY.js";var tt=l({gaussianPointSplattingBlitPixelShaderWGSL:()=>rt}),F=`gaussianPointSplattingBlitPixelShader`,nt=`uniform resolution: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform logarithmicDepthConstant: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;let accumulated=accumBuffer[idx];if (accumulated.w<0.0015) {discard;}
fragmentOutputs.color=vec4f(accumulated.rgb,accumulated.w);var depth=accumDepth[idx];if (uniforms.logarithmicDepthConstant>0.0) {var clipW : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,depth,1.0);clipW=1.0/unprojected.w;} else {let vz=(depth*uniforms.projZ.w-uniforms.projZ.z)/(uniforms.projZ.x-depth*uniforms.projZ.y);clipW=uniforms.projZ.y*vz+uniforms.projZ.w;}
depth=log2(max(0.000001,1.0+clipW))*uniforms.logarithmicDepthConstant*0.5;}
fragmentOutputs.fragDepth=depth;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;s.ShadersStoreWGSL[F]||(s.ShadersStoreWGSL[F]=nt);var rt={name:F,shader:nt},it=l({gaussianPointSplattingBlitVertexShaderWGSL:()=>st}),at=`gaussianPointSplattingBlitVertexShader`,ot=`attribute position: vec3f;varying vScreenUv: vec2f;
#define CUSTOM_VERTEX_DEFINITIONS
@vertex
fn main(input : VertexInputs)->FragmentInputs {
#define CUSTOM_VERTEX_MAIN_BEGIN
vertexOutputs.position=vec4f(vertexInputs.position.xy,0.0,1.0);vertexOutputs.vScreenUv=vertexInputs.position.xy*0.5+vec2f(0.5,0.5);
#define CUSTOM_VERTEX_MAIN_END
}
`;s.ShadersStoreWGSL[at]||(s.ShadersStoreWGSL[at]=ot);var st={name:at,shader:ot},ct=l({gaussianPointSplattingDepthBlitPixelShaderWGSL:()=>ut}),I=`gaussianPointSplattingDepthBlitPixelShader`,lt=`uniform resolution: vec2f;uniform depthValues: vec2f;uniform projZ: vec4f;uniform inverseProjection: mat4x4f;uniform useInverseProjection: f32;uniform reverseDepth: f32;varying vScreenUv: vec2f;var<storage,read> accumBuffer : array<vec4f>;var<storage,read> accumDepth : array<f32>;
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
let res=uniforms.resolution;let uv=clamp(fragmentInputs.vScreenUv,vec2f(0.0,0.0),vec2f(0.99999,0.99999));let pixel=vec2u(uv*res);let idx=pixel.y*u32(res.x)+pixel.x;if (accumBuffer[idx].w<0.0015) {discard;}
let ndc=accumDepth[idx];var clipZ : f32;if (uniforms.useInverseProjection>0.5) {let ndcXY=(vec2f(pixel)+0.5)/res*2.0-1.0;let unprojected=uniforms.inverseProjection*vec4f(ndcXY,ndc,1.0);clipZ=ndc/unprojected.w;} else {let denom=uniforms.projZ.x-ndc*uniforms.projZ.y;let vz=(ndc*uniforms.projZ.w-uniforms.projZ.z)/denom;clipZ=uniforms.projZ.x*vz+uniforms.projZ.z;}
let signedClipZ=select(clipZ,-clipZ,uniforms.reverseDepth>0.5);let metric=(signedClipZ+uniforms.depthValues.x)/uniforms.depthValues.y;fragmentOutputs.color=vec4f(metric,0.0,0.0,1.0);fragmentOutputs.fragDepth=ndc;
#define CUSTOM_FRAGMENT_MAIN_END
}
`;s.ShadersStoreWGSL[I]||(s.ShadersStoreWGSL[I]=lt);var ut={name:I,shader:lt},dt=l({gpsHiZBuildComputeShaderWGSL:()=>tn}),L=`gpsHiZBuildComputeShader`,en=`struct GpsHiZParams {src : vec4u,
dst : vec4u,};@group(0) @binding(0) var<storage,read_write> hiZ : array<f32>;@group(0) @binding(1) var<uniform> params : GpsHiZParams;@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let dstW=params.dst.y;let dstH=params.dst.z;if (gid.x>=dstW || gid.y>=dstH) {return;}
let srcW=params.src.y;let srcH=params.src.z;let sx=gid.x*2u;let sy=gid.y*2u;let sxEnd=select(min(sx+1u,srcW-1u),srcW-1u,gid.x==dstW-1u);let syEnd=select(min(sy+1u,srcH-1u),srcH-1u,gid.y==dstH-1u);let base=params.src.x;var m=0.0;for (var y=sy; y<=syEnd; y=y+1u) {let row=base+y*srcW;for (var x=sx; x<=sxEnd; x=x+1u) {m=max(m,hiZ[row+x]);}}
hiZ[params.dst.x+gid.y*dstW+gid.x]=m;}
`;s.ShadersStoreWGSL[L]||(s.ShadersStoreWGSL[L]=en);var tn={name:L,shader:en},R=`gaussianPointSplatting`,nn=`const GPS_DEPTH_CLEAR : u32=0xFFFFFFFFu;const GPS_DEPTH_MAX_CODE : u32=65534u;const GPS_TWO_PI : f32=6.2831853071795864;const GPS_U32_TO_UNIT : f32=2.3283064365386963e-10; 
const GPS_PARTITION_BUCKETS : u32=65536u;struct GpsUniforms {view : mat4x4f,
viewProjection : mat4x4f,
resNearFar : vec4f,
params0 : vec4f, 
focal : vec4f, 
camPosDeg : vec4f, 
depthNorm : vec4f, 
hiZInfo : vec4f, 
misc : vec4f, 
pixelMap : vec4f, 
projection : mat4x4f,
inverseProjection : mat4x4f,
projectedDepth : vec4f,};fn gpsProjectedDepth(inverseProjection : mat4x4f,ndcXY : vec2f,viewZ : f32)->vec2f {let origin=inverseProjection*vec4f(ndcXY,0.0,1.0);let direction=inverseProjection[2];let depth=(viewZ*origin.w-origin.z)/(direction.z-viewZ*direction.w);return vec2f(depth,1.0/(origin.w+depth*direction.w));}
fn gpsCov2D(covA : vec3f,covB : vec3f,modelView : mat4x4f,projection : mat4x4f,clip : vec4f,pixelScale : vec2f)->mat3x3f {let rowW=vec3f(projection[0].w,projection[1].w,projection[2].w);let rowX=vec3f(projection[0].x,projection[1].x,projection[2].x);let rowY=vec3f(projection[0].y,projection[1].y,projection[2].y);let jx=(rowX-clip.x/clip.w*rowW)*(0.5*pixelScale.x/clip.w);let jy=(rowY-clip.y/clip.w*rowW)*(0.5*pixelScale.y/clip.w);let J=mat3x3f(jx,jy,vec3f(0.0));let T=transpose(mat3x3f(modelView[0].xyz,modelView[1].xyz,modelView[2].xyz))*J;let covariance=mat3x3f(covA.x,covA.y,covA.z,covA.y,covB.x,covB.y,covA.z,covB.y,covB.z);return transpose(T)*covariance*T;}
struct GpsPart {world : mat4x4f,
vis : vec4f, 
dbg0 : vec4f, 
dbg1 : vec4f, 
dbg2 : vec4f, 
dbg3 : vec4f, 
dbg4 : vec4f, };fn gpsInverseMat3(inMatrix : mat3x3f)->mat3x3f {let a00=inMatrix[0][0]; let a01=inMatrix[0][1]; let a02=inMatrix[0][2];let a10=inMatrix[1][0]; let a11=inMatrix[1][1]; let a12=inMatrix[1][2];let a20=inMatrix[2][0]; let a21=inMatrix[2][1]; let a22=inMatrix[2][2];let b01=a22*a11-a12*a21;let b11=-a22*a10+a12*a20;let b21=a21*a10-a11*a20;let det=a00*b01+a01*b11+a02*b21;return mat3x3f(b01/det,(-a22*a01+a02*a21)/det,(a12*a01-a02*a11)/det,
b11/det,(a22*a00-a02*a20)/det,(-a12*a00+a02*a10)/det,
b21/det,(-a21*a00+a01*a20)/det,(a11*a00-a01*a10)/det);}
struct GpsScreen {pmConicXY : vec4f,
conicZChol : vec4f,
colorOp : vec4f, 
depth : vec4u, };const GPS_FLAG_SATURATE : u32=1u; 
const GPS_FLAG_SCREEN_RECT : u32=2u;const GPS_MAX_ALPHA : f32=0.999;fn gpsPointIntensity(alpha : f32)->f32 {return -log(1.0-min(alpha,GPS_MAX_ALPHA));}
fn gpsGetPixelMean(s : GpsScreen)->vec2f { return s.pmConicXY.xy; }
fn gpsGetConic(s : GpsScreen)->vec3f { return vec3f(s.pmConicXY.z,s.pmConicXY.w,s.conicZChol.x); }
fn gpsGetChol(s : GpsScreen)->vec3f { return s.conicZChol.yzw; }
fn gpsPackRGB565(c : vec3f)->u32 {let r=u32(clamp(c.r,0.0,1.0)*31.0+0.5);let g=u32(clamp(c.g,0.0,1.0)*63.0+0.5);let b=u32(clamp(c.b,0.0,1.0)*31.0+0.5);return (r<<11u) | (g<<5u) | b;}
fn gpsUnpackRGB565(v : u32)->vec3f {return vec3f(
f32((v>>11u) & 31u)/31.0,
f32((v>>5u) & 63u)/63.0,
f32(v & 31u)/31.0
);}
fn gpsPackKey(depthKey : u32,colorKey : u32)->u32 {return (depthKey<<16u) | (colorKey & 0xFFFFu);}
fn gpsKeyColor(key : u32,mask : u32)->vec3f {return gpsUnpackRGB565((key ^ mask) & 0xFFFFu);}
fn gpsPcg(vIn : u32)->u32 {let state=vIn*747796405u+2891336453u;let word=((state>>((state>>28u)+4u)) ^ state)*277803737u;return (word>>22u) ^ word;}
fn gpsHash2(a : u32,b : u32)->u32 {return gpsPcg(a ^ gpsPcg(b));}
fn gpsUnit(state : u32)->f32 {return f32(state)*GPS_U32_TO_UNIT;}
fn gpsBoxMuller(u1 : f32,u2 : f32)->vec2f {let r=sqrt(-2.0*log(max(1e-7,u1)));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_LI2_MAX : f32=1.6449340668482264; 
fn gpsDilog(x : f32)->f32 {var y=-6.09201442e-01;y=y*x+1.79126616e+00;y=y*x+-2.14953223e+00;y=y*x+1.26304372e+00;y=y*x+-4.59069895e-01;y=y*x+-1.87417414e-01;y=y*x+1.99603130e+00;y=y*x+5.99669467e-05;let s=1.0-x;if (s>0.0) {y+=s*log(max(s,1e-37));}
return y;}
fn gpsInvDilog(x : f32)->f32 {let t=min(x/GPS_LI2_MAX,1.0);var y=-1.27463503e+01;y=y*t+5.88993459e+01;y=y*t+-1.16025780e+02;y=y*t+1.26945827e+02;y=y*t+-8.43108826e+01;y=y*t+3.48799862e+01;y=y*t+-8.89606235e+00;y=y*t+1.38640936e+00;y=y*t+-7.80640876e-01;y=y*t+1.64841888e+00;y=y*t+-2.82836687e-05;return y;}
fn gpsCorrectedBoxMuller(u1 : f32,u2 : f32,alpha : f32)->vec2f {var a=(1.0/max(alpha,1e-37))*gpsInvDilog((1.0-u1)*gpsDilog(alpha));a=clamp(a,1e-37,1.0);let r=sqrt(max(-2.0*log(a),0.0));let theta=GPS_TWO_PI*u2;return vec2f(r*cos(theta),r*sin(theta));}
const GPS_POISSON_SMALL_MEAN : f32=12.0;fn gpsPoisson(seed : u32,lambda : f32)->u32 {let st1=gpsPcg(seed);if (lambda<GPS_POISSON_SMALL_MEAN) {let u=gpsUnit(st1);var p=exp(-lambda);var cdf=p;var k=0u;loop {if (u<cdf || (f32(k)>lambda && p<1e-7)) {break;}
k=k+1u;p=p*lambda/f32(k);cdf=cdf+p;}
return k;}
let st2=gpsPcg(st1);let w=gpsBoxMuller(gpsUnit(st1),gpsUnit(st2)).x;let w2=w*w;let w3=w2*w;let w4=w2*w2;let s=sqrt(lambda);let invS=1.0/s;let invL=1.0/lambda;var kf=lambda+s*w+(w2-1.0)/6.0;kf+=invS*(-(1.0/36.0)*w-(1.0/72.0)*w3);kf+=invL*(-(8.0/405.0)+(7.0/810.0)*w2+(1.0/270.0)*w4);return u32(max(i32(round(kf)),0));}
fn gpsGaussianValue(conic : vec3f,d : vec2f)->f32 {let power=-0.5*(conic.x*d.x*d.x+conic.z*d.y*d.y)-conic.y*d.x*d.y;return exp(power);}
`;s.IncludesShadersStoreWGSL[R]||(s.IncludesShadersStoreWGSL[R]=nn);var z={name:R,shader:nn},rn=l({gpsPartitionComputeShaderWGSL:()=>sn}),B=`gpsPartitionComputeShader`,an=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> partTable : array<u32>;fn gpsFindGaussian(p : u32,count : u32)->u32 {var lo=0u;var hi=count;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let k=gid.x;if (k>GPS_PARTITION_BUCKETS) {return;}
let total=pointCount[0];let count=arrayLength(&cdf);if (total==0u || count==0u) {partTable[k]=0u;return;}
var pk=u32(f32(k)/f32(GPS_PARTITION_BUCKETS)*f32(total));if (pk>total-1u) {pk=total-1u;}
partTable[k]=gpsFindGaussian(pk,count);}
`;s.ShadersStoreWGSL[B]||(s.ShadersStoreWGSL[B]=an);var on=[z];for(let e of on)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var sn={name:B,shader:an},cn=l({gpsPreprocessComputeShaderWGSL:()=>dn}),V=`gpsPreprocessComputeShader`,ln=`#include<gaussianPointSplatting>
#include<gaussianSplattingShared>
@group(0) @binding(0) var<storage,read> means : array<vec4f>;@group(0) @binding(1) var<storage,read> colorOpacity : array<u32>;@group(0) @binding(2) var<storage,read_write> weights : array<u32>;@group(0) @binding(3) var<storage,read_write> gsData : array<GpsScreen>;@group(0) @binding(4) var<uniform> uniforms : GpsUniforms;@group(0) @binding(5) var<storage,read> cov3d : array<u32>; 
@group(0) @binding(6) var<storage,read> sh : array<u32>; 
@group(0) @binding(7) var<storage,read> parts : array<GpsPart>; 
@group(0) @binding(8) var<storage,read> hiZ : array<f32>; 
fn gpsHiZLevelOffset(l : u32,baseW : u32,baseH : u32)->u32 {var off=0u;for (var i=0u; i<l; i=i+1u) {off+=max(1u,baseW>>i)*max(1u,baseH>>i);}
return off;}
fn gpsHiZOccluded(center : vec2f,footR : f32,viewDepth : f32)->bool {let baseW=u32(uniforms.hiZInfo.x);let baseH=u32(uniforms.hiZInfo.y);let numLevels=u32(uniforms.hiZInfo.z);let minx=i32(floor(center.x-footR));let maxx=i32(ceil(center.x+footR));let miny=i32(floor(center.y-footR));let maxy=i32(ceil(center.y+footR));let d=f32(max(maxx-minx,maxy-miny)+1);var lod=i32(ceil(log2(max(d,1.0)*0.5)));lod=clamp(lod,0,i32(numLevels)-1);let L=u32(lod);let lw=max(1u,baseW>>L);let lh=max(1u,baseH>>L);let tile=1u<<L;let off=gpsHiZLevelOffset(L,baseW,baseH);let tx0=min(u32(max(minx,0))/tile,lw-1u);let tx1=min(u32(max(maxx,0))/tile,lw-1u);let ty0=min(u32(max(miny,0))/tile,lh-1u);let ty1=min(u32(max(maxy,0))/tile,lh-1u);var zMax=0.0;for (var ty=ty0; ty<=ty1; ty=ty+1u) {let row=off+ty*lw;for (var tx=tx0; tx<=tx1; tx=tx+1u) {zMax=max(zMax,hiZ[row+tx]);}}
return zMax<viewDepth;}
#if SH_DEGREE>0
#if SH_DEGREE==1
const GPS_SH_WORDS : u32=3u; 
#elif SH_DEGREE==2
const GPS_SH_WORDS : u32=6u; 
#elif SH_DEGREE==3
const GPS_SH_WORDS : u32=12u; 
#else
const GPS_SH_WORDS : u32=18u; 
#endif
fn gpsShByte(baseWord : u32,s : u32)->f32 {let w=sh[baseWord+(s>>2u)];let b=(w>>(8u*(s & 3u))) & 0xFFu;return f32(b)*(2.0/255.0)-1.0;}
fn gpsShCoeff(baseWord : u32,j : u32)->vec3f {let s=j*3u;return vec3f(gpsShByte(baseWord,s),gpsShByte(baseWord,s+1u),gpsShByte(baseWord,s+2u));}
#if SH_DEGREE==1
const GPS_SH_DIM : u32=3u;
#elif SH_DEGREE==2
const GPS_SH_DIM : u32=8u;
#elif SH_DEGREE==3
const GPS_SH_DIM : u32=15u;
#else
const GPS_SH_DIM : u32=24u;
#endif
fn gpsEvalShDelta(g : u32,dir : vec3f,so1 : f32,so2 : f32,so3 : f32,so4 : f32)->vec3f {let base=g*GPS_SH_WORDS;var coeffs : array<vec3<f32>,25>;for (var j=0u; j<GPS_SH_DIM; j=j+1u) {coeffs[1u+j]=gpsShCoeff(base,j);}
return computeColorFromSHDegree(dir,coeffs,so1,so2,so3,so4);}
#endif
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let g=gid.y*65535u*256u+gid.x;let count=u32(uniforms.params0.x);if (g>=count) {return;}
weights[g]=0u;let mean=means[g].xyz;let partIndex=u32(means[g].w);let pdata=parts[partIndex];let partWorld=pdata.world;let near=uniforms.resNearFar.z;let far=uniforms.resNearFar.w;let worldPos=(partWorld*vec4f(mean,1.0)).xyz;let camspace=uniforms.view*vec4f(worldPos,1.0);let clip=uniforms.viewProjection*vec4f(worldPos,1.0);if (clip.w<=0.0) {return;}
let viewDepth=select(camspace.z,-camspace.z,uniforms.focal.z>0.5);let projectedDepth=(u32(uniforms.misc.w) & 2u) != 0u;if (!projectedDepth && (viewDepth<=near || (far>0.0 && viewDepth>=far))) {return;}
let ndc=clip.xyz/clip.w;if (ndc.x<-1.3 || ndc.x>1.3 || ndc.y<-1.3 || ndc.y>1.3) {return;}
let px=(ndc.x*0.5+0.5)*uniforms.pixelMap.x+uniforms.pixelMap.z;let py=(ndc.y*0.5+0.5)*uniforms.pixelMap.y+uniforms.pixelMap.w;let covFactor=bitcast<f32>(cov3d[4u*g+3u]);let p0=unpack2x16float(cov3d[4u*g+0u])*covFactor; 
let p1=unpack2x16float(cov3d[4u*g+1u])*covFactor; 
let p2=unpack2x16float(cov3d[4u*g+2u])*covFactor; 
let covA=vec3f(p0.x,p0.y,p1.x); 
let covB=vec3f(p1.y,p2.x,p2.y); 
let isOrtho=uniforms.focal.w>0.5;let modelView=uniforms.view*partWorld;var cov2d : mat3x3f;if ((u32(uniforms.misc.w) & 1u) != 0u) {cov2d=gpsCov2D(covA,covB,modelView,uniforms.projection,clip,uniforms.pixelMap.xy);} else {cov2d=computeCov2D(covA,covB,modelView,camspace.xyz,uniforms.focal.xy,isOrtho);}
cov2d=cov2d*0.25;let detOrig=cov2d[0][0]*cov2d[1][1]-cov2d[0][1]*cov2d[0][1];let kernelSize=uniforms.params0.y;cov2d[0][0]+=kernelSize;cov2d[1][1]+=kernelSize;let a=cov2d[0][0];let b=cov2d[0][1];let cc=cov2d[1][1];let det=a*cc-b*b;if (det<=0.0) {return;}
let lambda1=(a+cc)*0.5+length(vec2f((a-cc)*0.5,b));let minPixelSize=uniforms.misc.y;if (minPixelSize>0.0 && 4.0*uniforms.misc.x*sqrt(2.0*lambda1)<minPixelSize) {return;}
if (uniforms.hiZInfo.w>0.5) {let footR=3.0*sqrt(max(lambda1,0.0)); 
var nearestDepth=viewDepth;if (projectedDepth) {let low=((vec2f(px,py)-footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let high=((vec2f(px,py)+footR-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;var depths=vec4f(
gpsProjectedDepth(uniforms.inverseProjection,low,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,high,camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(low.x,high.y),camspace.z).x,
gpsProjectedDepth(uniforms.inverseProjection,vec2f(high.x,low.y),camspace.z).x);if ((u32(uniforms.misc.w) & 4u) != 0u) {depths=vec4f(1.0)-depths;}
nearestDepth=min(min(depths.x,depths.y),min(depths.z,depths.w));}
if (gpsHiZOccluded(vec2f(px,py),footR,nearestDepth)) {return;}}
let compensation=select(1.0,sqrt(max(0.0,detOrig/det)),uniforms.depthNorm.w>0.5);let invDet=1.0/det;let conic=vec3f(cc*invDet,-b*invDet,a*invDet);let chol0=sqrt(a);let chol1=b/chol0;let chol2=sqrt(max(0.0,cc-chol1*chol1));let rgba=colorOpacity[g];let baseColor=vec3f(f32(rgba & 0xFFu),f32((rgba>>8u) & 0xFFu),f32((rgba>>16u) & 0xFFu))/255.0;let baseOpacity=f32((rgba>>24u) & 0xFFu)/255.0;if (baseOpacity==0.0) {return;}
if (uniforms.depthNorm.z>0.5) {let clipMin=pdata.dbg0.xyz;let clipMax=vec3f(pdata.dbg0.w,pdata.dbg1.x,pdata.dbg1.y);if (any(worldPos<clipMin) || any(worldPos>clipMax)) {return;}
if (baseOpacity<pdata.dbg1.z || baseOpacity>pdata.dbg1.w) {return;}
let det3d=p0.x*(p1.y*p2.y-p2.x*p2.x)-p0.y*(p0.y*p2.y-p2.x*p1.x)+p1.x*(p0.y*p2.x-p1.y*p1.x);let splatSize=pow(abs(det3d),1.0/6.0);if (splatSize<pdata.dbg2.x || splatSize>pdata.dbg2.y) {return;}}
var color=baseColor*pdata.dbg3.x;var opacity=clamp(baseOpacity*pdata.vis.x*pdata.dbg2.z*compensation,0.0,1.0);let saturate=pdata.dbg2.w>0.5;
#if SH_DEGREE>0
{let worldRot=mat3x3f(partWorld[0].xyz,partWorld[1].xyz,partWorld[2].xyz);let dir=normalize(gpsInverseMat3(worldRot)*(worldPos-uniforms.camPosDeg.xyz));color+=gpsEvalShDelta(g,dir,pdata.dbg3.y,pdata.dbg3.z,pdata.dbg3.w,pdata.dbg4.x);}
#endif
let lambdaMax=gpsPointIntensity(opacity);var importance : f32;if (saturate) {importance=4.0*GPS_TWO_PI*sqrt(det)*lambdaMax*uniforms.params0.z;} else {importance=GPS_TWO_PI*sqrt(det)*gpsDilog(opacity)*uniforms.params0.z;}
let res=uniforms.resNearFar.xy;let halfExtent=sqrt(8.0*vec2f(a,cc));let rectMin=clamp(floor(vec2f(px,py)-halfExtent),vec2f(0.0),res);let rectMax=clamp(ceil(vec2f(px,py)+halfExtent),vec2f(0.0),res);let rectSize=rectMax-rectMin;let rectImportance=lambdaMax*rectSize.x*rectSize.y*uniforms.params0.z;let useRect=rectImportance<importance;let chosen=select(importance,rectImportance,useRect);if (chosen<1e-4) {return;}
let seed=gpsHash2(g,u32(uniforms.params0.w));let numPoints=gpsPoisson(gpsPcg(seed),chosen);if (numPoints==0u) {return;}
var s : GpsScreen;s.pmConicXY=vec4f(px,py,conic.x,conic.y);s.conicZChol=vec4f(conic.z,chol0,chol1,chol2);s.colorOp=vec4f(color,opacity);let dmin=uniforms.depthNorm.x;let dmax=uniforms.depthNorm.y;let dord=clamp((viewDepth-dmin)/max(dmax-dmin,1e-6),0.0,1.0);let flags=select(0u,GPS_FLAG_SATURATE,saturate) | select(0u,GPS_FLAG_SCREEN_RECT,useRect);let rmin=vec2u(rectMin);let rmax=vec2u(rectMax);let depthKey=select(u32(dord*f32(GPS_DEPTH_MAX_CODE)),bitcast<u32>(camspace.z),projectedDepth);s.depth=vec4u(depthKey,flags,rmin.x | (rmin.y<<16u),rmax.x | (rmax.y<<16u));gsData[g]=s;weights[g]=numPoints;}
`;s.ShadersStoreWGSL[V]||(s.ShadersStoreWGSL[V]=ln);var un=[z,ae];for(let e of un)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var dn={name:V,shader:ln},er=l({gpsResolveComputeShaderWGSL:()=>rr}),H=`gpsResolveComputeShader`,tr=`#include<gaussianPointSplatting>
struct GpsResolveParams {resolution : vec2f, 
outResolution : vec2f,
depthNorm : vec2f, 
colorMask : vec2f, 
upsample : vec4f, 
misc2 : vec4f, 
projZ : vec4f, 
inverseProjection : mat4x4f,
occlusion : vec4f, };@group(0) @binding(0) var<storage,read_write> accumBuffer : array<vec4f>;@group(0) @binding(1) var<uniform> params : GpsResolveParams;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<storage,read_write> accumDepth : array<f32>;@group(0) @binding(4) var<storage,read_write> hiZ : array<f32>; 
@group(0) @binding(5) var<storage,read_write> accumCount : array<u32>; 
const GPS_HIZ_FAR : f32=1e30; 
@compute @workgroup_size(8,8,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let res=vec2u(params.resolution); 
if (gid.x>=res.x || gid.y>=res.y) {return;}
let idx=gid.y*res.x+gid.x; 
let raw=atomicLoad(&imageBuffer[idx]);var hitColor=vec3f(0.0,0.0,0.0);var hit=0.0;var depth=1.0;var occlVz=GPS_HIZ_FAR;var viewZ=0.0;if (raw != GPS_DEPTH_CLEAR) {hitColor=gpsKeyColor(raw,u32(params.colorMask.x))*params.colorMask.y;hit=1.0;let dq=f32(raw>>16u)/f32(GPS_DEPTH_MAX_CODE);let vz=params.depthNorm.x+dq*(params.depthNorm.y-params.depthNorm.x);occlVz=vz+(params.depthNorm.y-params.depthNorm.x)/f32(GPS_DEPTH_MAX_CODE);depth=(params.projZ.x*vz+params.projZ.z)/(params.projZ.y*vz+params.projZ.w);if (params.misc2.w>0.5) {depth=select(vz,1.0-vz,params.misc2.z>0.5);let outputPixel=vec2f(gid.xy)*params.upsample.x+params.upsample.yz+0.5;let ndcXY=outputPixel/params.outResolution*2.0-1.0;let unprojected=params.inverseProjection*vec4f(ndcXY,depth,1.0);viewZ=unprojected.z/unprojected.w;}}
if (params.occlusion.x>0.5) {hiZ[idx]=occlVz;}
atomicStore(&imageBuffer[idx],GPS_DEPTH_CLEAR);let n=u32(params.upsample.x);let outRes=vec2u(params.outResolution);let gen=u32(params.upsample.w);let premult=hitColor*hit;if (params.misc2.y>0.5) {for (var dy=0u; dy<n; dy=dy+1u) {for (var dx=0u; dx<n; dx=dx+1u) {let ox2=gid.x*n+dx;let oy2=gid.y*n+dy;if (ox2<outRes.x && oy2<outRes.y) {let oi=oy2*outRes.x+ox2;var outputDepth=depth;var outputHit=hit;if (params.misc2.w>0.5 && hit>0.5) {let ndcXY=(vec2f(f32(ox2),f32(oy2))+0.5)/params.outResolution*2.0-1.0;let projected=gpsProjectedDepth(params.inverseProjection,ndcXY,viewZ);outputDepth=projected.x;outputHit=select(0.0,hit,projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0);}
accumBuffer[oi]=vec4f(hitColor*outputHit,outputHit);accumCount[oi]=(gen<<16u) | 1u;accumDepth[oi]=select(1.0,outputDepth,outputHit>0.5);}}}
return;}
let ox=select(0u,u32(params.upsample.y),n>1u);let oy=select(0u,u32(params.upsample.z),n>1u);let outX=gid.x*n+ox;let outY=gid.y*n+oy;if (outX>=outRes.x || outY>=outRes.y) {return;}
let outIdx=outY*outRes.x+outX;let packed=accumCount[outIdx];let count=select(0u,packed & 0xFFFFu,(packed>>16u)==gen);let t=select(1.0/(f32(count)+1.0),1.0,count==0u);let prev=accumBuffer[outIdx];let newRgb=mix(prev.rgb,premult,t);let newCov=mix(prev.w,hit,t);accumBuffer[outIdx]=vec4f(newRgb,newCov);accumCount[outIdx]=(gen<<16u) | min(count+1u,u32(params.misc2.x));if (hit>0.5) {accumDepth[outIdx]=depth;} else if (count==0u) {accumDepth[outIdx]=1.0;}}
`;s.ShadersStoreWGSL[H]||(s.ShadersStoreWGSL[H]=tr);var nr=[z];for(let e of nr)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var rr={name:H,shader:tr},U=`gaussianPointSplattingScan`,ir=`const GpsMaxPointCount : u32=0xFFFFFF00u;fn gpsSaturatingAdd(a : u32,b : u32)->u32 {let sum=a+b;return select(GpsMaxPointCount,sum,sum>=a && sum<=GpsMaxPointCount);}
var<workgroup> gpsScanTemp : array<u32,512>;fn gpsScanExclusive512(t : u32)->u32 {var offset=1u;for (var d=256u; d>0u; d=d>>1u) {workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],gpsScanTemp[ai]);}
offset=offset<<1u;}
var total=0u;if (t==0u) {total=gpsScanTemp[511];gpsScanTemp[511]=0u; }
for (var d=1u; d<512u; d=d<<1u) {offset=offset>>1u;workgroupBarrier();if (t<d) {let ai=offset*(2u*t+1u)-1u;let bi=offset*(2u*t+2u)-1u;let s=gpsScanTemp[ai];gpsScanTemp[ai]=gpsScanTemp[bi];gpsScanTemp[bi]=gpsSaturatingAdd(gpsScanTemp[bi],s);}}
workgroupBarrier();return total;}
`;s.IncludesShadersStoreWGSL[U]||(s.IncludesShadersStoreWGSL[U]=ir);var W={name:U,shader:ir},ar=l({gpsScanAddComputeShaderWGSL:()=>cr}),G=`gpsScanAddComputeShader`,or=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> cdf : array<u32>;@group(0) @binding(1) var<storage,read> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let i=gid.y*65535u*256u+gid.x;if (i>=arrayLength(&cdf)) {return;}
cdf[i]=gpsSaturatingAdd(cdf[i],blockSums[i/512u]);}
`;s.ShadersStoreWGSL[G]||(s.ShadersStoreWGSL[G]=or);var sr=[W];for(let e of sr)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var cr={name:G,shader:or},lr=l({gpsScanBlocksComputeShaderWGSL:()=>ei}),K=`gpsScanBlocksComputeShader`,ur=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read> weights : array<u32>;@group(0) @binding(1) var<storage,read_write> cdf : array<u32>;@group(0) @binding(2) var<storage,read_write> blockSums : array<u32>;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u,@builtin(workgroup_id) wid : vec3u) {let t=lid.x;let block=wid.y*65535u+wid.x;let base=block*512u;let n=arrayLength(&weights);let i0=base+2u*t;let i1=base+2u*t+1u;gpsScanTemp[2u*t]=select(0u,weights[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,weights[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {blockSums[block]=total;}
if (i0<n) {cdf[i0]=gpsScanTemp[2u*t];}
if (i1<n) {cdf[i1]=gpsScanTemp[2u*t+1u];}}
`;s.ShadersStoreWGSL[K]||(s.ShadersStoreWGSL[K]=ur);var dr=[W];for(let e of dr)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var ei={name:K,shader:ur},ti=l({gpsScanSumsComputeShaderWGSL:()=>ii}),q=`gpsScanSumsComputeShader`,ni=`#include<gaussianPointSplattingScan>
@group(0) @binding(0) var<storage,read_write> blockSums : array<u32>;@group(0) @binding(1) var<storage,read_write> pointCount : array<u32>;@group(0) @binding(2) var<storage,read_write> indirectArgs : array<u32>;var<workgroup> wgCarry : u32;var<workgroup> wgChunkTotal : u32;@compute @workgroup_size(256,1,1)
fn main(@builtin(local_invocation_id) lid : vec3u) {let t=lid.x;let n=arrayLength(&blockSums);if (t==0u) {wgCarry=0u;}
workgroupBarrier();var chunk=0u;loop {if (chunk>=n) {break;}
let i0=chunk+2u*t;let i1=chunk+2u*t+1u;gpsScanTemp[2u*t]=select(0u,blockSums[i0],i0<n);gpsScanTemp[2u*t+1u]=select(0u,blockSums[i1],i1<n);let total=gpsScanExclusive512(t);if (t==0u) {wgChunkTotal=total;}
workgroupBarrier();if (i0<n) {blockSums[i0]=gpsSaturatingAdd(gpsScanTemp[2u*t],wgCarry);}
if (i1<n) {blockSums[i1]=gpsSaturatingAdd(gpsScanTemp[2u*t+1u],wgCarry);}
workgroupBarrier();if (t==0u) {wgCarry=gpsSaturatingAdd(wgCarry,wgChunkTotal);}
workgroupBarrier();chunk=chunk+512u;}
if (t==0u) {let totalGroups=wgCarry/256u+select(0u,1u,(wgCarry % 256u) != 0u);let gx=min(totalGroups,65535u);let gy=totalGroups/65535u+select(0u,1u,(totalGroups % 65535u) != 0u);pointCount[0]=wgCarry; 
pointCount[1]=totalGroups; 
indirectArgs[0]=gx;indirectArgs[1]=gy;indirectArgs[2]=1u;}}
`;s.ShadersStoreWGSL[q]||(s.ShadersStoreWGSL[q]=ni);var ri=[W];for(let e of ri)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var ii={name:q,shader:ni},ai=l({gpsSplatComputeShaderWGSL:()=>ci}),J=`gpsSplatComputeShader`,oi=`#include<gaussianPointSplatting>
@group(0) @binding(0) var<storage,read> cdf : array<u32>;@group(0) @binding(1) var<storage,read> gsData : array<GpsScreen>;@group(0) @binding(2) var<storage,read_write> imageBuffer : array<atomic<u32>>;@group(0) @binding(3) var<uniform> uniforms : GpsUniforms;@group(0) @binding(4) var<storage,read> pointCount : array<u32>;@group(0) @binding(5) var<storage,read> partTable : array<u32>; 
fn gpsFindGaussian(p : u32,loInit : u32,hiInit : u32)->u32 {var lo=loInit;var hi=hiInit;loop {if (lo+1u>=hi) {break;}
let mid=(lo+hi)>>1u;if (cdf[mid]<=p) {lo=mid;} else {hi=mid;}}
return lo;}
@compute @workgroup_size(256,1,1)
fn main(@builtin(global_invocation_id) gid : vec3u) {let p=gid.y*65535u*256u+gid.x;let total=pointCount[0];if (p>=total) {return;}
let count=u32(uniforms.params0.x);let bucket=min(u32(max(f32(p)/f32(total)*f32(GPS_PARTITION_BUCKETS),0.0)),GPS_PARTITION_BUCKETS-1u);let loB=select(bucket-1u,0u,bucket==0u);let hiB=min(bucket+2u,GPS_PARTITION_BUCKETS);let g=gpsFindGaussian(p,partTable[loB],min(partTable[hiB]+1u,count));let s=gsData[g];let pixelMean=gpsGetPixelMean(s);let conic=gpsGetConic(s);let chol=gpsGetChol(s);let opacity=s.colorOp.w;let saturate=(s.depth.y & GPS_FLAG_SATURATE) != 0u;var st=gpsHash2(p,u32(uniforms.params0.w));st=gpsPcg(st);let u1=gpsUnit(st);st=gpsPcg(st);let u2=gpsUnit(st);var offset : vec2f;if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {let rectMin=vec2f(f32(s.depth.z & 0xFFFFu),f32(s.depth.z>>16u));let rectMax=vec2f(f32(s.depth.w & 0xFFFFu),f32(s.depth.w>>16u));offset=mix(rectMin,rectMax,vec2f(u1,u2))-pixelMean;} else {var z : vec2f;if (saturate) {let r=sqrt(u1)*2.8284271; 
let ang=GPS_TWO_PI*u2;z=vec2f(r*cos(ang),r*sin(ang));} else {z=gpsCorrectedBoxMuller(u1,u2,opacity);}
offset=vec2f(chol.x*z.x,chol.y*z.x+chol.z*z.y);}
let mahalanobis2=conic.x*offset.x*offset.x+2.0*conic.y*offset.x*offset.y+conic.z*offset.y*offset.y;if (mahalanobis2>8.0) {return;}
let pixel=floor(pixelMean+offset);let x=i32(pixel.x);let y=i32(pixel.y);let res=vec2i(vec2u(uniforms.resNearFar.xy));if (x<0 || y<0 || x>=res.x || y>=res.y) {return;}
let alpha=select(opacity*exp(-0.5*mahalanobis2),opacity,saturate);if (alpha<0.00392) { 
return;}
if ((s.depth.y & GPS_FLAG_SCREEN_RECT) != 0u) {st=gpsPcg(st);if (gpsUnit(st)*gpsPointIntensity(opacity)>=gpsPointIntensity(alpha)) {return;}}
st=gpsPcg(st);let dr=gpsUnit(st)-0.5;st=gpsPcg(st);let dg=gpsUnit(st)-0.5;st=gpsPcg(st);let db=gpsUnit(st)-0.5;let dithered=s.colorOp.rgb/uniforms.projectedDepth.z+vec3f(dr/31.0,dg/63.0,db/31.0);var depthKey=s.depth.x;if ((u32(uniforms.misc.w) & 2u) != 0u) {let ndcXY=((pixel+0.5-uniforms.pixelMap.zw)/uniforms.pixelMap.xy)*2.0-1.0;let projected=gpsProjectedDepth(uniforms.inverseProjection,ndcXY,bitcast<f32>(s.depth.x));if (!(projected.x>=0.0 && projected.x<=1.0 && projected.y>0.0)) {return;}
let ordered=select(projected.x,1.0-projected.x,(u32(uniforms.misc.w) & 4u) != 0u);let normalized=clamp((ordered-uniforms.projectedDepth.x)/max(uniforms.projectedDepth.y-uniforms.projectedDepth.x,1e-6),0.0,1.0);depthKey=u32(normalized*f32(GPS_DEPTH_MAX_CODE));}
let key=gpsPackKey(depthKey,gpsPackRGB565(dithered) ^ u32(uniforms.misc.z));let idx=u32(y)*u32(res.x)+u32(x);if (atomicLoad(&imageBuffer[idx])<=key) {return;}
atomicMin(&imageBuffer[idx],key);}
`;s.ShadersStoreWGSL[J]||(s.ShadersStoreWGSL[J]=oi);var si=[z];for(let e of si)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var ci={name:J,shader:oi};O();var li=256,ui=512,Y=65535,di=0xffffffff;function X(e){let t=e.m;return t[2]!==0||t[6]!==0||t[3]!==0||t[7]!==0}function ea(e){return e<1?0:Math.ceil((e===1?3:e===2?8:e===3?15:24)*3/4)*4}var ta=class{_getMaxStorageBufferSize(){let e=0x8000000,t=this._engine.currentLimits;return t?Math.min(t.maxStorageBufferBindingSize||e,t.maxBufferSize||e):e}supportsWorkload(e,t,n,r){let i=this._getMaxStorageBufferSize();return e*Math.max(64,ea(t))<=i&&n*r*4*Float32Array.BYTES_PER_ELEMENT<=i}constructor(e){this._preprocessShDegree=-1,this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._shDegree=0,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0,this.pointScale=1,this.kernelSize=.3,this.minPixelSize=0,this.rightHandedSystem=!1,this.debugActive=0,this.isOrthographic=!1,this.compensation=!1,this.occlusionCulling=!1,this._imageBuffer=null,this._accumBuffer=null,this._accumDepth=null,this._accumCount=null,this._hiZ=null,this._hiZLevels=[],this._hiZBuildParams=[],this._boundHiZParams=null,this._width=0,this._height=0,this._outWidth=0,this._outHeight=0,this._upsampleN=1,this._jitterX=0,this._jitterY=0,this._view=null,this._viewProjection=null,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1,this._reverseDepth=!1,this._projectedDepthSpan=new Float32Array([0,1]),this._near=.1,this._far=1e3,this._focalX=1e3,this._focalY=1e3,this._camX=0,this._camY=0,this._camZ=0,this._viewZMin=.1,this._viewZMax=1e3,this._projZ=new Float32Array([0,1,0,0]),this._frameIndex=0,this._parts=null,this._partBuffers=[],this._partUseFrames=[],this._partSlot=0,this._partCount=0,this._prevPartData=new Float32Array,this._accumGeneration=0,this._lastRenderedGeneration=-1,this._prevVp=new Float32Array(16),this._hasPrevVp=!1,this.maxAccumFrames=255,this._engine=e,this._preprocessBindings={means:{group:0,binding:0},colorOpacity:{group:0,binding:1},weights:{group:0,binding:2},gsData:{group:0,binding:3},uniforms:{group:0,binding:4},cov3d:{group:0,binding:5},sh:{group:0,binding:6},parts:{group:0,binding:7},hiZ:{group:0,binding:8}},this._scanBlocksCs=new T(`gpsScanBlocks`,e,`gpsScanBlocks`,{bindingsMapping:{weights:{group:0,binding:0},cdf:{group:0,binding:1},blockSums:{group:0,binding:2}}}),this._scanSumsCs=new T(`gpsScanSums`,e,`gpsScanSums`,{bindingsMapping:{blockSums:{group:0,binding:0},pointCount:{group:0,binding:1},indirectArgs:{group:0,binding:2}}}),this._scanAddCs=new T(`gpsScanAdd`,e,`gpsScanAdd`,{bindingsMapping:{cdf:{group:0,binding:0},blockSums:{group:0,binding:1}}}),this._partitionCs=new T(`gpsPartition`,e,`gpsPartition`,{bindingsMapping:{cdf:{group:0,binding:0},pointCount:{group:0,binding:1},partTable:{group:0,binding:2}}}),this._hiZBuildCs=new T(`gpsHiZBuild`,e,`gpsHiZBuild`,{bindingsMapping:{hiZ:{group:0,binding:0},params:{group:0,binding:1}}});let t={cdf:{group:0,binding:0},gsData:{group:0,binding:1},imageBuffer:{group:0,binding:2},uniforms:{group:0,binding:3},pointCount:{group:0,binding:4},partTable:{group:0,binding:5}};this._splatCs=new T(`gpsSplat`,e,`gpsSplat`,{bindingsMapping:t});let n={accumBuffer:{group:0,binding:0},params:{group:0,binding:1},imageBuffer:{group:0,binding:2},accumDepth:{group:0,binding:3},hiZ:{group:0,binding:4},accumCount:{group:0,binding:5}};this._resolveCs=new T(`gpsResolve`,e,`gpsResolve`,{bindingsMapping:n}),this._uniforms=new u(e),this._uniforms.addUniform(`view`,16),this._uniforms.addUniform(`viewProjection`,16),this._uniforms.addUniform(`resNearFar`,4),this._uniforms.addUniform(`params0`,4),this._uniforms.addUniform(`focal`,4),this._uniforms.addUniform(`camPosDeg`,4),this._uniforms.addUniform(`depthNorm`,4),this._uniforms.addUniform(`hiZInfo`,4),this._uniforms.addUniform(`misc`,4),this._uniforms.addUniform(`pixelMap`,4),this._uniforms.addUniform(`projection`,16),this._uniforms.addUniform(`inverseProjection`,16),this._uniforms.addUniform(`projectedDepth`,4),this._resolveParams=new u(e),this._resolveParams.addUniform(`resolution`,2),this._resolveParams.addUniform(`outResolution`,2),this._resolveParams.addUniform(`depthNorm`,2),this._resolveParams.addUniform(`colorMask`,2),this._resolveParams.addUniform(`upsample`,4),this._resolveParams.addUniform(`misc2`,4),this._resolveParams.addUniform(`projZ`,4),this._resolveParams.addUniform(`inverseProjection`,16),this._resolveParams.addUniform(`occlusion`,4),this._pointCount=new P(e,4*Uint32Array.BYTES_PER_ELEMENT),this._indirectArgs=new P(e,3*Uint32Array.BYTES_PER_ELEMENT,98),this._partition=new P(e,65537*Uint32Array.BYTES_PER_ELEMENT),this._createPreprocessCs(0),this._splatCs.setUniformBuffer(`uniforms`,this._uniforms),this._resolveCs.setUniformBuffer(`params`,this._resolveParams),this._scanSumsCs.setStorageBuffer(`pointCount`,this._pointCount),this._scanSumsCs.setStorageBuffer(`indirectArgs`,this._indirectArgs),this._partitionCs.setStorageBuffer(`pointCount`,this._pointCount),this._partitionCs.setStorageBuffer(`partTable`,this._partition),this._splatCs.setStorageBuffer(`pointCount`,this._pointCount),this._splatCs.setStorageBuffer(`partTable`,this._partition)}_createPreprocessCs(e){this._preprocessShDegree=e;let t={...this._preprocessBindings};e<=0&&delete t.sh,this._preprocessCs=new T(`gpsPreprocess`,this._engine,`gpsPreprocess`,{bindingsMapping:t,defines:[`#define SH_DEGREE `+e]}),this._preprocessCs.setUniformBuffer(`uniforms`,this._uniforms),this._parts&&this._preprocessCs.setStorageBuffer(`parts`,this._parts),this._hiZ&&this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ)}get accumBuffer(){return this._accumBuffer}get accumDepthBuffer(){return this._accumDepth}get renderedFrameCount(){return this._frameIndex}get accumulationVersion(){return this._accumGeneration}get pixelCycleLength(){return this._upsampleN*this._upsampleN}async readPointCountAsync(){let e=await this._pointCount.read(0,Uint32Array.BYTES_PER_ELEMENT);return new Uint32Array(e.buffer,e.byteOffset,1)[0]}get width(){return this._width}get height(){return this._height}get outputWidth(){return this._outWidth}get outputHeight(){return this._outHeight}get gaussianCount(){return this._gaussianCount}isReady(){return this._preprocessCs.isReady()&&this._scanBlocksCs.isReady()&&this._scanSumsCs.isReady()&&this._scanAddCs.isReady()&&this._partitionCs.isReady()&&this._splatCs.isReady()&&this._resolveCs.isReady()&&(!this.occlusionCulling||this._hiZBuildCs.isReady())}updateSplats(e,t,n,r,i,a){if(this._disposeGaussianBuffers(),this._gaussianCount=a,this._shDegree=r?i:0,this._shDegree!==this._preprocessShDegree&&this._createPreprocessCs(this._shDegree),a===0)return;this._numBlocks=Math.ceil(a/ui);let o=this._engine;this._means=new P(o,a*4*Float32Array.BYTES_PER_ELEMENT),this._means.update(e),this._cov3d=new P(o,a*4*Uint32Array.BYTES_PER_ELEMENT),this._cov3d.update(t),r&&this._shDegree>0?(this._sh=new P(o,r.byteLength),this._sh.update(r)):this._sh=new P(o,Float32Array.BYTES_PER_ELEMENT),this._colorOpacity=new P(o,a*Uint32Array.BYTES_PER_ELEMENT),this._colorOpacity.update(n),this._weights=new P(o,a*Uint32Array.BYTES_PER_ELEMENT),this._cdf=new P(o,a*Uint32Array.BYTES_PER_ELEMENT),this._blockSums=new P(o,this._numBlocks*Uint32Array.BYTES_PER_ELEMENT),this._gsData=new P(o,a*64),this._preprocessCs.setStorageBuffer(`means`,this._means),this._preprocessCs.setStorageBuffer(`colorOpacity`,this._colorOpacity),this._preprocessCs.setStorageBuffer(`weights`,this._weights),this._preprocessCs.setStorageBuffer(`gsData`,this._gsData),this._preprocessCs.setStorageBuffer(`cov3d`,this._cov3d),this._shDegree>0&&this._preprocessCs.setStorageBuffer(`sh`,this._sh),this._scanBlocksCs.setStorageBuffer(`weights`,this._weights),this._scanBlocksCs.setStorageBuffer(`cdf`,this._cdf),this._scanBlocksCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanSumsCs.setStorageBuffer(`blockSums`,this._blockSums),this._scanAddCs.setStorageBuffer(`cdf`,this._cdf),this._scanAddCs.setStorageBuffer(`blockSums`,this._blockSums),this._partitionCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`cdf`,this._cdf),this._splatCs.setStorageBuffer(`gsData`,this._gsData),this.resetAccumulation()}resetAccumulation(){this._accumGeneration=this._accumGeneration+1&65535}setCamera(e,t,n,r,i,a,o,s,c,l,u){this._view=e,this._viewProjection=t,this._near=n,this._far=r,this._focalX=i,this._focalY=a,this._camX=o,this._camY=s,this._camZ=c,this._viewZMin=l,this._viewZMax=u}setProjectionZ(e,t,n,r){this._projZ[0]=e,this._projZ[1]=t,this._projZ[2]=n,this._projZ[3]=r,this._projection=null,this._inverseProjection=null,this._projectedDepth=!1}setProjectionMatrix(e,t,n=!1){let r=e.m;this.setProjectionZ(r[10],r[11],r[14],r[15]),this._projection=e,this._inverseProjection=t,this._projectedDepth=X(e),this._reverseDepth=n}_getProjectedDepthSpan(e=1,t=1){let n=this._inverseProjection.m,r=this.rightHandedSystem?-1:1,i=r*this._viewZMin,a=r*this._viewZMax;if((n[10]-i*n[11])*(n[10]-a*n[11])<=0)return this._projectedDepthSpan[0]=0,this._projectedDepthSpan[1]=1,this._projectedDepthSpan;let o=1,s=0;for(let r=0;r<8;r++){let c=r&1?e:-1,l=r&2?t:-1,u=r&4?a:i,d=(u*(n[3]*c+n[7]*l+n[15])-(n[2]*c+n[6]*l+n[14]))/(n[10]-u*n[11]),f=Math.max(0,Math.min(1,this._reverseDepth?1-d:d));o=Math.min(o,f),s=Math.max(s,f)}return this._projectedDepthSpan[0]=o,this._projectedDepthSpan[1]=Math.max(o+1e-6,s),this._projectedDepthSpan}_matchesPartData(e,t){let n=t*40;if(!this._parts||this._partCount!==t||this._prevPartData.length!==n)return!1;for(let t=0;t<n;t++)if(this._prevPartData[t]!==e[t])return!1;return!0}setPartData(e,t){let n=this._engine,r=t*40,i=!this._matchesPartData(e,t);this._partCount!==t&&(this._disposePartBuffers(),this._partCount=t);let a=n.frameId;if(!i)this._parts&&(this._partUseFrames[this._partSlot]=a);else{if(this._prevPartData.length!==r&&(this._prevPartData=new Float32Array(r)),this._prevPartData.set(e),this.resetAccumulation(),!this._parts||this._partUseFrames[this._partSlot]===a){let e=0;for(;e<this._partBuffers.length&&this._partUseFrames[e]===a;)e++;e===this._partBuffers.length&&(this._partBuffers.push(new P(n,r*Float32Array.BYTES_PER_ELEMENT)),this._partUseFrames.push(-1)),this._partSlot=e,this._parts=this._partBuffers[e],this._preprocessCs.setStorageBuffer(`parts`,this._parts)}this._partUseFrames[this._partSlot]=a,this._parts.update(e)}}_disposePartBuffers(){for(let e of this._partBuffers)e.dispose();this._partBuffers.length=0,this._partUseFrames.length=0,this._partSlot=0,this._parts=null}_ensurePixelBuffers(e,t,n,r){let i=this._engine,a=e!==this._width||t!==this._height||!this._imageBuffer,o=n!==this._outWidth||r!==this._outHeight||!this._accumBuffer;if(a){this._width=e,this._height=t;let n=e*t;this._imageBuffer?.dispose(),this._imageBuffer=new P(i,n*Uint32Array.BYTES_PER_ELEMENT);let r=new Uint32Array(n);r.fill(di),this._imageBuffer.update(r),this._splatCs.setStorageBuffer(`imageBuffer`,this._imageBuffer),this._resolveCs.setStorageBuffer(`imageBuffer`,this._imageBuffer)}if(!this._hiZ||this.occlusionCulling!==this._hiZLevels.length>0||this.occlusionCulling&&a){this._hiZLevels=[];let n=1;if(this.occlusionCulling){n=0;let r=Math.floor(Math.log2(Math.max(e,t)))+1;for(let i=0;i<r;i++){let r=Math.max(1,e>>i),a=Math.max(1,t>>i);this._hiZLevels.push({offset:n,w:r,h:a}),n+=r*a}}this._hiZ?.dispose(),this._hiZ=new P(i,n*Float32Array.BYTES_PER_ELEMENT),this._hiZ.update(new Float32Array(n).fill(1e30)),this._preprocessCs.setStorageBuffer(`hiZ`,this._hiZ),this._resolveCs.setStorageBuffer(`hiZ`,this._hiZ),this._hiZBuildCs.setStorageBuffer(`hiZ`,this._hiZ);for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null;for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e-1],n=this._hiZLevels[e],r=new u(i);r.addUniform(`src`,4),r.addUniform(`dst`,4),r.updateUInt4(`src`,t.offset,t.w,t.h,0),r.updateUInt4(`dst`,n.offset,n.w,n.h,0),r.update(),this._hiZBuildParams.push(r)}}if(o){this._outWidth=n,this._outHeight=r;let e=n*r;this._accumBuffer?.dispose(),this._accumBuffer=new P(i,e*4*Float32Array.BYTES_PER_ELEMENT),this._accumDepth?.dispose(),this._accumDepth=new P(i,e*Float32Array.BYTES_PER_ELEMENT),this._accumCount?.dispose(),this._accumCount=new P(i,e*Uint32Array.BYTES_PER_ELEMENT),this._resolveCs.setStorageBuffer(`accumBuffer`,this._accumBuffer),this._resolveCs.setStorageBuffer(`accumDepth`,this._accumDepth),this._resolveCs.setStorageBuffer(`accumCount`,this._accumCount),this.resetAccumulation()}}renderToBuffer(e,t,n=e,r=t,i=1,a=0,o=0){if(e<=0||t<=0||n<=0||r<=0||(this._upsampleN=Math.max(1,Math.round(i)),this._jitterX=a,this._jitterY=o,this._ensurePixelBuffers(e,t,n,r),this._gaussianCount===0||!this._parts||!this._view||!this._viewProjection||!this.isReady()))return!1;let s=this._viewProjection.m,c=!this._hasPrevVp;for(let e=0;e<16;e++)if(Math.abs(s[e]-this._prevVp[e])>1e-5){c=!0;break}c&&(this.resetAccumulation(),this._prevVp.set(s),this._hasPrevVp=!0);let l=this._accumGeneration!==this._lastRenderedGeneration;this._lastRenderedGeneration=this._accumGeneration;let u=this._upsampleN,d=(u/2-this._jitterX-.5)/u,f=(u/2-this._jitterY-.5)/u,p=Math.imul(this._frameIndex+1,0x9e3779b1)>>>16&65535,m=this._shDegree>0?8:1;this._uniforms.updateMatrix(`view`,this._view),this._uniforms.updateMatrix(`viewProjection`,this._viewProjection),this._uniforms.updateFloat4(`resNearFar`,e,t,this._near,this._far),this._uniforms.updateFloat4(`params0`,this._gaussianCount,this.kernelSize*.25/(u*u),this.pointScale,this._frameIndex%65536),this._uniforms.updateFloat4(`focal`,this._focalX,this._focalY,+!!this.rightHandedSystem,+!!this.isOrthographic),this._uniforms.updateFloat4(`camPosDeg`,this._camX,this._camY,this._camZ,this._shDegree),this._uniforms.updateFloat4(`depthNorm`,this._viewZMin,this._viewZMax,this.debugActive,+!!this.compensation),this._uniforms.updateFloat4(`hiZInfo`,e,t,this._hiZLevels.length,this.occlusionCulling&&!l?1:0);let h=+!!this._projection|(this._projectedDepth?2:0)|(this._reverseDepth?4:0),g=this._projectedDepth?this._getProjectedDepthSpan(Math.max(1,2*e*u/this._outWidth-1),Math.max(1,2*t*u/this._outHeight-1)):null;this._uniforms.updateFloat4(`misc`,u,this.minPixelSize,p,h),this._uniforms.updateFloat4(`pixelMap`,this._outWidth/u,this._outHeight/u,d,f),this._projection&&this._inverseProjection&&(this._uniforms.updateMatrix(`projection`,this._projection),this._uniforms.updateMatrix(`inverseProjection`,this._inverseProjection)),this._uniforms.updateFloat4(`projectedDepth`,g?.[0]??0,g?.[1]??1,m,0),this._uniforms.update(),this._resolveParams.updateFloat2(`resolution`,e,t),this._resolveParams.updateFloat2(`outResolution`,this._outWidth,this._outHeight),this._resolveParams.updateFloat2(`depthNorm`,g?.[0]??this._viewZMin,g?.[1]??this._viewZMax),this._resolveParams.updateFloat2(`colorMask`,p,m),this._resolveParams.updateFloat4(`upsample`,u,this._jitterX,this._jitterY,this._accumGeneration),this._resolveParams.updateFloat4(`misc2`,Math.max(1,Math.min(65535,Math.floor(this.maxAccumFrames))),+!!l,+!!this._reverseDepth,+!!this._projectedDepth);let _=this.rightHandedSystem?-1:1;this._resolveParams.updateFloat4(`projZ`,this._projZ[0]*_,this._projZ[1]*_,this._projZ[2],this._projZ[3]),this._inverseProjection&&this._resolveParams.updateMatrix(`inverseProjection`,this._inverseProjection),this._resolveParams.updateFloat4(`occlusion`,+!!this.occlusionCulling,0,0,0),this._resolveParams.update();let v=Math.ceil(this._gaussianCount/li);if(this._partUseFrames[this._partSlot]=this._engine.frameId,this._preprocessCs.dispatch(Math.min(v,Y),Math.ceil(v/Y),1),this._scanBlocksCs.dispatch(Math.min(this._numBlocks,Y),Math.ceil(this._numBlocks/Y),1),this._scanSumsCs.dispatch(1,1,1),this._scanAddCs.dispatch(Math.min(v,Y),Math.ceil(v/Y),1),this._partitionCs.dispatch(Math.ceil(65537/li),1,1),this._splatCs.dispatchIndirect(this._indirectArgs),this._resolveCs.dispatch(Math.ceil(e/8),Math.ceil(t/8),1),this.occlusionCulling)for(let e=1;e<this._hiZLevels.length;e++){let t=this._hiZLevels[e],n=this._hiZBuildParams[e-1];n!==this._boundHiZParams&&(this._hiZBuildCs.setUniformBuffer(`params`,n),this._boundHiZParams=n),this._hiZBuildCs.dispatch(Math.ceil(t.w/8),Math.ceil(t.h/8),1)}return this._frameIndex++,!0}_disposeGaussianBuffers(){this._means?.dispose(),this._colorOpacity?.dispose(),this._cov3d?.dispose(),this._sh?.dispose(),this._weights?.dispose(),this._gsData?.dispose(),this._cdf?.dispose(),this._blockSums?.dispose(),this._means=null,this._colorOpacity=null,this._cov3d=null,this._sh=null,this._weights=null,this._gsData=null,this._cdf=null,this._blockSums=null,this._gaussianCount=0,this._numBlocks=0}dispose(){this._disposeGaussianBuffers(),this._imageBuffer?.dispose(),this._accumBuffer?.dispose(),this._accumDepth?.dispose(),this._accumCount?.dispose(),this._accumDepth=null,this._imageBuffer=null,this._accumBuffer=null,this._accumCount=null,this._hiZ?.dispose(),this._hiZ=null,this._hiZLevels=[];for(let e of this._hiZBuildParams)e.dispose();this._hiZBuildParams=[],this._boundHiZParams=null,this._disposePartBuffers(),this._partCount=0,this._pointCount.dispose(),this._indirectArgs.dispose(),this._partition.dispose(),this._uniforms.dispose(),this._resolveParams.dispose(),this._width=0,this._height=0,this._outWidth=0,this._outHeight=0}},na=class extends h{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingBlit`},{attributes:[`position`],uniforms:[`resolution`,`projZ`,`inverseProjection`,`useInverseProjection`,`logarithmicDepthConstant`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!0}),this._resolution=new p,this._projZ=new y,this.backFaceCulling=!1,this.alphaMode=7,this.setFloat(`logarithmicDepthConstant`,0),this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setLogarithmicDepthConstant(e){this.setFloat(`logarithmicDepthConstant`,e)}},ra=class extends h{constructor(e,t){super(e,t,{vertex:`gaussianPointSplattingBlit`,fragment:`gaussianPointSplattingDepthBlit`},{attributes:[`position`],uniforms:[`resolution`,`depthValues`,`projZ`,`inverseProjection`,`useInverseProjection`,`reverseDepth`],storageBuffers:[`accumBuffer`,`accumDepth`],shaderLanguage:1,needAlphaBlending:!1}),this._resolution=new p,this._projZ=new y,this._depthValues=new p,this.backFaceCulling=!1,this.alphaMode=0,this.forceDepthWrite=!0,this.setFloat(`useInverseProjection`,0)}setAccumBuffer(e){this.setStorageBuffer(`accumBuffer`,e)}setAccumDepthBuffer(e){this.setStorageBuffer(`accumDepth`,e)}setResolution(e,t){this.setVector2(`resolution`,this._resolution.set(e,t))}setProjectionZ(e,t,n,r){this.setVector4(`projZ`,this._projZ.set(e,t,n,r)),this.setFloat(`useInverseProjection`,0)}setInverseProjection(e){this.setMatrix(`inverseProjection`,e),this.setFloat(`useInverseProjection`,1)}setDepthValues(e,t){this.setVector2(`depthValues`,this._depthValues.set(e,t))}setReverseDepth(e){this.setFloat(`reverseDepth`,+!!e)}},ia=class extends S{constructor(){super(...arguments),this.GS_DBG_ENABLED=!1,this.GS_DBG_CLIP=0,this.GS_DBG_CULL_OPACITY=0,this.GS_DBG_CULL_SIZE=0,this.GS_DBG_OPACITY_SCALE=0,this.GS_DBG_OPACITY_SATURATE=0,this.GS_DBG_SH_DC=1,this.GS_DBG_SH_ORDER1=1,this.GS_DBG_SH_ORDER2=1,this.GS_DBG_SH_ORDER3=1,this.GS_DBG_SH_ORDER4=1}},Z=10,Q=class extends b{constructor(e){super(e,`GaussianSplattingDebug`,200,new ia,!0,!0),this._clippingBox=null,this._opacityCulling=null,this._sizeCulling=null,this._opacityScale=1,this._opacitySaturate=!1,this._shDc=!0,this._shOrder1=!0,this._shOrder2=!0,this._shOrder3=!0,this._shOrder4=!0,this._partCount=0,this._partClippingBoxes=[],this._partOpacityCullings=[],this._partSizeCullings=[],this._partOpacityScales=[],this._partOpacitySaturates=[],this._partShDcs=[],this._partShOrder1s=[],this._partShOrder2s=[],this._partShOrder3s=[],this._partShOrder4s=[],this._dbgPartDataTexture=null,this._partOpacityRangeScales=[],this._textureDirty=!1,this._maxPartCount=0,this._resolvedPartData=null,this._mutableValuesSnapshot=null,this._partArrays=[this._partClippingBoxes,this._partOpacityCullings,this._partSizeCullings,this._partOpacityScales,this._partOpacitySaturates,this._partShDcs,this._partShOrder1s,this._partShOrder2s,this._partShOrder3s,this._partShOrder4s]}get isDebugActive(){return this._isAnyFeatureActive()}getResolvedPartData(e,t,n){this._maxPartCount||=k(t),this._syncPartOpacityRangeScales(n??null,e);let r=this._refreshMutableValuesSnapshot(e);return(!this._resolvedPartData||this._resolvedPartData.partCount!==e||r)&&(this._resolvedPartData={partCount:e,data:this._buildTextureData(e),maxPartCount:this._maxPartCount}),this._resolvedPartData}_refreshMutableValuesSnapshot(e){let t=e+1,n=this._mutableValuesSnapshot,r=!1;n&&n.length===t*Z||(n=new Float64Array(t*Z),this._mutableValuesSnapshot=n,r=!0);for(let i=0;i<t;i++){let t=i*Z,a=i<e?this._partClippingBoxes[i]??this._clippingBox:this._clippingBox;this._diffMutableValue(n,t,a?a.min.x:0)&&(r=!0),this._diffMutableValue(n,t+1,a?a.min.y:0)&&(r=!0),this._diffMutableValue(n,t+2,a?a.min.z:0)&&(r=!0),this._diffMutableValue(n,t+3,a?a.max.x:0)&&(r=!0),this._diffMutableValue(n,t+4,a?a.max.y:0)&&(r=!0),this._diffMutableValue(n,t+5,a?a.max.z:0)&&(r=!0);let o=i<e?this._partOpacityCullings[i]??this._opacityCulling:this._opacityCulling;this._diffMutableValue(n,t+6,o?o.min:0)&&(r=!0),this._diffMutableValue(n,t+7,o?o.max:0)&&(r=!0);let s=i<e?this._partSizeCullings[i]??this._sizeCulling:this._sizeCulling;this._diffMutableValue(n,t+8,s?s.min:0)&&(r=!0),this._diffMutableValue(n,t+9,s?s.max:0)&&(r=!0)}return r}_diffMutableValue(e,t,n){return e[t]!==n&&(e[t]=n,!0)}_isAnyFeatureActive(){return this._clippingBox!==null||this._opacityCulling!==null||this._sizeCulling!==null||this._opacityScale!==1||this._opacitySaturate||!this._shDc||!this._shOrder1||!this._shOrder2||!this._shOrder3||!this._shOrder4||this._partClippingBoxes.some(e=>e!==null)||this._partOpacityCullings.some(e=>e!==null)||this._partSizeCullings.some(e=>e!==null)||this._partOpacityScales.some(e=>e!==null)||this._partOpacitySaturates.some(e=>e!==null)||this._partShDcs.some(e=>e!==null)||this._partShOrder1s.some(e=>e!==null)||this._partShOrder2s.some(e=>e!==null)||this._partShOrder3s.some(e=>e!==null)||this._partShOrder4s.some(e=>e!==null)}_markDirty(){this.markAllDefinesAsDirty(),this._textureDirty=!0,this._resolvedPartData=null}get partCount(){return this._partCount}set partCount(e){this._partCount!==e&&(this._partCount=e,this._markDirty())}setPartOptions(e,t){this._partCount===0?n.Error(`GaussianSplattingDebugMaterialPlugin.setPartOptions: called on a non-compound mesh. partCount is 0.`):(t.clippingBox!==void 0&&(this._partClippingBoxes[e]=t.clippingBox),t.opacityCulling!==void 0&&(this._partOpacityCullings[e]=t.opacityCulling),t.sizeCulling!==void 0&&(this._partSizeCullings[e]=t.sizeCulling),t.opacityScale!==void 0&&(this._partOpacityScales[e]=t.opacityScale),t.opacitySaturate!==void 0&&(this._partOpacitySaturates[e]=t.opacitySaturate),t.shDc!==void 0&&(this._partShDcs[e]=t.shDc),t.shOrder1!==void 0&&(this._partShOrder1s[e]=t.shOrder1),t.shOrder2!==void 0&&(this._partShOrder2s[e]=t.shOrder2),t.shOrder3!==void 0&&(this._partShOrder3s[e]=t.shOrder3),t.shOrder4!==void 0&&(this._partShOrder4s[e]=t.shOrder4),this._markDirty())}clearPartOptions(e){this._partClippingBoxes[e]=null,this._partOpacityCullings[e]=null,this._partSizeCullings[e]=null,this._partOpacityScales[e]=null,this._partOpacitySaturates[e]=null,this._partShDcs[e]=null,this._partShOrder1s[e]=null,this._partShOrder2s[e]=null,this._partShOrder3s[e]=null,this._partShOrder4s[e]=null,this._markDirty()}shiftPartOptions(e){for(let t of this._partArrays)e<t.length&&t.splice(e,1);this._markDirty()}get clippingBox(){return this._clippingBox}set clippingBox(e){this._clippingBox=e,this._markDirty()}get opacityCulling(){return this._opacityCulling}set opacityCulling(e){this._opacityCulling=e,this._markDirty()}get sizeCulling(){return this._sizeCulling}set sizeCulling(e){this._sizeCulling=e,this._markDirty()}get opacityScale(){return this._opacityScale}set opacityScale(e){this._opacityScale=e,this._markDirty()}get opacitySaturate(){return this._opacitySaturate}set opacitySaturate(e){this._opacitySaturate=e,this._markDirty()}get shDc(){return this._shDc}set shDc(e){this._shDc=e,this._markDirty()}get shOrder1(){return this._shOrder1}set shOrder1(e){this._shOrder1=e,this._markDirty()}get shOrder2(){return this._shOrder2}set shOrder2(e){this._shOrder2=e,this._markDirty()}get shOrder3(){return this._shOrder3}set shOrder3(e){this._shOrder3=e,this._markDirty()}get shOrder4(){return this._shOrder4}set shOrder4(e){this._shOrder4=e,this._markDirty()}getSamplers(e){e.push(`dbgPartData`)}getClassName(){return`GaussianSplattingDebugMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}prepareDefines(e){e.GS_DBG_ENABLED=this._isAnyFeatureActive(),e.GS_DBG_CLIP=this._clippingBox!==null||this._partClippingBoxes.some(e=>e!==null)?1:0,e.GS_DBG_CULL_OPACITY=this._opacityCulling!==null||this._partOpacityCullings.some(e=>e!==null)?1:0,e.GS_DBG_CULL_SIZE=this._sizeCulling!==null||this._partSizeCullings.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SCALE=this._opacityScale!==1||this._partOpacityScales.some(e=>e!==null)?1:0,e.GS_DBG_OPACITY_SATURATE=this._opacitySaturate||this._partOpacitySaturates.some(e=>e!==null)?1:0,e.GS_DBG_SH_DC=!this._shDc||this._partShDcs.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER1=!this._shOrder1||this._partShOrder1s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER2=!this._shOrder2||this._partShOrder2s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER3=!this._shOrder3||this._partShOrder3s.some(e=>e!==null)?0:1,e.GS_DBG_SH_ORDER4=!this._shOrder4||this._partShOrder4s.some(e=>e!==null)?0:1}getCustomCode(e,t=0){return t===1?this._getCustomCodeWGSL(e):this._getCustomCodeGLSL(e)}_getCustomCodeGLSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform vec3 dbgClipMin;
uniform vec3 dbgClipMax;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform float dbgMinOpacity;
uniform float dbgMaxOpacity;
 uniform float dbgSplatOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform float dbgMinSize;
uniform float dbgMaxSize;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform float dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${N(0)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < dbgClipMin.x || worldPos.x > dbgClipMax.x ||
        worldPos.y < dbgClipMin.y || worldPos.y > dbgClipMax.y ||
        worldPos.z < dbgClipMin.z || worldPos.z > dbgClipMax.z) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * dbgSplatOpacityScale < dbgMinOpacity || splat.color.w * dbgSplatOpacityScale > dbgMaxOpacity) {
        scale = vec2(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
        float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
        float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        float _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < dbgMinSize || _sz > dbgMaxSize) {
            scale = vec2(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vColor.w *= dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        int _pIdx = int(splat.partIndex);
        vPartIndex = float(splat.partIndex);
        vec4 _row0 = texelFetch(dbgPartData, ivec2(_pIdx, 0), 0);
        vec4 _row1 = texelFetch(dbgPartData, ivec2(_pIdx, 1), 0);
        vec4 _row2 = texelFetch(dbgPartData, ivec2(_pIdx, 2), 0);
        vec3 _clipMin = _row0.xyz;
        vec3 _clipMax = vec3(_row0.w, _row1.xy);
        float _minOp = _row1.z;
        float _maxOp = _row1.w;
        float _minSz = _row2.x;
        float _maxSz = _row2.y;
        float _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            float _d0 = splat.covA.x; float _d1 = splat.covA.y; float _d2 = splat.covA.z;
            float _d3 = splat.covA.w; float _d4 = splat.covB.x; float _d5 = splat.covB.y;
            float _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            float _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
uniform sampler2D dbgPartData;
${N(0)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (texelFetch(dbgPartData, ivec2(int(vPartIndex + 0.5), 2), 0).w > 0.5) { finalColor.a = min(vColor.a, 1.0); }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    finalColor.a = min(vColor.a, 1.0);
#endif
`}:null}_getCustomCodeWGSL(e){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
uniform dbgClipMin: vec3f;
uniform dbgClipMax: vec3f;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
uniform dbgMinOpacity: f32;
uniform dbgMaxOpacity: f32;
 uniform dbgSplatOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
uniform dbgMinSize: f32;
uniform dbgMaxSize: f32;
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
uniform dbgOpacityScale: f32;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${N(1)}
#endif
`,CUSTOM_VERTEX_UPDATE:`
#if defined(GS_DBG_ENABLED) && GS_DBG_CLIP == 1 && !defined(IS_COMPOUND)
    if (worldPos.x < uniforms.dbgClipMin.x || worldPos.x > uniforms.dbgClipMax.x ||
        worldPos.y < uniforms.dbgClipMin.y || worldPos.y > uniforms.dbgClipMax.y ||
        worldPos.z < uniforms.dbgClipMin.z || worldPos.z > uniforms.dbgClipMax.z) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_OPACITY == 1 && !defined(IS_COMPOUND)
    if (splat.color.w * uniforms.dbgSplatOpacityScale < uniforms.dbgMinOpacity || splat.color.w * uniforms.dbgSplatOpacityScale > uniforms.dbgMaxOpacity) {
        scale = vec2f(0.0);
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_CULL_SIZE == 1 && !defined(IS_COMPOUND)
    {
        let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
        let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
        let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
        let _sz = pow(abs(_det), 1.0/6.0);
        if (_sz < uniforms.dbgMinSize || _sz > uniforms.dbgMaxSize) {
            scale = vec2f(0.0);
        }
    }
#endif
#if defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SCALE == 1 && !defined(IS_COMPOUND)
    vertexOutputs.vColor.w *= uniforms.dbgOpacityScale;
#endif
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    {
        let _pIdx = i32(splat.partIndex);
        vertexOutputs.vPartIndex = f32(splat.partIndex);
        let _row0 = textureLoad(dbgPartData, vec2i(_pIdx, 0), 0);
        let _row1 = textureLoad(dbgPartData, vec2i(_pIdx, 1), 0);
        let _row2 = textureLoad(dbgPartData, vec2i(_pIdx, 2), 0);
        let _clipMin = _row0.xyz;
        let _clipMax = vec3f(_row0.w, _row1.xy);
        let _minOp = _row1.z;
        let _maxOp = _row1.w;
        let _minSz = _row2.x;
        let _maxSz = _row2.y;
        let _opSc  = _row2.z;
        #if GS_DBG_CLIP == 1
        if (worldPos.x < _clipMin.x || worldPos.x > _clipMax.x ||
            worldPos.y < _clipMin.y || worldPos.y > _clipMax.y ||
            worldPos.z < _clipMin.z || worldPos.z > _clipMax.z) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_OPACITY == 1
        if (splat.color.w < _minOp || splat.color.w > _maxOp) {
            scale = vec2f(0.0);
        }
        #endif
        #if GS_DBG_CULL_SIZE == 1
        {
            let _d0 = splat.covA.x; let _d1 = splat.covA.y; let _d2 = splat.covA.z;
            let _d3 = splat.covA.w; let _d4 = splat.covB.x; let _d5 = splat.covB.y;
            let _det = _d0*(_d3*_d5 - _d4*_d4) - _d1*(_d1*_d5 - _d4*_d2) + _d2*(_d1*_d4 - _d3*_d2);
            let _sz = pow(abs(_det), 1.0/6.0);
            if (_sz < _minSz || _sz > _maxSz) {
                scale = vec2f(0.0);
            }
        }
        #endif
        #if GS_DBG_OPACITY_SCALE == 1
        vertexOutputs.vColor.w *= _opSc;
        #endif
    }
#endif
`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
var dbgPartData: texture_2d<f32>;
${N(1)}
#endif
`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
#if defined(GS_DBG_ENABLED) && IS_COMPOUND
    if (textureLoad(dbgPartData, vec2i(i32(fragmentInputs.vPartIndex + 0.5), 2), 0).w > 0.5) {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) { finalColor.a = min(fragmentInputs.vColor.a, 1.0); }
    }
#elif defined(GS_DBG_ENABLED) && GS_DBG_OPACITY_SATURATE == 1
    {
        let _gsdbgA: f32 = -dot(fragmentInputs.vPosition, fragmentInputs.vPosition);
        if (_gsdbgA > -4.0) {
            finalColor.a = min(fragmentInputs.vColor.a, 1.0);
        }
    }
#endif
`}:null}getUniforms(){return{externalUniforms:[`dbgClipMin`,`dbgClipMax`,`dbgMinOpacity`,`dbgMaxOpacity`,`dbgMinSize`,`dbgMaxSize`,`dbgOpacityScale`,`dbgSplatOpacityScale`]}}_syncPartOpacityRangeScales(e,t){let n=this._partOpacityRangeScales,r=!1;n.length!==t&&(n.length=t,r=!0);for(let i=0;i<t;i++){let t=!!(this._partOpacityCullings[i]??this._opacityCulling),a=e&&t?e.isCompound?e.getPartOpacityScale(i):e.opacityScale:1;n[i]!==a&&(n[i]=a,r=!0)}return r&&(this._textureDirty=!0,this._resolvedPartData=null),r}_buildTextureData(e){let t=this._maxPartCount,n=new Float32Array(t*5*4);for(let r=0;r<t;r++){let i=r*4,a=(t+r)*4,o=(t*2+r)*4,s=(t*3+r)*4,c=(t*4+r)*4,l=r<e?this._partClippingBoxes[r]??this._clippingBox:this._clippingBox;l?(n[i]=l.min.x,n[i+1]=l.min.y,n[i+2]=l.min.z,n[i+3]=l.max.x,n[a]=l.max.y,n[a+1]=l.max.z):(n[i]=-1e9,n[i+1]=-1e9,n[i+2]=-1e9,n[i+3]=1e9,n[a]=1e9,n[a+1]=1e9);let u=r<e?this._partOpacityCullings[r]??this._opacityCulling:this._opacityCulling,d=r<e?this._partOpacityRangeScales[r]??1:1;u?d>0?(n[a+2]=u.min/d,n[a+3]=u.max/d):u.min<=0&&u.max>=0?(n[a+2]=-1e9,n[a+3]=1e9):(n[a+2]=1e9,n[a+3]=-1e9):(n[a+2]=-1e9,n[a+3]=1e9);let f=r<e?this._partSizeCullings[r]??this._sizeCulling:this._sizeCulling;n[o]=f?f.min:0,n[o+1]=f?f.max:1e9,n[o+2]=r<e?this._partOpacityScales[r]??this._opacityScale:this._opacityScale;let p=r<e?this._partOpacitySaturates[r]??this._opacitySaturate:this._opacitySaturate;n[o+3]=+!!p,n[s]=(r<e?this._partShDcs[r]??this._shDc:this._shDc)?1:0,n[s+1]=(r<e?this._partShOrder1s[r]??this._shOrder1:this._shOrder1)?1:0,n[s+2]=(r<e?this._partShOrder2s[r]??this._shOrder2:this._shOrder2)?1:0,n[s+3]=(r<e?this._partShOrder3s[r]??this._shOrder3:this._shOrder3)?1:0,n[c]=(r<e?this._partShOrder4s[r]??this._shOrder4:this._shOrder4)?1:0}return n}_updateOrCreateTexture(e){this._maxPartCount||=k(e.getEngine());let t=this._buildTextureData(this._partCount);this._dbgPartDataTexture?this._dbgPartDataTexture.update(t):this._dbgPartDataTexture=a.CreateRGBATexture(t,this._maxPartCount,5,e,!1,!1,1,1),this._textureDirty=!1}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;let a=r.getMesh(),o=a.material?._sourceMesh??a.reservedDataStore?._gaussianSplattingSourceMesh;this._partCount>0&&this._isAnyFeatureActive()?(o&&this._syncPartOpacityRangeScales(o,this._partCount)&&(this._textureDirty=!0),(this._textureDirty||!this._dbgPartDataTexture)&&this._updateOrCreateTexture(t),this._dbgPartDataTexture&&i.setTexture(`dbgPartData`,this._dbgPartDataTexture)):this._partCount===0&&(this._clippingBox&&(i.setVector3(`dbgClipMin`,this._clippingBox.min),i.setVector3(`dbgClipMax`,this._clippingBox.max)),this._opacityCulling&&(i.setFloat(`dbgSplatOpacityScale`,o?.opacityScale??1),i.setFloat(`dbgMinOpacity`,this._opacityCulling.min),i.setFloat(`dbgMaxOpacity`,this._opacityCulling.max)),this._sizeCulling&&(i.setFloat(`dbgMinSize`,this._sizeCulling.min),i.setFloat(`dbgMaxSize`,this._sizeCulling.max)),this._opacityScale!==1&&i.setFloat(`dbgOpacityScale`,this._opacityScale))}dispose(e){this._dbgPartDataTexture?.dispose(),this._dbgPartDataTexture=null}},aa=!1;function oa(){aa||(aa=!0,v(`BABYLON.GaussianSplattingDebugMaterialPlugin`,Q))}var sa=(()=>{var e;let t=b,n=[],a;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled!==e&&(this._isEnabled=e,this._onIsEnabledChanged())}_onIsEnabledChanged(){}constructor(e,t,r){super(e,`GaussianSplatSolidColor`,200),this._partColors=d(this,n),this._isEnabled=!0,this._partColorArray=[],this._partColors=t,this._maxPartCount=r??k(e.getScene().getEngine()),this._enable(!0)}updatePartColors(e){this._partColors=e}getClassName(){return`GaussianSplattingSolidColorMaterialPlugin`}isCompatible(e){switch(e){case 0:case 1:return!0;default:return!1}}isReadyForSubMesh(e,t,n,r){return!0}getCustomCode(e,t=0){let n=this._maxPartCount;return t===1?this._getCustomCodeWGSL(e,n):this._getCustomCodeGLSL(e,n)}_getCustomCodeGLSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:N(0),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vPartIndex = float(splat.partIndex);
#else
    vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${N(0)}
uniform float solidColorEnabled;
uniform vec3 partColors[${t}];
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (solidColorEnabled > 0.5) {
    int partIdx = int(vPartIndex + 0.5);
    finalColor = vec4(partColors[partIdx], finalColor.w);
}
                `}:null}_getCustomCodeWGSL(e,t){return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:N(1),CUSTOM_VERTEX_UPDATE:`
#if IS_COMPOUND
    vertexOutputs.vPartIndex = f32(splat.partIndex);
#else
    vertexOutputs.vPartIndex = 0.0;
#endif
                `}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:`
${N(1)}
uniform solidColorEnabled: f32;
uniform partColors: array<vec3f, ${t}>;
                `,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:`
if (uniforms.solidColorEnabled > 0.5) {
    var partIdx: i32 = i32(fragmentInputs.vPartIndex + 0.5);
    finalColor = vec4f(uniforms.partColors[partIdx], finalColor.w);
}
                `}:null}getUniforms(){return{externalUniforms:[`partColors`,`solidColorEnabled`]}}bindForSubMesh(e,t,n,r){let i=r.effect;if(!i)return;i.setFloat(`solidColorEnabled`,+!!this._isEnabled);let a=this._partColorArray;a.length=0;for(let e=0;e<this._maxPartCount;e++){let t=this._partColors[e];t?a.push(t.r,t.g,t.b):a.push(0,0,0)}i.setArray3(`partColors`,a)}},(()=>{let o=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;a=[r()],i(e,null,a,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:o},null,n),o&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:o})})(),e})(),ca=!1;function la(){ca||(ca=!0,v(`BABYLON.GaussianSplattingSolidColorMaterialPlugin`,sa))}var ua=(()=>{var e;let t=b,n=[],a,o;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){this._isEnabled=e}get sizeScale(){return this._sizeScale}set sizeScale(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`sizeScale must be a positive finite number of pixels.`);this._sizeScale=e}constructor(e){super(e,`GaussianSplattingSize`,210),this._isEnabled=(d(this,n),!0),this._sizeScale=16,this._enable(!0)}getClassName(){return`GaussianSplattingSizeMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){let n=t===1;return e===`vertex`?{CUSTOM_VERTEX_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeScale: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeScale;`,CUSTOM_VERTEX_UPDATE:n?`vertexOutputs.vSplatSizeBrightness = 0.0;`:`vSplatSizeBrightness = 0.0;`,CUSTOM_GAUSSIAN_SPLAT_PROJECTED_SIZE:n?`vertexOutputs.vSplatSizeBrightness = uniforms.splatSizeScale / (uniforms.splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`:`vSplatSizeBrightness = splatSizeScale / (splatSizeScale + 2.0 * max(length(majorAxis * scale), length(minorAxis * scale)));`}:e===`fragment`?{CUSTOM_FRAGMENT_DEFINITIONS:n?`varying vSplatSizeBrightness: f32;
uniform splatSizeEnabled: f32;`:`varying float vSplatSizeBrightness;
uniform float splatSizeEnabled;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatSizeEnabled > 0.5) { finalColor = vec4f(vec3f(fragmentInputs.vSplatSizeBrightness), finalColor.a); }`:`if (splatSizeEnabled > 0.5) { finalColor = vec4(vec3(vSplatSizeBrightness), finalColor.a); }`}:null}getUniforms(){return{externalUniforms:[`splatSizeScale`,`splatSizeEnabled`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatSizeScale`,this._sizeScale),r.effect?.setFloat(`splatSizeEnabled`,+!!this._isEnabled)}},(()=>{let s=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;a=[r()],o=[r()],i(e,null,a,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:s},null,n),i(e,null,o,{kind:`getter`,name:`sizeScale`,static:!1,private:!1,access:{has:e=>`sizeScale`in e,get:e=>e.sizeScale},metadata:s},null,n),s&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:s})})(),e})(),da=!1;function eo(){da||(da=!0,v(`BABYLON.GaussianSplattingSizeMaterialPlugin`,ua))}var to=(()=>{var e;let t=b,n=[],a,o;return e=class extends t{get isEnabled(){return this._isEnabled}set isEnabled(e){e!==this._isEnabled&&(this._isEnabled=e,e&&(this._originalAlphaMode=this._material.alphaMode,this._originalDisableDepthWrite=this._material.disableDepthWrite,this._originalForceDepthWrite=this._material.forceDepthWrite),this._applyBlendState())}get intensity(){return this._intensity}set intensity(e){if(!Number.isFinite(e)||e<=0)throw RangeError(`intensity must be a positive finite number.`);this._intensity=e}constructor(e){super(e,`GaussianSplattingOverdraw`,220),this._isEnabled=(d(this,n),!0),this._intensity=1/256,this._originalAlphaMode=e.alphaMode,this._originalDisableDepthWrite=e.disableDepthWrite,this._originalForceDepthWrite=e.forceDepthWrite,this._applyBlendState(),this._enable(!0)}_applyBlendState(){this._isEnabled?(this._material.alphaMode=6,this._material.disableDepthWrite=!0,this._material.forceDepthWrite=!1):(this._material.alphaMode===6&&(this._material.alphaMode=this._originalAlphaMode),this._material.disableDepthWrite&&(this._material.disableDepthWrite=this._originalDisableDepthWrite),this._material.forceDepthWrite||(this._material.forceDepthWrite=this._originalForceDepthWrite))}getClassName(){return`GaussianSplattingOverdrawMaterialPlugin`}isCompatible(e){return e===0||e===1}getCustomCode(e,t=0){if(e!==`fragment`)return null;let n=t===1;return{CUSTOM_FRAGMENT_DEFINITIONS:n?`uniform splatOverdrawEnabled: f32;
uniform splatOverdrawIntensity: f32;`:`uniform float splatOverdrawEnabled;
uniform float splatOverdrawIntensity;`,CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR:n?`if (uniforms.splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) { discard; } finalColor = vec4f(vec3f(uniforms.splatOverdrawIntensity), 1.0); }`:`if (splatOverdrawEnabled > 0.5) { if (finalColor.a <= 0.0) discard; finalColor = vec4(vec3(splatOverdrawIntensity), 1.0); }`}}getUniforms(){return{externalUniforms:[`splatOverdrawEnabled`,`splatOverdrawIntensity`]}}bindForSubMesh(e,t,n,r){r.effect?.setFloat(`splatOverdrawEnabled`,+!!this._isEnabled),r.effect?.setFloat(`splatOverdrawIntensity`,this._intensity)}dispose(){this.isEnabled=!1}serialize(){return{...super.serialize(),originalAlphaMode:this._originalAlphaMode,originalDisableDepthWrite:this._originalDisableDepthWrite,originalForceDepthWrite:this._originalForceDepthWrite}}parse(e,t,n){super.parse(e,t,n),this._isEnabled&&(this._originalAlphaMode=e.originalAlphaMode??this._originalAlphaMode,this._originalDisableDepthWrite=e.originalDisableDepthWrite??this._originalDisableDepthWrite,this._originalForceDepthWrite=e.originalForceDepthWrite??this._originalForceDepthWrite,this._applyBlendState())}copyTo(e){let t=e;super.copyTo(e),t._isEnabled&&(t._originalAlphaMode=this._originalAlphaMode,t._originalDisableDepthWrite=this._originalDisableDepthWrite,t._originalForceDepthWrite=this._originalForceDepthWrite,t._applyBlendState())}},(()=>{let s=typeof Symbol==`function`&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;a=[r()],o=[r()],i(e,null,a,{kind:`getter`,name:`isEnabled`,static:!1,private:!1,access:{has:e=>`isEnabled`in e,get:e=>e.isEnabled},metadata:s},null,n),i(e,null,o,{kind:`getter`,name:`intensity`,static:!1,private:!1,access:{has:e=>`intensity`in e,get:e=>e.intensity},metadata:s},null,n),s&&Object.defineProperty(e,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:s})})(),e})(),no=!1;function ro(){no||(no=!0,v(`BABYLON.GaussianSplattingOverdrawMaterialPlugin`,to))}var $=32,io=!1,ao=null,oo=!1;async function so(){try{await Promise.all([w(()=>Promise.resolve().then(()=>cn),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>lr),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>ti),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>ar),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>rn),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>ai),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>er),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>dt),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>it),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>tt),void 0,import.meta.url),w(()=>Promise.resolve().then(()=>ct),void 0,import.meta.url)]),io=!0}catch(e){oo=!0,ao=null,n.Error(`GaussianSplattingMesh: failed to load point-splatting shaders: ${String(e)}`)}}function co(){!io&&!ao&&(oo=!1,ao=so())}var lo=new Float32Array(1),uo=new Uint32Array(lo.buffer);function es(e,t){return(g(e)|g(t)<<16)>>>0}var ts=class{constructor(e){this._colorMode=!1,this._depthMode=!1,this._projectionClipRange=new Float64Array(2),this._scale=1,this._renderScale=`auto`,this._occlusionCulling=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1,this._autoRequestId=0,this._budgetReadPending=!1,this._resultReady=!1,this._colorHistoryReady=!1,this._colorUsesCameraTransform=!1,this._cameraFrameId=-1,this._cameraId=-1,this._progressReady=!1,this._computedWidth=0,this._computedHeight=0,this._progressFrameCount=0,this._progressGeneration=-1,this._progressCycleLength=0,this._streamingWarned=!1,this._sourceWarned=!1,this._opacityWarned=!1,this._workloadWarned=!1,this._invalidProjectionWarned=!1,this._renderer=null,this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null,this._computeObserver=null,this._cameraObserver=null,this._restoreObserver=null,this._splatCount=0,this._partCount=1,this._decodedPartCount=0,this._decodedRevision=-1,this._decodedShDegree=-1,this._partLocalMin=new Float32Array(3),this._partLocalMax=new Float32Array(3),this._partScratch=new Float32Array(40),this._decodedSplatsData=null,this._vpMatrix=new x,this._cameraVpMatrix=new x,this._inverseProjection=new x,this._outputSize={width:1,height:1},this._depthSpan=[0,0],this._mesh=e,this._scene=e.getScene()}get colorRenderMode(){return this._colorMode}set colorRenderMode(e){e!==this._colorMode&&(e&&!this._scene.getEngine().isWebGPU?n.Warn(`GaussianSplattingMesh: point-splatting render mode requires a WebGPU engine; ignoring.`):(this._colorMode=e,e||(this._colorHistoryReady=!1),e?(this._ensureCompute(),this._enableColorBlit()):(this._blitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get depthRenderMode(){return this._depthMode}set depthRenderMode(e){e!==this._depthMode&&(e&&!this._scene.getEngine().isWebGPU?n.Warn(`GaussianSplattingMesh: point-splatting depth render mode requires a WebGPU engine; ignoring.`):(this._depthMode=e,e?(this._ensureCompute(),this._enableDepthBlit()):(this._depthBlitMesh?.setEnabled(!1),this._releaseComputeIfIdle())))}get progress(){return!this._computeActive||!this._progressReady||!this._renderer?null:{renderedFrameCount:this._progressFrameCount,accumulationVersion:this._progressGeneration,pixelCycleLength:this._progressCycleLength}}get _computeActive(){return(this._colorMode||this._depthMode)&&!oo&&!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&!this._mesh._pointOpacityUnsupported}get _hasUnsupportedSource(){return this._mesh.useSog||!this._mesh._splatsData&&this._mesh.getTotalVertices()>0}get pointScale(){return this._scale}set pointScale(e){e!==this._scale&&(this._scale=e,this._renderer&&(this._renderer.pointScale=e,this._renderer.resetAccumulation()))}get occlusionCulling(){return this._occlusionCulling}set occlusionCulling(e){e!==this._occlusionCulling&&(this._occlusionCulling=e,this._renderer&&(this._renderer.occlusionCulling=e,this._renderer.resetAccumulation()))}_ensureCompute(){let e=this._scene.getEngine();co(),this._renderer||(j(),this._renderer=new ta(e),this._renderer.pointScale=this._scale,this._renderer.occlusionCulling=this._occlusionCulling,this._decodedSplatsData=null),!this._mesh._pointStreamingUnsupported&&!this._hasUnsupportedSource&&this._isWorkloadSupported()&&this._syncData(),this._computeObserver||=this._scene.onBeforeRenderObservable.add(()=>{this._resultReady=!1}),this._cameraObserver||=this._scene.onBeforeCameraRenderObservable.add(e=>{this._cameraFrameId=this._scene.getFrameId(),this._cameraId=e.uniqueId,this._cameraVpMatrix.copyFrom(this._scene.getTransformMatrix())}),this._restoreObserver||=e.onContextRestoredObservable.add(()=>{this._releaseComputeResources(),this._releaseBlitResources(),this._ensureCompute(),this._colorMode&&this._enableColorBlit(),this._depthMode&&this._enableDepthBlit()})}_releaseComputeIfIdle(){this._colorMode||this._depthMode||(this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources())}_releaseComputeResources(){this._autoRequestId++,this._renderer?.dispose(),this._renderer=null,this._decodedSplatsData=null,this._resultReady=!1,this._colorHistoryReady=!1,this._cameraFrameId=-1,this._progressReady=!1,this._budgetReadPending=!1,this._autoN=2,this._autoMeasuredGeneration=-1,this._lastRenderedGeneration=-1}_releaseBlitResources(){this._blit?.dispose(),this._blitMesh?.dispose(),this._depthBlit?.dispose(),this._depthBlitMesh?.dispose(),this._blit=null,this._blitMesh=null,this._depthBlit=null,this._depthBlitMesh=null}_createBlitMesh(e,n){let r=new t(e,this._scene),i=new o;return i.positions=[-1,-1,0,3,-1,0,-1,3,0],i.indices=[0,1,2],i.applyToMesh(r),r.material=n,r.doNotSerialize=!0,r.isPickable=!1,r.doNotSyncBoundingInfo=!0,r.setEnabled(!1),r.reservedDataStore={hidden:!0},r.computeWorldMatrix(!0),r._internalAbstractMeshDataInfo._pipelineWaitOwner=this._mesh._internalAbstractMeshDataInfo,r}_enableColorBlit(){this._blit||(this._blit=new na(this._mesh.name+`_blit`,this._scene),this._blit.doNotSerialize=!0),this._blitMesh||=this._createBlitMesh(this._mesh.name+`_blitMesh`,this._blit)}_enableDepthBlit(){this._depthBlit||(this._depthBlit=new ra(this._mesh.name+`_depthBlit`,this._scene),this._depthBlit.doNotSerialize=!0),this._depthBlitMesh||=this._createBlitMesh(this._mesh.name+`_depthBlitMesh`,this._depthBlit)}_isWorkloadSupported(){let e=this._mesh._splatsData,t=e?e.byteLength/$|0:0,r=this._mesh._shData?.length?this._mesh._shDegree:0,{width:i,height:a}=this._getOutputSize();return this._renderer.supportsWorkload(t,r,i,a)?!0:(this._workloadWarned||(this._workloadWarned=!0,n.Warn(`GaussianSplattingMesh: point splatting needs storage buffers larger than this device allows (${t} splats at ${i}x${a}); falling back to the classic renderer.`)),!1)}_syncData(){if(this._mesh._splatDataPending)return;let e=this._mesh._splatsData,t=e?e.byteLength/$|0:0,n=this._mesh.isCompound?this._mesh.partCount:1,r=this._mesh._splatDataRevision,i=this._mesh._shDegree;(e!==this._decodedSplatsData||t!==this._splatCount||n!==this._decodedPartCount||r!==this._decodedRevision||i!==this._decodedShDegree)&&(this._decodedSplatsData=e,this._decodedPartCount=n,this._decodedRevision=r,this._decodedShDegree=i,!e||t===0?this._splatCount=0:this._decode(e))}_decode(e){let t=new Uint8Array(e),n=new Float32Array(e),r=t.length/$|0,i=this._mesh._getPointDecodeInputs(),a=i.positions,o=i.flipY?-1:1,s=this._mesh.isCompound?i.partIndices:null,c=this._mesh.isCompound?this._mesh.partCount:1;if(s)for(let e=0;e<r;e++)s[e]+1>c&&(c=s[e]+1);let l=new Float32Array(r*4),u=new Uint32Array(r*4),d=new Uint32Array(r),p=this._packSh(this._mesh._shData??void 0,this._mesh._shDegree,r),m=new f,h=new x,g=new x,_=new x,v=new Float32Array(c*3).fill(1/0),y=new Float32Array(c*3).fill(-1/0),b=i.activeRanges,S=b?new Uint8Array(r):null;if(b&&S)for(let e=0;e<b.length;e+=2)S.fill(1,b[e],Math.min(r,b[e]+b[e+1]));for(let e=0;e<r;e++){let r=!S||S[e]!==0,i=a?a[4*e]:n[8*e],c=a?a[4*e+1]:n[8*e+1]*o,f=a?a[4*e+2]:n[8*e+2],p=$*e+28;m.set((t[p+1]-127.5)/127.5,(t[p+2]-127.5)/127.5,(t[p+3]-127.5)/127.5,-(t[p+0]-127.5)/127.5),m.normalize(),m.toRotationMatrix(h),x.ScalingToRef(n[8*e+3]*2,n[8*e+4]*2,n[8*e+5]*2,g),h.multiplyToRef(g,_);let b=_.m,C=s?s[e]:0;l[4*e+0]=i,l[4*e+1]=c,l[4*e+2]=f,l[4*e+3]=C;let w=C*3;r&&i<v[w]&&(v[w]=i),r&&c<v[w+1]&&(v[w+1]=c),r&&f<v[w+2]&&(v[w+2]=f),r&&i>y[w]&&(y[w]=i),r&&c>y[w+1]&&(y[w+1]=c),r&&f>y[w+2]&&(y[w+2]=f);let T=b[0]*b[0]+b[1]*b[1]+b[2]*b[2],E=b[0]*b[4]+b[1]*b[5]+b[2]*b[6],D=b[0]*b[8]+b[1]*b[9]+b[2]*b[10],O=b[4]*b[4]+b[5]*b[5]+b[6]*b[6],k=b[4]*b[8]+b[5]*b[9]+b[6]*b[10],A=b[8]*b[8]+b[9]*b[9]+b[10]*b[10],j=Math.max(Math.abs(T),Math.abs(E),Math.abs(D),Math.abs(O),Math.abs(k),Math.abs(A));j>0||(j=1);let M=1/j;u[4*e+0]=es(T*M,E*M),u[4*e+1]=es(D*M,O*M),u[4*e+2]=es(k*M,A*M),lo[0]=j,u[4*e+3]=uo[0];let N=$*e+24;d[e]=t[N]|t[N+1]<<8|t[N+2]<<16|(r?t[N+3]:0)<<24}this._splatCount=r,this._partCount=c,this._partLocalMin=v,this._partLocalMax=y,this._partScratch.length!==c*40&&(this._partScratch=new Float32Array(c*40)),this._renderer.updateSplats(l,u,d,p,this._mesh._shDegree,r)}_packSh(e,t,n){if(!e||e.length===0||t<1)return null;let r=ea(t),i=(t===1?3:t===2?8:t===3?15:24)*3,a=new Uint8Array(n*r);for(let t=0;t<n;t++){let n=t*r;for(let r=0;r<i;r++){let i=e[r/16|0];a[n+r]=i[t*16+r%16]}}return new Uint32Array(a.buffer)}_uploadParts(){this._renderer.debugActive=+!!this._packParts(),this._renderer.setPartData(this._partScratch,this._partCount)}_packParts(){let e=this._partCount;this._partScratch.length!==e*40&&(this._partScratch=new Float32Array(e*40));let t=this._partScratch,n=this._mesh.isCompound,r=this._mesh.computeWorldMatrix(!0);n&&this._mesh._syncPartProxyWorldMatrices();let i=(this._mesh.material?.alpha??1)*this._mesh.opacityScale,a=this._mesh.material?.pluginManager?.getPlugin(`GaussianSplattingDebug`),o=a?.constructor,s=a instanceof Q&&o===Q&&a.isDebugActive,c=null,l=0;if(a&&s){let t=a.getResolvedPartData(e,this._scene.getEngine(),this._mesh);c=t.data,l=t.maxPartCount}for(let a=0;a<e;a++){let e=(n?this._mesh.getWorldMatrixForPart(a):r).m,o=n?this._mesh.getPartVisibility(a):this._mesh.visibility,s=a*40;if(t.set(e,s),t[s+16]=o*i*(n?this._mesh.getPartOpacityScale(a):1),t[s+17]=0,t[s+18]=0,t[s+19]=0,c)for(let e=0;e<5;e++){let n=(l*e+a)*4,r=s+20+e*4;t[r]=c[n],t[r+1]=c[n+1],t[r+2]=c[n+2],t[r+3]=c[n+3]}else t[s+20]=-1e9,t[s+21]=-1e9,t[s+22]=-1e9,t[s+23]=1e9,t[s+24]=1e9,t[s+25]=1e9,t[s+26]=0,t[s+27]=1,t[s+28]=0,t[s+29]=1e9,t[s+30]=1,t[s+31]=0,t[s+32]=1,t[s+33]=1,t[s+34]=1,t[s+35]=1,t[s+36]=1,t[s+37]=0,t[s+38]=0,t[s+39]=0}return s}_depthInputsMatchColorHistory(){let e=this._renderer;if(!this._colorHistoryReady||!e)return!0;let t=this._mesh.material,n=this._colorUsesCameraTransform?this._getCameraTransform():this._vpMatrix;if(this._decodedSplatsData!==this._mesh._splatsData||this._decodedRevision!==this._mesh._splatDataRevision||this._decodedShDegree!==this._mesh._shDegree||!n?.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)||e.kernelSize!==(t.kernelSize||E.KernelSize)||e.minPixelSize!==t.minPixelSize||e.compensation!==t.compensation)return!1;let r=+!!this._packParts();return e.debugActive===r&&e._matchesPartData(this._partScratch,this._partCount)}_getCameraTransform(){return this._cameraFrameId===this._scene.getFrameId()?this._cameraId===this._scene.activeCamera?.uniqueId?this._cameraVpMatrix:null:this._scene.activeCamera?.getTransformationMatrix()??null}_getProjectionClipRange(e){let t=this._scene.getEngine(),n=e.m,r=t.useReverseDepthBuffer?1:t.isNDCHalfZRange?0:-1,i=t.useReverseDepthBuffer?t.isNDCHalfZRange?0:-1:1,a=this._scene.useRightHandedSystem?-1:1,o=a*(n[14]-r*n[15])/(r*n[11]-n[10]),s=i*n[11]-n[10],c=s===0?1/0:a*(n[14]-i*n[15])/s;return!Number.isFinite(o)||!(c>o)||!(c>0)?null:(this._projectionClipRange[0]=o,this._projectionClipRange[1]=c===1/0?0:c,this._projectionClipRange)}_viewZSpan(e,t,n,r=!0){let i=1/0,a=-1/0,o=this._partScratch;for(let t=0;t<this._partCount;t++){let n=t*40,r=t*3,s=this._partLocalMin[r];if(!isFinite(s))continue;let c=this._partLocalMin[r+1],l=this._partLocalMin[r+2],u=this._partLocalMax[r],d=this._partLocalMax[r+1],f=this._partLocalMax[r+2];for(let t=0;t<8;t++){let r=t&1?u:s,p=t&2?d:c,m=t&4?f:l,h=o[n+0]*r+o[n+4]*p+o[n+8]*m+o[n+12],g=o[n+1]*r+o[n+5]*p+o[n+9]*m+o[n+13],_=o[n+2]*r+o[n+6]*p+o[n+10]*m+o[n+14],v=e[2]*h+e[6]*g+e[10]*_+e[14],y=this._scene.useRightHandedSystem?-v:v;y<i&&(i=y),y>a&&(a=y)}}let s=r?t:-1/0,c=r&&n>0?n:1/0;if(i=Math.max(s,i),a=Math.min(c,a),!isFinite(i)||a<i)this._depthSpan[0]=t,this._depthSpan[1]=n>t?n:t+1;else if(a===i){let e=Math.max(Math.abs(i)*.001,1e-4);this._depthSpan[0]=Math.max(s,i-e),this._depthSpan[1]=a+e}else this._depthSpan[0]=i,this._depthSpan[1]=a;return this._depthSpan}_coprimeStride(e){if(e<=2)return 1;let t=Math.max(1,Math.round(e*.6180339887)),n=t,r=e;for(;r!==0;){let e=n%r;n=r,r=e}for(;n!==1;)for(t++,n=t,r=e;r!==0;){let e=n%r;n=r,r=e}return t}_budget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?9e6:6e6:15e6}_updateAutoScale(e,t,n){!this._budgetReadPending&&this._renderer&&(this._budgetReadPending=!0,this._convergeAutoScaleAsync(e,t,n,this._autoRequestId))}async _convergeAutoScaleAsync(e,t,r,i){let a=this._renderer;if(a)try{let n=await a.readPointCountAsync();if(a!==this._renderer||!this._computeActive||i!==this._autoRequestId||this._renderScale!==`auto`)return;if(n>0){let i=n*e*e,o=Math.max(1,Math.min(8,Math.ceil(Math.sqrt(i/this._budget())))),s=!r||a.accumulationVersion!==t,c=o!==this._autoN;if(this._autoN=o,c&&a.resetAccumulation(),s)return;this._autoMeasuredGeneration=a.accumulationVersion}}catch(e){a===this._renderer&&this._computeActive&&n.Error(`GaussianSplattingMesh: point-splatting budget readback failed: ${String(e)}`)}finally{a===this._renderer&&(this._budgetReadPending=!1)}}_getOutputSize(e=!1){let t=this._scene.getEngine(),n=this._scene.activeCamera,r=this._scene.postProcessesEnabled?n?._getFirstPostProcess():null,i=n?.outputRenderTarget,a,o,s=this._depthMode&&!e?this._getCurrentDepthRenderer()?.getDepthMap():null;return s?(a=s.getRenderWidth(),o=s.getRenderHeight()):r&&r.width>0&&r.height>0?(a=r.width,o=r.height):i?(a=i.getRenderWidth(),o=i.getRenderHeight()):(a=t.getRenderWidth(!0),o=t.getRenderHeight(!0)),this._outputSize.width=Math.max(1,a),this._outputSize.height=Math.max(1,o),this._outputSize}_syncRenderInputs(){if(this._syncData(),this._splatCount===0)return;let e=this._mesh.material,t=e?.kernelSize||E.KernelSize,n=e?e.minPixelSize:E.MinPixelSize,r=e?.compensation??E.Compensation,i=this._renderer;(i.kernelSize!==t||i.minPixelSize!==n||i.compensation!==r)&&(i.kernelSize=t,i.minPixelSize=n,i.compensation=r,i.resetAccumulation()),this._uploadParts()}_runCompute(){if(this._resultReady=!1,this._progressReady=!1,(this._colorMode||this._depthMode)&&this._mesh._pointStreamingUnsupported&&!this._streamingWarned&&(this._streamingWarned=!0,n.Warn(`GaussianSplattingMesh: point splatting does not support streamed parts (their splats are GPU-decoded and never reach the retained CPU splat data); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._mesh._pointOpacityUnsupported&&!this._opacityWarned&&(this._opacityWarned=!0,n.Warn(`GaussianSplattingMesh: point splatting does not support opacity above 1 (SOG v3); falling back to the classic renderer.`)),(this._colorMode||this._depthMode)&&this._hasUnsupportedSource&&!this._sourceWarned&&(this._sourceWarned=!0,n.Warn(`GaussianSplattingMesh: point splatting requires retained CPU splat data; GPU-only SOG textures and streams use the classic renderer.`)),!this._computeActive||!this._mesh.isEnabled()||!this._renderer||!io||this._hasUnsupportedView()||!this._isWorkloadSupported()||(this._syncRenderInputs(),this._splatCount===0))return;let e=this._scene.activeCamera,t=this._scene.getEngine(),{width:r,height:i}=this._getOutputSize(),a=this._renderScale,o=a===`auto`?this._autoN:Math.max(1,Math.min(8,Math.round(1/Math.max(a,.001)))),s=Math.max(1,Math.ceil(r/o)),c=Math.max(1,Math.ceil(i/o)),l=o*o,u=this._renderer.renderedFrameCount%l*this._coprimeStride(l)%l,d=u%o,f=Math.floor(u/o),p=this._scene.getViewMatrix(),m=this._scene.getProjectionMatrix(),h=m.determinant();if(!Number.isFinite(h)||h===0){this._invalidProjectionWarned||(this._invalidProjectionWarned=!0,n.Error(`GaussianSplattingMesh: the camera projection matrix is not finite and invertible; point splatting skips the mesh.`));return}this._invalidProjectionWarned=!1,m.invertToRef(this._inverseProjection),this._vpMatrix.copyFrom(this._scene.getTransformMatrix());let g=r*m.m[0]/(2*o),_=i*m.m[5]/(2*o),v=e.globalPosition;this._renderer.rightHandedSystem=this._scene.useRightHandedSystem,this._renderer.isOrthographic=Math.abs(m.m[15]-1)<.001;let y=this._mesh.material,b=X(m),x=b?null:this._getProjectionClipRange(m),S=x?.[0]??e.minZ,C=x?.[1]??(e.ignoreCameraMaxZ?0:e.maxZ),[w,T]=this._viewZSpan(p.m,S,C,!b);if(this._renderer.setCamera(p,this._vpMatrix,S,C,g,_,v.x,v.y,v.z,w,T),this._renderer.setProjectionMatrix(m,this._inverseProjection,t.useReverseDepthBuffer),!this._renderer.renderToBuffer(s,c,r,i,o,d,f))return;this._resultReady=!0,this._progressReady=!0,this._computedWidth=r,this._computedHeight=i,this._progressFrameCount=this._renderer.renderedFrameCount,this._progressGeneration=this._renderer.accumulationVersion,this._progressCycleLength=this._renderer.pixelCycleLength;let E=this._renderer.accumulationVersion,D=E!==this._lastRenderedGeneration;this._lastRenderedGeneration=E,a===`auto`&&this._autoMeasuredGeneration!==E&&this._updateAutoScale(o,E,!D);let O=this._renderer.accumBuffer,k=this._renderer.accumDepthBuffer;if(O&&k&&(this._colorMode&&this._blit&&(this._blit.setAccumBuffer(O),this._blit.setAccumDepthBuffer(k),this._blit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._blit.setInverseProjection(this._inverseProjection),this._blit.setLogarithmicDepthConstant(y?.useLogarithmicDepth?2/(Math.log(e.maxZ+1)/Math.LN2):0)),this._depthMode&&this._depthBlit)){this._depthBlit.setAccumBuffer(O),this._depthBlit.setAccumDepthBuffer(k),this._depthBlit.setResolution(this._renderer.outputWidth,this._renderer.outputHeight),this._depthBlit.setInverseProjection(this._inverseProjection);let n,r;e.mode===1?(n=!t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:1):(n=t.useReverseDepthBuffer&&t.isNDCHalfZRange?e.minZ:t.isNDCHalfZRange?0:e.minZ,r=t.useReverseDepthBuffer&&t.isNDCHalfZRange?0:e.maxZ),this._depthBlit.setDepthValues(n,n+r),this._depthBlit.setReverseDepth(t.useReverseDepthBuffer)}}_hasUnsupportedView(){let e=this._scene,t=e.activeCamera;if(!t||e.floatingOriginMode)return!0;let n=t.getProjectionMatrix();if(!X(n)&&!this._getProjectionClipRange(n))return!0;let r=this._mesh.material;return(e.activeCameras?.length??0)>1||t._rigCameras.length>0||!!(r?.clipPlane||r?.clipPlane2||r?.clipPlane3||r?.clipPlane4||r?.clipPlane5||r?.clipPlane6)||!!(e.clipPlane||e.clipPlane2||e.clipPlane3||e.clipPlane4||e.clipPlane5||e.clipPlane6)}_isMainColorPass(){let e=this._scene.getEngine(),t=this._scene.activeCamera,n=t?.outputRenderTarget?.renderPassId??t?.renderPassId??0;return e.currentRenderPassId===n&&!this._mesh.getMaterialForRenderPass(e.currentRenderPassId)}_getCurrentDepthRenderer(){let e=this._scene._depthRenderer,t=this._scene.activeCamera;if(!e||!t)return null;let n=e[t.uniqueId];return!n||!n.enabled||n.getDepthMap().renderPassIds.indexOf(this._scene.getEngine().currentRenderPassId)===-1?null:n}_isDepthPass(){return!!this._getCurrentDepthRenderer()}dispose(){this._computeObserver&&=(this._scene.onBeforeRenderObservable.remove(this._computeObserver),null),this._cameraObserver&&=(this._scene.onBeforeCameraRenderObservable.remove(this._cameraObserver),null),this._restoreObserver&&=(this._scene.getEngine().onContextRestoredObservable.remove(this._restoreObserver),null),this._releaseComputeResources(),this._releaseBlitResources(),this._colorMode=!1,this._depthMode=!1}get renderScale(){return this._renderScale}set renderScale(e){e!==this._renderScale&&(this._renderScale=e,this._autoRequestId++,this._autoMeasuredGeneration=-1,this._renderer?.resetAccumulation())}invalidateDecodedSplats(){this._decodedSplatsData=null,this._renderer?.resetAccumulation()}_supportsSourceMaterialPlugins(){let e=this._mesh.material?.pluginManager?._plugins;if(!e)return!0;for(let t of e){let e=t.constructor;if(!(e===Q&&t instanceof Q||e===sa&&t instanceof sa&&!t.isEnabled||e===ua&&t instanceof ua&&!t.isEnabled||e===to&&t instanceof to&&!t.isEnabled))return!1}return!0}get handlesCurrentPass(){let e=this._mesh.getMaterialForRenderPass(this._scene.getEngine().currentRenderPassId),t=this._depthMode?this._getCurrentDepthRenderer():null,n=this._scene.activeCamera?.viewport,r=!!n&&n.x===0&&n.y===0&&n.width===1&&n.height===1,i=!!t&&(r||t.getDepthMap().ignoreCameraViewport)&&!this._scene.forceWireframe&&!this._scene.forcePointsCloud;if(e&&!t?._isGaussianSplattingDepthMaterial(e))return!1;let a=this._scene.fogEnabled&&this._scene.fogMode!==C.FOGMODE_NONE&&this._mesh.applyFog&&!!this._mesh.material?.fogEnabled,o=this._colorMode&&r&&this._mesh.material?.alphaMode===2&&this._mesh.material.needAlphaBlendingForMesh(this._mesh)&&!this._mesh.material.needAlphaTestingForMesh(this._mesh)&&this._mesh._getRenderingFillMode(this._mesh.material.fillMode)===_.TriangleFillMode&&this._mesh.material.constructor===E&&this._supportsSourceMaterialPlugins()&&!a;if(i&&t&&o){let e=t.getDepthMap(),n=this._getOutputSize(!0);i=e.getRenderWidth()===n.width&&e.getRenderHeight()===n.height&&this._depthInputsMatchColorHistory()}return(o&&this._isMainColorPass()||i)&&this._computeActive&&!this._hasUnsupportedView()&&(!this._renderer||this._isWorkloadSupported())}drawColorPass(e){if(!this.handlesCurrentPass)return this._computeActive||this._runCompute(),!1;let t=this._colorMode&&this._isMainColorPass(),n=this._depthMode&&this._isDepthPass(),{width:r,height:i}=this._getOutputSize();if(this._resultReady&&this._renderer&&(this._syncRenderInputs(),this._renderer.accumulationVersion!==this._progressGeneration&&(this._resultReady=!1)),this._resultReady&&this._vpMatrix.equalsWithEpsilon(this._scene.getTransformMatrix(),1e-5)&&this._computedWidth===r&&this._computedHeight===i||this._runCompute(),!this._resultReady)return!0;if(t&&(this._colorHistoryReady=!0,this._colorUsesCameraTransform=this._getCameraTransform()?.equalsWithEpsilon(this._vpMatrix,1e-5)??!1),t&&this._blitMesh&&this._blitMesh.subMeshes.length>0&&this._blit?.isReady(this._blitMesh,!1,this._blitMesh.subMeshes[0])){let t=this._blitMesh,n=this._mesh.material;if(n){this._blit.disableColorWrite=n.disableColorWrite,this._blit.disableDepthWrite=n.disableDepthWrite,this._blit.forceDepthWrite=n.forceDepthWrite,this._blit.depthFunction=n.depthFunction,this._blit.zOffset=n.zOffset,this._blit.zOffsetUnits=n.zOffsetUnits;let e=n.stencil,t=this._blit.stencil;t.enabled=e.enabled,t.mask=e.mask,t.func=e.func,t.funcRef=e.funcRef,t.funcMask=e.funcMask,t.opStencilFail=e.opStencilFail,t.opDepthFail=e.opDepthFail,t.opStencilDepthPass=e.opStencilDepthPass,t.backFunc=e.backFunc,t.backOpStencilFail=e.backOpStencilFail,t.backOpDepthFail=e.backOpDepthFail,t.backOpStencilDepthPass=e.backOpStencilDepthPass}return t.render(t.subMeshes[0],e,t),!0}if(n&&this._depthBlitMesh){let e=this._depthBlitMesh;if(e.subMeshes.length>0&&this._depthBlit?.isReady(e,!1,e.subMeshes[0]))return this._scene.getEngine().setAlphaMode(0),e.render(e.subMeshes[0],!1,e),!0}return!0}},ns=!1;j(),ns||(ns=!0,M(e=>new ts(e))),A();function rs(e){let t=[],n=[],r=e.lines,i=e.colors,a=[],s=0;for(let e=0;e<r.length;e++){let o=r[e];for(let r=0;r<o.length;r++){let{x:c,y:l,z:u}=o[r];if(n.push(c,l,u),i){let{r:t,g:n,b:o,a:s}=i[e][r];a.push(t,n,o,s)}r>0&&(t.push(s-1),t.push(s)),s++}}let c=new o;return c.indices=t,c.positions=n,i&&(c.colors=a),c}function is(e){let t=e.dashSize||3,n=e.gapSize||1,r=e.dashNb||200,i=e.points,a=[],s=[],c=m.Zero(),l=0,u,d,f=0,p=0;for(;p<i.length-1;p++)i[p+1].subtractToRef(i[p],c),l+=c.length();let h=l/r,g=t*h/(t+n);for(p=0;p<i.length-1;p++){i[p+1].subtractToRef(i[p],c),u=Math.floor(c.length()/h),c.normalize();for(let e=0;e<u;e++)d=h*e,a.push(i[p].x+d*c.x,i[p].y+d*c.y,i[p].z+d*c.z),a.push(i[p].x+(d+g)*c.x,i[p].y+(d+g)*c.y,i[p].z+(d+g)*c.z),s.push(f,f+1),f+=2}let _=new o;return _.positions=a,_.indices=s,_}function as(t,n,r=null){let i=n.instance,a=n.lines,o=n.colors;if(i){let t=i.getVerticesData(e.PositionKind),n,r;o&&(n=i.getVerticesData(e.ColorKind));let s=0,c=0;for(let e=0;e<a.length;e++){let i=a[e];for(let a=0;a<i.length;a++)t[s]=i[a].x,t[s+1]=i[a].y,t[s+2]=i[a].z,o&&n&&(r=o[e],n[c]=r[a].r,n[c+1]=r[a].g,n[c+2]=r[a].b,n[c+3]=r[a].a,c+=4),s+=3}return i.updateVerticesData(e.PositionKind,t,!1,!1),o&&n&&i.updateVerticesData(e.ColorKind,n,!1,!1),i.refreshBoundingInfo(),i}let s=new et(t,r,null,void 0,void 0,!!o,n.useVertexAlpha,n.material);return rs(n).applyToMesh(s,n.updatable),s}function os(e,t,n=null){let r=t.colors?[t.colors]:null;return as(e,{lines:[t.points],updatable:t.updatable,instance:t.instance,colors:r,useVertexAlpha:t.useVertexAlpha,material:t.material},n)}function ss(e,t,r=null){let i=t.points,a=t.instance,o=t.gapSize||1,s=t.dashSize||3;if(a)return(t.dashNb||t.dashSize||t.gapSize||t.useVertexAlpha||t.material)&&n.Warn(`You have used an option other than points with the instance option. Please be aware that these other options will be ignored.`),a.updateMeshPositions(e=>{let t=m.Zero(),n=e.length/6,r=0,o,s,c=0,l,u;for(l=0;l<i.length-1;l++)i[l+1].subtractToRef(i[l],t),r+=t.length();let d=r/n,f=a._creationDataStorage.dashSize,p=a._creationDataStorage.gapSize,h=f*d/(f+p);for(l=0;l<i.length-1;l++)for(i[l+1].subtractToRef(i[l],t),o=Math.floor(t.length()/d),t.normalize(),u=0;u<o&&c<e.length;)s=d*u,e[c]=i[l].x+s*t.x,e[c+1]=i[l].y+s*t.y,e[c+2]=i[l].z+s*t.z,e[c+3]=i[l].x+(s+h)*t.x,e[c+4]=i[l].y+(s+h)*t.y,e[c+5]=i[l].z+(s+h)*t.z,c+=6,u++;for(;c<e.length;)e[c]=i[l].x,e[c+1]=i[l].y,e[c+2]=i[l].z,c+=3},!1),a;let l=new et(e,r,null,void 0,void 0,void 0,t.useVertexAlpha,t.material);return is(t).applyToMesh(l,t.updatable),l._creationDataStorage=new c,l._creationDataStorage.dashSize=s,l._creationDataStorage.gapSize=o,l}var cs=!1;cs||(cs=!0,o.CreateLineSystem=rs,o.CreateDashedLines=is,t.CreateLines=(e,t,n=null,r=!1,i=null)=>os(e,{points:t,updatable:r,instance:i},n),t.CreateDashedLines=(e,t,n,r,i,a=null,o,s)=>ss(e,{points:t,dashSize:n,gapSize:r,dashNb:i,updatable:o,instance:s},a));var ls=`gaussianSplattingDepthPixelShader`;s.ShadersStore[ls]||(s.ShadersStore[ls]=`precision highp float;varying vec2 vPosition;varying vec4 vColor;
#ifdef DEPTH_RENDER
varying float vDepthMetric;
#endif
void main(void) {float A=-dot(vPosition,vPosition);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
float alpha=min(1.0,exp(A)*vColor.a);if (A<-4.)
discard;
#else
if (A<-vColor.a)
discard;
#endif
#ifdef DEPTH_RENDER
float opacity=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
gl_FragColor=vec4(vDepthMetric,0.0,0.0,opacity);
#endif
}`);var us=`gaussianSplattingDepthVertexShader`;s.ShadersStore[us]||(s.ShadersStore[us]=`#include<__decl__gaussianSplattingVertex>
uniform vec2 invViewport;uniform vec2 dataTextureSize;uniform vec2 focal;uniform float kernelSize;uniform float minPixelSize;uniform float alpha;uniform sampler2D covariancesATexture;uniform sampler2D covariancesBTexture;uniform sampler2D centersTexture;uniform sampler2D colorsTexture;
#if IS_COMPOUND
uniform mat4 partWorld[MAX_PART_COUNT];uniform float partVisibility[MAX_PART_COUNT];uniform sampler2D partIndicesTexture;
#endif
varying vec2 vPosition;varying vec4 vColor;
#include<gaussianSplatting>
#ifdef DEPTH_RENDER
uniform vec2 depthValues;varying float vDepthMetric;
#endif
void main(void) {float splatIndex=getSplatIndex(int(position.z+0.5));Splat splat=readSplat(splatIndex);vec3 covA=splat.covA.xyz;vec3 covB=vec3(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
mat4 splatWorld=getPartWorld(splat.partIndex);
#else
mat4 splatWorld=world;
#endif
vec4 worldPosGS=splatWorld*vec4(splat.center.xyz,1.0);vPosition=position.xy;vColor=splat.color;vColor.w*=alpha;
#if IS_COMPOUND
vColor.w*=partVisibility[splat.partIndex];
#endif
gl_Position=gaussianSplatting(position.xy,worldPosGS.xyz,vec2(1.,1.),covA,covB,splatWorld,view,projection);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric=((-gl_Position.z+depthValues.x)/(depthValues.y));
#else
vDepthMetric=((gl_Position.z+depthValues.x)/(depthValues.y));
#endif
#endif
}`);var ds=[te,re,ie,ne,ee];for(let e of ds)s.IncludesShadersStore[e.name]||(s.IncludesShadersStore[e.name]=e.shader);var ec=`gaussianSplattingDepthPixelShader`;s.ShadersStoreWGSL[ec]||(s.ShadersStoreWGSL[ec]=`#include<gaussianSplattingFragmentDeclaration>
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
varying vDepthMetric: f32;
#endif
fn checkDiscard(inPosition: vec2f,inColor: vec4f)->vec4f {var A : f32=-dot(inPosition,inPosition);var alpha : f32=min(1.0,exp(A)*inColor.a);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
if (A<-4.) {discard;}
#else
if (A<-inColor.a) {discard;}
#endif
#ifdef DEPTH_RENDER
var opacity : f32=1.0;
#ifdef ALPHA_BLENDED_DEPTH
opacity=alpha;
#endif
return vec4f(fragmentInputs.vDepthMetric,0.0,0.0,opacity);
#else
return vec4f(inColor.rgb,alpha);
#endif
}
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=checkDiscard(fragmentInputs.vPosition,fragmentInputs.vColor);
#if (defined(SM_SOFTTRANSPARENTSHADOW) && SM_SOFTTRANSPARENTSHADOW==1) || (defined(DEPTH_RENDER) && defined(ALPHA_BLENDED_DEPTH))
var alpha : f32=fragmentOutputs.color.a;
#endif
}
`);var tc=[se,ce,le];for(let e of tc)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);var nc=`gaussianSplattingDepthVertexShader`;s.ShadersStoreWGSL[nc]||(s.ShadersStoreWGSL[nc]=`#include<sceneUboDeclaration>
#include<meshUboDeclaration>
attribute splatIndex0: vec4f;attribute splatIndex1: vec4f;attribute splatIndex2: vec4f;attribute splatIndex3: vec4f;attribute position: vec3f;uniform invViewport: vec2f;uniform dataTextureSize: vec2f;uniform focal: vec2f;uniform kernelSize: f32;uniform minPixelSize: f32;uniform alpha: f32;var covariancesATexture: texture_2d<f32>;var covariancesBTexture: texture_2d<f32>;var centersTexture: texture_2d<f32>;var colorsTexture: texture_2d<f32>;
#if IS_COMPOUND
uniform partWorld: array<mat4x4<f32>,MAX_PART_COUNT>;uniform partVisibility: array<f32,MAX_PART_COUNT>;var partIndicesTexture: texture_2d<f32>;
#endif
varying vPosition: vec2f;varying vColor: vec4f;
#ifdef DEPTH_RENDER
uniform depthValues: vec2f;varying vDepthMetric: f32;
#endif
#include<gaussianSplatting>
@vertex
fn main(input : VertexInputs)->FragmentInputs {let splatIndex: f32=getSplatIndex(i32(vertexInputs.position.z+0.5),vertexInputs.splatIndex0,vertexInputs.splatIndex1,vertexInputs.splatIndex2,vertexInputs.splatIndex3);var splat: Splat=readSplat(splatIndex,uniforms.dataTextureSize);var covA: vec3f=splat.covA.xyz;var covB: vec3f=vec3f(splat.covA.w,splat.covB.xy);
#if IS_COMPOUND
let splatWorld: mat4x4f=getPartWorld(splat.partIndex);
#else
let splatWorld: mat4x4f=mesh.world;
#endif
let worldPos: vec4f=splatWorld*vec4f(splat.center.xyz,1.0);vertexOutputs.vPosition=vertexInputs.position.xy;vertexOutputs.vColor=splat.color;vertexOutputs.vColor.w*=uniforms.alpha;
#if IS_COMPOUND
vertexOutputs.vColor.w*=uniforms.partVisibility[splat.partIndex];
#endif
vertexOutputs.position=gaussianSplatting(vertexInputs.position.xy,worldPos.xyz,vec2f(1.0,1.0),covA,covB,splatWorld,scene.view,scene.projection,uniforms.focal,uniforms.invViewport,uniforms.kernelSize,uniforms.minPixelSize);
#ifdef DEPTH_RENDER
#ifdef USE_REVERSE_DEPTHBUFFER
vertexOutputs.vDepthMetric=((-vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#else
vertexOutputs.vDepthMetric=((vertexOutputs.position.z+uniforms.depthValues.x)/(uniforms.depthValues.y));
#endif
#endif
}`);var rc=[ue,de,ae,oe];for(let e of rc)s.IncludesShadersStoreWGSL[e.name]||(s.IncludesShadersStoreWGSL[e.name]=e.shader);D();export{eo as a,ro as i,as as n,la as o,os as r,oa as s,ss as t};