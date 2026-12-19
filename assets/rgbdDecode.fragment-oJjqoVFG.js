import{Pa as e,Va as t}from"./sceneLoader-CLXsWNEb.js";import{t as n}from"./helperFunctions-eG4MXZiO.js";var r=t({rgbdDecodePixelShader:()=>s}),i=`rgbdDecodePixelShader`,a=`varying vec2 vUV;uniform sampler2D textureSampler;
#include<helperFunctions>
#define CUSTOM_FRAGMENT_DEFINITIONS
void main(void) 
{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}`;e.ShadersStore[i]||(e.ShadersStore[i]=a);var o=[n];for(let t of o)e.IncludesShadersStore[t.name]||(e.IncludesShadersStore[t.name]=t.shader);var s={name:i,shader:a};export{r as t};