import{Pa as e,Va as t}from"./sceneLoader-CLXsWNEb.js";import{r as n,t as r}from"./clipPlaneFragmentDeclaration-D8T9naEO.js";import{t as i}from"./logDepthDeclaration-DlDLu-zg.js";import{t as a}from"./logDepthFragment-D4ALD9ys.js";var o=t({outlinePixelShaderWGSL:()=>u}),s=`outlinePixelShader`,c=`uniform color: vec4f;
#ifdef ALPHATEST
varying vUV: vec2f;var diffuseSamplerSampler: sampler;var diffuseSampler: texture_2d<f32>;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
@fragment
fn main(input: FragmentInputs)->FragmentOutputs {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#ifdef ALPHATEST
if (textureSample(diffuseSampler,diffuseSamplerSampler,fragmentInputs.vUV).a<0.4) {discard;}
#endif
#include<logDepthFragment>
fragmentOutputs.color=uniforms.color;
#define CUSTOM_FRAGMENT_MAIN_END
}`;e.ShadersStoreWGSL[s]||(e.ShadersStoreWGSL[s]=c);var l=[r,i,n,a];for(let t of l)e.IncludesShadersStoreWGSL[t.name]||(e.IncludesShadersStoreWGSL[t.name]=t.shader);var u={name:s,shader:c};export{o as t};