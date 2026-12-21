var __defProp = Object.defineProperty;
var __getProtoOf = Object.getPrototypeOf;
var __reflectGet = Reflect.get;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};
var __superGet = (cls, obj, key) => __reflectGet(__getProtoOf(cls), key, obj);
var _a;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1 = window, e$2 = t$1.ShadowRoot && (void 0 === t$1.ShadyCSS || t$1.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, s$3 = Symbol(), n$3 = /* @__PURE__ */ new WeakMap();
class o$3 {
  constructor(t2, e2, n2) {
    if (this._$cssResult$ = true, n2 !== s$3)
      throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t2, this.t = e2;
  }
  get styleSheet() {
    let t2 = this.o;
    const s2 = this.t;
    if (e$2 && void 0 === t2) {
      const e2 = void 0 !== s2 && 1 === s2.length;
      e2 && (t2 = n$3.get(s2)), void 0 === t2 && ((this.o = t2 = new CSSStyleSheet()).replaceSync(this.cssText), e2 && n$3.set(s2, t2));
    }
    return t2;
  }
  toString() {
    return this.cssText;
  }
}
const r$2 = (t2) => new o$3("string" == typeof t2 ? t2 : t2 + "", void 0, s$3), i$1 = (t2, ...e2) => {
  const n2 = 1 === t2.length ? t2[0] : e2.reduce((e3, s2, n3) => e3 + ((t3) => {
    if (true === t3._$cssResult$)
      return t3.cssText;
    if ("number" == typeof t3)
      return t3;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + t3 + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s2) + t2[n3 + 1], t2[0]);
  return new o$3(n2, t2, s$3);
}, S$1 = (s2, n2) => {
  e$2 ? s2.adoptedStyleSheets = n2.map((t2) => t2 instanceof CSSStyleSheet ? t2 : t2.styleSheet) : n2.forEach((e2) => {
    const n3 = document.createElement("style"), o2 = t$1.litNonce;
    void 0 !== o2 && n3.setAttribute("nonce", o2), n3.textContent = e2.cssText, s2.appendChild(n3);
  });
}, c$1 = e$2 ? (t2) => t2 : (t2) => t2 instanceof CSSStyleSheet ? ((t3) => {
  let e2 = "";
  for (const s2 of t3.cssRules)
    e2 += s2.cssText;
  return r$2(e2);
})(t2) : t2;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var s$2;
const e$1 = window, r$1 = e$1.trustedTypes, h$1 = r$1 ? r$1.emptyScript : "", o$2 = e$1.reactiveElementPolyfillSupport, n$2 = { toAttribute(t2, i2) {
  switch (i2) {
    case Boolean:
      t2 = t2 ? h$1 : null;
      break;
    case Object:
    case Array:
      t2 = null == t2 ? t2 : JSON.stringify(t2);
  }
  return t2;
}, fromAttribute(t2, i2) {
  let s2 = t2;
  switch (i2) {
    case Boolean:
      s2 = null !== t2;
      break;
    case Number:
      s2 = null === t2 ? null : Number(t2);
      break;
    case Object:
    case Array:
      try {
        s2 = JSON.parse(t2);
      } catch (t3) {
        s2 = null;
      }
  }
  return s2;
} }, a$1 = (t2, i2) => i2 !== t2 && (i2 == i2 || t2 == t2), l$2 = { attribute: true, type: String, converter: n$2, reflect: false, hasChanged: a$1 }, d$1 = "finalized";
class u$1 extends HTMLElement {
  constructor() {
    super(), this._$Ei = /* @__PURE__ */ new Map(), this.isUpdatePending = false, this.hasUpdated = false, this._$El = null, this._$Eu();
  }
  static addInitializer(t2) {
    var i2;
    this.finalize(), (null !== (i2 = this.h) && void 0 !== i2 ? i2 : this.h = []).push(t2);
  }
  static get observedAttributes() {
    this.finalize();
    const t2 = [];
    return this.elementProperties.forEach((i2, s2) => {
      const e2 = this._$Ep(s2, i2);
      void 0 !== e2 && (this._$Ev.set(e2, s2), t2.push(e2));
    }), t2;
  }
  static createProperty(t2, i2 = l$2) {
    if (i2.state && (i2.attribute = false), this.finalize(), this.elementProperties.set(t2, i2), !i2.noAccessor && !this.prototype.hasOwnProperty(t2)) {
      const s2 = "symbol" == typeof t2 ? Symbol() : "__" + t2, e2 = this.getPropertyDescriptor(t2, s2, i2);
      void 0 !== e2 && Object.defineProperty(this.prototype, t2, e2);
    }
  }
  static getPropertyDescriptor(t2, i2, s2) {
    return { get() {
      return this[i2];
    }, set(e2) {
      const r2 = this[t2];
      this[i2] = e2, this.requestUpdate(t2, r2, s2);
    }, configurable: true, enumerable: true };
  }
  static getPropertyOptions(t2) {
    return this.elementProperties.get(t2) || l$2;
  }
  static finalize() {
    if (this.hasOwnProperty(d$1))
      return false;
    this[d$1] = true;
    const t2 = Object.getPrototypeOf(this);
    if (t2.finalize(), void 0 !== t2.h && (this.h = [...t2.h]), this.elementProperties = new Map(t2.elementProperties), this._$Ev = /* @__PURE__ */ new Map(), this.hasOwnProperty("properties")) {
      const t3 = this.properties, i2 = [...Object.getOwnPropertyNames(t3), ...Object.getOwnPropertySymbols(t3)];
      for (const s2 of i2)
        this.createProperty(s2, t3[s2]);
    }
    return this.elementStyles = this.finalizeStyles(this.styles), true;
  }
  static finalizeStyles(i2) {
    const s2 = [];
    if (Array.isArray(i2)) {
      const e2 = new Set(i2.flat(1 / 0).reverse());
      for (const i3 of e2)
        s2.unshift(c$1(i3));
    } else
      void 0 !== i2 && s2.push(c$1(i2));
    return s2;
  }
  static _$Ep(t2, i2) {
    const s2 = i2.attribute;
    return false === s2 ? void 0 : "string" == typeof s2 ? s2 : "string" == typeof t2 ? t2.toLowerCase() : void 0;
  }
  _$Eu() {
    var t2;
    this._$E_ = new Promise((t3) => this.enableUpdating = t3), this._$AL = /* @__PURE__ */ new Map(), this._$Eg(), this.requestUpdate(), null === (t2 = this.constructor.h) || void 0 === t2 || t2.forEach((t3) => t3(this));
  }
  addController(t2) {
    var i2, s2;
    (null !== (i2 = this._$ES) && void 0 !== i2 ? i2 : this._$ES = []).push(t2), void 0 !== this.renderRoot && this.isConnected && (null === (s2 = t2.hostConnected) || void 0 === s2 || s2.call(t2));
  }
  removeController(t2) {
    var i2;
    null === (i2 = this._$ES) || void 0 === i2 || i2.splice(this._$ES.indexOf(t2) >>> 0, 1);
  }
  _$Eg() {
    this.constructor.elementProperties.forEach((t2, i2) => {
      this.hasOwnProperty(i2) && (this._$Ei.set(i2, this[i2]), delete this[i2]);
    });
  }
  createRenderRoot() {
    var t2;
    const s2 = null !== (t2 = this.shadowRoot) && void 0 !== t2 ? t2 : this.attachShadow(this.constructor.shadowRootOptions);
    return S$1(s2, this.constructor.elementStyles), s2;
  }
  connectedCallback() {
    var t2;
    void 0 === this.renderRoot && (this.renderRoot = this.createRenderRoot()), this.enableUpdating(true), null === (t2 = this._$ES) || void 0 === t2 || t2.forEach((t3) => {
      var i2;
      return null === (i2 = t3.hostConnected) || void 0 === i2 ? void 0 : i2.call(t3);
    });
  }
  enableUpdating(t2) {
  }
  disconnectedCallback() {
    var t2;
    null === (t2 = this._$ES) || void 0 === t2 || t2.forEach((t3) => {
      var i2;
      return null === (i2 = t3.hostDisconnected) || void 0 === i2 ? void 0 : i2.call(t3);
    });
  }
  attributeChangedCallback(t2, i2, s2) {
    this._$AK(t2, s2);
  }
  _$EO(t2, i2, s2 = l$2) {
    var e2;
    const r2 = this.constructor._$Ep(t2, s2);
    if (void 0 !== r2 && true === s2.reflect) {
      const h2 = (void 0 !== (null === (e2 = s2.converter) || void 0 === e2 ? void 0 : e2.toAttribute) ? s2.converter : n$2).toAttribute(i2, s2.type);
      this._$El = t2, null == h2 ? this.removeAttribute(r2) : this.setAttribute(r2, h2), this._$El = null;
    }
  }
  _$AK(t2, i2) {
    var s2;
    const e2 = this.constructor, r2 = e2._$Ev.get(t2);
    if (void 0 !== r2 && this._$El !== r2) {
      const t3 = e2.getPropertyOptions(r2), h2 = "function" == typeof t3.converter ? { fromAttribute: t3.converter } : void 0 !== (null === (s2 = t3.converter) || void 0 === s2 ? void 0 : s2.fromAttribute) ? t3.converter : n$2;
      this._$El = r2, this[r2] = h2.fromAttribute(i2, t3.type), this._$El = null;
    }
  }
  requestUpdate(t2, i2, s2) {
    let e2 = true;
    void 0 !== t2 && (((s2 = s2 || this.constructor.getPropertyOptions(t2)).hasChanged || a$1)(this[t2], i2) ? (this._$AL.has(t2) || this._$AL.set(t2, i2), true === s2.reflect && this._$El !== t2 && (void 0 === this._$EC && (this._$EC = /* @__PURE__ */ new Map()), this._$EC.set(t2, s2))) : e2 = false), !this.isUpdatePending && e2 && (this._$E_ = this._$Ej());
  }
  async _$Ej() {
    this.isUpdatePending = true;
    try {
      await this._$E_;
    } catch (t3) {
      Promise.reject(t3);
    }
    const t2 = this.scheduleUpdate();
    return null != t2 && await t2, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var t2;
    if (!this.isUpdatePending)
      return;
    this.hasUpdated, this._$Ei && (this._$Ei.forEach((t3, i3) => this[i3] = t3), this._$Ei = void 0);
    let i2 = false;
    const s2 = this._$AL;
    try {
      i2 = this.shouldUpdate(s2), i2 ? (this.willUpdate(s2), null === (t2 = this._$ES) || void 0 === t2 || t2.forEach((t3) => {
        var i3;
        return null === (i3 = t3.hostUpdate) || void 0 === i3 ? void 0 : i3.call(t3);
      }), this.update(s2)) : this._$Ek();
    } catch (t3) {
      throw i2 = false, this._$Ek(), t3;
    }
    i2 && this._$AE(s2);
  }
  willUpdate(t2) {
  }
  _$AE(t2) {
    var i2;
    null === (i2 = this._$ES) || void 0 === i2 || i2.forEach((t3) => {
      var i3;
      return null === (i3 = t3.hostUpdated) || void 0 === i3 ? void 0 : i3.call(t3);
    }), this.hasUpdated || (this.hasUpdated = true, this.firstUpdated(t2)), this.updated(t2);
  }
  _$Ek() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = false;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$E_;
  }
  shouldUpdate(t2) {
    return true;
  }
  update(t2) {
    void 0 !== this._$EC && (this._$EC.forEach((t3, i2) => this._$EO(i2, this[i2], t3)), this._$EC = void 0), this._$Ek();
  }
  updated(t2) {
  }
  firstUpdated(t2) {
  }
}
u$1[d$1] = true, u$1.elementProperties = /* @__PURE__ */ new Map(), u$1.elementStyles = [], u$1.shadowRootOptions = { mode: "open" }, null == o$2 || o$2({ ReactiveElement: u$1 }), (null !== (s$2 = e$1.reactiveElementVersions) && void 0 !== s$2 ? s$2 : e$1.reactiveElementVersions = []).push("1.6.3");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var t;
const i = window, s$1 = i.trustedTypes, e = s$1 ? s$1.createPolicy("lit-html", { createHTML: (t2) => t2 }) : void 0, o$1 = "$lit$", n$1 = `lit$${(Math.random() + "").slice(9)}$`, l$1 = "?" + n$1, h = `<${l$1}>`, r = document, u = () => r.createComment(""), d = (t2) => null === t2 || "object" != typeof t2 && "function" != typeof t2, c = Array.isArray, v = (t2) => c(t2) || "function" == typeof (null == t2 ? void 0 : t2[Symbol.iterator]), a = "[ 	\n\f\r]", f = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, _ = /-->/g, m = />/g, p = RegExp(`>|${a}(?:([^\\s"'>=/]+)(${a}*=${a}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), g = /'/g, $ = /"/g, y = /^(?:script|style|textarea|title)$/i, w = (t2) => (i2, ...s2) => ({ _$litType$: t2, strings: i2, values: s2 }), x = w(1), T = Symbol.for("lit-noChange"), A = Symbol.for("lit-nothing"), E = /* @__PURE__ */ new WeakMap(), C = r.createTreeWalker(r, 129, null, false);
function P(t2, i2) {
  if (!Array.isArray(t2) || !t2.hasOwnProperty("raw"))
    throw Error("invalid template strings array");
  return void 0 !== e ? e.createHTML(i2) : i2;
}
const V = (t2, i2) => {
  const s2 = t2.length - 1, e2 = [];
  let l2, r2 = 2 === i2 ? "<svg>" : "", u2 = f;
  for (let i3 = 0; i3 < s2; i3++) {
    const s3 = t2[i3];
    let d2, c2, v2 = -1, a2 = 0;
    for (; a2 < s3.length && (u2.lastIndex = a2, c2 = u2.exec(s3), null !== c2); )
      a2 = u2.lastIndex, u2 === f ? "!--" === c2[1] ? u2 = _ : void 0 !== c2[1] ? u2 = m : void 0 !== c2[2] ? (y.test(c2[2]) && (l2 = RegExp("</" + c2[2], "g")), u2 = p) : void 0 !== c2[3] && (u2 = p) : u2 === p ? ">" === c2[0] ? (u2 = null != l2 ? l2 : f, v2 = -1) : void 0 === c2[1] ? v2 = -2 : (v2 = u2.lastIndex - c2[2].length, d2 = c2[1], u2 = void 0 === c2[3] ? p : '"' === c2[3] ? $ : g) : u2 === $ || u2 === g ? u2 = p : u2 === _ || u2 === m ? u2 = f : (u2 = p, l2 = void 0);
    const w2 = u2 === p && t2[i3 + 1].startsWith("/>") ? " " : "";
    r2 += u2 === f ? s3 + h : v2 >= 0 ? (e2.push(d2), s3.slice(0, v2) + o$1 + s3.slice(v2) + n$1 + w2) : s3 + n$1 + (-2 === v2 ? (e2.push(void 0), i3) : w2);
  }
  return [P(t2, r2 + (t2[s2] || "<?>") + (2 === i2 ? "</svg>" : "")), e2];
};
class N {
  constructor({ strings: t2, _$litType$: i2 }, e2) {
    let h2;
    this.parts = [];
    let r2 = 0, d2 = 0;
    const c2 = t2.length - 1, v2 = this.parts, [a2, f2] = V(t2, i2);
    if (this.el = N.createElement(a2, e2), C.currentNode = this.el.content, 2 === i2) {
      const t3 = this.el.content, i3 = t3.firstChild;
      i3.remove(), t3.append(...i3.childNodes);
    }
    for (; null !== (h2 = C.nextNode()) && v2.length < c2; ) {
      if (1 === h2.nodeType) {
        if (h2.hasAttributes()) {
          const t3 = [];
          for (const i3 of h2.getAttributeNames())
            if (i3.endsWith(o$1) || i3.startsWith(n$1)) {
              const s2 = f2[d2++];
              if (t3.push(i3), void 0 !== s2) {
                const t4 = h2.getAttribute(s2.toLowerCase() + o$1).split(n$1), i4 = /([.?@])?(.*)/.exec(s2);
                v2.push({ type: 1, index: r2, name: i4[2], strings: t4, ctor: "." === i4[1] ? H : "?" === i4[1] ? L : "@" === i4[1] ? z : k });
              } else
                v2.push({ type: 6, index: r2 });
            }
          for (const i3 of t3)
            h2.removeAttribute(i3);
        }
        if (y.test(h2.tagName)) {
          const t3 = h2.textContent.split(n$1), i3 = t3.length - 1;
          if (i3 > 0) {
            h2.textContent = s$1 ? s$1.emptyScript : "";
            for (let s2 = 0; s2 < i3; s2++)
              h2.append(t3[s2], u()), C.nextNode(), v2.push({ type: 2, index: ++r2 });
            h2.append(t3[i3], u());
          }
        }
      } else if (8 === h2.nodeType)
        if (h2.data === l$1)
          v2.push({ type: 2, index: r2 });
        else {
          let t3 = -1;
          for (; -1 !== (t3 = h2.data.indexOf(n$1, t3 + 1)); )
            v2.push({ type: 7, index: r2 }), t3 += n$1.length - 1;
        }
      r2++;
    }
  }
  static createElement(t2, i2) {
    const s2 = r.createElement("template");
    return s2.innerHTML = t2, s2;
  }
}
function S(t2, i2, s2 = t2, e2) {
  var o2, n2, l2, h2;
  if (i2 === T)
    return i2;
  let r2 = void 0 !== e2 ? null === (o2 = s2._$Co) || void 0 === o2 ? void 0 : o2[e2] : s2._$Cl;
  const u2 = d(i2) ? void 0 : i2._$litDirective$;
  return (null == r2 ? void 0 : r2.constructor) !== u2 && (null === (n2 = null == r2 ? void 0 : r2._$AO) || void 0 === n2 || n2.call(r2, false), void 0 === u2 ? r2 = void 0 : (r2 = new u2(t2), r2._$AT(t2, s2, e2)), void 0 !== e2 ? (null !== (l2 = (h2 = s2)._$Co) && void 0 !== l2 ? l2 : h2._$Co = [])[e2] = r2 : s2._$Cl = r2), void 0 !== r2 && (i2 = S(t2, r2._$AS(t2, i2.values), r2, e2)), i2;
}
class M {
  constructor(t2, i2) {
    this._$AV = [], this._$AN = void 0, this._$AD = t2, this._$AM = i2;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t2) {
    var i2;
    const { el: { content: s2 }, parts: e2 } = this._$AD, o2 = (null !== (i2 = null == t2 ? void 0 : t2.creationScope) && void 0 !== i2 ? i2 : r).importNode(s2, true);
    C.currentNode = o2;
    let n2 = C.nextNode(), l2 = 0, h2 = 0, u2 = e2[0];
    for (; void 0 !== u2; ) {
      if (l2 === u2.index) {
        let i3;
        2 === u2.type ? i3 = new R(n2, n2.nextSibling, this, t2) : 1 === u2.type ? i3 = new u2.ctor(n2, u2.name, u2.strings, this, t2) : 6 === u2.type && (i3 = new Z(n2, this, t2)), this._$AV.push(i3), u2 = e2[++h2];
      }
      l2 !== (null == u2 ? void 0 : u2.index) && (n2 = C.nextNode(), l2++);
    }
    return C.currentNode = r, o2;
  }
  v(t2) {
    let i2 = 0;
    for (const s2 of this._$AV)
      void 0 !== s2 && (void 0 !== s2.strings ? (s2._$AI(t2, s2, i2), i2 += s2.strings.length - 2) : s2._$AI(t2[i2])), i2++;
  }
}
class R {
  constructor(t2, i2, s2, e2) {
    var o2;
    this.type = 2, this._$AH = A, this._$AN = void 0, this._$AA = t2, this._$AB = i2, this._$AM = s2, this.options = e2, this._$Cp = null === (o2 = null == e2 ? void 0 : e2.isConnected) || void 0 === o2 || o2;
  }
  get _$AU() {
    var t2, i2;
    return null !== (i2 = null === (t2 = this._$AM) || void 0 === t2 ? void 0 : t2._$AU) && void 0 !== i2 ? i2 : this._$Cp;
  }
  get parentNode() {
    let t2 = this._$AA.parentNode;
    const i2 = this._$AM;
    return void 0 !== i2 && 11 === (null == t2 ? void 0 : t2.nodeType) && (t2 = i2.parentNode), t2;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t2, i2 = this) {
    t2 = S(this, t2, i2), d(t2) ? t2 === A || null == t2 || "" === t2 ? (this._$AH !== A && this._$AR(), this._$AH = A) : t2 !== this._$AH && t2 !== T && this._(t2) : void 0 !== t2._$litType$ ? this.g(t2) : void 0 !== t2.nodeType ? this.$(t2) : v(t2) ? this.T(t2) : this._(t2);
  }
  k(t2) {
    return this._$AA.parentNode.insertBefore(t2, this._$AB);
  }
  $(t2) {
    this._$AH !== t2 && (this._$AR(), this._$AH = this.k(t2));
  }
  _(t2) {
    this._$AH !== A && d(this._$AH) ? this._$AA.nextSibling.data = t2 : this.$(r.createTextNode(t2)), this._$AH = t2;
  }
  g(t2) {
    var i2;
    const { values: s2, _$litType$: e2 } = t2, o2 = "number" == typeof e2 ? this._$AC(t2) : (void 0 === e2.el && (e2.el = N.createElement(P(e2.h, e2.h[0]), this.options)), e2);
    if ((null === (i2 = this._$AH) || void 0 === i2 ? void 0 : i2._$AD) === o2)
      this._$AH.v(s2);
    else {
      const t3 = new M(o2, this), i3 = t3.u(this.options);
      t3.v(s2), this.$(i3), this._$AH = t3;
    }
  }
  _$AC(t2) {
    let i2 = E.get(t2.strings);
    return void 0 === i2 && E.set(t2.strings, i2 = new N(t2)), i2;
  }
  T(t2) {
    c(this._$AH) || (this._$AH = [], this._$AR());
    const i2 = this._$AH;
    let s2, e2 = 0;
    for (const o2 of t2)
      e2 === i2.length ? i2.push(s2 = new R(this.k(u()), this.k(u()), this, this.options)) : s2 = i2[e2], s2._$AI(o2), e2++;
    e2 < i2.length && (this._$AR(s2 && s2._$AB.nextSibling, e2), i2.length = e2);
  }
  _$AR(t2 = this._$AA.nextSibling, i2) {
    var s2;
    for (null === (s2 = this._$AP) || void 0 === s2 || s2.call(this, false, true, i2); t2 && t2 !== this._$AB; ) {
      const i3 = t2.nextSibling;
      t2.remove(), t2 = i3;
    }
  }
  setConnected(t2) {
    var i2;
    void 0 === this._$AM && (this._$Cp = t2, null === (i2 = this._$AP) || void 0 === i2 || i2.call(this, t2));
  }
}
class k {
  constructor(t2, i2, s2, e2, o2) {
    this.type = 1, this._$AH = A, this._$AN = void 0, this.element = t2, this.name = i2, this._$AM = e2, this.options = o2, s2.length > 2 || "" !== s2[0] || "" !== s2[1] ? (this._$AH = Array(s2.length - 1).fill(new String()), this.strings = s2) : this._$AH = A;
  }
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2, i2 = this, s2, e2) {
    const o2 = this.strings;
    let n2 = false;
    if (void 0 === o2)
      t2 = S(this, t2, i2, 0), n2 = !d(t2) || t2 !== this._$AH && t2 !== T, n2 && (this._$AH = t2);
    else {
      const e3 = t2;
      let l2, h2;
      for (t2 = o2[0], l2 = 0; l2 < o2.length - 1; l2++)
        h2 = S(this, e3[s2 + l2], i2, l2), h2 === T && (h2 = this._$AH[l2]), n2 || (n2 = !d(h2) || h2 !== this._$AH[l2]), h2 === A ? t2 = A : t2 !== A && (t2 += (null != h2 ? h2 : "") + o2[l2 + 1]), this._$AH[l2] = h2;
    }
    n2 && !e2 && this.j(t2);
  }
  j(t2) {
    t2 === A ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, null != t2 ? t2 : "");
  }
}
class H extends k {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t2) {
    this.element[this.name] = t2 === A ? void 0 : t2;
  }
}
const I = s$1 ? s$1.emptyScript : "";
class L extends k {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t2) {
    t2 && t2 !== A ? this.element.setAttribute(this.name, I) : this.element.removeAttribute(this.name);
  }
}
class z extends k {
  constructor(t2, i2, s2, e2, o2) {
    super(t2, i2, s2, e2, o2), this.type = 5;
  }
  _$AI(t2, i2 = this) {
    var s2;
    if ((t2 = null !== (s2 = S(this, t2, i2, 0)) && void 0 !== s2 ? s2 : A) === T)
      return;
    const e2 = this._$AH, o2 = t2 === A && e2 !== A || t2.capture !== e2.capture || t2.once !== e2.once || t2.passive !== e2.passive, n2 = t2 !== A && (e2 === A || o2);
    o2 && this.element.removeEventListener(this.name, this, e2), n2 && this.element.addEventListener(this.name, this, t2), this._$AH = t2;
  }
  handleEvent(t2) {
    var i2, s2;
    "function" == typeof this._$AH ? this._$AH.call(null !== (s2 = null === (i2 = this.options) || void 0 === i2 ? void 0 : i2.host) && void 0 !== s2 ? s2 : this.element, t2) : this._$AH.handleEvent(t2);
  }
}
class Z {
  constructor(t2, i2, s2) {
    this.element = t2, this.type = 6, this._$AN = void 0, this._$AM = i2, this.options = s2;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t2) {
    S(this, t2);
  }
}
const B = i.litHtmlPolyfillSupport;
null == B || B(N, R), (null !== (t = i.litHtmlVersions) && void 0 !== t ? t : i.litHtmlVersions = []).push("2.8.0");
const D = (t2, i2, s2) => {
  var e2, o2;
  const n2 = null !== (e2 = null == s2 ? void 0 : s2.renderBefore) && void 0 !== e2 ? e2 : i2;
  let l2 = n2._$litPart$;
  if (void 0 === l2) {
    const t3 = null !== (o2 = null == s2 ? void 0 : s2.renderBefore) && void 0 !== o2 ? o2 : null;
    n2._$litPart$ = l2 = new R(i2.insertBefore(u(), t3), t3, void 0, null != s2 ? s2 : {});
  }
  return l2._$AI(t2), l2;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
var l, o;
class s extends u$1 {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t2, e2;
    const i2 = super.createRenderRoot();
    return null !== (t2 = (e2 = this.renderOptions).renderBefore) && void 0 !== t2 || (e2.renderBefore = i2.firstChild), i2;
  }
  update(t2) {
    const i2 = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t2), this._$Do = D(i2, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t2;
    super.connectedCallback(), null === (t2 = this._$Do) || void 0 === t2 || t2.setConnected(true);
  }
  disconnectedCallback() {
    var t2;
    super.disconnectedCallback(), null === (t2 = this._$Do) || void 0 === t2 || t2.setConnected(false);
  }
  render() {
    return T;
  }
}
s.finalized = true, s._$litElement$ = true, null === (l = globalThis.litElementHydrateSupport) || void 0 === l || l.call(globalThis, { LitElement: s });
const n = globalThis.litElementPolyfillSupport;
null == n || n({ LitElement: s });
(null !== (o = globalThis.litElementVersions) && void 0 !== o ? o : globalThis.litElementVersions = []).push("3.3.3");
function renderNavigationLinks() {
  return x`
    <a href="/config/integrations/integration/event2action">Integration settings</a>
    <a
      href="https://github.com/Dschuli/ha-event2action/blob/main/examples/adapters/EXAMPLES_README.md"
      target="_blank" rel="noopener noreferrer">
      Adapter examples
    </a>
  `;
}
class ConfirmModal extends s {
  constructor() {
    super();
    this.open = false;
    this.message = "Are you sure?";
    this.confirmLabel = "Yes";
    this.cancelLabel = "No";
  }
  connectedCallback() {
    super.connectedCallback();
    this._esc = (e2) => e2.key === "Escape" && this.open && this._cancel();
    window.addEventListener("keydown", this._esc);
  }
  disconnectedCallback() {
    window.removeEventListener("keydown", this._esc);
    super.disconnectedCallback();
  }
  render() {
    if (!this.open)
      return null;
    return x`
      <div class="overlay" @click=${this._cancel}></div>
      <div class="dialog">
        <div class="message">
          <slot>${this.message}</slot>
        </div>
        <div class="actions">
          ${this.cancelLabel ? x`
                <button class="cancel" @click=${this._cancel}>
                  ${this.cancelLabel}
                </button>
              ` : null}
          ${this.confirmLabel ? x`
                <button @click=${this._confirm}>
                  ${this.confirmLabel}
                </button>
              ` : null}
        </div>
      </div>
    `;
  }
  _confirm() {
    this._close(true);
  }
  _cancel() {
    this._close(false);
  }
  _close(result) {
    this.open = false;
    this.dispatchEvent(new CustomEvent("confirm-result", {
      detail: result,
      bubbles: true,
      composed: true
    }));
  }
}
__publicField(ConfirmModal, "properties", {
  open: { type: Boolean, reflect: true },
  message: { type: String, reflect: true },
  confirmLabel: { type: String },
  cancelLabel: { type: String }
});
__publicField(ConfirmModal, "styles", i$1`
    :host {
      position: fixed;
      inset: 0;
      z-index: 1000;
      pointer-events: none;
    }

    :host([open]) {
      pointer-events: auto;
    }

    .overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
    }

    .dialog {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: var(--ha-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      padding: 16px;
      border-radius: 12px;
      min-width: 260px;
      box-shadow: var(--ha-card-box-shadow, 0 4px 16px rgba(0,0,0,.4));
    }
    .message {
      white-space: pre-line;
    }

    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 16px;
    }

    button {
      background: none;
      border: none;
      color: var(--primary-color);
      font: inherit;
      padding: 6px 12px;
      cursor: pointer;
    }

    button.cancel {
      color: var(--secondary-text-color);
    }
  `);
const CONFIRM_MODAL_TAG = "event2action-confirm-modal";
if (!customElements.get(CONFIRM_MODAL_TAG)) {
  customElements.define(CONFIRM_MODAL_TAG, ConfirmModal);
}
function confirm(message = "Are you sure?", labels = {}) {
  return new Promise((resolve) => {
    var _a2, _b;
    const modal = document.createElement(CONFIRM_MODAL_TAG);
    modal.message = message;
    modal.confirmLabel = (_a2 = labels.yes) != null ? _a2 : "Yes";
    modal.cancelLabel = (_b = labels.no) != null ? _b : "No";
    modal.open = true;
    const onResult = (ev) => {
      modal.removeEventListener("confirm-result", onResult);
      modal.remove();
      resolve(ev.detail === true);
    };
    modal.addEventListener("confirm-result", onResult);
    document.body.appendChild(modal);
  });
}
const BusyOverlayMixin = (superClass) => {
  var _a2, _b;
  return _b = class extends superClass {
    constructor() {
      super();
      this._busy = false;
      this._busyLabel = "Working\u2026";
    }
    setBusy(active, label) {
      this._busy = active;
      if (label !== void 0) {
        this._busyLabel = label;
      }
    }
    renderBusyOverlay() {
      if (!this._busy)
        return null;
      return x`
        <div class="busy-overlay">
          <div class="busy-panel">
            <ha-spinner indeterminate></ha-spinner>
            <div>${this._busyLabel}</div>
          </div>
        </div>
      `;
    }
  }, __publicField(_b, "properties", {
    _busy: { state: true },
    _busyLabel: { state: true }
  }), __publicField(_b, "styles", [
    (_a2 = superClass.styles) != null ? _a2 : [],
    i$1`
        .busy-overlay {
          position: absolute;
          inset: 0;
          z-index: 1000;
          background: rgba(0, 0, 0, 0.20);
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: all;
        }

        .busy-panel {
          background: var(--card-background-color);
          padding: 16px 24px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: var(--ha-card-box-shadow);
        }
      `
  ]), _b;
};
function formatDateTime(hass, date = new Date()) {
  var _a2, _b, _c;
  const locale = (_c = (_b = (_a2 = hass == null ? void 0 : hass.locale) == null ? void 0 : _a2.language) != null ? _b : navigator.language) != null ? _c : "en-US";
  const d2 = date instanceof Date ? date : new Date(date);
  let out = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(d2);
  out = out.replace(/\b(Nov|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Dec)\b/g, "$1.");
  return out;
}
const ENTITY_DOMAIN_LIST = [
  "switch",
  "light",
  "cover",
  "script",
  "automation",
  "scene",
  "input_boolean",
  "button",
  "fan",
  "media_player",
  "climate"
];
const CUSTOM_COMMON_SERVICE_DATA_KEYS = {
  "*dimmer_control|script.turn_on": [
    { label: "light_entity", value: "light_entity", default: "" },
    { label: "steps", value: "steps", default: 5 },
    { label: "bounce_at_top", value: "bounce_at_top", default: false },
    { label: "min_val", value: "min_val", default: 0 },
    { label: "max_val", value: "max_val", default: 100 }
  ]
};
const PREFILL_SERVICE_DATA = {
  "*dimmer_control|script.turn_on": '{"light_entity":" ","steps":5,"bounce_at_top":false}'
};
const AUTO_UNBLOCK = true;
const DEFAULT_BLOCK_SECONDS = 60;
const LOG_LEVEL = 2;
let activeLogLevel = LOG_LEVEL;
function setLogLevel(level) {
  const nextLevel = Number(level);
  activeLogLevel = Number.isFinite(nextLevel) ? nextLevel : LOG_LEVEL;
}
const logger = {
  debug: (...args) => activeLogLevel >= 4 && console.log(...args),
  info: (...args) => activeLogLevel >= 3 && console.log(...args),
  warn: (...args) => activeLogLevel >= 2 && console.warn(...args),
  error: (...args) => activeLogLevel >= 1 && console.error(...args)
};
const e2aTheme = i$1`
  :host {
    /* ===== Spacing ===== */
    --e2a-gap: 12px;
    --e2a-gap-xxs: 4px;
    --e2a-gap-xs: 6px;
    --e2a-gap-sm: 10px;
    --e2a-gap-md: 12px;
    --e2a-gap-lg: 16px;
    --e2a-gap-xl: 24px;

    --e2a-row-margin: 12px;

    /* =====================
    * ACCENT / BRAND
    * ===================== */
    --e2a-accent: var(--accent-color);
    --e2a-accent-hover: color-mix(in srgb, var(--e2a-accent) 85%, black 15%);
    --e2a-accent-active: color-mix(in srgb, var(--e2a-accent) 70%, transparent);

    /* =====================
    * TEXT
    * ===================== */
    --e2a-text-primary: var(--primary-text-color);
    --e2a-text-secondary: var(--secondary-text-color);
    --e2a-text-muted: var(--disabled-text-color);

    /* =====================
    * BACKGROUNDS
    * ===================== */
    --e2a-bg-card: var(--card-background-color);
    --e2a-bg-primary: var(--primary-background-color);
    --e2a-bg-secondary: var(--secondary-background-color);

    /* =====================
    * HOVER / ACTIVE (HA-style overlays)
    * ===================== */
    --e2a-hover-bg: rgba(var(--rgb-primary-text-color), 0.04);
    --e2a-active-bg: rgba(var(--rgb-primary-text-color), 0.08);
    --e2a-focus-ring: rgba(var(--rgb-accent-color), 0.35);

    /* =====================
    * BORDERS / DIVIDERS
    * ===================== */
    --e2a-border: var(--divider-color);
    --e2a-border-hover: rgba(var(--rgb-primary-text-color), 0.2);
    --e2a-border-radius: 16px;

    /* =====================
    * STATES
    * ===================== */
    --e2a-success: var(--success-color);
    --e2a-warning: var(--warning-color);
    --e2a-error: var(--error-color);
    --e2a-info: var(--info-color);

    /* =====================
    * ICONS
    * ===================== */
    --e2a-icon: var(--icon-color);
    --e2a-icon-active: var(--icon-active-color);
    --e2a-icon-inactive: var(--icon-inactive-color);
  }
`;
const e2aLayout = i$1`
  .row {
    margin-bottom: var(--e2a-gap-md);
  }

  .row-2 {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--e2a-gap-md);
    margin-bottom: var(--e2a-gap-md);
  }

  .row-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--e2a-gap-md);
    margin-bottom: var(--e2a-gap-md);
  }

  .row-4 {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: var(--e2a-gap, 12px);
    margin-bottom: var(--e2a-row-margin, 12px);
  }

  .row-1-3 {
    display: grid;
    grid-template-columns: 1fr 3fr;
    gap: var(--e2a-gap, 12px);
    margin-bottom: var(--e2a-row-margin, 12px);
  }

  .row-1-2-1 {
    display: grid;
    grid-template-columns: 1fr 2fr 1fr;
    gap: var(--e2a-gap, 12px);
    margin-bottom: var(--e2a-row-margin, 12px);
  }

  .buttons {
    display: flex;
    justify-content: space-between;
    gap: var(--e2a-gap-md);
    margin-top: var(--e2a-gap-lg);
  }

  .no_vert_margin {
    margin-top: 0 !important;
    margin-bottom: 0 !important;
  }

  .hidden {
    display: none !important;
  }

  .flex_align {
    display: flex;
    align-items: center;
    gap: var(--e2a-gap, 12px);
  }

  /* Responsive breakpoints */
  @media (max-width: 768px) {
    .row-4 {
      grid-template-columns: repeat(2, 1fr);
    }

    .row-3 {
      grid-template-columns: 1fr 1fr;
    }

    .row-1-2-1 {
      grid-template-columns: 1fr;
    }

    .flex_align {
      flex-wrap: wrap;
    }
  }

  @media (max-width: 480px) {
    .row-4,
    .row-3,
    .row-2 {
      grid-template-columns: 1fr;
    }

    .row-1-3 {
      grid-template-columns: 1fr;
    }

    .buttons {
      flex-direction: column;
    }

    .flex_align {
      flex-direction: column;
      align-items: stretch;
    }
  }
`;
const e2aComponents = i$1`

  ha-textfield {
    --mdc-text-field-height: 36px;
  }

  ha-textfield::part(field) {
    border-radius: 12px !important;
  }

  ha-textfield::part(container) {
    padding-top: 0px;
    padding-bottom: 0px;
  }

  ha-textfield::part(label) {
    font-size: 0.85em;
  }

  ha-button.danger {
    --wa-color-brand-fill-loud: var(--e2a-accent);
    --wa-color-brand-border-loud: var(--e2a-accent);
    --button-color-fill-loud-hover:  var(--e2a-accent-hover);
    --wa-color-brand-on-loud: #fff;
  }
`;
const e2aStyles = i$1`

  .content {
    display: flex;
    flex-direction: column;
    column-gap: var(--e2a-gap);
    row-gap: var(--e2a-gap-xxs);
  }

  ha-textfield {
    --mdc-text-field-height: var(--e2a-gap-lg);
  }

  ha-textfield::part(field) {
    border-radius: var(--e2a-gap-md)  !important ;
  }

  ha-textfield::part(container) {
    padding-top: 0px;
    padding-bottom: 0px;
  }

  ha-textfield::part(label) {
    font-size: 0.85em;
  }

  .row {
    margin-bottom:var(--e2a-row-margin, 12px);
  }


  .buttons {
    display: flex;
    gap: var(--e2a-gap, 12px) ;
    margin-top: 16px;
  }
`;
class E2AEditor extends s {
  constructor() {
    super();
    this._baseline = null;
    this._working = null;
    this.existing = false;
    this.externalDirty = false;
    this.entityDomainList = ENTITY_DOMAIN_LIST;
    this.customCommonServiceDataKeys = CUSTOM_COMMON_SERVICE_DATA_KEYS;
    this.prefillServiceData = PREFILL_SERVICE_DATA;
    this._cachedEntities = null;
    this._entityCacheError = null;
    this._showEntitySelector = false;
    this._showCommonParamSelector = true;
    this._mergedServiceDataKeys = this._computeMergedServiceDataKeys();
    this._sdCursorStart = 0;
    this._sdCursorEnd = 0;
    this._boundRejectionHandler = this._handleUnhandledRejection.bind(this);
  }
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("unhandledrejection", this._boundRejectionHandler);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._testMessageTimer);
    window.removeEventListener("unhandledrejection", this._boundRejectionHandler);
  }
  async _fetchAndCacheEntities() {
    if (!this.hass || this._cachedEntities)
      return;
    const entityDomainList = Array.isArray(this.entityDomainList) && this.entityDomainList.length ? this.entityDomainList : ENTITY_DOMAIN_LIST;
    const timeout = new Promise(
      (_2, reject) => setTimeout(() => reject(new Error("Timeout")), 5e3)
    );
    const fetchEntities = (async () => {
      const entities = Object.keys(this.hass.states).filter((entity_id) => {
        const domain = entity_id.split(".")[0];
        return entityDomainList.includes(domain);
      });
      return entities;
    })();
    try {
      const entities = await Promise.race([fetchEntities, timeout]);
      this._cachedEntities = entities;
      this._entityCacheError = null;
      logger.info(`E2AEditor: Cached ${entities.length} entities from ${entityDomainList.length} domains`);
      this.requestUpdate();
    } catch (err) {
      if (err.message === "Timeout") {
        logger.error("Entity list fetch timed out after 5 seconds");
        this._entityCacheError = "Fetching of entity list from HomeAssistant failed - restart editor to retry";
      } else {
        logger.error("Failed to cache entities:", err);
        this._entityCacheError = "Failed to load entities - restart editor to retry";
      }
      this._cachedEntities = null;
      this.requestUpdate();
    }
  }
  _handleUnhandledRejection(event) {
    var _a2, _b, _c, _d, _e, _f, _g;
    if (((_b = (_a2 = event.reason) == null ? void 0 : _a2.error) == null ? void 0 : _b.code) === 3 && ((_d = (_c = event.reason) == null ? void 0 : _c.error) == null ? void 0 : _d.message) === "Connection lost") {
      logger.error("WebSocket connection lost. Ignoring to prevent page crash.");
      event.preventDefault();
      return;
    }
    if (((_e = event.reason) == null ? void 0 : _e.type) === "result" && ((_f = event.reason) == null ? void 0 : _f.success) === false && ((_g = event.reason) == null ? void 0 : _g.error)) {
      event.preventDefault();
      return;
    }
  }
  _renderSwitch(checked, disabled, onChange) {
    if (customElements.get("ha-switch")) {
      return x`
        <ha-switch
          .checked=${checked}
          ?disabled=${disabled}
          @change=${onChange}>
        </ha-switch>
      `;
    }
    return x`
      <input
        class="e2a-fallback-switch"
        type="checkbox"
        .checked=${checked}
        ?disabled=${disabled}
        @change=${onChange}
      />
    `;
  }
  updated(changedProps) {
    if (changedProps.has("draft")) {
      logger.debug("E2AEditor: draft changed, existing:", this.existing, "baseline exists:", !!this._baseline);
      if (!this._baseline) {
        logger.debug("E2AEditor: initializing baseline and working state from draft:", this.draft);
        this._baseline = structuredClone(this.draft);
        this._working = structuredClone(this.draft);
      }
    }
    if (changedProps.has("entityDomainList")) {
      this._cachedEntities = null;
      this._entityCacheError = null;
    }
    if (changedProps.has("customCommonServiceDataKeys")) {
      this._mergedServiceDataKeys = this._computeMergedServiceDataKeys();
    }
    if (changedProps.has("hass") && this.hass && !this._cachedEntities) {
      this._fetchAndCacheEntities();
    }
  }
  _isDirty() {
    return JSON.stringify(this._working) !== JSON.stringify(this._baseline);
  }
  _getUniqueValues(field) {
    if (!this.collection || !Array.isArray(this.collection)) {
      logger.debug(`_getUniqueValues(${field}): no collection`);
      return [];
    }
    const values = this.collection.map((item) => item[field]).filter((v2) => v2 && v2 !== "").filter((v2, i2, arr) => arr.indexOf(v2) === i2).sort();
    const result = values.map((v2) => ({ label: v2, value: v2 }));
    return result;
  }
  _computeMergedServiceDataKeys() {
    const keyTemplates = [
      {
        key: "*|light.turn_on",
        options: [
          { label: "brightness (0\u2013255)", value: "brightness", default: 128 },
          { label: "brightness_pct (0\u2013100)", value: "brightness_pct", default: 50 },
          { label: "rgb_color [R,G,B]", value: "rgb_color", default: [255, 255, 255] },
          { label: "color_temp (153\u2013500)", value: "color_temp", default: 300 },
          { label: "transition (seconds)", value: "transition", default: 1 }
        ]
      },
      {
        key: "*|light.toggle",
        options: [
          { label: "brightness (0\u2013255)", value: "brightness", default: 128 },
          { label: "brightness_pct (0\u2013100)", value: "brightness_pct", default: 50 },
          { label: "rgb_color [R,G,B]", value: "rgb_color", default: [255, 255, 255] },
          { label: "color_temp (153\u2013500)", value: "color_temp", default: 300 },
          { label: "transition (seconds)", value: "transition", default: 1 }
        ]
      },
      {
        key: "*|fan.turn_on",
        options: [
          { label: "percentage (0\u2013100)", value: "percentage", default: 50 },
          { label: "preset_mode (string)", value: "preset_mode", default: "auto" }
        ]
      },
      {
        key: "*|fan.set_percentage",
        options: [
          { label: "percentage (0\u2013100)", value: "percentage", default: 50 }
        ]
      },
      {
        key: "*|fan.increase_speed",
        options: [
          { label: "percentage_step (0\u2013100)", value: "percentage_step", default: 10 }
        ]
      },
      {
        key: "*|fan.decrease_speed",
        options: [
          { label: "percentage_step (0\u2013100)", value: "percentage_step", default: 10 }
        ]
      },
      {
        key: "*|fan.oscillate",
        options: [
          { label: "oscillating (true/false)", value: "oscillating", default: true }
        ]
      },
      {
        key: "*|fan.set_direction",
        options: [
          { label: "direction (forward/reverse)", value: "direction", default: "forward" }
        ]
      },
      {
        key: "*|cover.set_cover_position",
        options: [
          { label: "position (0\u2013100)", value: "position", default: 50 }
        ]
      },
      {
        key: "*|media_player.volume_set",
        options: [
          { label: "volume_level (0\u20131)", value: "volume_level", default: 0.5 }
        ]
      },
      {
        key: "*|media_player.media_seek",
        options: [
          { label: "seek_position (seconds)", value: "seek_position", default: 0 }
        ]
      },
      {
        key: "*|climate.set_temperature",
        options: [
          { label: "temperature (\xB0C)", value: "temperature", default: 21 },
          { label: "target_temp_low (\xB0C)", value: "target_temp_low", default: 19 },
          { label: "target_temp_high (\xB0C)", value: "target_temp_high", default: 23 }
        ]
      },
      {
        key: "*|climate.set_hvac_mode",
        options: [
          { label: "hvac_mode (heat/cool/auto/off)", value: "hvac_mode", default: "auto" }
        ]
      },
      {
        key: "*|climate.set_fan_mode",
        options: [
          { label: "fan_mode (string)", value: "fan_mode", default: "auto" }
        ]
      },
      {
        key: "*|script.turn_on",
        options: [
          { label: "variables (object)", value: "variables", default: {} }
        ]
      },
      {
        key: "*|scene.turn_on",
        options: [
          { label: "transition (seconds)", value: "transition", default: 1 }
        ]
      }
    ];
    if (this.customCommonServiceDataKeys && typeof this.customCommonServiceDataKeys === "object") {
      for (const customKey in this.customCommonServiceDataKeys) {
        if (Object.prototype.hasOwnProperty.call(this.customCommonServiceDataKeys, customKey)) {
          keyTemplates.push({
            key: customKey,
            options: this.customCommonServiceDataKeys[customKey]
          });
        }
      }
    }
    return keyTemplates;
  }
  _getCommonServiceDataKeys() {
    var _a2, _b, _c, _d;
    const entity = ((_a2 = this._working) == null ? void 0 : _a2.entity) || ((_b = this.draft) == null ? void 0 : _b.entity) || "";
    const service = ((_c = this._working) == null ? void 0 : _c.service) || ((_d = this.draft) == null ? void 0 : _d.service) || "";
    if (!service)
      return [];
    const searchKey = `${entity}|${service}`;
    function wildcardToRegex(pattern) {
      return new RegExp("^" + pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
    }
    const matches = this._mergedServiceDataKeys.filter((t2) => wildcardToRegex(t2.key).test(searchKey));
    let options = [];
    for (const match of matches) {
      options = options.concat(match.options);
    }
    if (!options.some((o2) => o2.value === "{}")) {
      options.unshift({ label: "(clear)", value: "{}" });
    }
    return options;
  }
  _getPrefillServiceData(entity, service) {
    const searchKey = `${entity}|${service}`;
    function wildcardToRegex(pattern) {
      return new RegExp("^" + pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
    }
    const prefillServiceData = this.prefillServiceData;
    if (prefillServiceData && typeof prefillServiceData === "object" && !Array.isArray(prefillServiceData)) {
      const keys = Object.keys(prefillServiceData);
      const matches = keys.filter((k2) => wildcardToRegex(k2).test(searchKey));
      if (matches.length === 0)
        return void 0;
      return prefillServiceData[matches[matches.length - 1]];
    }
    if (Array.isArray(prefillServiceData)) {
      for (const t2 of prefillServiceData) {
        const regex = wildcardToRegex(t2.key);
        logger.info(`[Prefill Debug] Pattern: ${t2.key}, Regex: ${regex}, SearchKey: ${searchKey}, Match: ${regex.test(searchKey)}`);
      }
      const matches = prefillServiceData.filter((t2) => wildcardToRegex(t2.key).test(searchKey));
      logger.info(`[Prefill Debug] Matches found: ${matches.length}`);
      if (matches.length === 0)
        return void 0;
      return matches[matches.length - 1].value;
    }
    logger.info(`[Prefill Debug] Direct lookup for key: ${searchKey}, Found: ${prefillServiceData == null ? void 0 : prefillServiceData[searchKey]}`);
    return prefillServiceData == null ? void 0 : prefillServiceData[searchKey];
  }
  async _resolveNativeInputElement(field) {
    var _a2, _b, _c;
    if (!field)
      return null;
    let ni = field.inputElement || field._inputElement;
    if (ni && typeof ni.then === "function") {
      try {
        ni = await ni;
      } catch {
        ni = null;
      }
    }
    if (ni)
      return ni;
    const nested = (_a2 = field.renderRoot) == null ? void 0 : _a2.querySelector("ha-textfield, mwc-textfield");
    if (nested) {
      let nni = nested.inputElement || nested._inputElement;
      if (nni && typeof nni.then === "function") {
        try {
          nni = await nni;
        } catch {
          nni = null;
        }
      }
      if (nni)
        return nni;
      return ((_b = nested.renderRoot) == null ? void 0 : _b.querySelector("textarea, input")) || null;
    }
    return ((_c = field.renderRoot) == null ? void 0 : _c.querySelector("textarea, input")) || null;
  }
  _clearServiceDataValidation() {
    var _a2, _b, _c, _d, _e;
    const serviceDataField = (_a2 = this.shadowRoot) == null ? void 0 : _a2.querySelector("#service-data-input");
    if (serviceDataField) {
      if ("invalid" in serviceDataField)
        serviceDataField.invalid = false;
      if ("validationMessage" in serviceDataField)
        serviceDataField.validationMessage = "";
      if ("helperPersistent" in serviceDataField)
        serviceDataField.helperPersistent = false;
      const nativeInput = serviceDataField.inputElement || serviceDataField._inputElement || ((_b = serviceDataField.renderRoot) == null ? void 0 : _b.querySelector("textarea, input"));
      (_c = nativeInput == null ? void 0 : nativeInput.setCustomValidity) == null ? void 0 : _c.call(nativeInput, "");
      (_d = nativeInput == null ? void 0 : nativeInput.reportValidity) == null ? void 0 : _d.call(nativeInput);
      (_e = serviceDataField.reportValidity) == null ? void 0 : _e.call(serviceDataField);
    }
  }
  _setServiceDataValidation(field, invalid, message = "") {
    var _a2, _b, _c, _d;
    if (!field)
      return;
    if ("invalid" in field)
      field.invalid = invalid;
    if ("validationMessage" in field)
      field.validationMessage = message;
    if ("helperPersistent" in field)
      field.helperPersistent = invalid;
    const nativeInput = field.inputElement || field._inputElement || ((_a2 = field.renderRoot) == null ? void 0 : _a2.querySelector("textarea, input"));
    (_b = nativeInput == null ? void 0 : nativeInput.setCustomValidity) == null ? void 0 : _b.call(nativeInput, message);
    (_c = field.reportValidity) == null ? void 0 : _c.call(field);
    (_d = nativeInput == null ? void 0 : nativeInput.reportValidity) == null ? void 0 : _d.call(nativeInput);
  }
  setActive(value) {
    this._change("active", value);
  }
  _change(field, value) {
    var _a2, _b, _c, _d;
    if (field === "entity") {
      const oldDomain = (_b = (_a2 = this._working) == null ? void 0 : _a2.entity) == null ? void 0 : _b.split(".")[0];
      const newDomain = value == null ? void 0 : value.split(".")[0];
      if (oldDomain && oldDomain !== newDomain && this._working.service) {
        this._working = { ...this._working, entity: value, service: "", service_data: {} };
        this.dispatchEvent(new CustomEvent("draft-changed", {
          detail: { field: "entity", value },
          bubbles: true,
          composed: true
        }));
        this.dispatchEvent(new CustomEvent("draft-changed", {
          detail: { field: "service", value: "" },
          bubbles: true,
          composed: true
        }));
        this.dispatchEvent(new CustomEvent("draft-changed", {
          detail: { field: "service_data", value: {} },
          bubbles: true,
          composed: true
        }));
        this.requestUpdate();
        setTimeout(() => this._clearServiceDataValidation(), 0);
        return;
      }
    }
    if (field === "service") {
      const entity = ((_c = this._working) == null ? void 0 : _c.entity) || ((_d = this.draft) == null ? void 0 : _d.entity) || "";
      const prefill = this._getPrefillServiceData(entity, value);
      let serviceData = {};
      if (prefill) {
        try {
          serviceData = JSON.parse(prefill);
        } catch (e2) {
          logger.error(`E2AEditor: Failed to parse prefill data for ${entity}|${value}`, e2);
        }
      }
      this._working = { ...this._working, service: value, service_data: serviceData };
      this.dispatchEvent(new CustomEvent("draft-changed", {
        detail: { field: "service", value },
        bubbles: true,
        composed: true
      }));
      this.dispatchEvent(new CustomEvent("draft-changed", {
        detail: { field: "service_data", value: serviceData },
        bubbles: true,
        composed: true
      }));
      this.requestUpdate();
      setTimeout(() => this._clearServiceDataValidation(), 0);
      return;
    }
    this._working[field] = value;
    this.dispatchEvent(new CustomEvent("draft-changed", {
      detail: { field, value },
      bubbles: true,
      composed: true
    }));
    this.requestUpdate();
  }
  _addServiceDataKey(selection) {
    var _a2;
    if (!selection || selection === "{}") {
      this._change("service_data", {});
      setTimeout(() => this._clearServiceDataValidation(), 0);
      return;
    }
    const template = this._getCommonServiceDataKeys().find((k2) => k2.value === selection);
    if (template && template.default !== void 0) {
      const newData = { ...(_a2 = this.draft.service_data) != null ? _a2 : {}, [selection]: template.default };
      this._change("service_data", newData);
      setTimeout(() => this._clearServiceDataValidation(), 0);
    }
  }
  _clearTestMessage() {
    clearTimeout(this._testMessageTimer);
    this._testMessageTimer = void 0;
    this._testMessage = "";
    this._testMessagePinned = false;
  }
  _toggleTestMessage() {
    if (!this._testMessage)
      return;
    if (this._testMessagePinned) {
      this._clearTestMessage();
    } else {
      clearTimeout(this._testMessageTimer);
      this._testMessagePinned = true;
    }
  }
  async _onTestAction() {
    var _a2, _b, _c, _d, _e, _f;
    if (this._testing || this.disabled || ((_a2 = this.draft) == null ? void 0 : _a2.replay_only))
      return;
    this._clearTestMessage();
    try {
      const field = (_b = this.shadowRoot) == null ? void 0 : _b.querySelector("#service-data-input");
      const raw = field == null ? void 0 : field.value;
      const serviceData = raw === void 0 ? (_d = (_c = this._working) == null ? void 0 : _c.service_data) != null ? _d : {} : !raw.trim() || raw.trim() === '""' ? {} : JSON.parse(raw);
      if (!serviceData || typeof serviceData !== "object" || Array.isArray(serviceData)) {
        throw new Error("Service data must be a JSON object.");
      }
      if (!((_e = this._working) == null ? void 0 : _e.entity) || !((_f = this._working) == null ? void 0 : _f.service)) {
        throw new Error("Entity and Service are required to test an action.");
      }
      this._testing = true;
      await this.hass.callWS({
        type: "event2action/test_action",
        entity: this._working.entity,
        service: this._working.service,
        service_data: structuredClone(serviceData)
      });
      this._testMessage = "Action call completed.";
    } catch (err) {
      this._testMessage = `Test failed: ${err.message || "Action call failed"}`;
    } finally {
      this._testing = false;
      this._testMessageTimer = setTimeout(() => this._clearTestMessage(), 5e3);
    }
  }
  _onSave() {
    logger.info("Save clicked");
    this.dispatchEvent(
      new CustomEvent("save", {
        bubbles: true,
        composed: true
      })
    );
  }
  _onCancel() {
    logger.info("Cancel clicked");
    this.dispatchEvent(
      new CustomEvent("cancel", {
        bubbles: true,
        composed: true
      })
    );
  }
  _onDelete() {
    logger.info("Delete clicked");
    this.dispatchEvent(
      new CustomEvent("delete", {
        bubbles: true,
        composed: true
      })
    );
  }
  _smartInsertEntityId(value, selectionStart, selectionEnd, entityId) {
    if (selectionStart === selectionEnd) {
      let openQuote = value.lastIndexOf('"', selectionStart - 1);
      let closeQuote = value.indexOf('"', selectionStart);
      if (openQuote !== -1 && closeQuote !== -1 && openQuote < selectionStart && selectionStart <= closeQuote) {
        const before2 = value.slice(0, openQuote + 1);
        const after2 = value.slice(closeQuote);
        const newValue2 = before2 + entityId + after2;
        const newCursor = before2.length + entityId.length;
        return { newValue: newValue2, newCursor };
      }
    }
    const structural = /[\[\]\{\}:,]/g;
    let left = selectionStart - 1;
    let right = selectionEnd;
    while (left >= 0 && !structural.test(value[left]))
      left--;
    while (right < value.length && !structural.test(value[right]))
      right++;
    let before = value.slice(0, left + 1);
    let after = value.slice(right);
    let region = value.slice(left + 1, right);
    let trimmed = region.trim();
    let newRegion;
    if (/^".*"$/.test(trimmed)) {
      newRegion = '"' + entityId + '"';
    } else {
      newRegion = '"' + entityId + '"';
    }
    let newValue = before + " " + newRegion + " " + after;
    newValue = newValue.replace(/ +/g, " ");
    const cursor = (before + ' "' + entityId + '"').length;
    return {
      newValue,
      newCursor: cursor
    };
  }
  render() {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
    if (!this.hass || !this.draft) {
      return x`<div>Loading... (hass: ${!!this.hass}, draft: ${!!this.draft})</div>`;
    }
    if (!this._working) {
      this._working = structuredClone(this.draft);
    }
    const entityDomainList = Array.isArray(this.entityDomainList) && this.entityDomainList.length ? this.entityDomainList : ENTITY_DOMAIN_LIST;
    return x`
        ${this._entityCacheError && !this.draft.replay_only ? x`
          <div class="row">
            <ha-alert alert-type="warning">
              ${this._entityCacheError}
            </ha-alert>
          </div>
        ` : ""}
        <div class="row">
          ${this.draft.replay_only ? x`
            <p>Save this IR command without running an action when received. IR transmission is not available yet.</p>
          ` : x`
          <div class="row-4">
            <ha-selector
              .hass=${this.hass}
              .selector=${this._cachedEntities ? { entity: { include_entities: this._cachedEntities } } : { entity: { domain: entityDomainList } }}
              .value=${(_b = (_a2 = this._working) == null ? void 0 : _a2.entity) != null ? _b : ""}
              ?disabled=${this.disabled}
              @value-changed=${(e2) => this._change("entity", e2.detail.value)}
              .label=${"Entity"}
            ></ha-selector>

          </div>
          <div class="row-1-2-1">
            <ha-selector
              .hass=${this.hass}
              .label=${"Service"}
              .value=${(_d = (_c = this._working) == null ? void 0 : _c.service) != null ? _d : ""}
              .selector=${{
      select: {
        options: (() => {
          var _a3, _b2;
          const domain = (_b2 = (_a3 = this._working) == null ? void 0 : _a3.entity) == null ? void 0 : _b2.split(".")[0];
          if (!domain || !this.hass.services[domain])
            return [];
          const coreServices = ["turn_on", "turn_off", "toggle", "reload"];
          return Object.keys(this.hass.services[domain]).filter((s2) => domain !== "script" || coreServices.includes(s2)).map((s2) => `${domain}.${s2}`);
        })(),
        custom_value: true
      }
    }}
              ?disabled=${this.disabled}
              @value-changed=${(e2) => this._change("service", e2.detail.value)}
            ></ha-selector>
            <ha-input
              id="service-data-input"
              label="Service data (JSON, optional)"
              .value=${(() => {
      var _a3, _b2;
      try {
        return JSON.stringify((_b2 = (_a3 = this._working) == null ? void 0 : _a3.service_data) != null ? _b2 : {});
      } catch (e2) {
        logger.error("E2AEditor: Failed to stringify service_data", e2);
        return "{}";
      }
    })()}
              ?disabled=${this.disabled}
              @mouseup=${(e2) => {
      var _a3, _b2;
      const t2 = (_b2 = (_a3 = e2.composedPath) == null ? void 0 : _a3.call(e2)) == null ? void 0 : _b2[0];
      if ((t2 == null ? void 0 : t2.selectionStart) !== void 0) {
        this._sdCursorStart = t2.selectionStart;
        this._sdCursorEnd = t2.selectionEnd;
      }
    }}
              @keyup=${(e2) => {
      var _a3, _b2;
      const t2 = (_b2 = (_a3 = e2.composedPath) == null ? void 0 : _a3.call(e2)) == null ? void 0 : _b2[0];
      if ((t2 == null ? void 0 : t2.selectionStart) !== void 0) {
        this._sdCursorStart = t2.selectionStart;
        this._sdCursorEnd = t2.selectionEnd;
      }
    }}
              @input=${(e2) => {
      const val = e2.target.value;
      if (val.trim() === "" || val.trim() === '""') {
        this._change("service_data", {});
        e2.target.value = "";
        this._setServiceDataValidation(e2.target, false, "");
        return;
      }
      try {
        const parsed = JSON.parse(val);
        this._change("service_data", parsed);
        this._setServiceDataValidation(e2.target, false, "");
      } catch {
        this._setServiceDataValidation(e2.target, true, "Invalid JSON");
      }
    }}
            >
            </ha-input>
            ${this._getCommonServiceDataKeys().length > 1 && this._showCommonParamSelector ? x`
              <div style="display: flex; flex-direction: column; width: 100%;">
                <ha-selector
                  .hass=${this.hass}
                  .label=${"Add common parameter"}
                  .value=${""}
                  .required=${false}
                  .selector=${{
      select: {
        options: (() => {
          var _a3;
          const allowed = ["script.turn_on"];
          const currentService = (_a3 = this._working) == null ? void 0 : _a3.service;
          if (allowed.includes(currentService)) {
            return ["Select entity", ...this._getCommonServiceDataKeys().map((k2) => k2.label)];
          }
          return this._getCommonServiceDataKeys().map((k2) => k2.label);
        })(),
        custom_value: false,
        mode: "dropdown"
      }
    }}
                  ?disabled=${this.disabled}
                  @value-changed=${(e2) => {
      const label = e2.detail.value;
      if (label === "Select entity") {
        this._showEntitySelector = true;
      } else {
        const template = this._getCommonServiceDataKeys().find((k2) => k2.label === label);
        if (template && template.value) {
          this._addServiceDataKey(template.value);
        }
      }
      this._showCommonParamSelector = false;
      setTimeout(() => {
        this._showCommonParamSelector = true;
      }, 0);
    }}
                ></ha-selector>
                ${this._showEntitySelector ? x`
                  <div style="position: relative; margin-top: 8px; width: 100%;">
                    <ha-selector
                      .hass=${this.hass}
                      .label=${"Select entity to add"}
                      .value=${""}
                      .required=${true}
                      style="width: 100%;"
                      .selector=${{
      entity: { domain: entityDomainList }
    }}
                      @value-changed=${(e2) => {
      var _a3, _b2, _c2;
      const raw = (_a3 = e2.detail) == null ? void 0 : _a3.value;
      const selected = typeof raw === "string" ? raw : (raw == null ? void 0 : raw.entity_id) || (raw == null ? void 0 : raw.value) || "";
      logger.debug("E2AEditor: entity picker value-changed", { raw, selected, cursor: this._sdCursorStart });
      if (selected) {
        const currentJson = (() => {
          var _a4, _b3;
          try {
            return JSON.stringify((_b3 = (_a4 = this._working) == null ? void 0 : _a4.service_data) != null ? _b3 : {});
          } catch {
            return "{}";
          }
        })();
        const { newValue } = this._smartInsertEntityId(currentJson, this._sdCursorStart, this._sdCursorEnd, selected);
        try {
          const parsed = JSON.parse(newValue);
          this._change("service_data", parsed);
        } catch {
          const currentData = { ...(_c2 = (_b2 = this._working) == null ? void 0 : _b2.service_data) != null ? _c2 : {} };
          currentData.entity_id = selected;
          this._change("service_data", currentData);
        }
        setTimeout(() => {
          this._showEntitySelector = false;
        }, 0);
      } else {
        this._showEntitySelector = false;
      }
    }}
                    ></ha-selector>
                    <button
                      @click=${() => {
      this._showEntitySelector = false;
      setTimeout(() => {
        var _a3;
        const selector = (_a3 = this.shadowRoot) == null ? void 0 : _a3.querySelector('ha-selector[label="Add common parameter"]');
        if (selector)
          selector.value = "";
      }, 100);
    }}
                      style="position: absolute; top: 4px; right: 4px; background: #fff; border: none; border-radius: 50%; width: 24px; height: 24px; box-shadow: 0 1px 4px rgba(0,0,0,0.15); cursor: pointer; font-size: 16px; line-height: 24px; padding: 0; z-index: 10;"
                      title="Close"
                    >&#10005;</button>
                  </div>
                ` : ""}
              </div>
            ` : x`<div></div>`}
          </div>
          `}
        <div>Optional data:</div>
        <div class="row row-4">
          <ha-selector
            .hass=${this.hass}
            .label=${"Remote"}
            .value=${(_f = (_e = this._working) == null ? void 0 : _e.remote) != null ? _f : ""}
            .required=${false}
            .selector=${{
      select: {
        options: this._getUniqueValues("remote").map((i2) => i2.value),
        custom_value: true,
        mode: "dropdown"
      }
    }}
            ?disabled=${this.disabled}
            @value-changed=${(e2) => this._change("remote", e2.detail.value)}>
          </ha-selector>
          <ha-selector
            .hass=${this.hass}
            .label=${"Type"}
            .value=${(_h = (_g = this._working) == null ? void 0 : _g.type) != null ? _h : ""}
            .required=${false}
            .selector=${{
      select: {
        options: this._getUniqueValues("type").map((i2) => i2.value),
        custom_value: true,
        mode: "dropdown"
      }
    }}
            ?disabled=${this.disabled}
            @value-changed=${(e2) => this._change("type", e2.detail.value)}>
          </ha-selector>
          <ha-selector
            .hass=${this.hass}
            .label=${"Command"}
            .value=${(_l = (_k = (_i = this._working) == null ? void 0 : _i.command) != null ? _k : (_j = this._working) == null ? void 0 : _j.button) != null ? _l : ""}
            .required=${false}
            .selector=${{
      select: {
        options: this._getUniqueValues("command").map((i2) => i2.value),
        custom_value: true,
        mode: "dropdown"
      }
    }}
            ?disabled=${this.disabled}
            @value-changed=${(e2) => this._change("command", e2.detail.value)}>
          </ha-selector>

          <ha-selector
            .hass=${this.hass}
            .label=${"Channel"}
            .value=${(_n = (_m = this._working) == null ? void 0 : _m.channel) != null ? _n : ""}
            .required=${false}
            .selector=${{
      select: {
        options: this._getUniqueValues("channel").map((i2) => i2.value),
        custom_value: true,
        mode: "dropdown"
      }
    }}
            ?disabled=${this.disabled}
            @value-changed=${(e2) => this._change("channel", e2.detail.value)}>
          </ha-selector>
        </div>

        <div class="row-4">
          <div class="test-feedback" role="status" aria-live="polite">
            ${!this.draft.replay_only && this._testMessage ? x`<button type="button" @click=${this._toggleTestMessage} aria-pressed=${!!this._testMessagePinned} title=${this._testMessagePinned ? "Click to dismiss" : "Click to keep this message"}>${this._testMessage}</button>` : null}
          </div>
          <div class="buttons">
            ${!this.draft.replay_only ? x`
            <ha-button title=${"Test action runs the current action without saving,\neven when events are blocked or the mapping is disabled."} @click=${this._onTestAction} ?disabled=${this.disabled || this._testing || !((_o = this._working) == null ? void 0 : _o.entity) || !((_p = this._working) == null ? void 0 : _p.service)}>${this._testing ? "Testing..." : "Test action"}</ha-button>
            ` : null}
            <ha-button raised @click=${this._onSave} ?disabled=${!this._isDirty() && !this.externalDirty}>Save</ha-button>
            <ha-button @click=${this._onCancel}>Cancel</ha-button>
            <ha-button class="danger" @click=${this._onDelete} ?disabled=${!this.existing}>Delete</ha-button>
          </div>
        </div>
      </div>
    `;
  }
}
__publicField(E2AEditor, "properties", {
  hass: { attribute: false },
  draft: { type: Object },
  collection: { type: Array },
  entityDomainList: { type: Array },
  customCommonServiceDataKeys: { type: Object },
  prefillServiceData: { type: Object },
  _testing: { state: true },
  _testMessage: { state: true },
  _testMessagePinned: { state: true },
  _baseline: { state: true },
  _working: { state: true },
  _cachedEntities: { state: true },
  _entityCacheError: { state: true },
  disabled: { type: Boolean },
  existing: { type: Boolean },
  externalDirty: { type: Boolean },
  _showEntitySelector: { state: true },
  _showCommonParamSelector: { state: true }
});
__publicField(E2AEditor, "styles", [
  e2aTheme,
  e2aComponents,
  e2aLayout,
  e2aStyles,
  i$1`
      .test-feedback {
        display: block;
        box-sizing: border-box;
        width: 100%;
        height: 3em;
        margin: 1em 0;
        overflow: auto;
        text-align: left;
      }
      .test-feedback button {
        color: inherit;
        font: inherit;
        background: none;
        border: none;
        padding: 0;
        text-align: left;
        cursor: pointer;
      }
      .highlight {
        color: var(--primary-color);
      }
      .e2a-fallback-switch {
        width: 40px;
        height: 20px;
        accent-color: var(--primary-color);
      }
    `
]);
if (!customElements.get("e2a-editor")) {
  customElements.define("e2a-editor", E2AEditor);
}
const DEFAULT_CONFIG = {
  entity_domain_list: ENTITY_DOMAIN_LIST,
  custom_common_service_data_keys: CUSTOM_COMMON_SERVICE_DATA_KEYS,
  prefill_service_data: PREFILL_SERVICE_DATA,
  auto_unblock: AUTO_UNBLOCK,
  log_level: LOG_LEVEL
};
class Event2ActionLearningCardEditor extends s {
  constructor() {
    super();
    this.config = {};
    this._expandedSections = this._loadExpandedSections();
    this._customCommonServiceRows = this._customCommonServiceDataKeysToRows(DEFAULT_CONFIG.custom_common_service_data_keys);
    this._prefillServiceRows = this._prefillServiceDataToRows(DEFAULT_CONFIG.prefill_service_data);
    this._customCommonServiceDataKeysError = "";
    this._customCommonServiceFileStatus = "";
    this._prefillServiceDataError = "";
    this._prefillServiceFileStatus = "";
  }
  _loadExpandedSections() {
    try {
      const saved = JSON.parse(localStorage.getItem("event2action.editor.sections") || "{}");
      return {
        common: (saved == null ? void 0 : saved.common) === true,
        prefill: (saved == null ? void 0 : saved.prefill) === true
      };
    } catch (_2) {
      return { common: false, prefill: false };
    }
  }
  _onSectionToggle(section, event) {
    this._expandedSections = { ...this._expandedSections, [section]: event.currentTarget.open };
    try {
      localStorage.setItem("event2action.editor.sections", JSON.stringify(this._expandedSections));
    } catch (_2) {
    }
  }
  setConfig(config) {
    this.config = {
      ...DEFAULT_CONFIG,
      ...config || {}
    };
    this._customCommonServiceRows = this._customCommonServiceDataKeysToRows(this.config.custom_common_service_data_keys);
    this._prefillServiceRows = this._prefillServiceDataToRows(this.config.prefill_service_data);
  }
  _formatJson(value) {
    return JSON.stringify(value != null ? value : {}, null, 2);
  }
  _dispatchConfig(nextConfig) {
    this.config = nextConfig;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: nextConfig },
      bubbles: true,
      composed: true
    }));
  }
  _setConfigValue(key, value) {
    this._dispatchConfig({
      ...this.config,
      [key]: value
    });
  }
  _onDomainsChanged(event) {
    const domains = Array.from(event.target.selectedOptions || []).map((option) => option.value).filter(Boolean);
    this._setConfigValue("entity_domain_list", domains);
  }
  _onDomainsSelectorChanged(event) {
    var _a2;
    const value = (_a2 = event.detail) == null ? void 0 : _a2.value;
    this._setConfigValue(
      "entity_domain_list",
      Array.isArray(value) ? value.filter(Boolean) : []
    );
  }
  _getAvailableDomains(selectedDomains = []) {
    var _a2, _b;
    const domains = /* @__PURE__ */ new Set([
      ...DEFAULT_CONFIG.entity_domain_list,
      ...selectedDomains || []
    ]);
    Object.keys(((_a2 = this.hass) == null ? void 0 : _a2.services) || {}).forEach((domain) => {
      if (domain)
        domains.add(domain);
    });
    Object.keys(((_b = this.hass) == null ? void 0 : _b.states) || {}).forEach((entityId) => {
      const domain = entityId.split(".")[0];
      if (domain)
        domains.add(domain);
    });
    return Array.from(domains).sort((a2, b) => a2.localeCompare(b));
  }
  _renderDomainSelector(selectedDomains) {
    const selected = Array.isArray(selectedDomains) ? selectedDomains : [];
    const options = this._getAvailableDomains(selected).map((domain) => ({
      value: domain,
      label: domain
    }));
    if (customElements.get("ha-selector")) {
      return x`
        <ha-selector
          .hass=${this.hass}
          .selector=${{
        select: {
          multiple: true,
          mode: "dropdown",
          options
        }
      }}
          .value=${selected}
          @value-changed=${this._onDomainsSelectorChanged}
        ></ha-selector>
      `;
    }
    return x`
      <select
        multiple
        size=${Math.min(Math.max(options.length, 5), 12)}
        .value=${selected[0] || ""}
        @change=${this._onDomainsChanged}
      >
        ${options.map((option) => x`
          <option
            value=${option.value}
            ?selected=${selected.includes(option.value)}
          >
            ${option.label}
          </option>
        `)}
      </select>
    `;
  }
  _customCommonServiceDataKeysToRows(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return [];
    }
    return Object.entries(value).map(([pattern, parameters]) => {
      const [entityPattern, service] = this._splitEntityServicePattern(pattern);
      return {
        entityPattern,
        service,
        parametersText: this._formatParameterArray(parameters)
      };
    });
  }
  _prefillServiceDataToRows(value) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return [];
    }
    return Object.entries(value).map(([pattern, prefill]) => {
      const [entityPattern, service] = this._splitEntityServicePattern(pattern);
      return {
        entityPattern,
        service,
        prefillText: this._formatPrefillJson(prefill)
      };
    });
  }
  _splitEntityServicePattern(pattern) {
    const text = String(pattern || "");
    const separatorIndex = text.indexOf("|");
    if (separatorIndex === -1) {
      return ["", text];
    }
    return [
      text.slice(0, separatorIndex),
      text.slice(separatorIndex + 1)
    ];
  }
  _formatInlineJson(value) {
    return JSON.stringify(value != null ? value : {});
  }
  _formatParameterArray(value) {
    const parameters = Array.isArray(value) ? value : [];
    return JSON.stringify(parameters.map((parameter) => parameter && typeof parameter === "object" && !Array.isArray(parameter) ? parameter : {}));
  }
  _formatPrefillJson(value) {
    if (typeof value !== "string") {
      return this._formatInlineJson(value && typeof value === "object" && !Array.isArray(value) ? value : {});
    }
    try {
      return this._formatInlineJson(JSON.parse(value));
    } catch {
      return value;
    }
  }
  _buildCustomCommonServiceDataKeys(rows) {
    const nextValue = {};
    const errors = [];
    rows.forEach((row, index) => {
      const entityPattern = String(row.entityPattern || "").trim();
      const service = String(row.service || "").trim();
      const parametersText = String(row.parametersText || "").trim();
      const isBlank = !entityPattern && !service && !parametersText;
      if (isBlank) {
        return;
      }
      if (!entityPattern || !service || !parametersText) {
        errors.push(`Block ${index + 1}: entity pattern, service, and parameters JSON are required.`);
        return;
      }
      let parameters;
      try {
        parameters = JSON.parse(parametersText);
      } catch (error) {
        errors.push(`Block ${index + 1}: ${error.message}`);
        return;
      }
      if (!Array.isArray(parameters)) {
        errors.push(`Block ${index + 1}: parameters JSON must be an array.`);
        return;
      }
      const invalidParameterIndex = parameters.findIndex((parameter) => !parameter || typeof parameter !== "object" || Array.isArray(parameter) || !String(parameter.label || "").trim() || !String(parameter.value || "").trim());
      if (invalidParameterIndex !== -1) {
        errors.push(`Block ${index + 1}: parameter ${invalidParameterIndex + 1} needs label and value.`);
        return;
      }
      const pattern = `${entityPattern}|${service}`;
      nextValue[pattern] = parameters;
    });
    return { value: nextValue, error: errors.join(" ") };
  }
  _setCustomCommonServiceRows(rows) {
    this._customCommonServiceRows = rows;
    const result = this._buildCustomCommonServiceDataKeys(rows);
    this._customCommonServiceDataKeysError = result.error;
    if (!result.error) {
      this._setConfigValue("custom_common_service_data_keys", result.value);
    }
  }
  _buildPrefillServiceData(rows) {
    const nextValue = {};
    const errors = [];
    rows.forEach((row, index) => {
      const entityPattern = String(row.entityPattern || "").trim();
      const service = String(row.service || "").trim();
      const prefillText = String(row.prefillText || "").trim();
      const isBlank = !entityPattern && !service && !prefillText;
      if (isBlank) {
        return;
      }
      if (!entityPattern || !service || !prefillText) {
        errors.push(`Block ${index + 1}: entity pattern, service, and prefill JSON are required.`);
        return;
      }
      let prefill;
      try {
        prefill = JSON.parse(prefillText);
      } catch (error) {
        errors.push(`Block ${index + 1}: ${error.message}`);
        return;
      }
      if (!prefill || typeof prefill !== "object" || Array.isArray(prefill)) {
        errors.push(`Block ${index + 1}: prefill JSON must be an object.`);
        return;
      }
      nextValue[`${entityPattern}|${service}`] = this._formatInlineJson(prefill);
    });
    return { value: nextValue, error: errors.join(" ") };
  }
  _setPrefillServiceRows(rows) {
    this._prefillServiceRows = rows;
    const result = this._buildPrefillServiceData(rows);
    this._prefillServiceDataError = result.error;
    if (!result.error) {
      this._setConfigValue("prefill_service_data", result.value);
    }
  }
  _onCustomCommonServiceRowChanged(index, key, value) {
    const rows = this._customCommonServiceRows.map((row, rowIndex) => rowIndex === index ? { ...row, [key]: value } : row);
    this._setCustomCommonServiceRows(rows);
  }
  _onPrefillServiceRowChanged(index, key, value) {
    const rows = this._prefillServiceRows.map((row, rowIndex) => rowIndex === index ? { ...row, [key]: value } : row);
    this._setPrefillServiceRows(rows);
  }
  _addCustomCommonServiceRow() {
    this._customCommonServiceRows = [
      ...this._customCommonServiceRows,
      {
        entityPattern: "",
        service: "",
        parametersText: '[{"label":"","value":"","default":""}]'
      }
    ];
  }
  _addPrefillServiceRow() {
    this._prefillServiceRows = [
      ...this._prefillServiceRows,
      {
        entityPattern: "",
        service: "",
        prefillText: "{}"
      }
    ];
  }
  _removeCustomCommonServiceRow(index) {
    this._setCustomCommonServiceRows(
      this._customCommonServiceRows.filter((_2, rowIndex) => rowIndex !== index)
    );
  }
  _removePrefillServiceRow(index) {
    this._setPrefillServiceRows(
      this._prefillServiceRows.filter((_2, rowIndex) => rowIndex !== index)
    );
  }
  _exportCustomCommonServiceJson() {
    const result = this._buildCustomCommonServiceDataKeys(this._customCommonServiceRows);
    this._customCommonServiceDataKeysError = result.error;
    if (result.error) {
      this._customCommonServiceFileStatus = "";
      return;
    }
    const json = JSON.stringify(result.value, null, 2);
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, -5);
    const filename = `event2action_service_parameters_${timestamp}.json`;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
    this._customCommonServiceFileStatus = `Exported ${filename}.`;
  }
  _importCustomCommonServiceJson() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.onchange = async (event) => {
      var _a2;
      const file = (_a2 = event.target.files) == null ? void 0 : _a2[0];
      if (!file)
        return;
      try {
        const text = await file.text();
        const value = JSON.parse(text);
        if (!value || typeof value !== "object" || Array.isArray(value)) {
          throw new Error("Expected a JSON object keyed by entity/service patterns.");
        }
        const rows = this._customCommonServiceDataKeysToRows(value);
        const result = this._buildCustomCommonServiceDataKeys(rows);
        if (result.error) {
          throw new Error(result.error);
        }
        this._customCommonServiceFileStatus = `Imported ${file.name}.`;
        this._setCustomCommonServiceRows(rows);
      } catch (error) {
        this._customCommonServiceFileStatus = "";
        this._customCommonServiceDataKeysError = error.message;
      }
    };
    input.click();
  }
  _exportPrefillServiceJson() {
    const result = this._buildPrefillServiceData(this._prefillServiceRows);
    this._prefillServiceDataError = result.error;
    if (result.error) {
      this._prefillServiceFileStatus = "";
      return;
    }
    const json = JSON.stringify(result.value, null, 2);
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, -5);
    const filename = `event2action_prefill_service_data_${timestamp}.json`;
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(url);
    this._prefillServiceFileStatus = `Exported ${filename}.`;
  }
  _importPrefillServiceJson() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.onchange = async (event) => {
      var _a2;
      const file = (_a2 = event.target.files) == null ? void 0 : _a2[0];
      if (!file)
        return;
      try {
        const text = await file.text();
        const value = JSON.parse(text);
        if (!value || typeof value !== "object" || Array.isArray(value)) {
          throw new Error("Expected a JSON object keyed by entity/service patterns.");
        }
        const rows = this._prefillServiceDataToRows(value);
        const result = this._buildPrefillServiceData(rows);
        if (result.error) {
          throw new Error(result.error);
        }
        this._prefillServiceFileStatus = `Imported ${file.name}.`;
        this._setPrefillServiceRows(rows);
      } catch (error) {
        this._prefillServiceFileStatus = "";
        this._prefillServiceDataError = error.message;
      }
    };
    input.click();
  }
  _renderCustomCommonServiceDataTable(rows) {
    return x`
      <div class="combo-list">
        ${rows.length ? rows.map((row, index) => x`
          <div class="combo-block">
            <div class="combo-head">
              <label class="combo-field">
                <span>Entity pattern</span>
                <input
                  type="text"
                  placeholder="*dimmer_control"
                  .value=${row.entityPattern || ""}
                  @input=${(event) => this._onCustomCommonServiceRowChanged(index, "entityPattern", event.target.value)}
                  aria-label="Entity pattern"
                />
              </label>
              <label class="combo-field">
                <span>Service pattern</span>
                <input
                  type="text"
                  placeholder="script.*"
                  .value=${row.service || ""}
                  @input=${(event) => this._onCustomCommonServiceRowChanged(index, "service", event.target.value)}
                  aria-label="Service pattern"
                />
              </label>
            </div>
            <label class="combo-body combo-field">
              <span>Parameters JSON</span>
              <textarea
                rows="3"
                placeholder='[{"label":"steps","value":"steps","default":5}]'
                .value=${row.parametersText || ""}
                @input=${(event) => this._onCustomCommonServiceRowChanged(index, "parametersText", event.target.value)}
                aria-label="Parameters JSON array"
              ></textarea>
            </label>
            <button
              type="button"
              class="icon-button"
              title="Remove service parameter block"
              @click=${() => this._removeCustomCommonServiceRow(index)}
            >x</button>
          </div>
        `) : x`
          <div class="empty-table">No custom parameters configured.</div>
        `}
      </div>

      <div class="config-actions">
        <button
          type="button"
          @click=${() => this._addCustomCommonServiceRow()}
        >
          Add
        </button>
        <button
          type="button"
          @click=${() => this._exportCustomCommonServiceJson()}
        >
          Export JSON
        </button>
        <button
          type="button"
          @click=${() => this._importCustomCommonServiceJson()}
        >
          Import JSON
        </button>
      </div>
      ${this._customCommonServiceFileStatus ? x`<small>${this._customCommonServiceFileStatus}</small>` : null}
    `;
  }
  _renderPrefillServiceDataTable(rows) {
    return x`
      <div class="combo-list">
        ${rows.length ? rows.map((row, index) => x`
          <div class="combo-block">
            <div class="combo-head">
              <label class="combo-field">
                <span>Entity pattern</span>
                <input
                  type="text"
                  placeholder="*dimmer_control"
                  .value=${row.entityPattern || ""}
                  @input=${(event) => this._onPrefillServiceRowChanged(index, "entityPattern", event.target.value)}
                  aria-label="Prefill entity pattern"
                />
              </label>
              <label class="combo-field">
                <span>Service pattern</span>
                <input
                  type="text"
                  placeholder="script.*"
                  .value=${row.service || ""}
                  @input=${(event) => this._onPrefillServiceRowChanged(index, "service", event.target.value)}
                  aria-label="Prefill service pattern"
                />
              </label>
            </div>
            <label class="combo-body combo-field">
              <span>Prefill JSON</span>
              <textarea
                rows="3"
                placeholder='{"steps":5,"bounce_at_top":false}'
                .value=${row.prefillText || ""}
                @input=${(event) => this._onPrefillServiceRowChanged(index, "prefillText", event.target.value)}
                aria-label="Prefill JSON object"
              ></textarea>
            </label>
            <button
              type="button"
              class="icon-button"
              title="Remove prefill block"
              @click=${() => this._removePrefillServiceRow(index)}
            >x</button>
          </div>
        `) : x`
          <div class="empty-table">No prefill data configured.</div>
        `}
      </div>

      <div class="config-actions">
        <button
          type="button"
          @click=${() => this._addPrefillServiceRow()}
        >
          Add
        </button>
        <button
          type="button"
          @click=${() => this._exportPrefillServiceJson()}
        >
          Export JSON
        </button>
        <button
          type="button"
          @click=${() => this._importPrefillServiceJson()}
        >
          Import JSON
        </button>
      </div>
      ${this._prefillServiceFileStatus ? x`<small>${this._prefillServiceFileStatus}</small>` : null}
    `;
  }
  _onJsonChanged(key, textKey, errorKey, event) {
    const text = event.target.value;
    this[textKey] = text;
    try {
      const parsed = JSON.parse(text || "{}");
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Expected a JSON object");
      }
      this[errorKey] = "";
      this._setConfigValue(key, parsed);
    } catch (error) {
      this[errorKey] = error.message;
    }
  }
  _renderSwitch(checked, onChange) {
    if (customElements.get("ha-switch")) {
      return x`
        <ha-switch
          .checked=${checked}
          @change=${onChange}>
        </ha-switch>
      `;
    }
    return x`
      <input
        type="checkbox"
        .checked=${checked}
        @change=${onChange}
      />
    `;
  }
  render() {
    var _a2;
    const config = {
      ...DEFAULT_CONFIG,
      ...this.config || {}
    };
    return x`
      <div class="editor">
        <label class="field">
          <span>Entity domains</span>
          ${this._renderDomainSelector(config.entity_domain_list)}
          <small>Entity domains shown by the target entity selector.</small>
        </label>

        <div class="field switch-row">
          <span>
            <span>Auto unblock</span>
            <small>Unblock when the last Event2Action card closes, after a 3-second grace period for switching views.</small>
          </span>
          ${this._renderSwitch(
      config.auto_unblock !== false,
      (event) => this._setConfigValue("auto_unblock", event.target.checked)
    )}
        </div>

        <label class="field">
          <span>Log level</span>
          <select
            .value=${String((_a2 = config.log_level) != null ? _a2 : LOG_LEVEL)}
            @change=${(event) => this._setConfigValue("log_level", Number(event.target.value))}
          >
            <option value="0">0 - off</option>
            <option value="1">1 - errors</option>
            <option value="2">2 - warnings</option>
            <option value="3">3 - info</option>
            <option value="4">4 - debug</option>
          </select>
        </label>

        <details class="advanced-section"
          ?open=${this._expandedSections.prefill}
          @toggle=${(event) => this._onSectionToggle("prefill", event)}>
          <summary>Prefill service data</summary>
          <div class="section-content">
          ${this._renderPrefillServiceDataTable(this._prefillServiceRows)}
          <small>Each block is one entity/service match. Entity and service support wildcards. Prefill JSON must be an object and is stored in the config as the matching JSON string.</small>
          ${this._prefillServiceDataError ? x`<div class="error">${this._prefillServiceDataError}</div>` : null}
          </div>
        </details>

        <details class="advanced-section"
          ?open=${this._expandedSections.common}
          @toggle=${(event) => this._onSectionToggle("common", event)}>
          <summary>Custom common service data keys</summary>
          <div class="section-content">
          ${this._renderCustomCommonServiceDataTable(this._customCommonServiceRows)}
          <small>Each block is one entity/service match. Entity and service support wildcards, for example <code>*dimmer_control</code> and <code>script.*</code>. Parameters must be a JSON array.</small>
          ${this._customCommonServiceDataKeysError ? x`<div class="error">${this._customCommonServiceDataKeysError}</div>` : null}
          </div>
        </details>
      </div>
    `;
  }
}
__publicField(Event2ActionLearningCardEditor, "properties", {
  hass: { attribute: false },
  config: { attribute: false },
  _customCommonServiceRows: { state: true },
  _prefillServiceRows: { state: true },
  _customCommonServiceDataKeysError: { state: true },
  _customCommonServiceFileStatus: { state: true },
  _prefillServiceDataError: { state: true },
  _prefillServiceFileStatus: { state: true },
  _expandedSections: { state: true }
});
__publicField(Event2ActionLearningCardEditor, "styles", i$1`
    .editor {
      display: grid;
      gap: 16px;
    }

    .field {
      display: grid;
      gap: 6px;
    }

    .advanced-section {
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      padding: 12px;
    }

    .advanced-section > summary {
      cursor: pointer;
      font-weight: 500;
    }

    .advanced-section > summary:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 4px;
    }

    .section-content {
      display: grid;
      gap: 6px;
      margin-top: 12px;
    }

    .field > span,
    .switch-row > span > span {
      font-weight: 500;
    }

    input,
    select,
    textarea {
      box-sizing: border-box;
      width: 100%;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      padding: 8px;
      font: inherit;
    }

    textarea {
      font-family: var(--code-font-family, monospace);
      resize: vertical;
    }

    button {
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      padding: 8px 10px;
      font: inherit;
      cursor: pointer;
    }

    button:hover {
      background: var(--secondary-background-color);
    }

    .combo-list {
      display: grid;
      gap: 10px;
    }

    .combo-block {
      display: grid;
      grid-template-columns: 1fr 36px;
      gap: 8px;
      align-items: start;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      padding: 8px;
    }

    .combo-head,
    .combo-body {
      grid-column: 1;
    }

    .combo-field {
      display: grid;
      gap: 4px;
    }

    .combo-field > span {
      color: var(--secondary-text-color);
      font-size: 12px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .combo-head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 8px;
    }

    .combo-body textarea {
      min-height: 76px;
    }

    .config-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .config-actions button {
      flex: 1 1 90px;
      white-space: nowrap;
    }

    .config-actions button:first-child {
      flex-grow: 0;
    }

    .add-row-button {
      justify-self: start;
    }

    .icon-button {
      grid-column: 2;
      grid-row: 1 / span 2;
      width: 36px;
      min-height: 36px;
      padding: 0;
      font-size: 18px;
      line-height: 1;
    }

    .empty-table {
      color: var(--secondary-text-color);
      border: 1px dashed var(--divider-color);
      border-radius: 4px;
      padding: 12px;
    }

    @media (max-width: 600px) {
      .combo-head {
        grid-template-columns: 1fr;
      }
    }

    small {
      color: var(--secondary-text-color);
      line-height: 1.35;
    }

    .switch-row {
      grid-template-columns: 1fr auto;
      align-items: center;
    }

    .error {
      color: var(--error-color);
      font-size: 12px;
    }
  `);
if (!customElements.get("event2action-learning-card-editor")) {
  customElements.define("event2action-learning-card-editor", Event2ActionLearningCardEditor);
}
const CARD_SETTINGS_COMMAND = "event2action/sidebar_card_config";
class Event2ActionPanel extends s {
  updated(changedProps) {
    var _a2;
    if (changedProps.has("panel") || changedProps.has("hass") && !changedProps.get("hass")) {
      this._configureCard();
    }
    if (this.hass && changedProps.has("hass") && this.hass.connection !== ((_a2 = changedProps.get("hass")) == null ? void 0 : _a2.connection)) {
      this._loadCardSettings();
    }
  }
  async _loadCardSettings() {
    try {
      this._savedConfig = await this.hass.callWS({ type: CARD_SETTINGS_COMMAND });
      this._configureCard();
    } catch {
    }
  }
  _cardConfig() {
    var _a2, _b;
    return {
      type: "custom:event2action-learning-card",
      ...(_b = (_a2 = this.panel) == null ? void 0 : _a2.config) == null ? void 0 : _b.card_config,
      ...this._savedConfig
    };
  }
  _configureCard(config = this._cardConfig()) {
    var _a2;
    (_a2 = this.renderRoot.querySelector("event2action-learning-card")) == null ? void 0 : _a2.setConfig(config);
  }
  async _openCardSettings() {
    var _a2, _b;
    await this._loadCardSettings();
    const config = this._cardConfig();
    this._draftConfig = config;
    this._settingsError = "";
    await this.updateComplete;
    const editor = this.renderRoot.querySelector("event2action-learning-card-editor");
    editor == null ? void 0 : editor.setConfig(config);
    (_a2 = this.renderRoot.querySelector("dialog")) == null ? void 0 : _a2.showModal();
    (_b = this.renderRoot.querySelector("#card-settings-title")) == null ? void 0 : _b.focus();
  }
  async _closeCardSettings() {
    var _a2, _b;
    (_a2 = this.renderRoot.querySelector("dialog")) == null ? void 0 : _a2.close();
    this._draftConfig = null;
    await this.updateComplete;
    (_b = this.renderRoot.querySelector("#card-settings-button")) == null ? void 0 : _b.focus();
  }
  async _saveCardSettings() {
    this._savingSettings = true;
    this._settingsError = "";
    try {
      this._savedConfig = await this.hass.callWS({
        type: CARD_SETTINGS_COMMAND,
        config: this._draftConfig
      });
      this._configureCard();
      this._closeCardSettings();
    } catch (err) {
      this._settingsError = err.message || "Home Assistant could not save the card settings.";
    } finally {
      this._savingSettings = false;
    }
  }
  render() {
    return x`
      <header>
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <h1>Event2Action</h1>
        <nav class="header-links" aria-label="Event2Action links">
          <button type="button" id="card-settings-button"
            @click=${this._openCardSettings} ?disabled=${!!this._draftConfig}>Card settings</button>
          ${renderNavigationLinks()}
        </nav>
      </header>
      <main>
        ${this._draftConfig ? x`
          <dialog aria-labelledby="card-settings-title"
            @cancel=${(event) => {
      event.preventDefault();
      if (!this._savingSettings)
        this._closeCardSettings();
    }}>
            <h2 id="card-settings-title" tabindex="-1">Card settings</h2>
            <event2action-learning-card-editor
              .hass=${this.hass}
              @config-changed=${(event) => {
      this._draftConfig = event.detail.config;
    }}
            ></event2action-learning-card-editor>
            ${this._settingsError ? x`<p role="alert">${this._settingsError}</p>` : null}
            <div class="settings-actions">
              <ha-button @click=${this._closeCardSettings} ?disabled=${this._savingSettings}>Cancel</ha-button>
              <ha-button @click=${this._saveCardSettings} ?disabled=${this._savingSettings}>Save</ha-button>
            </div>
          </dialog>
        ` : null}
        <event2action-learning-card .inSidebar=${true} .hass=${this.hass}>
        </event2action-learning-card>
      </main>
    `;
  }
}
__publicField(Event2ActionPanel, "properties", {
  hass: { attribute: false },
  narrow: { type: Boolean },
  panel: { attribute: false },
  _draftConfig: { state: true },
  _settingsError: { state: true },
  _savingSettings: { state: true }
});
__publicField(Event2ActionPanel, "styles", i$1`
    :host {
      display: block;
      height: 100%;
      overflow: auto;
      color: var(--primary-text-color);
      background: var(--primary-background-color);
    }
    header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      min-height: 56px;
      padding: 0 16px 0 4px;
      color: var(--app-header-text-color, var(--primary-text-color));
      background: var(--app-header-background-color, var(--card-background-color));
    }
    h1 { font-size: 20px; font-weight: 400; margin: 0 12px; }
    .header-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin-inline-start: auto;
    }
    .header-links button {
      appearance: none;
      background: none;
      border: 0;
      font: inherit;
      cursor: pointer;
    }
    .header-links :is(a, button) {
      text-decoration: underline;
      padding: 12px 8px;
      color: inherit;
      font-size: 14px;
      text-underline-offset: 3px;
    }
    .header-links :is(a, button):focus-visible {
      outline: 2px solid currentColor;
      outline-offset: 2px;
      border-radius: 4px;
    }
    main { padding: 16px; box-sizing: border-box; min-width: 0; }
    .settings-actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
    dialog {
      box-sizing: border-box;
      width: min(48rem, calc(100% - 2rem));
      max-height: calc(100dvh - 2rem);
      overflow: auto;
      padding: 20px;
      border: 0;
      border-radius: 12px;
      color: var(--primary-text-color);
      background: var(--card-background-color);
    }
    dialog h2 { margin-top: 0; }
    dialog::backdrop { background: rgb(0 0 0 / 50%); }
    event2action-learning-card { display: block; min-width: 0; }
  `);
if (!customElements.get("event2action-panel")) {
  customElements.define("event2action-panel", Event2ActionPanel);
}
const _E2ALearningCard = class extends BusyOverlayMixin(s) {
  constructor() {
    super();
    this._wideLayout = false;
    try {
      this._wideLayout = localStorage.getItem("e2a_card_wide_layout") === "true";
    } catch (_2) {
    }
    this._searchOpen = false;
    this._searchQuery = "";
    this._searchFields = [];
    this._searchStatus = "all";
    this._records = {};
    this._revision = null;
    this._backendError = "Connecting to Event2Action\u2026";
    this._unsubscribeBackend = null;
    this._backendConnection = null;
    this._connectingBackend = false;
    this._backendGeneration = 0;
    this._clientId = `e2a-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    this._lastHeartbeat = 0;
    this._awaitingBackendSnapshot = true;
    this._pageHidden = false;
    this._lastEvent = null;
    this._blockedUntil = 0;
    this._blockSeconds = DEFAULT_BLOCK_SECONDS;
    this._entityDomainList = ENTITY_DOMAIN_LIST;
    this._customCommonServiceDataKeys = CUSTOM_COMMON_SERVICE_DATA_KEYS;
    this._prefillServiceData = PREFILL_SERVICE_DATA;
    this._autoUnblock = AUTO_UNBLOCK;
    this._logLevel = LOG_LEVEL;
    this._undoLabel = "Undo last session";
    this._undoHint = "Restores the mapping to the state before starting the last learning session.";
    this._busyLabel = "Working\u2026";
    this._lockedPcc = null;
    this._learningMode = false;
    this._lastHandledEventTs = null;
    this._editorStartedAt = null;
    this._prevStoreState = null;
    this._busy = false;
    this._undoDisabled = false;
    this._resetLastEventData();
    this._blockCounter = 0;
    this._blockCounterInterval = null;
    this._savedBlockTime = null;
  }
  setConfig(config) {
    this.config = config || {};
    this._entityDomainList = this._normalizeStringList(
      this.config.entity_domain_list,
      ENTITY_DOMAIN_LIST
    );
    this._customCommonServiceDataKeys = this._normalizeObjectConfig(
      this.config.custom_common_service_data_keys,
      CUSTOM_COMMON_SERVICE_DATA_KEYS
    );
    this._prefillServiceData = this._normalizeObjectConfig(
      this.config.prefill_service_data,
      PREFILL_SERVICE_DATA
    );
    this._autoUnblock = this._normalizeBoolean(
      this.config.auto_unblock,
      AUTO_UNBLOCK
    );
    this._logLevel = this._normalizeNumber(
      this.config.log_level,
      LOG_LEVEL
    );
    setLogLevel(this._logLevel);
    const configuredBlockSeconds = this._normalizeNumber(
      this.config.default_block_seconds,
      null
    );
    if (configuredBlockSeconds !== null && configuredBlockSeconds > 0) {
      this._blockSeconds = configuredBlockSeconds;
    }
    this._connectBackend();
  }
  static getConfigElement() {
    return document.createElement("event2action-learning-card-editor");
  }
  static getStubConfig() {
    return {
      entity_domain_list: ENTITY_DOMAIN_LIST,
      custom_common_service_data_keys: CUSTOM_COMMON_SERVICE_DATA_KEYS,
      prefill_service_data: PREFILL_SERVICE_DATA,
      auto_unblock: AUTO_UNBLOCK,
      log_level: LOG_LEVEL
    };
  }
  _normalizeStringList(value, fallback) {
    if (Array.isArray(value)) {
      const entries = value.map((item) => String(item).trim()).filter(Boolean);
      return entries.length ? entries : fallback;
    }
    if (typeof value === "string") {
      const entries = value.split(",").map((item) => item.trim()).filter(Boolean);
      return entries.length ? entries : fallback;
    }
    return fallback;
  }
  _normalizeObjectConfig(value, fallback) {
    return value && typeof value === "object" ? value : fallback;
  }
  _normalizeBoolean(value, fallback) {
    if (typeof value === "boolean")
      return value;
    if (typeof value === "string") {
      if (value.toLowerCase() === "true")
        return true;
      if (value.toLowerCase() === "false")
        return false;
    }
    return fallback;
  }
  _normalizeNumber(value, fallback) {
    const numberValue = Number(value);
    return Number.isFinite(numberValue) ? numberValue : fallback;
  }
  _getRuntimeMappingEntity() {
    return "runtime";
  }
  _getSessionBackupEntity() {
    return "session_backup";
  }
  _getStepBackupEntity() {
    return "step_backup";
  }
  async _connectBackend() {
    var _a2;
    if (Date.now() < (this._nextBackendAttempt || 0))
      return;
    if (!this.isConnected || this._pageHidden || !this._cardIsVisible() || !((_a2 = this.hass) == null ? void 0 : _a2.connection) || this._connectingBackend)
      return;
    if (this._backendConnection === this.hass.connection && this._subscribedAutoUnblock === this._autoUnblock)
      return;
    const generation = ++this._backendGeneration;
    this._connectingBackend = true;
    this._awaitingBackendSnapshot = true;
    const connection = this.hass.connection;
    this._backendConnection = connection;
    this._subscribedAutoUnblock = this._autoUnblock;
    try {
      if (this._unsubscribeBackend)
        this._unsubscribeBackend();
      this._unsubscribeBackend = null;
      const unsubscribe = await connection.subscribeMessage(
        (data) => {
          if (generation === this._backendGeneration)
            this._applyBackend(data);
        },
        { type: "event2action/subscribe", auto_unblock: this._autoUnblock, client_id: this._clientId }
      );
      if (!this.isConnected || generation !== this._backendGeneration) {
        unsubscribe();
        return;
      }
      this._backendConnection = connection;
      this._unsubscribeBackend = unsubscribe;
      this._nextBackendAttempt = 0;
    } catch (err) {
      if (generation !== this._backendGeneration)
        return;
      this._backendConnection = null;
      this._nextBackendAttempt = Date.now() + 5e3;
      this._backendError = err.message || "Set up the Event2Action integration, then reload this page.";
      this.requestUpdate();
    } finally {
      this._connectingBackend = false;
      if (this.isConnected && (generation !== this._backendGeneration || this._subscribedAutoUnblock !== this._autoUnblock))
        this._connectBackend();
    }
  }
  _applyBackend(data) {
    var _a2;
    const initialSnapshot = this._awaitingBackendSnapshot || data.subscription_snapshot === true;
    this._awaitingBackendSnapshot = false;
    const wasLearning = this._learningMode;
    const sessionChanged = data.learning_mode === true && this._learningStartedAt !== data.learning_started_at;
    if (typeof data.learning_mode === "boolean")
      this._learningStartedAt = data.learning_started_at;
    if (typeof data.learning_mode === "boolean")
      this._learningMode = data.learning_mode;
    if (data.storage && (this._revision === null || data.storage.revision >= this._revision)) {
      this._revision = data.storage.revision;
      this._records = Object.fromEntries(Object.entries(data.storage).filter(([key, value]) => key !== "revision" && value).map(([key, value]) => [key, { attributes: value, last_updated: value.last_updated }]));
      this._syncBlockSecondsFromRuntimeSettings();
    }
    if (wasLearning !== this._learningMode || sessionChanged) {
      this._lockedPcc = null;
      this._lastHandledEventTs = this._learningMode ? new Date(data.learning_started_at).getTime() : 0;
    }
    if (data.storage || wasLearning !== this._learningMode || sessionChanged) {
      if (this._learningMode) {
        this._undoLabel = "Undo last save";
        this._undoDisabled = !this._records.step_backup || this._revision <= data.learning_revision || this._compare_mapping_states("step_backup", "runtime");
        this._undoHint = this._undoDisabled ? "No saved mapping changes yet in this learning session." : "Restores the mapping to the state before the last save.";
      } else {
        this._undoLabel = "Undo last session";
        this._setSessionBackupHint();
      }
    }
    this._lastEvent = data.last_event;
    const remaining = Math.max(0, (data.blocked_until || 0) - ((_a2 = data.server_time) != null ? _a2 : Date.now() / 1e3));
    this._blockedUntil = remaining ? performance.now() / 1e3 + remaining : 0;
    this._blockCounter = Math.ceil(remaining);
    this._backendError = null;
    this.setLastEventData();
    if (initialSnapshot) {
      this._lockedPcc = null;
      this._draft = null;
      this._original = null;
      this._lastHandledEventTs = Math.max(this._lastHandledEventTs || 0, this._lastTs || 0);
    }
    if (this._learningMode && !this._lockedPcc && this._hasValidLastData && this._lastTs > this._lastHandledEventTs) {
      this._start_EditMode(this._lastProto, this._lastCode, this._lastPressed);
    }
    this.requestUpdate();
  }
  _cardIsVisible() {
    return !this._viewPath || !window.location || window.location.pathname === this._viewPath;
  }
  _syncCardPresence() {
    if (this._pageHidden || !this._cardIsVisible()) {
      if (this._backendConnection)
        this._releaseBackend();
    } else {
      this._connectBackend();
      this._heartbeatBackend();
    }
  }
  async _heartbeatBackend() {
    if (!this._unsubscribeBackend || this._heartbeatPending || Date.now() - this._lastHeartbeat < 5e3)
      return;
    const generation = this._backendGeneration;
    this._heartbeatPending = true;
    this._lastHeartbeat = Date.now();
    try {
      const result = await this.hass.callWS({ type: "event2action/heartbeat", client_id: this._clientId });
      if (generation === this._backendGeneration && !result.active) {
        this._releaseBackend();
        this._connectBackend();
      }
    } catch (err) {
      if (generation === this._backendGeneration)
        this._releaseBackend();
    } finally {
      this._heartbeatPending = false;
    }
  }
  _releaseBackend() {
    this._backendGeneration++;
    if (this._unsubscribeBackend)
      this._unsubscribeBackend();
    this._unsubscribeBackend = null;
    this._backendConnection = null;
    this._awaitingBackendSnapshot = true;
    this._lockedPcc = null;
    this._draft = null;
    this._original = null;
    this.requestUpdate();
  }
  connectedCallback() {
    var _a2;
    super.connectedCallback();
    this._pageHidden = false;
    this._viewPath = (_a2 = window.location) == null ? void 0 : _a2.pathname;
    this._onViewChange = () => this._syncCardPresence();
    window.addEventListener("location-changed", this._onViewChange);
    window.addEventListener("popstate", this._onViewChange);
    this._onPageHide = () => {
      this._pageHidden = true;
      this._releaseBackend();
    };
    this._onPageShow = () => {
      this._pageHidden = false;
      this._connectBackend();
    };
    window.addEventListener("pagehide", this._onPageHide);
    window.addEventListener("pageshow", this._onPageShow);
    try {
      localStorage.removeItem("e2a_learning_mode");
      localStorage.removeItem("e2a_block_time");
    } catch (_2) {
    }
    this._blockCounterInterval = setInterval(() => {
      this._syncCardPresence();
      this._blockCounter = Math.max(0, Math.ceil(this._blockedUntil - performance.now() / 1e3));
      this.requestUpdate();
    }, 1e3);
    this._connectBackend();
  }
  disconnectedCallback() {
    var _a2, _b, _c, _d;
    (_a2 = window.removeEventListener) == null ? void 0 : _a2.call(window, "location-changed", this._onViewChange);
    (_b = window.removeEventListener) == null ? void 0 : _b.call(window, "popstate", this._onViewChange);
    (_c = window.removeEventListener) == null ? void 0 : _c.call(window, "pagehide", this._onPageHide);
    (_d = window.removeEventListener) == null ? void 0 : _d.call(window, "pageshow", this._onPageShow);
    this._releaseBackend();
    clearInterval(this._blockCounterInterval);
    super.disconnectedCallback();
  }
  updated(changedProps) {
    if (changedProps.has("hass"))
      this._connectBackend();
  }
  setLastEventData() {
    const data = this._lastEvent;
    if (!data) {
      this._resetLastEventData();
      return;
    }
    this._lastDeviceIeee = data.device_ieee || "";
    this._lastProto = data.proto;
    this._lastCode = data.code;
    this._lastPressed = data.command || "";
    this._lastTs = new Date(data.ts).getTime();
    this._hasValidLastData = data.proto != null && data.code != null && Number.isFinite(this._lastTs);
  }
  _resetLastEventData() {
    this._hasValidLastData = false;
    this._lastDeviceIeee = null;
    this._lastProto = null;
    this._lastCode = null;
    this._lastPressed = null;
    this._lastTs = null;
  }
  _get_mapping_data(slot) {
    var _a2, _b;
    const stateObj = this._records[slot];
    if (!stateObj) {
      logger.warn("E2ALearningCard: storage record not found");
      return { lastupdated: 0, map: [], settings: {} };
    }
    const lastupdated = stateObj.last_updated;
    const map = ((_a2 = stateObj.attributes) == null ? void 0 : _a2.map) || [];
    const settings = ((_b = stateObj.attributes) == null ? void 0 : _b.settings) || {};
    logger.debug("E2ALearningCard: fetched mapping data with", map.length, "entries", lastupdated);
    return { lastupdated, map, settings };
  }
  _getBlockSecondsFromSettings(settings) {
    const seconds = Number(settings == null ? void 0 : settings.block_seconds);
    return Number.isFinite(seconds) && seconds > 0 ? seconds : null;
  }
  _syncBlockSecondsFromRuntimeSettings() {
    var _a2, _b;
    const settings = (_b = (_a2 = this._records[this._getRuntimeMappingEntity()]) == null ? void 0 : _a2.attributes) == null ? void 0 : _b.settings;
    const seconds = this._getBlockSecondsFromSettings(settings);
    if (seconds !== null && seconds !== this._blockSeconds) {
      this._blockSeconds = seconds;
    }
  }
  _compare_mapping_states(firstSlot, secondSlot) {
    var _a2, _b, _c, _d;
    return JSON.stringify((_b = (_a2 = this._records[firstSlot]) == null ? void 0 : _a2.attributes) == null ? void 0 : _b.map) === JSON.stringify((_d = (_c = this._records[secondSlot]) == null ? void 0 : _c.attributes) == null ? void 0 : _d.map);
  }
  _isDirty() {
    return JSON.stringify(this._draft) !== JSON.stringify(this._original);
  }
  _hasValue(value) {
    if (value == null)
      return false;
    if (typeof value === "string")
      return value.trim() !== "";
    if (typeof value === "object")
      return Object.keys(value).length > 0;
    return true;
  }
  findMapping(map, proto, code) {
    if (!Array.isArray(map))
      return null;
    const p2 = String(proto);
    const c2 = String(code);
    const matches = map.filter(
      (e2) => String(e2.proto) === p2 && String(e2.code) === c2
    );
    return matches.find((e2) => e2.active === true) || matches[0] || null;
  }
  _setBusy(active, label) {
    this._busy = active;
    if (label !== void 0) {
      this._busyLabel = label;
    }
  }
  _setSessionBackupHint() {
    var _a2;
    const lastupdated = (_a2 = this._records[this._getSessionBackupEntity()]) == null ? void 0 : _a2.last_updated;
    if (lastupdated) {
      if (this._compare_mapping_states(this._getSessionBackupEntity(), this._getRuntimeMappingEntity())) {
        this._undoDisabled = true;
        this._undoHint = "Mapping state matches the last session backup.";
      } else {
        this._undoDisabled = false;
        this._undoHint = "Restores the RF/Zigbee mapping to the state before starting the last learning session.\ndated " + formatDateTime(this.hass, new Date(lastupdated));
      }
    } else {
      this._undoDisabled = true;
      this._undoHint = "No session backup available to undo.";
    }
  }
  _getSetupIssues() {
    return this._backendError || this._revision === null ? [{ title: "Event2Action integration unavailable", items: [this._backendError || "Connecting\u2026"] }] : [];
  }
  _renderDashboardLinks() {
    return this.inSidebar ? null : x`
      <nav class="dashboard-links" aria-label="Event2Action links">${renderNavigationLinks()}</nav>
    `;
  }
  _renderSetupIssues(issues) {
    return x`<ha-card class=${this._wideLayout ? "wide-layout" : ""}>${this._renderCardHeading("Event2Action")}<div class="content">
        ${this._renderDashboardLinks()}
      ${issues.map((issue) => x`<p>${issue.title}</p>${issue.items.map((item) => x`<p>${item}</p>`)}`)}
      <p>Set up Event2Action under Settings → Devices &amp; services. Reload this page after setup.</p>
    </div></ha-card>`;
  }
  async _save_map(slot, map, settings = null, captureSession = false) {
    const result = await this.hass.callWS({
      type: "event2action/save",
      slot,
      map,
      revision: this._revision,
      capture_session: captureSession,
      ...settings === null ? {} : { settings }
    });
    this._applyBackend(result);
  }
  _build_new_map(oldMap, newMap) {
    logger.debug("E2ALearningCard: Building new map", newMap, oldMap);
    const result = [];
    const seen = /* @__PURE__ */ new Set();
    const cleanedNewMap = newMap.map((entry) => {
      const cleaned = { ...entry };
      if (cleaned.temp)
        delete cleaned.temp;
      delete cleaned.button;
      return cleaned;
    });
    for (let i2 = 0; i2 < oldMap.length; i2++) {
      const oldEntry = oldMap[i2];
      const oldKey = oldEntry.proto + ":" + oldEntry.code;
      let replaced = false;
      for (let j = 0; j < cleanedNewMap.length; j++) {
        const newEntry = cleanedNewMap[j];
        const newKey = newEntry.proto + ":" + newEntry.code;
        if (newKey === oldKey) {
          result.push(structuredClone(newEntry));
          seen.add(newKey);
          replaced = true;
          break;
        }
      }
      if (!replaced) {
        result.push(structuredClone(oldEntry));
      }
    }
    for (let j = 0; j < cleanedNewMap.length; j++) {
      const newEntry = cleanedNewMap[j];
      const newKey = newEntry.proto + ":" + newEntry.code;
      if (!seen.has(newKey)) {
        result.push(structuredClone(newEntry));
      }
    }
    return result;
  }
  _delete_from_map(oldMap, toDelete) {
    const result = [];
    const deleteKey = toDelete.proto + ":" + toDelete.code;
    for (let i2 = 0; i2 < oldMap.length; i2++) {
      const oldEntry = oldMap[i2];
      const oldKey = oldEntry.proto + ":" + oldEntry.code;
      if (oldKey !== deleteKey) {
        result.push(structuredClone(oldEntry));
      }
    }
    return result;
  }
  async toggleLearningMode(e2) {
    if (!this.hass)
      return;
    try {
      this._applyBackend(await this.hass.callWS({
        type: "event2action/learning",
        enabled: e2.target.checked
      }));
    } catch (err) {
      e2.target.checked = this._learningMode;
      await confirm(err.message || "Could not change learning mode.", { yes: "Ok", no: "" });
    }
  }
  _searchFieldOptions() {
    return [
      ["name", "Name"],
      ["proto", "Protocol"],
      ["code", "Code"],
      ["source", "Source"],
      ["transceiver", "Transceiver"],
      ["remote", "Remote"],
      ["type", "Type"],
      ["command", "Command"],
      ["channel", "Channel"],
      ["entity", "Entity"],
      ["service", "Service"],
      ["device_ieee", "Device IEEE"],
      ["service_data", "Service data"]
    ].map(([value, label]) => ({ value, label }));
  }
  _filterMappings(map) {
    const query = this._searchQuery.trim().toLocaleLowerCase();
    const fields = this._searchFields.length ? this._searchFields : this._searchFieldOptions().map((option) => option.value);
    return map.filter((entry) => {
      const status = entry.replay_only ? "replay" : entry.active === true ? "active" : "inactive";
      if (this._searchStatus !== "all" && this._searchStatus !== status)
        return false;
      if (!query)
        return true;
      return fields.some((field) => {
        const value = field === "command" ? entry.command || entry.button || "" : entry[field];
        const text = value != null && typeof value === "object" ? JSON.stringify(value) : String(value != null ? value : "");
        return text.toLocaleLowerCase().includes(query);
      });
    });
  }
  _toggleSearchField(field, checked) {
    this._searchFields = checked ? [.../* @__PURE__ */ new Set([...this._searchFields, field])] : this._searchFields.filter((value) => value !== field);
  }
  _openSearchResult(entry) {
    if (this._lockedPcc)
      return;
    this._start_EditMode(entry.proto, entry.code, void 0, true);
  }
  _renderMappingSearch(map) {
    const results = this._filterMappings(map);
    return x`
      <details class="mapping-search" .open=${this._searchOpen}
        @toggle=${(event) => {
      this._searchOpen = event.currentTarget.open;
    }}>
        <summary>Find &amp; edit mappings</summary>
        <div class="search-controls">
          <label class="search-control">
            <span>Search mappings</span>
            <input class="search-input" type="search" .value=${this._searchQuery}
              @input=${(event) => {
      this._searchQuery = event.target.value;
    }} />
          </label>
          <div class="search-control">
            <span id="search-fields-label">Search in</span>
            <details class="search-field-picker"
              @keydown=${(event) => {
      if (event.key === "Escape") {
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary").focus();
        event.stopPropagation();
      }
    }}
              @focusout=${(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
        event.currentTarget.open = false;
    }}>
              <summary aria-labelledby="search-fields-label search-fields-value">
                <span id="search-fields-value">${this._searchFields.length ? this._searchFieldOptions().filter((option) => this._searchFields.includes(option.value)).map((option) => option.label).join(", ") : "All fields"}</span>
                <ha-icon icon="mdi:chevron-down"></ha-icon>
              </summary>
              <div class="search-field-options" role="group" aria-label="Search fields">
                ${this._searchFieldOptions().map((option) => x`
                  <label>
                    <input type="checkbox" .checked=${this._searchFields.includes(option.value)}
                      @change=${(event) => this._toggleSearchField(option.value, event.target.checked)} />
                    ${option.label}
                  </label>
                `)}
                <div class="search-field-actions">
                  <ha-button @click=${() => {
      this._searchFields = [];
    }}>All fields</ha-button>
                  <ha-button @click=${(event) => {
      event.currentTarget.closest("details").open = false;
      event.currentTarget.closest("details").querySelector("summary").focus();
    }}>Done</ha-button>
                </div>
              </div>
            </details>
          </div>
          <label class="search-control">
            <span>Status</span>
            <select class="search-status" .value=${this._searchStatus}
              @change=${(event) => {
      this._searchStatus = event.target.value;
    }}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="replay">Replay only</option>
            </select>
          </label>
          <div class="search-clear">
            <ha-button @click=${() => {
      this._searchQuery = "";
      this._searchFields = [];
      this._searchStatus = "all";
    }}>Clear</ha-button>
          </div>
        </div>
        <p class="search-hint">All fields when none selected. Matches any selected field.</p>
        <p role="status">${results.length} of ${map.length} mappings</p>
        <div class="search-results" aria-label="Matching mappings">
          ${results.map((entry) => {
      var _a2, _b;
      return x`
            <button type="button" class="search-result" @click=${() => this._openSearchResult(entry)}
              aria-label=${`Edit ${entry.name || `${entry.proto} / ${entry.code}`}`}>
              <span><strong title=${`${entry.proto} / ${entry.code}`}>${entry.proto} / ${entry.code}</strong><small title=${entry.name || ""}>${entry.name || ""}</small></span>
              ${entry.replay_only ? x`<span>${entry.transceiver}</span>` : x`
                <span><strong title=${entry.entity || ""}>${entry.entity || ""}</strong><small title=${this._searchActionText(entry)}>${this._searchActionText(entry)}</small></span>
              `}
              <span><strong title=${entry.remote || ""}>${entry.remote || ""}</strong><small title=${entry.type || ""}>${entry.type || ""}</small></span>
              <span><strong title=${`${entry.command || entry.button || ""} / ${(_a2 = entry.channel) != null ? _a2 : ""}`}>${entry.command || entry.button || ""} / ${(_b = entry.channel) != null ? _b : ""}</strong><small>${entry.replay_only ? "Replay only" : entry.active === true ? "Active" : "Inactive"}</small></span>
            </button>
          `;
    })}
        </div>
        ${!results.length ? x`<p>${map.length ? "No matching mappings." : "No saved mappings yet."}</p>` : null}
      </details>
    `;
  }
  async _copyTimings(event) {
    const field = event.currentTarget.parentElement.querySelector("textarea");
    const raw = field.value;
    try {
      await navigator.clipboard.writeText(raw);
      this._copyStatus = { raw, message: "Copied" };
    } catch {
      if (field.value !== raw)
        return;
      field.focus();
      field.select();
      this._copyStatus = { raw, message: "Timings selected. Copy manually." };
    }
  }
  _renderCapture(data, name) {
    var _a2;
    if (!data)
      return x`<p>No event received yet.</p>`;
    const source = ["ir", "rf433", "zha"].includes(data.source) ? data.source.toUpperCase() : data.source;
    const rows = (fields) => fields.filter(([, value]) => this._hasValue(value)).map(([label, value]) => x`<dt>${label}</dt><dd>${value}</dd>`);
    const hz = Number(data.carrier_hz);
    const raw = data.source === "ir" && typeof data.raw === "string" ? data.raw.trim() : "";
    const count = raw ? raw.split(",").filter((value) => value.trim()).length : 0;
    const technical = rows([
      ["Device IEEE", String(data.device_ieee) === "0" ? null : data.device_ieee],
      ["HA device ID", data.device_id],
      ["Carrier frequency", Number.isFinite(hz) && hz > 0 ? `${hz / 1e3} kHz` : null],
      ["Raw timings", count ? `${count} ${count === 1 ? "pulse" : "pulses"}` : null]
    ]);
    return x`
      <dl class="capture-fields">
        ${rows([
      ["Mapping name", name],
      ["Source", source],
      ["Transceiver", data.transceiver],
      ["Protocol", data.proto],
      ["Code", data.code],
      ["Command", data.command]
    ])}
      </dl>
      ${technical.length ? x`
        <details class="capture-details" @toggle=${() => {
      this._copyStatus = null;
    }}>
          <summary>Technical details</summary>
          <dl class="capture-fields">${technical}</dl>
          ${count ? x`
            <details>
              <summary>Raw timings (µs)</summary>
              <textarea readonly rows="4" aria-label="Raw timings in microseconds" .value=${raw}></textarea>
              <button type="button" @click=${this._copyTimings}>Copy timings</button>
              <span role="status">${((_a2 = this._copyStatus) == null ? void 0 : _a2.raw) === raw ? this._copyStatus.message : ""}</span>
            </details>
          ` : null}
        </details>
      ` : null}
    `;
  }
  _searchActionText(entry) {
    const data = this._hasValue(entry.service_data) ? typeof entry.service_data === "string" ? entry.service_data : JSON.stringify(entry.service_data) : "";
    return [entry.service, data].filter(Boolean).join(" ");
  }
  _start_EditMode(proto, code, command, fromSearch = false) {
    var _a2;
    logger.info("E2ALearningCard: starting editor for ", proto, code);
    this._lockedPcc = { proto, code };
    this._editorStartedAt = Date.now();
    const stateObj = this._records[this._getRuntimeMappingEntity()];
    logger.debug("E2ALearningCard: map stateObj =", stateObj);
    if (!stateObj)
      return;
    const map = Array.isArray((_a2 = stateObj.attributes) == null ? void 0 : _a2.map) ? stateObj.attributes.map : [];
    const existing = this.findMapping(map, proto, code);
    const baseEntry = {
      ...this._lockedPcc,
      device_ieee: this._lastDeviceIeee || "",
      active: true,
      service: "",
      entity: "",
      service_data: {},
      remote: "",
      type: "",
      channel: "",
      command: command || ""
    };
    let originalEntry = structuredClone(existing != null ? existing : baseEntry);
    const capture = fromSearch ? null : this._lastEvent;
    const isIR = (capture == null ? void 0 : capture.source) === "ir" || (existing == null ? void 0 : existing.source) === "ir";
    if (!isIR && !fromSearch) {
      originalEntry.device_ieee = this._lastDeviceIeee || originalEntry.device_ieee || "";
    }
    originalEntry.command = command || originalEntry.command || originalEntry.button || "";
    delete originalEntry.button;
    this._original = originalEntry;
    this._draft = structuredClone(this._original);
    if (capture)
      this._addCaptureMetadata(capture);
  }
  _addCaptureMetadata(capture) {
    const draft = this._draft;
    if (draft.source && draft.source !== capture.source)
      return;
    const fields = ["source", "transceiver", "device_id"];
    if (capture.source === "ir") {
      const identity = ["device_ieee", "device_id", "transceiver"];
      const known = (key) => draft[key] && draft[key] !== "0";
      if (identity.some((key) => known(key) && draft[key] !== capture[key]))
        return;
      fields.push("device_ieee", "raw", "carrier_hz");
    }
    for (const key of fields) {
      if (capture[key] && (!draft[key] || key === "device_ieee" && draft[key] === "0")) {
        draft[key] = capture[key];
      }
    }
  }
  _setReplayOnly(checked) {
    const draft = { ...this._draft };
    if (checked)
      draft.replay_only = true;
    else if (this._original.replay_only === false)
      draft.replay_only = false;
    else
      delete draft.replay_only;
    this._draft = draft;
  }
  _onDraftChanged(e2) {
    const { field, value } = e2.detail;
    this._draft = { ...this._draft, [field]: value };
  }
  _onMappingNameChanged(e2) {
    this._draft = { ...this._draft, name: e2.target.value };
  }
  async blockEvents(seconds) {
    try {
      this._applyBackend(await this.hass.callWS({ type: "event2action/block", seconds }));
    } catch (err) {
      await confirm(err.message || "Could not block events.", { yes: "Ok", no: "" });
    }
  }
  async unBlockEvents() {
    this._applyBackend(await this.hass.callWS({ type: "event2action/block", seconds: 0 }));
  }
  async _saveBlockSeconds(seconds) {
    const blockSeconds = Number(seconds);
    if (!Number.isFinite(blockSeconds) || blockSeconds <= 0)
      return;
    const { map, settings } = this._get_mapping_data(this._getRuntimeMappingEntity());
    try {
      await this._save_map(
        this._getRuntimeMappingEntity(),
        map,
        {
          ...settings,
          block_seconds: blockSeconds
        }
      );
    } catch (err) {
      logger.error("E2A: failed to save block seconds", err);
      await confirm(
        "Failed to save block duration.\nCheck Home Assistant logs for details.",
        { yes: "Ok", no: "" }
      );
    }
  }
  async _onExportMap() {
    const { map } = this._get_mapping_data(this._getRuntimeMappingEntity());
    if (!map || map.length === 0) {
      await confirm("Current RF/Zigbee mapping is empty. Nothing to export.", { yes: "Ok", no: "" });
      return;
    }
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, -5);
    const filename = `event2action_map_${timestamp}.json`;
    const json = JSON.stringify(map, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a2 = document.createElement("a");
    a2.href = url;
    a2.download = filename;
    a2.click();
    URL.revokeObjectURL(url);
  }
  async _onImportMap() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.onchange = async (e2) => {
      const file = e2.target.files[0];
      if (!file)
        return;
      try {
        const text = await file.text();
        const importedMap = JSON.parse(text);
        if (!Array.isArray(importedMap)) {
          await confirm("Invalid file format. Expected a JSON array.", { yes: "Ok", no: "" });
          return;
        }
        const ok = await confirm(
          `Import ${importedMap.length} mapping(s) from file?

This replaces the current map. Legacy session and step backups are not imported. A new installation starts with a 60-second blocking duration. Keep your original export.`,
          { yes: "Import", no: "Cancel" }
        );
        if (!ok)
          return;
        this._setBusy(true, "Importing map\u2026");
        try {
          await this._save_map(
            this._getRuntimeMappingEntity(),
            importedMap,
            null,
            true
          );
          await confirm("Map imported successfully.", { yes: "Ok", no: "" });
        } catch (err) {
          logger.error("E2A: failed to import map", err);
          await confirm(
            err.message || "Failed to import mapping.",
            { yes: "Ok", no: "" }
          );
        } finally {
          this._setBusy(false);
        }
      } catch (err) {
        logger.error("E2A: failed to read import file", err);
        await confirm("Failed to read file. Make sure it's a valid JSON file.", { yes: "Ok", no: "" });
      }
    };
    input.click();
  }
  async _onEditorCancel() {
    if (this._isDirty()) {
      const discard = await confirm("You have unsaved changes. Do you really want to discard them?", { yes: "Discard", no: "Keep editing" });
      if (!discard)
        return;
    }
    this._draft = structuredClone(this._original);
    this._lastHandledEventTs = this._lastTs;
    this._lockedPcc = null;
  }
  async _onEditorSave(e2) {
    const name = (this._draft.name || "").trim();
    const { map } = this._get_mapping_data(this._getRuntimeMappingEntity());
    const duplicateName = name && map.some(
      (entry) => (entry.proto !== this._lockedPcc.proto || entry.code !== this._lockedPcc.code) && (entry.name || "").trim().toLocaleLowerCase() === name.toLocaleLowerCase()
    );
    if (duplicateName) {
      await confirm(`Mapping name "${name}" is already in use. Please choose a unique name.`, { yes: "Ok", no: "" });
      return;
    }
    const normalizedDraft = { ...this._draft };
    if (name)
      normalizedDraft.name = name;
    else
      delete normalizedDraft.name;
    this._draft = normalizedDraft;
    if (!this._draft.replay_only && (!this._draft.entity || !this._draft.service)) {
      await confirm("Entity and Service fields are required for an active mapping. Disable the mapping to save an incomplete record.", { yes: "Ok", no: "" });
      if (this._draft.active)
        return;
    }
    await this._saveMap(false);
  }
  async _onEditorDelete() {
    logger.info("E2ALearningCard: Deleting mapping for", this._lockedPcc);
    if (!this._lockedPcc)
      return;
    const confirmDelete = await confirm("Are you sure you want to delete this mapping?", { yes: "Delete", no: "Cancel" });
    if (!confirmDelete)
      return;
    logger.debug("E2ALearningCard: Deleting mapping for", this._lockedPcc);
    this._saveMap(true);
  }
  async _saveMap(doDelete = false) {
    var _a2, _b;
    logger.info("E2ALearningCard: Saving edited mapping", doDelete);
    if (!this._lockedPcc)
      return;
    const stateObj = this._records[this._getRuntimeMappingEntity()];
    if (!stateObj)
      return;
    const lastUpdated = new Date(stateObj.last_updated).getTime();
    if (lastUpdated > this._editorStartedAt) {
      const overwrite = await confirm("The RF mapping has changed since you started editing.\nSaving now will overwrite those changes.\n\nDo you want to proceed?", { yes: "Overwrite", no: "Cancel" });
      if (!overwrite)
        return;
    }
    this._setBusy(true, doDelete ? "Deleting mapping\u2026" : "Saving mapping\u2026");
    const map = ((_b = (_a2 = this._records[this._getRuntimeMappingEntity()]) == null ? void 0 : _a2.attributes) == null ? void 0 : _b.map) || [];
    const entry = this._draft.replay_only ? { ...this._draft, active: false } : this._draft;
    const newMap = doDelete ? this._delete_from_map(map, this._lockedPcc) : this._build_new_map(map, [entry]);
    logger.debug("E2ALearningCard: built new map with", newMap.length, "entries", newMap);
    try {
      await this._save_map(
        this._getRuntimeMappingEntity(),
        newMap
      );
      logger.info("E2A: Change saved to mapping");
    } catch (err) {
      logger.error("E2A: failed to save mapping", err);
      await confirm(
        err.message || "Failed to save mapping.",
        { yes: "Ok", no: "" }
      );
      return;
    } finally {
      this._setBusy(false);
    }
    this._original = structuredClone(this._draft);
    this._lastHandledEventTs = this._lastTs;
    this._lockedPcc = null;
    this._undoDisabled = false;
  }
  async _onUndo() {
    var _a2, _b, _c, _d, _e, _f;
    logger.info("E2ALearningCard: Undoing");
    if (this._learningMode) {
      const lastupdated = (_a2 = this._records[this._getStepBackupEntity()]) == null ? void 0 : _a2.last_updated;
      if (!lastupdated) {
        logger.warn("E2ALearningCard: no step backup available");
        this._setBusy(false);
        return;
      }
      const ok = await confirm("Are you sure you want to undo the last save operation?\nThis will restore the RF/Zigbee mapping to the state before the last save,\ndated " + formatDateTime(this.hass, new Date(lastupdated)), { yes: "Undo", no: "Cancel" });
      if (!ok)
        return;
      this._setBusy(true, "Undoing last save\u2026");
      try {
        await this._save_map(
          this._getRuntimeMappingEntity(),
          ((_c = (_b = this._records[this._getStepBackupEntity()]) == null ? void 0 : _b.attributes) == null ? void 0 : _c.map) || []
        );
        logger.info("E2ALearningCard: session undo completed");
        await confirm("Mapping before last save restored.", { yes: "Ok", no: "" });
        this._undoHint = "Last saving already undone.";
        this._undoDisabled = true;
      } catch (err) {
        logger.error("E2ALearningCard: failed to undo session", err);
        await confirm(
          "Failed to undo last save.\nCheck Home Assistant logs for details.",
          { yes: "Ok", no: "" }
        );
      } finally {
        this._setBusy(false);
      }
    } else {
      const lastupdated = (_d = this._records[this._getSessionBackupEntity()]) == null ? void 0 : _d.last_updated;
      if (!lastupdated) {
        logger.warn("E2ALearningCard: no session backup available");
        return;
      }
      const ok = await confirm("Are you sure you want to undo the last learning session?\nThis will restore the RF/Zigbee mapping to the state before starting the last learning session,\ndated " + formatDateTime(this.hass, new Date(lastupdated)), { yes: "Undo", no: "Cancel" });
      if (!ok)
        return;
      this._setBusy(true, "Restoring session backup\u2026");
      try {
        await this._save_map(
          this._getRuntimeMappingEntity(),
          ((_f = (_e = this._records[this._getSessionBackupEntity()]) == null ? void 0 : _e.attributes) == null ? void 0 : _f.map) || []
        );
        logger.info("E2ALearningCard: session undo completed");
        await confirm("Mapping restored to state before last learning session.", { yes: "Ok", no: "" });
        this._setSessionBackupHint();
      } catch (err) {
        logger.error("E2ALearningCard: failed to undo session", err);
        await confirm(
          "Failed to undo session.\nCheck Home Assistant logs for details.",
          { yes: "Ok", no: "" }
        );
      } finally {
        this._setBusy(false);
      }
    }
  }
  _toggleCardWidth() {
    this._wideLayout = !this._wideLayout;
    try {
      localStorage.setItem("e2a_card_wide_layout", String(this._wideLayout));
    } catch (_2) {
    }
  }
  _renderCardHeading(title = "Event2Action Learning") {
    const label = this._wideLayout ? "Collapse width" : "Expand width";
    return x`
      <div class="card-heading">
        <h2>${title}</h2>
        <button type="button" class="width-toggle" @click=${this._toggleCardWidth}
          title=${label} aria-label=${label} aria-pressed=${this._wideLayout}>
          <ha-icon .icon=${this._wideLayout ? "mdi:arrow-collapse-horizontal" : "mdi:arrow-expand-horizontal"}></ha-icon>
        </button>
      </div>
    `;
  }
  _renderSwitch(checked, disabled, onChange) {
    if (customElements.get("ha-switch")) {
      return x`
        <ha-switch
          .checked=${checked}
          ?disabled=${disabled}
          @change=${onChange}>
        </ha-switch>
      `;
    }
    return x`
      <input
        class="e2a-fallback-switch"
        type="checkbox"
        .checked=${checked}
        ?disabled=${disabled}
        @change=${onChange}
      />
    `;
  }
  render() {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _i, _j;
    if (!this.hass) {
      return x`
        <ha-card class=${this._wideLayout ? "wide-layout" : ""}>
      ${this._renderCardHeading()}
          <div class="content">
        ${this._renderDashboardLinks()}
            <p>Loading Home Assistant state.</p>
          </div>
        </ha-card>
        ${this.renderBusyOverlay()}
      `;
    }
    const setupIssues = this._getSetupIssues();
    if (setupIssues.length) {
      return this._renderSetupIssues(setupIssues);
    }
    const runtimeRecord = this._records[this._getRuntimeMappingEntity()];
    const isEditing = !!this._lockedPcc;
    const displayProto = isEditing ? this._lockedPcc.proto : this._lastProto;
    const displayCode = isEditing ? this._lockedPcc.code : this._lastCode;
    const map = ((_a2 = runtimeRecord == null ? void 0 : runtimeRecord.attributes) == null ? void 0 : _a2.map) || [];
    const match = this.findMapping(map, displayProto, displayCode);
    const nonEditMatch = !isEditing && displayProto && displayCode ? match : null;
    const blocked = this._blockedUntil > performance.now() / 1e3;
    return x`
    <ha-card class=${this._wideLayout ? "wide-layout" : ""}>
      ${this._renderCardHeading()}
      <div class="content">
        ${this._renderDashboardLinks()}

        <!-- Learning toggle -->
        <div class="row row-4 toolbar" ?data-editing=${isEditing}>
          <div class="control-group">
            ${this._renderSwitch(
      this._learningMode,
      isEditing,
      this.toggleLearningMode
    )}
            <span style="margin-left: 8px;">
              ${this._learningMode ? "Learning mode ON" : "Learning mode OFF"}
            </span>
          </div>
          <div class="control-group">
            <ha-button
              title=${this._undoHint}
              ?disabled=${this._undoDisabled}
              @click=${this._onUndo}
            >
              ${this._undoLabel}
            </ha-button>
          </div>
          <div class="control-group">
            <ha-button class=${blocked ? "danger" : ""}
              @click=${() => blocked ? this.unBlockEvents() : this.blockEvents(this._blockSeconds)}
              title=${blocked ? "Terminate event blocking" : "Temporarily block event2action automation from acting on incoming events"}>
              ${blocked ? `Unblock - ${this._blockCounter} sec` : "Block events"}
            </ha-button>
            <ha-input
              label="seconds"
              type="number"
              min="1"
              class="block-duration"
              .value=${String(this._blockSeconds)}
              @input=${(e2) => {
      this._blockSeconds = Number(e2.target.value);
    }}
              @change=${(e2) => this._saveBlockSeconds(e2.target.value)}
            ></ha-input>
          </div>
          <div class="control-group">
            <ha-button
              @click=${this._onExportMap}
              title="Export current mapping to JSON file"
              ?disabled=${this._learningMode || isEditing}
            >
              Export Map
            </ha-button>
            <ha-button
              @click=${this._onImportMap}
              title="Import Mapping from JSON file"
              ?disabled=${this._learningMode || isEditing}
            >
              Import Map
            </ha-button>
          </div>
        </div>

        ${!isEditing ? this._renderMappingSearch(map) : null}

        ${this._learningMode && !isEditing ? x`<p><em>Learning active – press a remote button.</em></p>` : null}

        <!-- ================= EDIT MODE ================= -->
        ${isEditing ? x`
          <div class="mapping-heading">
            <b>Editing mapping</b>
            <div class="mapping-modes">
              ${!((_b = this._draft) == null ? void 0 : _b.replay_only) ? x`
                <label class="mapping-enabled">
                  ${this._renderSwitch(
      (_d = (_c = this._draft) == null ? void 0 : _c.active) != null ? _d : true,
      false,
      (e2) => this.renderRoot.querySelector("e2a-editor").setActive(e2.target.checked)
    )}
                  <span>Enabled</span>
                </label>` : null}
              ${((_e = this._draft) == null ? void 0 : _e.source) === "ir" ? x`
                <label class="mapping-enabled">
                  <input type="checkbox" .checked=${!!this._draft.replay_only}
                    @change=${(e2) => this._setReplayOnly(e2.target.checked)} />
                  Replay only
                </label>` : null}
            </div>
          </div>

          <div class="editing-capture">
            ${this._renderCapture(this._draft)}
          </div>

          <div class="row-4">
            <ha-input
              label="Friendly name (Optional)"
              .value=${(_g = (_f = this._draft) == null ? void 0 : _f.name) != null ? _g : ""}
              @input=${this._onMappingNameChanged}>
            </ha-input>
          </div>

          <e2a-editor
            .hass=${this.hass}
            .draft=${this._draft}
            .collection=${map}
            .entityDomainList=${this._entityDomainList}
            .customCommonServiceDataKeys=${this._customCommonServiceDataKeys}
            .prefillServiceData=${this._prefillServiceData}
            .existing=${!!match}
            .externalDirty=${this._isDirty()}
            .disabled=${false}
            @draft-changed=${this._onDraftChanged}
            @save=${this._onEditorSave}
            @cancel=${this._onEditorCancel}
            @delete=${this._onEditorDelete}>
          </e2a-editor>

          <hr />

          <p><b>Last incoming event</b></p>
          <ul>
            <li>Proto: ${this._lastProto}</li>
            <li>Code: ${this._lastCode}</li>
            ${this._lastPressed ? x`<li>Command: ${this._lastPressed}</li>` : null}
          </ul>
        ` : null}

        <!-- ================= VIEW MODE ================= -->
        ${!isEditing ? x`
          <b>Last event</b>
          ${this._renderCapture(this._lastEvent, nonEditMatch == null ? void 0 : nonEditMatch.name)}

          ${(nonEditMatch == null ? void 0 : nonEditMatch.replay_only) ? x`<p><b>Replay only</b> · No action on reception</p>` : nonEditMatch ? x`
                <b>Action data for last event</b>
                <ul class="no_vert_margin">
                  <li>Entity: ${nonEditMatch.entity}</li>
                  <li>Service: ${nonEditMatch.service}</li>
                  <li class="item ${this._hasValue(nonEditMatch.service_data) ? "" : "hidden"}">Service Data:
                    <pre>${JSON.stringify((_h = nonEditMatch.service_data) != null ? _h : {}, null, 2)}</pre>
                  </li>
                  <li>Active: ${nonEditMatch.active ? "yes" : "no"}</li>
                  <li>Remote: ${nonEditMatch.remote}</li>
                  <li>Type: ${nonEditMatch.type}</li>
                  <li>Command: ${(_j = (_i = nonEditMatch.command) != null ? _i : nonEditMatch.button) != null ? _j : ""}</li>
                  <li>Channel: ${nonEditMatch.channel}</li>
                </ul>
              ` : String(displayProto != null ? displayProto : "").trim() && String(displayCode != null ? displayCode : "").trim() ? x`
                <p><b>Unmapped code</b></p>
                <p>This code is not assigned yet.</p>
              ` : null}
        ` : null}
      </div>
    </ha-card>
    ${this.renderBusyOverlay()}
  `;
  }
};
let E2ALearningCard = _E2ALearningCard;
__publicField(E2ALearningCard, "properties", {
  inSidebar: { attribute: false },
  hass: { attribute: false },
  config: { attribute: false },
  _wideLayout: { state: true },
  _searchOpen: { state: true },
  _searchQuery: { state: true },
  _searchFields: { state: true },
  _searchStatus: { state: true },
  _copyStatus: { state: true },
  _lockedPcc: { state: true },
  _learningMode: { state: true },
  _draft: { state: true },
  _original: { state: true }
});
__publicField(E2ALearningCard, "styles", [
  (_a = __superGet(_E2ALearningCard, _E2ALearningCard, "styles")) != null ? _a : [],
  e2aTheme,
  e2aComponents,
  e2aLayout,
  e2aStyles,
  i$1`
    :host {
      position: relative;
      display: block;
      }
    ha-card {
      display: block;
      box-sizing: border-box;
      width: 100%;
      max-width: 1240px;
      margin-inline: auto;
    }
    ha-card.wide-layout { max-width: none; }
    .card-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 16px;
    }
    .card-heading h2 {
      margin: 0;
      font-size: var(--ha-card-header-font-size, 24px);
      font-weight: normal;
      color: var(--ha-card-header-color, var(--primary-text-color));
    }
    .width-toggle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 40px;
      height: 40px;
      border: 0;
      border-radius: 50%;
      padding: 0;
      color: var(--primary-text-color);
      background: transparent;
      cursor: pointer;
    }
    .width-toggle:hover { background: var(--secondary-background-color); }
    .width-toggle:focus-visible { outline: 2px solid var(--primary-color); }
    .dashboard-links {
      display: flex;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 8px 16px;
      margin-bottom: 12px;
    }
    .dashboard-links a { color: inherit; text-underline-offset: 3px; }
    .mapping-search { margin: 16px 0; }
    .mapping-search summary { cursor: pointer; font-weight: 500; padding: 8px 0; }
    .search-controls {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(120px, 0.5fr) auto;
      align-items: center;
      gap: var(--e2a-gap, 12px);
      margin-top: 12px;
    }
    .search-controls > * { min-width: 0; }
    .search-control { display: flex; flex-direction: column; gap: 8px; }
    .search-control > span { line-height: 20px; font-size: 14px; }
    .search-input,
    .search-status,
    .search-field-picker > summary {
      box-sizing: border-box;
      width: 100%;
      height: 56px;
      margin: 0;
      padding: 0 12px;
      border: 0;
      border-bottom: 1px solid var(--secondary-text-color);
      border-radius: 4px 4px 0 0;
      background: var(--input-fill-color, var(--secondary-background-color));
      color: var(--primary-text-color);
      font: inherit;
    }
    .search-input:focus-visible,
    .search-status:focus-visible,
    .search-field-picker > summary:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .search-status { color-scheme: var(--color-scheme, normal); }
    .search-status option { background: var(--card-background-color); color: var(--primary-text-color); }
    .search-field-picker { position: relative; }
    .mapping-search .search-field-picker > summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: normal;
      list-style: none;
    }
    .search-field-picker > summary::-webkit-details-marker { display: none; }
    .search-field-picker > summary > span { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .search-field-picker > summary ha-icon { flex-shrink: 0; }
    .search-field-options {
      position: absolute;
      top: 100%;
      inset-inline: 0;
      z-index: 10;
      max-height: 320px;
      overflow: auto;
      padding: 8px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      background: var(--card-background-color);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    .search-field-options label { display: flex; align-items: center; gap: 8px; min-height: 36px; cursor: pointer; }
    .search-field-options input { accent-color: var(--primary-color); }
    .search-field-actions { display: flex; justify-content: space-between; gap: 8px; }
    .search-clear { padding-top: 28px; height: 56px; display: flex; align-items: center; }
    .search-hint { color: var(--secondary-text-color); font-size: 0.85em; }
    .search-results { max-height: 360px; overflow: auto; }
    .search-result {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 12px;
      width: 100%;
      padding: 10px 4px;
      border: 0;
      border-bottom: 1px solid var(--divider-color);
      background: transparent;
      color: var(--primary-text-color);
      font: inherit;
      text-align: left;
      cursor: pointer;
    }
    .search-result:hover { background: var(--secondary-background-color); }
    .search-result:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .search-result span { min-width: 0; overflow-wrap: anywhere; }
    .search-result strong,
    .search-result small {
      display: block;
      min-height: 1.4em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .search-result small { color: var(--secondary-text-color); margin-top: 2px; }
    @media (max-width: 600px) {
      .search-controls { grid-template-columns: minmax(0, 1fr); }
      .search-clear { padding-top: 0; }
    }
    .toolbar[data-editing] { margin-bottom: 4px; }
    .mapping-heading {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: center;
      justify-items: start;
      text-align: left;
      gap: var(--e2a-gap, 12px);
      margin: 0;
    }
    .mapping-modes {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      align-items: center;
    }
    .mapping-enabled {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
      flex-shrink: 0;
      margin: 0;
      line-height: normal;
    }
    .mapping-enabled ha-switch,
    .mapping-enabled input {
      display: block;
      margin: 0;
      align-self: center;
    }
    .capture-fields {
      display: grid;
      grid-template-columns: minmax(0, min(42%, 10rem)) minmax(0, 1fr);
      gap: 5px 12px;
      margin: 10px 0;
      overflow-wrap: anywhere;
    }
    .capture-fields dt { color: var(--secondary-text-color); }
    .capture-fields dd { margin: 0; }
    .capture-details { margin-bottom: 12px; }
    .capture-details summary { padding: 8px 0; cursor: pointer; font-weight: 500; }
    .editing-capture { container-type: inline-size; }
    .editing-capture > .capture-fields {
      margin: 4px 0 6px;
      row-gap: 3px;
    }
    .editing-capture .capture-details { margin-bottom: 4px; }
    .editing-capture .capture-details > summary { padding: 5px 0; }
    @container (min-width: 34rem) {
      .editing-capture > .capture-fields {
        grid-template-columns: repeat(2, 7em minmax(0, 1fr));
      }
    }
    @container (min-width: 54rem) {
      .editing-capture > .capture-fields {
        grid-template-columns: none;
        grid-template-rows: auto auto;
        grid-auto-flow: column;
        grid-auto-columns: minmax(0, 1fr);
      }
    }
    .capture-details textarea {
      display: block;
      box-sizing: border-box;
      width: 100%;
      resize: vertical;
      padding: 8px;
      background: var(--secondary-background-color);
      color: var(--primary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      overflow-wrap: anywhere;
    }
    .capture-details button {
      font: inherit;
      cursor: pointer;
      color: var(--primary-color);
      background: transparent;
      border: 0;
      padding: 10px 0;
      margin-inline-end: 8px;
    }
    .toolbar {
      align-items: center;
    }
    .toolbar > .control-group {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--e2a-gap, 12px);
      box-sizing: border-box;
      min-width: 0;
      max-width: 100%;
    }
    .toolbar ha-button {
      max-width: 100%;
    }
    .toolbar .block-duration {
      flex: 0 1 100px;
      width: 100px;
      min-width: 0;
      max-width: 100%;
    }
    .content {
      padding: 16px;
      min-width: 0;
      li > pre {
        margin: 0;
      }
    }
    .setup-alert {
      border-left: 4px solid var(--warning-color, #f4b400);
      background: var(--secondary-background-color);
      padding: 12px 16px;
      border-radius: var(--e2a-border-radius);
    }
    .setup-alert h3 {
      margin-top: 0;
    }
    .setup-alert code {
      font-family: var(--code-font-family, monospace);
    }
    .e2a-fallback-switch {
      width: 40px;
      height: 20px;
      accent-color: var(--primary-color);
    }`
]);
if (!customElements.get("e2a-learning-card")) {
  customElements.define("e2a-learning-card", E2ALearningCard);
}
class Event2ActionLearningCard extends E2ALearningCard {
}
if (!customElements.get("event2action-learning-card")) {
  customElements.define("event2action-learning-card", Event2ActionLearningCard);
}
window.customCards = window.customCards || [];
window.customCards.push({
  type: "event2action-learning-card",
  name: "Event2Action Learning Card",
  description: "Generic event learning and action mapping UI"
});
