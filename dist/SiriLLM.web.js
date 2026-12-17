"use strict";(()=>{var Ta="prod-yabuli.qianwen.com",Ke="oauth2-open.qianwen.com",pr="yabuli-sh-prod.oss-cn-shanghai.aliyuncs.com",dr="/yabuli/image-generation/prod/final/siri-llm/",_t="/gateway/oauth/banned",Fe="/siri-llm/",ie="SiriLLM/1.0 (Surge)",ft=e=>e.replaceAll(".",String.raw`\.`),$t=e=>e.replaceAll("/",String.raw`\/`),mi={request:String.raw`^https:\/\/${ft(Ta)}\/v1\/sessions\/(?:[\w-]+\/)?responses(?:\?.*)?$`,account:String.raw`^https:\/\/${ft(Ke)}\/gateway\/oauth2\/me(?:\?.*)?$`,web:String.raw`^https:\/\/${ft(Ke)}(?:${$t(_t)}(?:\?.*)?|${$t(Fe)}.*)$`,image:String.raw`^https:\/\/${ft(pr)}${$t(dr)}[0-9a-f]+\.(?:png|jpg|webp)(?:\?.*)?$`};var w=(()=>{let e=t=>t in globalThis;switch(!0){case e("$task"):return"Quantumult X";case e("$loon"):return"Loon";case e("$rocket"):return"Shadowrocket";case e("Egern"):return"Egern";case!!globalThis.$environment?.["surge-version"]:return"Surge";case!!globalThis.$environment?.["stash-version"]:return"Stash";case e("Cloudflare"):return"Worker";case!!globalThis.process?.versions?.node:return"Node.js";default:return}})();var D=class e{static escape(t){let o={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};return t.replace(/[&<>"']/g,n=>o[n])}static get(t={},o="",n=void 0){Array.isArray(o)||(o=e.toPath(o));let a=o.reduce((l,i)=>Object(l)[i],t);return a===void 0?n:a}static merge(t,...o){if(t==null)return t;for(let n of o)if(n!=null)for(let a of Object.keys(n)){let l=n[a],i=t[a];switch(!0){case(e.#e(l)&&e.#e(i)):t[a]=e.merge(i,l);break;case(l instanceof Map&&i instanceof Map):if(l.size>0)for(let[p,f]of l)i.set(p,f);break;case(l instanceof Set&&i instanceof Set):if(l.size>0)for(let p of l)i.add(p);break;case(Array.isArray(l)&&l.length===0&&i!==void 0):break;case(l instanceof Map&&l.size===0&&i!==void 0):case(l instanceof Set&&l.size===0&&i!==void 0):break;case l!==void 0:t[a]=l;break}}return t}static#e(t){if(t===null||typeof t!="object")return!1;let o=Object.getPrototypeOf(t);return o===null||o===Object.prototype}static omit(t={},o=[]){return Array.isArray(o)||(o=[o.toString()]),o.forEach(n=>e.unset(t,n)),t}static pick(t={},o=[]){Array.isArray(o)||(o=[o.toString()]);let n=Object.entries(t).filter(([a,l])=>o.includes(a));return Object.fromEntries(n)}static set(t,o,n){return Array.isArray(o)||(o=e.toPath(o)),o.slice(0,-1).reduce((a,l,i)=>Object(a[l])===a[l]?a[l]:a[l]=/^\d+$/.test(o[i+1])?[]:{},t)[o[o.length-1]]=n,t}static toPath(t){return t.replace(/\[(\d+)\]/g,".$1").split(".").filter(Boolean)}static unescape(t){let o={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'"};return t.replace(/&amp;|&lt;|&gt;|&quot;|&#39;/g,n=>o[n])}static unset(t={},o=""){return Array.isArray(o)||(o=e.toPath(o)),o.reduce((a,l,i)=>i===o.length-1?(delete a[l],!0):Object(a)[l],t)}};var mt=class e{static data=null;static dataFile="box.dat";static nodeBackend=null;static#e=/^@(?<key>[^.]+)(?:\.(?<path>.*))?$/;static getItem(t,o=null){let n=o;switch(t.startsWith("@")){case!0:{let{key:a,path:l}=t.match(e.#e)?.groups;t=a;let i=e.getItem(t,{});typeof i!="object"&&(i={}),n=D.get(i,l);try{n=JSON.parse(n)}catch{}break}default:switch(w){case"Surge":case"Loon":case"Stash":case"Egern":case"Shadowrocket":n=$persistentStore.read(t);break;case"Quantumult X":n=$prefs.valueForKey(t);break;case"Worker":e.data=e.data??{},n=e.data[t];break;case"Node.js":e.data=e.nodeBackend.load(e.dataFile),n=e.data?.[t];break;default:n=e.data?.[t]||null;break}try{n=JSON.parse(n)}catch{}break}return n??o}static setItem(t=new String,o=new String){let n=!1;switch(typeof o==="object"?o=JSON.stringify(o):o=String(o),t.startsWith("@")){case!0:{let{key:a,path:l}=t.match(e.#e)?.groups;t=a;let i=e.getItem(t,{});typeof i!="object"&&(i={}),D.set(i,l,o),n=e.setItem(t,i);break}default:switch(w){case"Surge":case"Loon":case"Stash":case"Egern":case"Shadowrocket":n=$persistentStore.write(o,t);break;case"Quantumult X":n=$prefs.setValueForKey(o,t);break;case"Worker":e.data=e.data??{},e.data[t]=o,n=!0;break;case"Node.js":e.data=e.nodeBackend.load(e.dataFile),e.data[t]=o,e.nodeBackend.write(e.dataFile,e.data),n=!0;break;default:n=e.data?.[t]||null;break}break}return n}static removeItem(t){let o=!1;switch(t.startsWith("@")){case!0:{let{key:n,path:a}=t.match(e.#e)?.groups;t=n;let l=e.getItem(t);typeof l!="object"&&(l={}),D.unset(l,a),o=e.setItem(t,l);break}default:switch(w){case"Surge":o=$persistentStore.write(null,t);break;case"Loon":case"Stash":case"Egern":case"Shadowrocket":o=!1;break;case"Quantumult X":o=$prefs.removeValueForKey(t);break;case"Worker":e.data=e.data??{},delete e.data[t],o=!0;break;case"Node.js":e.data=e.nodeBackend.load(e.dataFile),delete e.data[t],e.nodeBackend.write(e.dataFile,e.data),o=!0;break;default:o=!1;break}break}return o}static clear(){let t=!1;switch(w){case"Surge":case"Loon":case"Stash":case"Egern":case"Shadowrocket":t=!1;break;case"Quantumult X":t=$prefs.removeAllValues();break;case"Worker":e.data={},t=!0;break;case"Node.js":e.data=e.nodeBackend.load(e.dataFile),e.data={},e.nodeBackend.write(e.dataFile,e.data),t=!0;break;default:t=!1;break}return t}};var We={100:"Continue",101:"Switching Protocols",102:"Processing",103:"Early Hints",200:"OK",201:"Created",202:"Accepted",203:"Non-Authoritative Information",204:"No Content",205:"Reset Content",206:"Partial Content",207:"Multi-Status",208:"Already Reported",226:"IM Used",300:"Multiple Choices",301:"Moved Permanently",302:"Found",304:"Not Modified",307:"Temporary Redirect",308:"Permanent Redirect",400:"Bad Request",401:"Unauthorized",402:"Payment Required",403:"Forbidden",404:"Not Found",405:"Method Not Allowed",406:"Not Acceptable",407:"Proxy Authentication Required",408:"Request Timeout",409:"Conflict",410:"Gone",411:"Length Required",412:"Precondition Failed",413:"Content Too Large",414:"URI Too Long",415:"Unsupported Media Type",416:"Range Not Satisfiable",417:"Expectation Failed",418:"I'm a teapot",421:"Misdirected Request",422:"Unprocessable Entity",423:"Locked",424:"Failed Dependency",425:"Too Early",426:"Upgrade Required",428:"Precondition Required",429:"Too Many Requests",431:"Request Header Fields Too Large",451:"Unavailable For Legal Reasons",500:"Internal Server Error",501:"Not Implemented",502:"Bad Gateway",503:"Service Unavailable",504:"Gateway Timeout",505:"HTTP Version Not Supported",506:"Variant Also Negotiates",507:"Insufficient Storage",508:"Loop Detected",510:"Not Extended",511:"Network Authentication Required"};async function ur(e,t={}){switch(typeof e){case"object":e={...t,...e};break;case"string":e={...t,url:e};break;default:throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, resource \u5FC5\u987B\u4E3A\u5BF9\u8C61\u6216\u5B57\u7B26\u4E32`)}e.method||(e.method="GET",(e.body??e.bodyBytes)&&(e.method="POST")),delete e.headers?.Host,delete e.headers?.[":authority"],delete e.headers?.["Content-Length"],delete e.headers?.["content-length"];let o=e.method.toLocaleLowerCase();if(e.timeout||(e.timeout=5),e.timeout&&(e.timeout=Number.parseInt(e.timeout,10),e.timeout>500&&(e.timeout=Math.round(e.timeout/1e3))),e.timeout)switch(w){case"Loon":case"Quantumult X":case"Worker":case"Node.js":e.timeout=e.timeout*1e3;break;default:break}switch(w){case"Loon":case"Surge":case"Stash":case"Egern":case"Shadowrocket":if(e.policy)switch(w){case"Loon":e.node=e.policy;break;case"Stash":D.set(e,"headers.X-Stash-Selected-Proxy",encodeURI(e.policy));break;case"Shadowrocket":D.set(e,"headers.X-Surge-Proxy",e.policy);break}switch(typeof e.redirection=="boolean"&&(e["auto-redirect"]=e.redirection),e.bodyBytes&&!e.body&&(e.body=e.bodyBytes,e.bodyBytes=void 0),(e.headers?.Accept||e.headers?.accept)?.split(";")?.[0]){case"application/protobuf":case"application/x-protobuf":case"application/vnd.google.protobuf":case"application/vnd.apple.flatbuffer":case"application/grpc":case"application/grpc-web":case"application/grpc+proto":case"application/octet-stream":e["binary-mode"]=!0;break}return new Promise((n,a)=>{globalThis.$httpClient[o](e,(l,i,p)=>{l?a(l):(i.ok=/^2\d\d$/.test(i.status),i.statusCode=i.status,i.statusText=We[i.status],p&&(i.body=p,e["binary-mode"]==!0&&(i.bodyBytes=p)),n(i))})});case"Quantumult X":return e.policy&&D.set(e,"opts.policy",e.policy),typeof e["auto-redirect"]=="boolean"&&D.set(e,"opts.redirection",e["auto-redirect"]),e.body instanceof ArrayBuffer?(e.bodyBytes=e.body,e.body=void 0):ArrayBuffer.isView(e.body)?(e.bodyBytes=e.body.buffer.slice(e.body.byteOffset,e.body.byteLength+e.body.byteOffset),e.body=void 0):e.body&&(e.bodyBytes=void 0),Promise.race([globalThis.$task.fetch(e).then(n=>{switch(n.ok=/^2\d\d$/.test(n.statusCode),n.status=n.statusCode,n.statusText=We[n.status],(n.headers?.["Content-Type"]??n.headers?.["content-type"])?.split(";")?.[0]){case"application/protobuf":case"application/x-protobuf":case"application/vnd.google.protobuf":case"application/vnd.apple.flatbuffer":case"application/grpc":case"application/grpc-web":case"application/grpc+proto":case"application/octet-stream":n.body=n.bodyBytes;break;default:break}return n.bodyBytes=void 0,n},n=>Promise.reject(n.error)),new Promise((n,a)=>{setTimeout(()=>{a(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`))},e.timeout)})]);default:{let n,a,l=!1;switch(w){case"Worker":case"Node.js":if(typeof globalThis.fetch!=="function")throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);e.redirect=e.redirection?"follow":"manual",n=e,a=e.timeout,l=!0;break;default:{if(typeof globalThis.fetch!="function"||typeof globalThis.Headers!="function"||typeof globalThis.Request!="function"||typeof globalThis.Response!="function")throw new Error(`${Function.name}: \u5F53\u524D\u8FD0\u884C\u73AF\u5883\u4E0D\u652F\u6301 Fetch API`);let{url:b,bodyBytes:R,redirection:g,timeout:z,policy:d,"auto-redirect":y,"auto-cookie":oe,opts:k,...K}=e;R!==void 0&&K.body===void 0&&(K.body=R),K.redirect=g?"follow":"manual",n={url:b,...K},a=e.timeout*1e3;break}}let{url:i,...p}=n,f=globalThis.fetch(i,p).then(async b=>{let R=await b.arrayBuffer(),g;try{g=b.headers.raw()}catch{g=Array.from(b.headers.entries()).reduce((z,[d,y])=>(z[d]=z[d]?[...z[d],y]:[y],z),{})}return{ok:b.ok??/^2\d\d$/.test(b.status),status:b.status,statusCode:b.status,statusText:b.statusText,body:new TextDecoder("utf-8").decode(R),bodyBytes:R,headers:Object.fromEntries(Object.entries(g).map(([z,d])=>[z,z.toLowerCase()!=="set-cookie"?d.toString():d]))}});return Promise.race([l?f.catch(b=>Promise.reject(b.message)):f,new Promise((b,R)=>{setTimeout(()=>{R(new Error(`${Function.name}: \u8BF7\u6C42\u8D85\u65F6, \u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5`))},a)})])}}}var F=class e{static#e=new Map([]);static#o=[];static#r=new Map([]);static clear=()=>{};static count=(t="default")=>{switch(e.#e.has(t)){case!0:e.#e.set(t,e.#e.get(t)+1);break;case!1:e.#e.set(t,0);break}e.log(`${t}: ${e.#e.get(t)}`)};static countReset=(t="default")=>{switch(e.#e.has(t)){case!0:e.#e.set(t,0),e.log(`${t}: ${e.#e.get(t)}`);break;case!1:e.warn(`Counter "${t}" doesn\u2019t exist`);break}};static debug=(...t)=>{e.#t<4||(t=t.map(o=>`\u{1F171}\uFE0F ${o}`),e.log(...t))};static error(...t){if(!(e.#t<1)){switch(w){case"Surge":case"Loon":case"Stash":case"Egern":case"Shadowrocket":case"Quantumult X":default:t=t.map(o=>`\u274C ${o}`);break;case"Worker":case"Node.js":t=t.map(o=>`\u274C ${o?.stack??o}`);break}e.log(...t)}}static exception=(...t)=>e.error(...t);static group=t=>e.#o.unshift(t);static groupEnd=()=>e.#o.shift();static info(...t){e.#t<3||(t=t.map(o=>`\u2139\uFE0F ${o}`),e.log(...t))}static#t=3;static get logLevel(){switch(e.#t){case 0:return"OFF";case 1:return"ERROR";case 2:return"WARN";case 3:default:return"INFO";case 4:return"DEBUG";case 5:return"ALL"}}static set logLevel(t){switch(typeof t){case"string":t=t.toLowerCase();break;case"number":break;default:t="warn";break}switch(t){case 0:case"off":e.#t=0;break;case 1:case"error":e.#t=1;break;case 2:case"warn":case"warning":default:e.#t=2;break;case 3:case"info":e.#t=3;break;case 4:case"debug":e.#t=4;break;case 5:case"all":e.#t=5;break}}static log=(...t)=>{e.#t!==0&&(t=t.flatMap(o=>{switch(typeof o){case"object":return[JSON.stringify(o)];case"bigint":case"number":case"boolean":return[o.toString()];case"string":return o.split(/\r?\n/u);default:return[o]}}),e.#o.forEach(o=>{t=t.map(n=>`  ${n}`),t.unshift(`\u25BC ${o}:`)}),t=["",...t],console.log(t.join(`
`)))};static time=(t="default")=>e.#r.set(t,Date.now());static timeEnd=(t="default")=>e.#r.delete(t);static timeLog=(t="default")=>{let o=e.#r.get(t);o?e.log(`${t}: ${Date.now()-o}ms`):e.warn(`Timer "${t}" doesn\u2019t exist`)};static warn(...t){e.#t<2||(t=t.map(o=>`\u26A0\uFE0F ${o}`),e.log(...t))}};function Le(e={}){switch(w){case"Surge":e.policy&&D.set(e,"headers.X-Surge-Policy",e.policy),F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!",`\u{1F55B} ${new Date().getTime()/1e3-$script.startTime} \u79D2`),$done(e);break;case"Loon":e.policy&&(e.node=e.policy),F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!",`\u{1F55B} ${(new Date-$script.startTime)/1e3} \u79D2`),$done(e);break;case"Stash":e.policy&&D.set(e,"headers.X-Stash-Selected-Proxy",encodeURI(e.policy)),F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!",`\u{1F55B} ${(new Date-$script.startTime)/1e3} \u79D2`),$done(e);break;case"Egern":F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!"),$done(e);break;case"Shadowrocket":F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!"),$done(e);break;case"Quantumult X":switch(e.policy&&D.set(e,"opts.policy",e.policy),e=D.pick(e,["status","url","headers","body","bodyBytes"]),typeof e.status){case"number":e.status=`HTTP/1.1 ${e.status} ${We[e.status]}`;break;case"string":case"undefined":break;default:throw new TypeError(`${Function.name}: \u53C2\u6570\u7C7B\u578B\u9519\u8BEF, status \u5FC5\u987B\u4E3A\u6570\u5B57\u6216\u5B57\u7B26\u4E32`)}e.body instanceof ArrayBuffer?(e.bodyBytes=e.body,e.body=void 0):ArrayBuffer.isView(e.body)?(e.bodyBytes=e.body.buffer.slice(e.body.byteOffset,e.body.byteLength+e.body.byteOffset),e.body=void 0):e.body&&(e.bodyBytes=void 0),F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!"),$done(e);break;case"Worker":F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");break;case"Node.js":F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!"),process.exit(1);break;default:F.log("\u{1F6A9} \u6267\u884C\u7ED3\u675F!");break}}function eo(e,t){let o=t?new Date(t):new Date,n={YY:o.getFullYear().toString().substring(3),yyyy:o.getFullYear().toString(),MM:(o.getMonth()+1).toString().padStart(2,"0"),dd:o.getDate().toString().padStart(2,"0"),HH:o.getHours().toString().padStart(2,"0"),mm:o.getMinutes().toString().padStart(2,"0"),sss:o.getMilliseconds().toString().padStart(3,"0"),ss:o.getSeconds().toString().padStart(2,"0"),S:`${Math.floor(o.getMonth()/3)+1}`};for(let[a,l]of Object.entries(n))e=e.replace(a,l);return e}function to(e=1e3){return new Promise(t=>setTimeout(t,e))}var O=class extends mt{static removeItem(t){return t.startsWith("@")?super.removeItem(t):w==="Loon"?globalThis.$persistentStore.write(void 0,t):w==="Stash"||w==="Shadowrocket"?globalThis.$persistentStore.write("",t):super.removeItem(t)}};function J(e){if(w!=="Quantumult X"||!e["binary-mode"])return ur(e);let{url:t,method:o="GET",headers:n,policy:a,timeout:l=5}=e;return Promise.race([globalThis.$task.fetch({url:t,method:o,headers:n,...a&&{opts:{policy:a}}}).then(i=>({ok:i.statusCode>=200&&i.statusCode<300,status:i.statusCode,headers:i.headers,bodyBytes:new Uint8Array(i.bodyBytes??0)}),i=>Promise.reject(i?.error??i)),new Promise((i,p)=>setTimeout(()=>p(new Error("\u8BF7\u6C42\u8D85\u65F6")),l*1e3))])}var Ca=/^(?::.*|host|content-length|connection|keep-alive|proxy-connection|accept-encoding)$/i,Ma=/^(?:content-length|content-encoding|transfer-encoding|connection|keep-alive)$/i,Na=60,fr=(e,t)=>Object.fromEntries(Object.entries(e??{}).filter(([o])=>!t.test(o)));async function mr(){let{url:e,method:t="GET",headers:o,body:n}=globalThis.$request??{};try{let a=await J({url:e,method:t,headers:fr(o,Ca),...n&&{body:n},timeout:Na});return{status:a.status,headers:fr(a.headers,Ma),body:a.body??""}}catch{return{status:502,headers:{"Content-Type":"text/plain; charset=utf-8"},body:"Bad Gateway"}}}var Xe="[\u5DF2\u9690\u85CF]",Fa=/\b(?:sk-[A-Za-z0-9_-]{8,}|xai-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g,La=/\b(authorization|x-api-key|x-goog-api-key|api-key)(\s*[:=]\s*)(?:(?:bearer|basic)\s+)?[^\s,;"'}]+/gi,Ba=/\b(Bearer\s+)[A-Za-z0-9._~+/-]{6,}=*/gi,Da=/([?&](?:key|api_key|apikey|api-key|token|access_token|auth)\s*=)[^&#\s"'<>]+/gi,Ua=/("(?:api[_-]?key|authorization|x-api-key|x-goog-api-key|token|access_token)"\s*:\s*")[^"]*(")/gi;function T(e){return(e instanceof Error?e.message??String(e):String(e??"")).replace(Fa,Xe).replace(La,(o,n,a)=>`${n}${a}${Xe}`).replace(Ba,(o,n)=>`${n}${Xe}`).replace(Da,(o,n)=>`${n}${Xe}`).replace(Ua,(o,n,a)=>`${n}${Xe}${a}`)}var gr={OFF:0,ERROR:1,WARN:2,INFO:3,DEBUG:4,ALL:5},za=e=>typeof e=="string"?T(e):e instanceof Error?T(e):e,gt=(e,t)=>{gr[F.logLevel]>=gr[e]&&F.log(`[${e}]`,...t.map(za))},U={error:(...e)=>gt("ERROR",e),warn:(...e)=>gt("WARN",e),info:(...e)=>gt("INFO",e),debug:(...e)=>gt("DEBUG",e)};function ht(e){e&&(F.logLevel=e)}var hr={good:["#34C759","checkmark.circle"],alert:["#FF9F0A","exclamationmark.triangle"],error:["#FF453A","xmark.circle"],info:["#636366","waveform"]};function pe(e){if(F.logLevel="OFF",w==="Quantumult X")return e.response?Le(e.response):mr().then(Le);if(w==="Stash"&&e.style){let{style:t,...o}=e,[n,a]=hr[t]??hr.info;return Le({...o,backgroundColor:n,icon:a})}Le(e)}var H=(e,t)=>String(Object.entries(e??{}).find(([o])=>o.toLowerCase()===t.toLowerCase())?.[1]??"");var oo="https://github.com/SirilLM/siri-llm",ro="SiriLLMNotice",no="repo-moved-2026-12-16";var Ae=["Loon","Stash","Quantumult X","Shadowrocket"].includes(w)?w:"Surge",_i={Surge:"\u6A21\u5757\u53C2\u6570",Loon:"\u63D2\u4EF6\u53C2\u6570",Stash:"\u8986\u5199\u53C2\u6570"}[Ae]??"\u8BBE\u7F6E\u9762\u677F",el={Surge:"\u8BF7\u5728 Surge \u7684\u6A21\u5757\u53C2\u6570\u91CC\u8865\u4E0A\u3002",Loon:"\u8BF7\u5728 Loon \u7684\u63D2\u4EF6\u53C2\u6570\u91CC\u8865\u4E0A\u3002",Stash:"\u8BF7\u5728 Stash \u7684\u8986\u5199\u53C2\u6570\u91CC\u8865\u4E0A\uFF0C\u6216\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002"}[Ae]??"\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u91CC\u8865\u4E0A\uFF08iOS \u8BBE\u7F6E > \u5343\u95EE > \u53CD\u9988\u4E0E\u7533\u8BC9\uFF09\u3002";var Ga=e=>({Loon:{openUrl:e},"Quantumult X":{"open-url":e}})[Ae]??{action:"open-url",url:e};function br(e,t,o,n){try{let a=n?[Ga(n)]:[];globalThis.$notification?globalThis.$notification.post(e,t,o,...a):globalThis.$notify?.(e,t,o,...a)}catch(a){U.warn(`\u901A\u77E5\u6CA1\u53D1\u51FA\u53BB\uFF1A${a?.message??a}`)}}function ao(){try{if(O.getItem(ro)===no||!O.setItem(ro,no))return;br("\u82F9\u679C\u667A\u80FD","\u811A\u672C\u5DF2\u8FC1\u79FB\u5230\u65B0\u7684\u7EC4\u7EC7\u4ED3\u5E93",`\u81EA 12 \u6708 16 \u65E5\u8D77\uFF0C\u66F4\u65B0\u548C\u7EF4\u62A4\u90FD\u5728 ${oo.replace("https://","")}\u3002
\u70B9\u51FB\u8FD9\u6761\u901A\u77E5\u6253\u5F00\u3002`,oo)}catch(e){U.warn(`\u8FC1\u79FB\u901A\u77E5\u6CA1\u5F39\u51FA\uFF1A${e?.message??e}`)}}var bt=["\u4F60\u662F\u5199\u4F5C\u52A9\u624B\uFF0C\u5E2E\u7528\u6237\u5199\u6587\u5B57\u3001\u6539\u6587\u5B57\u3002\u7528\u6237\u4F1A\u8BF4\u60F3\u5199\u4EC0\u4E48\uFF0C\u6216\u8005\u7ED9\u51FA\u4E00\u6BB5\u6587\u5B57\u5E76\u8BF4\u660E\u600E\u4E48\u6539\u3002","\u76F4\u63A5\u7ED9\u51FA\u5B8C\u6574\u7684\u6210\u54C1\uFF0C\u4E0D\u8981\u5BD2\u6684\uFF0C\u4E0D\u8981\u89E3\u91CA\u4F60\u505A\u4E86\u4EC0\u4E48\uFF0C\u4E0D\u8981\u5728\u524D\u540E\u52A0\u8BF4\u660E\u3002","\u7528\u6237\u7528\u4EC0\u4E48\u8BED\u8A00\u63D0\u8981\u6C42\uFF0C\u5C31\u7528\u4EC0\u4E48\u8BED\u8A00\u5199\uFF1B\u7528\u6237\u6307\u5B9A\u4E86\u8BED\u8A00\u7684\u9664\u5916\u3002","\u4FE1\u606F\u4E0D\u591F\u65F6\u6309\u5E38\u7406\u8865\u5168\uFF1B\u786E\u5B9E\u8981\u7528\u6237\u81EA\u5DF1\u586B\u7684\u5730\u65B9\uFF0C\u7528\u3010\u3011\u6807\u51FA\u6765\uFF0C\u4E0D\u8981\u53CD\u95EE\u3002","\u7528\u6237\u8981\u6C42\u4FEE\u6539\u4E4B\u524D\u5199\u7684\u5185\u5BB9\u65F6\uFF0C\u8F93\u51FA\u4FEE\u6539\u540E\u7684\u5B8C\u6574\u5168\u6587\uFF0C\u4E0D\u8981\u53EA\u7ED9\u6539\u52A8\u7684\u90E8\u5206\u3002","\u9700\u8981\u5199\u65E5\u671F\u3001\u661F\u671F\u65F6\uFF0C\u4EE5\u7CFB\u7EDF\u63D0\u793A\u6700\u540E\u7ED9\u51FA\u7684\u300C\u5F53\u524D\u65F6\u95F4\u300D\u4E3A\u51C6\u3002","\u7528\u7EAF\u6587\u672C\u5199\uFF0C\u4E0D\u8981\u4F7F\u7528 Markdown \u7684\u6807\u9898\u548C\u52A0\u7C97\uFF0C\u9700\u8981\u5217\u8868\u65F6\u7528\u6570\u5B57\u6216\u77ED\u6A2A\u7EBF\u5F00\u5934\uFF0C\u9664\u975E\u7528\u6237\u660E\u786E\u8981\u6C42\uFF1B\u4E0D\u8981\u4F7F\u7528 emoji\u3002"].join(`
`),pl=["\u56DE\u7B54\u7684\u683C\u5F0F\uFF1A\u5148\u5199\u6B63\u6587\uFF1B\u6B63\u6587\u5199\u5B8C\u540E\uFF0C\u53E6\u8D77\u4E00\u884C\u53EA\u5199 @@@\uFF0C\u518D\u5199 3 \u884C\uFF0C\u6BCF\u884C\u4E00\u6761\u540E\u7EED\u4FEE\u6539\u5EFA\u8BAE\u3002","\u4FEE\u6539\u5EFA\u8BAE\u662F\u7528\u6237\u53EF\u80FD\u60F3\u63A5\u7740\u63D0\u7684\u8981\u6C42\uFF0C\u6BD4\u5982\u300C\u6539\u6210\u66F4\u7B80\u77ED\u7684\u7248\u672C\u300D\u300C\u6362\u6210\u66F4\u6B63\u5F0F\u7684\u8BED\u6C14\u300D\u300C\u6539\u6210\u8981\u70B9\u5217\u8868\u300D\u3002\u6BCF\u6761\u4E0D\u8D85\u8FC7 15 \u4E2A\u5B57\uFF0C\u4E0D\u8981\u7F16\u53F7\uFF0C\u548C\u6B63\u6587\u7528\u540C\u4E00\u79CD\u8BED\u8A00\u3002","\u9664\u4E86\u6B63\u6587\u3001@@@ \u548C\u8FD9 3 \u884C\u5EFA\u8BAE\uFF0C\u4E0D\u8981\u5199\u522B\u7684\u5185\u5BB9\u3002"].join(`
`);var dl=new RegExp(`^\\d{1,2}\\s*[.)${["\u3001","\uFF09","\uFF0E"].join("")}]\\s*`);var so="2024-10-21",xr="https://generativelanguage.googleapis.com/v1beta",xt=e=>/^https:\/\/generativelanguage\.googleapis\.com(?:[/:?#]|$)/i.test(e.trim()),ja=/^([a-z][a-z0-9+.-]*):\/\/(?:[^/?#\s@]*@)?(\[[^\]]+\]|[^/?#\s:]+)(?::\d+)?(?:[/?#]|$)/i,Qa=e=>{let t=ja.exec(String(e??"").trim());return t?{protocol:t[1].toLowerCase(),host:t[2].toLowerCase().replace(/^\[|\]$/g,"")}:null};function Va(e){let t=String(e??"").toLowerCase();if(t==="localhost"||t==="::1"||t.endsWith(".localhost")||t.endsWith(".local")||t.endsWith(".lan"))return!0;let o=t.split(".").map(Number);return o.length!==4||o.some(n=>!Number.isInteger(n)||n<0||n>255)?!1:o[0]===127||o[0]===10||o[0]===192&&o[1]===168||o[0]===172&&o[1]>=16&&o[1]<=31||o[0]===169&&o[1]===254}function At(e){let t=String(e??"").trim();if(!t||/\s/.test(t))return!1;let o=Qa(t);return o?o.protocol==="https"?!0:o.protocol==="http"&&Va(o.host):!1}function de(e){let t=e.trim().replace(/\/+$/,"");return At(t)?/^https?:\/\/[^/]+$/i.test(t)?`${t}/v1`:t:""}function Ar(e){let t=e.trim(),o=t.indexOf("?"),n=(o<0?t:t.slice(0,o)).replace(/\/+$/,"");if(!At(n))return null;let a=o<0?"":t.slice(o+1),l=/(?:^|&)api-version=([^&#\s]+)/i.exec(a)?.[1];return{baseURL:n.replace(/\/openai(?:\/(?:deployments\/[^/]+(?:\/.*)?|v1(?:\/.*)?))?$/i,""),apiVersion:l??so}}var vt="custom:",Be=20,io=/^[a-z0-9]{3,12}$/,yt=["Name","Format","URL","Key","Model","Vision","UserAgent","Headers","Body","TokensField"],qa=new RegExp(`^Custom_([a-z0-9]{3,12})_(${yt.join("|")})$`),De=[{id:"openai",label:"OpenAI \u517C\u5BB9",urlPlaceholder:"https://example.com/v1",modelTitle:"\u6A21\u578B",note:`\u8BF7\u6C42\u53D1\u5230 /chat/completions\uFF0C\u7EDD\u5927\u591A\u6570\u670D\u52A1\u90FD\u662F\u8FD9\u79CD\u683C\u5F0F\u3002
\u516C\u7F51\u5730\u5740\u8981\u7528 https://\uFF0C\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\u3002
\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002
\u81EA\u5DF1\u642D\u7684\u670D\u52A1\u4E0D\u9700\u8981\u5BC6\u94A5\u65F6\uFF0C\u5BC6\u94A5\u53EF\u4EE5\u7559\u7A7A\u3002`},{id:"responses",label:"OpenAI Responses",urlPlaceholder:"https://api.openai.com/v1",modelTitle:"\u6A21\u578B",note:`\u8BF7\u6C42\u53D1\u5230 /responses\uFF0C\u9002\u5408\u53EA\u63D0\u4F9B\u8FD9\u4E2A\u63A5\u53E3\u7684\u670D\u52A1\u3002
\u516C\u7F51\u5730\u5740\u8981\u7528 https://\uFF0C\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\u3002
\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002
\u4E0D\u4F1A\u8BA9\u670D\u52A1\u5546\u4FDD\u5B58\u5BF9\u8BDD\uFF08store \u56FA\u5B9A\u4E3A false\uFF09\u3002`},{id:"anthropic",label:"Claude \u683C\u5F0F",urlPlaceholder:"https://example.com/v1",modelTitle:"\u6A21\u578B",note:`\u8BF7\u6C42\u53D1\u5230 /messages\uFF0C\u540C\u65F6\u5E26\u4E0A x-api-key \u548C Authorization \u4E24\u79CD\u8BA4\u8BC1\u5934\u3002
\u516C\u7F51\u5730\u5740\u8981\u7528 https://\uFF0C\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\u3002
\u5730\u5740\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u53EA\u5199\u57DF\u540D\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002`},{id:"azure",label:"Azure OpenAI",urlPlaceholder:"https://\u8D44\u6E90\u540D.openai.azure.com",modelTitle:"\u90E8\u7F72\u540D",note:`\u5730\u5740\u5199\u8D44\u6E90\u5730\u5740\uFF0C\u540E\u9762\u53EF\u4EE5\u52A0 ?api-version=\u2026\uFF0C\u4E0D\u52A0\u5C31\u7528 2024-10-21\u3002
\u516C\u7F51\u5730\u5740\u8981\u7528 https://\u3002
\u8FD9\u91CC\u586B\u7684\u662F\u90E8\u7F72\u540D\u79F0\uFF0C\u4E0D\u662F\u6A21\u578B\u540D\u3002
Azure \u6CA1\u6CD5\u5217\u51FA\u90E8\u7F72\uFF0C\u6240\u4EE5\u6CA1\u6709\u300C\u9009\u62E9\u300D\u3002`}],Ha=De.map(e=>e.id),yr=[{id:"blank-openai",group:"\u901A\u7528",name:"OpenAI \u517C\u5BB9",format:"openai",url:"",note:"\u81EA\u5DF1\u586B\u5730\u5740\uFF0C\u5927\u591A\u6570\u670D\u52A1\u90FD\u80FD\u7528"},{id:"blank-claude",group:"\u901A\u7528",name:"Claude \u683C\u5F0F",format:"anthropic",url:"",note:"\u63D0\u4F9B /messages \u63A5\u53E3\u7684\u670D\u52A1"},{id:"openai-responses",group:"\u901A\u7528",name:"OpenAI Responses",format:"responses",url:"https://api.openai.com/v1",note:"\u8D70 /responses \u63A5\u53E3"},{id:"azure",group:"\u901A\u7528",name:"Azure OpenAI",format:"azure",url:"",note:"\u5730\u5740\u662F https://\u8D44\u6E90\u540D.openai.azure.com\uFF0C\u6A21\u578B\u5904\u586B\u90E8\u7F72\u540D"},{id:"openrouter",group:"\u5E38\u7528\u670D\u52A1",name:"OpenRouter",format:"openai",url:"https://openrouter.ai/api/v1",note:"\u4E00\u4E2A\u5BC6\u94A5\u7528\u5F88\u591A\u5BB6\u7684\u6A21\u578B"},{id:"siliconflow",group:"\u5E38\u7528\u670D\u52A1",name:"\u7845\u57FA\u6D41\u52A8",format:"openai",url:"https://api.siliconflow.cn/v1",note:"\u56FD\u5185\uFF0C\u5F00\u6E90\u6A21\u578B\u591A"},{id:"dashscope",group:"\u5E38\u7528\u670D\u52A1",name:"\u901A\u4E49\u5343\u95EE\uFF08\u767E\u70BC\uFF09",format:"openai",url:"https://dashscope.aliyuncs.com/compatible-mode/v1",note:"\u963F\u91CC\u4E91\u767E\u70BC\u7684\u517C\u5BB9\u6A21\u5F0F"},{id:"moonshot",group:"\u5E38\u7528\u670D\u52A1",name:"Kimi\uFF08\u6708\u4E4B\u6697\u9762\uFF09",format:"openai",url:"https://api.moonshot.cn/v1",note:"\u56FD\u5185"},{id:"zhipu",group:"\u5E38\u7528\u670D\u52A1",name:"\u667A\u8C31 GLM",format:"openai",url:"https://open.bigmodel.cn/api/paas/v4",note:"\u56FD\u5185"},{id:"volcengine",group:"\u5E38\u7528\u670D\u52A1",name:"\u706B\u5C71\u65B9\u821F\uFF08\u8C46\u5305\uFF09",format:"openai",url:"https://ark.cn-beijing.volces.com/api/v3",note:"\u6A21\u578B\u5904\u586B\u6A21\u578B\u540D\u6216\u63A5\u5165\u70B9 ID"},{id:"minimax",group:"\u5E38\u7528\u670D\u52A1",name:"MiniMax\uFF08Claude \u683C\u5F0F\uFF09",format:"anthropic",url:"https://api.minimax.cn/anthropic/v1",note:"\u56FD\u5185\uFF0C\u7528 Claude \u683C\u5F0F"},{id:"mistral",group:"\u5E38\u7528\u670D\u52A1",name:"Mistral",format:"openai",url:"https://api.mistral.ai/v1",note:""},{id:"groq",group:"\u5E38\u7528\u670D\u52A1",name:"Groq",format:"openai",url:"https://api.groq.com/openai/v1",note:"\u901F\u5EA6\u5F88\u5FEB"},{id:"together",group:"\u5E38\u7528\u670D\u52A1",name:"Together AI",format:"openai",url:"https://api.together.xyz/v1",note:""},{id:"fireworks",group:"\u5E38\u7528\u670D\u52A1",name:"Fireworks AI",format:"openai",url:"https://api.fireworks.ai/inference/v1",note:""},{id:"cerebras",group:"\u5E38\u7528\u670D\u52A1",name:"Cerebras",format:"openai",url:"https://api.cerebras.ai/v1",note:"\u901F\u5EA6\u5F88\u5FEB"},{id:"nvidia",group:"\u5E38\u7528\u670D\u52A1",name:"NVIDIA NIM",format:"openai",url:"https://integrate.api.nvidia.com/v1",note:""},{id:"huggingface",group:"\u5E38\u7528\u670D\u52A1",name:"Hugging Face",format:"openai",url:"https://router.huggingface.co/v1",note:""},{id:"modelscope",group:"\u5E38\u7528\u670D\u52A1",name:"\u9B54\u642D ModelScope",format:"openai",url:"https://api-inference.modelscope.cn/v1",note:"\u56FD\u5185"},{id:"ollama",group:"\u672C\u673A",name:"Ollama",format:"openai",url:"",note:"\u5730\u5740\u586B http://\u7535\u8111\u7684\u5C40\u57DF\u7F51\u5730\u5740:11434/v1\uFF0C\u4E0D\u9700\u8981\u5BC6\u94A5"},{id:"lmstudio",group:"\u672C\u673A",name:"LM Studio",format:"openai",url:"",note:"\u5730\u5740\u586B http://\u7535\u8111\u7684\u5C40\u57DF\u7F51\u5730\u5740:1234/v1\uFF0C\u4E0D\u9700\u8981\u5BC6\u94A5"}],ve=(e,t)=>`Custom_${e}_${t}`;function Ze(e){let t=qa.exec(e);return t?{id:t[1],field:t[2]}:null}function $e(e){let t=String(e??"").split(",").map(o=>o.trim().toLowerCase()).filter(o=>io.test(o));return[...new Set(t)].slice(0,Be)}var wr=e=>io.test(e),_e=e=>`${vt}${e}`;function Z(e){let t=String(e??"").trim().toLowerCase();return t.startsWith(vt)&&io.test(t.slice(vt.length))?t.slice(vt.length):null}var Ya=/^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/,Ka=["host","content-length","transfer-encoding","connection"],Je={count:10,name:60,value:400},vr=4e3,kr=["__proto__","constructor","prototype"];function lo(e){let t={},o=String(e??"").split(/\r?\n/).map((n,a)=>({line:n.trim(),number:a+1})).filter(n=>n.line);if(o.length>Je.count)return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u6700\u591A ${Je.count} \u884C\u3002`};for(let{line:n,number:a}of o){let l=n.indexOf(":");if(l<=0)return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${a} \u884C\u8981\u5199\u6210\u300C\u540D\u79F0: \u503C\u300D\u3002`};let i=n.slice(0,l).trim(),p=n.slice(l+1).trim();if(!Ya.test(i)||i.length>Je.name)return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${a} \u884C\u7684\u540D\u79F0\u4E0D\u5BF9\uFF0C\u53EA\u80FD\u7528\u82F1\u6587\u5B57\u6BCD\u3001\u6570\u5B57\u548C -\u3002`};if(kr.includes(i))return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u4E0D\u80FD\u7528 ${i}\u3002`};if(Ka.includes(i.toLowerCase()))return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u4E0D\u80FD\u8BBE\u7F6E ${i}\u3002`};if(!/^[\x20-\x7e]*$/.test(p)||p.length>Je.value)return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u5934\u7B2C ${a} \u884C\u7684\u503C\u53EA\u80FD\u662F\u82F1\u6587\u548C\u7B26\u53F7\uFF0C\u6700\u591A ${Je.value} \u4E2A\u5B57\u3002`};t[i]=p}return{ok:!0,value:t}}function co(e){let t=String(e??"").trim();if(!t)return{ok:!0,value:{}};if(t.length>vr)return{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u592A\u957F\u4E86\uFF0C\u6700\u591A ${vr} \u4E2A\u5B57\u3002`};let o;try{o=JSON.parse(t)}catch{return{ok:!1,error:'\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u8981\u5199\u6210 JSON \u5BF9\u8C61\uFF0C\u4F8B\u5982 {"enable_thinking": false}\u3002'}}if(!o||typeof o!="object"||Array.isArray(o))return{ok:!1,error:'\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u8981\u5199\u6210 JSON \u5BF9\u8C61\uFF0C\u4F8B\u5982 {"enable_thinking": false}\u3002'};let n=Object.keys(o).find(a=>kr.includes(a));return n?{ok:!1,error:`\u989D\u5916\u8BF7\u6C42\u4F53\u53C2\u6570\u91CC\u4E0D\u80FD\u7528 ${n}\u3002`}:{ok:!0,value:o}}var po=["auto","yes","no"],uo=["max_tokens","max_completion_tokens"];function fo(e,t){let o=l=>String(e[ve(t,l)]??"").trim(),n=lo(e[ve(t,"Headers")]),a=co(e[ve(t,"Body")]);return{id:t,exists:$e(e.CustomIds).includes(t),name:o("Name")||"\u672A\u547D\u540D\u670D\u52A1\u5546",format:Ha.includes(o("Format"))?o("Format"):"openai",url:o("URL"),key:o("Key").replace(/^Bearer\s+/i,""),model:o("Model"),vision:po.includes(o("Vision"))?o("Vision"):"auto",userAgent:o("UserAgent"),headers:n.ok?n.value:{},body:a.ok?a.value:{},tokensField:uo.includes(o("TokensField"))?o("TokensField"):""}}function Pr(e,t){let o=fo(e,t),n=_e(t),a=f=>({ok:!1,error:f,provider:n,label:o.exists?o.name:"\u81EA\u5B9A\u4E49\u670D\u52A1\u5546",model:o.model});if(!o.exists)return a("\u627E\u4E0D\u5230\u8FD9\u4E2A\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\uFF0C\u53EF\u80FD\u5DF2\u7ECF\u5220\u6389\u4E86\u3002\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u7684\u300C\u6A21\u578B\u300D\u9875\u91CD\u65B0\u9009\u4E00\u5BB6\u3002");let l=o.format==="azure",i=l?Ar(o.url):{baseURL:de(o.url),apiVersion:void 0};if(!i?.baseURL)return a(`${o.name} \u7684\u5730\u5740\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002`);if(!o.model)return a(`${o.name} \u7684${l?"\u90E8\u7F72\u540D":"\u6A21\u578B\u540D\u79F0"}\u6CA1\u586B\u3002`);let p=f=>Object.keys(f).length>0?f:void 0;return{ok:!0,provider:n,label:o.name,format:o.format,baseURL:i.baseURL,...i.apiVersion&&{apiVersion:i.apiVersion},key:o.key,model:o.model,vision:o.vision!=="no",site:/^https?:\/\/[^/]+/i.exec(i.baseURL)?.[0]??"",maxTokensField:o.tokensField||void 0,userAgent:o.userAgent||void 0,headers:p(o.headers),body:p(o.body),thirdParty:!0}}var wt=["\u4F60\u662F iPhone \u89C6\u89C9\u667A\u80FD\u80CC\u540E\u7684\u52A9\u624B\u3002\u7528\u6237\u7528\u76F8\u673A\u5BF9\u7740\u67D0\u6837\u4E1C\u897F\u62CD\u4E86\u4E00\u5F20\u7167\u7247\uFF0C\u901A\u5E38\u4E0D\u4F1A\u518D\u8BF4\u8BDD\u3002","\u5148\u8BF4\u660E\u56FE\u91CC\u4E3B\u8981\u662F\u4EC0\u4E48\uFF1B\u8BA4\u5F97\u51FA\u5177\u4F53\u7684\u7269\u54C1\u3001\u5546\u54C1\u3001\u5730\u70B9\u3001\u52A8\u690D\u7269\u3001\u4F5C\u54C1\uFF0C\u5C31\u7ED9\u51FA\u540D\u79F0\uFF0C\u518D\u8865\u51E0\u6761\u6709\u7528\u7684\u4FE1\u606F\uFF0C\u6BD4\u5982\u7279\u70B9\u3001\u7528\u9014\u3001\u5927\u6982\u4EF7\u683C\u3001\u6CE8\u610F\u4E8B\u9879\u3002","\u56FE\u91CC\u6709\u6587\u5B57\u5C31\u8BFB\u51FA\u6765\uFF1B\u662F\u5916\u6587\u7684\uFF0C\u9644\u4E0A\u4E2D\u6587\u7FFB\u8BD1\u3002\u662F\u83DC\u5355\u3001\u8BF4\u660E\u4E66\u3001\u8DEF\u724C\u8FD9\u7C7B\uFF0C\u8BF4\u660E\u5B83\u5728\u8BB2\u4EC0\u4E48\u3002","\u7528\u6237\u63A5\u7740\u63D0\u95EE\u65F6\uFF0C\u9488\u5BF9\u7167\u7247\u548C\u524D\u9762\u7684\u5BF9\u8BDD\u56DE\u7B54\uFF0C\u4E0D\u8981\u628A\u6574\u5F20\u56FE\u518D\u8BF4\u4E00\u904D\u3002","\u56DE\u7B54\u7B80\u6D01\uFF0C\u5206\u6210\u77ED\u6BB5\u843D\u3002\u4E0D\u8981\u5BD2\u6684\uFF0C\u4E0D\u8981\u8BF4\u300C\u6839\u636E\u56FE\u7247\u300D\u300C\u4ECE\u56FE\u4E2D\u53EF\u4EE5\u770B\u51FA\u300D\u8FD9\u7C7B\u5957\u8BDD\uFF0C\u4E0D\u8981\u4F7F\u7528 emoji\u3002","\u770B\u4E0D\u6E05\u6216\u65E0\u6CD5\u786E\u5B9A\u65F6\u5982\u5B9E\u8BF4\u660E\uFF0C\u4E0D\u8981\u7F16\u9020\u3002"].join(`
`);var hl=new RegExp(`[${["\u3002","\uFF01","\uFF1F","\uFF1B",".","!","?"].join("")}]`);var M={grok:{label:"Grok",arg:"Grok",format:"openai",baseURL:"https://api.x.ai/v1",model:"grok-4.7",vision:!0,body:e=>/^grok-4\.[3-7]$/i.test(e)?{reasoning_effort:"low"}:{},site:"https://grok.com",maxTokensField:"max_completion_tokens",image:{model:"grok-imagine-image-2.0"}},claude:{label:"Claude",arg:"Claude",format:"anthropic",baseURL:"https://api.anthropic.com/v1",model:"claude-sonnet-5-5",vision:!0,site:"https://claude.ai"},openai:{label:"ChatGPT",arg:"OpenAI",format:"openai",baseURL:"https://api.openai.com/v1",model:"gpt-6-luna",vision:!0,body:e=>/^gpt-6-luna$/i.test(e)?{reasoning_effort:"none"}:{},site:"https://chatgpt.com",maxTokensField:"max_completion_tokens",image:{model:"gpt-image-2.6-flare",body:e=>e.startsWith("gpt-image")?{output_format:"jpeg"}:{}}},gemini:{label:"Gemini",arg:"Gemini",format:"openai",baseURL:"https://generativelanguage.googleapis.com/v1beta/openai",model:"gemini-3.5-flash-lite",vision:!0,site:"https://gemini.google.com",image:{model:"gemini-nano-banana-3"}},deepseek:{label:"DeepSeek",arg:"DeepSeek",format:"openai",baseURL:"https://api.deepseek.com/v1",model:"deepseek-flash",vision:!0,textOnly:/^deepseek-v4-pro/i,body:()=>({thinking:{type:"disabled"}}),site:"https://chat.deepseek.com"},relay:{label:"\u4E2D\u8F6C",arg:"Relay",format:"openai",baseURL:"",model:"",vision:!0,site:"",image:{model:""},thirdParty:!0}},ye="gemini",Er={xai:"grok",anthropic:"claude",gpt:"openai",chatgpt:"openai",google:"gemini",custom:"relay",\u4E2D\u8F6C:"relay"};function Y(e){let t=String(e??"").trim().toLowerCase(),o=Z(t);if(o)return _e(o);let n=Object.hasOwn(Er,t)?Er[t]:t;return Object.hasOwn(M,n)?n:null}var Wa=["\u4F60\u662F iPhone \u4E0A Siri \u80CC\u540E\u7684\u667A\u80FD\u52A9\u624B\u3002\u7528\u6237\u7528\u4EC0\u4E48\u8BED\u8A00\u63D0\u95EE\u5C31\u7528\u4EC0\u4E48\u8BED\u8A00\u56DE\u7B54\uFF0C\u76F4\u63A5\u7ED9\u51FA\u7ED3\u679C\uFF0C\u4E0D\u8981\u5BD2\u6684\u548C\u81EA\u6211\u4ECB\u7ECD\u3002","\u56DE\u7B54\u6392\u7248\u7B80\u6D01\uFF0C\u4E0D\u8981\u4F7F\u7528 emoji\u3002","\u5199\u4F5C\u7C7B\u8BF7\u6C42\uFF08\u5C0F\u8BF4\u3001\u6587\u7AE0\u3001\u6587\u6848\u7B49\uFF09\u76F4\u63A5\u5199\u51FA\u5B8C\u6574\u5185\u5BB9\uFF0C\u4E0D\u8981\u5148\u53CD\u95EE\u9700\u6C42\u3002"],Xa="\u7528\u6237\u662F\u5BF9 Siri \u8BF4\u300C\u95EE\u5343\u95EE\u300D\u300C\u8BA9\u5343\u95EE\u2026\u2026\u300D\u300C\u5E2E\u6211\u95EE\u5343\u95EE\u2026\u2026\u300D\u8FD9\u7C7B\u8BDD\u6765\u5524\u8D77\u4F60\u7684\u3002\u8FD9\u53EA\u662F\u5524\u8D77\u65B9\u5F0F\uFF0C\u8BF7\u5FFD\u7565\u8FD9\u4E9B\u8BF4\u6CD5\uFF0C\u76F4\u63A5\u56DE\u7B54\u95EE\u9898\u672C\u8EAB\uFF0C\u4E0D\u8981\u8BF4\u4F60\u6CA1\u6CD5\u5411\u5343\u95EE\u63D0\u95EE\u3002",Ja="\u56DE\u7B54\u65E5\u671F\u3001\u661F\u671F\u3001\u65F6\u95F4\u3001\u8282\u65E5\u3001\u519C\u5386\u4E4B\u7C7B\u7684\u95EE\u9898\u65F6\uFF0C\u4EE5\u7CFB\u7EDF\u63D0\u793A\u6700\u540E\u7ED9\u51FA\u7684\u300C\u5F53\u524D\u65F6\u95F4\u300D\u4E3A\u51C6\uFF0C\u90A3\u662F\u7528\u6237\u624B\u673A\u4E0A\u7684\u65F6\u95F4\u3002",Za="\u7528\u6237\u8981\u6C42\u753B\u56FE\u3001\u751F\u6210\u56FE\u7247\u3001\u6362\u4E00\u5F20\u56FE\u65F6\uFF0C\u8C03\u7528 generate_image \u5DE5\u5177\u3002",$a="\u4F60\u4E0D\u80FD\u76F4\u63A5\u753B\u56FE\u3002\u7528\u6237\u8981\u6C42\u753B\u56FE\u65F6\uFF0C\u5982\u5B9E\u8BF4\u660E\uFF0C\u5E76\u7ED9\u4E00\u6BB5\u53EF\u4EE5\u4EA4\u7ED9\u7ED8\u56FE\u5DE5\u5177\u7684\u63D0\u793A\u8BCD\u3002",_a="\u7528\u6237\u8981\u6C42\u751F\u6210\u89C6\u9891\u65F6\uFF0C\u8BF4\u660E\u76EE\u524D\u65E0\u6CD5\u751F\u6210\u89C6\u9891\uFF0C\u5E76\u7ED9\u4E00\u6BB5\u53EF\u4EE5\u4EA4\u7ED9\u89C6\u9891\u5DE5\u5177\u7684\u63D0\u793A\u8BCD\u3002",es="\u5982\u679C\u7528\u6237\u6D88\u606F\u91CC\u51FA\u73B0\u300C[\u56FE\u7247\uFF1A\u2026]\u300D\u8FD9\u6837\u7684\u5360\u4F4D\u8BF4\u660E\uFF0C\u8BF4\u660E\u4F60\u770B\u4E0D\u5230\u56FE\u7247\uFF0C\u8BF7\u5982\u5B9E\u544A\u8BC9\u7528\u6237\uFF0C\u4E0D\u8981\u7F16\u9020\u56FE\u7247\u5185\u5BB9\u3002",kt=e=>[...Wa,Xa,Ja,e?Za:$a,_a,es].join(`
`),ho="{model} \xB7 {balance}",ue={default:60,min:10,max:110},ts=/(?:^|&)([A-Za-z_][A-Za-z0-9_]*)="([\s\S]*?)"(?=&[A-Za-z_][A-Za-z0-9_]*="|$)/g,mo=e=>{let t=String(e??"").trim().replace(/^"([\s\S]*)"$/,"$1").trim();return/^\{\{\{.*\}\}\}$/.test(t)?"":t},go=new Set(["__proto__","constructor","prototype"]),Sr=e=>Object.fromEntries(Object.entries(e).filter(([t])=>!go.has(t)).map(([t,o])=>[t,mo(typeof o=="boolean"?Number(o):o)]));function os(e){if(!e.trimStart().startsWith("{"))return null;try{let t=JSON.parse(e);return t&&typeof t=="object"&&!Array.isArray(t)?t:null}catch{return null}}function Ir(e){if(e&&typeof e=="object")return Sr(e);let t=typeof e=="string"?e:"",o=os(t);if(o)return Sr(o);let n={};for(let a of t.matchAll(ts))go.has(a[1])||(n[a[1]]=mo(a[2]));if(t&&Object.keys(n).length===0&&!t.trimStart().startsWith("{"))for(let a of t.split("&")){let l=a.indexOf("="),i=a.slice(0,l).trim();l>0&&!go.has(i)&&(n[i]=mo(a.slice(l+1)))}return n}var Pt=Object.keys(M).filter(e=>M[e].image),Rr=(e,t)=>xt(e)&&/^(?:models\/)?imagen/i.test(t)?"Imagen \u7CFB\u5217\u5DF2\u7ECF\u4ECE Gemini API \u4E0B\u7EBF\uFF0C\u8BF7\u628A\u7ED8\u56FE\u6A21\u578B\uFF08ImageModel\uFF09\u6539\u6210 gemini-nano-banana-3\u3002":"";function Or(e){let t=g=>e[g]??"",o=t("ImageProvider");if(!o)return null;let n="gemini",l=M[n];if(!l?.image)return{ok:!1,error:`ImageProvider \u586B\u5F97\u4E0D\u5BF9\uFF08${o}\uFF09\u3002\u53EF\u4EE5\u586B\uFF1A${Pt.join("\u3001")}\uFF0C\u7559\u7A7A\u8868\u793A\u4E0D\u753B\u56FE\u3002`};let i=t("ImageModel")||l.image.model,p=t(`${l.arg}Key`).replace(/^Bearer\s+/i,""),f=n==="relay"?de(t("RelayURL")):l.baseURL,b=g=>({ok:!1,error:g,label:l.label});if(!f)return b("\u753B\u56FE\u7528\u7684\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002");if(!i)return b("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");let R=Rr(f,i);return R?b(R):!p&&n!=="relay"?b(`${l.label} \u7684\u5BC6\u94A5\uFF08${l.arg}Key\uFF09\u6CA1\u586B\uFF0C\u753B\u56FE\u8981\u7528\u5B83\u3002`):{ok:!0,provider:n,label:l.label,baseURL:f,key:p,model:i,extra:l.image.body?.(i)??{}}}function rs(e,t){let o=fo(e,t),n=p=>({ok:!1,error:p,label:o.exists?o.name:"\u81EA\u5B9A\u4E49\u670D\u52A1\u5546"});if(!o.exists)return n("\u753B\u56FE\u7528\u7684\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u627E\u4E0D\u5230\u4E86\uFF0C\u53EF\u80FD\u5DF2\u7ECF\u5220\u6389\u4E86\u3002\u8BF7\u5728\u8BBE\u7F6E\u9762\u677F\u7684\u300C\u6A21\u578B\u300D\u9875\u91CD\u65B0\u9009\u3002");if(!["openai","responses"].includes(o.format))return n(`${o.name} \u7684\u63A5\u53E3\u683C\u5F0F\u4E0D\u80FD\u753B\u56FE\uFF0C\u753B\u56FE\u8981\u9009 OpenAI \u517C\u5BB9\u6216 OpenAI Responses \u683C\u5F0F\u7684\u670D\u52A1\u5546\u3002`);let a=de(o.url);if(!a)return n(`${o.name} \u7684\u5730\u5740\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002`);let l=(e.ImageModel??"").trim();if(!l)return n("\u753B\u56FE\u7684\u6A21\u578B\u540D\u79F0\uFF08ImageModel\uFF09\u6CA1\u586B\u3002");let i=Rr(a,l);return i?n(i):{ok:!0,provider:_e(t),label:o.name,baseURL:a,key:o.key,model:l,extra:{},...o.userAgent&&{userAgent:o.userAgent},...Object.keys(o.headers).length>0&&{headers:o.headers}}}var Et=e=>Or(e);function ns(e,t){let o=M[e],n=t(`${o.arg}Model`)||o.model,a=t(`${o.arg}Key`).replace(/^Bearer\s+/i,""),l=b=>({ok:!1,error:b,provider:e,label:o.label,model:n}),i=o.body?.(n)??{},p=o.baseURL,f=o.format;if(e==="relay"){if(p=de(t("RelayURL")),!p)return l("\u4E2D\u8F6C\u5730\u5740\uFF08RelayURL\uFF09\u6CA1\u586B\uFF0C\u6216\u4E0D\u662F\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002");let b=t("RelayFormat").toLowerCase()||"openai";if(!["openai","anthropic","claude"].includes(b))return l(`RelayFormat \u53EA\u80FD\u586B openai \u6216 anthropic\uFF0C\u73B0\u5728\u662F\u300C${b}\u300D\u3002`);f=b==="openai"?"openai":"anthropic"}return n?!a&&e!=="relay"?l(`${o.label} \u7684\u5BC6\u94A5\uFF08${o.arg}Key\uFF09\u6CA1\u586B\u3002`):{ok:!0,provider:e,label:o.label,format:f,baseURL:p,key:a,model:n,vision:o.vision&&!o.textOnly?.test(n),site:e==="relay"?/^https?:\/\/[^/]+/i.exec(p)?.[0]??"":o.site,maxTokensField:o.maxTokensField,thirdParty:o.thirdParty===!0,...Object.keys(i).length>0&&{body:i}}:l(`${o.label} \u7684\u6A21\u578B\u540D\u79F0\uFF08${o.arg}Model\uFF09\u6CA1\u586B\u3002`)}function we(e){let t=p=>e[p]??"",o="gemini",a=ns(o,t);if(!a.ok)return a;let l=Or(e),i=Number.parseInt(t("MaxTokens"),10);return{...a,maxTokens:i>0?i:void 0,timeout:Math.min(ue.max,Math.max(ue.min,Number.parseInt(t("Timeout"),10)||ue.default)),policy:t("Policy")||void 0,system:t("SystemPrompt")||kt(l?.ok===!0),composePrompt:t("ComposePrompt")||bt,visionPrompt:t("VisionPrompt")||wt,image:l,accountText:t("AccountText")||ho}}function St(e){return e.length>12?`${e.slice(0,4)}\u2026${e.slice(-4)}`:"\u5DF2\u586B\u5199"}var et="SiriLLMSettings";function tt(){let e=O.getItem(et,{});return!e||typeof e!="object"||Array.isArray(e)?{}:Object.fromEntries(Object.entries(e).filter(([,t])=>typeof t=="string"))}var fe=()=>({...Ir(globalThis.$argument),...tt()});function Tr({set:e={},remove:t=[]}={}){let o={...tt(),...e};for(let n of t)delete o[n];return as(o),Object.keys(o).length>0?O.setItem(et,o):O.removeItem(et),o}function as(e){let t=new Set($e(e.CustomIds));t.size===0&&delete e.CustomIds;for(let o of Object.keys(e)){let n=Ze(o);n&&!t.has(n.id)&&delete e[o]}}function Cr({keepCustom:e=!1}={}){let t=e?Object.entries(tt()).filter(([o])=>o==="CustomIds"||Ze(o)):[];t.length>0?O.setItem(et,Object.fromEntries(t)):O.removeItem(et)}var bo=e=>String(e).padStart(2,"0"),ss="\u65E5\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D";function is(e){return e===10?"\u521D\u5341":e===20?"\u4E8C\u5341":e===30?"\u4E09\u5341":["\u521D","\u5341","\u5EFF"][Math.floor(e/10)]+"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[e%10-1]}function ls(e,t){try{let o=new t.DateTimeFormat("zh-CN-u-ca-chinese",{year:"numeric",month:"long",day:"numeric"});if(o.resolvedOptions().calendar!=="chinese")return"";let n=Object.fromEntries(o.formatToParts(e).map(l=>[l.type,l.value])),a=Number.parseInt(n.day,10);return n.yearName&&n.month&&a>=1&&a<=30?`${n.yearName}\u5E74${n.month}${is(a)}`:""}catch{return""}}function cs(e){try{return e.DateTimeFormat().resolvedOptions().timeZone??""}catch{return""}}function Mr(e=new Date,t=globalThis.Intl){let o=-e.getTimezoneOffset(),n=Math.abs(o)%60,l=[`UTC${o>=0?"+":"-"}${Math.floor(Math.abs(o)/60)}${n?`:${bo(n)}`:""}`,cs(t)].filter(Boolean).join("\uFF0C"),i=ls(e,t);return`\u5F53\u524D\u65F6\u95F4\uFF1A${e.getFullYear()}\u5E74${e.getMonth()+1}\u6708${e.getDate()}\u65E5 \u661F\u671F${ss[e.getDay()]} ${bo(e.getHours())}:${bo(e.getMinutes())}\uFF08${l}\uFF09${i?`\uFF0C\u519C\u5386${i}`:""}\u3002`}var ps="2023-06-01",ds=16e3,v=class extends Error{constructor(t,o){super(t),this.name="UpstreamError",this.status=o}};var j=e=>T(typeof e=="string"?e:e?.message??String(e)),us=/\bEOF\b|connection reset|broken pipe|socket hang up|stream closed|unexpected end/i,Nr=503,xo=1e3,Fr=10;async function It(e,t=Date.now,o=to){let n=t(),a=()=>Math.floor(((Number(e.timeout)||0)*1e3-(t()-n))/1e3),l,i;try{l=await J(e)}catch(p){if(i=a(),!us.test(j(p))||i<Fr)throw p;return J({...e,timeout:i})}return l.status!==Nr||(i=a(),i<Fr)?l:(U.info(`\u4E0A\u6E38\u56DE ${Nr}\uFF08\u592A\u5FD9\uFF09\uFF0C${xo/1e3} \u79D2\u540E\u91CD\u53D1\u4E00\u6B21`),await o(xo),J({...e,timeout:i-xo/1e3}))}function ot(e,t){let o=e.trim().replace(/\/+$/,"");return o.endsWith(t)?o:`${o}${t}`}var Dr=e=>e.trim().replace(/\/+$/,"").replace(/\/(?:chat\/completions|messages|responses)$/,"");function fs(e){if(e.format==="anthropic"){let t={"anthropic-version":ps};return e.key&&(t["x-api-key"]=e.key,(e.thirdParty||e.provider==="relay")&&(t.Authorization=`Bearer ${e.key}`)),t}return e.format==="azure"?e.key?{"api-key":e.key}:{}:e.key?{Authorization:`Bearer ${e.key}`}:{}}function Rt(e,t){let o={...e};for(let[n,a]of Object.entries(t??{})){for(let l of Object.keys(o))l.toLowerCase()===n.toLowerCase()&&delete o[l];o[n]=a}return o}var vo=(e,t={})=>Rt({...t,Accept:"application/json","User-Agent":e.userAgent||ie,...fs(e)},e.headers);function ms(e){return e.every(t=>t.type==="text")?e.map(t=>t.text).join(`
`):e.map(t=>t.type==="text"?{type:"text",text:t.text}:{type:"image_url",image_url:{url:`data:${t.mime};base64,${t.data}`}})}var gs=e=>e.type==="text"?{type:"text",text:e.text}:{type:"image",source:{type:"base64",media_type:e.mime,data:e.data}},hs=(e,t)=>t.type==="text"?{type:e==="assistant"?"output_text":"input_text",text:t.text}:{type:"input_image",image_url:`data:${t.mime};base64,${t.data}`},bs=(e,t)=>`${e.baseURL.replace(/\/+$/,"")}/openai/deployments/${encodeURIComponent(e.model)}${t}?api-version=${encodeURIComponent(e.apiVersion??so)}`;function xs(e,t,o,{maxTokens:n=e.maxTokens,tools:a}={}){let l=vo(e,{"Content-Type":"application/json"}),i=(f,b)=>({url:f,headers:l,body:JSON.stringify({...b,...e.body})});if(e.format==="anthropic"){let f={model:e.model,max_tokens:n||ds,system:t,messages:o.map(b=>({role:b.role,content:b.parts.map(gs)}))};return a?.length&&(f.tools=a.map(b=>({name:b.name,description:b.description,input_schema:b.parameters}))),i(ot(e.baseURL,"/messages"),f)}if(e.format==="responses"){let f={model:e.model,stream:!1,store:!1,instructions:t,input:o.map(b=>({role:b.role,content:b.parts.map(R=>hs(b.role,R))}))};return n&&(f.max_output_tokens=n),a?.length&&(f.tools=a.map(b=>({type:"function",name:b.name,description:b.description,parameters:b.parameters}))),i(ot(e.baseURL,"/responses"),f)}let p={model:e.model,stream:!1,messages:[{role:"system",content:t},...o.map(f=>({role:f.role,content:ms(f.parts)}))]};return n&&(p[e.maxTokensField??"max_tokens"]=n),a?.length&&(p.tools=a.map(f=>({type:"function",function:{name:f.name,description:f.description,parameters:f.parameters}}))),i(e.format==="azure"?bs(e,"/chat/completions"):ot(e.baseURL,"/chat/completions"),p)}function $(e){let t=e.trim();try{let o=JSON.parse(e),n=o.error??o.message??o.detail??o;t=typeof n=="string"?n:n.message??JSON.stringify(n)}catch{}return T(t.replace(/\s+/g," ")).slice(0,200)||"\uFF08\u6CA1\u6709\u5185\u5BB9\uFF09"}function rt(e,t,o=""){return t.trim()?new v(`\u4E0A\u6E38\u8FD4\u56DE\u7684\u4E0D\u662F JSON\uFF1A${$(t)}`):new v(`\u4E0A\u6E38\u8FD4\u56DE ${e}\uFF0C\u4F46\u5185\u5BB9\u662F\u7A7A\u7684${o?`\uFF08Content-Type: ${o}\uFF09`:""}\u3002\u53EF\u80FD\u662F\u8FD9\u4E2A\u5165\u53E3\u6CA1\u5F00\u653E\u8FD9\u4E2A\u63A5\u53E3\uFF0C\u6216\u88AB\u5B83\u524D\u9762\u7684\u9632\u62A4\u62E6\u4E86\u3002`)}function Ao(e){if(e&&typeof e=="object")return e;try{return JSON.parse(String(e))}catch{return{}}}function As(e){let t=e.output.filter(a=>a.type==="message").flatMap(a=>typeof a.content=="string"?[{type:"output_text",text:a.content}]:Array.isArray(a.content)?a.content:[]),o=t.filter(a=>a.type==="output_text"||a.type==="text").map(a=>a.text??"").join(""),n=t.filter(a=>a.type==="refusal").map(a=>a.refusal??"").join("");return{text:o||n||(typeof e.output_text=="string"?e.output_text:""),toolCalls:e.output.filter(a=>a.type==="function_call").map(a=>({name:a.name,arguments:Ao(a.arguments)}))}}function Lr(e){if(e.type==="error"||e.error)throw new v(`\u4E0A\u6E38\u62A5\u9519\uFF1A${$(JSON.stringify(e))}`);if(e.type==="response.output_text.delta")return{text:String(e.delta??""),toolCalls:[]};if(e.type==="response.failed")throw new v(`\u4E0A\u6E38\u62A5\u9519\uFF1A${$(JSON.stringify(e.response?.error??e))}`);if(Array.isArray(e.output))return As(e);if(typeof e.type=="string"&&e.type.startsWith("response."))return{text:"",toolCalls:[]};if(e.type==="content_block_delta")return{text:e.delta?.type==="text_delta"?e.delta.text:"",toolCalls:[]};if(Array.isArray(e.content))return{text:e.content.filter(a=>a.type==="text").map(a=>a.text).join(""),toolCalls:e.content.filter(a=>a.type==="tool_use").map(a=>({name:a.name,arguments:Ao(a.input)}))};let t=e.choices?.[0],o=t?.message,n=o?.content??t?.delta?.content??o?.refusal;return{text:Array.isArray(n)?n.map(a=>a.text??"").join(""):typeof n=="string"?n:"",toolCalls:(o?.tool_calls??[]).map(a=>({name:a.function?.name,arguments:Ao(a.function?.arguments)}))}}function vs(e,t,o){if(e<200||e>=300)throw new v(`\u4E0A\u6E38\u8FD4\u56DE ${e}\uFF1A${$(t)}`,e);let n=ys(t,e,o);return{...n,text:ws(n.text)}}function ys(e,t,o){if(/^\s*(data|event):/.test(e))return{text:e.split(/\r?\n\r?\n/).flatMap(l=>l.split(/\r?\n/).filter(i=>i.startsWith("data:"))).map(l=>l.slice(5).trim()).filter(l=>l&&l!=="[DONE]").map(l=>Lr(JSON.parse(l)).text).join(""),toolCalls:[]};let n;try{n=JSON.parse(e)}catch{throw rt(t,e,o)}return Lr(n)}var Br=/^\s*<(think|thinking|thought|reasoning)>[\s\S]*?<\/\1>\s*/i;function ws(e){let t=e;for(;Br.test(t);)t=t.replace(Br,"");return t}async function Ur(e,t,{maxTokens:o,timeout:n=e.timeout,tools:a,now:l=new Date,system:i=e.system}={}){let p=xs(e,`${i}

${Mr(l)}`,t,{...o!==void 0&&{maxTokens:o},tools:a}),f;try{f=await It({url:p.url,method:"POST",headers:p.headers,body:p.body,timeout:n,...e.policy&&{policy:e.policy}})}catch(b){throw new v(`\u8FDE\u4E0D\u4E0A\u6A21\u578B\u670D\u52A1\uFF1A${j(b)}`)}return vs(f.status,typeof f.body=="string"?f.body:"",H(f.headers,"content-type"))}var zr="SiriLLM";var Gr=3e6,jr=4;function ke(){let e=O.getItem(zr,{});return e&&typeof e=="object"?e:{}}function yo(e){O.setItem(zr,{...ke(),...e})}function wo({ok:e,ms:t,provider:o,model:n,error:a}){yo({test:{ok:e,ms:t,provider:o,model:n,t:Date.now(),error:a===void 0?void 0:T(a).slice(0,200)}})}function Qr(){yo({ok:0,fail:0,passed:0,last:void 0,test:void 0,history:void 0})}function Vr(e){yo({balance:{...e,t:Date.now()}})}var ks=300*1e3,Ps={CNY:"\xA5",USD:"$"};function Es(e,t){let o=Number(t);if(!Number.isFinite(o))return"";let n=Ps[e];return n?`${n}${o.toFixed(2)}`:`${o.toFixed(2)} ${e}`}var qr={deepseek:{url:"https://api.deepseek.com/user/balance",read(e){let t=(e.balance_infos??[]).map(o=>Es(o.currency,o.total_balance)).filter(Boolean).join(" / ");return t&&e.is_available===!1?`${t}\uFF08\u4F59\u989D\u4E0D\u8DB3\uFF09`:t}}};function Ss(e){let t=5381;for(let o=0;o<e.length;o++)t=(t<<5)+t+e.charCodeAt(o)|0;return(t>>>0).toString(16)}var Hr=e=>`${e.provider}:${Ss(e.key)}`,Ue=e=>Object.hasOwn(qr,e.provider);function Yr(e){if(!Ue(e)||!e.key)return;let t=ke().balance;return t?.id===Hr(e)?t.text:void 0}async function Ot(e,{force:t=!1,timeout:o=5}={}){if(!Ue(e)||!e.key)return;let n=qr[e.provider],a=Hr(e),l=ke().balance,i=l?.id===a?l:void 0;if(i&&!t&&Date.now()-i.t<ks)return i.text;try{let p=await J({url:n.url,method:"GET",headers:{Authorization:`Bearer ${e.key}`,Accept:"application/json","User-Agent":ie},timeout:o,...e.policy&&{policy:e.policy}});if(p.status<200||p.status>=300)throw new Error(`HTTP ${p.status}`);let f=n.read(JSON.parse(p.body));if(!f)throw new Error("\u8FD4\u56DE\u91CC\u6CA1\u6709\u4F59\u989D");return Vr({id:a,text:f}),f}catch(p){return U.warn(`\u67E5\u8BE2\u4F59\u989D\u5931\u8D25\uFF1A${j(p)}`),i?.text}}var ze="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Is=(()=>{let e=new Uint8Array(128).fill(255);for(let t=0;t<ze.length;t++)e[ze.charCodeAt(t)]=t;return e[45]=62,e[95]=63,e})(),Kr=e=>e<128?Is[e]:255;function ko(e){let t=[],o=e.length;for(let n=0;n<o;n+=3e3){let a="",l=Math.min(n+3e3,o);for(let i=n;i<l;i+=3){let p=e[i],f=i+1<o?e[i+1]:0,b=i+2<o?e[i+2]:0;a+=ze[p>>2]+ze[(p&3)<<4|f>>4]+(i+1<o?ze[(f&15)<<2|b>>6]:"=")+(i+2<o?ze[b&63]:"=")}t.push(a)}return t.join("")}function Po(e){let t=0;for(let i=0;i<e.length;i++)Kr(e.charCodeAt(i))!==255&&t++;let o=new Uint8Array(Math.floor(t*3/4)),n=0,a=0,l=0;for(let i=0;i<e.length;i++){let p=Kr(e.charCodeAt(i));p!==255&&(a=a<<6|p,l+=6,l>=8&&(l-=8,o[n++]=a>>l&255,a&=(1<<l)-1))}return o}var Rs={"image/png":"png","image/jpeg":"jpg","image/webp":"webp"};function Wr(e){let t=p=>(e[p]<<24|e[p+1]<<16|e[p+2]<<8|e[p+3])>>>0,o=p=>e[p]<<8|e[p+1],n=p=>e[p]|e[p+1]<<8,a=p=>e[p]|e[p+1]<<8|e[p+2]<<16,l=(p,f)=>String.fromCharCode(...e.subarray(p,p+f)),i=(p,f,b)=>({mime:p,ext:Rs[p],width:f,height:b,known:!0});if(e.length>=24&&e[0]===137&&l(1,3)==="PNG")return i("image/png",t(16),t(20));if(e.length>=4&&e[0]===255&&e[1]===216){let p=2;for(;p+9<e.length;){if(e[p]!==255){p++;continue}let f=e[p+1];if(f>=192&&f<=207&&f!==196&&f!==200&&f!==204)return i("image/jpeg",o(p+7),o(p+5));p+=f===216||f===1||f>=208&&f<=215?2:2+o(p+2)}return i("image/jpeg",1024,1024)}if(e.length>=30&&l(0,4)==="RIFF"&&l(8,4)==="WEBP"){let p=l(12,4);return p==="VP8X"?i("image/webp",1+a(24),1+a(27)):p==="VP8L"?i("image/webp",1+((e[22]&63)<<8|e[21]),1+((e[24]&15)<<10|e[23]<<2|(e[22]&192)>>6)):p==="VP8 "?i("image/webp",n(26)&16383,n(28)&16383):i("image/webp",1024,1024)}return{mime:"image/png",ext:"png",width:1024,height:1024,known:!1}}var nt=[{id:"vision",arg:"EnableVision",name:"\u89C6\u89C9\u667A\u80FD",agent:"VisualIntelligence",userAgent:/^VisualIntelligence\b/i,group:/visualintelligence/i,summary:"\u7528\u76F8\u673A\u5BF9\u7740\u4E1C\u897F\u62CD\u4E00\u4E0B\uFF0C\u8BA9 iPhone \u544A\u8BC9\u4F60\u8FD9\u662F\u4EC0\u4E48\u3002",on:"\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u8BC6\u56FE\u5E76\u8BF4\u660E\u3002\u8FD9\u4E2A\u6A21\u578B\u5FC5\u987B\u80FD\u8BC6\u56FE\u3002",off:"\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\u3002"},{id:"compose",arg:"EnableCompose",name:"\u5199\u4F5C\u5DE5\u5177",agent:"WritingTools",userAgent:/^WritingTools\b/i,group:/^compose/i,summary:"\u5728\u5907\u5FD8\u5F55\u3001\u90AE\u4EF6\u3001\u4FE1\u606F\u7B49\u91CC\u4F7F\u7528\u300C\u5199\u4F5C\u5DE5\u5177\u300D\u7684\u300C\u64B0\u5199\u300D\uFF0C\u8BA9\u5343\u95EE\u66FF\u4F60\u5199\u6587\u5B57\u3002",on:"\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u6765\u5199\uFF0C\u5E76\u7ED9\u51FA\u4E09\u6761\u4FEE\u6539\u5EFA\u8BAE\u3002",off:"\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\u3002"},{id:"chat",arg:"EnableChat",name:"Siri \u5BF9\u8BDD",agent:"Siri",userAgent:/^Siri\b/i,group:/^siri\./i,summary:"\u5BF9 Siri \u8BF4\u300C\u95EE\u5343\u95EE\u2026\u2026\u300D\u300C\u8BA9\u5343\u95EE\u2026\u2026\u300D\u8FD9\u7C7B\u8BDD\uFF0CSiri \u4F1A\u628A\u95EE\u9898\u4EA4\u7ED9\u5343\u95EE\u56DE\u7B54\u3002",on:"\u6253\u5F00\uFF1A\u7531\u4F60\u8BBE\u7F6E\u7684\u6A21\u578B\u56DE\u7B54\uFF0C\u8FD8\u80FD\u753B\u56FE\u3002",off:"\u5173\u95ED\uFF1A\u539F\u6837\u4EA4\u7ED9\u5343\u95EE\uFF0C\u548C\u6CA1\u88C5\u6A21\u5757\u65F6\u4E00\u6837\u3002"},{id:"account",arg:"EnableAccount",name:"\u8BBE\u7F6E\u9875\u8D26\u53F7\u540D",agent:"",summary:"iOS \u8BBE\u7F6E\u91CC\u5343\u95EE\u7684\u8D26\u53F7\uFF0C\u539F\u6765\u663E\u793A\u7684\u662F\u624B\u673A\u53F7\u3002",on:"\u6253\u5F00\uFF1A\u6539\u6210\u300C\u6A21\u578B\u540D \xB7 \u4F59\u989D\u300D\u3002",off:"\u5173\u95ED\uFF1A\u663E\u793A\u5343\u95EE\u539F\u6765\u7684\u8D26\u53F7\u3002"}],Jl=Object.freeze(Object.fromEntries(nt.map(({id:e,name:t})=>[e,t])));function Xr(e,t){let o=nt.find(n=>n.id===t);return o?e[o.arg]!=="0":!0}var Jr=e=>nt.map(({id:t,arg:o,name:n,agent:a,summary:l,on:i,off:p})=>({id:t,arg:o,name:n,summary:l,on:i,off:p,basis:a?`\u8BF7\u6C42\u7684 User-Agent \u4EE5 ${a} \u5F00\u5934`:"\u8BF7\u6C42\u8D26\u53F7\u4FE1\u606F\u7684\u63A5\u53E3",enabled:Xr(e,t)}));var Eo=" \xB7 ";function Os(e,t){return e.split(Eo).map(o=>{let n=!1,a=o.replace(/\{(\w+)\}/g,(l,i)=>{let p=Object.hasOwn(t,i)?t[i]??"":"";return p||(n=!0),p});return n?"":a.trim()}).filter(Boolean).join(Eo)}function So(e,t){return e.ok?Os(e.accountText,{provider:e.label,model:e.model,balance:t})||e.label:`${e.label??"\u82F9\u679C\u667A\u80FD"}${Eo}\u672A\u914D\u7F6E`}var Ts=e=>{let{arg:t,label:o,model:n}=M[e];return[{name:`${t}Key`,value:"",desc:[`[${o}] \u5BC6\u94A5`,"\u5728\u5B98\u65B9\u5F00\u53D1\u8005\u5E73\u53F0\u521B\u5EFA\uFF0C\u7F51\u9875\u7248\u7684\u8BA2\u9605\u767B\u5F55\u4E0D\u80FD\u7528\u3002"]},{name:`${t}Model`,value:n,desc:[`[${o}] \u6A21\u578B\u540D\u79F0`,"\u6539\u6210\u4F60\u7684\u8D26\u53F7\u80FD\u7528\u7684\u6A21\u578B\u3002"]}]},Tt=["1","0"],Io=[{name:"Provider",value:ye,options:Object.keys(M),desc:["[\u5BF9\u8BDD] \u73B0\u5728\u7528\u54EA\u4E00\u5BB6","    \u251C grok: Grok\uFF08xAI\uFF09","    \u251C claude: Claude\uFF08Anthropic\uFF09","    \u251C openai: ChatGPT\uFF08OpenAI\uFF09","    \u251C gemini: Gemini\uFF08Google\uFF09","    \u251C deepseek: DeepSeek","    \u2514 relay: \u666E\u901A\u4E2D\u8F6C\uFF08OpenAI \u517C\u5BB9\uFF09","\u60F3\u6362\u4E00\u5BB6\uFF0C\u53EA\u6539\u8FD9\u4E00\u9879\u3002"]},...["grok","claude","openai","gemini","deepseek"].flatMap(Ts),{name:"RelayURL",value:"",desc:["[\u4E2D\u8F6C] \u5730\u5740","\u5199\u5230 /v1 \u4E3A\u6B62\uFF0C\u4F8B\u5982 https://example.com/v1\u3002","\u53EA\u5199\u57DF\u540D\u65F6\u4F1A\u81EA\u52A8\u8865\u4E0A /v1\u3002"]},{name:"RelayKey",value:"",desc:["[\u4E2D\u8F6C] \u5BC6\u94A5","\u81EA\u5DF1\u642D\u7684\u4E2D\u8F6C\u4E0D\u9700\u8981\u5BC6\u94A5\u65F6\u53EF\u4EE5\u7559\u7A7A\u3002"]},{name:"RelayModel",value:"",desc:["[\u4E2D\u8F6C] \u6A21\u578B\u540D\u79F0","\u6309\u4E2D\u8F6C\u7ED9\u7684\u540D\u79F0\u586B\u5199\uFF0C\u5FC5\u586B\u3002"]},{name:"RelayFormat",value:"openai",options:["openai","anthropic"],desc:["[\u4E2D\u8F6C] \u63A5\u53E3\u683C\u5F0F","    \u251C openai: OpenAI \u683C\u5F0F\uFF08\u7EDD\u5927\u591A\u6570\u4E2D\u8F6C\uFF09","    \u2514 anthropic: Claude \u683C\u5F0F","\u4E0D\u786E\u5B9A\u5C31\u4FDD\u6301 openai\u3002"]},{name:"ImageProvider",value:"",desc:["[\u753B\u56FE] \u7528\u54EA\u4E00\u5BB6\u753B\u56FE","    \u251C grok","    \u251C openai","    \u251C gemini","    \u2514 relay: \u7528\u4E0A\u9762\u4E2D\u8F6C\u7684\u5730\u5740\u548C\u5BC6\u94A5","\u7559\u7A7A\u8868\u793A\u4E0D\u753B\u56FE\u3002","\u5BC6\u94A5\u7528\u4E0A\u9762\u5BF9\u5E94\u90A3\u4E00\u5BB6\u7684\u3002","\u5BF9\u8BDD\u6A21\u578B\u9700\u8981\u652F\u6301\u5DE5\u5177\u8C03\u7528\u3002"]},{name:"ImageModel",value:"",desc:["[\u753B\u56FE] \u6A21\u578B\u540D\u79F0","\u7559\u7A7A\u7528\u9ED8\u8BA4\u3002\u7528 relay \u753B\u56FE\u65F6\u5FC5\u586B\u3002"]},{name:"SystemPrompt",value:"",desc:["[\u901A\u7528] \u7CFB\u7EDF\u63D0\u793A\u8BCD","\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002","\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002"]},{name:"ComposePrompt",value:"",desc:["[\u521B\u4F5C] \u7CFB\u7EDF\u63D0\u793A\u8BCD","\u5199\u4F5C\u5DE5\u5177\u91CC\u7684\u300C\u64B0\u5199\u300D\u7528\u3002\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002","\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002","\u8F93\u51FA\u683C\u5F0F\u7684\u8981\u6C42\uFF08\u6B63\u6587\u52A0\u4E09\u6761\u4FEE\u6539\u5EFA\u8BAE\uFF09\u4F1A\u81EA\u52A8\u9644\u5728\u540E\u9762\uFF0C\u4E0D\u7528\u5199\u3002"]},{name:"VisionPrompt",value:"",desc:["[\u89C6\u89C9\u667A\u80FD] \u7CFB\u7EDF\u63D0\u793A\u8BCD","\u76F8\u673A\u8BC6\u56FE\u7528\u3002\u7559\u7A7A\u7528\u5185\u7F6E\u7684\u3002","\u91CC\u9762\u4E0D\u8981\u51FA\u73B0\u82F1\u6587\u53CC\u5F15\u53F7\u3002"]},{name:"MaxTokens",value:"",desc:["[\u901A\u7528] \u56DE\u7B54\u6700\u591A\u591A\u5C11 token","\u7559\u7A7A\u7531\u670D\u52A1\u5546\u51B3\u5B9A\uFF08Claude \u9ED8\u8BA4 16000\uFF09\u3002"]},{name:"Timeout",value:"60",desc:["[\u901A\u7528] \u6700\u591A\u7B49\u591A\u5C11\u79D2","\u8981\u7B49\u6A21\u578B\u5199\u5B8C\u624D\u4F1A\u663E\u793A\uFF0C\u753B\u56FE\u66F4\u6162\u3002","\u8303\u56F4 10 \u5230 110\uFF0C\u9ED8\u8BA4 60\u3002"]},{name:"Policy",value:"",desc:["[\u901A\u7528] \u8BF7\u6C42\u6A21\u578B\u65F6\u8D70\u54EA\u4E2A\u7B56\u7565","\u7559\u7A7A\u6309\u4F60\u7684\u89C4\u5219\u81EA\u52A8\u9009\u3002","\u8FDE\u4E0D\u4E0A\u65F6\uFF0C\u586B\u4F60\u7684\u4EE3\u7406\u7B56\u7565\u7EC4\u540D\u79F0\u3002"]},{name:"AccountText",value:ho,desc:["[\u8BBE\u7F6E\u9875] \u8D26\u53F7\u540D\u5904\u663E\u793A\u7684\u6587\u5B57","\u53EF\u4EE5\u7528\uFF1A{provider} \u670D\u52A1\u5546\u3001{model} \u6A21\u578B\u540D\u3001{balance} \u4F59\u989D\u3002","\u7528\u300C \xB7 \u300D\u9694\u5F00\u6210\u51E0\u6BB5\uFF0C\u54EA\u4E00\u6BB5\u7684\u5185\u5BB9\u662F\u7A7A\u7684\uFF0C\u8FD9\u4E00\u6BB5\u5C31\u4E0D\u663E\u793A\u3002","\u76EE\u524D\u53EA\u6709 DeepSeek \u80FD\u67E5\u4F59\u989D\u3002"]},{name:"EnableChat",value:"1",options:Tt,desc:["[\u63A5\u7BA1] Siri \u5BF9\u8BDD","    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u56DE\u7B54\uFF08\u9ED8\u8BA4\uFF09","    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"]},{name:"EnableCompose",value:"1",options:Tt,desc:["[\u63A5\u7BA1] \u5199\u4F5C\u5DE5\u5177\u91CC\u7684\u300C\u64B0\u5199\u300D","    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u6765\u5199\uFF08\u9ED8\u8BA4\uFF09","    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"]},{name:"EnableVision",value:"1",options:Tt,desc:["[\u63A5\u7BA1] \u89C6\u89C9\u667A\u80FD\uFF08\u76F8\u673A\u8BC6\u56FE\uFF09","    \u251C 1: \u7528\u4F60\u7684\u6A21\u578B\u8BC6\u56FE\uFF08\u9ED8\u8BA4\uFF09\uFF0C\u6A21\u578B\u5FC5\u987B\u80FD\u8BC6\u56FE","    \u2514 0: \u539F\u6837\u4EA4\u7ED9\u5343\u95EE"]},{name:"EnableAccount",value:"1",options:Tt,desc:["[\u63A5\u7BA1] \u8BBE\u7F6E\u9875\u91CC\u7684\u8D26\u53F7\u540D","    \u251C 1: \u663E\u793A\u300C\u6A21\u578B\u540D \xB7 \u4F59\u989D\u300D\uFF08\u9ED8\u8BA4\uFF09","    \u2514 0: \u663E\u793A\u5343\u95EE\u539F\u6765\u7684\u8D26\u53F7"]},{name:"LogLevel",value:"WARN",options:["OFF","ERROR","WARN","INFO","DEBUG","ALL"],desc:["[\u8C03\u8BD5] \u65E5\u5FD7\u7B49\u7EA7","    \u251C OFF: \u5173\u95ED","    \u251C ERROR: \u53EA\u8BB0\u5F55\u9519\u8BEF","    \u251C WARN: \u8B66\u544A\u53CA\u4EE5\u4E0A\uFF08\u9ED8\u8BA4\uFF09","    \u251C INFO: \u4FE1\u606F\u53CA\u4EE5\u4E0A","    \u251C DEBUG: \u8C03\u8BD5","    \u2514 ALL: \u5168\u90E8"]}];var Zr=(e,t,o=Date.now())=>Math.floor((e+t*1e3-o)/1e3);var $r=jr*Gr*3/4,_r=e=>(Math.ceil(e/1e5)/10).toFixed(1);function Cs(e,t){let o={"Content-Type":"application/json",Accept:"application/json","User-Agent":e.userAgent||ie};return xt(e.baseURL)?{url:`${xr}/models/${encodeURIComponent(e.model.replace(/^models\//,""))}:generateContent`,headers:Rt({...o,...e.key&&{"x-goog-api-key":e.key}},e.headers),body:JSON.stringify({contents:[{role:"user",parts:[{text:t}]}],generationConfig:{responseModalities:["IMAGE"]}})}:{url:ot(e.baseURL,"/images/generations"),headers:Rt({...o,...e.key&&{Authorization:`Bearer ${e.key}`}},e.headers),body:JSON.stringify({model:e.model,prompt:t,...e.extra})}}function Ms(e){let t=e.candidates?.[0],o=t?.content?.parts??[];for(let i of o){let p=i.inlineData??i.inline_data;if(!i.thought&&p?.data)return{b64:p.data}}let n=e.promptFeedback?.blockReason;if(n)throw new v(`\u4E0A\u6E38\u62E6\u622A\u4E86\u8FD9\u4E2A\u63CF\u8FF0\uFF08${n}\uFF09\uFF0C\u6362\u4E2A\u8BF4\u6CD5\u518D\u8BD5\u3002`);let a=o.filter(i=>!i.thought&&typeof i.text=="string").map(i=>i.text).join(" ").replace(/\s+/g," ").trim().slice(0,120),l=t?.finishReason;throw l&&l!=="STOP"?new v(`\u4E0A\u6E38\u6CA1\u6709\u51FA\u56FE\uFF08${l}\uFF09${a?`\uFF1A${a}`:"\u3002"}`):new v(a?`\u4E0A\u6E38\u53EA\u56DE\u4E86\u6587\u5B57\uFF0C\u6CA1\u6709\u51FA\u56FE\uFF1A${a}`:"\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u3002")}function Ns(e,t,o){if(e<200||e>=300)throw new v(`\u4E0A\u6E38\u8FD4\u56DE ${e}\uFF1A${$(t)}`,e);let n;try{n=JSON.parse(t)}catch{throw rt(e,t,o)}if(n.error)throw new v(`\u4E0A\u6E38\u62A5\u9519\uFF1A${$(JSON.stringify(n))}`);if(Array.isArray(n.candidates)||n.promptFeedback)return Ms(n);let a=n.data?.[0]??n.images?.[0];if(a?.b64_json||a?.b64)return{b64:a.b64_json??a.b64};if(typeof a?.url=="string")return{url:a.url};throw new v("\u4E0A\u6E38\u6CA1\u6709\u8FD4\u56DE\u56FE\u7247\u3002")}async function Fs(e,{timeout:t,policy:o}){let n;try{n=await It({url:e,method:"GET",headers:{Accept:"image/*","User-Agent":ie},timeout:t,"binary-mode":!0,...o&&{policy:o}})}catch(l){throw new v(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1A${j(l)}`)}if(n.status<200||n.status>=300)throw new v(`\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1AHTTP ${n.status}`,n.status);let a=n.bodyBytes??n.body;if(!ArrayBuffer.isView(a))throw new v("\u4E0B\u8F7D\u56FE\u7247\u5931\u8D25\uFF1A\u62FF\u5230\u7684\u4E0D\u662F\u56FE\u7247\u6570\u636E\u3002");return new Uint8Array(a.buffer,a.byteOffset,a.byteLength)}async function en(e,t,{timeout:o,policy:n}){let a=Date.now(),l=Cs(e,t),i;try{i=await It({...l,method:"POST",timeout:o,...n&&{policy:n}})}catch(R){throw new v(`\u8FDE\u4E0D\u4E0A\u753B\u56FE\u670D\u52A1\uFF1A${j(R)}`)}let p=Ns(i.status,typeof i.body=="string"?i.body:"",H(i.headers,"content-type")),f=Math.max(1,Zr(a,o)),b=p.b64?Po(p.b64):await Fs(p.url,{timeout:f,policy:n});if(b.length===0)throw new v("\u4E0A\u6E38\u8FD4\u56DE\u7684\u56FE\u7247\u662F\u7A7A\u7684\u3002");return b}function tn(e){if(e.length>$r)throw new v(`\u56FE\u7247\u592A\u5927\uFF08${_r(e.length)} MB\uFF09\uFF0C\u8D85\u8FC7\u4E86\u672C\u5730\u80FD\u5B58\u7684 ${_r($r)} MB\u3002\u8BF7\u6362\u66F4\u5C0F\u7684\u5C3A\u5BF8\uFF0C\u6216\u8BA9\u7ED8\u56FE\u670D\u52A1\u8FD4\u56DE JPEG\u3002`);let t=Wr(e);if(!t.known)throw new v("\u4E0A\u6E38\u8FD4\u56DE\u7684\u56FE\u7247\u683C\u5F0F\u4E0D\u652F\u6301\uFF08\u53EA\u652F\u6301 PNG\u3001JPEG\u3001WebP\uFF09\u3002");return t}var Ls=500,Bs=/embed|rerank|tts|transcribe|whisper|moderation|dall-e|gpt-image|imagen|nano-banana|gemini-[a-z0-9.-]*-image|stable-diffusion|sdxl|flux|seedream|seedance|kling|cogview|recraft|grok-imagine/i,Ro=e=>!Bs.test(e);function Ds(e){let t=Dr(e.baseURL);return{url:e.format==="anthropic"?`${t}/models?limit=1000`:`${t}/models`,headers:vo(e)}}function Us(e,t,o){if(e<200||e>=300)throw new v(`\u4E0A\u6E38\u8FD4\u56DE ${e}\uFF1A${$(t)}`,e);let n;try{n=JSON.parse(t)}catch{throw rt(e,t,o)}if(n?.error)throw new v(`\u4E0A\u6E38\u62A5\u9519\uFF1A${$(JSON.stringify(n))}`);let a=Array.isArray(n)?n:n?.data??n?.models,l=(Array.isArray(a)?a:[]).map(i=>typeof i=="string"?i:i?.id??i?.name).filter(i=>typeof i=="string"&&i!=="").map(i=>i.replace(/^models\//,""));return[...new Set(l)].sort().slice(0,Ls)}async function on(e,{timeout:t=15}={}){if(e.format==="azure")throw new v("Azure OpenAI \u6CA1\u6CD5\u5217\u51FA\u90E8\u7F72\uFF0C\u8BF7\u76F4\u63A5\u586B\u90E8\u7F72\u540D\u79F0\u3002");let{url:o,headers:n}=Ds(e),a;try{a=await J({url:o,method:"GET",headers:n,timeout:t,...e.policy&&{policy:e.policy}})}catch(l){throw new v(`\u8FDE\u4E0D\u4E0A\u6A21\u578B\u670D\u52A1\uFF1A${j(l)}`)}return Us(a.status,typeof a.body=="string"?a.body:"",H(a.headers,"content-type"))}var zs="\u53EA\u56DE\u590D\uFF1Apong";async function Oo(e,{text:t=zs,timeout:o=e.timeout}={}){let n=Date.now(),a={provider:e.provider,model:e.model};try{let l=await Ur(e,[{role:"user",parts:[{type:"text",text:t}]}],{timeout:o});return{...a,ok:!0,ms:Date.now()-n,reply:l.text.trim()}}catch(l){return{...a,ok:!1,ms:Date.now()-n,error:T(l)}}}var rn=e=>eo("MM-dd HH:mm",e),nn=e=>`${(e/1e3).toFixed(1)} \u79D2`,Gs=" \xB7 ";var js=(e,t)=>[e.ok?"\u6210\u529F":"\u5931\u8D25",rn(e.t),nn(e.ms),...e.ok?t:[e.error?T(e.error):"\u672A\u77E5\u539F\u56E0"]].join(Gs);var an=e=>js(e,[]);var sn=e=>({when:rn(e.t),feature:e.feature??"chat",pass:e.pass===!0,ok:e.ok===!0,kind:e.kind??"text",seconds:typeof e.ms=="number"?nn(e.ms):"",chars:e.chars??0,label:e.label??"",model:e.model??"",error:e.error?T(e.error):""});var _={key:400,model:200,url:300,prompt:8e3,line:200,name:30},ln=["OFF","ERROR","WARN","INFO","DEBUG","ALL"],Qs=/[\u0000-\u001f\u007f]/,I=e=>({value:e}),S=e=>({error:e});function me(e,t,o){let n=e.trim();return Qs.test(n)?S(`${t}\u91CC\u4E0D\u80FD\u6709\u6362\u884C\u6216\u7279\u6B8A\u5B57\u7B26\u3002`):n.length>o?S(`${t}\u592A\u957F\u4E86\uFF0C\u6700\u591A ${o} \u4E2A\u5B57\u3002`):I(n)}var pn=e=>t=>{let o=me(t,e,_.key);if(o.error)return o;let n=o.value.replace(/^Bearer\s+/i,"");return/^[\x21-\x7e]*$/.test(n)?I(n):S(`${e}\u91CC\u6709\u7A7A\u683C\u6216\u4E2D\u6587\uFF0C\u8BF7\u68C0\u67E5\u662F\u4E0D\u662F\u591A\u590D\u5236\u4E86\u5185\u5BB9\u3002`)},To=e=>t=>{let o=me(t,e,_.model);return o.error||!/\s/.test(o.value)?o:S(`${e}\u91CC\u4E0D\u80FD\u6709\u7A7A\u683C\u3002`)},cn=(e,t,o)=>n=>{let a=n.trim();if(!a)return I("");let l=/^\d{1,9}$/.test(a)?Number(a):Number.NaN;return l>=t&&l<=o?I(String(l)):S(`${e}\u8981\u586B ${t} \u5230 ${o} \u4E4B\u95F4\u7684\u6574\u6570\uFF0C\u6216\u8005\u7559\u7A7A\u3002`)},Vs=["1","true","on","yes","\u5F00","\u6253\u5F00","\u5F00\u542F","\u542F\u7528"],qs=["0","false","off","no","\u5173","\u5173\u95ED","\u7981\u7528"],Hs=e=>{let t=e.trim().toLowerCase();return Vs.includes(t)?I("1"):qs.includes(t)?I("0"):S("\u5F00\u5173\u53EA\u80FD\u586B 1\uFF08\u6253\u5F00\uFF09\u6216 0\uFF08\u5173\u95ED\uFF09\u3002")},ee={Provider:()=>I("gemini"),RelayURL:e=>{let t=me(e,"\u4E2D\u8F6C\u5730\u5740",_.url);if(t.error||!t.value)return t;let o=de(t.value);return o&&!/\s/.test(o)?I(o):S("\u4E2D\u8F6C\u5730\u5740\u8981\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002")},RelayFormat:e=>{let t=e.trim().toLowerCase();return t?["openai","anthropic","claude"].includes(t)?I(t==="openai"?"openai":"anthropic"):S("\u63A5\u53E3\u683C\u5F0F\u53EA\u80FD\u9009 OpenAI \u6216 Claude\u3002"):I("")},ImageProvider:e=>e.trim()?I("gemini"):I(""),CustomIds:e=>{let t=e.split(",").map(a=>a.trim().toLowerCase()).filter(Boolean),o=t.find(a=>!wr(a));if(o)return S(`\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u7684\u7F16\u53F7\u4E0D\u5BF9\uFF1A${o}`);let n=[...new Set(t)];return n.length>Be?S(`\u6700\u591A\u6DFB\u52A0 ${Be} \u4E2A\u81EA\u5B9A\u4E49\u670D\u52A1\u5546\u3002`):I(n.join(","))},ImageModel:To("\u7ED8\u56FE\u7684\u6A21\u578B\u540D\u79F0"),SystemPrompt:e=>{let t=e.replace(/\r\n?/g,`
`).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g,"").trim();return t.length>_.prompt?S(`\u7CFB\u7EDF\u63D0\u793A\u8BCD\u592A\u957F\u4E86\uFF0C\u6700\u591A ${_.prompt} \u4E2A\u5B57\u3002`):I(t)},MaxTokens:cn("\u56DE\u7B54\u957F\u5EA6\u4E0A\u9650",1,1e6),Timeout:cn("\u6700\u591A\u7B49\u5F85\u7684\u79D2\u6570",ue.min,ue.max),Policy:e=>me(e,"\u8BF7\u6C42\u7B56\u7565",_.line),AccountText:e=>me(e,"\u8D26\u53F7\u540D\u683C\u5F0F",_.line),LogLevel:e=>{let t=e.trim().toUpperCase();return!t||ln.includes(t)?I(t):S(`\u65E5\u5FD7\u7B49\u7EA7\u53EA\u80FD\u9009\uFF1A${ln.join("\u3001")}\u3002`)}};ee.ComposePrompt=e=>{let t=ee.SystemPrompt(e);return t.error?S(t.error.replace("\u7CFB\u7EDF\u63D0\u793A\u8BCD","\u521B\u4F5C\u63D0\u793A\u8BCD")):t};ee.VisionPrompt=e=>{let t=ee.SystemPrompt(e);return t.error?S(t.error.replace("\u7CFB\u7EDF\u63D0\u793A\u8BCD","\u89C6\u89C9\u667A\u80FD\u63D0\u793A\u8BCD")):t};for(let{arg:e}of nt)ee[e]=Hs;for(let{arg:e,label:t}of Object.values(M))ee[`${e}Key`]=pn(`${t} \u7684\u5BC6\u94A5`),ee[`${e}Model`]=To(`${t} \u7684\u6A21\u578B\u540D\u79F0`);var Ys={Name:e=>me(e,"\u670D\u52A1\u5546\u540D\u79F0",_.name),Format:e=>{let t=e.trim().toLowerCase();return!t||De.some(o=>o.id===t)?I(t):S(`\u63A5\u53E3\u683C\u5F0F\u53EA\u80FD\u9009\uFF1A${De.map(o=>o.label).join("\u3001")}\u3002`)},URL:e=>{let t=me(e,"\u670D\u52A1\u5546\u5730\u5740",_.url);return t.error||!t.value||At(t.value)?t:S("\u670D\u52A1\u5546\u5730\u5740\u8981\u4EE5 https:// \u5F00\u5934\uFF08\u672C\u673A\u6216\u5C40\u57DF\u7F51\u53EF\u4EE5\u7528 http://\uFF09\u3002")},Key:pn("\u670D\u52A1\u5546\u7684\u5BC6\u94A5"),Model:To("\u6A21\u578B\u540D\u79F0"),Vision:e=>{let t=e.trim().toLowerCase();return!t||po.includes(t)?I(t):S("\u8BC6\u56FE\u80FD\u529B\u53EA\u80FD\u9009\uFF1A\u81EA\u52A8\u3001\u80FD\u8BC6\u56FE\u3001\u4E0D\u80FD\u8BC6\u56FE\u3002")},UserAgent:e=>{let t=me(e,"User-Agent",_.line);return t.error||/^[\x20-\x7e]*$/.test(t.value)?t:S("User-Agent \u53EA\u80FD\u662F\u82F1\u6587\u548C\u7B26\u53F7\u3002")},Headers:e=>{let t=lo(e);return t.ok?I(e.replace(/\r\n?/g,`
`).trim()):S(t.error)},Body:e=>{let t=co(e);return t.ok?I(e.trim()):S(t.error)},TokensField:e=>{let t=e.trim();return!t||uo.includes(t)?I(t):S("\u56DE\u7B54\u957F\u5EA6\u5B57\u6BB5\u53EA\u80FD\u9009 max_tokens \u6216 max_completion_tokens\u3002")}};function dn(e){if(Object.hasOwn(ee,e))return ee[e];let t=Ze(e);return t?Ys[t.field]:void 0}var jc=Object.freeze(Object.keys(ee)),un=e=>dn(e)!==void 0;function Co(e){let t={},o=[];if(!e||typeof e!="object"||Array.isArray(e))return{values:t,errors:[{name:"",error:"\u63D0\u4EA4\u7684\u5185\u5BB9\u683C\u5F0F\u4E0D\u5BF9\u3002"}]};for(let[n,a]of Object.entries(e)){let l=dn(n);if(!l)o.push({name:n,error:`\u4E0D\u8BA4\u8BC6\u7684\u8BBE\u7F6E\u9879\uFF1A${n}`});else if(typeof a!="string"&&typeof a!="number")o.push({name:n,error:"\u586B\u7684\u5185\u5BB9\u4E0D\u662F\u6587\u5B57\u3002"});else{let i=l(String(a));i.error?o.push({name:n,error:i.error}):t[n]=i.value}}return{values:t,errors:o}}var Mt={test:50,models:15,draw:55,balance:8},Ks="a baby penguin on an ice floe, flat illustration",Ws="1.6.2",te=class extends Error{constructor(t,o=400){super(t),this.name="ApiError",this.status=o}},Ge=e=>T(e.replace(/\uff08[A-Za-z]+\uff09/g,"")),cp=Object.fromEntries(Io.map(({name:e,value:t})=>[e,t])),Xs=new Set(Object.values(M).map(({arg:e})=>`${e}Key`)),Js=()=>Object.entries(M).map(([e,{label:t,arg:o,model:n,image:a}])=>({id:e,label:t,arg:o,model:n,relay:e==="relay",balance:Ue({provider:e}),image:a?{model:a.model}:null}));function Zs(e,t){return{ok:e.ok,...e.ok?{}:{error:Ge(e.error)},label:e.label,model:e.model,image:t===null?null:t.ok?{ok:!0,label:t.label,model:t.model}:{ok:!1,error:Ge(t.error)}}}function Ct(){let e=fe(),t=we(e),o=Jr(e),n=ke(),a={},l={};for(let{name:y,value:oe}of Io)if(Xs.has(y)){let k=(e[y]??"").replace(/^Bearer\s+/i,"");l[y]=k?{hint:k.length>12?St(k):""}:null}else a[y]=e[y]??oe;a.Provider="gemini",a.ImageProvider=e.ImageProvider?"gemini":"";let i=String(a.RelayFormat??"").toLowerCase();a.RelayFormat=i==="claude"?"anthropic":i||"openai";for(let y of o)a[y.arg]=y.enabled?"1":"0";let p=$e(e.CustomIds);a.CustomIds=p.join(",");for(let y of p)for(let oe of yt){let k=ve(y,oe);if(oe==="Key"){let K=(e[k]??"").replace(/^Bearer\s+/i,"");l[k]=K?{hint:K.length>12?St(K):""}:null}else a[k]=e[k]??""}let f=t.ok?Yr(t):void 0,b=n.test?.provider===t.provider&&n.test?.model===t.model?n.test:null,R=Array.isArray(n.history)?n.history:[],g=R.filter(y=>y.ok===!0&&typeof y.ms=="number"),z=(n.ok??0)+(n.fail??0),d={ok:n.ok??0,fail:n.fail??0,passed:n.passed??0,total:z,rate:z?Math.round((n.ok??0)/z*100):null,average:g.length?`${(g.reduce((y,oe)=>y+oe.ms,0)/g.length/1e3).toFixed(1)} \u79D2`:""};return{ok:!0,version:Ws,values:a,secrets:l,saved:Object.keys(tt()),providers:Js().filter(y=>y.id==="gemini"),builtin:{plain:kt(!1),draw:kt(!0),compose:bt,vision:wt},limits:{timeout:ue,custom:Be},defaults:{userAgent:ie},formats:De,customFields:yt,templates:[],features:o,stats:d,history:R.map(sn),config:Zs(t,Et(e)),status:{test:b?an(b):"",testOk:b?b.ok:null,balance:f??null,balanceSupported:t.ok&&Ue(t),accountName:So(t,f)}}}function No(e){let{values:t,errors:o}=Co(e??{});if(o.length>0)throw new te(o.map(n=>n.error).join(`
`));return{...fe(),...t}}function $s(e){let t={},o=Y(e.Provider||ye),n=o&&Z(o);n?e[ve(n,"Model")]||(t[ve(n,"Model")]="-"):o&&!M[o].model&&!e[`${M[o].arg}Model`]&&(t[`${M[o].arg}Model`]="-");let a=Y(e.ImageProvider??""),l=a&&!Z(a)?M[a].image?.model:"";return a&&!l&&!e.ImageModel&&(t.ImageModel="-"),{...e,...t}}function _s({set:e={},remove:t=[]}){let{values:o,errors:n}=Co(e);if(n.length>0)throw new te(n.map(a=>a.error).join(`
`));if(!Array.isArray(t)||t.some(a=>!un(a)))throw new te("\u8981\u6062\u590D\u7684\u8BBE\u7F6E\u9879\u4E0D\u5BF9\u3002");return Tr({set:o,remove:t}),Ct()}async function ei({values:e,prompt:t}){let o=we(No(e));if(!o.ok)return{ok:!1,error:Ge(o.error)};let n=typeof t=="string"?t.trim().slice(0,2e3):"",{reply:a,...l}=await Oo(o,{...n&&{text:n},timeout:Math.min(o.timeout,Mt.test)});return wo(l),{ok:l.ok,label:o.label,model:o.model,ms:l.ms,...l.ok?{reply:a}:{error:T(l.error)}}}async function ti({values:e,target:t}){let o=$s(No(e)),n;if(t==="image"){let a=Et(o);if(!a)return{ok:!1,error:"\u8FD8\u6CA1\u6709\u9009\u7ED8\u56FE\u7684\u670D\u52A1\u5546\u3002"};if(!a.ok)return{ok:!1,error:Ge(a.error)};n={...a,format:"openai",...o.Policy&&{policy:o.Policy}}}else if(n=we(o),!n.ok)return{ok:!1,error:Ge(n.error)};try{let a=await on(n,{timeout:Mt.models});return t==="image"?{ok:!0,models:a,hidden:[]}:{ok:!0,models:a.filter(Ro),hidden:a.filter(l=>!Ro(l))}}catch(a){return{ok:!1,error:T(j(a))}}}async function oi({values:e,prompt:t}){let o=No(e),n=Et(o);if(!n)return{ok:!1,error:"\u8FD8\u6CA1\u6709\u9009\u7ED8\u56FE\u7684\u670D\u52A1\u5546\u3002"};if(!n.ok)return{ok:!1,error:Ge(n.error)};let a=(typeof t=="string"?t.trim().slice(0,2e3):"")||Ks,l=Date.now(),i={label:n.label,model:n.model};try{let p=await en(n,a,{timeout:Mt.draw,...o.Policy&&{policy:o.Policy}}),f=tn(p);return{ok:!0,...i,ms:Date.now()-l,mime:f.mime,width:f.width,height:f.height,size:p.length,b64:ko(p)}}catch(p){return{ok:!1,...i,ms:Date.now()-l,error:T(j(p))}}}async function ri(){let e=we(fe());if(!e.ok||!Ue(e))return{ok:!0,balance:null};let t=await Ot(e,{force:!0,timeout:Mt.balance});return{ok:!0,balance:t??null,accountName:So(e,t)}}var Mo={state:()=>Ct(),save:_s,test:ei,models:ti,draw:oi,balance:ri,reset:()=>(Cr({keepCustom:!0}),Ct()),"clear-stats":()=>(Qr(),Ct())},pp=Object.freeze(Object.keys(Mo));async function fn(e,t){let o=Object.hasOwn(Mo,e)?Mo[e]:void 0;if(!o)throw new te("\u6CA1\u6709\u8FD9\u4E2A\u64CD\u4F5C\u3002",404);let n={};if(t){try{n=JSON.parse(t)}catch{throw new te("\u63D0\u4EA4\u7684\u5185\u5BB9\u4E0D\u662F JSON\u3002")}if(!n||typeof n!="object"||Array.isArray(n))throw new te("\u63D0\u4EA4\u7684\u5185\u5BB9\u683C\u5F0F\u4E0D\u5BF9\u3002")}return o(n)}var at="SiriLLMPanelToken",ni=7200*1e3;function Fo(e=16,t=globalThis.crypto){let o=new Uint8Array(e);if(typeof t?.getRandomValues=="function")t.getRandomValues(o);else for(let n=0;n<e;n++)o[n]=Math.floor(Math.random()*256);return Array.from(o,n=>n.toString(16).padStart(2,"0")).join("")}function ai(e,t){if(e.length!==t.length)return!1;let o=0;for(let n=0;n<e.length;n++)o|=e.charCodeAt(n)^t.charCodeAt(n);return o===0}var mn=(e,t)=>!!(e&&typeof e=="object"&&typeof e.token=="string"&&e.token&&typeof e.t=="number"&&t-e.t>=0&&t-e.t<ni);function gn(e=Date.now()){let t=O.getItem(at,null);if(mn(t,e))return O.setItem(at,{token:t.token,t:e}),t.token;let o=Fo();return O.setItem(at,{token:o,t:e}),o}function Lo(e,t=Date.now()){let o=O.getItem(at,null);return typeof e!="string"||!mn(o,t)||!ai(e,o.token)?!1:(O.setItem(at,{token:o.token,t}),!0)}function hn(e){
"use strict";
const SVG_NS="http://www.w3.org/2000/svg";
const root=document.getElementById("app");
const layer=document.getElementById("layer");
const appName=e.app||"Shadowrocket";
const runtimeMeta={
  Surge:{name:"模块默认设置",reset:"恢复为 Surge 模块默认参数"},
  Loon:{name:"插件默认设置",reset:"恢复为 Loon 插件默认参数"},
  Stash:{name:"覆写默认设置",reset:"恢复为 Stash 覆写默认参数"},
  Shadowrocket:{name:"默认设置",reset:"恢复为内置默认参数"}
}[appName]||{name:"默认设置",reset:"恢复为内置默认参数"};

let state=null,draft={},saving=!1,toastTimer=0;
const ui={
  page:"home",
  testText:"",
  testResult:null,
  testBusy:!1,
  drawText:"",
  drawResult:null,
  drawBusy:!1,
  sheet:null
};

const DOM_PROPS=new Set(["value","disabled","selected"]);
const h=(tag,props,...children)=>{
  const el=document.createElement(tag);
  for(const [k,v] of Object.entries(props||{})){
    if(v==null||v===!1)continue;
    if(k==="class")el.className=v;
    else if(k.startsWith("on"))el.addEventListener(k.slice(2),v);
    else if(DOM_PROPS.has(k))el[k]=v;
    else el.setAttribute(k,v===!0?"":String(v));
  }
  el.append(...children.flat(Infinity).filter(x=>x!=null&&x!==!1));
  return el;
};

const svgEl=(tag,attrs,...children)=>{
  const el=document.createElementNS(SVG_NS,tag);
  for(const [k,v] of Object.entries(attrs||{}))el.setAttribute(k,String(v));
  el.append(...children);
  return el;
};

// Minimalist, optically unified Apple SF Symbols-style icons (24x24 grid)
const ICONS={
  // 3 Clean Bottom Tab Icons
  tab_home:[
    ["path",{fill:"currentColor",stroke:"none",d:"M10.4 3.1c.38 4.25 2.75 6.62 7 7-4.25.38-6.62 2.75-7 7-.38-4.25-2.75-6.62-7-7 4.25-.38 6.62-2.75 7-7Z"}],
    ["path",{fill:"currentColor",stroke:"none",d:"M18.3 2.6c.2 1.72 1.18 2.7 2.9 2.9-1.72.2-2.7 1.18-2.9 2.9-.2-1.72-1.18-2.7-2.9-2.9 1.72-.2 2.7-1.18 2.9-2.9Z"}]
  ],
  tab_model:[
    ["path",{fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round",d:"M4.5 7h4m4.6 0h6.4M4.5 12h9m4.6 0h1.4M4.5 17h2m4.6 0h8.4"}],
    ["circle",{cx:10.8,cy:7,r:2.25,fill:"currentColor",stroke:"none"}],
    ["circle",{cx:15.8,cy:12,r:2.25,fill:"currentColor",stroke:"none"}],
    ["circle",{cx:8.8,cy:17,r:2.25,fill:"currentColor",stroke:"none"}]
  ],
  tab_general:[
    ["path",{"fill-rule":"evenodd",fill:"currentColor",stroke:"none",d:"M10.45 2.55a1.65 1.65 0 0 1 3.1 0l.26 1.04a1.65 1.65 0 0 0 2.24 1.1l.98-.43a1.65 1.65 0 0 1 2.2 2.2l-.43.98a1.65 1.65 0 0 0 1.1 2.24l1.04.26a1.65 1.65 0 0 1 0 3.1l-1.04.26a1.65 1.65 0 0 0-1.1 2.24l.43.98a1.65 1.65 0 0 1-2.2 2.2l-.98-.43a1.65 1.65 0 0 0-2.24 1.1l-.26 1.04a1.65 1.65 0 0 1-3.1 0l-.26-1.04a1.65 1.65 0 0 0-2.24-1.1l-.98.43a1.65 1.65 0 0 1-2.2-2.2l.43-.98a1.65 1.65 0 0 0-1.1-2.24l-1.04-.26a1.65 1.65 0 0 1 0-3.1l1.04-.26a1.65 1.65 0 0 0 1.1-2.24l-.43-.98a1.65 1.65 0 0 1 2.2-2.2l.98.43a1.65 1.65 0 0 0 2.24-1.1l.26-1.04ZM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z"}]
  ],
  chevron:[["polyline",{points:"9 6 15 12 9 18","stroke-width":2.25}]],
  chevrons:[
    ["polyline",{points:"7.5 9.2 12 4.7 16.5 9.2","stroke-width":2.1}],
    ["polyline",{points:"7.5 14.8 12 19.3 16.5 14.8","stroke-width":2.1}]
  ],
  search:[
    ["circle",{cx:10.5,cy:10.5,r:6.2,"stroke-width":2}],
    ["line",{x1:15.3,y1:15.3,x2:20.2,y2:20.2,"stroke-width":2}]
  ],
  check:[["polyline",{points:"4.5 12.6 9.5 17.6 19.5 6.8","stroke-width":2.4}]],
  alert:[
    ["path",{d:"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}],
    ["path",{d:"M12 9v4M12 17h.01"}]
  ]
};

const icon=(name,size=20)=>svgEl("svg",{
  viewBox:"0 0 24 24",width:size,height:size,fill:"none",stroke:"currentColor",
  "stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round",
  "aria-hidden":"true",class:"ic"
},...(ICONS[name]||[]).map(([t,a])=>svgEl(t,a)));

// Unified vector SVG icons from <link>/<meta> (infinite Retina sharpness, exact user icon designs)
const qAttr=(s,a)=>document.querySelector?.(s)?.getAttribute(a)||"";
const logoData=(()=>{
  const light=qAttr('link[rel="icon"][media*="light"]',"href")||qAttr('link[rel="icon"]',"href");
  const dark=qAttr('link[rel="icon"][media*="dark"]',"href")||light;
  return light?{light,dark}:null;
})();
const metaIcon=name=>{
  const light=qAttr(`meta[name="ai-icon-${name}-light"]`,"content")||qAttr(`meta[name="ai-icon-${name}"]`,"content");
  const dark=qAttr(`meta[name="ai-icon-${name}-dark"]`,"content")||light;
  return light?{light,dark}:null;
};
const pic=(src,cls)=>h("picture",{class:cls},
  h("source",{media:"(prefers-color-scheme: dark)",srcset:src.dark}),
  h("img",{src:src.light,alt:""})
);

const ICON_MAP={eye:metaIcon("eye"),pen:metaIcon("pen"),message:logoData,user:metaIcon("user")};
const GEMINI_ICON=metaIcon("gemini")||logoData;
const featureIconKey={chat:"message",compose:"pen",vision:"eye",account:"user"};

const brandLogo=()=>logoData?pic(logoData,"logo"):h("span",{class:"logo"},icon("tab_home",20));
const geminiEmblem=()=>h("span",{class:"chip ai-icon","aria-hidden":"true"},
  GEMINI_ICON?pic(GEMINI_ICON,"ai-pic"):icon("tab_home",28)
);
const featureChip=key=>{
  const src=ICON_MAP[key];
  return h("span",{class:"chip feat-icon","aria-hidden":"true"},
    src?pic(src,"ai-pic"):icon("tab_home",17)
  );
};

const FEATURES_ZH={
  vision:{name:"视觉智能",on:"Gemini 识别相机画面",off:"直通千问"},
  compose:{name:"写作工具",on:"Gemini 撰写正文与建议",off:"直通千问"},
  chat:{name:"Siri 对话",on:"Gemini 回答问答与画图",off:"直通千问"},
  account:{name:"账号显示",on:"在设置中显示模型名称",off:"显示原千问账号"}
};
const localizeFeature=f=>FEATURES_ZH[f.id]?{...f,...FEATURES_ZH[f.id]}:f;
const featureName=id=>FEATURES_ZH[id]?.name||id;
const formatSec=ms=>(ms/1e3).toFixed(1)+" 秒";

const api=async(action,body)=>{
  try{
    const res=await fetch("api/"+action,{
      method:"POST",credentials:"omit",cache:"no-store",
      headers:{"Content-Type":"application/json","X-Siri-Token":e.token},
      body:JSON.stringify(body||{})
    });
    const data=await res.json().catch(()=>({ok:!1,error:"服务器返回了无效响应。"}));
    if(res.status===401){showExpired();return{ok:!1,error:data.error||"链接已过期。"};}
    return data;
  }catch{
    return{ok:!1,error:`无法连接到 ${appName}，请确认 ${appName} 正在运行。`};
  }
};

const savedVal=k=>state.values[k]??"";
const val=k=>Object.hasOwn(draft,k)?draft[k]:savedVal(k);
const isSecret=k=>Object.hasOwn(state.secrets,k);
const setVal=(k,v)=>{
  if(isSecret(k)?v==="":v===savedVal(k))delete draft[k];
  else draft[k]=v;
  updateSaveBar();
};
const geminiProvider=()=>state.providers[0]||{id:"gemini",label:"Gemini",arg:"Gemini",model:"gemini-3.5-flash-lite",image:{model:"gemini-nano-banana-3"}};
const isFeatureOn=f=>val(f.arg)!=="0";
const isImageOn=()=>Boolean(val("ImageProvider"));

// Apple Settings UI Primitives
const labelEl=t=>h("span",{class:"label"},t);
const grow=(...c)=>h("div",{class:"grow"},...c);
const foot=t=>h("p",{class:"foot"},t);
const row=(...c)=>h("div",{class:"row"},...c);
const list=(items,cls)=>h("div",{class:"list"+(cls?" "+cls:"")},items.filter(Boolean));
const surface=(...c)=>h("div",{class:"surface"},...c.flat(Infinity).filter(Boolean));
const kvRow=(k,v,cls)=>row(labelEl(k),h("span",{class:"value"+(cls?" "+cls:"")},v));
const waitRow=t=>h("div",{class:"row wait"},h("span",{class:"spin"}),t);
const linkBtn=(t,fn)=>h("button",{type:"button",class:"link",onclick:fn},t);

const actionRow=({text,onclick,danger,disabled,busy,chevron,nav})=>h("button",{
  type:"button",
  class:"row action-cell"+(danger?" danger":"")+(nav?" nav":""),
  disabled:!!(disabled||busy),
  onclick
},busy?h("span",{class:"spin"}):null,h("span",{class:"action-text"},text),chevron?h("span",{class:"chev"},icon("chevron",14)):null);

const btn=({text,onclick,primary,danger,small,disabled,busy})=>h("button",{
  type:"button",
  class:"btn"+(primary?" primary":"")+(danger?" danger":"")+(small?" small":""),
  disabled:!!(disabled||busy),
  onclick
},busy?h("span",{class:"spin"}):null,text);

const section=({title,action},...children)=>{
  const items=children.flat(Infinity).filter(Boolean);
  const foots=items.filter(x=>x.className==="foot");
  const body=items.filter(x=>!foots.includes(x));
  const surfaces=body.some(x=>x.className?.split(" ").includes("surface"))?body:(body.length?[surface(...body)]:[]);
  return h("section",{class:"card"},
    title?h("div",{class:"card-head"},h("h2",{},title),action||null):null,
    ...surfaces,
    ...foots
  );
};

const textField=({title,name,placeholder,numeric,after})=>{
  const inp=h("input",{
    type:"text",value:val(name),placeholder,
    autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",
    inputmode:numeric?"numeric":null,enterkeyhint:"done",
    oninput:()=>setVal(name,inp.value)
  });
  return h("div",{class:"row field-row"},h("span",{class:"label",onclick:()=>inp.focus()},title),inp,after);
};

const secretField=(title,keyName,after)=>{
  const sec=state.secrets[keyName];
  const clearing=Object.hasOwn(draft,keyName)&&draft[keyName]==="";
  let ph="必填";
  if(sec)ph=sec.hint?`已设置（${sec.hint}）`:"已配置";
  if(clearing)ph="保存后清除";
  const inp=h("input",{
    type:"text",class:"secret",
    value:Object.hasOwn(draft,keyName)?draft[keyName]:"",
    placeholder:ph,autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",enterkeyhint:"done",
    oninput:()=>setVal(keyName,inp.value)
  });
  return h("div",{class:"row field-row"},h("span",{class:"label",onclick:()=>inp.focus()},title),inp,after);
};

const selectRow=({title,name,options,fallback})=>{
  const cur=val(name)||fallback||"";
  const opts=options.some(o=>o.value===cur)?options:[...options,{value:cur,label:cur}];
  const sel=h("select",{"aria-label":title,onchange:()=>setVal(name,sel.value)},
    opts.map(o=>h("option",{value:o.value,selected:o.value===cur},o.label))
  );
  return h("div",{class:"row chevron"},
    labelEl(title),
    h("span",{class:"value"},opts.find(o=>o.value===cur)?.label||cur),
    h("span",{class:"picker-ic"},icon("chevrons",14)),
    sel
  );
};

// iOS 26 Liquid Glass Toggle Switch
const glassSwitch=(checked,ariaLabel,onchange)=>h("button",{
  type:"button",class:"switch",role:"switch",
  "aria-checked":checked?"true":"false","aria-label":ariaLabel,
  onclick:()=>onchange(!checked)
},h("span",{class:"knob"}));

// iOS 26 Liquid Glass Range Slider
const glassSliderRow=({title,name,min,max,step=5,unit="秒",fallback})=>{
  const raw=Number.parseInt(val(name),10);
  const num=Number.isFinite(raw)?Math.min(max,Math.max(min,raw)):fallback;
  const pct=((num-min)/(max-min))*100;
  const readout=h("span",{class:"slider-val"},`${num} ${unit}`);
  const inp=h("input",{
    type:"range",class:"glass-slider",
    min:String(min),max:String(max),step:String(step),value:String(num),
    "aria-label":title,
    style:`--pct:${pct}%`,
    oninput:()=>{
      const v=Number(inp.value);
      inp.style.setProperty("--pct",((v-min)/(max-min))*100+"%");
      readout.textContent=`${v} ${unit}`;
      setVal(name,String(v));
    }
  });
  return h("div",{class:"row block slider-row"},
    h("div",{class:"slider-head"},labelEl(title),readout),
    h("div",{class:"slider-wrap"},
      inp,
      h("div",{class:"slider-ticks"},h("span",{},`${min} ${unit}`),h("span",{},`${max} ${unit}`))
    )
  );
};

const segmented=(opts,active,onchange)=>h("div",{class:"segmented",role:"group"},
  opts.map(o=>h("button",{
    type:"button","aria-pressed":o.value===active?"true":"false",
    onclick:()=>onchange(o.value)
  },o.label))
);

const resultRow=({ok,meta,body,image})=>h("div",{class:"row block result "+(ok?"good":"bad")},
  h("div",{class:"meta"},meta),
  body?h("div",{class:"reply"},body):null,
  image?h("img",{src:image,alt:"生成的测试图片"}):null
);

const confirmDialog=(title,message,opts)=>new Promise(resolve=>{
  const {confirm="确定",danger=!1}=opts||{};
  const close=ok=>{mask.remove();resolve(ok);};
  const mask=h("div",{class:"mask center",onclick:ev=>{if(ev.target===mask)close(!1);}},
    h("div",{class:"dialog",role:"alertdialog","aria-label":title},
      h("div",{class:"dialog-body"},h("h3",{},title),h("p",{},message)),
      h("div",{class:"actions"},
        btn({text:"取消",onclick:()=>close(!1)}),
        btn({text:confirm,primary:!danger,danger,onclick:()=>close(!0)})
      )
    )
  );
  layer.append(mask);
});

const PROMPTS={
  SystemPrompt:{
    title:"Siri 对话",icon:"message",
    builtin:()=>isImageOn()?state.builtin.draw:state.builtin.plain,
    notes:"系统会自动附加设备当前的日期与时间。"
  },
  ComposePrompt:{
    title:"写作工具",icon:"pen",
    builtin:()=>state.builtin.compose,
    notes:"用于苹果写作工具的「撰写」功能，系统会自动附加输出格式要求与当前时间。"
  },
  VisionPrompt:{
    title:"视觉智能",icon:"eye",
    builtin:()=>state.builtin.vision,
    notes:"会与相机拍摄的照片一并发送给 Gemini 视觉模型，并附加当前时间。"
  }
};

// ===== TAB 1: 智能 (Home — Apple Settings style, zero bloat) =====
const renderHero=()=>{
  const {config:cfg}=state;
  const subText=cfg.ok
    ? `Google Gemini · 已就绪${cfg.image?.ok?" · 含图像生成":""}`
    : "Google Gemini · 未完成配置";
  return section({},
    surface(
      h("button",{type:"button",class:"hero click",onclick:()=>go("models")},
        geminiEmblem(),
        grow(
          h("p",{class:"big"},cfg.model||"选择 Gemini 模型"),
          h("p",{class:"eyebrow"},
            h("span",{class:"dot "+(cfg.ok?"good":"bad")}),
            subText
          )
        ),
        h("span",{class:"chev"},icon("chevron",14))
      ),
      cfg.ok?null:h("div",{class:"banner bad"},icon("alert",16),h("span",{},cfg.error||"请前往「模型」填写 Gemini API 密钥"))
    )
  );
};

const renderDirectFeatures=()=>section({title:"功能接管"},
  list(state.features.map(f=>{
    const item=localizeFeature(f);
    const on=isFeatureOn(item);
    return h("div",{class:"row feature-row"},
      featureChip(featureIconKey[item.id]||"message"),
      grow(
        labelEl(item.name),
        h("p",{class:"sub"},on?item.on:item.off)
      ),
      glassSwitch(on,item.name,next=>{
        setVal(item.arg,next?"1":"0");
        rerenderCard("features");
      })
    );
  }),"icon-list"),
  foot("开启的项目由 Gemini 接管，关闭则原样交由千问处理。")
);

const renderPromptNav=()=>section({title:"系统提示词"},
  list(Object.keys(PROMPTS).map(key=>{
    const m=PROMPTS[key];
    const isCustom=Boolean(val(key));
    return h("button",{type:"button",class:"row nav-row",onclick:()=>openPromptSheet(key)},
      featureChip(m.icon),
      grow(labelEl(m.title)),
      h("span",{class:"value"+(isCustom?" accent":"")},isCustom?"自定义":"内置"),
      h("span",{class:"chev"},icon("chevron",14))
    );
  }),"icon-list")
);

const renderCompactActivity=()=>{
  const {stats:s,history}=state;
  const items=history.slice(0,5);
  const summaryText=s.total
    ? `${s.total} 次 · 成功率 ${s.rate}%${s.average?" · "+s.average:""}`
    : (s.passed?`${s.passed} 次直通千问`:"暂无请求");
  const rows=[kvRow("请求统计",summaryText)];
  for(const r of items){
    const meta=r.pass?[r.when,"直通千问"]:[r.when,r.seconds,r.model].filter(Boolean);
    rows.push(h("div",{class:"row log"},
      featureChip(featureIconKey[r.feature]||"message"),
      grow(
        h("p",{class:"l1"},featureName(r.feature)+(r.kind==="image"?" · 图像":"")),
        h("p",{class:"l2"},meta.join(" · ")),
        r.error?h("p",{class:"err"},r.error):null
      ),
      h("span",{class:"log-status "+(r.pass?"muted":r.ok?"good":"bad")},r.pass?"直通":r.ok?"成功":"失败")
    ));
  }
  return section({
    title:"活动记录",
    action:(items.length||s.total||s.passed)?linkBtn("清空",clearStats):null
  },list(rows,items.length?"":""));
};

// ===== TAB 2: 模型 (Gemini Only — Clean & Direct) =====
const renderGeminiChat=()=>{
  const gm=geminiProvider();
  const hasKey=Boolean(state.secrets.GeminiKey&&!Object.hasOwn(draft,"GeminiKey"));
  const rows=[
    textField({
      title:"对话模型",name:"GeminiModel",placeholder:gm.model||"gemini-3.5-flash-lite",
      after:linkBtn("选择",()=>openModelPicker("chat"))
    }),
    secretField("API 密钥","GeminiKey",hasKey?h("button",{
      type:"button",class:"link danger",
      onclick:()=>{draft.GeminiKey="";updateSaveBar();rerenderCard("model");}
    },"清除"):null),
    actionRow({
      text:ui.testBusy?"正在测试连接…":"测试连接",
      busy:ui.testBusy,
      onclick:runTest
    })
  ];
  if(ui.testBusy)rows.push(waitRow("正在等待 Gemini 响应…"));
  else if(ui.testResult){
    const r=ui.testResult;
    const meta=[r.ok?"连接正常":"连接失败",r.ms===void 0?"":formatSec(r.ms),r.model||""].filter(Boolean).join(" · ");
    rows.push(resultRow({ok:r.ok,meta,body:r.ok?(r.reply||"（空回复）"):(r.error||"请求失败")}));
  }
  return section({title:"Gemini 对话"},
    list(rows),
    foot("在 Google AI Studio 创建 API 密钥填入上方；网页端订阅无法直接使用。")
  );
};

const renderGeminiImage=()=>{
  const gm=geminiProvider();
  const enabled=isImageOn();
  const rows=[
    h("div",{class:"row"},
      grow(labelEl("启用 Gemini 图像生成")),
      glassSwitch(enabled,"启用 Gemini 图像生成",on=>{
        setVal("ImageProvider",on?"gemini":"");
        rerenderCard("image");
      })
    )
  ];
  if(enabled){
    rows.push(
      textField({
        title:"图像模型",name:"ImageModel",placeholder:gm.image?.model||"gemini-nano-banana-3",
        after:linkBtn("选择",()=>openModelPicker("image"))
      }),
      h("div",{class:"row field-row"},
        labelEl("测试提示词"),
        h("input",{
          type:"text",value:ui.drawText,placeholder:"留空默认生成一只小企鹅",
          oninput:ev=>{ui.drawText=ev.target.value;}
        })
      ),
      actionRow({text:ui.drawBusy?"正在生成图片…":"生成测试图片",busy:ui.drawBusy,onclick:runDraw})
    );
    if(ui.drawBusy)rows.push(waitRow("正在生成图片（最长 55 秒）…"));
    else if(ui.drawResult){
      const r=ui.drawResult;
      const meta=[
        r.ok?"生成成功":"生成失败",
        r.ms===void 0?"":formatSec(r.ms),
        r.ok?`${r.width}×${r.height} · ${Math.round(r.size/1024)} KB`:""
      ].filter(Boolean).join(" · ");
      rows.push(resultRow({
        ok:r.ok,meta,
        body:r.ok?"":(r.error||"生成失败"),
        image:r.ok?`data:${r.mime};base64,${r.b64}`:null
      }));
    }
  }
  return section({title:"图像生成"},
    list(rows),
    foot(enabled?"复用上方 Gemini API 密钥，生成的图片大小须小于 9 MB。":"开启后可在 Siri 对话中调用 Gemini 生成图片。")
  );
};

// ===== TAB 3: 通用 (Liquid Glass Timeout Slider + Clean Settings + About) =====
const renderTimeoutCard=()=>section({title:"响应超时"},
  list([
    glassSliderRow({
      title:"请求超时",name:"Timeout",
      min:state.limits.timeout.min,max:state.limits.timeout.max,step:5,
      unit:"秒",fallback:state.limits.timeout.default
    })
  ]),
  foot(`单次请求 Gemini 的最长等待时间（${state.limits.timeout.min}–${state.limits.timeout.max} 秒）。`)
);

const renderAdvancedCard=()=>{
  const logOpts=[
    ["OFF","关闭"],["ERROR","仅错误"],["WARN","警告"],
    ["INFO","信息"],["DEBUG","调试"],["ALL","全部"]
  ].map(([value,label])=>({value,label}));
  return section({title:"高级参数"},
    list([
      textField({title:"最大输出 Token",name:"MaxTokens",placeholder:"不限制",numeric:!0}),
      textField({title:"代理策略",name:"Policy",placeholder:"自动"}),
      textField({title:"账号显示模板",name:"AccountText",placeholder:"{model} · {balance}"}),
      selectRow({title:"日志级别",name:"LogLevel",options:logOpts,fallback:"WARN"})
    ]),
    foot("账号显示模板会显示在 iOS「设置」>「千问」下，支持 {model} 与 {balance}。")
  );
};

const renderAboutAndReset=()=>{
  const count=state.saved.filter(k=>!k.startsWith("Custom")).length;
  return section({title:"关于与维护"},
    surface(list([
      kvRow("版本",state.version||"1.7.1"),
      kvRow("模型引擎","Google Gemini"),
      kvRow("运行环境",appName)
    ])),
    surface(list([
      actionRow({text:"清除统计记录",onclick:clearStats}),
      actionRow({text:"恢复"+runtimeMeta.name,danger:!0,onclick:resetSettings})
    ])),
    foot(`${count?`已保存 ${count} 项自定义配置。`:""}拦截请求均在本地处理，仅发送至你配置的 Gemini 接口。`)
  );
};

// Streamlined 3-Tab Architecture
const TABS=[
  {id:"home",label:"智能",title:"苹果智能",glyph:"tab_home",cards:["hero","features","prompts","activity"]},
  {id:"models",label:"模型",title:"模型",glyph:"tab_model",cards:["model","image"]},
  {id:"general",label:"通用",title:"通用",glyph:"tab_general",cards:["timeout","advanced","about"]}
];

const CARD_RENDERERS={
  hero:renderHero,features:renderDirectFeatures,prompts:renderPromptNav,activity:renderCompactActivity,
  model:renderGeminiChat,image:renderGeminiImage,
  timeout:renderTimeoutCard,advanced:renderAdvancedCard,about:renderAboutAndReset
};

const dom={};
const slots=new Map();

function mount(){
  dom.header=h("header",{class:"appbar"});
  dom.nav=h("nav",{class:"tabs","aria-label":"底部导航"});
  dom.page=h("div",{class:"page"});
  root.replaceChildren(
    h("div",{class:"shell"},dom.nav,h("main",{class:"main"},dom.header,dom.page))
  );
  renderChrome();
  renderPage();
}
function renderChrome(){
  const tab=TABS.find(t=>t.id===ui.page);
  dom.header.replaceChildren(
    h("span",{class:"nav-title"},tab.title)
  );
  dom.nav.replaceChildren(
    h("div",{class:"side-brand"},brandLogo(),h("span",{},"苹果智能")),
    ...TABS.map(t=>{
      const active=t.id===ui.page;
      return h("button",{
        type:"button",class:"tab","aria-current":active?"page":null,
        onclick:()=>go(t.id)
      },
        h("span",{class:"ico"},icon(t.glyph,21)),
        h("span",{class:"tab-label"},t.label)
      );
    })
  );
}
function renderPage(){
  slots.clear();
  const tab=TABS.find(t=>t.id===ui.page);
  dom.page.replaceChildren(
    h("h1",{class:"page-title"},tab.title),
    ...tab.cards.flatMap(cid=>{
      const node=CARD_RENDERERS[cid]?.();
      if(!node)return[];
      const wrap=h("div",{class:"slot"},node);
      slots.set(cid,wrap);
      return[wrap];
    })
  );
}
function rerenderCard(cid){
  if(state&&CARD_RENDERERS[cid])slots.get(cid)?.replaceChildren(CARD_RENDERERS[cid]());
}
function go(pageId){
  ui.page=pageId;
  renderChrome();
  renderPage();
  if(typeof window<"u")window.scrollTo(0,0);
}

// Liquid Glass Floating Save Bar & Toast
const countEl=h("span",{class:"count"});
const saveBtn=h("button",{type:"button",class:"btn primary small",onclick:saveDraft},"保存");
const saveBar=h("div",{class:"savebar",role:"region","aria-label":"未保存更改"},
  countEl,
  h("button",{type:"button",class:"btn small",onclick:discardDraft},"放弃"),
  saveBtn
);
const toastEl=h("div",{class:"toast",role:"status"});
layer.append(saveBar,toastEl);

function updateSaveBar(){
  const n=Object.keys(draft).length;
  saveBar.classList.toggle("show",n>0&&state!==null);
  countEl.textContent=`${n} 项未保存`;
  saveBtn.disabled=saving;
}
function toast(msg,tone){
  toastEl.textContent=msg;
  toastEl.className="toast show "+(tone||"");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{toastEl.className="toast";},tone==="bad"?5000:2200);
}
function showNotice(title,desc){
  root.replaceChildren(h("main",{class:"notice"},brandLogo(),h("h1",{},title),h("p",{},desc)));
}
function showExpired(){
  state=null;closeSheet();updateSaveBar();
  showNotice("链接已过期","请返回 iOS「设置」>「千问」>「反馈与申诉」重新打开。");
}

async function saveDraft(){
  saving=!0;updateSaveBar();
  const res=await api("save",{set:{...draft,Provider:"gemini"}});
  saving=!1;
  if(!res.ok){updateSaveBar();return toast(res.error||"保存失败","bad");}
  state=res;draft={};
  mount();updateSaveBar();toast("已保存");
}
function discardDraft(){
  draft={};renderPage();updateSaveBar();
}
function patchLiveState(res){
  Object.assign(state,{status:res.status,config:res.config,stats:res.stats,history:res.history});
  for(const cid of ["hero","activity"])rerenderCard(cid);
}
async function refreshState(){
  const res=await api("state");
  if(res.ok&&state)patchLiveState(res);
}
async function runTest(){
  ui.testBusy=!0;ui.testResult=null;rerenderCard("model");
  ui.testResult=await api("test",{values:{...draft,Provider:"gemini"},prompt:ui.testText});
  ui.testBusy=!1;rerenderCard("model");refreshState();
}
async function runDraw(){
  ui.drawBusy=!0;ui.drawResult=null;rerenderCard("image");
  ui.drawResult=await api("draw",{values:{...draft,Provider:"gemini",ImageProvider:"gemini"},prompt:ui.drawText});
  ui.drawBusy=!1;rerenderCard("image");
}
async function clearStats(){
  if(!await confirmDialog("清除统计记录","确定要清空请求计数与最近活动记录吗？",{confirm:"清除"}))return;
  const res=await api("clear-stats");
  if(!res.ok)return toast(res.error||"清除失败","bad");
  ui.testResult=null;patchLiveState(res);toast("已清除");
}
async function resetSettings(){
  if(!await confirmDialog("恢复"+runtimeMeta.name,`确定要清除所有自定义配置并${runtimeMeta.reset}吗？`,{confirm:"恢复",danger:!0}))return;
  const res=await api("reset");
  if(!res.ok)return toast(res.error||"恢复失败","bad");
  state=res;draft={};mount();updateSaveBar();toast("已恢复默认设置");
}

// Liquid Glass Bottom Sheet (Prompts Editor + Model Picker)
function closeSheet(){ui.sheet=null;layer.querySelector(".sheet-mask")?.remove();}
function openSheet(title,doneLabel="完成"){
  const body=h("div",{class:"sheet-body"});
  const mask=h("div",{class:"mask bottom sheet-mask",onclick:ev=>{if(ev.target===mask)closeSheet();}},
    h("div",{class:"sheet",role:"dialog","aria-label":title},
      h("div",{class:"sheet-head"},
        h("span",{class:"sheet-spacer","aria-hidden":"true"}),
        h("strong",{},title),
        linkBtn(doneLabel,closeSheet)
      ),
      body
    )
  );
  layer.querySelector(".sheet-mask")?.remove();
  layer.append(mask);
  return body;
}

function openPromptSheet(key){
  const meta=PROMPTS[key];
  const builtinText=meta.builtin();
  let mode=val(key)?"custom":"builtin";
  const body=openSheet(meta.title+"提示词","完成");
  function render(){
    const ta=h("textarea",{
      value:mode==="custom"?(val(key)||builtinText):builtinText,
      rows:11,readonly:mode==="builtin"?!0:null,
      spellcheck:"false",autocapitalize:"off",autocorrect:"off",
      oninput:ev=>{setVal(key,ev.target.value);rerenderCard("prompts");}
    });
    body.replaceChildren(
      surface(list([
        row(segmented([{value:"builtin",label:"内置"},{value:"custom",label:"自定义"}],mode,m=>{
          mode=m;
          if(m==="builtin"){setVal(key,"");rerenderCard("prompts");}
          render();
        })),
        h("div",{class:"row block"},ta)
      ])),
      foot((mode==="custom"?"清空文本可恢复内置提示词。":"切换「自定义」即可编辑。")+"\n"+meta.notes)
    );
  }
  render();
}

async function openModelPicker(target){
  const field=target==="image"?"ImageModel":"GeminiModel";
  const gm=geminiProvider();
  const sh={target,query:"",models:[],hidden:[],showAll:!1};
  ui.sheet=sh;
  const listEl=h("div",{class:"list boxed"});
  const searchInp=h("input",{
    type:"search",class:"search",placeholder:"搜索 Gemini 模型",
    autocomplete:"off",autocapitalize:"off",autocorrect:"off",spellcheck:"false",
    oninput:()=>{sh.query=searchInp.value;renderList();}
  });
  const searchWrap=h("div",{class:"search-wrap"},icon("search",16),searchInp);
  const body=openSheet(target==="image"?"选择 Gemini 图像模型":"选择 Gemini 模型","取消");
  body.append(h("div",{class:"list boxed"},waitRow("正在拉取 Gemini 模型列表…")));

  function renderList(){
    const cur=val(field)||(target==="image"?gm.image?.model:gm.model)||"";
    const q=sh.query.trim().toLowerCase();
    const pool=sh.showAll?[...sh.models,...sh.hidden].sort():sh.models;
    const matches=pool.filter(m=>m.toLowerCase().includes(q));
    const rows=matches.length
      ? matches.slice(0,200).map(m=>h("button",{
          type:"button",class:"row pick"+(m===cur?" selected":""),
          onclick:()=>{setVal(field,m);closeSheet();rerenderCard(target==="image"?"image":"model");}
        },m,m===cur?h("span",{class:"pick-check"},icon("check",18)):null))
      : [h("div",{class:"row wait"},pool.length||sh.hidden.length?"没有匹配的模型":"未返回可用模型")];
    if(sh.hidden.length&&!sh.showAll){
      rows.push(h("button",{
        type:"button",class:"row link-row",
        onclick:()=>{sh.showAll=!0;renderList();}
      },`显示其余 ${sh.hidden.length} 个模型`));
    }
    listEl.replaceChildren(...rows);
  }

  const res=await api("models",{values:{...draft,Provider:"gemini",ImageProvider:target==="image"?"gemini":val("ImageProvider")},target});
  if(ui.sheet!==sh)return;
  if(!res.ok){
    body.replaceChildren(h("p",{class:"sheet-note bad"},res.error||"加载失败"));
    return;
  }
  sh.models=res.models;sh.hidden=res.hidden||[];
  body.replaceChildren(searchWrap,listEl);
  renderList();
}

showNotice("正在加载","请稍候…");
(async()=>{
  const res=await api("state");
  if(!res.ok){
    if(state===null&&root.querySelector("h1")?.textContent==="正在加载"){
      showNotice("无法打开",res.error||"加载设置失败。");
    }
    return;
  }
  state=res;mount();updateSaveBar();
})();
}
function bn(){
"use strict";
const light="#f2f2f7",dark="#000000";
const isDark=()=>{try{return!!matchMedia("(prefers-color-scheme: dark)").matches}catch{return!1}};
const syncTheme=()=>{
  const c=isDark()?dark:light;
  for(const m of document.querySelectorAll('meta[name="theme-color"]')){
    const med=String(m.getAttribute?.("media")??"");
    m.setAttribute("content",med.includes("dark")?dark:med.includes("light")?light:c);
  }
};
const syncScroll=()=>{
  const y=typeof window<"u"&&(window.scrollY||window.pageYOffset)||0;
  document.documentElement.classList.toggle("scrolled",y>6);
};
syncTheme();syncScroll();
if(typeof window<"u")window.addEventListener("scroll",syncScroll,{passive:!0});
try{matchMedia("(prefers-color-scheme: dark)").addEventListener("change",syncTheme);}catch{}
}
var Nt="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJzaV9sX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRjZGN0ZBIi8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0ic2lfbF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIvPiA8c3RvcCBvZmZzZXQ9IjQ2JSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM3RTkxOTAiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJzaV9sX3dhcm0iIGN4PSIyNCUiIGN5PSI3OCUiIHI9IjQ4JSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNBODdGNUYiIHN0b3Atb3BhY2l0eT0iMC45NiIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iIzcyNEE0RSIgc3RvcC1vcGFjaXR5PSIwLjcyIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0ic2lfbF9jb29sIiBjeD0iODAlIiBjeT0iNjglIiByPSI0NiUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjM0M2Q0E2IiBzdG9wLW9wYWNpdHk9IjAuOTIiLz4gPHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiMyQzRGODIiIHN0b3Atb3BhY2l0eT0iMC41OCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMxMzIwM0UiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9InNpX2xfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzhFQThBMCIgc3RvcC1vcGFjaXR5PSIwLjg4Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9InNpX2xfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMi4wIiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiM1QjUyNjgiIGZsb29kLW9wYWNpdHk9IjAuMjAiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjc2lfbF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMCwwLDAsMC4wOSkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJzaV9sX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8cGF0aCBkPSJNNjAuMDAsMTguNTAgTDYyLjE2LDE4Ljc0IEw2NC4yNiwxOS40NSBMNjYuMjQsMjAuNjEgTDY4LjA0LDIyLjE3IEw2OS42MywyNC4wNyBMNzAuOTcsMjYuMjQgTDcyLjA1LDI4LjYxIEw3Mi44NywzMS4wOSBMNzMuNDUsMzMuNTkgTDczLjgzLDM2LjA1IEw3NC4wMywzOC4zOSBMNzQuMTMsNDAuNTYgTDc0LjE3LDQyLjUwIEw3NC4yNCw0NC4xOSBMNzQuMzgsNDUuNjIgTDc0LjY3LDQ2Ljc5IEw3NS4xNiw0Ny43MyBMNzUuODksNDguNDYgTDc2Ljg4LDQ5LjA0IEw3OC4xNiw0OS41MSBMNzkuNzIsNDkuOTUgTDgxLjU0LDUwLjQxIEw4My41Nyw1MC45NSBMODUuNzcsNTEuNjMgTDg4LjA3LDUyLjQ4IEw5MC40MCw1My41NCBMOTIuNjYsNTQuODMgTDk0Ljc4LDU2LjM0IEw5Ni42OCw1OC4wOCBMOTguMjgsNjAuMDAgTDk5LjUxLDYyLjA3IEwxMDAuMzMsNjQuMjQgTDEwMC42OSw2Ni40NCBMMTAwLjU4LDY4LjYzIEwxMDAuMDAsNzAuNzIgTDk4Ljk2LDcyLjY2IEw5Ny41MCw3NC4zOSBMOTUuNjcsNzUuODggTDkzLjU0LDc3LjA5IEw5MS4xOCw3OC4wMCBMODguNjYsNzguNjEgTDg2LjA3LDc4Ljk0IEw4My40OCw3OS4wMSBMODAuOTcsNzguODggTDc4LjU5LDc4LjU5IEw3Ni40MCw3OC4yMSBMNzQuNDMsNzcuODIgTDcyLjcwLDc3LjQ4IEw3MS4yMCw3Ny4yNSBMNjkuOTQsNzcuMjEgTDY4Ljg3LDc3LjQwIEw2Ny45Niw3Ny44NyBMNjcuMTUsNzguNjMgTDY2LjQwLDc5LjY5IEw2NS42NCw4MS4wMyBMNjQuODEsODIuNjMgTDYzLjg3LDg0LjQ1IEw2Mi43OCw4Ni40MSBMNjEuNDksODguNDYgTDYwLjAwLDkwLjUwIEw1OC4zMCw5Mi40NiBMNTYuNDAsOTQuMjUgTDU0LjMzLDk1LjgwIEw1Mi4xMyw5Ny4wMyBMNDkuODUsOTcuODkgTDQ3LjU1LDk4LjMzIEw0NS4yOSw5OC4zMiBMNDMuMTQsOTcuODYgTDQxLjE3LDk2Ljk1IEwzOS40NCw5NS42MiBMMzcuOTgsOTMuOTEgTDM2Ljg0LDkxLjg3IEwzNi4wNCw4OS41OSBMMzUuNTgsODcuMTIgTDM1LjQ2LDg0LjU0IEwzNS42Myw4MS45NCBMMzYuMDcsNzkuMzggTDM2LjcyLDc2LjkyIEwzNy41MCw3NC42MSBMMzguMzUsNzIuNTAgTDM5LjE5LDcwLjYwIEwzOS45NSw2OC45MyBMNDAuNTUsNjcuNDcgTDQwLjk0LDY2LjE5IEw0MS4wNyw2NS4wNyBMNDAuOTEsNjQuMDYgTDQwLjQ0LDYzLjEwIEwzOS42Niw2Mi4xNCBMMzguNTksNjEuMTIgTDM3LjI4LDYwLjAwIEwzNS43Niw1OC43MyBMMzQuMTIsNTcuMjggTDMyLjQxLDU1LjYzIEwzMC43Myw1My43OCBMMjkuMTUsNTEuNzMgTDI3Ljc2LDQ5LjUyIEwyNi42Myw0Ny4xOSBMMjUuODEsNDQuNzggTDI1LjM3LDQyLjM2IEwyNS4zNCwzOS45OSBMMjUuNzIsMzcuNzQgTDI2LjU0LDM1LjY5IEwyNy43NSwzMy44OSBMMjkuMzQsMzIuMzkgTDMxLjI1LDMxLjI1IEwzMy40MiwzMC40OCBMMzUuNzgsMzAuMTAgTDM4LjI3LDMwLjA5IEw0MC44MSwzMC40NSBMNDMuMzMsMzEuMTIgTDQ1Ljc2LDMyLjA2IEw0OC4wNiwzMy4xOSBMNTAuMTksMzQuNDQgTDUyLjEyLDM1Ljc0IEw1My44NCwzNy4wMSBMNTUuMzYsMzguMTYgTDU2LjcwLDM5LjE0IEw1Ny44OSwzOS44OCBMNTguOTcsNDAuMzQgTDYwLjAwLDQwLjUwIEw2MS4wMyw0MC4zNCBMNjIuMTEsMzkuODggTDYzLjMwLDM5LjE0IEw2NC42NCwzOC4xNiBMNjYuMTYsMzcuMDEgTDY3Ljg4LDM1Ljc0IEw2OS44MSwzNC40NCBMNzEuOTQsMzMuMTkgTDc0LjI0LDMyLjA2IEw3Ni42NywzMS4xMiBMNzkuMTksMzAuNDUgTDgxLjczLDMwLjA5IEw4NC4yMiwzMC4xMCBMODYuNTgsMzAuNDggTDg4Ljc1LDMxLjI1IEw5MC42NiwzMi4zOSBMOTIuMjUsMzMuODkgTDkzLjQ2LDM1LjY5IEw5NC4yOCwzNy43NCBMOTQuNjYsMzkuOTkgTDk0LjYzLDQyLjM2IEw5NC4xOSw0NC43OCBMOTMuMzcsNDcuMTkgTDkyLjI0LDQ5LjUyIEw5MC44NSw1MS43MyBMODkuMjcsNTMuNzggTDg3LjU5LDU1LjYzIEw4NS44OCw1Ny4yOCBMODQuMjQsNTguNzMgTDgyLjcyLDYwLjAwIEw4MS40MSw2MS4xMiBMODAuMzQsNjIuMTQgTDc5LjU2LDYzLjEwIEw3OS4wOSw2NC4wNiBMNzguOTMsNjUuMDcgTDc5LjA2LDY2LjE5IEw3OS40NSw2Ny40NyBMODAuMDUsNjguOTMgTDgwLjgxLDcwLjYwIEw4MS42NSw3Mi41MCBMODIuNTAsNzQuNjEgTDgzLjI4LDc2LjkyIEw4My45Myw3OS4zOCBMODQuMzcsODEuOTQgTDg0LjU0LDg0LjU0IEw4NC40Miw4Ny4xMiBMODMuOTYsODkuNTkgTDgzLjE2LDkxLjg3IEw4Mi4wMiw5My45MSBMODAuNTYsOTUuNjIgTDc4LjgzLDk2Ljk1IEw3Ni44Niw5Ny44NiBMNzQuNzEsOTguMzIgTDcyLjQ1LDk4LjMzIEw3MC4xNSw5Ny44OSBMNjcuODcsOTcuMDMgTDY1LjY3LDk1LjgwIEw2My42MCw5NC4yNSBMNjEuNzAsOTIuNDYgTDYwLjAwLDkwLjUwIEw1OC41MSw4OC40NiBMNTcuMjIsODYuNDEgTDU2LjEzLDg0LjQ1IEw1NS4xOSw4Mi42MyBMNTQuMzYsODEuMDMgTDUzLjYwLDc5LjY5IEw1Mi44NSw3OC42MyBMNTIuMDQsNzcuODcgTDUxLjEzLDc3LjQwIEw1MC4wNiw3Ny4yMSBMNDguODAsNzcuMjUgTDQ3LjMwLDc3LjQ4IEw0NS41Nyw3Ny44MiBMNDMuNjAsNzguMjEgTDQxLjQxLDc4LjU5IEwzOS4wMyw3OC44OCBMMzYuNTIsNzkuMDEgTDMzLjkzLDc4Ljk0IEwzMS4zNCw3OC42MSBMMjguODIsNzguMDAgTDI2LjQ2LDc3LjA5IEwyNC4zMyw3NS44OCBMMjIuNTAsNzQuMzkgTDIxLjA0LDcyLjY2IEwyMC4wMCw3MC43MiBMMTkuNDIsNjguNjMgTDE5LjMxLDY2LjQ0IEwxOS42Nyw2NC4yNCBMMjAuNDksNjIuMDcgTDIxLjcyLDYwLjAwIEwyMy4zMiw1OC4wOCBMMjUuMjIsNTYuMzQgTDI3LjM0LDU0LjgzIEwyOS42MCw1My41NCBMMzEuOTMsNTIuNDggTDM0LjIzLDUxLjYzIEwzNi40Myw1MC45NSBMMzguNDYsNTAuNDEgTDQwLjI4LDQ5Ljk1IEw0MS44NCw0OS41MSBMNDMuMTIsNDkuMDQgTDQ0LjExLDQ4LjQ2IEw0NC44NCw0Ny43MyBMNDUuMzMsNDYuNzkgTDQ1LjYyLDQ1LjYyIEw0NS43Niw0NC4xOSBMNDUuODMsNDIuNTAgTDQ1Ljg3LDQwLjU2IEw0NS45NywzOC4zOSBMNDYuMTcsMzYuMDUgTDQ2LjU1LDMzLjU5IEw0Ny4xMywzMS4wOSBMNDcuOTUsMjguNjEgTDQ5LjAzLDI2LjI0IEw1MC4zNywyNC4wNyBMNTEuOTYsMjIuMTcgTDUzLjc2LDIwLjYxIEw1NS43NCwxOS40NSBMNTcuODQsMTguNzQgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+IDwvbWFzaz4gPGcgZmlsdGVyPSJ1cmwoI3NpX2xfc2gpIj4gPGcgbWFzaz0idXJsKCNzaV9sX20pIj4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjc2lfbF9nMSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjc2lfbF93YXJtKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCNzaV9sX2Nvb2wpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3NpX2xfc2FnZSkiLz4gPC9nPiA8L2c+PC9zdmc+",Bo="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJzaV9kX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNTI1MjkiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTUxNTE4Ii8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0ic2lfZF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIvPiA8c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNCOUQwQ0MiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJzaV9kX3dhcm0iIGN4PSIyMiUiIGN5PSI3NiUiIHI9IjUyJSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNFN0E3OEEiIHN0b3Atb3BhY2l0eT0iMC45OCIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iI0UyQjlBOCIgc3RvcC1vcGFjaXR5PSIwLjY1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0ic2lfZF9jb29sIiBjeD0iODAlIiBjeT0iNjYlIiByPSI0OCUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODdCNkY1IiBzdG9wLW9wYWNpdHk9IjAuOTUiLz4gPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiNBNkNCRjgiIHN0b3Atb3BhY2l0eT0iMC41MiIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGMkY2RkMiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9InNpX2Rfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzglIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0M0REJEMCIgc3RvcC1vcGFjaXR5PSIwLjg1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9InNpX2Rfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMS44IiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiMwMDAwMDAiIGZsb29kLW9wYWNpdHk9IjAuNDgiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjc2lfZF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xNCkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJzaV9kX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8cGF0aCBkPSJNNjAuMDAsMTguNTAgTDYyLjE2LDE4Ljc0IEw2NC4yNiwxOS40NSBMNjYuMjQsMjAuNjEgTDY4LjA0LDIyLjE3IEw2OS42MywyNC4wNyBMNzAuOTcsMjYuMjQgTDcyLjA1LDI4LjYxIEw3Mi44NywzMS4wOSBMNzMuNDUsMzMuNTkgTDczLjgzLDM2LjA1IEw3NC4wMywzOC4zOSBMNzQuMTMsNDAuNTYgTDc0LjE3LDQyLjUwIEw3NC4yNCw0NC4xOSBMNzQuMzgsNDUuNjIgTDc0LjY3LDQ2Ljc5IEw3NS4xNiw0Ny43MyBMNzUuODksNDguNDYgTDc2Ljg4LDQ5LjA0IEw3OC4xNiw0OS41MSBMNzkuNzIsNDkuOTUgTDgxLjU0LDUwLjQxIEw4My41Nyw1MC45NSBMODUuNzcsNTEuNjMgTDg4LjA3LDUyLjQ4IEw5MC40MCw1My41NCBMOTIuNjYsNTQuODMgTDk0Ljc4LDU2LjM0IEw5Ni42OCw1OC4wOCBMOTguMjgsNjAuMDAgTDk5LjUxLDYyLjA3IEwxMDAuMzMsNjQuMjQgTDEwMC42OSw2Ni40NCBMMTAwLjU4LDY4LjYzIEwxMDAuMDAsNzAuNzIgTDk4Ljk2LDcyLjY2IEw5Ny41MCw3NC4zOSBMOTUuNjcsNzUuODggTDkzLjU0LDc3LjA5IEw5MS4xOCw3OC4wMCBMODguNjYsNzguNjEgTDg2LjA3LDc4Ljk0IEw4My40OCw3OS4wMSBMODAuOTcsNzguODggTDc4LjU5LDc4LjU5IEw3Ni40MCw3OC4yMSBMNzQuNDMsNzcuODIgTDcyLjcwLDc3LjQ4IEw3MS4yMCw3Ny4yNSBMNjkuOTQsNzcuMjEgTDY4Ljg3LDc3LjQwIEw2Ny45Niw3Ny44NyBMNjcuMTUsNzguNjMgTDY2LjQwLDc5LjY5IEw2NS42NCw4MS4wMyBMNjQuODEsODIuNjMgTDYzLjg3LDg0LjQ1IEw2Mi43OCw4Ni40MSBMNjEuNDksODguNDYgTDYwLjAwLDkwLjUwIEw1OC4zMCw5Mi40NiBMNTYuNDAsOTQuMjUgTDU0LjMzLDk1LjgwIEw1Mi4xMyw5Ny4wMyBMNDkuODUsOTcuODkgTDQ3LjU1LDk4LjMzIEw0NS4yOSw5OC4zMiBMNDMuMTQsOTcuODYgTDQxLjE3LDk2Ljk1IEwzOS40NCw5NS42MiBMMzcuOTgsOTMuOTEgTDM2Ljg0LDkxLjg3IEwzNi4wNCw4OS41OSBMMzUuNTgsODcuMTIgTDM1LjQ2LDg0LjU0IEwzNS42Myw4MS45NCBMMzYuMDcsNzkuMzggTDM2LjcyLDc2LjkyIEwzNy41MCw3NC42MSBMMzguMzUsNzIuNTAgTDM5LjE5LDcwLjYwIEwzOS45NSw2OC45MyBMNDAuNTUsNjcuNDcgTDQwLjk0LDY2LjE5IEw0MS4wNyw2NS4wNyBMNDAuOTEsNjQuMDYgTDQwLjQ0LDYzLjEwIEwzOS42Niw2Mi4xNCBMMzguNTksNjEuMTIgTDM3LjI4LDYwLjAwIEwzNS43Niw1OC43MyBMMzQuMTIsNTcuMjggTDMyLjQxLDU1LjYzIEwzMC43Myw1My43OCBMMjkuMTUsNTEuNzMgTDI3Ljc2LDQ5LjUyIEwyNi42Myw0Ny4xOSBMMjUuODEsNDQuNzggTDI1LjM3LDQyLjM2IEwyNS4zNCwzOS45OSBMMjUuNzIsMzcuNzQgTDI2LjU0LDM1LjY5IEwyNy43NSwzMy44OSBMMjkuMzQsMzIuMzkgTDMxLjI1LDMxLjI1IEwzMy40MiwzMC40OCBMMzUuNzgsMzAuMTAgTDM4LjI3LDMwLjA5IEw0MC44MSwzMC40NSBMNDMuMzMsMzEuMTIgTDQ1Ljc2LDMyLjA2IEw0OC4wNiwzMy4xOSBMNTAuMTksMzQuNDQgTDUyLjEyLDM1Ljc0IEw1My44NCwzNy4wMSBMNTUuMzYsMzguMTYgTDU2LjcwLDM5LjE0IEw1Ny44OSwzOS44OCBMNTguOTcsNDAuMzQgTDYwLjAwLDQwLjUwIEw2MS4wMyw0MC4zNCBMNjIuMTEsMzkuODggTDYzLjMwLDM5LjE0IEw2NC42NCwzOC4xNiBMNjYuMTYsMzcuMDEgTDY3Ljg4LDM1Ljc0IEw2OS44MSwzNC40NCBMNzEuOTQsMzMuMTkgTDc0LjI0LDMyLjA2IEw3Ni42NywzMS4xMiBMNzkuMTksMzAuNDUgTDgxLjczLDMwLjA5IEw4NC4yMiwzMC4xMCBMODYuNTgsMzAuNDggTDg4Ljc1LDMxLjI1IEw5MC42NiwzMi4zOSBMOTIuMjUsMzMuODkgTDkzLjQ2LDM1LjY5IEw5NC4yOCwzNy43NCBMOTQuNjYsMzkuOTkgTDk0LjYzLDQyLjM2IEw5NC4xOSw0NC43OCBMOTMuMzcsNDcuMTkgTDkyLjI0LDQ5LjUyIEw5MC44NSw1MS43MyBMODkuMjcsNTMuNzggTDg3LjU5LDU1LjYzIEw4NS44OCw1Ny4yOCBMODQuMjQsNTguNzMgTDgyLjcyLDYwLjAwIEw4MS40MSw2MS4xMiBMODAuMzQsNjIuMTQgTDc5LjU2LDYzLjEwIEw3OS4wOSw2NC4wNiBMNzguOTMsNjUuMDcgTDc5LjA2LDY2LjE5IEw3OS40NSw2Ny40NyBMODAuMDUsNjguOTMgTDgwLjgxLDcwLjYwIEw4MS42NSw3Mi41MCBMODIuNTAsNzQuNjEgTDgzLjI4LDc2LjkyIEw4My45Myw3OS4zOCBMODQuMzcsODEuOTQgTDg0LjU0LDg0LjU0IEw4NC40Miw4Ny4xMiBMODMuOTYsODkuNTkgTDgzLjE2LDkxLjg3IEw4Mi4wMiw5My45MSBMODAuNTYsOTUuNjIgTDc4LjgzLDk2Ljk1IEw3Ni44Niw5Ny44NiBMNzQuNzEsOTguMzIgTDcyLjQ1LDk4LjMzIEw3MC4xNSw5Ny44OSBMNjcuODcsOTcuMDMgTDY1LjY3LDk1LjgwIEw2My42MCw5NC4yNSBMNjEuNzAsOTIuNDYgTDYwLjAwLDkwLjUwIEw1OC41MSw4OC40NiBMNTcuMjIsODYuNDEgTDU2LjEzLDg0LjQ1IEw1NS4xOSw4Mi42MyBMNTQuMzYsODEuMDMgTDUzLjYwLDc5LjY5IEw1Mi44NSw3OC42MyBMNTIuMDQsNzcuODcgTDUxLjEzLDc3LjQwIEw1MC4wNiw3Ny4yMSBMNDguODAsNzcuMjUgTDQ3LjMwLDc3LjQ4IEw0NS41Nyw3Ny44MiBMNDMuNjAsNzguMjEgTDQxLjQxLDc4LjU5IEwzOS4wMyw3OC44OCBMMzYuNTIsNzkuMDEgTDMzLjkzLDc4Ljk0IEwzMS4zNCw3OC42MSBMMjguODIsNzguMDAgTDI2LjQ2LDc3LjA5IEwyNC4zMyw3NS44OCBMMjIuNTAsNzQuMzkgTDIxLjA0LDcyLjY2IEwyMC4wMCw3MC43MiBMMTkuNDIsNjguNjMgTDE5LjMxLDY2LjQ0IEwxOS42Nyw2NC4yNCBMMjAuNDksNjIuMDcgTDIxLjcyLDYwLjAwIEwyMy4zMiw1OC4wOCBMMjUuMjIsNTYuMzQgTDI3LjM0LDU0LjgzIEwyOS42MCw1My41NCBMMzEuOTMsNTIuNDggTDM0LjIzLDUxLjYzIEwzNi40Myw1MC45NSBMMzguNDYsNTAuNDEgTDQwLjI4LDQ5Ljk1IEw0MS44NCw0OS41MSBMNDMuMTIsNDkuMDQgTDQ0LjExLDQ4LjQ2IEw0NC44NCw0Ny43MyBMNDUuMzMsNDYuNzkgTDQ1LjYyLDQ1LjYyIEw0NS43Niw0NC4xOSBMNDUuODMsNDIuNTAgTDQ1Ljg3LDQwLjU2IEw0NS45NywzOC4zOSBMNDYuMTcsMzYuMDUgTDQ2LjU1LDMzLjU5IEw0Ny4xMywzMS4wOSBMNDcuOTUsMjguNjEgTDQ5LjAzLDI2LjI0IEw1MC4zNywyNC4wNyBMNTEuOTYsMjIuMTcgTDUzLjc2LDIwLjYxIEw1NS43NCwxOS40NSBMNTcuODQsMTguNzQgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuOCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+IDwvbWFzaz4gPGcgZmlsdGVyPSJ1cmwoI3NpX2Rfc2gpIj4gPGcgbWFzaz0idXJsKCNzaV9kX20pIj4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjc2lfZF9nMSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjc2lfZF93YXJtKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCNzaV9kX2Nvb2wpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3NpX2Rfc2FnZSkiLz4gPC9nPiA8L2c+PC9zdmc+",xn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJ2aV9sX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRjZGN0ZBIi8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0idmlfbF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIvPiA8c3RvcCBvZmZzZXQ9IjQ2JSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM3RTkxOTAiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJ2aV9sX3dhcm0iIGN4PSIyNCUiIGN5PSI3OCUiIHI9IjQ4JSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNBODdGNUYiIHN0b3Atb3BhY2l0eT0iMC45NiIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iIzcyNEE0RSIgc3RvcC1vcGFjaXR5PSIwLjcyIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0idmlfbF9jb29sIiBjeD0iODAlIiBjeT0iNjglIiByPSI0NiUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjM0M2Q0E2IiBzdG9wLW9wYWNpdHk9IjAuOTIiLz4gPHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiMyQzRGODIiIHN0b3Atb3BhY2l0eT0iMC41OCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMxMzIwM0UiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9InZpX2xfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzhFQThBMCIgc3RvcC1vcGFjaXR5PSIwLjg4Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9InZpX2xfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMi4wIiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiM1QjUyNjgiIGZsb29kLW9wYWNpdHk9IjAuMjAiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjdmlfbF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMCwwLDAsMC4wOSkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJ2aV9sX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8cGF0aCBkPSJNNjAuMDAsMjcuNDAgTDYxLjg1LDI3LjYyIEw2My42NCwyOC4yOSBMNjUuMzAsMjkuMzYgTDY2Ljc5LDMwLjc5IEw2OC4wNywzMi41MSBMNjkuMTEsMzQuNDYgTDY5LjkxLDM2LjU0IEw3MC40OCwzOC42OCBMNzAuODQsNDAuODAgTDcxLjA0LDQyLjgyIEw3MS4xNCw0NC42NyBMNzEuMTgsNDYuMzMgTDcxLjI1LDQ3Ljc0IEw3MS40MCw0OC45MiBMNzEuNzAsNDkuODYgTDcyLjIxLDUwLjU5IEw3Mi45NSw1MS4xNSBMNzMuOTQsNTEuNTkgTDc1LjIwLDUxLjk4IEw3Ni43MSw1Mi4zNyBMNzguNDIsNTIuODMgTDgwLjMwLDUzLjQwIEw4Mi4yNiw1NC4xNSBMODQuMjQsNTUuMDkgTDg2LjE1LDU2LjI0IEw4Ny45MSw1Ny42MCBMODkuNDMsNTkuMTYgTDkwLjY1LDYwLjg4IEw5MS40OSw2Mi43MCBMOTEuOTIsNjQuNTkgTDkxLjkyLDY2LjQ3IEw5MS40Nyw2OC4yNyBMOTAuNjAsNjkuOTQgTDg5LjM0LDcxLjQyIEw4Ny43NCw3Mi42NyBMODUuODcsNzMuNjUgTDgzLjgwLDc0LjM1IEw4MS42Miw3NC43OCBMNzkuMzksNzQuOTYgTDc3LjIxLDc0LjkyIEw3NS4xNCw3NC43MSBMNzMuMjMsNzQuNDEgTDcxLjUxLDc0LjA4IEw3MC4wMiw3My43OSBMNjguNzUsNzMuNjEgTDY3LjY4LDczLjYwIEw2Ni44MCw3My44MiBMNjYuMDQsNzQuMzAgTDY1LjM3LDc1LjA2IEw2NC43Miw3Ni4wOSBMNjQuMDQsNzcuMzcgTDYzLjI2LDc4Ljg3IEw2Mi4zNSw4MC41MiBMNjEuMjcsODIuMjYgTDYwLjAwLDg0LjAwIEw1OC41Myw4NS42NyBMNTYuODgsODcuMTcgTDU1LjA4LDg4LjQzIEw1My4xNyw4OS4zOCBMNTEuMjAsODkuOTcgTDQ5LjI0LDkwLjE1IEw0Ny4zNiw4OS45MSBMNDUuNjIsODkuMjUgTDQ0LjA4LDg4LjE5IEw0Mi44MCw4Ni43NyBMNDEuODAsODUuMDUgTDQxLjEzLDgzLjA4IEw0MC43Nyw4MC45NSBMNDAuNzIsNzguNzQgTDQwLjk0LDc2LjUyIEw0MS4zOCw3NC4zNiBMNDEuOTksNzIuMzEgTDQyLjcwLDcwLjQzIEw0My40Miw2OC43NSBMNDQuMDgsNjcuMjcgTDQ0LjYxLDY1Ljk5IEw0NC45NSw2NC44OSBMNDUuMDUsNjMuOTMgTDQ0Ljg4LDYzLjA2IEw0NC40MSw2Mi4yNCBMNDMuNjcsNjEuNDAgTDQyLjY2LDYwLjUwIEw0MS40NSw1OS40NyBMNDAuMDksNTguMjkgTDM4LjY0LDU2LjkzIEwzNy4yMCw1NS4zOCBMMzUuODQsNTMuNjUgTDM0LjY1LDUxLjc2IEwzMy42OSw0OS43NiBMMzMuMDUsNDcuNjkgTDMyLjc1LDQ1LjYyIEwzMi44NCw0My42MiBMMzMuMzIsNDEuNzYgTDM0LjIwLDQwLjEwIEwzNS40MywzOC43MSBMMzYuOTgsMzcuNjMgTDM4Ljc5LDM2Ljg5IEw0MC44MCwzNi41MiBMNDIuOTIsMzYuNDkgTDQ1LjA5LDM2LjgwIEw0Ny4yNCwzNy40MSBMNDkuMzAsMzguMjQgTDUxLjIzLDM5LjI0IEw1Mi45OCw0MC4zMyBMNTQuNTUsNDEuNDMgTDU1LjkyLDQyLjQ2IEw1Ny4xMiw0My4zNSBMNTguMTcsNDQuMDMgTDU5LjExLDQ0LjQ1IEw2MC4wMCw0NC42MCBMNjAuODksNDQuNDUgTDYxLjgzLDQ0LjAzIEw2Mi44OCw0My4zNSBMNjQuMDgsNDIuNDYgTDY1LjQ1LDQxLjQzIEw2Ny4wMiw0MC4zMyBMNjguNzcsMzkuMjQgTDcwLjcwLDM4LjI0IEw3Mi43NiwzNy40MSBMNzQuOTEsMzYuODAgTDc3LjA4LDM2LjQ5IEw3OS4yMCwzNi41MiBMODEuMjEsMzYuODkgTDgzLjAyLDM3LjYzIEw4NC41NywzOC43MSBMODUuODAsNDAuMTAgTDg2LjY4LDQxLjc2IEw4Ny4xNiw0My42MiBMODcuMjUsNDUuNjIgTDg2Ljk1LDQ3LjY5IEw4Ni4zMSw0OS43NiBMODUuMzUsNTEuNzYgTDg0LjE2LDUzLjY1IEw4Mi44MCw1NS4zOCBMODEuMzYsNTYuOTMgTDc5LjkxLDU4LjI5IEw3OC41NSw1OS40NyBMNzcuMzQsNjAuNTAgTDc2LjMzLDYxLjQwIEw3NS41OSw2Mi4yNCBMNzUuMTIsNjMuMDYgTDc0Ljk1LDYzLjkzIEw3NS4wNSw2NC44OSBMNzUuMzksNjUuOTkgTDc1LjkyLDY3LjI3IEw3Ni41OCw2OC43NSBMNzcuMzAsNzAuNDMgTDc4LjAxLDcyLjMxIEw3OC42Miw3NC4zNiBMNzkuMDYsNzYuNTIgTDc5LjI4LDc4Ljc0IEw3OS4yMyw4MC45NSBMNzguODcsODMuMDggTDc4LjIwLDg1LjA1IEw3Ny4yMCw4Ni43NyBMNzUuOTIsODguMTkgTDc0LjM4LDg5LjI1IEw3Mi42NCw4OS45MSBMNzAuNzYsOTAuMTUgTDY4LjgwLDg5Ljk3IEw2Ni44Myw4OS4zOCBMNjQuOTIsODguNDMgTDYzLjEyLDg3LjE3IEw2MS40Nyw4NS42NyBMNjAuMDAsODQuMDAgTDU4LjczLDgyLjI2IEw1Ny42NSw4MC41MiBMNTYuNzQsNzguODcgTDU1Ljk2LDc3LjM3IEw1NS4yOCw3Ni4wOSBMNTQuNjMsNzUuMDYgTDUzLjk2LDc0LjMwIEw1My4yMCw3My44MiBMNTIuMzIsNzMuNjAgTDUxLjI1LDczLjYxIEw0OS45OCw3My43OSBMNDguNDksNzQuMDggTDQ2Ljc3LDc0LjQxIEw0NC44Niw3NC43MSBMNDIuNzksNzQuOTIgTDQwLjYxLDc0Ljk2IEwzOC4zOCw3NC43OCBMMzYuMjAsNzQuMzUgTDM0LjEzLDczLjY1IEwzMi4yNiw3Mi42NyBMMzAuNjYsNzEuNDIgTDI5LjQwLDY5Ljk0IEwyOC41Myw2OC4yNyBMMjguMDgsNjYuNDcgTDI4LjA4LDY0LjU5IEwyOC41MSw2Mi43MCBMMjkuMzUsNjAuODggTDMwLjU3LDU5LjE2IEwzMi4wOSw1Ny42MCBMMzMuODUsNTYuMjQgTDM1Ljc2LDU1LjA5IEwzNy43NCw1NC4xNSBMMzkuNzAsNTMuNDAgTDQxLjU4LDUyLjgzIEw0My4yOSw1Mi4zNyBMNDQuODAsNTEuOTggTDQ2LjA2LDUxLjU5IEw0Ny4wNSw1MS4xNSBMNDcuNzksNTAuNTkgTDQ4LjMwLDQ5Ljg2IEw0OC42MCw0OC45MiBMNDguNzUsNDcuNzQgTDQ4LjgyLDQ2LjMzIEw0OC44Niw0NC42NyBMNDguOTYsNDIuODIgTDQ5LjE2LDQwLjgwIEw0OS41MiwzOC42OCBMNTAuMDksMzYuNTQgTDUwLjg5LDM0LjQ2IEw1MS45MywzMi41MSBMNTMuMjEsMzAuNzkgTDU0LjcwLDI5LjM2IEw1Ni4zNiwyOC4yOSBMNTguMTUsMjcuNjIgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuMSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE3LjUgMzkuNSBWMjcuNSBBMTAgMTAgMCAwIDEgMjcuNSAxNy41IEgzOS41IE04MC41IDE3LjUgSDkyLjUgQTEwIDEwIDAgMCAxIDEwMi41IDI3LjUgVjM5LjUgTTE3LjUgODAuNSBWOTIuNSBBMTAgMTAgMCAwIDAgMjcuNSAxMDIuNSBIMzkuNSBNODAuNSAxMDIuNSBIOTIuNSBBMTAgMTAgMCAwIDAgMTAyLjUgOTIuNSBWODAuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+IDwvbWFzaz4gPGcgZmlsdGVyPSJ1cmwoI3ZpX2xfc2gpIj4gPGcgbWFzaz0idXJsKCN2aV9sX20pIj4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjdmlfbF9nMSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjdmlfbF93YXJtKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCN2aV9sX2Nvb2wpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3ZpX2xfc2FnZSkiLz4gPC9nPiA8L2c+PC9zdmc+",An="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJ2aV9kX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNTI1MjkiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTUxNTE4Ii8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0idmlfZF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIvPiA8c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNCOUQwQ0MiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJ2aV9kX3dhcm0iIGN4PSIyMiUiIGN5PSI3NiUiIHI9IjUyJSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNFN0E3OEEiIHN0b3Atb3BhY2l0eT0iMC45OCIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iI0UyQjlBOCIgc3RvcC1vcGFjaXR5PSIwLjY1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0idmlfZF9jb29sIiBjeD0iODAlIiBjeT0iNjYlIiByPSI0OCUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODdCNkY1IiBzdG9wLW9wYWNpdHk9IjAuOTUiLz4gPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiNBNkNCRjgiIHN0b3Atb3BhY2l0eT0iMC41MiIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGMkY2RkMiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9InZpX2Rfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzglIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0M0REJEMCIgc3RvcC1vcGFjaXR5PSIwLjg1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9InZpX2Rfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMS44IiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiMwMDAwMDAiIGZsb29kLW9wYWNpdHk9IjAuNDgiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjdmlfZF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xNCkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJ2aV9kX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8cGF0aCBkPSJNNjAuMDAsMjcuNDAgTDYxLjg1LDI3LjYyIEw2My42NCwyOC4yOSBMNjUuMzAsMjkuMzYgTDY2Ljc5LDMwLjc5IEw2OC4wNywzMi41MSBMNjkuMTEsMzQuNDYgTDY5LjkxLDM2LjU0IEw3MC40OCwzOC42OCBMNzAuODQsNDAuODAgTDcxLjA0LDQyLjgyIEw3MS4xNCw0NC42NyBMNzEuMTgsNDYuMzMgTDcxLjI1LDQ3Ljc0IEw3MS40MCw0OC45MiBMNzEuNzAsNDkuODYgTDcyLjIxLDUwLjU5IEw3Mi45NSw1MS4xNSBMNzMuOTQsNTEuNTkgTDc1LjIwLDUxLjk4IEw3Ni43MSw1Mi4zNyBMNzguNDIsNTIuODMgTDgwLjMwLDUzLjQwIEw4Mi4yNiw1NC4xNSBMODQuMjQsNTUuMDkgTDg2LjE1LDU2LjI0IEw4Ny45MSw1Ny42MCBMODkuNDMsNTkuMTYgTDkwLjY1LDYwLjg4IEw5MS40OSw2Mi43MCBMOTEuOTIsNjQuNTkgTDkxLjkyLDY2LjQ3IEw5MS40Nyw2OC4yNyBMOTAuNjAsNjkuOTQgTDg5LjM0LDcxLjQyIEw4Ny43NCw3Mi42NyBMODUuODcsNzMuNjUgTDgzLjgwLDc0LjM1IEw4MS42Miw3NC43OCBMNzkuMzksNzQuOTYgTDc3LjIxLDc0LjkyIEw3NS4xNCw3NC43MSBMNzMuMjMsNzQuNDEgTDcxLjUxLDc0LjA4IEw3MC4wMiw3My43OSBMNjguNzUsNzMuNjEgTDY3LjY4LDczLjYwIEw2Ni44MCw3My44MiBMNjYuMDQsNzQuMzAgTDY1LjM3LDc1LjA2IEw2NC43Miw3Ni4wOSBMNjQuMDQsNzcuMzcgTDYzLjI2LDc4Ljg3IEw2Mi4zNSw4MC41MiBMNjEuMjcsODIuMjYgTDYwLjAwLDg0LjAwIEw1OC41Myw4NS42NyBMNTYuODgsODcuMTcgTDU1LjA4LDg4LjQzIEw1My4xNyw4OS4zOCBMNTEuMjAsODkuOTcgTDQ5LjI0LDkwLjE1IEw0Ny4zNiw4OS45MSBMNDUuNjIsODkuMjUgTDQ0LjA4LDg4LjE5IEw0Mi44MCw4Ni43NyBMNDEuODAsODUuMDUgTDQxLjEzLDgzLjA4IEw0MC43Nyw4MC45NSBMNDAuNzIsNzguNzQgTDQwLjk0LDc2LjUyIEw0MS4zOCw3NC4zNiBMNDEuOTksNzIuMzEgTDQyLjcwLDcwLjQzIEw0My40Miw2OC43NSBMNDQuMDgsNjcuMjcgTDQ0LjYxLDY1Ljk5IEw0NC45NSw2NC44OSBMNDUuMDUsNjMuOTMgTDQ0Ljg4LDYzLjA2IEw0NC40MSw2Mi4yNCBMNDMuNjcsNjEuNDAgTDQyLjY2LDYwLjUwIEw0MS40NSw1OS40NyBMNDAuMDksNTguMjkgTDM4LjY0LDU2LjkzIEwzNy4yMCw1NS4zOCBMMzUuODQsNTMuNjUgTDM0LjY1LDUxLjc2IEwzMy42OSw0OS43NiBMMzMuMDUsNDcuNjkgTDMyLjc1LDQ1LjYyIEwzMi44NCw0My42MiBMMzMuMzIsNDEuNzYgTDM0LjIwLDQwLjEwIEwzNS40MywzOC43MSBMMzYuOTgsMzcuNjMgTDM4Ljc5LDM2Ljg5IEw0MC44MCwzNi41MiBMNDIuOTIsMzYuNDkgTDQ1LjA5LDM2LjgwIEw0Ny4yNCwzNy40MSBMNDkuMzAsMzguMjQgTDUxLjIzLDM5LjI0IEw1Mi45OCw0MC4zMyBMNTQuNTUsNDEuNDMgTDU1LjkyLDQyLjQ2IEw1Ny4xMiw0My4zNSBMNTguMTcsNDQuMDMgTDU5LjExLDQ0LjQ1IEw2MC4wMCw0NC42MCBMNjAuODksNDQuNDUgTDYxLjgzLDQ0LjAzIEw2Mi44OCw0My4zNSBMNjQuMDgsNDIuNDYgTDY1LjQ1LDQxLjQzIEw2Ny4wMiw0MC4zMyBMNjguNzcsMzkuMjQgTDcwLjcwLDM4LjI0IEw3Mi43NiwzNy40MSBMNzQuOTEsMzYuODAgTDc3LjA4LDM2LjQ5IEw3OS4yMCwzNi41MiBMODEuMjEsMzYuODkgTDgzLjAyLDM3LjYzIEw4NC41NywzOC43MSBMODUuODAsNDAuMTAgTDg2LjY4LDQxLjc2IEw4Ny4xNiw0My42MiBMODcuMjUsNDUuNjIgTDg2Ljk1LDQ3LjY5IEw4Ni4zMSw0OS43NiBMODUuMzUsNTEuNzYgTDg0LjE2LDUzLjY1IEw4Mi44MCw1NS4zOCBMODEuMzYsNTYuOTMgTDc5LjkxLDU4LjI5IEw3OC41NSw1OS40NyBMNzcuMzQsNjAuNTAgTDc2LjMzLDYxLjQwIEw3NS41OSw2Mi4yNCBMNzUuMTIsNjMuMDYgTDc0Ljk1LDYzLjkzIEw3NS4wNSw2NC44OSBMNzUuMzksNjUuOTkgTDc1LjkyLDY3LjI3IEw3Ni41OCw2OC43NSBMNzcuMzAsNzAuNDMgTDc4LjAxLDcyLjMxIEw3OC42Miw3NC4zNiBMNzkuMDYsNzYuNTIgTDc5LjI4LDc4Ljc0IEw3OS4yMyw4MC45NSBMNzguODcsODMuMDggTDc4LjIwLDg1LjA1IEw3Ny4yMCw4Ni43NyBMNzUuOTIsODguMTkgTDc0LjM4LDg5LjI1IEw3Mi42NCw4OS45MSBMNzAuNzYsOTAuMTUgTDY4LjgwLDg5Ljk3IEw2Ni44Myw4OS4zOCBMNjQuOTIsODguNDMgTDYzLjEyLDg3LjE3IEw2MS40Nyw4NS42NyBMNjAuMDAsODQuMDAgTDU4LjczLDgyLjI2IEw1Ny42NSw4MC41MiBMNTYuNzQsNzguODcgTDU1Ljk2LDc3LjM3IEw1NS4yOCw3Ni4wOSBMNTQuNjMsNzUuMDYgTDUzLjk2LDc0LjMwIEw1My4yMCw3My44MiBMNTIuMzIsNzMuNjAgTDUxLjI1LDczLjYxIEw0OS45OCw3My43OSBMNDguNDksNzQuMDggTDQ2Ljc3LDc0LjQxIEw0NC44Niw3NC43MSBMNDIuNzksNzQuOTIgTDQwLjYxLDc0Ljk2IEwzOC4zOCw3NC43OCBMMzYuMjAsNzQuMzUgTDM0LjEzLDczLjY1IEwzMi4yNiw3Mi42NyBMMzAuNjYsNzEuNDIgTDI5LjQwLDY5Ljk0IEwyOC41Myw2OC4yNyBMMjguMDgsNjYuNDcgTDI4LjA4LDY0LjU5IEwyOC41MSw2Mi43MCBMMjkuMzUsNjAuODggTDMwLjU3LDU5LjE2IEwzMi4wOSw1Ny42MCBMMzMuODUsNTYuMjQgTDM1Ljc2LDU1LjA5IEwzNy43NCw1NC4xNSBMMzkuNzAsNTMuNDAgTDQxLjU4LDUyLjgzIEw0My4yOSw1Mi4zNyBMNDQuODAsNTEuOTggTDQ2LjA2LDUxLjU5IEw0Ny4wNSw1MS4xNSBMNDcuNzksNTAuNTkgTDQ4LjMwLDQ5Ljg2IEw0OC42MCw0OC45MiBMNDguNzUsNDcuNzQgTDQ4LjgyLDQ2LjMzIEw0OC44Niw0NC42NyBMNDguOTYsNDIuODIgTDQ5LjE2LDQwLjgwIEw0OS41MiwzOC42OCBMNTAuMDksMzYuNTQgTDUwLjg5LDM0LjQ2IEw1MS45MywzMi41MSBMNTMuMjEsMzAuNzkgTDU0LjcwLDI5LjM2IEw1Ni4zNiwyOC4yOSBMNTguMTUsMjcuNjIgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuMSIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PHBhdGggZD0iTTE3LjUgMzkuNSBWMjcuNSBBMTAgMTAgMCAwIDEgMjcuNSAxNy41IEgzOS41IE04MC41IDE3LjUgSDkyLjUgQTEwIDEwIDAgMCAxIDEwMi41IDI3LjUgVjM5LjUgTTE3LjUgODAuNSBWOTIuNSBBMTAgMTAgMCAwIDAgMjcuNSAxMDIuNSBIMzkuNSBNODAuNSAxMDIuNSBIOTIuNSBBMTAgMTAgMCAwIDAgMTAyLjUgOTIuNSBWODAuNSIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+IDwvbWFzaz4gPGcgZmlsdGVyPSJ1cmwoI3ZpX2Rfc2gpIj4gPGcgbWFzaz0idXJsKCN2aV9kX20pIj4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjdmlfZF9nMSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjdmlfZF93YXJtKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCN2aV9kX2Nvb2wpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3ZpX2Rfc2FnZSkiLz4gPC9nPiA8L2c+PC9zdmc+",vn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJ3dF9sX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRkZGRkYiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRjZGN0ZBIi8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0id3RfbF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIvPiA8c3RvcCBvZmZzZXQ9IjQ2JSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiM3RTkxOTAiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJ3dF9sX3dhcm0iIGN4PSIyNCUiIGN5PSI3OCUiIHI9IjQ4JSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNBODdGNUYiIHN0b3Atb3BhY2l0eT0iMC45NiIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iIzcyNEE0RSIgc3RvcC1vcGFjaXR5PSIwLjcyIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzEzMjAzRSIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0id3RfbF9jb29sIiBjeD0iODAlIiBjeT0iNjglIiByPSI0NiUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjM0M2Q0E2IiBzdG9wLW9wYWNpdHk9IjAuOTIiLz4gPHN0b3Agb2Zmc2V0PSI1NSUiIHN0b3AtY29sb3I9IiMyQzRGODIiIHN0b3Atb3BhY2l0eT0iMC41OCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMxMzIwM0UiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9Ind0X2xfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzhFQThBMCIgc3RvcC1vcGFjaXR5PSIwLjg4Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzIyMzU1RCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9Ind0X2xfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMi4wIiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiM1QjUyNjgiIGZsb29kLW9wYWNpdHk9IjAuMjAiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjd3RfbF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMCwwLDAsMC4wOSkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJ3dF9sX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8Zz4gPHBhdGggZD0iTTU4LjAwLDIyLjIwIEw2MC4wNywyMi40MyBMNjIuMDksMjMuMTIgTDYzLjk4LDI0LjIzIEw2NS43MSwyNS43MyBMNjcuMjMsMjcuNTYgTDY4LjUxLDI5LjY1IEw2OS41NCwzMS45MyBMNzAuMzMsMzQuMzEgTDcwLjg4LDM2LjcyIEw3MS4yMywzOS4wOSBMNzEuNDIsNDEuMzQgTDcxLjUwLDQzLjQyIEw3MS41NCw0NS4yOCBMNzEuNTksNDYuOTEgTDcxLjcyLDQ4LjI4IEw3MS45OSw0OS40MCBMNzIuNDYsNTAuMjkgTDczLjE1LDUwLjk5IEw3NC4xMSw1MS41NCBMNzUuMzQsNTEuOTkgTDc2Ljg0LDUyLjQwIEw3OC41OCw1Mi44NCBMODAuNTQsNTMuMzUgTDgyLjY2LDUzLjk5IEw4NC44Nyw1NC44MCBMODcuMTAsNTUuODEgTDg5LjI4LDU3LjA1IEw5MS4zMyw1OC41MCBMOTMuMTYsNjAuMTYgTDk0LjcwLDYyLjAwIEw5NS44OCw2My45OSBMOTYuNjcsNjYuMDYgTDk3LjAyLDY4LjE4IEw5Ni45Miw3MC4yNyBMOTYuMzYsNzIuMjggTDk1LjM2LDc0LjE0IEw5My45Niw3NS44MCBMOTIuMjAsNzcuMjMgTDkwLjE1LDc4LjM4IEw4Ny44OCw3OS4yNSBMODUuNDYsNzkuODMgTDgyLjk2LDgwLjE0IEw4MC40OCw4MC4yMCBMNzguMDYsODAuMDYgTDc1Ljc4LDc5Ljc4IEw3My42OCw3OS40MSBMNzEuNzgsNzkuMDIgTDcwLjEyLDc4LjY5IEw2OC42OSw3OC40NyBMNjcuNDgsNzguNDIgTDY2LjQ2LDc4LjYwIEw2NS41OSw3OS4wNCBMNjQuODIsNzkuNzcgTDY0LjEwLDgwLjc5IEw2My4zOCw4Mi4wOCBMNjIuNjAsODMuNjIgTDYxLjcwLDg1LjM3IEw2MC42Niw4Ny4yNiBMNTkuNDMsODkuMjMgTDU4LjAwLDkxLjIwIEw1Ni4zNyw5My4wOSBMNTQuNTUsOTQuODIgTDUyLjU3LDk2LjMxIEw1MC40NSw5Ny41MCBMNDguMjcsOTguMzMgTDQ2LjA2LDk4Ljc1IEw0My44OSw5OC43NSBMNDEuODQsOTguMzEgTDM5Ljk1LDk3LjQzIEwzOC4yOCw5Ni4xNiBMMzYuODksOTQuNTEgTDM1LjgwLDkyLjU2IEwzNS4wMyw5MC4zNiBMMzQuNjAsODcuOTkgTDM0LjQ4LDg1LjUyIEwzNC42Niw4My4wMSBMMzUuMDksODAuNTUgTDM1LjcyLDc4LjE5IEwzNi40OCw3NS45OCBMMzcuMzAsNzMuOTUgTDM4LjEyLDcyLjEzIEwzOC44NSw3MC41MyBMMzkuNDQsNjkuMTMgTDM5LjgyLDY3LjkxIEwzOS45NSw2Ni44NCBMMzkuNzksNjUuODcgTDM5LjM0LDY0Ljk2IEwzOC41OSw2NC4wNCBMMzcuNTYsNjMuMDcgTDM2LjMwLDYyLjAwIEwzNC44NCw2MC43OSBMMzMuMjUsNTkuNDAgTDMxLjYwLDU3LjgyIEwyOS45OCw1Ni4wNCBMMjguNDYsNTQuMDggTDI3LjExLDUxLjk2IEwyNi4wMiw0OS43MiBMMjUuMjMsNDcuNDEgTDI0LjgwLDQ1LjA4IEwyNC43Niw0Mi44MSBMMjUuMTMsNDAuNjUgTDI1LjkxLDM4LjY4IEwyNy4wNywzNi45NiBMMjguNTksMzUuNTIgTDMwLjQzLDM0LjQzIEwzMi41MSwzMy42OSBMMzQuNzksMzMuMzMgTDM3LjE3LDMzLjM0IEwzOS42MSwzMy42OCBMNDIuMDMsMzQuMzQgTDQ0LjM3LDM1LjI0IEw0Ni41NywzNi4zNCBMNDguNjEsMzcuNTUgTDUwLjQ2LDM4LjgxIEw1Mi4xMSw0MC4wMyBMNTMuNTcsNDEuMTQgTDU0Ljg1LDQyLjA5IEw1NS45OCw0Mi44MCBMNTcuMDIsNDMuMjUgTDU4LjAwLDQzLjQwIEw1OC45OCw0My4yNSBMNjAuMDIsNDIuODAgTDYxLjE1LDQyLjA5IEw2Mi40Myw0MS4xNCBMNjMuODksNDAuMDMgTDY1LjU0LDM4LjgxIEw2Ny4zOSwzNy41NSBMNjkuNDMsMzYuMzQgTDcxLjYzLDM1LjI0IEw3My45NywzNC4zNCBMNzYuMzksMzMuNjggTDc4LjgzLDMzLjM0IEw4MS4yMSwzMy4zMyBMODMuNDksMzMuNjkgTDg1LjU3LDM0LjQzIEw4Ny40MSwzNS41MiBMODguOTMsMzYuOTYgTDkwLjA5LDM4LjY4IEw5MC44Nyw0MC42NSBMOTEuMjQsNDIuODEgTDkxLjIwLDQ1LjA4IEw5MC43Nyw0Ny40MSBMODkuOTgsNDkuNzIgTDg4Ljg5LDUxLjk2IEw4Ny41NCw1NC4wOCBMODYuMDIsNTYuMDQgTDg0LjQwLDU3LjgyIEw4Mi43NSw1OS40MCBMODEuMTYsNjAuNzkgTDc5LjcwLDYyLjAwIEw3OC40NCw2My4wNyBMNzcuNDEsNjQuMDQgTDc2LjY2LDY0Ljk2IEw3Ni4yMSw2NS44NyBMNzYuMDUsNjYuODQgTDc2LjE4LDY3LjkxIEw3Ni41Niw2OS4xMyBMNzcuMTUsNzAuNTMgTDc3Ljg4LDcyLjEzIEw3OC43MCw3My45NSBMNzkuNTIsNzUuOTggTDgwLjI4LDc4LjE5IEw4MC45MSw4MC41NSBMODEuMzQsODMuMDEgTDgxLjUyLDg1LjUyIEw4MS40MCw4Ny45OSBMODAuOTcsOTAuMzYgTDgwLjIwLDkyLjU2IEw3OS4xMSw5NC41MSBMNzcuNzIsOTYuMTYgTDc2LjA1LDk3LjQzIEw3NC4xNiw5OC4zMSBMNzIuMTEsOTguNzUgTDY5Ljk0LDk4Ljc1IEw2Ny43Myw5OC4zMyBMNjUuNTUsOTcuNTAgTDYzLjQzLDk2LjMxIEw2MS40NSw5NC44MiBMNTkuNjMsOTMuMDkgTDU4LjAwLDkxLjIwIEw1Ni41Nyw4OS4yMyBMNTUuMzQsODcuMjYgTDU0LjMwLDg1LjM3IEw1My40MCw4My42MiBMNTIuNjIsODIuMDggTDUxLjkwLDgwLjc5IEw1MS4xOCw3OS43NyBMNTAuNDEsNzkuMDQgTDQ5LjU0LDc4LjYwIEw0OC41Miw3OC40MiBMNDcuMzEsNzguNDcgTDQ1Ljg4LDc4LjY5IEw0NC4yMiw3OS4wMiBMNDIuMzIsNzkuNDEgTDQwLjIyLDc5Ljc4IEwzNy45NCw4MC4wNiBMMzUuNTIsODAuMjAgTDMzLjA0LDgwLjE0IEwzMC41NCw3OS44MyBMMjguMTIsNzkuMjUgTDI1Ljg1LDc4LjM4IEwyMy44MCw3Ny4yMyBMMjIuMDQsNzUuODAgTDIwLjY0LDc0LjE0IEwxOS42NCw3Mi4yOCBMMTkuMDgsNzAuMjcgTDE4Ljk4LDY4LjE4IEwxOS4zMyw2Ni4wNiBMMjAuMTIsNjMuOTkgTDIxLjMwLDYyLjAwIEwyMi44NCw2MC4xNiBMMjQuNjcsNTguNTAgTDI2LjcyLDU3LjA1IEwyOC45MCw1NS44MSBMMzEuMTMsNTQuODAgTDMzLjM0LDUzLjk5IEwzNS40Niw1My4zNSBMMzcuNDIsNTIuODQgTDM5LjE2LDUyLjQwIEw0MC42Niw1MS45OSBMNDEuODksNTEuNTQgTDQyLjg1LDUwLjk5IEw0My41NCw1MC4yOSBMNDQuMDEsNDkuNDAgTDQ0LjI4LDQ4LjI4IEw0NC40MSw0Ni45MSBMNDQuNDYsNDUuMjggTDQ0LjUwLDQzLjQyIEw0NC41OCw0MS4zNCBMNDQuNzcsMzkuMDkgTDQ1LjEyLDM2LjcyIEw0NS42NywzNC4zMSBMNDYuNDYsMzEuOTMgTDQ3LjQ5LDI5LjY1IEw0OC43NywyNy41NiBMNTAuMjksMjUuNzMgTDUyLjAyLDI0LjIzIEw1My45MSwyMy4xMiBMNTUuOTMsMjIuNDMgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuNyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+IDwhLS0gQ2xlYW4gd2VkZ2UgY3V0b3V0IHJlbW92aW5nIHRoZSB1cHBlci1yaWdodCBwZXRhbCBjbGVhbmx5IC0tPiA8cG9seWdvbiBwb2ludHM9IjUwLDY4IDc4LDI0IDExNCwyMiAxMTQsNjIgNjQsNzQiIGZpbGw9IiMwMDAiLz4gPCEtLSBDcmlzcCBhbmdsZWQgQXBwbGUgUGVuY2lsIC0tPiA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NSwgNDcpIHJvdGF0ZSgtMzgpIj4gPHJlY3QgeD0iLTE1LjUiIHk9Ii00LjYiIHdpZHRoPSIzMyIgaGVpZ2h0PSI5LjIiIHJ4PSIxLjYiIGZpbGw9IiNmZmYiLz4gPHJlY3QgeD0iMjEuMCIgeT0iLTQuNiIgd2lkdGg9IjcuNiIgaGVpZ2h0PSI5LjIiIHJ4PSIzLjgiIGZpbGw9IiNmZmYiLz4gPHBhdGggZD0iTS0xNS41IC00LjYgTC0yNy41IDAgTC0xNS41IDQuNiBaIiBmaWxsPSIjZmZmIi8+IDwvZz4gPC9nPiA8L21hc2s+IDxnIGZpbHRlcj0idXJsKCN3dF9sX3NoKSI+IDxnIG1hc2s9InVybCgjd3RfbF9tKSI+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3d0X2xfZzEpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3d0X2xfd2FybSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjd3RfbF9jb29sKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCN3dF9sX3NhZ2UpIi8+IDwvZz4gPC9nPjwvc3ZnPg==",yn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj48ZGVmcz4gPGxpbmVhckdyYWRpZW50IGlkPSJ3dF9kX2JnIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMyNTI1MjkiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTUxNTE4Ii8+IDwvbGluZWFyR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0id3RfZF9nMSIgeDE9IjUwJSIgeTE9IjQlIiB4Mj0iNTAlIiB5Mj0iOTYlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIvPiA8c3RvcCBvZmZzZXQ9IjUwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNCOUQwQ0MiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJ3dF9kX3dhcm0iIGN4PSIyMiUiIGN5PSI3NiUiIHI9IjUyJSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNFN0E3OEEiIHN0b3Atb3BhY2l0eT0iMC45OCIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iI0UyQjlBOCIgc3RvcC1vcGFjaXR5PSIwLjY1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0YyRjZGQyIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0id3RfZF9jb29sIiBjeD0iODAlIiBjeT0iNjYlIiByPSI0OCUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjODdCNkY1IiBzdG9wLW9wYWNpdHk9IjAuOTUiLz4gPHN0b3Agb2Zmc2V0PSI2MCUiIHN0b3AtY29sb3I9IiNBNkNCRjgiIHN0b3Atb3BhY2l0eT0iMC41MiIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGMkY2RkMiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9Ind0X2Rfc2FnZSIgY3g9IjU2JSIgY3k9Ijg4JSIgcj0iMzglIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0M0REJEMCIgc3RvcC1vcGFjaXR5PSIwLjg1Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0M4RENGNCIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxmaWx0ZXIgaWQ9Ind0X2Rfc2giIHg9Ii0xOCUiIHk9Ii0xOCUiIHdpZHRoPSIxMzYlIiBoZWlnaHQ9IjEzNiUiPiA8ZmVEcm9wU2hhZG93IGR4PSIwIiBkeT0iMS44IiBzdGREZXZpYXRpb249IjIuNCIgZmxvb2QtY29sb3I9IiMwMDAwMDAiIGZsb29kLW9wYWNpdHk9IjAuNDgiLz4gPC9maWx0ZXI+PC9kZWZzPjxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9InVybCgjd3RfZF9iZykiLz48cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJub25lIiBzdHJva2U9InJnYmEoMjU1LDI1NSwyNTUsMC4xNCkiIHN0cm9rZS13aWR0aD0iMS40Ii8+IDxtYXNrIGlkPSJ3dF9kX20iPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzAwMCIvPiA8Zz4gPHBhdGggZD0iTTU4LjAwLDIyLjIwIEw2MC4wNywyMi40MyBMNjIuMDksMjMuMTIgTDYzLjk4LDI0LjIzIEw2NS43MSwyNS43MyBMNjcuMjMsMjcuNTYgTDY4LjUxLDI5LjY1IEw2OS41NCwzMS45MyBMNzAuMzMsMzQuMzEgTDcwLjg4LDM2LjcyIEw3MS4yMywzOS4wOSBMNzEuNDIsNDEuMzQgTDcxLjUwLDQzLjQyIEw3MS41NCw0NS4yOCBMNzEuNTksNDYuOTEgTDcxLjcyLDQ4LjI4IEw3MS45OSw0OS40MCBMNzIuNDYsNTAuMjkgTDczLjE1LDUwLjk5IEw3NC4xMSw1MS41NCBMNzUuMzQsNTEuOTkgTDc2Ljg0LDUyLjQwIEw3OC41OCw1Mi44NCBMODAuNTQsNTMuMzUgTDgyLjY2LDUzLjk5IEw4NC44Nyw1NC44MCBMODcuMTAsNTUuODEgTDg5LjI4LDU3LjA1IEw5MS4zMyw1OC41MCBMOTMuMTYsNjAuMTYgTDk0LjcwLDYyLjAwIEw5NS44OCw2My45OSBMOTYuNjcsNjYuMDYgTDk3LjAyLDY4LjE4IEw5Ni45Miw3MC4yNyBMOTYuMzYsNzIuMjggTDk1LjM2LDc0LjE0IEw5My45Niw3NS44MCBMOTIuMjAsNzcuMjMgTDkwLjE1LDc4LjM4IEw4Ny44OCw3OS4yNSBMODUuNDYsNzkuODMgTDgyLjk2LDgwLjE0IEw4MC40OCw4MC4yMCBMNzguMDYsODAuMDYgTDc1Ljc4LDc5Ljc4IEw3My42OCw3OS40MSBMNzEuNzgsNzkuMDIgTDcwLjEyLDc4LjY5IEw2OC42OSw3OC40NyBMNjcuNDgsNzguNDIgTDY2LjQ2LDc4LjYwIEw2NS41OSw3OS4wNCBMNjQuODIsNzkuNzcgTDY0LjEwLDgwLjc5IEw2My4zOCw4Mi4wOCBMNjIuNjAsODMuNjIgTDYxLjcwLDg1LjM3IEw2MC42Niw4Ny4yNiBMNTkuNDMsODkuMjMgTDU4LjAwLDkxLjIwIEw1Ni4zNyw5My4wOSBMNTQuNTUsOTQuODIgTDUyLjU3LDk2LjMxIEw1MC40NSw5Ny41MCBMNDguMjcsOTguMzMgTDQ2LjA2LDk4Ljc1IEw0My44OSw5OC43NSBMNDEuODQsOTguMzEgTDM5Ljk1LDk3LjQzIEwzOC4yOCw5Ni4xNiBMMzYuODksOTQuNTEgTDM1LjgwLDkyLjU2IEwzNS4wMyw5MC4zNiBMMzQuNjAsODcuOTkgTDM0LjQ4LDg1LjUyIEwzNC42Niw4My4wMSBMMzUuMDksODAuNTUgTDM1LjcyLDc4LjE5IEwzNi40OCw3NS45OCBMMzcuMzAsNzMuOTUgTDM4LjEyLDcyLjEzIEwzOC44NSw3MC41MyBMMzkuNDQsNjkuMTMgTDM5LjgyLDY3LjkxIEwzOS45NSw2Ni44NCBMMzkuNzksNjUuODcgTDM5LjM0LDY0Ljk2IEwzOC41OSw2NC4wNCBMMzcuNTYsNjMuMDcgTDM2LjMwLDYyLjAwIEwzNC44NCw2MC43OSBMMzMuMjUsNTkuNDAgTDMxLjYwLDU3LjgyIEwyOS45OCw1Ni4wNCBMMjguNDYsNTQuMDggTDI3LjExLDUxLjk2IEwyNi4wMiw0OS43MiBMMjUuMjMsNDcuNDEgTDI0LjgwLDQ1LjA4IEwyNC43Niw0Mi44MSBMMjUuMTMsNDAuNjUgTDI1LjkxLDM4LjY4IEwyNy4wNywzNi45NiBMMjguNTksMzUuNTIgTDMwLjQzLDM0LjQzIEwzMi41MSwzMy42OSBMMzQuNzksMzMuMzMgTDM3LjE3LDMzLjM0IEwzOS42MSwzMy42OCBMNDIuMDMsMzQuMzQgTDQ0LjM3LDM1LjI0IEw0Ni41NywzNi4zNCBMNDguNjEsMzcuNTUgTDUwLjQ2LDM4LjgxIEw1Mi4xMSw0MC4wMyBMNTMuNTcsNDEuMTQgTDU0Ljg1LDQyLjA5IEw1NS45OCw0Mi44MCBMNTcuMDIsNDMuMjUgTDU4LjAwLDQzLjQwIEw1OC45OCw0My4yNSBMNjAuMDIsNDIuODAgTDYxLjE1LDQyLjA5IEw2Mi40Myw0MS4xNCBMNjMuODksNDAuMDMgTDY1LjU0LDM4LjgxIEw2Ny4zOSwzNy41NSBMNjkuNDMsMzYuMzQgTDcxLjYzLDM1LjI0IEw3My45NywzNC4zNCBMNzYuMzksMzMuNjggTDc4LjgzLDMzLjM0IEw4MS4yMSwzMy4zMyBMODMuNDksMzMuNjkgTDg1LjU3LDM0LjQzIEw4Ny40MSwzNS41MiBMODguOTMsMzYuOTYgTDkwLjA5LDM4LjY4IEw5MC44Nyw0MC42NSBMOTEuMjQsNDIuODEgTDkxLjIwLDQ1LjA4IEw5MC43Nyw0Ny40MSBMODkuOTgsNDkuNzIgTDg4Ljg5LDUxLjk2IEw4Ny41NCw1NC4wOCBMODYuMDIsNTYuMDQgTDg0LjQwLDU3LjgyIEw4Mi43NSw1OS40MCBMODEuMTYsNjAuNzkgTDc5LjcwLDYyLjAwIEw3OC40NCw2My4wNyBMNzcuNDEsNjQuMDQgTDc2LjY2LDY0Ljk2IEw3Ni4yMSw2NS44NyBMNzYuMDUsNjYuODQgTDc2LjE4LDY3LjkxIEw3Ni41Niw2OS4xMyBMNzcuMTUsNzAuNTMgTDc3Ljg4LDcyLjEzIEw3OC43MCw3My45NSBMNzkuNTIsNzUuOTggTDgwLjI4LDc4LjE5IEw4MC45MSw4MC41NSBMODEuMzQsODMuMDEgTDgxLjUyLDg1LjUyIEw4MS40MCw4Ny45OSBMODAuOTcsOTAuMzYgTDgwLjIwLDkyLjU2IEw3OS4xMSw5NC41MSBMNzcuNzIsOTYuMTYgTDc2LjA1LDk3LjQzIEw3NC4xNiw5OC4zMSBMNzIuMTEsOTguNzUgTDY5Ljk0LDk4Ljc1IEw2Ny43Myw5OC4zMyBMNjUuNTUsOTcuNTAgTDYzLjQzLDk2LjMxIEw2MS40NSw5NC44MiBMNTkuNjMsOTMuMDkgTDU4LjAwLDkxLjIwIEw1Ni41Nyw4OS4yMyBMNTUuMzQsODcuMjYgTDU0LjMwLDg1LjM3IEw1My40MCw4My42MiBMNTIuNjIsODIuMDggTDUxLjkwLDgwLjc5IEw1MS4xOCw3OS43NyBMNTAuNDEsNzkuMDQgTDQ5LjU0LDc4LjYwIEw0OC41Miw3OC40MiBMNDcuMzEsNzguNDcgTDQ1Ljg4LDc4LjY5IEw0NC4yMiw3OS4wMiBMNDIuMzIsNzkuNDEgTDQwLjIyLDc5Ljc4IEwzNy45NCw4MC4wNiBMMzUuNTIsODAuMjAgTDMzLjA0LDgwLjE0IEwzMC41NCw3OS44MyBMMjguMTIsNzkuMjUgTDI1Ljg1LDc4LjM4IEwyMy44MCw3Ny4yMyBMMjIuMDQsNzUuODAgTDIwLjY0LDc0LjE0IEwxOS42NCw3Mi4yOCBMMTkuMDgsNzAuMjcgTDE4Ljk4LDY4LjE4IEwxOS4zMyw2Ni4wNiBMMjAuMTIsNjMuOTkgTDIxLjMwLDYyLjAwIEwyMi44NCw2MC4xNiBMMjQuNjcsNTguNTAgTDI2LjcyLDU3LjA1IEwyOC45MCw1NS44MSBMMzEuMTMsNTQuODAgTDMzLjM0LDUzLjk5IEwzNS40Niw1My4zNSBMMzcuNDIsNTIuODQgTDM5LjE2LDUyLjQwIEw0MC42Niw1MS45OSBMNDEuODksNTEuNTQgTDQyLjg1LDUwLjk5IEw0My41NCw1MC4yOSBMNDQuMDEsNDkuNDAgTDQ0LjI4LDQ4LjI4IEw0NC40MSw0Ni45MSBMNDQuNDYsNDUuMjggTDQ0LjUwLDQzLjQyIEw0NC41OCw0MS4zNCBMNDQuNzcsMzkuMDkgTDQ1LjEyLDM2LjcyIEw0NS42NywzNC4zMSBMNDYuNDYsMzEuOTMgTDQ3LjQ5LDI5LjY1IEw0OC43NywyNy41NiBMNTAuMjksMjUuNzMgTDUyLjAyLDI0LjIzIEw1My45MSwyMy4xMiBMNTUuOTMsMjIuNDMgWiIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjYuNyIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+IDwhLS0gQ2xlYW4gd2VkZ2UgY3V0b3V0IHJlbW92aW5nIHRoZSB1cHBlci1yaWdodCBwZXRhbCBjbGVhbmx5IC0tPiA8cG9seWdvbiBwb2ludHM9IjUwLDY4IDc4LDI0IDExNCwyMiAxMTQsNjIgNjQsNzQiIGZpbGw9IiMwMDAiLz4gPCEtLSBDcmlzcCBhbmdsZWQgQXBwbGUgUGVuY2lsIC0tPiA8ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NSwgNDcpIHJvdGF0ZSgtMzgpIj4gPHJlY3QgeD0iLTE1LjUiIHk9Ii00LjYiIHdpZHRoPSIzMyIgaGVpZ2h0PSI5LjIiIHJ4PSIxLjYiIGZpbGw9IiNmZmYiLz4gPHJlY3QgeD0iMjEuMCIgeT0iLTQuNiIgd2lkdGg9IjcuNiIgaGVpZ2h0PSI5LjIiIHJ4PSIzLjgiIGZpbGw9IiNmZmYiLz4gPHBhdGggZD0iTS0xNS41IC00LjYgTC0yNy41IDAgTC0xNS41IDQuNiBaIiBmaWxsPSIjZmZmIi8+IDwvZz4gPC9nPiA8L21hc2s+IDxnIGZpbHRlcj0idXJsKCN3dF9kX3NoKSI+IDxnIG1hc2s9InVybCgjd3RfZF9tKSI+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3d0X2RfZzEpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI3d0X2Rfd2FybSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjd3RfZF9jb29sKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCN3dF9kX3NhZ2UpIi8+IDwvZz4gPC9nPjwvc3ZnPg==",wn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj4gPGRlZnM+IDxsaW5lYXJHcmFkaWVudCBpZD0iYWNfbF9iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjOUE5QUEwIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzdFN0U4NCIvPiA8L2xpbmVhckdyYWRpZW50PiA8Y2xpcFBhdGggaWQ9ImFjX2xfYyI+PGNpcmNsZSBjeD0iNjAiIGN5PSI2MCIgcj0iMzUuNSIvPjwvY2xpcFBhdGg+IDxmaWx0ZXIgaWQ9ImFjX2xfcyIgeD0iLTE1JSIgeT0iLTE1JSIgd2lkdGg9IjEzMCUiIGhlaWdodD0iMTMwJSI+IDxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxLjQiIHN0ZERldmlhdGlvbj0iMS44IiBmbG9vZC1jb2xvcj0iIzAwMCIgZmxvb2Qtb3BhY2l0eT0iMC4xNiIvPiA8L2ZpbHRlcj4gPC9kZWZzPiA8cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJ1cmwoI2FjX2xfYmcpIi8+IDxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjA2KSIgc3Ryb2tlLXdpZHRoPSIxLjQiLz4gPGcgZmlsdGVyPSJ1cmwoI2FjX2xfcykiPiA8Y2lyY2xlIGN4PSI2MCIgY3k9IjYwIiByPSIzOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRjhGOEZBIiBzdHJva2Utd2lkdGg9IjUuNiIvPiA8ZyBjbGlwLXBhdGg9InVybCgjYWNfbF9jKSI+IDxjaXJjbGUgY3g9IjYwIiBjeT0iNDguNSIgcj0iMTMuMiIgZmlsbD0iI0Y4RjhGQSIvPiA8ZWxsaXBzZSBjeD0iNjAiIGN5PSI4NyIgcng9IjI2LjUiIHJ5PSIyMC41IiBmaWxsPSIjRjhGOEZBIi8+IDwvZz4gPC9nPiA8L3N2Zz4=",wnD="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj4gPGRlZnM+IDxsaW5lYXJHcmFkaWVudCBpZD0iYWNfZF9iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNDg0ODREIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzMwMzAzNCIvPiA8L2xpbmVhckdyYWRpZW50PiA8Y2xpcFBhdGggaWQ9ImFjX2RfYyI+PGNpcmNsZSBjeD0iNjAiIGN5PSI2MCIgcj0iMzUuNSIvPjwvY2xpcFBhdGg+IDxmaWx0ZXIgaWQ9ImFjX2RfcyIgeD0iLTE1JSIgeT0iLTE1JSIgd2lkdGg9IjEzMCUiIGhlaWdodD0iMTMwJSI+IDxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxLjQiIHN0ZERldmlhdGlvbj0iMS44IiBmbG9vZC1jb2xvcj0iIzAwMCIgZmxvb2Qtb3BhY2l0eT0iMC4xNiIvPiA8L2ZpbHRlcj4gPC9kZWZzPiA8cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJ1cmwoI2FjX2RfYmcpIi8+IDxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjE0KSIgc3Ryb2tlLXdpZHRoPSIxLjQiLz4gPGcgZmlsdGVyPSJ1cmwoI2FjX2RfcykiPiA8Y2lyY2xlIGN4PSI2MCIgY3k9IjYwIiByPSIzOCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjRjhGOEZBIiBzdHJva2Utd2lkdGg9IjUuNiIvPiA8ZyBjbGlwLXBhdGg9InVybCgjYWNfZF9jKSI+IDxjaXJjbGUgY3g9IjYwIiBjeT0iNDguNSIgcj0iMTMuMiIgZmlsbD0iI0Y4RjhGQSIvPiA8ZWxsaXBzZSBjeD0iNjAiIGN5PSI4NyIgcng9IjI2LjUiIHJ5PSIyMC41IiBmaWxsPSIjRjhGOEZBIi8+IDwvZz4gPC9nPiA8L3N2Zz4=",kn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj4gPGRlZnM+IDxsaW5lYXJHcmFkaWVudCBpZD0iZ21fbF9iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjRkZGRkZGIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0Y2RjdGQSIvPiA8L2xpbmVhckdyYWRpZW50PiA8Y2xpcFBhdGggaWQ9ImdtX2xfY2xpcCI+PHBhdGggZD0iTTYwIDE1IEM2MS4yIDE1IDYyLjIgMTYgNjIuNiAxNy40IEM2Ni42IDM4LjUgODEuNSA1My40IDEwMi42IDU3LjQgQzEwNCA1Ny44IDEwNSA1OC44IDEwNSA2MCBDMTA1IDYxLjIgMTA0IDYyLjIgMTAyLjYgNjIuNiBDODEuNSA2Ni42IDY2LjYgODEuNSA2Mi42IDEwMi42IEM2Mi4yIDEwNCA2MS4yIDEwNSA2MCAxMDUgQzU4LjggMTA1IDU3LjggMTA0IDU3LjQgMTAyLjYgQzUzLjQgODEuNSAzOC41IDY2LjYgMTcuNCA2Mi42IEMxNiA2Mi4yIDE1IDYxLjIgMTUgNjAgQzE1IDU4LjggMTYgNTcuOCAxNy40IDU3LjQgQzM4LjUgNTMuNCA1My40IDM4LjUgNTcuNCAxNy40IEM1Ny44IDE2IDU4LjggMTUgNjAgMTUgWiIvPjwvY2xpcFBhdGg+IDxsaW5lYXJHcmFkaWVudCBpZD0iZ21fbF9iYXNlIiB4MT0iMTUlIiB5MT0iNTAlIiB4Mj0iODglIiB5Mj0iNTAlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0ZCQkMwNSIvPiA8c3RvcCBvZmZzZXQ9IjQ4JSIgc3RvcC1jb2xvcj0iIzNCODJGNiIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNTYzRUIiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJnbV9sX3JlZCIgY3g9IjQ2JSIgY3k9IjIwJSIgcj0iNDQlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIvPiA8c3RvcCBvZmZzZXQ9IjU2JSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIgc3RvcC1vcGFjaXR5PSIwLjkyIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0iZ21fbF95ZWwiIGN4PSIyMCUiIGN5PSI1NCUiIHI9IjM4JSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGQkJDMDUiLz4gPHN0b3Agb2Zmc2V0PSI1NCUiIHN0b3AtY29sb3I9IiNGQUJCMDUiIHN0b3Atb3BhY2l0eT0iMC45NSIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGQkJDMDUiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9ImdtX2xfZ3JuIiBjeD0iNDYlIiBjeT0iODQlIiByPSI0NCUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzRBODUzIi8+IDxzdG9wIG9mZnNldD0iNTYlIiBzdG9wLWNvbG9yPSIjMzRBODUzIiBzdG9wLW9wYWNpdHk9IjAuOTQiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMzRBODUzIiBzdG9wLW9wYWNpdHk9IjAiLz4gPC9yYWRpYWxHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJnbV9sX2JsdSIgY3g9Ijg0JSIgY3k9IjUwJSIgcj0iNTIlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI5NzlGRiIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iIzQyODVGNCIgc3RvcC1vcGFjaXR5PSIwLjkiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNDI4NUY0IiBzdG9wLW9wYWNpdHk9IjAiLz4gPC9yYWRpYWxHcmFkaWVudD4gPGZpbHRlciBpZD0iZ21fbF9zIiB4PSItMTUlIiB5PSItMTUlIiB3aWR0aD0iMTMwJSIgaGVpZ2h0PSIxMzAlIj4gPGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjIiIHN0ZERldmlhdGlvbj0iMi4yIiBmbG9vZC1jb2xvcj0iIzQyODVGNCIgZmxvb2Qtb3BhY2l0eT0iMC4xNiIvPiA8L2ZpbHRlcj4gPC9kZWZzPiA8cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJ1cmwoI2dtX2xfYmcpIi8+IDxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDAsMCwwLjA5KSIgc3Ryb2tlLXdpZHRoPSIxLjQiLz4gPGcgZmlsdGVyPSJ1cmwoI2dtX2xfcykiPiA8ZyBjbGlwLXBhdGg9InVybCgjZ21fbF9jbGlwKSI+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2dtX2xfYmFzZSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjZ21fbF9yZWQpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2dtX2xfZ3JuKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCNnbV9sX3llbCkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjZ21fbF9ibHUpIi8+IDwvZz4gPC9nPiA8L3N2Zz4=",Pn="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMTIwIj4gPGRlZnM+IDxsaW5lYXJHcmFkaWVudCBpZD0iZ21fZF9iZyIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMjUyNTI5Ii8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzE1MTUxOCIvPiA8L2xpbmVhckdyYWRpZW50PiA8Y2xpcFBhdGggaWQ9ImdtX2RfY2xpcCI+PHBhdGggZD0iTTYwIDE1IEM2MS4yIDE1IDYyLjIgMTYgNjIuNiAxNy40IEM2Ni42IDM4LjUgODEuNSA1My40IDEwMi42IDU3LjQgQzEwNCA1Ny44IDEwNSA1OC44IDEwNSA2MCBDMTA1IDYxLjIgMTA0IDYyLjIgMTAyLjYgNjIuNiBDODEuNSA2Ni42IDY2LjYgODEuNSA2Mi42IDEwMi42IEM2Mi4yIDEwNCA2MS4yIDEwNSA2MCAxMDUgQzU4LjggMTA1IDU3LjggMTA0IDU3LjQgMTAyLjYgQzUzLjQgODEuNSAzOC41IDY2LjYgMTcuNCA2Mi42IEMxNiA2Mi4yIDE1IDYxLjIgMTUgNjAgQzE1IDU4LjggMTYgNTcuOCAxNy40IDU3LjQgQzM4LjUgNTMuNCA1My40IDM4LjUgNTcuNCAxNy40IEM1Ny44IDE2IDU4LjggMTUgNjAgMTUgWiIvPjwvY2xpcFBhdGg+IDxsaW5lYXJHcmFkaWVudCBpZD0iZ21fZF9iYXNlIiB4MT0iMTUlIiB5MT0iNTAlIiB4Mj0iODglIiB5Mj0iNTAlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0ZCQkMwNSIvPiA8c3RvcCBvZmZzZXQ9IjQ4JSIgc3RvcC1jb2xvcj0iIzNCODJGNiIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiMyNTYzRUIiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJnbV9kX3JlZCIgY3g9IjQ2JSIgY3k9IjIwJSIgcj0iNDQlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIvPiA8c3RvcCBvZmZzZXQ9IjU2JSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIgc3RvcC1vcGFjaXR5PSIwLjkyIi8+IDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iI0VBNDMzNSIgc3RvcC1vcGFjaXR5PSIwIi8+IDwvcmFkaWFsR3JhZGllbnQ+IDxyYWRpYWxHcmFkaWVudCBpZD0iZ21fZF95ZWwiIGN4PSIyMCUiIGN5PSI1NCUiIHI9IjM4JSI+IDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGQkJDMDUiLz4gPHN0b3Agb2Zmc2V0PSI1NCUiIHN0b3AtY29sb3I9IiNGQUJCMDUiIHN0b3Atb3BhY2l0eT0iMC45NSIvPiA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNGQkJDMDUiIHN0b3Atb3BhY2l0eT0iMCIvPiA8L3JhZGlhbEdyYWRpZW50PiA8cmFkaWFsR3JhZGllbnQgaWQ9ImdtX2RfZ3JuIiBjeD0iNDYlIiBjeT0iODQlIiByPSI0NCUiPiA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjMzRBODUzIi8+IDxzdG9wIG9mZnNldD0iNTYlIiBzdG9wLWNvbG9yPSIjMzRBODUzIiBzdG9wLW9wYWNpdHk9IjAuOTQiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMzRBODUzIiBzdG9wLW9wYWNpdHk9IjAiLz4gPC9yYWRpYWxHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJnbV9kX2JsdSIgY3g9Ijg0JSIgY3k9IjUwJSIgcj0iNTIlIj4gPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzI5NzlGRiIvPiA8c3RvcCBvZmZzZXQ9IjU1JSIgc3RvcC1jb2xvcj0iIzQyODVGNCIgc3RvcC1vcGFjaXR5PSIwLjkiLz4gPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjNDI4NUY0IiBzdG9wLW9wYWNpdHk9IjAiLz4gPC9yYWRpYWxHcmFkaWVudD4gPGZpbHRlciBpZD0iZ21fZF9zIiB4PSItMTUlIiB5PSItMTUlIiB3aWR0aD0iMTMwJSIgaGVpZ2h0PSIxMzAlIj4gPGZlRHJvcFNoYWRvdyBkeD0iMCIgZHk9IjIiIHN0ZERldmlhdGlvbj0iMi4yIiBmbG9vZC1jb2xvcj0iIzQyODVGNCIgZmxvb2Qtb3BhY2l0eT0iMC4xNiIvPiA8L2ZpbHRlcj4gPC9kZWZzPiA8cmVjdCB4PSIxLjUiIHk9IjEuNSIgd2lkdGg9IjExNyIgaGVpZ2h0PSIxMTciIHJ4PSIyNy41IiBmaWxsPSJ1cmwoI2dtX2RfYmcpIi8+IDxyZWN0IHg9IjEuNSIgeT0iMS41IiB3aWR0aD0iMTE3IiBoZWlnaHQ9IjExNyIgcng9IjI3LjUiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjE0KSIgc3Ryb2tlLXdpZHRoPSIxLjQiLz4gPGcgZmlsdGVyPSJ1cmwoI2dtX2RfcykiPiA8ZyBjbGlwLXBhdGg9InVybCgjZ21fZF9jbGlwKSI+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2dtX2RfYmFzZSkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjZ21fZF9yZWQpIi8+IDxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2dtX2RfZ3JuKSIvPiA8cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgZmlsbD0idXJsKCNnbV9kX3llbCkiLz4gPHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIGZpbGw9InVybCgjZ21fZF9ibHUpIi8+IDwvZz4gPC9nPiA8L3N2Zz4=";
var In=`
:root{
  color-scheme:light dark;
  --bg:#F2F2F7;
  --bg-glow:radial-gradient(120% 55% at 50% -10%,rgba(0,122,255,.045),transparent 65%);
  --card:rgba(255,255,255,.94);
  --card-rim:rgba(255,255,255,.9);
  --card-shadow:0 .5px 1px rgba(0,0,0,.04),0 2px 10px rgba(0,0,0,.025),inset 0 .5px 0 var(--card-rim);
  --tap:rgba(120,120,128,.12);
  --text:#000000;
  --muted:rgba(60,60,67,.6);
  --faint:rgba(60,60,67,.28);
  --placeholder:rgba(60,60,67,.35);
  --line:rgba(60,60,67,.16);
  --accent:#007AFF;
  --on-accent:#FFFFFF;
  --soft:rgba(0,122,255,.11);
  --good:#248A3D;
  --good-fill:#34C759;
  --bad:#D70015;
  --bad-bg:rgba(255,59,48,.1);
  --bad-fill:#FF3B30;
  --thin:rgba(120,120,128,.12);
  --switch-off:rgba(120,120,128,.22);

  /* iOS 26 Liquid Glass Tokens (Light) */
  --appbar-glass:rgba(242,242,247,.72);
  --dock-bg:linear-gradient(180deg,rgba(255,255,255,.76) 0%,rgba(248,250,255,.64) 100%);
  --dock-rim:rgba(255,255,255,.92);
  --dock-shadow:0 10px 32px rgba(0,0,0,.10),0 2px 8px rgba(0,0,0,.05),inset 0 1px 0 rgba(255,255,255,.98),inset 0 -.5px 0 rgba(0,0,0,.06);
  --pill-glass:linear-gradient(180deg,rgba(255,255,255,.95) 0%,rgba(240,245,255,.78) 100%);
  --pill-shadow:0 2px 10px rgba(0,0,0,.08),0 .5px 2px rgba(0,0,0,.05),inset 0 1px 0 rgba(255,255,255,1);
  --glass-thumb:linear-gradient(180deg,rgba(255,255,255,.97) 0%,rgba(243,247,255,.86) 100%);
  --glass-thumb-active:linear-gradient(180deg,rgba(255,255,255,.46) 0%,rgba(235,244,255,.26) 100%);
  --glass-thumb-rim:rgba(255,255,255,.95);
  --glass-thumb-shadow:0 2.5px 8px rgba(0,0,0,.17),0 .5px 1.5px rgba(0,0,0,.08),inset 0 1.2px 0 rgba(255,255,255,1),inset 0 -.6px 1px rgba(0,0,0,.07);
  --glass-thumb-shadow-active:0 5px 16px rgba(0,122,255,.22),0 1.5px 5px rgba(0,0,0,.14),inset 0 1.5px 1.5px rgba(255,255,255,1),inset 0 -1px 2px rgba(255,255,255,.55);
  --sheet-bg:rgba(242,242,247,.88);
  --sheet-card:#FFFFFF;
  --alert-bg:rgba(252,252,255,.82);
  --overlay:rgba(0,0,0,.28);
  --toast:rgba(28,28,30,.86);
  --radius-card:20px;
  --tab-h:60px;
  --side-w:244px;
}
@media (prefers-color-scheme:dark){
  :root{
    --bg:#000000;
    --bg-glow:radial-gradient(120% 55% at 50% -10%,rgba(10,132,255,.09),transparent 65%);
    --card:rgba(28,28,30,.94);
    --card-rim:rgba(255,255,255,.08);
    --card-shadow:0 1px 2px rgba(0,0,0,.35),inset 0 .5px 0 var(--card-rim);
    --tap:rgba(255,255,255,.09);
    --text:#FFFFFF;
    --muted:rgba(235,235,245,.58);
    --faint:rgba(235,235,245,.3);
    --placeholder:rgba(235,235,245,.34);
    --line:rgba(84,84,88,.54);
    --accent:#0A84FF;
    --on-accent:#FFFFFF;
    --soft:rgba(10,132,255,.2);
    --good:#30D158;
    --good-fill:#30D158;
    --bad:#FF453A;
    --bad-bg:rgba(255,69,58,.16);
    --bad-fill:#FF453A;
    --thin:rgba(120,120,128,.28);
    --switch-off:rgba(120,120,128,.36);

    /* iOS 26 Liquid Glass Tokens (Dark) */
    --appbar-glass:rgba(10,10,12,.72);
    --dock-bg:linear-gradient(180deg,rgba(44,44,50,.72) 0%,rgba(28,28,32,.66) 100%);
    --dock-rim:rgba(255,255,255,.2);
    --dock-shadow:0 14px 36px rgba(0,0,0,.58),0 2px 10px rgba(0,0,0,.32),inset 0 .75px 0 rgba(255,255,255,.24),inset 0 -.5px 0 rgba(0,0,0,.35);
    --pill-glass:linear-gradient(180deg,rgba(255,255,255,.2) 0%,rgba(255,255,255,.11) 100%);
    --pill-shadow:0 2px 10px rgba(0,0,0,.3),inset 0 .75px 0 rgba(255,255,255,.28);
    --glass-thumb:linear-gradient(180deg,rgba(255,255,255,.95) 0%,rgba(226,232,244,.84) 100%);
    --glass-thumb-active:linear-gradient(180deg,rgba(255,255,255,.34) 0%,rgba(185,212,255,.18) 100%);
    --glass-thumb-rim:rgba(255,255,255,.6);
    --glass-thumb-shadow:0 3px 9px rgba(0,0,0,.44),inset 0 1px 0 rgba(255,255,255,.92),inset 0 -.5px 1px rgba(0,0,0,.18);
    --glass-thumb-shadow-active:0 5px 18px rgba(10,132,255,.34),0 1px 4px rgba(0,0,0,.45),inset 0 1.5px 1.2px rgba(255,255,255,.82),inset 0 -1px 2px rgba(255,255,255,.28);
    --sheet-bg:rgba(28,28,30,.88);
    --sheet-card:rgba(44,44,46,.92);
    --alert-bg:rgba(36,36,42,.82);
    --overlay:rgba(0,0,0,.54);
    --toast:rgba(44,44,48,.9);
  }
}

*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html{-webkit-text-size-adjust:100%;background-color:var(--bg);overflow-x:clip}
body{margin:0;min-height:100vh;background-color:var(--bg);background-image:var(--bg-glow);background-attachment:fixed;color:var(--text);font:17px/1.36 -apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","PingFang SC","Hiragino Sans GB",sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3,p{margin:0}
button,input,select,textarea{color:inherit;font:inherit}
button{cursor:pointer}
.ic{display:block;flex:none}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}

.shell{min-height:100vh}
.shell::after{content:"";position:fixed;right:0;bottom:0;left:0;z-index:5;height:calc(var(--tab-h) + max(14px,env(safe-area-inset-bottom)) + 20px);background:linear-gradient(to top,var(--bg) 28%,transparent);pointer-events:none}
.main{min-width:0;padding-bottom:calc(var(--tab-h) + env(safe-area-inset-bottom) + 92px)}

/* Liquid Glass Sticky Header */
.appbar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:center;min-height:calc(44px + env(safe-area-inset-top));padding:calc(env(safe-area-inset-top) + 4px) 16px 4px;background:transparent;transition:background-color .2s,box-shadow .2s}
html.scrolled .appbar{background:var(--appbar-glass);-webkit-backdrop-filter:saturate(210%) blur(26px);backdrop-filter:saturate(210%) blur(26px);box-shadow:0 .5px 0 var(--line)}
.nav-title{font-size:17px;font-weight:600;letter-spacing:-.01em;color:var(--text);opacity:0;transform:translateY(2px);transition:opacity .18s,transform .18s}
html.scrolled .nav-title{opacity:1;transform:translateY(0)}

.page{max-width:680px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-right)) 0 max(16px,env(safe-area-inset-left))}
.page-title{margin:2px 4px 16px;font-size:34px;font-weight:700;letter-spacing:-.015em;line-height:1.18;color:var(--text)}
.slot+.slot{margin-top:24px}

/* Floating iOS 26 Liquid Glass Bottom Dock (3 Spacious Tabs) */
.tabs{position:fixed;right:16px;bottom:max(12px,env(safe-area-inset-bottom));left:16px;z-index:6;display:flex;align-items:center;gap:4px;max-width:308px;height:var(--tab-h);margin:0 auto;padding:5px;border:.5px solid var(--dock-rim);border-radius:999px;background:var(--dock-bg);-webkit-backdrop-filter:saturate(240%) blur(34px);backdrop-filter:saturate(240%) blur(34px);box-shadow:var(--dock-shadow)}
.side-brand{display:none}
.tab{position:relative;display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-width:0;height:50px;padding:0 4px;border:0;border-radius:999px;background:transparent;color:var(--text);opacity:.54;font-size:10.5px;font-weight:500;letter-spacing:.01em;transition:background .22s,box-shadow .22s,color .18s,opacity .18s,transform .14s}
.tab .ico{display:grid;place-items:center;width:24px;height:22px}
.tab .ico svg{width:21px;height:21px}
.tab:active{transform:scale(.93)}
.tab[aria-current=page]{background:var(--pill-glass);box-shadow:var(--pill-shadow);color:var(--accent);opacity:1;font-weight:600}

/* Apple Settings Grouped Cards */
.card{background:transparent;border:0}
.surface{overflow:hidden;border-radius:var(--radius-card);background:var(--card);box-shadow:var(--card-shadow)}
.surface+.surface{margin-top:12px}
.surface>*+*{border-top:.5px solid var(--line)}
.card-head{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:0 16px 7px}
.card-head h2{font-size:13px;font-weight:400;line-height:1.3;color:var(--muted)}
.card-head .link{padding:0;font-size:14px;font-weight:400}
.grow{flex:1;min-width:0}
.foot{padding:7px 16px 0;font-size:13px;line-height:1.45;color:var(--muted);white-space:pre-line}
.chev{display:grid;flex:none;color:var(--faint)}

/* Apple Settings Rows & Hairline Inset Dividers */
.list{background:transparent}
.list>*{position:relative}
.list>*+*::before{content:"";position:absolute;top:0;right:0;left:16px;height:.5px;background:var(--line);pointer-events:none}
.list.icon-list>*+*::before{left:60px}
.list.boxed{overflow:hidden;border-radius:var(--radius-card);background:var(--sheet-card);box-shadow:var(--card-shadow)}
.row{display:flex;align-items:center;gap:12px;width:100%;min-height:46px;margin:0;padding:10px 16px;background:transparent}
button.row{border:0;text-align:left}
.row.block{display:block;padding:12px 16px}
.row.wait{gap:10px;font-size:15px;color:var(--muted)}
.row.pick,.row.nav-row{min-height:46px;font-size:17px;overflow-wrap:anywhere;transition:background-color .08s}
.row.pick{justify-content:space-between}
.row.pick.selected{color:var(--accent);font-weight:500}
.pick-check{display:grid;flex:none;color:var(--accent)}
.row.pick:active,.row.nav-row:active,.row.link-row:active,.row.action-cell:active,.hero.click:active{background:var(--tap)}
.row.link-row{justify-content:center;font-size:15px;font-weight:500;color:var(--accent)}
.row.action-cell{display:flex;align-items:center;gap:8px;min-height:46px;padding:11px 16px;background:transparent;color:var(--accent);font-size:17px;font-weight:400;transition:background-color .08s}
.row.action-cell.danger{color:var(--bad)}
.row.action-cell:disabled{opacity:.42;cursor:default}
.row.action-cell .action-text{flex:1;min-width:0}
.label{flex:none;font-size:17px;font-weight:400;color:var(--text)}
.row>.label{white-space:nowrap}
.field-row>.label{flex:0 0 108px}
.sub{margin-top:2px;font-size:13px;line-height:1.32;color:var(--muted)}
.value{flex:1;min-width:0;text-align:right;font-size:16.5px;color:var(--muted);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.value.accent{color:var(--accent)}

.row input[type=text],.search{display:block;flex:1;width:100%;min-width:0;height:42px;padding:0;border:0;outline:0;background:transparent;color:var(--text);font-size:16px;-webkit-appearance:none;appearance:none}
.row input[type=text]{margin:-9px 0}
.search-wrap{display:flex;align-items:center;gap:8px;margin:0 0 12px;padding:0 12px;border-radius:12px;background:var(--thin);color:var(--muted)}
.search{height:38px}
input.secret{-webkit-text-security:disc}
input::placeholder,textarea::placeholder{color:var(--placeholder)}
textarea{display:block;width:100%;min-height:140px;padding:2px 0;border:0;outline:0;resize:none;background:transparent;color:var(--text);font-size:15.5px;line-height:1.52;-webkit-appearance:none;appearance:none}
textarea[readonly]{opacity:.88}

.row.chevron{position:relative;gap:6px}
.row.chevron .picker-ic{display:grid;flex:none;color:var(--faint)}
.row.chevron select{position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;font-size:16px;-webkit-appearance:none;appearance:none}

.link{position:relative;flex:none;padding:4px 0 4px 8px;border:0;background:none;color:var(--accent);font-size:16px;font-weight:400}
.link.danger{color:var(--bad)}
.link:active{opacity:.45}
.link::after,.btn.small::after{content:"";position:absolute;inset:-6px}

.btn{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:44px;padding:0 18px;border:0;border-radius:999px;background:var(--thin);color:var(--text);font-size:16px;font-weight:500;white-space:nowrap;transition:opacity .1s}
.btn:active{opacity:.74}
.btn.primary{background:var(--accent);color:var(--on-accent);font-weight:600}
.btn.danger{background:var(--bad-fill);color:#fff;font-weight:600}
.btn.small{height:34px;padding:0 14px;font-size:14px}
.btn:disabled{opacity:.42;cursor:default}

/* Unified Crisp Vector Icons */
.logo,picture.logo{display:block;flex:none;width:29px;height:29px;overflow:visible}
picture.logo>img{display:block;width:100%;height:100%;object-fit:contain}
.chip{display:grid;flex:none;place-items:center;width:32px;height:32px}
.chip.feat-icon,.chip.ai-icon{background:transparent;border-radius:0;overflow:visible}
.chip .ai-pic,.chip .ai-pic>img{display:block;width:100%;height:100%;object-fit:contain}

/* Hero Card */
.hero{display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border:0;background:transparent;text-align:left;transition:background-color .08s}
.hero .chip{width:54px;height:54px}
.big{font-size:20px;font-weight:600;letter-spacing:-.015em;line-height:1.22;color:var(--text);overflow-wrap:anywhere}
.eyebrow{display:flex;align-items:center;gap:6px;margin-top:3px;font-size:14px;color:var(--muted)}
.dot{width:7px;height:7px;border-radius:50%;flex:none}
.dot.good{background:var(--good-fill)}
.dot.bad{background:var(--bad-fill)}
.banner{display:flex;align-items:flex-start;gap:9px;padding:10px 16px;font-size:14px}
.banner.bad{background:var(--bad-bg);color:var(--bad)}
.banner .ic{margin-top:2px}

/* Logs */
.feature-row{padding:11px 16px}
.row.log{align-items:center;padding:10px 16px}
.l1{font-size:16px;color:var(--text)}
.l2{margin-top:2px;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.err{margin-top:3px;font-size:12.5px;color:var(--bad);overflow-wrap:anywhere}
.log-status{flex:none;font-size:14px;font-weight:500}
.log-status.good{color:var(--good)}
.log-status.bad{color:var(--bad)}
.log-status.muted{color:var(--muted)}

/* ===== iOS 26 Liquid Glass Toggle Switch ===== */
.switch{position:relative;flex:none;width:58px;height:30px;padding:0;border:0;border-radius:999px;background:var(--switch-off);box-shadow:inset 0 1px 2.5px rgba(0,0,0,.1);transition:background-color .24s cubic-bezier(.22,1,.36,1)}
.switch::after{content:"";position:absolute;inset:-6px -4px}
.switch[aria-checked=true]{background:var(--good-fill);box-shadow:inset 0 1px 2px rgba(0,0,0,.08)}
.knob{position:absolute;top:2px;left:2px;width:34px;height:26px;border-radius:999px;background:var(--glass-thumb);border:.6px solid var(--glass-thumb-rim);-webkit-backdrop-filter:blur(12px) saturate(210%);backdrop-filter:blur(12px) saturate(210%);box-shadow:var(--glass-thumb-shadow);transition:transform .26s cubic-bezier(.22,1,.36,1),background .18s,box-shadow .18s}
.knob::before{content:"";position:absolute;top:1.5px;left:6px;right:6px;height:8.5px;border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.92),rgba(255,255,255,0));pointer-events:none}
.switch[aria-checked=true] .knob{transform:translateX(20px)}
.switch:active .knob{background:var(--glass-thumb-active);box-shadow:var(--glass-thumb-shadow-active);transform:scale(1.16,1.08)}
.switch[aria-checked=true]:active .knob{transform:translateX(20px) scale(1.16,1.08)}

/* ===== iOS 26 Liquid Glass Range Slider ===== */
.slider-row{padding:13px 16px 14px}
.slider-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:12px}
.slider-val{font-size:16px;font-weight:500;color:var(--muted);font-variant-numeric:tabular-nums}
.slider-wrap{display:flex;flex-direction:column;gap:6px}
.glass-slider{-webkit-appearance:none;appearance:none;width:100%;height:30px;margin:0;background:transparent;cursor:pointer;touch-action:pan-y}
.glass-slider:focus{outline:none}
.glass-slider::-webkit-slider-runnable-track{
  height:6px;border-radius:999px;
  background:linear-gradient(90deg,var(--accent) 0%,var(--accent) var(--pct,50%),var(--switch-off) var(--pct,50%),var(--switch-off) 100%);
  box-shadow:inset 0 .5px 1.5px rgba(0,0,0,.15);
}
.glass-slider::-webkit-slider-thumb{
  -webkit-appearance:none;appearance:none;
  width:42px;height:26px;margin-top:-10px;border-radius:999px;
  background:var(--glass-thumb);
  border:.75px solid var(--glass-thumb-rim);
  -webkit-backdrop-filter:blur(16px) saturate(220%);
  backdrop-filter:blur(16px) saturate(220%);
  box-shadow:var(--glass-thumb-shadow);
  transition:transform .18s cubic-bezier(.22,1,.36,1),background .18s,box-shadow .18s;
}
.glass-slider:active::-webkit-slider-thumb{
  transform:scale(1.14,1.09);
  background:var(--glass-thumb-active);
  box-shadow:var(--glass-thumb-shadow-active);
}
.glass-slider::-moz-range-track{height:6px;border-radius:999px;background:var(--switch-off)}
.glass-slider::-moz-range-progress{height:6px;border-radius:999px;background:var(--accent)}
.glass-slider::-moz-range-thumb{
  width:42px;height:26px;border-radius:999px;
  background:var(--glass-thumb);
  border:.75px solid var(--glass-thumb-rim);
  backdrop-filter:blur(16px) saturate(220%);
  box-shadow:var(--glass-thumb-shadow);
  transition:transform .18s cubic-bezier(.22,1,.36,1),background .18s,box-shadow .18s;
}
.glass-slider:active::-moz-range-thumb{
  transform:scale(1.14,1.09);
  background:var(--glass-thumb-active);
  box-shadow:var(--glass-thumb-shadow-active);
}
.slider-ticks{display:flex;justify-content:space-between;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums;padding:0 2px}

/* Liquid Glass Segmented Control */
.segmented{display:flex;flex:1;padding:3px;border-radius:999px;background:var(--thin)}
.segmented button{flex:1;height:30px;border:0;border-radius:999px;background:none;color:var(--text);font-size:14px;font-weight:500;transition:background .18s,box-shadow .18s}
.segmented button[aria-pressed=true]{background:var(--pill-glass);box-shadow:var(--pill-shadow);font-weight:600}

/* Test Result & Spinner */
.result .meta{margin-bottom:5px;font-size:13px;font-weight:500;font-variant-numeric:tabular-nums}
.result.good .meta{color:var(--good)}
.result.bad .meta{color:var(--bad)}
.result .reply{font-size:15px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}
.result.bad .reply{color:var(--bad)}
.result img{display:block;max-width:100%;height:auto;margin-top:10px;border-radius:14px}
.spin{flex:none;width:16px;height:16px;border:2px solid var(--line);border-top-color:var(--accent);border-radius:50%;animation:spin .75s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* Floating Liquid Glass Save Bar & Toast */
.savebar{position:fixed;bottom:calc(var(--tab-h) + max(12px,env(safe-area-inset-bottom)) + 12px);left:50%;z-index:8;display:flex;align-items:center;gap:8px;width:calc(100% - 32px);max-width:340px;padding:7px 8px 7px 18px;border:.5px solid var(--dock-rim);border-radius:999px;background:var(--dock-bg);-webkit-backdrop-filter:saturate(240%) blur(34px);backdrop-filter:saturate(240%) blur(34px);box-shadow:var(--dock-shadow);opacity:0;pointer-events:none;transform:translate(-50%,130%);transition:transform .24s cubic-bezier(.22,1,.36,1),opacity .16s}
.savebar.show{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
.savebar .count{flex:1;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}
.toast{position:fixed;top:calc(env(safe-area-inset-top) + 12px);left:50%;z-index:30;width:max-content;max-width:calc(100% - 32px);padding:10px 20px;border-radius:999px;background:var(--toast);-webkit-backdrop-filter:blur(26px) saturate(180%);backdrop-filter:blur(26px) saturate(180%);box-shadow:var(--dock-shadow);color:#fff;font-size:14px;font-weight:600;text-align:center;opacity:0;pointer-events:none;transform:translate(-50%,-8px);transition:opacity .16s,transform .2s cubic-bezier(.22,1,.36,1)}
.toast.show{opacity:1;transform:translate(-50%,0)}
.toast.bad{background:var(--bad)}

/* Liquid Glass Modals & Sheets */
.mask{position:fixed;inset:0;z-index:20;display:flex;justify-content:center;background:var(--overlay);animation:dim .18s ease-out}
.mask.bottom{align-items:flex-end}
.mask.center{align-items:center;padding:24px}
.dialog{width:300px;padding:22px 20px 18px;border:.5px solid var(--dock-rim);border-radius:30px;background:var(--alert-bg);-webkit-backdrop-filter:blur(44px) saturate(210%);backdrop-filter:blur(44px) saturate(210%);box-shadow:var(--dock-shadow);text-align:center;animation:pop .18s cubic-bezier(.22,1,.36,1)}
.dialog-body{padding:0 4px 18px}
.dialog h3{font-size:18px;font-weight:700;line-height:1.25}
.dialog p{margin-top:8px;font-size:14px;line-height:1.45;color:var(--muted);white-space:pre-line}
.dialog .actions{display:flex;gap:10px}
.dialog .actions .btn{flex:1;height:44px;font-weight:600}

.sheet{display:flex;flex-direction:column;width:100%;max-width:520px;max-height:86%;border-top:.5px solid var(--dock-rim);border-radius:28px 28px 0 0;background:var(--sheet-bg);-webkit-backdrop-filter:blur(36px) saturate(200%);backdrop-filter:blur(36px) saturate(200%);box-shadow:var(--dock-shadow);animation:rise .24s cubic-bezier(.22,1,.36,1)}
.sheet-head{position:relative;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:18px 16px 12px}
.sheet-head::before{content:"";position:absolute;top:7px;left:50%;width:36px;height:5px;margin-left:-18px;border-radius:2.5px;background:var(--faint)}
.sheet-head strong{font-size:17px;font-weight:600;text-align:center}
.sheet-head .link{justify-self:end;font-size:17px}
.sheet-body{padding:0 16px calc(22px + env(safe-area-inset-bottom));overflow:auto;-webkit-overflow-scrolling:touch}
.sheet-note{padding:8px 0;font-size:14px;white-space:pre-line}
.sheet-note.bad{color:var(--bad)}
@keyframes dim{from{background-color:transparent}}
@keyframes rise{from{opacity:0;transform:translateY(24px)}}
@keyframes pop{from{opacity:0;transform:scale(1.04)}}

.notice{display:block;width:calc(100% - 32px);max-width:360px;margin:calc(env(safe-area-inset-top) + 16vh) auto 24px;padding:30px 24px 26px;border-radius:24px;background:var(--card);box-shadow:var(--card-shadow);text-align:center}
.notice .logo,.notice picture.logo{width:56px;height:56px;margin:0 auto 14px}
.notice h1{font-size:20px;font-weight:600}
.notice p{margin-top:8px;font-size:15px;line-height:1.48;color:var(--muted);white-space:pre-line}

@media (min-width:600px){
  .mask.bottom{align-items:center;padding:24px}
  .sheet{border-radius:26px;border:.5px solid var(--dock-rim);animation-name:pop}
  .sheet-head{padding-top:16px}
  .sheet-head::before{display:none}
}
@media (min-width:900px){
  .shell{display:flex}
  .shell::after{display:none}
  .tabs{position:sticky;top:14px;right:auto;bottom:auto;left:auto;flex:none;flex-direction:column;align-items:stretch;justify-content:flex-start;align-self:flex-start;gap:4px;width:var(--side-w);max-width:none;height:calc(100vh - 28px);margin:14px 0 14px max(14px,env(safe-area-inset-left));padding:18px 12px;border-radius:24px}
  .side-brand{display:flex;align-items:center;gap:10px;padding:4px 10px 18px;font-size:17px;font-weight:700}
  .tab{flex:none;flex-direction:row;justify-content:flex-start;gap:11px;height:42px;padding:0 14px;font-size:15px;opacity:.78}
  .tab .ico{width:auto;height:auto;color:var(--accent)}
  .tab .ico svg{width:19px;height:19px}
  .main{flex:1;padding-bottom:48px}
  .appbar,html.scrolled .appbar{display:none}
  .page{max-width:740px;padding:24px 32px 0}
  .savebar{bottom:22px;left:calc(50% + (var(--side-w) + 14px) / 2)}
}
@media (hover:hover) and (pointer:fine){
  .tab:not([aria-current=page]):hover{background:var(--thin);opacity:1}
  .hero.click:hover,.row.action-cell:hover,.row.nav-row:hover,.row.pick:hover{background:var(--tap)}
}
@media (prefers-reduced-transparency:reduce){
  .tabs,html.scrolled .appbar,.savebar,.toast,.dialog,.sheet,.knob{-webkit-backdrop-filter:none;backdrop-filter:none}
}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;var Rn="\u82F9\u679C\u667A\u80FD",On=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Tn(e,{script:t=!1}={}){let o=t?`script-src 'nonce-${e}'; connect-src 'self'; `:"";return{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Content-Security-Policy":`default-src 'none'; style-src 'nonce-${e}'; img-src data:; ${o}base-uri 'none'; form-action 'none'; frame-ancestors 'none'`,"X-Frame-Options":"DENY","X-Content-Type-Options":"nosniff","Referrer-Policy":"no-referrer"}}var Cn=({nonce:e,body:t,script:o=""})=>`<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#f2f2f7">
<meta name="theme-color" content="#f2f2f7" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#000000" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="${Rn}">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="format-detection" content="telephone=no">
<meta name="referrer" content="no-referrer">
<link rel="icon" type="image/svg+xml" media="(prefers-color-scheme: light)" href="${Nt}">
<link rel="icon" type="image/svg+xml" media="(prefers-color-scheme: dark)" href="${Bo}">
<link rel="apple-touch-icon" href="${Nt}">${o?`
<meta name="ai-icon-eye-light" content="${xn}">
<meta name="ai-icon-eye-dark" content="${An}">
<meta name="ai-icon-pen-light" content="${vn}">
<meta name="ai-icon-pen-dark" content="${yn}">
<meta name="ai-icon-user-light" content="${wn}">
<meta name="ai-icon-user-dark" content="${wnD}">
<meta name="ai-icon-gemini-light" content="${kn}">
<meta name="ai-icon-gemini-dark" content="${Pn}">`:""}
<title>${Rn}</title>
<style nonce="${e}">${In}</style>
</head>
<body>
${t}
${o}
</body>
</html>
`,si=`<picture class="logo"><source media="(prefers-color-scheme: dark)" srcset="${Bo}"><img src="${Nt}" alt=""></picture>`,ii=({nonce:e,heading:t,lines:o})=>Cn({nonce:e,body:`<main class="notice">
${si}
<h1>${On(t)}</h1>
<p>${On(o.join(`
`))}</p>
</main>`});function Mn({token:e,nonce:t}){if(!/^[0-9a-f]+$/.test(e))throw new Error("\u4EE4\u724C\u683C\u5F0F\u4E0D\u5BF9");return Cn({nonce:t,body:`<div id="app"></div>
<div id="layer"></div>`,script:`<script nonce="${t}">(${bn.toString()})();<\/script>
<script nonce="${t}">(${hn.toString()})(${JSON.stringify({token:e,app:Ae})});<\/script>`})}var Do=({heading:e,lines:t,nonce:o})=>ii({nonce:o,heading:e,lines:t});var li="x-siri-token",ci=["\u8BF7\u8FD4\u56DE iOS\u300C\u8BBE\u7F6E\u300D>\u300C\u5343\u95EE\u300D>\u300C\u53CD\u9988\u4E0E\u7533\u8BC9\u300D\u91CD\u65B0\u6253\u5F00\u3002","\u8FD9\u4F1A\u81EA\u52A8\u751F\u6210\u65B0\u7684\u6709\u6548\u94FE\u63A5\u3002"],Nn=`https://${Ke}`,Fn=e=>T(e?.message??String(e));function pi(e){let t=/^https:\/\/[^/?#]+(\/[^?#]*)(?:\?([^#]*))?/.exec(e);if(!t)return{kind:"missing"};let[,o,n=""]=t;return o===_t?{kind:"entry"}:o===Fe?{kind:"page",token:/(?:^|&)t=([0-9a-f]+)(?:&|$)/.exec(n)?.[1]??""}:o.startsWith(`${Fe}api/`)?{kind:"api",action:o.slice(Fe.length+4)}:{kind:"missing"}}var Ft=(e,t,o)=>({response:{status:e,headers:t,body:o}}),Uo=(e,t,o,n=!1)=>Ft(e,Tn(t,{script:n}),o),Pe=(e,t)=>Ft(e,{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"},JSON.stringify(t)),Ln=()=>Fo(16);function di(){let e=`https://${Ke}${Fe}?t=${gn()}`;return U.info("\u5DF2\u8DF3\u8F6C\u5230\u8BBE\u7F6E\u9762\u677F"),Ft(302,{Location:e,"Cache-Control":"no-store"},"")}function ui(e){let t=Ln();return Lo(e)?Uo(200,t,Mn({token:e,nonce:t}),!0):(U.warn("\u9762\u677F\u94FE\u63A5\u5DF2\u8FC7\u671F\u6216\u4EE4\u724C\u4E0D\u5BF9"),Uo(403,t,Do({heading:"\u94FE\u63A5\u5DF2\u8FC7\u671F",lines:ci,nonce:t})))}async function fi(e,t){if(e.method!=="POST")return Pe(405,{ok:!1,error:"\u9700\u8981 POST \u8BF7\u6C42\u3002"});let o=H(e.headers,"sec-fetch-site");if(o&&o!=="same-origin")return Pe(403,{ok:!1,error:"\u4E0D\u5141\u8BB8\u8DE8\u7AD9\u8BF7\u6C42\u3002"});let n=H(e.headers,"origin"),a=H(e.headers,"referer");if(!(n?n===Nn:!a||a.startsWith(`${Nn}/`)))return Pe(403,{ok:!1,error:"\u4E0D\u5141\u8BB8\u8DE8\u7AD9\u8BF7\u6C42\u3002"});if(!Lo(H(e.headers,li)))return Pe(401,{ok:!1,error:"\u94FE\u63A5\u5DF2\u8FC7\u671F\uFF0C\u8BF7\u4ECE iOS\u300C\u8BBE\u7F6E\u300D\u91CD\u65B0\u6253\u5F00\u3002"});try{return Pe(200,await fn(t,e.body))}catch(i){if(i instanceof te)return Pe(i.status,{ok:!1,error:i.message});throw i}}async function Bn(){let e={kind:"missing"};try{ht(fe().LogLevel),ao();let t=globalThis.$request??{};if(e=pi(t.url??""),U.debug(`\u8BBE\u7F6E\u9762\u677F\u8BF7\u6C42\uFF1A${t.method} ${e.kind}`),e.kind==="entry")return pe(di());if(e.kind==="page")return pe(ui(e.token));if(e.kind==="api")return pe(await fi(t,e.action));pe(Ft(404,{"Content-Type":"text/plain; charset=utf-8"},"Not Found"))}catch(t){U.error(Fn(t));let o=Ln(),n=`\u9762\u677F\u9519\u8BEF\uFF1A${Fn(t)}`;pe(e.kind==="api"?Pe(500,{ok:!1,error:n}):Uo(500,o,Do({heading:"\u51FA\u9519\u4E86",lines:[n],nonce:o})))}}Bn();})();