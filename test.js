var xh = e => {
    throw TypeError(e)
}
;
var $l = (e, t, n) => t.has(e) || xh("Cannot " + n);
var N = (e, t, n) => ($l(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , J = (e, t, n) => t.has(e) ? xh("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , H = (e, t, n, r) => ($l(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , Le = (e, t, n) => ($l(e, t, "access private method"),
n);
var Ss = (e, t, n, r) => ({
    set _(i) {
        H(e, t, i, n)
    },
    get _() {
        return N(e, t, r)
    }
});
function nS(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const i in r)
                if (i !== "default" && !(i in e)) {
                    const o = Object.getOwnPropertyDescriptor(r, i);
                    o && Object.defineProperty(e, i, o.get ? o : {
                        enumerable: !0,
                        get: () => r[i]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
        r(i);
    new MutationObserver(i => {
        for (const o of i)
            if (o.type === "childList")
                for (const s of o.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(i) {
        const o = {};
        return i.integrity && (o.integrity = i.integrity),
        i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials" ? o.credentials = "include" : i.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin",
        o
    }
    function r(i) {
        if (i.ep)
            return;
        i.ep = !0;
        const o = n(i);
        fetch(i.href, o)
    }
}
)();
function Fg(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var zg = {
    exports: {}
}
  , tl = {}
  , Bg = {
    exports: {}
}
  , q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ss = Symbol.for("react.element")
  , rS = Symbol.for("react.portal")
  , iS = Symbol.for("react.fragment")
  , oS = Symbol.for("react.strict_mode")
  , sS = Symbol.for("react.profiler")
  , aS = Symbol.for("react.provider")
  , lS = Symbol.for("react.context")
  , uS = Symbol.for("react.forward_ref")
  , cS = Symbol.for("react.suspense")
  , dS = Symbol.for("react.memo")
  , fS = Symbol.for("react.lazy")
  , wh = Symbol.iterator;
function hS(e) {
    return e === null || typeof e != "object" ? null : (e = wh && e[wh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var $g = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Ug = Object.assign
  , Wg = {};
function Ui(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Wg,
    this.updater = n || $g
}
Ui.prototype.isReactComponent = {};
Ui.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
Ui.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function Hg() {}
Hg.prototype = Ui.prototype;
function vd(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = Wg,
    this.updater = n || $g
}
var xd = vd.prototype = new Hg;
xd.constructor = vd;
Ug(xd, Ui.prototype);
xd.isPureReactComponent = !0;
var Sh = Array.isArray
  , Kg = Object.prototype.hasOwnProperty
  , wd = {
    current: null
}
  , Gg = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Qg(e, t, n) {
    var r, i = {}, o = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (o = "" + t.key),
        t)
            Kg.call(t, r) && !Gg.hasOwnProperty(r) && (i[r] = t[r]);
    var a = arguments.length - 2;
    if (a === 1)
        i.children = n;
    else if (1 < a) {
        for (var l = Array(a), u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        i.children = l
    }
    if (e && e.defaultProps)
        for (r in a = e.defaultProps,
        a)
            i[r] === void 0 && (i[r] = a[r]);
    return {
        $$typeof: ss,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: wd.current
    }
}
function pS(e, t) {
    return {
        $$typeof: ss,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function Sd(e) {
    return typeof e == "object" && e !== null && e.$$typeof === ss
}
function mS(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var bh = /\/+/g;
function Ul(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? mS("" + e.key) : t.toString(36)
}
function Gs(e, t, n, r, i) {
    var o = typeof e;
    (o === "undefined" || o === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (o) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case ss:
            case rS:
                s = !0
            }
        }
    if (s)
        return s = e,
        i = i(s),
        e = r === "" ? "." + Ul(s, 0) : r,
        Sh(i) ? (n = "",
        e != null && (n = e.replace(bh, "$&/") + "/"),
        Gs(i, t, n, "", function(u) {
            return u
        })) : i != null && (Sd(i) && (i = pS(i, n + (!i.key || s && s.key === i.key ? "" : ("" + i.key).replace(bh, "$&/") + "/") + e)),
        t.push(i)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    Sh(e))
        for (var a = 0; a < e.length; a++) {
            o = e[a];
            var l = r + Ul(o, a);
            s += Gs(o, t, n, l, i)
        }
    else if (l = hS(e),
    typeof l == "function")
        for (e = l.call(e),
        a = 0; !(o = e.next()).done; )
            o = o.value,
            l = r + Ul(o, a++),
            s += Gs(o, t, n, l, i);
    else if (o === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function bs(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , i = 0;
    return Gs(e, r, "", "", function(o) {
        return t.call(n, o, i++)
    }),
    r
}
function gS(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var Qe = {
    current: null
}
  , Qs = {
    transition: null
}
  , yS = {
    ReactCurrentDispatcher: Qe,
    ReactCurrentBatchConfig: Qs,
    ReactCurrentOwner: wd
};
function Yg() {
    throw Error("act(...) is not supported in production builds of React.")
}
q.Children = {
    map: bs,
    forEach: function(e, t, n) {
        bs(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return bs(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return bs(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!Sd(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
q.Component = Ui;
q.Fragment = iS;
q.Profiler = sS;
q.PureComponent = vd;
q.StrictMode = oS;
q.Suspense = cS;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = yS;
q.act = Yg;
q.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Ug({}, e.props)
      , i = e.key
      , o = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (o = t.ref,
        s = wd.current),
        t.key !== void 0 && (i = "" + t.key),
        e.type && e.type.defaultProps)
            var a = e.type.defaultProps;
        for (l in t)
            Kg.call(t, l) && !Gg.hasOwnProperty(l) && (r[l] = t[l] === void 0 && a !== void 0 ? a[l] : t[l])
    }
    var l = arguments.length - 2;
    if (l === 1)
        r.children = n;
    else if (1 < l) {
        a = Array(l);
        for (var u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        r.children = a
    }
    return {
        $$typeof: ss,
        type: e.type,
        key: i,
        ref: o,
        props: r,
        _owner: s
    }
}
;
q.createContext = function(e) {
    return e = {
        $$typeof: lS,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: aS,
        _context: e
    },
    e.Consumer = e
}
;
q.createElement = Qg;
q.createFactory = function(e) {
    var t = Qg.bind(null, e);
    return t.type = e,
    t
}
;
q.createRef = function() {
    return {
        current: null
    }
}
;
q.forwardRef = function(e) {
    return {
        $$typeof: uS,
        render: e
    }
}
;
q.isValidElement = Sd;
q.lazy = function(e) {
    return {
        $$typeof: fS,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: gS
    }
}
;
q.memo = function(e, t) {
    return {
        $$typeof: dS,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
q.startTransition = function(e) {
    var t = Qs.transition;
    Qs.transition = {};
    try {
        e()
    } finally {
        Qs.transition = t
    }
}
;
q.unstable_act = Yg;
q.useCallback = function(e, t) {
    return Qe.current.useCallback(e, t)
}
;
q.useContext = function(e) {
    return Qe.current.useContext(e)
}
;
q.useDebugValue = function() {}
;
q.useDeferredValue = function(e) {
    return Qe.current.useDeferredValue(e)
}
;
q.useEffect = function(e, t) {
    return Qe.current.useEffect(e, t)
}
;
q.useId = function() {
    return Qe.current.useId()
}
;
q.useImperativeHandle = function(e, t, n) {
    return Qe.current.useImperativeHandle(e, t, n)
}
;
q.useInsertionEffect = function(e, t) {
    return Qe.current.useInsertionEffect(e, t)
}
;
q.useLayoutEffect = function(e, t) {
    return Qe.current.useLayoutEffect(e, t)
}
;
q.useMemo = function(e, t) {
    return Qe.current.useMemo(e, t)
}
;
q.useReducer = function(e, t, n) {
    return Qe.current.useReducer(e, t, n)
}
;
q.useRef = function(e) {
    return Qe.current.useRef(e)
}
;
q.useState = function(e) {
    return Qe.current.useState(e)
}
;
q.useSyncExternalStore = function(e, t, n) {
    return Qe.current.useSyncExternalStore(e, t, n)
}
;
q.useTransition = function() {
    return Qe.current.useTransition()
}
;
q.version = "18.3.1";
Bg.exports = q;
var S = Bg.exports;
const R = Fg(S)
  , bd = nS({
    __proto__: null,
    default: R
}, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var vS = S
  , xS = Symbol.for("react.element")
  , wS = Symbol.for("react.fragment")
  , SS = Object.prototype.hasOwnProperty
  , bS = vS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , CS = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function qg(e, t, n) {
    var r, i = {}, o = null, s = null;
    n !== void 0 && (o = "" + n),
    t.key !== void 0 && (o = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        SS.call(t, r) && !CS.hasOwnProperty(r) && (i[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            i[r] === void 0 && (i[r] = t[r]);
    return {
        $$typeof: xS,
        type: e,
        key: o,
        ref: s,
        props: i,
        _owner: bS.current
    }
}
tl.Fragment = wS;
tl.jsx = qg;
tl.jsxs = qg;
zg.exports = tl;
var g = zg.exports
  , Xg = {
    exports: {}
}
  , dt = {}
  , Zg = {
    exports: {}
}
  , Jg = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(k, A) {
        var O = k.length;
        k.push(A);
        e: for (; 0 < O; ) {
            var B = O - 1 >>> 1
              , F = k[B];
            if (0 < i(F, A))
                k[B] = A,
                k[O] = F,
                O = B;
            else
                break e
        }
    }
    function n(k) {
        return k.length === 0 ? null : k[0]
    }
    function r(k) {
        if (k.length === 0)
            return null;
        var A = k[0]
          , O = k.pop();
        if (O !== A) {
            k[0] = O;
            e: for (var B = 0, F = k.length, Y = F >>> 1; B < Y; ) {
                var X = 2 * (B + 1) - 1
                  , Se = k[X]
                  , Oe = X + 1
                  , ee = k[Oe];
                if (0 > i(Se, O))
                    Oe < F && 0 > i(ee, Se) ? (k[B] = ee,
                    k[Oe] = O,
                    B = Oe) : (k[B] = Se,
                    k[X] = O,
                    B = X);
                else if (Oe < F && 0 > i(ee, O))
                    k[B] = ee,
                    k[Oe] = O,
                    B = Oe;
                else
                    break e
            }
        }
        return A
    }
    function i(k, A) {
        var O = k.sortIndex - A.sortIndex;
        return O !== 0 ? O : k.id - A.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var o = performance;
        e.unstable_now = function() {
            return o.now()
        }
    } else {
        var s = Date
          , a = s.now();
        e.unstable_now = function() {
            return s.now() - a
        }
    }
    var l = []
      , u = []
      , c = 1
      , d = null
      , f = 3
      , h = !1
      , x = !1
      , v = !1
      , w = typeof setTimeout == "function" ? setTimeout : null
      , m = typeof clearTimeout == "function" ? clearTimeout : null
      , p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(k) {
        for (var A = n(u); A !== null; ) {
            if (A.callback === null)
                r(u);
            else if (A.startTime <= k)
                r(u),
                A.sortIndex = A.expirationTime,
                t(l, A);
            else
                break;
            A = n(u)
        }
    }
    function b(k) {
        if (v = !1,
        y(k),
        !x)
            if (n(l) !== null)
                x = !0,
                $(C);
            else {
                var A = n(u);
                A !== null && U(b, A.startTime - k)
            }
    }
    function C(k, A) {
        x = !1,
        v && (v = !1,
        m(P),
        P = -1),
        h = !0;
        var O = f;
        try {
            for (y(A),
            d = n(l); d !== null && (!(d.expirationTime > A) || k && !z()); ) {
                var B = d.callback;
                if (typeof B == "function") {
                    d.callback = null,
                    f = d.priorityLevel;
                    var F = B(d.expirationTime <= A);
                    A = e.unstable_now(),
                    typeof F == "function" ? d.callback = F : d === n(l) && r(l),
                    y(A)
                } else
                    r(l);
                d = n(l)
            }
            if (d !== null)
                var Y = !0;
            else {
                var X = n(u);
                X !== null && U(b, X.startTime - A),
                Y = !1
            }
            return Y
        } finally {
            d = null,
            f = O,
            h = !1
        }
    }
    var T = !1
      , E = null
      , P = -1
      , M = 5
      , j = -1;
    function z() {
        return !(e.unstable_now() - j < M)
    }
    function I() {
        if (E !== null) {
            var k = e.unstable_now();
            j = k;
            var A = !0;
            try {
                A = E(!0, k)
            } finally {
                A ? K() : (T = !1,
                E = null)
            }
        } else
            T = !1
    }
    var K;
    if (typeof p == "function")
        K = function() {
            p(I)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var L = new MessageChannel
          , Q = L.port2;
        L.port1.onmessage = I,
        K = function() {
            Q.postMessage(null)
        }
    } else
        K = function() {
            w(I, 0)
        }
        ;
    function $(k) {
        E = k,
        T || (T = !0,
        K())
    }
    function U(k, A) {
        P = w(function() {
            k(e.unstable_now())
        }, A)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(k) {
        k.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        x || h || (x = !0,
        $(C))
    }
    ,
    e.unstable_forceFrameRate = function(k) {
        0 > k || 125 < k ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : M = 0 < k ? Math.floor(1e3 / k) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return f
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(l)
    }
    ,
    e.unstable_next = function(k) {
        switch (f) {
        case 1:
        case 2:
        case 3:
            var A = 3;
            break;
        default:
            A = f
        }
        var O = f;
        f = A;
        try {
            return k()
        } finally {
            f = O
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(k, A) {
        switch (k) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            k = 3
        }
        var O = f;
        f = k;
        try {
            return A()
        } finally {
            f = O
        }
    }
    ,
    e.unstable_scheduleCallback = function(k, A, O) {
        var B = e.unstable_now();
        switch (typeof O == "object" && O !== null ? (O = O.delay,
        O = typeof O == "number" && 0 < O ? B + O : B) : O = B,
        k) {
        case 1:
            var F = -1;
            break;
        case 2:
            F = 250;
            break;
        case 5:
            F = 1073741823;
            break;
        case 4:
            F = 1e4;
            break;
        default:
            F = 5e3
        }
        return F = O + F,
        k = {
            id: c++,
            callback: A,
            priorityLevel: k,
            startTime: O,
            expirationTime: F,
            sortIndex: -1
        },
        O > B ? (k.sortIndex = O,
        t(u, k),
        n(l) === null && k === n(u) && (v ? (m(P),
        P = -1) : v = !0,
        U(b, O - B))) : (k.sortIndex = F,
        t(l, k),
        x || h || (x = !0,
        $(C))),
        k
    }
    ,
    e.unstable_shouldYield = z,
    e.unstable_wrapCallback = function(k) {
        var A = f;
        return function() {
            var O = f;
            f = A;
            try {
                return k.apply(this, arguments)
            } finally {
                f = O
            }
        }
    }
}
)(Jg);
Zg.exports = Jg;
var TS = Zg.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ES = S
  , ut = TS;
function D(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var ey = new Set
  , jo = {};
function Br(e, t) {
    ji(e, t),
    ji(e + "Capture", t)
}
function ji(e, t) {
    for (jo[e] = t,
    e = 0; e < t.length; e++)
        ey.add(t[e])
}
var gn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , zu = Object.prototype.hasOwnProperty
  , PS = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Ch = {}
  , Th = {};
function kS(e) {
    return zu.call(Th, e) ? !0 : zu.call(Ch, e) ? !1 : PS.test(e) ? Th[e] = !0 : (Ch[e] = !0,
    !1)
}
function AS(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function NS(e, t, n, r) {
    if (t === null || typeof t > "u" || AS(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Ye(e, t, n, r, i, o, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = i,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = o,
    this.removeEmptyString = s
}
var De = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    De[e] = new Ye(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    De[t] = new Ye(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    De[e] = new Ye(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    De[e] = new Ye(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    De[e] = new Ye(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    De[e] = new Ye(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    De[e] = new Ye(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    De[e] = new Ye(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    De[e] = new Ye(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var Cd = /[\-:]([a-z])/g;
function Td(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(Cd, Td);
    De[t] = new Ye(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(Cd, Td);
    De[t] = new Ye(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(Cd, Td);
    De[t] = new Ye(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    De[e] = new Ye(e,1,!1,e.toLowerCase(),null,!1,!1)
});
De.xlinkHref = new Ye("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    De[e] = new Ye(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function Ed(e, t, n, r) {
    var i = De.hasOwnProperty(t) ? De[t] : null;
    (i !== null ? i.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (NS(t, n, i, r) && (n = null),
    r || i === null ? kS(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : i.mustUseProperty ? e[i.propertyName] = n === null ? i.type === 3 ? !1 : "" : n : (t = i.attributeName,
    r = i.attributeNamespace,
    n === null ? e.removeAttribute(t) : (i = i.type,
    n = i === 3 || i === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var Cn = ES.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , Cs = Symbol.for("react.element")
  , Xr = Symbol.for("react.portal")
  , Zr = Symbol.for("react.fragment")
  , Pd = Symbol.for("react.strict_mode")
  , Bu = Symbol.for("react.profiler")
  , ty = Symbol.for("react.provider")
  , ny = Symbol.for("react.context")
  , kd = Symbol.for("react.forward_ref")
  , $u = Symbol.for("react.suspense")
  , Uu = Symbol.for("react.suspense_list")
  , Ad = Symbol.for("react.memo")
  , In = Symbol.for("react.lazy")
  , ry = Symbol.for("react.offscreen")
  , Eh = Symbol.iterator;
function to(e) {
    return e === null || typeof e != "object" ? null : (e = Eh && e[Eh] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var me = Object.assign, Wl;
function ho(e) {
    if (Wl === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            Wl = t && t[1] || ""
        }
    return `
` + Wl + e
}
var Hl = !1;
function Kl(e, t) {
    if (!e || Hl)
        return "";
    Hl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var i = u.stack.split(`
`), o = r.stack.split(`
`), s = i.length - 1, a = o.length - 1; 1 <= s && 0 <= a && i[s] !== o[a]; )
                a--;
            for (; 1 <= s && 0 <= a; s--,
            a--)
                if (i[s] !== o[a]) {
                    if (s !== 1 || a !== 1)
                        do
                            if (s--,
                            a--,
                            0 > a || i[s] !== o[a]) {
                                var l = `
` + i[s].replace(" at new ", " at ");
                                return e.displayName && l.includes("<anonymous>") && (l = l.replace("<anonymous>", e.displayName)),
                                l
                            }
                        while (1 <= s && 0 <= a);
                    break
                }
        }
    } finally {
        Hl = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? ho(e) : ""
}
function RS(e) {
    switch (e.tag) {
    case 5:
        return ho(e.type);
    case 16:
        return ho("Lazy");
    case 13:
        return ho("Suspense");
    case 19:
        return ho("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Kl(e.type, !1),
        e;
    case 11:
        return e = Kl(e.type.render, !1),
        e;
    case 1:
        return e = Kl(e.type, !0),
        e;
    default:
        return ""
    }
}
function Wu(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case Zr:
        return "Fragment";
    case Xr:
        return "Portal";
    case Bu:
        return "Profiler";
    case Pd:
        return "StrictMode";
    case $u:
        return "Suspense";
    case Uu:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case ny:
            return (e.displayName || "Context") + ".Consumer";
        case ty:
            return (e._context.displayName || "Context") + ".Provider";
        case kd:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case Ad:
            return t = e.displayName || null,
            t !== null ? t : Wu(e.type) || "Memo";
        case In:
            t = e._payload,
            e = e._init;
            try {
                return Wu(e(t))
            } catch {}
        }
    return null
}
function MS(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return Wu(t);
    case 8:
        return t === Pd ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function ir(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function iy(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function jS(e) {
    var t = iy(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var i = n.get
          , o = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return i.call(this)
            },
            set: function(s) {
                r = "" + s,
                o.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function Ts(e) {
    e._valueTracker || (e._valueTracker = jS(e))
}
function oy(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = iy(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function pa(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function Hu(e, t) {
    var n = t.checked;
    return me({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function Ph(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = ir(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function sy(e, t) {
    t = t.checked,
    t != null && Ed(e, "checked", t, !1)
}
function Ku(e, t) {
    sy(e, t);
    var n = ir(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? Gu(e, t.type, n) : t.hasOwnProperty("defaultValue") && Gu(e, t.type, ir(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function kh(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function Gu(e, t, n) {
    (t !== "number" || pa(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var po = Array.isArray;
function pi(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var i = 0; i < n.length; i++)
            t["$" + n[i]] = !0;
        for (n = 0; n < e.length; n++)
            i = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== i && (e[n].selected = i),
            i && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + ir(n),
        t = null,
        i = 0; i < e.length; i++) {
            if (e[i].value === n) {
                e[i].selected = !0,
                r && (e[i].defaultSelected = !0);
                return
            }
            t !== null || e[i].disabled || (t = e[i])
        }
        t !== null && (t.selected = !0)
    }
}
function Qu(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(D(91));
    return me({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Ah(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(D(92));
            if (po(n)) {
                if (1 < n.length)
                    throw Error(D(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: ir(n)
    }
}
function ay(e, t) {
    var n = ir(t.value)
      , r = ir(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Nh(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function ly(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function Yu(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? ly(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Es, uy = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, i)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Es = Es || document.createElement("div"),
        Es.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Es.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Do(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var vo = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , DS = ["Webkit", "ms", "Moz", "O"];
Object.keys(vo).forEach(function(e) {
    DS.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        vo[t] = vo[e]
    })
});
function cy(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || vo.hasOwnProperty(e) && vo[e] ? ("" + t).trim() : t + "px"
}
function dy(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , i = cy(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, i) : e[n] = i
        }
}
var OS = me({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function qu(e, t) {
    if (t) {
        if (OS[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(D(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(D(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(D(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(D(62))
    }
}
function Xu(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var Zu = null;
function Nd(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var Ju = null
  , mi = null
  , gi = null;
function Rh(e) {
    if (e = us(e)) {
        if (typeof Ju != "function")
            throw Error(D(280));
        var t = e.stateNode;
        t && (t = sl(t),
        Ju(e.stateNode, e.type, t))
    }
}
function fy(e) {
    mi ? gi ? gi.push(e) : gi = [e] : mi = e
}
function hy() {
    if (mi) {
        var e = mi
          , t = gi;
        if (gi = mi = null,
        Rh(e),
        t)
            for (e = 0; e < t.length; e++)
                Rh(t[e])
    }
}
function py(e, t) {
    return e(t)
}
function my() {}
var Gl = !1;
function gy(e, t, n) {
    if (Gl)
        return e(t, n);
    Gl = !0;
    try {
        return py(e, t, n)
    } finally {
        Gl = !1,
        (mi !== null || gi !== null) && (my(),
        hy())
    }
}
function Oo(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = sl(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(D(231, t, typeof n));
    return n
}
var ec = !1;
if (gn)
    try {
        var no = {};
        Object.defineProperty(no, "passive", {
            get: function() {
                ec = !0
            }
        }),
        window.addEventListener("test", no, no),
        window.removeEventListener("test", no, no)
    } catch {
        ec = !1
    }
function LS(e, t, n, r, i, o, s, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (c) {
        this.onError(c)
    }
}
var xo = !1
  , ma = null
  , ga = !1
  , tc = null
  , IS = {
    onError: function(e) {
        xo = !0,
        ma = e
    }
};
function _S(e, t, n, r, i, o, s, a, l) {
    xo = !1,
    ma = null,
    LS.apply(IS, arguments)
}
function VS(e, t, n, r, i, o, s, a, l) {
    if (_S.apply(this, arguments),
    xo) {
        if (xo) {
            var u = ma;
            xo = !1,
            ma = null
        } else
            throw Error(D(198));
        ga || (ga = !0,
        tc = u)
    }
}
function $r(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function yy(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Mh(e) {
    if ($r(e) !== e)
        throw Error(D(188))
}
function FS(e) {
    var t = e.alternate;
    if (!t) {
        if (t = $r(e),
        t === null)
            throw Error(D(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var i = n.return;
        if (i === null)
            break;
        var o = i.alternate;
        if (o === null) {
            if (r = i.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (i.child === o.child) {
            for (o = i.child; o; ) {
                if (o === n)
                    return Mh(i),
                    e;
                if (o === r)
                    return Mh(i),
                    t;
                o = o.sibling
            }
            throw Error(D(188))
        }
        if (n.return !== r.return)
            n = i,
            r = o;
        else {
            for (var s = !1, a = i.child; a; ) {
                if (a === n) {
                    s = !0,
                    n = i,
                    r = o;
                    break
                }
                if (a === r) {
                    s = !0,
                    r = i,
                    n = o;
                    break
                }
                a = a.sibling
            }
            if (!s) {
                for (a = o.child; a; ) {
                    if (a === n) {
                        s = !0,
                        n = o,
                        r = i;
                        break
                    }
                    if (a === r) {
                        s = !0,
                        r = o,
                        n = i;
                        break
                    }
                    a = a.sibling
                }
                if (!s)
                    throw Error(D(189))
            }
        }
        if (n.alternate !== r)
            throw Error(D(190))
    }
    if (n.tag !== 3)
        throw Error(D(188));
    return n.stateNode.current === n ? e : t
}
function vy(e) {
    return e = FS(e),
    e !== null ? xy(e) : null
}
function xy(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = xy(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var wy = ut.unstable_scheduleCallback
  , jh = ut.unstable_cancelCallback
  , zS = ut.unstable_shouldYield
  , BS = ut.unstable_requestPaint
  , xe = ut.unstable_now
  , $S = ut.unstable_getCurrentPriorityLevel
  , Rd = ut.unstable_ImmediatePriority
  , Sy = ut.unstable_UserBlockingPriority
  , ya = ut.unstable_NormalPriority
  , US = ut.unstable_LowPriority
  , by = ut.unstable_IdlePriority
  , nl = null
  , Jt = null;
function WS(e) {
    if (Jt && typeof Jt.onCommitFiberRoot == "function")
        try {
            Jt.onCommitFiberRoot(nl, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var Vt = Math.clz32 ? Math.clz32 : GS
  , HS = Math.log
  , KS = Math.LN2;
function GS(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (HS(e) / KS | 0) | 0
}
var Ps = 64
  , ks = 4194304;
function mo(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function va(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , i = e.suspendedLanes
      , o = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var a = s & ~i;
        a !== 0 ? r = mo(a) : (o &= s,
        o !== 0 && (r = mo(o)))
    } else
        s = n & ~i,
        s !== 0 ? r = mo(s) : o !== 0 && (r = mo(o));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & i) && (i = r & -r,
    o = t & -t,
    i >= o || i === 16 && (o & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - Vt(t),
            i = 1 << n,
            r |= e[n],
            t &= ~i;
    return r
}
function QS(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function YS(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
        var s = 31 - Vt(o)
          , a = 1 << s
          , l = i[s];
        l === -1 ? (!(a & n) || a & r) && (i[s] = QS(a, t)) : l <= t && (e.expiredLanes |= a),
        o &= ~a
    }
}
function nc(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function Cy() {
    var e = Ps;
    return Ps <<= 1,
    !(Ps & 4194240) && (Ps = 64),
    e
}
function Ql(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function as(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - Vt(t),
    e[t] = n
}
function qS(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var i = 31 - Vt(n)
          , o = 1 << i;
        t[i] = 0,
        r[i] = -1,
        e[i] = -1,
        n &= ~o
    }
}
function Md(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - Vt(n)
          , i = 1 << r;
        i & t | e[r] & t && (e[r] |= t),
        n &= ~i
    }
}
var te = 0;
function Ty(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var Ey, jd, Py, ky, Ay, rc = !1, As = [], Yn = null, qn = null, Xn = null, Lo = new Map, Io = new Map, Vn = [], XS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Dh(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        Yn = null;
        break;
    case "dragenter":
    case "dragleave":
        qn = null;
        break;
    case "mouseover":
    case "mouseout":
        Xn = null;
        break;
    case "pointerover":
    case "pointerout":
        Lo.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Io.delete(t.pointerId)
    }
}
function ro(e, t, n, r, i, o) {
    return e === null || e.nativeEvent !== o ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: o,
        targetContainers: [i]
    },
    t !== null && (t = us(t),
    t !== null && jd(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    i !== null && t.indexOf(i) === -1 && t.push(i),
    e)
}
function ZS(e, t, n, r, i) {
    switch (t) {
    case "focusin":
        return Yn = ro(Yn, e, t, n, r, i),
        !0;
    case "dragenter":
        return qn = ro(qn, e, t, n, r, i),
        !0;
    case "mouseover":
        return Xn = ro(Xn, e, t, n, r, i),
        !0;
    case "pointerover":
        var o = i.pointerId;
        return Lo.set(o, ro(Lo.get(o) || null, e, t, n, r, i)),
        !0;
    case "gotpointercapture":
        return o = i.pointerId,
        Io.set(o, ro(Io.get(o) || null, e, t, n, r, i)),
        !0
    }
    return !1
}
function Ny(e) {
    var t = Sr(e.target);
    if (t !== null) {
        var n = $r(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = yy(n),
                t !== null) {
                    e.blockedOn = t,
                    Ay(e.priority, function() {
                        Py(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ys(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = ic(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            Zu = r,
            n.target.dispatchEvent(r),
            Zu = null
        } else
            return t = us(n),
            t !== null && jd(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Oh(e, t, n) {
    Ys(e) && n.delete(t)
}
function JS() {
    rc = !1,
    Yn !== null && Ys(Yn) && (Yn = null),
    qn !== null && Ys(qn) && (qn = null),
    Xn !== null && Ys(Xn) && (Xn = null),
    Lo.forEach(Oh),
    Io.forEach(Oh)
}
function io(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    rc || (rc = !0,
    ut.unstable_scheduleCallback(ut.unstable_NormalPriority, JS)))
}
function _o(e) {
    function t(i) {
        return io(i, e)
    }
    if (0 < As.length) {
        io(As[0], e);
        for (var n = 1; n < As.length; n++) {
            var r = As[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (Yn !== null && io(Yn, e),
    qn !== null && io(qn, e),
    Xn !== null && io(Xn, e),
    Lo.forEach(t),
    Io.forEach(t),
    n = 0; n < Vn.length; n++)
        r = Vn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Vn.length && (n = Vn[0],
    n.blockedOn === null); )
        Ny(n),
        n.blockedOn === null && Vn.shift()
}
var yi = Cn.ReactCurrentBatchConfig
  , xa = !0;
function eb(e, t, n, r) {
    var i = te
      , o = yi.transition;
    yi.transition = null;
    try {
        te = 1,
        Dd(e, t, n, r)
    } finally {
        te = i,
        yi.transition = o
    }
}
function tb(e, t, n, r) {
    var i = te
      , o = yi.transition;
    yi.transition = null;
    try {
        te = 4,
        Dd(e, t, n, r)
    } finally {
        te = i,
        yi.transition = o
    }
}
function Dd(e, t, n, r) {
    if (xa) {
        var i = ic(e, t, n, r);
        if (i === null)
            iu(e, t, r, wa, n),
            Dh(e, r);
        else if (ZS(i, e, t, n, r))
            r.stopPropagation();
        else if (Dh(e, r),
        t & 4 && -1 < XS.indexOf(e)) {
            for (; i !== null; ) {
                var o = us(i);
                if (o !== null && Ey(o),
                o = ic(e, t, n, r),
                o === null && iu(e, t, r, wa, n),
                o === i)
                    break;
                i = o
            }
            i !== null && r.stopPropagation()
        } else
            iu(e, t, r, null, n)
    }
}
var wa = null;
function ic(e, t, n, r) {
    if (wa = null,
    e = Nd(r),
    e = Sr(e),
    e !== null)
        if (t = $r(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = yy(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return wa = e,
    null
}
function Ry(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch ($S()) {
        case Rd:
            return 1;
        case Sy:
            return 4;
        case ya:
        case US:
            return 16;
        case by:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Hn = null
  , Od = null
  , qs = null;
function My() {
    if (qs)
        return qs;
    var e, t = Od, n = t.length, r, i = "value"in Hn ? Hn.value : Hn.textContent, o = i.length;
    for (e = 0; e < n && t[e] === i[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === i[o - r]; r++)
        ;
    return qs = i.slice(e, 1 < r ? 1 - r : void 0)
}
function Xs(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function Ns() {
    return !0
}
function Lh() {
    return !1
}
function ft(e) {
    function t(n, r, i, o, s) {
        this._reactName = n,
        this._targetInst = i,
        this.type = r,
        this.nativeEvent = o,
        this.target = s,
        this.currentTarget = null;
        for (var a in e)
            e.hasOwnProperty(a) && (n = e[a],
            this[a] = n ? n(o) : o[a]);
        return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ns : Lh,
        this.isPropagationStopped = Lh,
        this
    }
    return me(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = Ns)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = Ns)
        },
        persist: function() {},
        isPersistent: Ns
    }),
    t
}
var Wi = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Ld = ft(Wi), ls = me({}, Wi, {
    view: 0,
    detail: 0
}), nb = ft(ls), Yl, ql, oo, rl = me({}, ls, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Id,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== oo && (oo && e.type === "mousemove" ? (Yl = e.screenX - oo.screenX,
        ql = e.screenY - oo.screenY) : ql = Yl = 0,
        oo = e),
        Yl)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : ql
    }
}), Ih = ft(rl), rb = me({}, rl, {
    dataTransfer: 0
}), ib = ft(rb), ob = me({}, ls, {
    relatedTarget: 0
}), Xl = ft(ob), sb = me({}, Wi, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), ab = ft(sb), lb = me({}, Wi, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), ub = ft(lb), cb = me({}, Wi, {
    data: 0
}), _h = ft(cb), db = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, fb = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, hb = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function pb(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = hb[e]) ? !!t[e] : !1
}
function Id() {
    return pb
}
var mb = me({}, ls, {
    key: function(e) {
        if (e.key) {
            var t = db[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = Xs(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? fb[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Id,
    charCode: function(e) {
        return e.type === "keypress" ? Xs(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? Xs(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , gb = ft(mb)
  , yb = me({}, rl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , Vh = ft(yb)
  , vb = me({}, ls, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Id
})
  , xb = ft(vb)
  , wb = me({}, Wi, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Sb = ft(wb)
  , bb = me({}, rl, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , Cb = ft(bb)
  , Tb = [9, 13, 27, 32]
  , _d = gn && "CompositionEvent"in window
  , wo = null;
gn && "documentMode"in document && (wo = document.documentMode);
var Eb = gn && "TextEvent"in window && !wo
  , jy = gn && (!_d || wo && 8 < wo && 11 >= wo)
  , Fh = " "
  , zh = !1;
function Dy(e, t) {
    switch (e) {
    case "keyup":
        return Tb.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function Oy(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var Jr = !1;
function Pb(e, t) {
    switch (e) {
    case "compositionend":
        return Oy(t);
    case "keypress":
        return t.which !== 32 ? null : (zh = !0,
        Fh);
    case "textInput":
        return e = t.data,
        e === Fh && zh ? null : e;
    default:
        return null
    }
}
function kb(e, t) {
    if (Jr)
        return e === "compositionend" || !_d && Dy(e, t) ? (e = My(),
        qs = Od = Hn = null,
        Jr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return jy && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var Ab = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function Bh(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Ab[e.type] : t === "textarea"
}
function Ly(e, t, n, r) {
    fy(r),
    t = Sa(t, "onChange"),
    0 < t.length && (n = new Ld("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var So = null
  , Vo = null;
function Nb(e) {
    Ky(e, 0)
}
function il(e) {
    var t = ni(e);
    if (oy(t))
        return e
}
function Rb(e, t) {
    if (e === "change")
        return t
}
var Iy = !1;
if (gn) {
    var Zl;
    if (gn) {
        var Jl = "oninput"in document;
        if (!Jl) {
            var $h = document.createElement("div");
            $h.setAttribute("oninput", "return;"),
            Jl = typeof $h.oninput == "function"
        }
        Zl = Jl
    } else
        Zl = !1;
    Iy = Zl && (!document.documentMode || 9 < document.documentMode)
}
function Uh() {
    So && (So.detachEvent("onpropertychange", _y),
    Vo = So = null)
}
function _y(e) {
    if (e.propertyName === "value" && il(Vo)) {
        var t = [];
        Ly(t, Vo, e, Nd(e)),
        gy(Nb, t)
    }
}
function Mb(e, t, n) {
    e === "focusin" ? (Uh(),
    So = t,
    Vo = n,
    So.attachEvent("onpropertychange", _y)) : e === "focusout" && Uh()
}
function jb(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return il(Vo)
}
function Db(e, t) {
    if (e === "click")
        return il(t)
}
function Ob(e, t) {
    if (e === "input" || e === "change")
        return il(t)
}
function Lb(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Bt = typeof Object.is == "function" ? Object.is : Lb;
function Fo(e, t) {
    if (Bt(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var i = n[r];
        if (!zu.call(t, i) || !Bt(e[i], t[i]))
            return !1
    }
    return !0
}
function Wh(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function Hh(e, t) {
    var n = Wh(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = Wh(n)
    }
}
function Vy(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Vy(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Fy() {
    for (var e = window, t = pa(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = pa(e.document)
    }
    return t
}
function Vd(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Ib(e) {
    var t = Fy()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Vy(n.ownerDocument.documentElement, n)) {
        if (r !== null && Vd(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var i = n.textContent.length
                  , o = Math.min(r.start, i);
                r = r.end === void 0 ? o : Math.min(r.end, i),
                !e.extend && o > r && (i = r,
                r = o,
                o = i),
                i = Hh(n, o);
                var s = Hh(n, r);
                i && s && (e.rangeCount !== 1 || e.anchorNode !== i.node || e.anchorOffset !== i.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(i.node, i.offset),
                e.removeAllRanges(),
                o > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var _b = gn && "documentMode"in document && 11 >= document.documentMode
  , ei = null
  , oc = null
  , bo = null
  , sc = !1;
function Kh(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    sc || ei == null || ei !== pa(r) || (r = ei,
    "selectionStart"in r && Vd(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    bo && Fo(bo, r) || (bo = r,
    r = Sa(oc, "onSelect"),
    0 < r.length && (t = new Ld("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = ei)))
}
function Rs(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var ti = {
    animationend: Rs("Animation", "AnimationEnd"),
    animationiteration: Rs("Animation", "AnimationIteration"),
    animationstart: Rs("Animation", "AnimationStart"),
    transitionend: Rs("Transition", "TransitionEnd")
}
  , eu = {}
  , zy = {};
gn && (zy = document.createElement("div").style,
"AnimationEvent"in window || (delete ti.animationend.animation,
delete ti.animationiteration.animation,
delete ti.animationstart.animation),
"TransitionEvent"in window || delete ti.transitionend.transition);
function ol(e) {
    if (eu[e])
        return eu[e];
    if (!ti[e])
        return e;
    var t = ti[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in zy)
            return eu[e] = t[n];
    return e
}
var By = ol("animationend")
  , $y = ol("animationiteration")
  , Uy = ol("animationstart")
  , Wy = ol("transitionend")
  , Hy = new Map
  , Gh = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function cr(e, t) {
    Hy.set(e, t),
    Br(t, [e])
}
for (var tu = 0; tu < Gh.length; tu++) {
    var nu = Gh[tu]
      , Vb = nu.toLowerCase()
      , Fb = nu[0].toUpperCase() + nu.slice(1);
    cr(Vb, "on" + Fb)
}
cr(By, "onAnimationEnd");
cr($y, "onAnimationIteration");
cr(Uy, "onAnimationStart");
cr("dblclick", "onDoubleClick");
cr("focusin", "onFocus");
cr("focusout", "onBlur");
cr(Wy, "onTransitionEnd");
ji("onMouseEnter", ["mouseout", "mouseover"]);
ji("onMouseLeave", ["mouseout", "mouseover"]);
ji("onPointerEnter", ["pointerout", "pointerover"]);
ji("onPointerLeave", ["pointerout", "pointerover"]);
Br("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Br("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
Br("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Br("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Br("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Br("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var go = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , zb = new Set("cancel close invalid load scroll toggle".split(" ").concat(go));
function Qh(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    VS(r, t, void 0, e),
    e.currentTarget = null
}
function Ky(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , i = r.event;
        r = r.listeners;
        e: {
            var o = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var a = r[s]
                      , l = a.instance
                      , u = a.currentTarget;
                    if (a = a.listener,
                    l !== o && i.isPropagationStopped())
                        break e;
                    Qh(i, a, u),
                    o = l
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (a = r[s],
                    l = a.instance,
                    u = a.currentTarget,
                    a = a.listener,
                    l !== o && i.isPropagationStopped())
                        break e;
                    Qh(i, a, u),
                    o = l
                }
        }
    }
    if (ga)
        throw e = tc,
        ga = !1,
        tc = null,
        e
}
function ae(e, t) {
    var n = t[dc];
    n === void 0 && (n = t[dc] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Gy(t, e, 2, !1),
    n.add(r))
}
function ru(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Gy(n, e, r, t)
}
var Ms = "_reactListening" + Math.random().toString(36).slice(2);
function zo(e) {
    if (!e[Ms]) {
        e[Ms] = !0,
        ey.forEach(function(n) {
            n !== "selectionchange" && (zb.has(n) || ru(n, !1, e),
            ru(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Ms] || (t[Ms] = !0,
        ru("selectionchange", !1, t))
    }
}
function Gy(e, t, n, r) {
    switch (Ry(t)) {
    case 1:
        var i = eb;
        break;
    case 4:
        i = tb;
        break;
    default:
        i = Dd
    }
    n = i.bind(null, t, n, e),
    i = void 0,
    !ec || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0),
    r ? i !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: i
    }) : e.addEventListener(t, n, !0) : i !== void 0 ? e.addEventListener(t, n, {
        passive: i
    }) : e.addEventListener(t, n, !1)
}
function iu(e, t, n, r, i) {
    var o = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var a = r.stateNode.containerInfo;
                if (a === i || a.nodeType === 8 && a.parentNode === i)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var l = s.tag;
                        if ((l === 3 || l === 4) && (l = s.stateNode.containerInfo,
                        l === i || l.nodeType === 8 && l.parentNode === i))
                            return;
                        s = s.return
                    }
                for (; a !== null; ) {
                    if (s = Sr(a),
                    s === null)
                        return;
                    if (l = s.tag,
                    l === 5 || l === 6) {
                        r = o = s;
                        continue e
                    }
                    a = a.parentNode
                }
            }
            r = r.return
        }
    gy(function() {
        var u = o
          , c = Nd(n)
          , d = [];
        e: {
            var f = Hy.get(e);
            if (f !== void 0) {
                var h = Ld
                  , x = e;
                switch (e) {
                case "keypress":
                    if (Xs(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    h = gb;
                    break;
                case "focusin":
                    x = "focus",
                    h = Xl;
                    break;
                case "focusout":
                    x = "blur",
                    h = Xl;
                    break;
                case "beforeblur":
                case "afterblur":
                    h = Xl;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    h = Ih;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    h = ib;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    h = xb;
                    break;
                case By:
                case $y:
                case Uy:
                    h = ab;
                    break;
                case Wy:
                    h = Sb;
                    break;
                case "scroll":
                    h = nb;
                    break;
                case "wheel":
                    h = Cb;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    h = ub;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    h = Vh
                }
                var v = (t & 4) !== 0
                  , w = !v && e === "scroll"
                  , m = v ? f !== null ? f + "Capture" : null : f;
                v = [];
                for (var p = u, y; p !== null; ) {
                    y = p;
                    var b = y.stateNode;
                    if (y.tag === 5 && b !== null && (y = b,
                    m !== null && (b = Oo(p, m),
                    b != null && v.push(Bo(p, b, y)))),
                    w)
                        break;
                    p = p.return
                }
                0 < v.length && (f = new h(f,x,null,n,c),
                d.push({
                    event: f,
                    listeners: v
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (f = e === "mouseover" || e === "pointerover",
                h = e === "mouseout" || e === "pointerout",
                f && n !== Zu && (x = n.relatedTarget || n.fromElement) && (Sr(x) || x[yn]))
                    break e;
                if ((h || f) && (f = c.window === c ? c : (f = c.ownerDocument) ? f.defaultView || f.parentWindow : window,
                h ? (x = n.relatedTarget || n.toElement,
                h = u,
                x = x ? Sr(x) : null,
                x !== null && (w = $r(x),
                x !== w || x.tag !== 5 && x.tag !== 6) && (x = null)) : (h = null,
                x = u),
                h !== x)) {
                    if (v = Ih,
                    b = "onMouseLeave",
                    m = "onMouseEnter",
                    p = "mouse",
                    (e === "pointerout" || e === "pointerover") && (v = Vh,
                    b = "onPointerLeave",
                    m = "onPointerEnter",
                    p = "pointer"),
                    w = h == null ? f : ni(h),
                    y = x == null ? f : ni(x),
                    f = new v(b,p + "leave",h,n,c),
                    f.target = w,
                    f.relatedTarget = y,
                    b = null,
                    Sr(c) === u && (v = new v(m,p + "enter",x,n,c),
                    v.target = y,
                    v.relatedTarget = w,
                    b = v),
                    w = b,
                    h && x)
                        t: {
                            for (v = h,
                            m = x,
                            p = 0,
                            y = v; y; y = Yr(y))
                                p++;
                            for (y = 0,
                            b = m; b; b = Yr(b))
                                y++;
                            for (; 0 < p - y; )
                                v = Yr(v),
                                p--;
                            for (; 0 < y - p; )
                                m = Yr(m),
                                y--;
                            for (; p--; ) {
                                if (v === m || m !== null && v === m.alternate)
                                    break t;
                                v = Yr(v),
                                m = Yr(m)
                            }
                            v = null
                        }
                    else
                        v = null;
                    h !== null && Yh(d, f, h, v, !1),
                    x !== null && w !== null && Yh(d, w, x, v, !0)
                }
            }
            e: {
                if (f = u ? ni(u) : window,
                h = f.nodeName && f.nodeName.toLowerCase(),
                h === "select" || h === "input" && f.type === "file")
                    var C = Rb;
                else if (Bh(f))
                    if (Iy)
                        C = Ob;
                    else {
                        C = jb;
                        var T = Mb
                    }
                else
                    (h = f.nodeName) && h.toLowerCase() === "input" && (f.type === "checkbox" || f.type === "radio") && (C = Db);
                if (C && (C = C(e, u))) {
                    Ly(d, C, n, c);
                    break e
                }
                T && T(e, f, u),
                e === "focusout" && (T = f._wrapperState) && T.controlled && f.type === "number" && Gu(f, "number", f.value)
            }
            switch (T = u ? ni(u) : window,
            e) {
            case "focusin":
                (Bh(T) || T.contentEditable === "true") && (ei = T,
                oc = u,
                bo = null);
                break;
            case "focusout":
                bo = oc = ei = null;
                break;
            case "mousedown":
                sc = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                sc = !1,
                Kh(d, n, c);
                break;
            case "selectionchange":
                if (_b)
                    break;
            case "keydown":
            case "keyup":
                Kh(d, n, c)
            }
            var E;
            if (_d)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var P = "onCompositionStart";
                        break e;
                    case "compositionend":
                        P = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        P = "onCompositionUpdate";
                        break e
                    }
                    P = void 0
                }
            else
                Jr ? Dy(e, n) && (P = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (P = "onCompositionStart");
            P && (jy && n.locale !== "ko" && (Jr || P !== "onCompositionStart" ? P === "onCompositionEnd" && Jr && (E = My()) : (Hn = c,
            Od = "value"in Hn ? Hn.value : Hn.textContent,
            Jr = !0)),
            T = Sa(u, P),
            0 < T.length && (P = new _h(P,e,null,n,c),
            d.push({
                event: P,
                listeners: T
            }),
            E ? P.data = E : (E = Oy(n),
            E !== null && (P.data = E)))),
            (E = Eb ? Pb(e, n) : kb(e, n)) && (u = Sa(u, "onBeforeInput"),
            0 < u.length && (c = new _h("onBeforeInput","beforeinput",null,n,c),
            d.push({
                event: c,
                listeners: u
            }),
            c.data = E))
        }
        Ky(d, t)
    })
}
function Bo(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function Sa(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var i = e
          , o = i.stateNode;
        i.tag === 5 && o !== null && (i = o,
        o = Oo(e, n),
        o != null && r.unshift(Bo(e, o, i)),
        o = Oo(e, t),
        o != null && r.push(Bo(e, o, i))),
        e = e.return
    }
    return r
}
function Yr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function Yh(e, t, n, r, i) {
    for (var o = t._reactName, s = []; n !== null && n !== r; ) {
        var a = n
          , l = a.alternate
          , u = a.stateNode;
        if (l !== null && l === r)
            break;
        a.tag === 5 && u !== null && (a = u,
        i ? (l = Oo(n, o),
        l != null && s.unshift(Bo(n, l, a))) : i || (l = Oo(n, o),
        l != null && s.push(Bo(n, l, a)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var Bb = /\r\n?/g
  , $b = /\u0000|\uFFFD/g;
function qh(e) {
    return (typeof e == "string" ? e : "" + e).replace(Bb, `
`).replace($b, "")
}
function js(e, t, n) {
    if (t = qh(t),
    qh(e) !== t && n)
        throw Error(D(425))
}
function ba() {}
var ac = null
  , lc = null;
function uc(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var cc = typeof setTimeout == "function" ? setTimeout : void 0
  , Ub = typeof clearTimeout == "function" ? clearTimeout : void 0
  , Xh = typeof Promise == "function" ? Promise : void 0
  , Wb = typeof queueMicrotask == "function" ? queueMicrotask : typeof Xh < "u" ? function(e) {
    return Xh.resolve(null).then(e).catch(Hb)
}
: cc;
function Hb(e) {
    setTimeout(function() {
        throw e
    })
}
function ou(e, t) {
    var n = t
      , r = 0;
    do {
        var i = n.nextSibling;
        if (e.removeChild(n),
        i && i.nodeType === 8)
            if (n = i.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(i),
                    _o(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = i
    } while (n);
    _o(t)
}
function Zn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function Zh(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var Hi = Math.random().toString(36).slice(2)
  , Xt = "__reactFiber$" + Hi
  , $o = "__reactProps$" + Hi
  , yn = "__reactContainer$" + Hi
  , dc = "__reactEvents$" + Hi
  , Kb = "__reactListeners$" + Hi
  , Gb = "__reactHandles$" + Hi;
function Sr(e) {
    var t = e[Xt];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[yn] || n[Xt]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = Zh(e); e !== null; ) {
                    if (n = e[Xt])
                        return n;
                    e = Zh(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function us(e) {
    return e = e[Xt] || e[yn],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function ni(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(D(33))
}
function sl(e) {
    return e[$o] || null
}
var fc = []
  , ri = -1;
function dr(e) {
    return {
        current: e
    }
}
function le(e) {
    0 > ri || (e.current = fc[ri],
    fc[ri] = null,
    ri--)
}
function ie(e, t) {
    ri++,
    fc[ri] = e.current,
    e.current = t
}
var or = {}
  , Be = dr(or)
  , Je = dr(!1)
  , Lr = or;
function Di(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return or;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var i = {}, o;
    for (o in n)
        i[o] = t[o];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = i),
    i
}
function et(e) {
    return e = e.childContextTypes,
    e != null
}
function Ca() {
    le(Je),
    le(Be)
}
function Jh(e, t, n) {
    if (Be.current !== or)
        throw Error(D(168));
    ie(Be, t),
    ie(Je, n)
}
function Qy(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var i in r)
        if (!(i in t))
            throw Error(D(108, MS(e) || "Unknown", i));
    return me({}, n, r)
}
function Ta(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || or,
    Lr = Be.current,
    ie(Be, e),
    ie(Je, Je.current),
    !0
}
function ep(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(D(169));
    n ? (e = Qy(e, t, Lr),
    r.__reactInternalMemoizedMergedChildContext = e,
    le(Je),
    le(Be),
    ie(Be, e)) : le(Je),
    ie(Je, n)
}
var dn = null
  , al = !1
  , su = !1;
function Yy(e) {
    dn === null ? dn = [e] : dn.push(e)
}
function Qb(e) {
    al = !0,
    Yy(e)
}
function fr() {
    if (!su && dn !== null) {
        su = !0;
        var e = 0
          , t = te;
        try {
            var n = dn;
            for (te = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            dn = null,
            al = !1
        } catch (i) {
            throw dn !== null && (dn = dn.slice(e + 1)),
            wy(Rd, fr),
            i
        } finally {
            te = t,
            su = !1
        }
    }
    return null
}
var ii = []
  , oi = 0
  , Ea = null
  , Pa = 0
  , gt = []
  , yt = 0
  , Ir = null
  , hn = 1
  , pn = "";
function vr(e, t) {
    ii[oi++] = Pa,
    ii[oi++] = Ea,
    Ea = e,
    Pa = t
}
function qy(e, t, n) {
    gt[yt++] = hn,
    gt[yt++] = pn,
    gt[yt++] = Ir,
    Ir = e;
    var r = hn;
    e = pn;
    var i = 32 - Vt(r) - 1;
    r &= ~(1 << i),
    n += 1;
    var o = 32 - Vt(t) + i;
    if (30 < o) {
        var s = i - i % 5;
        o = (r & (1 << s) - 1).toString(32),
        r >>= s,
        i -= s,
        hn = 1 << 32 - Vt(t) + i | n << i | r,
        pn = o + e
    } else
        hn = 1 << o | n << i | r,
        pn = e
}
function Fd(e) {
    e.return !== null && (vr(e, 1),
    qy(e, 1, 0))
}
function zd(e) {
    for (; e === Ea; )
        Ea = ii[--oi],
        ii[oi] = null,
        Pa = ii[--oi],
        ii[oi] = null;
    for (; e === Ir; )
        Ir = gt[--yt],
        gt[yt] = null,
        pn = gt[--yt],
        gt[yt] = null,
        hn = gt[--yt],
        gt[yt] = null
}
var at = null
  , st = null
  , ce = !1
  , _t = null;
function Xy(e, t) {
    var n = vt(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function tp(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = Zn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        at = e,
        st = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = Ir !== null ? {
            id: hn,
            overflow: pn
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = vt(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        at = e,
        st = null,
        !0) : !1;
    default:
        return !1
    }
}
function hc(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function pc(e) {
    if (ce) {
        var t = st;
        if (t) {
            var n = t;
            if (!tp(e, t)) {
                if (hc(e))
                    throw Error(D(418));
                t = Zn(n.nextSibling);
                var r = at;
                t && tp(e, t) ? Xy(r, n) : (e.flags = e.flags & -4097 | 2,
                ce = !1,
                at = e)
            }
        } else {
            if (hc(e))
                throw Error(D(418));
            e.flags = e.flags & -4097 | 2,
            ce = !1,
            at = e
        }
    }
}
function np(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    at = e
}
function Ds(e) {
    if (e !== at)
        return !1;
    if (!ce)
        return np(e),
        ce = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !uc(e.type, e.memoizedProps)),
    t && (t = st)) {
        if (hc(e))
            throw Zy(),
            Error(D(418));
        for (; t; )
            Xy(e, t),
            t = Zn(t.nextSibling)
    }
    if (np(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(D(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            st = Zn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            st = null
        }
    } else
        st = at ? Zn(e.stateNode.nextSibling) : null;
    return !0
}
function Zy() {
    for (var e = st; e; )
        e = Zn(e.nextSibling)
}
function Oi() {
    st = at = null,
    ce = !1
}
function Bd(e) {
    _t === null ? _t = [e] : _t.push(e)
}
var Yb = Cn.ReactCurrentBatchConfig;
function so(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(D(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(D(147, e));
            var i = r
              , o = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(s) {
                var a = i.refs;
                s === null ? delete a[o] : a[o] = s
            }
            ,
            t._stringRef = o,
            t)
        }
        if (typeof e != "string")
            throw Error(D(284));
        if (!n._owner)
            throw Error(D(290, e))
    }
    return e
}
function Os(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(D(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function rp(e) {
    var t = e._init;
    return t(e._payload)
}
function Jy(e) {
    function t(m, p) {
        if (e) {
            var y = m.deletions;
            y === null ? (m.deletions = [p],
            m.flags |= 16) : y.push(p)
        }
    }
    function n(m, p) {
        if (!e)
            return null;
        for (; p !== null; )
            t(m, p),
            p = p.sibling;
        return null
    }
    function r(m, p) {
        for (m = new Map; p !== null; )
            p.key !== null ? m.set(p.key, p) : m.set(p.index, p),
            p = p.sibling;
        return m
    }
    function i(m, p) {
        return m = nr(m, p),
        m.index = 0,
        m.sibling = null,
        m
    }
    function o(m, p, y) {
        return m.index = y,
        e ? (y = m.alternate,
        y !== null ? (y = y.index,
        y < p ? (m.flags |= 2,
        p) : y) : (m.flags |= 2,
        p)) : (m.flags |= 1048576,
        p)
    }
    function s(m) {
        return e && m.alternate === null && (m.flags |= 2),
        m
    }
    function a(m, p, y, b) {
        return p === null || p.tag !== 6 ? (p = hu(y, m.mode, b),
        p.return = m,
        p) : (p = i(p, y),
        p.return = m,
        p)
    }
    function l(m, p, y, b) {
        var C = y.type;
        return C === Zr ? c(m, p, y.props.children, b, y.key) : p !== null && (p.elementType === C || typeof C == "object" && C !== null && C.$$typeof === In && rp(C) === p.type) ? (b = i(p, y.props),
        b.ref = so(m, p, y),
        b.return = m,
        b) : (b = ia(y.type, y.key, y.props, null, m.mode, b),
        b.ref = so(m, p, y),
        b.return = m,
        b)
    }
    function u(m, p, y, b) {
        return p === null || p.tag !== 4 || p.stateNode.containerInfo !== y.containerInfo || p.stateNode.implementation !== y.implementation ? (p = pu(y, m.mode, b),
        p.return = m,
        p) : (p = i(p, y.children || []),
        p.return = m,
        p)
    }
    function c(m, p, y, b, C) {
        return p === null || p.tag !== 7 ? (p = Dr(y, m.mode, b, C),
        p.return = m,
        p) : (p = i(p, y),
        p.return = m,
        p)
    }
    function d(m, p, y) {
        if (typeof p == "string" && p !== "" || typeof p == "number")
            return p = hu("" + p, m.mode, y),
            p.return = m,
            p;
        if (typeof p == "object" && p !== null) {
            switch (p.$$typeof) {
            case Cs:
                return y = ia(p.type, p.key, p.props, null, m.mode, y),
                y.ref = so(m, null, p),
                y.return = m,
                y;
            case Xr:
                return p = pu(p, m.mode, y),
                p.return = m,
                p;
            case In:
                var b = p._init;
                return d(m, b(p._payload), y)
            }
            if (po(p) || to(p))
                return p = Dr(p, m.mode, y, null),
                p.return = m,
                p;
            Os(m, p)
        }
        return null
    }
    function f(m, p, y, b) {
        var C = p !== null ? p.key : null;
        if (typeof y == "string" && y !== "" || typeof y == "number")
            return C !== null ? null : a(m, p, "" + y, b);
        if (typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case Cs:
                return y.key === C ? l(m, p, y, b) : null;
            case Xr:
                return y.key === C ? u(m, p, y, b) : null;
            case In:
                return C = y._init,
                f(m, p, C(y._payload), b)
            }
            if (po(y) || to(y))
                return C !== null ? null : c(m, p, y, b, null);
            Os(m, y)
        }
        return null
    }
    function h(m, p, y, b, C) {
        if (typeof b == "string" && b !== "" || typeof b == "number")
            return m = m.get(y) || null,
            a(p, m, "" + b, C);
        if (typeof b == "object" && b !== null) {
            switch (b.$$typeof) {
            case Cs:
                return m = m.get(b.key === null ? y : b.key) || null,
                l(p, m, b, C);
            case Xr:
                return m = m.get(b.key === null ? y : b.key) || null,
                u(p, m, b, C);
            case In:
                var T = b._init;
                return h(m, p, y, T(b._payload), C)
            }
            if (po(b) || to(b))
                return m = m.get(y) || null,
                c(p, m, b, C, null);
            Os(p, b)
        }
        return null
    }
    function x(m, p, y, b) {
        for (var C = null, T = null, E = p, P = p = 0, M = null; E !== null && P < y.length; P++) {
            E.index > P ? (M = E,
            E = null) : M = E.sibling;
            var j = f(m, E, y[P], b);
            if (j === null) {
                E === null && (E = M);
                break
            }
            e && E && j.alternate === null && t(m, E),
            p = o(j, p, P),
            T === null ? C = j : T.sibling = j,
            T = j,
            E = M
        }
        if (P === y.length)
            return n(m, E),
            ce && vr(m, P),
            C;
        if (E === null) {
            for (; P < y.length; P++)
                E = d(m, y[P], b),
                E !== null && (p = o(E, p, P),
                T === null ? C = E : T.sibling = E,
                T = E);
            return ce && vr(m, P),
            C
        }
        for (E = r(m, E); P < y.length; P++)
            M = h(E, m, P, y[P], b),
            M !== null && (e && M.alternate !== null && E.delete(M.key === null ? P : M.key),
            p = o(M, p, P),
            T === null ? C = M : T.sibling = M,
            T = M);
        return e && E.forEach(function(z) {
            return t(m, z)
        }),
        ce && vr(m, P),
        C
    }
    function v(m, p, y, b) {
        var C = to(y);
        if (typeof C != "function")
            throw Error(D(150));
        if (y = C.call(y),
        y == null)
            throw Error(D(151));
        for (var T = C = null, E = p, P = p = 0, M = null, j = y.next(); E !== null && !j.done; P++,
        j = y.next()) {
            E.index > P ? (M = E,
            E = null) : M = E.sibling;
            var z = f(m, E, j.value, b);
            if (z === null) {
                E === null && (E = M);
                break
            }
            e && E && z.alternate === null && t(m, E),
            p = o(z, p, P),
            T === null ? C = z : T.sibling = z,
            T = z,
            E = M
        }
        if (j.done)
            return n(m, E),
            ce && vr(m, P),
            C;
        if (E === null) {
            for (; !j.done; P++,
            j = y.next())
                j = d(m, j.value, b),
                j !== null && (p = o(j, p, P),
                T === null ? C = j : T.sibling = j,
                T = j);
            return ce && vr(m, P),
            C
        }
        for (E = r(m, E); !j.done; P++,
        j = y.next())
            j = h(E, m, P, j.value, b),
            j !== null && (e && j.alternate !== null && E.delete(j.key === null ? P : j.key),
            p = o(j, p, P),
            T === null ? C = j : T.sibling = j,
            T = j);
        return e && E.forEach(function(I) {
            return t(m, I)
        }),
        ce && vr(m, P),
        C
    }
    function w(m, p, y, b) {
        if (typeof y == "object" && y !== null && y.type === Zr && y.key === null && (y = y.props.children),
        typeof y == "object" && y !== null) {
            switch (y.$$typeof) {
            case Cs:
                e: {
                    for (var C = y.key, T = p; T !== null; ) {
                        if (T.key === C) {
                            if (C = y.type,
                            C === Zr) {
                                if (T.tag === 7) {
                                    n(m, T.sibling),
                                    p = i(T, y.props.children),
                                    p.return = m,
                                    m = p;
                                    break e
                                }
                            } else if (T.elementType === C || typeof C == "object" && C !== null && C.$$typeof === In && rp(C) === T.type) {
                                n(m, T.sibling),
                                p = i(T, y.props),
                                p.ref = so(m, T, y),
                                p.return = m,
                                m = p;
                                break e
                            }
                            n(m, T);
                            break
                        } else
                            t(m, T);
                        T = T.sibling
                    }
                    y.type === Zr ? (p = Dr(y.props.children, m.mode, b, y.key),
                    p.return = m,
                    m = p) : (b = ia(y.type, y.key, y.props, null, m.mode, b),
                    b.ref = so(m, p, y),
                    b.return = m,
                    m = b)
                }
                return s(m);
            case Xr:
                e: {
                    for (T = y.key; p !== null; ) {
                        if (p.key === T)
                            if (p.tag === 4 && p.stateNode.containerInfo === y.containerInfo && p.stateNode.implementation === y.implementation) {
                                n(m, p.sibling),
                                p = i(p, y.children || []),
                                p.return = m,
                                m = p;
                                break e
                            } else {
                                n(m, p);
                                break
                            }
                        else
                            t(m, p);
                        p = p.sibling
                    }
                    p = pu(y, m.mode, b),
                    p.return = m,
                    m = p
                }
                return s(m);
            case In:
                return T = y._init,
                w(m, p, T(y._payload), b)
            }
            if (po(y))
                return x(m, p, y, b);
            if (to(y))
                return v(m, p, y, b);
            Os(m, y)
        }
        return typeof y == "string" && y !== "" || typeof y == "number" ? (y = "" + y,
        p !== null && p.tag === 6 ? (n(m, p.sibling),
        p = i(p, y),
        p.return = m,
        m = p) : (n(m, p),
        p = hu(y, m.mode, b),
        p.return = m,
        m = p),
        s(m)) : n(m, p)
    }
    return w
}
var Li = Jy(!0)
  , ev = Jy(!1)
  , ka = dr(null)
  , Aa = null
  , si = null
  , $d = null;
function Ud() {
    $d = si = Aa = null
}
function Wd(e) {
    var t = ka.current;
    le(ka),
    e._currentValue = t
}
function mc(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function vi(e, t) {
    Aa = e,
    $d = si = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Ze = !0),
    e.firstContext = null)
}
function Ct(e) {
    var t = e._currentValue;
    if ($d !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        si === null) {
            if (Aa === null)
                throw Error(D(308));
            si = e,
            Aa.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            si = si.next = e;
    return t
}
var br = null;
function Hd(e) {
    br === null ? br = [e] : br.push(e)
}
function tv(e, t, n, r) {
    var i = t.interleaved;
    return i === null ? (n.next = n,
    Hd(t)) : (n.next = i.next,
    i.next = n),
    t.interleaved = n,
    vn(e, r)
}
function vn(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var _n = !1;
function Kd(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function nv(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function mn(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Jn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    Z & 2) {
        var i = r.pending;
        return i === null ? t.next = t : (t.next = i.next,
        i.next = t),
        r.pending = t,
        vn(e, n)
    }
    return i = r.interleaved,
    i === null ? (t.next = t,
    Hd(r)) : (t.next = i.next,
    i.next = t),
    r.interleaved = t,
    vn(e, n)
}
function Zs(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Md(e, n)
    }
}
function ip(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var i = null
          , o = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                o === null ? i = o = s : o = o.next = s,
                n = n.next
            } while (n !== null);
            o === null ? i = o = t : o = o.next = t
        } else
            i = o = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: i,
            lastBaseUpdate: o,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function Na(e, t, n, r) {
    var i = e.updateQueue;
    _n = !1;
    var o = i.firstBaseUpdate
      , s = i.lastBaseUpdate
      , a = i.shared.pending;
    if (a !== null) {
        i.shared.pending = null;
        var l = a
          , u = l.next;
        l.next = null,
        s === null ? o = u : s.next = u,
        s = l;
        var c = e.alternate;
        c !== null && (c = c.updateQueue,
        a = c.lastBaseUpdate,
        a !== s && (a === null ? c.firstBaseUpdate = u : a.next = u,
        c.lastBaseUpdate = l))
    }
    if (o !== null) {
        var d = i.baseState;
        s = 0,
        c = u = l = null,
        a = o;
        do {
            var f = a.lane
              , h = a.eventTime;
            if ((r & f) === f) {
                c !== null && (c = c.next = {
                    eventTime: h,
                    lane: 0,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                });
                e: {
                    var x = e
                      , v = a;
                    switch (f = t,
                    h = n,
                    v.tag) {
                    case 1:
                        if (x = v.payload,
                        typeof x == "function") {
                            d = x.call(h, d, f);
                            break e
                        }
                        d = x;
                        break e;
                    case 3:
                        x.flags = x.flags & -65537 | 128;
                    case 0:
                        if (x = v.payload,
                        f = typeof x == "function" ? x.call(h, d, f) : x,
                        f == null)
                            break e;
                        d = me({}, d, f);
                        break e;
                    case 2:
                        _n = !0
                    }
                }
                a.callback !== null && a.lane !== 0 && (e.flags |= 64,
                f = i.effects,
                f === null ? i.effects = [a] : f.push(a))
            } else
                h = {
                    eventTime: h,
                    lane: f,
                    tag: a.tag,
                    payload: a.payload,
                    callback: a.callback,
                    next: null
                },
                c === null ? (u = c = h,
                l = d) : c = c.next = h,
                s |= f;
            if (a = a.next,
            a === null) {
                if (a = i.shared.pending,
                a === null)
                    break;
                f = a,
                a = f.next,
                f.next = null,
                i.lastBaseUpdate = f,
                i.shared.pending = null
            }
        } while (!0);
        if (c === null && (l = d),
        i.baseState = l,
        i.firstBaseUpdate = u,
        i.lastBaseUpdate = c,
        t = i.shared.interleaved,
        t !== null) {
            i = t;
            do
                s |= i.lane,
                i = i.next;
            while (i !== t)
        } else
            o === null && (i.shared.lanes = 0);
        Vr |= s,
        e.lanes = s,
        e.memoizedState = d
    }
}
function op(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , i = r.callback;
            if (i !== null) {
                if (r.callback = null,
                r = n,
                typeof i != "function")
                    throw Error(D(191, i));
                i.call(r)
            }
        }
}
var cs = {}
  , en = dr(cs)
  , Uo = dr(cs)
  , Wo = dr(cs);
function Cr(e) {
    if (e === cs)
        throw Error(D(174));
    return e
}
function Gd(e, t) {
    switch (ie(Wo, t),
    ie(Uo, e),
    ie(en, cs),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Yu(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = Yu(t, e)
    }
    le(en),
    ie(en, t)
}
function Ii() {
    le(en),
    le(Uo),
    le(Wo)
}
function rv(e) {
    Cr(Wo.current);
    var t = Cr(en.current)
      , n = Yu(t, e.type);
    t !== n && (ie(Uo, e),
    ie(en, n))
}
function Qd(e) {
    Uo.current === e && (le(en),
    le(Uo))
}
var fe = dr(0);
function Ra(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var au = [];
function Yd() {
    for (var e = 0; e < au.length; e++)
        au[e]._workInProgressVersionPrimary = null;
    au.length = 0
}
var Js = Cn.ReactCurrentDispatcher
  , lu = Cn.ReactCurrentBatchConfig
  , _r = 0
  , pe = null
  , Ee = null
  , Ae = null
  , Ma = !1
  , Co = !1
  , Ho = 0
  , qb = 0;
function Ie() {
    throw Error(D(321))
}
function qd(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Bt(e[n], t[n]))
            return !1;
    return !0
}
function Xd(e, t, n, r, i, o) {
    if (_r = o,
    pe = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Js.current = e === null || e.memoizedState === null ? eC : tC,
    e = n(r, i),
    Co) {
        o = 0;
        do {
            if (Co = !1,
            Ho = 0,
            25 <= o)
                throw Error(D(301));
            o += 1,
            Ae = Ee = null,
            t.updateQueue = null,
            Js.current = nC,
            e = n(r, i)
        } while (Co)
    }
    if (Js.current = ja,
    t = Ee !== null && Ee.next !== null,
    _r = 0,
    Ae = Ee = pe = null,
    Ma = !1,
    t)
        throw Error(D(300));
    return e
}
function Zd() {
    var e = Ho !== 0;
    return Ho = 0,
    e
}
function Kt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Ae === null ? pe.memoizedState = Ae = e : Ae = Ae.next = e,
    Ae
}
function Tt() {
    if (Ee === null) {
        var e = pe.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = Ee.next;
    var t = Ae === null ? pe.memoizedState : Ae.next;
    if (t !== null)
        Ae = t,
        Ee = e;
    else {
        if (e === null)
            throw Error(D(310));
        Ee = e,
        e = {
            memoizedState: Ee.memoizedState,
            baseState: Ee.baseState,
            baseQueue: Ee.baseQueue,
            queue: Ee.queue,
            next: null
        },
        Ae === null ? pe.memoizedState = Ae = e : Ae = Ae.next = e
    }
    return Ae
}
function Ko(e, t) {
    return typeof t == "function" ? t(e) : t
}
function uu(e) {
    var t = Tt()
      , n = t.queue;
    if (n === null)
        throw Error(D(311));
    n.lastRenderedReducer = e;
    var r = Ee
      , i = r.baseQueue
      , o = n.pending;
    if (o !== null) {
        if (i !== null) {
            var s = i.next;
            i.next = o.next,
            o.next = s
        }
        r.baseQueue = i = o,
        n.pending = null
    }
    if (i !== null) {
        o = i.next,
        r = r.baseState;
        var a = s = null
          , l = null
          , u = o;
        do {
            var c = u.lane;
            if ((_r & c) === c)
                l !== null && (l = l.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var d = {
                    lane: c,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                l === null ? (a = l = d,
                s = r) : l = l.next = d,
                pe.lanes |= c,
                Vr |= c
            }
            u = u.next
        } while (u !== null && u !== o);
        l === null ? s = r : l.next = a,
        Bt(r, t.memoizedState) || (Ze = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = l,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        i = e;
        do
            o = i.lane,
            pe.lanes |= o,
            Vr |= o,
            i = i.next;
        while (i !== e)
    } else
        i === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function cu(e) {
    var t = Tt()
      , n = t.queue;
    if (n === null)
        throw Error(D(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , i = n.pending
      , o = t.memoizedState;
    if (i !== null) {
        n.pending = null;
        var s = i = i.next;
        do
            o = e(o, s.action),
            s = s.next;
        while (s !== i);
        Bt(o, t.memoizedState) || (Ze = !0),
        t.memoizedState = o,
        t.baseQueue === null && (t.baseState = o),
        n.lastRenderedState = o
    }
    return [o, r]
}
function iv() {}
function ov(e, t) {
    var n = pe
      , r = Tt()
      , i = t()
      , o = !Bt(r.memoizedState, i);
    if (o && (r.memoizedState = i,
    Ze = !0),
    r = r.queue,
    Jd(lv.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || o || Ae !== null && Ae.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Go(9, av.bind(null, n, r, i, t), void 0, null),
        Ne === null)
            throw Error(D(349));
        _r & 30 || sv(n, t, i)
    }
    return i
}
function sv(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = pe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    pe.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function av(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    uv(t) && cv(e)
}
function lv(e, t, n) {
    return n(function() {
        uv(t) && cv(e)
    })
}
function uv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Bt(e, n)
    } catch {
        return !0
    }
}
function cv(e) {
    var t = vn(e, 1);
    t !== null && Ft(t, e, 1, -1)
}
function sp(e) {
    var t = Kt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Ko,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = Jb.bind(null, pe, e),
    [t.memoizedState, e]
}
function Go(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = pe.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    pe.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function dv() {
    return Tt().memoizedState
}
function ea(e, t, n, r) {
    var i = Kt();
    pe.flags |= e,
    i.memoizedState = Go(1 | t, n, void 0, r === void 0 ? null : r)
}
function ll(e, t, n, r) {
    var i = Tt();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ee !== null) {
        var s = Ee.memoizedState;
        if (o = s.destroy,
        r !== null && qd(r, s.deps)) {
            i.memoizedState = Go(t, n, o, r);
            return
        }
    }
    pe.flags |= e,
    i.memoizedState = Go(1 | t, n, o, r)
}
function ap(e, t) {
    return ea(8390656, 8, e, t)
}
function Jd(e, t) {
    return ll(2048, 8, e, t)
}
function fv(e, t) {
    return ll(4, 2, e, t)
}
function hv(e, t) {
    return ll(4, 4, e, t)
}
function pv(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function mv(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    ll(4, 4, pv.bind(null, t, e), n)
}
function ef() {}
function gv(e, t) {
    var n = Tt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && qd(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function yv(e, t) {
    var n = Tt();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && qd(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function vv(e, t, n) {
    return _r & 21 ? (Bt(n, t) || (n = Cy(),
    pe.lanes |= n,
    Vr |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Ze = !0),
    e.memoizedState = n)
}
function Xb(e, t) {
    var n = te;
    te = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = lu.transition;
    lu.transition = {};
    try {
        e(!1),
        t()
    } finally {
        te = n,
        lu.transition = r
    }
}
function xv() {
    return Tt().memoizedState
}
function Zb(e, t, n) {
    var r = tr(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    wv(e))
        Sv(t, n);
    else if (n = tv(e, t, n, r),
    n !== null) {
        var i = Ge();
        Ft(n, e, r, i),
        bv(n, t, r)
    }
}
function Jb(e, t, n) {
    var r = tr(e)
      , i = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (wv(e))
        Sv(t, i);
    else {
        var o = e.alternate;
        if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer,
        o !== null))
            try {
                var s = t.lastRenderedState
                  , a = o(s, n);
                if (i.hasEagerState = !0,
                i.eagerState = a,
                Bt(a, s)) {
                    var l = t.interleaved;
                    l === null ? (i.next = i,
                    Hd(t)) : (i.next = l.next,
                    l.next = i),
                    t.interleaved = i;
                    return
                }
            } catch {} finally {}
        n = tv(e, t, i, r),
        n !== null && (i = Ge(),
        Ft(n, e, r, i),
        bv(n, t, r))
    }
}
function wv(e) {
    var t = e.alternate;
    return e === pe || t !== null && t === pe
}
function Sv(e, t) {
    Co = Ma = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function bv(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        Md(e, n)
    }
}
var ja = {
    readContext: Ct,
    useCallback: Ie,
    useContext: Ie,
    useEffect: Ie,
    useImperativeHandle: Ie,
    useInsertionEffect: Ie,
    useLayoutEffect: Ie,
    useMemo: Ie,
    useReducer: Ie,
    useRef: Ie,
    useState: Ie,
    useDebugValue: Ie,
    useDeferredValue: Ie,
    useTransition: Ie,
    useMutableSource: Ie,
    useSyncExternalStore: Ie,
    useId: Ie,
    unstable_isNewReconciler: !1
}
  , eC = {
    readContext: Ct,
    useCallback: function(e, t) {
        return Kt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: Ct,
    useEffect: ap,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        ea(4194308, 4, pv.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return ea(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return ea(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Kt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Kt();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = Zb.bind(null, pe, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Kt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: sp,
    useDebugValue: ef,
    useDeferredValue: function(e) {
        return Kt().memoizedState = e
    },
    useTransition: function() {
        var e = sp(!1)
          , t = e[0];
        return e = Xb.bind(null, e[1]),
        Kt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = pe
          , i = Kt();
        if (ce) {
            if (n === void 0)
                throw Error(D(407));
            n = n()
        } else {
            if (n = t(),
            Ne === null)
                throw Error(D(349));
            _r & 30 || sv(r, t, n)
        }
        i.memoizedState = n;
        var o = {
            value: n,
            getSnapshot: t
        };
        return i.queue = o,
        ap(lv.bind(null, r, o, e), [e]),
        r.flags |= 2048,
        Go(9, av.bind(null, r, o, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Kt()
          , t = Ne.identifierPrefix;
        if (ce) {
            var n = pn
              , r = hn;
            n = (r & ~(1 << 32 - Vt(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = Ho++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = qb++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , tC = {
    readContext: Ct,
    useCallback: gv,
    useContext: Ct,
    useEffect: Jd,
    useImperativeHandle: mv,
    useInsertionEffect: fv,
    useLayoutEffect: hv,
    useMemo: yv,
    useReducer: uu,
    useRef: dv,
    useState: function() {
        return uu(Ko)
    },
    useDebugValue: ef,
    useDeferredValue: function(e) {
        var t = Tt();
        return vv(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = uu(Ko)[0]
          , t = Tt().memoizedState;
        return [e, t]
    },
    useMutableSource: iv,
    useSyncExternalStore: ov,
    useId: xv,
    unstable_isNewReconciler: !1
}
  , nC = {
    readContext: Ct,
    useCallback: gv,
    useContext: Ct,
    useEffect: Jd,
    useImperativeHandle: mv,
    useInsertionEffect: fv,
    useLayoutEffect: hv,
    useMemo: yv,
    useReducer: cu,
    useRef: dv,
    useState: function() {
        return cu(Ko)
    },
    useDebugValue: ef,
    useDeferredValue: function(e) {
        var t = Tt();
        return Ee === null ? t.memoizedState = e : vv(t, Ee.memoizedState, e)
    },
    useTransition: function() {
        var e = cu(Ko)[0]
          , t = Tt().memoizedState;
        return [e, t]
    },
    useMutableSource: iv,
    useSyncExternalStore: ov,
    useId: xv,
    unstable_isNewReconciler: !1
};
function jt(e, t) {
    if (e && e.defaultProps) {
        t = me({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function gc(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : me({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var ul = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? $r(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ge()
          , i = tr(e)
          , o = mn(r, i);
        o.payload = t,
        n != null && (o.callback = n),
        t = Jn(e, o, i),
        t !== null && (Ft(t, e, i, r),
        Zs(t, e, i))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Ge()
          , i = tr(e)
          , o = mn(r, i);
        o.tag = 1,
        o.payload = t,
        n != null && (o.callback = n),
        t = Jn(e, o, i),
        t !== null && (Ft(t, e, i, r),
        Zs(t, e, i))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Ge()
          , r = tr(e)
          , i = mn(n, r);
        i.tag = 2,
        t != null && (i.callback = t),
        t = Jn(e, i, r),
        t !== null && (Ft(t, e, r, n),
        Zs(t, e, r))
    }
};
function lp(e, t, n, r, i, o, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, s) : t.prototype && t.prototype.isPureReactComponent ? !Fo(n, r) || !Fo(i, o) : !0
}
function Cv(e, t, n) {
    var r = !1
      , i = or
      , o = t.contextType;
    return typeof o == "object" && o !== null ? o = Ct(o) : (i = et(t) ? Lr : Be.current,
    r = t.contextTypes,
    o = (r = r != null) ? Di(e, i) : or),
    t = new t(n,o),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = ul,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = i,
    e.__reactInternalMemoizedMaskedChildContext = o),
    t
}
function up(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && ul.enqueueReplaceState(t, t.state, null)
}
function yc(e, t, n, r) {
    var i = e.stateNode;
    i.props = n,
    i.state = e.memoizedState,
    i.refs = {},
    Kd(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? i.context = Ct(o) : (o = et(t) ? Lr : Be.current,
    i.context = Di(e, o)),
    i.state = e.memoizedState,
    o = t.getDerivedStateFromProps,
    typeof o == "function" && (gc(e, t, o, n),
    i.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof i.getSnapshotBeforeUpdate == "function" || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (t = i.state,
    typeof i.componentWillMount == "function" && i.componentWillMount(),
    typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
    t !== i.state && ul.enqueueReplaceState(i, i.state, null),
    Na(e, n, i, r),
    i.state = e.memoizedState),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308)
}
function _i(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += RS(r),
            r = r.return;
        while (r);
        var i = n
    } catch (o) {
        i = `
Error generating stack: ` + o.message + `
` + o.stack
    }
    return {
        value: e,
        source: t,
        stack: i,
        digest: null
    }
}
function du(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function vc(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var rC = typeof WeakMap == "function" ? WeakMap : Map;
function Tv(e, t, n) {
    n = mn(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Oa || (Oa = !0,
        Ac = r),
        vc(e, t)
    }
    ,
    n
}
function Ev(e, t, n) {
    n = mn(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var i = t.value;
        n.payload = function() {
            return r(i)
        }
        ,
        n.callback = function() {
            vc(e, t)
        }
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
        vc(e, t),
        typeof r != "function" && (er === null ? er = new Set([this]) : er.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function cp(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new rC;
        var i = new Set;
        r.set(t, i)
    } else
        i = r.get(t),
        i === void 0 && (i = new Set,
        r.set(t, i));
    i.has(n) || (i.add(n),
    e = yC.bind(null, e, t, n),
    t.then(e, e))
}
function dp(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function fp(e, t, n, r, i) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = i,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = mn(-1, 1),
    t.tag = 2,
    Jn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var iC = Cn.ReactCurrentOwner
  , Ze = !1;
function Ue(e, t, n, r) {
    t.child = e === null ? ev(t, null, n, r) : Li(t, e.child, n, r)
}
function hp(e, t, n, r, i) {
    n = n.render;
    var o = t.ref;
    return vi(t, i),
    r = Xd(e, t, n, r, o, i),
    n = Zd(),
    e !== null && !Ze ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    xn(e, t, i)) : (ce && n && Fd(t),
    t.flags |= 1,
    Ue(e, t, r, i),
    t.child)
}
function pp(e, t, n, r, i) {
    if (e === null) {
        var o = n.type;
        return typeof o == "function" && !uf(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = o,
        Pv(e, t, o, r, i)) : (e = ia(n.type, null, r, t, t.mode, i),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (o = e.child,
    !(e.lanes & i)) {
        var s = o.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Fo,
        n(s, r) && e.ref === t.ref)
            return xn(e, t, i)
    }
    return t.flags |= 1,
    e = nr(o, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Pv(e, t, n, r, i) {
    if (e !== null) {
        var o = e.memoizedProps;
        if (Fo(o, r) && e.ref === t.ref)
            if (Ze = !1,
            t.pendingProps = r = o,
            (e.lanes & i) !== 0)
                e.flags & 131072 && (Ze = !0);
            else
                return t.lanes = e.lanes,
                xn(e, t, i)
    }
    return xc(e, t, n, r, i)
}
function kv(e, t, n) {
    var r = t.pendingProps
      , i = r.children
      , o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            ie(li, it),
            it |= n;
        else {
            if (!(n & 1073741824))
                return e = o !== null ? o.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                ie(li, it),
                it |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = o !== null ? o.baseLanes : n,
            ie(li, it),
            it |= r
        }
    else
        o !== null ? (r = o.baseLanes | n,
        t.memoizedState = null) : r = n,
        ie(li, it),
        it |= r;
    return Ue(e, t, i, n),
    t.child
}
function Av(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function xc(e, t, n, r, i) {
    var o = et(n) ? Lr : Be.current;
    return o = Di(t, o),
    vi(t, i),
    n = Xd(e, t, n, r, o, i),
    r = Zd(),
    e !== null && !Ze ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~i,
    xn(e, t, i)) : (ce && r && Fd(t),
    t.flags |= 1,
    Ue(e, t, n, i),
    t.child)
}
function mp(e, t, n, r, i) {
    if (et(n)) {
        var o = !0;
        Ta(t)
    } else
        o = !1;
    if (vi(t, i),
    t.stateNode === null)
        ta(e, t),
        Cv(t, n, r),
        yc(t, n, r, i),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , a = t.memoizedProps;
        s.props = a;
        var l = s.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = Ct(u) : (u = et(n) ? Lr : Be.current,
        u = Di(t, u));
        var c = n.getDerivedStateFromProps
          , d = typeof c == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        d || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== r || l !== u) && up(t, s, r, u),
        _n = !1;
        var f = t.memoizedState;
        s.state = f,
        Na(t, r, s, i),
        l = t.memoizedState,
        a !== r || f !== l || Je.current || _n ? (typeof c == "function" && (gc(t, n, c, r),
        l = t.memoizedState),
        (a = _n || lp(t, n, a, r, f, l, u)) ? (d || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = l),
        s.props = r,
        s.state = l,
        s.context = u,
        r = a) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        nv(e, t),
        a = t.memoizedProps,
        u = t.type === t.elementType ? a : jt(t.type, a),
        s.props = u,
        d = t.pendingProps,
        f = s.context,
        l = n.contextType,
        typeof l == "object" && l !== null ? l = Ct(l) : (l = et(n) ? Lr : Be.current,
        l = Di(t, l));
        var h = n.getDerivedStateFromProps;
        (c = typeof h == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (a !== d || f !== l) && up(t, s, r, l),
        _n = !1,
        f = t.memoizedState,
        s.state = f,
        Na(t, r, s, i);
        var x = t.memoizedState;
        a !== d || f !== x || Je.current || _n ? (typeof h == "function" && (gc(t, n, h, r),
        x = t.memoizedState),
        (u = _n || lp(t, n, u, r, f, x, l) || !1) ? (c || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, x, l),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, x, l)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = x),
        s.props = r,
        s.state = x,
        s.context = l,
        r = u) : (typeof s.componentDidUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || a === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return wc(e, t, n, r, o, i)
}
function wc(e, t, n, r, i, o) {
    Av(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return i && ep(t, n, !1),
        xn(e, t, o);
    r = t.stateNode,
    iC.current = t;
    var a = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = Li(t, e.child, null, o),
    t.child = Li(t, null, a, o)) : Ue(e, t, a, o),
    t.memoizedState = r.state,
    i && ep(t, n, !0),
    t.child
}
function Nv(e) {
    var t = e.stateNode;
    t.pendingContext ? Jh(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Jh(e, t.context, !1),
    Gd(e, t.containerInfo)
}
function gp(e, t, n, r, i) {
    return Oi(),
    Bd(i),
    t.flags |= 256,
    Ue(e, t, n, r),
    t.child
}
var Sc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function bc(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function Rv(e, t, n) {
    var r = t.pendingProps, i = fe.current, o = !1, s = (t.flags & 128) !== 0, a;
    if ((a = s) || (a = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    a ? (o = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (i |= 1),
    ie(fe, i & 1),
    e === null)
        return pc(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        o ? (r = t.mode,
        o = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && o !== null ? (o.childLanes = 0,
        o.pendingProps = s) : o = fl(s, r, 0, null),
        e = Dr(e, r, n, null),
        o.return = t,
        e.return = t,
        o.sibling = e,
        t.child = o,
        t.child.memoizedState = bc(n),
        t.memoizedState = Sc,
        e) : tf(t, s));
    if (i = e.memoizedState,
    i !== null && (a = i.dehydrated,
    a !== null))
        return oC(e, t, s, r, a, i, n);
    if (o) {
        o = r.fallback,
        s = t.mode,
        i = e.child,
        a = i.sibling;
        var l = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== i ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = l,
        t.deletions = null) : (r = nr(i, l),
        r.subtreeFlags = i.subtreeFlags & 14680064),
        a !== null ? o = nr(a, o) : (o = Dr(o, s, n, null),
        o.flags |= 2),
        o.return = t,
        r.return = t,
        r.sibling = o,
        t.child = r,
        r = o,
        o = t.child,
        s = e.child.memoizedState,
        s = s === null ? bc(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        o.memoizedState = s,
        o.childLanes = e.childLanes & ~n,
        t.memoizedState = Sc,
        r
    }
    return o = e.child,
    e = o.sibling,
    r = nr(o, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function tf(e, t) {
    return t = fl({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Ls(e, t, n, r) {
    return r !== null && Bd(r),
    Li(t, e.child, null, n),
    e = tf(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function oC(e, t, n, r, i, o, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = du(Error(D(422))),
        Ls(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (o = r.fallback,
        i = t.mode,
        r = fl({
            mode: "visible",
            children: r.children
        }, i, 0, null),
        o = Dr(o, i, s, null),
        o.flags |= 2,
        r.return = t,
        o.return = t,
        r.sibling = o,
        t.child = r,
        t.mode & 1 && Li(t, e.child, null, s),
        t.child.memoizedState = bc(s),
        t.memoizedState = Sc,
        o);
    if (!(t.mode & 1))
        return Ls(e, t, s, null);
    if (i.data === "$!") {
        if (r = i.nextSibling && i.nextSibling.dataset,
        r)
            var a = r.dgst;
        return r = a,
        o = Error(D(419)),
        r = du(o, r, void 0),
        Ls(e, t, s, r)
    }
    if (a = (s & e.childLanes) !== 0,
    Ze || a) {
        if (r = Ne,
        r !== null) {
            switch (s & -s) {
            case 4:
                i = 2;
                break;
            case 16:
                i = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                i = 32;
                break;
            case 536870912:
                i = 268435456;
                break;
            default:
                i = 0
            }
            i = i & (r.suspendedLanes | s) ? 0 : i,
            i !== 0 && i !== o.retryLane && (o.retryLane = i,
            vn(e, i),
            Ft(r, e, i, -1))
        }
        return lf(),
        r = du(Error(D(421))),
        Ls(e, t, s, r)
    }
    return i.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = vC.bind(null, e),
    i._reactRetry = t,
    null) : (e = o.treeContext,
    st = Zn(i.nextSibling),
    at = t,
    ce = !0,
    _t = null,
    e !== null && (gt[yt++] = hn,
    gt[yt++] = pn,
    gt[yt++] = Ir,
    hn = e.id,
    pn = e.overflow,
    Ir = t),
    t = tf(t, r.children),
    t.flags |= 4096,
    t)
}
function yp(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    mc(e.return, t, n)
}
function fu(e, t, n, r, i) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i
    } : (o.isBackwards = t,
    o.rendering = null,
    o.renderingStartTime = 0,
    o.last = r,
    o.tail = n,
    o.tailMode = i)
}
function Mv(e, t, n) {
    var r = t.pendingProps
      , i = r.revealOrder
      , o = r.tail;
    if (Ue(e, t, r.children, n),
    r = fe.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && yp(e, n, t);
                else if (e.tag === 19)
                    yp(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (ie(fe, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (i) {
        case "forwards":
            for (n = t.child,
            i = null; n !== null; )
                e = n.alternate,
                e !== null && Ra(e) === null && (i = n),
                n = n.sibling;
            n = i,
            n === null ? (i = t.child,
            t.child = null) : (i = n.sibling,
            n.sibling = null),
            fu(t, !1, i, n, o);
            break;
        case "backwards":
            for (n = null,
            i = t.child,
            t.child = null; i !== null; ) {
                if (e = i.alternate,
                e !== null && Ra(e) === null) {
                    t.child = i;
                    break
                }
                e = i.sibling,
                i.sibling = n,
                n = i,
                i = e
            }
            fu(t, !0, n, null, o);
            break;
        case "together":
            fu(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function ta(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function xn(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    Vr |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(D(153));
    if (t.child !== null) {
        for (e = t.child,
        n = nr(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = nr(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function sC(e, t, n) {
    switch (t.tag) {
    case 3:
        Nv(t),
        Oi();
        break;
    case 5:
        rv(t);
        break;
    case 1:
        et(t.type) && Ta(t);
        break;
    case 4:
        Gd(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , i = t.memoizedProps.value;
        ie(ka, r._currentValue),
        r._currentValue = i;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (ie(fe, fe.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? Rv(e, t, n) : (ie(fe, fe.current & 1),
            e = xn(e, t, n),
            e !== null ? e.sibling : null);
        ie(fe, fe.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return Mv(e, t, n);
            t.flags |= 128
        }
        if (i = t.memoizedState,
        i !== null && (i.rendering = null,
        i.tail = null,
        i.lastEffect = null),
        ie(fe, fe.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        kv(e, t, n)
    }
    return xn(e, t, n)
}
var jv, Cc, Dv, Ov;
jv = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Cc = function() {}
;
Dv = function(e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
        e = t.stateNode,
        Cr(en.current);
        var o = null;
        switch (n) {
        case "input":
            i = Hu(e, i),
            r = Hu(e, r),
            o = [];
            break;
        case "select":
            i = me({}, i, {
                value: void 0
            }),
            r = me({}, r, {
                value: void 0
            }),
            o = [];
            break;
        case "textarea":
            i = Qu(e, i),
            r = Qu(e, r),
            o = [];
            break;
        default:
            typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = ba)
        }
        qu(n, r);
        var s;
        n = null;
        for (u in i)
            if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
                if (u === "style") {
                    var a = i[u];
                    for (s in a)
                        a.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (jo.hasOwnProperty(u) ? o || (o = []) : (o = o || []).push(u, null));
        for (u in r) {
            var l = r[u];
            if (a = i != null ? i[u] : void 0,
            r.hasOwnProperty(u) && l !== a && (l != null || a != null))
                if (u === "style")
                    if (a) {
                        for (s in a)
                            !a.hasOwnProperty(s) || l && l.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in l)
                            l.hasOwnProperty(s) && a[s] !== l[s] && (n || (n = {}),
                            n[s] = l[s])
                    } else
                        n || (o || (o = []),
                        o.push(u, n)),
                        n = l;
                else
                    u === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                    a = a ? a.__html : void 0,
                    l != null && a !== l && (o = o || []).push(u, l)) : u === "children" ? typeof l != "string" && typeof l != "number" || (o = o || []).push(u, "" + l) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (jo.hasOwnProperty(u) ? (l != null && u === "onScroll" && ae("scroll", e),
                    o || a === l || (o = [])) : (o = o || []).push(u, l))
        }
        n && (o = o || []).push("style", n);
        var u = o;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
Ov = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function ao(e, t) {
    if (!ce)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function _e(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags & 14680064,
            r |= i.flags & 14680064,
            i.return = e,
            i = i.sibling;
    else
        for (i = e.child; i !== null; )
            n |= i.lanes | i.childLanes,
            r |= i.subtreeFlags,
            r |= i.flags,
            i.return = e,
            i = i.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function aC(e, t, n) {
    var r = t.pendingProps;
    switch (zd(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return _e(t),
        null;
    case 1:
        return et(t.type) && Ca(),
        _e(t),
        null;
    case 3:
        return r = t.stateNode,
        Ii(),
        le(Je),
        le(Be),
        Yd(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (Ds(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        _t !== null && (Mc(_t),
        _t = null))),
        Cc(e, t),
        _e(t),
        null;
    case 5:
        Qd(t);
        var i = Cr(Wo.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            Dv(e, t, n, r, i),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(D(166));
                return _e(t),
                null
            }
            if (e = Cr(en.current),
            Ds(t)) {
                r = t.stateNode,
                n = t.type;
                var o = t.memoizedProps;
                switch (r[Xt] = t,
                r[$o] = o,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    ae("cancel", r),
                    ae("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    ae("load", r);
                    break;
                case "video":
                case "audio":
                    for (i = 0; i < go.length; i++)
                        ae(go[i], r);
                    break;
                case "source":
                    ae("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    ae("error", r),
                    ae("load", r);
                    break;
                case "details":
                    ae("toggle", r);
                    break;
                case "input":
                    Ph(r, o),
                    ae("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!o.multiple
                    },
                    ae("invalid", r);
                    break;
                case "textarea":
                    Ah(r, o),
                    ae("invalid", r)
                }
                qu(n, o),
                i = null;
                for (var s in o)
                    if (o.hasOwnProperty(s)) {
                        var a = o[s];
                        s === "children" ? typeof a == "string" ? r.textContent !== a && (o.suppressHydrationWarning !== !0 && js(r.textContent, a, e),
                        i = ["children", a]) : typeof a == "number" && r.textContent !== "" + a && (o.suppressHydrationWarning !== !0 && js(r.textContent, a, e),
                        i = ["children", "" + a]) : jo.hasOwnProperty(s) && a != null && s === "onScroll" && ae("scroll", r)
                    }
                switch (n) {
                case "input":
                    Ts(r),
                    kh(r, o, !0);
                    break;
                case "textarea":
                    Ts(r),
                    Nh(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof o.onClick == "function" && (r.onclick = ba)
                }
                r = i,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = i.nodeType === 9 ? i : i.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = ly(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[Xt] = t,
                e[$o] = r,
                jv(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = Xu(n, r),
                    n) {
                    case "dialog":
                        ae("cancel", e),
                        ae("close", e),
                        i = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        ae("load", e),
                        i = r;
                        break;
                    case "video":
                    case "audio":
                        for (i = 0; i < go.length; i++)
                            ae(go[i], e);
                        i = r;
                        break;
                    case "source":
                        ae("error", e),
                        i = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        ae("error", e),
                        ae("load", e),
                        i = r;
                        break;
                    case "details":
                        ae("toggle", e),
                        i = r;
                        break;
                    case "input":
                        Ph(e, r),
                        i = Hu(e, r),
                        ae("invalid", e);
                        break;
                    case "option":
                        i = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        i = me({}, r, {
                            value: void 0
                        }),
                        ae("invalid", e);
                        break;
                    case "textarea":
                        Ah(e, r),
                        i = Qu(e, r),
                        ae("invalid", e);
                        break;
                    default:
                        i = r
                    }
                    qu(n, i),
                    a = i;
                    for (o in a)
                        if (a.hasOwnProperty(o)) {
                            var l = a[o];
                            o === "style" ? dy(e, l) : o === "dangerouslySetInnerHTML" ? (l = l ? l.__html : void 0,
                            l != null && uy(e, l)) : o === "children" ? typeof l == "string" ? (n !== "textarea" || l !== "") && Do(e, l) : typeof l == "number" && Do(e, "" + l) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (jo.hasOwnProperty(o) ? l != null && o === "onScroll" && ae("scroll", e) : l != null && Ed(e, o, l, s))
                        }
                    switch (n) {
                    case "input":
                        Ts(e),
                        kh(e, r, !1);
                        break;
                    case "textarea":
                        Ts(e),
                        Nh(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + ir(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        o = r.value,
                        o != null ? pi(e, !!r.multiple, o, !1) : r.defaultValue != null && pi(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof i.onClick == "function" && (e.onclick = ba)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return _e(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            Ov(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(D(166));
            if (n = Cr(Wo.current),
            Cr(en.current),
            Ds(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[Xt] = t,
                (o = r.nodeValue !== n) && (e = at,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        js(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && js(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                o && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[Xt] = t,
                t.stateNode = r
        }
        return _e(t),
        null;
    case 13:
        if (le(fe),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (ce && st !== null && t.mode & 1 && !(t.flags & 128))
                Zy(),
                Oi(),
                t.flags |= 98560,
                o = !1;
            else if (o = Ds(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!o)
                        throw Error(D(318));
                    if (o = t.memoizedState,
                    o = o !== null ? o.dehydrated : null,
                    !o)
                        throw Error(D(317));
                    o[Xt] = t
                } else
                    Oi(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                _e(t),
                o = !1
            } else
                _t !== null && (Mc(_t),
                _t = null),
                o = !0;
            if (!o)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || fe.current & 1 ? Pe === 0 && (Pe = 3) : lf())),
        t.updateQueue !== null && (t.flags |= 4),
        _e(t),
        null);
    case 4:
        return Ii(),
        Cc(e, t),
        e === null && zo(t.stateNode.containerInfo),
        _e(t),
        null;
    case 10:
        return Wd(t.type._context),
        _e(t),
        null;
    case 17:
        return et(t.type) && Ca(),
        _e(t),
        null;
    case 19:
        if (le(fe),
        o = t.memoizedState,
        o === null)
            return _e(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = o.rendering,
        s === null)
            if (r)
                ao(o, !1);
            else {
                if (Pe !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = Ra(e),
                        s !== null) {
                            for (t.flags |= 128,
                            ao(o, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                o = n,
                                e = r,
                                o.flags &= 14680066,
                                s = o.alternate,
                                s === null ? (o.childLanes = 0,
                                o.lanes = e,
                                o.child = null,
                                o.subtreeFlags = 0,
                                o.memoizedProps = null,
                                o.memoizedState = null,
                                o.updateQueue = null,
                                o.dependencies = null,
                                o.stateNode = null) : (o.childLanes = s.childLanes,
                                o.lanes = s.lanes,
                                o.child = s.child,
                                o.subtreeFlags = 0,
                                o.deletions = null,
                                o.memoizedProps = s.memoizedProps,
                                o.memoizedState = s.memoizedState,
                                o.updateQueue = s.updateQueue,
                                o.type = s.type,
                                e = s.dependencies,
                                o.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return ie(fe, fe.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                o.tail !== null && xe() > Vi && (t.flags |= 128,
                r = !0,
                ao(o, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = Ra(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    ao(o, !0),
                    o.tail === null && o.tailMode === "hidden" && !s.alternate && !ce)
                        return _e(t),
                        null
                } else
                    2 * xe() - o.renderingStartTime > Vi && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    ao(o, !1),
                    t.lanes = 4194304);
            o.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = o.last,
            n !== null ? n.sibling = s : t.child = s,
            o.last = s)
        }
        return o.tail !== null ? (t = o.tail,
        o.rendering = t,
        o.tail = t.sibling,
        o.renderingStartTime = xe(),
        t.sibling = null,
        n = fe.current,
        ie(fe, r ? n & 1 | 2 : n & 1),
        t) : (_e(t),
        null);
    case 22:
    case 23:
        return af(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? it & 1073741824 && (_e(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : _e(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(D(156, t.tag))
}
function lC(e, t) {
    switch (zd(t),
    t.tag) {
    case 1:
        return et(t.type) && Ca(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return Ii(),
        le(Je),
        le(Be),
        Yd(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Qd(t),
        null;
    case 13:
        if (le(fe),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(D(340));
            Oi()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return le(fe),
        null;
    case 4:
        return Ii(),
        null;
    case 10:
        return Wd(t.type._context),
        null;
    case 22:
    case 23:
        return af(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var Is = !1
  , Fe = !1
  , uC = typeof WeakSet == "function" ? WeakSet : Set
  , _ = null;
function ai(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                ye(e, t, r)
            }
        else
            n.current = null
}
function Tc(e, t, n) {
    try {
        n()
    } catch (r) {
        ye(e, t, r)
    }
}
var vp = !1;
function cC(e, t) {
    if (ac = xa,
    e = Fy(),
    Vd(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var i = r.anchorOffset
                      , o = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        o.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , a = -1
                      , l = -1
                      , u = 0
                      , c = 0
                      , d = e
                      , f = null;
                    t: for (; ; ) {
                        for (var h; d !== n || i !== 0 && d.nodeType !== 3 || (a = s + i),
                        d !== o || r !== 0 && d.nodeType !== 3 || (l = s + r),
                        d.nodeType === 3 && (s += d.nodeValue.length),
                        (h = d.firstChild) !== null; )
                            f = d,
                            d = h;
                        for (; ; ) {
                            if (d === e)
                                break t;
                            if (f === n && ++u === i && (a = s),
                            f === o && ++c === r && (l = s),
                            (h = d.nextSibling) !== null)
                                break;
                            d = f,
                            f = d.parentNode
                        }
                        d = h
                    }
                    n = a === -1 || l === -1 ? null : {
                        start: a,
                        end: l
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (lc = {
        focusedElem: e,
        selectionRange: n
    },
    xa = !1,
    _ = t; _ !== null; )
        if (t = _,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            _ = e;
        else
            for (; _ !== null; ) {
                t = _;
                try {
                    var x = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (x !== null) {
                                var v = x.memoizedProps
                                  , w = x.memoizedState
                                  , m = t.stateNode
                                  , p = m.getSnapshotBeforeUpdate(t.elementType === t.type ? v : jt(t.type, v), w);
                                m.__reactInternalSnapshotBeforeUpdate = p
                            }
                            break;
                        case 3:
                            var y = t.stateNode.containerInfo;
                            y.nodeType === 1 ? y.textContent = "" : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(D(163))
                        }
                } catch (b) {
                    ye(t, t.return, b)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    _ = e;
                    break
                }
                _ = t.return
            }
    return x = vp,
    vp = !1,
    x
}
function To(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var i = r = r.next;
        do {
            if ((i.tag & e) === e) {
                var o = i.destroy;
                i.destroy = void 0,
                o !== void 0 && Tc(t, n, o)
            }
            i = i.next
        } while (i !== r)
    }
}
function cl(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Ec(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Lv(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Lv(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[Xt],
    delete t[$o],
    delete t[dc],
    delete t[Kb],
    delete t[Gb])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Iv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function xp(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || Iv(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Pc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = ba));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Pc(e, t, n),
        e = e.sibling; e !== null; )
            Pc(e, t, n),
            e = e.sibling
}
function kc(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (kc(e, t, n),
        e = e.sibling; e !== null; )
            kc(e, t, n),
            e = e.sibling
}
var Re = null
  , It = !1;
function Rn(e, t, n) {
    for (n = n.child; n !== null; )
        _v(e, t, n),
        n = n.sibling
}
function _v(e, t, n) {
    if (Jt && typeof Jt.onCommitFiberUnmount == "function")
        try {
            Jt.onCommitFiberUnmount(nl, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Fe || ai(n, t);
    case 6:
        var r = Re
          , i = It;
        Re = null,
        Rn(e, t, n),
        Re = r,
        It = i,
        Re !== null && (It ? (e = Re,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Re.removeChild(n.stateNode));
        break;
    case 18:
        Re !== null && (It ? (e = Re,
        n = n.stateNode,
        e.nodeType === 8 ? ou(e.parentNode, n) : e.nodeType === 1 && ou(e, n),
        _o(e)) : ou(Re, n.stateNode));
        break;
    case 4:
        r = Re,
        i = It,
        Re = n.stateNode.containerInfo,
        It = !0,
        Rn(e, t, n),
        Re = r,
        It = i;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Fe && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            i = r = r.next;
            do {
                var o = i
                  , s = o.destroy;
                o = o.tag,
                s !== void 0 && (o & 2 || o & 4) && Tc(n, t, s),
                i = i.next
            } while (i !== r)
        }
        Rn(e, t, n);
        break;
    case 1:
        if (!Fe && (ai(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (a) {
                ye(n, t, a)
            }
        Rn(e, t, n);
        break;
    case 21:
        Rn(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Fe = (r = Fe) || n.memoizedState !== null,
        Rn(e, t, n),
        Fe = r) : Rn(e, t, n);
        break;
    default:
        Rn(e, t, n)
    }
}
function wp(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new uC),
        t.forEach(function(r) {
            var i = xC.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(i, i))
        })
    }
}
function At(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var i = n[r];
            try {
                var o = e
                  , s = t
                  , a = s;
                e: for (; a !== null; ) {
                    switch (a.tag) {
                    case 5:
                        Re = a.stateNode,
                        It = !1;
                        break e;
                    case 3:
                        Re = a.stateNode.containerInfo,
                        It = !0;
                        break e;
                    case 4:
                        Re = a.stateNode.containerInfo,
                        It = !0;
                        break e
                    }
                    a = a.return
                }
                if (Re === null)
                    throw Error(D(160));
                _v(o, s, i),
                Re = null,
                It = !1;
                var l = i.alternate;
                l !== null && (l.return = null),
                i.return = null
            } catch (u) {
                ye(i, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            Vv(t, e),
            t = t.sibling
}
function Vv(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (At(t, e),
        Ht(e),
        r & 4) {
            try {
                To(3, e, e.return),
                cl(3, e)
            } catch (v) {
                ye(e, e.return, v)
            }
            try {
                To(5, e, e.return)
            } catch (v) {
                ye(e, e.return, v)
            }
        }
        break;
    case 1:
        At(t, e),
        Ht(e),
        r & 512 && n !== null && ai(n, n.return);
        break;
    case 5:
        if (At(t, e),
        Ht(e),
        r & 512 && n !== null && ai(n, n.return),
        e.flags & 32) {
            var i = e.stateNode;
            try {
                Do(i, "")
            } catch (v) {
                ye(e, e.return, v)
            }
        }
        if (r & 4 && (i = e.stateNode,
        i != null)) {
            var o = e.memoizedProps
              , s = n !== null ? n.memoizedProps : o
              , a = e.type
              , l = e.updateQueue;
            if (e.updateQueue = null,
            l !== null)
                try {
                    a === "input" && o.type === "radio" && o.name != null && sy(i, o),
                    Xu(a, s);
                    var u = Xu(a, o);
                    for (s = 0; s < l.length; s += 2) {
                        var c = l[s]
                          , d = l[s + 1];
                        c === "style" ? dy(i, d) : c === "dangerouslySetInnerHTML" ? uy(i, d) : c === "children" ? Do(i, d) : Ed(i, c, d, u)
                    }
                    switch (a) {
                    case "input":
                        Ku(i, o);
                        break;
                    case "textarea":
                        ay(i, o);
                        break;
                    case "select":
                        var f = i._wrapperState.wasMultiple;
                        i._wrapperState.wasMultiple = !!o.multiple;
                        var h = o.value;
                        h != null ? pi(i, !!o.multiple, h, !1) : f !== !!o.multiple && (o.defaultValue != null ? pi(i, !!o.multiple, o.defaultValue, !0) : pi(i, !!o.multiple, o.multiple ? [] : "", !1))
                    }
                    i[$o] = o
                } catch (v) {
                    ye(e, e.return, v)
                }
        }
        break;
    case 6:
        if (At(t, e),
        Ht(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(D(162));
            i = e.stateNode,
            o = e.memoizedProps;
            try {
                i.nodeValue = o
            } catch (v) {
                ye(e, e.return, v)
            }
        }
        break;
    case 3:
        if (At(t, e),
        Ht(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                _o(t.containerInfo)
            } catch (v) {
                ye(e, e.return, v)
            }
        break;
    case 4:
        At(t, e),
        Ht(e);
        break;
    case 13:
        At(t, e),
        Ht(e),
        i = e.child,
        i.flags & 8192 && (o = i.memoizedState !== null,
        i.stateNode.isHidden = o,
        !o || i.alternate !== null && i.alternate.memoizedState !== null || (of = xe())),
        r & 4 && wp(e);
        break;
    case 22:
        if (c = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Fe = (u = Fe) || c,
        At(t, e),
        Fe = u) : At(t, e),
        Ht(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !c && e.mode & 1)
                for (_ = e,
                c = e.child; c !== null; ) {
                    for (d = _ = c; _ !== null; ) {
                        switch (f = _,
                        h = f.child,
                        f.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            To(4, f, f.return);
                            break;
                        case 1:
                            ai(f, f.return);
                            var x = f.stateNode;
                            if (typeof x.componentWillUnmount == "function") {
                                r = f,
                                n = f.return;
                                try {
                                    t = r,
                                    x.props = t.memoizedProps,
                                    x.state = t.memoizedState,
                                    x.componentWillUnmount()
                                } catch (v) {
                                    ye(r, n, v)
                                }
                            }
                            break;
                        case 5:
                            ai(f, f.return);
                            break;
                        case 22:
                            if (f.memoizedState !== null) {
                                bp(d);
                                continue
                            }
                        }
                        h !== null ? (h.return = f,
                        _ = h) : bp(d)
                    }
                    c = c.sibling
                }
            e: for (c = null,
            d = e; ; ) {
                if (d.tag === 5) {
                    if (c === null) {
                        c = d;
                        try {
                            i = d.stateNode,
                            u ? (o = i.style,
                            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (a = d.stateNode,
                            l = d.memoizedProps.style,
                            s = l != null && l.hasOwnProperty("display") ? l.display : null,
                            a.style.display = cy("display", s))
                        } catch (v) {
                            ye(e, e.return, v)
                        }
                    }
                } else if (d.tag === 6) {
                    if (c === null)
                        try {
                            d.stateNode.nodeValue = u ? "" : d.memoizedProps
                        } catch (v) {
                            ye(e, e.return, v)
                        }
                } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
                    d.child.return = d,
                    d = d.child;
                    continue
                }
                if (d === e)
                    break e;
                for (; d.sibling === null; ) {
                    if (d.return === null || d.return === e)
                        break e;
                    c === d && (c = null),
                    d = d.return
                }
                c === d && (c = null),
                d.sibling.return = d.return,
                d = d.sibling
            }
        }
        break;
    case 19:
        At(t, e),
        Ht(e),
        r & 4 && wp(e);
        break;
    case 21:
        break;
    default:
        At(t, e),
        Ht(e)
    }
}
function Ht(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (Iv(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(D(160))
            }
            switch (r.tag) {
            case 5:
                var i = r.stateNode;
                r.flags & 32 && (Do(i, ""),
                r.flags &= -33);
                var o = xp(e);
                kc(e, o, i);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , a = xp(e);
                Pc(e, a, s);
                break;
            default:
                throw Error(D(161))
            }
        } catch (l) {
            ye(e, e.return, l)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function dC(e, t, n) {
    _ = e,
    Fv(e)
}
function Fv(e, t, n) {
    for (var r = (e.mode & 1) !== 0; _ !== null; ) {
        var i = _
          , o = i.child;
        if (i.tag === 22 && r) {
            var s = i.memoizedState !== null || Is;
            if (!s) {
                var a = i.alternate
                  , l = a !== null && a.memoizedState !== null || Fe;
                a = Is;
                var u = Fe;
                if (Is = s,
                (Fe = l) && !u)
                    for (_ = i; _ !== null; )
                        s = _,
                        l = s.child,
                        s.tag === 22 && s.memoizedState !== null ? Cp(i) : l !== null ? (l.return = s,
                        _ = l) : Cp(i);
                for (; o !== null; )
                    _ = o,
                    Fv(o),
                    o = o.sibling;
                _ = i,
                Is = a,
                Fe = u
            }
            Sp(e)
        } else
            i.subtreeFlags & 8772 && o !== null ? (o.return = i,
            _ = o) : Sp(e)
    }
}
function Sp(e) {
    for (; _ !== null; ) {
        var t = _;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Fe || cl(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Fe)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var i = t.elementType === t.type ? n.memoizedProps : jt(t.type, n.memoizedProps);
                                r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var o = t.updateQueue;
                        o !== null && op(t, o, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            op(t, s, n)
                        }
                        break;
                    case 5:
                        var a = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = a;
                            var l = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l.autoFocus && n.focus();
                                break;
                            case "img":
                                l.src && (n.src = l.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var c = u.memoizedState;
                                if (c !== null) {
                                    var d = c.dehydrated;
                                    d !== null && _o(d)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(D(163))
                    }
                Fe || t.flags & 512 && Ec(t)
            } catch (f) {
                ye(t, t.return, f)
            }
        }
        if (t === e) {
            _ = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            _ = n;
            break
        }
        _ = t.return
    }
}
function bp(e) {
    for (; _ !== null; ) {
        var t = _;
        if (t === e) {
            _ = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            _ = n;
            break
        }
        _ = t.return
    }
}
function Cp(e) {
    for (; _ !== null; ) {
        var t = _;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    cl(4, t)
                } catch (l) {
                    ye(t, n, l)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var i = t.return;
                    try {
                        r.componentDidMount()
                    } catch (l) {
                        ye(t, i, l)
                    }
                }
                var o = t.return;
                try {
                    Ec(t)
                } catch (l) {
                    ye(t, o, l)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    Ec(t)
                } catch (l) {
                    ye(t, s, l)
                }
            }
        } catch (l) {
            ye(t, t.return, l)
        }
        if (t === e) {
            _ = null;
            break
        }
        var a = t.sibling;
        if (a !== null) {
            a.return = t.return,
            _ = a;
            break
        }
        _ = t.return
    }
}
var fC = Math.ceil
  , Da = Cn.ReactCurrentDispatcher
  , nf = Cn.ReactCurrentOwner
  , wt = Cn.ReactCurrentBatchConfig
  , Z = 0
  , Ne = null
  , Ce = null
  , je = 0
  , it = 0
  , li = dr(0)
  , Pe = 0
  , Qo = null
  , Vr = 0
  , dl = 0
  , rf = 0
  , Eo = null
  , Xe = null
  , of = 0
  , Vi = 1 / 0
  , cn = null
  , Oa = !1
  , Ac = null
  , er = null
  , _s = !1
  , Kn = null
  , La = 0
  , Po = 0
  , Nc = null
  , na = -1
  , ra = 0;
function Ge() {
    return Z & 6 ? xe() : na !== -1 ? na : na = xe()
}
function tr(e) {
    return e.mode & 1 ? Z & 2 && je !== 0 ? je & -je : Yb.transition !== null ? (ra === 0 && (ra = Cy()),
    ra) : (e = te,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : Ry(e.type)),
    e) : 1
}
function Ft(e, t, n, r) {
    if (50 < Po)
        throw Po = 0,
        Nc = null,
        Error(D(185));
    as(e, n, r),
    (!(Z & 2) || e !== Ne) && (e === Ne && (!(Z & 2) && (dl |= n),
    Pe === 4 && Fn(e, je)),
    tt(e, r),
    n === 1 && Z === 0 && !(t.mode & 1) && (Vi = xe() + 500,
    al && fr()))
}
function tt(e, t) {
    var n = e.callbackNode;
    YS(e, t);
    var r = va(e, e === Ne ? je : 0);
    if (r === 0)
        n !== null && jh(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && jh(n),
        t === 1)
            e.tag === 0 ? Qb(Tp.bind(null, e)) : Yy(Tp.bind(null, e)),
            Wb(function() {
                !(Z & 6) && fr()
            }),
            n = null;
        else {
            switch (Ty(r)) {
            case 1:
                n = Rd;
                break;
            case 4:
                n = Sy;
                break;
            case 16:
                n = ya;
                break;
            case 536870912:
                n = by;
                break;
            default:
                n = ya
            }
            n = Gv(n, zv.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function zv(e, t) {
    if (na = -1,
    ra = 0,
    Z & 6)
        throw Error(D(327));
    var n = e.callbackNode;
    if (xi() && e.callbackNode !== n)
        return null;
    var r = va(e, e === Ne ? je : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Ia(e, r);
    else {
        t = r;
        var i = Z;
        Z |= 2;
        var o = $v();
        (Ne !== e || je !== t) && (cn = null,
        Vi = xe() + 500,
        jr(e, t));
        do
            try {
                mC();
                break
            } catch (a) {
                Bv(e, a)
            }
        while (!0);
        Ud(),
        Da.current = o,
        Z = i,
        Ce !== null ? t = 0 : (Ne = null,
        je = 0,
        t = Pe)
    }
    if (t !== 0) {
        if (t === 2 && (i = nc(e),
        i !== 0 && (r = i,
        t = Rc(e, i))),
        t === 1)
            throw n = Qo,
            jr(e, 0),
            Fn(e, r),
            tt(e, xe()),
            n;
        if (t === 6)
            Fn(e, r);
        else {
            if (i = e.current.alternate,
            !(r & 30) && !hC(i) && (t = Ia(e, r),
            t === 2 && (o = nc(e),
            o !== 0 && (r = o,
            t = Rc(e, o))),
            t === 1))
                throw n = Qo,
                jr(e, 0),
                Fn(e, r),
                tt(e, xe()),
                n;
            switch (e.finishedWork = i,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(D(345));
            case 2:
                xr(e, Xe, cn);
                break;
            case 3:
                if (Fn(e, r),
                (r & 130023424) === r && (t = of + 500 - xe(),
                10 < t)) {
                    if (va(e, 0) !== 0)
                        break;
                    if (i = e.suspendedLanes,
                    (i & r) !== r) {
                        Ge(),
                        e.pingedLanes |= e.suspendedLanes & i;
                        break
                    }
                    e.timeoutHandle = cc(xr.bind(null, e, Xe, cn), t);
                    break
                }
                xr(e, Xe, cn);
                break;
            case 4:
                if (Fn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                i = -1; 0 < r; ) {
                    var s = 31 - Vt(r);
                    o = 1 << s,
                    s = t[s],
                    s > i && (i = s),
                    r &= ~o
                }
                if (r = i,
                r = xe() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * fC(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = cc(xr.bind(null, e, Xe, cn), r);
                    break
                }
                xr(e, Xe, cn);
                break;
            case 5:
                xr(e, Xe, cn);
                break;
            default:
                throw Error(D(329))
            }
        }
    }
    return tt(e, xe()),
    e.callbackNode === n ? zv.bind(null, e) : null
}
function Rc(e, t) {
    var n = Eo;
    return e.current.memoizedState.isDehydrated && (jr(e, t).flags |= 256),
    e = Ia(e, t),
    e !== 2 && (t = Xe,
    Xe = n,
    t !== null && Mc(t)),
    e
}
function Mc(e) {
    Xe === null ? Xe = e : Xe.push.apply(Xe, e)
}
function hC(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var i = n[r]
                      , o = i.getSnapshot;
                    i = i.value;
                    try {
                        if (!Bt(o(), i))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function Fn(e, t) {
    for (t &= ~rf,
    t &= ~dl,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - Vt(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Tp(e) {
    if (Z & 6)
        throw Error(D(327));
    xi();
    var t = va(e, 0);
    if (!(t & 1))
        return tt(e, xe()),
        null;
    var n = Ia(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = nc(e);
        r !== 0 && (t = r,
        n = Rc(e, r))
    }
    if (n === 1)
        throw n = Qo,
        jr(e, 0),
        Fn(e, t),
        tt(e, xe()),
        n;
    if (n === 6)
        throw Error(D(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    xr(e, Xe, cn),
    tt(e, xe()),
    null
}
function sf(e, t) {
    var n = Z;
    Z |= 1;
    try {
        return e(t)
    } finally {
        Z = n,
        Z === 0 && (Vi = xe() + 500,
        al && fr())
    }
}
function Fr(e) {
    Kn !== null && Kn.tag === 0 && !(Z & 6) && xi();
    var t = Z;
    Z |= 1;
    var n = wt.transition
      , r = te;
    try {
        if (wt.transition = null,
        te = 1,
        e)
            return e()
    } finally {
        te = r,
        wt.transition = n,
        Z = t,
        !(Z & 6) && fr()
    }
}
function af() {
    it = li.current,
    le(li)
}
function jr(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    Ub(n)),
    Ce !== null)
        for (n = Ce.return; n !== null; ) {
            var r = n;
            switch (zd(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && Ca();
                break;
            case 3:
                Ii(),
                le(Je),
                le(Be),
                Yd();
                break;
            case 5:
                Qd(r);
                break;
            case 4:
                Ii();
                break;
            case 13:
                le(fe);
                break;
            case 19:
                le(fe);
                break;
            case 10:
                Wd(r.type._context);
                break;
            case 22:
            case 23:
                af()
            }
            n = n.return
        }
    if (Ne = e,
    Ce = e = nr(e.current, null),
    je = it = t,
    Pe = 0,
    Qo = null,
    rf = dl = Vr = 0,
    Xe = Eo = null,
    br !== null) {
        for (t = 0; t < br.length; t++)
            if (n = br[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var i = r.next
                  , o = n.pending;
                if (o !== null) {
                    var s = o.next;
                    o.next = i,
                    r.next = s
                }
                n.pending = r
            }
        br = null
    }
    return e
}
function Bv(e, t) {
    do {
        var n = Ce;
        try {
            if (Ud(),
            Js.current = ja,
            Ma) {
                for (var r = pe.memoizedState; r !== null; ) {
                    var i = r.queue;
                    i !== null && (i.pending = null),
                    r = r.next
                }
                Ma = !1
            }
            if (_r = 0,
            Ae = Ee = pe = null,
            Co = !1,
            Ho = 0,
            nf.current = null,
            n === null || n.return === null) {
                Pe = 1,
                Qo = t,
                Ce = null;
                break
            }
            e: {
                var o = e
                  , s = n.return
                  , a = n
                  , l = t;
                if (t = je,
                a.flags |= 32768,
                l !== null && typeof l == "object" && typeof l.then == "function") {
                    var u = l
                      , c = a
                      , d = c.tag;
                    if (!(c.mode & 1) && (d === 0 || d === 11 || d === 15)) {
                        var f = c.alternate;
                        f ? (c.updateQueue = f.updateQueue,
                        c.memoizedState = f.memoizedState,
                        c.lanes = f.lanes) : (c.updateQueue = null,
                        c.memoizedState = null)
                    }
                    var h = dp(s);
                    if (h !== null) {
                        h.flags &= -257,
                        fp(h, s, a, o, t),
                        h.mode & 1 && cp(o, u, t),
                        t = h,
                        l = u;
                        var x = t.updateQueue;
                        if (x === null) {
                            var v = new Set;
                            v.add(l),
                            t.updateQueue = v
                        } else
                            x.add(l);
                        break e
                    } else {
                        if (!(t & 1)) {
                            cp(o, u, t),
                            lf();
                            break e
                        }
                        l = Error(D(426))
                    }
                } else if (ce && a.mode & 1) {
                    var w = dp(s);
                    if (w !== null) {
                        !(w.flags & 65536) && (w.flags |= 256),
                        fp(w, s, a, o, t),
                        Bd(_i(l, a));
                        break e
                    }
                }
                o = l = _i(l, a),
                Pe !== 4 && (Pe = 2),
                Eo === null ? Eo = [o] : Eo.push(o),
                o = s;
                do {
                    switch (o.tag) {
                    case 3:
                        o.flags |= 65536,
                        t &= -t,
                        o.lanes |= t;
                        var m = Tv(o, l, t);
                        ip(o, m);
                        break e;
                    case 1:
                        a = l;
                        var p = o.type
                          , y = o.stateNode;
                        if (!(o.flags & 128) && (typeof p.getDerivedStateFromError == "function" || y !== null && typeof y.componentDidCatch == "function" && (er === null || !er.has(y)))) {
                            o.flags |= 65536,
                            t &= -t,
                            o.lanes |= t;
                            var b = Ev(o, a, t);
                            ip(o, b);
                            break e
                        }
                    }
                    o = o.return
                } while (o !== null)
            }
            Wv(n)
        } catch (C) {
            t = C,
            Ce === n && n !== null && (Ce = n = n.return);
            continue
        }
        break
    } while (!0)
}
function $v() {
    var e = Da.current;
    return Da.current = ja,
    e === null ? ja : e
}
function lf() {
    (Pe === 0 || Pe === 3 || Pe === 2) && (Pe = 4),
    Ne === null || !(Vr & 268435455) && !(dl & 268435455) || Fn(Ne, je)
}
function Ia(e, t) {
    var n = Z;
    Z |= 2;
    var r = $v();
    (Ne !== e || je !== t) && (cn = null,
    jr(e, t));
    do
        try {
            pC();
            break
        } catch (i) {
            Bv(e, i)
        }
    while (!0);
    if (Ud(),
    Z = n,
    Da.current = r,
    Ce !== null)
        throw Error(D(261));
    return Ne = null,
    je = 0,
    Pe
}
function pC() {
    for (; Ce !== null; )
        Uv(Ce)
}
function mC() {
    for (; Ce !== null && !zS(); )
        Uv(Ce)
}
function Uv(e) {
    var t = Kv(e.alternate, e, it);
    e.memoizedProps = e.pendingProps,
    t === null ? Wv(e) : Ce = t,
    nf.current = null
}
function Wv(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = lC(n, t),
            n !== null) {
                n.flags &= 32767,
                Ce = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                Pe = 6,
                Ce = null;
                return
            }
        } else if (n = aC(n, t, it),
        n !== null) {
            Ce = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            Ce = t;
            return
        }
        Ce = t = e
    } while (t !== null);
    Pe === 0 && (Pe = 5)
}
function xr(e, t, n) {
    var r = te
      , i = wt.transition;
    try {
        wt.transition = null,
        te = 1,
        gC(e, t, n, r)
    } finally {
        wt.transition = i,
        te = r
    }
    return null
}
function gC(e, t, n, r) {
    do
        xi();
    while (Kn !== null);
    if (Z & 6)
        throw Error(D(327));
    n = e.finishedWork;
    var i = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(D(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (qS(e, o),
    e === Ne && (Ce = Ne = null,
    je = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || _s || (_s = !0,
    Gv(ya, function() {
        return xi(),
        null
    })),
    o = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || o) {
        o = wt.transition,
        wt.transition = null;
        var s = te;
        te = 1;
        var a = Z;
        Z |= 4,
        nf.current = null,
        cC(e, n),
        Vv(n, e),
        Ib(lc),
        xa = !!ac,
        lc = ac = null,
        e.current = n,
        dC(n),
        BS(),
        Z = a,
        te = s,
        wt.transition = o
    } else
        e.current = n;
    if (_s && (_s = !1,
    Kn = e,
    La = i),
    o = e.pendingLanes,
    o === 0 && (er = null),
    WS(n.stateNode),
    tt(e, xe()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            i = t[n],
            r(i.value, {
                componentStack: i.stack,
                digest: i.digest
            });
    if (Oa)
        throw Oa = !1,
        e = Ac,
        Ac = null,
        e;
    return La & 1 && e.tag !== 0 && xi(),
    o = e.pendingLanes,
    o & 1 ? e === Nc ? Po++ : (Po = 0,
    Nc = e) : Po = 0,
    fr(),
    null
}
function xi() {
    if (Kn !== null) {
        var e = Ty(La)
          , t = wt.transition
          , n = te;
        try {
            if (wt.transition = null,
            te = 16 > e ? 16 : e,
            Kn === null)
                var r = !1;
            else {
                if (e = Kn,
                Kn = null,
                La = 0,
                Z & 6)
                    throw Error(D(331));
                var i = Z;
                for (Z |= 4,
                _ = e.current; _ !== null; ) {
                    var o = _
                      , s = o.child;
                    if (_.flags & 16) {
                        var a = o.deletions;
                        if (a !== null) {
                            for (var l = 0; l < a.length; l++) {
                                var u = a[l];
                                for (_ = u; _ !== null; ) {
                                    var c = _;
                                    switch (c.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        To(8, c, o)
                                    }
                                    var d = c.child;
                                    if (d !== null)
                                        d.return = c,
                                        _ = d;
                                    else
                                        for (; _ !== null; ) {
                                            c = _;
                                            var f = c.sibling
                                              , h = c.return;
                                            if (Lv(c),
                                            c === u) {
                                                _ = null;
                                                break
                                            }
                                            if (f !== null) {
                                                f.return = h,
                                                _ = f;
                                                break
                                            }
                                            _ = h
                                        }
                                }
                            }
                            var x = o.alternate;
                            if (x !== null) {
                                var v = x.child;
                                if (v !== null) {
                                    x.child = null;
                                    do {
                                        var w = v.sibling;
                                        v.sibling = null,
                                        v = w
                                    } while (v !== null)
                                }
                            }
                            _ = o
                        }
                    }
                    if (o.subtreeFlags & 2064 && s !== null)
                        s.return = o,
                        _ = s;
                    else
                        e: for (; _ !== null; ) {
                            if (o = _,
                            o.flags & 2048)
                                switch (o.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    To(9, o, o.return)
                                }
                            var m = o.sibling;
                            if (m !== null) {
                                m.return = o.return,
                                _ = m;
                                break e
                            }
                            _ = o.return
                        }
                }
                var p = e.current;
                for (_ = p; _ !== null; ) {
                    s = _;
                    var y = s.child;
                    if (s.subtreeFlags & 2064 && y !== null)
                        y.return = s,
                        _ = y;
                    else
                        e: for (s = p; _ !== null; ) {
                            if (a = _,
                            a.flags & 2048)
                                try {
                                    switch (a.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        cl(9, a)
                                    }
                                } catch (C) {
                                    ye(a, a.return, C)
                                }
                            if (a === s) {
                                _ = null;
                                break e
                            }
                            var b = a.sibling;
                            if (b !== null) {
                                b.return = a.return,
                                _ = b;
                                break e
                            }
                            _ = a.return
                        }
                }
                if (Z = i,
                fr(),
                Jt && typeof Jt.onPostCommitFiberRoot == "function")
                    try {
                        Jt.onPostCommitFiberRoot(nl, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            te = n,
            wt.transition = t
        }
    }
    return !1
}
function Ep(e, t, n) {
    t = _i(n, t),
    t = Tv(e, t, 1),
    e = Jn(e, t, 1),
    t = Ge(),
    e !== null && (as(e, 1, t),
    tt(e, t))
}
function ye(e, t, n) {
    if (e.tag === 3)
        Ep(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Ep(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (er === null || !er.has(r))) {
                    e = _i(n, e),
                    e = Ev(t, e, 1),
                    t = Jn(t, e, 1),
                    e = Ge(),
                    t !== null && (as(t, 1, e),
                    tt(t, e));
                    break
                }
            }
            t = t.return
        }
}
function yC(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Ge(),
    e.pingedLanes |= e.suspendedLanes & n,
    Ne === e && (je & n) === n && (Pe === 4 || Pe === 3 && (je & 130023424) === je && 500 > xe() - of ? jr(e, 0) : rf |= n),
    tt(e, t)
}
function Hv(e, t) {
    t === 0 && (e.mode & 1 ? (t = ks,
    ks <<= 1,
    !(ks & 130023424) && (ks = 4194304)) : t = 1);
    var n = Ge();
    e = vn(e, t),
    e !== null && (as(e, t, n),
    tt(e, n))
}
function vC(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    Hv(e, n)
}
function xC(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , i = e.memoizedState;
        i !== null && (n = i.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(D(314))
    }
    r !== null && r.delete(t),
    Hv(e, n)
}
var Kv;
Kv = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Je.current)
            Ze = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Ze = !1,
                sC(e, t, n);
            Ze = !!(e.flags & 131072)
        }
    else
        Ze = !1,
        ce && t.flags & 1048576 && qy(t, Pa, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        ta(e, t),
        e = t.pendingProps;
        var i = Di(t, Be.current);
        vi(t, n),
        i = Xd(null, t, r, e, i, n);
        var o = Zd();
        return t.flags |= 1,
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        et(r) ? (o = !0,
        Ta(t)) : o = !1,
        t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null,
        Kd(t),
        i.updater = ul,
        t.stateNode = i,
        i._reactInternals = t,
        yc(t, r, e, n),
        t = wc(null, t, r, !0, o, n)) : (t.tag = 0,
        ce && o && Fd(t),
        Ue(null, t, i, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (ta(e, t),
            e = t.pendingProps,
            i = r._init,
            r = i(r._payload),
            t.type = r,
            i = t.tag = SC(r),
            e = jt(r, e),
            i) {
            case 0:
                t = xc(null, t, r, e, n);
                break e;
            case 1:
                t = mp(null, t, r, e, n);
                break e;
            case 11:
                t = hp(null, t, r, e, n);
                break e;
            case 14:
                t = pp(null, t, r, jt(r.type, e), n);
                break e
            }
            throw Error(D(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : jt(r, i),
        xc(e, t, r, i, n);
    case 1:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : jt(r, i),
        mp(e, t, r, i, n);
    case 3:
        e: {
            if (Nv(t),
            e === null)
                throw Error(D(387));
            r = t.pendingProps,
            o = t.memoizedState,
            i = o.element,
            nv(e, t),
            Na(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            o.isDehydrated)
                if (o = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = o,
                t.memoizedState = o,
                t.flags & 256) {
                    i = _i(Error(D(423)), t),
                    t = gp(e, t, r, n, i);
                    break e
                } else if (r !== i) {
                    i = _i(Error(D(424)), t),
                    t = gp(e, t, r, n, i);
                    break e
                } else
                    for (st = Zn(t.stateNode.containerInfo.firstChild),
                    at = t,
                    ce = !0,
                    _t = null,
                    n = ev(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Oi(),
                r === i) {
                    t = xn(e, t, n);
                    break e
                }
                Ue(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return rv(t),
        e === null && pc(t),
        r = t.type,
        i = t.pendingProps,
        o = e !== null ? e.memoizedProps : null,
        s = i.children,
        uc(r, i) ? s = null : o !== null && uc(r, o) && (t.flags |= 32),
        Av(e, t),
        Ue(e, t, s, n),
        t.child;
    case 6:
        return e === null && pc(t),
        null;
    case 13:
        return Rv(e, t, n);
    case 4:
        return Gd(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Li(t, null, r, n) : Ue(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : jt(r, i),
        hp(e, t, r, i, n);
    case 7:
        return Ue(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return Ue(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return Ue(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            i = t.pendingProps,
            o = t.memoizedProps,
            s = i.value,
            ie(ka, r._currentValue),
            r._currentValue = s,
            o !== null)
                if (Bt(o.value, s)) {
                    if (o.children === i.children && !Je.current) {
                        t = xn(e, t, n);
                        break e
                    }
                } else
                    for (o = t.child,
                    o !== null && (o.return = t); o !== null; ) {
                        var a = o.dependencies;
                        if (a !== null) {
                            s = o.child;
                            for (var l = a.firstContext; l !== null; ) {
                                if (l.context === r) {
                                    if (o.tag === 1) {
                                        l = mn(-1, n & -n),
                                        l.tag = 2;
                                        var u = o.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var c = u.pending;
                                            c === null ? l.next = l : (l.next = c.next,
                                            c.next = l),
                                            u.pending = l
                                        }
                                    }
                                    o.lanes |= n,
                                    l = o.alternate,
                                    l !== null && (l.lanes |= n),
                                    mc(o.return, n, t),
                                    a.lanes |= n;
                                    break
                                }
                                l = l.next
                            }
                        } else if (o.tag === 10)
                            s = o.type === t.type ? null : o.child;
                        else if (o.tag === 18) {
                            if (s = o.return,
                            s === null)
                                throw Error(D(341));
                            s.lanes |= n,
                            a = s.alternate,
                            a !== null && (a.lanes |= n),
                            mc(s, n, t),
                            s = o.sibling
                        } else
                            s = o.child;
                        if (s !== null)
                            s.return = o;
                        else
                            for (s = o; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (o = s.sibling,
                                o !== null) {
                                    o.return = s.return,
                                    s = o;
                                    break
                                }
                                s = s.return
                            }
                        o = s
                    }
            Ue(e, t, i.children, n),
            t = t.child
        }
        return t;
    case 9:
        return i = t.type,
        r = t.pendingProps.children,
        vi(t, n),
        i = Ct(i),
        r = r(i),
        t.flags |= 1,
        Ue(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        i = jt(r, t.pendingProps),
        i = jt(r.type, i),
        pp(e, t, r, i, n);
    case 15:
        return Pv(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        i = t.pendingProps,
        i = t.elementType === r ? i : jt(r, i),
        ta(e, t),
        t.tag = 1,
        et(r) ? (e = !0,
        Ta(t)) : e = !1,
        vi(t, n),
        Cv(t, r, i),
        yc(t, r, i, n),
        wc(null, t, r, !0, e, n);
    case 19:
        return Mv(e, t, n);
    case 22:
        return kv(e, t, n)
    }
    throw Error(D(156, t.tag))
}
;
function Gv(e, t) {
    return wy(e, t)
}
function wC(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function vt(e, t, n, r) {
    return new wC(e,t,n,r)
}
function uf(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function SC(e) {
    if (typeof e == "function")
        return uf(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === kd)
            return 11;
        if (e === Ad)
            return 14
    }
    return 2
}
function nr(e, t) {
    var n = e.alternate;
    return n === null ? (n = vt(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function ia(e, t, n, r, i, o) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        uf(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case Zr:
            return Dr(n.children, i, o, t);
        case Pd:
            s = 8,
            i |= 8;
            break;
        case Bu:
            return e = vt(12, n, t, i | 2),
            e.elementType = Bu,
            e.lanes = o,
            e;
        case $u:
            return e = vt(13, n, t, i),
            e.elementType = $u,
            e.lanes = o,
            e;
        case Uu:
            return e = vt(19, n, t, i),
            e.elementType = Uu,
            e.lanes = o,
            e;
        case ry:
            return fl(n, i, o, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case ty:
                    s = 10;
                    break e;
                case ny:
                    s = 9;
                    break e;
                case kd:
                    s = 11;
                    break e;
                case Ad:
                    s = 14;
                    break e;
                case In:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(D(130, e == null ? e : typeof e, ""))
        }
    return t = vt(s, n, t, i),
    t.elementType = e,
    t.type = r,
    t.lanes = o,
    t
}
function Dr(e, t, n, r) {
    return e = vt(7, e, r, t),
    e.lanes = n,
    e
}
function fl(e, t, n, r) {
    return e = vt(22, e, r, t),
    e.elementType = ry,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function hu(e, t, n) {
    return e = vt(6, e, null, t),
    e.lanes = n,
    e
}
function pu(e, t, n) {
    return t = vt(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function bC(e, t, n, r, i) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Ql(0),
    this.expirationTimes = Ql(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Ql(0),
    this.identifierPrefix = r,
    this.onRecoverableError = i,
    this.mutableSourceEagerHydrationData = null
}
function cf(e, t, n, r, i, o, s, a, l) {
    return e = new bC(e,t,n,a,l),
    t === 1 ? (t = 1,
    o === !0 && (t |= 8)) : t = 0,
    o = vt(3, null, null, t),
    e.current = o,
    o.stateNode = e,
    o.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Kd(o),
    e
}
function CC(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: Xr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function Qv(e) {
    if (!e)
        return or;
    e = e._reactInternals;
    e: {
        if ($r(e) !== e || e.tag !== 1)
            throw Error(D(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (et(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(D(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (et(n))
            return Qy(e, n, t)
    }
    return t
}
function Yv(e, t, n, r, i, o, s, a, l) {
    return e = cf(n, r, !0, e, i, o, s, a, l),
    e.context = Qv(null),
    n = e.current,
    r = Ge(),
    i = tr(n),
    o = mn(r, i),
    o.callback = t ?? null,
    Jn(n, o, i),
    e.current.lanes = i,
    as(e, i, r),
    tt(e, r),
    e
}
function hl(e, t, n, r) {
    var i = t.current
      , o = Ge()
      , s = tr(i);
    return n = Qv(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = mn(o, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = Jn(i, t, s),
    e !== null && (Ft(e, i, s, o),
    Zs(e, i, s)),
    s
}
function _a(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function Pp(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function df(e, t) {
    Pp(e, t),
    (e = e.alternate) && Pp(e, t)
}
function TC() {
    return null
}
var qv = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function ff(e) {
    this._internalRoot = e
}
pl.prototype.render = ff.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(D(409));
    hl(e, t, null, null)
}
;
pl.prototype.unmount = ff.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        Fr(function() {
            hl(null, e, null, null)
        }),
        t[yn] = null
    }
}
;
function pl(e) {
    this._internalRoot = e
}
pl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = ky();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < Vn.length && t !== 0 && t < Vn[n].priority; n++)
            ;
        Vn.splice(n, 0, e),
        n === 0 && Ny(e)
    }
}
;
function hf(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function ml(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function kp() {}
function EC(e, t, n, r, i) {
    if (i) {
        if (typeof r == "function") {
            var o = r;
            r = function() {
                var u = _a(s);
                o.call(u)
            }
        }
        var s = Yv(t, r, e, 0, null, !1, !1, "", kp);
        return e._reactRootContainer = s,
        e[yn] = s.current,
        zo(e.nodeType === 8 ? e.parentNode : e),
        Fr(),
        s
    }
    for (; i = e.lastChild; )
        e.removeChild(i);
    if (typeof r == "function") {
        var a = r;
        r = function() {
            var u = _a(l);
            a.call(u)
        }
    }
    var l = cf(e, 0, !1, null, null, !1, !1, "", kp);
    return e._reactRootContainer = l,
    e[yn] = l.current,
    zo(e.nodeType === 8 ? e.parentNode : e),
    Fr(function() {
        hl(t, l, n, r)
    }),
    l
}
function gl(e, t, n, r, i) {
    var o = n._reactRootContainer;
    if (o) {
        var s = o;
        if (typeof i == "function") {
            var a = i;
            i = function() {
                var l = _a(s);
                a.call(l)
            }
        }
        hl(t, s, e, i)
    } else
        s = EC(n, t, e, i, r);
    return _a(s)
}
Ey = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = mo(t.pendingLanes);
            n !== 0 && (Md(t, n | 1),
            tt(t, xe()),
            !(Z & 6) && (Vi = xe() + 500,
            fr()))
        }
        break;
    case 13:
        Fr(function() {
            var r = vn(e, 1);
            if (r !== null) {
                var i = Ge();
                Ft(r, e, 1, i)
            }
        }),
        df(e, 1)
    }
}
;
jd = function(e) {
    if (e.tag === 13) {
        var t = vn(e, 134217728);
        if (t !== null) {
            var n = Ge();
            Ft(t, e, 134217728, n)
        }
        df(e, 134217728)
    }
}
;
Py = function(e) {
    if (e.tag === 13) {
        var t = tr(e)
          , n = vn(e, t);
        if (n !== null) {
            var r = Ge();
            Ft(n, e, t, r)
        }
        df(e, t)
    }
}
;
ky = function() {
    return te
}
;
Ay = function(e, t) {
    var n = te;
    try {
        return te = e,
        t()
    } finally {
        te = n
    }
}
;
Ju = function(e, t, n) {
    switch (t) {
    case "input":
        if (Ku(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var i = sl(r);
                    if (!i)
                        throw Error(D(90));
                    oy(r),
                    Ku(r, i)
                }
            }
        }
        break;
    case "textarea":
        ay(e, n);
        break;
    case "select":
        t = n.value,
        t != null && pi(e, !!n.multiple, t, !1)
    }
}
;
py = sf;
my = Fr;
var PC = {
    usingClientEntryPoint: !1,
    Events: [us, ni, sl, fy, hy, sf]
}
  , lo = {
    findFiberByHostInstance: Sr,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , kC = {
    bundleType: lo.bundleType,
    version: lo.version,
    rendererPackageName: lo.rendererPackageName,
    rendererConfig: lo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Cn.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = vy(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: lo.findFiberByHostInstance || TC,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Vs = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Vs.isDisabled && Vs.supportsFiber)
        try {
            nl = Vs.inject(kC),
            Jt = Vs
        } catch {}
}
dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = PC;
dt.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!hf(t))
        throw Error(D(200));
    return CC(e, t, null, n)
}
;
dt.createRoot = function(e, t) {
    if (!hf(e))
        throw Error(D(299));
    var n = !1
      , r = ""
      , i = qv;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    t = cf(e, 1, !1, null, null, n, !1, r, i),
    e[yn] = t.current,
    zo(e.nodeType === 8 ? e.parentNode : e),
    new ff(t)
}
;
dt.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(D(188)) : (e = Object.keys(e).join(","),
        Error(D(268, e)));
    return e = vy(t),
    e = e === null ? null : e.stateNode,
    e
}
;
dt.flushSync = function(e) {
    return Fr(e)
}
;
dt.hydrate = function(e, t, n) {
    if (!ml(t))
        throw Error(D(200));
    return gl(null, e, t, !0, n)
}
;
dt.hydrateRoot = function(e, t, n) {
    if (!hf(e))
        throw Error(D(405));
    var r = n != null && n.hydratedSources || null
      , i = !1
      , o = ""
      , s = qv;
    if (n != null && (n.unstable_strictMode === !0 && (i = !0),
    n.identifierPrefix !== void 0 && (o = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = Yv(t, null, e, 1, n ?? null, i, !1, o, s),
    e[yn] = t.current,
    zo(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            i = n._getVersion,
            i = i(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, i] : t.mutableSourceEagerHydrationData.push(n, i);
    return new pl(t)
}
;
dt.render = function(e, t, n) {
    if (!ml(t))
        throw Error(D(200));
    return gl(null, e, t, !1, n)
}
;
dt.unmountComponentAtNode = function(e) {
    if (!ml(e))
        throw Error(D(40));
    return e._reactRootContainer ? (Fr(function() {
        gl(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[yn] = null
        })
    }),
    !0) : !1
}
;
dt.unstable_batchedUpdates = sf;
dt.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!ml(n))
        throw Error(D(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(D(38));
    return gl(e, t, n, !1, r)
}
;
dt.version = "18.3.1-next-f1338f8080-20240426";
function Xv() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Xv)
        } catch (e) {
            console.error(e)
        }
}
Xv(),
Xg.exports = dt;
var ds = Xg.exports;
const Zv = Fg(ds);
var Jv, Ap = ds;
Jv = Ap.createRoot,
Ap.hydrateRoot;
const AC = 1
  , NC = 1e6;
let mu = 0;
function RC() {
    return mu = (mu + 1) % Number.MAX_SAFE_INTEGER,
    mu.toString()
}
const gu = new Map
  , Np = e => {
    if (gu.has(e))
        return;
    const t = setTimeout( () => {
        gu.delete(e),
        ko({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , NC);
    gu.set(e, t)
}
  , MC = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, AC)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Np(n) : e.toasts.forEach(r => {
                Np(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , oa = [];
let sa = {
    toasts: []
};
function ko(e) {
    sa = MC(sa, e),
    oa.forEach(t => {
        t(sa)
    }
    )
}
function jC({...e}) {
    const t = RC()
      , n = i => ko({
        type: "UPDATE_TOAST",
        toast: {
            ...i,
            id: t
        }
    })
      , r = () => ko({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return ko({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: i => {
                i || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function DC() {
    const [e,t] = S.useState(sa);
    return S.useEffect( () => (oa.push(t),
    () => {
        const n = oa.indexOf(t);
        n > -1 && oa.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: jC,
        dismiss: n => ko({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function we(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(i) {
        if (e == null || e(i),
        n === !1 || !i.defaultPrevented)
            return t == null ? void 0 : t(i)
    }
}
function Rp(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function e0(...e) {
    return t => {
        let n = !1;
        const r = e.map(i => {
            const o = Rp(i, t);
            return !n && typeof o == "function" && (n = !0),
            o
        }
        );
        if (n)
            return () => {
                for (let i = 0; i < r.length; i++) {
                    const o = r[i];
                    typeof o == "function" ? o() : Rp(e[i], null)
                }
            }
    }
}
function ct(...e) {
    return S.useCallback(e0(...e), e)
}
function Ki(e, t=[]) {
    let n = [];
    function r(o, s) {
        const a = S.createContext(s)
          , l = n.length;
        n = [...n, s];
        const u = d => {
            var m;
            const {scope: f, children: h, ...x} = d
              , v = ((m = f == null ? void 0 : f[e]) == null ? void 0 : m[l]) || a
              , w = S.useMemo( () => x, Object.values(x));
            return g.jsx(v.Provider, {
                value: w,
                children: h
            })
        }
        ;
        u.displayName = o + "Provider";
        function c(d, f) {
            var v;
            const h = ((v = f == null ? void 0 : f[e]) == null ? void 0 : v[l]) || a
              , x = S.useContext(h);
            if (x)
                return x;
            if (s !== void 0)
                return s;
            throw new Error(`\`${d}\` must be used within \`${o}\``)
        }
        return [u, c]
    }
    const i = () => {
        const o = n.map(s => S.createContext(s));
        return function(a) {
            const l = (a == null ? void 0 : a[e]) || o;
            return S.useMemo( () => ({
                [`__scope${e}`]: {
                    ...a,
                    [e]: l
                }
            }), [a, l])
        }
    }
    ;
    return i.scopeName = e,
    [r, OC(i, ...t)]
}
function OC(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(i => ({
            useScope: i(),
            scopeName: i.scopeName
        }));
        return function(o) {
            const s = r.reduce( (a, {useScope: l, scopeName: u}) => {
                const d = l(o)[`__scope${u}`];
                return {
                    ...a,
                    ...d
                }
            }
            , {});
            return S.useMemo( () => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function Va(e) {
    const t = IC(e)
      , n = S.forwardRef( (r, i) => {
        const {children: o, ...s} = r
          , a = S.Children.toArray(o)
          , l = a.find(VC);
        if (l) {
            const u = l.props.children
              , c = a.map(d => d === l ? S.Children.count(u) > 1 ? S.Children.only(null) : S.isValidElement(u) ? u.props.children : null : d);
            return g.jsx(t, {
                ...s,
                ref: i,
                children: S.isValidElement(u) ? S.cloneElement(u, void 0, c) : null
            })
        }
        return g.jsx(t, {
            ...s,
            ref: i,
            children: o
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
var LC = Va("Slot");
function IC(e) {
    const t = S.forwardRef( (n, r) => {
        const {children: i, ...o} = n;
        if (S.isValidElement(i)) {
            const s = zC(i)
              , a = FC(o, i.props);
            return i.type !== S.Fragment && (a.ref = r ? e0(r, s) : s),
            S.cloneElement(i, a)
        }
        return S.Children.count(i) > 1 ? S.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var t0 = Symbol("radix.slottable");
function _C(e) {
    const t = ({children: n}) => g.jsx(g.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = t0,
    t
}
function VC(e) {
    return S.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === t0
}
function FC(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const i = e[r]
          , o = t[r];
        /^on[A-Z]/.test(r) ? i && o ? n[r] = (...a) => {
            const l = o(...a);
            return i(...a),
            l
        }
        : i && (n[r] = i) : r === "style" ? n[r] = {
            ...i,
            ...o
        } : r === "className" && (n[r] = [i, o].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function zC(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function n0(e) {
    const t = e + "CollectionProvider"
      , [n,r] = Ki(t)
      , [i,o] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , s = v => {
        const {scope: w, children: m} = v
          , p = R.useRef(null)
          , y = R.useRef(new Map).current;
        return g.jsx(i, {
            scope: w,
            itemMap: y,
            collectionRef: p,
            children: m
        })
    }
    ;
    s.displayName = t;
    const a = e + "CollectionSlot"
      , l = Va(a)
      , u = R.forwardRef( (v, w) => {
        const {scope: m, children: p} = v
          , y = o(a, m)
          , b = ct(w, y.collectionRef);
        return g.jsx(l, {
            ref: b,
            children: p
        })
    }
    );
    u.displayName = a;
    const c = e + "CollectionItemSlot"
      , d = "data-radix-collection-item"
      , f = Va(c)
      , h = R.forwardRef( (v, w) => {
        const {scope: m, children: p, ...y} = v
          , b = R.useRef(null)
          , C = ct(w, b)
          , T = o(c, m);
        return R.useEffect( () => (T.itemMap.set(b, {
            ref: b,
            ...y
        }),
        () => void T.itemMap.delete(b))),
        g.jsx(f, {
            [d]: "",
            ref: C,
            children: p
        })
    }
    );
    h.displayName = c;
    function x(v) {
        const w = o(e + "CollectionConsumer", v);
        return R.useCallback( () => {
            const p = w.collectionRef.current;
            if (!p)
                return [];
            const y = Array.from(p.querySelectorAll(`[${d}]`));
            return Array.from(w.itemMap.values()).sort( (T, E) => y.indexOf(T.ref.current) - y.indexOf(E.ref.current))
        }
        , [w.collectionRef, w.itemMap])
    }
    return [{
        Provider: s,
        Slot: u,
        ItemSlot: h
    }, x, r]
}
var BC = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , ke = BC.reduce( (e, t) => {
    const n = Va(`Primitive.${t}`)
      , r = S.forwardRef( (i, o) => {
        const {asChild: s, ...a} = i
          , l = s ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        g.jsx(l, {
            ...a,
            ref: o
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function r0(e, t) {
    e && ds.flushSync( () => e.dispatchEvent(t))
}
function sr(e) {
    const t = S.useRef(e);
    return S.useEffect( () => {
        t.current = e
    }
    ),
    S.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function $C(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = sr(e);
    S.useEffect( () => {
        const r = i => {
            i.key === "Escape" && n(i)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var UC = "DismissableLayer", jc = "dismissableLayer.update", WC = "dismissableLayer.pointerDownOutside", HC = "dismissableLayer.focusOutside", Mp, i0 = S.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), pf = S.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: i, onFocusOutside: o, onInteractOutside: s, onDismiss: a, ...l} = e
      , u = S.useContext(i0)
      , [c,d] = S.useState(null)
      , f = (c == null ? void 0 : c.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,h] = S.useState({})
      , x = ct(t, E => d(E))
      , v = Array.from(u.layers)
      , [w] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , m = v.indexOf(w)
      , p = c ? v.indexOf(c) : -1
      , y = u.layersWithOutsidePointerEventsDisabled.size > 0
      , b = p >= m
      , C = GC(E => {
        const P = E.target
          , M = [...u.branches].some(j => j.contains(P));
        !b || M || (i == null || i(E),
        s == null || s(E),
        E.defaultPrevented || a == null || a())
    }
    , f)
      , T = QC(E => {
        const P = E.target;
        [...u.branches].some(j => j.contains(P)) || (o == null || o(E),
        s == null || s(E),
        E.defaultPrevented || a == null || a())
    }
    , f);
    return $C(E => {
        p === u.layers.size - 1 && (r == null || r(E),
        !E.defaultPrevented && a && (E.preventDefault(),
        a()))
    }
    , f),
    S.useEffect( () => {
        if (c)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Mp = f.body.style.pointerEvents,
            f.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(c)),
            u.layers.add(c),
            jp(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (f.body.style.pointerEvents = Mp)
            }
    }
    , [c, f, n, u]),
    S.useEffect( () => () => {
        c && (u.layers.delete(c),
        u.layersWithOutsidePointerEventsDisabled.delete(c),
        jp())
    }
    , [c, u]),
    S.useEffect( () => {
        const E = () => h({});
        return document.addEventListener(jc, E),
        () => document.removeEventListener(jc, E)
    }
    , []),
    g.jsx(ke.div, {
        ...l,
        ref: x,
        style: {
            pointerEvents: y ? b ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: we(e.onFocusCapture, T.onFocusCapture),
        onBlurCapture: we(e.onBlurCapture, T.onBlurCapture),
        onPointerDownCapture: we(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
pf.displayName = UC;
var KC = "DismissableLayerBranch"
  , o0 = S.forwardRef( (e, t) => {
    const n = S.useContext(i0)
      , r = S.useRef(null)
      , i = ct(t, r);
    return S.useEffect( () => {
        const o = r.current;
        if (o)
            return n.branches.add(o),
            () => {
                n.branches.delete(o)
            }
    }
    , [n.branches]),
    g.jsx(ke.div, {
        ...e,
        ref: i
    })
}
);
o0.displayName = KC;
function GC(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = sr(e)
      , r = S.useRef(!1)
      , i = S.useRef( () => {}
    );
    return S.useEffect( () => {
        const o = a => {
            if (a.target && !r.current) {
                let l = function() {
                    s0(WC, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: a
                };
                a.pointerType === "touch" ? (t.removeEventListener("click", i.current),
                i.current = l,
                t.addEventListener("click", i.current, {
                    once: !0
                })) : l()
            } else
                t.removeEventListener("click", i.current);
            r.current = !1
        }
          , s = window.setTimeout( () => {
            t.addEventListener("pointerdown", o)
        }
        , 0);
        return () => {
            window.clearTimeout(s),
            t.removeEventListener("pointerdown", o),
            t.removeEventListener("click", i.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function QC(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = sr(e)
      , r = S.useRef(!1);
    return S.useEffect( () => {
        const i = o => {
            o.target && !r.current && s0(HC, n, {
                originalEvent: o
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", i),
        () => t.removeEventListener("focusin", i)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function jp() {
    const e = new CustomEvent(jc);
    document.dispatchEvent(e)
}
function s0(e, t, n, {discrete: r}) {
    const i = n.originalEvent.target
      , o = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? r0(i, o) : i.dispatchEvent(o)
}
var YC = pf
  , qC = o0
  , rn = globalThis != null && globalThis.document ? S.useLayoutEffect : () => {}
  , XC = "Portal"
  , a0 = S.forwardRef( (e, t) => {
    var a;
    const {container: n, ...r} = e
      , [i,o] = S.useState(!1);
    rn( () => o(!0), []);
    const s = n || i && ((a = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : a.body);
    return s ? Zv.createPortal(g.jsx(ke.div, {
        ...r,
        ref: t
    }), s) : null
}
);
a0.displayName = XC;
function ZC(e, t) {
    return S.useReducer( (n, r) => t[n][r] ?? n, e)
}
var yl = e => {
    const {present: t, children: n} = e
      , r = JC(t)
      , i = typeof n == "function" ? n({
        present: r.isPresent
    }) : S.Children.only(n)
      , o = ct(r.ref, eT(i));
    return typeof n == "function" || r.isPresent ? S.cloneElement(i, {
        ref: o
    }) : null
}
;
yl.displayName = "Presence";
function JC(e) {
    const [t,n] = S.useState()
      , r = S.useRef(null)
      , i = S.useRef(e)
      , o = S.useRef("none")
      , s = e ? "mounted" : "unmounted"
      , [a,l] = ZC(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return S.useEffect( () => {
        const u = Fs(r.current);
        o.current = a === "mounted" ? u : "none"
    }
    , [a]),
    rn( () => {
        const u = r.current
          , c = i.current;
        if (c !== e) {
            const f = o.current
              , h = Fs(u);
            e ? l("MOUNT") : h === "none" || (u == null ? void 0 : u.display) === "none" ? l("UNMOUNT") : l(c && f !== h ? "ANIMATION_OUT" : "UNMOUNT"),
            i.current = e
        }
    }
    , [e, l]),
    rn( () => {
        if (t) {
            let u;
            const c = t.ownerDocument.defaultView ?? window
              , d = h => {
                const v = Fs(r.current).includes(h.animationName);
                if (h.target === t && v && (l("ANIMATION_END"),
                !i.current)) {
                    const w = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = c.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = w)
                    }
                    )
                }
            }
              , f = h => {
                h.target === t && (o.current = Fs(r.current))
            }
            ;
            return t.addEventListener("animationstart", f),
            t.addEventListener("animationcancel", d),
            t.addEventListener("animationend", d),
            () => {
                c.clearTimeout(u),
                t.removeEventListener("animationstart", f),
                t.removeEventListener("animationcancel", d),
                t.removeEventListener("animationend", d)
            }
        } else
            l("ANIMATION_END")
    }
    , [t, l]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(a),
        ref: S.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Fs(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function eT(e) {
    var r, i;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (i = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : i.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var tT = bd[" useInsertionEffect ".trim().toString()] || rn;
function vl({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [i,o,s] = nT({
        defaultProp: t,
        onChange: n
    })
      , a = e !== void 0
      , l = a ? e : i;
    {
        const c = S.useRef(e !== void 0);
        S.useEffect( () => {
            const d = c.current;
            d !== a && console.warn(`${r} is changing from ${d ? "controlled" : "uncontrolled"} to ${a ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            c.current = a
        }
        , [a, r])
    }
    const u = S.useCallback(c => {
        var d;
        if (a) {
            const f = rT(c) ? c(e) : c;
            f !== e && ((d = s.current) == null || d.call(s, f))
        } else
            o(c)
    }
    , [a, e, o, s]);
    return [l, u]
}
function nT({defaultProp: e, onChange: t}) {
    const [n,r] = S.useState(e)
      , i = S.useRef(n)
      , o = S.useRef(t);
    return tT( () => {
        o.current = t
    }
    , [t]),
    S.useEffect( () => {
        var s;
        i.current !== n && ((s = o.current) == null || s.call(o, n),
        i.current = n)
    }
    , [n, i]),
    [n, r, o]
}
function rT(e) {
    return typeof e == "function"
}
var iT = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , oT = "VisuallyHidden"
  , xl = S.forwardRef( (e, t) => g.jsx(ke.span, {
    ...e,
    ref: t,
    style: {
        ...iT,
        ...e.style
    }
}));
xl.displayName = oT;
var sT = xl
  , mf = "ToastProvider"
  , [gf,aT,lT] = n0("Toast")
  , [l0,GD] = Ki("Toast", [lT])
  , [uT,wl] = l0(mf)
  , u0 = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: i="right", swipeThreshold: o=50, children: s} = e
      , [a,l] = S.useState(null)
      , [u,c] = S.useState(0)
      , d = S.useRef(!1)
      , f = S.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${mf}\`. Expected non-empty \`string\`.`),
    g.jsx(gf.Provider, {
        scope: t,
        children: g.jsx(uT, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: i,
            swipeThreshold: o,
            toastCount: u,
            viewport: a,
            onViewportChange: l,
            onToastAdd: S.useCallback( () => c(h => h + 1), []),
            onToastRemove: S.useCallback( () => c(h => h - 1), []),
            isFocusedToastEscapeKeyDownRef: d,
            isClosePausedRef: f,
            children: s
        })
    })
}
;
u0.displayName = mf;
var c0 = "ToastViewport"
  , cT = ["F8"]
  , Dc = "toast.viewportPause"
  , Oc = "toast.viewportResume"
  , d0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=cT, label: i="Notifications ({hotkey})", ...o} = e
      , s = wl(c0, n)
      , a = aT(n)
      , l = S.useRef(null)
      , u = S.useRef(null)
      , c = S.useRef(null)
      , d = S.useRef(null)
      , f = ct(t, d, s.onViewportChange)
      , h = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , x = s.toastCount > 0;
    S.useEffect( () => {
        const w = m => {
            var y;
            r.length !== 0 && r.every(b => m[b] || m.code === b) && ((y = d.current) == null || y.focus())
        }
        ;
        return document.addEventListener("keydown", w),
        () => document.removeEventListener("keydown", w)
    }
    , [r]),
    S.useEffect( () => {
        const w = l.current
          , m = d.current;
        if (x && w && m) {
            const p = () => {
                if (!s.isClosePausedRef.current) {
                    const T = new CustomEvent(Dc);
                    m.dispatchEvent(T),
                    s.isClosePausedRef.current = !0
                }
            }
              , y = () => {
                if (s.isClosePausedRef.current) {
                    const T = new CustomEvent(Oc);
                    m.dispatchEvent(T),
                    s.isClosePausedRef.current = !1
                }
            }
              , b = T => {
                !w.contains(T.relatedTarget) && y()
            }
              , C = () => {
                w.contains(document.activeElement) || y()
            }
            ;
            return w.addEventListener("focusin", p),
            w.addEventListener("focusout", b),
            w.addEventListener("pointermove", p),
            w.addEventListener("pointerleave", C),
            window.addEventListener("blur", p),
            window.addEventListener("focus", y),
            () => {
                w.removeEventListener("focusin", p),
                w.removeEventListener("focusout", b),
                w.removeEventListener("pointermove", p),
                w.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", p),
                window.removeEventListener("focus", y)
            }
        }
    }
    , [x, s.isClosePausedRef]);
    const v = S.useCallback( ({tabbingDirection: w}) => {
        const p = a().map(y => {
            const b = y.ref.current
              , C = [b, ...CT(b)];
            return w === "forwards" ? C : C.reverse()
        }
        );
        return (w === "forwards" ? p.reverse() : p).flat()
    }
    , [a]);
    return S.useEffect( () => {
        const w = d.current;
        if (w) {
            const m = p => {
                var C, T, E;
                const y = p.altKey || p.ctrlKey || p.metaKey;
                if (p.key === "Tab" && !y) {
                    const P = document.activeElement
                      , M = p.shiftKey;
                    if (p.target === w && M) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const I = v({
                        tabbingDirection: M ? "backwards" : "forwards"
                    })
                      , K = I.findIndex(L => L === P);
                    yu(I.slice(K + 1)) ? p.preventDefault() : M ? (T = u.current) == null || T.focus() : (E = c.current) == null || E.focus()
                }
            }
            ;
            return w.addEventListener("keydown", m),
            () => w.removeEventListener("keydown", m)
        }
    }
    , [a, v]),
    g.jsxs(qC, {
        ref: l,
        role: "region",
        "aria-label": i.replace("{hotkey}", h),
        tabIndex: -1,
        style: {
            pointerEvents: x ? void 0 : "none"
        },
        children: [x && g.jsx(Lc, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const w = v({
                    tabbingDirection: "forwards"
                });
                yu(w)
            }
        }), g.jsx(gf.Slot, {
            scope: n,
            children: g.jsx(ke.ol, {
                tabIndex: -1,
                ...o,
                ref: f
            })
        }), x && g.jsx(Lc, {
            ref: c,
            onFocusFromOutsideViewport: () => {
                const w = v({
                    tabbingDirection: "backwards"
                });
                yu(w)
            }
        })]
    })
}
);
d0.displayName = c0;
var f0 = "ToastFocusProxy"
  , Lc = S.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...i} = e
      , o = wl(f0, n);
    return g.jsx(xl, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...i,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: s => {
            var u;
            const a = s.relatedTarget;
            !((u = o.viewport) != null && u.contains(a)) && r()
        }
    })
}
);
Lc.displayName = f0;
var fs = "Toast"
  , dT = "toast.swipeStart"
  , fT = "toast.swipeMove"
  , hT = "toast.swipeCancel"
  , pT = "toast.swipeEnd"
  , h0 = S.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: i, onOpenChange: o, ...s} = e
      , [a,l] = vl({
        prop: r,
        defaultProp: i ?? !0,
        onChange: o,
        caller: fs
    });
    return g.jsx(yl, {
        present: n || a,
        children: g.jsx(yT, {
            open: a,
            ...s,
            ref: t,
            onClose: () => l(!1),
            onPause: sr(e.onPause),
            onResume: sr(e.onResume),
            onSwipeStart: we(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: we(e.onSwipeMove, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${d}px`)
            }
            ),
            onSwipeCancel: we(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: we(e.onSwipeEnd, u => {
                const {x: c, y: d} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${c}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${d}px`),
                l(!1)
            }
            )
        })
    })
}
);
h0.displayName = fs;
var [mT,gT] = l0(fs, {
    onClose() {}
})
  , yT = S.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: i, open: o, onClose: s, onEscapeKeyDown: a, onPause: l, onResume: u, onSwipeStart: c, onSwipeMove: d, onSwipeCancel: f, onSwipeEnd: h, ...x} = e
      , v = wl(fs, n)
      , [w,m] = S.useState(null)
      , p = ct(t, L => m(L))
      , y = S.useRef(null)
      , b = S.useRef(null)
      , C = i || v.duration
      , T = S.useRef(0)
      , E = S.useRef(C)
      , P = S.useRef(0)
      , {onToastAdd: M, onToastRemove: j} = v
      , z = sr( () => {
        var Q;
        (w == null ? void 0 : w.contains(document.activeElement)) && ((Q = v.viewport) == null || Q.focus()),
        s()
    }
    )
      , I = S.useCallback(L => {
        !L || L === 1 / 0 || (window.clearTimeout(P.current),
        T.current = new Date().getTime(),
        P.current = window.setTimeout(z, L))
    }
    , [z]);
    S.useEffect( () => {
        const L = v.viewport;
        if (L) {
            const Q = () => {
                I(E.current),
                u == null || u()
            }
              , $ = () => {
                const U = new Date().getTime() - T.current;
                E.current = E.current - U,
                window.clearTimeout(P.current),
                l == null || l()
            }
            ;
            return L.addEventListener(Dc, $),
            L.addEventListener(Oc, Q),
            () => {
                L.removeEventListener(Dc, $),
                L.removeEventListener(Oc, Q)
            }
        }
    }
    , [v.viewport, C, l, u, I]),
    S.useEffect( () => {
        o && !v.isClosePausedRef.current && I(C)
    }
    , [o, C, v.isClosePausedRef, I]),
    S.useEffect( () => (M(),
    () => j()), [M, j]);
    const K = S.useMemo( () => w ? w0(w) : null, [w]);
    return v.viewport ? g.jsxs(g.Fragment, {
        children: [K && g.jsx(vT, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: K
        }), g.jsx(mT, {
            scope: n,
            onClose: z,
            children: ds.createPortal(g.jsx(gf.ItemSlot, {
                scope: n,
                children: g.jsx(YC, {
                    asChild: !0,
                    onEscapeKeyDown: we(a, () => {
                        v.isFocusedToastEscapeKeyDownRef.current || z(),
                        v.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: g.jsx(ke.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": o ? "open" : "closed",
                        "data-swipe-direction": v.swipeDirection,
                        ...x,
                        ref: p,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: we(e.onKeyDown, L => {
                            L.key === "Escape" && (a == null || a(L.nativeEvent),
                            L.nativeEvent.defaultPrevented || (v.isFocusedToastEscapeKeyDownRef.current = !0,
                            z()))
                        }
                        ),
                        onPointerDown: we(e.onPointerDown, L => {
                            L.button === 0 && (y.current = {
                                x: L.clientX,
                                y: L.clientY
                            })
                        }
                        ),
                        onPointerMove: we(e.onPointerMove, L => {
                            if (!y.current)
                                return;
                            const Q = L.clientX - y.current.x
                              , $ = L.clientY - y.current.y
                              , U = !!b.current
                              , k = ["left", "right"].includes(v.swipeDirection)
                              , A = ["left", "up"].includes(v.swipeDirection) ? Math.min : Math.max
                              , O = k ? A(0, Q) : 0
                              , B = k ? 0 : A(0, $)
                              , F = L.pointerType === "touch" ? 10 : 2
                              , Y = {
                                x: O,
                                y: B
                            }
                              , X = {
                                originalEvent: L,
                                delta: Y
                            };
                            U ? (b.current = Y,
                            zs(fT, d, X, {
                                discrete: !1
                            })) : Dp(Y, v.swipeDirection, F) ? (b.current = Y,
                            zs(dT, c, X, {
                                discrete: !1
                            }),
                            L.target.setPointerCapture(L.pointerId)) : (Math.abs(Q) > F || Math.abs($) > F) && (y.current = null)
                        }
                        ),
                        onPointerUp: we(e.onPointerUp, L => {
                            const Q = b.current
                              , $ = L.target;
                            if ($.hasPointerCapture(L.pointerId) && $.releasePointerCapture(L.pointerId),
                            b.current = null,
                            y.current = null,
                            Q) {
                                const U = L.currentTarget
                                  , k = {
                                    originalEvent: L,
                                    delta: Q
                                };
                                Dp(Q, v.swipeDirection, v.swipeThreshold) ? zs(pT, h, k, {
                                    discrete: !0
                                }) : zs(hT, f, k, {
                                    discrete: !0
                                }),
                                U.addEventListener("click", A => A.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), v.viewport)
        })]
    }) : null
}
)
  , vT = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , i = wl(fs, t)
      , [o,s] = S.useState(!1)
      , [a,l] = S.useState(!1);
    return ST( () => s(!0)),
    S.useEffect( () => {
        const u = window.setTimeout( () => l(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    a ? null : g.jsx(a0, {
        asChild: !0,
        children: g.jsx(xl, {
            ...r,
            children: o && g.jsxs(g.Fragment, {
                children: [i.label, " ", n]
            })
        })
    })
}
  , xT = "ToastTitle"
  , p0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return g.jsx(ke.div, {
        ...r,
        ref: t
    })
}
);
p0.displayName = xT;
var wT = "ToastDescription"
  , m0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return g.jsx(ke.div, {
        ...r,
        ref: t
    })
}
);
m0.displayName = wT;
var g0 = "ToastAction"
  , y0 = S.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? g.jsx(x0, {
        altText: n,
        asChild: !0,
        children: g.jsx(yf, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${g0}\`. Expected non-empty \`string\`.`),
    null)
}
);
y0.displayName = g0;
var v0 = "ToastClose"
  , yf = S.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , i = gT(v0, n);
    return g.jsx(x0, {
        asChild: !0,
        children: g.jsx(ke.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: we(e.onClick, i.onClose)
        })
    })
}
);
yf.displayName = v0;
var x0 = S.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...i} = e;
    return g.jsx(ke.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...i,
        ref: t
    })
}
);
function w0(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        bT(r)) {
            const i = r.ariaHidden || r.hidden || r.style.display === "none"
              , o = r.dataset.radixToastAnnounceExclude === "";
            if (!i)
                if (o) {
                    const s = r.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else
                    t.push(...w0(r))
        }
    }
    ),
    t
}
function zs(e, t, n, {discrete: r}) {
    const i = n.originalEvent.currentTarget
      , o = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && i.addEventListener(e, t, {
        once: !0
    }),
    r ? r0(i, o) : i.dispatchEvent(o)
}
var Dp = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , i = Math.abs(e.y)
      , o = r > i;
    return t === "left" || t === "right" ? o && r > n : !o && i > n
}
;
function ST(e= () => {}
) {
    const t = sr(e);
    rn( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function bT(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function CT(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const i = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || i ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function yu(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var TT = u0
  , S0 = d0
  , b0 = h0
  , C0 = p0
  , T0 = m0
  , E0 = y0
  , P0 = yf;
function k0(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++)
                e[t] && (n = k0(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function A0() {
    for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = k0(e)) && (r && (r += " "),
        r += t);
    return r
}
const Op = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Lp = A0
  , N0 = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Lp(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: i, defaultVariants: o} = t
      , s = Object.keys(i).map(u => {
        const c = n == null ? void 0 : n[u]
          , d = o == null ? void 0 : o[u];
        if (c === null)
            return null;
        const f = Op(c) || Op(d);
        return i[u][f]
    }
    )
      , a = n && Object.entries(n).reduce( (u, c) => {
        let[d,f] = c;
        return f === void 0 || (u[d] = f),
        u
    }
    , {})
      , l = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, c) => {
        let {class: d, className: f, ...h} = c;
        return Object.entries(h).every(x => {
            let[v,w] = x;
            return Array.isArray(w) ? w.includes({
                ...o,
                ...a
            }[v]) : {
                ...o,
                ...a
            }[v] === w
        }
        ) ? [...u, d, f] : u
    }
    , []);
    return Lp(e, s, l, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ET = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , R0 = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var PT = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kT = S.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: i="", children: o, iconNode: s, ...a}, l) => S.createElement("svg", {
    ref: l,
    ...PT,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: R0("lucide", i),
    ...a
}, [...s.map( ([u,c]) => S.createElement(u, c)), ...Array.isArray(o) ? o : [o]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const re = (e, t) => {
    const n = S.forwardRef( ({className: r, ...i}, o) => S.createElement(kT, {
        ref: o,
        iconNode: t,
        className: R0(`lucide-${ET(e)}`, r),
        ...i
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ip = re("ArrowLeftRight", [["path", {
    d: "M8 3 4 7l4 4",
    key: "9rb6wj"
}], ["path", {
    d: "M4 7h16",
    key: "6tx8e3"
}], ["path", {
    d: "m16 21 4-4-4-4",
    key: "siv7j2"
}], ["path", {
    d: "M20 17H4",
    key: "h6l3hr"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const vf = re("Bell", [["path", {
    d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
    key: "1qo2s2"
}], ["path", {
    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
    key: "qgo35s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AT = re("Building2", [["path", {
    d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
    key: "1b4qmf"
}], ["path", {
    d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
    key: "i71pzd"
}], ["path", {
    d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
    key: "10jefs"
}], ["path", {
    d: "M10 6h4",
    key: "1itunk"
}], ["path", {
    d: "M10 10h4",
    key: "tcdvrf"
}], ["path", {
    d: "M10 14h4",
    key: "kelpxr"
}], ["path", {
    d: "M10 18h4",
    key: "1ulq68"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NT = re("ChartColumn", [["path", {
    d: "M3 3v16a2 2 0 0 0 2 2h16",
    key: "c24i48"
}], ["path", {
    d: "M18 17V9",
    key: "2bz60n"
}], ["path", {
    d: "M13 17V5",
    key: "1frdt8"
}], ["path", {
    d: "M8 17v-3",
    key: "17ska0"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const RT = re("ChevronDown", [["path", {
    d: "m6 9 6 6 6-6",
    key: "qrunsl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const MT = re("CircleCheckBig", [["path", {
    d: "M21.801 10A10 10 0 1 1 17 3.335",
    key: "yps3ct"
}], ["path", {
    d: "m9 11 3 3L22 4",
    key: "1pflzl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M0 = re("CircleCheck", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jT = re("CircleX", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m15 9-6 6",
    key: "1uzhvr"
}], ["path", {
    d: "m9 9 6 6",
    key: "z0biqf"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const DT = re("Eye", [["path", {
    d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
    key: "1nclc0"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "1v7zrd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const OT = re("FileCheck", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "m9 15 2 2 4-4",
    key: "1grp1n"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const LT = re("FileText", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "M10 9H8",
    key: "b1mrlr"
}], ["path", {
    d: "M16 13H8",
    key: "t4e002"
}], ["path", {
    d: "M16 17H8",
    key: "z1uh3a"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const IT = re("Handshake", [["path", {
    d: "m11 17 2 2a1 1 0 1 0 3-3",
    key: "efffak"
}], ["path", {
    d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    key: "9pr0kb"
}], ["path", {
    d: "m21 3 1 11h-2",
    key: "1tisrp"
}], ["path", {
    d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
    key: "1uvwmv"
}], ["path", {
    d: "M3 4h8",
    key: "1ep09j"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const _T = re("Heart", [["path", {
    d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
    key: "c3ymky"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const VT = re("Info", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "M12 16v-4",
    key: "1dtifu"
}], ["path", {
    d: "M12 8h.01",
    key: "e9boi3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const FT = re("Menu", [["line", {
    x1: "4",
    x2: "20",
    y1: "12",
    y2: "12",
    key: "1e0a9i"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "6",
    y2: "6",
    key: "1owob3"
}], ["line", {
    x1: "4",
    x2: "20",
    y1: "18",
    y2: "18",
    key: "yk5zj1"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zT = re("Phone", [["path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
    key: "foiqr5"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const BT = re("Scale", [["path", {
    d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
    key: "7g6ntu"
}], ["path", {
    d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z",
    key: "ijws7r"
}], ["path", {
    d: "M7 21h10",
    key: "1b0cd5"
}], ["path", {
    d: "M12 3v18",
    key: "108xh3"
}], ["path", {
    d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2",
    key: "3gwbw2"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $T = re("Search", [["circle", {
    cx: "11",
    cy: "11",
    r: "8",
    key: "4ej97u"
}], ["path", {
    d: "m21 21-4.3-4.3",
    key: "1qie3q"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j0 = re("ShieldCheck", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const UT = re("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const WT = re("ShoppingCart", [["circle", {
    cx: "8",
    cy: "21",
    r: "1",
    key: "jimo8o"
}], ["circle", {
    cx: "19",
    cy: "21",
    r: "1",
    key: "13723u"
}], ["path", {
    d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
    key: "9zh506"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const HT = re("Star", [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D0 = re("TrendingDown", [["polyline", {
    points: "22 17 13.5 8.5 8.5 13.5 2 7",
    key: "1r2t7k"
}], ["polyline", {
    points: "16 17 22 17 22 11",
    key: "11uiuu"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O0 = re("TrendingUp", [["polyline", {
    points: "22 7 13.5 15.5 8.5 10.5 2 17",
    key: "126l90"
}], ["polyline", {
    points: "16 7 22 7 22 13",
    key: "kwv8wd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const xf = re("Users", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L0 = re("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const KT = re("Zap", [["path", {
    d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
    key: "1xq2db"
}]])
  , wf = "-"
  , GT = e => {
    const t = YT(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: s => {
            const a = s.split(wf);
            return a[0] === "" && a.length !== 1 && a.shift(),
            I0(a, t) || QT(s)
        }
        ,
        getConflictingClassGroupIds: (s, a) => {
            const l = n[s] || [];
            return a && r[s] ? [...l, ...r[s]] : l
        }
    }
}
  , I0 = (e, t) => {
    var s;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , i = r ? I0(e.slice(1), r) : void 0;
    if (i)
        return i;
    if (t.validators.length === 0)
        return;
    const o = e.join(wf);
    return (s = t.validators.find( ({validator: a}) => a(o))) == null ? void 0 : s.classGroupId
}
  , _p = /^\[(.+)\]$/
  , QT = e => {
    if (_p.test(e)) {
        const t = _p.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , YT = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return XT(Object.entries(e.classGroups), n).forEach( ([o,s]) => {
        Ic(s, r, o, t)
    }
    ),
    r
}
  , Ic = (e, t, n, r) => {
    e.forEach(i => {
        if (typeof i == "string") {
            const o = i === "" ? t : Vp(t, i);
            o.classGroupId = n;
            return
        }
        if (typeof i == "function") {
            if (qT(i)) {
                Ic(i(r), t, n, r);
                return
            }
            t.validators.push({
                validator: i,
                classGroupId: n
            });
            return
        }
        Object.entries(i).forEach( ([o,s]) => {
            Ic(s, Vp(t, o), n, r)
        }
        )
    }
    )
}
  , Vp = (e, t) => {
    let n = e;
    return t.split(wf).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , qT = e => e.isThemeGetter
  , XT = (e, t) => t ? e.map( ([n,r]) => {
    const i = r.map(o => typeof o == "string" ? t + o : typeof o == "object" ? Object.fromEntries(Object.entries(o).map( ([s,a]) => [t + s, a])) : o);
    return [n, i]
}
) : e
  , ZT = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const i = (o, s) => {
        n.set(o, s),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(o) {
            let s = n.get(o);
            if (s !== void 0)
                return s;
            if ((s = r.get(o)) !== void 0)
                return i(o, s),
                s
        },
        set(o, s) {
            n.has(o) ? n.set(o, s) : i(o, s)
        }
    }
}
  , _0 = "!"
  , JT = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , i = t[0]
      , o = t.length
      , s = a => {
        const l = [];
        let u = 0, c = 0, d;
        for (let w = 0; w < a.length; w++) {
            let m = a[w];
            if (u === 0) {
                if (m === i && (r || a.slice(w, w + o) === t)) {
                    l.push(a.slice(c, w)),
                    c = w + o;
                    continue
                }
                if (m === "/") {
                    d = w;
                    continue
                }
            }
            m === "[" ? u++ : m === "]" && u--
        }
        const f = l.length === 0 ? a : a.substring(c)
          , h = f.startsWith(_0)
          , x = h ? f.substring(1) : f
          , v = d && d > c ? d - c : void 0;
        return {
            modifiers: l,
            hasImportantModifier: h,
            baseClassName: x,
            maybePostfixModifierPosition: v
        }
    }
    ;
    return n ? a => n({
        className: a,
        parseClassName: s
    }) : s
}
  , eE = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , tE = e => ({
    cache: ZT(e.cacheSize),
    parseClassName: JT(e),
    ...GT(e)
})
  , nE = /\s+/
  , rE = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i} = t
      , o = []
      , s = e.trim().split(nE);
    let a = "";
    for (let l = s.length - 1; l >= 0; l -= 1) {
        const u = s[l]
          , {modifiers: c, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: h} = n(u);
        let x = !!h
          , v = r(x ? f.substring(0, h) : f);
        if (!v) {
            if (!x) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            if (v = r(f),
            !v) {
                a = u + (a.length > 0 ? " " + a : a);
                continue
            }
            x = !1
        }
        const w = eE(c).join(":")
          , m = d ? w + _0 : w
          , p = m + v;
        if (o.includes(p))
            continue;
        o.push(p);
        const y = i(v, x);
        for (let b = 0; b < y.length; ++b) {
            const C = y[b];
            o.push(m + C)
        }
        a = u + (a.length > 0 ? " " + a : a)
    }
    return a
}
;
function iE() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = V0(t)) && (r && (r += " "),
        r += n);
    return r
}
const V0 = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = V0(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function oE(e, ...t) {
    let n, r, i, o = s;
    function s(l) {
        const u = t.reduce( (c, d) => d(c), e());
        return n = tE(u),
        r = n.cache.get,
        i = n.cache.set,
        o = a,
        a(l)
    }
    function a(l) {
        const u = r(l);
        if (u)
            return u;
        const c = rE(l, n);
        return i(l, c),
        c
    }
    return function() {
        return o(iE.apply(null, arguments))
    }
}
const se = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , F0 = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , sE = /^\d+\/\d+$/
  , aE = new Set(["px", "full", "screen"])
  , lE = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , uE = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , cE = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , dE = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , fE = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , ln = e => wi(e) || aE.has(e) || sE.test(e)
  , Mn = e => Gi(e, "length", wE)
  , wi = e => !!e && !Number.isNaN(Number(e))
  , vu = e => Gi(e, "number", wi)
  , uo = e => !!e && Number.isInteger(Number(e))
  , hE = e => e.endsWith("%") && wi(e.slice(0, -1))
  , G = e => F0.test(e)
  , jn = e => lE.test(e)
  , pE = new Set(["length", "size", "percentage"])
  , mE = e => Gi(e, pE, z0)
  , gE = e => Gi(e, "position", z0)
  , yE = new Set(["image", "url"])
  , vE = e => Gi(e, yE, bE)
  , xE = e => Gi(e, "", SE)
  , co = () => !0
  , Gi = (e, t, n) => {
    const r = F0.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , wE = e => uE.test(e) && !cE.test(e)
  , z0 = () => !1
  , SE = e => dE.test(e)
  , bE = e => fE.test(e)
  , CE = () => {
    const e = se("colors")
      , t = se("spacing")
      , n = se("blur")
      , r = se("brightness")
      , i = se("borderColor")
      , o = se("borderRadius")
      , s = se("borderSpacing")
      , a = se("borderWidth")
      , l = se("contrast")
      , u = se("grayscale")
      , c = se("hueRotate")
      , d = se("invert")
      , f = se("gap")
      , h = se("gradientColorStops")
      , x = se("gradientColorStopPositions")
      , v = se("inset")
      , w = se("margin")
      , m = se("opacity")
      , p = se("padding")
      , y = se("saturate")
      , b = se("scale")
      , C = se("sepia")
      , T = se("skew")
      , E = se("space")
      , P = se("translate")
      , M = () => ["auto", "contain", "none"]
      , j = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , z = () => ["auto", G, t]
      , I = () => [G, t]
      , K = () => ["", ln, Mn]
      , L = () => ["auto", wi, G]
      , Q = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , $ = () => ["solid", "dashed", "dotted", "double", "none"]
      , U = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , k = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , A = () => ["", "0", G]
      , O = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , B = () => [wi, G];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [co],
            spacing: [ln, Mn],
            blur: ["none", "", jn, G],
            brightness: B(),
            borderColor: [e],
            borderRadius: ["none", "", "full", jn, G],
            borderSpacing: I(),
            borderWidth: K(),
            contrast: B(),
            grayscale: A(),
            hueRotate: B(),
            invert: A(),
            gap: I(),
            gradientColorStops: [e],
            gradientColorStopPositions: [hE, Mn],
            inset: z(),
            margin: z(),
            opacity: B(),
            padding: I(),
            saturate: B(),
            scale: B(),
            sepia: A(),
            skew: B(),
            space: I(),
            translate: I()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", G]
            }],
            container: ["container"],
            columns: [{
                columns: [jn]
            }],
            "break-after": [{
                "break-after": O()
            }],
            "break-before": [{
                "break-before": O()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...Q(), G]
            }],
            overflow: [{
                overflow: j()
            }],
            "overflow-x": [{
                "overflow-x": j()
            }],
            "overflow-y": [{
                "overflow-y": j()
            }],
            overscroll: [{
                overscroll: M()
            }],
            "overscroll-x": [{
                "overscroll-x": M()
            }],
            "overscroll-y": [{
                "overscroll-y": M()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [v]
            }],
            "inset-x": [{
                "inset-x": [v]
            }],
            "inset-y": [{
                "inset-y": [v]
            }],
            start: [{
                start: [v]
            }],
            end: [{
                end: [v]
            }],
            top: [{
                top: [v]
            }],
            right: [{
                right: [v]
            }],
            bottom: [{
                bottom: [v]
            }],
            left: [{
                left: [v]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", uo, G]
            }],
            basis: [{
                basis: z()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", G]
            }],
            grow: [{
                grow: A()
            }],
            shrink: [{
                shrink: A()
            }],
            order: [{
                order: ["first", "last", "none", uo, G]
            }],
            "grid-cols": [{
                "grid-cols": [co]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", uo, G]
                }, G]
            }],
            "col-start": [{
                "col-start": L()
            }],
            "col-end": [{
                "col-end": L()
            }],
            "grid-rows": [{
                "grid-rows": [co]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [uo, G]
                }, G]
            }],
            "row-start": [{
                "row-start": L()
            }],
            "row-end": [{
                "row-end": L()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", G]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", G]
            }],
            gap: [{
                gap: [f]
            }],
            "gap-x": [{
                "gap-x": [f]
            }],
            "gap-y": [{
                "gap-y": [f]
            }],
            "justify-content": [{
                justify: ["normal", ...k()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...k(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...k(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [p]
            }],
            px: [{
                px: [p]
            }],
            py: [{
                py: [p]
            }],
            ps: [{
                ps: [p]
            }],
            pe: [{
                pe: [p]
            }],
            pt: [{
                pt: [p]
            }],
            pr: [{
                pr: [p]
            }],
            pb: [{
                pb: [p]
            }],
            pl: [{
                pl: [p]
            }],
            m: [{
                m: [w]
            }],
            mx: [{
                mx: [w]
            }],
            my: [{
                my: [w]
            }],
            ms: [{
                ms: [w]
            }],
            me: [{
                me: [w]
            }],
            mt: [{
                mt: [w]
            }],
            mr: [{
                mr: [w]
            }],
            mb: [{
                mb: [w]
            }],
            ml: [{
                ml: [w]
            }],
            "space-x": [{
                "space-x": [E]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [E]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", G, t]
            }],
            "min-w": [{
                "min-w": [G, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [G, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [jn]
                }, jn]
            }],
            h: [{
                h: [G, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [G, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [G, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [G, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", jn, Mn]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", vu]
            }],
            "font-family": [{
                font: [co]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", G]
            }],
            "line-clamp": [{
                "line-clamp": ["none", wi, vu]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", ln, G]
            }],
            "list-image": [{
                "list-image": ["none", G]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", G]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [m]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [m]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...$(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", ln, Mn]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", ln, G]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: I()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", G]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", G]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [m]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...Q(), gE]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", mE]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, vE]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [x]
            }],
            "gradient-via-pos": [{
                via: [x]
            }],
            "gradient-to-pos": [{
                to: [x]
            }],
            "gradient-from": [{
                from: [h]
            }],
            "gradient-via": [{
                via: [h]
            }],
            "gradient-to": [{
                to: [h]
            }],
            rounded: [{
                rounded: [o]
            }],
            "rounded-s": [{
                "rounded-s": [o]
            }],
            "rounded-e": [{
                "rounded-e": [o]
            }],
            "rounded-t": [{
                "rounded-t": [o]
            }],
            "rounded-r": [{
                "rounded-r": [o]
            }],
            "rounded-b": [{
                "rounded-b": [o]
            }],
            "rounded-l": [{
                "rounded-l": [o]
            }],
            "rounded-ss": [{
                "rounded-ss": [o]
            }],
            "rounded-se": [{
                "rounded-se": [o]
            }],
            "rounded-ee": [{
                "rounded-ee": [o]
            }],
            "rounded-es": [{
                "rounded-es": [o]
            }],
            "rounded-tl": [{
                "rounded-tl": [o]
            }],
            "rounded-tr": [{
                "rounded-tr": [o]
            }],
            "rounded-br": [{
                "rounded-br": [o]
            }],
            "rounded-bl": [{
                "rounded-bl": [o]
            }],
            "border-w": [{
                border: [a]
            }],
            "border-w-x": [{
                "border-x": [a]
            }],
            "border-w-y": [{
                "border-y": [a]
            }],
            "border-w-s": [{
                "border-s": [a]
            }],
            "border-w-e": [{
                "border-e": [a]
            }],
            "border-w-t": [{
                "border-t": [a]
            }],
            "border-w-r": [{
                "border-r": [a]
            }],
            "border-w-b": [{
                "border-b": [a]
            }],
            "border-w-l": [{
                "border-l": [a]
            }],
            "border-opacity": [{
                "border-opacity": [m]
            }],
            "border-style": [{
                border: [...$(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [a]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [a]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [m]
            }],
            "divide-style": [{
                divide: $()
            }],
            "border-color": [{
                border: [i]
            }],
            "border-color-x": [{
                "border-x": [i]
            }],
            "border-color-y": [{
                "border-y": [i]
            }],
            "border-color-s": [{
                "border-s": [i]
            }],
            "border-color-e": [{
                "border-e": [i]
            }],
            "border-color-t": [{
                "border-t": [i]
            }],
            "border-color-r": [{
                "border-r": [i]
            }],
            "border-color-b": [{
                "border-b": [i]
            }],
            "border-color-l": [{
                "border-l": [i]
            }],
            "divide-color": [{
                divide: [i]
            }],
            "outline-style": [{
                outline: ["", ...$()]
            }],
            "outline-offset": [{
                "outline-offset": [ln, G]
            }],
            "outline-w": [{
                outline: [ln, Mn]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: K()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [m]
            }],
            "ring-offset-w": [{
                "ring-offset": [ln, Mn]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", jn, xE]
            }],
            "shadow-color": [{
                shadow: [co]
            }],
            opacity: [{
                opacity: [m]
            }],
            "mix-blend": [{
                "mix-blend": [...U(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": U()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [l]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", jn, G]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [c]
            }],
            invert: [{
                invert: [d]
            }],
            saturate: [{
                saturate: [y]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [l]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [c]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [d]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [m]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [y]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [s]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [s]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [s]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", G]
            }],
            duration: [{
                duration: B()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", G]
            }],
            delay: [{
                delay: B()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", G]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [b]
            }],
            "scale-x": [{
                "scale-x": [b]
            }],
            "scale-y": [{
                "scale-y": [b]
            }],
            rotate: [{
                rotate: [uo, G]
            }],
            "translate-x": [{
                "translate-x": [P]
            }],
            "translate-y": [{
                "translate-y": [P]
            }],
            "skew-x": [{
                "skew-x": [T]
            }],
            "skew-y": [{
                "skew-y": [T]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", G]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", G]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": I()
            }],
            "scroll-mx": [{
                "scroll-mx": I()
            }],
            "scroll-my": [{
                "scroll-my": I()
            }],
            "scroll-ms": [{
                "scroll-ms": I()
            }],
            "scroll-me": [{
                "scroll-me": I()
            }],
            "scroll-mt": [{
                "scroll-mt": I()
            }],
            "scroll-mr": [{
                "scroll-mr": I()
            }],
            "scroll-mb": [{
                "scroll-mb": I()
            }],
            "scroll-ml": [{
                "scroll-ml": I()
            }],
            "scroll-p": [{
                "scroll-p": I()
            }],
            "scroll-px": [{
                "scroll-px": I()
            }],
            "scroll-py": [{
                "scroll-py": I()
            }],
            "scroll-ps": [{
                "scroll-ps": I()
            }],
            "scroll-pe": [{
                "scroll-pe": I()
            }],
            "scroll-pt": [{
                "scroll-pt": I()
            }],
            "scroll-pr": [{
                "scroll-pr": I()
            }],
            "scroll-pb": [{
                "scroll-pb": I()
            }],
            "scroll-pl": [{
                "scroll-pl": I()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", G]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [ln, Mn, vu]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , TE = oE(CE);
function ht(...e) {
    return TE(A0(e))
}
const EE = TT
  , B0 = S.forwardRef( ({className: e, ...t}, n) => g.jsx(S0, {
    ref: n,
    className: ht("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
B0.displayName = S0.displayName;
const PE = N0("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , $0 = S.forwardRef( ({className: e, variant: t, ...n}, r) => g.jsx(b0, {
    ref: r,
    className: ht(PE({
        variant: t
    }), e),
    ...n
}));
$0.displayName = b0.displayName;
const kE = S.forwardRef( ({className: e, ...t}, n) => g.jsx(E0, {
    ref: n,
    className: ht("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
kE.displayName = E0.displayName;
const U0 = S.forwardRef( ({className: e, ...t}, n) => g.jsx(P0, {
    ref: n,
    className: ht("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: g.jsx(L0, {
        className: "h-4 w-4"
    })
}));
U0.displayName = P0.displayName;
const W0 = S.forwardRef( ({className: e, ...t}, n) => g.jsx(C0, {
    ref: n,
    className: ht("text-sm font-semibold", e),
    ...t
}));
W0.displayName = C0.displayName;
const H0 = S.forwardRef( ({className: e, ...t}, n) => g.jsx(T0, {
    ref: n,
    className: ht("text-sm opacity-90", e),
    ...t
}));
H0.displayName = T0.displayName;
function AE() {
    const {toasts: e} = DC();
    return g.jsxs(EE, {
        children: [e.map(function({id: t, title: n, description: r, action: i, ...o}) {
            return g.jsxs($0, {
                ...o,
                children: [g.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && g.jsx(W0, {
                        children: n
                    }), r && g.jsx(H0, {
                        children: r
                    })]
                }), i, g.jsx(U0, {})]
            }, t)
        }), g.jsx(B0, {})]
    })
}
var Fp = ["light", "dark"]
  , NE = "(prefers-color-scheme: dark)"
  , RE = S.createContext(void 0)
  , ME = {
    setTheme: e => {}
    ,
    themes: []
}
  , jE = () => {
    var e;
    return (e = S.useContext(RE)) != null ? e : ME
}
;
S.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: i, defaultTheme: o, value: s, attrs: a, nonce: l}) => {
    let u = o === "system"
      , c = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${a.map(x => `'${x}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , d = i ? Fp.includes(o) && o ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${o}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , f = (x, v=!1, w=!0) => {
        let m = s ? s[x] : x
          , p = v ? x + "|| ''" : `'${m}'`
          , y = "";
        return i && w && !v && Fp.includes(x) && (y += `d.style.colorScheme = '${x}';`),
        n === "class" ? v || m ? y += `c.add(${p})` : y += "null" : m && (y += `d[s](n,${p})`),
        y
    }
      , h = e ? `!function(){${c}${f(e)}}()` : r ? `!function(){try{${c}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${NE}',m=window.matchMedia(t);if(m.media!==t||m.matches){${f("dark")}}else{${f("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + f(o, !1, !1) + "}"}${d}}catch(e){}}()` : `!function(){try{${c}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${f(s ? "x[e]" : "e", !0)}}else{${f(o, !1, !1)};}${d}}catch(t){}}();`;
    return S.createElement("script", {
        nonce: l,
        dangerouslySetInnerHTML: {
            __html: h
        }
    })
}
);
var DE = e => {
    switch (e) {
    case "success":
        return IE;
    case "info":
        return VE;
    case "warning":
        return _E;
    case "error":
        return FE;
    default:
        return null
    }
}
  , OE = Array(12).fill(0)
  , LE = ({visible: e, className: t}) => R.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, R.createElement("div", {
    className: "sonner-spinner"
}, OE.map( (n, r) => R.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , IE = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , _E = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , VE = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , FE = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , zE = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, R.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), R.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , BE = () => {
    let[e,t] = R.useState(document.hidden);
    return R.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , _c = 1
  , $E = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , i = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : _c++
              , o = this.toasts.find(a => a.id === i)
              , s = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(i) && this.dismissedToasts.delete(i),
            o ? this.toasts = this.toasts.map(a => a.id === i ? (this.publish({
                ...a,
                ...e,
                id: i,
                title: n
            }),
            {
                ...a,
                ...e,
                id: i,
                dismissible: s,
                title: n
            }) : a) : this.addToast({
                title: n,
                ...r,
                dismissible: s,
                id: i
            }),
            i
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), i = n !== void 0, o, s = r.then(async l => {
                if (o = ["resolve", l],
                R.isValidElement(l))
                    i = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: l
                    });
                else if (WE(l) && !l.ok) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${l.status}`) : t.error
                      , c = typeof t.description == "function" ? await t.description(`HTTP error! status: ${l.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                } else if (t.success !== void 0) {
                    i = !1;
                    let u = typeof t.success == "function" ? await t.success(l) : t.success
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: c
                    })
                }
            }
            ).catch(async l => {
                if (o = ["reject", l],
                t.error !== void 0) {
                    i = !1;
                    let u = typeof t.error == "function" ? await t.error(l) : t.error
                      , c = typeof t.description == "function" ? await t.description(l) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: c
                    })
                }
            }
            ).finally( () => {
                var l;
                i && (this.dismiss(n),
                n = void 0),
                (l = t.finally) == null || l.call(t)
            }
            ), a = () => new Promise( (l, u) => s.then( () => o[0] === "reject" ? u(o[1]) : l(o[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: a
            } : Object.assign(n, {
                unwrap: a
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || _c++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , qe = new $E
  , UE = (e, t) => {
    let n = (t == null ? void 0 : t.id) || _c++;
    return qe.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , WE = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , HE = UE
  , KE = () => qe.toasts
  , GE = () => qe.getActiveToasts();
Object.assign(HE, {
    success: qe.success,
    info: qe.info,
    warning: qe.warning,
    error: qe.error,
    custom: qe.custom,
    message: qe.message,
    promise: qe.promise,
    dismiss: qe.dismiss,
    loading: qe.loading
}, {
    getHistory: KE,
    getToasts: GE
});
function QE(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
QE(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Bs(e) {
    return e.label !== void 0
}
var YE = 3
  , qE = "32px"
  , XE = "16px"
  , zp = 4e3
  , ZE = 356
  , JE = 14
  , eP = 20
  , tP = 200;
function Nt(...e) {
    return e.filter(Boolean).join(" ")
}
function nP(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var rP = e => {
    var t, n, r, i, o, s, a, l, u, c, d;
    let {invert: f, toast: h, unstyled: x, interacting: v, setHeights: w, visibleToasts: m, heights: p, index: y, toasts: b, expanded: C, removeToast: T, defaultRichColors: E, closeButton: P, style: M, cancelButtonStyle: j, actionButtonStyle: z, className: I="", descriptionClassName: K="", duration: L, position: Q, gap: $, loadingIcon: U, expandByDefault: k, classNames: A, icons: O, closeButtonAriaLabel: B="Close toast", pauseWhenPageIsHidden: F} = e
      , [Y,X] = R.useState(null)
      , [Se,Oe] = R.useState(null)
      , [ee,Ur] = R.useState(!1)
      , [Tn,pr] = R.useState(!1)
      , [En,Wr] = R.useState(!1)
      , [Pn,vs] = R.useState(!1)
      , [Vl,xs] = R.useState(!1)
      , [Fl,Ji] = R.useState(0)
      , [Hr,hh] = R.useState(0)
      , eo = R.useRef(h.duration || L || zp)
      , ph = R.useRef(null)
      , mr = R.useRef(null)
      , G1 = y === 0
      , Q1 = y + 1 <= m
      , pt = h.type
      , Kr = h.dismissible !== !1
      , Y1 = h.className || ""
      , q1 = h.descriptionClassName || ""
      , ws = R.useMemo( () => p.findIndex(W => W.toastId === h.id) || 0, [p, h.id])
      , X1 = R.useMemo( () => {
        var W;
        return (W = h.closeButton) != null ? W : P
    }
    , [h.closeButton, P])
      , mh = R.useMemo( () => h.duration || L || zp, [h.duration, L])
      , zl = R.useRef(0)
      , Gr = R.useRef(0)
      , gh = R.useRef(0)
      , Qr = R.useRef(null)
      , [Z1,J1] = Q.split("-")
      , yh = R.useMemo( () => p.reduce( (W, ne, ue) => ue >= ws ? W : W + ne.height, 0), [p, ws])
      , vh = BE()
      , eS = h.invert || f
      , Bl = pt === "loading";
    Gr.current = R.useMemo( () => ws * $ + yh, [ws, yh]),
    R.useEffect( () => {
        eo.current = mh
    }
    , [mh]),
    R.useEffect( () => {
        Ur(!0)
    }
    , []),
    R.useEffect( () => {
        let W = mr.current;
        if (W) {
            let ne = W.getBoundingClientRect().height;
            return hh(ne),
            w(ue => [{
                toastId: h.id,
                height: ne,
                position: h.position
            }, ...ue]),
            () => w(ue => ue.filter(Et => Et.toastId !== h.id))
        }
    }
    , [w, h.id]),
    R.useLayoutEffect( () => {
        if (!ee)
            return;
        let W = mr.current
          , ne = W.style.height;
        W.style.height = "auto";
        let ue = W.getBoundingClientRect().height;
        W.style.height = ne,
        hh(ue),
        w(Et => Et.find(Pt => Pt.toastId === h.id) ? Et.map(Pt => Pt.toastId === h.id ? {
            ...Pt,
            height: ue
        } : Pt) : [{
            toastId: h.id,
            height: ue,
            position: h.position
        }, ...Et])
    }
    , [ee, h.title, h.description, w, h.id]);
    let kn = R.useCallback( () => {
        pr(!0),
        Ji(Gr.current),
        w(W => W.filter(ne => ne.toastId !== h.id)),
        setTimeout( () => {
            T(h)
        }
        , tP)
    }
    , [h, T, w, Gr]);
    R.useEffect( () => {
        if (h.promise && pt === "loading" || h.duration === 1 / 0 || h.type === "loading")
            return;
        let W;
        return C || v || F && vh ? ( () => {
            if (gh.current < zl.current) {
                let ne = new Date().getTime() - zl.current;
                eo.current = eo.current - ne
            }
            gh.current = new Date().getTime()
        }
        )() : eo.current !== 1 / 0 && (zl.current = new Date().getTime(),
        W = setTimeout( () => {
            var ne;
            (ne = h.onAutoClose) == null || ne.call(h, h),
            kn()
        }
        , eo.current)),
        () => clearTimeout(W)
    }
    , [C, v, h, pt, F, vh, kn]),
    R.useEffect( () => {
        h.delete && kn()
    }
    , [kn, h.delete]);
    function tS() {
        var W, ne, ue;
        return O != null && O.loading ? R.createElement("div", {
            className: Nt(A == null ? void 0 : A.loader, (W = h == null ? void 0 : h.classNames) == null ? void 0 : W.loader, "sonner-loader"),
            "data-visible": pt === "loading"
        }, O.loading) : U ? R.createElement("div", {
            className: Nt(A == null ? void 0 : A.loader, (ne = h == null ? void 0 : h.classNames) == null ? void 0 : ne.loader, "sonner-loader"),
            "data-visible": pt === "loading"
        }, U) : R.createElement(LE, {
            className: Nt(A == null ? void 0 : A.loader, (ue = h == null ? void 0 : h.classNames) == null ? void 0 : ue.loader),
            visible: pt === "loading"
        })
    }
    return R.createElement("li", {
        tabIndex: 0,
        ref: mr,
        className: Nt(I, Y1, A == null ? void 0 : A.toast, (t = h == null ? void 0 : h.classNames) == null ? void 0 : t.toast, A == null ? void 0 : A.default, A == null ? void 0 : A[pt], (n = h == null ? void 0 : h.classNames) == null ? void 0 : n[pt]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = h.richColors) != null ? r : E,
        "data-styled": !(h.jsx || h.unstyled || x),
        "data-mounted": ee,
        "data-promise": !!h.promise,
        "data-swiped": Vl,
        "data-removed": Tn,
        "data-visible": Q1,
        "data-y-position": Z1,
        "data-x-position": J1,
        "data-index": y,
        "data-front": G1,
        "data-swiping": En,
        "data-dismissible": Kr,
        "data-type": pt,
        "data-invert": eS,
        "data-swipe-out": Pn,
        "data-swipe-direction": Se,
        "data-expanded": !!(C || k && ee),
        style: {
            "--index": y,
            "--toasts-before": y,
            "--z-index": b.length - y,
            "--offset": `${Tn ? Fl : Gr.current}px`,
            "--initial-height": k ? "auto" : `${Hr}px`,
            ...M,
            ...h.style
        },
        onDragEnd: () => {
            Wr(!1),
            X(null),
            Qr.current = null
        }
        ,
        onPointerDown: W => {
            Bl || !Kr || (ph.current = new Date,
            Ji(Gr.current),
            W.target.setPointerCapture(W.pointerId),
            W.target.tagName !== "BUTTON" && (Wr(!0),
            Qr.current = {
                x: W.clientX,
                y: W.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var W, ne, ue, Et;
            if (Pn || !Kr)
                return;
            Qr.current = null;
            let Pt = Number(((W = mr.current) == null ? void 0 : W.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , An = Number(((ne = mr.current) == null ? void 0 : ne.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , gr = new Date().getTime() - ((ue = ph.current) == null ? void 0 : ue.getTime())
              , kt = Y === "x" ? Pt : An
              , Nn = Math.abs(kt) / gr;
            if (Math.abs(kt) >= eP || Nn > .11) {
                Ji(Gr.current),
                (Et = h.onDismiss) == null || Et.call(h, h),
                Oe(Y === "x" ? Pt > 0 ? "right" : "left" : An > 0 ? "down" : "up"),
                kn(),
                vs(!0),
                xs(!1);
                return
            }
            Wr(!1),
            X(null)
        }
        ,
        onPointerMove: W => {
            var ne, ue, Et, Pt;
            if (!Qr.current || !Kr || ((ne = window.getSelection()) == null ? void 0 : ne.toString().length) > 0)
                return;
            let An = W.clientY - Qr.current.y
              , gr = W.clientX - Qr.current.x
              , kt = (ue = e.swipeDirections) != null ? ue : nP(Q);
            !Y && (Math.abs(gr) > 1 || Math.abs(An) > 1) && X(Math.abs(gr) > Math.abs(An) ? "x" : "y");
            let Nn = {
                x: 0,
                y: 0
            };
            Y === "y" ? (kt.includes("top") || kt.includes("bottom")) && (kt.includes("top") && An < 0 || kt.includes("bottom") && An > 0) && (Nn.y = An) : Y === "x" && (kt.includes("left") || kt.includes("right")) && (kt.includes("left") && gr < 0 || kt.includes("right") && gr > 0) && (Nn.x = gr),
            (Math.abs(Nn.x) > 0 || Math.abs(Nn.y) > 0) && xs(!0),
            (Et = mr.current) == null || Et.style.setProperty("--swipe-amount-x", `${Nn.x}px`),
            (Pt = mr.current) == null || Pt.style.setProperty("--swipe-amount-y", `${Nn.y}px`)
        }
    }, X1 && !h.jsx ? R.createElement("button", {
        "aria-label": B,
        "data-disabled": Bl,
        "data-close-button": !0,
        onClick: Bl || !Kr ? () => {}
        : () => {
            var W;
            kn(),
            (W = h.onDismiss) == null || W.call(h, h)
        }
        ,
        className: Nt(A == null ? void 0 : A.closeButton, (i = h == null ? void 0 : h.classNames) == null ? void 0 : i.closeButton)
    }, (o = O == null ? void 0 : O.close) != null ? o : zE) : null, h.jsx || S.isValidElement(h.title) ? h.jsx ? h.jsx : typeof h.title == "function" ? h.title() : h.title : R.createElement(R.Fragment, null, pt || h.icon || h.promise ? R.createElement("div", {
        "data-icon": "",
        className: Nt(A == null ? void 0 : A.icon, (s = h == null ? void 0 : h.classNames) == null ? void 0 : s.icon)
    }, h.promise || h.type === "loading" && !h.icon ? h.icon || tS() : null, h.type !== "loading" ? h.icon || (O == null ? void 0 : O[pt]) || DE(pt) : null) : null, R.createElement("div", {
        "data-content": "",
        className: Nt(A == null ? void 0 : A.content, (a = h == null ? void 0 : h.classNames) == null ? void 0 : a.content)
    }, R.createElement("div", {
        "data-title": "",
        className: Nt(A == null ? void 0 : A.title, (l = h == null ? void 0 : h.classNames) == null ? void 0 : l.title)
    }, typeof h.title == "function" ? h.title() : h.title), h.description ? R.createElement("div", {
        "data-description": "",
        className: Nt(K, q1, A == null ? void 0 : A.description, (u = h == null ? void 0 : h.classNames) == null ? void 0 : u.description)
    }, typeof h.description == "function" ? h.description() : h.description) : null), S.isValidElement(h.cancel) ? h.cancel : h.cancel && Bs(h.cancel) ? R.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: h.cancelButtonStyle || j,
        onClick: W => {
            var ne, ue;
            Bs(h.cancel) && Kr && ((ue = (ne = h.cancel).onClick) == null || ue.call(ne, W),
            kn())
        }
        ,
        className: Nt(A == null ? void 0 : A.cancelButton, (c = h == null ? void 0 : h.classNames) == null ? void 0 : c.cancelButton)
    }, h.cancel.label) : null, S.isValidElement(h.action) ? h.action : h.action && Bs(h.action) ? R.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: h.actionButtonStyle || z,
        onClick: W => {
            var ne, ue;
            Bs(h.action) && ((ue = (ne = h.action).onClick) == null || ue.call(ne, W),
            !W.defaultPrevented && kn())
        }
        ,
        className: Nt(A == null ? void 0 : A.actionButton, (d = h == null ? void 0 : h.classNames) == null ? void 0 : d.actionButton)
    }, h.action.label) : null))
}
;
function Bp() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function iP(e, t) {
    let n = {};
    return [e, t].forEach( (r, i) => {
        let o = i === 1
          , s = o ? "--mobile-offset" : "--offset"
          , a = o ? XE : qE;
        function l(u) {
            ["top", "right", "bottom", "left"].forEach(c => {
                n[`${s}-${c}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? l(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${s}-${u}`] = a : n[`${s}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : l(a)
    }
    ),
    n
}
var oP = S.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: i=["altKey", "KeyT"], expand: o, closeButton: s, className: a, offset: l, mobileOffset: u, theme: c="light", richColors: d, duration: f, style: h, visibleToasts: x=YE, toastOptions: v, dir: w=Bp(), gap: m=JE, loadingIcon: p, icons: y, containerAriaLabel: b="Notifications", pauseWhenPageIsHidden: C} = e
      , [T,E] = R.useState([])
      , P = R.useMemo( () => Array.from(new Set([r].concat(T.filter(F => F.position).map(F => F.position)))), [T, r])
      , [M,j] = R.useState([])
      , [z,I] = R.useState(!1)
      , [K,L] = R.useState(!1)
      , [Q,$] = R.useState(c !== "system" ? c : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , U = R.useRef(null)
      , k = i.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , A = R.useRef(null)
      , O = R.useRef(!1)
      , B = R.useCallback(F => {
        E(Y => {
            var X;
            return (X = Y.find(Se => Se.id === F.id)) != null && X.delete || qe.dismiss(F.id),
            Y.filter( ({id: Se}) => Se !== F.id)
        }
        )
    }
    , []);
    return R.useEffect( () => qe.subscribe(F => {
        if (F.dismiss) {
            E(Y => Y.map(X => X.id === F.id ? {
                ...X,
                delete: !0
            } : X));
            return
        }
        setTimeout( () => {
            Zv.flushSync( () => {
                E(Y => {
                    let X = Y.findIndex(Se => Se.id === F.id);
                    return X !== -1 ? [...Y.slice(0, X), {
                        ...Y[X],
                        ...F
                    }, ...Y.slice(X + 1)] : [F, ...Y]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    R.useEffect( () => {
        if (c !== "system") {
            $(c);
            return
        }
        if (c === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? $("dark") : $("light")),
        typeof window > "u")
            return;
        let F = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            F.addEventListener("change", ({matches: Y}) => {
                $(Y ? "dark" : "light")
            }
            )
        } catch {
            F.addListener( ({matches: X}) => {
                try {
                    $(X ? "dark" : "light")
                } catch (Se) {
                    console.error(Se)
                }
            }
            )
        }
    }
    , [c]),
    R.useEffect( () => {
        T.length <= 1 && I(!1)
    }
    , [T]),
    R.useEffect( () => {
        let F = Y => {
            var X, Se;
            i.every(Oe => Y[Oe] || Y.code === Oe) && (I(!0),
            (X = U.current) == null || X.focus()),
            Y.code === "Escape" && (document.activeElement === U.current || (Se = U.current) != null && Se.contains(document.activeElement)) && I(!1)
        }
        ;
        return document.addEventListener("keydown", F),
        () => document.removeEventListener("keydown", F)
    }
    , [i]),
    R.useEffect( () => {
        if (U.current)
            return () => {
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null,
                O.current = !1)
            }
    }
    , [U.current]),
    R.createElement("section", {
        ref: t,
        "aria-label": `${b} ${k}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, P.map( (F, Y) => {
        var X;
        let[Se,Oe] = F.split("-");
        return T.length ? R.createElement("ol", {
            key: F,
            dir: w === "auto" ? Bp() : w,
            tabIndex: -1,
            ref: U,
            className: a,
            "data-sonner-toaster": !0,
            "data-theme": Q,
            "data-y-position": Se,
            "data-lifted": z && T.length > 1 && !o,
            "data-x-position": Oe,
            style: {
                "--front-toast-height": `${((X = M[0]) == null ? void 0 : X.height) || 0}px`,
                "--width": `${ZE}px`,
                "--gap": `${m}px`,
                ...h,
                ...iP(l, u)
            },
            onBlur: ee => {
                O.current && !ee.currentTarget.contains(ee.relatedTarget) && (O.current = !1,
                A.current && (A.current.focus({
                    preventScroll: !0
                }),
                A.current = null))
            }
            ,
            onFocus: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || O.current || (O.current = !0,
                A.current = ee.relatedTarget)
            }
            ,
            onMouseEnter: () => I(!0),
            onMouseMove: () => I(!0),
            onMouseLeave: () => {
                K || I(!1)
            }
            ,
            onDragEnd: () => I(!1),
            onPointerDown: ee => {
                ee.target instanceof HTMLElement && ee.target.dataset.dismissible === "false" || L(!0)
            }
            ,
            onPointerUp: () => L(!1)
        }, T.filter(ee => !ee.position && Y === 0 || ee.position === F).map( (ee, Ur) => {
            var Tn, pr;
            return R.createElement(rP, {
                key: ee.id,
                icons: y,
                index: Ur,
                toast: ee,
                defaultRichColors: d,
                duration: (Tn = v == null ? void 0 : v.duration) != null ? Tn : f,
                className: v == null ? void 0 : v.className,
                descriptionClassName: v == null ? void 0 : v.descriptionClassName,
                invert: n,
                visibleToasts: x,
                closeButton: (pr = v == null ? void 0 : v.closeButton) != null ? pr : s,
                interacting: K,
                position: F,
                style: v == null ? void 0 : v.style,
                unstyled: v == null ? void 0 : v.unstyled,
                classNames: v == null ? void 0 : v.classNames,
                cancelButtonStyle: v == null ? void 0 : v.cancelButtonStyle,
                actionButtonStyle: v == null ? void 0 : v.actionButtonStyle,
                removeToast: B,
                toasts: T.filter(En => En.position == ee.position),
                heights: M.filter(En => En.position == ee.position),
                setHeights: j,
                expandByDefault: o,
                gap: m,
                loadingIcon: p,
                expanded: z,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const sP = ({...e}) => {
    const {theme: t="system"} = jE();
    return g.jsx(oP, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
;
var aP = bd[" useId ".trim().toString()] || ( () => {}
)
  , lP = 0;
function K0(e) {
    const [t,n] = S.useState(aP());
    return rn( () => {
        n(r => r ?? String(lP++))
    }
    , [e]),
    t ? `radix-${t}` : ""
}
const uP = ["top", "right", "bottom", "left"]
  , ar = Math.min
  , ot = Math.max
  , Fa = Math.round
  , $s = Math.floor
  , tn = e => ({
    x: e,
    y: e
})
  , cP = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , dP = {
    start: "end",
    end: "start"
};
function Vc(e, t, n) {
    return ot(e, ar(t, n))
}
function wn(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Sn(e) {
    return e.split("-")[0]
}
function Qi(e) {
    return e.split("-")[1]
}
function Sf(e) {
    return e === "x" ? "y" : "x"
}
function bf(e) {
    return e === "y" ? "height" : "width"
}
const fP = new Set(["top", "bottom"]);
function Zt(e) {
    return fP.has(Sn(e)) ? "y" : "x"
}
function Cf(e) {
    return Sf(Zt(e))
}
function hP(e, t, n) {
    n === void 0 && (n = !1);
    const r = Qi(e)
      , i = Cf(e)
      , o = bf(i);
    let s = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[o] > t.floating[o] && (s = za(s)),
    [s, za(s)]
}
function pP(e) {
    const t = za(e);
    return [Fc(e), t, Fc(t)]
}
function Fc(e) {
    return e.replace(/start|end/g, t => dP[t])
}
const $p = ["left", "right"]
  , Up = ["right", "left"]
  , mP = ["top", "bottom"]
  , gP = ["bottom", "top"];
function yP(e, t, n) {
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? Up : $p : t ? $p : Up;
    case "left":
    case "right":
        return t ? mP : gP;
    default:
        return []
    }
}
function vP(e, t, n, r) {
    const i = Qi(e);
    let o = yP(Sn(e), n === "start", r);
    return i && (o = o.map(s => s + "-" + i),
    t && (o = o.concat(o.map(Fc)))),
    o
}
function za(e) {
    return e.replace(/left|right|bottom|top/g, t => cP[t])
}
function xP(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function G0(e) {
    return typeof e != "number" ? xP(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function Ba(e) {
    const {x: t, y: n, width: r, height: i} = e;
    return {
        width: r,
        height: i,
        top: n,
        left: t,
        right: t + r,
        bottom: n + i,
        x: t,
        y: n
    }
}
function Wp(e, t, n) {
    let {reference: r, floating: i} = e;
    const o = Zt(t)
      , s = Cf(t)
      , a = bf(s)
      , l = Sn(t)
      , u = o === "y"
      , c = r.x + r.width / 2 - i.width / 2
      , d = r.y + r.height / 2 - i.height / 2
      , f = r[a] / 2 - i[a] / 2;
    let h;
    switch (l) {
    case "top":
        h = {
            x: c,
            y: r.y - i.height
        };
        break;
    case "bottom":
        h = {
            x: c,
            y: r.y + r.height
        };
        break;
    case "right":
        h = {
            x: r.x + r.width,
            y: d
        };
        break;
    case "left":
        h = {
            x: r.x - i.width,
            y: d
        };
        break;
    default:
        h = {
            x: r.x,
            y: r.y
        }
    }
    switch (Qi(t)) {
    case "start":
        h[s] -= f * (n && u ? -1 : 1);
        break;
    case "end":
        h[s] += f * (n && u ? -1 : 1);
        break
    }
    return h
}
const wP = async (e, t, n) => {
    const {placement: r="bottom", strategy: i="absolute", middleware: o=[], platform: s} = n
      , a = o.filter(Boolean)
      , l = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({
        reference: e,
        floating: t,
        strategy: i
    })
      , {x: c, y: d} = Wp(u, r, l)
      , f = r
      , h = {}
      , x = 0;
    for (let v = 0; v < a.length; v++) {
        const {name: w, fn: m} = a[v]
          , {x: p, y, data: b, reset: C} = await m({
            x: c,
            y: d,
            initialPlacement: r,
            placement: f,
            strategy: i,
            middlewareData: h,
            rects: u,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        c = p ?? c,
        d = y ?? d,
        h = {
            ...h,
            [w]: {
                ...h[w],
                ...b
            }
        },
        C && x <= 50 && (x++,
        typeof C == "object" && (C.placement && (f = C.placement),
        C.rects && (u = C.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: i
        }) : C.rects),
        {x: c, y: d} = Wp(u, f, l)),
        v = -1)
    }
    return {
        x: c,
        y: d,
        placement: f,
        strategy: i,
        middlewareData: h
    }
}
;
async function Yo(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: i, platform: o, rects: s, elements: a, strategy: l} = e
      , {boundary: u="clippingAncestors", rootBoundary: c="viewport", elementContext: d="floating", altBoundary: f=!1, padding: h=0} = wn(t, e)
      , x = G0(h)
      , w = a[f ? d === "floating" ? "reference" : "floating" : d]
      , m = Ba(await o.getClippingRect({
        element: (n = await (o.isElement == null ? void 0 : o.isElement(w))) == null || n ? w : w.contextElement || await (o.getDocumentElement == null ? void 0 : o.getDocumentElement(a.floating)),
        boundary: u,
        rootBoundary: c,
        strategy: l
    }))
      , p = d === "floating" ? {
        x: r,
        y: i,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference
      , y = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(a.floating))
      , b = await (o.isElement == null ? void 0 : o.isElement(y)) ? await (o.getScale == null ? void 0 : o.getScale(y)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = Ba(o.convertOffsetParentRelativeRectToViewportRelativeRect ? await o.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: a,
        rect: p,
        offsetParent: y,
        strategy: l
    }) : p);
    return {
        top: (m.top - C.top + x.top) / b.y,
        bottom: (C.bottom - m.bottom + x.bottom) / b.y,
        left: (m.left - C.left + x.left) / b.x,
        right: (C.right - m.right + x.right) / b.x
    }
}
const SP = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: i, rects: o, platform: s, elements: a, middlewareData: l} = t
          , {element: u, padding: c=0} = wn(e, t) || {};
        if (u == null)
            return {};
        const d = G0(c)
          , f = {
            x: n,
            y: r
        }
          , h = Cf(i)
          , x = bf(h)
          , v = await s.getDimensions(u)
          , w = h === "y"
          , m = w ? "top" : "left"
          , p = w ? "bottom" : "right"
          , y = w ? "clientHeight" : "clientWidth"
          , b = o.reference[x] + o.reference[h] - f[h] - o.floating[x]
          , C = f[h] - o.reference[h]
          , T = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let E = T ? T[y] : 0;
        (!E || !await (s.isElement == null ? void 0 : s.isElement(T))) && (E = a.floating[y] || o.floating[x]);
        const P = b / 2 - C / 2
          , M = E / 2 - v[x] / 2 - 1
          , j = ar(d[m], M)
          , z = ar(d[p], M)
          , I = j
          , K = E - v[x] - z
          , L = E / 2 - v[x] / 2 + P
          , Q = Vc(I, L, K)
          , $ = !l.arrow && Qi(i) != null && L !== Q && o.reference[x] / 2 - (L < I ? j : z) - v[x] / 2 < 0
          , U = $ ? L < I ? L - I : L - K : 0;
        return {
            [h]: f[h] + U,
            data: {
                [h]: Q,
                centerOffset: L - Q - U,
                ...$ && {
                    alignmentOffset: U
                }
            },
            reset: $
        }
    }
})
  , bP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, middlewareData: o, rects: s, initialPlacement: a, platform: l, elements: u} = t
              , {mainAxis: c=!0, crossAxis: d=!0, fallbackPlacements: f, fallbackStrategy: h="bestFit", fallbackAxisSideDirection: x="none", flipAlignment: v=!0, ...w} = wn(e, t);
            if ((n = o.arrow) != null && n.alignmentOffset)
                return {};
            const m = Sn(i)
              , p = Zt(a)
              , y = Sn(a) === a
              , b = await (l.isRTL == null ? void 0 : l.isRTL(u.floating))
              , C = f || (y || !v ? [za(a)] : pP(a))
              , T = x !== "none";
            !f && T && C.push(...vP(a, v, x, b));
            const E = [a, ...C]
              , P = await Yo(t, w)
              , M = [];
            let j = ((r = o.flip) == null ? void 0 : r.overflows) || [];
            if (c && M.push(P[m]),
            d) {
                const L = hP(i, s, b);
                M.push(P[L[0]], P[L[1]])
            }
            if (j = [...j, {
                placement: i,
                overflows: M
            }],
            !M.every(L => L <= 0)) {
                var z, I;
                const L = (((z = o.flip) == null ? void 0 : z.index) || 0) + 1
                  , Q = E[L];
                if (Q && (!(d === "alignment" ? p !== Zt(Q) : !1) || j.every(k => k.overflows[0] > 0 && Zt(k.placement) === p)))
                    return {
                        data: {
                            index: L,
                            overflows: j
                        },
                        reset: {
                            placement: Q
                        }
                    };
                let $ = (I = j.filter(U => U.overflows[0] <= 0).sort( (U, k) => U.overflows[1] - k.overflows[1])[0]) == null ? void 0 : I.placement;
                if (!$)
                    switch (h) {
                    case "bestFit":
                        {
                            var K;
                            const U = (K = j.filter(k => {
                                if (T) {
                                    const A = Zt(k.placement);
                                    return A === p || A === "y"
                                }
                                return !0
                            }
                            ).map(k => [k.placement, k.overflows.filter(A => A > 0).reduce( (A, O) => A + O, 0)]).sort( (k, A) => k[1] - A[1])[0]) == null ? void 0 : K[0];
                            U && ($ = U);
                            break
                        }
                    case "initialPlacement":
                        $ = a;
                        break
                    }
                if (i !== $)
                    return {
                        reset: {
                            placement: $
                        }
                    }
            }
            return {}
        }
    }
};
function Hp(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function Kp(e) {
    return uP.some(t => e[t] >= 0)
}
const CP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...i} = wn(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const o = await Yo(t, {
                        ...i,
                        elementContext: "reference"
                    })
                      , s = Hp(o, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: s,
                            referenceHidden: Kp(s)
                        }
                    }
                }
            case "escaped":
                {
                    const o = await Yo(t, {
                        ...i,
                        altBoundary: !0
                    })
                      , s = Hp(o, n.floating);
                    return {
                        data: {
                            escapedOffsets: s,
                            escaped: Kp(s)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
}
  , Q0 = new Set(["left", "top"]);
async function TP(e, t) {
    const {placement: n, platform: r, elements: i} = e
      , o = await (r.isRTL == null ? void 0 : r.isRTL(i.floating))
      , s = Sn(n)
      , a = Qi(n)
      , l = Zt(n) === "y"
      , u = Q0.has(s) ? -1 : 1
      , c = o && l ? -1 : 1
      , d = wn(t, e);
    let {mainAxis: f, crossAxis: h, alignmentAxis: x} = typeof d == "number" ? {
        mainAxis: d,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: d.mainAxis || 0,
        crossAxis: d.crossAxis || 0,
        alignmentAxis: d.alignmentAxis
    };
    return a && typeof x == "number" && (h = a === "end" ? x * -1 : x),
    l ? {
        x: h * c,
        y: f * u
    } : {
        x: f * u,
        y: h * c
    }
}
const EP = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: i, y: o, placement: s, middlewareData: a} = t
              , l = await TP(t, e);
            return s === ((n = a.offset) == null ? void 0 : n.placement) && (r = a.arrow) != null && r.alignmentOffset ? {} : {
                x: i + l.x,
                y: o + l.y,
                data: {
                    ...l,
                    placement: s
                }
            }
        }
    }
}
  , PP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: i} = t
              , {mainAxis: o=!0, crossAxis: s=!1, limiter: a={
                fn: w => {
                    let {x: m, y: p} = w;
                    return {
                        x: m,
                        y: p
                    }
                }
            }, ...l} = wn(e, t)
              , u = {
                x: n,
                y: r
            }
              , c = await Yo(t, l)
              , d = Zt(Sn(i))
              , f = Sf(d);
            let h = u[f]
              , x = u[d];
            if (o) {
                const w = f === "y" ? "top" : "left"
                  , m = f === "y" ? "bottom" : "right"
                  , p = h + c[w]
                  , y = h - c[m];
                h = Vc(p, h, y)
            }
            if (s) {
                const w = d === "y" ? "top" : "left"
                  , m = d === "y" ? "bottom" : "right"
                  , p = x + c[w]
                  , y = x - c[m];
                x = Vc(p, x, y)
            }
            const v = a.fn({
                ...t,
                [f]: h,
                [d]: x
            });
            return {
                ...v,
                data: {
                    x: v.x - n,
                    y: v.y - r,
                    enabled: {
                        [f]: o,
                        [d]: s
                    }
                }
            }
        }
    }
}
  , kP = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: i, rects: o, middlewareData: s} = t
              , {offset: a=0, mainAxis: l=!0, crossAxis: u=!0} = wn(e, t)
              , c = {
                x: n,
                y: r
            }
              , d = Zt(i)
              , f = Sf(d);
            let h = c[f]
              , x = c[d];
            const v = wn(a, t)
              , w = typeof v == "number" ? {
                mainAxis: v,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...v
            };
            if (l) {
                const y = f === "y" ? "height" : "width"
                  , b = o.reference[f] - o.floating[y] + w.mainAxis
                  , C = o.reference[f] + o.reference[y] - w.mainAxis;
                h < b ? h = b : h > C && (h = C)
            }
            if (u) {
                var m, p;
                const y = f === "y" ? "width" : "height"
                  , b = Q0.has(Sn(i))
                  , C = o.reference[d] - o.floating[y] + (b && ((m = s.offset) == null ? void 0 : m[d]) || 0) + (b ? 0 : w.crossAxis)
                  , T = o.reference[d] + o.reference[y] + (b ? 0 : ((p = s.offset) == null ? void 0 : p[d]) || 0) - (b ? w.crossAxis : 0);
                x < C ? x = C : x > T && (x = T)
            }
            return {
                [f]: h,
                [d]: x
            }
        }
    }
}
  , AP = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: i, rects: o, platform: s, elements: a} = t
              , {apply: l= () => {}
            , ...u} = wn(e, t)
              , c = await Yo(t, u)
              , d = Sn(i)
              , f = Qi(i)
              , h = Zt(i) === "y"
              , {width: x, height: v} = o.floating;
            let w, m;
            d === "top" || d === "bottom" ? (w = d,
            m = f === (await (s.isRTL == null ? void 0 : s.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (m = d,
            w = f === "end" ? "top" : "bottom");
            const p = v - c.top - c.bottom
              , y = x - c.left - c.right
              , b = ar(v - c[w], p)
              , C = ar(x - c[m], y)
              , T = !t.middlewareData.shift;
            let E = b
              , P = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (P = y),
            (r = t.middlewareData.shift) != null && r.enabled.y && (E = p),
            T && !f) {
                const j = ot(c.left, 0)
                  , z = ot(c.right, 0)
                  , I = ot(c.top, 0)
                  , K = ot(c.bottom, 0);
                h ? P = x - 2 * (j !== 0 || z !== 0 ? j + z : ot(c.left, c.right)) : E = v - 2 * (I !== 0 || K !== 0 ? I + K : ot(c.top, c.bottom))
            }
            await l({
                ...t,
                availableWidth: P,
                availableHeight: E
            });
            const M = await s.getDimensions(a.floating);
            return x !== M.width || v !== M.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function Sl() {
    return typeof window < "u"
}
function Yi(e) {
    return Y0(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function lt(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function an(e) {
    var t;
    return (t = (Y0(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function Y0(e) {
    return Sl() ? e instanceof Node || e instanceof lt(e).Node : !1
}
function $t(e) {
    return Sl() ? e instanceof Element || e instanceof lt(e).Element : !1
}
function on(e) {
    return Sl() ? e instanceof HTMLElement || e instanceof lt(e).HTMLElement : !1
}
function Gp(e) {
    return !Sl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof lt(e).ShadowRoot
}
const NP = new Set(["inline", "contents"]);
function hs(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: i} = Ut(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !NP.has(i)
}
const RP = new Set(["table", "td", "th"]);
function MP(e) {
    return RP.has(Yi(e))
}
const jP = [":popover-open", ":modal"];
function bl(e) {
    return jP.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
const DP = ["transform", "translate", "scale", "rotate", "perspective"]
  , OP = ["transform", "translate", "scale", "rotate", "perspective", "filter"]
  , LP = ["paint", "layout", "strict", "content"];
function Tf(e) {
    const t = Ef()
      , n = $t(e) ? Ut(e) : e;
    return DP.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || OP.some(r => (n.willChange || "").includes(r)) || LP.some(r => (n.contain || "").includes(r))
}
function IP(e) {
    let t = lr(e);
    for (; on(t) && !Fi(t); ) {
        if (Tf(t))
            return t;
        if (bl(t))
            return null;
        t = lr(t)
    }
    return null
}
function Ef() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const _P = new Set(["html", "body", "#document"]);
function Fi(e) {
    return _P.has(Yi(e))
}
function Ut(e) {
    return lt(e).getComputedStyle(e)
}
function Cl(e) {
    return $t(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function lr(e) {
    if (Yi(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || Gp(e) && e.host || an(e);
    return Gp(t) ? t.host : t
}
function q0(e) {
    const t = lr(e);
    return Fi(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : on(t) && hs(t) ? t : q0(t)
}
function qo(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const i = q0(e)
      , o = i === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , s = lt(i);
    if (o) {
        const a = zc(s);
        return t.concat(s, s.visualViewport || [], hs(i) ? i : [], a && n ? qo(a) : [])
    }
    return t.concat(i, qo(i, [], n))
}
function zc(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function X0(e) {
    const t = Ut(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const i = on(e)
      , o = i ? e.offsetWidth : n
      , s = i ? e.offsetHeight : r
      , a = Fa(n) !== o || Fa(r) !== s;
    return a && (n = o,
    r = s),
    {
        width: n,
        height: r,
        $: a
    }
}
function Pf(e) {
    return $t(e) ? e : e.contextElement
}
function Si(e) {
    const t = Pf(e);
    if (!on(t))
        return tn(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: i, $: o} = X0(t);
    let s = (o ? Fa(n.width) : n.width) / r
      , a = (o ? Fa(n.height) : n.height) / i;
    return (!s || !Number.isFinite(s)) && (s = 1),
    (!a || !Number.isFinite(a)) && (a = 1),
    {
        x: s,
        y: a
    }
}
const VP = tn(0);
function Z0(e) {
    const t = lt(e);
    return !Ef() || !t.visualViewport ? VP : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function FP(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== lt(e) ? !1 : t
}
function zr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const i = e.getBoundingClientRect()
      , o = Pf(e);
    let s = tn(1);
    t && (r ? $t(r) && (s = Si(r)) : s = Si(e));
    const a = FP(o, n, r) ? Z0(o) : tn(0);
    let l = (i.left + a.x) / s.x
      , u = (i.top + a.y) / s.y
      , c = i.width / s.x
      , d = i.height / s.y;
    if (o) {
        const f = lt(o)
          , h = r && $t(r) ? lt(r) : r;
        let x = f
          , v = zc(x);
        for (; v && r && h !== x; ) {
            const w = Si(v)
              , m = v.getBoundingClientRect()
              , p = Ut(v)
              , y = m.left + (v.clientLeft + parseFloat(p.paddingLeft)) * w.x
              , b = m.top + (v.clientTop + parseFloat(p.paddingTop)) * w.y;
            l *= w.x,
            u *= w.y,
            c *= w.x,
            d *= w.y,
            l += y,
            u += b,
            x = lt(v),
            v = zc(x)
        }
    }
    return Ba({
        width: c,
        height: d,
        x: l,
        y: u
    })
}
function kf(e, t) {
    const n = Cl(e).scrollLeft;
    return t ? t.left + n : zr(an(e)).left + n
}
function J0(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect()
      , i = r.left + t.scrollLeft - (n ? 0 : kf(e, r))
      , o = r.top + t.scrollTop;
    return {
        x: i,
        y: o
    }
}
function zP(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: i} = e;
    const o = i === "fixed"
      , s = an(r)
      , a = t ? bl(t.floating) : !1;
    if (r === s || a && o)
        return n;
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = tn(1);
    const c = tn(0)
      , d = on(r);
    if ((d || !d && !o) && ((Yi(r) !== "body" || hs(s)) && (l = Cl(r)),
    on(r))) {
        const h = zr(r);
        u = Si(r),
        c.x = h.x + r.clientLeft,
        c.y = h.y + r.clientTop
    }
    const f = s && !d && !o ? J0(s, l, !0) : tn(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - l.scrollLeft * u.x + c.x + f.x,
        y: n.y * u.y - l.scrollTop * u.y + c.y + f.y
    }
}
function BP(e) {
    return Array.from(e.getClientRects())
}
function $P(e) {
    const t = an(e)
      , n = Cl(e)
      , r = e.ownerDocument.body
      , i = ot(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , o = ot(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + kf(e);
    const a = -n.scrollTop;
    return Ut(r).direction === "rtl" && (s += ot(t.clientWidth, r.clientWidth) - i),
    {
        width: i,
        height: o,
        x: s,
        y: a
    }
}
function UP(e, t) {
    const n = lt(e)
      , r = an(e)
      , i = n.visualViewport;
    let o = r.clientWidth
      , s = r.clientHeight
      , a = 0
      , l = 0;
    if (i) {
        o = i.width,
        s = i.height;
        const u = Ef();
        (!u || u && t === "fixed") && (a = i.offsetLeft,
        l = i.offsetTop)
    }
    return {
        width: o,
        height: s,
        x: a,
        y: l
    }
}
const WP = new Set(["absolute", "fixed"]);
function HP(e, t) {
    const n = zr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , i = n.left + e.clientLeft
      , o = on(e) ? Si(e) : tn(1)
      , s = e.clientWidth * o.x
      , a = e.clientHeight * o.y
      , l = i * o.x
      , u = r * o.y;
    return {
        width: s,
        height: a,
        x: l,
        y: u
    }
}
function Qp(e, t, n) {
    let r;
    if (t === "viewport")
        r = UP(e, n);
    else if (t === "document")
        r = $P(an(e));
    else if ($t(t))
        r = HP(t, n);
    else {
        const i = Z0(e);
        r = {
            x: t.x - i.x,
            y: t.y - i.y,
            width: t.width,
            height: t.height
        }
    }
    return Ba(r)
}
function ex(e, t) {
    const n = lr(e);
    return n === t || !$t(n) || Fi(n) ? !1 : Ut(n).position === "fixed" || ex(n, t)
}
function KP(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = qo(e, [], !1).filter(a => $t(a) && Yi(a) !== "body")
      , i = null;
    const o = Ut(e).position === "fixed";
    let s = o ? lr(e) : e;
    for (; $t(s) && !Fi(s); ) {
        const a = Ut(s)
          , l = Tf(s);
        !l && a.position === "fixed" && (i = null),
        (o ? !l && !i : !l && a.position === "static" && !!i && WP.has(i.position) || hs(s) && !l && ex(e, s)) ? r = r.filter(c => c !== s) : i = a,
        s = lr(s)
    }
    return t.set(e, r),
    r
}
function GP(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: i} = e;
    const s = [...n === "clippingAncestors" ? bl(t) ? [] : KP(t, this._c) : [].concat(n), r]
      , a = s[0]
      , l = s.reduce( (u, c) => {
        const d = Qp(t, c, i);
        return u.top = ot(d.top, u.top),
        u.right = ar(d.right, u.right),
        u.bottom = ar(d.bottom, u.bottom),
        u.left = ot(d.left, u.left),
        u
    }
    , Qp(t, a, i));
    return {
        width: l.right - l.left,
        height: l.bottom - l.top,
        x: l.left,
        y: l.top
    }
}
function QP(e) {
    const {width: t, height: n} = X0(e);
    return {
        width: t,
        height: n
    }
}
function YP(e, t, n) {
    const r = on(t)
      , i = an(t)
      , o = n === "fixed"
      , s = zr(e, !0, o, t);
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const l = tn(0);
    function u() {
        l.x = kf(i)
    }
    if (r || !r && !o)
        if ((Yi(t) !== "body" || hs(i)) && (a = Cl(t)),
        r) {
            const h = zr(t, !0, o, t);
            l.x = h.x + t.clientLeft,
            l.y = h.y + t.clientTop
        } else
            i && u();
    o && !r && i && u();
    const c = i && !r && !o ? J0(i, a) : tn(0)
      , d = s.left + a.scrollLeft - l.x - c.x
      , f = s.top + a.scrollTop - l.y - c.y;
    return {
        x: d,
        y: f,
        width: s.width,
        height: s.height
    }
}
function xu(e) {
    return Ut(e).position === "static"
}
function Yp(e, t) {
    if (!on(e) || Ut(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return an(e) === n && (n = n.ownerDocument.body),
    n
}
function tx(e, t) {
    const n = lt(e);
    if (bl(e))
        return n;
    if (!on(e)) {
        let i = lr(e);
        for (; i && !Fi(i); ) {
            if ($t(i) && !xu(i))
                return i;
            i = lr(i)
        }
        return n
    }
    let r = Yp(e, t);
    for (; r && MP(r) && xu(r); )
        r = Yp(r, t);
    return r && Fi(r) && xu(r) && !Tf(r) ? n : r || IP(e) || n
}
const qP = async function(e) {
    const t = this.getOffsetParent || tx
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: YP(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function XP(e) {
    return Ut(e).direction === "rtl"
}
const ZP = {
    convertOffsetParentRelativeRectToViewportRelativeRect: zP,
    getDocumentElement: an,
    getClippingRect: GP,
    getOffsetParent: tx,
    getElementRects: qP,
    getClientRects: BP,
    getDimensions: QP,
    getScale: Si,
    isElement: $t,
    isRTL: XP
};
function nx(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}
function JP(e, t) {
    let n = null, r;
    const i = an(e);
    function o() {
        var a;
        clearTimeout(r),
        (a = n) == null || a.disconnect(),
        n = null
    }
    function s(a, l) {
        a === void 0 && (a = !1),
        l === void 0 && (l = 1),
        o();
        const u = e.getBoundingClientRect()
          , {left: c, top: d, width: f, height: h} = u;
        if (a || t(),
        !f || !h)
            return;
        const x = $s(d)
          , v = $s(i.clientWidth - (c + f))
          , w = $s(i.clientHeight - (d + h))
          , m = $s(c)
          , y = {
            rootMargin: -x + "px " + -v + "px " + -w + "px " + -m + "px",
            threshold: ot(0, ar(1, l)) || 1
        };
        let b = !0;
        function C(T) {
            const E = T[0].intersectionRatio;
            if (E !== l) {
                if (!b)
                    return s();
                E ? s(!1, E) : r = setTimeout( () => {
                    s(!1, 1e-7)
                }
                , 1e3)
            }
            E === 1 && !nx(u, e.getBoundingClientRect()) && s(),
            b = !1
        }
        try {
            n = new IntersectionObserver(C,{
                ...y,
                root: i.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C,y)
        }
        n.observe(e)
    }
    return s(!0),
    o
}
function ek(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: i=!0, ancestorResize: o=!0, elementResize: s=typeof ResizeObserver == "function", layoutShift: a=typeof IntersectionObserver == "function", animationFrame: l=!1} = r
      , u = Pf(e)
      , c = i || o ? [...u ? qo(u) : [], ...qo(t)] : [];
    c.forEach(m => {
        i && m.addEventListener("scroll", n, {
            passive: !0
        }),
        o && m.addEventListener("resize", n)
    }
    );
    const d = u && a ? JP(u, n) : null;
    let f = -1
      , h = null;
    s && (h = new ResizeObserver(m => {
        let[p] = m;
        p && p.target === u && h && (h.unobserve(t),
        cancelAnimationFrame(f),
        f = requestAnimationFrame( () => {
            var y;
            (y = h) == null || y.observe(t)
        }
        )),
        n()
    }
    ),
    u && !l && h.observe(u),
    h.observe(t));
    let x, v = l ? zr(e) : null;
    l && w();
    function w() {
        const m = zr(e);
        v && !nx(v, m) && n(),
        v = m,
        x = requestAnimationFrame(w)
    }
    return n(),
    () => {
        var m;
        c.forEach(p => {
            i && p.removeEventListener("scroll", n),
            o && p.removeEventListener("resize", n)
        }
        ),
        d == null || d(),
        (m = h) == null || m.disconnect(),
        h = null,
        l && cancelAnimationFrame(x)
    }
}
const tk = EP
  , nk = PP
  , rk = bP
  , ik = AP
  , ok = CP
  , qp = SP
  , sk = kP
  , ak = (e, t, n) => {
    const r = new Map
      , i = {
        platform: ZP,
        ...n
    }
      , o = {
        ...i.platform,
        _c: r
    };
    return wP(e, t, {
        ...i,
        platform: o
    })
}
;
var lk = typeof document < "u"
  , uk = function() {}
  , aa = lk ? S.useLayoutEffect : uk;
function $a(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, i;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!$a(e[r], t[r]))
                    return !1;
            return !0
        }
        if (i = Object.keys(e),
        n = i.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, i[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const o = i[r];
            if (!(o === "_owner" && e.$$typeof) && !$a(e[o], t[o]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function rx(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function Xp(e, t) {
    const n = rx(e);
    return Math.round(t * n) / n
}
function wu(e) {
    const t = S.useRef(e);
    return aa( () => {
        t.current = e
    }
    ),
    t
}
function ck(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: i, elements: {reference: o, floating: s}={}, transform: a=!0, whileElementsMounted: l, open: u} = e
      , [c,d] = S.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [f,h] = S.useState(r);
    $a(f, r) || h(r);
    const [x,v] = S.useState(null)
      , [w,m] = S.useState(null)
      , p = S.useCallback(k => {
        k !== T.current && (T.current = k,
        v(k))
    }
    , [])
      , y = S.useCallback(k => {
        k !== E.current && (E.current = k,
        m(k))
    }
    , [])
      , b = o || x
      , C = s || w
      , T = S.useRef(null)
      , E = S.useRef(null)
      , P = S.useRef(c)
      , M = l != null
      , j = wu(l)
      , z = wu(i)
      , I = wu(u)
      , K = S.useCallback( () => {
        if (!T.current || !E.current)
            return;
        const k = {
            placement: t,
            strategy: n,
            middleware: f
        };
        z.current && (k.platform = z.current),
        ak(T.current, E.current, k).then(A => {
            const O = {
                ...A,
                isPositioned: I.current !== !1
            };
            L.current && !$a(P.current, O) && (P.current = O,
            ds.flushSync( () => {
                d(O)
            }
            ))
        }
        )
    }
    , [f, t, n, z, I]);
    aa( () => {
        u === !1 && P.current.isPositioned && (P.current.isPositioned = !1,
        d(k => ({
            ...k,
            isPositioned: !1
        })))
    }
    , [u]);
    const L = S.useRef(!1);
    aa( () => (L.current = !0,
    () => {
        L.current = !1
    }
    ), []),
    aa( () => {
        if (b && (T.current = b),
        C && (E.current = C),
        b && C) {
            if (j.current)
                return j.current(b, C, K);
            K()
        }
    }
    , [b, C, K, j, M]);
    const Q = S.useMemo( () => ({
        reference: T,
        floating: E,
        setReference: p,
        setFloating: y
    }), [p, y])
      , $ = S.useMemo( () => ({
        reference: b,
        floating: C
    }), [b, C])
      , U = S.useMemo( () => {
        const k = {
            position: n,
            left: 0,
            top: 0
        };
        if (!$.floating)
            return k;
        const A = Xp($.floating, c.x)
          , O = Xp($.floating, c.y);
        return a ? {
            ...k,
            transform: "translate(" + A + "px, " + O + "px)",
            ...rx($.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: A,
            top: O
        }
    }
    , [n, a, $.floating, c.x, c.y]);
    return S.useMemo( () => ({
        ...c,
        update: K,
        refs: Q,
        elements: $,
        floatingStyles: U
    }), [c, K, Q, $, U])
}
const dk = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: i} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? qp({
                element: r.current,
                padding: i
            }).fn(n) : {} : r ? qp({
                element: r,
                padding: i
            }).fn(n) : {}
        }
    }
}
  , fk = (e, t) => ({
    ...tk(e),
    options: [e, t]
})
  , hk = (e, t) => ({
    ...nk(e),
    options: [e, t]
})
  , pk = (e, t) => ({
    ...sk(e),
    options: [e, t]
})
  , mk = (e, t) => ({
    ...rk(e),
    options: [e, t]
})
  , gk = (e, t) => ({
    ...ik(e),
    options: [e, t]
})
  , yk = (e, t) => ({
    ...ok(e),
    options: [e, t]
})
  , vk = (e, t) => ({
    ...dk(e),
    options: [e, t]
});
var xk = "Arrow"
  , ix = S.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: i=5, ...o} = e;
    return g.jsx(ke.svg, {
        ...o,
        ref: t,
        width: r,
        height: i,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : g.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
ix.displayName = xk;
var wk = ix;
function Sk(e) {
    const [t,n] = S.useState(void 0);
    return rn( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(i => {
                if (!Array.isArray(i) || !i.length)
                    return;
                const o = i[0];
                let s, a;
                if ("borderBoxSize"in o) {
                    const l = o.borderBoxSize
                      , u = Array.isArray(l) ? l[0] : l;
                    s = u.inlineSize,
                    a = u.blockSize
                } else
                    s = e.offsetWidth,
                    a = e.offsetHeight;
                n({
                    width: s,
                    height: a
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var ox = "Popper"
  , [sx,ax] = Ki(ox)
  , [QD,lx] = sx(ox)
  , ux = "PopperAnchor"
  , cx = S.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...i} = e
      , o = lx(ux, n)
      , s = S.useRef(null)
      , a = ct(t, s);
    return S.useEffect( () => {
        o.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
    r ? null : g.jsx(ke.div, {
        ...i,
        ref: a
    })
}
);
cx.displayName = ux;
var Af = "PopperContent"
  , [bk,Ck] = sx(Af)
  , dx = S.forwardRef( (e, t) => {
    var ee, Ur, Tn, pr, En, Wr;
    const {__scopePopper: n, side: r="bottom", sideOffset: i=0, align: o="center", alignOffset: s=0, arrowPadding: a=0, avoidCollisions: l=!0, collisionBoundary: u=[], collisionPadding: c=0, sticky: d="partial", hideWhenDetached: f=!1, updatePositionStrategy: h="optimized", onPlaced: x, ...v} = e
      , w = lx(Af, n)
      , [m,p] = S.useState(null)
      , y = ct(t, Pn => p(Pn))
      , [b,C] = S.useState(null)
      , T = Sk(b)
      , E = (T == null ? void 0 : T.width) ?? 0
      , P = (T == null ? void 0 : T.height) ?? 0
      , M = r + (o !== "center" ? "-" + o : "")
      , j = typeof c == "number" ? c : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...c
    }
      , z = Array.isArray(u) ? u : [u]
      , I = z.length > 0
      , K = {
        padding: j,
        boundary: z.filter(Ek),
        altBoundary: I
    }
      , {refs: L, floatingStyles: Q, placement: $, isPositioned: U, middlewareData: k} = ck({
        strategy: "fixed",
        placement: M,
        whileElementsMounted: (...Pn) => ek(...Pn, {
            animationFrame: h === "always"
        }),
        elements: {
            reference: w.anchor
        },
        middleware: [fk({
            mainAxis: i + P,
            alignmentAxis: s
        }), l && hk({
            mainAxis: !0,
            crossAxis: !1,
            limiter: d === "partial" ? pk() : void 0,
            ...K
        }), l && mk({
            ...K
        }), gk({
            ...K,
            apply: ({elements: Pn, rects: vs, availableWidth: Vl, availableHeight: xs}) => {
                const {width: Fl, height: Ji} = vs.reference
                  , Hr = Pn.floating.style;
                Hr.setProperty("--radix-popper-available-width", `${Vl}px`),
                Hr.setProperty("--radix-popper-available-height", `${xs}px`),
                Hr.setProperty("--radix-popper-anchor-width", `${Fl}px`),
                Hr.setProperty("--radix-popper-anchor-height", `${Ji}px`)
            }
        }), b && vk({
            element: b,
            padding: a
        }), Pk({
            arrowWidth: E,
            arrowHeight: P
        }), f && yk({
            strategy: "referenceHidden",
            ...K
        })]
    })
      , [A,O] = px($)
      , B = sr(x);
    rn( () => {
        U && (B == null || B())
    }
    , [U, B]);
    const F = (ee = k.arrow) == null ? void 0 : ee.x
      , Y = (Ur = k.arrow) == null ? void 0 : Ur.y
      , X = ((Tn = k.arrow) == null ? void 0 : Tn.centerOffset) !== 0
      , [Se,Oe] = S.useState();
    return rn( () => {
        m && Oe(window.getComputedStyle(m).zIndex)
    }
    , [m]),
    g.jsx("div", {
        ref: L.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...Q,
            transform: U ? Q.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: Se,
            "--radix-popper-transform-origin": [(pr = k.transformOrigin) == null ? void 0 : pr.x, (En = k.transformOrigin) == null ? void 0 : En.y].join(" "),
            ...((Wr = k.hide) == null ? void 0 : Wr.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: g.jsx(bk, {
            scope: n,
            placedSide: A,
            onArrowChange: C,
            arrowX: F,
            arrowY: Y,
            shouldHideArrow: X,
            children: g.jsx(ke.div, {
                "data-side": A,
                "data-align": O,
                ...v,
                ref: y,
                style: {
                    ...v.style,
                    animation: U ? void 0 : "none"
                }
            })
        })
    })
}
);
dx.displayName = Af;
var fx = "PopperArrow"
  , Tk = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , hx = S.forwardRef(function(t, n) {
    const {__scopePopper: r, ...i} = t
      , o = Ck(fx, r)
      , s = Tk[o.placedSide];
    return g.jsx("span", {
        ref: o.onArrowChange,
        style: {
            position: "absolute",
            left: o.arrowX,
            top: o.arrowY,
            [s]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[o.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[o.placedSide],
            visibility: o.shouldHideArrow ? "hidden" : void 0
        },
        children: g.jsx(wk, {
            ...i,
            ref: n,
            style: {
                ...i.style,
                display: "block"
            }
        })
    })
});
hx.displayName = fx;
function Ek(e) {
    return e !== null
}
var Pk = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var w, m, p;
        const {placement: n, rects: r, middlewareData: i} = t
          , s = ((w = i.arrow) == null ? void 0 : w.centerOffset) !== 0
          , a = s ? 0 : e.arrowWidth
          , l = s ? 0 : e.arrowHeight
          , [u,c] = px(n)
          , d = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[c]
          , f = (((m = i.arrow) == null ? void 0 : m.x) ?? 0) + a / 2
          , h = (((p = i.arrow) == null ? void 0 : p.y) ?? 0) + l / 2;
        let x = ""
          , v = "";
        return u === "bottom" ? (x = s ? d : `${f}px`,
        v = `${-l}px`) : u === "top" ? (x = s ? d : `${f}px`,
        v = `${r.floating.height + l}px`) : u === "right" ? (x = `${-l}px`,
        v = s ? d : `${h}px`) : u === "left" && (x = `${r.floating.width + l}px`,
        v = s ? d : `${h}px`),
        {
            data: {
                x,
                y: v
            }
        }
    }
});
function px(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var kk = cx
  , Ak = dx
  , Nk = hx
  , [Tl,YD] = Ki("Tooltip", [ax])
  , Nf = ax()
  , mx = "TooltipProvider"
  , Rk = 700
  , Zp = "tooltip.open"
  , [Mk,gx] = Tl(mx)
  , yx = e => {
    const {__scopeTooltip: t, delayDuration: n=Rk, skipDelayDuration: r=300, disableHoverableContent: i=!1, children: o} = e
      , s = S.useRef(!0)
      , a = S.useRef(!1)
      , l = S.useRef(0);
    return S.useEffect( () => {
        const u = l.current;
        return () => window.clearTimeout(u)
    }
    , []),
    g.jsx(Mk, {
        scope: t,
        isOpenDelayedRef: s,
        delayDuration: n,
        onOpen: S.useCallback( () => {
            window.clearTimeout(l.current),
            s.current = !1
        }
        , []),
        onClose: S.useCallback( () => {
            window.clearTimeout(l.current),
            l.current = window.setTimeout( () => s.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: a,
        onPointerInTransitChange: S.useCallback(u => {
            a.current = u
        }
        , []),
        disableHoverableContent: i,
        children: o
    })
}
;
yx.displayName = mx;
var vx = "Tooltip"
  , [qD,El] = Tl(vx)
  , Bc = "TooltipTrigger"
  , jk = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = El(Bc, n)
      , o = gx(Bc, n)
      , s = Nf(n)
      , a = S.useRef(null)
      , l = ct(t, a, i.onTriggerChange)
      , u = S.useRef(!1)
      , c = S.useRef(!1)
      , d = S.useCallback( () => u.current = !1, []);
    return S.useEffect( () => () => document.removeEventListener("pointerup", d), [d]),
    g.jsx(kk, {
        asChild: !0,
        ...s,
        children: g.jsx(ke.button, {
            "aria-describedby": i.open ? i.contentId : void 0,
            "data-state": i.stateAttribute,
            ...r,
            ref: l,
            onPointerMove: we(e.onPointerMove, f => {
                f.pointerType !== "touch" && !c.current && !o.isPointerInTransitRef.current && (i.onTriggerEnter(),
                c.current = !0)
            }
            ),
            onPointerLeave: we(e.onPointerLeave, () => {
                i.onTriggerLeave(),
                c.current = !1
            }
            ),
            onPointerDown: we(e.onPointerDown, () => {
                i.open && i.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", d, {
                    once: !0
                })
            }
            ),
            onFocus: we(e.onFocus, () => {
                u.current || i.onOpen()
            }
            ),
            onBlur: we(e.onBlur, i.onClose),
            onClick: we(e.onClick, i.onClose)
        })
    })
}
);
jk.displayName = Bc;
var Dk = "TooltipPortal"
  , [XD,Ok] = Tl(Dk, {
    forceMount: void 0
})
  , zi = "TooltipContent"
  , xx = S.forwardRef( (e, t) => {
    const n = Ok(zi, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: i="top", ...o} = e
      , s = El(zi, e.__scopeTooltip);
    return g.jsx(yl, {
        present: r || s.open,
        children: s.disableHoverableContent ? g.jsx(wx, {
            side: i,
            ...o,
            ref: t
        }) : g.jsx(Lk, {
            side: i,
            ...o,
            ref: t
        })
    })
}
)
  , Lk = S.forwardRef( (e, t) => {
    const n = El(zi, e.__scopeTooltip)
      , r = gx(zi, e.__scopeTooltip)
      , i = S.useRef(null)
      , o = ct(t, i)
      , [s,a] = S.useState(null)
      , {trigger: l, onClose: u} = n
      , c = i.current
      , {onPointerInTransitChange: d} = r
      , f = S.useCallback( () => {
        a(null),
        d(!1)
    }
    , [d])
      , h = S.useCallback( (x, v) => {
        const w = x.currentTarget
          , m = {
            x: x.clientX,
            y: x.clientY
        }
          , p = zk(m, w.getBoundingClientRect())
          , y = Bk(m, p)
          , b = $k(v.getBoundingClientRect())
          , C = Wk([...y, ...b]);
        a(C),
        d(!0)
    }
    , [d]);
    return S.useEffect( () => () => f(), [f]),
    S.useEffect( () => {
        if (l && c) {
            const x = w => h(w, c)
              , v = w => h(w, l);
            return l.addEventListener("pointerleave", x),
            c.addEventListener("pointerleave", v),
            () => {
                l.removeEventListener("pointerleave", x),
                c.removeEventListener("pointerleave", v)
            }
        }
    }
    , [l, c, h, f]),
    S.useEffect( () => {
        if (s) {
            const x = v => {
                const w = v.target
                  , m = {
                    x: v.clientX,
                    y: v.clientY
                }
                  , p = (l == null ? void 0 : l.contains(w)) || (c == null ? void 0 : c.contains(w))
                  , y = !Uk(m, s);
                p ? f() : y && (f(),
                u())
            }
            ;
            return document.addEventListener("pointermove", x),
            () => document.removeEventListener("pointermove", x)
        }
    }
    , [l, c, s, u, f]),
    g.jsx(wx, {
        ...e,
        ref: o
    })
}
)
  , [Ik,_k] = Tl(vx, {
    isInside: !1
})
  , Vk = _C("TooltipContent")
  , wx = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": i, onEscapeKeyDown: o, onPointerDownOutside: s, ...a} = e
      , l = El(zi, n)
      , u = Nf(n)
      , {onClose: c} = l;
    return S.useEffect( () => (document.addEventListener(Zp, c),
    () => document.removeEventListener(Zp, c)), [c]),
    S.useEffect( () => {
        if (l.trigger) {
            const d = f => {
                const h = f.target;
                h != null && h.contains(l.trigger) && c()
            }
            ;
            return window.addEventListener("scroll", d, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", d, {
                capture: !0
            })
        }
    }
    , [l.trigger, c]),
    g.jsx(pf, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: o,
        onPointerDownOutside: s,
        onFocusOutside: d => d.preventDefault(),
        onDismiss: c,
        children: g.jsxs(Ak, {
            "data-state": l.stateAttribute,
            ...u,
            ...a,
            ref: t,
            style: {
                ...a.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [g.jsx(Vk, {
                children: r
            }), g.jsx(Ik, {
                scope: n,
                isInside: !0,
                children: g.jsx(sT, {
                    id: l.contentId,
                    role: "tooltip",
                    children: i || r
                })
            })]
        })
    })
}
);
xx.displayName = zi;
var Sx = "TooltipArrow"
  , Fk = S.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , i = Nf(n);
    return _k(Sx, n).isInside ? null : g.jsx(Nk, {
        ...i,
        ...r,
        ref: t
    })
}
);
Fk.displayName = Sx;
function zk(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , i = Math.abs(t.right - e.x)
      , o = Math.abs(t.left - e.x);
    switch (Math.min(n, r, i, o)) {
    case o:
        return "left";
    case i:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function Bk(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function $k(e) {
    const {top: t, right: n, bottom: r, left: i} = e;
    return [{
        x: i,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: i,
        y: r
    }]
}
function Uk(e, t) {
    const {x: n, y: r} = e;
    let i = !1;
    for (let o = 0, s = t.length - 1; o < t.length; s = o++) {
        const a = t[o]
          , l = t[s]
          , u = a.x
          , c = a.y
          , d = l.x
          , f = l.y;
        c > r != f > r && n < (d - u) * (r - c) / (f - c) + u && (i = !i)
    }
    return i
}
function Wk(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    Hk(t)
}
function Hk(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const i = e[r];
        for (; t.length >= 2; ) {
            const o = t[t.length - 1]
              , s = t[t.length - 2];
            if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x))
                t.pop();
            else
                break
        }
        t.push(i)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const i = e[r];
        for (; n.length >= 2; ) {
            const o = n[n.length - 1]
              , s = n[n.length - 2];
            if ((o.x - s.x) * (i.y - s.y) >= (o.y - s.y) * (i.x - s.x))
                n.pop();
            else
                break
        }
        n.push(i)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var Kk = yx
  , bx = xx;
const Gk = Kk
  , Qk = S.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => g.jsx(bx, {
    ref: r,
    sideOffset: t,
    className: ht("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
Qk.displayName = bx.displayName;
var Pl = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , kl = typeof window > "u" || "Deno"in globalThis;
function Dt() {}
function Yk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function qk(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function Xk(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function $c(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Zk(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Jp(e, t) {
    const {type: n="all", exact: r, fetchStatus: i, predicate: o, queryKey: s, stale: a} = e;
    if (s) {
        if (r) {
            if (t.queryHash !== Rf(s, t.options))
                return !1
        } else if (!Zo(t.queryKey, s))
            return !1
    }
    if (n !== "all") {
        const l = t.isActive();
        if (n === "active" && !l || n === "inactive" && l)
            return !1
    }
    return !(typeof a == "boolean" && t.isStale() !== a || i && i !== t.state.fetchStatus || o && !o(t))
}
function em(e, t) {
    const {exact: n, status: r, predicate: i, mutationKey: o} = e;
    if (o) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (Xo(t.options.mutationKey) !== Xo(o))
                return !1
        } else if (!Zo(t.options.mutationKey, o))
            return !1
    }
    return !(r && t.state.status !== r || i && !i(t))
}
function Rf(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || Xo)(e)
}
function Xo(e) {
    return JSON.stringify(e, (t, n) => Uc(n) ? Object.keys(n).sort().reduce( (r, i) => (r[i] = n[i],
    r), {}) : n)
}
function Zo(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => Zo(e[n], t[n])) : !1
}
function Cx(e, t) {
    if (e === t)
        return e;
    const n = tm(e) && tm(t);
    if (n || Uc(e) && Uc(t)) {
        const r = n ? e : Object.keys(e)
          , i = r.length
          , o = n ? t : Object.keys(t)
          , s = o.length
          , a = n ? [] : {}
          , l = new Set(r);
        let u = 0;
        for (let c = 0; c < s; c++) {
            const d = n ? c : o[c];
            (!n && l.has(d) || n) && e[d] === void 0 && t[d] === void 0 ? (a[d] = void 0,
            u++) : (a[d] = Cx(e[d], t[d]),
            a[d] === e[d] && e[d] !== void 0 && u++)
        }
        return i === s && u === i ? e : a
    }
    return t
}
function tm(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function Uc(e) {
    if (!nm(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!nm(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function nm(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function Jk(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function e2(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? Cx(e, t) : t
}
function t2(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function n2(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var Mf = Symbol();
function Tx(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === Mf ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Pr, zn, Ti, Mg, r2 = (Mg = class extends Pl {
    constructor() {
        super();
        J(this, Pr);
        J(this, zn);
        J(this, Ti);
        H(this, Ti, t => {
            if (!kl && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, zn) || this.setEventListener(N(this, Ti))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, zn)) == null || t.call(this),
        H(this, zn, void 0))
    }
    setEventListener(t) {
        var n;
        H(this, Ti, t),
        (n = N(this, zn)) == null || n.call(this),
        H(this, zn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        N(this, Pr) !== t && (H(this, Pr, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof N(this, Pr) == "boolean" ? N(this, Pr) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Pr = new WeakMap,
zn = new WeakMap,
Ti = new WeakMap,
Mg), Ex = new r2, Ei, Bn, Pi, jg, i2 = (jg = class extends Pl {
    constructor() {
        super();
        J(this, Ei, !0);
        J(this, Bn);
        J(this, Pi);
        H(this, Pi, t => {
            if (!kl && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, Bn) || this.setEventListener(N(this, Pi))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, Bn)) == null || t.call(this),
        H(this, Bn, void 0))
    }
    setEventListener(t) {
        var n;
        H(this, Pi, t),
        (n = N(this, Bn)) == null || n.call(this),
        H(this, Bn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        N(this, Ei) !== t && (H(this, Ei, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return N(this, Ei)
    }
}
,
Ei = new WeakMap,
Bn = new WeakMap,
Pi = new WeakMap,
jg), Ua = new i2;
function o2() {
    let e, t;
    const n = new Promise( (i, o) => {
        e = i,
        t = o
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(i) {
        Object.assign(n, i),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = i => {
        r({
            status: "fulfilled",
            value: i
        }),
        e(i)
    }
    ,
    n.reject = i => {
        r({
            status: "rejected",
            reason: i
        }),
        t(i)
    }
    ,
    n
}
function s2(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function Px(e) {
    return (e ?? "online") === "online" ? Ua.isOnline() : !0
}
var kx = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function Su(e) {
    return e instanceof kx
}
function Ax(e) {
    let t = !1, n = 0, r = !1, i;
    const o = o2()
      , s = v => {
        var w;
        r || (f(new kx(v)),
        (w = e.abort) == null || w.call(e))
    }
      , a = () => {
        t = !0
    }
      , l = () => {
        t = !1
    }
      , u = () => Ex.isFocused() && (e.networkMode === "always" || Ua.isOnline()) && e.canRun()
      , c = () => Px(e.networkMode) && e.canRun()
      , d = v => {
        var w;
        r || (r = !0,
        (w = e.onSuccess) == null || w.call(e, v),
        i == null || i(),
        o.resolve(v))
    }
      , f = v => {
        var w;
        r || (r = !0,
        (w = e.onError) == null || w.call(e, v),
        i == null || i(),
        o.reject(v))
    }
      , h = () => new Promise(v => {
        var w;
        i = m => {
            (r || u()) && v(m)
        }
        ,
        (w = e.onPause) == null || w.call(e)
    }
    ).then( () => {
        var v;
        i = void 0,
        r || (v = e.onContinue) == null || v.call(e)
    }
    )
      , x = () => {
        if (r)
            return;
        let v;
        const w = n === 0 ? e.initialPromise : void 0;
        try {
            v = w ?? e.fn()
        } catch (m) {
            v = Promise.reject(m)
        }
        Promise.resolve(v).then(d).catch(m => {
            var T;
            if (r)
                return;
            const p = e.retry ?? (kl ? 0 : 3)
              , y = e.retryDelay ?? s2
              , b = typeof y == "function" ? y(n, m) : y
              , C = p === !0 || typeof p == "number" && n < p || typeof p == "function" && p(n, m);
            if (t || !C) {
                f(m);
                return
            }
            n++,
            (T = e.onFail) == null || T.call(e, n, m),
            Jk(b).then( () => u() ? void 0 : h()).then( () => {
                t ? f(m) : x()
            }
            )
        }
        )
    }
    ;
    return {
        promise: o,
        cancel: s,
        continue: () => (i == null || i(),
        o),
        cancelRetry: a,
        continueRetry: l,
        canStart: c,
        start: () => (c() ? x() : h().then(x),
        o)
    }
}
var a2 = e => setTimeout(e, 0);
function l2() {
    let e = []
      , t = 0
      , n = a => {
        a()
    }
      , r = a => {
        a()
    }
      , i = a2;
    const o = a => {
        t ? e.push(a) : i( () => {
            n(a)
        }
        )
    }
      , s = () => {
        const a = e;
        e = [],
        a.length && i( () => {
            r( () => {
                a.forEach(l => {
                    n(l)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: a => {
            let l;
            t++;
            try {
                l = a()
            } finally {
                t--,
                t || s()
            }
            return l
        }
        ,
        batchCalls: a => (...l) => {
            o( () => {
                a(...l)
            }
            )
        }
        ,
        schedule: o,
        setNotifyFunction: a => {
            n = a
        }
        ,
        setBatchNotifyFunction: a => {
            r = a
        }
        ,
        setScheduler: a => {
            i = a
        }
    }
}
var We = l2(), kr, Dg, Nx = (Dg = class {
    constructor() {
        J(this, kr)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        qk(this.gcTime) && H(this, kr, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (kl ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        N(this, kr) && (clearTimeout(N(this, kr)),
        H(this, kr, void 0))
    }
}
,
kr = new WeakMap,
Dg), ki, Ar, mt, Nr, Ve, is, Rr, Ot, un, Og, u2 = (Og = class extends Nx {
    constructor(t) {
        super();
        J(this, Ot);
        J(this, ki);
        J(this, Ar);
        J(this, mt);
        J(this, Nr);
        J(this, Ve);
        J(this, is);
        J(this, Rr);
        H(this, Rr, !1),
        H(this, is, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        H(this, Nr, t.client),
        H(this, mt, N(this, Nr).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        H(this, ki, d2(this.options)),
        this.state = t.state ?? N(this, ki),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = N(this, Ve)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...N(this, is),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && N(this, mt).remove(this)
    }
    setData(t, n) {
        const r = e2(this.state.data, t, this.options);
        return Le(this, Ot, un).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        Le(this, Ot, un).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, i;
        const n = (r = N(this, Ve)) == null ? void 0 : r.promise;
        return (i = N(this, Ve)) == null || i.cancel(t),
        n ? n.then(Dt).catch(Dt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(N(this, ki))
    }
    isActive() {
        return this.observers.some(t => Zk(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === Mf || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => $c(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !Xk(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Ve)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Ve)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        N(this, mt).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (N(this, Ve) && (N(this, Rr) ? N(this, Ve).cancel({
            revert: !0
        }) : N(this, Ve).cancelRetry()),
        this.scheduleGc()),
        N(this, mt).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Le(this, Ot, un).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, c, d;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (N(this, Ve))
                return N(this, Ve).continueRetry(),
                N(this, Ve).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const f = this.observers.find(h => h.options.queryFn);
            f && this.setOptions(f.options)
        }
        const r = new AbortController
          , i = f => {
            Object.defineProperty(f, "signal", {
                enumerable: !0,
                get: () => (H(this, Rr, !0),
                r.signal)
            })
        }
          , o = () => {
            const f = Tx(this.options, n)
              , x = ( () => {
                const v = {
                    client: N(this, Nr),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return i(v),
                v
            }
            )();
            return H(this, Rr, !1),
            this.options.persister ? this.options.persister(f, x, this) : f(x)
        }
          , a = ( () => {
            const f = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: N(this, Nr),
                state: this.state,
                fetchFn: o
            };
            return i(f),
            f
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(a, this),
        H(this, Ar, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((c = a.fetchOptions) == null ? void 0 : c.meta)) && Le(this, Ot, un).call(this, {
            type: "fetch",
            meta: (d = a.fetchOptions) == null ? void 0 : d.meta
        });
        const l = f => {
            var h, x, v, w;
            Su(f) && f.silent || Le(this, Ot, un).call(this, {
                type: "error",
                error: f
            }),
            Su(f) || ((x = (h = N(this, mt).config).onError) == null || x.call(h, f, this),
            (w = (v = N(this, mt).config).onSettled) == null || w.call(v, this.state.data, f, this)),
            this.scheduleGc()
        }
        ;
        return H(this, Ve, Ax({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: a.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: f => {
                var h, x, v, w;
                if (f === void 0) {
                    l(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(f)
                } catch (m) {
                    l(m);
                    return
                }
                (x = (h = N(this, mt).config).onSuccess) == null || x.call(h, f, this),
                (w = (v = N(this, mt).config).onSettled) == null || w.call(v, f, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: l,
            onFail: (f, h) => {
                Le(this, Ot, un).call(this, {
                    type: "failed",
                    failureCount: f,
                    error: h
                })
            }
            ,
            onPause: () => {
                Le(this, Ot, un).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Le(this, Ot, un).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: a.options.retry,
            retryDelay: a.options.retryDelay,
            networkMode: a.options.networkMode,
            canRun: () => !0
        })),
        N(this, Ve).start()
    }
}
,
ki = new WeakMap,
Ar = new WeakMap,
mt = new WeakMap,
Nr = new WeakMap,
Ve = new WeakMap,
is = new WeakMap,
Rr = new WeakMap,
Ot = new WeakSet,
un = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...c2(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return H(this, Ar, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const i = t.error;
            return Su(i) && i.revert && N(this, Ar) ? {
                ...N(this, Ar),
                fetchStatus: "idle"
            } : {
                ...r,
                error: i,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: i,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        N(this, mt).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Og);
function c2(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: Px(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function d2(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var Qt, Lg, f2 = (Lg = class extends Pl {
    constructor(t={}) {
        super();
        J(this, Qt);
        this.config = t,
        H(this, Qt, new Map)
    }
    build(t, n, r) {
        const i = n.queryKey
          , o = n.queryHash ?? Rf(i, n);
        let s = this.get(o);
        return s || (s = new u2({
            client: t,
            queryKey: i,
            queryHash: o,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(i)
        }),
        this.add(s)),
        s
    }
    add(t) {
        N(this, Qt).has(t.queryHash) || (N(this, Qt).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = N(this, Qt).get(t.queryHash);
        n && (t.destroy(),
        n === t && N(this, Qt).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        We.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return N(this, Qt).get(t)
    }
    getAll() {
        return [...N(this, Qt).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => Jp(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => Jp(t, r)) : n
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        We.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
Qt = new WeakMap,
Lg), Yt, $e, Mr, qt, Dn, Ig, h2 = (Ig = class extends Nx {
    constructor(t) {
        super();
        J(this, qt);
        J(this, Yt);
        J(this, $e);
        J(this, Mr);
        this.mutationId = t.mutationId,
        H(this, $e, t.mutationCache),
        H(this, Yt, []),
        this.state = t.state || p2(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        N(this, Yt).includes(t) || (N(this, Yt).push(t),
        this.clearGcTimeout(),
        N(this, $e).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        H(this, Yt, N(this, Yt).filter(n => n !== t)),
        this.scheduleGc(),
        N(this, $e).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        N(this, Yt).length || (this.state.status === "pending" ? this.scheduleGc() : N(this, $e).remove(this))
    }
    continue() {
        var t;
        return ((t = N(this, Mr)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var o, s, a, l, u, c, d, f, h, x, v, w, m, p, y, b, C, T, E, P;
        const n = () => {
            Le(this, qt, Dn).call(this, {
                type: "continue"
            })
        }
        ;
        H(this, Mr, Ax({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (M, j) => {
                Le(this, qt, Dn).call(this, {
                    type: "failed",
                    failureCount: M,
                    error: j
                })
            }
            ,
            onPause: () => {
                Le(this, qt, Dn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => N(this, $e).canRun(this)
        }));
        const r = this.state.status === "pending"
          , i = !N(this, Mr).canStart();
        try {
            if (r)
                n();
            else {
                Le(this, qt, Dn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: i
                }),
                await ((s = (o = N(this, $e).config).onMutate) == null ? void 0 : s.call(o, t, this));
                const j = await ((l = (a = this.options).onMutate) == null ? void 0 : l.call(a, t));
                j !== this.state.context && Le(this, qt, Dn).call(this, {
                    type: "pending",
                    context: j,
                    variables: t,
                    isPaused: i
                })
            }
            const M = await N(this, Mr).start();
            return await ((c = (u = N(this, $e).config).onSuccess) == null ? void 0 : c.call(u, M, t, this.state.context, this)),
            await ((f = (d = this.options).onSuccess) == null ? void 0 : f.call(d, M, t, this.state.context)),
            await ((x = (h = N(this, $e).config).onSettled) == null ? void 0 : x.call(h, M, null, this.state.variables, this.state.context, this)),
            await ((w = (v = this.options).onSettled) == null ? void 0 : w.call(v, M, null, t, this.state.context)),
            Le(this, qt, Dn).call(this, {
                type: "success",
                data: M
            }),
            M
        } catch (M) {
            try {
                throw await ((p = (m = N(this, $e).config).onError) == null ? void 0 : p.call(m, M, t, this.state.context, this)),
                await ((b = (y = this.options).onError) == null ? void 0 : b.call(y, M, t, this.state.context)),
                await ((T = (C = N(this, $e).config).onSettled) == null ? void 0 : T.call(C, void 0, M, this.state.variables, this.state.context, this)),
                await ((P = (E = this.options).onSettled) == null ? void 0 : P.call(E, void 0, M, t, this.state.context)),
                M
            } finally {
                Le(this, qt, Dn).call(this, {
                    type: "error",
                    error: M
                })
            }
        } finally {
            N(this, $e).runNext(this)
        }
    }
}
,
Yt = new WeakMap,
$e = new WeakMap,
Mr = new WeakMap,
qt = new WeakSet,
Dn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    We.batch( () => {
        N(this, Yt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        N(this, $e).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Ig);
function p2() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var fn, Lt, os, _g, m2 = (_g = class extends Pl {
    constructor(t={}) {
        super();
        J(this, fn);
        J(this, Lt);
        J(this, os);
        this.config = t,
        H(this, fn, new Set),
        H(this, Lt, new Map),
        H(this, os, 0)
    }
    build(t, n, r) {
        const i = new h2({
            mutationCache: this,
            mutationId: ++Ss(this, os)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(i),
        i
    }
    add(t) {
        N(this, fn).add(t);
        const n = Us(t);
        if (typeof n == "string") {
            const r = N(this, Lt).get(n);
            r ? r.push(t) : N(this, Lt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (N(this, fn).delete(t)) {
            const n = Us(t);
            if (typeof n == "string") {
                const r = N(this, Lt).get(n);
                if (r)
                    if (r.length > 1) {
                        const i = r.indexOf(t);
                        i !== -1 && r.splice(i, 1)
                    } else
                        r[0] === t && N(this, Lt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = Us(t);
        if (typeof n == "string") {
            const r = N(this, Lt).get(n)
              , i = r == null ? void 0 : r.find(o => o.state.status === "pending");
            return !i || i === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = Us(t);
        if (typeof n == "string") {
            const i = (r = N(this, Lt).get(n)) == null ? void 0 : r.find(o => o !== t && o.state.isPaused);
            return (i == null ? void 0 : i.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        We.batch( () => {
            N(this, fn).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            N(this, fn).clear(),
            N(this, Lt).clear()
        }
        )
    }
    getAll() {
        return Array.from(N(this, fn))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => em(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => em(t, n))
    }
    notify(t) {
        We.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return We.batch( () => Promise.all(t.map(n => n.continue().catch(Dt))))
    }
}
,
fn = new WeakMap,
Lt = new WeakMap,
os = new WeakMap,
_g);
function Us(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function rm(e) {
    return {
        onFetch: (t, n) => {
            var c, d, f, h, x;
            const r = t.options
              , i = (f = (d = (c = t.fetchOptions) == null ? void 0 : c.meta) == null ? void 0 : d.fetchMore) == null ? void 0 : f.direction
              , o = ((h = t.state.data) == null ? void 0 : h.pages) || []
              , s = ((x = t.state.data) == null ? void 0 : x.pageParams) || [];
            let a = {
                pages: [],
                pageParams: []
            }
              , l = 0;
            const u = async () => {
                let v = !1;
                const w = y => {
                    Object.defineProperty(y, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? v = !0 : t.signal.addEventListener("abort", () => {
                            v = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , m = Tx(t.options, t.fetchOptions)
                  , p = async (y, b, C) => {
                    if (v)
                        return Promise.reject();
                    if (b == null && y.pages.length)
                        return Promise.resolve(y);
                    const E = ( () => {
                        const z = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: b,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return w(z),
                        z
                    }
                    )()
                      , P = await m(E)
                      , {maxPages: M} = t.options
                      , j = C ? n2 : t2;
                    return {
                        pages: j(y.pages, P, M),
                        pageParams: j(y.pageParams, b, M)
                    }
                }
                ;
                if (i && o.length) {
                    const y = i === "backward"
                      , b = y ? g2 : im
                      , C = {
                        pages: o,
                        pageParams: s
                    }
                      , T = b(r, C);
                    a = await p(C, T, y)
                } else {
                    const y = e ?? o.length;
                    do {
                        const b = l === 0 ? s[0] ?? r.initialPageParam : im(r, a);
                        if (l > 0 && b == null)
                            break;
                        a = await p(a, b),
                        l++
                    } while (l < y)
                }
                return a
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var v, w;
                return (w = (v = t.options).persister) == null ? void 0 : w.call(v, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function im(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function g2(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var ge, $n, Un, Ai, Ni, Wn, Ri, Mi, Vg, y2 = (Vg = class {
    constructor(e={}) {
        J(this, ge);
        J(this, $n);
        J(this, Un);
        J(this, Ai);
        J(this, Ni);
        J(this, Wn);
        J(this, Ri);
        J(this, Mi);
        H(this, ge, e.queryCache || new f2),
        H(this, $n, e.mutationCache || new m2),
        H(this, Un, e.defaultOptions || {}),
        H(this, Ai, new Map),
        H(this, Ni, new Map),
        H(this, Wn, 0)
    }
    mount() {
        Ss(this, Wn)._++,
        N(this, Wn) === 1 && (H(this, Ri, Ex.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, ge).onFocus())
        }
        )),
        H(this, Mi, Ua.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, ge).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        Ss(this, Wn)._--,
        N(this, Wn) === 0 && ((e = N(this, Ri)) == null || e.call(this),
        H(this, Ri, void 0),
        (t = N(this, Mi)) == null || t.call(this),
        H(this, Mi, void 0))
    }
    isFetching(e) {
        return N(this, ge).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return N(this, $n).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, ge).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = N(this, ge).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime($c(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return N(this, ge).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , i = N(this, ge).get(r.queryHash)
          , o = i == null ? void 0 : i.state.data
          , s = Yk(t, o);
        if (s !== void 0)
            return N(this, ge).build(this, r).setData(s, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return We.batch( () => N(this, ge).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, ge).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = N(this, ge);
        We.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = N(this, ge);
        return We.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = We.batch( () => N(this, ge).findAll(e).map(i => i.cancel(n)));
        return Promise.all(r).then(Dt).catch(Dt)
    }
    invalidateQueries(e, t={}) {
        return We.batch( () => (N(this, ge).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = We.batch( () => N(this, ge).findAll(e).filter(i => !i.isDisabled() && !i.isStatic()).map(i => {
            let o = i.fetch(void 0, n);
            return n.throwOnError || (o = o.catch(Dt)),
            i.state.fetchStatus === "paused" ? Promise.resolve() : o
        }
        ));
        return Promise.all(r).then(Dt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = N(this, ge).build(this, t);
        return n.isStaleByTime($c(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(Dt).catch(Dt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = rm(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Dt).catch(Dt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = rm(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return Ua.isOnline() ? N(this, $n).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return N(this, ge)
    }
    getMutationCache() {
        return N(this, $n)
    }
    getDefaultOptions() {
        return N(this, Un)
    }
    setDefaultOptions(e) {
        H(this, Un, e)
    }
    setQueryDefaults(e, t) {
        N(this, Ai).set(Xo(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...N(this, Ai).values()]
          , n = {};
        return t.forEach(r => {
            Zo(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        N(this, Ni).set(Xo(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...N(this, Ni).values()]
          , n = {};
        return t.forEach(r => {
            Zo(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...N(this, Un).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = Rf(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === Mf && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...N(this, Un).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        N(this, ge).clear(),
        N(this, $n).clear()
    }
}
,
ge = new WeakMap,
$n = new WeakMap,
Un = new WeakMap,
Ai = new WeakMap,
Ni = new WeakMap,
Wn = new WeakMap,
Ri = new WeakMap,
Mi = new WeakMap,
Vg), v2 = S.createContext(void 0), x2 = ({client: e, children: t}) => (S.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
g.jsx(v2.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Wa() {
    return Wa = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Wa.apply(this, arguments)
}
var Gn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(Gn || (Gn = {}));
const om = "popstate";
function w2(e) {
    e === void 0 && (e = {});
    function t(r, i) {
        let {pathname: o, search: s, hash: a} = r.location;
        return Wc("", {
            pathname: o,
            search: s,
            hash: a
        }, i.state && i.state.usr || null, i.state && i.state.key || "default")
    }
    function n(r, i) {
        return typeof i == "string" ? i : Mx(i)
    }
    return b2(t, n, null, e)
}
function nt(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Rx(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function S2() {
    return Math.random().toString(36).substr(2, 8)
}
function sm(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function Wc(e, t, n, r) {
    return n === void 0 && (n = null),
    Wa({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? Al(t) : t, {
        state: n,
        key: t && t.key || r || S2()
    })
}
function Mx(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function Al(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function b2(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: i=document.defaultView, v5Compat: o=!1} = r
      , s = i.history
      , a = Gn.Pop
      , l = null
      , u = c();
    u == null && (u = 0,
    s.replaceState(Wa({}, s.state, {
        idx: u
    }), ""));
    function c() {
        return (s.state || {
            idx: null
        }).idx
    }
    function d() {
        a = Gn.Pop;
        let w = c()
          , m = w == null ? null : w - u;
        u = w,
        l && l({
            action: a,
            location: v.location,
            delta: m
        })
    }
    function f(w, m) {
        a = Gn.Push;
        let p = Wc(v.location, w, m);
        u = c() + 1;
        let y = sm(p, u)
          , b = v.createHref(p);
        try {
            s.pushState(y, "", b)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            i.location.assign(b)
        }
        o && l && l({
            action: a,
            location: v.location,
            delta: 1
        })
    }
    function h(w, m) {
        a = Gn.Replace;
        let p = Wc(v.location, w, m);
        u = c();
        let y = sm(p, u)
          , b = v.createHref(p);
        s.replaceState(y, "", b),
        o && l && l({
            action: a,
            location: v.location,
            delta: 0
        })
    }
    function x(w) {
        let m = i.location.origin !== "null" ? i.location.origin : i.location.href
          , p = typeof w == "string" ? w : Mx(w);
        return p = p.replace(/ $/, "%20"),
        nt(m, "No window.location.(origin|href) available to create URL for href: " + p),
        new URL(p,m)
    }
    let v = {
        get action() {
            return a
        },
        get location() {
            return e(i, s)
        },
        listen(w) {
            if (l)
                throw new Error("A history only accepts one active listener");
            return i.addEventListener(om, d),
            l = w,
            () => {
                i.removeEventListener(om, d),
                l = null
            }
        },
        createHref(w) {
            return t(i, w)
        },
        createURL: x,
        encodeLocation(w) {
            let m = x(w);
            return {
                pathname: m.pathname,
                search: m.search,
                hash: m.hash
            }
        },
        push: f,
        replace: h,
        go(w) {
            return s.go(w)
        }
    };
    return v
}
var am;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(am || (am = {}));
function C2(e, t, n) {
    return n === void 0 && (n = "/"),
    T2(e, t, n, !1)
}
function T2(e, t, n, r) {
    let i = typeof t == "string" ? Al(t) : t
      , o = Ox(i.pathname || "/", n);
    if (o == null)
        return null;
    let s = jx(e);
    E2(s);
    let a = null;
    for (let l = 0; a == null && l < s.length; ++l) {
        let u = I2(o);
        a = O2(s[l], u, r)
    }
    return a
}
function jx(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let i = (o, s, a) => {
        let l = {
            relativePath: a === void 0 ? o.path || "" : a,
            caseSensitive: o.caseSensitive === !0,
            childrenIndex: s,
            route: o
        };
        l.relativePath.startsWith("/") && (nt(l.relativePath.startsWith(r), 'Absolute route path "' + l.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        l.relativePath = l.relativePath.slice(r.length));
        let u = bi([r, l.relativePath])
          , c = n.concat(l);
        o.children && o.children.length > 0 && (nt(o.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        jx(o.children, t, c, u)),
        !(o.path == null && !o.index) && t.push({
            path: u,
            score: j2(u, o.index),
            routesMeta: c
        })
    }
    ;
    return e.forEach( (o, s) => {
        var a;
        if (o.path === "" || !((a = o.path) != null && a.includes("?")))
            i(o, s);
        else
            for (let l of Dx(o.path))
                i(o, s, l)
    }
    ),
    t
}
function Dx(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , i = n.endsWith("?")
      , o = n.replace(/\?$/, "");
    if (r.length === 0)
        return i ? [o, ""] : [o];
    let s = Dx(r.join("/"))
      , a = [];
    return a.push(...s.map(l => l === "" ? o : [o, l].join("/"))),
    i && a.push(...s),
    a.map(l => e.startsWith("/") && l === "" ? "/" : l)
}
function E2(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : D2(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const P2 = /^:[\w-]+$/
  , k2 = 3
  , A2 = 2
  , N2 = 1
  , R2 = 10
  , M2 = -2
  , lm = e => e === "*";
function j2(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(lm) && (r += M2),
    t && (r += A2),
    n.filter(i => !lm(i)).reduce( (i, o) => i + (P2.test(o) ? k2 : o === "" ? N2 : R2), r)
}
function D2(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, i) => r === t[i]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function O2(e, t, n) {
    let {routesMeta: r} = e
      , i = {}
      , o = "/"
      , s = [];
    for (let a = 0; a < r.length; ++a) {
        let l = r[a]
          , u = a === r.length - 1
          , c = o === "/" ? t : t.slice(o.length) || "/"
          , d = um({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: u
        }, c)
          , f = l.route;
        if (!d && u && n && !r[r.length - 1].route.index && (d = um({
            path: l.relativePath,
            caseSensitive: l.caseSensitive,
            end: !1
        }, c)),
        !d)
            return null;
        Object.assign(i, d.params),
        s.push({
            params: i,
            pathname: bi([o, d.pathname]),
            pathnameBase: _2(bi([o, d.pathnameBase])),
            route: f
        }),
        d.pathnameBase !== "/" && (o = bi([o, d.pathnameBase]))
    }
    return s
}
function um(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = L2(e.path, e.caseSensitive, e.end)
      , i = t.match(n);
    if (!i)
        return null;
    let o = i[0]
      , s = o.replace(/(.)\/+$/, "$1")
      , a = i.slice(1);
    return {
        params: r.reduce( (u, c, d) => {
            let {paramName: f, isOptional: h} = c;
            if (f === "*") {
                let v = a[d] || "";
                s = o.slice(0, o.length - v.length).replace(/(.)\/+$/, "$1")
            }
            const x = a[d];
            return h && !x ? u[f] = void 0 : u[f] = (x || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: o,
        pathnameBase: s,
        pattern: e
    }
}
function L2(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Rx(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, a, l) => (r.push({
        paramName: a,
        isOptional: l != null
    }),
    l ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"),
    [new RegExp(i,t ? void 0 : "i"), r]
}
function I2(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Rx(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Ox(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const bi = e => e.join("/").replace(/\/\/+/g, "/")
  , _2 = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function V2(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const Lx = ["post", "put", "patch", "delete"];
new Set(Lx);
const F2 = ["get", ...Lx];
new Set(F2);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function Ha() {
    return Ha = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    Ha.apply(this, arguments)
}
const z2 = S.createContext(null)
  , B2 = S.createContext(null)
  , Ix = S.createContext(null)
  , Nl = S.createContext(null)
  , Rl = S.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , _x = S.createContext(null);
function jf() {
    return S.useContext(Nl) != null
}
function Vx() {
    return jf() || nt(!1),
    S.useContext(Nl).location
}
function $2(e, t) {
    return U2(e, t)
}
function U2(e, t, n, r) {
    jf() || nt(!1);
    let {navigator: i} = S.useContext(Ix)
      , {matches: o} = S.useContext(Rl)
      , s = o[o.length - 1]
      , a = s ? s.params : {};
    s && s.pathname;
    let l = s ? s.pathnameBase : "/";
    s && s.route;
    let u = Vx(), c;
    if (t) {
        var d;
        let w = typeof t == "string" ? Al(t) : t;
        l === "/" || (d = w.pathname) != null && d.startsWith(l) || nt(!1),
        c = w
    } else
        c = u;
    let f = c.pathname || "/"
      , h = f;
    if (l !== "/") {
        let w = l.replace(/^\//, "").split("/");
        h = "/" + f.replace(/^\//, "").split("/").slice(w.length).join("/")
    }
    let x = C2(e, {
        pathname: h
    })
      , v = Q2(x && x.map(w => Object.assign({}, w, {
        params: Object.assign({}, a, w.params),
        pathname: bi([l, i.encodeLocation ? i.encodeLocation(w.pathname).pathname : w.pathname]),
        pathnameBase: w.pathnameBase === "/" ? l : bi([l, i.encodeLocation ? i.encodeLocation(w.pathnameBase).pathname : w.pathnameBase])
    })), o, n, r);
    return t && v ? S.createElement(Nl.Provider, {
        value: {
            location: Ha({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, c),
            navigationType: Gn.Pop
        }
    }, v) : v
}
function W2() {
    let e = Z2()
      , t = V2(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , i = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return S.createElement(S.Fragment, null, S.createElement("h2", null, "Unexpected Application Error!"), S.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? S.createElement("pre", {
        style: i
    }, n) : null, null)
}
const H2 = S.createElement(W2, null);
class K2 extends S.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? S.createElement(Rl.Provider, {
            value: this.props.routeContext
        }, S.createElement(_x.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function G2(e) {
    let {routeContext: t, match: n, children: r} = e
      , i = S.useContext(z2);
    return i && i.static && i.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (i.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(Rl.Provider, {
        value: t
    }, r)
}
function Q2(e, t, n, r) {
    var i;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var o;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((o = r) != null && o.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let s = e
      , a = (i = n) == null ? void 0 : i.errors;
    if (a != null) {
        let c = s.findIndex(d => d.route.id && (a == null ? void 0 : a[d.route.id]) !== void 0);
        c >= 0 || nt(!1),
        s = s.slice(0, Math.min(s.length, c + 1))
    }
    let l = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let c = 0; c < s.length; c++) {
            let d = s[c];
            if ((d.route.HydrateFallback || d.route.hydrateFallbackElement) && (u = c),
            d.route.id) {
                let {loaderData: f, errors: h} = n
                  , x = d.route.loader && f[d.route.id] === void 0 && (!h || h[d.route.id] === void 0);
                if (d.route.lazy || x) {
                    l = !0,
                    u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight( (c, d, f) => {
        let h, x = !1, v = null, w = null;
        n && (h = a && d.route.id ? a[d.route.id] : void 0,
        v = d.route.errorElement || H2,
        l && (u < 0 && f === 0 ? (x = !0,
        w = null) : u === f && (x = !0,
        w = d.route.hydrateFallbackElement || null)));
        let m = t.concat(s.slice(0, f + 1))
          , p = () => {
            let y;
            return h ? y = v : x ? y = w : d.route.Component ? y = S.createElement(d.route.Component, null) : d.route.element ? y = d.route.element : y = c,
            S.createElement(G2, {
                match: d,
                routeContext: {
                    outlet: c,
                    matches: m,
                    isDataRoute: n != null
                },
                children: y
            })
        }
        ;
        return n && (d.route.ErrorBoundary || d.route.errorElement || f === 0) ? S.createElement(K2, {
            location: n.location,
            revalidation: n.revalidation,
            component: v,
            error: h,
            children: p(),
            routeContext: {
                outlet: null,
                matches: m,
                isDataRoute: !0
            }
        }) : p()
    }
    , null)
}
var Hc = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(Hc || {});
function Y2(e) {
    let t = S.useContext(B2);
    return t || nt(!1),
    t
}
function q2(e) {
    let t = S.useContext(Rl);
    return t || nt(!1),
    t
}
function X2(e) {
    let t = q2()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || nt(!1),
    n.route.id
}
function Z2() {
    var e;
    let t = S.useContext(_x)
      , n = Y2(Hc.UseRouteError)
      , r = X2(Hc.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function J2(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function Kc(e) {
    nt(!1)
}
function eA(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: i=Gn.Pop, navigator: o, static: s=!1, future: a} = e;
    jf() && nt(!1);
    let l = t.replace(/^\/*/, "/")
      , u = S.useMemo( () => ({
        basename: l,
        navigator: o,
        static: s,
        future: Ha({
            v7_relativeSplatPath: !1
        }, a)
    }), [l, a, o, s]);
    typeof r == "string" && (r = Al(r));
    let {pathname: c="/", search: d="", hash: f="", state: h=null, key: x="default"} = r
      , v = S.useMemo( () => {
        let w = Ox(c, l);
        return w == null ? null : {
            location: {
                pathname: w,
                search: d,
                hash: f,
                state: h,
                key: x
            },
            navigationType: i
        }
    }
    , [l, c, d, f, h, x, i]);
    return v == null ? null : S.createElement(Ix.Provider, {
        value: u
    }, S.createElement(Nl.Provider, {
        children: n,
        value: v
    }))
}
function tA(e) {
    let {children: t, location: n} = e;
    return $2(Gc(t), n)
}
new Promise( () => {}
);
function Gc(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return S.Children.forEach(e, (r, i) => {
        if (!S.isValidElement(r))
            return;
        let o = [...t, i];
        if (r.type === S.Fragment) {
            n.push.apply(n, Gc(r.props.children, o));
            return
        }
        r.type !== Kc && nt(!1),
        !r.props.index || !r.props.children || nt(!1);
        let s = {
            id: r.props.id || o.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (s.children = Gc(r.props.children, o)),
        n.push(s)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const nA = "6";
try {
    window.__reactRouterVersion = nA
} catch {}
const rA = "startTransition"
  , cm = bd[rA];
function iA(e) {
    let {basename: t, children: n, future: r, window: i} = e
      , o = S.useRef();
    o.current == null && (o.current = w2({
        window: i,
        v5Compat: !0
    }));
    let s = o.current
      , [a,l] = S.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = r || {}
      , c = S.useCallback(d => {
        u && cm ? cm( () => l(d)) : l(d)
    }
    , [l, u]);
    return S.useLayoutEffect( () => s.listen(c), [s, c]),
    S.useEffect( () => J2(r), [r]),
    S.createElement(eA, {
        basename: t,
        children: n,
        location: a.location,
        navigationType: a.action,
        navigator: s,
        future: r
    })
}
var dm;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(dm || (dm = {}));
var fm;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(fm || (fm = {}));
const oA = N0("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline",
            hero: "bg-primary text-primary-foreground hover:bg-primary/90 font-heading font-semibold text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all",
            "hero-outline": "border-2 border-primary/40 text-primary hover:bg-primary/10 font-heading font-medium",
            teal: "bg-secondary text-secondary-foreground hover:bg-secondary/90 font-heading font-semibold shadow-lg"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , rr = S.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...i}, o) => {
    const s = r ? LC : "button";
    return g.jsx(s, {
        className: ht(oA({
            variant: t,
            size: n,
            className: e
        })),
        ref: o,
        ...i
    })
}
);
rr.displayName = "Button";
const hm = [{
    label: "How It Works",
    href: "#how-it-works"
}, {
    label: "Price Tracking",
    href: "#price-tracking"
}, {
    label: "Pricing",
    href: "#fees"
}, {
    label: "FAQ",
    href: "#faq"
}, {
    label: "Contact",
    href: "#forms"
}];
function sA() {
    const [e,t] = S.useState(!1);
    return g.jsxs("nav", {
        className: "fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50",
        children: [g.jsxs("div", {
            className: "container mx-auto flex items-center justify-between h-16 px-4",
            children: [g.jsxs("a", {
                href: "#",
                className: "font-heading text-xl font-bold tracking-tight",
                children: [g.jsx("span", {
                    className: "text-foreground",
                    children: "Affiliate"
                }), g.jsx("span", {
                    className: "text-gradient",
                    children: " Warehouse"
                })]
            }), g.jsxs("div", {
                className: "hidden md:flex items-center gap-6",
                children: [hm.map(n => g.jsx("a", {
                    href: n.href,
                    className: "text-sm text-muted-foreground hover:text-foreground transition-colors",
                    children: n.label
                }, n.href)), g.jsx(rr, {
                    variant: "hero",
                    size: "sm",
                    asChild: !0,
                    children: g.jsx("a", {
                        href: "#forms",
                        children: "Apply Now"
                    })
                })]
            }), g.jsx("button", {
                className: "md:hidden text-foreground",
                onClick: () => t(!e),
                "aria-label": "Toggle menu",
                children: e ? g.jsx(L0, {
                    size: 24
                }) : g.jsx(FT, {
                    size: 24
                })
            })]
        }), e && g.jsxs("div", {
            className: "md:hidden bg-background border-b border-border px-4 pb-4 space-y-2",
            children: [hm.map(n => g.jsx("a", {
                href: n.href,
                className: "block py-2 text-sm text-muted-foreground hover:text-foreground",
                onClick: () => t(!1),
                children: n.label
            }, n.href)), g.jsx(rr, {
                variant: "hero",
                size: "sm",
                className: "w-full",
                asChild: !0,
                children: g.jsx("a", {
                    href: "#forms",
                    onClick: () => t(!1),
                    children: "Apply Now"
                })
            })]
        })]
    })
}
const Fx = S.createContext({});
function aA(e) {
    const t = S.useRef(null);
    return t.current === null && (t.current = e()),
    t.current
}
const lA = typeof window < "u"
  , uA = lA ? S.useLayoutEffect : S.useEffect
  , Df = S.createContext(null);
function Of(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}
function Ka(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const sn = (e, t, n) => n > t ? t : n < e ? e : n;
let Ml = () => {}
  , Bi = () => {}
;
const bn = {}
  , zx = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Bx(e) {
    return typeof e == "object" && e !== null
}
const $x = e => /^0[^.\s]+$/u.test(e);
function Ux(e) {
    let t;
    return () => (t === void 0 && (t = e()),
    t)
}
const St = e => e
  , cA = (e, t) => n => t(e(n))
  , ps = (...e) => e.reduce(cA)
  , Jo = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r
}
;
class Lf {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return Of(this.subscriptions, t),
        () => Ka(this.subscriptions, t)
    }
    notify(t, n, r) {
        const i = this.subscriptions.length;
        if (i)
            if (i === 1)
                this.subscriptions[0](t, n, r);
            else
                for (let o = 0; o < i; o++) {
                    const s = this.subscriptions[o];
                    s && s(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const bt = e => e * 1e3
  , xt = e => e / 1e3;
function Wx(e, t) {
    return t ? e * (1e3 / t) : 0
}
const Hx = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e
  , dA = 1e-7
  , fA = 12;
function hA(e, t, n, r, i) {
    let o, s, a = 0;
    do
        s = t + (n - t) / 2,
        o = Hx(s, r, i) - e,
        o > 0 ? n = s : t = s;
    while (Math.abs(o) > dA && ++a < fA);
    return s
}
function ms(e, t, n, r) {
    if (e === t && n === r)
        return St;
    const i = o => hA(o, 0, 1, e, n);
    return o => o === 0 || o === 1 ? o : Hx(i(o), t, r)
}
const Kx = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2
  , Gx = e => t => 1 - e(1 - t)
  , Qx = ms(.33, 1.53, .69, .99)
  , If = Gx(Qx)
  , Yx = Kx(If)
  , qx = e => (e *= 2) < 1 ? .5 * If(e) : .5 * (2 - Math.pow(2, -10 * (e - 1)))
  , _f = e => 1 - Math.sin(Math.acos(e))
  , Xx = Gx(_f)
  , Zx = Kx(_f)
  , pA = ms(.42, 0, 1, 1)
  , mA = ms(0, 0, .58, 1)
  , Jx = ms(.42, 0, .58, 1)
  , gA = e => Array.isArray(e) && typeof e[0] != "number"
  , ew = e => Array.isArray(e) && typeof e[0] == "number"
  , pm = {
    linear: St,
    easeIn: pA,
    easeInOut: Jx,
    easeOut: mA,
    circIn: _f,
    circInOut: Zx,
    circOut: Xx,
    backIn: If,
    backInOut: Yx,
    backOut: Qx,
    anticipate: qx
}
  , yA = e => typeof e == "string"
  , mm = e => {
    if (ew(e)) {
        Bi(e.length === 4, "Cubic bezier arrays must contain four numerical values.", "cubic-bezier-length");
        const [t,n,r,i] = e;
        return ms(t, n, r, i)
    } else if (yA(e))
        return Bi(pm[e] !== void 0, `Invalid easing type '${e}'`, "invalid-easing-type"),
        pm[e];
    return e
}
  , Ws = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"]
  , gm = {
    value: null,
    addProjectionMetrics: null
};
function vA(e, t) {
    let n = new Set
      , r = new Set
      , i = !1
      , o = !1;
    const s = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , l = 0;
    function u(d) {
        s.has(d) && (c.schedule(d),
        e()),
        l++,
        d(a)
    }
    const c = {
        schedule: (d, f=!1, h=!1) => {
            const v = h && i ? n : r;
            return f && s.add(d),
            v.has(d) || v.add(d),
            d
        }
        ,
        cancel: d => {
            r.delete(d),
            s.delete(d)
        }
        ,
        process: d => {
            if (a = d,
            i) {
                o = !0;
                return
            }
            i = !0,
            [n,r] = [r, n],
            n.forEach(u),
            t && gm.value && gm.value.frameloop[t].push(l),
            l = 0,
            n.clear(),
            i = !1,
            o && (o = !1,
            c.process(d))
        }
    };
    return c
}
const xA = 40;
function tw(e, t) {
    let n = !1
      , r = !0;
    const i = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    }
      , o = () => n = !0
      , s = Ws.reduce( (y, b) => (y[b] = vA(o, t ? b : void 0),
    y), {})
      , {setup: a, read: l, resolveKeyframes: u, preUpdate: c, update: d, preRender: f, render: h, postRender: x} = s
      , v = () => {
        const y = bn.useManualTiming ? i.timestamp : performance.now();
        n = !1,
        bn.useManualTiming || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(y - i.timestamp, xA), 1)),
        i.timestamp = y,
        i.isProcessing = !0,
        a.process(i),
        l.process(i),
        u.process(i),
        c.process(i),
        d.process(i),
        f.process(i),
        h.process(i),
        x.process(i),
        i.isProcessing = !1,
        n && t && (r = !1,
        e(v))
    }
      , w = () => {
        n = !0,
        r = !0,
        i.isProcessing || e(v)
    }
    ;
    return {
        schedule: Ws.reduce( (y, b) => {
            const C = s[b];
            return y[b] = (T, E=!1, P=!1) => (n || w(),
            C.schedule(T, E, P)),
            y
        }
        , {}),
        cancel: y => {
            for (let b = 0; b < Ws.length; b++)
                s[Ws[b]].cancel(y)
        }
        ,
        state: i,
        steps: s
    }
}
const {schedule: oe, cancel: ur, state: Me, steps: bu} = tw(typeof requestAnimationFrame < "u" ? requestAnimationFrame : St, !0);
let la;
function wA() {
    la = void 0
}
const He = {
    now: () => (la === void 0 && He.set(Me.isProcessing || bn.useManualTiming ? Me.timestamp : performance.now()),
    la),
    set: e => {
        la = e,
        queueMicrotask(wA)
    }
}
  , nw = e => t => typeof t == "string" && t.startsWith(e)
  , rw = nw("--")
  , SA = nw("var(--")
  , Vf = e => SA(e) ? bA.test(e.split("/*")[0].trim()) : !1
  , bA = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ym(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const qi = {
    test: e => typeof e == "number",
    parse: parseFloat,
    transform: e => e
}
  , es = {
    ...qi,
    transform: e => sn(0, 1, e)
}
  , Hs = {
    ...qi,
    default: 1
}
  , Ao = e => Math.round(e * 1e5) / 1e5
  , Ff = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function CA(e) {
    return e == null
}
const TA = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu
  , zf = (e, t) => n => !!(typeof n == "string" && TA.test(n) && n.startsWith(e) || t && !CA(n) && Object.prototype.hasOwnProperty.call(n, t))
  , iw = (e, t, n) => r => {
    if (typeof r != "string")
        return r;
    const [i,o,s,a] = r.match(Ff);
    return {
        [e]: parseFloat(i),
        [t]: parseFloat(o),
        [n]: parseFloat(s),
        alpha: a !== void 0 ? parseFloat(a) : 1
    }
}
  , EA = e => sn(0, 255, e)
  , Cu = {
    ...qi,
    transform: e => Math.round(EA(e))
}
  , Tr = {
    test: zf("rgb", "red"),
    parse: iw("red", "green", "blue"),
    transform: ({red: e, green: t, blue: n, alpha: r=1}) => "rgba(" + Cu.transform(e) + ", " + Cu.transform(t) + ", " + Cu.transform(n) + ", " + Ao(es.transform(r)) + ")"
};
function PA(e) {
    let t = ""
      , n = ""
      , r = ""
      , i = "";
    return e.length > 5 ? (t = e.substring(1, 3),
    n = e.substring(3, 5),
    r = e.substring(5, 7),
    i = e.substring(7, 9)) : (t = e.substring(1, 2),
    n = e.substring(2, 3),
    r = e.substring(3, 4),
    i = e.substring(4, 5),
    t += t,
    n += n,
    r += r,
    i += i),
    {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: i ? parseInt(i, 16) / 255 : 1
    }
}
const Qc = {
    test: zf("#"),
    parse: PA,
    transform: Tr.transform
}
  , gs = e => ({
    test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
})
  , On = gs("deg")
  , nn = gs("%")
  , V = gs("px")
  , kA = gs("vh")
  , AA = gs("vw")
  , vm = {
    ...nn,
    parse: e => nn.parse(e) / 100,
    transform: e => nn.transform(e * 100)
}
  , ui = {
    test: zf("hsl", "hue"),
    parse: iw("hue", "saturation", "lightness"),
    transform: ({hue: e, saturation: t, lightness: n, alpha: r=1}) => "hsla(" + Math.round(e) + ", " + nn.transform(Ao(t)) + ", " + nn.transform(Ao(n)) + ", " + Ao(es.transform(r)) + ")"
}
  , be = {
    test: e => Tr.test(e) || Qc.test(e) || ui.test(e),
    parse: e => Tr.test(e) ? Tr.parse(e) : ui.test(e) ? ui.parse(e) : Qc.parse(e),
    transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Tr.transform(e) : ui.transform(e),
    getAnimatableNone: e => {
        const t = be.parse(e);
        return t.alpha = 0,
        be.transform(t)
    }
}
  , NA = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function RA(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(Ff)) == null ? void 0 : t.length) || 0) + (((n = e.match(NA)) == null ? void 0 : n.length) || 0) > 0
}
const ow = "number"
  , sw = "color"
  , MA = "var"
  , jA = "var("
  , xm = "${}"
  , DA = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function ts(e) {
    const t = e.toString()
      , n = []
      , r = {
        color: [],
        number: [],
        var: []
    }
      , i = [];
    let o = 0;
    const a = t.replace(DA, l => (be.test(l) ? (r.color.push(o),
    i.push(sw),
    n.push(be.parse(l))) : l.startsWith(jA) ? (r.var.push(o),
    i.push(MA),
    n.push(l)) : (r.number.push(o),
    i.push(ow),
    n.push(parseFloat(l))),
    ++o,
    xm)).split(xm);
    return {
        values: n,
        split: a,
        indexes: r,
        types: i
    }
}
function aw(e) {
    return ts(e).values
}
function lw(e) {
    const {split: t, types: n} = ts(e)
      , r = t.length;
    return i => {
        let o = "";
        for (let s = 0; s < r; s++)
            if (o += t[s],
            i[s] !== void 0) {
                const a = n[s];
                a === ow ? o += Ao(i[s]) : a === sw ? o += be.transform(i[s]) : o += i[s]
            }
        return o
    }
}
const OA = e => typeof e == "number" ? 0 : be.test(e) ? be.getAnimatableNone(e) : e;
function LA(e) {
    const t = aw(e);
    return lw(e)(t.map(OA))
}
const zt = {
    test: RA,
    parse: aw,
    createTransformer: lw,
    getAnimatableNone: LA
};
function Tu(e, t, n) {
    return n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}
function IA({hue: e, saturation: t, lightness: n, alpha: r}) {
    e /= 360,
    t /= 100,
    n /= 100;
    let i = 0
      , o = 0
      , s = 0;
    if (!t)
        i = o = s = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t
          , l = 2 * n - a;
        i = Tu(l, a, e + 1 / 3),
        o = Tu(l, a, e),
        s = Tu(l, a, e - 1 / 3)
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(o * 255),
        blue: Math.round(s * 255),
        alpha: r
    }
}
function Ga(e, t) {
    return n => n > 0 ? t : e
}
const he = (e, t, n) => e + (t - e) * n
  , Eu = (e, t, n) => {
    const r = e * e
      , i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i)
}
  , _A = [Qc, Tr, ui]
  , VA = e => _A.find(t => t.test(e));
function wm(e) {
    const t = VA(e);
    if (Ml(!!t, `'${e}' is not an animatable color. Use the equivalent color code instead.`, "color-not-animatable"),
    !t)
        return !1;
    let n = t.parse(e);
    return t === ui && (n = IA(n)),
    n
}
const Sm = (e, t) => {
    const n = wm(e)
      , r = wm(t);
    if (!n || !r)
        return Ga(e, t);
    const i = {
        ...n
    };
    return o => (i.red = Eu(n.red, r.red, o),
    i.green = Eu(n.green, r.green, o),
    i.blue = Eu(n.blue, r.blue, o),
    i.alpha = he(n.alpha, r.alpha, o),
    Tr.transform(i))
}
  , Yc = new Set(["none", "hidden"]);
function FA(e, t) {
    return Yc.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}
function zA(e, t) {
    return n => he(e, t, n)
}
function Bf(e) {
    return typeof e == "number" ? zA : typeof e == "string" ? Vf(e) ? Ga : be.test(e) ? Sm : UA : Array.isArray(e) ? uw : typeof e == "object" ? be.test(e) ? Sm : BA : Ga
}
function uw(e, t) {
    const n = [...e]
      , r = n.length
      , i = e.map( (o, s) => Bf(o)(o, t[s]));
    return o => {
        for (let s = 0; s < r; s++)
            n[s] = i[s](o);
        return n
    }
}
function BA(e, t) {
    const n = {
        ...e,
        ...t
    }
      , r = {};
    for (const i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = Bf(e[i])(e[i], t[i]));
    return i => {
        for (const o in r)
            n[o] = r[o](i);
        return n
    }
}
function $A(e, t) {
    const n = []
      , r = {
        color: 0,
        var: 0,
        number: 0
    };
    for (let i = 0; i < t.values.length; i++) {
        const o = t.types[i]
          , s = e.indexes[o][r[o]]
          , a = e.values[s] ?? 0;
        n[i] = a,
        r[o]++
    }
    return n
}
const UA = (e, t) => {
    const n = zt.createTransformer(t)
      , r = ts(e)
      , i = ts(t);
    return r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length ? Yc.has(e) && !i.values.length || Yc.has(t) && !r.values.length ? FA(e, t) : ps(uw($A(r, i), i.values), n) : (Ml(!0, `Complex values '${e}' and '${t}' too different to mix. Ensure all colors are of the same type, and that each contains the same quantity of number and color values. Falling back to instant transition.`, "complex-values-different"),
    Ga(e, t))
}
;
function cw(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? he(e, t, n) : Bf(e)(e, t)
}
const WA = e => {
    const t = ({timestamp: n}) => e(n);
    return {
        start: (n=!0) => oe.update(t, n),
        stop: () => ur(t),
        now: () => Me.isProcessing ? Me.timestamp : He.now()
    }
}
  , dw = (e, t, n=10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let o = 0; o < i; o++)
        r += Math.round(e(o / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`
}
  , Qa = 2e4;
function $f(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Qa; )
        t += n,
        r = e.next(t);
    return t >= Qa ? 1 / 0 : t
}
function HA(e, t=100, n) {
    const r = n({
        ...e,
        keyframes: [0, t]
    })
      , i = Math.min($f(r), Qa);
    return {
        type: "keyframes",
        ease: o => r.next(i * o).value / t,
        duration: xt(i)
    }
}
const KA = 5;
function fw(e, t, n) {
    const r = Math.max(t - KA, 0);
    return Wx(n - e(r), t - r)
}
const de = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
}
  , Pu = .001;
function GA({duration: e=de.duration, bounce: t=de.bounce, velocity: n=de.velocity, mass: r=de.mass}) {
    let i, o;
    Ml(e <= bt(de.maxDuration), "Spring duration must be 10 seconds or less", "spring-duration-limit");
    let s = 1 - t;
    s = sn(de.minDamping, de.maxDamping, s),
    e = sn(de.minDuration, de.maxDuration, xt(e)),
    s < 1 ? (i = u => {
        const c = u * s
          , d = c * e
          , f = c - n
          , h = qc(u, s)
          , x = Math.exp(-d);
        return Pu - f / h * x
    }
    ,
    o = u => {
        const d = u * s * e
          , f = d * n + n
          , h = Math.pow(s, 2) * Math.pow(u, 2) * e
          , x = Math.exp(-d)
          , v = qc(Math.pow(u, 2), s);
        return (-i(u) + Pu > 0 ? -1 : 1) * ((f - h) * x) / v
    }
    ) : (i = u => {
        const c = Math.exp(-u * e)
          , d = (u - n) * e + 1;
        return -Pu + c * d
    }
    ,
    o = u => {
        const c = Math.exp(-u * e)
          , d = (n - u) * (e * e);
        return c * d
    }
    );
    const a = 5 / e
      , l = YA(i, o, a);
    if (e = bt(e),
    isNaN(l))
        return {
            stiffness: de.stiffness,
            damping: de.damping,
            duration: e
        };
    {
        const u = Math.pow(l, 2) * r;
        return {
            stiffness: u,
            damping: s * 2 * Math.sqrt(r * u),
            duration: e
        }
    }
}
const QA = 12;
function YA(e, t, n) {
    let r = n;
    for (let i = 1; i < QA; i++)
        r = r - e(r) / t(r);
    return r
}
function qc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const qA = ["duration", "bounce"]
  , XA = ["stiffness", "damping", "mass"];
function bm(e, t) {
    return t.some(n => e[n] !== void 0)
}
function ZA(e) {
    let t = {
        velocity: de.velocity,
        stiffness: de.stiffness,
        damping: de.damping,
        mass: de.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!bm(e, XA) && bm(e, qA))
        if (t.velocity = 0,
        e.visualDuration) {
            const n = e.visualDuration
              , r = 2 * Math.PI / (n * 1.2)
              , i = r * r
              , o = 2 * sn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
            t = {
                ...t,
                mass: de.mass,
                stiffness: i,
                damping: o
            }
        } else {
            const n = GA({
                ...e,
                velocity: 0
            });
            t = {
                ...t,
                ...n,
                mass: de.mass
            },
            t.isResolvedFromDuration = !0
        }
    return t
}
function Ya(e=de.visualDuration, t=de.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {restSpeed: r, restDelta: i} = n;
    const o = n.keyframes[0]
      , s = n.keyframes[n.keyframes.length - 1]
      , a = {
        done: !1,
        value: o
    }
      , {stiffness: l, damping: u, mass: c, duration: d, velocity: f, isResolvedFromDuration: h} = ZA({
        ...n,
        velocity: -xt(n.velocity || 0)
    })
      , x = f || 0
      , v = u / (2 * Math.sqrt(l * c))
      , w = s - o
      , m = xt(Math.sqrt(l / c))
      , p = Math.abs(w) < 5;
    r || (r = p ? de.restSpeed.granular : de.restSpeed.default),
    i || (i = p ? de.restDelta.granular : de.restDelta.default);
    let y;
    if (v < 1) {
        const C = qc(m, v);
        y = T => {
            const E = Math.exp(-v * m * T);
            return s - E * ((x + v * m * w) / C * Math.sin(C * T) + w * Math.cos(C * T))
        }
    } else if (v === 1)
        y = C => s - Math.exp(-m * C) * (w + (x + m * w) * C);
    else {
        const C = m * Math.sqrt(v * v - 1);
        y = T => {
            const E = Math.exp(-v * m * T)
              , P = Math.min(C * T, 300);
            return s - E * ((x + v * m * w) * Math.sinh(P) + C * w * Math.cosh(P)) / C
        }
    }
    const b = {
        calculatedDuration: h && d || null,
        next: C => {
            const T = y(C);
            if (h)
                a.done = C >= d;
            else {
                let E = C === 0 ? x : 0;
                v < 1 && (E = C === 0 ? bt(x) : fw(y, C, T));
                const P = Math.abs(E) <= r
                  , M = Math.abs(s - T) <= i;
                a.done = P && M
            }
            return a.value = a.done ? s : T,
            a
        }
        ,
        toString: () => {
            const C = Math.min($f(b), Qa)
              , T = dw(E => b.next(C * E).value, C, 30);
            return C + "ms " + T
        }
        ,
        toTransition: () => {}
    };
    return b
}
Ya.applyToOptions = e => {
    const t = HA(e, 100, Ya);
    return e.ease = t.ease,
    e.duration = bt(t.duration),
    e.type = "keyframes",
    e
}
;
function Xc({keyframes: e, velocity: t=0, power: n=.8, timeConstant: r=325, bounceDamping: i=10, bounceStiffness: o=500, modifyTarget: s, min: a, max: l, restDelta: u=.5, restSpeed: c}) {
    const d = e[0]
      , f = {
        done: !1,
        value: d
    }
      , h = P => a !== void 0 && P < a || l !== void 0 && P > l
      , x = P => a === void 0 ? l : l === void 0 || Math.abs(a - P) < Math.abs(l - P) ? a : l;
    let v = n * t;
    const w = d + v
      , m = s === void 0 ? w : s(w);
    m !== w && (v = m - d);
    const p = P => -v * Math.exp(-P / r)
      , y = P => m + p(P)
      , b = P => {
        const M = p(P)
          , j = y(P);
        f.done = Math.abs(M) <= u,
        f.value = f.done ? m : j
    }
    ;
    let C, T;
    const E = P => {
        h(f.value) && (C = P,
        T = Ya({
            keyframes: [f.value, x(f.value)],
            velocity: fw(y, P, f.value),
            damping: i,
            stiffness: o,
            restDelta: u,
            restSpeed: c
        }))
    }
    ;
    return E(0),
    {
        calculatedDuration: null,
        next: P => {
            let M = !1;
            return !T && C === void 0 && (M = !0,
            b(P),
            E(P)),
            C !== void 0 && P >= C ? T.next(P - C) : (!M && b(P),
            f)
        }
    }
}
function JA(e, t, n) {
    const r = []
      , i = n || bn.mix || cw
      , o = e.length - 1;
    for (let s = 0; s < o; s++) {
        let a = i(e[s], e[s + 1]);
        if (t) {
            const l = Array.isArray(t) ? t[s] || St : t;
            a = ps(l, a)
        }
        r.push(a)
    }
    return r
}
function eN(e, t, {clamp: n=!0, ease: r, mixer: i}={}) {
    const o = e.length;
    if (Bi(o === t.length, "Both input and output ranges must be the same length", "range-length"),
    o === 1)
        return () => t[0];
    if (o === 2 && t[0] === t[1])
        return () => t[1];
    const s = e[0] === e[1];
    e[0] > e[o - 1] && (e = [...e].reverse(),
    t = [...t].reverse());
    const a = JA(t, r, i)
      , l = a.length
      , u = c => {
        if (s && c < e[0])
            return t[0];
        let d = 0;
        if (l > 1)
            for (; d < e.length - 2 && !(c < e[d + 1]); d++)
                ;
        const f = Jo(e[d], e[d + 1], c);
        return a[d](f)
    }
    ;
    return n ? c => u(sn(e[0], e[o - 1], c)) : u
}
function tN(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const i = Jo(0, t, r);
        e.push(he(n, 1, i))
    }
}
function nN(e) {
    const t = [0];
    return tN(t, e.length - 1),
    t
}
function rN(e, t) {
    return e.map(n => n * t)
}
function iN(e, t) {
    return e.map( () => t || Jx).splice(0, e.length - 1)
}
function No({duration: e=300, keyframes: t, times: n, ease: r="easeInOut"}) {
    const i = gA(r) ? r.map(mm) : mm(r)
      , o = {
        done: !1,
        value: t[0]
    }
      , s = rN(n && n.length === t.length ? n : nN(t), e)
      , a = eN(s, t, {
        ease: Array.isArray(i) ? i : iN(t, i)
    });
    return {
        calculatedDuration: e,
        next: l => (o.value = a(l),
        o.done = l >= e,
        o)
    }
}
const oN = e => e !== null;
function Uf(e, {repeat: t, repeatType: n="loop"}, r, i=1) {
    const o = e.filter(oN)
      , a = i < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : o.length - 1;
    return !a || r === void 0 ? o[a] : r
}
const sN = {
    decay: Xc,
    inertia: Xc,
    tween: No,
    keyframes: No,
    spring: Ya
};
function hw(e) {
    typeof e.type == "string" && (e.type = sN[e.type])
}
class Wf {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        }
        )
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const aN = e => e / 100;
class Hf extends Wf {
    constructor(t) {
        super(),
        this.state = "idle",
        this.startTime = null,
        this.isStopped = !1,
        this.currentTime = 0,
        this.holdTime = null,
        this.playbackSpeed = 1,
        this.stop = () => {
            var r, i;
            const {motionValue: n} = this.options;
            n && n.updatedAt !== He.now() && this.tick(He.now()),
            this.isStopped = !0,
            this.state !== "idle" && (this.teardown(),
            (i = (r = this.options).onStop) == null || i.call(r))
        }
        ,
        this.options = t,
        this.initAnimation(),
        this.play(),
        t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {options: t} = this;
        hw(t);
        const {type: n=No, repeat: r=0, repeatDelay: i=0, repeatType: o, velocity: s=0} = t;
        let {keyframes: a} = t;
        const l = n || No;
        l !== No && typeof a[0] != "number" && (this.mixKeyframes = ps(aN, cw(a[0], a[1])),
        a = [0, 100]);
        const u = l({
            ...t,
            keyframes: a
        });
        o === "mirror" && (this.mirroredGenerator = l({
            ...t,
            keyframes: [...a].reverse(),
            velocity: -s
        })),
        u.calculatedDuration === null && (u.calculatedDuration = $f(u));
        const {calculatedDuration: c} = u;
        this.calculatedDuration = c,
        this.resolvedDuration = c + i,
        this.totalDuration = this.resolvedDuration * (r + 1) - i,
        this.generator = u
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n=!1) {
        const {generator: r, totalDuration: i, mixKeyframes: o, mirroredGenerator: s, resolvedDuration: a, calculatedDuration: l} = this;
        if (this.startTime === null)
            return r.next(0);
        const {delay: u=0, keyframes: c, repeat: d, repeatType: f, repeatDelay: h, type: x, onUpdate: v, finalKeyframe: w} = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)),
        n ? this.currentTime = t : this.updateTime(t);
        const m = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1)
          , p = this.playbackSpeed >= 0 ? m < 0 : m > i;
        this.currentTime = Math.max(m, 0),
        this.state === "finished" && this.holdTime === null && (this.currentTime = i);
        let y = this.currentTime
          , b = r;
        if (d) {
            const P = Math.min(this.currentTime, i) / a;
            let M = Math.floor(P)
              , j = P % 1;
            !j && P >= 1 && (j = 1),
            j === 1 && M--,
            M = Math.min(M, d + 1),
            !!(M % 2) && (f === "reverse" ? (j = 1 - j,
            h && (j -= h / a)) : f === "mirror" && (b = s)),
            y = sn(0, 1, j) * a
        }
        const C = p ? {
            done: !1,
            value: c[0]
        } : b.next(y);
        o && !p && (C.value = o(C.value));
        let {done: T} = C;
        !p && l !== null && (T = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
        const E = this.holdTime === null && (this.state === "finished" || this.state === "running" && T);
        return E && x !== Xc && (C.value = Uf(c, this.options, w, this.speed)),
        v && v(C.value),
        E && this.finish(),
        C
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return xt(this.calculatedDuration)
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + xt(t)
    }
    get time() {
        return xt(this.currentTime)
    }
    set time(t) {
        t = bt(t),
        this.currentTime = t,
        this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
        this.driver ? this.driver.start(!1) : (this.startTime = 0,
        this.state = "paused",
        this.holdTime = t,
        this.tick(t))
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        const n = this.playbackSpeed !== t;
        n && this.driver && this.updateTime(He.now()),
        this.playbackSpeed = t,
        n && this.driver && (this.time = xt(this.currentTime))
    }
    play() {
        var i, o;
        if (this.isStopped)
            return;
        const {driver: t=WA, startTime: n} = this.options;
        this.driver || (this.driver = t(s => this.tick(s))),
        (o = (i = this.options).onPlay) == null || o.call(i);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(),
        this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ?? r),
        this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
        this.holdTime = null,
        this.state = "running",
        this.driver.start()
    }
    pause() {
        this.state = "paused",
        this.updateTime(He.now()),
        this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(),
        this.state = "finished",
        this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(),
        this.teardown(),
        this.state = "finished",
        (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null,
        this.startTime = 0,
        this.tick(0),
        this.teardown(),
        (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle",
        this.stopDriver(),
        this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(),
        this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0,
        this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes",
        this.options.ease = "linear",
        this.initAnimation()),
        (n = this.driver) == null || n.stop(),
        t.observe(this)
    }
}
function lN(e) {
    for (let t = 1; t < e.length; t++)
        e[t] ?? (e[t] = e[t - 1])
}
const Er = e => e * 180 / Math.PI
  , Zc = e => {
    const t = Er(Math.atan2(e[1], e[0]));
    return Jc(t)
}
  , uN = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Zc,
    rotateZ: Zc,
    skewX: e => Er(Math.atan(e[1])),
    skewY: e => Er(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
}
  , Jc = e => (e = e % 360,
e < 0 && (e += 360),
e)
  , Cm = Zc
  , Tm = e => Math.sqrt(e[0] * e[0] + e[1] * e[1])
  , Em = e => Math.sqrt(e[4] * e[4] + e[5] * e[5])
  , cN = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: Tm,
    scaleY: Em,
    scale: e => (Tm(e) + Em(e)) / 2,
    rotateX: e => Jc(Er(Math.atan2(e[6], e[5]))),
    rotateY: e => Jc(Er(Math.atan2(-e[2], e[0]))),
    rotateZ: Cm,
    rotate: Cm,
    skewX: e => Er(Math.atan(e[4])),
    skewY: e => Er(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
};
function ed(e) {
    return e.includes("scale") ? 1 : 0
}
function td(e, t) {
    if (!e || e === "none")
        return ed(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, i;
    if (n)
        r = cN,
        i = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = uN,
        i = a
    }
    if (!i)
        return ed(t);
    const o = r[t]
      , s = i[1].split(",").map(fN);
    return typeof o == "function" ? o(s) : s[o]
}
const dN = (e, t) => {
    const {transform: n="none"} = getComputedStyle(e);
    return td(n, t)
}
;
function fN(e) {
    return parseFloat(e.trim())
}
const Xi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"]
  , Zi = new Set(Xi)
  , Pm = e => e === qi || e === V
  , hN = new Set(["x", "y", "z"])
  , pN = Xi.filter(e => !hN.has(e));
function mN(e) {
    const t = [];
    return pN.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]),
        r.set(n.startsWith("scale") ? 1 : 0))
    }
    ),
    t
}
const Qn = {
    width: ({x: e}, {paddingLeft: t="0", paddingRight: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({y: e}, {paddingTop: t="0", paddingBottom: n="0"}) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {top: t}) => parseFloat(t),
    left: (e, {left: t}) => parseFloat(t),
    bottom: ({y: e}, {top: t}) => parseFloat(t) + (e.max - e.min),
    right: ({x: e}, {left: t}) => parseFloat(t) + (e.max - e.min),
    x: (e, {transform: t}) => td(t, "x"),
    y: (e, {transform: t}) => td(t, "y")
};
Qn.translateX = Qn.x;
Qn.translateY = Qn.y;
const Or = new Set;
let nd = !1
  , rd = !1
  , id = !1;
function pw() {
    if (rd) {
        const e = Array.from(Or).filter(r => r.needsMeasurement)
          , t = new Set(e.map(r => r.element))
          , n = new Map;
        t.forEach(r => {
            const i = mN(r);
            i.length && (n.set(r, i),
            r.render())
        }
        ),
        e.forEach(r => r.measureInitialState()),
        t.forEach(r => {
            r.render();
            const i = n.get(r);
            i && i.forEach( ([o,s]) => {
                var a;
                (a = r.getValue(o)) == null || a.set(s)
            }
            )
        }
        ),
        e.forEach(r => r.measureEndState()),
        e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        }
        )
    }
    rd = !1,
    nd = !1,
    Or.forEach(e => e.complete(id)),
    Or.clear()
}
function mw() {
    Or.forEach(e => {
        e.readKeyframes(),
        e.needsMeasurement && (rd = !0)
    }
    )
}
function gN() {
    id = !0,
    mw(),
    pw(),
    id = !1
}
class Kf {
    constructor(t, n, r, i, o, s=!1) {
        this.state = "pending",
        this.isAsync = !1,
        this.needsMeasurement = !1,
        this.unresolvedKeyframes = [...t],
        this.onComplete = n,
        this.name = r,
        this.motionValue = i,
        this.element = o,
        this.isAsync = s
    }
    scheduleResolve() {
        this.state = "scheduled",
        this.isAsync ? (Or.add(this),
        nd || (nd = !0,
        oe.read(mw),
        oe.resolveKeyframes(pw))) : (this.readKeyframes(),
        this.complete())
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, name: n, element: r, motionValue: i} = this;
        if (t[0] === null) {
            const o = i == null ? void 0 : i.get()
              , s = t[t.length - 1];
            if (o !== void 0)
                t[0] = o;
            else if (r && n) {
                const a = r.readValue(n, s);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = s),
            i && o === void 0 && i.set(t[0])
        }
        lN(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t=!1) {
        this.state = "complete",
        this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
        Or.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Or.delete(this),
        this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const yN = e => e.startsWith("--");
function gw(e, t, n) {
    yN(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const vN = {};
function yw(e, t) {
    const n = Ux(e);
    return () => vN[t] ?? n()
}
const xN = yw( () => window.ScrollTimeline !== void 0, "scrollTimeline")
  , vw = yw( () => {
    try {
        document.createElement("div").animate({
            opacity: 0
        }, {
            easing: "linear(0, 1)"
        })
    } catch {
        return !1
    }
    return !0
}
, "linearEasing")
  , yo = ([e,t,n,r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`
  , km = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: yo([0, .65, .55, 1]),
    circOut: yo([.55, 0, 1, .45]),
    backIn: yo([.31, .01, .66, -.59]),
    backOut: yo([.33, 1.53, .69, .99])
};
function xw(e, t) {
    if (e)
        return typeof e == "function" ? vw() ? dw(e, t) : "ease-out" : ew(e) ? yo(e) : Array.isArray(e) ? e.map(n => xw(n, t) || km.easeOut) : km[e]
}
function wN(e, t, n, {delay: r=0, duration: i=300, repeat: o=0, repeatType: s="loop", ease: a="easeOut", times: l}={}, u=void 0) {
    const c = {
        [t]: n
    };
    l && (c.offset = l);
    const d = xw(a, i);
    Array.isArray(d) && (c.easing = d);
    const f = {
        delay: r,
        duration: i,
        easing: Array.isArray(d) ? "linear" : d,
        fill: "both",
        iterations: o + 1,
        direction: s === "reverse" ? "alternate" : "normal"
    };
    return u && (f.pseudoElement = u),
    e.animate(c, f)
}
function ww(e) {
    return typeof e == "function" && "applyToOptions"in e
}
function SN({type: e, ...t}) {
    return ww(e) && vw() ? e.applyToOptions(t) : (t.duration ?? (t.duration = 300),
    t.ease ?? (t.ease = "easeOut"),
    t)
}
class Sw extends Wf {
    constructor(t) {
        if (super(),
        this.finishedTime = null,
        this.isStopped = !1,
        this.manualStartTime = null,
        !t)
            return;
        const {element: n, name: r, keyframes: i, pseudoElement: o, allowFlatten: s=!1, finalKeyframe: a, onComplete: l} = t;
        this.isPseudoElement = !!o,
        this.allowFlatten = s,
        this.options = t,
        Bi(typeof t.type != "string", `Mini animate() doesn't support "type" as a string.`, "mini-spring");
        const u = SN(t);
        this.animation = wN(n, r, i, u, o),
        u.autoplay === !1 && this.animation.pause(),
        this.animation.onfinish = () => {
            if (this.finishedTime = this.time,
            !o) {
                const c = Uf(i, this.options, a, this.speed);
                this.updateMotionValue && this.updateMotionValue(c),
                gw(n, r, c),
                this.animation.cancel()
            }
            l == null || l(),
            this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null,
        this.animation.play(),
        this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped)
            return;
        this.isStopped = !0;
        const {state: t} = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
        this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var n, r, i;
        const t = (n = this.options) == null ? void 0 : n.element;
        !this.isPseudoElement && (t != null && t.isConnected) && ((i = (r = this.animation).commitStyles) == null || i.call(r))
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return xt(Number(t))
    }
    get iterationDuration() {
        const {delay: t=0} = this.options || {};
        return this.duration + xt(t)
    }
    get time() {
        return xt(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        const n = this.finishedTime !== null;
        this.manualStartTime = null,
        this.finishedTime = null,
        this.animation.currentTime = bt(t),
        n && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null),
        this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ?? Number(this.animation.startTime)
    }
    set startTime(t) {
        this.manualStartTime = this.animation.startTime = t
    }
    attachTimeline({timeline: t, rangeStart: n, rangeEnd: r, observe: i}) {
        var o;
        return this.allowFlatten && ((o = this.animation.effect) == null || o.updateTiming({
            easing: "linear"
        })),
        this.animation.onfinish = null,
        t && xN() ? (this.animation.timeline = t,
        n && (this.animation.rangeStart = n),
        r && (this.animation.rangeEnd = r),
        St) : i(this)
    }
}
const bw = {
    anticipate: qx,
    backInOut: Yx,
    circInOut: Zx
};
function bN(e) {
    return e in bw
}
function CN(e) {
    typeof e.ease == "string" && bN(e.ease) && (e.ease = bw[e.ease])
}
const ku = 10;
class TN extends Sw {
    constructor(t) {
        CN(t),
        hw(t),
        super(t),
        t.startTime !== void 0 && (this.startTime = t.startTime),
        this.options = t
    }
    updateMotionValue(t) {
        const {motionValue: n, onUpdate: r, onComplete: i, element: o, ...s} = this.options;
        if (!n)
            return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new Hf({
            ...s,
            autoplay: !1
        })
          , l = Math.max(ku, He.now() - this.startTime)
          , u = sn(0, ku, l - ku)
          , c = a.sample(l).value
          , {name: d} = this.options;
        o && d && gw(o, d, c),
        n.setWithVelocity(a.sample(Math.max(0, l - u)).value, c, u),
        a.stop()
    }
}
const Am = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (zt.test(e) || e === "0") && !e.startsWith("url("));
function EN(e) {
    const t = e[0];
    if (e.length === 1)
        return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t)
            return !0
}
function PN(e, t, n, r) {
    const i = e[0];
    if (i === null)
        return !1;
    if (t === "display" || t === "visibility")
        return !0;
    const o = e[e.length - 1]
      , s = Am(i, t)
      , a = Am(o, t);
    return Ml(s === a, `You are trying to animate ${t} from "${i}" to "${o}". "${s ? o : i}" is not an animatable value.`, "value-not-animatable"),
    !s || !a ? !1 : EN(e) || (n === "spring" || ww(n)) && r
}
function od(e) {
    e.duration = 0,
    e.type = "keyframes"
}
const kN = new Set(["opacity", "clipPath", "filter", "transform"])
  , AN = Ux( () => Object.hasOwnProperty.call(Element.prototype, "animate"));
function NN(e) {
    var c;
    const {motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: o, type: s} = e;
    if (!(((c = t == null ? void 0 : t.owner) == null ? void 0 : c.current)instanceof HTMLElement))
        return !1;
    const {onUpdate: l, transformTemplate: u} = t.owner.getProps();
    return AN() && n && kN.has(n) && (n !== "transform" || !u) && !l && !r && i !== "mirror" && o !== 0 && s !== "inertia"
}
const RN = 40;
class MN extends Wf {
    constructor({autoplay: t=!0, delay: n=0, type: r="keyframes", repeat: i=0, repeatDelay: o=0, repeatType: s="loop", keyframes: a, name: l, motionValue: u, element: c, ...d}) {
        var x;
        super(),
        this.stop = () => {
            var v, w;
            this._animation && (this._animation.stop(),
            (v = this.stopTimeline) == null || v.call(this)),
            (w = this.keyframeResolver) == null || w.cancel()
        }
        ,
        this.createdAt = He.now();
        const f = {
            autoplay: t,
            delay: n,
            type: r,
            repeat: i,
            repeatDelay: o,
            repeatType: s,
            name: l,
            motionValue: u,
            element: c,
            ...d
        }
          , h = (c == null ? void 0 : c.KeyframeResolver) || Kf;
        this.keyframeResolver = new h(a, (v, w, m) => this.onKeyframesResolved(v, w, f, !m),l,u,c),
        (x = this.keyframeResolver) == null || x.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, i) {
        var w, m;
        this.keyframeResolver = void 0;
        const {name: o, type: s, velocity: a, delay: l, isHandoff: u, onUpdate: c} = r;
        this.resolvedAt = He.now(),
        PN(t, o, s, a) || ((bn.instantAnimations || !l) && (c == null || c(Uf(t, r, n))),
        t[0] = t[t.length - 1],
        od(r),
        r.repeat = 0);
        const f = {
            startTime: i ? this.resolvedAt ? this.resolvedAt - this.createdAt > RN ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
            finalKeyframe: n,
            ...r,
            keyframes: t
        }
          , h = !u && NN(f)
          , x = (m = (w = f.motionValue) == null ? void 0 : w.owner) == null ? void 0 : m.current
          , v = h ? new TN({
            ...f,
            element: x
        }) : new Hf(f);
        v.finished.then( () => {
            this.notifyFinished()
        }
        ).catch(St),
        this.pendingTimeline && (this.stopTimeline = v.attachTimeline(this.pendingTimeline),
        this.pendingTimeline = void 0),
        this._animation = v
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then( () => {}
        )
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(),
        gN()),
        this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t,
        () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(),
        (t = this.keyframeResolver) == null || t.cancel()
    }
}
function Cw(e, t, n, r=0, i=1) {
    const o = Array.from(e).sort( (u, c) => u.sortNodePosition(c)).indexOf(t)
      , s = e.size
      , a = (s - 1) * r;
    return typeof n == "function" ? n(o, s) : i === 1 ? o * r : a - o * r
}
const jN = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function DN(e) {
    const t = jN.exec(e);
    if (!t)
        return [, ];
    const [,n,r,i] = t;
    return [`--${n ?? r}`, i]
}
const ON = 4;
function Tw(e, t, n=1) {
    Bi(n <= ON, `Max CSS variable fallback depth detected in property "${e}". This may indicate a circular fallback dependency.`, "max-css-var-depth");
    const [r,i] = DN(e);
    if (!r)
        return;
    const o = window.getComputedStyle(t).getPropertyValue(r);
    if (o) {
        const s = o.trim();
        return zx(s) ? parseFloat(s) : s
    }
    return Vf(i) ? Tw(i, t, n + 1) : i
}
const LN = {
    type: "spring",
    stiffness: 500,
    damping: 25,
    restSpeed: 10
}
  , IN = e => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10
})
  , _N = {
    type: "keyframes",
    duration: .8
}
  , VN = {
    type: "keyframes",
    ease: [.25, .1, .35, 1],
    duration: .3
}
  , FN = (e, {keyframes: t}) => t.length > 2 ? _N : Zi.has(e) ? e.startsWith("scale") ? IN(t[1]) : LN : VN
  , zN = e => e !== null;
function BN(e, {repeat: t, repeatType: n="loop"}, r) {
    const i = e.filter(zN)
      , o = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !o || r === void 0 ? i[o] : r
}
function Ew(e, t) {
    if (e != null && e.inherit && t) {
        const {inherit: n, ...r} = e;
        return {
            ...t,
            ...r
        }
    }
    return e
}
function Gf(e, t) {
    const n = (e == null ? void 0 : e[t]) ?? (e == null ? void 0 : e.default) ?? e;
    return n !== e ? Ew(n, e) : n
}
function $N({when: e, delay: t, delayChildren: n, staggerChildren: r, staggerDirection: i, repeat: o, repeatType: s, repeatDelay: a, from: l, elapsed: u, ...c}) {
    return !!Object.keys(c).length
}
const Qf = (e, t, n, r={}, i, o) => s => {
    const a = Gf(r, e) || {}
      , l = a.delay || r.delay || 0;
    let {elapsed: u=0} = r;
    u = u - bt(l);
    const c = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -u,
        onUpdate: f => {
            t.set(f),
            a.onUpdate && a.onUpdate(f)
        }
        ,
        onComplete: () => {
            s(),
            a.onComplete && a.onComplete()
        }
        ,
        name: e,
        motionValue: t,
        element: o ? void 0 : i
    };
    $N(a) || Object.assign(c, FN(e, c)),
    c.duration && (c.duration = bt(c.duration)),
    c.repeatDelay && (c.repeatDelay = bt(c.repeatDelay)),
    c.from !== void 0 && (c.keyframes[0] = c.from);
    let d = !1;
    if ((c.type === !1 || c.duration === 0 && !c.repeatDelay) && (od(c),
    c.delay === 0 && (d = !0)),
    (bn.instantAnimations || bn.skipAnimations || i != null && i.shouldSkipAnimations) && (d = !0,
    od(c),
    c.delay = 0),
    c.allowFlatten = !a.type && !a.ease,
    d && !o && t.get() !== void 0) {
        const f = BN(c.keyframes, a);
        if (f !== void 0) {
            oe.update( () => {
                c.onUpdate(f),
                c.onComplete()
            }
            );
            return
        }
    }
    return a.isSync ? new Hf(c) : new MN(c)
}
;
function Nm(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach( (n, r) => {
        t[0][r] = n.get(),
        t[1][r] = n.getVelocity()
    }
    ),
    t
}
function Yf(e, t, n, r) {
    if (typeof t == "function") {
        const [i,o] = Nm(r);
        t = t(n !== void 0 ? n : e.custom, i, o)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]),
    typeof t == "function") {
        const [i,o] = Nm(r);
        t = t(n !== void 0 ? n : e.custom, i, o)
    }
    return t
}
function Ci(e, t, n) {
    const r = e.getProps();
    return Yf(r, t, n !== void 0 ? n : r.custom, e)
}
const Pw = new Set(["width", "height", "top", "left", "right", "bottom", ...Xi])
  , Rm = 30
  , UN = e => !isNaN(parseFloat(e));
class WN {
    constructor(t, n={}) {
        this.canTrackVelocity = null,
        this.events = {},
        this.updateAndNotify = r => {
            var o;
            const i = He.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(),
            this.prev = this.current,
            this.setCurrent(r),
            this.current !== this.prev && ((o = this.events.change) == null || o.notify(this.current),
            this.dependents))
                for (const s of this.dependents)
                    s.dirty()
        }
        ,
        this.hasAnimated = !1,
        this.setCurrent(t),
        this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t,
        this.updatedAt = He.now(),
        this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = UN(this.current))
    }
    setPrevFrameValue(t=this.current) {
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new Lf);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(),
            oe.read( () => {
                this.events.change.getSize() || this.stop()
            }
            )
        }
        : r
    }
    clearListeners() {
        for (const t in this.events)
            this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t,
        this.stopPassiveEffect = n
    }
    set(t) {
        this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t)
    }
    setWithVelocity(t, n, r) {
        this.set(n),
        this.prev = void 0,
        this.prevFrameValue = t,
        this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n=!0) {
        this.updateAndNotify(t),
        this.prev = t,
        this.prevUpdatedAt = this.prevFrameValue = void 0,
        n && this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set),
        this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = He.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Rm)
            return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, Rm);
        return Wx(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(),
        new Promise(n => {
            this.hasAnimated = !0,
            this.animation = t(n),
            this.events.animationStart && this.events.animationStart.notify()
        }
        ).then( () => {
            this.events.animationComplete && this.events.animationComplete.notify(),
            this.clearAnimation()
        }
        )
    }
    stop() {
        this.animation && (this.animation.stop(),
        this.events.animationCancel && this.events.animationCancel.notify()),
        this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(),
        (n = this.events.destroy) == null || n.notify(),
        this.clearListeners(),
        this.stop(),
        this.stopPassiveEffect && this.stopPassiveEffect()
    }
}
function $i(e, t) {
    return new WN(e,t)
}
const sd = e => Array.isArray(e);
function HN(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, $i(n))
}
function KN(e) {
    return sd(e) ? e[e.length - 1] || 0 : e
}
function GN(e, t) {
    const n = Ci(e, t);
    let {transitionEnd: r={}, transition: i={}, ...o} = n || {};
    o = {
        ...o,
        ...r
    };
    for (const s in o) {
        const a = KN(o[s]);
        HN(e, s, a)
    }
}
const ze = e => !!(e && e.getVelocity);
function QN(e) {
    return !!(ze(e) && e.add)
}
function ad(e, t) {
    const n = e.getValue("willChange");
    if (QN(n))
        return n.add(t);
    if (!n && bn.WillChange) {
        const r = new bn.WillChange("auto");
        e.addValue("willChange", r),
        r.add(t)
    }
}
function qf(e) {
    return e.replace(/([A-Z])/g, t => `-${t.toLowerCase()}`)
}
const YN = "framerAppearId"
  , kw = "data-" + qf(YN);
function Aw(e) {
    return e.props[kw]
}
function qN({protectedKeys: e, needsAnimating: t}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1,
    r
}
function Nw(e, t, {delay: n=0, transitionOverride: r, type: i}={}) {
    let {transition: o, transitionEnd: s, ...a} = t;
    const l = e.getDefaultTransition();
    o = o ? Ew(o, l) : l;
    const u = o == null ? void 0 : o.reduceMotion;
    r && (o = r);
    const c = []
      , d = i && e.animationState && e.animationState.getState()[i];
    for (const f in a) {
        const h = e.getValue(f, e.latestValues[f] ?? null)
          , x = a[f];
        if (x === void 0 || d && qN(d, f))
            continue;
        const v = {
            delay: n,
            ...Gf(o || {}, f)
        }
          , w = h.get();
        if (w !== void 0 && !h.isAnimating && !Array.isArray(x) && x === w && !v.velocity)
            continue;
        let m = !1;
        if (window.MotionHandoffAnimation) {
            const b = Aw(e);
            if (b) {
                const C = window.MotionHandoffAnimation(b, f, oe);
                C !== null && (v.startTime = C,
                m = !0)
            }
        }
        ad(e, f);
        const p = u ?? e.shouldReduceMotion;
        h.start(Qf(f, h, x, p && Pw.has(f) ? {
            type: !1
        } : v, e, m));
        const y = h.animation;
        y && c.push(y)
    }
    if (s) {
        const f = () => oe.update( () => {
            s && GN(e, s)
        }
        );
        c.length ? Promise.all(c).then(f) : f()
    }
    return c
}
function ld(e, t, n={}) {
    var l;
    const r = Ci(e, t, n.type === "exit" ? (l = e.presenceContext) == null ? void 0 : l.custom : void 0);
    let {transition: i=e.getDefaultTransition() || {}} = r || {};
    n.transitionOverride && (i = n.transitionOverride);
    const o = r ? () => Promise.all(Nw(e, r, n)) : () => Promise.resolve()
      , s = e.variantChildren && e.variantChildren.size ? (u=0) => {
        const {delayChildren: c=0, staggerChildren: d, staggerDirection: f} = i;
        return XN(e, t, u, c, d, f, n)
    }
    : () => Promise.resolve()
      , {when: a} = i;
    if (a) {
        const [u,c] = a === "beforeChildren" ? [o, s] : [s, o];
        return u().then( () => c())
    } else
        return Promise.all([o(), s(n.delay)])
}
function XN(e, t, n=0, r=0, i=0, o=1, s) {
    const a = [];
    for (const l of e.variantChildren)
        l.notify("AnimationStart", t),
        a.push(ld(l, t, {
            ...s,
            delay: n + (typeof r == "function" ? 0 : r) + Cw(e.variantChildren, l, r, i, o)
        }).then( () => l.notify("AnimationComplete", t)));
    return Promise.all(a)
}
function ZN(e, t, n={}) {
    e.notify("AnimationStart", t);
    let r;
    if (Array.isArray(t)) {
        const i = t.map(o => ld(e, o, n));
        r = Promise.all(i)
    } else if (typeof t == "string")
        r = ld(e, t, n);
    else {
        const i = typeof t == "function" ? Ci(e, t, n.custom) : t;
        r = Promise.all(Nw(e, i, n))
    }
    return r.then( () => {
        e.notify("AnimationComplete", t)
    }
    )
}
const JN = {
    test: e => e === "auto",
    parse: e => e
}
  , Rw = e => t => t.test(e)
  , Mw = [qi, V, nn, On, AA, kA, JN]
  , Mm = e => Mw.find(Rw(e));
function eR(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || $x(e) : !0
}
const tR = new Set(["brightness", "contrast", "saturate", "opacity"]);
function nR(e) {
    const [t,n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow")
        return e;
    const [r] = n.match(Ff) || [];
    if (!r)
        return e;
    const i = n.replace(r, "");
    let o = tR.has(t) ? 1 : 0;
    return r !== n && (o *= 100),
    t + "(" + o + i + ")"
}
const rR = /\b([a-z-]*)\(.*?\)/gu
  , ud = {
    ...zt,
    getAnimatableNone: e => {
        const t = e.match(rR);
        return t ? t.map(nR).join(" ") : e
    }
}
  , cd = {
    ...zt,
    getAnimatableNone: e => {
        const t = zt.parse(e);
        return zt.createTransformer(e)(t.map(r => typeof r == "number" ? 0 : typeof r == "object" ? {
            ...r,
            alpha: 1
        } : r))
    }
}
  , jm = {
    ...qi,
    transform: Math.round
}
  , iR = {
    rotate: On,
    rotateX: On,
    rotateY: On,
    rotateZ: On,
    scale: Hs,
    scaleX: Hs,
    scaleY: Hs,
    scaleZ: Hs,
    skew: On,
    skewX: On,
    skewY: On,
    distance: V,
    translateX: V,
    translateY: V,
    translateZ: V,
    x: V,
    y: V,
    z: V,
    perspective: V,
    transformPerspective: V,
    opacity: es,
    originX: vm,
    originY: vm,
    originZ: V
}
  , Xf = {
    borderWidth: V,
    borderTopWidth: V,
    borderRightWidth: V,
    borderBottomWidth: V,
    borderLeftWidth: V,
    borderRadius: V,
    borderTopLeftRadius: V,
    borderTopRightRadius: V,
    borderBottomRightRadius: V,
    borderBottomLeftRadius: V,
    width: V,
    maxWidth: V,
    height: V,
    maxHeight: V,
    top: V,
    right: V,
    bottom: V,
    left: V,
    inset: V,
    insetBlock: V,
    insetBlockStart: V,
    insetBlockEnd: V,
    insetInline: V,
    insetInlineStart: V,
    insetInlineEnd: V,
    padding: V,
    paddingTop: V,
    paddingRight: V,
    paddingBottom: V,
    paddingLeft: V,
    paddingBlock: V,
    paddingBlockStart: V,
    paddingBlockEnd: V,
    paddingInline: V,
    paddingInlineStart: V,
    paddingInlineEnd: V,
    margin: V,
    marginTop: V,
    marginRight: V,
    marginBottom: V,
    marginLeft: V,
    marginBlock: V,
    marginBlockStart: V,
    marginBlockEnd: V,
    marginInline: V,
    marginInlineStart: V,
    marginInlineEnd: V,
    fontSize: V,
    backgroundPositionX: V,
    backgroundPositionY: V,
    ...iR,
    zIndex: jm,
    fillOpacity: es,
    strokeOpacity: es,
    numOctaves: jm
}
  , oR = {
    ...Xf,
    color: be,
    backgroundColor: be,
    outlineColor: be,
    fill: be,
    stroke: be,
    borderColor: be,
    borderTopColor: be,
    borderRightColor: be,
    borderBottomColor: be,
    borderLeftColor: be,
    filter: ud,
    WebkitFilter: ud,
    mask: cd,
    WebkitMask: cd
}
  , jw = e => oR[e]
  , sR = new Set([ud, cd]);
function Dw(e, t) {
    let n = jw(e);
    return sR.has(n) || (n = zt),
    n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const aR = new Set(["auto", "none", "0"]);
function lR(e, t, n) {
    let r = 0, i;
    for (; r < e.length && !i; ) {
        const o = e[r];
        typeof o == "string" && !aR.has(o) && ts(o).values.length && (i = e[r]),
        r++
    }
    if (i && n)
        for (const o of t)
            e[o] = Dw(n, i)
}
class uR extends Kf {
    constructor(t, n, r, i, o) {
        super(t, n, r, i, o, !0)
    }
    readKeyframes() {
        const {unresolvedKeyframes: t, element: n, name: r} = this;
        if (!n || !n.current)
            return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let d = t[c];
            if (typeof d == "string" && (d = d.trim(),
            Vf(d))) {
                const f = Tw(d, n.current);
                f !== void 0 && (t[c] = f),
                c === t.length - 1 && (this.finalKeyframe = d)
            }
        }
        if (this.resolveNoneKeyframes(),
        !Pw.has(r) || t.length !== 2)
            return;
        const [i,o] = t
          , s = Mm(i)
          , a = Mm(o)
          , l = ym(i)
          , u = ym(o);
        if (l !== u && Qn[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (s !== a)
            if (Pm(s) && Pm(a))
                for (let c = 0; c < t.length; c++) {
                    const d = t[c];
                    typeof d == "string" && (t[c] = parseFloat(d))
                }
            else
                Qn[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {unresolvedKeyframes: t, name: n} = this
          , r = [];
        for (let i = 0; i < t.length; i++)
            (t[i] === null || eR(t[i])) && r.push(i);
        r.length && lR(t, r, n)
    }
    measureInitialState() {
        const {element: t, unresolvedKeyframes: n, name: r} = this;
        if (!t || !t.current)
            return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset),
        this.measuredOrigin = Qn[r](t.measureViewportBox(), window.getComputedStyle(t.current)),
        n[0] = this.measuredOrigin;
        const i = n[n.length - 1];
        i !== void 0 && t.getValue(r, i).jump(i, !1)
    }
    measureEndState() {
        var a;
        const {element: t, name: n, unresolvedKeyframes: r} = this;
        if (!t || !t.current)
            return;
        const i = t.getValue(n);
        i && i.jump(this.measuredOrigin, !1);
        const o = r.length - 1
          , s = r[o];
        r[o] = Qn[n](t.measureViewportBox(), window.getComputedStyle(t.current)),
        s !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = s),
        (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach( ([l,u]) => {
            t.getValue(l).set(u)
        }
        ),
        this.resolveNoneKeyframes()
    }
}
const cR = new Set(["opacity", "clipPath", "filter", "transform"]);
function Ow(e, t, n) {
    if (e == null)
        return [];
    if (e instanceof EventTarget)
        return [e];
    if (typeof e == "string") {
        const i = document.querySelectorAll(e);
        return i ? Array.from(i) : []
    }
    return Array.from(e).filter(r => r != null)
}
const Lw = (e, t) => t && typeof e == "number" ? t.transform(e) : e;
function dR(e) {
    return Bx(e) && "offsetHeight"in e
}
const {schedule: Zf, cancel: ZD} = tw(queueMicrotask, !1)
  , Mt = {
    x: !1,
    y: !1
};
function Iw() {
    return Mt.x || Mt.y
}
function fR(e) {
    return e === "x" || e === "y" ? Mt[e] ? null : (Mt[e] = !0,
    () => {
        Mt[e] = !1
    }
    ) : Mt.x || Mt.y ? null : (Mt.x = Mt.y = !0,
    () => {
        Mt.x = Mt.y = !1
    }
    )
}
function _w(e, t) {
    const n = Ow(e)
      , r = new AbortController
      , i = {
        passive: !0,
        ...t,
        signal: r.signal
    };
    return [n, i, () => r.abort()]
}
function hR(e) {
    return !(e.pointerType === "touch" || Iw())
}
function pR(e, t, n={}) {
    const [r,i,o] = _w(e, n);
    return r.forEach(s => {
        let a = !1, l = !1, u;
        const c = () => {
            s.removeEventListener("pointerleave", x)
        }
          , d = w => {
            u && (u(w),
            u = void 0),
            c()
        }
          , f = w => {
            a = !1,
            window.removeEventListener("pointerup", f),
            window.removeEventListener("pointercancel", f),
            l && (l = !1,
            d(w))
        }
          , h = () => {
            a = !0,
            window.addEventListener("pointerup", f, i),
            window.addEventListener("pointercancel", f, i)
        }
          , x = w => {
            if (w.pointerType !== "touch") {
                if (a) {
                    l = !0;
                    return
                }
                d(w)
            }
        }
          , v = w => {
            if (!hR(w))
                return;
            l = !1;
            const m = t(s, w);
            typeof m == "function" && (u = m,
            s.addEventListener("pointerleave", x, i))
        }
        ;
        s.addEventListener("pointerenter", v, i),
        s.addEventListener("pointerdown", h, i)
    }
    ),
    o
}
const Vw = (e, t) => t ? e === t ? !0 : Vw(e, t.parentElement) : !1
  , Jf = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1
  , mR = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function gR(e) {
    return mR.has(e.tagName) || e.isContentEditable === !0
}
const yR = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function vR(e) {
    return yR.has(e.tagName) || e.isContentEditable === !0
}
const ua = new WeakSet;
function Dm(e) {
    return t => {
        t.key === "Enter" && e(t)
    }
}
function Au(e, t) {
    e.dispatchEvent(new PointerEvent("pointer" + t,{
        isPrimary: !0,
        bubbles: !0
    }))
}
const xR = (e, t) => {
    const n = e.currentTarget;
    if (!n)
        return;
    const r = Dm( () => {
        if (ua.has(n))
            return;
        Au(n, "down");
        const i = Dm( () => {
            Au(n, "up")
        }
        )
          , o = () => Au(n, "cancel");
        n.addEventListener("keyup", i, t),
        n.addEventListener("blur", o, t)
    }
    );
    n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t)
}
;
function Om(e) {
    return Jf(e) && !Iw()
}
const Lm = new WeakSet;
function wR(e, t, n={}) {
    const [r,i,o] = _w(e, n)
      , s = a => {
        const l = a.currentTarget;
        if (!Om(a) || Lm.has(a))
            return;
        ua.add(l),
        n.stopPropagation && Lm.add(a);
        const u = t(l, a)
          , c = (h, x) => {
            window.removeEventListener("pointerup", d),
            window.removeEventListener("pointercancel", f),
            ua.has(l) && ua.delete(l),
            Om(h) && typeof u == "function" && u(h, {
                success: x
            })
        }
          , d = h => {
            c(h, l === window || l === document || n.useGlobalTarget || Vw(l, h.target))
        }
          , f = h => {
            c(h, !1)
        }
        ;
        window.addEventListener("pointerup", d, i),
        window.addEventListener("pointercancel", f, i)
    }
    ;
    return r.forEach(a => {
        (n.useGlobalTarget ? window : a).addEventListener("pointerdown", s, i),
        dR(a) && (a.addEventListener("focus", u => xR(u, i)),
        !gR(a) && !a.hasAttribute("tabindex") && (a.tabIndex = 0))
    }
    ),
    o
}
function eh(e) {
    return Bx(e) && "ownerSVGElement"in e
}
const ca = new WeakMap;
let Ln;
const Fw = (e, t, n) => (r, i) => i && i[0] ? i[0][e + "Size"] : eh(r) && "getBBox"in r ? r.getBBox()[t] : r[n]
  , SR = Fw("inline", "width", "offsetWidth")
  , bR = Fw("block", "height", "offsetHeight");
function CR({target: e, borderBoxSize: t}) {
    var n;
    (n = ca.get(e)) == null || n.forEach(r => {
        r(e, {
            get width() {
                return SR(e, t)
            },
            get height() {
                return bR(e, t)
            }
        })
    }
    )
}
function TR(e) {
    e.forEach(CR)
}
function ER() {
    typeof ResizeObserver > "u" || (Ln = new ResizeObserver(TR))
}
function PR(e, t) {
    Ln || ER();
    const n = Ow(e);
    return n.forEach(r => {
        let i = ca.get(r);
        i || (i = new Set,
        ca.set(r, i)),
        i.add(t),
        Ln == null || Ln.observe(r)
    }
    ),
    () => {
        n.forEach(r => {
            const i = ca.get(r);
            i == null || i.delete(t),
            i != null && i.size || Ln == null || Ln.unobserve(r)
        }
        )
    }
}
const da = new Set;
let ci;
function kR() {
    ci = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        da.forEach(t => t(e))
    }
    ,
    window.addEventListener("resize", ci)
}
function AR(e) {
    return da.add(e),
    ci || kR(),
    () => {
        da.delete(e),
        !da.size && typeof ci == "function" && (window.removeEventListener("resize", ci),
        ci = void 0)
    }
}
function Im(e, t) {
    return typeof e == "function" ? AR(e) : PR(e, t)
}
function NR(e) {
    return eh(e) && e.tagName === "svg"
}
const RR = [...Mw, be, zt]
  , MR = e => RR.find(Rw(e))
  , _m = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
})
  , di = () => ({
    x: _m(),
    y: _m()
})
  , Vm = () => ({
    min: 0,
    max: 0
})
  , Te = () => ({
    x: Vm(),
    y: Vm()
})
  , jR = new WeakMap;
function jl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}
function ns(e) {
    return typeof e == "string" || Array.isArray(e)
}
const th = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"]
  , nh = ["initial", ...th];
function Dl(e) {
    return jl(e.animate) || nh.some(t => ns(e[t]))
}
function zw(e) {
    return !!(Dl(e) || e.variants)
}
function DR(e, t, n) {
    for (const r in t) {
        const i = t[r]
          , o = n[r];
        if (ze(i))
            e.addValue(r, i);
        else if (ze(o))
            e.addValue(r, $i(i, {
                owner: e
            }));
        else if (o !== i)
            if (e.hasValue(r)) {
                const s = e.getValue(r);
                s.liveStyle === !0 ? s.jump(i) : s.hasAnimated || s.set(i)
            } else {
                const s = e.getStaticValue(r);
                e.addValue(r, $i(s !== void 0 ? s : i, {
                    owner: e
                }))
            }
    }
    for (const r in n)
        t[r] === void 0 && e.removeValue(r);
    return t
}
const dd = {
    current: null
}
  , Bw = {
    current: !1
}
  , OR = typeof window < "u";
function LR() {
    if (Bw.current = !0,
    !!OR)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)")
              , t = () => dd.current = e.matches;
            e.addEventListener("change", t),
            t()
        } else
            dd.current = !1
}
const Fm = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let qa = {};
function $w(e) {
    qa = e
}
function IR() {
    return qa
}
class _R {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({parent: t, props: n, presenceContext: r, reducedMotionConfig: i, skipAnimations: o, blockInitialAnimation: s, visualState: a}, l={}) {
        this.current = null,
        this.children = new Set,
        this.isVariantNode = !1,
        this.isControllingVariants = !1,
        this.shouldReduceMotion = null,
        this.shouldSkipAnimations = !1,
        this.values = new Map,
        this.KeyframeResolver = Kf,
        this.features = {},
        this.valueSubscriptions = new Map,
        this.prevMotionValues = {},
        this.hasBeenMounted = !1,
        this.events = {},
        this.propEventSubscriptions = {},
        this.notifyUpdate = () => this.notify("Update", this.latestValues),
        this.render = () => {
            this.current && (this.triggerBuild(),
            this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }
        ,
        this.renderScheduledAt = 0,
        this.scheduleRender = () => {
            const h = He.now();
            this.renderScheduledAt < h && (this.renderScheduledAt = h,
            oe.render(this.render, !1, !0))
        }
        ;
        const {latestValues: u, renderState: c} = a;
        this.latestValues = u,
        this.baseTarget = {
            ...u
        },
        this.initialValues = n.initial ? {
            ...u
        } : {},
        this.renderState = c,
        this.parent = t,
        this.props = n,
        this.presenceContext = r,
        this.depth = t ? t.depth + 1 : 0,
        this.reducedMotionConfig = i,
        this.skipAnimationsConfig = o,
        this.options = l,
        this.blockInitialAnimation = !!s,
        this.isControllingVariants = Dl(n),
        this.isVariantNode = zw(n),
        this.isVariantNode && (this.variantChildren = new Set),
        this.manuallyAnimateOnMount = !!(t && t.current);
        const {willChange: d, ...f} = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const h in f) {
            const x = f[h];
            u[h] !== void 0 && ze(x) && x.set(u[h])
        }
    }
    mount(t) {
        var n, r;
        if (this.hasBeenMounted)
            for (const i in this.initialValues)
                (n = this.values.get(i)) == null || n.jump(this.initialValues[i]),
                this.latestValues[i] = this.initialValues[i];
        this.current = t,
        jR.set(t, this),
        this.projection && !this.projection.instance && this.projection.mount(t),
        this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)),
        this.values.forEach( (i, o) => this.bindToMotionValue(o, i)),
        this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (Bw.current || LR(),
        this.shouldReduceMotion = dd.current),
        this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1,
        (r = this.parent) == null || r.addChild(this),
        this.update(this.props, this.presenceContext),
        this.hasBeenMounted = !0
    }
    unmount() {
        var t;
        this.projection && this.projection.unmount(),
        ur(this.notifyUpdate),
        ur(this.render),
        this.valueSubscriptions.forEach(n => n()),
        this.valueSubscriptions.clear(),
        this.removeFromVariantTree && this.removeFromVariantTree(),
        (t = this.parent) == null || t.removeChild(this);
        for (const n in this.events)
            this.events[n].clear();
        for (const n in this.features) {
            const r = this.features[n];
            r && (r.unmount(),
            r.isMounted = !1)
        }
        this.current = null
    }
    addChild(t) {
        this.children.add(t),
        this.enteringChildren ?? (this.enteringChildren = new Set),
        this.enteringChildren.add(t)
    }
    removeChild(t) {
        this.children.delete(t),
        this.enteringChildren && this.enteringChildren.delete(t)
    }
    bindToMotionValue(t, n) {
        if (this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)(),
        n.accelerate && cR.has(t) && this.current instanceof HTMLElement) {
            const {factory: s, keyframes: a, times: l, ease: u, duration: c} = n.accelerate
              , d = new Sw({
                element: this.current,
                name: t,
                keyframes: a,
                times: l,
                ease: u,
                duration: bt(c)
            })
              , f = s(d);
            this.valueSubscriptions.set(t, () => {
                f(),
                d.cancel()
            }
            );
            return
        }
        const r = Zi.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const i = n.on("change", s => {
            this.latestValues[t] = s,
            this.props.onUpdate && oe.preRender(this.notifyUpdate),
            r && this.projection && (this.projection.isTransformDirty = !0),
            this.scheduleRender()
        }
        );
        let o;
        typeof window < "u" && window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)),
        this.valueSubscriptions.set(t, () => {
            i(),
            o && o(),
            n.owner && n.stop()
        }
        )
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in qa) {
            const n = qa[t];
            if (!n)
                continue;
            const {isEnabled: r, Feature: i} = n;
            if (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)),
            this.features[t]) {
                const o = this.features[t];
                o.isMounted ? o.update() : (o.mount(),
                o.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Te()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
        this.prevProps = this.props,
        this.props = t,
        this.prevPresenceContext = this.presenceContext,
        this.presenceContext = n;
        for (let r = 0; r < Fm.length; r++) {
            const i = Fm[r];
            this.propEventSubscriptions[i] && (this.propEventSubscriptions[i](),
            delete this.propEventSubscriptions[i]);
            const o = "on" + i
              , s = t[o];
            s && (this.propEventSubscriptions[i] = this.on(i, s))
        }
        this.prevMotionValues = DR(this, this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this), this.prevMotionValues),
        this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n)
            return n.variantChildren && n.variantChildren.add(t),
            () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t),
        this.bindToMotionValue(t, n),
        this.values.set(t, n),
        this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(),
        this.valueSubscriptions.delete(t)),
        delete this.latestValues[t],
        this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t])
            return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = $i(n === null ? void 0 : n, {
            owner: this
        }),
        this.addValue(t, r)),
        r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ?? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (zx(r) || $x(r)) ? r = parseFloat(r) : !MR(r) && zt.test(n) && (r = Dw(t, n)),
        this.setBaseTarget(t, ze(r) ? r.get() : r)),
        ze(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var o;
        const {initial: n} = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const s = Yf(this.props, n, (o = this.presenceContext) == null ? void 0 : o.custom);
            s && (r = s[t])
        }
        if (n && r !== void 0)
            return r;
        const i = this.getBaseTargetFromProps(this.props, t);
        return i !== void 0 && !ze(i) ? i : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new Lf),
        this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        Zf.render(this.render)
    }
}
class Uw extends _R {
    constructor() {
        super(...arguments),
        this.KeyframeResolver = uR
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        const r = t.style;
        return r ? r[n] : void 0
    }
    removeValueFromRenderState(t, {vars: n, style: r}) {
        delete n[t],
        delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(),
        delete this.childSubscription);
        const {children: t} = this.props;
        ze(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }
        ))
    }
}
class hr {
    constructor(t) {
        this.isMounted = !1,
        this.node = t
    }
    update() {}
}
function Ww({top: e, left: t, right: n, bottom: r}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}
function VR({x: e, y: t}) {
    return {
        top: t.min,
        right: e.max,
        bottom: t.max,
        left: e.min
    }
}
function FR(e, t) {
    if (!t)
        return e;
    const n = t({
        x: e.left,
        y: e.top
    })
      , r = t({
        x: e.right,
        y: e.bottom
    });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}
function Nu(e) {
    return e === void 0 || e === 1
}
function fd({scale: e, scaleX: t, scaleY: n}) {
    return !Nu(e) || !Nu(t) || !Nu(n)
}
function wr(e) {
    return fd(e) || Hw(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}
function Hw(e) {
    return zm(e.x) || zm(e.y)
}
function zm(e) {
    return e && e !== "0%"
}
function Xa(e, t, n) {
    const r = e - n
      , i = t * r;
    return n + i
}
function Bm(e, t, n, r, i) {
    return i !== void 0 && (e = Xa(e, i, r)),
    Xa(e, n, r) + t
}
function hd(e, t=0, n=1, r, i) {
    e.min = Bm(e.min, t, n, r, i),
    e.max = Bm(e.max, t, n, r, i)
}
function Kw(e, {x: t, y: n}) {
    hd(e.x, t.translate, t.scale, t.originPoint),
    hd(e.y, n.translate, n.scale, n.originPoint)
}
const $m = .999999999999
  , Um = 1.0000000000001;
function zR(e, t, n, r=!1) {
    const i = n.length;
    if (!i)
        return;
    t.x = t.y = 1;
    let o, s;
    for (let a = 0; a < i; a++) {
        o = n[a],
        s = o.projectionDelta;
        const {visualElement: l} = o.options;
        l && l.props.style && l.props.style.display === "contents" || (r && o.options.layoutScroll && o.scroll && o !== o.root && hi(e, {
            x: -o.scroll.offset.x,
            y: -o.scroll.offset.y
        }),
        s && (t.x *= s.x.scale,
        t.y *= s.y.scale,
        Kw(e, s)),
        r && wr(o.latestValues) && hi(e, o.latestValues))
    }
    t.x < Um && t.x > $m && (t.x = 1),
    t.y < Um && t.y > $m && (t.y = 1)
}
function fi(e, t) {
    e.min = e.min + t,
    e.max = e.max + t
}
function Wm(e, t, n, r, i=.5) {
    const o = he(e.min, e.max, i);
    hd(e, t, n, o, r)
}
function Hm(e, t) {
    return typeof e == "string" ? parseFloat(e) / 100 * (t.max - t.min) : e
}
function hi(e, t) {
    Wm(e.x, Hm(t.x, e.x), t.scaleX, t.scale, t.originX),
    Wm(e.y, Hm(t.y, e.y), t.scaleY, t.scale, t.originY)
}
function Gw(e, t) {
    return Ww(FR(e.getBoundingClientRect(), t))
}
function BR(e, t, n) {
    const r = Gw(e, n)
      , {scroll: i} = t;
    return i && (fi(r.x, i.offset.x),
    fi(r.y, i.offset.y)),
    r
}
const $R = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective"
}
  , UR = Xi.length;
function WR(e, t, n) {
    let r = ""
      , i = !0;
    for (let o = 0; o < UR; o++) {
        const s = Xi[o]
          , a = e[s];
        if (a === void 0)
            continue;
        let l = !0;
        if (typeof a == "number")
            l = a === (s.startsWith("scale") ? 1 : 0);
        else {
            const u = parseFloat(a);
            l = s.startsWith("scale") ? u === 1 : u === 0
        }
        if (!l || n) {
            const u = Lw(a, Xf[s]);
            if (!l) {
                i = !1;
                const c = $R[s] || s;
                r += `${c}(${u}) `
            }
            n && (t[s] = u)
        }
    }
    return r = r.trim(),
    n ? r = n(t, i ? "" : r) : i && (r = "none"),
    r
}
function rh(e, t, n) {
    const {style: r, vars: i, transformOrigin: o} = e;
    let s = !1
      , a = !1;
    for (const l in t) {
        const u = t[l];
        if (Zi.has(l)) {
            s = !0;
            continue
        } else if (rw(l)) {
            i[l] = u;
            continue
        } else {
            const c = Lw(u, Xf[l]);
            l.startsWith("origin") ? (a = !0,
            o[l] = c) : r[l] = c
        }
    }
    if (t.transform || (s || n ? r.transform = WR(t, e.transform, n) : r.transform && (r.transform = "none")),
    a) {
        const {originX: l="50%", originY: u="50%", originZ: c=0} = o;
        r.transformOrigin = `${l} ${u} ${c}`
    }
}
function Qw(e, {style: t, vars: n}, r, i) {
    const o = e.style;
    let s;
    for (s in t)
        o[s] = t[s];
    i == null || i.applyProjectionStyles(o, r);
    for (s in n)
        o.setProperty(s, n[s])
}
function Km(e, t) {
    return t.max === t.min ? 0 : e / (t.max - t.min) * 100
}
const fo = {
    correct: (e, t) => {
        if (!t.target)
            return e;
        if (typeof e == "string")
            if (V.test(e))
                e = parseFloat(e);
            else
                return e;
        const n = Km(e, t.target.x)
          , r = Km(e, t.target.y);
        return `${n}% ${r}%`
    }
}
  , HR = {
    correct: (e, {treeScale: t, projectionDelta: n}) => {
        const r = e
          , i = zt.parse(e);
        if (i.length > 5)
            return r;
        const o = zt.createTransformer(e)
          , s = typeof i[0] != "number" ? 1 : 0
          , a = n.x.scale * t.x
          , l = n.y.scale * t.y;
        i[0 + s] /= a,
        i[1 + s] /= l;
        const u = he(a, l, .5);
        return typeof i[2 + s] == "number" && (i[2 + s] /= u),
        typeof i[3 + s] == "number" && (i[3 + s] /= u),
        o(i)
    }
}
  , pd = {
    borderRadius: {
        ...fo,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: fo,
    borderTopRightRadius: fo,
    borderBottomLeftRadius: fo,
    borderBottomRightRadius: fo,
    boxShadow: HR
};
function Yw(e, {layout: t, layoutId: n}) {
    return Zi.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!pd[e] || e === "opacity")
}
function ih(e, t, n) {
    var s;
    const r = e.style
      , i = t == null ? void 0 : t.style
      , o = {};
    if (!r)
        return o;
    for (const a in r)
        (ze(r[a]) || i && ze(i[a]) || Yw(a, e) || ((s = n == null ? void 0 : n.getValue(a)) == null ? void 0 : s.liveStyle) !== void 0) && (o[a] = r[a]);
    return o
}
function KR(e) {
    return window.getComputedStyle(e)
}
class GR extends Uw {
    constructor() {
        super(...arguments),
        this.type = "html",
        this.renderInstance = Qw
    }
    readValueFromInstance(t, n) {
        var r;
        if (Zi.has(n))
            return (r = this.projection) != null && r.isProjecting ? ed(n) : dN(t, n);
        {
            const i = KR(t)
              , o = (rw(n) ? i.getPropertyValue(n) : i[n]) || 0;
            return typeof o == "string" ? o.trim() : o
        }
    }
    measureInstanceViewportBox(t, {transformPagePoint: n}) {
        return Gw(t, n)
    }
    build(t, n, r) {
        rh(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return ih(t, n, r)
    }
}
const QR = {
    offset: "stroke-dashoffset",
    array: "stroke-dasharray"
}
  , YR = {
    offset: "strokeDashoffset",
    array: "strokeDasharray"
};
function qR(e, t, n=1, r=0, i=!0) {
    e.pathLength = 1;
    const o = i ? QR : YR;
    e[o.offset] = `${-r}`,
    e[o.array] = `${t} ${n}`
}
const XR = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function qw(e, {attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: o=1, pathOffset: s=0, ...a}, l, u, c) {
    if (rh(e, a, u),
    l) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style,
    e.style = {};
    const {attrs: d, style: f} = e;
    d.transform && (f.transform = d.transform,
    delete d.transform),
    (f.transform || d.transformOrigin) && (f.transformOrigin = d.transformOrigin ?? "50% 50%",
    delete d.transformOrigin),
    f.transform && (f.transformBox = (c == null ? void 0 : c.transformBox) ?? "fill-box",
    delete d.transformBox);
    for (const h of XR)
        d[h] !== void 0 && (f[h] = d[h],
        delete d[h]);
    t !== void 0 && (d.x = t),
    n !== void 0 && (d.y = n),
    r !== void 0 && (d.scale = r),
    i !== void 0 && qR(d, i, o, s, !1)
}
const Xw = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"])
  , Zw = e => typeof e == "string" && e.toLowerCase() === "svg";
function ZR(e, t, n, r) {
    Qw(e, t, void 0, r);
    for (const i in t.attrs)
        e.setAttribute(Xw.has(i) ? i : qf(i), t.attrs[i])
}
function Jw(e, t, n) {
    const r = ih(e, t, n);
    for (const i in e)
        if (ze(e[i]) || ze(t[i])) {
            const o = Xi.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
            r[o] = e[i]
        }
    return r
}
class JR extends Uw {
    constructor() {
        super(...arguments),
        this.type = "svg",
        this.isSVGTag = !1,
        this.measureInstanceViewportBox = Te
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Zi.has(n)) {
            const r = jw(n);
            return r && r.default || 0
        }
        return n = Xw.has(n) ? n : qf(n),
        t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return Jw(t, n, r)
    }
    build(t, n, r) {
        qw(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, i) {
        ZR(t, n, r, i)
    }
    mount(t) {
        this.isSVGTag = Zw(t.tagName),
        super.mount(t)
    }
}
const eM = nh.length;
function e1(e) {
    if (!e)
        return;
    if (!e.isControllingVariants) {
        const n = e.parent ? e1(e.parent) || {} : {};
        return e.props.initial !== void 0 && (n.initial = e.props.initial),
        n
    }
    const t = {};
    for (let n = 0; n < eM; n++) {
        const r = nh[n]
          , i = e.props[r];
        (ns(i) || i === !1) && (t[r] = i)
    }
    return t
}
function t1(e, t) {
    if (!Array.isArray(t))
        return !1;
    const n = t.length;
    if (n !== e.length)
        return !1;
    for (let r = 0; r < n; r++)
        if (t[r] !== e[r])
            return !1;
    return !0
}
const tM = [...th].reverse()
  , nM = th.length;
function rM(e) {
    return t => Promise.all(t.map( ({animation: n, options: r}) => ZN(e, n, r)))
}
function iM(e) {
    let t = rM(e)
      , n = Gm()
      , r = !0
      , i = !1;
    const o = u => (c, d) => {
        var h;
        const f = Ci(e, d, u === "exit" ? (h = e.presenceContext) == null ? void 0 : h.custom : void 0);
        if (f) {
            const {transition: x, transitionEnd: v, ...w} = f;
            c = {
                ...c,
                ...w,
                ...v
            }
        }
        return c
    }
    ;
    function s(u) {
        t = u(e)
    }
    function a(u) {
        const {props: c} = e
          , d = e1(e.parent) || {}
          , f = []
          , h = new Set;
        let x = {}
          , v = 1 / 0;
        for (let m = 0; m < nM; m++) {
            const p = tM[m]
              , y = n[p]
              , b = c[p] !== void 0 ? c[p] : d[p]
              , C = ns(b)
              , T = p === u ? y.isActive : null;
            T === !1 && (v = m);
            let E = b === d[p] && b !== c[p] && C;
            if (E && (r || i) && e.manuallyAnimateOnMount && (E = !1),
            y.protectedKeys = {
                ...x
            },
            !y.isActive && T === null || !b && !y.prevProp || jl(b) || typeof b == "boolean")
                continue;
            if (p === "exit" && y.isActive && T !== !0) {
                y.prevResolvedValues && (x = {
                    ...x,
                    ...y.prevResolvedValues
                });
                continue
            }
            const P = oM(y.prevProp, b);
            let M = P || p === u && y.isActive && !E && C || m > v && C
              , j = !1;
            const z = Array.isArray(b) ? b : [b];
            let I = z.reduce(o(p), {});
            T === !1 && (I = {});
            const {prevResolvedValues: K={}} = y
              , L = {
                ...K,
                ...I
            }
              , Q = k => {
                M = !0,
                h.has(k) && (j = !0,
                h.delete(k)),
                y.needsAnimating[k] = !0;
                const A = e.getValue(k);
                A && (A.liveStyle = !1)
            }
            ;
            for (const k in L) {
                const A = I[k]
                  , O = K[k];
                if (x.hasOwnProperty(k))
                    continue;
                let B = !1;
                sd(A) && sd(O) ? B = !t1(A, O) : B = A !== O,
                B ? A != null ? Q(k) : h.add(k) : A !== void 0 && h.has(k) ? Q(k) : y.protectedKeys[k] = !0
            }
            y.prevProp = b,
            y.prevResolvedValues = I,
            y.isActive && (x = {
                ...x,
                ...I
            }),
            (r || i) && e.blockInitialAnimation && (M = !1);
            const $ = E && P;
            M && (!$ || j) && f.push(...z.map(k => {
                const A = {
                    type: p
                };
                if (typeof k == "string" && (r || i) && !$ && e.manuallyAnimateOnMount && e.parent) {
                    const {parent: O} = e
                      , B = Ci(O, k);
                    if (O.enteringChildren && B) {
                        const {delayChildren: F} = B.transition || {};
                        A.delay = Cw(O.enteringChildren, e, F)
                    }
                }
                return {
                    animation: k,
                    options: A
                }
            }
            ))
        }
        if (h.size) {
            const m = {};
            if (typeof c.initial != "boolean") {
                const p = Ci(e, Array.isArray(c.initial) ? c.initial[0] : c.initial);
                p && p.transition && (m.transition = p.transition)
            }
            h.forEach(p => {
                const y = e.getBaseTarget(p)
                  , b = e.getValue(p);
                b && (b.liveStyle = !0),
                m[p] = y ?? null
            }
            ),
            f.push({
                animation: m
            })
        }
        let w = !!f.length;
        return r && (c.initial === !1 || c.initial === c.animate) && !e.manuallyAnimateOnMount && (w = !1),
        r = !1,
        i = !1,
        w ? t(f) : Promise.resolve()
    }
    function l(u, c) {
        var f;
        if (n[u].isActive === c)
            return Promise.resolve();
        (f = e.variantChildren) == null || f.forEach(h => {
            var x;
            return (x = h.animationState) == null ? void 0 : x.setActive(u, c)
        }
        ),
        n[u].isActive = c;
        const d = a(u);
        for (const h in n)
            n[h].protectedKeys = {};
        return d
    }
    return {
        animateChanges: a,
        setActive: l,
        setAnimateFunction: s,
        getState: () => n,
        reset: () => {
            n = Gm(),
            i = !0
        }
    }
}
function oM(e, t) {
    return typeof t == "string" ? t !== e : Array.isArray(t) ? !t1(t, e) : !1
}
function yr(e=!1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}
function Gm() {
    return {
        animate: yr(!0),
        whileInView: yr(),
        whileHover: yr(),
        whileTap: yr(),
        whileDrag: yr(),
        whileFocus: yr(),
        exit: yr()
    }
}
function Qm(e, t) {
    e.min = t.min,
    e.max = t.max
}
function Rt(e, t) {
    Qm(e.x, t.x),
    Qm(e.y, t.y)
}
function Ym(e, t) {
    e.translate = t.translate,
    e.scale = t.scale,
    e.originPoint = t.originPoint,
    e.origin = t.origin
}
const n1 = 1e-4
  , sM = 1 - n1
  , aM = 1 + n1
  , r1 = .01
  , lM = 0 - r1
  , uM = 0 + r1;
function Ke(e) {
    return e.max - e.min
}
function cM(e, t, n) {
    return Math.abs(e - t) <= n
}
function qm(e, t, n, r=.5) {
    e.origin = r,
    e.originPoint = he(t.min, t.max, e.origin),
    e.scale = Ke(n) / Ke(t),
    e.translate = he(n.min, n.max, e.origin) - e.originPoint,
    (e.scale >= sM && e.scale <= aM || isNaN(e.scale)) && (e.scale = 1),
    (e.translate >= lM && e.translate <= uM || isNaN(e.translate)) && (e.translate = 0)
}
function Ro(e, t, n, r) {
    qm(e.x, t.x, n.x, r ? r.originX : void 0),
    qm(e.y, t.y, n.y, r ? r.originY : void 0)
}
function Xm(e, t, n) {
    e.min = n.min + t.min,
    e.max = e.min + Ke(t)
}
function dM(e, t, n) {
    Xm(e.x, t.x, n.x),
    Xm(e.y, t.y, n.y)
}
function Zm(e, t, n) {
    e.min = t.min - n.min,
    e.max = e.min + Ke(t)
}
function Za(e, t, n) {
    Zm(e.x, t.x, n.x),
    Zm(e.y, t.y, n.y)
}
function Jm(e, t, n, r, i) {
    return e -= t,
    e = Xa(e, 1 / n, r),
    i !== void 0 && (e = Xa(e, 1 / i, r)),
    e
}
function fM(e, t=0, n=1, r=.5, i, o=e, s=e) {
    if (nn.test(t) && (t = parseFloat(t),
    t = he(s.min, s.max, t / 100) - s.min),
    typeof t != "number")
        return;
    let a = he(o.min, o.max, r);
    e === o && (a -= t),
    e.min = Jm(e.min, t, n, a, i),
    e.max = Jm(e.max, t, n, a, i)
}
function eg(e, t, [n,r,i], o, s) {
    fM(e, t[n], t[r], t[i], t.scale, o, s)
}
const hM = ["x", "scaleX", "originX"]
  , pM = ["y", "scaleY", "originY"];
function tg(e, t, n, r) {
    eg(e.x, t, hM, n ? n.x : void 0, r ? r.x : void 0),
    eg(e.y, t, pM, n ? n.y : void 0, r ? r.y : void 0)
}
function ng(e) {
    return e.translate === 0 && e.scale === 1
}
function i1(e) {
    return ng(e.x) && ng(e.y)
}
function rg(e, t) {
    return e.min === t.min && e.max === t.max
}
function mM(e, t) {
    return rg(e.x, t.x) && rg(e.y, t.y)
}
function ig(e, t) {
    return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max)
}
function o1(e, t) {
    return ig(e.x, t.x) && ig(e.y, t.y)
}
function og(e) {
    return Ke(e.x) / Ke(e.y)
}
function sg(e, t) {
    return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint
}
function Gt(e) {
    return [e("x"), e("y")]
}
function gM(e, t, n) {
    let r = "";
    const i = e.x.translate / t.x
      , o = e.y.translate / t.y
      , s = (n == null ? void 0 : n.z) || 0;
    if ((i || o || s) && (r = `translate3d(${i}px, ${o}px, ${s}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n) {
        const {transformPerspective: u, rotate: c, rotateX: d, rotateY: f, skewX: h, skewY: x} = n;
        u && (r = `perspective(${u}px) ${r}`),
        c && (r += `rotate(${c}deg) `),
        d && (r += `rotateX(${d}deg) `),
        f && (r += `rotateY(${f}deg) `),
        h && (r += `skewX(${h}deg) `),
        x && (r += `skewY(${x}deg) `)
    }
    const a = e.x.scale * t.x
      , l = e.y.scale * t.y;
    return (a !== 1 || l !== 1) && (r += `scale(${a}, ${l})`),
    r || "none"
}
const s1 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"]
  , yM = s1.length
  , ag = e => typeof e == "string" ? parseFloat(e) : e
  , lg = e => typeof e == "number" || V.test(e);
function vM(e, t, n, r, i, o) {
    i ? (e.opacity = he(0, n.opacity ?? 1, xM(r)),
    e.opacityExit = he(t.opacity ?? 1, 0, wM(r))) : o && (e.opacity = he(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let s = 0; s < yM; s++) {
        const a = `border${s1[s]}Radius`;
        let l = ug(t, a)
          , u = ug(n, a);
        if (l === void 0 && u === void 0)
            continue;
        l || (l = 0),
        u || (u = 0),
        l === 0 || u === 0 || lg(l) === lg(u) ? (e[a] = Math.max(he(ag(l), ag(u), r), 0),
        (nn.test(u) || nn.test(l)) && (e[a] += "%")) : e[a] = u
    }
    (t.rotate || n.rotate) && (e.rotate = he(t.rotate || 0, n.rotate || 0, r))
}
function ug(e, t) {
    return e[t] !== void 0 ? e[t] : e.borderRadius
}
const xM = a1(0, .5, Xx)
  , wM = a1(.5, .95, St);
function a1(e, t, n) {
    return r => r < e ? 0 : r > t ? 1 : n(Jo(e, t, r))
}
function SM(e, t, n) {
    const r = ze(e) ? e : $i(e);
    return r.start(Qf("", r, t, n)),
    r.animation
}
function rs(e, t, n, r={
    passive: !0
}) {
    return e.addEventListener(t, n, r),
    () => e.removeEventListener(t, n)
}
const bM = (e, t) => e.depth - t.depth;
class CM {
    constructor() {
        this.children = [],
        this.isDirty = !1
    }
    add(t) {
        Of(this.children, t),
        this.isDirty = !0
    }
    remove(t) {
        Ka(this.children, t),
        this.isDirty = !0
    }
    forEach(t) {
        this.isDirty && this.children.sort(bM),
        this.isDirty = !1,
        this.children.forEach(t)
    }
}
function TM(e, t) {
    const n = He.now()
      , r = ({timestamp: i}) => {
        const o = i - n;
        o >= t && (ur(r),
        e(o - t))
    }
    ;
    return oe.setup(r, !0),
    () => ur(r)
}
function fa(e) {
    return ze(e) ? e.get() : e
}
class EM {
    constructor() {
        this.members = []
    }
    add(t) {
        Of(this.members, t);
        for (let n = this.members.length - 1; n >= 0; n--) {
            const r = this.members[n];
            if (r === t || r === this.lead || r === this.prevLead)
                continue;
            const i = r.instance;
            (!i || i.isConnected === !1) && !r.snapshot && (Ka(this.members, r),
            r.unmount())
        }
        t.scheduleRender()
    }
    remove(t) {
        if (Ka(this.members, t),
        t === this.prevLead && (this.prevLead = void 0),
        t === this.lead) {
            const n = this.members[this.members.length - 1];
            n && this.promote(n)
        }
    }
    relegate(t) {
        var n;
        for (let r = this.members.indexOf(t) - 1; r >= 0; r--) {
            const i = this.members[r];
            if (i.isPresent !== !1 && ((n = i.instance) == null ? void 0 : n.isConnected) !== !1)
                return this.promote(i),
                !0
        }
        return !1
    }
    promote(t, n) {
        var i;
        const r = this.lead;
        if (t !== r && (this.prevLead = r,
        this.lead = t,
        t.show(),
        r)) {
            r.updateSnapshot(),
            t.scheduleRender();
            const {layoutDependency: o} = r.options
              , {layoutDependency: s} = t.options;
            (o === void 0 || o !== s) && (t.resumeFrom = r,
            n && (r.preserveOpacity = !0),
            r.snapshot && (t.snapshot = r.snapshot,
            t.snapshot.latestValues = r.animationValues || r.latestValues),
            (i = t.root) != null && i.isUpdating && (t.isLayoutDirty = !0)),
            t.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(t => {
            var n, r, i, o, s;
            (r = (n = t.options).onExitComplete) == null || r.call(n),
            (s = (i = t.resumingFrom) == null ? void 0 : (o = i.options).onExitComplete) == null || s.call(o)
        }
        )
    }
    scheduleRender() {
        this.members.forEach(t => t.instance && t.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        var t;
        (t = this.lead) != null && t.snapshot && (this.lead.snapshot = void 0)
    }
}
const ha = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
}
  , Ru = ["", "X", "Y", "Z"]
  , PM = 1e3;
let kM = 0;
function Mu(e, t, n, r) {
    const {latestValues: i} = t;
    i[e] && (n[e] = i[e],
    t.setStaticValue(e, 0),
    r && (r[e] = 0))
}
function l1(e) {
    if (e.hasCheckedOptimisedAppear = !0,
    e.root === e)
        return;
    const {visualElement: t} = e.options;
    if (!t)
        return;
    const n = Aw(t);
    if (window.MotionHasOptimisedAnimation(n, "transform")) {
        const {layout: i, layoutId: o} = e.options;
        window.MotionCancelOptimisedAnimation(n, "transform", oe, !(i || o))
    }
    const {parent: r} = e;
    r && !r.hasCheckedOptimisedAppear && l1(r)
}
function u1({attachResizeListener: e, defaultParent: t, measureScroll: n, checkIsScrollRoot: r, resetTransform: i}) {
    return class {
        constructor(s={}, a=t == null ? void 0 : t()) {
            this.id = kM++,
            this.animationId = 0,
            this.animationCommitId = 0,
            this.children = new Set,
            this.options = {},
            this.isTreeAnimating = !1,
            this.isAnimationBlocked = !1,
            this.isLayoutDirty = !1,
            this.isProjectionDirty = !1,
            this.isSharedProjectionDirty = !1,
            this.isTransformDirty = !1,
            this.updateManuallyBlocked = !1,
            this.updateBlockedByResize = !1,
            this.isUpdating = !1,
            this.isSVG = !1,
            this.needsReset = !1,
            this.shouldResetTransform = !1,
            this.hasCheckedOptimisedAppear = !1,
            this.treeScale = {
                x: 1,
                y: 1
            },
            this.eventHandlers = new Map,
            this.hasTreeAnimated = !1,
            this.layoutVersion = 0,
            this.updateScheduled = !1,
            this.scheduleUpdate = () => this.update(),
            this.projectionUpdateScheduled = !1,
            this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1,
                this.clearAllSnapshots())
            }
            ,
            this.updateProjection = () => {
                this.projectionUpdateScheduled = !1,
                this.nodes.forEach(RM),
                this.nodes.forEach(OM),
                this.nodes.forEach(LM),
                this.nodes.forEach(MM)
            }
            ,
            this.resolvedRelativeTargetAt = 0,
            this.linkedParentVersion = 0,
            this.hasProjected = !1,
            this.isVisible = !0,
            this.animationProgress = 0,
            this.sharedNodes = new Map,
            this.latestValues = s,
            this.root = a ? a.root || a : this,
            this.path = a ? [...a.path, a] : [],
            this.parent = a,
            this.depth = a ? a.depth + 1 : 0;
            for (let l = 0; l < this.path.length; l++)
                this.path[l].shouldResetTransform = !0;
            this.root === this && (this.nodes = new CM)
        }
        addEventListener(s, a) {
            return this.eventHandlers.has(s) || this.eventHandlers.set(s, new Lf),
            this.eventHandlers.get(s).add(a)
        }
        notifyListeners(s, ...a) {
            const l = this.eventHandlers.get(s);
            l && l.notify(...a)
        }
        hasListeners(s) {
            return this.eventHandlers.has(s)
        }
        mount(s) {
            if (this.instance)
                return;
            this.isSVG = eh(s) && !NR(s),
            this.instance = s;
            const {layoutId: a, layout: l, visualElement: u} = this.options;
            if (u && !u.current && u.mount(s),
            this.root.nodes.add(this),
            this.parent && this.parent.children.add(this),
            this.root.hasTreeAnimated && (l || a) && (this.isLayoutDirty = !0),
            e) {
                let c, d = 0;
                const f = () => this.root.updateBlockedByResize = !1;
                oe.read( () => {
                    d = window.innerWidth
                }
                ),
                e(s, () => {
                    const h = window.innerWidth;
                    h !== d && (d = h,
                    this.root.updateBlockedByResize = !0,
                    c && c(),
                    c = TM(f, 250),
                    ha.hasAnimatedSinceResize && (ha.hasAnimatedSinceResize = !1,
                    this.nodes.forEach(fg)))
                }
                )
            }
            a && this.root.registerSharedNode(a, this),
            this.options.animate !== !1 && u && (a || l) && this.addEventListener("didUpdate", ({delta: c, hasLayoutChanged: d, hasRelativeLayoutChanged: f, layout: h}) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0,
                    this.relativeTarget = void 0;
                    return
                }
                const x = this.options.transition || u.getDefaultTransition() || zM
                  , {onLayoutAnimationStart: v, onLayoutAnimationComplete: w} = u.getProps()
                  , m = !this.targetLayout || !o1(this.targetLayout, h)
                  , p = !d && f;
                if (this.options.layoutRoot || this.resumeFrom || p || d && (m || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom,
                    this.resumingFrom.resumingFrom = void 0);
                    const y = {
                        ...Gf(x, "layout"),
                        onPlay: v,
                        onComplete: w
                    };
                    (u.shouldReduceMotion || this.options.layoutRoot) && (y.delay = 0,
                    y.type = !1),
                    this.startAnimation(y),
                    this.setAnimationOrigin(c, p)
                } else
                    d || fg(this),
                    this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = h
            }
            )
        }
        unmount() {
            this.options.layoutId && this.willUpdate(),
            this.root.nodes.remove(this);
            const s = this.getStack();
            s && s.remove(this),
            this.parent && this.parent.children.delete(this),
            this.instance = void 0,
            this.eventHandlers.clear(),
            ur(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0,
            this.nodes && this.nodes.forEach(IM),
            this.animationId++)
        }
        getTransformTemplate() {
            const {visualElement: s} = this.options;
            return s && s.getProps().transformTemplate
        }
        willUpdate(s=!0) {
            if (this.root.hasTreeAnimated = !0,
            this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && l1(this),
            !this.root.isUpdating && this.root.startUpdate(),
            this.isLayoutDirty)
                return;
            this.isLayoutDirty = !0;
            for (let c = 0; c < this.path.length; c++) {
                const d = this.path[c];
                d.shouldResetTransform = !0,
                d.updateScroll("snapshot"),
                d.options.layoutRoot && d.willUpdate(!1)
            }
            const {layoutId: a, layout: l} = this.options;
            if (a === void 0 && !l)
                return;
            const u = this.getTransformTemplate();
            this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0,
            this.updateSnapshot(),
            s && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1,
            this.isUpdateBlocked()) {
                this.unblockUpdate(),
                this.clearAllSnapshots(),
                this.nodes.forEach(cg);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(dg);
                return
            }
            this.animationCommitId = this.animationId,
            this.isUpdating ? (this.isUpdating = !1,
            this.nodes.forEach(DM),
            this.nodes.forEach(AM),
            this.nodes.forEach(NM)) : this.nodes.forEach(dg),
            this.clearAllSnapshots();
            const a = He.now();
            Me.delta = sn(0, 1e3 / 60, a - Me.timestamp),
            Me.timestamp = a,
            Me.isProcessing = !0,
            bu.update.process(Me),
            bu.preRender.process(Me),
            bu.render.process(Me),
            Me.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0,
            Zf.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(jM),
            this.sharedNodes.forEach(_M)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0,
            oe.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            oe.postRender( () => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            }
            )
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(),
            this.snapshot && !Ke(this.snapshot.measuredBox.x) && !Ke(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(),
            !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty))
                return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let l = 0; l < this.path.length; l++)
                    this.path[l].updateScroll();
            const s = this.layout;
            this.layout = this.measure(!1),
            this.layoutVersion++,
            this.layoutCorrected = Te(),
            this.isLayoutDirty = !1,
            this.projectionDelta = void 0,
            this.notifyListeners("measure", this.layout.layoutBox);
            const {visualElement: a} = this.options;
            a && a.notify("LayoutMeasure", this.layout.layoutBox, s ? s.layoutBox : void 0)
        }
        updateScroll(s="measure") {
            let a = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === s && (a = !1),
            a && this.instance) {
                const l = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: s,
                    isRoot: l,
                    offset: n(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : l
                }
            }
        }
        resetTransform() {
            if (!i)
                return;
            const s = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout
              , a = this.projectionDelta && !i1(this.projectionDelta)
              , l = this.getTransformTemplate()
              , u = l ? l(this.latestValues, "") : void 0
              , c = u !== this.prevTransformTemplateValue;
            s && this.instance && (a || wr(this.latestValues) || c) && (i(this.instance, u),
            this.shouldResetTransform = !1,
            this.scheduleRender())
        }
        measure(s=!0) {
            const a = this.measurePageBox();
            let l = this.removeElementScroll(a);
            return s && (l = this.removeTransform(l)),
            BM(l),
            {
                animationId: this.root.animationId,
                measuredBox: a,
                layoutBox: l,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            var u;
            const {visualElement: s} = this.options;
            if (!s)
                return Te();
            const a = s.measureViewportBox();
            if (!(((u = this.scroll) == null ? void 0 : u.wasRoot) || this.path.some($M))) {
                const {scroll: c} = this.root;
                c && (fi(a.x, c.offset.x),
                fi(a.y, c.offset.y))
            }
            return a
        }
        removeElementScroll(s) {
            var l;
            const a = Te();
            if (Rt(a, s),
            (l = this.scroll) != null && l.wasRoot)
                return a;
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u]
                  , {scroll: d, options: f} = c;
                c !== this.root && d && f.layoutScroll && (d.wasRoot && Rt(a, s),
                fi(a.x, d.offset.x),
                fi(a.y, d.offset.y))
            }
            return a
        }
        applyTransform(s, a=!1) {
            const l = Te();
            Rt(l, s);
            for (let u = 0; u < this.path.length; u++) {
                const c = this.path[u];
                !a && c.options.layoutScroll && c.scroll && c !== c.root && hi(l, {
                    x: -c.scroll.offset.x,
                    y: -c.scroll.offset.y
                }),
                wr(c.latestValues) && hi(l, c.latestValues)
            }
            return wr(this.latestValues) && hi(l, this.latestValues),
            l
        }
        removeTransform(s) {
            const a = Te();
            Rt(a, s);
            for (let l = 0; l < this.path.length; l++) {
                const u = this.path[l];
                if (!u.instance || !wr(u.latestValues))
                    continue;
                fd(u.latestValues) && u.updateSnapshot();
                const c = Te()
                  , d = u.measurePageBox();
                Rt(c, d),
                tg(a, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, c)
            }
            return wr(this.latestValues) && tg(a, this.latestValues),
            a
        }
        setTargetDelta(s) {
            this.targetDelta = s,
            this.root.scheduleUpdateProjection(),
            this.isProjectionDirty = !0
        }
        setOptions(s) {
            this.options = {
                ...this.options,
                ...s,
                crossfade: s.crossfade !== void 0 ? s.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0,
            this.layout = void 0,
            this.snapshot = void 0,
            this.prevTransformTemplateValue = void 0,
            this.targetDelta = void 0,
            this.target = void 0,
            this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== Me.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(s=!1) {
            var h;
            const a = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = a.isProjectionDirty),
            this.isTransformDirty || (this.isTransformDirty = a.isTransformDirty),
            this.isSharedProjectionDirty || (this.isSharedProjectionDirty = a.isSharedProjectionDirty);
            const l = !!this.resumingFrom || this !== a;
            if (!(s || l && this.isSharedProjectionDirty || this.isProjectionDirty || (h = this.parent) != null && h.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize))
                return;
            const {layout: c, layoutId: d} = this.options;
            if (!this.layout || !(c || d))
                return;
            this.resolvedRelativeTargetAt = Me.timestamp;
            const f = this.getClosestProjectingParent();
            f && this.linkedParentVersion !== f.layoutVersion && !f.options.layoutRoot && this.removeRelativeTarget(),
            !this.targetDelta && !this.relativeTarget && (f && f.layout ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox) : this.removeRelativeTarget()),
            !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Te(),
            this.targetWithTransforms = Te()),
            this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(),
            dM(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Rt(this.target, this.layout.layoutBox),
            Kw(this.target, this.targetDelta)) : Rt(this.target, this.layout.layoutBox),
            this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1,
            f && !!f.resumingFrom == !!this.resumingFrom && !f.options.layoutScroll && f.target && this.animationProgress !== 1 ? this.createRelativeTarget(f, this.target, f.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || fd(this.parent.latestValues) || Hw(this.parent.latestValues)))
                return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(s, a, l) {
            this.relativeParent = s,
            this.linkedParentVersion = s.layoutVersion,
            this.forceRelativeParentToResolveTarget(),
            this.relativeTarget = Te(),
            this.relativeTargetOrigin = Te(),
            Za(this.relativeTargetOrigin, a, l),
            Rt(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            var x;
            const s = this.getLead()
              , a = !!this.resumingFrom || this !== s;
            let l = !0;
            if ((this.isProjectionDirty || (x = this.parent) != null && x.isProjectionDirty) && (l = !1),
            a && (this.isSharedProjectionDirty || this.isTransformDirty) && (l = !1),
            this.resolvedRelativeTargetAt === Me.timestamp && (l = !1),
            l)
                return;
            const {layout: u, layoutId: c} = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation),
            this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
            !this.layout || !(u || c))
                return;
            Rt(this.layoutCorrected, this.layout.layoutBox);
            const d = this.treeScale.x
              , f = this.treeScale.y;
            zR(this.layoutCorrected, this.treeScale, this.path, a),
            s.layout && !s.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (s.target = s.layout.layoutBox,
            s.targetWithTransforms = Te());
            const {target: h} = s;
            if (!h) {
                this.prevProjectionDelta && (this.createProjectionDeltas(),
                this.scheduleRender());
                return
            }
            !this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Ym(this.prevProjectionDelta.x, this.projectionDelta.x),
            Ym(this.prevProjectionDelta.y, this.projectionDelta.y)),
            Ro(this.projectionDelta, this.layoutCorrected, h, this.latestValues),
            (this.treeScale.x !== d || this.treeScale.y !== f || !sg(this.projectionDelta.x, this.prevProjectionDelta.x) || !sg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0,
            this.scheduleRender(),
            this.notifyListeners("projectionUpdate", h))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(s=!0) {
            var a;
            if ((a = this.options.visualElement) == null || a.scheduleRender(),
            s) {
                const l = this.getStack();
                l && l.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = di(),
            this.projectionDelta = di(),
            this.projectionDeltaWithTransform = di()
        }
        setAnimationOrigin(s, a=!1) {
            const l = this.snapshot
              , u = l ? l.latestValues : {}
              , c = {
                ...this.latestValues
            }
              , d = di();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0),
            this.attemptToResolveRelativeTarget = !a;
            const f = Te()
              , h = l ? l.source : void 0
              , x = this.layout ? this.layout.source : void 0
              , v = h !== x
              , w = this.getStack()
              , m = !w || w.members.length <= 1
              , p = !!(v && !m && this.options.crossfade === !0 && !this.path.some(FM));
            this.animationProgress = 0;
            let y;
            this.mixTargetDelta = b => {
                const C = b / 1e3;
                hg(d.x, s.x, C),
                hg(d.y, s.y, C),
                this.setTargetDelta(d),
                this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (Za(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
                VM(this.relativeTarget, this.relativeTargetOrigin, f, C),
                y && mM(this.relativeTarget, y) && (this.isProjectionDirty = !1),
                y || (y = Te()),
                Rt(y, this.relativeTarget)),
                v && (this.animationValues = c,
                vM(c, u, this.latestValues, C, p, m)),
                this.root.scheduleUpdateProjection(),
                this.scheduleRender(),
                this.animationProgress = C
            }
            ,
            this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(s) {
            var a, l, u;
            this.notifyListeners("animationStart"),
            (a = this.currentAnimation) == null || a.stop(),
            (u = (l = this.resumingFrom) == null ? void 0 : l.currentAnimation) == null || u.stop(),
            this.pendingAnimation && (ur(this.pendingAnimation),
            this.pendingAnimation = void 0),
            this.pendingAnimation = oe.update( () => {
                ha.hasAnimatedSinceResize = !0,
                this.motionValue || (this.motionValue = $i(0)),
                this.motionValue.jump(0, !1),
                this.currentAnimation = SM(this.motionValue, [0, 1e3], {
                    ...s,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: c => {
                        this.mixTargetDelta(c),
                        s.onUpdate && s.onUpdate(c)
                    }
                    ,
                    onStop: () => {}
                    ,
                    onComplete: () => {
                        s.onComplete && s.onComplete(),
                        this.completeAnimation()
                    }
                }),
                this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
                this.pendingAnimation = void 0
            }
            )
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0,
            this.resumingFrom.preserveOpacity = void 0);
            const s = this.getStack();
            s && s.exitAnimationComplete(),
            this.resumingFrom = this.currentAnimation = this.animationValues = void 0,
            this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(PM),
            this.currentAnimation.stop()),
            this.completeAnimation()
        }
        applyTransformsToTarget() {
            const s = this.getLead();
            let {targetWithTransforms: a, target: l, layout: u, latestValues: c} = s;
            if (!(!a || !l || !u)) {
                if (this !== s && this.layout && u && c1(this.options.animationType, this.layout.layoutBox, u.layoutBox)) {
                    l = this.target || Te();
                    const d = Ke(this.layout.layoutBox.x);
                    l.x.min = s.target.x.min,
                    l.x.max = l.x.min + d;
                    const f = Ke(this.layout.layoutBox.y);
                    l.y.min = s.target.y.min,
                    l.y.max = l.y.min + f
                }
                Rt(a, l),
                hi(a, c),
                Ro(this.projectionDeltaWithTransform, this.layoutCorrected, a, c)
            }
        }
        registerSharedNode(s, a) {
            this.sharedNodes.has(s) || this.sharedNodes.set(s, new EM),
            this.sharedNodes.get(s).add(a);
            const u = a.options.initialPromotionConfig;
            a.promote({
                transition: u ? u.transition : void 0,
                preserveFollowOpacity: u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(a) : void 0
            })
        }
        isLead() {
            const s = this.getStack();
            return s ? s.lead === this : !0
        }
        getLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? ((a = this.getStack()) == null ? void 0 : a.lead) || this : this
        }
        getPrevLead() {
            var a;
            const {layoutId: s} = this.options;
            return s ? (a = this.getStack()) == null ? void 0 : a.prevLead : void 0
        }
        getStack() {
            const {layoutId: s} = this.options;
            if (s)
                return this.root.sharedNodes.get(s)
        }
        promote({needsReset: s, transition: a, preserveFollowOpacity: l}={}) {
            const u = this.getStack();
            u && u.promote(this, l),
            s && (this.projectionDelta = void 0,
            this.needsReset = !0),
            a && this.setOptions({
                transition: a
            })
        }
        relegate() {
            const s = this.getStack();
            return s ? s.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {visualElement: s} = this.options;
            if (!s)
                return;
            let a = !1;
            const {latestValues: l} = s;
            if ((l.z || l.rotate || l.rotateX || l.rotateY || l.rotateZ || l.skewX || l.skewY) && (a = !0),
            !a)
                return;
            const u = {};
            l.z && Mu("z", s, u, this.animationValues);
            for (let c = 0; c < Ru.length; c++)
                Mu(`rotate${Ru[c]}`, s, u, this.animationValues),
                Mu(`skew${Ru[c]}`, s, u, this.animationValues);
            s.render();
            for (const c in u)
                s.setStaticValue(c, u[c]),
                this.animationValues && (this.animationValues[c] = u[c]);
            s.scheduleRender()
        }
        applyProjectionStyles(s, a) {
            if (!this.instance || this.isSVG)
                return;
            if (!this.isVisible) {
                s.visibility = "hidden";
                return
            }
            const l = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1,
                s.visibility = "",
                s.opacity = "",
                s.pointerEvents = fa(a == null ? void 0 : a.pointerEvents) || "",
                s.transform = l ? l(this.latestValues, "") : "none";
                return
            }
            const u = this.getLead();
            if (!this.projectionDelta || !this.layout || !u.target) {
                this.options.layoutId && (s.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1,
                s.pointerEvents = fa(a == null ? void 0 : a.pointerEvents) || ""),
                this.hasProjected && !wr(this.latestValues) && (s.transform = l ? l({}, "") : "none",
                this.hasProjected = !1);
                return
            }
            s.visibility = "";
            const c = u.animationValues || u.latestValues;
            this.applyTransformsToTarget();
            let d = gM(this.projectionDeltaWithTransform, this.treeScale, c);
            l && (d = l(c, d)),
            s.transform = d;
            const {x: f, y: h} = this.projectionDelta;
            s.transformOrigin = `${f.origin * 100}% ${h.origin * 100}% 0`,
            u.animationValues ? s.opacity = u === this ? c.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : c.opacityExit : s.opacity = u === this ? c.opacity !== void 0 ? c.opacity : "" : c.opacityExit !== void 0 ? c.opacityExit : 0;
            for (const x in pd) {
                if (c[x] === void 0)
                    continue;
                const {correct: v, applyTo: w, isCSSVariable: m} = pd[x]
                  , p = d === "none" ? c[x] : v(c[x], u);
                if (w) {
                    const y = w.length;
                    for (let b = 0; b < y; b++)
                        s[w[b]] = p
                } else
                    m ? this.options.visualElement.renderState.vars[x] = p : s[x] = p
            }
            this.options.layoutId && (s.pointerEvents = u === this ? fa(a == null ? void 0 : a.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(s => {
                var a;
                return (a = s.currentAnimation) == null ? void 0 : a.stop()
            }
            ),
            this.root.nodes.forEach(cg),
            this.root.sharedNodes.clear()
        }
    }
}
function AM(e) {
    e.updateLayout()
}
function NM(e) {
    var n;
    const t = ((n = e.resumeFrom) == null ? void 0 : n.snapshot) || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
        const {layoutBox: r, measuredBox: i} = e.layout
          , {animationType: o} = e.options
          , s = t.source !== e.layout.source;
        o === "size" ? Gt(d => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d]
              , h = Ke(f);
            f.min = r[d].min,
            f.max = f.min + h
        }
        ) : c1(o, t.layoutBox, r) && Gt(d => {
            const f = s ? t.measuredBox[d] : t.layoutBox[d]
              , h = Ke(r[d]);
            f.max = f.min + h,
            e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0,
            e.relativeTarget[d].max = e.relativeTarget[d].min + h)
        }
        );
        const a = di();
        Ro(a, r, t.layoutBox);
        const l = di();
        s ? Ro(l, e.applyTransform(i, !0), t.measuredBox) : Ro(l, r, t.layoutBox);
        const u = !i1(a);
        let c = !1;
        if (!e.resumeFrom) {
            const d = e.getClosestProjectingParent();
            if (d && !d.resumeFrom) {
                const {snapshot: f, layout: h} = d;
                if (f && h) {
                    const x = Te();
                    Za(x, t.layoutBox, f.layoutBox);
                    const v = Te();
                    Za(v, r, h.layoutBox),
                    o1(x, v) || (c = !0),
                    d.options.layoutRoot && (e.relativeTarget = v,
                    e.relativeTargetOrigin = x,
                    e.relativeParent = d)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: r,
            snapshot: t,
            delta: l,
            layoutDelta: a,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: c
        })
    } else if (e.isLead()) {
        const {onExitComplete: r} = e.options;
        r && r()
    }
    e.options.transition = void 0
}
function RM(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}
function MM(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}
function jM(e) {
    e.clearSnapshot()
}
function cg(e) {
    e.clearMeasurements()
}
function dg(e) {
    e.isLayoutDirty = !1
}
function DM(e) {
    const {visualElement: t} = e.options;
    t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"),
    e.resetTransform()
}
function fg(e) {
    e.finishAnimation(),
    e.targetDelta = e.relativeTarget = e.target = void 0,
    e.isProjectionDirty = !0
}
function OM(e) {
    e.resolveTargetDelta()
}
function LM(e) {
    e.calcProjection()
}
function IM(e) {
    e.resetSkewAndRotation()
}
function _M(e) {
    e.removeLeadSnapshot()
}
function hg(e, t, n) {
    e.translate = he(t.translate, 0, n),
    e.scale = he(t.scale, 1, n),
    e.origin = t.origin,
    e.originPoint = t.originPoint
}
function pg(e, t, n, r) {
    e.min = he(t.min, n.min, r),
    e.max = he(t.max, n.max, r)
}
function VM(e, t, n, r) {
    pg(e.x, t.x, n.x, r),
    pg(e.y, t.y, n.y, r)
}
function FM(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const zM = {
    duration: .45,
    ease: [.4, 0, .1, 1]
}
  , mg = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e)
  , gg = mg("applewebkit/") && !mg("chrome/") ? Math.round : St;
function yg(e) {
    e.min = gg(e.min),
    e.max = gg(e.max)
}
function BM(e) {
    yg(e.x),
    yg(e.y)
}
function c1(e, t, n) {
    return e === "position" || e === "preserve-aspect" && !cM(og(t), og(n), .2)
}
function $M(e) {
    var t;
    return e !== e.root && ((t = e.scroll) == null ? void 0 : t.wasRoot)
}
const UM = u1({
    attachResizeListener: (e, t) => rs(e, "resize", t),
    measureScroll: () => {
        var e, t;
        return {
            x: document.documentElement.scrollLeft || ((e = document.body) == null ? void 0 : e.scrollLeft) || 0,
            y: document.documentElement.scrollTop || ((t = document.body) == null ? void 0 : t.scrollTop) || 0
        }
    }
    ,
    checkIsScrollRoot: () => !0
})
  , ju = {
    current: void 0
}
  , d1 = u1({
    measureScroll: e => ({
        x: e.scrollLeft,
        y: e.scrollTop
    }),
    defaultParent: () => {
        if (!ju.current) {
            const e = new UM({});
            e.mount(window),
            e.setOptions({
                layoutScroll: !0
            }),
            ju.current = e
        }
        return ju.current
    }
    ,
    resetTransform: (e, t) => {
        e.style.transform = t !== void 0 ? t : "none"
    }
    ,
    checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
})
  , f1 = S.createContext({
    transformPagePoint: e => e,
    isStatic: !1,
    reducedMotion: "never"
});
function WM(e=!0) {
    const t = S.useContext(Df);
    if (t === null)
        return [!0, null];
    const {isPresent: n, onExitComplete: r, register: i} = t
      , o = S.useId();
    S.useEffect( () => {
        if (e)
            return i(o)
    }
    , [e]);
    const s = S.useCallback( () => e && r && r(o), [o, r, e]);
    return !n && r ? [!1, s] : [!0]
}
const h1 = S.createContext({
    strict: !1
})
  , vg = {
    animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"]
};
let xg = !1;
function HM() {
    if (xg)
        return;
    const e = {};
    for (const t in vg)
        e[t] = {
            isEnabled: n => vg[t].some(r => !!n[r])
        };
    $w(e),
    xg = !0
}
function p1() {
    return HM(),
    IR()
}
function KM(e) {
    const t = p1();
    for (const n in e)
        t[n] = {
            ...t[n],
            ...e[n]
        };
    $w(t)
}
const GM = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);
function Ja(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || GM.has(e)
}
let m1 = e => !Ja(e);
function QM(e) {
    typeof e == "function" && (m1 = t => t.startsWith("on") ? !Ja(t) : e(t))
}
try {
    QM(require("@emotion/is-prop-valid").default)
} catch {}
function YM(e, t, n) {
    const r = {};
    for (const i in e)
        i === "values" && typeof e.values == "object" || (m1(i) || n === !0 && Ja(i) || !t && !Ja(i) || e.draggable && i.startsWith("onDrag")) && (r[i] = e[i]);
    return r
}
const Ol = S.createContext({});
function qM(e, t) {
    if (Dl(e)) {
        const {initial: n, animate: r} = e;
        return {
            initial: n === !1 || ns(n) ? n : void 0,
            animate: ns(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? t : {}
}
function XM(e) {
    const {initial: t, animate: n} = qM(e, S.useContext(Ol));
    return S.useMemo( () => ({
        initial: t,
        animate: n
    }), [wg(t), wg(n)])
}
function wg(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const oh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});
function g1(e, t, n) {
    for (const r in t)
        !ze(t[r]) && !Yw(r, n) && (e[r] = t[r])
}
function ZM({transformTemplate: e}, t) {
    return S.useMemo( () => {
        const n = oh();
        return rh(n, t, e),
        Object.assign({}, n.vars, n.style)
    }
    , [t])
}
function JM(e, t) {
    const n = e.style || {}
      , r = {};
    return g1(r, n, e),
    Object.assign(r, ZM(e, t)),
    r
}
function ej(e, t) {
    const n = {}
      , r = JM(e, t);
    return e.drag && e.dragListener !== !1 && (n.draggable = !1,
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none",
    r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    n.style = r,
    n
}
const y1 = () => ({
    ...oh(),
    attrs: {}
});
function tj(e, t, n, r) {
    const i = S.useMemo( () => {
        const o = y1();
        return qw(o, t, Zw(r), e.transformTemplate, e.style),
        {
            ...o.attrs,
            style: {
                ...o.style
            }
        }
    }
    , [t]);
    if (e.style) {
        const o = {};
        g1(o, e.style, e),
        i.style = {
            ...o,
            ...i.style
        }
    }
    return i
}
const nj = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];
function sh(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(nj.indexOf(e) > -1 || /[A-Z]/u.test(e))
}
function rj(e, t, n, {latestValues: r}, i, o=!1, s) {
    const l = (s ?? sh(e) ? tj : ej)(t, r, i, e)
      , u = YM(t, typeof e == "string", o)
      , c = e !== S.Fragment ? {
        ...u,
        ...l,
        ref: n
    } : {}
      , {children: d} = t
      , f = S.useMemo( () => ze(d) ? d.get() : d, [d]);
    return S.createElement(e, {
        ...c,
        children: f
    })
}
function ij({scrapeMotionValuesFromProps: e, createRenderState: t}, n, r, i) {
    return {
        latestValues: oj(n, r, i, e),
        renderState: t()
    }
}
function oj(e, t, n, r) {
    const i = {}
      , o = r(e, {});
    for (const f in o)
        i[f] = fa(o[f]);
    let {initial: s, animate: a} = e;
    const l = Dl(e)
      , u = zw(e);
    t && u && !l && e.inherit !== !1 && (s === void 0 && (s = t.initial),
    a === void 0 && (a = t.animate));
    let c = n ? n.initial === !1 : !1;
    c = c || s === !1;
    const d = c ? a : s;
    if (d && typeof d != "boolean" && !jl(d)) {
        const f = Array.isArray(d) ? d : [d];
        for (let h = 0; h < f.length; h++) {
            const x = Yf(e, f[h]);
            if (x) {
                const {transitionEnd: v, transition: w, ...m} = x;
                for (const p in m) {
                    let y = m[p];
                    if (Array.isArray(y)) {
                        const b = c ? y.length - 1 : 0;
                        y = y[b]
                    }
                    y !== null && (i[p] = y)
                }
                for (const p in v)
                    i[p] = v[p]
            }
        }
    }
    return i
}
const v1 = e => (t, n) => {
    const r = S.useContext(Ol)
      , i = S.useContext(Df)
      , o = () => ij(e, t, r, i);
    return n ? o() : aA(o)
}
  , sj = v1({
    scrapeMotionValuesFromProps: ih,
    createRenderState: oh
})
  , aj = v1({
    scrapeMotionValuesFromProps: Jw,
    createRenderState: y1
})
  , lj = Symbol.for("motionComponentSymbol");
function uj(e, t, n) {
    const r = S.useRef(n);
    S.useInsertionEffect( () => {
        r.current = n
    }
    );
    const i = S.useRef(null);
    return S.useCallback(o => {
        var a;
        o && ((a = e.onMount) == null || a.call(e, o));
        const s = r.current;
        if (typeof s == "function")
            if (o) {
                const l = s(o);
                typeof l == "function" && (i.current = l)
            } else
                i.current ? (i.current(),
                i.current = null) : s(o);
        else
            s && (s.current = o);
        t && (o ? t.mount(o) : t.unmount())
    }
    , [t])
}
const x1 = S.createContext({});
function qr(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}
function cj(e, t, n, r, i, o) {
    var y, b;
    const {visualElement: s} = S.useContext(Ol)
      , a = S.useContext(h1)
      , l = S.useContext(Df)
      , u = S.useContext(f1)
      , c = u.reducedMotion
      , d = u.skipAnimations
      , f = S.useRef(null)
      , h = S.useRef(!1);
    r = r || a.renderer,
    !f.current && r && (f.current = r(e, {
        visualState: t,
        parent: s,
        props: n,
        presenceContext: l,
        blockInitialAnimation: l ? l.initial === !1 : !1,
        reducedMotionConfig: c,
        skipAnimations: d,
        isSVG: o
    }),
    h.current && f.current && (f.current.manuallyAnimateOnMount = !0));
    const x = f.current
      , v = S.useContext(x1);
    x && !x.projection && i && (x.type === "html" || x.type === "svg") && dj(f.current, n, i, v);
    const w = S.useRef(!1);
    S.useInsertionEffect( () => {
        x && w.current && x.update(n, l)
    }
    );
    const m = n[kw]
      , p = S.useRef(!!m && typeof window < "u" && !((y = window.MotionHandoffIsComplete) != null && y.call(window, m)) && ((b = window.MotionHasOptimisedAnimation) == null ? void 0 : b.call(window, m)));
    return uA( () => {
        h.current = !0,
        x && (w.current = !0,
        window.MotionIsMounted = !0,
        x.updateFeatures(),
        x.scheduleRenderMicrotask(),
        p.current && x.animationState && x.animationState.animateChanges())
    }
    ),
    S.useEffect( () => {
        x && (!p.current && x.animationState && x.animationState.animateChanges(),
        p.current && (queueMicrotask( () => {
            var C;
            (C = window.MotionHandoffMarkAsComplete) == null || C.call(window, m)
        }
        ),
        p.current = !1),
        x.enteringChildren = void 0)
    }
    ),
    x
}
function dj(e, t, n, r) {
    const {layoutId: i, layout: o, drag: s, dragConstraints: a, layoutScroll: l, layoutRoot: u, layoutCrossfade: c} = t;
    e.projection = new n(e.latestValues,t["data-framer-portal-id"] ? void 0 : w1(e.parent)),
    e.projection.setOptions({
        layoutId: i,
        layout: o,
        alwaysMeasureLayout: !!s || a && qr(a),
        visualElement: e,
        animationType: typeof o == "string" ? o : "both",
        initialPromotionConfig: r,
        crossfade: c,
        layoutScroll: l,
        layoutRoot: u
    })
}
function w1(e) {
    if (e)
        return e.options.allowProjection !== !1 ? e.projection : w1(e.parent)
}
function Du(e, {forwardMotionProps: t=!1, type: n}={}, r, i) {
    r && KM(r);
    const o = n ? n === "svg" : sh(e)
      , s = o ? aj : sj;
    function a(u, c) {
        let d;
        const f = {
            ...S.useContext(f1),
            ...u,
            layoutId: fj(u)
        }
          , {isStatic: h} = f
          , x = XM(u)
          , v = s(u, h);
        if (!h && typeof window < "u") {
            hj();
            const w = pj(f);
            d = w.MeasureLayout,
            x.visualElement = cj(e, v, f, i, w.ProjectionNode, o)
        }
        return g.jsxs(Ol.Provider, {
            value: x,
            children: [d && x.visualElement ? g.jsx(d, {
                visualElement: x.visualElement,
                ...f
            }) : null, rj(e, u, uj(v, x.visualElement, c), v, h, t, o)]
        })
    }
    a.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
    const l = S.forwardRef(a);
    return l[lj] = e,
    l
}
function fj({layoutId: e}) {
    const t = S.useContext(Fx).id;
    return t && e !== void 0 ? t + "-" + e : e
}
function hj(e, t) {
    S.useContext(h1).strict
}
function pj(e) {
    const t = p1()
      , {drag: n, layout: r} = t;
    if (!n && !r)
        return {};
    const i = {
        ...n,
        ...r
    };
    return {
        MeasureLayout: n != null && n.isEnabled(e) || r != null && r.isEnabled(e) ? i.MeasureLayout : void 0,
        ProjectionNode: i.ProjectionNode
    }
}
function mj(e, t) {
    if (typeof Proxy > "u")
        return Du;
    const n = new Map
      , r = (o, s) => Du(o, s, e, t)
      , i = (o, s) => r(o, s);
    return new Proxy(i,{
        get: (o, s) => s === "create" ? r : (n.has(s) || n.set(s, Du(s, void 0, e, t)),
        n.get(s))
    })
}
const gj = (e, t) => t.isSVG ?? sh(e) ? new JR(t) : new GR(t,{
    allowProjection: e !== S.Fragment
});
class yj extends hr {
    constructor(t) {
        super(t),
        t.animationState || (t.animationState = iM(t))
    }
    updateAnimationControlsSubscription() {
        const {animate: t} = this.node.getProps();
        jl(t) && (this.unmountControls = t.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {animate: t} = this.node.getProps()
          , {animate: n} = this.node.prevProps || {};
        t !== n && this.updateAnimationControlsSubscription()
    }
    unmount() {
        var t;
        this.node.animationState.reset(),
        (t = this.unmountControls) == null || t.call(this)
    }
}
let vj = 0;
class xj extends hr {
    constructor() {
        super(...arguments),
        this.id = vj++
    }
    update() {
        if (!this.node.presenceContext)
            return;
        const {isPresent: t, onExitComplete: n} = this.node.presenceContext
          , {isPresent: r} = this.node.prevPresenceContext || {};
        if (!this.node.animationState || t === r)
            return;
        const i = this.node.animationState.setActive("exit", !t);
        n && !t && i.then( () => {
            n(this.id)
        }
        )
    }
    mount() {
        const {register: t, onExitComplete: n} = this.node.presenceContext || {};
        n && n(this.id),
        t && (this.unmount = t(this.id))
    }
    unmount() {}
}
const wj = {
    animation: {
        Feature: yj
    },
    exit: {
        Feature: xj
    }
};
function ys(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const Sj = e => t => Jf(t) && e(t, ys(t));
function Mo(e, t, n, r) {
    return rs(e, t, Sj(n), r)
}
const S1 = ({current: e}) => e ? e.ownerDocument.defaultView : null
  , Sg = (e, t) => Math.abs(e - t);
function bj(e, t) {
    const n = Sg(e.x, t.x)
      , r = Sg(e.y, t.y);
    return Math.sqrt(n ** 2 + r ** 2)
}
const bg = new Set(["auto", "scroll"]);
class b1 {
    constructor(t, n, {transformPagePoint: r, contextWindow: i=window, dragSnapToOrigin: o=!1, distanceThreshold: s=3, element: a}={}) {
        if (this.startEvent = null,
        this.lastMoveEvent = null,
        this.lastMoveEventInfo = null,
        this.handlers = {},
        this.contextWindow = window,
        this.scrollPositions = new Map,
        this.removeScrollListeners = null,
        this.onElementScroll = h => {
            this.handleScroll(h.target)
        }
        ,
        this.onWindowScroll = () => {
            this.handleScroll(window)
        }
        ,
        this.updatePoint = () => {
            if (!(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const h = Lu(this.lastMoveEventInfo, this.history)
              , x = this.startEvent !== null
              , v = bj(h.offset, {
                x: 0,
                y: 0
            }) >= this.distanceThreshold;
            if (!x && !v)
                return;
            const {point: w} = h
              , {timestamp: m} = Me;
            this.history.push({
                ...w,
                timestamp: m
            });
            const {onStart: p, onMove: y} = this.handlers;
            x || (p && p(this.lastMoveEvent, h),
            this.startEvent = this.lastMoveEvent),
            y && y(this.lastMoveEvent, h)
        }
        ,
        this.handlePointerMove = (h, x) => {
            this.lastMoveEvent = h,
            this.lastMoveEventInfo = Ou(x, this.transformPagePoint),
            oe.update(this.updatePoint, !0)
        }
        ,
        this.handlePointerUp = (h, x) => {
            this.end();
            const {onEnd: v, onSessionEnd: w, resumeAnimation: m} = this.handlers;
            if ((this.dragSnapToOrigin || !this.startEvent) && m && m(),
            !(this.lastMoveEvent && this.lastMoveEventInfo))
                return;
            const p = Lu(h.type === "pointercancel" ? this.lastMoveEventInfo : Ou(x, this.transformPagePoint), this.history);
            this.startEvent && v && v(h, p),
            w && w(h, p)
        }
        ,
        !Jf(t))
            return;
        this.dragSnapToOrigin = o,
        this.handlers = n,
        this.transformPagePoint = r,
        this.distanceThreshold = s,
        this.contextWindow = i || window;
        const l = ys(t)
          , u = Ou(l, this.transformPagePoint)
          , {point: c} = u
          , {timestamp: d} = Me;
        this.history = [{
            ...c,
            timestamp: d
        }];
        const {onSessionStart: f} = n;
        f && f(t, Lu(u, this.history)),
        this.removeListeners = ps(Mo(this.contextWindow, "pointermove", this.handlePointerMove), Mo(this.contextWindow, "pointerup", this.handlePointerUp), Mo(this.contextWindow, "pointercancel", this.handlePointerUp)),
        a && this.startScrollTracking(a)
    }
    startScrollTracking(t) {
        let n = t.parentElement;
        for (; n; ) {
            const r = getComputedStyle(n);
            (bg.has(r.overflowX) || bg.has(r.overflowY)) && this.scrollPositions.set(n, {
                x: n.scrollLeft,
                y: n.scrollTop
            }),
            n = n.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }),
        window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }),
        window.addEventListener("scroll", this.onWindowScroll),
        this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }),
            window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(t) {
        const n = this.scrollPositions.get(t);
        if (!n)
            return;
        const r = t === window
          , i = r ? {
            x: window.scrollX,
            y: window.scrollY
        } : {
            x: t.scrollLeft,
            y: t.scrollTop
        }
          , o = {
            x: i.x - n.x,
            y: i.y - n.y
        };
        o.x === 0 && o.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += o.x,
        this.lastMoveEventInfo.point.y += o.y) : this.history.length > 0 && (this.history[0].x -= o.x,
        this.history[0].y -= o.y),
        this.scrollPositions.set(t, i),
        oe.update(this.updatePoint, !0))
    }
    updateHandlers(t) {
        this.handlers = t
    }
    end() {
        this.removeListeners && this.removeListeners(),
        this.removeScrollListeners && this.removeScrollListeners(),
        this.scrollPositions.clear(),
        ur(this.updatePoint)
    }
}
function Ou(e, t) {
    return t ? {
        point: t(e.point)
    } : e
}
function Cg(e, t) {
    return {
        x: e.x - t.x,
        y: e.y - t.y
    }
}
function Lu({point: e}, t) {
    return {
        point: e,
        delta: Cg(e, C1(t)),
        offset: Cg(e, Cj(t)),
        velocity: Tj(t, .1)
    }
}
function Cj(e) {
    return e[0]
}
function C1(e) {
    return e[e.length - 1]
}
function Tj(e, t) {
    if (e.length < 2)
        return {
            x: 0,
            y: 0
        };
    let n = e.length - 1
      , r = null;
    const i = C1(e);
    for (; n >= 0 && (r = e[n],
    !(i.timestamp - r.timestamp > bt(t))); )
        n--;
    if (!r)
        return {
            x: 0,
            y: 0
        };
    r === e[0] && e.length > 2 && i.timestamp - r.timestamp > bt(t) * 2 && (r = e[1]);
    const o = xt(i.timestamp - r.timestamp);
    if (o === 0)
        return {
            x: 0,
            y: 0
        };
    const s = {
        x: (i.x - r.x) / o,
        y: (i.y - r.y) / o
    };
    return s.x === 1 / 0 && (s.x = 0),
    s.y === 1 / 0 && (s.y = 0),
    s
}
function Ej(e, {min: t, max: n}, r) {
    return t !== void 0 && e < t ? e = r ? he(t, e, r.min) : Math.max(e, t) : n !== void 0 && e > n && (e = r ? he(n, e, r.max) : Math.min(e, n)),
    e
}
function Tg(e, t, n) {
    return {
        min: t !== void 0 ? e.min + t : void 0,
        max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0
    }
}
function Pj(e, {top: t, left: n, bottom: r, right: i}) {
    return {
        x: Tg(e.x, n, i),
        y: Tg(e.y, t, r)
    }
}
function Eg(e, t) {
    let n = t.min - e.min
      , r = t.max - e.max;
    return t.max - t.min < e.max - e.min && ([n,r] = [r, n]),
    {
        min: n,
        max: r
    }
}
function kj(e, t) {
    return {
        x: Eg(e.x, t.x),
        y: Eg(e.y, t.y)
    }
}
function Aj(e, t) {
    let n = .5;
    const r = Ke(e)
      , i = Ke(t);
    return i > r ? n = Jo(t.min, t.max - r, e.min) : r > i && (n = Jo(e.min, e.max - i, t.min)),
    sn(0, 1, n)
}
function Nj(e, t) {
    const n = {};
    return t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
}
const md = .35;
function Rj(e=md) {
    return e === !1 ? e = 0 : e === !0 && (e = md),
    {
        x: Pg(e, "left", "right"),
        y: Pg(e, "top", "bottom")
    }
}
function Pg(e, t, n) {
    return {
        min: kg(e, t),
        max: kg(e, n)
    }
}
function kg(e, t) {
    return typeof e == "number" ? e : e[t] || 0
}
const Mj = new WeakMap;
class jj {
    constructor(t) {
        this.openDragLock = null,
        this.isDragging = !1,
        this.currentDirection = null,
        this.originPoint = {
            x: 0,
            y: 0
        },
        this.constraints = !1,
        this.hasMutatedConstraints = !1,
        this.elastic = Te(),
        this.latestPointerEvent = null,
        this.latestPanInfo = null,
        this.visualElement = t
    }
    start(t, {snapToCursor: n=!1, distanceThreshold: r}={}) {
        const {presenceContext: i} = this.visualElement;
        if (i && i.isPresent === !1)
            return;
        const o = d => {
            n && this.snapToCursor(ys(d).point),
            this.stopAnimation()
        }
          , s = (d, f) => {
            const {drag: h, dragPropagation: x, onDragStart: v} = this.getProps();
            if (h && !x && (this.openDragLock && this.openDragLock(),
            this.openDragLock = fR(h),
            !this.openDragLock))
                return;
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.isDragging = !0,
            this.currentDirection = null,
            this.resolveConstraints(),
            this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0,
            this.visualElement.projection.target = void 0),
            Gt(m => {
                let p = this.getAxisMotionValue(m).get() || 0;
                if (nn.test(p)) {
                    const {projection: y} = this.visualElement;
                    if (y && y.layout) {
                        const b = y.layout.layoutBox[m];
                        b && (p = Ke(b) * (parseFloat(p) / 100))
                    }
                }
                this.originPoint[m] = p
            }
            ),
            v && oe.update( () => v(d, f), !1, !0),
            ad(this.visualElement, "transform");
            const {animationState: w} = this.visualElement;
            w && w.setActive("whileDrag", !0)
        }
          , a = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f;
            const {dragPropagation: h, dragDirectionLock: x, onDirectionLock: v, onDrag: w} = this.getProps();
            if (!h && !this.openDragLock)
                return;
            const {offset: m} = f;
            if (x && this.currentDirection === null) {
                this.currentDirection = Oj(m),
                this.currentDirection !== null && v && v(this.currentDirection);
                return
            }
            this.updateAxis("x", f.point, m),
            this.updateAxis("y", f.point, m),
            this.visualElement.render(),
            w && oe.update( () => w(d, f), !1, !0)
        }
          , l = (d, f) => {
            this.latestPointerEvent = d,
            this.latestPanInfo = f,
            this.stop(d, f),
            this.latestPointerEvent = null,
            this.latestPanInfo = null
        }
          , u = () => {
            const {dragSnapToOrigin: d} = this.getProps();
            (d || this.constraints) && this.startAnimation({
                x: 0,
                y: 0
            })
        }
          , {dragSnapToOrigin: c} = this.getProps();
        this.panSession = new b1(t,{
            onSessionStart: o,
            onStart: s,
            onMove: a,
            onSessionEnd: l,
            resumeAnimation: u
        },{
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: c,
            distanceThreshold: r,
            contextWindow: S1(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(t, n) {
        const r = t || this.latestPointerEvent
          , i = n || this.latestPanInfo
          , o = this.isDragging;
        if (this.cancel(),
        !o || !i || !r)
            return;
        const {velocity: s} = i;
        this.startAnimation(s);
        const {onDragEnd: a} = this.getProps();
        a && oe.postRender( () => a(r, i))
    }
    cancel() {
        this.isDragging = !1;
        const {projection: t, animationState: n} = this.visualElement;
        t && (t.isAnimationBlocked = !1),
        this.endPanSession();
        const {dragPropagation: r} = this.getProps();
        !r && this.openDragLock && (this.openDragLock(),
        this.openDragLock = null),
        n && n.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(),
        this.panSession = void 0
    }
    updateAxis(t, n, r) {
        const {drag: i} = this.getProps();
        if (!r || !Ks(t, i, this.currentDirection))
            return;
        const o = this.getAxisMotionValue(t);
        let s = this.originPoint[t] + r[t];
        this.constraints && this.constraints[t] && (s = Ej(s, this.constraints[t], this.elastic[t])),
        o.set(s)
    }
    resolveConstraints() {
        var o;
        const {dragConstraints: t, dragElastic: n} = this.getProps()
          , r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : (o = this.visualElement.projection) == null ? void 0 : o.layout
          , i = this.constraints;
        t && qr(t) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : t && r ? this.constraints = Pj(r.layoutBox, t) : this.constraints = !1,
        this.elastic = Rj(n),
        i !== this.constraints && !qr(t) && r && this.constraints && !this.hasMutatedConstraints && Gt(s => {
            this.constraints !== !1 && this.getAxisMotionValue(s) && (this.constraints[s] = Nj(r.layoutBox[s], this.constraints[s]))
        }
        )
    }
    resolveRefConstraints() {
        const {dragConstraints: t, onMeasureDragConstraints: n} = this.getProps();
        if (!t || !qr(t))
            return !1;
        const r = t.current;
        Bi(r !== null, "If `dragConstraints` is set as a React ref, that ref must be passed to another component's `ref` prop.", "drag-constraints-ref");
        const {projection: i} = this.visualElement;
        if (!i || !i.layout)
            return !1;
        const o = BR(r, i.root, this.visualElement.getTransformPagePoint());
        let s = kj(i.layout.layoutBox, o);
        if (n) {
            const a = n(VR(s));
            this.hasMutatedConstraints = !!a,
            a && (s = Ww(a))
        }
        return s
    }
    startAnimation(t) {
        const {drag: n, dragMomentum: r, dragElastic: i, dragTransition: o, dragSnapToOrigin: s, onDragTransitionEnd: a} = this.getProps()
          , l = this.constraints || {}
          , u = Gt(c => {
            if (!Ks(c, n, this.currentDirection))
                return;
            let d = l && l[c] || {};
            s && (d = {
                min: 0,
                max: 0
            });
            const f = i ? 200 : 1e6
              , h = i ? 40 : 1e7
              , x = {
                type: "inertia",
                velocity: r ? t[c] : 0,
                bounceStiffness: f,
                bounceDamping: h,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...o,
                ...d
            };
            return this.startAxisValueAnimation(c, x)
        }
        );
        return Promise.all(u).then(a)
    }
    startAxisValueAnimation(t, n) {
        const r = this.getAxisMotionValue(t);
        return ad(this.visualElement, t),
        r.start(Qf(t, r, 0, n, this.visualElement, !1))
    }
    stopAnimation() {
        Gt(t => this.getAxisMotionValue(t).stop())
    }
    getAxisMotionValue(t) {
        const n = `_drag${t.toUpperCase()}`
          , r = this.visualElement.getProps()
          , i = r[n];
        return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0)
    }
    snapToCursor(t) {
        Gt(n => {
            const {drag: r} = this.getProps();
            if (!Ks(n, r, this.currentDirection))
                return;
            const {projection: i} = this.visualElement
              , o = this.getAxisMotionValue(n);
            if (i && i.layout) {
                const {min: s, max: a} = i.layout.layoutBox[n]
                  , l = o.get() || 0;
                o.set(t[n] - he(s, a, .5) + l)
            }
        }
        )
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current)
            return;
        const {drag: t, dragConstraints: n} = this.getProps()
          , {projection: r} = this.visualElement;
        if (!qr(n) || !r || !this.constraints)
            return;
        this.stopAnimation();
        const i = {
            x: 0,
            y: 0
        };
        Gt(s => {
            const a = this.getAxisMotionValue(s);
            if (a && this.constraints !== !1) {
                const l = a.get();
                i[s] = Aj({
                    min: l,
                    max: l
                }, this.constraints[s])
            }
        }
        );
        const {transformTemplate: o} = this.visualElement.getProps();
        this.visualElement.current.style.transform = o ? o({}, "") : "none",
        r.root && r.root.updateScroll(),
        r.updateLayout(),
        this.constraints = !1,
        this.resolveConstraints(),
        Gt(s => {
            if (!Ks(s, t, null))
                return;
            const a = this.getAxisMotionValue(s)
              , {min: l, max: u} = this.constraints[s];
            a.set(he(l, u, i[s]))
        }
        ),
        this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current)
            return;
        Mj.set(this.visualElement, this);
        const t = this.visualElement.current
          , n = Mo(t, "pointerdown", u => {
            const {drag: c, dragListener: d=!0} = this.getProps()
              , f = u.target
              , h = f !== t && vR(f);
            c && d && !h && this.start(u)
        }
        );
        let r;
        const i = () => {
            const {dragConstraints: u} = this.getProps();
            qr(u) && u.current && (this.constraints = this.resolveRefConstraints(),
            r || (r = Dj(t, u.current, () => this.scalePositionWithinConstraints())))
        }
          , {projection: o} = this.visualElement
          , s = o.addEventListener("measure", i);
        o && !o.layout && (o.root && o.root.updateScroll(),
        o.updateLayout()),
        oe.read(i);
        const a = rs(window, "resize", () => this.scalePositionWithinConstraints())
          , l = o.addEventListener("didUpdate", ({delta: u, hasLayoutChanged: c}) => {
            this.isDragging && c && (Gt(d => {
                const f = this.getAxisMotionValue(d);
                f && (this.originPoint[d] += u[d].translate,
                f.set(f.get() + u[d].translate))
            }
            ),
            this.visualElement.render())
        }
        );
        return () => {
            a(),
            n(),
            s(),
            l && l(),
            r && r()
        }
    }
    getProps() {
        const t = this.visualElement.getProps()
          , {drag: n=!1, dragDirectionLock: r=!1, dragPropagation: i=!1, dragConstraints: o=!1, dragElastic: s=md, dragMomentum: a=!0} = t;
        return {
            ...t,
            drag: n,
            dragDirectionLock: r,
            dragPropagation: i,
            dragConstraints: o,
            dragElastic: s,
            dragMomentum: a
        }
    }
}
function Ag(e) {
    let t = !0;
    return () => {
        if (t) {
            t = !1;
            return
        }
        e()
    }
}
function Dj(e, t, n) {
    const r = Im(e, Ag(n))
      , i = Im(t, Ag(n));
    return () => {
        r(),
        i()
    }
}
function Ks(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e)
}
function Oj(e, t=10) {
    let n = null;
    return Math.abs(e.y) > t ? n = "y" : Math.abs(e.x) > t && (n = "x"),
    n
}
class Lj extends hr {
    constructor(t) {
        super(t),
        this.removeGroupControls = St,
        this.removeListeners = St,
        this.controls = new jj(t)
    }
    mount() {
        const {dragControls: t} = this.node.getProps();
        t && (this.removeGroupControls = t.subscribe(this.controls)),
        this.removeListeners = this.controls.addListeners() || St
    }
    update() {
        const {dragControls: t} = this.node.getProps()
          , {dragControls: n} = this.node.prevProps || {};
        t !== n && (this.removeGroupControls(),
        t && (this.removeGroupControls = t.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(),
        this.removeListeners(),
        this.controls.isDragging || this.controls.endPanSession()
    }
}
const Iu = e => (t, n) => {
    e && oe.update( () => e(t, n), !1, !0)
}
;
class Ij extends hr {
    constructor() {
        super(...arguments),
        this.removePointerDownListener = St
    }
    onPointerDown(t) {
        this.session = new b1(t,this.createPanHandlers(),{
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: S1(this.node)
        })
    }
    createPanHandlers() {
        const {onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i} = this.node.getProps();
        return {
            onSessionStart: Iu(t),
            onStart: Iu(n),
            onMove: Iu(r),
            onEnd: (o, s) => {
                delete this.session,
                i && oe.postRender( () => i(o, s))
            }
        }
    }
    mount() {
        this.removePointerDownListener = Mo(this.node.current, "pointerdown", t => this.onPointerDown(t))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(),
        this.session && this.session.end()
    }
}
let _u = !1;
class _j extends S.Component {
    componentDidMount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i} = this.props
          , {projection: o} = t;
        o && (n.group && n.group.add(o),
        r && r.register && i && r.register(o),
        _u && o.root.didUpdate(),
        o.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }
        ),
        o.setOptions({
            ...o.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })),
        ha.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(t) {
        const {layoutDependency: n, visualElement: r, drag: i, isPresent: o} = this.props
          , {projection: s} = r;
        return s && (s.isPresent = o,
        t.layoutDependency !== n && s.setOptions({
            ...s.options,
            layoutDependency: n
        }),
        _u = !0,
        i || t.layoutDependency !== n || n === void 0 || t.isPresent !== o ? s.willUpdate() : this.safeToRemove(),
        t.isPresent !== o && (o ? s.promote() : s.relegate() || oe.postRender( () => {
            const a = s.getStack();
            (!a || !a.members.length) && this.safeToRemove()
        }
        ))),
        null
    }
    componentDidUpdate() {
        const {projection: t} = this.props.visualElement;
        t && (t.root.didUpdate(),
        Zf.postRender( () => {
            !t.currentAnimation && t.isLead() && this.safeToRemove()
        }
        ))
    }
    componentWillUnmount() {
        const {visualElement: t, layoutGroup: n, switchLayoutGroup: r} = this.props
          , {projection: i} = t;
        _u = !0,
        i && (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i))
    }
    safeToRemove() {
        const {safeToRemove: t} = this.props;
        t && t()
    }
    render() {
        return null
    }
}
function T1(e) {
    const [t,n] = WM()
      , r = S.useContext(Fx);
    return g.jsx(_j, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: S.useContext(x1),
        isPresent: t,
        safeToRemove: n
    })
}
const Vj = {
    pan: {
        Feature: Ij
    },
    drag: {
        Feature: Lj,
        ProjectionNode: d1,
        MeasureLayout: T1
    }
};
function Ng(e, t, n) {
    const {props: r} = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
    const i = "onHover" + n
      , o = r[i];
    o && oe.postRender( () => o(t, ys(t)))
}
class Fj extends hr {
    mount() {
        const {current: t} = this.node;
        t && (this.unmount = pR(t, (n, r) => (Ng(this.node, r, "Start"),
        i => Ng(this.node, i, "End"))))
    }
    unmount() {}
}
class zj extends hr {
    constructor() {
        super(...arguments),
        this.isActive = !1
    }
    onFocus() {
        let t = !1;
        try {
            t = this.node.current.matches(":focus-visible")
        } catch {
            t = !0
        }
        !t || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0),
        this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1),
        this.isActive = !1)
    }
    mount() {
        this.unmount = ps(rs(this.node.current, "focus", () => this.onFocus()), rs(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}
function Rg(e, t, n) {
    const {props: r} = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled)
        return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
    const i = "onTap" + (n === "End" ? "" : n)
      , o = r[i];
    o && oe.postRender( () => o(t, ys(t)))
}
class Bj extends hr {
    mount() {
        const {current: t} = this.node;
        if (!t)
            return;
        const {globalTapTarget: n, propagate: r} = this.node.props;
        this.unmount = wR(t, (i, o) => (Rg(this.node, o, "Start"),
        (s, {success: a}) => Rg(this.node, s, a ? "End" : "Cancel")), {
            useGlobalTarget: n,
            stopPropagation: (r == null ? void 0 : r.tap) === !1
        })
    }
    unmount() {}
}
const gd = new WeakMap
  , Vu = new WeakMap
  , $j = e => {
    const t = gd.get(e.target);
    t && t(e)
}
  , Uj = e => {
    e.forEach($j)
}
;
function Wj({root: e, ...t}) {
    const n = e || document;
    Vu.has(n) || Vu.set(n, {});
    const r = Vu.get(n)
      , i = JSON.stringify(t);
    return r[i] || (r[i] = new IntersectionObserver(Uj,{
        root: e,
        ...t
    })),
    r[i]
}
function Hj(e, t, n) {
    const r = Wj(t);
    return gd.set(e, n),
    r.observe(e),
    () => {
        gd.delete(e),
        r.unobserve(e)
    }
}
const Kj = {
    some: 0,
    all: 1
};
class Gj extends hr {
    constructor() {
        super(...arguments),
        this.hasEnteredView = !1,
        this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {viewport: t={}} = this.node.getProps()
          , {root: n, margin: r, amount: i="some", once: o} = t
          , s = {
            root: n ? n.current : void 0,
            rootMargin: r,
            threshold: typeof i == "number" ? i : Kj[i]
        }
          , a = l => {
            const {isIntersecting: u} = l;
            if (this.isInView === u || (this.isInView = u,
            o && !u && this.hasEnteredView))
                return;
            u && (this.hasEnteredView = !0),
            this.node.animationState && this.node.animationState.setActive("whileInView", u);
            const {onViewportEnter: c, onViewportLeave: d} = this.node.getProps()
              , f = u ? c : d;
            f && f(l)
        }
        ;
        return Hj(this.node.current, s, a)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u")
            return;
        const {props: t, prevProps: n} = this.node;
        ["amount", "margin", "root"].some(Qj(t, n)) && this.startObserver()
    }
    unmount() {}
}
function Qj({viewport: e={}}, {viewport: t={}}={}) {
    return n => e[n] !== t[n]
}
const Yj = {
    inView: {
        Feature: Gj
    },
    tap: {
        Feature: Bj
    },
    focus: {
        Feature: zj
    },
    hover: {
        Feature: Fj
    }
}
  , qj = {
    layout: {
        ProjectionNode: d1,
        MeasureLayout: T1
    }
}
  , Xj = {
    ...wj,
    ...Yj,
    ...Vj,
    ...qj
}
  , ve = mj(Xj, gj);
function Zj() {
    return g.jsxs("section", {
        className: "relative min-h-screen flex items-center section-padding pt-32 overflow-hidden",
        children: [g.jsx("div", {
            className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(36,100%,50%,0.06),transparent_60%)]"
        }), g.jsx("div", {
            className: "absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(174,72%,46%,0.04),transparent_60%)]"
        }), g.jsx("div", {
            className: "container mx-auto relative z-10",
            children: g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .7
                },
                className: "max-w-3xl",
                children: [g.jsx("span", {
                    className: "inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase bg-muted text-primary border border-primary/20 mb-6",
                    children: "Trade Procurement Support"
                }), g.jsxs("h1", {
                    className: "text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6",
                    children: ["We Help Our Preferred Contractors Access Better Pricing —", " ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Transparently"
                    })]
                }), g.jsx("p", {
                    className: "text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed",
                    children: "Collective buying power, price tracking, and corporate-level trade accounts — without lock-ins or obligations."
                }), g.jsxs("div", {
                    className: "flex flex-col sm:flex-row gap-4 mb-10",
                    children: [g.jsx(rr, {
                        variant: "hero",
                        size: "lg",
                        asChild: !0,
                        children: g.jsx("a", {
                            href: "#forms",
                            children: "Apply to Become a Preferred Contractor"
                        })
                    }), g.jsx(rr, {
                        variant: "hero-outline",
                        size: "lg",
                        asChild: !0,
                        children: g.jsx("a", {
                            href: "#how-it-works",
                            children: "Learn How It Works"
                        })
                    })]
                }), g.jsxs("div", {
                    className: "flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground",
                    children: [g.jsxs("span", {
                        className: "flex items-center gap-2",
                        children: [g.jsx(UT, {
                            className: "w-4 h-4 text-secondary"
                        }), "No lock-ins"]
                    }), g.jsxs("span", {
                        className: "flex items-center gap-2",
                        children: [g.jsx(D0, {
                            className: "w-4 h-4 text-secondary"
                        }), "No discount = no charge"]
                    }), g.jsxs("span", {
                        className: "flex items-center gap-2",
                        children: [g.jsx(vf, {
                            className: "w-4 h-4 text-secondary"
                        }), "Optional price-change alerts"]
                    })]
                })]
            })
        })]
    })
}
const Jj = [{
    icon: xf,
    title: "Join as a Preferred Contractor",
    description: "Independent preferred contractors choose to participate together. No exclusivity, no obligations."
}, {
    icon: WT,
    title: "Purchase Through National Accounts",
    description: "Rather than purchasing separately, preferred contractors may purchase through our national corporate accounts. Aggregated volumes enable access to pricing typically available to larger operators."
}, {
    icon: NT,
    title: "Order As Normal",
    description: "Contractors order as normal through Affiliate Warehouse-enabled wholesaler access. Same suppliers, same channels, same traceability."
}, {
    icon: vf,
    title: "Track & Compare Pricing",
    description: "Optional email alerts notify you when prices increase or decrease compared to prior purchases. Compare at any time against your original trade accounts."
}, {
    icon: MT,
    title: "Keep the Savings",
    description: "When verified discounts are achieved, you keep the majority. No discount means no charge — ever."
}];
function eD() {
    return g.jsx("section", {
        id: "how-it-works",
        className: "section-padding section-alt",
        children: g.jsxs("div", {
            className: "container mx-auto",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-16",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "How It Works"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Collective Buying, ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Made Simple"
                    })]
                }), g.jsx("p", {
                    className: "mt-4 text-muted-foreground max-w-2xl mx-auto",
                    children: "Five steps from sign-up to savings — no disruption, no complexity."
                })]
            }), g.jsxs("div", {
                className: "relative max-w-4xl mx-auto",
                children: [g.jsx("div", {
                    className: "hidden md:block absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-secondary/30 to-transparent"
                }), g.jsx("div", {
                    className: "space-y-8",
                    children: Jj.map( (e, t) => g.jsxs(ve.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        whileInView: {
                            opacity: 1,
                            x: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            delay: t * .1
                        },
                        className: "flex gap-6 items-start",
                        children: [g.jsxs("div", {
                            className: "relative flex-shrink-0 w-16 h-16 rounded-xl bg-muted flex items-center justify-center glow-border",
                            children: [g.jsx(e.icon, {
                                className: "w-6 h-6 text-primary"
                            }), g.jsx("span", {
                                className: "absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center",
                                children: t + 1
                            })]
                        }), g.jsxs("div", {
                            children: [g.jsx("h3", {
                                className: "font-heading font-semibold text-lg mb-1",
                                children: e.title
                            }), g.jsx("p", {
                                className: "text-muted-foreground leading-relaxed",
                                children: e.description
                            })]
                        })]
                    }, e.title))
                })]
            })]
        })
    })
}
const tD = [{
    icon: O0,
    title: "Price Monitoring Over Time",
    desc: "System monitors pricing on your repeat purchases over time, giving you full visibility."
}, {
    icon: vf,
    title: "Optional Notifications",
    desc: "Receive optional email alerts for price movements — up or down — on products you buy regularly."
}, {
    icon: DT,
    title: "Quoting Accuracy",
    desc: "Supports quoting accuracy and cost control by flagging changes before you commit."
}, {
    icon: D0,
    title: "Repeat Purchase Visibility",
    desc: "Improves visibility for repeat purchases so you always know where you stand."
}];
function nD() {
    return g.jsx("section", {
        id: "price-tracking",
        className: "section-padding",
        children: g.jsxs("div", {
            className: "container mx-auto",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-14",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-secondary",
                    children: "Price Intelligence"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Stay on Top of Every ", g.jsx("span", {
                        className: "text-gradient-teal",
                        children: "Price Movement"
                    })]
                })]
            }), g.jsx("div", {
                className: "grid md:grid-cols-2 gap-6 max-w-4xl mx-auto",
                children: tD.map( (e, t) => g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .1
                    },
                    className: "p-6 rounded-xl bg-card border border-border/50 hover:border-secondary/30 transition-colors",
                    children: [g.jsx(e.icon, {
                        className: "w-8 h-8 text-secondary mb-4"
                    }), g.jsx("h3", {
                        className: "font-heading font-semibold text-lg mb-2",
                        children: e.title
                    }), g.jsx("p", {
                        className: "text-muted-foreground text-sm leading-relaxed",
                        children: e.desc
                    })]
                }, e.title))
            })]
        })
    })
}
const rD = ["Side-by-side comparison with your existing trade accounts", "Same products, same suppliers, group leverage", "No obligation to use Affiliate Warehouse pricing if it's not better", "Full transparency — you always see both prices"];
function iD() {
    return g.jsx("section", {
        className: "section-padding section-alt",
        children: g.jsx("div", {
            className: "container mx-auto",
            children: g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "max-w-4xl mx-auto",
                children: [g.jsxs("div", {
                    className: "text-center mb-12",
                    children: [g.jsx("span", {
                        className: "text-xs font-medium uppercase tracking-wider text-primary",
                        children: "Pricing Transparency"
                    }), g.jsxs("h2", {
                        className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                        children: ["Compare ", g.jsx("span", {
                            className: "text-gradient",
                            children: "Side-by-Side"
                        })]
                    }), g.jsx("p", {
                        className: "mt-4 text-muted-foreground max-w-xl mx-auto",
                        children: "As a preferred contractor, you can always compare our pricing against your existing trade accounts. Complete transparency, zero pressure."
                    })]
                }), g.jsxs("div", {
                    className: "grid sm:grid-cols-2 gap-6",
                    children: [g.jsxs("div", {
                        className: "p-8 rounded-xl bg-muted/50 border border-border/50 text-center",
                        children: [g.jsx(Ip, {
                            className: "w-10 h-10 text-muted-foreground mx-auto mb-4"
                        }), g.jsx("h3", {
                            className: "font-heading font-semibold text-lg mb-2 text-muted-foreground",
                            children: "Your Current Account"
                        }), g.jsx("p", {
                            className: "text-sm text-muted-foreground",
                            children: "Standard trade pricing from your existing wholesaler relationship"
                        })]
                    }), g.jsxs("div", {
                        className: "p-8 rounded-xl bg-card border border-primary/20 text-center glow-border",
                        children: [g.jsx(Ip, {
                            className: "w-10 h-10 text-primary mx-auto mb-4"
                        }), g.jsx("h3", {
                            className: "font-heading font-semibold text-lg mb-2",
                            children: "Affiliate Warehouse"
                        }), g.jsx("p", {
                            className: "text-sm text-muted-foreground",
                            children: "Corporate-level pricing through collective volume"
                        })]
                    })]
                }), g.jsx("div", {
                    className: "mt-10 space-y-3",
                    children: rD.map(e => g.jsxs("div", {
                        className: "flex items-start gap-3",
                        children: [g.jsx(M0, {
                            className: "w-5 h-5 text-secondary flex-shrink-0 mt-0.5"
                        }), g.jsx("span", {
                            className: "text-muted-foreground",
                            children: e
                        })]
                    }, e))
                })]
            })
        })
    })
}
function oD() {
    return g.jsx("section", {
        id: "fees",
        className: "section-padding",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-4xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-14",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "Aligned Incentives"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["No Discount? ", g.jsx("span", {
                        className: "text-gradient",
                        children: "No Charge."
                    })]
                })]
            }), g.jsxs("div", {
                className: "grid md:grid-cols-3 gap-6",
                children: [g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "p-6 rounded-xl bg-card border border-border/50 text-center",
                    children: [g.jsx("div", {
                        className: "text-4xl font-heading font-bold text-muted-foreground mb-2",
                        children: "$0"
                    }), g.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "No discount achieved = no fee charged. Ever."
                    })]
                }), g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: .1
                    },
                    className: "p-6 rounded-xl bg-card border border-primary/30 text-center glow-border",
                    children: [g.jsx("div", {
                        className: "text-4xl font-heading font-bold text-primary mb-2",
                        children: "1.1%"
                    }), g.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Affiliate Warehouse retains 1.1% of verified discount only"
                    })]
                }), g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: .2
                    },
                    className: "p-6 rounded-xl bg-card border border-secondary/30 text-center",
                    children: [g.jsx("div", {
                        className: "text-4xl font-heading font-bold text-secondary mb-2",
                        children: "You"
                    }), g.jsx("p", {
                        className: "text-sm text-muted-foreground",
                        children: "Keep the remainder of every verified saving"
                    })]
                })]
            }), g.jsx("p", {
                className: "text-center text-sm text-muted-foreground mt-8",
                children: "Fees billed monthly only on verified savings. Transparent, auditable, and fair."
            })]
        })
    })
}
const sD = ["No contracts", "No minimum spend", "No exclusivity", "Stop using at any time"];
function aD() {
    return g.jsx("section", {
        className: "section-padding section-alt",
        children: g.jsx("div", {
            className: "container mx-auto max-w-3xl",
            children: g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "Complete Freedom"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3 mb-10",
                    children: ["Complete Freedom, ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Always."
                    })]
                }), g.jsx("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 gap-4",
                    children: sD.map(e => g.jsxs("div", {
                        className: "p-5 rounded-xl bg-card border border-border/50 flex flex-col items-center gap-3",
                        children: [g.jsx(jT, {
                            className: "w-8 h-8 text-primary"
                        }), g.jsx("span", {
                            className: "font-heading font-medium text-sm",
                            children: e
                        })]
                    }, e))
                })]
            })
        })
    })
}
const lD = [{
    icon: xf,
    text: "Independent preferred contractors choosing to buy together"
}, {
    icon: KT,
    text: "Improved efficiency and visibility across the supply chain"
}, {
    icon: O0,
    text: "Access to pricing tiers via volume and consistency"
}, {
    icon: _T,
    text: "Benefits both contractors and suppliers equally"
}];
function uD() {
    return g.jsx("section", {
        className: "section-padding section-alt",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-4xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-12",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "Collective Buying"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Independent Contractors, ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Shared Strength"
                    })]
                })]
            }), g.jsx("div", {
                className: "grid sm:grid-cols-2 gap-5",
                children: lD.map( (e, t) => g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 15
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .08
                    },
                    className: "flex items-start gap-4 p-5 rounded-xl bg-card border border-border/50",
                    children: [g.jsx(e.icon, {
                        className: "w-6 h-6 text-primary flex-shrink-0 mt-0.5"
                    }), g.jsx("span", {
                        className: "text-muted-foreground leading-relaxed",
                        children: e.text
                    })]
                }, e.text))
            })]
        })
    })
}
const cD = [{
    icon: IT,
    title: "Operates Within Existing Systems",
    desc: "Affiliate Warehouse operates within existing wholesaler systems and terms. No circumventing, no disruption."
}, {
    icon: OT,
    title: "Fully Traceable Purchases",
    desc: "All purchases remain job-coded, fully traceable, and processed through normal wholesaler channels."
}, {
    icon: $T,
    title: "Wholesaler-Set Pricing",
    desc: "Pricing and availability are set solely by wholesalers. No alteration of supplier terms."
}, {
    icon: j0,
    title: "Voluntary & Non-Exclusive",
    desc: "Participation is voluntary and non-exclusive. No reselling or forced discounts."
}];
function dD() {
    return g.jsx("section", {
        className: "section-padding",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-5xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-14",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-secondary",
                    children: "Wholesaler-Safe"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Collaboration & Efficiency — ", g.jsx("span", {
                        className: "text-gradient-teal",
                        children: "Not Disruption"
                    })]
                }), g.jsx("p", {
                    className: "mt-4 text-muted-foreground max-w-2xl mx-auto",
                    children: 'If a wholesaler views this page, it should read as: "This improves efficiency and volume without undermining our systems."'
                })]
            }), g.jsx("div", {
                className: "grid md:grid-cols-2 gap-6",
                children: cD.map( (e, t) => g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .1
                    },
                    className: "p-6 rounded-xl bg-card border border-border/50",
                    children: [g.jsx(e.icon, {
                        className: "w-8 h-8 text-secondary mb-4"
                    }), g.jsx("h3", {
                        className: "font-heading font-semibold text-lg mb-2",
                        children: e.title
                    }), g.jsx("p", {
                        className: "text-muted-foreground text-sm leading-relaxed",
                        children: e.desc
                    })]
                }, e.title))
            })]
        })
    })
}
const fD = [{
    icon: BT,
    text: "Procurement support and price-monitoring service"
}, {
    icon: LT,
    text: "No resale of goods or alteration of wholesaler terms"
}, {
    icon: xf,
    text: "Voluntary participation — transparent comparison encouraged"
}, {
    icon: j0,
    text: "Fully compliant with existing supplier systems"
}];
function hD() {
    return g.jsx("section", {
        className: "section-padding",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-4xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-12",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-secondary",
                    children: "Built on Transparency"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Built by the Trade, ", g.jsx("span", {
                        className: "text-gradient-teal",
                        children: "Scaled the Right Way"
                    })]
                })]
            }), g.jsx("div", {
                className: "space-y-4",
                children: fD.map( (e, t) => g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        x: -15
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .08
                    },
                    className: "flex items-center gap-4 p-5 rounded-xl bg-card border border-border/50",
                    children: [g.jsx(e.icon, {
                        className: "w-6 h-6 text-secondary flex-shrink-0"
                    }), g.jsx("span", {
                        className: "text-muted-foreground",
                        children: e.text
                    })]
                }, e.text))
            }), g.jsxs("div", {
                className: "mt-12 p-6 rounded-xl bg-muted/50 border border-border/50 text-sm text-muted-foreground leading-relaxed space-y-2",
                children: [g.jsx("p", {
                    className: "font-heading font-semibold text-foreground mb-3",
                    children: "Disclaimer"
                }), g.jsxs("ul", {
                    className: "list-disc list-inside space-y-1",
                    children: [g.jsx("li", {
                        children: "Pricing and discounts are set by wholesalers and subject to change."
                    }), g.jsx("li", {
                        children: "No guaranteed savings on all products."
                    }), g.jsx("li", {
                        children: "Larger or high-volume items typically see stronger results."
                    }), g.jsx("li", {
                        children: "Savings vary by product, supplier, and market conditions."
                    }), g.jsx("li", {
                        children: "Fees only apply where verifiable savings occur."
                    }), g.jsx("li", {
                        children: "Non-exclusive and voluntary participation."
                    })]
                })]
            })]
        })
    })
}
var Ll = "Collapsible"
  , [pD,E1] = Ki(Ll)
  , [mD,ah] = pD(Ll)
  , P1 = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, open: r, defaultOpen: i, disabled: o, onOpenChange: s, ...a} = e
      , [l,u] = vl({
        prop: r,
        defaultProp: i ?? !1,
        onChange: s,
        caller: Ll
    });
    return g.jsx(mD, {
        scope: n,
        disabled: o,
        contentId: K0(),
        open: l,
        onOpenToggle: S.useCallback( () => u(c => !c), [u]),
        children: g.jsx(ke.div, {
            "data-state": uh(l),
            "data-disabled": o ? "" : void 0,
            ...a,
            ref: t
        })
    })
}
);
P1.displayName = Ll;
var k1 = "CollapsibleTrigger"
  , A1 = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, ...r} = e
      , i = ah(k1, n);
    return g.jsx(ke.button, {
        type: "button",
        "aria-controls": i.contentId,
        "aria-expanded": i.open || !1,
        "data-state": uh(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        disabled: i.disabled,
        ...r,
        ref: t,
        onClick: we(e.onClick, i.onOpenToggle)
    })
}
);
A1.displayName = k1;
var lh = "CollapsibleContent"
  , N1 = S.forwardRef( (e, t) => {
    const {forceMount: n, ...r} = e
      , i = ah(lh, e.__scopeCollapsible);
    return g.jsx(yl, {
        present: n || i.open,
        children: ({present: o}) => g.jsx(gD, {
            ...r,
            ref: t,
            present: o
        })
    })
}
);
N1.displayName = lh;
var gD = S.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, present: r, children: i, ...o} = e
      , s = ah(lh, n)
      , [a,l] = S.useState(r)
      , u = S.useRef(null)
      , c = ct(t, u)
      , d = S.useRef(0)
      , f = d.current
      , h = S.useRef(0)
      , x = h.current
      , v = s.open || a
      , w = S.useRef(v)
      , m = S.useRef(void 0);
    return S.useEffect( () => {
        const p = requestAnimationFrame( () => w.current = !1);
        return () => cancelAnimationFrame(p)
    }
    , []),
    rn( () => {
        const p = u.current;
        if (p) {
            m.current = m.current || {
                transitionDuration: p.style.transitionDuration,
                animationName: p.style.animationName
            },
            p.style.transitionDuration = "0s",
            p.style.animationName = "none";
            const y = p.getBoundingClientRect();
            d.current = y.height,
            h.current = y.width,
            w.current || (p.style.transitionDuration = m.current.transitionDuration,
            p.style.animationName = m.current.animationName),
            l(r)
        }
    }
    , [s.open, r]),
    g.jsx(ke.div, {
        "data-state": uh(s.open),
        "data-disabled": s.disabled ? "" : void 0,
        id: s.contentId,
        hidden: !v,
        ...o,
        ref: c,
        style: {
            "--radix-collapsible-content-height": f ? `${f}px` : void 0,
            "--radix-collapsible-content-width": x ? `${x}px` : void 0,
            ...e.style
        },
        children: v && i
    })
}
);
function uh(e) {
    return e ? "open" : "closed"
}
var yD = P1
  , vD = A1
  , xD = N1
  , wD = S.createContext(void 0);
function SD(e) {
    const t = S.useContext(wD);
    return e || t || "ltr"
}
var Wt = "Accordion"
  , bD = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"]
  , [ch,CD,TD] = n0(Wt)
  , [Il,eO] = Ki(Wt, [TD, E1])
  , dh = E1()
  , R1 = R.forwardRef( (e, t) => {
    const {type: n, ...r} = e
      , i = r
      , o = r;
    return g.jsx(ch.Provider, {
        scope: e.__scopeAccordion,
        children: n === "multiple" ? g.jsx(AD, {
            ...o,
            ref: t
        }) : g.jsx(kD, {
            ...i,
            ref: t
        })
    })
}
);
R1.displayName = Wt;
var [M1,ED] = Il(Wt)
  , [j1,PD] = Il(Wt, {
    collapsible: !1
})
  , kD = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: i= () => {}
    , collapsible: o=!1, ...s} = e
      , [a,l] = vl({
        prop: n,
        defaultProp: r ?? "",
        onChange: i,
        caller: Wt
    });
    return g.jsx(M1, {
        scope: e.__scopeAccordion,
        value: R.useMemo( () => a ? [a] : [], [a]),
        onItemOpen: l,
        onItemClose: R.useCallback( () => o && l(""), [o, l]),
        children: g.jsx(j1, {
            scope: e.__scopeAccordion,
            collapsible: o,
            children: g.jsx(D1, {
                ...s,
                ref: t
            })
        })
    })
}
)
  , AD = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: i= () => {}
    , ...o} = e
      , [s,a] = vl({
        prop: n,
        defaultProp: r ?? [],
        onChange: i,
        caller: Wt
    })
      , l = R.useCallback(c => a( (d=[]) => [...d, c]), [a])
      , u = R.useCallback(c => a( (d=[]) => d.filter(f => f !== c)), [a]);
    return g.jsx(M1, {
        scope: e.__scopeAccordion,
        value: s,
        onItemOpen: l,
        onItemClose: u,
        children: g.jsx(j1, {
            scope: e.__scopeAccordion,
            collapsible: !0,
            children: g.jsx(D1, {
                ...o,
                ref: t
            })
        })
    })
}
)
  , [ND,_l] = Il(Wt)
  , D1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, disabled: r, dir: i, orientation: o="vertical", ...s} = e
      , a = R.useRef(null)
      , l = ct(a, t)
      , u = CD(n)
      , d = SD(i) === "ltr"
      , f = we(e.onKeyDown, h => {
        var P;
        if (!bD.includes(h.key))
            return;
        const x = h.target
          , v = u().filter(M => {
            var j;
            return !((j = M.ref.current) != null && j.disabled)
        }
        )
          , w = v.findIndex(M => M.ref.current === x)
          , m = v.length;
        if (w === -1)
            return;
        h.preventDefault();
        let p = w;
        const y = 0
          , b = m - 1
          , C = () => {
            p = w + 1,
            p > b && (p = y)
        }
          , T = () => {
            p = w - 1,
            p < y && (p = b)
        }
        ;
        switch (h.key) {
        case "Home":
            p = y;
            break;
        case "End":
            p = b;
            break;
        case "ArrowRight":
            o === "horizontal" && (d ? C() : T());
            break;
        case "ArrowDown":
            o === "vertical" && C();
            break;
        case "ArrowLeft":
            o === "horizontal" && (d ? T() : C());
            break;
        case "ArrowUp":
            o === "vertical" && T();
            break
        }
        const E = p % m;
        (P = v[E].ref.current) == null || P.focus()
    }
    );
    return g.jsx(ND, {
        scope: n,
        disabled: r,
        direction: i,
        orientation: o,
        children: g.jsx(ch.Slot, {
            scope: n,
            children: g.jsx(ke.div, {
                ...s,
                "data-orientation": o,
                ref: l,
                onKeyDown: r ? void 0 : f
            })
        })
    })
}
)
  , el = "AccordionItem"
  , [RD,fh] = Il(el)
  , O1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, value: r, ...i} = e
      , o = _l(el, n)
      , s = ED(el, n)
      , a = dh(n)
      , l = K0()
      , u = r && s.value.includes(r) || !1
      , c = o.disabled || e.disabled;
    return g.jsx(RD, {
        scope: n,
        open: u,
        disabled: c,
        triggerId: l,
        children: g.jsx(yD, {
            "data-orientation": o.orientation,
            "data-state": z1(u),
            ...a,
            ...i,
            ref: t,
            disabled: c,
            open: u,
            onOpenChange: d => {
                d ? s.onItemOpen(r) : s.onItemClose(r)
            }
        })
    })
}
);
O1.displayName = el;
var L1 = "AccordionHeader"
  , I1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , i = _l(Wt, n)
      , o = fh(L1, n);
    return g.jsx(ke.h3, {
        "data-orientation": i.orientation,
        "data-state": z1(o.open),
        "data-disabled": o.disabled ? "" : void 0,
        ...r,
        ref: t
    })
}
);
I1.displayName = L1;
var yd = "AccordionTrigger"
  , _1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , i = _l(Wt, n)
      , o = fh(yd, n)
      , s = PD(yd, n)
      , a = dh(n);
    return g.jsx(ch.ItemSlot, {
        scope: n,
        children: g.jsx(vD, {
            "aria-disabled": o.open && !s.collapsible || void 0,
            "data-orientation": i.orientation,
            id: o.triggerId,
            ...a,
            ...r,
            ref: t
        })
    })
}
);
_1.displayName = yd;
var V1 = "AccordionContent"
  , F1 = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , i = _l(Wt, n)
      , o = fh(V1, n)
      , s = dh(n);
    return g.jsx(xD, {
        role: "region",
        "aria-labelledby": o.triggerId,
        "data-orientation": i.orientation,
        ...s,
        ...r,
        ref: t,
        style: {
            "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
            "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
            ...e.style
        }
    })
}
);
F1.displayName = V1;
function z1(e) {
    return e ? "open" : "closed"
}
var MD = R1
  , jD = O1
  , DD = I1
  , B1 = _1
  , $1 = F1;
const OD = MD
  , U1 = S.forwardRef( ({className: e, ...t}, n) => g.jsx(jD, {
    ref: n,
    className: ht("border-b", e),
    ...t
}));
U1.displayName = "AccordionItem";
const W1 = S.forwardRef( ({className: e, children: t, ...n}, r) => g.jsx(DD, {
    className: "flex",
    children: g.jsxs(B1, {
        ref: r,
        className: ht("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", e),
        ...n,
        children: [t, g.jsx(RT, {
            className: "h-4 w-4 shrink-0 transition-transform duration-200"
        })]
    })
}));
W1.displayName = B1.displayName;
const H1 = S.forwardRef( ({className: e, children: t, ...n}, r) => g.jsx($1, {
    ref: r,
    className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...n,
    children: g.jsx("div", {
        className: ht("pb-4 pt-0", e),
        children: t
    })
}));
H1.displayName = $1.displayName;
const LD = [{
    q: "What wholesaler accounts do I get access to?",
    a: "TradeZone, Ideal Electrical, and Voltex. We continue to expand partnerships with aligned wholesalers."
}, {
    q: "How does Affiliate Warehouse make money?",
    a: "We retain 1.1% of the verified discount only. If there is no discount, there is no charge."
}, {
    q: "Am I locked in?",
    a: "No. There are no contracts, no minimum spend, and no exclusivity. You can stop using the service at any time."
}, {
    q: "How do I know pricing is improving?",
    a: "You can compare our pricing against your original trade accounts at any time. Full transparency is built in."
}, {
    q: "Is this compliant with supplier systems?",
    a: "Yes — all purchases use the same backend access and traceability. We operate within existing wholesaler systems and terms."
}, {
    q: "What if it stops being useful?",
    a: "Stop using it at any time. No penalties, no exit fees, no hassle."
}, {
    q: "How are better prices achieved?",
    a: "Aggregated purchasing volume across our independent preferred contractors nationally. By narrowing where we buy as a whole, we collaboratively achieve better pricing structures."
}];
function ID() {
    return g.jsx("section", {
        id: "faq",
        className: "section-padding section-alt",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-3xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-12",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "Support"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Frequently Asked ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Questions"
                    })]
                })]
            }), g.jsx(OD, {
                type: "single",
                collapsible: !0,
                className: "space-y-3",
                children: LD.map( (e, t) => g.jsxs(U1, {
                    value: `item-${t}`,
                    className: "bg-card border border-border/50 rounded-xl px-6 overflow-hidden",
                    children: [g.jsx(W1, {
                        className: "font-heading font-medium text-left hover:no-underline py-5",
                        children: e.q
                    }), g.jsx(H1, {
                        className: "text-muted-foreground pb-5 leading-relaxed",
                        children: e.a
                    })]
                }, t))
            })]
        })
    })
}
const _D = [{
    name: "James T.",
    business: "JT Electrical Services",
    rating: 5,
    text: "Finally a buying group that doesn't lock you in. The pricing comparison alone has saved us thousands on repeat orders."
}, {
    name: "Sarah M.",
    business: "CoolAir HVAC Solutions",
    rating: 5,
    text: "Transparent, easy to use, and the price alerts are brilliant for quoting accuracy. Highly recommended for any trade business."
}, {
    name: "David K.",
    business: "SunPower Solar Installations",
    rating: 4,
    text: "Great concept executed well. Being able to compare against my own accounts gives me total confidence in the savings."
}];
function VD() {
    return g.jsx("section", {
        className: "section-padding",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-5xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-12",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-secondary",
                    children: "Social Proof"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Trusted by Trade ", g.jsx("span", {
                        className: "text-gradient-teal",
                        children: "Businesses"
                    })]
                })]
            }), g.jsx("div", {
                className: "grid md:grid-cols-3 gap-6",
                children: _D.map( (e, t) => g.jsxs(ve.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    transition: {
                        delay: t * .1
                    },
                    className: "p-6 rounded-xl bg-card border border-border/50",
                    children: [g.jsx("div", {
                        className: "flex gap-1 mb-4",
                        children: Array.from({
                            length: 5
                        }).map( (n, r) => g.jsx(HT, {
                            className: `w-4 h-4 ${r < e.rating ? "text-primary fill-primary" : "text-muted-foreground"}`
                        }, r))
                    }), g.jsxs("p", {
                        className: "text-muted-foreground text-sm leading-relaxed mb-4",
                        children: ['"', e.text, '"']
                    }), g.jsxs("div", {
                        children: [g.jsx("p", {
                            className: "font-heading font-semibold text-sm",
                            children: e.name
                        }), g.jsx("p", {
                            className: "text-xs text-muted-foreground",
                            children: e.business
                        })]
                    })]
                }, e.name))
            })]
        })
    })
}
const rt = S.forwardRef( ({className: e, type: t, ...n}, r) => g.jsx("input", {
    type: t,
    className: ht("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
    ref: r,
    ...n
}));
rt.displayName = "Input";
const K1 = S.forwardRef( ({className: e, ...t}, n) => g.jsx("textarea", {
    className: ht("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
    ref: n,
    ...t
}));
K1.displayName = "Textarea";
const FD = [{
    id: "contractor",
    label: "Preferred Contractor",
    icon: AT
}, {
    id: "info",
    label: "Request Info",
    icon: VT
}, {
    id: "wholesaler",
    label: "Wholesaler EOI",
    icon: zT
}];
function zD() {
    const [e,t] = S.useState("contractor")
      , [n,r] = S.useState(null)
      , i = s => {
        s.preventDefault(),
        r(e)
    }
      , o = {
        contractor: "Thanks — your details have been received. We'll review your application and call you at your scheduled time to walk through the Affiliate Warehouse onboarding process and answer any questions.",
        info: "Thanks for booking in. We'll review your details and give you a call at your selected time to walk you through how Affiliate Warehouse works and answer any questions.",
        wholesaler: "Thanks — we've received your details. We'll review the information provided and call you at your scheduled time to discuss the Affiliate Warehouse model and next steps."
    };
    return g.jsx("section", {
        id: "forms",
        className: "section-padding section-alt",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-2xl",
            children: [g.jsxs(ve.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0
                },
                className: "text-center mb-10",
                children: [g.jsx("span", {
                    className: "text-xs font-medium uppercase tracking-wider text-primary",
                    children: "Get Started"
                }), g.jsxs("h2", {
                    className: "text-3xl sm:text-4xl font-heading font-bold mt-3",
                    children: ["Choose Your ", g.jsx("span", {
                        className: "text-gradient",
                        children: "Next Step"
                    })]
                })]
            }), g.jsx("div", {
                className: "flex flex-wrap gap-2 justify-center mb-8",
                children: FD.map(s => g.jsxs("button", {
                    onClick: () => {
                        t(s.id),
                        r(null)
                    }
                    ,
                    className: `flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${e === s.id ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground hover:text-foreground"}`,
                    children: [g.jsx(s.icon, {
                        className: "w-4 h-4"
                    }), s.label]
                }, s.id))
            }), g.jsx(ve.div, {
                initial: {
                    opacity: 0,
                    y: 10
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                className: "p-8 rounded-2xl bg-card border border-border/50 glow-border",
                children: n === e ? g.jsxs("div", {
                    className: "text-center py-8",
                    children: [g.jsx(M0, {
                        className: "w-12 h-12 text-secondary mx-auto mb-4"
                    }), g.jsx("p", {
                        className: "text-foreground leading-relaxed",
                        children: o[e]
                    })]
                }) : g.jsxs("form", {
                    onSubmit: i,
                    className: "space-y-4",
                    children: [e === "contractor" && g.jsxs(g.Fragment, {
                        children: [g.jsx(Fu, {
                            title: "Apply to Become a Preferred Contractor",
                            micro: "No discount, no charge. Compare pricing with your existing accounts anytime."
                        }), g.jsx(rt, {
                            placeholder: "Business Name",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Contact Name",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Mobile",
                            type: "tel",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Email",
                            type: "email",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rr, {
                            variant: "hero",
                            size: "lg",
                            className: "w-full",
                            type: "submit",
                            children: "Submit Application"
                        })]
                    }), e === "info" && g.jsxs(g.Fragment, {
                        children: [g.jsx(Fu, {
                            title: "Request More Information",
                            micro: "No discount, no charge. You're free to compare pricing against your current suppliers."
                        }), g.jsx(rt, {
                            placeholder: "Name",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Business",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Phone",
                            type: "tel",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Email",
                            type: "email",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rr, {
                            variant: "teal",
                            size: "lg",
                            className: "w-full",
                            type: "submit",
                            children: "Request Call-Back"
                        })]
                    }), e === "wholesaler" && g.jsxs(g.Fragment, {
                        children: [g.jsx(Fu, {
                            title: "Wholesaler Expression of Interest",
                            micro: "Open a compliant, relationship-led dialogue with Affiliate Warehouse."
                        }), g.jsx(rt, {
                            placeholder: "Company Name",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Contact Name",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Email",
                            type: "email",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(rt, {
                            placeholder: "Phone",
                            type: "tel",
                            required: !0,
                            className: "bg-muted border-border"
                        }), g.jsx(K1, {
                            placeholder: "Optional message...",
                            className: "bg-muted border-border min-h-[80px]"
                        }), g.jsx(rr, {
                            variant: "hero-outline",
                            size: "lg",
                            className: "w-full",
                            type: "submit",
                            children: "Submit Expression of Interest"
                        })]
                    }), g.jsx("p", {
                        className: "text-xs text-muted-foreground text-center pt-2",
                        children: "Calendly scheduling will be integrated for call booking."
                    })]
                })
            }, e)]
        })
    })
}
function Fu({title: e, micro: t}) {
    return g.jsxs("div", {
        className: "mb-4",
        children: [g.jsx("h3", {
            className: "font-heading font-semibold text-xl mb-2",
            children: e
        }), g.jsx("p", {
            className: "text-sm text-muted-foreground",
            children: t
        })]
    })
}
function BD() {
    return g.jsx("footer", {
        className: "py-12 px-4 border-t border-border/50",
        children: g.jsxs("div", {
            className: "container mx-auto max-w-5xl",
            children: [g.jsxs("div", {
                className: "flex flex-col md:flex-row items-center justify-between gap-6",
                children: [g.jsxs("div", {
                    children: [g.jsxs("span", {
                        className: "font-heading text-lg font-bold",
                        children: ["Affiliate", g.jsx("span", {
                            className: "text-gradient",
                            children: " Warehouse"
                        })]
                    }), g.jsx("p", {
                        className: "text-sm text-muted-foreground mt-1",
                        children: "Trade procurement support & price monitoring for Australian contractors."
                    })]
                }), g.jsxs("div", {
                    className: "flex gap-6 text-sm text-muted-foreground",
                    children: [g.jsx("a", {
                        href: "#how-it-works",
                        className: "hover:text-foreground transition-colors",
                        children: "How It Works"
                    }), g.jsx("a", {
                        href: "#fees",
                        className: "hover:text-foreground transition-colors",
                        children: "Pricing"
                    }), g.jsx("a", {
                        href: "#faq",
                        className: "hover:text-foreground transition-colors",
                        children: "FAQ"
                    }), g.jsx("a", {
                        href: "#forms",
                        className: "hover:text-foreground transition-colors",
                        children: "Apply"
                    })]
                })]
            }), g.jsxs("div", {
                className: "mt-8 pt-6 border-t border-border/30 text-xs text-muted-foreground text-center",
                children: ["© ", new Date().getFullYear(), " Affiliate Warehouse. All rights reserved. Pricing and discounts are set by wholesalers and subject to change."]
            })]
        })
    })
}
const $D = () => g.jsxs("div", {
    className: "min-h-screen bg-background",
    children: [g.jsx(sA, {}), g.jsx(Zj, {}), g.jsx(eD, {}), g.jsx(nD, {}), g.jsx(iD, {}), g.jsx(uD, {}), g.jsx(oD, {}), g.jsx(aD, {}), g.jsx(dD, {}), g.jsx(hD, {}), g.jsx(VD, {}), g.jsx(ID, {}), g.jsx(zD, {}), g.jsx(BD, {})]
})
  , UD = () => {
    const e = Vx();
    return S.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    g.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: g.jsxs("div", {
            className: "text-center",
            children: [g.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), g.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), g.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , WD = new y2
  , HD = () => g.jsx(x2, {
    client: WD,
    children: g.jsxs(Gk, {
        children: [g.jsx(AE, {}), g.jsx(sP, {}), g.jsx(iA, {
            children: g.jsxs(tA, {
                children: [g.jsx(Kc, {
                    path: "/",
                    element: g.jsx($D, {})
                }), g.jsx(Kc, {
                    path: "*",
                    element: g.jsx(UD, {})
                })]
            })
        })]
    })
});
Jv(document.getElementById("root")).render(g.jsx(HD, {}));
