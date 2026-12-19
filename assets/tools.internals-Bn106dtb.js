import{Na as e,tr as t}from"./sceneLoader-CLXsWNEb.js";var n=0;async function r(r,i){return await new Promise((a,o)=>{let s,c;if(e())s=window,c=`window`;else if(typeof self<`u`)s=self,c=`self`;else{o(Error(`Cannot load script module outside of a window or a worker`));return}s._LoadScriptModuleResolve||(s._LoadScriptModuleResolve={}),s._LoadScriptModuleResolve[n]=a,r+=`
            ${c}._LoadScriptModuleResolve[${n}](returnedValue);
            ${c}._LoadScriptModuleResolve[${n}] = undefined;
        `,n++,t.LoadScript(r,void 0,(e,t)=>{o(t||Error(e))},i,!0)})}export{r as t};