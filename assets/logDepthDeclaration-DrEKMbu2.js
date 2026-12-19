import{Pa as e,Va as t}from"./sceneLoader-CLXsWNEb.js";var n=t({logDepthDeclaration:()=>a}),r=`logDepthDeclaration`,i=`#ifdef LOGARITHMICDEPTH
uniform float logarithmicDepthConstant;varying float vFragmentDepth;
#endif
`;e.IncludesShadersStore[r]||(e.IncludesShadersStore[r]=i);var a={name:r,shader:i};export{n,a as t};