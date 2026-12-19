import{Pa as e,Va as t}from"./sceneLoader-CLXsWNEb.js";import{r as n,t as r}from"./clipPlaneFragmentDeclaration-C9dRxA5B.js";import{t as i}from"./logDepthDeclaration-DrEKMbu2.js";import{t as a}from"./logDepthFragment-L3RSunJ6.js";var o=t({outlinePixelShader:()=>u}),s=`outlinePixelShader`,c=`#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
uniform vec4 color;
#ifdef ALPHATEST
varying vec2 vUV;uniform sampler2D diffuseSampler;
#endif
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#ifdef ALPHATEST
if (texture2D(diffuseSampler,vUV).a<0.4)
discard;
#endif
#include<logDepthFragment>
gl_FragColor=color;
#define CUSTOM_FRAGMENT_MAIN_END
}`;e.ShadersStore[s]||(e.ShadersStore[s]=c);var l=[r,i,n,a];for(let t of l)e.IncludesShadersStore[t.name]||(e.IncludesShadersStore[t.name]=t.shader);var u={name:s,shader:c};export{o as t};