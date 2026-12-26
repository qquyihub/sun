var be = Object.defineProperty;
var ve = (o, t, e) => t in o ? be(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : o[t] = e;
var x = (o, t, e) => ve(o, typeof t != "symbol" ? t + "" : t, e);
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const tt = globalThis, kt = tt.ShadowRoot && (tt.ShadyCSS === void 0 || tt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, re = Symbol(), Nt = /* @__PURE__ */ new WeakMap();
let ye = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== re) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (kt && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Nt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Nt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Tt = kt ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return ((i) => new ye(typeof i == "string" ? i : i + "", void 0, re))(e);
})(o) : o, { is: Ae, defineProperty: xe, getOwnPropertyDescriptor: we, getOwnPropertyNames: Ce, getOwnPropertySymbols: Ee, getPrototypeOf: ke } = Object, y = globalThis, zt = y.trustedTypes, Se = zt ? zt.emptyScript : "", ht = y.reactiveElementPolyfillSupport, D = (o, t) => o, $t = { toAttribute(o, t) {
  switch (t) {
    case Boolean:
      o = o ? Se : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, t) {
  let e = o;
  switch (t) {
    case Boolean:
      e = o !== null;
      break;
    case Number:
      e = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(o);
      } catch {
        e = null;
      }
  }
  return e;
} }, ne = (o, t) => !Ae(o, t), It = { attribute: !0, type: String, converter: $t, reflect: !1, useDefault: !1, hasChanged: ne };
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), y.litPropertyMetadata ?? (y.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let O = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = It) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && xe(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = we(this.prototype, t) ?? { get() {
      return this[e];
    }, set(n) {
      this[e] = n;
    } };
    return { get: s, set(n) {
      const h = s == null ? void 0 : s.call(this);
      r == null || r.call(this, n), this.requestUpdate(t, h, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? It;
  }
  static _$Ei() {
    if (this.hasOwnProperty(D("elementProperties"))) return;
    const t = ke(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(D("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(D("properties"))) {
      const e = this.properties, i = [...Ce(e), ...Ee(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(Tt(s));
    } else t !== void 0 && e.push(Tt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ((e, i) => {
      if (kt) e.adoptedStyleSheets = i.map((s) => s instanceof CSSStyleSheet ? s : s.styleSheet);
      else for (const s of i) {
        const r = document.createElement("style"), n = tt.litNonce;
        n !== void 0 && r.setAttribute("nonce", n), r.textContent = s.cssText, e.appendChild(r);
      }
    })(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var r;
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const n = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : $t).toAttribute(e, i.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, n;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const h = i.getPropertyOptions(s), a = typeof h.converter == "function" ? { fromAttribute: h.converter } : ((r = h.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? h.converter : $t;
      this._$Em = s;
      const d = a.fromAttribute(e, h.type);
      this[s] = d ?? ((n = this._$Ej) == null ? void 0 : n.get(s)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    var n;
    if (t !== void 0) {
      const h = this.constructor;
      if (s === !1 && (r = this[t]), i ?? (i = h.getPropertyOptions(t)), !((i.hasChanged ?? ne)(r, e) || i.useDefault && i.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(h._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: r }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? e ?? this[t]), r !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: h } = n, a = this[r];
        h !== !0 || this._$AL.has(r) || a === void 0 || this.C(r, void 0, n, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((s) => {
        var r;
        return (r = s.hostUpdate) == null ? void 0 : r.call(s);
      }), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostUpdated) == null ? void 0 : s.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
O.elementStyles = [], O.shadowRootOptions = { mode: "open" }, O[D("elementProperties")] = /* @__PURE__ */ new Map(), O[D("finalized")] = /* @__PURE__ */ new Map(), ht == null || ht({ ReactiveElement: O }), (y.reactiveElementVersions ?? (y.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const j = globalThis, Rt = (o) => o, st = j.trustedTypes, Bt = st ? st.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, ae = "$lit$", b = `lit$${Math.random().toFixed(9).slice(2)}$`, he = "?" + b, Ue = `<${he}>`, P = document, q = () => P.createComment(""), Z = (o) => o === null || typeof o != "object" && typeof o != "function", _t = Array.isArray, lt = `[ 	
\f\r]`, B = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Lt = /-->/g, Dt = />/g, w = RegExp(`>|${lt}(?:([^\\s"'>=/]+)(${lt}*=${lt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), jt = /'/g, Wt = /"/g, le = /^(?:script|style|textarea|title)$/i, St = /* @__PURE__ */ ((o) => (t, ...e) => ({ _$litType$: o, strings: t, values: e }))(1), T = Symbol.for("lit-noChange"), u = Symbol.for("lit-nothing"), Vt = /* @__PURE__ */ new WeakMap(), E = P.createTreeWalker(P, 129);
function de(o, t) {
  if (!_t(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bt !== void 0 ? Bt.createHTML(t) : t;
}
const Me = (o, t) => {
  const e = o.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = B;
  for (let h = 0; h < e; h++) {
    const a = o[h];
    let d, p, l = -1, c = 0;
    for (; c < a.length && (n.lastIndex = c, p = n.exec(a), p !== null); ) c = n.lastIndex, n === B ? p[1] === "!--" ? n = Lt : p[1] !== void 0 ? n = Dt : p[2] !== void 0 ? (le.test(p[2]) && (s = RegExp("</" + p[2], "g")), n = w) : p[3] !== void 0 && (n = w) : n === w ? p[0] === ">" ? (n = s ?? B, l = -1) : p[1] === void 0 ? l = -2 : (l = n.lastIndex - p[2].length, d = p[1], n = p[3] === void 0 ? w : p[3] === '"' ? Wt : jt) : n === Wt || n === jt ? n = w : n === Lt || n === Dt ? n = B : (n = w, s = void 0);
    const g = n === w && o[h + 1].startsWith("/>") ? " " : "";
    r += n === B ? a + Ue : l >= 0 ? (i.push(d), a.slice(0, l) + ae + a.slice(l) + b + g) : a + b + (l === -2 ? h : g);
  }
  return [de(o, r + (o[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class K {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, n = 0;
    const h = t.length - 1, a = this.parts, [d, p] = Me(t, e);
    if (this.el = K.createElement(d, i), E.currentNode = this.el.content, e === 2 || e === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (s = E.nextNode()) !== null && a.length < h; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const l of s.getAttributeNames()) if (l.endsWith(ae)) {
          const c = p[n++], g = s.getAttribute(l).split(b), m = /([.?@])?(.*)/.exec(c);
          a.push({ type: 1, index: r, name: m[2], strings: g, ctor: m[1] === "." ? He : m[1] === "?" ? Oe : m[1] === "@" ? Ne : nt }), s.removeAttribute(l);
        } else l.startsWith(b) && (a.push({ type: 6, index: r }), s.removeAttribute(l));
        if (le.test(s.tagName)) {
          const l = s.textContent.split(b), c = l.length - 1;
          if (c > 0) {
            s.textContent = st ? st.emptyScript : "";
            for (let g = 0; g < c; g++) s.append(l[g], q()), E.nextNode(), a.push({ type: 2, index: ++r });
            s.append(l[c], q());
          }
        }
      } else if (s.nodeType === 8) if (s.data === he) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = s.data.indexOf(b, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += b.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = P.createElement("template");
    return i.innerHTML = t, i;
  }
}
function z(o, t, e = o, i) {
  var n, h;
  if (t === T) return t;
  let s = i !== void 0 ? (n = e._$Co) == null ? void 0 : n[i] : e._$Cl;
  const r = Z(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((h = s == null ? void 0 : s._$AO) == null || h.call(s, !1), r === void 0 ? s = void 0 : (s = new r(o), s._$AT(o, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = z(o, s._$AS(o, t.values), s, i)), t;
}
class Pe {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? P).importNode(e, !0);
    E.currentNode = s;
    let r = E.nextNode(), n = 0, h = 0, a = i[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let d;
        a.type === 2 ? d = new Q(r, r.nextSibling, this, t) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, t) : a.type === 6 && (d = new Te(r, this, t)), this._$AV.push(d), a = i[++h];
      }
      n !== (a == null ? void 0 : a.index) && (r = E.nextNode(), n++);
    }
    return E.currentNode = P, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class Q {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = u, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = z(this, t, e), Z(t) ? t === u || t == null || t === "" ? (this._$AH !== u && this._$AR(), this._$AH = u) : t !== this._$AH && t !== T && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : ((i) => _t(i) || typeof (i == null ? void 0 : i[Symbol.iterator]) == "function")(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== u && Z(this._$AH) ? this._$AA.nextSibling.data = t : this.T(P.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = K.createElement(de(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(e);
    else {
      const n = new Pe(s, this), h = n.u(this.options);
      n.p(e), this.T(h), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = Vt.get(t.strings);
    return e === void 0 && Vt.set(t.strings, e = new K(t)), e;
  }
  k(t) {
    _t(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new Q(this.O(q()), this.O(q()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = Rt(t).nextSibling;
      Rt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class nt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = u, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = u;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = z(this, t, e, 0), n = !Z(t) || t !== this._$AH && t !== T, n && (this._$AH = t);
    else {
      const h = t;
      let a, d;
      for (t = r[0], a = 0; a < r.length - 1; a++) d = z(this, h[i + a], e, a), d === T && (d = this._$AH[a]), n || (n = !Z(d) || d !== this._$AH[a]), d === u ? t = u : t !== u && (t += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === u ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class He extends nt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === u ? void 0 : t;
  }
}
class Oe extends nt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== u);
  }
}
class Ne extends nt {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = z(this, t, e, 0) ?? u) === T) return;
    const i = this._$AH, s = t === u && i !== u || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== u && (i === u || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class Te {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    z(this, t);
  }
}
const dt = j.litHtmlPolyfillSupport;
dt == null || dt(K, Q), (j.litHtmlVersions ?? (j.litHtmlVersions = [])).push("3.3.2");
const U = globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class W extends O {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ((i, s, r) => {
      const n = (r == null ? void 0 : r.renderBefore) ?? s;
      let h = n._$litPart$;
      if (h === void 0) {
        const a = (r == null ? void 0 : r.renderBefore) ?? null;
        n._$litPart$ = h = new Q(s.insertBefore(q(), a), a, void 0, r ?? {});
      }
      return h._$AI(i), h;
    })(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return T;
  }
}
var se;
W._$litElement$ = !0, W.finalized = !0, (se = U.litElementHydrateSupport) == null || se.call(U, { LitElement: W });
const pt = U.litElementPolyfillSupport;
pt == null || pt({ LitElement: W }), (U.litElementVersions ?? (U.litElementVersions = [])).push("4.2.2");
class pe extends W {
  constructor() {
    super(), this._initialized = !1, this._eventListeners = /* @__PURE__ */ new Map();
  }
  initializeMicroApp() {
    this._initialized || (this._setupEventListeners(), this._initialized = !0);
  }
  connectedCallback() {
    super.connectedCallback(), this.initializeMicroApp(), this.onConnected();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._cleanupEventListeners(), this.onDisconnected();
  }
  attributeChangedCallback(t, e, i) {
    super.attributeChangedCallback(t, e, i), this.onAttributeChanged(t, e, i);
  }
  _setupEventListeners() {
  }
  _cleanupEventListeners() {
    const t = Array.from(this._eventListeners.entries());
    for (const [e, i] of t) i.forEach((s) => {
      window.removeEventListener(e, s);
    });
    this._eventListeners.clear();
  }
  addEventListener(t, e, i) {
    super.addEventListener(t, e, i);
  }
  dispatchCustomEvent(t, e) {
    const i = new CustomEvent(t, { bubbles: !0, composed: !0, detail: e });
    this.dispatchEvent(i);
  }
  onConnected() {
  }
  onDisconnected() {
  }
  onAttributeChanged(t, e, i) {
  }
  render() {
    return St``;
  }
}
class Ut extends pe {
  constructor() {
    super(), this.spCtx = { api: {}, darkMode: !1, language: "zh-CN", networkMode: "wan", staticPath: "", role: 0, background: "", widgetInfo: {}, customParam: {} };
  }
  updateContext(t) {
    if (!t || typeof t != "object") return;
    const e = Object.fromEntries(Object.entries(t).filter(([i, s]) => s !== void 0));
    this.spCtx = { ...this.spCtx, ...e };
  }
  firstUpdated(t) {
    var e;
    (e = super.firstUpdated) == null || e.call(this, t), this.onFirstRendered();
  }
  updated(t) {
    if (super.updated(t), t.has("spCtx")) {
      const e = t.get("spCtx") || {}, i = this.spCtx;
      i.darkMode !== e.darkMode && this.onDarkModeChanged(i.darkMode, e.darkMode), i.language !== e.language && this.onLanguageChanged(i.language, e.language), i.networkMode !== e.networkMode && this.onNetworkModeChanged(i.networkMode, e.networkMode);
    }
  }
  onConnected() {
    super.onConnected(), this.onInitialized({ widgetInfo: this.spCtx.widgetInfo, customParam: this.spCtx.customParam });
  }
  onInitialized(t) {
  }
  onFirstRendered() {
  }
  onDarkModeChanged(t, e) {
  }
  onLanguageChanged(t, e) {
  }
  onNetworkModeChanged(t, e) {
  }
  render() {
    return St``;
  }
}
Ut.properties = { spCtx: { type: Object, attribute: !1 } };
class ce extends pe {
  constructor() {
    super(), this.spCtx = { api: {}, darkMode: !1, language: "zh-CN", networkMode: "wan", staticPath: "", role: 0, widgetInfo: {} };
  }
  updateContext(t) {
    if (!t || typeof t != "object") return;
    const e = Object.fromEntries(Object.entries(t).filter(([i, s]) => s !== void 0));
    this.spCtx = { ...this.spCtx, ...e };
  }
  firstUpdated(t) {
    var e;
    (e = super.firstUpdated) == null || e.call(this, t), this.onFirstRendered();
  }
  updated(t) {
    if (super.updated(t), t.has("spCtx")) {
      const e = t.get("spCtx") || {}, i = this.spCtx;
      i.widgetInfo !== e.widgetInfo && this.onWidgetInfoChanged(i.widgetInfo, e.widgetInfo), i.darkMode !== e.darkMode && this.onDarkModeChanged(i.darkMode, e.darkMode), i.language !== e.language && this.onLanguageChanged(i.language, e.language), i.networkMode !== e.networkMode && this.onNetworkModeChanged(i.networkMode, e.networkMode);
    }
  }
  onConnected() {
    super.onConnected(), this.onInitialized();
  }
  onInitialized() {
  }
  onFirstRendered() {
  }
  onDarkModeChanged(t, e) {
  }
  onLanguageChanged(t, e) {
  }
  onNetworkModeChanged(t, e) {
  }
  onWidgetInfoChanged(t, e) {
  }
  render() {
    return St``;
  }
}
ce.properties = { spCtx: { type: Object, attribute: !1 } };
const ze = "1.0.15";
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const et = globalThis, Mt = et.ShadowRoot && (et.ShadyCSS === void 0 || et.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Pt = Symbol(), Ft = /* @__PURE__ */ new WeakMap();
let ue = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Pt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Mt && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = Ft.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && Ft.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Ie = (o) => new ue(typeof o == "string" ? o : o + "", void 0, Pt), Ht = (o, ...t) => {
  const e = o.length === 1 ? o[0] : t.reduce((i, s, r) => i + ((n) => {
    if (n._$cssResult$ === !0) return n.cssText;
    if (typeof n == "number") return n;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + n + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + o[r + 1], o[0]);
  return new ue(e, o, Pt);
}, Re = (o, t) => {
  if (Mt) o.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const i = document.createElement("style"), s = et.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = e.cssText, o.appendChild(i);
  }
}, qt = Mt ? (o) => o : (o) => o instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const i of t.cssRules) e += i.cssText;
  return Ie(e);
})(o) : o;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Be, defineProperty: Le, getOwnPropertyDescriptor: De, getOwnPropertyNames: je, getOwnPropertySymbols: We, getPrototypeOf: Ve } = Object, A = globalThis, Zt = A.trustedTypes, Fe = Zt ? Zt.emptyScript : "", ct = A.reactiveElementPolyfillSupport, V = (o, t) => o, mt = { toAttribute(o, t) {
  switch (t) {
    case Boolean:
      o = o ? Fe : null;
      break;
    case Object:
    case Array:
      o = o == null ? o : JSON.stringify(o);
  }
  return o;
}, fromAttribute(o, t) {
  let e = o;
  switch (t) {
    case Boolean:
      e = o !== null;
      break;
    case Number:
      e = o === null ? null : Number(o);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(o);
      } catch {
        e = null;
      }
  }
  return e;
} }, fe = (o, t) => !Be(o, t), Kt = { attribute: !0, type: String, converter: mt, reflect: !1, useDefault: !1, hasChanged: fe };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), A.litPropertyMetadata ?? (A.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let N = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Kt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = Symbol(), s = this.getPropertyDescriptor(t, i, e);
      s !== void 0 && Le(this.prototype, t, s);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: s, set: r } = De(this.prototype, t) ?? { get() {
      return this[e];
    }, set(n) {
      this[e] = n;
    } };
    return { get: s, set(n) {
      const h = s == null ? void 0 : s.call(this);
      r == null || r.call(this, n), this.requestUpdate(t, h, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Kt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(V("elementProperties"))) return;
    const t = Ve(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(V("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(V("properties"))) {
      const e = this.properties, i = [...je(e), ...We(e)];
      for (const s of i) this.createProperty(s, e[s]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, s] of e) this.elementProperties.set(i, s);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const s = this._$Eu(e, i);
      s !== void 0 && this._$Eh.set(s, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const s of i) e.unshift(qt(s));
    } else t !== void 0 && e.push(qt(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var t;
    this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (t = this.constructor.l) == null || t.forEach((e) => e(this));
  }
  addController(t) {
    var e;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && ((e = t.hostConnected) == null || e.call(t));
  }
  removeController(t) {
    var e;
    (e = this._$EO) == null || e.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Re(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    var t;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostConnected) == null ? void 0 : i.call(e);
    });
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    var t;
    (t = this._$EO) == null || t.forEach((e) => {
      var i;
      return (i = e.hostDisconnected) == null ? void 0 : i.call(e);
    });
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    var r;
    const i = this.constructor.elementProperties.get(t), s = this.constructor._$Eu(t, i);
    if (s !== void 0 && i.reflect === !0) {
      const n = (((r = i.converter) == null ? void 0 : r.toAttribute) !== void 0 ? i.converter : mt).toAttribute(e, i.type);
      this._$Em = t, n == null ? this.removeAttribute(s) : this.setAttribute(s, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    var r, n;
    const i = this.constructor, s = i._$Eh.get(t);
    if (s !== void 0 && this._$Em !== s) {
      const h = i.getPropertyOptions(s), a = typeof h.converter == "function" ? { fromAttribute: h.converter } : ((r = h.converter) == null ? void 0 : r.fromAttribute) !== void 0 ? h.converter : mt;
      this._$Em = s;
      const d = a.fromAttribute(e, h.type);
      this[s] = d ?? ((n = this._$Ej) == null ? void 0 : n.get(s)) ?? d, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, s = !1, r) {
    var n;
    if (t !== void 0) {
      const h = this.constructor;
      if (s === !1 && (r = this[t]), i ?? (i = h.getPropertyOptions(t)), !((i.hasChanged ?? fe)(r, e) || i.useDefault && i.reflect && r === ((n = this._$Ej) == null ? void 0 : n.get(t)) && !this.hasAttribute(h._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: s, wrapped: r }, n) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, n ?? e ?? this[t]), r !== !0 || n !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), s === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var i;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [r, n] of this._$Ep) this[r] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [r, n] of s) {
        const { wrapped: h } = n, a = this[r];
        h !== !0 || this._$AL.has(r) || a === void 0 || this.C(r, void 0, n, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), (i = this._$EO) == null || i.forEach((s) => {
        var r;
        return (r = s.hostUpdate) == null ? void 0 : r.call(s);
      }), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    var e;
    (e = this._$EO) == null || e.forEach((i) => {
      var s;
      return (s = i.hostUpdated) == null ? void 0 : s.call(i);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
N.elementStyles = [], N.shadowRootOptions = { mode: "open" }, N[V("elementProperties")] = /* @__PURE__ */ new Map(), N[V("finalized")] = /* @__PURE__ */ new Map(), ct == null || ct({ ReactiveElement: N }), (A.reactiveElementVersions ?? (A.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, Jt = (o) => o, ot = F.trustedTypes, Xt = ot ? ot.createPolicy("lit-html", { createHTML: (o) => o }) : void 0, ge = "$lit$", v = `lit$${Math.random().toFixed(9).slice(2)}$`, $e = "?" + v, qe = `<${$e}>`, H = document, J = () => H.createComment(""), X = (o) => o === null || typeof o != "object" && typeof o != "function", Ot = Array.isArray, Ze = (o) => Ot(o) || typeof (o == null ? void 0 : o[Symbol.iterator]) == "function", ut = `[ 	
\f\r]`, L = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Gt = /-->/g, Qt = />/g, C = RegExp(`>|${ut}(?:([^\\s"'>=/]+)(${ut}*=${ut}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Yt = /'/g, te = /"/g, _e = /^(?:script|style|textarea|title)$/i, Ke = (o) => (t, ...e) => ({ _$litType$: o, strings: t, values: e }), _ = Ke(1), I = Symbol.for("lit-noChange"), f = Symbol.for("lit-nothing"), ee = /* @__PURE__ */ new WeakMap(), k = H.createTreeWalker(H, 129);
function me(o, t) {
  if (!Ot(o) || !o.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Xt !== void 0 ? Xt.createHTML(t) : t;
}
const Je = (o, t) => {
  const e = o.length - 1, i = [];
  let s, r = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", n = L;
  for (let h = 0; h < e; h++) {
    const a = o[h];
    let d, p, l = -1, c = 0;
    for (; c < a.length && (n.lastIndex = c, p = n.exec(a), p !== null); ) c = n.lastIndex, n === L ? p[1] === "!--" ? n = Gt : p[1] !== void 0 ? n = Qt : p[2] !== void 0 ? (_e.test(p[2]) && (s = RegExp("</" + p[2], "g")), n = C) : p[3] !== void 0 && (n = C) : n === C ? p[0] === ">" ? (n = s ?? L, l = -1) : p[1] === void 0 ? l = -2 : (l = n.lastIndex - p[2].length, d = p[1], n = p[3] === void 0 ? C : p[3] === '"' ? te : Yt) : n === te || n === Yt ? n = C : n === Gt || n === Qt ? n = L : (n = C, s = void 0);
    const g = n === C && o[h + 1].startsWith("/>") ? " " : "";
    r += n === L ? a + qe : l >= 0 ? (i.push(d), a.slice(0, l) + ge + a.slice(l) + v + g) : a + v + (l === -2 ? h : g);
  }
  return [me(o, r + (o[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), i];
};
class G {
  constructor({ strings: t, _$litType$: e }, i) {
    let s;
    this.parts = [];
    let r = 0, n = 0;
    const h = t.length - 1, a = this.parts, [d, p] = Je(t, e);
    if (this.el = G.createElement(d, i), k.currentNode = this.el.content, e === 2 || e === 3) {
      const l = this.el.content.firstChild;
      l.replaceWith(...l.childNodes);
    }
    for (; (s = k.nextNode()) !== null && a.length < h; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const l of s.getAttributeNames()) if (l.endsWith(ge)) {
          const c = p[n++], g = s.getAttribute(l).split(v), m = /([.?@])?(.*)/.exec(c);
          a.push({ type: 1, index: r, name: m[2], strings: g, ctor: m[1] === "." ? Ge : m[1] === "?" ? Qe : m[1] === "@" ? Ye : at }), s.removeAttribute(l);
        } else l.startsWith(v) && (a.push({ type: 6, index: r }), s.removeAttribute(l));
        if (_e.test(s.tagName)) {
          const l = s.textContent.split(v), c = l.length - 1;
          if (c > 0) {
            s.textContent = ot ? ot.emptyScript : "";
            for (let g = 0; g < c; g++) s.append(l[g], J()), k.nextNode(), a.push({ type: 2, index: ++r });
            s.append(l[c], J());
          }
        }
      } else if (s.nodeType === 8) if (s.data === $e) a.push({ type: 2, index: r });
      else {
        let l = -1;
        for (; (l = s.data.indexOf(v, l + 1)) !== -1; ) a.push({ type: 7, index: r }), l += v.length - 1;
      }
      r++;
    }
  }
  static createElement(t, e) {
    const i = H.createElement("template");
    return i.innerHTML = t, i;
  }
}
function R(o, t, e = o, i) {
  var n, h;
  if (t === I) return t;
  let s = i !== void 0 ? (n = e._$Co) == null ? void 0 : n[i] : e._$Cl;
  const r = X(t) ? void 0 : t._$litDirective$;
  return (s == null ? void 0 : s.constructor) !== r && ((h = s == null ? void 0 : s._$AO) == null || h.call(s, !1), r === void 0 ? s = void 0 : (s = new r(o), s._$AT(o, e, i)), i !== void 0 ? (e._$Co ?? (e._$Co = []))[i] = s : e._$Cl = s), s !== void 0 && (t = R(o, s._$AS(o, t.values), s, i)), t;
}
class Xe {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: i } = this._$AD, s = ((t == null ? void 0 : t.creationScope) ?? H).importNode(e, !0);
    k.currentNode = s;
    let r = k.nextNode(), n = 0, h = 0, a = i[0];
    for (; a !== void 0; ) {
      if (n === a.index) {
        let d;
        a.type === 2 ? d = new Y(r, r.nextSibling, this, t) : a.type === 1 ? d = new a.ctor(r, a.name, a.strings, this, t) : a.type === 6 && (d = new ti(r, this, t)), this._$AV.push(d), a = i[++h];
      }
      n !== (a == null ? void 0 : a.index) && (r = k.nextNode(), n++);
    }
    return k.currentNode = H, s;
  }
  p(t) {
    let e = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(t, i, e), e += i.strings.length - 2) : i._$AI(t[e])), e++;
  }
}
class Y {
  get _$AU() {
    var t;
    return ((t = this._$AM) == null ? void 0 : t._$AU) ?? this._$Cv;
  }
  constructor(t, e, i, s) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = i, this.options = s, this._$Cv = (s == null ? void 0 : s.isConnected) ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && (t == null ? void 0 : t.nodeType) === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = R(this, t, e), X(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== I && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : Ze(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && X(this._$AH) ? this._$AA.nextSibling.data = t : this.T(H.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    var r;
    const { values: e, _$litType$: i } = t, s = typeof i == "number" ? this._$AC(t) : (i.el === void 0 && (i.el = G.createElement(me(i.h, i.h[0]), this.options)), i);
    if (((r = this._$AH) == null ? void 0 : r._$AD) === s) this._$AH.p(e);
    else {
      const n = new Xe(s, this), h = n.u(this.options);
      n.p(e), this.T(h), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = ee.get(t.strings);
    return e === void 0 && ee.set(t.strings, e = new G(t)), e;
  }
  k(t) {
    Ot(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let i, s = 0;
    for (const r of t) s === e.length ? e.push(i = new Y(this.O(J()), this.O(J()), this, this.options)) : i = e[s], i._$AI(r), s++;
    s < e.length && (this._$AR(i && i._$AB.nextSibling, s), e.length = s);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    var i;
    for ((i = this._$AP) == null ? void 0 : i.call(this, !1, !0, e); t !== this._$AB; ) {
      const s = Jt(t).nextSibling;
      Jt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    var e;
    this._$AM === void 0 && (this._$Cv = t, (e = this._$AP) == null || e.call(this, t));
  }
}
class at {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, i, s, r) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = t, this.name = e, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(t, e = this, i, s) {
    const r = this.strings;
    let n = !1;
    if (r === void 0) t = R(this, t, e, 0), n = !X(t) || t !== this._$AH && t !== I, n && (this._$AH = t);
    else {
      const h = t;
      let a, d;
      for (t = r[0], a = 0; a < r.length - 1; a++) d = R(this, h[i + a], e, a), d === I && (d = this._$AH[a]), n || (n = !X(d) || d !== this._$AH[a]), d === f ? t = f : t !== f && (t += (d ?? "") + r[a + 1]), this._$AH[a] = d;
    }
    n && !s && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class Ge extends at {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class Qe extends at {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class Ye extends at {
  constructor(t, e, i, s, r) {
    super(t, e, i, s, r), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = R(this, t, e, 0) ?? f) === I) return;
    const i = this._$AH, s = t === f && i !== f || t.capture !== i.capture || t.once !== i.once || t.passive !== i.passive, r = t !== f && (i === f || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    var e;
    typeof this._$AH == "function" ? this._$AH.call(((e = this.options) == null ? void 0 : e.host) ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ti {
  constructor(t, e, i) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    R(this, t);
  }
}
const ft = F.litHtmlPolyfillSupport;
ft == null || ft(G, Y), (F.litHtmlVersions ?? (F.litHtmlVersions = [])).push("3.3.3");
const ei = (o, t, e) => {
  const i = (e == null ? void 0 : e.renderBefore) ?? t;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = (e == null ? void 0 : e.renderBefore) ?? null;
    i._$litPart$ = s = new Y(t.insertBefore(J(), r), r, void 0, e ?? {});
  }
  return s._$AI(o), s;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const M = globalThis;
class it extends N {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var e;
    const t = super.createRenderRoot();
    return (e = this.renderOptions).renderBefore ?? (e.renderBefore = t.firstChild), t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = ei(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var t;
    super.connectedCallback(), (t = this._$Do) == null || t.setConnected(!0);
  }
  disconnectedCallback() {
    var t;
    super.disconnectedCallback(), (t = this._$Do) == null || t.setConnected(!1);
  }
  render() {
    return I;
  }
}
var oe;
it._$litElement$ = !0, it.finalized = !0, (oe = M.litElementHydrateSupport) == null || oe.call(M, { LitElement: it });
const gt = M.litElementPolyfillSupport;
gt == null || gt({ LitElement: it });
(M.litElementVersions ?? (M.litElementVersions = [])).push("4.2.2");
const $ = Object.freeze({
  title: "网页嵌入",
  outerUrl: "",
  popupUrl: "",
  clickBehavior: "default",
  popupWidth: 900,
  popupHeight: 640
}), ii = Object.freeze(["default", "popup", "disabled"]), bt = 320, vt = 2400, yt = 240, At = 1600;
function S(o = "") {
  const t = String(o).trim();
  if (!t) return "";
  try {
    const e = new URL(t);
    return ["http:", "https:"].includes(e.protocol) ? e.href : "";
  } catch {
    return "";
  }
}
function rt(o, t, e, i) {
  const s = Number(o);
  return Number.isFinite(s) ? Math.min(e, Math.max(t, Math.round(s))) : i;
}
function xt(o = {}) {
  return {
    title: String(o.title || $.title).trim() || $.title,
    outerUrl: S(o.outerUrl),
    popupUrl: S(o.popupUrl),
    clickBehavior: ii.includes(o.clickBehavior) ? o.clickBehavior : $.clickBehavior,
    popupWidth: rt(
      o.popupWidth,
      bt,
      vt,
      $.popupWidth
    ),
    popupHeight: rt(
      o.popupHeight,
      yt,
      At,
      $.popupHeight
    )
  };
}
class wt extends ce {
  constructor() {
    super(), this._loaded = !1, this._message = "";
  }
  onWidgetInfoChanged() {
    this._loaded = !1, this._message = "";
  }
  _openPopup() {
    var i, s;
    const t = xt((s = (i = this.spCtx) == null ? void 0 : i.widgetInfo) == null ? void 0 : s.config), e = t.popupUrl || t.outerUrl;
    if (!e) {
      this._showMessage("请先配置弹窗网址。");
      return;
    }
    try {
      this.spCtx.api.window.open({
        componentName: "iframe-widget-page",
        title: t.title,
        windowConfig: {
          width: t.popupWidth,
          height: t.popupHeight,
          background: "#ffffff",
          resize: !0,
          move: !0,
          showFullscreenBtn: !0
        },
        customParam: { url: e }
      });
    } catch (r) {
      this._showMessage(`打开弹窗失败：${(r == null ? void 0 : r.message) || "未知错误"}`);
    }
  }
  _openConfig(t) {
    var e;
    t == null || t.stopPropagation();
    try {
      this.spCtx.api.window.open({
        componentName: "iframe-widget-config",
        title: "网页嵌入设置",
        windowConfig: {
          width: 620,
          height: 720,
          background: "#f8fafc",
          resize: !0,
          move: !0,
          showMask: !1
        },
        customParam: {
          widgetInfo: (e = this.spCtx) == null ? void 0 : e.widgetInfo
        }
      });
    } catch (i) {
      this._showMessage(`打开配置失败：${(i == null ? void 0 : i.message) || "未知错误"}`);
    }
  }
  _showMessage(t) {
    this._message = t, window.setTimeout(() => {
      this._message = "";
    }, 3e3);
  }
  render() {
    var i, s, r;
    const t = xt((s = (i = this.spCtx) == null ? void 0 : i.widgetInfo) == null ? void 0 : s.config), e = ((r = this.spCtx) == null ? void 0 : r.darkMode) ?? !1;
    return t.outerUrl ? _`
      <div class="frame-shell" ?dark=${e}>
        ${this._loaded ? "" : _`<div class="loading">正在加载网页...</div>`}
        <iframe
          src=${t.outerUrl}
          title=${t.title}
          referrerpolicy="strict-origin-when-cross-origin"
          @load=${() => this._loaded = !0}
        ></iframe>
        ${t.clickBehavior === "popup" ? _`<button class="interaction-layer popup" type="button" aria-label="在弹窗中打开" @click=${this._openPopup}></button>` : ""}
        ${t.clickBehavior === "disabled" ? _`<div class="interaction-layer disabled" title="此网页已禁止交互"></div>` : ""}
        ${t.clickBehavior === "default" ? _`
          <button class="settings-button" type="button" title="打开小部件配置" aria-label="打开小部件配置" @click=${this._openConfig}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"></path>
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.86 2.86-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 .6 1.7 1.7 0 0 0-.4 1.1V21H9.55v-.1A1.7 1.7 0 0 0 8.5 19.4a1.7 1.7 0 0 0-1.88.34l-.06.06-2.86-2.86.06-.06A1.7 1.7 0 0 0 4.1 15a1.7 1.7 0 0 0-.6-1 1.7 1.7 0 0 0-1.1-.4H2V9.55h.4A1.7 1.7 0 0 0 4.1 8.5a1.7 1.7 0 0 0-.34-1.88l-.06-.06L6.56 3.7l.06.06A1.7 1.7 0 0 0 8.5 4.1a1.7 1.7 0 0 0 1-.6A1.7 1.7 0 0 0 9.9 2.4V2h4.05v.4A1.7 1.7 0 0 0 15 4.1a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.86 2.86-.06.06A1.7 1.7 0 0 0 19.4 8.5a1.7 1.7 0 0 0 .6 1 1.7 1.7 0 0 0 1.1.4h.4v4.05h-.4A1.7 1.7 0 0 0 19.4 15Z"></path>
            </svg>
          </button>
        ` : ""}
        ${this._message ? _`<div class="message">${this._message}</div>` : ""}
      </div>
    ` : _`
        <div class="empty" ?dark=${e}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5h16v14H4zM4 9h16M8 7h.01M11 7h.01"></path>
          </svg>
          <strong>尚未配置网页</strong>
          <span>打开小部件配置并填写外层网址</span>
        </div>
      `;
  }
}
x(wt, "properties", {
  spCtx: { type: Object, attribute: !1 },
  _loaded: { state: !0 },
  _message: { state: !0 }
}), x(wt, "styles", Ht`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
      border-radius: inherit;
      background: transparent;
      contain: paint;
    }

    * { box-sizing: border-box; }

    .frame-shell {
      position: relative;
      width: 100%;
      height: 100%;
      overflow: hidden;
      border-radius: inherit;
      background: transparent;
    }

    .frame-shell[dark] { background: transparent; }

    iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
      border-radius: inherit;
      background: transparent;
    }

    .loading,
    .message {
      position: absolute;
      z-index: 3;
      left: 50%;
      transform: translateX(-50%);
      border-radius: 8px;
      color: #475569;
      background: rgba(255, 255, 255, 0.92);
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
      font: 600 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .loading { top: 12px; padding: 7px 10px; }
    .message { bottom: 12px; padding: 8px 12px; color: #b91c1c; }

    .interaction-layer {
      position: absolute;
      z-index: 2;
      inset: 0;
      width: 100%;
      height: 100%;
      border: 0;
      background: transparent;
    }

    .popup { cursor: pointer; }
    .popup:hover { background: rgba(14, 165, 233, 0.06); }
    .popup:focus-visible { outline: 3px solid #0ea5e9; outline-offset: -3px; }
    .disabled { cursor: not-allowed; }

    .settings-button {
      position: absolute;
      z-index: 4;
      top: 7px;
      right: 7px;
      display: grid;
      place-items: center;
      width: 30px;
      height: 30px;
      padding: 0;
      border: 0;
      border-radius: 8px;
      cursor: pointer;
      color: #0f172a;
      background: transparent;
      box-shadow: none;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 160ms ease, visibility 160ms ease, background 160ms ease;
    }

    .frame-shell:hover .settings-button,
    .settings-button:focus-visible {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }

    .settings-button:hover { background: transparent; }
    .settings-button:focus-visible { outline: 3px solid #38bdf8; outline-offset: 2px; }

    .settings-button svg {
      width: 16px;
      height: 16px;
      fill: none;
      stroke: currentColor;
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 1.7;
    }

    .empty {
      width: 100%;
      height: 100%;
      display: grid;
      place-content: center;
      justify-items: center;
      gap: 6px;
      padding: 14px;
      text-align: center;
      color: #0f172a;
      background: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .empty[dark] {
      color: #e2e8f0;
      background: #0f172a;
    }

    .empty svg {
      width: 28px;
      fill: none;
      stroke: #0ea5e9;
      stroke-width: 1.7;
    }

    .empty strong { font-size: 13px; }
    .empty span { color: #64748b; font-size: 11px; line-height: 1.4; }
  `);
class Ct extends Ut {
  constructor() {
    super(), this._widgetInfo = null, this._title = $.title, this._outerUrl = $.outerUrl, this._popupUrl = $.popupUrl, this._clickBehavior = $.clickBehavior, this._popupWidth = $.popupWidth, this._popupHeight = $.popupHeight, this._message = "", this._messageType = "info", this._saving = !1;
  }
  onInitialized({ widgetInfo: t, customParam: e }) {
    var r;
    this._widgetInfo = (e == null ? void 0 : e.widgetInfo) || t;
    const i = ((r = this._widgetInfo) == null ? void 0 : r.config) || {}, s = xt(i);
    this._title = i.title ?? s.title, this._outerUrl = i.outerUrl ?? s.outerUrl, this._popupUrl = i.popupUrl ?? s.popupUrl, this._clickBehavior = s.clickBehavior, this._popupWidth = s.popupWidth, this._popupHeight = s.popupHeight;
  }
  _setMessage(t, e = "info") {
    this._message = t, this._messageType = e;
  }
  _validate() {
    return S(this._outerUrl) ? String(this._popupUrl).trim() && !S(this._popupUrl) ? "弹窗网址无效，仅支持 http:// 或 https:// 地址。" : "" : "请填写有效的外层网址，仅支持 http:// 或 https:// 地址。";
  }
  async _save() {
    var r;
    const t = this._validate();
    if (t) {
      this._setMessage(t, "error");
      return;
    }
    const e = this._widgetInfo || ((r = this.spCtx) == null ? void 0 : r.widgetInfo) || {}, i = {
      title: String(this._title || "").trim() || $.title,
      outerUrl: S(this._outerUrl),
      popupUrl: S(this._popupUrl),
      clickBehavior: this._clickBehavior,
      popupWidth: rt(
        this._popupWidth,
        bt,
        vt,
        $.popupWidth
      ),
      popupHeight: rt(
        this._popupHeight,
        yt,
        At,
        $.popupHeight
      )
    }, s = {
      ...e,
      config: {
        ...e.config,
        ...i,
        updatedAt: Date.now()
      }
    };
    this._saving = !0, this._message = "";
    try {
      await this.spCtx.api.widget.save(s), this._widgetInfo = s, this._outerUrl = i.outerUrl, this._popupUrl = i.popupUrl, this._popupWidth = i.popupWidth, this._popupHeight = i.popupHeight, this._setMessage("配置已保存。", "success");
    } catch (n) {
      this._setMessage(`保存失败：${(n == null ? void 0 : n.message) || "未知错误"}`, "error");
    } finally {
      this._saving = !1;
    }
  }
  render() {
    var i, s, r, n;
    const t = ((i = this.spCtx) == null ? void 0 : i.darkMode) ?? !1, e = ((s = this._widgetInfo) == null ? void 0 : s.gridSize) || ((n = (r = this.spCtx) == null ? void 0 : r.widgetInfo) == null ? void 0 : n.gridSize) || "由 Sun-Panel 选择";
    return _`
      <div class="container" ?dark=${t}>
        <header>
          <div>
            <h1>网页嵌入设置</h1>
            <p>配置卡片内嵌网页，以及点击卡片时的交互方式。</p>
          </div>
          <span class="size-badge">${e}</span>
        </header>

        <section>
          <h2>网页内容</h2>
          <div class="form-grid">
            <label class="wide">
              弹窗标题
              <input
                type="text"
                maxlength="80"
                .value=${this._title}
                placeholder="网页嵌入"
                @input=${(h) => this._title = h.target.value}
              >
              <small>仅用于 Sun-Panel 弹窗标题，不会占用卡片空间。</small>
            </label>
            <label class="wide">
              外层网址 <span class="required">*</span>
              <input
                type="url"
                .value=${this._outerUrl}
                placeholder="https://example.com"
                @input=${(h) => this._outerUrl = h.target.value}
              >
              <small>此网址会直接嵌入小部件卡片。</small>
            </label>
          </div>
        </section>

        <section>
          <h2>点击行为</h2>
          <div class="behavior-grid">
            ${this._behaviorOption("default", "默认交互", "直接操作卡片内的网页。")}
            ${this._behaviorOption("popup", "弹窗打开", "点击卡片后在 Sun-Panel 弹窗中打开网页。")}
            ${this._behaviorOption("disabled", "禁用交互", "只展示网页，阻止鼠标和触摸操作。")}
          </div>
        </section>

        ${this._clickBehavior === "popup" ? _`
          <section>
            <h2>弹窗设置</h2>
            <div class="form-grid">
              <label class="wide">
                弹窗网址
                <input
                  type="url"
                  .value=${this._popupUrl}
                  placeholder="留空时复用外层网址"
                  @input=${(h) => this._popupUrl = h.target.value}
                >
              </label>
              <label>
                弹窗宽度
                <input
                  type="number"
                  min=${bt}
                  max=${vt}
                  .value=${String(this._popupWidth)}
                  @input=${(h) => this._popupWidth = h.target.value}
                >
              </label>
              <label>
                弹窗高度
                <input
                  type="number"
                  min=${yt}
                  max=${At}
                  .value=${String(this._popupHeight)}
                  @input=${(h) => this._popupHeight = h.target.value}
                >
              </label>
            </div>
          </section>
        ` : ""}

        <aside>
          <strong>嵌入限制与安全提示</strong>
          <p>部分网站会通过 CSP 或 X-Frame-Options 禁止 iframe 嵌入，出现空白或拒绝连接时需由目标网站调整策略。本应用采用兼容优先模式，请只填写你信任的网址。</p>
        </aside>

        ${this._message ? _`<div class="message ${this._messageType}" role="status">${this._message}</div>` : ""}

        <footer>
          <button class="primary" type="button" @click=${this._save} ?disabled=${this._saving}>
            ${this._saving ? "保存中..." : "保存配置"}
          </button>
        </footer>
      </div>
    `;
  }
  _behaviorOption(t, e, i) {
    return _`
      <label class="behavior ${this._clickBehavior === t ? "selected" : ""}">
        <input
          type="radio"
          name="clickBehavior"
          value=${t}
          .checked=${this._clickBehavior === t}
          @change=${() => this._clickBehavior = t}
        >
        <span>
          <strong>${e}</strong>
          <small>${i}</small>
        </span>
      </label>
    `;
  }
}
x(Ct, "properties", {
  spCtx: { type: Object, attribute: !1 },
  _widgetInfo: { state: !0 },
  _title: { state: !0 },
  _outerUrl: { state: !0 },
  _popupUrl: { state: !0 },
  _clickBehavior: { state: !0 },
  _popupWidth: { state: !0 },
  _popupHeight: { state: !0 },
  _message: { state: !0 },
  _messageType: { state: !0 },
  _saving: { state: !0 }
}), x(Ct, "styles", Ht`
    :host {
      display: block;
      width: 100%;
      min-height: 100%;
    }

    * { box-sizing: border-box; }

    .container {
      min-height: 100%;
      padding: 18px;
      color: #0f172a;
      background: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    }

    .container[dark] { color: #e2e8f0; background: #0f172a; }

    header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 14px;
    }

    h1 { margin: 0 0 4px; font-size: 21px; line-height: 1.25; }
    h2 { margin: 0 0 12px; font-size: 13px; }
    p { margin: 0; color: #64748b; font-size: 12px; line-height: 1.55; }

    .size-badge {
      flex: none;
      padding: 5px 8px;
      border-radius: 999px;
      color: #0369a1;
      background: #e0f2fe;
      font-size: 11px;
      font-weight: 800;
    }

    section, aside {
      margin-bottom: 12px;
      padding: 14px;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      background: #ffffff;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.04);
    }

    .container[dark] section, .container[dark] aside {
      border-color: #334155;
      background: #1e293b;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .wide { grid-column: 1 / -1; }

    label {
      display: block;
      color: #334155;
      font-size: 12px;
      font-weight: 750;
    }

    .container[dark] label { color: #cbd5e1; }
    .required { color: #dc2626; }

    input[type="text"], input[type="url"], input[type="number"] {
      display: block;
      width: 100%;
      height: 38px;
      margin-top: 6px;
      padding: 0 11px;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      outline: none;
      color: #0f172a;
      background: #ffffff;
      font: 500 13px/1.4 inherit;
      transition: border-color 160ms ease, box-shadow 160ms ease;
    }

    input:focus {
      border-color: #0ea5e9;
      box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.14);
    }

    .container[dark] input[type="text"],
    .container[dark] input[type="url"],
    .container[dark] input[type="number"] {
      border-color: #475569;
      color: #f8fafc;
      background: #0f172a;
    }

    small {
      display: block;
      margin-top: 5px;
      color: #64748b;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.45;
    }

    .behavior-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 9px;
    }

    .behavior {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      min-height: 76px;
      padding: 11px;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      cursor: pointer;
      background: #ffffff;
      transition: border-color 160ms ease, background 160ms ease;
    }

    .behavior:hover, .behavior.selected {
      border-color: #0ea5e9;
      background: #f0f9ff;
    }

    .container[dark] .behavior {
      border-color: #475569;
      background: #0f172a;
    }

    .container[dark] .behavior:hover, .container[dark] .behavior.selected {
      border-color: #38bdf8;
      background: #082f49;
    }

    .behavior input {
      flex: none;
      margin: 3px 0 0;
      accent-color: #0284c7;
    }

    .behavior strong { display: block; font-size: 12px; }

    aside { border-color: #bae6fd; background: #f0f9ff; }
    aside strong { display: block; margin-bottom: 5px; color: #0369a1; font-size: 12px; }
    .container[dark] aside { border-color: #0c4a6e; background: #082f49; }
    .container[dark] aside strong { color: #7dd3fc; }

    .message {
      margin-bottom: 12px;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 650;
    }

    .message.info { color: #1d4ed8; background: #eff6ff; }
    .message.success { color: #047857; background: #ecfdf5; }
    .message.error { color: #b91c1c; background: #fef2f2; }

    footer {
      position: sticky;
      bottom: 0;
      display: flex;
      justify-content: flex-end;
      padding-top: 8px;
      background: inherit;
    }

    button {
      min-width: 112px;
      height: 38px;
      border: 0;
      border-radius: 8px;
      cursor: pointer;
      color: #ffffff;
      background: #0284c7;
      font-size: 13px;
      font-weight: 800;
      transition: background 160ms ease;
    }

    button:hover { background: #0369a1; }
    button:focus-visible { outline: 3px solid rgba(14, 165, 233, 0.35); outline-offset: 2px; }
    button:disabled { cursor: not-allowed; opacity: 0.65; }

    @media (max-width: 620px) {
      .form-grid, .behavior-grid { grid-template-columns: 1fr; }
      .wide { grid-column: auto; }
    }

    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { transition-duration: 0.01ms !important; }
    }
  `);
class Et extends Ut {
  constructor() {
    super(), this._url = "", this._loaded = !1;
  }
  onInitialized({ customParam: t }) {
    this._url = S(t == null ? void 0 : t.url);
  }
  render() {
    return this._url ? _`
      <main>
        ${this._loaded ? "" : _`<div class="loading">正在加载网页...</div>`}
        <iframe
          src=${this._url}
          title="嵌入网页"
          referrerpolicy="strict-origin-when-cross-origin"
          @load=${() => this._loaded = !0}
        ></iframe>
      </main>
    ` : _`<div class="empty">弹窗网址无效或尚未配置。</div>`;
  }
}
x(Et, "properties", {
  spCtx: { type: Object, attribute: !1 },
  _url: { state: !0 },
  _loaded: { state: !0 }
}), x(Et, "styles", Ht`
    :host, main {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      margin: 0;
    }

    main { position: relative; overflow: hidden; background: #ffffff; }

    iframe {
      display: block;
      width: 100%;
      height: 100%;
      border: 0;
      background: #ffffff;
    }

    .loading, .empty {
      display: grid;
      place-items: center;
      color: #64748b;
      font: 600 13px/1.5 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }

    .loading {
      position: absolute;
      z-index: 1;
      inset: 0;
      pointer-events: none;
      background: #ffffff;
    }

    .empty { width: 100%; height: 100%; background: #f8fafc; }
  `);
const si = {
  pages: {
    "iframe-widget-config": {
      component: Ct,
      background: "#f8fafc",
      headerTextColor: "#0f172a",
      type: "config",
      resize: !0,
      move: !0,
      showMask: !1
    },
    "iframe-widget-page": {
      component: Et,
      background: "#ffffff",
      headerTextColor: "#0f172a",
      type: "main",
      resize: !0,
      move: !0,
      showMask: !0
    }
  },
  widgets: {
    "iframe-widget": {
      component: wt,
      configComponentName: "iframe-widget-config",
      size: ["1x1", "1x2", "2x1", "2x2", "2x4", "4x4", "1xfull"],
      background: ""
    }
  }
}, ie = {
  author: "ddapan",
  microAppId: "ddapan-iframe-widget",
  version: "1.0.1",
  entry: "main.js",
  icon: "logo.svg",
  debug: !0,
  appInfo: {
    "zh-CN": {
      appName: "网页嵌入",
      description: "在 Sun-Panel 小部件和弹窗中嵌入网页。",
      networkDescription: "iframe 将由浏览器直接访问用户配置的网址。"
    },
    "en-US": {
      appName: "Iframe Widget",
      description: "Embed web pages in a Sun-Panel widget and window.",
      networkDescription: "The browser directly loads user-configured iframe URLs."
    }
  },
  permissions: [],
  networkDomains: [],
  dataNodes: {}
}, oi = !1, di = {
  appConfig: {
    ...ie,
    apiVersion: ze,
    microAppId: ie.microAppId,
    dev: oi
  },
  components: si
};
export {
  di as default
};
