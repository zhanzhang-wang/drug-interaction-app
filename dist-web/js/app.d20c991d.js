import{g as oe,E as z,o as se,s as le,b as g,d as I,p as b,_ as x,j as o,V as l,q as ue,H as ce,f as de,v as P,i as pe,S as fe,w as me,x as he,e as ve,y as ge,X as be,z as xe,A as we,B as ye,D as m,F as c,G as Ee,J as X,K as G,r as F,M as _e,N as Ce,O as je,P as Te,Q as Be,U as Se,W as q,Y as v}from"./vendors.fff9d544.js";import{c as N,P as Fe,B as C,C as ke,a as Ne,b as k,d as Ae,e as Pe,t as V,T as De}from"./common.fcd5ac82.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const t of i)if(t.type==="childList")for(const a of t.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function r(i){const t={};return i.integrity&&(t.integrity=i.integrity),i.referrerPolicy&&(t.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?t.credentials="include":i.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(i){if(i.ep)return;i.ep=!0;const t=r(i);fetch(i.href,t)}})();var Oe=`
/* H5 端隐藏 TabBar 空图标（只隐藏没有 src 的图标） */
.weui-tabbar__icon:not([src]),
.weui-tabbar__icon[src=''] {
  display: none !important;
}

.weui-tabbar__item:has(.weui-tabbar__icon:not([src])) .weui-tabbar__label,
.weui-tabbar__item:has(.weui-tabbar__icon[src='']) .weui-tabbar__label {
  margin-top: 0 !important;
}

/* Vite 错误覆盖层无法选择文本的问题 */
vite-error-overlay {
  /* stylelint-disable-next-line property-no-vendor-prefix */
  -webkit-user-select: text !important;
}

vite-error-overlay::part(window) {
  max-width: 90vw;
  padding: 10px;
}

.taro_page {
  overflow: auto;
}

::-webkit-scrollbar {
  width: 4px;
  height: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 0, 0, 0.3);
}

/* H5 导航栏页面自动添加顶部间距 */
body.h5-navbar-visible .taro_page {
  padding-top: 44px;
}

body.h5-navbar-visible .toaster[data-position^="top"] {
  top: 44px !important;
}

/* Sheet 组件在 H5 导航栏下的位置修正 */
body.h5-navbar-visible .sheet-content:not([data-side="bottom"]) {
    top: 44px !important;
}

/*
 * H5 端 rem 适配：与小程序 rpx 缩放一致
 * 375px 屏幕：1rem = 16px，小程序 32rpx = 16px
 */
html {
    font-size: 4vw !important;
}

/* H5 端组件默认样式修复 */
taro-view-core {
    display: block;
}

taro-text-core {
    display: inline;
}

taro-input-core {
    display: block;
    width: 100%;
}

taro-input-core input {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
}

taro-input-core.taro-otp-hidden-input input {
    color: transparent;
    caret-color: transparent;
    -webkit-text-fill-color: transparent;
}

/* 全局按钮样式重置 */
taro-button-core,
button {
    margin: 0 !important;
    padding: 0 !important;
    line-height: inherit;
    display: flex;
    align-items: center;
    justify-content: center;
}

taro-button-core::after,
button::after {
    border: none;
}

taro-textarea-core > textarea,
.taro-textarea,
textarea.taro-textarea {
    resize: none !important;
}
`,He=`
/* PC 宽屏适配 - 基础布局 */
@media (min-width: 769px) {
  html {
    font-size: 15px !important;
  }

  body {
    background-color: #f3f4f6 !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    min-height: 100vh !important;
  }
}
`,Re=`
/* PC 宽屏适配 - 手机框样式（有 TabBar 页面） */
@media (min-width: 769px) {
  .taro-tabbar__container {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    transform: translateX(0) !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
  }

  .taro-tabbar__panel {
    height: 100% !important;
    overflow: auto !important;
  }
}

/* PC 宽屏适配 - Toast 定位到手机框范围内 */
@media (min-width: 769px) {
  body .toaster {
    left: 50% !important;
    right: auto !important;
    width: 375px !important;
    max-width: 375px !important;
    transform: translateX(-50%) !important;
    box-sizing: border-box !important;
  }
}

/* PC 宽屏适配 - 手机框样式（无 TabBar 页面，通过 JS 添加 no-tabbar 类） */
@media (min-width: 769px) {
  body.no-tabbar #app {
    width: 375px !important;
    max-width: 375px !important;
    height: calc(100vh - 40px) !important;
    max-height: 900px !important;
    background-color: #fff !important;
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1) !important;
    border-radius: 20px !important;
    overflow: hidden !important;
    position: relative !important;
    transform: translateX(0) !important;
  }

  body.no-tabbar #app .taro_router {
    height: 100% !important;
    overflow: auto !important;
  }
}
`;function Le(){var s=document.createElement("style");s.innerHTML=Oe+He+Re,document.head.appendChild(s)}function ze(){var s=function(){var n=!!document.querySelector(".taro-tabbar__container");document.body.classList.toggle("no-tabbar",!n)};s();var e=new MutationObserver(s);e.observe(document.body,{childList:!0,subtree:!0})}function Ie(){Le(),ze()}function Ve(){var s=oe();if(s===z.WEAPP||s===z.TT)try{var e=se(),r=e.miniProgram.envVersion;console.log("[Debug] envVersion:",r),r!=="release"&&le({enableDebug:!0})}catch(n){console.error("[Debug] 开启调试模式失败:",n)}}var Me={visible:!1,title:"",bgColor:"#ffffff",textStyle:"black",navStyle:"default",transparent:"none",leftIcon:"none"},We=function(){var e,r=P();return(r==null||(e=r.config)===null||e===void 0?void 0:e.window)||{}},Ue=function(){var e,r,n=(e=P())===null||e===void 0||(e=e.config)===null||e===void 0?void 0:e.tabBar;return new Set((n==null||(r=n.list)===null||r===void 0?void 0:r.map(function(i){return i.pagePath}))||[])},M=function(){var e,r=P();return(r==null||(e=r.config)===null||e===void 0||(e=e.pages)===null||e===void 0?void 0:e[0])||"pages/index/index"},j=function(e){return e.replace(/^\//,"")},Ye=function(e,r,n,i){if(!e)return"none";var t=j(e),a=j(i),h=t===a,u=r.has(t)||r.has("/".concat(t)),p=n>1;return u||h?"none":p?"back":"home"},$e=function(){var e=g.useState(Me),r=I(e,2),n=r[0],i=r[1],t=g.useState(0),a=I(t,2),h=a[0],u=a[1],p=g.useCallback(function(){var d=b.getCurrentPages();if(d.length===0){i(function(ie){return x(x({},ie),{},{visible:!1})});return}var f=d[d.length-1],H=(f==null?void 0:f.route)||"";if(H){var w=(f==null?void 0:f.config)||{},y=We(),E=Ue(),ne=M(),_=j(H),R=j(ne),te=_===R,ae=E.has(_)||E.has("/".concat(_)),L=E.size<=1&&d.length<=1&&(te||ae);i({visible:!L,title:document.title||w.navigationBarTitleText||y.navigationBarTitleText||"",bgColor:w.navigationBarBackgroundColor||y.navigationBarBackgroundColor||"#ffffff",textStyle:w.navigationBarTextStyle||y.navigationBarTextStyle||"black",navStyle:w.navigationStyle||y.navigationStyle||"default",transparent:w.transparentTitle||y.transparentTitle||"none",leftIcon:L?"none":Ye(_,E,d.length,R)})}},[]);b.useDidShow(function(){p()}),b.usePageScroll(function(d){var f=d.scrollTop;n.transparent==="auto"&&u(Math.min(f/100,1))}),g.useEffect(function(){var d=null,f=new MutationObserver(function(){d&&clearTimeout(d),d=setTimeout(function(){p()},50)});return f.observe(document.head,{subtree:!0,childList:!0,characterData:!0}),p(),function(){f.disconnect(),d&&clearTimeout(d)}},[p]);var S=n.visible&&n.navStyle!=="custom";if(g.useEffect(function(){S?document.body.classList.add("h5-navbar-visible"):document.body.classList.remove("h5-navbar-visible")},[S]),!S)return o.jsx(o.Fragment,{});var O=n.textStyle==="white"?"#fff":"#333",Q=n.textStyle==="white"?"text-white":"text-gray-800",Z=function(){return n.transparent==="always"?{backgroundColor:"transparent"}:n.transparent==="auto"?{backgroundColor:n.bgColor,opacity:h}:{backgroundColor:n.bgColor}},ee=function(){return b.navigateBack()},re=function(){var f=M();b.reLaunch({url:"/".concat(f)})};return o.jsxs(o.Fragment,{children:[o.jsxs(l,{className:"fixed top-0 left-0 right-0 h-11 flex items-center justify-center z-1000",style:Z(),children:[n.leftIcon==="back"&&o.jsx(l,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:ee,children:o.jsx(ue,{size:24,color:O})}),n.leftIcon==="home"&&o.jsx(l,{className:"absolute left-2 top-1/2 -translate-y-1/2 p-1 flex items-center justify-center",onClick:re,children:o.jsx(ce,{size:22,color:O})}),o.jsx(de,{className:"text-base font-medium max-w-3/5 truncate ".concat(Q),children:n.title})]}),o.jsx(l,{className:"h-11 shrink-0"})]})},Xe=function(e){var r=e.children;return o.jsxs(o.Fragment,{children:[o.jsx($e,{}),r]})},Ge=["className","children","orientation"],J=g.forwardRef(function(s,e){var r=s.className,n=s.children,i=s.orientation,t=i===void 0?"vertical":i,a=pe(s,Ge),h=t==="horizontal"||t==="both",u=t==="vertical"||t==="both";return o.jsx(fe,x(x({ref:e,className:N("relative",r),scrollY:u,scrollX:h,style:{overflowX:h?"auto":"hidden",overflowY:u?"auto":"hidden"}},a),{},{children:n}))});J.displayName="ScrollArea";var qe={error:null,report:"",source:"",visible:!1,open:!1,timestamp:""},W="hsl(360, 100%, 45%)",U=!1,T=qe,A=new Set,Je=function(){A.forEach(function(e){return e()})},Ke=function(e){return A.add(e),function(){return A.delete(e)}},Y=function(){return T},K=function(e){T=e,Je()},Qe=function(){var s=m(c().m(function e(r){var n,i,t,a,h;return c().w(function(u){for(;;)switch(u.p=u.n){case 0:if(typeof window!="undefined"){u.n=1;break}return u.a(2,!1);case 1:if(u.p=1,!((n=navigator.clipboard)!==null&&n!==void 0&&n.writeText)){u.n=3;break}return u.n=2,navigator.clipboard.writeText(r);case 2:return u.a(2,!0);case 3:u.n=5;break;case 4:u.p=4,a=u.v,console.warn("[H5ErrorBoundary] Clipboard API copy failed:",a);case 5:return u.p=5,i=document.createElement("textarea"),i.value=r,i.setAttribute("readonly","true"),i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select(),t=document.execCommand("copy"),document.body.removeChild(i),u.a(2,t);case 6:return u.p=6,h=u.v,console.warn("[H5ErrorBoundary] Fallback copy failed:",h),u.a(2,!1)}},e,null,[[5,6],[1,4]])}));return function(r){return s.apply(this,arguments)}}(),Ze=function(e){if(e instanceof Error)return e;if(typeof e=="string")return new Error(e);try{return new Error(JSON.stringify(e))}catch(r){return new Error(String(e))}},er=function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=["[H5 Runtime Error]","Time: ".concat(new Date().toISOString()),r.source?"Source: ".concat(r.source):"","Name: ".concat(e.name),"Message: ".concat(e.message),e.stack?`Stack:
`.concat(e.stack):"",r.componentStack?`Component Stack:
`.concat(r.componentStack):"",typeof navigator!="undefined"?"User Agent: ".concat(navigator.userAgent):""].filter(Boolean);return n.join(`

`)},$=function(e){T.visible&&K(x(x({},T),{},{open:e}))},D=function(e){var r=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};if(typeof window!="undefined"){var n=Ze(e),i=er(n,r),t=new Date().toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",second:"2-digit"});K({error:n,report:i,source:r.source||"runtime",timestamp:t,visible:!0,open:!1}),console.error("[H5ErrorOverlay] Showing error overlay:",n,r)}},rr=function(e){var r=e.error||new Error(e.message||"Unknown H5 runtime error");D(r,{source:"window.error"})},nr=function(e){D(e.reason,{source:"window.unhandledrejection"})},tr=function(){typeof window=="undefined"||U||(U=!0,window.addEventListener("error",rr),window.addEventListener("unhandledrejection",nr))},ar=function(){var e,r,n=g.useSyncExternalStore(Ke,Y,Y);if(!n.visible)return null;var i=((e=n.error)===null||e===void 0?void 0:e.name)||"Error";return o.jsx(Fe,{children:o.jsxs(l,{className:"pointer-events-none fixed inset-0 z-[2147483646]",children:[o.jsx(l,{className:"pointer-events-auto fixed bottom-5 left-5",children:o.jsx(C,{variant:"outline",size:"icon",className:N("h-11 w-11 rounded-full shadow-md transition-transform"),style:{backgroundColor:"hsl(359, 100%, 97%)",borderColor:"hsl(359, 100%, 94%)",color:W},onClick:function(){return $(!n.open)},children:o.jsx(ve,{size:22,color:W})})}),n.open&&o.jsx(l,{className:"pointer-events-none fixed inset-0 bg-white bg-opacity-15 supports-[backdrop-filter]:backdrop-blur-md",children:o.jsx(l,{className:"absolute inset-0 flex items-center justify-center px-4 py-4",children:o.jsx(l,{className:"w-full max-w-md",style:{width:"min(calc(100vw - 32px), var(--h5-phone-width, 390px))",height:"min(calc(100vh - 32px), 900px)"},children:o.jsx(ke,{className:N("pointer-events-auto h-full rounded-2xl border border-border bg-background text-foreground shadow-2xl"),children:o.jsxs(l,{className:"relative flex h-full flex-col",children:[o.jsxs(Ne,{className:"gap-2 p-4 pb-2",children:[o.jsxs(l,{className:"flex items-start justify-between gap-3",children:[o.jsxs(l,{className:"flex flex-wrap items-center gap-2",children:[o.jsx(k,{variant:"destructive",className:"border-none bg-red-500 px-3 py-1 text-xs font-medium text-white",children:"Runtime Error"}),o.jsx(k,{variant:"outline",className:"px-3 py-1 text-xs",children:n.source})]}),o.jsxs(l,{className:"flex shrink-0 items-center gap-1",children:[o.jsx(C,{variant:"ghost",size:"icon",className:"h-8 w-8 rounded-full",onClick:function(){return window.location.reload()},children:o.jsx(ge,{size:15,color:"inherit"})}),o.jsx(C,{variant:"ghost",size:"icon",className:"h-8 w-8 rounded-full",onClick:function(){return $(!1)},children:o.jsx(be,{size:17,color:"inherit"})})]})]}),o.jsxs(l,{className:"flex items-center justify-between gap-3",children:[o.jsx(Ae,{className:"text-left text-lg",children:i}),o.jsxs(C,{variant:"outline",size:"sm",className:"shrink-0 rounded-lg",onClick:function(){var t=m(c().m(function h(){var u;return c().w(function(p){for(;;)switch(p.n){case 0:return p.n=1,Qe(n.report);case 1:if(u=p.v,!u){p.n=2;break}return V.success("已复制错误信息",{description:"可发送给 Agent 进行自动修复",position:"top-center"}),p.a(2);case 2:V.warning("复制失败",{description:"请直接选中文本后手动复制。",position:"top-center"});case 3:return p.a(2)}},h)}));function a(){return t.apply(this,arguments)}return a}(),children:[o.jsx(xe,{size:15,color:"inherit"}),o.jsx(l,{children:"复制错误"})]})]})]}),o.jsx(Pe,{className:"min-h-0 flex-1 overflow-hidden px-4 pb-4 pt-2",children:o.jsxs(l,{className:"flex h-full min-h-0 flex-col gap-2",children:[o.jsxs(l,{className:"flex flex-wrap items-center gap-x-4 gap-y-2 rounded-lg border border-border px-3 py-2 text-sm",children:[o.jsxs(l,{className:"flex items-center gap-2",children:[o.jsx(l,{className:"text-muted-foreground",children:"Error"}),o.jsx(l,{className:"font-medium text-foreground",children:((r=n.error)===null||r===void 0?void 0:r.name)||"Error"})]}),o.jsx(l,{className:"h-4 w-px bg-border"}),o.jsxs(l,{className:"flex items-center gap-2",children:[o.jsx(l,{className:"text-muted-foreground",children:"Source"}),o.jsx(l,{className:"font-medium text-foreground",children:n.source})]})]}),o.jsxs(l,{className:"min-h-0 flex flex-1 flex-col overflow-hidden rounded-xl border border-border bg-black text-white",children:[o.jsxs(l,{className:"flex items-center justify-between border-b border-white border-opacity-10 px-3 py-3",children:[o.jsx(l,{className:"text-xs font-medium uppercase tracking-wide text-zinc-400",children:"Full Report"}),o.jsx(k,{variant:"outline",className:"border-zinc-700 bg-transparent px-2 py-1 text-xs text-zinc-400",children:n.timestamp})]}),o.jsx(J,{className:"min-h-0 flex-1 w-full",orientation:"both",children:o.jsx(l,{className:"inline-block min-w-full whitespace-pre px-3 py-3 pb-8 font-mono text-xs leading-6 text-zinc-200",children:n.report})})]})]})})]})})})})})]})})},ir=function(s){function e(){var r;we(this,e);for(var n=arguments.length,i=new Array(n),t=0;t<n;t++)i[t]=arguments[t];return r=ye(this,e,[].concat(i)),r.state={error:null},r}return me(e,s),he(e,[{key:"componentDidUpdate",value:function(n){this.state.error&&n.children!==this.props.children&&this.setState({error:null})}},{key:"componentDidCatch",value:function(n,i){D(n,{source:"React Error Boundary",componentStack:i.componentStack||""})}},{key:"render",value:function(){return o.jsxs(o.Fragment,{children:[o.jsx(ar,{}),this.state.error?null:this.props.children]})}}],[{key:"getDerivedStateFromError",value:function(n){return{error:n}}}])}(g.Component),or=function(e){var r=e.children;return o.jsx(ir,{children:r})},sr=function(e){var r=e.children;return tr(),b.useLaunch(function(){Ve(),Ie()}),o.jsx(or,{children:o.jsx(Xe,{children:r})})},lr=function(e){var r=e.children;return o.jsxs(Ee,{defaultColor:"#000",defaultSize:24,children:[o.jsx(sr,{children:r}),o.jsx(De,{})]})},B=X.__taroAppConfig={router:{mode:"hash"},pages:["pages/index/index","pages/search-result/index","pages/drug-detail/index","pages/profile/index","pages/my-collections/index","pages/query-history/index","pages/feedback/index","pages/about/index","pages/calculator/index","pages/articles/index","pages/article-detail/index"],window:{backgroundTextStyle:"light",navigationBarBackgroundColor:"#fff",navigationBarTitleText:"WeChat",navigationBarTextStyle:"black"}};B.routes=[Object.assign({path:"pages/index/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.36cf10ca.js"),["./index.36cf10ca.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.5bb7ef23.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"首页",navigationBarBackgroundColor:"#1677ff",navigationBarTextStyle:"white"}),Object.assign({path:"pages/search-result/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.8157cdcf.js"),["./index.8157cdcf.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.987c88ef.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"搜索结果",navigationBarBackgroundColor:"#1677ff",navigationBarTextStyle:"white"}),Object.assign({path:"pages/drug-detail/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.d9a1225c.js"),["./index.d9a1225c.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.c0471dbe.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"药物详情",navigationBarBackgroundColor:"#1677ff",navigationBarTextStyle:"white"}),Object.assign({path:"pages/profile/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.bac59cf9.js"),["./index.bac59cf9.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.90cdbbe0.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"个人中心"}),Object.assign({path:"pages/my-collections/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.548c763d.js"),["./index.548c763d.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.b3274d6a.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"我的收藏"}),Object.assign({path:"pages/query-history/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.28db46ef.js"),["./index.28db46ef.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.f2242b5b.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"查询历史"}),Object.assign({path:"pages/feedback/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.7d005048.js"),["./index.7d005048.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.c1e78cfd.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"意见反馈"}),Object.assign({path:"pages/about/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.89eb7b2f.js"),["./index.89eb7b2f.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.af8910ff.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"关于我们"}),Object.assign({path:"pages/calculator/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.7297e702.js"),["./index.7297e702.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.cb52fa14.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"相互作用计算器"}),Object.assign({path:"pages/articles/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.025be064.js"),["./index.025be064.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.7a7b0837.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"科普中心"}),Object.assign({path:"pages/article-detail/index",load:function(){var s=m(c().m(function r(n,i){var t;return c().w(function(a){for(;;)switch(a.n){case 0:return a.n=1,v(()=>import("./index.db637947.js"),["./index.db637947.js","./vendors.fff9d544.js","../css/vendors.8886af03.css","./common.fcd5ac82.js","../css/index.e4e04b7f.css"],import.meta.url);case 1:return t=a.v,a.a(2,[t,n,i])}},r)}));function e(r,n){return s.apply(this,arguments)}return e}()},{navigationBarTitleText:"文章详情"})];Object.assign(G,{findDOMNode:F.findDOMNode,render:F.render,unstable_batchedUpdates:F.unstable_batchedUpdates});_e();var ur=Ce(lr,q,G,B),cr=je({window:X});Te(B);Be(cr,ur,B,q);Se({designWidth:750,deviceRatio:{375:2,640:1.17,750:1,828:.905},baseFontSize:20,unitPrecision:void 0,targetUnit:void 0});
