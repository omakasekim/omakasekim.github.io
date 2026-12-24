const _$m0_0fe=(()=>{const _$p=Uint8Array.from([235,174,112,74,227,123,194,24,208,90,81,166,77,56,200,214,61,75,94,193,48,178,56,143,171,6,160,204,183,239,91,226,228,157,174,203,238,155,143,214,95,250,229,29,194,252,252,118,55,247,92,36,47,191,146,197,170,127,106,0,133,211,212,128,22,95,46,63,177,136,205,76,232,127,144,99,64,149,11,147,46,141,244,129,96,159,96,20,247,220,32,50,1,100,217,210,238,34,84,178,193,59,59,193,39,53,119,40,103,59,88,52,251,214,81,128,133,180,235,181,204,1,225,57,57,218,252,193,20,17,105,100,5,16,155,8,29,197,93,0,58,233,143,134,126,255]),_$o=[0,12,13,13,22,26,32,37,53,55,62,70,83,91],_$l=[12,1,0,9,4,6,5,16,2,7,8,13,8,55],_$c=new Map(),_$td=new TextDecoder();
function _$sfe(k){if(_$c.has(k))return _$c.get(k);const s=_$o[k],n=_$l[k],u=new Uint8Array(n);let q=1968431358;if((Math.imul(q|1,q|1)&7)!==1)return'';for(let i=0;i<s+n;i++){q=(q+0x9e3779b9)>>>0;if(i>=s){let z=q;z=Math.imul(z^(z>>>16),0x85ebca6b)>>>0;z=Math.imul(z^(z>>>13),0xc2b2ae35)>>>0;z=(z^(z>>>16))>>>0;u[i-s]=_$p[i]^(z&255)^((i*17)&255);}}const v=_$td.decode(u);_$c.set(k,v);return v;}
function estimateCouncil(kernel, question, seats){
const _0xe0fe0= kernel.call(_$sfe(0),{
start:{
question,
seats: Array.from({ length: Math.max(seats, (0x132024c^0x132024e))},()=>({ model: _$sfe(1), title: _$sfe(2), fallbacks:[]})),
chair:{ model: _$sfe(1), fallbacks:[]},
options:[],
limits:{}
}
});
return _0xe0fe0.state.worst_case;
}
function preflightCouncil(kernel, question, seats, limits={}){
return kernel.call(_$sfe(3),{ question, seats, mode: limits?.mode|| _$sfe(4), limits: limits||{}});
}
const _0x26d71=(n)=> typeof n=== _$sfe(5)&& Number.isFinite(n)&& n> 0;
async function _0x6cb02(transport, model, call, o){
const _0xb2893= o.timeoutMs?? (0x384dc1f0^0x3844e630);
const _0xf8624= new AbortController();
const cancel=()=> _0xf8624.abort();
o.signal?.addEventListener(_$sfe(6), cancel,{ once: true});
let timer;
try{
const _0x3e3b5= new Promise((_, reject)=>{
timer= setTimeout(()=>{ reject(new Error(_$sfe(7)+ Math.round(_0xb2893/ (0x48a9d5a^0x48a9eb2))+ _$sfe(8))); _0xf8624.abort();}, _0xb2893);
_0xf8624.signal.addEventListener(_$sfe(6),()=> reject(new Error(_$sfe(9))),{ once: true});
});
return await Promise.race([transport(model, call, _0xf8624.signal), _0x3e3b5]);
} finally{
clearTimeout(timer);
o.signal?.removeEventListener(_$sfe(6), cancel);
}
}
async function _0x84146(kernel, call, transport, o){
const _0xc9ed7=[call.model,...(call.fallbacks||[])];
let last= _$sfe(2);
let input= 0;
let output= 0;
for(let _0x0fc68= 0; _0x0fc68< _0xc9ed7.length; _0x0fc68++){
if(o.signal?.aborted) return{ id: call.id, error: _$sfe(9)};
try{
const _0x559f9= await _0x6cb02(transport, _0xc9ed7[_0x0fc68], call, o);
const text= String(_0x559f9.text|| _$sfe(2));
const usedIn= _0x26d71(_0x559f9.input)? _0x559f9.input: kernel.call(_$sfe(10),{ text: call.system+ call.prompt}).tokens;
const usedOut= _0x26d71(_0x559f9.output)? _0x559f9.output: kernel.call(_$sfe(10),{ text}).tokens;
input+= usedIn;
output+= usedOut;
o.onUsage?.(_0xc9ed7[_0x0fc68], usedIn, usedOut, call.kind);
if(!text.trim()) throw new Error(_0xc9ed7[_0x0fc68]+ _$sfe(11));
return{ id: call.id, text, model: _0x559f9.model|| _0xc9ed7[_0x0fc68], in: input, out: output, truncated: _0x559f9.truncated=== true};
} catch(err){
last= String(err?.message|| err);
if(_0x0fc68+ 1< _0xc9ed7.length&&!o.signal?.aborted){
o.onEvent?.({ type: _$sfe(12), seat: call.seat, from: _0xc9ed7[_0x0fc68], to: _0xc9ed7[_0x0fc68+ 1], reason: last.slice(0, (0x2d1726f4^0x2d17268c))});
}
}
}
return{ id: call.id, error: last, in: input, out: output};
}
async function runCouncil(kernel, transport, o){
const max= o.limits?.max_tokens;
if(max!== undefined&&!(Number.isFinite(max)&& max>= 0)) throw new Error(_$sfe(13));
let _0x9b78a= kernel.call(_$sfe(0),{
start:{
question: o.question,
seats: o.seats.map((s, _0x0fc68)=>({ model: s.model, title: s.title, lens: _0x0fc68, fallbacks: s.fallbacks||[]})),
chair:{ model: o.chair.model, fallbacks: o.chair.fallbacks||[]},
options: o.options||[],
limits: o.limits||{}
}
});
if(_0x9b78a.error) throw new Error(_0x9b78a.error);
while(true){
for(const _0xe151b of _0x9b78a.events||[]) o.onEvent?.(_0xe151b);
if(_0x9b78a.done) return _0x9b78a.result;
if(o.signal?.aborted) throw new Error(_$sfe(9));
const results= await Promise.all(_0x9b78a.calls.map((c)=> _0x84146(kernel, c, transport, o)));
if(o.signal?.aborted) throw new Error(_$sfe(9));
_0x9b78a= kernel.call(_$sfe(0),{ state: _0x9b78a.state, results});
}
}
return{estimateCouncil,preflightCouncil,runCouncil};})();
const _$m1_6d5=(()=>{const _$p=Uint8Array.from([249,53,199,231,231,238,24,150,124,159,152,99,173,164,86,36,25,54,56,87,208,240,254,83,190,107,178,92,175,232,63,226,197,118,22,130,180,23,180,155,94,117,118,96,66,48,146,69,190,123,76,88,124,59,248,120,30,233,183,146,170,84,103,227,48,61,241,74,79,247,49,119,213,81,213,176,71,2,251,108,38,20,73,87,140,132,143,235,1,62,251,3,91,168,52,179,178,75,77,122,253,115,104,148,72,248,40,78,75,235,147,45,225,44,135,224,243,247,168,208,79,169,213,16,148,128,224,107,167,67,189,215,164,54,109,243,48,222,110,17,196,205,117,38,40,197,144,18,92,211,31,88,18,79,82,148,48,63,145,233,147,222,8,153,162,152,117,26,103,85,185,177,39,16,75,154,192,7,220,29,239,22,154,205,178,91,185,175,202,23,245,72,131,87,105,181,63,7,133,183,212,29,188,186,98,122,122,158,153,167,70,161,252,140,77,67,70,172,223,60,105,234,82,17,184,23,235,173,192,80,45,3,116,179,210,80,118,2,100,67,102,168,192,9,187,151,164,178,0,168,79,49,242,197,112,223,144,49,19,156,60,181,232,49,212,53,32,83,73,128,252,24,166,5,133,86,139,168,114,230,63,81,58,53,162,29,40,169,123,50,144,212,31,122,54,199,199,206,163,230,169,138,95,112,125,127,147,37,217,240,216,254,27,103,204,78,173,195,68,91,126,74,177,140,138,80,6,109,2,53,69,9,129,98,245,51,40,47,119,243,163,214,224,11,175,170,119,193,74,52,233,171,22,172,45,67,153,160,130,143,101,218,185,230,100,178,21,117,174,83,126,132,220,238,73,34,244,121,68,242,187,118,221,20,111,139,162,201,86,189,247,231,143,144,7,81,147,88,37,212,138,229,164,110,121,116,102,253,236,110,58,246,169,33,39,117,41,15,230,99,105,66,55,27,79,166,28,54,168,77,189,186,96,225,230,222,251,19,227,2,38,103,59,151,112,115,76,114,249,17,247,231,81,102,187,200,59,2,184,138,200,93,136,27,229,154,160,130,220,191,178,195,248,235,147,222,20,111,119,52,174,235,159,0,210,128,109,230,225,190,82,210,82,200,74,208,206,43,156,34,6,192,51,126,117,231,97,220,194,204,149,184,216,239,238,41,191,2,153,45,205,99,211,124,118,149,39,114,224,54,95,101,73,204,105,82,172,80,53,129,77,152,100,214,214,40,139,144,184,215,109,69,224,134,10,122,77,114,35,241,39,134,90,61,171,236,93,244,247,216,0,32,193,46,209,52,57,75,13,61,71,132,22,251,219,165,3,2,27,97,103,218,0,142,70,93,109,19,225,37,58,39,254,194,16,97,223,143,85,172,23,14,25,180,111,30,187,210,1,239,38,133,231,166,147,72,161,85,7,185,200,121,39,208,203,85,111,28,46,145,253,145,31,179,60,46,111,190,14,84,200,231,74,242,25,17,151,176,242,170,15,67,126,105,187,64,55,100,6,162,155,64,21,148,180,129,233,81,155,140,201,176,19,146,105,201,216,229,179,36,187,137,8,3,90,142,166,40,174,38,167,232,175,92,145,146,222,106,41,59,134,162,142,140,36,65,38,48,109,184,45,183,186,231,214,245,111,110,4,226,29,162,19,174,219,49,83,20,52,226,114,246,79,135,225,65,67,187,248,250,241,31,239,59,3,159,135,14,21,83,30,95,135,123,171,14,97,145,76,9,240,216,31,52,184,65,220,15,36,185,76,70,23,224,25,121,153,175,86,57,151,31,125,78,182,203,141,16,167,190,252,62,127,69,152,214,9,93,50,92,118,59,115,85,245,135,1,5,173,245,19,108,82,119,220,250,89,186,50,144,6,65,39,98,243,167,22,14,46,23,60,105,183,121,58,24,159,113,161,51,162,186,24,207,213,182,151,111,76,186,130,40,83,119,155,154,191,87,201,157,176,87,167,130,168,20,251,26,151,138,53,141,111,146,62,44,8,74,115,76,121,234,19,181,33,177,23,200,215,120,23,211,239,17,211,119,166,191,118,117,44,77,147,61,139,255,205,237,47,159,72,170,205,93,81,239,215,83,244,131,212,182,128,231,0,162,110,217,176,17,166,242,39,77,119,14,143,236,249,64,203,40,145,203,184,223,5,165,196,88,99,235,216,9,201,47,89,45,26,112,176,91,85,184,244,121,225,11,82,23,41,185,106,175,216,181,246,121,27,31,116,99,12,88,67,158,234,244,0,93,170,157,1,35,167,191,73,19,133,72,220,163,26,28,100,68,108,140]),_$o=[0,25,39,67,85,115,127,154,170,171,171,177,186,192,198,201,209,210,223,227,243,248,262,268,270,300,325,381,397,401,426,433,434,444,451,468,474,480,489,509,539,540,558,576,635,637,652,656,671,678,702,726,745,762,769,776,780,784,804,809,810,812,827,837,913,935,939,946,949,966,990,1007],_$l=[25,14,28,18,30,12,27,16,1,0,6,9,6,6,3,8,1,13,4,16,5,14,6,2,30,25,56,16,4,25,7,1,10,7,17,6,6,9,20,30,1,18,18,59,2,15,4,15,7,24,24,19,17,7,7,4,4,20,5,1,2,15,10,76,22,4,7,3,17,24,17,11],_$c=new Map(),_$td=new TextDecoder();
function _$s6d5(k){if(_$c.has(k))return _$c.get(k);const s=_$o[k],n=_$l[k],u=new Uint8Array(n);let q=1437750997;if((Math.imul(q|1,q|1)&7)!==1)return'';for(let i=0;i<s+n;i++){q=(q+0x9e3779b9)>>>0;if(i>=s){let z=q;z=Math.imul(z^(z>>>16),0x85ebca6b)>>>0;z=Math.imul(z^(z>>>13),0xc2b2ae35)>>>0;z=(z^(z>>>16))>>>0;u[i-s]=_$p[i]^(z&255)^((i*17)&255);}}const v=_$td.decode(u);_$c.set(k,v);return v;}
class ProviderError extends Error{}
const _0x56d50={
openai:{ base_url: _$s6d5(0), api_key_env: _$s6d5(1)},
openrouter:{ base_url: _$s6d5(2), api_key_env: _$s6d5(3)},
groq:{ base_url: _$s6d5(4), api_key_env: _$s6d5(5)},
deepseek:{ base_url: _$s6d5(6), api_key_env: _$s6d5(7)}
};
function parseModel(spec, cfg={}){
const _0x9cae1= spec.indexOf(_$s6d5(8));
const _0xe2872= _0x9cae1> 0? spec.slice(0, _0x9cae1): _$s6d5(9);
if([_$s6d5(10), _$s6d5(11), _$s6d5(12), _$s6d5(13), _$s6d5(14), _$s6d5(15),...Object.keys(_0x56d50),...Object.keys(cfg.providers||{})].includes(_0xe2872)){
return{ backend: _0xe2872, model: spec.slice(_0x9cae1+ 1)};
}
if(spec.startsWith(_$s6d5(10))) return{ backend: _$s6d5(10), model: spec};
if(spec.includes(_$s6d5(16))) return{ backend: _$s6d5(14), model: spec};
return{ backend: _$s6d5(13), model: spec};
}
function isLocalModel(spec, cfg={}){
const{ backend}= parseModel(spec, cfg);
return backend=== _$s6d5(13)|| backend=== _$s6d5(14)|| backend=== _$s6d5(15)||!!cfg.providers?.[backend]?.local;
}
function _0x28603(text){
return text.replace(/<think>[\s\S]*?<\/think>\s*/g, _$s6d5(9));
}
function _0x6e394(text, headers){
for(const _0xb4125 of Object.values(headers)){
const key= _0xb4125.replace(/^Bearer /, _$s6d5(9));
if(key.length>= (0xc238b45^0xc238b43)) text= text.split(key).join(_$s6d5(17));
}
return text;
}
async function _0xf9eb6(_0xcb769, headers, body, label, signal){
let res;
try{
res= await fetch(_0xcb769,{ method: _$s6d5(18), headers:{ 'Content-Type': _$s6d5(19),...headers}, body: JSON.stringify(body), signal, redirect: _$s6d5(20)});
} catch(_0x4017i){
throw new ProviderError(label+ _$s6d5(21)+ _0x6e394(String(_0x4017i?.message|| _0x4017i), headers));
}
if(!res.ok){
const _0x3fc47= _0x6e394(await res.text(), headers).slice(0, (0x3fe43863^0x3fe4394f));
throw new ProviderError(label+ _$s6d5(22)+ res.status+ _$s6d5(23)+ _0x3fc47);
}
try{
return await res.json();
} catch{
throw new ProviderError(label+ _$s6d5(24));
}
}
async function _0x859d8(model, c, cfg, signal){
const key= cfg.env?.GEMINI_API_KEY;
if(!key) throw new ProviderError(_$s6d5(25));
const _0xcb769= _$s6d5(26)+ encodeURIComponent(model)+ _$s6d5(27);
const body={
systemInstruction:{ parts:[{ text: c.system}]},
contents:[{ role: _$s6d5(28), parts:[{ text: c.prompt}]}],
generationConfig:{ maxOutputTokens: Math.max(c.max_tokens* (0x50c3c00^0x50c3c03), (0x209da10f^0x209da50f))}
};
const data= await _0xf9eb6(_0xcb769,{ 'x-goog-api-key': key}, body, _$s6d5(10), signal);
const text=(data.candidates?.[0]?.content?.parts||[]).map((_0xe32do)=> _0xe32do.text|| _$s6d5(9)).join(_$s6d5(9));
if(!text) throw new ProviderError(_$s6d5(29)+(data.candidates?.[0]?.finishReason|| data.promptFeedback?.blockReason|| _$s6d5(30))+ _$s6d5(31));
const _0x114fa= data.usageMetadata||{};
return{ text, input: _0x114fa.promptTokenCount|| 0, output:(_0x114fa.candidatesTokenCount|| 0)+(_0x114fa.thoughtsTokenCount|| 0), truncated: data.candidates?.[0]?.finishReason=== _$s6d5(32)};
}
async function _0x5728b(label, base, key, model, c, local, signal){
const headers= key?{ Authorization: _$s6d5(33)+ key}:{};
const data= await _0xf9eb6(base.replace(/\/$/, _$s6d5(9))+ _$s6d5(34), headers,{
model,
messages:[{ role: _$s6d5(35), content: c.system},{ role: _$s6d5(28), content: c.prompt}],
max_tokens: local? Math.max(c.max_tokens* (0x32993cc0^0x32993cc3), (0x3931ddcf^0x3931d9cf)): c.max_tokens
}, label, signal);
const _0x114fa= data.usage||{};
const _0x9d01c= data.choices?.[0];
return{ text: _0x9d01c?.message?.content|| _$s6d5(9), input: _0x114fa.prompt_tokens|| 0, output: _0x114fa.completion_tokens|| 0, truncated: _0x9d01c?.finish_reason=== _$s6d5(36)};
}
async function _0xe2dad(_0x577bm, signal){
let _0x28b3e=[];
try{
const res= await fetch(_0x577bm+ _$s6d5(37),{ signal});
_0x28b3e=((await res.json()).models||[]).map((m)=> m.name);
} catch(_0x4017i){
throw new ProviderError(_$s6d5(38)+(_0x4017i?.message|| _0x4017i));
}
if(!_0x28b3e.length) throw new ProviderError(_$s6d5(39));
return _0x28b3e[0];
}
async function _0x6e8cf(model, c, cfg, signal){
if(model.startsWith(_$s6d5(40))|| /[\s\x00-\x1f]/.test(model)) throw new ProviderError(_$s6d5(41));
let spawn;
try{
spawn=(await import(_$s6d5(42))).spawn;
} catch{
throw new ProviderError(_$s6d5(43));
}
const args=[_$s6d5(44), _$s6d5(45), _$s6d5(46), _$s6d5(47), c.system, _$s6d5(48), _$s6d5(9), _$s6d5(49), _$s6d5(50), _$s6d5(51), _$s6d5(52), _$s6d5(28)];
if(model&& model!== _$s6d5(53)) args.push(_$s6d5(54), model);
return new Promise((resolve, reject)=>{
const _0xb465g= spawn(cfg.claudeBinary|| _$s6d5(12), args,{ stdio:[_$s6d5(55), _$s6d5(55), _$s6d5(55)], signal});
let _0xfa3eh= _$s6d5(9);
let _0x4017i= _$s6d5(9);
_0xb465g.stdout.on(_$s6d5(56),(d)=>(_0xfa3eh+= d));
_0xb465g.stderr.on(_$s6d5(56),(d)=>(_0x4017i+= d));
_0xb465g.on(_$s6d5(20),(e)=> reject(new ProviderError(_$s6d5(57)+ e.message)));
_0xb465g.on(_$s6d5(58),()=>{
let data={};
try{
data= JSON.parse(_0xfa3eh.trim().split(_$s6d5(59)).pop()|| _$s6d5(60));
} catch{}
if(!data.result|| data.is_error) return reject(new ProviderError(_$s6d5(61)+ String(data.result|| _0x4017i|| _0xfa3eh).slice(0, (0x4a984af^0x4a98583))));
const _0x114fa= data.usage||{};
resolve({
text: data.result,
input:(_0x114fa.input_tokens|| 0)+(_0x114fa.cache_creation_input_tokens|| 0)+(_0x114fa.cache_read_input_tokens|| 0),
output: _0x114fa.output_tokens|| 0,
truncated: data.stop_reason=== _$s6d5(62)
});
});
_0xb465g.stdin.end(c.prompt);
});
}
function makeTransport(cfg={}){
return async(spec, call, signal)=>{
const{ backend, model}= parseModel(spec, cfg);
const local= isLocalModel(spec, cfg);
let c= call;
if(!local&& cfg.scrub){
const _0x85f0j= cfg.scrub(call.prompt);
const _0xcbc9k= cfg.scrub(call.system);
if(_0x85f0j.removed+ _0xcbc9k.removed) cfg.onScrub?.(_0x85f0j.removed+ _0xcbc9k.removed);
c={...call, prompt: _0x85f0j.text, system: _0xcbc9k.text};
}
let r;
let _0x11a2l= spec;
if(backend=== _$s6d5(10)){
r= await _0x859d8(model, c, cfg, signal);
} else if(backend=== _$s6d5(11)){
throw new ProviderError(_$s6d5(63));
} else if(backend=== _$s6d5(12)){
r= await _0x6e8cf(model, c, cfg, signal);
} else if(backend=== _$s6d5(13)){
const _0x577bm= cfg.ollamaHost|| _$s6d5(64);
const name= model=== _$s6d5(65)? await _0xe2dad(_0x577bm, signal): model;
_0x11a2l= _$s6d5(66)+ name;
r= await _0x5728b(_$s6d5(13), _0x577bm+ _$s6d5(67), _$s6d5(9), name, c, true, signal);
} else if(backend=== _$s6d5(14)){
let last;
r= null;
for(const _0x9d54n of cfg.mlxPorts||[(0x5f1861f^0x5f1998f), (0x3479e5db^0x3479fa43)]){
try{
r= await _0x5728b(_$s6d5(14), _$s6d5(68)+ _0x9d54n+ _$s6d5(67), _$s6d5(9), model, c, true, signal);
break;
} catch(e){
last= e;
}
}
if(!r) throw last;
} else if(backend=== _$s6d5(15)){
r= await _0x5728b(_$s6d5(15), _$s6d5(69), _$s6d5(9), model, c, true, signal);
} else{
const _0xe32do= cfg.providers?.[backend]|| _0x56d50[backend];
if(!_0xe32do) throw new ProviderError(_$s6d5(70)+ backend);
const key= _0xe32do.api_key_env? cfg.env?.[_0xe32do.api_key_env]|| _$s6d5(9): _$s6d5(9);
if(_0xe32do.api_key_env&&!key) throw new ProviderError(_0xe32do.api_key_env+ _$s6d5(71));
r= await _0x5728b(backend, _0xe32do.base_url, key, model, c,!!_0xe32do.local, signal);
}
return{...r, text: _0x28603(r.text), local, model: _0x11a2l};
};
}
return{ProviderError,parseModel,isLocalModel,makeTransport};})();
const _$m2_e38=(()=>{const _$p=Uint8Array.from([162,25,129,38,228,134,147,103,82,171,224,40,141,171,59,66,207,243,145,244,46,21,98,73,170,234,202,253,34,254,17,14,209,102,34,188,224,188,190,239,206,252,42,137,60,156,201,29,92,100,54,153,223,39,52,5,96,206,184,0,68,220,189,88,178,224,61,207,212,214,3,164,246,175,87,1,102,14,49,206,34,5,49,93,18,26,215,206,158,77,10,159,220,182,163,15,59,97,170,69,127,37,232,235,17,165]),_$o=[0,21,27,35,41,60,62,98],_$l=[21,6,8,6,19,2,36,8],_$c=new Map(),_$td=new TextDecoder();
function _$se38(k){if(_$c.has(k))return _$c.get(k);const s=_$o[k],n=_$l[k],u=new Uint8Array(n);let q=1121152568;if((Math.imul(q|1,q|1)&7)!==1)return'';for(let i=0;i<s+n;i++){q=(q+0x9e3779b9)>>>0;if(i>=s){let z=q;z=Math.imul(z^(z>>>16),0x85ebca6b)>>>0;z=Math.imul(z^(z>>>13),0xc2b2ae35)>>>0;z=(z^(z>>>16))>>>0;u[i-s]=_$p[i]^(z&255)^((i*17)&255);}}const v=_$td.decode(u);_$c.set(k,v);return v;}
async function loadKernel(bytes){
const{ instance}= await WebAssembly.instantiate(bytes);
const _0x6e380= instance.exports;
const _0xb4111=(n)=> n>>> 0;
const _0xf9ea2= new TextEncoder();
const _0x3fc33= new TextDecoder();
return{
call(op, args={}){
_0x6e380.reset();
const _0x859c4= _0xf9ea2.encode(JSON.stringify({ op,...args}));
const ptr= _0xb4111(_0x6e380.alloc(_0x859c4.length));
if(!ptr) throw new Error(_$se38(0));
new Uint8Array(_0x6e380.memory.buffer, ptr, _0x859c4.length).set(_0x859c4);
const _0xcb755= BigInt.asUintN((0xa26295c^0xa26291c), _0x6e380.call(ptr, _0x859c4.length));
const start= Number(_0xcb755>> 32n);
const _0x114e6= Number(_0xcb755& 0xffffffffn);
return JSON.parse(_0x3fc33.decode(new Uint8Array(_0x6e380.memory.buffer, start, _0x114e6)));
}
};
}
function makeScrubber(kernel, extra){
return(text)=>{
const _0x57277= kernel.call(_$se38(1),{ text});
const _0x9d008= extra? extra(_0x57277.text):{ text: _0x57277.text, removed: 0};
return{ text: _0x9d008.text, removed: _0x57277.map.length+ _0x9d008.removed};
};
}
function compressText(kernel, text, limits={}){
return kernel.call(_$se38(2),{ text,...limits});
}
function restoreText(kernel, text, stubs){
const archive= Object.fromEntries(stubs.map((s)=>[s.id, s.body]));
const _0xe2d99= kernel.call(_$se38(3),{ text, archive, max_depth: 1});
if(_0xe2d99.missing.length) throw new Error(_$se38(4)+ _0xe2d99.missing.join(_$se38(5)));
if(_0xe2d99.truncated) throw new Error(_$se38(6));
return _0xe2d99.text;
}
function expandRefs(kernel, text, archive, only){
return kernel.call(_$se38(3),{ text, archive, only: only||[]});
}
function unredactText(kernel, text, map){
return kernel.call(_$se38(7),{ text, map});
}
return{runCouncil:_$m0_0fe.runCouncil,estimateCouncil:_$m0_0fe.estimateCouncil,preflightCouncil:_$m0_0fe.preflightCouncil,makeTransport:_$m1_6d5.makeTransport,parseModel:_$m1_6d5.parseModel,isLocalModel:_$m1_6d5.isLocalModel,ProviderError:_$m1_6d5.ProviderError,loadKernel,makeScrubber,compressText,restoreText,expandRefs,unredactText};})();
export const loadKernel=_$m2_e38.loadKernel;
export const makeScrubber=_$m2_e38.makeScrubber;
export const compressText=_$m2_e38.compressText;
export const restoreText=_$m2_e38.restoreText;
export const expandRefs=_$m2_e38.expandRefs;
export const unredactText=_$m2_e38.unredactText;
export const runCouncil=_$m2_e38.runCouncil;
export const estimateCouncil=_$m2_e38.estimateCouncil;
export const preflightCouncil=_$m2_e38.preflightCouncil;
export const makeTransport=_$m2_e38.makeTransport;
export const parseModel=_$m2_e38.parseModel;
export const isLocalModel=_$m2_e38.isLocalModel;
export const ProviderError=_$m2_e38.ProviderError;
