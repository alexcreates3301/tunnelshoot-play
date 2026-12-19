import{Bn as e,C as t,Fa as n,I as r,K as i,P as a,bn as o,ci as s,ei as c,fi as l,ft as u,ni as d,pi as f,q as p,r as m,ri as h,si as g,ti as _,tr as v}from"./sceneLoader-CLXsWNEb.js";import{s as y}from"./dynamic-DA5YSerM.js";import{a as b,c as x,s as S,t as C}from"./gaussianSplattingMesh.pure-hu_SvfFp.js";import{n as w}from"./gaussianSplattingMaterial-lecVUOp0.js";import"./tools-CukLOySs.js";import{t as T}from"./constants-S2bOJvOr.js";import{t as E}from"./multiRenderTarget.pure-BAVMkGy-.js";import"./mesh-Be_J27lQ.js";import{n as D}from"./assetContainer-CB9RYZ7r.js";import{i as O,n as k,r as A,t as j}from"./spz-DKgrGZXc.js";var M=.28209479177387814,ee=3,te=1.5625;function N(e){let t=e.version??1;if(typeof t!=`number`||!Number.isInteger(t)||t<1||t>ee)throw Error(`Unsupported SOG version ${String(t)}. Supported versions are integers from 1 to ${ee}.`);return t}function P(e,t,n,r){if(!t?.codebook){if(r||t)throw Error(`Missing codebook in SOG version ${n} ${e} data.`);return}let i=t.codebook;if(!(n<3)&&(!Array.isArray(i)||i.length<256||!i.slice(0,256).every(e=>typeof e==`number`&&Number.isFinite(e))))throw Error(`Invalid SOG ${e} codebook: 256 finite entries are required.`)}function F(e,t=N(e)){t<2||(P(`scales`,e.scales,t,!0),P(`sh0`,e.sh0,t,!0),P(`shN`,e.shN,t,!1))}function ne(e,t,n,r){let i=(e-128)/127,a=(t-128)/127,o=(n-128)/127,s=Math.hypot(i,a,o),c=Math.PI/2*s,l=s>0?Math.sin(c)/s:0;r[0]=Math.cos(c),r[1]=i*l,r[2]=a*l,r[3]=o*l}async function I(e,t,n){return await new Promise((r,i)=>{let a=n.createCanvasImage(),o;if(!a)throw Error(`Failed to create ImageBitmap`);if(a.onload=()=>{try{let e=n.createCanvas(a.width,a.height);if(!e)throw Error(`Failed to create canvas`);let t=e.getContext(`2d`);if(!t)throw Error(`Failed to get 2D context`);t.drawImage(a,0,0);let i=t.getImageData(0,0,e.width,e.height);r({bits:new Uint8Array(i.data.buffer),width:i.width,height:i.height})}catch(e){i(`Error loading image ${a.src} with exception: ${e}`)}},a.onerror=e=>{i(`Error loading image ${a.src} with exception: ${e}`)},a.crossOrigin=`anonymous`,typeof e==`string`){if(!t)throw Error(`filename is required when using a URL`);a.src=e+t}else{let t=new Blob([e],{type:`image/webp`});o=URL.createObjectURL(t),a.src=o}})}async function re(e,t,n){let r=N(e);F(e,r);let i=e.count?e.count:e.means.shape[0],a=r>=3?te:void 0,o=new ArrayBuffer(32*i),s=new Float32Array(o),c=new Float32Array(o),l=new Uint8ClampedArray(o),u=new Uint8ClampedArray(o),d=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1),f=t[0].bits,p=t[1].bits;if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.means.mins[r],a=e.means.maxs[r],o=p[n+r],c=f[n+r],l=o<<8|c,u=S.Lerp(i,a,l/65535);s[t*8+r]=d(u)}}let m=t[2].bits;if(r>=2){if(!e.scales.codebook)throw Error(`Missing codebook in SOG version ${r} scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=e.scales.codebook[m[n+r]],a=Math.exp(i);c[t*8+3+r]=a}}}else{if(!Array.isArray(e.scales.mins)||!Array.isArray(e.scales.maxs))throw Error(`Missing arrays in SOG scales data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=m[n+r],a=S.Lerp(e.scales.mins[r],e.scales.maxs[r],i/255),o=Math.exp(a);c[t*8+3+r]=o}}}let h=t[4].bits;if(r>=2){if(!e.sh0.codebook)throw Error(`Missing codebook in SOG version ${r} sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<3;r++){let i=.5+e.sh0.codebook[h[n+r]]*M;l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*i)))}if(r>=3){let e=h[n+3]/204;l[t*32+24+3]=Math.round(255*e*e/te)}else l[t*32+24+3]=h[n+3]}}else{if(!Array.isArray(e.sh0.mins)||!Array.isArray(e.sh0.maxs))throw Error(`Missing arrays in SOG sh0 data.`);for(let t=0;t<i;t++){let n=t*4;for(let r=0;r<4;r++){let i=e.sh0.mins[r],a=e.sh0.maxs[r],o=h[n+r],s=S.Lerp(i,a,o/255),c;c=r<3?.5+s*M:1/(1+Math.exp(-s)),l[t*32+24+r]=Math.max(0,Math.min(255,Math.round(255*c)))}}}let g=e=>(e/255-.5)*2/Math.SQRT2,_=t[3].bits,v=[0,0,0,0];for(let e=0;e<i;e++){if(r>=3){ne(_[e*4+0],_[e*4+1],_[e*4+2],v),u[e*32+28+0]=v[0]*127.5+127.5,u[e*32+28+1]=v[1]*127.5+127.5,u[e*32+28+2]=v[2]*127.5+127.5,u[e*32+28+3]=v[3]*127.5+127.5;continue}let t=_[e*4+0],n=_[e*4+1],i=_[e*4+2],a=_[e*4+3],o=g(t),s=g(n),c=g(i),l=a-252,d=o*o+s*s+c*c,f=Math.sqrt(Math.max(0,1-d)),p;switch(l){case 0:p=[f,o,s,c];break;case 1:p=[o,f,s,c];break;case 2:p=[o,s,f,c];break;case 3:p=[o,s,c,f];break;default:throw Error(`Invalid quaternion mode`)}u[e*32+28+0]=p[0]*127.5+127.5,u[e*32+28+1]=p[1]*127.5+127.5,u[e*32+28+2]=p[2]*127.5+127.5,u[e*32+28+3]=p[3]*127.5+127.5}if(e.shN){let s=e.shN.bands?(e.shN.bands+1)**2-1:e.shN.shape[1]/3,c=e.shN.bands!==void 0&&e.shN.bands!==null?e.shN.bands:Math.round(Math.sqrt(s+1)-1),l=t[5].bits,u=t[6].bits,d=t[5].width,f=s*3,p=Math.ceil(f/16),m=n.getEngine().getCaps().maxTextureSize,h=Math.ceil(i/m),g=b(p,h*m*4*4);if(r>=2){if(!e.shN.codebook)throw Error(`Missing codebook in SOG version ${r} shN data.`);for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8);r>=3&&(n+=u[t*4+2]<<16);let i=n%64*s,a=Math.floor(n/64);for(let n=0;n<s;n++)for(let r=0;r<3;r++){let o=n*3+r,s=g[Math.floor(o/16)],c=o%16,u=t*16,f=e.shN.codebook[l[(i+n)*4+r+a*d*4]]*127.5+127.5;s[c+u]=Math.max(0,Math.min(255,f))}}}else for(let t=0;t<i;t++){let n=u[t*4+0]+(u[t*4+1]<<8),r=n%64*s,i=Math.floor(n/64),a=e.shN.mins,o=e.shN.maxs;for(let e=0;e<3;e++)for(let n=0;n<s/3;n++){let s=n*3+e,c=g[Math.floor(s/16)],u=s%16,f=t*16,p=S.Lerp(a,o,l[(r+n)*4+e+i*d*4]/255)*127.5+127.5;c[u+f]=Math.max(0,Math.min(255,p))}}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,sh:g,shDegree:c,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}return await new Promise(t=>{t({mode:0,data:o,hasVertexColors:!1,trainedWithAntialiasing:e.model===`antialiased`,opacityScale:a})})}async function ie(e,t,n){let r,i;if(e instanceof Map){i=e;let t=i.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);r=JSON.parse(new TextDecoder().decode(t))}else r=e;F(r,N(r));let a=[...r.means.files,...r.scales.files,...r.quats.files,...r.sh0.files];r.shN&&a.push(...r.shN.files);let o=await Promise.all(a.map(async e=>i&&i.has(e)?await I(i.get(e),e,n.getEngine()):await I(t,e,n.getEngine())));return await re(r,o,n)}function L(e,t){return function(e,t,n,r){let a=new i(t,n,r,T.TEXTUREFORMAT_RGBA,e,!1,!1,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURETYPE_UNSIGNED_BYTE,T.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);return a.wrapU=T.TEXTURE_CLAMP_ADDRESSMODE,a.wrapV=T.TEXTURE_CLAMP_ADDRESSMODE,a}(e,t.bits,t.width,t.height)}async function R(e,t,n){let r=n.getEngine();if(typeof createImageBitmap==`function`)try{let a=t.toLowerCase().endsWith(`.png`)?`image/png`:`image/webp`,o;if(typeof e==`string`){let n=await v.LoadFileAsync(e+t,!0);o=new Blob([n],{type:a})}else o=new Blob([e],{type:a});let s=await createImageBitmap(o,{premultiplyAlpha:`none`,colorSpaceConversion:`none`});try{let e=new i(null,s.width,s.height,T.TEXTUREFORMAT_RGBA,n,!1,!1,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURETYPE_UNSIGNED_BYTE);e.wrapU=T.TEXTURE_CLAMP_ADDRESSMODE,e.wrapV=T.TEXTURE_CLAMP_ADDRESSMODE;let t=e.getInternalTexture();return t&&r.updateDynamicTexture(t,s,!1,!1),e}finally{s.close()}}catch{}return L(n,await I(e,t,r))}function ae(e,t,n,r){let i=e=>Math.sign(e)*(Math.exp(Math.abs(e))-1);if(!Array.isArray(e.means.mins)||!Array.isArray(e.means.maxs))throw Error(`Missing arrays in SOG data.`);let a=new Float32Array(r*4);for(let o=0;o<r;o++){let r=o*4;for(let s=0;s<3;s++){let c=n[r+s]<<8|t[r+s],l=S.Lerp(e.means.mins[s],e.means.maxs[s],c/65535);a[o*4+s]=i(l)}a[o*4+3]=1}return a}async function z(e,t,n,r=!0,a,o){let s,c;if(e instanceof Map){c=e;let t=c.get(`meta.json`);if(!t)throw Error(`meta.json not found in files Map`);s=JSON.parse(new TextDecoder().decode(t))}else s=e;let l=N(s);F(s,l);let u=async e=>c&&c.has(e)?await I(c.get(e),e,n.getEngine()):a?await I(new Uint8Array(await a.loadFileAsync(t+e,o)),e,n.getEngine()):await I(t,e,n.getEngine()),d=async e=>c&&c.has(e)?await R(c.get(e),e,n):a?await R(new Uint8Array(await a.loadFileAsync(t+e,o)),e,n):await R(t,e,n),f=[...s.scales.files,...s.quats.files,...s.sh0.files,...s.shN?.files??[]],p,m,h,g,_=null,v;if(r){let[e,t]=await Promise.all([Promise.all(s.means.files.map(u)),Promise.all(f.map(d))]);_=[e[0],e[1]],v=t,p=L(n,e[0]),m=L(n,e[1]),h=e[0].width,g=e[0].height}else{let[e,t]=await Promise.all([Promise.all(s.means.files.map(d)),Promise.all(f.map(d))]);v=t,p=e[0],m=e[1];let n=p.getSize();h=n.width,g=n.height}let y=s.count??s.means.shape[0],b=h*g;if(b<y)throw Error(`SOG texture contains ${b} texels, but metadata references ${y} splats.`);let x=v[0],S=v[1],C=v[2],w,E,D=0,O=0,k;if(s.shN&&v.length>=5&&(w=v[3],E=v[4],D=s.shN.bands?(s.shN.bands+1)**2-1:s.shN.shape[1]/3,O=s.shN.bands??Math.round(Math.sqrt(D+1)-1)),l>=2){let e=new Float32Array(768);s.scales.codebook&&e.set(s.scales.codebook.slice(0,256),0),s.sh0.codebook&&e.set(s.sh0.codebook.slice(0,256),256),s.shN?.codebook&&e.set(s.shN.codebook.slice(0,256),512),k=new i(e,768,1,T.TEXTUREFORMAT_R,n,!1,!1,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURETYPE_FLOAT,T.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY),k.wrapU=T.TEXTURE_CLAMP_ADDRESSMODE,k.wrapV=T.TEXTURE_CLAMP_ADDRESSMODE}let A=s.means.mins,j=s.means.maxs,M={version:l>=3?3:l===2?2:1,splatCount:y,shDegree:O,meansTextureL:p,meansTextureU:m,scalesTexture:x,quatsTexture:S,sh0Texture:C,shCentroidsTexture:w,shLabelsTexture:E,codebookTexture:k,meansMin:[A[0],A[1],A[2]],meansMax:[j[0],j[1],j[2]],scalesMin:Array.isArray(s.scales.mins)?[s.scales.mins[0],s.scales.mins[1],s.scales.mins[2]]:void 0,scalesMax:Array.isArray(s.scales.maxs)?[s.scales.maxs[0],s.scales.maxs[1],s.scales.maxs[2]]:void 0,sh0Min:Array.isArray(s.sh0.mins)?[s.sh0.mins[0],s.sh0.mins[1],s.sh0.mins[2],s.sh0.mins[3]]:void 0,sh0Max:Array.isArray(s.sh0.maxs)?[s.sh0.maxs[0],s.sh0.maxs[1],s.sh0.maxs[2],s.sh0.maxs[3]]:void 0,shnMin:typeof s.shN?.mins==`number`?s.shN.mins:void 0,shnMax:typeof s.shN?.maxs==`number`?s.shN.maxs:void 0,shCoeffCount:D,positions:_?ae(s,_[0].bits,_[1].bits,y):new Float32Array};return{mode:0,data:new ArrayBuffer(0),hasVertexColors:!1,shDegree:O,sogTextures:M,trainedWithAntialiasing:s.model===`antialiased`}}var B=`precision highp float;
attribute vec3 position;
void main() {
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,oe=`precision highp float;
precision highp int;

uniform sampler2D sogMeansLTex;
uniform sampler2D sogMeansUTex;
uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogSh0Tex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogMeansMin;
uniform vec3 sogMeansMax;
uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform vec4 sogSh0Min;
uniform vec4 sogSh0Max;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[4];

mat3 transposeM(mat3 m) {
    return mat3(m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]);
}

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 mL = texelFetch(sogMeansLTex, src, 0).xyz;
    vec3 mU = texelFetch(sogMeansUTex, src, 0).xyz;
    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);
    vec4 c0 = texelFetch(sogSh0Tex, src, 0);

    // Position: q16 = (u<<8)|l normalized; n = lerp(min,max,q16); pos = sign(n)*(exp(|n|)-1)
    vec3 q16 = (mU * 256.0 + mL) * (255.0 / 65535.0);
    vec3 nPos = mix(sogMeansMin, sogMeansMax, q16);
    vec3 center = sign(nPos) * (exp(abs(nPos)) - vec3(1.0));

    // Scale (v1: lerp+exp ; v2+: codebook lookup)
    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    // Quaternion (v1/v2: largest-omitted, mode in alpha as 252 + omitted-index ; v3: 24-bit exponential map in RGB)
    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    mat3 S2 = mat3(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    mat3 Sigma = R * S2 * transposeM(R);

    // Color (sh0)
    const float SH_C0 = 0.28209479177387814;
    vec3 colRgb;
    float colA;
    if (uVersion >= 2) {
        vec3 c3;
        c3.x = texelFetch(sogCodebookTex, ivec2(256 + int(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = texelFetch(sogCodebookTex, ivec2(256 + int(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = texelFetch(sogCodebookTex, ivec2(256 + int(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3(0.5) + c3 * SH_C0;
        if (uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            float a3 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        vec4 cLerp = mix(sogSh0Min, sogSh0Max, c0);
        colRgb = vec3(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    glFragData[0] = vec4(center, 1.0);
    glFragData[1] = vec4(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    glFragData[2] = vec4(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    glFragData[3] = vec4(clamp(colRgb, 0.0, 1.0), colA);
}
`,V=`
attribute position : vec3<f32>;
@vertex
fn main(input : VertexInputs) -> FragmentInputs {
    vertexOutputs.position = vec4<f32>(input.position.xy, 0.0, 1.0);
}
`,se=`
var sogMeansLTexSampler : sampler;
var sogMeansLTex : texture_2d<f32>;
var sogMeansUTexSampler : sampler;
var sogMeansUTex : texture_2d<f32>;
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogSh0TexSampler : sampler;
var sogSh0Tex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogMeansMin : vec3<f32>;
uniform sogMeansMax : vec3<f32>;
uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform sogSh0Min : vec4<f32>;
uniform sogSh0Max : vec4<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let mL : vec3<f32> = textureLoad(sogMeansLTex, src, 0).xyz;
    let mU : vec3<f32> = textureLoad(sogMeansUTex, src, 0).xyz;
    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);
    let c0 : vec4<f32> = textureLoad(sogSh0Tex, src, 0);

    let q16 : vec3<f32> = (mU * 256.0 + mL) * (255.0 / 65535.0);
    let nPos : vec3<f32> = mix(uniforms.sogMeansMin, uniforms.sogMeansMax, q16);
    let center : vec3<f32> = sign(nPos) * (exp(abs(nPos)) - vec3<f32>(1.0));

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );
    let S2 : mat3x3<f32> = mat3x3<f32>(
        4.0 * splatScale.x * splatScale.x, 0.0, 0.0,
        0.0, 4.0 * splatScale.y * splatScale.y, 0.0,
        0.0, 0.0, 4.0 * splatScale.z * splatScale.z
    );
    let Sigma : mat3x3<f32> = R * S2 * transpose(R);

    let SH_C0 : f32 = 0.28209479177387814;
    var colRgb : vec3<f32>;
    var colA : f32;
    if (uniforms.uVersion >= 2) {
        var c3 : vec3<f32>;
        c3.x = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.x * 255.0 + 0.5), 0), 0).r;
        c3.y = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.y * 255.0 + 0.5), 0), 0).r;
        c3.z = textureLoad(sogCodebookTex, vec2<i32>(256 + i32(c0.z * 255.0 + 0.5), 0), 0).r;
        colRgb = vec3<f32>(0.5) + c3 * SH_C0;
        if (uniforms.uVersion >= 3) {
            // v3 opacity is (a / 204)^2 and can reach 1.5625: kept unclamped (half-float color target), the final blend alpha is clamped when drawing
            let a3 : f32 = c0.w * 255.0 / 204.0;
            colA = a3 * a3;
        } else {
            colA = c0.w;
        }
    } else {
        let cLerp : vec4<f32> = mix(uniforms.sogSh0Min, uniforms.sogSh0Max, c0);
        colRgb = vec3<f32>(0.5) + cLerp.xyz * SH_C0;
        colA = 1.0 / (1.0 + exp(-cLerp.w));
    }

    fragmentOutputs.fragData0 = vec4<f32>(center, 1.0);
    fragmentOutputs.fragData1 = vec4<f32>(Sigma[0][0], Sigma[0][1], Sigma[0][2], Sigma[1][1]);
    fragmentOutputs.fragData2 = vec4<f32>(Sigma[1][2], Sigma[2][2], 0.0, 0.0);
    fragmentOutputs.fragData3 = vec4<f32>(clamp(colRgb, vec3<f32>(0.0), vec3<f32>(1.0)), colA);
}
`,ce=`gsSogRotDecodeToWorkBuffer`,le=`precision highp float;
precision highp int;

uniform sampler2D sogScalesTex;
uniform sampler2D sogQuatsTex;
uniform sampler2D sogCodebookTex;

uniform vec3 sogScalesMin;
uniform vec3 sogScalesMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int k = global - uOffset + uSourceOffset;
    ivec2 src = ivec2(k - (k / uSrcWidth) * uSrcWidth, k / uSrcWidth);

    vec3 sRaw = texelFetch(sogScalesTex, src, 0).xyz;
    vec4 qRaw = texelFetch(sogQuatsTex, src, 0);

    vec3 splatScale;
    if (uVersion >= 2) {
        vec3 sIdx = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.x), 0), 0).r);
        splatScale.y = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.y), 0), 0).r);
        splatScale.z = exp(texelFetch(sogCodebookTex, ivec2(int(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(sogScalesMin, sogScalesMax, sRaw));
    }

    vec4 quat;
    if (uVersion >= 3) {
        vec3 qp = (floor(qRaw.xyz * 255.0 + 0.5) - vec3(128.0)) / 127.0;
        float qr = length(qp);
        float qTheta = 1.5707963267948966 * qr;
        float qk = qr > 0.0 ? sin(qTheta) / qr : 0.0;
        quat = vec4(cos(qTheta), qp * qk);
    } else {
        const float invSqrt2 = 0.70710678118;
        vec3 qabc = (qRaw.xyz - vec3(0.5)) * 2.0 * invSqrt2;
        int qMode = int(qRaw.w * 255.0 + 0.5) - 252;
        float qd = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    float qw = quat.x, qx = quat.y, qy = quat.z, qz = quat.w;
    mat3 R = mat3(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    glFragData[0] = vec4(R[0], R[1].x);
    glFragData[1] = vec4(R[1].y, R[1].z, R[2].x, R[2].y);
    glFragData[2] = vec4(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,ue=`
var sogScalesTexSampler : sampler;
var sogScalesTex : texture_2d<f32>;
var sogQuatsTexSampler : sampler;
var sogQuatsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogScalesMin : vec3<f32>;
uniform sogScalesMax : vec3<f32>;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let k : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;
    let src : vec2<i32> = vec2<i32>(k - (k / uniforms.uSrcWidth) * uniforms.uSrcWidth, k / uniforms.uSrcWidth);

    let sRaw : vec3<f32> = textureLoad(sogScalesTex, src, 0).xyz;
    let qRaw : vec4<f32> = textureLoad(sogQuatsTex, src, 0);

    var splatScale : vec3<f32>;
    if (uniforms.uVersion >= 2) {
        let sIdx : vec3<f32> = floor(sRaw * 255.0 + 0.5);
        splatScale.x = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.x), 0), 0).r);
        splatScale.y = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.y), 0), 0).r);
        splatScale.z = exp(textureLoad(sogCodebookTex, vec2<i32>(i32(sIdx.z), 0), 0).r);
    } else {
        splatScale = exp(mix(uniforms.sogScalesMin, uniforms.sogScalesMax, sRaw));
    }

    var quat : vec4<f32>;
    if (uniforms.uVersion >= 3) {
        let qp : vec3<f32> = (floor(qRaw.xyz * 255.0 + 0.5) - vec3<f32>(128.0)) / 127.0;
        let qr : f32 = length(qp);
        let qTheta : f32 = 1.5707963267948966 * qr;
        var qk : f32 = 0.0;
        if (qr > 0.0) {
            qk = sin(qTheta) / qr;
        }
        quat = vec4<f32>(cos(qTheta), qp * qk);
    } else {
        let invSqrt2 : f32 = 0.70710678118;
        let qabc : vec3<f32> = (qRaw.xyz - vec3<f32>(0.5)) * 2.0 * invSqrt2;
        let qMode : i32 = i32(qRaw.w * 255.0 + 0.5) - 252;
        let qd : f32 = sqrt(max(0.0, 1.0 - dot(qabc, qabc)));
        if (qMode == 0) {
            quat = vec4<f32>(qd, qabc.x, qabc.y, qabc.z);
        } else if (qMode == 1) {
            quat = vec4<f32>(qabc.x, qd, qabc.y, qabc.z);
        } else if (qMode == 2) {
            quat = vec4<f32>(qabc.x, qabc.y, qd, qabc.z);
        } else {
            quat = vec4<f32>(qabc.x, qabc.y, qabc.z, qd);
        }
    }

    let qw : f32 = quat.x;
    let qx : f32 = quat.y;
    let qy : f32 = quat.z;
    let qz : f32 = quat.w;
    let R : mat3x3<f32> = mat3x3<f32>(
        1.0 - 2.0 * (qy * qy + qz * qz), 2.0 * (qx * qy + qw * qz), 2.0 * (qx * qz - qw * qy),
        2.0 * (qx * qy - qw * qz), 1.0 - 2.0 * (qx * qx + qz * qz), 2.0 * (qy * qz + qw * qx),
        2.0 * (qx * qz + qw * qy), 2.0 * (qy * qz - qw * qx), 1.0 - 2.0 * (qx * qx + qy * qy)
    );

    fragmentOutputs.fragData0 = vec4<f32>(R[0], R[1].x);
    fragmentOutputs.fragData1 = vec4<f32>(R[1].y, R[1].z, R[2].x, R[2].y);
    fragmentOutputs.fragData2 = vec4<f32>(R[2].z, 2.0 * splatScale.x, 2.0 * splatScale.y, 2.0 * splatScale.z);
}
`,de=`gsSogShDecodeToWorkBuffer`,et=`precision highp float;
precision highp int;

uniform sampler2D sogShLabelsTex;
uniform sampler2D sogShCentroidsTex;
uniform sampler2D sogCodebookTex;
uniform float sogShnMin;
uniform float sogShnMax;
uniform int uVersion;
uniform int uOffset;
uniform int uSourceOffset;
uniform int uCount;
uniform int uDestWidth;
uniform int uSrcWidth;
uniform int uCoeffs;
uniform int uShTextureIndex;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int global = p.y * uDestWidth + p.x;
    if (global < uOffset || global >= uOffset + uCount) {
        discard;
    }
    int kLocal = global - uOffset + uSourceOffset;

    // Label for this source splat (16-bit in r,g for v2 ; 24-bit in r,g,b for v3), indexed over the labels texture's own width.
    ivec2 lsz = textureSize(sogShLabelsTex, 0);
    ivec2 lsrc = ivec2(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    vec4 labelRaw = texelFetch(sogShLabelsTex, lsrc, 0);
    int n = int(labelRaw.r * 255.0 + 0.5) + int(labelRaw.g * 255.0 + 0.5) * 256;
    if (uVersion >= 3) {
        n += int(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    int u = (n - (n / 64) * 64) * uCoeffs;
    int v = n / 64;

    uint packed0 = 0u;
    uint packed1 = 0u;
    uint packed2 = 0u;
    uint packed3 = 0u;

    for (int b = 0; b < 16; b++) {
        int s = uShTextureIndex * 16 + b; // flat SH scalar index
        int kc = s / 3;                    // higher-order coefficient (0-based)
        int j = s - kc * 3;                // channel (0=r,1=g,2=b)
        float byteVal = 128.0;             // neutral (decompose(128) ~= 0)
        if (kc < uCoeffs) {
            vec4 centroidRaw = texelFetch(sogShCentroidsTex, ivec2(u + kc, v), 0);
            float ch = (j == 0) ? centroidRaw.r : ((j == 1) ? centroidRaw.g : centroidRaw.b);
            float coeff;
            if (uVersion >= 2) {
                int cidx = int(ch * 255.0 + 0.5);
                coeff = texelFetch(sogCodebookTex, ivec2(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(sogShnMin, sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        uint bv = uint(byteVal + 0.5);
        int comp = b / 4;
        uint contrib = bv << uint((b - comp * 4) * 8);
        if (comp == 0) { packed0 |= contrib; }
        else if (comp == 1) { packed1 |= contrib; }
        else if (comp == 2) { packed2 |= contrib; }
        else { packed3 |= contrib; }
    }
    outSh = uvec4(packed0, packed1, packed2, packed3);
}
`,tt=`
var sogShLabelsTexSampler : sampler;
var sogShLabelsTex : texture_2d<f32>;
var sogShCentroidsTexSampler : sampler;
var sogShCentroidsTex : texture_2d<f32>;
var sogCodebookTexSampler : sampler;
var sogCodebookTex : texture_2d<f32>;

uniform sogShnMin : f32;
uniform sogShnMax : f32;
uniform uVersion : i32;
uniform uOffset : i32;
uniform uSourceOffset : i32;
uniform uCount : i32;
uniform uDestWidth : i32;
uniform uSrcWidth : i32;
uniform uCoeffs : i32;
uniform uShTextureIndex : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    let global : i32 = p.y * uniforms.uDestWidth + p.x;
    if (global < uniforms.uOffset || global >= uniforms.uOffset + uniforms.uCount) {
        discard;
    }
    let kLocal : i32 = global - uniforms.uOffset + uniforms.uSourceOffset;

    let lsz : vec2<i32> = vec2<i32>(textureDimensions(sogShLabelsTex, 0));
    let lsrc : vec2<i32> = vec2<i32>(kLocal - (kLocal / lsz.x) * lsz.x, kLocal / lsz.x);
    let labelRaw : vec4<f32> = textureLoad(sogShLabelsTex, lsrc, 0);
    var n : i32 = i32(labelRaw.r * 255.0 + 0.5) + i32(labelRaw.g * 255.0 + 0.5) * 256;
    if (uniforms.uVersion >= 3) {
        n = n + i32(labelRaw.b * 255.0 + 0.5) * 65536;
    }
    let u : i32 = (n - (n / 64) * 64) * uniforms.uCoeffs;
    let v : i32 = n / 64;

    var packed : array<u32, 4> = array<u32, 4>(0u, 0u, 0u, 0u);

    for (var b : i32 = 0; b < 16; b = b + 1) {
        let s : i32 = uniforms.uShTextureIndex * 16 + b;
        let kc : i32 = s / 3;
        let j : i32 = s - kc * 3;
        var byteVal : f32 = 128.0;
        if (kc < uniforms.uCoeffs) {
            let centroidRaw : vec4<f32> = textureLoad(sogShCentroidsTex, vec2<i32>(u + kc, v), 0);
            var ch : f32 = centroidRaw.b;
            if (j == 0) { ch = centroidRaw.r; } else if (j == 1) { ch = centroidRaw.g; }
            var coeff : f32;
            if (uniforms.uVersion >= 2) {
                let cidx : i32 = i32(ch * 255.0 + 0.5);
                coeff = textureLoad(sogCodebookTex, vec2<i32>(512 + cidx, 0), 0).r;
            } else {
                coeff = mix(uniforms.sogShnMin, uniforms.sogShnMax, ch);
            }
            byteVal = clamp(coeff * 127.5 + 127.5, 0.0, 255.0);
        }
        let bv : u32 = u32(byteVal + 0.5);
        let comp : i32 = b / 4;
        packed[comp] = packed[comp] | (bv << u32((b - comp * 4) * 8));
    }
    fragmentOutputs.fragData0 = vec4<u32>(packed[0], packed[1], packed[2], packed[3]);
}
`,nt=`gsWorkBufferRelayout`,rt=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform sampler2D uSrc3;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged):
//   uSrcBaseOffset — added to the map's (region-local) source index so pass 1 reads the correct GLOBAL atlas texel.
//   uDstBaseRow    — subtracted from the atlas destination row so pass 2's identity copy reads the region-local temp.
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[4];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
    glFragData[3] = texelFetch(uSrc3, s, 0);
}
`,it=`gsWorkBufferShCopy`,at=`precision highp float;
precision highp int;
precision highp usampler2D;

uniform sampler2D uMapTex;
uniform usampler2D uSrcSh;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out uvec4 outSh;

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    outSh = texelFetch(uSrcSh, s, 0);
}
`,ot=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
// Integer source sampled via textureLoad only — NO paired sampler (a sampler on a Uint texture fails WebGPU
// validation: "None of the supported sample types (Uint)"). Mirrors the draw shader's shTexture0 declaration.
var uSrcSh : texture_2d<u32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    // Wrap in an explicit vec4<u32> so the WGSL processor emits an integer fragData location (its detection keys
    // off a literal vec4<u32>/vec4u in the assignment; a bare textureLoad(...) would default to vec4<f32>).
    fragmentOutputs.fragData0 = vec4<u32>(textureLoad(uSrcSh, s, 0));
}
`,st=`gsWorkBufferRotCopy`,ct=`precision highp float;
precision highp int;

uniform sampler2D uMapTex;
uniform sampler2D uSrc0;
uniform sampler2D uSrc1;
uniform sampler2D uSrc2;
uniform int uDstWidth;
uniform int uSrcWidth;
uniform int uUseMap;
uniform int uSrcBaseOffset;
uniform int uDstBaseRow;

layout(location = 0) out vec4 glFragData[3];

void main() {
    ivec2 p = ivec2(gl_FragCoord.xy);
    int srcIdx;
    if (uUseMap == 1) {
        float m = texelFetch(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uSrcBaseOffset + int(m + 0.5);
    } else {
        srcIdx = (p.y - uDstBaseRow) * uDstWidth + p.x;
    }
    ivec2 s = ivec2(srcIdx - (srcIdx / uSrcWidth) * uSrcWidth, srcIdx / uSrcWidth);
    glFragData[0] = texelFetch(uSrc0, s, 0);
    glFragData[1] = texelFetch(uSrc1, s, 0);
    glFragData[2] = texelFetch(uSrc2, s, 0);
}
`,lt=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
}
`,ut=`
var uMapTexSampler : sampler;
var uMapTex : texture_2d<f32>;
var uSrc0Sampler : sampler;
var uSrc0 : texture_2d<f32>;
var uSrc1Sampler : sampler;
var uSrc1 : texture_2d<f32>;
var uSrc2Sampler : sampler;
var uSrc2 : texture_2d<f32>;
var uSrc3Sampler : sampler;
var uSrc3 : texture_2d<f32>;

uniform uDstWidth : i32;
uniform uSrcWidth : i32;
uniform uUseMap : i32;
// Region-scoped relayout (hosted compound atlas), both default 0 (standalone square path unchanged).
uniform uSrcBaseOffset : i32;
uniform uDstBaseRow : i32;

@fragment
fn main(input : FragmentInputs) -> FragmentOutputs {
    let p : vec2<i32> = vec2<i32>(i32(fragmentInputs.position.x), i32(fragmentInputs.position.y));
    var srcIdx : i32;
    if (uniforms.uUseMap == 1) {
        let m : f32 = textureLoad(uMapTex, p, 0).r;
        if (m < 0.0) {
            discard;
        }
        srcIdx = uniforms.uSrcBaseOffset + i32(m + 0.5);
    } else {
        srcIdx = (p.y - uniforms.uDstBaseRow) * uniforms.uDstWidth + p.x;
    }
    let s : vec2<i32> = vec2<i32>(srcIdx - (srcIdx / uniforms.uSrcWidth) * uniforms.uSrcWidth, srcIdx / uniforms.uSrcWidth);
    fragmentOutputs.fragData0 = textureLoad(uSrc0, s, 0);
    fragmentOutputs.fragData1 = textureLoad(uSrc1, s, 0);
    fragmentOutputs.fragData2 = textureLoad(uSrc2, s, 0);
    fragmentOutputs.fragData3 = textureLoad(uSrc3, s, 0);
}
`;function H(e){let t=!!e.textureHalfFloatRender;return{cov:t?T.TEXTURETYPE_HALF_FLOAT:T.TEXTURETYPE_FLOAT,color:t?T.TEXTURETYPE_HALF_FLOAT:e.textureFloatRender?T.TEXTURETYPE_FLOAT:T.TEXTURETYPE_UNSIGNED_BYTE,rotation:t?T.TEXTURETYPE_HALF_FLOAT:T.TEXTURETYPE_FLOAT}}var U=e=>e===T.TEXTURETYPE_FLOAT?16:e===T.TEXTURETYPE_HALF_FLOAT?8:4;function dt(e,t,n){let r=H(e);return 16+2*U(r.cov)+U(r.color)+t*16+(n?3*U(r.rotation):0)}var en=class{get supportsAsyncCentersReadback(){let e=this._scene.getEngine();if(e.isWebGPU)return!0;let t=e;return!!t._gl&&typeof t._readPixelsAsync==`function`&&(t.webGLVersion??0)>=2}get textureSize(){return this._textureSize}get textures(){return this._mrt.textures}get shTextures(){return this._shMrts.map(e=>e.textures[0])}get rotationTextures(){return this._rotMrt?this._rotMrt.textures:[]}constructor(e,t,n,r,i){if(this._copyMaterial=null,this._relayoutMapData=null,this._relayoutMapTexture=null,this._backupMrt=null,this._disposed=!1,this._colorsSupportOverUnity=!0,this._readFbo=null,this._shMrts=[],this._ownsShMrts=!1,this._shMaterial=null,this._shCopyMaterial=null,this._backupShMrts=null,this._rotMrt=null,this._ownsRotMrt=!1,this._rotMaterial=null,this._rotCopyMaterial=null,this._backupRotMrt=null,this._scene=e,this._shaderLanguage=+!!e.getEngine().isWebGPU,this._capacity=Math.max(1,t),n?(this._mrt=n.mrt,this._textureSize=n.width,this._baseOffset=n.baseOffset,this._ownsMrt=!1):(this._textureSize=Math.max(1,Math.ceil(Math.sqrt(Math.max(1,t)))),this._baseOffset=0,this._ownsMrt=!0,this._mrt=this._createMrt(`gsWorkBuffer`,!0)),r&&r.textureCount>0){if(r.externalMrts)this._shMrts=r.externalMrts.slice(0,r.textureCount),this._ownsShMrts=!1;else{for(let e=0;e<r.textureCount;e++)this._shMrts.push(this._createShMrt(`gsWorkBufferSh${e}`,!0));this._ownsShMrts=!0}this._shMaterial=this._createShMaterial()}i&&(i.externalMrt?(this._rotMrt=i.externalMrt,this._ownsRotMrt=!1):(this._rotMrt=this._createRotMrt(`gsWorkBufferRot`,!0),this._ownsRotMrt=!0),this._rotMaterial=this._createRotMaterial()),this._material=this._createMaterial(),this._quad=this._createQuad(),this._quad.material=this._material,this._ownsMrt||this.isRelayoutReady()}rebindAtlas(e){this._ownsMrt||(this._mrt=e)}rebindShAtlas(e){!this._ownsShMrts&&e&&this._shMrts.length&&(this._shMrts=e.slice(0,this._shMrts.length))}rebindRotAtlas(e){!this._ownsRotMrt&&e&&this._rotMrt&&(this._rotMrt=e)}setBaseOffset(e){this._ownsMrt||(this._baseOffset=e)}get canBackup(){return this._disposed||this._ownsMrt?!1:this.isRelayoutReady()}backupRegion(){if(this._disposed||this._ownsMrt)return;if(!this.isRelayoutReady()){n.Warn(`GaussianSplattingWorkBuffer: backup skipped because the copy shaders are not ready; streamed region data may be lost on the atlas rebuild.`);return}let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),r=Math.floor(this._baseOffset/e);if(this._backupMrt||=this._createMrt(`gsAtlasBackup`,!1,e,t),this._renderRelayoutPass(this._backupMrt,this._mrt.textures,this._mrt.textures[0],0,e,e,0,-r),this._shMrts.length&&this._shCopyMaterial){this._backupShMrts||=this._shMrts.map((n,r)=>this._createShMrt(`gsShAtlasBackup${r}`,!1,e,t));for(let t=0;t<this._shMrts.length;t++)this._renderShCopyPass(this._backupShMrts[t],this._shMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,-r)}this._rotMrt&&this._rotCopyMaterial&&(this._backupRotMrt||=this._createRotMrt(`gsRotAtlasBackup`,!1,e,t),this._renderRotCopyPass(this._backupRotMrt,this._rotMrt.textures,this._mrt.textures[0],0,e,e,0,-r)),this._quad.material=this._material}restoreRegion(){if(this._disposed||this._ownsMrt||!this._backupMrt||!this._copyMaterial)return;let e=this._textureSize,t=Math.max(1,Math.floor(this._capacity/e)),n=Math.floor(this._baseOffset/e),r=this._scene.getEngine();r.enableScissor(0,n,e,t);try{if(this._renderRelayoutPass(this._mrt,this._backupMrt.textures,this._backupMrt.textures[0],0,e,e,0,n),this._backupShMrts&&this._shMrts.length&&this._shCopyMaterial)for(let t=0;t<this._shMrts.length&&t<this._backupShMrts.length;t++)this._renderShCopyPass(this._shMrts[t],this._backupShMrts[t].textures[0],this._mrt.textures[0],0,e,e,0,n);this._backupRotMrt&&this._rotMrt&&this._rotCopyMaterial&&this._renderRotCopyPass(this._rotMrt,this._backupRotMrt.textures,this._mrt.textures[0],0,e,e,0,n)}finally{r.disableScissor(),this._quad.material=this._material}if(this._backupMrt.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}this._backupRotMrt?.dispose(),this._backupRotMrt=null}_createMrt(e,t,n=this._textureSize,r=this._textureSize){let i=H(this._scene.getEngine()._caps),a=i.cov,o=i.color;this._colorsSupportOverUnity=o!==T.TEXTURETYPE_UNSIGNED_BYTE;let s=new E(e,{width:n,height:r},4,this._scene,{types:[T.TEXTURETYPE_FLOAT,a,a,o],samplingModes:[T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURE_NEAREST_SAMPLINGMODE],formats:[T.TEXTUREFORMAT_RGBA,T.TEXTUREFORMAT_RGBA,T.TEXTUREFORMAT_RGBA,T.TEXTUREFORMAT_RGBA],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}Centers`,`${e}CovA`,`${e}CovB`,`${e}Colors`]);return s.clearColor=new h(0,0,0,0),s.renderList=[],t&&s.onClearObservable.add(()=>{}),s}_createShMrt(e,t,n=this._textureSize,r=this._textureSize){let i=new E(e,{width:n,height:r},1,this._scene,{types:[T.TEXTURETYPE_UNSIGNED_INTEGER],formats:[T.TEXTUREFORMAT_RGBA_INTEGER],samplingModes:[T.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[e]);return i.clearColor=new h(0,0,0,0),i.renderList=[],t&&i.onClearObservable.add(()=>{}),i}_createRotMrt(e,t,n=this._textureSize,r=this._textureSize){let i=H(this._scene.getEngine()._caps).rotation,a=new E(e,{width:n,height:r},3,this._scene,{types:[i,i,i],formats:[T.TEXTUREFORMAT_RGBA,T.TEXTUREFORMAT_RGBA,T.TEXTUREFORMAT_RGBA],samplingModes:[T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURE_NEAREST_SAMPLINGMODE],generateDepthBuffer:!1,generateDepthTexture:!1,generateMipMaps:!1},[`${e}A`,`${e}B`,`${e}Scale`]);return a.clearColor=new h(0,0,0,0),a.renderList=[],t&&a.onClearObservable.add(()=>{}),a}_colorTargetSupportsOverUnity(){let e=this._mrt.textures[3]?.getInternalTexture()?.type;return e===void 0?this._colorsSupportOverUnity:e===T.TEXTURETYPE_HALF_FLOAT||e===T.TEXTURETYPE_FLOAT}async decodeAsync(e,t,n,r){if(this._disposed)return;if(e.version>=3&&!this._colorTargetSupportsOverUnity())throw Error(`SOG version 3 requires a half-float or float renderable color target, which this device does not support.`);let i=n??0,a=r??e.splatCount-i;if(n!==void 0||r!==void 0){if(!Number.isSafeInteger(e.splatCount)||e.splatCount<0||!Number.isSafeInteger(i)||i<0||!Number.isSafeInteger(a)||a<0||i+a>e.splatCount||!Number.isSafeInteger(t)||t<0||t+a>this._capacity)throw RangeError(`GaussianSplattingWorkBuffer: invalid source or destination decode range.`);if(a===0)return}this._applyPack(e,i,a);let o=this._shMaterial!==null&&this._shMrts.length>0;o&&this._applyShPack(e,i,a);let s=this._rotMaterial!==null&&this._rotMrt!==null;s&&this._applyRotPack(e,i,a),await new Promise(e=>{let n=()=>{if(this._disposed){e();return}if(!this._material.isReady(this._quad)||o&&!this._shMaterial.isReady(this._quad)||s&&!this._rotMaterial.isReady(this._quad)){this._scene.onBeforeRenderObservable.addOnce(n);return}let r=this._textureSize,i=this._baseOffset+t;this._material.setInt(`uOffset`,i),o&&this._shMaterial.setInt(`uOffset`,i),s&&this._rotMaterial.setInt(`uOffset`,i);let c=Math.floor(i/r),l=Math.max(1,Math.ceil((i+a)/r)-c),u=this._scene.getEngine();u.enableScissor(0,c,r,l);try{if(this._quad.material=this._material,this._mrt.renderList=[this._quad],this._mrt.render(),o){for(let e=0;e<this._shMrts.length;e++)this._shMaterial.setInt(`uShTextureIndex`,e),this._quad.material=this._shMaterial,this._shMrts[e].renderList=[this._quad],this._shMrts[e].render();this._quad.material=this._material}s&&(this._quad.material=this._rotMaterial,this._rotMrt.renderList=[this._quad],this._rotMrt.render(),this._quad.material=this._material)}finally{u.disableScissor()}e()};this._scene.onBeforeRenderObservable.addOnce(n)})}isRelayoutReady(){if(this._disposed)return!1;this._copyMaterial||=this._createCopyMaterial(),this._shMrts.length&&!this._shCopyMaterial&&(this._shCopyMaterial=this._createShCopyMaterial()),this._rotMrt&&!this._rotCopyMaterial&&(this._rotCopyMaterial=this._createRotCopyMaterial()),this._bindCopyMaterialsToAtlas();let e=this._shMrts.length===0||this._shCopyMaterial!==null&&this._shCopyMaterial.isReady(this._quad),t=!this._rotMrt||this._rotCopyMaterial!==null&&this._rotCopyMaterial.isReady(this._quad);return this._copyMaterial.isReady(this._quad)&&e&&t}_bindCopyMaterialsToAtlas(){let e=this._mrt.textures;if(this._copyMaterial&&(this._copyMaterial.setTexture(`uMapTex`,e[0]),this._copyMaterial.setTexture(`uSrc0`,e[0]),this._copyMaterial.setTexture(`uSrc1`,e[1]),this._copyMaterial.setTexture(`uSrc2`,e[2]),this._copyMaterial.setTexture(`uSrc3`,e[3])),this._shCopyMaterial&&this._shMrts.length&&(this._shCopyMaterial.setTexture(`uMapTex`,e[0]),this._shCopyMaterial.setTexture(`uSrcSh`,this._shMrts[0].textures[0])),this._rotCopyMaterial&&this._rotMrt){let t=this._rotMrt.textures;this._rotCopyMaterial.setTexture(`uMapTex`,e[0]),this._rotCopyMaterial.setTexture(`uSrc0`,t[0]),this._rotCopyMaterial.setTexture(`uSrc1`,t[1]),this._rotCopyMaterial.setTexture(`uSrc2`,t[2])}}relayoutSync(e){if(this._disposed||!this._copyMaterial)return;let t=this._textureSize,n=t,r=this._ownsMrt?t:Math.max(1,Math.floor(this._capacity/t));this._relayoutMapData||=new Float32Array(n*r);let a=this._relayoutMapData;a.fill(-1),a.set(e.subarray(0,Math.min(e.length,a.length))),this._relayoutMapTexture?this._relayoutMapTexture.update(a):this._relayoutMapTexture=new i(a,n,r,T.TEXTUREFORMAT_R,this._scene,!1,!1,T.TEXTURE_NEAREST_SAMPLINGMODE,T.TEXTURETYPE_FLOAT,T.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY);let o=this._relayoutMapTexture;if(this._ownsMrt){let e=this._createMrt(`gsRelayoutTemp`,!1);try{this._renderRelayoutPass(e,this._mrt.textures,o,1),this._renderRelayoutPass(this._mrt,e.textures,o,0)}finally{e.dispose()}if(this._shMrts.length&&this._shCopyMaterial)for(let e=0;e<this._shMrts.length;e++){let t=this._createShMrt(`gsShRelayoutTemp`,!1);try{this._renderShCopyPass(t,this._shMrts[e].textures[0],o,1),this._renderShCopyPass(this._shMrts[e],t.textures[0],o,0)}finally{t.dispose()}}if(this._rotMrt&&this._rotCopyMaterial){let e=this._createRotMrt(`gsRotRelayoutTemp`,!1);try{this._renderRotCopyPass(e,this._rotMrt.textures,o,1),this._renderRotCopyPass(this._rotMrt,e.textures,o,0)}finally{e.dispose()}}this._quad.material=this._material;return}let s=Math.floor(this._baseOffset/t),c=r,l=this._scene.getEngine(),u=this._createMrt(`gsRelayoutTemp`,!1,t,c),d=this._shMrts.length&&this._shCopyMaterial?this._shMrts.map((e,n)=>this._createShMrt(`gsShRelayoutTemp${n}`,!1,t,c)):[],f=this._rotMrt&&this._rotCopyMaterial?this._createRotMrt(`gsRotRelayoutTemp`,!1,t,c):null;try{this._renderRelayoutPass(u,this._mrt.textures,o,1,t,t,this._baseOffset,0);for(let e=0;e<d.length;e++)this._renderShCopyPass(d[e],this._shMrts[e].textures[0],o,1,t,t,this._baseOffset,0);f&&this._renderRotCopyPass(f,this._rotMrt.textures,o,1,t,t,this._baseOffset,0),l.enableScissor(0,s,t,c);try{this._renderRelayoutPass(this._mrt,u.textures,o,0,t,t,0,s);for(let e=0;e<d.length;e++)this._renderShCopyPass(this._shMrts[e],d[e].textures[0],o,0,t,t,0,s);f&&this._renderRotCopyPass(this._rotMrt,f.textures,o,0,t,t,0,s)}finally{l.disableScissor()}}finally{u.dispose();for(let e of d)e.dispose();f?.dispose(),this._quad.material=this._material}}_renderRelayoutPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._copyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setTexture(`uSrc3`,t[3]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createCopyMaterial(){let e=this._shaderLanguage===1,t=new u(nt,this._scene,{vertexSource:e?V:B,fragmentSource:e?ut:rt},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`,`uSrc3`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderShCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._shCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrcSh`,t),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createShCopyMaterial(){let e=this._shaderLanguage===1,t=new u(it,this._scene,{vertexSource:e?V:B,fragmentSource:e?ot:at},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrcSh`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_renderRotCopyPass(e,t,n,r,i=this._textureSize,a=this._textureSize,o=0,s=0){let c=this._rotCopyMaterial;c.setTexture(`uMapTex`,n),c.setTexture(`uSrc0`,t[0]),c.setTexture(`uSrc1`,t[1]),c.setTexture(`uSrc2`,t[2]),c.setInt(`uDstWidth`,i),c.setInt(`uSrcWidth`,a),c.setInt(`uUseMap`,r),c.setInt(`uSrcBaseOffset`,o),c.setInt(`uDstBaseRow`,s),this._quad.material=c,e.renderList=[this._quad],e.render()}_createRotCopyMaterial(){let e=this._shaderLanguage===1,t=new u(st,this._scene,{vertexSource:e?V:B,fragmentSource:e?lt:ct},{attributes:[`position`],uniforms:[`uDstWidth`,`uSrcWidth`,`uUseMap`,`uSrcBaseOffset`,`uDstBaseRow`],samplers:[`uMapTex`,`uSrc0`,`uSrc1`,`uSrc2`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}async readCentersRangeAsync(e,t){if(this._disposed||t<=0||!this.supportsAsyncCentersReadback)return null;let n=this._textureSize,r=this._baseOffset+e,i=Math.floor(r/n),a=Math.ceil((r+t)/n)-i,o=(r-i*n)*4,s=o+t*4,c=this._mrt.textures[0],l=this._scene.getEngine();if(l.isWebGPU){let e=await c.readPixels(0,0,null,!0,!0,0,i,n,a);if(this._disposed||!e)return null;let t=e instanceof Float32Array?e:new Float32Array(e.buffer,e.byteOffset,e.byteLength/4);return t.length>=s?t.subarray(o,s):null}let u=l,d=u._gl,f=c.getInternalTexture()?._hardwareTexture?.underlyingResource;if(!f)return null;let p=new Float32Array(n*a*4);this._readFbo||=d.createFramebuffer();let m=u._currentFramebuffer;d.bindFramebuffer(d.FRAMEBUFFER,this._readFbo),d.framebufferTexture2D(d.FRAMEBUFFER,d.COLOR_ATTACHMENT0,d.TEXTURE_2D,f,0),d.readBuffer(d.COLOR_ATTACHMENT0);let h=u._readPixelsAsync(0,i,n,a,d.RGBA,d.FLOAT,p);return d.bindFramebuffer(d.FRAMEBUFFER,m),m||d.readBuffer(d.BACK),!h||(await h,this._disposed||p.length<s)?null:p.subarray(o,s)}dispose(){if(this._disposed=!0,this._readFbo&&=(this._scene.getEngine()._gl?.deleteFramebuffer(this._readFbo),null),this._quad.dispose(),this._material.dispose(!0,!1),this._shMaterial?.dispose(!0,!1),this._rotMaterial?.dispose(!0,!1),this._copyMaterial?.dispose(!0,!1),this._shCopyMaterial?.dispose(!0,!1),this._rotCopyMaterial?.dispose(!0,!1),this._relayoutMapTexture?.dispose(),this._backupMrt?.dispose(),this._backupMrt=null,this._backupShMrts){for(let e of this._backupShMrts)e.dispose();this._backupShMrts=null}if(this._backupRotMrt?.dispose(),this._backupRotMrt=null,this._ownsMrt&&this._mrt.dispose(),this._ownsShMrts)for(let e of this._shMrts)e.dispose();this._shMrts=[],this._ownsRotMrt&&this._rotMrt?.dispose(),this._rotMrt=null}_createQuad(){let e=new t(`gsWorkBufferQuad`,this._scene),n=new a;return n.positions=[-1,-1,0,3,-1,0,-1,3,0],n.indices=[0,1,2],n.applyToMesh(e),this._scene.removeMesh(e),e}_createMaterial(){let e=this._shaderLanguage===1,t=new u(`gsSogDecode`,this._scene,{vertexSource:e?V:B,fragmentSource:e?se:oe},{attributes:[`position`],uniforms:[`sogMeansMin`,`sogMeansMax`,`sogScalesMin`,`sogScalesMax`,`sogSh0Min`,`sogSh0Max`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogMeansLTex`,`sogMeansUTex`,`sogScalesTex`,`sogQuatsTex`,`sogSh0Tex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyPack(e,t,n){let r=this._material,i=e.meansTextureL.getSize().width;r.setTexture(`sogMeansLTex`,e.meansTextureL),r.setTexture(`sogMeansUTex`,e.meansTextureU),r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogSh0Tex`,e.sh0Texture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.sh0Texture),r.setVector3(`sogMeansMin`,new l(e.meansMin[0],e.meansMin[1],e.meansMin[2])),r.setVector3(`sogMeansMax`,new l(e.meansMax[0],e.meansMax[1],e.meansMax[2]));let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new l(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new l(o[0],o[1],o[2]));let s=e.sh0Min??[0,0,0,0],c=e.sh0Max??[0,0,0,0];r.setVector4(`sogSh0Min`,new f(s[0],s[1],s[2],s[3])),r.setVector4(`sogSh0Max`,new f(c[0],c[1],c[2],c[3])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}_createShMaterial(){let e=this._shaderLanguage===1,t=new u(de,this._scene,{vertexSource:e?V:B,fragmentSource:e?tt:et},{attributes:[`position`],uniforms:[`sogShnMin`,`sogShnMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`,`uCoeffs`,`uShTextureIndex`],samplers:[`sogShLabelsTex`,`sogShCentroidsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyShPack(e,t,n){let r=this._shMaterial,i=!!e.shLabelsTexture&&!!e.shCentroidsTexture,a=e.shLabelsTexture??e.sh0Texture,o=e.shCentroidsTexture??e.sh0Texture;r.setTexture(`sogShLabelsTex`,a),r.setTexture(`sogShCentroidsTex`,o),r.setTexture(`sogCodebookTex`,e.codebookTexture??a),r.setFloat(`sogShnMin`,e.shnMin??0),r.setFloat(`sogShnMax`,e.shnMax??0),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,a.getSize().width),r.setInt(`uCoeffs`,i?e.shCoeffCount:0)}_createRotMaterial(){let e=this._shaderLanguage===1,t=new u(ce,this._scene,{vertexSource:e?V:B,fragmentSource:e?ue:le},{attributes:[`position`],uniforms:[`sogScalesMin`,`sogScalesMax`,`uVersion`,`uOffset`,`uSourceOffset`,`uCount`,`uDestWidth`,`uSrcWidth`],samplers:[`sogScalesTex`,`sogQuatsTex`,`sogCodebookTex`],shaderLanguage:this._shaderLanguage});return t.backFaceCulling=!1,t.disableDepthWrite=!0,t}_applyRotPack(e,t,n){let r=this._rotMaterial,i=e.scalesTexture.getSize().width;r.setTexture(`sogScalesTex`,e.scalesTexture),r.setTexture(`sogQuatsTex`,e.quatsTexture),r.setTexture(`sogCodebookTex`,e.codebookTexture??e.scalesTexture);let a=e.scalesMin??[0,0,0],o=e.scalesMax??[0,0,0];r.setVector3(`sogScalesMin`,new l(a[0],a[1],a[2])),r.setVector3(`sogScalesMax`,new l(o[0],o[1],o[2])),r.setInt(`uVersion`,e.version),r.setInt(`uSourceOffset`,t),r.setInt(`uCount`,n),r.setInt(`uDestWidth`,this._textureSize),r.setInt(`uSrcWidth`,i)}},tn=class{constructor(e){this._activeCount=0,this._queue=[],this._pending=new Map,this._groups=new Map,this._disposed=!1,this.maxConcurrent=Math.max(1,e?.maxConcurrent??2),this.maxRetries=Math.max(0,e?.maxRetries??2)}get isIdle(){return this._pending.size===0}async loadFileAsync(e,t){if(this._disposed)throw Error(`GaussianSplattingDownloadManager has been disposed.`);let n=this._pending.get(e),r=!n;n||(n={url:e,consumers:new Set,settled:!1,cancelled:!1,started:!1,slotReleased:!1},this._pending.set(e,n),this._queue.push(n));let i={task:n,groupId:t};if(i.promise=new Promise((e,t)=>{i.resolve=e,i.reject=t}),n.consumers.add(i),t!==void 0){let e=this._groups.get(t);e||(e=new Set,this._groups.set(t,e)),e.add(i)}return r&&this._pump(),await i.promise}cancel(e){let t=this._pending.get(e);t&&this._abort(t,Error(`GaussianSplattingDownloadManager: download cancelled (${e}).`))}cancelGroup(e){let t=this._groups.get(e);if(t)for(let e of Array.from(t))this._cancelConsumer(e,Error(`GaussianSplattingDownloadManager: download cancelled (${e.task.url}).`))}dispose(){if(!this._disposed){this._disposed=!0,this._queue.length=0;for(let e of Array.from(this._pending.values()))this._abort(e,Error(`GaussianSplattingDownloadManager has been disposed.`))}}_abort(e,t){if(e.settled)return;e.cancelled=!0;let n=this._queue.indexOf(e);n!==-1&&this._queue.splice(n,1),e.request?.abort(),e.cancelAttempt?.(t),this._settle(e,e=>e.reject(t)),e.started&&this._releaseSlot(e)}_cancelConsumer(e,t){let n=e.task;n.consumers.has(e)&&(this._removeConsumer(e),e.reject(t),n.consumers.size===0&&this._abort(n,t))}_removeConsumer(e){if(e.task.consumers.delete(e),e.groupId!==void 0){let t=this._groups.get(e.groupId);t?.delete(e),t?.size===0&&this._groups.delete(e.groupId)}}_settle(e,t){if(!e.settled){e.settled=!0,this._pending.get(e.url)===e&&this._pending.delete(e.url);for(let n of e.consumers)this._removeConsumer(n),t(n)}}_releaseSlot(e){e.slotReleased||(e.slotReleased=!0,this._activeCount--,this._pump())}_pump(){for(;!this._disposed&&this._activeCount<this.maxConcurrent&&this._queue.length>0;){let e=this._queue.shift();e.settled||(e.started=!0,this._activeCount++,this._runTaskAsync(e).finally(()=>{this._releaseSlot(e)}))}}async _runTaskAsync(e){let t;for(let n=0;n<=this.maxRetries;n++){if(this._disposed||e.cancelled)return;try{let t=await this._downloadAttemptAsync(e);this._settle(e,e=>e.resolve(t));return}catch(n){if(e.cancelAttempt=void 0,this._disposed||e.cancelled)return;t=n}}this._settle(e,e=>e.reject(t))}async _downloadAttemptAsync(e){return await new Promise((t,n)=>{e.cancelAttempt=n,e.request=v.LoadFile(e.url,e=>t(e),void 0,void 0,!0,(t,r)=>n(r instanceof Error?r:Error(`GaussianSplattingDownloadManager: failed to load ${e.url}.`)))})}},nn=class{constructor(){this._offset=0,this._size=0,this._free=!0,this._prev=null,this._next=null,this._prevFree=null,this._nextFree=null,this._bucket=-1}get offset(){return this._offset}get size(){return this._size}},rn=class{constructor(e=0,t=1.1){if(this._headAll=null,this._tailAll=null,this._freeBucketHeads=[],this._pool=[],this._capacity=0,this._usedSize=0,this._freeSize=0,this._freeRegionCount=0,this._growMultiplier=t,e>0){this._capacity=e,this._freeSize=e;let t=this._obtain(0,e,!0);this._headAll=t,this._tailAll=t,this._addToBucket(t)}}get capacity(){return this._capacity}get usedSize(){return this._usedSize}get freeSize(){return this._freeSize}get fragmentation(){return this._freeSize>0?1-1/this._freeRegionCount:0}allocate(e){if(e<=0)return null;let t=this._findFreeBlock(e);if(!t)return null;if(this._usedSize+=e,this._freeSize-=e,t._size===e)return t._free=!1,this._removeFromBucket(t),t;let n=this._obtain(t._offset,e,!1);return t._offset+=e,t._size-=e,this._rebucket(t),this._insertAfterInMainList(n,t._prev),n}free(e){if(!e||e._free)return;e._free=!0,this._usedSize-=e._size,this._freeSize+=e._size;let t=e._prev,n=e._next,r=t&&t._free,i=n&&n._free;r&&i?(t._size+=e._size+n._size,this._removeFromMainList(e),this._removeFromMainList(n),this._removeFromBucket(n),this._release(e),this._release(n),this._rebucket(t)):r?(t._size+=e._size,this._removeFromMainList(e),this._release(e),this._rebucket(t)):(i&&(e._size+=n._size,this._removeFromMainList(n),this._removeFromBucket(n),this._release(n)),this._addToBucket(e))}grow(e){if(e<=this._capacity)return;let t=e-this._capacity;if(this._capacity=e,this._freeSize+=t,this._tailAll&&this._tailAll._free)this._tailAll._size+=t,this._rebucket(this._tailAll);else{let e=this._obtain(this._capacity-t,t,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}defrag(e=0,t=new Set){return t.clear(),this._freeRegionCount===0||(e===0?this._defragFull(t):this._defragIncremental(e,t)),t}updateAllocation(e,t){for(let t=0;t<e.length;t++)this.free(e[t]);for(let e=0;e<t.length;e++){let n=t[e],r=this.allocate(n);if(r)t[e]=r;else{let r=n;for(let n=e+1;n<t.length;n++)r+=t[n];let i=this._usedSize+r,a=Math.ceil(i*this._growMultiplier);a>this._capacity&&this.grow(a),this.defrag(0);for(let n=e;n<t.length;n++)t[n]=this.allocate(t[n]);return!0}}return!1}_bucketFor(e){return 31-Math.clz32(e)}_addToBucket(e){let t=this._bucketFor(e._size);for(e._bucket=t;t>=this._freeBucketHeads.length;)this._freeBucketHeads.push(null);e._prevFree=null,e._nextFree=this._freeBucketHeads[t],this._freeBucketHeads[t]&&(this._freeBucketHeads[t]._prevFree=e),this._freeBucketHeads[t]=e,this._freeRegionCount++}_removeFromBucket(e){let t=e._bucket;e._prevFree?e._prevFree._nextFree=e._nextFree:this._freeBucketHeads[t]=e._nextFree,e._nextFree&&(e._nextFree._prevFree=e._prevFree),e._prevFree=null,e._nextFree=null,e._bucket=-1,this._freeRegionCount--}_rebucket(e){this._bucketFor(e._size)!==e._bucket&&(this._removeFromBucket(e),this._addToBucket(e))}_obtain(e,t,n){let r=this._pool.length>0?this._pool.pop():new nn;return r._offset=e,r._size=t,r._free=n,r._prev=null,r._next=null,r._prevFree=null,r._nextFree=null,r._bucket=-1,r}_release(e){e._prev=null,e._next=null,e._prevFree=null,e._nextFree=null,e._bucket=-1,this._pool.push(e)}_insertAfterInMainList(e,t){t===null?(e._prev=null,e._next=this._headAll,this._headAll&&(this._headAll._prev=e),this._headAll=e,this._tailAll||=e):(e._prev=t,e._next=t._next,t._next&&(t._next._prev=e),t._next=e,this._tailAll===t&&(this._tailAll=e))}_removeFromMainList(e){e._prev?e._prev._next=e._next:this._headAll=e._next,e._next?e._next._prev=e._prev:this._tailAll=e._prev,e._prev=null,e._next=null}_findFreeBlock(e){let t=this._bucketFor(e),n=this._freeBucketHeads.length;if(t<n){let n=null,r=this._freeBucketHeads[t];for(;r&&!(r._size>=e&&(!n||r._size<n._size)&&(n=r,r._size===e));)r=r._nextFree;if(n)return n}for(let e=t+1;e<n;e++)if(this._freeBucketHeads[e])return this._freeBucketHeads[e];return null}_defragFull(e){for(let e=0;e<this._freeBucketHeads.length;e++){let t=this._freeBucketHeads[e];for(;t;){let e=t._nextFree;this._removeFromMainList(t),t._prevFree=null,t._nextFree=null,t._bucket=-1,this._pool.push(t),t=e}this._freeBucketHeads[e]=null}this._freeRegionCount=0;let t=0,n=this._headAll;for(;n;)n._offset!==t&&(n._offset=t,e.add(n)),t+=n._size,n=n._next;let r=this._capacity-t;if(r>0){let e=this._obtain(t,r,!0);this._insertAfterInMainList(e,this._tailAll),this._addToBucket(e)}}_defragIncremental(e,t){let n=Math.ceil(e/2),r=e-n;for(let e=0;e<n;e++){let e=this._tailAll;for(;e&&e._free;)e=e._prev;if(!e)break;let n=this._findFreeBlock(e._size);if(!n||n._offset>=e._offset)break;this._moveBlock(e,n),t.add(e)}let i=this._headAll;for(let e=0;e<r&&i;){let n=i._next;if(i._free&&n&&!n._free){let r=n,a=i;r._offset=a._offset,a._offset=r._offset+r._size;let o=a._prev,s=r._next;if(r._prev=o,r._next=a,a._prev=r,a._next=s,o?o._next=r:this._headAll=r,s?s._prev=a:this._tailAll=a,a._next&&a._next._free){let e=a._next;a._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(a)}t.add(r),e++,i=a._next}else i=n}}_moveBlock(e,t){let n=e._size,r=t._offset,i=e._prev;this._removeFromMainList(e);let a=this._obtain(e._offset,n,!0);if(this._insertAfterInMainList(a,i),this._addToBucket(a),a._next&&a._next._free){let e=a._next;a._size+=e._size,this._removeFromMainList(e),this._removeFromBucket(e),this._release(e),this._rebucket(a)}if(a._prev&&a._prev._free){let e=a._prev;e._size+=a._size,this._removeFromMainList(a),this._removeFromBucket(a),this._release(a),this._rebucket(e)}if(e._offset=r,t._size===n){let n=t._prev;this._removeFromMainList(t),this._removeFromBucket(t),this._release(t),this._insertAfterInMainList(e,n)}else t._offset+=n,t._size-=n,this._rebucket(t),this._insertAfterInMainList(e,t._prev)}},an=class{constructor(e,t,n){this._blocks=new Map,this._cooldown=new Map,this._pinned=new Set,this._allocator=new rn(e),this._cooldownFrames=Math.max(0,t),this._onEvict=n}get capacity(){return this._allocator.capacity}get residentCount(){return this._blocks.size}get freeSize(){return this._allocator.freeSize}has(e){return this._blocks.has(e)}offset(e){return this._blocks.get(e)?.offset}allocate(e,t){let n=this._blocks.get(e);if(n)return n.offset;let r=this._allocator.allocate(t);return!r&&(this._evictAllCooled(),!(r=this._allocator.allocate(t)))?null:(this._blocks.set(e,r),r.offset)}pin(e,t){let n=this.allocate(e,t);return n!==null&&this._pinned.add(e),n}free(e){if(this._pinned.has(e))return;let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e),this._cooldown.delete(e))}compact(){let e=new Map;for(let[t,n]of Array.from(this._blocks))e.set(t,n.offset);this._allocator.defrag(0);let t=[];for(let[n,r]of Array.from(this._blocks)){let i=e.get(n);i!==r.offset&&t.push({file:n,oldOffset:i,newOffset:r.offset,count:r.size})}return t}getResidentBlocks(){let e=[];for(let[t,n]of Array.from(this._blocks))e.push({file:t,offset:n.offset,count:n.size});return e}scheduleEviction(e){!this._pinned.has(e)&&this._blocks.has(e)&&this._cooldown.set(e,this._cooldownFrames)}cancelEviction(e){this._cooldown.delete(e)}tick(){if(this._cooldown.size===0)return[];let e=[];for(let[t,n]of Array.from(this._cooldown))n<=1?e.push(t):this._cooldown.set(t,n-1);for(let t of e)this._evict(t);return e}dispose(){this._blocks.clear(),this._cooldown.clear(),this._pinned.clear()}_evictAllCooled(){let e=Array.from(this._cooldown.keys());for(let t of e)this._evict(t)}_evict(e){let t=this._blocks.get(e);t&&(this._allocator.free(t),this._blocks.delete(e)),this._cooldown.delete(e),this._onEvict(e)}};function on(e,t,n,r,i){if(!Number.isSafeInteger(r)||r<0||!Number.isSafeInteger(i)||i<r)throw RangeError(`Invalid residency page ID range.`);let a=new Map,o=new Set,s=[],c=new Set;for(let i of e){if(c.has(i))continue;c.add(i);let e=i.file;if(!Number.isSafeInteger(e)||e<0||e>=r){o.has(e)||(o.add(e),s.push(e));continue}if(n.has(e))continue;let l=t.get(e);if(l===void 0)continue;if(!Number.isSafeInteger(l)||l<0||!Number.isSafeInteger(i.offset)||i.offset<0||!Number.isSafeInteger(i.count)||i.count<0||i.offset+i.count>l){o.has(e)||(o.add(e),s.push(e));continue}if(i.count===0)continue;let u=a.get(e);u||(u=[],a.set(e,u)),u.push(i)}let l=[];for(let[e,t]of a){if(o.has(e))continue;t.sort((e,t)=>e.offset-t.offset||e.count-t.count);let n;for(let r of t)if(n&&r.offset<n.source.offset+n.source.count)n.source={file:e,offset:n.source.offset,count:Math.max(n.source.offset+n.source.count,r.offset+r.count)-n.source.offset},n.entries.push(r);else{let t=i+l.length;if(!Number.isSafeInteger(t))throw RangeError(`Residency page ID overflow.`);n={id:t,source:{file:e,offset:r.offset,count:r.count},entries:[r]},l.push(n)}}return{pages:l,invalidFiles:s}}var W=.1,G=new WeakMap,K=new WeakMap,q=null,sn=Math.tan(22.5*Math.PI/180),cn=-2,J=-1,ln=32,un=52,Y=4,dn=5,er=32,tr=512,nr=256,X=new g,rr=new l,ir=new l,Z=new l,ar=new l(0,0,1),or=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]],sr=or.length*2,Q=[new h(1,.2,.2,1),new h(1,.6,.1,1),new h(1,1,.2,1),new h(.3,1,.3,1),new h(.2,1,1,1),new h(.4,.5,1,1),new h(.9,.4,1,1),new h(1,1,1,1)],cr=class t extends C{static IsLODMetadata(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.lodLevels==`number`&&Array.isArray(t.filenames)&&typeof t.tree==`object`&&t.tree!==null}constructor(e,r,i,a,o={}){let s=t._NormalizeResidentLimit(o.maxResidentSplats??0,`maxResidentSplats`,!0),c=t._NormalizeResidentLimit(o.memoryBudgetMb??0,`memoryBudgetMb`,!1);if(o.rangePack&&!o.rangeResidency)throw Error(`GaussianSplattingStream: rangePack requires rangeResidency.`);super(e,null,a,!1),this._leafNodes=[],this._lod0SplatCount=Object.freeze({status:`pending`}),this._lodBaseDistance=5,this._lodMultiplier=3,this._lodBehindPenalty=1,this._lodRangeMin=0,this._maxDecodesPerFrame=1,this._lodCooldownFrames=10,this._lodUpdateInterval=4,this._lodUpdateDistance=.5,this._maxDetailLod=0,this._lodPixelThreshold=1,this._hostBudgetAllocation=null,this._frustumCulling=!0,this._frustumPlanes=[new _(0,0,0,0),new _(0,0,0,0),new _(0,0,0,0),new _(0,0,0,0),new _(0,0,0,0),new _(0,0,0,0)],this._cullCameraViewProj=new g,this._cullViewProj=new g,this._frustumScratch=[],this._workBuffer=null,this._streamShDegree=0,this._shTextureCount=0,this._needsRotationScale=!1,this._useGpuPositionReadback=!1,this._readbackCandidate=!1,this._readbackProbed=!1,this._residency=null,this._fileCounts=new Map,this._fileMeta=new Map,this._residencyPages=new Map,this._splitPacks=new Map,this._nextPageId=0,this._rangeSourcePack=null,this._activeRangeSource=null,this._rangeSourcePackLoads=0,this._rangeSourcePackReuses=0,this._rangeSplitPackLoads=0,this._baseFileIds=new Set,this._decodedFiles=new Set,this._loadingFiles=new Set,this._decodeQueue=[],this._fileRefs=new Map,this._cancelledDecodes=new Set,this._evictionEnabled=!1,this._residentBudget=0,this._minimumResidentSplats=0,this._maxResidentSplats=0,this._memoryBudgetMb=0,this._evictionCooldownFrames=100,this._decodeGate=Promise.resolve(),this._relayoutOldOffsets=new Map,this._relayoutSrcIndex=null,this._environmentRange=null,this._environmentFiles=null,this._antialiasingMaterial=null,this._antialiasedFiles=new Set,this._activeFileIds=new Set,this._materialObserver=null,this._materialObserverTarget=null,this._partCountObserver=null,this._staticPartState=0,this._partCountUnsub=null,this._lodObserver=null,this._baseLayerReady=!1,this._metadataReady=!1,this._framesSinceLodUpdate=0,this._lastLodCamPositions=[],this._lastLodSignature=``,this._forceLodUpdate=!1,this._boundsMin=new l(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),this._boundsMax=new l(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),this._debugDisplay=!1,this._debugLodSource=`optimal`,this._debugMesh=null,this._debugObserver=null,this._debugColorData=null,this._debugSignature=0,this._disposed=!1,this._hostCompound=null,this._host=null,this._positionBase=0,this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._partReleasedByHost=!1,this._positionSnapshot=null,this._partReadyPromise=null,this._partReadyResolve=null,this._partReadyReject=null,this._partReadySettled=!1,this._metadata=o.rangeResidency?t._CloneLodMetadata(r):r,this._nextPageId=r.filenames.length,this._rootUrl=i,this._streamOptions=o,this._hostCompound=o.hostCompound??null,this._decodeSh=o.decodeSh??!0,this._needsRotationScale=o.needsRotationScale??!1;let u=Math.max(0,r.lodLevels-1);if(this._lodRangeMax=u,o.lodBaseDistance!==void 0&&(this._lodBaseDistance=Math.max(.1,o.lodBaseDistance)),o.lodMultiplier!==void 0&&(this._lodMultiplier=Math.max(1.2,o.lodMultiplier)),o.lodBehindPenalty!==void 0&&(this._lodBehindPenalty=Math.max(1,o.lodBehindPenalty)),o.lodRangeMin!==void 0&&(this._lodRangeMin=Math.max(0,Math.min(o.lodRangeMin,u))),o.lodRangeMax!==void 0&&(this._lodRangeMax=Math.max(this._lodRangeMin,Math.min(o.lodRangeMax,u))),o.maxDecodesPerFrame!==void 0&&(this._maxDecodesPerFrame=Math.max(1,o.maxDecodesPerFrame)),o.lodCooldownFrames!==void 0&&(this._lodCooldownFrames=Math.max(0,o.lodCooldownFrames)),o.lodUpdateInterval!==void 0&&(this._lodUpdateInterval=Math.max(1,o.lodUpdateInterval)),o.lodUpdateDistance!==void 0&&(this._lodUpdateDistance=Math.max(0,o.lodUpdateDistance)),o.maxDetailLod!==void 0&&(this._maxDetailLod=Math.max(0,Math.floor(o.maxDetailLod))),this._splatBudget=this._resolveSplatBudget(o.splatBudget),o.frustumCulling!==void 0&&(this._frustumCulling=o.frustumCulling),o.debugLodSource&&(this._debugLodSource=o.debugLodSource),o.evictionCooldownFrames!==void 0&&(this._evictionCooldownFrames=Math.max(0,Math.floor(o.evictionCooldownFrames))),this._maxResidentSplats=s,this._memoryBudgetMb=c,this._downloadManager=new tn({maxConcurrent:o.maxConcurrentDownloads,maxRetries:o.maxDownloadRetries}),!this._hostCompound)this.scaling.y*=-1,this.rotation.x=-Math.PI/2;else{this.setEnabled(!1),this.isPickable=!1,this.doNotSerialize=!0,this._partReadyPromise=new Promise((e,t)=>{this._partReadyResolve=e,this._partReadyReject=t}),this._partReadyPromise.catch(()=>{});let e=this._hostCompound.onDisposeObservable.add(()=>{this._disposed||(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubDispose=()=>this._hostCompound.onDisposeObservable.remove(e)}this._collectLodEntries(this._metadata.tree),o.debugDisplay&&(this.debugDisplay=!0),this._streamAllAsync().then(()=>{let e=this._partReadySettled;this._rejectPartReady(`GaussianSplattingStream: stream produced no splats.`),!e&&this._hostCompound&&!this._disposed&&this._disposeAndReclaim()},e=>{this._lod0SplatCount=Object.freeze({status:`unavailable`}),n.Error(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._rejectPartReady(`GaussianSplattingStream: streaming failed: `+(e?.message??e)),this._disposed||this._disposeAndReclaim()})}getClassName(){return`GaussianSplattingStream`}isReady(e=!1){return this._hostCompound?!0:super.isReady(e)}get streamingPartProxy(){return this._host?.proxy??null}async whenPartReadyAsync(){await(this._partReadyPromise??Promise.resolve())}_resolvePartReady(){this._partReadySettled||(this._partReadySettled=!0,this._partReadyResolve?.())}_rejectPartReady(e){this._partReadySettled||(this._partReadySettled=!0,this._partReadyReject?.(Error(e)))}async whenSettledAsync(e=3){if(this._disposed)return;this._forceLodUpdate=!0;let t=Math.max(1,e),n=this._scene,r=0,i=()=>this._isLoadingIdle()&&this._sinkIsDepthSortSettled?++r>=t:(r=0,!1);if(n.getEngine().activeRenderLoops.length>0){await new Promise(e=>{let t=null;t=n.onAfterRenderObservable.add(()=>{(this._disposed||i())&&(t&&=(n.onAfterRenderObservable.remove(t),null),e())})});return}let a=n.getEngine(),o=globalThis.requestAnimationFrame;for(;!this._disposed;){if(a.beginFrame(),n.render(),a.endFrame(),i())return;await new Promise(e=>{typeof o==`function`?o(()=>e()):setTimeout(e,16)})}}_isLoadingIdle(){return this._baseLayerReady&&this._metadataReady&&this._decodeQueue.length===0&&this._loadingFiles.size===0&&this._downloadManager.isIdle}get maxDetailLod(){return this._maxDetailLod}set maxDetailLod(e){let t=Math.max(0,Math.floor(e));this._maxDetailLod!==t&&(this._maxDetailLod=t,this._forceLodUpdate=!0)}get splatBudget(){return this._splatBudget}set splatBudget(e){let t=e>0?Math.floor(e):0;t!==this._splatBudget&&(this._splatBudget=t,this._forceLodUpdate=!0)}get effectiveSplatBudget(){return this._effectiveSplatBudget()}get residentSplatBudget(){return this._residentBudget}get minimumResidentSplats(){return this._minimumResidentSplats}get lod0SplatCount(){return this._lod0SplatCount}getSourceRange(e){return this._residencyPages.get(e)??null}isSplitPage(e){return this._splitPacks.has(e)}cancelRangeLoads(e,t=[]){let n=new Set;for(let t of e){let e=this._residencyPages.get(t);e&&this._loadingFiles.has(t)&&(this._cancelledDecodes.add(t),this._splitPacks.has(t)?this._downloadManager.cancelGroup(t):n.add(e.file))}if(n.size!==0){for(let e of t)n.delete(e);for(let e of this._loadingFiles){if(this._cancelledDecodes.has(e)||this._splitPacks.has(e))continue;let t=this._residencyPages.get(e);t&&n.delete(t.file)}for(let e of n)this._downloadManager.cancelGroup(e)}}get rangeResidencyStats(){return{enabled:this._streamOptions.rangeResidency===!0,pages:this._residencyPages.size,sourcePackLoads:this._rangeSourcePackLoads,sourcePackReuses:this._rangeSourcePackReuses,splitPackLoads:this._rangeSplitPackLoads,cachedSourceSplats:this._rangeSourcePack?.pack.splatCount??0}}_resolveSplatBudget(e){return e===void 0?0:e===`auto`?this._computeDefaultSplatBudget():e>0?Math.floor(e):0}_computeDefaultSplatBudget(){return this._scene.getEngine().hostInformation?.isMobile?typeof navigator<`u`&&navigator.userAgent&&/iPad|iPhone|iPod/.test(navigator.userAgent)?15e5:1e6:25e5}_effectiveSplatBudget(){if(this._hostBudgetAllocation!==null){let e=Math.max(1,this._hostBudgetAllocation);return this._residentBudget>0?Math.min(e,this._residentBudget):e}return this._splatBudget<=0?0:this._residentBudget>0?Math.min(this._splatBudget,this._residentBudget):this._splatBudget}_splatBudgetEnabled(){return this._effectiveSplatBudget()>0}getBudgetDemand(){if(!this._baseLayerReady)return 0;let e=this._environmentSplatCount();for(let t of this._leafNodes){let n=t.optimalLod??t.baseLod;e+=this._countAtLevel(t,this._cappedLevelForNode(t,n))}return e}setBudgetAllocation(e){if(e===null){this._hostBudgetAllocation!==null&&(this._hostBudgetAllocation=null,this._forceLodUpdate=!0);return}let t=this._hostBudgetAllocation;this._hostBudgetAllocation=e,(t===null||e!==t)&&(this._forceLodUpdate=!0)}get maxLodLevel(){return Math.max(0,this._metadata.lodLevels-1)}get frustumCulling(){return this._frustumCulling}set frustumCulling(e){this._frustumCulling!==e&&(this._frustumCulling=e,this._forceLodUpdate=!0)}get debugDisplay(){return this._debugDisplay}set debugDisplay(e){this._debugDisplay!==e&&(this._debugDisplay=e,e?this._refreshDebugDisplay():this._clearDebugDisplay())}get debugLodSource(){return this._debugLodSource}set debugLodSource(e){this._debugLodSource!==e&&(this._debugLodSource=e,this._debugDisplay&&this._refreshDebugDisplay())}dispose(e){this._disposed||(this._disposed=!0,this._releaseAntialiasing(),this._rejectPartReady(`GaussianSplattingStream: disposed before the part was ready.`),this._unsubBeforeRebuild?.(),this._unsubAfterRebuild?.(),this._unsubBeforeRebuild=null,this._unsubAfterRebuild=null,this._hostUnsubRemove?.(),this._hostUnsubDispose?.(),this._hostUnsubRemove=null,this._hostUnsubDispose=null,this._hostCompound&&!this._hostCompound.isDisposed()&&this._hostCompound.unregisterLodBudgetParticipant(this),this._host&&this._hostCompound&&!this._partReleasedByHost&&!this._hostCompound.isDisposed()&&this._hostCompound.removePart(this._host.partIndex),this._host=null,this._lodObserver&&=(this._scene.onBeforeRenderObservable.remove(this._lodObserver),null),this._clearDebugDisplay(),this._downloadManager.dispose(),this._disposeRangeSourcePack(),this._splitPacks.clear(),this._residencyPages.clear(),this._residency?.dispose(),this._residency=null,this._workBuffer?.dispose(),this._workBuffer=null,super.dispose(e))}_updateAntialiasing(){if(this._disposed)return;let e=this._hostCompound??this;if(!this._materialObserver&&e.onMaterialChangedObservable&&(this._materialObserverTarget=e,this._materialObserver=e.onMaterialChangedObservable.add(()=>{this._releaseAntialiasingVote(),this._updateAntialiasing()})),this._hostCompound&&!this._partCountObserver&&this._hostCompound.onPartCountChangedObservable){let e=this._hostCompound,t=e.onPartCountChangedObservable.add(()=>this._updateAntialiasing());this._partCountObserver=t,this._partCountUnsub=()=>e.onPartCountChangedObservable.remove(t)}this._staticPartState=this._scanVisibleStaticParts();let n=!!(this._staticPartState&4),r=!!(this._staticPartState&1),i=!!(this._staticPartState&2);for(let e of this._activeFileIds){if(n)break;this._antialiasedFiles.has(e)?i=!0:r=!0}let a=e.material;if(!a||!(`kernelSize`in a)||!(`compensation`in a)||!i&&!r){this._releaseAntialiasingVote();return}this._antialiasingMaterial&&this._antialiasingMaterial!==a&&this._releaseAntialiasingVote();let o=G.get(a);o||(o={votes:new Map,kernel:null,kernelSet:0,compensation:null,compensationSet:!1},G.set(a,o)),o.votes.set(this,{antialiased:i,plain:r,mixedAsAntialiased:this._streamOptions.mixedAntialiasing===`antialiased`}),this._antialiasingMaterial=a,t._EvaluateAntialiasing(a,o)}_reserveHostedPart(e,t){let n=this._hostCompound;q=n;try{return n.reserveStreamingPart(e,t,this.name+`_part`,this._shTextureCount,this._streamShDegree,this._needsRotationScale)}finally{q=null}}_registerHostedPart(){if(!this._hostCompound)return;let e=K.get(this._hostCompound);e||(e=[],K.set(this._hostCompound,e)),e.indexOf(this)===-1&&e.push(this)}_scanVisibleStaticParts(){let e=this._hostCompound;if(!e||typeof e.getPartVisibility!=`function`)return 0;let t=K.get(e),n=q===e?e.partCount-1:e.partCount,r=0;this._host&&this._host.partIndex<n&&!(e.getPartVisibility(this._host.partIndex)>0)&&(r|=4);for(let i=0;i<n;i++){let n=!1;if(t){for(let e=0;e<t.length;e++)if(t[e]._host?.partIndex===i){n=!0;break}}!n&&e.getPartVisibility(i)>0&&(r|=e.getPartAntialiased(i)?2:1)}return r}_markAntialiased(e){this._antialiasedFiles.add(e),this._updateAntialiasing()}_unmarkAntialiased(e){this._antialiasedFiles.delete(e)&&this._updateAntialiasing()}_releaseAntialiasing(){if(this._materialObserver&&this._materialObserverTarget?.onMaterialChangedObservable.remove(this._materialObserver),this._materialObserver=null,this._materialObserverTarget=null,this._partCountUnsub?.(),this._partCountUnsub=null,this._partCountObserver=null,this._hostCompound){let e=K.get(this._hostCompound),t=e?e.indexOf(this):-1;e&&t!==-1&&e.splice(t,1)}this._antialiasedFiles.clear(),this._releaseAntialiasingVote()}_releaseAntialiasingVote(){let e=this._antialiasingMaterial;this._antialiasingMaterial=null;let n=e&&G.get(e);e&&n&&(n.votes.delete(this),t._EvaluateAntialiasing(e,n),n.votes.size===0&&G.delete(e))}static _EvaluateAntialiasing(e,t){let n=!1,r=!1,i=!1;for(let e of t.votes.values())n||=e.antialiased,r||=e.plain,i||=e.mixedAsAntialiased;let a=n&&(!r||i)?1:n&&r?2:0,o=a===1?W:a===2&&(e.kernelSize===W&&(t.kernel===null||t.kernelSet!==W)||t.kernel!==null&&t.kernelSet===x.KernelSize)?x.KernelSize:null,s=a===1||a!==2&&null;t.kernel!==null&&t.kernelSet!==o&&(e.kernelSize===t.kernelSet&&(e.kernelSize=t.kernel),t.kernel=null),t.compensation!==null&&t.compensationSet!==s&&(e.compensation===t.compensationSet&&(e.compensation=t.compensation),t.compensation=null),o!==null&&t.kernel===null&&e.kernelSize!==o&&(t.kernel=e.kernelSize,t.kernelSet=o,e.kernelSize=o),s!==null&&t.compensation===null&&e.compensation!==s&&(t.compensation=e.compensation,t.compensationSet=s,e.compensation=s)}_disposeAndReclaim(){let e=this._hostCompound,t=!!this._host&&!this._partReleasedByHost;this.dispose(),t&&e&&!e.isDisposed()&&e.compactAtlas()}_getEffectiveWorldMatrix(e){return this._host?this._host.proxy.computeWorldMatrix(e):this.computeWorldMatrix(e)}_getActiveLodCameras(){return(this._scene.activeCameras?.length?this._scene.activeCameras:this._scene.activeCamera?[this._scene.activeCamera]:[]).filter(e=>!!e)}evaluateOptimalLods(e=null){let t=e?[e]:this._getActiveLodCameras();if(t.length===0||this._leafNodes.length===0)return;let n=Math.max(0,this._metadata.lodLevels-1),i=this._lodBaseDistance,a=this._lodMultiplier,o=this._lodBehindPenalty,s=this._lodRangeMin,c=this._lodRangeMax,u=this._splatBudgetEnabled(),d=this._scene.getEngine().getRenderHeight()||1,f=this._scene.getEngine();this._getEffectiveWorldMatrix(!1).invertToRef(X);let p=t.map(e=>{let t=f.getAspectRatio(e)||1,n=Math.tan(e.fov*.5);e.fovMode===r.FOVMODE_HORIZONTAL_FIXED&&(n/=t);let i=n*t,a=Math.min(n,i)/sn,s=d*(e.viewport?e.viewport.height:1),c=l.TransformCoordinatesToRef(e.globalPosition,X,rr),u={px:c.x,py:c.y,pz:c.z,fwx:0,fwy:0,fwz:0,fovScale:a,tanHalfV:n,pixelHeight:s};if(o>1){e.getDirectionToRef(ar,Z);let t=l.TransformNormalToRef(Z,X,ir);t.normalize(),u.fwx=t.x,u.fwy=t.y,u.fwz=t.z}return u});for(let e of this._leafNodes){let t=e.bound.min,r=e.bound.max,l=(t[0]+r[0])*.5,d=(t[1]+r[1])*.5,f=(t[2]+r[2])*.5,m=r[0]-t[0],h=r[1]-t[1],g=r[2]-t[2],_=.5*Math.sqrt(m*m+h*h+g*g),v=1/0,y=0;for(let e of p){let s=e.px<t[0]?t[0]:e.px>r[0]?r[0]:e.px,c=e.py<t[1]?t[1]:e.py>r[1]?r[1]:e.py,p=e.pz<t[2]?t[2]:e.pz>r[2]?r[2]:e.pz,m=s-e.px,h=c-e.py,g=p-e.pz,b=Math.sqrt(m*m+h*h+g*g),x=b;if(o>1&&b>.01){let t=(e.fwx*m+e.fwy*h+e.fwz*g)/b;t<0&&(x=b*(1+-t*(o-1)))}let S=x*e.fovScale,C;if(n===0||S<i)C=0;else for(C=n;C>1&&S<i*a**(C-1);)C--;if(C<v&&(v=C),u){let t=l-e.px,n=d-e.py,r=f-e.pz,i=Math.sqrt(t*t+n*n+r*r),a=_*e.pixelHeight/(Math.max(i,1e-4)*e.tanHalfV);a>y&&(y=a)}}v<s?v=s:v>c&&(v=c),this._frustumCulling&&e.inFrustum===!1&&(v=c),e.optimalLod=v,u&&(e.pixelSize=y)}}_displayedLodLevel(e){return this._debugLodSource===`optimal`?e.optimalLod??e.activeLod??0:e.activeLod??0}_refreshDebugDisplay(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._buildDebugMesh();let e=this._debugDisplay;e&&!this._debugObserver?this._debugObserver=this._scene.onBeforeRenderObservable.add(()=>this._onDebugFrame()):!e&&this._debugObserver&&(this._scene.onBeforeRenderObservable.remove(this._debugObserver),this._debugObserver=null)}_onDebugFrame(){this._debugLodSource===`optimal`&&this.evaluateOptimalLods(),this._computeDebugSignature()!==this._debugSignature&&this._updateDebugColors()}_buildDebugMesh(){this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null;let e=[],t=[];for(let n of this._leafNodes){let r=Q[this._displayedLodLevel(n)%Q.length],i=n.bound.min,a=n.bound.max,o=[new l(i[0],i[1],i[2]),new l(a[0],i[1],i[2]),new l(a[0],a[1],i[2]),new l(i[0],a[1],i[2]),new l(i[0],i[1],a[2]),new l(a[0],i[1],a[2]),new l(a[0],a[1],a[2]),new l(i[0],a[1],a[2])];for(let n of or)e.push([o[n[0]],o[n[1]]]),t.push([r,r])}if(this._debugSignature=this._computeDebugSignature(),e.length===0)return;let n=w(this.name+`_lodDebug`,{lines:e,colors:t,updatable:!0,useVertexAlpha:!1},this._scene);n.parent=this,n.isPickable=!1,n.doNotSerialize=!0,n.reservedDataStore={hidden:!0},this._debugMesh=n,this._debugColorData=new Float32Array(this._leafNodes.length*sr*4)}_updateDebugColors(){if(!this._debugMesh||!this._debugColorData)return;let t=this._debugColorData,n=0;for(let e of this._leafNodes){let r=Q[this._displayedLodLevel(e)%Q.length];for(let e=0;e<sr;e++)t[n++]=r.r,t[n++]=r.g,t[n++]=r.b,t[n++]=r.a}this._debugMesh.updateVerticesData(e.ColorKind,t),this._debugSignature=this._computeDebugSignature()}_computeDebugSignature(){let e=0;for(let t of this._leafNodes)e=e*31+this._displayedLodLevel(t)|0;return e}_clearDebugDisplay(){this._debugObserver&&=(this._scene.onBeforeRenderObservable.remove(this._debugObserver),null),this._debugMesh&&=(this._debugMesh.dispose(),null),this._debugColorData=null,this._debugSignature=0}_collectLodEntries(e){if(e.children){for(let t of e.children)this._collectLodEntries(t);return}if(!e.lods)return;let t=e.bound?.min,r=e.bound?.max;if(!t||!r||t.length<3||r.length<3||!t.every(e=>Number.isFinite(e))||!r.every(e=>Number.isFinite(e)))return;let i=r[0]-t[0],a=r[1]-t[1],s=r[2]-t[2],c=Math.sqrt(i*i+a*a+s*s);if(!Number.isFinite(c)||c<=0)return;let u=Math.floor(Number(this._metadata.lodLevels)),d=Number.isFinite(u)&&u>0?u-1:0,f=[];for(let t of Object.keys(e.lods)){let r=Number(t),i=e.lods[t],a=i?Math.floor(Number(i.count)):NaN;if(Number.isInteger(r)&&String(r)===t&&r>=0&&r<=d&&i&&Number.isFinite(a)&&a>0){if(this._streamOptions.rangeResidency&&(!Number.isSafeInteger(i.file)||i.file<0||i.file>=this._metadata.filenames.length)){n.Warn(`GaussianSplattingStream: invalid LOD file index ${i.file}; skipping level ${r}.`);continue}i.count=a,f.push(r)}}if(f.length===0)return;f.sort((e,t)=>e-t);let p=[],m=1/0;for(let t of f){let n=e.lods[String(t)].count;n<=m&&(p.push(t),m=n)}e.availableLevels=p,e.baseLod=p[p.length-1],e.activeLod=void 0,e.lodCooldown=0,e.inFrustum=!0,e.cullBounds=new o(l.FromArray(t),l.FromArray(r)),this._leafNodes.push(e)}async _streamAllAsync(){let e=this._collectAllFileIds(),r=this._collectBaseFileIds();this._baseFileIds.clear();for(let e of r)this._baseFileIds.add(e);if(this._leafNodes.length>0&&r.length===0)throw Error(`GaussianSplattingStream: no valid coarse source files were referenced.`);let i=e.length>er&&r.length<e.length;i&&this._decodeSh&&(this._streamShDegree=Y,this._shTextureCount=dn);let a=i?r:e,o=await this._gatherCountsAsync(a);if(this._disposed)return;for(let e of r){let t=this._fileCounts.get(e);if(!this._fileMeta.has(e)||t===void 0||t<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${e} is unavailable or invalid.`)}this._resolveMinimumResidentSplats(r,o),i||(this._resolveLod0SplatCount(),this._metadataReady=!0);let c=null;if(!i){c=1+o;for(let n of e){let e=this._fileCounts.get(n);e!==void 0&&e>0&&(c=t._SafeAddCounts(c,e,`stream capacity`))}}if(this._minimumResidentSplats<=1)throw Error(`GaussianSplattingStream: stream produced no splats.`);let u=0;for(let e of r)u=Math.max(u,this._fileCounts.get(e));let d=this._resolveResidentBudget(c,u);if(this._evictionEnabled=i||c!==null&&d<c,this._residency=new an(d,this._evictionCooldownFrames,e=>this._onFileEvicted(e)),this._residency.pin(cn,1),o>0){let e=this._residency.allocate(J,o);e===null?(n.Warn(`GaussianSplattingStream: environment does not fit the memory budget; skipping it.`),this._environmentFiles=null):this._environmentRange={offset:e,count:o}}if(this._hostCompound){let e=g.Compose(new l(1,-1,1),s.RotationYawPitchRoll(0,-Math.PI/2,0),l.ZeroReadOnly),t=this._reserveHostedPart(d,e);this._host=t,this._registerHostedPart(),this._positionBase=t.base,this._hostCompound.registerLodBudgetParticipant(this);let n=this._hostCompound,r=n.onPartRemovedObservable.add(e=>{!this._disposed&&this._host&&e===this._host.partIndex&&(this._partReleasedByHost=!0,this.dispose())});this._hostUnsubRemove=()=>n.onPartRemovedObservable.remove(r);let i=this._shTextureCount>0&&t.shMrtAtlas?{textureCount:this._shTextureCount,externalMrts:t.shMrtAtlas}:void 0,a=this._needsRotationScale&&t.rotMrtAtlas?{externalMrt:t.rotMrtAtlas}:void 0;this._workBuffer=new en(this._scene,t.capacity,{mrt:t.mrtAtlas,width:t.atlasWidth,baseOffset:t.base},i,a),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback,this._splatPositions=t.splatPositions,this._vertexCount=d;let o=this._workBuffer;this._unsubBeforeRebuild=t.onBeforeAtlasRebuild(()=>{o.backupRegion(),this._positionSnapshot=this._splatPositions?this._splatPositions.slice(this._positionBase*4,(this._positionBase+this._vertexCount)*4):null}),this._unsubAfterRebuild=t.onAfterAtlasRebuild(()=>{t.mrtAtlas&&o.rebindAtlas(t.mrtAtlas),o.rebindShAtlas(t.shMrtAtlas),o.rebindRotAtlas(t.rotMrtAtlas),this._positionBase=t.base,o.setBaseOffset(t.base),o.restoreRegion(),this._splatPositions=t.splatPositions,this._positionSnapshot&&this._splatPositions&&(this._splatPositions.set(this._positionSnapshot,this._positionBase*4),this._positionSnapshot=null)}),t.setActiveRanges([])}else{let e=this._shTextureCount>0?{textureCount:this._shTextureCount}:void 0,t=this._needsRotationScale?{}:void 0;this._workBuffer=new en(this._scene,d,void 0,e,t),this._readbackCandidate=this._workBuffer.supportsAsyncCentersReadback;let n=new Float32Array(d*4),r=this._workBuffer.textures,i=e?this._workBuffer.shTextures:void 0,a=t?this._workBuffer.rotationTextures:void 0;this._setExternalWorkBuffer(r[0],r[1],r[2],r[3],n,d,i,this._streamShDegree,a),this.setSplatIndexRanges([]),this.setEnabled(!0)}if(!(this._host&&this._workBuffer&&(await this._waitForCanBackupAsync(this._workBuffer),this._disposed))){this._environmentRange&&this._environmentFiles&&await this._decodeEnvironmentAsync(),this._environmentFiles=null;for(let e of r){if(this._disposed)return;if(!await this._decodeFileAsync(e))throw Error(`GaussianSplattingStream: required coarse file ${e} failed to decode.`)}if(!this._disposed){for(let e of this._leafNodes)if(e.activeLod!==e.baseLod||e.activeFile===void 0)throw Error(`GaussianSplattingStream: the complete coarse layer could not be activated.`);if(this._baseLayerReady=!0,this._resolvePartReady(),i){let t=e.filter(e=>!this._baseFileIds.has(e));if(await this._gatherCountsAsync(t,!1),this._resolveLod0SplatCount(),this._metadataReady=!0,this._disposed)return}this._lodObserver||=this._scene.onBeforeRenderObservable.add(()=>this._onLodFrame())}}}async _waitForCanBackupAsync(e){for(let t=0;t<600&&!this._disposed;t++){if(e.canBackup)return;await new Promise(e=>this._scene.onBeforeRenderObservable.addOnce(()=>e()))}!this._disposed&&!e.canBackup&&n.Warn(`GaussianSplattingStream: backup/restore copy shaders did not compile in time; a grow/compaction before they are ready may drop streamed data.`)}_resolveResidentBudget(e=null,r=0){let i=this._maxResidentSplats>0||this._memoryBudgetMb>0,a=this._maxResidentSplats>0?this._maxResidentSplats:1/0,o=this._bytesPerResidentSplat();if(this._memoryBudgetMb>0){let e=Math.floor(this._memoryBudgetMb*1024*1024/o);a=Math.min(a,e)}if(!i&&e!==null)a=e;else if(i)a<this._minimumResidentSplats&&n.Warn(`GaussianSplattingStream: the requested initial residency (${a} splats) is below the complete coarse minimum (${this._minimumResidentSplats}); using the minimum.`);else{let e=this._scene.getEngine().hostInformation?.isMobile?nr:tr,n=Math.floor(e*1024*1024/o),i=Math.max(0,Math.floor(r)),s=t._SafeAddCounts(this._minimumResidentSplats,i,`automatic resident capacity`);a=Math.max(n,s)}if(a=Math.max(this._minimumResidentSplats,Math.floor(a)),e!==null&&(a=Math.min(a,e)),e!==null||this._minimumResidentSplats>0){let e=Math.floor(this._scene.getEngine().getCaps().maxTextureSize),t=e*e;if(!Number.isSafeInteger(t)||this._minimumResidentSplats>t||(a>t&&(a=t),a<this._minimumResidentSplats))throw Error(`GaussianSplattingStream: minimum resident splat count ${this._minimumResidentSplats} exceeds the device texture capacity ${t}.`)}if(!Number.isSafeInteger(a)||a<this._minimumResidentSplats||a<1)throw Error(`GaussianSplattingStream: resolved resident capacity is invalid.`);return this._residentBudget=a,a}_bytesPerResidentSplat(){let e=this._scene.getEngine().getCaps(),t=dt(e,0,!1);return ln+(Math.max(un,t)+(dt(e,this._shTextureCount,this._needsRotationScale)-t))}_collectAllFileIds(){let e=new Set;for(let t of this._leafNodes)for(let n of t.availableLevels){let r=t.lods[String(n)];r&&e.add(r.file)}return Array.from(e).sort((e,t)=>e-t)}_collectBaseFileIds(){let e=new Set;for(let t of this._leafNodes){let n=t.lods?.[String(t.baseLod)];n&&e.add(n.file)}return Array.from(e).sort((e,t)=>e-t)}_resolveMinimumResidentSplats(e,n){let r=t._SafeAddCounts(1,Math.max(0,Math.floor(n)),`minimum resident splats`);for(let n of e){let e=this._fileCounts.get(n);if(e===void 0||!Number.isSafeInteger(e)||e<=0)throw Error(`GaussianSplattingStream: required coarse metadata for file ${n} is unavailable or invalid.`);r=t._SafeAddCounts(r,e,`minimum resident splats`)}this._minimumResidentSplats=r}_resolveLod0SplatCount(){let e=0,t=!1;for(let n of this._leafNodes){if(n.availableLevels?.[0]!==0)continue;let r=n.lods?.[`0`];if(!r||(t=!0,!this._fileCounts.has(r.file)||!this._fileMeta.has(r.file))||(e+=r.count,!Number.isSafeInteger(e))){this._lod0SplatCount=Object.freeze({status:`unavailable`});return}}this._lod0SplatCount=Object.freeze(t?{status:`available`,count:e}:{status:`unavailable`})}async _gatherCountsAsync(e,r=!0){let i=0,a=0,o=0,s=e=>{let n=t._GetShInfo(e);n.degree>a&&(a=n.degree),n.coeffs>o&&(o=n.coeffs)};if(r&&this._metadata.environment)try{let e=this._rootUrl+this._metadata.environment,n=await this._downloadManager.loadFileAsync(e),r=await this._unzipAsync(new Uint8Array(n)),a=r.get(`meta.json`);if(a){let e=JSON.parse(new TextDecoder().decode(a));F(e,N(e)),i=t._GetSplatCount(e),s(e),this._environmentFiles=r}}catch(e){n.Warn(`GaussianSplattingStream: failed to load environment: `+(e?.message??e))}await Promise.all(e.map(async e=>{let r=this._metadata.filenames[e];if(!r)n.Warn(`GaussianSplattingStream: missing filename for file index ${e}.`);else try{let n=this._rootUrl+r,i=n.substring(0,n.lastIndexOf(`/`)+1),a=await this._downloadManager.loadFileAsync(n),o=JSON.parse(new TextDecoder().decode(new Uint8Array(a)));F(o,N(o)),this._fileCounts.set(e,t._GetSplatCount(o)),this._fileMeta.set(e,{sogData:o,subRootUrl:i})}catch(e){n.Warn(`GaussianSplattingStream: failed to load metadata for ${r}: ${e?.message??e}`)}}));for(let{sogData:e}of this._fileMeta.values())s(e);return this._decodeSh&&a>0&&o>0&&(this._streamShDegree=Math.max(this._streamShDegree,a),this._shTextureCount=Math.max(this._shTextureCount,Math.ceil(o*3/16))),this._streamOptions.rangeResidency&&this._initializeResidencyPages(e),i}_initializeResidencyPages(e){let t=new Set(e),r=[];for(let e of this._leafNodes)for(let n of e.availableLevels){let i=e.lods[String(n)];t.has(i.file)&&r.push(i)}let{pages:i,invalidFiles:a}=on(r,this._fileCounts,this._baseFileIds,this._metadata.filenames.length,this._nextPageId);for(let e of a)n.Warn(`GaussianSplattingStream: invalid LOD interval in file ${e}; keeping it as one resident file.`);for(let e of i){let t=this._fileMeta.get(e.source.file);this._fileMeta.set(e.id,t),this._fileCounts.set(e.id,e.source.count);let n=Object.freeze({...e.source});this._residencyPages.set(e.id,n);let r=this._resolveSplitPack(e.id,n,t.sogData);r&&this._splitPacks.set(e.id,r);for(let t of e.entries)t.file=e.id,t.offset-=e.source.offset}this._nextPageId+=i.length,i.length&&(this._forceLodUpdate=!0)}_resolveSplitPack(e,r,i){let a=this._streamOptions.rangePack;if(!a)return null;try{let o=a(r,i);if(!o)return null;try{F(o.sogData,N(o.sogData))}catch(t){return n.Warn(`GaussianSplattingStream: split pack for page ${e} is unusable (${t?.message??t}); using the source pack.`),null}return t._GetSplatCount(o.sogData)===r.count?o:(n.Warn(`GaussianSplattingStream: split pack for page ${e} does not hold ${r.count} splats; using the source pack.`),null)}catch(t){return n.Warn(`GaussianSplattingStream: rangePack failed for page ${e}: ${t?.message??t}; using the source pack.`),null}}async _loadPrefetchedPackAsync(e,n){let r=e.sogData,i=new Set([...r.means?.files??[],...r.scales?.files??[],...r.quats?.files??[],...r.sh0?.files??[],...r.shN?.files??[]]),a=new Map;if(await Promise.all(Array.from(i,async t=>{a.set(t,new Uint8Array(await this._downloadManager.loadFileAsync(e.subRootUrl+t,n)))})),this._disposed)return null;a.set(`meta.json`,new TextEncoder().encode(JSON.stringify(r)));let o=(await z(a,``,this._scene,!this._useGpuPositionReadback)).sogTextures;return o?this._disposed?(t._DisposePack(o),null):o:null}async _getRangeSourcePackAsync(e,n){if(this._rangeSourcePack?.file===e)return this._rangeSourcePackReuses++,this._rangeSourcePack.pack;this._disposeRangeSourcePack();let r=await this._loadPrefetchedPackAsync(n,e);return r?this._disposed?(t._DisposePack(r),null):(this._rangeSourcePackLoads++,this._rangeSourcePack={file:e,pack:r},r):null}_disposeRangeSourcePack(){this._rangeSourcePack&&=(t._DisposePack(this._rangeSourcePack.pack),null)}static _CloneLodMetadata(e){return{...e,tree:t._CloneLodNode(e.tree)}}static _CloneLodNode(e){let n={};if(e.bound&&(n.bound={min:Array.isArray(e.bound.min)?e.bound.min.slice():e.bound.min,max:Array.isArray(e.bound.max)?e.bound.max.slice():e.bound.max}),Array.isArray(e.children)&&(n.children=e.children.map(e=>t._CloneLodNode(e))),e.lods){n.lods={};for(let t of Object.keys(e.lods)){let r=e.lods[t];n.lods[t]=r&&typeof r==`object`?{...r}:r}}return n}_enqueueDecode(e){this._decodedFiles.has(e)||this._loadingFiles.has(e)||!this._fileMeta.has(e)||this._decodeQueue.indexOf(e)===-1&&this._decodeQueue.push(e)}_pumpDecodeQueue(){let e=0;for(;this._decodeQueue.length>0&&e<this._maxDecodesPerFrame;){let t=this._decodeQueue.shift();this._decodedFiles.has(t)||this._loadingFiles.has(t)||(e++,this._decodeFileAsync(t).catch(e=>{n.Warn(`GaussianSplattingStream: decode failed: `+(e?.message??e))}))}}_applyPositions(e,t,n){this._splatPositions.set(e,(this._positionBase+t)*4),this._updateBounds(e,n),this._sinkPostPositionsRange(t,n)}_sinkSetActiveRanges(e){this._host?this._host.setActiveRanges(e):this.setSplatIndexRanges(e)}_sinkPostPositionsRange(e,t){this._host?this._host.postPositionsRange(e,t):this._postWorkerPositionsRange(e,t)}_sinkNotifyDataChanged(){this._host?this._host.notifyDataChanged():this._notifyWorkerNewData()}get _sinkIsDepthSortSettled(){return this._host?this._host.isDepthSortSettled:this._isDepthSortSettled}async _probeReadbackAsync(e,t,r){if(this._readbackProbed=!0,!this._workBuffer)return;let i=Math.min(t,1024),a=!1;try{let t=await this._workBuffer.readCentersRangeAsync(e,i);if(this._disposed)return;if(t&&t.length>=i*4){a=!0;for(let e=0;e<i&&a;e++)for(let n=0;n<3;n++){let i=t[e*4+n],o=r[e*4+n];if(Math.abs(i-o)>.01*(1+Math.abs(o))){a=!1;break}}}}catch{a=!1}this._useGpuPositionReadback=a,n.Log(a?`GaussianSplattingStream: GPU position readback validated; streamed LOD positions are read back from the GPU.`:`GaussianSplattingStream: GPU position readback unavailable; decoding LOD positions on the CPU.`)}async _applyDecodedPositionsAsync(e,t,n,r=0){if(this._useGpuPositionReadback&&this._workBuffer){let e=await this._workBuffer.readCentersRangeAsync(t,n);if(this._disposed)return!1;if(e&&this._splatPositions)return this._applyPositions(e,t,n),!0}let i=e.positions.length>=(r+n)*4?e.positions.subarray(r*4,(r+n)*4):null;return!i||!this._splatPositions?!1:(this._applyPositions(i,t,n),!this._readbackProbed&&this._readbackCandidate&&await this._probeReadbackAsync(t,n,i),!0)}async _decodeEnvironmentAsync(){if(!this._environmentRange||!this._environmentFiles||!this._workBuffer)return;let e=this._environmentRange,r=!1;try{let i=await z(this._environmentFiles,``,this._scene,!this._useGpuPositionReadback,this._downloadManager),a=i.sogTextures;if(!a){n.Warn(`GaussianSplattingStream: environment decoding produced no texture data.`);return}try{if(this._disposed||!this._workBuffer||(await this._workBuffer.decodeAsync(a,e.offset),this._disposed))return;let t=await this._applyDecodedPositionsAsync(a,e.offset,e.count);if(this._disposed)return;if(!t){n.Warn(`GaussianSplattingStream: decoded positions could not be applied for the environment.`);return}if(this._residency?.pin(J,e.count)!==e.offset)throw Error(`GaussianSplattingStream: decoded environment could not be pinned.`);r=!0,i.trainedWithAntialiasing&&this._markAntialiased(J),this._refreshActiveRanges()}finally{t._DisposePack(a)}}catch(e){n.Warn(`GaussianSplattingStream: failed to decode environment: `+(e?.message??e))}finally{r||(this._residency?.free(J),this._environmentRange=null)}}async _decodeFileAsync(e){if(this._decodedFiles.has(e))return!0;if(this._loadingFiles.has(e)||!this._residency)return!1;let r=this._fileMeta.get(e),i=this._fileCounts.get(e);if(!r||i===void 0)return!1;this._loadingFiles.add(e),this._cancelledDecodes.delete(e);let a=!1,o=this._residencyPages.get(e),s=this._splitPacks.get(e),c=null;try{let l,u=!0;if(s)l=await this._loadPrefetchedPackAsync(s,e);else if(o){if(c=await this._acquireDecodeGateAsync(),this._disposed||this._cancelledDecodes.has(e))return!1;l=await this._getRangeSourcePackAsync(o.file,r),u=!1,l&&(this._activeRangeSource=o.file)}else l=(await z(r.sogData,r.subRootUrl,this._scene,!this._useGpuPositionReadback,this._downloadManager,e)).sogTextures??null;if(!l)return!1;s&&this._rangeSplitPackLoads++;let d=o&&!s?o.offset:0;c??=await this._acquireDecodeGateAsync();try{if(this._disposed||!this._workBuffer||this._cancelledDecodes.has(e))return!1;let t=this._residency;if(!t)return!1;let c=t.allocate(e,i);if(c===null&&(c=await this._relayoutAndAllocateAsync(e,i)),c===null)return this._cancelledDecodes.has(e)||n.Warn(`GaussianSplattingStream: resident memory budget full; skipping LOD file ${e}.`),!1;if(a=!0,this._disposed||!this._workBuffer||this._cancelledDecodes.has(e)||(o?await this._workBuffer.decodeAsync(l,c,d,i):await this._workBuffer.decodeAsync(l,c),this._disposed||this._cancelledDecodes.has(e)))return!1;let u=await this._applyDecodedPositionsAsync(l,c,i,d);if(this._disposed||this._cancelledDecodes.has(e))return!1;if(!u)return n.Warn(`GaussianSplattingStream: decoded positions could not be applied for LOD file ${e}.`),!1;if(this._baseFileIds.has(e)&&t.pin(e,i)!==c)throw Error(`GaussianSplattingStream: required coarse file ${e} could not be pinned.`);return this._decodedFiles.add(e),(s?.sogData??r.sogData).model===`antialiased`&&this._markAntialiased(e),this._applyDesiredLods()&&this._refreshActiveRanges(),!0}finally{u&&t._DisposePack(l)}}catch(t){if(!this._cancelledDecodes.has(e))throw t;return!1}finally{o&&!s&&c&&(this._activeRangeSource=null),c?.(),a&&!this._decodedFiles.has(e)&&this._residency?.free(e);let t=this._cancelledDecodes.has(e);this._loadingFiles.delete(e),this._cancelledDecodes.delete(e),t&&!this._disposed&&(this._fileRefs.get(e)??0)>0&&this._enqueueDecode(e)}}async _acquireDecodeGateAsync(){let e=this._decodeGate,t;return this._decodeGate=new Promise(e=>{t=e}),await e,t}async _relayoutAndAllocateAsync(e,t){return!this._residency||!this._workBuffer||this._residency.freeSize<t?null:await new Promise(n=>{let r=()=>{this._disposed||!this._residency||!this._workBuffer||this._cancelledDecodes.has(e)?n(null):this._workBuffer.isRelayoutReady()?(this._performRelayout(),n(this._residency.allocate(e,t))):this._scene.onBeforeRenderObservable.addOnce(r)};this._scene.onBeforeRenderObservable.addOnce(r)})}_performRelayout(){if(!this._residency||!this._workBuffer||!this._splatPositions)return;let e=this._relayoutOldOffsets;e.clear();for(let t of this._residency.getResidentBlocks())e.set(t.file,t.offset);if(this._residency.compact().length===0)return;let t=this._residency.capacity;this._relayoutSrcIndex&&this._relayoutSrcIndex.length===t||(this._relayoutSrcIndex=new Float32Array(t));let n=this._relayoutSrcIndex;n.fill(-1);let r=this._residency.getResidentBlocks();for(let t of r){let r=e.get(t.file);for(let e=0;e<t.count;e++)n[t.offset+e]=r+e}this._workBuffer.relayoutSync(n);let i=this._splatPositions,a=this._positionBase;r.sort((e,t)=>e.offset-t.offset);for(let t of r){let n=e.get(t.file);n!==t.offset&&i.copyWithin((a+t.offset)*4,(a+n)*4,(a+n+t.count)*4)}if(this._environmentRange){let e=this._residency.offset(J);e!==void 0&&(this._environmentRange.offset=e)}this._sinkNotifyDataChanged(),this._refreshActiveRanges()}_onFileEvicted(e){this._decodedFiles.delete(e),this._unmarkAntialiased(e)}_cappedLevelForNode(e,t){let n=e.availableLevels,r=this._maxDetailLod,i=-1,a=1/0;for(let e of n){if(e<r)continue;let n=Math.abs(e-t);n<a&&(i=e,a=n)}return i<0?e.baseLod:i}_computeTargetLevels(){let e=this._effectiveSplatBudget();if(e<=0){for(let e of this._leafNodes){let t=e.optimalLod??e.baseLod;e.targetLevel=this._cappedLevelForNode(e,t)}return}let t=Math.max(0,e-this._environmentSplatCount());this._convergePixelThreshold(t);let n=this._lodPixelThreshold;for(let e of this._leafNodes)e.targetLevel=this._budgetedLevel(e,n)}_environmentSplatCount(){let e=this._environmentRange?Math.floor(Number(this._environmentRange.count)):0;return Number.isFinite(e)&&e>0?e:0}_budgetedLevel(e,t){let n=e.optimalLod??e.baseLod,r=e.pixelSize??0,i=0;return r>0&&t>r&&(i=Math.max(0,Math.round(Math.log(t/r)/Math.log(this._lodMultiplier)))),this._cappedLevelForNode(e,n+i)}_countAtLevel(e,t){let n=e.lods[String(t)];return n?n.count:0}_totalSplatsAtThreshold(e){let t=0;for(let n of this._leafNodes)t+=this._countAtLevel(n,this._budgetedLevel(n,e));return t}_convergePixelThreshold(e){if(this._totalSplatsAtThreshold(1)<=e){this._lodPixelThreshold=1;return}let t=1;for(let e of this._leafNodes)e.pixelSize&&e.pixelSize>t&&(t=e.pixelSize);let n=Math.min(32,Math.max(1,this._metadata.lodLevels)),r=t*this._lodMultiplier**+(n+1);if(this._totalSplatsAtThreshold(r)>e){this._lodPixelThreshold=r;return}let i=1,a=r;for(let t=0;t<40&&a-i>.001*a;t++){let t=.5*(i+a);this._totalSplatsAtThreshold(t)<=e?a=t:i=t}this._lodPixelThreshold=a}_residentLevelAtLeast(e,t){for(let n of e.availableLevels)if(n>=t&&this._decodedFiles.has(e.lods[String(n)].file))return n;return null}_applyDesiredLods(){let e=!1;for(let t of this._leafNodes){let n=t.targetLevel??t.baseLod,r;if(this._splatBudgetEnabled()&&t.activeLod!==void 0&&t.activeLod<n){let r=this._residentLevelAtLeast(t,n);r!==null&&r!==t.activeLod&&(this._switchActiveFile(t,t.lods[String(r)].file),t.activeLod=r,t.lodCooldown=this._lodCooldownFrames,e=!0)}if(!(t.lodCooldown&&t.lodCooldown>0)){if(n!==t.activeLod){let i=t.lods[String(n)];i&&(this._decodedFiles.has(i.file)?(this._switchActiveFile(t,i.file),t.activeLod=n,t.lodCooldown=this._lodCooldownFrames,e=!0):r=i.file)}t.pendingFile!==r&&(t.pendingFile!==void 0&&this._releaseFileRef(t.pendingFile),r!==void 0&&this._acquirePendingFile(r),t.pendingFile=r)}}return e}_switchActiveFile(e,t){e.activeFile!==t&&(e.activeFile!==void 0&&this._releaseFileRef(e.activeFile),this._acquireFileRef(t),e.activeFile=t)}_acquireFileRef(e){let t=(this._fileRefs.get(e)??0)+1;this._fileRefs.set(e,t),t===1&&this._residency?.cancelEviction(e)}_acquirePendingFile(e){this._acquireFileRef(e),this._enqueueDecode(e)}_releaseFileRef(e){let t=(this._fileRefs.get(e)??0)-1;if(t>0){this._fileRefs.set(e,t);return}if(this._fileRefs.delete(e),this._decodedFiles.has(e)){this._evictionEnabled&&this._residency?.scheduleEviction(e);return}let n=this._decodeQueue.indexOf(e);if(n!==-1&&this._decodeQueue.splice(n,1),this._loadingFiles.has(e)){let t=this._residencyPages.get(e);if(t){let n=!1;for(let e of this._decodeQueue)if(!this._splitPacks.has(e)&&this._residencyPages.get(e)?.file===t.file){n=!0;break}this.cancelRangeLoads([e],n?[t.file]:[])}else this._cancelledDecodes.add(e),this._downloadManager.cancelGroup(e)}else if(n!==-1){let t=this._residencyPages.get(e);if(t&&!this._splitPacks.has(e)){let e=!1,n=!1;for(let r of this._loadingFiles)if(!(this._splitPacks.has(r)||this._residencyPages.get(r)?.file!==t.file)){if(this._cancelledDecodes.has(r))n=!0;else{e=!0;break}}if(n&&!e){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===t.file){e=!0;break}e||this._downloadManager.cancelGroup(t.file)}}}}_onLodFrame(){if(this._disposed||!this._baseLayerReady)return;if(this._hostCompound&&this._scanVisibleStaticParts()!==this._staticPartState&&this._updateAntialiasing(),this._rangeSourcePack){let e=this._rangeSourcePack.file,t=this._activeRangeSource===e;if(!t){for(let n of this._loadingFiles)if(!this._cancelledDecodes.has(n)&&!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}if(!t){for(let n of this._decodeQueue)if(!this._splitPacks.has(n)&&this._residencyPages.get(n)?.file===e){t=!0;break}}t||this._disposeRangeSourcePack()}let e=!1;for(let t of this._leafNodes)t.lodCooldown&&t.lodCooldown>0&&(t.lodCooldown--,t.lodCooldown===0&&t.targetLevel!==void 0&&t.targetLevel!==t.activeLod&&(e=!0));this._evictionEnabled&&this._residency?.tick(),this._pumpDecodeQueue();let t=this._updateNodeFrustum(),n=this._forceLodUpdate||t||e;if(!n&&++this._framesSinceLodUpdate>=this._lodUpdateInterval){let e=this._getActiveLodCameras(),t=this._lodUpdateDistance;if(e.length!==this._lastLodCamPositions.length||this._computeLodSignature(e)!==this._lastLodSignature)n=!0;else for(let r=0;r<e.length;r++)if(l.DistanceSquared(e[r].globalPosition,this._lastLodCamPositions[r])>=t*t){n=!0;break}}if(n){this._forceLodUpdate=!1,this._framesSinceLodUpdate=0;let e=this._getActiveLodCameras();this._lastLodCamPositions.length=0;for(let t of e)this._lastLodCamPositions.push(t.globalPosition.clone());this._lastLodSignature=this._computeLodSignature(e),this.evaluateOptimalLods(),this._computeTargetLevels(),this._applyDesiredLods()&&this._refreshActiveRanges()}}_computeLodSignature(e){let t=this._scene.getEngine(),n=`${t.getRenderWidth()}x${t.getRenderHeight()}#${this._getEffectiveWorldMatrix(!1).updateFlag}`;for(let t of e){let e=t.viewport;n+=`|${t.uniqueId}:${t.fov}:${t.fovMode}:${e.x},${e.y},${e.width},${e.height}`}return n}_updateNodeFrustum(){let e=this._getActiveLodCameras(),t=!1;if(!this._frustumCulling||e.length===0){for(let e of this._leafNodes)e.inFrustum===!1&&(e.inFrustum=!0,t=!0);return t}let n=this._leafNodes,r=this._frustumScratch,i=this._getEffectiveWorldMatrix(!1);for(let e=0;e<n.length;e++)r[e]=!1;for(let t of e){t.getViewMatrix().multiplyToRef(t.getProjectionMatrix(),this._cullCameraViewProj),i.multiplyToRef(this._cullCameraViewProj,this._cullViewProj),c.GetPlanesToRef(this._cullViewProj,this._frustumPlanes);let e=!0;for(let t of this._frustumPlanes)if(!Number.isFinite(t.normal.x)||!Number.isFinite(t.normal.y)||!Number.isFinite(t.normal.z)||!Number.isFinite(t.d)||t.normal.lengthSquared()===0){e=!1;break}if(e)for(let e=0;e<n.length;e++)!r[e]&&n[e].cullBounds.isInFrustum(this._frustumPlanes)&&(r[e]=!0);else for(let e=0;e<n.length;e++)r[e]=!0}for(let e=0;e<n.length;e++)r[e]!==n[e].inFrustum&&(n[e].inFrustum=r[e],t=!0);return t}static _NormalizeResidentLimit(e,t,n){if(!Number.isFinite(e))throw RangeError(`GaussianSplattingStream: ${t} must be finite.`);if(e<=0)return 0;let r=n?Math.max(1,Math.floor(e)):e;if(r>2**53-1)throw RangeError(`GaussianSplattingStream: ${t} is outside the supported range.`);return r}static _SafeAddCounts(e,t,n){let r=e+t;if(!Number.isSafeInteger(e)||e<0||!Number.isSafeInteger(t)||t<0||!Number.isSafeInteger(r))throw Error(`GaussianSplattingStream: ${n} exceeds the supported integer range.`);return r}static _GetSplatCount(e){let t=e.count??(Array.isArray(e.means.shape)?e.means.shape[0]:0),n=Math.floor(Number(t));return Number.isFinite(n)&&n>0?n:0}static _GetShInfo(e){if(!e.shN)return{degree:0,coeffs:0};let t=0,r=e.shN.bands;if(typeof r==`number`&&Number.isFinite(r)&&r>0)t=Math.floor(r);else if(Array.isArray(e.shN.shape)&&Number.isFinite(e.shN.shape[1])&&e.shN.shape[1]>0){let n=Math.floor(e.shN.shape[1]/3);t=n>0?Math.round(Math.sqrt(n+1)-1):0}return t>0?(t>Y&&(n.Warn(`GaussianSplattingStream: SH degree ${t} exceeds the maximum supported (${Y}); clamping.`),t=Y),{degree:t,coeffs:(t+1)**2-1}):{degree:0,coeffs:0}}static _DisposePack(e){e.meansTextureL.dispose(),e.meansTextureU.dispose(),e.scalesTexture.dispose(),e.quatsTexture.dispose(),e.sh0Texture.dispose(),e.shCentroidsTexture?.dispose(),e.shLabelsTexture?.dispose(),e.codebookTexture?.dispose()}_updateBounds(e,t){let n=this._boundsMin,r=this._boundsMax;for(let i=0;i<t;i++){let t=e[i*4+0],a=e[i*4+1],o=e[i*4+2];n.minimizeInPlaceFromFloats(t,a,o),r.maximizeInPlaceFromFloats(t,a,o)}this._host?this._host.expandBounds(n,r):this.setBoundingInfo(new o(n,r))}_refreshActiveRanges(){let e=[],n=new Set;this._environmentRange&&(e.push({offset:this._environmentRange.offset,count:this._environmentRange.count}),n.add(J));for(let t of this._leafNodes){if(t.activeLod===void 0)continue;let r=t.lods[String(t.activeLod)];if(!r)continue;let i=this._residency?.offset(r.file);i!==void 0&&(e.push({offset:i+r.offset,count:r.count}),n.add(r.file))}this._sinkSetActiveRanges(t._CoalesceRanges(e)),this._activeFileIds=n,this._updateAntialiasing()}static _CoalesceRanges(e){if(e.length<=1)return e;let t=e.slice().sort((e,t)=>e.offset-t.offset),n=[{offset:t[0].offset,count:t[0].count}];for(let e=1;e<t.length;e++){let r=n[n.length-1],i=t[e],a=r.offset+r.count;i.offset<=a?r.count=Math.max(a,i.offset+i.count)-r.offset:n.push({offset:i.offset,count:i.count})}return n}async _unzipAsync(e){let t=this._streamOptions.fflate;t||=(window.fflate===void 0&&await v.LoadScriptAsync(this._streamOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let n=t.unzipSync(e),r=new Map;for(let[e,t]of Object.entries(n))r.set(e,t);return r}};function lr(e){if(e&&`kernelSize`in e&&`compensation`in e){let t=e;t.kernelSize=.1,t.compensation=!0}}var $=class e{constructor(t={}){this.name=y.name,this._assetContainer=null,this.extensions=y.extensions,this._loadingOptions={...e._DefaultLoadingOptions,...t}}createPlugin(t){return new e(t[y.name])}async importMeshAsync(e,t,n,r,i,a){let o=this._tryCreateLODStream(t,n,r);return o?{meshes:[o],particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}:await this._parseAsync(e,t,n,r).then(e=>({meshes:e,particleSystems:[],skeletons:[],animationGroups:[],transformNodes:[],geometries:[],lights:[],spriteManagers:[]}))}_tryCreateLODStream(e,t,n){if(typeof t!=`string`)return null;let r;try{r=JSON.parse(t)}catch{return null}return cr.IsLODMetadata(r)?e._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let t=new cr(`GaussianSplattingStream`,r,n,e,{deflateURL:this._loadingOptions.deflateURL,fflate:this._loadingOptions.fflate});return t._parentContainer=this._assetContainer,t}):null}static _BuildPointCloud(e,n,r){return n.byteLength?e._executeWithBlockedEntityCollection(!!r,()=>{let i=new Uint8Array(n),o=new Float32Array(n),s=i.length/32,c=new Float32Array(s*3),l=new Float32Array(s*4);for(let e=0;e<s;e++)c[e*3+0]=o[8*e+0],c[e*3+1]=o[8*e+1],c[e*3+2]=o[8*e+2],l[e*4+0]=i[32*e+24+0]/255,l[e*4+1]=i[32*e+24+1]/255,l[e*4+2]=i[32*e+24+2]/255,l[e*4+3]=1;let u=new t(`PointCloud`,e);u._parentContainer=r;let f=new a;f.positions=c,f.colors=l,f.applyToMesh(u),u.geometry._parentContainer=r,r?.geometries.push(u.geometry);let m=new p(`point cloud material`,e);return m.emissiveColor=d.White(),m.disableLighting=!0,m.pointsCloud=!0,m.pointSize=1,m._parentContainer=r,r?.materials.push(m),u.material=m,u}):null}static _BuildMesh(e,n){let r=new t(`PLYMesh`,e),i=new Uint8Array(n.data),o=new Float32Array(n.data),s=i.length/32,c=[],l=new a;for(let e=0;e<s;e++){let t=o[8*e+0],n=o[8*e+1],r=o[8*e+2];c.push(t,n,r)}if(n.hasVertexColors){let e=new Float32Array(s*4);for(let t=0;t<s;t++){let n=i[32*t+24+0]/255,r=i[32*t+24+1]/255,a=i[32*t+24+2]/255;e[t*4+0]=n,e[t*4+1]=r,e[t*4+2]=a,e[t*4+3]=1}l.colors=e}return l.positions=c,l.indices=n.faces,l.applyToMesh(r),r}async _unzipWithFFlateAsync(e){let t=this._loadingOptions.fflate;t||=(window.fflate===void 0&&await v.LoadScriptAsync(this._loadingOptions.deflateURL??`https://unpkg.com/fflate/umd/index.js`),window.fflate);let{unzipSync:n}=t,r=n(e),i=new Map;for(let[e,t]of Object.entries(r))i.set(e,t);return i}_parseAsync(t,r,i,a){let o=[],s=t=>{r._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let n=this._loadingOptions.gaussianSplattingMesh??new C(`GaussianSplatting`,null,r,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);n._parentContainer=this._assetContainer,o.push(n),t.trainedWithAntialiasing&&lr(n.material),t.sogTextures?n.setSogTextureData(t.sogTextures):n.updateData(t.data,t.sh,{flipY:!1,opacityScale:t.opacityScale},void 0,t.shDegree),n.opacityScale=t.opacityScale??1,n.scaling.y*=-1,n.computeWorldMatrix(!0),n.safeOrbitCameraLimits=e._ExtractSafeOrbitLimits(t)})},c=r.getEngine(),u=this._loadingOptions.useSogTextures;u&&!c.isWebGPU&&c.version<2&&(n.Warn(`SPLATFileLoader: useSogTextures requires WebGL2 or WebGPU. Falling back to CPU path.`),u=!1);let d=u?z:ie;if(typeof i==`string`){let e=JSON.parse(i);if(e&&e.means&&e.scales&&e.quats&&e.sh0)return new Promise((t,n)=>{d(e,a,r).then(e=>{s(e),t(o)}).catch(e=>{n(Error(`Failed to parse SOG data.`,{cause:e}))})})}let f=i instanceof ArrayBuffer?new Uint8Array(i):i;if(f[0]===80&&f[1]===75)return new Promise((e,t)=>{this._unzipWithFFlateAsync(f).then(n=>{d(n,a,r).then(t=>{s(t),e(o)}).catch(e=>{t(Error(`Failed to parse SOG zip data.`,{cause:e}))})})});let p=t=>{e._ConvertPLYToSplat(i).then(n=>{switch(n.mode){case 0:r._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let t=this._loadingOptions.gaussianSplattingMesh??new C(`GaussianSplatting`,null,r,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);switch(t._parentContainer=this._assetContainer,o.push(t),t.updateData(n.data,n.sh,{flipY:!1},void 0,n.shDegree),t.scaling.y*=-1,n.chirality===`RightHanded`&&(t.scaling.y*=-1),n.upAxis){case`X`:t.rotation=new l(0,0,Math.PI/2);break;case`Y`:t.rotation=new l(0,0,Math.PI);break;case`Z`:t.rotation=new l(-Math.PI/2,Math.PI,0)}t.computeWorldMatrix(!0),t.safeOrbitCameraLimits=e._ExtractSafeOrbitLimits(n)});break;case 1:{let t=e._BuildPointCloud(r,n.data,this._assetContainer);t&&o.push(t);break}case 2:r._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{if(n.faces)o.push(e._BuildMesh(r,n));else throw Error(`PLY mesh doesn't contain face informations.`)});break;default:throw Error(`Unsupported Splat mode`)}this.applyAutoCameraLimits(e._ExtractSafeOrbitLimits(n),r),t(o)})},m=f[0]===31&&f[1]===139,h=f[0]===78&&f[1]===71&&f[2]===83&&f[3]===80;if(!m&&!h)return new Promise(e=>{p(e)});let g=(t,n)=>{r._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{let n=this._loadingOptions.gaussianSplattingMesh??new C(`GaussianSplatting`,null,r,this._loadingOptions.keepInRam,this._loadingOptions.needsRotationScaleTextures);t.trainedWithAntialiasing&&lr(n.material),n._parentContainer=this._assetContainer,o.push(n),n.updateData(t.data,t.sh,{flipY:!1},void 0,t.shDegree),this._loadingOptions.flipY||(n.scaling.y*=-1,n.computeWorldMatrix(!0));let i=e._ExtractSafeOrbitLimits(t);n.safeOrbitCameraLimits=i,this.applyAutoCameraLimits(i,r)}),n(o)};if(this._loadingOptions.spzLibraryUrl)return A(this._loadingOptions.spzLibraryUrl).then(e=>{let t=e.loadSpzFromBuffer(new Uint8Array(i),{to:e.CoordinateSystem.RUB});return j(t,r).then(e=>new Promise(t=>{g(e,t)}))});if(h)return Promise.reject(Error(`SPZ V4+ files (NGSP format) are not supported by the native fallback loader. Please provide a valid 'spzLibraryUrl' in the loading options to use the WASM-based SPZ library, or ensure WebAssembly is available in your environment.`));let _=new ReadableStream({start(e){e.enqueue(new Uint8Array(i)),e.close()}}),v=new DecompressionStream(`gzip`),y=_.pipeThrough(v);return new Promise(e=>{new Response(y).arrayBuffer().then(t=>{O(t,r,this._loadingOptions).then(t=>{g(t,e)})}).catch(()=>{p(e)})})}static _ExtractSafeOrbitLimits(e){return e.safeOrbitCameraRadiusMin===void 0&&e.safeOrbitCameraElevationMinMax===void 0?null:{radiusMin:e.safeOrbitCameraRadiusMin,elevationMinMax:e.safeOrbitCameraElevationMinMax}}applyAutoCameraLimits(e,t){if(!this._loadingOptions.disableAutoCameraLimits&&e&&t.activeCamera?.getClassName()===`ArcRotateCamera`){let n=t.activeCamera;e.elevationMinMax&&(n.lowerBetaLimit=Math.PI*.5-e.elevationMinMax[1],n.upperBetaLimit=Math.PI*.5-e.elevationMinMax[0]),e.radiusMin&&(n.lowerRadiusLimit=e.radiusMin)}}loadAssetContainerAsync(e,t,n){let r=new D(e);return this._assetContainer=r,this.importMeshAsync(null,e,t,n).then(e=>{for(let t of e.meshes)r.meshes.push(t);return this._assetContainer=null,r}).catch(e=>{throw this._assetContainer=null,e})}loadAsync(e,t,n){return this.importMeshAsync(null,e,t,n).then(()=>{})}static _ConvertPLYToSplat(e){let t=new Uint8Array(e),r=new TextDecoder().decode(t.slice(0,10240)),i=r.indexOf(`end_header
`);if(i<0||!r)return new Promise(t=>{t({mode:0,data:e,rawSplat:!0})});let a=parseInt(/element vertex (\d+)\n/.exec(r)[1]),o=/element face (\d+)\n/.exec(r),s=0;o&&(s=parseInt(o[1]));let c=/element chunk (\d+)\n/.exec(r),l=0;c&&(l=parseInt(c[1]));let u=0,d=0,f={double:8,int:4,uint:4,float:4,short:2,ushort:2,uint16:2,uchar:1,list:0},p={Vertex:0,Chunk:1,SH:2,Float_Tuple:3,Float:4,Uchar:5},m=p.Chunk,h=[],g=[],_=r.slice(0,i).split(`
`),v={};for(let t of _)if(t.startsWith(`property `)){let[,r,i]=t.split(` `);if(m==p.Chunk)g.push({name:i,type:r,offset:d}),d+=f[r];else if(m==p.Vertex)h.push({name:i,type:r,offset:u}),u+=f[r];else if(m==p.SH)h.push({name:i,type:r,offset:u});else if(m==p.Float_Tuple){let t=new DataView(e,d,f.float*2);v.safeOrbitCameraElevationMinMax=[t.getFloat32(0,!0),t.getFloat32(4,!0)]}else if(m==p.Float)v.safeOrbitCameraRadiusMin=new DataView(e,d,f.float).getFloat32(0,!0);else if(m==p.Uchar){let t=new DataView(e,d,f.uchar);i==`up_axis`?v.upAxis=t.getUint8(0)==0?`X`:t.getUint8(0)==1?`Y`:`Z`:i==`chirality`&&(v.chirality=t.getUint8(0)==0?`LeftHanded`:`RightHanded`)}f[r]||n.Warn(`Unsupported property type: ${r}.`)}else if(t.startsWith(`element `)){let[,e]=t.split(` `);e==`chunk`?m=p.Chunk:e==`vertex`?m=p.Vertex:e==`sh`?m=p.SH:e==`safe_orbit_camera_elevation_min_max_radians`?m=p.Float_Tuple:e==`safe_orbit_camera_radius_min`?m=p.Float:(e==`up_axis`||e==`chirality`)&&(m=p.Uchar)}let y=u,b=d;return C.ConvertPLYWithSHToSplatAsync(e).then(async t=>{let n=new DataView(e,i+11),r=b*l+y*a,o=[];if(s)for(let e=0;e<s;e++){let e=n.getUint8(r);if(e==3){r+=1;for(let t=0;t<e;t++){let e=n.getUint32(r+(2-t)*4,!0);o.push(e)}r+=12}}if(l)return await new Promise(e=>{e({mode:0,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:o,hasVertexColors:!1,compressed:!0,rawSplat:!1})});let c=0,u=0,d=[`x`,`y`,`z`,`scale_0`,`scale_1`,`scale_2`,`opacity`,`rot_0`,`rot_1`,`rot_2`,`rot_3`],f=[`red`,`green`,`blue`,`f_dc_0`,`f_dc_1`,`f_dc_2`];for(let e=0;e<h.length;e++){let t=h[e];d.includes(t.name)&&c++,f.includes(t.name)&&u++}let p=c==d.length&&u>=3,m=s?2:+!p;return await new Promise(e=>{e({...v,mode:m,data:t.buffer,sh:t.sh,shDegree:t.shDegree,faces:o,hasVertexColors:!!u,compressed:!1,rawSplat:!1})})})}};$._DefaultLoadingOptions={keepInRam:!1,flipY:!1,needsRotationScaleTextures:!1,spzLibraryUrl:typeof WebAssembly==`object`?k:void 0};var ur=!1;function dr(){ur||(ur=!0,m(new $))}export{dr as RegisterSPLATFileLoader,$ as SPLATFileLoader};