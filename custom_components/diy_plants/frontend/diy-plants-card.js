/*! For license information please see diy-plants-card.js.LICENSE.txt */
(()=>{"use strict";const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),s=new WeakMap;class r{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const i=this.t;if(e&&void 0===t){const e=void 0!==i&&1===i.length;e&&(t=s.get(i)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&s.set(i,t))}return t}toString(){return this.cssText}}const o=(i,s)=>{if(e)i.adoptedStyleSheets=s.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of s){const s=document.createElement("style"),r=t.litNonce;void 0!==r&&s.setAttribute("nonce",r),s.textContent=e.cssText,i.appendChild(s)}},n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:l,getOwnPropertyDescriptor:c,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:u}=Object,m=globalThis,p=m.trustedTypes,g=p?p.emptyScript:"",f=m.reactiveElementPolyfillSupport,v=(t,e)=>t,b={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch(t){i=null}}return i}},y=(t,e)=>!a(t,e),$={attribute:!0,type:String,converter:b,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),m.litPropertyMetadata??=new WeakMap;class _ extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),s=this.getPropertyDescriptor(t,i,e);void 0!==s&&l(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){const{get:s,set:r}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:s,set(e){const o=s?.call(this);r?.call(this,e),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(v("elementProperties")))return;const t=u(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(v("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(v("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const i of e)this.createProperty(i,t[i])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,i]of e)this.elementProperties.set(t,i)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const i=this._$Eu(t,e);void 0!==i&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const t of i)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const i=e.attribute;return!1===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){const i=this.constructor.elementProperties.get(t),s=this.constructor._$Eu(t,i);if(void 0!==s&&!0===i.reflect){const r=(void 0!==i.converter?.toAttribute?i.converter:b).toAttribute(e,i.type);this._$Em=t,null==r?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(t,e){const i=this.constructor,s=i._$Eh.get(t);if(void 0!==s&&this._$Em!==s){const t=i.getPropertyOptions(s),r="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:b;this._$Em=s;const o=r.fromAttribute(e,t.type);this[s]=o??this._$Ej?.get(s)??o,this._$Em=null}}requestUpdate(t,e,i,s=!1,r){if(void 0!==t){const o=this.constructor;if(!1===s&&(r=this[t]),i??=o.getPropertyOptions(t),!((i.hasChanged??y)(r,e)||i.useDefault&&i.reflect&&r===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,i))))return;this.C(t,e,i)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:s,wrapped:r},o){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==r||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),!0===s&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,i]of t){const{wrapped:t}=i,s=this[e];!0!==t||this._$AL.has(e)||void 0===s||this.C(e,void 0,i,s)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}}_.elementStyles=[],_.shadowRootOptions={mode:"open"},_[v("elementProperties")]=new Map,_[v("finalized")]=new Map,f?.({ReactiveElement:_}),(m.reactiveElementVersions??=[]).push("2.1.2");const x=globalThis,w=t=>t,A=x.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,E="$lit$",M=`lit$${Math.random().toFixed(9).slice(2)}$`,k="?"+M,C=`<${k}>`,P=document,T=()=>P.createComment(""),U=t=>null===t||"object"!=typeof t&&"function"!=typeof t,N=Array.isArray,z="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,R=/>/g,L=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),D=/'/g,I=/"/g,j=/^(?:script|style|textarea|title)$/i,B=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),F=B(1),W=(B(2),B(3),Symbol.for("lit-noChange")),q=Symbol.for("lit-nothing"),V=new WeakMap,Y=P.createTreeWalker(P,129);function J(t,e){if(!N(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const K=(t,e)=>{const i=t.length-1,s=[];let r,o=2===e?"<svg>":3===e?"<math>":"",n=O;for(let e=0;e<i;e++){const i=t[e];let a,l,c=-1,d=0;for(;d<i.length&&(n.lastIndex=d,l=n.exec(i),null!==l);)d=n.lastIndex,n===O?"!--"===l[1]?n=H:void 0!==l[1]?n=R:void 0!==l[2]?(j.test(l[2])&&(r=RegExp("</"+l[2],"g")),n=L):void 0!==l[3]&&(n=L):n===L?">"===l[0]?(n=r??O,c=-1):void 0===l[1]?c=-2:(c=n.lastIndex-l[2].length,a=l[1],n=void 0===l[3]?L:'"'===l[3]?I:D):n===I||n===D?n=L:n===H||n===R?n=O:(n=L,r=void 0);const h=n===L&&t[e+1].startsWith("/>")?" ":"";o+=n===O?i+C:c>=0?(s.push(a),i.slice(0,c)+E+i.slice(c)+M+h):i+M+(-2===c?e:h)}return[J(t,o+(t[i]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),s]};class Z{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let r=0,o=0;const n=t.length-1,a=this.parts,[l,c]=K(t,e);if(this.el=Z.createElement(l,i),Y.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(s=Y.nextNode())&&a.length<n;){if(1===s.nodeType){if(s.hasAttributes())for(const t of s.getAttributeNames())if(t.endsWith(E)){const e=c[o++],i=s.getAttribute(t).split(M),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:r,name:n[2],strings:i,ctor:"."===n[1]?et:"?"===n[1]?it:"@"===n[1]?st:tt}),s.removeAttribute(t)}else t.startsWith(M)&&(a.push({type:6,index:r}),s.removeAttribute(t));if(j.test(s.tagName)){const t=s.textContent.split(M),e=t.length-1;if(e>0){s.textContent=A?A.emptyScript:"";for(let i=0;i<e;i++)s.append(t[i],T()),Y.nextNode(),a.push({type:2,index:++r});s.append(t[e],T())}}}else if(8===s.nodeType)if(s.data===k)a.push({type:2,index:r});else{let t=-1;for(;-1!==(t=s.data.indexOf(M,t+1));)a.push({type:7,index:r}),t+=M.length-1}r++}}static createElement(t,e){const i=P.createElement("template");return i.innerHTML=t,i}}function G(t,e,i=t,s){if(e===W)return e;let r=void 0!==s?i._$Co?.[s]:i._$Cl;const o=U(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),void 0===o?r=void 0:(r=new o(t),r._$AT(t,i,s)),void 0!==s?(i._$Co??=[])[s]=r:i._$Cl=r),void 0!==r&&(e=G(t,r._$AS(t,e.values),r,s)),e}class Q{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??P).importNode(e,!0);Y.currentNode=s;let r=Y.nextNode(),o=0,n=0,a=i[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(r,r.nextSibling,this,t):1===a.type?e=new a.ctor(r,a.name,a.strings,this,t):6===a.type&&(e=new rt(r,this,t)),this._$AV.push(e),a=i[++n]}o!==a?.index&&(r=Y.nextNode(),o++)}return Y.currentNode=P,s}p(t){let e=0;for(const i of this._$AV)void 0!==i&&(void 0!==i.strings?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,s){this.type=2,this._$AH=q,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=G(this,t,e),U(t)?t===q||null==t||""===t?(this._$AH!==q&&this._$AR(),this._$AH=q):t!==this._$AH&&t!==W&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>N(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==q&&U(this._$AH)?this._$AA.nextSibling.data=t:this.T(P.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:i}=t,s="number"==typeof i?this._$AC(t):(void 0===i.el&&(i.el=Z.createElement(J(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.p(e);else{const t=new Q(s,this),i=t.u(this.options);t.p(e),this.T(i),this._$AH=t}}_$AC(t){let e=V.get(t.strings);return void 0===e&&V.set(t.strings,e=new Z(t)),e}k(t){N(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,s=0;for(const r of t)s===e.length?e.push(i=new X(this.O(T()),this.O(T()),this,this.options)):i=e[s],i._$AI(r),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,r){this.type=1,this._$AH=q,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=r,i.length>2||""!==i[0]||""!==i[1]?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=q}_$AI(t,e=this,i,s){const r=this.strings;let o=!1;if(void 0===r)t=G(this,t,e,0),o=!U(t)||t!==this._$AH&&t!==W,o&&(this._$AH=t);else{const s=t;let n,a;for(t=r[0],n=0;n<r.length-1;n++)a=G(this,s[i+n],e,n),a===W&&(a=this._$AH[n]),o||=!U(a)||a!==this._$AH[n],a===q?t=q:t!==q&&(t+=(a??"")+r[n+1]),this._$AH[n]=a}o&&!s&&this.j(t)}j(t){t===q?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===q?void 0:t}}class it extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==q)}}class st extends tt{constructor(t,e,i,s,r){super(t,e,i,s,r),this.type=5}_$AI(t,e=this){if((t=G(this,t,e,0)??q)===W)return;const i=this._$AH,s=t===q&&i!==q||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==q&&(i===q||s);s&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){G(this,t)}}const ot=x.litHtmlPolyfillSupport;ot?.(Z,X),(x.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class at extends _{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,i)=>{const s=i?.renderBefore??e;let r=s._$litPart$;if(void 0===r){const t=i?.renderBefore??null;s._$litPart$=r=new X(e.insertBefore(T(),t),t,void 0,i??{})}return r._$AI(t),r})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return W}}at._$litElement$=!0,at.finalized=!0,nt.litElementHydrateSupport?.({LitElement:at});const lt=nt.litElementPolyfillSupport;lt?.({LitElement:at}),(nt.litElementVersions??=[]).push("4.2.2");const ct={attribute:!0,type:String,converter:b,reflect:!1,hasChanged:y},dt=(t=ct,e,i)=>{const{kind:s,metadata:r}=i;let o=globalThis.litPropertyMetadata.get(r);if(void 0===o&&globalThis.litPropertyMetadata.set(r,o=new Map),"setter"===s&&((t=Object.create(t)).wrapped=!0),o.set(i.name,t),"accessor"===s){const{name:s}=i;return{set(i){const r=e.get.call(this);e.set.call(this,i),this.requestUpdate(s,r,t,!0,i)},init(e){return void 0!==e&&this.C(s,void 0,t,e),e}}}if("setter"===s){const{name:s}=i;return function(i){const r=this[s];e.call(this,i),this.requestUpdate(s,r,t,!0,i)}}throw Error("Unsupported decorator location: "+s)};function ht(t){return(e,i)=>"object"==typeof i?dt(t,e,i):((t,e,i)=>{const s=e.hasOwnProperty(i);return e.constructor.createProperty(i,t),s?Object.getOwnPropertyDescriptor(e,i):void 0})(t,e,i)}var ut,mt;!function(t){t.language="language",t.system="system",t.comma_decimal="comma_decimal",t.decimal_comma="decimal_comma",t.space_comma="space_comma",t.none="none"}(ut||(ut={})),function(t){t.language="language",t.system="system",t.am_pm="12",t.twenty_four="24"}(mt||(mt={})),new Set(["fan","input_boolean","light","switch","group","automation"]);new Set(["call-service","divider","section","weblink","cast","select"]);const pt=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,i,s)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+t[s+1],t[0]);return new r(s,t,i)})`
  :host {
    display: block;
  }

  ha-card {
    overflow: hidden;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 10%, transparent);
    background: linear-gradient(145deg, color-mix(in srgb, #6c9a72 8%, var(--card-background-color)), var(--card-background-color));
  }

  .header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    min-height: 76px;
    padding: 14px 16px;
    border-bottom: 1px solid color-mix(in srgb, var(--primary-text-color) 9%, transparent);
    background: linear-gradient(100deg, color-mix(in srgb, #6c9a72 14%, transparent), transparent 58%);
    cursor: pointer;
  }

  .header-icon {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    color: #47734e;
    background: color-mix(in srgb, #6c9a72 20%, var(--card-background-color));
    box-shadow: inset 0 0 0 1px color-mix(in srgb, #6c9a72 28%, transparent);
  }

  .plant-image {
    flex: 0 0 50px;
    width: 50px;
    height: 50px;
    border: 3px solid color-mix(in srgb, var(--primary-color) 34%, var(--card-background-color));
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
  }

  .heading {
    min-width: 0;
    flex: 1 1 160px;
  }

  ha-card.text-size-small { --card-text-scale: 0.92; }
  ha-card.text-size-medium { --card-text-scale: 1; }
  ha-card.text-size-large { --card-text-scale: 1.12; }

  .name {
    overflow: hidden;
    color: var(--primary-text-color);
    font-size: calc(1.16rem * var(--card-text-scale, 1));
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .subtitle {
    margin-top: 3px;
    color: var(--secondary-text-color);
    font-size: calc(0.86rem * var(--card-text-scale, 1));
    overflow-wrap: anywhere;
    word-break: break-word;
  }

  .health {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    gap: 5px;
    padding: 5px 8px;
    border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
    border-radius: 999px;
    background: color-mix(in srgb, currentColor 8%, transparent);
    color: var(--secondary-text-color);
    font-size: calc(0.88rem * var(--card-text-scale, 1));
  }

  .health.good { color: var(--success-color, #43a047); }
  .health.bad { color: var(--error-color, #db4437); }
  .health.unavailable { color: var(--disabled-text-color); }

  .measurements {
    display: grid;
    grid-template-columns: repeat(var(--bars-per-row), minmax(0, 1fr));
    gap: 2px;
    padding: 8px;
  }

  .measurement {
    min-width: 0;
    margin: 3px;
    padding: 11px 10px 9px;
    border: 1px solid color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    border-radius: 8px;
    background: color-mix(in srgb, var(--card-background-color) 86%, var(--primary-background-color));
  }

  .measurement.clickable {
    cursor: pointer;
  }

  .measurement.clickable:hover,
  .measurement.clickable:focus-visible {
    border-color: color-mix(in srgb, var(--primary-color) 45%, transparent);
    outline: none;
  }

  .measurement-heading,
  .value-line {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  .measurement-heading {
    color: var(--secondary-text-color);
    font-size: calc(0.9rem * var(--card-text-scale, 1));
  }

  .measurement-heading ha-icon {
    color: #5f9168;
    --mdc-icon-size: 19px;
  }

  .measurement-heading span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .value-line {
    justify-content: space-between;
    margin-top: 8px;
  }

  .value {
    color: var(--primary-text-color);
    font-size: calc(1.1rem * var(--card-text-scale, 1));
    font-weight: 600;
  }

  .unit {
    color: var(--secondary-text-color);
    font-size: calc(0.84rem * var(--card-text-scale, 1));
    font-weight: 400;
  }

  .value-line > ha-icon {
    --mdc-icon-size: 18px;
  }

  .value-line > ha-icon.good { color: var(--success-color, #43a047); }
  .value-line > ha-icon.bad { color: var(--error-color, #db4437); }
  .value-line > ha-icon.unavailable { color: var(--disabled-text-color); }

  .meter {
    height: 7px;
    margin-top: 8px;
    overflow: hidden;
    border-radius: 3px;
    background: color-mix(in srgb, var(--divider-color) 72%, transparent);
  }

  .meter-fill {
    height: 100%;
    border-radius: inherit;
    transition: width 220ms ease;
  }

  .meter-fill.good { background: var(--success-color, #43a047); }
  .meter-fill.bad { background: var(--error-color, #db4437); }
  .meter-fill.unavailable { background: var(--disabled-text-color); }

  .range {
    display: flex;
    justify-content: space-between;
    margin-top: 5px;
    color: var(--secondary-text-color);
    font-size: calc(0.76rem * var(--card-text-scale, 1));
    opacity: 0.82;
  }

  .range b {
    margin-right: 2px;
    color: var(--primary-text-color);
    font-weight: 500;
  }

  .warning {
    padding: 16px;
    color: var(--secondary-text-color);
  }

  .tooltip {
    position: fixed;
    inset: auto;
    z-index: 10;
    box-sizing: border-box;
    width: max-content;
    max-width: min(320px, calc(100vw - 16px));
    margin: 0;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, #6c9a72 35%, var(--divider-color, transparent));
    border-radius: 10px;
    background: var(--card-background-color, #fff);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
    color: var(--primary-text-color);
    font-size: 0.84rem;
    line-height: 1.4;
    pointer-events: none;
    animation: tooltip-in 140ms ease 200ms backwards;
  }

  @keyframes tooltip-in {
    from { opacity: 0; }
  }

  .tooltip-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-weight: 600;
  }

  .tooltip-title ha-icon {
    color: #5f9168;
    --mdc-icon-size: 18px;
  }

  .tooltip-status {
    margin-left: auto;
    padding: 1px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, currentColor 12%, transparent);
    color: var(--secondary-text-color);
    font-size: 0.76rem;
  }

  .tooltip-status.good { color: var(--success-color, #43a047); }
  .tooltip-status.bad { color: var(--error-color, #db4437); }

  .tooltip-name { margin-top: 6px; }

  .tooltip-entity,
  .tooltip-changed {
    color: var(--secondary-text-color);
    font-size: 0.76rem;
    overflow-wrap: anywhere;
  }

  .tooltip-entity { font-family: var(--code-font-family, monospace); }
  .tooltip-changed { margin-top: 4px; }

  @media (max-width: 420px) {
    .measurements { grid-template-columns: 1fr; }
  }

  @media (max-width: 600px) {
    ha-card.text-size-small { --card-text-scale: 0.86; }
    ha-card.text-size-medium { --card-text-scale: 0.92; }
    ha-card.text-size-large { --card-text-scale: 1.02; }

    .header {
      gap: 9px;
      padding: 12px;
    }

    .heading {
      flex-basis: 100%;
    }

    .name {
      white-space: normal;
      overflow-wrap: anywhere;
    }

    .measurement {
      margin: 2px;
      padding: 9px 8px 8px;
    }

    .measurements {
      gap: 1px;
      padding: 6px;
    }
  }
`,gt=["moisture","conductivity","temperature","air_temperature","humidity","illuminance","dli"],ft={moisture:"Soil moisture",conductivity:"Soil conductivity",temperature:"Soil temperature",air_temperature:"Air temperature",humidity:"Air humidity",illuminance:"Illuminance",dli:"DLI"},vt={moisture:"mdi:water-percent",conductivity:"mdi:leaf",temperature:"mdi:thermometer",air_temperature:"mdi:thermometer-lines",humidity:"mdi:water-percent",illuminance:"mdi:brightness-5",dli:"mdi:weather-sunny"};function bt(t){return"unavailable"!==t.status&&"stale"!==t.status&&"number"==typeof t.value&&Number.isFinite(t.value)?"low"===t.status||"high"===t.status?"bad":"good":"unavailable"}function yt(t,e){return"number"==typeof e&&Number.isFinite(e)?"moisture"===t||"humidity"===t?String(Math.round(e)):function(t){return"number"==typeof t&&Number.isFinite(t)?Number.isInteger(t)?String(t):t.toFixed(1).replace(/\.0$/,""):"Unavailable"}(e):"Unavailable"}const $t={en:{measurements:"Measurements",appearance:"Appearance",entity:"Entity",name:"Display name",image:"Plant photo URL",showMeasurements:"Measurements to show",moistureMin:"Minimum soil moisture",moistureMax:"Maximum soil moisture",moistureMinSensor:"Minimum moisture sensor",moistureMaxSensor:"Maximum moisture sensor",fertilizerSensor:"Fertilizer reminder sensor",minimum:"Min",maximum:"Max",displayType:"Display type",textSize:"Text size",small:"Small",normal:"Normal",large:"Large",full:"Full",compact:"Compact",showHealth:"Show health status",hideUnits:"Hide units",barsPerRow:"Bars per row",subtitle:"DIY Plants",unavailableEntity:"Entity not available",noMeasurements:"No DIY Plants measurements are available.",statusOk:"OK",statusAttention:"Attention",statusUnavailable:"Unavailable",statusNoSensors:"No sensors",statusStale:"Sensor not updating",statusLow:"Too low",statusHigh:"Too high",changed:"Changed",metrics:ft},da:{measurements:"Målinger",appearance:"Udseende",entity:"Entitet",name:"Visningsnavn",image:"URL til plantefoto",showMeasurements:"Målinger der vises",moistureMin:"Minimum jordfugtighed",moistureMax:"Maksimum jordfugtighed",moistureMinSensor:"Sensor for minimum jordfugtighed",moistureMaxSensor:"Sensor for maksimum jordfugtighed",fertilizerSensor:"Gødningssensor",minimum:"Min",maximum:"Maks",displayType:"Visningstype",textSize:"Tekststørrelse",small:"Lille",normal:"Normal",large:"Stor",full:"Fuld",compact:"Kompakt",showHealth:"Vis sundhedsstatus",hideUnits:"Skjul enheder",barsPerRow:"Målinger pr. række",subtitle:"DIY Plants",unavailableEntity:"Entiteten er ikke tilgængelig",noMeasurements:"Ingen DIY Plants-målinger er tilgængelige.",statusOk:"OK",statusAttention:"Bemærk",statusUnavailable:"Ikke tilgængelig",statusNoSensors:"Ingen sensorer",statusStale:"Sensor opdaterer ikke",statusLow:"For lav",statusHigh:"For høj",changed:"Ændret",metrics:{moisture:"Jordfugtighed",conductivity:"Jordens ledningsevne",temperature:"Jordtemperatur",air_temperature:"Lufttemperatur",humidity:"Luftfugtighed",illuminance:"Belysning",dli:"DLI"}}};function _t(t){const e=t?.locale?.language??("undefined"!=typeof document?document.documentElement.lang:"");return e?.toLowerCase().startsWith("da")?"da":"en"}function xt(t){return $t[t]}function wt(t,e){return xt(e).metrics[t]??t.replaceAll("_"," ")}function At(t,e){const i=t.toLowerCase(),s=xt(e);return i.includes("unavailable")?s.statusUnavailable:i.includes("stale")?s.statusStale:"no_sensors"===i||"no sensors"===i?s.statusNoSensors:i.includes("attention")?s.statusAttention:i.includes("ok")?s.statusOk:t}var St=function(t,e,i,s){var r,o=arguments.length,n=o<3?e:null===s?s=Object.getOwnPropertyDescriptor(e,i):s;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,i,s);else for(var a=t.length-1;a>=0;a--)(r=t[a])&&(n=(o<3?r(n):o>3?r(e,i,n):r(e,i))||n);return o>3&&n&&Object.defineProperty(e,i,n),n};const Et="diy-plants-card",Mt=t=>F`<ha-icon .icon=${t}></ha-icon>`;class kt extends at{constructor(){super(...arguments),this.hideTooltip=()=>{this.tooltipAnchor=void 0,this.tooltipMetric=void 0,window.removeEventListener("scroll",this.hideTooltip,{capture:!0})}}disconnectedCallback(){super.disconnectedCallback(),this.hideTooltip()}updated(){const t=this.renderRoot.querySelector(".tooltip");if(!t||!this.tooltipAnchor)return;"function"!=typeof t.showPopover||t.matches(":popover-open")||t.showPopover();const{left:e,top:i}=function(t,e,i){const s=t.left+(t.width-e.width)/2,r=Math.max(8,Math.min(s,i.width-e.width-8)),o=t.top-e.height-8;return{left:r,top:o>=8?o:t.bottom+8}}(this.tooltipAnchor.getBoundingClientRect(),{width:t.offsetWidth,height:t.offsetHeight},{width:document.documentElement.clientWidth,height:document.documentElement.clientHeight});t.style.left=`${e}px`,t.style.top=`${i}px`}showTooltip(t,e){this.tooltipAnchor=e,this.tooltipMetric=t,window.addEventListener("scroll",this.hideTooltip,{capture:!0,passive:!0})}setConfig(t){if(!t.entity)throw new Error("You need to define the DIY Plants health entity");this.config=t}getCardSize(){return 3}static getStubConfig(){return{type:`custom:${Et}`,entity:"sensor.my_plant_health"}}static getConfigForm(){const t="undefined"!=typeof document&&document.documentElement.lang.toLowerCase().startsWith("da")?"da":"en",e=xt(t);return{schema:[{name:"entity",required:!0,selector:{entity:{domain:"sensor"}}},{name:"name",selector:{text:{}}},{name:"subtitle",selector:{text:{}}},{name:"image",selector:{text:{}}},{name:"fertilizer_sensor",selector:{entity:{domain:"sensor"}}},{type:"expandable",name:"",title:e.measurements,schema:[{name:"show_measurements",selector:{select:{multiple:!0,options:Object.keys(ft).map(e=>({value:e,label:wt(e,t)}))}}},{name:"moisture_min",selector:{number:{min:0,max:100,step:1,mode:"box"}}},{name:"moisture_max",selector:{number:{min:0,max:100,step:1,mode:"box"}}},{name:"moisture_min_sensor",selector:{entity:{domain:"sensor"}}},{name:"moisture_max_sensor",selector:{entity:{domain:"sensor"}}}]},{type:"expandable",name:"",title:e.appearance,schema:[{name:"display_type",selector:{select:{options:[{value:"full",label:e.full},{value:"compact",label:e.compact}]}}},{name:"show_health",selector:{boolean:{}}},{name:"text_size",selector:{select:{options:[{value:"small",label:e.small},{value:"medium",label:e.normal},{value:"large",label:e.large}]}}},{name:"hide_units",selector:{boolean:{}}},{name:"bars_per_row",selector:{number:{min:1,max:2,step:1,mode:"box"}}}]}],computeLabel:t=>({entity:e.entity,name:e.name,subtitle:e.subtitle,image:e.image,fertilizer_sensor:e.fertilizerSensor,show_measurements:e.showMeasurements,moisture_min:e.moistureMin,moisture_max:e.moistureMax,moisture_min_sensor:e.moistureMinSensor,moisture_max_sensor:e.moistureMaxSensor,display_type:e.displayType,text_size:e.textSize,show_health:e.showHealth,hide_units:e.hideUnits,bars_per_row:e.barsPerRow}[t.name]??t.name)}}openMoreInfo(t=this.config?.entity){t&&((t,e,i,s)=>{s=s||{},i=i??{};const r=new Event(e,{bubbles:void 0===s.bubbles||s.bubbles,cancelable:Boolean(s.cancelable),composed:void 0===s.composed||s.composed});r.detail=i,t.dispatchEvent(r)})(this,"hass-more-info",{entityId:t})}measurementEntity(t,e){return this.config?.measurement_entities?.[t]??e.entity_id??e.source_entity}renderTooltip(t,e){const i=_t(this.hass),s=xt(i),r=bt(e),o=this.measurementEntity(t,e),n=o?this.hass?.states[o]:void 0,a=n?function(t,e,i=Date.now()){const s=Date.parse(t??"");if(!Number.isFinite(s))return;const r=Math.max(0,Math.round((i-s)/1e3)),o=new Intl.RelativeTimeFormat(e,{numeric:"auto"});return r<60?o.format(-r,"second"):r<3600?o.format(-Math.floor(r/60),"minute"):r<86400?o.format(-Math.floor(r/3600),"hour"):o.format(-Math.floor(r/86400),"day")}(n.last_changed,i):void 0;return F`
      <div class="tooltip" id="tooltip" role="tooltip" popover="manual">
        <div class="tooltip-title">
          ${Mt(vt[t]??"mdi:sprout")}
          <span>${wt(t,i)}</span>
          <span class="tooltip-status ${r}">${function(t,e,i){const s=xt(i);return"stale"===t?s.statusStale:"unavailable"===e?s.statusUnavailable:"low"===t?s.statusLow:"high"===t?s.statusHigh:s.statusOk}(e.status,r,i)}</span>
        </div>
        ${n?.attributes.friendly_name?F`<div class="tooltip-name">${n.attributes.friendly_name}</div>`:""}
        ${o?F`<div class="tooltip-entity">${o}</div>`:""}
        ${a?F`<div class="tooltip-changed">${s.changed} ${a}</div>`:""}
      </div>
    `}renderMeasurement(t,e){const i=_t(this.hass),s=this.config?.moisture_min_sensor?this.hass?.states[this.config.moisture_min_sensor]:void 0,r=this.config?.moisture_max_sensor?this.hass?.states[this.config.moisture_max_sensor]:void 0,o=s?Number(String(s.state).replace(",",".")):Number.NaN,n=r?Number(String(r.state).replace(",",".")):Number.NaN,a="moisture"===t?{...e,minimum:Number.isFinite(o)?o:this.config?.moisture_min??e.minimum,maximum:Number.isFinite(n)?n:this.config?.moisture_max??e.maximum}:e,l=bt(a),c=function(t){if("number"!=typeof t.value||!Number.isFinite(t.value))return null;if("number"!=typeof t.minimum||"number"!=typeof t.maximum)return null;if(t.minimum===t.maximum)return 100;const e=(t.value-t.minimum)/(t.maximum-t.minimum)*100;return Math.max(0,Math.min(100,e))}(a)??0,d=this.config?.hide_units??"compact"===this.config?.display_type?"":e.unit??"",h=wt(t,i),u=vt[t]??"mdi:sprout",m=this.measurementEntity(t,a);return F`
      <div
        class="measurement${m?" clickable":""}"
        aria-describedby="tooltip"
        @pointerenter=${e=>{"touch"!==e.pointerType&&this.showTooltip(t,e.currentTarget)}}
        @pointerleave=${this.hideTooltip}
        @focus=${e=>{const i=e.currentTarget;i.matches(":focus-visible")&&this.showTooltip(t,i)}}
        @blur=${this.hideTooltip}
        role=${m?"button":"presentation"}
        tabindex=${m?"0":"-1"}
        @click=${m?()=>{this.hideTooltip(),this.openMoreInfo(m)}:void 0}
        @keydown=${m?t=>{"Escape"===t.key&&this.hideTooltip(),"Enter"!==t.key&&" "!==t.key||(t.preventDefault(),this.hideTooltip(),this.openMoreInfo(m))}:void 0}
      >
        <div class="measurement-heading">${Mt(u)}<span>${h}</span></div>
        <div class="value-line">
          <span class="value">${yt(t,a.value)} <span class="unit">${d}</span></span>
          <ha-icon class="${l}" .icon=${"bad"===l?"mdi:alert-circle-outline":"unavailable"===l?"mdi:help-circle-outline":"mdi:check-circle-outline"}></ha-icon>
        </div>
        <div class="meter"><div class="meter-fill ${l}" style="width: ${c}%"></div></div>
        ${"number"==typeof a.minimum&&"number"==typeof a.maximum?F`<div class="range"><span><b>${xt(i).minimum}</b> ${yt(t,a.minimum)}${d}</span><span><b>${xt(i).maximum}</b> ${yt(t,a.maximum)}${d}</span></div>`:""}
      </div>
    `}render(){if(!this.config||!this.hass)return F``;const t=_t(this.hass),e=xt(t),i=this.hass.states[this.config.entity??""];if(!i)return F`<ha-card><div class="warning">${e.unavailableEntity}: ${this.config.entity}</div></ha-card>`;const s=function(t){const e=t?.attributes.measurements;return!e||"object"!=typeof e||Array.isArray(e)?{}:e}(i),r=(this.config.show_measurements??gt).filter(t=>s[t]),o=this.config.name??String(i.attributes.friendly_name??i.entity_id),n=this.config.subtitle??e.subtitle,a=this.config.image??("string"==typeof i.attributes.entity_picture?i.attributes.entity_picture:void 0),l=this.config.show_health??!0,c=i.state.toLowerCase().includes("ok")?"good":/unavailable|stale/.test(i.state.toLowerCase())?"unavailable":"bad",d=this.config.fertilizer_sensor?this.hass.states[this.config.fertilizer_sensor]:void 0,h=d?d.state.toLowerCase().includes("ok")?"good":d.state.toLowerCase().includes("unavailable")?"unavailable":"bad":"unavailable",u=this.config.bars_per_row??("compact"===this.config.display_type?1:2),m=this.config.text_size??"medium";return F`
      <ha-card class="text-size-${m}">
        <div class="header" @click=${()=>this.openMoreInfo()}>
          ${a?F`<img class="plant-image" src=${a} alt=${o}>`:F`<div class="header-icon">${Mt("mdi:flower")}</div>`}
          <div class="heading">
            <div class="name">${o}</div>
            <div class="subtitle">${n}</div>
            </div>
            ${l?F`<div class="health ${c}">${Mt("good"===c?"mdi:heart-pulse":"mdi:alert-circle-outline")}<span>${At(i.state,t)}</span></div>`:""}
            ${d&&"good"!==h?F`<div class="health ${h}">${Mt("mdi:leaf")}<span>${At(d.state,t)}</span></div>`:""}
        </div>
        ${r.length>0?F`<div class="measurements" style="--bars-per-row: ${u}">${r.map(t=>this.renderMeasurement(t,s[t]))}</div>`:F`<div class="warning">${e.noMeasurements}</div>`}
      </ha-card>
      ${this.tooltipMetric&&r.includes(this.tooltipMetric)?this.renderTooltip(this.tooltipMetric,s[this.tooltipMetric]):""}
    `}static get styles(){return pt}}St([ht({attribute:!1})],kt.prototype,"hass",void 0),St([ht({attribute:!1})],kt.prototype,"config",void 0),St([ht({state:!0,attribute:!1})],kt.prototype,"tooltipMetric",void 0),customElements.get(Et)||(customElements.define(Et,kt),window.customCards??=[],window.customCards.push({type:Et,name:"DIY Plants Card",description:"Display measurements from the DIY Plants Home Assistant integration",preview:!0}))})();