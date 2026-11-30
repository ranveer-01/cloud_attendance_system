function _mergeNamespaces(n, m) {
  for (var i = 0; i < m.length; i++) {
    const e = m[i];
    if (typeof e !== 'string' && !Array.isArray(e)) { for (const k in e) {
      if (k !== 'default' && !(k in n)) {
        const d = Object.getOwnPropertyDescriptor(e, k);
        if (d) {
          Object.defineProperty(n, k, d.get ? d : {
            enumerable: true,
            get: () => e[k]
          });
        }
      }
    } }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: 'Module' }));
}

true&&(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) {
    return;
  }
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) {
    processPreload(link);
  }
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") {
        continue;
      }
      for (const node of mutation.addedNodes) {
        if (node.tagName === "LINK" && node.rel === "modulepreload")
          processPreload(node);
      }
    }
  }).observe(document, { childList: true, subtree: true });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials")
      fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep)
      return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
}());

function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

var jsxRuntime = {exports: {}};

var reactJsxRuntime_production_min = {};

var react = {exports: {}};

var react_production_min = {};

/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var l$1=Symbol.for("react.element"),n$1=Symbol.for("react.portal"),p$2=Symbol.for("react.fragment"),q$1=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),t=Symbol.for("react.provider"),u=Symbol.for("react.context"),v$1=Symbol.for("react.forward_ref"),w=Symbol.for("react.suspense"),x=Symbol.for("react.memo"),y$1=Symbol.for("react.lazy"),z$1=Symbol.iterator;function A$1(a){if(null===a||"object"!==typeof a)return null;a=z$1&&a[z$1]||a["@@iterator"];return "function"===typeof a?a:null}
var B$1={isMounted:function(){return  false},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C$1=Object.assign,D$1={};function E$1(a,b,e){this.props=a;this.context=b;this.refs=D$1;this.updater=e||B$1;}E$1.prototype.isReactComponent={};
E$1.prototype.setState=function(a,b){if("object"!==typeof a&&"function"!==typeof a&&null!=a)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,b,"setState");};E$1.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate");};function F(){}F.prototype=E$1.prototype;function G$1(a,b,e){this.props=a;this.context=b;this.refs=D$1;this.updater=e||B$1;}var H$1=G$1.prototype=new F;
H$1.constructor=G$1;C$1(H$1,E$1.prototype);H$1.isPureReactComponent=true;var I$1=Array.isArray,J=Object.prototype.hasOwnProperty,K$1={current:null},L$1={key:true,ref:true,__self:true,__source:true};
function M$1(a,b,e){var d,c={},k=null,h=null;if(null!=b)for(d in void 0!==b.ref&&(h=b.ref),void 0!==b.key&&(k=""+b.key),b)J.call(b,d)&&!L$1.hasOwnProperty(d)&&(c[d]=b[d]);var g=arguments.length-2;if(1===g)c.children=e;else if(1<g){for(var f=Array(g),m=0;m<g;m++)f[m]=arguments[m+2];c.children=f;}if(a&&a.defaultProps)for(d in g=a.defaultProps,g) void 0===c[d]&&(c[d]=g[d]);return {$$typeof:l$1,type:a,key:k,ref:h,props:c,_owner:K$1.current}}
function N$1(a,b){return {$$typeof:l$1,type:a.type,key:b,ref:a.ref,props:a.props,_owner:a._owner}}function O$1(a){return "object"===typeof a&&null!==a&&a.$$typeof===l$1}function escape(a){var b={"=":"=0",":":"=2"};return "$"+a.replace(/[=:]/g,function(a){return b[a]})}var P$1=/\/+/g;function Q$1(a,b){return "object"===typeof a&&null!==a&&null!=a.key?escape(""+a.key):b.toString(36)}
function R$1(a,b,e,d,c){var k=typeof a;if("undefined"===k||"boolean"===k)a=null;var h=false;if(null===a)h=true;else switch(k){case "string":case "number":h=true;break;case "object":switch(a.$$typeof){case l$1:case n$1:h=true;}}if(h)return h=a,c=c(h),a=""===d?"."+Q$1(h,0):d,I$1(c)?(e="",null!=a&&(e=a.replace(P$1,"$&/")+"/"),R$1(c,b,e,"",function(a){return a})):null!=c&&(O$1(c)&&(c=N$1(c,e+(!c.key||h&&h.key===c.key?"":(""+c.key).replace(P$1,"$&/")+"/")+a)),b.push(c)),1;h=0;d=""===d?".":d+":";if(I$1(a))for(var g=0;g<a.length;g++){k=
a[g];var f=d+Q$1(k,g);h+=R$1(k,b,e,f,c);}else if(f=A$1(a),"function"===typeof f)for(a=f.call(a),g=0;!(k=a.next()).done;)k=k.value,f=d+Q$1(k,g++),h+=R$1(k,b,e,f,c);else if("object"===k)throw b=String(a),Error("Objects are not valid as a React child (found: "+("[object Object]"===b?"object with keys {"+Object.keys(a).join(", ")+"}":b)+"). If you meant to render a collection of children, use an array instead.");return h}
function S$1(a,b,e){if(null==a)return a;var d=[],c=0;R$1(a,d,"","",function(a){return b.call(e,a,c++)});return d}function T$1(a){if(-1===a._status){var b=a._result;b=b();b.then(function(b){if(0===a._status||-1===a._status)a._status=1,a._result=b;},function(b){if(0===a._status||-1===a._status)a._status=2,a._result=b;});-1===a._status&&(a._status=0,a._result=b);}if(1===a._status)return a._result.default;throw a._result;}
var U$1={current:null},V$1={transition:null},W$1={ReactCurrentDispatcher:U$1,ReactCurrentBatchConfig:V$1,ReactCurrentOwner:K$1};function X$2(){throw Error("act(...) is not supported in production builds of React.");}
react_production_min.Children={map:S$1,forEach:function(a,b,e){S$1(a,function(){b.apply(this,arguments);},e);},count:function(a){var b=0;S$1(a,function(){b++;});return b},toArray:function(a){return S$1(a,function(a){return a})||[]},only:function(a){if(!O$1(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};react_production_min.Component=E$1;react_production_min.Fragment=p$2;react_production_min.Profiler=r;react_production_min.PureComponent=G$1;react_production_min.StrictMode=q$1;react_production_min.Suspense=w;
react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W$1;react_production_min.act=X$2;
react_production_min.cloneElement=function(a,b,e){if(null===a||void 0===a)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+a+".");var d=C$1({},a.props),c=a.key,k=a.ref,h=a._owner;if(null!=b){ void 0!==b.ref&&(k=b.ref,h=K$1.current);void 0!==b.key&&(c=""+b.key);if(a.type&&a.type.defaultProps)var g=a.type.defaultProps;for(f in b)J.call(b,f)&&!L$1.hasOwnProperty(f)&&(d[f]=void 0===b[f]&&void 0!==g?g[f]:b[f]);}var f=arguments.length-2;if(1===f)d.children=e;else if(1<f){g=Array(f);
for(var m=0;m<f;m++)g[m]=arguments[m+2];d.children=g;}return {$$typeof:l$1,type:a.type,key:c,ref:k,props:d,_owner:h}};react_production_min.createContext=function(a){a={$$typeof:u,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null};a.Provider={$$typeof:t,_context:a};return a.Consumer=a};react_production_min.createElement=M$1;react_production_min.createFactory=function(a){var b=M$1.bind(null,a);b.type=a;return b};react_production_min.createRef=function(){return {current:null}};
react_production_min.forwardRef=function(a){return {$$typeof:v$1,render:a}};react_production_min.isValidElement=O$1;react_production_min.lazy=function(a){return {$$typeof:y$1,_payload:{_status:-1,_result:a},_init:T$1}};react_production_min.memo=function(a,b){return {$$typeof:x,type:a,compare:void 0===b?null:b}};react_production_min.startTransition=function(a){var b=V$1.transition;V$1.transition={};try{a();}finally{V$1.transition=b;}};react_production_min.unstable_act=X$2;react_production_min.useCallback=function(a,b){return U$1.current.useCallback(a,b)};react_production_min.useContext=function(a){return U$1.current.useContext(a)};
react_production_min.useDebugValue=function(){};react_production_min.useDeferredValue=function(a){return U$1.current.useDeferredValue(a)};react_production_min.useEffect=function(a,b){return U$1.current.useEffect(a,b)};react_production_min.useId=function(){return U$1.current.useId()};react_production_min.useImperativeHandle=function(a,b,e){return U$1.current.useImperativeHandle(a,b,e)};react_production_min.useInsertionEffect=function(a,b){return U$1.current.useInsertionEffect(a,b)};react_production_min.useLayoutEffect=function(a,b){return U$1.current.useLayoutEffect(a,b)};
react_production_min.useMemo=function(a,b){return U$1.current.useMemo(a,b)};react_production_min.useReducer=function(a,b,e){return U$1.current.useReducer(a,b,e)};react_production_min.useRef=function(a){return U$1.current.useRef(a)};react_production_min.useState=function(a){return U$1.current.useState(a)};react_production_min.useSyncExternalStore=function(a,b,e){return U$1.current.useSyncExternalStore(a,b,e)};react_production_min.useTransition=function(){return U$1.current.useTransition()};react_production_min.version="18.3.1";

{
  react.exports = react_production_min;
}

var reactExports = react.exports;
const index = /*@__PURE__*/getDefaultExportFromCjs(reactExports);

const React = /*#__PURE__*/_mergeNamespaces({
  __proto__: null,
  default: index
}, [reactExports]);

/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var f=reactExports,k=Symbol.for("react.element"),l=Symbol.for("react.fragment"),m$1=Object.prototype.hasOwnProperty,n=f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,p$1={key:true,ref:true,__self:true,__source:true};
function q(c,a,g){var b,d={},e=null,h=null;void 0!==g&&(e=""+g);void 0!==a.key&&(e=""+a.key);void 0!==a.ref&&(h=a.ref);for(b in a)m$1.call(a,b)&&!p$1.hasOwnProperty(b)&&(d[b]=a[b]);if(c&&c.defaultProps)for(b in a=c.defaultProps,a) void 0===d[b]&&(d[b]=a[b]);return {$$typeof:k,type:c,key:e,ref:h,props:d,_owner:n.current}}reactJsxRuntime_production_min.Fragment=l;reactJsxRuntime_production_min.jsx=q;reactJsxRuntime_production_min.jsxs=q;

{
  jsxRuntime.exports = reactJsxRuntime_production_min;
}

var jsxRuntimeExports = jsxRuntime.exports;

var reactDom = {exports: {}};

var reactDom_production_min = {};

var scheduler = {exports: {}};

var scheduler_production_min = {};

/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

(function (exports$1) {
function f(a,b){var c=a.length;a.push(b);a:for(;0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break a}}function h(a){return 0===a.length?null:a[0]}function k(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;a:for(var d=0,e=a.length,w=e>>>1;d<w;){var m=2*(d+1)-1,C=a[m],n=m+1,x=a[n];if(0>g(C,c))n<e&&0>g(x,C)?(a[d]=x,a[n]=c,d=n):(a[d]=C,a[m]=c,d=m);else if(n<e&&0>g(x,c))a[d]=x,a[n]=c,d=n;else break a}}return b}
	function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if("object"===typeof performance&&"function"===typeof performance.now){var l=performance;exports$1.unstable_now=function(){return l.now()};}else {var p=Date,q=p.now();exports$1.unstable_now=function(){return p.now()-q};}var r=[],t=[],u=1,v=null,y=3,z=false,A=false,B=false,D="function"===typeof setTimeout?setTimeout:null,E="function"===typeof clearTimeout?clearTimeout:null,F="undefined"!==typeof setImmediate?setImmediate:null;
	"undefined"!==typeof navigator&&void 0!==navigator.scheduling&&void 0!==navigator.scheduling.isInputPending&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function G(a){for(var b=h(t);null!==b;){if(null===b.callback)k(t);else if(b.startTime<=a)k(t),b.sortIndex=b.expirationTime,f(r,b);else break;b=h(t);}}function H(a){B=false;G(a);if(!A)if(null!==h(r))A=true,I(J);else {var b=h(t);null!==b&&K(H,b.startTime-a);}}
	function J(a,b){A=false;B&&(B=false,E(L),L=-1);z=true;var c=y;try{G(b);for(v=h(r);null!==v&&(!(v.expirationTime>b)||a&&!M());){var d=v.callback;if("function"===typeof d){v.callback=null;y=v.priorityLevel;var e=d(v.expirationTime<=b);b=exports$1.unstable_now();"function"===typeof e?v.callback=e:v===h(r)&&k(r);G(b);}else k(r);v=h(r);}if(null!==v)var w=!0;else {var m=h(t);null!==m&&K(H,m.startTime-b);w=!1;}return w}finally{v=null,y=c,z=false;}}var N=false,O=null,L=-1,P=5,Q=-1;
	function M(){return exports$1.unstable_now()-Q<P?false:true}function R(){if(null!==O){var a=exports$1.unstable_now();Q=a;var b=true;try{b=O(!0,a);}finally{b?S():(N=false,O=null);}}else N=false;}var S;if("function"===typeof F)S=function(){F(R);};else if("undefined"!==typeof MessageChannel){var T=new MessageChannel,U=T.port2;T.port1.onmessage=R;S=function(){U.postMessage(null);};}else S=function(){D(R,0);};function I(a){O=a;N||(N=true,S());}function K(a,b){L=D(function(){a(exports$1.unstable_now());},b);}
	exports$1.unstable_IdlePriority=5;exports$1.unstable_ImmediatePriority=1;exports$1.unstable_LowPriority=4;exports$1.unstable_NormalPriority=3;exports$1.unstable_Profiling=null;exports$1.unstable_UserBlockingPriority=2;exports$1.unstable_cancelCallback=function(a){a.callback=null;};exports$1.unstable_continueExecution=function(){A||z||(A=true,I(J));};
	exports$1.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<a?Math.floor(1E3/a):5;};exports$1.unstable_getCurrentPriorityLevel=function(){return y};exports$1.unstable_getFirstCallbackNode=function(){return h(r)};exports$1.unstable_next=function(a){switch(y){case 1:case 2:case 3:var b=3;break;default:b=y;}var c=y;y=b;try{return a()}finally{y=c;}};exports$1.unstable_pauseExecution=function(){};
	exports$1.unstable_requestPaint=function(){};exports$1.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3;}var c=y;y=a;try{return b()}finally{y=c;}};
	exports$1.unstable_scheduleCallback=function(a,b,c){var d=exports$1.unstable_now();"object"===typeof c&&null!==c?(c=c.delay,c="number"===typeof c&&0<c?d+c:d):c=d;switch(a){case 1:var e=-1;break;case 2:e=250;break;case 5:e=1073741823;break;case 4:e=1E4;break;default:e=5E3;}e=c+e;a={id:u++,callback:b,priorityLevel:a,startTime:c,expirationTime:e,sortIndex:-1};c>d?(a.sortIndex=c,f(t,a),null===h(r)&&a===h(t)&&(B?(E(L),L=-1):B=true,K(H,c-d))):(a.sortIndex=e,f(r,a),A||z||(A=true,I(J)));return a};
	exports$1.unstable_shouldYield=M;exports$1.unstable_wrapCallback=function(a){var b=y;return function(){var c=y;y=b;try{return a.apply(this,arguments)}finally{y=c;}}}; 
} (scheduler_production_min));

{
  scheduler.exports = scheduler_production_min;
}

var schedulerExports = scheduler.exports;

/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var aa=reactExports,ca=schedulerExports;function p(a){for(var b="https://reactjs.org/docs/error-decoder.html?invariant="+a,c=1;c<arguments.length;c++)b+="&args[]="+encodeURIComponent(arguments[c]);return "Minified React error #"+a+"; visit "+b+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var da=new Set,ea={};function fa(a,b){ha(a,b);ha(a+"Capture",b);}
function ha(a,b){ea[a]=b;for(a=0;a<b.length;a++)da.add(b[a]);}
var ia=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),ja=Object.prototype.hasOwnProperty,ka=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,la=
{},ma={};function oa(a){if(ja.call(ma,a))return  true;if(ja.call(la,a))return  false;if(ka.test(a))return ma[a]=true;la[a]=true;return  false}function pa(a,b,c,d){if(null!==c&&0===c.type)return  false;switch(typeof b){case "function":case "symbol":return  true;case "boolean":if(d)return  false;if(null!==c)return !c.acceptsBooleans;a=a.toLowerCase().slice(0,5);return "data-"!==a&&"aria-"!==a;default:return  false}}
function qa(a,b,c,d){if(null===b||"undefined"===typeof b||pa(a,b,c,d))return  true;if(d)return  false;if(null!==c)switch(c.type){case 3:return !b;case 4:return  false===b;case 5:return isNaN(b);case 6:return isNaN(b)||1>b}return  false}function v(a,b,c,d,e,f,g){this.acceptsBooleans=2===b||3===b||4===b;this.attributeName=d;this.attributeNamespace=e;this.mustUseProperty=c;this.propertyName=a;this.type=b;this.sanitizeURL=f;this.removeEmptyString=g;}var z={};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a){z[a]=new v(a,0,false,a,null,false,false);});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(a){var b=a[0];z[b]=new v(b,1,false,a[1],null,false,false);});["contentEditable","draggable","spellCheck","value"].forEach(function(a){z[a]=new v(a,2,false,a.toLowerCase(),null,false,false);});
["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(a){z[a]=new v(a,2,false,a,null,false,false);});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a){z[a]=new v(a,3,false,a.toLowerCase(),null,false,false);});
["checked","multiple","muted","selected"].forEach(function(a){z[a]=new v(a,3,true,a,null,false,false);});["capture","download"].forEach(function(a){z[a]=new v(a,4,false,a,null,false,false);});["cols","rows","size","span"].forEach(function(a){z[a]=new v(a,6,false,a,null,false,false);});["rowSpan","start"].forEach(function(a){z[a]=new v(a,5,false,a.toLowerCase(),null,false,false);});var ra=/[\-:]([a-z])/g;function sa(a){return a[1].toUpperCase()}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a){var b=a.replace(ra,
sa);z[b]=new v(b,1,false,a,null,false,false);});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,false,a,"http://www.w3.org/1999/xlink",false,false);});["xml:base","xml:lang","xml:space"].forEach(function(a){var b=a.replace(ra,sa);z[b]=new v(b,1,false,a,"http://www.w3.org/XML/1998/namespace",false,false);});["tabIndex","crossOrigin"].forEach(function(a){z[a]=new v(a,1,false,a.toLowerCase(),null,false,false);});
z.xlinkHref=new v("xlinkHref",1,false,"xlink:href","http://www.w3.org/1999/xlink",true,false);["src","href","action","formAction"].forEach(function(a){z[a]=new v(a,1,false,a.toLowerCase(),null,true,true);});
function ta(a,b,c,d){var e=z.hasOwnProperty(b)?z[b]:null;if(null!==e?0!==e.type:d||!(2<b.length)||"o"!==b[0]&&"O"!==b[0]||"n"!==b[1]&&"N"!==b[1])qa(b,c,e,d)&&(c=null),d||null===e?oa(b)&&(null===c?a.removeAttribute(b):a.setAttribute(b,""+c)):e.mustUseProperty?a[e.propertyName]=null===c?3===e.type?false:"":c:(b=e.attributeName,d=e.attributeNamespace,null===c?a.removeAttribute(b):(e=e.type,c=3===e||4===e&&true===c?"":""+c,d?a.setAttributeNS(d,b,c):a.setAttribute(b,c)));}
var ua=aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,va=Symbol.for("react.element"),wa=Symbol.for("react.portal"),ya=Symbol.for("react.fragment"),za=Symbol.for("react.strict_mode"),Aa=Symbol.for("react.profiler"),Ba=Symbol.for("react.provider"),Ca=Symbol.for("react.context"),Da=Symbol.for("react.forward_ref"),Ea=Symbol.for("react.suspense"),Fa=Symbol.for("react.suspense_list"),Ga=Symbol.for("react.memo"),Ha=Symbol.for("react.lazy");var Ia=Symbol.for("react.offscreen");var Ja=Symbol.iterator;function Ka(a){if(null===a||"object"!==typeof a)return null;a=Ja&&a[Ja]||a["@@iterator"];return "function"===typeof a?a:null}var A=Object.assign,La;function Ma(a){if(void 0===La)try{throw Error();}catch(c){var b=c.stack.trim().match(/\n( *(at )?)/);La=b&&b[1]||"";}return "\n"+La+a}var Na=false;
function Oa(a,b){if(!a||Na)return "";Na=true;var c=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(b)if(b=function(){throw Error();},Object.defineProperty(b.prototype,"props",{set:function(){throw Error();}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(b,[]);}catch(l){var d=l;}Reflect.construct(a,[],b);}else {try{b.call();}catch(l){d=l;}a.call(b.prototype);}else {try{throw Error();}catch(l){d=l;}a();}}catch(l){if(l&&d&&"string"===typeof l.stack){for(var e=l.stack.split("\n"),
f=d.stack.split("\n"),g=e.length-1,h=f.length-1;1<=g&&0<=h&&e[g]!==f[h];)h--;for(;1<=g&&0<=h;g--,h--)if(e[g]!==f[h]){if(1!==g||1!==h){do if(g--,h--,0>h||e[g]!==f[h]){var k="\n"+e[g].replace(" at new "," at ");a.displayName&&k.includes("<anonymous>")&&(k=k.replace("<anonymous>",a.displayName));return k}while(1<=g&&0<=h)}break}}}finally{Na=false,Error.prepareStackTrace=c;}return (a=a?a.displayName||a.name:"")?Ma(a):""}
function Pa(a){switch(a.tag){case 5:return Ma(a.type);case 16:return Ma("Lazy");case 13:return Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 2:case 15:return a=Oa(a.type,false),a;case 11:return a=Oa(a.type.render,false),a;case 1:return a=Oa(a.type,true),a;default:return ""}}
function Qa(a){if(null==a)return null;if("function"===typeof a)return a.displayName||a.name||null;if("string"===typeof a)return a;switch(a){case ya:return "Fragment";case wa:return "Portal";case Aa:return "Profiler";case za:return "StrictMode";case Ea:return "Suspense";case Fa:return "SuspenseList"}if("object"===typeof a)switch(a.$$typeof){case Ca:return (a.displayName||"Context")+".Consumer";case Ba:return (a._context.displayName||"Context")+".Provider";case Da:var b=a.render;a=a.displayName;a||(a=b.displayName||
b.name||"",a=""!==a?"ForwardRef("+a+")":"ForwardRef");return a;case Ga:return b=a.displayName||null,null!==b?b:Qa(a.type)||"Memo";case Ha:b=a._payload;a=a._init;try{return Qa(a(b))}catch(c){}}return null}
function Ra(a){var b=a.type;switch(a.tag){case 24:return "Cache";case 9:return (b.displayName||"Context")+".Consumer";case 10:return (b._context.displayName||"Context")+".Provider";case 18:return "DehydratedFragment";case 11:return a=b.render,a=a.displayName||a.name||"",b.displayName||(""!==a?"ForwardRef("+a+")":"ForwardRef");case 7:return "Fragment";case 5:return b;case 4:return "Portal";case 3:return "Root";case 6:return "Text";case 16:return Qa(b);case 8:return b===za?"StrictMode":"Mode";case 22:return "Offscreen";
case 12:return "Profiler";case 21:return "Scope";case 13:return "Suspense";case 19:return "SuspenseList";case 25:return "TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if("function"===typeof b)return b.displayName||b.name||null;if("string"===typeof b)return b}return null}function Sa(a){switch(typeof a){case "boolean":case "number":case "string":case "undefined":return a;case "object":return a;default:return ""}}
function Ta(a){var b=a.type;return (a=a.nodeName)&&"input"===a.toLowerCase()&&("checkbox"===b||"radio"===b)}
function Ua(a){var b=Ta(a)?"checked":"value",c=Object.getOwnPropertyDescriptor(a.constructor.prototype,b),d=""+a[b];if(!a.hasOwnProperty(b)&&"undefined"!==typeof c&&"function"===typeof c.get&&"function"===typeof c.set){var e=c.get,f=c.set;Object.defineProperty(a,b,{configurable:true,get:function(){return e.call(this)},set:function(a){d=""+a;f.call(this,a);}});Object.defineProperty(a,b,{enumerable:c.enumerable});return {getValue:function(){return d},setValue:function(a){d=""+a;},stopTracking:function(){a._valueTracker=
null;delete a[b];}}}}function Va(a){a._valueTracker||(a._valueTracker=Ua(a));}function Wa(a){if(!a)return  false;var b=a._valueTracker;if(!b)return  true;var c=b.getValue();var d="";a&&(d=Ta(a)?a.checked?"true":"false":a.value);a=d;return a!==c?(b.setValue(a),true):false}function Xa(a){a=a||("undefined"!==typeof document?document:void 0);if("undefined"===typeof a)return null;try{return a.activeElement||a.body}catch(b){return a.body}}
function Ya(a,b){var c=b.checked;return A({},b,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:null!=c?c:a._wrapperState.initialChecked})}function Za(a,b){var c=null==b.defaultValue?"":b.defaultValue,d=null!=b.checked?b.checked:b.defaultChecked;c=Sa(null!=b.value?b.value:c);a._wrapperState={initialChecked:d,initialValue:c,controlled:"checkbox"===b.type||"radio"===b.type?null!=b.checked:null!=b.value};}function ab(a,b){b=b.checked;null!=b&&ta(a,"checked",b,false);}
function bb(a,b){ab(a,b);var c=Sa(b.value),d=b.type;if(null!=c)if("number"===d){if(0===c&&""===a.value||a.value!=c)a.value=""+c;}else a.value!==""+c&&(a.value=""+c);else if("submit"===d||"reset"===d){a.removeAttribute("value");return}b.hasOwnProperty("value")?cb(a,b.type,c):b.hasOwnProperty("defaultValue")&&cb(a,b.type,Sa(b.defaultValue));null==b.checked&&null!=b.defaultChecked&&(a.defaultChecked=!!b.defaultChecked);}
function db(a,b,c){if(b.hasOwnProperty("value")||b.hasOwnProperty("defaultValue")){var d=b.type;if(!("submit"!==d&&"reset"!==d||void 0!==b.value&&null!==b.value))return;b=""+a._wrapperState.initialValue;c||b===a.value||(a.value=b);a.defaultValue=b;}c=a.name;""!==c&&(a.name="");a.defaultChecked=!!a._wrapperState.initialChecked;""!==c&&(a.name=c);}
function cb(a,b,c){if("number"!==b||Xa(a.ownerDocument)!==a)null==c?a.defaultValue=""+a._wrapperState.initialValue:a.defaultValue!==""+c&&(a.defaultValue=""+c);}var eb=Array.isArray;
function fb(a,b,c,d){a=a.options;if(b){b={};for(var e=0;e<c.length;e++)b["$"+c[e]]=true;for(c=0;c<a.length;c++)e=b.hasOwnProperty("$"+a[c].value),a[c].selected!==e&&(a[c].selected=e),e&&d&&(a[c].defaultSelected=true);}else {c=""+Sa(c);b=null;for(e=0;e<a.length;e++){if(a[e].value===c){a[e].selected=true;d&&(a[e].defaultSelected=true);return}null!==b||a[e].disabled||(b=a[e]);}null!==b&&(b.selected=true);}}
function gb(a,b){if(null!=b.dangerouslySetInnerHTML)throw Error(p(91));return A({},b,{value:void 0,defaultValue:void 0,children:""+a._wrapperState.initialValue})}function hb(a,b){var c=b.value;if(null==c){c=b.children;b=b.defaultValue;if(null!=c){if(null!=b)throw Error(p(92));if(eb(c)){if(1<c.length)throw Error(p(93));c=c[0];}b=c;}null==b&&(b="");c=b;}a._wrapperState={initialValue:Sa(c)};}
function ib(a,b){var c=Sa(b.value),d=Sa(b.defaultValue);null!=c&&(c=""+c,c!==a.value&&(a.value=c),null==b.defaultValue&&a.defaultValue!==c&&(a.defaultValue=c));null!=d&&(a.defaultValue=""+d);}function jb(a){var b=a.textContent;b===a._wrapperState.initialValue&&""!==b&&null!==b&&(a.value=b);}function kb(a){switch(a){case "svg":return "http://www.w3.org/2000/svg";case "math":return "http://www.w3.org/1998/Math/MathML";default:return "http://www.w3.org/1999/xhtml"}}
function lb(a,b){return null==a||"http://www.w3.org/1999/xhtml"===a?kb(b):"http://www.w3.org/2000/svg"===a&&"foreignObject"===b?"http://www.w3.org/1999/xhtml":a}
var mb,nb=function(a){return "undefined"!==typeof MSApp&&MSApp.execUnsafeLocalFunction?function(b,c,d,e){MSApp.execUnsafeLocalFunction(function(){return a(b,c,d,e)});}:a}(function(a,b){if("http://www.w3.org/2000/svg"!==a.namespaceURI||"innerHTML"in a)a.innerHTML=b;else {mb=mb||document.createElement("div");mb.innerHTML="<svg>"+b.valueOf().toString()+"</svg>";for(b=mb.firstChild;a.firstChild;)a.removeChild(a.firstChild);for(;b.firstChild;)a.appendChild(b.firstChild);}});
function ob(a,b){if(b){var c=a.firstChild;if(c&&c===a.lastChild&&3===c.nodeType){c.nodeValue=b;return}}a.textContent=b;}
var pb={animationIterationCount:true,aspectRatio:true,borderImageOutset:true,borderImageSlice:true,borderImageWidth:true,boxFlex:true,boxFlexGroup:true,boxOrdinalGroup:true,columnCount:true,columns:true,flex:true,flexGrow:true,flexPositive:true,flexShrink:true,flexNegative:true,flexOrder:true,gridArea:true,gridRow:true,gridRowEnd:true,gridRowSpan:true,gridRowStart:true,gridColumn:true,gridColumnEnd:true,gridColumnSpan:true,gridColumnStart:true,fontWeight:true,lineClamp:true,lineHeight:true,opacity:true,order:true,orphans:true,tabSize:true,widows:true,zIndex:true,
zoom:true,fillOpacity:true,floodOpacity:true,stopOpacity:true,strokeDasharray:true,strokeDashoffset:true,strokeMiterlimit:true,strokeOpacity:true,strokeWidth:true},qb=["Webkit","ms","Moz","O"];Object.keys(pb).forEach(function(a){qb.forEach(function(b){b=b+a.charAt(0).toUpperCase()+a.substring(1);pb[b]=pb[a];});});function rb(a,b,c){return null==b||"boolean"===typeof b||""===b?"":c||"number"!==typeof b||0===b||pb.hasOwnProperty(a)&&pb[a]?(""+b).trim():b+"px"}
function sb(a,b){a=a.style;for(var c in b)if(b.hasOwnProperty(c)){var d=0===c.indexOf("--"),e=rb(c,b[c],d);"float"===c&&(c="cssFloat");d?a.setProperty(c,e):a[c]=e;}}var tb=A({menuitem:true},{area:true,base:true,br:true,col:true,embed:true,hr:true,img:true,input:true,keygen:true,link:true,meta:true,param:true,source:true,track:true,wbr:true});
function ub(a,b){if(b){if(tb[a]&&(null!=b.children||null!=b.dangerouslySetInnerHTML))throw Error(p(137,a));if(null!=b.dangerouslySetInnerHTML){if(null!=b.children)throw Error(p(60));if("object"!==typeof b.dangerouslySetInnerHTML||!("__html"in b.dangerouslySetInnerHTML))throw Error(p(61));}if(null!=b.style&&"object"!==typeof b.style)throw Error(p(62));}}
function vb(a,b){if(-1===a.indexOf("-"))return "string"===typeof b.is;switch(a){case "annotation-xml":case "color-profile":case "font-face":case "font-face-src":case "font-face-uri":case "font-face-format":case "font-face-name":case "missing-glyph":return  false;default:return  true}}var wb=null;function xb(a){a=a.target||a.srcElement||window;a.correspondingUseElement&&(a=a.correspondingUseElement);return 3===a.nodeType?a.parentNode:a}var yb=null,zb=null,Ab=null;
function Bb(a){if(a=Cb(a)){if("function"!==typeof yb)throw Error(p(280));var b=a.stateNode;b&&(b=Db(b),yb(a.stateNode,a.type,b));}}function Eb(a){zb?Ab?Ab.push(a):Ab=[a]:zb=a;}function Fb(){if(zb){var a=zb,b=Ab;Ab=zb=null;Bb(a);if(b)for(a=0;a<b.length;a++)Bb(b[a]);}}function Gb(a,b){return a(b)}function Hb(){}var Ib=false;function Jb(a,b,c){if(Ib)return a(b,c);Ib=true;try{return Gb(a,b,c)}finally{if(Ib=false,null!==zb||null!==Ab)Hb(),Fb();}}
function Kb(a,b){var c=a.stateNode;if(null===c)return null;var d=Db(c);if(null===d)return null;c=d[b];a:switch(b){case "onClick":case "onClickCapture":case "onDoubleClick":case "onDoubleClickCapture":case "onMouseDown":case "onMouseDownCapture":case "onMouseMove":case "onMouseMoveCapture":case "onMouseUp":case "onMouseUpCapture":case "onMouseEnter":(d=!d.disabled)||(a=a.type,d=!("button"===a||"input"===a||"select"===a||"textarea"===a));a=!d;break a;default:a=false;}if(a)return null;if(c&&"function"!==
typeof c)throw Error(p(231,b,typeof c));return c}var Lb=false;if(ia)try{var Mb={};Object.defineProperty(Mb,"passive",{get:function(){Lb=!0;}});window.addEventListener("test",Mb,Mb);window.removeEventListener("test",Mb,Mb);}catch(a){Lb=false;}function Nb(a,b,c,d,e,f,g,h,k){var l=Array.prototype.slice.call(arguments,3);try{b.apply(c,l);}catch(m){this.onError(m);}}var Ob=false,Pb=null,Qb=false,Rb=null,Sb={onError:function(a){Ob=true;Pb=a;}};function Tb(a,b,c,d,e,f,g,h,k){Ob=false;Pb=null;Nb.apply(Sb,arguments);}
function Ub(a,b,c,d,e,f,g,h,k){Tb.apply(this,arguments);if(Ob){if(Ob){var l=Pb;Ob=false;Pb=null;}else throw Error(p(198));Qb||(Qb=true,Rb=l);}}function Vb(a){var b=a,c=a;if(a.alternate)for(;b.return;)b=b.return;else {a=b;do b=a,0!==(b.flags&4098)&&(c=b.return),a=b.return;while(a)}return 3===b.tag?c:null}function Wb(a){if(13===a.tag){var b=a.memoizedState;null===b&&(a=a.alternate,null!==a&&(b=a.memoizedState));if(null!==b)return b.dehydrated}return null}function Xb(a){if(Vb(a)!==a)throw Error(p(188));}
function Yb(a){var b=a.alternate;if(!b){b=Vb(a);if(null===b)throw Error(p(188));return b!==a?null:a}for(var c=a,d=b;;){var e=c.return;if(null===e)break;var f=e.alternate;if(null===f){d=e.return;if(null!==d){c=d;continue}break}if(e.child===f.child){for(f=e.child;f;){if(f===c)return Xb(e),a;if(f===d)return Xb(e),b;f=f.sibling;}throw Error(p(188));}if(c.return!==d.return)c=e,d=f;else {for(var g=false,h=e.child;h;){if(h===c){g=true;c=e;d=f;break}if(h===d){g=true;d=e;c=f;break}h=h.sibling;}if(!g){for(h=f.child;h;){if(h===
c){g=true;c=f;d=e;break}if(h===d){g=true;d=f;c=e;break}h=h.sibling;}if(!g)throw Error(p(189));}}if(c.alternate!==d)throw Error(p(190));}if(3!==c.tag)throw Error(p(188));return c.stateNode.current===c?a:b}function Zb(a){a=Yb(a);return null!==a?$b(a):null}function $b(a){if(5===a.tag||6===a.tag)return a;for(a=a.child;null!==a;){var b=$b(a);if(null!==b)return b;a=a.sibling;}return null}
var ac=ca.unstable_scheduleCallback,bc=ca.unstable_cancelCallback,cc=ca.unstable_shouldYield,dc=ca.unstable_requestPaint,B=ca.unstable_now,ec=ca.unstable_getCurrentPriorityLevel,fc=ca.unstable_ImmediatePriority,gc=ca.unstable_UserBlockingPriority,hc=ca.unstable_NormalPriority,ic=ca.unstable_LowPriority,jc=ca.unstable_IdlePriority,kc=null,lc=null;function mc(a){if(lc&&"function"===typeof lc.onCommitFiberRoot)try{lc.onCommitFiberRoot(kc,a,void 0,128===(a.current.flags&128));}catch(b){}}
var oc=Math.clz32?Math.clz32:nc,pc=Math.log,qc=Math.LN2;function nc(a){a>>>=0;return 0===a?32:31-(pc(a)/qc|0)|0}var rc=64,sc=4194304;
function tc(a){switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return a&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;
default:return a}}function uc(a,b){var c=a.pendingLanes;if(0===c)return 0;var d=0,e=a.suspendedLanes,f=a.pingedLanes,g=c&268435455;if(0!==g){var h=g&~e;0!==h?d=tc(h):(f&=g,0!==f&&(d=tc(f)));}else g=c&~e,0!==g?d=tc(g):0!==f&&(d=tc(f));if(0===d)return 0;if(0!==b&&b!==d&&0===(b&e)&&(e=d&-d,f=b&-b,e>=f||16===e&&0!==(f&4194240)))return b;0!==(d&4)&&(d|=c&16);b=a.entangledLanes;if(0!==b)for(a=a.entanglements,b&=d;0<b;)c=31-oc(b),e=1<<c,d|=a[c],b&=~e;return d}
function vc(a,b){switch(a){case 1:case 2:case 4:return b+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return b+5E3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return  -1;case 134217728:case 268435456:case 536870912:case 1073741824:return  -1;default:return  -1}}
function wc(a,b){for(var c=a.suspendedLanes,d=a.pingedLanes,e=a.expirationTimes,f=a.pendingLanes;0<f;){var g=31-oc(f),h=1<<g,k=e[g];if(-1===k){if(0===(h&c)||0!==(h&d))e[g]=vc(h,b);}else k<=b&&(a.expiredLanes|=h);f&=~h;}}function xc(a){a=a.pendingLanes&-1073741825;return 0!==a?a:a&1073741824?1073741824:0}function yc(){var a=rc;rc<<=1;0===(rc&4194240)&&(rc=64);return a}function zc(a){for(var b=[],c=0;31>c;c++)b.push(a);return b}
function Ac(a,b,c){a.pendingLanes|=b;536870912!==b&&(a.suspendedLanes=0,a.pingedLanes=0);a=a.eventTimes;b=31-oc(b);a[b]=c;}function Bc(a,b){var c=a.pendingLanes&~b;a.pendingLanes=b;a.suspendedLanes=0;a.pingedLanes=0;a.expiredLanes&=b;a.mutableReadLanes&=b;a.entangledLanes&=b;b=a.entanglements;var d=a.eventTimes;for(a=a.expirationTimes;0<c;){var e=31-oc(c),f=1<<e;b[e]=0;d[e]=-1;a[e]=-1;c&=~f;}}
function Cc(a,b){var c=a.entangledLanes|=b;for(a=a.entanglements;c;){var d=31-oc(c),e=1<<d;e&b|a[d]&b&&(a[d]|=b);c&=~e;}}var C=0;function Dc(a){a&=-a;return 1<a?4<a?0!==(a&268435455)?16:536870912:4:1}var Ec,Fc,Gc,Hc,Ic,Jc=false,Kc=[],Lc=null,Mc=null,Nc=null,Oc=new Map,Pc=new Map,Qc=[],Rc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Sc(a,b){switch(a){case "focusin":case "focusout":Lc=null;break;case "dragenter":case "dragleave":Mc=null;break;case "mouseover":case "mouseout":Nc=null;break;case "pointerover":case "pointerout":Oc.delete(b.pointerId);break;case "gotpointercapture":case "lostpointercapture":Pc.delete(b.pointerId);}}
function Tc(a,b,c,d,e,f){if(null===a||a.nativeEvent!==f)return a={blockedOn:b,domEventName:c,eventSystemFlags:d,nativeEvent:f,targetContainers:[e]},null!==b&&(b=Cb(b),null!==b&&Fc(b)),a;a.eventSystemFlags|=d;b=a.targetContainers;null!==e&&-1===b.indexOf(e)&&b.push(e);return a}
function Uc(a,b,c,d,e){switch(b){case "focusin":return Lc=Tc(Lc,a,b,c,d,e),true;case "dragenter":return Mc=Tc(Mc,a,b,c,d,e),true;case "mouseover":return Nc=Tc(Nc,a,b,c,d,e),true;case "pointerover":var f=e.pointerId;Oc.set(f,Tc(Oc.get(f)||null,a,b,c,d,e));return  true;case "gotpointercapture":return f=e.pointerId,Pc.set(f,Tc(Pc.get(f)||null,a,b,c,d,e)),true}return  false}
function Vc(a){var b=Wc(a.target);if(null!==b){var c=Vb(b);if(null!==c)if(b=c.tag,13===b){if(b=Wb(c),null!==b){a.blockedOn=b;Ic(a.priority,function(){Gc(c);});return}}else if(3===b&&c.stateNode.current.memoizedState.isDehydrated){a.blockedOn=3===c.tag?c.stateNode.containerInfo:null;return}}a.blockedOn=null;}
function Xc(a){if(null!==a.blockedOn)return  false;for(var b=a.targetContainers;0<b.length;){var c=Yc(a.domEventName,a.eventSystemFlags,b[0],a.nativeEvent);if(null===c){c=a.nativeEvent;var d=new c.constructor(c.type,c);wb=d;c.target.dispatchEvent(d);wb=null;}else return b=Cb(c),null!==b&&Fc(b),a.blockedOn=c,false;b.shift();}return  true}function Zc(a,b,c){Xc(a)&&c.delete(b);}function $c(){Jc=false;null!==Lc&&Xc(Lc)&&(Lc=null);null!==Mc&&Xc(Mc)&&(Mc=null);null!==Nc&&Xc(Nc)&&(Nc=null);Oc.forEach(Zc);Pc.forEach(Zc);}
function ad(a,b){a.blockedOn===b&&(a.blockedOn=null,Jc||(Jc=true,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,$c)));}
function bd(a){function b(b){return ad(b,a)}if(0<Kc.length){ad(Kc[0],a);for(var c=1;c<Kc.length;c++){var d=Kc[c];d.blockedOn===a&&(d.blockedOn=null);}}null!==Lc&&ad(Lc,a);null!==Mc&&ad(Mc,a);null!==Nc&&ad(Nc,a);Oc.forEach(b);Pc.forEach(b);for(c=0;c<Qc.length;c++)d=Qc[c],d.blockedOn===a&&(d.blockedOn=null);for(;0<Qc.length&&(c=Qc[0],null===c.blockedOn);)Vc(c),null===c.blockedOn&&Qc.shift();}var cd=ua.ReactCurrentBatchConfig,dd=true;
function ed(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=1,fd(a,b,c,d);}finally{C=e,cd.transition=f;}}function gd(a,b,c,d){var e=C,f=cd.transition;cd.transition=null;try{C=4,fd(a,b,c,d);}finally{C=e,cd.transition=f;}}
function fd(a,b,c,d){if(dd){var e=Yc(a,b,c,d);if(null===e)hd(a,b,d,id,c),Sc(a,d);else if(Uc(e,a,b,c,d))d.stopPropagation();else if(Sc(a,d),b&4&&-1<Rc.indexOf(a)){for(;null!==e;){var f=Cb(e);null!==f&&Ec(f);f=Yc(a,b,c,d);null===f&&hd(a,b,d,id,c);if(f===e)break;e=f;}null!==e&&d.stopPropagation();}else hd(a,b,d,null,c);}}var id=null;
function Yc(a,b,c,d){id=null;a=xb(d);a=Wc(a);if(null!==a)if(b=Vb(a),null===b)a=null;else if(c=b.tag,13===c){a=Wb(b);if(null!==a)return a;a=null;}else if(3===c){if(b.stateNode.current.memoizedState.isDehydrated)return 3===b.tag?b.stateNode.containerInfo:null;a=null;}else b!==a&&(a=null);id=a;return null}
function jd(a){switch(a){case "cancel":case "click":case "close":case "contextmenu":case "copy":case "cut":case "auxclick":case "dblclick":case "dragend":case "dragstart":case "drop":case "focusin":case "focusout":case "input":case "invalid":case "keydown":case "keypress":case "keyup":case "mousedown":case "mouseup":case "paste":case "pause":case "play":case "pointercancel":case "pointerdown":case "pointerup":case "ratechange":case "reset":case "resize":case "seeked":case "submit":case "touchcancel":case "touchend":case "touchstart":case "volumechange":case "change":case "selectionchange":case "textInput":case "compositionstart":case "compositionend":case "compositionupdate":case "beforeblur":case "afterblur":case "beforeinput":case "blur":case "fullscreenchange":case "focus":case "hashchange":case "popstate":case "select":case "selectstart":return 1;case "drag":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "mousemove":case "mouseout":case "mouseover":case "pointermove":case "pointerout":case "pointerover":case "scroll":case "toggle":case "touchmove":case "wheel":case "mouseenter":case "mouseleave":case "pointerenter":case "pointerleave":return 4;
case "message":switch(ec()){case fc:return 1;case gc:return 4;case hc:case ic:return 16;case jc:return 536870912;default:return 16}default:return 16}}var kd=null,ld=null,md=null;function nd(){if(md)return md;var a,b=ld,c=b.length,d,e="value"in kd?kd.value:kd.textContent,f=e.length;for(a=0;a<c&&b[a]===e[a];a++);var g=c-a;for(d=1;d<=g&&b[c-d]===e[f-d];d++);return md=e.slice(a,1<d?1-d:void 0)}
function od(a){var b=a.keyCode;"charCode"in a?(a=a.charCode,0===a&&13===b&&(a=13)):a=b;10===a&&(a=13);return 32<=a||13===a?a:0}function pd(){return  true}function qd(){return  false}
function rd(a){function b(b,d,e,f,g){this._reactName=b;this._targetInst=e;this.type=d;this.nativeEvent=f;this.target=g;this.currentTarget=null;for(var c in a)a.hasOwnProperty(c)&&(b=a[c],this[c]=b?b(f):f[c]);this.isDefaultPrevented=(null!=f.defaultPrevented?f.defaultPrevented:false===f.returnValue)?pd:qd;this.isPropagationStopped=qd;return this}A(b.prototype,{preventDefault:function(){this.defaultPrevented=true;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():"unknown"!==typeof a.returnValue&&
(a.returnValue=false),this.isDefaultPrevented=pd);},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():"unknown"!==typeof a.cancelBubble&&(a.cancelBubble=true),this.isPropagationStopped=pd);},persist:function(){},isPersistent:pd});return b}
var sd={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},td=rd(sd),ud=A({},sd,{view:0,detail:0}),vd=rd(ud),wd,xd,yd,Ad=A({},ud,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zd,button:0,buttons:0,relatedTarget:function(a){return void 0===a.relatedTarget?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){if("movementX"in
a)return a.movementX;a!==yd&&(yd&&"mousemove"===a.type?(wd=a.screenX-yd.screenX,xd=a.screenY-yd.screenY):xd=wd=0,yd=a);return wd},movementY:function(a){return "movementY"in a?a.movementY:xd}}),Bd=rd(Ad),Cd=A({},Ad,{dataTransfer:0}),Dd=rd(Cd),Ed=A({},ud,{relatedTarget:0}),Fd=rd(Ed),Gd=A({},sd,{animationName:0,elapsedTime:0,pseudoElement:0}),Hd=rd(Gd),Id=A({},sd,{clipboardData:function(a){return "clipboardData"in a?a.clipboardData:window.clipboardData}}),Jd=rd(Id),Kd=A({},sd,{data:0}),Ld=rd(Kd),Md={Esc:"Escape",
Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Nd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",
119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Od={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Pd(a){var b=this.nativeEvent;return b.getModifierState?b.getModifierState(a):(a=Od[a])?!!b[a]:false}function zd(){return Pd}
var Qd=A({},ud,{key:function(a){if(a.key){var b=Md[a.key]||a.key;if("Unidentified"!==b)return b}return "keypress"===a.type?(a=od(a),13===a?"Enter":String.fromCharCode(a)):"keydown"===a.type||"keyup"===a.type?Nd[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zd,charCode:function(a){return "keypress"===a.type?od(a):0},keyCode:function(a){return "keydown"===a.type||"keyup"===a.type?a.keyCode:0},which:function(a){return "keypress"===
a.type?od(a):"keydown"===a.type||"keyup"===a.type?a.keyCode:0}}),Rd=rd(Qd),Sd=A({},Ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Td=rd(Sd),Ud=A({},ud,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zd}),Vd=rd(Ud),Wd=A({},sd,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xd=rd(Wd),Yd=A({},Ad,{deltaX:function(a){return "deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},
deltaY:function(a){return "deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),Zd=rd(Yd),$d=[9,13,27,32],ae=ia&&"CompositionEvent"in window,be=null;ia&&"documentMode"in document&&(be=document.documentMode);var ce=ia&&"TextEvent"in window&&!be,de=ia&&(!ae||be&&8<be&&11>=be),ee=String.fromCharCode(32),fe=false;
function ge(a,b){switch(a){case "keyup":return  -1!==$d.indexOf(b.keyCode);case "keydown":return 229!==b.keyCode;case "keypress":case "mousedown":case "focusout":return  true;default:return  false}}function he(a){a=a.detail;return "object"===typeof a&&"data"in a?a.data:null}var ie=false;function je(a,b){switch(a){case "compositionend":return he(b);case "keypress":if(32!==b.which)return null;fe=true;return ee;case "textInput":return a=b.data,a===ee&&fe?null:a;default:return null}}
function ke(a,b){if(ie)return "compositionend"===a||!ae&&ge(a,b)?(a=nd(),md=ld=kd=null,ie=false,a):null;switch(a){case "paste":return null;case "keypress":if(!(b.ctrlKey||b.altKey||b.metaKey)||b.ctrlKey&&b.altKey){if(b.char&&1<b.char.length)return b.char;if(b.which)return String.fromCharCode(b.which)}return null;case "compositionend":return de&&"ko"!==b.locale?null:b.data;default:return null}}
var le={color:true,date:true,datetime:true,"datetime-local":true,email:true,month:true,number:true,password:true,range:true,search:true,tel:true,text:true,time:true,url:true,week:true};function me(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return "input"===b?!!le[a.type]:"textarea"===b?true:false}function ne(a,b,c,d){Eb(d);b=oe(b,"onChange");0<b.length&&(c=new td("onChange","change",null,c,d),a.push({event:c,listeners:b}));}var pe=null,qe=null;function re(a){se(a,0);}function te(a){var b=ue(a);if(Wa(b))return a}
function ve(a,b){if("change"===a)return b}var we=false;if(ia){var xe;if(ia){var ye="oninput"in document;if(!ye){var ze=document.createElement("div");ze.setAttribute("oninput","return;");ye="function"===typeof ze.oninput;}xe=ye;}else xe=false;we=xe&&(!document.documentMode||9<document.documentMode);}function Ae(){pe&&(pe.detachEvent("onpropertychange",Be),qe=pe=null);}function Be(a){if("value"===a.propertyName&&te(qe)){var b=[];ne(b,qe,a,xb(a));Jb(re,b);}}
function Ce(a,b,c){"focusin"===a?(Ae(),pe=b,qe=c,pe.attachEvent("onpropertychange",Be)):"focusout"===a&&Ae();}function De(a){if("selectionchange"===a||"keyup"===a||"keydown"===a)return te(qe)}function Ee(a,b){if("click"===a)return te(b)}function Fe(a,b){if("input"===a||"change"===a)return te(b)}function Ge(a,b){return a===b&&(0!==a||1/a===1/b)||a!==a&&b!==b}var He="function"===typeof Object.is?Object.is:Ge;
function Ie(a,b){if(He(a,b))return  true;if("object"!==typeof a||null===a||"object"!==typeof b||null===b)return  false;var c=Object.keys(a),d=Object.keys(b);if(c.length!==d.length)return  false;for(d=0;d<c.length;d++){var e=c[d];if(!ja.call(b,e)||!He(a[e],b[e]))return  false}return  true}function Je(a){for(;a&&a.firstChild;)a=a.firstChild;return a}
function Ke(a,b){var c=Je(a);a=0;for(var d;c;){if(3===c.nodeType){d=a+c.textContent.length;if(a<=b&&d>=b)return {node:c,offset:b-a};a=d;}a:{for(;c;){if(c.nextSibling){c=c.nextSibling;break a}c=c.parentNode;}c=void 0;}c=Je(c);}}function Le(a,b){return a&&b?a===b?true:a&&3===a.nodeType?false:b&&3===b.nodeType?Le(a,b.parentNode):"contains"in a?a.contains(b):a.compareDocumentPosition?!!(a.compareDocumentPosition(b)&16):false:false}
function Me(){for(var a=window,b=Xa();b instanceof a.HTMLIFrameElement;){try{var c="string"===typeof b.contentWindow.location.href;}catch(d){c=false;}if(c)a=b.contentWindow;else break;b=Xa(a.document);}return b}function Ne(a){var b=a&&a.nodeName&&a.nodeName.toLowerCase();return b&&("input"===b&&("text"===a.type||"search"===a.type||"tel"===a.type||"url"===a.type||"password"===a.type)||"textarea"===b||"true"===a.contentEditable)}
function Oe(a){var b=Me(),c=a.focusedElem,d=a.selectionRange;if(b!==c&&c&&c.ownerDocument&&Le(c.ownerDocument.documentElement,c)){if(null!==d&&Ne(c))if(b=d.start,a=d.end,void 0===a&&(a=b),"selectionStart"in c)c.selectionStart=b,c.selectionEnd=Math.min(a,c.value.length);else if(a=(b=c.ownerDocument||document)&&b.defaultView||window,a.getSelection){a=a.getSelection();var e=c.textContent.length,f=Math.min(d.start,e);d=void 0===d.end?f:Math.min(d.end,e);!a.extend&&f>d&&(e=d,d=f,f=e);e=Ke(c,f);var g=Ke(c,
d);e&&g&&(1!==a.rangeCount||a.anchorNode!==e.node||a.anchorOffset!==e.offset||a.focusNode!==g.node||a.focusOffset!==g.offset)&&(b=b.createRange(),b.setStart(e.node,e.offset),a.removeAllRanges(),f>d?(a.addRange(b),a.extend(g.node,g.offset)):(b.setEnd(g.node,g.offset),a.addRange(b)));}b=[];for(a=c;a=a.parentNode;)1===a.nodeType&&b.push({element:a,left:a.scrollLeft,top:a.scrollTop});"function"===typeof c.focus&&c.focus();for(c=0;c<b.length;c++)a=b[c],a.element.scrollLeft=a.left,a.element.scrollTop=a.top;}}
var Pe=ia&&"documentMode"in document&&11>=document.documentMode,Qe=null,Re=null,Se=null,Te=false;
function Ue(a,b,c){var d=c.window===c?c.document:9===c.nodeType?c:c.ownerDocument;Te||null==Qe||Qe!==Xa(d)||(d=Qe,"selectionStart"in d&&Ne(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),Se&&Ie(Se,d)||(Se=d,d=oe(Re,"onSelect"),0<d.length&&(b=new td("onSelect","select",null,b,c),a.push({event:b,listeners:d}),b.target=Qe)));}
function Ve(a,b){var c={};c[a.toLowerCase()]=b.toLowerCase();c["Webkit"+a]="webkit"+b;c["Moz"+a]="moz"+b;return c}var We={animationend:Ve("Animation","AnimationEnd"),animationiteration:Ve("Animation","AnimationIteration"),animationstart:Ve("Animation","AnimationStart"),transitionend:Ve("Transition","TransitionEnd")},Xe={},Ye={};
ia&&(Ye=document.createElement("div").style,"AnimationEvent"in window||(delete We.animationend.animation,delete We.animationiteration.animation,delete We.animationstart.animation),"TransitionEvent"in window||delete We.transitionend.transition);function Ze(a){if(Xe[a])return Xe[a];if(!We[a])return a;var b=We[a],c;for(c in b)if(b.hasOwnProperty(c)&&c in Ye)return Xe[a]=b[c];return a}var $e=Ze("animationend"),af=Ze("animationiteration"),bf=Ze("animationstart"),cf=Ze("transitionend"),df=new Map,ef="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function ff(a,b){df.set(a,b);fa(b,[a]);}for(var gf=0;gf<ef.length;gf++){var hf=ef[gf],jf=hf.toLowerCase(),kf=hf[0].toUpperCase()+hf.slice(1);ff(jf,"on"+kf);}ff($e,"onAnimationEnd");ff(af,"onAnimationIteration");ff(bf,"onAnimationStart");ff("dblclick","onDoubleClick");ff("focusin","onFocus");ff("focusout","onBlur");ff(cf,"onTransitionEnd");ha("onMouseEnter",["mouseout","mouseover"]);ha("onMouseLeave",["mouseout","mouseover"]);ha("onPointerEnter",["pointerout","pointerover"]);
ha("onPointerLeave",["pointerout","pointerover"]);fa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));fa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));fa("onBeforeInput",["compositionend","keypress","textInput","paste"]);fa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));fa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));
fa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
function nf(a,b,c){var d=a.type||"unknown-event";a.currentTarget=c;Ub(d,b,void 0,a);a.currentTarget=null;}
function se(a,b){b=0!==(b&4);for(var c=0;c<a.length;c++){var d=a[c],e=d.event;d=d.listeners;a:{var f=void 0;if(b)for(var g=d.length-1;0<=g;g--){var h=d[g],k=h.instance,l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k;}else for(g=0;g<d.length;g++){h=d[g];k=h.instance;l=h.currentTarget;h=h.listener;if(k!==f&&e.isPropagationStopped())break a;nf(e,h,l);f=k;}}}if(Qb)throw a=Rb,Qb=false,Rb=null,a;}
function D(a,b){var c=b[of];void 0===c&&(c=b[of]=new Set);var d=a+"__bubble";c.has(d)||(pf(b,a,2,false),c.add(d));}function qf(a,b,c){var d=0;b&&(d|=4);pf(c,a,d,b);}var rf="_reactListening"+Math.random().toString(36).slice(2);function sf(a){if(!a[rf]){a[rf]=true;da.forEach(function(b){"selectionchange"!==b&&(mf.has(b)||qf(b,false,a),qf(b,true,a));});var b=9===a.nodeType?a:a.ownerDocument;null===b||b[rf]||(b[rf]=true,qf("selectionchange",false,b));}}
function pf(a,b,c,d){switch(jd(b)){case 1:var e=ed;break;case 4:e=gd;break;default:e=fd;}c=e.bind(null,b,c,a);e=void 0;!Lb||"touchstart"!==b&&"touchmove"!==b&&"wheel"!==b||(e=true);d?void 0!==e?a.addEventListener(b,c,{capture:true,passive:e}):a.addEventListener(b,c,true):void 0!==e?a.addEventListener(b,c,{passive:e}):a.addEventListener(b,c,false);}
function hd(a,b,c,d,e){var f=d;if(0===(b&1)&&0===(b&2)&&null!==d)a:for(;;){if(null===d)return;var g=d.tag;if(3===g||4===g){var h=d.stateNode.containerInfo;if(h===e||8===h.nodeType&&h.parentNode===e)break;if(4===g)for(g=d.return;null!==g;){var k=g.tag;if(3===k||4===k)if(k=g.stateNode.containerInfo,k===e||8===k.nodeType&&k.parentNode===e)return;g=g.return;}for(;null!==h;){g=Wc(h);if(null===g)return;k=g.tag;if(5===k||6===k){d=f=g;continue a}h=h.parentNode;}}d=d.return;}Jb(function(){var d=f,e=xb(c),g=[];
a:{var h=df.get(a);if(void 0!==h){var k=td,n=a;switch(a){case "keypress":if(0===od(c))break a;case "keydown":case "keyup":k=Rd;break;case "focusin":n="focus";k=Fd;break;case "focusout":n="blur";k=Fd;break;case "beforeblur":case "afterblur":k=Fd;break;case "click":if(2===c.button)break a;case "auxclick":case "dblclick":case "mousedown":case "mousemove":case "mouseup":case "mouseout":case "mouseover":case "contextmenu":k=Bd;break;case "drag":case "dragend":case "dragenter":case "dragexit":case "dragleave":case "dragover":case "dragstart":case "drop":k=
Dd;break;case "touchcancel":case "touchend":case "touchmove":case "touchstart":k=Vd;break;case $e:case af:case bf:k=Hd;break;case cf:k=Xd;break;case "scroll":k=vd;break;case "wheel":k=Zd;break;case "copy":case "cut":case "paste":k=Jd;break;case "gotpointercapture":case "lostpointercapture":case "pointercancel":case "pointerdown":case "pointermove":case "pointerout":case "pointerover":case "pointerup":k=Td;}var t=0!==(b&4),J=!t&&"scroll"===a,x=t?null!==h?h+"Capture":null:h;t=[];for(var w=d,u;null!==
w;){u=w;var F=u.stateNode;5===u.tag&&null!==F&&(u=F,null!==x&&(F=Kb(w,x),null!=F&&t.push(tf(w,F,u))));if(J)break;w=w.return;}0<t.length&&(h=new k(h,n,null,c,e),g.push({event:h,listeners:t}));}}if(0===(b&7)){a:{h="mouseover"===a||"pointerover"===a;k="mouseout"===a||"pointerout"===a;if(h&&c!==wb&&(n=c.relatedTarget||c.fromElement)&&(Wc(n)||n[uf]))break a;if(k||h){h=e.window===e?e:(h=e.ownerDocument)?h.defaultView||h.parentWindow:window;if(k){if(n=c.relatedTarget||c.toElement,k=d,n=n?Wc(n):null,null!==
n&&(J=Vb(n),n!==J||5!==n.tag&&6!==n.tag))n=null;}else k=null,n=d;if(k!==n){t=Bd;F="onMouseLeave";x="onMouseEnter";w="mouse";if("pointerout"===a||"pointerover"===a)t=Td,F="onPointerLeave",x="onPointerEnter",w="pointer";J=null==k?h:ue(k);u=null==n?h:ue(n);h=new t(F,w+"leave",k,c,e);h.target=J;h.relatedTarget=u;F=null;Wc(e)===d&&(t=new t(x,w+"enter",n,c,e),t.target=u,t.relatedTarget=J,F=t);J=F;if(k&&n)b:{t=k;x=n;w=0;for(u=t;u;u=vf(u))w++;u=0;for(F=x;F;F=vf(F))u++;for(;0<w-u;)t=vf(t),w--;for(;0<u-w;)x=
vf(x),u--;for(;w--;){if(t===x||null!==x&&t===x.alternate)break b;t=vf(t);x=vf(x);}t=null;}else t=null;null!==k&&wf(g,h,k,t,false);null!==n&&null!==J&&wf(g,J,n,t,true);}}}a:{h=d?ue(d):window;k=h.nodeName&&h.nodeName.toLowerCase();if("select"===k||"input"===k&&"file"===h.type)var na=ve;else if(me(h))if(we)na=Fe;else {na=De;var xa=Ce;}else (k=h.nodeName)&&"input"===k.toLowerCase()&&("checkbox"===h.type||"radio"===h.type)&&(na=Ee);if(na&&(na=na(a,d))){ne(g,na,c,e);break a}xa&&xa(a,h,d);"focusout"===a&&(xa=h._wrapperState)&&
xa.controlled&&"number"===h.type&&cb(h,"number",h.value);}xa=d?ue(d):window;switch(a){case "focusin":if(me(xa)||"true"===xa.contentEditable)Qe=xa,Re=d,Se=null;break;case "focusout":Se=Re=Qe=null;break;case "mousedown":Te=true;break;case "contextmenu":case "mouseup":case "dragend":Te=false;Ue(g,c,e);break;case "selectionchange":if(Pe)break;case "keydown":case "keyup":Ue(g,c,e);}var $a;if(ae)b:{switch(a){case "compositionstart":var ba="onCompositionStart";break b;case "compositionend":ba="onCompositionEnd";
break b;case "compositionupdate":ba="onCompositionUpdate";break b}ba=void 0;}else ie?ge(a,c)&&(ba="onCompositionEnd"):"keydown"===a&&229===c.keyCode&&(ba="onCompositionStart");ba&&(de&&"ko"!==c.locale&&(ie||"onCompositionStart"!==ba?"onCompositionEnd"===ba&&ie&&($a=nd()):(kd=e,ld="value"in kd?kd.value:kd.textContent,ie=true)),xa=oe(d,ba),0<xa.length&&(ba=new Ld(ba,a,null,c,e),g.push({event:ba,listeners:xa}),$a?ba.data=$a:($a=he(c),null!==$a&&(ba.data=$a))));if($a=ce?je(a,c):ke(a,c))d=oe(d,"onBeforeInput"),
0<d.length&&(e=new Ld("onBeforeInput","beforeinput",null,c,e),g.push({event:e,listeners:d}),e.data=$a);}se(g,b);});}function tf(a,b,c){return {instance:a,listener:b,currentTarget:c}}function oe(a,b){for(var c=b+"Capture",d=[];null!==a;){var e=a,f=e.stateNode;5===e.tag&&null!==f&&(e=f,f=Kb(a,c),null!=f&&d.unshift(tf(a,f,e)),f=Kb(a,b),null!=f&&d.push(tf(a,f,e)));a=a.return;}return d}function vf(a){if(null===a)return null;do a=a.return;while(a&&5!==a.tag);return a?a:null}
function wf(a,b,c,d,e){for(var f=b._reactName,g=[];null!==c&&c!==d;){var h=c,k=h.alternate,l=h.stateNode;if(null!==k&&k===d)break;5===h.tag&&null!==l&&(h=l,e?(k=Kb(c,f),null!=k&&g.unshift(tf(c,k,h))):e||(k=Kb(c,f),null!=k&&g.push(tf(c,k,h))));c=c.return;}0!==g.length&&a.push({event:b,listeners:g});}var xf=/\r\n?/g,yf=/\u0000|\uFFFD/g;function zf(a){return ("string"===typeof a?a:""+a).replace(xf,"\n").replace(yf,"")}function Af(a,b,c){b=zf(b);if(zf(a)!==b&&c)throw Error(p(425));}function Bf(){}
var Cf=null,Df=null;function Ef(a,b){return "textarea"===a||"noscript"===a||"string"===typeof b.children||"number"===typeof b.children||"object"===typeof b.dangerouslySetInnerHTML&&null!==b.dangerouslySetInnerHTML&&null!=b.dangerouslySetInnerHTML.__html}
var Ff="function"===typeof setTimeout?setTimeout:void 0,Gf="function"===typeof clearTimeout?clearTimeout:void 0,Hf="function"===typeof Promise?Promise:void 0,Jf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof Hf?function(a){return Hf.resolve(null).then(a).catch(If)}:Ff;function If(a){setTimeout(function(){throw a;});}
function Kf(a,b){var c=b,d=0;do{var e=c.nextSibling;a.removeChild(c);if(e&&8===e.nodeType)if(c=e.data,"/$"===c){if(0===d){a.removeChild(e);bd(b);return}d--;}else "$"!==c&&"$?"!==c&&"$!"!==c||d++;c=e;}while(c);bd(b);}function Lf(a){for(;null!=a;a=a.nextSibling){var b=a.nodeType;if(1===b||3===b)break;if(8===b){b=a.data;if("$"===b||"$!"===b||"$?"===b)break;if("/$"===b)return null}}return a}
function Mf(a){a=a.previousSibling;for(var b=0;a;){if(8===a.nodeType){var c=a.data;if("$"===c||"$!"===c||"$?"===c){if(0===b)return a;b--;}else "/$"===c&&b++;}a=a.previousSibling;}return null}var Nf=Math.random().toString(36).slice(2),Of="__reactFiber$"+Nf,Pf="__reactProps$"+Nf,uf="__reactContainer$"+Nf,of="__reactEvents$"+Nf,Qf="__reactListeners$"+Nf,Rf="__reactHandles$"+Nf;
function Wc(a){var b=a[Of];if(b)return b;for(var c=a.parentNode;c;){if(b=c[uf]||c[Of]){c=b.alternate;if(null!==b.child||null!==c&&null!==c.child)for(a=Mf(a);null!==a;){if(c=a[Of])return c;a=Mf(a);}return b}a=c;c=a.parentNode;}return null}function Cb(a){a=a[Of]||a[uf];return !a||5!==a.tag&&6!==a.tag&&13!==a.tag&&3!==a.tag?null:a}function ue(a){if(5===a.tag||6===a.tag)return a.stateNode;throw Error(p(33));}function Db(a){return a[Pf]||null}var Sf=[],Tf=-1;function Uf(a){return {current:a}}
function E(a){0>Tf||(a.current=Sf[Tf],Sf[Tf]=null,Tf--);}function G(a,b){Tf++;Sf[Tf]=a.current;a.current=b;}var Vf={},H=Uf(Vf),Wf=Uf(false),Xf=Vf;function Yf(a,b){var c=a.type.contextTypes;if(!c)return Vf;var d=a.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===b)return d.__reactInternalMemoizedMaskedChildContext;var e={},f;for(f in c)e[f]=b[f];d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=b,a.__reactInternalMemoizedMaskedChildContext=e);return e}
function Zf(a){a=a.childContextTypes;return null!==a&&void 0!==a}function $f(){E(Wf);E(H);}function ag(a,b,c){if(H.current!==Vf)throw Error(p(168));G(H,b);G(Wf,c);}function bg(a,b,c){var d=a.stateNode;b=b.childContextTypes;if("function"!==typeof d.getChildContext)return c;d=d.getChildContext();for(var e in d)if(!(e in b))throw Error(p(108,Ra(a)||"Unknown",e));return A({},c,d)}
function cg(a){a=(a=a.stateNode)&&a.__reactInternalMemoizedMergedChildContext||Vf;Xf=H.current;G(H,a);G(Wf,Wf.current);return  true}function dg(a,b,c){var d=a.stateNode;if(!d)throw Error(p(169));c?(a=bg(a,b,Xf),d.__reactInternalMemoizedMergedChildContext=a,E(Wf),E(H),G(H,a)):E(Wf);G(Wf,c);}var eg=null,fg=false,gg=false;function hg(a){null===eg?eg=[a]:eg.push(a);}function ig(a){fg=true;hg(a);}
function jg(){if(!gg&&null!==eg){gg=true;var a=0,b=C;try{var c=eg;for(C=1;a<c.length;a++){var d=c[a];do d=d(!0);while(null!==d)}eg=null;fg=!1;}catch(e){throw null!==eg&&(eg=eg.slice(a+1)),ac(fc,jg),e;}finally{C=b,gg=false;}}return null}var kg=[],lg=0,mg=null,ng=0,og=[],pg=0,qg=null,rg=1,sg="";function tg(a,b){kg[lg++]=ng;kg[lg++]=mg;mg=a;ng=b;}
function ug(a,b,c){og[pg++]=rg;og[pg++]=sg;og[pg++]=qg;qg=a;var d=rg;a=sg;var e=32-oc(d)-1;d&=~(1<<e);c+=1;var f=32-oc(b)+e;if(30<f){var g=e-e%5;f=(d&(1<<g)-1).toString(32);d>>=g;e-=g;rg=1<<32-oc(b)+e|c<<e|d;sg=f+a;}else rg=1<<f|c<<e|d,sg=a;}function vg(a){null!==a.return&&(tg(a,1),ug(a,1,0));}function wg(a){for(;a===mg;)mg=kg[--lg],kg[lg]=null,ng=kg[--lg],kg[lg]=null;for(;a===qg;)qg=og[--pg],og[pg]=null,sg=og[--pg],og[pg]=null,rg=og[--pg],og[pg]=null;}var xg=null,yg=null,I=false,zg=null;
function Ag(a,b){var c=Bg(5,null,null,0);c.elementType="DELETED";c.stateNode=b;c.return=a;b=a.deletions;null===b?(a.deletions=[c],a.flags|=16):b.push(c);}
function Cg(a,b){switch(a.tag){case 5:var c=a.type;b=1!==b.nodeType||c.toLowerCase()!==b.nodeName.toLowerCase()?null:b;return null!==b?(a.stateNode=b,xg=a,yg=Lf(b.firstChild),true):false;case 6:return b=""===a.pendingProps||3!==b.nodeType?null:b,null!==b?(a.stateNode=b,xg=a,yg=null,true):false;case 13:return b=8!==b.nodeType?null:b,null!==b?(c=null!==qg?{id:rg,overflow:sg}:null,a.memoizedState={dehydrated:b,treeContext:c,retryLane:1073741824},c=Bg(18,null,null,0),c.stateNode=b,c.return=a,a.child=c,xg=a,yg=
null,true):false;default:return  false}}function Dg(a){return 0!==(a.mode&1)&&0===(a.flags&128)}function Eg(a){if(I){var b=yg;if(b){var c=b;if(!Cg(a,b)){if(Dg(a))throw Error(p(418));b=Lf(c.nextSibling);var d=xg;b&&Cg(a,b)?Ag(d,c):(a.flags=a.flags&-4097|2,I=false,xg=a);}}else {if(Dg(a))throw Error(p(418));a.flags=a.flags&-4097|2;I=false;xg=a;}}}function Fg(a){for(a=a.return;null!==a&&5!==a.tag&&3!==a.tag&&13!==a.tag;)a=a.return;xg=a;}
function Gg(a){if(a!==xg)return  false;if(!I)return Fg(a),I=true,false;var b;(b=3!==a.tag)&&!(b=5!==a.tag)&&(b=a.type,b="head"!==b&&"body"!==b&&!Ef(a.type,a.memoizedProps));if(b&&(b=yg)){if(Dg(a))throw Hg(),Error(p(418));for(;b;)Ag(a,b),b=Lf(b.nextSibling);}Fg(a);if(13===a.tag){a=a.memoizedState;a=null!==a?a.dehydrated:null;if(!a)throw Error(p(317));a:{a=a.nextSibling;for(b=0;a;){if(8===a.nodeType){var c=a.data;if("/$"===c){if(0===b){yg=Lf(a.nextSibling);break a}b--;}else "$"!==c&&"$!"!==c&&"$?"!==c||b++;}a=a.nextSibling;}yg=
null;}}else yg=xg?Lf(a.stateNode.nextSibling):null;return  true}function Hg(){for(var a=yg;a;)a=Lf(a.nextSibling);}function Ig(){yg=xg=null;I=false;}function Jg(a){null===zg?zg=[a]:zg.push(a);}var Kg=ua.ReactCurrentBatchConfig;
function Lg(a,b,c){a=c.ref;if(null!==a&&"function"!==typeof a&&"object"!==typeof a){if(c._owner){c=c._owner;if(c){if(1!==c.tag)throw Error(p(309));var d=c.stateNode;}if(!d)throw Error(p(147,a));var e=d,f=""+a;if(null!==b&&null!==b.ref&&"function"===typeof b.ref&&b.ref._stringRef===f)return b.ref;b=function(a){var b=e.refs;null===a?delete b[f]:b[f]=a;};b._stringRef=f;return b}if("string"!==typeof a)throw Error(p(284));if(!c._owner)throw Error(p(290,a));}return a}
function Mg(a,b){a=Object.prototype.toString.call(b);throw Error(p(31,"[object Object]"===a?"object with keys {"+Object.keys(b).join(", ")+"}":a));}function Ng(a){var b=a._init;return b(a._payload)}
function Og(a){function b(b,c){if(a){var d=b.deletions;null===d?(b.deletions=[c],b.flags|=16):d.push(c);}}function c(c,d){if(!a)return null;for(;null!==d;)b(c,d),d=d.sibling;return null}function d(a,b){for(a=new Map;null!==b;)null!==b.key?a.set(b.key,b):a.set(b.index,b),b=b.sibling;return a}function e(a,b){a=Pg(a,b);a.index=0;a.sibling=null;return a}function f(b,c,d){b.index=d;if(!a)return b.flags|=1048576,c;d=b.alternate;if(null!==d)return d=d.index,d<c?(b.flags|=2,c):d;b.flags|=2;return c}function g(b){a&&
null===b.alternate&&(b.flags|=2);return b}function h(a,b,c,d){if(null===b||6!==b.tag)return b=Qg(c,a.mode,d),b.return=a,b;b=e(b,c);b.return=a;return b}function k(a,b,c,d){var f=c.type;if(f===ya)return m(a,b,c.props.children,d,c.key);if(null!==b&&(b.elementType===f||"object"===typeof f&&null!==f&&f.$$typeof===Ha&&Ng(f)===b.type))return d=e(b,c.props),d.ref=Lg(a,b,c),d.return=a,d;d=Rg(c.type,c.key,c.props,null,a.mode,d);d.ref=Lg(a,b,c);d.return=a;return d}function l(a,b,c,d){if(null===b||4!==b.tag||
b.stateNode.containerInfo!==c.containerInfo||b.stateNode.implementation!==c.implementation)return b=Sg(c,a.mode,d),b.return=a,b;b=e(b,c.children||[]);b.return=a;return b}function m(a,b,c,d,f){if(null===b||7!==b.tag)return b=Tg(c,a.mode,d,f),b.return=a,b;b=e(b,c);b.return=a;return b}function q(a,b,c){if("string"===typeof b&&""!==b||"number"===typeof b)return b=Qg(""+b,a.mode,c),b.return=a,b;if("object"===typeof b&&null!==b){switch(b.$$typeof){case va:return c=Rg(b.type,b.key,b.props,null,a.mode,c),
c.ref=Lg(a,null,b),c.return=a,c;case wa:return b=Sg(b,a.mode,c),b.return=a,b;case Ha:var d=b._init;return q(a,d(b._payload),c)}if(eb(b)||Ka(b))return b=Tg(b,a.mode,c,null),b.return=a,b;Mg(a,b);}return null}function r(a,b,c,d){var e=null!==b?b.key:null;if("string"===typeof c&&""!==c||"number"===typeof c)return null!==e?null:h(a,b,""+c,d);if("object"===typeof c&&null!==c){switch(c.$$typeof){case va:return c.key===e?k(a,b,c,d):null;case wa:return c.key===e?l(a,b,c,d):null;case Ha:return e=c._init,r(a,
b,e(c._payload),d)}if(eb(c)||Ka(c))return null!==e?null:m(a,b,c,d,null);Mg(a,c);}return null}function y(a,b,c,d,e){if("string"===typeof d&&""!==d||"number"===typeof d)return a=a.get(c)||null,h(b,a,""+d,e);if("object"===typeof d&&null!==d){switch(d.$$typeof){case va:return a=a.get(null===d.key?c:d.key)||null,k(b,a,d,e);case wa:return a=a.get(null===d.key?c:d.key)||null,l(b,a,d,e);case Ha:var f=d._init;return y(a,b,c,f(d._payload),e)}if(eb(d)||Ka(d))return a=a.get(c)||null,m(b,a,d,e,null);Mg(b,d);}return null}
function n(e,g,h,k){for(var l=null,m=null,u=g,w=g=0,x=null;null!==u&&w<h.length;w++){u.index>w?(x=u,u=null):x=u.sibling;var n=r(e,u,h[w],k);if(null===n){null===u&&(u=x);break}a&&u&&null===n.alternate&&b(e,u);g=f(n,g,w);null===m?l=n:m.sibling=n;m=n;u=x;}if(w===h.length)return c(e,u),I&&tg(e,w),l;if(null===u){for(;w<h.length;w++)u=q(e,h[w],k),null!==u&&(g=f(u,g,w),null===m?l=u:m.sibling=u,m=u);I&&tg(e,w);return l}for(u=d(e,u);w<h.length;w++)x=y(u,e,w,h[w],k),null!==x&&(a&&null!==x.alternate&&u.delete(null===
x.key?w:x.key),g=f(x,g,w),null===m?l=x:m.sibling=x,m=x);a&&u.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function t(e,g,h,k){var l=Ka(h);if("function"!==typeof l)throw Error(p(150));h=l.call(h);if(null==h)throw Error(p(151));for(var u=l=null,m=g,w=g=0,x=null,n=h.next();null!==m&&!n.done;w++,n=h.next()){m.index>w?(x=m,m=null):x=m.sibling;var t=r(e,m,n.value,k);if(null===t){null===m&&(m=x);break}a&&m&&null===t.alternate&&b(e,m);g=f(t,g,w);null===u?l=t:u.sibling=t;u=t;m=x;}if(n.done)return c(e,
m),I&&tg(e,w),l;if(null===m){for(;!n.done;w++,n=h.next())n=q(e,n.value,k),null!==n&&(g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);I&&tg(e,w);return l}for(m=d(e,m);!n.done;w++,n=h.next())n=y(m,e,w,n.value,k),null!==n&&(a&&null!==n.alternate&&m.delete(null===n.key?w:n.key),g=f(n,g,w),null===u?l=n:u.sibling=n,u=n);a&&m.forEach(function(a){return b(e,a)});I&&tg(e,w);return l}function J(a,d,f,h){"object"===typeof f&&null!==f&&f.type===ya&&null===f.key&&(f=f.props.children);if("object"===typeof f&&null!==f){switch(f.$$typeof){case va:a:{for(var k=
f.key,l=d;null!==l;){if(l.key===k){k=f.type;if(k===ya){if(7===l.tag){c(a,l.sibling);d=e(l,f.props.children);d.return=a;a=d;break a}}else if(l.elementType===k||"object"===typeof k&&null!==k&&k.$$typeof===Ha&&Ng(k)===l.type){c(a,l.sibling);d=e(l,f.props);d.ref=Lg(a,l,f);d.return=a;a=d;break a}c(a,l);break}else b(a,l);l=l.sibling;}f.type===ya?(d=Tg(f.props.children,a.mode,h,f.key),d.return=a,a=d):(h=Rg(f.type,f.key,f.props,null,a.mode,h),h.ref=Lg(a,d,f),h.return=a,a=h);}return g(a);case wa:a:{for(l=f.key;null!==
d;){if(d.key===l)if(4===d.tag&&d.stateNode.containerInfo===f.containerInfo&&d.stateNode.implementation===f.implementation){c(a,d.sibling);d=e(d,f.children||[]);d.return=a;a=d;break a}else {c(a,d);break}else b(a,d);d=d.sibling;}d=Sg(f,a.mode,h);d.return=a;a=d;}return g(a);case Ha:return l=f._init,J(a,d,l(f._payload),h)}if(eb(f))return n(a,d,f,h);if(Ka(f))return t(a,d,f,h);Mg(a,f);}return "string"===typeof f&&""!==f||"number"===typeof f?(f=""+f,null!==d&&6===d.tag?(c(a,d.sibling),d=e(d,f),d.return=a,a=d):
(c(a,d),d=Qg(f,a.mode,h),d.return=a,a=d),g(a)):c(a,d)}return J}var Ug=Og(true),Vg=Og(false),Wg=Uf(null),Xg=null,Yg=null,Zg=null;function $g(){Zg=Yg=Xg=null;}function ah(a){var b=Wg.current;E(Wg);a._currentValue=b;}function bh(a,b,c){for(;null!==a;){var d=a.alternate;(a.childLanes&b)!==b?(a.childLanes|=b,null!==d&&(d.childLanes|=b)):null!==d&&(d.childLanes&b)!==b&&(d.childLanes|=b);if(a===c)break;a=a.return;}}
function ch(a,b){Xg=a;Zg=Yg=null;a=a.dependencies;null!==a&&null!==a.firstContext&&(0!==(a.lanes&b)&&(dh=true),a.firstContext=null);}function eh(a){var b=a._currentValue;if(Zg!==a)if(a={context:a,memoizedValue:b,next:null},null===Yg){if(null===Xg)throw Error(p(308));Yg=a;Xg.dependencies={lanes:0,firstContext:a};}else Yg=Yg.next=a;return b}var fh=null;function gh(a){null===fh?fh=[a]:fh.push(a);}
function hh(a,b,c,d){var e=b.interleaved;null===e?(c.next=c,gh(b)):(c.next=e.next,e.next=c);b.interleaved=c;return ih(a,d)}function ih(a,b){a.lanes|=b;var c=a.alternate;null!==c&&(c.lanes|=b);c=a;for(a=a.return;null!==a;)a.childLanes|=b,c=a.alternate,null!==c&&(c.childLanes|=b),c=a,a=a.return;return 3===c.tag?c.stateNode:null}var jh=false;function kh(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null};}
function lh(a,b){a=a.updateQueue;b.updateQueue===a&&(b.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,effects:a.effects});}function mh(a,b){return {eventTime:a,lane:b,tag:0,payload:null,callback:null,next:null}}
function nh(a,b,c){var d=a.updateQueue;if(null===d)return null;d=d.shared;if(0!==(K&2)){var e=d.pending;null===e?b.next=b:(b.next=e.next,e.next=b);d.pending=b;return ih(a,c)}e=d.interleaved;null===e?(b.next=b,gh(d)):(b.next=e.next,e.next=b);d.interleaved=b;return ih(a,c)}function oh(a,b,c){b=b.updateQueue;if(null!==b&&(b=b.shared,0!==(c&4194240))){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c);}}
function ph(a,b){var c=a.updateQueue,d=a.alternate;if(null!==d&&(d=d.updateQueue,c===d)){var e=null,f=null;c=c.firstBaseUpdate;if(null!==c){do{var g={eventTime:c.eventTime,lane:c.lane,tag:c.tag,payload:c.payload,callback:c.callback,next:null};null===f?e=f=g:f=f.next=g;c=c.next;}while(null!==c);null===f?e=f=b:f=f.next=b;}else e=f=b;c={baseState:d.baseState,firstBaseUpdate:e,lastBaseUpdate:f,shared:d.shared,effects:d.effects};a.updateQueue=c;return}a=c.lastBaseUpdate;null===a?c.firstBaseUpdate=b:a.next=
b;c.lastBaseUpdate=b;}
function qh(a,b,c,d){var e=a.updateQueue;jh=false;var f=e.firstBaseUpdate,g=e.lastBaseUpdate,h=e.shared.pending;if(null!==h){e.shared.pending=null;var k=h,l=k.next;k.next=null;null===g?f=l:g.next=l;g=k;var m=a.alternate;null!==m&&(m=m.updateQueue,h=m.lastBaseUpdate,h!==g&&(null===h?m.firstBaseUpdate=l:h.next=l,m.lastBaseUpdate=k));}if(null!==f){var q=e.baseState;g=0;m=l=k=null;h=f;do{var r=h.lane,y=h.eventTime;if((d&r)===r){null!==m&&(m=m.next={eventTime:y,lane:0,tag:h.tag,payload:h.payload,callback:h.callback,
next:null});a:{var n=a,t=h;r=b;y=c;switch(t.tag){case 1:n=t.payload;if("function"===typeof n){q=n.call(y,q,r);break a}q=n;break a;case 3:n.flags=n.flags&-65537|128;case 0:n=t.payload;r="function"===typeof n?n.call(y,q,r):n;if(null===r||void 0===r)break a;q=A({},q,r);break a;case 2:jh=true;}}null!==h.callback&&0!==h.lane&&(a.flags|=64,r=e.effects,null===r?e.effects=[h]:r.push(h));}else y={eventTime:y,lane:r,tag:h.tag,payload:h.payload,callback:h.callback,next:null},null===m?(l=m=y,k=q):m=m.next=y,g|=r;
h=h.next;if(null===h)if(h=e.shared.pending,null===h)break;else r=h,h=r.next,r.next=null,e.lastBaseUpdate=r,e.shared.pending=null;}while(1);null===m&&(k=q);e.baseState=k;e.firstBaseUpdate=l;e.lastBaseUpdate=m;b=e.shared.interleaved;if(null!==b){e=b;do g|=e.lane,e=e.next;while(e!==b)}else null===f&&(e.shared.lanes=0);rh|=g;a.lanes=g;a.memoizedState=q;}}
function sh(a,b,c){a=b.effects;b.effects=null;if(null!==a)for(b=0;b<a.length;b++){var d=a[b],e=d.callback;if(null!==e){d.callback=null;d=c;if("function"!==typeof e)throw Error(p(191,e));e.call(d);}}}var th={},uh=Uf(th),vh=Uf(th),wh=Uf(th);function xh(a){if(a===th)throw Error(p(174));return a}
function yh(a,b){G(wh,b);G(vh,a);G(uh,th);a=b.nodeType;switch(a){case 9:case 11:b=(b=b.documentElement)?b.namespaceURI:lb(null,"");break;default:a=8===a?b.parentNode:b,b=a.namespaceURI||null,a=a.tagName,b=lb(b,a);}E(uh);G(uh,b);}function zh(){E(uh);E(vh);E(wh);}function Ah(a){xh(wh.current);var b=xh(uh.current);var c=lb(b,a.type);b!==c&&(G(vh,a),G(uh,c));}function Bh(a){vh.current===a&&(E(uh),E(vh));}var L=Uf(0);
function Ch(a){for(var b=a;null!==b;){if(13===b.tag){var c=b.memoizedState;if(null!==c&&(c=c.dehydrated,null===c||"$?"===c.data||"$!"===c.data))return b}else if(19===b.tag&&void 0!==b.memoizedProps.revealOrder){if(0!==(b.flags&128))return b}else if(null!==b.child){b.child.return=b;b=b.child;continue}if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return null;b=b.return;}b.sibling.return=b.return;b=b.sibling;}return null}var Dh=[];
function Eh(){for(var a=0;a<Dh.length;a++)Dh[a]._workInProgressVersionPrimary=null;Dh.length=0;}var Fh=ua.ReactCurrentDispatcher,Gh=ua.ReactCurrentBatchConfig,Hh=0,M=null,N=null,O=null,Ih=false,Jh=false,Kh=0,Lh=0;function P(){throw Error(p(321));}function Mh(a,b){if(null===b)return  false;for(var c=0;c<b.length&&c<a.length;c++)if(!He(a[c],b[c]))return  false;return  true}
function Nh(a,b,c,d,e,f){Hh=f;M=b;b.memoizedState=null;b.updateQueue=null;b.lanes=0;Fh.current=null===a||null===a.memoizedState?Oh:Ph;a=c(d,e);if(Jh){f=0;do{Jh=false;Kh=0;if(25<=f)throw Error(p(301));f+=1;O=N=null;b.updateQueue=null;Fh.current=Qh;a=c(d,e);}while(Jh)}Fh.current=Rh;b=null!==N&&null!==N.next;Hh=0;O=N=M=null;Ih=false;if(b)throw Error(p(300));return a}function Sh(){var a=0!==Kh;Kh=0;return a}
function Th(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};null===O?M.memoizedState=O=a:O=O.next=a;return O}function Uh(){if(null===N){var a=M.alternate;a=null!==a?a.memoizedState:null;}else a=N.next;var b=null===O?M.memoizedState:O.next;if(null!==b)O=b,N=a;else {if(null===a)throw Error(p(310));N=a;a={memoizedState:N.memoizedState,baseState:N.baseState,baseQueue:N.baseQueue,queue:N.queue,next:null};null===O?M.memoizedState=O=a:O=O.next=a;}return O}
function Vh(a,b){return "function"===typeof b?b(a):b}
function Wh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=N,e=d.baseQueue,f=c.pending;if(null!==f){if(null!==e){var g=e.next;e.next=f.next;f.next=g;}d.baseQueue=e=f;c.pending=null;}if(null!==e){f=e.next;d=d.baseState;var h=g=null,k=null,l=f;do{var m=l.lane;if((Hh&m)===m)null!==k&&(k=k.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),d=l.hasEagerState?l.eagerState:a(d,l.action);else {var q={lane:m,action:l.action,hasEagerState:l.hasEagerState,
eagerState:l.eagerState,next:null};null===k?(h=k=q,g=d):k=k.next=q;M.lanes|=m;rh|=m;}l=l.next;}while(null!==l&&l!==f);null===k?g=d:k.next=h;He(d,b.memoizedState)||(dh=true);b.memoizedState=d;b.baseState=g;b.baseQueue=k;c.lastRenderedState=d;}a=c.interleaved;if(null!==a){e=a;do f=e.lane,M.lanes|=f,rh|=f,e=e.next;while(e!==a)}else null===e&&(c.lanes=0);return [b.memoizedState,c.dispatch]}
function Xh(a){var b=Uh(),c=b.queue;if(null===c)throw Error(p(311));c.lastRenderedReducer=a;var d=c.dispatch,e=c.pending,f=b.memoizedState;if(null!==e){c.pending=null;var g=e=e.next;do f=a(f,g.action),g=g.next;while(g!==e);He(f,b.memoizedState)||(dh=true);b.memoizedState=f;null===b.baseQueue&&(b.baseState=f);c.lastRenderedState=f;}return [f,d]}function Yh(){}
function Zh(a,b){var c=M,d=Uh(),e=b(),f=!He(d.memoizedState,e);f&&(d.memoizedState=e,dh=true);d=d.queue;$h(ai.bind(null,c,d,a),[a]);if(d.getSnapshot!==b||f||null!==O&&O.memoizedState.tag&1){c.flags|=2048;bi(9,ci.bind(null,c,d,e,b),void 0,null);if(null===Q)throw Error(p(349));0!==(Hh&30)||di(c,b,e);}return e}function di(a,b,c){a.flags|=16384;a={getSnapshot:b,value:c};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.stores=[a]):(c=b.stores,null===c?b.stores=[a]:c.push(a));}
function ci(a,b,c,d){b.value=c;b.getSnapshot=d;ei(b)&&fi(a);}function ai(a,b,c){return c(function(){ei(b)&&fi(a);})}function ei(a){var b=a.getSnapshot;a=a.value;try{var c=b();return !He(a,c)}catch(d){return  true}}function fi(a){var b=ih(a,1);null!==b&&gi(b,a,1,-1);}
function hi(a){var b=Th();"function"===typeof a&&(a=a());b.memoizedState=b.baseState=a;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Vh,lastRenderedState:a};b.queue=a;a=a.dispatch=ii.bind(null,M,a);return [b.memoizedState,a]}
function bi(a,b,c,d){a={tag:a,create:b,destroy:c,deps:d,next:null};b=M.updateQueue;null===b?(b={lastEffect:null,stores:null},M.updateQueue=b,b.lastEffect=a.next=a):(c=b.lastEffect,null===c?b.lastEffect=a.next=a:(d=c.next,c.next=a,a.next=d,b.lastEffect=a));return a}function ji(){return Uh().memoizedState}function ki(a,b,c,d){var e=Th();M.flags|=a;e.memoizedState=bi(1|b,c,void 0,void 0===d?null:d);}
function li(a,b,c,d){var e=Uh();d=void 0===d?null:d;var f=void 0;if(null!==N){var g=N.memoizedState;f=g.destroy;if(null!==d&&Mh(d,g.deps)){e.memoizedState=bi(b,c,f,d);return}}M.flags|=a;e.memoizedState=bi(1|b,c,f,d);}function mi(a,b){return ki(8390656,8,a,b)}function $h(a,b){return li(2048,8,a,b)}function ni(a,b){return li(4,2,a,b)}function oi(a,b){return li(4,4,a,b)}
function pi(a,b){if("function"===typeof b)return a=a(),b(a),function(){b(null);};if(null!==b&&void 0!==b)return a=a(),b.current=a,function(){b.current=null;}}function qi(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return li(4,4,pi.bind(null,b,a),c)}function ri(){}function si(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];c.memoizedState=[a,b];return a}
function ti(a,b){var c=Uh();b=void 0===b?null:b;var d=c.memoizedState;if(null!==d&&null!==b&&Mh(b,d[1]))return d[0];a=a();c.memoizedState=[a,b];return a}function ui(a,b,c){if(0===(Hh&21))return a.baseState&&(a.baseState=false,dh=true),a.memoizedState=c;He(c,b)||(c=yc(),M.lanes|=c,rh|=c,a.baseState=true);return b}function vi(a,b){var c=C;C=0!==c&&4>c?c:4;a(true);var d=Gh.transition;Gh.transition={};try{a(!1),b();}finally{C=c,Gh.transition=d;}}function wi(){return Uh().memoizedState}
function xi(a,b,c){var d=yi(a);c={lane:d,action:c,hasEagerState:false,eagerState:null,next:null};if(zi(a))Ai(b,c);else if(c=hh(a,b,c,d),null!==c){var e=R();gi(c,a,d,e);Bi(c,b,d);}}
function ii(a,b,c){var d=yi(a),e={lane:d,action:c,hasEagerState:false,eagerState:null,next:null};if(zi(a))Ai(b,e);else {var f=a.alternate;if(0===a.lanes&&(null===f||0===f.lanes)&&(f=b.lastRenderedReducer,null!==f))try{var g=b.lastRenderedState,h=f(g,c);e.hasEagerState=!0;e.eagerState=h;if(He(h,g)){var k=b.interleaved;null===k?(e.next=e,gh(b)):(e.next=k.next,k.next=e);b.interleaved=e;return}}catch(l){}finally{}c=hh(a,b,e,d);null!==c&&(e=R(),gi(c,a,d,e),Bi(c,b,d));}}
function zi(a){var b=a.alternate;return a===M||null!==b&&b===M}function Ai(a,b){Jh=Ih=true;var c=a.pending;null===c?b.next=b:(b.next=c.next,c.next=b);a.pending=b;}function Bi(a,b,c){if(0!==(c&4194240)){var d=b.lanes;d&=a.pendingLanes;c|=d;b.lanes=c;Cc(a,c);}}
var Rh={readContext:eh,useCallback:P,useContext:P,useEffect:P,useImperativeHandle:P,useInsertionEffect:P,useLayoutEffect:P,useMemo:P,useReducer:P,useRef:P,useState:P,useDebugValue:P,useDeferredValue:P,useTransition:P,useMutableSource:P,useSyncExternalStore:P,useId:P,unstable_isNewReconciler:false},Oh={readContext:eh,useCallback:function(a,b){Th().memoizedState=[a,void 0===b?null:b];return a},useContext:eh,useEffect:mi,useImperativeHandle:function(a,b,c){c=null!==c&&void 0!==c?c.concat([a]):null;return ki(4194308,
4,pi.bind(null,b,a),c)},useLayoutEffect:function(a,b){return ki(4194308,4,a,b)},useInsertionEffect:function(a,b){return ki(4,2,a,b)},useMemo:function(a,b){var c=Th();b=void 0===b?null:b;a=a();c.memoizedState=[a,b];return a},useReducer:function(a,b,c){var d=Th();b=void 0!==c?c(b):b;d.memoizedState=d.baseState=b;a={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:b};d.queue=a;a=a.dispatch=xi.bind(null,M,a);return [d.memoizedState,a]},useRef:function(a){var b=
Th();a={current:a};return b.memoizedState=a},useState:hi,useDebugValue:ri,useDeferredValue:function(a){return Th().memoizedState=a},useTransition:function(){var a=hi(false),b=a[0];a=vi.bind(null,a[1]);Th().memoizedState=a;return [b,a]},useMutableSource:function(){},useSyncExternalStore:function(a,b,c){var d=M,e=Th();if(I){if(void 0===c)throw Error(p(407));c=c();}else {c=b();if(null===Q)throw Error(p(349));0!==(Hh&30)||di(d,b,c);}e.memoizedState=c;var f={value:c,getSnapshot:b};e.queue=f;mi(ai.bind(null,d,
f,a),[a]);d.flags|=2048;bi(9,ci.bind(null,d,f,c,b),void 0,null);return c},useId:function(){var a=Th(),b=Q.identifierPrefix;if(I){var c=sg;var d=rg;c=(d&~(1<<32-oc(d)-1)).toString(32)+c;b=":"+b+"R"+c;c=Kh++;0<c&&(b+="H"+c.toString(32));b+=":";}else c=Lh++,b=":"+b+"r"+c.toString(32)+":";return a.memoizedState=b},unstable_isNewReconciler:false},Ph={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Wh,useRef:ji,useState:function(){return Wh(Vh)},
useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return ui(b,N.memoizedState,a)},useTransition:function(){var a=Wh(Vh)[0],b=Uh().memoizedState;return [a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:false},Qh={readContext:eh,useCallback:si,useContext:eh,useEffect:$h,useImperativeHandle:qi,useInsertionEffect:ni,useLayoutEffect:oi,useMemo:ti,useReducer:Xh,useRef:ji,useState:function(){return Xh(Vh)},useDebugValue:ri,useDeferredValue:function(a){var b=Uh();return null===
N?b.memoizedState=a:ui(b,N.memoizedState,a)},useTransition:function(){var a=Xh(Vh)[0],b=Uh().memoizedState;return [a,b]},useMutableSource:Yh,useSyncExternalStore:Zh,useId:wi,unstable_isNewReconciler:false};function Ci(a,b){if(a&&a.defaultProps){b=A({},b);a=a.defaultProps;for(var c in a) void 0===b[c]&&(b[c]=a[c]);return b}return b}function Di(a,b,c,d){b=a.memoizedState;c=c(d,b);c=null===c||void 0===c?b:A({},b,c);a.memoizedState=c;0===a.lanes&&(a.updateQueue.baseState=c);}
var Ei={isMounted:function(a){return (a=a._reactInternals)?Vb(a)===a:false},enqueueSetState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e));},enqueueReplaceState:function(a,b,c){a=a._reactInternals;var d=R(),e=yi(a),f=mh(d,e);f.tag=1;f.payload=b;void 0!==c&&null!==c&&(f.callback=c);b=nh(a,f,e);null!==b&&(gi(b,a,e,d),oh(b,a,e));},enqueueForceUpdate:function(a,b){a=a._reactInternals;var c=R(),d=
yi(a),e=mh(c,d);e.tag=2;void 0!==b&&null!==b&&(e.callback=b);b=nh(a,e,d);null!==b&&(gi(b,a,d,c),oh(b,a,d));}};function Fi(a,b,c,d,e,f,g){a=a.stateNode;return "function"===typeof a.shouldComponentUpdate?a.shouldComponentUpdate(d,f,g):b.prototype&&b.prototype.isPureReactComponent?!Ie(c,d)||!Ie(e,f):true}
function Gi(a,b,c){var d=false,e=Vf;var f=b.contextType;"object"===typeof f&&null!==f?f=eh(f):(e=Zf(b)?Xf:H.current,d=b.contextTypes,f=(d=null!==d&&void 0!==d)?Yf(a,e):Vf);b=new b(c,f);a.memoizedState=null!==b.state&&void 0!==b.state?b.state:null;b.updater=Ei;a.stateNode=b;b._reactInternals=a;d&&(a=a.stateNode,a.__reactInternalMemoizedUnmaskedChildContext=e,a.__reactInternalMemoizedMaskedChildContext=f);return b}
function Hi(a,b,c,d){a=b.state;"function"===typeof b.componentWillReceiveProps&&b.componentWillReceiveProps(c,d);"function"===typeof b.UNSAFE_componentWillReceiveProps&&b.UNSAFE_componentWillReceiveProps(c,d);b.state!==a&&Ei.enqueueReplaceState(b,b.state,null);}
function Ii(a,b,c,d){var e=a.stateNode;e.props=c;e.state=a.memoizedState;e.refs={};kh(a);var f=b.contextType;"object"===typeof f&&null!==f?e.context=eh(f):(f=Zf(b)?Xf:H.current,e.context=Yf(a,f));e.state=a.memoizedState;f=b.getDerivedStateFromProps;"function"===typeof f&&(Di(a,b,f,c),e.state=a.memoizedState);"function"===typeof b.getDerivedStateFromProps||"function"===typeof e.getSnapshotBeforeUpdate||"function"!==typeof e.UNSAFE_componentWillMount&&"function"!==typeof e.componentWillMount||(b=e.state,
"function"===typeof e.componentWillMount&&e.componentWillMount(),"function"===typeof e.UNSAFE_componentWillMount&&e.UNSAFE_componentWillMount(),b!==e.state&&Ei.enqueueReplaceState(e,e.state,null),qh(a,c,e,d),e.state=a.memoizedState);"function"===typeof e.componentDidMount&&(a.flags|=4194308);}function Ji(a,b){try{var c="",d=b;do c+=Pa(d),d=d.return;while(d);var e=c;}catch(f){e="\nError generating stack: "+f.message+"\n"+f.stack;}return {value:a,source:b,stack:e,digest:null}}
function Ki(a,b,c){return {value:a,source:null,stack:null!=c?c:null,digest:null!=b?b:null}}function Li(a,b){try{console.error(b.value);}catch(c){setTimeout(function(){throw c;});}}var Mi="function"===typeof WeakMap?WeakMap:Map;function Ni(a,b,c){c=mh(-1,c);c.tag=3;c.payload={element:null};var d=b.value;c.callback=function(){Oi||(Oi=true,Pi=d);Li(a,b);};return c}
function Qi(a,b,c){c=mh(-1,c);c.tag=3;var d=a.type.getDerivedStateFromError;if("function"===typeof d){var e=b.value;c.payload=function(){return d(e)};c.callback=function(){Li(a,b);};}var f=a.stateNode;null!==f&&"function"===typeof f.componentDidCatch&&(c.callback=function(){Li(a,b);"function"!==typeof d&&(null===Ri?Ri=new Set([this]):Ri.add(this));var c=b.stack;this.componentDidCatch(b.value,{componentStack:null!==c?c:""});});return c}
function Si(a,b,c){var d=a.pingCache;if(null===d){d=a.pingCache=new Mi;var e=new Set;d.set(b,e);}else e=d.get(b),void 0===e&&(e=new Set,d.set(b,e));e.has(c)||(e.add(c),a=Ti.bind(null,a,b,c),b.then(a,a));}function Ui(a){do{var b;if(b=13===a.tag)b=a.memoizedState,b=null!==b?null!==b.dehydrated?true:false:true;if(b)return a;a=a.return;}while(null!==a);return null}
function Vi(a,b,c,d,e){if(0===(a.mode&1))return a===b?a.flags|=65536:(a.flags|=128,c.flags|=131072,c.flags&=-52805,1===c.tag&&(null===c.alternate?c.tag=17:(b=mh(-1,1),b.tag=2,nh(c,b,1))),c.lanes|=1),a;a.flags|=65536;a.lanes=e;return a}var Wi=ua.ReactCurrentOwner,dh=false;function Xi(a,b,c,d){b.child=null===a?Vg(b,null,c,d):Ug(b,a.child,c,d);}
function Yi(a,b,c,d,e){c=c.render;var f=b.ref;ch(b,e);d=Nh(a,b,c,d,f,e);c=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&c&&vg(b);b.flags|=1;Xi(a,b,d,e);return b.child}
function $i(a,b,c,d,e){if(null===a){var f=c.type;if("function"===typeof f&&!aj(f)&&void 0===f.defaultProps&&null===c.compare&&void 0===c.defaultProps)return b.tag=15,b.type=f,bj(a,b,f,d,e);a=Rg(c.type,null,d,b,b.mode,e);a.ref=b.ref;a.return=b;return b.child=a}f=a.child;if(0===(a.lanes&e)){var g=f.memoizedProps;c=c.compare;c=null!==c?c:Ie;if(c(g,d)&&a.ref===b.ref)return Zi(a,b,e)}b.flags|=1;a=Pg(f,d);a.ref=b.ref;a.return=b;return b.child=a}
function bj(a,b,c,d,e){if(null!==a){var f=a.memoizedProps;if(Ie(f,d)&&a.ref===b.ref)if(dh=false,b.pendingProps=d=f,0!==(a.lanes&e))0!==(a.flags&131072)&&(dh=true);else return b.lanes=a.lanes,Zi(a,b,e)}return cj(a,b,c,d,e)}
function dj(a,b,c){var d=b.pendingProps,e=d.children,f=null!==a?a.memoizedState:null;if("hidden"===d.mode)if(0===(b.mode&1))b.memoizedState={baseLanes:0,cachePool:null,transitions:null},G(ej,fj),fj|=c;else {if(0===(c&1073741824))return a=null!==f?f.baseLanes|c:c,b.lanes=b.childLanes=1073741824,b.memoizedState={baseLanes:a,cachePool:null,transitions:null},b.updateQueue=null,G(ej,fj),fj|=a,null;b.memoizedState={baseLanes:0,cachePool:null,transitions:null};d=null!==f?f.baseLanes:c;G(ej,fj);fj|=d;}else null!==
f?(d=f.baseLanes|c,b.memoizedState=null):d=c,G(ej,fj),fj|=d;Xi(a,b,e,c);return b.child}function gj(a,b){var c=b.ref;if(null===a&&null!==c||null!==a&&a.ref!==c)b.flags|=512,b.flags|=2097152;}function cj(a,b,c,d,e){var f=Zf(c)?Xf:H.current;f=Yf(b,f);ch(b,e);c=Nh(a,b,c,d,f,e);d=Sh();if(null!==a&&!dh)return b.updateQueue=a.updateQueue,b.flags&=-2053,a.lanes&=~e,Zi(a,b,e);I&&d&&vg(b);b.flags|=1;Xi(a,b,c,e);return b.child}
function hj(a,b,c,d,e){if(Zf(c)){var f=true;cg(b);}else f=false;ch(b,e);if(null===b.stateNode)ij(a,b),Gi(b,c,d),Ii(b,c,d,e),d=true;else if(null===a){var g=b.stateNode,h=b.memoizedProps;g.props=h;var k=g.context,l=c.contextType;"object"===typeof l&&null!==l?l=eh(l):(l=Zf(c)?Xf:H.current,l=Yf(b,l));var m=c.getDerivedStateFromProps,q="function"===typeof m||"function"===typeof g.getSnapshotBeforeUpdate;q||"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||
(h!==d||k!==l)&&Hi(b,g,d,l);jh=false;var r=b.memoizedState;g.state=r;qh(b,d,g,e);k=b.memoizedState;h!==d||r!==k||Wf.current||jh?("function"===typeof m&&(Di(b,c,m,d),k=b.memoizedState),(h=jh||Fi(b,c,h,d,r,k,l))?(q||"function"!==typeof g.UNSAFE_componentWillMount&&"function"!==typeof g.componentWillMount||("function"===typeof g.componentWillMount&&g.componentWillMount(),"function"===typeof g.UNSAFE_componentWillMount&&g.UNSAFE_componentWillMount()),"function"===typeof g.componentDidMount&&(b.flags|=4194308)):
("function"===typeof g.componentDidMount&&(b.flags|=4194308),b.memoizedProps=d,b.memoizedState=k),g.props=d,g.state=k,g.context=l,d=h):("function"===typeof g.componentDidMount&&(b.flags|=4194308),d=false);}else {g=b.stateNode;lh(a,b);h=b.memoizedProps;l=b.type===b.elementType?h:Ci(b.type,h);g.props=l;q=b.pendingProps;r=g.context;k=c.contextType;"object"===typeof k&&null!==k?k=eh(k):(k=Zf(c)?Xf:H.current,k=Yf(b,k));var y=c.getDerivedStateFromProps;(m="function"===typeof y||"function"===typeof g.getSnapshotBeforeUpdate)||
"function"!==typeof g.UNSAFE_componentWillReceiveProps&&"function"!==typeof g.componentWillReceiveProps||(h!==q||r!==k)&&Hi(b,g,d,k);jh=false;r=b.memoizedState;g.state=r;qh(b,d,g,e);var n=b.memoizedState;h!==q||r!==n||Wf.current||jh?("function"===typeof y&&(Di(b,c,y,d),n=b.memoizedState),(l=jh||Fi(b,c,l,d,r,n,k)||false)?(m||"function"!==typeof g.UNSAFE_componentWillUpdate&&"function"!==typeof g.componentWillUpdate||("function"===typeof g.componentWillUpdate&&g.componentWillUpdate(d,n,k),"function"===typeof g.UNSAFE_componentWillUpdate&&
g.UNSAFE_componentWillUpdate(d,n,k)),"function"===typeof g.componentDidUpdate&&(b.flags|=4),"function"===typeof g.getSnapshotBeforeUpdate&&(b.flags|=1024)):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),b.memoizedProps=d,b.memoizedState=n),g.props=d,g.state=n,g.context=k,d=l):("function"!==typeof g.componentDidUpdate||h===a.memoizedProps&&r===
a.memoizedState||(b.flags|=4),"function"!==typeof g.getSnapshotBeforeUpdate||h===a.memoizedProps&&r===a.memoizedState||(b.flags|=1024),d=false);}return jj(a,b,c,d,f,e)}
function jj(a,b,c,d,e,f){gj(a,b);var g=0!==(b.flags&128);if(!d&&!g)return e&&dg(b,c,false),Zi(a,b,f);d=b.stateNode;Wi.current=b;var h=g&&"function"!==typeof c.getDerivedStateFromError?null:d.render();b.flags|=1;null!==a&&g?(b.child=Ug(b,a.child,null,f),b.child=Ug(b,null,h,f)):Xi(a,b,h,f);b.memoizedState=d.state;e&&dg(b,c,true);return b.child}function kj(a){var b=a.stateNode;b.pendingContext?ag(a,b.pendingContext,b.pendingContext!==b.context):b.context&&ag(a,b.context,false);yh(a,b.containerInfo);}
function lj(a,b,c,d,e){Ig();Jg(e);b.flags|=256;Xi(a,b,c,d);return b.child}var mj={dehydrated:null,treeContext:null,retryLane:0};function nj(a){return {baseLanes:a,cachePool:null,transitions:null}}
function oj(a,b,c){var d=b.pendingProps,e=L.current,f=false,g=0!==(b.flags&128),h;(h=g)||(h=null!==a&&null===a.memoizedState?false:0!==(e&2));if(h)f=true,b.flags&=-129;else if(null===a||null!==a.memoizedState)e|=1;G(L,e&1);if(null===a){Eg(b);a=b.memoizedState;if(null!==a&&(a=a.dehydrated,null!==a))return 0===(b.mode&1)?b.lanes=1:"$!"===a.data?b.lanes=8:b.lanes=1073741824,null;g=d.children;a=d.fallback;return f?(d=b.mode,f=b.child,g={mode:"hidden",children:g},0===(d&1)&&null!==f?(f.childLanes=0,f.pendingProps=
g):f=pj(g,d,0,null),a=Tg(a,d,c,null),f.return=b,a.return=b,f.sibling=a,b.child=f,b.child.memoizedState=nj(c),b.memoizedState=mj,a):qj(b,g)}e=a.memoizedState;if(null!==e&&(h=e.dehydrated,null!==h))return rj(a,b,g,d,h,e,c);if(f){f=d.fallback;g=b.mode;e=a.child;h=e.sibling;var k={mode:"hidden",children:d.children};0===(g&1)&&b.child!==e?(d=b.child,d.childLanes=0,d.pendingProps=k,b.deletions=null):(d=Pg(e,k),d.subtreeFlags=e.subtreeFlags&14680064);null!==h?f=Pg(h,f):(f=Tg(f,g,c,null),f.flags|=2);f.return=
b;d.return=b;d.sibling=f;b.child=d;d=f;f=b.child;g=a.child.memoizedState;g=null===g?nj(c):{baseLanes:g.baseLanes|c,cachePool:null,transitions:g.transitions};f.memoizedState=g;f.childLanes=a.childLanes&~c;b.memoizedState=mj;return d}f=a.child;a=f.sibling;d=Pg(f,{mode:"visible",children:d.children});0===(b.mode&1)&&(d.lanes=c);d.return=b;d.sibling=null;null!==a&&(c=b.deletions,null===c?(b.deletions=[a],b.flags|=16):c.push(a));b.child=d;b.memoizedState=null;return d}
function qj(a,b){b=pj({mode:"visible",children:b},a.mode,0,null);b.return=a;return a.child=b}function sj(a,b,c,d){null!==d&&Jg(d);Ug(b,a.child,null,c);a=qj(b,b.pendingProps.children);a.flags|=2;b.memoizedState=null;return a}
function rj(a,b,c,d,e,f,g){if(c){if(b.flags&256)return b.flags&=-257,d=Ki(Error(p(422))),sj(a,b,g,d);if(null!==b.memoizedState)return b.child=a.child,b.flags|=128,null;f=d.fallback;e=b.mode;d=pj({mode:"visible",children:d.children},e,0,null);f=Tg(f,e,g,null);f.flags|=2;d.return=b;f.return=b;d.sibling=f;b.child=d;0!==(b.mode&1)&&Ug(b,a.child,null,g);b.child.memoizedState=nj(g);b.memoizedState=mj;return f}if(0===(b.mode&1))return sj(a,b,g,null);if("$!"===e.data){d=e.nextSibling&&e.nextSibling.dataset;
if(d)var h=d.dgst;d=h;f=Error(p(419));d=Ki(f,d,void 0);return sj(a,b,g,d)}h=0!==(g&a.childLanes);if(dh||h){d=Q;if(null!==d){switch(g&-g){case 4:e=2;break;case 16:e=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:e=32;break;case 536870912:e=268435456;break;default:e=0;}e=0!==(e&(d.suspendedLanes|g))?0:e;
0!==e&&e!==f.retryLane&&(f.retryLane=e,ih(a,e),gi(d,a,e,-1));}tj();d=Ki(Error(p(421)));return sj(a,b,g,d)}if("$?"===e.data)return b.flags|=128,b.child=a.child,b=uj.bind(null,a),e._reactRetry=b,null;a=f.treeContext;yg=Lf(e.nextSibling);xg=b;I=true;zg=null;null!==a&&(og[pg++]=rg,og[pg++]=sg,og[pg++]=qg,rg=a.id,sg=a.overflow,qg=b);b=qj(b,d.children);b.flags|=4096;return b}function vj(a,b,c){a.lanes|=b;var d=a.alternate;null!==d&&(d.lanes|=b);bh(a.return,b,c);}
function wj(a,b,c,d,e){var f=a.memoizedState;null===f?a.memoizedState={isBackwards:b,rendering:null,renderingStartTime:0,last:d,tail:c,tailMode:e}:(f.isBackwards=b,f.rendering=null,f.renderingStartTime=0,f.last=d,f.tail=c,f.tailMode=e);}
function xj(a,b,c){var d=b.pendingProps,e=d.revealOrder,f=d.tail;Xi(a,b,d.children,c);d=L.current;if(0!==(d&2))d=d&1|2,b.flags|=128;else {if(null!==a&&0!==(a.flags&128))a:for(a=b.child;null!==a;){if(13===a.tag)null!==a.memoizedState&&vj(a,c,b);else if(19===a.tag)vj(a,c,b);else if(null!==a.child){a.child.return=a;a=a.child;continue}if(a===b)break a;for(;null===a.sibling;){if(null===a.return||a.return===b)break a;a=a.return;}a.sibling.return=a.return;a=a.sibling;}d&=1;}G(L,d);if(0===(b.mode&1))b.memoizedState=
null;else switch(e){case "forwards":c=b.child;for(e=null;null!==c;)a=c.alternate,null!==a&&null===Ch(a)&&(e=c),c=c.sibling;c=e;null===c?(e=b.child,b.child=null):(e=c.sibling,c.sibling=null);wj(b,false,e,c,f);break;case "backwards":c=null;e=b.child;for(b.child=null;null!==e;){a=e.alternate;if(null!==a&&null===Ch(a)){b.child=e;break}a=e.sibling;e.sibling=c;c=e;e=a;}wj(b,true,c,null,f);break;case "together":wj(b,false,null,null,void 0);break;default:b.memoizedState=null;}return b.child}
function ij(a,b){0===(b.mode&1)&&null!==a&&(a.alternate=null,b.alternate=null,b.flags|=2);}function Zi(a,b,c){null!==a&&(b.dependencies=a.dependencies);rh|=b.lanes;if(0===(c&b.childLanes))return null;if(null!==a&&b.child!==a.child)throw Error(p(153));if(null!==b.child){a=b.child;c=Pg(a,a.pendingProps);b.child=c;for(c.return=b;null!==a.sibling;)a=a.sibling,c=c.sibling=Pg(a,a.pendingProps),c.return=b;c.sibling=null;}return b.child}
function yj(a,b,c){switch(b.tag){case 3:kj(b);Ig();break;case 5:Ah(b);break;case 1:Zf(b.type)&&cg(b);break;case 4:yh(b,b.stateNode.containerInfo);break;case 10:var d=b.type._context,e=b.memoizedProps.value;G(Wg,d._currentValue);d._currentValue=e;break;case 13:d=b.memoizedState;if(null!==d){if(null!==d.dehydrated)return G(L,L.current&1),b.flags|=128,null;if(0!==(c&b.child.childLanes))return oj(a,b,c);G(L,L.current&1);a=Zi(a,b,c);return null!==a?a.sibling:null}G(L,L.current&1);break;case 19:d=0!==(c&
b.childLanes);if(0!==(a.flags&128)){if(d)return xj(a,b,c);b.flags|=128;}e=b.memoizedState;null!==e&&(e.rendering=null,e.tail=null,e.lastEffect=null);G(L,L.current);if(d)break;else return null;case 22:case 23:return b.lanes=0,dj(a,b,c)}return Zi(a,b,c)}var zj,Aj,Bj,Cj;
zj=function(a,b){for(var c=b.child;null!==c;){if(5===c.tag||6===c.tag)a.appendChild(c.stateNode);else if(4!==c.tag&&null!==c.child){c.child.return=c;c=c.child;continue}if(c===b)break;for(;null===c.sibling;){if(null===c.return||c.return===b)return;c=c.return;}c.sibling.return=c.return;c=c.sibling;}};Aj=function(){};
Bj=function(a,b,c,d){var e=a.memoizedProps;if(e!==d){a=b.stateNode;xh(uh.current);var f=null;switch(c){case "input":e=Ya(a,e);d=Ya(a,d);f=[];break;case "select":e=A({},e,{value:void 0});d=A({},d,{value:void 0});f=[];break;case "textarea":e=gb(a,e);d=gb(a,d);f=[];break;default:"function"!==typeof e.onClick&&"function"===typeof d.onClick&&(a.onclick=Bf);}ub(c,d);var g;c=null;for(l in e)if(!d.hasOwnProperty(l)&&e.hasOwnProperty(l)&&null!=e[l])if("style"===l){var h=e[l];for(g in h)h.hasOwnProperty(g)&&
(c||(c={}),c[g]="");}else "dangerouslySetInnerHTML"!==l&&"children"!==l&&"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&"autoFocus"!==l&&(ea.hasOwnProperty(l)?f||(f=[]):(f=f||[]).push(l,null));for(l in d){var k=d[l];h=null!=e?e[l]:void 0;if(d.hasOwnProperty(l)&&k!==h&&(null!=k||null!=h))if("style"===l)if(h){for(g in h)!h.hasOwnProperty(g)||k&&k.hasOwnProperty(g)||(c||(c={}),c[g]="");for(g in k)k.hasOwnProperty(g)&&h[g]!==k[g]&&(c||(c={}),c[g]=k[g]);}else c||(f||(f=[]),f.push(l,
c)),c=k;else "dangerouslySetInnerHTML"===l?(k=k?k.__html:void 0,h=h?h.__html:void 0,null!=k&&h!==k&&(f=f||[]).push(l,k)):"children"===l?"string"!==typeof k&&"number"!==typeof k||(f=f||[]).push(l,""+k):"suppressContentEditableWarning"!==l&&"suppressHydrationWarning"!==l&&(ea.hasOwnProperty(l)?(null!=k&&"onScroll"===l&&D("scroll",a),f||h===k||(f=[])):(f=f||[]).push(l,k));}c&&(f=f||[]).push("style",c);var l=f;if(b.updateQueue=l)b.flags|=4;}};Cj=function(a,b,c,d){c!==d&&(b.flags|=4);};
function Dj(a,b){if(!I)switch(a.tailMode){case "hidden":b=a.tail;for(var c=null;null!==b;)null!==b.alternate&&(c=b),b=b.sibling;null===c?a.tail=null:c.sibling=null;break;case "collapsed":c=a.tail;for(var d=null;null!==c;)null!==c.alternate&&(d=c),c=c.sibling;null===d?b||null===a.tail?a.tail=null:a.tail.sibling=null:d.sibling=null;}}
function S(a){var b=null!==a.alternate&&a.alternate.child===a.child,c=0,d=0;if(b)for(var e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags&14680064,d|=e.flags&14680064,e.return=a,e=e.sibling;else for(e=a.child;null!==e;)c|=e.lanes|e.childLanes,d|=e.subtreeFlags,d|=e.flags,e.return=a,e=e.sibling;a.subtreeFlags|=d;a.childLanes=c;return b}
function Ej(a,b,c){var d=b.pendingProps;wg(b);switch(b.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return S(b),null;case 1:return Zf(b.type)&&$f(),S(b),null;case 3:d=b.stateNode;zh();E(Wf);E(H);Eh();d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null);if(null===a||null===a.child)Gg(b)?b.flags|=4:null===a||a.memoizedState.isDehydrated&&0===(b.flags&256)||(b.flags|=1024,null!==zg&&(Fj(zg),zg=null));Aj(a,b);S(b);return null;case 5:Bh(b);var e=xh(wh.current);
c=b.type;if(null!==a&&null!=b.stateNode)Bj(a,b,c,d,e),a.ref!==b.ref&&(b.flags|=512,b.flags|=2097152);else {if(!d){if(null===b.stateNode)throw Error(p(166));S(b);return null}a=xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.type;var f=b.memoizedProps;d[Of]=b;d[Pf]=f;a=0!==(b.mode&1);switch(c){case "dialog":D("cancel",d);D("close",d);break;case "iframe":case "object":case "embed":D("load",d);break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],d);break;case "source":D("error",d);break;case "img":case "image":case "link":D("error",
d);D("load",d);break;case "details":D("toggle",d);break;case "input":Za(d,f);D("invalid",d);break;case "select":d._wrapperState={wasMultiple:!!f.multiple};D("invalid",d);break;case "textarea":hb(d,f),D("invalid",d);}ub(c,f);e=null;for(var g in f)if(f.hasOwnProperty(g)){var h=f[g];"children"===g?"string"===typeof h?d.textContent!==h&&(true!==f.suppressHydrationWarning&&Af(d.textContent,h,a),e=["children",h]):"number"===typeof h&&d.textContent!==""+h&&(true!==f.suppressHydrationWarning&&Af(d.textContent,
h,a),e=["children",""+h]):ea.hasOwnProperty(g)&&null!=h&&"onScroll"===g&&D("scroll",d);}switch(c){case "input":Va(d);db(d,f,true);break;case "textarea":Va(d);jb(d);break;case "select":case "option":break;default:"function"===typeof f.onClick&&(d.onclick=Bf);}d=e;b.updateQueue=d;null!==d&&(b.flags|=4);}else {g=9===e.nodeType?e:e.ownerDocument;"http://www.w3.org/1999/xhtml"===a&&(a=kb(c));"http://www.w3.org/1999/xhtml"===a?"script"===c?(a=g.createElement("div"),a.innerHTML="<script>\x3c/script>",a=a.removeChild(a.firstChild)):
"string"===typeof d.is?a=g.createElement(c,{is:d.is}):(a=g.createElement(c),"select"===c&&(g=a,d.multiple?g.multiple=true:d.size&&(g.size=d.size))):a=g.createElementNS(a,c);a[Of]=b;a[Pf]=d;zj(a,b,false,false);b.stateNode=a;a:{g=vb(c,d);switch(c){case "dialog":D("cancel",a);D("close",a);e=d;break;case "iframe":case "object":case "embed":D("load",a);e=d;break;case "video":case "audio":for(e=0;e<lf.length;e++)D(lf[e],a);e=d;break;case "source":D("error",a);e=d;break;case "img":case "image":case "link":D("error",
a);D("load",a);e=d;break;case "details":D("toggle",a);e=d;break;case "input":Za(a,d);e=Ya(a,d);D("invalid",a);break;case "option":e=d;break;case "select":a._wrapperState={wasMultiple:!!d.multiple};e=A({},d,{value:void 0});D("invalid",a);break;case "textarea":hb(a,d);e=gb(a,d);D("invalid",a);break;default:e=d;}ub(c,e);h=e;for(f in h)if(h.hasOwnProperty(f)){var k=h[f];"style"===f?sb(a,k):"dangerouslySetInnerHTML"===f?(k=k?k.__html:void 0,null!=k&&nb(a,k)):"children"===f?"string"===typeof k?("textarea"!==
c||""!==k)&&ob(a,k):"number"===typeof k&&ob(a,""+k):"suppressContentEditableWarning"!==f&&"suppressHydrationWarning"!==f&&"autoFocus"!==f&&(ea.hasOwnProperty(f)?null!=k&&"onScroll"===f&&D("scroll",a):null!=k&&ta(a,f,k,g));}switch(c){case "input":Va(a);db(a,d,false);break;case "textarea":Va(a);jb(a);break;case "option":null!=d.value&&a.setAttribute("value",""+Sa(d.value));break;case "select":a.multiple=!!d.multiple;f=d.value;null!=f?fb(a,!!d.multiple,f,false):null!=d.defaultValue&&fb(a,!!d.multiple,d.defaultValue,
true);break;default:"function"===typeof e.onClick&&(a.onclick=Bf);}switch(c){case "button":case "input":case "select":case "textarea":d=!!d.autoFocus;break a;case "img":d=true;break a;default:d=false;}}d&&(b.flags|=4);}null!==b.ref&&(b.flags|=512,b.flags|=2097152);}S(b);return null;case 6:if(a&&null!=b.stateNode)Cj(a,b,a.memoizedProps,d);else {if("string"!==typeof d&&null===b.stateNode)throw Error(p(166));c=xh(wh.current);xh(uh.current);if(Gg(b)){d=b.stateNode;c=b.memoizedProps;d[Of]=b;if(f=d.nodeValue!==c)if(a=
xg,null!==a)switch(a.tag){case 3:Af(d.nodeValue,c,0!==(a.mode&1));break;case 5:true!==a.memoizedProps.suppressHydrationWarning&&Af(d.nodeValue,c,0!==(a.mode&1));}f&&(b.flags|=4);}else d=(9===c.nodeType?c:c.ownerDocument).createTextNode(d),d[Of]=b,b.stateNode=d;}S(b);return null;case 13:E(L);d=b.memoizedState;if(null===a||null!==a.memoizedState&&null!==a.memoizedState.dehydrated){if(I&&null!==yg&&0!==(b.mode&1)&&0===(b.flags&128))Hg(),Ig(),b.flags|=98560,f=false;else if(f=Gg(b),null!==d&&null!==d.dehydrated){if(null===
a){if(!f)throw Error(p(318));f=b.memoizedState;f=null!==f?f.dehydrated:null;if(!f)throw Error(p(317));f[Of]=b;}else Ig(),0===(b.flags&128)&&(b.memoizedState=null),b.flags|=4;S(b);f=false;}else null!==zg&&(Fj(zg),zg=null),f=true;if(!f)return b.flags&65536?b:null}if(0!==(b.flags&128))return b.lanes=c,b;d=null!==d;d!==(null!==a&&null!==a.memoizedState)&&d&&(b.child.flags|=8192,0!==(b.mode&1)&&(null===a||0!==(L.current&1)?0===T&&(T=3):tj()));null!==b.updateQueue&&(b.flags|=4);S(b);return null;case 4:return zh(),
Aj(a,b),null===a&&sf(b.stateNode.containerInfo),S(b),null;case 10:return ah(b.type._context),S(b),null;case 17:return Zf(b.type)&&$f(),S(b),null;case 19:E(L);f=b.memoizedState;if(null===f)return S(b),null;d=0!==(b.flags&128);g=f.rendering;if(null===g)if(d)Dj(f,false);else {if(0!==T||null!==a&&0!==(a.flags&128))for(a=b.child;null!==a;){g=Ch(a);if(null!==g){b.flags|=128;Dj(f,false);d=g.updateQueue;null!==d&&(b.updateQueue=d,b.flags|=4);b.subtreeFlags=0;d=c;for(c=b.child;null!==c;)f=c,a=d,f.flags&=14680066,
g=f.alternate,null===g?(f.childLanes=0,f.lanes=a,f.child=null,f.subtreeFlags=0,f.memoizedProps=null,f.memoizedState=null,f.updateQueue=null,f.dependencies=null,f.stateNode=null):(f.childLanes=g.childLanes,f.lanes=g.lanes,f.child=g.child,f.subtreeFlags=0,f.deletions=null,f.memoizedProps=g.memoizedProps,f.memoizedState=g.memoizedState,f.updateQueue=g.updateQueue,f.type=g.type,a=g.dependencies,f.dependencies=null===a?null:{lanes:a.lanes,firstContext:a.firstContext}),c=c.sibling;G(L,L.current&1|2);return b.child}a=
a.sibling;}null!==f.tail&&B()>Gj&&(b.flags|=128,d=true,Dj(f,false),b.lanes=4194304);}else {if(!d)if(a=Ch(g),null!==a){if(b.flags|=128,d=true,c=a.updateQueue,null!==c&&(b.updateQueue=c,b.flags|=4),Dj(f,true),null===f.tail&&"hidden"===f.tailMode&&!g.alternate&&!I)return S(b),null}else 2*B()-f.renderingStartTime>Gj&&1073741824!==c&&(b.flags|=128,d=true,Dj(f,false),b.lanes=4194304);f.isBackwards?(g.sibling=b.child,b.child=g):(c=f.last,null!==c?c.sibling=g:b.child=g,f.last=g);}if(null!==f.tail)return b=f.tail,f.rendering=
b,f.tail=b.sibling,f.renderingStartTime=B(),b.sibling=null,c=L.current,G(L,d?c&1|2:c&1),b;S(b);return null;case 22:case 23:return Hj(),d=null!==b.memoizedState,null!==a&&null!==a.memoizedState!==d&&(b.flags|=8192),d&&0!==(b.mode&1)?0!==(fj&1073741824)&&(S(b),b.subtreeFlags&6&&(b.flags|=8192)):S(b),null;case 24:return null;case 25:return null}throw Error(p(156,b.tag));}
function Ij(a,b){wg(b);switch(b.tag){case 1:return Zf(b.type)&&$f(),a=b.flags,a&65536?(b.flags=a&-65537|128,b):null;case 3:return zh(),E(Wf),E(H),Eh(),a=b.flags,0!==(a&65536)&&0===(a&128)?(b.flags=a&-65537|128,b):null;case 5:return Bh(b),null;case 13:E(L);a=b.memoizedState;if(null!==a&&null!==a.dehydrated){if(null===b.alternate)throw Error(p(340));Ig();}a=b.flags;return a&65536?(b.flags=a&-65537|128,b):null;case 19:return E(L),null;case 4:return zh(),null;case 10:return ah(b.type._context),null;case 22:case 23:return Hj(),
null;case 24:return null;default:return null}}var Jj=false,U=false,Kj="function"===typeof WeakSet?WeakSet:Set,V=null;function Lj(a,b){var c=a.ref;if(null!==c)if("function"===typeof c)try{c(null);}catch(d){W(a,b,d);}else c.current=null;}function Mj(a,b,c){try{c();}catch(d){W(a,b,d);}}var Nj=false;
function Oj(a,b){Cf=dd;a=Me();if(Ne(a)){if("selectionStart"in a)var c={start:a.selectionStart,end:a.selectionEnd};else a:{c=(c=a.ownerDocument)&&c.defaultView||window;var d=c.getSelection&&c.getSelection();if(d&&0!==d.rangeCount){c=d.anchorNode;var e=d.anchorOffset,f=d.focusNode;d=d.focusOffset;try{c.nodeType,f.nodeType;}catch(F){c=null;break a}var g=0,h=-1,k=-1,l=0,m=0,q=a,r=null;b:for(;;){for(var y;;){q!==c||0!==e&&3!==q.nodeType||(h=g+e);q!==f||0!==d&&3!==q.nodeType||(k=g+d);3===q.nodeType&&(g+=
q.nodeValue.length);if(null===(y=q.firstChild))break;r=q;q=y;}for(;;){if(q===a)break b;r===c&&++l===e&&(h=g);r===f&&++m===d&&(k=g);if(null!==(y=q.nextSibling))break;q=r;r=q.parentNode;}q=y;}c=-1===h||-1===k?null:{start:h,end:k};}else c=null;}c=c||{start:0,end:0};}else c=null;Df={focusedElem:a,selectionRange:c};dd=false;for(V=b;null!==V;)if(b=V,a=b.child,0!==(b.subtreeFlags&1028)&&null!==a)a.return=b,V=a;else for(;null!==V;){b=V;try{var n=b.alternate;if(0!==(b.flags&1024))switch(b.tag){case 0:case 11:case 15:break;
case 1:if(null!==n){var t=n.memoizedProps,J=n.memoizedState,x=b.stateNode,w=x.getSnapshotBeforeUpdate(b.elementType===b.type?t:Ci(b.type,t),J);x.__reactInternalSnapshotBeforeUpdate=w;}break;case 3:var u=b.stateNode.containerInfo;1===u.nodeType?u.textContent="":9===u.nodeType&&u.documentElement&&u.removeChild(u.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(p(163));}}catch(F){W(b,b.return,F);}a=b.sibling;if(null!==a){a.return=b.return;V=a;break}V=b.return;}n=Nj;Nj=false;return n}
function Pj(a,b,c){var d=b.updateQueue;d=null!==d?d.lastEffect:null;if(null!==d){var e=d=d.next;do{if((e.tag&a)===a){var f=e.destroy;e.destroy=void 0;void 0!==f&&Mj(b,c,f);}e=e.next;}while(e!==d)}}function Qj(a,b){b=b.updateQueue;b=null!==b?b.lastEffect:null;if(null!==b){var c=b=b.next;do{if((c.tag&a)===a){var d=c.create;c.destroy=d();}c=c.next;}while(c!==b)}}function Rj(a){var b=a.ref;if(null!==b){var c=a.stateNode;switch(a.tag){case 5:a=c;break;default:a=c;}"function"===typeof b?b(a):b.current=a;}}
function Sj(a){var b=a.alternate;null!==b&&(a.alternate=null,Sj(b));a.child=null;a.deletions=null;a.sibling=null;5===a.tag&&(b=a.stateNode,null!==b&&(delete b[Of],delete b[Pf],delete b[of],delete b[Qf],delete b[Rf]));a.stateNode=null;a.return=null;a.dependencies=null;a.memoizedProps=null;a.memoizedState=null;a.pendingProps=null;a.stateNode=null;a.updateQueue=null;}function Tj(a){return 5===a.tag||3===a.tag||4===a.tag}
function Uj(a){a:for(;;){for(;null===a.sibling;){if(null===a.return||Tj(a.return))return null;a=a.return;}a.sibling.return=a.return;for(a=a.sibling;5!==a.tag&&6!==a.tag&&18!==a.tag;){if(a.flags&2)continue a;if(null===a.child||4===a.tag)continue a;else a.child.return=a,a=a.child;}if(!(a.flags&2))return a.stateNode}}
function Vj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?8===c.nodeType?c.parentNode.insertBefore(a,b):c.insertBefore(a,b):(8===c.nodeType?(b=c.parentNode,b.insertBefore(a,c)):(b=c,b.appendChild(a)),c=c._reactRootContainer,null!==c&&void 0!==c||null!==b.onclick||(b.onclick=Bf));else if(4!==d&&(a=a.child,null!==a))for(Vj(a,b,c),a=a.sibling;null!==a;)Vj(a,b,c),a=a.sibling;}
function Wj(a,b,c){var d=a.tag;if(5===d||6===d)a=a.stateNode,b?c.insertBefore(a,b):c.appendChild(a);else if(4!==d&&(a=a.child,null!==a))for(Wj(a,b,c),a=a.sibling;null!==a;)Wj(a,b,c),a=a.sibling;}var X$1=null,Xj=false;function Yj(a,b,c){for(c=c.child;null!==c;)Zj(a,b,c),c=c.sibling;}
function Zj(a,b,c){if(lc&&"function"===typeof lc.onCommitFiberUnmount)try{lc.onCommitFiberUnmount(kc,c);}catch(h){}switch(c.tag){case 5:U||Lj(c,b);case 6:var d=X$1,e=Xj;X$1=null;Yj(a,b,c);X$1=d;Xj=e;null!==X$1&&(Xj?(a=X$1,c=c.stateNode,8===a.nodeType?a.parentNode.removeChild(c):a.removeChild(c)):X$1.removeChild(c.stateNode));break;case 18:null!==X$1&&(Xj?(a=X$1,c=c.stateNode,8===a.nodeType?Kf(a.parentNode,c):1===a.nodeType&&Kf(a,c),bd(a)):Kf(X$1,c.stateNode));break;case 4:d=X$1;e=Xj;X$1=c.stateNode.containerInfo;Xj=true;
Yj(a,b,c);X$1=d;Xj=e;break;case 0:case 11:case 14:case 15:if(!U&&(d=c.updateQueue,null!==d&&(d=d.lastEffect,null!==d))){e=d=d.next;do{var f=e,g=f.destroy;f=f.tag;void 0!==g&&(0!==(f&2)?Mj(c,b,g):0!==(f&4)&&Mj(c,b,g));e=e.next;}while(e!==d)}Yj(a,b,c);break;case 1:if(!U&&(Lj(c,b),d=c.stateNode,"function"===typeof d.componentWillUnmount))try{d.props=c.memoizedProps,d.state=c.memoizedState,d.componentWillUnmount();}catch(h){W(c,b,h);}Yj(a,b,c);break;case 21:Yj(a,b,c);break;case 22:c.mode&1?(U=(d=U)||null!==
c.memoizedState,Yj(a,b,c),U=d):Yj(a,b,c);break;default:Yj(a,b,c);}}function ak(a){var b=a.updateQueue;if(null!==b){a.updateQueue=null;var c=a.stateNode;null===c&&(c=a.stateNode=new Kj);b.forEach(function(b){var d=bk.bind(null,a,b);c.has(b)||(c.add(b),b.then(d,d));});}}
function ck(a,b){var c=b.deletions;if(null!==c)for(var d=0;d<c.length;d++){var e=c[d];try{var f=a,g=b,h=g;a:for(;null!==h;){switch(h.tag){case 5:X$1=h.stateNode;Xj=!1;break a;case 3:X$1=h.stateNode.containerInfo;Xj=!0;break a;case 4:X$1=h.stateNode.containerInfo;Xj=!0;break a}h=h.return;}if(null===X$1)throw Error(p(160));Zj(f,g,e);X$1=null;Xj=!1;var k=e.alternate;null!==k&&(k.return=null);e.return=null;}catch(l){W(e,b,l);}}if(b.subtreeFlags&12854)for(b=b.child;null!==b;)dk(b,a),b=b.sibling;}
function dk(a,b){var c=a.alternate,d=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:ck(b,a);ek(a);if(d&4){try{Pj(3,a,a.return),Qj(3,a);}catch(t){W(a,a.return,t);}try{Pj(5,a,a.return);}catch(t){W(a,a.return,t);}}break;case 1:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);break;case 5:ck(b,a);ek(a);d&512&&null!==c&&Lj(c,c.return);if(a.flags&32){var e=a.stateNode;try{ob(e,"");}catch(t){W(a,a.return,t);}}if(d&4&&(e=a.stateNode,null!=e)){var f=a.memoizedProps,g=null!==c?c.memoizedProps:f,h=a.type,k=a.updateQueue;
a.updateQueue=null;if(null!==k)try{"input"===h&&"radio"===f.type&&null!=f.name&&ab(e,f);vb(h,g);var l=vb(h,f);for(g=0;g<k.length;g+=2){var m=k[g],q=k[g+1];"style"===m?sb(e,q):"dangerouslySetInnerHTML"===m?nb(e,q):"children"===m?ob(e,q):ta(e,m,q,l);}switch(h){case "input":bb(e,f);break;case "textarea":ib(e,f);break;case "select":var r=e._wrapperState.wasMultiple;e._wrapperState.wasMultiple=!!f.multiple;var y=f.value;null!=y?fb(e,!!f.multiple,y,!1):r!==!!f.multiple&&(null!=f.defaultValue?fb(e,!!f.multiple,
f.defaultValue,!0):fb(e,!!f.multiple,f.multiple?[]:"",!1));}e[Pf]=f;}catch(t){W(a,a.return,t);}}break;case 6:ck(b,a);ek(a);if(d&4){if(null===a.stateNode)throw Error(p(162));e=a.stateNode;f=a.memoizedProps;try{e.nodeValue=f;}catch(t){W(a,a.return,t);}}break;case 3:ck(b,a);ek(a);if(d&4&&null!==c&&c.memoizedState.isDehydrated)try{bd(b.containerInfo);}catch(t){W(a,a.return,t);}break;case 4:ck(b,a);ek(a);break;case 13:ck(b,a);ek(a);e=a.child;e.flags&8192&&(f=null!==e.memoizedState,e.stateNode.isHidden=f,!f||
null!==e.alternate&&null!==e.alternate.memoizedState||(fk=B()));d&4&&ak(a);break;case 22:m=null!==c&&null!==c.memoizedState;a.mode&1?(U=(l=U)||m,ck(b,a),U=l):ck(b,a);ek(a);if(d&8192){l=null!==a.memoizedState;if((a.stateNode.isHidden=l)&&!m&&0!==(a.mode&1))for(V=a,m=a.child;null!==m;){for(q=V=m;null!==V;){r=V;y=r.child;switch(r.tag){case 0:case 11:case 14:case 15:Pj(4,r,r.return);break;case 1:Lj(r,r.return);var n=r.stateNode;if("function"===typeof n.componentWillUnmount){d=r;c=r.return;try{b=d,n.props=
b.memoizedProps,n.state=b.memoizedState,n.componentWillUnmount();}catch(t){W(d,c,t);}}break;case 5:Lj(r,r.return);break;case 22:if(null!==r.memoizedState){gk(q);continue}}null!==y?(y.return=r,V=y):gk(q);}m=m.sibling;}a:for(m=null,q=a;;){if(5===q.tag){if(null===m){m=q;try{e=q.stateNode,l?(f=e.style,"function"===typeof f.setProperty?f.setProperty("display","none","important"):f.display="none"):(h=q.stateNode,k=q.memoizedProps.style,g=void 0!==k&&null!==k&&k.hasOwnProperty("display")?k.display:null,h.style.display=
rb("display",g));}catch(t){W(a,a.return,t);}}}else if(6===q.tag){if(null===m)try{q.stateNode.nodeValue=l?"":q.memoizedProps;}catch(t){W(a,a.return,t);}}else if((22!==q.tag&&23!==q.tag||null===q.memoizedState||q===a)&&null!==q.child){q.child.return=q;q=q.child;continue}if(q===a)break a;for(;null===q.sibling;){if(null===q.return||q.return===a)break a;m===q&&(m=null);q=q.return;}m===q&&(m=null);q.sibling.return=q.return;q=q.sibling;}}break;case 19:ck(b,a);ek(a);d&4&&ak(a);break;case 21:break;default:ck(b,
a),ek(a);}}function ek(a){var b=a.flags;if(b&2){try{a:{for(var c=a.return;null!==c;){if(Tj(c)){var d=c;break a}c=c.return;}throw Error(p(160));}switch(d.tag){case 5:var e=d.stateNode;d.flags&32&&(ob(e,""),d.flags&=-33);var f=Uj(a);Wj(a,f,e);break;case 3:case 4:var g=d.stateNode.containerInfo,h=Uj(a);Vj(a,h,g);break;default:throw Error(p(161));}}catch(k){W(a,a.return,k);}a.flags&=-3;}b&4096&&(a.flags&=-4097);}function hk(a,b,c){V=a;ik(a);}
function ik(a,b,c){for(var d=0!==(a.mode&1);null!==V;){var e=V,f=e.child;if(22===e.tag&&d){var g=null!==e.memoizedState||Jj;if(!g){var h=e.alternate,k=null!==h&&null!==h.memoizedState||U;h=Jj;var l=U;Jj=g;if((U=k)&&!l)for(V=e;null!==V;)g=V,k=g.child,22===g.tag&&null!==g.memoizedState?jk(e):null!==k?(k.return=g,V=k):jk(e);for(;null!==f;)V=f,ik(f),f=f.sibling;V=e;Jj=h;U=l;}kk(a);}else 0!==(e.subtreeFlags&8772)&&null!==f?(f.return=e,V=f):kk(a);}}
function kk(a){for(;null!==V;){var b=V;if(0!==(b.flags&8772)){var c=b.alternate;try{if(0!==(b.flags&8772))switch(b.tag){case 0:case 11:case 15:U||Qj(5,b);break;case 1:var d=b.stateNode;if(b.flags&4&&!U)if(null===c)d.componentDidMount();else {var e=b.elementType===b.type?c.memoizedProps:Ci(b.type,c.memoizedProps);d.componentDidUpdate(e,c.memoizedState,d.__reactInternalSnapshotBeforeUpdate);}var f=b.updateQueue;null!==f&&sh(b,f,d);break;case 3:var g=b.updateQueue;if(null!==g){c=null;if(null!==b.child)switch(b.child.tag){case 5:c=
b.child.stateNode;break;case 1:c=b.child.stateNode;}sh(b,g,c);}break;case 5:var h=b.stateNode;if(null===c&&b.flags&4){c=h;var k=b.memoizedProps;switch(b.type){case "button":case "input":case "select":case "textarea":k.autoFocus&&c.focus();break;case "img":k.src&&(c.src=k.src);}}break;case 6:break;case 4:break;case 12:break;case 13:if(null===b.memoizedState){var l=b.alternate;if(null!==l){var m=l.memoizedState;if(null!==m){var q=m.dehydrated;null!==q&&bd(q);}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;
default:throw Error(p(163));}U||b.flags&512&&Rj(b);}catch(r){W(b,b.return,r);}}if(b===a){V=null;break}c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return;}}function gk(a){for(;null!==V;){var b=V;if(b===a){V=null;break}var c=b.sibling;if(null!==c){c.return=b.return;V=c;break}V=b.return;}}
function jk(a){for(;null!==V;){var b=V;try{switch(b.tag){case 0:case 11:case 15:var c=b.return;try{Qj(4,b);}catch(k){W(b,c,k);}break;case 1:var d=b.stateNode;if("function"===typeof d.componentDidMount){var e=b.return;try{d.componentDidMount();}catch(k){W(b,e,k);}}var f=b.return;try{Rj(b);}catch(k){W(b,f,k);}break;case 5:var g=b.return;try{Rj(b);}catch(k){W(b,g,k);}}}catch(k){W(b,b.return,k);}if(b===a){V=null;break}var h=b.sibling;if(null!==h){h.return=b.return;V=h;break}V=b.return;}}
var lk=Math.ceil,mk=ua.ReactCurrentDispatcher,nk=ua.ReactCurrentOwner,ok=ua.ReactCurrentBatchConfig,K=0,Q=null,Y=null,Z=0,fj=0,ej=Uf(0),T=0,pk=null,rh=0,qk=0,rk=0,sk=null,tk=null,fk=0,Gj=Infinity,uk=null,Oi=false,Pi=null,Ri=null,vk=false,wk=null,xk=0,yk=0,zk=null,Ak=-1,Bk=0;function R(){return 0!==(K&6)?B():-1!==Ak?Ak:Ak=B()}
function yi(a){if(0===(a.mode&1))return 1;if(0!==(K&2)&&0!==Z)return Z&-Z;if(null!==Kg.transition)return 0===Bk&&(Bk=yc()),Bk;a=C;if(0!==a)return a;a=window.event;a=void 0===a?16:jd(a.type);return a}function gi(a,b,c,d){if(50<yk)throw yk=0,zk=null,Error(p(185));Ac(a,c,d);if(0===(K&2)||a!==Q)a===Q&&(0===(K&2)&&(qk|=c),4===T&&Ck(a,Z)),Dk(a,d),1===c&&0===K&&0===(b.mode&1)&&(Gj=B()+500,fg&&jg());}
function Dk(a,b){var c=a.callbackNode;wc(a,b);var d=uc(a,a===Q?Z:0);if(0===d)null!==c&&bc(c),a.callbackNode=null,a.callbackPriority=0;else if(b=d&-d,a.callbackPriority!==b){null!=c&&bc(c);if(1===b)0===a.tag?ig(Ek.bind(null,a)):hg(Ek.bind(null,a)),Jf(function(){0===(K&6)&&jg();}),c=null;else {switch(Dc(d)){case 1:c=fc;break;case 4:c=gc;break;case 16:c=hc;break;case 536870912:c=jc;break;default:c=hc;}c=Fk(c,Gk.bind(null,a));}a.callbackPriority=b;a.callbackNode=c;}}
function Gk(a,b){Ak=-1;Bk=0;if(0!==(K&6))throw Error(p(327));var c=a.callbackNode;if(Hk()&&a.callbackNode!==c)return null;var d=uc(a,a===Q?Z:0);if(0===d)return null;if(0!==(d&30)||0!==(d&a.expiredLanes)||b)b=Ik(a,d);else {b=d;var e=K;K|=2;var f=Jk();if(Q!==a||Z!==b)uk=null,Gj=B()+500,Kk(a,b);do try{Lk();break}catch(h){Mk(a,h);}while(1);$g();mk.current=f;K=e;null!==Y?b=0:(Q=null,Z=0,b=T);}if(0!==b){2===b&&(e=xc(a),0!==e&&(d=e,b=Nk(a,e)));if(1===b)throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;if(6===b)Ck(a,d);
else {e=a.current.alternate;if(0===(d&30)&&!Ok(e)&&(b=Ik(a,d),2===b&&(f=xc(a),0!==f&&(d=f,b=Nk(a,f))),1===b))throw c=pk,Kk(a,0),Ck(a,d),Dk(a,B()),c;a.finishedWork=e;a.finishedLanes=d;switch(b){case 0:case 1:throw Error(p(345));case 2:Pk(a,tk,uk);break;case 3:Ck(a,d);if((d&130023424)===d&&(b=fk+500-B(),10<b)){if(0!==uc(a,0))break;e=a.suspendedLanes;if((e&d)!==d){R();a.pingedLanes|=a.suspendedLanes&e;break}a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),b);break}Pk(a,tk,uk);break;case 4:Ck(a,d);if((d&4194240)===
d)break;b=a.eventTimes;for(e=-1;0<d;){var g=31-oc(d);f=1<<g;g=b[g];g>e&&(e=g);d&=~f;}d=e;d=B()-d;d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3E3>d?3E3:4320>d?4320:1960*lk(d/1960))-d;if(10<d){a.timeoutHandle=Ff(Pk.bind(null,a,tk,uk),d);break}Pk(a,tk,uk);break;case 5:Pk(a,tk,uk);break;default:throw Error(p(329));}}}Dk(a,B());return a.callbackNode===c?Gk.bind(null,a):null}
function Nk(a,b){var c=sk;a.current.memoizedState.isDehydrated&&(Kk(a,b).flags|=256);a=Ik(a,b);2!==a&&(b=tk,tk=c,null!==b&&Fj(b));return a}function Fj(a){null===tk?tk=a:tk.push.apply(tk,a);}
function Ok(a){for(var b=a;;){if(b.flags&16384){var c=b.updateQueue;if(null!==c&&(c=c.stores,null!==c))for(var d=0;d<c.length;d++){var e=c[d],f=e.getSnapshot;e=e.value;try{if(!He(f(),e))return !1}catch(g){return  false}}}c=b.child;if(b.subtreeFlags&16384&&null!==c)c.return=b,b=c;else {if(b===a)break;for(;null===b.sibling;){if(null===b.return||b.return===a)return  true;b=b.return;}b.sibling.return=b.return;b=b.sibling;}}return  true}
function Ck(a,b){b&=~rk;b&=~qk;a.suspendedLanes|=b;a.pingedLanes&=~b;for(a=a.expirationTimes;0<b;){var c=31-oc(b),d=1<<c;a[c]=-1;b&=~d;}}function Ek(a){if(0!==(K&6))throw Error(p(327));Hk();var b=uc(a,0);if(0===(b&1))return Dk(a,B()),null;var c=Ik(a,b);if(0!==a.tag&&2===c){var d=xc(a);0!==d&&(b=d,c=Nk(a,d));}if(1===c)throw c=pk,Kk(a,0),Ck(a,b),Dk(a,B()),c;if(6===c)throw Error(p(345));a.finishedWork=a.current.alternate;a.finishedLanes=b;Pk(a,tk,uk);Dk(a,B());return null}
function Qk(a,b){var c=K;K|=1;try{return a(b)}finally{K=c,0===K&&(Gj=B()+500,fg&&jg());}}function Rk(a){null!==wk&&0===wk.tag&&0===(K&6)&&Hk();var b=K;K|=1;var c=ok.transition,d=C;try{if(ok.transition=null,C=1,a)return a()}finally{C=d,ok.transition=c,K=b,0===(K&6)&&jg();}}function Hj(){fj=ej.current;E(ej);}
function Kk(a,b){a.finishedWork=null;a.finishedLanes=0;var c=a.timeoutHandle;-1!==c&&(a.timeoutHandle=-1,Gf(c));if(null!==Y)for(c=Y.return;null!==c;){var d=c;wg(d);switch(d.tag){case 1:d=d.type.childContextTypes;null!==d&&void 0!==d&&$f();break;case 3:zh();E(Wf);E(H);Eh();break;case 5:Bh(d);break;case 4:zh();break;case 13:E(L);break;case 19:E(L);break;case 10:ah(d.type._context);break;case 22:case 23:Hj();}c=c.return;}Q=a;Y=a=Pg(a.current,null);Z=fj=b;T=0;pk=null;rk=qk=rh=0;tk=sk=null;if(null!==fh){for(b=
0;b<fh.length;b++)if(c=fh[b],d=c.interleaved,null!==d){c.interleaved=null;var e=d.next,f=c.pending;if(null!==f){var g=f.next;f.next=e;d.next=g;}c.pending=d;}fh=null;}return a}
function Mk(a,b){do{var c=Y;try{$g();Fh.current=Rh;if(Ih){for(var d=M.memoizedState;null!==d;){var e=d.queue;null!==e&&(e.pending=null);d=d.next;}Ih=!1;}Hh=0;O=N=M=null;Jh=!1;Kh=0;nk.current=null;if(null===c||null===c.return){T=1;pk=b;Y=null;break}a:{var f=a,g=c.return,h=c,k=b;b=Z;h.flags|=32768;if(null!==k&&"object"===typeof k&&"function"===typeof k.then){var l=k,m=h,q=m.tag;if(0===(m.mode&1)&&(0===q||11===q||15===q)){var r=m.alternate;r?(m.updateQueue=r.updateQueue,m.memoizedState=r.memoizedState,
m.lanes=r.lanes):(m.updateQueue=null,m.memoizedState=null);}var y=Ui(g);if(null!==y){y.flags&=-257;Vi(y,g,h,f,b);y.mode&1&&Si(f,l,b);b=y;k=l;var n=b.updateQueue;if(null===n){var t=new Set;t.add(k);b.updateQueue=t;}else n.add(k);break a}else {if(0===(b&1)){Si(f,l,b);tj();break a}k=Error(p(426));}}else if(I&&h.mode&1){var J=Ui(g);if(null!==J){0===(J.flags&65536)&&(J.flags|=256);Vi(J,g,h,f,b);Jg(Ji(k,h));break a}}f=k=Ji(k,h);4!==T&&(T=2);null===sk?sk=[f]:sk.push(f);f=g;do{switch(f.tag){case 3:f.flags|=65536;
b&=-b;f.lanes|=b;var x=Ni(f,k,b);ph(f,x);break a;case 1:h=k;var w=f.type,u=f.stateNode;if(0===(f.flags&128)&&("function"===typeof w.getDerivedStateFromError||null!==u&&"function"===typeof u.componentDidCatch&&(null===Ri||!Ri.has(u)))){f.flags|=65536;b&=-b;f.lanes|=b;var F=Qi(f,h,b);ph(f,F);break a}}f=f.return;}while(null!==f)}Sk(c);}catch(na){b=na;Y===c&&null!==c&&(Y=c=c.return);continue}break}while(1)}function Jk(){var a=mk.current;mk.current=Rh;return null===a?Rh:a}
function tj(){if(0===T||3===T||2===T)T=4;null===Q||0===(rh&268435455)&&0===(qk&268435455)||Ck(Q,Z);}function Ik(a,b){var c=K;K|=2;var d=Jk();if(Q!==a||Z!==b)uk=null,Kk(a,b);do try{Tk();break}catch(e){Mk(a,e);}while(1);$g();K=c;mk.current=d;if(null!==Y)throw Error(p(261));Q=null;Z=0;return T}function Tk(){for(;null!==Y;)Uk(Y);}function Lk(){for(;null!==Y&&!cc();)Uk(Y);}function Uk(a){var b=Vk(a.alternate,a,fj);a.memoizedProps=a.pendingProps;null===b?Sk(a):Y=b;nk.current=null;}
function Sk(a){var b=a;do{var c=b.alternate;a=b.return;if(0===(b.flags&32768)){if(c=Ej(c,b,fj),null!==c){Y=c;return}}else {c=Ij(c,b);if(null!==c){c.flags&=32767;Y=c;return}if(null!==a)a.flags|=32768,a.subtreeFlags=0,a.deletions=null;else {T=6;Y=null;return}}b=b.sibling;if(null!==b){Y=b;return}Y=b=a;}while(null!==b);0===T&&(T=5);}function Pk(a,b,c){var d=C,e=ok.transition;try{ok.transition=null,C=1,Wk(a,b,c,d);}finally{ok.transition=e,C=d;}return null}
function Wk(a,b,c,d){do Hk();while(null!==wk);if(0!==(K&6))throw Error(p(327));c=a.finishedWork;var e=a.finishedLanes;if(null===c)return null;a.finishedWork=null;a.finishedLanes=0;if(c===a.current)throw Error(p(177));a.callbackNode=null;a.callbackPriority=0;var f=c.lanes|c.childLanes;Bc(a,f);a===Q&&(Y=Q=null,Z=0);0===(c.subtreeFlags&2064)&&0===(c.flags&2064)||vk||(vk=true,Fk(hc,function(){Hk();return null}));f=0!==(c.flags&15990);if(0!==(c.subtreeFlags&15990)||f){f=ok.transition;ok.transition=null;
var g=C;C=1;var h=K;K|=4;nk.current=null;Oj(a,c);dk(c,a);Oe(Df);dd=!!Cf;Df=Cf=null;a.current=c;hk(c);dc();K=h;C=g;ok.transition=f;}else a.current=c;vk&&(vk=false,wk=a,xk=e);f=a.pendingLanes;0===f&&(Ri=null);mc(c.stateNode);Dk(a,B());if(null!==b)for(d=a.onRecoverableError,c=0;c<b.length;c++)e=b[c],d(e.value,{componentStack:e.stack,digest:e.digest});if(Oi)throw Oi=false,a=Pi,Pi=null,a;0!==(xk&1)&&0!==a.tag&&Hk();f=a.pendingLanes;0!==(f&1)?a===zk?yk++:(yk=0,zk=a):yk=0;jg();return null}
function Hk(){if(null!==wk){var a=Dc(xk),b=ok.transition,c=C;try{ok.transition=null;C=16>a?16:a;if(null===wk)var d=!1;else {a=wk;wk=null;xk=0;if(0!==(K&6))throw Error(p(331));var e=K;K|=4;for(V=a.current;null!==V;){var f=V,g=f.child;if(0!==(V.flags&16)){var h=f.deletions;if(null!==h){for(var k=0;k<h.length;k++){var l=h[k];for(V=l;null!==V;){var m=V;switch(m.tag){case 0:case 11:case 15:Pj(8,m,f);}var q=m.child;if(null!==q)q.return=m,V=q;else for(;null!==V;){m=V;var r=m.sibling,y=m.return;Sj(m);if(m===
l){V=null;break}if(null!==r){r.return=y;V=r;break}V=y;}}}var n=f.alternate;if(null!==n){var t=n.child;if(null!==t){n.child=null;do{var J=t.sibling;t.sibling=null;t=J;}while(null!==t)}}V=f;}}if(0!==(f.subtreeFlags&2064)&&null!==g)g.return=f,V=g;else b:for(;null!==V;){f=V;if(0!==(f.flags&2048))switch(f.tag){case 0:case 11:case 15:Pj(9,f,f.return);}var x=f.sibling;if(null!==x){x.return=f.return;V=x;break b}V=f.return;}}var w=a.current;for(V=w;null!==V;){g=V;var u=g.child;if(0!==(g.subtreeFlags&2064)&&null!==
u)u.return=g,V=u;else b:for(g=w;null!==V;){h=V;if(0!==(h.flags&2048))try{switch(h.tag){case 0:case 11:case 15:Qj(9,h);}}catch(na){W(h,h.return,na);}if(h===g){V=null;break b}var F=h.sibling;if(null!==F){F.return=h.return;V=F;break b}V=h.return;}}K=e;jg();if(lc&&"function"===typeof lc.onPostCommitFiberRoot)try{lc.onPostCommitFiberRoot(kc,a);}catch(na){}d=!0;}return d}finally{C=c,ok.transition=b;}}return  false}function Xk(a,b,c){b=Ji(c,b);b=Ni(a,b,1);a=nh(a,b,1);b=R();null!==a&&(Ac(a,1,b),Dk(a,b));}
function W(a,b,c){if(3===a.tag)Xk(a,a,c);else for(;null!==b;){if(3===b.tag){Xk(b,a,c);break}else if(1===b.tag){var d=b.stateNode;if("function"===typeof b.type.getDerivedStateFromError||"function"===typeof d.componentDidCatch&&(null===Ri||!Ri.has(d))){a=Ji(c,a);a=Qi(b,a,1);b=nh(b,a,1);a=R();null!==b&&(Ac(b,1,a),Dk(b,a));break}}b=b.return;}}
function Ti(a,b,c){var d=a.pingCache;null!==d&&d.delete(b);b=R();a.pingedLanes|=a.suspendedLanes&c;Q===a&&(Z&c)===c&&(4===T||3===T&&(Z&130023424)===Z&&500>B()-fk?Kk(a,0):rk|=c);Dk(a,b);}function Yk(a,b){0===b&&(0===(a.mode&1)?b=1:(b=sc,sc<<=1,0===(sc&130023424)&&(sc=4194304)));var c=R();a=ih(a,b);null!==a&&(Ac(a,b,c),Dk(a,c));}function uj(a){var b=a.memoizedState,c=0;null!==b&&(c=b.retryLane);Yk(a,c);}
function bk(a,b){var c=0;switch(a.tag){case 13:var d=a.stateNode;var e=a.memoizedState;null!==e&&(c=e.retryLane);break;case 19:d=a.stateNode;break;default:throw Error(p(314));}null!==d&&d.delete(b);Yk(a,c);}var Vk;
Vk=function(a,b,c){if(null!==a)if(a.memoizedProps!==b.pendingProps||Wf.current)dh=true;else {if(0===(a.lanes&c)&&0===(b.flags&128))return dh=false,yj(a,b,c);dh=0!==(a.flags&131072)?true:false;}else dh=false,I&&0!==(b.flags&1048576)&&ug(b,ng,b.index);b.lanes=0;switch(b.tag){case 2:var d=b.type;ij(a,b);a=b.pendingProps;var e=Yf(b,H.current);ch(b,c);e=Nh(null,b,d,a,e,c);var f=Sh();b.flags|=1;"object"===typeof e&&null!==e&&"function"===typeof e.render&&void 0===e.$$typeof?(b.tag=1,b.memoizedState=null,b.updateQueue=
null,Zf(d)?(f=true,cg(b)):f=false,b.memoizedState=null!==e.state&&void 0!==e.state?e.state:null,kh(b),e.updater=Ei,b.stateNode=e,e._reactInternals=b,Ii(b,d,a,c),b=jj(null,b,d,true,f,c)):(b.tag=0,I&&f&&vg(b),Xi(null,b,e,c),b=b.child);return b;case 16:d=b.elementType;a:{ij(a,b);a=b.pendingProps;e=d._init;d=e(d._payload);b.type=d;e=b.tag=Zk(d);a=Ci(d,a);switch(e){case 0:b=cj(null,b,d,a,c);break a;case 1:b=hj(null,b,d,a,c);break a;case 11:b=Yi(null,b,d,a,c);break a;case 14:b=$i(null,b,d,Ci(d.type,a),c);break a}throw Error(p(306,
d,""));}return b;case 0:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),cj(a,b,d,e,c);case 1:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),hj(a,b,d,e,c);case 3:a:{kj(b);if(null===a)throw Error(p(387));d=b.pendingProps;f=b.memoizedState;e=f.element;lh(a,b);qh(b,d,null,c);var g=b.memoizedState;d=g.element;if(f.isDehydrated)if(f={element:d,isDehydrated:false,cache:g.cache,pendingSuspenseBoundaries:g.pendingSuspenseBoundaries,transitions:g.transitions},b.updateQueue.baseState=
f,b.memoizedState=f,b.flags&256){e=Ji(Error(p(423)),b);b=lj(a,b,d,c,e);break a}else if(d!==e){e=Ji(Error(p(424)),b);b=lj(a,b,d,c,e);break a}else for(yg=Lf(b.stateNode.containerInfo.firstChild),xg=b,I=true,zg=null,c=Vg(b,null,d,c),b.child=c;c;)c.flags=c.flags&-3|4096,c=c.sibling;else {Ig();if(d===e){b=Zi(a,b,c);break a}Xi(a,b,d,c);}b=b.child;}return b;case 5:return Ah(b),null===a&&Eg(b),d=b.type,e=b.pendingProps,f=null!==a?a.memoizedProps:null,g=e.children,Ef(d,e)?g=null:null!==f&&Ef(d,f)&&(b.flags|=32),
gj(a,b),Xi(a,b,g,c),b.child;case 6:return null===a&&Eg(b),null;case 13:return oj(a,b,c);case 4:return yh(b,b.stateNode.containerInfo),d=b.pendingProps,null===a?b.child=Ug(b,null,d,c):Xi(a,b,d,c),b.child;case 11:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),Yi(a,b,d,e,c);case 7:return Xi(a,b,b.pendingProps,c),b.child;case 8:return Xi(a,b,b.pendingProps.children,c),b.child;case 12:return Xi(a,b,b.pendingProps.children,c),b.child;case 10:a:{d=b.type._context;e=b.pendingProps;f=b.memoizedProps;
g=e.value;G(Wg,d._currentValue);d._currentValue=g;if(null!==f)if(He(f.value,g)){if(f.children===e.children&&!Wf.current){b=Zi(a,b,c);break a}}else for(f=b.child,null!==f&&(f.return=b);null!==f;){var h=f.dependencies;if(null!==h){g=f.child;for(var k=h.firstContext;null!==k;){if(k.context===d){if(1===f.tag){k=mh(-1,c&-c);k.tag=2;var l=f.updateQueue;if(null!==l){l=l.shared;var m=l.pending;null===m?k.next=k:(k.next=m.next,m.next=k);l.pending=k;}}f.lanes|=c;k=f.alternate;null!==k&&(k.lanes|=c);bh(f.return,
c,b);h.lanes|=c;break}k=k.next;}}else if(10===f.tag)g=f.type===b.type?null:f.child;else if(18===f.tag){g=f.return;if(null===g)throw Error(p(341));g.lanes|=c;h=g.alternate;null!==h&&(h.lanes|=c);bh(g,c,b);g=f.sibling;}else g=f.child;if(null!==g)g.return=f;else for(g=f;null!==g;){if(g===b){g=null;break}f=g.sibling;if(null!==f){f.return=g.return;g=f;break}g=g.return;}f=g;}Xi(a,b,e.children,c);b=b.child;}return b;case 9:return e=b.type,d=b.pendingProps.children,ch(b,c),e=eh(e),d=d(e),b.flags|=1,Xi(a,b,d,c),
b.child;case 14:return d=b.type,e=Ci(d,b.pendingProps),e=Ci(d.type,e),$i(a,b,d,e,c);case 15:return bj(a,b,b.type,b.pendingProps,c);case 17:return d=b.type,e=b.pendingProps,e=b.elementType===d?e:Ci(d,e),ij(a,b),b.tag=1,Zf(d)?(a=true,cg(b)):a=false,ch(b,c),Gi(b,d,e),Ii(b,d,e,c),jj(null,b,d,true,a,c);case 19:return xj(a,b,c);case 22:return dj(a,b,c)}throw Error(p(156,b.tag));};function Fk(a,b){return ac(a,b)}
function $k(a,b,c,d){this.tag=a;this.key=c;this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null;this.index=0;this.ref=null;this.pendingProps=b;this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null;this.mode=d;this.subtreeFlags=this.flags=0;this.deletions=null;this.childLanes=this.lanes=0;this.alternate=null;}function Bg(a,b,c,d){return new $k(a,b,c,d)}function aj(a){a=a.prototype;return !(!a||!a.isReactComponent)}
function Zk(a){if("function"===typeof a)return aj(a)?1:0;if(void 0!==a&&null!==a){a=a.$$typeof;if(a===Da)return 11;if(a===Ga)return 14}return 2}
function Pg(a,b){var c=a.alternate;null===c?(c=Bg(a.tag,b,a.key,a.mode),c.elementType=a.elementType,c.type=a.type,c.stateNode=a.stateNode,c.alternate=a,a.alternate=c):(c.pendingProps=b,c.type=a.type,c.flags=0,c.subtreeFlags=0,c.deletions=null);c.flags=a.flags&14680064;c.childLanes=a.childLanes;c.lanes=a.lanes;c.child=a.child;c.memoizedProps=a.memoizedProps;c.memoizedState=a.memoizedState;c.updateQueue=a.updateQueue;b=a.dependencies;c.dependencies=null===b?null:{lanes:b.lanes,firstContext:b.firstContext};
c.sibling=a.sibling;c.index=a.index;c.ref=a.ref;return c}
function Rg(a,b,c,d,e,f){var g=2;d=a;if("function"===typeof a)aj(a)&&(g=1);else if("string"===typeof a)g=5;else a:switch(a){case ya:return Tg(c.children,e,f,b);case za:g=8;e|=8;break;case Aa:return a=Bg(12,c,b,e|2),a.elementType=Aa,a.lanes=f,a;case Ea:return a=Bg(13,c,b,e),a.elementType=Ea,a.lanes=f,a;case Fa:return a=Bg(19,c,b,e),a.elementType=Fa,a.lanes=f,a;case Ia:return pj(c,e,f,b);default:if("object"===typeof a&&null!==a)switch(a.$$typeof){case Ba:g=10;break a;case Ca:g=9;break a;case Da:g=11;
break a;case Ga:g=14;break a;case Ha:g=16;d=null;break a}throw Error(p(130,null==a?a:typeof a,""));}b=Bg(g,c,b,e);b.elementType=a;b.type=d;b.lanes=f;return b}function Tg(a,b,c,d){a=Bg(7,a,d,b);a.lanes=c;return a}function pj(a,b,c,d){a=Bg(22,a,d,b);a.elementType=Ia;a.lanes=c;a.stateNode={isHidden:false};return a}function Qg(a,b,c){a=Bg(6,a,null,b);a.lanes=c;return a}
function Sg(a,b,c){b=Bg(4,null!==a.children?a.children:[],a.key,b);b.lanes=c;b.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation};return b}
function al(a,b,c,d,e){this.tag=b;this.containerInfo=a;this.finishedWork=this.pingCache=this.current=this.pendingChildren=null;this.timeoutHandle=-1;this.callbackNode=this.pendingContext=this.context=null;this.callbackPriority=0;this.eventTimes=zc(0);this.expirationTimes=zc(-1);this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0;this.entanglements=zc(0);this.identifierPrefix=d;this.onRecoverableError=e;this.mutableSourceEagerHydrationData=
null;}function bl(a,b,c,d,e,f,g,h,k){a=new al(a,b,c,h,k);1===b?(b=1,true===f&&(b|=8)):b=0;f=Bg(3,null,null,b);a.current=f;f.stateNode=a;f.memoizedState={element:d,isDehydrated:c,cache:null,transitions:null,pendingSuspenseBoundaries:null};kh(f);return a}function cl(a,b,c){var d=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return {$$typeof:wa,key:null==d?null:""+d,children:a,containerInfo:b,implementation:c}}
function dl(a){if(!a)return Vf;a=a._reactInternals;a:{if(Vb(a)!==a||1!==a.tag)throw Error(p(170));var b=a;do{switch(b.tag){case 3:b=b.stateNode.context;break a;case 1:if(Zf(b.type)){b=b.stateNode.__reactInternalMemoizedMergedChildContext;break a}}b=b.return;}while(null!==b);throw Error(p(171));}if(1===a.tag){var c=a.type;if(Zf(c))return bg(a,c,b)}return b}
function el(a,b,c,d,e,f,g,h,k){a=bl(c,d,true,a,e,f,g,h,k);a.context=dl(null);c=a.current;d=R();e=yi(c);f=mh(d,e);f.callback=void 0!==b&&null!==b?b:null;nh(c,f,e);a.current.lanes=e;Ac(a,e,d);Dk(a,d);return a}function fl(a,b,c,d){var e=b.current,f=R(),g=yi(e);c=dl(c);null===b.context?b.context=c:b.pendingContext=c;b=mh(f,g);b.payload={element:a};d=void 0===d?null:d;null!==d&&(b.callback=d);a=nh(e,b,g);null!==a&&(gi(a,e,g,f),oh(a,e,g));return g}
function gl(a){a=a.current;if(!a.child)return null;switch(a.child.tag){case 5:return a.child.stateNode;default:return a.child.stateNode}}function hl(a,b){a=a.memoizedState;if(null!==a&&null!==a.dehydrated){var c=a.retryLane;a.retryLane=0!==c&&c<b?c:b;}}function il(a,b){hl(a,b);(a=a.alternate)&&hl(a,b);}function jl(){return null}var kl="function"===typeof reportError?reportError:function(a){console.error(a);};function ll(a){this._internalRoot=a;}
ml.prototype.render=ll.prototype.render=function(a){var b=this._internalRoot;if(null===b)throw Error(p(409));fl(a,b,null,null);};ml.prototype.unmount=ll.prototype.unmount=function(){var a=this._internalRoot;if(null!==a){this._internalRoot=null;var b=a.containerInfo;Rk(function(){fl(null,a,null,null);});b[uf]=null;}};function ml(a){this._internalRoot=a;}
ml.prototype.unstable_scheduleHydration=function(a){if(a){var b=Hc();a={blockedOn:null,target:a,priority:b};for(var c=0;c<Qc.length&&0!==b&&b<Qc[c].priority;c++);Qc.splice(c,0,a);0===c&&Vc(a);}};function nl(a){return !(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType)}function ol(a){return !(!a||1!==a.nodeType&&9!==a.nodeType&&11!==a.nodeType&&(8!==a.nodeType||" react-mount-point-unstable "!==a.nodeValue))}function pl(){}
function ql(a,b,c,d,e){if(e){if("function"===typeof d){var f=d;d=function(){var a=gl(g);f.call(a);};}var g=el(b,d,a,0,null,false,false,"",pl);a._reactRootContainer=g;a[uf]=g.current;sf(8===a.nodeType?a.parentNode:a);Rk();return g}for(;e=a.lastChild;)a.removeChild(e);if("function"===typeof d){var h=d;d=function(){var a=gl(k);h.call(a);};}var k=bl(a,0,false,null,null,false,false,"",pl);a._reactRootContainer=k;a[uf]=k.current;sf(8===a.nodeType?a.parentNode:a);Rk(function(){fl(b,k,c,d);});return k}
function rl(a,b,c,d,e){var f=c._reactRootContainer;if(f){var g=f;if("function"===typeof e){var h=e;e=function(){var a=gl(g);h.call(a);};}fl(b,g,a,e);}else g=ql(c,b,a,e,d);return gl(g)}Ec=function(a){switch(a.tag){case 3:var b=a.stateNode;if(b.current.memoizedState.isDehydrated){var c=tc(b.pendingLanes);0!==c&&(Cc(b,c|1),Dk(b,B()),0===(K&6)&&(Gj=B()+500,jg()));}break;case 13:Rk(function(){var b=ih(a,1);if(null!==b){var c=R();gi(b,a,1,c);}}),il(a,1);}};
Fc=function(a){if(13===a.tag){var b=ih(a,134217728);if(null!==b){var c=R();gi(b,a,134217728,c);}il(a,134217728);}};Gc=function(a){if(13===a.tag){var b=yi(a),c=ih(a,b);if(null!==c){var d=R();gi(c,a,b,d);}il(a,b);}};Hc=function(){return C};Ic=function(a,b){var c=C;try{return C=a,b()}finally{C=c;}};
yb=function(a,b,c){switch(b){case "input":bb(a,c);b=c.name;if("radio"===c.type&&null!=b){for(c=a;c.parentNode;)c=c.parentNode;c=c.querySelectorAll("input[name="+JSON.stringify(""+b)+'][type="radio"]');for(b=0;b<c.length;b++){var d=c[b];if(d!==a&&d.form===a.form){var e=Db(d);if(!e)throw Error(p(90));Wa(d);bb(d,e);}}}break;case "textarea":ib(a,c);break;case "select":b=c.value,null!=b&&fb(a,!!c.multiple,b,false);}};Gb=Qk;Hb=Rk;
var sl={usingClientEntryPoint:false,Events:[Cb,ue,Db,Eb,Fb,Qk]},tl={findFiberByHostInstance:Wc,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"};
var ul={bundleType:tl.bundleType,version:tl.version,rendererPackageName:tl.rendererPackageName,rendererConfig:tl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ua.ReactCurrentDispatcher,findHostInstanceByFiber:function(a){a=Zb(a);return null===a?null:a.stateNode},findFiberByHostInstance:tl.findFiberByHostInstance||
jl,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{kc=vl.inject(ul),lc=vl;}catch(a){}}reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sl;
reactDom_production_min.createPortal=function(a,b){var c=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!nl(b))throw Error(p(200));return cl(a,b,null,c)};reactDom_production_min.createRoot=function(a,b){if(!nl(a))throw Error(p(299));var c=false,d="",e=kl;null!==b&&void 0!==b&&(true===b.unstable_strictMode&&(c=true),void 0!==b.identifierPrefix&&(d=b.identifierPrefix),void 0!==b.onRecoverableError&&(e=b.onRecoverableError));b=bl(a,1,false,null,null,c,false,d,e);a[uf]=b.current;sf(8===a.nodeType?a.parentNode:a);return new ll(b)};
reactDom_production_min.findDOMNode=function(a){if(null==a)return null;if(1===a.nodeType)return a;var b=a._reactInternals;if(void 0===b){if("function"===typeof a.render)throw Error(p(188));a=Object.keys(a).join(",");throw Error(p(268,a));}a=Zb(b);a=null===a?null:a.stateNode;return a};reactDom_production_min.flushSync=function(a){return Rk(a)};reactDom_production_min.hydrate=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,true,c)};
reactDom_production_min.hydrateRoot=function(a,b,c){if(!nl(a))throw Error(p(405));var d=null!=c&&c.hydratedSources||null,e=false,f="",g=kl;null!==c&&void 0!==c&&(true===c.unstable_strictMode&&(e=true),void 0!==c.identifierPrefix&&(f=c.identifierPrefix),void 0!==c.onRecoverableError&&(g=c.onRecoverableError));b=el(b,null,a,1,null!=c?c:null,e,false,f,g);a[uf]=b.current;sf(a);if(d)for(a=0;a<d.length;a++)c=d[a],e=c._getVersion,e=e(c._source),null==b.mutableSourceEagerHydrationData?b.mutableSourceEagerHydrationData=[c,e]:b.mutableSourceEagerHydrationData.push(c,
e);return new ml(b)};reactDom_production_min.render=function(a,b,c){if(!ol(b))throw Error(p(200));return rl(null,a,b,false,c)};reactDom_production_min.unmountComponentAtNode=function(a){if(!ol(a))throw Error(p(40));return a._reactRootContainer?(Rk(function(){rl(null,null,a,!1,function(){a._reactRootContainer=null;a[uf]=null;});}),true):false};reactDom_production_min.unstable_batchedUpdates=Qk;
reactDom_production_min.unstable_renderSubtreeIntoContainer=function(a,b,c,d){if(!ol(c))throw Error(p(200));if(null==a||void 0===a._reactInternals)throw Error(p(38));return rl(a,b,c,false,d)};reactDom_production_min.version="18.3.1-next-f1338f8080-20240426";

function checkDCE() {
  /* global __REACT_DEVTOOLS_GLOBAL_HOOK__ */
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === 'undefined' ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== 'function'
  ) {
    return;
  }
  try {
    // Verify that the code above has been dead code eliminated (DCE'd).
    __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
  } catch (err) {
    // DevTools shouldn't crash React, no matter what.
    // We should still report in case we break this code.
    console.error(err);
  }
}

{
  // DCE check should happen before ReactDOM bundle executes so that
  // DevTools can report bad minification during injection.
  checkDCE();
  reactDom.exports = reactDom_production_min;
}

var reactDomExports = reactDom.exports;

var createRoot;

var m = reactDomExports;
{
  createRoot = m.createRoot;
  m.hydrateRoot;
}

/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _extends$2() {
  _extends$2 = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends$2.apply(this, arguments);
}

////////////////////////////////////////////////////////////////////////////////
//#region Types and Constants
////////////////////////////////////////////////////////////////////////////////
/**
 * Actions represent the type of change to a location value.
 */
var Action;
(function (Action) {
  /**
   * A POP indicates a change to an arbitrary index in the history stack, such
   * as a back or forward navigation. It does not describe the direction of the
   * navigation, only that the current index changed.
   *
   * Note: This is the default action for newly created history objects.
   */
  Action["Pop"] = "POP";
  /**
   * A PUSH indicates a new entry being added to the history stack, such as when
   * a link is clicked and a new page loads. When this happens, all subsequent
   * entries in the stack are lost.
   */
  Action["Push"] = "PUSH";
  /**
   * A REPLACE indicates the entry at the current index in the history stack
   * being replaced by a new one.
   */
  Action["Replace"] = "REPLACE";
})(Action || (Action = {}));
const PopStateEventType = "popstate";
/**
 * Browser history stores the location in regular URLs. This is the standard for
 * most web apps, but it requires some configuration on the server to ensure you
 * serve the same app at multiple URLs.
 *
 * @see https://github.com/remix-run/history/tree/main/docs/api-reference.md#createbrowserhistory
 */
function createBrowserHistory(options) {
  if (options === void 0) {
    options = {};
  }
  function createBrowserLocation(window, globalHistory) {
    let {
      pathname,
      search,
      hash
    } = window.location;
    return createLocation("", {
      pathname,
      search,
      hash
    },
    // state defaults to `null` because `window.history.state` does
    globalHistory.state && globalHistory.state.usr || null, globalHistory.state && globalHistory.state.key || "default");
  }
  function createBrowserHref(window, to) {
    return typeof to === "string" ? to : createPath(to);
  }
  return getUrlBasedHistory(createBrowserLocation, createBrowserHref, null, options);
}
function invariant(value, message) {
  if (value === false || value === null || typeof value === "undefined") {
    throw new Error(message);
  }
}
function warning(cond, message) {
  if (!cond) {
    // eslint-disable-next-line no-console
    if (typeof console !== "undefined") console.warn(message);
    try {
      // Welcome to debugging history!
      //
      // This error is thrown as a convenience, so you can more easily
      // find the source for a warning that appears in the console by
      // enabling "pause on exceptions" in your JavaScript debugger.
      throw new Error(message);
      // eslint-disable-next-line no-empty
    } catch (e) {}
  }
}
function createKey() {
  return Math.random().toString(36).substr(2, 8);
}
/**
 * For browser-based histories, we combine the state and key into an object
 */
function getHistoryState(location, index) {
  return {
    usr: location.state,
    key: location.key,
    idx: index
  };
}
/**
 * Creates a Location object with a unique key from the given Path
 */
function createLocation(current, to, state, key) {
  if (state === void 0) {
    state = null;
  }
  let location = _extends$2({
    pathname: typeof current === "string" ? current : current.pathname,
    search: "",
    hash: ""
  }, typeof to === "string" ? parsePath(to) : to, {
    state,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: to && to.key || key || createKey()
  });
  return location;
}
/**
 * Creates a string URL path from the given pathname, search, and hash components.
 */
function createPath(_ref) {
  let {
    pathname = "/",
    search = "",
    hash = ""
  } = _ref;
  if (search && search !== "?") pathname += search.charAt(0) === "?" ? search : "?" + search;
  if (hash && hash !== "#") pathname += hash.charAt(0) === "#" ? hash : "#" + hash;
  return pathname;
}
/**
 * Parses a string URL path into its separate pathname, search, and hash components.
 */
function parsePath(path) {
  let parsedPath = {};
  if (path) {
    let hashIndex = path.indexOf("#");
    if (hashIndex >= 0) {
      parsedPath.hash = path.substr(hashIndex);
      path = path.substr(0, hashIndex);
    }
    let searchIndex = path.indexOf("?");
    if (searchIndex >= 0) {
      parsedPath.search = path.substr(searchIndex);
      path = path.substr(0, searchIndex);
    }
    if (path) {
      parsedPath.pathname = path;
    }
  }
  return parsedPath;
}
function getUrlBasedHistory(getLocation, createHref, validateLocation, options) {
  if (options === void 0) {
    options = {};
  }
  let {
    window = document.defaultView,
    v5Compat = false
  } = options;
  let globalHistory = window.history;
  let action = Action.Pop;
  let listener = null;
  let index = getIndex();
  // Index should only be null when we initialize. If not, it's because the
  // user called history.pushState or history.replaceState directly, in which
  // case we should log a warning as it will result in bugs.
  if (index == null) {
    index = 0;
    globalHistory.replaceState(_extends$2({}, globalHistory.state, {
      idx: index
    }), "");
  }
  function getIndex() {
    let state = globalHistory.state || {
      idx: null
    };
    return state.idx;
  }
  function handlePop() {
    action = Action.Pop;
    let nextIndex = getIndex();
    let delta = nextIndex == null ? null : nextIndex - index;
    index = nextIndex;
    if (listener) {
      listener({
        action,
        location: history.location,
        delta
      });
    }
  }
  function push(to, state) {
    action = Action.Push;
    let location = createLocation(history.location, to, state);
    index = getIndex() + 1;
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    // try...catch because iOS limits us to 100 pushState calls :/
    try {
      globalHistory.pushState(historyState, "", url);
    } catch (error) {
      // If the exception is because `state` can't be serialized, let that throw
      // outwards just like a replace call would so the dev knows the cause
      // https://html.spec.whatwg.org/multipage/nav-history-apis.html#shared-history-push/replace-state-steps
      // https://html.spec.whatwg.org/multipage/structured-data.html#structuredserializeinternal
      if (error instanceof DOMException && error.name === "DataCloneError") {
        throw error;
      }
      // They are going to lose state here, but there is no real
      // way to warn them about it since the page will refresh...
      window.location.assign(url);
    }
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 1
      });
    }
  }
  function replace(to, state) {
    action = Action.Replace;
    let location = createLocation(history.location, to, state);
    index = getIndex();
    let historyState = getHistoryState(location, index);
    let url = history.createHref(location);
    globalHistory.replaceState(historyState, "", url);
    if (v5Compat && listener) {
      listener({
        action,
        location: history.location,
        delta: 0
      });
    }
  }
  function createURL(to) {
    // window.location.origin is "null" (the literal string value) in Firefox
    // under certain conditions, notably when serving from a local HTML file
    // See https://bugzilla.mozilla.org/show_bug.cgi?id=878297
    let base = window.location.origin !== "null" ? window.location.origin : window.location.href;
    let href = typeof to === "string" ? to : createPath(to);
    // Treating this as a full URL will strip any trailing spaces so we need to
    // pre-encode them since they might be part of a matching splat param from
    // an ancestor route
    href = href.replace(/ $/, "%20");
    invariant(base, "No window.location.(origin|href) available to create URL for href: " + href);
    return new URL(href, base);
  }
  let history = {
    get action() {
      return action;
    },
    get location() {
      return getLocation(window, globalHistory);
    },
    listen(fn) {
      if (listener) {
        throw new Error("A history only accepts one active listener");
      }
      window.addEventListener(PopStateEventType, handlePop);
      listener = fn;
      return () => {
        window.removeEventListener(PopStateEventType, handlePop);
        listener = null;
      };
    },
    createHref(to) {
      return createHref(window, to);
    },
    createURL,
    encodeLocation(to) {
      // Encode a Location the same way window.location would
      let url = createURL(to);
      return {
        pathname: url.pathname,
        search: url.search,
        hash: url.hash
      };
    },
    push,
    replace,
    go(n) {
      return globalHistory.go(n);
    }
  };
  return history;
}
//#endregion

var ResultType;
(function (ResultType) {
  ResultType["data"] = "data";
  ResultType["deferred"] = "deferred";
  ResultType["redirect"] = "redirect";
  ResultType["error"] = "error";
})(ResultType || (ResultType = {}));
/**
 * Matches the given routes to a location and returns the match data.
 *
 * @see https://reactrouter.com/v6/utils/match-routes
 */
function matchRoutes(routes, locationArg, basename) {
  if (basename === void 0) {
    basename = "/";
  }
  return matchRoutesImpl(routes, locationArg, basename);
}
function matchRoutesImpl(routes, locationArg, basename, allowPartial) {
  let location = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
  let pathname = stripBasename(location.pathname || "/", basename);
  if (pathname == null) {
    return null;
  }
  let branches = flattenRoutes(routes);
  rankRouteBranches(branches);
  let matches = null;
  for (let i = 0; matches == null && i < branches.length; ++i) {
    // Incoming pathnames are generally encoded from either window.location
    // or from router.navigate, but we want to match against the unencoded
    // paths in the route definitions.  Memory router locations won't be
    // encoded here but there also shouldn't be anything to decode so this
    // should be a safe operation.  This avoids needing matchRoutes to be
    // history-aware.
    let decoded = decodePath(pathname);
    matches = matchRouteBranch(branches[i], decoded);
  }
  return matches;
}
function flattenRoutes(routes, branches, parentsMeta, parentPath) {
  if (branches === void 0) {
    branches = [];
  }
  if (parentsMeta === void 0) {
    parentsMeta = [];
  }
  if (parentPath === void 0) {
    parentPath = "";
  }
  let flattenRoute = (route, index, relativePath) => {
    let meta = {
      relativePath: relativePath === undefined ? route.path || "" : relativePath,
      caseSensitive: route.caseSensitive === true,
      childrenIndex: index,
      route
    };
    if (meta.relativePath.startsWith("/")) {
      invariant(meta.relativePath.startsWith(parentPath), "Absolute route path \"" + meta.relativePath + "\" nested under path " + ("\"" + parentPath + "\" is not valid. An absolute child route path ") + "must start with the combined path of all its parent routes.");
      meta.relativePath = meta.relativePath.slice(parentPath.length);
    }
    let path = joinPaths([parentPath, meta.relativePath]);
    let routesMeta = parentsMeta.concat(meta);
    // Add the children before adding this route to the array, so we traverse the
    // route tree depth-first and child routes appear before their parents in
    // the "flattened" version.
    if (route.children && route.children.length > 0) {
      invariant(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      route.index !== true, "Index routes must not have child routes. Please remove " + ("all child routes from route path \"" + path + "\"."));
      flattenRoutes(route.children, branches, routesMeta, path);
    }
    // Routes without a path shouldn't ever match by themselves unless they are
    // index routes, so don't add them to the list of possible branches.
    if (route.path == null && !route.index) {
      return;
    }
    branches.push({
      path,
      score: computeScore(path, route.index),
      routesMeta
    });
  };
  routes.forEach((route, index) => {
    var _route$path;
    // coarse-grain check for optional params
    if (route.path === "" || !((_route$path = route.path) != null && _route$path.includes("?"))) {
      flattenRoute(route, index);
    } else {
      for (let exploded of explodeOptionalSegments(route.path)) {
        flattenRoute(route, index, exploded);
      }
    }
  });
  return branches;
}
/**
 * Computes all combinations of optional path segments for a given path,
 * excluding combinations that are ambiguous and of lower priority.
 *
 * For example, `/one/:two?/three/:four?/:five?` explodes to:
 * - `/one/three`
 * - `/one/:two/three`
 * - `/one/three/:four`
 * - `/one/three/:five`
 * - `/one/:two/three/:four`
 * - `/one/:two/three/:five`
 * - `/one/three/:four/:five`
 * - `/one/:two/three/:four/:five`
 */
function explodeOptionalSegments(path) {
  let segments = path.split("/");
  if (segments.length === 0) return [];
  let [first, ...rest] = segments;
  // Optional path segments are denoted by a trailing `?`
  let isOptional = first.endsWith("?");
  // Compute the corresponding required segment: `foo?` -> `foo`
  let required = first.replace(/\?$/, "");
  if (rest.length === 0) {
    // Intepret empty string as omitting an optional segment
    // `["one", "", "three"]` corresponds to omitting `:two` from `/one/:two?/three` -> `/one/three`
    return isOptional ? [required, ""] : [required];
  }
  let restExploded = explodeOptionalSegments(rest.join("/"));
  let result = [];
  // All child paths with the prefix.  Do this for all children before the
  // optional version for all children, so we get consistent ordering where the
  // parent optional aspect is preferred as required.  Otherwise, we can get
  // child sections interspersed where deeper optional segments are higher than
  // parent optional segments, where for example, /:two would explode _earlier_
  // then /:one.  By always including the parent as required _for all children_
  // first, we avoid this issue
  result.push(...restExploded.map(subpath => subpath === "" ? required : [required, subpath].join("/")));
  // Then, if this is an optional value, add all child versions without
  if (isOptional) {
    result.push(...restExploded);
  }
  // for absolute paths, ensure `/` instead of empty segment
  return result.map(exploded => path.startsWith("/") && exploded === "" ? "/" : exploded);
}
function rankRouteBranches(branches) {
  branches.sort((a, b) => a.score !== b.score ? b.score - a.score // Higher score first
  : compareIndexes(a.routesMeta.map(meta => meta.childrenIndex), b.routesMeta.map(meta => meta.childrenIndex)));
}
const paramRe = /^:[\w-]+$/;
const dynamicSegmentValue = 3;
const indexRouteValue = 2;
const emptySegmentValue = 1;
const staticSegmentValue = 10;
const splatPenalty = -2;
const isSplat = s => s === "*";
function computeScore(path, index) {
  let segments = path.split("/");
  let initialScore = segments.length;
  if (segments.some(isSplat)) {
    initialScore += splatPenalty;
  }
  if (index) {
    initialScore += indexRouteValue;
  }
  return segments.filter(s => !isSplat(s)).reduce((score, segment) => score + (paramRe.test(segment) ? dynamicSegmentValue : segment === "" ? emptySegmentValue : staticSegmentValue), initialScore);
}
function compareIndexes(a, b) {
  let siblings = a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]);
  return siblings ?
  // If two routes are siblings, we should try to match the earlier sibling
  // first. This allows people to have fine-grained control over the matching
  // behavior by simply putting routes with identical paths in the order they
  // want them tried.
  a[a.length - 1] - b[b.length - 1] :
  // Otherwise, it doesn't really make sense to rank non-siblings by index,
  // so they sort equally.
  0;
}
function matchRouteBranch(branch, pathname, allowPartial) {
  let {
    routesMeta
  } = branch;
  let matchedParams = {};
  let matchedPathname = "/";
  let matches = [];
  for (let i = 0; i < routesMeta.length; ++i) {
    let meta = routesMeta[i];
    let end = i === routesMeta.length - 1;
    let remainingPathname = matchedPathname === "/" ? pathname : pathname.slice(matchedPathname.length) || "/";
    let match = matchPath({
      path: meta.relativePath,
      caseSensitive: meta.caseSensitive,
      end
    }, remainingPathname);
    let route = meta.route;
    if (!match) {
      return null;
    }
    Object.assign(matchedParams, match.params);
    matches.push({
      // TODO: Can this as be avoided?
      params: matchedParams,
      pathname: joinPaths([matchedPathname, match.pathname]),
      pathnameBase: normalizePathname(joinPaths([matchedPathname, match.pathnameBase])),
      route
    });
    if (match.pathnameBase !== "/") {
      matchedPathname = joinPaths([matchedPathname, match.pathnameBase]);
    }
  }
  return matches;
}
/**
 * Performs pattern matching on a URL pathname and returns information about
 * the match.
 *
 * @see https://reactrouter.com/v6/utils/match-path
 */
function matchPath(pattern, pathname) {
  if (typeof pattern === "string") {
    pattern = {
      path: pattern,
      caseSensitive: false,
      end: true
    };
  }
  let [matcher, compiledParams] = compilePath(pattern.path, pattern.caseSensitive, pattern.end);
  let match = pathname.match(matcher);
  if (!match) return null;
  let matchedPathname = match[0];
  let pathnameBase = matchedPathname.replace(/(.)\/+$/, "$1");
  let captureGroups = match.slice(1);
  let params = compiledParams.reduce((memo, _ref, index) => {
    let {
      paramName,
      isOptional
    } = _ref;
    // We need to compute the pathnameBase here using the raw splat value
    // instead of using params["*"] later because it will be decoded then
    if (paramName === "*") {
      let splatValue = captureGroups[index] || "";
      pathnameBase = matchedPathname.slice(0, matchedPathname.length - splatValue.length).replace(/(.)\/+$/, "$1");
    }
    const value = captureGroups[index];
    if (isOptional && !value) {
      memo[paramName] = undefined;
    } else {
      memo[paramName] = (value || "").replace(/%2F/g, "/");
    }
    return memo;
  }, {});
  return {
    params,
    pathname: matchedPathname,
    pathnameBase,
    pattern
  };
}
function compilePath(path, caseSensitive, end) {
  if (caseSensitive === void 0) {
    caseSensitive = false;
  }
  if (end === void 0) {
    end = true;
  }
  warning(path === "*" || !path.endsWith("*") || path.endsWith("/*"), "Route path \"" + path + "\" will be treated as if it were " + ("\"" + path.replace(/\*$/, "/*") + "\" because the `*` character must ") + "always follow a `/` in the pattern. To get rid of this warning, " + ("please change the route path to \"" + path.replace(/\*$/, "/*") + "\"."));
  let params = [];
  let regexpSource = "^" + path.replace(/\/*\*?$/, "") // Ignore trailing / and /*, we'll handle it below
  .replace(/^\/*/, "/") // Make sure it has a leading /
  .replace(/[\\.*+^${}|()[\]]/g, "\\$&") // Escape special regex chars
  .replace(/\/:([\w-]+)(\?)?/g, (_, paramName, isOptional) => {
    params.push({
      paramName,
      isOptional: isOptional != null
    });
    return isOptional ? "/?([^\\/]+)?" : "/([^\\/]+)";
  });
  if (path.endsWith("*")) {
    params.push({
      paramName: "*"
    });
    regexpSource += path === "*" || path === "/*" ? "(.*)$" // Already matched the initial /, just match the rest
    : "(?:\\/(.+)|\\/*)$"; // Don't include the / in params["*"]
  } else if (end) {
    // When matching to the end, ignore trailing slashes
    regexpSource += "\\/*$";
  } else if (path !== "" && path !== "/") {
    // If our path is non-empty and contains anything beyond an initial slash,
    // then we have _some_ form of path in our regex, so we should expect to
    // match only if we find the end of this path segment.  Look for an optional
    // non-captured trailing slash (to match a portion of the URL) or the end
    // of the path (if we've matched to the end).  We used to do this with a
    // word boundary but that gives false positives on routes like
    // /user-preferences since `-` counts as a word boundary.
    regexpSource += "(?:(?=\\/|$))";
  } else ;
  let matcher = new RegExp(regexpSource, caseSensitive ? undefined : "i");
  return [matcher, params];
}
function decodePath(value) {
  try {
    return value.split("/").map(v => decodeURIComponent(v).replace(/\//g, "%2F")).join("/");
  } catch (error) {
    warning(false, "The URL path \"" + value + "\" could not be decoded because it is is a " + "malformed URL segment. This is probably due to a bad percent " + ("encoding (" + error + ")."));
    return value;
  }
}
/**
 * @private
 */
function stripBasename(pathname, basename) {
  if (basename === "/") return pathname;
  if (!pathname.toLowerCase().startsWith(basename.toLowerCase())) {
    return null;
  }
  // We want to leave trailing slash behavior in the user's control, so if they
  // specify a basename with a trailing slash, we should support it
  let startIndex = basename.endsWith("/") ? basename.length - 1 : basename.length;
  let nextChar = pathname.charAt(startIndex);
  if (nextChar && nextChar !== "/") {
    // pathname does not start with basename/
    return null;
  }
  return pathname.slice(startIndex) || "/";
}
const ABSOLUTE_URL_REGEX$1 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const isAbsoluteUrl = url => ABSOLUTE_URL_REGEX$1.test(url);
/**
 * Returns a resolved path object relative to the given pathname.
 *
 * @see https://reactrouter.com/v6/utils/resolve-path
 */
function resolvePath(to, fromPathname) {
  if (fromPathname === void 0) {
    fromPathname = "/";
  }
  let {
    pathname: toPathname,
    search = "",
    hash = ""
  } = typeof to === "string" ? parsePath(to) : to;
  let pathname;
  if (toPathname) {
    if (isAbsoluteUrl(toPathname)) {
      pathname = toPathname;
    } else {
      if (toPathname.includes("//")) {
        let oldPathname = toPathname;
        toPathname = toPathname.replace(/\/\/+/g, "/");
        warning(false, "Pathnames cannot have embedded double slashes - normalizing " + (oldPathname + " -> " + toPathname));
      }
      if (toPathname.startsWith("/")) {
        pathname = resolvePathname(toPathname.substring(1), "/");
      } else {
        pathname = resolvePathname(toPathname, fromPathname);
      }
    }
  } else {
    pathname = fromPathname;
  }
  return {
    pathname,
    search: normalizeSearch(search),
    hash: normalizeHash(hash)
  };
}
function resolvePathname(relativePath, fromPathname) {
  let segments = fromPathname.replace(/\/+$/, "").split("/");
  let relativeSegments = relativePath.split("/");
  relativeSegments.forEach(segment => {
    if (segment === "..") {
      // Keep the root "" segment so the pathname starts at /
      if (segments.length > 1) segments.pop();
    } else if (segment !== ".") {
      segments.push(segment);
    }
  });
  return segments.length > 1 ? segments.join("/") : "/";
}
function getInvalidPathError(char, field, dest, path) {
  return "Cannot include a '" + char + "' character in a manually specified " + ("`to." + field + "` field [" + JSON.stringify(path) + "].  Please separate it out to the ") + ("`to." + dest + "` field. Alternatively you may provide the full path as ") + "a string in <Link to=\"...\"> and the router will parse it for you.";
}
/**
 * @private
 *
 * When processing relative navigation we want to ignore ancestor routes that
 * do not contribute to the path, such that index/pathless layout routes don't
 * interfere.
 *
 * For example, when moving a route element into an index route and/or a
 * pathless layout route, relative link behavior contained within should stay
 * the same.  Both of the following examples should link back to the root:
 *
 *   <Route path="/">
 *     <Route path="accounts" element={<Link to=".."}>
 *   </Route>
 *
 *   <Route path="/">
 *     <Route path="accounts">
 *       <Route element={<AccountsLayout />}>       // <-- Does not contribute
 *         <Route index element={<Link to=".."} />  // <-- Does not contribute
 *       </Route
 *     </Route>
 *   </Route>
 */
function getPathContributingMatches(matches) {
  return matches.filter((match, index) => index === 0 || match.route.path && match.route.path.length > 0);
}
// Return the array of pathnames for the current route matches - used to
// generate the routePathnames input for resolveTo()
function getResolveToMatches(matches, v7_relativeSplatPath) {
  let pathMatches = getPathContributingMatches(matches);
  // When v7_relativeSplatPath is enabled, use the full pathname for the leaf
  // match so we include splat values for "." links.  See:
  // https://github.com/remix-run/react-router/issues/11052#issuecomment-1836589329
  if (v7_relativeSplatPath) {
    return pathMatches.map((match, idx) => idx === pathMatches.length - 1 ? match.pathname : match.pathnameBase);
  }
  return pathMatches.map(match => match.pathnameBase);
}
/**
 * @private
 */
function resolveTo(toArg, routePathnames, locationPathname, isPathRelative) {
  if (isPathRelative === void 0) {
    isPathRelative = false;
  }
  let to;
  if (typeof toArg === "string") {
    to = parsePath(toArg);
  } else {
    to = _extends$2({}, toArg);
    invariant(!to.pathname || !to.pathname.includes("?"), getInvalidPathError("?", "pathname", "search", to));
    invariant(!to.pathname || !to.pathname.includes("#"), getInvalidPathError("#", "pathname", "hash", to));
    invariant(!to.search || !to.search.includes("#"), getInvalidPathError("#", "search", "hash", to));
  }
  let isEmptyPath = toArg === "" || to.pathname === "";
  let toPathname = isEmptyPath ? "/" : to.pathname;
  let from;
  // Routing is relative to the current pathname if explicitly requested.
  //
  // If a pathname is explicitly provided in `to`, it should be relative to the
  // route context. This is explained in `Note on `<Link to>` values` in our
  // migration guide from v5 as a means of disambiguation between `to` values
  // that begin with `/` and those that do not. However, this is problematic for
  // `to` values that do not provide a pathname. `to` can simply be a search or
  // hash string, in which case we should assume that the navigation is relative
  // to the current location's pathname and *not* the route pathname.
  if (toPathname == null) {
    from = locationPathname;
  } else {
    let routePathnameIndex = routePathnames.length - 1;
    // With relative="route" (the default), each leading .. segment means
    // "go up one route" instead of "go up one URL segment".  This is a key
    // difference from how <a href> works and a major reason we call this a
    // "to" value instead of a "href".
    if (!isPathRelative && toPathname.startsWith("..")) {
      let toSegments = toPathname.split("/");
      while (toSegments[0] === "..") {
        toSegments.shift();
        routePathnameIndex -= 1;
      }
      to.pathname = toSegments.join("/");
    }
    from = routePathnameIndex >= 0 ? routePathnames[routePathnameIndex] : "/";
  }
  let path = resolvePath(to, from);
  // Ensure the pathname has a trailing slash if the original "to" had one
  let hasExplicitTrailingSlash = toPathname && toPathname !== "/" && toPathname.endsWith("/");
  // Or if this was a link to the current path which has a trailing slash
  let hasCurrentTrailingSlash = (isEmptyPath || toPathname === ".") && locationPathname.endsWith("/");
  if (!path.pathname.endsWith("/") && (hasExplicitTrailingSlash || hasCurrentTrailingSlash)) {
    path.pathname += "/";
  }
  return path;
}
/**
 * @private
 */
const joinPaths = paths => paths.join("/").replace(/\/\/+/g, "/");
/**
 * @private
 */
const normalizePathname = pathname => pathname.replace(/\/+$/, "").replace(/^\/*/, "/");
/**
 * @private
 */
const normalizeSearch = search => !search || search === "?" ? "" : search.startsWith("?") ? search : "?" + search;
/**
 * @private
 */
const normalizeHash = hash => !hash || hash === "#" ? "" : hash.startsWith("#") ? hash : "#" + hash;
/**
 * Check if the given error is an ErrorResponse generated from a 4xx/5xx
 * Response thrown from an action/loader
 */
function isRouteErrorResponse(error) {
  return error != null && typeof error.status === "number" && typeof error.statusText === "string" && typeof error.internal === "boolean" && "data" in error;
}

const validMutationMethodsArr = ["post", "put", "patch", "delete"];
new Set(validMutationMethodsArr);
const validRequestMethodsArr = ["get", ...validMutationMethodsArr];
new Set(validRequestMethodsArr);

/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */

function _extends$1() {
  _extends$1 = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends$1.apply(this, arguments);
}

// Create react-specific types from the agnostic types in @remix-run/router to
// export from react-router
const DataRouterContext = /*#__PURE__*/reactExports.createContext(null);
const DataRouterStateContext = /*#__PURE__*/reactExports.createContext(null);

/**
 * A Navigator is a "location changer"; it's how you get to different locations.
 *
 * Every history instance conforms to the Navigator interface, but the
 * distinction is useful primarily when it comes to the low-level `<Router>` API
 * where both the location and a navigator must be provided separately in order
 * to avoid "tearing" that may occur in a suspense-enabled app if the action
 * and/or location were to be read directly from the history instance.
 */

const NavigationContext = /*#__PURE__*/reactExports.createContext(null);
const LocationContext = /*#__PURE__*/reactExports.createContext(null);
const RouteContext = /*#__PURE__*/reactExports.createContext({
  outlet: null,
  matches: [],
  isDataRoute: false
});
const RouteErrorContext = /*#__PURE__*/reactExports.createContext(null);

/**
 * Returns the full href for the given "to" value. This is useful for building
 * custom links that are also accessible and preserve right-click behavior.
 *
 * @see https://reactrouter.com/v6/hooks/use-href
 */
function useHref(to, _temp) {
  let {
    relative
  } = _temp === void 0 ? {} : _temp;
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    basename,
    navigator
  } = reactExports.useContext(NavigationContext);
  let {
    hash,
    pathname,
    search
  } = useResolvedPath(to, {
    relative
  });
  let joinedPathname = pathname;

  // If we're operating within a basename, prepend it to the pathname prior
  // to creating the href.  If this is a root navigation, then just use the raw
  // basename which allows the basename to have full control over the presence
  // of a trailing slash on root links
  if (basename !== "/") {
    joinedPathname = pathname === "/" ? basename : joinPaths([basename, pathname]);
  }
  return navigator.createHref({
    pathname: joinedPathname,
    search,
    hash
  });
}

/**
 * Returns true if this component is a descendant of a `<Router>`.
 *
 * @see https://reactrouter.com/v6/hooks/use-in-router-context
 */
function useInRouterContext() {
  return reactExports.useContext(LocationContext) != null;
}

/**
 * Returns the current location object, which represents the current URL in web
 * browsers.
 *
 * Note: If you're using this it may mean you're doing some of your own
 * "routing" in your app, and we'd like to know what your use case is. We may
 * be able to provide something higher-level to better suit your needs.
 *
 * @see https://reactrouter.com/v6/hooks/use-location
 */
function useLocation() {
  !useInRouterContext() ? invariant(false) : void 0;
  return reactExports.useContext(LocationContext).location;
}

// Mute warnings for calls to useNavigate in SSR environments
function useIsomorphicLayoutEffect(cb) {
  let isStatic = reactExports.useContext(NavigationContext).static;
  if (!isStatic) {
    // We should be able to get rid of this once react 18.3 is released
    // See: https://github.com/facebook/react/pull/26395
    // eslint-disable-next-line react-hooks/rules-of-hooks
    reactExports.useLayoutEffect(cb);
  }
}

/**
 * Returns an imperative method for changing the location. Used by `<Link>`s, but
 * may also be used by other elements to change the location.
 *
 * @see https://reactrouter.com/v6/hooks/use-navigate
 */
function useNavigate() {
  let {
    isDataRoute
  } = reactExports.useContext(RouteContext);
  // Conditional usage is OK here because the usage of a data router is static
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return isDataRoute ? useNavigateStable() : useNavigateUnstable();
}
function useNavigateUnstable() {
  !useInRouterContext() ? invariant(false) : void 0;
  let dataRouterContext = reactExports.useContext(DataRouterContext);
  let {
    basename,
    future,
    navigator
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  let activeRef = reactExports.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = reactExports.useCallback(function (to, options) {
    if (options === void 0) {
      options = {};
    }

    // Short circuit here since if this happens on first render the navigate
    // is useless because we haven't wired up our history listener yet
    if (!activeRef.current) return;
    if (typeof to === "number") {
      navigator.go(to);
      return;
    }
    let path = resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, options.relative === "path");

    // If we're operating within a basename, prepend it to the pathname prior
    // to handing off to history (but only if we're not in a data router,
    // otherwise it'll prepend the basename inside of the router).
    // If this is a root navigation, then we navigate to the raw basename
    // which allows the basename to have full control over the presence of a
    // trailing slash on root links
    if (dataRouterContext == null && basename !== "/") {
      path.pathname = path.pathname === "/" ? basename : joinPaths([basename, path.pathname]);
    }
    (!!options.replace ? navigator.replace : navigator.push)(path, options.state, options);
  }, [basename, navigator, routePathnamesJson, locationPathname, dataRouterContext]);
  return navigate;
}
const OutletContext = /*#__PURE__*/reactExports.createContext(null);

/**
 * Returns the element for the child route at this level of the route
 * hierarchy. Used internally by `<Outlet>` to render child routes.
 *
 * @see https://reactrouter.com/v6/hooks/use-outlet
 */
function useOutlet(context) {
  let outlet = reactExports.useContext(RouteContext).outlet;
  if (outlet) {
    return /*#__PURE__*/reactExports.createElement(OutletContext.Provider, {
      value: context
    }, outlet);
  }
  return outlet;
}

/**
 * Returns an object of key/value pairs of the dynamic params from the current
 * URL that were matched by the route path.
 *
 * @see https://reactrouter.com/v6/hooks/use-params
 */
function useParams() {
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let routeMatch = matches[matches.length - 1];
  return routeMatch ? routeMatch.params : {};
}

/**
 * Resolves the pathname of the given `to` value against the current location.
 *
 * @see https://reactrouter.com/v6/hooks/use-resolved-path
 */
function useResolvedPath(to, _temp2) {
  let {
    relative
  } = _temp2 === void 0 ? {} : _temp2;
  let {
    future
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let routePathnamesJson = JSON.stringify(getResolveToMatches(matches, future.v7_relativeSplatPath));
  return reactExports.useMemo(() => resolveTo(to, JSON.parse(routePathnamesJson), locationPathname, relative === "path"), [to, routePathnamesJson, locationPathname, relative]);
}

/**
 * Returns the element of the route that matched the current location, prepared
 * with the correct context to render the remainder of the route tree. Route
 * elements in the tree must render an `<Outlet>` to render their child route's
 * element.
 *
 * @see https://reactrouter.com/v6/hooks/use-routes
 */
function useRoutes(routes, locationArg) {
  return useRoutesImpl(routes, locationArg);
}

// Internal implementation with accept optional param for RouterProvider usage
function useRoutesImpl(routes, locationArg, dataRouterState, future) {
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    navigator
  } = reactExports.useContext(NavigationContext);
  let {
    matches: parentMatches
  } = reactExports.useContext(RouteContext);
  let routeMatch = parentMatches[parentMatches.length - 1];
  let parentParams = routeMatch ? routeMatch.params : {};
  routeMatch ? routeMatch.pathname : "/";
  let parentPathnameBase = routeMatch ? routeMatch.pathnameBase : "/";
  routeMatch && routeMatch.route;
  let locationFromContext = useLocation();
  let location;
  if (locationArg) {
    var _parsedLocationArg$pa;
    let parsedLocationArg = typeof locationArg === "string" ? parsePath(locationArg) : locationArg;
    !(parentPathnameBase === "/" || ((_parsedLocationArg$pa = parsedLocationArg.pathname) == null ? void 0 : _parsedLocationArg$pa.startsWith(parentPathnameBase))) ? invariant(false) : void 0;
    location = parsedLocationArg;
  } else {
    location = locationFromContext;
  }
  let pathname = location.pathname || "/";
  let remainingPathname = pathname;
  if (parentPathnameBase !== "/") {
    // Determine the remaining pathname by removing the # of URL segments the
    // parentPathnameBase has, instead of removing based on character count.
    // This is because we can't guarantee that incoming/outgoing encodings/
    // decodings will match exactly.
    // We decode paths before matching on a per-segment basis with
    // decodeURIComponent(), but we re-encode pathnames via `new URL()` so they
    // match what `window.location.pathname` would reflect.  Those don't 100%
    // align when it comes to encoded URI characters such as % and &.
    //
    // So we may end up with:
    //   pathname:           "/descendant/a%25b/match"
    //   parentPathnameBase: "/descendant/a%b"
    //
    // And the direct substring removal approach won't work :/
    let parentSegments = parentPathnameBase.replace(/^\//, "").split("/");
    let segments = pathname.replace(/^\//, "").split("/");
    remainingPathname = "/" + segments.slice(parentSegments.length).join("/");
  }
  let matches = matchRoutes(routes, {
    pathname: remainingPathname
  });
  let renderedMatches = _renderMatches(matches && matches.map(match => Object.assign({}, match, {
    params: Object.assign({}, parentParams, match.params),
    pathname: joinPaths([parentPathnameBase,
    // Re-encode pathnames that were decoded inside matchRoutes
    navigator.encodeLocation ? navigator.encodeLocation(match.pathname).pathname : match.pathname]),
    pathnameBase: match.pathnameBase === "/" ? parentPathnameBase : joinPaths([parentPathnameBase,
    // Re-encode pathnames that were decoded inside matchRoutes
    navigator.encodeLocation ? navigator.encodeLocation(match.pathnameBase).pathname : match.pathnameBase])
  })), parentMatches, dataRouterState, future);

  // When a user passes in a `locationArg`, the associated routes need to
  // be wrapped in a new `LocationContext.Provider` in order for `useLocation`
  // to use the scoped location instead of the global location.
  if (locationArg && renderedMatches) {
    return /*#__PURE__*/reactExports.createElement(LocationContext.Provider, {
      value: {
        location: _extends$1({
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default"
        }, location),
        navigationType: Action.Pop
      }
    }, renderedMatches);
  }
  return renderedMatches;
}
function DefaultErrorComponent() {
  let error = useRouteError();
  let message = isRouteErrorResponse(error) ? error.status + " " + error.statusText : error instanceof Error ? error.message : JSON.stringify(error);
  let stack = error instanceof Error ? error.stack : null;
  let lightgrey = "rgba(200,200,200, 0.5)";
  let preStyles = {
    padding: "0.5rem",
    backgroundColor: lightgrey
  };
  let devInfo = null;
  return /*#__PURE__*/reactExports.createElement(reactExports.Fragment, null, /*#__PURE__*/reactExports.createElement("h2", null, "Unexpected Application Error!"), /*#__PURE__*/reactExports.createElement("h3", {
    style: {
      fontStyle: "italic"
    }
  }, message), stack ? /*#__PURE__*/reactExports.createElement("pre", {
    style: preStyles
  }, stack) : null, devInfo);
}
const defaultErrorElement = /*#__PURE__*/reactExports.createElement(DefaultErrorComponent, null);
class RenderErrorBoundary extends reactExports.Component {
  constructor(props) {
    super(props);
    this.state = {
      location: props.location,
      revalidation: props.revalidation,
      error: props.error
    };
  }
  static getDerivedStateFromError(error) {
    return {
      error: error
    };
  }
  static getDerivedStateFromProps(props, state) {
    // When we get into an error state, the user will likely click "back" to the
    // previous page that didn't have an error. Because this wraps the entire
    // application, that will have no effect--the error page continues to display.
    // This gives us a mechanism to recover from the error when the location changes.
    //
    // Whether we're in an error state or not, we update the location in state
    // so that when we are in an error state, it gets reset when a new location
    // comes in and the user recovers from the error.
    if (state.location !== props.location || state.revalidation !== "idle" && props.revalidation === "idle") {
      return {
        error: props.error,
        location: props.location,
        revalidation: props.revalidation
      };
    }

    // If we're not changing locations, preserve the location but still surface
    // any new errors that may come through. We retain the existing error, we do
    // this because the error provided from the app state may be cleared without
    // the location changing.
    return {
      error: props.error !== undefined ? props.error : state.error,
      location: state.location,
      revalidation: props.revalidation || state.revalidation
    };
  }
  componentDidCatch(error, errorInfo) {
    console.error("React Router caught the following error during render", error, errorInfo);
  }
  render() {
    return this.state.error !== undefined ? /*#__PURE__*/reactExports.createElement(RouteContext.Provider, {
      value: this.props.routeContext
    }, /*#__PURE__*/reactExports.createElement(RouteErrorContext.Provider, {
      value: this.state.error,
      children: this.props.component
    })) : this.props.children;
  }
}
function RenderedRoute(_ref) {
  let {
    routeContext,
    match,
    children
  } = _ref;
  let dataRouterContext = reactExports.useContext(DataRouterContext);

  // Track how deep we got in our render pass to emulate SSR componentDidCatch
  // in a DataStaticRouter
  if (dataRouterContext && dataRouterContext.static && dataRouterContext.staticContext && (match.route.errorElement || match.route.ErrorBoundary)) {
    dataRouterContext.staticContext._deepestRenderedBoundaryId = match.route.id;
  }
  return /*#__PURE__*/reactExports.createElement(RouteContext.Provider, {
    value: routeContext
  }, children);
}
function _renderMatches(matches, parentMatches, dataRouterState, future) {
  var _dataRouterState;
  if (parentMatches === void 0) {
    parentMatches = [];
  }
  if (dataRouterState === void 0) {
    dataRouterState = null;
  }
  if (future === void 0) {
    future = null;
  }
  if (matches == null) {
    var _future;
    if (!dataRouterState) {
      return null;
    }
    if (dataRouterState.errors) {
      // Don't bail if we have data router errors so we can render them in the
      // boundary.  Use the pre-matched (or shimmed) matches
      matches = dataRouterState.matches;
    } else if ((_future = future) != null && _future.v7_partialHydration && parentMatches.length === 0 && !dataRouterState.initialized && dataRouterState.matches.length > 0) {
      // Don't bail if we're initializing with partial hydration and we have
      // router matches.  That means we're actively running `patchRoutesOnNavigation`
      // so we should render down the partial matches to the appropriate
      // `HydrateFallback`.  We only do this if `parentMatches` is empty so it
      // only impacts the root matches for `RouterProvider` and no descendant
      // `<Routes>`
      matches = dataRouterState.matches;
    } else {
      return null;
    }
  }
  let renderedMatches = matches;

  // If we have data errors, trim matches to the highest error boundary
  let errors = (_dataRouterState = dataRouterState) == null ? void 0 : _dataRouterState.errors;
  if (errors != null) {
    let errorIndex = renderedMatches.findIndex(m => m.route.id && (errors == null ? void 0 : errors[m.route.id]) !== undefined);
    !(errorIndex >= 0) ? invariant(false) : void 0;
    renderedMatches = renderedMatches.slice(0, Math.min(renderedMatches.length, errorIndex + 1));
  }

  // If we're in a partial hydration mode, detect if we need to render down to
  // a given HydrateFallback while we load the rest of the hydration data
  let renderFallback = false;
  let fallbackIndex = -1;
  if (dataRouterState && future && future.v7_partialHydration) {
    for (let i = 0; i < renderedMatches.length; i++) {
      let match = renderedMatches[i];
      // Track the deepest fallback up until the first route without data
      if (match.route.HydrateFallback || match.route.hydrateFallbackElement) {
        fallbackIndex = i;
      }
      if (match.route.id) {
        let {
          loaderData,
          errors
        } = dataRouterState;
        let needsToRunLoader = match.route.loader && loaderData[match.route.id] === undefined && (!errors || errors[match.route.id] === undefined);
        if (match.route.lazy || needsToRunLoader) {
          // We found the first route that's not ready to render (waiting on
          // lazy, or has a loader that hasn't run yet).  Flag that we need to
          // render a fallback and render up until the appropriate fallback
          renderFallback = true;
          if (fallbackIndex >= 0) {
            renderedMatches = renderedMatches.slice(0, fallbackIndex + 1);
          } else {
            renderedMatches = [renderedMatches[0]];
          }
          break;
        }
      }
    }
  }
  return renderedMatches.reduceRight((outlet, match, index) => {
    // Only data routers handle errors/fallbacks
    let error;
    let shouldRenderHydrateFallback = false;
    let errorElement = null;
    let hydrateFallbackElement = null;
    if (dataRouterState) {
      error = errors && match.route.id ? errors[match.route.id] : undefined;
      errorElement = match.route.errorElement || defaultErrorElement;
      if (renderFallback) {
        if (fallbackIndex < 0 && index === 0) {
          warningOnce("route-fallback");
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = null;
        } else if (fallbackIndex === index) {
          shouldRenderHydrateFallback = true;
          hydrateFallbackElement = match.route.hydrateFallbackElement || null;
        }
      }
    }
    let matches = parentMatches.concat(renderedMatches.slice(0, index + 1));
    let getChildren = () => {
      let children;
      if (error) {
        children = errorElement;
      } else if (shouldRenderHydrateFallback) {
        children = hydrateFallbackElement;
      } else if (match.route.Component) {
        // Note: This is a de-optimized path since React won't re-use the
        // ReactElement since it's identity changes with each new
        // React.createElement call.  We keep this so folks can use
        // `<Route Component={...}>` in `<Routes>` but generally `Component`
        // usage is only advised in `RouterProvider` when we can convert it to
        // `element` ahead of time.
        children = /*#__PURE__*/reactExports.createElement(match.route.Component, null);
      } else if (match.route.element) {
        children = match.route.element;
      } else {
        children = outlet;
      }
      return /*#__PURE__*/reactExports.createElement(RenderedRoute, {
        match: match,
        routeContext: {
          outlet,
          matches,
          isDataRoute: dataRouterState != null
        },
        children: children
      });
    };
    // Only wrap in an error boundary within data router usages when we have an
    // ErrorBoundary/errorElement on this route.  Otherwise let it bubble up to
    // an ancestor ErrorBoundary/errorElement
    return dataRouterState && (match.route.ErrorBoundary || match.route.errorElement || index === 0) ? /*#__PURE__*/reactExports.createElement(RenderErrorBoundary, {
      location: dataRouterState.location,
      revalidation: dataRouterState.revalidation,
      component: errorElement,
      error: error,
      children: getChildren(),
      routeContext: {
        outlet: null,
        matches,
        isDataRoute: true
      }
    }) : getChildren();
  }, null);
}
var DataRouterHook$1 = /*#__PURE__*/function (DataRouterHook) {
  DataRouterHook["UseBlocker"] = "useBlocker";
  DataRouterHook["UseRevalidator"] = "useRevalidator";
  DataRouterHook["UseNavigateStable"] = "useNavigate";
  return DataRouterHook;
}(DataRouterHook$1 || {});
var DataRouterStateHook$1 = /*#__PURE__*/function (DataRouterStateHook) {
  DataRouterStateHook["UseBlocker"] = "useBlocker";
  DataRouterStateHook["UseLoaderData"] = "useLoaderData";
  DataRouterStateHook["UseActionData"] = "useActionData";
  DataRouterStateHook["UseRouteError"] = "useRouteError";
  DataRouterStateHook["UseNavigation"] = "useNavigation";
  DataRouterStateHook["UseRouteLoaderData"] = "useRouteLoaderData";
  DataRouterStateHook["UseMatches"] = "useMatches";
  DataRouterStateHook["UseRevalidator"] = "useRevalidator";
  DataRouterStateHook["UseNavigateStable"] = "useNavigate";
  DataRouterStateHook["UseRouteId"] = "useRouteId";
  return DataRouterStateHook;
}(DataRouterStateHook$1 || {});
function useDataRouterContext$1(hookName) {
  let ctx = reactExports.useContext(DataRouterContext);
  !ctx ? invariant(false) : void 0;
  return ctx;
}
function useDataRouterState(hookName) {
  let state = reactExports.useContext(DataRouterStateContext);
  !state ? invariant(false) : void 0;
  return state;
}
function useRouteContext(hookName) {
  let route = reactExports.useContext(RouteContext);
  !route ? invariant(false) : void 0;
  return route;
}

// Internal version with hookName-aware debugging
function useCurrentRouteId(hookName) {
  let route = useRouteContext();
  let thisRoute = route.matches[route.matches.length - 1];
  !thisRoute.route.id ? invariant(false) : void 0;
  return thisRoute.route.id;
}

/**
 * Returns the nearest ancestor Route error, which could be a loader/action
 * error or a render error.  This is intended to be called from your
 * ErrorBoundary/errorElement to display a proper error message.
 */
function useRouteError() {
  var _state$errors;
  let error = reactExports.useContext(RouteErrorContext);
  let state = useDataRouterState();
  let routeId = useCurrentRouteId();

  // If this was a render error, we put it in a RouteError context inside
  // of RenderErrorBoundary
  if (error !== undefined) {
    return error;
  }

  // Otherwise look for errors from our data router state
  return (_state$errors = state.errors) == null ? void 0 : _state$errors[routeId];
}

/**
 * Stable version of useNavigate that is used when we are in the context of
 * a RouterProvider.
 */
function useNavigateStable() {
  let {
    router
  } = useDataRouterContext$1(DataRouterHook$1.UseNavigateStable);
  let id = useCurrentRouteId(DataRouterStateHook$1.UseNavigateStable);
  let activeRef = reactExports.useRef(false);
  useIsomorphicLayoutEffect(() => {
    activeRef.current = true;
  });
  let navigate = reactExports.useCallback(function (to, options) {
    if (options === void 0) {
      options = {};
    }

    // Short circuit here since if this happens on first render the navigate
    // is useless because we haven't wired up our router subscriber yet
    if (!activeRef.current) return;
    if (typeof to === "number") {
      router.navigate(to);
    } else {
      router.navigate(to, _extends$1({
        fromRouteId: id
      }, options));
    }
  }, [router, id]);
  return navigate;
}
const alreadyWarned$1 = {};
function warningOnce(key, cond, message) {
  if (!alreadyWarned$1[key]) {
    alreadyWarned$1[key] = true;
  }
}
function logV6DeprecationWarnings(renderFuture, routerFuture) {
  if ((renderFuture == null ? void 0 : renderFuture.v7_startTransition) === undefined) ;
  if ((renderFuture == null ? void 0 : renderFuture.v7_relativeSplatPath) === undefined && (true)) ;
}
/**
 * Changes the current location.
 *
 * Note: This API is mostly useful in React.Component subclasses that are not
 * able to use hooks. In functional components, we recommend you use the
 * `useNavigate` hook instead.
 *
 * @see https://reactrouter.com/v6/components/navigate
 */
function Navigate(_ref4) {
  let {
    to,
    replace,
    state,
    relative
  } = _ref4;
  !useInRouterContext() ? invariant(false) : void 0;
  let {
    future,
    static: isStatic
  } = reactExports.useContext(NavigationContext);
  let {
    matches
  } = reactExports.useContext(RouteContext);
  let {
    pathname: locationPathname
  } = useLocation();
  let navigate = useNavigate();

  // Resolve the path outside of the effect so that when effects run twice in
  // StrictMode they navigate to the same place
  let path = resolveTo(to, getResolveToMatches(matches, future.v7_relativeSplatPath), locationPathname, relative === "path");
  let jsonPath = JSON.stringify(path);
  reactExports.useEffect(() => navigate(JSON.parse(jsonPath), {
    replace,
    state,
    relative
  }), [navigate, jsonPath, relative, replace, state]);
  return null;
}
/**
 * Renders the child route's element, if there is one.
 *
 * @see https://reactrouter.com/v6/components/outlet
 */
function Outlet(props) {
  return useOutlet(props.context);
}
/**
 * Declares an element that should be rendered at a certain URL path.
 *
 * @see https://reactrouter.com/v6/components/route
 */
function Route(_props) {
  invariant(false) ;
}
/**
 * Provides location context for the rest of the app.
 *
 * Note: You usually won't render a `<Router>` directly. Instead, you'll render a
 * router that is more specific to your environment such as a `<BrowserRouter>`
 * in web browsers or a `<StaticRouter>` for server rendering.
 *
 * @see https://reactrouter.com/v6/router-components/router
 */
function Router(_ref5) {
  let {
    basename: basenameProp = "/",
    children = null,
    location: locationProp,
    navigationType = Action.Pop,
    navigator,
    static: staticProp = false,
    future
  } = _ref5;
  !!useInRouterContext() ? invariant(false) : void 0;

  // Preserve trailing slashes on basename, so we can let the user control
  // the enforcement of trailing slashes throughout the app
  let basename = basenameProp.replace(/^\/*/, "/");
  let navigationContext = reactExports.useMemo(() => ({
    basename,
    navigator,
    static: staticProp,
    future: _extends$1({
      v7_relativeSplatPath: false
    }, future)
  }), [basename, future, navigator, staticProp]);
  if (typeof locationProp === "string") {
    locationProp = parsePath(locationProp);
  }
  let {
    pathname = "/",
    search = "",
    hash = "",
    state = null,
    key = "default"
  } = locationProp;
  let locationContext = reactExports.useMemo(() => {
    let trailingPathname = stripBasename(pathname, basename);
    if (trailingPathname == null) {
      return null;
    }
    return {
      location: {
        pathname: trailingPathname,
        search,
        hash,
        state,
        key
      },
      navigationType
    };
  }, [basename, pathname, search, hash, state, key, navigationType]);
  if (locationContext == null) {
    return null;
  }
  return /*#__PURE__*/reactExports.createElement(NavigationContext.Provider, {
    value: navigationContext
  }, /*#__PURE__*/reactExports.createElement(LocationContext.Provider, {
    children: children,
    value: locationContext
  }));
}
/**
 * A container for a nested tree of `<Route>` elements that renders the branch
 * that best matches the current location.
 *
 * @see https://reactrouter.com/v6/components/routes
 */
function Routes(_ref6) {
  let {
    children,
    location
  } = _ref6;
  return useRoutes(createRoutesFromChildren(children), location);
}
new Promise(() => {});

///////////////////////////////////////////////////////////////////////////////
// UTILS
///////////////////////////////////////////////////////////////////////////////

/**
 * Creates a route config from a React "children" object, which is usually
 * either a `<Route>` element or an array of them. Used internally by
 * `<Routes>` to create a route config from its children.
 *
 * @see https://reactrouter.com/v6/utils/create-routes-from-children
 */
function createRoutesFromChildren(children, parentPath) {
  if (parentPath === void 0) {
    parentPath = [];
  }
  let routes = [];
  reactExports.Children.forEach(children, (element, index) => {
    if (! /*#__PURE__*/reactExports.isValidElement(element)) {
      // Ignore non-elements. This allows people to more easily inline
      // conditionals in their route config.
      return;
    }
    let treePath = [...parentPath, index];
    if (element.type === reactExports.Fragment) {
      // Transparently support React.Fragment and its children.
      routes.push.apply(routes, createRoutesFromChildren(element.props.children, treePath));
      return;
    }
    !(element.type === Route) ? invariant(false) : void 0;
    !(!element.props.index || !element.props.children) ? invariant(false) : void 0;
    let route = {
      id: element.props.id || treePath.join("-"),
      caseSensitive: element.props.caseSensitive,
      element: element.props.element,
      Component: element.props.Component,
      index: element.props.index,
      path: element.props.path,
      loader: element.props.loader,
      action: element.props.action,
      errorElement: element.props.errorElement,
      ErrorBoundary: element.props.ErrorBoundary,
      hasErrorBoundary: element.props.ErrorBoundary != null || element.props.errorElement != null,
      shouldRevalidate: element.props.shouldRevalidate,
      handle: element.props.handle,
      lazy: element.props.lazy
    };
    if (element.props.children) {
      route.children = createRoutesFromChildren(element.props.children, treePath);
    }
    routes.push(route);
  });
  return routes;
}

/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */

function _extends() {
  _extends = Object.assign ? Object.assign.bind() : function (target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}
function _objectWithoutPropertiesLoose(source, excluded) {
  if (source == null) return {};
  var target = {};
  var sourceKeys = Object.keys(source);
  var key, i;
  for (i = 0; i < sourceKeys.length; i++) {
    key = sourceKeys[i];
    if (excluded.indexOf(key) >= 0) continue;
    target[key] = source[key];
  }
  return target;
}
function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
}
function shouldProcessLinkClick(event, target) {
  return event.button === 0 && (
  // Ignore everything but left clicks
  !target || target === "_self") &&
  // Let browser handle "target=_blank" etc.
  !isModifiedEvent(event) // Ignore clicks with modifier keys
  ;
}
/**
 * Creates a URLSearchParams object using the given initializer.
 *
 * This is identical to `new URLSearchParams(init)` except it also
 * supports arrays as values in the object form of the initializer
 * instead of just strings. This is convenient when you need multiple
 * values for a given key, but don't want to use an array initializer.
 *
 * For example, instead of:
 *
 *   let searchParams = new URLSearchParams([
 *     ['sort', 'name'],
 *     ['sort', 'price']
 *   ]);
 *
 * you can do:
 *
 *   let searchParams = createSearchParams({
 *     sort: ['name', 'price']
 *   });
 */
function createSearchParams(init) {
  if (init === void 0) {
    init = "";
  }
  return new URLSearchParams(typeof init === "string" || Array.isArray(init) || init instanceof URLSearchParams ? init : Object.keys(init).reduce((memo, key) => {
    let value = init[key];
    return memo.concat(Array.isArray(value) ? value.map(v => [key, v]) : [[key, value]]);
  }, []));
}
function getSearchParamsForLocation(locationSearch, defaultSearchParams) {
  let searchParams = createSearchParams(locationSearch);
  if (defaultSearchParams) {
    // Use `defaultSearchParams.forEach(...)` here instead of iterating of
    // `defaultSearchParams.keys()` to work-around a bug in Firefox related to
    // web extensions. Relevant Bugzilla tickets:
    // https://bugzilla.mozilla.org/show_bug.cgi?id=1414602
    // https://bugzilla.mozilla.org/show_bug.cgi?id=1023984
    defaultSearchParams.forEach((_, key) => {
      if (!searchParams.has(key)) {
        defaultSearchParams.getAll(key).forEach(value => {
          searchParams.append(key, value);
        });
      }
    });
  }
  return searchParams;
}

const _excluded = ["onClick", "relative", "reloadDocument", "replace", "state", "target", "to", "preventScrollReset", "viewTransition"],
  _excluded2 = ["aria-current", "caseSensitive", "className", "end", "style", "to", "viewTransition", "children"];
// HEY YOU! DON'T TOUCH THIS VARIABLE!
//
// It is replaced with the proper version at build time via a babel plugin in
// the rollup config.
//
// Export a global property onto the window for React Router detection by the
// Core Web Vitals Technology Report.  This way they can configure the `wappalyzer`
// to detect and properly classify live websites as being built with React Router:
// https://github.com/HTTPArchive/wappalyzer/blob/main/src/technologies/r.json
const REACT_ROUTER_VERSION = "6";
try {
  window.__reactRouterVersion = REACT_ROUTER_VERSION;
} catch (e) {
  // no-op
}
const ViewTransitionContext = /*#__PURE__*/reactExports.createContext({
  isTransitioning: false
});
//#endregion
////////////////////////////////////////////////////////////////////////////////
//#region Components
////////////////////////////////////////////////////////////////////////////////
/**
  Webpack + React 17 fails to compile on any of the following because webpack
  complains that `startTransition` doesn't exist in `React`:
  * import { startTransition } from "react"
  * import * as React from from "react";
    "startTransition" in React ? React.startTransition(() => setState()) : setState()
  * import * as React from from "react";
    "startTransition" in React ? React["startTransition"](() => setState()) : setState()

  Moving it to a constant such as the following solves the Webpack/React 17 issue:
  * import * as React from from "react";
    const START_TRANSITION = "startTransition";
    START_TRANSITION in React ? React[START_TRANSITION](() => setState()) : setState()

  However, that introduces webpack/terser minification issues in production builds
  in React 18 where minification/obfuscation ends up removing the call of
  React.startTransition entirely from the first half of the ternary.  Grabbing
  this exported reference once up front resolves that issue.

  See https://github.com/remix-run/react-router/issues/10579
*/
const START_TRANSITION = "startTransition";
const startTransitionImpl = React[START_TRANSITION];
/**
 * A `<Router>` for use in web browsers. Provides the cleanest URLs.
 */
function BrowserRouter(_ref4) {
  let {
    basename,
    children,
    future,
    window
  } = _ref4;
  let historyRef = reactExports.useRef();
  if (historyRef.current == null) {
    historyRef.current = createBrowserHistory({
      window,
      v5Compat: true
    });
  }
  let history = historyRef.current;
  let [state, setStateImpl] = reactExports.useState({
    action: history.action,
    location: history.location
  });
  let {
    v7_startTransition
  } = future || {};
  let setState = reactExports.useCallback(newState => {
    v7_startTransition && startTransitionImpl ? startTransitionImpl(() => setStateImpl(newState)) : setStateImpl(newState);
  }, [setStateImpl, v7_startTransition]);
  reactExports.useLayoutEffect(() => history.listen(setState), [history, setState]);
  reactExports.useEffect(() => logV6DeprecationWarnings(future), [future]);
  return /*#__PURE__*/reactExports.createElement(Router, {
    basename: basename,
    children: children,
    location: state.location,
    navigationType: state.action,
    navigator: history,
    future: future
  });
}
const isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined" && typeof window.document.createElement !== "undefined";
const ABSOLUTE_URL_REGEX = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
/**
 * The public API for rendering a history-aware `<a>`.
 */
const Link = /*#__PURE__*/reactExports.forwardRef(function LinkWithRef(_ref7, ref) {
  let {
      onClick,
      relative,
      reloadDocument,
      replace,
      state,
      target,
      to,
      preventScrollReset,
      viewTransition
    } = _ref7,
    rest = _objectWithoutPropertiesLoose(_ref7, _excluded);
  let {
    basename
  } = reactExports.useContext(NavigationContext);
  // Rendered into <a href> for absolute URLs
  let absoluteHref;
  let isExternal = false;
  if (typeof to === "string" && ABSOLUTE_URL_REGEX.test(to)) {
    // Render the absolute href server- and client-side
    absoluteHref = to;
    // Only check for external origins client-side
    if (isBrowser) {
      try {
        let currentUrl = new URL(window.location.href);
        let targetUrl = to.startsWith("//") ? new URL(currentUrl.protocol + to) : new URL(to);
        let path = stripBasename(targetUrl.pathname, basename);
        if (targetUrl.origin === currentUrl.origin && path != null) {
          // Strip the protocol/origin/basename for same-origin absolute URLs
          to = path + targetUrl.search + targetUrl.hash;
        } else {
          isExternal = true;
        }
      } catch (e) {
      }
    }
  }
  // Rendered into <a href> for relative URLs
  let href = useHref(to, {
    relative
  });
  let internalOnClick = useLinkClickHandler(to, {
    replace,
    state,
    target,
    preventScrollReset,
    relative,
    viewTransition
  });
  function handleClick(event) {
    if (onClick) onClick(event);
    if (!event.defaultPrevented) {
      internalOnClick(event);
    }
  }
  return (
    /*#__PURE__*/
    // eslint-disable-next-line jsx-a11y/anchor-has-content
    reactExports.createElement("a", _extends({}, rest, {
      href: absoluteHref || href,
      onClick: isExternal || reloadDocument ? onClick : handleClick,
      ref: ref,
      target: target
    }))
  );
});
/**
 * A `<Link>` wrapper that knows if it's "active" or not.
 */
const NavLink = /*#__PURE__*/reactExports.forwardRef(function NavLinkWithRef(_ref8, ref) {
  let {
      "aria-current": ariaCurrentProp = "page",
      caseSensitive = false,
      className: classNameProp = "",
      end = false,
      style: styleProp,
      to,
      viewTransition,
      children
    } = _ref8,
    rest = _objectWithoutPropertiesLoose(_ref8, _excluded2);
  let path = useResolvedPath(to, {
    relative: rest.relative
  });
  let location = useLocation();
  let routerState = reactExports.useContext(DataRouterStateContext);
  let {
    navigator,
    basename
  } = reactExports.useContext(NavigationContext);
  let isTransitioning = routerState != null &&
  // Conditional usage is OK here because the usage of a data router is static
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useViewTransitionState(path) && viewTransition === true;
  let toPathname = navigator.encodeLocation ? navigator.encodeLocation(path).pathname : path.pathname;
  let locationPathname = location.pathname;
  let nextLocationPathname = routerState && routerState.navigation && routerState.navigation.location ? routerState.navigation.location.pathname : null;
  if (!caseSensitive) {
    locationPathname = locationPathname.toLowerCase();
    nextLocationPathname = nextLocationPathname ? nextLocationPathname.toLowerCase() : null;
    toPathname = toPathname.toLowerCase();
  }
  if (nextLocationPathname && basename) {
    nextLocationPathname = stripBasename(nextLocationPathname, basename) || nextLocationPathname;
  }
  // If the `to` has a trailing slash, look at that exact spot.  Otherwise,
  // we're looking for a slash _after_ what's in `to`.  For example:
  //
  // <NavLink to="/users"> and <NavLink to="/users/">
  // both want to look for a / at index 6 to match URL `/users/matt`
  const endSlashPosition = toPathname !== "/" && toPathname.endsWith("/") ? toPathname.length - 1 : toPathname.length;
  let isActive = locationPathname === toPathname || !end && locationPathname.startsWith(toPathname) && locationPathname.charAt(endSlashPosition) === "/";
  let isPending = nextLocationPathname != null && (nextLocationPathname === toPathname || !end && nextLocationPathname.startsWith(toPathname) && nextLocationPathname.charAt(toPathname.length) === "/");
  let renderProps = {
    isActive,
    isPending,
    isTransitioning
  };
  let ariaCurrent = isActive ? ariaCurrentProp : undefined;
  let className;
  if (typeof classNameProp === "function") {
    className = classNameProp(renderProps);
  } else {
    // If the className prop is not a function, we use a default `active`
    // class for <NavLink />s that are active. In v5 `active` was the default
    // value for `activeClassName`, but we are removing that API and can still
    // use the old default behavior for a cleaner upgrade path and keep the
    // simple styling rules working as they currently do.
    className = [classNameProp, isActive ? "active" : null, isPending ? "pending" : null, isTransitioning ? "transitioning" : null].filter(Boolean).join(" ");
  }
  let style = typeof styleProp === "function" ? styleProp(renderProps) : styleProp;
  return /*#__PURE__*/reactExports.createElement(Link, _extends({}, rest, {
    "aria-current": ariaCurrent,
    className: className,
    ref: ref,
    style: style,
    to: to,
    viewTransition: viewTransition
  }), typeof children === "function" ? children(renderProps) : children);
});
//#endregion
////////////////////////////////////////////////////////////////////////////////
//#region Hooks
////////////////////////////////////////////////////////////////////////////////
var DataRouterHook;
(function (DataRouterHook) {
  DataRouterHook["UseScrollRestoration"] = "useScrollRestoration";
  DataRouterHook["UseSubmit"] = "useSubmit";
  DataRouterHook["UseSubmitFetcher"] = "useSubmitFetcher";
  DataRouterHook["UseFetcher"] = "useFetcher";
  DataRouterHook["useViewTransitionState"] = "useViewTransitionState";
})(DataRouterHook || (DataRouterHook = {}));
var DataRouterStateHook;
(function (DataRouterStateHook) {
  DataRouterStateHook["UseFetcher"] = "useFetcher";
  DataRouterStateHook["UseFetchers"] = "useFetchers";
  DataRouterStateHook["UseScrollRestoration"] = "useScrollRestoration";
})(DataRouterStateHook || (DataRouterStateHook = {}));
function useDataRouterContext(hookName) {
  let ctx = reactExports.useContext(DataRouterContext);
  !ctx ? invariant(false) : void 0;
  return ctx;
}
// External hooks
/**
 * Handles the click behavior for router `<Link>` components. This is useful if
 * you need to create custom `<Link>` components with the same click behavior we
 * use in our exported `<Link>`.
 */
function useLinkClickHandler(to, _temp) {
  let {
    target,
    replace: replaceProp,
    state,
    preventScrollReset,
    relative,
    viewTransition
  } = _temp === void 0 ? {} : _temp;
  let navigate = useNavigate();
  let location = useLocation();
  let path = useResolvedPath(to, {
    relative
  });
  return reactExports.useCallback(event => {
    if (shouldProcessLinkClick(event, target)) {
      event.preventDefault();
      // If the URL hasn't changed, a regular <a> will do a replace instead of
      // a push, so do the same here unless the replace prop is explicitly set
      let replace = replaceProp !== undefined ? replaceProp : createPath(location) === createPath(path);
      navigate(to, {
        replace,
        state,
        preventScrollReset,
        relative,
        viewTransition
      });
    }
  }, [location, navigate, path, replaceProp, state, target, to, preventScrollReset, relative, viewTransition]);
}
/**
 * A convenient wrapper for reading and writing search parameters via the
 * URLSearchParams interface.
 */
function useSearchParams(defaultInit) {
  let defaultSearchParamsRef = reactExports.useRef(createSearchParams(defaultInit));
  let hasSetSearchParamsRef = reactExports.useRef(false);
  let location = useLocation();
  let searchParams = reactExports.useMemo(() =>
  // Only merge in the defaults if we haven't yet called setSearchParams.
  // Once we call that we want those to take precedence, otherwise you can't
  // remove a param with setSearchParams({}) if it has an initial value
  getSearchParamsForLocation(location.search, hasSetSearchParamsRef.current ? null : defaultSearchParamsRef.current), [location.search]);
  let navigate = useNavigate();
  let setSearchParams = reactExports.useCallback((nextInit, navigateOptions) => {
    const newSearchParams = createSearchParams(typeof nextInit === "function" ? nextInit(searchParams) : nextInit);
    hasSetSearchParamsRef.current = true;
    navigate("?" + newSearchParams, navigateOptions);
  }, [navigate, searchParams]);
  return [searchParams, setSearchParams];
}
/**
 * Return a boolean indicating if there is an active view transition to the
 * given href.  You can use this value to render CSS classes or viewTransitionName
 * styles onto your elements
 *
 * @param href The destination href
 * @param [opts.relative] Relative routing type ("route" | "path")
 */
function useViewTransitionState(to, opts) {
  if (opts === void 0) {
    opts = {};
  }
  let vtContext = reactExports.useContext(ViewTransitionContext);
  !(vtContext != null) ? invariant(false) : void 0;
  let {
    basename
  } = useDataRouterContext(DataRouterHook.useViewTransitionState);
  let path = useResolvedPath(to, {
    relative: opts.relative
  });
  if (!vtContext.isTransitioning) {
    return false;
  }
  let currentPath = stripBasename(vtContext.currentLocation.pathname, basename) || vtContext.currentLocation.pathname;
  let nextPath = stripBasename(vtContext.nextLocation.pathname, basename) || vtContext.nextLocation.pathname;
  // Transition is active if we're going to or coming from the indicated
  // destination.  This ensures that other PUSH navigations that reverse
  // an indicated transition apply.  I.e., on the list view you have:
  //
  //   <NavLink to="/details/1" viewTransition>
  //
  // If you click the breadcrumb back to the list view:
  //
  //   <NavLink to="/list" viewTransition>
  //
  // We should apply the transition because it's indicated as active going
  // from /list -> /details/1 and therefore should be active on the reverse
  // (even though this isn't strictly a POP reverse)
  return matchPath(path.pathname, nextPath) != null || matchPath(path.pathname, currentPath) != null;
}

const demoAccounts = [
  ['faculty-1', 'Dr. Meera Kapoor', 'faculty@demo.com', 'faculty', 'FAC-0142', 'Computer Science & Engineering', 'faculty123'],
  ['student-1', 'Ranveer Singh', 'student@demo.com', 'student', '102303001', 'B.E. Computer Engineering', 'student123'],
  ['admin-1', 'Neha Malhotra', 'admin@demo.com', 'admin', 'ADM-0001', 'Academic Administration', 'admin123'],
];

const demoLoginOptions = Object.freeze(demoAccounts.map(([, , email, role, , , password]) => ({
  email, role, password,
})));

const studentNames = [
  'Manshaan Singh', 'Harmanjot Singh', 'Aanya Sharma', 'Vivaan Gupta', 'Ishita Bansal',
  'Arjun Mehta', 'Simran Kaur', 'Kabir Sethi', 'Diya Verma', 'Rohan Arora',
  'Navya Gill', 'Aditya Rao', 'Anika Jain', 'Riya Chawla', 'Dev Khanna',
  'Mehak Joshi', 'Amrit Dhillon', 'Tara Nair', 'Nikhil Sood', 'Avni Grewal',
  'Samar Bhatia', 'Sneha Mittal', 'Yuvraj Sidhu', 'Ritika Ahuja', 'Aarav Goel',
  'Kiara Anand', 'Jasleen Kaur', 'Karan Puri', 'Myra Walia', 'Manav Jain', 'Zoya Suri',
];

const departments = { computing: 'Computer Science & Engineering', mathematics: 'Mathematics' };
const catalog = [
  ['cloud', 'UCS531', 'Cloud Computing', 'COE 4A', departments.computing, 'faculty-1', 'Lecture Hall B-201', 'Distributed systems, virtualization, and cloud application architecture.'],
  ['database', 'UCS503', 'Database Management Systems', 'COE 4B', departments.computing, 'faculty-1', 'Lecture Hall C-104', 'Relational data models, SQL, transactions, and database design.'],
  ['systems', 'UCS510', 'Operating Systems', 'COE 4A', departments.computing, 'faculty-1', 'Lecture Hall B-204', 'Process scheduling, memory management, and operating system primitives.'],
  ['math', 'UTA013', 'Mathematics', 'COE 4C', departments.mathematics, 'faculty-2', 'Lecture Hall A-103', 'Linear algebra, probability, and applied mathematical methods.'],
];

function dateBefore(days, hour) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString()
}

function createMockData() {
  const accounts = [
    ...demoAccounts,
    ['faculty-2', 'Dr. Raghav Menon', 'raghav.menon@example.edu', 'faculty', 'FAC-0219', departments.mathematics, null],
    ...studentNames.map((name, i) => [
      `student-${i + 2}`, name, `${name.toLowerCase().replace(' ', '.')}${i + 2}@example.edu`,
      'student', String(102303002 + i), i < 24 ? 'B.E. Computer Engineering' : 'B.E. Computer Science',
      null,
    ]),
  ];
  const term = new Date().getMonth() < 6 ? 'Even semester' : 'Odd semester';
  const users = accounts.map(([id, name, email, role, reference, department]) => ({
    id, name, email, role, reference, department, active: true,
  }));
  const courses = catalog.map(([id, code, title, section, department, facultyId, location, description]) => ({
    id, code, title, section, department, facultyId, location, description, term, active: true,
  }));
  const passwords = Object.fromEntries(accounts.filter(account => account[6]).map(account => [account[0], account[6]]));
  const enrollments = courses.flatMap((course, courseIndex) =>
    users.filter(user => user.role === 'student').flatMap((student, studentIndex) => (
      studentIndex > 2 && (studentIndex + courseIndex * 3) % 7 < 2 ? [] : [{
        id: `${course.id}-${student.id}`, courseId: course.id, studentId: student.id,
        enrolledAt: dateBefore(53, 9), active: true,
      }]
    )),
  );
  const sessions = courses.flatMap((course, courseIndex) => Array.from({ length: 10 }, (_, i) => {
    const startedAt = dateBefore(1 + courseIndex % 2 + i * 4, 9 + courseIndex);
    const endedAt = new Date(Date.parse(startedAt) + 50 * 60_000).toISOString();
    return {
      id: `${course.id}-session-${10 - i}`,
      courseId: course.id,
      facultyId: course.facultyId,
      title: `Lecture ${10 - i}`,
      startedAt,
      endedAt,
      expiresAt: new Date(Date.parse(startedAt) + 60_000).toISOString(),
      token: null,
      studentIds: enrollments.filter(row => row.courseId === course.id).map(row => row.studentId),
    }
  }));
  const attendance = sessions.flatMap((session, sessionIndex) =>
    session.studentIds.flatMap((studentId, i) => {
      const lecture = sessionIndex % 10;
      const course = Math.floor(sessionIndex / 10);
      const seed = (i * 19 + lecture * 13 + course * 7 + i * lecture * 3) % 100;
      const present = studentId === 'student-1'
        ? lecture >= [1, 2, 4, 1][course]
        : seed >= (i % 8 === 3 ? 40 : 9 + i % 15);
      return present ? [{
        id: `${session.id}-${studentId}`,
        sessionId: session.id,
        studentId,
        markedAt: new Date(Date.parse(session.startedAt) + ((i * 7) % 50 + 2) * 1000).toISOString(),
        method: 'qr',
      }] : []
    }),
  );
  return { users, courses, enrollments, sessions, attendance, passwords, resets: {} }
}

function requireActor(workspace, actor, roles = ['admin', 'faculty', 'student']) {
  const account = workspace.users.find(user => user.id === actor?.id && user.active);
  if (!account || !roles.includes(account.role)) throw new Error('You do not have access to this action.')
  return account
}

function courseFor(workspace, id) {
  const course = workspace.courses.find(row => row.id === id);
  if (!course) throw new Error('This course could not be found.')
  return course
}

function requireCourseManager(workspace, actor, id) {
  const account = requireActor(workspace, actor, ['admin', 'faculty']);
  const course = courseFor(workspace, id);
  if (account.role !== 'admin' && course.facultyId !== account.id) {
    throw new Error('You do not manage this course.')
  }
  return course
}

function visibleCourses(workspace, actor) {
  const account = requireActor(workspace, actor);
  if (account.role === 'admin') return workspace.courses
  if (account.role === 'faculty') return workspace.courses.filter(course => course.facultyId === account.id)
  const courseIds = new Set(workspace.enrollments
    .filter(row => row.studentId === account.id).map(row => row.courseId));
  return workspace.courses.filter(course => courseIds.has(course.id))
}

function required(value, label) {
  const normalized = String(value ?? '').trim();
  if (!normalized) throw new Error(`${label} is required.`)
  return normalized
}

function validEmail(value) {
  const email = required(value, 'Email address').toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Enter a valid email address.')
  return email
}

function validPassword(value) {
  if (typeof value !== 'string' || value.length < 8) {
    throw new Error('Use a password with at least 8 characters.')
  }
  return value
}

const storageKey = 'rollcall.workspace.v1';
const changeEvent = 'rollcall:workspace-change';

function readWorkspace() {
  const contents = localStorage.getItem(storageKey);
  if (contents) return JSON.parse(contents)
  const workspace = createMockData();
  localStorage.setItem(storageKey, JSON.stringify(workspace));
  return workspace
}

async function updateWorkspace(mutate) {
  const commit = () => {
    const workspace = readWorkspace();
    const result = mutate(workspace);
    localStorage.setItem(storageKey, JSON.stringify(workspace));
    globalThis.dispatchEvent(new Event(changeEvent));
    return result
  };
  if (globalThis.navigator?.locks) return navigator.locks.request(storageKey, commit)
  return commit()
}

function subscribeWorkspace(listener) {
  const onStorage = event => {
    if (event.key === storageKey || event.key === null) listener();
  };
  globalThis.addEventListener('storage', onStorage);
  globalThis.addEventListener(changeEvent, listener);
  return () => {
    globalThis.removeEventListener('storage', onStorage);
    globalThis.removeEventListener(changeEvent, listener);
  }
}

const authKey = 'rollcall.account.v1';

const localAuthAdapter = {
  async demoOptions() {
    return demoLoginOptions
  },
  async currentUser() {
    const id = sessionStorage.getItem(authKey);
    if (!id) return null
    const user = readWorkspace().users.find(row => row.id === id && row.active);
    if (!user) sessionStorage.removeItem(authKey);
    return user ?? null
  },
  async login({ email, password }) {
    const workspace = readWorkspace();
    const user = workspace.users.find(row => row.active && row.email === email.trim().toLowerCase());
    if (!user || !workspace.passwords[user.id] || workspace.passwords[user.id] !== password) {
      throw new Error('Check your email address and password and try again.')
    }
    sessionStorage.setItem(authKey, user.id);
    return user
  },
  async logout() {
    sessionStorage.removeItem(authKey);
  },
  async requestPasswordReset(email) {
    const normalized = validEmail(email);
    return updateWorkspace(workspace => {
      const user = workspace.users.find(row => row.email === normalized && row.active);
      if (!user) throw new Error('This email does not match an active demo account.')
      const token = crypto.randomUUID();
      workspace.resets[user.id] = { token, expiresAt: Date.now() + 15 * 60_000 };
      return { demoCode: token }
    })
  },
  async resetPassword({ email, code, password }) {
    const normalized = validEmail(email);
    const nextPassword = validPassword(password);
    await updateWorkspace(workspace => {
      const user = workspace.users.find(row => row.email === normalized && row.active);
      const reset = user && workspace.resets[user.id];
      if (!reset || reset.token !== code.trim() || reset.expiresAt <= Date.now()) {
        throw new Error('That reset code is invalid or expired. Request a new code.')
      }
      workspace.passwords[user.id] = nextPassword;
      delete workspace.resets[user.id];
    });
  },
};

function awsAdapter(service, methods) {
  return Object.fromEntries(methods.map(method => [
    method,
    async () => { throw new Error(`AWS ${service}.${method} is scheduled for Phase 2. Set VITE_DATA_PROVIDER=LOCAL to use the demo.`) },
  ]))
}

const awsAuthAdapter = awsAdapter('auth', ['demoOptions','currentUser','login','logout','requestPasswordReset','resetPassword']);

const appConfig = Object.freeze({
  name: 'Rollcall',
  institution: 'Thapar University',
  dataProvider: ({})?.VITE_DATA_PROVIDER || 'LOCAL',
  attendanceThreshold: 75,
  qrDurationSeconds: 60,
});

function chooseAdapter(local, aws) {
  switch (appConfig.dataProvider) {
    case 'LOCAL': return local
    case 'AWS': return aws
    default: throw new Error('Set VITE_DATA_PROVIDER to LOCAL or AWS.')
  }
}

const subscribeChanges = chooseAdapter(subscribeWorkspace, () => () => {});

const authService = chooseAdapter(localAuthAdapter, awsAuthAdapter);

function icon(path) {
  return function Icon({ size = 24, strokeWidth = 1.8, ...props }) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "svg",
      {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        ...props,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: path })
      }
    );
  };
}
const Activity = icon("M3 12h4l3-8 4 16 3-8h4");
const ArrowDownToLine = icon("M12 3v12m-4-4 4 4 4-4M5 20h14");
const ArrowLeft = icon("M19 12H5m7 7-7-7 7-7");
const ArrowRight = icon("M5 12h14m-7-7 7 7-7 7");
const ArrowUpRight = icon("M7 17 17 7M7 7h10v10");
const BookOpen = icon("M12 6v15M3 5h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v14h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3z");
const Building2 = icon("M4 21h16M6 21V3h10v18m0-12h3v12M9 7h1m2 0h1M9 11h1m2 0h1m-4 4h1m2 0h1");
const CalendarDays = icon("M8 2v4m8-4v4M3 10h18M5 4h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm3 11h.01m4 0h.01m4 0h.01");
const Camera = icon("M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zm12 7a4 4 0 1 0-8 0 4 4 0 0 0 8 0z");
const ChartNoAxesCombined = icon("M3 3v18h18M6 15l4-5 4 3 6-7m-4 0h4v4");
const Check = icon("m5 12 4 4L19 6");
const ChevronDown = icon("m6 9 6 6 6-6");
const ChevronRight = icon("m9 18 6-6-6-6");
const CircleAlert = icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v4m0 4h.01");
const ClipboardList = icon("M8 5H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3m-6-2h4a2 2 0 0 1 2 2v2H8V5a2 2 0 0 1 2-2zm0 9h6m-6 4h6m-9-4h.01m0 4h.01");
const Clock3 = icon("M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-14v4h4");
const Copy = icon("M8 8h12v13H8zM16 5V3H3v13h2");
const Eye = icon("M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zm13 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0z");
const EyeOff = icon("m3 3 18 18M2 12s4-7 10-7c6 0 10 7 10 7a17 17 0 0 1-3 4m-4 2c-1 .6-2 1-3 1-6 0-10-7-10-7");
const GraduationCap = icon("m2 10 10-5 10 5-10 5-10-5zm4 2v5c4 3 8 3 12 0v-5m4-2v6");
const LayoutDashboard = icon("M3 3h8v11H3zm10 0h8v6h-8zm0 8h8v10h-8zM3 16h8v5H3z");
const ListChecks = icon("m3 6 2 2 3-4m2 2h11M3 12l2 2 3-4m2 2h11m-18 6 2 2 3-4m2 2h11");
const LogOut = icon("M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m4-13 5 5-5 5m5-5H8");
const Mail = icon("M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm-2 3 10 6 10-6");
const Menu = icon("M4 6h16M4 12h16M4 18h16");
const Plus = icon("M12 5v14m-7-7h14");
const QrCode = icon("M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h3v3h3v3m-6 0h.01M12 6h.01M6 12h.01M12 12h.01M21 12h.01");
const RefreshCw = icon("M20 6v5h-5m5 0a8 8 0 0 0-14-5m-2 12v-5h5m-5 0a8 8 0 0 0 14 5");
const ScanLine = icon("M4 8V6a2 2 0 0 1 2-2h2m8 0h2a2 2 0 0 1 2 2v2m0 8v2a2 2 0 0 1-2 2h-2m-8 0H6a2 2 0 0 1-2-2v-2M4 12h16");
const Search = icon("M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-2 5 6 6");
const Settings2 = icon("M3 7h7m4 0h7M3 17h12m4 0h2m-7-10a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm5 10a2 2 0 1 0-4 0 2 2 0 0 0 4 0z");
const ShieldCheck = icon("M12 22C5 19 3 15 3 6l9-4 9 4c0 9-2 13-9 16zm-4-10 3 3 5-6");
const Square = icon("M5 5h14v14H5z");
const UserRound = icon("M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2");
const UsersRound = icon("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zm3-4a4 4 0 0 1 0 8");
const X = icon("m6 6 12 12M18 6 6 18");

const AppContext = reactExports.createContext(null);
function AppProvider({ children }) {
  const [user, setUser] = reactExports.useState(null);
  const [ready, setReady] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [revision, setRevision] = reactExports.useState(0);
  const [notice, setNotice] = reactExports.useState(null);
  const refresh = reactExports.useCallback(() => setRevision((value) => value + 1), []);
  const notify = reactExports.useCallback((message, kind = "success") => setNotice({ message, kind }), []);
  reactExports.useEffect(() => subscribeChanges(refresh), [refresh]);
  reactExports.useEffect(() => {
    let active = true;
    authService.currentUser().then((account) => {
      if (active) {
        setUser(account);
        setError("");
        setReady(true);
      }
    }).catch((err) => {
      if (active) {
        setError(err.message);
        setReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, [revision]);
  reactExports.useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(null), 4e3);
    return () => clearTimeout(timeout);
  }, [notice]);
  async function login(values) {
    const account = await authService.login(values);
    setUser(account);
    refresh();
    return account;
  }
  async function logout() {
    try {
      await authService.logout();
      setUser(null);
      refresh();
    } catch (err) {
      notify(err.message, "error");
    }
  }
  const NoticeIcon = notice?.kind === "error" ? CircleAlert : Check;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AppContext.Provider, { value: { user, ready, error, revision, refresh, login, logout, notify }, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "notice-area", "aria-live": "polite", children: notice && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `toast ${notice.kind}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(NoticeIcon, { size: 18 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: notice.message }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "icon-button", "aria-label": "Dismiss notification", onClick: () => setNotice(null), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 }) })
    ] }) })
  ] });
}
const useApp = () => reactExports.useContext(AppContext);

const percent = value => value === null || value === undefined ? '—' : `${value}%`;

const initials = name => name.trim().replace(/^Dr\.\s+/, '').split(/\s+/)
  .slice(0, 2).map(part => part[0]).join('').toUpperCase();

const dateLabel = (value, options = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  value ? new Intl.DateTimeFormat('en-IN', options).format(new Date(value)) : '—';

const timeLabel = value => dateLabel(value, { hour: 'numeric', minute: '2-digit' });

const number = value => new Intl.NumberFormat('en-IN').format(value);

const roleName = { faculty: 'Faculty', student: 'Student', admin: 'Administrator' };

function matches(query, ...values) {
  const term = query.trim().toLowerCase();
  return values.some(value => String(value ?? '').toLowerCase().includes(term))
}

function Brand({ subtitle, to = "/" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "brand", to, "aria-label": "Rollcall home", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brand-symbol", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScanLine, { size: 23, strokeWidth: 2.2 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
        "Rollcall",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "brand-period", children: "." })
      ] }),
      subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: subtitle })
    ] })
  ] });
}
function Button({ to, children, icon: Icon, variant = "primary", className = "", type = "button", ...props }) {
  const classes = `button button-${variant} ${className}`;
  const content = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    Icon && /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children })
  ] });
  return to ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, className: classes, ...props, children: content }) : /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type, className: classes, ...props, children: content });
}
function PageIntro({ title, description, children, meta }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "page-intro", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      meta && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: meta }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: title }),
      description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description })
    ] }),
    children && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "page-actions", children })
  ] });
}
function Panel({ title, description, action, className = "", children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: `panel ${className}`, children: [
    (title || action) && /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "panel-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        title && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description })
      ] }),
      action
    ] }),
    children
  ] });
}
function Avatar({ name, tone = "", large = false }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `avatar ${tone} ${large ? "avatar-large" : ""}`, "aria-hidden": "true", children: initials(name) });
}
function Badge({ children, tone = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `badge ${tone}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("i", { "aria-hidden": "true" }),
    children
  ] });
}
function StatusBadge({ status }) {
  const colors = { Present: "green", Absent: "red", Completed: "gray", Pending: "amber", Open: "green", Active: "green", Inactive: "gray", Archived: "gray" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { tone: colors[status], children: status });
}
function Empty({ title = "Nothing here yet", description, icon: Icon = ClipboardList, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "empty", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "empty-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 21 }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title }),
    description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description }),
    children
  ] });
}
function Alert({ children, tone = "error" }) {
  if (!children) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `alert alert-${tone}`, role: tone === "error" ? "alert" : "status", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 18 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children })
  ] });
}
function Loading() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "loading", role: "status", "aria-label": "Loading workspace", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-title" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-line" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton-grid", children: [1, 2, 3, 4].map((value) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton" }, value)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "skeleton skeleton-panel" })
  ] });
}
function Resource({ source, children }) {
  if (source.error) return /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: source.error });
  if (!source.data) return /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {});
  return children(source.data);
}
function TextField({ label, help, className = "", ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `field ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { ...props }),
    help && /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: help })
  ] });
}
function SelectField({ label, children, className = "", ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `field ${className}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("select", { ...props, children })
  ] });
}
function SearchField({ value, onChange, placeholder = "Search", label = placeholder }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "search-field", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 17 }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "search", placeholder, value, onChange: (event) => onChange(event.target.value) })
  ] });
}
function DataTable({ columns, rows, empty = "No matching results", description, caption }) {
  if (!rows.length) return /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: empty, description });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-scroll", tabIndex: 0, role: "region", "aria-label": caption, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("caption", { className: "sr-only", children: caption }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: columns.map((column) => /* @__PURE__ */ jsxRuntimeExports.jsx("th", { scope: "col", className: column.className, children: column.label }, column.key)) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: columns.map(
      (column) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: column.className, children: column.render ? column.render(row) : row[column.key] }, column.key)
    ) }, row.id)) })
  ] }) });
}
function Dialog({ title, description, onClose, children, busy = false }) {
  const dialog = reactExports.useRef(null);
  const id = reactExports.useId();
  reactExports.useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("dialog", { ref: dialog, className: "dialog", "aria-labelledby": id, onCancel: (event) => {
    event.preventDefault();
    if (!busy) onClose();
  }, onClick: (event) => {
    if (!busy && event.target === event.currentTarget) onClose();
  }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dialog-inner", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id, children: title }),
        description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "icon-button", "aria-label": "Close dialog", onClick: onClose, disabled: busy, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 19 }) })
    ] }),
    children
  ] }) });
}

const nav = {
  faculty: {
    Workspace: [["", "Overview", LayoutDashboard], ["courses", "My courses", BookOpen], ["students", "Students", UsersRound]],
    Attendance: [["sessions/new", "Start attendance", ScanLine], ["records", "Attendance records", ClipboardList], ["analytics", "Analytics", ChartNoAxesCombined]]
  },
  student: {
    Workspace: [["", "Overview", LayoutDashboard], ["courses", "My courses", BookOpen]],
    Attendance: [["scanner", "Scan QR code", ScanLine], ["history", "Attendance history", ClipboardList]]
  },
  admin: {
    Workspace: [["", "Overview", LayoutDashboard], ["system", "System overview", Activity]],
    Management: [
      ["students", "Students", GraduationCap],
      ["faculty", "Faculty", UsersRound],
      ["courses", "Courses", BookOpen],
      ["enrollments", "Enrollments", ListChecks],
      ["accounts", "User accounts", ShieldCheck]
    ]
  }
};
function DashboardLayout() {
  const { user, logout } = useApp();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [drawer, setDrawer] = reactExports.useState(false);
  const account = reactExports.useRef(null);
  const navButton = reactExports.useRef(null);
  const closeButton = reactExports.useRef(null);
  const root = `/${user.role}`;
  const groups = Object.entries(nav[user.role]);
  const links = groups.flatMap(([, section]) => section);
  const profile = pathname === `${root}/profile`;
  const route = pathname.slice(root.length + 1);
  const page = profile && "My profile" || links.find(([path]) => path && (route === path || route.startsWith(`${path}/`)))?.[1] || route.startsWith("sessions/") && "Attendance session" || "Overview";
  reactExports.useEffect(() => {
    if (account.current) account.current.open = false;
    window.scrollTo(0, 0);
  }, [pathname]);
  reactExports.useEffect(() => {
    document.title = `${page} \xB7 Rollcall`;
    return () => {
      document.title = "Rollcall \xB7 University Attendance";
    };
  }, [page]);
  reactExports.useEffect(() => {
    if (drawer) closeButton.current?.focus();
  }, [drawer]);
  reactExports.useEffect(() => {
    function close(event) {
      if (event.type === "keydown" && event.key === "Escape") {
        if (drawer) {
          setDrawer(false);
          navButton.current?.focus();
        }
        if (account.current) account.current.open = false;
      }
      if (event.type === "pointerdown" && !account.current?.contains(event.target) && account.current) account.current.open = false;
    }
    window.addEventListener("keydown", close);
    window.addEventListener("pointerdown", close);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("pointerdown", close);
    };
  }, [drawer]);
  async function signOut() {
    await logout();
    navigate("/login");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `app-shell role-${user.role}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "skip-link", href: "#main-content", children: "Skip to content" }),
    drawer && /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", tabIndex: -1, className: "nav-backdrop", "aria-label": "Close navigation", onClick: () => setDrawer(false) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { id: "workspace-navigation", className: `sidebar ${drawer ? "sidebar-open" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sidebar-brand", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Brand, { to: root, subtitle: "UNIVERSITY ATTENDANCE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { ref: closeButton, className: "icon-button mobile-close", "aria-label": "Close navigation", onClick: () => {
          setDrawer(false);
          navButton.current?.focus();
        }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sidebar-campus", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { size: 19 }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: appConfig.institution }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
            roleName[user.role],
            " workspace"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { "aria-label": "Workspace navigation", children: groups.map(([title, items]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "nav-group", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: title }),
        items.map(([path, label, Icon]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          NavLink,
          {
            end: !path,
            to: path ? `${root}/${path}` : root,
            onClick: () => setDrawer(false),
            className: ({ isActive }) => `nav-link ${isActive || path === "sessions/new" && /^sessions\/(?!new$)/.test(route) ? "active" : ""}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, strokeWidth: 1.75 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
            ]
          },
          label
        ))
      ] }, title)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "sidebar-footer", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(NavLink, { to: `${root}/profile`, onClick: () => setDrawer(false), className: ({ isActive }) => `nav-link ${isActive ? "active" : ""}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { size: 18 }),
          "My profile"
        ] }),
        appConfig.dataProvider === "LOCAL" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "sidebar-demo", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
          " Local demo"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "workspace-main", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "topbar", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-left", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              ref: navButton,
              className: "icon-button mobile-menu",
              "aria-label": "Open navigation",
              "aria-expanded": drawer,
              "aria-controls": "workspace-navigation",
              onClick: () => setDrawer(!drawer),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 23 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "breadcrumb", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: root, children: roleName[user.role] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 13 }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: page })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-right", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "topbar-date", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 15 }),
            dateLabel(/* @__PURE__ */ new Date(), { weekday: "short", day: "numeric", month: "short" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("details", { className: "account-menu", ref: account, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("summary", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { name: user.name, tone: user.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "account-name", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: user.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: roleName[user.role] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 14 })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "account-dropdown", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `${root}/profile`, onClick: () => {
                account.current.open = false;
              }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { size: 16 }),
                " My profile"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/login", onClick: () => {
                account.current.open = false;
              }, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { size: 16 }),
                " Switch account"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: signOut, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { size: 16 }),
                " Sign out"
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("main", { id: "main-content", className: "workspace-content", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
    ] })
  ] });
}

function useAction() {
  const { notify, refresh } = useApp();
  const [busy, setBusy] = reactExports.useState(false);
  const [error, setError] = reactExports.useState('');

  async function run(action, success, { changesData = true } = {}) {
    if (busy) return
    setBusy(true);
    setError('');
    try {
      const result = await action();
      if (changesData) refresh();
      if (success) notify(success);
      return { result }
    } catch (err) {
      setError(err.message);
      return null
    } finally {
      setBusy(false);
    }
  }

  return { run, busy, error, clear: () => setError('') }
}

function identity(workspace, input, id) {
  const email = validEmail(input.email);
  if (workspace.users.some(user => user.email === email && user.id !== id)) {
    throw new Error('An account already uses this email address.')
  }
  return {
    name: required(input.name, 'Name'),
    department: required(input.department, 'Department or programme'),
    email,
  }
}

const localUserAdapter = {
  async list(actor, { role } = {}) {
    const workspace = readWorkspace();
    const account = requireActor(workspace, actor);
    const courses = visibleCourses(workspace, actor);
    const facultyIds = new Set(courses.map(course => course.facultyId));
    const users = workspace.users.filter(user =>
      account.role === 'admin' || user.id === account.id || facultyIds.has(user.id) ||
      (account.role === 'faculty' && user.role === 'student'));
    return role ? users.filter(user => user.role === role) : users
  },
  async save(actor, input) {
    return updateWorkspace(workspace => {
      requireActor(workspace, actor, ['admin']);
      const current = input.id && workspace.users.find(user => user.id === input.id);
      if (input.id && !current) throw new Error('This account could not be found.')
      const role = current?.role ?? input.role;
      if (!['student', 'faculty', 'admin'].includes(role)) throw new Error('Select an account role.')
      const reference = required(input.reference, 'Roll number or staff ID');
      if (workspace.users.some(user => user.reference.toLowerCase() === reference.toLowerCase() && user.id !== input.id)) {
        throw new Error('This roll number or staff ID is already assigned.')
      }
      const user = {
        id: current?.id ?? crypto.randomUUID(),
        ...identity(workspace, input, input.id), role, reference, active: current?.active ?? true,
      };
      if (input.password || !current) workspace.passwords[user.id] = validPassword(input.password);
      if (current) Object.assign(current, user);
      else workspace.users.push(user);
      return user
    })
  },
  async setActive(actor, id, active) {
    return updateWorkspace(workspace => {
      const account = requireActor(workspace, actor, ['admin']);
      const user = workspace.users.find(row => row.id === id);
      if (!user) throw new Error('This account could not be found.')
      if (user.id === account.id && !active) throw new Error('Your own account cannot be deactivated.')
      user.active = active;
      if (!active && user.role === 'faculty') {
        const now = new Date().toISOString();
        workspace.sessions.filter(session => session.facultyId === id && !session.endedAt)
          .forEach(session => { session.endedAt = now; session.token = null; });
      }
      return user
    })
  },
  async updateProfile(actor, input) {
    return updateWorkspace(workspace => {
      const user = requireActor(workspace, actor);
      Object.assign(user, identity(workspace, input, user.id));
      if (input.password) workspace.passwords[user.id] = validPassword(input.password);
      return user
    })
  },
};

const awsUserAdapter = awsAdapter('user', ['list','save','setActive','updateProfile']);

const userService = chooseAdapter(localUserAdapter, awsUserAdapter);

function Profile() {
  const { user } = useApp();
  const action = useAction();
  async function save(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = Object.fromEntries(new FormData(form));
    const completed = await action.run(() => userService.updateProfile(user, input), "Profile updated.");
    if (completed) form.elements.password.value = "";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "My profile", description: "Manage your account information and sign-in credentials." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "profile-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { className: "profile-identity", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { name: user.name, tone: user.role, large: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: user.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: roleName[user.role] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "definition-list", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: user.role === "student" ? "Roll number" : "Staff ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: user.reference })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: user.role === "student" ? "Programme" : "Department" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: user.department })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Email address" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("dd", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 15 }),
              " ",
              user.email
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Account settings", description: "Update the details displayed in your workspace.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack profile-form", onSubmit: save, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Full name", name: "name", defaultValue: user.name, autoComplete: "name", required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Email address", name: "email", defaultValue: user.email, autoComplete: "email", type: "email", required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: user.role === "student" ? "Programme" : "Department", name: "department", defaultValue: user.department, required: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TextField,
          {
            label: "New password (optional)",
            name: "password",
            type: "password",
            autoComplete: "new-password",
            minLength: 8,
            help: "Use at least eight characters to replace your current password."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", icon: UserRound, disabled: action.busy, children: "Save changes" }) })
      ] }, user.id) })
    ] })
  ] });
}

const QRMode = {
    MODE_NUMBER :       1 << 0,
    MODE_ALPHA_NUM :    1 << 1,
    MODE_8BIT_BYTE :    1 << 2,
    MODE_KANJI :        1 << 3
};

function QR8bitByte(data) {
	this.mode = QRMode.MODE_8BIT_BYTE;
	this.data = data;
}

QR8bitByte.prototype = {

	getLength : function() {
		return this.data.length;
	},
	
	write : function(buffer) {
		for (var i = 0; i < this.data.length; i++) {
			// not JIS ...
			buffer.put(this.data.charCodeAt(i), 8);
		}
	}
};

var QRMath = {

	glog : function(n) {
	
		if (n < 1) {
			throw new Error("glog(" + n + ")");
		}
		
		return QRMath.LOG_TABLE[n];
	},
	
	gexp : function(n) {
	
		while (n < 0) {
			n += 255;
		}
	
		while (n >= 256) {
			n -= 255;
		}
	
		return QRMath.EXP_TABLE[n];
	},
	
	EXP_TABLE : new Array(256),
	
	LOG_TABLE : new Array(256)

};
	
for (var i = 0; i < 8; i++) {
	QRMath.EXP_TABLE[i] = 1 << i;
}
for (var i = 8; i < 256; i++) {
	QRMath.EXP_TABLE[i] = QRMath.EXP_TABLE[i - 4]
		^ QRMath.EXP_TABLE[i - 5]
		^ QRMath.EXP_TABLE[i - 6]
		^ QRMath.EXP_TABLE[i - 8];
}
for (var i = 0; i < 255; i++) {
	QRMath.LOG_TABLE[QRMath.EXP_TABLE[i] ] = i;
}

function QRPolynomial(num, shift) {
	if (num.length === undefined) {
		throw new Error(num.length + "/" + shift);
	}

	var offset = 0;

	while (offset < num.length && num[offset] === 0) {
		offset++;
	}

	this.num = new Array(num.length - offset + shift);
	for (var i = 0; i < num.length - offset; i++) {
		this.num[i] = num[i + offset];
	}
}

QRPolynomial.prototype = {

	get : function(index) {
		return this.num[index];
	},
	
	getLength : function() {
		return this.num.length;
	},
	
	multiply : function(e) {
	
		var num = new Array(this.getLength() + e.getLength() - 1);
	
		for (var i = 0; i < this.getLength(); i++) {
			for (var j = 0; j < e.getLength(); j++) {
				num[i + j] ^= QRMath.gexp(QRMath.glog(this.get(i) ) + QRMath.glog(e.get(j) ) );
			}
		}
	
		return new QRPolynomial(num, 0);
	},
	
	mod : function(e) {
	
		if (this.getLength() - e.getLength() < 0) {
			return this;
		}
	
		var ratio = QRMath.glog(this.get(0) ) - QRMath.glog(e.get(0) );
	
		var num = new Array(this.getLength() );
		
		for (var i = 0; i < this.getLength(); i++) {
			num[i] = this.get(i);
		}
		
		for (var x = 0; x < e.getLength(); x++) {
			num[x] ^= QRMath.gexp(QRMath.glog(e.get(x) ) + ratio);
		}
	
		// recursive call
		return new QRPolynomial(num, 0).mod(e);
	}
};

const QRMaskPattern = {
	PATTERN000 : 0,
	PATTERN001 : 1,
	PATTERN010 : 2,
	PATTERN011 : 3,
	PATTERN100 : 4,
	PATTERN101 : 5,
	PATTERN110 : 6,
	PATTERN111 : 7
};

var QRUtil = {

    PATTERN_POSITION_TABLE : [
        [],
        [6, 18],
        [6, 22],
        [6, 26],
        [6, 30],
        [6, 34],
        [6, 22, 38],
        [6, 24, 42],
        [6, 26, 46],
        [6, 28, 50],
        [6, 30, 54],        
        [6, 32, 58],
        [6, 34, 62],
        [6, 26, 46, 66],
        [6, 26, 48, 70],
        [6, 26, 50, 74],
        [6, 30, 54, 78],
        [6, 30, 56, 82],
        [6, 30, 58, 86],
        [6, 34, 62, 90],
        [6, 28, 50, 72, 94],
        [6, 26, 50, 74, 98],
        [6, 30, 54, 78, 102],
        [6, 28, 54, 80, 106],
        [6, 32, 58, 84, 110],
        [6, 30, 58, 86, 114],
        [6, 34, 62, 90, 118],
        [6, 26, 50, 74, 98, 122],
        [6, 30, 54, 78, 102, 126],
        [6, 26, 52, 78, 104, 130],
        [6, 30, 56, 82, 108, 134],
        [6, 34, 60, 86, 112, 138],
        [6, 30, 58, 86, 114, 142],
        [6, 34, 62, 90, 118, 146],
        [6, 30, 54, 78, 102, 126, 150],
        [6, 24, 50, 76, 102, 128, 154],
        [6, 28, 54, 80, 106, 132, 158],
        [6, 32, 58, 84, 110, 136, 162],
        [6, 26, 54, 82, 110, 138, 166],
        [6, 30, 58, 86, 114, 142, 170]
    ],

    G15 : (1 << 10) | (1 << 8) | (1 << 5) | (1 << 4) | (1 << 2) | (1 << 1) | (1 << 0),
    G18 : (1 << 12) | (1 << 11) | (1 << 10) | (1 << 9) | (1 << 8) | (1 << 5) | (1 << 2) | (1 << 0),
    G15_MASK : (1 << 14) | (1 << 12) | (1 << 10)    | (1 << 4) | (1 << 1),

    getBCHTypeInfo : function(data) {
        var d = data << 10;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= (QRUtil.G15 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) ) );    
        }
        return ( (data << 10) | d) ^ QRUtil.G15_MASK;
    },

    getBCHTypeNumber : function(data) {
        var d = data << 12;
        while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= (QRUtil.G18 << (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) ) );    
        }
        return (data << 12) | d;
    },

    getBCHDigit : function(data) {

        var digit = 0;

        while (data !== 0) {
            digit++;
            data >>>= 1;
        }

        return digit;
    },

    getPatternPosition : function(typeNumber) {
        return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
    },

    getMask : function(maskPattern, i, j) {
        
        switch (maskPattern) {
            
        case QRMaskPattern.PATTERN000 : return (i + j) % 2 === 0;
        case QRMaskPattern.PATTERN001 : return i % 2 === 0;
        case QRMaskPattern.PATTERN010 : return j % 3 === 0;
        case QRMaskPattern.PATTERN011 : return (i + j) % 3 === 0;
        case QRMaskPattern.PATTERN100 : return (Math.floor(i / 2) + Math.floor(j / 3) ) % 2 === 0;
        case QRMaskPattern.PATTERN101 : return (i * j) % 2 + (i * j) % 3 === 0;
        case QRMaskPattern.PATTERN110 : return ( (i * j) % 2 + (i * j) % 3) % 2 === 0;
        case QRMaskPattern.PATTERN111 : return ( (i * j) % 3 + (i + j) % 2) % 2 === 0;

        default :
            throw new Error("bad maskPattern:" + maskPattern);
        }
    },

    getErrorCorrectPolynomial : function(errorCorrectLength) {

        var a = new QRPolynomial([1], 0);

        for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0) );
        }

        return a;
    },

    getLengthInBits : function(mode, type) {

        if (1 <= type && type < 10) {

            // 1 - 9

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 10;
            case QRMode.MODE_ALPHA_NUM  : return 9;
            case QRMode.MODE_8BIT_BYTE  : return 8;
            case QRMode.MODE_KANJI      : return 8;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 27) {

            // 10 - 26

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 12;
            case QRMode.MODE_ALPHA_NUM  : return 11;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 10;
            default :
                throw new Error("mode:" + mode);
            }

        } else if (type < 41) {

            // 27 - 40

            switch(mode) {
            case QRMode.MODE_NUMBER     : return 14;
            case QRMode.MODE_ALPHA_NUM  : return 13;
            case QRMode.MODE_8BIT_BYTE  : return 16;
            case QRMode.MODE_KANJI      : return 12;
            default :
                throw new Error("mode:" + mode);
            }

        } else {
            throw new Error("type:" + type);
        }
    },

    getLostPoint : function(qrCode) {
        
        var moduleCount = qrCode.getModuleCount();
        var lostPoint = 0;
        var row = 0; 
        var col = 0;

        
        // LEVEL1
        
        for (row = 0; row < moduleCount; row++) {

            for (col = 0; col < moduleCount; col++) {

                var sameCount = 0;
                var dark = qrCode.isDark(row, col);

                for (var r = -1; r <= 1; r++) {

                    if (row + r < 0 || moduleCount <= row + r) {
                        continue;
                    }

                    for (var c = -1; c <= 1; c++) {

                        if (col + c < 0 || moduleCount <= col + c) {
                            continue;
                        }

                        if (r === 0 && c === 0) {
                            continue;
                        }

                        if (dark === qrCode.isDark(row + r, col + c) ) {
                            sameCount++;
                        }
                    }
                }

                if (sameCount > 5) {
                    lostPoint += (3 + sameCount - 5);
                }
            }
        }

        // LEVEL2

        for (row = 0; row < moduleCount - 1; row++) {
            for (col = 0; col < moduleCount - 1; col++) {
                var count = 0;
                if (qrCode.isDark(row,     col    ) ) count++;
                if (qrCode.isDark(row + 1, col    ) ) count++;
                if (qrCode.isDark(row,     col + 1) ) count++;
                if (qrCode.isDark(row + 1, col + 1) ) count++;
                if (count === 0 || count === 4) {
                    lostPoint += 3;
                }
            }
        }

        // LEVEL3

        for (row = 0; row < moduleCount; row++) {
            for (col = 0; col < moduleCount - 6; col++) {
                if (qrCode.isDark(row, col) && 
                        !qrCode.isDark(row, col + 1) && 
                         qrCode.isDark(row, col + 2) && 
                         qrCode.isDark(row, col + 3) && 
                         qrCode.isDark(row, col + 4) && 
                        !qrCode.isDark(row, col + 5) && 
                         qrCode.isDark(row, col + 6) ) {
                    lostPoint += 40;
                }
            }
        }

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount - 6; row++) {
                if (qrCode.isDark(row, col) &&
                        !qrCode.isDark(row + 1, col) &&
                         qrCode.isDark(row + 2, col) &&
                         qrCode.isDark(row + 3, col) &&
                         qrCode.isDark(row + 4, col) &&
                        !qrCode.isDark(row + 5, col) &&
                         qrCode.isDark(row + 6, col) ) {
                    lostPoint += 40;
                }
            }
        }

        // LEVEL4
        
        var darkCount = 0;

        for (col = 0; col < moduleCount; col++) {
            for (row = 0; row < moduleCount; row++) {
                if (qrCode.isDark(row, col) ) {
                    darkCount++;
                }
            }
        }
        
        var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
        lostPoint += ratio * 10;

        return lostPoint;       
    }

};

const levels = {
	L : 1,
	M : 0,
	Q : 3,
	H : 2
};

function QRRSBlock(totalCount, dataCount) {
	this.totalCount = totalCount;
	this.dataCount  = dataCount;
}

QRRSBlock.RS_BLOCK_TABLE = [

	// L
	// M
	// Q
	// H

	// 1
	[1, 26, 19],
	[1, 26, 16],
	[1, 26, 13],
	[1, 26, 9],
	
	// 2
	[1, 44, 34],
	[1, 44, 28],
	[1, 44, 22],
	[1, 44, 16],

	// 3
	[1, 70, 55],
	[1, 70, 44],
	[2, 35, 17],
	[2, 35, 13],

	// 4		
	[1, 100, 80],
	[2, 50, 32],
	[2, 50, 24],
	[4, 25, 9],
	
	// 5
	[1, 134, 108],
	[2, 67, 43],
	[2, 33, 15, 2, 34, 16],
	[2, 33, 11, 2, 34, 12],
	
	// 6
	[2, 86, 68],
	[4, 43, 27],
	[4, 43, 19],
	[4, 43, 15],
	
	// 7		
	[2, 98, 78],
	[4, 49, 31],
	[2, 32, 14, 4, 33, 15],
	[4, 39, 13, 1, 40, 14],
	
	// 8
	[2, 121, 97],
	[2, 60, 38, 2, 61, 39],
	[4, 40, 18, 2, 41, 19],
	[4, 40, 14, 2, 41, 15],
	
	// 9
	[2, 146, 116],
	[3, 58, 36, 2, 59, 37],
	[4, 36, 16, 4, 37, 17],
	[4, 36, 12, 4, 37, 13],
	
	// 10		
	[2, 86, 68, 2, 87, 69],
	[4, 69, 43, 1, 70, 44],
	[6, 43, 19, 2, 44, 20],
	[6, 43, 15, 2, 44, 16],

	// 11
	[4, 101, 81],
	[1, 80, 50, 4, 81, 51],
	[4, 50, 22, 4, 51, 23],
	[3, 36, 12, 8, 37, 13],

	// 12
	[2, 116, 92, 2, 117, 93],
	[6, 58, 36, 2, 59, 37],
	[4, 46, 20, 6, 47, 21],
	[7, 42, 14, 4, 43, 15],

	// 13
	[4, 133, 107],
	[8, 59, 37, 1, 60, 38],
	[8, 44, 20, 4, 45, 21],
	[12, 33, 11, 4, 34, 12],

	// 14
	[3, 145, 115, 1, 146, 116],
	[4, 64, 40, 5, 65, 41],
	[11, 36, 16, 5, 37, 17],
	[11, 36, 12, 5, 37, 13],

	// 15
	[5, 109, 87, 1, 110, 88],
	[5, 65, 41, 5, 66, 42],
	[5, 54, 24, 7, 55, 25],
	[11, 36, 12],

	// 16
	[5, 122, 98, 1, 123, 99],
	[7, 73, 45, 3, 74, 46],
	[15, 43, 19, 2, 44, 20],
	[3, 45, 15, 13, 46, 16],

	// 17
	[1, 135, 107, 5, 136, 108],
	[10, 74, 46, 1, 75, 47],
	[1, 50, 22, 15, 51, 23],
	[2, 42, 14, 17, 43, 15],

	// 18
	[5, 150, 120, 1, 151, 121],
	[9, 69, 43, 4, 70, 44],
	[17, 50, 22, 1, 51, 23],
	[2, 42, 14, 19, 43, 15],

	// 19
	[3, 141, 113, 4, 142, 114],
	[3, 70, 44, 11, 71, 45],
	[17, 47, 21, 4, 48, 22],
	[9, 39, 13, 16, 40, 14],

	// 20
	[3, 135, 107, 5, 136, 108],
	[3, 67, 41, 13, 68, 42],
	[15, 54, 24, 5, 55, 25],
	[15, 43, 15, 10, 44, 16],

	// 21
	[4, 144, 116, 4, 145, 117],
	[17, 68, 42],
	[17, 50, 22, 6, 51, 23],
	[19, 46, 16, 6, 47, 17],

	// 22
	[2, 139, 111, 7, 140, 112],
	[17, 74, 46],
	[7, 54, 24, 16, 55, 25],
	[34, 37, 13],

	// 23
	[4, 151, 121, 5, 152, 122],
	[4, 75, 47, 14, 76, 48],
	[11, 54, 24, 14, 55, 25],
	[16, 45, 15, 14, 46, 16],

	// 24
	[6, 147, 117, 4, 148, 118],
	[6, 73, 45, 14, 74, 46],
	[11, 54, 24, 16, 55, 25],
	[30, 46, 16, 2, 47, 17],

	// 25
	[8, 132, 106, 4, 133, 107],
	[8, 75, 47, 13, 76, 48],
	[7, 54, 24, 22, 55, 25],
	[22, 45, 15, 13, 46, 16],

	// 26
	[10, 142, 114, 2, 143, 115],
	[19, 74, 46, 4, 75, 47],
	[28, 50, 22, 6, 51, 23],
	[33, 46, 16, 4, 47, 17],

	// 27
	[8, 152, 122, 4, 153, 123],
	[22, 73, 45, 3, 74, 46],
	[8, 53, 23, 26, 54, 24],
	[12, 45, 15, 28, 46, 16],

	// 28
	[3, 147, 117, 10, 148, 118],
	[3, 73, 45, 23, 74, 46],
	[4, 54, 24, 31, 55, 25],
	[11, 45, 15, 31, 46, 16],

	// 29
	[7, 146, 116, 7, 147, 117],
	[21, 73, 45, 7, 74, 46],
	[1, 53, 23, 37, 54, 24],
	[19, 45, 15, 26, 46, 16],

	// 30
	[5, 145, 115, 10, 146, 116],
	[19, 75, 47, 10, 76, 48],
	[15, 54, 24, 25, 55, 25],
	[23, 45, 15, 25, 46, 16],

	// 31
	[13, 145, 115, 3, 146, 116],
	[2, 74, 46, 29, 75, 47],
	[42, 54, 24, 1, 55, 25],
	[23, 45, 15, 28, 46, 16],

	// 32
	[17, 145, 115],
	[10, 74, 46, 23, 75, 47],
	[10, 54, 24, 35, 55, 25],
	[19, 45, 15, 35, 46, 16],

	// 33
	[17, 145, 115, 1, 146, 116],
	[14, 74, 46, 21, 75, 47],
	[29, 54, 24, 19, 55, 25],
	[11, 45, 15, 46, 46, 16],

	// 34
	[13, 145, 115, 6, 146, 116],
	[14, 74, 46, 23, 75, 47],
	[44, 54, 24, 7, 55, 25],
	[59, 46, 16, 1, 47, 17],

	// 35
	[12, 151, 121, 7, 152, 122],
	[12, 75, 47, 26, 76, 48],
	[39, 54, 24, 14, 55, 25],
	[22, 45, 15, 41, 46, 16],

	// 36
	[6, 151, 121, 14, 152, 122],
	[6, 75, 47, 34, 76, 48],
	[46, 54, 24, 10, 55, 25],
	[2, 45, 15, 64, 46, 16],

	// 37
	[17, 152, 122, 4, 153, 123],
	[29, 74, 46, 14, 75, 47],
	[49, 54, 24, 10, 55, 25],
	[24, 45, 15, 46, 46, 16],

	// 38
	[4, 152, 122, 18, 153, 123],
	[13, 74, 46, 32, 75, 47],
	[48, 54, 24, 14, 55, 25],
	[42, 45, 15, 32, 46, 16],

	// 39
	[20, 147, 117, 4, 148, 118],
	[40, 75, 47, 7, 76, 48],
	[43, 54, 24, 22, 55, 25],
	[10, 45, 15, 67, 46, 16],

	// 40
	[19, 148, 118, 6, 149, 119],
	[18, 75, 47, 31, 76, 48],
	[34, 54, 24, 34, 55, 25],
	[20, 45, 15, 61, 46, 16]
];

QRRSBlock.getRSBlocks = function(typeNumber, errorCorrectLevel) {
	
	var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
	
	if (rsBlock === undefined) {
		throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
	}

	var length = rsBlock.length / 3;
	
	var list = [];
	
	for (var i = 0; i < length; i++) {

		var count = rsBlock[i * 3 + 0];
		var totalCount = rsBlock[i * 3 + 1];
		var dataCount  = rsBlock[i * 3 + 2];

		for (var j = 0; j < count; j++) {
			list.push(new QRRSBlock(totalCount, dataCount) );	
		}
	}
	
	return list;
};

QRRSBlock.getRsBlockTable = function(typeNumber, errorCorrectLevel) {

	switch(errorCorrectLevel) {
	case levels.L :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
	case levels.M :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
	case levels.Q :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
	case levels.H :
		return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
	default :
		return undefined;
	}
};

function QRBitBuffer() {
	this.buffer = [];
	this.length = 0;
}

QRBitBuffer.prototype = {

	get : function(index) {
		var bufIndex = Math.floor(index / 8);
		return ( (this.buffer[bufIndex] >>> (7 - index % 8) ) & 1) == 1;
	},
	
	put : function(num, length) {
		for (var i = 0; i < length; i++) {
			this.putBit( ( (num >>> (length - i - 1) ) & 1) == 1);
		}
	},
	
	getLengthInBits : function() {
		return this.length;
	},
	
	putBit : function(bit) {
	
		var bufIndex = Math.floor(this.length / 8);
		if (this.buffer.length <= bufIndex) {
			this.buffer.push(0);
		}
	
		if (bit) {
			this.buffer[bufIndex] |= (0x80 >>> (this.length % 8) );
		}
	
		this.length++;
	}
};

//---------------------------------------------------------------------
// QRCode for JavaScript
//
// Copyright (c) 2009 Kazuhiko Arase
//
// URL: http://www.d-project.com/
//
// Licensed under the MIT license:
//   http://www.opensource.org/licenses/mit-license.php
//
// The word "QR Code" is registered trademark of 
// DENSO WAVE INCORPORATED
//   http://www.denso-wave.com/qrcode/faqpatent-e.html
//
//---------------------------------------------------------------------
// Modified to work in node for this project (and some refactoring)
//---------------------------------------------------------------------


function QRCode(typeNumber, errorCorrectLevel) {
	this.typeNumber = typeNumber;
	this.errorCorrectLevel = errorCorrectLevel;
	this.modules = null;
	this.moduleCount = 0;
	this.dataCache = null;
	this.dataList = [];
}

QRCode.prototype = {
	
	addData : function(data) {
		var newData = new QR8bitByte(data);
		this.dataList.push(newData);
		this.dataCache = null;
	},
	
	isDark : function(row, col) {
		if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
			throw new Error(row + "," + col);
		}
		return this.modules[row][col];
	},

	getModuleCount : function() {
		return this.moduleCount;
	},
	
	make : function() {
		// Calculate automatically typeNumber if provided is < 1
		if (this.typeNumber < 1 ){
			var typeNumber = 1;
			for (typeNumber = 1; typeNumber < 40; typeNumber++) {
				var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);

				var buffer = new QRBitBuffer();
				var totalDataCount = 0;
				for (var i = 0; i < rsBlocks.length; i++) {
					totalDataCount += rsBlocks[i].dataCount;
				}

				for (var x = 0; x < this.dataList.length; x++) {
					var data = this.dataList[x];
					buffer.put(data.mode, 4);
					buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
					data.write(buffer);
				}
				if (buffer.getLengthInBits() <= totalDataCount * 8)
					break;
			}
			this.typeNumber = typeNumber;
		}
		this.makeImpl(false, this.getBestMaskPattern() );
	},
	
	makeImpl : function(test, maskPattern) {
		
		this.moduleCount = this.typeNumber * 4 + 17;
		this.modules = new Array(this.moduleCount);
		
		for (var row = 0; row < this.moduleCount; row++) {
			
			this.modules[row] = new Array(this.moduleCount);
			
			for (var col = 0; col < this.moduleCount; col++) {
				this.modules[row][col] = null;//(col + row) % 3;
			}
		}
	
		this.setupPositionProbePattern(0, 0);
		this.setupPositionProbePattern(this.moduleCount - 7, 0);
		this.setupPositionProbePattern(0, this.moduleCount - 7);
		this.setupPositionAdjustPattern();
		this.setupTimingPattern();
		this.setupTypeInfo(test, maskPattern);
		
		if (this.typeNumber >= 7) {
			this.setupTypeNumber(test);
		}
	
		if (this.dataCache === null) {
			this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
		}
	
		this.mapData(this.dataCache, maskPattern);
	},

	setupPositionProbePattern : function(row, col)  {
		
		for (var r = -1; r <= 7; r++) {
			
			if (row + r <= -1 || this.moduleCount <= row + r) continue;
			
			for (var c = -1; c <= 7; c++) {
				
				if (col + c <= -1 || this.moduleCount <= col + c) continue;
				
				if ( (0 <= r && r <= 6 && (c === 0 || c === 6) ) || 
                     (0 <= c && c <= 6 && (r === 0 || r === 6) ) || 
                     (2 <= r && r <= 4 && 2 <= c && c <= 4) ) {
					this.modules[row + r][col + c] = true;
				} else {
					this.modules[row + r][col + c] = false;
				}
			}		
		}		
	},
	
	getBestMaskPattern : function() {
	
		var minLostPoint = 0;
		var pattern = 0;
	
		for (var i = 0; i < 8; i++) {
			
			this.makeImpl(true, i);
	
			var lostPoint = QRUtil.getLostPoint(this);
	
			if (i === 0 || minLostPoint >  lostPoint) {
				minLostPoint = lostPoint;
				pattern = i;
			}
		}
	
		return pattern;
	},
	
	createMovieClip : function(target_mc, instance_name, depth) {
	
		var qr_mc = target_mc.createEmptyMovieClip(instance_name, depth);
		var cs = 1;
	
		this.make();

		for (var row = 0; row < this.modules.length; row++) {
			
			var y = row * cs;
			
			for (var col = 0; col < this.modules[row].length; col++) {
	
				var x = col * cs;
				var dark = this.modules[row][col];
			
				if (dark) {
					qr_mc.beginFill(0, 100);
					qr_mc.moveTo(x, y);
					qr_mc.lineTo(x + cs, y);
					qr_mc.lineTo(x + cs, y + cs);
					qr_mc.lineTo(x, y + cs);
					qr_mc.endFill();
				}
			}
		}
		
		return qr_mc;
	},

	setupTimingPattern : function() {
		
		for (var r = 8; r < this.moduleCount - 8; r++) {
			if (this.modules[r][6] !== null) {
				continue;
			}
			this.modules[r][6] = (r % 2 === 0);
		}
	
		for (var c = 8; c < this.moduleCount - 8; c++) {
			if (this.modules[6][c] !== null) {
				continue;
			}
			this.modules[6][c] = (c % 2 === 0);
		}
	},
	
	setupPositionAdjustPattern : function() {
	
		var pos = QRUtil.getPatternPosition(this.typeNumber);
		
		for (var i = 0; i < pos.length; i++) {
		
			for (var j = 0; j < pos.length; j++) {
			
				var row = pos[i];
				var col = pos[j];
				
				if (this.modules[row][col] !== null) {
					continue;
				}
				
				for (var r = -2; r <= 2; r++) {
				
					for (var c = -2; c <= 2; c++) {
					
						if (Math.abs(r) === 2 || 
                            Math.abs(c) === 2 ||
                            (r === 0 && c === 0) ) {
							this.modules[row + r][col + c] = true;
						} else {
							this.modules[row + r][col + c] = false;
						}
					}
				}
			}
		}
	},
	
	setupTypeNumber : function(test) {
	
		var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
        var mod;
	
		for (var i = 0; i < 18; i++) {
			mod = (!test && ( (bits >> i) & 1) === 1);
			this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
		}
	
		for (var x = 0; x < 18; x++) {
			mod = (!test && ( (bits >> x) & 1) === 1);
			this.modules[x % 3 + this.moduleCount - 8 - 3][Math.floor(x / 3)] = mod;
		}
	},
	
	setupTypeInfo : function(test, maskPattern) {
	
		var data = (this.errorCorrectLevel << 3) | maskPattern;
		var bits = QRUtil.getBCHTypeInfo(data);
        var mod;
	
		// vertical		
		for (var v = 0; v < 15; v++) {
	
			mod = (!test && ( (bits >> v) & 1) === 1);
	
			if (v < 6) {
				this.modules[v][8] = mod;
			} else if (v < 8) {
				this.modules[v + 1][8] = mod;
			} else {
				this.modules[this.moduleCount - 15 + v][8] = mod;
			}
		}
	
		// horizontal
		for (var h = 0; h < 15; h++) {
	
			mod = (!test && ( (bits >> h) & 1) === 1);
			
			if (h < 8) {
				this.modules[8][this.moduleCount - h - 1] = mod;
			} else if (h < 9) {
				this.modules[8][15 - h - 1 + 1] = mod;
			} else {
				this.modules[8][15 - h - 1] = mod;
			}
		}
	
		// fixed module
		this.modules[this.moduleCount - 8][8] = (!test);
	
	},
	
	mapData : function(data, maskPattern) {
		
		var inc = -1;
		var row = this.moduleCount - 1;
		var bitIndex = 7;
		var byteIndex = 0;
		
		for (var col = this.moduleCount - 1; col > 0; col -= 2) {
	
			if (col === 6) col--;
	
			while (true) {
	
				for (var c = 0; c < 2; c++) {
					
					if (this.modules[row][col - c] === null) {
						
						var dark = false;
	
						if (byteIndex < data.length) {
							dark = ( ( (data[byteIndex] >>> bitIndex) & 1) === 1);
						}
	
						var mask = QRUtil.getMask(maskPattern, row, col - c);
	
						if (mask) {
							dark = !dark;
						}
						
						this.modules[row][col - c] = dark;
						bitIndex--;
	
						if (bitIndex === -1) {
							byteIndex++;
							bitIndex = 7;
						}
					}
				}
								
				row += inc;
	
				if (row < 0 || this.moduleCount <= row) {
					row -= inc;
					inc = -inc;
					break;
				}
			}
		}
		
	}

};

QRCode.PAD0 = 0xEC;
QRCode.PAD1 = 0x11;

QRCode.createData = function(typeNumber, errorCorrectLevel, dataList) {
	
	var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
	
	var buffer = new QRBitBuffer();
	
	for (var i = 0; i < dataList.length; i++) {
		var data = dataList[i];
		buffer.put(data.mode, 4);
		buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber) );
		data.write(buffer);
	}

	// calc num max data.
	var totalDataCount = 0;
	for (var x = 0; x < rsBlocks.length; x++) {
		totalDataCount += rsBlocks[x].dataCount;
	}

	if (buffer.getLengthInBits() > totalDataCount * 8) {
		throw new Error("code length overflow. (" + 
            buffer.getLengthInBits() + 
            ">" +  
            totalDataCount * 8 + 
            ")");
	}

	// end code
	if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
		buffer.put(0, 4);
	}

	// padding
	while (buffer.getLengthInBits() % 8 !== 0) {
		buffer.putBit(false);
	}

	// padding
	while (true) {
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD0, 8);
		
		if (buffer.getLengthInBits() >= totalDataCount * 8) {
			break;
		}
		buffer.put(QRCode.PAD1, 8);
	}

	return QRCode.createBytes(buffer, rsBlocks);
};

QRCode.createBytes = function(buffer, rsBlocks) {

	var offset = 0;
	
	var maxDcCount = 0;
	var maxEcCount = 0;
	
	var dcdata = new Array(rsBlocks.length);
	var ecdata = new Array(rsBlocks.length);
	
	for (var r = 0; r < rsBlocks.length; r++) {

		var dcCount = rsBlocks[r].dataCount;
		var ecCount = rsBlocks[r].totalCount - dcCount;

		maxDcCount = Math.max(maxDcCount, dcCount);
		maxEcCount = Math.max(maxEcCount, ecCount);
		
		dcdata[r] = new Array(dcCount);
		
		for (var i = 0; i < dcdata[r].length; i++) {
			dcdata[r][i] = 0xff & buffer.buffer[i + offset];
		}
		offset += dcCount;
		
		var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
		var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);

		var modPoly = rawPoly.mod(rsPoly);
		ecdata[r] = new Array(rsPoly.getLength() - 1);
		for (var x = 0; x < ecdata[r].length; x++) {
            var modIndex = x + modPoly.getLength() - ecdata[r].length;
			ecdata[r][x] = (modIndex >= 0)? modPoly.get(modIndex) : 0;
		}

	}
	
	var totalCodeCount = 0;
	for (var y = 0; y < rsBlocks.length; y++) {
		totalCodeCount += rsBlocks[y].totalCount;
	}

	var data = new Array(totalCodeCount);
	var index = 0;

	for (var z = 0; z < maxDcCount; z++) {
		for (var s = 0; s < rsBlocks.length; s++) {
			if (z < dcdata[s].length) {
				data[index++] = dcdata[s][z];
			}
		}
	}

	for (var xx = 0; xx < maxEcCount; xx++) {
		for (var t = 0; t < rsBlocks.length; t++) {
			if (xx < ecdata[t].length) {
				data[index++] = ecdata[t][xx];
			}
		}
	}

	return data;

};

function QrImage({ value, size = 208 }) {
  const canvas = reactExports.useRef(null);
  const matrix = reactExports.useMemo(() => {
    const code = new QRCode(-1, levels.M);
    code.addData(value);
    code.make();
    return code.modules;
  }, [value]);
  reactExports.useEffect(() => {
    const context = canvas.current.getContext("2d");
    const scale = Math.floor(size / (matrix.length + 8));
    const offset = Math.floor((size - scale * matrix.length) / 2);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.fillStyle = "#172b4d";
    matrix.forEach((row, y) => row.forEach((dark, x) => {
      if (dark) context.fillRect(offset + x * scale, offset + y * scale, scale, scale);
    }));
  }, [matrix, size]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("canvas", { ref: canvas, width: size, height: size, role: "img", "aria-label": "Attendance QR code" });
}

const roles = [
  { role: "faculty", title: "Faculty", description: "Start a QR session, review your classes and spot students who need support.", icon: BookOpen },
  { role: "student", title: "Students", description: "Scan to check in and see how your attendance is tracking in each course.", icon: GraduationCap },
  { role: "admin", title: "Administrators", description: "Manage accounts, courses and enrollments from one university workspace.", icon: ShieldCheck }
];
function AttendancePreview() {
  const [studentView, setStudentView] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-stage", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preview-grid", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-window", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-top", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
          /* @__PURE__ */ jsxRuntimeExports.jsx("i", {})
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Rollcall preview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-toggle", "aria-label": "Preview workspace", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": !studentView, onClick: () => setStudentView(false), children: "Faculty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", "aria-pressed": studentView, onClick: () => setStudentView(true), children: "Student" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-content", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-sidebar", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "preview-brand", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScanLine, { size: 19 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 17 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 17 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 17 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-main", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "preview-label", children: studentView ? "STUDENT WORKSPACE" : "FACULTY WORKSPACE" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: studentView ? "Class check-in" : "Attendance session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-session", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-session-info", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
                " ",
                studentView ? "Session found" : "QR check-in"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: studentView ? "Confirm attendance" : "Scan to check in" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preview-line", "aria-hidden": "true" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preview-line short", "aria-hidden": "true" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preview-qr", "aria-hidden": "true", children: studentView ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "preview-scan", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ScanLine, { size: 34 }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(QrImage, { value: "ROLLCALL-PREVIEW", size: 112 }) })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "preview-check", "aria-hidden": "true", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 20, strokeWidth: 2.4 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Attendance recorded" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Student check-in" })
      ] })
    ] })
  ] });
}
function Landing() {
  const { user } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "landing", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "public-header", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "public-width public-nav", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Brand, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("nav", { "aria-label": "Main navigation", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "#workspaces", children: "Workspaces" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: user ? `/${user.role}` : "/login", children: user ? "Dashboard" : "Sign in" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: user ? `/${user.role}` : "/login", icon: ArrowUpRight, children: "Open workspace" })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "public-width", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "landing-hero", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "landing-copy", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "eyebrow", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", {}),
            " ",
            appConfig.institution,
            " \xB7 UCS531"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { children: [
            "University",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hero-break" }),
            " attendance,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hero-break" }),
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: "in sync." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "hero-description", children: "Run QR check-ins, follow attendance across courses and manage university records in one workspace." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hero-actions", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/login", icon: ArrowRight, children: "Explore the demo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "text-link", href: "#workspaces", children: "View workspaces" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AttendancePreview, {})
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "workspaces-section", id: "workspaces", "aria-labelledby": "workspaces-heading", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { id: "workspaces-heading", children: "Find your workspace" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Choose a role to try Rollcall with a demo account." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "workspace-links", children: roles.map(({ role, title, description, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "workspace-link", to: `/login?role=${role}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `workspace-icon ${role}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, strokeWidth: 1.75 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 18 })
        ] }, role)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "public-footer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "public-width", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Rollcall \xB7 ",
        appConfig.institution
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cloud Computing \xB7 UCS531" })
    ] }) })
  ] });
}

const icons = { faculty: BookOpen, student: GraduationCap, admin: ShieldCheck };
function AuthFrame({ title, description, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "public-header", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "public-width public-nav", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Brand, {}),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link", to: "/", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
        " Back to home"
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "auth-main", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "auth-aside", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "auth-aside-mark", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: "/rollcall.svg", alt: "" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "THAPAR UNIVERSITY" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
            "University",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            "attendance"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Cloud Computing \xB7 UCS531" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "auth-content", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: description }),
        children
      ] })
    ] })
  ] });
}
function Login() {
  const { login, user } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const role = params.get("role");
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [show, setShow] = reactExports.useState(false);
  const [options, setOptions] = reactExports.useState([]);
  const [roleHint, setRoleHint] = reactExports.useState("");
  const action = useAction();
  reactExports.useEffect(() => {
    let active = true;
    authService.demoOptions().then((items) => {
      if (!active) return;
      setOptions(items);
      const selected = items.find((option) => option.role === role);
      if (selected) {
        setEmail(selected.email);
        setPassword(selected.password);
        setRoleHint(role);
      }
    }).catch(() => {
    });
    return () => {
      active = false;
    };
  }, [role]);
  async function submit(event) {
    event.preventDefault();
    const completed = await action.run(() => login({ email, password }), "", { changesData: false });
    if (completed) {
      const role2 = completed.result.role;
      const returnTo = location.state?.role === role2 ? location.state.returnTo : null;
      navigate(returnTo || `/${role2}`, { replace: true });
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(AuthFrame, { title: "Sign in to Rollcall", description: "Use your account to open your attendance workspace.", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack auth-form", onSubmit: submit, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TextField,
        {
          label: "Email address",
          value: email,
          type: "email",
          autoComplete: "username",
          placeholder: "you@example.edu",
          required: true,
          onChange: (event) => {
            setEmail(event.target.value);
            setRoleHint("");
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "password-field", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          TextField,
          {
            label: "Password",
            type: show ? "text" : "password",
            value: password,
            autoComplete: "current-password",
            required: true,
            onChange: (event) => {
              setPassword(event.target.value);
              setRoleHint("");
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "icon-button", "aria-label": show ? "Hide password" : "Show password", onClick: () => setShow(!show), children: show ? /* @__PURE__ */ jsxRuntimeExports.jsx(EyeOff, { size: 17 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 17 }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "auth-reset", to: "/forgot-password", children: "Forgot password?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", icon: ArrowRight, disabled: action.busy, children: "Sign in" })
    ] }),
    options.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "demo-options", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Try a demo account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: options.map((option) => {
        const Icon = icons[option.role];
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: roleHint === option.role ? "selected" : "",
            "aria-pressed": roleHint === option.role,
            onClick: () => {
              setEmail(option.email);
              setPassword(option.password);
              setRoleHint(option.role);
              action.clear();
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17 }),
              option.role === "admin" ? "Admin" : roleName[option.role]
            ]
          },
          option.role
        );
      }) })
    ] }),
    user && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "auth-current", children: [
      "Signed in as ",
      user.name,
      ". ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: `/${user.role}`, children: "Return to dashboard" })
    ] })
  ] });
}
function ForgotPassword() {
  const [email, setEmail] = reactExports.useState("");
  const [reset, setReset] = reactExports.useState(null);
  const [code, setCode] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [finished, setFinished] = reactExports.useState(false);
  const action = useAction();
  async function submit(event) {
    event.preventDefault();
    if (!reset) {
      const completed2 = await action.run(() => authService.requestPasswordReset(email), "", { changesData: false });
      if (completed2) {
        setReset(completed2.result);
        setCode(completed2.result.demoCode ?? "");
      }
      return;
    }
    const completed = await action.run(() => authService.resetPassword({ email, code, password }), "", { changesData: false });
    if (completed) setFinished(true);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AuthFrame,
    {
      title: finished ? "Password updated" : "Reset your password",
      description: finished ? "Sign in with your new password to continue." : "Enter your account email to request a password reset.",
      children: [
        !finished && /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack auth-form", onSubmit: submit, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
          reset?.demoCode && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { tone: "info", children: "This demo displays your reset code here. No email is sent." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              label: "Email address",
              type: "email",
              value: email,
              autoComplete: "email",
              required: true,
              readOnly: Boolean(reset),
              onChange: (event) => setEmail(event.target.value)
            }
          ),
          reset && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Reset code", value: code, required: true, onChange: (event) => setCode(event.target.value) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TextField,
              {
                label: "New password",
                type: "password",
                value: password,
                autoComplete: "new-password",
                required: true,
                minLength: 8,
                onChange: (event) => setPassword(event.target.value),
                help: "Use at least eight characters."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", icon: ArrowRight, disabled: action.busy, children: reset ? "Update password" : "Request reset code" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link auth-back", to: "/login", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
          " Back to sign in"
        ] })
      ]
    }
  );
}

const ticks = [100, 75, 50, 25, 0];
const plotWidth = 600;
const plotHeight = 186;
const top = 10;
const baseline = 176;
const y = (rate) => baseline - (baseline - top) * rate / 100;
const yPercent = (rate) => y(rate) / plotHeight * 100 + "%";
function AttendanceChart({ points }) {
  const fill = reactExports.useId();
  const [highlight, setHighlight] = reactExports.useState(-1);
  const coordinates = points.map((point, i) => {
    const fraction = (i + 0.5) / points.length;
    return { ...point, i, x: fraction * plotWidth, left: fraction * 100 + "%" };
  });
  const activePoint = coordinates[highlight];
  const series = coordinates.reduce((segments, point) => {
    if (point.rate === null) {
      if (segments.at(-1).length) segments.push([]);
    } else segments.at(-1).push(point);
    return segments;
  }, [[]]).filter((segment) => segment.length);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chart-height offline-chart", role: "group", "aria-label": "Weekly attendance trend", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-axes", children: ticks.map((tick) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { top: yPercent(tick) }, children: [
      tick,
      "%"
    ] }, tick)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "chart-body", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { viewBox: `0 0 ${plotWidth} ${plotHeight}`, preserveAspectRatio: "none", "aria-hidden": "true", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("linearGradient", { id: fill, x2: "0", y2: "1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "0%", stopColor: "#dcebe8" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("stop", { offset: "100%", stopColor: "#f8fbfa" })
        ] }) }),
        ticks.map((tick) => /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x2: plotWidth, y1: y(tick), y2: y(tick), stroke: "#e2e9e7", strokeDasharray: "4 4" }, tick)),
        series.map((segment) => {
          const line = segment.map((point) => `${point.x},${y(point.rate)}`).join(" ");
          return /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: `${segment[0].x},${baseline} ${line} ${segment.at(-1).x},${baseline}`, fill: `url(#${fill})` }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("polyline", { points: line, vectorEffect: "non-scaling-stroke", fill: "none", stroke: "#306a64", strokeWidth: "2.5" })
          ] }, segment[0].i);
        })
      ] }),
      coordinates.filter((point) => point.rate !== null).map((point) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          className: "chart-point",
          "aria-label": `${point.label}, ${percent(point.rate)} attendance`,
          style: { left: point.left, top: yPercent(point.rate) },
          onFocus: () => setHighlight(point.i),
          onBlur: () => setHighlight(-1),
          onMouseEnter: () => setHighlight(point.i),
          onMouseLeave: () => setHighlight(-1)
        },
        point.i
      )),
      activePoint && activePoint.rate !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "chart-tip",
          "data-below": activePoint.rate >= 75,
          "aria-hidden": "true",
          style: { "--point-x": activePoint.left, top: yPercent(activePoint.rate) },
          children: [
            activePoint.label,
            " \xB7 ",
            percent(activePoint.rate)
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "chart-dates", style: { "--week-count": points.length }, children: points.map((point) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: point.label }, point.label)) })
  ] });
}

const rateOf = (present, total) => total ? Math.round(present * 1000 / total) / 10 : null;

function summarize(rows) {
  const present = rows.reduce((sum, row) => sum + row.present, 0);
  const total = rows.reduce((sum, row) => sum + row.total, 0);
  return { present, total, rate: rateOf(present, total) }
}

function attendanceView(workspace) {
  const { users, courses, enrollments, sessions, attendance } = workspace;
  const byId = rows => Object.fromEntries(rows.map(row => [row.id, row]));
  const courseById = byId(courses);
  const userById = byId(users);
  const records = new Map();
  for (const record of attendance) {
    if (!records.has(record.sessionId)) records.set(record.sessionId, new Map());
    records.get(record.sessionId).set(record.studentId, record);
  }
  const sessionRows = sessions.map(session => {
    const present = records.get(session.id)?.size ?? 0;
    const total = session.studentIds?.length ?? 0;
    return { ...session, present, total, rate: rateOf(present, total) }
  });
  const activeCourses = courses.filter(course => course.active);
  const activeEnrollments = enrollments.filter(row =>
    row.active && courseById[row.courseId]?.active && userById[row.studentId]?.active !== false);
  const completed = sessionRows.filter(session => session.endedAt);

  function studentHistory(studentId) {
    return sessions.flatMap(session => {
      const record = records.get(session.id)?.get(studentId);
      if (!record && !session.endedAt) return []
      if (session.studentIds && !session.studentIds.includes(studentId)) return []
      return [{
        id: session.id, courseId: session.courseId, title: session.title,
        startedAt: session.startedAt, record, status: record ? 'Present' : 'Absent',
        present: Number(Boolean(record)), total: 1,
      }]
    })
  }

  function studentRows(courseId) {
    const studentIds = new Set(activeEnrollments.filter(row => !courseId || row.courseId === courseId)
      .map(row => row.studentId));
    return [...studentIds].map(id => {
      const rows = studentHistory(id).filter(row => !courseId || row.courseId === courseId);
      const enrollment = courseId && activeEnrollments.find(row => row.courseId === courseId && row.studentId === id);
      return { id, student: userById[id], enrollment, ...summarize(rows) }
    }).filter(row => row.student).sort((a, b) => a.student.name.localeCompare(b.student.name))
  }

  function sessionRoster(session) {
    return (session.studentIds ?? []).map(id => {
      const record = records.get(session.id)?.get(id);
      return {
        id, student: userById[id], record,
        status: record ? 'Present' : session.endedAt ? 'Absent' : 'Pending',
      }
    }).filter(row => row.student).sort((a, b) => a.student.name.localeCompare(b.student.name))
  }

  return {
    ...workspace, activeCourses, activeEnrollments, courseById, userById, sessionRows, completed,
    studentHistory, studentRows, sessionRoster,
  }
}

function attendanceTrend(rows, weeks) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  today.setDate(today.getDate() - (today.getDay() + 6) % 7);
  return Array.from({ length: weeks }, (_, i) => {
    const start = new Date(today);
    start.setDate(start.getDate() - (weeks - i - 1) * 7);
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    return {
      label: dateLabel(start, { day: 'numeric', month: 'short' }),
      ...summarize(rows.filter(row => Date.parse(row.startedAt) >= +start && Date.parse(row.startedAt) < +end)),
    }
  })
}

function MetricStrip({ items, className = "" }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `metric-strip ${className}`, children: items.map(
    ({ label, value, detail, icon: Icon, tone }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "metric-label", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `metric-icon ${tone || ""}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 17, strokeWidth: 1.75 }) }),
        label
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: typeof value === "number" ? number(value) : value }),
      detail && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "metric-detail", children: detail })
    ] }, label)
  ) });
}
function Progress({ value }) {
  const low = value !== null && value < appConfig.attendanceThreshold;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `rate-progress ${low ? "rate-low" : ""}`, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "progress-track",
        role: "meter",
        "aria-label": "Attendance rate",
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": value ?? 0,
        "aria-valuetext": value === null ? "No sessions yet" : percent(value),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: { width: `${value ?? 0}%` } })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: percent(value) })
  ] });
}
function TrendPanel({ rows, weeks = 6, action }) {
  const summary = summarize(rows);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { className: "trend-panel", title: "Attendance trend", description: `Weekly check-ins across the last ${weeks} weeks`, action, children: rows.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "trend-content", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "trend-stat", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: percent(summary.rate) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Average attendance" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceChart, { points: attendanceTrend(rows, weeks) })
  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "No attendance to chart", description: "Completed attendance sessions will appear here." }) });
}
function NameCell({ user, detail }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "name-cell", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { name: user.name, tone: user.role }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: user.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: detail ?? user.reference })
    ] })
  ] });
}
function CourseCell({ course, to }) {
  if (!course) return "\u2014";
  const content = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: course.title }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
      course.code,
      " \xB7 ",
      course.section
    ] })
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "course-cell", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "course-symbol", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 18 }) }),
    to ? /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "cell-stack", to, children: content }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "cell-stack", children: content })
  ] });
}
function SessionsTable({ rows, courses, linkBase, compact = false }) {
  const columns = [
    { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: courses[row.courseId] }) },
    { key: "title", label: "Session", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "cell-emphasis", children: row.title }) },
    { key: "startedAt", label: "Date", render: (row) => dateLabel(row.startedAt) },
    { key: "rate", label: "Check-ins", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ratio", children: [
      row.present,
      /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
        " / ",
        row.total
      ] })
    ] }) },
    { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.endedAt ? "Completed" : "Open" }) }
  ];
  if (linkBase) columns.push({
    key: "details",
    label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Details" }),
    className: "table-end",
    render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "icon-button", "aria-label": `View ${row.title} for ${courses[row.courseId]?.title}`, to: `${linkBase}/${row.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 17 }) })
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    DataTable,
    {
      columns: compact ? columns.filter((column) => column.key !== "title") : columns,
      rows,
      caption: "Attendance sessions",
      empty: "No sessions found",
      description: "Start an attendance session or adjust your filters."
    }
  );
}
function HistoryTable({ rows, courses, compact = false }) {
  const columns = [
    { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: courses[row.courseId] }) },
    { key: "title", label: "Session" },
    { key: "startedAt", label: "Class date", render: (row) => dateLabel(row.startedAt) },
    { key: "time", label: "Check-in", render: (row) => row.record ? timeLabel(row.record.markedAt) : "\u2014" },
    { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.status }) },
    {
      key: "details",
      label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Details" }),
      className: "table-end",
      render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "icon-button", "aria-label": `View ${row.title} attendance`, to: `/student/history/${row.id}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 17 }) })
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    DataTable,
    {
      columns: compact ? columns.filter((column) => !["title", "time"].includes(column.key)) : columns,
      rows,
      caption: "Attendance history",
      empty: "No attendance records found",
      description: "Your class attendance will appear here after a session."
    }
  );
}
function DetailLink({ to, children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link", to, children: [
    children,
    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 15 })
  ] });
}

const localCourseAdapter = {
  async list(actor) {
    return visibleCourses(readWorkspace(), actor)
  },
  async save(actor, input) {
    return updateWorkspace(workspace => {
      const account = requireActor(workspace, actor, ['admin', 'faculty']);
      const current = input.id ? requireCourseManager(workspace, actor, input.id) : null;
      const facultyId = account.role === 'faculty' ? account.id : input.facultyId;
      const faculty = workspace.users.find(row => row.id === facultyId && row.role === 'faculty');
      if (!faculty || (!faculty.active && current?.facultyId !== faculty.id)) {
        throw new Error('Choose an active faculty member.')
      }
      const code = required(input.code, 'Course code').toUpperCase();
      const section = required(input.section, 'Section');
      if (workspace.courses.some(course => course.id !== input.id &&
        course.code === code && course.section.toLowerCase() === section.toLowerCase())) {
        throw new Error('A course with this code and section already exists.')
      }
      if (current && current.facultyId !== facultyId &&
        workspace.sessions.some(session => session.courseId === current.id && !session.endedAt)) {
        throw new Error('End the open attendance session before reassigning the course.')
      }
      const course = {
        id: current?.id ?? crypto.randomUUID(), code, section, facultyId,
        title: required(input.title, 'Course name'),
        department: required(input.department, 'Department'),
        term: required(input.term, 'Semester'),
        location: String(input.location ?? '').trim(),
        description: String(input.description ?? '').trim(),
        active: current?.active ?? true,
      };
      if (current) Object.assign(current, course);
      else workspace.courses.push(course);
      return course
    })
  },
  async setActive(actor, id, active) {
    return updateWorkspace(workspace => {
      const course = requireCourseManager(workspace, actor, id);
      if (!active && workspace.sessions.some(session => session.courseId === id && !session.endedAt)) {
        throw new Error('End the open attendance session before archiving this course.')
      }
      course.active = active;
      return course
    })
  },
  async listEnrollments(actor) {
    const workspace = readWorkspace();
    const account = requireActor(workspace, actor);
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id));
    return workspace.enrollments.filter(row =>
      ids.has(row.courseId) && (account.role !== 'student' || row.studentId === account.id))
  },
  async enroll(actor, { studentId, courseId }) {
    return updateWorkspace(workspace => {
      const course = requireCourseManager(workspace, actor, courseId);
      if (!course.active) throw new Error('Restore the course before adding students.')
      const student = workspace.users.find(user => user.id === studentId && user.role === 'student' && user.active);
      if (!student) throw new Error('Choose an active student.')
      let enrollment = workspace.enrollments.find(row => row.studentId === studentId && row.courseId === courseId);
      if (enrollment?.active) throw new Error('This student is already enrolled in the course.')
      if (!enrollment) {
        enrollment = { id: crypto.randomUUID(), studentId, courseId };
        workspace.enrollments.push(enrollment);
      }
      Object.assign(enrollment, { active: true, enrolledAt: new Date().toISOString() });
      return enrollment
    })
  },
  async removeEnrollment(actor, id) {
    return updateWorkspace(workspace => {
      const row = workspace.enrollments.find(entry => entry.id === id);
      if (!row) throw new Error('This enrollment could not be found.')
      requireCourseManager(workspace, actor, row.courseId);
      row.active = false;
    })
  },
};

const awsCourseAdapter = awsAdapter('course', ['list','save','setActive','listEnrollments','enroll','removeEnrollment']);

const courseService = chooseAdapter(localCourseAdapter, awsCourseAdapter);

function validateCheckIn(workspace, actor, rawCode) {
  const student = requireActor(workspace, actor, ['student']);
  const code = String(rawCode ?? '').trim().toUpperCase();
  if (!/^RC-[A-Z2-9]{5}-[A-Z2-9]{5}$/.test(code)) {
    throw new Error('Enter a session code in the format RC-XXXXX-XXXXX.')
  }
  const session = workspace.sessions.find(row => row.token === code);
  if (!session || session.endedAt || Date.parse(session.expiresAt) <= Date.now()) {
    throw new Error('This code has expired or is no longer active. Ask your instructor for the current code.')
  }
  if (!session.studentIds.includes(student.id)) throw new Error('You are not on the roster for this session.')
  const alreadyMarked = workspace.attendance.some(row => row.sessionId === session.id && row.studentId === student.id);
  if (alreadyMarked) throw new Error('Your attendance is already recorded for this session.')
  const course = workspace.courses.find(row => row.id === session.courseId);
  return { student, session, course }
}

const localAttendanceAdapter = {
  async list(actor) {
    const workspace = readWorkspace();
    const user = requireActor(workspace, actor);
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id));
    const sessions = new Set(workspace.sessions.filter(row => ids.has(row.courseId)).map(row => row.id));
    return workspace.attendance.filter(row =>
      sessions.has(row.sessionId) && (user.role !== 'student' || row.studentId === user.id))
  },
  async preview(actor, code) {
    const { session, course } = validateCheckIn(readWorkspace(), actor, code);
    return {
      sessionId: session.id, title: session.title, course: course.title,
      courseCode: course.code, startedAt: session.startedAt, expiresAt: session.expiresAt,
    }
  },
  async confirm(actor, { code, method }) {
    return updateWorkspace(workspace => {
      const { student, session } = validateCheckIn(workspace, actor, code);
      const record = {
        id: `${session.id}-${student.id}`, sessionId: session.id, studentId: student.id,
        markedAt: new Date().toISOString(), method: method === 'qr' ? 'qr' : 'manual',
      };
      workspace.attendance.push(record);
      return record
    })
  },
};

const awsAttendanceAdapter = awsAdapter('attendance', ['list','preview','confirm']);

const attendanceService = chooseAdapter(localAttendanceAdapter, awsAttendanceAdapter);

const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function issueCode(workspace, session) {
  let token;
  do {
    const pieces = crypto.getRandomValues(new Uint8Array(10));
    const code = Array.from(pieces, byte => alphabet[byte % alphabet.length]).join('');
    token = `RC-${code.slice(0, 5)}-${code.slice(5)}`;
  } while (workspace.sessions.some(row => row.token === token))
  session.token = token;
  session.expiresAt = new Date(Date.now() + appConfig.qrDurationSeconds * 1000).toISOString();
  return session
}

function managedSession(workspace, actor, id) {
  const user = requireActor(workspace, actor, ['faculty']);
  const session = workspace.sessions.find(row => row.id === id && row.facultyId === user.id);
  if (!session) throw new Error('This session could not be found.')
  return session
}

const localSessionAdapter = {
  async list(actor) {
    const workspace = readWorkspace();
    const user = requireActor(workspace, actor);
    const ids = new Set(visibleCourses(workspace, actor).map(course => course.id));
    const sessions = workspace.sessions.filter(session =>
      ids.has(session.courseId) && (user.role !== 'student' || session.studentIds.includes(user.id)));
    return user.role === 'student' ? sessions.map(({ token, studentIds, ...session }) => session) : sessions
  },
  async start(actor, { courseId, title }) {
    return updateWorkspace(workspace => {
      const user = requireActor(workspace, actor, ['faculty']);
      const course = requireCourseManager(workspace, actor, courseId);
      if (!course.active) throw new Error('Restore this course before starting attendance.')
      if (workspace.sessions.some(row => row.facultyId === user.id && !row.endedAt)) {
        throw new Error('End your existing attendance session first.')
      }
      const activeStudents = new Set(workspace.users.filter(row => row.role === 'student' && row.active)
        .map(row => row.id));
      const studentIds = workspace.enrollments.filter(row =>
        row.courseId === courseId && row.active && activeStudents.has(row.studentId)).map(row => row.studentId);
      if (!studentIds.length) throw new Error('Enroll at least one active student before starting attendance.')
      const session = {
        id: crypto.randomUUID(), facultyId: user.id, courseId,
        title: required(title, 'Session title'), startedAt: new Date().toISOString(), endedAt: null, studentIds,
      };
      issueCode(workspace, session);
      workspace.sessions.push(session);
      return session
    })
  },
  async renew(actor, id) {
    return updateWorkspace(workspace => {
      const session = managedSession(workspace, actor, id);
      if (session.endedAt) throw new Error('This session has ended.')
      return issueCode(workspace, session)
    })
  },
  async end(actor, id) {
    return updateWorkspace(workspace => {
      const session = managedSession(workspace, actor, id);
      session.endedAt ??= new Date().toISOString();
      session.token = null;
      return session
    })
  },
};

const awsSessionAdapter = awsAdapter('session', ['list','start','renew','end']);

const sessionService = chooseAdapter(localSessionAdapter, awsSessionAdapter);

async function loadWorkspace(actor) {
  const [users, courses, enrollments, sessions, attendance] = await Promise.all([
    userService.list(actor),
    courseService.list(actor),
    courseService.listEnrollments(actor),
    sessionService.list(actor),
    attendanceService.list(actor),
  ]);
  return {
    users, courses, enrollments, attendance,
    sessions: [...sessions].sort((left, right) => right.startedAt.localeCompare(left.startedAt)),
  }
}

function useWorkspace() {
  const { user, revision } = useApp();
  const [state, setState] = reactExports.useState({ owner: null, source: null, error: '' });
  const owner = user?.id;

  reactExports.useEffect(() => {
    if (!owner) return
    let active = true;
    loadWorkspace({ id: owner }).then(source => {
      if (active) setState({ owner, source, error: '' });
    }).catch(error => {
      if (active) setState({ owner, source: null, error: error.message });
    });
    return () => { active = false; }
  }, [owner, revision]);

  const data = reactExports.useMemo(() => state.source ? attendanceView(state.source) : null, [state.source]);
  return state.owner === owner ? { data, error: state.error } : { data: null, error: '' }
}

function FacultyOverview() {
  const source = useWorkspace();
  const { user } = useApp();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const overall = summarize(data.completed);
    const live = data.sessionRows.find((row) => !row.endedAt && row.facultyId === user.id);
    const low = data.studentRows().filter((row) => row.rate !== null && row.rate < appConfig.attendanceThreshold).length;
    const studentIds = new Set(data.activeEnrollments.map((row) => row.studentId));
    const greeting = user.name.startsWith("Dr.") ? `Dr. ${user.name.split(" ").at(-1)}` : user.name.split(" ")[0];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: `Welcome, ${greeting}`, description: "Here\u2019s what\u2019s happening across your courses.", meta: "Faculty overview", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: ScanLine, to: live ? `/faculty/sessions/${live.id}` : "/faculty/sessions/new", children: live ? "Open session" : "Start attendance" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MetricStrip, { items: [
        { label: "Courses", value: data.activeCourses.length, detail: "Active courses", icon: BookOpen },
        { label: "Enrolled students", value: studentIds.size, detail: "Across your courses", icon: UsersRound, tone: "purple" },
        { label: "Sessions conducted", value: data.completed.length, detail: "Completed sessions", icon: CalendarDays, tone: "gold" },
        { label: "Average attendance", value: percent(overall.rate), detail: "Across completed sessions", icon: ChartNoAxesCombined, tone: "green" }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "overview-grid", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendPanel, { rows: data.completed, action: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/faculty/analytics", children: "Analytics" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "quick-panel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "quick-bg", "aria-hidden": "true" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "quick-icon", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 23, strokeWidth: 1.65 }) }),
          live && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { tone: "green", children: "Session open" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: live ? "Attendance is open" : "Take class attendance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: live ? `${data.courseById[live.courseId]?.title} \xB7 ${live.title}` : "Open a session and share a one-minute QR code with your class." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "light", to: live ? `/faculty/sessions/${live.id}` : "/faculty/sessions/new", icon: ArrowUpRight, children: live ? "Return to session" : "Open a session" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Panel,
        {
          title: "Recent attendance",
          description: "The latest sessions across your courses",
          action: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/faculty/records", children: "View records" }),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTable, { rows: data.sessionRows.slice(0, 5), courses: data.courseById, linkBase: "/faculty/records" })
        }
      ),
      low > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/faculty/analytics?risk=low", className: "followup-link", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("strong", { children: [
          low,
          " ",
          low === 1 ? "student" : "students",
          " below ",
          appConfig.attendanceThreshold,
          "% attendance"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUpRight, { size: 17 })
      ] })
    ] });
  } });
}

function valuesOf(event) {
  event.preventDefault();
  return Object.fromEntries(new FormData(event.currentTarget));
}
function DialogControls({ busy, invalid = false, close, label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "dialog-controls", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", onClick: close, disabled: busy, children: "Cancel" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", disabled: busy || invalid, children: label })
  ] });
}
function CourseEditor({ course, faculty, onClose }) {
  const { user } = useApp();
  const action = useAction();
  async function save(event) {
    const input = valuesOf(event);
    const completed = await action.run(
      () => courseService.save(user, { ...input, id: course?.id }),
      course ? "Course updated." : "Course created."
    );
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      title: course ? "Edit course" : "Add a course",
      description: "Set the course information used in schedules and attendance reports.",
      onClose,
      busy: action.busy,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: save, className: "form-stack", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Course code", name: "code", defaultValue: course?.code, placeholder: "UCS531", required: true, autoFocus: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Section", name: "section", defaultValue: course?.section, placeholder: "COE 4A", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Course name", name: "title", className: "field-wide", defaultValue: course?.title, required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Department", name: "department", className: "field-wide", defaultValue: course?.department ?? (user.role === "faculty" ? user.department : ""), required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Semester", name: "term", defaultValue: course?.term, placeholder: "Odd semester", required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Location", name: "location", defaultValue: course?.location }),
          user.role === "admin" && /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { label: "Faculty member", name: "facultyId", className: "field-wide", required: true, defaultValue: course?.facultyId ?? "", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a faculty member" }),
            faculty.filter((person) => person.active || person.id === course?.facultyId).map((person) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: person.id, children: [
              person.name,
              person.active ? "" : " (inactive)"
            ] }, person.id))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "field field-wide", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { name: "description", rows: 3, defaultValue: course?.description })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogControls, { busy: action.busy, close: onClose, label: "Save course" })
      ] })
    }
  );
}
function EnrollmentEditor({ courses, students, enrollments, initialCourse, onClose }) {
  const { user } = useApp();
  const [courseId, setCourseId] = reactExports.useState(initialCourse ?? "");
  const [studentId, setStudentId] = reactExports.useState("");
  const action = useAction();
  const enrolled = new Set(enrollments.filter((row) => row.active && row.courseId === courseId).map((row) => row.studentId));
  const available = students.filter((student) => student.active && !enrolled.has(student.id)).sort((a, b) => a.name.localeCompare(b.name));
  async function save(event) {
    event.preventDefault();
    const completed = await action.run(() => courseService.enroll(user, { courseId, studentId }), "Student enrolled.");
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { title: "Add enrollment", description: "Add an active student to the course roster.", onClose, busy: action.busy, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack", onSubmit: save, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { label: "Course", required: true, value: courseId, autoFocus: true, onChange: (event) => {
      setCourseId(event.target.value);
      setStudentId("");
    }, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a course" }),
      courses.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: course.id, children: [
        course.code,
        " \xB7 ",
        course.title,
        " (",
        course.section,
        ")"
      ] }, course.id))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { label: "Student", required: true, disabled: !courseId, value: studentId, onChange: (event) => setStudentId(event.target.value), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: !courseId || available.length ? "Select a student" : "All active students are enrolled" }),
      available.map((student) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: student.id, children: [
        student.name,
        " \xB7 ",
        student.reference
      ] }, student.id))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogControls, { busy: action.busy, invalid: !courseId || !studentId || !available.length, close: onClose, label: "Enroll student" })
  ] }) });
}
function UserEditor({ account, initialRole, onClose }) {
  const { user } = useApp();
  const action = useAction();
  const [role, setRole] = reactExports.useState(account?.role ?? initialRole ?? "student");
  async function save(event) {
    const input = valuesOf(event);
    const completed = await action.run(
      () => userService.save(user, { ...input, id: account?.id, role }),
      account ? "Account updated." : "Account created."
    );
    if (completed) onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Dialog,
    {
      title: account ? "Edit account" : `Add ${initialRole ? roleName[initialRole].toLowerCase() : "account"}`,
      description: "Manage profile information and demo sign-in credentials.",
      onClose,
      busy: action.busy,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack", onSubmit: save, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "form-grid", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Full name", className: "field-wide", name: "name", defaultValue: account?.name, required: true, autoFocus: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: "Email address", className: "field-wide", name: "email", type: "email", defaultValue: account?.email, required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectField, { label: "Role", value: role, disabled: Boolean(account || initialRole), onChange: (event) => setRole(event.target.value), children: Object.entries(roleName).map(([id, name]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: id, children: name }, id)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TextField, { label: role === "student" ? "Roll number" : "Staff ID", name: "reference", defaultValue: account?.reference, required: true }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              label: role === "student" ? "Programme" : "Department",
              className: "field-wide",
              name: "department",
              defaultValue: account?.department,
              required: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              label: account ? "New password (optional)" : "Temporary password",
              className: "field-wide",
              name: "password",
              type: "password",
              autoComplete: "new-password",
              required: !account,
              minLength: 8,
              help: "Use at least eight characters."
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogControls, { busy: action.busy, close: onClose, label: "Save account" })
      ] })
    }
  );
}
function ConfirmDialog({ title, description, label, onClose, onConfirm, success, destructive = true }) {
  const action = useAction();
  async function confirm() {
    if (await action.run(onConfirm, success)) onClose();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Dialog, { title, description, onClose, busy: action.busy, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "dialog-controls", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", disabled: action.busy, onClick: onClose, children: "Cancel" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: destructive ? "danger" : "primary", disabled: action.busy, onClick: confirm, children: label })
    ] })
  ] });
}

function CourseManager({ admin = false }) {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("all");
  const [editor, setEditor] = reactExports.useState(null);
  const [confirm, setConfirm] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.courses.filter((course) => matches(query, course.title, course.code, course.section, course.department) && (status === "all" || course.active === (status === "active")));
    const columns = [
      { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: row, to: admin ? void 0 : `/faculty/courses/${row.id}` }) },
      { key: "department", label: "Department" },
      ...admin ? [{ key: "faculty", label: "Faculty", render: (row) => data.userById[row.facultyId]?.name || "\u2014" }] : [],
      { key: "students", label: "Students", render: (row) => data.activeEnrollments.filter((entry) => entry.courseId === row.id).length },
      { key: "term", label: "Semester" },
      { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.active ? "Active" : "Archived" }) },
      { key: "actions", label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Actions" }), className: "table-end", render: (row) => admin ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-actions", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button", onClick: () => setEditor({ course: row }), children: "Edit" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button", onClick: () => setConfirm(row), children: row.active ? "Archive" : "Restore" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "icon-button", to: `/faculty/courses/${row.id}`, "aria-label": `View ${row.title}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 17 }) }) }
    ];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: admin ? "Manage courses" : "My courses", description: admin ? "Add courses, assign faculty and manage the university catalog." : "Manage your assigned courses, class rosters and attendance sessions.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Plus, onClick: () => setEditor({}), children: "Add course" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search courses\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "all", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "archived", children: "Archived" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DataTable,
          {
            columns,
            rows,
            caption: "Course catalog",
            empty: "No courses found",
            description: "Add a course or adjust your filters."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "course" : "courses"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsxRuntimeExports.jsx(CourseEditor, { course: editor.course, faculty: data.users.filter((person) => person.role === "faculty"), onClose: () => setEditor(null) }),
      confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmDialog,
        {
          title: confirm.active ? "Archive course?" : "Restore course?",
          description: confirm.active ? `${confirm.title} will close to new enrollments and sessions. Its history will be kept.` : `${confirm.title} will be available for new enrollments and sessions.`,
          label: confirm.active ? "Archive course" : "Restore course",
          destructive: confirm.active,
          onConfirm: () => courseService.setActive(user, confirm.id, !confirm.active),
          onClose: () => setConfirm(null),
          success: confirm.active ? "Course archived." : "Course restored."
        }
      )
    ] });
  } });
}
function CourseDetails() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  const [tab, setTab] = reactExports.useState("roster");
  const [edit, setEdit] = reactExports.useState(false);
  const [enroll, setEnroll] = reactExports.useState(false);
  const [confirm, setConfirm] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const course = data.courseById[id];
    if (!course) return /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "Course unavailable", description: "Choose a course from your catalog.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/faculty/courses", variant: "secondary", children: "Back to courses" }) });
    const sessions = data.sessionRows.filter((row) => row.courseId === id);
    const roster = data.studentRows(id);
    const columns = [
      { key: "name", label: "Student", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row.student }) },
      { key: "department", label: "Programme", render: (row) => row.student.department },
      { key: "sessions", label: "Attended", render: (row) => `${row.present} / ${row.total}` },
      { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: row.rate }) },
      {
        key: "action",
        label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Actions" }),
        className: "table-end",
        render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button danger-text", onClick: () => setConfirm({ enrollment: row }), children: "Remove" })
      }
    ];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/faculty/courses", className: "text-link back-link", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
        " My courses"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(PageIntro, { title: course.title, description: course.description, meta: `${course.code} \xB7 ${course.section}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Settings2, variant: "secondary", onClick: () => setEdit(true), children: "Edit course" }),
        course.active && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: ScanLine, to: `/faculty/sessions/new?course=${id}`, children: "Start attendance" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "course-summary panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 21 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: course.section }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: course.term })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Department" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: course.department })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Location" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: course.location || "\u2014" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Attendance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: percent(summarize(sessions.filter((row) => row.endedAt)).rate) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Course status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: course.active ? "Active" : "Archived" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel-tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tabs", "aria-label": "Course sections", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab("roster"), "aria-pressed": tab === "roster", children: [
              "Student roster ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: roster.length })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => setTab("sessions"), "aria-pressed": tab === "sessions", children: [
              "Sessions ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: sessions.length })
            ] })
          ] }),
          tab === "roster" && course.active && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Plus, variant: "secondary", onClick: () => setEnroll(true), children: "Enroll student" })
        ] }),
        tab === "roster" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          DataTable,
          {
            columns,
            rows: roster,
            caption: "Course student roster",
            empty: "No active students",
            description: "Enroll a student to add them to the class roster."
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTable, { rows: sessions, courses: data.courseById, linkBase: "/faculty/records" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button back-link", onClick: () => setConfirm({ course }), children: course.active ? "Archive course" : "Restore course" }),
      edit && /* @__PURE__ */ jsxRuntimeExports.jsx(CourseEditor, { course, onClose: () => setEdit(false) }),
      enroll && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EnrollmentEditor,
        {
          courses: [course],
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: id,
          onClose: () => setEnroll(false)
        }
      ),
      confirm?.enrollment && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmDialog,
        {
          title: "Remove enrollment?",
          description: `Remove ${confirm.enrollment.student.name} from the roster for new sessions. Existing records will be kept.`,
          label: "Remove student",
          onConfirm: () => courseService.removeEnrollment(user, confirm.enrollment.enrollment.id),
          onClose: () => setConfirm(null),
          success: "Enrollment removed."
        }
      ),
      confirm?.course && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmDialog,
        {
          title: course.active ? "Archive course?" : "Restore course?",
          description: course.active ? "New attendance sessions and enrollments will be paused for this course." : "This course will be available for sessions and enrollments.",
          label: course.active ? "Archive course" : "Restore course",
          destructive: course.active,
          onConfirm: () => courseService.setActive(user, id, !course.active),
          onClose: () => setConfirm(null),
          success: course.active ? "Course archived." : "Course restored."
        }
      )
    ] });
  } });
}
function FacultyStudents() {
  const source = useWorkspace();
  const [query, setQuery] = reactExports.useState("");
  const [courseId, setCourseId] = reactExports.useState("");
  const [enroll, setEnroll] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.studentRows(courseId).filter(({ student }) => matches(query, student.name, student.reference, student.email));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Students", description: "Find students on your course rosters and review their attendance.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Plus, onClick: () => setEnroll(true), disabled: !data.activeCourses.length, children: "Enroll student" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search name or roll number\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All courses" }),
            data.activeCourses.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: row.id, children: [
              row.code,
              " \xB7 ",
              row.section
            ] }, row.id))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "Enrolled students", rows, columns: [
          { key: "name", label: "Student", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row.student }) },
          { key: "email", label: "Email", render: (row) => row.student.email },
          { key: "department", label: "Programme", render: (row) => row.student.department },
          { key: "attended", label: "Attended", render: (row) => `${row.present} / ${row.total}` },
          { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: row.rate }) },
          { key: "threshold", label: "Status", render: (row) => row.rate === null ? "\u2014" : row.rate < appConfig.attendanceThreshold ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "danger-text", children: "Below threshold" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "positive-text", children: "On track" }) }
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "student" : "students"
        ] })
      ] }),
      enroll && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EnrollmentEditor,
        {
          courses: data.activeCourses,
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: courseId || void 0,
          onClose: () => setEnroll(false)
        }
      )
    ] });
  } });
}

function escapeCell(value) {
  let text = String(value ?? '');
  if (/^[\s]*[=+@-]|^[\t\r\n]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`
}

function serializeCsv(rows) {
  return rows.map(row => row.map(escapeCell).join(',')).join('\r\n')
}

function download(filename, rows) {
  const file = new Blob(['\uFEFF', serializeCsv(rows)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const reportService = {
  sessions(sessions, courseById) {
    download('rollcall-attendance-sessions', [
      ['Course code', 'Course name', 'Session', 'Date', 'Time', 'Present', 'Roster', 'Attendance', 'Status'],
      ...sessions.map(row => [
        courseById[row.courseId]?.code, courseById[row.courseId]?.title, row.title,
        dateLabel(row.startedAt), timeLabel(row.startedAt), row.present, row.total,
        percent(row.rate), row.endedAt ? 'Completed' : 'Open',
      ]),
    ]);
  },
  students(rows) {
    download('rollcall-student-attendance', [
      ['Student', 'Roll number', 'Present', 'Total', 'Attendance'],
      ...rows.map(({ student, present, total, rate }) => [student.name, student.reference, present, total, percent(rate)]),
    ]);
  },
  sessionRoster(course, session, rows) {
    download(`rollcall-${course.code}-${session.id.slice(0, 16)}`, [
      ['Course', 'Session', 'Student', 'Roll number', 'Status', 'Check-in time', 'Method'],
      ...rows.map(row => [
        course.code, session.title, row.student.name, row.student.reference,
        row.status, row.record ? timeLabel(row.record.markedAt) : '', row.record?.method,
      ]),
    ]);
  },
};

function CourseFilter({ data, value, onChange }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course", value, onChange: (event) => onChange(event.target.value), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All courses" }),
    data.courses.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: course.id, children: [
      course.code,
      " \xB7 ",
      course.section
    ] }, course.id))
  ] });
}
function FacultyRecords() {
  const source = useWorkspace();
  const [courseId, setCourseId] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("");
  const [query, setQuery] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.sessionRows.filter((session) => {
      const course = data.courseById[session.courseId];
      return (!courseId || courseId === session.courseId) && (!status || status === "completed" === Boolean(session.endedAt)) && matches(query, session.title, course?.code, course?.title);
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Attendance records", description: "Review session check-ins, see individual rosters and download records.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", icon: ArrowDownToLine, disabled: !rows.length, onClick: () => reportService.sessions(rows, data.courseById), children: "Export CSV" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search sessions\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CourseFilter, { data, value: courseId, onChange: setCourseId }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "open", children: "Open" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "completed", children: "Completed" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTable, { rows, courses: data.courseById, linkBase: "/faculty/records" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "session" : "sessions"
        ] })
      ] })
    ] });
  } });
}
function FacultyRecordDetail() {
  const source = useWorkspace();
  const { id } = useParams();
  const [query, setQuery] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const session = data.sessionRows.find((row) => row.id === id);
    if (!session) return /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "Session unavailable", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/faculty/records", children: "Back to records" }) });
    const course = data.courseById[session.courseId];
    const roster = data.sessionRoster(session);
    const rows = roster.filter((row) => (!status || status === row.status) && matches(query, row.student.name, row.student.reference));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link back-link", to: "/faculty/records", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
        " Attendance records"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        PageIntro,
        {
          title: session.title,
          meta: `${course.code} \xB7 ${course.title}`,
          description: `${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)} \xB7 ${session.endedAt ? "Completed" : "Open"}`,
          children: [
            !session.endedAt && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: `/faculty/sessions/${id}`, icon: ScanLine, children: "Open QR code" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                icon: ArrowDownToLine,
                variant: "secondary",
                disabled: !rows.length,
                onClick: () => reportService.sessionRoster(course, session, rows),
                children: "Export roster"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MetricStrip, { items: [
        { label: "Students on roster", value: session.total, icon: UsersRound },
        { label: "Checked in", value: session.present, icon: ClipboardList, tone: "green" },
        { label: session.endedAt ? "Absent" : "Pending", value: session.total - session.present, icon: CalendarDays, tone: "gold" },
        { label: "Attendance", value: percent(session.rate), icon: ChartNoAxesCombined }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Check-in status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Present" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: session.endedAt ? "Absent" : "Pending" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "Session roster", rows, columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row.student }) },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.status }) },
          { key: "time", label: "Check-in time", render: (row) => row.record ? timeLabel(row.record.markedAt) : "\u2014" },
          { key: "method", label: "Method", render: (row) => row.record?.method === "qr" ? "QR scan" : row.record ? "Session code" : "\u2014" }
        ] })
      ] })
    ] });
  } });
}
function FacultyAnalytics() {
  const source = useWorkspace();
  const [params, setParams] = useSearchParams();
  const [courseId, setCourseId] = reactExports.useState("");
  const [weeks, setWeeks] = reactExports.useState(6);
  const [query, setQuery] = reactExports.useState("");
  const risk = params.get("risk") === "low";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const sessions = data.completed.filter((row) => !courseId || row.courseId === courseId);
    const students = data.studentRows(courseId);
    const low = students.filter((row) => row.rate !== null && row.rate < appConfig.attendanceThreshold);
    const rows = (risk ? low : students).filter((row) => matches(query, row.student.name, row.student.reference)).sort((a, b) => (a.rate ?? 101) - (b.rate ?? 101));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Attendance analytics", description: "Track class participation and identify students who may need a follow-up.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", icon: ArrowDownToLine, disabled: !rows.length, onClick: () => reportService.students(rows), children: "Export CSV" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-filters", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CourseFilter, { data, value: courseId, onChange: setCourseId }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Trend range", value: weeks, onChange: (event) => setWeeks(Number(event.target.value)), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 4, children: "Last 4 weeks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 6, children: "Last 6 weeks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 8, children: "Last 8 weeks" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MetricStrip, { items: [
        { label: "Average attendance", value: percent(summarize(sessions).rate), icon: ChartNoAxesCombined, tone: "green" },
        { label: "Completed sessions", value: sessions.length, icon: CalendarDays, tone: "gold" },
        { label: "Enrolled students", value: students.length, icon: UsersRound },
        { label: `Below ${appConfig.attendanceThreshold}%`, value: low.length, icon: ClipboardList, tone: "red" }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendPanel, { rows: sessions, weeks }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { className: "spaced-panel", title: "Student attendance", description: `Below ${appConfig.attendanceThreshold}% is flagged for follow-up.`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "check-filter", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: risk, onChange: (event) => setParams(event.target.checked ? { risk: "low" } : {}, { replace: true }) }),
            "Below ",
            appConfig.attendanceThreshold,
            "% only"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "Student attendance rates", rows, columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row.student }) },
          { key: "present", label: "Present" },
          { key: "total", label: "Sessions" },
          { key: "rate", label: "Attendance", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: row.rate }) }
        ] })
      ] })
    ] });
  } });
}

function CreateSession() {
  const source = useWorkspace();
  const [params] = useSearchParams();
  const { user } = useApp();
  const navigate = useNavigate();
  const [courseId, setCourseId] = reactExports.useState(params.get("course") ?? "");
  const [title, setTitle] = reactExports.useState("");
  const action = useAction();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const live = data.sessionRows.find((session) => !session.endedAt && session.facultyId === user.id);
    const course = data.activeCourses.find((row) => row.id === courseId);
    const enrolled = data.activeEnrollments.filter((row) => row.courseId === course?.id).length;
    async function start(event) {
      event.preventDefault();
      const completed = await action.run(() => sessionService.start(user, { courseId, title }), "Attendance session started.");
      if (completed) navigate(`/faculty/sessions/${completed.result.id}`);
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Start attendance", description: "Choose a course and open a one-minute QR check-in window." }),
      live ? /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { className: "detail-panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Empty,
        {
          icon: QrCode,
          title: "You already have an open session",
          description: `${data.courseById[live.courseId]?.title} \xB7 ${live.title}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: `/faculty/sessions/${live.id}`, icon: ScanLine, children: "Return to session" })
        }
      ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "task-grid", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Session information", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack profile-form", onSubmit: start, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { label: "Course", value: course?.id ?? "", required: true, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select an active course" }),
            data.activeCourses.map((row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: row.id, children: [
              row.code,
              " \xB7 ",
              row.title,
              " (",
              row.section,
              ")"
            ] }, row.id))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TextField,
            {
              label: "Session title",
              value: title,
              maxLength: 80,
              required: true,
              onChange: (event) => setTitle(event.target.value),
              placeholder: "e.g. Lecture 11 \u2014 Virtualization"
            }
          ),
          course && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "roster-hint", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UsersRound, { size: 17 }),
            " ",
            enrolled,
            " ",
            enrolled === 1 ? "student" : "students",
            " on the roster"
          ] }),
          !data.activeCourses.length && /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { tone: "info", children: "Add an active course with students before starting attendance." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", icon: ScanLine, disabled: action.busy || !enrolled, children: "Start attendance" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "During the session", className: "task-note", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ol", { className: "steps", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrCode, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Show the QR code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Students scan it or enter the session code in their workspace." })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock3, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Refresh when needed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "Each QR code is valid for ",
                appConfig.qrDurationSeconds,
                " seconds."
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 18 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "End the session" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "The final roster appears in attendance records." })
            ] })
          ] })
        ] }) })
      ] })
    ] });
  } });
}
function SessionDisplay({ data, session }) {
  const { user, notify } = useApp();
  const [now, setNow] = reactExports.useState(Date.now);
  const [confirm, setConfirm] = reactExports.useState(false);
  const action = useAction();
  const course = data.courseById[session.courseId];
  const remaining = session.endedAt ? 0 : Math.max(0, Math.ceil((Date.parse(session.expiresAt) - now) / 1e3));
  reactExports.useEffect(() => {
    if (session.endedAt) return;
    const update = () => setNow(Date.now());
    update();
    const timer = setInterval(update, 250);
    return () => clearInterval(timer);
  }, [session.expiresAt, session.endedAt]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(session.token);
      notify("Session code copied.");
    } catch {
      notify("Clipboard access is unavailable. Select and copy the session code.", "error");
    }
  }
  const active = remaining > 0 && session.token;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link back-link", to: "/faculty/records", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
      " Attendance records"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      PageIntro,
      {
        title: session.title,
        meta: `${course.code} \xB7 ${course.title}`,
        description: `Started ${dateLabel(session.startedAt)} at ${timeLabel(session.startedAt)}`,
        children: [
          !session.endedAt && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Square, variant: "secondary", onClick: () => setConfirm(true), children: "End session" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: `/faculty/records/${session.id}`, variant: session.endedAt ? "primary" : "secondary", icon: UsersRound, children: "View roster" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "task-grid session-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { className: "qr-panel", title: "Attendance QR", description: "Share this screen with your class.", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qr-body", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-status", "aria-live": "polite", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { tone: active ? "green" : "gray", children: session.endedAt ? "Session completed" : active ? "QR code active" : "QR code expired" }) }),
          active ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "qr-frame", children: /* @__PURE__ */ jsxRuntimeExports.jsx(QrImage, { value: session.token, size: 224 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qr-timer", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock3, { size: 17 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, "0")}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "remaining" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "countdown-track", children: /* @__PURE__ */ jsxRuntimeExports.jsx("i", { style: { width: `${Math.min(100, remaining * 100 / appConfig.qrDurationSeconds)}%` } }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "session-token", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Session code" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { children: session.token }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "icon-button", "aria-label": "Copy session code", onClick: copy, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 16 }) })
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Empty,
            {
              icon: session.endedAt ? Check : Clock3,
              title: session.endedAt ? "Attendance saved" : "This code has timed out",
              description: session.endedAt ? "The roster is now available in attendance records." : "Generate a fresh code to let more students check in."
            }
          ),
          !session.endedAt && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              icon: RefreshCw,
              variant: "secondary",
              disabled: action.busy,
              onClick: () => action.run(() => sessionService.renew(user, session.id), "New QR code generated."),
              children: "Generate new QR code"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { className: "task-note checkin-panel", title: "Class check-ins", description: session.endedAt ? "Final attendance count" : "Updates as students confirm attendance", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "checkin-count", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: session.present }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            " / ",
            session.total
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "students checked in" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "checkin-breakdown", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: session.endedAt ? "Absent" : "Awaiting check-in" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: session.total - session.present })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "checkin-link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: `/faculty/records/${session.id}`, children: "Full session roster" }) })
      ] })
    ] }),
    confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ConfirmDialog,
      {
        title: "End attendance session?",
        description: "The QR code will close and students without a check-in will be marked absent.",
        label: "End session",
        onConfirm: () => sessionService.end(user, session.id),
        onClose: () => setConfirm(false),
        success: "Attendance session ended."
      }
    )
  ] });
}
function SessionQr() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const session = data.sessionRows.find((row) => row.id === id && row.facultyId === user.id);
    return session ? /* @__PURE__ */ jsxRuntimeExports.jsx(SessionDisplay, { data, session }, id) : /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "Session unavailable", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/faculty/sessions/new", variant: "secondary", children: "Start attendance" }) });
  } });
}

const threshold = appConfig.attendanceThreshold;
function StudentOverview() {
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const history = data.studentHistory(user.id);
    const overall = summarize(history);
    const courses = data.activeCourses.filter((course) => data.activeEnrollments.some((row) => row.courseId === course.id));
    const courseRows = courses.map((course) => ({ ...course, ...summarize(history.filter((row) => row.courseId === course.id)) }));
    const low = courseRows.filter((course) => course.rate !== null && course.rate < threshold);
    const isLow = overall.rate !== null && overall.rate < threshold;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: `Hi, ${user.name.split(" ")[0]}`, meta: "Student overview", description: "Check in to class and keep track of your attendance.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/student/scanner", icon: ScanLine, children: "Scan QR code" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "student-hero", "aria-label": "Overall attendance", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "student-score", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Overall attendance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: percent(overall.rate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            overall.present,
            " of ",
            overall.total,
            " sessions attended"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "student-hero-details", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: overall.rate }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 18 }),
              " ",
              courses.length,
              " enrolled ",
              courses.length === 1 ? "course" : "courses"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 18 }),
              " ",
              threshold,
              "% attendance requirement"
            ] })
          ] })
        ] })
      ] }),
      (isLow || low.length > 0) && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spaced-panel", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Alert, { tone: "warning", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: isLow ? `Your overall attendance is below ${threshold}%.` : "One or more courses need attention." }),
        low.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          " ",
          low.map((course) => `${course.title} (${percent(course.rate)})`).join(", "),
          "."
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Panel,
        {
          className: "spaced-panel",
          title: "My courses",
          description: "Attendance by course",
          action: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/student/courses", children: "All courses" }),
          children: courseRows.length ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "student-course-list", children: courseRows.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: `/student/history?course=${course.id}`, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: course.rate }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 17 })
          ] }, course.id)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "No active courses", description: "New enrollments will appear here." })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Panel,
        {
          className: "spaced-panel",
          title: "Recent attendance",
          description: "Your most recent class records",
          action: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/student/history", children: "View history" }),
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryTable, { rows: history.slice(0, 5), courses: data.courseById, compact: true })
        }
      )
    ] });
  } });
}
function StudentCourses() {
  const { user } = useApp();
  const source = useWorkspace();
  const [query, setQuery] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const history = data.studentHistory(user.id);
    const rows = data.courses.filter((course) => matches(query, course.title, course.code, course.section)).map((course) => ({
      ...course,
      ...summarize(history.filter((row) => row.courseId === course.id)),
      enrolled: data.activeEnrollments.some((row) => row.courseId === course.id)
    }));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "My courses", description: "See your enrollments, instructors and course attendance." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "table-toolbar", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search courses\u2026" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "My courses", rows, empty: "No courses found", columns: [
          { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: row, to: `/student/history?course=${row.id}` }) },
          { key: "instructor", label: "Instructor", render: (row) => data.userById[row.facultyId]?.name ?? "\u2014" },
          { key: "term", label: "Semester" },
          { key: "attendance", label: "Attendance", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: row.rate }) },
          { key: "status", label: "Enrollment", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.enrolled ? "Active" : "Inactive" }) }
        ] })
      ] })
    ] });
  } });
}
function StudentHistory() {
  const source = useWorkspace();
  const { user } = useApp();
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = reactExports.useState("");
  const [query, setQuery] = reactExports.useState("");
  const courseId = params.get("course") || "";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.studentHistory(user.id).filter((row) => {
      const course = data.courseById[row.courseId];
      return (!courseId || courseId === row.courseId) && (!status || status === row.status) && matches(query, course?.title, course?.code, row.title);
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Attendance history", description: "Review every class and check the status of each session.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/student/scanner", icon: ScanLine, children: "Scan QR code" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search sessions\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setParams(event.target.value ? { course: event.target.value } : {}, { replace: true }), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All courses" }),
            data.courses.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: course.id, children: [
              course.code,
              " \xB7 ",
              course.title
            ] }, course.id))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Attendance status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Present" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Absent" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HistoryTable, { rows, courses: data.courseById }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "record" : "records"
        ] })
      ] })
    ] });
  } });
}
function StudentAttendanceDetails() {
  const { id } = useParams();
  const { user } = useApp();
  const source = useWorkspace();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const entry = data.studentHistory(user.id).find((row) => row.id === id);
    if (!entry) return /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "Attendance record unavailable", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", to: "/student/history", children: "Back to history" }) });
    const course = data.courseById[entry.courseId];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { className: "text-link back-link", to: "/student/history", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15 }),
        " Attendance history"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: entry.title, description: course.title, meta: `${course.code} \xB7 ${course.section}` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { title: "Attendance details", className: "detail-panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detail-status", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: entry.record ? "present" : "absent", children: entry.record ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 23 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 23 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: entry.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: entry.record ? "Your attendance was recorded for this class." : "No check-in was recorded for this class." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "definition-list", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Class date" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: dateLabel(entry.startedAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Session time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: timeLabel(entry.startedAt) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Check-in time" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: entry.record ? timeLabel(entry.record.markedAt) : "\u2014" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Check-in method" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: entry.record ? entry.record.method === "qr" ? "QR scan" : "Session code" : "\u2014" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { children: "Instructor" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: data.userById[course.facultyId]?.name ?? "\u2014" })
          ] })
        ] })
      ] })
    ] });
  } });
}

async function startDecoder(video, onDecode) {
  if (!globalThis.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) {
    throw new Error('Camera scanning is unavailable in this browser. Enter the session code below.')
  }
  const formats = await BarcodeDetector.getSupportedFormats();
  if (!formats.includes('qr_code')) {
    throw new Error('This browser cannot read QR codes. Enter the session code below.')
  }
  const detector = new BarcodeDetector({ formats: ['qr_code'] });
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: false, video: { facingMode: { ideal: 'environment' } },
  });
  video.srcObject = stream;
  let running = true;
  let timer;

  function stop() {
    running = false;
    clearTimeout(timer);
    stream.getTracks().forEach(track => track.stop());
    video.srcObject = null;
  }

  async function scan() {
    if (!running) return
    const [result] = await detector.detect(video).catch(() => []);
    if (!running) return
    if (result) onDecode(result.rawValue);
    else timer = setTimeout(scan, 125);
  }

  try {
    await video.play();
    timer = setTimeout(scan, 125);
    return stop
  } catch (error) {
    stop();
    throw error
  }
}

function CameraScanner({ enabled, onScan, onError, onReady }) {
  const video = reactExports.useRef(null);
  const callbacks = reactExports.useRef({ onScan, onError, onReady });
  callbacks.current = { onScan, onError, onReady };
  reactExports.useEffect(() => {
    if (!enabled) return;
    let shutdown;
    let active = true;
    let scanned = false;
    startDecoder(video.current, (value) => {
      if (active && !scanned) {
        scanned = true;
        callbacks.current.onScan(value);
      }
    }).then((stop) => {
      if (!active) stop();
      else {
        shutdown = stop;
        callbacks.current.onReady();
      }
    }).catch((error) => {
      if (active) callbacks.current.onError(error);
    });
    return () => {
      active = false;
      shutdown?.();
    };
  }, [enabled]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("video", { ref: video, muted: true, playsInline: true, className: enabled ? "camera-video visible" : "camera-video", "aria-hidden": "true" });
}
function cameraMessage(error) {
  if (error?.name === "NotAllowedError" || /denied|permission/i.test(String(error))) {
    return "Camera access was denied. Allow camera access in your browser or enter the session code.";
  }
  if (error?.name === "NotFoundError" || /camera not found/i.test(String(error))) {
    return "No camera was found. Enter the session code to continue.";
  }
  if (/session code/.test(error?.message ?? "")) return error.message;
  return "The camera could not start. Try again or enter the session code.";
}
function Scanner() {
  const { user } = useApp();
  const [code, setCode] = reactExports.useState("");
  const [camera, setCamera] = reactExports.useState("off");
  const [cameraError, setCameraError] = reactExports.useState("");
  const [preview, setPreview] = reactExports.useState(null);
  const [record, setRecord] = reactExports.useState(null);
  const action = useAction();
  async function checkCode(value, method) {
    setCamera("off");
    setCode(value);
    const completed = await action.run(() => attendanceService.preview(user, value), "", { changesData: false });
    if (completed) setPreview({ ...completed.result, code: value, method });
  }
  async function confirm() {
    const completed = await action.run(
      () => attendanceService.confirm(user, { code: preview.code, method: preview.method }),
      "Attendance confirmed."
    );
    if (completed) setRecord(completed.result);
  }
  function reset() {
    action.clear();
    setCode("");
    setPreview(null);
    setRecord(null);
    setCameraError("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Scan QR code", description: "Check in with the QR code or session code shared by your instructor." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "task-grid scanner-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Camera scanner", description: "Position the attendance QR code in the frame.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "scanner-content", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "camera-frame", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CameraScanner,
            {
              enabled: camera !== "off",
              onScan: (value) => checkCode(value, "qr"),
              onReady: () => setCamera("on"),
              onError: (error) => {
                setCamera("off");
                setCameraError(cameraMessage(error));
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "camera-target", "aria-hidden": "true", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            camera !== "on" && /* @__PURE__ */ jsxRuntimeExports.jsx(ScanLine, { size: 47, strokeWidth: 1.25 })
          ] }),
          camera === "on" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "camera-live", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("i", {}),
            " Camera on"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: cameraError }),
        camera === "off" ? /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Camera, disabled: Boolean(preview) || action.busy, onClick: () => {
          setCameraError("");
          action.clear();
          setCamera("starting");
        }, children: "Enable camera" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Square, variant: "secondary", onClick: () => setCamera("off"), children: camera === "starting" ? "Cancel camera request" : "Stop camera" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Panel,
        {
          className: "task-note scanner-side",
          title: record ? "Attendance recorded" : preview ? "Confirm attendance" : "Enter a session code",
          description: !preview ? "Use the code shown beneath your instructor\u2019s QR code." : void 0,
          children: record ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "scanner-form", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "confirmation-mark", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 27 }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: preview.course }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              preview.title,
              " \xB7 ",
              timeLabel(record.markedAt)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: `/student/history/${record.sessionId}`, icon: ArrowRight, children: "View attendance record" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button", onClick: reset, children: "Check in to another class" })
          ] }) : preview ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "scanner-form", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { tone: "blue", children: preview.courseCode }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: preview.course }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              preview.title,
              " \xB7 ",
              dateLabel(preview.startedAt),
              " at ",
              timeLabel(preview.startedAt)
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Check, onClick: confirm, disabled: action.busy, children: "Confirm attendance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button", onClick: reset, disabled: action.busy, children: "Use a different code" })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "form-stack scanner-form", onSubmit: (event) => {
            event.preventDefault();
            checkCode(code, "manual");
          }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: action.error }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              TextField,
              {
                label: "Session code",
                value: code,
                required: true,
                maxLength: 32,
                autoComplete: "off",
                autoCapitalize: "characters",
                spellCheck: false,
                placeholder: "RC-XXXXX-XXXXX",
                onChange: (event) => setCode(event.target.value.toUpperCase())
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { type: "submit", icon: QrCode, disabled: action.busy, children: "Check session code" })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "spaced-panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { tone: "info", children: "Local demo. For a faculty-to-student test, open both workspaces in separate tabs of the same browser profile." }) })
  ] });
}

const destinations = [
  { to: "/admin/students", title: "Students", icon: GraduationCap },
  { to: "/admin/faculty", title: "Faculty", icon: UsersRound },
  { to: "/admin/courses", title: "Courses", icon: BookOpen },
  { to: "/admin/enrollments", title: "Enrollments", icon: ListChecks },
  { to: "/admin/accounts", title: "User accounts", icon: ShieldCheck }
];
function AdminOverview() {
  const source = useWorkspace();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const overall = summarize(data.completed);
    const active = (role) => data.users.filter((user) => user.active && user.role === role).length;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Administration", meta: "University overview", description: "Manage the academic directory and monitor attendance across the university.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/admin/system", icon: Activity, children: "System overview" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MetricStrip, { items: [
        { label: "Students", value: active("student"), detail: "Active accounts", icon: GraduationCap },
        { label: "Faculty", value: active("faculty"), detail: "Active accounts", icon: UsersRound, tone: "purple" },
        { label: "Courses", value: data.activeCourses.length, detail: "Active catalog", icon: BookOpen, tone: "green" },
        { label: "Attendance sessions", value: data.sessionRows.length, detail: `${data.completed.length} completed`, icon: CalendarDays, tone: "gold" }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "admin-overview-grid", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Academic directory", description: "Manage people, classes and access.", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "directory-links", children: destinations.map(({ to, title, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 17 })
        ] }, to)) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Campus attendance", description: "Across all completed sessions", className: "campus-attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: percent(overall.rate) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: overall.rate }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
            number(overall.present),
            " check-ins across ",
            number(overall.total),
            " expected attendances."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/admin/system", children: "View attendance statistics" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { title: "Recent attendance sessions", action: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailLink, { to: "/admin/system", children: "View all activity" }), children: /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTable, { rows: data.sessionRows.slice(0, 5), courses: data.courseById }) })
    ] });
  } });
}
function AdminUsers({ role }) {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = reactExports.useState("");
  const [status, setStatus] = reactExports.useState("");
  const [roleFilter, setRoleFilter] = reactExports.useState("");
  const [editor, setEditor] = reactExports.useState(null);
  const [confirm, setConfirm] = reactExports.useState(null);
  const title = role === "student" ? "Manage students" : role === "faculty" ? "Manage faculty" : "User accounts";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.users.filter((account) => (!(role || roleFilter) || account.role === (role || roleFilter)) && (!status || account.active === (status === "active")) && matches(query, account.name, account.email, account.reference, account.department)).sort((a, b) => a.name.localeCompare(b.name));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title, description: role ? `Manage ${roleName[role].toLowerCase()} profiles and account access.` : "Create and manage sign-in access for all workspace roles.", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { icon: Plus, onClick: () => setEditor({}), children: [
        "Add ",
        role || "account"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search name, email or ID\u2026" }),
          !role && /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Role", value: roleFilter, onChange: (event) => setRoleFilter(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All roles" }),
            Object.entries(roleName).map(([key, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: key, children: label }, key))
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Account status", value: status, onChange: (event) => setStatus(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All statuses" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "active", children: "Active" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "inactive", children: "Inactive" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: title, rows, empty: "No accounts found", columns: [
          { key: "name", label: "Name", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row }) },
          { key: "email", label: "Email address" },
          ...role ? [] : [{ key: "role", label: "Role", render: (row) => roleName[row.role] }],
          { key: "department", label: role === "student" ? "Programme" : "Department" },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.active ? "Active" : "Inactive" }) },
          {
            key: "actions",
            label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Actions" }),
            className: "table-end",
            render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-actions", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button", "aria-label": `Edit ${row.name}`, onClick: () => setEditor({ account: row }), children: "Edit" }),
              row.id !== user.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  className: "plain-button",
                  "aria-label": `${row.active ? "Deactivate" : "Activate"} ${row.name}`,
                  onClick: () => setConfirm(row),
                  children: row.active ? "Deactivate" : "Activate"
                }
              )
            ] })
          }
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "account" : "accounts"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsxRuntimeExports.jsx(UserEditor, { account: editor.account, initialRole: role, onClose: () => setEditor(null) }),
      confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmDialog,
        {
          title: confirm.active ? "Deactivate account?" : "Activate account?",
          description: confirm.active ? `${confirm.name} will lose sign-in access. Their existing records will be kept.` : `${confirm.name} will regain access to the workspace.`,
          label: confirm.active ? "Deactivate" : "Activate",
          destructive: confirm.active,
          onConfirm: () => userService.setActive(user, confirm.id, !confirm.active),
          onClose: () => setConfirm(null),
          success: confirm.active ? "Account deactivated." : "Account activated."
        }
      )
    ] });
  } });
}
function AdminEnrollments() {
  const source = useWorkspace();
  const { user } = useApp();
  const [query, setQuery] = reactExports.useState("");
  const [courseId, setCourseId] = reactExports.useState("");
  const [editor, setEditor] = reactExports.useState(false);
  const [confirm, setConfirm] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.enrollments.filter((row) => row.active && (!courseId || row.courseId === courseId)).map((row) => ({ ...row, student: data.userById[row.studentId], course: data.courseById[row.courseId] })).filter((row) => row.student && row.course && matches(query, row.student.name, row.student.reference, row.course.title, row.course.code)).sort((a, b) => b.enrolledAt.localeCompare(a.enrolledAt));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "Manage enrollments", description: "Add students to class rosters and review existing enrollments.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { icon: Plus, onClick: () => setEditor(true), disabled: !data.activeCourses.length, children: "Add enrollment" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Panel, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-toolbar", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SearchField, { value: query, onChange: setQuery, placeholder: "Search students or courses\u2026" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All courses" }),
            data.courses.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: course.id, children: [
              course.code,
              " \xB7 ",
              course.section
            ] }, course.id))
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "Course enrollments", rows, empty: "No enrollments found", columns: [
          { key: "student", label: "Student", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(NameCell, { user: row.student }) },
          { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: row.course }) },
          { key: "date", label: "Enrolled on", render: (row) => dateLabel(row.enrolledAt) },
          { key: "status", label: "Status", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: row.student.active && row.course.active ? "Active" : "Inactive" }) },
          {
            key: "action",
            label: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Action" }),
            className: "table-end",
            render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "plain-button danger-text", onClick: () => setConfirm(row), children: "Remove" })
          }
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "table-footer", children: [
          rows.length,
          " ",
          rows.length === 1 ? "enrollment" : "enrollments"
        ] })
      ] }),
      editor && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EnrollmentEditor,
        {
          courses: data.activeCourses,
          students: data.users.filter((row) => row.role === "student"),
          enrollments: data.enrollments,
          initialCourse: data.activeCourses.some((course) => course.id === courseId) ? courseId : void 0,
          onClose: () => setEditor(false)
        }
      ),
      confirm && /* @__PURE__ */ jsxRuntimeExports.jsx(
        ConfirmDialog,
        {
          title: "Remove enrollment?",
          description: `Remove ${confirm.student.name} from ${confirm.course.title}. Previous attendance will be kept.`,
          label: "Remove enrollment",
          onConfirm: () => courseService.removeEnrollment(user, confirm.id),
          onClose: () => setConfirm(null),
          success: "Enrollment removed."
        }
      )
    ] });
  } });
}
function AdminSystem() {
  const source = useWorkspace();
  const [range, setRange] = reactExports.useState(6);
  const [courseId, setCourseId] = reactExports.useState("");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Resource, { source, children: (data) => {
    const rows = data.sessionRows.filter((row) => !courseId || row.courseId === courseId);
    const completed = rows.filter((row) => row.endedAt);
    const overall = summarize(completed);
    const courses = data.courses.filter((row) => !courseId || row.id === courseId).map((course) => ({ ...course, ...summarize(completed.filter((row) => row.courseId === course.id)) }));
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PageIntro, { title: "System overview", description: "Review aggregate attendance and session activity across the university.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/admin", icon: ArrowRight, variant: "secondary", children: "Back to administration" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-filters", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Course", value: courseId, onChange: (event) => setCourseId(event.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All courses" }),
          data.courses.map((course) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: course.id, children: [
            course.code,
            " \xB7 ",
            course.title
          ] }, course.id))
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectField, { className: "filter", label: "Trend range", value: range, onChange: (event) => setRange(Number(event.target.value)), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 4, children: "Last 4 weeks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 6, children: "Last 6 weeks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: 8, children: "Last 8 weeks" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(MetricStrip, { items: [
        { label: "Average attendance", value: percent(overall.rate), icon: Activity, tone: "green" },
        { label: "Recorded check-ins", value: overall.present, icon: ListChecks },
        { label: "Completed sessions", value: completed.length, icon: CalendarDays, tone: "gold" },
        { label: "Open sessions", value: rows.length - completed.length, icon: CalendarDays, tone: "purple" }
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TrendPanel, { rows: completed, weeks: range }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { className: "spaced-panel", title: "Attendance by course", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DataTable, { caption: "Attendance by course", rows: courses, columns: [
        { key: "course", label: "Course", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(CourseCell, { course: row }) },
        { key: "present", label: "Check-ins" },
        { key: "total", label: "Expected" },
        { key: "attendance", label: "Attendance", render: (row) => /* @__PURE__ */ jsxRuntimeExports.jsx(Progress, { value: row.rate }) }
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Panel, { className: "spaced-panel", title: "Session activity", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SessionsTable, { rows, courses: data.courseById }) })
    ] });
  } });
}

function RequireRole({ role }) {
  const { user, ready, error } = useApp();
  const location = useLocation();
  if (!ready) return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "route-state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Loading, {}) });
  if (error) return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "route-state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Alert, { children: error }) });
  if (!user) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: `/login?role=${role}`, state: { returnTo: location.pathname + location.search, role }, replace: true });
  if (user.role !== role) return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: `/${user.role}`, replace: true });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
}
function NotFound() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "route-state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Empty, { title: "Page not found", description: "This page may have moved.", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { to: "/", children: "Back to home" }) }) });
}
function AppRoutes() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Routes, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Landing, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/login", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Login, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/forgot-password", element: /* @__PURE__ */ jsxRuntimeExports.jsx(ForgotPassword, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/faculty", element: /* @__PURE__ */ jsxRuntimeExports.jsx(RequireRole, { role: "faculty" }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { element: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { index: true, element: /* @__PURE__ */ jsxRuntimeExports.jsx(FacultyOverview, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "courses", element: /* @__PURE__ */ jsxRuntimeExports.jsx(CourseManager, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "courses/:id", element: /* @__PURE__ */ jsxRuntimeExports.jsx(CourseDetails, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "students", element: /* @__PURE__ */ jsxRuntimeExports.jsx(FacultyStudents, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "sessions/new", element: /* @__PURE__ */ jsxRuntimeExports.jsx(CreateSession, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "sessions/:id", element: /* @__PURE__ */ jsxRuntimeExports.jsx(SessionQr, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "records", element: /* @__PURE__ */ jsxRuntimeExports.jsx(FacultyRecords, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "records/:id", element: /* @__PURE__ */ jsxRuntimeExports.jsx(FacultyRecordDetail, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "analytics", element: /* @__PURE__ */ jsxRuntimeExports.jsx(FacultyAnalytics, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "profile", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/student", element: /* @__PURE__ */ jsxRuntimeExports.jsx(RequireRole, { role: "student" }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { element: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { index: true, element: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentOverview, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "courses", element: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentCourses, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "scanner", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Scanner, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "history", element: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentHistory, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "history/:id", element: /* @__PURE__ */ jsxRuntimeExports.jsx(StudentAttendanceDetails, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "profile", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "/admin", element: /* @__PURE__ */ jsxRuntimeExports.jsx(RequireRole, { role: "admin" }), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Route, { element: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, {}), children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { index: true, element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminOverview, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "students", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminUsers, { role: "student" }, "student") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "faculty", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminUsers, { role: "faculty" }, "faculty") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "accounts", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminUsers, {}, "accounts") }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "courses", element: /* @__PURE__ */ jsxRuntimeExports.jsx(CourseManager, { admin: true }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "enrollments", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminEnrollments, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "system", element: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminSystem, {}) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "profile", element: /* @__PURE__ */ jsxRuntimeExports.jsx(Profile, {}) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Route, { path: "*", element: /* @__PURE__ */ jsxRuntimeExports.jsx(NotFound, {}) })
  ] });
}

createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrowserRouter, { future: { v7_startTransition: true, v7_relativeSplatPath: true }, children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppProvider, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AppRoutes, {}) }) }) })
);
