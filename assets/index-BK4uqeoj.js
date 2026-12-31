(function(){const u=document.createElement("link").relList;if(u&&u.supports&&u.supports("modulepreload"))return;for(const g of document.querySelectorAll('link[rel="modulepreload"]'))d(g);new MutationObserver(g=>{for(const m of g)if(m.type==="childList")for(const T of m.addedNodes)T.tagName==="LINK"&&T.rel==="modulepreload"&&d(T)}).observe(document,{childList:!0,subtree:!0});function f(g){const m={};return g.integrity&&(m.integrity=g.integrity),g.referrerPolicy&&(m.referrerPolicy=g.referrerPolicy),g.crossOrigin==="use-credentials"?m.credentials="include":g.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function d(g){if(g.ep)return;g.ep=!0;const m=f(g);fetch(g.href,m)}})();function jh(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var Qo={exports:{}},bi={};var Rp;function wh(){if(Rp)return bi;Rp=1;var r=Symbol.for("react.transitional.element"),u=Symbol.for("react.fragment");function f(d,g,m){var T=null;if(m!==void 0&&(T=""+m),g.key!==void 0&&(T=""+g.key),"key"in g){m={};for(var H in g)H!=="key"&&(m[H]=g[H])}else m=g;return g=m.ref,{$$typeof:r,type:d,key:T,ref:g!==void 0?g:null,props:m}}return bi.Fragment=u,bi.jsx=f,bi.jsxs=f,bi}var Dp;function Nh(){return Dp||(Dp=1,Qo.exports=wh()),Qo.exports}var s=Nh(),Zo={exports:{}},K={};var Up;function Th(){if(Up)return K;Up=1;var r=Symbol.for("react.transitional.element"),u=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),d=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),T=Symbol.for("react.context"),H=Symbol.for("react.forward_ref"),O=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),z=Symbol.for("react.lazy"),w=Symbol.for("react.activity"),R=Symbol.for("react.view_transition"),ne=Symbol.iterator;function J(h){return h===null||typeof h!="object"?null:(h=ne&&h[ne]||h["@@iterator"],typeof h=="function"?h:null)}var Te={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fe=Object.assign,ze={};function $e(h,C,Y){this.props=h,this.context=C,this.refs=ze,this.updater=Y||Te}$e.prototype.isReactComponent={},$e.prototype.setState=function(h,C){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,C,"setState")},$e.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function al(){}al.prototype=$e.prototype;function Bn(h,C,Y){this.props=h,this.context=C,this.refs=ze,this.updater=Y||Te}var Yn=Bn.prototype=new al;Yn.constructor=Bn,fe(Yn,$e.prototype),Yn.isPureReactComponent=!0;var on=Array.isArray;function W(){}var oe={H:null,A:null,T:null,S:null},qn=Object.prototype.hasOwnProperty;function jn(h,C,Y){var q=Y.ref;return{$$typeof:r,type:h,key:C,ref:q!==void 0?q:null,props:Y}}function wn(h,C){return jn(h.type,C,h.props)}function dn(h){return typeof h=="object"&&h!==null&&h.$$typeof===r}function wl(h){var C={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(Y){return C[Y]})}var na=/\/+/g;function He(h,C){return typeof h=="object"&&h!==null&&h.key!=null?wl(""+h.key):C.toString(36)}function D(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(W,W):(h.status="pending",h.then(function(C){h.status==="pending"&&(h.status="fulfilled",h.value=C)},function(C){h.status==="pending"&&(h.status="rejected",h.reason=C)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function V(h,C,Y,q,se){var ce=typeof h;(ce==="undefined"||ce==="boolean")&&(h=null);var de=!1;if(h===null)de=!0;else switch(ce){case"bigint":case"string":case"number":de=!0;break;case"object":switch(h.$$typeof){case r:case u:de=!0;break;case z:return de=h._init,V(de(h._payload),C,Y,q,se)}}if(de)return se=se(h),de=q===""?"."+He(h,0):q,on(se)?(Y="",de!=null&&(Y=de.replace(na,"$&/")+"/"),V(se,C,Y,"",function(il){return il})):se!=null&&(dn(se)&&(se=wn(se,Y+(se.key==null||h&&h.key===se.key?"":(""+se.key).replace(na,"$&/")+"/")+de)),C.push(se)),1;de=0;var L=q===""?".":q+":";if(on(h))for(var Z=0;Z<h.length;Z++)q=h[Z],ce=L+He(q,Z),de+=V(q,C,Y,ce,se);else if(Z=J(h),typeof Z=="function")for(h=Z.call(h),Z=0;!(q=h.next()).done;)q=q.value,ce=L+He(q,Z++),de+=V(q,C,Y,ce,se);else if(ce==="object"){if(typeof h.then=="function")return V(D(h),C,Y,q,se);throw C=String(h),Error("Objects are not valid as a React child (found: "+(C==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":C)+"). If you meant to render a collection of children, use an array instead.")}return de}function Q(h,C,Y){if(h==null)return h;var q=[],se=0;return V(h,q,"","",function(ce){return C.call(Y,ce,se++)}),q}function ye(h){if(h._status===-1){var C=h._result,Y=C();Y.then(function(q){(h._status===0||h._status===-1)&&(h._status=1,h._result=q,Y.status===void 0&&(Y.status="fulfilled",Y.value=q))},function(q){(h._status===0||h._status===-1)&&(h._status=2,h._result=q,Y.status===void 0&&(Y.status="rejected",Y.reason=q))}),h._status===-1&&(h._status=0,h._result=Y)}if(h._status===1)return h._result.default;throw h._result}var pe=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var C=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(C))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)};function Mn(h){var C=oe.T,Y={};Y.types=C!==null?C.types:null,oe.T=Y;try{var q=h(),se=oe.S;se!==null&&se(Y,q),typeof q=="object"&&q!==null&&typeof q.then=="function"&&q.then(W,pe)}catch(ce){pe(ce)}finally{C!==null&&Y.types!==null&&(C.types=Y.types),oe.T=C}}function tl(h){var C=oe.T;if(C!==null){var Y=C.types;Y===null?C.types=[h]:Y.indexOf(h)===-1&&Y.push(h)}else Mn(tl.bind(null,h))}var la={map:Q,forEach:function(h,C,Y){Q(h,function(){C.apply(this,arguments)},Y)},count:function(h){var C=0;return Q(h,function(){C++}),C},toArray:function(h){return Q(h,function(C){return C})||[]},only:function(h){if(!dn(h))throw Error("React.Children.only expected to receive a single React element child.");return h}};return K.Activity=w,K.Children=la,K.Component=$e,K.Fragment=f,K.Profiler=g,K.PureComponent=Bn,K.StrictMode=d,K.Suspense=O,K.ViewTransition=R,K.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe,K.__COMPILER_RUNTIME={__proto__:null,c:function(h){return oe.H.useMemoCache(h)}},K.addTransitionType=tl,K.cache=function(h){return function(){return h.apply(null,arguments)}},K.cacheSignal=function(){return null},K.cloneElement=function(h,C,Y){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var q=fe({},h.props),se=h.key;if(C!=null)for(ce in C.key!==void 0&&(se=""+C.key),C)!qn.call(C,ce)||ce==="key"||ce==="__self"||ce==="__source"||ce==="ref"&&C.ref===void 0||(q[ce]=C[ce]);var ce=arguments.length-2;if(ce===1)q.children=Y;else if(1<ce){for(var de=Array(ce),L=0;L<ce;L++)de[L]=arguments[L+2];q.children=de}return jn(h.type,se,q)},K.createContext=function(h){return h={$$typeof:T,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:m,_context:h},h},K.createElement=function(h,C,Y){var q,se={},ce=null;if(C!=null)for(q in C.key!==void 0&&(ce=""+C.key),C)qn.call(C,q)&&q!=="key"&&q!=="__self"&&q!=="__source"&&(se[q]=C[q]);var de=arguments.length-2;if(de===1)se.children=Y;else if(1<de){for(var L=Array(de),Z=0;Z<de;Z++)L[Z]=arguments[Z+2];se.children=L}if(h&&h.defaultProps)for(q in de=h.defaultProps,de)se[q]===void 0&&(se[q]=de[q]);return jn(h,ce,se)},K.createRef=function(){return{current:null}},K.forwardRef=function(h){return{$$typeof:H,render:h}},K.isValidElement=dn,K.lazy=function(h){return{$$typeof:z,_payload:{_status:-1,_result:h},_init:ye}},K.memo=function(h,C){return{$$typeof:_,type:h,compare:C===void 0?null:C}},K.startTransition=Mn,K.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()},K.use=function(h){return oe.H.use(h)},K.useActionState=function(h,C,Y){return oe.H.useActionState(h,C,Y)},K.useCallback=function(h,C){return oe.H.useCallback(h,C)},K.useContext=function(h){return oe.H.useContext(h)},K.useDebugValue=function(){},K.useDeferredValue=function(h,C){return oe.H.useDeferredValue(h,C)},K.useEffect=function(h,C){return oe.H.useEffect(h,C)},K.useEffectEvent=function(h){return oe.H.useEffectEvent(h)},K.useId=function(){return oe.H.useId()},K.useImperativeHandle=function(h,C,Y){return oe.H.useImperativeHandle(h,C,Y)},K.useInsertionEffect=function(h,C){return oe.H.useInsertionEffect(h,C)},K.useLayoutEffect=function(h,C){return oe.H.useLayoutEffect(h,C)},K.useMemo=function(h,C){return oe.H.useMemo(h,C)},K.useOptimistic=function(h,C){return oe.H.useOptimistic(h,C)},K.useReducer=function(h,C,Y){return oe.H.useReducer(h,C,Y)},K.useRef=function(h){return oe.H.useRef(h)},K.useState=function(h){return oe.H.useState(h)},K.useSyncExternalStore=function(h,C,Y){return oe.H.useSyncExternalStore(h,C,Y)},K.useTransition=function(){return oe.H.useTransition()},K.version="19.3.1",K}var Hp;function td(){return Hp||(Hp=1,Zo.exports=Th()),Zo.exports}var M=td();const Eh=jh(M);var Ko={exports:{}},Si={},Jo={exports:{}},Fo={};var Gp;function Ah(){return Gp||(Gp=1,(function(r){function u(D,V){var Q=D.length;D.push(V);e:for(;0<Q;){var ye=Q-1>>>1,pe=D[ye];if(0<g(pe,V))D[ye]=V,D[Q]=pe,Q=ye;else break e}}function f(D){return D.length===0?null:D[0]}function d(D){if(D.length===0)return null;var V=D[0],Q=D.pop();if(Q!==V){D[0]=Q;e:for(var ye=0,pe=D.length,Mn=pe>>>1;ye<Mn;){var tl=2*(ye+1)-1,la=D[tl],h=tl+1,C=D[h];if(0>g(la,Q))h<pe&&0>g(C,la)?(D[ye]=C,D[h]=Q,ye=h):(D[ye]=la,D[tl]=Q,ye=tl);else if(h<pe&&0>g(C,Q))D[ye]=C,D[h]=Q,ye=h;else break e}}return V}function g(D,V){var Q=D.sortIndex-V.sortIndex;return Q!==0?Q:D.id-V.id}if(r.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;r.unstable_now=function(){return m.now()}}else{var T=Date,H=T.now();r.unstable_now=function(){return T.now()-H}}var O=[],_=[],z=1,w=null,R=3,ne=!1,J=!1,Te=!1,fe=!1,ze=typeof setTimeout=="function"?setTimeout:null,$e=typeof clearTimeout=="function"?clearTimeout:null,al=typeof setImmediate<"u"?setImmediate:null;function Bn(D){for(var V=f(_);V!==null;){if(V.callback===null)d(_);else if(V.startTime<=D)d(_),V.sortIndex=V.expirationTime,u(O,V);else break;V=f(_)}}function Yn(D){if(Te=!1,Bn(D),!J)if(f(O)!==null)J=!0,on||(on=!0,dn());else{var V=f(_);V!==null&&He(Yn,V.startTime-D)}}var on=!1,W=-1,oe=5,qn=-1;function jn(){return fe?!0:!(r.unstable_now()-qn<oe)}function wn(){if(fe=!1,on){var D=r.unstable_now();qn=D;var V=!0;try{e:{J=!1,Te&&(Te=!1,$e(W),W=-1),ne=!0;var Q=R;try{n:{for(Bn(D),w=f(O);w!==null&&!(w.expirationTime>D&&jn());){var ye=w.callback;if(typeof ye=="function"){w.callback=null,R=w.priorityLevel;var pe=ye(w.expirationTime<=D);if(D=r.unstable_now(),typeof pe=="function"){w.callback=pe,Bn(D),V=!0;break n}w===f(O)&&d(O),Bn(D)}else d(O);w=f(O)}if(w!==null)V=!0;else{var Mn=f(_);Mn!==null&&He(Yn,Mn.startTime-D),V=!1}}break e}finally{w=null,R=Q,ne=!1}V=void 0}}finally{V?dn():on=!1}}}var dn;if(typeof al=="function")dn=function(){al(wn)};else if(typeof MessageChannel<"u"){var wl=new MessageChannel,na=wl.port2;wl.port1.onmessage=wn,dn=function(){na.postMessage(null)}}else dn=function(){ze(wn,0)};function He(D,V){W=ze(function(){D(r.unstable_now())},V)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(D){D.callback=null},r.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<D?Math.floor(1e3/D):5},r.unstable_getCurrentPriorityLevel=function(){return R},r.unstable_next=function(D){switch(R){case 1:case 2:case 3:var V=3;break;default:V=R}var Q=R;R=V;try{return D()}finally{R=Q}},r.unstable_requestPaint=function(){fe=!0},r.unstable_runWithPriority=function(D,V){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var Q=R;R=D;try{return V()}finally{R=Q}},r.unstable_scheduleCallback=function(D,V,Q){var ye=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?ye+Q:ye):Q=ye,D){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=Q+pe,D={id:z++,callback:V,priorityLevel:D,startTime:Q,expirationTime:pe,sortIndex:-1},Q>ye?(D.sortIndex=Q,u(_,D),f(O)===null&&D===f(_)&&(Te?($e(W),W=-1):Te=!0,He(Yn,Q-ye))):(D.sortIndex=pe,u(O,D),J||ne||(J=!0,on||(on=!0,dn()))),D},r.unstable_shouldYield=jn,r.unstable_wrapCallback=function(D){var V=R;return function(){var Q=R;R=V;try{return D.apply(this,arguments)}finally{R=Q}}}})(Fo)),Fo}var Lp;function zh(){return Lp||(Lp=1,Jo.exports=Ah()),Jo.exports}var Io={exports:{}},Fe={};var Bp;function _h(){if(Bp)return Fe;Bp=1;var r=td();function u(z){var w="https://react.dev/errors/"+z;if(1<arguments.length){w+="?args[]="+encodeURIComponent(arguments[1]);for(var R=2;R<arguments.length;R++)w+="&args[]="+encodeURIComponent(arguments[R])}return"Minified React error #"+z+"; visit "+w+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(){}var d={d:{f,r:function(){throw Error(u(522))},D:f,C:f,L:f,m:f,X:f,S:f,M:f},p:0,findDOMNode:null},g=Symbol.for("react.portal"),m=Symbol.for("react.recoverable"),T=Symbol.for("react.optimistic_key");function H(z,w,R){var ne=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:g,key:ne==null?null:ne===T?T:""+ne,children:z,containerInfo:w,implementation:R}}var O=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(z,w){if(z==="font")return"";if(typeof w=="string")return w==="use-credentials"?w:""}return Fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=d,Fe.browser=function(z){return{$$typeof:m,_reason:z}},Fe.createPortal=function(z,w){var R=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!w||w.nodeType!==1&&w.nodeType!==9&&w.nodeType!==11)throw Error(u(299));return H(z,w,null,R)},Fe.flushSync=function(z){var w=O.T,R=d.p;try{if(O.T=null,d.p=2,z)return z()}finally{O.T=w,d.p=R,d.d.f()}},Fe.preconnect=function(z,w){typeof z=="string"&&(w?(w=w.crossOrigin,w=typeof w=="string"?w==="use-credentials"?w:"":void 0):w=null,d.d.C(z,w))},Fe.prefetchDNS=function(z){typeof z=="string"&&d.d.D(z)},Fe.preinit=function(z,w){if(typeof z=="string"&&w&&typeof w.as=="string"){var R=w.as,ne=_(R,w.crossOrigin),J=typeof w.integrity=="string"?w.integrity:void 0,Te=typeof w.fetchPriority=="string"?w.fetchPriority:void 0;R==="style"?d.d.S(z,typeof w.precedence=="string"?w.precedence:void 0,{crossOrigin:ne,integrity:J,fetchPriority:Te}):R==="script"&&d.d.X(z,{crossOrigin:ne,integrity:J,fetchPriority:Te,nonce:typeof w.nonce=="string"?w.nonce:void 0})}},Fe.preinitModule=function(z,w){if(typeof z=="string")if(typeof w=="object"&&w!==null){if(w.as==null||w.as==="script"){var R=_(w.as,w.crossOrigin);d.d.M(z,{crossOrigin:R,integrity:typeof w.integrity=="string"?w.integrity:void 0,nonce:typeof w.nonce=="string"?w.nonce:void 0,fetchPriority:typeof w.fetchPriority=="string"?w.fetchPriority:void 0})}}else w==null&&d.d.M(z)},Fe.preload=function(z,w){if(typeof z=="string"&&typeof w=="object"&&w!==null&&typeof w.as=="string"){var R=w.as,ne=_(R,w.crossOrigin);d.d.L(z,R,{crossOrigin:ne,integrity:typeof w.integrity=="string"?w.integrity:void 0,nonce:typeof w.nonce=="string"?w.nonce:void 0,type:typeof w.type=="string"?w.type:void 0,fetchPriority:typeof w.fetchPriority=="string"?w.fetchPriority:void 0,referrerPolicy:typeof w.referrerPolicy=="string"?w.referrerPolicy:void 0,imageSrcSet:typeof w.imageSrcSet=="string"?w.imageSrcSet:void 0,imageSizes:typeof w.imageSizes=="string"?w.imageSizes:void 0,media:typeof w.media=="string"?w.media:void 0})}},Fe.preloadModule=function(z,w){if(typeof z=="string")if(w){var R=_(w.as,w.crossOrigin);d.d.m(z,{as:typeof w.as=="string"&&w.as!=="script"?w.as:void 0,crossOrigin:R,integrity:typeof w.integrity=="string"?w.integrity:void 0,nonce:typeof w.nonce=="string"?w.nonce:void 0,fetchPriority:typeof w.fetchPriority=="string"?w.fetchPriority:void 0})}else d.d.m(z)},Fe.requestFormReset=function(z){d.d.r(z)},Fe.unstable_batchedUpdates=function(z,w){return z(w)},Fe.useFormState=function(z,w,R){return O.H.useFormState(z,w,R)},Fe.useFormStatus=function(){return O.H.useHostTransitionStatus()},Fe.version="19.3.1",Fe}var Yp;function a0(){if(Yp)return Io.exports;Yp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Io.exports=_h(),Io.exports}var qp;function Ch(){if(qp)return Si;qp=1;var r=zh(),u=td(),f=a0();function d(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var l=2;l<arguments.length;l++)n+="&args[]="+encodeURIComponent(arguments[l])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function m(e){for(var n=e,l=n;l&&!l.alternate;)n=l,(n.flags&4098)!==0&&(e=n.return),l=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function T(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function H(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function O(e){if(m(e)!==e)throw Error(d(188))}function _(e){var n=e.alternate;if(!n){if(n=m(e),n===null)throw Error(d(188));return n!==e?null:e}for(var l=e,a=n;;){var t=l.return;if(t===null)break;var i=t.alternate;if(i===null){if(a=t.return,a!==null){l=a;continue}break}if(t.child===i.child){for(i=t.child;i;){if(i===l)return O(t),e;if(i===a)return O(t),n;i=i.sibling}throw Error(d(188))}if(l.return!==a.return)l=t,a=i;else{for(var c=!1,o=t.child;o;){if(o===l){c=!0,l=t,a=i;break}if(o===a){c=!0,a=t,l=i;break}o=o.sibling}if(!c){for(o=i.child;o;){if(o===l){c=!0,l=i,a=t;break}if(o===a){c=!0,a=i,l=t;break}o=o.sibling}if(!c)throw Error(d(189))}}if(l.alternate!==a)throw Error(d(190))}if(l.tag!==3)throw Error(d(188));return l.stateNode.current===l?e:n}function z(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=z(e),n!==null)return n;e=e.sibling}return null}function w(e,n,l,a,t,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&l(e,a,t,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&w(e.child,n,l,a,t,i))return!0;e=e.sibling}return!1}function R(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ne(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function J(e){var n=[null,null],l=R(e);return l===null||Te(n,e,l.child,{foundSelf:!1}),n}function Te(e,n,l,a){for(;l!==null;){if(l===n)a.foundSelf=!0;else if(l.tag===5||l.tag===27||l.tag===6){if(a.foundSelf)return e[1]=l,!0;e[0]=l}else if((l.tag!==22||l.memoizedState===null)&&Te(e,n,l.child,a))return!0;l=l.sibling}return!1}function fe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(d(559))}}var ze=null,$e=null;function al(e,n,l){return e===l?!0:e===n?(ze=e,!0):!1}function Bn(e,n,l){return e===l?($e=e,!1):e===n?($e!==null&&(ze=e),!0):!1}function Yn(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function on(e,n,l){for(var a=0,t=e;t;t=l(t))a++;t=0;for(var i=n;i;i=l(i))t++;for(;0<a-t;)e=l(e),a--;for(;0<t-a;)n=l(n),t--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=l(e),n=l(n)}return null}var W=Object.assign,oe=Symbol.for("react.element"),qn=Symbol.for("react.transitional.element"),jn=Symbol.for("react.portal"),wn=Symbol.for("react.fragment"),dn=Symbol.for("react.strict_mode"),wl=Symbol.for("react.profiler"),na=Symbol.for("react.consumer"),He=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),ye=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Mn=Symbol.for("react.activity"),tl=Symbol.for("react.legacy_hidden"),la=Symbol.for("react.memo_cache_sentinel"),h=Symbol.for("react.view_transition"),C=Symbol.for("react.recoverable"),Y=Symbol.iterator;function q(e){return e===null||typeof e!="object"?null:(e=Y&&e[Y]||e["@@iterator"],typeof e=="function"?e:null)}var se=Symbol.for("react.client.reference");function ce(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case wn:return"Fragment";case wl:return"Profiler";case dn:return"StrictMode";case V:return"Suspense";case Q:return"SuspenseList";case Mn:return"Activity";case h:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case jn:return"Portal";case He:return e.displayName||"Context";case na:return(e._context.displayName||"Context")+".Consumer";case D:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ye:return n=e.displayName||null,n!==null?n:ce(e.type)||"Memo";case pe:n=e._payload,e=e._init;try{return ce(e(n))}catch{}}return null}var de=Array.isArray,L=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z=f.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,il={pending:!1,data:null,method:null,action:null},oc=[],_a=-1;function Xn(e){return{current:e}}function qe(e){0>_a||(e.current=oc[_a],oc[_a]=null,_a--)}function Se(e,n){_a++,oc[_a]=e.current,e.current=n}var Vn=Xn(null),Et=Xn(null),Nl=Xn(null),Ei=Xn(null);function Ai(e,n){switch(Se(Nl,n),Se(Et,e),Se(Vn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?X1(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=X1(n),e=V1(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}qe(Vn),Se(Vn,e)}function Ca(){qe(Vn),qe(Et),qe(Nl)}function dc(e){var n=e.memoizedState;n!==null&&(gt._currentValue=n.memoizedState,Se(Ei,e)),n=Vn.current;var l=V1(n,e.type);n!==l&&(Se(Et,e),Se(Vn,l))}function zi(e){Et.current===e&&(qe(Vn),qe(Et)),Ei.current===e&&(qe(Ei),gt._currentValue=il)}var uc,od;function Tl(e){if(uc===void 0)try{throw Error()}catch(l){var n=l.stack.trim().match(/\n( *(at )?)/);uc=n&&n[1]||"",od=-1<l.stack.indexOf(`
    at`)?" (<anonymous>)":-1<l.stack.indexOf("@")?"@unknown:0:0":""}return`
`+uc+e+od}var fc=!1;function pc(e,n){if(!e||fc)return"";fc=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var A=function(){throw Error()};if(Object.defineProperty(A.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(A,[])}catch(k){var x=k}Reflect.construct(e,[],A)}else{try{A.call()}catch(k){x=k}A=!1;try{var j=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),A=!0,new e}finally{A&&(j!==void 0?Object.defineProperty(e.prototype,"props",j):delete e.prototype.props)}}}else{try{throw Error()}catch(k){x=k}(A=e())&&typeof A.catch=="function"&&A.catch(function(){})}}catch(k){if(k&&x&&typeof k.stack=="string")return[k.stack,x.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),c=i[0],o=i[1];if(c&&o){var p=c.split(`
`),b=o.split(`
`);for(t=a=0;a<p.length&&!p[a].includes("DetermineComponentFrameRoot");)a++;for(;t<b.length&&!b[t].includes("DetermineComponentFrameRoot");)t++;if(a===p.length||t===b.length)for(a=p.length-1,t=b.length-1;1<=a&&0<=t&&p[a]!==b[t];)t--;for(;1<=a&&0<=t;a--,t--)if(p[a]!==b[t]){if(a!==1||t!==1)do if(a--,t--,0>t||p[a]!==b[t]){var N=`
`+p[a].replace(" at new "," at ");return e.displayName&&N.includes("<anonymous>")&&(N=N.replace("<anonymous>",e.displayName)),N}while(1<=a&&0<=t);break}}}finally{fc=!1,Error.prepareStackTrace=l}return(l=e?e.displayName||e.name:"")?Tl(l):""}function E0(e,n){switch(e.tag){case 26:case 27:case 5:return Tl(e.type);case 16:return Tl("Lazy");case 13:return e.child!==n&&n!==null?Tl("Suspense Fallback"):Tl("Suspense");case 19:return Tl("SuspenseList");case 0:case 15:return pc(e.type,!1);case 11:return pc(e.type.render,!1);case 1:return pc(e.type,!0);case 31:return Tl("Activity");case 30:return Tl("ViewTransition");default:return""}}function dd(e){try{var n="",l=null;do n+=E0(e,l),l=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var vc=Object.prototype.hasOwnProperty,mc=r.unstable_scheduleCallback,hc=r.unstable_cancelCallback,A0=r.unstable_shouldYield,z0=r.unstable_requestPaint,un=r.unstable_now,_0=r.unstable_getCurrentPriorityLevel,ud=r.unstable_ImmediatePriority,fd=r.unstable_UserBlockingPriority,_i=r.unstable_NormalPriority,C0=r.unstable_LowPriority,pd=r.unstable_IdlePriority,O0=r.log,k0=r.unstable_setDisableYieldValue,At=null,fn=null;function El(e){if(typeof O0=="function"&&k0(e),fn&&typeof fn.setStrictMode=="function")try{fn.setStrictMode(At,e)}catch{}}var pn=Math.clz32?Math.clz32:D0,M0=Math.log,R0=Math.LN2;function D0(e){return e>>>=0,e===0?32:31-(M0(e)/R0|0)|0}var Ci=256,Oi=262144,ki=4194304;function aa(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Mi(e,n,l){var a=e.pendingLanes;if(a===0)return 0;var t=0,i=e.suspendedLanes,c=e.pingedLanes;e=e.warmLanes;var o=a&134217727;return o!==0?(a=o&~i,a!==0?t=aa(a):(c&=o,c!==0?t=aa(c):l||(l=o&~e,l!==0&&(t=aa(l))))):(o=a&~i,o!==0?t=aa(o):c!==0?t=aa(c):l||(l=a&~e,l!==0&&(t=aa(l)))),t===0?0:n!==0&&n!==t&&(n&i)===0&&(i=t&-t,l=n&-n,i>=l||i===32&&(l&4194048)!==0)?n:t}function zt(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function vd(e,n){(n&8)!==0&&(n|=n&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=n;0<l;){var a=31-pn(l),t=1<<a;n|=e[a],l&=~t}return n}function U0(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function md(){var e=ki;return ki<<=1,(ki&62914560)===0&&(ki=4194304),e}function gc(e){for(var n=[],l=0;31>l;l++)n.push(e);return n}function _t(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function H0(e,n,l,a,t,i){var c=e.pendingLanes;e.pendingLanes=l,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=l,e.entangledLanes&=l,e.errorRecoveryDisabledLanes&=l,e.shellSuspendCounter=0;var o=e.entanglements,p=e.expirationTimes,b=e.hiddenUpdates;for(l=c&~l;0<l;){var N=31-pn(l),A=1<<N;o[N]=0,p[N]=-1;var x=b[N];if(x!==null)for(b[N]=null,N=0;N<x.length;N++){var j=x[N];j!==null&&(j.lane&=-536870913)}l&=~A}a!==0&&hd(e,a,0),i!==0&&t===0&&e.tag!==0&&(e.suspendedLanes|=i&~(c&~n))}function hd(e,n,l){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-pn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|l&261930}function gd(e,n){var l=e.entangledLanes|=n;for(e=e.entanglements;l;){var a=31-pn(l),t=1<<a;t&n|e[a]&n&&(e[a]|=n),l&=~t}}function xd(e,n){var l=n&-n;return l=(l&42)!==0?1:xc(l),(l&(e.suspendedLanes|n))!==0?0:l}function xc(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function yc(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function yd(){var e=Z.p;return e!==0?e:(e=window.event,e===void 0?32:Ap(e.type))}function bd(e,n){var l=Z.p;try{return Z.p=e,n()}finally{Z.p=l}}var sl=Math.random().toString(36).slice(2),Xe="__reactFiber$"+sl,ln="__reactProps$"+sl,Oa="__reactContainer$"+sl,Sd="__reactEvents$"+sl,G0="__reactListeners$"+sl,L0="__reactHandles$"+sl,jd="__reactResources$"+sl,Ct="__reactMarker$"+sl,Ri="__reactLoad$"+sl;function Di(e){delete e[Xe],delete e[ln],delete e[G0],delete e[L0]}function ta(e){var n;if(n=e[Xe])return n;for(var l=e.parentNode;l;){if(n=l[Oa]||l[Xe]){if(l=n.alternate,n.child!==null||l!==null&&l.child!==null)for(e=cp(e);e!==null;){if(l=e[Xe])return l;e=cp(e)}return n}e=l,l=e.parentNode}return null}function ka(e){if(e=e[Xe]||e[Oa]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ot(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(d(33))}function Ma(e){var n=e[jd];return n||(n=e[jd]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ge(e){e[Ct]=!0}function wd(e){e[Ri]=void 0}var Nd=new Set,Td={};function ia(e,n){Ra(e,n),Ra(e+"Capture",n)}function Ra(e,n){for(Td[e]=n,e=0;e<n.length;e++)Nd.add(n[e])}var B0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ed={},Ad={};function Y0(e){return vc.call(Ad,e)?!0:vc.call(Ed,e)?!1:B0.test(e)?Ad[e]=!0:(Ed[e]=!0,!1)}var re=!1;function zd(){var e=re;return re=!1,e}function Ui(e,n,l){if(Y0(n))if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,l)}}function Hi(e,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,l)}}function cl(e,n,l,a){if(a===null)e.removeAttribute(l);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(l);return}e.setAttributeNS(n,l,a)}}function vn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _d(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function q0(e,n,l){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var t=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return t.call(this)},set:function(c){l=""+c,i.call(this,c)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return l},setValue:function(c){l=""+c},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function bc(e){if(!e._valueTracker){var n=_d(e)?"checked":"value";e._valueTracker=q0(e,n,""+e[n])}}function Cd(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var l=n.getValue(),a="";return e&&(a=_d(e)?e.checked?"true":"false":e.value),e=a,e!==l?(n.setValue(e),!0):!1}var X0=/[\n"\\]/g;function Nn(e){return e.replace(X0,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Sc(e,n,l,a,t,i,c,o){e.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.type=c:e.removeAttribute("type"),n!=null?c==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+vn(n)):e.value!==""+vn(n)&&(e.value=""+vn(n)):c!=="submit"&&c!=="reset"||e.removeAttribute("value"),n!=null?c==="number"&&e.value==n?jc(e,vn(e.value)):jc(e,vn(n)):l!=null?jc(e,vn(l)):a!=null&&e.removeAttribute("value"),t==null&&i!=null&&(e.defaultChecked=!!i),t!=null&&(e.checked=t&&typeof t!="function"&&typeof t!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+vn(o):e.removeAttribute("name")}function Od(e,n,l,a,t,i,c,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||l!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){bc(e);return}l=l!=null?""+vn(l):"",n=n!=null?""+vn(n):l,o||n===e.value||(e.value=n),e.defaultValue=n}a=a??t,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=o?e.checked:!!a,e.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(e.name=c),bc(e)}function jc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Da(e,n,l,a){if(e=e.options,n){n={};for(var t=0;t<l.length;t++)n["$"+l[t]]=!0;for(l=0;l<e.length;l++)t=n.hasOwnProperty("$"+e[l].value),e[l].selected!==t&&(e[l].selected=t),t&&a&&(e[l].defaultSelected=!0)}else{for(l=""+vn(l),n=null,t=0;t<e.length;t++){if(e[t].value===l){e[t].selected=!0,a&&(e[t].defaultSelected=!0);return}n!==null||e[t].disabled||(n=e[t])}n!==null&&(n.selected=!0)}}function kd(e,n,l){if(n!=null&&(n=""+vn(n),n!==e.value&&(e.value=n),l==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=l!=null?""+vn(l):""}function Md(e,n,l,a){if(n==null){if(a!=null){if(l!=null)throw Error(d(92));if(de(a)){if(1<a.length)throw Error(d(93));a=a[0]}l=a}l==null&&(l=""),n=l}l=vn(n),e.defaultValue=l,a=e.textContent,a===l&&a!==""&&a!==null&&(e.value=a),bc(e)}function Ua(e,n){if(n){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=n;return}}e.textContent=n}var V0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Rd(e,n,l){var a=n.indexOf("--")===0;l==null||typeof l=="boolean"||l===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,l):typeof l!="number"||l===0||V0.has(n)?n==="float"?e.cssFloat=l:e[n]=(""+l).trim():e[n]=l+"px"}function Dd(e,n,l){if(n!=null&&typeof n!="object")throw Error(d(62));if(e=e.style,l!=null){for(var a in l)!l.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",re=!0);for(var t in n)a=n[t],n.hasOwnProperty(t)&&l[t]!==a&&(Rd(e,t,a),re=!0)}else for(var i in n)n.hasOwnProperty(i)&&Rd(e,i,n[i])}function wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Q0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Z0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gi(e){return Z0.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Qn(){}var Nc=null;function Tc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ha=null,Ga=null;function Ud(e){var n=ka(e);if(n&&(e=n.stateNode)){var l=e[ln]||null;e:switch(e=n.stateNode,n.type){case"input":if(Sc(e,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name),n=l.name,l.type==="radio"&&n!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll('input[name="'+Nn(""+n)+'"][type="radio"]'),n=0;n<l.length;n++){var a=l[n];if(a!==e&&a.form===e.form){var t=a[ln]||null;if(!t)throw Error(d(90));Sc(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(n=0;n<l.length;n++)a=l[n],a.form===e.form&&Cd(a)}break e;case"textarea":kd(e,l.value,l.defaultValue);break e;case"select":n=l.value,n!=null&&Da(e,!!l.multiple,n,!1)}}}var Ec=!1;function Hd(e,n,l){if(Ec)return e(n,l);Ec=!0;try{var a=e(n);return a}finally{if(Ec=!1,(Ha!==null||Ga!==null)&&(Gs(),Ha&&(n=Ha,e=Ga,Ga=Ha=null,Ud(n),e)))for(n=0;n<e.length;n++)Ud(e[n])}}function kt(e,n){var l=e.stateNode;if(l===null)return null;var a=l[ln]||null;if(a===null)return null;l=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(d(231,n,typeof l));return l}var rl=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ac=!1;if(rl)try{var Mt={};Object.defineProperty(Mt,"passive",{get:function(){Ac=!0}}),window.addEventListener("test",Mt,Mt),window.removeEventListener("test",Mt,Mt)}catch{Ac=!1}var Al=null,zc=null,Li=null;function Gd(){if(Li)return Li;var e,n=zc,l=n.length,a,t="value"in Al?Al.value:Al.textContent,i=t.length;for(e=0;e<l&&n[e]===t[e];e++);var c=l-e;for(a=1;a<=c&&n[l-a]===t[i-a];a++);return Li=t.slice(e,1<a?1-a:void 0)}function Bi(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Yi(){return!0}function Ld(){return!1}function We(e){function n(l,a,t,i,c){this._reactName=l,this._targetInst=t,this.type=a,this.nativeEvent=i,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(l=e[o],this[o]=l?l(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Yi:Ld,this.isPropagationStopped=Ld,this}return W(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Yi)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Yi)},persist:function(){},isPersistent:Yi}),n}var zl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qi=We(zl),Rt=W({},zl,{view:0,detail:0}),K0=We(Rt),_c,Cc,Dt,Xi=W({},Rt,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:kc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Dt&&(Dt&&e.type==="mousemove"?(_c=e.screenX-Dt.screenX,Cc=e.screenY-Dt.screenY):Cc=_c=0,Dt=e),_c)},movementY:function(e){return"movementY"in e?e.movementY:Cc}}),Bd=We(Xi),J0=W({},Xi,{dataTransfer:0}),F0=We(J0),I0=W({},Rt,{relatedTarget:0}),Oc=We(I0),$0=W({},zl,{animationName:0,elapsedTime:0,pseudoElement:0}),W0=We($0),P0=W({},zl,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ev=We(P0),nv=W({},zl,{data:0}),Yd=We(nv),lv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},av={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=tv[e])?!!n[e]:!1}function kc(){return iv}var sv=W({},Rt,{key:function(e){if(e.key){var n=lv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Bi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?av[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:kc,charCode:function(e){return e.type==="keypress"?Bi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),cv=We(sv),rv=W({},Xi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qd=We(rv),ov=W({},zl,{submitter:0}),dv=We(ov),uv=W({},Rt,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:kc}),fv=We(uv),pv=W({},zl,{propertyName:0,elapsedTime:0,pseudoElement:0}),vv=We(pv),mv=W({},Xi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),hv=We(mv),gv=W({},zl,{newState:0,oldState:0,source:0}),xv=We(gv),yv=[9,13,27,32],Mc=rl&&"CompositionEvent"in window,Ut=null;rl&&"documentMode"in document&&(Ut=document.documentMode);var bv=rl&&"TextEvent"in window&&!Ut,Xd=rl&&(!Mc||Ut&&8<Ut&&11>=Ut),Vd=" ",Qd=!1;function Zd(e,n){switch(e){case"keyup":return yv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Kd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var La=!1;function Sv(e,n){switch(e){case"compositionend":return Kd(n);case"keypress":return n.which!==32?null:(Qd=!0,Vd);case"textInput":return e=n.data,e===Vd&&Qd?null:e;default:return null}}function jv(e,n){if(La)return e==="compositionend"||!Mc&&Zd(e,n)?(e=Gd(),Li=zc=Al=null,La=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Xd&&n.locale!=="ko"?null:n.data;default:return null}}var wv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!wv[e.type]:n==="textarea"}function Fd(e,n,l,a){Ha?Ga?Ga.push(a):Ga=[a]:Ha=a,n=Vs(n,"onChange"),0<n.length&&(l=new qi("onChange","change",null,l,a),e.push({event:l,listeners:n}))}var Ht=null,Gt=null;function Nv(e){H1(e,0)}function Vi(e){var n=Ot(e);if(Cd(n))return e}function Id(e,n){if(e==="change")return n}var $d=!1;if(rl){var Rc;if(rl){var Dc="oninput"in document;if(!Dc){var Wd=document.createElement("div");Wd.setAttribute("oninput","return;"),Dc=typeof Wd.oninput=="function"}Rc=Dc}else Rc=!1;$d=Rc&&(!document.documentMode||9<document.documentMode)}function Pd(){Ht&&(Ht.detachEvent("onpropertychange",eu),Gt=Ht=null)}function eu(e){if(e.propertyName==="value"&&Vi(Gt)){var n=[];Fd(n,Gt,e,Tc(e)),Hd(Nv,n)}}function Tv(e,n,l){e==="focusin"?(Pd(),Ht=n,Gt=l,Ht.attachEvent("onpropertychange",eu)):e==="focusout"&&Pd()}function Ev(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Vi(Gt)}function Av(e,n){if(e==="click")return Vi(n)}function zv(e,n){if(e==="input"||e==="change")return Vi(n)}function _v(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var mn=typeof Object.is=="function"?Object.is:_v;function Lt(e,n){if(mn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var l=Object.keys(e),a=Object.keys(n);if(l.length!==a.length)return!1;for(a=0;a<l.length;a++){var t=l[a];if(!vc.call(n,t)||!mn(e[t],n[t]))return!1}return!0}function Uc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function nu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lu(e,n){var l=nu(e);e=0;for(var a;l;){if(l.nodeType===3){if(a=e+l.textContent.length,e<=n&&a>=n)return{node:l,offset:n-e};e=a}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=nu(l)}}function au(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?au(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function tu(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Uc(e.document);n instanceof e.HTMLIFrameElement;){try{var l=typeof n.contentWindow.location.href=="string"}catch{l=!1}if(l)e=n.contentWindow;else break;n=Uc(e.document)}return n}function Hc(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var Cv=rl&&"documentMode"in document&&11>=document.documentMode,Ba=null,Gc=null,Bt=null,Lc=!1;function iu(e,n,l){var a=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;Lc||Ba==null||Ba!==Uc(a)||(a=Ba,"selectionStart"in a&&Hc(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Bt&&Lt(Bt,a)||(Bt=a,a=Vs(Gc,"onSelect"),0<a.length&&(n=new qi("onSelect","select",null,n,l),e.push({event:n,listeners:a}),n.target=Ba)))}function sa(e,n){var l={};return l[e.toLowerCase()]=n.toLowerCase(),l["Webkit"+e]="webkit"+n,l["Moz"+e]="moz"+n,l}var Ya={animationend:sa("Animation","AnimationEnd"),animationiteration:sa("Animation","AnimationIteration"),animationstart:sa("Animation","AnimationStart"),transitionrun:sa("Transition","TransitionRun"),transitionstart:sa("Transition","TransitionStart"),transitioncancel:sa("Transition","TransitionCancel"),transitionend:sa("Transition","TransitionEnd")},Bc={},su={};rl&&(su=document.createElement("div").style,"AnimationEvent"in window||(delete Ya.animationend.animation,delete Ya.animationiteration.animation,delete Ya.animationstart.animation),"TransitionEvent"in window||delete Ya.transitionend.transition);function ca(e){if(Bc[e])return Bc[e];if(!Ya[e])return e;var n=Ya[e],l;for(l in n)if(n.hasOwnProperty(l)&&l in su)return Bc[e]=n[l];return e}var cu=ca("animationend"),ru=ca("animationiteration"),ou=ca("animationstart"),Ov=ca("transitionrun"),kv=ca("transitionstart"),Mv=ca("transitioncancel"),du=ca("transitionend"),uu=new Map,Yc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yc.push("scrollEnd");function Rn(e,n){uu.set(e,n),ia(n,[e])}var Rv=0;function ol(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Gn.identifierPrefix;var l=Rv++;return e="_"+e+"t_"+l.toString(32)+"_",n.autoName=e}function fu(e){if(e==null||typeof e=="string")return e;var n=null,l=ct;if(l!==null)for(var a=0;a<l.length;a++){var t=e[l[a]];if(t!=null){if(t==="none")return"none";n=n==null?t:n+(" "+t)}}return n??e.default}function dl(e,n){return e=fu(e),n=fu(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Qi=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Tn=[],qa=0,qc=0;function Zi(){for(var e=qa,n=qc=qa=0;n<e;){var l=Tn[n];Tn[n++]=null;var a=Tn[n];Tn[n++]=null;var t=Tn[n];Tn[n++]=null;var i=Tn[n];if(Tn[n++]=null,a!==null&&t!==null){var c=a.pending;c===null?t.next=t:(t.next=c.next,c.next=t),a.pending=t}i!==0&&pu(l,t,i)}}function Ki(e,n,l,a){Tn[qa++]=e,Tn[qa++]=n,Tn[qa++]=l,Tn[qa++]=a,qc|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Xc(e,n,l,a){return Ki(e,n,l,a),Ji(e)}function ra(e,n){return Ki(e,null,null,n),Ji(e)}function pu(e,n,l){e.lanes|=l;var a=e.alternate;a!==null&&(a.lanes|=l);for(var t=!1,i=e.return;i!==null;)i.childLanes|=l,a=i.alternate,a!==null&&(a.childLanes|=l),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(t=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,t&&n!==null&&(t=31-pn(l),e=i.hiddenUpdates,a=e[t],a===null?e[t]=[n]:a.push(n),n.lane=l|536870912),i):null}function Ji(e){if(50<ri)throw ri=0,Hs=null,Error(d(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Xa={};function Dv(e,n,l,a){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function an(e,n,l,a){return new Dv(e,n,l,a)}function Vc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ul(e,n){var l=e.alternate;return l===null?(l=an(e.tag,n,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=n,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&1206910976,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,n=e.dependencies,l.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l.refCleanup=e.refCleanup,l}function vu(e,n){e.flags&=1206910978;var l=e.alternate;return l===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=l.childLanes,e.lanes=l.lanes,e.child=l.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=l.memoizedProps,e.memoizedState=l.memoizedState,e.updateQueue=l.updateQueue,e.type=l.type,n=l.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Fi(e,n,l,a,t,i){var c=0;if(a=e,typeof a=="function")Vc(a)&&(c=1);else if(typeof a=="string")c=oh(e,l,Vn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Mn:return e=an(31,l,n,t),e.elementType=Mn,e.lanes=i,e;case wn:return oa(l.children,t,i,n);case dn:c=8,t|=24;break;case wl:return e=an(12,l,n,t|2),e.elementType=wl,e.lanes=i,e;case V:return e=an(13,l,n,t),e.elementType=V,e.lanes=i,e;case Q:return e=an(19,l,n,t),e.elementType=Q,e.lanes=i,e;case tl:case h:return e=t|32,e=an(30,l,n,e),e.elementType=h,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case He:c=10;break e;case na:c=9;break e;case D:c=11;break e;case ye:c=14;break e;case pe:c=16,a=null;break e}c=29,l=Error(d(130,e===null?"null":typeof e,"")),a=null}return n=an(c,l,n,t),n.elementType=e,n.type=a,n.lanes=i,n}function oa(e,n,l,a){return e=an(7,e,a,n),e.lanes=l,e}function Qc(e,n,l){return e=an(6,e,null,n),e.lanes=l,e}function mu(e){var n=an(18,null,null,0);return n.stateNode=e,n}function Zc(e,n,l){return n=an(4,e.children!==null?e.children:[],e.key,n),n.lanes=l,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var hu=new WeakMap;function En(e,n){if(typeof e=="object"&&e!==null){var l=hu.get(e);return l!==void 0?l:(n={value:e,source:n,stack:dd(n)},hu.set(e,n),n)}return{value:e,source:n,stack:dd(n)}}var Va=[],Qa=0,Ii=null,Yt=0,An=[],zn=0,_l=null,Zn=1,Kn="";function fl(e,n){Va[Qa++]=Yt,Va[Qa++]=Ii,Ii=e,Yt=n}function gu(e,n,l){An[zn++]=Zn,An[zn++]=Kn,An[zn++]=_l,_l=e;var a=Zn;e=Kn;var t=32-pn(a)-1;a&=~(1<<t),l+=1;var i=32-pn(n)+t;if(30<i){var c=t-t%5;i=(a&(1<<c)-1).toString(32),a>>=c,t-=c,Zn=1<<32-pn(n)+t|l<<t|a,Kn=i+e}else Zn=1<<i|l<<t|a,Kn=e}function $i(e){e.return!==null&&(fl(e,1),gu(e,1,0))}function Kc(e){for(;e===Ii;)Ii=Va[--Qa],Va[Qa]=null,Yt=Va[--Qa],Va[Qa]=null;for(;e===_l;)_l=An[--zn],An[zn]=null,Kn=An[--zn],An[zn]=null,Zn=An[--zn],An[zn]=null}function xu(e,n){An[zn++]=Zn,An[zn++]=Kn,An[zn++]=_l,Zn=n.id,Kn=n.overflow,_l=e}var Le=null,je=null,$=!1,Cl=null,_n=!1,Jc=Error(d(519));function Ol(e){var n=Error(d(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qt(En(n,e)),Jc}function yu(e){var n=e.stateNode,l=e.type,a=e.memoizedProps;switch(n[Xe]=e,n[ln]=a,l){case"dialog":ee("cancel",n),ee("close",n);break;case"iframe":case"object":case"embed":ee("load",n);break;case"video":case"audio":for(l=0;l<di.length;l++)ee(di[l],n);break;case"source":ee("error",n);break;case"img":case"image":case"link":ee("error",n),ee("load",n);break;case"details":ee("toggle",n);break;case"input":ee("invalid",n),Od(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ee("invalid",n);break;case"textarea":ee("invalid",n),Md(n,a.value,a.defaultValue,a.children)}l=a.children,typeof l!="string"&&typeof l!="number"&&typeof l!="bigint"||n.textContent===""+l||a.suppressHydrationWarning===!0||Y1(n.textContent,l)?(a.popover!=null&&(ee("beforetoggle",n),ee("toggle",n)),a.onScroll!=null&&ee("scroll",n),a.onScrollEnd!=null&&ee("scrollend",n),a.onClick!=null&&(n.onclick=Qn),n=!0):n=!1,n||Ol(e,!0)}function Wi(e){for(Le=e.return;Le;)switch(Le.tag){case 5:case 31:case 13:_n=!1;return;case 27:case 3:_n=!0;return;default:Le=Le.return}}function Za(e){if(e!==Le)return!1;if(!$)return Wi(e),$=!0,!1;var n=e.tag,l;if((l=n!==3&&n!==27)&&((l=n===5)&&(l=e.type,l=!(l!=="form"&&l!=="button")||To(e.type,e.memoizedProps)),l=!l),l&&je&&Ol(e),Wi(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));je=sp(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(317));je=sp(e)}else n===27?(n=je,Kl(e.type)?(e=Ro,Ro=null,je=e):je=n):je=Le?On(e.stateNode.nextSibling):null;return!0}function da(){je=Le=null,$=!1}function Fc(){var e=Cl;return e!==null&&(cn===null?cn=e:cn.push.apply(cn,e),Cl=null),e}function qt(e){Cl===null?Cl=[e]:Cl.push(e)}var Ic=Xn(null),ua=null,pl=null;function kl(e,n,l){Se(Ic,n._currentValue),n._currentValue=l}function vl(e){e._currentValue=Ic.current,qe(Ic)}function Pi(e,n,l){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===l)break;e=e.return}}function $c(e,n,l,a){var t=e.child;for(t!==null&&(t.return=e);t!==null;){var i=t.dependencies;if(i!==null){var c=t.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=t;for(var p=0;p<n.length;p++)if(o.context===n[p]){i.lanes|=l,o=i.alternate,o!==null&&(o.lanes|=l),Pi(i.return,l,e),a||(c=null);break e}i=o.next}}else if(t.tag===18){if(c=t.return,c===null)throw Error(d(341));c.lanes|=l,i=c.alternate,i!==null&&(i.lanes|=l),Pi(c,l,e),c=null}else t.tag===13&&t.memoizedState!==null&&t.memoizedState.dehydrated===null?(t.lanes|=l,c=t.alternate,c!==null&&(c.lanes|=l),Pi(t.return,l,e),c=t.child,c=c!==null?c.sibling:null):c=t.child;if(c!==null)c.return=t;else for(c=t;c!==null;){if(c===e){c=null;break}if(t=c.sibling,t!==null){t.return=c.return,c=t;break}c=c.return}t=c}}function fa(e,n,l,a){e=null;for(var t=n,i=!1;t!==null;){if(!i){if((t.flags&524288)!==0)i=!0;else if((t.flags&262144)!==0)break}if(t.tag===10){var c=t.alternate;if(c===null)throw Error(d(387));if(c=c.memoizedProps,c!==null){var o=t.type;mn(t.pendingProps.value,c.value)||(e!==null?e.push(o):e=[o])}}else if(t===Ei.current){if(c=t.alternate,c===null)throw Error(d(387));c.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(e!==null?e.push(gt):e=[gt])}t=t.return}return e!==null&&$c(n,e,l,a),n.flags|=262144,e!==null}function es(e){for(e=e.firstContext;e!==null;){if(!mn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function pa(e){ua=e,pl=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ve(e){return bu(ua,e)}function ns(e,n){return ua===null&&pa(e),bu(e,n)}function bu(e,n){var l=n._currentValue;if(n={context:n,memoizedValue:l,next:null},pl===null){if(e===null)throw Error(d(308));pl=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else pl=pl.next=n;return l}var Uv=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(l,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(l){return l()})}},Hv=r.unstable_scheduleCallback,Gv=r.unstable_NormalPriority,ke={$$typeof:He,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Wc(){return{controller:new Uv,data:new Map,refCount:0}}function Xt(e){e.refCount--,e.refCount===0&&Hv(Gv,function(){e.controller.abort()})}function Su(e,n){if((e.pendingLanes&4194048)!==0){var l=e.transitionTypes;for(l===null&&(l=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];l.indexOf(a)===-1&&l.push(a)}}}var Vt=null;function Lv(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Qt=null,Pc=0,va=0,Ka=null;function Bv(e,n){if(Qt===null){var l=Qt=[];Pc=0,va=ho(),Ka={status:"pending",value:void 0,then:function(a){l.push(a)}}}return Pc++,n.then(ju,ju),n}function ju(){if(--Pc===0&&(Vt=null,Qt!==null)){Ka!==null&&(Ka.status="fulfilled");var e=Qt;Qt=null,va=0,Ka=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Yv(e,n){var l=[],a={status:"pending",value:null,reason:null,then:function(t){l.push(t)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var t=0;t<l.length;t++)(0,l[t])(n)},function(t){for(a.status="rejected",a.reason=t,t=0;t<l.length;t++)(0,l[t])(void 0)}),a}var wu=L.S;L.S=function(e,n){if(h1=un(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Bv(e,n),Vt!==null)for(var l=ut;l!==null;)Su(l,Vt),l=l.next;if(l=e.types,l!==null){for(var a=ut;a!==null;)Su(a,l),a=a.next;if(va!==0){a=Vt,a===null&&(a=Vt=[]);for(var t=0;t<l.length;t++){var i=l[t];a.indexOf(i)===-1&&a.push(i)}}}wu!==null&&wu(e,n)};var ma=Xn(null);function er(){var e=ma.current;return e!==null?e:be.pooledCache}function ls(e,n){n===null?Se(ma,ma.current):Se(ma,n.pool)}function Nu(){var e=er();return e===null?null:{parent:ke._currentValue,pool:e}}var Ja=Error(d(460)),nr=Error(d(474)),as=Error(d(542)),ts={then:function(){}};function Tu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Eu(e,n,l){switch(l=e[l],l===void 0?e.push(n):l!==n&&(n.then(Qn,Qn),n=l),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,zu(e),e===void 0&&!("reason"in n)?Error(d(600)):e;default:if(typeof n.status=="string")n.then(Qn,Qn);else{if(e=be,e!==null&&100<e.shellSuspendCounter)throw Error(d(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var t=n;t.status="fulfilled",t.value=a}},function(a){if(n.status==="pending"){var t=n;t.status="rejected",t.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,zu(e),e}throw ga=n,Ja}}function ha(e){try{var n=e._init;return n(e._payload)}catch(l){throw l!==null&&typeof l=="object"&&typeof l.then=="function"?(ga=l,Ja):l}}var ga=null;function Au(){if(ga===null)throw Error(d(459));var e=ga;return ga=null,e}function zu(e){if(e===Ja||e===as)throw Error(d(483))}var Fa=null,Zt=0;function is(e){var n=Zt;return Zt+=1,Fa===null&&(Fa=[]),Eu(Fa,e,n)}function Ml(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function ss(e,n){throw n.$$typeof===oe?Error(d(525)):(e=Object.prototype.toString.call(n),Error(d(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function _u(e){function n(y,v){if(e){var S=y.deletions;S===null?(y.deletions=[v],y.flags|=16):S.push(v)}}function l(y,v){if(!e)return null;for(;v!==null;)n(y,v),v=v.sibling;return null}function a(y){for(var v=new Map;y!==null;)y.key===null?v.set(y.index,y):v.set(y.key,y),y=y.sibling;return v}function t(y,v){return y=ul(y,v),y.index=0,y.sibling=null,y}function i(y,v,S){return y.index=S,e?(S=y.alternate,S!==null?(S=S.index,S<v?(y.flags|=2,v):S):(y.flags|=134217730,v)):(y.flags|=1048576,v)}function c(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function o(y,v,S,E){return v===null||v.tag!==6?(v=Qc(S,y.mode,E),v.return=y,v):(v=t(v,S),v.return=y,v)}function p(y,v,S,E){var U=S.type;return U===wn?(y=N(y,v,S.props.children,E,S.key),Ml(y,S),y):v!==null&&(v.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===pe&&ha(U)===v.type)?(v=t(v,S.props),Ml(v,S),v.return=y,v):(v=Fi(S.type,S.key,S.props,null,y.mode,E),Ml(v,S),v.return=y,v)}function b(y,v,S,E){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=Zc(S,y.mode,E),v.return=y,v):(v=t(v,S.children||[]),v.return=y,v)}function N(y,v,S,E,U){return v===null||v.tag!==7?(v=oa(S,y.mode,E,U),v.return=y,v):(v=t(v,S),v.return=y,v)}function A(y,v,S){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return v=Qc(""+v,y.mode,S),v.return=y,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case qn:return S=Fi(v.type,v.key,v.props,null,y.mode,S),Ml(S,v),S.return=y,S;case jn:return v=Zc(v,y.mode,S),v.return=y,v;case pe:return v=ha(v),A(y,v,S)}if(de(v)||q(v))return v=oa(v,y.mode,S,null),v.return=y,v;if(typeof v.then=="function")return A(y,is(v),S);if(v.$$typeof===He)return A(y,ns(y,v),S);ss(y,v)}return null}function x(y,v,S,E){var U=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return U!==null?null:o(y,v,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case qn:return S.key===U?p(y,v,S,E):null;case jn:return S.key===U?b(y,v,S,E):null;case pe:return S=ha(S),x(y,v,S,E)}if(de(S)||q(S))return U!==null?null:N(y,v,S,E,null);if(typeof S.then=="function")return x(y,v,is(S),E);if(S.$$typeof===He)return x(y,v,ns(y,S),E);ss(y,S)}return null}function j(y,v,S,E,U){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return y=y.get(S)||null,o(v,y,""+E,U);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case qn:return y=y.get(E.key===null?S:E.key)||null,p(v,y,E,U);case jn:return y=y.get(E.key===null?S:E.key)||null,b(v,y,E,U);case pe:return E=ha(E),j(y,v,S,E,U)}if(de(E)||q(E))return y=y.get(S)||null,N(v,y,E,U,null);if(typeof E.then=="function")return j(y,v,S,is(E),U);if(E.$$typeof===He)return j(y,v,S,ns(v,E),U);ss(v,E)}return null}function k(y,v,S,E){for(var U=null,ae=null,B=v,X=v=0,De=null;B!==null&&X<S.length;X++){B.index>X?(De=B,B=null):De=B.sibling;var ie=x(y,B,S[X],E);if(ie===null){B===null&&(B=De);break}e&&B&&ie.alternate===null&&n(y,B),v=i(ie,v,X),ae===null?U=ie:ae.sibling=ie,ae=ie,B=De}if(X===S.length)return l(y,B),$&&fl(y,X),U;if(B===null){for(;X<S.length;X++)B=A(y,S[X],E),B!==null&&(v=i(B,v,X),ae===null?U=B:ae.sibling=B,ae=B);return $&&fl(y,X),U}for(B=a(B);X<S.length;X++)De=j(B,y,X,S[X],E),De!==null&&(e&&(ie=De.alternate,ie!==null&&B.delete(ie.key===null?X:ie.key)),v=i(De,v,X),ae===null?U=De:ae.sibling=De,ae=De);return e&&B.forEach(function(Wl){return n(y,Wl)}),$&&fl(y,X),U}function G(y,v,S,E){if(S==null)throw Error(d(151));for(var U=null,ae=null,B=v,X=v=0,De=null,ie=S.next();B!==null&&!ie.done;X++,ie=S.next()){B.index>X?(De=B,B=null):De=B.sibling;var Wl=x(y,B,ie.value,E);if(Wl===null){B===null&&(B=De);break}e&&B&&Wl.alternate===null&&n(y,B),v=i(Wl,v,X),ae===null?U=Wl:ae.sibling=Wl,ae=Wl,B=De}if(ie.done)return l(y,B),$&&fl(y,X),U;if(B===null){for(;!ie.done;X++,ie=S.next())ie=A(y,ie.value,E),ie!==null&&(v=i(ie,v,X),ae===null?U=ie:ae.sibling=ie,ae=ie);return $&&fl(y,X),U}for(B=a(B);!ie.done;X++,ie=S.next())ie=j(B,y,X,ie.value,E),ie!==null&&(e&&(De=ie.alternate,De!==null&&B.delete(De.key===null?X:De.key)),v=i(ie,v,X),ae===null?U=ie:ae.sibling=ie,ae=ie);return e&&B.forEach(function(Sh){return n(y,Sh)}),$&&fl(y,X),U}function I(y,v,S,E){if(typeof S=="object"&&S!==null&&S.type===wn&&S.key===null&&S.props.ref===void 0&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case qn:e:{for(var U=S.key;v!==null;){if(v.key===U){if(U=S.type,U===wn){if(v.tag===7){l(y,v.sibling),E=t(v,S.props.children),Ml(E,S),E.return=y,y=E;break e}}else if(v.elementType===U||typeof U=="object"&&U!==null&&U.$$typeof===pe&&ha(U)===v.type){l(y,v.sibling),E=t(v,S.props),Ml(E,S),E.return=y,y=E;break e}l(y,v);break}else n(y,v);v=v.sibling}S.type===wn?(E=oa(S.props.children,y.mode,E,S.key),Ml(E,S),E.return=y,y=E):(E=Fi(S.type,S.key,S.props,null,y.mode,E),Ml(E,S),E.return=y,y=E)}return c(y);case jn:e:{for(U=S.key;v!==null;){if(v.key===U)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){l(y,v.sibling),E=t(v,S.children||[]),E.return=y,y=E;break e}else{l(y,v);break}else n(y,v);v=v.sibling}E=Zc(S,y.mode,E),E.return=y,y=E}return c(y);case pe:return S=ha(S),I(y,v,S,E)}if(de(S))return k(y,v,S,E);if(q(S)){if(U=q(S),typeof U!="function")throw Error(d(150));return S=U.call(S),G(y,v,S,E)}if(typeof S.then=="function")return I(y,v,is(S),E);if(S.$$typeof===He)return I(y,v,ns(y,S),E);ss(y,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,v!==null&&v.tag===6?(l(y,v.sibling),E=t(v,S),E.return=y,y=E):(l(y,v),E=Qc(S,y.mode,E),E.return=y,y=E),c(y)):l(y,v)}return function(y,v,S,E){try{Zt=0;var U=I(y,v,S,E);return Fa=null,U}catch(B){if(B===Ja||B===as)throw B;var ae=an(29,B,null,y.mode);return ae.lanes=E,ae.return=y,ae}}}var xa=_u(!0),Cu=_u(!1),Rl=!1;function lr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ar(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Dl(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ul(e,n,l){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(ue&2)!==0){var t=a.pending;return t===null?n.next=n:(n.next=t.next,t.next=n),a.pending=n,n=Ji(e),pu(e,null,l),n}return Ki(e,a,n,l),Ji(e)}function Kt(e,n,l){if(n=n.updateQueue,n!==null&&(n=n.shared,(l&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,l|=a,n.lanes=l,gd(e,l)}}function tr(e,n){var l=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,l===a)){var t=null,i=null;if(l=l.firstBaseUpdate,l!==null){do{var c={lane:l.lane,tag:l.tag,payload:l.payload,callback:null,next:null};i===null?t=i=c:i=i.next=c,l=l.next}while(l!==null);i===null?t=i=n:i=i.next=n}else t=i=n;l={baseState:a.baseState,firstBaseUpdate:t,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=n:e.next=n,l.lastBaseUpdate=n}var ir=!1;function Jt(){if(ir){var e=Ka;if(e!==null)throw e}}function Ft(e,n,l,a){ir=!1;var t=e.updateQueue;Rl=!1;var i=t.firstBaseUpdate,c=t.lastBaseUpdate,o=t.shared.pending;if(o!==null){t.shared.pending=null;var p=o,b=p.next;p.next=null,c===null?i=b:c.next=b,c=p;var N=e.alternate;N!==null&&(N=N.updateQueue,o=N.lastBaseUpdate,o!==c&&(o===null?N.firstBaseUpdate=b:o.next=b,N.lastBaseUpdate=p))}if(i!==null){var A=t.baseState;c=0,N=b=p=null,o=i;do{var x=o.lane&-536870913,j=x!==o.lane;if(j?(le&x)===x:(a&x)===x){x!==0&&x===va&&(ir=!0),N!==null&&(N=N.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var k=e,G=o;x=n;var I=l;switch(G.tag){case 1:if(k=G.payload,typeof k=="function"){A=k.call(I,A,x);break e}A=k;break e;case 3:k.flags=k.flags&-65537|128;case 0:if(k=G.payload,x=typeof k=="function"?k.call(I,A,x):k,x==null)break e;A=W({},A,x);break e;case 2:Rl=!0}}x=o.callback,x!==null&&(e.flags|=64,j&&(e.flags|=8192),j=t.callbacks,j===null?t.callbacks=[x]:j.push(x))}else j={lane:x,tag:o.tag,payload:o.payload,callback:o.callback,next:null},N===null?(b=N=j,p=A):N=N.next=j,c|=x;if(o=o.next,o===null){if(o=t.shared.pending,o===null)break;j=o,o=j.next,j.next=null,t.lastBaseUpdate=j,t.shared.pending=null}}while(!0);N===null&&(p=A),t.baseState=p,t.firstBaseUpdate=b,t.lastBaseUpdate=N,i===null&&(t.shared.lanes=0),Xl|=c,e.lanes=c,e.memoizedState=A}}function Ou(e,n){if(typeof e!="function")throw Error(d(191,e));e.call(n)}function ku(e,n){var l=e.callbacks;if(l!==null)for(e.callbacks=null,e=0;e<l.length;e++)Ou(l[e],n)}var Hl=Xn(null),cs=Xn(0);function Mu(e,n){e=yl,Se(cs,e),Se(Hl,n),yl=e|n.baseLanes}function sr(){Se(cs,yl),Se(Hl,Hl.current)}function cr(){yl=cs.current,qe(Hl),qe(cs)}var Qe=Xn(null),Ie=null;function Gl(e){var n=e.alternate;Se(Ze,Ze.current&1),Se(Qe,e),Ie===null&&(n===null||Hl.current!==null||n.memoizedState!==null)&&(Ie=e)}function rr(e){Se(Ze,Ze.current),Se(Qe,e),Ie===null&&(Ie=e)}function Ru(e){e.tag===22?(Se(Ze,Ze.current),Se(Qe,e),Ie===null&&(Ie=e)):Ll()}function Ll(){Se(Ze,Ze.current),Se(Qe,Qe.current)}function hn(e){qe(Qe),Ie===e&&(Ie=null),qe(Ze)}var Ze=Xn(0);function It(e,n){Se(Qe,Qe.current),Se(Ze,n)}function or(e){qe(Ze),qe(Qe),Ie===e&&(Ie=null)}function rs(e){for(var n=e;n!==null;){if(n.tag===13){var l=n.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||ko(l)||Mo(l)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ml=0,F=null,xe=null,Me=null,os=!1,Ia=!1,ya=!1,ds=0,$t=0,$a=null,qv=0;function _e(){throw Error(d(321))}function dr(e,n){if(n===null)return!1;for(var l=0;l<n.length&&l<e.length;l++)if(!mn(e[l],n[l]))return!1;return!0}function ur(e,n,l,a,t,i){return ml=i,F=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,L.H=e===null||e.memoizedState===null?xf:yf,ya=!1,i=l(a,t),ya=!1,Ia&&(i=Uu(n,l,a,t)),Du(e),i}function Du(e){L.H=gs;var n=xe!==null&&xe.next!==null;if(ml=0,Me=xe=F=null,os=!1,$t=0,$a=null,n)throw Error(d(300));e===null||Re||(e=e.dependencies,e!==null&&es(e)&&(Re=!0))}function Uu(e,n,l,a){F=e;var t=0;do{if(Ia&&($a=null),$t=0,Ia=!1,25<=t)throw Error(d(301));if(t+=1,Me=xe=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}L.H=Iv,i=n(l,a)}while(Ia);return i}function Xv(){var e=L.H,n=e.useState()[0];return n=typeof n.then=="function"?Wt(n):n,e=e.useState()[0],(xe!==null?xe.memoizedState:null)!==e&&(F.flags|=1024),n}function fr(){var e=ds!==0;return ds=0,e}function pr(e,n,l){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l}function vr(e){if(os){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}os=!1}ml=0,Me=xe=F=null,Ia=!1,$t=ds=0,$a=null}function Pe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?F.memoizedState=Me=e:Me=Me.next=e,Me}function Oe(){if(xe===null){var e=F.alternate;e=e!==null?e.memoizedState:null}else e=xe.next;var n=Me===null?F.memoizedState:Me.next;if(n!==null)Me=n,xe=e;else{if(e===null)throw F.alternate===null?Error(d(467)):Error(d(310));xe=e,e={memoizedState:xe.memoizedState,baseState:xe.baseState,baseQueue:xe.baseQueue,queue:xe.queue,next:null},Me===null?F.memoizedState=Me=e:Me=Me.next=e}return Me}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Wt(e){var n=$t;return $t+=1,$a===null&&($a=[]),e=Eu($a,e,n),n=F,(Me===null?n.memoizedState:Me.next)===null&&(n=n.alternate,L.H=n===null||n.memoizedState===null?xf:yf),e}function fs(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Wt(e);if(e.$$typeof===C)return;if(e.$$typeof===He)return Ve(e)}throw Error(d(438,String(e)))}function mr(e){var n=null,l=F.updateQueue;if(l!==null&&(n=l.memoCache),n==null){var a=F.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(t){return t.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),l===null&&(l=us(),F.updateQueue=l),l.memoCache=n,l=n.data[n.index],l===void 0)for(l=n.data[n.index]=Array(e),a=0;a<e;a++)l[a]=la;return n.index++,l}function hl(e,n){return typeof n=="function"?n(e):n}function ps(e){var n=Oe();return hr(n,xe,e)}function hr(e,n,l){var a=e.queue;if(a===null)throw Error(d(311));a.lastRenderedReducer=l;var t=e.baseQueue,i=a.pending;if(i!==null){if(t!==null){var c=t.next;t.next=i.next,i.next=c}n.baseQueue=t=i,a.pending=null}if(i=e.baseState,t===null)e.memoizedState=i;else{n=t.next;var o=c=null,p=null,b=n,N=!1;do{var A=b.lane&-536870913;if(A!==b.lane?(le&A)===A:(ml&A)===A){var x=b.revertLane;if(x===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null}),A===va&&(N=!0);else if((ml&x)===x){b=b.next,x===va&&(N=!0);continue}else A={lane:0,revertLane:b.revertLane,gesture:null,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},p===null?(o=p=A,c=i):p=p.next=A,F.lanes|=x,Xl|=x;A=b.action,ya&&l(i,A),i=b.hasEagerState?b.eagerState:l(i,A)}else x={lane:A,revertLane:b.revertLane,gesture:b.gesture,action:b.action,hasEagerState:b.hasEagerState,eagerState:b.eagerState,next:null},p===null?(o=p=x,c=i):p=p.next=x,F.lanes|=A,Xl|=A;b=b.next}while(b!==null&&b!==n);if(p===null?c=i:p.next=o,!mn(i,e.memoizedState)&&(Re=!0,N&&(l=Ka,l!==null)))throw l;e.memoizedState=i,e.baseState=c,e.baseQueue=p,a.lastRenderedState=i}return t===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function gr(e){var n=Oe(),l=n.queue;if(l===null)throw Error(d(311));l.lastRenderedReducer=e;var a=l.dispatch,t=l.pending,i=n.memoizedState;if(t!==null){l.pending=null;var c=t=t.next;do i=e(i,c.action),c=c.next;while(c!==t);mn(i,n.memoizedState)||(Re=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),l.lastRenderedState=i}return[i,a]}function Hu(e,n,l){var a=F,t=Oe(),i=$;if(i){if(l===void 0)throw Error(d(407));l=l()}else l=n();var c=!mn((xe||t).memoizedState,l);if(c&&(t.memoizedState=l,Re=!0),t=t.queue,br(Bu.bind(null,a,t,e),[e]),e=t.getSnapshot!==n||c||Me!==null&&(Me.memoizedState.tag&1)!==0,Wa(e?9:8,{destroy:void 0},Lu.bind(null,a,t,l,n),null),e){if(a.flags|=2048,be===null)throw Error(d(349));i||(ml&127)!==0||Gu(a,n,l)}return l}function Gu(e,n,l){e.flags|=16384,e={getSnapshot:n,value:l},n=F.updateQueue,n===null?(n=us(),F.updateQueue=n,n.stores=[e]):(l=n.stores,l===null?n.stores=[e]:l.push(e))}function Lu(e,n,l,a){n.value=l,n.getSnapshot=a,Yu(n)&&qu(e)}function Bu(e,n,l){return l(function(){Yu(n)&&qu(e)})}function Yu(e){var n=e.getSnapshot;e=e.value;try{var l=n();return!mn(e,l)}catch{return!0}}function qu(e){var n=ra(e,2);n!==null&&rn(n,e,2)}function xr(e){var n=Pe();if(typeof e=="function"){var l=e;if(e=l(),ya){El(!0);try{l()}finally{El(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hl,lastRenderedState:e},n}function Xu(e,n,l,a){return e.baseState=l,hr(e,xe,typeof a=="function"?a:hl)}function Vv(e,n,l,a,t){if(hs(e))throw Error(d(485));if(e=n.action,e!==null){var i={payload:t,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){i.listeners.push(c)}};L.T!==null?l(!0):i.isTransition=!1,a(i),l=n.pending,l===null?(i.next=n.pending=i,Vu(n,i)):(i.next=l.next,n.pending=l.next=i)}}function Vu(e,n){var l=n.action,a=n.payload,t=e.state;if(n.isTransition){var i=L.T,c={};c.types=i!==null?i.types:null,L.T=c;try{var o=l(t,a),p=L.S;p!==null&&p(c,o),Qu(e,n,o)}catch(b){yr(e,n,b)}finally{i!==null&&c.types!==null&&(i.types=c.types),L.T=i}}else try{i=l(t,a),Qu(e,n,i)}catch(b){yr(e,n,b)}}function Qu(e,n,l){l!==null&&typeof l=="object"&&typeof l.then=="function"?l.then(function(a){Zu(e,n,a)},function(a){return yr(e,n,a)}):Zu(e,n,l)}function Zu(e,n,l){n.status="fulfilled",n.value=l,Ku(n),e.state=l,n=e.pending,n!==null&&(l=n.next,l===n?e.pending=null:(l=l.next,n.next=l,Vu(e,l)))}function yr(e,n,l){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=l,Ku(n),n=n.next;while(n!==a)}e.action=null}function Ku(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Ju(e,n){return n}function Fu(e,n){if($){var l=be.formState;if(l!==null){e:{var a=F;if($){if(je){n:{for(var t=je,i=_n;t.nodeType!==8;){if(!i){t=null;break n}if(t=On(t.nextSibling),t===null){t=null;break n}}i=t.data,t=i==="F!"||i==="F"?t:null}if(t){je=On(t.nextSibling),a=t.data==="F!";break e}}Ol(a)}a=!1}a&&(n=l[0])}}return l=Pe(),l.memoizedState=l.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ju,lastRenderedState:n},l.queue=a,l=mf.bind(null,F,a),a.dispatch=l,a=xr(!1),i=Tr.bind(null,F,!1,a.queue),a=Pe(),t={state:n,dispatch:null,action:e,pending:null},a.queue=t,l=Vv.bind(null,F,t,i,l),t.dispatch=l,a.memoizedState=e,[n,l,!1]}function Iu(e){var n=Oe();return $u(n,xe,e)}function $u(e,n,l){if(n=hr(e,n,Ju)[0],e=ps(hl)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Wt(n)}catch(c){throw c===Ja?as:c}else a=n;n=Oe();var t=n.queue,i=t.dispatch;return l!==n.memoizedState&&(F.flags|=2048,Wa(9,{destroy:void 0},Qv.bind(null,t,l),null)),[a,i,e]}function Qv(e,n){e.action=n}function Wu(e){var n=Oe(),l=xe;if(l!==null)return $u(n,l,e);Oe(),n=n.memoizedState,l=Oe();var a=l.queue.dispatch;return l.memoizedState=e,[n,a,!1]}function Wa(e,n,l,a){return e={tag:e,create:l,deps:a,inst:n,next:null},n=F.updateQueue,n===null&&(n=us(),F.updateQueue=n),l=n.lastEffect,l===null?n.lastEffect=e.next=e:(a=l.next,l.next=e,e.next=a,n.lastEffect=e),e}function Pu(){return Oe().memoizedState}function vs(e,n,l,a){var t=Pe();F.flags|=e,t.memoizedState=Wa(1|n,{destroy:void 0},l,a===void 0?null:a)}function ms(e,n,l,a){var t=Oe();a=a===void 0?null:a;var i=t.memoizedState.inst;xe!==null&&a!==null&&dr(a,xe.memoizedState.deps)?t.memoizedState=Wa(n,i,l,a):(F.flags|=e,t.memoizedState=Wa(1|n,i,l,a))}function ef(e,n){vs(8390656,8,e,n)}function br(e,n){ms(2048,8,e,n)}function Zv(e){F.flags|=4;var n=F.updateQueue;if(n===null)n=us(),F.updateQueue=n,n.events=[e];else{var l=n.events;l===null?n.events=[e]:l.push(e)}}function nf(e){var n=Oe().memoizedState;return Zv({ref:n,nextImpl:e}),function(){if((ue&2)!==0)throw Error(d(440));return n.impl.apply(void 0,arguments)}}function lf(e,n){return ms(4,2,e,n)}function af(e,n){return ms(4,4,e,n)}function tf(e,n){if(typeof n=="function"){e=e();var l=n(e);return function(){typeof l=="function"?l():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function sf(e,n,l){l=l!=null?l.concat([e]):null,ms(4,4,tf.bind(null,n,e),l)}function Sr(){}function cf(e,n){var l=Oe();n=n===void 0?null:n;var a=l.memoizedState;return n!==null&&dr(n,a[1])?a[0]:(l.memoizedState=[e,n],e)}function rf(e,n){var l=Oe();n=n===void 0?null:n;var a=l.memoizedState;if(n!==null&&dr(n,a[1]))return a[0];if(a=e(),ya){El(!0);try{e()}finally{El(!1)}}return l.memoizedState=[a,n],a}function jr(e,n,l){return l===void 0||(ml&1073741824)!==0&&(le&261930)===0?e.memoizedState=n:(e.memoizedState=l,e=x1(),F.lanes|=e,Xl|=e,l)}function of(e,n,l,a){return mn(l,n)?l:Hl.current!==null?(e=jr(e,l,a),mn(e,n)||(Re=!0),e):(ml&106)===0||(ml&1073741824)!==0&&(le&261930)===0?(Re=!0,e.memoizedState=l):(e=x1(),F.lanes|=e,Xl|=e,n)}function df(e,n,l,a,t){var i=Z.p;Z.p=i!==0&&8>i?i:8;var c=L.T,o={};o.types=c!==null?c.types:null,L.T=o,Tr(e,!1,n,l);try{var p=t(),b=L.S;if(b!==null&&b(o,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var N=Yv(p,a);Pt(e,n,N,bn(e))}else Pt(e,n,a,bn(e))}catch(A){Pt(e,n,{then:function(){},status:"rejected",reason:A},bn())}finally{Z.p=i,c!==null&&o.types!==null&&(c.types=o.types),L.T=c}}function Kv(){}function wr(e,n,l,a){if(e.tag!==5)throw Error(d(476));var t=uf(e).queue;df(e,t,n,il,l===null?Kv:function(){return ff(e),l(a)})}function uf(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:il,baseState:il,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hl,lastRenderedState:il},next:null};var l={};return n.next={memoizedState:l,baseState:l,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:hl,lastRenderedState:l},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function ff(e){var n=uf(e);n.next===null&&(n=e.alternate.memoizedState),Pt(e,n.next.queue,{},bn())}function Nr(){return Ve(gt)}function pf(){return Oe().memoizedState}function vf(){return Oe().memoizedState}function Jv(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var l=bn();e=Dl(l);var a=Ul(n,e,l);a!==null&&(rn(a,n,l),Kt(a,n,l)),n={cache:Wc()},e.payload=n;return}n=n.return}}function Fv(e,n,l){var a=bn();l={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},hs(e)?hf(n,l):(l=Xc(e,n,l,a),l!==null&&(rn(l,e,a),gf(l,n,a)))}function mf(e,n,l){var a=bn();Pt(e,n,l,a)}function Pt(e,n,l,a){var t={lane:a,revertLane:0,gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null};if(hs(e))hf(n,t);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var c=n.lastRenderedState,o=i(c,l);if(t.hasEagerState=!0,t.eagerState=o,mn(o,c))return Ki(e,n,t,0),be===null&&Zi(),!1}catch{}if(l=Xc(e,n,t,a),l!==null)return rn(l,e,a),gf(l,n,a),!0}return!1}function Tr(e,n,l,a){if(a={lane:2,revertLane:ho(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hs(e)){if(n)throw Error(d(479))}else n=Xc(e,l,a,2),n!==null&&rn(n,e,2)}function hs(e){var n=e.alternate;return e===F||n!==null&&n===F}function hf(e,n){Ia=os=!0;var l=e.pending;l===null?n.next=n:(n.next=l.next,l.next=n),e.pending=n}function gf(e,n,l){if((l&4194048)!==0){var a=n.lanes;a&=e.pendingLanes,l|=a,n.lanes=l,gd(e,l)}}var gs={readContext:Ve,use:fs,useCallback:_e,useContext:_e,useEffect:_e,useImperativeHandle:_e,useLayoutEffect:_e,useInsertionEffect:_e,useMemo:_e,useReducer:_e,useRef:_e,useState:_e,useDebugValue:_e,useDeferredValue:_e,useTransition:_e,useSyncExternalStore:_e,useId:_e,useHostTransitionStatus:_e,useFormState:_e,useActionState:_e,useOptimistic:_e,useMemoCache:_e,useCacheRefresh:_e,useEffectEvent:_e},xf={readContext:Ve,use:fs,useCallback:function(e,n){return Pe().memoizedState=[e,n===void 0?null:n],e},useContext:Ve,useEffect:ef,useImperativeHandle:function(e,n,l){l=l!=null?l.concat([e]):null,vs(4194308,4,tf.bind(null,n,e),l)},useLayoutEffect:function(e,n){return vs(4194308,4,e,n)},useInsertionEffect:function(e,n){vs(4,2,e,n)},useMemo:function(e,n){var l=Pe();n=n===void 0?null:n;var a=e();if(ya){El(!0);try{e()}finally{El(!1)}}return l.memoizedState=[a,n],a},useReducer:function(e,n,l){var a=Pe();if(l!==void 0){var t=l(n);if(ya){El(!0);try{l(n)}finally{El(!1)}}}else t=n;return a.memoizedState=a.baseState=t,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},a.queue=e,e=e.dispatch=Fv.bind(null,F,e),[a.memoizedState,e]},useRef:function(e){var n=Pe();return e={current:e},n.memoizedState=e},useState:function(e){e=xr(e);var n=e.queue,l=mf.bind(null,F,n);return n.dispatch=l,[e.memoizedState,l]},useDebugValue:Sr,useDeferredValue:function(e,n){var l=Pe();return jr(l,e,n)},useTransition:function(){var e=xr(!1);return e=df.bind(null,F,e.queue,!0,!1),Pe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,l){var a=F,t=Pe();if($){if(l===void 0)throw Error(d(407));l=l()}else{if(l=n(),be===null)throw Error(d(349));(le&127)!==0||Gu(a,n,l)}t.memoizedState=l;var i={value:l,getSnapshot:n};return t.queue=i,ef(Bu.bind(null,a,i,e),[e]),a.flags|=2048,Wa(9,{destroy:void 0},Lu.bind(null,a,i,l,n),null),l},useId:function(){var e=Pe(),n=be.identifierPrefix;if($){var l=Kn,a=Zn;l=(a&~(1<<32-pn(a)-1)).toString(32)+l,n="_"+n+"R_"+l,l=ds++,0<l&&(n+="H"+l.toString(32)),n+="_"}else l=qv++,n="_"+n+"r_"+l.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Nr,useFormState:Fu,useActionState:Fu,useOptimistic:function(e){var n=Pe();n.memoizedState=n.baseState=e;var l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=l,n=Tr.bind(null,F,!0,l),l.dispatch=n,[e,n]},useMemoCache:mr,useCacheRefresh:function(){return Pe().memoizedState=Jv.bind(null,F)},useEffectEvent:function(e){var n=Pe(),l={impl:e};return n.memoizedState=l,function(){if((ue&2)!==0)throw Error(d(440));return l.impl.apply(void 0,arguments)}}},yf={readContext:Ve,use:fs,useCallback:cf,useContext:Ve,useEffect:br,useImperativeHandle:sf,useInsertionEffect:lf,useLayoutEffect:af,useMemo:rf,useReducer:ps,useRef:Pu,useState:function(){return ps(hl)},useDebugValue:Sr,useDeferredValue:function(e,n){var l=Oe();return of(l,xe.memoizedState,e,n)},useTransition:function(){var e=ps(hl)[0],n=Oe().memoizedState;return[typeof e=="boolean"?e:Wt(e),n]},useSyncExternalStore:Hu,useId:pf,useHostTransitionStatus:Nr,useFormState:Iu,useActionState:Iu,useOptimistic:function(e,n){var l=Oe();return Xu(l,xe,e,n)},useMemoCache:mr,useCacheRefresh:vf,useEffectEvent:nf},Iv={readContext:Ve,use:fs,useCallback:cf,useContext:Ve,useEffect:br,useImperativeHandle:sf,useInsertionEffect:lf,useLayoutEffect:af,useMemo:rf,useReducer:gr,useRef:Pu,useState:function(){return gr(hl)},useDebugValue:Sr,useDeferredValue:function(e,n){var l=Oe();return xe===null?jr(l,e,n):of(l,xe.memoizedState,e,n)},useTransition:function(){var e=gr(hl)[0],n=Oe().memoizedState;return[typeof e=="boolean"?e:Wt(e),n]},useSyncExternalStore:Hu,useId:pf,useHostTransitionStatus:Nr,useFormState:Wu,useActionState:Wu,useOptimistic:function(e,n){var l=Oe();return xe!==null?Xu(l,xe,e,n):(l.baseState=e,[e,l.queue.dispatch])},useMemoCache:mr,useCacheRefresh:vf,useEffectEvent:nf};function Er(e,n,l,a){n=e.memoizedState,l=l(a,n),l=l==null?n:W({},n,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var Ar={enqueueSetState:function(e,n,l){e=e._reactInternals;var a=bn(),t=Dl(a);t.payload=n,l!=null&&(t.callback=l),n=Ul(e,t,a),n!==null&&(rn(n,e,a),Kt(n,e,a))},enqueueReplaceState:function(e,n,l){e=e._reactInternals;var a=bn(),t=Dl(a);t.tag=1,t.payload=n,l!=null&&(t.callback=l),n=Ul(e,t,a),n!==null&&(rn(n,e,a),Kt(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var l=bn(),a=Dl(l);a.tag=2,n!=null&&(a.callback=n),n=Ul(e,a,l),n!==null&&(rn(n,e,l),Kt(n,e,l))}};function bf(e,n,l,a,t,i,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,c):n.prototype&&n.prototype.isPureReactComponent?!Lt(l,a)||!Lt(t,i):!0}function Sf(e,n,l,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(l,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(l,a),n.state!==e&&Ar.enqueueReplaceState(n,n.state,null)}function ba(e,n){var l=n;if("ref"in n){l={};for(var a in n)a!=="ref"&&(l[a]=n[a])}if(e=e.defaultProps){l===n&&(l=W({},l));for(var t in e)l[t]===void 0&&(l[t]=e[t])}return l}function jf(e){Qi(e)}function wf(e){console.error(e)}function Nf(e){Qi(e)}function xs(e,n){try{var l=e.onUncaughtError;l(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Tf(e,n,l){try{var a=e.onCaughtError;a(l.value,{componentStack:l.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function zr(e,n,l){return l=Dl(l),l.tag=3,l.payload={element:null},l.callback=function(){xs(e,n)},l}function Ef(e){return e=Dl(e),e.tag=3,e}function Af(e,n,l,a){var t=l.type.getDerivedStateFromError;if(typeof t=="function"){var i=a.value;e.payload=function(){return t(i)},e.callback=function(){Tf(n,l,a)}}var c=l.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(e.callback=function(){Tf(n,l,a),typeof t!="function"&&(Vl===null?Vl=new Set([this]):Vl.add(this));var o=a.stack;this.componentDidCatch(a.value,{componentStack:o!==null?o:""})})}function $v(e,n,l,a,t){if(l.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=l.alternate,n!==null&&fa(n,l,t,!0),l=Qe.current,l!==null){switch(l.tag){case 31:case 13:case 19:return Ie===null?Ls():l.alternate===null&&Ce===0&&(Ce=3),l.flags&=-257,l.flags|=65536,l.lanes=t,a===ts?l.flags|=16384:(n=l.updateQueue,n===null?l.updateQueue=new Set([a]):n.add(a),po(e,a,t)),!1;case 22:return l.flags|=65536,a===ts?l.flags|=16384:(n=l.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},l.updateQueue=n):(l=n.retryQueue,l===null?n.retryQueue=new Set([a]):l.add(a)),po(e,a,t)),!1}throw Error(d(435,l.tag))}return po(e,a,t),Ls(),!1}if($)return n=Qe.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=t,a!==Jc&&(e=Error(d(422),{cause:a}),qt(En(e,l)))):(a!==Jc&&(n=Error(d(423),{cause:a}),qt(En(n,l))),e=e.current.alternate,e.flags|=65536,t&=-t,e.lanes|=t,a=En(a,l),t=zr(e.stateNode,a,t),tr(e,t),Ce!==4&&(Ce=2)),!1;var i=Error(d(520),{cause:a});if(i=En(i,l),ci===null?ci=[i]:ci.push(i),Ce!==4&&(Ce=2),n===null)return!0;a=En(a,l),l=n;do{switch(l.tag){case 3:return l.flags|=65536,e=t&-t,l.lanes|=e,e=zr(l.stateNode,a,e),tr(l,e),!1;case 1:if(n=l.type,i=l.stateNode,(l.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Vl===null||!Vl.has(i))))return l.flags|=65536,t&=-t,l.lanes|=t,t=Ef(t),Af(t,e,l,a),tr(l,t),!1;break;case 22:if(l.memoizedState!==null)return l.flags|=65536,!1}l=l.return}while(l!==null);return!1}var _r=Error(d(461)),Re=!1;function Ue(e,n,l,a){n.child=e===null?Cu(n,null,l,a):xa(n,e.child,l,a)}function zf(e,n,l,a,t){l=l.render;var i=n.ref;if("ref"in a){var c={};for(var o in a)o!=="ref"&&(c[o]=a[o])}else c=a;return pa(n),a=ur(e,n,l,c,i,t),o=fr(),e!==null&&!Re?(pr(e,n,t),gl(e,n,t)):($&&o&&$i(n),n.flags|=1,Ue(e,n,a,t),n.child)}function _f(e,n,l,a,t){if(e===null){var i=l.type;return typeof i=="function"&&!Vc(i)&&i.defaultProps===void 0&&l.compare===null?(n.tag=15,n.type=i,Cf(e,n,i,a,t)):(e=Fi(l.type,null,a,n,n.mode,t),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Hr(e,t)){var c=i.memoizedProps;if(l=l.compare,l=l!==null?l:Lt,l(c,a)&&e.ref===n.ref)return gl(e,n,t)}return n.flags|=1,e=ul(i,a),e.ref=n.ref,e.return=n,n.child=e}function Cf(e,n,l,a,t){if(e!==null){var i=e.memoizedProps;if(Lt(i,a)&&e.ref===n.ref)if(Re=!1,n.pendingProps=a=i,Hr(e,t))(e.flags&131072)!==0&&(Re=!0);else return n.lanes=e.lanes,gl(e,n,t)}return Cr(e,n,l,a,t)}function Of(e,n,l,a){var t=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((n.flags&128)!==0){if(i=i!==null?i.baseLanes|l:l,e!==null){for(a=n.child=e.child,t=0;a!==null;)t=t|a.lanes|a.childLanes,a=a.sibling;a=t&~i}else a=0,n.child=null;return kf(e,n,i,l,a)}if((l&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ls(n,i!==null?i.cachePool:null),i!==null?Mu(n,i):sr(),Ru(n);else return a=n.lanes=536870912,kf(e,n,i!==null?i.baseLanes|l:l,l,a)}else i!==null?(ls(n,i.cachePool),Mu(n,i),Ll(),n.memoizedState=null):(e!==null&&ls(n,null),sr(),Ll());return Ue(e,n,t,l),n.child}function ei(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function kf(e,n,l,a,t){var i=er();return i=i===null?null:{parent:ke._currentValue,pool:i},n.memoizedState={baseLanes:l,cachePool:i},e!==null&&ls(n,null),sr(),Ru(n),e!==null&&fa(e,n,a,!0),n.childLanes=t,null}function ys(e,n){return n=bs({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Mf(e,n,l){return xa(n,e.child,null,l),e=ys(n,n.pendingProps),e.flags|=2,hn(n),n.memoizedState=null,e}function Wv(e,n,l){var a=n.pendingProps,t=(n.flags&128)!==0;if(n.flags&=-129,e===null){if($){if(a.mode==="hidden")return e=ys(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ei(null,e);if(rr(n),(e=je)?(e=ip(e,_n),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_l!==null?{id:Zn,overflow:Kn}:null,retryLane:536870912,hydrationErrors:null},l=mu(e),l.return=n,n.child=l,Le=n,je=null)):e=null,e===null)throw Ol(n);return n.lanes=536870912,null}return ys(n,a)}var i=e.memoizedState;if(i!==null){var c=i.dehydrated;if(rr(n),t)if(n.flags&256)n.flags&=-257,n=Mf(e,n,l);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(d(558));else if(Re||fa(e,n,l,!1),t=(l&e.childLanes)!==0,Re||t){if(Hl.current===null){if(a=be,a!==null&&(c=xd(a,l),c!==0&&c!==i.retryLane))throw i.retryLane=c,ra(e,c),rn(a,e,c),_r;Ls()}n=Mf(e,n,l)}else e=i.treeContext,je=On(c.nextSibling),Le=n,$=!0,Cl=null,_n=!1,e!==null&&xu(n,e),n=ys(n,a),n.flags|=134221824;return n}return e=ul(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Pa(e,n){var l=n.ref;if(l===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof l!="function"&&typeof l!="object")throw Error(d(284));(e===null||e.ref!==l)&&(n.flags|=4194816)}}function Cr(e,n,l,a,t){return pa(n),l=ur(e,n,l,a,void 0,t),a=fr(),e!==null&&!Re?(pr(e,n,t),gl(e,n,t)):($&&a&&$i(n),n.flags|=1,Ue(e,n,l,t),n.child)}function Rf(e,n,l,a,t,i){return pa(n),n.updateQueue=null,l=Uu(n,a,l,t),Du(e),a=fr(),e!==null&&!Re?(pr(e,n,i),gl(e,n,i)):($&&a&&$i(n),n.flags|=1,Ue(e,n,l,i),n.child)}function Df(e,n,l,a,t){if(pa(n),n.stateNode===null){var i=Xa,c=l.contextType;typeof c=="object"&&c!==null&&(i=Ve(c)),i=new l(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ar,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},lr(n),c=l.contextType,i.context=typeof c=="object"&&c!==null?Ve(c):Xa,i.state=n.memoizedState,c=l.getDerivedStateFromProps,typeof c=="function"&&(Er(n,l,c,a),i.state=n.memoizedState),typeof l.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(c=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),c!==i.state&&Ar.enqueueReplaceState(i,i.state,null),Ft(n,a,i,t),Jt(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var o=n.memoizedProps,p=ba(l,o);i.props=p;var b=i.context,N=l.contextType;c=Xa,typeof N=="object"&&N!==null&&(c=Ve(N));var A=l.getDerivedStateFromProps;N=typeof A=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=n.pendingProps!==o,N||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||b!==c)&&Sf(n,i,a,c),Rl=!1;var x=n.memoizedState;i.state=x,Ft(n,a,i,t),Jt(),b=n.memoizedState,o||x!==b||Rl?(typeof A=="function"&&(Er(n,l,A,a),b=n.memoizedState),(p=Rl||bf(n,l,p,a,x,b,c))?(N||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=b),i.props=a,i.state=b,i.context=c,a=p):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,ar(e,n),c=n.memoizedProps,N=ba(l,c),i.props=N,A=n.pendingProps,x=i.context,b=l.contextType,p=Xa,typeof b=="object"&&b!==null&&(p=Ve(b)),o=l.getDerivedStateFromProps,(b=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c!==A||x!==p)&&Sf(n,i,a,p),Rl=!1,x=n.memoizedState,i.state=x,Ft(n,a,i,t),Jt();var j=n.memoizedState;c!==A||x!==j||Rl||e!==null&&e.dependencies!==null&&es(e.dependencies)?(typeof o=="function"&&(Er(n,l,o,a),j=n.memoizedState),(N=Rl||bf(n,l,N,a,x,j,p)||e!==null&&e.dependencies!==null&&es(e.dependencies))?(b||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,j,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,j,p)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=j),i.props=a,i.state=j,i.context=p,a=N):(typeof i.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,Pa(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,l=a&&typeof l.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=xa(n,e.child,null,t),n.child=xa(n,null,l,t)):Ue(e,n,l,t),n.memoizedState=i.state,e=n.child):e=gl(e,n,t),e}function Uf(e,n,l,a){return da(),n.flags|=256,Ue(e,n,l,a),n.child}var Or={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kr(e){return{baseLanes:e,cachePool:Nu()}}function Mr(e,n,l){return e=e!==null?e.childLanes&~l:0,n&&(e|=yn),e}function Hf(e,n,l){var a=n.pendingProps,t=!1,i=(n.flags&128)!==0,c;if((c=i)||(c=e!==null&&e.memoizedState===null?!1:(Ze.current&2)!==0),c&&(t=!0,n.flags&=-129),c=(n.flags&32)!==0,n.flags&=-33,e===null){if($){if(t?Gl(n):Ll(),(e=je)?(e=ip(e,_n),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_l!==null?{id:Zn,overflow:Kn}:null,retryLane:536870912,hydrationErrors:null},l=mu(e),l.return=n,n.child=l,Le=n,je=null)):e=null,e===null)throw Ol(n);return Mo(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,t?(Ll(),t=n.mode,i=bs({mode:"hidden",children:i},t),a=oa(a,t,l,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=kr(l),a.childLanes=Mr(e,c,l),n.memoizedState=Or,ei(null,a)):(Gl(n),Rr(n,i))}var o=e.memoizedState;if(o!==null){var p=o.dehydrated;if(p!==null)return Pv(e,n,i,c,a,p,o,l)}return t?(Ll(),t=a.fallback,i=n.mode,o=e.child,p=o.sibling,a=ul(o,{mode:"hidden",children:a.children}),a.subtreeFlags=o.subtreeFlags&1206910976,p!==null?t=ul(p,t):(t=oa(t,i,l,null),t.flags|=2),t.return=n,a.return=n,a.sibling=t,n.child=a,ei(null,a),a=n.child,t=e.child.memoizedState,t===null?t=kr(l):(i=t.cachePool,i!==null?(o=ke._currentValue,i=i.parent!==o?{parent:o,pool:o}:i):i=Nu(),t={baseLanes:t.baseLanes|l,cachePool:i}),a.memoizedState=t,a.childLanes=Mr(e,c,l),n.memoizedState=Or,ei(e.child,a)):(Gl(n),l=e.child,e=l.sibling,l=ul(l,{mode:"visible",children:a.children}),l.return=n,l.sibling=null,e!==null&&(c=n.deletions,c===null?(n.deletions=[e],n.flags|=16):c.push(e)),n.child=l,n.memoizedState=null,l)}function Rr(e,n){return n=bs({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function bs(e,n){return e=an(22,e,null,n),e.lanes=0,e}function Ss(e,n,l){return xa(n,e.child,null,l),e=Rr(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Pv(e,n,l,a,t,i,c,o){if(l)return n.flags&256?(Gl(n),n.flags&=-257,Ss(e,n,o)):n.memoizedState!==null?(Ll(),n.child=e.child,n.flags|=128,null):(Ll(),i=t.fallback,c=n.mode,t=bs({mode:"visible",children:t.children},c),i=oa(i,c,o,null),i.flags|=2,t.return=n,i.return=n,t.sibling=i,n.child=t,xa(n,e.child,null,o),t=n.child,t.memoizedState=kr(o),t.childLanes=Mr(e,a,o),n.memoizedState=Or,ei(null,t));if(Gl(n),Mo(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var p=a.dgst;return a=p,a!==""&&(t=Error(d(419)),t.stack="",t.digest=a,qt({value:t,source:null,stack:null})),Ss(e,n,o)}if(Re||fa(e,n,o,!1),a=(o&e.childLanes)!==0,Re||a){if(Hl.current!==null)return Ss(e,n,o);if(a=be,a!==null&&(t=xd(a,o),t!==0&&t!==c.retryLane))throw c.retryLane=t,ra(e,t),rn(a,e,t),_r;return ko(i)||Ls(),Ss(e,n,o)}return ko(i)?(n.flags|=192,n.child=e.child,null):(e=c.treeContext,je=On(i.nextSibling),Le=n,$=!0,Cl=null,_n=!1,e!==null&&xu(n,e),n=Rr(n,t.children),n.flags|=134221824,n)}function Gf(e,n,l){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Pi(e.return,n,l)}function Lf(e){for(var n=null;e!==null;){var l=e.alternate;l!==null&&rs(l)===null&&(n=e),e=e.sibling}return n}function js(e,n,l,a,t,i){var c=e.memoizedState;c===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:l,tailMode:t,treeForkCount:i}:(c.isBackwards=n,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=l,c.tailMode=t,c.treeForkCount=i)}function Dr(e){var n=e.child;for(e.child=null;n!==null;){var l=n.sibling;n.sibling=e.child,e.child=n,n=l}}function Ur(e,n,l){var a=n.pendingProps,t=a.revealOrder,i=a.tail;a=a.children;var c=Ze.current;if(n.flags&128)return It(n,c),null;var o=(c&2)!==0;if(o?(c=c&1|2,n.flags|=128):c&=1,It(n,c),t==="backwards"&&e!==null?(Dr(e),Ue(e,n,a,l),Dr(e)):Ue(e,n,a,l),a=$?Yt:0,!o&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Gf(e,l,n);else if(e.tag===19)Gf(e,l,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(t){case"backwards":l=Lf(n.child),l===null?(t=n.child,n.child=null):(t=l.sibling,l.sibling=null,Dr(n)),js(n,!0,t,null,i,a);break;case"unstable_legacy-backwards":for(l=null,t=n.child,n.child=null;t!==null;){if(e=t.alternate,e!==null&&rs(e)===null){n.child=t;break}e=t.sibling,t.sibling=l,l=t,t=e}js(n,!0,l,null,i,a);break;case"together":js(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:l=Lf(n.child),l===null?(t=n.child,n.child=null):(t=l.sibling,l.sibling=null),js(n,!1,t,l,i,a)}return n.child}function Bf(e,n,l){var a=n.pendingProps;return kl(n,n.type,a.value),Ue(e,n,a.children,l),n.child}function gl(e,n,l){if(e!==null&&(n.dependencies=e.dependencies),Xl|=n.lanes,(l&n.childLanes)===0)if(e!==null){if(fa(e,n,l,!1),(l&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(d(153));if(n.child!==null){for(e=n.child,l=ul(e,e.pendingProps),n.child=l,l.return=n;e.sibling!==null;)e=e.sibling,l=l.sibling=ul(e,e.pendingProps),l.return=n;l.sibling=null}return n.child}function Hr(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&es(e)))}function em(e,n,l){switch(n.tag){case 3:Ai(n,n.stateNode.containerInfo),kl(n,ke,e.memoizedState.cache),da();break;case 27:case 5:dc(n);break;case 4:Ai(n,n.stateNode.containerInfo);break;case 10:kl(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,rr(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Gl(n),n.flags|=128,null;a=fa(e,n,l,!1);var t=n.child.childLanes;return a||(l&t)!==0?Hf(e,n,l):(Gl(n),e=gl(e,n,l),e!==null?e.sibling:null)}Gl(n);break;case 19:if(n.flags&128)return Ur(e,n,l);if(t=(e.flags&128)!==0,a=(l&n.childLanes)!==0,a||(fa(e,n,l,!1),a=(l&n.childLanes)!==0),t){if(a)return Ur(e,n,l);n.flags|=128}if(t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),It(n,Ze.current),a)break;return null;case 22:return n.lanes=0,Of(e,n,l,n.pendingProps);case 24:kl(n,ke,e.memoizedState.cache)}return gl(e,n,l)}function Yf(e,n,l){if(e!==null)if(e.memoizedProps!==n.pendingProps)Re=!0;else{if(!Hr(e,l)&&(n.flags&128)===0)return Re=!1,em(e,n,l);Re=(e.flags&131072)!==0}else Re=!1,$&&(n.flags&1048576)!==0&&gu(n,Yt,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ha(n.elementType),n.type=e,typeof e=="function")Vc(e)?(a=ba(e,a),n.tag=1,n=Df(null,n,e,a,l)):(n.tag=0,n=Cr(null,n,e,a,l));else{if(e!=null){var t=e.$$typeof;if(t===D){n.tag=11,n=zf(null,n,e,a,l);break e}else if(t===ye){n.tag=14,n=_f(null,n,e,a,l);break e}else if(t===He){n.tag=10,n.type=e,n=Bf(null,n,l);break e}}throw n=ce(e)||e,Error(d(306,n,""))}}return n;case 0:return Cr(e,n,n.type,n.pendingProps,l);case 1:return a=n.type,t=ba(a,n.pendingProps),Df(e,n,a,t,l);case 3:e:{if(Ai(n,n.stateNode.containerInfo),e===null)throw Error(d(387));a=n.pendingProps;var i=n.memoizedState;t=i.element,ar(e,n),Ft(n,a,null,l);var c=n.memoizedState;if(a=c.cache,kl(n,ke,a),a!==i.cache&&$c(n,[ke],l,!0),Jt(),a=c.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:c.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Uf(e,n,a,l);break e}else if(a!==t){t=En(Error(d(424)),n),qt(t),n=Uf(e,n,a,l);break e}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,je=On(e.firstChild),Le=n,$=!0,Cl=null,_n=!0,l=Cu(n,null,a,l),n.child=l;l;)l.flags=l.flags&-3|134221824,l=l.sibling;else{if(da(),a===t){n=gl(e,n,l);break e}Ue(e,n,a,l)}n=n.child}return n;case 26:return Pa(e,n),e===null?(l=fp(n.type,null,n.pendingProps,null))?n.memoizedState=l:$||(n.stateNode=Q1(n.type,n.pendingProps,Nl.current,n)):n.memoizedState=fp(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return dc(n),e===null&&$&&(a=n.stateNode=rp(n.type,n.pendingProps,Nl.current),Le=n,_n=!0,t=je,Kl(n.type)?(Ro=t,je=On(a.firstChild)):je=t),Ue(e,n,n.pendingProps.children,l),Pa(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&$&&((t=a=je)&&(a=Jm(a,n.type,n.pendingProps,_n),a!==null?(n.stateNode=a,Le=n,je=On(a.firstChild),_n=!1,t=!0):t=!1),t||Ol(n)),dc(n),t=n.type,i=n.pendingProps,c=e!==null?e.memoizedProps:null,a=i.children,To(t,i)?a=null:c!==null&&To(t,c)&&(n.flags|=32),n.memoizedState!==null&&(t=ur(e,n,Xv,null,null,l),gt._currentValue=t),Pa(e,n),Ue(e,n,a,l),n.child;case 6:return e===null&&$&&((e=l=je)&&(l=Fm(l,n.pendingProps,_n),l!==null?(n.stateNode=l,Le=n,je=null,e=!0):e=!1),e||Ol(n)),null;case 13:return Hf(e,n,l);case 4:return Ai(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=xa(n,null,a,l):Ue(e,n,a,l),n.child;case 11:return zf(e,n,n.type,n.pendingProps,l);case 7:return a=n.pendingProps,Pa(e,n),Ue(e,n,a,l),n.child;case 8:return Ue(e,n,n.pendingProps.children,l),n.child;case 12:return Ue(e,n,n.pendingProps.children,l),n.child;case 10:return Bf(e,n,l);case 9:return t=n.type._context,a=n.pendingProps.children,pa(n),t=Ve(t),a=a(t),n.flags|=1,Ue(e,n,a,l),n.child;case 14:return _f(e,n,n.type,n.pendingProps,l);case 15:return Cf(e,n,n.type,n.pendingProps,l);case 19:return Ur(e,n,l);case 31:return Wv(e,n,l);case 22:return Of(e,n,l,n.pendingProps);case 24:return pa(n),a=Ve(ke),e===null?(t=er(),t===null&&(t=be,i=Wc(),t.pooledCache=i,i.refCount++,i!==null&&(t.pooledCacheLanes|=l),t=i),n.memoizedState={parent:a,cache:t},lr(n),kl(n,ke,t)):((e.lanes&l)!==0&&(ar(e,n),Ft(n,null,null,l),Jt()),t=e.memoizedState,i=n.memoizedState,t.parent!==a?(t={parent:a,cache:a},n.memoizedState=t,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=t),kl(n,ke,a)):(a=i.cache,kl(n,ke,a),a!==t.cache&&$c(n,[ke],l,!0))),Ue(e,n,n.pendingProps.children,l),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:$&&$i(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Pa(e,n),Ue(e,n,a.children,l),n.child;case 29:throw n.pendingProps}throw Error(d(156,n.tag))}function xl(e){e.flags|=4}function Gr(e,n,l,a,t){var i;if((i=(e.mode&32)!==0)&&(i=l===null?hp(n,a):hp(n,a)&&(a.src!==l.src||a.srcSet!==l.srcSet)),i){if(e.flags|=16777216,(t&335544128)===t)if(e.stateNode.complete)e.flags|=8192;else if(j1())e.flags|=8192;else throw ga=ts,nr}else e.flags&=-16777217}function qf(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gp(n))if(j1())e.flags|=8192;else throw ga=ts,nr}function ws(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?md():536870912,e.lanes|=n,tt|=n)}function ni(e,n){if(!$)switch(e.tailMode){case"visible":break;case"collapsed":for(var l=e.tail,a=null;l!==null;)l.alternate!==null&&(a=l),l=l.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e.tail=null:l.sibling=null}}function we(e){var n=e.alternate!==null&&e.alternate.child===e.child,l=0,a=0;if(n)for(var t=e.child;t!==null;)l|=t.lanes|t.childLanes,a|=t.subtreeFlags&1206910976,a|=t.flags&1206910976,t.return=e,t=t.sibling;else for(t=e.child;t!==null;)l|=t.lanes|t.childLanes,a|=t.subtreeFlags,a|=t.flags,t.return=e,t=t.sibling;return e.subtreeFlags|=a,e.childLanes=l,n}function nm(e,n,l){var a=n.pendingProps;switch(Kc(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return we(n),null;case 1:return we(n),null;case 3:return l=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),vl(ke),Ca(),l.pendingContext&&(l.context=l.pendingContext,l.pendingContext=null),(e===null||e.child===null)&&(Za(n)?xl(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Fc())),we(n),null;case 26:var t=n.type,i=n.memoizedState;return e===null?(xl(n),i!==null?(we(n),qf(n,i)):(we(n),Gr(n,t,null,a,l))):i?i!==e.memoizedState?(xl(n),we(n),qf(n,i)):(we(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&xl(n),we(n),Gr(n,t,e,a,l)),null;case 27:if(zi(n),l=Nl.current,t=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&xl(n);else{if(!a){if(n.stateNode===null)throw Error(d(166));return we(n),n.subtreeFlags&=-33554433,null}e=Vn.current,Za(n)?yu(n):(e=rp(t,a,l),n.stateNode=e,xl(n))}return we(n),n.subtreeFlags&=-33554433,null;case 5:if(zi(n),t=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&xl(n);else{if(!a){if(n.stateNode===null)throw Error(d(166));return we(n),n.subtreeFlags&=-33554433,null}if(i=Vn.current,Za(n))yu(n);else{var c=fi(Nl.current);switch(i){case 1:i=c.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:i=c.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":i=c.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":i=c.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":i=c.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?c.createElement(t,{is:a.is}):c.createElement(t)}}i[Xe]=n,i[ln]=a;e:for(c=n.child;c!==null;){if(c.tag===5||c.tag===6)i.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===n)break e;for(;c.sibling===null;){if(c.return===null||c.return===n)break e;c=c.return}c.sibling.return=c.return,c=c.sibling}n.stateNode=i;e:switch(Je(i,t,a),t){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&xl(n)}}return we(n),n.subtreeFlags&=-33554433,Gr(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,l),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&xl(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(d(166));if(e=Nl.current,Za(n)){if(e=n.stateNode,l=n.memoizedProps,a=null,t=Le,t!==null)switch(t.tag){case 27:case 5:a=t.memoizedProps}e[Xe]=n,e=!!(e.nodeValue===l||a!==null&&a.suppressHydrationWarning===!0||Y1(e.nodeValue,l)),e||Ol(n,!0)}else e=fi(e).createTextNode(a),e[Xe]=n,n.stateNode=e}return we(n),null;case 31:if(l=n.memoizedState,e===null||e.memoizedState!==null){if(a=Za(n),l!==null){if(e===null){if(!a)throw Error(d(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(d(557));e[Xe]=n}else da(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;we(n),e=!1}else l=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),e=!0;if(!e)return n.flags&256?(hn(n),n):(hn(n),null);if((n.flags&128)!==0)throw Error(d(558))}return we(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(t=Za(n),a!==null&&a.dehydrated!==null){if(e===null){if(!t)throw Error(d(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(d(317));t[Xe]=n}else da(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;we(n),t=!1}else t=Fc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),t=!0;if(!t)return n.flags&256?(hn(n),n):(hn(n),null)}return hn(n),(n.flags&128)!==0?(n.lanes=l,n):(l=a!==null,e=e!==null&&e.memoizedState!==null,l&&(a=n.child,t=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(t=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==t&&(a.flags|=2048)),l!==e&&l&&(n.child.flags|=8192),ws(n,n.updateQueue),we(n),null);case 4:return Ca(),e===null&&bo(n.stateNode.containerInfo),n.flags|=67108864,we(n),null;case 10:return vl(n.type),we(n),null;case 19:if(or(n),a=n.memoizedState,a===null)return we(n),null;if(t=(n.flags&128)!==0,i=a.rendering,i===null)if(t)ni(a,!1);else{if(Ce!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(i=rs(e),i!==null){for(n.flags|=128,ni(a,!1),e=i.updateQueue,n.updateQueue=e,ws(n,e),n.subtreeFlags=0,e=l,l=n.child;l!==null;)vu(l,e),l=l.sibling;return It(n,Ze.current&1|2),$&&fl(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&un()>Ds&&(n.flags|=128,t=!0,ni(a,!1),n.lanes=4194304)}else{if(!t)if(e=rs(i),e!==null){if(n.flags|=128,t=!0,e=e.updateQueue,n.updateQueue=e,ws(n,e),ni(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!$)return we(n),null}else 2*un()-a.renderingStartTime>Ds&&l!==536870912&&(n.flags|=128,t=!0,ni(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(l=e;l!==null;){if(l.alternate!==null){l=!1;break e}l=l.sibling}l=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=un(),e.sibling=null,i=Ze.current,i=t?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!l||$?It(n,i):(l=i,Se(Qe,n),Se(Ze,l),Ie===null&&(Ie=n)),$&&fl(n,a.treeForkCount),e}return we(n),null;case 22:case 23:return hn(n),cr(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?(l&536870912)!==0&&(n.flags&128)===0&&(we(n),n.subtreeFlags&6&&(n.flags|=8192)):we(n),l=n.updateQueue,l!==null&&ws(n,l.retryQueue),l=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==l&&(n.flags|=2048),e!==null&&qe(ma),null;case 24:return l=null,e!==null&&(l=e.memoizedState.cache),n.memoizedState.cache!==l&&(n.flags|=2048),vl(ke),we(n),null;case 25:return null;case 30:return n.flags|=33554432,we(n),null}throw Error(d(156,n.tag))}function lm(e,n){switch(Kc(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return vl(ke),Ca(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return zi(n),null;case 31:if(n.memoizedState!==null){if(hn(n),n.alternate===null)throw Error(d(340));da()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(hn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(d(340));da()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return or(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Ca(),null;case 10:return vl(n.type),null;case 22:case 23:return hn(n),cr(),e!==null&&qe(ma),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return vl(ke),null;case 25:return null;default:return null}}function Xf(e,n){switch(Kc(n),n.tag){case 3:vl(ke),Ca();break;case 26:case 27:case 5:zi(n);break;case 4:Ca();break;case 31:n.memoizedState!==null&&hn(n);break;case 13:hn(n);break;case 19:or(n);break;case 10:vl(n.type);break;case 22:case 23:hn(n),cr(),e!==null&&qe(ma);break;case 24:vl(ke)}}function li(e,n){try{var l=n.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var t=a.next;l=t;do{if((l.tag&e)===e){a=void 0;var i=l.create,c=l.inst;a=i(),c.destroy=a}l=l.next}while(l!==t)}}catch(o){he(n,n.return,o)}}function Bl(e,n,l){try{var a=n.updateQueue,t=a!==null?a.lastEffect:null;if(t!==null){var i=t.next;a=i;do{if((a.tag&e)===e){var c=a.inst,o=c.destroy;if(o!==void 0){c.destroy=void 0,t=n;var p=l,b=o;try{b()}catch(N){he(t,p,N)}}}a=a.next}while(a!==i)}}catch(N){he(n,n.return,N)}}function Vf(e){var n=e.updateQueue;if(n!==null){var l=e.stateNode;try{ku(n,l)}catch(a){he(e,e.return,a)}}}function Qf(e,n,l){l.props=ba(e.type,e.memoizedProps),l.state=e.memoizedState;try{l.componentWillUnmount()}catch(a){he(e,n,a)}}function Jn(e,n){try{var l=e.ref;if(l!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var t=e.stateNode,i=ol(e.memoizedProps,t);(t.ref===null||t.ref.name!==i)&&(t.ref=W1(i)),a=t.ref;break;case 7:if(e.stateNode===null){var c=new Sn(e);w(e.child,!1,Zm,c,void 0,void 0),e.stateNode=c}a=e.stateNode;break;default:a=e.stateNode}typeof l=="function"?e.refCleanup=l(a):l.current=a}}catch(o){he(e,n,o)}}function Ke(e,n){var l=e.ref,a=e.refCleanup;if(l!==null)if(typeof a=="function")try{a()}catch(t){he(e,n,t)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof l=="function")try{l(null)}catch(t){he(e,n,t)}else l.current=null}function Ns(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var l=0;l<n.length;l++)tp(e.stateNode,n[l])}function Zf(e){for(var n=e.return;n!==null&&(Br(n)&&tp(e.stateNode,n.stateNode),!Lr(n));)n=n.return}function ai(e){for(var n=e.return;n!==null&&(Br(n)&&Km(e.stateNode,n.stateNode),!Lr(n));)n=n.return}function Lr(e){return e.tag===5||e.tag===3||e.tag===27}function Br(e){return e&&e.tag===7&&e.stateNode!==null}function Yr(e){var n=e.type,l=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break e;case"img":l.src?a.src=l.src:l.srcSet&&(a.srcset=l.srcSet)}}catch(t){he(e,e.return,t)}}function qr(e,n,l){try{var a=e.stateNode;zm(a,e.type,l,n),a[ln]=n}catch(t){he(e,e.return,t)}}function Kf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Kl(e.type)||e.tag===4}function Xr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Kf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Kl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vr(e,n,l,a){var t=e.tag;if(t===5||t===6)t=e.stateNode,n?(l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l).insertBefore(t,n):(n=l.nodeType===9?l.body:l.nodeName==="HTML"?l.ownerDocument.body:l,n.appendChild(t),l=l._reactRootContainer,l!=null||n.onclick!==null||(n.onclick=Qn)),Ns(e,a),re=!0;else if(t!==4&&(t===27&&(Ns(e,a),a=null,Kl(e.type)&&(l=e.stateNode,n=null)),e=e.child,e!==null))for(Vr(e,n,l,a),e=e.sibling;e!==null;)Vr(e,n,l,a),e=e.sibling}function Ts(e,n,l,a){var t=e.tag;if(t===5||t===6)t=e.stateNode,n?l.insertBefore(t,n):l.appendChild(t),Ns(e,a),re=!0;else if(t!==4&&(t===27&&(Ns(e,a),a=null,Kl(e.type)&&(l=e.stateNode)),e=e.child,e!==null))for(Ts(e,n,l,a),e=e.sibling;e!==null;)Ts(e,n,l,a),e=e.sibling}function Jf(e){var n=e.stateNode,l=e.memoizedProps;try{for(var a=e.type,t=n.attributes;t.length;)n.removeAttributeNode(t[0]);Je(n,a,l),n[Xe]=e,n[ln]=l}catch(i){he(e,e.return,i)}}var Es=!1,gn=null;function Ff(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Es=!0)}var Fn=null;function If(){var e=Fn;return Fn=null,e}var tn=0;function et(e,n,l,a,t){return tn=0,$f(e.child,n,l,a,t)}function $f(e,n,l,a,t){for(var i=!1;e!==null;){if(e.tag===5){var c=e.stateNode;if(a!==null){var o=zo(c);a.push(o),o.view&&(i=!0)}else i||zo(c).view&&(i=!0);Es=!0,I1(c,tn===0?n:n+"_"+tn,l),tn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||$f(e.child,n,l,a,t)&&(i=!0));e=e.sibling}return i}function In(e,n){for(;e!==null;)e.tag===5?$1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||In(e.child,n)),e=e.sibling}function As(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(As(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(d(544));var l=n.name;n=dl(n.default,n.share),n!=="none"&&(et(e,l,n,null,!1)||In(e.child,!1))}e=e.sibling}}function Qr(e,n){if(e.tag===30){var l=e.stateNode,a=e.memoizedProps,t=ol(a,l),i=dl(a.default,l.paired?a.share:a.enter);i!=="none"?et(e,t,i,null,!1)?(As(e),l.paired||n||rt(e,a.onEnter)):In(e.child,!1):As(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qr(e,n),e=e.sibling;else As(e)}function Zr(e){if(gn!==null&&gn.size!==0){var n=gn;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var l=e.memoizedProps,a=l.name;if(a!=null&&a!=="auto"){var t=n.get(a);if(t!==void 0){var i=dl(l.default,l.share);if(i!=="none"&&(et(e,a,i,null,!1)?(i=e.stateNode,t.paired=i,i.paired=t,rt(e,l.onShare)):In(e.child,!1)),n.delete(a),n.size===0)break}}}Zr(e)}e=e.sibling}}}function Kr(e){if(e.tag===30){var n=e.memoizedProps,l=ol(n,e.stateNode),a=gn!==null?gn.get(l):void 0,t=dl(n.default,a!==void 0?n.share:n.exit);t!=="none"&&(et(e,l,t,null,!1)?a!==void 0?(t=e.stateNode,a.paired=t,t.paired=a,gn.delete(l),rt(e,n.onShare)):rt(e,n.onExit):In(e.child,!1)),gn!==null&&Zr(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Kr(e),e=e.sibling;else gn!==null&&Zr(e)}function Wf(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=ol(n,e.stateNode);n=dl(n.default,n.update),e.flags&=-5,n!=="none"&&et(e,l,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Wf(e);e=e.sibling}}function Jr(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,In(e.child,!1))}Jr(e)}e=e.sibling}}function zs(e){if(e.tag===30)e.stateNode.paired=null,In(e.child,!1),Jr(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zs(e),e=e.sibling;else Jr(e)}function Pf(e){for(e=e.child;e!==null;)e.tag===30?In(e.child,!1):(e.subtreeFlags&33554432)!==0&&Pf(e),e=e.sibling}function Fr(e,n,l,a,t,i,c){for(var o=!1;n!==null;){if(n.tag===5){var p=n.stateNode;if(i!==null&&tn<i.length){var b=i[tn],N=zo(p);(b.view||N.view)&&(o=!0);var A;if(A=(e.flags&4)===0)if(N.clip)A=!0;else{A=b.rect;var x=N.rect;A=A.y!==x.y||A.x!==x.x||A.height!==x.height||A.width!==x.width}A&&(e.flags|=4),N.abs?N=!b.abs:(b=b.rect,N=N.rect,N=b.height!==N.height||b.width!==N.width),N&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&I1(p,tn===0?l:l+"_"+tn,t),o&&(e.flags&4)!==0||(Fn===null&&(Fn=[]),Fn.push(p,tn===0?a:a+"_"+tn,n.memoizedProps)),tn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&c?e.flags|=n.flags&32:Fr(e,n.child,l,a,t,i,c)&&(o=!0));n=n.sibling}return o}function e1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var l=e.memoizedProps,a=e.stateNode,t=ol(l,a),i=dl(l.default,l.update),c;c=e.memoizedState,e.memoizedState=null,a=e;var o=e.child;tn=0,t=Fr(a,o,t,t,i,c,!1),(e.flags&4)!==0&&t&&rt(e,l.onUpdate)}else(e.subtreeFlags&33554432)!==0&&e1(e);e=e.sibling}}var Be=!1,ve=!1,$n=!1,Ir=!1,n1=typeof WeakSet=="function"?WeakSet:Set,Ye=null,Wn=!1,ti=!1,_s=!1,$r=!1;function am(e,n,l){if(e=e.containerInfo,wo=xt,e=tu(e),Hc(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var t=a.getSelection&&a.getSelection();if(t&&t.rangeCount!==0){a=t.anchorNode;var i=t.anchorOffset,c=t.focusNode;t=t.focusOffset;try{a.nodeType,c.nodeType}catch{a=null;break e}var o=0,p=-1,b=-1,N=0,A=0,x=e,j=null;n:for(;;){for(var k;x!==a||i!==0&&x.nodeType!==3||(p=o+i),x!==c||t!==0&&x.nodeType!==3||(b=o+t),x.nodeType===3&&(o+=x.nodeValue.length),(k=x.firstChild)!==null;)j=x,x=k;for(;;){if(x===e)break n;if(j===a&&++N===i&&(p=o),j===c&&++A===t&&(b=o),(k=x.nextSibling)!==null)break;x=j,j=x.parentNode}x=k}a=p===-1||b===-1?null:{start:p,end:b}}else a=null}a=a||{start:0,end:0}}else a=null;for(No={focusedElem:e,selectionRange:a},xt=!1,l=(l&335544064)===l,Ye=n,n=l?9270:1024;Ye!==null;){if(e=Ye,l&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)l&&Kr(a[i]);if(e.alternate===null&&(e.flags&2)!==0)l&&Ff(e),Cs(l);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&l&&Kr(a),Cs(l);continue}else if(a!==null&&a.memoizedState!==null){l&&Ff(e),Cs(l);continue}}a=e.child,(e.subtreeFlags&n)!==0&&a!==null?(a.return=e,Ye=a):(l&&Wf(e),Cs(l))}}gn=null}function Cs(e){for(;Ye!==null;){var n=Ye,l=e,a=n.alternate,t=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((t&1024)!==0&&a!==null){l=void 0,t=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var c=ba(n.type,t);l=i.getSnapshotBeforeUpdate(c,a),i.__reactInternalSnapshotBeforeUpdate=l}catch(o){he(n,n.return,o)}}break;case 3:if((t&1024)!==0){if(a=n.stateNode.containerInfo,l=a.nodeType,l===9)Oo(a);else if(l===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Oo(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:l&&a!==null&&(l=ol(a.memoizedProps,a.stateNode),t=n.memoizedProps,t=dl(t.default,t.update),t!=="none"&&et(a,l,t,a.memoizedState=[],!0));break;default:if((t&1024)!==0)throw Error(d(163))}if(a=n.sibling,a!==null){a.return=n.return,Ye=a;break}Ye=n.return}}function l1(e,n,l){var a=l.flags;switch(l.tag){case 0:case 11:case 15:Pn(e,l),a&4&&li(5,l);break;case 1:if(Pn(e,l),a&4)if(e=l.stateNode,n===null)try{e.componentDidMount()}catch(c){he(l,l.return,c)}else{var t=ba(l.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(t,n,e.__reactInternalSnapshotBeforeUpdate)}catch(c){he(l,l.return,c)}}a&64&&Vf(l),a&512&&Jn(l,l.return);break;case 3:if(Pn(e,l),a&64&&(e=l.updateQueue,e!==null)){if(n=null,l.child!==null)switch(l.child.tag){case 27:case 5:n=l.child.stateNode;break;case 1:n=l.child.stateNode}try{ku(e,n)}catch(c){he(l,l.return,c)}}break;case 27:n===null&&a&4&&Jf(l);case 26:case 5:Pn(e,l),n===null&&a&4&&Yr(l),a&512&&Jn(l,l.return);break;case 12:Pn(e,l);break;case 31:Pn(e,l),a&4&&s1(e,l);break;case 13:Pn(e,l),a&4&&c1(e,l),a&64&&(e=l.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(l=mm.bind(null,l),Im(e,l))));break;case 22:if(a=l.memoizedState!==null||Be,!a){var i=n!==null&&n.memoizedState!==null||ve;n=Be,t=ve,Be=a,(ve=i)&&!t?(a=2,(l.subtreeFlags&8772)!==0&&(a|=1),Hn(e,l,a)):Pn(e,l),Be=n,ve=t}break;case 30:Pn(e,l),a&512&&Jn(l,l.return);break;case 7:a&512&&Jn(l,l.return);default:Pn(e,l)}}function Wr(e,n){for(e=e.child;e!==null;)a1(e,n),e=e.sibling}function a1(e,n){switch(e.tag){case 5:case 26:try{var l=e.stateNode;if(n){var a=l.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var t=e.stateNode,i=e.memoizedProps.style,c=i!=null&&i.hasOwnProperty("display")?i.display:null;t.style.display=c==null||typeof c=="boolean"?"":(""+c).trim()}}catch(p){he(e,e.return,p)}Pr(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,re=!0}catch(p){he(e,e.return,p)}break;case 18:try{var o=e.stateNode;n?F1(o,!0):F1(e.stateNode,!1)}catch(p){he(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&Wr(e,n);break;default:Wr(e,n)}}function Pr(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var l=e,a=n;switch(l.tag){case 4:a1(l,a);break e;case 22:l.memoizedState===null&&Pr(l,a);break e;default:Pr(l,a)}}e=e.sibling}}function t1(e){var n=e.alternate;n!==null&&(e.alternate=null,t1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Di(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ne=null,sn=!1;function Dn(e,n,l){for(l=l.child;l!==null;)i1(e,n,l),l=l.sibling}function i1(e,n,l){if(fn&&typeof fn.onCommitFiberUnmount=="function")try{fn.onCommitFiberUnmount(At,l)}catch{}switch(l.tag){case 26:ve||Ke(l,n),Dn(e,n,l),l.memoizedState?l.memoizedState.count--:l.stateNode&&!ve&&(l=l.stateNode,l.parentNode.removeChild(l));break;case 27:ve||Ke(l,n),ai(l);var a=Ne,t=sn;Kl(l.type)&&(Ne=l.stateNode,sn=!1),Dn(e,n,l),op(l.stateNode,l.type,l.memoizedProps),Ne=a,sn=t;break;case 5:ve||Ke(l,n),ai(l);case 6:if(l.tag===6&&ai(l),a=Ne,t=sn,Ne=null,Dn(e,n,l),Ne=a,sn=t,Ne!==null)if(sn)try{(Ne.nodeType===9?Ne.body:Ne.nodeName==="HTML"?Ne.ownerDocument.body:Ne).removeChild(l.stateNode),re=!0}catch(i){he(l,n,i)}else try{Ne.removeChild(l.stateNode),re=!0}catch(i){he(l,n,i)}break;case 18:Ne!==null&&(sn?(e=Ne,J1(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,l.stateNode),yt(e)):J1(Ne,l.stateNode));break;case 4:a=Ne,t=sn,Ne=l.stateNode.containerInfo,sn=!0,Dn(e,n,l),Ne=a,sn=t;break;case 0:case 11:case 14:case 15:Bl(2,l,n),ve||Bl(4,l,n),Dn(e,n,l);break;case 1:ve||(Ke(l,n),a=l.stateNode,typeof a.componentWillUnmount=="function"&&Qf(l,n,a)),Dn(e,n,l);break;case 21:Dn(e,n,l);break;case 22:ve=(a=ve)||l.memoizedState!==null,Dn(e,n,l),ve=a;break;case 30:Ke(l,n),Dn(e,n,l);break;case 7:ve||Ke(l,n),Dn(e,n,l);break;default:Dn(e,n,l)}}function s1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yt(e)}catch(l){he(n,n.return,l)}}}function c1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yt(e)}catch(l){he(n,n.return,l)}}function tm(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new n1),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new n1),n;default:throw Error(d(435,e.tag))}}function Os(e,n){var l=tm(e);n.forEach(function(a){if(!l.has(a)){l.add(a);var t=hm.bind(null,e,a);a.then(t,t)}})}function en(e,n,l){var a=n.deletions;if(a!==null)for(var t=0;t<a.length;t++){var i=a[t],c=e,o=n,p=o;e:for(;p!==null;){switch(p.tag){case 27:if(Kl(p.type)){Ne=p.stateNode,sn=!1;break e}break;case 5:Ne=p.stateNode,sn=!1;break e;case 3:case 4:Ne=p.stateNode.containerInfo,sn=!0;break e}p=p.return}if(Ne===null)throw Error(d(160));i1(c,o,i),Ne=null,sn=!1,c=i.alternate,c!==null&&(c.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)r1(n,e,l),n=n.sibling}var Un=null;function r1(e,n,l){var a=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(t&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var c=a[i];c.ref.impl=c.nextImpl}en(n,e,l),nn(e),t&4&&(Bl(3,e,e.return),li(3,e),Bl(5,e,e.return));break;case 1:en(n,e,l),nn(e),t&512&&(ve||a===null||Ke(a,a.return)),t&64&&Be&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(l=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=l===null?n:l.concat(n))));break;case 26:if(i=Un,en(n,e,l),nn(e),t&512&&(ve||a===null||Ke(a,a.return)),t&4)if(t=a!==null?a.memoizedState:null,l=e.memoizedState,a===null)if(l===null)if(e.stateNode===null)if(Be)e.stateNode=Q1(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,l=e.memoizedProps,t=i.ownerDocument||i;n:switch(n){case"title":a=t.getElementsByTagName("title")[0],(!a||a[Ct]||a[Xe]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=t.createElement(n),t.head.insertBefore(a,t.querySelector("head > title"))),Je(a,n,l),a[Xe]=e,Ge(a),n=a;break e;case"link":if(i=mp("link","href",t).get(n+(l.href||""))){for(c=0;c<i.length;c++)if(a=i[c],a.getAttribute("href")===(l.href==null||l.href===""?null:l.href)&&a.getAttribute("rel")===(l.rel==null?null:l.rel)&&a.getAttribute("title")===(l.title==null?null:l.title)&&a.getAttribute("crossorigin")===(l.crossOrigin==null?null:l.crossOrigin)){i.splice(c,1);break n}}a=t.createElement(n),Je(a,n,l),t.head.appendChild(a);break;case"meta":if(i=mp("meta","content",t).get(n+(l.content||""))){for(c=0;c<i.length;c++)if(a=i[c],a.getAttribute("content")===(l.content==null?null:""+l.content)&&a.getAttribute("name")===(l.name==null?null:l.name)&&a.getAttribute("property")===(l.property==null?null:l.property)&&a.getAttribute("http-equiv")===(l.httpEquiv==null?null:l.httpEquiv)&&a.getAttribute("charset")===(l.charSet==null?null:l.charSet)){i.splice(c,1);break n}}a=t.createElement(n),Je(a,n,l),t.head.appendChild(a);break;default:throw Error(d(468,n))}a[Xe]=e,Ge(a),n=a}e.stateNode=n}else Be||Go(i,e.type,e.stateNode);else e.stateNode=vp(i,l,e.memoizedProps);else t!==l?(t===null?(n=a.stateNode,n===null||ve||n.parentNode.removeChild(n)):t.count--,l===null?Be||Go(i,e.type,e.stateNode):vp(i,l,e.memoizedProps)):l===null&&e.stateNode!==null&&qr(e,e.memoizedProps,a.memoizedProps);break;case 27:en(n,e,l),nn(e),t&512&&(ve||a===null||Ke(a,a.return)),a!==null&&t&4&&qr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=$n,$n=!1,en(n,e,l),$n=i,nn(e),t&512&&(ve||a===null||Ke(a,a.return)),e.flags&32){n=e.stateNode;try{Ua(n,""),re=!0}catch(N){he(e,e.return,N)}}t&4&&e.stateNode!=null&&(n=e.memoizedProps,qr(e,n,a!==null?a.memoizedProps:n)),t&1024&&(Ir=!0);break;case 6:if(en(n,e,l),nn(e),t&4){if(e.stateNode===null)throw Error(d(162));n=e.memoizedProps,l=e.stateNode;try{l.nodeValue=n,re=!0}catch(N){he(e,e.return,N)}}break;case 3:if(re=!1,Zs=null,i=Un,Un=pi(n.containerInfo),en(n,e,l),Un=i,nn(e),t&4&&a!==null&&a.memoizedState.isDehydrated)try{yt(n.containerInfo)}catch(N){he(e,e.return,N)}Ir&&(Ir=!1,o1(e)),re=!1;break;case 4:t=$n,$n=Be,a=zd(),i=Un,Un=pi(e.stateNode.containerInfo),en(n,e,l),nn(e),Un=i,re&&ti&&(_s=!0),re=a,$n=t;break;case 12:en(n,e,l),nn(e);break;case 31:en(n,e,l),nn(e),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Os(e,n)));break;case 13:en(n,e,l),nn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Rs=un()),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Os(e,n)));break;case 22:i=e.memoizedState!==null,c=a!==null&&a.memoizedState!==null;var o=Be,p=ve,b=$n;Be=o||i,$n=b||i,ve=p||c,en(n,e,l),ve=p,$n=b,Be=o,nn(e),t&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||c||Be||ve||(n=c||ve,l=Be,a=ve,Be=i||Be,ve=n,Yl(e,2),Be=l,ve=a),!i&&$n||Wr(e,i)),t&4&&(n=e.updateQueue,n!==null&&(l=n.retryQueue,l!==null&&(n.retryQueue=null,Os(e,l))));break;case 19:en(n,e,l),nn(e),t&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Os(e,n)));break;case 30:t&512&&(ve||a===null||Ke(a,a.return)),t=zd(),i=ti,c=(l&335544064)===l,o=e.memoizedProps,ti=c&&dl(o.default,o.update)!=="none",en(n,e,l),nn(e),c&&a!==null&&re&&(e.flags|=4),ti=i,re=t;break;case 21:break;case 7:t&512&&(ve||a===null||Ke(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:en(n,e,l),nn(e)}}function nn(e){var n=e.flags;if(n&2){try{for(var l,a=e.return;a!==null;){if(Kf(a)){l=a;break}a=a.return}a=null;for(var t=e.return;t!==null;){if(Br(t)){var i=t.stateNode;a===null?a=[i]:a.push(i)}if(Lr(t))break;t=t.return}var c=a;if(l==null)throw Error(d(160));switch(l.tag){case 27:var o=l.stateNode,p=Xr(e);Ts(e,p,o,c);break;case 5:var b=l.stateNode;l.flags&32&&(Ua(b,""),l.flags&=-33);var N=Xr(e);Ts(e,N,b,c);break;case 3:case 4:var A=l.stateNode.containerInfo,x=Xr(e);Vr(e,x,A,c);break;default:throw Error(d(161))}}catch(j){he(e,e.return,j)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function o1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;o1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,xt=!0,n.reset(),xt=!1),e=e.sibling}}function nt(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)d1(n,e),n=n.sibling;else e1(n)}function d1(e,n){var l=e.alternate;if(l===null)Qr(e,!1);else switch(e.tag){case 3:if($r=Wn=!1,If(),nt(n,e),!Wn&&!_s){if(e=Fn,e!==null)for(var a=0;a<e.length;a+=3){l=e[a];var t=e[a+1];$1(l,e[a+2]),l=l.ownerDocument.documentElement,l!==null&&l.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+t+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),$r=!0}Fn=null;break;case 5:nt(n,e);break;case 4:a=Wn,Wn=!1,nt(n,e),Wn&&(_s=!0),Wn=a;break;case 22:e.memoizedState===null&&(l.memoizedState!==null?Qr(e,!1):nt(n,e));break;case 30:a=Wn,t=If(),Wn=!1,nt(n,e),Wn&&(e.flags|=4);var i=e.memoizedProps,c=e.stateNode;n=ol(i,c),c=ol(l.memoizedProps,c);var o=dl(i.default,i.update);o==="none"?n=!1:(i=l.memoizedState,l.memoizedState=null,l=e.child,tn=0,n=Fr(e,l,n,c,o,i,!0),tn!==(i===null?0:i.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(rt(e,e.memoizedProps.onUpdate),Fn=t):t!==null&&(t.push.apply(t,Fn),Fn=t),Wn=(e.flags&32)!==0?!0:a;break;default:nt(n,e)}}function Pn(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)l1(e,n.alternate,n),n=n.sibling}function Yl(e,n){for(e=e.child;e!==null;){var l=e,a=n;switch(l.tag){case 0:case 11:case 14:case 15:Bl(4,l,l.return),Yl(l,a);break;case 1:Ke(l,l.return);var t=l.stateNode;typeof t.componentWillUnmount=="function"&&Qf(l,l.return,t),Yl(l,a);break;case 27:(a&2)!==0&&op(l.stateNode,l.type,l.memoizedProps);case 5:Ke(l,l.return),l.tag!==5&&l.tag!==27||ai(l),Yl(l,a);break;case 6:ai(l);break;case 26:Ke(l,l.return),t=l.stateNode,l.memoizedState!==null||t===null||ve||t.parentNode.removeChild(t),Yl(l,a);break;case 22:l.memoizedState===null&&Yl(l,a);break;case 30:Ke(l,l.return),Yl(l,a);break;case 7:Ke(l,l.return);default:Yl(l,a)}e=e.sibling}}function Hn(e,n,l){for(l=(n.subtreeFlags&8772)!==0?l:l&-2,n=n.child;n!==null;){var a=n.alternate,t=e,i=n,c=i.flags,o=(l&1)!==0;switch(i.tag){case 0:case 11:case 15:Hn(t,i,l),li(4,i);break;case 1:if(Hn(t,i,l),a=i,t=a.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(N){he(a,a.return,N)}if(a=i,t=a.updateQueue,t!==null){var p=a.stateNode;try{var b=t.shared.hiddenCallbacks;if(b!==null)for(t.shared.hiddenCallbacks=null,t=0;t<b.length;t++)Ou(b[t],p)}catch(N){he(a,a.return,N)}}o&&c&64&&Vf(i),Jn(i,i.return);break;case 27:(l&2)!==0&&Jf(i);case 5:i.tag!==5&&i.tag!==27||Zf(i),Hn(t,i,l),o&&a===null&&c&4&&Yr(i),Jn(i,i.return);break;case 6:Zf(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||Be||Go(pi(p.ownerDocument),i.type,p),Hn(t,i,l),o&&a===null&&c&4&&Yr(i),Jn(i,i.return);break;case 12:Hn(t,i,l);break;case 31:Hn(t,i,l),o&&c&4&&s1(t,i);break;case 13:Hn(t,i,l),o&&c&4&&c1(t,i);break;case 22:i.memoizedState===null&&Hn(t,i,l),Jn(i,i.return);break;case 30:Hn(t,i,l),Jn(i,i.return);break;case 7:Jn(i,i.return);default:Hn(t,i,l)}n=n.sibling}}function eo(e,n){var l=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==l&&(e!=null&&e.refCount++,l!=null&&Xt(l))}function no(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Xt(e))}function Cn(e,n,l,a){var t=(l&335544064)===l;if(n.subtreeFlags&(t?10262:10256))for(n=n.child;n!==null;)u1(e,n,l,a),n=n.sibling;else t&&Pf(n)}function u1(e,n,l,a){var t=(l&335544064)===l;t&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&zs(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Cn(e,n,l,a),i&2048&&li(9,n);break;case 1:Cn(e,n,l,a);break;case 3:Cn(e,n,l,a),t&&$r&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&Xt(i)));break;case 12:if(i&2048){Cn(e,n,l,a),i=n.stateNode;try{var c=n.memoizedProps,o=c.id,p=c.onPostCommit;typeof p=="function"&&p(o,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(b){he(n,n.return,b)}}else Cn(e,n,l,a);break;case 31:Cn(e,n,l,a);break;case 13:Cn(e,n,l,a);break;case 23:break;case 22:c=n.stateNode,o=n.alternate,n.memoizedState!==null?(t&&o!==null&&o.memoizedState===null&&zs(o),c._visibility&2?Cn(e,n,l,a):ii(e,n)):(t&&o!==null&&o.memoizedState!==null&&zs(n),c._visibility&2?Cn(e,n,l,a):(c._visibility|=2,lt(e,n,l,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&eo(o,n);break;case 24:Cn(e,n,l,a),i&2048&&no(n.alternate,n);break;case 30:t&&(i=n.alternate,i!==null&&(In(i.child,!0),In(n.child,!0))),Cn(e,n,l,a);break;default:Cn(e,n,l,a)}}function lt(e,n,l,a,t){for(t=t&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,c=n,o=l,p=a,b=c.flags;switch(c.tag){case 0:case 11:case 15:lt(i,c,o,p,t),li(8,c);break;case 23:break;case 22:var N=c.stateNode;c.memoizedState!==null?N._visibility&2?lt(i,c,o,p,t):ii(i,c):(N._visibility|=2,lt(i,c,o,p,t)),t&&b&2048&&eo(c.alternate,c);break;case 24:lt(i,c,o,p,t),t&&b&2048&&no(c.alternate,c);break;default:lt(i,c,o,p,t)}n=n.sibling}}function ii(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var l=e,a=n,t=a.flags;switch(a.tag){case 22:ii(l,a),t&2048&&eo(a.alternate,a);break;case 24:ii(l,a),t&2048&&no(a.alternate,a);break;default:ii(l,a)}n=n.sibling}}var Sa=8192;function ja(e,n,l){if(e.subtreeFlags&Sa)for(e=e.child;e!==null;)f1(e,n,l),e=e.sibling}function f1(e,n,l){switch(e.tag){case 26:ja(e,n,l),e.flags&Sa&&(e.memoizedState!==null?dh(l,Un,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&yp(l,e)));break;case 5:ja(e,n,l),e.flags&Sa&&(e=e.stateNode,(n&335544128)===n&&yp(l,e));break;case 3:case 4:var a=Un;Un=pi(e.stateNode.containerInfo),ja(e,n,l),Un=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Sa,Sa=16777216,ja(e,n,l),Sa=a):ja(e,n,l));break;case 30:if((e.flags&Sa)!==0&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var t=e.stateNode;t.paired=null,gn===null&&(gn=new Map),gn.set(a,t)}ja(e,n,l);break;default:ja(e,n,l)}}function p1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function si(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];Ye=a,m1(a,e)}p1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)v1(e),e=e.sibling}function v1(e){switch(e.tag){case 0:case 11:case 15:si(e),e.flags&2048&&Bl(9,e,e.return);break;case 3:si(e);break;case 12:si(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ks(e)):si(e);break;default:si(e)}}function ks(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var l=0;l<n.length;l++){var a=n[l];Ye=a,m1(a,e)}p1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Bl(8,n,n.return),ks(n);break;case 22:l=n.stateNode,l._visibility&2&&(l._visibility&=-3,ks(n));break;default:ks(n)}e=e.sibling}}function m1(e,n){for(;Ye!==null;){var l=Ye;switch(l.tag){case 0:case 11:case 15:Bl(8,l,n);break;case 23:case 22:if(l.memoizedState!==null&&l.memoizedState.cachePool!==null){var a=l.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Xt(l.memoizedState.cache)}if(a=l.child,a!==null)a.return=l,Ye=a;else e:for(l=e;Ye!==null;){a=Ye;var t=a.sibling,i=a.return;if(t1(a),a===l){Ye=null;break e}if(t!==null){t.return=i,Ye=t;break e}Ye=i}}}var im={getCacheForType:function(e){var n=Ve(ke),l=n.data.get(e);return l===void 0&&(l=e(),n.data.set(e,l)),l},cacheSignal:function(){return Ve(ke).controller.signal}},sm=typeof WeakMap=="function"?WeakMap:Map,ue=0,be=null,P=null,le=0,me=0,xn=null,ql=!1,at=!1,lo=!1,yl=0,Ce=0,Xl=0,wa=0,Ms=0,yn=0,tt=0,ci=null,cn=null,ao=!1,Rs=0,h1=0,Ds=1/0,Us=null,Vl=null,Ee=0,Gn=null,Na=null,el=0,to=0,io=null,g1=null,it=null,st=null,ct=null,ri=0,Hs=null;function bn(){return(ue&2)!==0&&le!==0?le&-le:L.T!==null?ho():yd()}function x1(){if(yn===0)if((le&536870912)===0||$){var e=Oi;Oi<<=1,(Oi&3932160)===0&&(Oi=262144),yn=e}else yn=536870912;return e=Qe.current,e!==null&&(e.flags|=32),yn}function rt(e,n){if(n!=null){var l=e.stateNode,a=l.ref;a===null&&(a=l.ref=W1(ol(e.memoizedProps,l))),st===null&&(st=[]),st.push(n.bind(null,a))}}function rn(e,n,l){(e===be&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(ot(e,0),Ql(e,le,yn,!1)),_t(e,l),((ue&2)===0||e!==be)&&(e===be&&((ue&2)===0&&(wa|=l),Ce===4&&Ql(e,le,yn,!1)),nl(e))}function y1(e,n,l){if((ue&6)!==0)throw Error(d(327));var a=!l&&(n&127)===0&&(n&e.expiredLanes)===0||zt(e,n),t=a?om(e,n):co(e,n,!0),i=a;do{if(t===0){at&&!a&&Ql(e,n,0,!1);break}else{if(l=e.current.alternate,i&&!cm(l)){t=co(e,n,!1),i=!1;continue}if(t===2){if(i=n,e.errorRecoveryDisabledLanes&i)var c=0;else c=e.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){n=c;e:{var o=e;t=ci;var p=o.current.memoizedState.isDehydrated;if(p&&(ot(o,c).flags|=256),c=co(o,c,!1),c!==2&&c!==6){if(lo&&!p){o.errorRecoveryDisabledLanes|=i,wa|=i,t=4;break e}i=cn,cn=t,i!==null&&(cn===null?cn=i:cn.push.apply(cn,i))}t=c}if(i=!1,t!==2)continue}}if(t===1){ot(e,0),Ql(e,n,0,!0);break}e:{switch(a=e,i=t,i){case 0:case 1:throw Error(d(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ql(a,n,yn,!ql);break e;case 2:cn=null;break;case 3:case 5:break;default:throw Error(d(329))}if((n&62914560)===n&&(t=Rs+300-un(),10<t)){if(Ql(a,n,yn,!ql),Mi(a,0,!0)!==0)break e;el=n,a.timeoutHandle=Ao(b1.bind(null,a,l,cn,Us,ao,n,yn,wa,tt,ql,i,"Throttled",-0,0),t);break e}b1(a,l,cn,Us,ao,n,yn,wa,tt,ql,i,null,-0,0)}}break}while(!0);nl(e)}function b1(e,n,l,a,t,i,c,o,p,b,N,A,x,j){e.timeoutHandle=-1;var k=n.subtreeFlags,G=(i&335544064)===i;if(A=null,(G||k&8192||(k&16785408)===16785408)&&(A={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qn},gn=null,f1(n,i,A),G&&(k=A,G=e.containerInfo,G=(G.nodeType===9?G:G.ownerDocument).__reactViewTransition,G!=null&&(k.count++,k.waitingForViewTransition=!0,k=hi.bind(k),G.finished.then(k,k))),k=(i&62914560)===i?Rs-un():(i&4194048)===i?h1-un():0,k=uh(A,k),k!==null)){el=i,e.cancelPendingCommit=k(z1.bind(null,e,n,i,l,a,t,c,o,p,b,N,A,null,x,j)),Ql(e,i,c,!b);return}z1(e,n,i,l,a,t,c,o,p,b,N,A)}function cm(e){for(var n=e;;){var l=n.tag;if((l===0||l===11||l===15)&&n.flags&16384&&(l=n.updateQueue,l!==null&&(l=l.stores,l!==null)))for(var a=0;a<l.length;a++){var t=l[a],i=t.getSnapshot;t=t.value;try{if(!mn(i(),t))return!1}catch{return!1}}if(l=n.child,n.subtreeFlags&16384&&l!==null)l.return=n,n=l;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ql(e,n,l,a){n=vd(e,n),n&=~Ms,n&=~wa,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var t=n;0<t;){var i=31-pn(t),c=1<<i;a[i]=-1,t&=~c}l!==0&&hd(e,l,n)}function Gs(){return(ue&6)===0?(oi(0),!1):!0}function so(){if(P!==null){if(me===0)var e=P.return;else e=P,pl=ua=null,vr(e),Fa=null,Zt=0,e=P;for(;e!==null;)Xf(e.alternate,e),e=e.return;P=null}}function ot(e,n){var l=e.timeoutHandle;return l!==-1&&(e.timeoutHandle=-1,Om(l)),l=e.cancelPendingCommit,l!==null&&(e.cancelPendingCommit=null,l()),el=0,so(),be=e,P=l=ul(e.current,null),le=n,me=0,xn=null,ql=!1,at=zt(e,n),lo=!1,tt=yn=Ms=wa=Xl=Ce=0,cn=ci=null,ao=!1,yl=vd(e,n),Zi(),l}function S1(e,n){F=null,L.H=gs,n===Ja||n===as?(n=Au(),me=3):n===nr?(n=Au(),me=4):me=n===_r?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,xn=n,P===null&&(Ce=1,xs(e,En(n,e.current)))}function j1(){var e=Qe.current;return e===null?!0:(le&4194048)===le?Ie===null:(le&62914560)===le||(le&536870912)!==0?e===Ie:!1}function w1(){var e=L.H;return L.H=gs,e===null?gs:e}function N1(){var e=L.A;return L.A=im,e}function Ls(){Ce=4,ql||(le&4194048)!==le&&Qe.current!==null||(at=!0),(Xl&134217727)===0&&(wa&134217727)===0||be===null||Ql(be,le,yn,!1)}function co(e,n,l){var a=ue;ue|=2;var t=w1(),i=N1();(be!==e||le!==n)&&(Us=null,ot(e,n)),n=!1;var c=Ce;e:do try{if(me!==0&&P!==null){var o=P,p=xn;switch(me){case 8:so(),c=6;break e;case 3:case 2:case 9:case 6:Qe.current===null&&(n=!0);var b=me;if(me=0,xn=null,dt(e,o,p,b),l&&at){c=0;break e}break;default:b=me,me=0,xn=null,dt(e,o,p,b)}}rm(),c=Ce;break}catch(N){S1(e,N)}while(!0);return n&&e.shellSuspendCounter++,pl=ua=null,ue=a,L.H=t,L.A=i,P===null&&(be=null,le=0,Zi()),c}function rm(){for(;P!==null;)T1(P)}function om(e,n){var l=ue;ue|=2;var a=w1(),t=N1();be!==e||le!==n?(Us=null,Ds=un()+500,ot(e,n)):at=zt(e,n);e:do try{if(me!==0&&P!==null){n=P;var i=xn;n:switch(me){case 1:me=0,xn=null,dt(e,n,i,1);break;case 2:case 9:if(Tu(i)){me=0,xn=null,E1(n);break}n=function(){me!==2&&me!==9||be!==e||(me=7),nl(e)},i.then(n,n);break e;case 3:me=7;break e;case 4:me=5;break e;case 7:Tu(i)?(me=0,xn=null,E1(n)):(me=0,xn=null,dt(e,n,i,7));break;case 5:var c=null;switch(P.tag){case 26:c=P.memoizedState;case 5:case 27:var o=P;if(c?gp(c):o.stateNode.complete){me=0,xn=null;var p=o.sibling;if(p!==null)P=p;else{var b=o.return;b!==null?(P=b,Bs(b)):P=null}break n}}me=0,xn=null,dt(e,n,i,5);break;case 6:me=0,xn=null,dt(e,n,i,6);break;case 8:so(),Ce=6;break e;default:throw Error(d(462))}}dm();break}catch(N){S1(e,N)}while(!0);return pl=ua=null,L.H=a,L.A=t,ue=l,P!==null?0:(be=null,le=0,Zi(),Ce)}function dm(){for(;P!==null&&!A0();)T1(P)}function T1(e){var n=Yf(e.alternate,e,yl);e.memoizedProps=e.pendingProps,n===null?Bs(e):P=n}function E1(e){var n=e,l=n.alternate;switch(n.tag){case 15:case 0:n=Rf(l,n,n.pendingProps,n.type,void 0,le);break;case 11:n=Rf(l,n,n.pendingProps,n.type.render,n.ref,le);break;case 5:vr(n);var a=n;a===Le&&($?(Wi(a),a.tag===5&&a.stateNode!=null&&(je=a.stateNode)):(Wi(a),$=!0));default:Xf(l,n),n=P=vu(n,yl),n=Yf(l,n,yl)}e.memoizedProps=e.pendingProps,n===null?Bs(e):P=n}function dt(e,n,l,a){pl=ua=null,vr(n),Fa=null,Zt=0;var t=n.return;try{if($v(e,t,n,l,le)){Ce=1,xs(e,En(l,e.current)),P=null;return}}catch(i){if(t!==null)throw P=t,i;Ce=1,xs(e,En(l,e.current)),P=null;return}n.flags&32768?($||a===1?e=!0:at||(le&536870912)!==0?e=!1:(ql=e=!0,(a===2||a===9||a===3||a===6)&&(a=Qe.current,a!==null&&a.tag===13&&(a.flags|=16384))),A1(n,e)):Bs(n)}function Bs(e){var n=e;do{if((n.flags&32768)!==0){A1(n,ql);return}e=n.return;var l=nm(n.alternate,n,yl);if(l!==null){P=l;return}if(n=n.sibling,n!==null){P=n;return}P=n=e}while(n!==null);Ce===0&&(Ce=5)}function A1(e,n){do{var l=lm(e.alternate,e);if(l!==null){l.flags&=32767,P=l;return}if(l=e.return,l!==null&&(l.flags|=32768,l.subtreeFlags=0,l.deletions=null),!n&&(e=e.sibling,e!==null)){P=e;return}P=e=l}while(e!==null);Ce=6,P=null}function z1(e,n,l,a,t,i,c,o,p,b,N,A){e.cancelPendingCommit=null;do Ys();while(Ee!==0);if((ue&6)!==0)throw Error(d(327));if(n!==null){if(n===e.current)throw Error(d(177));e===be&&(P=be=null,le=0),Na=n,Gn=e,el=l,io=t,g1=a,um(e,n,l,c,o,p,A)}}function um(e,n,l,a,t,i,c){var o=n.lanes|n.childLanes;if(to=o,o|=qc,H0(e,l,o,a,t,i),st=null,(l&335544064)===l?(ct=Lv(e),a=10262):(ct=null,a=10256),(n.subtreeFlags&a)!==0||(n.flags&a)!==0?(e.callbackNode=null,e.callbackPriority=0,gm(_i,function(){return fo(),null})):(e.callbackNode=null,e.callbackPriority=0),Es=!1,a=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,t=Z.p,Z.p=2,i=ue,ue|=4;try{am(e,n,l)}finally{ue=i,Z.p=t,L.T=a}}Ee=1,Es?it=Hm(c,e.containerInfo,ct,ro,oo,pm,uo,fo,fm):(ro(),oo(),uo())}function fm(e){if(Ee!==0){var n=Gn.onRecoverableError;n(e,{componentStack:null})}}function pm(){Ee===3&&(Ee=0,d1(Na,Gn),Ee=4)}function ro(){if(Ee===1){Ee=0;var e=Gn,n=Na,l=el,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=L.T,L.T=null;var t=Z.p;Z.p=2;var i=ue;ue|=4;try{ti=_s=!1,r1(n,e,l),l=No;var c=tu(e.containerInfo),o=l.focusedElem,p=l.selectionRange;if(c!==o&&o&&o.ownerDocument&&au(o.ownerDocument.documentElement,o)){if(p!==null&&Hc(o)){var b=p.start,N=p.end;if(N===void 0&&(N=b),"selectionStart"in o)o.selectionStart=b,o.selectionEnd=Math.min(N,o.value.length);else{var A=o.ownerDocument||document,x=A&&A.defaultView||window;if(x.getSelection){var j=x.getSelection(),k=o.textContent.length,G=Math.min(p.start,k),I=p.end===void 0?G:Math.min(p.end,k);!j.extend&&G>I&&(c=I,I=G,G=c);var y=lu(o,G),v=lu(o,I);if(y&&v&&(j.rangeCount!==1||j.anchorNode!==y.node||j.anchorOffset!==y.offset||j.focusNode!==v.node||j.focusOffset!==v.offset)){var S=A.createRange();S.setStart(y.node,y.offset),j.removeAllRanges(),G>I?(j.addRange(S),j.extend(v.node,v.offset)):(S.setEnd(v.node,v.offset),j.addRange(S))}}}}for(A=[],j=o;j=j.parentNode;)j.nodeType===1&&A.push({element:j,left:j.scrollLeft,top:j.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<A.length;o++){var E=A[o];E.element.scrollLeft=E.left,E.element.scrollTop=E.top}}xt=!!wo,No=wo=null}finally{ue=i,Z.p=t,L.T=a}}e.current=n,Ee=2}}function oo(){if(Ee===2){Ee=0;var e=Gn,n=Na,l=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||l){l=L.T,L.T=null;var a=Z.p;Z.p=2;var t=ue;ue|=4;try{l1(e,n.alternate,n)}finally{ue=t,Z.p=a,L.T=l}}Ee=3}}function uo(){if(Ee===4||Ee===3){Ee=0;var e=it;it=null,z0();var n=Gn,l=Na,a=el,t=g1,i=(a&335544064)===a?10262:10256;if((l.subtreeFlags&i)!==0||(l.flags&i)!==0?Ee=5:(Ee=0,Na=Gn=null,_1(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(Vl=null),yc(a),l=l.stateNode,fn&&typeof fn.onCommitFiberRoot=="function")try{fn.onCommitFiberRoot(At,l,void 0,(l.current.flags&128)===128)}catch{}if(t!==null){l=L.T,i=Z.p,Z.p=2,L.T=null;try{for(var c=n.onRecoverableError,o=0;o<t.length;o++){var p=t[o];c(p.value,{componentStack:p.stack})}}finally{L.T=l,Z.p=i}}if(t=st,c=ct,ct=null,t!==null&&(st=null,c===null&&(c=[]),e!==null))for(p=0;p<t.length;p++)l=(0,t[p])(c),l!==void 0&&e.finished.finally(l);(el&3)!==0&&Ys(),nl(n),i=n.pendingLanes,(a&261930)!==0&&(i&42)!==0?n===Hs?ri++:(ri=0,Hs=n):(ri=0,Hs=null),oi(0)}}function _1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Xt(n)))}function Ys(){return it!==null&&(it.skipTransition(),it=null),ro(),oo(),uo(),fo()}function fo(){if(Ee!==5)return!1;var e=Gn,n=to;to=0;var l=yc(el),a=L.T,t=Z.p;try{Z.p=32>l?32:l,L.T=null,l=io,io=null;var i=Gn,c=el;if(Ee=0,Na=Gn=null,el=0,(ue&6)!==0)throw Error(d(331));var o=ue;if(ue|=4,v1(i.current),u1(i,i.current,c,l),ue=o,oi(0,!1),fn&&typeof fn.onPostCommitFiberRoot=="function")try{fn.onPostCommitFiberRoot(At,i)}catch{}return!0}finally{Z.p=t,L.T=a,_1(e,n)}}function C1(e,n,l){n=En(l,n),n=zr(e.stateNode,n,2),e=Ul(e,n,2),e!==null&&(_t(e,2),nl(e))}function he(e,n,l){if(e.tag===3)C1(e,e,l);else for(;n!==null;){if(n.tag===3){C1(n,e,l);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Vl===null||!Vl.has(a))){e=En(l,e),l=Ef(2),a=Ul(n,l,2),a!==null&&(Af(l,a,n,e),_t(a,2),nl(a));break}}n=n.return}}function po(e,n,l){var a=e.pingCache;if(a===null){a=e.pingCache=new sm;var t=new Set;a.set(n,t)}else t=a.get(n),t===void 0&&(t=new Set,a.set(n,t));t.has(l)||(lo=!0,t.add(l),e=vm.bind(null,e,n,l),n.then(e,e))}function vm(e,n,l){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&l,e.warmLanes&=~l,be===e&&(le&l)===l&&((Ce===4||Ce===3&&(le&62914560)===le&&300>un()-Rs)&&(ue&2)===0?ot(e,0):Ms|=l,tt===le&&(tt=0)),nl(e)}function O1(e,n){n===0&&(n=md()),e=ra(e,n),e!==null&&(_t(e,n),nl(e))}function mm(e){var n=e.memoizedState,l=0;n!==null&&(l=n.retryLane),O1(e,l)}function hm(e,n){var l=0;switch(e.tag){case 31:case 13:var a=e.stateNode,t=e.memoizedState;t!==null&&(l=t.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(d(314))}a!==null&&a.delete(n),O1(e,l)}function gm(e,n){return mc(e,n)}var ut=null,ft=null,vo=!1,qs=!1,mo=!1,Zl=0;function nl(e){e!==ft&&e.next===null&&(ft===null?ut=ft=e:ft=ft.next=e),qs=!0,vo||(vo=!0,ym())}function oi(e,n){if(!mo&&qs){mo=!0;do for(var l=!1,a=ut;a!==null;){if(e!==0){var t=a.pendingLanes;if(t===0)var i=0;else{var c=a.suspendedLanes,o=a.pingedLanes;i=(1<<31-pn(42|e)+1)-1,i&=t&~(c&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(l=!0,D1(a,i))}else i=le,i=Mi(a,a===be?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(i&3)===0||zt(a,i)||(l=!0,D1(a,i));a=a.next}while(l);mo=!1}}function xm(){k1()}function k1(){qs=vo=!1;var e=0;Zl!==0&&Cm()&&(e=Zl);for(var n=un(),l=null,a=ut;a!==null;){var t=a.next,i=M1(a,n);i===0?(a.next=null,l===null?ut=t:l.next=t,t===null&&(ft=l)):(l=a,(e!==0||(i&3)!==0)&&(qs=!0)),a=t}Ee!==0&&Ee!==5||oi(e),Zl!==0&&(Zl=0)}function M1(e,n){for(var l=e.suspendedLanes,a=e.pingedLanes,t=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var c=31-pn(i),o=1<<c,p=t[c];p===-1?((o&l)===0||(o&a)!==0)&&(t[c]=U0(o,n)):p<=n&&(e.expiredLanes|=o),i&=~o}if(n=be,l=le,l=Mi(e,e===n?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,l===0||e===n&&(me===2||me===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&hc(a),e.callbackNode=null,e.callbackPriority=0;if((l&3)===0||zt(e,l)){if(n=l&-l,n===e.callbackPriority)return n;switch(a!==null&&hc(a),yc(l)){case 2:case 8:l=fd;break;case 32:l=_i;break;case 268435456:l=pd;break;default:l=_i}return a=R1.bind(null,e),l=mc(l,a),e.callbackPriority=n,e.callbackNode=l,n}return a!==null&&a!==null&&hc(a),e.callbackPriority=2,e.callbackNode=null,2}function R1(e,n){if(Ee!==0&&Ee!==5)return e.callbackNode=null,e.callbackPriority=0,null;var l=e.callbackNode;if(Ys()&&e.callbackNode!==l)return null;var a=le;return a=Mi(e,e===be?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(y1(e,a,n),M1(e,un()),e.callbackNode!=null&&e.callbackNode===l?R1.bind(null,e):null)}function D1(e,n){if(Ys())return null;y1(e,n,!0)}function ym(){km(function(){(ue&6)!==0?mc(ud,xm):k1()})}function ho(){if(Zl===0){var e=va;e===0&&(e=Ci,Ci<<=1,(Ci&261888)===0&&(Ci=256)),Zl=e}return Zl}function U1(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gi(e)}function bm(e,n,l,a,t){if(n==="submit"&&l&&l.stateNode===t){var i=U1((t[ln]||null).action),c=a.submitter;c&&(n=(n=c[ln]||null)?U1(n.formAction):c.getAttribute("formAction"),n!==null&&(i=n,c=null));var o=new qi("action","action",null,a,t);e.push({event:o,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Zl!==0){var p=new FormData(t,c);wr(l,{pending:!0,data:p,method:t.method,action:i},null,p)}}else typeof i=="function"&&(o.preventDefault(),p=new FormData(t,c),wr(l,{pending:!0,data:p,method:t.method,action:i},i,p))},currentTarget:t}]})}}for(var go=0;go<Yc.length;go++){var xo=Yc[go],Sm=xo.toLowerCase(),jm=xo[0].toUpperCase()+xo.slice(1);Rn(Sm,"on"+jm)}Rn(cu,"onAnimationEnd"),Rn(ru,"onAnimationIteration"),Rn(ou,"onAnimationStart"),Rn("dblclick","onDoubleClick"),Rn("focusin","onFocus"),Rn("focusout","onBlur"),Rn(Ov,"onTransitionRun"),Rn(kv,"onTransitionStart"),Rn(Mv,"onTransitionCancel"),Rn(du,"onTransitionEnd"),Ra("onMouseEnter",["mouseout","mouseover"]),Ra("onMouseLeave",["mouseout","mouseover"]),Ra("onPointerEnter",["pointerout","pointerover"]),Ra("onPointerLeave",["pointerout","pointerover"]),ia("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ia("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ia("onBeforeInput",["compositionend","keypress","textInput","paste"]),ia("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ia("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ia("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var di="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wm=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(di));function H1(e,n){n=(n&4)!==0;for(var l=0;l<e.length;l++){var a=e[l],t=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var c=a.length-1;0<=c;c--){var o=a[c],p=o.instance,b=o.currentTarget;if(o=o.listener,p!==i&&t.isPropagationStopped())break e;i=o,t.currentTarget=b;try{i(t)}catch(N){Qi(N)}t.currentTarget=null,i=p}else for(c=0;c<a.length;c++){if(o=a[c],p=o.instance,b=o.currentTarget,o=o.listener,p!==i&&t.isPropagationStopped())break e;i=o,t.currentTarget=b;try{i(t)}catch(N){Qi(N)}t.currentTarget=null,i=p}}}}function ee(e,n){var l=n[Sd];l===void 0&&(l=n[Sd]=new Set);var a=e+"__bubble";l.has(a)||(G1(n,e,2,!1),l.add(a))}function yo(e,n,l){var a=0;n&&(a|=4),G1(l,e,a,n)}var Xs="_reactListening"+Math.random().toString(36).slice(2);function bo(e){if(!e[Xs]){e[Xs]=!0,Nd.forEach(function(l){l!=="selectionchange"&&(wm.has(l)||yo(l,!1,e),yo(l,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Xs]||(n[Xs]=!0,yo("selectionchange",!1,n))}}function G1(e,n,l,a){switch(Ap(n)){case 2:var t=mh;break;case 8:t=hh;break;default:t=Bo}l=t.bind(null,n,l,e),t=void 0,!Ac||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(t=!0),a?t!==void 0?e.addEventListener(n,l,{capture:!0,passive:t}):e.addEventListener(n,l,!0):t!==void 0?e.addEventListener(n,l,{passive:t}):e.addEventListener(n,l,!1)}function So(e,n,l,a,t){var i=a;if((n&1)===0&&(n&2)===0&&a!==null)e:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var o=a.stateNode.containerInfo;if(o===t)break;if(c===4)for(c=a.return;c!==null;){var p=c.tag;if((p===3||p===4)&&c.stateNode.containerInfo===t)return;c=c.return}for(;o!==null;){if(c=ta(o),c===null)return;if(p=c.tag,p===5||p===6||p===26||p===27){a=i=c;continue e}o=o.parentNode}}a=a.return}Hd(function(){var b=i,N=Tc(l),A=[];e:{var x=uu.get(e);if(x!==void 0){var j=qi,k=e;switch(e){case"keypress":if(Bi(l)===0)break e;case"keydown":case"keyup":j=cv;break;case"focusin":k="focus",j=Oc;break;case"focusout":k="blur",j=Oc;break;case"beforeblur":case"afterblur":j=Oc;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":j=Bd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":j=F0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":j=fv;break;case cu:case ru:case ou:j=W0;break;case du:j=vv;break;case"scroll":case"scrollend":j=K0;break;case"wheel":j=hv;break;case"copy":case"cut":case"paste":j=ev;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":j=qd;break;case"submit":j=dv;break;case"toggle":case"beforetoggle":j=xv}var G=(n&4)!==0,I=!G&&(e==="scroll"||e==="scrollend"),y=G?x!==null?x+"Capture":null:x;G=[];for(var v=b,S;v!==null;){var E=v;if(S=E.stateNode,E=E.tag,E!==5&&E!==26&&E!==27||S===null||y===null||(E=kt(v,y),E!=null&&G.push(ui(v,E,S))),I)break;v=v.return}0<G.length&&(x=new j(x,k,null,l,N),A.push({event:x,listeners:G}))}}if((n&7)===0){e:{if(j=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",j&&l!==Nc&&(k=l.relatedTarget||l.fromElement)&&(ta(k)||k[Oa]))break e;(x||j)&&(k=N.window===N?N:(j=N.ownerDocument)?j.defaultView||j.parentWindow:window,x?(j=l.relatedTarget||l.toElement,x=b,j=j?ta(j):null,j!==null&&(I=m(j),G=j.tag,j!==I||G!==5&&G!==27&&G!==6)&&(j=null)):(x=null,j=b),x!==j&&(G=Bd,E="onMouseLeave",y="onMouseEnter",v="mouse",(e==="pointerout"||e==="pointerover")&&(G=qd,E="onPointerLeave",y="onPointerEnter",v="pointer"),I=x==null?k:Ot(x),S=j==null?k:Ot(j),k=new G(E,v+"leave",x,l,N),k.target=I,k.relatedTarget=S,E=null,ta(N)===b&&(G=new G(y,v+"enter",j,l,N),G.target=S,G.relatedTarget=I,E=G),I=E,G=x&&j?on(x,j,Nm):null,x!==null&&L1(A,k,x,G,!1),j!==null&&I!==null&&L1(A,I,j,G,!0)))}e:{if(x=b?Ot(b):window,j=x.nodeName&&x.nodeName.toLowerCase(),j==="select"||j==="input"&&x.type==="file")var U=Id;else if(Jd(x))if($d)U=zv;else{U=Ev;var ae=Tv}else j=x.nodeName,!j||j.toLowerCase()!=="input"||x.type!=="checkbox"&&x.type!=="radio"?b&&wc(b.elementType)&&(U=Id):U=Av;if(U&&(U=U(e,b))){Fd(A,U,l,N);break e}ae&&ae(e,x,b)}switch(ae=b?Ot(b):window,e){case"focusin":(Jd(ae)||ae.contentEditable==="true")&&(Ba=ae,Gc=b,Bt=null);break;case"focusout":Bt=Gc=Ba=null;break;case"mousedown":Lc=!0;break;case"contextmenu":case"mouseup":case"dragend":Lc=!1,iu(A,l,N);break;case"selectionchange":if(Cv)break;case"keydown":case"keyup":iu(A,l,N)}var B;if(Mc)e:{switch(e){case"compositionstart":var X="onCompositionStart";break e;case"compositionend":X="onCompositionEnd";break e;case"compositionupdate":X="onCompositionUpdate";break e}X=void 0}else La?Zd(e,l)&&(X="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(X="onCompositionStart");X&&(Xd&&l.locale!=="ko"&&(La||X!=="onCompositionStart"?X==="onCompositionEnd"&&La&&(B=Gd()):(Al=N,zc="value"in Al?Al.value:Al.textContent,La=!0)),ae=Vs(b,X),0<ae.length&&(X=new Yd(X,e,null,l,N),A.push({event:X,listeners:ae}),B?X.data=B:(B=Kd(l),B!==null&&(X.data=B)))),(B=bv?Sv(e,l):jv(e,l))&&(X=Vs(b,"onBeforeInput"),0<X.length&&(ae=new Yd("onBeforeInput","beforeinput",null,l,N),A.push({event:ae,listeners:X}),ae.data=B)),bm(A,e,b,l,N)}H1(A,n)})}function ui(e,n,l){return{instance:e,listener:n,currentTarget:l}}function Vs(e,n){for(var l=n+"Capture",a=[];e!==null;){var t=e,i=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||i===null||(t=kt(e,l),t!=null&&a.unshift(ui(e,t,i)),t=kt(e,n),t!=null&&a.push(ui(e,t,i))),e.tag===3)return a;e=e.return}return[]}function Nm(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function L1(e,n,l,a,t){for(var i=n._reactName,c=[];l!==null&&l!==a;){var o=l,p=o.alternate,b=o.stateNode;if(o=o.tag,p!==null&&p===a)break;o!==5&&o!==26&&o!==27||b===null||(p=b,t?(b=kt(l,i),b!=null&&c.unshift(ui(l,b,p))):t||(b=kt(l,i),b!=null&&c.push(ui(l,b,p)))),l=l.return}c.length!==0&&e.push({event:n,listeners:c})}var Tm=/\r\n?/g,Em=/\u0000|\uFFFD/g;function B1(e){return(typeof e=="string"?e:""+e).replace(Tm,`
`).replace(Em,"")}function Y1(e,n){return n=B1(n),B1(e)===n}function ge(e,n,l,a,t,i){switch(l){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ua(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ua(e,""+a);else return;break;case"className":Hi(e,"class",a);break;case"tabIndex":Hi(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Hi(e,l,a);break;case"style":Dd(e,a,i);return;case"data":if(n!=="object"){Hi(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||l!=="href")){e.removeAttribute(l);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Gi(a),e.setAttribute(l,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(l,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(l==="formAction"?(n!=="input"&&ge(e,n,"name",t.name,t,null),ge(e,n,"formEncType",t.formEncType,t,null),ge(e,n,"formMethod",t.formMethod,t,null),ge(e,n,"formTarget",t.formTarget,t,null)):(ge(e,n,"encType",t.encType,t,null),ge(e,n,"method",t.method,t,null),ge(e,n,"target",t.target,t,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(l);break}a=Gi(a),e.setAttribute(l,a);break;case"onClick":a!=null&&(e.onclick=Qn);return;case"onScroll":a!=null&&ee("scroll",e);return;case"onScrollEnd":a!=null&&ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(l=a.__html,l!=null){if(t.children!=null)throw Error(d(60));i?.__html!==l&&(e.innerHTML=l)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}l=Gi(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",l);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,""):e.removeAttribute(l);break;case"capture":case"download":a===!0?e.setAttribute(l,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(l,a):e.removeAttribute(l);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(l,a):e.removeAttribute(l);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(l):e.setAttribute(l,a);break;case"popover":ee("beforetoggle",e),ee("toggle",e),Ui(e,"popover",a);break;case"xlinkActuate":cl(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":cl(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":cl(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":cl(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":cl(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":cl(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":cl(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":cl(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":cl(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Ui(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<l.length)||l[0]!=="o"&&l[0]!=="O"||l[1]!=="n"&&l[1]!=="N")l=Q0.get(l)||l,Ui(e,l,a);else return}re=!0}function jo(e,n,l,a,t,i){switch(l){case"style":Dd(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(d(61));if(l=a.__html,l!=null){if(t.children!=null)throw Error(d(60));i?.__html!==l&&(e.innerHTML=l)}}break;case"children":if(typeof a=="string")Ua(e,a);else if(typeof a=="number"||typeof a=="bigint")Ua(e,""+a);else return;break;case"onScroll":a!=null&&ee("scroll",e);return;case"onScrollEnd":a!=null&&ee("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Qn);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Td.hasOwnProperty(l))e:{if(l[0]==="o"&&l[1]==="n"&&(t=l.endsWith("Capture"),i=l.slice(2,t?l.length-7:void 0),n=e[ln]||null,n=n!=null?n[l]:null,typeof n=="function"&&e.removeEventListener(i,n,t),typeof a=="function")){typeof n!="function"&&n!==null&&(l in e?e[l]=null:e.hasAttribute(l)&&e.removeAttribute(l)),e.addEventListener(i,a,t);break e}re=!0,l in e?e[l]=a:a===!0?e.setAttribute(l,""):Ui(e,l,a)}return}re=!0}function Je(e,n,l){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ee("error",e),ee("load",e);var a=!1,t=!1,i;for(i in l)if(l.hasOwnProperty(i)){var c=l[i];if(c!=null)switch(i){case"src":a=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(d(137,n));default:ge(e,n,i,c,l,null)}}t&&ge(e,n,"srcSet",l.srcSet,l,null),a&&ge(e,n,"src",l.src,l,null);return;case"input":ee("invalid",e);var o=i=c=t=null,p=null,b=null;for(a in l)if(l.hasOwnProperty(a)){var N=l[a];if(N!=null)switch(a){case"name":t=N;break;case"type":c=N;break;case"checked":p=N;break;case"defaultChecked":b=N;break;case"value":i=N;break;case"defaultValue":o=N;break;case"children":case"dangerouslySetInnerHTML":if(N!=null)throw Error(d(137,n));break;default:ge(e,n,a,N,l,null)}}Od(e,i,o,p,b,c,t,!1);return;case"select":ee("invalid",e),a=c=i=null;for(t in l)if(l.hasOwnProperty(t)&&(o=l[t],o!=null))switch(t){case"value":i=o;break;case"defaultValue":c=o;break;case"multiple":a=o;default:ge(e,n,t,o,l,null)}n=i,l=c,e.multiple=!!a,n!=null?Da(e,!!a,n,!1):l!=null&&Da(e,!!a,l,!0);return;case"textarea":ee("invalid",e),i=t=a=null;for(c in l)if(l.hasOwnProperty(c)&&(o=l[c],o!=null))switch(c){case"value":a=o;break;case"defaultValue":t=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(d(91));break;default:ge(e,n,c,o,l,null)}Md(e,a,t,i);return;case"option":for(p in l)l.hasOwnProperty(p)&&(a=l[p],a!=null)&&(p==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":ge(e,n,p,a,l,null));return;case"dialog":ee("beforetoggle",e),ee("toggle",e),ee("cancel",e),ee("close",e);break;case"iframe":case"object":ee("load",e);break;case"video":case"audio":for(a=0;a<di.length;a++)ee(di[a],e);break;case"image":ee("error",e),ee("load",e);break;case"details":ee("toggle",e);break;case"embed":case"source":case"link":ee("error",e),ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(b in l)if(l.hasOwnProperty(b)&&(a=l[b],a!=null))switch(b){case"children":case"dangerouslySetInnerHTML":throw Error(d(137,n));default:ge(e,n,b,a,l,null)}return;default:if(wc(n)){for(N in l)l.hasOwnProperty(N)&&(a=l[N],a!==void 0&&jo(e,n,N,a,l,void 0));return}}for(o in l)l.hasOwnProperty(o)&&(a=l[o],a!=null&&ge(e,n,o,a,l,null))}var Am={};function zm(e,n,l,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,i=null,c=null,o=null,p=null,b=null,N=null;for(j in l){var A=l[j];if(l.hasOwnProperty(j)&&A!=null)switch(j){case"checked":break;case"value":break;case"defaultValue":p=A;default:a.hasOwnProperty(j)||ge(e,n,j,null,a,A)}}for(var x in a){var j=a[x];if(A=l[x],a.hasOwnProperty(x)&&(j!=null||A!=null))switch(x){case"type":j!==A&&(re=!0),i=j;break;case"name":j!==A&&(re=!0),t=j;break;case"checked":j!==A&&(re=!0),b=j;break;case"defaultChecked":j!==A&&(re=!0),N=j;break;case"value":j!==A&&(re=!0),c=j;break;case"defaultValue":j!==A&&(re=!0),o=j;break;case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(d(137,n));break;default:j!==A&&ge(e,n,x,j,a,A)}}Sc(e,c,o,p,b,N,i,t);return;case"select":j=c=o=x=null;for(i in l)if(p=l[i],l.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":j=p;default:a.hasOwnProperty(i)||ge(e,n,i,null,a,p)}for(t in a)if(i=a[t],p=l[t],a.hasOwnProperty(t)&&(i!=null||p!=null))switch(t){case"value":i!==p&&(re=!0),x=i;break;case"defaultValue":i!==p&&(re=!0),o=i;break;case"multiple":i!==p&&(re=!0),c=i;default:i!==p&&ge(e,n,t,i,a,p)}n=o,l=c,a=j,x!=null?Da(e,!!l,x,!1):!!a!=!!l&&(n!=null?Da(e,!!l,n,!0):Da(e,!!l,l?[]:"",!1));return;case"textarea":j=x=null;for(o in l)if(t=l[o],l.hasOwnProperty(o)&&t!=null&&!a.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ge(e,n,o,null,a,t)}for(c in a)if(t=a[c],i=l[c],a.hasOwnProperty(c)&&(t!=null||i!=null))switch(c){case"value":t!==i&&(re=!0),x=t;break;case"defaultValue":t!==i&&(re=!0),j=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(d(91));break;default:t!==i&&ge(e,n,c,t,a,i)}kd(e,x,j);return;case"option":for(var k in l)x=l[k],l.hasOwnProperty(k)&&x!=null&&!a.hasOwnProperty(k)&&(k==="selected"?e.selected=!1:ge(e,n,k,null,a,x));for(p in a)x=a[p],j=l[p],a.hasOwnProperty(p)&&x!==j&&(x!=null||j!=null)&&(p==="selected"?(x!==j&&(re=!0),e.selected=x&&typeof x!="function"&&typeof x!="symbol"):ge(e,n,p,x,a,j));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var G in l)x=l[G],l.hasOwnProperty(G)&&x!=null&&!a.hasOwnProperty(G)&&ge(e,n,G,null,a,x);for(b in a)if(x=a[b],j=l[b],a.hasOwnProperty(b)&&x!==j&&(x!=null||j!=null))switch(b){case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error(d(137,n));break;default:ge(e,n,b,x,a,j)}return;default:if(wc(n)){for(var I in l)x=l[I],l.hasOwnProperty(I)&&x!==void 0&&!a.hasOwnProperty(I)&&jo(e,n,I,void 0,a,x);for(N in a)x=a[N],j=l[N],!a.hasOwnProperty(N)||x===j||x===void 0&&j===void 0||jo(e,n,N,x,a,j);return}}for(var y in l)x=l[y],l.hasOwnProperty(y)&&x!=null&&!a.hasOwnProperty(y)&&ge(e,n,y,null,a,x);for(A in a)x=a[A],j=l[A],!a.hasOwnProperty(A)||x===j||x==null&&j==null||ge(e,n,A,x,a,j)}function q1(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _m(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,l=performance.getEntriesByType("resource"),a=0;a<l.length;a++){var t=l[a],i=t.transferSize,c=t.initiatorType,o=t.duration;if(i&&o&&q1(c)){for(c=0,o=t.responseEnd,a+=1;a<l.length;a++){var p=l[a],b=p.startTime;if(b>o)break;var N=p.transferSize,A=p.initiatorType;N&&q1(A)&&(p=p.responseEnd,c+=N*(p<o?1:(o-b)/(p-b)))}if(--a,n+=8*(i+c)/(t.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var wo=null,No=null;function fi(e){return e.nodeType===9?e:e.ownerDocument}function X1(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function V1(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Q1(e,n,l,a){return l=fi(l).createElement(e),l[Xe]=a,l[ln]=n,Je(l,e,n),Ge(l),l}function To(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Eo=null;function Cm(){var e=window.event;return e&&e.type==="popstate"?e===Eo?!1:(Eo=e,!0):(Eo=null,!1)}var Ao=typeof setTimeout=="function"?setTimeout:void 0,Om=typeof clearTimeout=="function"?clearTimeout:void 0,Z1=typeof Promise=="function"?Promise:void 0,K1=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ao,km=typeof queueMicrotask=="function"?queueMicrotask:typeof Z1<"u"?function(e){return Z1.resolve(null).then(e).catch(Mm)}:Ao;function Mm(e){setTimeout(function(){throw e})}function Kl(e){return e==="head"}function J1(e,n){var l=n,a=0;do{var t=l.nextSibling;if(e.removeChild(l),t&&t.nodeType===8)if(l=t.data,l==="/$"||l==="/&"){if(a===0){e.removeChild(t),yt(n);return}a--}else if(l==="$"||l==="$?"||l==="$~"||l==="$!"||l==="&")a++;else if(l==="html")Do(e.ownerDocument.documentElement);else if(l==="head"){l=e.ownerDocument.head,Do(l);for(var i=l.firstChild;i;){var c=i.nextSibling,o=i.nodeName;i[Ct]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&i.rel.toLowerCase()==="stylesheet"||l.removeChild(i),i=c}}else l==="body"&&Do(e.ownerDocument.body);l=t}while(l);yt(n)}function F1(e,n){var l=e;e=0;do{var a=l.nextSibling;if(l.nodeType===1?n?(l._stashedDisplay=l.style.display,l.style.display="none"):(l.style.display=l._stashedDisplay||"",l.getAttribute("style")===""&&l.removeAttribute("style")):l.nodeType===3&&(n?(l._stashedText=l.nodeValue,l.nodeValue=""):l.nodeValue=l._stashedText||""),a&&a.nodeType===8)if(l=a.data,l==="/$"){if(e===0)break;e--}else l!=="$"&&l!=="$?"&&l!=="$~"&&l!=="$!"||e++;l=a}while(l)}function I1(e,n,l){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,l!=null&&(e.style.viewTransitionClass=l),l=getComputedStyle(e),l.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var t=a=0;t<n.length;t++){var i=n[t];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+l.paddingTop,e.marginBottom="-"+l.paddingBottom)}}function $1(e,n){e=e.style,n=n.style;var l=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=l==null||typeof l=="boolean"?"":(""+l).trim(),l=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=l==null||typeof l=="boolean"?"":(""+l).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(l=n.display,e.display=l==null||typeof l=="boolean"?"":l,l=n.margin,l!=null?e.margin=l:(l=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=l==null||typeof l=="boolean"?"":l,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Rm(e,n,l){return l=l.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=l.innerHeight&&e.left<=l.innerWidth}}function zo(e){var n=e.getBoundingClientRect(),l=getComputedStyle(e);return Rm(n,l,e)}function Dm(e){return e.documentElement.clientHeight}function Um(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Hm(e,n,l,a,t,i,c,o,p){var b=n.nodeType===9?n:n.ownerDocument;try{var N=b.startViewTransition({update:function(){var x=b.defaultView,j=x.navigation&&x.navigation.transition,k=b.fonts.status;a();var G=[];if(k==="loaded"&&(Dm(b),b.fonts.status==="loading"&&G.push(b.fonts.ready)),k=G.length,e!==null)for(var I=e.suspenseyImages,y=0,v=0;v<I.length;v++){var S=I[v];if(!S.complete){var E=S.getBoundingClientRect();if(0<E.bottom&&0<E.right&&E.top<x.innerHeight&&E.left<x.innerWidth){if(y+=xp(S),y>Ks){G.length=k;break}S=new Promise(Um.bind(S)),G.push(S)}}}if(0<G.length)return x=Promise.race([Promise.all(G),new Promise(function(U){return setTimeout(U,500)})]).then(t,t),(j?Promise.allSettled([j.finished,x]):x).then(i,i);if(t(),j)return j.finished.then(i,i);i()},types:l});b.__reactViewTransition=N;var A=[];return N.ready.then(function(){for(var x=b.documentElement.getAnimations({subtree:!0}),j=0;j<x.length;j++){var k=x[j],G=k.effect,I=G.pseudoElement;if(I!=null&&I.startsWith("::view-transition")){A.push(k),k=G.getKeyframes();for(var y=I=void 0,v=!0,S=0;S<k.length;S++){var E=k[S],U=E.width;if(I===void 0)I=U;else if(I!==U){v=!1;break}if(U=E.height,y===void 0)y=U;else if(y!==U){v=!1;break}delete E.width,delete E.height,E.transform==="none"&&delete E.transform}v&&I!==void 0&&y!==void 0&&(G.setKeyframes(k),v=getComputedStyle(G.target,G.pseudoElement),v.width!==I||v.height!==y)&&(v=k[0],v.width=I,v.height=y,v=k[k.length-1],v.width=I,v.height=y,G.setKeyframes(k))}}c()},function(x){b.__reactViewTransition===N&&(b.__reactViewTransition=null);try{typeof x=="object"&&x!==null&&x.name==="InvalidStateError"&&(x.message==="View transition was skipped because document visibility state is hidden."||x.message==="Skipping view transition because document visibility state has become hidden."||x.message==="Skipping view transition because viewport size changed."||x.message==="Transition was aborted because of invalid state")&&(x=null),x!==null&&p(x)}finally{a(),t(),c()}}),N.finished.finally(function(){for(var x=0;x<A.length;x++)A[x].cancel();b.__reactViewTransition===N&&(b.__reactViewTransition=null),o()}),N}catch{return a(),t(),c(),null}}function Ta(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ta.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:W({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ta.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,l=e.getAnimations({subtree:!0}),a=[],t=0;t<l.length;t++){var i=l[t].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(l[t])}return a},Ta.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function W1(e){return{name:e,group:new Ta("group",e),imagePair:new Ta("image-pair",e),old:new Ta("old",e),new:new Ta("new",e)}}function Sn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Sn.prototype.addEventListener=function(e,n,l){var a=null,t=null;if(!(l!=null&&typeof l!="boolean"&&(a=l.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(ep(i,e,n,l)===-1){var c=this,o=n;l!=null&&typeof l!="boolean"&&l.once===!0&&(o=function(p){c.removeEventListener(e,n,l),typeof n=="function"?n.call(this,p):n.handleEvent(p)}),a!==null&&(t=c.removeEventListener.bind(c,e,n,l),a.addEventListener("abort",t,{once:!0}),t=a.removeEventListener.bind(a,"abort",t)),a=pt(l),i.push({type:e,listener:n,optionsOrUseCapture:l,attachedListener:o,cleanup:t}),w(this._fragmentFiber.child,!1,Gm,e,o,a)}this._eventListeners=i}};function Gm(e,n,l,a){return fe(e).addEventListener(n,l,a),!1}Sn.prototype.removeEventListener=function(e,n,l){var a=this._eventListeners;if(a!==null&&(n=ep(a,e,n,l),n!==-1)){var t=a[n];l=t.attachedListener;var i=t.cleanup;t=pt(t.optionsOrUseCapture),w(this._fragmentFiber.child,!1,Lm,e,l,t),a.splice(n,1),i!==null&&i()}};function Lm(e,n,l,a){return fe(e).removeEventListener(n,l,a),!1}function pt(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function P1(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ep(e,n,l,a){if(e.length===0)return-1;a=P1(a);for(var t=0;t<e.length;t++){var i=e[t];if(i.type===n&&i.listener===l&&P1(i.optionsOrUseCapture)===a)return t}return-1}Sn.prototype.dispatchEvent=function(e){var n=R(this._fragmentFiber);if(n===null)return!0;n=fe(n);var l=this._eventListeners;if(l!==null&&0<l.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(l)for(var t=0;t<l.length;t++){var i=l[t];a.addEventListener(i.type,i.attachedListener,pt(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),l)for(t=0;t<l.length;t++)i=l[t],a.removeEventListener(i.type,i.attachedListener,pt(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)},Sn.prototype.focus=function(e){w(this._fragmentFiber.child,!0,np,e,void 0,void 0)};function np(e,n){return e.tag===6?!1:(e=fe(e),$m(e,n))}Sn.prototype.focusLast=function(e){var n=[];w(this._fragmentFiber.child,!0,_o,n,void 0,void 0);for(var l=n.length-1;0<=l&&!np(n[l],e);l--);};function _o(e,n){return n.push(e),!1}Sn.prototype.blur=function(){var e=R(this._fragmentFiber);e!==null&&(e=fe(e),e=fi(e).activeElement,e!==null&&w(this._fragmentFiber.child,!1,Bm,e,void 0,void 0))};function Bm(e,n){return e.tag===6?!1:(e=fe(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Sn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),w(this._fragmentFiber.child,!1,Ym,e,void 0,void 0)};function Ym(e,n){return e.tag===6||(e=fe(e),n.observe(e)),!1}Sn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),w(this._fragmentFiber.child,!1,qm,e,void 0,void 0);for(var l=n=0;l<Ln.length;l++){var a=Ln[l];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ln[n++]=a}Ln.length=n}};function qm(e,n){return e.tag===6||(e=fe(e),n.unobserve(e)),!1}var Ln=[],Co=!1;function Xm(e,n,l){Ln.push({fragmentInstance:e,observer:n,instance:l}),Co||(Co=!0,Wm(function(){Co=!1;var a=Ln;Ln=[];for(var t=0;t<a.length;t++){var i=a[t];i.observer.unobserve(i.instance)}}))}Sn.prototype.getClientRects=function(){var e=[];return w(this._fragmentFiber.child,!1,Vm,e,void 0,void 0),e};function Vm(e,n){if(e.tag===6){e=e.stateNode;var l=e.ownerDocument.createRange();l.selectNodeContents(e),n.push.apply(n,l.getClientRects())}else e=fe(e),n.push.apply(n,e.getClientRects());return!1}Sn.prototype.getRootNode=function(e){var n=R(this._fragmentFiber);return n===null?this:fe(n).getRootNode(e)},Sn.prototype.compareDocumentPosition=function(e){var n=R(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var l=[];w(this._fragmentFiber.child,!1,_o,l,void 0,void 0);var a=fe(n);if(l.length===0){if(l=a,ne(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(l=n)}n=this._fragmentFiber;var t=a=l.compareDocumentPosition(e);return l===e?t=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(l=J(n)[1],l===null?t=Node.DOCUMENT_POSITION_PRECEDING:(e=fe(l).compareDocumentPosition(e),t=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),t|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=fe(l[0]),t=fe(l[l.length-1]);var i=ne(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY;var c=n.compareDocumentPosition(e),o=t.compareDocumentPosition(e),p=c&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=a&&i&&c&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&t===e||p||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&t===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:c,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Qm(n,this._fragmentFiber,l[0],l[l.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Qm(e,n,l,a,t){var i=ta(t);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(l=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){l=!0;break e}i=i.return}l=!1}return l}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=t.ownerDocument,t===i||t===i.documentElement||t===i.body;e:{for(i=n,n=R(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===l)&&(n=on(l,i,Yn),n===null?n=!1:(w(n,!0,al,i,l),i=ze,ze=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=on(a,i,Yn),n===null?n=!1:(w(n,!0,Bn,i,a),i=ze,$e=ze=null,n=i!==null)),n):!1}function lp(e,n){var l=e.ownerDocument.createRange();l.selectNodeContents(e),e=l.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Sn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(d(566));var n=[];w(this._fragmentFiber.child,!1,_o,n,void 0,void 0);var l=e!==!1;if(n.length===0){var a=J(this._fragmentFiber);if(a=l?a[1]||a[0]||R(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=fe(a),lp(e,l);return}if(a=fe(a),a.nodeType!==9){if(a.nodeType===11){l="host"in a?a.host:null,l!==null&&l.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=l?n.length-1:0;a!==(l?-1:n.length);){var t=n[a];t.tag===6?(t=fe(t),lp(t,l)):fe(t).scrollIntoView(e),a+=l?-1:1}};function Zm(e,n){return e=fe(e),ap(e,n),!1}function ap(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function tp(e,n){var l=n._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var t=l[a];e.addEventListener(t.type,t.attachedListener,pt(t.optionsOrUseCapture))}e.nodeType!==3&&(l=n._observers,l!==null&&l.forEach(function(i){for(var c=0,o=0;o<Ln.length;o++){var p=Ln[o];(p.fragmentInstance!==n||p.observer!==i||p.instance!==e)&&(Ln[c++]=p)}Ln.length=c,i.observe(e)}),ap(e,n))}function Km(e,n){var l=n._eventListeners;if(l!==null)for(var a=0;a<l.length;a++){var t=l[a];e.removeEventListener(t.type,t.attachedListener,pt(t.optionsOrUseCapture))}e.nodeType!==3&&(l=n._observers,l!==null&&l.forEach(function(i){typeof i.rootMargin=="string"?Xm(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Oo(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var l=n;switch(n=n.nextSibling,l.nodeName){case"HTML":case"HEAD":case"BODY":Oo(l),Di(l);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(l.rel.toLowerCase()==="stylesheet")continue}e.removeChild(l)}}function Jm(e,n,l,a){for(;e.nodeType===1;){var t=l;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ct])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==t.rel||e.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||e.getAttribute("title")!==(t.title==null?null:t.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(t.src==null?null:t.src)||e.getAttribute("type")!==(t.type==null?null:t.type)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=t.name==null?null:""+t.name;if(t.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=On(e.nextSibling),e===null)break}return null}function Fm(e,n,l){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!l||(e=On(e.nextSibling),e===null))return null;return e}function ip(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=On(e.nextSibling),e===null))return null;return e}function ko(e){return e.data==="$?"||e.data==="$~"}function Mo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Im(e,n){var l=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||l.readyState!=="loading")n();else{var a=function(){n(),l.removeEventListener("DOMContentLoaded",a)};l.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function On(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Ro=null;function sp(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"||l==="/&"){if(n===0)return On(e.nextSibling);n--}else l!=="$"&&l!=="$!"&&l!=="$?"&&l!=="$~"&&l!=="&"||n++}e=e.nextSibling}return null}function cp(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"||l==="$~"||l==="&"){if(n===0)return e;n--}else l!=="/$"&&l!=="/&"||n++}e=e.previousSibling}return null}function $m(e,n){function l(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",l,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",l,!0)}return a}function Wm(e){K1(function(){K1(function(n){return e(n)})})}function rp(e,n,l){switch(n=fi(l),e){case"html":if(e=n.documentElement,!e)throw Error(d(452));return e;case"head":if(e=n.head,!e)throw Error(d(453));return e;case"body":if(e=n.body,!e)throw Error(d(454));return e;default:throw Error(d(451))}}function op(e,n,l){for(var a in l){var t=l[a];l.hasOwnProperty(a)&&t!=null&&ge(e,n,a,null,Am,t)}l.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Qn&&(e.onclick=null),Di(e)}function Do(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Di(e)}var kn=new Map,dp=new Set;function pi(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var bl=Z.d;Z.d={f:Pm,r:eh,D:nh,C:lh,L:ah,m:th,X:sh,S:ih,M:ch};function Pm(){var e=bl.f(),n=Gs();return e||n}function eh(e){var n=ka(e);n!==null&&n.tag===5&&n.type==="form"?ff(n):bl.r(e)}var vt=typeof document>"u"?null:document;function up(e,n,l){var a=vt;if(a&&typeof n=="string"&&n){var t=Nn(n);t='link[rel="'+e+'"][href="'+t+'"]',typeof l=="string"&&(t+='[crossorigin="'+l+'"]'),dp.has(t)||(dp.add(t),e={rel:e,crossOrigin:l,href:n},a.querySelector(t)===null&&(n=a.createElement("link"),Je(n,"link",e),Ge(n),a.head.appendChild(n)))}}function nh(e){bl.D(e),up("dns-prefetch",e,null)}function lh(e,n){bl.C(e,n),up("preconnect",e,n)}function ah(e,n,l){bl.L(e,n,l);var a=vt;if(a&&e&&n){var t='link[rel="preload"][as="'+Nn(n)+'"]';n==="image"&&l&&l.imageSrcSet?(t+='[imagesrcset="'+Nn(l.imageSrcSet)+'"]',typeof l.imageSizes=="string"&&(t+='[imagesizes="'+Nn(l.imageSizes)+'"]')):t+='[href="'+Nn(e)+'"]';var i=t;switch(n){case"style":i=mt(e);break;case"script":i=ht(e)}if(!(kn.has(i)||(e=W({rel:"preload",href:n==="image"&&l&&l.imageSrcSet?void 0:e,as:n},l),kn.set(i,e),a.querySelector(t)!==null||n==="style"&&a.querySelector(vi(i))||n==="script"&&a.querySelector(mi(i))))){var c=a.createElement("link");Je(c,"link",e),n==="style"&&(c[Ri]=!0,c.onload=c.onerror=function(){wd(c)}),Ge(c),a.head.appendChild(c)}}}function th(e,n){bl.m(e,n);var l=vt;if(l&&e){var a=n&&typeof n.as=="string"?n.as:"script",t='link[rel="modulepreload"][as="'+Nn(a)+'"][href="'+Nn(e)+'"]',i=t;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ht(e)}if(!kn.has(i)&&(e=W({rel:"modulepreload",href:e},n),kn.set(i,e),l.querySelector(t)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(l.querySelector(mi(i)))return}a=l.createElement("link"),Je(a,"link",e),Ge(a),l.head.appendChild(a)}}}function ih(e,n,l){bl.S(e,n,l);var a=vt;if(a&&e){var t=Ma(a).hoistableStyles,i=mt(e);n=n||"default";var c=t.get(i);if(!c){var o={loading:0,preload:null};if(c=a.querySelector(vi(i)))o.loading=5;else{e=W({rel:"stylesheet",href:e,"data-precedence":n},l),(l=kn.get(i))&&Uo(e,l);var p=c=a.createElement("link");Ge(p),Je(p,"link",e),p._p=new Promise(function(b,N){p.onload=b,p.onerror=N}),p.addEventListener("load",function(){o.loading|=1}),p.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Qs(c,n,a)}c={type:"stylesheet",instance:c,count:1,state:o},t.set(i,c)}}}function sh(e,n){bl.X(e,n);var l=vt;if(l&&e){var a=Ma(l).hoistableScripts,t=ht(e),i=a.get(t);i||(i=l.querySelector(mi(t)),i||(e=W({src:e,async:!0},n),(n=kn.get(t))&&Ho(e,n),i=l.createElement("script"),Ge(i),Je(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(t,i))}}function ch(e,n){bl.M(e,n);var l=vt;if(l&&e){var a=Ma(l).hoistableScripts,t=ht(e),i=a.get(t);i||(i=l.querySelector(mi(t)),i||(e=W({src:e,async:!0,type:"module"},n),(n=kn.get(t))&&Ho(e,n),i=l.createElement("script"),Ge(i),Je(i,"link",e),l.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(t,i))}}function fp(e,n,l,a){var t=(t=Nl.current)?pi(t):null;if(!t)throw Error(d(446));switch(e){case"meta":case"title":return null;case"style":return typeof l.precedence=="string"&&typeof l.href=="string"?(l=mt(l.href),n=Ma(t).hoistableStyles,a=n.get(l),a||(a={type:"style",instance:null,count:0,state:null},n.set(l,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(l.rel==="stylesheet"&&typeof l.href=="string"&&typeof l.precedence=="string"){e=mt(l.href);var i=Ma(t).hoistableStyles,c=i.get(e);if(c||(t=t.ownerDocument||t,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,c),(i=t.querySelector(vi(e)))?i._p||(c.instance=i,c.state.loading=5):(i=kn.get(e),i||(i={rel:"preload",as:"style",href:l.href,crossOrigin:l.crossOrigin,integrity:l.integrity,media:l.media,hrefLang:l.hrefLang,referrerPolicy:l.referrerPolicy},kn.set(e,i)),rh(t,e,i,c.state))),n&&a===null)throw Error(d(528,""));return c}if(n&&a!==null)throw Error(d(529,""));return null;case"script":return n=l.async,l=l.src,typeof l=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(l=ht(l),n=Ma(t).hoistableScripts,a=n.get(l),a||(a={type:"script",instance:null,count:0,state:null},n.set(l,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(d(444,e))}}function mt(e){return'href="'+Nn(e)+'"'}function vi(e){return'link[rel="stylesheet"]['+e+"]"}function pp(e){return W({},e,{"data-precedence":e.precedence,precedence:null})}function rh(e,n,l,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ri]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Ri]=!0,n.onload=n.onerror=wd.bind(null,n),Je(n,"link",l),Ge(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function ht(e){return'[src="'+Nn(e)+'"]'}function mi(e){return"script[async]"+e}function vp(e,n,l){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Nn(l.href)+'"]');if(a)return n.instance=a,Ge(a),a;var t=W({},l,{"data-href":l.href,"data-precedence":l.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ge(a),Je(a,"style",t),Qs(a,l.precedence,e),n.instance=a;case"stylesheet":t=mt(l.href);var i=e.querySelector(vi(t));if(i)return n.state.loading|=4,n.instance=i,Ge(i),i;a=pp(l),(t=kn.get(t))&&Uo(a,t),i=(e.ownerDocument||e).createElement("link"),Ge(i);var c=i;return c._p=new Promise(function(o,p){c.onload=o,c.onerror=p}),Je(i,"link",a),n.state.loading|=4,Qs(i,l.precedence,e),n.instance=i;case"script":return i=ht(l.src),(t=e.querySelector(mi(i)))?(n.instance=t,Ge(t),t):(a=l,(t=kn.get(i))&&(a=W({},l),Ho(a,t)),e=e.ownerDocument||e,t=e.createElement("script"),Ge(t),Je(t,"link",a),e.head.appendChild(t),n.instance=t);case"void":return null;default:throw Error(d(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(a=n.instance,n.state.loading|=4,Qs(a,l.precedence,e));return n.instance}function Qs(e,n,l){for(var a=l.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=a.length?a[a.length-1]:null,i=t,c=0;c<a.length;c++){var o=a[c];if(o.dataset.precedence===n)i=o;else if(i!==t)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=l.nodeType===9?l.head:l,n.insertBefore(e,n.firstChild))}function Uo(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ho(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Zs=null;function mp(e,n,l){if(Zs===null){var a=new Map,t=Zs=new Map;t.set(l,a)}else t=Zs,a=t.get(l),a||(a=new Map,t.set(l,a));if(a.has(e))return a;for(a.set(e,null),l=l.getElementsByTagName(e),t=0;t<l.length;t++){var i=l[t];if(!(i[Ct]||i[Xe]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var c=i.getAttribute(n)||"";c=e+c;var o=a.get(c);o?o.push(i):a.set(c,[i])}}return a}function Go(e,n,l){e=e.ownerDocument||e,e.head.insertBefore(l,n==="title"?e.querySelector("head > title"):null)}function oh(e,n,l){if(l===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function hp(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function gp(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function xp(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yp(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=xp(n),e.suspenseyImages.push(n)),e=fh.bind(e),n.decode().then(e,e))}function dh(e,n,l,a){if(l.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(l.state.loading&4)===0){if(l.instance===null){var t=mt(a.href),i=n.querySelector(vi(t));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=hi.bind(e),n.then(e,e)),l.state.loading|=4,l.instance=i,Ge(i);return}i=n.ownerDocument||n,a=pp(a),(t=kn.get(t))&&Uo(a,t),i=i.createElement("link"),Ge(i);var c=i;c._p=new Promise(function(o,p){c.onload=o,c.onerror=p}),Je(i,"link",a),l.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(l,n),(n=l.state.preload)&&(l.state.loading&3)===0&&(e.count++,l=hi.bind(e),n.addEventListener("load",l),n.addEventListener("error",l))}}var Ks=0;function uh(e,n){return e.stylesheets&&e.count===0&&Fs(e,e.stylesheets),0<e.count||0<e.imgCount?function(l){var a=setTimeout(function(){if(e.stylesheets&&Fs(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Ks===0&&(Ks=62500*_m());var t=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Fs(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Ks?50:800)+n);return e.unsuspend=l,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(t)}}:null}function bp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Fs(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function hi(){this.count--,bp(this)}function fh(){this.imgCount--,bp(this)}var Js=null;function Fs(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Js=new Map,n.forEach(ph,e),Js=null,hi.call(e))}function ph(e,n){if(!(n.state.loading&4)){var l=Js.get(e);if(l)var a=l.get(null);else{l=new Map,Js.set(e,l);for(var t=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<t.length;i++){var c=t[i];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(l.set(c.dataset.precedence,c),a=c)}a&&l.set(null,a)}t=n.instance,c=t.getAttribute("data-precedence"),i=l.get(c)||a,i===a&&l.set(null,t),l.set(c,t),this.count++,a=hi.bind(this),t.addEventListener("load",a),t.addEventListener("error",a),i?i.parentNode.insertBefore(t,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(t,e.firstChild)),n.state.loading|=4}}var gt={$$typeof:He,Provider:null,Consumer:null,_currentValue:il,_currentValue2:il,_threadCount:0};function vh(e,n,l,a,t,i,c,o,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=gc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gc(0),this.hiddenUpdates=gc(null),this.identifierPrefix=a,this.onUncaughtError=t,this.onCaughtError=i,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function Sp(e,n,l,a,t,i,c,o,p,b,N,A){return e=new vh(e,n,l,c,p,b,N,A,o),n=1,i===!0&&(n|=24),i=an(3,null,null,n),e.current=i,i.stateNode=e,n=Wc(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:l,cache:n},lr(i),e}function jp(e){return e?(e=Xa,e):Xa}function wp(e,n,l,a,t,i){t=jp(t),a.context===null?a.context=t:a.pendingContext=t,a=Dl(n),a.payload={element:l},i=i===void 0?null:i,i!==null&&(a.callback=i),l=Ul(e,a,n),l!==null&&(rn(l,e,n),Kt(l,e,n))}function Np(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<n?l:n}}function Lo(e,n){Np(e,n),(e=e.alternate)&&Np(e,n)}function Tp(e){if(e.tag===13||e.tag===31){var n=ra(e,67108864);n!==null&&rn(n,e,67108864),Lo(e,67108864)}}function Ep(e){if(e.tag===13||e.tag===31){var n=bn();n=xc(n);var l=ra(e,n);l!==null&&rn(l,e,n),Lo(e,n)}}var xt=!0;function mh(e,n,l,a){var t=L.T;L.T=null;var i=Z.p;try{Z.p=2,Bo(e,n,l,a)}finally{Z.p=i,L.T=t}}function hh(e,n,l,a){var t=L.T;L.T=null;var i=Z.p;try{Z.p=8,Bo(e,n,l,a)}finally{Z.p=i,L.T=t}}function Bo(e,n,l,a){if(xt){var t=Yo(a);if(t===null)So(e,n,a,Is,l),zp(e,a);else if(xh(t,e,n,l,a))a.stopPropagation();else if(zp(e,a),n&4&&-1<gh.indexOf(e)){for(;t!==null;){var i=ka(t);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var c=aa(i.pendingLanes);if(c!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;c;){var p=1<<31-pn(c);o.entanglements[1]|=p,c&=~p}nl(i),(ue&6)===0&&(Ds=un()+500,oi(0))}}break;case 31:case 13:o=ra(i,2),o!==null&&rn(o,i,2),Gs(),Lo(i,2)}if(i=Yo(a),i===null&&So(e,n,a,Is,l),i===t)break;t=i}t!==null&&a.stopPropagation()}else So(e,n,a,null,l)}}function Yo(e){return e=Tc(e),qo(e)}var Is=null;function qo(e){if(Is=null,e=ta(e),e!==null){var n=m(e);if(n===null)e=null;else{var l=n.tag;if(l===13){if(e=T(n),e!==null)return e;e=null}else if(l===31){if(e=H(n),e!==null)return e;e=null}else if(l===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Is=e,null}function Ap(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_0()){case ud:return 2;case fd:return 8;case _i:case C0:return 32;case pd:return 268435456;default:return 32}default:return 32}}var Xo=!1,Jl=null,Fl=null,Il=null,gi=new Map,xi=new Map,$l=[],gh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zp(e,n){switch(e){case"focusin":case"focusout":Jl=null;break;case"dragenter":case"dragleave":Fl=null;break;case"mouseover":case"mouseout":Il=null;break;case"pointerover":case"pointerout":gi.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xi.delete(n.pointerId)}}function yi(e,n,l,a,t,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:l,eventSystemFlags:a,nativeEvent:i,targetContainers:[t]},n!==null&&(n=ka(n),n!==null&&Tp(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,t!==null&&n.indexOf(t)===-1&&n.push(t),e)}function xh(e,n,l,a,t){switch(n){case"focusin":return Jl=yi(Jl,e,n,l,a,t),!0;case"dragenter":return Fl=yi(Fl,e,n,l,a,t),!0;case"mouseover":return Il=yi(Il,e,n,l,a,t),!0;case"pointerover":var i=t.pointerId;return gi.set(i,yi(gi.get(i)||null,e,n,l,a,t)),!0;case"gotpointercapture":return i=t.pointerId,xi.set(i,yi(xi.get(i)||null,e,n,l,a,t)),!0}return!1}function _p(e){var n=ta(e.target);if(n!==null){var l=m(n);if(l!==null){if(n=l.tag,n===13){if(n=T(l),n!==null){e.blockedOn=n,bd(e.priority,function(){Ep(l)});return}}else if(n===31){if(n=H(l),n!==null){e.blockedOn=n,bd(e.priority,function(){Ep(l)});return}}else if(n===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $s(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var l=Yo(e.nativeEvent);if(l===null){l=e.nativeEvent;var a=new l.constructor(l.type,l);Nc=a,l.target.dispatchEvent(a),Nc=null}else return n=ka(l),n!==null&&Tp(n),e.blockedOn=l,!1;n.shift()}return!0}function Cp(e,n,l){$s(e)&&l.delete(n)}function yh(){Xo=!1,Jl!==null&&$s(Jl)&&(Jl=null),Fl!==null&&$s(Fl)&&(Fl=null),Il!==null&&$s(Il)&&(Il=null),gi.forEach(Cp),xi.forEach(Cp)}function Ws(e,n){e.blockedOn===n&&(e.blockedOn=null,Xo||(Xo=!0,r.unstable_scheduleCallback(r.unstable_NormalPriority,yh)))}var Ps=null;function Op(e){Ps!==e&&(Ps=e,r.unstable_scheduleCallback(r.unstable_NormalPriority,function(){Ps===e&&(Ps=null);for(var n=0;n<e.length;n+=3){var l=e[n],a=e[n+1],t=e[n+2];if(typeof a!="function"){if(qo(a||l)===null)continue;break}var i=ka(l);i!==null&&(e.splice(n,3),n-=3,wr(i,{pending:!0,data:t,method:l.method,action:a},a,t))}}))}function yt(e){function n(p){return Ws(p,e)}Jl!==null&&Ws(Jl,e),Fl!==null&&Ws(Fl,e),Il!==null&&Ws(Il,e),gi.forEach(n),xi.forEach(n);for(var l=0;l<$l.length;l++){var a=$l[l];a.blockedOn===e&&(a.blockedOn=null)}for(;0<$l.length&&(l=$l[0],l.blockedOn===null);)_p(l),l.blockedOn===null&&$l.shift();if(l=(e.ownerDocument||e).$$reactFormReplay,l!=null)for(a=0;a<l.length;a+=3){var t=l[a],i=l[a+1],c=t[ln]||null;if(typeof i=="function")c||Op(l);else if(c){var o=null;if(i&&i.hasAttribute("formAction")){if(t=i,c=i[ln]||null)o=c.formAction;else if(qo(t)!==null)continue}else o=c.action;typeof o=="function"?l[a+1]=o:(l.splice(a,3),a-=3),Op(l)}}}function kp(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(c){return t=c})},focusReset:"manual",scroll:"manual"})}function n(){t!==null&&(t(),t=null),a||setTimeout(l,20)}function l(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,t=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(l,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),t!==null&&(t(),t=null)}}}function Vo(e){this._internalRoot=e}ec.prototype.render=Vo.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(d(409));var l=n.current,a=bn();wp(l,a,e,n,null,null)},ec.prototype.unmount=Vo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;wp(e.current,2,null,e,null,null),Gs(),n[Oa]=null}};function ec(e){this._internalRoot=e}ec.prototype.unstable_scheduleHydration=function(e){if(e){var n=yd();e={blockedOn:null,target:e,priority:n};for(var l=0;l<$l.length&&n!==0&&n<$l[l].priority;l++);$l.splice(l,0,e),l===0&&_p(e)}};var Mp=u.version;if(Mp!=="19.3.1")throw Error(d(527,Mp,"19.3.1"));Z.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(d(188)):(e=Object.keys(e).join(","),Error(d(268,e)));return e=_(n),e=e!==null?z(e):null,e=e===null?null:e.stateNode,e};var bh={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{At=nc.inject(bh),fn=nc}catch{}}return Si.createRoot=function(e,n){if(!g(e))throw Error(d(299));var l=!1,a="",t=jf,i=wf,c=Nf;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(t=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError)),n=Sp(e,1,!1,null,null,l,a,null,t,i,c,kp),e[Oa]=n.current,bo(e),new Vo(n)},Si.hydrateRoot=function(e,n,l){if(!g(e))throw Error(d(299));var a=!1,t="",i=jf,c=wf,o=Nf,p=null;return l!=null&&(l.unstable_strictMode===!0&&(a=!0),l.identifierPrefix!==void 0&&(t=l.identifierPrefix),l.onUncaughtError!==void 0&&(i=l.onUncaughtError),l.onCaughtError!==void 0&&(c=l.onCaughtError),l.onRecoverableError!==void 0&&(o=l.onRecoverableError),l.formState!==void 0&&(p=l.formState)),n=Sp(e,1,!0,n,l??null,a,t,p,i,c,o,kp),n.context=jp(null),l=n.current,a=bn(),a=xc(a),t=Dl(a),t.callback=null,Ul(l,t,a),l=a,n.current.lanes=l,_t(n,l),nl(n),e[Oa]=n.current,bo(e),new ec(n)},Si.version="19.3.1",Si}var Xp;function Oh(){if(Xp)return Ko.exports;Xp=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(u){console.error(u)}}return r(),Ko.exports=Ch(),Ko.exports}var kh=Oh();const Mh=r=>r.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Rh=r=>r.replace(/^([A-Z])|[\s-_]+(\w)/g,(u,f,d)=>d?d.toUpperCase():f.toLowerCase()),Vp=r=>{const u=Rh(r);return u.charAt(0).toUpperCase()+u.slice(1)},t0=(...r)=>r.filter((u,f,d)=>!!u&&u.trim()!==""&&d.indexOf(u)===f).join(" ").trim(),Dh=r=>{for(const u in r)if(u.startsWith("aria-")||u==="role"||u==="title")return!0};var Uh={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Hh=M.forwardRef(({color:r="currentColor",size:u=24,strokeWidth:f=2,absoluteStrokeWidth:d,className:g="",children:m,iconNode:T,...H},O)=>M.createElement("svg",{ref:O,...Uh,width:u,height:u,stroke:r,strokeWidth:d?Number(f)*24/Number(u):f,className:t0("lucide",g),...!m&&!Dh(H)&&{"aria-hidden":"true"},...H},[...T.map(([_,z])=>M.createElement(_,z)),...Array.isArray(m)?m:[m]]));const te=(r,u)=>{const f=M.forwardRef(({className:d,...g},m)=>M.createElement(Hh,{ref:m,iconNode:u,className:t0(`lucide-${Mh(Vp(r))}`,`lucide-${r}`,d),...g}));return f.displayName=Vp(r),f};const Gh=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],nd=te("arrow-down",Gh);const Lh=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Aa=te("arrow-left",Lh);const Bh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],jl=te("arrow-right",Bh);const Yh=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Tt=te("arrow-up-right",Yh);const qh=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Xh=te("arrow-up",qh);const Vh=[["rect",{width:"18",height:"14",x:"3",y:"5",rx:"2",ry:"2",key:"12ruh7"}],["path",{d:"M7 15h4M15 15h2M7 11h2M13 11h4",key:"1ueiar"}]],Qh=te("captions",Vh);const Zh=[["path",{d:"M12 16v5",key:"zza2cw"}],["path",{d:"M16 14v7",key:"1g90b9"}],["path",{d:"M20 10v11",key:"1iqoj0"}],["path",{d:"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15",key:"1fw8x9"}],["path",{d:"M4 18v3",key:"1yp0dc"}],["path",{d:"M8 14v7",key:"n3cwzv"}]],Kh=te("chart-no-axes-combined",Zh);const Jh=[["path",{d:"M18 6 7 17l-5-5",key:"116fxf"}],["path",{d:"m22 10-7.5 7.5L13 16",key:"ke71qq"}]],Fh=te("check-check",Jh);const Ih=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],id=te("check",Ih);const $h=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Wh=te("chevron-right",$h);const Ph=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Qp=te("chevron-up",Ph);const e2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],n2=te("circle-check",e2);const l2=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],a2=te("copy",l2);const t2=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],i2=te("crosshair",t2);const s2=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],sd=te("download",s2);const c2=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],r2=te("eye-off",c2);const o2=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],d2=te("eye",o2);const u2=[["path",{d:"m18.226 5.226-2.52-2.52A2.4 2.4 0 0 0 14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.351",key:"1k2beg"}],["path",{d:"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",key:"2t3380"}],["path",{d:"M8 18h1",key:"13wk12"}]],i0=te("file-pen-line",u2);const f2=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],p2=te("image",f2);const v2=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ic=te("layers",v2);const m2=[["rect",{width:"8",height:"18",x:"3",y:"3",rx:"1",key:"oynpb5"}],["path",{d:"M7 3v18",key:"bbkbws"}],["path",{d:"M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",key:"1qboyk"}]],s0=te("library-big",m2);const h2=[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]],g2=te("library",h2);const x2=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"m21 3-7 7",key:"1l2asr"}],["path",{d:"m3 21 7-7",key:"tjx5ai"}],["path",{d:"M9 21H3v-6",key:"wtvkvv"}]],wt=te("maximize-2",x2);const y2=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],b2=te("menu",y2);const S2=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],Ea=te("play",S2);const j2=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],w2=te("refresh-cw",j2);const N2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ti=te("rotate-ccw",N2);const T2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]],E2=te("scan-search",T2);const A2=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["path",{d:"M7 8h8",key:"1jbsf9"}],["path",{d:"M7 12h10",key:"b7w52i"}],["path",{d:"M7 16h6",key:"1vyc9m"}]],z2=te("scan-text",A2);const _2=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],sc=te("sparkles",_2);const C2=[["path",{d:"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",key:"qn84l0"}],["path",{d:"M13 5v2",key:"dyzc3o"}],["path",{d:"M13 17v2",key:"1ont0d"}],["path",{d:"M13 11v2",key:"1wjjxi"}]],c0=te("ticket",C2);const O2=[["rect",{width:"8",height:"8",x:"3",y:"3",rx:"2",key:"by2w9f"}],["path",{d:"M7 11v4a2 2 0 0 0 2 2h4",key:"xkn7yn"}],["rect",{width:"8",height:"8",x:"13",y:"13",rx:"2",key:"1cgmvn"}]],k2=te("workflow",O2);const M2=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],cd=te("x",M2);const R2=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],D2=te("zoom-in",R2);const U2=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]],H2=te("zoom-out",U2),G2=JSON.parse(document.getElementById("embedded-files")?.textContent??"{}");function ll(r){return G2[r]||r}function r0({size:r=32}){return s.jsx("svg",{width:r,height:r,viewBox:"0 0 36 36",fill:"currentColor","aria-hidden":"true",children:[0,30,60,90,120,150].map(u=>s.jsx("path",{d:"M16 0h4v36h-4z",transform:"rotate("+u+" 18 18)"},u))})}function o0({frames:r}){return s.jsx("span",{className:"report-art","aria-label":"心智测评报告实录",children:[1,0,2].map(u=>s.jsx("img",{src:ll(r[u]),loading:"lazy",draggable:"false",alt:["心智原型","成长路径","内在资源"][u]},u))})}function rd({full:r}){return s.jsxs("a",{className:r?"btn solid":"resume",href:ll("./Carrie-AI-Portfolio.pdf"),download:"Carrie-AI-Portfolio.pdf",children:[r&&"下载","项目履历",s.jsx(sd,{size:16,"aria-hidden":"true"})]})}const Zp=[["home","首页"],["projects","核心项目"],["others","工具与 Skill"],["method","工作方法"],["about","关于我"]];function L2({route:r,detail:u}){const[f,d]=M.useState(!1),[g,m]=M.useState(r);return M.useEffect(()=>{function T(){const H=Zp.filter(([_])=>document.getElementById(_)?.getBoundingClientRect().top<=140),O=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-3;m(O&&window.scrollY>0?"about":H.at(-1)?.[0])}if(!u)return T(),window.addEventListener("scroll",T,{passive:!0}),()=>window.removeEventListener("scroll",T)},[u,r]),M.useEffect(()=>{d(!1)},[r]),s.jsx("header",{className:"site-head",children:s.jsxs("div",{className:"wrap bar",children:[s.jsxs("a",{href:"#home","aria-label":"Carrie 首页",className:"logo",onClick:()=>d(!1),children:[s.jsx(r0,{size:29}),"Carrie"]}),s.jsx("nav",{"aria-label":"主导航",id:"main-nav",className:f?"opened":"",children:Zp.map(([T,H])=>s.jsx("a",{href:"#"+T,"aria-current":T===(u?"projects":g)?"location":void 0,onClick:()=>d(!1),children:H},T))}),s.jsx(rd,{}),s.jsx("button",{className:"menu-btn","aria-controls":"main-nav","aria-expanded":f,"aria-label":f?"收起导航":"展开导航",onClick:()=>d(!f),children:f?s.jsx(cd,{}):s.jsx(b2,{})})]})})}function B2(){return s.jsxs("footer",{className:"wrap site-footer",children:[s.jsx("span",{children:"© 2026 Carrie"}),s.jsxs("a",{href:"#home",children:["返回首页 ",s.jsx(Xh,{size:15})]})]})}function za({label:r,children:u}){return s.jsxs("div",{className:"section-title",children:[s.jsxs("div",{className:"micro",children:[s.jsx("i",{}),r]}),s.jsx("h2",{children:u})]})}function cc({images:r,start:u,onClose:f}){const[d,g]=M.useState(u),[m,T]=M.useState(!1),H=M.useRef(),O=M.useRef(),_=w=>{T(!1),g(R=>(R+w+r.length)%r.length)};M.useEffect(()=>{const w=document.activeElement,R=document.body.style.overflow;document.body.style.overflow="hidden",H.current.focus();function ne(J){if(J.key==="Escape"&&f(),J.key==="ArrowLeft"&&_(-1),J.key==="ArrowRight"&&_(1),J.key==="Tab"){const Te=[...O.current.querySelectorAll("button")],fe=Te.indexOf(document.activeElement)+(J.shiftKey?-1:1);J.preventDefault(),Te[(fe+Te.length)%Te.length].focus()}}return window.addEventListener("keydown",ne),()=>{window.removeEventListener("keydown",ne),document.body.style.overflow=R,w?.focus({preventScroll:!0})}},[]);const z=r[d];return s.jsxs("div",{className:"gallery",ref:O,role:"dialog","aria-modal":"true","aria-label":"项目截图预览",children:[s.jsxs("div",{className:"gallery-top",children:[s.jsxs("span",{children:[d+1," / ",r.length]}),s.jsx("strong",{children:z.title}),s.jsx("button",{className:"round","aria-label":m?"适应窗口":"放大原图",onClick:()=>T(!m),children:m?s.jsx(H2,{size:19}):s.jsx(D2,{size:19})}),s.jsx("button",{className:"round","aria-label":"关闭预览",ref:H,onClick:f,children:s.jsx(cd,{size:20})})]}),s.jsx("div",{className:"gallery-display"+(m?" zoomed":""),onClick:w=>{w.target===w.currentTarget&&f()},children:s.jsx("img",{src:ll(z.src),alt:z.title,onClick:()=>T(!m)},z.src)}),s.jsxs("div",{className:"gallery-bottom",children:[s.jsx("button",{className:"round","aria-label":"上一张",onClick:()=>_(-1),children:s.jsx(Aa,{size:19})}),s.jsx("p",{"aria-live":"polite",children:z.caption}),s.jsx("button",{className:"round","aria-label":"下一张",onClick:()=>_(1),children:s.jsx(jl,{size:19})})]})]})}const Ae=(r,u,f)=>({src:"./assets/"+r,title:u,caption:f}),rc=[{id:"assessment",featured:!0,number:"01",short:"测评工坊",title:"测评工坊",category:"AI PRODUCT · 0→1",badge:"Vibe Coding · 0→1 平台",action:"体验测评工坊 Demo",status:"企业内部系统 · 0 → 1 自研配置后台与 H5 端",role:"心理测评研发、带队设计 H5 报告、Vibe Coding 独立开发后台与渲染端、验收并延伸至销售与运营",question:"做心理测评，为什么要先改样稿再从零自研一套平台？",hook:"原有测评后台录入排版费时、无法呈现新版 H5 报告且不支持 MCP。我先带队用 H5 样稿验证阅读体验，再独立开发配置后台、计分引擎与 H5 端，并延伸支持销售赠测与运营复盘。",cardOutcome:"测评用户数翻 4 倍 · 完成效率提升 70% · 4,058 份累计答卷",summary:{pain:"传统流程制作和上传测评报告耗时长，旧后台无法还原新版图表版式，也没有批量导入能力。",solution:"先做 H5 样稿验证呈现价值，再用 AI 辅助编程 0→1 自研配置后台、计分引擎与 MCP 批量导入链路。",outcome:"新工坊接入后，平台做测评的用户数翻 4 倍，心理测评完成效率提升 70%；累计 3,264 名去重访客提交 4,058 份答卷，并完成 534 条显示条件回读验收。"},demoTitle:"可交互工作台：H5 报告、答卷切换与配套后台",demoIntro:"展开后可切换不同答卷查看心智图谱变化，回放 MCP 批量交付与回读验收，并切换运营、销售、研发三个角色视角。",proof:"平台累计数据取自 2026 年 6 月 11 日首条提交至 12 月 30 日 17:54（北京时间）。按浏览器访客标识去重，149 份无标识答卷仅计入提交数。数据覆盖生产库历史测评，包含可能的试答。",stats:[["3,264","累计完成测评的去重访客"],["4,058","累计提交答卷"],["36","收到答卷的测评"]],frames:["./assets/assessment/mind-top.png","./assets/assessment/mind-growth.png","./assets/assessment/mind-resources.png"],cover:"./assets/assessment/mind-top.png",story:[["先验后建","先用 H5 样稿验证报告价值，确认旧后台受限再立项自研","需求来自日常心理测评研发的真实卡点。我没有一上来就重写系统，而是先带测评同事做出 H5 报告样稿，用“原型名片给结论 → 图谱讲依据 → 经营场景给建议”验证体验。确认旧后台既无法还原图表版式又不支持 MCP 批量导入后，才立项从零自研，避免无效开发。"],["0→1 与排障","用 Vibe Coding 独立开发全链路，解决雷达图渲染阻塞","我用 AI 辅助编程独立完成量表编辑器、计分引擎、H5 渲染端与 MCP 导入接口，让测评同事审核完内容即可批量导入草稿，省去逐段录入和二次排版。遇到《理想恋人》自定义雷达图被过滤的阻塞时，收窄为按分数绘图的安全 SVG 支持，并让编辑器与 H5 端复用同一套渲染逻辑。"],["验收与协同","全量回读核验 534 条条件，并把工具延伸到销售与运营","验收阶段用 4,096 种风格题答法与 200 份随机答卷校验计分，导入后回读核对全部 123 个模块和 534 条显示条件，抽查 20 个模块在 390/430/1440 三种屏宽下均无横向溢出。上线后继续对接销售批次发码赠测（5 码本地验证 + 线上实测兑换）与运营周报复盘，打通跨部门日常使用。"]],result:"新测评工坊接入后，平台做测评的用户数翻 4 倍，心理测评完成效率提升 70%，生产库累计 3,264 名去重访客提交 4,058 份答卷。测评同事通过 MCP 批量导入省去重复录入与排版；12 月 9 日验收心智测评草稿时，首屏与资源图回读截图与导入前预览一致，12 月 11 日发布 v12。截至 12 月 25 日 14 时，固定上架 11 个测评，当周收到 218 份答卷。",reflection:{pitfall:"初期希望支持任意自定义图表，结果《理想恋人》雷达图导入后被平台过滤为空白；同时从零自研也带来了长期维护与多角色适配成本。",learned:"内部工具立项要克制边界：先用低成本样稿验证价值，再决定是否自研；遇到复杂图形需求，应把开放代码收窄为按分数驱动的安全结构化组件。",next:"结合运营周报持续追踪不同上架测评的完测率与报告阅读表现，把配置规范与 MCP 批量验收流程沉淀为团队标准上线手册。"},images:[Ae("assessment/mind-top.png","心智原型名片","线上草稿回读后渲染的示例首屏，人物只作经营风格参照。"),Ae("assessment/mind-growth.png","横向与纵向成长","导入前预览，按企业阶段与团队规模给出协作建议。"),Ae("assessment/mind-resources.png","内在资源分布","平台回读示例，突出显示当前答卷相对靠前的两项资源。"),Ae("assessment/mind-sketch.png","H5 设计原稿","带领测评同事制作的心智测评 H5 样稿，点击放大后可滚动查看。"),Ae("assessment/question.png","量表编辑器","支持配置题目、选项与反向计分。"),Ae("assessment/weekly.png","运营周报","固定 11 个上架测评的周度答卷与渠道复盘视图。")]},{id:"game",featured:!1,number:"S1",short:"游戏 UX 评审",title:"游戏 UX 评审工作台",category:"GAME UX",badge:"业余探索 · 自动化评审",action:"体验游戏评审 Demo",status:"游戏研发提效 · 批量评审与人工复核工作台",role:"拆解评分标准、整理同类参考图库、开发评审工作流、复核评测结果",question:"怎样让 AI 评审游戏界面时有据可查，并让美术和策划愿意用？",hook:"面对游戏界面人工走查标准分散、耗时较长的问题，我把 UX 规范拆成 78 项可核验评分项与同类参考图库，做出从批量送审到人工复核审批的工作台。",cardOutcome:"13 张实机评测 · 背包 60 分 → 改稿 100 分",summary:{pain:"界面评审依赖人工逐张走查，标准分散，改稿前后缺乏统一的对比依据。",solution:"结合 Apple HIG、WCAG 与交互原则拆出 6 类界面 78 项评分项和 10 张参考图，开发批量送审到人工复核的工作台。",outcome:"跑通首批 13 张实机截图自动评测与 P0 复核；背包原稿 60 分，按建议补充搜索与筛选的方案 A 复评达 100 分。"},demoTitle:"可交互工作台：批量评审与双图对照",demoIntro:"展开后可在 13 张实机截图里筛选 P0，点开「背包」对照《我的花园世界》仓库图，体验人工复核与导出离线 H5。",proof:"评分规则库与参考图库 · 首批 13 张实机截图覆盖 5 类场景 · 另含 Unity 热区与真机排版核验",stats:[["6","类游戏界面"],["78","个量化评分项"],["10","张同类参考图"]],frames:["replay/bag.webp","replay/ref-bag_warehouse.webp","replay/bag-a.webp"].map(r=>"./assets/game/"+r),cover:"./assets/game/replay/bag.webp",story:[["拆解标准","把模糊的体验评价，拆成 78 个评分项与 10 张参考图","直接让大模型自由点评往往流于空泛。我先整理 Apple HIG、WCAG 与菲茨定律等原则，为 6 类游戏界面拆出 78 个评分项和每类 4 条 P0 检查；同时按玩家任务收录 10 张《我的花园世界》同类界面作对照。比如待审背包缺少搜索和品质排序，对着参考仓库图就能直接讨论改法。"],["解决阻力","AI 标画面依据、程序算分、人保留纠偏与最终审批权","为降低美术与策划对 AI 评测的抵触，我没有把 AI 打分做成黑盒定论，而是让 AI 识别场景并逐项标出画面依据，由程序按权重算分，同时保留人工纠正分类、审批通过/退回与导出离线 H5 的入口。例如「待领取通知」初判为主界面（置信度 95%），经人工纠正按「邮件与设置」完成评审。"],["复核闭环","识别加载态误报，并用背包改稿验证规则有效性","首批 13 张实机截图全部完成评测，其中 3 张触发 P0。回看「居民订单」原图发现画面仍处于“正在同步订单”的加载态，据此明确需等待加载完成再送审，避免误报干扰研发。背包原稿开发态评分为 60 分，按建议补齐搜索、品质筛选和选中反馈的方案 A 在复评中获得 100 分。"]],result:"两批共 14 条记录已进入人工审批流，跑通了从批量送审、规则扣分到人工复核审批与离线 H5 导出的完整闭环。",reflection:{pitfall:"首批实机评测中，静态截图把「居民订单」“正在同步订单”的加载态误判为 P0 缺陷，且「待领取通知」初判场景发生偏差。",learned:"AI 适合做前置筛查和给出画面依据，不适合替代研发与美术拍板；保留人工纠偏和审批权，才能降低跨部门落地阻力。",next:"补充送审前截图状态规范校验，并用两版背包的同任务寻物实测验证玩家真实耗时与误点率，同时将 Unity 热区测量纳入前置校验。"},images:[Ae("game/replay/bag.webp","待审背包原稿","实机批次的背包原稿。顶部是装饰标题，底部有分类标签，画面中没有搜索框。"),Ae("game/replay/ref-bag_warehouse.webp","同类参考 · 仓库","《我的花园世界》仓库。搜索和品质排序放在物品网格上方，选中后在底部显示详情。"),Ae("game/replay/bag-a.webp","背包改稿 · 方案 A","单独复评的改稿。对照原图补齐了搜索、筛选和选中提示，复评达 100 分（待人工复核）。"),Ae("game/replay/orders.webp","居民订单 · P0 复核","截图时订单仍在同步，回看原图排除了加载态误报。"),Ae("game/bag-targets.png","补充验证 · Unity 热区","另用 Unity 测量可点击区域。仓库两个加号为 28 × 28 px，项目及格线为 88 px。"),Ae("game/overflow.jpg","补充验证 · 真机排版","兑换商城真机核对，对比设计稿定位长文案越框问题。")]},{id:"ip",featured:!0,number:"02",short:"IP 运营工作台",title:"IP 运营工作台",category:"DIFY WORKFLOW",badge:"IP 知识库 · Dify Agent 编排",action:"体验内容运营 Demo",status:"IP 知识库建设 · Dify Agent 编排",role:"清洗老师的书籍与课程资料、搭建知识库、编排 Dify 工作流、设计五维评分和复测",question:"怎样把两支运营团队的抖音备稿做成一套可复用流程？",hook:"要为迪尔茨和吉利根写抖音口播，先得让 AI 检索到各自的理论、案例与术语。我把两位老师的书籍和课程清洗成独立知识库，再用 Dify 编排从检索、起稿到复核与字幕交付的流程。",cardOutcome:"2 位老师各自建库 · 4 条 Dify 工作流 · 60 篇同题复测",summary:{pain:"两支团队备稿、改稿、核对口吻和对齐双语字幕高度依赖人工，经验难以跨成员复用。",solution:"按老师清洗书籍、课程和字幕，分别整理理论、案例与中英术语。用 Dify 编排分库检索、分支生成、自检和人工复核，接入双空间工作台。",outcome:"用 60 篇同题复测定位 26 篇低分问题并迭代至 V3.4.2，向研发交付接口约定与验收清单，向运营输出 11 张跟练教程。"},demoTitle:"可交互工作台：双空间生成、评分与字幕审校",demoIntro:"展开后可在迪尔茨空间选择选题、回放生成并送入五维评分，或切到吉利根空间校对并导出剪映双轨 SRT 字幕。",proof:"覆盖迪尔茨与吉利根两支运营团队 · 稿件研究与 60 篇同题复测数据来自迪尔茨",stats:[["2","支运营团队"],["172","篇历史稿拆解"],["4","条 Dify 工作流"]],frames:["./assets/ip/01.webp","./assets/ip/05.webp","./assets/ip/07.webp"],cover:"./assets/ip/01.webp",story:[["知识库建设","清洗书籍和课程，为两位老师各建一套知识库","两支团队都要为老师准备抖音口播，但所需素材不同。我清洗书籍、线上和线下课讲稿及字幕，按主题或概念切分，分别整理为核心理论、课程案例、中英术语和表达边界。迪尔茨的素材侧重管理场景，吉利根的素材保留关系主题、原声故事与具身练习。我用代表性选题检查检索结果能否找到对应老师的理论和案例。"],["流程开发","用 Dify Agent 编排把知识检索、生成和自检接起来","我把选题和视频类型接到检索分支，先取当前老师的知识，再按时长找对应的高赞稿范例。生成流能并行试写不同切角和结构，程序检查篇幅、格式与人称，不合格时修复一次，随后提示运营复核。我将生成、独立改稿、五维评分和音画对齐四条流接入工作台。新增老师可换知识库、术语和口吻规则，复用同一套流程。"],["范例与评分","把高赞稿的写法和编辑判断变成可复用的标准","我拆解高赞稿的开场、论证与收尾，再用 172 篇迪尔茨历史稿校准四类结构，并为短稿和长稿整理独立范例库。评分流从观点、开场、逻辑、老师口吻和中英表达五个维度找原文依据，结合当前空间规则给出分数与具体改法。"],["复测与推广","用 60 篇同题复测纠偏，并交付 11 页操作教程推动上手","V3.2.2 跑 10 个话题共 60 篇稿件虽通过生成自检，但人工评分有 26 篇低于 70 分（集中在标题照搬、缺少具体冲突与术语偏难，其中 12 篇指出术语难懂）。据此补写具体场景与对话约束，V3.4.2 同题重跑保留 26 组对照供复评。同步交付前端原型、接口约定、验收清单和 11 张跟练教程，降低团队使用门槛。"]],result:"交付物包含双空间原型、4 条 Dify 工作流配置、接口约定、上线验收清单及 11 页图文跟练教程。上线验收明确要求核对双账号空间隔离，以及双轨 SRT 导入剪映后保持原时间轴。",reflection:{pitfall:"V3.2.2 同题跑出的 60 篇稿件全部通过了“生成自检”，但人工评分仍有 26 篇低于 70 分，问题集中在标题照搬、缺少具体冲突与术语偏难。",learned:"不能让生成模型“既当运动员又当裁判”。必须把评分拆成独立工作流，并用真实低分案例反推提示词里的具体管理场景与对话约束。",next:"推进 V3.4.2 26 组前后对照的人工复评，持续把人工确认的优质稿回流至范例库，并跟踪双团队在备稿与字幕环节的日常使用率。"},images:[Ae("ip/01.webp","操作教程 · 工作台首页","运营从文案生成模块进入，填写主题、用途和生成方式，从多版稿里挑选。"),Ae("ip/05.webp","操作教程 · 选稿与改稿","运营可原地编辑或发出明确修改指令，保留当前版本上下文。"),Ae("ip/07.webp","操作教程 · 五维评分","展示总分、五维拆解、规则命中情况与可执行改稿建议。"),Ae("ip/09.webp","操作教程 · 成稿与范例库","按空间查找历史成稿，人工确认的优质稿可按时长回流范例库。"),Ae("ip/11.webp","操作教程 · 双语字幕审校","核对每句中英文和时间码，导出剪映双轨 SRT 交给剪辑。")]}],ji=rc.find(r=>r.id==="ip").images,Ni=[ji[0],Ae("ip/02.webp","填写选题","选择视频用途和生成方式，输入主题与补充要求。"),Ae("ip/03.webp","选择流派和交付格式","根据内容需要选择流派、骨架、批量模式和输出语言。"),Ae("ip/04.webp","跟进异步任务","查看后台任务状态，完成后回到生成结果。"),ji[1],Ae("ip/06.webp","关联原稿评分","保留来源稿件，确认待评文本后发起评分。"),ji[2],Ae("ip/08.webp","独立体检","需要临时评估一段文字时，单独粘贴待评内容。"),ji[3],Ae("ip/10.webp","导入字幕","导入已有文本或 SRT，按视频比例设置字幕长度。"),ji[4]],St=rc.filter(r=>r.featured),Y2=[{id:"course-review",team:"课程与内容团队",tag:"审稿提效 50% · PoC → MVP",title:"课程视频 AI 审稿台",summary:"面向课程视频人工逐帧校对耗时的痛点，组合 ASR 词级时间码、字幕 OCR 与双 Agent 编排，自动产出带时间码和截图证据的审查稿 Excel。",highlights:["结合人工审稿使整体效率提升 50%；严格按“先 PoC 门禁、再立项 MVP”推进，避免无效开发","经 10 行样表人工逐行复核，检出人工遗漏问题并明确补齐标点检查需求后进入 MVP"],chips:["提效 50%","多模态对齐","双 Agent 编排","Excel 证据导出"]},{id:"social-skills",team:"市场与内容运营",tag:"可复用 Skill · 飞书直连",title:"社媒评论采集与用户画像 Skill 套件",summary:"将小红书笔记详情、抖音一/二级评论与知乎评论抓取封装为带环境自检的标准化 Skill，同事可直接复用，并串联评论与头像用户画像分析。",highlights:["支持小红书、抖音、知乎数据采集并导出 JSONL / CSV / XLSX，降低运营手工整理成本","画像分析 Skill 直连飞书多维表，自动交付简图、详图、PDF 与原始数据表"],chips:["小红书/抖音/知乎爬虫","用户画像分析","飞书多维表","同事一键复用"]},{id:"assessment-skills",team:"测评研发团队",tag:"SOP 固化 · 自动化验收",title:"测评制作与 MCP 上线校验 Skill 链",summary:"将书籍拆解转量表、中文报告写作规范与 MCP 批量上传验收沉淀为系列专用 Skill，把隐性质量要求变成自动化执行门禁。",highlights:["覆盖书籍转测评框架、报告排版规范与 MCP 上传同步，减少跨成员交付口径偏差","强制约束线上回读对账与多屏宽渲染抽查，避免仅凭接口返回成功就误判上线"],chips:["书籍转量表","MCP 上传校验","回读对账","团队 SOP 沉淀"]},{id:"game-ux",team:"业余跨界探索",tag:"保留可交互 Demo",title:"游戏 UX 评审工作台",summary:"业余帮游戏行业朋友探索的界面自动评审工具。拆解 6 类界面 78 项评分项与 10 张同类参考图，跑通批量送审、P0 核查与人工审批闭环。",highlights:["完成首批 13 张实机截图自动评测，识别出加载态误报并保留人工纠偏与审批权","背包原稿 60 分，按建议补齐搜索与筛选的方案 A 复评达 100 分，支持导出离线 H5"],chips:["78 项评分标尺","批量送审","人工复核审批","离线 H5 导出"],caseId:"game"}],jt=[{name:"上周",dates:"12.12 — 12.18",total:308,listed:227,funnel:[253,204,158],wechat:98,direct:129},{name:"本周",dates:"12.19 — 12.25",total:227,listed:218,funnel:[226,181,143],wechat:102,direct:116}],Kp=["进入答题页","提交答卷","到达报告末尾"],q2={total:"全目录 · 34 项",listed:"固定上架 · 11 项"};function X2(){const[r,u]=M.useState("total"),f=jt[0][r],d=f-jt[1][r],g=(100*d/f).toFixed(1);return s.jsxs("section",{className:"ad-compare","aria-label":"答卷变化",children:[s.jsx("h4",{children:"本周少收了多少份答卷？"}),s.jsx("div",{className:"ad-segments",role:"group","aria-label":"比较范围",children:Object.entries(q2).map(([m,T])=>s.jsx("button",{type:"button","aria-pressed":r===m,onClick:()=>u(m),children:T},m))}),s.jsxs("div",{className:"ad-delta","aria-live":"polite",children:[s.jsxs("strong",{children:["−",d]})," 份 ",s.jsxs("span",{children:["环比下降 ",g,"%"]})]}),jt.map(m=>s.jsxs("div",{className:"ad-comparison-row",children:[s.jsx("span",{children:m.dates}),s.jsx("div",{className:"ad-track",children:s.jsx("div",{style:{width:100*m[r]/jt[0].total+"%"}})}),s.jsx("b",{children:m[r]})]},m.name)),s.jsx("p",{className:"ad-detail",children:r==="total"?"目录里还包括已下架或未上架的项目。切到「固定上架」，比较同一批测评的表现。":"按同一批上架测评对齐，上周排除 81 份，本周排除 9 份。两种口径的差值来自范围外答卷。"})]})}function V2(){const[r,u]=M.useState(jt[1]);return s.jsxs("section",{"aria-label":"上架测评漏斗与渠道",className:"ad-funnel",children:[s.jsxs("div",{className:"ad-subhead",children:[s.jsx("h4",{children:"上架 11 项"}),s.jsx("div",{className:"ad-segments",role:"group","aria-label":"查看周期",children:jt.map(f=>s.jsx("button",{type:"button","aria-pressed":f===r,onClick:()=>u(f),children:f.name},f.name))})]}),s.jsx("p",{className:"ad-caption",children:"按匿名访客标识统计，提交环节只计同一时段内先进入同一测评、再提交答卷的访客。"}),r.funnel.map((f,d)=>s.jsxs("div",{className:"ad-funnel-row",children:[s.jsx("span",{children:Kp[d]}),s.jsx("div",{className:"ad-track",children:s.jsx("div",{style:{width:100*f/r.funnel[0]+"%"}})}),s.jsx("b",{children:f})]},Kp[d])),s.jsx("p",{className:"ad-caption",children:"答卷来源 · 份"}),s.jsxs("div",{className:"ad-channels",children:[s.jsxs("span",{children:["微信 ",s.jsx("b",{children:r.wechat})]}),s.jsxs("span",{children:["直达或未知 ",s.jsx("b",{children:r.direct})]})]})]})}function Q2(){return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"ad-split",children:[s.jsx(X2,{}),s.jsx(V2,{})]}),s.jsx("p",{className:"ad-footnote",children:"数据来自 2026 年 12 月 25 日运营周报。两个周期均从周六 00:00 至周五 14:00，按北京时间统计。"})]})}const d0="DEMO-OLD",Z2={已核销:"该码已使用，请换一个码。",已作废:"该码已作废，请联系发码方。"};function K2({onCreate:r}){function u(f){f.preventDefault();const d=new FormData(f.currentTarget),g=Array.from({length:Number(d.get("quantity"))},(m,T)=>({value:"DEMO-"+String(T+1).padStart(3,"0"),state:"可使用"}));r({name:d.get("assessment"),channel:d.get("channel"),codes:g})}return s.jsxs("form",{className:"ad-fields",onSubmit:u,children:[s.jsx("h4",{children:"创建赠测批次"}),s.jsxs("label",{children:["适用测评",s.jsxs("select",{name:"assessment",children:[s.jsx("option",{children:"你的人生剧本"}),s.jsx("option",{children:"亲子关系剧透测试"})]})]}),s.jsxs("div",{className:"ad-pair",children:[s.jsxs("label",{children:["赠测渠道",s.jsxs("select",{name:"channel",children:[s.jsx("option",{children:"微信"}),s.jsx("option",{children:"线下活动"})]})]}),s.jsxs("label",{children:["发码数量",s.jsx("select",{name:"quantity",defaultValue:"2",children:[1,2,3].map(f=>s.jsxs("option",{value:f,children:[f," 枚"]},f))})]})]}),s.jsx("button",{className:"ad-primary",type:"submit",children:"创建批次"})]})}async function J2(r){try{return await navigator.clipboard.writeText(r),"已复制 "+r+"，已填入兑换栏。"}catch{return"已填入兑换栏，可选中文本手动复制。"}}function F2({batch:r,notice:u,onFill:f,onVoid:d}){const g=r.codes.filter(m=>m.state==="已核销").length;return s.jsxs("div",{className:"ad-list",children:[s.jsx("h4",{children:r.name}),s.jsxs("p",{className:"ad-detail",children:[r.channel," · ",g," 笔核销 · 实付 ¥0.00"]}),r.codes.map(({value:m,state:T})=>s.jsxs("div",{className:"ad-code-row",children:[s.jsx("button",{type:"button","aria-label":"填入 "+m,onClick:()=>f(m),children:m}),s.jsx("button",{type:"button",title:"复制并填入","aria-label":"复制 "+m,onClick:()=>f(m,!0),children:s.jsx(a2,{size:14,"aria-hidden":"true"})}),s.jsx("span",{children:T}),T==="可使用"&&s.jsx("button",{type:"button","aria-label":"作废 "+m,onClick:()=>d(m),children:"作废"})]},m)),s.jsx("p",{className:"ad-detail",role:"status",children:u||"点任意兑换码即可填入。每个码只能解锁一份报告。"})]})}function I2(r,u){if(u===d0)return"该码已过期，请联系发码方。";const f=r.codes.find(d=>d.value===u);return f?Z2[f.state]:"找不到该兑换码，请核对后重试。"}function $2({entry:r,onFill:u,onSubmit:f}){return s.jsxs("form",{className:"ad-fields",onSubmit:f,children:[s.jsx("h4",{children:"模拟用户兑换"}),s.jsx("p",{className:"ad-detail",children:"每次提交模拟一位完成答题的用户，在支付页用兑换码解锁报告。"}),s.jsxs("label",{children:["兑换码",s.jsx("input",{required:!0,value:r.input,maxLength:32,onChange:d=>u(d.target.value),autoComplete:"off",placeholder:"填写兑换码"})]}),s.jsxs("div",{className:"ad-actions",children:[s.jsx("button",{type:"submit",disabled:!r.input.trim(),className:"ad-primary",children:"兑换报告"}),s.jsx("button",{type:"button",onClick:()=>u(d0),children:"试用过期码"})]}),s.jsx("p",{role:"status",className:"ad-feedback",children:r.message})]})}function W2({initialBatch:r}){const[u,f]=M.useState(r),[d,g]=M.useState({input:r.codes[0].value});async function m(O,_=!1){const z={input:O};if(g(z),_){const w=await J2(O);g(R=>R===z?{...R,notice:w}:R)}}function T(O,_){f(z=>({...z,codes:z.codes.map(w=>w.value===O?{...w,state:_}:w)}))}function H(O){O.preventDefault();const _=d.input.trim().toUpperCase(),z=I2(u,_);z||T(_,"已核销"),g({input:_,message:z||"报告已解锁，实付 ¥0.00。再试一次可验证重复兑换。"})}return s.jsxs(s.Fragment,{children:[s.jsx(F2,{batch:u,notice:d.notice,onFill:m,onVoid:O=>T(O,"已作废")}),s.jsx($2,{entry:d,onFill:m,onSubmit:H})]})}function P2(){const[r,u]=M.useState(null);return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"ad-split",children:r?s.jsx(W2,{initialBatch:r}):s.jsxs(s.Fragment,{children:[s.jsx(K2,{onCreate:u}),s.jsxs("div",{className:"ad-empty",children:[s.jsx(c0,{size:36,strokeWidth:1.35,"aria-hidden":"true"}),s.jsx("h4",{children:"在支付页解锁报告"}),s.jsx("p",{className:"ad-detail",children:"创建批次后，首个码会自动填入。兑换成功记为零元交付，保留渠道核销记录。"})]})]})}),s.jsx("p",{className:"ad-footnote",children:"本地模拟 · 兑换码仅供试用，核销记录与真实周报独立。重置后可重新建批。"})]})}const eg={type:"scale",maximum:5,reverse:!1,question:"遇到压力时，我能主动向身边的人求助。",report:"下次感到压力时，试着告诉一位信任的人，你最需要什么样的帮助。"};function ng({draft:r,answer:u,onAnswer:f}){const d=r.type==="scale",g=d?Array.from({length:r.maximum},(m,T)=>({value:T+1,label:String(T+1)})):[{value:r.maximum,label:"是"},{value:0,label:"否"}];return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"ad-answers",role:"group","aria-label":"选择答案",children:g.map(({value:m,label:T})=>s.jsx("button",{type:"button","aria-label":d?T+" 分":T,"aria-pressed":u===m,onClick:()=>f(m),children:T},T))}),d&&s.jsxs("div",{className:"ad-scale-key",children:[s.jsx("span",{children:"完全不符合"}),s.jsx("span",{children:"完全符合"})]})]})}function lg({draft:r,answer:u,onAnswer:f}){const d=r.reverse?r.maximum+1-u:u;return s.jsxs("section",{"aria-label":"试答预览",className:"ad-preview",children:[s.jsx("div",{className:"ad-preview-label",children:"试答预览"}),s.jsx("h4",{children:r.question.trim()||"请填写题目"}),s.jsx(ng,{draft:r,answer:u,onAnswer:f}),s.jsx("div",{className:"ad-result","aria-live":"polite",children:u===null?"选择一个答案，预览得分和报告。":s.jsxs(s.Fragment,{children:[s.jsxs("strong",{children:[d," / ",r.maximum," 分"]}),s.jsx("p",{children:r.report.trim()||"请填写报告解读"})]})})]})}function ag({draft:r,edit:u}){return s.jsxs("div",{className:"ad-fields",children:[s.jsxs("div",{className:"ad-pair",children:[s.jsxs("label",{children:["题型",s.jsxs("select",{value:r.type,onChange:f=>u({type:f.target.value,reverse:!1}),children:[s.jsx("option",{value:"scale",children:"量表题"}),s.jsx("option",{value:"single",children:"单选题"})]})]}),s.jsxs("label",{children:["最高分",s.jsx("select",{value:r.maximum,onChange:f=>u({maximum:Number(f.target.value)}),children:[3,5,7].map(f=>s.jsxs("option",{value:f,children:[f," 分"]},f))})]})]}),s.jsxs("label",{children:["题目",s.jsx("textarea",{rows:2,maxLength:64,value:r.question,onChange:f=>u({question:f.target.value})})]}),r.type==="scale"?s.jsxs("label",{className:"ad-reverse",children:[s.jsx("input",{type:"checkbox",checked:r.reverse,onChange:f=>u({reverse:f.target.checked})}),"反向计分"]}):s.jsx("p",{className:"ad-detail",children:"选择「是」得最高分，选择「否」得 0 分。"}),s.jsxs("label",{children:["报告解读",s.jsx("textarea",{rows:3,maxLength:120,value:r.report,onChange:f=>u({report:f.target.value})})]})]})}function tg(){const[r,u]=M.useState(eg),[f,d]=M.useState(null),[g,m]=M.useState(!1),T=f!==null&&r.question.trim()&&r.report.trim();function H(O){("type"in O||"maximum"in O||"question"in O)&&d(null),m(!1),u(_=>({..._,...O}))}return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"ad-split",children:[s.jsx(ag,{draft:r,edit:H}),s.jsxs("div",{className:"ad-publish",children:[s.jsx(lg,{draft:r,answer:f,onAnswer:d}),s.jsx("button",{type:"button",className:"ad-primary",disabled:!T||g,onClick:()=>m(!0),children:g?"已在本地发布":"模拟发布"})]})]}),s.jsx("p",{className:"ad-footnote",children:"本地模拟 · 使用示例题目体验编辑、试答和发布。修改后可再次试答，刷新页面会清空内容。"})]})}const $o=[{label:"运营负责人",icon:Kh,panel:Q2},{label:"销售运营",icon:c0,panel:P2},{label:"测评研发",icon:i0,panel:tg}];function ig(){const[r,u]=M.useState($o[0].label),[f,d]=M.useState({});function g(){d(m=>({...m,[r]:(m[r]??0)+1}))}return s.jsxs("div",{className:"assessment-demo",children:[s.jsxs("div",{className:"ad-toolbar",children:[s.jsx("div",{role:"group","aria-label":"体验角色",className:"ad-roles",children:$o.map(({label:m,icon:T})=>s.jsxs("button",{type:"button","aria-pressed":r===m,onClick:()=>u(m),children:[s.jsx(T,{size:17,"aria-hidden":"true"}),m]},m))}),s.jsxs("button",{type:"button","aria-label":"重置当前体验",title:"重置当前体验",onClick:g,className:"ad-reset",children:[s.jsx(Ti,{size:15,"aria-hidden":"true"}),s.jsx("span",{children:"重置"})]})]}),$o.map(({label:m,panel:T})=>s.jsx("div",{hidden:r!==m,children:s.jsx(T,{},f[m]??0)},m))]})}const sg=((r,u)=>r.replace(/<div class="(report-[\w-]+)"><style><\/style>/g,(f,d)=>f.replace("</style>",()=>u.replaceAll("##scope##","."+d)+"</style>")))(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#09112b"><div class="report-cover"><style></style><div class="report-shell"><header class="masthead">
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
##scope## .body-copy, ##scope## .scene-body {overflow-wrap:anywhere}`),cg={1111:{name:"汪滔",type:"先锋攻坚型",html:`<div class="report-l1_hero">@@card@@<div class="report-shell"><section class="module-wrap" id="sec-01">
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

      </div></div></section></div></div>`}},rg=[0,1,2,3,6,13,20,28,29,38,56,62,63,67,81,84,95,104,105,109,122],ld=[{start:0,label:"原型名片",headline:"先给读者一个记得住的结果",note:"这份答卷对应“匠心深耕型”。先用一张原型名片说清经营风格，再用四个标签和具体行为解释判断依据。人物只作经营风格参照。"},{start:2,label:"心智图谱",headline:"两端都展示，读者才能看懂倾向",note:"“聚焦细节”和“把握全局”放在同一行，用深浅标出本次倾向。四组对照能让人快速定位自己的习惯，然后读具体的经营场景。"},{start:3,label:"经营场景",headline:"把抽象特征放回工作里",note:"围绕赚钱、成事、破难三个场景，我让报告把相关维度放在一起解释。比如这一份把“数据推演”和“稳健深耕”落在了如何判断长期投入上。"},{start:8,label:"成长路径",headline:"根据企业阶段，给出具体的下一步",note:"这份示例的企业处于规范升级期，团队超过 50 人。成长建议从“独立主导”落到跨部门协作，明确共同目标和验收标准，让负责人有空间选路径。"},{start:11,label:"资源分布",headline:"让图表与解读一起变化",note:"四条色带对应四项内在资源。系统突出本次得分靠前的心理韧性力和内在自信力，再接上相应的解读。这里比较的是个人的四项资源。"}],og=sg.split(/(?=<div class="report-(?!shell)[^"]+">)/),[u0,...f0]=og,Jp=[1,2].map(r=>f0[r].match(/<style>[\s\S]*?<\/style>/)[0]);function dg(r){const u=r.map(T=>T+1).join(""),{name:f,type:d,html:g}=cg[u],m=g.replace("@@card@@",()=>Jp[0]).replace("@@chart@@",()=>Jp[1]);return{name:f,type:d,html:u0+m+"</body></html>"}}const ug='<style>body{margin:0;background:#fbfaf7;color:#403d3a;font:15px/1.85 -apple-system,BlinkMacSystemFont,sans-serif;padding:20px}h1,h2,h3{font-size:18px;margin:12px 0 6px}p{margin:9px 0}.masthead,.hero-eyebrow,.hero-watermark,.mod-num,.dist-scale,[aria-hidden=true]{display:none}span,.bg-half,.dist-name{margin-right:6px}.active{font-weight:bold}.bg-half,.dist-name{display:inline}.bg-half.active:after{content:"（本次倾向）"}.scene-title,.layer-header{margin-top:18px;font-weight:600}.dist-row{margin:8px 0}</style>';function fg(r){return r.replace(/<style>[\s\S]*?<\/style>/g,"").replace(/<svg\b[\s\S]*?<\/svg>/g,u=>[...u.matchAll(/<text\b[^>]*>([^<]+)<\/text>/g)].map(f=>f[1]).join("　")).replace(/<div class="dist-fill" style="width:([\d.]+%)"><\/div>/g,"$1").replace('<body style="margin:0;background:#09112b">',ug+"<body>")}function pg(r,u){const f=u0+f0.slice(ld[r].start).join("");return u?fg(f):f}const vg=["阅读报告","切换答卷","MCP 交付回放","配套工作台"],lc=["H5 样稿","按答卷组装","MCP 导入","回读验收"],p0=r=>ll("./assets/assessment/"+r+".png");function Nt({labels:r,selected:u,pick:f,group:d,className:g}){return s.jsx("div",{className:g,role:"group","aria-label":d,children:r.map((m,T)=>s.jsx("button",{type:"button","aria-pressed":u===T,onClick:()=>f(T),children:m},m))})}function v0({title:r,source:u}){const f=`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">`;return s.jsx("iframe",{sandbox:"allow-same-origin",referrerPolicy:"no-referrer",title:r,srcDoc:u.replace('<meta charset="utf-8">',d=>d+f)})}function mg({onReplay:r}){const[u,f]=M.useState(0),[d,g]=M.useState(0),m=ld[u];return s.jsxs("div",{className:"mind-reader",children:[s.jsxs("div",{className:"mind-guide",children:[s.jsx("div",{className:"mind-overline",children:"企业家心智模式测评 · 示例答卷"}),s.jsx(Nt,{labels:["H5 报告","纯文字对照"],selected:d,pick:g,group:"阅读方式",className:"mind-switch"}),s.jsx(Nt,{labels:ld.map(T=>T.label),selected:u,pick:f,group:"跳到章节",className:"mind-jump"}),s.jsxs("div",{className:"mind-feature",children:[s.jsx("h3",{children:m.headline}),s.jsx("p",{children:m.note})]},u),s.jsx("small",{children:"同一份示例内容。纯文字版由我重排，供对照阅读。H5 版来自平台回读后的示例渲染。"}),s.jsxs("button",{className:"mind-next",onClick:r,children:["看我如何让 H5 报告落地 ",s.jsx(jl,{size:16})]})]}),s.jsxs("div",{className:"mind-reading",children:[s.jsx(v0,{title:"企业家心智模式测评示例",source:pg(u,d)},u+"-"+d),s.jsx("span",{children:"在报告内上下滚动 · 可继续阅读后续章节"})]})]})}const hg=[["思考视角","聚焦细节","把握全局"],["判断依据","数据推演","经验直觉"],["行动节奏","敏锐破局","稳健深耕"],["协作方式","独立主导","协同共创"]];function gg({onRead:r}){const[u,f]=M.useState([0,0,1,0]),d=dg(u),g=(m,T)=>f(H=>H.map((O,_)=>m===_?T:O));return s.jsxs("div",{className:"mind-reader",children:[s.jsxs("div",{className:"mind-guide",children:[s.jsx("div",{className:"mind-overline",children:"切换一项倾向，查看对应的测试答卷"}),s.jsx("div",{className:"mind-preferences",children:hg.map(([m,...T],H)=>s.jsxs("div",{children:[s.jsx("span",{children:m}),s.jsx(Nt,{labels:T,selected:u[H],pick:O=>g(H,O),group:m,className:"mind-switch"})]},m))}),s.jsxs("div",{className:"mind-feature","aria-live":"polite",children:[s.jsxs("h3",{children:[d.type," · ",d.name]}),s.jsx("p",{children:"试试只切换“判断依据”。类型名称会保留，参照人物、标签和图谱会随答卷改变。"})]}),s.jsx("small",{children:"这里回放工坊计分引擎处理的 16 组测试答卷，只展示名片和图谱。人物仅作经营风格参照。"}),s.jsxs("button",{className:"mind-next",onClick:r,children:["返回初始示例报告 ",s.jsx(jl,{size:16})]})]}),s.jsxs("div",{className:"mind-reading",children:[s.jsx(v0,{title:"原型名片与图谱节选",source:d.html},d.name),s.jsx("span",{children:"切换四组倾向 · 在名片内向下滚动看图谱"})]})]})}const Fp=[["先确定用户要读到什么","我带领测评同事用 H5 重新设计报告。这份心智测评样稿用原型名片呈现结论，用四维图谱说明依据，再给出成长建议。"],["把一份样稿拆成可复用的模块","我将固定版式与变化的内容分开。图表跟着分数变化，解读按画像和经营背景选择。这份示例答卷从 123 个模块中选出 21 个，访客只会读到与自己相关的部分。"],["一次导入，省去逐段录入和排版","公司原有后台无法承载新报告，也没有接入 MCP。我在自研的工坊里加入批量导入功能。AI 辅助整理模板和规则，测评同事核对后通过 MCP 写入草稿，保留人工审校和发布环节。"],["上传成功，还要确认读出来是什么样","我比对了两组 390 × 844 的截图。上传前预览和草稿回读渲染的首屏、资源图分别完全一致。最初的设计稿转成平台模板时，成长图箭头做过轻微适配。"]];function xg(){return s.jsxs("div",{className:"mind-diagram",children:[s.jsxs("div",{className:"mind-total",children:[s.jsx("strong",{children:"21"})," / 123 个模块"]}),s.jsx("div",{className:"mind-cells","aria-label":"本次命中 21 个模块，共 123 个",role:"img",children:Array.from({length:123},(r,u)=>s.jsx("i",{"data-hit":rg.includes(u)},u))}),s.jsx("p",{children:"亮色为示例答卷实际显示的模块"}),s.jsx("small",{children:"原型与图谱 3 · 成功经验 5 · 成长路径 3 · 内在资源与结语 10"})]})}function m0(){return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"mind-original",tabIndex:"0","aria-label":"滚动查看 H5 设计长图",children:s.jsx("img",{src:p0("mind-sketch"),alt:"H5 设计样稿长图",width:"860",height:"19686"})}),s.jsx("span",{children:"原始 H5 设计长图 · 上下滚动查看"})]})}function h0(){return s.jsxs("div",{className:"mind-ledger",children:[s.jsxs("div",{children:["草稿 v1 → v2 ",s.jsx("span",{children:"导入记录"})]}),["30 道题目","16 种画像","123 个自定义 HTML 模块","534 条显示条件"].map(r=>s.jsxs("p",{children:[s.jsx(id,{size:16,"aria-hidden":!0}),r,s.jsx("span",{children:"回读一致"})]},r)),s.jsx("small",{children:"同期的内容台账有 348 个字段待审，单独保留审核状态。"})]})}function g0(){const[r,u]=M.useState(0),f=r===0?"top":"resources";return s.jsxs("div",{className:"mind-receipt",children:[s.jsx(Nt,{labels:["报告首屏","资源图"],selected:r,pick:u,group:"核对区域",className:"mind-switch"}),s.jsx("div",{className:"mind-match",role:"group","aria-label":"同尺寸截图核对",children:["上传前预览","线上草稿回读"].map((d,g)=>s.jsxs("figure",{children:[s.jsx("figcaption",{children:d}),s.jsx("img",{src:p0((g===0?"before-":"mind-")+f),alt:d+"截图"})]},d))}),s.jsxs("small",{children:[s.jsx(Fh,{size:17})," 两张原图逐字节一致"]})]})}function yg({onRead:r}){const[u,f]=M.useState(0),d=u+1;return s.jsxs("div",{className:"mind-reader delivery",children:[s.jsxs("div",{className:"mind-guide",children:[s.jsx("div",{className:"mind-overline",children:"2026.12.09 · 真实导入记录回放"}),s.jsx(Nt,{labels:lc,selected:u,pick:f,group:"交付步骤",className:"mind-jump"}),s.jsxs("div",{className:"mind-feature",children:[s.jsx("h3",{children:Fp[u][0]}),s.jsx("p",{children:Fp[u][1]})]},u),s.jsxs("button",{className:"mind-next",onClick:d===lc.length?r:()=>f(d),children:[d===lc.length?"返回阅读报告":"下一步 · "+lc[d],s.jsx(jl,{size:16,"aria-hidden":!0})]}),s.jsx("small",{children:"仅回放存档，不连接线上后台。"})]}),s.jsxs("div",{className:"mind-reading",children:[u===0&&s.jsx(m0,{}),u===1&&s.jsx(xg,{}),u===2&&s.jsx(h0,{}),u===3&&s.jsx(g0,{})]})]})}function bg(){const[r,u]=M.useState(0);return s.jsxs("div",{className:"mind-demo",children:[s.jsx(Nt,{labels:vg,selected:r,pick:u,group:"测评工坊体验",className:"mind-nav"}),r===0&&s.jsx(mg,{onReplay:()=>u(2)}),r===1&&s.jsx(gg,{onRead:()=>u(0)}),r===2&&s.jsx(yg,{onRead:()=>u(0)}),s.jsx("div",{hidden:r!==3,children:s.jsx(ig,{})})]})}const ac=[{title:"H5 设计样稿（先验证再立项）",subtitle:"企业家心智模式测评",Evidence:m0},{title:"MCP 批量导入记录（Vibe Coding 提效）",subtitle:"测评工坊交付回放",Evidence:h0},{title:"上传前后截图对照（量化验收闭环）",subtitle:"123 个模块 · 534 条显示条件",Evidence:g0}],Sg=[{title:"场景甄别与需求取舍",answer:"先用低成本样稿或历史样本验证痛点，区分该用现成工作流编排还是自研系统，避免无效开发与重复建设。例：先带队做 H5 报告样稿验证价值，再因旧后台受限立项自研测评工坊。",action:"查看 H5 样稿",evidenceIndex:0},{title:"Vibe Coding 与低代码快跑",answer:"结合 AI 辅助编程与 Dify 编排，小步快跑产出业务可试用的内部工具与自动化流程。例：独立开发测评工坊并接通 MCP 批量导入；用 4 条 Dify 工作流串起双团队口播备稿。",action:"查看导入记录",evidenceIndex:1},{title:"量化标尺与验收纠偏",answer:"针对业务对 AI 质量不信任的落地阻力，建立 PoC 门禁、同题复测与前后截图对照机制。例：课程视频审稿台先过成本与准确率门禁再立项 MVP；测评回读核对 534 条条件；IP 跑 60 篇同题复测纠偏。",action:"对照验收截图",evidenceIndex:2},{title:"跨部门推广与文档沉淀",answer:"工具上线后持续补齐操作文档、可复用 Skill 与业务角色协同，推动团队日常使用。例：输出 11 页 IP 运营跟练教程；封装社媒采集与画像 Skill 供同事复用；将测评工坊延伸至销售发码与运营周报。",action:"查看 11 页教程",openTutorial:!0}];function jg({dialog:r,current:u,select:f}){const d=u!==null?ac[u]:null,g=M.useRef(null),m=M.useRef(null),T=O=>f(_=>(_+O+ac.length)%ac.length);function H(O){if(O.stopPropagation(),!["ArrowLeft","ArrowRight"].includes(O.key))return;O.preventDefault();const _=O.key==="ArrowRight";(_?m:g).current.focus({preventScroll:!0}),T(_?1:-1)}return s.jsx("dialog",{className:"method-dialog",ref:r,"aria-labelledby":"method-evidence-title",onClose:()=>f(null),onKeyDown:H,onClick:O=>{O.target===O.currentTarget&&r.current.close()},children:s.jsxs("div",{className:"method-sheet",children:[s.jsxs("header",{children:[s.jsxs("div",{children:[s.jsx("span",{children:d?.subtitle}),s.jsx("h3",{id:"method-evidence-title","aria-live":"polite",children:d?.title})]}),s.jsx("button",{type:"button",className:"round","aria-label":"关闭预览",onClick:()=>r.current.close(),children:s.jsx(cd,{size:18})})]}),s.jsx("div",{className:"mind-demo",children:s.jsx("div",{className:"mind-reading",children:d&&s.jsx(d.Evidence,{})})},u),s.jsxs("footer",{children:[s.jsx("button",{ref:g,type:"button",className:"round","aria-label":"上一项",onClick:()=>T(-1),children:s.jsx(Aa,{size:18})}),s.jsxs("span",{children:["0",(u??0)+1," / 0",ac.length]}),s.jsx("button",{ref:m,type:"button",className:"round","aria-label":"下一项",onClick:()=>T(1),children:s.jsx(jl,{size:18})})]})]})})}function wg(){const[r,u]=M.useState(null),[f,d]=M.useState(!1),g=M.useRef(null);function m(T){u(T),g.current.showModal()}return s.jsxs("section",{className:"home-block method","aria-label":"工作方法",id:"method",children:[s.jsxs("div",{className:"wrap",children:[s.jsx(za,{label:"工作方法  /  HOW I WORK",children:"从业务痛点到团队复用，按四步推进落地"}),s.jsx("ol",{className:"decisions",children:Sg.map(({title:T,answer:H,action:O,evidenceIndex:_,openTutorial:z},w)=>s.jsxs("li",{children:[s.jsxs("span",{className:"decision-number","aria-hidden":"true",children:["0",w+1]}),s.jsx("h3",{children:T}),s.jsx("p",{children:H}),s.jsxs("button",{type:"button","aria-haspopup":"dialog",onClick:()=>z?d(!0):m(_),children:[O,s.jsx(wt,{size:15,"aria-hidden":"true"})]})]},T))})]}),s.jsx(jg,{dialog:g,current:r,select:u}),f&&s.jsx(cc,{start:0,images:Ni,onClose:()=>d(!1)})]})}const Ip=[["01","文案生成","知识库 + 骨架"],["02","极速改稿","上下文定向改"],["03","五维评分","70 分合格"],["04","音画字幕","剪映双轨 SRT"]];function x0(){return s.jsxs("span",{className:"wf-art","aria-hidden":"true",children:[s.jsxs("span",{className:"wf-art-bar",children:[s.jsxs("span",{children:[s.jsx(k2,{size:13}),"IP 运营工作台"]}),s.jsxs("b",{children:[s.jsx(ic,{size:12}),"迪尔茨 / 吉利根 双空间"]})]}),s.jsxs("span",{className:"wf-art-head",children:["4 条 Dify 编排工作流",s.jsxs("span",{children:["172 篇历史稿研究 ",s.jsx("i",{})," 11 页跟练教程"]})]}),s.jsx("span",{className:"wf-art-flow",children:Ip.map(([r,u,f],d)=>s.jsxs(Eh.Fragment,{children:[s.jsxs("span",{className:"wf-node",children:[s.jsx("small",{children:r}),s.jsx("strong",{children:u}),s.jsx("em",{children:f})]}),d<Ip.length-1&&s.jsx(jl,{className:"wf-arrow",size:12})]},r))}),s.jsxs("span",{className:"wf-art-foot",children:[s.jsxs("span",{children:[s.jsx(n2,{size:12}),"同题复测 60 篇 → 26 组改稿对照"]}),s.jsx("b",{children:"双轨 SRT"})]})]})}const Ng=["场景挖掘与需求甄别","Vibe Coding 快速交付","Dify Agent 编排与知识库","跨部门推广与 Skill 沉淀"];function Tg(){return s.jsx("section",{className:"intro",id:"home","aria-label":"个人简介",children:s.jsx("div",{className:"wrap intro-wrap",children:s.jsxs("div",{className:"intro-copy",children:[s.jsxs("div",{className:"micro",children:[s.jsx("i",{})," AI 产品经理 ",s.jsx("span",{children:"/"})," VIBE CODING ",s.jsx("span",{children:"/"})," 内部提效"]}),s.jsxs("h1",{lang:"en",children:["Hi, I’m ",s.jsxs("em",{children:["Carrie",s.jsx("span",{children:"."})]})]}),s.jsx("p",{className:"intro-lead",children:"从一线业务里拆解真实痛点，用 AI 辅助开发、Agent 编排与标准化 Skill 快速交付内部工具，并配合量化验收与操作文档，推动跨部门团队持续用起来。"}),s.jsx("ul",{className:"capability-tags","aria-label":"核心能力方向",children:Ng.map(r=>s.jsx("li",{children:r},r))}),s.jsxs("div",{className:"actions",children:[s.jsxs("a",{href:"#projects",className:"btn solid",children:["浏览核心项目 ",s.jsx(nd,{size:16,"aria-hidden":"true"})]}),s.jsx(rd,{}),s.jsxs("a",{href:"#others",className:"link",children:["看更多提效工具与 Skill ",s.jsx(nd,{size:15,"aria-hidden":"true"})]})]})]})})})}function Eg({item:r}){return r.id==="ip"?s.jsx(x0,{}):s.jsx(o0,{frames:r.frames})}function Ag(){return s.jsx("section",{id:"projects",className:"projects-section home-block","aria-label":"项目展厅",children:s.jsxs("div",{className:"wrap",children:[s.jsxs("div",{className:"projects-head",children:[s.jsx(za,{label:"SELECTED WORK",children:"2 个核心内部 AI 提效项目"}),s.jsx("p",{className:"projects-note",children:"先看需求判断、业务结果与复盘反思，每个项目均保留可交互工作台按需展开体验。"})]}),s.jsx("div",{className:"project-grid",children:St.map(r=>s.jsxs("article",{className:"project-card",children:[s.jsxs("div",{className:"card-meta",children:[s.jsxs("span",{children:[r.number," / ",r.category]}),s.jsx("b",{children:r.badge})]}),s.jsx("a",{href:"#"+r.id,className:"card-stage","aria-label":"查看"+r.title+"案例",children:s.jsx(Eg,{item:r})}),s.jsxs("div",{className:"card-body",children:[s.jsx("h3",{children:s.jsx("a",{href:"#"+r.id,children:r.title})}),s.jsx("p",{className:"card-question",children:r.question}),s.jsx("p",{className:"card-hook",children:r.hook}),s.jsx("div",{className:"card-outcome",children:r.cardOutcome})]}),s.jsxs("div",{className:"card-actions",children:[s.jsxs("a",{className:"btn solid card-primary",href:"#"+r.id,children:["看决策与复盘 ",s.jsx(Tt,{size:15,"aria-hidden":"true"})]}),s.jsxs("a",{className:"card-demo-link",href:"#"+r.id+"/play",children:[s.jsx(Ea,{size:13,fill:"currentColor","aria-hidden":"true"}),"体验 Demo"]})]})]},r.id))})]})})}function zg(){return s.jsx("section",{id:"others",className:"others-section home-block","aria-label":"其他提效工作台与 Skill",children:s.jsxs("div",{className:"wrap",children:[s.jsxs("div",{className:"projects-head",children:[s.jsx(za,{label:"OTHER TOOLS & SKILLS",children:"其他提效工作台与团队 Skill"}),s.jsx("p",{className:"projects-note",children:"围绕课程、市场内容与研发团队的高频卡点，以轻量工作台和可复用 Skill 小步快跑赋能，另附 1 项业余跨界探索。"})]}),s.jsx("div",{className:"other-grid",children:Y2.map(r=>s.jsxs("article",{className:"other-card",children:[s.jsxs("div",{className:"other-meta",children:[s.jsx("span",{className:"other-team",children:r.team}),s.jsx("span",{className:"other-tag",children:r.tag})]}),s.jsx("h3",{children:r.title}),s.jsx("p",{className:"other-summary",children:r.summary}),s.jsx("ul",{className:"other-highlights",children:r.highlights.map(u=>s.jsx("li",{children:u},u))}),s.jsxs("div",{className:"other-foot",children:[s.jsx("div",{className:"other-chips",children:r.chips.map(u=>s.jsx("span",{children:u},u))}),r.caseId&&s.jsxs("div",{className:"other-links",children:[s.jsxs("a",{className:"other-case-link",href:"#"+r.caseId,children:["查看完整案例 ",s.jsx(Tt,{size:14,"aria-hidden":"true"})]}),s.jsxs("a",{className:"card-demo-link",href:"#"+r.caseId+"/play",children:[s.jsx(Ea,{size:12,fill:"currentColor","aria-hidden":"true"}),"体验 Demo"]})]})]})]},r.id))})]})})}function _g(){return s.jsx("section",{className:"home-block about",id:"about",children:s.jsxs("div",{className:"wrap",children:[s.jsx(za,{label:"ABOUT ME",children:"关于我"}),s.jsxs("div",{className:"about-copy",children:[s.jsx(r0,{size:42}),s.jsxs("h3",{children:["你好，我是 ",s.jsx("em",{children:"Carrie"}),"。"]}),s.jsx("p",{children:"我做过心理测评研发，也长期和课程团队、内容运营、销售及研发同事协作。面对业务卡点，我习惯先用低成本样稿、小样本或 PoC 门禁验证真伪需求，再通过 Vibe Coding、Dify Agent 编排和标准化 Skill 快速拿出可试用版本。"}),s.jsx("p",{children:"相比停留在演示 Demo，我更看重工具上线后的真实使用：建好量化验收标准、收集一线反馈持续迭代，并把操作教程、Skill 规范沉淀成团队可复用的资产。"}),s.jsxs("div",{className:"actions",children:[s.jsx(rd,{full:!0}),s.jsx("span",{children:"欢迎通过本次投递渠道联系我"})]})]})]})})}function Cg({route:r}){return s.jsxs("main",{children:[s.jsx(Tg,{}),s.jsx(Ag,{}),s.jsx(zg,{}),s.jsx(wg,{},r),s.jsx(_g,{})]})}const $p=[{id:"A",title:"主界面 HUD",dimensions:[{name:"视野留白与层级",theory:"HEP / 格式塔 / CRAP",max:30,items:[{name:"中央主视野占比",spec:"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。",max:8},{name:"侧边栏队列克制度",spec:"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。",max:7},{name:"顶栏资源区聚焦",spec:"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。",max:5},{name:"主体/背景分离度",spec:"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。",max:5},{name:"核心玩法视觉焦点",spec:"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。",max:5}]},{name:"状态直观与认知",theory:"希克定律 / WCAG 双重编码",max:25,items:[{name:"零文字图标直觉度",spec:"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。",max:7},{name:"关键状态双重编码",spec:"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。",max:6},{name:"红点提醒克制阈值",spec:"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。",max:6},{name:"主界面文本极简度",spec:"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。",max:6}]},{name:"移动端人机防误触",theory:"菲茨定律 / Apple HIG",max:25,items:[{name:"高频入口拇指热区",spec:"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。",max:8},{name:"有效触控热区达标",spec:"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。",max:7},{name:"相邻按钮安全间距",spec:"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。",max:5},{name:"商业与破坏区隔离",spec:"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。",max:5}]},{name:"治愈美学与一致",theory:"一致性 / WCAG 4.5:1",max:20,items:[{name:"治愈低刺激色彩基调",spec:"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。",max:6},{name:"组件造型与规范统一",spec:"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。",max:5},{name:"文字数值对比可读性",spec:"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。",max:5},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。",max:4}]}],gates:["排版与渲染破损","硬件安全区侵入","核心入口盲测失明","高危误触与暗黑伪装"]},{id:"C",title:"商城与抽奖",dimensions:[{name:"焦点与信息层级",theory:"视觉锚点 / 模块节奏",max:15,items:[{name:"核心大奖/商品视觉锚点",spec:"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。",max:8},{name:"模块化分区与留白节奏",spec:"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。",max:7}]},{name:"价值与规则清晰度",theory:"信息透明 / 降噪锚定",max:20,items:[{name:"奖励内容与数量一眼读懂",spec:"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。",max:8},{name:"货币余额与价值锚点直观",spec:"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。",max:6},{name:"保底/限购/概率入口清晰",spec:"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。",max:6}]},{name:"消费热区与防误触",theory:"菲茨定律 / 双键安全缝",max:15,items:[{name:"主行动按钮热区达标",spec:"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。",max:8},{name:"单抽/十连与多档安全间距",spec:"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。",max:7}]},{name:"商业透明与反暗黑",theory:"反暗黑规范 / 诚实层级",max:30,items:[{name:"退出出口清晰且文案体面",spec:"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。",max:8},{name:"消耗标识清晰透明",spec:"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。",max:10},{name:"诚实交互层级（无暗黑诱导）",spec:"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。",max:6},{name:"克制稀缺感与跳过便利",spec:"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。",max:6}]},{name:"品牌质感与可读性",theory:"轻奢质感 / 对比度 ≥4.5:1",max:20,items:[{name:"品牌质感与美学高级感",spec:"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。",max:8},{name:"价格/消耗/详情对比可读性",spec:"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。",max:7},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。",max:5}]}],gates:["价格与奖品渲染完整","硬件安全区避让","成本与概率无隐瞒","无暗黑关闭与连点陷阱"]},{id:"D",title:"任务订单制作",dimensions:[{name:"任务结构与留白",theory:"信息分组 / 密度平衡",max:20,items:[{name:"顶部里程碑与主体分区",spec:"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。",max:10},{name:"单屏信息密度平衡",spec:"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。",max:10}]},{name:"目标与库存比对",theory:"评估鸿沟 / 双重编码",max:35,items:[{name:"需求与库存状态直观比对",spec:"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。",max:10},{name:"可领/已完成/进行中强区分",spec:"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。",max:10},{name:"里程碑与产出奖励预览清晰",spec:"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。",max:8},{name:"红点克制与倒计时清晰",spec:"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。",max:7}]},{name:"高频单手流转",theory:"菲茨定律 / 操作效率",max:25,items:[{name:"提交/领取/制作主 CTA 舒适可达",spec:"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。",max:10},{name:"批量流转与快捷操作便利",spec:"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。",max:8},{name:"底部 Tab 与邻键防误触间距",spec:"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。",max:7}]},{name:"规范与数字可读性",theory:"组件一致 / 对比度 ≥4.5:1",max:20,items:[{name:"风格质感与容器一致性",spec:"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。",max:8},{name:"进度/库存数字对比度 ≥4.5:1",spec:"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。",max:8},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。",max:4}]}],gates:["排版与列表渲染完整","硬件安全区避让","核心行动状态明确","无误导消耗陷阱"]},{id:"E",title:"背包与图鉴",dimensions:[{name:"网格节奏与架构",theory:"网格韵律 / 分类架构",max:20,items:[{name:"网格节奏与首屏功能屏效",spec:"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。",max:8},{name:"分类 Tab 结构清晰克制",spec:"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。",max:6},{name:"单元信息完整度与亲密性归组",spec:"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。",max:6}]},{name:"检索与选中反馈",theory:"信息觅食理论 / 双重编码",max:30,items:[{name:"搜索/品质筛选/排序效率",spec:"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。",max:10},{name:"选中高亮与解锁双编码",spec:"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。",max:10},{name:"收集进度与红点克制",spec:"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。",max:10}]},{name:"单手点选与人机",theory:"菲茨定律 / 单手浏览",max:20,items:[{name:"单格与 Tab 触控热区达标",spec:"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。",max:10},{name:"返回出口与类目切换人机安全",spec:"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。",max:10}]},{name:"品质色阶与视觉品质",theory:"色阶区分 / 对比度 ≥4.5:1",max:30,items:[{name:"品质色阶系统化且色弱可辨",spec:"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。",max:10},{name:"角标数量与卡片文字对比 ≥4.5:1",spec:"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。",max:10},{name:"画册陈列质感与排版精致度",spec:"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。",max:6},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。",max:4}]}],gates:["物品资源与文字无破损","硬件安全区避让","选中态与归属清晰","破坏操作防误触"]},{id:"F",title:"邮件与设置",dimensions:[{name:"表单与排版秩序",theory:"信息分组 / 扫读节奏",max:25,items:[{name:"分组清晰与留白节奏",spec:"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。",max:13},{name:"信息精简无无关噪音",spec:"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。",max:12}]},{name:"状态表达与反馈",theory:"双重编码 / 信息完整",max:25,items:[{name:"开关/滑块/已读态双重编码",spec:"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。",max:13},{name:"附件/时间/版本合规信息完整",spec:"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。",max:12}]},{name:"控件交互与防错",theory:"ISO 9241 容错 / 菲茨定律",max:25,items:[{name:"滑块/开关/输入框热区达标",spec:"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。",max:13},{name:"一键批量与防误删/误切隔离",spec:"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。",max:12}]},{name:"正文可读与规范",theory:"对比度 ≥4.5:1 / 画风一致",max:25,items:[{name:"正文与输入提示对比度 ≥4.5:1",spec:"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。",max:13},{name:"弹窗画风与关闭键规范统一",spec:"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。",max:8},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。",max:4}]}],gates:["正文与表单无排版破损","硬件安全区避让","退出与主操作明确","高危操作物理隔离"]},{id:"B",title:"新手引导",dimensions:[{name:"视野留白与层级",theory:"焦点隔离 / 避让规则",max:15,items:[{name:"单一视觉焦点隔离",spec:"聚光灯/遮罩有效压低干扰，当前目标成为全场第一焦点并保留空间上下文。",max:8},{name:"引导气泡不遮挡目标物",spec:"NPC 立绘与对话气泡和当前操作目标及反馈区保持清晰安全距，不遮挡核心区。",max:7}]},{name:"状态与低认知负荷",theory:"做中学 / 希克定律",max:30,items:[{name:"引导文案简短直白",spec:"单步气泡 ≤15 汉字（≤2 行），用口语化动词指令；中档 16–28 字；零分 ≥29 字说明书。",max:10},{name:"做中学视觉动作指示",spec:"具备点击手指、拖拽轨迹虚线或脉动光圈，不看文字也能分辨点按或拖拽。",max:8},{name:"关键动作词轻量强调",spec:"核心动词/道具名轻量加粗或温和对比色强调，单句 ≤2 处。",max:6},{name:"无关红点与噪音清零",spec:"当前步骤之外无无关红点、闪烁角标与跑马灯；中档 1–2 个；零分 ≥3 个。",max:6}]},{name:"人机与手势校准",theory:"菲茨定律 / 单手可达",max:15,items:[{name:"引导热区与手势校准",spec:"高亮可点击区宽 ≥12% 屏宽，且手势图标停靠边缘偏下不挡按钮图案与文字。",max:8},{name:"单手操作可达性",spec:"高频新手操作落在屏幕中下部 65% 自然触达区内，不强迫频繁点顶角。",max:7}]},{name:"引导顺滑与自主感",theory:"渐进暴露 / 胜任感 / 自主感",max:30,items:[{name:"循序渐进暴露（未解锁隐藏）",spec:"非当前阶段所需高阶入口（公会/VIP/多排活动）全部隐藏或收起。",max:10},{name:"微目标与即时预期可见",spec:"画面直接呈现行动后直观成果（发光熟花/顾客气泡/奖励图标），激发胜任感。",max:8},{name:"柔和遮罩与零焦虑氛围",spec:"遮罩透明度柔和适中（40%–65%），温暖光晕无紧迫感。",max:6},{name:"自主感与推进预期",spec:"对话类带跳过/点击继续提示，操作类有轻量化阶段进度预期。",max:6}]},{name:"治愈美学与一致",theory:"WCAG 4.5:1 / 遮罩豁免",max:10,items:[{name:"引导角色与气泡风格统一",spec:"NPC 立绘、气泡圆角底色与主界面一致，文字对比度 ≥4.5:1（半透明遮罩豁免）。",max:6},{name:"标杆差距校验 (Pairwise)",spec:"与《我的花园世界》同阶段引导对比，在亲和力、干净度与陪伴感上持平或更优。",max:4}]}],gates:["排版与遮罩破损","硬件安全区侵入","引导指向失明（零目标死锁）","新手期强商业化侵入"]}],y0=[{id:"hud",scene:"A",title:"主界面",image:"./assets/game/replay/ref-hud.webp"},{id:"shop_exchange",scene:"C",title:"花坊兑换",image:"./assets/game/replay/ref-shop_exchange.webp"},{id:"lottery_pool",scene:"C",title:"卡池抽奖",image:"./assets/game/replay/ref-lottery_pool.webp"},{id:"daily_task",scene:"D",title:"日常任务",image:"./assets/game/replay/ref-daily_task.webp"},{id:"order_resident",scene:"D",title:"居民订单",image:"./assets/game/replay/ref-order_resident.webp"},{id:"order_customer",scene:"D",title:"顾客订单",image:"./assets/game/replay/ref-order_customer.webp"},{id:"workshop_craft",scene:"D",title:"花艺制作",image:"./assets/game/replay/ref-workshop_craft.webp"},{id:"codex_flower",scene:"E",title:"鲜花图鉴",image:"./assets/game/replay/ref-codex_flower.webp"},{id:"mail_detail",scene:"F",title:"邮件详情",image:"./assets/game/replay/ref-mail_detail.webp"},{id:"bag_warehouse",scene:"E",title:"仓库",image:"./assets/game/replay/ref-bag_warehouse.webp"}],ad=JSON.parse(`[{"id":"bag","title":"背包","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/bag.webp","reference":"bag_warehouse","score":60,"refScore":91,"blocked":false,"reason":"界面标题为INVENTORY，展示道具网格列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":10,"refScore":19,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"顶部 'INVENTORY' 装饰标题及插画区域占据约 15%-18% 屏高，挤压了首屏网格展示面积；竖屏 4 列网格间距匀称。","score":4,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"底部一级分类 Tab 为 3 个（道具、礼包、包包），标签字数 ≤2 字，当前选中 '道具' 有明确的橙色底色与三角指示器高亮。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"满屏物品卡片仅显示图标与右下角数量，完全缺失物品中文名称；数量数值直接压在图片右下角，虽可读但缺乏独立信息归组区。","score":0,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":15,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"界面仅提供基础分类 Tab，未见搜索框、品质筛选或排序按钮，当物品数量较多时检索效率低。","score":5,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"当前截图中所有物品均为已解锁状态，未见未解锁剪影/置灰双编码示例；选中态需点击后触发，当前静态图无法验证选中高亮对比度，但默认态无选中边框。","score":5,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"底部 '礼包' Tab 上有红点提示，位置精准；但网格内未见新获得物品的红点或高亮提示，收集进度未在顶部或 Tab 旁展示。","score":5,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":20,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"单个物品卡片宽度约占屏宽 20%（4 列布局），大于 16% 阈值；底部 Tab 高度充足，满足 44pt 触控热区要求。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"左下角返回键 '<' 位于单手舒适可达区域；底部 Tab 切换无需滑动，操作互不打架。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":15,"refScore":25,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"当前网格内所有物品卡片均采用统一的浅蓝色菱格底板与拍立得白边，未通过边框颜色、光效或底板色阶来区分物品的稀有度或品质（如普通道具与特殊道具视觉权重完全一致），缺乏系统化的品质色阶引导。","score":5,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"右下角数量文本（如 '9999'）采用深褐色字体直接叠加在拍立得照片的浅色背景及物品图标上，缺乏独立的深色底托或清晰的白色描边。在部分图标边缘复杂处（如第4行喷雾瓶底部），数字与背景的对比度不足，未达到 4.5:1 的无障碍阅读标准。","score":5,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"整体成功营造了法式复古杂志与花艺画册的质感，'INVENTORY' 主标题排版精致。但底部装饰性英文 'HANDBAG NC' 存在明显的右侧边缘截断现象（疑似 'NO' 被裁切为 'NC' 或未显示完整），破坏了排版的精致度与完整性。","score":3,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"与标杆相比，待审图在艺术风格（拍立得+杂志风）上极具特色且统一。但在功能完备度上存在差距：1) 网格密度较低（4列 vs 标杆5列），空间利用率稍弱；2) 缺失标杆中的搜索框与品质排序功能；3) 缺失底部的专属物品详情卡（大图标+用途说明），导致用户无法在不进入二级页面的情况下了解物品信息，阅读舒适感与信息获取效率略逊于标杆。","score":2,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"EXEMPT","evidence":"网格内物品图标与数量显示正常无乱码，但所有物品卡片均缺失中文名称，且顶部装饰英文 'INVENTORY' 及背景文字存在部分裁切与重叠，影响信息完整性。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"PASS","evidence":"顶部货币栏与底部类目 Tab 均位于安全区内，未被刘海或底部手势条遮挡。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"WARN","evidence":"当前选中 '道具' Tab 有高亮底色，但网格内物品无名称显示，用户无法在不点击的情况下明确识别具体物品用途（如区分不同清洁剂）。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前界面为纯浏览模式，未直接暴露出售/分解等破坏性操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":["在卡片底部增加物品名称显示区域，或将数量移至独立角标，避免压图；若空间不足，需在长按/点击预览时强制展示名称。","在顶部标题下方或 Tab 上方增加搜索图标及筛选/排序下拉菜单。","确保未解锁物品有明确的置灰+锁头遮罩；选中物品时增加高对比度边框或放大动效。"]},{"id":"daily","title":"每日任务","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/daily.webp","reference":"daily_task","score":65,"refScore":88,"blocked":false,"reason":"界面标题明确为每日任务，含进度条与领取按钮","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":5,"refScore":18,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"顶部有活跃度里程碑 (50/100)，中部为任务列表，底部为 Tab 切换，层次基本清晰。但顶部标题栏文字叠压严重，破坏分区整洁度。","score":5,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏仅展示 1 条任务，下方约 60% 的区域为空白网格背景，仅在底部中央悬浮一个孤立图标，信息密度极低，空间浪费严重。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":31,"refScore":31,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"任务条目清晰展示 '50/50' 数值，进度条满格橙色高亮，直观反映需求已满足。","score":10,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"已完成任务通过高对比度的深色 '领取' 按钮强突出，状态区分明确。","score":10,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"顶部里程碑显示 50/100 及奖励预览，任务条目显示金币奖励 99。但顶部里程碑处的白色气泡似乎为空白或指引残留，且底部悬浮图标功能不明。","score":4,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"右上角 '剩余时间: 15小时57分' 清晰可读。底部 '每日任务' 和 '每周任务' Tab 上方均有红点提示，位置精准。","score":7,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":17,"refScore":22,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"'领取' 按钮位于屏幕右侧中部偏下，尺寸适中，符合单手操作舒适区及 ≥44pt 点击标准。","score":10,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"当前仅有一条任务，无法验证批量领取功能；界面上未见 '一键领取' 按钮，对于多任务场景效率较低。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"底部 '每日任务' 与 '每周任务' Tab 分布左右两侧，间距充足，红点指示清晰，不易误触。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":12,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"面板采用了复古手账/信纸风格，与主界面的深色调有一定呼应，但顶部标题栏区域存在明显的英文字符（'T A S K L I S T', 'REVIEW', 'PAST REVIE'）与中文标题重叠、穿模的排版错误，破坏了容器的精致感与一致性。任务卡片设计较为单薄，缺乏标杆图中丰富的圆角容器和装饰细节。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"关键数值如活跃度 '50/100'、任务进度 '50/50' 以及奖励数量 '99' 均使用了深色字体搭配浅色背景，对比度充足（≥4.5:1），清晰易读，未受底纹干扰。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，差距显著。标杆图具备完整的活跃度多阶段宝箱进度条、丰富的任务列表（含多种状态：前往/已领取）、精致的花卉边框与高饱和度的色彩氛围。待审图任务列表极度空旷（仅1条任务），活跃度进度条简陋且缺乏阶段性反馈，整体视觉丰富度、流程效率引导和美术精致度远未达到标杆水平。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"顶部标题栏背景存在 'TASK LIST / REVIEW / READ THE PAST REVIEW' 等英文字符与中文 '任务' 叠压，视觉杂乱；任务列表区域仅显示 1 条任务，下方存在大面积异常空白。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭按钮 (X) 位于顶部安全区内，底部 Tab 栏及核心操作区域未侵入底部 3.5% 硬件安全区（底部 fps 水印为开发层，已豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"PASS","evidence":"当前唯一任务 '制作50个包包' 进度 50/50 已满，右侧 '领取' 按钮高亮深色背景，状态明确，1秒内可分辨。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前界面仅展示免费任务领取，未发现扣钻加速、刷新或补齐材料的付费入口，无误导消耗陷阱。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["若任务较少，建议缩小弹窗高度或采用居中紧凑布局；若应有更多任务，需检查数据加载逻辑；移除或重新布局底部孤立的悬浮图标。","建议在任务列表顶部或底部增加 '一键领取' 按钮，提升多条任务完成时的操作效率。","清理顶部标题栏背景中多余的英文装饰文字，避免与中文标题 '任务' 产生视觉干扰。"]},{"id":"draw","title":"抽奖","scene":"C","sceneLabel":"商城与抽奖","detected":"商城与抽奖","image":"./assets/game/replay/draw.webp","reference":"lottery_pool","score":86,"refScore":88,"blocked":false,"reason":"底部有抽一次和抽十次按钮，为典型抽奖界面","confidence":98,"dimensions":[{"title":"焦点与信息层级","name":"焦点与信息层级","max":15,"score":15,"refScore":14,"items":[{"name":"核心大奖/商品视觉锚点","spec":"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。","evidence":"核心大奖（喜马拉雅Birkin包）占据画面中央视觉主导，面积远超附赠道具（小熊玩偶），弹窗四周留有呼吸边，视觉锚点极强。","score":8,"max":8},{"name":"模块化分区与留白节奏","spec":"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。","evidence":"界面四层区隔清晰：顶栏（标题+余额）、核心展示区（大奖插画）、底部行动区（抽卡按钮）、最底功能栏（返回/详情/兑换），留白节奏匀称。","score":7,"max":7}]},{"title":"价值与规则清晰度","name":"价值与规则清晰度","max":20,"score":17,"refScore":18,"items":[{"name":"奖励内容与数量一眼读懂","spec":"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。","evidence":"大奖配有高精度实物插画与名称'喜马拉雅 Birkin'，抽卡消耗配有明确货币图标与数量，无盲盒猜谜感。","score":8,"max":8},{"name":"货币余额与价值锚点直观","spec":"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。","evidence":"顶栏实时展示当前持有抽卡券余额为'0'，并配有'+'充值入口，价值锚点清晰，无冗余营销角标干扰。","score":6,"max":6},{"name":"保底/限购/概率入口清晰","spec":"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。","evidence":"底部设有'详情'按钮可作为概率入口，但当前主界面未直观展示保底倒计时（如'再抽X次必得'）或进度条。","score":3,"max":6}]},{"title":"消费热区与防误触","name":"消费热区与防误触","max":15,"score":15,"refScore":14,"items":[{"name":"主行动按钮热区达标","spec":"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"单抽与十连按钮位于屏幕底部约85%高度处，处于单手舒适操作区，按钮尺寸宽大，远超44×44pt标准。","score":8,"max":8},{"name":"单抽/十连与多档安全间距","spec":"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。","evidence":"单抽与十连按钮之间留有明显的视觉与物理间距（约占屏幕宽度15%以上），有效防止单手误触高消耗档位。","score":7,"max":7}]},{"title":"商业透明与反暗黑","name":"商业透明与反暗黑模式","max":30,"score":26,"refScore":26,"items":[{"name":"退出出口清晰且文案体面","spec":"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。","evidence":"左下角存在返回箭头'<'，但尺寸偏小且对比度在深色背景下略显不足；缺少右上角标准的关闭'X'键。","score":4,"max":8},{"name":"消耗标识清晰透明","spec":"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。","evidence":"抽卡按钮内清晰标明货币图标与准确消耗数（×1 / ×10），辨识度高。","score":10,"max":10},{"name":"诚实交互层级（无暗黑诱导）","spec":"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。","evidence":"不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级，单抽与十连视觉权重平衡，无强制诱导。","score":6,"max":6},{"name":"克制稀缺感与跳过便利","spec":"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。","evidence":"界面无恐慌血红催促倒计时，整体氛围优雅克制，符合休闲模拟经营调性。","score":6,"max":6}]},{"title":"品牌质感与可读性","name":"品牌质感与数字可读性","max":20,"score":13,"refScore":16,"items":[{"name":"品牌质感与美学高级感","spec":"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。","evidence":"画面采用复古法式轻奢插画风格，橙色丝绒沙发、喜马拉雅Birkin包与泰迪熊的组合极具高级定制感，光影氛围营造出色，完全摆脱了廉价红金页游的塑料感，美学质感极佳。","score":8,"max":8},{"name":"价格/消耗/详情对比可读性","spec":"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。","evidence":"底部抽卡按钮与详情/兑换入口的文字对比度尚可，但存在明显的拼写/语法错误：单抽按钮下方的英文标注为 'ONE TIMES'（应为 ONE TIME 或 DRAW x1），显得不够专业；此外，顶部代币数量 '0' 在深色背景下略显单薄。","score":3,"max":7},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。","evidence":"与标杆图相比，待审图在艺术风格和品牌调性上更为高级和独特（偏写实轻奢 vs 标杆的梦幻二次元）。但在商业化信息清晰度上略逊一筹：标杆图有明确的保底倒计时（01:01:01）和显眼的消耗数值（x50/x500），而待审图缺少保底进度提示，且消耗数值的视觉权重较弱。","score":2,"max":5}]}],"gates":[{"name":"价格与奖品渲染完整","status":"PASS","evidence":"顶栏货币余额'0'、底部抽卡消耗'×1'与'×10'数字渲染完整无截断，核心大奖喜马拉雅Birkin包图标清晰无重叠裁切。","rule":"金额与消耗货币数字无截断乱码，奖品与商品图标不重叠裁切，无明显拼写或占位破损。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部货币栏位于y=0.05附近，底部抽卡按钮位于y=0.85~0.89区间，最底端返回/详情/兑换按钮位于y=0.93~0.96区间，均避开了顶部5%与底部3.5%的硬件安全区（底部开发水印已豁免）。","rule":"返回/关闭键 X 与底部单抽/十连/购买按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"成本与概率无隐瞒","status":"PASS","evidence":"单抽与十连按钮均明确带有绿色货币图标及准确消耗数量（×1 / ×10），无隐瞒成本；当前界面无激励广告入口。","rule":"付费/抽卡按钮明确标明货币图标与准确消耗数量；激励广告必带视频播放角标。"},{"name":"无暗黑关闭与连点陷阱","status":"PASS","evidence":"左下角存在清晰的返回箭头'<'，底部有'详情'与'兑换'出口；高消耗的'抽十次'按钮位于右侧，与左侧'抽一次'保持安全间距，未落在常规关闭惯性位。","rule":"存在清晰可见的退出/返回入口；高价十连或扣钻键不落在连点关闭惯性位。"}],"fixes":["建议增大左下角返回箭头的点击热区与视觉对比度，或在右上角补充标准的关闭按钮以符合用户习惯。","修正 'ONE TIMES' 为 'ONE TIME' 或直接使用图标+数字格式；适当增强顶部资源栏数字的描边或亮度以提升可读性。","建议在核心展示区下方或按钮上方增加轻量化的保底进度提示（如'距保底还需X抽'），提升玩家预期管理。"]},{"id":"mail","title":"邮件","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/mail.webp","reference":"mail_detail","score":74,"refScore":87,"blocked":false,"reason":"界面左上角明确标注“邮件”，包含列表及领取按钮","confidence":99,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":19,"refScore":22,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"邮件列表采用卡片式布局，标题/时间/摘要/附件分区明朗，留白节奏舒适；底部 Tab 分类清晰。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"弹窗顶部标题栏区域存在背景透出的无关英文字符噪音（'ST REVIEW', 'RE...OTHE PAST REVI...'），干扰视觉纯净度。","score":6,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":13,"refScore":22,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"未读状态仅通过右上角小红点指示，缺乏文字辅助（如'新'）；底部 Tab 红点提示清晰。由于是列表页，暂无'已领取'置灰态展示。","score":7,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"邮件明示了日期（2026-12-11）和剩余时间，附件以图标展示但未明确数字数量（虽图示为礼包）；顶部显示 '100/100' 容量信息。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":25,"refScore":21,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"底部 '删除已读' 与 '一键领取' 按钮尺寸宽大，热区充足；列表项行高适中，易于单手点击选择。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"支持 '一键领取' 批量操作，且与 '删除已读' 按钮左右并列，通过颜色深浅（白 vs 黑）有效防止误触。","score":12,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":17,"refScore":22,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"邮件标题（如'背包道具找回'）与正文摘要在米色卡片上对比度良好，清晰可读。但右上角的辅助信息'剩余1天'使用了极浅的灰白色，与浅色背景对比度严重不足，远低于 4.5:1 的标准，导致信息难以辨认。","score":7,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗采用了带有邮票齿孔边缘的米色信纸质感底板，契合'邮件'主题；关闭键为手绘风格的金色'X'，底部按钮（删除已读/一键领取）及Tab栏（重要/日常）均延续了复古、治愈的视觉语言，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"待审图采用了列表式布局，信息密度较高，风格偏向沉稳复古；标杆图《我的花园世界》采用详情弹窗式布局，色彩更明亮清新（粉嫩花卉元素），留白更充足，视觉上的'呼吸感'和精致度略优于待审图。待审图顶部标题栏背景略显压抑，且列表项重复度高时略显单调。","score":2,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"邮件列表项标题、日期、正文摘要排版整齐，无重叠或乱码，附件图标清晰。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭键 X 位于顶部安全区内，底部操作按钮与 Tab 栏均避开底部 3.5% 硬件安全区（开发水印已豁免）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"PASS","evidence":"右上角 'X' 关闭图标清晰可见，底部 '一键领取' 主按钮语义直白且视觉权重高。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"高危操作 '删除已读'（浅色底）与主操作 '一键领取'（深色底）通过色相与间距进行了明确的物理隔离。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["检查弹窗遮罩层透明度或层级，确保背景 UI 文字不会穿透显示在弹窗头部区域。","考虑在未读邮件项增加更明显的视觉区分（如加粗标题或背景色微调），不仅依赖小红点。","若附件包含多个道具，建议在图标旁标注具体数量（如 x3）。"]},{"id":"main","title":"主界面","scene":"A","sceneLabel":"主界面 HUD","detected":"主界面 HUD","image":"./assets/game/replay/main.webp","reference":"hud","score":74,"refScore":89,"blocked":false,"reason":"包含右侧常驻功能入口及底部进度条，为游戏主界面。","confidence":95,"dimensions":[{"title":"视野留白与层级","name":"视野留白与视觉层级","max":30,"score":21,"refScore":27,"items":[{"name":"中央主视野占比","spec":"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。","evidence":"中部核心区(y=20%-70%)左侧存在较大面积的'重现荣光'任务卡片遮挡，中央主视野有效占比约82%，未达到85%的FULL标准。","score":4,"max":8},{"name":"侧边栏队列克制度","spec":"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。","evidence":"右侧仅1竖列3个图标（装修、任务、菜单），左侧无侧边栏队列，符合单侧≤5图标且克制的标准。","score":7,"max":7},{"name":"顶栏资源区聚焦","spec":"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。","evidence":"顶栏常驻资源仅2组（金币106.3m、钻石108），单行排布清爽，无全宽跑马灯干扰。","score":5,"max":5},{"name":"主体/背景分离度","spec":"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。","evidence":"场景内所有悬浮UI（任务卡、右侧按钮、底部导航、提示条）均配有明确的深色底托或投影，与复杂实景背景分离度极佳。","score":5,"max":5},{"name":"核心玩法视觉焦点","spec":"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。","evidence":"底部固定导航栏5个按钮面积完全等大，且图形完全一致（均为救生圈），无核心循环主入口的视觉放大或专属异形底座强调。","score":0,"max":5}]},{"title":"状态直观与认知","name":"状态直观与认知负荷","max":25,"score":15,"refScore":22,"items":[{"name":"零文字图标直觉度","spec":"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。","evidence":"底部核心导航栏100%依赖文字标签，图标本身（重复的救生圈）毫无现实隐喻，零文字盲认率为0%，远低于90%标准。","score":0,"max":7},{"name":"关键状态双重编码","spec":"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。","evidence":"底部第3个按钮使用灰色+锁头图标表示锁定（双重编码良好）；但其他可领/红点状态主要依赖单一红点，缺乏颜色变化或动效等多重线索。","score":3,"max":6},{"name":"红点提醒克制阈值","spec":"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。","evidence":"同屏红点总数为3个（左侧任务卡、右侧菜单、底部第2个按钮），未超过阈值，且无纯付费入口误导红点。","score":6,"max":6},{"name":"主界面文本极简度","spec":"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。","evidence":"按钮标签均为2字（装修、任务、菜单），底部提示条为单行折叠样式，符合文本极简度要求。","score":6,"max":6}]},{"title":"移动端人机防误触","name":"移动端人机与防误触","max":25,"score":25,"refScore":23,"items":[{"name":"高频入口拇指热区","spec":"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。","evidence":"所有高频入口（底部导航、右侧功能键）均位于屏幕底部35%舒适扇区内，布局符合人体工学。","score":8,"max":8},{"name":"有效触控热区达标","spec":"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。","evidence":"底部5个主入口宽度目测约占屏宽12%-15%，大于11%标准；右侧次级入口直径约占屏宽10%，大于8.5%标准，触控热区达标。","score":7,"max":7},{"name":"相邻按钮安全间距","spec":"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。","evidence":"底部相邻按钮之间留有清晰空白缝隙，间距大于单图标宽度的15%，无粘连误触风险。","score":5,"max":5},{"name":"商业与破坏区隔离","spec":"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。","evidence":"画面中未发现明显的充值/礼包入口紧贴底栏核心高频区，商业入口隔离得当。","score":5,"max":5}]},{"title":"治愈美学与一致","name":"治愈美学与组件一致性","max":20,"score":13,"refScore":17,"items":[{"name":"治愈低刺激色彩基调","spec":"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。","evidence":"待审画面采用复古暖棕与深夜蓝的治愈低刺激色调，整体色彩柔和克制，无刺眼荧光色。UI控件（如右侧圆形按钮、底部任务栏）的配色与场景的复古奢华氛围高度融合，视觉体验舒适。","score":6,"max":6},{"name":"组件造型与规范统一","spec":"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。","evidence":"右侧功能按钮（装修、任务、菜单）采用了统一的深色半透明圆底加描边设计，风格一致。但左上角头像框的拍立得/相纸风格、左侧“重现荣光”任务的实体卡片风格，与右侧及底部的扁平/半透明UI在质感上存在轻微混搭，未完全遵循同一套极致的规范。","score":3,"max":5},{"name":"文字数值对比可读性","spec":"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。","evidence":"大部分核心数值（如顶部货币 106.3m、108）有深色底板衬托，对比度良好。但右侧按钮下方的英文小字（decor, task, draw）在复杂背景上对比度偏弱；底部任务文字“完成【黑色口金包】制版 (0/1)”直接浮于较暗的地板背景上，缺乏足够的底板遮罩，长时间阅读略显费眼。","score":2,"max":5},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，待审画面在艺术风格和氛围营造上极具特色且精致度很高。但在HUD的“呼吸感”与布局规范性上略逊一筹：标杆图的UI分布疏密有致，留白充足；待审图左侧任务卡片与背景窗户重叠较多，底部一排救生圈图标排列略显拥挤，品质完成度在UX布局层面仍有优化空间。","score":2,"max":4}]}],"gates":[{"name":"排版与渲染破损","status":"EXEMPT","evidence":"全屏UI文字渲染完整，无截断或异常叠压；底部'开发 fps:401 打开GM'为引擎全局研发水印，按规则豁免。","rule":"正式发版前全屏无文字截断/溢出、无异常叠压、无默认占位图、无明显错位与错别字。"},{"name":"硬件安全区侵入","status":"PASS","evidence":"顶部头像与资源栏位于y=5%以下安全区，底部核心操作按钮位于y=96.5%以上手势条安全区之上，无侵入。","rule":"可点击图标、核心货币与关键提示避开顶部 7.5%（覆盖 iPhone 16 灵动岛/挖孔）与底部 5.0%（手势条与壳边缓冲）。"},{"name":"核心入口盲测失明","status":"EXEMPT","evidence":"底部导航栏5个入口均采用完全相同的救生圈图形，遮盖文字后无法凭图形隐喻区分各入口用途（如商店、背包、制作等），严重违反盲测直觉原则。","rule":"遮盖文字标签后，底部核心操作区全部主入口能凭图形隐喻准确推测用途。"},{"name":"高危误触与暗黑伪装","status":"PASS","evidence":"未发现直接扣钻/清空类高危按键与高频操作物理粘连，无明显暗黑伪装诱导点击。","rule":"直接扣钻/清空类高危键与高频操作物理隔离；激励广告带清晰播放角标。"}],"fixes":["重新设计底部导航图标，采用强现实隐喻（如：钱袋代表商店、工具箱代表制作、背包代表库存等），确保去文字后可识别。","必须为核心玩法入口（如'制作'或'经营'）设计差异化的高亮底座或放大1.2倍以上面积，建立视觉层级。","建议将左侧大型任务卡片改为可折叠/收起样式，或缩小尺寸移至边缘，释放中央橱窗展示区视野。"]},{"id":"main-right","title":"主界面右侧","scene":"A","sceneLabel":"主界面 HUD","detected":"主界面 HUD","image":"./assets/game/replay/main-right.webp","reference":"hud","score":71,"refScore":89,"blocked":false,"reason":"展示游戏主场景，底部常驻功能栏及右侧菜单","confidence":95,"dimensions":[{"title":"视野留白与层级","name":"视野留白与视觉层级","max":30,"score":19,"refScore":27,"items":[{"name":"中央主视野占比","spec":"中部核心区（y=20%–70%, x=15%–85%）无常驻 HUD 遮挡 ≥85%（中档 70%–84%，零分 <70%）。","evidence":"中部核心区(y=20%-70%)左侧存在'重现荣光'任务卡片遮挡，右侧有部分装饰物，整体视野通透度约82%，未达到85%的FULL标准。","score":4,"max":8},{"name":"侧边栏队列克制度","spec":"左右两侧各仅 1 竖列且单侧 ≤5 图标（中档单侧轻度 2–3 列外溢且总数 ≤8；零分双侧挤满）。","evidence":"右侧侧边栏仅1竖列3个图标(装修/任务/菜单)，符合单侧≤5图标的克制要求。","score":7,"max":7},{"name":"顶栏资源区聚焦","spec":"顶栏常驻资源 ≤4 组、单行清爽且无全宽跑马灯（若顶栏单行 ≤4 组但下方叠加全宽跑马灯判 PARTIAL；仅当资源条 ≥5 组或资源自身双行堆叠时判 ZERO）。","evidence":"顶栏常驻资源仅2组(106.3m货币与108体力)，单行排布清爽，无跑马灯干扰。","score":5,"max":5},{"name":"主体/背景分离度","spec":"实景上的图标、文字及活动倒计时均配明确底托/投影/描边（若存在 1–3 处无底托裸漂倒计时或偏淡文字判 PARTIAL；大面积裸漂判 ZERO）。","evidence":"大部分UI配有底托，但左侧'重现荣光'卡片在复杂窗景背景下对比度略显不足，部分文字边缘不够锐利。","score":3,"max":5},{"name":"核心玩法视觉焦点","spec":"（二元项）底部固定导航中，核心循环主入口（如模拟经营的「鲜花/种植/制作」主按钮）面积 ≥ 相邻次级入口 1.2 倍或具专属醒目异形底座即判 FULL；仅当底栏所有按钮等大等平无重点时判 ZERO。","evidence":"底部导航栏5个按钮大小完全一致，且图形隐喻完全相同(均为救生圈)，无核心循环主入口的视觉加权或异形底座。","score":0,"max":5}]},{"title":"状态直观与认知","name":"状态直观与认知负荷","max":25,"score":12,"refScore":22,"items":[{"name":"零文字图标直觉度","spec":"≥90% 图标采用强现实隐喻可零文字盲认（中档核心栏 100%、次级 15%–30% 需文字；零分 >30%）。","evidence":"底部核心栏100%图标采用相同的救生圈图形，无法零文字盲认，严重依赖文字标签，直觉度极低。","score":0,"max":7},{"name":"关键状态双重编码","spec":"锁闭/可领/缺料等状态均具 ≥2 种独立视觉线索（中档 1 处线索单一；零分 ≥2 处仅靠微弱色差）。","evidence":"第3个底部图标有灰色锁闭遮罩(线索1)，但缺乏颜色变暗或文案提示等第2种独立线索；红点提示清晰。","score":3,"max":6},{"name":"红点提醒克制阈值","spec":"同屏亮起红点总数 ≤3 且纯付费/VIP 入口无误导红点（中档 4–5 个；零分 ≥6 个）。","evidence":"同屏亮起红点总数为5个(任务卡1+装修1+菜单1+仓库1+邮件1+底部第2个1，实际计数为5-6个临界)，略超3个的克制阈值。","score":3,"max":6},{"name":"主界面文本极简度","spec":"按钮标签 ≤4 字；豁免主线单卡（≤2 行）与单行折叠聊天条，其余零多余文本噪音。","evidence":"所有按钮标签均在2-4字以内(装修/任务/菜单/仓库/邮件/设置)，无多余文本噪音。","score":6,"max":6}]},{"title":"移动端人机防误触","name":"移动端人机与防误触","max":25,"score":25,"refScore":23,"items":[{"name":"高频入口拇指热区","spec":"全部高频入口位于底部 35% 舒适扇区；低频系统入口置顶或入折叠抽屉。","evidence":"全部高频入口(底部5键+右侧3键)均位于屏幕底部35%舒适扇区内。","score":8,"max":8},{"name":"有效触控热区达标","spec":"竖屏底栏主入口宽 ≥11% 屏宽，侧边/抽屉次级入口 ≥8.5%（等效 44×44pt 拇指指腹）。","evidence":"底部主入口图标宽度约占屏宽12%，侧边栏图标约占9%，均满足拇指指腹触控标准。","score":7,"max":7},{"name":"相邻按钮安全间距","spec":"相邻可点击按钮留有清晰空白缝隙（≥ 单图标宽 15%）；中档局部 5%–14%；零分紧贴粘连。","evidence":"底部相邻按钮间留有清晰空白缝隙，间距大于图标宽度的15%，无误触风险。","score":5,"max":5},{"name":"商业与破坏区隔离","spec":"（二元项）充值/礼包及清空类入口远离底栏核心高频区，至少间隔 1 个图标位。","evidence":"未发现充值/礼包入口紧贴底栏核心高频区，商业区隔离良好。","score":5,"max":5}]},{"title":"治愈美学与一致","name":"治愈美学与组件一致性","max":20,"score":15,"refScore":17,"items":[{"name":"治愈低刺激色彩基调","spec":"控件配色柔和克制与场景融合，无刺眼荧光/冲突色（中档局部冲突；零分整体刺眼）。","evidence":"整体采用复古暖棕、暗金与深蓝夜景的低饱和度配色，色彩克制且极具沉浸感，无刺眼荧光色，完美契合‘治愈低刺激’的基调，甚至比标杆图的明亮高饱和更具高级质感。","score":6,"max":6},{"name":"组件造型与规范统一","spec":"按钮圆角、描边、质感与投影遵循同一套设计规范（中档 1–2 处混搭；零分 ≥3 套画风割裂）。","evidence":"右侧圆形功能按钮（装修/任务/菜单）与底部救生圈样式的图标在造型语言上存在一定割裂；左侧‘重现荣光’拍立得风格的任务卡片与整体UI的融合度尚可，但底部一排救生圈图标显得过于突兀，缺乏统一的组件规范包装。","score":3,"max":5},{"name":"文字数值对比可读性","spec":"全屏文字/货币数字与底板明暗对比度 ≥4.5:1（中档 1–2 处次级弱对比；零分多处费眼）。","evidence":"左上角玩家昵称‘治愈的O梅’及等级‘LV.3’在复杂背景（吊灯与窗框）下缺乏足够的底板遮罩，对比度略显不足；顶部货币数值‘106.3m’和‘108’虽有半透明黑底，但在小字号下仍稍显费力。底部任务文字对比度良好。","score":2,"max":5},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同场景标杆对比，在精致度、呼吸感与品质完成度上持平或更优（无标杆图默认 FULL）。","evidence":"待审图在美术精致度、光影氛围营造（如窗外夜景与室内灯光的呼应）上展现出极高的艺术水准，虽与标杆图《我的花园世界》的Q版明亮田园风截然不同，但在品质完成度与视觉呼吸感上持平甚至在艺术格调上更优，形成了独特且高级的差异化风格。","score":4,"max":4}]}],"gates":[{"name":"排版与渲染破损","status":"EXEMPT","evidence":"全屏UI文字渲染完整，无截断或异常叠压。底部'开发 fps:447 打开GM'为引擎全局研发水印，按规则豁免。","rule":"正式发版前全屏无文字截断/溢出、无异常叠压、无默认占位图、无明显错位与错别字。"},{"name":"硬件安全区侵入","status":"PASS","evidence":"顶部头像与资源栏位于y=5%以下，底部核心操作区位于y=96.5%以上，均避开硬件安全区。","rule":"可点击图标、核心货币与关键提示避开顶部 7.5%（覆盖 iPhone 16 灵动岛/挖孔）与底部 5.0%（手势条与壳边缓冲）。"},{"name":"核心入口盲测失明","status":"EXEMPT","evidence":"底部5个核心入口图标完全一致（均为橙色救生圈图形），遮盖文字后无法凭图形隐喻区分'仓库/邮件/设置'等用途，存在严重盲测失明。","rule":"遮盖文字标签后，底部核心操作区全部主入口能凭图形隐喻准确推测用途。"},{"name":"高危误触与暗黑伪装","status":"PASS","evidence":"未发现直接扣钻或清空类高危按键，商业入口与高频操作区物理隔离良好。","rule":"直接扣钻/清空类高危键与高频操作物理隔离；激励广告带清晰播放角标。"}],"fixes":["重新设计底部图标，采用强现实隐喻(如背包代表仓库、信封代表邮件、齿轮代表设置)。","为核心玩法入口(如制作/种植)设计更大的尺寸或独特的异形底座，建立视觉层级。","建议将左侧任务卡片设计为可折叠或半透明悬浮态，进一步释放中央主视野。"]},{"id":"book","title":"包包图鉴","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/book.webp","reference":"codex_flower","score":91,"refScore":89,"blocked":false,"reason":"界面标题明确为“图鉴”，展示包包收集列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":16,"refScore":18,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"采用3列网格，间距匀称。但顶部'BAGS COLLECTION'复古插画抬头区域占据约13%的屏高，加上左侧竖排英文装饰，略微挤压了首屏功能面积（接近15%阈值），导致首屏仅能完整展示2行半物品。","score":4,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"一级分类通过底部'包包/橱窗'切换（2个）；二级品牌分类Tab可见3个（含一个置灰），数量≤5且克制；当前选中的橙色Icon高亮明确，对比度强。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"卡片信息归组极佳：左上角LV等级、中间包包立绘、右下角升级状态、底部中英文双语名称紧密贴合，数值不压图，无多余白边，亲密性原则执行到位。","score":6,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":25,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"提供了明确的'搜索包包...'输入框，以及'全部'下拉筛选、'可升级'快捷筛选和排序按钮，检索与筛选效率极高。","score":10,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"当前截图所有物品均为已获得状态（21/21），无法直接验证未解锁物品的'剪影/置灰+锁头'双编码表现；选中态的高亮边框在当前静态截图中未明确体现（无明显选中某一张卡片的强反馈）。","score":5,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"中部清晰展示收集进度'已获得 21/21'；当前满收集状态下，网格内无任何冗余红点，红点克制表现优秀。","score":10,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":18,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"3列布局下单个物品卡片宽度约占屏宽的28%（远超16%标准）；底部品质筛选字（全/典/精等）虽为文字，但行高与间距充足，配合底部'包包/橱窗'大胶囊按钮，触控热区均满足≥44×44pt舒适标准。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"左下角返回键'<·>'尺寸巨大且位于单手极易触及的左下角；高频的'包包/橱窗'切换也置于底部中央偏右，单手操作舒适，滑动浏览与点击互不干扰。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":30,"refScore":26,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"品质色阶系统化极佳，通过卡片背景色（橙红、明黄、淡紫）清晰区分了不同稀有度/品质的包包，且底部配有对应的品质筛选文字（全、典、精、珍、星、臻），色弱可辨性高。","score":10,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"卡片左上角的等级数字（如'10'、'8'）采用深色粗体并带有清晰的白色描边，在彩色背景上对比度极高；卡片下方的中英文名称位于纯白底托区域，黑色文字阅读毫无障碍，远超4.5:1对比度要求。","score":10,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"完美延续并升华了法式杂志/花艺画册质感。顶部'BAGS COLLECTION'排版精致，配有法文点缀与复古插画；左侧边缘的'1960 / FASHION / HANDBAGS'竖排文字完整无截断，整体呈现出高级时尚图录的陈列质感。","score":6,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，本画面在网格精致度与主题包装上更优。标杆为通用的Q版花卉网格，而本作将'图鉴'深度定制为'时尚手袋收藏册'，筛选栏、搜索框与卡片UI高度统一于复古杂志风格，阅读舒适感与沉浸感持平甚至超越标杆。","score":4,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"PASS","evidence":"网格内所有包包图标加载完整，无缺图空格；中英文名称（如'喜马拉雅铂金包 Sequin Hobo 25'）显示清晰无乱码；左侧侧边栏英文装饰未被异常裁切。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部'图鉴'标题与帮助按钮位于安全区内；底部品质筛选Tab（全/典/精...）与主导航（包包/橱窗）均避开底部3.5%硬件安全区（最底部的'开发 fps:354'为全局研发水印，已豁免）。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"PASS","evidence":"当前处于'包包'大类下的首个品牌子类（橙色救生圈Icon高亮），卡片下方清晰展示物品名称、等级(LV)及可升级状态，归属与用途明确。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前为纯浏览/图鉴界面，卡片上的绿色向上箭头为'升级'引导而非破坏性操作，未发现出售/分解/丢弃等不可逆操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":["建议在图鉴中明确未获得物品的置灰+锁头占位样式；点击某张卡片时，增加明显的高对比度描边或底色变化以强化选中态。","建议将顶部插画抬头高度压缩15%-20%，或改为上滑时自动折叠吸顶，以在首屏完整展示3行物品网格，提升检索屏效。"]},{"id":"commission","title":"顾客委托","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/commission.webp","reference":"order_customer","score":24,"refScore":86,"blocked":true,"reason":"弹窗标题明确显示为“顾客委托”，属于订单类界面。","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":0,"refScore":17,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"仅有顶部标题栏和底部单一按钮，中间核心的任务列表/制作展示区完全空白，层次结构断裂。","score":0,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏有效内容极度匮乏，中间超过70%的区域为异常空洞的网格背景，信息密度为零。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":4,"refScore":31,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"无任何需求材料与库存数值展示，无法进行持有/需求的直观比对。","score":0,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"无任务条目，无法区分可领、已完成或进行中状态。","score":0,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"面板内无阶段宝箱数值，也无提交产出（金币/经验）的奖励预览，仅有底部一个通用的确认按钮。","score":0,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"面板内无倒计时与红点；背景底部Tab栏可见一处红点提示，但被弹窗遮挡且与当前空面板内容脱节。","score":4,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":12,"refScore":21,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"底部“我知道了”按钮尺寸足够且位于单手舒适区，但由于缺乏核心业务CTA（领取/提交/制作），仅能作为关闭/确认操作。","score":5,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"无任务列表，不支持一键领取或数量调节等批量流转操作。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"当前弹窗模式下，底部背景Tab栏被半透明遮罩隔离，弹窗内的关闭键与确认按钮边界分明，无误触风险。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":8,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"面板采用了复古信纸/票据的视觉概念，顶部有锯齿边缘和深色标题栏，底部按钮带有光效，具备一定的风格化尝试。然而，面板主体区域大面积留白（仅有极淡的网点底纹），缺乏必要的装饰性边框、插画或订单卡片容器，显得过于空旷和未完成。与标杆图精致繁复的国风木质框架、灯笼挂饰及丰富的场景互动元素相比，质感显得单薄，且顶部标题栏背景隐约透出底层未处理的英文占位符（'PLOT SUMMARY'等），破坏了沉浸感。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"主标题“顾客委托”使用深褐色字体在米色背景上，对比度良好，清晰可读。但是，左上角用户信息区的数值“0/480”以及资源数值“106.3m”、“108”采用灰白色字体叠加在深色半透明背景及复杂的游戏场景上，对比度勉强达标但缺乏描边或底板衬托，视觉层级较弱。底部按钮“我知道了”文字为白色/浅黄色，叠加在高亮橙红色光效按钮上，由于缺乏深色描边或阴影，在强光效下略显吃力，不如标杆图中按钮文字（白字+深色投影）清晰有力。","score":4,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆图相比，差距显著。标杆图展示了一个完整、生动且信息丰富的订单交互界面：包含顾客立绘、对话气泡、具体的花卉需求展示、进度指示（2/2）、详细的奖励预览（经验、金币等）以及明确的双操作按钮（暂时没货/交付）。待审图仅展示了一个空的“顾客委托”弹窗，没有任何具体的订单内容、顾客形象或奖励信息，功能呈现极度缺失，流程效率无法体现，精致度远未达到标杆水平，属于严重的功能/美术完成度不足。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"顾客委托面板主体区域完全空白，未渲染任何任务标题、需求材料或奖励图标，属于严重的列表渲染缺失或空状态占位异常。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"顶部关闭键（X）位于安全区内，底部主按钮“我知道了”未侵入底部3.5%硬件安全区（底部开发水印已豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"FAIL","evidence":"面板内无任何任务或订单条目，用户无法在1秒内分辨任何可领取、可提交或材料状态，核心行动状态完全缺失。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前空状态下未展示任何扣钻加速或补齐材料入口，无误导消耗陷阱风险。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["排查数据加载逻辑，确保订单/任务列表正常渲染；若确无任务，需展示标准的空状态插画与引导文案（如“暂无委托，去招揽顾客吧”）。","修复列表渲染Bug，恢复3-5条任务的可览密度；或优化空状态UI，避免大面积留白带来的未完成感。","恢复任务卡片UI，清晰展示如“木材 5/10”的需求与库存双重编码状态。"]},{"id":"notice","title":"待领取通知","scene":"F","sceneLabel":"邮件与设置","detected":"主界面 HUD","image":"./assets/game/replay/notice.webp","reference":null,"score":50,"refScore":0,"blocked":false,"reason":"展示室内场景，左上角货币与右上角邮件入口常驻","confidence":95,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":12,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"当前截图未展示邮件列表、详情或设置面板，无法评估分组与留白节奏。","score":0,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"主界面无商业跑马灯或无关弹窗噪音，视觉焦点清晰。","score":12,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":6,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"未展示开关、滑块或已读态控件，无法评估双重编码。","score":0,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"邮件入口通过数字角标 '1' 提示未读数量，但未在入口处明示最新邮件时间或附件概览。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":7,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"右上角邮件入口热区视觉上被羽毛装饰干扰，且文案截断可能影响用户对其功能的快速识别；左下角返回按钮热区清晰。","score":7,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"未展示一键领取或删除已读等批量操作界面。","score":0,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":25,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"左上角资源数值 '106.3M' 采用深褐色文字搭配半透明暗色胶囊底板，与明亮的背景形成极高对比度，清晰易读；右上角邮件图标上的数字 '1' 采用深色字体配浅色纸张背景，对比度充足。","score":13,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"右上角的邮件入口（MESSA...）采用了精致的信封、火漆印章与羽毛笔设计，完美契合整体画面的法式古典/洛可可室内装潢风格；左下角返回按钮采用深色圆形底板配金色箭头，质感统一，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"当前画面为邮件/通知系统的入口层级或背景展示，整体美术风格呈现出极高的完成度，光影柔和，材质细腻（如墙纸纹理、地板反光），视觉清爽度与质感达到标杆级水平。根据规则，单图模式下此项默认 FULL。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"当前画面为大厅主界面，未展开邮件或设置弹窗，无正文与表单排版破损风险。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角邮件入口图标位于安全区内，底部返回按钮避开底部3.5%边缘（除去开发水印层）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"WARN","evidence":"右上角邮件入口文案 'MESSA' 被羽毛笔与信封边缘裁切，未能完整显示 'MESSAGE' 或 'MAIL'，语义表达不完整。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"当前处于主场景，无高危操作与主操作混排情况。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["请提供展开后的邮件/设置界面截图以进行完整评测。","请提供包含交互控件的设置或邮件详情页截图。","请提供邮件列表页截图以评估批量操作隔离性。"]},{"id":"settings","title":"设置","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/settings.webp","reference":null,"score":82,"refScore":0,"blocked":false,"reason":"界面包含音量、画质调节及兑换码输入，为典型设置页","confidence":99,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":19,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"设置项按基础设置（音乐/音效/震动/画质）、协议政策、兑换码、账号与服务四个逻辑区块清晰分组，区块间使用虚线分隔，留白节奏舒适。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"面板内部信息精简无噪音。但面板顶部标题栏区域存在背景透出的 'REVIEW' 等无关英文字符噪音，略微干扰视觉纯净度。","score":6,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":19,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"震动开关同时使用了位置（右侧）、颜色（绿色激活态）和文字（'开'）三重编码；画质分段选择器通过底色反白清晰指示当前选中态（'流畅'）。","score":13,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"完整展示了版本号 (0.0.0)、资源版本、客服入口、用户协议与隐私政策。但底部的 '备案号:' 后方为空，缺失实际备案号码。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":25,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"音量滑块的圆形拖拽点尺寸足够大；震动开关、画质分段按钮、兑换按钮及底部圆形图标按钮的热区均达到舒适标准，适合单手触控。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"当前为设置场景，无邮件批量操作。'切换账号' 这一敏感操作被放置在页面最底端，远离高频的音量调节与兑换区域，防误触隔离设计优秀。","score":12,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":19,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"设置项主标题（如'音乐'、'音效'）与米色底板对比度良好，满足阅读需求；但底部辅助信息如'版本号:0.0.0'、'备案号:'及输入框占位符'请输入兑换码'采用低饱和度的浅灰褐色，在浅色背景上明暗对比偏弱，未达到 4.5:1 的严格标准。","score":7,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗采用了极具特色的复古票据/信纸风格，边缘的齿孔设计、米黄色纸质纹理以及深褐色的标题栏与关闭键（X）高度统一。按钮（如'兑换'、'默认/流畅'切换）的质感圆润且带有微立体阴影，完全契合休闲模拟经营游戏的温馨手作美学，无生硬的系统默认控件。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"在无标杆图对比的情况下，单图评估其美术完成度极高。UI 布局疏密有致，利用虚线进行功能分区（音频设置、协议、兑换码、账号管理），视觉动线清晰。整体色调温暖治愈，图标设计（如老式电话机客服图标）细节丰富，清爽度与质感均达到一线休闲手游标杆水平。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"设置面板内各控件（滑块、开关、分段选择器、按钮）排版整齐，文字清晰无重叠或乱码。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"右上角关闭键 'X' 位于面板顶部安全区内，底部版本号与备案号信息未侵入底部 3.5% 硬件安全区（底部边缘为开发水印，已豁免）。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"PASS","evidence":"右上角 'X' 关闭图标清晰可见；'兑换' 主按钮采用深色高对比度设计，语义直白。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"高危操作 '切换账号' 位于面板最底部，与中部的 '兑换' 主操作通过虚线分隔符及大量留白进行了物理隔离，且色相均为低饱和度棕色系，无误导风险。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["建议增加设置面板顶部标题栏的不透明度，或添加遮罩层，彻底屏蔽底层游戏场景文字的透出。","请在正式上线前补充完整的国家网络游戏备案号，以符合合规要求。","建议将底部版本号、备案号等辅助文本的颜色加深（如调整为深灰褐色 #8C7A6B），并适当提高输入框 Placeholder 文字的透明度或色值深度，以确保弱光环境下的可读性。"]},{"id":"broadcast","title":"航运电台","scene":"F","sceneLabel":"邮件与设置","detected":"邮件与设置","image":"./assets/game/replay/broadcast.webp","reference":null,"score":76,"refScore":0,"blocked":false,"reason":"界面展示收音机形式的活动急电通知，属于公告类","confidence":98,"dimensions":[{"title":"表单与排版秩序","name":"表单分组与排版秩序","max":25,"score":25,"refScore":0,"items":[{"name":"分组清晰与留白节奏","spec":"设置按基础/协议/兑换/账号清晰分组，邮件标题/正文/附件/按钮分区明朗、留白匀称。","evidence":"界面采用复古收音机主题，标题区、正文转录区、收音机视觉区、底部任务入口分区明确，留白节奏符合叙事氛围。","score":13,"max":13},{"name":"信息精简无无关噪音","spec":"工具弹窗内无商业跑马灯打断，正文段落行距适中易扫读。","evidence":"正文内容为剧情叙述，无商业跑马灯打断，行距适中，关键信息（如“因祸得福”）有高亮强调，易于扫读。","score":12,"max":12}]},{"title":"状态表达与反馈","name":"状态表达与合规信息完整","max":25,"score":13,"refScore":0,"items":[{"name":"开关/滑块/已读态双重编码","spec":"开关同时用位置+颜色+文字（开/关），已领取按钮置灰+状态文案，去色下依然清晰。","evidence":"附件区域展示了图标与数量，但缺乏明确的“已领取/未领取”状态双重编码（如置灰+文案），仅靠数字暗示。","score":7,"max":13},{"name":"附件/时间/版本合规信息完整","spec":"邮件明示时间与附件数；设置完整展示版本号、客服、用户协议与备案号（空备案号判 PARTIAL）。","evidence":"明示了剩余时间（15小时57分）和附件数量，但作为系统公告/邮件，缺乏标准的版本号、客服入口或用户协议备案号展示（可能在设置页，但此页未体现）。","score":6,"max":12}]},{"title":"控件交互与防错","name":"控件热区与防误操作隔离","max":25,"score":13,"refScore":0,"items":[{"name":"滑块/开关/输入框热区达标","spec":"音量滑块圆点、开关、分段切换、输入框与主按钮热区舒适，单手操作顺畅。","evidence":"关闭键 X 热区目测足够，收音机旋钮为装饰性元素，主要交互点（关闭、底部任务）热区舒适。","score":13,"max":13},{"name":"一键批量与防误删/误切隔离","spec":"邮件支持一键领取且与删除已读清晰隔离；设置中切换账号远离高频操作区。","evidence":"当前界面无“一键领取”批量操作按钮，也无“删除已读”功能，无法评估批量与防误删隔离设计。","score":0,"max":12}]},{"title":"正文可读与规范","name":"正文可读性与画风统一","max":25,"score":25,"refScore":0,"items":[{"name":"正文与输入提示对比度 ≥4.5:1","spec":"正文、选项名、输入框占位词（如请输入兑换码）与版本号明暗对比 ≥4.5:1。","evidence":"正文区域（收听转录）采用深褐色/黑色文字搭配米白色信纸底板，明暗对比度极高，远超 4.5:1 标准，阅读体验极佳。标题“插播一条船队急电”使用高亮米黄色在深色半透明遮罩上显示，清晰醒目。","score":13,"max":13},{"name":"弹窗画风与关闭键规范统一","spec":"弹窗底板、关闭 X 与按钮质感延续主界面视觉语言，无生硬默认系统框。","evidence":"弹窗设计极具创意，将系统通知包装为复古收音机与电报纸条的拟物化组合，完美契合航海/海洋主题。关闭按钮（X）位于右上角，风格统一。无生硬的默认系统框，视觉语言高度连贯。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》邮件详情等标杆对比，清爽度与质感持平或更优（单图默认 FULL）。","evidence":"单图模式默认 FULL。该界面在质感上表现出色，纸张纹理、收音机旋钮与刻度盘的细节处理精致，清爽度与沉浸感优于常规休闲手游的通用邮件模板。","score":4,"max":4}]}],"gates":[{"name":"正文与表单无排版破损","status":"PASS","evidence":"公告正文段落排版整齐，无乱码或重叠裁切，附件图标与数量（50/100, 20）显示清晰。","rule":"正文段落、附件数量、开关标签与设置项无重叠裁切或乱码。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"弹窗右上角关闭键 X 位于 y≈0.19 处，避开顶部 5% 安全区；但背景层也存在一个 X 按钮（y≈0.16），视觉上产生重叠干扰。底部无主操作按钮，未触及底部 3.5% 禁区。","rule":"右上关闭键 X、底部一键领取/删除按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）。"},{"name":"退出与主操作明确","status":"WARN","evidence":"弹窗关闭键 X 可见，但缺乏明确的“领取”、“确认”或“知道了”等语义直白的主操作按钮，用户需依赖点击右上角 X 退出，操作引导性较弱。","rule":"弹窗关闭键 X 清晰可见，领取/兑换/确认主按钮语义直白。"},{"name":"高危操作物理隔离","status":"PASS","evidence":"当前为纯公告/剧情展示界面，不涉及“删除已读”或“切换账号”等高危操作，无物理隔离风险。","rule":"「删除已读」「切换账号/注销」与「一键领取/兑换」通过色相与间距物理隔离。"}],"fixes":["建议在邮件列表页增加一键领取功能，并确保与删除按钮在色相和间距上严格隔离。","建议在附件图标旁增加“可领取”红点或领取后变为“已领取”置灰状态，增强状态反馈。","若此为独立弹窗可豁免，但若作为长期邮件系统的一部分，建议在角落补充合规信息入口。"]},{"id":"shop","title":"商城","scene":"C","sceneLabel":"商城与抽奖","detected":"商城与抽奖","image":"./assets/game/replay/shop.webp","reference":"shop_exchange","score":43,"refScore":87,"blocked":true,"reason":"底部有推荐充值兑换标签，为商城界面","confidence":95,"dimensions":[{"title":"焦点与信息层级","name":"焦点与信息层级","max":15,"score":8,"refScore":14,"items":[{"name":"核心大奖/商品视觉锚点","spec":"弹窗留呼吸边；全屏卡池/商城核心大奖或主推商品占视觉主导（面积 ≥ 附赠道具 1.5 倍）。","evidence":"画面中央的手提包作为视觉主体，面积显著大于周围的花瓶、台灯等装饰物，视觉锚点明确。但缺乏商业包装（如价格牌、推荐角标），且被下方的占位文本框干扰，未能形成完整的商品主导感。","score":4,"max":8},{"name":"模块化分区与留白节奏","spec":"顶栏余额、核心展示区、商品/奖励区、底部行动区四层区隔清晰，留白匀称。","evidence":"界面具备顶栏（推荐/问号）、核心展示区（3D 场景）、底部行动区（Tab 栏）的分层结构。但中间层缺失关键的商品列表或详情卡片，被占位符取代，导致信息层级断裂，留白节奏虽在但功能分区不完整。","score":4,"max":7}]},{"title":"价值与规则清晰度","name":"价值与规则清晰度","max":20,"score":0,"refScore":18,"items":[{"name":"奖励内容与数量一眼读懂","spec":"全部商品/奖品配实物图标与明确数量或效果预览，无盲盒猜谜感。","evidence":"虽然展示了手提包等物品的 3D 模型，但完全缺失数量标识（如 x1）、效果预览或属性说明。配合“待设计”文案，玩家无法获知购买该商品的具体内容和价值，存在严重的盲盒猜谜感。","score":0,"max":8},{"name":"货币余额与价值锚点直观","spec":"顶栏实时展示当前持有货币/抽卡券余额，价值锚点清晰且营销角标 ≤2 个。","evidence":"顶栏仅显示“推荐”标题和帮助图标，完全缺失当前持有货币（金币/钻石）的余额显示。底部 Tab 虽有“充值/兑换”入口，但无实时价值锚点，玩家无法评估购买力。","score":0,"max":6},{"name":"保底/限购/概率入口清晰","spec":"抽卡清晰展示保底倒计时（如“再抽10次必得”）及详情/概率入口；礼包限购 ≤10 字。","evidence":"画面中无任何限购标识（如“限购 1 次”）、倒计时或概率详情入口。作为商城/礼包界面，缺失关键的营销约束和透明度信息。","score":0,"max":6}]},{"title":"消费热区与防误触","name":"消费热区与防误触","max":15,"score":7,"refScore":14,"items":[{"name":"主行动按钮热区达标","spec":"单抽/十连/购买按钮落在底部 45% 单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"画面底部仅有导航 Tab（推荐/充值/兑换），缺失核心的“购买”、“单抽”或“十连”行动按钮（CTA）。占位符表明该功能尚未开发，导致主行动热区完全缺失。","score":0,"max":8},{"name":"单抽/十连与多档安全间距","spec":"单抽与十连（或多档位/双按钮）间距 ≥15% 按钮宽，防止单手误触高消耗档；单按钮居中默认 FULL。","evidence":"当前界面无单抽/十连或多档位购买按钮，不存在按钮间距过近导致的误触风险。根据规则，无此类冲突元素时默认评为 FULL。","score":7,"max":7}]},{"title":"商业透明与反暗黑","name":"商业透明与反暗黑模式","max":30,"score":20,"refScore":24,"items":[{"name":"退出出口清晰且文案体面","spec":"返回键或右上 X 尺寸达标、高对比可见，放弃文案中性体面。","evidence":"左下角返回按钮为黑底白色箭头，尺寸适中（约占屏宽 8%），与背景对比强烈，清晰可见，符合退出出口清晰且体面的要求。","score":8,"max":8},{"name":"消耗标识清晰透明","spec":"清晰标明货币图标与准确消耗数（如 ×1/×10/¥6）或激励视频角标，且清晰可辨。","evidence":"由于处于占位状态，画面中无任何货币图标、消耗数值（如 ¥6 或 x100）或激励视频角标，消耗标识完全缺失。","score":0,"max":10},{"name":"诚实交互层级（无暗黑诱导）","spec":"（二元项）不存在弱化免费/退出出口或默认勾选付费诱导的暗黑层级。","evidence":"界面未展示任何付费诱导元素，不存在弱化免费出口或默认勾选付费的情况。返回按钮清晰独立，无暗黑模式特征。","score":6,"max":6},{"name":"克制稀缺感与跳过便利","spec":"倒计时尺寸克制柔和；抽卡提供跳过动画或顺滑预期，无恐慌血红催促。","evidence":"画面中无倒计时、无血红催促文案、无恐慌营销元素。整体氛围平和，符合克制稀缺感的要求。","score":6,"max":6}]},{"title":"品牌质感与可读性","name":"品牌质感与数字可读性","max":20,"score":8,"refScore":17,"items":[{"name":"品牌质感与美学高级感","spec":"延续游戏既有高级美学质感（法式轻奢/治愈花艺），无廉价红金页游塑料感。","evidence":"待审画面采用了极具质感的法式复古/轻奢美学风格，深红丝绒展台、古典木质雕花柜体、暖光台灯与珍珠配饰等3D资产渲染精细，光影氛围高级，完全摆脱了廉价红金页游的塑料感，品牌调性优雅治愈。","score":8,"max":8},{"name":"价格/消耗/详情对比可读性","spec":"消耗数字（×1/×10/金额）、底部详情/兑换入口对比度 ≥4.5:1，无拼写错误（如 ONE TIMES）。","evidence":"当前画面为商业化占位状态，中央明确提示“待商业化相关需求确定后设计”，完全缺失商品列表、价格数值（如金额/消耗代币）、购买/兑换按钮等核心商业化信息，无法进行价格与详情的对比度及可读性校验。","score":0,"max":7},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同子类标杆（花坊兑换/抽奖）相比，高级感与信息清晰度持平或更优（单图默认 FULL）。","evidence":"与《我的花园世界》标杆相比，标杆图具备完整且清晰的花坊兑换功能（包含商品网格、明确的价格标签如58/880、分类筛选及分页控件），信息架构成熟；而待审图仅为场景概念展示，缺失所有实质性的商城交互与信息呈现模块，在信息清晰度与功能完整性上差距巨大。","score":0,"max":5}]}],"gates":[{"name":"价格与奖品渲染完整","status":"EXEMPT","evidence":"画面中下部存在明显的白色文本框，内容为“待商业化相关需求 确定后设计”，属于典型的开发占位符，未渲染实际商品价格、货币消耗数值及商品详情，核心商业信息缺失。","rule":"金额与消耗货币数字无截断乱码，奖品与商品图标不重叠裁切，无明显拼写或占位破损。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"左下角返回按钮（圆心约 y=0.93）与底部 Tab 栏（y=0.89~0.96）均位于底部 3.5% 安全区之上；顶部导航栏位于顶部 5% 安全区之下，无硬件遮挡风险。底部黄色条带为开发调试水印，按规则豁免。","rule":"返回/关闭键 X 与底部单抽/十连/购买按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"成本与概率无隐瞒","status":"FAIL","evidence":"由于处于“待设计”占位状态，画面中完全缺失购买按钮、价格标签、货币图标及消耗数量，无法向玩家展示成本，违反成本透明原则。","rule":"付费/抽卡按钮明确标明货币图标与准确消耗数量；激励广告必带视频播放角标。"},{"name":"无暗黑关闭与连点陷阱","status":"PASS","evidence":"左下角存在清晰可见的圆形返回按钮（黑底白箭头），对比度高，易于识别和点击，不存在暗黑关闭陷阱。当前无付费按钮，故无连点误触风险。","rule":"存在清晰可见的退出/返回入口；高价十连或扣钻键不落在连点关闭惯性位。"}],"fixes":["在购买按钮上或旁侧清晰标注货币图标及准确消耗数量，确保消费透明。","为每个展示商品添加明确的数量角标（如 x1）及简要属性说明，确保玩家一眼读懂奖励内容。","在底部 45% 舒适区内设计并放置尺寸≥44x44pt 的主行动按钮（如“立即购买”），确保单手操作便捷。"]},{"id":"orders","title":"居民订单","scene":"D","sceneLabel":"任务订单制作","detected":"任务订单制作","image":"./assets/game/replay/orders.webp","reference":"order_resident","score":36,"refScore":90,"blocked":true,"reason":"弹窗标题明确显示“居民订单”及完成进度","confidence":98,"dimensions":[{"title":"任务结构与留白","name":"任务结构与版面留白","max":20,"score":5,"refScore":19,"items":[{"name":"顶部里程碑与主体分区","spec":"活跃度/订单里程碑进度条、任务列表或制作展示区、底部行动区层次清晰。","evidence":"弹窗顶部有“今日已完成：0”及里程碑进度条，底部有设置开关，但中间的主体订单展示区被“正在同步订单…”文本替代，层次结构存在但主体内容空洞。","score":5,"max":10},{"name":"单屏信息密度平衡","spec":"单屏有效内容充实匀称（任务可览 3–5 条或制作成品居中突出），无大块异常空洞或占位散落。","evidence":"单屏核心区域（弹窗中部）完全空白，仅有 7 个字的加载提示，有效信息密度极低，存在大块异常空洞。","score":0,"max":10}]},{"title":"目标与库存比对","name":"目标进度与需求库存比对","max":35,"score":12,"refScore":33,"items":[{"name":"需求与库存状态直观比对","spec":"清晰展示持有/需求（如 166/7、50/50），并用颜色+图标/进度条双重编码区分已满足与缺料。","evidence":"界面上未渲染任何订单卡片，因此完全无法看到持有/需求数量（如 166/7）的比对信息，双重编码无从谈起。","score":0,"max":10},{"name":"可领/已完成/进行中强区分","spec":"可领取/可提交高对比突出，已领取置灰退让，进行中给明确「前往」入口。","evidence":"无订单条目渲染，无法区分可领、已完成或进行中的状态差异。","score":0,"max":10},{"name":"里程碑与产出奖励预览清晰","spec":"阶段宝箱数值（如 30/60/100）及提交产出（金币/经验/成品）清晰可见，无空白气泡。","evidence":"弹窗中部的里程碑进度条清晰展示了 20、40、60、100 四个阶段的宝箱节点及对应数值，图标完整无截断。","score":8,"max":8},{"name":"红点克制与倒计时清晰","spec":"重置倒计时清爽可读，红点仅精准提示真实可领 Tab，不滥发无效红点。","evidence":"背景层的“每日任务”和“每周任务”Tab 上均有红点提示，但当前弹窗遮挡了具体内容且自身处于加载中，红点指引的有效性被打断；顶部倒计时“15小时57分”清晰可读。","score":4,"max":7}]},{"title":"高频单手流转","name":"高频流转与单手操作","max":25,"score":7,"refScore":21,"items":[{"name":"提交/领取/制作主 CTA 舒适可达","spec":"核心「领取 / 提交 / 制作」按钮位于单手舒适区，尺寸满足 ≥44×44pt 标准。","evidence":"当前弹窗内没有任何“领取 / 提交 / 制作”的核心 CTA 按钮，用户无法进行核心业务操作。","score":0,"max":10},{"name":"批量流转与快捷操作便利","spec":"多条任务支持一键领取，制作页支持 +/- 数量调节或快捷跳转缺料获取路径。","evidence":"无订单列表，不支持一键领取或数量调节等批量流转操作。","score":0,"max":8},{"name":"底部 Tab 与邻键防误触间距","spec":"底部每日/每周 Tab 与相邻操作按钮边界分明、间距充足，不易误触。","evidence":"底部的“每日任务”与“每周任务”Tab 间距充足，文字与红点边界分明，不易误触。","score":7,"max":7}]},{"title":"规范与数字可读性","name":"统一规范与数字可读性","max":20,"score":12,"refScore":17,"items":[{"name":"风格质感与容器一致性","spec":"面板、卡片圆角、分隔线与按钮延续主界面设计语言，无开发占位混入。","evidence":"待审画面的弹窗采用了极简的米色圆角矩形与细线分隔，缺乏休闲模拟经营游戏应有的材质感（如木质、卷轴或布艺边框）。与标杆图《我的花园世界》中精致的国风木框、绸带标题栏及灯笼装饰相比，待审界面的UI容器显得过于单薄和原型化，未能延续主界面（背景可见的欧式建筑与复古色调）的沉浸式设计语言。","score":4,"max":8},{"name":"进度/库存数字对比度 ≥4.5:1","spec":"活跃度（50/100）、进度（50/50）、材料数（166/7）对比度 ≥4.5:1，无与装饰底纹叠压。","evidence":"面板内的关键数值与文本对比度良好。例如“今日已完成：0”（深褐色文字在米色底上）、里程碑数字“20/40/60/100”以及说明文本均清晰可读，无明显的叠压或弱对比问题，满足 ≥4.5:1 的可读性标准。","score":8,"max":8},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》同类标杆（日常任务/居民订单/花艺制作）对比，流程效率与精致度持平或更优（单图默认 FULL）。","evidence":"与标杆图存在巨大的流程效率与视觉表现差距。标杆图展示了完整的订单交互闭环：包含具体的居民需求、地图指引、双重编码的库存比对（166/7 + 绿勾）以及醒目的绿色提交按钮。而待审图仅显示“正在同步订单…”的空状态，缺失了核心的订单卡片、材料需求展示及提交操作入口，无法体现生产工作台的功能性与精致度。","score":0,"max":4}]}],"gates":[{"name":"排版与列表渲染完整","status":"EXEMPT","evidence":"弹窗内订单列表区域显示“正在同步订单…”，未渲染出任何具体的任务标题、需求材料或奖励气泡，属于内容加载/空状态占位，导致核心业务信息缺失。","rule":"任务标题、需求材料、奖励图标与气泡无截断叠压，无临时开发占位或空白奖励气泡。"},{"name":"硬件安全区避让","status":"EXEMPT","evidence":"弹窗关闭键位于弹窗右上角（约 y=0.28），底部 Tab 栏位于 y=0.83 左右，均避开了顶部 5% 与底部 3.5% 的硬件安全区（底部 fps 调试条已按规则豁免）。","rule":"顶部关闭键、底部 Tab 栏与核心提交/制作按钮避开顶部 7.5%（灵动岛/挖孔）与底部 5.0%（手势条与壳边）安全区。"},{"name":"核心行动状态明确","status":"FAIL","evidence":"由于订单处于“正在同步”状态，屏幕上没有任何可见的具体订单条目，用户完全无法分辨哪些任务可领取、哪些缺料，核心行动状态在 1 秒内无法建立认知。","rule":"1 秒内能分辨哪些任务可领取、哪些订单可提交、哪些配方材料已满或尚缺。"},{"name":"无误导消耗陷阱","status":"PASS","evidence":"当前界面仅展示里程碑进度与设置开关，未出现扣钻加速、刷新或补齐材料等消耗入口，无误导消耗陷阱。","rule":"扣钻加速/刷新/补齐材料与普通免费提交/领取物理隔离且明码标价。"}],"fixes":["在数据拉取期间展示历史订单缓存或占位卡片，保证单屏视觉充实度。","确保订单卡片加载后，清晰使用颜色（绿/红）和进度条展示材料满足状态。","订单加载完成后，需通过高亮按钮、置灰卡片等强视觉对比区分不同流转状态。"]},{"id":"bag-a","title":"背包改稿","scene":"E","sceneLabel":"背包与图鉴","detected":"背包与图鉴","image":"./assets/game/replay/bag-a.webp","reference":"bag_warehouse","score":100,"refScore":91,"blocked":false,"reason":"界面标题为“背包”，展示道具网格列表","confidence":98,"dimensions":[{"title":"网格节奏与架构","name":"网格节奏与信息架构","max":20,"score":20,"refScore":19,"items":[{"name":"网格节奏与首屏功能屏效","spec":"竖屏 3–5 列网格间距匀称，主内容区横向占屏宽 ≥90%（左右无效留白不夸张），顶部装饰标题不侵占过多首屏面积（≤10% 屏高），纵向差异由滚动视区自然吸收；若缩窄主体留大块左右空白或装饰抬头 ≥15% 屏高判 PARTIAL。","evidence":"采用标准的 5 列网格布局，间距匀称；主内容区横向占屏宽约 92%，左右留白克制；顶部标题与筛选区高度占比合理（<10%），首屏展示了 5 行物品及底部详情，空间利用率极高。","score":8,"max":8},{"name":"分类 Tab 结构清晰克制","spec":"一级分类 Tab ≤5 个、标签 ≤4 字，当前选中 Tab 高亮明确。","evidence":"一级分类 Tab 为'道具'、'礼包'、'包包'共 3 个（≤5），标签字数均 ≤2 字；当前选中'道具'Tab 有明确的橙色底色与下划线高亮，结构清晰克制。","score":6,"max":6},{"name":"单元信息完整度与亲密性归组","spec":"卡片内或底部预览区清晰呈现物品中文名称、持有数量与用途，且数值紧贴物品归组、不压图也不空置白边；若满屏物品无名称且数值漂浮压图判 ZERO/PARTIAL。","evidence":"每个卡片单元内包含品质角标、物品图标、右下角数量胶囊及底部中文名称，信息完整；数值紧贴图标右下角不压主体，名称位于底部独立区域，亲密性归组优秀。","score":6,"max":6}]},{"title":"检索与选中反馈","name":"检索效率与选中反馈","max":30,"score":30,"refScore":27,"items":[{"name":"搜索/品质筛选/排序效率","spec":"在物品/图鉴数量较多时提供搜索框、品质筛选或排序按钮（仅有基础分类 Tab 判 PARTIAL）。","evidence":"提供了完整的检索工具栏：左侧'搜索道具'输入框、中间'全部品质'筛选下拉、右侧'数量降序'排序按钮，功能完备，极大提升检索效率。","score":10,"max":10},{"name":"选中高亮与解锁双编码","spec":"选中卡片具备高对比边框/底色反馈；图鉴未解锁采用剪影/置灰+锁头或进度双编码。","evidence":"选中态采用高对比度的绿色描边 + 右上角实心对勾图标，反馈强烈明确；左上角'NEW'角标用于提示新获得物品，视觉编码清晰。","score":10,"max":10},{"name":"收集进度与红点克制","spec":"图鉴展示收集进度，新获得物品红点克制精准，不满屏挂红点。","evidence":"红点提示极度克制，仅在'礼包'Tab 上方出现 1 个红点提示新内容，网格内仅对特定新物品标记'NEW'，未出现满屏红点干扰视觉的情况。","score":10,"max":10}]},{"title":"单手点选与人机","name":"单手点选与翻页人机","max":20,"score":20,"refScore":20,"items":[{"name":"单格与 Tab 触控热区达标","spec":"单个物品卡片宽 ≥16% 屏宽，底部类目 Tab 与筛选按钮均满足 ≥44×44pt 舒适热区。","evidence":"单格物品卡片宽度约为屏宽的 18%（>16%），满足触控要求；顶部 Tab 与筛选按钮高度充足，目测热区均大于 44x44pt，易于点击。","score":10,"max":10},{"name":"返回出口与类目切换人机安全","spec":"返回键与高频分类 Tab 切换顺手（可置顶避开底部手势区，或置底但下边缘严格停在 y≤0.950 避开 34pt 手势条与 55pt 大 R 角壳边屈指区）；若底部可点击键沉入 y>0.950 蓝虚线以下影响点击，最高判 PARTIAL（严重贴底裁切判 ZERO）。","evidence":"返回键位于左上角（y ≈ 17%），远离底部手势区；底部无全局导航 Tab 沉入 y>0.95 区域，详情面板作为非交互或弱交互展示区，布局符合人机工程学安全规范。","score":10,"max":10}]},{"title":"品质色阶与视觉品质","name":"品质色阶与陈列视觉品质","max":30,"score":30,"refScore":25,"items":[{"name":"品质色阶系统化且色弱可辨","spec":"不同稀有度/品质具备清晰统一的色阶与边框装饰差异（全部同色底板无区分判 PARTIAL）。","evidence":"品质色阶系统化极佳：通过卡片左上角的菱形数量（1至3颗）及卡片底板颜色（蓝、紫、金）清晰区分稀有度，且选中态采用高亮绿框，色彩对比鲜明，色弱可辨性高。","score":10,"max":10},{"name":"角标数量与卡片文字对比 ≥4.5:1","spec":"右下角持有数量（如 9999）、卡片名称配清晰描边或底托，压在物品图标上仍 ≥4.5:1。","evidence":"右下角持有数量（如'99991'、'19998'）采用深褐色胶囊底托配白字，与浅色卡片背景形成极高对比度（远超4.5:1）；底部物品名称配有清晰的深色字体，阅读毫无压力。","score":10,"max":10},{"name":"画册陈列质感与排版精致度","spec":"延续法式杂志/花艺画册质感，装饰英文与边框无边缘截断（如 HANDBAG NO 裁切判 PARTIAL）。","evidence":"完美延续法式杂志/花艺画册质感。顶部隐约可见的英文装饰字、底部的'PARIS 1960'邮戳设计以及米黄色纸张纹理底板，营造出精致的复古陈列感。排版工整，无边缘截断。","score":6,"max":6},{"name":"标杆差距校验 (Pairwise)","spec":"与《我的花园世界》鲜花图鉴标杆对比，网格精致度、筛选完备度与阅读舒适感持平或更优（单图默认 FULL）。","evidence":"相比标杆图，待审画面在网格精致度上显著更优。标杆图仅为简单的圆角矩形占位，而待审图每个道具都有独立的插画背景和品质边框。筛选功能完备（增加了数量降序），底部详情卡的信息层级（图标+名称+持有量+描述+装饰邮戳）比标杆更丰富且具美学统一性。","score":4,"max":4}]}],"gates":[{"name":"物品资源与文字无破损","status":"PASS","evidence":"网格内所有物品图标加载完整，无缺图或破损；物品名称（如'护理膏'、'定型喷雾'）与数量数值（如'99991'）显示清晰无乱码，边缘无裁切。","rule":"网格内无缺图空格、无名称显示 0 或乱码、无边缘标题/装饰英文被裁切截断。"},{"name":"硬件安全区避让","status":"PASS","evidence":"顶部货币数值（108+, 106.3M+）位于灵动岛安全区下方（y > 7.5%），未被遮挡；底部详情面板下边缘位于底部蓝虚线（y=95%）之上，未侵入底部手势条安全区。","rule":"顶部中央灵动岛胶囊区（x=34%–66%, y<7.5%）禁放货币数值/按钮（左右两翼可错位排布）；底部 5.0%（y>95%）手势条与大 R 角区禁放任何可点击按钮（非交互装饰底纹可延展）。"},{"name":"选中态与归属清晰","status":"PASS","evidence":"选中物品'护理精油'在网格中有明显的绿色高亮边框及右上角对勾标记；底部详情区同步展示该物品大图、名称、持有量及用途描述，归属与状态极其清晰。","rule":"浏览与选中物品时，能明确识别当前类目归属及对应物品名称/用途。"},{"name":"破坏操作防误触","status":"PASS","evidence":"当前界面为纯浏览/检索模式，未直接暴露出售/分解/丢弃等破坏性操作按钮，无误触风险。","rule":"出售/分解/丢弃等不可逆操作与列表滑动区隔离并具备确认预期。"}],"fixes":[]}]`);var b0=a0();const S0={PASS:"通过",FAIL:"触发 P0",WARN:"待核对",EXEMPT:"开发态豁免"},Pl=r=>String(r).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");function Og(r,u){const f="游戏 UX 评审 · "+Pl(r.title),d=r.gates.map(T=>"<p><b>"+S0[T.status]+" · "+Pl(T.name)+"</b><br>"+Pl(T.evidence||T.rule)+"</p>"),g=r.dimensions.map(T=>{const H=T.items.map(O=>"<p><b>"+Pl(O.name)+" · "+O.score+" / "+O.max+"</b><br>"+Pl(O.evidence)+"</p><small>"+Pl(O.spec)+"</small>");return"<details open><summary>"+Pl(T.name)+" · "+T.score+" / "+T.max+"</summary>"+H.join("")+"</details>"}),m=['<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">`,"<title>"+f+"</title><style>body{font:16px/1.75 system-ui;margin:auto;padding:5%;max-width:760px;color:#21232b;background:#faf9f6}details{border-top:1px solid #dad6ca;padding:18px 0}summary{cursor:pointer;font-size:20px;font-weight:600}small{display:block;color:#6d6a61;margin-bottom:14px}h1{font-size:28px}</style>","<h1>"+f+"</h1><p>开发态自动评测 "+r.score+" / 100"+(r.reference?" · 《我的花园世界》参考分 "+r.refScore:" · 单图评审")+"</p>","<p>作品集回放 · "+(u?"模拟结果 "+Pl(u):"待审批")+" · 原始记录未改变</p>","<details open><summary>P0 核查</summary>",...d,"</details>",...g,"</html>"];return"data:text/html;charset=utf-8,"+encodeURIComponent(m.join(""))}function j0({shots:r}){const[u,f]=M.useState(null),d=r.map(g=>({src:g.image,title:g.title,caption:g.caption}));return s.jsxs("div",{className:"ux-pictures",children:[r.map(({title:g,image:m,score:T},H)=>s.jsxs("button",{"aria-label":"放大"+g,onClick:()=>f(H),children:[s.jsxs("span",{children:[g," ",s.jsx("b",{children:T})]}),s.jsxs("span",{className:"ux-shot",children:[s.jsx("img",{src:ll(m),alt:g}),s.jsx(wt,{size:16})]})]},m)),u!==null&&b0.createPortal(s.jsx(cc,{images:d,start:u,onClose:()=>f(null)}),document.body)]})}function kg({rule:r}){const u=y0.filter(f=>f.scene===r.id);return s.jsxs("div",{className:"ux-rule-body",children:[s.jsxs("div",{children:[s.jsxs("h4",{children:[r.title," · ",r.dimensions.flatMap(f=>f.items).length," 个评分项"]}),s.jsx("p",{children:"参考 Apple HIG、WCAG 等规范，按游戏场景制定检查项、权重和分档。"}),r.dimensions.map(f=>s.jsxs("details",{children:[s.jsxs("summary",{children:[f.name," · ",f.max," 分 ",s.jsx("small",{children:f.theory})]}),f.items.map(d=>s.jsxs("div",{className:"ux-item",children:[s.jsxs("b",{children:[d.name," · ",d.max," 分"]}),s.jsx("p",{children:d.spec})]},d.name))]},f.name)),s.jsxs("details",{children:[s.jsx("summary",{children:"P0 核查 · 4 项"}),r.gates.map(f=>s.jsx("p",{className:"ux-item",children:f},f))]})]}),s.jsx("div",{children:u.length?s.jsxs(s.Fragment,{children:[s.jsx("h4",{children:"《我的花园世界》同类界面"}),s.jsx(j0,{shots:u.map(f=>({...f,caption:"《我的花园世界》 · "+r.title+"参考图"}))})]}):s.jsxs(s.Fragment,{children:[s.jsx("h4",{children:"本场景暂无参考图"}),s.jsx("p",{children:"工作台可按评分规则做单图评审。"})]})})]})}function Mg(){const[r,u]=M.useState($p[0]);return s.jsxs("div",{role:"region","aria-label":"分场景评分标准",className:"ux-rules",children:[s.jsx("div",{className:"ux-filter",role:"group","aria-label":"选择界面场景",children:$p.map(f=>s.jsx("button",{"aria-pressed":f===r,onClick:()=>u(f),children:f.title},f.id))}),s.jsx(kg,{rule:r},r.id)]})}function Rg({row:r}){return s.jsxs("div",{className:"ux-proof",children:[r.gates.map(u=>s.jsxs("div",{className:"ux-item",children:[s.jsxs("strong",{"data-state":u.status,children:[S0[u.status]," · ",u.name]}),s.jsx("p",{children:u.evidence||u.rule})]},u.name)),r.id==="orders"&&s.jsx("p",{className:"ux-note",children:"建议等订单加载完成后再截一次，确认交付状态能否清楚辨认。"})]})}function Dg({row:r}){const[u,f]=M.useState(r.dimensions[0]);return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"ux-dims",role:"group","aria-label":"选择评分维度",children:r.dimensions.map(d=>s.jsxs("button",{onClick:()=>f(d),"aria-pressed":u===d,children:[s.jsx("span",{children:d.title}),s.jsxs("strong",{children:[d.score," / ",d.max]})]},d.name))}),s.jsxs("div",{className:"ux-proof","aria-live":"polite",children:[s.jsxs("h5",{children:[u.name," ",r.reference&&s.jsxs("small",{children:["范例 ",u.refScore," / ",u.max]})]}),u.items.map(d=>s.jsxs("div",{className:"ux-item",children:[s.jsxs("strong",{children:[d.name," · ",d.score," / ",d.max]}),s.jsx("p",{children:d.evidence}),s.jsxs("details",{children:[s.jsx("summary",{children:"查看评分依据"}),s.jsx("p",{children:d.spec})]})]},d.name))]},u.title)]})}function Ug({row:r,verify:u}){const[f,d]=M.useState(r.blocked?1:0);return s.jsxs("div",{className:"ux-findings",children:[s.jsx("div",{className:"ux-filter",children:["评分明细","P0 核查","修改建议"].map((g,m)=>s.jsx("button",{"aria-pressed":m===f,onClick:()=>d(m),children:g},g))}),f===0&&s.jsx(Dg,{row:r}),f===1&&s.jsx(Rg,{row:r}),f===2&&s.jsxs("div",{className:"ux-proof",children:[r.fixes.map((g,m)=>s.jsxs("p",{className:"ux-item",children:[m+1,". ",g]},g)),!r.fixes.length&&s.jsx("p",{children:"这次复评没有生成修改建议，仍需人工确认。"})]}),["bag","main"].includes(r.id)&&s.jsx("button",{className:"ux-lab",onClick:u,children:"Unity 热区核验"})]})}function Hg({row:r,decision:u,decide:f,back:d,verify:g}){const m=y0.find(O=>O.id===r.reference),T={image:r.image,score:r.score,title:"待审图",caption:r.title+" · 开发态自动评测"},H=m?[T,{image:m.image,title:"我的花园世界",score:r.refScore,caption:m.title+" · 同类参考图"}]:[T];return s.jsxs("div",{className:"ux-detail",role:"region","aria-label":"单图评审",children:[s.jsxs("div",{className:"ux-dtop",children:[s.jsxs("button",{className:"ux-back",onClick:d,children:[s.jsx(Aa,{size:15}),"返回看板"]}),s.jsxs("h4",{children:[r.title," · ",r.sceneLabel]}),s.jsxs("span",{children:["开发态 · ",m?"同类对照":"单图评审"]})]}),s.jsxs("div",{className:"ux-pair",children:[s.jsxs("div",{children:[s.jsx(j0,{shots:H}),r.detected!==r.sceneLabel&&s.jsxs("p",{className:"ux-reason ux-change",children:["AI 初判为「",r.detected,"」，置信度 ",r.confidence,"%。最终按「",r.sceneLabel,"」评审。"]}),s.jsxs("p",{className:"ux-reason",children:["AI 初判依据 · ",r.reason]})]}),s.jsx(Ug,{row:r,verify:g})]}),s.jsxs("div",{className:"ux-review",children:[s.jsx("span",{"aria-live":"polite",children:u?"模拟结果 · "+u:"待审批 · 仅本页模拟"}),s.jsxs("button",{onClick:()=>f("已退回"),children:[s.jsx(Ti,{size:14}),"模拟退回"]}),s.jsxs("button",{onClick:()=>f("已通过"),children:[s.jsx(id,{size:15}),"模拟通过"]}),s.jsxs("a",{download:"UX评审-"+r.title+".html",href:Og(r,u),children:[s.jsx(sd,{size:15}),"导出 H5"]})]})]})}const Wp={bag:{name:"仓库",image:"./assets/game/bag.png",crop:{x:240,y:0},leftEdges:[492.7,716.1],top:122,size:28},main:{name:"主界面",image:"./assets/game/main.png",crop:{x:0,y:212},leftEdges:[163.6,397.6],top:325.5,size:32}},Sl={width:600,height:300},w0=88;function Gg(r,u,f,d){return{x:r.crop.x+(f-u.left)*Sl.width/u.width,y:r.crop.y+(d-u.top)*Sl.height/u.height}}function N0(r,u){const f=u?w0:r.size,d=(f-r.size)/2;return r.leftEdges.map(g=>({x:g-d,y:r.top-d,size:f}))}function Pp(r,u,f){return N0(r,f).findIndex(({x:d,y:g,size:m})=>u.x>=d&&u.x<d+m&&u.y>=g&&u.y<g+m)}const e0={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]};function tc(r,u){return{left:`${(u.x-r.crop.x)/Sl.width*100}%`,top:`${(u.y-r.crop.y)/Sl.height*100}%`}}function Lg(r,u,[f,d]){const{x:g,y:m}=r.crop;return{x:Math.max(g,Math.min(g+Sl.width-1,u.x+f)),y:Math.max(m,Math.min(m+Sl.height-1,u.y+d))}}function Bg({scene:r,expanded:u,reveal:f,point:d,onTap:g,aim:m,onMove:T}){const H=_=>{Object.hasOwn(e0,_.key)&&(_.preventDefault(),_.stopPropagation(),T(e0[_.key]))},O=_=>{const{detail:z,clientX:w,clientY:R,currentTarget:ne}=_;g(z===0&&!w&&!R?m:Gg(r,ne.getBoundingClientRect(),w,R))};return s.jsxs("button",{type:"button",className:"hit-stage",onKeyDown:H,onClick:O,"aria-label":"点击图中的任意一个加号，或用方向键移动准星，按回车确认",children:[s.jsx("img",{src:ll(r.image),alt:`${r.name}顶部货币栏截图`,draggable:!1,style:{...tc(r,{x:0,y:0}),width:`${1080/Sl.width*100}%`}}),f&&N0(r,u).map(_=>s.jsx("span",{className:"hit-area","aria-hidden":"true",style:{...tc(r,_),width:`${_.size/Sl.width*100}%`}},_.x)),d&&s.jsx("span",{className:"hit-pin","aria-hidden":"true",style:tc(r,d)}),s.jsx(i2,{className:"hit-aim","aria-hidden":"true",size:24,style:tc(r,m)}),s.jsx("span",{className:"hit-keys","aria-hidden":"true",children:"方向键移动 · 回车确认"})]})}function Yg({scene:r,point:u,expanded:f}){if(!u)return s.jsxs("div",{role:"status",className:"hit-result",children:[s.jsx("strong",{children:"试着点中任意一个加号"}),s.jsx("p",{children:"点过一次后，切换方案就能比较同一个落点。"})]});const d=Pp(r,u,!1),g=Pp(r,u,!0),m=f?g:d,T=m===-1?"未命中":`命中${m===0?"左":"右"}侧加号`,H=f?d:g;return s.jsxs("div",{role:"status",className:"hit-result",children:[s.jsx("strong",{className:m===-1?"hit-miss":"hit-success",children:T}),s.jsxs("p",{children:["同一落点在",f?"原始热区":"模拟热区",H===-1?"未命中":"可以命中","。"]}),s.jsxs("span",{className:"hit-position",children:["X ",u.x.toFixed(1),"   Y ",u.y.toFixed(1)]})]})}function qg({scene:r}){const u={x:r.crop.x+Sl.width/2,y:r.top+r.size/2},[f,d]=M.useState(u),[g,m]=M.useState(null),[T,H]=M.useState(!1),[O,_]=M.useState(!1),z=T?w0:r.size;function w(ne){H(ne),_(!0)}function R(){d(u),m(null),H(!1),_(!1)}return s.jsxs("div",{className:"hit-layout",children:[s.jsxs("div",{className:"hit-field",children:[s.jsx(Bg,{scene:r,expanded:T,reveal:O,point:g,aim:f,onMove:ne=>d(J=>Lg(r,J,ne)),onTap:ne=>{m(ne),_(!0)}}),s.jsxs("div",{className:"hit-actions",children:[s.jsxs("button",{type:"button",onClick:()=>_(!O),"aria-pressed":O,children:[O?s.jsx(r2,{size:16}):s.jsx(d2,{size:16}),O?"隐藏热区":"显示热区"]}),s.jsxs("button",{type:"button",onClick:R,children:[s.jsx(Ti,{size:15}),"重新挑战"]})]})]}),s.jsxs("div",{className:"hit-panel",children:[s.jsxs("div",{className:"hit-switch",role:"group","aria-label":"热区方案",children:[s.jsx("button",{type:"button","aria-pressed":!T,onClick:()=>w(!1),children:"原始实测"}),s.jsx("button",{type:"button","aria-pressed":T,onClick:()=>w(!0),children:"方案模拟"})]}),s.jsxs("div",{className:"hit-size",children:[s.jsxs("span",{children:[z," × ",z]})," px"]}),s.jsx("p",{children:T?"以加号中心向外扩展到项目及格线。":"Unity 实测可点击范围，短边低于 88 px 及格线。"}),s.jsx(Yg,{scene:r,point:g,expanded:T})]})]})}function Xg({initialScene:r="bag"}){const[u,f]=M.useState(r);return s.jsxs("div",{className:"game-demo",children:[s.jsxs("div",{className:"hit-top",children:[s.jsx("div",{className:"hit-tabs",role:"group","aria-label":"测试场景",children:Object.entries(Wp).map(([d,g])=>s.jsx("button",{type:"button","aria-pressed":u===d,onClick:()=>f(d),children:g.name},d))}),s.jsx("span",{children:"原画布 1080 × 2340 px"})]}),s.jsx(qg,{scene:Wp[u]},u)]})}const T0=[{title:"实机验收批次",date:"12.14",rows:ad.filter(r=>r.id!=="bag-a")},{title:"背包改稿复评",date:"12.15",rows:ad.filter(r=>r.id==="bag-a")}];function Vg(r){return["127.0.0.1","localhost"].includes(r)?"http://127.0.0.1:8788/#uxr-p0":null}function Qg({children:r=null}){const u=Vg(window.location.hostname);return u?s.jsxs("a",{className:"ux-live",href:u,target:"_blank",rel:"noreferrer",children:["本机原版首页 ",s.jsx(Tt,{size:15,"aria-hidden":"true"})]}):r}function Zg({batch:r,choose:u,replay:f}){return s.jsxs("aside",{className:"ux-batches",children:[s.jsx("h4",{children:"历史评审批次"}),T0.map(({title:d,date:g,rows:m},T)=>s.jsxs("button",{"aria-label":d,"aria-pressed":r===T,onClick:()=>u(T),children:[s.jsx("strong",{children:d}),s.jsxs("span",{children:[g," ",s.jsx("i",{})," ",m.length," 张"]})]},d)),s.jsxs("button",{className:"ux-go",onClick:f,children:[s.jsx(Ea,{size:14,fill:"currentColor"}),"回放批量送审"]}),s.jsx("p",{children:"回放已有记录，模拟审批只在本页生效。"})]})}function Kg({row:r,step:u,decision:f,open:d}){const g=u!==2,m=g?["待识别","已识别"][u]:f||"待审批",T=["等待场景识别",r.detected,r.sceneLabel][u];return s.jsxs("button",{className:"ux-row",type:"button",onClick:d,disabled:g,"aria-label":g?r.title+" "+m:"查看评审 "+r.title,children:[s.jsxs("span",{className:"ux-thumb",children:[s.jsx("img",{src:ll(r.image),alt:"",loading:"lazy"}),s.jsx("b",{children:r.title})]}),s.jsxs("span",{className:"ux-scene",children:[T,u===1&&s.jsxs("small",{children:["置信度 ",r.confidence,"%"]}),u===2&&r.detected!==r.sceneLabel&&s.jsx("small",{children:"分类有调整"})]}),s.jsxs("span",{className:"ux-score","data-grade":g?"":r.score>=85?"good":r.score>=70?"mid":"low",children:[g?"—":r.score,!g&&r.blocked&&s.jsx("small",{children:"P0"})]}),s.jsxs("span",{className:"ux-pending",children:[!g&&f&&s.jsx("small",{children:"模拟"}),m]}),s.jsx("span",{className:"ux-access",children:!g&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:"查看评审"}),s.jsx(Wh,{size:15})]})})]})}function Jg({batch:r,phase:u,update:f,p0:d,filter:g}){const m=r.rows.filter(T=>T.blocked).length;return s.jsxs("div",{className:"ux-batch-head",children:[s.jsxs("div",{children:[s.jsx("h4",{children:r.title}),u===0&&s.jsxs("p",{children:["已载入 ",r.rows.length," 张原始截图，下一步按场景分组。"]}),u===1&&s.jsxs("p",{children:["已识别 ",r.rows.length," 张，匹配同类范例后按各自的标准评测。"]}),u===2&&s.jsxs("p",{"aria-live":"polite",children:["已评测 ",r.rows.length," 张 · ",m," 张触发 P0"]})]}),u<2?s.jsxs("button",{className:"ux-go",onClick:()=>f(u+1),children:[s.jsx(E2,{size:16}),u===0?"自动识别场景":"并发评测"]}):m>0&&s.jsxs("div",{className:"ux-segment",role:"group","aria-label":"筛选评审结果",children:[s.jsx("button",{"aria-pressed":!d,onClick:()=>g(!1),children:"全部"}),s.jsx("button",{"aria-pressed":d,onClick:()=>g(!0),children:"只看 P0"})]})]})}function Fg({decisions:r,open:u,selection:f,setSelection:d}){const{batch:g,phase:m,p0:T}=f,H=T0[g],O=H.rows.filter(z=>!T||z.blocked);function _(z,w=2){d({batch:z,phase:w,p0:!1})}return s.jsxs("div",{className:"ux-board",role:"region","aria-label":"批量评审与审批看板",children:[s.jsx(Zg,{batch:g,choose:_,replay:()=>_(0,0)}),s.jsxs("div",{className:"ux-list",children:[s.jsx(Jg,{batch:H,phase:m,update:z=>_(g,z),p0:T,filter:z=>d({...f,p0:z})}),s.jsxs("div",{className:"ux-row ux-columns","aria-hidden":"true",children:[s.jsx("span",{children:"送审截图"}),s.jsx("span",{children:"识别场景"}),s.jsx("span",{children:"得分"}),s.jsx("span",{children:"人工复核"}),s.jsx("span",{})]}),s.jsx("div",{className:"ux-scroll",children:O.map(z=>s.jsx(Kg,{row:z,step:m,decision:r[z.id],open:()=>u(z)},z.id))},[g,m,T].join("-")),m===2&&s.jsx("div",{className:"ux-explain",children:g===0?"P0 是优先核查项。查看评审，分辨界面问题和加载中的临时状态。":"改稿与原稿分属两次自动评测，评分不能代替玩家测试。"})]})]})}function Ig({initialScene:r,back:u}){return s.jsxs("div",{className:"ux-target",children:[s.jsxs("button",{className:"ux-back",onClick:u,children:[s.jsx(Aa,{size:16}),"返回评审"]}),s.jsx("h4",{children:"截图能看出按钮大小，实际能点到哪里？"}),s.jsx("p",{children:"我另用 Unity 测了 25 个界面的 215 个按钮。按项目规范，94 个达标，35 个及格，86 个不及格，其中 52 个集中在 5 类公共组件。点击加号后切换到「方案模拟」，可对比同一个落点。88 px 是项目及格线，扩大的热区尚未实装。"}),s.jsx(Xg,{initialScene:r})]})}function $g(){const[r,u]=M.useState("board"),[f,d]=M.useState({batch:0,phase:2,p0:!1}),[g,m]=M.useState(null),[T,H]=M.useState({}),O=M.useRef(null);function _(w){u(w),O.current.focus({preventScroll:!0}),O.current.scrollIntoView({block:"start"})}function z(w){m(w),_("review")}return s.jsxs("div",{className:"ux-app",ref:O,tabIndex:-1,children:[s.jsxs("header",{className:"ux-nav",children:[s.jsxs("strong",{children:[s.jsx(sc,{size:19}),"游戏 UX 评审工作台"]}),s.jsxs("div",{className:"ux-segment",role:"group","aria-label":"工作台页面",children:[s.jsxs("button",{"aria-pressed":r==="board",onClick:()=>_("board"),children:[s.jsx(ic,{size:15}),"批量评审"]}),s.jsxs("button",{"aria-pressed":r==="rules",onClick:()=>_("rules"),children:[s.jsx(g2,{size:15}),"评分标准与范例"]})]}),s.jsx(Qg,{})]}),r==="board"&&s.jsx(Fg,{decisions:T,open:z,selection:f,setSelection:d}),r==="rules"&&s.jsx(Mg,{}),r==="review"&&s.jsx(Hg,{row:g,decision:T[g.id],back:()=>_("board"),decide:w=>H(R=>({...R,[g.id]:w})),verify:()=>_("target")}),r==="target"&&s.jsx(Ig,{initialScene:g.id,back:()=>_("review")})]})}function Wg(){return s.jsxs("span",{className:"ux-art","aria-hidden":"true",children:[s.jsxs("span",{className:"ux-art-bar",children:[s.jsx(sc,{}),"游戏 UX 评审工作台 ",s.jsxs("b",{children:[s.jsx(ic,{}),"批量评审"]})]}),s.jsxs("span",{className:"ux-art-head",children:["实机验收批次 ",s.jsxs("span",{children:["13 张已评测 ",s.jsx("i",{})," 3 张触发 P0"]})]}),s.jsx("span",{className:"ux-art-grid",children:ad.slice(0,5).map(r=>s.jsxs("span",{children:[s.jsx("img",{src:ll(r.image),loading:"lazy",draggable:"false",alt:""}),s.jsxs("span",{children:[r.title,s.jsx("b",{"data-color":r.score>=85?"green":r.score>=70?"gold":"red",children:r.score})]})]},r.id))})]})}const Pg={10:"赚钱的第一性原理，就是不干活","01":"缺乏正直品格的人，一定不能提拔为管理者","02":"真正厉害的管理者，从不压制有棱角的人","03":"你越往上走，承载的人和事就越多","04":"合伙能走到最后，靠的是什么","05":"公司最大的内耗，就是过度管理","06":"成为老板的左膀右臂，必须闯过这四关","07":"为什么大多数员工都对绩效考评很反感","08":"执行力不是一种能力，而是一种态度","09":"能赚到大钱的人，都掌握了八个第一性原理"},bt={title:"如果你35岁后想改行，还在问工资高不高",excerpt:"如果你35岁后想改行，还在问工资高不高，工作稳不稳，那你的结局大概率不会比现在更好。很多人以为改行就是换个公司，换个行业。但真正决定你下半生高度的，不是职位头衔。而是你是否选对了一条能持续积累、具备复利效应、越做越值钱的方向。很多人到了这个年纪，焦虑感会突然变得很强。工作做了十几年，却发现自己随时可以被替代。",score:83,grade:"合格放行",criteria:[{name:"观点价值与体系准确度",score:16,max:20,comment:"观点清晰实用，聚焦35岁后改行应选择积累型路径而非仅换环境，与赋能理念兼容。提供了方向性洞察（如复利效应、专业壁垒），但机制解释和适用边界（如具体行业、技能类型、如何验证‘越做越值钱’）展开有限，深度有待加强。"},{name:"开场钩子与口播感",score:26,max:30,comment:"开场精准喊中35岁人群对改行的核心焦虑（工资、稳定），痛点明确。口语利落，节奏感强，保持了持续的吸引力。但表达张力更多体现在对比和结论陈述，在信息推进和场景展开的鲜明度上可进一步提升。"},{name:"逻辑结构与说服力",score:20,max:25,comment:"结构清楚，从问题现象、心理分析到解决方案递进清晰。提出了从消耗型到积累型路径的核心转变，并给出了三个自问问题作为可执行路径。但动作设计、验证反馈或更细致的场景论证（如如何具体识别积累型方向、初期过渡步骤）可进一步深化以增强说服密度。"},{name:"老师口吻与视角",score:12,max:15,comment:"口吻自然、成熟、克制，以资深管理者视角提供建议，没有攻击或冒犯。引导观众思考新的选择（积累 vs. 消耗），具有一定的启发感。但赋能层次和温和引导的深度（如更多展开‘看见新的理解空间’而非直接给出结论）可进一步加强。"},{name:"中英表达准确度",score:9,max:10,comment:"表达纯净，语义清晰，中英意译无障碍。未发现错别字或明显语病。文中使用了‘改行’等现代易懂词，属于绿色放行范围，不构成表达负担。整体流畅度高，仅有个别句子稍长，但不影响理解。"}],edits:["原文：‘有些工作看起来很稳定，但做10年能力几乎没有增长。’ → 可微调为：‘有些岗位看似稳定，但若十年间技能与认知没有实质性提升，其长期风险反而更高。’以增强对比与具体性。","原文：‘真正有效的改行，是从消耗型路径，走向积累型路径。’ → 可补充一个简短场景例证：‘例如，从重复性的行政岗转向需要持续解决复杂问题的技术顾问角色，后者每完成一个项目都在深化你的专业网络与解决方案库。’"]},wi={title:"管理团队，先分清冲突",instruction:"仅把最后一句行动建议改得更具体：让管理者下次冲突发生时，先判断是目标、分工还是人际问题，再选择处理方式。保留其余段落、标题和本人向观众说话的视角，不新增案例或尾帧。",original:"用错方法，团队只会表面服从，地下对抗。别急着当和事佬，先判断，再处理。",updated:"用错方法，团队只会表面服从，地下对抗。下次冲突发生时，先别急着当和事佬，先判断这是目标问题、分工问题，还是人际问题，再选择对应的处理方式。",change:"只把结尾行动建议改得更具体，明确要求管理者先判断冲突属于目标、分工还是人际问题，再选择对应处理方式；其余内容、标题和视角均保留。"},ea=[{id:"02-A-S2",score:65,reason:"标题照搬原题",original:{title:"真正厉害的管理者，从不压制有棱角的人",copy:"想留住敢说话的人，又怕团队乱套？真正厉害的管理者，不是把所有人的棱角磨平，也不是放任“刺头”随意冲撞，而是既给异议空间，又守住协作边界。"},revision:{title:"下属拍桌子，先别急着收服他",copy:"新品立项会上，你的骨干突然拍桌子：“这功能硬上，客户一定骂！”你脸一热，想当场把他压下去。先停住。你要分清，他到底是在闹情绪，还是看见了你没看见的坑。"}},{id:"03-A-S4",score:65,reason:"专业术语(中正开放觉察连接抱持)、空泛假设起手",original:{title:"项目出事时，最见一个人的层级",copy:"假设一个核心项目出了纰漏。"},revision:{title:"核心供应商断供，老板先稳住谁",copy:"假设两家制造企业，同一天晚上接到核心供应商断供通知。"}},{id:"09-B-S1",score:60,reason:"抽象词串烧",original:{title:"赚大钱的人，都在守这八项基本功",copy:"如果你以为赚大钱靠的是胆子大、风口快，那很可能忙了很多年，还在原地打转。"},revision:{title:"营收翻倍账上更紧？别被规模骗了",copy:"你盯着直播大屏，GMV一路冲，团队鼓掌；下播财务把退货、坑位费、主播佣金和账期一算，这一场又在亏钱。"}},{id:"01-A-S2",score:65,reason:"专业术语(卓越元素解码)",original:{title:"提拔前，先验这三处，比听承诺更靠谱",copy:"提拔一个人，别只听他话说得多漂亮。你真正要看的，是他在没人补位、利益受损、项目出错时，到底怎么做。"},revision:{title:"别靠敬酒选干部，提拔前过三关",copy:"季度晋升评审会上，候选人把胸脯拍得很响，敬酒时句句表忠心。你当场觉得稳了，半年后却发现他抢下属大单、瞒供应商返点，团队骨干挨个离职。"}},{id:"06-A-S2",score:60,reason:"专业术语(三个位置)",original:{title:"想成为老板的左膀右臂，先闯过这四道关",copy:"想成为老板的左膀右臂，别急着表忠心，先学会在三个位置上看同一件事。"},revision:{title:"想当二把手，光加班不够，先闯这三关",copy:"老板海外参展前一晚，大客户突然压价：“再降八个点，不然换供应商。”你如果只在群里回一句“收到，我再去谈”，这还不叫左膀右臂，顶多算个高级传声筒。"}},{id:"08-A-S1",score:65,reason:"专业术语(神经逻辑层次)",original:{title:"执行力差，先别只骂态度",copy:"别再把执行差，都骂成态度问题。"},revision:{title:"季度目标会后，别只等一句收到",copy:"季度目标会一散，干部群里只剩一句“收到”。"}},{id:"04-B-S4",score:65,reason:"空泛假设起手",original:{title:"合伙能走下去，往往是先谈规则，再讲感情",copy:"假设两个好朋友，各自和人合伙开店。"},revision:{title:"合伙人吵架，最怕当着团队拆台",copy:"假设两家做跨境家居的贸易公司，都卡在旺季备货：海外大客户催交期，柜价每天波动，多备三柜压现金流，少备两柜可能断货。"}},{id:"05-B-S4",score:65,reason:"空泛假设起手",original:{title:"把七份周报停掉后，项目反而提前交付",copy:"假设有个主管，以前要求团队交七份周报：今天做了什么、明天做什么、风险谁负责、每一步先找谁确认。他以为这样能控风险，结果大家忙着补表、改格式，真问题反而没人敢说。"},revision:{title:"旺季爆单，盯考勤的团队先输了",copy:"假设两家同规模跨境消费品牌，同赶旺季大促。"}},{id:"09-A-S1",score:60,reason:"专业术语(梦想家/实干家/批评家)",original:{title:"赚大钱，先过这八道现实考题",copy:"你赚不到大钱，往往不是不够努力， 而是把“我觉得好”，当成了客户愿意买。"},revision:{title:"三个新项目都舍不得放？先算透这一单",copy:"你同时盯三个新项目，方案改到半夜，哪个都像下一条增长曲线。"}},{id:"02-A-S4",score:60,reason:"外国寓言(书里有位成功企业家)",original:{title:"能容下棱角，才配带好团队",copy:"书里有位成功企业家，曾把孩子的不同意见，全看成叛逆对抗。"},revision:{title:"被副总当众质疑后，两个老板的分水岭",copy:"你试想，两家制造企业开年度大客户报价会。销售副总当众说：“这个价格再降两个点，毛利扛不住，交付还会埋雷。”"}},{id:"03-A-S1",score:60,reason:"专业术语(CRASH/COACH)",original:{title:"别再硬扛了，那不是承载",copy:"升管理后，天天救火，什么事都自己兜，还越来越忍不住发脾气？"},revision:{title:"凌晨两点等你拍板，慌也得先站稳",copy:"凌晨两点，会议室灯还亮着。海外大客户临时砍单，销售总监盯着你，供应链负责人在等复工指令，几位副总都等你拍板。"}},{id:"02-B-S2",score:65,reason:"标题照搬原题",original:{title:"真正厉害的管理者，从不压制有棱角的人",copy:"想留住敢说真话的员工，又怕他不守规矩，带坏团队风气？"},revision:{title:"会上总唱反调的刺头，先别急着磨平",copy:"你团队里有没有这种人：说话冲、脾气硬，开会当众顶你，业绩还偏偏很硬。压他吧，怕骨干寒心走人；由着他吧，又怕搅乱整个团队的风气。"}},{id:"03-B-S4",score:65,reason:"空泛假设起手",original:{title:"职位越高，越要能稳住局面",copy:"假设两个主管，同时遇到项目延期。"},revision:{title:"大客户砍半订单，才见老板的承载",copy:"假设两家做工业零部件的公司，同时接到核心采购商通知：下半年订单砍掉一半。"}},{id:"04-A-S4",score:60,reason:"专业术语(小我位置)、空泛假设起手",original:{title:"合伙走到最后，靠的不是义气",copy:"假设两个合伙人，突然接到一个大亏单。"},revision:{title:"旺季断货时，最见合伙人成色",copy:"假设两家制造企业，都在旺季碰上核心供应商断货，大客户交期眼看要延误。"}},{id:"05-A-S4",score:60,reason:"专业术语(愿意归属的场域)、外国寓言(无条件之鱼/海豚)",original:{title:"真正养出主动性的团队，靠的不是盯人",copy:"你看过海豚学创新吗？"},revision:{title:"大促原料断了，差距藏在审批里",copy:"大促前一周，核心原料突然延误。你试想两家规模相近的消费品牌公司。"}},{id:"02-B-S4",score:65,reason:"空泛假设起手",original:{title:"真正厉害的管理者，都容得下有棱角的人",copy:"假设一家公司有两个主管。"},revision:{title:"大客户谈判桌上，老板别急着压下反对声",copy:"假设两家跨境贸易公司，都在谈一笔三千万的海外年度大单。客户要求四十五天交货，供应链负责人当场提醒：“这个交期赶上旺季舱位，硬接大概率赔违约金。”"}},{id:"06-A-S4",score:65,reason:"外国寓言(六个石匠/敲石头)",original:{title:"同样是敲石头，差别在哪里？",copy:"有个六个石匠的故事：同样在敲石头，有人说自己只是在打发时间，有人说在敲石头、练手艺，有人说在养家，也有人说，自己正在建造一座大教堂。"},revision:{title:"同样是总监，老板凭啥带他见董事？",copy:"假设一家年营收数亿的公司，核心副总突然离职。一个销售总监只把待办清单发群里：A客户谁跟，报价谁审，周会谁主持。他天天加班盯执行，团队却遇事就问：“这个你定了吗？”"}},{id:"06-B-S1",score:65,reason:"画面/痛点偏弱",original:{title:"天天加班还不被认可？先别只顾接任务",copy:"为什么你天天加班，老板还说你不够得力？"},revision:{title:"老板说“这事你定”，你别先问怎么办",copy:"老板一句“这事你定”，你连问三个“怎么办”，基本就出局了。"}},{id:"08-A-S2",score:65,reason:"专业术语(元层/宏层)",original:{title:"团队执行卡壳，先别催人，按这三层排查",copy:"团队一卡壳，你就催“执行力”？先停一下。"},revision:{title:"别再催进度了，三问让干部自己担当",copy:"你在管理会上追问进度，干部低头记；转身延期，他又说一句“我尽力了”。你越催，他越等；你把办法讲完，他就只负责点头。执行态度不能靠喊，要落在三个关口。"}},{id:"08-A-S4",score:60,reason:"空泛假设起手",original:{title:"同样一件事，为什么有人只交差，有人主动补位？",copy:"假设你安排同一场客户拜访。"},revision:{title:"丢单后的第一反应，藏着提拔人选",copy:"假设一家年营收几亿的制造企业，合作五年的大客户突然没续约。两个销售总监回到会议室，反应完全两样。"}},{id:"09-A-S2",score:60,reason:"专业术语(梦想家/实干家/批评家)",original:{title:"别把经营原理贴墙上：三步跑通八件事",copy:"别再把经营原理贴墙上了。三拍，把想法跑成现金流。"},revision:{title:"团队喊增长，老板先算清这三笔账",copy:"团队天天喊增长，你连先验证哪件事都说不清？"}},{id:"09-A-S4",score:60,reason:"专业术语(梦想家/实干家/批评家)、抽象词串烧",original:{title:"同样开一家店，为什么三年后差别这么大？",copy:"同样开一家店，为什么有人三年开出十店，有人三年后关门？"},revision:{title:"旺季备货：有人赚一年，有人压一仓",copy:"你试想两家同规模的跨境贸易公司，旺季前开复盘会。"}},{id:"09-B-S4",score:65,reason:"抽象词串烧、空泛假设起手",original:{title:"小老板翻身，先看懂这八个细节",copy:"假设街边有一家小吃店，客人越来越少。老板天天站在门口抱怨：“地段不差，为什么就是没人流量？”"},revision:{title:"旺季备货，开会第一问见水平",copy:"假设两家做跨境家居的公司，同时盯上旺季。"}},{id:"10-A-S1",score:65,reason:"专业术语(学习层次)",original:{title:"你以为的赚钱，可能只是在按份出售自己",copy:"你每天忙到十点，账户却只奖励你的辛苦钱？"},revision:{title:"年销两亿，老板还在亲自陪标？",copy:"你早上飞外地陪标，下午跟供应商砍价，晚上三个大区经理还排着队等你拍板。"}},{id:"10-A-S4",score:65,reason:"外国寓言(沃尔特·迪士尼)",original:{title:"真正会赚钱的人，早就不只是埋头干活了",copy:"沃尔特·迪士尼真正厉害的，或许不是比动画师更会画画。"},revision:{title:"旺季天天催工厂的老板，可能在亏钱",copy:"假设两家消费品牌，同时赶旺季备货。"}},{id:"10-B-S1",score:60,reason:"抽象词串烧",original:{title:"别误解“不干活”：普通人想躺赚，高手在设计收入",copy:"你以为赚钱的第一性原理，是不干活？"},revision:{title:"老板天天替销售讲单，毛利迟早被吃掉",copy:"你刚开完早会，又抱着电脑冲进会议室，替销售总监给客户讲POC。"}}],ex={S1:"单点短稿",S2:"三招拆解",S4:"故事切片"},nx=Object.entries(Pg).filter(([r])=>ea.some(u=>u.id.startsWith(r+"-")));function lx(r){const[,u,f]=r.id.split("-");return"模式 "+u+" · "+ex[f]}function ax({sample:r,select:u,loaded:f,setLoaded:d,score:g,photo:m}){const T=r.id.slice(0,2),H=ea.filter(_=>_.id.startsWith(T+"-"));function O(_){u(ea.find(z=>z.id.startsWith(_+"-"))),d(!1)}return s.jsxs("div",{className:"ip-desk",children:[s.jsxs("section",{className:"ip-form",children:[s.jsx("h4",{children:"为抖音准备口播"}),s.jsx("div",{className:"ip-fields",children:s.jsxs("label",{children:["文案主题",s.jsx("select",{"aria-label":"文案主题",value:T,onChange:_=>O(_.target.value),children:nx.map(([_,z])=>s.jsx("option",{value:_,children:z},_))})]})}),s.jsxs("dl",{className:"ip-settings",children:[s.jsxs("div",{children:[s.jsx("dt",{children:"视频类型"}),s.jsx("dd",{children:"流量视频 · 120 秒以内"})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"生成方式"}),s.jsx("dd",{children:"根据主题创作"})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"取材范围"}),s.jsx("dd",{children:"迪尔茨知识库与短口播范例"})]})]}),s.jsxs("button",{className:"ip-primary",onClick:()=>d(!0),children:[s.jsx(sc,{size:16}),"回放生成"]}),s.jsx("p",{className:"ip-muted",children:"回放 26 组留档样稿，涉及首批 10 个话题中的 9 个。"})]}),f?s.jsxs("section",{className:"ip-paper","aria-label":"口播生成结果",children:[s.jsxs("div",{className:"ip-between",children:[s.jsx("b",{children:"口播开场"}),s.jsx("span",{className:"ip-meta",children:"V3.2.2 · 自检通过"})]}),s.jsx("div",{className:"ip-pills",role:"group","aria-label":"选稿",children:H.map(_=>s.jsx("button",{"aria-pressed":_===r,onClick:()=>u(_),children:lx(_)},_.id))}),s.jsx("h4",{children:r.original.title}),s.jsx("p",{children:r.original.copy}),s.jsx("div",{className:"ip-actions",children:s.jsxs("button",{className:"ip-primary",onClick:g,children:["送入评分",s.jsx(jl,{size:15})]})})]}):s.jsxs("section",{className:"ip-paper ip-brief",children:[s.jsx("h4",{children:"从实际工作台开始"}),m,s.jsx("p",{className:"ip-muted",children:"运营按主题起稿，选中一版后送去评分。点图可查看带操作标注的原型。"})]})]})}function tx(){return s.jsxs("section",{className:"ip-proof","aria-label":"Dify 评分结果",children:[s.jsxs("div",{className:"ip-summary",children:[s.jsxs("div",{className:"ip-grade",children:[s.jsx("strong",{children:bt.score}),s.jsx("span",{children:" / 100"}),s.jsx("small",{children:bt.grade})]}),s.jsxs("div",{children:[s.jsx("p",{className:"ip-meta",children:"V1.1 · 模式 B · 独立验收样例"}),s.jsx("h4",{children:bt.title}),s.jsx("p",{children:bt.excerpt})]})]}),bt.criteria.map(({name:r,score:u,max:f,comment:d})=>s.jsxs("details",{children:[s.jsxs("summary",{children:[s.jsx("b",{children:r}),s.jsxs("span",{children:[u," / ",f]})]}),s.jsx("p",{children:d})]},r)),s.jsxs("details",{children:[s.jsx("summary",{children:s.jsx("b",{children:"可执行的修改建议"})}),s.jsx("ul",{children:bt.edits.map(r=>s.jsx("li",{children:r},r))})]})]})}function ix({sample:r,view:u,setView:f,compare:d,revise:g}){return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"ip-pills",role:"group","aria-label":"评分记录",children:[s.jsx("button",{"aria-pressed":u==="human",onClick:()=>f("human"),children:"人工复核"}),s.jsx("button",{"aria-pressed":u==="workflow",onClick:()=>f("workflow"),children:"Dify 评分实录"})]}),u==="workflow"?s.jsx(tx,{}):s.jsx("section",{className:"ip-proof","aria-label":"人工复核记录",children:s.jsxs("div",{className:"ip-summary",children:[s.jsxs("div",{className:"ip-grade",children:[s.jsx("strong",{children:r.score}),s.jsx("span",{children:" / 100"}),s.jsx("small",{children:"低于 70 分"})]}),s.jsxs("div",{children:[s.jsx("p",{className:"ip-meta",children:"V3.2.2 原稿 · 人工评分"}),s.jsx("h4",{children:r.original.title}),s.jsx("p",{children:r.original.copy}),s.jsx("b",{children:"复核发现"}),s.jsx("p",{children:r.reason})]})]})}),s.jsxs("div",{className:"ip-actions",children:[u==="human"&&s.jsxs("button",{className:"ip-primary",onClick:d,children:["看同题改稿",s.jsx(jl,{size:15})]}),s.jsx("button",{className:"ip-secondary",onClick:g,children:"查看极速改稿实录"})]})]})}function sx({sample:r,revise:u}){return s.jsxs("section",{"aria-label":"同题改稿对照",children:[s.jsxs("div",{className:"ip-pair",children:[s.jsxs("article",{className:"ip-paper",children:[s.jsxs("p",{className:"ip-meta",children:["V3.2.2 · 原稿 · 人工 ",r.score," 分"]}),s.jsx("h4",{children:r.original.title}),s.jsx("p",{children:r.original.copy})]}),s.jsxs("article",{className:"ip-paper",children:[s.jsx("p",{className:"ip-meta",children:"V3.4.2 · 同题重跑"}),s.jsx("h4",{children:r.revision.title}),s.jsx("p",{children:r.revision.copy}),s.jsx("b",{className:"ip-meta",children:"待人工复评"})]})]}),s.jsxs("p",{className:"ip-muted",children:["原稿问题为",r.reason,"。两版均节选标题与开场。"]}),s.jsx("div",{className:"ip-actions",children:s.jsx("button",{className:"ip-secondary",onClick:u,children:"查看极速改稿实录"})})]})}function cx(){const[r,u]=M.useState(!1);return s.jsxs("section",{className:"ip-proof",children:[s.jsx("h4",{children:wi.title}),s.jsx("p",{className:"ip-muted",children:"这份独立验收记录检验一次只改结尾的指令。回放后可核对原文、改后结尾和修改摘要。"}),s.jsx("div",{className:"ip-fields",children:s.jsxs("label",{children:["修改指令",s.jsx("textarea",{"aria-label":"修改指令",rows:3,value:wi.instruction,readOnly:!0})]})}),s.jsxs("div",{className:"ip-pair",children:[s.jsxs("div",{className:"ip-paper",children:[s.jsx("b",{children:"原稿结尾"}),s.jsx("p",{children:wi.original})]}),r&&s.jsxs("div",{className:"ip-paper","aria-label":"极速改稿结果",children:[s.jsx("b",{children:"改后结尾"}),s.jsx("p",{children:wi.updated}),s.jsx("b",{children:"修改摘要"}),s.jsx("p",{children:wi.change})]})]}),s.jsx("div",{className:"ip-actions",children:r?s.jsxs("button",{className:"ip-secondary",onClick:()=>u(!1),children:[s.jsx(Ti,{size:15}),"恢复原稿"]}):s.jsxs("button",{className:"ip-primary",onClick:()=>u(!0),children:[s.jsx(sc,{size:15}),"回放极速改稿"]})})]})}function rx({letter:r,draft:u,picked:f,onVote:d,result:g}){const m=M.useId();return s.jsxs("button",{className:"ip-draft",type:"button","aria-label":`选 ${r} 稿`,"aria-describedby":m,"aria-pressed":f,disabled:!!g,onClick:d,children:[s.jsxs("span",{className:"ip-draft-top",children:[s.jsx("b",{children:r}),s.jsx("span",{children:g}),f&&s.jsx(id,{size:20,"aria-hidden":!0}),!g&&s.jsx(Tt,{size:20,"aria-hidden":!0})]}),s.jsxs("span",{className:"ip-draft-content",id:m,children:[s.jsx("strong",{children:u.title}),s.jsx("span",{children:u.copy})]})]})}function ox({sample:r}){const[u]=M.useState(()=>Math.random()<.5),[f,d]=M.useState("");return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"ip-pair",children:["A","B"].map(g=>{const m=g==="A"===u,T=m?`原稿 · 人工 ${r.score} 分`:"改稿 · 待人工复评";return s.jsx(rx,{letter:g,draft:m?r.original:r.revision,picked:f===g,result:f&&T,onVote:()=>d(g)},g)})}),s.jsx("div",{className:"ip-result",role:"status",children:f?s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"ip-between",children:[s.jsxs("strong",{children:["你选了 ",f," 稿"]}),s.jsx("span",{className:"ip-meta",children:r.id})]}),s.jsxs("p",{children:["原稿问题为",r.reason,"。",ux[r.id]]}),s.jsx("small",{children:"V3.2.2 原稿与 V3.4.2 改稿均通过程序自检。人工评分针对原稿全文。"})]}):s.jsx("small",{children:"点击一版标题和开场白，揭晓原稿问题与修改依据。"})})]})}function dx(){const[r,u]=M.useState(0),f=ea[r];return s.jsxs("section",{"aria-label":"同题盲选",children:[s.jsxs("div",{className:"ip-between ip-heading",children:[s.jsx("h4",{children:"哪一版让你想继续看？"}),s.jsxs("button",{className:"ip-next",type:"button",onClick:()=>u((r+1)%ea.length),children:[s.jsx(w2,{size:14,"aria-hidden":!0})," 换一组"]})]}),s.jsxs("div",{className:"ip-context",children:["迪尔茨 · 同题改稿 ",s.jsxs("span",{className:"ip-meta",children:[r+1," / ",ea.length]})]}),s.jsx(ox,{sample:f},f.id)]})}const ux={"01-A-S2":"把“正直”放进晋升评审会，用一次错误提拔的代价引出判断标准。","02-A-S2":"把管理原则放到新品立项会上，用下属拍桌子时的那句反对意见开场。","02-A-S4":"把亲子故事换成报价会，副总的一句质疑同时牵出毛利和交付风险。","02-B-S2":"把抽象的“有棱角”写成会当众顶撞、业绩却很硬的团队骨干。","02-B-S4":"给选择加上订单金额和交付期限，让供应链同事说出反对的理由。","03-A-S1":"提供具体时间和突发订单变化，让观众先看到谁在等老板拍板。","03-A-S4":"把项目出错细化为供应商断供，两家公司在同一时间遇到同一个难题。","03-B-S4":"给经营压力补上幅度和期限，把“承载”落到下半年砍单一半的处境里。","04-A-S4":"用旺季断货和交期压力，说明合伙人面临的共同选择。","04-B-S4":"把冲突放进备货会，明确库存与现金流的取舍。","05-A-S4":"把动物寓言换成大促前一周的原料延误，让审批速度成为故事线索。","05-B-S4":"把周报问题放进旺季大促，追问管理动作怎样影响交货。","06-A-S2":"让大客户当场提出降价要求，具体展示副手如何接手谈判。","06-A-S4":"把石匠故事换成核心副总离职，让观众看到岗位交接的风险。","06-B-S1":"用老板与下属的一问一答，点出被授权之后的第一反应。","08-A-S1":"用目标会后群里的一句“收到”，呈现执行落差。","08-A-S2":"把催进度和项目延期并置，呈现管理者与下属如何相互等待。","08-A-S4":"把客户拜访换成老客户突然停止续约，给两个总监同一场考验。","09-A-S1":"用三个项目争夺资源的困境，引出如何判断优先级。","09-A-S2":"用“先验证哪件事”的追问，引导管理者把增长目标落到行动。","09-A-S4":"让两家同等规模的公司面对同一备货决策，比较判断依据。","09-B-S1":"把直播间的成交额和财务账单放在一起，让观众看到利润差在哪。","09-B-S4":"把开会时的第一个问题具体化，联系跨境家居企业的旺季备货。","10-A-S1":"把“忙”换成陪标、砍价、逐一拍板的日程。","10-A-S4":"让两家消费品牌同时备货，用经营结果观察老板如何分配时间。","10-B-S1":"用老板亲自替销售总监讲方案的动作，带出分工问题。"},Wo=[{code:"S1",title:"单点短稿",count:106,note:"开头直接点名观众和痛点，正文只讲一个判断，最后给一句能记住或马上能用的话。"},{code:"S2",title:"三招拆解",count:36,note:"先指出团队常用办法为什么失效，再按三步解释做法。每一步给出一个具体场景或可以说出口的话。"},{code:"S3",title:"体系长稿",count:28,note:"由经营或成长问题切入，逐层解释模型，用完整案例说明怎样运用，最后落到行动或课程承接。"},{code:"S4",title:"故事切片",count:2,note:"从原声故事的冲突切入，让具体情境带出一个发现，再用老师的判断为故事收束。"}];function fx(){const[r,u]=M.useState(Wo[0]),f=Wo.reduce((d,g)=>d+g.count,0);return s.jsxs("section",{className:"ip-proof","aria-label":"172 篇历史运营稿分类",children:[s.jsx("h4",{children:"172 篇历史运营稿里的四种写法"}),s.jsx("p",{children:"先从高赞稿拆开场、正文和收束，再把历史运营稿按结构校准。生成时，运营可指定一种结构，也可以让同一主题试出多种写法。"}),s.jsx("div",{className:"ip-patterns",role:"group","aria-label":"按篇章结构查看",children:Wo.map(d=>s.jsxs("button",{"aria-label":d.code+" "+d.title,"aria-pressed":r===d,onClick:()=>u(d),children:[s.jsxs("span",{children:[d.code," · ",d.title]}),s.jsxs("b",{children:[d.count," 篇"]}),s.jsx("progress",{"aria-hidden":"true",value:d.count,max:f})]},d.code))}),s.jsx("p",{className:"ip-notice","aria-live":"polite",children:r.note})]})}function px({open:r}){const[u,f]=M.useState(""),d=u.trim().toLowerCase(),g=ea.filter(m=>[m.id,m.original.title,m.revision.title,m.reason].join(" ").toLowerCase().includes(d));return s.jsxs("section",{className:"ip-proof",children:[s.jsxs("div",{className:"ip-between",children:[s.jsx("h4",{children:"留档的同题改稿"}),s.jsxs("span",{className:"ip-meta",children:[g.length," 组"]})]}),s.jsx("div",{className:"ip-fields",children:s.jsxs("label",{children:["按标题、问题或编号筛选",s.jsx("input",{type:"search",value:u,placeholder:"例如 标题 / 02-A-S2",onChange:m=>f(m.target.value)})]})}),s.jsxs("div",{className:"ip-saved","aria-label":"改稿记录",children:[g.map(m=>s.jsxs("button",{onClick:()=>r(m),children:[s.jsxs("span",{children:[s.jsx("b",{children:m.revision.title}),s.jsxs("small",{children:[m.id," · 原稿人工 ",m.score," 分"]})]}),s.jsx(Tt,{size:17,"aria-hidden":"true"})]},m.id)),!g.length&&s.jsx("p",{role:"status",children:"没有匹配的记录，试试其他标题或编号。"})]})]})}function vx({open:r}){const[u,f]=M.useState(0);return s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"ip-pills",role:"group","aria-label":"稿库内容",children:["改稿记录","历史稿结构","改稿盲选"].map((d,g)=>s.jsx("button",{"aria-pressed":u===g,onClick:()=>f(g),children:d},d))}),u===0&&s.jsx(px,{open:r}),u===1&&s.jsx(fx,{}),u===2&&s.jsx(dx,{})]})}const n0={meeting:{title:"先跟后带",cues:[{time:"00:00:00,000 --> 00:00:02,800",zh:"先听听，他卡在哪里。",en:"First, listen to what's holding them back."},{time:"00:00:02,800 --> 00:00:05,600",zh:"再一起找到可行的第一步。",en:"Then find a first step you can take together."}]},conversation:{title:"深度聊天让感情走到最后",cues:[{time:"00:00:00,000 --> 00:00:02,520",zh:"真正能走到最后的感情",en:"relationships that truly go the distance"},{time:"00:00:02,520 --> 00:00:05,190",zh:"都离不开深度聊天",en:"all depend on deep conversation"}]},open:{title:"敞开自己把爱给出去",cues:[{time:"00:00:00,000 --> 00:00:01,320",zh:"最安全的活法",en:"the safest way to live"},{time:"00:00:01,320 --> 00:00:03,600",zh:"就是向世界全然地敞开自己",en:"is to open yourself fully to the world"}]}};function mx(r){const f="\uFEFF"+["en","zh"].flatMap((d,g)=>r.map((m,T)=>[g*r.length+T+1,m.time,m[d].trim()].join(`\r
`))).join(`\r
\r
`)+`\r
`;return"data:application/x-subrip;charset=utf-8,"+encodeURIComponent(f)}function hx({cue:r,index:u,onEdit:f}){const d=Array.from(r.zh).length,g=Array.from(r.en).length;return s.jsxs("div",{children:[s.jsxs("div",{className:"ip-between",children:[s.jsx("span",{className:"ip-meta",children:r.time.replace(" --> "," – ")}),s.jsxs("span",{className:"ip-muted",children:["中 ",d,"/16 · 英 ",g,"/42"]})]}),s.jsx("textarea",{"aria-label":`第 ${u+1} 条中文字幕`,lang:"zh",rows:2,maxLength:80,value:r.zh,onChange:m=>f("zh",m.target.value)}),s.jsx("textarea",{"aria-label":`第 ${u+1} 条英文字幕`,lang:"en",rows:2,maxLength:140,value:r.en,onChange:m=>f("en",m.target.value)}),d>16&&s.jsx("p",{className:"ip-notice",children:"中文超过 16 个字符，竖屏可能换行。"}),g>42&&s.jsx("p",{className:"ip-notice",children:"英文超过 42 个字符，竖屏可能换行。"})]})}function gx({tracks:r}){const[u,f]=M.useState(r[0]),[d,g]=M.useState({}),m=n0[u],T=d[u]??m.cues,H=T.every(_=>_.zh.trim()&&_.en.trim());function O(_,z,w){const R=w.replace(/[\r\n\u2028\u2029]+/g," ").replace(/[\uD800-\uDFFF]/gu,"�"),ne=T.map((J,Te)=>Te===_?{...J,[z]:R}:J);g({...d,[u]:ne})}return s.jsxs("div",{className:"ip-subtitles",children:[s.jsx("p",{className:"ip-muted",children:"工作台用英文音视频和中英定稿，按原声逐句对齐。这里从人工审校开始，改好译文后下载文件，交给剪辑师导入剪映。"}),s.jsxs("div",{className:"ip-fields",children:[r.length===1?s.jsxs("strong",{children:["《",m.title,"》· 教程节选"]}):s.jsxs("label",{children:["字幕素材",s.jsx("select",{"aria-label":"字幕素材",value:u,onChange:_=>f(_.target.value),children:r.map(_=>s.jsx("option",{value:_,children:n0[_].title},_))})]}),s.jsx("span",{className:"ip-muted",children:"前两句节选 · 时间码已锁定"})]}),s.jsx("div",{className:"ip-cues",children:T.map((_,z)=>s.jsx(hx,{cue:_,index:z,onEdit:(w,R)=>O(z,w,R)},_.time))}),s.jsxs("div",{className:"ip-actions",children:[H?s.jsxs("a",{className:"ip-primary",href:mx(T),download:m.title+"-剪映双轨节选.srt",children:[s.jsx(sd,{size:16,"aria-hidden":!0})," 下载剪映双轨 SRT"]}):s.jsx("p",{role:"status",className:"ip-notice",children:"请补全每条字幕的中英文内容后再下载。"}),d[u]&&s.jsxs("button",{type:"button",onClick:()=>g({...d,[u]:null}),children:[s.jsx(Ti,{size:14,"aria-hidden":!0})," 恢复原文"]})]})]})}function xx({teacher:r}){return s.jsx(gx,{tracks:r==="吉利根"?["conversation","open"]:["meeting"]},r)}const Po=[{id:"generate",name:"文案生成",Icon:i0,shot:0},{id:"score",name:"文案评分",Icon:z2,shot:6},{id:"library",name:"成稿与范例",Icon:s0,shot:8},{id:"subtitles",name:"剪辑制作",Icon:Qh,shot:10}];function ed({index:r,inline:u=!1}){const[f,d]=M.useState(!1),g=r===0?"文案生成原型":Ni[r].title;return s.jsxs(s.Fragment,{children:[s.jsxs("button",{className:u?"ip-screenshot":"ip-text-button",type:"button",onClick:()=>d(!0),children:[u&&s.jsx("img",{src:ll(Ni[r].src),alt:g}),s.jsxs("span",{children:[s.jsx(p2,{size:15,"aria-hidden":"true"}),"查看原型截图"]})]}),f&&b0.createPortal(s.jsx(cc,{start:r,images:Ni,onClose:()=>d(!1)}),document.body)]})}function yx({go:r}){return s.jsxs("section",{className:"ip-proof ip-teacher",children:[s.jsx("h4",{children:"吉利根内容资料"}),s.jsx("p",{children:"我为吉利根空间整理了书籍、线上和线下课讲稿，以及运营团队积累的高赞文案。空间内使用自己的术语和表达规则。"}),s.jsxs("ul",{children:[s.jsx("li",{children:"核心理论与具身练习"}),s.jsx("li",{children:"原声故事和课程案例"}),s.jsx("li",{children:"中英术语和表达边界"})]}),s.jsx("div",{className:"ip-actions",children:s.jsxs("button",{className:"ip-primary",onClick:()=>r("subtitles"),children:["审校吉利根字幕",s.jsx(jl,{size:15})]})})]})}function bx({teacher:r,root:u}){const[f,d]=M.useState("generate"),[g,m]=M.useState(ea[0]),[T,H]=M.useState(!1),[O,_]=M.useState("human"),z=r==="迪尔茨",w=z?Po:[{id:"generate",name:"内容资料",Icon:s0},Po[3]],R=f==="compare"||f==="revision"?"score":f,ne=f==="revision"?4:Po.find(ze=>ze.id===R).shot;function J(ze){d(ze),u.current.focus({preventScroll:!0}),u.current.scrollIntoView({block:"start"})}function Te(){_("human"),J("score")}function fe(ze){m(ze),H(!1),_("human"),J("compare")}return s.jsxs(s.Fragment,{children:[s.jsx("nav",{className:"ip-tabs","aria-label":"工作台功能",children:w.map(({id:ze,name:$e,Icon:al})=>s.jsxs("button",{type:"button","aria-pressed":R===ze,onClick:()=>J(ze),children:[s.jsx(al,{size:16,"aria-hidden":"true"}),$e]},ze))}),s.jsxs("div",{className:"ip-body",children:[z&&f==="generate"&&s.jsx(ax,{sample:g,select:m,loaded:T,setLoaded:H,score:Te,photo:s.jsx(ed,{index:0,inline:!0})}),z&&f==="score"&&s.jsx(ix,{sample:g,view:O,setView:_,compare:()=>J("compare"),revise:()=>J("revision")}),z&&f==="compare"&&s.jsx(sx,{sample:g,revise:()=>J("revision")}),z&&f==="revision"&&s.jsx(cx,{}),z&&f==="library"&&s.jsx(vx,{open:fe}),s.jsx("div",{hidden:f!=="subtitles",children:s.jsx(xx,{teacher:r})}),!z&&f!=="subtitles"&&s.jsx(yx,{go:J}),s.jsxs("div",{className:"ip-foot",children:[(f==="compare"||f==="revision")&&s.jsxs("button",{className:"ip-text-button",onClick:()=>J("score"),children:[s.jsx(Aa,{size:15}),"返回评分"]}),z&&!(f==="generate"&&!T)&&s.jsx(ed,{index:ne},ne),f==="subtitles"&&!z&&s.jsx(ed,{index:10})]})]})]})}function Sx(){const[r,u]=M.useState("迪尔茨"),f=M.useRef(null);return s.jsxs("section",{className:"ip-demo","data-teacher":r==="迪尔茨"?"dilts":"gilligan","aria-label":"IP 运营工作台首页",ref:f,tabIndex:-1,children:[s.jsxs("header",{className:"ip-bar",children:[s.jsxs("strong",{children:[s.jsx(ic,{size:18,"aria-hidden":"true"}),"IP 运营工作台"]}),s.jsx("div",{className:"ip-spaces",role:"group","aria-label":"运营空间",children:["迪尔茨","吉利根"].map(d=>s.jsx("button",{type:"button","aria-pressed":r===d,onClick:()=>u(d),children:d},d))}),s.jsx("span",{className:"ip-mode",children:"档案回放"})]}),s.jsx(bx,{teacher:r,root:f},r)]})}const jx=[{title:"文案生成",shot:1,purpose:"运营手上的材料有时只有一个选题，有时已经有提纲或参考稿。我做了创作、填充和优化三种入口，并在生成前按空间检索老师的知识和同类高赞稿。",input:"选题、提纲或参考稿，配合视频类型、内容模式和补充要求",output:"多个可选标题与中文口播稿，可选英文口播、术语对照，并保留参考样例"},{title:"极速改稿",shot:4,purpose:"编辑经常只想换一个开场或补一个具体动作。我把改稿做成独立调用，能沿用当前稿件，保留编辑指定的主题、结构和口吻。",input:"当前版本、明确的修改指令、视频类型和内容模式",output:"改后稿和修改摘要，回到当前稿件并保留修改记录"},{title:"文案评分",shot:6,purpose:"生成自检先过格式和规则。独立评分按当前空间的标准逐维找正文证据，运营也能粘贴已有文案单独体检。",input:"选中的正文或自带稿件、内容模式、当前空间启用的补充规则",output:"总分、五维得分、扣分依据、风险项和可执行的修改建议"},{title:"音画对齐与字幕",shot:10,purpose:"交给剪辑前，中文译稿和老师录出的英文需要逐句对齐。两队共用切句、跟读时间轴和人工审校界面。",input:"老师的英文音视频、中英文定稿，按需要吸附首句和帧边界",output:"带时间码和低置信度提示的预览、独立中英文轨及剪映双轨 SRT"}];function wx({show:r}){return s.jsxs("section",{className:"ip-flows","aria-label":"四条 Dify 工作流",children:[s.jsx("h3",{children:"四条 Dify 工作流如何接入工作台"}),s.jsx("div",{className:"ip-flow-grid",children:jx.map(u=>s.jsxs("article",{children:[s.jsx("h4",{children:u.title}),s.jsx("p",{children:u.purpose}),s.jsxs("dl",{children:[s.jsxs("div",{children:[s.jsx("dt",{children:"输入"}),s.jsx("dd",{children:u.input})]}),s.jsxs("div",{children:[s.jsx("dt",{children:"输出"}),s.jsx("dd",{children:u.output})]})]}),s.jsxs("button",{className:"link",type:"button",onClick:()=>r(u.shot),children:["查看操作截图 ",s.jsx(wt,{size:14,"aria-hidden":"true"})]})]},u.title))})]})}const Nx={game:$g,assessment:bg,ip:Sx};function Tx({project:r,openDemo:u,show:f}){const d=r.images.findIndex(g=>g.src===r.cover);return r.id==="game"?s.jsxs("button",{type:"button",onClick:u,className:"case-poster","aria-label":"展开游戏 UX 评审工作台",children:[s.jsx(Wg,{}),s.jsx("span",{className:"poster-open",children:s.jsx(Ea,{size:15,fill:"currentColor","aria-hidden":"true"})})]}):r.id==="ip"?s.jsxs("button",{type:"button",onClick:u,className:"case-poster","aria-label":"展开 IP 运营工作台",children:[s.jsx(x0,{}),s.jsx("span",{className:"poster-open",children:s.jsx(Ea,{size:15,fill:"currentColor","aria-hidden":"true"})})]}):s.jsxs("button",{type:"button",className:"case-poster",onClick:()=>f(Math.max(0,d)),"aria-label":"放大项目封面",children:[s.jsx(o0,{frames:r.frames}),s.jsx("span",{className:"poster-open",children:s.jsx(wt,{size:15,"aria-hidden":"true"})})]})}function Ex({project:r,show:u,openDemo:f}){const d=!r.featured;return s.jsxs(s.Fragment,{children:[s.jsxs("div",{className:"case-nav",children:[s.jsxs("a",{href:d?"#others":"#projects",className:"link",children:[s.jsx(Aa,{size:17}),d?"返回其他项目":"返回核心项目"]}),s.jsx("span",{children:d?"SIDE PROJECT · 业余探索":`CASE ${r.number} / 0${St.length}`})]}),s.jsxs("section",{className:"case-top",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"micro",children:[s.jsx("i",{}),r.status]}),s.jsx("h1",{children:r.title}),s.jsx("p",{children:r.hook}),s.jsxs("p",{className:"case-role",children:[s.jsx("strong",{children:"我负责"}),r.role]}),s.jsxs("div",{className:"actions",children:[s.jsxs("a",{className:"btn solid",href:"#"+r.id+"/story",children:["看关键决策 ",s.jsx(nd,{size:15,"aria-hidden":"true"})]}),s.jsxs("button",{type:"button",className:"demo-trigger",onClick:f,children:[s.jsx(Ea,{size:14,fill:"currentColor","aria-hidden":"true"}),"展开交互 Demo"]})]})]}),s.jsx(Tx,{project:r,openDemo:f,show:u})]}),s.jsxs("section",{className:"case-summary","aria-label":"项目一分钟速览",children:[s.jsxs("div",{children:[s.jsx("span",{children:"业务痛点 · BEFORE"}),s.jsx("p",{children:r.summary.pain})]}),s.jsxs("div",{children:[s.jsx("span",{children:"我的解法 · SOLUTION"}),s.jsx("p",{children:r.summary.solution})]}),s.jsxs("div",{children:[s.jsx("span",{children:"落地与验收 · AFTER"}),s.jsx("p",{children:r.summary.outcome})]})]}),s.jsx("div",{className:"facts",children:r.stats.map(([g,m])=>s.jsxs("div",{children:[s.jsx("strong",{children:g}),s.jsx("span",{children:m})]},m))}),s.jsx("p",{className:"scope",children:r.proof})]})}function Ax({project:r,showTutorial:u}){const f=r.id==="ip";return s.jsxs("section",{id:r.id+"/story",className:"case-section","aria-label":f?"IP 运营项目过程":"核心产品决策",children:[s.jsx(za,{label:"PRODUCT DECISIONS",children:r.question}),s.jsx("div",{className:"case-story",children:r.story.map(([d,g,m],T)=>s.jsxs("section",{children:[s.jsxs("div",{children:[s.jsxs("span",{children:["0",T+1]}),d]}),s.jsxs("div",{children:[s.jsx("h3",{children:g}),s.jsx("p",{children:m})]})]},d))}),f&&s.jsx(wx,{show:u}),s.jsxs("div",{className:"result",children:[s.jsx("strong",{children:"落地结果与交付"}),s.jsx("p",{children:r.result})]}),r.reflection&&s.jsxs("section",{className:"reflection","aria-label":"反思与学习",children:[s.jsxs("div",{className:"reflection-head",children:[s.jsx("span",{children:"REFLECTION & LEARNING"}),s.jsx("h3",{children:"复盘与反思：踩过的坑、学到的原则与下一步"})]}),s.jsxs("div",{className:"reflection-grid",children:[s.jsxs("div",{children:[s.jsx("strong",{children:"踩过的坑"}),s.jsx("p",{children:r.reflection.pitfall})]}),s.jsxs("div",{children:[s.jsx("strong",{children:"我学到了什么"}),s.jsx("p",{children:r.reflection.learned})]}),s.jsxs("div",{children:[s.jsx("strong",{children:"下一步改进"}),s.jsx("p",{children:r.reflection.next})]})]})]})]})}function zx({project:r,expanded:u,mounted:f,onToggle:d}){const g=Nx[r.id];return s.jsxs("section",{"aria-label":"动手体验",id:r.id+"/play",className:"case-section playground",children:[s.jsxs("div",{className:"playground-head",children:[s.jsx(za,{label:r.short+"  /  INTERACTIVE DEMO",children:r.demoTitle}),u&&s.jsxs("button",{type:"button",className:"collapse-btn",onClick:()=>d(!1),children:[s.jsx(Qp,{size:16,"aria-hidden":"true"}),"收起工作台"]})]}),u?s.jsx("p",{className:"body-text",children:r.demoIntro}):s.jsxs("div",{className:"demo-gate",children:[s.jsxs("div",{className:"demo-gate-copy",children:[s.jsx("p",{children:r.demoIntro}),s.jsx("span",{children:"默认收起以保持正文精简 · 本地演示，不写入业务系统"})]}),s.jsxs("button",{type:"button",className:"btn solid",onClick:()=>d(!0),children:[s.jsx(Ea,{size:15,fill:"currentColor","aria-hidden":"true"}),"展开交互工作台"]})]}),f&&s.jsx("div",{className:"case-demo",hidden:!u,children:s.jsx(g,{})}),u&&s.jsxs("div",{className:"demo-note",children:[s.jsx("span",{children:"本地演示 · 不写入业务系统"}),s.jsxs("button",{type:"button",className:"link",onClick:()=>d(!1),children:["收起交互工作台 ",s.jsx(Qp,{size:15,"aria-hidden":"true"})]})]})]})}function _x({project:r,show:u,showTutorial:f}){return s.jsxs("section",{"aria-label":"项目实录",id:r.id+"/archive",className:"case-section archive",children:[s.jsxs("div",{className:"archive-title",children:[s.jsx(za,{label:"PROJECT ARCHIVE",children:"关键界面与实录"}),r.id==="ip"&&s.jsxs("button",{type:"button",className:"link",onClick:()=>f(0),children:["查看 11 张跟练教程 ",s.jsx(wt,{size:15,"aria-hidden":"true"})]})]}),s.jsx("div",{className:"records",children:r.images.map(({title:d,src:g},m)=>s.jsxs("button",{type:"button","aria-label":d,onClick:()=>u(m),children:[s.jsx("span",{children:s.jsx("img",{src:ll(g),alt:d,loading:"lazy"})}),s.jsxs("strong",{children:[d,s.jsx(wt,{size:15,"aria-hidden":"true"})]})]},g))})]})}function Cx({project:r,route:u}){const f=u===r.id+"/play",[d,g]=M.useState(f),[m,T]=M.useState(f),[H,O]=M.useState(null),_=r.featured?St[(St.indexOf(r)+1)%St.length]:St[0],z=J=>O({tutorialIndex:J}),w=H?.tutorialIndex;M.useEffect(()=>{f&&(g(!0),T(!0))},[f]);function R(J){g(J),J&&T(!0)}function ne(){g(!0),T(!0);const J="#"+r.id+"/play";window.location.hash!==J?window.location.hash=r.id+"/play":document.getElementById(r.id+"/play")?.scrollIntoView({block:"start"})}return s.jsxs("main",{className:"case wrap case-"+r.id,id:r.id,children:[s.jsx(Ex,{project:r,show:O,openDemo:ne}),s.jsx(Ax,{project:r,showTutorial:z}),s.jsx(zx,{project:r,expanded:d,mounted:m,onToggle:R}),s.jsx(_x,{project:r,show:O,showTutorial:z}),s.jsxs("div",{className:"case-end",children:[s.jsxs("a",{href:r.featured?"#projects":"#others",className:"link",children:[s.jsx(Aa,{size:17}),r.featured?"返回核心项目":"返回其他项目"]}),s.jsxs("a",{href:"#"+_.id,children:[s.jsx("span",{children:r.featured?"下一个核心项目":"查看核心项目"}),_.title," ",s.jsx(Tt,{size:23})]})]}),H!==null&&s.jsx(cc,{start:w??H,images:w===void 0?r.images:Ni,onClose:()=>O(null)})]})}const l0=()=>window.location.hash.slice(1)||"home";function Ox(r){const u=document.getElementById(r);!u||r==="home"||!r.includes("/")&&rc.some(f=>f.id===r)?window.scrollTo(0,0):u.scrollIntoView({block:"start"})}function kx(){const[r,u]=M.useState(l0),f=rc.find(d=>d.id===r.split("/")[0]);return M.useLayoutEffect(()=>{const d=()=>u(l0());return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]),M.useLayoutEffect(()=>{document.title=f?f.title+" · Carrie":"Carrie · AI 产品经理作品集",Ox(r)},[r,f]),s.jsxs(s.Fragment,{children:[s.jsx(L2,{route:r,detail:!!f}),f?s.jsx(Cx,{project:f,route:r},f.id):s.jsx(Cg,{route:r}),s.jsx(B2,{})]})}kh.createRoot(document.getElementById("root")).render(s.jsx(kx,{}));
