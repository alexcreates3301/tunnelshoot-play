import{Pa as e,Va as t}from"./sceneLoader-CLXsWNEb.js";var n=t({clearQuadPixelShaderWGSL:()=>a}),r=`clearQuadPixelShader`,i=`uniform color: vec4f;@fragment
fn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=uniforms.color;}
`;e.ShadersStoreWGSL[r]||(e.ShadersStoreWGSL[r]=i);var a={name:r,shader:i};export{n as t};