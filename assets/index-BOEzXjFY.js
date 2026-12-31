(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))o(m);new MutationObserver(m=>{for(const v of m)if(v.type==="childList")for(const T of v.addedNodes)T.tagName==="LINK"&&T.rel==="modulepreload"&&o(T)}).observe(document,{childList:!0,subtree:!0});function f(m){const v={};return m.integrity&&(v.integrity=m.integrity),m.referrerPolicy&&(v.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?v.credentials="include":m.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function o(m){if(m.ep)return;m.ep=!0;const v=f(m);fetch(m.href,v)}})();function Ev(c){return c&&c.__esModule&&Object.prototype.hasOwnProperty.call(c,"default")?c.default:c}var Ko={exports:{}},bi={};var L1;function Av(){if(L1)return bi;L1=1;var c=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function f(o,m,v){var T=null;if(v!==void 0&&(T=""+v),m.key!==void 0&&(T=""+m.key),"key"in m){v={};for(var G in m)G!=="key"&&(v[G]=m[G])}else v=m;return m=v.ref,{$$typeof:c,type:o,key:T,ref:m!==void 0?m:null,props:v}}return bi.Fragment=u,bi.jsx=f,bi.jsxs=f,bi}var B1;function zv(){return B1||(B1=1,Ko.exports=Av()),Ko.exports}var i=zv(),Jo={exports:{}},K={};var Y1;function _v(){if(Y1)return K;Y1=1;var c=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),v=Symbol.for("react.consumer"),T=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),S=Symbol.for("react.activity"),M=Symbol.for("react.view_transition"),le=Symbol.iterator;function J(x){return x===null||typeof x!="object"?null:(x=le&&x[le]||x["@@iterator"],typeof x=="function"?x:null)}var Ee={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fe=Object.assign,ze={};function $e(x,C,Y){this.props=x,this.context=C,this.refs=ze,this.updater=Y||Ee}$e.prototype.isReactComponent={},$e.prototype.setState=function(x,C){if(typeof x!="object"&&typeof x!="function"&&x!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,x,C,"setState")},$e.prototype.forceUpdate=function(x){this.updater.enqueueForceUpdate(this,x,"forceUpdate")};function tl(){}tl.prototype=$e.prototype;function qn(x,C,Y){this.props=x,this.context=C,this.refs=ze,this.updater=Y||Ee}var Xn=qn.prototype=new tl;Xn.constructor=qn,fe(Xn,$e.prototype),Xn.isPureReactComponent=!0;var on=Array.isArray;function P(){}var oe={H:null,A:null,T:null,S:null},Vn=Object.prototype.hasOwnProperty;function Nn(x,C,Y){var q=Y.ref;return{$$typeof:c,type:x,key:C,ref:q!==void 0?q:null,props:Y}}function wn(x,C){return Nn(x.type,C,x.props)}function dn(x){return typeof x=="object"&&x!==null&&x.$$typeof===c}function wl(x){var C={"=":"=0",":":"=2"};return"$"+x.replace(/[=:]/g,function(Y){return C[Y]})}var ta=/\/+/g;function He(x,C){return typeof x=="object"&&x!==null&&x.key!=null?wl(""+x.key):C.toString(36)}function D(x){switch(x.status){case"fulfilled":return x.value;case"rejected":throw x.reason;default:switch(typeof x.status=="string"?x.then(P,P):(x.status="pending",x.then(function(C){x.status==="pending"&&(x.status="fulfilled",x.value=C)},function(C){x.status==="pending"&&(x.status="rejected",x.reason=C)})),x.status){case"fulfilled":return x.value;case"rejected":throw x.reason}}throw x}function V(x,C,Y,q,se){var ce=typeof x;(ce==="undefined"||ce==="boolean")&&(x=null);var de=!1;if(x===null)de=!0;else switch(ce){case"bigint":case"string":case"number":de=!0;break;case"object":switch(x.$$typeof){case c:case u:de=!0;break;case z:return de=x._init,V(de(x._payload),C,Y,q,se)}}if(de)return se=se(x),de=q===""?"."+He(x,0):q,on(se)?(Y="",de!=null&&(Y=de.replace(ta,"$&/")+"/"),V(se,C,Y,"",function(sl){return sl})):se!=null&&(dn(se)&&(se=wn(se,Y+(se.key==null||x&&x.key===se.key?"":(""+se.key).replace(ta,"$&/")+"/")+de)),C.push(se)),1;de=0;var L=q===""?".":q+":";if(on(x))for(var Z=0;Z<x.length;Z++)q=x[Z],ce=L+He(q,Z),de+=V(q,C,Y,ce,se);else if(Z=J(x),typeof Z=="function")for(x=Z.call(x),Z=0;!(q=x.next()).done;)q=q.value,ce=L+He(q,Z++),de+=V(q,C,Y,ce,se);else if(ce==="object"){if(typeof x.then=="function")return V(D(x),C,Y,q,se);throw C=String(x),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(x).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return de}function Q(x,C,Y){if(x==null)return x;var q=[],se=0;return V(x,q,"","",function(ce){return C.call(Y,ce,se++)}),q}function be(x){if(x._status===-1){var C=x._result,Y=C();Y.then(function(q){(x._status===0||x._status===-1)&&(x._status=1,x._result=q,Y.status===void 0&&(Y.status="fulfilled",Y.value=q))},function(q){(x._status===0||x._status===-1)&&(x._status=2,x._result=q,Y.status===void 0&&(Y.status="rejected",Y.reason=q))}),x._status===-1&&(x._status=0,x._result=Y)}if(x._status===1)return x._result.default;throw x._result}var pe=typeof reportError=="function"?reportError:function(x){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof x=="object"&&x!==null&&typeof x.message=="string"?String(x.message):String(x),error:x});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",x);return}console.error(x)};function Mn(x){var C=oe.T,Y={};Y.types=C!==null?C.types:null,oe.T=Y;try{var q=x(),se=oe.S;se!==null&&se(Y,q),typeof q=="object"&&q!==null&&typeof q.then=="function"&&q.then(P,pe)}catch(ce){pe(ce)}finally{C!==null&&Y.types!==null&&(C.types=Y.types),oe.T=C}}function il(x){var C=oe.T;if(C!==null){var Y=C.types;Y===null?C.types=[x]:Y.indexOf(x)===-1&&Y.push(x)}else Mn(il.bind(null,x))}var ia={map:Q,forEach:function(x,C,Y){Q(x,function(){C.apply(this,arguments)},Y)},count:function(x){var C=0;return Q(x,function(){C++}),C},toArray:function(x){return Q(x,function(C){return C})||[]},only:function(x){if(!dn(x))throw Error("React.Children.only expected to receive a single React element child.");return x}};return K.Activity=S,K.Children=ia,K.Component=$e,K.Fragment=f,K.Profiler=m,K.PureComponent=qn,K.StrictMode=o,K.Suspense=k,K.ViewTransition=M,K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe,K.__COMPILER_RUNTIME={__proto__:null,c:function(x){return oe.H.useMemoCache(x)}},K.addTransitionType=il,K.cache=function(x){return function(){return x.apply(null,arguments)}},K.cacheSignal=function(){return null},K.cloneElement=function(x,C,Y){if(x==null)throw Error("The argument must be a React element, but you passed "+x+".");var q=fe({},x.props),se=x.key;if(C!=null)for(ce in C.key!==void 0&&(se=""+C.key),C)!Vn.call(C,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&C.ref===void 0||(q[ce]=C[ce]);var ce=arguments.length-2;if(ce===1)q.children=Y;else if(1<ce){for(var de=Array(ce),L=0;L<ce;L++)de[L]=arguments[L+2];q.children=de}return Nn(x.type,se,q)},K.createContext=function(x){return x={$$typeof:T,_currentValue:x,_currentValue2:x,_threadCount:0,Provider:null,Consumer:null},x.Provider=x,x.Consumer={$$typeof:v,_context:x},x},K.createElement=function(x,C,Y){var q,se={},ce=null;if(C!=null)for(q in C.key!==void 0&&(ce=""+C.key),C)Vn.call(C,q)&&q!=="key"&&q!=="__self"&&q!=="__source"&&(se[q]=C[q]);var de=arguments.length-2;if(de===1)se.children=Y;else if(1<de){for(var L=Array(de),Z=0;Z<de;Z++)L[Z]=arguments[Z+2];se.children=L}if(x&&x.defaultProps)for(q in de=x.defaultProps,de)se[q]===void 0&&(se[q]=de[q]);return Nn(x,ce,se)},K.createRef=function(){return{current:null}},K.forwardRef=function(x){return{$$typeof:G,render:x}},K.isValidElement=dn,K.lazy=function(x){return{$$typeof:z,_payload:{_status:-1,_result:x},_init:be}},K.memo=function(x,C){return{$$typeof:_,type:x,compare:C===void 0?null:C}},K.startTransition=Mn,K.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()},K.use=function(x){return oe.H.use(x)},K.useActionState=function(x,C,Y){return oe.H.useActionState(x,C,Y)},K.useCallback=function(x,C){return oe.H.useCallback(x,C)},K.useContext=function(x){return oe.H.useContext(x)},K.useDebugValue=function(){},K.useDeferredValue=function(x,C){return oe.H.useDeferredValue(x,C)},K.useEffect=function(x,C){return oe.H.useEffect(x,C)},K.useEffectEvent=function(x){return oe.H.useEffectEvent(x)},K.useId=function(){return oe.H.useId()},K.useImperativeHandle=function(x,C,Y){return oe.H.useImperativeHandle(x,C,Y)},K.useInsertionEffect=function(x,C){return oe.H.useInsertionEffect(x,C)},K.useLayoutEffect=function(x,C){return oe.H.useLayoutEffect(x,C)},K.useMemo=function(x,C){return oe.H.useMemo(x,C)},K.useOptimistic=function(x,C){return oe.H.useOptimistic(x,C)},K.useReducer=function(x,C,Y){return oe.H.useReducer(x,C,Y)},K.useRef=function(x){return oe.H.useRef(x)},K.useState=function(x){return oe.H.useState(x)},K.useSyncExternalStore=function(x,C,Y){return oe.H.useSyncExternalStore(x,C,Y)},K.useTransition=function(){return oe.H.useTransition()},K.version="19.3.1",K}var q1;function rd(){return q1||(q1=1,Jo.exports=_v()),Jo.exports}var R=rd();const td=Ev(R);var Io={exports:{}},ji={},Fo={exports:{}},$o={};var X1;function kv(){return X1||(X1=1,(function(c){function u(D,V){var Q=D.length;D.push(V);e:for(;0<Q;){var be=Q-1>>>1,pe=D[be];if(0<m(pe,V))D[be]=V,D[Q]=pe,Q=be;else break e}}function f(D){return D.length===0?null:D[0]}function o(D){if(D.length===0)return null;var V=D[0],Q=D.pop();if(Q!==V){D[0]=Q;e:for(var be=0,pe=D.length,Mn=pe>>>1;be<Mn;){var il=2*(be+1)-1,ia=D[il],x=il+1,C=D[x];if(0>m(ia,Q))x<pe&&0>m(C,ia)?(D[be]=C,D[x]=Q,be=x):(D[be]=ia,D[il]=Q,be=il);else if(x<pe&&0>m(C,Q))D[be]=C,D[x]=Q,be=x;else break e}}return V}function m(D,V){var Q=D.sortIndex-V.sortIndex;return Q!==0?Q:D.id-V.id}if(c.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var v=performance;c.unstable_now=function(){return v.now()}}else{var T=Date,G=T.now();c.unstable_now=function(){return T.now()-G}}var k=[],_=[],z=1,S=null,M=3,le=!1,J=!1,Ee=!1,fe=!1,ze=typeof setTimeout=="function"?setTimeout:null,$e=typeof clearTimeout=="function"?clearTimeout:null,tl=typeof setImmediate<"u"?setImmediate:null;function qn(D){for(var V=f(_);V!==null;){if(V.callback===null)o(_);else if(V.startTime<=D)o(_),V.sortIndex=V.expirationTime,u(k,V);else break;V=f(_)}}function Xn(D){if(Ee=!1,qn(D),!J)if(f(k)!==null)J=!0,on||(on=!0,dn());else{var V=f(_);V!==null&&He(Xn,V.startTime-D)}}var on=!1,P=-1,oe=5,Vn=-1;function Nn(){return fe?!0:!(c.unstable_now()-Vn<oe)}function wn(){if(fe=!1,on){var D=c.unstable_now();Vn=D;var V=!0;try{e:{J=!1,Ee&&(Ee=!1,$e(P),P=-1),le=!0;var Q=M;try{n:{for(qn(D),S=f(k);S!==null&&!(S.expirationTime>D&&Nn());){var be=S.callback;if(typeof be=="function"){S.callback=null,M=S.priorityLevel;var pe=be(S.expirationTime<=D);if(D=c.unstable_now(),typeof pe=="function"){S.callback=pe,qn(D),V=!0;break n}S===f(k)&&o(k),qn(D)}else o(k);S=f(k)}if(S!==null)V=!0;else{var Mn=f(_);Mn!==null&&He(Xn,Mn.startTime-D),V=!1}}break e}finally{S=null,M=Q,le=!1}V=void 0}}finally{V?dn():on=!1}}}var dn;if(typeof tl=="function")dn=function(){tl(wn)};else if(typeof MessageChannel<"u"){var wl=new MessageChannel,ta=wl.port2;wl.port1.onmessage=wn,dn=function(){ta.postMessage(null)}}else dn=function(){ze(wn,0)};function He(D,V){P=ze(function(){D(c.unstable_now())},V)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(D){D.callback=null},c.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<D?Math.floor(1e3/D):5},c.unstable_getCurrentPriorityLevel=function(){return M},c.unstable_next=function(D){switch(M){case 1:case 2:case 3:var V=3;break;default:V=M}var Q=M;M=V;try{return D()}finally{M=Q}},c.unstable_requestPaint=function(){fe=!0},c.unstable_runWithPriority=function(D,V){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var Q=M;M=D;try{return V()}finally{M=Q}},c.unstable_scheduleCallback=function(D,V,Q){var be=c.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?be+Q:be):Q=be,D){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=Q+pe,D={id:z++,callback:V,priorityLevel:D,startTime:Q,expirationTime:pe,sortIndex:-1},Q>be?(D.sortIndex=Q,u(_,D),f(k)===null&&D===f(_)&&(Ee?($e(P),P=-1):Ee=!0,He(Xn,Q-be))):(D.sortIndex=pe,u(k,D),J||le||(J=!0,on||(on=!0,dn()))),D},c.unstable_shouldYield=Nn,c.unstable_wrapCallback=function(D){var V=M;return function(){var Q=M;M=V;try{return D.apply(this,arguments)}finally{M=Q}}}})($o)),$o}var V1;function Cv(){return V1||(V1=1,Fo.exports=kv()),Fo.exports}var Wo={exports:{}},Ie={};var Q1;function Ov(){if(Q1)return Ie;Q1=1;var c=rd();function u(z){var S="https://react.dev/errors/"+z;if(1<arguments.length){S+="?args[]="+encodeURIComponent(arguments[1]);for(var M=2;M<arguments.length;M++)S+="&args[]="+encodeURIComponent(arguments[M])}return"Minified React error #"+z+"; visit "+S+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var o={d:{f,r:function(){throw Error(u(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},m=Symbol.for("react.portal"),v=Symbol.for("react.recoverable"),T=Symbol.for("react.optimistic_key");function G(z,S,M){var le=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:le==null?null:le===T?T:""+le,children:z,containerInfo:S,implementation:M}}var k=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(z,S){if(z==="font")return"";if(typeof S=="string")return S==="use-credentials"?S:""}return Ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,Ie.browser=function(z){return{$$typeof:v,_reason:z}},Ie.createPortal=function(z,S){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!S||S.nodeType!==1&&S.nodeType!==9&&S.nodeType!==11)throw Error(u(299));return G(z,S,null,M)},Ie.flushSync=function(z){var S=k.T,M=o.p;try{if(k.T=null,o.p=2,z)return z()}finally{k.T=S,o.p=M,o.d.f()}},Ie.preconnect=function(z,S){typeof z=="string"&&(S?(S=S.crossOrigin,S=typeof S=="string"?S==="use-credentials"?S:"":void 0):S=null,o.d.C(z,S))},Ie.prefetchDNS=function(z){typeof z=="string"&&o.d.D(z)},Ie.preinit=function(z,S){if(typeof z=="string"&&S&&typeof S.as=="string"){var M=S.as,le=_(M,S.crossOrigin),J=typeof S.integrity=="string"?S.integrity:void 0,Ee=typeof S.fetchPriority=="string"?S.fetchPriority:void 0;M==="style"?o.d.S(z,typeof S.precedence=="string"?S.precedence:void 0,{crossOrigin:le,integrity:J,fetchPriority:Ee}):M==="script"&&o.d.X(z,{crossOrigin:le,integrity:J,fetchPriority:Ee,nonce:typeof S.nonce=="string"?S.nonce:void 0})}},Ie.preinitModule=function(z,S){if(typeof z=="string")if(typeof S=="object"&&S!==null){if(S.as==null||S.as==="script"){var M=_(S.as,S.crossOrigin);o.d.M(z,{crossOrigin:M,integrity:typeof S.integrity=="string"?S.integrity:void 0,nonce:typeof S.nonce=="string"?S.nonce:void 0,fetchPriority:typeof S.fetchPriority=="string"?S.fetchPriority:void 0})}}else S==null&&o.d.M(z)},Ie.preload=function(z,S){if(typeof z=="string"&&typeof S=="object"&&S!==null&&typeof S.as=="string"){var M=S.as,le=_(M,S.crossOrigin);o.d.L(z,M,{crossOrigin:le,integrity:typeof S.integrity=="string"?S.integrity:void 0,nonce:typeof S.nonce=="string"?S.nonce:void 0,type:typeof S.type=="string"?S.type:void 0,fetchPriority:typeof S.fetchPriority=="string"?S.fetchPriority:void 0,referrerPolicy:typeof S.referrerPolicy=="string"?S.referrerPolicy:void 0,imageSrcSet:typeof S.imageSrcSet=="string"?S.imageSrcSet:void 0,imageSizes:typeof S.imageSizes=="string"?S.imageSizes:void 0,media:typeof S.media=="string"?S.media:void 0})}},Ie.preloadModule=function(z,S){if(typeof z=="string")if(S){var M=_(S.as,S.crossOrigin);o.d.m(z,{as:typeof S.as=="string"&&S.as!=="script"?S.as:void 0,crossOrigin:M,integrity:typeof S.integrity=="string"?S.integrity:void 0,nonce:typeof S.nonce=="string"?S.nonce:void 0,fetchPriority:typeof S.fetchPriority=="string"?S.fetchPriority:void 0})}else o.d.m(z)},Ie.requestFormReset=function(z){o.d.r(z)},Ie.unstable_batchedUpdates=function(z,S){return z(S)},Ie.useFormState=function(z,S,M){return k.H.useFormState(z,S,M)},Ie.useFormStatus=function(){return k.H.useHostTransitionStatus()},Ie.version="19.3.1",Ie}var Z1;function r0(){if(Z1)return Wo.exports;Z1=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(u){console.error(u)}}return c(),Wo.exports=Ov(),Wo.exports}var K1;function Rv(){if(K1)return ji;K1=1;var c=Cv(),u=rd(),f=r0();function o(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)n+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function v(e){for(var n=e,l=n;l&&!l.alternate;)n=l,(n.flags&4098)!==0&&(e=n.return),l=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function T(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function G(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function k(e){if(v(e)!==e)throw Error(o(188))}function _(e){var n=e.alternate;if(!n){if(n=v(e),n===null)throw Error(o(188));return n!==e?null:e}for(var l=e,a=n;;){var t=l.return;if(t===null)break;var s=t.alternate;if(s===null){if(a=t.return,a!==null){l=a;continue}break}if(t.child===s.child){for(s=t.child;s;){if(s===l)return k(t),e;if(s===a)return k(t),n;s=s.sibling}throw Error(o(188))}if(l.return!==a.return)l=t,a=s;else{for(var r=!1,d=t.child;d;){if(d===l){r=!0,l=t,a=s;break}if(d===a){r=!0,a=t,l=s;break}d=d.sibling}if(!r){for(d=s.child;d;){if(d===l){r=!0,l=s,a=t;break}if(d===a){r=!0,a=s,l=t;break}d=d.sibling}if(!r)throw Error(o(189))}}if(l.alternate!==a)throw Error(o(190))}if(l.tag!==3)throw Error(o(188));return l.stateNode.current===l?e:n}function z(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=z(e),n!==null)return n;e=e.sibling}return null}function S(e,n,l,a,t,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&l(e,a,t,s)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&S(e.child,n,l,a,t,s))return!0;e=e.sibling}return!1}function M(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function le(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function J(e){var n=[null,null],l=M(e);return l===null||Ee(n,e,l.child,{foundSelf:!1}),n}function Ee(e,n,l,a){for(;l!==null;){if(l===n)a.foundSelf=!0;else if(l.tag===5||l.tag===27||l.tag===6){if(a.foundSelf)return e[1]=l,!0;e[0]=l}else if((l.tag!==22||l.memoizedState===null)&&Ee(e,n,l.child,a))return!0;l=l.sibling}return!1}function fe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var ze=null,$e=null;function tl(e,n,l){return e===l?!0:e===n?(ze=e,!0):!1}function qn(e,n,l){return e===l?($e=e,!1):e===n?($e!==null&&(ze=e),!0):!1}function Xn(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function on(e,n,l){for(var a=0,t=e;t;t=l(t))a++;t=0;for(var s=n;s;s=l(s))t++;for(;0<a-t;)e=l(e),a--;for(;0<t-a;)n=l(n),t--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=l(e),n=l(n)}return null}var P=Object.assign,oe=Symbol.for("react.element"),Vn=Symbol.for("react.transitional.element"),Nn=Symbol.for("react.portal"),wn=Symbol.for("react.fragment"),dn=Symbol.for("react.strict_mode"),wl=Symbol.for("react.profiler"),ta=Symbol.for("react.consumer"),He=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),be=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Mn=Symbol.for("react.activity"),il=Symbol.for("react.legacy_hidden"),ia=Symbol.for("react.memo_cache_sentinel"),x=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),Y=Symbol.iterator;function q(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function ce(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case wn:return"Fragment";case wl:return"Profiler";case dn:return"StrictMode";case V:return"Suspense";case Q:return"SuspenseList";case Mn:return"Activity";case x:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Nn:return"Portal";case He:return e.displayName||"Context";case ta:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case be:return n=e.displayName||null,n!==null?n:ce(e.type)||"Memo";case pe:n=e._payload,e=e._init;try{return ce(e(n))}catch{}}return null}var de=Array.isArray,L=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,sl={pending:!1,data:null,method:null,action:null},uc=[],_a=-1;function Qn(e){return{current:e}}function qe(e){0>_a||(e.current=uc[_a],uc[_a]=null,_a--)}function Se(e,n){_a++,uc[_a]=e.current,e.current=n}var Zn=Qn(null),Et=Qn(null),Tl=Qn(null),zi=Qn(null);function _i(e,n){switch(Se(Tl,n),Se(Et,e),Se(Zn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Jp(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Jp(n),e=Ip(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}qe(Zn),Se(Zn,e)}function ka(){qe(Zn),qe(Et),qe(Tl)}function fc(e){var n=e.memoizedState;n!==null&&(xt._currentValue=n.memoizedState,Se(zi,e)),n=Zn.current;var l=Ip(n,e.type);n!==l&&(Se(Et,e),Se(Zn,l))}function ki(e){Et.current===e&&(qe(Zn),qe(Et)),zi.current===e&&(qe(zi),xt._currentValue=sl)}var pc,hd;function El(e){if(pc===void 0)try{throw Error()}catch(l){var n=l.stack.trim().match(/\n( *(at )?)/);pc=n&&n[1]||"",hd=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pc+e+hd}var hc=!1;function mc(e,n){if(!e||hc)return"";hc=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch(O){var g=O}Reflect.construct(e,[],A)}else{try{A.call()}catch(O){g=O}A=!1;try{var N=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),A=!0,new e}finally{A&&(N!==void 0?Object.defineProperty(e.prototype,"props",N):delete e.prototype.props)}}}else{try{throw Error()}catch(O){g=O}(A=e())&&typeof A.catch=="function"&&A.catch(function(){})}}catch(O){if(O&&g&&typeof O.stack=="string")return[O.stack,g.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=a.DetermineComponentFrameRoot(),r=s[0],d=s[1];if(r&&d){var p=r.split(`
`),b=d.split(`
`);for(t=a=0;a<p.length&&!p[a].includes("DetermineComponentFrameRoot");)a++;for(;t<b.length&&!b[t].includes("DetermineComponentFrameRoot");)t++;if(a===p.length||t===b.length)for(a=p.length-1,t=b.length-1;1<=a&&0<=t&&p[a]!==b[t];)t--;for(;1<=a&&0<=t;a--,t--)if(p[a]!==b[t]){if(a!==1||t!==1)do if(a--,t--,0>t||p[a]!==b[t]){var w=`
`+p[a].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=a&&0<=t);break}}}finally{hc=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?El(l):""}function k0(e,n){switch(e.tag){case 26:case 27:case 5:return El(e.type);case 16:return El("Lazy");case 13:return e.child!==n&&n!==null?El("Suspense Fallback"):El("Suspense");case 19:return El("SuspenseList");case 0:case 15:return mc(e.type,!1);case 11:return mc(e.type.render,!1);case 1:return mc(e.type,!0);case 31:return El("Activity");case 30:return El("ViewTransition");default:return""}}function md(e){try{var n="",l=null;do n+=k0(e,l),l=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var vc=Object.prototype.hasOwnProperty,xc=c.unstable_scheduleCallback,gc=c.unstable_cancelCallback,C0=c.unstable_shouldYield,O0=c.unstable_requestPaint,un=c.unstable_now,R0=c.unstable_getCurrentPriorityLevel,vd=c.unstable_ImmediatePriority,xd=c.unstable_UserBlockingPriority,Ci=c.unstable_NormalPriority,M0=c.unstable_LowPriority,gd=c.unstable_IdlePriority,D0=c.log,U0=c.unstable_setDisableYieldValue,At=null,fn=null;function Al(e){if(typeof D0=="function"&&U0(e),fn&&typeof fn.setStrictMode=="function")try{fn.setStrictMode(At,e)}catch{}}var pn=Math.clz32?Math.clz32:L0,H0=Math.log,G0=Math.LN2;function L0(e){return e>>>=0,e===0?32:31-(H0(e)/G0|0)|0}var Oi=256,Ri=262144,Mi=4194304;function sa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Di(e,n,l){var a=e.pendingLanes;if(a===0)return 0;var t=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var d=a&134217727;return d!==0?(a=d&~s,a!==0?t=sa(a):(r&=d,r!==0?t=sa(r):l||(l=d&~e,l!==0&&(t=sa(l))))):(d=a&~s,d!==0?t=sa(d):r!==0?t=sa(r):l||(l=a&~e,l!==0&&(t=sa(l)))),t===0?0:n!==0&&n!==t&&(n&s)===0&&(s=t&-t,l=n&-n,s>=l||s===32&&(l&4194048)!==0)?n:t}function zt(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function yd(e,n){(n&8)!==0&&(n|=n&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=n;0<l;){var a=31-pn(l),t=1<<a;n|=e[a],l&=~t}return n}function B0(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bd(){var e=Mi;return Mi<<=1,(Mi&62914560)===0&&(Mi=4194304),e}function yc(e){for(var n=[],l=0;31>l;l++)n.push(e);return n}function _t(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Y0(e,n,l,a,t,s){var r=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var d=e.entanglements,p=e.expirationTimes,b=e.hiddenUpdates;for(l=r&~l;0<l;){var w=31-pn(l),A=1<<w;d[w]=0,p[w]=-1;var g=b[w];if(g!==null)for(b[w]=null,w=0;w<g.length;w++){var N=g[w];N!==null&&(N.lane&=-536870913)}l&=~A}a!==0&&jd(e,a,0),s!==0&&t===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~n))}function jd(e,n,l){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-pn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function Sd(e,n){var l=e.entangledLanes|=n;for(e=e.entanglements;l;){var a=31-pn(l),t=1<<a;t&n|e[a]&n&&(e[a]|=n),l&=~t}}function Nd(e,n){var l=n&-n;return l=(l&42)!==0?1:bc(l),(l&(e.suspendedLanes|n))!==0?0:l}function bc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function jc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function wd(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:O1(e.type))}function Td(e,n){var l=Z.p;try{return Z.p=e,n()}finally{Z.p=l}}var cl=Math.random().toString(36).slice(2),Xe="__reactFiber$"+cl,ln="__reactProps$"+cl,Ca="__reactContainer$"+cl,Ed="__reactEvents$"+cl,q0="__reactListeners$"+cl,X0="__reactHandles$"+cl,Ad="__reactResources$"+cl,kt="__reactMarker$"+cl,Ui="__reactLoad$"+cl;function Hi(e){delete e[Xe],delete e[ln],delete e[q0],delete e[X0]}function ca(e){var n;if(n=e[Xe])return n;for(var l=e.parentNode;l;){if(n=l[Ca]||l[Xe]){if(l=n.alternate,n.child!==null||l!==null&&l.child!==null)for(e=f1(e);e!==null;){if(l=e[Xe])return l;e=f1(e)}return n}e=l,l=e.parentNode}return null}function Oa(e){if(e=e[Xe]||e[Ca]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ct(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(o(33))}function Ra(e){var n=e[Ad];return n||(n=e[Ad]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ge(e){e[kt]=!0}function zd(e){e[Ui]=void 0}var _d=new Set,kd={};function ra(e,n){Ma(e,n),Ma(e+"Capture",n)}function Ma(e,n){for(kd[e]=n,e=0;e<n.length;e++)_d.add(n[e])}var V0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cd={},Od={};function Q0(e){return vc.call(Od,e)?!0:vc.call(Cd,e)?!1:V0.test(e)?Od[e]=!0:(Cd[e]=!0,!1)}var re=!1;function Rd(){var e=re;return re=!1,e}function Gi(e,n,l){if(Q0(n))if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,l)}}function Li(e,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,l)}}function rl(e,n,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(n,l,a)}}function hn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Md(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Z0(e,n,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var t=a.get,s=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return t.call(this)},set:function(r){l=""+r,s.call(this,r)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(r){l=""+r},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Sc(e){if(!e._valueTracker){var n=Md(e)?"checked":"value";e._valueTracker=Z0(e,n,""+e[n])}}function Dd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var l=n.getValue(),a="";return e&&(a=Md(e)?e.checked?"true":"false":e.value),e=a,e!==l?(n.setValue(e),!0):!1}var K0=/[\n"\\]/g;function Tn(e){return e.replace(K0,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Nc(e,n,l,a,t,s,r,d){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),n!=null?r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+hn(n)):e.value!==""+hn(n)&&(e.value=""+hn(n)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),n!=null?r==="number"&&e.value==n?wc(e,hn(e.value)):wc(e,hn(n)):l!=null?wc(e,hn(l)):a!=null&&e.removeAttribute("value"),t==null&&s!=null&&(e.defaultChecked=!!s),t!=null&&(e.checked=t&&typeof t!="function"&&typeof t!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+hn(d):e.removeAttribute("name")}function Ud(e,n,l,a,t,s,r,d){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),n!=null||l!=null){if(!(s!=="submit"&&s!=="reset"||n!=null)){Sc(e);return}l=l!=null?""+hn(l):"",n=n!=null?""+hn(n):l,d||n===e.value||(e.value=n),e.defaultValue=n}a=a??t,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=d?e.checked:!!a,e.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Sc(e)}function wc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Da(e,n,l,a){if(e=e.options,n){n={};for(var t=0;t<l.length;t++)n["$"+l[t]]=!0;for(l=0;l<e.length;l++)t=n.hasOwnProperty("$"+e[l].value),e[l].selected!==t&&(e[l].selected=t),t&&a&&(e[l].defaultSelected=!0)}else{for(l=""+hn(l),n=null,t=0;t<e.length;t++){if(e[t].value===l){e[t].selected=!0,a&&(e[t].defaultSelected=!0);return}n!==null||e[t].disabled||(n=e[t])}n!==null&&(n.selected=!0)}}function Hd(e,n,l){if(n!=null&&(n=""+hn(n),n!==e.value&&(e.value=n),l==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=l!=null?""+hn(l):""}function Gd(e,n,l,a){if(n==null){if(a!=null){if(l!=null)throw Error(o(92));if(de(a)){if(1<a.length)throw Error(o(93));a=a[0]}l=a}l==null&&(l=""),n=l}l=hn(n),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),Sc(e)}function Ua(e,n){if(n){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=n;return}}e.textContent=n}var J0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ld(e,n,l){var a=n.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,l):typeof l!="number"||l===0||J0.has(n)?n==="float"?e.cssFloat=l:e[n]=(""+l).trim():e[n]=l+"px"}function Bd(e,n,l){if(n!=null&&typeof n!="object")throw Error(o(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",re=!0);for(var t in n)a=n[t],n.hasOwnProperty(t)&&l[t]!==a&&(Ld(e,t,a),re=!0)}else for(var s in n)n.hasOwnProperty(s)&&Ld(e,s,n[s])}function Tc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var I0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),F0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bi(e){return F0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Kn(){}var Ec=null;function Ac(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ha=null,Ga=null;function Yd(e){var n=Oa(e);if(n&&(e=n.stateNode)){var l=e[ln]||null;e:switch(e=n.stateNode,n.type){case"input":if(Nc(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),n=l.name,l.type==="radio"&&n!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Tn(""+n)+'"][type="radio"]'),n=0;n<l.length;n++){var a=l[n];if(a!==e&&a.form===e.form){var t=a[ln]||null;if(!t)throw Error(o(90));Nc(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(n=0;n<l.length;n++)a=l[n],a.form===e.form&&Dd(a)}break e;case"textarea":Hd(e,l.value,l.defaultValue);break e;case"select":n=l.value,n!=null&&Da(e,!!l.multiple,n,!1)}}}var zc=!1;function qd(e,n,l){if(zc)return e(n,l);zc=!0;try{var a=e(n);return a}finally{if(zc=!1,(Ha!==null||Ga!==null)&&(Bs(),Ha&&(n=Ha,e=Ga,Ga=Ha=null,Yd(n),e)))for(n=0;n<e.length;n++)Yd(e[n])}}function Ot(e,n){var l=e.stateNode;if(l===null)return null;var a=l[ln]||null;if(a===null)return null;l=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(o(231,n,typeof l));return l}var ol=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_c=!1;if(ol)try{var Rt={};Object.defineProperty(Rt,"passive",{get:function(){_c=!0}}),window.addEventListener("test",Rt,Rt),window.removeEventListener("test",Rt,Rt)}catch{_c=!1}var zl=null,kc=null,Yi=null;function Xd(){if(Yi)return Yi;var e,n=kc,l=n.length,a,t="value"in zl?zl.value:zl.textContent,s=t.length;for(e=0;e<l&&n[e]===t[e];e++);var r=l-e;for(a=1;a<=r&&n[l-a]===t[s-a];a++);return Yi=t.slice(e,1<a?1-a:void 0)}function qi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Xi(){return!0}function Vd(){return!1}function We(e){function n(l,a,t,s,r){this._reactName=l,this._targetInst=t,this.type=a,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(l=e[d],this[d]=l?l(s):s[d]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Xi:Vd,this.isPropagationStopped=Vd,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Xi)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Xi)},persist:function(){},isPersistent:Xi}),n}var _l={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vi=We(_l),Mt=P({},_l,{view:0,detail:0}),$0=We(Mt),Cc,Oc,Dt,Qi=P({},Mt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dt&&(Dt&&e.type==="mousemove"?(Cc=e.screenX-Dt.screenX,Oc=e.screenY-Dt.screenY):Oc=Cc=0,Dt=e),Cc)},movementY:function(e){return"movementY"in e?e.movementY:Oc}}),Qd=We(Qi),W0=P({},Qi,{dataTransfer:0}),P0=We(W0),eh=P({},Mt,{relatedTarget:0}),Rc=We(eh),nh=P({},_l,{animationName:0,elapsedTime:0,pseudoElement:0}),lh=We(nh),ah=P({},_l,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),th=We(ah),ih=P({},_l,{data:0}),Zd=We(ih),sh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ch={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rh={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oh(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=rh[e])?!!n[e]:!1}function Mc(){return oh}var dh=P({},Mt,{key:function(e){if(e.key){var n=sh[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=qi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ch[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mc,charCode:function(e){return e.type==="keypress"?qi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),uh=We(dh),fh=P({},Qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kd=We(fh),ph=P({},_l,{submitter:0}),hh=We(ph),mh=P({},Mt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mc}),vh=We(mh),xh=P({},_l,{propertyName:0,elapsedTime:0,pseudoElement:0}),gh=We(xh),yh=P({},Qi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),bh=We(yh),jh=P({},_l,{newState:0,oldState:0,source:0}),Sh=We(jh),Nh=[9,13,27,32],Dc=ol&&"CompositionEvent"in window,Ut=null;ol&&"documentMode"in document&&(Ut=document.documentMode);var wh=ol&&"TextEvent"in window&&!Ut,Jd=ol&&(!Dc||Ut&&8<Ut&&11>=Ut),Id=" ",Fd=!1;function $d(e,n){switch(e){case"keyup":return Nh.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var La=!1;function Th(e,n){switch(e){case"compositionend":return Wd(n);case"keypress":return n.which!==32?null:(Fd=!0,Id);case"textInput":return e=n.data,e===Id&&Fd?null:e;default:return null}}function Eh(e,n){if(La)return e==="compositionend"||!Dc&&$d(e,n)?(e=Xd(),Yi=kc=zl=null,La=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Jd&&n.locale!=="ko"?null:n.data;default:return null}}var Ah={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Ah[e.type]:n==="textarea"}function eu(e,n,l,a){Ha?Ga?Ga.push(a):Ga=[a]:Ha=a,n=Zs(n,"onChange"),0<n.length&&(l=new Vi("onChange","change",null,l,a),e.push({event:l,listeners:n}))}var Ht=null,Gt=null;function zh(e){qp(e,0)}function Zi(e){var n=Ct(e);if(Dd(n))return e}function nu(e,n){if(e==="change")return n}var lu=!1;if(ol){var Uc;if(ol){var Hc="oninput"in document;if(!Hc){var au=document.createElement("div");au.setAttribute("oninput","return;"),Hc=typeof au.oninput=="function"}Uc=Hc}else Uc=!1;lu=Uc&&(!document.documentMode||9<document.documentMode)}function tu(){Ht&&(Ht.detachEvent("onpropertychange",iu),Gt=Ht=null)}function iu(e){if(e.propertyName==="value"&&Zi(Gt)){var n=[];eu(n,Gt,e,Ac(e)),qd(zh,n)}}function _h(e,n,l){e==="focusin"?(tu(),Ht=n,Gt=l,Ht.attachEvent("onpropertychange",iu)):e==="focusout"&&tu()}function kh(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zi(Gt)}function Ch(e,n){if(e==="click")return Zi(n)}function Oh(e,n){if(e==="input"||e==="change")return Zi(n)}function Rh(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var mn=typeof Object.is=="function"?Object.is:Rh;function Lt(e,n){if(mn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var l=Object.keys(e),a=Object.keys(n);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var t=l[a];if(!vc.call(n,t)||!mn(e[t],n[t]))return!1}return!0}function Gc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function su(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cu(e,n){var l=su(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=n&&a>=n)return{node:l,offset:n-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=su(l)}}function ru(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ru(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ou(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Gc(e.document);n instanceof e.HTMLIFrameElement;){try{var l=typeof n.contentWindow.location.href=="string"}catch{l=!1}if(l)e=n.contentWindow;else break;n=Gc(e.document)}return n}function Lc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Mh=ol&&"documentMode"in document&&11>=document.documentMode,Ba=null,Bc=null,Bt=null,Yc=!1;function du(e,n,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Yc||Ba==null||Ba!==Gc(a)||(a=Ba,"selectionStart"in a&&Lc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Bt&&Lt(Bt,a)||(Bt=a,a=Zs(Bc,"onSelect"),0<a.length&&(n=new Vi("onSelect","select",null,n,l),e.push({event:n,listeners:a}),n.target=Ba)))}function oa(e,n){var l={};return l[e.toLowerCase()]=n.toLowerCase(),l["Webkit"+e]="webkit"+n,l["Moz"+e]="moz"+n,l}var Ya={animationend:oa("Animation","AnimationEnd"),animationiteration:oa("Animation","AnimationIteration"),animationstart:oa("Animation","AnimationStart"),transitionrun:oa("Transition","TransitionRun"),transitionstart:oa("Transition","TransitionStart"),transitioncancel:oa("Transition","TransitionCancel"),transitionend:oa("Transition","TransitionEnd")},qc={},uu={};ol&&(uu=document.createElement("div").style,"AnimationEvent"in window||(delete Ya.animationend.animation,delete Ya.animationiteration.animation,delete Ya.animationstart.animation),"TransitionEvent"in window||delete Ya.transitionend.transition);function da(e){if(qc[e])return qc[e];if(!Ya[e])return e;var n=Ya[e],l;for(l in n)if(n.hasOwnProperty(l)&&l in uu)return qc[e]=n[l];return e}var fu=da("animationend"),pu=da("animationiteration"),hu=da("animationstart"),Dh=da("transitionrun"),Uh=da("transitionstart"),Hh=da("transitioncancel"),mu=da("transitionend"),vu=new Map,Xc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xc.push("scrollEnd");function Dn(e,n){vu.set(e,n),ra(n,[e])}var Gh=0;function dl(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Ln.identifierPrefix;var l=Gh++;return e="_"+e+"t_"+l.toString(32)+"_",n.autoName=e}function xu(e){if(e==null||typeof e=="string")return e;var n=null,l=ct;if(l!==null)for(var a=0;a<l.length;a++){var t=e[l[a]];if(t!=null){if(t==="none")return"none";n=n==null?t:n+(" "+t)}}return n??e.default}function ul(e,n){return e=xu(e),n=xu(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Ki=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},En=[],qa=0,Vc=0;function Ji(){for(var e=qa,n=Vc=qa=0;n<e;){var l=En[n];En[n++]=null;var a=En[n];En[n++]=null;var t=En[n];En[n++]=null;var s=En[n];if(En[n++]=null,a!==null&&t!==null){var r=a.pending;r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t}s!==0&&gu(l,t,s)}}function Ii(e,n,l,a){En[qa++]=e,En[qa++]=n,En[qa++]=l,En[qa++]=a,Vc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Qc(e,n,l,a){return Ii(e,n,l,a),Fi(e)}function ua(e,n){return Ii(e,null,null,n),Fi(e)}function gu(e,n,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var t=!1,s=e.return;s!==null;)s.childLanes|=l,a=s.alternate,a!==null&&(a.childLanes|=l),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(t=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,t&&n!==null&&(t=31-pn(l),e=s.hiddenUpdates,a=e[t],a===null?e[t]=[n]:a.push(n),n.lane=l|536870912),s):null}function Fi(e){if(50<ri)throw ri=0,Ls=null,Error(o(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Xa={};function Lh(e,n,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function an(e,n,l,a){return new Lh(e,n,l,a)}function Zc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function fl(e,n){var l=e.alternate;return l===null?(l=an(e.tag,n,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=n,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&1206910976,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,n=e.dependencies,l.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function yu(e,n){e.flags&=1206910978;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,n=l.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function $i(e,n,l,a,t,s){var r=0;if(a=e,typeof a=="function")Zc(a)&&(r=1);else if(typeof a=="string")r=pv(e,l,Zn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Mn:return e=an(31,l,n,t),e.elementType=Mn,e.lanes=s,e;case wn:return fa(l.children,t,s,n);case dn:r=8,t|=24;break;case wl:return e=an(12,l,n,t|2),e.elementType=wl,e.lanes=s,e;case V:return e=an(13,l,n,t),e.elementType=V,e.lanes=s,e;case Q:return e=an(19,l,n,t),e.elementType=Q,e.lanes=s,e;case il:case x:return e=t|32,e=an(30,l,n,e),e.elementType=x,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case He:r=10;break e;case ta:r=9;break e;case D:r=11;break e;case be:r=14;break e;case pe:r=16,a=null;break e}r=29,l=Error(o(130,e===null?"null":typeof e,"")),a=null}return n=an(r,l,n,t),n.elementType=e,n.type=a,n.lanes=s,n}function fa(e,n,l,a){return e=an(7,e,a,n),e.lanes=l,e}function Kc(e,n,l){return e=an(6,e,null,n),e.lanes=l,e}function bu(e){var n=an(18,null,null,0);return n.stateNode=e,n}function Jc(e,n,l){return n=an(4,e.children!==null?e.children:[],e.key,n),n.lanes=l,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var ju=new WeakMap;function An(e,n){if(typeof e=="object"&&e!==null){var l=ju.get(e);return l!==void 0?l:(n={value:e,source:n,stack:md(n)},ju.set(e,n),n)}return{value:e,source:n,stack:md(n)}}var Va=[],Qa=0,Wi=null,Yt=0,zn=[],_n=0,kl=null,Jn=1,In="";function pl(e,n){Va[Qa++]=Yt,Va[Qa++]=Wi,Wi=e,Yt=n}function Su(e,n,l){zn[_n++]=Jn,zn[_n++]=In,zn[_n++]=kl,kl=e;var a=Jn;e=In;var t=32-pn(a)-1;a&=~(1<<t),l+=1;var s=32-pn(n)+t;if(30<s){var r=t-t%5;s=(a&(1<<r)-1).toString(32),a>>=r,t-=r,Jn=1<<32-pn(n)+t|l<<t|a,In=s+e}else Jn=1<<s|l<<t|a,In=e}function Pi(e){e.return!==null&&(pl(e,1),Su(e,1,0))}function Ic(e){for(;e===Wi;)Wi=Va[--Qa],Va[Qa]=null,Yt=Va[--Qa],Va[Qa]=null;for(;e===kl;)kl=zn[--_n],zn[_n]=null,In=zn[--_n],zn[_n]=null,Jn=zn[--_n],zn[_n]=null}function Nu(e,n){zn[_n++]=Jn,zn[_n++]=In,zn[_n++]=kl,Jn=n.id,In=n.overflow,kl=e}var Le=null,Ne=null,$=!1,Cl=null,kn=!1,Fc=Error(o(519));function Ol(e){var n=Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qt(An(n,e)),Fc}function wu(e){var n=e.stateNode,l=e.type,a=e.memoizedProps;switch(n[Xe]=e,n[ln]=a,l){case"dialog":ne("cancel",n),ne("close",n);break;case"iframe":case"object":case"embed":ne("load",n);break;case"video":case"audio":for(l=0;l<di.length;l++)ne(di[l],n);break;case"source":ne("error",n);break;case"img":case"image":case"link":ne("error",n),ne("load",n);break;case"details":ne("toggle",n);break;case"input":ne("invalid",n),Ud(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ne("invalid",n);break;case"textarea":ne("invalid",n),Gd(n,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||n.textContent===""+l||a.suppressHydrationWarning===!0||Zp(n.textContent,l)?(a.popover!=null&&(ne("beforetoggle",n),ne("toggle",n)),a.onScroll!=null&&ne("scroll",n),a.onScrollEnd!=null&&ne("scrollend",n),a.onClick!=null&&(n.onclick=Kn),n=!0):n=!1,n||Ol(e,!0)}function es(e){for(Le=e.return;Le;)switch(Le.tag){case 5:case 31:case 13:kn=!1;return;case 27:case 3:kn=!0;return;default:Le=Le.return}}function Za(e){if(e!==Le)return!1;if(!$)return es(e),$=!0,!1;var n=e.tag,l;if((l=n!==3&&n!==27)&&((l=n===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||Ao(e.type,e.memoizedProps)),l=!l),l&&Ne&&Ol(e),es(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ne=u1(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(317));Ne=u1(e)}else n===27?(n=Ne,Jl(e.type)?(e=Uo,Uo=null,Ne=e):Ne=n):Ne=Le?On(e.stateNode.nextSibling):null;return!0}function pa(){Ne=Le=null,$=!1}function $c(){var e=Cl;return e!==null&&(cn===null?cn=e:cn.push.apply(cn,e),Cl=null),e}function qt(e){Cl===null?Cl=[e]:Cl.push(e)}var Wc=Qn(null),ha=null,hl=null;function Rl(e,n,l){Se(Wc,n._currentValue),n._currentValue=l}function ml(e){e._currentValue=Wc.current,qe(Wc)}function ns(e,n,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===l)break;e=e.return}}function Pc(e,n,l,a){var t=e.child;for(t!==null&&(t.return=e);t!==null;){var s=t.dependencies;if(s!==null){var r=t.child;s=s.firstContext;e:for(;s!==null;){var d=s;s=t;for(var p=0;p<n.length;p++)if(d.context===n[p]){s.lanes|=l,d=s.alternate,d!==null&&(d.lanes|=l),ns(s.return,l,e),a||(r=null);break e}s=d.next}}else if(t.tag===18){if(r=t.return,r===null)throw Error(o(341));r.lanes|=l,s=r.alternate,s!==null&&(s.lanes|=l),ns(r,l,e),r=null}else t.tag===13&&t.memoizedState!==null&&t.memoizedState.dehydrated===null?(t.lanes|=l,r=t.alternate,r!==null&&(r.lanes|=l),ns(t.return,l,e),r=t.child,r=r!==null?r.sibling:null):r=t.child;if(r!==null)r.return=t;else for(r=t;r!==null;){if(r===e){r=null;break}if(t=r.sibling,t!==null){t.return=r.return,r=t;break}r=r.return}t=r}}function ma(e,n,l,a){e=null;for(var t=n,s=!1;t!==null;){if(!s){if((t.flags&524288)!==0)s=!0;else if((t.flags&262144)!==0)break}if(t.tag===10){var r=t.alternate;if(r===null)throw Error(o(387));if(r=r.memoizedProps,r!==null){var d=t.type;mn(t.pendingProps.value,r.value)||(e!==null?e.push(d):e=[d])}}else if(t===zi.current){if(r=t.alternate,r===null)throw Error(o(387));r.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(e!==null?e.push(xt):e=[xt])}t=t.return}return e!==null&&Pc(n,e,l,a),n.flags|=262144,e!==null}function ls(e){for(e=e.firstContext;e!==null;){if(!mn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function va(e){ha=e,hl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ve(e){return Tu(ha,e)}function as(e,n){return ha===null&&va(e),Tu(e,n)}function Tu(e,n){var l=n._currentValue;if(n={context:n,memoizedValue:l,next:null},hl===null){if(e===null)throw Error(o(308));hl=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else hl=hl.next=n;return l}var Bh=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(l){return l()})}},Yh=c.unstable_scheduleCallback,qh=c.unstable_NormalPriority,Oe={$$typeof:He,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function er(){return{controller:new Bh,data:new Map,refCount:0}}function Xt(e){e.refCount--,e.refCount===0&&Yh(qh,function(){e.controller.abort()})}function Eu(e,n){if((e.pendingLanes&4194048)!==0){var l=e.transitionTypes;for(l===null&&(l=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];l.indexOf(a)===-1&&l.push(a)}}}var Vt=null;function Xh(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Qt=null,nr=0,xa=0,Ka=null;function Vh(e,n){if(Qt===null){var l=Qt=[];nr=0,xa=go(),Ka={status:"pending",value:void 0,then:function(a){l.push(a)}}}return nr++,n.then(Au,Au),n}function Au(){if(--nr===0&&(Vt=null,Qt!==null)){Ka!==null&&(Ka.status="fulfilled");var e=Qt;Qt=null,xa=0,Ka=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Qh(e,n){var l=[],a={status:"pending",value:null,reason:null,then:function(t){l.push(t)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var t=0;t<l.length;t++)(0,l[t])(n)},function(t){for(a.status="rejected",a.reason=t,t=0;t<l.length;t++)(0,l[t])(void 0)}),a}var zu=L.S;L.S=function(e,n){if(jp=un(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Vh(e,n),Vt!==null)for(var l=ut;l!==null;)Eu(l,Vt),l=l.next;if(l=e.types,l!==null){for(var a=ut;a!==null;)Eu(a,l),a=a.next;if(xa!==0){a=Vt,a===null&&(a=Vt=[]);for(var t=0;t<l.length;t++){var s=l[t];a.indexOf(s)===-1&&a.push(s)}}}zu!==null&&zu(e,n)};var ga=Qn(null);function lr(){var e=ga.current;return e!==null?e:je.pooledCache}function ts(e,n){n===null?Se(ga,ga.current):Se(ga,n.pool)}function _u(){var e=lr();return e===null?null:{parent:Oe._currentValue,pool:e}}var Ja=Error(o(460)),ar=Error(o(474)),is=Error(o(542)),ss={then:function(){}};function ku(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Cu(e,n,l){switch(l=e[l],l===void 0?e.push(n):l!==n&&(n.then(Kn,Kn),n=l),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ru(e),e===void 0&&!("reason"in n)?Error(o(600)):e;default:if(typeof n.status=="string")n.then(Kn,Kn);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var t=n;t.status="fulfilled",t.value=a}},function(a){if(n.status==="pending"){var t=n;t.status="rejected",t.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ru(e),e}throw ba=n,Ja}}function ya(e){try{var n=e._init;return n(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(ba=l,Ja):l}}var ba=null;function Ou(){if(ba===null)throw Error(o(459));var e=ba;return ba=null,e}function Ru(e){if(e===Ja||e===is)throw Error(o(483))}var Ia=null,Zt=0;function cs(e){var n=Zt;return Zt+=1,Ia===null&&(Ia=[]),Cu(Ia,e,n)}function Ml(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function rs(e,n){throw n.$$typeof===oe?Error(o(525)):(e=Object.prototype.toString.call(n),Error(o(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Mu(e){function n(y,h){if(e){var j=y.deletions;j===null?(y.deletions=[h],y.flags|=16):j.push(h)}}function l(y,h){if(!e)return null;for(;h!==null;)n(y,h),h=h.sibling;return null}function a(y){for(var h=new Map;y!==null;)y.key===null?h.set(y.index,y):h.set(y.key,y),y=y.sibling;return h}function t(y,h){return y=fl(y,h),y.index=0,y.sibling=null,y}function s(y,h,j){return y.index=j,e?(j=y.alternate,j!==null?(j=j.index,j<h?(y.flags|=2,h):j):(y.flags|=134217730,h)):(y.flags|=1048576,h)}function r(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function d(y,h,j,E){return h===null||h.tag!==6?(h=Kc(j,y.mode,E),h.return=y,h):(h=t(h,j),h.return=y,h)}function p(y,h,j,E){var U=j.type;return U===wn?(y=w(y,h,j.props.children,E,j.key),Ml(y,j),y):h!==null&&(h.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===pe&&ya(U)===h.type)?(h=t(h,j.props),Ml(h,j),h.return=y,h):(h=$i(j.type,j.key,j.props,null,y.mode,E),Ml(h,j),h.return=y,h)}function b(y,h,j,E){return h===null||h.tag!==4||h.stateNode.containerInfo!==j.containerInfo||h.stateNode.implementation!==j.implementation?(h=Jc(j,y.mode,E),h.return=y,h):(h=t(h,j.children||[]),h.return=y,h)}function w(y,h,j,E,U){return h===null||h.tag!==7?(h=fa(j,y.mode,E,U),h.return=y,h):(h=t(h,j),h.return=y,h)}function A(y,h,j){if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return h=Kc(""+h,y.mode,j),h.return=y,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Vn:return j=$i(h.type,h.key,h.props,null,y.mode,j),Ml(j,h),j.return=y,j;case Nn:return h=Jc(h,y.mode,j),h.return=y,h;case pe:return h=ya(h),A(y,h,j)}if(de(h)||q(h))return h=fa(h,y.mode,j,null),h.return=y,h;if(typeof h.then=="function")return A(y,cs(h),j);if(h.$$typeof===He)return A(y,as(y,h),j);rs(y,h)}return null}function g(y,h,j,E){var U=h!==null?h.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return U!==null?null:d(y,h,""+j,E);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Vn:return j.key===U?p(y,h,j,E):null;case Nn:return j.key===U?b(y,h,j,E):null;case pe:return j=ya(j),g(y,h,j,E)}if(de(j)||q(j))return U!==null?null:w(y,h,j,E,null);if(typeof j.then=="function")return g(y,h,cs(j),E);if(j.$$typeof===He)return g(y,h,as(y,j),E);rs(y,j)}return null}function N(y,h,j,E,U){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return y=y.get(j)||null,d(h,y,""+E,U);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Vn:return y=y.get(E.key===null?j:E.key)||null,p(h,y,E,U);case Nn:return y=y.get(E.key===null?j:E.key)||null,b(h,y,E,U);case pe:return E=ya(E),N(y,h,j,E,U)}if(de(E)||q(E))return y=y.get(j)||null,w(h,y,E,U,null);if(typeof E.then=="function")return N(y,h,j,cs(E),U);if(E.$$typeof===He)return N(y,h,j,as(h,E),U);rs(h,E)}return null}function O(y,h,j,E){for(var U=null,te=null,B=h,X=h=0,De=null;B!==null&&X<j.length;X++){B.index>X?(De=B,B=null):De=B.sibling;var ie=g(y,B,j[X],E);if(ie===null){B===null&&(B=De);break}e&&B&&ie.alternate===null&&n(y,B),h=s(ie,h,X),te===null?U=ie:te.sibling=ie,te=ie,B=De}if(X===j.length)return l(y,B),$&&pl(y,X),U;if(B===null){for(;X<j.length;X++)B=A(y,j[X],E),B!==null&&(h=s(B,h,X),te===null?U=B:te.sibling=B,te=B);return $&&pl(y,X),U}for(B=a(B);X<j.length;X++)De=N(B,y,X,j[X],E),De!==null&&(e&&(ie=De.alternate,ie!==null&&B.delete(ie.key===null?X:ie.key)),h=s(De,h,X),te===null?U=De:te.sibling=De,te=De);return e&&B.forEach(function(Pl){return n(y,Pl)}),$&&pl(y,X),U}function H(y,h,j,E){if(j==null)throw Error(o(151));for(var U=null,te=null,B=h,X=h=0,De=null,ie=j.next();B!==null&&!ie.done;X++,ie=j.next()){B.index>X?(De=B,B=null):De=B.sibling;var Pl=g(y,B,ie.value,E);if(Pl===null){B===null&&(B=De);break}e&&B&&Pl.alternate===null&&n(y,B),h=s(Pl,h,X),te===null?U=Pl:te.sibling=Pl,te=Pl,B=De}if(ie.done)return l(y,B),$&&pl(y,X),U;if(B===null){for(;!ie.done;X++,ie=j.next())ie=A(y,ie.value,E),ie!==null&&(h=s(ie,h,X),te===null?U=ie:te.sibling=ie,te=ie);return $&&pl(y,X),U}for(B=a(B);!ie.done;X++,ie=j.next())ie=N(B,y,X,ie.value,E),ie!==null&&(e&&(De=ie.alternate,De!==null&&B.delete(De.key===null?X:De.key)),h=s(ie,h,X),te===null?U=ie:te.sibling=ie,te=ie);return e&&B.forEach(function(Tv){return n(y,Tv)}),$&&pl(y,X),U}function F(y,h,j,E){if(typeof j=="object"&&j!==null&&j.type===wn&&j.key===null&&j.props.ref===void 0&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case Vn:e:{for(var U=j.key;h!==null;){if(h.key===U){if(U=j.type,U===wn){if(h.tag===7){l(y,h.sibling),E=t(h,j.props.children),Ml(E,j),E.return=y,y=E;break e}}else if(h.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===pe&&ya(U)===h.type){l(y,h.sibling),E=t(h,j.props),Ml(E,j),E.return=y,y=E;break e}l(y,h);break}else n(y,h);h=h.sibling}j.type===wn?(E=fa(j.props.children,y.mode,E,j.key),Ml(E,j),E.return=y,y=E):(E=$i(j.type,j.key,j.props,null,y.mode,E),Ml(E,j),E.return=y,y=E)}return r(y);case Nn:e:{for(U=j.key;h!==null;){if(h.key===U)if(h.tag===4&&h.stateNode.containerInfo===j.containerInfo&&h.stateNode.implementation===j.implementation){l(y,h.sibling),E=t(h,j.children||[]),E.return=y,y=E;break e}else{l(y,h);break}else n(y,h);h=h.sibling}E=Jc(j,y.mode,E),E.return=y,y=E}return r(y);case pe:return j=ya(j),F(y,h,j,E)}if(de(j))return O(y,h,j,E);if(q(j)){if(U=q(j),typeof U!="function")throw Error(o(150));return j=U.call(j),H(y,h,j,E)}if(typeof j.then=="function")return F(y,h,cs(j),E);if(j.$$typeof===He)return F(y,h,as(y,j),E);rs(y,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,h!==null&&h.tag===6?(l(y,h.sibling),E=t(h,j),E.return=y,y=E):(l(y,h),E=Kc(j,y.mode,E),E.return=y,y=E),r(y)):l(y,h)}return function(y,h,j,E){try{Zt=0;var U=F(y,h,j,E);return Ia=null,U}catch(B){if(B===Ja||B===is)throw B;var te=an(29,B,null,y.mode);return te.lanes=E,te.return=y,te}}}var ja=Mu(!0),Du=Mu(!1),Dl=!1;function tr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ir(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ul(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Hl(e,n,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ue&2)!==0){var t=a.pending;return t===null?n.next=n:(n.next=t.next,t.next=n),a.pending=n,n=Fi(e),gu(e,null,l),n}return Ii(e,a,n,l),Fi(e)}function Kt(e,n,l){if(n=n.updateQueue,n!==null&&(n=n.shared,(l&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,l|=a,n.lanes=l,Sd(e,l)}}function sr(e,n){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var t=null,s=null;if(l=l.firstBaseUpdate,l!==null){do{var r={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};s===null?t=s=r:s=s.next=r,l=l.next}while(l!==null);s===null?t=s=n:s=s.next=n}else t=s=n;l={baseState:a.baseState,firstBaseUpdate:t,lastBaseUpdate:s,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=n:e.next=n,l.lastBaseUpdate=n}var cr=!1;function Jt(){if(cr){var e=Ka;if(e!==null)throw e}}function It(e,n,l,a){cr=!1;var t=e.updateQueue;Dl=!1;var s=t.firstBaseUpdate,r=t.lastBaseUpdate,d=t.shared.pending;if(d!==null){t.shared.pending=null;var p=d,b=p.next;p.next=null,r===null?s=b:r.next=b,r=p;var w=e.alternate;w!==null&&(w=w.updateQueue,d=w.lastBaseUpdate,d!==r&&(d===null?w.firstBaseUpdate=b:d.next=b,w.lastBaseUpdate=p))}if(s!==null){var A=t.baseState;r=0,w=b=p=null,d=s;do{var g=d.lane&-536870913,N=g!==d.lane;if(N?(ae&g)===g:(a&g)===g){g!==0&&g===xa&&(cr=!0),w!==null&&(w=w.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var O=e,H=d;g=n;var F=l;switch(H.tag){case 1:if(O=H.payload,typeof O=="function"){A=O.call(F,A,g);break e}A=O;break e;case 3:O.flags=O.flags&-65537|128;case 0:if(O=H.payload,g=typeof O=="function"?O.call(F,A,g):O,g==null)break e;A=P({},A,g);break e;case 2:Dl=!0}}g=d.callback,g!==null&&(e.flags|=64,N&&(e.flags|=8192),N=t.callbacks,N===null?t.callbacks=[g]:N.push(g))}else N={lane:g,tag:d.tag,payload:d.payload,callback:d.callback,next:null},w===null?(b=w=N,p=A):w=w.next=N,r|=g;if(d=d.next,d===null){if(d=t.shared.pending,d===null)break;N=d,d=N.next,N.next=null,t.lastBaseUpdate=N,t.shared.pending=null}}while(!0);w===null&&(p=A),t.baseState=p,t.firstBaseUpdate=b,t.lastBaseUpdate=w,s===null&&(t.shared.lanes=0),Vl|=r,e.lanes=r,e.memoizedState=A}}function Uu(e,n){if(typeof e!="function")throw Error(o(191,e));e.call(n)}function Hu(e,n){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)Uu(l[e],n)}var Gl=Qn(null),os=Qn(0);function Gu(e,n){e=bl,Se(os,e),Se(Gl,n),bl=e|n.baseLanes}function rr(){Se(os,bl),Se(Gl,Gl.current)}function or(){bl=os.current,qe(Gl),qe(os)}var Qe=Qn(null),Fe=null;function Ll(e){var n=e.alternate;Se(Ze,Ze.current&1),Se(Qe,e),Fe===null&&(n===null||Gl.current!==null||n.memoizedState!==null)&&(Fe=e)}function dr(e){Se(Ze,Ze.current),Se(Qe,e),Fe===null&&(Fe=e)}function Lu(e){e.tag===22?(Se(Ze,Ze.current),Se(Qe,e),Fe===null&&(Fe=e)):Bl()}function Bl(){Se(Ze,Ze.current),Se(Qe,Qe.current)}function vn(e){qe(Qe),Fe===e&&(Fe=null),qe(Ze)}var Ze=Qn(0);function Ft(e,n){Se(Qe,Qe.current),Se(Ze,n)}function ur(e){qe(Ze),qe(Qe),Fe===e&&(Fe=null)}function ds(e){for(var n=e;n!==null;){if(n.tag===13){var l=n.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||Mo(l)||Do(l)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var vl=0,I=null,ye=null,Re=null,us=!1,Fa=!1,Sa=!1,fs=0,$t=0,$a=null,Zh=0;function _e(){throw Error(o(321))}function fr(e,n){if(n===null)return!1;for(var l=0;l<n.length&&l<e.length;l++)if(!mn(e[l],n[l]))return!1;return!0}function pr(e,n,l,a,t,s){return vl=s,I=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,L.H=e===null||e.memoizedState===null?Nf:wf,Sa=!1,s=l(a,t),Sa=!1,Fa&&(s=Yu(n,l,a,t)),Bu(e),s}function Bu(e){L.H=ys;var n=ye!==null&&ye.next!==null;if(vl=0,Re=ye=I=null,us=!1,$t=0,$a=null,n)throw Error(o(300));e===null||Me||(e=e.dependencies,e!==null&&ls(e)&&(Me=!0))}function Yu(e,n,l,a){I=e;var t=0;do{if(Fa&&($a=null),$t=0,Fa=!1,25<=t)throw Error(o(301));if(t+=1,Re=ye=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}L.H=em,s=n(l,a)}while(Fa);return s}function Kh(){var e=L.H,n=e.useState()[0];return n=typeof n.then=="function"?Wt(n):n,e=e.useState()[0],(ye!==null?ye.memoizedState:null)!==e&&(I.flags|=1024),n}function hr(){var e=fs!==0;return fs=0,e}function mr(e,n,l){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l}function vr(e){if(us){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}us=!1}vl=0,Re=ye=I=null,Fa=!1,$t=fs=0,$a=null}function Pe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Re===null?I.memoizedState=Re=e:Re=Re.next=e,Re}function Ce(){if(ye===null){var e=I.alternate;e=e!==null?e.memoizedState:null}else e=ye.next;var n=Re===null?I.memoizedState:Re.next;if(n!==null)Re=n,ye=e;else{if(e===null)throw I.alternate===null?Error(o(467)):Error(o(310));ye=e,e={memoizedState:ye.memoizedState,baseState:ye.baseState,baseQueue:ye.baseQueue,queue:ye.queue,next:null},Re===null?I.memoizedState=Re=e:Re=Re.next=e}return Re}function ps(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wt(e){var n=$t;return $t+=1,$a===null&&($a=[]),e=Cu($a,e,n),n=I,(Re===null?n.memoizedState:Re.next)===null&&(n=n.alternate,L.H=n===null||n.memoizedState===null?Nf:wf),e}function hs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wt(e);if(e.$$typeof===C)return;if(e.$$typeof===He)return Ve(e)}throw Error(o(438,String(e)))}function xr(e){var n=null,l=I.updateQueue;if(l!==null&&(n=l.memoCache),n==null){var a=I.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(t){return t.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),l===null&&(l=ps(),I.updateQueue=l),l.memoCache=n,l=n.data[n.index],l===void 0)for(l=n.data[n.index]=Array(e),a=0;a<e;a++)l[a]=ia;return n.index++,l}function xl(e,n){return typeof n=="function"?n(e):n}function ms(e){var n=Ce();return gr(n,ye,e)}function gr(e,n,l){var a=e.queue;if(a===null)throw Error(o(311));a.lastRenderedReducer=l;var t=e.baseQueue,s=a.pending;if(s!==null){if(t!==null){var r=t.next;t.next=s.next,s.next=r}n.baseQueue=t=s,a.pending=null}if(s=e.baseState,t===null)e.memoizedState=s;else{n=t.next;var d=r=null,p=null,b=n,w=!1;do{var A=b.lane&-536870913;if(A!==b.lane?(ae&A)===A:(vl&A)===A){var g=b.revertLane;if(g===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),A===xa&&(w=!0);else if((vl&g)===g){b=b.next,g===xa&&(w=!0);continue}else A={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},p===null?(d=p=A,r=s):p=p.next=A,I.lanes|=g,Vl|=g;A=b.action,Sa&&l(s,A),s=b.hasEagerState?b.eagerState:l(s,A)}else g={lane:A,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},p===null?(d=p=g,r=s):p=p.next=g,I.lanes|=A,Vl|=A;b=b.next}while(b!==null&&b!==n);if(p===null?r=s:p.next=d,!mn(s,e.memoizedState)&&(Me=!0,w&&(l=Ka,l!==null)))throw l;e.memoizedState=s,e.baseState=r,e.baseQueue=p,a.lastRenderedState=s}return t===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function yr(e){var n=Ce(),l=n.queue;if(l===null)throw Error(o(311));l.lastRenderedReducer=e;var a=l.dispatch,t=l.pending,s=n.memoizedState;if(t!==null){l.pending=null;var r=t=t.next;do s=e(s,r.action),r=r.next;while(r!==t);mn(s,n.memoizedState)||(Me=!0),n.memoizedState=s,n.baseQueue===null&&(n.baseState=s),l.lastRenderedState=s}return[s,a]}function qu(e,n,l){var a=I,t=Ce(),s=$;if(s){if(l===void 0)throw Error(o(407));l=l()}else l=n();var r=!mn((ye||t).memoizedState,l);if(r&&(t.memoizedState=l,Me=!0),t=t.queue,Sr(Qu.bind(null,a,t,e),[e]),e=t.getSnapshot!==n||r||Re!==null&&(Re.memoizedState.tag&1)!==0,Wa(e?9:8,{destroy:void 0},Vu.bind(null,a,t,l,n),null),e){if(a.flags|=2048,je===null)throw Error(o(349));s||(vl&127)!==0||Xu(a,n,l)}return l}function Xu(e,n,l){e.flags|=16384,e={getSnapshot:n,value:l},n=I.updateQueue,n===null?(n=ps(),I.updateQueue=n,n.stores=[e]):(l=n.stores,l===null?n.stores=[e]:l.push(e))}function Vu(e,n,l,a){n.value=l,n.getSnapshot=a,Zu(n)&&Ku(e)}function Qu(e,n,l){return l(function(){Zu(n)&&Ku(e)})}function Zu(e){var n=e.getSnapshot;e=e.value;try{var l=n();return!mn(e,l)}catch{return!0}}function Ku(e){var n=ua(e,2);n!==null&&rn(n,e,2)}function br(e){var n=Pe();if(typeof e=="function"){var l=e;if(e=l(),Sa){Al(!0);try{l()}finally{Al(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:e},n}function Ju(e,n,l,a){return e.baseState=l,gr(e,ye,typeof a=="function"?a:xl)}function Jh(e,n,l,a,t){if(gs(e))throw Error(o(485));if(e=n.action,e!==null){var s={payload:t,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};L.T!==null?l(!0):s.isTransition=!1,a(s),l=n.pending,l===null?(s.next=n.pending=s,Iu(n,s)):(s.next=l.next,n.pending=l.next=s)}}function Iu(e,n){var l=n.action,a=n.payload,t=e.state;if(n.isTransition){var s=L.T,r={};r.types=s!==null?s.types:null,L.T=r;try{var d=l(t,a),p=L.S;p!==null&&p(r,d),Fu(e,n,d)}catch(b){jr(e,n,b)}finally{s!==null&&r.types!==null&&(s.types=r.types),L.T=s}}else try{s=l(t,a),Fu(e,n,s)}catch(b){jr(e,n,b)}}function Fu(e,n,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){$u(e,n,a)},function(a){return jr(e,n,a)}):$u(e,n,l)}function $u(e,n,l){n.status="fulfilled",n.value=l,Wu(n),e.state=l,n=e.pending,n!==null&&(l=n.next,l===n?e.pending=null:(l=l.next,n.next=l,Iu(e,l)))}function jr(e,n,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=l,Wu(n),n=n.next;while(n!==a)}e.action=null}function Wu(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Pu(e,n){return n}function ef(e,n){if($){var l=je.formState;if(l!==null){e:{var a=I;if($){if(Ne){n:{for(var t=Ne,s=kn;t.nodeType!==8;){if(!s){t=null;break n}if(t=On(t.nextSibling),t===null){t=null;break n}}s=t.data,t=s==="F!"||s==="F"?t:null}if(t){Ne=On(t.nextSibling),a=t.data==="F!";break e}}Ol(a)}a=!1}a&&(n=l[0])}}return l=Pe(),l.memoizedState=l.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pu,lastRenderedState:n},l.queue=a,l=bf.bind(null,I,a),a.dispatch=l,a=br(!1),s=Ar.bind(null,I,!1,a.queue),a=Pe(),t={state:n,dispatch:null,action:e,pending:null},a.queue=t,l=Jh.bind(null,I,t,s,l),t.dispatch=l,a.memoizedState=e,[n,l,!1]}function nf(e){var n=Ce();return lf(n,ye,e)}function lf(e,n,l){if(n=gr(e,n,Pu)[0],e=ms(xl)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Wt(n)}catch(r){throw r===Ja?is:r}else a=n;n=Ce();var t=n.queue,s=t.dispatch;return l!==n.memoizedState&&(I.flags|=2048,Wa(9,{destroy:void 0},Ih.bind(null,t,l),null)),[a,s,e]}function Ih(e,n){e.action=n}function af(e){var n=Ce(),l=ye;if(l!==null)return lf(n,l,e);Ce(),n=n.memoizedState,l=Ce();var a=l.queue.dispatch;return l.memoizedState=e,[n,a,!1]}function Wa(e,n,l,a){return e={tag:e,create:l,deps:a,inst:n,next:null},n=I.updateQueue,n===null&&(n=ps(),I.updateQueue=n),l=n.lastEffect,l===null?n.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,n.lastEffect=e),e}function tf(){return Ce().memoizedState}function vs(e,n,l,a){var t=Pe();I.flags|=e,t.memoizedState=Wa(1|n,{destroy:void 0},l,a===void 0?null:a)}function xs(e,n,l,a){var t=Ce();a=a===void 0?null:a;var s=t.memoizedState.inst;ye!==null&&a!==null&&fr(a,ye.memoizedState.deps)?t.memoizedState=Wa(n,s,l,a):(I.flags|=e,t.memoizedState=Wa(1|n,s,l,a))}function sf(e,n){vs(8390656,8,e,n)}function Sr(e,n){xs(2048,8,e,n)}function Fh(e){I.flags|=4;var n=I.updateQueue;if(n===null)n=ps(),I.updateQueue=n,n.events=[e];else{var l=n.events;l===null?n.events=[e]:l.push(e)}}function cf(e){var n=Ce().memoizedState;return Fh({ref:n,nextImpl:e}),function(){if((ue&2)!==0)throw Error(o(440));return n.impl.apply(void 0,arguments)}}function rf(e,n){return xs(4,2,e,n)}function of(e,n){return xs(4,4,e,n)}function df(e,n){if(typeof n=="function"){e=e();var l=n(e);return function(){typeof l=="function"?l():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function uf(e,n,l){l=l!=null?l.concat([e]):null,xs(4,4,df.bind(null,n,e),l)}function Nr(){}function ff(e,n){var l=Ce();n=n===void 0?null:n;var a=l.memoizedState;return n!==null&&fr(n,a[1])?a[0]:(l.memoizedState=[e,n],e)}function pf(e,n){var l=Ce();n=n===void 0?null:n;var a=l.memoizedState;if(n!==null&&fr(n,a[1]))return a[0];if(a=e(),Sa){Al(!0);try{e()}finally{Al(!1)}}return l.memoizedState=[a,n],a}function wr(e,n,l){return l===void 0||(vl&1073741824)!==0&&(ae&261930)===0?e.memoizedState=n:(e.memoizedState=l,e=Np(),I.lanes|=e,Vl|=e,l)}function hf(e,n,l,a){return mn(l,n)?l:Gl.current!==null?(e=wr(e,l,a),mn(e,n)||(Me=!0),e):(vl&106)===0||(vl&1073741824)!==0&&(ae&261930)===0?(Me=!0,e.memoizedState=l):(e=Np(),I.lanes|=e,Vl|=e,n)}function mf(e,n,l,a,t){var s=Z.p;Z.p=s!==0&&8>s?s:8;var r=L.T,d={};d.types=r!==null?r.types:null,L.T=d,Ar(e,!1,n,l);try{var p=t(),b=L.S;if(b!==null&&b(d,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var w=Qh(p,a);Pt(e,n,w,bn(e))}else Pt(e,n,a,bn(e))}catch(A){Pt(e,n,{then:function(){},status:"rejected",reason:A},bn())}finally{Z.p=s,r!==null&&d.types!==null&&(r.types=d.types),L.T=r}}function $h(){}function Tr(e,n,l,a){if(e.tag!==5)throw Error(o(476));var t=vf(e).queue;mf(e,t,n,sl,l===null?$h:function(){return xf(e),l(a)})}function vf(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:sl,baseState:sl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:sl},next:null};var l={};return n.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xl,lastRenderedState:l},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function xf(e){var n=vf(e);n.next===null&&(n=e.alternate.memoizedState),Pt(e,n.next.queue,{},bn())}function Er(){return Ve(xt)}function gf(){return Ce().memoizedState}function yf(){return Ce().memoizedState}function Wh(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var l=bn();e=Ul(l);var a=Hl(n,e,l);a!==null&&(rn(a,n,l),Kt(a,n,l)),n={cache:er()},e.payload=n;return}n=n.return}}function Ph(e,n,l){var a=bn();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},gs(e)?jf(n,l):(l=Qc(e,n,l,a),l!==null&&(rn(l,e,a),Sf(l,n,a)))}function bf(e,n,l){var a=bn();Pt(e,n,l,a)}function Pt(e,n,l,a){var t={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(gs(e))jf(n,t);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=n.lastRenderedReducer,s!==null))try{var r=n.lastRenderedState,d=s(r,l);if(t.hasEagerState=!0,t.eagerState=d,mn(d,r))return Ii(e,n,t,0),je===null&&Ji(),!1}catch{}if(l=Qc(e,n,t,a),l!==null)return rn(l,e,a),Sf(l,n,a),!0}return!1}function Ar(e,n,l,a){if(a={lane:2,revertLane:go(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},gs(e)){if(n)throw Error(o(479))}else n=Qc(e,l,a,2),n!==null&&rn(n,e,2)}function gs(e){var n=e.alternate;return e===I||n!==null&&n===I}function jf(e,n){Fa=us=!0;var l=e.pending;l===null?n.next=n:(n.next=l.next,l.next=n),e.pending=n}function Sf(e,n,l){if((l&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,l|=a,n.lanes=l,Sd(e,l)}}var ys={readContext:Ve,use:hs,useCallback:_e,useContext:_e,useEffect:_e,useImperativeHandle:_e,useLayoutEffect:_e,useInsertionEffect:_e,useMemo:_e,useReducer:_e,useRef:_e,useState:_e,useDebugValue:_e,useDeferredValue:_e,useTransition:_e,useSyncExternalStore:_e,useId:_e,useHostTransitionStatus:_e,useFormState:_e,useActionState:_e,useOptimistic:_e,useMemoCache:_e,useCacheRefresh:_e,useEffectEvent:_e},Nf={readContext:Ve,use:hs,useCallback:function(e,n){return Pe().memoizedState=[e,n===void 0?null:n],e},useContext:Ve,useEffect:sf,useImperativeHandle:function(e,n,l){l=l!=null?l.concat([e]):null,vs(4194308,4,df.bind(null,n,e),l)},useLayoutEffect:function(e,n){return vs(4194308,4,e,n)},useInsertionEffect:function(e,n){vs(4,2,e,n)},useMemo:function(e,n){var l=Pe();n=n===void 0?null:n;var a=e();if(Sa){Al(!0);try{e()}finally{Al(!1)}}return l.memoizedState=[a,n],a},useReducer:function(e,n,l){var a=Pe();if(l!==void 0){var t=l(n);if(Sa){Al(!0);try{l(n)}finally{Al(!1)}}}else t=n;return a.memoizedState=a.baseState=t,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},a.queue=e,e=e.dispatch=Ph.bind(null,I,e),[a.memoizedState,e]},useRef:function(e){var n=Pe();return e={current:e},n.memoizedState=e},useState:function(e){e=br(e);var n=e.queue,l=bf.bind(null,I,n);return n.dispatch=l,[e.memoizedState,l]},useDebugValue:Nr,useDeferredValue:function(e,n){var l=Pe();return wr(l,e,n)},useTransition:function(){var e=br(!1);return e=mf.bind(null,I,e.queue,!0,!1),Pe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,l){var a=I,t=Pe();if($){if(l===void 0)throw Error(o(407));l=l()}else{if(l=n(),je===null)throw Error(o(349));(ae&127)!==0||Xu(a,n,l)}t.memoizedState=l;var s={value:l,getSnapshot:n};return t.queue=s,sf(Qu.bind(null,a,s,e),[e]),a.flags|=2048,Wa(9,{destroy:void 0},Vu.bind(null,a,s,l,n),null),l},useId:function(){var e=Pe(),n=je.identifierPrefix;if($){var l=In,a=Jn;l=(a&~(1<<32-pn(a)-1)).toString(32)+l,n="_"+n+"R_"+l,l=fs++,0<l&&(n+="H"+l.toString(32)),n+="_"}else l=Zh++,n="_"+n+"r_"+l.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Er,useFormState:ef,useActionState:ef,useOptimistic:function(e){var n=Pe();n.memoizedState=n.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=l,n=Ar.bind(null,I,!0,l),l.dispatch=n,[e,n]},useMemoCache:xr,useCacheRefresh:function(){return Pe().memoizedState=Wh.bind(null,I)},useEffectEvent:function(e){var n=Pe(),l={impl:e};return n.memoizedState=l,function(){if((ue&2)!==0)throw Error(o(440));return l.impl.apply(void 0,arguments)}}},wf={readContext:Ve,use:hs,useCallback:ff,useContext:Ve,useEffect:Sr,useImperativeHandle:uf,useInsertionEffect:rf,useLayoutEffect:of,useMemo:pf,useReducer:ms,useRef:tf,useState:function(){return ms(xl)},useDebugValue:Nr,useDeferredValue:function(e,n){var l=Ce();return hf(l,ye.memoizedState,e,n)},useTransition:function(){var e=ms(xl)[0],n=Ce().memoizedState;return[typeof e=="boolean"?e:Wt(e),n]},useSyncExternalStore:qu,useId:gf,useHostTransitionStatus:Er,useFormState:nf,useActionState:nf,useOptimistic:function(e,n){var l=Ce();return Ju(l,ye,e,n)},useMemoCache:xr,useCacheRefresh:yf,useEffectEvent:cf},em={readContext:Ve,use:hs,useCallback:ff,useContext:Ve,useEffect:Sr,useImperativeHandle:uf,useInsertionEffect:rf,useLayoutEffect:of,useMemo:pf,useReducer:yr,useRef:tf,useState:function(){return yr(xl)},useDebugValue:Nr,useDeferredValue:function(e,n){var l=Ce();return ye===null?wr(l,e,n):hf(l,ye.memoizedState,e,n)},useTransition:function(){var e=yr(xl)[0],n=Ce().memoizedState;return[typeof e=="boolean"?e:Wt(e),n]},useSyncExternalStore:qu,useId:gf,useHostTransitionStatus:Er,useFormState:af,useActionState:af,useOptimistic:function(e,n){var l=Ce();return ye!==null?Ju(l,ye,e,n):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:xr,useCacheRefresh:yf,useEffectEvent:cf};function zr(e,n,l,a){n=e.memoizedState,l=l(a,n),l=l==null?n:P({},n,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var _r={enqueueSetState:function(e,n,l){e=e._reactInternals;var a=bn(),t=Ul(a);t.payload=n,l!=null&&(t.callback=l),n=Hl(e,t,a),n!==null&&(rn(n,e,a),Kt(n,e,a))},enqueueReplaceState:function(e,n,l){e=e._reactInternals;var a=bn(),t=Ul(a);t.tag=1,t.payload=n,l!=null&&(t.callback=l),n=Hl(e,t,a),n!==null&&(rn(n,e,a),Kt(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var l=bn(),a=Ul(l);a.tag=2,n!=null&&(a.callback=n),n=Hl(e,a,l),n!==null&&(rn(n,e,l),Kt(n,e,l))}};function Tf(e,n,l,a,t,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,s,r):n.prototype&&n.prototype.isPureReactComponent?!Lt(l,a)||!Lt(t,s):!0}function Ef(e,n,l,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(l,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(l,a),n.state!==e&&_r.enqueueReplaceState(n,n.state,null)}function Na(e,n){var l=n;if("ref"in n){l={};for(var a in n)a!=="ref"&&(l[a]=n[a])}if(e=e.defaultProps){l===n&&(l=P({},l));for(var t in e)l[t]===void 0&&(l[t]=e[t])}return l}function Af(e){Ki(e)}function zf(e){console.error(e)}function _f(e){Ki(e)}function bs(e,n){try{var l=e.onUncaughtError;l(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function kf(e,n,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function kr(e,n,l){return l=Ul(l),l.tag=3,l.payload={element:null},l.callback=function(){bs(e,n)},l}function Cf(e){return e=Ul(e),e.tag=3,e}function Of(e,n,l,a){var t=l.type.getDerivedStateFromError;if(typeof t=="function"){var s=a.value;e.payload=function(){return t(s)},e.callback=function(){kf(n,l,a)}}var r=l.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){kf(n,l,a),typeof t!="function"&&(Ql===null?Ql=new Set([this]):Ql.add(this));var d=a.stack;this.componentDidCatch(a.value,{componentStack:d!==null?d:""})})}function nm(e,n,l,a,t){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=l.alternate,n!==null&&ma(n,l,t,!0),l=Qe.current,l!==null){switch(l.tag){case 31:case 13:case 19:return Fe===null?Ys():l.alternate===null&&ke===0&&(ke=3),l.flags&=-257,l.flags|=65536,l.lanes=t,a===ss?l.flags|=16384:(n=l.updateQueue,n===null?l.updateQueue=new Set([a]):n.add(a),mo(e,a,t)),!1;case 22:return l.flags|=65536,a===ss?l.flags|=16384:(n=l.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=n):(l=n.retryQueue,l===null?n.retryQueue=new Set([a]):l.add(a)),mo(e,a,t)),!1}throw Error(o(435,l.tag))}return mo(e,a,t),Ys(),!1}if($)return n=Qe.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=t,a!==Fc&&(e=Error(o(422),{cause:a}),qt(An(e,l)))):(a!==Fc&&(n=Error(o(423),{cause:a}),qt(An(n,l))),e=e.current.alternate,e.flags|=65536,t&=-t,e.lanes|=t,a=An(a,l),t=kr(e.stateNode,a,t),sr(e,t),ke!==4&&(ke=2)),!1;var s=Error(o(520),{cause:a});if(s=An(s,l),ci===null?ci=[s]:ci.push(s),ke!==4&&(ke=2),n===null)return!0;a=An(a,l),l=n;do{switch(l.tag){case 3:return l.flags|=65536,e=t&-t,l.lanes|=e,e=kr(l.stateNode,a,e),sr(l,e),!1;case 1:if(n=l.type,s=l.stateNode,(l.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Ql===null||!Ql.has(s))))return l.flags|=65536,t&=-t,l.lanes|=t,t=Cf(t),Of(t,e,l,a),sr(l,t),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}var Cr=Error(o(461)),Me=!1;function Ue(e,n,l,a){n.child=e===null?Du(n,null,l,a):ja(n,e.child,l,a)}function Rf(e,n,l,a,t){l=l.render;var s=n.ref;if("ref"in a){var r={};for(var d in a)d!=="ref"&&(r[d]=a[d])}else r=a;return va(n),a=pr(e,n,l,r,s,t),d=hr(),e!==null&&!Me?(mr(e,n,t),gl(e,n,t)):($&&d&&Pi(n),n.flags|=1,Ue(e,n,a,t),n.child)}function Mf(e,n,l,a,t){if(e===null){var s=l.type;return typeof s=="function"&&!Zc(s)&&s.defaultProps===void 0&&l.compare===null?(n.tag=15,n.type=s,Df(e,n,s,a,t)):(e=$i(l.type,null,a,n,n.mode,t),e.ref=n.ref,e.return=n,n.child=e)}if(s=e.child,!Lr(e,t)){var r=s.memoizedProps;if(l=l.compare,l=l!==null?l:Lt,l(r,a)&&e.ref===n.ref)return gl(e,n,t)}return n.flags|=1,e=fl(s,a),e.ref=n.ref,e.return=n,n.child=e}function Df(e,n,l,a,t){if(e!==null){var s=e.memoizedProps;if(Lt(s,a)&&e.ref===n.ref)if(Me=!1,n.pendingProps=a=s,Lr(e,t))(e.flags&131072)!==0&&(Me=!0);else return n.lanes=e.lanes,gl(e,n,t)}return Or(e,n,l,a,t)}function Uf(e,n,l,a){var t=a.children,s=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(s=s!==null?s.baseLanes|l:l,e!==null){for(a=n.child=e.child,t=0;a!==null;)t=t|a.lanes|a.childLanes,a=a.sibling;a=t&~s}else a=0,n.child=null;return Hf(e,n,s,l,a)}if((l&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ts(n,s!==null?s.cachePool:null),s!==null?Gu(n,s):rr(),Lu(n);else return a=n.lanes=536870912,Hf(e,n,s!==null?s.baseLanes|l:l,l,a)}else s!==null?(ts(n,s.cachePool),Gu(n,s),Bl(),n.memoizedState=null):(e!==null&&ts(n,null),rr(),Bl());return Ue(e,n,t,l),n.child}function ei(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Hf(e,n,l,a,t){var s=lr();return s=s===null?null:{parent:Oe._currentValue,pool:s},n.memoizedState={baseLanes:l,cachePool:s},e!==null&&ts(n,null),rr(),Lu(n),e!==null&&ma(e,n,a,!0),n.childLanes=t,null}function js(e,n){return n=Ss({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Gf(e,n,l){return ja(n,e.child,null,l),e=js(n,n.pendingProps),e.flags|=2,vn(n),n.memoizedState=null,e}function lm(e,n,l){var a=n.pendingProps,t=(n.flags&128)!==0;if(n.flags&=-129,e===null){if($){if(a.mode==="hidden")return e=js(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ei(null,e);if(dr(n),(e=Ne)?(e=d1(e,kn),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:kl!==null?{id:Jn,overflow:In}:null,retryLane:536870912,hydrationErrors:null},l=bu(e),l.return=n,n.child=l,Le=n,Ne=null)):e=null,e===null)throw Ol(n);return n.lanes=536870912,null}return js(n,a)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(dr(n),t)if(n.flags&256)n.flags&=-257,n=Gf(e,n,l);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(o(558));else if(Me||ma(e,n,l,!1),t=(l&e.childLanes)!==0,Me||t){if(Gl.current===null){if(a=je,a!==null&&(r=Nd(a,l),r!==0&&r!==s.retryLane))throw s.retryLane=r,ua(e,r),rn(a,e,r),Cr;Ys()}n=Gf(e,n,l)}else e=s.treeContext,Ne=On(r.nextSibling),Le=n,$=!0,Cl=null,kn=!1,e!==null&&Nu(n,e),n=js(n,a),n.flags|=134221824;return n}return e=fl(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Pa(e,n){var l=n.ref;if(l===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(o(284));(e===null||e.ref!==l)&&(n.flags|=4194816)}}function Or(e,n,l,a,t){return va(n),l=pr(e,n,l,a,void 0,t),a=hr(),e!==null&&!Me?(mr(e,n,t),gl(e,n,t)):($&&a&&Pi(n),n.flags|=1,Ue(e,n,l,t),n.child)}function Lf(e,n,l,a,t,s){return va(n),n.updateQueue=null,l=Yu(n,a,l,t),Bu(e),a=hr(),e!==null&&!Me?(mr(e,n,s),gl(e,n,s)):($&&a&&Pi(n),n.flags|=1,Ue(e,n,l,s),n.child)}function Bf(e,n,l,a,t){if(va(n),n.stateNode===null){var s=Xa,r=l.contextType;typeof r=="object"&&r!==null&&(s=Ve(r)),s=new l(a,s),n.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=_r,n.stateNode=s,s._reactInternals=n,s=n.stateNode,s.props=a,s.state=n.memoizedState,s.refs={},tr(n),r=l.contextType,s.context=typeof r=="object"&&r!==null?Ve(r):Xa,s.state=n.memoizedState,r=l.getDerivedStateFromProps,typeof r=="function"&&(zr(n,l,r,a),s.state=n.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&_r.enqueueReplaceState(s,s.state,null),It(n,a,s,t),Jt(),s.state=n.memoizedState),typeof s.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){s=n.stateNode;var d=n.memoizedProps,p=Na(l,d);s.props=p;var b=s.context,w=l.contextType;r=Xa,typeof w=="object"&&w!==null&&(r=Ve(w));var A=l.getDerivedStateFromProps;w=typeof A=="function"||typeof s.getSnapshotBeforeUpdate=="function",d=n.pendingProps!==d,w||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(d||b!==r)&&Ef(n,s,a,r),Dl=!1;var g=n.memoizedState;s.state=g,It(n,a,s,t),Jt(),b=n.memoizedState,d||g!==b||Dl?(typeof A=="function"&&(zr(n,l,A,a),b=n.memoizedState),(p=Dl||Tf(n,l,p,a,g,b,r))?(w||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(n.flags|=4194308)):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=b),s.props=a,s.state=b,s.context=r,a=p):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{s=n.stateNode,ir(e,n),r=n.memoizedProps,w=Na(l,r),s.props=w,A=n.pendingProps,g=s.context,b=l.contextType,p=Xa,typeof b=="object"&&b!==null&&(p=Ve(b)),d=l.getDerivedStateFromProps,(b=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==A||g!==p)&&Ef(n,s,a,p),Dl=!1,g=n.memoizedState,s.state=g,It(n,a,s,t),Jt();var N=n.memoizedState;r!==A||g!==N||Dl||e!==null&&e.dependencies!==null&&ls(e.dependencies)?(typeof d=="function"&&(zr(n,l,d,a),N=n.memoizedState),(w=Dl||Tf(n,l,w,a,g,N,p)||e!==null&&e.dependencies!==null&&ls(e.dependencies))?(b||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(a,N,p),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(a,N,p)),typeof s.componentDidUpdate=="function"&&(n.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=N),s.props=a,s.state=N,s.context=p,a=w):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),a=!1)}return s=a,Pa(e,n),a=(n.flags&128)!==0,s||a?(s=n.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:s.render(),n.flags|=1,e!==null&&a?(n.child=ja(n,e.child,null,t),n.child=ja(n,null,l,t)):Ue(e,n,l,t),n.memoizedState=s.state,e=n.child):e=gl(e,n,t),e}function Yf(e,n,l,a){return pa(),n.flags|=256,Ue(e,n,l,a),n.child}var Rr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mr(e){return{baseLanes:e,cachePool:_u()}}function Dr(e,n,l){return e=e!==null?e.childLanes&~l:0,n&&(e|=yn),e}function qf(e,n,l){var a=n.pendingProps,t=!1,s=(n.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(Ze.current&2)!==0),r&&(t=!0,n.flags&=-129),r=(n.flags&32)!==0,n.flags&=-33,e===null){if($){if(t?Ll(n):Bl(),(e=Ne)?(e=d1(e,kn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:kl!==null?{id:Jn,overflow:In}:null,retryLane:536870912,hydrationErrors:null},l=bu(e),l.return=n,n.child=l,Le=n,Ne=null)):e=null,e===null)throw Ol(n);return Do(e)?n.lanes=32:n.lanes=536870912,null}return s=a.children,a=a.fallback,t?(Bl(),t=n.mode,s=Ss({mode:"hidden",children:s},t),a=fa(a,t,l,null),s.return=n,a.return=n,s.sibling=a,n.child=s,a=n.child,a.memoizedState=Mr(l),a.childLanes=Dr(e,r,l),n.memoizedState=Rr,ei(null,a)):(Ll(n),Ur(n,s))}var d=e.memoizedState;if(d!==null){var p=d.dehydrated;if(p!==null)return am(e,n,s,r,a,p,d,l)}return t?(Bl(),t=a.fallback,s=n.mode,d=e.child,p=d.sibling,a=fl(d,{mode:"hidden",children:a.children}),a.subtreeFlags=d.subtreeFlags&1206910976,p!==null?t=fl(p,t):(t=fa(t,s,l,null),t.flags|=2),t.return=n,a.return=n,a.sibling=t,n.child=a,ei(null,a),a=n.child,t=e.child.memoizedState,t===null?t=Mr(l):(s=t.cachePool,s!==null?(d=Oe._currentValue,s=s.parent!==d?{parent:d,pool:d}:s):s=_u(),t={baseLanes:t.baseLanes|l,cachePool:s}),a.memoizedState=t,a.childLanes=Dr(e,r,l),n.memoizedState=Rr,ei(e.child,a)):(Ll(n),l=e.child,e=l.sibling,l=fl(l,{mode:"visible",children:a.children}),l.return=n,l.sibling=null,e!==null&&(r=n.deletions,r===null?(n.deletions=[e],n.flags|=16):r.push(e)),n.child=l,n.memoizedState=null,l)}function Ur(e,n){return n=Ss({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ss(e,n){return e=an(22,e,null,n),e.lanes=0,e}function Ns(e,n,l){return ja(n,e.child,null,l),e=Ur(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function am(e,n,l,a,t,s,r,d){if(l)return n.flags&256?(Ll(n),n.flags&=-257,Ns(e,n,d)):n.memoizedState!==null?(Bl(),n.child=e.child,n.flags|=128,null):(Bl(),s=t.fallback,r=n.mode,t=Ss({mode:"visible",children:t.children},r),s=fa(s,r,d,null),s.flags|=2,t.return=n,s.return=n,t.sibling=s,n.child=t,ja(n,e.child,null,d),t=n.child,t.memoizedState=Mr(d),t.childLanes=Dr(e,a,d),n.memoizedState=Rr,ei(null,t));if(Ll(n),Do(s)){if(a=s.nextSibling&&s.nextSibling.dataset,a)var p=a.dgst;return a=p,a!==""&&(t=Error(o(419)),t.stack="",t.digest=a,qt({value:t,source:null,stack:null})),Ns(e,n,d)}if(Me||ma(e,n,d,!1),a=(d&e.childLanes)!==0,Me||a){if(Gl.current!==null)return Ns(e,n,d);if(a=je,a!==null&&(t=Nd(a,d),t!==0&&t!==r.retryLane))throw r.retryLane=t,ua(e,t),rn(a,e,t),Cr;return Mo(s)||Ys(),Ns(e,n,d)}return Mo(s)?(n.flags|=192,n.child=e.child,null):(e=r.treeContext,Ne=On(s.nextSibling),Le=n,$=!0,Cl=null,kn=!1,e!==null&&Nu(n,e),n=Ur(n,t.children),n.flags|=134221824,n)}function Xf(e,n,l){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),ns(e.return,n,l)}function Vf(e){for(var n=null;e!==null;){var l=e.alternate;l!==null&&ds(l)===null&&(n=e),e=e.sibling}return n}function ws(e,n,l,a,t,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:t,treeForkCount:s}:(r.isBackwards=n,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=l,r.tailMode=t,r.treeForkCount=s)}function Hr(e){var n=e.child;for(e.child=null;n!==null;){var l=n.sibling;n.sibling=e.child,e.child=n,n=l}}function Gr(e,n,l){var a=n.pendingProps,t=a.revealOrder,s=a.tail;a=a.children;var r=Ze.current;if(n.flags&128)return Ft(n,r),null;var d=(r&2)!==0;if(d?(r=r&1|2,n.flags|=128):r&=1,Ft(n,r),t==="backwards"&&e!==null?(Hr(e),Ue(e,n,a,l),Hr(e)):Ue(e,n,a,l),a=$?Yt:0,!d&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xf(e,l,n);else if(e.tag===19)Xf(e,l,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(t){case"backwards":l=Vf(n.child),l===null?(t=n.child,n.child=null):(t=l.sibling,l.sibling=null,Hr(n)),ws(n,!0,t,null,s,a);break;case"unstable_legacy-backwards":for(l=null,t=n.child,n.child=null;t!==null;){if(e=t.alternate,e!==null&&ds(e)===null){n.child=t;break}e=t.sibling,t.sibling=l,l=t,t=e}ws(n,!0,l,null,s,a);break;case"together":ws(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:l=Vf(n.child),l===null?(t=n.child,n.child=null):(t=l.sibling,l.sibling=null),ws(n,!1,t,l,s,a)}return n.child}function Qf(e,n,l){var a=n.pendingProps;return Rl(n,n.type,a.value),Ue(e,n,a.children,l),n.child}function gl(e,n,l){if(e!==null&&(n.dependencies=e.dependencies),Vl|=n.lanes,(l&n.childLanes)===0)if(e!==null){if(ma(e,n,l,!1),(l&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(o(153));if(n.child!==null){for(e=n.child,l=fl(e,e.pendingProps),n.child=l,l.return=n;e.sibling!==null;)e=e.sibling,l=l.sibling=fl(e,e.pendingProps),l.return=n;l.sibling=null}return n.child}function Lr(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ls(e)))}function tm(e,n,l){switch(n.tag){case 3:_i(n,n.stateNode.containerInfo),Rl(n,Oe,e.memoizedState.cache),pa();break;case 27:case 5:fc(n);break;case 4:_i(n,n.stateNode.containerInfo);break;case 10:Rl(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,dr(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ll(n),n.flags|=128,null;a=ma(e,n,l,!1);var t=n.child.childLanes;return a||(l&t)!==0?qf(e,n,l):(Ll(n),e=gl(e,n,l),e!==null?e.sibling:null)}Ll(n);break;case 19:if(n.flags&128)return Gr(e,n,l);if(t=(e.flags&128)!==0,a=(l&n.childLanes)!==0,a||(ma(e,n,l,!1),a=(l&n.childLanes)!==0),t){if(a)return Gr(e,n,l);n.flags|=128}if(t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),Ft(n,Ze.current),a)break;return null;case 22:return n.lanes=0,Uf(e,n,l,n.pendingProps);case 24:Rl(n,Oe,e.memoizedState.cache)}return gl(e,n,l)}function Zf(e,n,l){if(e!==null)if(e.memoizedProps!==n.pendingProps)Me=!0;else{if(!Lr(e,l)&&(n.flags&128)===0)return Me=!1,tm(e,n,l);Me=(e.flags&131072)!==0}else Me=!1,$&&(n.flags&1048576)!==0&&Su(n,Yt,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ya(n.elementType),n.type=e,typeof e=="function")Zc(e)?(a=Na(e,a),n.tag=1,n=Bf(null,n,e,a,l)):(n.tag=0,n=Or(null,n,e,a,l));else{if(e!=null){var t=e.$$typeof;if(t===D){n.tag=11,n=Rf(null,n,e,a,l);break e}else if(t===be){n.tag=14,n=Mf(null,n,e,a,l);break e}else if(t===He){n.tag=10,n.type=e,n=Qf(null,n,l);break e}}throw n=ce(e)||e,Error(o(306,n,""))}}return n;case 0:return Or(e,n,n.type,n.pendingProps,l);case 1:return a=n.type,t=Na(a,n.pendingProps),Bf(e,n,a,t,l);case 3:e:{if(_i(n,n.stateNode.containerInfo),e===null)throw Error(o(387));a=n.pendingProps;var s=n.memoizedState;t=s.element,ir(e,n),It(n,a,null,l);var r=n.memoizedState;if(a=r.cache,Rl(n,Oe,a),a!==s.cache&&Pc(n,[Oe],l,!0),Jt(),a=r.element,s.isDehydrated)if(s={element:a,isDehydrated:!1,cache:r.cache},n.updateQueue.baseState=s,n.memoizedState=s,n.flags&256){n=Yf(e,n,a,l);break e}else if(a!==t){t=An(Error(o(424)),n),qt(t),n=Yf(e,n,a,l);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ne=On(e.firstChild),Le=n,$=!0,Cl=null,kn=!0,l=Du(n,null,a,l),n.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(pa(),a===t){n=gl(e,n,l);break e}Ue(e,n,a,l)}n=n.child}return n;case 26:return Pa(e,n),e===null?(l=x1(n.type,null,n.pendingProps,null))?n.memoizedState=l:$||(n.stateNode=Fp(n.type,n.pendingProps,Tl.current,n)):n.memoizedState=x1(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return fc(n),e===null&&$&&(a=n.stateNode=p1(n.type,n.pendingProps,Tl.current),Le=n,kn=!0,t=Ne,Jl(n.type)?(Uo=t,Ne=On(a.firstChild)):Ne=t),Ue(e,n,n.pendingProps.children,l),Pa(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&$&&((t=a=Ne)&&(a=Wm(a,n.type,n.pendingProps,kn),a!==null?(n.stateNode=a,Le=n,Ne=On(a.firstChild),kn=!1,t=!0):t=!1),t||Ol(n)),fc(n),t=n.type,s=n.pendingProps,r=e!==null?e.memoizedProps:null,a=s.children,Ao(t,s)?a=null:r!==null&&Ao(t,r)&&(n.flags|=32),n.memoizedState!==null&&(t=pr(e,n,Kh,null,null,l),xt._currentValue=t),Pa(e,n),Ue(e,n,a,l),n.child;case 6:return e===null&&$&&((e=l=Ne)&&(l=Pm(l,n.pendingProps,kn),l!==null?(n.stateNode=l,Le=n,Ne=null,e=!0):e=!1),e||Ol(n)),null;case 13:return qf(e,n,l);case 4:return _i(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=ja(n,null,a,l):Ue(e,n,a,l),n.child;case 11:return Rf(e,n,n.type,n.pendingProps,l);case 7:return a=n.pendingProps,Pa(e,n),Ue(e,n,a,l),n.child;case 8:return Ue(e,n,n.pendingProps.children,l),n.child;case 12:return Ue(e,n,n.pendingProps.children,l),n.child;case 10:return Qf(e,n,l);case 9:return t=n.type._context,a=n.pendingProps.children,va(n),t=Ve(t),a=a(t),n.flags|=1,Ue(e,n,a,l),n.child;case 14:return Mf(e,n,n.type,n.pendingProps,l);case 15:return Df(e,n,n.type,n.pendingProps,l);case 19:return Gr(e,n,l);case 31:return lm(e,n,l);case 22:return Uf(e,n,l,n.pendingProps);case 24:return va(n),a=Ve(Oe),e===null?(t=lr(),t===null&&(t=je,s=er(),t.pooledCache=s,s.refCount++,s!==null&&(t.pooledCacheLanes|=l),t=s),n.memoizedState={parent:a,cache:t},tr(n),Rl(n,Oe,t)):((e.lanes&l)!==0&&(ir(e,n),It(n,null,null,l),Jt()),t=e.memoizedState,s=n.memoizedState,t.parent!==a?(t={parent:a,cache:a},n.memoizedState=t,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=t),Rl(n,Oe,a)):(a=s.cache,Rl(n,Oe,a),a!==t.cache&&Pc(n,[Oe],l,!0))),Ue(e,n,n.pendingProps.children,l),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:$&&Pi(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Pa(e,n),Ue(e,n,a.children,l),n.child;case 29:throw n.pendingProps}throw Error(o(156,n.tag))}function yl(e){e.flags|=4}function Br(e,n,l,a,t){var s;if((s=(e.mode&32)!==0)&&(s=l===null?j1(n,a):j1(n,a)&&(a.src!==l.src||a.srcSet!==l.srcSet)),s){if(e.flags|=16777216,(t&335544128)===t)if(e.stateNode.complete)e.flags|=8192;else if(Ap())e.flags|=8192;else throw ba=ss,ar}else e.flags&=-16777217}function Kf(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!S1(n))if(Ap())e.flags|=8192;else throw ba=ss,ar}function Ts(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?bd():536870912,e.lanes|=n,tt|=n)}function ni(e,n){if(!$)switch(e.tailMode){case"visible":break;case"collapsed":for(var l=e.tail,a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e.tail=null:l.sibling=null}}function we(e){var n=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(n)for(var t=e.child;t!==null;)l|=t.lanes|t.childLanes,a|=t.subtreeFlags&1206910976,a|=t.flags&1206910976,t.return=e,t=t.sibling;else for(t=e.child;t!==null;)l|=t.lanes|t.childLanes,a|=t.subtreeFlags,a|=t.flags,t.return=e,t=t.sibling;return e.subtreeFlags|=a,e.childLanes=l,n}function im(e,n,l){var a=n.pendingProps;switch(Ic(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return we(n),null;case 1:return we(n),null;case 3:return l=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ml(Oe),ka(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Za(n)?yl(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,$c())),we(n),null;case 26:var t=n.type,s=n.memoizedState;return e===null?(yl(n),s!==null?(we(n),Kf(n,s)):(we(n),Br(n,t,null,a,l))):s?s!==e.memoizedState?(yl(n),we(n),Kf(n,s)):(we(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&yl(n),we(n),Br(n,t,e,a,l)),null;case 27:if(ki(n),l=Tl.current,t=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&yl(n);else{if(!a){if(n.stateNode===null)throw Error(o(166));return we(n),n.subtreeFlags&=-33554433,null}e=Zn.current,Za(n)?wu(n):(e=p1(t,a,l),n.stateNode=e,yl(n))}return we(n),n.subtreeFlags&=-33554433,null;case 5:if(ki(n),t=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&yl(n);else{if(!a){if(n.stateNode===null)throw Error(o(166));return we(n),n.subtreeFlags&=-33554433,null}if(s=Zn.current,Za(n))wu(n);else{var r=fi(Tl.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?s.multiple=!0:a.size&&(s.size=a.size);break;default:s=typeof a.is=="string"?r.createElement(t,{is:a.is}):r.createElement(t)}}s[Xe]=n,s[ln]=a;e:for(r=n.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break e;for(;r.sibling===null;){if(r.return===null||r.return===n)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}n.stateNode=s;e:switch(Je(s,t,a),t){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&yl(n)}}return we(n),n.subtreeFlags&=-33554433,Br(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,l),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&yl(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(o(166));if(e=Tl.current,Za(n)){if(e=n.stateNode,l=n.memoizedProps,a=null,t=Le,t!==null)switch(t.tag){case 27:case 5:a=t.memoizedProps}e[Xe]=n,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||Zp(e.nodeValue,l)),e||Ol(n,!0)}else e=fi(e).createTextNode(a),e[Xe]=n,n.stateNode=e}return we(n),null;case 31:if(l=n.memoizedState,e===null||e.memoizedState!==null){if(a=Za(n),l!==null){if(e===null){if(!a)throw Error(o(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(o(557));e[Xe]=n}else pa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;we(n),e=!1}else l=$c(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return n.flags&256?(vn(n),n):(vn(n),null);if((n.flags&128)!==0)throw Error(o(558))}return we(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(t=Za(n),a!==null&&a.dehydrated!==null){if(e===null){if(!t)throw Error(o(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(o(317));t[Xe]=n}else pa(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;we(n),t=!1}else t=$c(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),t=!0;if(!t)return n.flags&256?(vn(n),n):(vn(n),null)}return vn(n),(n.flags&128)!==0?(n.lanes=l,n):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=n.child,t=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(t=a.alternate.memoizedState.cachePool.pool),s=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(s=a.memoizedState.cachePool.pool),s!==t&&(a.flags|=2048)),l!==e&&l&&(n.child.flags|=8192),Ts(n,n.updateQueue),we(n),null);case 4:return ka(),e===null&&So(n.stateNode.containerInfo),n.flags|=67108864,we(n),null;case 10:return ml(n.type),we(n),null;case 19:if(ur(n),a=n.memoizedState,a===null)return we(n),null;if(t=(n.flags&128)!==0,s=a.rendering,s===null)if(t)ni(a,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(s=ds(e),s!==null){for(n.flags|=128,ni(a,!1),e=s.updateQueue,n.updateQueue=e,Ts(n,e),n.subtreeFlags=0,e=l,l=n.child;l!==null;)yu(l,e),l=l.sibling;return Ft(n,Ze.current&1|2),$&&pl(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&un()>Hs&&(n.flags|=128,t=!0,ni(a,!1),n.lanes=4194304)}else{if(!t)if(e=ds(s),e!==null){if(n.flags|=128,t=!0,e=e.updateQueue,n.updateQueue=e,Ts(n,e),ni(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!s.alternate&&!$)return we(n),null}else 2*un()-a.renderingStartTime>Hs&&l!==536870912&&(n.flags|=128,t=!0,ni(a,!1),n.lanes=4194304);a.isBackwards?(s.sibling=n.child,n.child=s):(e=a.last,e!==null?e.sibling=s:n.child=s,a.last=s)}if(a.tail!==null){e=a.tail;e:{for(l=e;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=un(),e.sibling=null,s=Ze.current,s=t?s&1|2:s&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!l||$?Ft(n,s):(l=s,Se(Qe,n),Se(Ze,l),Fe===null&&(Fe=n)),$&&pl(n,a.treeForkCount),e}return we(n),null;case 22:case 23:return vn(n),or(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(l&536870912)!==0&&(n.flags&128)===0&&(we(n),n.subtreeFlags&6&&(n.flags|=8192)):we(n),l=n.updateQueue,l!==null&&Ts(n,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==l&&(n.flags|=2048),e!==null&&qe(ga),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),n.memoizedState.cache!==l&&(n.flags|=2048),ml(Oe),we(n),null;case 25:return null;case 30:return n.flags|=33554432,we(n),null}throw Error(o(156,n.tag))}function sm(e,n){switch(Ic(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ml(Oe),ka(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return ki(n),null;case 31:if(n.memoizedState!==null){if(vn(n),n.alternate===null)throw Error(o(340));pa()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(vn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(o(340));pa()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ur(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return ka(),null;case 10:return ml(n.type),null;case 22:case 23:return vn(n),or(),e!==null&&qe(ga),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ml(Oe),null;case 25:return null;default:return null}}function Jf(e,n){switch(Ic(n),n.tag){case 3:ml(Oe),ka();break;case 26:case 27:case 5:ki(n);break;case 4:ka();break;case 31:n.memoizedState!==null&&vn(n);break;case 13:vn(n);break;case 19:ur(n);break;case 10:ml(n.type);break;case 22:case 23:vn(n),or(),e!==null&&qe(ga);break;case 24:ml(Oe)}}function li(e,n){try{var l=n.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var t=a.next;l=t;do{if((l.tag&e)===e){a=void 0;var s=l.create,r=l.inst;a=s(),r.destroy=a}l=l.next}while(l!==t)}}catch(d){ve(n,n.return,d)}}function Yl(e,n,l){try{var a=n.updateQueue,t=a!==null?a.lastEffect:null;if(t!==null){var s=t.next;a=s;do{if((a.tag&e)===e){var r=a.inst,d=r.destroy;if(d!==void 0){r.destroy=void 0,t=n;var p=l,b=d;try{b()}catch(w){ve(t,p,w)}}}a=a.next}while(a!==s)}}catch(w){ve(n,n.return,w)}}function If(e){var n=e.updateQueue;if(n!==null){var l=e.stateNode;try{Hu(n,l)}catch(a){ve(e,e.return,a)}}}function Ff(e,n,l){l.props=Na(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){ve(e,n,a)}}function Fn(e,n){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var t=e.stateNode,s=dl(e.memoizedProps,t);(t.ref===null||t.ref.name!==s)&&(t.ref=a1(s)),a=t.ref;break;case 7:if(e.stateNode===null){var r=new jn(e);S(e.child,!1,Fm,r,void 0,void 0),e.stateNode=r}a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(d){ve(e,n,d)}}function Ke(e,n){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(t){ve(e,n,t)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(t){ve(e,n,t)}else l.current=null}function Es(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var l=0;l<n.length;l++)o1(e.stateNode,n[l])}function $f(e){for(var n=e.return;n!==null&&(qr(n)&&o1(e.stateNode,n.stateNode),!Yr(n));)n=n.return}function ai(e){for(var n=e.return;n!==null&&(qr(n)&&$m(e.stateNode,n.stateNode),!Yr(n));)n=n.return}function Yr(e){return e.tag===5||e.tag===3||e.tag===27}function qr(e){return e&&e.tag===7&&e.stateNode!==null}function Xr(e){var n=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(t){ve(e,e.return,t)}}function Vr(e,n,l){try{var a=e.stateNode;Om(a,e.type,l,n),a[ln]=n}catch(t){ve(e,e.return,t)}}function Wf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Jl(e.type)||e.tag===4}function Qr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Jl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Zr(e,n,l,a){var t=e.tag;if(t===5||t===6)t=e.stateNode,n?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(t,n):(n=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,n.appendChild(t),l=l._reactRootContainer,l!=null||n.onclick!==null||(n.onclick=Kn)),Es(e,a),re=!0;else if(t!==4&&(t===27&&(Es(e,a),a=null,Jl(e.type)&&(l=e.stateNode,n=null)),e=e.child,e!==null))for(Zr(e,n,l,a),e=e.sibling;e!==null;)Zr(e,n,l,a),e=e.sibling}function As(e,n,l,a){var t=e.tag;if(t===5||t===6)t=e.stateNode,n?l.insertBefore(t,n):l.appendChild(t),Es(e,a),re=!0;else if(t!==4&&(t===27&&(Es(e,a),a=null,Jl(e.type)&&(l=e.stateNode)),e=e.child,e!==null))for(As(e,n,l,a),e=e.sibling;e!==null;)As(e,n,l,a),e=e.sibling}function Pf(e){var n=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,t=n.attributes;t.length;)n.removeAttributeNode(t[0]);Je(n,a,l),n[Xe]=e,n[ln]=l}catch(s){ve(e,e.return,s)}}var zs=!1,xn=null;function ep(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(zs=!0)}var $n=null;function np(){var e=$n;return $n=null,e}var tn=0;function et(e,n,l,a,t){return tn=0,lp(e.child,n,l,a,t)}function lp(e,n,l,a,t){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(a!==null){var d=ko(r);a.push(d),d.view&&(s=!0)}else s||ko(r).view&&(s=!0);zs=!0,n1(r,tn===0?n:n+"_"+tn,l),tn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||lp(e.child,n,l,a,t)&&(s=!0));e=e.sibling}return s}function Wn(e,n){for(;e!==null;)e.tag===5?l1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Wn(e.child,n)),e=e.sibling}function _s(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(_s(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(o(544));var l=n.name;n=ul(n.default,n.share),n!=="none"&&(et(e,l,n,null,!1)||Wn(e.child,!1))}e=e.sibling}}function Kr(e,n){if(e.tag===30){var l=e.stateNode,a=e.memoizedProps,t=dl(a,l),s=ul(a.default,l.paired?a.share:a.enter);s!=="none"?et(e,t,s,null,!1)?(_s(e),l.paired||n||rt(e,a.onEnter)):Wn(e.child,!1):_s(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kr(e,n),e=e.sibling;else _s(e)}function Jr(e){if(xn!==null&&xn.size!==0){var n=xn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var l=e.memoizedProps,a=l.name;if(a!=null&&a!=="auto"){var t=n.get(a);if(t!==void 0){var s=ul(l.default,l.share);if(s!=="none"&&(et(e,a,s,null,!1)?(s=e.stateNode,t.paired=s,s.paired=t,rt(e,l.onShare)):Wn(e.child,!1)),n.delete(a),n.size===0)break}}}Jr(e)}e=e.sibling}}}function Ir(e){if(e.tag===30){var n=e.memoizedProps,l=dl(n,e.stateNode),a=xn!==null?xn.get(l):void 0,t=ul(n.default,a!==void 0?n.share:n.exit);t!=="none"&&(et(e,l,t,null,!1)?a!==void 0?(t=e.stateNode,a.paired=t,t.paired=a,xn.delete(l),rt(e,n.onShare)):rt(e,n.onExit):Wn(e.child,!1)),xn!==null&&Jr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Ir(e),e=e.sibling;else xn!==null&&Jr(e)}function ap(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=dl(n,e.stateNode);n=ul(n.default,n.update),e.flags&=-5,n!=="none"&&et(e,l,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&ap(e);e=e.sibling}}function Fr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Wn(e.child,!1))}Fr(e)}e=e.sibling}}function ks(e){if(e.tag===30)e.stateNode.paired=null,Wn(e.child,!1),Fr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ks(e),e=e.sibling;else Fr(e)}function tp(e){for(e=e.child;e!==null;)e.tag===30?Wn(e.child,!1):(e.subtreeFlags&33554432)!==0&&tp(e),e=e.sibling}function $r(e,n,l,a,t,s,r){for(var d=!1;n!==null;){if(n.tag===5){var p=n.stateNode;if(s!==null&&tn<s.length){var b=s[tn],w=ko(p);(b.view||w.view)&&(d=!0);var A;if(A=(e.flags&4)===0)if(w.clip)A=!0;else{A=b.rect;var g=w.rect;A=A.y!==g.y||A.x!==g.x||A.height!==g.height||A.width!==g.width}A&&(e.flags|=4),w.abs?w=!b.abs:(b=b.rect,w=w.rect,w=b.height!==w.height||b.width!==w.width),w&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&n1(p,tn===0?l:l+"_"+tn,t),d&&(e.flags&4)!==0||($n===null&&($n=[]),$n.push(p,tn===0?a:a+"_"+tn,n.memoizedProps)),tn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&r?e.flags|=n.flags&32:$r(e,n.child,l,a,t,s,r)&&(d=!0));n=n.sibling}return d}function ip(e,n){for(e=e.child;e!==null;){if(e.tag===30){var l=e.memoizedProps,a=e.stateNode,t=dl(l,a),s=ul(l.default,l.update),r;r=e.memoizedState,e.memoizedState=null,a=e;var d=e.child;tn=0,t=$r(a,d,t,t,s,r,!1),(e.flags&4)!==0&&t&&rt(e,l.onUpdate)}else(e.subtreeFlags&33554432)!==0&&ip(e);e=e.sibling}}var Be=!1,he=!1,Pn=!1,Wr=!1,sp=typeof WeakSet=="function"?WeakSet:Set,Ye=null,el=!1,ti=!1,Cs=!1,Pr=!1;function cm(e,n,l){if(e=e.containerInfo,To=gt,e=ou(e),Lc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var t=a.getSelection&&a.getSelection();if(t&&t.rangeCount!==0){a=t.anchorNode;var s=t.anchorOffset,r=t.focusNode;t=t.focusOffset;try{a.nodeType,r.nodeType}catch{a=null;break e}var d=0,p=-1,b=-1,w=0,A=0,g=e,N=null;n:for(;;){for(var O;g!==a||s!==0&&g.nodeType!==3||(p=d+s),g!==r||t!==0&&g.nodeType!==3||(b=d+t),g.nodeType===3&&(d+=g.nodeValue.length),(O=g.firstChild)!==null;)N=g,g=O;for(;;){if(g===e)break n;if(N===a&&++w===s&&(p=d),N===r&&++A===t&&(b=d),(O=g.nextSibling)!==null)break;g=N,N=g.parentNode}g=O}a=p===-1||b===-1?null:{start:p,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(Eo={focusedElem:e,selectionRange:a},gt=!1,l=(l&335544064)===l,Ye=n,n=l?9270:1024;Ye!==null;){if(e=Ye,l&&(a=e.deletions,a!==null))for(s=0;s<a.length;s++)l&&Ir(a[s]);if(e.alternate===null&&(e.flags&2)!==0)l&&ep(e),Os(l);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&l&&Ir(a),Os(l);continue}else if(a!==null&&a.memoizedState!==null){l&&ep(e),Os(l);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,Ye=a):(l&&ap(e),Os(l))}}xn=null}function Os(e){for(;Ye!==null;){var n=Ye,l=e,a=n.alternate,t=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){l=void 0,t=a.memoizedProps,a=a.memoizedState;var s=n.stateNode;try{var r=Na(n.type,t);l=s.getSnapshotBeforeUpdate(r,a),s.__reactInternalSnapshotBeforeUpdate=l}catch(d){ve(n,n.return,d)}}break;case 3:if((t&1024)!==0){if(a=n.stateNode.containerInfo,l=a.nodeType,l===9)Ro(a);else if(l===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Ro(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&a!==null&&(l=dl(a.memoizedProps,a.stateNode),t=n.memoizedProps,t=ul(t.default,t.update),t!=="none"&&et(a,l,t,a.memoizedState=[],!0));break;default:if((t&1024)!==0)throw Error(o(163))}if(a=n.sibling,a!==null){a.return=n.return,Ye=a;break}Ye=n.return}}function cp(e,n,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:nl(e,l),a&4&&li(5,l);break;case 1:if(nl(e,l),a&4)if(e=l.stateNode,n===null)try{e.componentDidMount()}catch(r){ve(l,l.return,r)}else{var t=Na(l.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(t,n,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ve(l,l.return,r)}}a&64&&If(l),a&512&&Fn(l,l.return);break;case 3:if(nl(e,l),a&64&&(e=l.updateQueue,e!==null)){if(n=null,l.child!==null)switch(l.child.tag){case 27:case 5:n=l.child.stateNode;break;case 1:n=l.child.stateNode}try{Hu(e,n)}catch(r){ve(l,l.return,r)}}break;case 27:n===null&&a&4&&Pf(l);case 26:case 5:nl(e,l),n===null&&a&4&&Xr(l),a&512&&Fn(l,l.return);break;case 12:nl(e,l);break;case 31:nl(e,l),a&4&&up(e,l);break;case 13:nl(e,l),a&4&&fp(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=ym.bind(null,l),ev(e,l))));break;case 22:if(a=l.memoizedState!==null||Be,!a){var s=n!==null&&n.memoizedState!==null||he;n=Be,t=he,Be=a,(he=s)&&!t?(a=2,(l.subtreeFlags&8772)!==0&&(a|=1),Gn(e,l,a)):nl(e,l),Be=n,he=t}break;case 30:nl(e,l),a&512&&Fn(l,l.return);break;case 7:a&512&&Fn(l,l.return);default:nl(e,l)}}function eo(e,n){for(e=e.child;e!==null;)rp(e,n),e=e.sibling}function rp(e,n){switch(e.tag){case 5:case 26:try{var l=e.stateNode;if(n){var a=l.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var t=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;t.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(p){ve(e,e.return,p)}no(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,re=!0}catch(p){ve(e,e.return,p)}break;case 18:try{var d=e.stateNode;n?e1(d,!0):e1(e.stateNode,!1)}catch(p){ve(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&eo(e,n);break;default:eo(e,n)}}function no(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var l=e,a=n;switch(l.tag){case 4:rp(l,a);break e;case 22:l.memoizedState===null&&no(l,a);break e;default:no(l,a)}}e=e.sibling}}function op(e){var n=e.alternate;n!==null&&(e.alternate=null,op(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Hi(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Te=null,sn=!1;function Un(e,n,l){for(l=l.child;l!==null;)dp(e,n,l),l=l.sibling}function dp(e,n,l){if(fn&&typeof fn.onCommitFiberUnmount=="function")try{fn.onCommitFiberUnmount(At,l)}catch{}switch(l.tag){case 26:he||Ke(l,n),Un(e,n,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&!he&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:he||Ke(l,n),ai(l);var a=Te,t=sn;Jl(l.type)&&(Te=l.stateNode,sn=!1),Un(e,n,l),h1(l.stateNode,l.type,l.memoizedProps),Te=a,sn=t;break;case 5:he||Ke(l,n),ai(l);case 6:if(l.tag===6&&ai(l),a=Te,t=sn,Te=null,Un(e,n,l),Te=a,sn=t,Te!==null)if(sn)try{(Te.nodeType===9?Te.body:Te.nodeName==="HTML"?Te.ownerDocument.body:Te).removeChild(l.stateNode),re=!0}catch(s){ve(l,n,s)}else try{Te.removeChild(l.stateNode),re=!0}catch(s){ve(l,n,s)}break;case 18:Te!==null&&(sn?(e=Te,Pp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),yt(e)):Pp(Te,l.stateNode));break;case 4:a=Te,t=sn,Te=l.stateNode.containerInfo,sn=!0,Un(e,n,l),Te=a,sn=t;break;case 0:case 11:case 14:case 15:Yl(2,l,n),he||Yl(4,l,n),Un(e,n,l);break;case 1:he||(Ke(l,n),a=l.stateNode,typeof a.componentWillUnmount=="function"&&Ff(l,n,a)),Un(e,n,l);break;case 21:Un(e,n,l);break;case 22:he=(a=he)||l.memoizedState!==null,Un(e,n,l),he=a;break;case 30:Ke(l,n),Un(e,n,l);break;case 7:he||Ke(l,n),Un(e,n,l);break;default:Un(e,n,l)}}function up(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yt(e)}catch(l){ve(n,n.return,l)}}}function fp(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yt(e)}catch(l){ve(n,n.return,l)}}function rm(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new sp),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new sp),n;default:throw Error(o(435,e.tag))}}function Rs(e,n){var l=rm(e);n.forEach(function(a){if(!l.has(a)){l.add(a);var t=bm.bind(null,e,a);a.then(t,t)}})}function en(e,n,l){var a=n.deletions;if(a!==null)for(var t=0;t<a.length;t++){var s=a[t],r=e,d=n,p=d;e:for(;p!==null;){switch(p.tag){case 27:if(Jl(p.type)){Te=p.stateNode,sn=!1;break e}break;case 5:Te=p.stateNode,sn=!1;break e;case 3:case 4:Te=p.stateNode.containerInfo,sn=!0;break e}p=p.return}if(Te===null)throw Error(o(160));dp(r,d,s),Te=null,sn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)pp(n,e,l),n=n.sibling}var Hn=null;function pp(e,n,l){var a=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(t&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var s=0;s<a.length;s++){var r=a[s];r.ref.impl=r.nextImpl}en(n,e,l),nn(e),t&4&&(Yl(3,e,e.return),li(3,e),Yl(5,e,e.return));break;case 1:en(n,e,l),nn(e),t&512&&(he||a===null||Ke(a,a.return)),t&64&&Be&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?n:l.concat(n))));break;case 26:if(s=Hn,en(n,e,l),nn(e),t&512&&(he||a===null||Ke(a,a.return)),t&4)if(t=a!==null?a.memoizedState:null,l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null)if(Be)e.stateNode=Fp(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,l=e.memoizedProps,t=s.ownerDocument||s;n:switch(n){case"title":a=t.getElementsByTagName("title")[0],(!a||a[kt]||a[Xe]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=t.createElement(n),t.head.insertBefore(a,t.querySelector("head > title"))),Je(a,n,l),a[Xe]=e,Ge(a),n=a;break e;case"link":if(s=b1("link","href",t).get(n+(l.href||""))){for(r=0;r<s.length;r++)if(a=s[r],a.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&a.getAttribute("rel")===(l.rel==null?null:l.rel)&&a.getAttribute("title")===(l.title==null?null:l.title)&&a.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){s.splice(r,1);break n}}a=t.createElement(n),Je(a,n,l),t.head.appendChild(a);break;case"meta":if(s=b1("meta","content",t).get(n+(l.content||""))){for(r=0;r<s.length;r++)if(a=s[r],a.getAttribute("content")===(l.content==null?null:""+l.content)&&a.getAttribute("name")===(l.name==null?null:l.name)&&a.getAttribute("property")===(l.property==null?null:l.property)&&a.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&a.getAttribute("charset")===(l.charSet==null?null:l.charSet)){s.splice(r,1);break n}}a=t.createElement(n),Je(a,n,l),t.head.appendChild(a);break;default:throw Error(o(468,n))}a[Xe]=e,Ge(a),n=a}e.stateNode=n}else Be||Bo(s,e.type,e.stateNode);else e.stateNode=y1(s,l,e.memoizedProps);else t!==l?(t===null?(n=a.stateNode,n===null||he||n.parentNode.removeChild(n)):t.count--,l===null?Be||Bo(s,e.type,e.stateNode):y1(s,l,e.memoizedProps)):l===null&&e.stateNode!==null&&Vr(e,e.memoizedProps,a.memoizedProps);break;case 27:en(n,e,l),nn(e),t&512&&(he||a===null||Ke(a,a.return)),a!==null&&t&4&&Vr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(s=Pn,Pn=!1,en(n,e,l),Pn=s,nn(e),t&512&&(he||a===null||Ke(a,a.return)),e.flags&32){n=e.stateNode;try{Ua(n,""),re=!0}catch(w){ve(e,e.return,w)}}t&4&&e.stateNode!=null&&(n=e.memoizedProps,Vr(e,n,a!==null?a.memoizedProps:n)),t&1024&&(Wr=!0);break;case 6:if(en(n,e,l),nn(e),t&4){if(e.stateNode===null)throw Error(o(162));n=e.memoizedProps,l=e.stateNode;try{l.nodeValue=n,re=!0}catch(w){ve(e,e.return,w)}}break;case 3:if(re=!1,Js=null,s=Hn,Hn=pi(n.containerInfo),en(n,e,l),Hn=s,nn(e),t&4&&a!==null&&a.memoizedState.isDehydrated)try{yt(n.containerInfo)}catch(w){ve(e,e.return,w)}Wr&&(Wr=!1,hp(e)),re=!1;break;case 4:t=Pn,Pn=Be,a=Rd(),s=Hn,Hn=pi(e.stateNode.containerInfo),en(n,e,l),nn(e),Hn=s,re&&ti&&(Cs=!0),re=a,Pn=t;break;case 12:en(n,e,l),nn(e);break;case 31:en(n,e,l),nn(e),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rs(e,n)));break;case 13:en(n,e,l),nn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Us=un()),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rs(e,n)));break;case 22:s=e.memoizedState!==null,r=a!==null&&a.memoizedState!==null;var d=Be,p=he,b=Pn;Be=d||s,Pn=b||s,he=p||r,en(n,e,l),he=p,Pn=b,Be=d,nn(e),t&8192&&(n=e.stateNode,n._visibility=s?n._visibility&-2:n._visibility|1,!s||a===null||r||Be||he||(n=r||he,l=Be,a=he,Be=s||Be,he=n,ql(e,2),Be=l,he=a),!s&&Pn||eo(e,s)),t&4&&(n=e.updateQueue,n!==null&&(l=n.retryQueue,l!==null&&(n.retryQueue=null,Rs(e,l))));break;case 19:en(n,e,l),nn(e),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Rs(e,n)));break;case 30:t&512&&(he||a===null||Ke(a,a.return)),t=Rd(),s=ti,r=(l&335544064)===l,d=e.memoizedProps,ti=r&&ul(d.default,d.update)!=="none",en(n,e,l),nn(e),r&&a!==null&&re&&(e.flags|=4),ti=s,re=t;break;case 21:break;case 7:t&512&&(he||a===null||Ke(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:en(n,e,l),nn(e)}}function nn(e){var n=e.flags;if(n&2){try{for(var l,a=e.return;a!==null;){if(Wf(a)){l=a;break}a=a.return}a=null;for(var t=e.return;t!==null;){if(qr(t)){var s=t.stateNode;a===null?a=[s]:a.push(s)}if(Yr(t))break;t=t.return}var r=a;if(l==null)throw Error(o(160));switch(l.tag){case 27:var d=l.stateNode,p=Qr(e);As(e,p,d,r);break;case 5:var b=l.stateNode;l.flags&32&&(Ua(b,""),l.flags&=-33);var w=Qr(e);As(e,w,b,r);break;case 3:case 4:var A=l.stateNode.containerInfo,g=Qr(e);Zr(e,g,A,r);break;default:throw Error(o(161))}}catch(N){ve(e,e.return,N)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function hp(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;hp(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,gt=!0,n.reset(),gt=!1),e=e.sibling}}function nt(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)mp(n,e),n=n.sibling;else ip(n)}function mp(e,n){var l=e.alternate;if(l===null)Kr(e,!1);else switch(e.tag){case 3:if(Pr=el=!1,np(),nt(n,e),!el&&!Cs){if(e=$n,e!==null)for(var a=0;a<e.length;a+=3){l=e[a];var t=e[a+1];l1(l,e[a+2]),l=l.ownerDocument.documentElement,l!==null&&l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+t+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Pr=!0}$n=null;break;case 5:nt(n,e);break;case 4:a=el,el=!1,nt(n,e),el&&(Cs=!0),el=a;break;case 22:e.memoizedState===null&&(l.memoizedState!==null?Kr(e,!1):nt(n,e));break;case 30:a=el,t=np(),el=!1,nt(n,e),el&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;n=dl(s,r),r=dl(l.memoizedProps,r);var d=ul(s.default,s.update);d==="none"?n=!1:(s=l.memoizedState,l.memoizedState=null,l=e.child,tn=0,n=$r(e,l,n,r,d,s,!0),tn!==(s===null?0:s.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(rt(e,e.memoizedProps.onUpdate),$n=t):t!==null&&(t.push.apply(t,$n),$n=t),el=(e.flags&32)!==0?!0:a;break;default:nt(n,e)}}function nl(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)cp(e,n.alternate,n),n=n.sibling}function ql(e,n){for(e=e.child;e!==null;){var l=e,a=n;switch(l.tag){case 0:case 11:case 14:case 15:Yl(4,l,l.return),ql(l,a);break;case 1:Ke(l,l.return);var t=l.stateNode;typeof t.componentWillUnmount=="function"&&Ff(l,l.return,t),ql(l,a);break;case 27:(a&2)!==0&&h1(l.stateNode,l.type,l.memoizedProps);case 5:Ke(l,l.return),l.tag!==5&&l.tag!==27||ai(l),ql(l,a);break;case 6:ai(l);break;case 26:Ke(l,l.return),t=l.stateNode,l.memoizedState!==null||t===null||he||t.parentNode.removeChild(t),ql(l,a);break;case 22:l.memoizedState===null&&ql(l,a);break;case 30:Ke(l,l.return),ql(l,a);break;case 7:Ke(l,l.return);default:ql(l,a)}e=e.sibling}}function Gn(e,n,l){for(l=(n.subtreeFlags&8772)!==0?l:l&-2,n=n.child;n!==null;){var a=n.alternate,t=e,s=n,r=s.flags,d=(l&1)!==0;switch(s.tag){case 0:case 11:case 15:Gn(t,s,l),li(4,s);break;case 1:if(Gn(t,s,l),a=s,t=a.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(w){ve(a,a.return,w)}if(a=s,t=a.updateQueue,t!==null){var p=a.stateNode;try{var b=t.shared.hiddenCallbacks;if(b!==null)for(t.shared.hiddenCallbacks=null,t=0;t<b.length;t++)Uu(b[t],p)}catch(w){ve(a,a.return,w)}}d&&r&64&&If(s),Fn(s,s.return);break;case 27:(l&2)!==0&&Pf(s);case 5:s.tag!==5&&s.tag!==27||$f(s),Gn(t,s,l),d&&a===null&&r&4&&Xr(s),Fn(s,s.return);break;case 6:$f(s);break;case 26:p=s.stateNode,s.memoizedState!==null||p===null||Be||Bo(pi(p.ownerDocument),s.type,p),Gn(t,s,l),d&&a===null&&r&4&&Xr(s),Fn(s,s.return);break;case 12:Gn(t,s,l);break;case 31:Gn(t,s,l),d&&r&4&&up(t,s);break;case 13:Gn(t,s,l),d&&r&4&&fp(t,s);break;case 22:s.memoizedState===null&&Gn(t,s,l),Fn(s,s.return);break;case 30:Gn(t,s,l),Fn(s,s.return);break;case 7:Fn(s,s.return);default:Gn(t,s,l)}n=n.sibling}}function lo(e,n){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Xt(l))}function ao(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xt(e))}function Cn(e,n,l,a){var t=(l&335544064)===l;if(n.subtreeFlags&(t?10262:10256))for(n=n.child;n!==null;)vp(e,n,l,a),n=n.sibling;else t&&tp(n)}function vp(e,n,l,a){var t=(l&335544064)===l;t&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ks(n);var s=n.flags;switch(n.tag){case 0:case 11:case 15:Cn(e,n,l,a),s&2048&&li(9,n);break;case 1:Cn(e,n,l,a);break;case 3:Cn(e,n,l,a),t&&Pr&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,n.alternate!==null&&(s=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==s&&(n.refCount++,s!=null&&Xt(s)));break;case 12:if(s&2048){Cn(e,n,l,a),s=n.stateNode;try{var r=n.memoizedProps,d=r.id,p=r.onPostCommit;typeof p=="function"&&p(d,n.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(b){ve(n,n.return,b)}}else Cn(e,n,l,a);break;case 31:Cn(e,n,l,a);break;case 13:Cn(e,n,l,a);break;case 23:break;case 22:r=n.stateNode,d=n.alternate,n.memoizedState!==null?(t&&d!==null&&d.memoizedState===null&&ks(d),r._visibility&2?Cn(e,n,l,a):ii(e,n)):(t&&d!==null&&d.memoizedState!==null&&ks(n),r._visibility&2?Cn(e,n,l,a):(r._visibility|=2,lt(e,n,l,a,(n.subtreeFlags&10256)!==0||!1))),s&2048&&lo(d,n);break;case 24:Cn(e,n,l,a),s&2048&&ao(n.alternate,n);break;case 30:t&&(s=n.alternate,s!==null&&(Wn(s.child,!0),Wn(n.child,!0))),Cn(e,n,l,a);break;default:Cn(e,n,l,a)}}function lt(e,n,l,a,t){for(t=t&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var s=e,r=n,d=l,p=a,b=r.flags;switch(r.tag){case 0:case 11:case 15:lt(s,r,d,p,t),li(8,r);break;case 23:break;case 22:var w=r.stateNode;r.memoizedState!==null?w._visibility&2?lt(s,r,d,p,t):ii(s,r):(w._visibility|=2,lt(s,r,d,p,t)),t&&b&2048&&lo(r.alternate,r);break;case 24:lt(s,r,d,p,t),t&&b&2048&&ao(r.alternate,r);break;default:lt(s,r,d,p,t)}n=n.sibling}}function ii(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var l=e,a=n,t=a.flags;switch(a.tag){case 22:ii(l,a),t&2048&&lo(a.alternate,a);break;case 24:ii(l,a),t&2048&&ao(a.alternate,a);break;default:ii(l,a)}n=n.sibling}}var wa=8192;function Ta(e,n,l){if(e.subtreeFlags&wa)for(e=e.child;e!==null;)xp(e,n,l),e=e.sibling}function xp(e,n,l){switch(e.tag){case 26:Ta(e,n,l),e.flags&wa&&(e.memoizedState!==null?hv(l,Hn,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&w1(l,e)));break;case 5:Ta(e,n,l),e.flags&wa&&(e=e.stateNode,(n&335544128)===n&&w1(l,e));break;case 3:case 4:var a=Hn;Hn=pi(e.stateNode.containerInfo),Ta(e,n,l),Hn=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=wa,wa=16777216,Ta(e,n,l),wa=a):Ta(e,n,l));break;case 30:if((e.flags&wa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var t=e.stateNode;t.paired=null,xn===null&&(xn=new Map),xn.set(a,t)}Ta(e,n,l);break;default:Ta(e,n,l)}}function gp(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function si(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];Ye=a,bp(a,e)}gp(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)yp(e),e=e.sibling}function yp(e){switch(e.tag){case 0:case 11:case 15:si(e),e.flags&2048&&Yl(9,e,e.return);break;case 3:si(e);break;case 12:si(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ms(e)):si(e);break;default:si(e)}}function Ms(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];Ye=a,bp(a,e)}gp(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Yl(8,n,n.return),Ms(n);break;case 22:l=n.stateNode,l._visibility&2&&(l._visibility&=-3,Ms(n));break;default:Ms(n)}e=e.sibling}}function bp(e,n){for(;Ye!==null;){var l=Ye;switch(l.tag){case 0:case 11:case 15:Yl(8,l,n);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Xt(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,Ye=a;else e:for(l=e;Ye!==null;){a=Ye;var t=a.sibling,s=a.return;if(op(a),a===l){Ye=null;break e}if(t!==null){t.return=s,Ye=t;break e}Ye=s}}}var om={getCacheForType:function(e){var n=Ve(Oe),l=n.data.get(e);return l===void 0&&(l=e(),n.data.set(e,l)),l},cacheSignal:function(){return Ve(Oe).controller.signal}},dm=typeof WeakMap=="function"?WeakMap:Map,ue=0,je=null,ee=null,ae=0,me=0,gn=null,Xl=!1,at=!1,to=!1,bl=0,ke=0,Vl=0,Ea=0,Ds=0,yn=0,tt=0,ci=null,cn=null,io=!1,Us=0,jp=0,Hs=1/0,Gs=null,Ql=null,Ae=0,Ln=null,Aa=null,ll=0,so=0,co=null,Sp=null,it=null,st=null,ct=null,ri=0,Ls=null;function bn(){return(ue&2)!==0&&ae!==0?ae&-ae:L.T!==null?go():wd()}function Np(){if(yn===0)if((ae&536870912)===0||$){var e=Ri;Ri<<=1,(Ri&3932160)===0&&(Ri=262144),yn=e}else yn=536870912;return e=Qe.current,e!==null&&(e.flags|=32),yn}function rt(e,n){if(n!=null){var l=e.stateNode,a=l.ref;a===null&&(a=l.ref=a1(dl(e.memoizedProps,l))),st===null&&(st=[]),st.push(n.bind(null,a))}}function rn(e,n,l){(e===je&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(ot(e,0),Zl(e,ae,yn,!1)),_t(e,l),((ue&2)===0||e!==je)&&(e===je&&((ue&2)===0&&(Ea|=l),ke===4&&Zl(e,ae,yn,!1)),al(e))}function wp(e,n,l){if((ue&6)!==0)throw Error(o(327));var a=!l&&(n&127)===0&&(n&e.expiredLanes)===0||zt(e,n),t=a?pm(e,n):oo(e,n,!0),s=a;do{if(t===0){at&&!a&&Zl(e,n,0,!1);break}else{if(l=e.current.alternate,s&&!um(l)){t=oo(e,n,!1),s=!1;continue}if(t===2){if(s=n,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){n=r;e:{var d=e;t=ci;var p=d.current.memoizedState.isDehydrated;if(p&&(ot(d,r).flags|=256),r=oo(d,r,!1),r!==2&&r!==6){if(to&&!p){d.errorRecoveryDisabledLanes|=s,Ea|=s,t=4;break e}s=cn,cn=t,s!==null&&(cn===null?cn=s:cn.push.apply(cn,s))}t=r}if(s=!1,t!==2)continue}}if(t===1){ot(e,0),Zl(e,n,0,!0);break}e:{switch(a=e,s=t,s){case 0:case 1:throw Error(o(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Zl(a,n,yn,!Xl);break e;case 2:cn=null;break;case 3:case 5:break;default:throw Error(o(329))}if((n&62914560)===n&&(t=Us+300-un(),10<t)){if(Zl(a,n,yn,!Xl),Di(a,0,!0)!==0)break e;ll=n,a.timeoutHandle=_o(Tp.bind(null,a,l,cn,Gs,io,n,yn,Ea,tt,Xl,s,"Throttled",-0,0),t);break e}Tp(a,l,cn,Gs,io,n,yn,Ea,tt,Xl,s,null,-0,0)}}break}while(!0);al(e)}function Tp(e,n,l,a,t,s,r,d,p,b,w,A,g,N){e.timeoutHandle=-1;var O=n.subtreeFlags,H=(s&335544064)===s;if(A=null,(H||O&8192||(O&16785408)===16785408)&&(A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kn},xn=null,xp(n,s,A),H&&(O=A,H=e.containerInfo,H=(H.nodeType===9?H:H.ownerDocument).__reactViewTransition,H!=null&&(O.count++,O.waitingForViewTransition=!0,O=vi.bind(O),H.finished.then(O,O))),O=(s&62914560)===s?Us-un():(s&4194048)===s?jp-un():0,O=mv(A,O),O!==null)){ll=s,e.cancelPendingCommit=O(Rp.bind(null,e,n,s,l,a,t,r,d,p,b,w,A,null,g,N)),Zl(e,s,r,!b);return}Rp(e,n,s,l,a,t,r,d,p,b,w,A)}function um(e){for(var n=e;;){var l=n.tag;if((l===0||l===11||l===15)&&n.flags&16384&&(l=n.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var t=l[a],s=t.getSnapshot;t=t.value;try{if(!mn(s(),t))return!1}catch{return!1}}if(l=n.child,n.subtreeFlags&16384&&l!==null)l.return=n,n=l;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Zl(e,n,l,a){n=yd(e,n),n&=~Ds,n&=~Ea,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var t=n;0<t;){var s=31-pn(t),r=1<<s;a[s]=-1,t&=~r}l!==0&&jd(e,l,n)}function Bs(){return(ue&6)===0?(oi(0),!1):!0}function ro(){if(ee!==null){if(me===0)var e=ee.return;else e=ee,hl=ha=null,vr(e),Ia=null,Zt=0,e=ee;for(;e!==null;)Jf(e.alternate,e),e=e.return;ee=null}}function ot(e,n){var l=e.timeoutHandle;return l!==-1&&(e.timeoutHandle=-1,Dm(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),ll=0,ro(),je=e,ee=l=fl(e.current,null),ae=n,me=0,gn=null,Xl=!1,at=zt(e,n),to=!1,tt=yn=Ds=Ea=Vl=ke=0,cn=ci=null,io=!1,bl=yd(e,n),Ji(),l}function Ep(e,n){I=null,L.H=ys,n===Ja||n===is?(n=Ou(),me=3):n===ar?(n=Ou(),me=4):me=n===Cr?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,gn=n,ee===null&&(ke=1,bs(e,An(n,e.current)))}function Ap(){var e=Qe.current;return e===null?!0:(ae&4194048)===ae?Fe===null:(ae&62914560)===ae||(ae&536870912)!==0?e===Fe:!1}function zp(){var e=L.H;return L.H=ys,e===null?ys:e}function _p(){var e=L.A;return L.A=om,e}function Ys(){ke=4,Xl||(ae&4194048)!==ae&&Qe.current!==null||(at=!0),(Vl&134217727)===0&&(Ea&134217727)===0||je===null||Zl(je,ae,yn,!1)}function oo(e,n,l){var a=ue;ue|=2;var t=zp(),s=_p();(je!==e||ae!==n)&&(Gs=null,ot(e,n)),n=!1;var r=ke;e:do try{if(me!==0&&ee!==null){var d=ee,p=gn;switch(me){case 8:ro(),r=6;break e;case 3:case 2:case 9:case 6:Qe.current===null&&(n=!0);var b=me;if(me=0,gn=null,dt(e,d,p,b),l&&at){r=0;break e}break;default:b=me,me=0,gn=null,dt(e,d,p,b)}}fm(),r=ke;break}catch(w){Ep(e,w)}while(!0);return n&&e.shellSuspendCounter++,hl=ha=null,ue=a,L.H=t,L.A=s,ee===null&&(je=null,ae=0,Ji()),r}function fm(){for(;ee!==null;)kp(ee)}function pm(e,n){var l=ue;ue|=2;var a=zp(),t=_p();je!==e||ae!==n?(Gs=null,Hs=un()+500,ot(e,n)):at=zt(e,n);e:do try{if(me!==0&&ee!==null){n=ee;var s=gn;n:switch(me){case 1:me=0,gn=null,dt(e,n,s,1);break;case 2:case 9:if(ku(s)){me=0,gn=null,Cp(n);break}n=function(){me!==2&&me!==9||je!==e||(me=7),al(e)},s.then(n,n);break e;case 3:me=7;break e;case 4:me=5;break e;case 7:ku(s)?(me=0,gn=null,Cp(n)):(me=0,gn=null,dt(e,n,s,7));break;case 5:var r=null;switch(ee.tag){case 26:r=ee.memoizedState;case 5:case 27:var d=ee;if(r?S1(r):d.stateNode.complete){me=0,gn=null;var p=d.sibling;if(p!==null)ee=p;else{var b=d.return;b!==null?(ee=b,qs(b)):ee=null}break n}}me=0,gn=null,dt(e,n,s,5);break;case 6:me=0,gn=null,dt(e,n,s,6);break;case 8:ro(),ke=6;break e;default:throw Error(o(462))}}hm();break}catch(w){Ep(e,w)}while(!0);return hl=ha=null,L.H=a,L.A=t,ue=l,ee!==null?0:(je=null,ae=0,Ji(),ke)}function hm(){for(;ee!==null&&!C0();)kp(ee)}function kp(e){var n=Zf(e.alternate,e,bl);e.memoizedProps=e.pendingProps,n===null?qs(e):ee=n}function Cp(e){var n=e,l=n.alternate;switch(n.tag){case 15:case 0:n=Lf(l,n,n.pendingProps,n.type,void 0,ae);break;case 11:n=Lf(l,n,n.pendingProps,n.type.render,n.ref,ae);break;case 5:vr(n);var a=n;a===Le&&($?(es(a),a.tag===5&&a.stateNode!=null&&(Ne=a.stateNode)):(es(a),$=!0));default:Jf(l,n),n=ee=yu(n,bl),n=Zf(l,n,bl)}e.memoizedProps=e.pendingProps,n===null?qs(e):ee=n}function dt(e,n,l,a){hl=ha=null,vr(n),Ia=null,Zt=0;var t=n.return;try{if(nm(e,t,n,l,ae)){ke=1,bs(e,An(l,e.current)),ee=null;return}}catch(s){if(t!==null)throw ee=t,s;ke=1,bs(e,An(l,e.current)),ee=null;return}n.flags&32768?($||a===1?e=!0:at||(ae&536870912)!==0?e=!1:(Xl=e=!0,(a===2||a===9||a===3||a===6)&&(a=Qe.current,a!==null&&a.tag===13&&(a.flags|=16384))),Op(n,e)):qs(n)}function qs(e){var n=e;do{if((n.flags&32768)!==0){Op(n,Xl);return}e=n.return;var l=im(n.alternate,n,bl);if(l!==null){ee=l;return}if(n=n.sibling,n!==null){ee=n;return}ee=n=e}while(n!==null);ke===0&&(ke=5)}function Op(e,n){do{var l=sm(e.alternate,e);if(l!==null){l.flags&=32767,ee=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!n&&(e=e.sibling,e!==null)){ee=e;return}ee=e=l}while(e!==null);ke=6,ee=null}function Rp(e,n,l,a,t,s,r,d,p,b,w,A){e.cancelPendingCommit=null;do Xs();while(Ae!==0);if((ue&6)!==0)throw Error(o(327));if(n!==null){if(n===e.current)throw Error(o(177));e===je&&(ee=je=null,ae=0),Aa=n,Ln=e,ll=l,co=t,Sp=a,mm(e,n,l,r,d,p,A)}}function mm(e,n,l,a,t,s,r){var d=n.lanes|n.childLanes;if(so=d,d|=Vc,Y0(e,l,d,a,t,s),st=null,(l&335544064)===l?(ct=Xh(e),a=10262):(ct=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,jm(Ci,function(){return ho(),null})):(e.callbackNode=null,e.callbackPriority=0),zs=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,t=Z.p,Z.p=2,s=ue,ue|=4;try{cm(e,n,l)}finally{ue=s,Z.p=t,L.T=a}}Ae=1,zs?it=Ym(r,e.containerInfo,ct,uo,fo,xm,po,ho,vm):(uo(),fo(),po())}function vm(e){if(Ae!==0){var n=Ln.onRecoverableError;n(e,{componentStack:null})}}function xm(){Ae===3&&(Ae=0,mp(Aa,Ln),Ae=4)}function uo(){if(Ae===1){Ae=0;var e=Ln,n=Aa,l=ll,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var t=Z.p;Z.p=2;var s=ue;ue|=4;try{ti=Cs=!1,pp(n,e,l),l=Eo;var r=ou(e.containerInfo),d=l.focusedElem,p=l.selectionRange;if(r!==d&&d&&d.ownerDocument&&ru(d.ownerDocument.documentElement,d)){if(p!==null&&Lc(d)){var b=p.start,w=p.end;if(w===void 0&&(w=b),"selectionStart"in d)d.selectionStart=b,d.selectionEnd=Math.min(w,d.value.length);else{var A=d.ownerDocument||document,g=A&&A.defaultView||window;if(g.getSelection){var N=g.getSelection(),O=d.textContent.length,H=Math.min(p.start,O),F=p.end===void 0?H:Math.min(p.end,O);!N.extend&&H>F&&(r=F,F=H,H=r);var y=cu(d,H),h=cu(d,F);if(y&&h&&(N.rangeCount!==1||N.anchorNode!==y.node||N.anchorOffset!==y.offset||N.focusNode!==h.node||N.focusOffset!==h.offset)){var j=A.createRange();j.setStart(y.node,y.offset),N.removeAllRanges(),H>F?(N.addRange(j),N.extend(h.node,h.offset)):(j.setEnd(h.node,h.offset),N.addRange(j))}}}}for(A=[],N=d;N=N.parentNode;)N.nodeType===1&&A.push({element:N,left:N.scrollLeft,top:N.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<A.length;d++){var E=A[d];E.element.scrollLeft=E.left,E.element.scrollTop=E.top}}gt=!!To,Eo=To=null}finally{ue=s,Z.p=t,L.T=a}}e.current=n,Ae=2}}function fo(){if(Ae===2){Ae=0;var e=Ln,n=Aa,l=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||l){l=L.T,L.T=null;var a=Z.p;Z.p=2;var t=ue;ue|=4;try{cp(e,n.alternate,n)}finally{ue=t,Z.p=a,L.T=l}}Ae=3}}function po(){if(Ae===4||Ae===3){Ae=0;var e=it;it=null,O0();var n=Ln,l=Aa,a=ll,t=Sp,s=(a&335544064)===a?10262:10256;if((l.subtreeFlags&s)!==0||(l.flags&s)!==0?Ae=5:(Ae=0,Aa=Ln=null,Mp(n,n.pendingLanes)),s=n.pendingLanes,s===0&&(Ql=null),jc(a),l=l.stateNode,fn&&typeof fn.onCommitFiberRoot=="function")try{fn.onCommitFiberRoot(At,l,void 0,(l.current.flags&128)===128)}catch{}if(t!==null){l=L.T,s=Z.p,Z.p=2,L.T=null;try{for(var r=n.onRecoverableError,d=0;d<t.length;d++){var p=t[d];r(p.value,{componentStack:p.stack})}}finally{L.T=l,Z.p=s}}if(t=st,r=ct,ct=null,t!==null&&(st=null,r===null&&(r=[]),e!==null))for(p=0;p<t.length;p++)l=(0,t[p])(r),l!==void 0&&e.finished.finally(l);(ll&3)!==0&&Xs(),al(n),s=n.pendingLanes,(a&261930)!==0&&(s&42)!==0?n===Ls?ri++:(ri=0,Ls=n):(ri=0,Ls=null),oi(0)}}function Mp(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xt(n)))}function Xs(){return it!==null&&(it.skipTransition(),it=null),uo(),fo(),po(),ho()}function ho(){if(Ae!==5)return!1;var e=Ln,n=so;so=0;var l=jc(ll),a=L.T,t=Z.p;try{Z.p=32>l?32:l,L.T=null,l=co,co=null;var s=Ln,r=ll;if(Ae=0,Aa=Ln=null,ll=0,(ue&6)!==0)throw Error(o(331));var d=ue;if(ue|=4,yp(s.current),vp(s,s.current,r,l),ue=d,oi(0,!1),fn&&typeof fn.onPostCommitFiberRoot=="function")try{fn.onPostCommitFiberRoot(At,s)}catch{}return!0}finally{Z.p=t,L.T=a,Mp(e,n)}}function Dp(e,n,l){n=An(l,n),n=kr(e.stateNode,n,2),e=Hl(e,n,2),e!==null&&(_t(e,2),al(e))}function ve(e,n,l){if(e.tag===3)Dp(e,e,l);else for(;n!==null;){if(n.tag===3){Dp(n,e,l);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ql===null||!Ql.has(a))){e=An(l,e),l=Cf(2),a=Hl(n,l,2),a!==null&&(Of(l,a,n,e),_t(a,2),al(a));break}}n=n.return}}function mo(e,n,l){var a=e.pingCache;if(a===null){a=e.pingCache=new dm;var t=new Set;a.set(n,t)}else t=a.get(n),t===void 0&&(t=new Set,a.set(n,t));t.has(l)||(to=!0,t.add(l),e=gm.bind(null,e,n,l),n.then(e,e))}function gm(e,n,l){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,je===e&&(ae&l)===l&&((ke===4||ke===3&&(ae&62914560)===ae&&300>un()-Us)&&(ue&2)===0?ot(e,0):Ds|=l,tt===ae&&(tt=0)),al(e)}function Up(e,n){n===0&&(n=bd()),e=ua(e,n),e!==null&&(_t(e,n),al(e))}function ym(e){var n=e.memoizedState,l=0;n!==null&&(l=n.retryLane),Up(e,l)}function bm(e,n){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,t=e.memoizedState;t!==null&&(l=t.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(o(314))}a!==null&&a.delete(n),Up(e,l)}function jm(e,n){return xc(e,n)}var ut=null,ft=null,vo=!1,Vs=!1,xo=!1,Kl=0;function al(e){e!==ft&&e.next===null&&(ft===null?ut=ft=e:ft=ft.next=e),Vs=!0,vo||(vo=!0,Nm())}function oi(e,n){if(!xo&&Vs){xo=!0;do for(var l=!1,a=ut;a!==null;){if(e!==0){var t=a.pendingLanes;if(t===0)var s=0;else{var r=a.suspendedLanes,d=a.pingedLanes;s=(1<<31-pn(42|e)+1)-1,s&=t&~(r&~d),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(l=!0,Bp(a,s))}else s=ae,s=Di(a,a===je?s:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(s&3)===0||zt(a,s)||(l=!0,Bp(a,s));a=a.next}while(l);xo=!1}}function Sm(){Hp()}function Hp(){Vs=vo=!1;var e=0;Kl!==0&&Mm()&&(e=Kl);for(var n=un(),l=null,a=ut;a!==null;){var t=a.next,s=Gp(a,n);s===0?(a.next=null,l===null?ut=t:l.next=t,t===null&&(ft=l)):(l=a,(e!==0||(s&3)!==0)&&(Vs=!0)),a=t}Ae!==0&&Ae!==5||oi(e),Kl!==0&&(Kl=0)}function Gp(e,n){for(var l=e.suspendedLanes,a=e.pingedLanes,t=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-pn(s),d=1<<r,p=t[r];p===-1?((d&l)===0||(d&a)!==0)&&(t[r]=B0(d,n)):p<=n&&(e.expiredLanes|=d),s&=~d}if(n=je,l=ae,l=Di(e,e===n?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===n&&(me===2||me===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&gc(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||zt(e,l)){if(n=l&-l,n===e.callbackPriority)return n;switch(a!==null&&gc(a),jc(l)){case 2:case 8:l=xd;break;case 32:l=Ci;break;case 268435456:l=gd;break;default:l=Ci}return a=Lp.bind(null,e),l=xc(l,a),e.callbackPriority=n,e.callbackNode=l,n}return a!==null&&a!==null&&gc(a),e.callbackPriority=2,e.callbackNode=null,2}function Lp(e,n){if(Ae!==0&&Ae!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(Xs()&&e.callbackNode!==l)return null;var a=ae;return a=Di(e,e===je?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(wp(e,a,n),Gp(e,un()),e.callbackNode!=null&&e.callbackNode===l?Lp.bind(null,e):null)}function Bp(e,n){if(Xs())return null;wp(e,n,!0)}function Nm(){Um(function(){(ue&6)!==0?xc(vd,Sm):Hp()})}function go(){if(Kl===0){var e=xa;e===0&&(e=Oi,Oi<<=1,(Oi&261888)===0&&(Oi=256)),Kl=e}return Kl}function Yp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Bi(e)}function wm(e,n,l,a,t){if(n==="submit"&&l&&l.stateNode===t){var s=Yp((t[ln]||null).action),r=a.submitter;r&&(n=(n=r[ln]||null)?Yp(n.formAction):r.getAttribute("formAction"),n!==null&&(s=n,r=null));var d=new Vi("action","action",null,a,t);e.push({event:d,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Kl!==0){var p=new FormData(t,r);Tr(l,{pending:!0,data:p,method:t.method,action:s},null,p)}}else typeof s=="function"&&(d.preventDefault(),p=new FormData(t,r),Tr(l,{pending:!0,data:p,method:t.method,action:s},s,p))},currentTarget:t}]})}}for(var yo=0;yo<Xc.length;yo++){var bo=Xc[yo],Tm=bo.toLowerCase(),Em=bo[0].toUpperCase()+bo.slice(1);Dn(Tm,"on"+Em)}Dn(fu,"onAnimationEnd"),Dn(pu,"onAnimationIteration"),Dn(hu,"onAnimationStart"),Dn("dblclick","onDoubleClick"),Dn("focusin","onFocus"),Dn("focusout","onBlur"),Dn(Dh,"onTransitionRun"),Dn(Uh,"onTransitionStart"),Dn(Hh,"onTransitionCancel"),Dn(mu,"onTransitionEnd"),Ma("onMouseEnter",["mouseout","mouseover"]),Ma("onMouseLeave",["mouseout","mouseover"]),Ma("onPointerEnter",["pointerout","pointerover"]),Ma("onPointerLeave",["pointerout","pointerover"]),ra("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ra("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ra("onBeforeInput",["compositionend","keypress","textInput","paste"]),ra("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ra("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ra("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var di="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Am=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(di));function qp(e,n){n=(n&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],t=a.event;a=a.listeners;e:{var s=void 0;if(n)for(var r=a.length-1;0<=r;r--){var d=a[r],p=d.instance,b=d.currentTarget;if(d=d.listener,p!==s&&t.isPropagationStopped())break e;s=d,t.currentTarget=b;try{s(t)}catch(w){Ki(w)}t.currentTarget=null,s=p}else for(r=0;r<a.length;r++){if(d=a[r],p=d.instance,b=d.currentTarget,d=d.listener,p!==s&&t.isPropagationStopped())break e;s=d,t.currentTarget=b;try{s(t)}catch(w){Ki(w)}t.currentTarget=null,s=p}}}}function ne(e,n){var l=n[Ed];l===void 0&&(l=n[Ed]=new Set);var a=e+"__bubble";l.has(a)||(Xp(n,e,2,!1),l.add(a))}function jo(e,n,l){var a=0;n&&(a|=4),Xp(l,e,a,n)}var Qs="_reactListening"+Math.random().toString(36).slice(2);function So(e){if(!e[Qs]){e[Qs]=!0,_d.forEach(function(l){l!=="selectionchange"&&(Am.has(l)||jo(l,!1,e),jo(l,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Qs]||(n[Qs]=!0,jo("selectionchange",!1,n))}}function Xp(e,n,l,a){switch(O1(n)){case 2:var t=yv;break;case 8:t=bv;break;default:t=qo}l=t.bind(null,n,l,e),t=void 0,!_c||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(t=!0),a?t!==void 0?e.addEventListener(n,l,{capture:!0,passive:t}):e.addEventListener(n,l,!0):t!==void 0?e.addEventListener(n,l,{passive:t}):e.addEventListener(n,l,!1)}function No(e,n,l,a,t){var s=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var d=a.stateNode.containerInfo;if(d===t)break;if(r===4)for(r=a.return;r!==null;){var p=r.tag;if((p===3||p===4)&&r.stateNode.containerInfo===t)return;r=r.return}for(;d!==null;){if(r=ca(d),r===null)return;if(p=r.tag,p===5||p===6||p===26||p===27){a=s=r;continue e}d=d.parentNode}}a=a.return}qd(function(){var b=s,w=Ac(l),A=[];e:{var g=vu.get(e);if(g!==void 0){var N=Vi,O=e;switch(e){case"keypress":if(qi(l)===0)break e;case"keydown":case"keyup":N=uh;break;case"focusin":O="focus",N=Rc;break;case"focusout":O="blur",N=Rc;break;case"beforeblur":case"afterblur":N=Rc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":N=Qd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":N=P0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":N=vh;break;case fu:case pu:case hu:N=lh;break;case mu:N=gh;break;case"scroll":case"scrollend":N=$0;break;case"wheel":N=bh;break;case"copy":case"cut":case"paste":N=th;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":N=Kd;break;case"submit":N=hh;break;case"toggle":case"beforetoggle":N=Sh}var H=(n&4)!==0,F=!H&&(e==="scroll"||e==="scrollend"),y=H?g!==null?g+"Capture":null:g;H=[];for(var h=b,j;h!==null;){var E=h;if(j=E.stateNode,E=E.tag,E!==5&&E!==26&&E!==27||j===null||y===null||(E=Ot(h,y),E!=null&&H.push(ui(h,E,j))),F)break;h=h.return}0<H.length&&(g=new N(g,O,null,l,w),A.push({event:g,listeners:H}))}}if((n&7)===0){e:{if(N=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",N&&l!==Ec&&(O=l.relatedTarget||l.fromElement)&&(ca(O)||O[Ca]))break e;(g||N)&&(O=w.window===w?w:(N=w.ownerDocument)?N.defaultView||N.parentWindow:window,g?(N=l.relatedTarget||l.toElement,g=b,N=N?ca(N):null,N!==null&&(F=v(N),H=N.tag,N!==F||H!==5&&H!==27&&H!==6)&&(N=null)):(g=null,N=b),g!==N&&(H=Qd,E="onMouseLeave",y="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(H=Kd,E="onPointerLeave",y="onPointerEnter",h="pointer"),F=g==null?O:Ct(g),j=N==null?O:Ct(N),O=new H(E,h+"leave",g,l,w),O.target=F,O.relatedTarget=j,E=null,ca(w)===b&&(H=new H(y,h+"enter",N,l,w),H.target=j,H.relatedTarget=F,E=H),F=E,H=g&&N?on(g,N,zm):null,g!==null&&Vp(A,O,g,H,!1),N!==null&&F!==null&&Vp(A,F,N,H,!0)))}e:{if(g=b?Ct(b):window,N=g.nodeName&&g.nodeName.toLowerCase(),N==="select"||N==="input"&&g.type==="file")var U=nu;else if(Pd(g))if(lu)U=Oh;else{U=kh;var te=_h}else N=g.nodeName,!N||N.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?b&&Tc(b.elementType)&&(U=nu):U=Ch;if(U&&(U=U(e,b))){eu(A,U,l,w);break e}te&&te(e,g,b)}switch(te=b?Ct(b):window,e){case"focusin":(Pd(te)||te.contentEditable==="true")&&(Ba=te,Bc=b,Bt=null);break;case"focusout":Bt=Bc=Ba=null;break;case"mousedown":Yc=!0;break;case"contextmenu":case"mouseup":case"dragend":Yc=!1,du(A,l,w);break;case"selectionchange":if(Mh)break;case"keydown":case"keyup":du(A,l,w)}var B;if(Dc)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else La?$d(e,l)&&(X="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(X="onCompositionStart");X&&(Jd&&l.locale!=="ko"&&(La||X!=="onCompositionStart"?X==="onCompositionEnd"&&La&&(B=Xd()):(zl=w,kc="value"in zl?zl.value:zl.textContent,La=!0)),te=Zs(b,X),0<te.length&&(X=new Zd(X,e,null,l,w),A.push({event:X,listeners:te}),B?X.data=B:(B=Wd(l),B!==null&&(X.data=B)))),(B=wh?Th(e,l):Eh(e,l))&&(X=Zs(b,"onBeforeInput"),0<X.length&&(te=new Zd("onBeforeInput","beforeinput",null,l,w),A.push({event:te,listeners:X}),te.data=B)),wm(A,e,b,l,w)}qp(A,n)})}function ui(e,n,l){return{instance:e,listener:n,currentTarget:l}}function Zs(e,n){for(var l=n+"Capture",a=[];e!==null;){var t=e,s=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||s===null||(t=Ot(e,l),t!=null&&a.unshift(ui(e,t,s)),t=Ot(e,n),t!=null&&a.push(ui(e,t,s))),e.tag===3)return a;e=e.return}return[]}function zm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Vp(e,n,l,a,t){for(var s=n._reactName,r=[];l!==null&&l!==a;){var d=l,p=d.alternate,b=d.stateNode;if(d=d.tag,p!==null&&p===a)break;d!==5&&d!==26&&d!==27||b===null||(p=b,t?(b=Ot(l,s),b!=null&&r.unshift(ui(l,b,p))):t||(b=Ot(l,s),b!=null&&r.push(ui(l,b,p)))),l=l.return}r.length!==0&&e.push({event:n,listeners:r})}var _m=/\r\n?/g,km=/\u0000|\uFFFD/g;function Qp(e){return(typeof e=="string"?e:""+e).replace(_m,`
`).replace(km,"")}function Zp(e,n){return n=Qp(n),Qp(e)===n}function xe(e,n,l,a,t,s){switch(l){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ua(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ua(e,""+a);else return;break;case"className":Li(e,"class",a);break;case"tabIndex":Li(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Li(e,l,a);break;case"style":Bd(e,a,s);return;case"data":if(n!=="object"){Li(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Bi(a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(l==="formAction"?(n!=="input"&&xe(e,n,"name",t.name,t,null),xe(e,n,"formEncType",t.formEncType,t,null),xe(e,n,"formMethod",t.formMethod,t,null),xe(e,n,"formTarget",t.formTarget,t,null)):(xe(e,n,"encType",t.encType,t,null),xe(e,n,"method",t.method,t,null),xe(e,n,"target",t.target,t,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Bi(a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=Kn);return;case"onScroll":a!=null&&ne("scroll",e);return;case"onScrollEnd":a!=null&&ne("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(l=a.__html,l!=null){if(t.children!=null)throw Error(o(60));s?.__html!==l&&(e.innerHTML=l)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=Bi(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":ne("beforetoggle",e),ne("toggle",e),Gi(e,"popover",a);break;case"xlinkActuate":rl(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":rl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":rl(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":rl(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":rl(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":rl(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":rl(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":rl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":rl(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Gi(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")l=I0.get(l)||l,Gi(e,l,a);else return}re=!0}function wo(e,n,l,a,t,s){switch(l){case"style":Bd(e,a,s);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(o(61));if(l=a.__html,l!=null){if(t.children!=null)throw Error(o(60));s?.__html!==l&&(e.innerHTML=l)}}break;case"children":if(typeof a=="string")Ua(e,a);else if(typeof a=="number"||typeof a=="bigint")Ua(e,""+a);else return;break;case"onScroll":a!=null&&ne("scroll",e);return;case"onScrollEnd":a!=null&&ne("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Kn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!kd.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(t=l.endsWith("Capture"),s=l.slice(2,t?l.length-7:void 0),n=e[ln]||null,n=n!=null?n[l]:null,typeof n=="function"&&e.removeEventListener(s,n,t),typeof a=="function")){typeof n!="function"&&n!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(s,a,t);break e}re=!0,l in e?e[l]=a:a===!0?e.setAttribute(l,""):Gi(e,l,a)}return}re=!0}function Je(e,n,l){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ne("error",e),ne("load",e);var a=!1,t=!1,s;for(s in l)if(l.hasOwnProperty(s)){var r=l[s];if(r!=null)switch(s){case"src":a=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,n));default:xe(e,n,s,r,l,null)}}t&&xe(e,n,"srcSet",l.srcSet,l,null),a&&xe(e,n,"src",l.src,l,null);return;case"input":ne("invalid",e);var d=s=r=t=null,p=null,b=null;for(a in l)if(l.hasOwnProperty(a)){var w=l[a];if(w!=null)switch(a){case"name":t=w;break;case"type":r=w;break;case"checked":p=w;break;case"defaultChecked":b=w;break;case"value":s=w;break;case"defaultValue":d=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(o(137,n));break;default:xe(e,n,a,w,l,null)}}Ud(e,s,d,p,b,r,t,!1);return;case"select":ne("invalid",e),a=r=s=null;for(t in l)if(l.hasOwnProperty(t)&&(d=l[t],d!=null))switch(t){case"value":s=d;break;case"defaultValue":r=d;break;case"multiple":a=d;default:xe(e,n,t,d,l,null)}n=s,l=r,e.multiple=!!a,n!=null?Da(e,!!a,n,!1):l!=null&&Da(e,!!a,l,!0);return;case"textarea":ne("invalid",e),s=t=a=null;for(r in l)if(l.hasOwnProperty(r)&&(d=l[r],d!=null))switch(r){case"value":a=d;break;case"defaultValue":t=d;break;case"children":s=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(o(91));break;default:xe(e,n,r,d,l,null)}Gd(e,a,t,s);return;case"option":for(p in l)l.hasOwnProperty(p)&&(a=l[p],a!=null)&&(p==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":xe(e,n,p,a,l,null));return;case"dialog":ne("beforetoggle",e),ne("toggle",e),ne("cancel",e),ne("close",e);break;case"iframe":case"object":ne("load",e);break;case"video":case"audio":for(a=0;a<di.length;a++)ne(di[a],e);break;case"image":ne("error",e),ne("load",e);break;case"details":ne("toggle",e);break;case"embed":case"source":case"link":ne("error",e),ne("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in l)if(l.hasOwnProperty(b)&&(a=l[b],a!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,n));default:xe(e,n,b,a,l,null)}return;default:if(Tc(n)){for(w in l)l.hasOwnProperty(w)&&(a=l[w],a!==void 0&&wo(e,n,w,a,l,void 0));return}}for(d in l)l.hasOwnProperty(d)&&(a=l[d],a!=null&&xe(e,n,d,a,l,null))}var Cm={};function Om(e,n,l,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,s=null,r=null,d=null,p=null,b=null,w=null;for(N in l){var A=l[N];if(l.hasOwnProperty(N)&&A!=null)switch(N){case"checked":break;case"value":break;case"defaultValue":p=A;default:a.hasOwnProperty(N)||xe(e,n,N,null,a,A)}}for(var g in a){var N=a[g];if(A=l[g],a.hasOwnProperty(g)&&(N!=null||A!=null))switch(g){case"type":N!==A&&(re=!0),s=N;break;case"name":N!==A&&(re=!0),t=N;break;case"checked":N!==A&&(re=!0),b=N;break;case"defaultChecked":N!==A&&(re=!0),w=N;break;case"value":N!==A&&(re=!0),r=N;break;case"defaultValue":N!==A&&(re=!0),d=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(o(137,n));break;default:N!==A&&xe(e,n,g,N,a,A)}}Nc(e,r,d,p,b,w,s,t);return;case"select":N=r=d=g=null;for(s in l)if(p=l[s],l.hasOwnProperty(s)&&p!=null)switch(s){case"value":break;case"multiple":N=p;default:a.hasOwnProperty(s)||xe(e,n,s,null,a,p)}for(t in a)if(s=a[t],p=l[t],a.hasOwnProperty(t)&&(s!=null||p!=null))switch(t){case"value":s!==p&&(re=!0),g=s;break;case"defaultValue":s!==p&&(re=!0),d=s;break;case"multiple":s!==p&&(re=!0),r=s;default:s!==p&&xe(e,n,t,s,a,p)}n=d,l=r,a=N,g!=null?Da(e,!!l,g,!1):!!a!=!!l&&(n!=null?Da(e,!!l,n,!0):Da(e,!!l,l?[]:"",!1));return;case"textarea":N=g=null;for(d in l)if(t=l[d],l.hasOwnProperty(d)&&t!=null&&!a.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:xe(e,n,d,null,a,t)}for(r in a)if(t=a[r],s=l[r],a.hasOwnProperty(r)&&(t!=null||s!=null))switch(r){case"value":t!==s&&(re=!0),g=t;break;case"defaultValue":t!==s&&(re=!0),N=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(o(91));break;default:t!==s&&xe(e,n,r,t,a,s)}Hd(e,g,N);return;case"option":for(var O in l)g=l[O],l.hasOwnProperty(O)&&g!=null&&!a.hasOwnProperty(O)&&(O==="selected"?e.selected=!1:xe(e,n,O,null,a,g));for(p in a)g=a[p],N=l[p],a.hasOwnProperty(p)&&g!==N&&(g!=null||N!=null)&&(p==="selected"?(g!==N&&(re=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol"):xe(e,n,p,g,a,N));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var H in l)g=l[H],l.hasOwnProperty(H)&&g!=null&&!a.hasOwnProperty(H)&&xe(e,n,H,null,a,g);for(b in a)if(g=a[b],N=l[b],a.hasOwnProperty(b)&&g!==N&&(g!=null||N!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(o(137,n));break;default:xe(e,n,b,g,a,N)}return;default:if(Tc(n)){for(var F in l)g=l[F],l.hasOwnProperty(F)&&g!==void 0&&!a.hasOwnProperty(F)&&wo(e,n,F,void 0,a,g);for(w in a)g=a[w],N=l[w],!a.hasOwnProperty(w)||g===N||g===void 0&&N===void 0||wo(e,n,w,g,a,N);return}}for(var y in l)g=l[y],l.hasOwnProperty(y)&&g!=null&&!a.hasOwnProperty(y)&&xe(e,n,y,null,a,g);for(A in a)g=a[A],N=l[A],!a.hasOwnProperty(A)||g===N||g==null&&N==null||xe(e,n,A,g,a,N)}function Kp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Rm(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var t=l[a],s=t.transferSize,r=t.initiatorType,d=t.duration;if(s&&d&&Kp(r)){for(r=0,d=t.responseEnd,a+=1;a<l.length;a++){var p=l[a],b=p.startTime;if(b>d)break;var w=p.transferSize,A=p.initiatorType;w&&Kp(A)&&(p=p.responseEnd,r+=w*(p<d?1:(d-b)/(p-b)))}if(--a,n+=8*(s+r)/(t.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var To=null,Eo=null;function fi(e){return e.nodeType===9?e:e.ownerDocument}function Jp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ip(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Fp(e,n,l,a){return l=fi(l).createElement(e),l[Xe]=a,l[ln]=n,Je(l,e,n),Ge(l),l}function Ao(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zo=null;function Mm(){var e=window.event;return e&&e.type==="popstate"?e===zo?!1:(zo=e,!0):(zo=null,!1)}var _o=typeof setTimeout=="function"?setTimeout:void 0,Dm=typeof clearTimeout=="function"?clearTimeout:void 0,$p=typeof Promise=="function"?Promise:void 0,Wp=typeof requestAnimationFrame=="function"?requestAnimationFrame:_o,Um=typeof queueMicrotask=="function"?queueMicrotask:typeof $p<"u"?function(e){return $p.resolve(null).then(e).catch(Hm)}:_o;function Hm(e){setTimeout(function(){throw e})}function Jl(e){return e==="head"}function Pp(e,n){var l=n,a=0;do{var t=l.nextSibling;if(e.removeChild(l),t&&t.nodeType===8)if(l=t.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(t),yt(n);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")Ho(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,Ho(l);for(var s=l.firstChild;s;){var r=s.nextSibling,d=s.nodeName;s[kt]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&s.rel.toLowerCase()==="stylesheet"||l.removeChild(s),s=r}}else l==="body"&&Ho(e.ownerDocument.body);l=t}while(l);yt(n)}function e1(e,n){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?n?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(n?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function n1(e,n,l){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,l!=null&&(e.style.viewTransitionClass=l),l=getComputedStyle(e),l.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var t=a=0;t<n.length;t++){var s=n[t];0<s.width&&0<s.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+l.paddingTop,e.marginBottom="-"+l.paddingBottom)}}function l1(e,n){e=e.style,n=n.style;var l=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=l==null||typeof l=="boolean"?"":(""+l).trim(),l=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=l==null||typeof l=="boolean"?"":(""+l).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(l=n.display,e.display=l==null||typeof l=="boolean"?"":l,l=n.margin,l!=null?e.margin=l:(l=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=l==null||typeof l=="boolean"?"":l,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Gm(e,n,l){return l=l.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=l.innerHeight&&e.left<=l.innerWidth}}function ko(e){var n=e.getBoundingClientRect(),l=getComputedStyle(e);return Gm(n,l,e)}function Lm(e){return e.documentElement.clientHeight}function Bm(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Ym(e,n,l,a,t,s,r,d,p){var b=n.nodeType===9?n:n.ownerDocument;try{var w=b.startViewTransition({update:function(){var g=b.defaultView,N=g.navigation&&g.navigation.transition,O=b.fonts.status;a();var H=[];if(O==="loaded"&&(Lm(b),b.fonts.status==="loading"&&H.push(b.fonts.ready)),O=H.length,e!==null)for(var F=e.suspenseyImages,y=0,h=0;h<F.length;h++){var j=F[h];if(!j.complete){var E=j.getBoundingClientRect();if(0<E.bottom&&0<E.right&&E.top<g.innerHeight&&E.left<g.innerWidth){if(y+=N1(j),y>Is){H.length=O;break}j=new Promise(Bm.bind(j)),H.push(j)}}}if(0<H.length)return g=Promise.race([Promise.all(H),new Promise(function(U){return setTimeout(U,500)})]).then(t,t),(N?Promise.allSettled([N.finished,g]):g).then(s,s);if(t(),N)return N.finished.then(s,s);s()},types:l});b.__reactViewTransition=w;var A=[];return w.ready.then(function(){for(var g=b.documentElement.getAnimations({subtree:!0}),N=0;N<g.length;N++){var O=g[N],H=O.effect,F=H.pseudoElement;if(F!=null&&F.startsWith("::view-transition")){A.push(O),O=H.getKeyframes();for(var y=F=void 0,h=!0,j=0;j<O.length;j++){var E=O[j],U=E.width;if(F===void 0)F=U;else if(F!==U){h=!1;break}if(U=E.height,y===void 0)y=U;else if(y!==U){h=!1;break}delete E.width,delete E.height,E.transform==="none"&&delete E.transform}h&&F!==void 0&&y!==void 0&&(H.setKeyframes(O),h=getComputedStyle(H.target,H.pseudoElement),h.width!==F||h.height!==y)&&(h=O[0],h.width=F,h.height=y,h=O[O.length-1],h.width=F,h.height=y,H.setKeyframes(O))}}r()},function(g){b.__reactViewTransition===w&&(b.__reactViewTransition=null);try{typeof g=="object"&&g!==null&&g.name==="InvalidStateError"&&(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null),g!==null&&p(g)}finally{a(),t(),r()}}),w.finished.finally(function(){for(var g=0;g<A.length;g++)A[g].cancel();b.__reactViewTransition===w&&(b.__reactViewTransition=null),d()}),w}catch{return a(),t(),r(),null}}function za(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}za.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},za.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,l=e.getAnimations({subtree:!0}),a=[],t=0;t<l.length;t++){var s=l[t].effect;s!==null&&s.target===e&&s.pseudoElement===n&&a.push(l[t])}return a},za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function a1(e){return{name:e,group:new za("group",e),imagePair:new za("image-pair",e),old:new za("old",e),new:new za("new",e)}}function jn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}jn.prototype.addEventListener=function(e,n,l){var a=null,t=null;if(!(l!=null&&typeof l!="boolean"&&(a=l.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(i1(s,e,n,l)===-1){var r=this,d=n;l!=null&&typeof l!="boolean"&&l.once===!0&&(d=function(p){r.removeEventListener(e,n,l),typeof n=="function"?n.call(this,p):n.handleEvent(p)}),a!==null&&(t=r.removeEventListener.bind(r,e,n,l),a.addEventListener("abort",t,{once:!0}),t=a.removeEventListener.bind(a,"abort",t)),a=pt(l),s.push({type:e,listener:n,optionsOrUseCapture:l,attachedListener:d,cleanup:t}),S(this._fragmentFiber.child,!1,qm,e,d,a)}this._eventListeners=s}};function qm(e,n,l,a){return fe(e).addEventListener(n,l,a),!1}jn.prototype.removeEventListener=function(e,n,l){var a=this._eventListeners;if(a!==null&&(n=i1(a,e,n,l),n!==-1)){var t=a[n];l=t.attachedListener;var s=t.cleanup;t=pt(t.optionsOrUseCapture),S(this._fragmentFiber.child,!1,Xm,e,l,t),a.splice(n,1),s!==null&&s()}};function Xm(e,n,l,a){return fe(e).removeEventListener(n,l,a),!1}function pt(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function t1(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function i1(e,n,l,a){if(e.length===0)return-1;a=t1(a);for(var t=0;t<e.length;t++){var s=e[t];if(s.type===n&&s.listener===l&&t1(s.optionsOrUseCapture)===a)return t}return-1}jn.prototype.dispatchEvent=function(e){var n=M(this._fragmentFiber);if(n===null)return!0;n=fe(n);var l=this._eventListeners;if(l!==null&&0<l.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(l)for(var t=0;t<l.length;t++){var s=l[t];a.addEventListener(s.type,s.attachedListener,pt(s.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),l)for(t=0;t<l.length;t++)s=l[t],a.removeEventListener(s.type,s.attachedListener,pt(s.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},jn.prototype.focus=function(e){S(this._fragmentFiber.child,!0,s1,e,void 0,void 0)};function s1(e,n){return e.tag===6?!1:(e=fe(e),nv(e,n))}jn.prototype.focusLast=function(e){var n=[];S(this._fragmentFiber.child,!0,Co,n,void 0,void 0);for(var l=n.length-1;0<=l&&!s1(n[l],e);l--);};function Co(e,n){return n.push(e),!1}jn.prototype.blur=function(){var e=M(this._fragmentFiber);e!==null&&(e=fe(e),e=fi(e).activeElement,e!==null&&S(this._fragmentFiber.child,!1,Vm,e,void 0,void 0))};function Vm(e,n){return e.tag===6?!1:(e=fe(e),e===n||e.contains(n)?(n.blur(),!0):!1)}jn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),S(this._fragmentFiber.child,!1,Qm,e,void 0,void 0)};function Qm(e,n){return e.tag===6||(e=fe(e),n.observe(e)),!1}jn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),S(this._fragmentFiber.child,!1,Zm,e,void 0,void 0);for(var l=n=0;l<Bn.length;l++){var a=Bn[l];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Bn[n++]=a}Bn.length=n}};function Zm(e,n){return e.tag===6||(e=fe(e),n.unobserve(e)),!1}var Bn=[],Oo=!1;function Km(e,n,l){Bn.push({fragmentInstance:e,observer:n,instance:l}),Oo||(Oo=!0,lv(function(){Oo=!1;var a=Bn;Bn=[];for(var t=0;t<a.length;t++){var s=a[t];s.observer.unobserve(s.instance)}}))}jn.prototype.getClientRects=function(){var e=[];return S(this._fragmentFiber.child,!1,Jm,e,void 0,void 0),e};function Jm(e,n){if(e.tag===6){e=e.stateNode;var l=e.ownerDocument.createRange();l.selectNodeContents(e),n.push.apply(n,l.getClientRects())}else e=fe(e),n.push.apply(n,e.getClientRects());return!1}jn.prototype.getRootNode=function(e){var n=M(this._fragmentFiber);return n===null?this:fe(n).getRootNode(e)},jn.prototype.compareDocumentPosition=function(e){var n=M(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var l=[];S(this._fragmentFiber.child,!1,Co,l,void 0,void 0);var a=fe(n);if(l.length===0){if(l=a,le(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(l=n)}n=this._fragmentFiber;var t=a=l.compareDocumentPosition(e);return l===e?t=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(l=J(n)[1],l===null?t=Node.DOCUMENT_POSITION_PRECEDING:(e=fe(l).compareDocumentPosition(e),t=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),t|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=fe(l[0]),t=fe(l[l.length-1]);var s=le(this._fragmentFiber)?n.parentElement:a;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=s.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=n.compareDocumentPosition(e),d=t.compareDocumentPosition(e),p=r&Node.DOCUMENT_POSITION_CONTAINED_BY||d&Node.DOCUMENT_POSITION_CONTAINED_BY;return d=a&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&d&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||s&&t===e||p||d?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!s&&t===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Im(n,this._fragmentFiber,l[0],l[l.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Im(e,n,l,a,t){var s=ca(t);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(l=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===n||s.alternate===n)){l=!0;break e}s=s.return}l=!1}return l}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=t.ownerDocument,t===s||t===s.documentElement||t===s.body;e:{for(s=n,n=M(n);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==n&&s.alternate!==n)){s=!0;break e}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!s)&&!(n=s===l)&&(n=on(l,s,Xn),n===null?n=!1:(S(n,!0,tl,s,l),s=ze,ze=null,n=s!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!s)&&!(n=s===a)&&(n=on(a,s,Xn),n===null?n=!1:(S(n,!0,qn,s,a),s=ze,$e=ze=null,n=s!==null)),n):!1}function c1(e,n){var l=e.ownerDocument.createRange();l.selectNodeContents(e),e=l.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}jn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(o(566));var n=[];S(this._fragmentFiber.child,!1,Co,n,void 0,void 0);var l=e!==!1;if(n.length===0){var a=J(this._fragmentFiber);if(a=l?a[1]||a[0]||M(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=fe(a),c1(e,l);return}if(a=fe(a),a.nodeType!==9){if(a.nodeType===11){l="host"in a?a.host:null,l!==null&&l.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=l?n.length-1:0;a!==(l?-1:n.length);){var t=n[a];t.tag===6?(t=fe(t),c1(t,l)):fe(t).scrollIntoView(e),a+=l?-1:1}};function Fm(e,n){return e=fe(e),r1(e,n),!1}function r1(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function o1(e,n){var l=n._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var t=l[a];e.addEventListener(t.type,t.attachedListener,pt(t.optionsOrUseCapture))}e.nodeType!==3&&(l=n._observers,l!==null&&l.forEach(function(s){for(var r=0,d=0;d<Bn.length;d++){var p=Bn[d];(p.fragmentInstance!==n||p.observer!==s||p.instance!==e)&&(Bn[r++]=p)}Bn.length=r,s.observe(e)}),r1(e,n))}function $m(e,n){var l=n._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var t=l[a];e.removeEventListener(t.type,t.attachedListener,pt(t.optionsOrUseCapture))}e.nodeType!==3&&(l=n._observers,l!==null&&l.forEach(function(s){typeof s.rootMargin=="string"?Km(n,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Ro(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var l=n;switch(n=n.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Ro(l),Hi(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function Wm(e,n,l,a){for(;e.nodeType===1;){var t=l;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[kt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==t.rel||e.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||e.getAttribute("title")!==(t.title==null?null:t.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(t.src==null?null:t.src)||e.getAttribute("type")!==(t.type==null?null:t.type)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var s=t.name==null?null:""+t.name;if(t.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=On(e.nextSibling),e===null)break}return null}function Pm(e,n,l){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=On(e.nextSibling),e===null))return null;return e}function d1(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=On(e.nextSibling),e===null))return null;return e}function Mo(e){return e.data==="$?"||e.data==="$~"}function Do(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ev(e,n){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||l.readyState!=="loading")n();else{var a=function(){n(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function On(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Uo=null;function u1(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(n===0)return On(e.nextSibling);n--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||n++}e=e.nextSibling}return null}function f1(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(n===0)return e;n--}else l!=="/$"&&l!=="/&"||n++}e=e.previousSibling}return null}function nv(e,n){function l(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",l,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",l,!0)}return a}function lv(e){Wp(function(){Wp(function(n){return e(n)})})}function p1(e,n,l){switch(n=fi(l),e){case"html":if(e=n.documentElement,!e)throw Error(o(452));return e;case"head":if(e=n.head,!e)throw Error(o(453));return e;case"body":if(e=n.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function h1(e,n,l){for(var a in l){var t=l[a];l.hasOwnProperty(a)&&t!=null&&xe(e,n,a,null,Cm,t)}l.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Kn&&(e.onclick=null),Hi(e)}function Ho(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Hi(e)}var Rn=new Map,m1=new Set;function pi(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var jl=Z.d;Z.d={f:av,r:tv,D:iv,C:sv,L:cv,m:rv,X:dv,S:ov,M:uv};function av(){var e=jl.f(),n=Bs();return e||n}function tv(e){var n=Oa(e);n!==null&&n.tag===5&&n.type==="form"?xf(n):jl.r(e)}var ht=typeof document>"u"?null:document;function v1(e,n,l){var a=ht;if(a&&typeof n=="string"&&n){var t=Tn(n);t='link[rel="'+e+'"][href="'+t+'"]',typeof l=="string"&&(t+='[crossorigin="'+l+'"]'),m1.has(t)||(m1.add(t),e={rel:e,crossOrigin:l,href:n},a.querySelector(t)===null&&(n=a.createElement("link"),Je(n,"link",e),Ge(n),a.head.appendChild(n)))}}function iv(e){jl.D(e),v1("dns-prefetch",e,null)}function sv(e,n){jl.C(e,n),v1("preconnect",e,n)}function cv(e,n,l){jl.L(e,n,l);var a=ht;if(a&&e&&n){var t='link[rel="preload"][as="'+Tn(n)+'"]';n==="image"&&l&&l.imageSrcSet?(t+='[imagesrcset="'+Tn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(t+='[imagesizes="'+Tn(l.imageSizes)+'"]')):t+='[href="'+Tn(e)+'"]';var s=t;switch(n){case"style":s=mt(e);break;case"script":s=vt(e)}if(!(Rn.has(s)||(e=P({rel:"preload",href:n==="image"&&l&&l.imageSrcSet?void 0:e,as:n},l),Rn.set(s,e),a.querySelector(t)!==null||n==="style"&&a.querySelector(hi(s))||n==="script"&&a.querySelector(mi(s))))){var r=a.createElement("link");Je(r,"link",e),n==="style"&&(r[Ui]=!0,r.onload=r.onerror=function(){zd(r)}),Ge(r),a.head.appendChild(r)}}}function rv(e,n){jl.m(e,n);var l=ht;if(l&&e){var a=n&&typeof n.as=="string"?n.as:"script",t='link[rel="modulepreload"][as="'+Tn(a)+'"][href="'+Tn(e)+'"]',s=t;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=vt(e)}if(!Rn.has(s)&&(e=P({rel:"modulepreload",href:e},n),Rn.set(s,e),l.querySelector(t)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(mi(s)))return}a=l.createElement("link"),Je(a,"link",e),Ge(a),l.head.appendChild(a)}}}function ov(e,n,l){jl.S(e,n,l);var a=ht;if(a&&e){var t=Ra(a).hoistableStyles,s=mt(e);n=n||"default";var r=t.get(s);if(!r){var d={loading:0,preload:null};if(r=a.querySelector(hi(s)))d.loading=5;else{e=P({rel:"stylesheet",href:e,"data-precedence":n},l),(l=Rn.get(s))&&Go(e,l);var p=r=a.createElement("link");Ge(p),Je(p,"link",e),p._p=new Promise(function(b,w){p.onload=b,p.onerror=w}),p.addEventListener("load",function(){d.loading|=1}),p.addEventListener("error",function(){d.loading|=2}),d.loading|=4,Ks(r,n,a)}r={type:"stylesheet",instance:r,count:1,state:d},t.set(s,r)}}}function dv(e,n){jl.X(e,n);var l=ht;if(l&&e){var a=Ra(l).hoistableScripts,t=vt(e),s=a.get(t);s||(s=l.querySelector(mi(t)),s||(e=P({src:e,async:!0},n),(n=Rn.get(t))&&Lo(e,n),s=l.createElement("script"),Ge(s),Je(s,"link",e),l.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(t,s))}}function uv(e,n){jl.M(e,n);var l=ht;if(l&&e){var a=Ra(l).hoistableScripts,t=vt(e),s=a.get(t);s||(s=l.querySelector(mi(t)),s||(e=P({src:e,async:!0,type:"module"},n),(n=Rn.get(t))&&Lo(e,n),s=l.createElement("script"),Ge(s),Je(s,"link",e),l.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},a.set(t,s))}}function x1(e,n,l,a){var t=(t=Tl.current)?pi(t):null;if(!t)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=mt(l.href),n=Ra(t).hoistableStyles,a=n.get(l),a||(a={type:"style",instance:null,count:0,state:null},n.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=mt(l.href);var s=Ra(t).hoistableStyles,r=s.get(e);if(r||(t=t.ownerDocument||t,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=t.querySelector(hi(e)))?s._p||(r.instance=s,r.state.loading=5):(s=Rn.get(e),s||(s={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},Rn.set(e,s)),fv(t,e,s,r.state))),n&&a===null)throw Error(o(528,""));return r}if(n&&a!==null)throw Error(o(529,""));return null;case"script":return n=l.async,l=l.src,typeof l=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(l=vt(l),n=Ra(t).hoistableScripts,a=n.get(l),a||(a={type:"script",instance:null,count:0,state:null},n.set(l,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function mt(e){return'href="'+Tn(e)+'"'}function hi(e){return'link[rel="stylesheet"]['+e+"]"}function g1(e){return P({},e,{"data-precedence":e.precedence,precedence:null})}function fv(e,n,l,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ui]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Ui]=!0,n.onload=n.onerror=zd.bind(null,n),Je(n,"link",l),Ge(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function vt(e){return'[src="'+Tn(e)+'"]'}function mi(e){return"script[async]"+e}function y1(e,n,l){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Tn(l.href)+'"]');if(a)return n.instance=a,Ge(a),a;var t=P({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ge(a),Je(a,"style",t),Ks(a,l.precedence,e),n.instance=a;case"stylesheet":t=mt(l.href);var s=e.querySelector(hi(t));if(s)return n.state.loading|=4,n.instance=s,Ge(s),s;a=g1(l),(t=Rn.get(t))&&Go(a,t),s=(e.ownerDocument||e).createElement("link"),Ge(s);var r=s;return r._p=new Promise(function(d,p){r.onload=d,r.onerror=p}),Je(s,"link",a),n.state.loading|=4,Ks(s,l.precedence,e),n.instance=s;case"script":return s=vt(l.src),(t=e.querySelector(mi(s)))?(n.instance=t,Ge(t),t):(a=l,(t=Rn.get(s))&&(a=P({},l),Lo(a,t)),e=e.ownerDocument||e,t=e.createElement("script"),Ge(t),Je(t,"link",a),e.head.appendChild(t),n.instance=t);case"void":return null;default:throw Error(o(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Ks(a,l.precedence,e));return n.instance}function Ks(e,n,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=a.length?a[a.length-1]:null,s=t,r=0;r<a.length;r++){var d=a[r];if(d.dataset.precedence===n)s=d;else if(s!==t)break}s?s.parentNode.insertBefore(e,s.nextSibling):(n=l.nodeType===9?l.head:l,n.insertBefore(e,n.firstChild))}function Go(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Lo(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Js=null;function b1(e,n,l){if(Js===null){var a=new Map,t=Js=new Map;t.set(l,a)}else t=Js,a=t.get(l),a||(a=new Map,t.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),t=0;t<l.length;t++){var s=l[t];if(!(s[kt]||s[Xe]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(n)||"";r=e+r;var d=a.get(r);d?d.push(s):a.set(r,[s])}}return a}function Bo(e,n,l){e=e.ownerDocument||e,e.head.insertBefore(l,n==="title"?e.querySelector("head > title"):null)}function pv(e,n,l){if(l===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function j1(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function S1(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function N1(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function w1(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=N1(n),e.suspenseyImages.push(n)),e=vv.bind(e),n.decode().then(e,e))}function hv(e,n,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var t=mt(a.href),s=n.querySelector(hi(t));if(s){n=s._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=vi.bind(e),n.then(e,e)),l.state.loading|=4,l.instance=s,Ge(s);return}s=n.ownerDocument||n,a=g1(a),(t=Rn.get(t))&&Go(a,t),s=s.createElement("link"),Ge(s);var r=s;r._p=new Promise(function(d,p){r.onload=d,r.onerror=p}),Je(s,"link",a),l.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,n),(n=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=vi.bind(e),n.addEventListener("load",l),n.addEventListener("error",l))}}var Is=0;function mv(e,n){return e.stylesheets&&e.count===0&&$s(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&$s(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+n);0<e.imgBytes&&Is===0&&(Is=62500*Rm());var t=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$s(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>Is?50:800)+n);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(t)}}:null}function T1(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)$s(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function vi(){this.count--,T1(this)}function vv(){this.imgCount--,T1(this)}var Fs=null;function $s(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Fs=new Map,n.forEach(xv,e),Fs=null,vi.call(e))}function xv(e,n){if(!(n.state.loading&4)){var l=Fs.get(e);if(l)var a=l.get(null);else{l=new Map,Fs.set(e,l);for(var t=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<t.length;s++){var r=t[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(l.set(r.dataset.precedence,r),a=r)}a&&l.set(null,a)}t=n.instance,r=t.getAttribute("data-precedence"),s=l.get(r)||a,s===a&&l.set(null,t),l.set(r,t),this.count++,a=vi.bind(this),t.addEventListener("load",a),t.addEventListener("error",a),s?s.parentNode.insertBefore(t,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(t,e.firstChild)),n.state.loading|=4}}var xt={$$typeof:He,Provider:null,Consumer:null,_currentValue:sl,_currentValue2:sl,_threadCount:0};function gv(e,n,l,a,t,s,r,d,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yc(0),this.hiddenUpdates=yc(null),this.identifierPrefix=a,this.onUncaughtError=t,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function E1(e,n,l,a,t,s,r,d,p,b,w,A){return e=new gv(e,n,l,r,p,b,w,A,d),n=1,s===!0&&(n|=24),s=an(3,null,null,n),e.current=s,s.stateNode=e,n=er(),n.refCount++,e.pooledCache=n,n.refCount++,s.memoizedState={element:a,isDehydrated:l,cache:n},tr(s),e}function A1(e){return e?(e=Xa,e):Xa}function z1(e,n,l,a,t,s){t=A1(t),a.context===null?a.context=t:a.pendingContext=t,a=Ul(n),a.payload={element:l},s=s===void 0?null:s,s!==null&&(a.callback=s),l=Hl(e,a,n),l!==null&&(rn(l,e,n),Kt(l,e,n))}function _1(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<n?l:n}}function Yo(e,n){_1(e,n),(e=e.alternate)&&_1(e,n)}function k1(e){if(e.tag===13||e.tag===31){var n=ua(e,67108864);n!==null&&rn(n,e,67108864),Yo(e,67108864)}}function C1(e){if(e.tag===13||e.tag===31){var n=bn();n=bc(n);var l=ua(e,n);l!==null&&rn(l,e,n),Yo(e,n)}}var gt=!0;function yv(e,n,l,a){var t=L.T;L.T=null;var s=Z.p;try{Z.p=2,qo(e,n,l,a)}finally{Z.p=s,L.T=t}}function bv(e,n,l,a){var t=L.T;L.T=null;var s=Z.p;try{Z.p=8,qo(e,n,l,a)}finally{Z.p=s,L.T=t}}function qo(e,n,l,a){if(gt){var t=Xo(a);if(t===null)No(e,n,a,Ws,l),R1(e,a);else if(Sv(t,e,n,l,a))a.stopPropagation();else if(R1(e,a),n&4&&-1<jv.indexOf(e)){for(;t!==null;){var s=Oa(t);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=sa(s.pendingLanes);if(r!==0){var d=s;for(d.pendingLanes|=2,d.entangledLanes|=2;r;){var p=1<<31-pn(r);d.entanglements[1]|=p,r&=~p}al(s),(ue&6)===0&&(Hs=un()+500,oi(0))}}break;case 31:case 13:d=ua(s,2),d!==null&&rn(d,s,2),Bs(),Yo(s,2)}if(s=Xo(a),s===null&&No(e,n,a,Ws,l),s===t)break;t=s}t!==null&&a.stopPropagation()}else No(e,n,a,null,l)}}function Xo(e){return e=Ac(e),Vo(e)}var Ws=null;function Vo(e){if(Ws=null,e=ca(e),e!==null){var n=v(e);if(n===null)e=null;else{var l=n.tag;if(l===13){if(e=T(n),e!==null)return e;e=null}else if(l===31){if(e=G(n),e!==null)return e;e=null}else if(l===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Ws=e,null}function O1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(R0()){case vd:return 2;case xd:return 8;case Ci:case M0:return 32;case gd:return 268435456;default:return 32}default:return 32}}var Qo=!1,Il=null,Fl=null,$l=null,xi=new Map,gi=new Map,Wl=[],jv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function R1(e,n){switch(e){case"focusin":case"focusout":Il=null;break;case"dragenter":case"dragleave":Fl=null;break;case"mouseover":case"mouseout":$l=null;break;case"pointerover":case"pointerout":xi.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":gi.delete(n.pointerId)}}function yi(e,n,l,a,t,s){return e===null||e.nativeEvent!==s?(e={blockedOn:n,domEventName:l,eventSystemFlags:a,nativeEvent:s,targetContainers:[t]},n!==null&&(n=Oa(n),n!==null&&k1(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,t!==null&&n.indexOf(t)===-1&&n.push(t),e)}function Sv(e,n,l,a,t){switch(n){case"focusin":return Il=yi(Il,e,n,l,a,t),!0;case"dragenter":return Fl=yi(Fl,e,n,l,a,t),!0;case"mouseover":return $l=yi($l,e,n,l,a,t),!0;case"pointerover":var s=t.pointerId;return xi.set(s,yi(xi.get(s)||null,e,n,l,a,t)),!0;case"gotpointercapture":return s=t.pointerId,gi.set(s,yi(gi.get(s)||null,e,n,l,a,t)),!0}return!1}function M1(e){var n=ca(e.target);if(n!==null){var l=v(n);if(l!==null){if(n=l.tag,n===13){if(n=T(l),n!==null){e.blockedOn=n,Td(e.priority,function(){C1(l)});return}}else if(n===31){if(n=G(l),n!==null){e.blockedOn=n,Td(e.priority,function(){C1(l)});return}}else if(n===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ps(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var l=Xo(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);Ec=a,l.target.dispatchEvent(a),Ec=null}else return n=Oa(l),n!==null&&k1(n),e.blockedOn=l,!1;n.shift()}return!0}function D1(e,n,l){Ps(e)&&l.delete(n)}function Nv(){Qo=!1,Il!==null&&Ps(Il)&&(Il=null),Fl!==null&&Ps(Fl)&&(Fl=null),$l!==null&&Ps($l)&&($l=null),xi.forEach(D1),gi.forEach(D1)}function ec(e,n){e.blockedOn===n&&(e.blockedOn=null,Qo||(Qo=!0,c.unstable_scheduleCallback(c.unstable_NormalPriority,Nv)))}var nc=null;function U1(e){nc!==e&&(nc=e,c.unstable_scheduleCallback(c.unstable_NormalPriority,function(){nc===e&&(nc=null);for(var n=0;n<e.length;n+=3){var l=e[n],a=e[n+1],t=e[n+2];if(typeof a!="function"){if(Vo(a||l)===null)continue;break}var s=Oa(l);s!==null&&(e.splice(n,3),n-=3,Tr(s,{pending:!0,data:t,method:l.method,action:a},a,t))}}))}function yt(e){function n(p){return ec(p,e)}Il!==null&&ec(Il,e),Fl!==null&&ec(Fl,e),$l!==null&&ec($l,e),xi.forEach(n),gi.forEach(n);for(var l=0;l<Wl.length;l++){var a=Wl[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Wl.length&&(l=Wl[0],l.blockedOn===null);)M1(l),l.blockedOn===null&&Wl.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var t=l[a],s=l[a+1],r=t[ln]||null;if(typeof s=="function")r||U1(l);else if(r){var d=null;if(s&&s.hasAttribute("formAction")){if(t=s,r=s[ln]||null)d=r.formAction;else if(Vo(t)!==null)continue}else d=r.action;typeof d=="function"?l[a+1]=d:(l.splice(a,3),a-=3),U1(l)}}}function H1(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return t=r})},focusReset:"manual",scroll:"manual"})}function n(){t!==null&&(t(),t=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,t=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),t!==null&&(t(),t=null)}}}function Zo(e){this._internalRoot=e}lc.prototype.render=Zo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(o(409));var l=n.current,a=bn();z1(l,a,e,n,null,null)},lc.prototype.unmount=Zo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;z1(e.current,2,null,e,null,null),Bs(),n[Ca]=null}};function lc(e){this._internalRoot=e}lc.prototype.unstable_scheduleHydration=function(e){if(e){var n=wd();e={blockedOn:null,target:e,priority:n};for(var l=0;l<Wl.length&&n!==0&&n<Wl[l].priority;l++);Wl.splice(l,0,e),l===0&&M1(e)}};var G1=u.version;if(G1!=="19.3.1")throw Error(o(527,G1,"19.3.1"));Z.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(o(188)):(e=Object.keys(e).join(","),Error(o(268,e)));return e=_(n),e=e!==null?z(e):null,e=e===null?null:e.stateNode,e};var wv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ac=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ac.isDisabled&&ac.supportsFiber)try{At=ac.inject(wv),fn=ac}catch{}}return ji.createRoot=function(e,n){if(!m(e))throw Error(o(299));var l=!1,a="",t=Af,s=zf,r=_f;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(t=n.onUncaughtError),n.onCaughtError!==void 0&&(s=n.onCaughtError),n.onRecoverableError!==void 0&&(r=n.onRecoverableError)),n=E1(e,1,!1,null,null,l,a,null,t,s,r,H1),e[Ca]=n.current,So(e),new Zo(n)},ji.hydrateRoot=function(e,n,l){if(!m(e))throw Error(o(299));var a=!1,t="",s=Af,r=zf,d=_f,p=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(t=l.identifierPrefix),l.onUncaughtError!==void 0&&(s=l.onUncaughtError),l.onCaughtError!==void 0&&(r=l.onCaughtError),l.onRecoverableError!==void 0&&(d=l.onRecoverableError),l.formState!==void 0&&(p=l.formState)),n=E1(e,1,!0,n,l??null,a,t,p,s,r,d,H1),n.context=A1(null),l=n.current,a=bn(),a=bc(a),t=Ul(a),t.callback=null,Hl(l,t,a),l=a,n.current.lanes=l,_t(n,l),al(n),e[Ca]=n.current,So(e),new lc(n)},ji.version="19.3.1",ji}var J1;function Mv(){if(J1)return Io.exports;J1=1;function c(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(c)}catch(u){console.error(u)}}return c(),Io.exports=Rv(),Io.exports}var Dv=Mv();const Uv=c=>c.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Hv=c=>c.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,f,o)=>o?o.toUpperCase():f.toLowerCase()),I1=c=>{const u=Hv(c);return u.charAt(0).toUpperCase()+u.slice(1)},o0=(...c)=>c.filter((u,f,o)=>!!u&&u.trim()!==""&&o.indexOf(u)===f).join(" ").trim(),Gv=c=>{for(const u in c)if(u.startsWith("aria-")||u==="role"||u==="title")return!0};var Lv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Bv=R.forwardRef(({color:c="currentColor",size:u=24,strokeWidth:f=2,absoluteStrokeWidth:o,className:m="",children:v,iconNode:T,...G},k)=>R.createElement("svg",{ref:k,...Lv,width:u,height:u,stroke:c,strokeWidth:o?Number(f)*24/Number(u):f,className:o0("lucide",m),...!v&&!Gv(G)&&{"aria-hidden":"true"},...G},[...T.map(([_,z])=>R.createElement(_,z)),...Array.isArray(v)?v:[v]]));const W=(c,u)=>{const f=R.forwardRef(({className:o,...m},v)=>R.createElement(Bv,{ref:v,iconNode:u,className:o0(`lucide-${Uv(I1(c))}`,`lucide-${c}`,o),...m}));return f.displayName=I1(c),f};const Yv=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],id=W("arrow-down",Yv);const qv=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],aa=W("arrow-left",qv);const Xv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Nl=W("arrow-right",Xv);const Vv=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Tt=W("arrow-up-right",Vv);const Qv=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Zv=W("arrow-up",Qv);const Kv=[["rect",{width:"18",height:"14",x:"3",y:"5",rx:"2",ry:"2",key:"12ruh7"}],["path",{d:"M7 15h4M15 15h2M7 11h2M13 11h4",key:"1ueiar"}]],Jv=W("captions",Kv);const Iv=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14v7",key:"1g90b9"}],["path",{d:"M20 10v11",key:"1iqoj0"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18v3",key:"1yp0dc"}],["path",{d:"M8 14v7",key:"n3cwzv"}]],Fv=W("chart-no-axes-combined",Iv);const $v=[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]],Wv=W("check-check",$v);const Pv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],od=W("check",Pv);const e2=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],n2=W("chevron-right",e2);const l2=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],F1=W("chevron-up",l2);const a2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],t2=W("circle-check",a2);const i2=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],s2=W("copy",i2);const c2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],r2=W("crosshair",c2);const o2=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],dd=W("download",o2);const d2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],rc=W("external-link",d2);const u2=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],f2=W("eye-off",u2);const p2=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],h2=W("eye",p2);const m2=[["path",{d:"m18.226 5.226-2.52-2.52A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.351",key:"1k2beg"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}],["path",{d:"M8 18h1",key:"13wk12"}]],d0=W("file-pen-line",m2);const v2=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],x2=W("house",v2);const g2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],y2=W("image",g2);const b2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Ti=W("layers",b2);const j2=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]],u0=W("library-big",j2);const S2=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],N2=W("library",S2);const w2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],Nt=W("maximize-2",w2);const T2=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],E2=W("menu",T2);const A2=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],z2=W("monitor",A2);const _2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],na=W("play",_2);const k2=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],C2=W("refresh-cw",k2);const O2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ei=W("rotate-ccw",O2);const R2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]],M2=W("scan-search",R2);const D2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 8h8",key:"1jbsf9"}],["path",{d:"M7 12h10",key:"b7w52i"}],["path",{d:"M7 16h6",key:"1vyc9m"}]],U2=W("scan-text",D2);const H2=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],G2=W("shield-check",H2);const L2=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],Ai=W("sparkles",L2);const B2=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"qn84l0"}],["path",{d:"M13 5v2",key:"dyzc3o"}],["path",{d:"M13 17v2",key:"1ont0d"}],["path",{d:"M13 11v2",key:"1wjjxi"}]],f0=W("ticket",B2);const Y2=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]],q2=W("workflow",Y2);const X2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ud=W("x",X2);const V2=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],Q2=W("zoom-in",V2);const Z2=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],K2=W("zoom-out",Z2),J2=JSON.parse(document.getElementById("embedded-files")?.textContent??"{}");function Sn(c){return J2[c]||c}function fd({size:c=22}){return i.jsx("svg",{width:c,height:c,viewBox:"0 0 36 36",fill:"currentColor","aria-hidden":"true",children:[0,30,60,90,120,150].map(u=>i.jsx("path",{d:"M16 0h4v36h-4z",transform:"rotate("+u+" 18 18)"},u))})}function p0({frames:c}){return i.jsx("span",{className:"report-art","aria-label":"心智测评报告实录",children:[1,0,2].map(u=>i.jsx("img",{src:Sn(c[u]),loading:"lazy",draggable:"false",alt:["心智原型","成长路径","内在资源"][u]},u))})}function pd({full:c,compact:u}){return i.jsxs("a",{className:u?"pill-resume":c?"btn solid":"resume",href:Sn("./Carrie-AI-Portfolio.pdf"),download:"Carrie-AI-Portfolio.pdf",children:[c?"下载项目履历":"项目履历",i.jsx(dd,{size:14,"aria-hidden":"true"})]})}const Po=[["home","首页"],["projects","核心项目"],["others","工具与 Skill"],["method","工作方法"],["about","关于我"]];function I2({route:c,detail:u}){const[f,o]=R.useState(!1),[m,v]=R.useState(c),T=c.split("/")[0];R.useEffect(()=>{function k(){const _=Po.filter(([S])=>document.getElementById(S)?.getBoundingClientRect().top<=140),z=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;v(z&&window.scrollY>0?"about":_.at(-1)?.[0]||"home")}if(!u)return k(),window.addEventListener("scroll",k,{passive:!0}),()=>window.removeEventListener("scroll",k)},[u,c]),R.useEffect(()=>{o(!1)},[c]);const G=u?T==="game"?"others":"projects":m;return i.jsxs("header",{className:"pill-nav-shell",children:[i.jsxs("nav",{className:"pill-nav","aria-label":"主导航",children:[i.jsxs("a",{href:"#home","aria-label":"Carrie 首页",className:"pill-brand",onClick:()=>o(!1),children:[i.jsx(fd,{size:18}),i.jsx("span",{children:"Carrie"})]}),i.jsx("span",{className:"pill-divider","aria-hidden":"true"}),i.jsx("span",{className:"pill-nav-links",id:"main-nav",children:Po.map(([k,_])=>i.jsxs("a",{href:"#"+k,"aria-current":k===G?"location":void 0,onClick:()=>o(!1),children:[k==="home"&&i.jsx(x2,{size:13,"aria-hidden":"true"}),_]},k))}),i.jsx("span",{className:"pill-divider","aria-hidden":"true"}),i.jsx(pd,{compact:!0}),i.jsx("button",{type:"button",className:"pill-menu-btn","aria-controls":"mobile-nav","aria-expanded":f,"aria-label":f?"收起导航":"展开导航",onClick:()=>o(!f),children:f?i.jsx(ud,{size:16}):i.jsx(E2,{size:16})})]}),f&&i.jsx("div",{className:"mobile-drawer",id:"mobile-nav",children:Po.map(([k,_])=>i.jsx("a",{href:"#"+k,onClick:()=>o(!1),children:_},k))})]})}function F2(){return i.jsx("div",{className:"doc-shell",children:i.jsxs("footer",{className:"site-footer",children:[i.jsx("span",{children:"© 2026 Carrie · AI Product Portfolio"}),i.jsxs("a",{href:"#home",children:["返回顶部 ",i.jsx(Zv,{size:14})]})]})})}function Yn({label:c,badge:u,children:f}){return i.jsxs("div",{className:"section-title",children:[i.jsxs("div",{className:"micro",children:[u?i.jsx("span",{className:"step-badge",children:u}):i.jsx("i",{}),i.jsx("span",{children:c})]}),i.jsx("h2",{children:f})]})}function oc({images:c,start:u,onClose:f}){const[o,m]=R.useState(u),[v,T]=R.useState(!1),G=R.useRef(),k=R.useRef(),_=S=>{T(!1),m(M=>(M+S+c.length)%c.length)};R.useEffect(()=>{const S=document.activeElement,M=document.body.style.overflow;document.body.style.overflow="hidden",G.current.focus();function le(J){if(J.key==="Escape"&&f(),J.key==="ArrowLeft"&&_(-1),J.key==="ArrowRight"&&_(1),J.key==="Tab"){const Ee=[...k.current.querySelectorAll("button")],fe=Ee.indexOf(document.activeElement)+(J.shiftKey?-1:1);J.preventDefault(),Ee[(fe+Ee.length)%Ee.length].focus()}}return window.addEventListener("keydown",le),()=>{window.removeEventListener("keydown",le),document.body.style.overflow=M,S?.focus({preventScroll:!0})}},[]);const z=c[o];return i.jsxs("div",{className:"gallery",ref:k,role:"dialog","aria-modal":"true","aria-label":"项目截图预览",children:[i.jsxs("div",{className:"gallery-top",children:[i.jsxs("span",{children:[o+1," / ",c.length]}),i.jsx("strong",{children:z.title}),i.jsx("button",{type:"button",className:"round","aria-label":v?"适应窗口":"放大原图",onClick:()=>T(!v),children:v?i.jsx(K2,{size:19}):i.jsx(Q2,{size:19})}),i.jsx("button",{type:"button",className:"round","aria-label":"关闭预览",ref:G,onClick:f,children:i.jsx(ud,{size:20})})]}),i.jsx("div",{className:"gallery-display"+(v?" zoomed":""),onClick:S=>{S.target===S.currentTarget&&f()},children:i.jsx("img",{src:Sn(z.src),alt:z.title,onClick:()=>T(!v)},z.src)}),i.jsxs("div",{className:"gallery-bottom",children:[i.jsx("button",{type:"button",className:"round","aria-label":"上一张",onClick:()=>_(-1),children:i.jsx(aa,{size:19})}),i.jsx("p",{"aria-live":"polite",children:z.caption}),i.jsx("button",{type:"button",className:"round","aria-label":"下一张",onClick:()=>_(1),children:i.jsx(Nl,{size:19})})]})]})}const ge=(c,u,f)=>({src:"./assets/"+c,title:u,caption:f}),dc=[{id:"assessment",featured:!0,number:"01",short:"测评工坊",title:"测评工坊",category:"AI PRODUCT · 0→1",badge:"Vibe Coding · 0→1 平台",action:"体验测评工坊 Demo",status:"企业内部系统 · 0 → 1 自研配置后台与 H5 端",role:"心理测评研发、带队设计 H5 报告、Vibe Coding 独立开发后台与渲染端、验收并延伸至销售与运营",question:"做心理测评，为什么要先改样稿再从零自研一套平台？",hook:"原有测评后台录入排版费时、无法呈现新版 H5 报告且不支持 MCP。我先带队用 H5 样稿验证阅读体验，再独立开发配置后台、计分引擎与 H5 端，并延伸支持销售赠测与运营复盘。",cardOutcome:"测评用户数翻 4 倍 · 完成效率提升 70% · 4,058 份累计答卷",summary:{pain:"传统流程制作和上传测评报告耗时长，旧后台无法还原新版图表版式，也没有批量导入能力。",solution:"先做 H5 样稿验证呈现价值，再用 AI 辅助编程 0→1 自研配置后台、计分引擎与 MCP 批量导入链路。",outcome:"新工坊接入后，平台做测评的用户数翻 4 倍，心理测评完成效率提升 70%；累计 3,264 名去重访客提交 4,058 份答卷，并完成 534 条显示条件回读验收。"},demoTitle:"可交互工作台：H5 报告、答卷切换与配套后台",demoIntro:"展开后可切换不同答卷查看心智图谱变化，回放 MCP 批量交付与回读验收，并切换运营、销售、研发三个角色视角。",proof:"平台累计数据取自 2026 年 6 月 11 日首条提交至 12 月 30 日 17:54（北京时间）。按浏览器访客标识去重，149 份无标识答卷仅计入提交数。数据覆盖生产库历史测评，包含可能的试答。",stats:[["4×","平台测评用户数增长","累计 3,264 去重访客 · 覆盖 36 套测评"],["+70%","心理测评完成效率提升","MCP 批量导入替代逐段手工录入排版"],["4,058","累计提交答卷","123 个自定义模块 · 534 条条件全量回读"]],meta:{impact:"用户数翻 4 倍 · 完成效率 +70%",scope:"0→1 自研后台 + H5 端 + MCP",domain:"内部效率平台 · 心理测评 · 销售运营"},beforeFlow:["人工编写长文案","逐段录入旧后台","二次手动排版","无法还原 H5 图表"],afterFlow:["H5 样稿验证体验","Vibe Coding 自研工坊","MCP 批量导入","534 条条件回读验收"],impactRows:[["01 用户与业务规模","旧后台传统报告基线","用户数翻 4 倍（累计 3,264 去重访客 / 4,058 答卷）"],["02 心理测评完成效率","人工逐段录入与排版","整体完成效率提升 70%"],["03 视觉与数据验收","手工肉眼核对易遗漏","4,096 组合验证 · 123 模块 / 534 条件全量回读"],["04 跨部门业务闭环","仅支持单点内容发布","打通销售批次赠测发码与运营周报复盘"]],frames:["./assets/assessment/mind-top.png","./assets/assessment/mind-growth.png","./assets/assessment/mind-resources.png"],cover:"./assets/assessment/mind-top.png",story:[["先验后建","先用 H5 样稿验证报告价值，确认旧后台受限再立项自研","需求来自日常心理测评研发的真实卡点。我没有一上来就重写系统，而是先带测评同事做出 H5 报告样稿，用“原型名片给结论 → 图谱讲依据 → 经营场景给建议”验证体验。确认旧后台既无法还原图表版式又不支持 MCP 批量导入后，才立项从零自研，避免无效开发。"],["0→1 与排障","用 Vibe Coding 独立开发全链路，解决雷达图渲染阻塞","我用 AI 辅助编程独立完成量表编辑器、计分引擎、H5 渲染端与 MCP 导入接口，让测评同事审核完内容即可批量导入草稿，省去逐段录入和二次排版。遇到《理想恋人》自定义雷达图被过滤的阻塞时，收窄为按分数绘图的安全 SVG 支持，并让编辑器与 H5 端复用同一套渲染逻辑。"],["验收与协同","全量回读核验 534 条条件，并把工具延伸到销售与运营","验收阶段用 4,096 种风格题答法与 200 份随机答卷校验计分，导入后回读核对全部 123 个模块和 534 条显示条件，抽查 20 个模块在 390/430/1440 三种屏宽下均无横向溢出。上线后继续对接销售批次发码赠测（5 码本地验证 + 线上实测兑换）与运营周报复盘，打通跨部门日常使用。"]],result:"新测评工坊接入后，平台做测评的用户数翻 4 倍，心理测评完成效率提升 70%，生产库累计 3,264 名去重访客提交 4,058 份答卷。测评同事通过 MCP 批量导入省去重复录入与排版；12 月 9 日验收心智测评草稿时，首屏与资源图回读截图与导入前预览一致，12 月 11 日发布 v12。截至 12 月 25 日 14 时，固定上架 11 个测评，当周收到 218 份答卷。",reflection:{pitfall:"初期希望支持任意自定义图表，结果《理想恋人》雷达图导入后被平台过滤为空白；同时从零自研也带来了长期维护与多角色适配成本。",learned:"内部工具立项要克制边界：先用低成本样稿验证价值，再决定是否自研；遇到复杂图形需求，应把开放代码收窄为按分数驱动的安全结构化组件。",next:"结合运营周报持续追踪不同上架测评的完测率与报告阅读表现，把配置规范与 MCP 批量验收流程沉淀为团队标准上线手册。"},images:[ge("assessment/mind-top.png","心智原型名片","线上草稿回读后渲染的示例首屏，人物只作经营风格参照。"),ge("assessment/mind-growth.png","横向与纵向成长","导入前预览，按企业阶段与团队规模给出协作建议。"),ge("assessment/mind-resources.png","内在资源分布","平台回读示例，突出显示当前答卷相对靠前的两项资源。"),ge("assessment/mind-sketch.png","H5 设计原稿","带领测评同事制作的心智测评 H5 样稿，点击放大后可滚动查看。"),ge("assessment/question.png","量表编辑器","支持配置题目、选项与反向计分。"),ge("assessment/weekly.png","运营周报","固定 11 个上架测评的周度答卷与渠道复盘视图。")]},{id:"game",featured:!1,number:"S1",short:"游戏 UX 评审",title:"游戏 UX 评审工作台",category:"GAME UX",badge:"业余探索 · 自动化评审",action:"体验游戏评审 Demo",status:"游戏研发提效 · 批量评审与人工复核工作台",role:"拆解评分标准、整理同类参考图库、开发评审工作流、复核评测结果",question:"怎样让 AI 评审游戏界面时有据可查，并让美术和策划愿意用？",hook:"面对游戏界面人工走查标准分散、耗时较长的问题，我把 UX 规范拆成 78 项可核验评分项与同类参考图库，做出从批量送审到人工复核审批的工作台。",cardOutcome:"13 张实机评测 · 背包 60 分 → 改稿 100 分",summary:{pain:"界面评审依赖人工逐张走查，标准分散，改稿前后缺乏统一的对比依据。",solution:"结合 Apple HIG、WCAG 与交互原则拆出 6 类界面 78 项评分项和 10 张参考图，开发批量送审到人工复核的工作台。",outcome:"跑通首批 13 张实机截图自动评测与 P0 复核；背包原稿 60 分，按建议补充搜索与筛选的方案 A 复评达 100 分。"},demoTitle:"可交互工作台：批量评审与双图对照",demoIntro:"展开后可在 13 张实机截图里筛选 P0，点开「背包」对照《我的花园世界》仓库图，体验人工复核与导出离线 H5。",proof:"评分规则库与参考图库 · 首批 13 张实机截图覆盖 5 类场景 · 另含 Unity 热区与真机排版核验",stats:[["6类 / 78项","量化 UX 评分标尺","拆解 Apple HIG、WCAG 与 10 张参考图"],["13张","首批实机截图并发评测","触发 3 张 P0 并识别加载态误报"],["60 → 100","背包改稿复评验证","补齐搜索、筛选与选中提示后复评达标"]],meta:{impact:"13 张实机评测 · 背包 60→100 分",scope:"评分标尺 + 参考图库 + 审批流",domain:"业余跨界探索 · 游戏 UX 质检"},beforeFlow:["人工逐张走查截图","评价口径分散难对齐","缺少同类参考对照","改稿效果难量化"],afterFlow:["拆解 78 项 UX 评分项","匹配同类参考图库","批量评测 + 标画面依据","人工纠偏审批 + 导出 H5"],impactRows:[["01 评审依据","依赖主观经验点评","6 类界面 78 项评分项 + 10 张《我的花园世界》参考图"],["02 批量送审与排障","单张人工整理反馈","首批 13 张实机截图并发评测，识别加载态误报"],["03 改稿效果验证","背包原稿评分 60 分","补齐搜索与筛选的方案 A 复评达 100 分"],["04 跨角色信任机制","AI 黑盒结论易受抵触","保留人工纠正分类、通过/退回审批与热区核验"]],frames:["replay/bag.webp","replay/ref-bag_warehouse.webp","replay/bag-a.webp"].map(c=>"./assets/game/"+c),cover:"./assets/game/replay/bag.webp",story:[["拆解标准","把模糊的体验评价，拆成 78 个评分项与 10 张参考图","直接让大模型自由点评往往流于空泛。我先整理 Apple HIG、WCAG 与菲茨定律等原则，为 6 类游戏界面拆出 78 个评分项和每类 4 条 P0 检查；同时按玩家任务收录 10 张《我的花园世界》同类界面作对照。比如待审背包缺少搜索和品质排序，对着参考仓库图就能直接讨论改法。"],["解决阻力","AI 标画面依据、程序算分、人保留纠偏与最终审批权","为降低美术与策划对 AI 评测的抵触，我没有把 AI 打分做成黑盒定论，而是让 AI 识别场景并逐项标出画面依据，由程序按权重算分，同时保留人工纠正分类、审批通过/退回与导出离线 H5 的入口。例如「待领取通知」初判为主界面（置信度 95%），经人工纠正按「邮件与设置」完成评审。"],["复核闭环","识别加载态误报，并用背包改稿验证规则有效性","首批 13 张实机截图全部完成评测，其中 3 张触发 P0。回看「居民订单」原图发现画面仍处于“正在同步订单”的加载态，据此明确需等待加载完成再送审，避免误报干扰研发。背包原稿开发态评分为 60 分，按建议补齐搜索、品质筛选和选中反馈的方案 A 在复评中获得 100 分。"]],result:"两批共 14 条记录已进入人工审批流，跑通了从批量送审、规则扣分到人工复核审批与离线 H5 导出的完整闭环。",reflection:{pitfall:"首批实机评测中，静态截图把「居民订单」“正在同步订单”的加载态误判为 P0 缺陷，且「待领取通知」初判场景发生偏差。",learned:"AI 适合做前置筛查和给出画面依据，不适合替代研发与美术拍板；保留人工纠偏和审批权，才能降低跨部门落地阻力。",next:"补充送审前截图状态规范校验，并用两版背包的同任务寻物实测验证玩家真实耗时与误点率，同时将 Unity 热区测量纳入前置校验。"},images:[ge("game/replay/bag.webp","待审背包原稿","实机批次的背包原稿。顶部是装饰标题，底部有分类标签，画面中没有搜索框。"),ge("game/replay/ref-bag_warehouse.webp","同类参考 · 仓库","《我的花园世界》仓库。搜索和品质排序放在物品网格上方，选中后在底部显示详情。"),ge("game/replay/bag-a.webp","背包改稿 · 方案 A","单独复评的改稿。对照原图补齐了搜索、筛选和选中提示，复评达 100 分（待人工复核）。"),ge("game/replay/orders.webp","居民订单 · P0 复核","截图时订单仍在同步，回看原图排除了加载态误报。"),ge("game/bag-targets.png","补充验证 · Unity 热区","另用 Unity 测量可点击区域。仓库两个加号为 28 × 28 px，项目及格线为 88 px。"),ge("game/overflow.jpg","补充验证 · 真机排版","兑换商城真机核对，对比设计稿定位长文案越框问题。")]},{id:"ip",featured:!0,number:"02",short:"IP 运营工作台",title:"IP 运营工作台",category:"DIFY WORKFLOW",badge:"IP 知识库 · Dify Agent 编排",action:"体验内容运营 Demo",status:"IP 知识库建设 · Dify Agent 编排",role:"清洗老师的书籍与课程资料、搭建知识库、编排 Dify 工作流、设计五维评分和复测",question:"怎样为百万粉丝头部 IP 团队，搭建一套高标准可复用的口播自动化工作台？",hook:"面对全网粉丝过百万、累计点赞超 400 万的两位头部 IP 导师（迪尔茨与吉利根），常规通用提示词很容易口吻失真、伤及账号口碑。我清洗两位老师的书籍与课程建独立知识库，用 4 条 Dify 工作流与 30 节点代码护栏跑通从检索、起稿、评分到双语字幕交付的闭环。",cardOutcome:"服务全网 100万+ 粉丝 / 400万+ 赞双 IP · 30 节点编排 · 60 篇同题复测",summary:{pain:"两位导师全网粉丝过百万、点赞超 400 万，对专业准确度与口吻要求严格；人工备稿、改稿与双语字幕对齐耗时且难跨成员复用。",solution:"按老师清洗 14 本原著、课程与字幕建独立知识库，用 Dify 编排 4 条确定性工作流（核心流 30 节点 + Python 代码护栏）接入双空间工作台。",outcome:"用 60 篇同题复测定位 26 篇低分问题并迭代至 V3.4.2，向研发交付接口约定与验收清单，向运营输出 11 张跟练教程。"},demoTitle:"可交互工作台：双空间生成、评分与字幕审校",demoIntro:"展开后可在迪尔茨空间选择选题、回放生成并送入五维评分，或切到吉利根空间校对并导出剪映双轨 SRT 字幕。",proof:"服务迪尔茨与吉利根双 IP 运营团队（全网粉丝 100 万+、累计点赞 400 万+）· 172 篇历史稿拆解与 60 篇同题复测数据来自迪尔茨",stats:[["100万+","服务双 IP 全网粉丝规模","覆盖迪尔茨与吉利根两支核心运营团队"],["400万+","双 IP 累计点赞量级","面向成熟头部大号的高门槛口播自动化"],["30节点 / 4流","确定性 Dify 工程编排","14 本原著入库 · 172 篇拆解 · 60 篇复测"]],meta:{impact:"服务 100万+ 粉丝 / 400万+ 赞双 IP 团队",scope:"双独立知识库 + 4 条 Dify 流 + 11 页教程",domain:"头部 IP 内容运营提效 · Dify 工程编排"},beforeFlow:["人工翻课找素材","靠经验手写改稿","口吻靠编辑反复对齐","手工切分双语字幕"],afterFlow:["建双老师独立库","4 条 Dify 工作流","五维 70 分评分","双轨 SRT + 11 页教程"],impactRows:[["01 多团队复用架构","两支团队各写各的难复用","1 套工作台隔离双空间知识库与规则，新老师可复用"],["02 内容结构与评分","编辑手感难成标准","拆解 172 篇历史稿 + 五维 70 分合格线与红线拦截"],["03 质量纠偏闭环","生成自检漏掉 26 篇低分","补入具体场景约束，V3.4.2 同题重跑形成 26 组对照"],["04 团队落地与交付","缺少统一上手材料","交付原型、接口约定、验收清单与 11 页图文跟练教程"]],frames:["./assets/ip/01.webp","./assets/ip/05.webp","./assets/ip/07.webp"],cover:"./assets/ip/01.webp",story:[["知识库建设","清洗书籍和课程，为两位老师各建一套知识库","两支团队都要为老师准备抖音口播，但所需素材不同。我清洗书籍、线上和线下课讲稿及字幕，按主题或概念切分，分别整理为核心理论、课程案例、中英术语和表达边界。迪尔茨的素材侧重管理场景，吉利根的素材保留关系主题、原声故事与具身练习。我用代表性选题检查检索结果能否找到对应老师的理论和案例。"],["流程开发","用 Dify Agent 编排把知识检索、生成和自检接起来","我把选题和视频类型接到检索分支，先取当前老师的知识，再按时长找对应的高赞稿范例。生成流能并行试写不同切角和结构，程序检查篇幅、格式与人称，不合格时修复一次，随后提示运营复核。我将生成、独立改稿、五维评分和音画对齐四条流接入工作台。新增老师可换知识库、术语和口吻规则，复用同一套流程。"],["范例与评分","把高赞稿的写法和编辑判断变成可复用的标准","我拆解高赞稿的开场、论证与收尾，再用 172 篇迪尔茨历史稿校准四类结构，并为短稿和长稿整理独立范例库。评分流从观点、开场、逻辑、老师口吻和中英表达五个维度找原文依据，结合当前空间规则给出分数与具体改法。"],["复测与推广","用 60 篇同题复测纠偏，并交付 11 页操作教程推动上手","V3.2.2 跑 10 个话题共 60 篇稿件虽通过生成自检，但人工评分有 26 篇低于 70 分（集中在标题照搬、缺少具体冲突与术语偏难，其中 12 篇指出术语难懂）。据此补写具体场景与对话约束，V3.4.2 同题重跑保留 26 组对照供复评。同步交付前端原型、接口约定、验收清单和 11 张跟练教程，降低团队使用门槛。"]],result:"交付物包含双空间原型、4 条 Dify 工作流配置、接口约定、上线验收清单及 11 页图文跟练教程。上线验收明确要求核对双账号空间隔离，以及双轨 SRT 导入剪映后保持原时间轴。",reflection:{pitfall:"V3.2.2 同题跑出的 60 篇稿件全部通过了“生成自检”，但人工评分仍有 26 篇低于 70 分，问题集中在标题照搬、缺少具体冲突与术语偏难。",learned:"不能让生成模型“既当运动员又当裁判”。必须把评分拆成独立工作流，并用真实低分案例反推提示词里的具体管理场景与对话约束。",next:"推进 V3.4.2 26 组前后对照的人工复评，持续把人工确认的优质稿回流至范例库，并跟踪双团队在备稿与字幕环节的日常使用率。"},images:[ge("ip/01.webp","操作教程 · 工作台首页","运营从文案生成模块进入，填写主题、用途和生成方式，从多版稿里挑选。"),ge("ip/05.webp","操作教程 · 选稿与改稿","运营可原地编辑或发出明确修改指令，保留当前版本上下文。"),ge("ip/07.webp","操作教程 · 五维评分","展示总分、五维拆解、规则命中情况与可执行改稿建议。"),ge("ip/09.webp","操作教程 · 成稿与范例库","按空间查找历史成稿，人工确认的优质稿可按时长回流范例库。"),ge("ip/11.webp","操作教程 · 双语字幕审校","核对每句中英文和时间码，导出剪映双轨 SRT 交给剪辑。")]},{id:"course-ops",featured:!0,number:"03",short:"课程运营原型工作台",title:"课程运营多端原型工作台",category:"VIBE CODING · PROTOTYPE",badge:"42 页面态 · 变更单直出",action:"体验原型工作台",liveUrl:"https://lulu1373.github.io/course-ops-prototype-workbench/",status:"B 端教务系统 · 对标小鹅通改造与 AI 研发交接工作台",role:"对标小鹅通梳理双端改造需求、用 Vibe Coding 做出 42 态可交互原型、搭建画布修订与研发变更单导出工作台",question:"怎样把对标小鹅通的双端改造需求，做成业务能直接点、研发能直接改的评审工作台？",hook:"面对替代与升级小鹅通的复杂教务需求，静态原型和长 PRD 往往在评审与研发交接中失真。我用 Vibe Coding 搭建了覆盖管理后台 24 态与小程序 18 态的双端原型工作台，并打通画布批注、5 条业务流与研发变更单/AI 改源码提示词导出。",cardOutcome:"双端 42 个可交互页面态 · 5 条业务流 · 一键导出研发变更单与改源码提示词",summary:{pain:"小鹅通存在单节上传繁琐、助教点评需 4 维手工筛选、海外学员缺手机号难开课等卡点；传统静态原型也难以讲清跨端规则与权限边界。",solution:"把管理后台 24 态与小程序 18 态收进三栏可交互原型工作台，串起 5 条端到端业务流，支持身份切换、画布直接改文案并导出变更单与 AI 改源码提示词。",outcome:"形成可独立打开与离线导出的 V1.0 双端评审基线，让运营、助教和研发在同一可交互画面里对齐需求并直连 React 源码组件。"},demoTitle:"可交互工作台：双端核心页面态与在线完整体验",demoIntro:"下方可切换查看 5 个核心原型页面态与业务规则，也可以一键打开线上完整版，体验 42 个页面态、5 条流程画布与画布可视化修订。",proof:"覆盖大智慧管理后台 V1.0（24 态）与用户端小程序 V1.0（18 态）· 线上地址 lulu1373.github.io/course-ops-prototype-workbench",stats:[["42态","双端可交互页面态","管理后台 24 态 + 用户端小程序 18 态"],["5条","端到端业务流画布","串联上传优化、督学点评、开课退款与防盗"],["2类","自动化研发交接产物","画布批注直出变更单与 AI 改源码提示词"]],meta:{impact:"42 态双端原型 · 5 条完整业务流",scope:"管理后台 24 态 + 小程序 18 态 + 画布修订",domain:"B 端教务系统 · 对标小鹅通改造 · 研发交接提效"},beforeFlow:["静态原型与长文档","单节上传与手工筛选","海外无手机号难开课","改动靠截图口头传研发"],afterFlow:["42 态双端可交互原型","批量排期与助教直达","海外邀请码 / UID 开课","画布批注直出变更单"],impactRows:[["01 课程上传与排期","小鹅通单节上传与逐节设置解锁时间","素材预传 + 下架防误购 + 批量加小节 + 按天递增排期 + 跨课复用"],["02 助教点评与督学","助教每次需 4 维手工筛选找本组作业","后台绑定助教与分组，小程序零筛选直达待评列表并做角色权限隔离"],["03 海外开课与防盗","无国内手机号难注册，防盗与完课口径混杂","海外免注册邀请码 / UID 直通；禁拖动+跑马灯+80% 心跳与退款回收"],["04 评审与研发交接","口头对齐易偏差，改动需人工再写文档","画布直接改文案/批注，映射 React 源码路径，一键导出变更单与离线包"]],frames:["./assets/course-ops/workbench.png","./assets/course-ops/batch-unlock.png","./assets/course-ops/checkin.png"],cover:"./assets/course-ops/workbench.png",story:[["痛点重塑","对标小鹅通四大高频卡点，重构上传、助教点评与海外开课流程","先拆解课程运营日常最耗时的操作：把零散单节上传改为“素材中心预传 → 下架草稿防误购 → 批量添加小节 → 按天递增排期”四步流程，支持跨课程复用与复制开新期；在后台绑定“助教 ↔ 负责分组”，让助教在小程序端零筛选直达待评作业；补充海外免注册邀请码与 UID 授权路径，解决海外学员无法用国内手机号上课的阻塞。"],["双端协同","42 个页面态 + 5 条端到端业务流，把权限隔离与防盗规则做成可切换视角","将管理后台 24 个页面态与用户端小程序 18 个页面态收进同一评审工作台，串起上传优化、开课预授权与退款回收、学员学习防盗、跨端打卡督学和教务学情数据 5 条业务流。工作台支持一键切换“课程运营视角（单类目）”与“超管全目录”、“授权助教”与“普通学员”，让业务方直接点选确认边界，而不是靠脑补静态图。"],["研发交接","画布可视化修订，一键导出研发变更单、AI 改源码提示词与离线评审包","为了适配 Vibe Coding 与研发快速迭代节奏，我在工作台里加入“画布修订”模式：评审现场可直接点击修改文案、隐藏控件、添加批注，右侧同步列出交互规则与对应 React 源码组件路径，并一键生成 Markdown 研发变更单、AI 改源码提示词和离线单文件评审包，缩短从评审拍板到代码修改的距离。"]],result:"已部署可公开访问的双端交互工作台（42 个页面态、5 条可视化业务流），支持标准桌面/宽屏/小程序多视口切换、独立预览页面、导出 Markdown 变更单与离线评审包，让课程运营与研发团队围绕同一真实基线推进 V1.0 落地。",reflection:{pitfall:"初期单靠图文对照评审稿，业务和研发仍经常在权限隔离、空态与跨端状态联动上产生理解分歧，反复返工沟通。",learned:"用 AI 辅助开发做原型时，与其画一堆静态线框图，不如直接做出带真实状态切换和规则说明的可交互工作台，并把“评审批注”直接转成结构化变更单与源码提示词。",next:"随着 V1.0 进入研发排期，持续用版本基线对照功能追踪真实上线偏差，并把这套“多端原型 + 变更单导出”模式沉淀为内部产品设计的通用脚手架。"},images:[ge("course-ops/workbench.png","三栏多端原型工作台","左侧 24/18 页面态与 5 条业务流，中间实时可交互原型，右侧属性检查与变更单导出。"),ge("course-ops/materials.png","教学素材中心","500GB 云端存储复用提醒、3.5h/5GB 断点续传与引用次数删除保护。"),ge("course-ops/directory.png","章节目录（上传优化）","支持顶层独立课节、展开章节、跨课程复用课时与防盗标记。"),ge("course-ops/batch-unlock.png","批量设置解锁排期","支持统一设置与按天递增排期，弹窗内实时预览全部课节解锁时间。"),ge("course-ops/checkin.png","打卡督学与助教点评","结构化打卡模板、纯文本机审、精选置顶与助教待评队列。"),ge("course-ops/students.png","学员开课与海外授权","支持手机号、用户 ID 与海外免注册邀请码开课及赠课管理。")]}],Si=dc.find(c=>c.id==="ip").images,wi=[Si[0],ge("ip/02.webp","填写选题","选择视频用途和生成方式，输入主题与补充要求。"),ge("ip/03.webp","选择流派和交付格式","根据内容需要选择流派、骨架、批量模式和输出语言。"),ge("ip/04.webp","跟进异步任务","查看后台任务状态，完成后回到生成结果。"),Si[1],ge("ip/06.webp","关联原稿评分","保留来源稿件，确认待评文本后发起评分。"),Si[2],ge("ip/08.webp","独立体检","需要临时评估一段文字时，单独粘贴待评内容。"),Si[3],ge("ip/10.webp","导入字幕","导入已有文本或 SRT，按视频比例设置字幕长度。"),Si[4]],jt=dc.filter(c=>c.featured),$2=[{id:"course-review",team:"课程与内容团队",tag:"审稿提效 50% · PoC → MVP",title:"课程视频 AI 审稿台",summary:"面向课程视频人工逐帧校对耗时的痛点，组合 ASR 词级时间码、字幕 OCR 与双 Agent 编排，自动产出带时间码和截图证据的审查稿 Excel。",highlights:["结合人工审稿使整体效率提升 50%；严格按“先 PoC 门禁、再立项 MVP”推进，避免无效开发","经 10 行样表人工逐行复核，检出人工遗漏问题并明确补齐标点检查需求后进入 MVP"],chips:["提效 50%","多模态对齐","双 Agent 编排","Excel 证据导出"]},{id:"social-skills",team:"市场与内容运营",tag:"可复用 Skill · 飞书直连",title:"社媒评论采集与用户画像 Skill 套件",summary:"将小红书笔记详情、抖音一/二级评论与知乎评论抓取封装为带环境自检的标准化 Skill，同事可直接复用，并串联评论与头像用户画像分析。",highlights:["支持小红书、抖音、知乎数据采集并导出 JSONL / CSV / XLSX，降低运营手工整理成本","画像分析 Skill 直连飞书多维表，自动交付简图、详图、PDF 与原始数据表"],chips:["小红书/抖音/知乎爬虫","用户画像分析","飞书多维表","同事一键复用"]},{id:"assessment-skills",team:"测评研发团队",tag:"SOP 固化 · 自动化验收",title:"测评制作与 MCP 上线校验 Skill 链",summary:"将书籍拆解转量表、中文报告写作规范与 MCP 批量上传验收沉淀为系列专用 Skill，把隐性质量要求变成自动化执行门禁。",highlights:["覆盖书籍转测评框架、报告排版规范与 MCP 上传同步，减少跨成员交付口径偏差","强制约束线上回读对账与多屏宽渲染抽查，避免仅凭接口返回成功就误判上线"],chips:["书籍转量表","MCP 上传校验","回读对账","团队 SOP 沉淀"]},{id:"game-ux",team:"业余跨界探索",tag:"保留可交互 Demo",title:"游戏 UX 评审工作台",summary:"业余帮游戏行业朋友探索的界面自动评审工具。拆解 6 类界面 78 项评分项与 10 张同类参考图，跑通批量送审、P0 核查与人工审批闭环。",highlights:["完成首批 13 张实机截图自动评测，识别出加载态误报并保留人工纠偏与审批权","背包原稿 60 分，按建议补齐搜索与筛选的方案 A 复评达 100 分，支持导出离线 H5"],chips:["78 项评分标尺","批量送审","人工复核审批","离线 H5 导出"],caseId:"game"}],St=[{name:"上周",dates:"12.12 — 12.18",total:308,listed:227,funnel:[253,204,158],wechat:98,direct:129},{name:"本周",dates:"12.19 — 12.25",total:227,listed:218,funnel:[226,181,143],wechat:102,direct:116}],$1=["进入答题页","提交答卷","到达报告末尾"],W2={total:"全目录 · 34 项",listed:"固定上架 · 11 项"};function P2(){const[c,u]=R.useState("total"),f=St[0][c],o=f-St[1][c],m=(100*o/f).toFixed(1);return i.jsxs("section",{className:"ad-compare","aria-label":"答卷变化",children:[i.jsx("h4",{children:"本周少收了多少份答卷？"}),i.jsx("div",{className:"ad-segments",role:"group","aria-label":"比较范围",children:Object.entries(W2).map(([v,T])=>i.jsx("button",{type:"button","aria-pressed":c===v,onClick:()=>u(v),children:T},v))}),i.jsxs("div",{className:"ad-delta","aria-live":"polite",children:[i.jsxs("strong",{children:["−",o]})," 份 ",i.jsxs("span",{children:["环比下降 ",m,"%"]})]}),St.map(v=>i.jsxs("div",{className:"ad-comparison-row",children:[i.jsx("span",{children:v.dates}),i.jsx("div",{className:"ad-track",children:i.jsx("div",{style:{width:100*v[c]/St[0].total+"%"}})}),i.jsx("b",{children:v[c]})]},v.name)),i.jsx("p",{className:"ad-detail",children:c==="total"?"目录里还包括已下架或未上架的项目。切到「固定上架」，比较同一批测评的表现。":"按同一批上架测评对齐，上周排除 81 份，本周排除 9 份。两种口径的差值来自范围外答卷。"})]})}function ex(){const[c,u]=R.useState(St[1]);return i.jsxs("section",{"aria-label":"上架测评漏斗与渠道",className:"ad-funnel",children:[i.jsxs("div",{className:"ad-subhead",children:[i.jsx("h4",{children:"上架 11 项"}),i.jsx("div",{className:"ad-segments",role:"group","aria-label":"查看周期",children:St.map(f=>i.jsx("button",{type:"button","aria-pressed":f===c,onClick:()=>u(f),children:f.name},f.name))})]}),i.jsx("p",{className:"ad-caption",children:"按匿名访客标识统计，提交环节只计同一时段内先进入同一测评、再提交答卷的访客。"}),c.funnel.map((f,o)=>i.jsxs("div",{className:"ad-funnel-row",children:[i.jsx("span",{children:$1[o]}),i.jsx("div",{className:"ad-track",children:i.jsx("div",{style:{width:100*f/c.funnel[0]+"%"}})}),i.jsx("b",{children:f})]},$1[o])),i.jsx("p",{className:"ad-caption",children:"答卷来源 · 份"}),i.jsxs("div",{className:"ad-channels",children:[i.jsxs("span",{children:["微信 ",i.jsx("b",{children:c.wechat})]}),i.jsxs("span",{children:["直达或未知 ",i.jsx("b",{children:c.direct})]})]})]})}function nx(){return i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"ad-split",children:[i.jsx(P2,{}),i.jsx(ex,{})]}),i.jsx("p",{className:"ad-footnote",children:"数据来自 2026 年 12 月 25 日运营周报。两个周期均从周六 00:00 至周五 14:00，按北京时间统计。"})]})}const h0="DEMO-OLD",lx={已核销:"该码已使用，请换一个码。",已作废:"该码已作废，请联系发码方。"};function ax({onCreate:c}){function u(f){f.preventDefault();const o=new FormData(f.currentTarget),m=Array.from({length:Number(o.get("quantity"))},(v,T)=>({value:"DEMO-"+String(T+1).padStart(3,"0"),state:"可使用"}));c({name:o.get("assessment"),channel:o.get("channel"),codes:m})}return i.jsxs("form",{className:"ad-fields",onSubmit:u,children:[i.jsx("h4",{children:"创建赠测批次"}),i.jsxs("label",{children:["适用测评",i.jsxs("select",{name:"assessment",children:[i.jsx("option",{children:"你的人生剧本"}),i.jsx("option",{children:"亲子关系剧透测试"})]})]}),i.jsxs("div",{className:"ad-pair",children:[i.jsxs("label",{children:["赠测渠道",i.jsxs("select",{name:"channel",children:[i.jsx("option",{children:"微信"}),i.jsx("option",{children:"线下活动"})]})]}),i.jsxs("label",{children:["发码数量",i.jsx("select",{name:"quantity",defaultValue:"2",children:[1,2,3].map(f=>i.jsxs("option",{value:f,children:[f," 枚"]},f))})]})]}),i.jsx("button",{className:"ad-primary",type:"submit",children:"创建批次"})]})}async function tx(c){try{return await navigator.clipboard.writeText(c),"已复制 "+c+"，已填入兑换栏。"}catch{return"已填入兑换栏，可选中文本手动复制。"}}function ix({batch:c,notice:u,onFill:f,onVoid:o}){const m=c.codes.filter(v=>v.state==="已核销").length;return i.jsxs("div",{className:"ad-list",children:[i.jsx("h4",{children:c.name}),i.jsxs("p",{className:"ad-detail",children:[c.channel," · ",m," 笔核销 · 实付 ¥0.00"]}),c.codes.map(({value:v,state:T})=>i.jsxs("div",{className:"ad-code-row",children:[i.jsx("button",{type:"button","aria-label":"填入 "+v,onClick:()=>f(v),children:v}),i.jsx("button",{type:"button",title:"复制并填入","aria-label":"复制 "+v,onClick:()=>f(v,!0),children:i.jsx(s2,{size:14,"aria-hidden":"true"})}),i.jsx("span",{children:T}),T==="可使用"&&i.jsx("button",{type:"button","aria-label":"作废 "+v,onClick:()=>o(v),children:"作废"})]},v)),i.jsx("p",{className:"ad-detail",role:"status",children:u||"点任意兑换码即可填入。每个码只能解锁一份报告。"})]})}function sx(c,u){if(u===h0)return"该码已过期，请联系发码方。";const f=c.codes.find(o=>o.value===u);return f?lx[f.state]:"找不到该兑换码，请核对后重试。"}function cx({entry:c,onFill:u,onSubmit:f}){return i.jsxs("form",{className:"ad-fields",onSubmit:f,children:[i.jsx("h4",{children:"模拟用户兑换"}),i.jsx("p",{className:"ad-detail",children:"每次提交模拟一位完成答题的用户，在支付页用兑换码解锁报告。"}),i.jsxs("label",{children:["兑换码",i.jsx("input",{required:!0,value:c.input,maxLength:32,onChange:o=>u(o.target.value),autoComplete:"off",placeholder:"填写兑换码"})]}),i.jsxs("div",{className:"ad-actions",children:[i.jsx("button",{type:"submit",disabled:!c.input.trim(),className:"ad-primary",children:"兑换报告"}),i.jsx("button",{type:"button",onClick:()=>u(h0),children:"试用过期码"})]}),i.jsx("p",{role:"status",className:"ad-feedback",children:c.message})]})}function rx({initialBatch:c}){const[u,f]=R.useState(c),[o,m]=R.useState({input:c.codes[0].value});async function v(k,_=!1){const z={input:k};if(m(z),_){const S=await tx(k);m(M=>M===z?{...M,notice:S}:M)}}function T(k,_){f(z=>({...z,codes:z.codes.map(S=>S.value===k?{...S,state:_}:S)}))}function G(k){k.preventDefault();const _=o.input.trim().toUpperCase(),z=sx(u,_);z||T(_,"已核销"),m({input:_,message:z||"报告已解锁，实付 ¥0.00。再试一次可验证重复兑换。"})}return i.jsxs(i.Fragment,{children:[i.jsx(ix,{batch:u,notice:o.notice,onFill:v,onVoid:k=>T(k,"已作废")}),i.jsx(cx,{entry:o,onFill:v,onSubmit:G})]})}function ox(){const[c,u]=R.useState(null);return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"ad-split",children:c?i.jsx(rx,{initialBatch:c}):i.jsxs(i.Fragment,{children:[i.jsx(ax,{onCreate:u}),i.jsxs("div",{className:"ad-empty",children:[i.jsx(f0,{size:36,strokeWidth:1.35,"aria-hidden":"true"}),i.jsx("h4",{children:"在支付页解锁报告"}),i.jsx("p",{className:"ad-detail",children:"创建批次后，首个码会自动填入。兑换成功记为零元交付，保留渠道核销记录。"})]})]})}),i.jsx("p",{className:"ad-footnote",children:"本地模拟 · 兑换码仅供试用，核销记录与真实周报独立。重置后可重新建批。"})]})}const dx={type:"scale",maximum:5,reverse:!1,question:"遇到压力时，我能主动向身边的人求助。",report:"下次感到压力时，试着告诉一位信任的人，你最需要什么样的帮助。"};function ux({draft:c,answer:u,onAnswer:f}){const o=c.type==="scale",m=o?Array.from({length:c.maximum},(v,T)=>({value:T+1,label:String(T+1)})):[{value:c.maximum,label:"是"},{value:0,label:"否"}];return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"ad-answers",role:"group","aria-label":"选择答案",children:m.map(({value:v,label:T})=>i.jsx("button",{type:"button","aria-label":o?T+" 分":T,"aria-pressed":u===v,onClick:()=>f(v),children:T},T))}),o&&i.jsxs("div",{className:"ad-scale-key",children:[i.jsx("span",{children:"完全不符合"}),i.jsx("span",{children:"完全符合"})]})]})}function fx({draft:c,answer:u,onAnswer:f}){const o=c.reverse?c.maximum+1-u:u;return i.jsxs("section",{"aria-label":"试答预览",className:"ad-preview",children:[i.jsx("div",{className:"ad-preview-label",children:"试答预览"}),i.jsx("h4",{children:c.question.trim()||"请填写题目"}),i.jsx(ux,{draft:c,answer:u,onAnswer:f}),i.jsx("div",{className:"ad-result","aria-live":"polite",children:u===null?"选择一个答案，预览得分和报告。":i.jsxs(i.Fragment,{children:[i.jsxs("strong",{children:[o," / ",c.maximum," 分"]}),i.jsx("p",{children:c.report.trim()||"请填写报告解读"})]})})]})}function px({draft:c,edit:u}){return i.jsxs("div",{className:"ad-fields",children:[i.jsxs("div",{className:"ad-pair",children:[i.jsxs("label",{children:["题型",i.jsxs("select",{value:c.type,onChange:f=>u({type:f.target.value,reverse:!1}),children:[i.jsx("option",{value:"scale",children:"量表题"}),i.jsx("option",{value:"single",children:"单选题"})]})]}),i.jsxs("label",{children:["最高分",i.jsx("select",{value:c.maximum,onChange:f=>u({maximum:Number(f.target.value)}),children:[3,5,7].map(f=>i.jsxs("option",{value:f,children:[f," 分"]},f))})]})]}),i.jsxs("label",{children:["题目",i.jsx("textarea",{rows:2,maxLength:64,value:c.question,onChange:f=>u({question:f.target.value})})]}),c.type==="scale"?i.jsxs("label",{className:"ad-reverse",children:[i.jsx("input",{type:"checkbox",checked:c.reverse,onChange:f=>u({reverse:f.target.checked})}),"反向计分"]}):i.jsx("p",{className:"ad-detail",children:"选择「是」得最高分，选择「否」得 0 分。"}),i.jsxs("label",{children:["报告解读",i.jsx("textarea",{rows:3,maxLength:120,value:c.report,onChange:f=>u({report:f.target.value})})]})]})}function hx(){const[c,u]=R.useState(dx),[f,o]=R.useState(null),[m,v]=R.useState(!1),T=f!==null&&c.question.trim()&&c.report.trim();function G(k){("type"in k||"maximum"in k||"question"in k)&&o(null),v(!1),u(_=>({..._,...k}))}return i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"ad-split",children:[i.jsx(px,{draft:c,edit:G}),i.jsxs("div",{className:"ad-publish",children:[i.jsx(fx,{draft:c,answer:f,onAnswer:o}),i.jsx("button",{type:"button",className:"ad-primary",disabled:!T||m,onClick:()=>v(!0),children:m?"已在本地发布":"模拟发布"})]})]}),i.jsx("p",{className:"ad-footnote",children:"本地模拟 · 使用示例题目体验编辑、试答和发布。修改后可再次试答，刷新页面会清空内容。"})]})}const ed=[{label:"运营负责人",icon:Fv,panel:nx},{label:"销售运营",icon:f0,panel:ox},{label:"测评研发",icon:d0,panel:hx}];function mx(){const[c,u]=R.useState(ed[0].label),[f,o]=R.useState({});function m(){o(v=>({...v,[c]:(v[c]??0)+1}))}return i.jsxs("div",{className:"assessment-demo",children:[i.jsxs("div",{className:"ad-toolbar",children:[i.jsx("div",{role:"group","aria-label":"体验角色",className:"ad-roles",children:ed.map(({label:v,icon:T})=>i.jsxs("button",{type:"button","aria-pressed":c===v,onClick:()=>u(v),children:[i.jsx(T,{size:17,"aria-hidden":"true"}),v]},v))}),i.jsxs("button",{type:"button","aria-label":"重置当前体验",title:"重置当前体验",onClick:m,className:"ad-reset",children:[i.jsx(Ei,{size:15,"aria-hidden":"true"}),i.jsx("span",{children:"重置"})]})]}),ed.map(({label:v,panel:T})=>i.jsx("div",{hidden:c!==v,children:i.jsx(T,{},f[v]??0)},v))]})}const vx=((c,u)=>c.replace(/<div class="(report-[\w-]+)"><style><\/style>/g,(f,o)=>f.replace("</style>",()=>u.replaceAll("##scope##","."+o)+"</style>")))(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#09112b"><div class="report-cover"><style></style><div class="report-shell"><header class="masthead">
  <div class="masthead-brand">
    <span class="masthead-gem" aria-hidden="true"></span>
    <span class="masthead-title">企业家心智模式测评</span>
  </div>
  <span class="masthead-tag">个人报告</span>
</header><div class="layer-header"><div class="layer-ribbon"><span class="layer-ribbon-num">第一层</span><span class="layer-ribbon-sep" aria-hidden="true"></span><span class="layer-ribbon-name">认识自己</span></div></div></div></div><div class="report-l1_hero"><style></style><div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">曾毓群</h1>
      <p class="hero-identity">宁德时代创始人</p>

      <div class="hero-type-row">
        <span class="hero-type-pill">匠心深耕型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#数据推演</span>
        <span>#稳健深耕</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">匠</div>
    </div>

    <div class="body-copy">
      <div class="sub-title-bar"><span>你为什么像TA</span></div>

      <div class="bio-banner">曾毓群是宁德时代创始人，长期专注动力电池主航道，以持续的工程研发、工艺精度控制和对核心技术的深耕闻名。</div>

      <p>你与曾毓群的心智共通之处，在于习惯以事实建立判断，以持续深耕推动事业发展。相比寻找更多可能性，你更倾向于把认准的事情做深、做透。</p>

      <p>这种成事方式体现出两个鲜明的心智特点。</p>

      <div class="trait-grid">
        <article class="trait-item">
          <div class="trait-top">
            <span class="trait-chip">一是</span>
            <strong>追根究底的严谨</strong>
          </div>
          <p>面对复杂的经营问题，你习惯深入具体环节，通过事实与数据弄清问题的来龙去脉。</p>
        </article>

        <article class="trait-item warm">
          <div class="trait-top">
            <span class="trait-chip">二是</span>
            <strong>精益求精的执着</strong>
          </div>
          <p>对于已经认准的业务方向，你更愿意持续投入、反复打磨，并亲自把握关键环节，让结果不断接近自己认可的标准。</p>
        </article>
      </div>

      <p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map"><style></style><div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      <div class="theory-card" style="white-space:pre-line">思考模式、判断模式和行动模式构成了企业家心智模式的基本操作系统。

思考模式影响我们如何看待事物，判断模式影响我们如何作出选择，行动模式影响我们如何将想法付诸实践。三者相互作用，共同塑造了我们经营事业、处理关系和应对生活的方式。</div>

      <div class="sub-title-bar"><span>你的心智模式解读</span></div>

      <article class="mode-card">
        <div class="mode-head">
          <span class="mode-pill">思考模式</span>
          <p class="mode-prompt">我们习惯从怎样的视角认识事物？</p>
        </div>

        <div class="dim-unit">
          <div class="dim-bar">
            <span class="dim-bar-name">思考视角</span>
            <span class="dim-bar-hit">你的倾向 · 聚焦细节</span>
          </div>

          <div class="bipolar-grid" data-component-id="L1_02_ILLUS_S1" aria-label="聚焦细节与把握全局概念对比">
            <div class="pole-card selected">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="s1Lens" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#142862"></stop>
                    <stop offset="100%" stop-color="#214092"></stop>
                  </linearGradient>
                  <linearGradient id="s1Glow" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#f7e8d8"></stop>
                    <stop offset="100%" stop-color="#d7ae87"></stop>
                  </linearGradient>
                </defs>
                <rect x="14" y="12" width="44" height="44" rx="4" fill="#eef4fc" stroke="#cad7ee" stroke-width="1"></rect>
                <line x1="28.6" y1="12" x2="28.6" y2="56" stroke="#d9e3f5" stroke-width="0.9"></line>
                <line x1="43.3" y1="12" x2="43.3" y2="56" stroke="#d9e3f5" stroke-width="0.9"></line>
                <line x1="14" y1="26.6" x2="58" y2="26.6" stroke="#d9e3f5" stroke-width="0.9"></line>
                <line x1="14" y1="41.3" x2="58" y2="41.3" stroke="#d9e3f5" stroke-width="0.9"></line>
                <circle cx="68" cy="34" r="20" fill="#ffffff" stroke="url(#s1Lens)" stroke-width="2.2"></circle>
                <circle cx="68" cy="34" r="14" stroke="#dde5f4" stroke-width="1" stroke-dasharray="2.5 2.5"></circle>
                <line x1="68" y1="22" x2="68" y2="46" stroke="#e4ebf7" stroke-width="0.9"></line>
                <line x1="56" y1="34" x2="80" y2="34" stroke="#e4ebf7" stroke-width="0.9"></line>
                <circle cx="68" cy="34" r="5.5" fill="url(#s1Glow)" stroke="#142862" stroke-width="1.4"></circle>
                <line x1="83" y1="49" x2="96" y2="62" stroke="url(#s1Lens)" stroke-width="3.6" stroke-linecap="round"></line>
                <line x1="83" y1="49" x2="96" y2="62" stroke="#ebd2bc" stroke-width="1" stroke-linecap="round" opacity="0.6"></line>
              </svg>
              <span class="pole-name">聚焦细节</span>
              <span class="pole-def">关注具体信息与局部问题</span>
            </div>

            <div class="pole-card ">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="60" cy="36" r="26" stroke="#d8e0ef" stroke-width="1" stroke-dasharray="3 3"></circle>
                <line x1="34" y1="46" x2="60" y2="18" stroke="#bcc7dc" stroke-width="1.3"></line>
                <line x1="60" y1="18" x2="88" y2="34" stroke="#bcc7dc" stroke-width="1.3"></line>
                <line x1="34" y1="46" x2="88" y2="34" stroke="#bcc7dc" stroke-width="1.3"></line>
                <line x1="60" y1="18" x2="58" y2="54" stroke="#bcc7dc" stroke-width="1.3"></line>
                <line x1="88" y1="34" x2="58" y2="54" stroke="#bcc7dc" stroke-width="1.3"></line>
                <line x1="34" y1="46" x2="58" y2="54" stroke="#bcc7dc" stroke-width="1.3"></line>
                <circle cx="60" cy="18" r="5" fill="#98a4bf"></circle>
                <circle cx="34" cy="46" r="4.2" fill="#bcc7dc"></circle>
                <circle cx="88" cy="34" r="4.5" fill="#aeb9d2"></circle>
                <circle cx="58" cy="54" r="3.8" fill="#bcc7dc"></circle>
              </svg>
              <span class="pole-name">把握全局</span>
              <span class="pole-def">关注整体结构与事物间的联系</span>
            </div>
          </div>

          <p class="dim-explain">你习惯从具体事实出发认识事物，优先关注实际发生了什么，以及问题出在哪个环节。</p>
          <p class="dim-example">例如，在处理一项复杂的经营任务时，你可能会先将任务拆解成几个具体环节，逐一了解实际情况，再找到可以着手解决的问题。</p>
        </div>
      </article>

      <article class="mode-card">
        <div class="mode-head">
          <span class="mode-pill">判断模式</span>
          <p class="mode-prompt">我们习惯依据什么作出判断？</p>
        </div>

        <div class="dim-unit">
          <div class="dim-bar">
            <span class="dim-bar-name">判断依据</span>
            <span class="dim-bar-hit">你的倾向 · 数据推演</span>
          </div>

          <div class="bipolar-grid" data-component-id="L1_02_ILLUS_S2" aria-label="数据推演与经验直觉概念对比">
            <div class="pole-card selected">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="s2Bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#214092"></stop>
                    <stop offset="100%" stop-color="#12224e"></stop>
                  </linearGradient>
                </defs>
                <line x1="18" y1="58" x2="102" y2="58" stroke="#142862" stroke-width="1.4" stroke-linecap="round"></line>
                <line x1="18" y1="42" x2="102" y2="42" stroke="#e4ebf7" stroke-width="0.9" stroke-dasharray="3 3"></line>
                <line x1="18" y1="26" x2="102" y2="26" stroke="#e4ebf7" stroke-width="0.9" stroke-dasharray="3 3"></line>
                <rect x="26" y="42" width="12" height="16" rx="2" fill="#cddbf2"></rect>
                <rect x="46" y="32" width="12" height="26" rx="2" fill="#7c96cf"></rect>
                <rect x="66" y="21" width="12" height="37" rx="2" fill="url(#s2Bar)"></rect>
                <rect x="86" y="28" width="10" height="30" rx="2" fill="#e9cdb4"></rect>
                <polyline points="32,37 52,27 72,15 91,21" stroke="#c89b6e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></polyline>
                <circle cx="32" cy="37" r="3" fill="#fff" stroke="#142862" stroke-width="1.5"></circle>
                <circle cx="52" cy="27" r="3" fill="#fff" stroke="#142862" stroke-width="1.5"></circle>
                <circle cx="72" cy="15" r="3.4" fill="#ebd2bc" stroke="#142862" stroke-width="1.5"></circle>
                <circle cx="91" cy="21" r="3" fill="#fff" stroke="#c89b6e" stroke-width="1.5"></circle>
              </svg>
              <span class="pole-name">数据推演</span>
              <span class="pole-def">通过信息分析与逻辑推演形成判断</span>
            </div>

            <div class="pole-card ">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="60" cy="36" r="24" stroke="#c4cde0" stroke-width="1.4"></circle>
                <circle cx="60" cy="36" r="16" stroke="#dce3f0" stroke-width="1" stroke-dasharray="3 3"></circle>
                <line x1="60" y1="8" x2="60" y2="15" stroke="#b0bbd2" stroke-width="1.2"></line>
                <line x1="60" y1="57" x2="60" y2="64" stroke="#b0bbd2" stroke-width="1.2"></line>
                <line x1="32" y1="36" x2="39" y2="36" stroke="#b0bbd2" stroke-width="1.2"></line>
                <line x1="81" y1="36" x2="88" y2="36" stroke="#b0bbd2" stroke-width="1.2"></line>
                <polygon points="73,23 63,39 47,49 57,33" fill="#9eaac4"></polygon>
                <polygon points="73,23 63,39 57,33" fill="#7c89a6"></polygon>
                <circle cx="60" cy="36" r="2.6" fill="#f7f9fd"></circle>
              </svg>
              <span class="pole-name">经验直觉</span>
              <span class="pole-def">通过长期经验与现场感知形成判断</span>
            </div>
          </div>

          <p class="dim-explain">你倾向于通过可核实的信息与逻辑分析形成判断，希望自己的决定有充分的事实依据。</p>
          <p class="dim-example">例如，在考虑调整产品策略时，你可能会先梳理市场反馈、销售表现和成本结构，分析不同方案可能带来的结果，再形成自己的判断。</p>
        </div>
      </article>

      <article class="mode-card">
        <div class="mode-head">
          <span class="mode-pill">行动模式</span>
          <p class="mode-prompt">我们习惯以怎样的方式推动事情发生？</p>
          <p class="mode-lead">行动模式既体现在个人推动事情的节奏上，也体现在与他人共同成事的方式上。</p>
        </div>

        <div class="dim-unit">
          <div class="dim-bar">
            <span class="dim-bar-name">个人行动节奏</span>
            <span class="dim-bar-hit">你的倾向 · 稳健深耕</span>
          </div>

          <div class="bipolar-grid" data-component-id="L1_02_ILLUS_S3" aria-label="敏锐破局与稳健深耕概念对比">
            <div class="pole-card ">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <line x1="56" y1="12" x2="56" y2="60" stroke="#d5ddeb" stroke-width="1.2" stroke-dasharray="3 3"></line>
                <circle cx="28" cy="48" r="5" fill="#9eaac4"></circle>
                <path d="M33 45 L88 18" stroke="#8e9bb7" stroke-width="1.8" stroke-linecap="round"></path>
                <path d="M78 17 L89 17.5 L83 26.5" stroke="#8e9bb7" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M34 48 L90 48" stroke="#c7d0e2" stroke-width="1.2" stroke-dasharray="4 3"></path>
                <path d="M33 44 Q62 34 84 35" stroke="#c7d0e2" stroke-width="1.2" stroke-dasharray="3 3"></path>
              </svg>
              <span class="pole-name">敏锐破局</span>
              <span class="pole-def">通过探索和尝试新的机会创造价值</span>
            </div>

            <div class="pole-card selected">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <defs>
                  <linearGradient id="s3Top" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stop-color="#142862"></stop>
                    <stop offset="100%" stop-color="#214092"></stop>
                  </linearGradient>
                </defs>
                <rect x="20" y="48" width="80" height="11" rx="3" fill="#d9e4f6" stroke="#c3d3ef"></rect>
                <rect x="30" y="34" width="60" height="11" rx="3" fill="#8fa7d9"></rect>
                <rect x="40" y="20" width="40" height="11" rx="3" fill="url(#s3Top)"></rect>
                <line x1="60" y1="10" x2="60" y2="20" stroke="#d2aa83" stroke-width="1.6"></line>
                <polygon points="60,8 65,13 60,18 55,13" fill="#e9cdb4" stroke="#142862" stroke-width="1.2"></polygon>
              </svg>
              <span class="pole-name">稳健深耕</span>
              <span class="pole-def">通过深化已有优势和长期积累创造价值</span>
            </div>
          </div>

          <p class="dim-explain">你更倾向于在已经验证的方向上持续投入，通过不断完善和积累，推动事情向前发展。</p>
          <p class="dim-example">例如，在经营一项成熟业务时，你可能更关注如何提升现有服务的稳定性、改善客户体验，让已有的业务基础变得更加扎实。</p>
        </div>

        <div class="dim-unit">
          <div class="dim-bar">
            <span class="dim-bar-name">团队协作方式</span>
            <span class="dim-bar-hit">你的倾向 · 独立主导</span>
          </div>

          <div class="bipolar-grid" data-component-id="L1_02_ILLUS_S4" aria-label="独立主导与协同共创概念对比">
            <div class="pole-card selected">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="60" cy="20" r="11" fill="#edf3fd" stroke="#d6e2f6" stroke-width="1"></circle>
                <line x1="60" y1="26" x2="28" y2="52" stroke="#214092" stroke-width="1.5"></line>
                <line x1="60" y1="26" x2="60" y2="52" stroke="#c89b6e" stroke-width="1.8"></line>
                <line x1="60" y1="26" x2="92" y2="52" stroke="#214092" stroke-width="1.5"></line>
                <circle cx="60" cy="20" r="7" fill="#142862" stroke="#ebd2bc" stroke-width="1.8"></circle>
                <circle cx="28" cy="54" r="5" fill="#7c96cf" stroke="#fff" stroke-width="1.4"></circle>
                <circle cx="60" cy="54" r="5" fill="#214092" stroke="#fff" stroke-width="1.4"></circle>
                <circle cx="92" cy="54" r="5" fill="#7c96cf" stroke="#fff" stroke-width="1.4"></circle>
              </svg>
              <span class="pole-name">独立主导</span>
              <span class="pole-def">由自己形成核心方案，把握关键决策</span>
            </div>

            <div class="pole-card ">
              <svg class="pole-art" viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="60" cy="36" r="19" stroke="#c5cfe3" stroke-width="1.4"></circle>
                <circle cx="60" cy="36" r="9" stroke="#dde4f2" stroke-width="1" stroke-dasharray="2.5 2.5"></circle>
                <circle cx="60" cy="17" r="5" fill="#9eaac4" stroke="#f7f9fd" stroke-width="1.5"></circle>
                <circle cx="43" cy="46" r="5" fill="#9eaac4" stroke="#f7f9fd" stroke-width="1.5"></circle>
                <circle cx="77" cy="46" r="5" fill="#9eaac4" stroke="#f7f9fd" stroke-width="1.5"></circle>
                <circle cx="60" cy="36" r="3" fill="#c5cfe3"></circle>
              </svg>
              <span class="pole-name">协同共创</span>
              <span class="pole-def">通过共同制定方案与合理授权推动目标实现</span>
            </div>
          </div>

          <p class="dim-explain">在与他人共同成事时，你更习惯掌握关键决策权，主动明确方向，并推动事情按照既定目标发展。</p>
          <p class="dim-example">例如，在多个部门需要协调推进一项任务时，你可能更愿意亲自明确核心目标和关键原则，再由不同部门分别落实具体工作。</p>
        </div>
      </article>
    </div>
  </div>
</section></div></div><div class="report-l2_intro"><style></style><div class="report-shell"><div class="layer-header"><div class="layer-ribbon"><span class="layer-ribbon-num">第二层</span><span class="layer-ribbon-sep" aria-hidden="true"></span><span class="layer-ribbon-name">解码自己的成功</span></div></div><section class="module-wrap"><div class="surface-card"><div class="module-head"><span class="mod-num">03</span><h2 class="mod-title">那些成就你的独特优势</h2></div><div class="body-copy"><p>一路走来，你所积累的不只是财富、事业和经验，还有一套属于自己的智慧。</p><p>那些已经融入日常的思考方式、行为习惯和内在力量，或许正是成就今天的你的重要因素。</p></div></div></section></div></div><div class="report-l2_MONEY_S2_1_S3_2_A8_H"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><article class="scene-card">
          <h3 class="scene-title">财富创造 · 赚钱之道</h3>
          <span class="scene-tags">数据推演 · 稳健深耕 · 价值格局力</span>

          <div class="scene-visual" data-component-id="L2_03_MONEY_GRAPH">
            <svg viewBox="0 0 340 132" role="img" aria-label="财富创造 · 赚钱之道路径示意" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="mStep1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#e3ecfa"></stop>
                  <stop offset="100%" stop-color="#cfdcf4"></stop>
                </linearGradient>
                <linearGradient id="mStep2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#5d7cc0"></stop>
                  <stop offset="100%" stop-color="#385499"></stop>
                </linearGradient>
                <linearGradient id="mStep3" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#214092"></stop>
                  <stop offset="100%" stop-color="#11204c"></stop>
                </linearGradient>
                <linearGradient id="mGold" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#dcb693"></stop>
                  <stop offset="100%" stop-color="#b7895c"></stop>
                </linearGradient>
                </defs>
              <line x1="16" y1="118" x2="324" y2="118" stroke="#d5dff0" stroke-width="1"></line>
              <line x1="16" y1="84" x2="324" y2="84" stroke="#e8eef8" stroke-width="0.9" stroke-dasharray="3 3"></line>
              <line x1="16" y1="50" x2="324" y2="50" stroke="#e8eef8" stroke-width="0.9" stroke-dasharray="3 3"></line>

              <rect x="20" y="76" width="88" height="42" rx="6" fill="url(#mStep1)" stroke="#c2d2ef"></rect>
              <rect x="20" y="76" width="88" height="3.5" rx="2" fill="#8da6d9"></rect>
              <text x="64" y="102" text-anchor="middle" font-size="12.5" font-weight="700" fill="#12224e">算清价值</text>

              <rect x="126" y="52" width="88" height="66" rx="6" fill="url(#mStep2)"></rect>
              <rect x="126" y="52" width="88" height="3.5" rx="2" fill="#a8bee8"></rect>
              <text x="170" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">持续投入</text>

              <rect x="232" y="28" width="88" height="90" rx="6" fill="url(#mStep3)"></rect>
              <rect x="232" y="28" width="88" height="3.5" rx="2" fill="#ebd2bc"></rect>
              <text x="276" y="78" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f7e8d8">经营长远</text>

              <path d="M46 64 Q162 24 268 15" fill="none" stroke="url(#mGold)" stroke-width="2" stroke-dasharray="4 3"></path>
              <circle cx="46" cy="64" r="3" fill="#c5996c"></circle>
            </svg>
            <p class="scene-summary">从发现商业价值，到积累长期收益</p>
          </div>

          <p class="scene-headline">把一门看准的生意，做成长期积累的财富。</p>
          <p class="scene-body">对投入产出的关注、对已有业务的持续深耕，加上对客户价值与长远利益的重视，或许构成了你独特的赚钱逻辑。这种心智组合有助于将短期的商业收益，逐渐沉淀为长期的财富积累。</p>
        </article></div></div></section></div></div><div class="report-l2_WORK_S1_1_S4_1_A7_L"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><article class="scene-card">
          <h3 class="scene-title">事业经营 · 成事之道</h3>
          <span class="scene-tags">聚焦细节 · 独立主导</span>

          <div class="scene-visual" data-component-id="L2_03_WORK_GRAPH">
            <svg viewBox="0 0 340 94" role="img" aria-label="事业经营 · 成事之道路径示意" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="wCard2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#ebf2fd"></stop>
                  <stop offset="100%" stop-color="#dce7fa"></stop>
                </linearGradient>
                <linearGradient id="wCard3" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#152b66"></stop>
                  <stop offset="100%" stop-color="#214092"></stop>
                </linearGradient>
                </defs>
              <line x1="40" y1="47" x2="300" y2="47" stroke="#dde6f5" stroke-width="1.5"></line>

              <rect x="14" y="21" width="88" height="52" rx="10" fill="#ffffff" stroke="#b9c9e8" stroke-width="1.4"></rect>
              <circle cx="58" cy="21" r="3" fill="#9fb4de"></circle>
              <text x="58" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#12224e">找准问题</text>

              <line x1="105" y1="47" x2="121" y2="47" stroke="#c5996c" stroke-width="2"></line>

              <rect x="126" y="21" width="88" height="52" rx="10" fill="url(#wCard2)" stroke="#5876bc" stroke-width="1.4"></rect>
              <circle cx="170" cy="21" r="3" fill="#214092"></circle>
              <text x="170" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#12224e">把握关键</text>

              <line x1="217" y1="47" x2="233" y2="47" stroke="#c5996c" stroke-width="2"></line>

              <rect x="238" y="21" width="88" height="52" rx="10" fill="url(#wCard3)"></rect>
              <circle cx="282" cy="21" r="3.5" fill="#ebd2bc"></circle>
              <text x="282" y="51" text-anchor="middle" font-size="12.5" font-weight="700" fill="#f7e8d8">落实成果</text>
            </svg>
            <p class="scene-summary">将经营想法转化为实际成果</p>
          </div>

          <p class="scene-headline">把别人眼中的小事，做成自己的竞争力。</p>
          <p class="scene-body">对经营细节的关注与主动把握关键环节的倾向，可能帮助你将想法转化为实际成果。在方向正确的情况下，保持执行的一致性，也有助于积累产品品质、专业优势与客户信任。</p>
        </article></div></div></section></div></div><div class="report-l2_CHALLENGE_S1_1_A5_H_A6_H"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><article class="scene-card">
          <h3 class="scene-title">应对挑战 · 破难之道</h3>
          <span class="scene-tags">聚焦细节 · 内在自信力 · 心理韧性力</span>

          <div class="scene-visual" data-component-id="L2_03_CHALLENGE_GRAPH">
            <svg viewBox="0 0 340 136" role="img" aria-label="应对挑战 · 破难之道路径示意" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="chalArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#214092" stop-opacity="0.18"></stop>
                  <stop offset="100%" stop-color="#214092" stop-opacity="0.01"></stop>
                </linearGradient>
                <linearGradient id="chalStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stop-color="#5c6b98"></stop>
                  <stop offset="48%" stop-color="#c99c70"></stop>
                  <stop offset="100%" stop-color="#152b66"></stop>
                </linearGradient>
                </defs>
              <line x1="16" y1="74" x2="324" y2="74" stroke="#d9e2f2" stroke-width="1" stroke-dasharray="4 3"></line>
              <path d="M22 58 C56 58, 72 82, 108 92 C142 102, 174 96, 206 72 C238 48, 266 36, 306 28 L306 116 L22 116 Z" fill="url(#chalArea)"></path>
              <path d="M22 58 C56 58, 72 82, 108 92 C142 102, 174 96, 206 72 C238 48, 266 36, 306 28" fill="none" stroke="url(#chalStroke)" stroke-width="2.6" stroke-linecap="round"></path>

              <circle cx="68.1" cy="73.5" r="5.5" fill="#ffffff" stroke="#214092" stroke-width="2.2"></circle>
              <rect x="34" y="34" width="68" height="22" rx="11" fill="#ffffff" stroke="#d5dff2"></rect>
              <text x="68" y="49" text-anchor="middle" font-size="11.5" font-weight="700" fill="#12224e">拆解困难</text>

              <circle cx="152.9" cy="95.6" r="10.5" fill="#ebd2bc" fill-opacity="0.45"></circle>
              <circle cx="152.9" cy="95.6" r="5.5" fill="#c89a6d" stroke="#ffffff" stroke-width="2"></circle>
              <rect x="114" y="108" width="78" height="22" rx="11" fill="#fdf7f1" stroke="#e4c5a8"></rect>
              <text x="153" y="123" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8b6138">相信有办法</text>

              <circle cx="257.8" cy="42" r="5.5" fill="#142862" stroke="#ebd2bc" stroke-width="2"></circle>
              <rect x="224" y="10" width="68" height="22" rx="11" fill="#142862"></rect>
              <text x="258" y="25" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7e8d8">重新向前</text>
            </svg>
          </div>

          <p class="scene-headline">在风浪中稳住自己，在困境中找到出路。</p>
          <p class="scene-body">在困难面前，从具体问题入手的思考方式，有助于找到突破口。而对自身能力的信任与压力过后的恢复能力，或许也是支持你跨越困难、重新向前的重要力量。</p>
        </article></div></div></section></div></div><div class="report-l2_review"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><div class="review-card"><h3>回顾那些让你走到今天的经历</h3><p>结合真实经历回想一下，过去三五年让你有成就感的时刻，那些曾经帮你取得成果的心智智慧，值得被你重新看见。</p></div></div></div></section></div></div><div class="report-l3_intro"><style></style><div class="report-shell"><div class="layer-header"><div class="layer-ribbon"><span class="layer-ribbon-num">第三层</span><span class="layer-ribbon-sep" aria-hidden="true"></span><span class="layer-ribbon-name">找到自己的成长空间</span></div></div><p class="layer-canvas-intro">已有的心智模式成就了今天的你，而成长意味着在此基础上，拥有更多的心智选择和更丰富的内在力量。</p><div class="growth-blueprint-wrap">
  <figure class="growth-figure" data-component-id="L3_GRAPH">
    <svg viewBox="0 0 360 222" role="img" aria-label="横向成长与纵向成长关系总图" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bpBg" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#0f1d4a"></stop>
          <stop offset="55%" stop-color="#173073"></stop>
          <stop offset="100%" stop-color="#224397"></stop>
        </linearGradient>
        <radialGradient id="bpGlow" cx="76%" cy="24%" r="48%">
          <stop offset="0%" stop-color="#ebd2bc" stop-opacity="0.34"></stop>
          <stop offset="100%" stop-color="#ebd2bc" stop-opacity="0"></stop>
        </radialGradient>
        <linearGradient id="bpGold" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stop-color="#f7e8d8" stop-opacity="0.7"></stop>
          <stop offset="100%" stop-color="#ebd2bc" stop-opacity="1"></stop>
        </linearGradient>
        </defs>

      <rect x="0" y="0" width="360" height="222" rx="10" fill="url(#bpBg)"></rect>
      <rect x="0" y="0" width="360" height="222" rx="10" fill="url(#bpGlow)"></rect>
      <g stroke="rgba(221,229,244,0.09)" stroke-width="0.8">
        <line x1="114" y1="18" x2="114" y2="174"></line>
        <line x1="174" y1="18" x2="174" y2="174"></line>
        <line x1="234" y1="18" x2="234" y2="174"></line>
        <line x1="294" y1="18" x2="294" y2="174"></line>
        <line x1="56" y1="126" x2="338" y2="126"></line>
        <line x1="56" y1="78" x2="338" y2="78"></line>
        <line x1="56" y1="30" x2="338" y2="30"></line>
      </g>

      <path d="M56 114 A60 60 0 0 1 116 174" fill="none" stroke="rgba(235,210,188,0.24)" stroke-width="1" stroke-dasharray="3 3"></path>
      <path d="M56 64 A110 110 0 0 1 166 174" fill="none" stroke="rgba(235,210,188,0.22)" stroke-width="1" stroke-dasharray="3 3"></path>
      <path d="M56 22 A152 152 0 0 1 208 174" fill="none" stroke="rgba(235,210,188,0.16)" stroke-width="1" stroke-dasharray="3 4"></path>

      <line x1="56" y1="174" x2="56" y2="20" stroke="#c9d9f8" stroke-width="1.8"></line>
      <line x1="56" y1="174" x2="336" y2="174" stroke="#c9d9f8" stroke-width="1.8"></line>

      <line x1="56" y1="174" x2="232" y2="66" stroke="url(#bpGold)" stroke-width="2.2" stroke-dasharray="5 3"></line>

      <circle cx="56" cy="174" r="11" fill="#ebd2bc" fill-opacity="0.22"></circle>
      <circle cx="56" cy="174" r="5.5" fill="#f7e8d8" stroke="#142862" stroke-width="1.8"></circle>
      <text x="56" y="199" text-anchor="middle" font-size="11.5" font-weight="700" fill="#f7e8d8">当下的我</text>

      <text x="68" y="34" font-size="12.5" font-weight="700" fill="#ffffff">纵向成长</text>
      <text x="68" y="50" font-size="10.5" fill="rgba(221,229,244,0.8)">发展内在力量</text>

      <text x="332" y="194" text-anchor="end" font-size="12.5" font-weight="700" fill="#ffffff">横向成长</text>
      <text x="332" y="210" text-anchor="end" font-size="10.5" fill="rgba(221,229,244,0.8)">拓宽心智选择</text>

      <rect x="220" y="30" width="108" height="32" rx="16" fill="#f5e3d1" stroke="#fff7ef" stroke-width="1"></rect>
      <text x="274" y="50" text-anchor="middle" font-size="12" font-weight="800" fill="#12224e">更多成长可能</text>
    </svg>
    <figcaption>横向成长，让你在面对不同情境时拥有更多选择；纵向成长，让你拥有支撑这些选择的更多内在力量。</figcaption>
  </figure>
</div></div></div><div class="report-l3_h_L3_04_BG2_C_BG3_LG_S4_1"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="module-head"><span class="mod-num">04</span><h2 class="mod-title">拓宽你的心智选择</h2></div><div class="body-copy"><div class="growth-article"><span class="stage-pill">规范升级期 · 团队规模51人及以上</span><h3>从一个人能干，到一群人能干</h3><p>对于进入规范升级期、已有一定团队规模的企业，如何让不同岗位和业务团队更有效地协作，将个人经验沉淀为组织能力，是一个值得关注的方向。</p><p class="highlight-strip">保留独立主导的优势，同时拓宽协同共创的心智选择，让自己把握关键方向，让团队参与探索实现目标的具体路径。</p><p>例如，在跨部门项目中，可以尝试明确共同目标、权责与验收标准，给予各业务负责人更多自主制定方案的空间，让更多人的专业能力得到发挥。</p></div></div></div></section></div></div><div class="report-l3_v_A7_0"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="module-head"><span class="mod-num">05</span><h2 class="mod-title">发展你的内在力量</h2></div><div class="body-copy"><div class="growth-article"><h3>让经验成为财富，而不是边界</h3><p>过去积累的成功经验是企业家宝贵的财富，但随着市场环境和经营条件的变化，曾经有效的判断与做法，也可能需要重新审视。</p><p class="highlight-strip">进一步发展反思迭代力，不是为了否定过去的经验，而是让已有经验能够随着环境的变化不断更新。</p><p>例如，当实际经营结果与预期出现偏差时，除了关注执行过程，也可以尝试重新审视最初的判断依据和经营假设。这样或许能帮助你跳出熟悉的解题思路，在已有经验的基础上发现新的可能。</p></div></div></div></section></div></div><div class="report-l4_intro"><style></style><div class="report-shell"><div class="layer-header"><div class="layer-ribbon"><span class="layer-ribbon-num">第四层</span><span class="layer-ribbon-sep" aria-hidden="true"></span><span class="layer-ribbon-name">获得内在的确定感</span></div></div><section class="module-wrap"><div class="surface-card"><div class="module-head"><span class="mod-num">06</span><h2 class="mod-title">你的内在力量</h2></div><div class="body-copy"><p>一路走来，你积累的不只是经验和成果，也逐渐形成了一些可以支撑自己走向未来的内在力量。</p><p>这些力量，也许平时未必时时被你察觉，但在关键时刻，往往正是它们支撑你稳住自己、继续向前。</p></div></div></section></div></div><div class="report-l4_chart_head"><style></style><div class="report-shell"><div class="surface-fragment fragment-head"><h3 class="dist-title">内在心智资产分布</h3></div></div></div><div class="report-l4_chart_A5_normal_011"><style></style><div class="report-shell"><div class="surface-fragment"><div class="dist-row selected"><span class="dist-name">内在自信力</span><div class="dist-track"><div class="dist-fill" style="width:81.25%"></div></div></div></div></div></div><div class="report-l4_chart_A6_normal_111"><style></style><div class="report-shell"><div class="surface-fragment"><div class="dist-row selected"><span class="dist-name">心理韧性力</span><div class="dist-track"><div class="dist-fill" style="width:87.5%"></div></div></div></div></div></div><div class="report-l4_chart_A7_normal_000"><style></style><div class="report-shell"><div class="surface-fragment"><div class="dist-row "><span class="dist-name">反思迭代力</span><div class="dist-track"><div class="dist-fill" style="width:56.25%"></div></div></div></div></div></div><div class="report-l4_chart_A8_normal_001"><style></style><div class="report-shell"><div class="surface-fragment"><div class="dist-row "><span class="dist-name">价值格局力</span><div class="dist-track"><div class="dist-fill" style="width:75%"></div></div></div></div></div></div><div class="report-l4_chart_foot"><style></style><div class="report-shell"><div class="surface-fragment fragment-foot"><div class="dist-axis-row"><span></span><div class="dist-axis"><span>0</span><span>50</span><span>100</span></div></div><div class="dist-legend"><span class="dist-swatch"></span><span>你当前相对突出的内在资源</span></div><p class="dist-caption">图中呈现的是你个人的内在心智资产分布，不代表能力等级或他人排名。</p></div></div></div><div class="report-l4_definitions"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><div class="def-section"><p class="def-intro">四项内在心智资产，从不同方面为我们的事业和生活提供支持。</p><div class="def-grid"><div class="def-row"><b>内在自信力</b><span>相信自己有能力面对未知，并逐步找到办法。</span></div><div class="def-row"><b>心理韧性力</b><span>在压力、波动和不确定中，逐渐稳住自己、恢复状态。</span></div><div class="def-row"><b>反思迭代力</b><span>从经历与反馈中更新判断，让经验不断转化为新的智慧。</span></div><div class="def-row"><b>价值格局力</b><span>在复杂选择中，看见更长远的意义与更重要的价值。</span></div></div></div></div></div></section></div></div><div class="report-l4_calls_A6_A5"><style></style><div class="report-shell"><section class="module-wrap"><div class="surface-card"><div class="body-copy"><div class="sub-title-bar"><span>面对未来，你可以依靠什么</span></div><p>未来或许还会有新的挑战。从你的内在心智资产分布来看，心理韧性力和内在自信力，是你当前值得关注和调用的两项内在资源。</p><div class="call-cards"><article class="call-card"><div class="call-asset-head"><span class="call-asset-label">调用资产：</span><span class="call-asset-pill">心理韧性力</span></div><div class="call-scene-label">调用场景</div><ul class="call-scene-list"><li>市场环境发生变化，经营结果不如预期时</li><li>重要合作受阻，多项经营压力接踵而至时</li><li>事业与家庭需要同时兼顾，身心感到疲惫时</li></ul><p class="call-body">面对一时无法改变的局面，不必要求自己立刻解决所有问题。你可以先给自己一些调整的空间，守住正常的生活节奏，再将注意力收回到眼下能够处理的事情上。</p><p class="call-highlight">很多难关，并不是靠一口气硬扛过去的，而是靠一次次稳住自己，重新积蓄继续向前的力量。</p></article><article class="call-card"><div class="call-asset-head"><span class="call-asset-label">调用资产：</span><span class="call-asset-pill">内在自信力</span></div><div class="call-scene-label">调用场景</div><ul class="call-scene-list"><li>发现新的商业机会，却对自身能力有所顾虑时</li><li>企业迈入新的发展阶段，需要承担更大的责任时</li><li>经历经营挫折，需要重新出发、建立新目标时</li></ul><p class="call-body">面对没做过、暂时也没有现成答案的事情，不必因为陌生就先否定自己的可能性。不妨回想过往从陌生走向熟悉的经历，尝试借助已有经验、专业伙伴和外部资源，为自己寻找可以着手的方向。</p><p class="call-highlight">相信自己，并不意味着相信自己什么都会，而是相信即使现在不会，也有可能找到办法。</p></article></div></div></div></section></div></div><div class="report-closing"><style></style><div class="report-shell"><section class="closing-wrap" id="sec-end">
  <div class="closing-card">
    <span class="closing-label">结语</span>
    <h2 class="closing-title">认识自己，也更加相信自己</h2>
    <p>这份报告想帮助你看见的，不只是你习惯怎样思考、怎样做事，也包括那些曾经帮助你创造价值的心智智慧，以及一路沉淀在你身上的内在力量。</p>
    <p>成长不意味着成为另一个人，而是在认识自己、接纳自己的基础上，拥有更多心智选择，也拥有更丰富的内在力量。</p>
    <div class="closing-wish">
      <p>愿你带着对自己更深的认识，</p>
      <p>对未来更多的期待，</p>
      <p>坚定而从容地走向下一段旅程。</p>
    </div>
  </div>
</section></div></div></body></html>
`,`##scope## {
  
  --outer-bg:#09112b;
  --navy-deep:#0e1942;
  --navy-mid:#12224e;
  --navy-rich:#152b66;
  --royal:#214092;
  --royal-mid:#304483;
  --steel:#5c6b98;
  --periwinkle:#9398ae;
  --ice-line:#dde5f4;
  --ice-tint:#eef6fb;
  --ice-soft:#f5f8fd;

  --champagne-light:#fdf7f1;
  --champagne-soft:#f5e7da;
  --champagne-mid:#ebd2bc;
  --champagne-rich:#dcb693;
  --champagne-deep:#9e744e;
  --gold-hairline:rgba(235,210,188,.42);

  --card:#fdfefd;
  --ink:#12224e;
  --body:#3c4661;
  --muted:#7b849e;
  --bar-muted:#d5ddeb;

  --shadow-card:0 18px 40px rgba(6,13,38,.34), 0 2px 8px rgba(6,13,38,.18);
  --shadow-soft:0 8px 22px rgba(18,34,78,.07);
}
##scope## * {box-sizing:border-box}
##scope## {
  background:var(--outer-bg);
  scroll-behavior:smooth;
}
##scope## {
  margin:0;
  background:
    radial-gradient(circle at 50% 0%, rgba(45,86,190,.28) 0%, rgba(9,17,43,0) 56%),
    var(--outer-bg);
  color:var(--body);
  font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Helvetica Neue","Microsoft YaHei",sans-serif;
  line-height:1.82;
  -webkit-font-smoothing:antialiased;
}
##scope## .report-shell {
  max-width:430px;
  margin:0 auto;
  background:
    radial-gradient(circle at 50% 120px, rgba(64,112,232,.26) 0%, rgba(18,34,78,0) 420px),
    linear-gradient(180deg, #0d183f 0%, #142862 18%, #10204d 45%, #162e6e 72%, #0d183f 100%);
  box-shadow:0 24px 70px rgba(3,8,26,.65);
  overflow:hidden;
  position:relative;
}
@media(min-width:500px)  {
  .report-shell{
    margin:26px auto 56px;
    border-radius:16px;
    border:1px solid rgba(235,210,188,.18);
  }
}
##scope## .report-shell::before {
  content:"";
  position:absolute;
  inset:0;
  background-image:
    linear-gradient(rgba(221,229,244,.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(221,229,244,.03) 1px, transparent 1px);
  background-size:28px 28px;
  pointer-events:none;
  z-index:0;
}
##scope## .report-shell > * {position:relative;z-index:1}
##scope## .masthead {
  padding:16px 18px 12px;
  display:flex;
  justify-content:space-between;
  align-items:center;
  border-bottom:1px solid rgba(235,210,188,.14);
  background:linear-gradient(180deg, rgba(11,21,58,.92) 0%, rgba(16,32,77,.65) 100%);
}
##scope## .masthead-brand {
  display:flex;
  align-items:center;
  gap:8px;
}
##scope## .masthead-gem {
  width:7px;
  height:7px;
  background:linear-gradient(135deg, #f8ecdf, #d7ae87);
  transform:rotate(45deg);
  box-shadow:0 0 10px rgba(235,210,188,.55);
}
##scope## .masthead-title {
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:13.5px;
  font-weight:700;
  color:#f5e8da;
  letter-spacing:.1em;
}
##scope## .masthead-tag {
  font-size:10.5px;
  color:rgba(221,229,244,.72);
  border:1px solid rgba(235,210,188,.26);
  background:rgba(235,210,188,.08);
  padding:2px 9px;
  border-radius:999px;
  letter-spacing:.06em;
}
##scope## .report-nav {
  position:sticky;
  top:0;
  z-index:40;
  display:flex;
  align-items:center;
  gap:2px;
  padding:8px 8px;
  overflow:auto hidden;
  background:rgba(13,24,63,.88);
  backdrop-filter:blur(14px);
  -webkit-backdrop-filter:blur(14px);
  border-bottom:1px solid rgba(235,210,188,.18);
  box-shadow:0 8px 24px rgba(5,10,30,.28);
  scrollbar-width:none;
}
##scope## .report-nav::-webkit-scrollbar {display:none}
##scope## .report-nav a {
  flex:1 0 auto;
  text-align:center;
  text-decoration:none;
  padding:5px 7px;
  font-size:10.5px;
  line-height:1.4;
  color:rgba(221,229,244,.76);
  border-radius:999px;
  border:1px solid transparent;
  white-space:nowrap;
  transition:all .2s ease;
}
##scope## .report-nav a.active {
  color:#12224e;
  font-weight:700;
  background:linear-gradient(135deg, #f8ecdf 0%, #e5c4a5 100%);
  border-color:rgba(255,248,240,.6);
  box-shadow:0 3px 12px rgba(230,196,164,.28);
}
##scope## .layer-header {
  padding:28px 18px 14px;
  text-align:center;
  position:relative;
}
##scope## .layer-header::before {
  content:"";
  position:absolute;
  left:50%;
  top:18px;
  transform:translateX(-50%);
  width:210px;
  height:48px;
  background:radial-gradient(ellipse at center, rgba(235,210,188,.22) 0%, rgba(235,210,188,0) 72%);
  pointer-events:none;
}
##scope## .layer-ribbon {
  position:relative;
  display:inline-flex;
  align-items:center;
  gap:10px;
  padding:7px 22px;
  border-radius:6px;
  background:linear-gradient(135deg, #f9efe5 0%, #ebd2bc 48%, #f7eadc 100%);
  box-shadow:0 8px 24px rgba(6,13,38,.36), inset 0 1px 0 rgba(255,255,255,.85);
  border:1px solid rgba(255,246,236,.75);
}
##scope## .layer-ribbon::before, ##scope## .layer-ribbon::after {
  content:"";
  width:5px;
  height:5px;
  background:#214092;
  transform:rotate(45deg);
  opacity:.72;
}
##scope## .layer-ribbon-num {
  font-size:11px;
  font-weight:800;
  color:#214092;
  letter-spacing:.1em;
}
##scope## .layer-ribbon-sep {
  width:1px;
  height:12px;
  background:rgba(33,64,146,.28);
}
##scope## .layer-ribbon-name {
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:800;
  color:#12224e;
  letter-spacing:.08em;
}
##scope## .layer-canvas-intro {
  margin:0 16px 14px;
  padding:14px 16px;
  border-radius:12px;
  background:rgba(255,255,255,.07);
  border:1px solid rgba(235,210,188,.22);
  color:rgba(241,245,255,.92);
  font-size:13.5px;
  line-height:1.84;
  text-align:center;
}
##scope## .module-wrap {
  padding:0 14px 16px;
  scroll-margin-top:52px;
}
##scope## .surface-card {
  background:var(--card);
  border-radius:16px;
  padding:22px 18px 24px;
  box-shadow:var(--shadow-card);
  border:1px solid rgba(255,255,255,.92);
  position:relative;
  overflow:hidden;
}
##scope## .surface-card::before {
  content:"";
  position:absolute;
  top:0;
  left:0;
  right:0;
  height:3px;
  background:linear-gradient(90deg, #152b66 0%, #214092 52%, #dfb995 100%);
}
##scope## .module-head {
  display:flex;
  align-items:center;
  gap:10px;
  padding-bottom:13px;
  margin-bottom:18px;
  border-bottom:1px solid var(--ice-line);
}
##scope## .mod-num {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  min-width:34px;
  height:28px;
  padding:0 8px;
  border-radius:7px;
  background:linear-gradient(135deg, #142862 0%, #214092 100%);
  color:#f5e4d2;
  font-family:Georgia,serif;
  font-size:14px;
  font-weight:700;
  letter-spacing:.04em;
  box-shadow:0 4px 12px rgba(21,43,102,.24);
}
##scope## .mod-title {
  margin:0;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:18.5px;
  font-weight:800;
  color:var(--ink);
  line-height:1.35;
  letter-spacing:.02em;
}
##scope## .body-copy {font-size:14px;line-height:1.86;color:var(--body)}
##scope## .body-copy p {margin:0 0 13px}
##scope## .body-copy p:last-child {margin-bottom:0}
##scope## .body-copy strong {color:var(--ink);font-weight:700}
##scope## .sub-title-bar {
  margin:22px 0 13px;
  display:flex;
  align-items:center;
  gap:9px;
}
##scope## .sub-title-bar span {
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:16px;
  font-weight:800;
  color:var(--ink);
  letter-spacing:.03em;
}
##scope## .sub-title-bar::before {
  content:"";
  width:4px;
  height:16px;
  border-radius:2px;
  background:linear-gradient(180deg, #214092, #d8b28d);
}
##scope## .sub-title-bar::after {
  content:"";
  flex:1;
  height:1px;
  background:linear-gradient(90deg, var(--ice-line), transparent);
}
##scope## .hero-archetype {
  position:relative;
  border-radius:14px;
  padding:22px 20px 20px;
  color:#fff;
  background:
    radial-gradient(circle at 86% 18%, rgba(235,210,188,.24) 0%, rgba(235,210,188,0) 46%),
    radial-gradient(circle at 18% 92%, rgba(62,108,224,.32) 0%, rgba(21,43,102,0) 56%),
    linear-gradient(145deg, #0d1840 0%, #162e6e 56%, #1f3d8d 100%);
  box-shadow:0 16px 34px rgba(14,25,66,.34), inset 0 0 0 1px rgba(235,210,188,.34);
  overflow:hidden;
  margin-bottom:20px;
}
##scope## .hero-archetype::before {
  content:"";
  position:absolute;
  inset:7px;
  border-radius:9px;
  border:1px solid rgba(235,210,188,.18);
  pointer-events:none;
}
##scope## .hero-crest-svg {
  position:absolute;
  right:-12px;
  top:-6px;
  width:168px;
  height:168px;
  opacity:.95;
  pointer-events:none;
}
##scope## .hero-watermark {
  position:absolute;
  right:14px;
  bottom:-20px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:138px;
  font-weight:800;
  line-height:1;
  color:rgba(245,231,218,.065);
  pointer-events:none;
  user-select:none;
}
##scope## .hero-eyebrow {
  position:relative;
  z-index:2;
  font-family:Georgia,serif;
  font-size:9.5px;
  letter-spacing:.2em;
  color:rgba(242,224,207,.78);
  text-transform:uppercase;
}
##scope## .hero-kicker {
  position:relative;
  z-index:2;
  margin-top:20px;
  font-size:11.5px;
  color:rgba(221,229,244,.82);
  letter-spacing:.08em;
}
##scope## .hero-name {
  position:relative;
  z-index:2;
  margin:4px 0 0;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:36px;
  font-weight:800;
  line-height:1.18;
  letter-spacing:.08em;
  background:linear-gradient(180deg, #ffffff 15%, #f6e7d8 100%);
  -webkit-background-clip:text;
  background-clip:text;
  color:transparent;
}
##scope## .hero-identity {
  position:relative;
  z-index:2;
  margin:6px 0 0;
  font-size:13px;
  color:rgba(235,210,188,.92);
  letter-spacing:.06em;
}
##scope## .hero-type-row {
  position:relative;
  z-index:2;
  margin-top:15px;
  display:flex;
  align-items:center;
  gap:8px;
}
##scope## .hero-type-pill {
  display:inline-flex;
  align-items:center;
  gap:6px;
  padding:5px 14px;
  border-radius:999px;
  background:linear-gradient(135deg, #f9efe5 0%, #e5c3a3 100%);
  color:#12224e;
  font-size:12.5px;
  font-weight:800;
  letter-spacing:.08em;
  box-shadow:0 4px 14px rgba(7,14,38,.28);
}
##scope## .hero-type-pill::before {
  content:"";
  width:5px;
  height:5px;
  border-radius:50%;
  background:#214092;
}
##scope## .hero-tags {
  position:relative;
  z-index:2;
  margin-top:20px;
  padding-top:14px;
  border-top:1px solid rgba(235,210,188,.2);
  display:flex;
  flex-wrap:wrap;
  gap:7px;
}
##scope## .hero-tags span {
  font-size:11px;
  color:#eef4ff;
  background:rgba(255,255,255,.1);
  border:1px solid rgba(221,229,244,.22);
  padding:3px 10px;
  border-radius:999px;
  letter-spacing:.03em;
}
##scope## .bio-banner {
  background:linear-gradient(135deg, var(--ice-tint) 0%, #f6f9fe 100%);
  border:1px solid var(--ice-line);
  border-left:3.5px solid var(--royal);
  border-radius:10px;
  padding:13px 15px;
  margin-bottom:14px;
  font-size:13.8px;
  line-height:1.84;
  color:var(--ink);
}
##scope## .bio-banner p {margin:0}
##scope## .trait-grid {
  display:grid;
  gap:11px;
  margin:13px 0 16px;
}
##scope## .trait-item {
  border-radius:12px;
  padding:14px 15px;
  border:1px solid var(--ice-line);
  background:var(--ice-soft);
}
##scope## .trait-item.warm {
  background:var(--champagne-light);
  border-color:#eedfd1;
}
##scope## .trait-top {
  display:flex;
  align-items:center;
  gap:8px;
  margin-bottom:7px;
}
##scope## .trait-chip {
  font-size:10.5px;
  font-weight:700;
  padding:2px 8px;
  border-radius:999px;
  background:linear-gradient(135deg, #162e6e, #214092);
  color:#f5e5d4;
  letter-spacing:.04em;
  flex:none;
}
##scope## .trait-item.warm .trait-chip {
  background:linear-gradient(135deg, #e9cdb4, #d7b18c);
  color:#12224e;
}
##scope## .trait-top strong {
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  color:var(--ink);
}
##scope## .trait-item p {
  margin:0;
  font-size:13.6px;
  line-height:1.82;
}
##scope## .ref-disclaimer {
  margin:14px 0 0;
  padding:10px 13px;
  border-radius:9px;
  background:var(--champagne-light);
  border:1px solid #f0e3d6;
  font-size:11.6px;
  color:#7e6b58;
  line-height:1.68;
}
##scope## .binary-panel {
  background:linear-gradient(180deg, #f8faff 0%, #fdfefd 100%);
  border:1px solid var(--ice-line);
  border-radius:13px;
  padding:8px 14px 10px;
  margin-bottom:10px;
}
##scope## .bg-row {
  padding:11px 0;
  border-bottom:1px solid #e7edf8;
}
##scope## .bg-row:last-child {border-bottom:0}
##scope## .bg-dim {
  font-size:11.8px;
  font-weight:700;
  color:var(--steel);
  letter-spacing:.06em;
  margin-bottom:7px;
}
##scope## .bg-halves {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:7px;
}
##scope## .bg-half {
  height:38px;
  border-radius:8px;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:6px;
  font-size:13px;
  font-weight:700;
  letter-spacing:.05em;
  background:#edf1f8;
  color:#8f98b0;
  border:1px solid #e1e8f4;
}
##scope## .bg-half.active {
  background:linear-gradient(135deg, #132559 0%, #214092 100%);
  color:#fff;
  border-color:#214092;
  box-shadow:0 6px 14px rgba(33,64,146,.24);
}
##scope## .bg-half.active::before {
  content:"";
  width:5px;
  height:5px;
  border-radius:50%;
  background:#ebd2bc;
}
##scope## .caption-note {
  margin:0 0 18px;
  font-size:11.8px;
  color:var(--muted);
  line-height:1.68;
  text-align:center;
}
##scope## .theory-card {
  border-radius:12px;
  padding:15px 16px;
  margin-bottom:20px;
  background:linear-gradient(135deg, var(--champagne-light) 0%, #fffaf5 100%);
  border:1px solid #eedfd0;
  border-left:3.5px solid #c99f77;
}
##scope## .theory-card p {
  margin:0 0 10px;
  font-size:13.8px;
  line-height:1.84;
  color:var(--ink);
}
##scope## .theory-card p:last-child {margin-bottom:0}
##scope## .mode-card {
  border-radius:14px;
  border:1px solid var(--ice-line);
  background:#fff;
  padding:16px 14px 17px;
  margin-bottom:14px;
  box-shadow:var(--shadow-soft);
}
##scope## .mode-card:last-child {margin-bottom:0}
##scope## .mode-head {
  padding-bottom:11px;
  margin-bottom:13px;
  border-bottom:1px solid #ebf0f9;
}
##scope## .mode-pill {
  display:inline-block;
  font-size:10.5px;
  font-weight:800;
  letter-spacing:.1em;
  color:#12224e;
  background:linear-gradient(135deg, #f8ebdf 0%, #e7cab0 100%);
  padding:3px 11px;
  border-radius:999px;
  margin-bottom:7px;
}
##scope## .mode-prompt {
  margin:0;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:800;
  color:var(--ink);
  line-height:1.48;
}
##scope## .mode-lead {
  margin:7px 0 0;
  font-size:12.8px;
  color:var(--muted);
  line-height:1.7;
}
##scope## .dim-unit {
  margin-top:16px;
  padding-top:16px;
  border-top:1px dashed var(--ice-line);
}
##scope## .dim-unit:first-of-type {
  margin-top:0;
  padding-top:0;
  border-top:0;
}
##scope## .dim-bar {
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:8px;
  margin-bottom:10px;
}
##scope## .dim-bar-name {
  font-size:12.5px;
  font-weight:700;
  color:var(--royal);
}
##scope## .dim-bar-hit {
  font-size:11px;
  font-weight:700;
  color:#12224e;
  background:var(--ice-tint);
  border:1px solid #d4e2f7;
  padding:2px 9px;
  border-radius:999px;
}
##scope## .bipolar-grid {
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:9px;
  margin-bottom:13px;
}
##scope## .pole-card {
  border-radius:11px;
  border:1px solid #e5ebf6;
  background:#f7f9fd;
  padding:12px 7px 11px;
  text-align:center;
  position:relative;
  overflow:hidden;
}
##scope## .pole-card.selected {
  background:linear-gradient(180deg, #f4f8ff 0%, #ffffff 100%);
  border:1.5px solid var(--royal);
  box-shadow:0 8px 18px rgba(33,64,146,.1);
}
##scope## .pole-card.selected::before {
  content:"";
  position:absolute;
  top:0;
  left:0;
  right:0;
  height:3px;
  background:linear-gradient(90deg, #162e6e, #d9b48f);
}
##scope## .pole-art {
  display:block;
  width:100%;
  max-width:116px;
  height:auto;
  margin:0 auto 7px;
}
##scope## .pole-name {
  display:block;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:13.8px;
  font-weight:800;
  color:#8690a8;
  margin-bottom:4px;
}
##scope## .pole-card.selected .pole-name {color:var(--ink)}
##scope## .pole-def {
  display:block;
  font-size:10.8px;
  line-height:1.52;
  color:#929ab0;
  text-wrap:balance;
}
##scope## .pole-card.selected .pole-def {color:#505c7a}
##scope## .dim-explain {
  margin:0 0 9px;
  font-size:13.8px;
  line-height:1.84;
  color:var(--ink);
}
##scope## .dim-example {
  margin:0;
  padding:11px 13px;
  border-radius:10px;
  background:var(--ice-tint);
  border-left:3px solid var(--royal);
  font-size:13px;
  line-height:1.78;
  color:var(--body);
}
##scope## .scene-stack {
  display:grid;
  gap:15px;
  margin:16px 0 18px;
}
##scope## .scene-card {
  border-radius:14px;
  border:1px solid var(--ice-line);
  background:#fff;
  padding:16px 14px 16px;
  box-shadow:var(--shadow-soft);
  position:relative;
  overflow:hidden;
}
##scope## .scene-card::before {
  content:"";
  position:absolute;
  top:0;
  left:0;
  right:0;
  height:3px;
  background:linear-gradient(90deg, #214092, #e5c6a8);
}
##scope## .scene-title {
  margin:0 0 8px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:16.5px;
  font-weight:800;
  color:var(--ink);
  line-height:1.35;
}
##scope## .scene-tags {
  display:inline-block;
  font-size:11.5px;
  font-weight:700;
  color:var(--royal);
  background:var(--ice-tint);
  border:1px solid #d5e3f8;
  padding:3px 10px;
  border-radius:999px;
  margin-bottom:13px;
}
##scope## .scene-visual {
  border-radius:12px;
  background:linear-gradient(180deg, #f3f7fe 0%, #fbfcfe 100%);
  border:1px solid #e1e9f7;
  padding:12px 8px 10px;
  margin-bottom:14px;
}
##scope## .scene-visual svg {
  display:block;
  width:100%;
  height:auto;
}
##scope## .scene-summary {
  margin:9px 6px 0;
  padding:6px 10px;
  border-radius:8px;
  background:var(--champagne-light);
  border:1px solid #efe0d1;
  text-align:center;
  font-size:11.8px;
  font-weight:700;
  color:#7c5b3b;
  letter-spacing:.03em;
}
##scope## .scene-headline {
  margin:0 0 8px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:800;
  color:var(--ink);
  line-height:1.5;
}
##scope## .scene-body {
  margin:0;
  font-size:13.8px;
  line-height:1.84;
  color:var(--body);
}
##scope## .review-card {
  border-radius:12px;
  padding:15px 16px;
  background:linear-gradient(135deg, #12224e 0%, #1d3880 100%);
  color:rgba(244,247,255,.92);
  border:1px solid rgba(235,210,188,.32);
  box-shadow:0 10px 24px rgba(14,25,66,.18);
}
##scope## .review-card h3 {
  margin:0 0 7px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:800;
  color:#f5e4d2;
}
##scope## .review-card p {
  margin:0;
  font-size:13.4px;
  line-height:1.82;
  color:rgba(235,241,255,.88);
}
##scope## .growth-blueprint-wrap {
  margin:0 14px 16px;
}
##scope## .growth-figure {
  margin:0;
  padding:16px 14px 14px;
  border-radius:16px;
  background:var(--card);
  border:1px solid rgba(255,255,255,.92);
  box-shadow:var(--shadow-card);
}
##scope## .growth-figure svg {
  display:block;
  width:100%;
  height:auto;
  border-radius:10px;
}
##scope## .growth-figure figcaption {
  margin-top:11px;
  padding:9px 12px;
  border-radius:9px;
  background:var(--ice-soft);
  border:1px solid var(--ice-line);
  font-size:12px;
  line-height:1.72;
  color:var(--steel);
  text-align:center;
}
##scope## .stage-pill {
  display:inline-flex;
  align-items:center;
  gap:6px;
  margin:0 0 13px;
  padding:5px 12px;
  border-radius:999px;
  background:linear-gradient(135deg, #142862 0%, #214092 100%);
  color:#f7e8d8;
  font-size:11.5px;
  font-weight:700;
  letter-spacing:.04em;
}
##scope## .stage-pill::before {
  content:"";
  width:5px;
  height:5px;
  border-radius:50%;
  background:#ebd2bc;
}
##scope## .growth-article h3 {
  margin:0 0 12px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:17.5px;
  font-weight:800;
  color:var(--ink);
  line-height:1.45;
}
##scope## .growth-article p {
  margin:0 0 12px;
  font-size:14px;
  line-height:1.86;
}
##scope## .growth-article p:last-child {margin-bottom:0}
##scope## .highlight-strip {
  padding:12px 14px;
  border-radius:10px;
  background:linear-gradient(135deg, var(--champagne-light) 0%, #fcf2e8 100%);
  border:1px solid #eeddcc;
  border-left:3.5px solid var(--royal);
  color:var(--ink);
  font-weight:700;
  font-size:14px;
  line-height:1.8;
}
##scope## .dist-box {
  border-radius:14px;
  background:linear-gradient(180deg, #f5f8fe 0%, #ffffff 100%);
  border:1px solid var(--ice-line);
  padding:17px 15px 15px;
  margin:16px 0 18px;
}
##scope## .dist-title {
  margin:0 0 15px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:800;
  color:var(--ink);
}
##scope## .dist-row {
  display:grid;
  grid-template-columns:82px 1fr;
  align-items:center;
  gap:10px;
  margin-bottom:13px;
}
##scope## .dist-row:last-of-type {margin-bottom:10px}
##scope## .dist-name {
  font-size:13px;
  font-weight:700;
  color:var(--muted);
  white-space:nowrap;
}
##scope## .dist-row.selected .dist-name {color:var(--ink)}
##scope## .dist-track {
  position:relative;
  height:14px;
  border-radius:999px;
  background:#e9eef8;
  overflow:hidden;
}
##scope## .dist-track::after {
  content:"";
  position:absolute;
  top:0;
  bottom:0;
  left:50%;
  width:1px;
  background:rgba(92,107,152,.25);
  pointer-events:none;
}
##scope## .dist-fill {
  height:100%;
  border-radius:999px;
  background:var(--bar-muted);
}
##scope## .dist-row.selected .dist-fill {
  background:linear-gradient(90deg, #13255a 0%, #214092 86%, #d9b591 100%);
  box-shadow:0 2px 8px rgba(33,64,146,.28);
}
##scope## .dist-axis-row {
  display:grid;
  grid-template-columns:82px 1fr;
  gap:10px;
  align-items:center;
}
##scope## .dist-axis {
  display:flex;
  justify-content:space-between;
  font-family:Georgia,serif;
  font-size:11px;
  color:var(--muted);
  border-top:1px solid var(--ice-line);
  padding-top:6px;
}
##scope## .dist-legend {
  display:flex;
  align-items:center;
  gap:8px;
  margin-top:13px;
  font-size:11.8px;
  font-weight:700;
  color:var(--royal);
}
##scope## .dist-swatch {
  width:18px;
  height:8px;
  border-radius:999px;
  background:linear-gradient(90deg, #142862, #214092, #d7b28e);
  display:inline-block;
}
##scope## .dist-caption {
  margin:8px 0 0;
  font-size:11.5px;
  line-height:1.68;
  color:var(--muted);
}
##scope## .def-section {margin-bottom:22px}
##scope## .def-intro {
  margin:0 0 11px;
  font-size:13.8px;
  color:var(--body);
}
##scope## .def-grid {
  display:grid;
  gap:8px;
}
##scope## .def-row {
  border-radius:10px;
  padding:11px 13px;
  background:var(--ice-tint);
  border:1px solid #dfeaf9;
}
##scope## .def-row:nth-child(even) {
  background:var(--champagne-light);
  border-color:#efe1d3;
}
##scope## .def-row b {
  display:block;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:14.5px;
  font-weight:800;
  color:var(--ink);
  margin-bottom:3px;
}
##scope## .def-row span {
  display:block;
  font-size:13px;
  line-height:1.72;
  color:var(--body);
}
##scope## .call-cards {
  display:grid;
  gap:14px;
  margin-top:14px;
}
##scope## .call-card {
  border-radius:14px;
  border:1px solid var(--ice-line);
  background:#fff;
  padding:16px 15px 17px;
  box-shadow:var(--shadow-soft);
  position:relative;
  overflow:hidden;
}
##scope## .call-card::before {
  content:"";
  position:absolute;
  top:0;
  left:0;
  right:0;
  height:3px;
  background:linear-gradient(90deg, #142862, #214092, #e5c6a8);
}
##scope## .call-asset-head {
  display:flex;
  align-items:center;
  justify-content:flex-start;
  gap:6px;
  margin-bottom:13px;
}
##scope## .call-asset-label {
  font-size:12.5px;
  font-weight:700;
  color:var(--steel);
}
##scope## .call-asset-pill {
  display:inline-block;
  font-size:12.5px;
  font-weight:700;
  color:#f7e8d8;
  background:linear-gradient(135deg, #142862 0%, #214092 100%);
  padding:3px 12px;
  border-radius:999px;
}
##scope## .call-scene-label {
  font-size:12px;
  font-weight:700;
  color:var(--royal);
  letter-spacing:.05em;
  margin-bottom:8px;
}
##scope## .call-scene-list {
  margin:0;
  padding:0;
  list-style:none;
}
##scope## .call-scene-list li {
  position:relative;
  padding:7px 11px 7px 24px;
  margin-bottom:6px;
  border-radius:8px;
  background:var(--ice-soft);
  font-size:13.2px;
  line-height:1.68;
  color:var(--ink);
}
##scope## .call-scene-list li:last-child {margin-bottom:0}
##scope## .call-scene-list li::before {
  content:"";
  position:absolute;
  left:10px;
  top:14px;
  width:6px;
  height:6px;
  border-radius:50%;
  background:linear-gradient(135deg, #214092, #d9b48f);
}
##scope## .call-body {
  margin:16px 0 13px;
  font-size:13.8px;
  line-height:1.85;
  color:var(--body);
}
##scope## .call-highlight {
  margin:0;
  padding:12px 14px;
  border-radius:10px;
  background:linear-gradient(135deg, var(--champagne-light) 0%, #faefe4 100%);
  border:1px solid #eeddcc;
  border-left:3.5px solid #c99f77;
  font-size:13.8px;
  font-weight:700;
  line-height:1.8;
  color:var(--ink);
}
##scope## .closing-wrap {
  padding:10px 14px 26px;
  scroll-margin-top:52px;
}
##scope## .closing-card {
  position:relative;
  border-radius:16px;
  padding:28px 20px 30px;
  background:
    radial-gradient(circle at 50% 0%, rgba(235,210,188,.22) 0%, rgba(235,210,188,0) 52%),
    linear-gradient(160deg, #0d1943 0%, #162e6e 62%, #0f1f4e 100%);
  border:1px solid rgba(235,210,188,.34);
  box-shadow:var(--shadow-card);
  overflow:hidden;
}
##scope## .closing-card::before {
  content:"";
  position:absolute;
  inset:8px;
  border-radius:11px;
  border:1px solid rgba(235,210,188,.15);
  pointer-events:none;
}
##scope## .closing-label {
  display:inline-block;
  font-size:11px;
  font-weight:800;
  letter-spacing:.18em;
  color:#12224e;
  background:linear-gradient(135deg, #f9efe5 0%, #e5c3a3 100%);
  padding:3px 14px;
  border-radius:999px;
  margin-bottom:13px;
}
##scope## .closing-title {
  margin:0 0 15px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:21px;
  font-weight:800;
  color:#fff;
  line-height:1.4;
  letter-spacing:.04em;
}
##scope## .closing-card p {
  margin:0 0 13px;
  font-size:13.8px;
  line-height:1.88;
  color:rgba(236,242,255,.88);
}
##scope## .closing-wish {
  margin:22px 0 0;
  padding:20px 10px 2px;
  border-top:1px solid rgba(235,210,188,.25);
  text-align:center;
}
##scope## .closing-wish p {
  margin:0 0 6px;
  font-family:"Songti SC","STSong","SimSun",serif;
  font-size:15.5px;
  font-weight:700;
  line-height:1.82;
  color:#f5e2cf;
  letter-spacing:.07em;
}
##scope## .closing-wish p:last-child {margin-bottom:0}
##scope## .footer {
  padding:15px 18px 22px;
  border-top:1px solid rgba(235,210,188,.14);
  background:rgba(8,15,40,.55);
  color:rgba(221,229,244,.58);
  display:flex;
  justify-content:space-between;
  align-items:center;
  font-size:10.5px;
  letter-spacing:.08em;
}
@media(max-width:360px)  {
  .module-wrap,.growth-blueprint-wrap,.closing-wrap{padding-inline:10px}
  .surface-card{padding:18px 14px 20px}
  .hero-name{font-size:31px}
  .dist-row,.dist-axis-row{grid-template-columns:72px 1fr;gap:8px}
}
@media print {##scope##, ##scope## {background:#fff}
##scope## .report-shell {max-width:none;box-shadow:none;margin:0;border-radius:0}
##scope## .report-nav {display:none}
##scope## .report-shell, ##scope## .hero-archetype, ##scope## .layer-ribbon, ##scope## .bg-half.active, ##scope## .dist-fill, ##scope## .closing-card, ##scope## .review-card {-webkit-print-color-adjust:exact;print-color-adjust:exact}
##scope## .surface-card, ##scope## .mode-card, ##scope## .scene-card, ##scope## .call-card, ##scope## .dist-box {break-inside:avoid}}
##scope## .report-shell {width:100%;margin:0 auto;border:0;border-radius:0;box-shadow:none;background:#12224e}
##scope## .report-shell::before {display:none}
##scope## .surface-fragment {display:flow-root;margin:0 14px;background:var(--card);padding:0 20px}
##scope## .fragment-head {padding-top:20px;border-radius:14px 14px 0 0}
##scope## .fragment-foot {padding-bottom:20px;border-radius:0 0 14px 14px;margin-bottom:18px}
##scope## .provisional .dist-fill {background:repeating-linear-gradient(90deg,#9398ae 0px,#9398ae 5px,#d5ddeb 5px,#d5ddeb 9px)}
##scope## .dist-name small {display:block;font-size:10px;color:#7b849e}
##scope## .insufficient {color:#7b849e}
##scope## .insufficient small {font-size:11px}
##scope## .highlight-strip, ##scope## .call-highlight {font-weight:700}
##scope## .hero-tags {flex-wrap:wrap}
##scope## .body-copy, ##scope## .scene-body {overflow-wrap:anywhere}`),xx={1111:{name:"汪滔",type:"先锋攻坚型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">汪滔</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">先锋攻坚型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#数据推演</span>
        <span>#敏锐破局</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">先</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1112:{name:"张一鸣",type:"敏捷共创型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">张一鸣</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">敏捷共创型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#数据推演</span>
        <span>#敏锐破局</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">敏</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1121:{name:"曾毓群",type:"匠心深耕型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">曾毓群</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">匠心深耕型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#数据推演</span>
        <span>#稳健深耕</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">匠</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1122:{name:"王卫",type:"精益筑基型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">王卫</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">精益筑基型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#数据推演</span>
        <span>#稳健深耕</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">精</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1211:{name:"雷军",type:"先锋攻坚型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">雷军</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">先锋攻坚型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#经验直觉</span>
        <span>#敏锐破局</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">先</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1212:{name:"马化腾",type:"敏捷共创型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">马化腾</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">敏捷共创型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#经验直觉</span>
        <span>#敏锐破局</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">敏</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1221:{name:"钟睒睒",type:"匠心深耕型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">钟睒睒</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">匠心深耕型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#经验直觉</span>
        <span>#稳健深耕</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">匠</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},1222:{name:"于东来",type:"精益筑基型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">于东来</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">精益筑基型</span>
      </div>

      <div class="hero-tags">
        <span>#聚焦细节</span>
        <span>#经验直觉</span>
        <span>#稳健深耕</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">精</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half active">聚焦细节</div>
            <div class="bg-half ">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2111:{name:"黄峥",type:"趋势领航型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">黄峥</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">趋势领航型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#数据推演</span>
        <span>#敏锐破局</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">趋</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2112:{name:"王兴",type:"生态破局型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">王兴</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">生态破局型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#数据推演</span>
        <span>#敏锐破局</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">生</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2121:{name:"曹德旺",type:"定力掌舵型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">曹德旺</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">定力掌舵型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#数据推演</span>
        <span>#稳健深耕</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">定</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2122:{name:"王传福",type:"系统统帅型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">王传福</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">系统统帅型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#数据推演</span>
        <span>#稳健深耕</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">系</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half active">数据推演</div>
            <div class="bg-half ">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2211:{name:"李书福",type:"趋势领航型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">李书福</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">趋势领航型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#经验直觉</span>
        <span>#敏锐破局</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">趋</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2212:{name:"马云",type:"生态破局型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">马云</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">生态破局型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#经验直觉</span>
        <span>#敏锐破局</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">生</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half active">敏锐破局</div>
            <div class="bg-half ">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2221:{name:"丁世忠",type:"定力掌舵型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">丁世忠</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">定力掌舵型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#经验直觉</span>
        <span>#稳健深耕</span>
        <span>#独立主导</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">定</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half active">独立主导</div>
            <div class="bg-half ">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`},2222:{name:"任正非",type:"系统统帅型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">01</span>
      <h2 class="mod-title">你的心智模式原型</h2>
    </div>

    <div class="hero-archetype">
      <svg class="hero-crest-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="crestGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f9efe5" stop-opacity="0.72"></stop>
            <stop offset="50%" stop-color="#dcb693" stop-opacity="0.32"></stop>
            <stop offset="100%" stop-color="#dcb693" stop-opacity="0.06"></stop>
          </linearGradient>
        </defs>
        <circle cx="106" cy="74" r="64" stroke="url(#crestGold)" stroke-width="1"></circle>
        <circle cx="106" cy="74" r="48" stroke="url(#crestGold)" stroke-width="0.9" stroke-dasharray="3 4"></circle>
        <circle cx="106" cy="74" r="30" stroke="url(#crestGold)" stroke-width="1"></circle>
        <polygon points="106,36 144,74 106,112 68,74" stroke="rgba(245,231,218,0.22)" stroke-width="0.9"></polygon>
        <line x1="106" y1="18" x2="106" y2="130" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <line x1="50" y1="74" x2="162" y2="74" stroke="rgba(245,231,218,0.16)" stroke-width="0.8"></line>
        <circle cx="106" cy="74" r="4" fill="#ebd2bc" fill-opacity="0.85"></circle>
        <circle cx="106" cy="26" r="2.2" fill="#f9efe5" fill-opacity="0.7"></circle>
        <circle cx="154" cy="74" r="2.2" fill="#ebd2bc" fill-opacity="0.65"></circle>
      </svg>

      <div class="hero-eyebrow">YOUR MINDSET ARCHETYPE</div>
      <div class="hero-kicker">你的心智模式参照原型</div>
      <h1 class="hero-name">任正非</h1>
      

      <div class="hero-type-row">
        <span class="hero-type-pill">系统统帅型</span>
      </div>

      <div class="hero-tags">
        <span>#把握全局</span>
        <span>#经验直觉</span>
        <span>#稳健深耕</span>
        <span>#协同共创</span>
      </div>

      <div aria-hidden="true" class="hero-watermark">系</div>
    </div>

    <div class="body-copy"><p class="ref-disclaimer">人物仅作为代表性经营实践参照，并非人物本人的测评结果。</p>
    </div>
  </div>
</section></div></div><div class="report-l1_map">@@chart@@<div class="report-shell"><section class="module-wrap" id="sec-02">
  <div class="surface-card">
    <div class="module-head">
      <span class="mod-num">02</span>
      <h2 class="mod-title">你的心智模式图谱</h2>
    </div>

    <div class="body-copy">
      <div class="binary-panel" data-component-id="L1_02_GRAPH" aria-label="四维心智模式倾向图谱">
        <div class="bg-row">
          <div class="bg-dim">思考视角</div>
          <div class="bg-halves">
            <div class="bg-half ">聚焦细节</div>
            <div class="bg-half active">把握全局</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">判断依据</div>
          <div class="bg-halves">
            <div class="bg-half ">数据推演</div>
            <div class="bg-half active">经验直觉</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">行动节奏</div>
          <div class="bg-halves">
            <div class="bg-half ">敏锐破局</div>
            <div class="bg-half active">稳健深耕</div>
          </div>
        </div>

        <div class="bg-row">
          <div class="bg-dim">协作方式</div>
          <div class="bg-halves">
            <div class="bg-half ">独立主导</div>
            <div class="bg-half active">协同共创</div>
          </div>
        </div>
      </div>

      <p class="caption-note">深色代表你的心智风格倾向。两种倾向各有价值，没有高低之分。</p>

      </div></div></section></div></div>`}},gx=[0,1,2,3,6,13,20,28,29,38,56,62,63,67,81,84,95,104,105,109,122],sd=[{start:0,label:"原型名片",headline:"先给读者一个记得住的结果",note:"这份答卷对应“匠心深耕型”。先用一张原型名片说清经营风格，再用四个标签和具体行为解释判断依据。人物只作经营风格参照。"},{start:2,label:"心智图谱",headline:"两端都展示，读者才能看懂倾向",note:"“聚焦细节”和“把握全局”放在同一行，用深浅标出本次倾向。四组对照能让人快速定位自己的习惯，然后读具体的经营场景。"},{start:3,label:"经营场景",headline:"把抽象特征放回工作里",note:"围绕赚钱、成事、破难三个场景，我让报告把相关维度放在一起解释。比如这一份把“数据推演”和“稳健深耕”落在了如何判断长期投入上。"},{start:8,label:"成长路径",headline:"根据企业阶段，给出具体的下一步",note:"这份示例的企业处于规范升级期，团队超过 50 人。成长建议从“独立主导”落到跨部门协作，明确共同目标和验收标准，让负责人有空间选路径。"},{start:11,label:"资源分布",headline:"让图表与解读一起变化",note:"四条色带对应四项内在资源。系统突出本次得分靠前的心理韧性力和内在自信力，再接上相应的解读。这里比较的是个人的四项资源。"}],yx=vx.split(/(?=<div class="report-(?!shell)[^"]+">)/),[m0,...v0]=yx,W1=[1,2].map(c=>v0[c].match(/<style>[\s\S]*?<\/style>/)[0]);function bx(c){const u=c.map(T=>T+1).join(""),{name:f,type:o,html:m}=xx[u],v=m.replace("@@card@@",()=>W1[0]).replace("@@chart@@",()=>W1[1]);return{name:f,type:o,html:m0+v+"</body></html>"}}const jx='<style>body{margin:0;background:#fbfaf7;color:#403d3a;font:15px/1.85 -apple-system,BlinkMacSystemFont,sans-serif;padding:20px}h1,h2,h3{font-size:18px;margin:12px 0 6px}p{margin:9px 0}.masthead,.hero-eyebrow,.hero-watermark,.mod-num,.dist-scale,[aria-hidden=true]{display:none}span,.bg-half,.dist-name{margin-right:6px}.active{font-weight:bold}.bg-half,.dist-name{display:inline}.bg-half.active:after{content:"（本次倾向）"}.scene-title,.layer-header{margin-top:18px;font-weight:600}.dist-row{margin:8px 0}</style>';function Sx(c){return c.replace(/<style>[\s\S]*?<\/style>/g,"").replace(/<svg\b[\s\S]*?<\/svg>/g,u=>[...u.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(f=>f[1]).join("　")).replace(/<div class="dist-fill" style="width:([\d.]+%)"><\/div>/g,"$1").replace('<body style="margin:0;background:#09112b">',jx+"<body>")}function Nx(c,u){const f=m0+v0.slice(sd[c].start).join("");return u?Sx(f):f}const wx=["阅读报告","切换答卷","MCP 交付回放","配套工作台"],tc=["H5 样稿","按答卷组装","MCP 导入","回读验收"],x0=c=>Sn("./assets/assessment/"+c+".png");function wt({labels:c,selected:u,pick:f,group:o,className:m}){return i.jsx("div",{className:m,role:"group","aria-label":o,children:c.map((v,T)=>i.jsx("button",{type:"button","aria-pressed":u===T,onClick:()=>f(T),children:v},v))})}function g0({title:c,source:u}){const f=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">`;return i.jsx("iframe",{sandbox:"allow-same-origin",referrerPolicy:"no-referrer",title:c,srcDoc:u.replace('<meta charset="utf-8">',o=>o+f)})}function Tx({onReplay:c}){const[u,f]=R.useState(0),[o,m]=R.useState(0),v=sd[u];return i.jsxs("div",{className:"mind-reader",children:[i.jsxs("div",{className:"mind-guide",children:[i.jsx("div",{className:"mind-overline",children:"企业家心智模式测评 · 示例答卷"}),i.jsx(wt,{labels:["H5 报告","纯文字对照"],selected:o,pick:m,group:"阅读方式",className:"mind-switch"}),i.jsx(wt,{labels:sd.map(T=>T.label),selected:u,pick:f,group:"跳到章节",className:"mind-jump"}),i.jsxs("div",{className:"mind-feature",children:[i.jsx("h3",{children:v.headline}),i.jsx("p",{children:v.note})]},u),i.jsx("small",{children:"同一份示例内容。纯文字版由我重排，供对照阅读。H5 版来自平台回读后的示例渲染。"}),i.jsxs("button",{className:"mind-next",onClick:c,children:["看我如何让 H5 报告落地 ",i.jsx(Nl,{size:16})]})]}),i.jsxs("div",{className:"mind-reading",children:[i.jsx(g0,{title:"企业家心智模式测评示例",source:Nx(u,o)},u+"-"+o),i.jsx("span",{children:"在报告内上下滚动 · 可继续阅读后续章节"})]})]})}const Ex=[["思考视角","聚焦细节","把握全局"],["判断依据","数据推演","经验直觉"],["行动节奏","敏锐破局","稳健深耕"],["协作方式","独立主导","协同共创"]];function Ax({onRead:c}){const[u,f]=R.useState([0,0,1,0]),o=bx(u),m=(v,T)=>f(G=>G.map((k,_)=>v===_?T:k));return i.jsxs("div",{className:"mind-reader",children:[i.jsxs("div",{className:"mind-guide",children:[i.jsx("div",{className:"mind-overline",children:"切换一项倾向，查看对应的测试答卷"}),i.jsx("div",{className:"mind-preferences",children:Ex.map(([v,...T],G)=>i.jsxs("div",{children:[i.jsx("span",{children:v}),i.jsx(wt,{labels:T,selected:u[G],pick:k=>m(G,k),group:v,className:"mind-switch"})]},v))}),i.jsxs("div",{className:"mind-feature","aria-live":"polite",children:[i.jsxs("h3",{children:[o.type," · ",o.name]}),i.jsx("p",{children:"试试只切换“判断依据”。类型名称会保留，参照人物、标签和图谱会随答卷改变。"})]}),i.jsx("small",{children:"这里回放工坊计分引擎处理的 16 组测试答卷，只展示名片和图谱。人物仅作经营风格参照。"}),i.jsxs("button",{className:"mind-next",onClick:c,children:["返回初始示例报告 ",i.jsx(Nl,{size:16})]})]}),i.jsxs("div",{className:"mind-reading",children:[i.jsx(g0,{title:"原型名片与图谱节选",source:o.html},o.name),i.jsx("span",{children:"切换四组倾向 · 在名片内向下滚动看图谱"})]})]})}const P1=[["先确定用户要读到什么","我带领测评同事用 H5 重新设计报告。这份心智测评样稿用原型名片呈现结论，用四维图谱说明依据，再给出成长建议。"],["把一份样稿拆成可复用的模块","我将固定版式与变化的内容分开。图表跟着分数变化，解读按画像和经营背景选择。这份示例答卷从 123 个模块中选出 21 个，访客只会读到与自己相关的部分。"],["一次导入，省去逐段录入和排版","公司原有后台无法承载新报告，也没有接入 MCP。我在自研的工坊里加入批量导入功能。AI 辅助整理模板和规则，测评同事核对后通过 MCP 写入草稿，保留人工审校和发布环节。"],["上传成功，还要确认读出来是什么样","我比对了两组 390 × 844 的截图。上传前预览和草稿回读渲染的首屏、资源图分别完全一致。最初的设计稿转成平台模板时，成长图箭头做过轻微适配。"]];function zx(){return i.jsxs("div",{className:"mind-diagram",children:[i.jsxs("div",{className:"mind-total",children:[i.jsx("strong",{children:"21"})," / 123 个模块"]}),i.jsx("div",{className:"mind-cells","aria-label":"本次命中 21 个模块，共 123 个",role:"img",children:Array.from({length:123},(c,u)=>i.jsx("i",{"data-hit":gx.includes(u)},u))}),i.jsx("p",{children:"亮色为示例答卷实际显示的模块"}),i.jsx("small",{children:"原型与图谱 3 · 成功经验 5 · 成长路径 3 · 内在资源与结语 10"})]})}function y0(){return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"mind-original",tabIndex:"0","aria-label":"滚动查看 H5 设计长图",children:i.jsx("img",{src:x0("mind-sketch"),alt:"H5 设计样稿长图",width:"860",height:"19686"})}),i.jsx("span",{children:"原始 H5 设计长图 · 上下滚动查看"})]})}function b0(){return i.jsxs("div",{className:"mind-ledger",children:[i.jsxs("div",{children:["草稿 v1 → v2 ",i.jsx("span",{children:"导入记录"})]}),["30 道题目","16 种画像","123 个自定义 HTML 模块","534 条显示条件"].map(c=>i.jsxs("p",{children:[i.jsx(od,{size:16,"aria-hidden":!0}),c,i.jsx("span",{children:"回读一致"})]},c)),i.jsx("small",{children:"同期的内容台账有 348 个字段待审，单独保留审核状态。"})]})}function j0(){const[c,u]=R.useState(0),f=c===0?"top":"resources";return i.jsxs("div",{className:"mind-receipt",children:[i.jsx(wt,{labels:["报告首屏","资源图"],selected:c,pick:u,group:"核对区域",className:"mind-switch"}),i.jsx("div",{className:"mind-match",role:"group","aria-label":"同尺寸截图核对",children:["上传前预览","线上草稿回读"].map((o,m)=>i.jsxs("figure",{children:[i.jsx("figcaption",{children:o}),i.jsx("img",{src:x0((m===0?"before-":"mind-")+f),alt:o+"截图"})]},o))}),i.jsxs("small",{children:[i.jsx(Wv,{size:17})," 两张原图逐字节一致"]})]})}function _x({onRead:c}){const[u,f]=R.useState(0),o=u+1;return i.jsxs("div",{className:"mind-reader delivery",children:[i.jsxs("div",{className:"mind-guide",children:[i.jsx("div",{className:"mind-overline",children:"2026.12.09 · 真实导入记录回放"}),i.jsx(wt,{labels:tc,selected:u,pick:f,group:"交付步骤",className:"mind-jump"}),i.jsxs("div",{className:"mind-feature",children:[i.jsx("h3",{children:P1[u][0]}),i.jsx("p",{children:P1[u][1]})]},u),i.jsxs("button",{className:"mind-next",onClick:o===tc.length?c:()=>f(o),children:[o===tc.length?"返回阅读报告":"下一步 · "+tc[o],i.jsx(Nl,{size:16,"aria-hidden":!0})]}),i.jsx("small",{children:"仅回放存档，不连接线上后台。"})]}),i.jsxs("div",{className:"mind-reading",children:[u===0&&i.jsx(y0,{}),u===1&&i.jsx(zx,{}),u===2&&i.jsx(b0,{}),u===3&&i.jsx(j0,{})]})]})}function kx(){const[c,u]=R.useState(0);return i.jsxs("div",{className:"mind-demo",children:[i.jsx(wt,{labels:wx,selected:c,pick:u,group:"测评工坊体验",className:"mind-nav"}),c===0&&i.jsx(Tx,{onReplay:()=>u(2)}),c===1&&i.jsx(Ax,{onRead:()=>u(0)}),c===2&&i.jsx(_x,{onRead:()=>u(0)}),i.jsx("div",{hidden:c!==3,children:i.jsx(mx,{})})]})}const ic=[{title:"H5 设计样稿（先验证再立项）",subtitle:"企业家心智模式测评",Evidence:y0},{title:"MCP 批量导入记录（Vibe Coding 提效）",subtitle:"测评工坊交付回放",Evidence:b0},{title:"上传前后截图对照（量化验收闭环）",subtitle:"123 个模块 · 534 条显示条件",Evidence:j0}],Cx=[{title:"场景甄别与需求取舍",answer:"先用低成本样稿或历史样本验证痛点，区分该用现成工作流编排还是自研系统，避免无效开发与重复建设。例：先带队做 H5 报告样稿验证价值，再因旧后台受限立项自研测评工坊。",action:"查看 H5 样稿",evidenceIndex:0},{title:"Vibe Coding 与低代码快跑",answer:"结合 AI 辅助编程与 Dify 编排，小步快跑产出业务可试用的内部工具与自动化流程。例：独立开发测评工坊并接通 MCP 批量导入；用 4 条 Dify 工作流串起双团队口播备稿。",action:"查看导入记录",evidenceIndex:1},{title:"量化标尺与验收纠偏",answer:"针对业务对 AI 质量不信任的落地阻力，建立 PoC 门禁、同题复测与前后截图对照机制。例：课程视频审稿台先过成本与准确率门禁再立项 MVP；测评回读核对 534 条条件；IP 跑 60 篇同题复测纠偏。",action:"对照验收截图",evidenceIndex:2},{title:"跨部门推广与文档沉淀",answer:"工具上线后持续补齐操作文档、可复用 Skill 与业务角色协同，推动团队日常使用。例：输出 11 页 IP 运营跟练教程；封装社媒采集与画像 Skill 供同事复用；将测评工坊延伸至销售发码与运营周报。",action:"查看 11 页教程",openTutorial:!0}];function Ox({dialog:c,current:u,select:f}){const o=u!==null?ic[u]:null,m=R.useRef(null),v=R.useRef(null),T=k=>f(_=>(_+k+ic.length)%ic.length);function G(k){if(k.stopPropagation(),!["ArrowLeft","ArrowRight"].includes(k.key))return;k.preventDefault();const _=k.key==="ArrowRight";(_?v:m).current.focus({preventScroll:!0}),T(_?1:-1)}return i.jsx("dialog",{className:"method-dialog",ref:c,"aria-labelledby":"method-evidence-title",onClose:()=>f(null),onKeyDown:G,onClick:k=>{k.target===k.currentTarget&&c.current.close()},children:i.jsxs("div",{className:"method-sheet",children:[i.jsxs("header",{children:[i.jsxs("div",{children:[i.jsx("span",{children:o?.subtitle}),i.jsx("h3",{id:"method-evidence-title","aria-live":"polite",children:o?.title})]}),i.jsx("button",{type:"button",className:"round","aria-label":"关闭预览",onClick:()=>c.current.close(),children:i.jsx(ud,{size:18})})]}),i.jsx("div",{className:"mind-demo",children:i.jsx("div",{className:"mind-reading",children:o&&i.jsx(o.Evidence,{})})},u),i.jsxs("footer",{children:[i.jsx("button",{ref:m,type:"button",className:"round","aria-label":"上一项",onClick:()=>T(-1),children:i.jsx(aa,{size:18})}),i.jsxs("span",{children:["0",(u??0)+1," / 0",ic.length]}),i.jsx("button",{ref:v,type:"button",className:"round","aria-label":"下一项",onClick:()=>T(1),children:i.jsx(Nl,{size:18})})]})]})})}function Rx(){const[c,u]=R.useState(null),[f,o]=R.useState(!1),m=R.useRef(null);function v(T){u(T),m.current.showModal()}return i.jsxs("section",{className:"editorial-section method","aria-label":"工作方法",id:"method",children:[i.jsx(Yn,{label:"WORKFLOW · HOW I WORK",children:"从业务痛点到团队复用，按四步推进落地"}),i.jsxs("div",{className:"lane-compare","aria-label":"传统方式与 AI 提效闭环对比",children:[i.jsxs("div",{className:"lane-row",children:[i.jsx("span",{className:"lane-label",children:"BEFORE"}),i.jsxs("div",{className:"lane-chips",children:[i.jsx("span",{children:"口头提需求"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"排期等待研发"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"上线后缺少跟进"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"团队回归手工"})]})]}),i.jsxs("div",{className:"lane-row with-ai",children:[i.jsx("span",{className:"lane-label",children:"WITH AI"}),i.jsxs("div",{className:"lane-chips",children:[i.jsx("span",{children:"样稿/PoC 验真"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"Vibe Coding / Dify 快跑"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"量化门禁验收"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"教程与 Skill 沉淀"})]})]})]}),i.jsx("ol",{className:"decisions",children:Cx.map(({title:T,answer:G,action:k,evidenceIndex:_,openTutorial:z},S)=>i.jsxs("li",{children:[i.jsxs("div",{className:"decision-top",children:[i.jsxs("span",{className:"step-badge","aria-hidden":"true",children:["0",S+1]}),i.jsx("h3",{children:T}),i.jsxs("button",{type:"button",className:"decision-evidence-btn","aria-haspopup":"dialog",onClick:()=>z?o(!0):v(_),children:[k,i.jsx(Nt,{size:13,"aria-hidden":"true"})]})]}),i.jsx("p",{children:G})]},T))}),i.jsx(Ox,{dialog:m,current:c,select:u}),f&&i.jsx(oc,{start:0,images:wi,onClose:()=>o(!1)})]})}const e0=[["01","文案生成","知识库 + 骨架"],["02","极速改稿","上下文定向改"],["03","五维评分","70 分合格"],["04","音画字幕","剪映双轨 SRT"]];function S0(){return i.jsxs("span",{className:"wf-art","aria-hidden":"true",children:[i.jsxs("span",{className:"wf-art-bar",children:[i.jsxs("span",{children:[i.jsx(q2,{size:13}),"IP 运营工作台"]}),i.jsxs("b",{children:[i.jsx(Ti,{size:12}),"迪尔茨 / 吉利根 双空间"]})]}),i.jsxs("span",{className:"wf-art-head",children:["4 条 Dify 编排工作流",i.jsxs("span",{children:["172 篇历史稿研究 ",i.jsx("i",{})," 11 页跟练教程"]})]}),i.jsx("span",{className:"wf-art-flow",children:e0.map(([c,u,f],o)=>i.jsxs(td.Fragment,{children:[i.jsxs("span",{className:"wf-node",children:[i.jsx("small",{children:c}),i.jsx("strong",{children:u}),i.jsx("em",{children:f})]}),o<e0.length-1&&i.jsx(Nl,{className:"wf-arrow",size:12})]},c))}),i.jsxs("span",{className:"wf-art-foot",children:[i.jsxs("span",{children:[i.jsx(t2,{size:12}),"同题复测 60 篇 → 26 组改稿对照"]}),i.jsx("b",{children:"双轨 SRT"})]})]})}const Mx=["场景挖掘与需求甄别","Vibe Coding 快速交付","Dify Agent 编排与知识库","跨部门推广与 Skill 沉淀"],Dx=[{num:"01",name:"测评工坊",dept:"心理测评 · 销售运营",type:"0→1 自研",tone:"red",tools:"Vibe Coding · MCP 批量导入",note:"用户数翻 4 倍，完成效率提升 70%",href:"#assessment"},{num:"02",name:"IP 运营工作台",dept:"百万粉 / 400万+ 赞双 IP 团队",type:"Agent 编排",tone:"amber",tools:"独立知识库 · 30 节点 / 4 条 Dify 流",note:"面向头部 IP 的高标准备稿与字幕闭环",href:"#ip"},{num:"03",name:"课程运营原型工作台",dept:"教务运营 · 研发交接",type:"0→1 自研",tone:"red",tools:"42 态双端原型 · 画布修订 · 变更单导出",note:"对标小鹅通改造，直出 AI 改源码提示词",href:"#course-ops"},{num:"04",name:"审稿台与团队 Skill",dept:"课程 · 市场 · 测评研发",type:"可复用 Skill",tone:"green",tools:"多模态审稿 · 社媒爬虫画像 · MCP 校验",note:"课程审稿提效 50% · 同事一键复用 Skill",href:"#others"}],Ux=["home","ai-map","projects","others","method","about"];function Hx(){const[c,u]=R.useState("home");return R.useEffect(()=>{function f(){const o=Ux.filter(m=>document.getElementById(m)?.getBoundingClientRect().top<=150);u(o.at(-1)||"home")}return f(),window.addEventListener("scroll",f,{passive:!0}),()=>window.removeEventListener("scroll",f)},[]),i.jsxs("aside",{className:"toc-rail","aria-label":"页面目录",children:[i.jsxs("a",{href:"#home",className:"toc-brand",children:[i.jsx(fd,{size:18}),i.jsx("span",{children:"Carrie Portfolio"})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label",children:"OVERVIEW"}),i.jsxs("div",{className:"toc-list",children:[i.jsx("a",{href:"#home",className:"toc-link"+(c==="home"?" active":""),children:"个人简介"}),i.jsx("a",{href:"#ai-map",className:"toc-link"+(c==="ai-map"?" active":""),children:"AI 提效全景"})]})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label accent",children:"CORE PROJECTS"}),i.jsx("div",{className:"toc-sublabel",children:"主线深度落地"}),i.jsxs("div",{className:"toc-list lined",children:[i.jsx("a",{href:"#projects",className:"toc-link"+(c==="projects"?" active":""),children:"核心项目总览"}),i.jsx("a",{href:"#assessment",className:"toc-link indent",children:"01 测评工坊"}),i.jsx("a",{href:"#ip",className:"toc-link indent",children:"02 IP 运营工作台"}),i.jsx("a",{href:"#course-ops",className:"toc-link indent",children:"03 课程运营原型工作台"})]})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label accent",children:"TOOLKIT & SKILLS"}),i.jsx("div",{className:"toc-sublabel",children:"轻量提效与探索"}),i.jsxs("div",{className:"toc-list lined",children:[i.jsx("a",{href:"#others",className:"toc-link"+(c==="others"?" active":""),children:"其他工作台与 Skill"}),i.jsx("a",{href:"#game",className:"toc-link indent",children:"游戏 UX 评审（业余）"})]})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label",children:"WORKFLOW"}),i.jsxs("div",{className:"toc-list",children:[i.jsx("a",{href:"#method",className:"toc-link"+(c==="method"?" active":""),children:"四步落地闭环"}),i.jsx("a",{href:"#about",className:"toc-link"+(c==="about"?" active":""),children:"关于与联系"})]})]}),i.jsx("div",{className:"toc-foot",children:"企业内部 AI 提效作品集"})]})}function Gx(){return i.jsxs("section",{className:"intro-section",id:"home","aria-label":"个人简介",children:[i.jsxs("div",{className:"micro",children:[i.jsx("i",{})," AI PRODUCT MANAGER · VIBE CODING · INTERNAL EFFICIENCY"]}),i.jsx("h1",{children:"Carrie · AI 产品经理"}),i.jsxs("div",{className:"intro-sub",children:[i.jsx("h2",{children:"Introduction"}),i.jsx("p",{className:"intro-lead",children:"我长期在一线业务里拆解真实提效痛点，擅长用 Vibe Coding、Dify Agent 编排与标准化 Skill 快速交付内部工具。相比停留在概念演示，我更关注先验证真伪需求、建立量化验收门禁，并用操作教程与复用规范推动跨部门团队持续用起来。"})]}),i.jsxs("div",{className:"meta-grid","aria-label":"核心摘要指标",children:[i.jsxs("div",{children:[i.jsx("span",{children:"IMPACT"}),i.jsxs("p",{children:["测评用户数翻 4 倍",i.jsx("br",{}),"测评完成效率 +70% · 审稿提效 50%"]})]}),i.jsxs("div",{children:[i.jsx("span",{children:"FOCUS"}),i.jsxs("p",{children:["企业内部 AI 提效",i.jsx("br",{}),"0→1 内部系统 · 跨部门赋能"]})]}),i.jsxs("div",{children:[i.jsx("span",{children:"TOOLKIT"}),i.jsxs("p",{children:["Vibe Coding · Dify Agent",i.jsx("br",{}),"MCP 自动化 · 可复用 Skill"]})]})]}),i.jsx("ul",{className:"capability-tags","aria-label":"核心能力方向",children:Mx.map(c=>i.jsx("li",{children:c},c))}),i.jsxs("div",{className:"actions intro-actions",children:[i.jsxs("a",{href:"#projects",className:"btn solid",children:["浏览核心项目 ",i.jsx(id,{size:15,"aria-hidden":"true"})]}),i.jsx(pd,{}),i.jsxs("a",{href:"#others",className:"link",children:["看更多工具与 Skill ",i.jsx(id,{size:14,"aria-hidden":"true"})]})]})]})}function Lx(){return i.jsxs("section",{className:"editorial-section",id:"ai-map","aria-label":"AI 提效全景",children:[i.jsx(Yn,{label:"OVERVIEW · HOW I USE AI",children:"按业务场景拆分：我如何把 AI 用在真实工作流里"}),i.jsxs("div",{className:"legend-row","aria-label":"能力图例",children:[i.jsxs("span",{children:[i.jsx("i",{className:"dot-red"}),"0→1 自研平台"]}),i.jsxs("span",{children:[i.jsx("i",{className:"dot-amber"}),"Dify Agent 编排"]}),i.jsxs("span",{children:[i.jsx("i",{className:"dot-blue"}),"多模态审稿"]}),i.jsxs("span",{children:[i.jsx("i",{className:"dot-green"}),"标准化 Skill"]})]}),i.jsx("div",{className:"ai-matrix",children:Dx.map(c=>i.jsxs("a",{href:c.href,className:"ai-cell",children:[i.jsxs("div",{className:"ai-cell-top",children:[i.jsx("span",{className:"ai-num",children:c.num}),i.jsx("span",{className:"ai-pill tone-"+c.tone,children:c.type})]}),i.jsx("h3",{children:c.name}),i.jsx("p",{className:"ai-dept",children:c.dept}),i.jsx("p",{className:"ai-tools",children:c.tools}),i.jsx("div",{className:"ai-note",children:c.note})]},c.num))})]})}function Bx({item:c}){return c.id==="ip"?i.jsx(S0,{}):c.id==="course-ops"?i.jsx("img",{className:"card-shot",src:Sn(c.cover),alt:c.title,loading:"lazy",draggable:"false"}):i.jsx(p0,{frames:c.frames})}function Yx(){return i.jsxs("section",{id:"projects",className:"editorial-section","aria-label":"项目展厅",children:[i.jsx(Yn,{label:"CORE PROJECTS",children:"3 个核心内部 AI 提效项目"}),i.jsx("p",{className:"section-lead",children:"先看需求判断、落地成果与反思复盘，每个项目均保留完整可交互工作台按需展开体验。"}),i.jsx("div",{className:"project-grid",children:jt.map(c=>i.jsxs("article",{className:"project-card",children:[i.jsxs("div",{className:"card-meta",children:[i.jsxs("span",{className:"card-index",children:[i.jsx("span",{className:"step-badge",children:c.number}),i.jsx("span",{children:c.category})]}),i.jsx("b",{children:c.badge})]}),i.jsxs("div",{className:"card-split",children:[i.jsx("a",{href:"#"+c.id,className:"card-stage","aria-label":"查看"+c.title+"案例",children:i.jsx(Bx,{item:c})}),i.jsxs("div",{className:"card-body",children:[i.jsx("h3",{children:i.jsx("a",{href:"#"+c.id,children:c.title})}),i.jsx("p",{className:"card-question",children:c.question}),i.jsx("p",{className:"card-hook",children:c.hook}),i.jsx("div",{className:"card-outcome",children:c.cardOutcome}),i.jsxs("div",{className:"card-actions",children:[i.jsxs("a",{className:"btn solid card-primary",href:"#"+c.id,children:["看决策与复盘 ",i.jsx(Tt,{size:15,"aria-hidden":"true"})]}),i.jsxs("a",{className:"card-demo-link",href:"#"+c.id+"/play",children:[i.jsx(na,{size:12,fill:"currentColor","aria-hidden":"true"}),"体验 Demo"]}),c.liveUrl&&i.jsxs("a",{className:"card-demo-link",href:c.liveUrl,target:"_blank",rel:"noreferrer",children:["在线体验 ",i.jsx(rc,{size:12,"aria-hidden":"true"})]})]})]})]})]},c.id))})]})}function qx(){return i.jsxs("section",{id:"others",className:"editorial-section","aria-label":"其他提效工作台与 Skill",children:[i.jsx(Yn,{label:"OTHER TOOLS & SKILLS",children:"其他提效工作台与团队 Skill"}),i.jsx("p",{className:"section-lead",children:"针对课程、市场内容与研发团队的高频卡点，以轻量工作台与可复用 Skill 小步快跑赋能，另附 1 项业余跨界探索。"}),i.jsx("div",{className:"other-grid",children:$2.map(c=>i.jsxs("article",{className:"other-card",children:[i.jsxs("div",{className:"other-meta",children:[i.jsx("span",{className:"other-team",children:c.team}),i.jsx("span",{className:"other-tag"+(c.id==="course-review"?" highlight":""),children:c.tag})]}),i.jsx("h3",{children:c.title}),i.jsx("p",{className:"other-summary",children:c.summary}),i.jsx("ul",{className:"other-highlights",children:c.highlights.map(u=>i.jsx("li",{children:u},u))}),i.jsxs("div",{className:"other-foot",children:[i.jsx("div",{className:"other-chips",children:c.chips.map(u=>i.jsx("span",{children:u},u))}),c.caseId&&i.jsxs("div",{className:"other-links",children:[i.jsxs("a",{className:"other-case-link",href:"#"+c.caseId,children:["查看完整案例 ",i.jsx(Tt,{size:14,"aria-hidden":"true"})]}),i.jsxs("a",{className:"card-demo-link",href:"#"+c.caseId+"/play",children:[i.jsx(na,{size:12,fill:"currentColor","aria-hidden":"true"}),"体验 Demo"]})]})]})]},c.id))})]})}function Xx(){return i.jsxs("section",{className:"editorial-section about-section",id:"about",children:[i.jsx(Yn,{label:"ABOUT & CONTACT",children:"关于我"}),i.jsxs("div",{className:"about-card",children:[i.jsx("h3",{children:"你好，我是 Carrie。"}),i.jsx("p",{children:"我做过心理测评研发，也长期和课程团队、内容运营、销售及研发同事协作。面对业务卡点，我习惯先用低成本样稿、小样本或 PoC 门禁验证真伪需求，再通过 Vibe Coding、Dify Agent 编排和标准化 Skill 快速拿出可试用版本。"}),i.jsx("p",{children:"相比停留在演示 Demo，我更看重工具上线后的真实使用：建好量化验收标准、收集一线反馈持续迭代，并把操作教程、Skill 规范沉淀成团队可复用的资产。"}),i.jsxs("div",{className:"actions about-actions",children:[i.jsx(pd,{full:!0}),i.jsx("span",{className:"about-note",children:"欢迎通过本次投递渠道联系我"})]})]})]})}function Vx({route:c}){return i.jsxs("div",{className:"doc-shell",children:[i.jsx(Hx,{}),i.jsxs("main",{className:"doc-canvas",children:[i.jsx(Gx,{}),i.jsx(Lx,{}),i.jsx(Yx,{}),i.jsx(qx,{}),i.jsx(Rx,{},c),i.jsx(Xx,{})]})]})}const n0=[{id:"A",title:"主界面 HUD",dimensions:[{name:"视野留白与层级",theory:"HEP / 格式塔 / CRAP",max:30,items:[{name:"中央主视野占比",spec:"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。",max:8},{name:"侧边栏队列克制度",spec:"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。",max:7},{name:"顶栏资源区聚焦",spec:"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。",max:5},{name:"主体/背景分离度",spec:"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。",max:5},{name:"核心玩法视觉焦点",spec:"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。",max:5}]},{name:"状态直观与认知",theory:"希克定律 / WCAG 双重编码",max:25,items:[{name:"零文字图标直觉度",spec:"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。",max:7},{name:"关键状态双重编码",spec:"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。",max:6},{name:"红点提醒克制阈值",spec:"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。",max:6},{name:"主界面文本极简度",spec:"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。",max:6}]},{name:"移动端人机防误触",theory:"菲茨定律 / Apple HIG",max:25,items:[{name:"高频入口拇指热区",spec:"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。",max:8},{name:"有效触控热区达标",spec:"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。",max:7},{name:"相邻按钮安全间距",spec:"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。",max:5},{name:"商业与破坏区隔离",spec:"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。",max:5}]},{name:"治愈美学与一致",theory:"一致性 / WCAG 4.5:1",max:20,items:[{name:"治愈低刺激色彩基调",spec:"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。",max:6},{name:"组件造型与规范统一",spec:"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。",max:5},{name:"文字数值对比可读性",spec:"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。",max:5},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。",max:4}]}],gates:["排版与渲染破损","硬件安全区侵入","核心入口盲测失明","高危误触与暗黑伪装"]},{id:"C",title:"商城与抽奖",dimensions:[{name:"焦点与信息层级",theory:"视觉锚点 / 模块节奏",max:15,items:[{name:"核心大奖/商品视觉锚点",spec:"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。",max:8},{name:"模块化分区与留白节奏",spec:"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。",max:7}]},{name:"价值与规则清晰度",theory:"信息透明 / 降噪锚定",max:20,items:[{name:"奖励内容与数量一眼读懂",spec:"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。",max:8},{name:"货币余额与价值锚点直观",spec:"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。",max:6},{name:"保底/限购/概率入口清晰",spec:"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。",max:6}]},{name:"消费热区与防误触",theory:"菲茨定律 / 双键安全缝",max:15,items:[{name:"主行动按钮热区达标",spec:"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。",max:8},{name:"单抽/十连与多档安全间距",spec:"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。",max:7}]},{name:"商业透明与反暗黑",theory:"反暗黑规范 / 诚实层级",max:30,items:[{name:"退出出口清晰且文案体面",spec:"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。",max:8},{name:"消耗标识清晰透明",spec:"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。",max:10},{name:"诚实交互层级（无暗黑诱导）",spec:"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。",max:6},{name:"克制稀缺感与跳过便利",spec:"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。",max:6}]},{name:"品牌质感与可读性",theory:"轻奢质感 / 对比度 ≥4.5:1",max:20,items:[{name:"品牌质感与美学高级感",spec:"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。",max:8},{name:"价格/消耗/详情对比可读性",spec:"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。",max:7},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。",max:5}]}],gates:["价格与奖品渲染完整","硬件安全区避让","成本与概率无隐瞒","无暗黑关闭与连点陷阱"]},{id:"D",title:"任务订单制作",dimensions:[{name:"任务结构与留白",theory:"信息分组 / 密度平衡",max:20,items:[{name:"顶部里程碑与主体分区",spec:"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。",max:10},{name:"单屏信息密度平衡",spec:"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。",max:10}]},{name:"目标与库存比对",theory:"评估鸿沟 / 双重编码",max:35,items:[{name:"需求与库存状态直观比对",spec:"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。",max:10},{name:"可领/已完成/进行中强区分",spec:"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。",max:10},{name:"里程碑与产出奖励预览清晰",spec:"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。",max:8},{name:"红点克制与倒计时清晰",spec:"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。",max:7}]},{name:"高频单手流转",theory:"菲茨定律 / 操作效率",max:25,items:[{name:"提交/领取/制作主 CTA 舒适可达",spec:"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。",max:10},{name:"批量流转与快捷操作便利",spec:"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。",max:8},{name:"底部 Tab 与邻键防误触间距",spec:"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。",max:7}]},{name:"规范与数字可读性",theory:"组件一致 / 对比度 ≥4.5:1",max:20,items:[{name:"风格质感与容器一致性",spec:"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。",max:8},{name:"进度/库存数字对比度 ≥4.5:1",spec:"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。",max:8},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。",max:4}]}],gates:["排版与列表渲染完整","硬件安全区避让","核心行动状态明确","无误导消耗陷阱"]},{id:"E",title:"背包与图鉴",dimensions:[{name:"网格节奏与架构",theory:"网格韵律 / 分类架构",max:20,items:[{name:"网格节奏与首屏功能屏效",spec:"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。",max:8},{name:"分类 Tab 结构清晰克制",spec:"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。",max:6},{name:"单元信息完整度与亲密性归组",spec:"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。",max:6}]},{name:"检索与选中反馈",theory:"信息觅食理论 / 双重编码",max:30,items:[{name:"搜索/品质筛选/排序效率",spec:"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。",max:10},{name:"选中高亮与解锁双编码",spec:"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。",max:10},{name:"收集进度与红点克制",spec:"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。",max:10}]},{name:"单手点选与人机",theory:"菲茨定律 / 单手浏览",max:20,items:[{name:"单格与 Tab 触控热区达标",spec:"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。",max:10},{name:"返回出口与类目切换人机安全",spec:"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。",max:10}]},{name:"品质色阶与视觉品质",theory:"色阶区分 / 对比度 ≥4.5:1",max:30,items:[{name:"品质色阶系统化且色弱可辨",spec:"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。",max:10},{name:"角标数量与卡片文字对比 ≥4.5:1",spec:"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。",max:10},{name:"画册陈列质感与排版精致度",spec:"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。",max:6},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。",max:4}]}],gates:["物品资源与文字无破损","硬件安全区避让","选中态与归属清晰","破坏操作防误触"]},{id:"F",title:"邮件与设置",dimensions:[{name:"表单与排版秩序",theory:"信息分组 / 扫读节奏",max:25,items:[{name:"分组清晰与留白节奏",spec:"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。",max:13},{name:"信息精简无无关噪音",spec:"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。",max:12}]},{name:"状态表达与反馈",theory:"双重编码 / 信息完整",max:25,items:[{name:"开关/滑块/已读态双重编码",spec:"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。",max:13},{name:"附件/时间/版本合规信息完整",spec:"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。",max:12}]},{name:"控件交互与防错",theory:"ISO 9241 容错 / 菲茨定律",max:25,items:[{name:"滑块/开关/输入框热区达标",spec:"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。",max:13},{name:"一键批量与防误删/误切隔离",spec:"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。",max:12}]},{name:"正文可读与规范",theory:"对比度 ≥4.5:1 / 画风一致",max:25,items:[{name:"正文与输入提示对比度 ≥4.5:1",spec:"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。",max:13},{name:"弹窗画风与关闭键规范统一",spec:"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。",max:8},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。",max:4}]}],gates:["正文与表单无排版破损","硬件安全区避让","退出与主操作明确","高危操作物理隔离"]},{id:"B",title:"新手引导",dimensions:[{name:"视野留白与层级",theory:"焦点隔离 / 避让规则",max:15,items:[{name:"单一视觉焦点隔离",spec:"聚光灯/遮罩有效压低干扰，当前目标成为全场第一焦点并保留空间上下文。",max:8},{name:"引导气泡不遮挡目标物",spec:"NPC 立绘与对话气泡和当前操作目标及反馈区保持清晰安全距，不遮挡核心区。",max:7}]},{name:"状态与低认知负荷",theory:"做中学 / 希克定律",max:30,items:[{name:"引导文案简短直白",spec:"单步气泡 ≤15 汉字（≤2 行），用口语化动词指令；中档 16–28 字；零分 ≥29 字说明书。",max:10},{name:"做中学视觉动作指示",spec:"具备点击手指、拖拽轨迹虚线或脉动光圈，不看文字也能分辨点按或拖拽。",max:8},{name:"关键动作词轻量强调",spec:"核心动词/道具名轻量加粗或温和对比色强调，单句 ≤2 处。",max:6},{name:"无关红点与噪音清零",spec:"当前步骤之外无无关红点、闪烁角标与跑马灯；中档 1–2 个；零分 ≥3 个。",max:6}]},{name:"人机与手势校准",theory:"菲茨定律 / 单手可达",max:15,items:[{name:"引导热区与手势校准",spec:"高亮可点击区宽 ≥12% 屏宽，且手势图标停靠边缘偏下不挡按钮图案与文字。",max:8},{name:"单手操作可达性",spec:"高频新手操作落在屏幕中下部 65% 自然触达区内，不强迫频繁点顶角。",max:7}]},{name:"引导顺滑与自主感",theory:"渐进暴露 / 胜任感 / 自主感",max:30,items:[{name:"循序渐进暴露（未解锁隐藏）",spec:"非当前阶段所需高阶入口（公会/VIP/多排活动）全部隐藏或收起。",max:10},{name:"微目标与即时预期可见",spec:"画面直接呈现行动后直观成果（发光熟花/顾客气泡/奖励图标），激发胜任感。",max:8},{name:"柔和遮罩与零焦虑氛围",spec:"遮罩透明度柔和适中（40%–65%），温暖光晕无紧迫感。",max:6},{name:"自主感与推进预期",spec:"对话类带跳过/点击继续提示，操作类有轻量化阶段进度预期。",max:6}]},{name:"治愈美学与一致",theory:"WCAG 4.5:1 / 遮罩豁免",max:10,items:[{name:"引导角色与气泡风格统一",spec:"NPC 立绘、气泡圆角底色与主界面一致，文字对比度 ≥4.5:1（半透明遮罩豁免）。",max:6},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同阶段引导对比，在亲和力、干净度与陪伴感上持平或更优。",max:4}]}],gates:["排版与遮罩破损","硬件安全区侵入","引导指向失明（零目标死锁）","新手期强商业化侵入"]}],N0=[{id:"hud",scene:"A",title:"主界面",image:"./assets/game/replay/ref-hud.webp"},{id:"shop_exchange",scene:"C",title:"花坊兑换",image:"./assets/game/replay/ref-shop_exchange.webp"},{id:"lottery_pool",scene:"C",title:"卡池抽奖",image:"./assets/game/replay/ref-lottery_pool.webp"},{id:"daily_task",scene:"D",title:"日常任务",image:"./assets/game/replay/ref-daily_task.webp"},{id:"order_resident",scene:"D",title:"居民订单",image:"./assets/game/replay/ref-order_resident.webp"},{id:"order_customer",scene:"D",title:"顾客订单",image:"./assets/game/replay/ref-order_customer.webp"},{id:"workshop_craft",scene:"D",title:"花艺制作",image:"./assets/game/replay/ref-workshop_craft.webp"},{id:"codex_flower",scene:"E",title:"鲜花图鉴",image:"./assets/game/replay/ref-codex_flower.webp"},{id:"mail_detail",scene:"F",title:"邮件详情",image:"./assets/game/replay/ref-mail_detail.webp"},{id:"bag_warehouse",scene:"E",title:"仓库",image:"./assets/game/replay/ref-bag_warehouse.webp"}],cd=JSON.parse(`[{"id":"bag","title":"背包","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/bag.webp","reference":"bag_warehouse","score":60,"refScore":91,"blocked":false,"reason":"界面标题为INVENTORY，展示道具网格列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":10,"refScore":19,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"顶部 'INVENTORY' 装饰标题及插画区域占据约 15%-18% 屏高，挤压了首屏网格展示面积；竖屏 4 列网格间距匀称。","score":4,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"底部一级分类 Tab 为 3 个（道具、礼包、包包），标签字数 ≤2 字，当前选中 '道具' 有明确的橙色底色与三角指示器高亮。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"满屏物品卡片仅显示图标与右下角数量，完全缺失物品中文名称；数量数值直接压在图片右下角，虽可读但缺乏独立信息归组区。","score":0,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":15,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"界面仅提供基础分类 Tab，未见搜索框、品质筛选或排序按钮，当物品数量较多时检索效率低。","score":5,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"当前截图中所有物品均为已解锁状态，未见未解锁剪影/置灰双编码示例；选中态需点击后触发，当前静态图无法验证选中高亮对比度，但默认态无选中边框。","score":5,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"底部 '礼包' Tab 上有红点提示，位置精准；但网格内未见新获得物品的红点或高亮提示，收集进度未在顶部或 Tab 旁展示。","score":5,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":20,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"单个物品卡片宽度约占屏宽 20%（4 列布局），大于 16% 阈值；底部 Tab 高度充足，满足 44pt 触控热区要求。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"左下角返回键 '<' 位于单手舒适可达区域；底部 Tab 切换无需滑动，操作互不打架。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":15,"refScore":25,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"当前网格内所有物品卡片均采用统一的浅蓝色菱格底板与拍立得白边，未通过边框颜色、光效或底板色阶来区分物品的稀有度或品质（如普通道具与特殊道具视觉权重完全一致），缺乏系统化的品质色阶引导。","score":5,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"右下角数量文本（如 '9999'）采用深褐色字体直接叠加在拍立得照片的浅色背景及物品图标上，缺乏独立的深色底托或清晰的白色描边。在部分图标边缘复杂处（如第4行喷雾瓶底部），数字与背景的对比度不足，未达到 4.5:1 的无障碍阅读标准。","score":5,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"整体成功营造了法式复古杂志与花艺画册的质感，'INVENTORY' 主标题排版精致。但底部装饰性英文 'HANDBAG NC' 存在明显的右侧边缘截断现象（疑似 'NO' 被裁切为 'NC' 或未显示完整），破坏了排版的精致度与完整性。","score":3,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"与标杆相比，待审图在艺术风格（拍立得+杂志风）上极具特色且统一。但在功能完备度上存在差距：1) 网格密度较低（4列 vs 标杆5列），空间利用率稍弱；2) 缺失标杆中的搜索框与品质排序功能；3) 缺失底部的专属物品详情卡（大图标+用途说明），导致用户无法在不进入二级页面的情况下了解物品信息，阅读舒适感与信息获取效率略逊于标杆。","score":2,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"EXEMPT","evidence":"网格内物品图标与数量显示正常无乱码，但所有物品卡片均缺失中文名称，且顶部装饰英文 'INVENTORY' 及背景文字存在部分裁切与重叠，影响信息完整性。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"PASS","evidence":"顶部货币栏与底部类目 Tab 均位于安全区内，未被刘海或底部手势条遮挡。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"WARN","evidence":"当前选中 '道具' Tab 有高亮底色，但网格内物品无名称显示，用户无法在不点击的情况下明确识别具体物品用途（如区分不同清洁剂）。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前界面为纯浏览模式，未直接暴露出售/分解等破坏性操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":["在卡片底部增加物品名称显示区域，或将数量移至独立角标，避免压图；若空间不足，需在长按/点击预览时强制展示名称。","在顶部标题下方或 Tab 上方增加搜索图标及筛选/排序下拉菜单。","确保未解锁物品有明确的置灰+锁头遮罩；选中物品时增加高对比度边框或放大动效。"]},{"id":"daily","title":"每日任务","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/daily.webp","reference":"daily_task","score":65,"refScore":88,"blocked":false,"reason":"界面标题明确为每日任务，含进度条与领取按钮","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":5,"refScore":18,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"顶部有活跃度里程碑 (50/100)，中部为任务列表，底部为 Tab 切换，层次基本清晰。但顶部标题栏文字叠压严重，破坏分区整洁度。","score":5,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏仅展示 1 条任务，下方约 60% 的区域为空白网格背景，仅在底部中央悬浮一个孤立图标，信息密度极低，空间浪费严重。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":31,"refScore":31,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"任务条目清晰展示 '50/50' 数值，进度条满格橙色高亮，直观反映需求已满足。","score":10,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"已完成任务通过高对比度的深色 '领取' 按钮强突出，状态区分明确。","score":10,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"顶部里程碑显示 50/100 及奖励预览，任务条目显示金币奖励 99。但顶部里程碑处的白色气泡似乎为空白或指引残留，且底部悬浮图标功能不明。","score":4,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"右上角 '剩余时间: 15小时57分' 清晰可读。底部 '每日任务' 和 '每周任务' Tab 上方均有红点提示，位置精准。","score":7,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":17,"refScore":22,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"'领取' 按钮位于屏幕右侧中部偏下，尺寸适中，符合单手操作舒适区及 ≥44pt 点击标准。","score":10,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"当前仅有一条任务，无法验证批量领取功能；界面上未见 '一键领取' 按钮，对于多任务场景效率较低。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"底部 '每日任务' 与 '每周任务' Tab 分布左右两侧，间距充足，红点指示清晰，不易误触。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":12,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"面板采用了复古手账/信纸风格，与主界面的深色调有一定呼应，但顶部标题栏区域存在明显的英文字符（'T A S K L I S T', 'REVIEW', 'PAST REVIE'）与中文标题重叠、穿模的排版错误，破坏了容器的精致感与一致性。任务卡片设计较为单薄，缺乏标杆图中丰富的圆角容器和装饰细节。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"关键数值如活跃度 '50/100'、任务进度 '50/50' 以及奖励数量 '99' 均使用了深色字体搭配浅色背景，对比度充足（≥4.5:1），清晰易读，未受底纹干扰。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，差距显著。标杆图具备完整的活跃度多阶段宝箱进度条、丰富的任务列表（含多种状态：前往/已领取）、精致的花卉边框与高饱和度的色彩氛围。待审图任务列表极度空旷（仅1条任务），活跃度进度条简陋且缺乏阶段性反馈，整体视觉丰富度、流程效率引导和美术精致度远未达到标杆水平。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"顶部标题栏背景存在 'TASK LIST / REVIEW / READ THE PAST REVIEW' 等英文字符与中文 '任务' 叠压，视觉杂乱；任务列表区域仅显示 1 条任务，下方存在大面积异常空白。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭按钮 (X) 位于顶部安全区内，底部 Tab 栏及核心操作区域未侵入底部 3.5% 硬件安全区（底部 fps 水印为开发层，已豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"PASS","evidence":"当前唯一任务 '制作50个包包' 进度 50/50 已满，右侧 '领取' 按钮高亮深色背景，状态明确，1秒内可分辨。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前界面仅展示免费任务领取，未发现扣钻加速、刷新或补齐材料的付费入口，无误导消耗陷阱。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["若任务较少，建议缩小弹窗高度或采用居中紧凑布局；若应有更多任务，需检查数据加载逻辑；移除或重新布局底部孤立的悬浮图标。","建议在任务列表顶部或底部增加 '一键领取' 按钮，提升多条任务完成时的操作效率。","清理顶部标题栏背景中多余的英文装饰文字，避免与中文标题 '任务' 产生视觉干扰。"]},{"id":"draw","title":"抽奖","scene":"C","sceneLabel":"商城与抽奖","detected":"商城与抽奖","image":"./assets/game/replay/draw.webp","reference":"lottery_pool","score":86,"refScore":88,"blocked":false,"reason":"底部有抽一次和抽十次按钮，为典型抽奖界面","confidence":98,"dimensions":[{"title":"焦点与信息层级","name":"焦点与信息层级","max":15,"score":15,"refScore":14,"items":[{"name":"核心大奖/商品视觉锚点","spec":"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。","evidence":"核心大奖（喜马拉雅Birkin包）占据画面中央视觉主导，面积远超附赠道具（小熊玩偶），弹窗四周留有呼吸边，视觉锚点极强。","score":8,"max":8},{"name":"模块化分区与留白节奏","spec":"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。","evidence":"界面四层区隔清晰：顶栏（标题+余额）、核心展示区（大奖插画）、底部行动区（抽卡按钮）、最底功能栏（返回/详情/兑换），留白节奏匀称。","score":7,"max":7}]},{"title":"价值与规则清晰度","name":"价值与规则清晰度","max":20,"score":17,"refScore":18,"items":[{"name":"奖励内容与数量一眼读懂","spec":"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。","evidence":"大奖配有高精度实物插画与名称'喜马拉雅 Birkin'，抽卡消耗配有明确货币图标与数量，无盲盒猜谜感。","score":8,"max":8},{"name":"货币余额与价值锚点直观","spec":"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。","evidence":"顶栏实时展示当前持有抽卡券余额为'0'，并配有'+'充值入口，价值锚点清晰，无冗余营销角标干扰。","score":6,"max":6},{"name":"保底/限购/概率入口清晰","spec":"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。","evidence":"底部设有'详情'按钮可作为概率入口，但当前主界面未直观展示保底倒计时（如'再抽X次必得'）或进度条。","score":3,"max":6}]},{"title":"消费热区与防误触","name":"消费热区与防误触","max":15,"score":15,"refScore":14,"items":[{"name":"主行动按钮热区达标","spec":"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"单抽与十连按钮位于屏幕底部约85%高度处，处于单手舒适操作区，按钮尺寸宽大，远超44×44pt标准。","score":8,"max":8},{"name":"单抽/十连与多档安全间距","spec":"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。","evidence":"单抽与十连按钮之间留有明显的视觉与物理间距（约占屏幕宽度15%以上），有效防止单手误触高消耗档位。","score":7,"max":7}]},{"title":"商业透明与反暗黑","name":"商业透明与反暗黑模式","max":30,"score":26,"refScore":26,"items":[{"name":"退出出口清晰且文案体面","spec":"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。","evidence":"左下角存在返回箭头'<'，但尺寸偏小且对比度在深色背景下略显不足；缺少右上角标准的关闭'X'键。","score":4,"max":8},{"name":"消耗标识清晰透明","spec":"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。","evidence":"抽卡按钮内清晰标明货币图标与准确消耗数（×1 / ×10），辨识度高。","score":10,"max":10},{"name":"诚实交互层级（无暗黑诱导）","spec":"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。","evidence":"不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级，单抽与十连视觉权重平衡，无强制诱导。","score":6,"max":6},{"name":"克制稀缺感与跳过便利","spec":"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。","evidence":"界面无恐慌血红催促倒计时，整体氛围优雅克制，符合休闲模拟经营调性。","score":6,"max":6}]},{"title":"品牌质感与可读性","name":"品牌质感与数字可读性","max":20,"score":13,"refScore":16,"items":[{"name":"品牌质感与美学高级感","spec":"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。","evidence":"画面采用复古法式轻奢插画风格，橙色丝绒沙发、喜马拉雅Birkin包与泰迪熊的组合极具高级定制感，光影氛围营造出色，完全摆脱了廉价红金页游的塑料感，美学质感极佳。","score":8,"max":8},{"name":"价格/消耗/详情对比可读性","spec":"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。","evidence":"底部抽卡按钮与详情/兑换入口的文字对比度尚可，但存在明显的拼写/语法错误：单抽按钮下方的英文标注为 'ONE TIMES'（应为 ONE TIME 或 DRAW x1），显得不够专业；此外，顶部代币数量 '0' 在深色背景下略显单薄。","score":3,"max":7},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。","evidence":"与标杆图相比，待审图在艺术风格和品牌调性上更为高级和独特（偏写实轻奢 vs 标杆的梦幻二次元）。但在商业化信息清晰度上略逊一筹：标杆图有明确的保底倒计时（01:01:01）和显眼的消耗数值（x50/x500），而待审图缺少保底进度提示，且消耗数值的视觉权重较弱。","score":2,"max":5}]}],"gates":[{"name":"价格与奖品渲染完整","status":"PASS","evidence":"顶栏货币余额'0'、底部抽卡消耗'×1'与'×10'数字渲染完整无截断，核心大奖喜马拉雅Birkin包图标清晰无重叠裁切。","rule":"金额与消耗货币数字无截断乱码，奖品与商品图标不重叠裁切，无明显拼写或占位破损。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部货币栏位于y=0.05附近，底部抽卡按钮位于y=0.85~0.89区间，最底端返回/详情/兑换按钮位于y=0.93~0.96区间，均避开了顶部5%与底部3.5%的硬件安全区（底部开发水印已豁免）。","rule":"返回/关闭键 X 与底部单抽/十连/购买按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"成本与概率无隐瞒","status":"PASS","evidence":"单抽与十连按钮均明确带有绿色货币图标及准确消耗数量（×1 / ×10），无隐瞒成本；当前界面无激励广告入口。","rule":"付费/抽卡按钮明确标明货币图标与准确消耗数量；激励广告必带视频播放角标。"},{"name":"无暗黑关闭与连点陷阱","status":"PASS","evidence":"左下角存在清晰的返回箭头'<'，底部有'详情'与'兑换'出口；高消耗的'抽十次'按钮位于右侧，与左侧'抽一次'保持安全间距，未落在常规关闭惯性位。","rule":"存在清晰可见的退出/返回入口；高价十连或扣钻键不落在连点关闭惯性位。"}],"fixes":["建议增大左下角返回箭头的点击热区与视觉对比度，或在右上角补充标准的关闭按钮以符合用户习惯。","修正 'ONE TIMES' 为 'ONE TIME' 或直接使用图标+数字格式；适当增强顶部资源栏数字的描边或亮度以提升可读性。","建议在核心展示区下方或按钮上方增加轻量化的保底进度提示（如'距保底还需X抽'），提升玩家预期管理。"]},{"id":"mail","title":"邮件","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/mail.webp","reference":"mail_detail","score":74,"refScore":87,"blocked":false,"reason":"界面左上角明确标注“邮件”，包含列表及领取按钮","confidence":99,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":19,"refScore":22,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"邮件列表采用卡片式布局，标题/时间/摘要/附件分区明朗，留白节奏舒适；底部 Tab 分类清晰。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"弹窗顶部标题栏区域存在背景透出的无关英文字符噪音（'ST REVIEW', 'RE...OTHE PAST REVI...'），干扰视觉纯净度。","score":6,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":13,"refScore":22,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"未读状态仅通过右上角小红点指示，缺乏文字辅助（如'新'）；底部 Tab 红点提示清晰。由于是列表页，暂无'已领取'置灰态展示。","score":7,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"邮件明示了日期（2026-12-11）和剩余时间，附件以图标展示但未明确数字数量（虽图示为礼包）；顶部显示 '100/100' 容量信息。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":25,"refScore":21,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"底部 '删除已读' 与 '一键领取' 按钮尺寸宽大，热区充足；列表项行高适中，易于单手点击选择。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"支持 '一键领取' 批量操作，且与 '删除已读' 按钮左右并列，通过颜色深浅（白 vs 黑）有效防止误触。","score":12,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":17,"refScore":22,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"邮件标题（如'背包道具找回'）与正文摘要在米色卡片上对比度良好，清晰可读。但右上角的辅助信息'剩余1天'使用了极浅的灰白色，与浅色背景对比度严重不足，远低于 4.5:1 的标准，导致信息难以辨认。","score":7,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗采用了带有邮票齿孔边缘的米色信纸质感底板，契合'邮件'主题；关闭键为手绘风格的金色'X'，底部按钮（删除已读/一键领取）及Tab栏（重要/日常）均延续了复古、治愈的视觉语言，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"待审图采用了列表式布局，信息密度较高，风格偏向沉稳复古；标杆图《我的花园世界》采用详情弹窗式布局，色彩更明亮清新（粉嫩花卉元素），留白更充足，视觉上的'呼吸感'和精致度略优于待审图。待审图顶部标题栏背景略显压抑，且列表项重复度高时略显单调。","score":2,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"邮件列表项标题、日期、正文摘要排版整齐，无重叠或乱码，附件图标清晰。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭键 X 位于顶部安全区内，底部操作按钮与 Tab 栏均避开底部 3.5% 硬件安全区（开发水印已豁免）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"PASS","evidence":"右上角 'X' 关闭图标清晰可见，底部 '一键领取' 主按钮语义直白且视觉权重高。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"高危操作 '删除已读'（浅色底）与主操作 '一键领取'（深色底）通过色相与间距进行了明确的物理隔离。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["检查弹窗遮罩层透明度或层级，确保背景 UI 文字不会穿透显示在弹窗头部区域。","考虑在未读邮件项增加更明显的视觉区分（如加粗标题或背景色微调），不仅依赖小红点。","若附件包含多个道具，建议在图标旁标注具体数量（如 x3）。"]},{"id":"main","title":"主界面","scene":"A","sceneLabel":"主界面 HUD","detected":"主界面 HUD","image":"./assets/game/replay/main.webp","reference":"hud","score":74,"refScore":89,"blocked":false,"reason":"包含右侧常驻功能入口及底部进度条，为游戏主界面。","confidence":95,"dimensions":[{"title":"视野留白与层级","name":"视野留白与视觉层级","max":30,"score":21,"refScore":27,"items":[{"name":"中央主视野占比","spec":"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。","evidence":"中部核心区(y=20%-70%)左侧存在较大面积的'重现荣光'任务卡片遮挡，中央主视野有效占比约82%，未达到85%的FULL标准。","score":4,"max":8},{"name":"侧边栏队列克制度","spec":"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。","evidence":"右侧仅1竖列3个图标（装修、任务、菜单），左侧无侧边栏队列，符合单侧≤5图标且克制的标准。","score":7,"max":7},{"name":"顶栏资源区聚焦","spec":"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。","evidence":"顶栏常驻资源仅2组（金币106.3m、钻石108），单行排布清爽，无全宽跑马灯干扰。","score":5,"max":5},{"name":"主体/背景分离度","spec":"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。","evidence":"场景内所有悬浮UI（任务卡、右侧按钮、底部导航、提示条）均配有明确的深色底托或投影，与复杂实景背景分离度极佳。","score":5,"max":5},{"name":"核心玩法视觉焦点","spec":"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。","evidence":"底部固定导航栏5个按钮面积完全等大，且图形完全一致（均为救生圈），无核心循环主入口的视觉放大或专属异形底座强调。","score":0,"max":5}]},{"title":"状态直观与认知","name":"状态直观与认知负荷","max":25,"score":15,"refScore":22,"items":[{"name":"零文字图标直觉度","spec":"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。","evidence":"底部核心导航栏100%依赖文字标签，图标本身（重复的救生圈）毫无现实隐喻，零文字盲认率为0%，远低于90%标准。","score":0,"max":7},{"name":"关键状态双重编码","spec":"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。","evidence":"底部第3个按钮使用灰色+锁头图标表示锁定（双重编码良好）；但其他可领/红点状态主要依赖单一红点，缺乏颜色变化或动效等多重线索。","score":3,"max":6},{"name":"红点提醒克制阈值","spec":"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。","evidence":"同屏红点总数为3个（左侧任务卡、右侧菜单、底部第2个按钮），未超过阈值，且无纯付费入口误导红点。","score":6,"max":6},{"name":"主界面文本极简度","spec":"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。","evidence":"按钮标签均为2字（装修、任务、菜单），底部提示条为单行折叠样式，符合文本极简度要求。","score":6,"max":6}]},{"title":"移动端人机防误触","name":"移动端人机与防误触","max":25,"score":25,"refScore":23,"items":[{"name":"高频入口拇指热区","spec":"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。","evidence":"所有高频入口（底部导航、右侧功能键）均位于屏幕底部35%舒适扇区内，布局符合人体工学。","score":8,"max":8},{"name":"有效触控热区达标","spec":"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。","evidence":"底部5个主入口宽度目测约占屏宽12%-15%，大于11%标准；右侧次级入口直径约占屏宽10%，大于8.5%标准，触控热区达标。","score":7,"max":7},{"name":"相邻按钮安全间距","spec":"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。","evidence":"底部相邻按钮之间留有清晰空白缝隙，间距大于单图标宽度的15%，无粘连误触风险。","score":5,"max":5},{"name":"商业与破坏区隔离","spec":"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。","evidence":"画面中未发现明显的充值/礼包入口紧贴底栏核心高频区，商业入口隔离得当。","score":5,"max":5}]},{"title":"治愈美学与一致","name":"治愈美学与组件一致性","max":20,"score":13,"refScore":17,"items":[{"name":"治愈低刺激色彩基调","spec":"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。","evidence":"待审画面采用复古暖棕与深夜蓝的治愈低刺激色调，整体色彩柔和克制，无刺眼荧光色。UI控件（如右侧圆形按钮、底部任务栏）的配色与场景的复古奢华氛围高度融合，视觉体验舒适。","score":6,"max":6},{"name":"组件造型与规范统一","spec":"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。","evidence":"右侧功能按钮（装修、任务、菜单）采用了统一的深色半透明圆底加描边设计，风格一致。但左上角头像框的拍立得/相纸风格、左侧“重现荣光”任务的实体卡片风格，与右侧及底部的扁平/半透明UI在质感上存在轻微混搭，未完全遵循同一套极致的规范。","score":3,"max":5},{"name":"文字数值对比可读性","spec":"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。","evidence":"大部分核心数值（如顶部货币 106.3m、108）有深色底板衬托，对比度良好。但右侧按钮下方的英文小字（decor, task, draw）在复杂背景上对比度偏弱；底部任务文字“完成【黑色口金包】制版 (0/1)”直接浮于较暗的地板背景上，缺乏足够的底板遮罩，长时间阅读略显费眼。","score":2,"max":5},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，待审画面在艺术风格和氛围营造上极具特色且精致度很高。但在HUD的“呼吸感”与布局规范性上略逊一筹：标杆图的UI分布疏密有致，留白充足；待审图左侧任务卡片与背景窗户重叠较多，底部一排救生圈图标排列略显拥挤，品质完成度在UX布局层面仍有优化空间。","score":2,"max":4}]}],"gates":[{"name":"排版与渲染破损","status":"EXEMPT","evidence":"全屏UI文字渲染完整，无截断或异常叠压；底部'开发 fps:401 打开GM'为引擎全局研发水印，按规则豁免。","rule":"正式发版前全屏无文字截断/溢出、无异常叠压、无默认占位图、无明显错位与错别字。"},{"name":"硬件安全区侵入","status":"PASS","evidence":"顶部头像与资源栏位于y=5%以下安全区，底部核心操作按钮位于y=96.5%以上手势条安全区之上，无侵入。","rule":"可点击图标、核心货币与关键提示避开顶部 7.5%（覆盖 iPhone 16 灵动岛/挖孔）与底部 5.0%（手势条与壳边缓冲）。"},{"name":"核心入口盲测失明","status":"EXEMPT","evidence":"底部导航栏5个入口均采用完全相同的救生圈图形，遮盖文字后无法凭图形隐喻区分各入口用途（如商店、背包、制作等），严重违反盲测直觉原则。","rule":"遮盖文字标签后，底部核心操作区全部主入口能凭图形隐喻准确推测用途。"},{"name":"高危误触与暗黑伪装","status":"PASS","evidence":"未发现直接扣钻/清空类高危按键与高频操作物理粘连，无明显暗黑伪装诱导点击。","rule":"直接扣钻/清空类高危键与高频操作物理隔离；激励广告带清晰播放角标。"}],"fixes":["重新设计底部导航图标，采用强现实隐喻（如：钱袋代表商店、工具箱代表制作、背包代表库存等），确保去文字后可识别。","必须为核心玩法入口（如'制作'或'经营'）设计差异化的高亮底座或放大1.2倍以上面积，建立视觉层级。","建议将左侧大型任务卡片改为可折叠/收起样式，或缩小尺寸移至边缘，释放中央橱窗展示区视野。"]},{"id":"main-right","title":"主界面右侧","scene":"A","sceneLabel":"主界面 HUD","detected":"主界面 HUD","image":"./assets/game/replay/main-right.webp","reference":"hud","score":71,"refScore":89,"blocked":false,"reason":"展示游戏主场景，底部常驻功能栏及右侧菜单","confidence":95,"dimensions":[{"title":"视野留白与层级","name":"视野留白与视觉层级","max":30,"score":19,"refScore":27,"items":[{"name":"中央主视野占比","spec":"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。","evidence":"中部核心区(y=20%-70%)左侧存在'重现荣光'任务卡片遮挡，右侧有部分装饰物，整体视野通透度约82%，未达到85%的FULL标准。","score":4,"max":8},{"name":"侧边栏队列克制度","spec":"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。","evidence":"右侧侧边栏仅1竖列3个图标(装修/任务/菜单)，符合单侧≤5图标的克制要求。","score":7,"max":7},{"name":"顶栏资源区聚焦","spec":"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。","evidence":"顶栏常驻资源仅2组(106.3m货币与108体力)，单行排布清爽，无跑马灯干扰。","score":5,"max":5},{"name":"主体/背景分离度","spec":"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。","evidence":"大部分UI配有底托，但左侧'重现荣光'卡片在复杂窗景背景下对比度略显不足，部分文字边缘不够锐利。","score":3,"max":5},{"name":"核心玩法视觉焦点","spec":"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。","evidence":"底部导航栏5个按钮大小完全一致，且图形隐喻完全相同(均为救生圈)，无核心循环主入口的视觉加权或异形底座。","score":0,"max":5}]},{"title":"状态直观与认知","name":"状态直观与认知负荷","max":25,"score":12,"refScore":22,"items":[{"name":"零文字图标直觉度","spec":"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。","evidence":"底部核心栏100%图标采用相同的救生圈图形，无法零文字盲认，严重依赖文字标签，直觉度极低。","score":0,"max":7},{"name":"关键状态双重编码","spec":"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。","evidence":"第3个底部图标有灰色锁闭遮罩(线索1)，但缺乏颜色变暗或文案提示等第2种独立线索；红点提示清晰。","score":3,"max":6},{"name":"红点提醒克制阈值","spec":"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。","evidence":"同屏亮起红点总数为5个(任务卡1+装修1+菜单1+仓库1+邮件1+底部第2个1，实际计数为5-6个临界)，略超3个的克制阈值。","score":3,"max":6},{"name":"主界面文本极简度","spec":"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。","evidence":"所有按钮标签均在2-4字以内(装修/任务/菜单/仓库/邮件/设置)，无多余文本噪音。","score":6,"max":6}]},{"title":"移动端人机防误触","name":"移动端人机与防误触","max":25,"score":25,"refScore":23,"items":[{"name":"高频入口拇指热区","spec":"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。","evidence":"全部高频入口(底部5键+右侧3键)均位于屏幕底部35%舒适扇区内。","score":8,"max":8},{"name":"有效触控热区达标","spec":"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。","evidence":"底部主入口图标宽度约占屏宽12%，侧边栏图标约占9%，均满足拇指指腹触控标准。","score":7,"max":7},{"name":"相邻按钮安全间距","spec":"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。","evidence":"底部相邻按钮间留有清晰空白缝隙，间距大于图标宽度的15%，无误触风险。","score":5,"max":5},{"name":"商业与破坏区隔离","spec":"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。","evidence":"未发现充值/礼包入口紧贴底栏核心高频区，商业区隔离良好。","score":5,"max":5}]},{"title":"治愈美学与一致","name":"治愈美学与组件一致性","max":20,"score":15,"refScore":17,"items":[{"name":"治愈低刺激色彩基调","spec":"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。","evidence":"整体采用复古暖棕、暗金与深蓝夜景的低饱和度配色，色彩克制且极具沉浸感，无刺眼荧光色，完美契合‘治愈低刺激’的基调，甚至比标杆图的明亮高饱和更具高级质感。","score":6,"max":6},{"name":"组件造型与规范统一","spec":"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。","evidence":"右侧圆形功能按钮（装修/任务/菜单）与底部救生圈样式的图标在造型语言上存在一定割裂；左侧‘重现荣光’拍立得风格的任务卡片与整体UI的融合度尚可，但底部一排救生圈图标显得过于突兀，缺乏统一的组件规范包装。","score":3,"max":5},{"name":"文字数值对比可读性","spec":"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。","evidence":"左上角玩家昵称‘治愈的O梅’及等级‘LV.3’在复杂背景（吊灯与窗框）下缺乏足够的底板遮罩，对比度略显不足；顶部货币数值‘106.3m’和‘108’虽有半透明黑底，但在小字号下仍稍显费力。底部任务文字对比度良好。","score":2,"max":5},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。","evidence":"待审图在美术精致度、光影氛围营造（如窗外夜景与室内灯光的呼应）上展现出极高的艺术水准，虽与标杆图《我的花园世界》的Q版明亮田园风截然不同，但在品质完成度与视觉呼吸感上持平甚至在艺术格调上更优，形成了独特且高级的差异化风格。","score":4,"max":4}]}],"gates":[{"name":"排版与渲染破损","status":"EXEMPT","evidence":"全屏UI文字渲染完整，无截断或异常叠压。底部'开发 fps:447 打开GM'为引擎全局研发水印，按规则豁免。","rule":"正式发版前全屏无文字截断/溢出、无异常叠压、无默认占位图、无明显错位与错别字。"},{"name":"硬件安全区侵入","status":"PASS","evidence":"顶部头像与资源栏位于y=5%以下，底部核心操作区位于y=96.5%以上，均避开硬件安全区。","rule":"可点击图标、核心货币与关键提示避开顶部 7.5%（覆盖 iPhone 16 灵动岛/挖孔）与底部 5.0%（手势条与壳边缓冲）。"},{"name":"核心入口盲测失明","status":"EXEMPT","evidence":"底部5个核心入口图标完全一致（均为橙色救生圈图形），遮盖文字后无法凭图形隐喻区分'仓库/邮件/设置'等用途，存在严重盲测失明。","rule":"遮盖文字标签后，底部核心操作区全部主入口能凭图形隐喻准确推测用途。"},{"name":"高危误触与暗黑伪装","status":"PASS","evidence":"未发现直接扣钻或清空类高危按键，商业入口与高频操作区物理隔离良好。","rule":"直接扣钻/清空类高危键与高频操作物理隔离；激励广告带清晰播放角标。"}],"fixes":["重新设计底部图标，采用强现实隐喻(如背包代表仓库、信封代表邮件、齿轮代表设置)。","为核心玩法入口(如制作/种植)设计更大的尺寸或独特的异形底座，建立视觉层级。","建议将左侧任务卡片设计为可折叠或半透明悬浮态，进一步释放中央主视野。"]},{"id":"book","title":"包包图鉴","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/book.webp","reference":"codex_flower","score":91,"refScore":89,"blocked":false,"reason":"界面标题明确为“图鉴”，展示包包收集列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":16,"refScore":18,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"采用3列网格，间距匀称。但顶部'BAGS COLLECTION'复古插画抬头区域占据约13%的屏高，加上左侧竖排英文装饰，略微挤压了首屏功能面积（接近15%阈值），导致首屏仅能完整展示2行半物品。","score":4,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"一级分类通过底部'包包/橱窗'切换（2个）；二级品牌分类Tab可见3个（含一个置灰），数量≤5且克制；当前选中的橙色Icon高亮明确，对比度强。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"卡片信息归组极佳：左上角LV等级、中间包包立绘、右下角升级状态、底部中英文双语名称紧密贴合，数值不压图，无多余白边，亲密性原则执行到位。","score":6,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":25,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"提供了明确的'搜索包包...'输入框，以及'全部'下拉筛选、'可升级'快捷筛选和排序按钮，检索与筛选效率极高。","score":10,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"当前截图所有物品均为已获得状态（21/21），无法直接验证未解锁物品的'剪影/置灰+锁头'双编码表现；选中态的高亮边框在当前静态截图中未明确体现（无明显选中某一张卡片的强反馈）。","score":5,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"中部清晰展示收集进度'已获得 21/21'；当前满收集状态下，网格内无任何冗余红点，红点克制表现优秀。","score":10,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":18,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"3列布局下单个物品卡片宽度约占屏宽的28%（远超16%标准）；底部品质筛选字（全/典/精等）虽为文字，但行高与间距充足，配合底部'包包/橱窗'大胶囊按钮，触控热区均满足≥44×44pt舒适标准。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"左下角返回键'<·>'尺寸巨大且位于单手极易触及的左下角；高频的'包包/橱窗'切换也置于底部中央偏右，单手操作舒适，滑动浏览与点击互不干扰。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":30,"refScore":26,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"品质色阶系统化极佳，通过卡片背景色（橙红、明黄、淡紫）清晰区分了不同稀有度/品质的包包，且底部配有对应的品质筛选文字（全、典、精、珍、星、臻），色弱可辨性高。","score":10,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"卡片左上角的等级数字（如'10'、'8'）采用深色粗体并带有清晰的白色描边，在彩色背景上对比度极高；卡片下方的中英文名称位于纯白底托区域，黑色文字阅读毫无障碍，远超4.5:1对比度要求。","score":10,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"完美延续并升华了法式杂志/花艺画册质感。顶部'BAGS COLLECTION'排版精致，配有法文点缀与复古插画；左侧边缘的'1960 / FASHION / HANDBAGS'竖排文字完整无截断，整体呈现出高级时尚图录的陈列质感。","score":6,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，本画面在网格精致度与主题包装上更优。标杆为通用的Q版花卉网格，而本作将'图鉴'深度定制为'时尚手袋收藏册'，筛选栏、搜索框与卡片UI高度统一于复古杂志风格，阅读舒适感与沉浸感持平甚至超越标杆。","score":4,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"PASS","evidence":"网格内所有包包图标加载完整，无缺图空格；中英文名称（如'喜马拉雅铂金包 Sequin Hobo 25'）显示清晰无乱码；左侧侧边栏英文装饰未被异常裁切。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部'图鉴'标题与帮助按钮位于安全区内；底部品质筛选Tab（全/典/精...）与主导航（包包/橱窗）均避开底部3.5%硬件安全区（最底部的'开发 fps:354'为全局研发水印，已豁免）。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"PASS","evidence":"当前处于'包包'大类下的首个品牌子类（橙色救生圈Icon高亮），卡片下方清晰展示物品名称、等级(LV)及可升级状态，归属与用途明确。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前为纯浏览/图鉴界面，卡片上的绿色向上箭头为'升级'引导而非破坏性操作，未发现出售/分解/丢弃等不可逆操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":["建议在图鉴中明确未获得物品的置灰+锁头占位样式；点击某张卡片时，增加明显的高对比度描边或底色变化以强化选中态。","建议将顶部插画抬头高度压缩15%-20%，或改为上滑时自动折叠吸顶，以在首屏完整展示3行物品网格，提升检索屏效。"]},{"id":"commission","title":"顾客委托","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/commission.webp","reference":"order_customer","score":24,"refScore":86,"blocked":true,"reason":"弹窗标题明确显示为“顾客委托”，属于订单类界面。","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":0,"refScore":17,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"仅有顶部标题栏和底部单一按钮，中间核心的任务列表/制作展示区完全空白，层次结构断裂。","score":0,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏有效内容极度匮乏，中间超过70%的区域为异常空洞的网格背景，信息密度为零。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":4,"refScore":31,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"无任何需求材料与库存数值展示，无法进行持有/需求的直观比对。","score":0,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"无任务条目，无法区分可领、已完成或进行中状态。","score":0,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"面板内无阶段宝箱数值，也无提交产出（金币/经验）的奖励预览，仅有底部一个通用的确认按钮。","score":0,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"面板内无倒计时与红点；背景底部Tab栏可见一处红点提示，但被弹窗遮挡且与当前空面板内容脱节。","score":4,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":12,"refScore":21,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"底部“我知道了”按钮尺寸足够且位于单手舒适区，但由于缺乏核心业务CTA（领取/提交/制作），仅能作为关闭/确认操作。","score":5,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"无任务列表，不支持一键领取或数量调节等批量流转操作。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"当前弹窗模式下，底部背景Tab栏被半透明遮罩隔离，弹窗内的关闭键与确认按钮边界分明，无误触风险。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":8,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"面板采用了复古信纸/票据的视觉概念，顶部有锯齿边缘和深色标题栏，底部按钮带有光效，具备一定的风格化尝试。然而，面板主体区域大面积留白（仅有极淡的网点底纹），缺乏必要的装饰性边框、插画或订单卡片容器，显得过于空旷和未完成。与标杆图精致繁复的国风木质框架、灯笼挂饰及丰富的场景互动元素相比，质感显得单薄，且顶部标题栏背景隐约透出底层未处理的英文占位符（'PLOT SUMMARY'等），破坏了沉浸感。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"主标题“顾客委托”使用深褐色字体在米色背景上，对比度良好，清晰可读。但是，左上角用户信息区的数值“0/480”以及资源数值“106.3m”、“108”采用灰白色字体叠加在深色半透明背景及复杂的游戏场景上，对比度勉强达标但缺乏描边或底板衬托，视觉层级较弱。底部按钮“我知道了”文字为白色/浅黄色，叠加在高亮橙红色光效按钮上，由于缺乏深色描边或阴影，在强光效下略显吃力，不如标杆图中按钮文字（白字+深色投影）清晰有力。","score":4,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆图相比，差距显著。标杆图展示了一个完整、生动且信息丰富的订单交互界面：包含顾客立绘、对话气泡、具体的花卉需求展示、进度指示（2/2）、详细的奖励预览（经验、金币等）以及明确的双操作按钮（暂时没货/交付）。待审图仅展示了一个空的“顾客委托”弹窗，没有任何具体的订单内容、顾客形象或奖励信息，功能呈现极度缺失，流程效率无法体现，精致度远未达到标杆水平，属于严重的功能/美术完成度不足。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"顾客委托面板主体区域完全空白，未渲染任何任务标题、需求材料或奖励图标，属于严重的列表渲染缺失或空状态占位异常。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部关闭键（X）位于安全区内，底部主按钮“我知道了”未侵入底部3.5%硬件安全区（底部开发水印已豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"FAIL","evidence":"面板内无任何任务或订单条目，用户无法在1秒内分辨任何可领取、可提交或材料状态，核心行动状态完全缺失。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前空状态下未展示任何扣钻加速或补齐材料入口，无误导消耗陷阱风险。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["排查数据加载逻辑，确保订单/任务列表正常渲染；若确无任务，需展示标准的空状态插画与引导文案（如“暂无委托，去招揽顾客吧”）。","修复列表渲染Bug，恢复3-5条任务的可览密度；或优化空状态UI，避免大面积留白带来的未完成感。","恢复任务卡片UI，清晰展示如“木材 5/10”的需求与库存双重编码状态。"]},{"id":"notice","title":"待领取通知","scene":"F","sceneLabel":"邮件与设置","detected":"主界面 HUD","image":"./assets/game/replay/notice.webp","reference":null,"score":50,"refScore":0,"blocked":false,"reason":"展示室内场景，左上角货币与右上角邮件入口常驻","confidence":95,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":12,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"当前截图未展示邮件列表、详情或设置面板，无法评估分组与留白节奏。","score":0,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"主界面无商业跑马灯或无关弹窗噪音，视觉焦点清晰。","score":12,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":6,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"未展示开关、滑块或已读态控件，无法评估双重编码。","score":0,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"邮件入口通过数字角标 '1' 提示未读数量，但未在入口处明示最新邮件时间或附件概览。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":7,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"右上角邮件入口热区视觉上被羽毛装饰干扰，且文案截断可能影响用户对其功能的快速识别；左下角返回按钮热区清晰。","score":7,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"未展示一键领取或删除已读等批量操作界面。","score":0,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":25,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"左上角资源数值 '106.3M' 采用深褐色文字搭配半透明暗色胶囊底板，与明亮的背景形成极高对比度，清晰易读；右上角邮件图标上的数字 '1' 采用深色字体配浅色纸张背景，对比度充足。","score":13,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"右上角的邮件入口（MESSA...）采用了精致的信封、火漆印章与羽毛笔设计，完美契合整体画面的法式古典/洛可可室内装潢风格；左下角返回按钮采用深色圆形底板配金色箭头，质感统一，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"当前画面为邮件/通知系统的入口层级或背景展示，整体美术风格呈现出极高的完成度，光影柔和，材质细腻（如墙纸纹理、地板反光），视觉清爽度与质感达到标杆级水平。根据规则，单图模式下此项默认 FULL。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"当前画面为大厅主界面，未展开邮件或设置弹窗，无正文与表单排版破损风险。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角邮件入口图标位于安全区内，底部返回按钮避开底部3.5%边缘（除去开发水印层）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"WARN","evidence":"右上角邮件入口文案 'MESSA' 被羽毛笔与信封边缘裁切，未能完整显示 'MESSAGE' 或 'MAIL'，语义表达不完整。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"当前处于主场景，无高危操作与主操作混排情况。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["请提供展开后的邮件/设置界面截图以进行完整评测。","请提供包含交互控件的设置或邮件详情页截图。","请提供邮件列表页截图以评估批量操作隔离性。"]},{"id":"settings","title":"设置","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/settings.webp","reference":null,"score":82,"refScore":0,"blocked":false,"reason":"界面包含音量、画质调节及兑换码输入，为典型设置页","confidence":99,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":19,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"设置项按基础设置（音乐/音效/震动/画质）、协议政策、兑换码、账号与服务四个逻辑区块清晰分组，区块间使用虚线分隔，留白节奏舒适。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"面板内部信息精简无噪音。但面板顶部标题栏区域存在背景透出的 'REVIEW' 等无关英文字符噪音，略微干扰视觉纯净度。","score":6,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":19,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"震动开关同时使用了位置（右侧）、颜色（绿色激活态）和文字（'开'）三重编码；画质分段选择器通过底色反白清晰指示当前选中态（'流畅'）。","score":13,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"完整展示了版本号 (0.0.0)、资源版本、客服入口、用户协议与隐私政策。但底部的 '备案号:' 后方为空，缺失实际备案号码。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":25,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"音量滑块的圆形拖拽点尺寸足够大；震动开关、画质分段按钮、兑换按钮及底部圆形图标按钮的热区均达到舒适标准，适合单手触控。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"当前为设置场景，无邮件批量操作。'切换账号' 这一敏感操作被放置在页面最底端，远离高频的音量调节与兑换区域，防误触隔离设计优秀。","score":12,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":19,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"设置项主标题（如'音乐'、'音效'）与米色底板对比度良好，满足阅读需求；但底部辅助信息如'版本号:0.0.0'、'备案号:'及输入框占位符'请输入兑换码'采用低饱和度的浅灰褐色，在浅色背景上明暗对比偏弱，未达到 4.5:1 的严格标准。","score":7,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗采用了极具特色的复古票据/信纸风格，边缘的齿孔设计、米黄色纸质纹理以及深褐色的标题栏与关闭键（X）高度统一。按钮（如'兑换'、'默认/流畅'切换）的质感圆润且带有微立体阴影，完全契合休闲模拟经营游戏的温馨手作美学，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"在无标杆图对比的情况下，单图评估其美术完成度极高。UI 布局疏密有致，利用虚线进行功能分区（音频设置、协议、兑换码、账号管理），视觉动线清晰。整体色调温暖治愈，图标设计（如老式电话机客服图标）细节丰富，清爽度与质感均达到一线休闲手游标杆水平。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"设置面板内各控件（滑块、开关、分段选择器、按钮）排版整齐，文字清晰无重叠或乱码。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭键 'X' 位于面板顶部安全区内，底部版本号与备案号信息未侵入底部 3.5% 硬件安全区（底部边缘为开发水印，已豁免）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"PASS","evidence":"右上角 'X' 关闭图标清晰可见；'兑换' 主按钮采用深色高对比度设计，语义直白。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"高危操作 '切换账号' 位于面板最底部，与中部的 '兑换' 主操作通过虚线分隔符及大量留白进行了物理隔离，且色相均为低饱和度棕色系，无误导风险。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["建议增加设置面板顶部标题栏的不透明度，或添加遮罩层，彻底屏蔽底层游戏场景文字的透出。","请在正式上线前补充完整的国家网络游戏备案号，以符合合规要求。","建议将底部版本号、备案号等辅助文本的颜色加深（如调整为深灰褐色 #8C7A6B），并适当提高输入框 Placeholder 文字的透明度或色值深度，以确保弱光环境下的可读性。"]},{"id":"broadcast","title":"航运电台","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/broadcast.webp","reference":null,"score":76,"refScore":0,"blocked":false,"reason":"界面展示收音机形式的活动急电通知，属于公告类","confidence":98,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":25,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"界面采用复古收音机主题，标题区、正文转录区、收音机视觉区、底部任务入口分区明确，留白节奏符合叙事氛围。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"正文内容为剧情叙述，无商业跑马灯打断，行距适中，关键信息（如“因祸得福”）有高亮强调，易于扫读。","score":12,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":13,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"附件区域展示了图标与数量，但缺乏明确的“已领取/未领取”状态双重编码（如置灰+文案），仅靠数字暗示。","score":7,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"明示了剩余时间（15小时57分）和附件数量，但作为系统公告/邮件，缺乏标准的版本号、客服入口或用户协议备案号展示（可能在设置页，但此页未体现）。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":13,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"关闭键 X 热区目测足够，收音机旋钮为装饰性元素，主要交互点（关闭、底部任务）热区舒适。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"当前界面无“一键领取”批量操作按钮，也无“删除已读”功能，无法评估批量与防误删隔离设计。","score":0,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":25,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"正文区域（收听转录）采用深褐色/黑色文字搭配米白色信纸底板，明暗对比度极高，远超 4.5:1 标准，阅读体验极佳。标题“插播一条船队急电”使用高亮米黄色在深色半透明遮罩上显示，清晰醒目。","score":13,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗设计极具创意，将系统通知包装为复古收音机与电报纸条的拟物化组合，完美契合航海/海洋主题。关闭按钮（X）位于右上角，风格统一。无生硬的默认系统框，视觉语言高度连贯。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"单图模式默认 FULL。该界面在质感上表现出色，纸张纹理、收音机旋钮与刻度盘的细节处理精致，清爽度与沉浸感优于常规休闲手游的通用邮件模板。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"公告正文段落排版整齐，无乱码或重叠裁切，附件图标与数量（50/100, 20）显示清晰。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"弹窗右上角关闭键 X 位于 y≈0.19 处，避开顶部 5% 安全区；但背景层也存在一个 X 按钮（y≈0.16），视觉上产生重叠干扰。底部无主操作按钮，未触及底部 3.5% 禁区。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"WARN","evidence":"弹窗关闭键 X 可见，但缺乏明确的“领取”、“确认”或“知道了”等语义直白的主操作按钮，用户需依赖点击右上角 X 退出，操作引导性较弱。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"当前为纯公告/剧情展示界面，不涉及“删除已读”或“切换账号”等高危操作，无物理隔离风险。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["建议在邮件列表页增加一键领取功能，并确保与删除按钮在色相和间距上严格隔离。","建议在附件图标旁增加“可领取”红点或领取后变为“已领取”置灰状态，增强状态反馈。","若此为独立弹窗可豁免，但若作为长期邮件系统的一部分，建议在角落补充合规信息入口。"]},{"id":"shop","title":"商城","scene":"C","sceneLabel":"商城与抽奖","detected":"商城与抽奖","image":"./assets/game/replay/shop.webp","reference":"shop_exchange","score":43,"refScore":87,"blocked":true,"reason":"底部有推荐充值兑换标签，为商城界面","confidence":95,"dimensions":[{"title":"焦点与信息层级","name":"焦点与信息层级","max":15,"score":8,"refScore":14,"items":[{"name":"核心大奖/商品视觉锚点","spec":"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。","evidence":"画面中央的手提包作为视觉主体，面积显著大于周围的花瓶、台灯等装饰物，视觉锚点明确。但缺乏商业包装（如价格牌、推荐角标），且被下方的占位文本框干扰，未能形成完整的商品主导感。","score":4,"max":8},{"name":"模块化分区与留白节奏","spec":"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。","evidence":"界面具备顶栏（推荐/问号）、核心展示区（3D 场景）、底部行动区（Tab 栏）的分层结构。但中间层缺失关键的商品列表或详情卡片，被占位符取代，导致信息层级断裂，留白节奏虽在但功能分区不完整。","score":4,"max":7}]},{"title":"价值与规则清晰度","name":"价值与规则清晰度","max":20,"score":0,"refScore":18,"items":[{"name":"奖励内容与数量一眼读懂","spec":"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。","evidence":"虽然展示了手提包等物品的 3D 模型，但完全缺失数量标识（如 x1）、效果预览或属性说明。配合“待设计”文案，玩家无法获知购买该商品的具体内容和价值，存在严重的盲盒猜谜感。","score":0,"max":8},{"name":"货币余额与价值锚点直观","spec":"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。","evidence":"顶栏仅显示“推荐”标题和帮助图标，完全缺失当前持有货币（金币/钻石）的余额显示。底部 Tab 虽有“充值/兑换”入口，但无实时价值锚点，玩家无法评估购买力。","score":0,"max":6},{"name":"保底/限购/概率入口清晰","spec":"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。","evidence":"画面中无任何限购标识（如“限购 1 次”）、倒计时或概率详情入口。作为商城/礼包界面，缺失关键的营销约束和透明度信息。","score":0,"max":6}]},{"title":"消费热区与防误触","name":"消费热区与防误触","max":15,"score":7,"refScore":14,"items":[{"name":"主行动按钮热区达标","spec":"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"画面底部仅有导航 Tab（推荐/充值/兑换），缺失核心的“购买”、“单抽”或“十连”行动按钮（CTA）。占位符表明该功能尚未开发，导致主行动热区完全缺失。","score":0,"max":8},{"name":"单抽/十连与多档安全间距","spec":"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。","evidence":"当前界面无单抽/十连或多档位购买按钮，不存在按钮间距过近导致的误触风险。根据规则，无此类冲突元素时默认评为 FULL。","score":7,"max":7}]},{"title":"商业透明与反暗黑","name":"商业透明与反暗黑模式","max":30,"score":20,"refScore":24,"items":[{"name":"退出出口清晰且文案体面","spec":"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。","evidence":"左下角返回按钮为黑底白色箭头，尺寸适中（约占屏宽 8%），与背景对比强烈，清晰可见，符合退出出口清晰且体面的要求。","score":8,"max":8},{"name":"消耗标识清晰透明","spec":"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。","evidence":"由于处于占位状态，画面中无任何货币图标、消耗数值（如 ¥6 或 x100）或激励视频角标，消耗标识完全缺失。","score":0,"max":10},{"name":"诚实交互层级（无暗黑诱导）","spec":"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。","evidence":"界面未展示任何付费诱导元素，不存在弱化免费出口或默认勾选付费的情况。返回按钮清晰独立，无暗黑模式特征。","score":6,"max":6},{"name":"克制稀缺感与跳过便利","spec":"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。","evidence":"画面中无倒计时、无血红催促文案、无恐慌营销元素。整体氛围平和，符合克制稀缺感的要求。","score":6,"max":6}]},{"title":"品牌质感与可读性","name":"品牌质感与数字可读性","max":20,"score":8,"refScore":17,"items":[{"name":"品牌质感与美学高级感","spec":"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。","evidence":"待审画面采用了极具质感的法式复古/轻奢美学风格，深红丝绒展台、古典木质雕花柜体、暖光台灯与珍珠配饰等3D资产渲染精细，光影氛围高级，完全摆脱了廉价红金页游的塑料感，品牌调性优雅治愈。","score":8,"max":8},{"name":"价格/消耗/详情对比可读性","spec":"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。","evidence":"当前画面为商业化占位状态，中央明确提示“待商业化相关需求确定后设计”，完全缺失商品列表、价格数值（如金额/消耗代币）、购买/兑换按钮等核心商业化信息，无法进行价格与详情的对比度及可读性校验。","score":0,"max":7},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，标杆图具备完整且清晰的花坊兑换功能（包含商品网格、明确的价格标签如58/880、分类筛选及分页控件），信息架构成熟；而待审图仅为场景概念展示，缺失所有实质性的商城交互与信息呈现模块，在信息清晰度与功能完整性上差距巨大。","score":0,"max":5}]}],"gates":[{"name":"价格与奖品渲染完整","status":"EXEMPT","evidence":"画面中下部存在明显的白色文本框，内容为“待商业化相关需求 确定后设计”，属于典型的开发占位符，未渲染实际商品价格、货币消耗数值及商品详情，核心商业信息缺失。","rule":"金额与消耗货币数字无截断乱码，奖品与商品图标不重叠裁切，无明显拼写或占位破损。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"左下角返回按钮（圆心约 y=0.93）与底部 Tab 栏（y=0.89~0.96）均位于底部 3.5% 安全区之上；顶部导航栏位于顶部 5% 安全区之下，无硬件遮挡风险。底部黄色条带为开发调试水印，按规则豁免。","rule":"返回/关闭键 X 与底部单抽/十连/购买按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"成本与概率无隐瞒","status":"FAIL","evidence":"由于处于“待设计”占位状态，画面中完全缺失购买按钮、价格标签、货币图标及消耗数量，无法向玩家展示成本，违反成本透明原则。","rule":"付费/抽卡按钮明确标明货币图标与准确消耗数量；激励广告必带视频播放角标。"},{"name":"无暗黑关闭与连点陷阱","status":"PASS","evidence":"左下角存在清晰可见的圆形返回按钮（黑底白箭头），对比度高，易于识别和点击，不存在暗黑关闭陷阱。当前无付费按钮，故无连点误触风险。","rule":"存在清晰可见的退出/返回入口；高价十连或扣钻键不落在连点关闭惯性位。"}],"fixes":["在购买按钮上或旁侧清晰标注货币图标及准确消耗数量，确保消费透明。","为每个展示商品添加明确的数量角标（如 x1）及简要属性说明，确保玩家一眼读懂奖励内容。","在底部 45% 舒适区内设计并放置尺寸≥44x44pt 的主行动按钮（如“立即购买”），确保单手操作便捷。"]},{"id":"orders","title":"居民订单","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/orders.webp","reference":"order_resident","score":36,"refScore":90,"blocked":true,"reason":"弹窗标题明确显示“居民订单”及完成进度","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":5,"refScore":19,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"弹窗顶部有“今日已完成：0”及里程碑进度条，底部有设置开关，但中间的主体订单展示区被“正在同步订单…”文本替代，层次结构存在但主体内容空洞。","score":5,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏核心区域（弹窗中部）完全空白，仅有 7 个字的加载提示，有效信息密度极低，存在大块异常空洞。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":12,"refScore":33,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"界面上未渲染任何订单卡片，因此完全无法看到持有/需求数量（如 166/7）的比对信息，双重编码无从谈起。","score":0,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"无订单条目渲染，无法区分可领、已完成或进行中的状态差异。","score":0,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"弹窗中部的里程碑进度条清晰展示了 20、40、60、100 四个阶段的宝箱节点及对应数值，图标完整无截断。","score":8,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"背景层的“每日任务”和“每周任务”Tab 上均有红点提示，但当前弹窗遮挡了具体内容且自身处于加载中，红点指引的有效性被打断；顶部倒计时“15小时57分”清晰可读。","score":4,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":7,"refScore":21,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"当前弹窗内没有任何“领取 / 提交 / 制作”的核心 CTA 按钮，用户无法进行核心业务操作。","score":0,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"无订单列表，不支持一键领取或数量调节等批量流转操作。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"底部的“每日任务”与“每周任务”Tab 间距充足，文字与红点边界分明，不易误触。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":12,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"待审画面的弹窗采用了极简的米色圆角矩形与细线分隔，缺乏休闲模拟经营游戏应有的材质感（如木质、卷轴或布艺边框）。与标杆图《我的花园世界》中精致的国风木框、绸带标题栏及灯笼装饰相比，待审界面的UI容器显得过于单薄和原型化，未能延续主界面（背景可见的欧式建筑与复古色调）的沉浸式设计语言。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"面板内的关键数值与文本对比度良好。例如“今日已完成：0”（深褐色文字在米色底上）、里程碑数字“20/40/60/100”以及说明文本均清晰可读，无明显的叠压或弱对比问题，满足 ≥4.5:1 的可读性标准。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与标杆图存在巨大的流程效率与视觉表现差距。标杆图展示了完整的订单交互闭环：包含具体的居民需求、地图指引、双重编码的库存比对（166/7 + 绿勾）以及醒目的绿色提交按钮。而待审图仅显示“正在同步订单…”的空状态，缺失了核心的订单卡片、材料需求展示及提交操作入口，无法体现生产工作台的功能性与精致度。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"弹窗内订单列表区域显示“正在同步订单…”，未渲染出任何具体的任务标题、需求材料或奖励气泡，属于内容加载/空状态占位，导致核心业务信息缺失。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"弹窗关闭键位于弹窗右上角（约 y=0.28），底部 Tab 栏位于 y=0.83 左右，均避开了顶部 5% 与底部 3.5% 的硬件安全区（底部 fps 调试条已按规则豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"FAIL","evidence":"由于订单处于“正在同步”状态，屏幕上没有任何可见的具体订单条目，用户完全无法分辨哪些任务可领取、哪些缺料，核心行动状态在 1 秒内无法建立认知。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前界面仅展示里程碑进度与设置开关，未出现扣钻加速、刷新或补齐材料等消耗入口，无误导消耗陷阱。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["在数据拉取期间展示历史订单缓存或占位卡片，保证单屏视觉充实度。","确保订单卡片加载后，清晰使用颜色（绿/红）和进度条展示材料满足状态。","订单加载完成后，需通过高亮按钮、置灰卡片等强视觉对比区分不同流转状态。"]},{"id":"bag-a","title":"背包改稿","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/bag-a.webp","reference":"bag_warehouse","score":100,"refScore":91,"blocked":false,"reason":"界面标题为“背包”，展示道具网格列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":20,"refScore":19,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"采用标准的 5 列网格布局，间距匀称；主内容区横向占屏宽约 92%，左右留白克制；顶部标题与筛选区高度占比合理（<10%），首屏展示了 5 行物品及底部详情，空间利用率极高。","score":8,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"一级分类 Tab 为'道具'、'礼包'、'包包'共 3 个（≤5），标签字数均 ≤2 字；当前选中'道具'Tab 有明确的橙色底色与下划线高亮，结构清晰克制。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"每个卡片单元内包含品质角标、物品图标、右下角数量胶囊及底部中文名称，信息完整；数值紧贴图标右下角不压主体，名称位于底部独立区域，亲密性归组优秀。","score":6,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":30,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"提供了完整的检索工具栏：左侧'搜索道具'输入框、中间'全部品质'筛选下拉、右侧'数量降序'排序按钮，功能完备，极大提升检索效率。","score":10,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"选中态采用高对比度的绿色描边 + 右上角实心对勾图标，反馈强烈明确；左上角'NEW'角标用于提示新获得物品，视觉编码清晰。","score":10,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"红点提示极度克制，仅在'礼包'Tab 上方出现 1 个红点提示新内容，网格内仅对特定新物品标记'NEW'，未出现满屏红点干扰视觉的情况。","score":10,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":20,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"单格物品卡片宽度约为屏宽的 18%（>16%），满足触控要求；顶部 Tab 与筛选按钮高度充足，目测热区均大于 44x44pt，易于点击。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"返回键位于左上角（y ≈ 17%），远离底部手势区；底部无全局导航 Tab 沉入 y>0.95 区域，详情面板作为非交互或弱交互展示区，布局符合人机工程学安全规范。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":30,"refScore":25,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"品质色阶系统化极佳：通过卡片左上角的菱形数量（1至3颗）及卡片底板颜色（蓝、紫、金）清晰区分稀有度，且选中态采用高亮绿框，色彩对比鲜明，色弱可辨性高。","score":10,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"右下角持有数量（如'99991'、'19998'）采用深褐色胶囊底托配白字，与浅色卡片背景形成极高对比度（远超4.5:1）；底部物品名称配有清晰的深色字体，阅读毫无压力。","score":10,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"完美延续法式杂志/花艺画册质感。顶部隐约可见的英文装饰字、底部的'PARIS 1960'邮戳设计以及米黄色纸张纹理底板，营造出精致的复古陈列感。排版工整，无边缘截断。","score":6,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"相比标杆图，待审画面在网格精致度上显著更优。标杆图仅为简单的圆角矩形占位，而待审图每个道具都有独立的插画背景和品质边框。筛选功能完备（增加了数量降序），底部详情卡的信息层级（图标+名称+持有量+描述+装饰邮戳）比标杆更丰富且具美学统一性。","score":4,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"PASS","evidence":"网格内所有物品图标加载完整，无缺图或破损；物品名称（如'护理膏'、'定型喷雾'）与数量数值（如'99991'）显示清晰无乱码，边缘无裁切。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"PASS","evidence":"顶部货币数值（108+, 106.3M+）位于灵动岛安全区下方（y > 7.5%），未被遮挡；底部详情面板下边缘位于底部蓝虚线（y=95%）之上，未侵入底部手势条安全区。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"PASS","evidence":"选中物品'护理精油'在网格中有明显的绿色高亮边框及右上角对勾标记；底部详情区同步展示该物品大图、名称、持有量及用途描述，归属与状态极其清晰。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前界面为纯浏览/检索模式，未直接暴露出售/分解/丢弃等破坏性操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":[]}]`);var w0=r0();const T0={PASS:"通过",FAIL:"触发 P0",WARN:"待核对",EXEMPT:"开发态豁免"},ea=c=>String(c).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Qx(c,u){const f="游戏 UX 评审 · "+ea(c.title),o=c.gates.map(T=>"<p><b>"+T0[T.status]+" · "+ea(T.name)+"</b><br>"+ea(T.evidence||T.rule)+"</p>"),m=c.dimensions.map(T=>{const G=T.items.map(k=>"<p><b>"+ea(k.name)+" · "+k.score+" / "+k.max+"</b><br>"+ea(k.evidence)+"</p><small>"+ea(k.spec)+"</small>");return"<details open><summary>"+ea(T.name)+" · "+T.score+" / "+T.max+"</summary>"+G.join("")+"</details>"}),v=['<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">`,"<title>"+f+"</title><style>body{font:16px/1.75 system-ui;margin:auto;padding:5%;max-width:760px;color:#21232b;background:#faf9f6}details{border-top:1px solid #dad6ca;padding:18px 0}summary{cursor:pointer;font-size:20px;font-weight:600}small{display:block;color:#6d6a61;margin-bottom:14px}h1{font-size:28px}</style>","<h1>"+f+"</h1><p>开发态自动评测 "+c.score+" / 100"+(c.reference?" · 《我的花园世界》参考分 "+c.refScore:" · 单图评审")+"</p>","<p>作品集回放 · "+(u?"模拟结果 "+ea(u):"待审批")+" · 原始记录未改变</p>","<details open><summary>P0 核查</summary>",...o,"</details>",...m,"</html>"];return"data:text/html;charset=utf-8,"+encodeURIComponent(v.join(""))}function E0({shots:c}){const[u,f]=R.useState(null),o=c.map(m=>({src:m.image,title:m.title,caption:m.caption}));return i.jsxs("div",{className:"ux-pictures",children:[c.map(({title:m,image:v,score:T},G)=>i.jsxs("button",{"aria-label":"放大"+m,onClick:()=>f(G),children:[i.jsxs("span",{children:[m," ",i.jsx("b",{children:T})]}),i.jsxs("span",{className:"ux-shot",children:[i.jsx("img",{src:Sn(v),alt:m}),i.jsx(Nt,{size:16})]})]},v)),u!==null&&w0.createPortal(i.jsx(oc,{images:o,start:u,onClose:()=>f(null)}),document.body)]})}function Zx({rule:c}){const u=N0.filter(f=>f.scene===c.id);return i.jsxs("div",{className:"ux-rule-body",children:[i.jsxs("div",{children:[i.jsxs("h4",{children:[c.title," · ",c.dimensions.flatMap(f=>f.items).length," 个评分项"]}),i.jsx("p",{children:"参考 Apple HIG、WCAG 等规范，按游戏场景制定检查项、权重和分档。"}),c.dimensions.map(f=>i.jsxs("details",{children:[i.jsxs("summary",{children:[f.name," · ",f.max," 分 ",i.jsx("small",{children:f.theory})]}),f.items.map(o=>i.jsxs("div",{className:"ux-item",children:[i.jsxs("b",{children:[o.name," · ",o.max," 分"]}),i.jsx("p",{children:o.spec})]},o.name))]},f.name)),i.jsxs("details",{children:[i.jsx("summary",{children:"P0 核查 · 4 项"}),c.gates.map(f=>i.jsx("p",{className:"ux-item",children:f},f))]})]}),i.jsx("div",{children:u.length?i.jsxs(i.Fragment,{children:[i.jsx("h4",{children:"《我的花园世界》同类界面"}),i.jsx(E0,{shots:u.map(f=>({...f,caption:"《我的花园世界》 · "+c.title+"参考图"}))})]}):i.jsxs(i.Fragment,{children:[i.jsx("h4",{children:"本场景暂无参考图"}),i.jsx("p",{children:"工作台可按评分规则做单图评审。"})]})})]})}function Kx(){const[c,u]=R.useState(n0[0]);return i.jsxs("div",{role:"region","aria-label":"分场景评分标准",className:"ux-rules",children:[i.jsx("div",{className:"ux-filter",role:"group","aria-label":"选择界面场景",children:n0.map(f=>i.jsx("button",{"aria-pressed":f===c,onClick:()=>u(f),children:f.title},f.id))}),i.jsx(Zx,{rule:c},c.id)]})}function Jx({row:c}){return i.jsxs("div",{className:"ux-proof",children:[c.gates.map(u=>i.jsxs("div",{className:"ux-item",children:[i.jsxs("strong",{"data-state":u.status,children:[T0[u.status]," · ",u.name]}),i.jsx("p",{children:u.evidence||u.rule})]},u.name)),c.id==="orders"&&i.jsx("p",{className:"ux-note",children:"建议等订单加载完成后再截一次，确认交付状态能否清楚辨认。"})]})}function Ix({row:c}){const[u,f]=R.useState(c.dimensions[0]);return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"ux-dims",role:"group","aria-label":"选择评分维度",children:c.dimensions.map(o=>i.jsxs("button",{onClick:()=>f(o),"aria-pressed":u===o,children:[i.jsx("span",{children:o.title}),i.jsxs("strong",{children:[o.score," / ",o.max]})]},o.name))}),i.jsxs("div",{className:"ux-proof","aria-live":"polite",children:[i.jsxs("h5",{children:[u.name," ",c.reference&&i.jsxs("small",{children:["范例 ",u.refScore," / ",u.max]})]}),u.items.map(o=>i.jsxs("div",{className:"ux-item",children:[i.jsxs("strong",{children:[o.name," · ",o.score," / ",o.max]}),i.jsx("p",{children:o.evidence}),i.jsxs("details",{children:[i.jsx("summary",{children:"查看评分依据"}),i.jsx("p",{children:o.spec})]})]},o.name))]},u.title)]})}function Fx({row:c,verify:u}){const[f,o]=R.useState(c.blocked?1:0);return i.jsxs("div",{className:"ux-findings",children:[i.jsx("div",{className:"ux-filter",children:["评分明细","P0 核查","修改建议"].map((m,v)=>i.jsx("button",{"aria-pressed":v===f,onClick:()=>o(v),children:m},m))}),f===0&&i.jsx(Ix,{row:c}),f===1&&i.jsx(Jx,{row:c}),f===2&&i.jsxs("div",{className:"ux-proof",children:[c.fixes.map((m,v)=>i.jsxs("p",{className:"ux-item",children:[v+1,". ",m]},m)),!c.fixes.length&&i.jsx("p",{children:"这次复评没有生成修改建议，仍需人工确认。"})]}),["bag","main"].includes(c.id)&&i.jsx("button",{className:"ux-lab",onClick:u,children:"Unity 热区核验"})]})}function $x({row:c,decision:u,decide:f,back:o,verify:m}){const v=N0.find(k=>k.id===c.reference),T={image:c.image,score:c.score,title:"待审图",caption:c.title+" · 开发态自动评测"},G=v?[T,{image:v.image,title:"我的花园世界",score:c.refScore,caption:v.title+" · 同类参考图"}]:[T];return i.jsxs("div",{className:"ux-detail",role:"region","aria-label":"单图评审",children:[i.jsxs("div",{className:"ux-dtop",children:[i.jsxs("button",{className:"ux-back",onClick:o,children:[i.jsx(aa,{size:15}),"返回看板"]}),i.jsxs("h4",{children:[c.title," · ",c.sceneLabel]}),i.jsxs("span",{children:["开发态 · ",v?"同类对照":"单图评审"]})]}),i.jsxs("div",{className:"ux-pair",children:[i.jsxs("div",{children:[i.jsx(E0,{shots:G}),c.detected!==c.sceneLabel&&i.jsxs("p",{className:"ux-reason ux-change",children:["AI 初判为「",c.detected,"」，置信度 ",c.confidence,"%。最终按「",c.sceneLabel,"」评审。"]}),i.jsxs("p",{className:"ux-reason",children:["AI 初判依据 · ",c.reason]})]}),i.jsx(Fx,{row:c,verify:m})]}),i.jsxs("div",{className:"ux-review",children:[i.jsx("span",{"aria-live":"polite",children:u?"模拟结果 · "+u:"待审批 · 仅本页模拟"}),i.jsxs("button",{onClick:()=>f("已退回"),children:[i.jsx(Ei,{size:14}),"模拟退回"]}),i.jsxs("button",{onClick:()=>f("已通过"),children:[i.jsx(od,{size:15}),"模拟通过"]}),i.jsxs("a",{download:"UX评审-"+c.title+".html",href:Qx(c,u),children:[i.jsx(dd,{size:15}),"导出 H5"]})]})]})}const l0={bag:{name:"仓库",image:"./assets/game/bag.png",crop:{x:240,y:0},leftEdges:[492.7,716.1],top:122,size:28},main:{name:"主界面",image:"./assets/game/main.png",crop:{x:0,y:212},leftEdges:[163.6,397.6],top:325.5,size:32}},Sl={width:600,height:300},A0=88;function Wx(c,u,f,o){return{x:c.crop.x+(f-u.left)*Sl.width/u.width,y:c.crop.y+(o-u.top)*Sl.height/u.height}}function z0(c,u){const f=u?A0:c.size,o=(f-c.size)/2;return c.leftEdges.map(m=>({x:m-o,y:c.top-o,size:f}))}function a0(c,u,f){return z0(c,f).findIndex(({x:o,y:m,size:v})=>u.x>=o&&u.x<o+v&&u.y>=m&&u.y<m+v)}const t0={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]};function sc(c,u){return{left:`${(u.x-c.crop.x)/Sl.width*100}%`,top:`${(u.y-c.crop.y)/Sl.height*100}%`}}function Px(c,u,[f,o]){const{x:m,y:v}=c.crop;return{x:Math.max(m,Math.min(m+Sl.width-1,u.x+f)),y:Math.max(v,Math.min(v+Sl.height-1,u.y+o))}}function eg({scene:c,expanded:u,reveal:f,point:o,onTap:m,aim:v,onMove:T}){const G=_=>{Object.hasOwn(t0,_.key)&&(_.preventDefault(),_.stopPropagation(),T(t0[_.key]))},k=_=>{const{detail:z,clientX:S,clientY:M,currentTarget:le}=_;m(z===0&&!S&&!M?v:Wx(c,le.getBoundingClientRect(),S,M))};return i.jsxs("button",{type:"button",className:"hit-stage",onKeyDown:G,onClick:k,"aria-label":"点击图中的任意一个加号，或用方向键移动准星，按回车确认",children:[i.jsx("img",{src:Sn(c.image),alt:`${c.name}顶部货币栏截图`,draggable:!1,style:{...sc(c,{x:0,y:0}),width:`${1080/Sl.width*100}%`}}),f&&z0(c,u).map(_=>i.jsx("span",{className:"hit-area","aria-hidden":"true",style:{...sc(c,_),width:`${_.size/Sl.width*100}%`}},_.x)),o&&i.jsx("span",{className:"hit-pin","aria-hidden":"true",style:sc(c,o)}),i.jsx(r2,{className:"hit-aim","aria-hidden":"true",size:24,style:sc(c,v)}),i.jsx("span",{className:"hit-keys","aria-hidden":"true",children:"方向键移动 · 回车确认"})]})}function ng({scene:c,point:u,expanded:f}){if(!u)return i.jsxs("div",{role:"status",className:"hit-result",children:[i.jsx("strong",{children:"试着点中任意一个加号"}),i.jsx("p",{children:"点过一次后，切换方案就能比较同一个落点。"})]});const o=a0(c,u,!1),m=a0(c,u,!0),v=f?m:o,T=v===-1?"未命中":`命中${v===0?"左":"右"}侧加号`,G=f?o:m;return i.jsxs("div",{role:"status",className:"hit-result",children:[i.jsx("strong",{className:v===-1?"hit-miss":"hit-success",children:T}),i.jsxs("p",{children:["同一落点在",f?"原始热区":"模拟热区",G===-1?"未命中":"可以命中","。"]}),i.jsxs("span",{className:"hit-position",children:["X ",u.x.toFixed(1),"   Y ",u.y.toFixed(1)]})]})}function lg({scene:c}){const u={x:c.crop.x+Sl.width/2,y:c.top+c.size/2},[f,o]=R.useState(u),[m,v]=R.useState(null),[T,G]=R.useState(!1),[k,_]=R.useState(!1),z=T?A0:c.size;function S(le){G(le),_(!0)}function M(){o(u),v(null),G(!1),_(!1)}return i.jsxs("div",{className:"hit-layout",children:[i.jsxs("div",{className:"hit-field",children:[i.jsx(eg,{scene:c,expanded:T,reveal:k,point:m,aim:f,onMove:le=>o(J=>Px(c,J,le)),onTap:le=>{v(le),_(!0)}}),i.jsxs("div",{className:"hit-actions",children:[i.jsxs("button",{type:"button",onClick:()=>_(!k),"aria-pressed":k,children:[k?i.jsx(f2,{size:16}):i.jsx(h2,{size:16}),k?"隐藏热区":"显示热区"]}),i.jsxs("button",{type:"button",onClick:M,children:[i.jsx(Ei,{size:15}),"重新挑战"]})]})]}),i.jsxs("div",{className:"hit-panel",children:[i.jsxs("div",{className:"hit-switch",role:"group","aria-label":"热区方案",children:[i.jsx("button",{type:"button","aria-pressed":!T,onClick:()=>S(!1),children:"原始实测"}),i.jsx("button",{type:"button","aria-pressed":T,onClick:()=>S(!0),children:"方案模拟"})]}),i.jsxs("div",{className:"hit-size",children:[i.jsxs("span",{children:[z," × ",z]})," px"]}),i.jsx("p",{children:T?"以加号中心向外扩展到项目及格线。":"Unity 实测可点击范围，短边低于 88 px 及格线。"}),i.jsx(ng,{scene:c,point:m,expanded:T})]})]})}function ag({initialScene:c="bag"}){const[u,f]=R.useState(c);return i.jsxs("div",{className:"game-demo",children:[i.jsxs("div",{className:"hit-top",children:[i.jsx("div",{className:"hit-tabs",role:"group","aria-label":"测试场景",children:Object.entries(l0).map(([o,m])=>i.jsx("button",{type:"button","aria-pressed":u===o,onClick:()=>f(o),children:m.name},o))}),i.jsx("span",{children:"原画布 1080 × 2340 px"})]}),i.jsx(lg,{scene:l0[u]},u)]})}const _0=[{title:"实机验收批次",date:"12.14",rows:cd.filter(c=>c.id!=="bag-a")},{title:"背包改稿复评",date:"12.15",rows:cd.filter(c=>c.id==="bag-a")}];function tg(c){return["127.0.0.1","localhost"].includes(c)?"http://127.0.0.1:8788/#uxr-p0":null}function ig({children:c=null}){const u=tg(window.location.hostname);return u?i.jsxs("a",{className:"ux-live",href:u,target:"_blank",rel:"noreferrer",children:["本机原版首页 ",i.jsx(Tt,{size:15,"aria-hidden":"true"})]}):c}function sg({batch:c,choose:u,replay:f}){return i.jsxs("aside",{className:"ux-batches",children:[i.jsx("h4",{children:"历史评审批次"}),_0.map(({title:o,date:m,rows:v},T)=>i.jsxs("button",{"aria-label":o,"aria-pressed":c===T,onClick:()=>u(T),children:[i.jsx("strong",{children:o}),i.jsxs("span",{children:[m," ",i.jsx("i",{})," ",v.length," 张"]})]},o)),i.jsxs("button",{className:"ux-go",onClick:f,children:[i.jsx(na,{size:14,fill:"currentColor"}),"回放批量送审"]}),i.jsx("p",{children:"回放已有记录，模拟审批只在本页生效。"})]})}function cg({row:c,step:u,decision:f,open:o}){const m=u!==2,v=m?["待识别","已识别"][u]:f||"待审批",T=["等待场景识别",c.detected,c.sceneLabel][u];return i.jsxs("button",{className:"ux-row",type:"button",onClick:o,disabled:m,"aria-label":m?c.title+" "+v:"查看评审 "+c.title,children:[i.jsxs("span",{className:"ux-thumb",children:[i.jsx("img",{src:Sn(c.image),alt:"",loading:"lazy"}),i.jsx("b",{children:c.title})]}),i.jsxs("span",{className:"ux-scene",children:[T,u===1&&i.jsxs("small",{children:["置信度 ",c.confidence,"%"]}),u===2&&c.detected!==c.sceneLabel&&i.jsx("small",{children:"分类有调整"})]}),i.jsxs("span",{className:"ux-score","data-grade":m?"":c.score>=85?"good":c.score>=70?"mid":"low",children:[m?"—":c.score,!m&&c.blocked&&i.jsx("small",{children:"P0"})]}),i.jsxs("span",{className:"ux-pending",children:[!m&&f&&i.jsx("small",{children:"模拟"}),v]}),i.jsx("span",{className:"ux-access",children:!m&&i.jsxs(i.Fragment,{children:[i.jsx("span",{children:"查看评审"}),i.jsx(n2,{size:15})]})})]})}function rg({batch:c,phase:u,update:f,p0:o,filter:m}){const v=c.rows.filter(T=>T.blocked).length;return i.jsxs("div",{className:"ux-batch-head",children:[i.jsxs("div",{children:[i.jsx("h4",{children:c.title}),u===0&&i.jsxs("p",{children:["已载入 ",c.rows.length," 张原始截图，下一步按场景分组。"]}),u===1&&i.jsxs("p",{children:["已识别 ",c.rows.length," 张，匹配同类范例后按各自的标准评测。"]}),u===2&&i.jsxs("p",{"aria-live":"polite",children:["已评测 ",c.rows.length," 张 · ",v," 张触发 P0"]})]}),u<2?i.jsxs("button",{className:"ux-go",onClick:()=>f(u+1),children:[i.jsx(M2,{size:16}),u===0?"自动识别场景":"并发评测"]}):v>0&&i.jsxs("div",{className:"ux-segment",role:"group","aria-label":"筛选评审结果",children:[i.jsx("button",{"aria-pressed":!o,onClick:()=>m(!1),children:"全部"}),i.jsx("button",{"aria-pressed":o,onClick:()=>m(!0),children:"只看 P0"})]})]})}function og({decisions:c,open:u,selection:f,setSelection:o}){const{batch:m,phase:v,p0:T}=f,G=_0[m],k=G.rows.filter(z=>!T||z.blocked);function _(z,S=2){o({batch:z,phase:S,p0:!1})}return i.jsxs("div",{className:"ux-board",role:"region","aria-label":"批量评审与审批看板",children:[i.jsx(sg,{batch:m,choose:_,replay:()=>_(0,0)}),i.jsxs("div",{className:"ux-list",children:[i.jsx(rg,{batch:G,phase:v,update:z=>_(m,z),p0:T,filter:z=>o({...f,p0:z})}),i.jsxs("div",{className:"ux-row ux-columns","aria-hidden":"true",children:[i.jsx("span",{children:"送审截图"}),i.jsx("span",{children:"识别场景"}),i.jsx("span",{children:"得分"}),i.jsx("span",{children:"人工复核"}),i.jsx("span",{})]}),i.jsx("div",{className:"ux-scroll",children:k.map(z=>i.jsx(cg,{row:z,step:v,decision:c[z.id],open:()=>u(z)},z.id))},[m,v,T].join("-")),v===2&&i.jsx("div",{className:"ux-explain",children:m===0?"P0 是优先核查项。查看评审，分辨界面问题和加载中的临时状态。":"改稿与原稿分属两次自动评测，评分不能代替玩家测试。"})]})]})}function dg({initialScene:c,back:u}){return i.jsxs("div",{className:"ux-target",children:[i.jsxs("button",{className:"ux-back",onClick:u,children:[i.jsx(aa,{size:16}),"返回评审"]}),i.jsx("h4",{children:"截图能看出按钮大小，实际能点到哪里？"}),i.jsx("p",{children:"我另用 Unity 测了 25 个界面的 215 个按钮。按项目规范，94 个达标，35 个及格，86 个不及格，其中 52 个集中在 5 类公共组件。点击加号后切换到「方案模拟」，可对比同一个落点。88 px 是项目及格线，扩大的热区尚未实装。"}),i.jsx(ag,{initialScene:c})]})}function ug(){const[c,u]=R.useState("board"),[f,o]=R.useState({batch:0,phase:2,p0:!1}),[m,v]=R.useState(null),[T,G]=R.useState({}),k=R.useRef(null);function _(S){u(S),k.current.focus({preventScroll:!0}),k.current.scrollIntoView({block:"start"})}function z(S){v(S),_("review")}return i.jsxs("div",{className:"ux-app",ref:k,tabIndex:-1,children:[i.jsxs("header",{className:"ux-nav",children:[i.jsxs("strong",{children:[i.jsx(Ai,{size:19}),"游戏 UX 评审工作台"]}),i.jsxs("div",{className:"ux-segment",role:"group","aria-label":"工作台页面",children:[i.jsxs("button",{"aria-pressed":c==="board",onClick:()=>_("board"),children:[i.jsx(Ti,{size:15}),"批量评审"]}),i.jsxs("button",{"aria-pressed":c==="rules",onClick:()=>_("rules"),children:[i.jsx(N2,{size:15}),"评分标准与范例"]})]}),i.jsx(ig,{})]}),c==="board"&&i.jsx(og,{decisions:T,open:z,selection:f,setSelection:o}),c==="rules"&&i.jsx(Kx,{}),c==="review"&&i.jsx($x,{row:m,decision:T[m.id],back:()=>_("board"),decide:S=>G(M=>({...M,[m.id]:S})),verify:()=>_("target")}),c==="target"&&i.jsx(dg,{initialScene:m.id,back:()=>_("review")})]})}function fg(){return i.jsxs("span",{className:"ux-art","aria-hidden":"true",children:[i.jsxs("span",{className:"ux-art-bar",children:[i.jsx(Ai,{}),"游戏 UX 评审工作台 ",i.jsxs("b",{children:[i.jsx(Ti,{}),"批量评审"]})]}),i.jsxs("span",{className:"ux-art-head",children:["实机验收批次 ",i.jsxs("span",{children:["13 张已评测 ",i.jsx("i",{})," 3 张触发 P0"]})]}),i.jsx("span",{className:"ux-art-grid",children:cd.slice(0,5).map(c=>i.jsxs("span",{children:[i.jsx("img",{src:Sn(c.image),loading:"lazy",draggable:"false",alt:""}),i.jsxs("span",{children:[c.title,i.jsx("b",{"data-color":c.score>=85?"green":c.score>=70?"gold":"red",children:c.score})]})]},c.id))})]})}const pg={10:"赚钱的第一性原理，就是不干活","01":"缺乏正直品格的人，一定不能提拔为管理者","02":"真正厉害的管理者，从不压制有棱角的人","03":"你越往上走，承载的人和事就越多","04":"合伙能走到最后，靠的是什么","05":"公司最大的内耗，就是过度管理","06":"成为老板的左膀右臂，必须闯过这四关","07":"为什么大多数员工都对绩效考评很反感","08":"执行力不是一种能力，而是一种态度","09":"能赚到大钱的人，都掌握了八个第一性原理"},bt={title:"如果你35岁后想改行，还在问工资高不高",excerpt:"如果你35岁后想改行，还在问工资高不高，工作稳不稳，那你的结局大概率不会比现在更好。很多人以为改行就是换个公司，换个行业。但真正决定你下半生高度的，不是职位头衔。而是你是否选对了一条能持续积累、具备复利效应、越做越值钱的方向。很多人到了这个年纪，焦虑感会突然变得很强。工作做了十几年，却发现自己随时可以被替代。",score:83,grade:"合格放行",criteria:[{name:"观点价值与体系准确度",score:16,max:20,comment:"观点清晰实用，聚焦35岁后改行应选择积累型路径而非仅换环境，与赋能理念兼容。提供了方向性洞察（如复利效应、专业壁垒），但机制解释和适用边界（如具体行业、技能类型、如何验证‘越做越值钱’）展开有限，深度有待加强。"},{name:"开场钩子与口播感",score:26,max:30,comment:"开场精准喊中35岁人群对改行的核心焦虑（工资、稳定），痛点明确。口语利落，节奏感强，保持了持续的吸引力。但表达张力更多体现在对比和结论陈述，在信息推进和场景展开的鲜明度上可进一步提升。"},{name:"逻辑结构与说服力",score:20,max:25,comment:"结构清楚，从问题现象、心理分析到解决方案递进清晰。提出了从消耗型到积累型路径的核心转变，并给出了三个自问问题作为可执行路径。但动作设计、验证反馈或更细致的场景论证（如如何具体识别积累型方向、初期过渡步骤）可进一步深化以增强说服密度。"},{name:"老师口吻与视角",score:12,max:15,comment:"口吻自然、成熟、克制，以资深管理者视角提供建议，没有攻击或冒犯。引导观众思考新的选择（积累 vs. 消耗），具有一定的启发感。但赋能层次和温和引导的深度（如更多展开‘看见新的理解空间’而非直接给出结论）可进一步加强。"},{name:"中英表达准确度",score:9,max:10,comment:"表达纯净，语义清晰，中英意译无障碍。未发现错别字或明显语病。文中使用了‘改行’等现代易懂词，属于绿色放行范围，不构成表达负担。整体流畅度高，仅有个别句子稍长，但不影响理解。"}],edits:["原文：‘有些工作看起来很稳定，但做10年能力几乎没有增长。’ → 可微调为：‘有些岗位看似稳定，但若十年间技能与认知没有实质性提升，其长期风险反而更高。’以增强对比与具体性。","原文：‘真正有效的改行，是从消耗型路径，走向积累型路径。’ → 可补充一个简短场景例证：‘例如，从重复性的行政岗转向需要持续解决复杂问题的技术顾问角色，后者每完成一个项目都在深化你的专业网络与解决方案库。’"]},Ni={title:"管理团队，先分清冲突",instruction:"仅把最后一句行动建议改得更具体：让管理者下次冲突发生时，先判断是目标、分工还是人际问题，再选择处理方式。保留其余段落、标题和本人向观众说话的视角，不新增案例或尾帧。",original:"用错方法，团队只会表面服从，地下对抗。别急着当和事佬，先判断，再处理。",updated:"用错方法，团队只会表面服从，地下对抗。下次冲突发生时，先别急着当和事佬，先判断这是目标问题、分工问题，还是人际问题，再选择对应的处理方式。",change:"只把结尾行动建议改得更具体，明确要求管理者先判断冲突属于目标、分工还是人际问题，再选择对应处理方式；其余内容、标题和视角均保留。"},la=[{id:"02-A-S2",score:65,reason:"标题照搬原题",original:{title:"真正厉害的管理者，从不压制有棱角的人",copy:"想留住敢说话的人，又怕团队乱套？真正厉害的管理者，不是把所有人的棱角磨平，也不是放任“刺头”随意冲撞，而是既给异议空间，又守住协作边界。"},revision:{title:"下属拍桌子，先别急着收服他",copy:"新品立项会上，你的骨干突然拍桌子：“这功能硬上，客户一定骂！”你脸一热，想当场把他压下去。先停住。你要分清，他到底是在闹情绪，还是看见了你没看见的坑。"}},{id:"03-A-S4",score:65,reason:"专业术语(中正开放觉察连接抱持)、空泛假设起手",original:{title:"项目出事时，最见一个人的层级",copy:"假设一个核心项目出了纰漏。"},revision:{title:"核心供应商断供，老板先稳住谁",copy:"假设两家制造企业，同一天晚上接到核心供应商断供通知。"}},{id:"09-B-S1",score:60,reason:"抽象词串烧",original:{title:"赚大钱的人，都在守这八项基本功",copy:"如果你以为赚大钱靠的是胆子大、风口快，那很可能忙了很多年，还在原地打转。"},revision:{title:"营收翻倍账上更紧？别被规模骗了",copy:"你盯着直播大屏，GMV一路冲，团队鼓掌；下播财务把退货、坑位费、主播佣金和账期一算，这一场又在亏钱。"}},{id:"01-A-S2",score:65,reason:"专业术语(卓越元素解码)",original:{title:"提拔前，先验这三处，比听承诺更靠谱",copy:"提拔一个人，别只听他话说得多漂亮。你真正要看的，是他在没人补位、利益受损、项目出错时，到底怎么做。"},revision:{title:"别靠敬酒选干部，提拔前过三关",copy:"季度晋升评审会上，候选人把胸脯拍得很响，敬酒时句句表忠心。你当场觉得稳了，半年后却发现他抢下属大单、瞒供应商返点，团队骨干挨个离职。"}},{id:"06-A-S2",score:60,reason:"专业术语(三个位置)",original:{title:"想成为老板的左膀右臂，先闯过这四道关",copy:"想成为老板的左膀右臂，别急着表忠心，先学会在三个位置上看同一件事。"},revision:{title:"想当二把手，光加班不够，先闯这三关",copy:"老板海外参展前一晚，大客户突然压价：“再降八个点，不然换供应商。”你如果只在群里回一句“收到，我再去谈”，这还不叫左膀右臂，顶多算个高级传声筒。"}},{id:"08-A-S1",score:65,reason:"专业术语(神经逻辑层次)",original:{title:"执行力差，先别只骂态度",copy:"别再把执行差，都骂成态度问题。"},revision:{title:"季度目标会后，别只等一句收到",copy:"季度目标会一散，干部群里只剩一句“收到”。"}},{id:"04-B-S4",score:65,reason:"空泛假设起手",original:{title:"合伙能走下去，往往是先谈规则，再讲感情",copy:"假设两个好朋友，各自和人合伙开店。"},revision:{title:"合伙人吵架，最怕当着团队拆台",copy:"假设两家做跨境家居的贸易公司，都卡在旺季备货：海外大客户催交期，柜价每天波动，多备三柜压现金流，少备两柜可能断货。"}},{id:"05-B-S4",score:65,reason:"空泛假设起手",original:{title:"把七份周报停掉后，项目反而提前交付",copy:"假设有个主管，以前要求团队交七份周报：今天做了什么、明天做什么、风险谁负责、每一步先找谁确认。他以为这样能控风险，结果大家忙着补表、改格式，真问题反而没人敢说。"},revision:{title:"旺季爆单，盯考勤的团队先输了",copy:"假设两家同规模跨境消费品牌，同赶旺季大促。"}},{id:"09-A-S1",score:60,reason:"专业术语(梦想家/实干家/批评家)",original:{title:"赚大钱，先过这八道现实考题",copy:"你赚不到大钱，往往不是不够努力， 而是把“我觉得好”，当成了客户愿意买。"},revision:{title:"三个新项目都舍不得放？先算透这一单",copy:"你同时盯三个新项目，方案改到半夜，哪个都像下一条增长曲线。"}},{id:"02-A-S4",score:60,reason:"外国寓言(书里有位成功企业家)",original:{title:"能容下棱角，才配带好团队",copy:"书里有位成功企业家，曾把孩子的不同意见，全看成叛逆对抗。"},revision:{title:"被副总当众质疑后，两个老板的分水岭",copy:"你试想，两家制造企业开年度大客户报价会。销售副总当众说：“这个价格再降两个点，毛利扛不住，交付还会埋雷。”"}},{id:"03-A-S1",score:60,reason:"专业术语(CRASH/COACH)",original:{title:"别再硬扛了，那不是承载",copy:"升管理后，天天救火，什么事都自己兜，还越来越忍不住发脾气？"},revision:{title:"凌晨两点等你拍板，慌也得先站稳",copy:"凌晨两点，会议室灯还亮着。海外大客户临时砍单，销售总监盯着你，供应链负责人在等复工指令，几位副总都等你拍板。"}},{id:"02-B-S2",score:65,reason:"标题照搬原题",original:{title:"真正厉害的管理者，从不压制有棱角的人",copy:"想留住敢说真话的员工，又怕他不守规矩，带坏团队风气？"},revision:{title:"会上总唱反调的刺头，先别急着磨平",copy:"你团队里有没有这种人：说话冲、脾气硬，开会当众顶你，业绩还偏偏很硬。压他吧，怕骨干寒心走人；由着他吧，又怕搅乱整个团队的风气。"}},{id:"03-B-S4",score:65,reason:"空泛假设起手",original:{title:"职位越高，越要能稳住局面",copy:"假设两个主管，同时遇到项目延期。"},revision:{title:"大客户砍半订单，才见老板的承载",copy:"假设两家做工业零部件的公司，同时接到核心采购商通知：下半年订单砍掉一半。"}},{id:"04-A-S4",score:60,reason:"专业术语(小我位置)、空泛假设起手",original:{title:"合伙走到最后，靠的不是义气",copy:"假设两个合伙人，突然接到一个大亏单。"},revision:{title:"旺季断货时，最见合伙人成色",copy:"假设两家制造企业，都在旺季碰上核心供应商断货，大客户交期眼看要延误。"}},{id:"05-A-S4",score:60,reason:"专业术语(愿意归属的场域)、外国寓言(无条件之鱼/海豚)",original:{title:"真正养出主动性的团队，靠的不是盯人",copy:"你看过海豚学创新吗？"},revision:{title:"大促原料断了，差距藏在审批里",copy:"大促前一周，核心原料突然延误。你试想两家规模相近的消费品牌公司。"}},{id:"02-B-S4",score:65,reason:"空泛假设起手",original:{title:"真正厉害的管理者，都容得下有棱角的人",copy:"假设一家公司有两个主管。"},revision:{title:"大客户谈判桌上，老板别急着压下反对声",copy:"假设两家跨境贸易公司，都在谈一笔三千万的海外年度大单。客户要求四十五天交货，供应链负责人当场提醒：“这个交期赶上旺季舱位，硬接大概率赔违约金。”"}},{id:"06-A-S4",score:65,reason:"外国寓言(六个石匠/敲石头)",original:{title:"同样是敲石头，差别在哪里？",copy:"有个六个石匠的故事：同样在敲石头，有人说自己只是在打发时间，有人说在敲石头、练手艺，有人说在养家，也有人说，自己正在建造一座大教堂。"},revision:{title:"同样是总监，老板凭啥带他见董事？",copy:"假设一家年营收数亿的公司，核心副总突然离职。一个销售总监只把待办清单发群里：A客户谁跟，报价谁审，周会谁主持。他天天加班盯执行，团队却遇事就问：“这个你定了吗？”"}},{id:"06-B-S1",score:65,reason:"画面/痛点偏弱",original:{title:"天天加班还不被认可？先别只顾接任务",copy:"为什么你天天加班，老板还说你不够得力？"},revision:{title:"老板说“这事你定”，你别先问怎么办",copy:"老板一句“这事你定”，你连问三个“怎么办”，基本就出局了。"}},{id:"08-A-S2",score:65,reason:"专业术语(元层/宏层)",original:{title:"团队执行卡壳，先别催人，按这三层排查",copy:"团队一卡壳，你就催“执行力”？先停一下。"},revision:{title:"别再催进度了，三问让干部自己担当",copy:"你在管理会上追问进度，干部低头记；转身延期，他又说一句“我尽力了”。你越催，他越等；你把办法讲完，他就只负责点头。执行态度不能靠喊，要落在三个关口。"}},{id:"08-A-S4",score:60,reason:"空泛假设起手",original:{title:"同样一件事，为什么有人只交差，有人主动补位？",copy:"假设你安排同一场客户拜访。"},revision:{title:"丢单后的第一反应，藏着提拔人选",copy:"假设一家年营收几亿的制造企业，合作五年的大客户突然没续约。两个销售总监回到会议室，反应完全两样。"}},{id:"09-A-S2",score:60,reason:"专业术语(梦想家/实干家/批评家)",original:{title:"别把经营原理贴墙上：三步跑通八件事",copy:"别再把经营原理贴墙上了。三拍，把想法跑成现金流。"},revision:{title:"团队喊增长，老板先算清这三笔账",copy:"团队天天喊增长，你连先验证哪件事都说不清？"}},{id:"09-A-S4",score:60,reason:"专业术语(梦想家/实干家/批评家)、抽象词串烧",original:{title:"同样开一家店，为什么三年后差别这么大？",copy:"同样开一家店，为什么有人三年开出十店，有人三年后关门？"},revision:{title:"旺季备货：有人赚一年，有人压一仓",copy:"你试想两家同规模的跨境贸易公司，旺季前开复盘会。"}},{id:"09-B-S4",score:65,reason:"抽象词串烧、空泛假设起手",original:{title:"小老板翻身，先看懂这八个细节",copy:"假设街边有一家小吃店，客人越来越少。老板天天站在门口抱怨：“地段不差，为什么就是没人流量？”"},revision:{title:"旺季备货，开会第一问见水平",copy:"假设两家做跨境家居的公司，同时盯上旺季。"}},{id:"10-A-S1",score:65,reason:"专业术语(学习层次)",original:{title:"你以为的赚钱，可能只是在按份出售自己",copy:"你每天忙到十点，账户却只奖励你的辛苦钱？"},revision:{title:"年销两亿，老板还在亲自陪标？",copy:"你早上飞外地陪标，下午跟供应商砍价，晚上三个大区经理还排着队等你拍板。"}},{id:"10-A-S4",score:65,reason:"外国寓言(沃尔特·迪士尼)",original:{title:"真正会赚钱的人，早就不只是埋头干活了",copy:"沃尔特·迪士尼真正厉害的，或许不是比动画师更会画画。"},revision:{title:"旺季天天催工厂的老板，可能在亏钱",copy:"假设两家消费品牌，同时赶旺季备货。"}},{id:"10-B-S1",score:60,reason:"抽象词串烧",original:{title:"别误解“不干活”：普通人想躺赚，高手在设计收入",copy:"你以为赚钱的第一性原理，是不干活？"},revision:{title:"老板天天替销售讲单，毛利迟早被吃掉",copy:"你刚开完早会，又抱着电脑冲进会议室，替销售总监给客户讲POC。"}}],hg={S1:"单点短稿",S2:"三招拆解",S4:"故事切片"},mg=Object.entries(pg).filter(([c])=>la.some(u=>u.id.startsWith(c+"-")));function vg(c){const[,u,f]=c.id.split("-");return"模式 "+u+" · "+hg[f]}function xg({sample:c,select:u,loaded:f,setLoaded:o,score:m,photo:v}){const T=c.id.slice(0,2),G=la.filter(_=>_.id.startsWith(T+"-"));function k(_){u(la.find(z=>z.id.startsWith(_+"-"))),o(!1)}return i.jsxs("div",{className:"ip-desk",children:[i.jsxs("section",{className:"ip-form",children:[i.jsx("h4",{children:"为抖音准备口播"}),i.jsx("div",{className:"ip-fields",children:i.jsxs("label",{children:["文案主题",i.jsx("select",{"aria-label":"文案主题",value:T,onChange:_=>k(_.target.value),children:mg.map(([_,z])=>i.jsx("option",{value:_,children:z},_))})]})}),i.jsxs("dl",{className:"ip-settings",children:[i.jsxs("div",{children:[i.jsx("dt",{children:"视频类型"}),i.jsx("dd",{children:"流量视频 · 120 秒以内"})]}),i.jsxs("div",{children:[i.jsx("dt",{children:"生成方式"}),i.jsx("dd",{children:"根据主题创作"})]}),i.jsxs("div",{children:[i.jsx("dt",{children:"取材范围"}),i.jsx("dd",{children:"迪尔茨知识库与短口播范例"})]})]}),i.jsxs("button",{className:"ip-primary",onClick:()=>o(!0),children:[i.jsx(Ai,{size:16}),"回放生成"]}),i.jsx("p",{className:"ip-muted",children:"回放 26 组留档样稿，涉及首批 10 个话题中的 9 个。"})]}),f?i.jsxs("section",{className:"ip-paper","aria-label":"口播生成结果",children:[i.jsxs("div",{className:"ip-between",children:[i.jsx("b",{children:"口播开场"}),i.jsx("span",{className:"ip-meta",children:"V3.2.2 · 自检通过"})]}),i.jsx("div",{className:"ip-pills",role:"group","aria-label":"选稿",children:G.map(_=>i.jsx("button",{"aria-pressed":_===c,onClick:()=>u(_),children:vg(_)},_.id))}),i.jsx("h4",{children:c.original.title}),i.jsx("p",{children:c.original.copy}),i.jsx("div",{className:"ip-actions",children:i.jsxs("button",{className:"ip-primary",onClick:m,children:["送入评分",i.jsx(Nl,{size:15})]})})]}):i.jsxs("section",{className:"ip-paper ip-brief",children:[i.jsx("h4",{children:"从实际工作台开始"}),v,i.jsx("p",{className:"ip-muted",children:"运营按主题起稿，选中一版后送去评分。点图可查看带操作标注的原型。"})]})]})}function gg(){return i.jsxs("section",{className:"ip-proof","aria-label":"Dify 评分结果",children:[i.jsxs("div",{className:"ip-summary",children:[i.jsxs("div",{className:"ip-grade",children:[i.jsx("strong",{children:bt.score}),i.jsx("span",{children:" / 100"}),i.jsx("small",{children:bt.grade})]}),i.jsxs("div",{children:[i.jsx("p",{className:"ip-meta",children:"V1.1 · 模式 B · 独立验收样例"}),i.jsx("h4",{children:bt.title}),i.jsx("p",{children:bt.excerpt})]})]}),bt.criteria.map(({name:c,score:u,max:f,comment:o})=>i.jsxs("details",{children:[i.jsxs("summary",{children:[i.jsx("b",{children:c}),i.jsxs("span",{children:[u," / ",f]})]}),i.jsx("p",{children:o})]},c)),i.jsxs("details",{children:[i.jsx("summary",{children:i.jsx("b",{children:"可执行的修改建议"})}),i.jsx("ul",{children:bt.edits.map(c=>i.jsx("li",{children:c},c))})]})]})}function yg({sample:c,view:u,setView:f,compare:o,revise:m}){return i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"ip-pills",role:"group","aria-label":"评分记录",children:[i.jsx("button",{"aria-pressed":u==="human",onClick:()=>f("human"),children:"人工复核"}),i.jsx("button",{"aria-pressed":u==="workflow",onClick:()=>f("workflow"),children:"Dify 评分实录"})]}),u==="workflow"?i.jsx(gg,{}):i.jsx("section",{className:"ip-proof","aria-label":"人工复核记录",children:i.jsxs("div",{className:"ip-summary",children:[i.jsxs("div",{className:"ip-grade",children:[i.jsx("strong",{children:c.score}),i.jsx("span",{children:" / 100"}),i.jsx("small",{children:"低于 70 分"})]}),i.jsxs("div",{children:[i.jsx("p",{className:"ip-meta",children:"V3.2.2 原稿 · 人工评分"}),i.jsx("h4",{children:c.original.title}),i.jsx("p",{children:c.original.copy}),i.jsx("b",{children:"复核发现"}),i.jsx("p",{children:c.reason})]})]})}),i.jsxs("div",{className:"ip-actions",children:[u==="human"&&i.jsxs("button",{className:"ip-primary",onClick:o,children:["看同题改稿",i.jsx(Nl,{size:15})]}),i.jsx("button",{className:"ip-secondary",onClick:m,children:"查看极速改稿实录"})]})]})}function bg({sample:c,revise:u}){return i.jsxs("section",{"aria-label":"同题改稿对照",children:[i.jsxs("div",{className:"ip-pair",children:[i.jsxs("article",{className:"ip-paper",children:[i.jsxs("p",{className:"ip-meta",children:["V3.2.2 · 原稿 · 人工 ",c.score," 分"]}),i.jsx("h4",{children:c.original.title}),i.jsx("p",{children:c.original.copy})]}),i.jsxs("article",{className:"ip-paper",children:[i.jsx("p",{className:"ip-meta",children:"V3.4.2 · 同题重跑"}),i.jsx("h4",{children:c.revision.title}),i.jsx("p",{children:c.revision.copy}),i.jsx("b",{className:"ip-meta",children:"待人工复评"})]})]}),i.jsxs("p",{className:"ip-muted",children:["原稿问题为",c.reason,"。两版均节选标题与开场。"]}),i.jsx("div",{className:"ip-actions",children:i.jsx("button",{className:"ip-secondary",onClick:u,children:"查看极速改稿实录"})})]})}function jg(){const[c,u]=R.useState(!1);return i.jsxs("section",{className:"ip-proof",children:[i.jsx("h4",{children:Ni.title}),i.jsx("p",{className:"ip-muted",children:"这份独立验收记录检验一次只改结尾的指令。回放后可核对原文、改后结尾和修改摘要。"}),i.jsx("div",{className:"ip-fields",children:i.jsxs("label",{children:["修改指令",i.jsx("textarea",{"aria-label":"修改指令",rows:3,value:Ni.instruction,readOnly:!0})]})}),i.jsxs("div",{className:"ip-pair",children:[i.jsxs("div",{className:"ip-paper",children:[i.jsx("b",{children:"原稿结尾"}),i.jsx("p",{children:Ni.original})]}),c&&i.jsxs("div",{className:"ip-paper","aria-label":"极速改稿结果",children:[i.jsx("b",{children:"改后结尾"}),i.jsx("p",{children:Ni.updated}),i.jsx("b",{children:"修改摘要"}),i.jsx("p",{children:Ni.change})]})]}),i.jsx("div",{className:"ip-actions",children:c?i.jsxs("button",{className:"ip-secondary",onClick:()=>u(!1),children:[i.jsx(Ei,{size:15}),"恢复原稿"]}):i.jsxs("button",{className:"ip-primary",onClick:()=>u(!0),children:[i.jsx(Ai,{size:15}),"回放极速改稿"]})})]})}function Sg({letter:c,draft:u,picked:f,onVote:o,result:m}){const v=R.useId();return i.jsxs("button",{className:"ip-draft",type:"button","aria-label":`选 ${c} 稿`,"aria-describedby":v,"aria-pressed":f,disabled:!!m,onClick:o,children:[i.jsxs("span",{className:"ip-draft-top",children:[i.jsx("b",{children:c}),i.jsx("span",{children:m}),f&&i.jsx(od,{size:20,"aria-hidden":!0}),!m&&i.jsx(Tt,{size:20,"aria-hidden":!0})]}),i.jsxs("span",{className:"ip-draft-content",id:v,children:[i.jsx("strong",{children:u.title}),i.jsx("span",{children:u.copy})]})]})}function Ng({sample:c}){const[u]=R.useState(()=>Math.random()<.5),[f,o]=R.useState("");return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"ip-pair",children:["A","B"].map(m=>{const v=m==="A"===u,T=v?`原稿 · 人工 ${c.score} 分`:"改稿 · 待人工复评";return i.jsx(Sg,{letter:m,draft:v?c.original:c.revision,picked:f===m,result:f&&T,onVote:()=>o(m)},m)})}),i.jsx("div",{className:"ip-result",role:"status",children:f?i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"ip-between",children:[i.jsxs("strong",{children:["你选了 ",f," 稿"]}),i.jsx("span",{className:"ip-meta",children:c.id})]}),i.jsxs("p",{children:["原稿问题为",c.reason,"。",Tg[c.id]]}),i.jsx("small",{children:"V3.2.2 原稿与 V3.4.2 改稿均通过程序自检。人工评分针对原稿全文。"})]}):i.jsx("small",{children:"点击一版标题和开场白，揭晓原稿问题与修改依据。"})})]})}function wg(){const[c,u]=R.useState(0),f=la[c];return i.jsxs("section",{"aria-label":"同题盲选",children:[i.jsxs("div",{className:"ip-between ip-heading",children:[i.jsx("h4",{children:"哪一版让你想继续看？"}),i.jsxs("button",{className:"ip-next",type:"button",onClick:()=>u((c+1)%la.length),children:[i.jsx(C2,{size:14,"aria-hidden":!0})," 换一组"]})]}),i.jsxs("div",{className:"ip-context",children:["迪尔茨 · 同题改稿 ",i.jsxs("span",{className:"ip-meta",children:[c+1," / ",la.length]})]}),i.jsx(Ng,{sample:f},f.id)]})}const Tg={"01-A-S2":"把“正直”放进晋升评审会，用一次错误提拔的代价引出判断标准。","02-A-S2":"把管理原则放到新品立项会上，用下属拍桌子时的那句反对意见开场。","02-A-S4":"把亲子故事换成报价会，副总的一句质疑同时牵出毛利和交付风险。","02-B-S2":"把抽象的“有棱角”写成会当众顶撞、业绩却很硬的团队骨干。","02-B-S4":"给选择加上订单金额和交付期限，让供应链同事说出反对的理由。","03-A-S1":"提供具体时间和突发订单变化，让观众先看到谁在等老板拍板。","03-A-S4":"把项目出错细化为供应商断供，两家公司在同一时间遇到同一个难题。","03-B-S4":"给经营压力补上幅度和期限，把“承载”落到下半年砍单一半的处境里。","04-A-S4":"用旺季断货和交期压力，说明合伙人面临的共同选择。","04-B-S4":"把冲突放进备货会，明确库存与现金流的取舍。","05-A-S4":"把动物寓言换成大促前一周的原料延误，让审批速度成为故事线索。","05-B-S4":"把周报问题放进旺季大促，追问管理动作怎样影响交货。","06-A-S2":"让大客户当场提出降价要求，具体展示副手如何接手谈判。","06-A-S4":"把石匠故事换成核心副总离职，让观众看到岗位交接的风险。","06-B-S1":"用老板与下属的一问一答，点出被授权之后的第一反应。","08-A-S1":"用目标会后群里的一句“收到”，呈现执行落差。","08-A-S2":"把催进度和项目延期并置，呈现管理者与下属如何相互等待。","08-A-S4":"把客户拜访换成老客户突然停止续约，给两个总监同一场考验。","09-A-S1":"用三个项目争夺资源的困境，引出如何判断优先级。","09-A-S2":"用“先验证哪件事”的追问，引导管理者把增长目标落到行动。","09-A-S4":"让两家同等规模的公司面对同一备货决策，比较判断依据。","09-B-S1":"把直播间的成交额和财务账单放在一起，让观众看到利润差在哪。","09-B-S4":"把开会时的第一个问题具体化，联系跨境家居企业的旺季备货。","10-A-S1":"把“忙”换成陪标、砍价、逐一拍板的日程。","10-A-S4":"让两家消费品牌同时备货，用经营结果观察老板如何分配时间。","10-B-S1":"用老板亲自替销售总监讲方案的动作，带出分工问题。"},nd=[{code:"S1",title:"单点短稿",count:106,note:"开头直接点名观众和痛点，正文只讲一个判断，最后给一句能记住或马上能用的话。"},{code:"S2",title:"三招拆解",count:36,note:"先指出团队常用办法为什么失效，再按三步解释做法。每一步给出一个具体场景或可以说出口的话。"},{code:"S3",title:"体系长稿",count:28,note:"由经营或成长问题切入，逐层解释模型，用完整案例说明怎样运用，最后落到行动或课程承接。"},{code:"S4",title:"故事切片",count:2,note:"从原声故事的冲突切入，让具体情境带出一个发现，再用老师的判断为故事收束。"}];function Eg(){const[c,u]=R.useState(nd[0]),f=nd.reduce((o,m)=>o+m.count,0);return i.jsxs("section",{className:"ip-proof","aria-label":"172 篇历史运营稿分类",children:[i.jsx("h4",{children:"172 篇历史运营稿里的四种写法"}),i.jsx("p",{children:"先从高赞稿拆开场、正文和收束，再把历史运营稿按结构校准。生成时，运营可指定一种结构，也可以让同一主题试出多种写法。"}),i.jsx("div",{className:"ip-patterns",role:"group","aria-label":"按篇章结构查看",children:nd.map(o=>i.jsxs("button",{"aria-label":o.code+" "+o.title,"aria-pressed":c===o,onClick:()=>u(o),children:[i.jsxs("span",{children:[o.code," · ",o.title]}),i.jsxs("b",{children:[o.count," 篇"]}),i.jsx("progress",{"aria-hidden":"true",value:o.count,max:f})]},o.code))}),i.jsx("p",{className:"ip-notice","aria-live":"polite",children:c.note})]})}function Ag({open:c}){const[u,f]=R.useState(""),o=u.trim().toLowerCase(),m=la.filter(v=>[v.id,v.original.title,v.revision.title,v.reason].join(" ").toLowerCase().includes(o));return i.jsxs("section",{className:"ip-proof",children:[i.jsxs("div",{className:"ip-between",children:[i.jsx("h4",{children:"留档的同题改稿"}),i.jsxs("span",{className:"ip-meta",children:[m.length," 组"]})]}),i.jsx("div",{className:"ip-fields",children:i.jsxs("label",{children:["按标题、问题或编号筛选",i.jsx("input",{type:"search",value:u,placeholder:"例如 标题 / 02-A-S2",onChange:v=>f(v.target.value)})]})}),i.jsxs("div",{className:"ip-saved","aria-label":"改稿记录",children:[m.map(v=>i.jsxs("button",{onClick:()=>c(v),children:[i.jsxs("span",{children:[i.jsx("b",{children:v.revision.title}),i.jsxs("small",{children:[v.id," · 原稿人工 ",v.score," 分"]})]}),i.jsx(Tt,{size:17,"aria-hidden":"true"})]},v.id)),!m.length&&i.jsx("p",{role:"status",children:"没有匹配的记录，试试其他标题或编号。"})]})]})}function zg({open:c}){const[u,f]=R.useState(0);return i.jsxs(i.Fragment,{children:[i.jsx("div",{className:"ip-pills",role:"group","aria-label":"稿库内容",children:["改稿记录","历史稿结构","改稿盲选"].map((o,m)=>i.jsx("button",{"aria-pressed":u===m,onClick:()=>f(m),children:o},o))}),u===0&&i.jsx(Ag,{open:c}),u===1&&i.jsx(Eg,{}),u===2&&i.jsx(wg,{})]})}const i0={meeting:{title:"先跟后带",cues:[{time:"00:00:00,000 --> 00:00:02,800",zh:"先听听，他卡在哪里。",en:"First, listen to what's holding them back."},{time:"00:00:02,800 --> 00:00:05,600",zh:"再一起找到可行的第一步。",en:"Then find a first step you can take together."}]},conversation:{title:"深度聊天让感情走到最后",cues:[{time:"00:00:00,000 --> 00:00:02,520",zh:"真正能走到最后的感情",en:"relationships that truly go the distance"},{time:"00:00:02,520 --> 00:00:05,190",zh:"都离不开深度聊天",en:"all depend on deep conversation"}]},open:{title:"敞开自己把爱给出去",cues:[{time:"00:00:00,000 --> 00:00:01,320",zh:"最安全的活法",en:"the safest way to live"},{time:"00:00:01,320 --> 00:00:03,600",zh:"就是向世界全然地敞开自己",en:"is to open yourself fully to the world"}]}};function _g(c){const f="\uFEFF"+["en","zh"].flatMap((o,m)=>c.map((v,T)=>[m*c.length+T+1,v.time,v[o].trim()].join(`\r
`))).join(`\r
\r
`)+`\r
`;return"data:application/x-subrip;charset=utf-8,"+encodeURIComponent(f)}function kg({cue:c,index:u,onEdit:f}){const o=Array.from(c.zh).length,m=Array.from(c.en).length;return i.jsxs("div",{children:[i.jsxs("div",{className:"ip-between",children:[i.jsx("span",{className:"ip-meta",children:c.time.replace(" --> "," – ")}),i.jsxs("span",{className:"ip-muted",children:["中 ",o,"/16 · 英 ",m,"/42"]})]}),i.jsx("textarea",{"aria-label":`第 ${u+1} 条中文字幕`,lang:"zh",rows:2,maxLength:80,value:c.zh,onChange:v=>f("zh",v.target.value)}),i.jsx("textarea",{"aria-label":`第 ${u+1} 条英文字幕`,lang:"en",rows:2,maxLength:140,value:c.en,onChange:v=>f("en",v.target.value)}),o>16&&i.jsx("p",{className:"ip-notice",children:"中文超过 16 个字符，竖屏可能换行。"}),m>42&&i.jsx("p",{className:"ip-notice",children:"英文超过 42 个字符，竖屏可能换行。"})]})}function Cg({tracks:c}){const[u,f]=R.useState(c[0]),[o,m]=R.useState({}),v=i0[u],T=o[u]??v.cues,G=T.every(_=>_.zh.trim()&&_.en.trim());function k(_,z,S){const M=S.replace(/[\r\n\u2028\u2029]+/g," ").replace(/[\uD800-\uDFFF]/gu,"�"),le=T.map((J,Ee)=>Ee===_?{...J,[z]:M}:J);m({...o,[u]:le})}return i.jsxs("div",{className:"ip-subtitles",children:[i.jsx("p",{className:"ip-muted",children:"工作台用英文音视频和中英定稿，按原声逐句对齐。这里从人工审校开始，改好译文后下载文件，交给剪辑师导入剪映。"}),i.jsxs("div",{className:"ip-fields",children:[c.length===1?i.jsxs("strong",{children:["《",v.title,"》· 教程节选"]}):i.jsxs("label",{children:["字幕素材",i.jsx("select",{"aria-label":"字幕素材",value:u,onChange:_=>f(_.target.value),children:c.map(_=>i.jsx("option",{value:_,children:i0[_].title},_))})]}),i.jsx("span",{className:"ip-muted",children:"前两句节选 · 时间码已锁定"})]}),i.jsx("div",{className:"ip-cues",children:T.map((_,z)=>i.jsx(kg,{cue:_,index:z,onEdit:(S,M)=>k(z,S,M)},_.time))}),i.jsxs("div",{className:"ip-actions",children:[G?i.jsxs("a",{className:"ip-primary",href:_g(T),download:v.title+"-剪映双轨节选.srt",children:[i.jsx(dd,{size:16,"aria-hidden":!0})," 下载剪映双轨 SRT"]}):i.jsx("p",{role:"status",className:"ip-notice",children:"请补全每条字幕的中英文内容后再下载。"}),o[u]&&i.jsxs("button",{type:"button",onClick:()=>m({...o,[u]:null}),children:[i.jsx(Ei,{size:14,"aria-hidden":!0})," 恢复原文"]})]})]})}function Og({teacher:c}){return i.jsx(Cg,{tracks:c==="吉利根"?["conversation","open"]:["meeting"]},c)}const ld=[{id:"generate",name:"文案生成",Icon:d0,shot:0},{id:"score",name:"文案评分",Icon:U2,shot:6},{id:"library",name:"成稿与范例",Icon:u0,shot:8},{id:"subtitles",name:"剪辑制作",Icon:Jv,shot:10}];function ad({index:c,inline:u=!1}){const[f,o]=R.useState(!1),m=c===0?"文案生成原型":wi[c].title;return i.jsxs(i.Fragment,{children:[i.jsxs("button",{className:u?"ip-screenshot":"ip-text-button",type:"button",onClick:()=>o(!0),children:[u&&i.jsx("img",{src:Sn(wi[c].src),alt:m}),i.jsxs("span",{children:[i.jsx(y2,{size:15,"aria-hidden":"true"}),"查看原型截图"]})]}),f&&w0.createPortal(i.jsx(oc,{start:c,images:wi,onClose:()=>o(!1)}),document.body)]})}function Rg({go:c}){return i.jsxs("section",{className:"ip-proof ip-teacher",children:[i.jsx("h4",{children:"吉利根内容资料"}),i.jsx("p",{children:"我为吉利根空间整理了书籍、线上和线下课讲稿，以及运营团队积累的高赞文案。空间内使用自己的术语和表达规则。"}),i.jsxs("ul",{children:[i.jsx("li",{children:"核心理论与具身练习"}),i.jsx("li",{children:"原声故事和课程案例"}),i.jsx("li",{children:"中英术语和表达边界"})]}),i.jsx("div",{className:"ip-actions",children:i.jsxs("button",{className:"ip-primary",onClick:()=>c("subtitles"),children:["审校吉利根字幕",i.jsx(Nl,{size:15})]})})]})}function Mg({teacher:c,root:u}){const[f,o]=R.useState("generate"),[m,v]=R.useState(la[0]),[T,G]=R.useState(!1),[k,_]=R.useState("human"),z=c==="迪尔茨",S=z?ld:[{id:"generate",name:"内容资料",Icon:u0},ld[3]],M=f==="compare"||f==="revision"?"score":f,le=f==="revision"?4:ld.find(ze=>ze.id===M).shot;function J(ze){o(ze),u.current.focus({preventScroll:!0}),u.current.scrollIntoView({block:"start"})}function Ee(){_("human"),J("score")}function fe(ze){v(ze),G(!1),_("human"),J("compare")}return i.jsxs(i.Fragment,{children:[i.jsx("nav",{className:"ip-tabs","aria-label":"工作台功能",children:S.map(({id:ze,name:$e,Icon:tl})=>i.jsxs("button",{type:"button","aria-pressed":M===ze,onClick:()=>J(ze),children:[i.jsx(tl,{size:16,"aria-hidden":"true"}),$e]},ze))}),i.jsxs("div",{className:"ip-body",children:[z&&f==="generate"&&i.jsx(xg,{sample:m,select:v,loaded:T,setLoaded:G,score:Ee,photo:i.jsx(ad,{index:0,inline:!0})}),z&&f==="score"&&i.jsx(yg,{sample:m,view:k,setView:_,compare:()=>J("compare"),revise:()=>J("revision")}),z&&f==="compare"&&i.jsx(bg,{sample:m,revise:()=>J("revision")}),z&&f==="revision"&&i.jsx(jg,{}),z&&f==="library"&&i.jsx(zg,{open:fe}),i.jsx("div",{hidden:f!=="subtitles",children:i.jsx(Og,{teacher:c})}),!z&&f!=="subtitles"&&i.jsx(Rg,{go:J}),i.jsxs("div",{className:"ip-foot",children:[(f==="compare"||f==="revision")&&i.jsxs("button",{className:"ip-text-button",onClick:()=>J("score"),children:[i.jsx(aa,{size:15}),"返回评分"]}),z&&!(f==="generate"&&!T)&&i.jsx(ad,{index:le},le),f==="subtitles"&&!z&&i.jsx(ad,{index:10})]})]})]})}function Dg(){const[c,u]=R.useState("迪尔茨"),f=R.useRef(null);return i.jsxs("section",{className:"ip-demo","data-teacher":c==="迪尔茨"?"dilts":"gilligan","aria-label":"IP 运营工作台首页",ref:f,tabIndex:-1,children:[i.jsxs("header",{className:"ip-bar",children:[i.jsxs("strong",{children:[i.jsx(Ti,{size:18,"aria-hidden":"true"}),"IP 运营工作台"]}),i.jsx("div",{className:"ip-spaces",role:"group","aria-label":"运营空间",children:["迪尔茨","吉利根"].map(o=>i.jsx("button",{type:"button","aria-pressed":c===o,onClick:()=>u(o),children:o},o))}),i.jsx("span",{className:"ip-mode",children:"档案回放"})]}),i.jsx(Mg,{teacher:c,root:f},c)]})}const s0="https://lulu1373.github.io/course-ops-prototype-workbench/",cc=[{id:"workbench",tab:"原型工作台总览",route:"/admin/course-directory:catalog",end:"三栏评审工作台 · 42 页面态",summary:"左侧切换管理后台 24 态 / 小程序 18 态与 5 条业务流，中间内置可点击 React 原型，右侧支持画布批注、源码组件定位与一键导出研发变更单和 AI 改源码提示词。",rules:["支持“课程运营视角（单类目）”与“超管全目录”切换","画布直接改文案/藏控件，自动生成 Markdown 研发变更单与改源码提示词"],image:"./assets/course-ops/workbench.png"},{id:"materials",tab:"教学素材库",route:"/admin/admin-materials",end:"管理后台 · 上传前序环节",summary:"集中管理多期训练营视频与图片素材，同一素材被多期课程复用仅计一份存储空间（500GB 提醒），支持 3.5h / 5GB 断点续传与引用次数防误删。",rules:["按二级分组目录检索素材，明确标注每条素材在历史课程中的引用次数","存在课程引用时触发删除保护，避免误删线上已上架课节"],image:"./assets/course-ops/materials.png"},{id:"batch-unlock",tab:"批量解锁排期",route:"/admin/course-directory:batch-unlock",end:"管理后台 · 上传优化核心",summary:"对标小鹅通单节配置耗时问题，支持一次勾选多节并按首节日期、每日解锁时刻与间隔天数自动生成递增排期，弹窗内实时预览全部课节解锁时间。",rules:["兼容统一设置与按天递增排期两种模式，一键写入目录","配合跨课程复用课时与复制开新期，减少多期开营重复操作"],image:"./assets/course-ops/batch-unlock.png"},{id:"checkin",tab:"打卡督学与点评",route:"/admin/checkin-manage",end:"管理后台 ↔ 小程序助教闭环",summary:"支持结构化反思打卡模板、纯文本机审、精选置顶与违规隐藏，并打通小程序端“助教 ↔ 负责分组”绑定，助教打开即直达本组待点评，无需 4 维手工筛选。",rules:["按助教负责分组隔离待评列表，普通学员同页隐藏官方星级点评入口","后台同步统计助教点评数与敏感词审核记录"],image:"./assets/course-ops/checkin.png"},{id:"students",tab:"学员与海外开课",route:"/admin/user-list",end:"管理后台 · 赠课与海外直通",summary:"解决海外学员无国内手机号无法注册上课的卡点，支持手机号、平台用户 ID（UID）与海外免注册邀请码（DZH-OVS-xxxx）三种开课授权，并联动退款自动回收权限。",rules:["支持后台单人/批量赠课与海外免注册直通开课","全额退款自动回收课程权限，同步校准录播与直播回放完课率口径"],image:"./assets/course-ops/students.png"}];function Ug(){const[c,u]=R.useState(cc[0].id),f=cc.find(o=>o.id===c)||cc[0];return i.jsxs("div",{className:"co-demo","aria-label":"课程运营多端原型工作台本地演示",children:[i.jsxs("div",{className:"co-top",children:[i.jsxs("div",{className:"co-brand",children:[i.jsx(Ai,{size:15,"aria-hidden":"true"}),i.jsx("strong",{children:"课程运营多端原型工作台 · 本地状态切换预览"}),i.jsx("span",{children:"管理后台 24 态 · 小程序 18 态 · 5 条业务流"})]}),i.jsxs("a",{className:"co-live-btn",href:s0,target:"_blank",rel:"noreferrer",children:["打开在线完整工作台 ",i.jsx(rc,{size:14,"aria-hidden":"true"})]})]}),i.jsx("div",{className:"co-tabs",role:"tablist","aria-label":"切换原型核心页面态",children:cc.map(o=>i.jsx("button",{type:"button",role:"tab","aria-selected":o.id===f.id,className:o.id===f.id?"active":"",onClick:()=>u(o.id),children:o.tab},o.id))}),i.jsxs("div",{className:"co-stage",children:[i.jsxs("div",{className:"co-screen",children:[i.jsxs("div",{className:"co-screen-bar",children:[i.jsxs("span",{children:[i.jsx(z2,{size:13,"aria-hidden":"true"}),f.end]}),i.jsx("code",{children:f.route})]}),i.jsx("img",{src:Sn(f.image),alt:f.tab})]}),i.jsxs("aside",{className:"co-inspector",children:[i.jsxs("div",{className:"co-meta-tag",children:[i.jsx(Ti,{size:13,"aria-hidden":"true"}),"当前页面态说明"]}),i.jsx("h4",{children:f.tab}),i.jsx("p",{children:f.summary}),i.jsxs("div",{className:"co-rules",children:[i.jsxs("strong",{children:[i.jsx(G2,{size:14,"aria-hidden":"true"}),"核心交互与业务规则"]}),i.jsx("ul",{children:f.rules.map(o=>i.jsx("li",{children:o},o))})]}),i.jsxs("a",{className:"co-open-inline",href:s0,target:"_blank",rel:"noreferrer",children:["前往在线版体验画布修订与 5 条业务流 ",i.jsx(rc,{size:13,"aria-hidden":"true"})]})]})]})]})}const Hg=[{title:"文案生成",shot:1,purpose:"运营手上的材料有时只有一个选题，有时已经有提纲或参考稿。我做了创作、填充和优化三种入口，并在生成前按空间检索老师的知识和同类高赞稿。",input:"选题、提纲或参考稿，配合视频类型、内容模式和补充要求",output:"多个可选标题与中文口播稿，可选英文口播、术语对照，并保留参考样例"},{title:"极速改稿",shot:4,purpose:"编辑经常只想换一个开场或补一个具体动作。我把改稿做成独立调用，能沿用当前稿件，保留编辑指定的主题、结构和口吻。",input:"当前版本、明确的修改指令、视频类型和内容模式",output:"改后稿和修改摘要，回到当前稿件并保留修改记录"},{title:"文案评分",shot:6,purpose:"生成自检先过格式和规则。独立评分按当前空间的标准逐维找正文证据，运营也能粘贴已有文案单独体检。",input:"选中的正文或自带稿件、内容模式、当前空间启用的补充规则",output:"总分、五维得分、扣分依据、风险项和可执行的修改建议"},{title:"音画对齐与字幕",shot:10,purpose:"交给剪辑前，中文译稿和老师录出的英文需要逐句对齐。两队共用切句、跟读时间轴和人工审校界面。",input:"老师的英文音视频、中英文定稿，按需要吸附首句和帧边界",output:"带时间码和低置信度提示的预览、独立中英文轨及剪映双轨 SRT"}],Gg=[{num:"01",title:"压缩检索与分流",role:"Code + 多路知识库",detail:"Python 先将长输入压缩至 ≤320 字并补入模型信号，再并发检索理论库与短/长爆款库，同时保留参考样例 JSON 供前端溯源。"},{num:"02",title:"按需切角防爆炸",role:"IF/ELSE + LLM + Code",detail:"单篇直通省耗时；仅在「一鱼多吃 / 赛马」模式触发 3 个不重叠切角裂变，并由代码限制队列上限防止 3×3 任务组合失控。"},{num:"03",title:"并发出稿与护栏",role:"Iteration(并发 3) + 代码护栏",detail:"并发生成后由 Python 校验字数、第一人称、红线与 AI 套话；不通过仅触发 1 次定向修复，修后复检仍不达标则标记人工介入。"},{num:"04",title:"协议封装交付",role:"IF/ELSE 英文开关 + Code",detail:"未选英文时走纯中文快车道降延迟；末尾稳定输出正文、字数、passed、reason、structured_json 与参考样例共 7 个契约字段。"}];function Lg({show:c}){return i.jsxs(i.Fragment,{children:[i.jsxs("section",{className:"ip-flows","aria-label":"四条 Dify 工作流",children:[i.jsx("h3",{children:"四条 Dify 工作流如何接入工作台"}),i.jsx("div",{className:"ip-flow-grid",children:Hg.map(u=>i.jsxs("article",{children:[i.jsx("h4",{children:u.title}),i.jsx("p",{children:u.purpose}),i.jsxs("dl",{children:[i.jsxs("div",{children:[i.jsx("dt",{children:"输入"}),i.jsx("dd",{children:u.input})]}),i.jsxs("div",{children:[i.jsx("dt",{children:"输出"}),i.jsx("dd",{children:u.output})]})]}),i.jsxs("button",{className:"link",type:"button",onClick:()=>c(u.shot),children:["查看操作截图 ",i.jsx(Nt,{size:14,"aria-hidden":"true"})]})]},u.title))})]}),i.jsxs("section",{className:"ip-pipeline","aria-label":"Dify 30 节点编排架构",children:[i.jsxs("div",{className:"ip-pipeline-head",children:[i.jsx("span",{className:"ip-pipe-eyebrow",children:"WORKFLOW ARCHITECTURE · V3.4.2"}),i.jsx("h3",{children:"以核心「文案生成流」为例：30 节点确定性编排与代码护栏"}),i.jsxs("p",{className:"ip-pipe-bar",children:[i.jsx("span",{children:"IN · 9 个表单参数"}),i.jsx("i",{children:"→"}),i.jsx("strong",{children:"4 个编排阶段 · 30 个节点（LLM 负责创造，Python 代码负责约束）"}),i.jsx("i",{children:"→"}),i.jsx("span",{children:"OUT · 7 个前端契约字段"})]})]}),i.jsx("div",{className:"ip-stage-grid",children:Gg.map(u=>i.jsxs("article",{className:"ip-stage-card",children:[i.jsxs("div",{className:"ip-stage-top",children:[i.jsx("span",{className:"step-badge",children:u.num}),i.jsx("span",{className:"ip-stage-role",children:u.role})]}),i.jsx("h4",{children:u.title}),i.jsx("p",{children:u.detail})]},u.num))}),i.jsxs("div",{className:"ip-contrast","aria-label":"确定性工作流与自由 Agent 选型对比",children:[i.jsxs("div",{className:"ip-contrast-row wrong",children:[i.jsx("span",{children:"✗ 自由 Agent / 单 Prompt"}),i.jsx("p",{children:"篇幅易超长、易套用空泛模板、循环自修拉高延迟与 Token 成本，且自由输出容易破坏前端结构化渲染。"})]}),i.jsxs("div",{className:"ip-contrast-row right",children:[i.jsx("span",{children:"✓ 确定性 Workflow + 代码护栏"}),i.jsx("p",{children:"Python 代码硬控检索长度、队列上限、红线校验与 JSON 封装；大模型只做切角、成稿、单次定向修复与翻译，单条异常不阻断整批并发。"})]})]})]})]})}const Bg={game:ug,assessment:kx,ip:Dg,"course-ops":Ug};function Yg({project:c}){const u=[[c.id+"/top","项目简介"],[c.id+"/background","痛点与流程变化"],[c.id+"/hmw","核心挑战 (HMW)"],[c.id+"/story","关键产品决策"],[c.id+"/impact","成果前后对比"],[c.id+"/play","可交互演示"],[c.id+"/archive","关键界面实录"],[c.id+"/reflection","复盘与反思"]],[f,o]=R.useState(u[0][0]);return R.useEffect(()=>{function m(){const v=u.filter(([T])=>document.getElementById(T)?.getBoundingClientRect().top<=160);o(v.at(-1)?.[0]||u[0][0])}return m(),window.addEventListener("scroll",m,{passive:!0}),()=>window.removeEventListener("scroll",m)},[c.id]),i.jsxs("aside",{className:"toc-rail","aria-label":"案例目录",children:[i.jsxs("a",{href:"#home",className:"toc-brand",children:[i.jsx(fd,{size:18}),i.jsx("span",{children:"Carrie Portfolio"})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label",children:"OVERVIEW"}),i.jsxs("div",{className:"toc-list",children:[i.jsx("a",{href:"#"+c.id+"/top",className:"toc-link"+(f===c.id+"/top"?" active":""),children:"项目简介"}),i.jsx("a",{href:"#"+c.id+"/background",className:"toc-link"+(f===c.id+"/background"?" active":""),children:"痛点与流程变化"})]})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label accent",children:"THE PROJECT"}),i.jsx("div",{className:"toc-sublabel",children:c.title}),i.jsxs("div",{className:"toc-list lined",children:[i.jsx("a",{href:"#"+c.id+"/hmw",className:"toc-link"+(f===c.id+"/hmw"?" active":""),children:"核心挑战 · HMW"}),i.jsx("a",{href:"#"+c.id+"/story",className:"toc-link"+(f===c.id+"/story"?" active":""),children:"关键产品决策"}),i.jsx("a",{href:"#"+c.id+"/impact",className:"toc-link"+(f===c.id+"/impact"?" active":""),children:"成果前后对比"}),i.jsx("a",{href:"#"+c.id+"/play",className:"toc-link"+(f===c.id+"/play"?" active":""),children:"交互工作台 Demo"}),i.jsx("a",{href:"#"+c.id+"/archive",className:"toc-link"+(f===c.id+"/archive"?" active":""),children:"关键界面实录"})]})]}),i.jsxs("div",{className:"toc-group",children:[i.jsx("div",{className:"toc-group-label",children:"REFLECTION"}),i.jsx("div",{className:"toc-list",children:i.jsx("a",{href:"#"+c.id+"/reflection",className:"toc-link"+(f===c.id+"/reflection"?" active":""),children:"复盘与反思"})})]}),i.jsx("div",{className:"toc-foot",children:i.jsxs("a",{href:c.featured?"#projects":"#others",className:"toc-back",children:[i.jsx(aa,{size:13,"aria-hidden":"true"}),c.featured?"返回核心项目":"返回其他项目"]})})]})}function qg({project:c,openDemo:u,show:f}){const o=c.images.findIndex(m=>m.src===c.cover);return c.id==="game"?i.jsxs("button",{type:"button",onClick:u,className:"case-poster","aria-label":"展开游戏 UX 评审工作台",children:[i.jsx(fg,{}),i.jsxs("span",{className:"poster-open",children:[i.jsx(na,{size:14,fill:"currentColor","aria-hidden":"true"}),"体验工作台"]})]}):c.id==="ip"?i.jsxs("button",{type:"button",onClick:u,className:"case-poster","aria-label":"展开 IP 运营工作台",children:[i.jsx(S0,{}),i.jsxs("span",{className:"poster-open",children:[i.jsx(na,{size:14,fill:"currentColor","aria-hidden":"true"}),"体验工作台"]})]}):c.id==="course-ops"?i.jsxs("button",{type:"button",onClick:u,className:"case-poster light-poster","aria-label":"展开课程运营多端原型工作台",children:[i.jsx("img",{src:Sn(c.cover),alt:c.title}),i.jsxs("span",{className:"poster-open",children:[i.jsx(na,{size:14,fill:"currentColor","aria-hidden":"true"}),"体验工作台"]})]}):i.jsxs("button",{type:"button",className:"case-poster",onClick:()=>f(Math.max(0,o)),"aria-label":"放大项目封面",children:[i.jsx(p0,{frames:c.frames}),i.jsxs("span",{className:"poster-open",children:[i.jsx(Nt,{size:14,"aria-hidden":"true"}),"放大预览"]})]})}function Xg({project:c,show:u,openDemo:f}){const o=!c.featured;return i.jsxs("section",{className:"case-hero",id:c.id+"/top",children:[i.jsxs("div",{className:"case-nav",children:[i.jsxs("a",{href:o?"#others":"#projects",className:"link",children:[i.jsx(aa,{size:15}),o?"返回其他项目":"返回核心项目"]}),i.jsx("span",{children:o?"SIDE PROJECT · 业余探索":`CASE ${c.number} / 0${jt.length}`})]}),i.jsx("div",{className:"case-poster-wrap",children:i.jsx(qg,{project:c,openDemo:f,show:u})}),i.jsxs("div",{className:"micro",children:[i.jsx("i",{}),c.status]}),i.jsx("h1",{children:c.title}),i.jsxs("div",{className:"case-intro-block",children:[i.jsx("h2",{children:"Introduction"}),i.jsx("p",{children:c.hook}),i.jsxs("p",{className:"case-role",children:[i.jsx("strong",{children:"我负责"}),c.role]})]}),c.meta&&i.jsxs("div",{className:"meta-grid","aria-label":"项目关键属性",children:[i.jsxs("div",{children:[i.jsx("span",{children:"IMPACT"}),i.jsx("p",{children:c.meta.impact})]}),i.jsxs("div",{children:[i.jsx("span",{children:"SCOPE"}),i.jsx("p",{children:c.meta.scope})]}),i.jsxs("div",{children:[i.jsx("span",{children:"DOMAIN"}),i.jsx("p",{children:c.meta.domain})]})]}),i.jsxs("div",{className:"actions case-hero-actions",children:[i.jsxs("a",{className:"btn solid",href:"#"+c.id+"/story",children:["看关键决策 ",i.jsx(id,{size:15,"aria-hidden":"true"})]}),i.jsxs("button",{type:"button",className:"demo-trigger",onClick:f,children:[i.jsx(na,{size:13,fill:"currentColor","aria-hidden":"true"}),"展开交互 Demo"]}),c.liveUrl&&i.jsxs("a",{className:"btn btn-accent",href:c.liveUrl,target:"_blank",rel:"noreferrer",children:["打开在线完整工作台 ",i.jsx(rc,{size:14,"aria-hidden":"true"})]})]})]})}function Vg({project:c}){return i.jsxs("section",{id:c.id+"/background",className:"case-section",children:[i.jsx(Yn,{label:"BACKGROUND",children:"痛点背景与流程变化"}),c.beforeFlow&&c.afterFlow&&i.jsxs("div",{className:"lane-compare",children:[i.jsxs("div",{className:"lane-row",children:[i.jsx("span",{className:"lane-label",children:"BEFORE"}),i.jsx("div",{className:"lane-chips",children:c.beforeFlow.map((u,f)=>i.jsxs(td.Fragment,{children:[i.jsx("span",{children:u}),f<c.beforeFlow.length-1&&i.jsx("i",{children:"→"})]},u))})]}),i.jsxs("div",{className:"lane-row with-ai",children:[i.jsx("span",{className:"lane-label",children:"AFTER"}),i.jsx("div",{className:"lane-chips",children:c.afterFlow.map((u,f)=>i.jsxs(td.Fragment,{children:[i.jsx("span",{children:u}),f<c.afterFlow.length-1&&i.jsx("i",{children:"→"})]},u))})]})]}),i.jsx("div",{className:"case-summary-shell","aria-label":"项目一分钟速览",children:i.jsxs("div",{className:"case-summary",children:[i.jsxs("div",{children:[i.jsx("span",{children:"01 · 业务痛点 BEFORE"}),i.jsx("p",{children:c.summary.pain})]}),i.jsxs("div",{children:[i.jsx("span",{children:"02 · 我的解法 SOLUTION"}),i.jsx("p",{children:c.summary.solution})]}),i.jsxs("div",{className:"summary-after",children:[i.jsx("span",{children:"03 · 落地结果 AFTER"}),i.jsx("p",{children:c.summary.outcome})]})]})})]})}function Qg({project:c}){return i.jsxs("section",{id:c.id+"/hmw",className:"hmw-callout","aria-label":"核心挑战",children:[i.jsx("span",{className:"hmw-tag",children:"HMW · 核心问题"}),i.jsx("h2",{children:c.question}),i.jsx("p",{children:c.summary.solution})]})}function Zg({project:c,showTutorial:u}){const f=c.id==="ip";return i.jsxs("section",{id:c.id+"/story",className:"case-section","aria-label":f?"IP 运营项目过程":"核心产品决策",children:[i.jsx(Yn,{label:"PRODUCT DECISIONS",children:"我是如何拆解并推进落地的"}),i.jsx("div",{className:"case-story",children:c.story.map(([o,m,v],T)=>i.jsxs("section",{className:"decision-card",children:[i.jsxs("div",{className:"decision-card-head",children:[i.jsxs("span",{className:"step-badge",children:["0",T+1]}),i.jsx("span",{className:"decision-tag",children:o})]}),i.jsx("h3",{children:m}),i.jsx("p",{children:v})]},o))}),f&&i.jsx(Lg,{show:u})]})}function Kg({project:c}){return i.jsxs("section",{id:c.id+"/impact",className:"case-section","aria-label":"成果与前后对比",children:[i.jsx(Yn,{label:"IMPACT",children:"落地成果与前后对比"}),i.jsx("div",{className:"facts",children:c.stats.map(([u,f,o])=>i.jsxs("div",{children:[i.jsx("strong",{children:u}),i.jsx("span",{children:f}),o&&i.jsx("small",{children:o})]},f))}),c.impactRows&&i.jsx("div",{className:"impact-table-wrap",children:i.jsxs("table",{className:"impact-table",children:[i.jsx("thead",{children:i.jsxs("tr",{children:[i.jsx("th",{children:"评估维度"}),i.jsx("th",{children:"传统流程 · BEFORE"}),i.jsx("th",{className:"after-col",children:"引入工具 / 工作流后 · AFTER"})]})}),i.jsx("tbody",{children:c.impactRows.map(([u,f,o])=>i.jsxs("tr",{children:[i.jsx("td",{className:"dim-cell",children:u}),i.jsx("td",{children:f}),i.jsx("td",{className:"after-col",children:o})]},u))})]})}),i.jsxs("div",{className:"result",children:[i.jsx("strong",{children:"落地结果与交付"}),i.jsx("p",{children:c.result})]}),i.jsx("p",{className:"scope",children:c.proof})]})}function Jg({project:c,expanded:u,mounted:f,onToggle:o}){const m=Bg[c.id];return i.jsxs("section",{"aria-label":"动手体验",id:c.id+"/play",className:"case-section playground",children:[i.jsxs("div",{className:"playground-head",children:[i.jsx(Yn,{label:c.short+" · INTERACTIVE DEMO",children:c.demoTitle}),u&&i.jsxs("button",{type:"button",className:"collapse-btn",onClick:()=>o(!1),children:[i.jsx(F1,{size:15,"aria-hidden":"true"}),"收起工作台"]})]}),u?i.jsx("p",{className:"body-text",children:c.demoIntro}):i.jsxs("div",{className:"demo-gate",children:[i.jsxs("div",{className:"demo-gate-copy",children:[i.jsx("p",{children:c.demoIntro}),i.jsx("span",{children:"默认收起以保持正文清爽 · 本地演示，不写入业务系统"})]}),i.jsxs("button",{type:"button",className:"btn solid",onClick:()=>o(!0),children:[i.jsx(na,{size:14,fill:"currentColor","aria-hidden":"true"}),"展开交互工作台"]})]}),f&&i.jsx("div",{className:"case-demo",hidden:!u,children:i.jsx(m,{})}),u&&i.jsxs("div",{className:"demo-note",children:[i.jsx("span",{children:"本地演示 · 不写入业务系统"}),i.jsxs("button",{type:"button",className:"link",onClick:()=>o(!1),children:["收起交互工作台 ",i.jsx(F1,{size:15,"aria-hidden":"true"})]})]})]})}function Ig({project:c,show:u,showTutorial:f}){return i.jsxs("section",{"aria-label":"项目实录",id:c.id+"/archive",className:"case-section archive",children:[i.jsxs("div",{className:"archive-title",children:[i.jsx(Yn,{label:"PROJECT ARCHIVE",children:"关键界面与实录"}),c.id==="ip"&&i.jsxs("button",{type:"button",className:"decision-evidence-btn",onClick:()=>f(0),children:["查看 11 张跟练教程 ",i.jsx(Nt,{size:13,"aria-hidden":"true"})]})]}),i.jsx("div",{className:"records",children:c.images.map(({title:o,src:m},v)=>i.jsxs("button",{type:"button","aria-label":o,onClick:()=>u(v),children:[i.jsx("span",{children:i.jsx("img",{src:Sn(m),alt:o,loading:"lazy"})}),i.jsxs("strong",{children:[o,i.jsx(Nt,{size:14,"aria-hidden":"true"})]})]},m))})]})}function Fg({project:c}){if(!c.reflection)return null;const u=[["01","踩过的坑",c.reflection.pitfall],["02","我学到了什么",c.reflection.learned],["03","下一步改进",c.reflection.next]];return i.jsxs("section",{id:c.id+"/reflection",className:"case-section reflection-section","aria-label":"反思与学习",children:[i.jsx(Yn,{label:"REFLECTION & LEARNING",children:"复盘与反思：踩过的坑、学到的原则与下一步"}),i.jsx("div",{className:"learning-card",children:u.map(([f,o,m])=>i.jsxs("div",{className:"learning-row",children:[i.jsx("span",{className:"learning-num",children:f}),i.jsxs("div",{children:[i.jsx("h3",{children:o}),i.jsx("p",{children:m})]})]},f))})]})}function $g({project:c,route:u}){const f=u===c.id+"/play",[o,m]=R.useState(f),[v,T]=R.useState(f),[G,k]=R.useState(null),_=c.featured?jt[(jt.indexOf(c)+1)%jt.length]:jt[0],z=J=>k({tutorialIndex:J}),S=G?.tutorialIndex;R.useEffect(()=>{f&&(m(!0),T(!0))},[f]);function M(J){m(J),J&&T(!0)}function le(){m(!0),T(!0);const J="#"+c.id+"/play";window.location.hash!==J?window.location.hash=c.id+"/play":document.getElementById(c.id+"/play")?.scrollIntoView({block:"start"})}return i.jsxs("div",{className:"doc-shell",children:[i.jsx(Yg,{project:c}),i.jsxs("main",{className:"doc-canvas case case-"+c.id,id:c.id,children:[i.jsx(Xg,{project:c,show:k,openDemo:le}),i.jsx(Vg,{project:c}),i.jsx(Qg,{project:c}),i.jsx(Zg,{project:c,showTutorial:z}),i.jsx(Kg,{project:c}),i.jsx(Jg,{project:c,expanded:o,mounted:v,onToggle:M}),i.jsx(Ig,{project:c,show:k,showTutorial:z}),i.jsx(Fg,{project:c}),i.jsxs("div",{className:"case-end",children:[i.jsxs("a",{href:c.featured?"#projects":"#others",className:"link",children:[i.jsx(aa,{size:16}),c.featured?"返回核心项目":"返回其他项目"]}),i.jsxs("a",{href:"#"+_.id,className:"case-next",children:[i.jsx("span",{children:c.featured?"下一个核心项目":"查看核心项目"}),i.jsxs("strong",{children:[_.title," ",i.jsx(Tt,{size:18})]})]})]}),G!==null&&i.jsx(oc,{start:S??G,images:S===void 0?c.images:wi,onClose:()=>k(null)})]})]})}const c0=()=>window.location.hash.slice(1)||"home";function Wg(c){const u=document.getElementById(c);!u||c==="home"||!c.includes("/")&&dc.some(f=>f.id===c)?window.scrollTo(0,0):u.scrollIntoView({block:"start"})}function Pg(){const[c,u]=R.useState(c0),f=dc.find(o=>o.id===c.split("/")[0]);return R.useLayoutEffect(()=>{const o=()=>u(c0());return window.addEventListener("hashchange",o),()=>window.removeEventListener("hashchange",o)},[]),R.useLayoutEffect(()=>{document.title=f?f.title+" · Carrie":"Carrie · AI 产品经理作品集",Wg(c)},[c,f]),i.jsxs(i.Fragment,{children:[i.jsx(I2,{route:c,detail:!!f}),f?i.jsx($g,{project:f,route:c},f.id):i.jsx(Vx,{route:c}),i.jsx(F2,{})]})}Dv.createRoot(document.getElementById("root")).render(i.jsx(Pg,{}));
