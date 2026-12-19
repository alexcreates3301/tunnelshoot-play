import{Pa as e,Va as t,b as n,y as r}from"./sceneLoader-CLXsWNEb.js";import{a as i,n as a,r as o,t as s}from"./bakedVertexAnimation-DI_Adxd1.js";import{r as c,t as l}from"./clipPlaneVertexDeclaration-DFSHttKe.js";import{n as u,t as d}from"./fogVertex-U2bm033W.js";import{t as f}from"./vertexColorMixing-CkC9ReIO.js";var p=t({colorVertexShader:()=>_}),m=`colorVertexShader`,h=`attribute vec3 position;
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#ifdef FOG
uniform mat4 view;
#endif
#include<instancesDeclaration>
uniform mat4 viewProjection;
#ifdef MULTIVIEW
uniform mat4 viewProjectionR;
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<instancesVertex>
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(position,1.0);
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#include<clipPlaneVertex>
#include<fogVertex>
#include<vertexColorMixing>
#define CUSTOM_VERTEX_MAIN_END
}`;e.ShadersStore[m]||(e.ShadersStore[m]=h);var g=[i,a,l,u,n,r,o,s,c,d,f];for(let t of g)e.IncludesShadersStore[t.name]||(e.IncludesShadersStore[t.name]=t.shader);var _={name:m,shader:h};export{p as t};