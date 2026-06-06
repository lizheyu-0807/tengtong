function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var jsxRuntime = { exports: {} };
var reactJsxRuntime_production_min = {};
var react = { exports: {} };
var react_production_min = {};
var hasRequiredReact_production_min;
function requireReact_production_min() {
  if (hasRequiredReact_production_min) return react_production_min;
  hasRequiredReact_production_min = 1;
  var l = /* @__PURE__ */ Symbol.for("react.element"), n = /* @__PURE__ */ Symbol.for("react.portal"), p = /* @__PURE__ */ Symbol.for("react.fragment"), q = /* @__PURE__ */ Symbol.for("react.strict_mode"), r = /* @__PURE__ */ Symbol.for("react.profiler"), t = /* @__PURE__ */ Symbol.for("react.provider"), u = /* @__PURE__ */ Symbol.for("react.context"), v = /* @__PURE__ */ Symbol.for("react.forward_ref"), w = /* @__PURE__ */ Symbol.for("react.suspense"), x = /* @__PURE__ */ Symbol.for("react.memo"), y = /* @__PURE__ */ Symbol.for("react.lazy"), z = Symbol.iterator;
  function A(a) {
    if (null === a || "object" !== typeof a) return null;
    a = z && a[z] || a["@@iterator"];
    return "function" === typeof a ? a : null;
  }
  var B = { isMounted: function() {
    return false;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, C = Object.assign, D = {};
  function E(a, b, e) {
    this.props = a;
    this.context = b;
    this.refs = D;
    this.updater = e || B;
  }
  E.prototype.isReactComponent = {};
  E.prototype.setState = function(a, b) {
    if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, a, b, "setState");
  };
  E.prototype.forceUpdate = function(a) {
    this.updater.enqueueForceUpdate(this, a, "forceUpdate");
  };
  function F() {
  }
  F.prototype = E.prototype;
  function G(a, b, e) {
    this.props = a;
    this.context = b;
    this.refs = D;
    this.updater = e || B;
  }
  var H = G.prototype = new F();
  H.constructor = G;
  C(H, E.prototype);
  H.isPureReactComponent = true;
  var I = Array.isArray, J = Object.prototype.hasOwnProperty, K = { current: null }, L = { key: true, ref: true, __self: true, __source: true };
  function M(a, b, e) {
    var d, c = {}, k = null, h = null;
    if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
    var g = arguments.length - 2;
    if (1 === g) c.children = e;
    else if (1 < g) {
      for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
      c.children = f;
    }
    if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
    return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
  }
  function N(a, b) {
    return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
  }
  function O(a) {
    return "object" === typeof a && null !== a && a.$$typeof === l;
  }
  function escape(a) {
    var b = { "=": "=0", ":": "=2" };
    return "$" + a.replace(/[=:]/g, function(a2) {
      return b[a2];
    });
  }
  var P = /\/+/g;
  function Q(a, b) {
    return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
  }
  function R(a, b, e, d, c) {
    var k = typeof a;
    if ("undefined" === k || "boolean" === k) a = null;
    var h = false;
    if (null === a) h = true;
    else switch (k) {
      case "string":
      case "number":
        h = true;
        break;
      case "object":
        switch (a.$$typeof) {
          case l:
          case n:
            h = true;
        }
    }
    if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
      return a2;
    })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
    h = 0;
    d = "" === d ? "." : d + ":";
    if (I(a)) for (var g = 0; g < a.length; g++) {
      k = a[g];
      var f = d + Q(k, g);
      h += R(k, b, e, f, c);
    }
    else if (f = A(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
    else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
    return h;
  }
  function S(a, b, e) {
    if (null == a) return a;
    var d = [], c = 0;
    R(a, d, "", "", function(a2) {
      return b.call(e, a2, c++);
    });
    return d;
  }
  function T(a) {
    if (-1 === a._status) {
      var b = a._result;
      b = b();
      b.then(function(b2) {
        if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
      }, function(b2) {
        if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
      });
      -1 === a._status && (a._status = 0, a._result = b);
    }
    if (1 === a._status) return a._result.default;
    throw a._result;
  }
  var U = { current: null }, V = { transition: null }, W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
  function X2() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  react_production_min.Children = { map: S, forEach: function(a, b, e) {
    S(a, function() {
      b.apply(this, arguments);
    }, e);
  }, count: function(a) {
    var b = 0;
    S(a, function() {
      b++;
    });
    return b;
  }, toArray: function(a) {
    return S(a, function(a2) {
      return a2;
    }) || [];
  }, only: function(a) {
    if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
    return a;
  } };
  react_production_min.Component = E;
  react_production_min.Fragment = p;
  react_production_min.Profiler = r;
  react_production_min.PureComponent = G;
  react_production_min.StrictMode = q;
  react_production_min.Suspense = w;
  react_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
  react_production_min.act = X2;
  react_production_min.cloneElement = function(a, b, e) {
    if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
    var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
    if (null != b) {
      void 0 !== b.ref && (k = b.ref, h = K.current);
      void 0 !== b.key && (c = "" + b.key);
      if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
      for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
    }
    var f = arguments.length - 2;
    if (1 === f) d.children = e;
    else if (1 < f) {
      g = Array(f);
      for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
      d.children = g;
    }
    return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
  };
  react_production_min.createContext = function(a) {
    a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
    a.Provider = { $$typeof: t, _context: a };
    return a.Consumer = a;
  };
  react_production_min.createElement = M;
  react_production_min.createFactory = function(a) {
    var b = M.bind(null, a);
    b.type = a;
    return b;
  };
  react_production_min.createRef = function() {
    return { current: null };
  };
  react_production_min.forwardRef = function(a) {
    return { $$typeof: v, render: a };
  };
  react_production_min.isValidElement = O;
  react_production_min.lazy = function(a) {
    return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
  };
  react_production_min.memo = function(a, b) {
    return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
  };
  react_production_min.startTransition = function(a) {
    var b = V.transition;
    V.transition = {};
    try {
      a();
    } finally {
      V.transition = b;
    }
  };
  react_production_min.unstable_act = X2;
  react_production_min.useCallback = function(a, b) {
    return U.current.useCallback(a, b);
  };
  react_production_min.useContext = function(a) {
    return U.current.useContext(a);
  };
  react_production_min.useDebugValue = function() {
  };
  react_production_min.useDeferredValue = function(a) {
    return U.current.useDeferredValue(a);
  };
  react_production_min.useEffect = function(a, b) {
    return U.current.useEffect(a, b);
  };
  react_production_min.useId = function() {
    return U.current.useId();
  };
  react_production_min.useImperativeHandle = function(a, b, e) {
    return U.current.useImperativeHandle(a, b, e);
  };
  react_production_min.useInsertionEffect = function(a, b) {
    return U.current.useInsertionEffect(a, b);
  };
  react_production_min.useLayoutEffect = function(a, b) {
    return U.current.useLayoutEffect(a, b);
  };
  react_production_min.useMemo = function(a, b) {
    return U.current.useMemo(a, b);
  };
  react_production_min.useReducer = function(a, b, e) {
    return U.current.useReducer(a, b, e);
  };
  react_production_min.useRef = function(a) {
    return U.current.useRef(a);
  };
  react_production_min.useState = function(a) {
    return U.current.useState(a);
  };
  react_production_min.useSyncExternalStore = function(a, b, e) {
    return U.current.useSyncExternalStore(a, b, e);
  };
  react_production_min.useTransition = function() {
    return U.current.useTransition();
  };
  react_production_min.version = "18.3.1";
  return react_production_min;
}
var hasRequiredReact;
function requireReact() {
  if (hasRequiredReact) return react.exports;
  hasRequiredReact = 1;
  {
    react.exports = requireReact_production_min();
  }
  return react.exports;
}
var hasRequiredReactJsxRuntime_production_min;
function requireReactJsxRuntime_production_min() {
  if (hasRequiredReactJsxRuntime_production_min) return reactJsxRuntime_production_min;
  hasRequiredReactJsxRuntime_production_min = 1;
  var f = requireReact(), k = /* @__PURE__ */ Symbol.for("react.element"), l = /* @__PURE__ */ Symbol.for("react.fragment"), m = Object.prototype.hasOwnProperty, n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, p = { key: true, ref: true, __self: true, __source: true };
  function q(c, a, g) {
    var b, d = {}, e = null, h = null;
    void 0 !== g && (e = "" + g);
    void 0 !== a.key && (e = "" + a.key);
    void 0 !== a.ref && (h = a.ref);
    for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
    if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
    return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
  }
  reactJsxRuntime_production_min.Fragment = l;
  reactJsxRuntime_production_min.jsx = q;
  reactJsxRuntime_production_min.jsxs = q;
  return reactJsxRuntime_production_min;
}
var hasRequiredJsxRuntime;
function requireJsxRuntime() {
  if (hasRequiredJsxRuntime) return jsxRuntime.exports;
  hasRequiredJsxRuntime = 1;
  {
    jsxRuntime.exports = requireReactJsxRuntime_production_min();
  }
  return jsxRuntime.exports;
}
var jsxRuntimeExports = requireJsxRuntime();
var reactExports = requireReact();
const React = /* @__PURE__ */ getDefaultExportFromCjs(reactExports);
var client = {};
var reactDom = { exports: {} };
var reactDom_production_min = {};
var scheduler = { exports: {} };
var scheduler_production_min = {};
var hasRequiredScheduler_production_min;
function requireScheduler_production_min() {
  if (hasRequiredScheduler_production_min) return scheduler_production_min;
  hasRequiredScheduler_production_min = 1;
  (function(exports) {
    function f(a, b) {
      var c = a.length;
      a.push(b);
      a: for (; 0 < c; ) {
        var d = c - 1 >>> 1, e = a[d];
        if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
        else break a;
      }
    }
    function h(a) {
      return 0 === a.length ? null : a[0];
    }
    function k(a) {
      if (0 === a.length) return null;
      var b = a[0], c = a.pop();
      if (c !== b) {
        a[0] = c;
        a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
          var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
          if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
          else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
          else break a;
        }
      }
      return b;
    }
    function g(a, b) {
      var c = a.sortIndex - b.sortIndex;
      return 0 !== c ? c : a.id - b.id;
    }
    if ("object" === typeof performance && "function" === typeof performance.now) {
      var l = performance;
      exports.unstable_now = function() {
        return l.now();
      };
    } else {
      var p = Date, q = p.now();
      exports.unstable_now = function() {
        return p.now() - q;
      };
    }
    var r = [], t = [], u = 1, v = null, y = 3, z = false, A = false, B = false, D = "function" === typeof setTimeout ? setTimeout : null, E = "function" === typeof clearTimeout ? clearTimeout : null, F = "undefined" !== typeof setImmediate ? setImmediate : null;
    "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function G(a) {
      for (var b = h(t); null !== b; ) {
        if (null === b.callback) k(t);
        else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
        else break;
        b = h(t);
      }
    }
    function H(a) {
      B = false;
      G(a);
      if (!A) if (null !== h(r)) A = true, I(J);
      else {
        var b = h(t);
        null !== b && K(H, b.startTime - a);
      }
    }
    function J(a, b) {
      A = false;
      B && (B = false, E(L), L = -1);
      z = true;
      var c = y;
      try {
        G(b);
        for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
          var d = v.callback;
          if ("function" === typeof d) {
            v.callback = null;
            y = v.priorityLevel;
            var e = d(v.expirationTime <= b);
            b = exports.unstable_now();
            "function" === typeof e ? v.callback = e : v === h(r) && k(r);
            G(b);
          } else k(r);
          v = h(r);
        }
        if (null !== v) var w = true;
        else {
          var m = h(t);
          null !== m && K(H, m.startTime - b);
          w = false;
        }
        return w;
      } finally {
        v = null, y = c, z = false;
      }
    }
    var N = false, O = null, L = -1, P = 5, Q = -1;
    function M() {
      return exports.unstable_now() - Q < P ? false : true;
    }
    function R() {
      if (null !== O) {
        var a = exports.unstable_now();
        Q = a;
        var b = true;
        try {
          b = O(true, a);
        } finally {
          b ? S() : (N = false, O = null);
        }
      } else N = false;
    }
    var S;
    if ("function" === typeof F) S = function() {
      F(R);
    };
    else if ("undefined" !== typeof MessageChannel) {
      var T = new MessageChannel(), U = T.port2;
      T.port1.onmessage = R;
      S = function() {
        U.postMessage(null);
      };
    } else S = function() {
      D(R, 0);
    };
    function I(a) {
      O = a;
      N || (N = true, S());
    }
    function K(a, b) {
      L = D(function() {
        a(exports.unstable_now());
      }, b);
    }
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(a) {
      a.callback = null;
    };
    exports.unstable_continueExecution = function() {
      A || z || (A = true, I(J));
    };
    exports.unstable_forceFrameRate = function(a) {
      0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
      return y;
    };
    exports.unstable_getFirstCallbackNode = function() {
      return h(r);
    };
    exports.unstable_next = function(a) {
      switch (y) {
        case 1:
        case 2:
        case 3:
          var b = 3;
          break;
        default:
          b = y;
      }
      var c = y;
      y = b;
      try {
        return a();
      } finally {
        y = c;
      }
    };
    exports.unstable_pauseExecution = function() {
    };
    exports.unstable_requestPaint = function() {
    };
    exports.unstable_runWithPriority = function(a, b) {
      switch (a) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          a = 3;
      }
      var c = y;
      y = a;
      try {
        return b();
      } finally {
        y = c;
      }
    };
    exports.unstable_scheduleCallback = function(a, b, c) {
      var d = exports.unstable_now();
      "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
      switch (a) {
        case 1:
          var e = -1;
          break;
        case 2:
          e = 250;
          break;
        case 5:
          e = 1073741823;
          break;
        case 4:
          e = 1e4;
          break;
        default:
          e = 5e3;
      }
      e = c + e;
      a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
      c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A || z || (A = true, I(J)));
      return a;
    };
    exports.unstable_shouldYield = M;
    exports.unstable_wrapCallback = function(a) {
      var b = y;
      return function() {
        var c = y;
        y = b;
        try {
          return a.apply(this, arguments);
        } finally {
          y = c;
        }
      };
    };
  })(scheduler_production_min);
  return scheduler_production_min;
}
var hasRequiredScheduler;
function requireScheduler() {
  if (hasRequiredScheduler) return scheduler.exports;
  hasRequiredScheduler = 1;
  {
    scheduler.exports = requireScheduler_production_min();
  }
  return scheduler.exports;
}
var hasRequiredReactDom_production_min;
function requireReactDom_production_min() {
  if (hasRequiredReactDom_production_min) return reactDom_production_min;
  hasRequiredReactDom_production_min = 1;
  var aa = requireReact(), ca = requireScheduler();
  function p(a) {
    for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
    return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var da = /* @__PURE__ */ new Set(), ea = {};
  function fa(a, b) {
    ha(a, b);
    ha(a + "Capture", b);
  }
  function ha(a, b) {
    ea[a] = b;
    for (a = 0; a < b.length; a++) da.add(b[a]);
  }
  var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement), ja = Object.prototype.hasOwnProperty, ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, la = {}, ma = {};
  function oa(a) {
    if (ja.call(ma, a)) return true;
    if (ja.call(la, a)) return false;
    if (ka.test(a)) return ma[a] = true;
    la[a] = true;
    return false;
  }
  function pa(a, b, c, d) {
    if (null !== c && 0 === c.type) return false;
    switch (typeof b) {
      case "function":
      case "symbol":
        return true;
      case "boolean":
        if (d) return false;
        if (null !== c) return !c.acceptsBooleans;
        a = a.toLowerCase().slice(0, 5);
        return "data-" !== a && "aria-" !== a;
      default:
        return false;
    }
  }
  function qa(a, b, c, d) {
    if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
    if (d) return false;
    if (null !== c) switch (c.type) {
      case 3:
        return !b;
      case 4:
        return false === b;
      case 5:
        return isNaN(b);
      case 6:
        return isNaN(b) || 1 > b;
    }
    return false;
  }
  function v(a, b, c, d, e, f, g) {
    this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
    this.attributeName = d;
    this.attributeNamespace = e;
    this.mustUseProperty = c;
    this.propertyName = a;
    this.type = b;
    this.sanitizeURL = f;
    this.removeEmptyString = g;
  }
  var z = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
    z[a] = new v(a, 0, false, a, null, false, false);
  });
  [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
    var b = a[0];
    z[b] = new v(b, 1, false, a[1], null, false, false);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
    z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
  });
  ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
    z[a] = new v(a, 2, false, a, null, false, false);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
    z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
  });
  ["checked", "multiple", "muted", "selected"].forEach(function(a) {
    z[a] = new v(a, 3, true, a, null, false, false);
  });
  ["capture", "download"].forEach(function(a) {
    z[a] = new v(a, 4, false, a, null, false, false);
  });
  ["cols", "rows", "size", "span"].forEach(function(a) {
    z[a] = new v(a, 6, false, a, null, false, false);
  });
  ["rowSpan", "start"].forEach(function(a) {
    z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
  });
  var ra = /[\-:]([a-z])/g;
  function sa(a) {
    return a[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
    var b = a.replace(
      ra,
      sa
    );
    z[b] = new v(b, 1, false, a, null, false, false);
  });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
    var b = a.replace(ra, sa);
    z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
  });
  ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
    var b = a.replace(ra, sa);
    z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
  });
  ["tabIndex", "crossOrigin"].forEach(function(a) {
    z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
  });
  z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
  ["src", "href", "action", "formAction"].forEach(function(a) {
    z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
  });
  function ta(a, b, c, d) {
    var e = z.hasOwnProperty(b) ? z[b] : null;
    if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
  }
  var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, va = /* @__PURE__ */ Symbol.for("react.element"), wa = /* @__PURE__ */ Symbol.for("react.portal"), ya = /* @__PURE__ */ Symbol.for("react.fragment"), za = /* @__PURE__ */ Symbol.for("react.strict_mode"), Aa = /* @__PURE__ */ Symbol.for("react.profiler"), Ba = /* @__PURE__ */ Symbol.for("react.provider"), Ca = /* @__PURE__ */ Symbol.for("react.context"), Da = /* @__PURE__ */ Symbol.for("react.forward_ref"), Ea = /* @__PURE__ */ Symbol.for("react.suspense"), Fa = /* @__PURE__ */ Symbol.for("react.suspense_list"), Ga = /* @__PURE__ */ Symbol.for("react.memo"), Ha = /* @__PURE__ */ Symbol.for("react.lazy");
  var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
  var Ja = Symbol.iterator;
  function Ka(a) {
    if (null === a || "object" !== typeof a) return null;
    a = Ja && a[Ja] || a["@@iterator"];
    return "function" === typeof a ? a : null;
  }
  var A = Object.assign, La;
  function Ma(a) {
    if (void 0 === La) try {
      throw Error();
    } catch (c) {
      var b = c.stack.trim().match(/\n( *(at )?)/);
      La = b && b[1] || "";
    }
    return "\n" + La + a;
  }
  var Na = false;
  function Oa(a, b) {
    if (!a || Na) return "";
    Na = true;
    var c = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (b) if (b = function() {
        throw Error();
      }, Object.defineProperty(b.prototype, "props", { set: function() {
        throw Error();
      } }), "object" === typeof Reflect && Reflect.construct) {
        try {
          Reflect.construct(b, []);
        } catch (l) {
          var d = l;
        }
        Reflect.construct(a, [], b);
      } else {
        try {
          b.call();
        } catch (l) {
          d = l;
        }
        a.call(b.prototype);
      }
      else {
        try {
          throw Error();
        } catch (l) {
          d = l;
        }
        a();
      }
    } catch (l) {
      if (l && d && "string" === typeof l.stack) {
        for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
        for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
          if (1 !== g || 1 !== h) {
            do
              if (g--, h--, 0 > h || e[g] !== f[h]) {
                var k = "\n" + e[g].replace(" at new ", " at ");
                a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                return k;
              }
            while (1 <= g && 0 <= h);
          }
          break;
        }
      }
    } finally {
      Na = false, Error.prepareStackTrace = c;
    }
    return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
  }
  function Pa(a) {
    switch (a.tag) {
      case 5:
        return Ma(a.type);
      case 16:
        return Ma("Lazy");
      case 13:
        return Ma("Suspense");
      case 19:
        return Ma("SuspenseList");
      case 0:
      case 2:
      case 15:
        return a = Oa(a.type, false), a;
      case 11:
        return a = Oa(a.type.render, false), a;
      case 1:
        return a = Oa(a.type, true), a;
      default:
        return "";
    }
  }
  function Qa(a) {
    if (null == a) return null;
    if ("function" === typeof a) return a.displayName || a.name || null;
    if ("string" === typeof a) return a;
    switch (a) {
      case ya:
        return "Fragment";
      case wa:
        return "Portal";
      case Aa:
        return "Profiler";
      case za:
        return "StrictMode";
      case Ea:
        return "Suspense";
      case Fa:
        return "SuspenseList";
    }
    if ("object" === typeof a) switch (a.$$typeof) {
      case Ca:
        return (a.displayName || "Context") + ".Consumer";
      case Ba:
        return (a._context.displayName || "Context") + ".Provider";
      case Da:
        var b = a.render;
        a = a.displayName;
        a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
        return a;
      case Ga:
        return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
      case Ha:
        b = a._payload;
        a = a._init;
        try {
          return Qa(a(b));
        } catch (c) {
        }
    }
    return null;
  }
  function Ra(a) {
    var b = a.type;
    switch (a.tag) {
      case 24:
        return "Cache";
      case 9:
        return (b.displayName || "Context") + ".Consumer";
      case 10:
        return (b._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return b;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Qa(b);
      case 8:
        return b === za ? "StrictMode" : "Mode";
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
        if ("function" === typeof b) return b.displayName || b.name || null;
        if ("string" === typeof b) return b;
    }
    return null;
  }
  function Sa(a) {
    switch (typeof a) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return a;
      case "object":
        return a;
      default:
        return "";
    }
  }
  function Ta(a) {
    var b = a.type;
    return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
  }
  function Ua(a) {
    var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
    if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
      var e = c.get, f = c.set;
      Object.defineProperty(a, b, { configurable: true, get: function() {
        return e.call(this);
      }, set: function(a2) {
        d = "" + a2;
        f.call(this, a2);
      } });
      Object.defineProperty(a, b, { enumerable: c.enumerable });
      return { getValue: function() {
        return d;
      }, setValue: function(a2) {
        d = "" + a2;
      }, stopTracking: function() {
        a._valueTracker = null;
        delete a[b];
      } };
    }
  }
  function Va(a) {
    a._valueTracker || (a._valueTracker = Ua(a));
  }
  function Wa(a) {
    if (!a) return false;
    var b = a._valueTracker;
    if (!b) return true;
    var c = b.getValue();
    var d = "";
    a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
    a = d;
    return a !== c ? (b.setValue(a), true) : false;
  }
  function Xa(a) {
    a = a || ("undefined" !== typeof document ? document : void 0);
    if ("undefined" === typeof a) return null;
    try {
      return a.activeElement || a.body;
    } catch (b) {
      return a.body;
    }
  }
  function Ya(a, b) {
    var c = b.checked;
    return A({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
  }
  function Za(a, b) {
    var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
    c = Sa(null != b.value ? b.value : c);
    a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
  }
  function ab(a, b) {
    b = b.checked;
    null != b && ta(a, "checked", b, false);
  }
  function bb(a, b) {
    ab(a, b);
    var c = Sa(b.value), d = b.type;
    if (null != c) if ("number" === d) {
      if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
    } else a.value !== "" + c && (a.value = "" + c);
    else if ("submit" === d || "reset" === d) {
      a.removeAttribute("value");
      return;
    }
    b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
    null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
  }
  function db(a, b, c) {
    if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
      var d = b.type;
      if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
      b = "" + a._wrapperState.initialValue;
      c || b === a.value || (a.value = b);
      a.defaultValue = b;
    }
    c = a.name;
    "" !== c && (a.name = "");
    a.defaultChecked = !!a._wrapperState.initialChecked;
    "" !== c && (a.name = c);
  }
  function cb(a, b, c) {
    if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
  }
  var eb = Array.isArray;
  function fb(a, b, c, d) {
    a = a.options;
    if (b) {
      b = {};
      for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
      for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
    } else {
      c = "" + Sa(c);
      b = null;
      for (e = 0; e < a.length; e++) {
        if (a[e].value === c) {
          a[e].selected = true;
          d && (a[e].defaultSelected = true);
          return;
        }
        null !== b || a[e].disabled || (b = a[e]);
      }
      null !== b && (b.selected = true);
    }
  }
  function gb(a, b) {
    if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
    return A({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
  }
  function hb(a, b) {
    var c = b.value;
    if (null == c) {
      c = b.children;
      b = b.defaultValue;
      if (null != c) {
        if (null != b) throw Error(p(92));
        if (eb(c)) {
          if (1 < c.length) throw Error(p(93));
          c = c[0];
        }
        b = c;
      }
      null == b && (b = "");
      c = b;
    }
    a._wrapperState = { initialValue: Sa(c) };
  }
  function ib(a, b) {
    var c = Sa(b.value), d = Sa(b.defaultValue);
    null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
    null != d && (a.defaultValue = "" + d);
  }
  function jb(a) {
    var b = a.textContent;
    b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
  }
  function kb(a) {
    switch (a) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function lb(a, b) {
    return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
  }
  var mb, nb = (function(a) {
    return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
      MSApp.execUnsafeLocalFunction(function() {
        return a(b, c, d, e);
      });
    } : a;
  })(function(a, b) {
    if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
    else {
      mb = mb || document.createElement("div");
      mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
      for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
      for (; b.firstChild; ) a.appendChild(b.firstChild);
    }
  });
  function ob(a, b) {
    if (b) {
      var c = a.firstChild;
      if (c && c === a.lastChild && 3 === c.nodeType) {
        c.nodeValue = b;
        return;
      }
    }
    a.textContent = b;
  }
  var pb = {
    animationIterationCount: true,
    aspectRatio: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  }, qb = ["Webkit", "ms", "Moz", "O"];
  Object.keys(pb).forEach(function(a) {
    qb.forEach(function(b) {
      b = b + a.charAt(0).toUpperCase() + a.substring(1);
      pb[b] = pb[a];
    });
  });
  function rb(a, b, c) {
    return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
  }
  function sb(a, b) {
    a = a.style;
    for (var c in b) if (b.hasOwnProperty(c)) {
      var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
      "float" === c && (c = "cssFloat");
      d ? a.setProperty(c, e) : a[c] = e;
    }
  }
  var tb = A({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
  function ub(a, b) {
    if (b) {
      if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
      if (null != b.dangerouslySetInnerHTML) {
        if (null != b.children) throw Error(p(60));
        if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
      }
      if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
    }
  }
  function vb(a, b) {
    if (-1 === a.indexOf("-")) return "string" === typeof b.is;
    switch (a) {
      case "annotation-xml":
      case "color-profile":
      case "font-face":
      case "font-face-src":
      case "font-face-uri":
      case "font-face-format":
      case "font-face-name":
      case "missing-glyph":
        return false;
      default:
        return true;
    }
  }
  var wb = null;
  function xb(a) {
    a = a.target || a.srcElement || window;
    a.correspondingUseElement && (a = a.correspondingUseElement);
    return 3 === a.nodeType ? a.parentNode : a;
  }
  var yb = null, zb = null, Ab = null;
  function Bb(a) {
    if (a = Cb(a)) {
      if ("function" !== typeof yb) throw Error(p(280));
      var b = a.stateNode;
      b && (b = Db(b), yb(a.stateNode, a.type, b));
    }
  }
  function Eb(a) {
    zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
  }
  function Fb() {
    if (zb) {
      var a = zb, b = Ab;
      Ab = zb = null;
      Bb(a);
      if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
    }
  }
  function Gb(a, b) {
    return a(b);
  }
  function Hb() {
  }
  var Ib = false;
  function Jb(a, b, c) {
    if (Ib) return a(b, c);
    Ib = true;
    try {
      return Gb(a, b, c);
    } finally {
      if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
    }
  }
  function Kb(a, b) {
    var c = a.stateNode;
    if (null === c) return null;
    var d = Db(c);
    if (null === d) return null;
    c = d[b];
    a: switch (b) {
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
        (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
        a = !d;
        break a;
      default:
        a = false;
    }
    if (a) return null;
    if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
    return c;
  }
  var Lb = false;
  if (ia) try {
    var Mb = {};
    Object.defineProperty(Mb, "passive", { get: function() {
      Lb = true;
    } });
    window.addEventListener("test", Mb, Mb);
    window.removeEventListener("test", Mb, Mb);
  } catch (a) {
    Lb = false;
  }
  function Nb(a, b, c, d, e, f, g, h, k) {
    var l = Array.prototype.slice.call(arguments, 3);
    try {
      b.apply(c, l);
    } catch (m) {
      this.onError(m);
    }
  }
  var Ob = false, Pb = null, Qb = false, Rb = null, Sb = { onError: function(a) {
    Ob = true;
    Pb = a;
  } };
  function Tb(a, b, c, d, e, f, g, h, k) {
    Ob = false;
    Pb = null;
    Nb.apply(Sb, arguments);
  }
  function Ub(a, b, c, d, e, f, g, h, k) {
    Tb.apply(this, arguments);
    if (Ob) {
      if (Ob) {
        var l = Pb;
        Ob = false;
        Pb = null;
      } else throw Error(p(198));
      Qb || (Qb = true, Rb = l);
    }
  }
  function Vb(a) {
    var b = a, c = a;
    if (a.alternate) for (; b.return; ) b = b.return;
    else {
      a = b;
      do
        b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
      while (a);
    }
    return 3 === b.tag ? c : null;
  }
  function Wb(a) {
    if (13 === a.tag) {
      var b = a.memoizedState;
      null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
      if (null !== b) return b.dehydrated;
    }
    return null;
  }
  function Xb(a) {
    if (Vb(a) !== a) throw Error(p(188));
  }
  function Yb(a) {
    var b = a.alternate;
    if (!b) {
      b = Vb(a);
      if (null === b) throw Error(p(188));
      return b !== a ? null : a;
    }
    for (var c = a, d = b; ; ) {
      var e = c.return;
      if (null === e) break;
      var f = e.alternate;
      if (null === f) {
        d = e.return;
        if (null !== d) {
          c = d;
          continue;
        }
        break;
      }
      if (e.child === f.child) {
        for (f = e.child; f; ) {
          if (f === c) return Xb(e), a;
          if (f === d) return Xb(e), b;
          f = f.sibling;
        }
        throw Error(p(188));
      }
      if (c.return !== d.return) c = e, d = f;
      else {
        for (var g = false, h = e.child; h; ) {
          if (h === c) {
            g = true;
            c = e;
            d = f;
            break;
          }
          if (h === d) {
            g = true;
            d = e;
            c = f;
            break;
          }
          h = h.sibling;
        }
        if (!g) {
          for (h = f.child; h; ) {
            if (h === c) {
              g = true;
              c = f;
              d = e;
              break;
            }
            if (h === d) {
              g = true;
              d = f;
              c = e;
              break;
            }
            h = h.sibling;
          }
          if (!g) throw Error(p(189));
        }
      }
      if (c.alternate !== d) throw Error(p(190));
    }
    if (3 !== c.tag) throw Error(p(188));
    return c.stateNode.current === c ? a : b;
  }
  function Zb(a) {
    a = Yb(a);
    return null !== a ? $b(a) : null;
  }
  function $b(a) {
    if (5 === a.tag || 6 === a.tag) return a;
    for (a = a.child; null !== a; ) {
      var b = $b(a);
      if (null !== b) return b;
      a = a.sibling;
    }
    return null;
  }
  var ac = ca.unstable_scheduleCallback, bc = ca.unstable_cancelCallback, cc = ca.unstable_shouldYield, dc = ca.unstable_requestPaint, B = ca.unstable_now, ec = ca.unstable_getCurrentPriorityLevel, fc = ca.unstable_ImmediatePriority, gc = ca.unstable_UserBlockingPriority, hc = ca.unstable_NormalPriority, ic = ca.unstable_LowPriority, jc = ca.unstable_IdlePriority, kc = null, lc = null;
  function mc(a) {
    if (lc && "function" === typeof lc.onCommitFiberRoot) try {
      lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
    } catch (b) {
    }
  }
  var oc = Math.clz32 ? Math.clz32 : nc, pc = Math.log, qc = Math.LN2;
  function nc(a) {
    a >>>= 0;
    return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
  }
  var rc = 64, sc = 4194304;
  function tc(a) {
    switch (a & -a) {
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
        return a & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return a & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return a;
    }
  }
  function uc(a, b) {
    var c = a.pendingLanes;
    if (0 === c) return 0;
    var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
    if (0 !== g) {
      var h = g & ~e;
      0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
    } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
    if (0 === d) return 0;
    if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
    0 !== (d & 4) && (d |= c & 16);
    b = a.entangledLanes;
    if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
    return d;
  }
  function vc(a, b) {
    switch (a) {
      case 1:
      case 2:
      case 4:
        return b + 250;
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
        return b + 5e3;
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
        return -1;
    }
  }
  function wc(a, b) {
    for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
      var g = 31 - oc(f), h = 1 << g, k = e[g];
      if (-1 === k) {
        if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
      } else k <= b && (a.expiredLanes |= h);
      f &= ~h;
    }
  }
  function xc(a) {
    a = a.pendingLanes & -1073741825;
    return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
  }
  function yc() {
    var a = rc;
    rc <<= 1;
    0 === (rc & 4194240) && (rc = 64);
    return a;
  }
  function zc(a) {
    for (var b = [], c = 0; 31 > c; c++) b.push(a);
    return b;
  }
  function Ac(a, b, c) {
    a.pendingLanes |= b;
    536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
    a = a.eventTimes;
    b = 31 - oc(b);
    a[b] = c;
  }
  function Bc(a, b) {
    var c = a.pendingLanes & ~b;
    a.pendingLanes = b;
    a.suspendedLanes = 0;
    a.pingedLanes = 0;
    a.expiredLanes &= b;
    a.mutableReadLanes &= b;
    a.entangledLanes &= b;
    b = a.entanglements;
    var d = a.eventTimes;
    for (a = a.expirationTimes; 0 < c; ) {
      var e = 31 - oc(c), f = 1 << e;
      b[e] = 0;
      d[e] = -1;
      a[e] = -1;
      c &= ~f;
    }
  }
  function Cc(a, b) {
    var c = a.entangledLanes |= b;
    for (a = a.entanglements; c; ) {
      var d = 31 - oc(c), e = 1 << d;
      e & b | a[d] & b && (a[d] |= b);
      c &= ~e;
    }
  }
  var C = 0;
  function Dc(a) {
    a &= -a;
    return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
  }
  var Ec, Fc, Gc, Hc, Ic, Jc = false, Kc = [], Lc = null, Mc = null, Nc = null, Oc = /* @__PURE__ */ new Map(), Pc = /* @__PURE__ */ new Map(), Qc = [], Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function Sc(a, b) {
    switch (a) {
      case "focusin":
      case "focusout":
        Lc = null;
        break;
      case "dragenter":
      case "dragleave":
        Mc = null;
        break;
      case "mouseover":
      case "mouseout":
        Nc = null;
        break;
      case "pointerover":
      case "pointerout":
        Oc.delete(b.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Pc.delete(b.pointerId);
    }
  }
  function Tc(a, b, c, d, e, f) {
    if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
    a.eventSystemFlags |= d;
    b = a.targetContainers;
    null !== e && -1 === b.indexOf(e) && b.push(e);
    return a;
  }
  function Uc(a, b, c, d, e) {
    switch (b) {
      case "focusin":
        return Lc = Tc(Lc, a, b, c, d, e), true;
      case "dragenter":
        return Mc = Tc(Mc, a, b, c, d, e), true;
      case "mouseover":
        return Nc = Tc(Nc, a, b, c, d, e), true;
      case "pointerover":
        var f = e.pointerId;
        Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
        return true;
      case "gotpointercapture":
        return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
    }
    return false;
  }
  function Vc(a) {
    var b = Wc(a.target);
    if (null !== b) {
      var c = Vb(b);
      if (null !== c) {
        if (b = c.tag, 13 === b) {
          if (b = Wb(c), null !== b) {
            a.blockedOn = b;
            Ic(a.priority, function() {
              Gc(c);
            });
            return;
          }
        } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
          a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
          return;
        }
      }
    }
    a.blockedOn = null;
  }
  function Xc(a) {
    if (null !== a.blockedOn) return false;
    for (var b = a.targetContainers; 0 < b.length; ) {
      var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
      if (null === c) {
        c = a.nativeEvent;
        var d = new c.constructor(c.type, c);
        wb = d;
        c.target.dispatchEvent(d);
        wb = null;
      } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
      b.shift();
    }
    return true;
  }
  function Zc(a, b, c) {
    Xc(a) && c.delete(b);
  }
  function $c() {
    Jc = false;
    null !== Lc && Xc(Lc) && (Lc = null);
    null !== Mc && Xc(Mc) && (Mc = null);
    null !== Nc && Xc(Nc) && (Nc = null);
    Oc.forEach(Zc);
    Pc.forEach(Zc);
  }
  function ad(a, b) {
    a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
  }
  function bd(a) {
    function b(b2) {
      return ad(b2, a);
    }
    if (0 < Kc.length) {
      ad(Kc[0], a);
      for (var c = 1; c < Kc.length; c++) {
        var d = Kc[c];
        d.blockedOn === a && (d.blockedOn = null);
      }
    }
    null !== Lc && ad(Lc, a);
    null !== Mc && ad(Mc, a);
    null !== Nc && ad(Nc, a);
    Oc.forEach(b);
    Pc.forEach(b);
    for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
    for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
  }
  var cd = ua.ReactCurrentBatchConfig, dd = true;
  function ed(a, b, c, d) {
    var e = C, f = cd.transition;
    cd.transition = null;
    try {
      C = 1, fd(a, b, c, d);
    } finally {
      C = e, cd.transition = f;
    }
  }
  function gd(a, b, c, d) {
    var e = C, f = cd.transition;
    cd.transition = null;
    try {
      C = 4, fd(a, b, c, d);
    } finally {
      C = e, cd.transition = f;
    }
  }
  function fd(a, b, c, d) {
    if (dd) {
      var e = Yc(a, b, c, d);
      if (null === e) hd(a, b, d, id, c), Sc(a, d);
      else if (Uc(e, a, b, c, d)) d.stopPropagation();
      else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
        for (; null !== e; ) {
          var f = Cb(e);
          null !== f && Ec(f);
          f = Yc(a, b, c, d);
          null === f && hd(a, b, d, id, c);
          if (f === e) break;
          e = f;
        }
        null !== e && d.stopPropagation();
      } else hd(a, b, d, null, c);
    }
  }
  var id = null;
  function Yc(a, b, c, d) {
    id = null;
    a = xb(d);
    a = Wc(a);
    if (null !== a) if (b = Vb(a), null === b) a = null;
    else if (c = b.tag, 13 === c) {
      a = Wb(b);
      if (null !== a) return a;
      a = null;
    } else if (3 === c) {
      if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
      a = null;
    } else b !== a && (a = null);
    id = a;
    return null;
  }
  function jd(a) {
    switch (a) {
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
        switch (ec()) {
          case fc:
            return 1;
          case gc:
            return 4;
          case hc:
          case ic:
            return 16;
          case jc:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var kd = null, ld = null, md = null;
  function nd() {
    if (md) return md;
    var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
    for (a = 0; a < c && b[a] === e[a]; a++) ;
    var g = c - a;
    for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
    return md = e.slice(a, 1 < d ? 1 - d : void 0);
  }
  function od(a) {
    var b = a.keyCode;
    "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
    10 === a && (a = 13);
    return 32 <= a || 13 === a ? a : 0;
  }
  function pd() {
    return true;
  }
  function qd() {
    return false;
  }
  function rd(a) {
    function b(b2, d, e, f, g) {
      this._reactName = b2;
      this._targetInst = e;
      this.type = d;
      this.nativeEvent = f;
      this.target = g;
      this.currentTarget = null;
      for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
      this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
      this.isPropagationStopped = qd;
      return this;
    }
    A(b.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var a2 = this.nativeEvent;
      a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
    }, stopPropagation: function() {
      var a2 = this.nativeEvent;
      a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
    }, persist: function() {
    }, isPersistent: pd });
    return b;
  }
  var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
    return a.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, td = rd(sd), ud = A({}, sd, { view: 0, detail: 0 }), vd = rd(ud), wd, xd, yd, Ad = A({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
    return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
  }, movementX: function(a) {
    if ("movementX" in a) return a.movementX;
    a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
    return wd;
  }, movementY: function(a) {
    return "movementY" in a ? a.movementY : xd;
  } }), Bd = rd(Ad), Cd = A({}, Ad, { dataTransfer: 0 }), Dd = rd(Cd), Ed = A({}, ud, { relatedTarget: 0 }), Fd = rd(Ed), Gd = A({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), Hd = rd(Gd), Id = A({}, sd, { clipboardData: function(a) {
    return "clipboardData" in a ? a.clipboardData : window.clipboardData;
  } }), Jd = rd(Id), Kd = A({}, sd, { data: 0 }), Ld = rd(Kd), Md = {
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
  }, Nd = {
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
  }, Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Pd(a) {
    var b = this.nativeEvent;
    return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
  }
  function zd() {
    return Pd;
  }
  var Qd = A({}, ud, { key: function(a) {
    if (a.key) {
      var b = Md[a.key] || a.key;
      if ("Unidentified" !== b) return b;
    }
    return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
    return "keypress" === a.type ? od(a) : 0;
  }, keyCode: function(a) {
    return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
  }, which: function(a) {
    return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
  } }), Rd = rd(Qd), Sd = A({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), Td = rd(Sd), Ud = A({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd }), Vd = rd(Ud), Wd = A({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), Xd = rd(Wd), Yd = A({}, Ad, {
    deltaX: function(a) {
      return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
    },
    deltaY: function(a) {
      return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Zd = rd(Yd), $d = [9, 13, 27, 32], ae = ia && "CompositionEvent" in window, be = null;
  ia && "documentMode" in document && (be = document.documentMode);
  var ce = ia && "TextEvent" in window && !be, de = ia && (!ae || be && 8 < be && 11 >= be), ee = String.fromCharCode(32), fe = false;
  function ge(a, b) {
    switch (a) {
      case "keyup":
        return -1 !== $d.indexOf(b.keyCode);
      case "keydown":
        return 229 !== b.keyCode;
      case "keypress":
      case "mousedown":
      case "focusout":
        return true;
      default:
        return false;
    }
  }
  function he(a) {
    a = a.detail;
    return "object" === typeof a && "data" in a ? a.data : null;
  }
  var ie = false;
  function je(a, b) {
    switch (a) {
      case "compositionend":
        return he(b);
      case "keypress":
        if (32 !== b.which) return null;
        fe = true;
        return ee;
      case "textInput":
        return a = b.data, a === ee && fe ? null : a;
      default:
        return null;
    }
  }
  function ke(a, b) {
    if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
    switch (a) {
      case "paste":
        return null;
      case "keypress":
        if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
          if (b.char && 1 < b.char.length) return b.char;
          if (b.which) return String.fromCharCode(b.which);
        }
        return null;
      case "compositionend":
        return de && "ko" !== b.locale ? null : b.data;
      default:
        return null;
    }
  }
  var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function me(a) {
    var b = a && a.nodeName && a.nodeName.toLowerCase();
    return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
  }
  function ne(a, b, c, d) {
    Eb(d);
    b = oe(b, "onChange");
    0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
  }
  var pe = null, qe = null;
  function re(a) {
    se(a, 0);
  }
  function te(a) {
    var b = ue(a);
    if (Wa(b)) return a;
  }
  function ve(a, b) {
    if ("change" === a) return b;
  }
  var we = false;
  if (ia) {
    var xe;
    if (ia) {
      var ye = "oninput" in document;
      if (!ye) {
        var ze = document.createElement("div");
        ze.setAttribute("oninput", "return;");
        ye = "function" === typeof ze.oninput;
      }
      xe = ye;
    } else xe = false;
    we = xe && (!document.documentMode || 9 < document.documentMode);
  }
  function Ae() {
    pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
  }
  function Be(a) {
    if ("value" === a.propertyName && te(qe)) {
      var b = [];
      ne(b, qe, a, xb(a));
      Jb(re, b);
    }
  }
  function Ce(a, b, c) {
    "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
  }
  function De(a) {
    if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
  }
  function Ee(a, b) {
    if ("click" === a) return te(b);
  }
  function Fe(a, b) {
    if ("input" === a || "change" === a) return te(b);
  }
  function Ge(a, b) {
    return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
  }
  var He = "function" === typeof Object.is ? Object.is : Ge;
  function Ie(a, b) {
    if (He(a, b)) return true;
    if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
    var c = Object.keys(a), d = Object.keys(b);
    if (c.length !== d.length) return false;
    for (d = 0; d < c.length; d++) {
      var e = c[d];
      if (!ja.call(b, e) || !He(a[e], b[e])) return false;
    }
    return true;
  }
  function Je(a) {
    for (; a && a.firstChild; ) a = a.firstChild;
    return a;
  }
  function Ke(a, b) {
    var c = Je(a);
    a = 0;
    for (var d; c; ) {
      if (3 === c.nodeType) {
        d = a + c.textContent.length;
        if (a <= b && d >= b) return { node: c, offset: b - a };
        a = d;
      }
      a: {
        for (; c; ) {
          if (c.nextSibling) {
            c = c.nextSibling;
            break a;
          }
          c = c.parentNode;
        }
        c = void 0;
      }
      c = Je(c);
    }
  }
  function Le(a, b) {
    return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
  }
  function Me() {
    for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
      try {
        var c = "string" === typeof b.contentWindow.location.href;
      } catch (d) {
        c = false;
      }
      if (c) a = b.contentWindow;
      else break;
      b = Xa(a.document);
    }
    return b;
  }
  function Ne(a) {
    var b = a && a.nodeName && a.nodeName.toLowerCase();
    return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
  }
  function Oe(a) {
    var b = Me(), c = a.focusedElem, d = a.selectionRange;
    if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
      if (null !== d && Ne(c)) {
        if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
        else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
          a = a.getSelection();
          var e = c.textContent.length, f = Math.min(d.start, e);
          d = void 0 === d.end ? f : Math.min(d.end, e);
          !a.extend && f > d && (e = d, d = f, f = e);
          e = Ke(c, f);
          var g = Ke(
            c,
            d
          );
          e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
        }
      }
      b = [];
      for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
      "function" === typeof c.focus && c.focus();
      for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
    }
  }
  var Pe = ia && "documentMode" in document && 11 >= document.documentMode, Qe = null, Re = null, Se = null, Te = false;
  function Ue(a, b, c) {
    var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
    Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
  }
  function Ve(a, b) {
    var c = {};
    c[a.toLowerCase()] = b.toLowerCase();
    c["Webkit" + a] = "webkit" + b;
    c["Moz" + a] = "moz" + b;
    return c;
  }
  var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") }, Xe = {}, Ye = {};
  ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
  function Ze(a) {
    if (Xe[a]) return Xe[a];
    if (!We[a]) return a;
    var b = We[a], c;
    for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
    return a;
  }
  var $e = Ze("animationend"), af = Ze("animationiteration"), bf = Ze("animationstart"), cf = Ze("transitionend"), df = /* @__PURE__ */ new Map(), ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function ff(a, b) {
    df.set(a, b);
    fa(b, [a]);
  }
  for (var gf = 0; gf < ef.length; gf++) {
    var hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
    ff(jf, "on" + kf);
  }
  ff($e, "onAnimationEnd");
  ff(af, "onAnimationIteration");
  ff(bf, "onAnimationStart");
  ff("dblclick", "onDoubleClick");
  ff("focusin", "onFocus");
  ff("focusout", "onBlur");
  ff(cf, "onTransitionEnd");
  ha("onMouseEnter", ["mouseout", "mouseover"]);
  ha("onMouseLeave", ["mouseout", "mouseover"]);
  ha("onPointerEnter", ["pointerout", "pointerover"]);
  ha("onPointerLeave", ["pointerout", "pointerover"]);
  fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
  function nf(a, b, c) {
    var d = a.type || "unknown-event";
    a.currentTarget = c;
    Ub(d, b, void 0, a);
    a.currentTarget = null;
  }
  function se(a, b) {
    b = 0 !== (b & 4);
    for (var c = 0; c < a.length; c++) {
      var d = a[c], e = d.event;
      d = d.listeners;
      a: {
        var f = void 0;
        if (b) for (var g = d.length - 1; 0 <= g; g--) {
          var h = d[g], k = h.instance, l = h.currentTarget;
          h = h.listener;
          if (k !== f && e.isPropagationStopped()) break a;
          nf(e, h, l);
          f = k;
        }
        else for (g = 0; g < d.length; g++) {
          h = d[g];
          k = h.instance;
          l = h.currentTarget;
          h = h.listener;
          if (k !== f && e.isPropagationStopped()) break a;
          nf(e, h, l);
          f = k;
        }
      }
    }
    if (Qb) throw a = Rb, Qb = false, Rb = null, a;
  }
  function D(a, b) {
    var c = b[of];
    void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
    var d = a + "__bubble";
    c.has(d) || (pf(b, a, 2, false), c.add(d));
  }
  function qf(a, b, c) {
    var d = 0;
    b && (d |= 4);
    pf(c, a, d, b);
  }
  var rf = "_reactListening" + Math.random().toString(36).slice(2);
  function sf(a) {
    if (!a[rf]) {
      a[rf] = true;
      da.forEach(function(b2) {
        "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
      });
      var b = 9 === a.nodeType ? a : a.ownerDocument;
      null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
    }
  }
  function pf(a, b, c, d) {
    switch (jd(b)) {
      case 1:
        var e = ed;
        break;
      case 4:
        e = gd;
        break;
      default:
        e = fd;
    }
    c = e.bind(null, b, c, a);
    e = void 0;
    !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
    d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
  }
  function hd(a, b, c, d, e) {
    var f = d;
    if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
      if (null === d) return;
      var g = d.tag;
      if (3 === g || 4 === g) {
        var h = d.stateNode.containerInfo;
        if (h === e || 8 === h.nodeType && h.parentNode === e) break;
        if (4 === g) for (g = d.return; null !== g; ) {
          var k = g.tag;
          if (3 === k || 4 === k) {
            if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
          }
          g = g.return;
        }
        for (; null !== h; ) {
          g = Wc(h);
          if (null === g) return;
          k = g.tag;
          if (5 === k || 6 === k) {
            d = f = g;
            continue a;
          }
          h = h.parentNode;
        }
      }
      d = d.return;
    }
    Jb(function() {
      var d2 = f, e2 = xb(c), g2 = [];
      a: {
        var h2 = df.get(a);
        if (void 0 !== h2) {
          var k2 = td, n = a;
          switch (a) {
            case "keypress":
              if (0 === od(c)) break a;
            case "keydown":
            case "keyup":
              k2 = Rd;
              break;
            case "focusin":
              n = "focus";
              k2 = Fd;
              break;
            case "focusout":
              n = "blur";
              k2 = Fd;
              break;
            case "beforeblur":
            case "afterblur":
              k2 = Fd;
              break;
            case "click":
              if (2 === c.button) break a;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              k2 = Bd;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              k2 = Dd;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              k2 = Vd;
              break;
            case $e:
            case af:
            case bf:
              k2 = Hd;
              break;
            case cf:
              k2 = Xd;
              break;
            case "scroll":
              k2 = vd;
              break;
            case "wheel":
              k2 = Zd;
              break;
            case "copy":
            case "cut":
            case "paste":
              k2 = Jd;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              k2 = Td;
          }
          var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
          t = [];
          for (var w = d2, u; null !== w; ) {
            u = w;
            var F = u.stateNode;
            5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
            if (J) break;
            w = w.return;
          }
          0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
        }
      }
      if (0 === (b & 7)) {
        a: {
          h2 = "mouseover" === a || "pointerover" === a;
          k2 = "mouseout" === a || "pointerout" === a;
          if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
          if (k2 || h2) {
            h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
            if (k2) {
              if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
            } else k2 = null, n = d2;
            if (k2 !== n) {
              t = Bd;
              F = "onMouseLeave";
              x = "onMouseEnter";
              w = "mouse";
              if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
              J = null == k2 ? h2 : ue(k2);
              u = null == n ? h2 : ue(n);
              h2 = new t(F, w + "leave", k2, c, e2);
              h2.target = J;
              h2.relatedTarget = u;
              F = null;
              Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
              J = F;
              if (k2 && n) b: {
                t = k2;
                x = n;
                w = 0;
                for (u = t; u; u = vf(u)) w++;
                u = 0;
                for (F = x; F; F = vf(F)) u++;
                for (; 0 < w - u; ) t = vf(t), w--;
                for (; 0 < u - w; ) x = vf(x), u--;
                for (; w--; ) {
                  if (t === x || null !== x && t === x.alternate) break b;
                  t = vf(t);
                  x = vf(x);
                }
                t = null;
              }
              else t = null;
              null !== k2 && wf(g2, h2, k2, t, false);
              null !== n && null !== J && wf(g2, J, n, t, true);
            }
          }
        }
        a: {
          h2 = d2 ? ue(d2) : window;
          k2 = h2.nodeName && h2.nodeName.toLowerCase();
          if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
          else if (me(h2)) if (we) na = Fe;
          else {
            na = De;
            var xa = Ce;
          }
          else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
          if (na && (na = na(a, d2))) {
            ne(g2, na, c, e2);
            break a;
          }
          xa && xa(a, h2, d2);
          "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
        }
        xa = d2 ? ue(d2) : window;
        switch (a) {
          case "focusin":
            if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
            break;
          case "focusout":
            Se = Re = Qe = null;
            break;
          case "mousedown":
            Te = true;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Te = false;
            Ue(g2, c, e2);
            break;
          case "selectionchange":
            if (Pe) break;
          case "keydown":
          case "keyup":
            Ue(g2, c, e2);
        }
        var $a;
        if (ae) b: {
          switch (a) {
            case "compositionstart":
              var ba = "onCompositionStart";
              break b;
            case "compositionend":
              ba = "onCompositionEnd";
              break b;
            case "compositionupdate":
              ba = "onCompositionUpdate";
              break b;
          }
          ba = void 0;
        }
        else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
        ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
        if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
      }
      se(g2, b);
    });
  }
  function tf(a, b, c) {
    return { instance: a, listener: b, currentTarget: c };
  }
  function oe(a, b) {
    for (var c = b + "Capture", d = []; null !== a; ) {
      var e = a, f = e.stateNode;
      5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
      a = a.return;
    }
    return d;
  }
  function vf(a) {
    if (null === a) return null;
    do
      a = a.return;
    while (a && 5 !== a.tag);
    return a ? a : null;
  }
  function wf(a, b, c, d, e) {
    for (var f = b._reactName, g = []; null !== c && c !== d; ) {
      var h = c, k = h.alternate, l = h.stateNode;
      if (null !== k && k === d) break;
      5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
      c = c.return;
    }
    0 !== g.length && a.push({ event: b, listeners: g });
  }
  var xf = /\r\n?/g, yf = /\u0000|\uFFFD/g;
  function zf(a) {
    return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
  }
  function Af(a, b, c) {
    b = zf(b);
    if (zf(a) !== b && c) throw Error(p(425));
  }
  function Bf() {
  }
  var Cf = null, Df = null;
  function Ef(a, b) {
    return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
  }
  var Ff = "function" === typeof setTimeout ? setTimeout : void 0, Gf = "function" === typeof clearTimeout ? clearTimeout : void 0, Hf = "function" === typeof Promise ? Promise : void 0, Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
    return Hf.resolve(null).then(a).catch(If);
  } : Ff;
  function If(a) {
    setTimeout(function() {
      throw a;
    });
  }
  function Kf(a, b) {
    var c = b, d = 0;
    do {
      var e = c.nextSibling;
      a.removeChild(c);
      if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
        if (0 === d) {
          a.removeChild(e);
          bd(b);
          return;
        }
        d--;
      } else "$" !== c && "$?" !== c && "$!" !== c || d++;
      c = e;
    } while (c);
    bd(b);
  }
  function Lf(a) {
    for (; null != a; a = a.nextSibling) {
      var b = a.nodeType;
      if (1 === b || 3 === b) break;
      if (8 === b) {
        b = a.data;
        if ("$" === b || "$!" === b || "$?" === b) break;
        if ("/$" === b) return null;
      }
    }
    return a;
  }
  function Mf(a) {
    a = a.previousSibling;
    for (var b = 0; a; ) {
      if (8 === a.nodeType) {
        var c = a.data;
        if ("$" === c || "$!" === c || "$?" === c) {
          if (0 === b) return a;
          b--;
        } else "/$" === c && b++;
      }
      a = a.previousSibling;
    }
    return null;
  }
  var Nf = Math.random().toString(36).slice(2), Of = "__reactFiber$" + Nf, Pf = "__reactProps$" + Nf, uf = "__reactContainer$" + Nf, of = "__reactEvents$" + Nf, Qf = "__reactListeners$" + Nf, Rf = "__reactHandles$" + Nf;
  function Wc(a) {
    var b = a[Of];
    if (b) return b;
    for (var c = a.parentNode; c; ) {
      if (b = c[uf] || c[Of]) {
        c = b.alternate;
        if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
          if (c = a[Of]) return c;
          a = Mf(a);
        }
        return b;
      }
      a = c;
      c = a.parentNode;
    }
    return null;
  }
  function Cb(a) {
    a = a[Of] || a[uf];
    return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
  }
  function ue(a) {
    if (5 === a.tag || 6 === a.tag) return a.stateNode;
    throw Error(p(33));
  }
  function Db(a) {
    return a[Pf] || null;
  }
  var Sf = [], Tf = -1;
  function Uf(a) {
    return { current: a };
  }
  function E(a) {
    0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
  }
  function G(a, b) {
    Tf++;
    Sf[Tf] = a.current;
    a.current = b;
  }
  var Vf = {}, H = Uf(Vf), Wf = Uf(false), Xf = Vf;
  function Yf(a, b) {
    var c = a.type.contextTypes;
    if (!c) return Vf;
    var d = a.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
    var e = {}, f;
    for (f in c) e[f] = b[f];
    d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
    return e;
  }
  function Zf(a) {
    a = a.childContextTypes;
    return null !== a && void 0 !== a;
  }
  function $f() {
    E(Wf);
    E(H);
  }
  function ag(a, b, c) {
    if (H.current !== Vf) throw Error(p(168));
    G(H, b);
    G(Wf, c);
  }
  function bg(a, b, c) {
    var d = a.stateNode;
    b = b.childContextTypes;
    if ("function" !== typeof d.getChildContext) return c;
    d = d.getChildContext();
    for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
    return A({}, c, d);
  }
  function cg(a) {
    a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
    Xf = H.current;
    G(H, a);
    G(Wf, Wf.current);
    return true;
  }
  function dg(a, b, c) {
    var d = a.stateNode;
    if (!d) throw Error(p(169));
    c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
    G(Wf, c);
  }
  var eg = null, fg = false, gg = false;
  function hg(a) {
    null === eg ? eg = [a] : eg.push(a);
  }
  function ig(a) {
    fg = true;
    hg(a);
  }
  function jg() {
    if (!gg && null !== eg) {
      gg = true;
      var a = 0, b = C;
      try {
        var c = eg;
        for (C = 1; a < c.length; a++) {
          var d = c[a];
          do
            d = d(true);
          while (null !== d);
        }
        eg = null;
        fg = false;
      } catch (e) {
        throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
      } finally {
        C = b, gg = false;
      }
    }
    return null;
  }
  var kg = [], lg = 0, mg = null, ng = 0, og = [], pg = 0, qg = null, rg = 1, sg = "";
  function tg(a, b) {
    kg[lg++] = ng;
    kg[lg++] = mg;
    mg = a;
    ng = b;
  }
  function ug(a, b, c) {
    og[pg++] = rg;
    og[pg++] = sg;
    og[pg++] = qg;
    qg = a;
    var d = rg;
    a = sg;
    var e = 32 - oc(d) - 1;
    d &= ~(1 << e);
    c += 1;
    var f = 32 - oc(b) + e;
    if (30 < f) {
      var g = e - e % 5;
      f = (d & (1 << g) - 1).toString(32);
      d >>= g;
      e -= g;
      rg = 1 << 32 - oc(b) + e | c << e | d;
      sg = f + a;
    } else rg = 1 << f | c << e | d, sg = a;
  }
  function vg(a) {
    null !== a.return && (tg(a, 1), ug(a, 1, 0));
  }
  function wg(a) {
    for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
    for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
  }
  var xg = null, yg = null, I = false, zg = null;
  function Ag(a, b) {
    var c = Bg(5, null, null, 0);
    c.elementType = "DELETED";
    c.stateNode = b;
    c.return = a;
    b = a.deletions;
    null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
  }
  function Cg(a, b) {
    switch (a.tag) {
      case 5:
        var c = a.type;
        b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
        return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
      case 6:
        return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
      case 13:
        return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
      default:
        return false;
    }
  }
  function Dg(a) {
    return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
  }
  function Eg(a) {
    if (I) {
      var b = yg;
      if (b) {
        var c = b;
        if (!Cg(a, b)) {
          if (Dg(a)) throw Error(p(418));
          b = Lf(c.nextSibling);
          var d = xg;
          b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
        }
      } else {
        if (Dg(a)) throw Error(p(418));
        a.flags = a.flags & -4097 | 2;
        I = false;
        xg = a;
      }
    }
  }
  function Fg(a) {
    for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
    xg = a;
  }
  function Gg(a) {
    if (a !== xg) return false;
    if (!I) return Fg(a), I = true, false;
    var b;
    (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
    if (b && (b = yg)) {
      if (Dg(a)) throw Hg(), Error(p(418));
      for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
    }
    Fg(a);
    if (13 === a.tag) {
      a = a.memoizedState;
      a = null !== a ? a.dehydrated : null;
      if (!a) throw Error(p(317));
      a: {
        a = a.nextSibling;
        for (b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("/$" === c) {
              if (0 === b) {
                yg = Lf(a.nextSibling);
                break a;
              }
              b--;
            } else "$" !== c && "$!" !== c && "$?" !== c || b++;
          }
          a = a.nextSibling;
        }
        yg = null;
      }
    } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
    return true;
  }
  function Hg() {
    for (var a = yg; a; ) a = Lf(a.nextSibling);
  }
  function Ig() {
    yg = xg = null;
    I = false;
  }
  function Jg(a) {
    null === zg ? zg = [a] : zg.push(a);
  }
  var Kg = ua.ReactCurrentBatchConfig;
  function Lg(a, b, c) {
    a = c.ref;
    if (null !== a && "function" !== typeof a && "object" !== typeof a) {
      if (c._owner) {
        c = c._owner;
        if (c) {
          if (1 !== c.tag) throw Error(p(309));
          var d = c.stateNode;
        }
        if (!d) throw Error(p(147, a));
        var e = d, f = "" + a;
        if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
        b = function(a2) {
          var b2 = e.refs;
          null === a2 ? delete b2[f] : b2[f] = a2;
        };
        b._stringRef = f;
        return b;
      }
      if ("string" !== typeof a) throw Error(p(284));
      if (!c._owner) throw Error(p(290, a));
    }
    return a;
  }
  function Mg(a, b) {
    a = Object.prototype.toString.call(b);
    throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
  }
  function Ng(a) {
    var b = a._init;
    return b(a._payload);
  }
  function Og(a) {
    function b(b2, c2) {
      if (a) {
        var d2 = b2.deletions;
        null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
      }
    }
    function c(c2, d2) {
      if (!a) return null;
      for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
      return null;
    }
    function d(a2, b2) {
      for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
      return a2;
    }
    function e(a2, b2) {
      a2 = Pg(a2, b2);
      a2.index = 0;
      a2.sibling = null;
      return a2;
    }
    function f(b2, c2, d2) {
      b2.index = d2;
      if (!a) return b2.flags |= 1048576, c2;
      d2 = b2.alternate;
      if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
      b2.flags |= 2;
      return c2;
    }
    function g(b2) {
      a && null === b2.alternate && (b2.flags |= 2);
      return b2;
    }
    function h(a2, b2, c2, d2) {
      if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
      b2 = e(b2, c2);
      b2.return = a2;
      return b2;
    }
    function k(a2, b2, c2, d2) {
      var f2 = c2.type;
      if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
      if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
      d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
      d2.ref = Lg(a2, b2, c2);
      d2.return = a2;
      return d2;
    }
    function l(a2, b2, c2, d2) {
      if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
      b2 = e(b2, c2.children || []);
      b2.return = a2;
      return b2;
    }
    function m(a2, b2, c2, d2, f2) {
      if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
      b2 = e(b2, c2);
      b2.return = a2;
      return b2;
    }
    function q(a2, b2, c2) {
      if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
      if ("object" === typeof b2 && null !== b2) {
        switch (b2.$$typeof) {
          case va:
            return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
          case wa:
            return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
          case Ha:
            var d2 = b2._init;
            return q(a2, d2(b2._payload), c2);
        }
        if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
        Mg(a2, b2);
      }
      return null;
    }
    function r(a2, b2, c2, d2) {
      var e2 = null !== b2 ? b2.key : null;
      if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
      if ("object" === typeof c2 && null !== c2) {
        switch (c2.$$typeof) {
          case va:
            return c2.key === e2 ? k(a2, b2, c2, d2) : null;
          case wa:
            return c2.key === e2 ? l(a2, b2, c2, d2) : null;
          case Ha:
            return e2 = c2._init, r(
              a2,
              b2,
              e2(c2._payload),
              d2
            );
        }
        if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
        Mg(a2, c2);
      }
      return null;
    }
    function y(a2, b2, c2, d2, e2) {
      if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
      if ("object" === typeof d2 && null !== d2) {
        switch (d2.$$typeof) {
          case va:
            return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
          case wa:
            return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
          case Ha:
            var f2 = d2._init;
            return y(a2, b2, c2, f2(d2._payload), e2);
        }
        if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
        Mg(b2, d2);
      }
      return null;
    }
    function n(e2, g2, h2, k2) {
      for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
        u.index > w ? (x = u, u = null) : x = u.sibling;
        var n2 = r(e2, u, h2[w], k2);
        if (null === n2) {
          null === u && (u = x);
          break;
        }
        a && u && null === n2.alternate && b(e2, u);
        g2 = f(n2, g2, w);
        null === m2 ? l2 = n2 : m2.sibling = n2;
        m2 = n2;
        u = x;
      }
      if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
      if (null === u) {
        for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
        I && tg(e2, w);
        return l2;
      }
      for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
      a && u.forEach(function(a2) {
        return b(e2, a2);
      });
      I && tg(e2, w);
      return l2;
    }
    function t(e2, g2, h2, k2) {
      var l2 = Ka(h2);
      if ("function" !== typeof l2) throw Error(p(150));
      h2 = l2.call(h2);
      if (null == h2) throw Error(p(151));
      for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
        m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
        var t2 = r(e2, m2, n2.value, k2);
        if (null === t2) {
          null === m2 && (m2 = x);
          break;
        }
        a && m2 && null === t2.alternate && b(e2, m2);
        g2 = f(t2, g2, w);
        null === u ? l2 = t2 : u.sibling = t2;
        u = t2;
        m2 = x;
      }
      if (n2.done) return c(
        e2,
        m2
      ), I && tg(e2, w), l2;
      if (null === m2) {
        for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
        I && tg(e2, w);
        return l2;
      }
      for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
      a && m2.forEach(function(a2) {
        return b(e2, a2);
      });
      I && tg(e2, w);
      return l2;
    }
    function J(a2, d2, f2, h2) {
      "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
      if ("object" === typeof f2 && null !== f2) {
        switch (f2.$$typeof) {
          case va:
            a: {
              for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                if (l2.key === k2) {
                  k2 = f2.type;
                  if (k2 === ya) {
                    if (7 === l2.tag) {
                      c(a2, l2.sibling);
                      d2 = e(l2, f2.props.children);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    }
                  } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                    c(a2, l2.sibling);
                    d2 = e(l2, f2.props);
                    d2.ref = Lg(a2, l2, f2);
                    d2.return = a2;
                    a2 = d2;
                    break a;
                  }
                  c(a2, l2);
                  break;
                } else b(a2, l2);
                l2 = l2.sibling;
              }
              f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
            }
            return g(a2);
          case wa:
            a: {
              for (l2 = f2.key; null !== d2; ) {
                if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                  c(a2, d2.sibling);
                  d2 = e(d2, f2.children || []);
                  d2.return = a2;
                  a2 = d2;
                  break a;
                } else {
                  c(a2, d2);
                  break;
                }
                else b(a2, d2);
                d2 = d2.sibling;
              }
              d2 = Sg(f2, a2.mode, h2);
              d2.return = a2;
              a2 = d2;
            }
            return g(a2);
          case Ha:
            return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
        }
        if (eb(f2)) return n(a2, d2, f2, h2);
        if (Ka(f2)) return t(a2, d2, f2, h2);
        Mg(a2, f2);
      }
      return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
    }
    return J;
  }
  var Ug = Og(true), Vg = Og(false), Wg = Uf(null), Xg = null, Yg = null, Zg = null;
  function $g() {
    Zg = Yg = Xg = null;
  }
  function ah(a) {
    var b = Wg.current;
    E(Wg);
    a._currentValue = b;
  }
  function bh(a, b, c) {
    for (; null !== a; ) {
      var d = a.alternate;
      (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
      if (a === c) break;
      a = a.return;
    }
  }
  function ch(a, b) {
    Xg = a;
    Zg = Yg = null;
    a = a.dependencies;
    null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
  }
  function eh(a) {
    var b = a._currentValue;
    if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
      if (null === Xg) throw Error(p(308));
      Yg = a;
      Xg.dependencies = { lanes: 0, firstContext: a };
    } else Yg = Yg.next = a;
    return b;
  }
  var fh = null;
  function gh(a) {
    null === fh ? fh = [a] : fh.push(a);
  }
  function hh(a, b, c, d) {
    var e = b.interleaved;
    null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
    b.interleaved = c;
    return ih(a, d);
  }
  function ih(a, b) {
    a.lanes |= b;
    var c = a.alternate;
    null !== c && (c.lanes |= b);
    c = a;
    for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
    return 3 === c.tag ? c.stateNode : null;
  }
  var jh = false;
  function kh(a) {
    a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function lh(a, b) {
    a = a.updateQueue;
    b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
  }
  function mh(a, b) {
    return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
  }
  function nh(a, b, c) {
    var d = a.updateQueue;
    if (null === d) return null;
    d = d.shared;
    if (0 !== (K & 2)) {
      var e = d.pending;
      null === e ? b.next = b : (b.next = e.next, e.next = b);
      d.pending = b;
      return ih(a, c);
    }
    e = d.interleaved;
    null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
    d.interleaved = b;
    return ih(a, c);
  }
  function oh(a, b, c) {
    b = b.updateQueue;
    if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
      var d = b.lanes;
      d &= a.pendingLanes;
      c |= d;
      b.lanes = c;
      Cc(a, c);
    }
  }
  function ph(a, b) {
    var c = a.updateQueue, d = a.alternate;
    if (null !== d && (d = d.updateQueue, c === d)) {
      var e = null, f = null;
      c = c.firstBaseUpdate;
      if (null !== c) {
        do {
          var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
          null === f ? e = f = g : f = f.next = g;
          c = c.next;
        } while (null !== c);
        null === f ? e = f = b : f = f.next = b;
      } else e = f = b;
      c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
      a.updateQueue = c;
      return;
    }
    a = c.lastBaseUpdate;
    null === a ? c.firstBaseUpdate = b : a.next = b;
    c.lastBaseUpdate = b;
  }
  function qh(a, b, c, d) {
    var e = a.updateQueue;
    jh = false;
    var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
    if (null !== h) {
      e.shared.pending = null;
      var k = h, l = k.next;
      k.next = null;
      null === g ? f = l : g.next = l;
      g = k;
      var m = a.alternate;
      null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
    }
    if (null !== f) {
      var q = e.baseState;
      g = 0;
      m = l = k = null;
      h = f;
      do {
        var r = h.lane, y = h.eventTime;
        if ((d & r) === r) {
          null !== m && (m = m.next = {
            eventTime: y,
            lane: 0,
            tag: h.tag,
            payload: h.payload,
            callback: h.callback,
            next: null
          });
          a: {
            var n = a, t = h;
            r = b;
            y = c;
            switch (t.tag) {
              case 1:
                n = t.payload;
                if ("function" === typeof n) {
                  q = n.call(y, q, r);
                  break a;
                }
                q = n;
                break a;
              case 3:
                n.flags = n.flags & -65537 | 128;
              case 0:
                n = t.payload;
                r = "function" === typeof n ? n.call(y, q, r) : n;
                if (null === r || void 0 === r) break a;
                q = A({}, q, r);
                break a;
              case 2:
                jh = true;
            }
          }
          null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
        } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
        h = h.next;
        if (null === h) if (h = e.shared.pending, null === h) break;
        else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
      } while (1);
      null === m && (k = q);
      e.baseState = k;
      e.firstBaseUpdate = l;
      e.lastBaseUpdate = m;
      b = e.shared.interleaved;
      if (null !== b) {
        e = b;
        do
          g |= e.lane, e = e.next;
        while (e !== b);
      } else null === f && (e.shared.lanes = 0);
      rh |= g;
      a.lanes = g;
      a.memoizedState = q;
    }
  }
  function sh(a, b, c) {
    a = b.effects;
    b.effects = null;
    if (null !== a) for (b = 0; b < a.length; b++) {
      var d = a[b], e = d.callback;
      if (null !== e) {
        d.callback = null;
        d = c;
        if ("function" !== typeof e) throw Error(p(191, e));
        e.call(d);
      }
    }
  }
  var th = {}, uh = Uf(th), vh = Uf(th), wh = Uf(th);
  function xh(a) {
    if (a === th) throw Error(p(174));
    return a;
  }
  function yh(a, b) {
    G(wh, b);
    G(vh, a);
    G(uh, th);
    a = b.nodeType;
    switch (a) {
      case 9:
      case 11:
        b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
        break;
      default:
        a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
    }
    E(uh);
    G(uh, b);
  }
  function zh() {
    E(uh);
    E(vh);
    E(wh);
  }
  function Ah(a) {
    xh(wh.current);
    var b = xh(uh.current);
    var c = lb(b, a.type);
    b !== c && (G(vh, a), G(uh, c));
  }
  function Bh(a) {
    vh.current === a && (E(uh), E(vh));
  }
  var L = Uf(0);
  function Ch(a) {
    for (var b = a; null !== b; ) {
      if (13 === b.tag) {
        var c = b.memoizedState;
        if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
      } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
        if (0 !== (b.flags & 128)) return b;
      } else if (null !== b.child) {
        b.child.return = b;
        b = b.child;
        continue;
      }
      if (b === a) break;
      for (; null === b.sibling; ) {
        if (null === b.return || b.return === a) return null;
        b = b.return;
      }
      b.sibling.return = b.return;
      b = b.sibling;
    }
    return null;
  }
  var Dh = [];
  function Eh() {
    for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
    Dh.length = 0;
  }
  var Fh = ua.ReactCurrentDispatcher, Gh = ua.ReactCurrentBatchConfig, Hh = 0, M = null, N = null, O = null, Ih = false, Jh = false, Kh = 0, Lh = 0;
  function P() {
    throw Error(p(321));
  }
  function Mh(a, b) {
    if (null === b) return false;
    for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
    return true;
  }
  function Nh(a, b, c, d, e, f) {
    Hh = f;
    M = b;
    b.memoizedState = null;
    b.updateQueue = null;
    b.lanes = 0;
    Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
    a = c(d, e);
    if (Jh) {
      f = 0;
      do {
        Jh = false;
        Kh = 0;
        if (25 <= f) throw Error(p(301));
        f += 1;
        O = N = null;
        b.updateQueue = null;
        Fh.current = Qh;
        a = c(d, e);
      } while (Jh);
    }
    Fh.current = Rh;
    b = null !== N && null !== N.next;
    Hh = 0;
    O = N = M = null;
    Ih = false;
    if (b) throw Error(p(300));
    return a;
  }
  function Sh() {
    var a = 0 !== Kh;
    Kh = 0;
    return a;
  }
  function Th() {
    var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    null === O ? M.memoizedState = O = a : O = O.next = a;
    return O;
  }
  function Uh() {
    if (null === N) {
      var a = M.alternate;
      a = null !== a ? a.memoizedState : null;
    } else a = N.next;
    var b = null === O ? M.memoizedState : O.next;
    if (null !== b) O = b, N = a;
    else {
      if (null === a) throw Error(p(310));
      N = a;
      a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
      null === O ? M.memoizedState = O = a : O = O.next = a;
    }
    return O;
  }
  function Vh(a, b) {
    return "function" === typeof b ? b(a) : b;
  }
  function Wh(a) {
    var b = Uh(), c = b.queue;
    if (null === c) throw Error(p(311));
    c.lastRenderedReducer = a;
    var d = N, e = d.baseQueue, f = c.pending;
    if (null !== f) {
      if (null !== e) {
        var g = e.next;
        e.next = f.next;
        f.next = g;
      }
      d.baseQueue = e = f;
      c.pending = null;
    }
    if (null !== e) {
      f = e.next;
      d = d.baseState;
      var h = g = null, k = null, l = f;
      do {
        var m = l.lane;
        if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
        else {
          var q = {
            lane: m,
            action: l.action,
            hasEagerState: l.hasEagerState,
            eagerState: l.eagerState,
            next: null
          };
          null === k ? (h = k = q, g = d) : k = k.next = q;
          M.lanes |= m;
          rh |= m;
        }
        l = l.next;
      } while (null !== l && l !== f);
      null === k ? g = d : k.next = h;
      He(d, b.memoizedState) || (dh = true);
      b.memoizedState = d;
      b.baseState = g;
      b.baseQueue = k;
      c.lastRenderedState = d;
    }
    a = c.interleaved;
    if (null !== a) {
      e = a;
      do
        f = e.lane, M.lanes |= f, rh |= f, e = e.next;
      while (e !== a);
    } else null === e && (c.lanes = 0);
    return [b.memoizedState, c.dispatch];
  }
  function Xh(a) {
    var b = Uh(), c = b.queue;
    if (null === c) throw Error(p(311));
    c.lastRenderedReducer = a;
    var d = c.dispatch, e = c.pending, f = b.memoizedState;
    if (null !== e) {
      c.pending = null;
      var g = e = e.next;
      do
        f = a(f, g.action), g = g.next;
      while (g !== e);
      He(f, b.memoizedState) || (dh = true);
      b.memoizedState = f;
      null === b.baseQueue && (b.baseState = f);
      c.lastRenderedState = f;
    }
    return [f, d];
  }
  function Yh() {
  }
  function Zh(a, b) {
    var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
    f && (d.memoizedState = e, dh = true);
    d = d.queue;
    $h(ai.bind(null, c, d, a), [a]);
    if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
      c.flags |= 2048;
      bi(9, ci.bind(null, c, d, e, b), void 0, null);
      if (null === Q) throw Error(p(349));
      0 !== (Hh & 30) || di(c, b, e);
    }
    return e;
  }
  function di(a, b, c) {
    a.flags |= 16384;
    a = { getSnapshot: b, value: c };
    b = M.updateQueue;
    null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
  }
  function ci(a, b, c, d) {
    b.value = c;
    b.getSnapshot = d;
    ei(b) && fi(a);
  }
  function ai(a, b, c) {
    return c(function() {
      ei(b) && fi(a);
    });
  }
  function ei(a) {
    var b = a.getSnapshot;
    a = a.value;
    try {
      var c = b();
      return !He(a, c);
    } catch (d) {
      return true;
    }
  }
  function fi(a) {
    var b = ih(a, 1);
    null !== b && gi(b, a, 1, -1);
  }
  function hi(a) {
    var b = Th();
    "function" === typeof a && (a = a());
    b.memoizedState = b.baseState = a;
    a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
    b.queue = a;
    a = a.dispatch = ii.bind(null, M, a);
    return [b.memoizedState, a];
  }
  function bi(a, b, c, d) {
    a = { tag: a, create: b, destroy: c, deps: d, next: null };
    b = M.updateQueue;
    null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
    return a;
  }
  function ji() {
    return Uh().memoizedState;
  }
  function ki(a, b, c, d) {
    var e = Th();
    M.flags |= a;
    e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
  }
  function li(a, b, c, d) {
    var e = Uh();
    d = void 0 === d ? null : d;
    var f = void 0;
    if (null !== N) {
      var g = N.memoizedState;
      f = g.destroy;
      if (null !== d && Mh(d, g.deps)) {
        e.memoizedState = bi(b, c, f, d);
        return;
      }
    }
    M.flags |= a;
    e.memoizedState = bi(1 | b, c, f, d);
  }
  function mi(a, b) {
    return ki(8390656, 8, a, b);
  }
  function $h(a, b) {
    return li(2048, 8, a, b);
  }
  function ni(a, b) {
    return li(4, 2, a, b);
  }
  function oi(a, b) {
    return li(4, 4, a, b);
  }
  function pi(a, b) {
    if ("function" === typeof b) return a = a(), b(a), function() {
      b(null);
    };
    if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
      b.current = null;
    };
  }
  function qi(a, b, c) {
    c = null !== c && void 0 !== c ? c.concat([a]) : null;
    return li(4, 4, pi.bind(null, b, a), c);
  }
  function ri() {
  }
  function si(a, b) {
    var c = Uh();
    b = void 0 === b ? null : b;
    var d = c.memoizedState;
    if (null !== d && null !== b && Mh(b, d[1])) return d[0];
    c.memoizedState = [a, b];
    return a;
  }
  function ti(a, b) {
    var c = Uh();
    b = void 0 === b ? null : b;
    var d = c.memoizedState;
    if (null !== d && null !== b && Mh(b, d[1])) return d[0];
    a = a();
    c.memoizedState = [a, b];
    return a;
  }
  function ui(a, b, c) {
    if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
    He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
    return b;
  }
  function vi(a, b) {
    var c = C;
    C = 0 !== c && 4 > c ? c : 4;
    a(true);
    var d = Gh.transition;
    Gh.transition = {};
    try {
      a(false), b();
    } finally {
      C = c, Gh.transition = d;
    }
  }
  function wi() {
    return Uh().memoizedState;
  }
  function xi(a, b, c) {
    var d = yi(a);
    c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
    if (zi(a)) Ai(b, c);
    else if (c = hh(a, b, c, d), null !== c) {
      var e = R();
      gi(c, a, d, e);
      Bi(c, b, d);
    }
  }
  function ii(a, b, c) {
    var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
    if (zi(a)) Ai(b, e);
    else {
      var f = a.alternate;
      if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
        var g = b.lastRenderedState, h = f(g, c);
        e.hasEagerState = true;
        e.eagerState = h;
        if (He(h, g)) {
          var k = b.interleaved;
          null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
          b.interleaved = e;
          return;
        }
      } catch (l) {
      } finally {
      }
      c = hh(a, b, e, d);
      null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
    }
  }
  function zi(a) {
    var b = a.alternate;
    return a === M || null !== b && b === M;
  }
  function Ai(a, b) {
    Jh = Ih = true;
    var c = a.pending;
    null === c ? b.next = b : (b.next = c.next, c.next = b);
    a.pending = b;
  }
  function Bi(a, b, c) {
    if (0 !== (c & 4194240)) {
      var d = b.lanes;
      d &= a.pendingLanes;
      c |= d;
      b.lanes = c;
      Cc(a, c);
    }
  }
  var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false }, Oh = { readContext: eh, useCallback: function(a, b) {
    Th().memoizedState = [a, void 0 === b ? null : b];
    return a;
  }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
    c = null !== c && void 0 !== c ? c.concat([a]) : null;
    return ki(
      4194308,
      4,
      pi.bind(null, b, a),
      c
    );
  }, useLayoutEffect: function(a, b) {
    return ki(4194308, 4, a, b);
  }, useInsertionEffect: function(a, b) {
    return ki(4, 2, a, b);
  }, useMemo: function(a, b) {
    var c = Th();
    b = void 0 === b ? null : b;
    a = a();
    c.memoizedState = [a, b];
    return a;
  }, useReducer: function(a, b, c) {
    var d = Th();
    b = void 0 !== c ? c(b) : b;
    d.memoizedState = d.baseState = b;
    a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
    d.queue = a;
    a = a.dispatch = xi.bind(null, M, a);
    return [d.memoizedState, a];
  }, useRef: function(a) {
    var b = Th();
    a = { current: a };
    return b.memoizedState = a;
  }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
    return Th().memoizedState = a;
  }, useTransition: function() {
    var a = hi(false), b = a[0];
    a = vi.bind(null, a[1]);
    Th().memoizedState = a;
    return [b, a];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(a, b, c) {
    var d = M, e = Th();
    if (I) {
      if (void 0 === c) throw Error(p(407));
      c = c();
    } else {
      c = b();
      if (null === Q) throw Error(p(349));
      0 !== (Hh & 30) || di(d, b, c);
    }
    e.memoizedState = c;
    var f = { value: c, getSnapshot: b };
    e.queue = f;
    mi(ai.bind(
      null,
      d,
      f,
      a
    ), [a]);
    d.flags |= 2048;
    bi(9, ci.bind(null, d, f, c, b), void 0, null);
    return c;
  }, useId: function() {
    var a = Th(), b = Q.identifierPrefix;
    if (I) {
      var c = sg;
      var d = rg;
      c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
      b = ":" + b + "R" + c;
      c = Kh++;
      0 < c && (b += "H" + c.toString(32));
      b += ":";
    } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
    return a.memoizedState = b;
  }, unstable_isNewReconciler: false }, Ph = {
    readContext: eh,
    useCallback: si,
    useContext: eh,
    useEffect: $h,
    useImperativeHandle: qi,
    useInsertionEffect: ni,
    useLayoutEffect: oi,
    useMemo: ti,
    useReducer: Wh,
    useRef: ji,
    useState: function() {
      return Wh(Vh);
    },
    useDebugValue: ri,
    useDeferredValue: function(a) {
      var b = Uh();
      return ui(b, N.memoizedState, a);
    },
    useTransition: function() {
      var a = Wh(Vh)[0], b = Uh().memoizedState;
      return [a, b];
    },
    useMutableSource: Yh,
    useSyncExternalStore: Zh,
    useId: wi,
    unstable_isNewReconciler: false
  }, Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
    return Xh(Vh);
  }, useDebugValue: ri, useDeferredValue: function(a) {
    var b = Uh();
    return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
  }, useTransition: function() {
    var a = Xh(Vh)[0], b = Uh().memoizedState;
    return [a, b];
  }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
  function Ci(a, b) {
    if (a && a.defaultProps) {
      b = A({}, b);
      a = a.defaultProps;
      for (var c in a) void 0 === b[c] && (b[c] = a[c]);
      return b;
    }
    return b;
  }
  function Di(a, b, c, d) {
    b = a.memoizedState;
    c = c(d, b);
    c = null === c || void 0 === c ? b : A({}, b, c);
    a.memoizedState = c;
    0 === a.lanes && (a.updateQueue.baseState = c);
  }
  var Ei = { isMounted: function(a) {
    return (a = a._reactInternals) ? Vb(a) === a : false;
  }, enqueueSetState: function(a, b, c) {
    a = a._reactInternals;
    var d = R(), e = yi(a), f = mh(d, e);
    f.payload = b;
    void 0 !== c && null !== c && (f.callback = c);
    b = nh(a, f, e);
    null !== b && (gi(b, a, e, d), oh(b, a, e));
  }, enqueueReplaceState: function(a, b, c) {
    a = a._reactInternals;
    var d = R(), e = yi(a), f = mh(d, e);
    f.tag = 1;
    f.payload = b;
    void 0 !== c && null !== c && (f.callback = c);
    b = nh(a, f, e);
    null !== b && (gi(b, a, e, d), oh(b, a, e));
  }, enqueueForceUpdate: function(a, b) {
    a = a._reactInternals;
    var c = R(), d = yi(a), e = mh(c, d);
    e.tag = 2;
    void 0 !== b && null !== b && (e.callback = b);
    b = nh(a, e, d);
    null !== b && (gi(b, a, d, c), oh(b, a, d));
  } };
  function Fi(a, b, c, d, e, f, g) {
    a = a.stateNode;
    return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
  }
  function Gi(a, b, c) {
    var d = false, e = Vf;
    var f = b.contextType;
    "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
    b = new b(c, f);
    a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
    b.updater = Ei;
    a.stateNode = b;
    b._reactInternals = a;
    d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
    return b;
  }
  function Hi(a, b, c, d) {
    a = b.state;
    "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
    "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
    b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
  }
  function Ii(a, b, c, d) {
    var e = a.stateNode;
    e.props = c;
    e.state = a.memoizedState;
    e.refs = {};
    kh(a);
    var f = b.contextType;
    "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
    e.state = a.memoizedState;
    f = b.getDerivedStateFromProps;
    "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
    "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
    "function" === typeof e.componentDidMount && (a.flags |= 4194308);
  }
  function Ji(a, b) {
    try {
      var c = "", d = b;
      do
        c += Pa(d), d = d.return;
      while (d);
      var e = c;
    } catch (f) {
      e = "\nError generating stack: " + f.message + "\n" + f.stack;
    }
    return { value: a, source: b, stack: e, digest: null };
  }
  function Ki(a, b, c) {
    return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
  }
  function Li(a, b) {
    try {
      console.error(b.value);
    } catch (c) {
      setTimeout(function() {
        throw c;
      });
    }
  }
  var Mi = "function" === typeof WeakMap ? WeakMap : Map;
  function Ni(a, b, c) {
    c = mh(-1, c);
    c.tag = 3;
    c.payload = { element: null };
    var d = b.value;
    c.callback = function() {
      Oi || (Oi = true, Pi = d);
      Li(a, b);
    };
    return c;
  }
  function Qi(a, b, c) {
    c = mh(-1, c);
    c.tag = 3;
    var d = a.type.getDerivedStateFromError;
    if ("function" === typeof d) {
      var e = b.value;
      c.payload = function() {
        return d(e);
      };
      c.callback = function() {
        Li(a, b);
      };
    }
    var f = a.stateNode;
    null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
      Li(a, b);
      "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
      var c2 = b.stack;
      this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
    });
    return c;
  }
  function Si(a, b, c) {
    var d = a.pingCache;
    if (null === d) {
      d = a.pingCache = new Mi();
      var e = /* @__PURE__ */ new Set();
      d.set(b, e);
    } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
    e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
  }
  function Ui(a) {
    do {
      var b;
      if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
      if (b) return a;
      a = a.return;
    } while (null !== a);
    return null;
  }
  function Vi(a, b, c, d, e) {
    if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
    a.flags |= 65536;
    a.lanes = e;
    return a;
  }
  var Wi = ua.ReactCurrentOwner, dh = false;
  function Xi(a, b, c, d) {
    b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
  }
  function Yi(a, b, c, d, e) {
    c = c.render;
    var f = b.ref;
    ch(b, e);
    d = Nh(a, b, c, d, f, e);
    c = Sh();
    if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
    I && c && vg(b);
    b.flags |= 1;
    Xi(a, b, d, e);
    return b.child;
  }
  function $i(a, b, c, d, e) {
    if (null === a) {
      var f = c.type;
      if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
      a = Rg(c.type, null, d, b, b.mode, e);
      a.ref = b.ref;
      a.return = b;
      return b.child = a;
    }
    f = a.child;
    if (0 === (a.lanes & e)) {
      var g = f.memoizedProps;
      c = c.compare;
      c = null !== c ? c : Ie;
      if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
    }
    b.flags |= 1;
    a = Pg(f, d);
    a.ref = b.ref;
    a.return = b;
    return b.child = a;
  }
  function bj(a, b, c, d, e) {
    if (null !== a) {
      var f = a.memoizedProps;
      if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
      else return b.lanes = a.lanes, Zi(a, b, e);
    }
    return cj(a, b, c, d, e);
  }
  function dj(a, b, c) {
    var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
    if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
    else {
      if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
      b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
      d = null !== f ? f.baseLanes : c;
      G(ej, fj);
      fj |= d;
    }
    else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
    Xi(a, b, e, c);
    return b.child;
  }
  function gj(a, b) {
    var c = b.ref;
    if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
  }
  function cj(a, b, c, d, e) {
    var f = Zf(c) ? Xf : H.current;
    f = Yf(b, f);
    ch(b, e);
    c = Nh(a, b, c, d, f, e);
    d = Sh();
    if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
    I && d && vg(b);
    b.flags |= 1;
    Xi(a, b, c, e);
    return b.child;
  }
  function hj(a, b, c, d, e) {
    if (Zf(c)) {
      var f = true;
      cg(b);
    } else f = false;
    ch(b, e);
    if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
    else if (null === a) {
      var g = b.stateNode, h = b.memoizedProps;
      g.props = h;
      var k = g.context, l = c.contextType;
      "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
      var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
      q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
      jh = false;
      var r = b.memoizedState;
      g.state = r;
      qh(b, d, g, e);
      k = b.memoizedState;
      h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
    } else {
      g = b.stateNode;
      lh(a, b);
      h = b.memoizedProps;
      l = b.type === b.elementType ? h : Ci(b.type, h);
      g.props = l;
      q = b.pendingProps;
      r = g.context;
      k = c.contextType;
      "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
      var y = c.getDerivedStateFromProps;
      (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
      jh = false;
      r = b.memoizedState;
      g.state = r;
      qh(b, d, g, e);
      var n = b.memoizedState;
      h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
    }
    return jj(a, b, c, d, f, e);
  }
  function jj(a, b, c, d, e, f) {
    gj(a, b);
    var g = 0 !== (b.flags & 128);
    if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
    d = b.stateNode;
    Wi.current = b;
    var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
    b.flags |= 1;
    null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
    b.memoizedState = d.state;
    e && dg(b, c, true);
    return b.child;
  }
  function kj(a) {
    var b = a.stateNode;
    b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
    yh(a, b.containerInfo);
  }
  function lj(a, b, c, d, e) {
    Ig();
    Jg(e);
    b.flags |= 256;
    Xi(a, b, c, d);
    return b.child;
  }
  var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
  function nj(a) {
    return { baseLanes: a, cachePool: null, transitions: null };
  }
  function oj(a, b, c) {
    var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
    (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
    if (h) f = true, b.flags &= -129;
    else if (null === a || null !== a.memoizedState) e |= 1;
    G(L, e & 1);
    if (null === a) {
      Eg(b);
      a = b.memoizedState;
      if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
      g = d.children;
      a = d.fallback;
      return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
    }
    e = a.memoizedState;
    if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
    if (f) {
      f = d.fallback;
      g = b.mode;
      e = a.child;
      h = e.sibling;
      var k = { mode: "hidden", children: d.children };
      0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
      null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
      f.return = b;
      d.return = b;
      d.sibling = f;
      b.child = d;
      d = f;
      f = b.child;
      g = a.child.memoizedState;
      g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
      f.memoizedState = g;
      f.childLanes = a.childLanes & ~c;
      b.memoizedState = mj;
      return d;
    }
    f = a.child;
    a = f.sibling;
    d = Pg(f, { mode: "visible", children: d.children });
    0 === (b.mode & 1) && (d.lanes = c);
    d.return = b;
    d.sibling = null;
    null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
    b.child = d;
    b.memoizedState = null;
    return d;
  }
  function qj(a, b) {
    b = pj({ mode: "visible", children: b }, a.mode, 0, null);
    b.return = a;
    return a.child = b;
  }
  function sj(a, b, c, d) {
    null !== d && Jg(d);
    Ug(b, a.child, null, c);
    a = qj(b, b.pendingProps.children);
    a.flags |= 2;
    b.memoizedState = null;
    return a;
  }
  function rj(a, b, c, d, e, f, g) {
    if (c) {
      if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
      if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
      f = d.fallback;
      e = b.mode;
      d = pj({ mode: "visible", children: d.children }, e, 0, null);
      f = Tg(f, e, g, null);
      f.flags |= 2;
      d.return = b;
      f.return = b;
      d.sibling = f;
      b.child = d;
      0 !== (b.mode & 1) && Ug(b, a.child, null, g);
      b.child.memoizedState = nj(g);
      b.memoizedState = mj;
      return f;
    }
    if (0 === (b.mode & 1)) return sj(a, b, g, null);
    if ("$!" === e.data) {
      d = e.nextSibling && e.nextSibling.dataset;
      if (d) var h = d.dgst;
      d = h;
      f = Error(p(419));
      d = Ki(f, d, void 0);
      return sj(a, b, g, d);
    }
    h = 0 !== (g & a.childLanes);
    if (dh || h) {
      d = Q;
      if (null !== d) {
        switch (g & -g) {
          case 4:
            e = 2;
            break;
          case 16:
            e = 8;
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
            e = 32;
            break;
          case 536870912:
            e = 268435456;
            break;
          default:
            e = 0;
        }
        e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
        0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
      }
      tj();
      d = Ki(Error(p(421)));
      return sj(a, b, g, d);
    }
    if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
    a = f.treeContext;
    yg = Lf(e.nextSibling);
    xg = b;
    I = true;
    zg = null;
    null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
    b = qj(b, d.children);
    b.flags |= 4096;
    return b;
  }
  function vj(a, b, c) {
    a.lanes |= b;
    var d = a.alternate;
    null !== d && (d.lanes |= b);
    bh(a.return, b, c);
  }
  function wj(a, b, c, d, e) {
    var f = a.memoizedState;
    null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
  }
  function xj(a, b, c) {
    var d = b.pendingProps, e = d.revealOrder, f = d.tail;
    Xi(a, b, d.children, c);
    d = L.current;
    if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
    else {
      if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
        if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
        else if (19 === a.tag) vj(a, c, b);
        else if (null !== a.child) {
          a.child.return = a;
          a = a.child;
          continue;
        }
        if (a === b) break a;
        for (; null === a.sibling; ) {
          if (null === a.return || a.return === b) break a;
          a = a.return;
        }
        a.sibling.return = a.return;
        a = a.sibling;
      }
      d &= 1;
    }
    G(L, d);
    if (0 === (b.mode & 1)) b.memoizedState = null;
    else switch (e) {
      case "forwards":
        c = b.child;
        for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
        c = e;
        null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
        wj(b, false, e, c, f);
        break;
      case "backwards":
        c = null;
        e = b.child;
        for (b.child = null; null !== e; ) {
          a = e.alternate;
          if (null !== a && null === Ch(a)) {
            b.child = e;
            break;
          }
          a = e.sibling;
          e.sibling = c;
          c = e;
          e = a;
        }
        wj(b, true, c, null, f);
        break;
      case "together":
        wj(b, false, null, null, void 0);
        break;
      default:
        b.memoizedState = null;
    }
    return b.child;
  }
  function ij(a, b) {
    0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
  }
  function Zi(a, b, c) {
    null !== a && (b.dependencies = a.dependencies);
    rh |= b.lanes;
    if (0 === (c & b.childLanes)) return null;
    if (null !== a && b.child !== a.child) throw Error(p(153));
    if (null !== b.child) {
      a = b.child;
      c = Pg(a, a.pendingProps);
      b.child = c;
      for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
      c.sibling = null;
    }
    return b.child;
  }
  function yj(a, b, c) {
    switch (b.tag) {
      case 3:
        kj(b);
        Ig();
        break;
      case 5:
        Ah(b);
        break;
      case 1:
        Zf(b.type) && cg(b);
        break;
      case 4:
        yh(b, b.stateNode.containerInfo);
        break;
      case 10:
        var d = b.type._context, e = b.memoizedProps.value;
        G(Wg, d._currentValue);
        d._currentValue = e;
        break;
      case 13:
        d = b.memoizedState;
        if (null !== d) {
          if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
          if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
          G(L, L.current & 1);
          a = Zi(a, b, c);
          return null !== a ? a.sibling : null;
        }
        G(L, L.current & 1);
        break;
      case 19:
        d = 0 !== (c & b.childLanes);
        if (0 !== (a.flags & 128)) {
          if (d) return xj(a, b, c);
          b.flags |= 128;
        }
        e = b.memoizedState;
        null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
        G(L, L.current);
        if (d) break;
        else return null;
      case 22:
      case 23:
        return b.lanes = 0, dj(a, b, c);
    }
    return Zi(a, b, c);
  }
  var zj, Aj, Bj, Cj;
  zj = function(a, b) {
    for (var c = b.child; null !== c; ) {
      if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
      else if (4 !== c.tag && null !== c.child) {
        c.child.return = c;
        c = c.child;
        continue;
      }
      if (c === b) break;
      for (; null === c.sibling; ) {
        if (null === c.return || c.return === b) return;
        c = c.return;
      }
      c.sibling.return = c.return;
      c = c.sibling;
    }
  };
  Aj = function() {
  };
  Bj = function(a, b, c, d) {
    var e = a.memoizedProps;
    if (e !== d) {
      a = b.stateNode;
      xh(uh.current);
      var f = null;
      switch (c) {
        case "input":
          e = Ya(a, e);
          d = Ya(a, d);
          f = [];
          break;
        case "select":
          e = A({}, e, { value: void 0 });
          d = A({}, d, { value: void 0 });
          f = [];
          break;
        case "textarea":
          e = gb(a, e);
          d = gb(a, d);
          f = [];
          break;
        default:
          "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
      }
      ub(c, d);
      var g;
      c = null;
      for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
        var h = e[l];
        for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
      } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
      for (l in d) {
        var k = d[l];
        h = null != e ? e[l] : void 0;
        if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
          for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
          for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
        } else c || (f || (f = []), f.push(
          l,
          c
        )), c = k;
        else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
      }
      c && (f = f || []).push("style", c);
      var l = f;
      if (b.updateQueue = l) b.flags |= 4;
    }
  };
  Cj = function(a, b, c, d) {
    c !== d && (b.flags |= 4);
  };
  function Dj(a, b) {
    if (!I) switch (a.tailMode) {
      case "hidden":
        b = a.tail;
        for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
        null === c ? a.tail = null : c.sibling = null;
        break;
      case "collapsed":
        c = a.tail;
        for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
        null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
    }
  }
  function S(a) {
    var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
    if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
    else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
    a.subtreeFlags |= d;
    a.childLanes = c;
    return b;
  }
  function Ej(a, b, c) {
    var d = b.pendingProps;
    wg(b);
    switch (b.tag) {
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
        return S(b), null;
      case 1:
        return Zf(b.type) && $f(), S(b), null;
      case 3:
        d = b.stateNode;
        zh();
        E(Wf);
        E(H);
        Eh();
        d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
        if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
        Aj(a, b);
        S(b);
        return null;
      case 5:
        Bh(b);
        var e = xh(wh.current);
        c = b.type;
        if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
        else {
          if (!d) {
            if (null === b.stateNode) throw Error(p(166));
            S(b);
            return null;
          }
          a = xh(uh.current);
          if (Gg(b)) {
            d = b.stateNode;
            c = b.type;
            var f = b.memoizedProps;
            d[Of] = b;
            d[Pf] = f;
            a = 0 !== (b.mode & 1);
            switch (c) {
              case "dialog":
                D("cancel", d);
                D("close", d);
                break;
              case "iframe":
              case "object":
              case "embed":
                D("load", d);
                break;
              case "video":
              case "audio":
                for (e = 0; e < lf.length; e++) D(lf[e], d);
                break;
              case "source":
                D("error", d);
                break;
              case "img":
              case "image":
              case "link":
                D(
                  "error",
                  d
                );
                D("load", d);
                break;
              case "details":
                D("toggle", d);
                break;
              case "input":
                Za(d, f);
                D("invalid", d);
                break;
              case "select":
                d._wrapperState = { wasMultiple: !!f.multiple };
                D("invalid", d);
                break;
              case "textarea":
                hb(d, f), D("invalid", d);
            }
            ub(c, f);
            e = null;
            for (var g in f) if (f.hasOwnProperty(g)) {
              var h = f[g];
              "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                d.textContent,
                h,
                a
              ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
            }
            switch (c) {
              case "input":
                Va(d);
                db(d, f, true);
                break;
              case "textarea":
                Va(d);
                jb(d);
                break;
              case "select":
              case "option":
                break;
              default:
                "function" === typeof f.onClick && (d.onclick = Bf);
            }
            d = e;
            b.updateQueue = d;
            null !== d && (b.flags |= 4);
          } else {
            g = 9 === e.nodeType ? e : e.ownerDocument;
            "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
            "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
            a[Of] = b;
            a[Pf] = d;
            zj(a, b, false, false);
            b.stateNode = a;
            a: {
              g = vb(c, d);
              switch (c) {
                case "dialog":
                  D("cancel", a);
                  D("close", a);
                  e = d;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  D("load", a);
                  e = d;
                  break;
                case "video":
                case "audio":
                  for (e = 0; e < lf.length; e++) D(lf[e], a);
                  e = d;
                  break;
                case "source":
                  D("error", a);
                  e = d;
                  break;
                case "img":
                case "image":
                case "link":
                  D(
                    "error",
                    a
                  );
                  D("load", a);
                  e = d;
                  break;
                case "details":
                  D("toggle", a);
                  e = d;
                  break;
                case "input":
                  Za(a, d);
                  e = Ya(a, d);
                  D("invalid", a);
                  break;
                case "option":
                  e = d;
                  break;
                case "select":
                  a._wrapperState = { wasMultiple: !!d.multiple };
                  e = A({}, d, { value: void 0 });
                  D("invalid", a);
                  break;
                case "textarea":
                  hb(a, d);
                  e = gb(a, d);
                  D("invalid", a);
                  break;
                default:
                  e = d;
              }
              ub(c, e);
              h = e;
              for (f in h) if (h.hasOwnProperty(f)) {
                var k = h[f];
                "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
              }
              switch (c) {
                case "input":
                  Va(a);
                  db(a, d, false);
                  break;
                case "textarea":
                  Va(a);
                  jb(a);
                  break;
                case "option":
                  null != d.value && a.setAttribute("value", "" + Sa(d.value));
                  break;
                case "select":
                  a.multiple = !!d.multiple;
                  f = d.value;
                  null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                    a,
                    !!d.multiple,
                    d.defaultValue,
                    true
                  );
                  break;
                default:
                  "function" === typeof e.onClick && (a.onclick = Bf);
              }
              switch (c) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  d = !!d.autoFocus;
                  break a;
                case "img":
                  d = true;
                  break a;
                default:
                  d = false;
              }
            }
            d && (b.flags |= 4);
          }
          null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
        }
        S(b);
        return null;
      case 6:
        if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
        else {
          if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
          c = xh(wh.current);
          xh(uh.current);
          if (Gg(b)) {
            d = b.stateNode;
            c = b.memoizedProps;
            d[Of] = b;
            if (f = d.nodeValue !== c) {
              if (a = xg, null !== a) switch (a.tag) {
                case 3:
                  Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  break;
                case 5:
                  true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
              }
            }
            f && (b.flags |= 4);
          } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
        }
        S(b);
        return null;
      case 13:
        E(L);
        d = b.memoizedState;
        if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
          if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
          else if (f = Gg(b), null !== d && null !== d.dehydrated) {
            if (null === a) {
              if (!f) throw Error(p(318));
              f = b.memoizedState;
              f = null !== f ? f.dehydrated : null;
              if (!f) throw Error(p(317));
              f[Of] = b;
            } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
            S(b);
            f = false;
          } else null !== zg && (Fj(zg), zg = null), f = true;
          if (!f) return b.flags & 65536 ? b : null;
        }
        if (0 !== (b.flags & 128)) return b.lanes = c, b;
        d = null !== d;
        d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
        null !== b.updateQueue && (b.flags |= 4);
        S(b);
        return null;
      case 4:
        return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S(b), null;
      case 10:
        return ah(b.type._context), S(b), null;
      case 17:
        return Zf(b.type) && $f(), S(b), null;
      case 19:
        E(L);
        f = b.memoizedState;
        if (null === f) return S(b), null;
        d = 0 !== (b.flags & 128);
        g = f.rendering;
        if (null === g) if (d) Dj(f, false);
        else {
          if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
            g = Ch(a);
            if (null !== g) {
              b.flags |= 128;
              Dj(f, false);
              d = g.updateQueue;
              null !== d && (b.updateQueue = d, b.flags |= 4);
              b.subtreeFlags = 0;
              d = c;
              for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
              G(L, L.current & 1 | 2);
              return b.child;
            }
            a = a.sibling;
          }
          null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
        }
        else {
          if (!d) if (a = Ch(g), null !== a) {
            if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S(b), null;
          } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
          f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
        }
        if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
        S(b);
        return null;
      case 22:
      case 23:
        return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S(b), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(p(156, b.tag));
  }
  function Ij(a, b) {
    wg(b);
    switch (b.tag) {
      case 1:
        return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
      case 3:
        return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
      case 5:
        return Bh(b), null;
      case 13:
        E(L);
        a = b.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          if (null === b.alternate) throw Error(p(340));
          Ig();
        }
        a = b.flags;
        return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
      case 19:
        return E(L), null;
      case 4:
        return zh(), null;
      case 10:
        return ah(b.type._context), null;
      case 22:
      case 23:
        return Hj(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Jj = false, U = false, Kj = "function" === typeof WeakSet ? WeakSet : Set, V = null;
  function Lj(a, b) {
    var c = a.ref;
    if (null !== c) if ("function" === typeof c) try {
      c(null);
    } catch (d) {
      W(a, b, d);
    }
    else c.current = null;
  }
  function Mj(a, b, c) {
    try {
      c();
    } catch (d) {
      W(a, b, d);
    }
  }
  var Nj = false;
  function Oj(a, b) {
    Cf = dd;
    a = Me();
    if (Ne(a)) {
      if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
      else a: {
        c = (c = a.ownerDocument) && c.defaultView || window;
        var d = c.getSelection && c.getSelection();
        if (d && 0 !== d.rangeCount) {
          c = d.anchorNode;
          var e = d.anchorOffset, f = d.focusNode;
          d = d.focusOffset;
          try {
            c.nodeType, f.nodeType;
          } catch (F) {
            c = null;
            break a;
          }
          var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
          b: for (; ; ) {
            for (var y; ; ) {
              q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
              q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
              3 === q.nodeType && (g += q.nodeValue.length);
              if (null === (y = q.firstChild)) break;
              r = q;
              q = y;
            }
            for (; ; ) {
              if (q === a) break b;
              r === c && ++l === e && (h = g);
              r === f && ++m === d && (k = g);
              if (null !== (y = q.nextSibling)) break;
              q = r;
              r = q.parentNode;
            }
            q = y;
          }
          c = -1 === h || -1 === k ? null : { start: h, end: k };
        } else c = null;
      }
      c = c || { start: 0, end: 0 };
    } else c = null;
    Df = { focusedElem: a, selectionRange: c };
    dd = false;
    for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
    else for (; null !== V; ) {
      b = V;
      try {
        var n = b.alternate;
        if (0 !== (b.flags & 1024)) switch (b.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (null !== n) {
              var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
              x.__reactInternalSnapshotBeforeUpdate = w;
            }
            break;
          case 3:
            var u = b.stateNode.containerInfo;
            1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(p(163));
        }
      } catch (F) {
        W(b, b.return, F);
      }
      a = b.sibling;
      if (null !== a) {
        a.return = b.return;
        V = a;
        break;
      }
      V = b.return;
    }
    n = Nj;
    Nj = false;
    return n;
  }
  function Pj(a, b, c) {
    var d = b.updateQueue;
    d = null !== d ? d.lastEffect : null;
    if (null !== d) {
      var e = d = d.next;
      do {
        if ((e.tag & a) === a) {
          var f = e.destroy;
          e.destroy = void 0;
          void 0 !== f && Mj(b, c, f);
        }
        e = e.next;
      } while (e !== d);
    }
  }
  function Qj(a, b) {
    b = b.updateQueue;
    b = null !== b ? b.lastEffect : null;
    if (null !== b) {
      var c = b = b.next;
      do {
        if ((c.tag & a) === a) {
          var d = c.create;
          c.destroy = d();
        }
        c = c.next;
      } while (c !== b);
    }
  }
  function Rj(a) {
    var b = a.ref;
    if (null !== b) {
      var c = a.stateNode;
      switch (a.tag) {
        case 5:
          a = c;
          break;
        default:
          a = c;
      }
      "function" === typeof b ? b(a) : b.current = a;
    }
  }
  function Sj(a) {
    var b = a.alternate;
    null !== b && (a.alternate = null, Sj(b));
    a.child = null;
    a.deletions = null;
    a.sibling = null;
    5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
    a.stateNode = null;
    a.return = null;
    a.dependencies = null;
    a.memoizedProps = null;
    a.memoizedState = null;
    a.pendingProps = null;
    a.stateNode = null;
    a.updateQueue = null;
  }
  function Tj(a) {
    return 5 === a.tag || 3 === a.tag || 4 === a.tag;
  }
  function Uj(a) {
    a: for (; ; ) {
      for (; null === a.sibling; ) {
        if (null === a.return || Tj(a.return)) return null;
        a = a.return;
      }
      a.sibling.return = a.return;
      for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
        if (a.flags & 2) continue a;
        if (null === a.child || 4 === a.tag) continue a;
        else a.child.return = a, a = a.child;
      }
      if (!(a.flags & 2)) return a.stateNode;
    }
  }
  function Vj(a, b, c) {
    var d = a.tag;
    if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
    else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
  }
  function Wj(a, b, c) {
    var d = a.tag;
    if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
    else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
  }
  var X2 = null, Xj = false;
  function Yj(a, b, c) {
    for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
  }
  function Zj(a, b, c) {
    if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
      lc.onCommitFiberUnmount(kc, c);
    } catch (h) {
    }
    switch (c.tag) {
      case 5:
        U || Lj(c, b);
      case 6:
        var d = X2, e = Xj;
        X2 = null;
        Yj(a, b, c);
        X2 = d;
        Xj = e;
        null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X2.removeChild(c.stateNode));
        break;
      case 18:
        null !== X2 && (Xj ? (a = X2, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X2, c.stateNode));
        break;
      case 4:
        d = X2;
        e = Xj;
        X2 = c.stateNode.containerInfo;
        Xj = true;
        Yj(a, b, c);
        X2 = d;
        Xj = e;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
          e = d = d.next;
          do {
            var f = e, g = f.destroy;
            f = f.tag;
            void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
            e = e.next;
          } while (e !== d);
        }
        Yj(a, b, c);
        break;
      case 1:
        if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
          d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
        } catch (h) {
          W(c, b, h);
        }
        Yj(a, b, c);
        break;
      case 21:
        Yj(a, b, c);
        break;
      case 22:
        c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
        break;
      default:
        Yj(a, b, c);
    }
  }
  function ak(a) {
    var b = a.updateQueue;
    if (null !== b) {
      a.updateQueue = null;
      var c = a.stateNode;
      null === c && (c = a.stateNode = new Kj());
      b.forEach(function(b2) {
        var d = bk.bind(null, a, b2);
        c.has(b2) || (c.add(b2), b2.then(d, d));
      });
    }
  }
  function ck(a, b) {
    var c = b.deletions;
    if (null !== c) for (var d = 0; d < c.length; d++) {
      var e = c[d];
      try {
        var f = a, g = b, h = g;
        a: for (; null !== h; ) {
          switch (h.tag) {
            case 5:
              X2 = h.stateNode;
              Xj = false;
              break a;
            case 3:
              X2 = h.stateNode.containerInfo;
              Xj = true;
              break a;
            case 4:
              X2 = h.stateNode.containerInfo;
              Xj = true;
              break a;
          }
          h = h.return;
        }
        if (null === X2) throw Error(p(160));
        Zj(f, g, e);
        X2 = null;
        Xj = false;
        var k = e.alternate;
        null !== k && (k.return = null);
        e.return = null;
      } catch (l) {
        W(e, b, l);
      }
    }
    if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
  }
  function dk(a, b) {
    var c = a.alternate, d = a.flags;
    switch (a.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        ck(b, a);
        ek(a);
        if (d & 4) {
          try {
            Pj(3, a, a.return), Qj(3, a);
          } catch (t) {
            W(a, a.return, t);
          }
          try {
            Pj(5, a, a.return);
          } catch (t) {
            W(a, a.return, t);
          }
        }
        break;
      case 1:
        ck(b, a);
        ek(a);
        d & 512 && null !== c && Lj(c, c.return);
        break;
      case 5:
        ck(b, a);
        ek(a);
        d & 512 && null !== c && Lj(c, c.return);
        if (a.flags & 32) {
          var e = a.stateNode;
          try {
            ob(e, "");
          } catch (t) {
            W(a, a.return, t);
          }
        }
        if (d & 4 && (e = a.stateNode, null != e)) {
          var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
          a.updateQueue = null;
          if (null !== k) try {
            "input" === h && "radio" === f.type && null != f.name && ab(e, f);
            vb(h, g);
            var l = vb(h, f);
            for (g = 0; g < k.length; g += 2) {
              var m = k[g], q = k[g + 1];
              "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
            }
            switch (h) {
              case "input":
                bb(e, f);
                break;
              case "textarea":
                ib(e, f);
                break;
              case "select":
                var r = e._wrapperState.wasMultiple;
                e._wrapperState.wasMultiple = !!f.multiple;
                var y = f.value;
                null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                  e,
                  !!f.multiple,
                  f.defaultValue,
                  true
                ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
            }
            e[Pf] = f;
          } catch (t) {
            W(a, a.return, t);
          }
        }
        break;
      case 6:
        ck(b, a);
        ek(a);
        if (d & 4) {
          if (null === a.stateNode) throw Error(p(162));
          e = a.stateNode;
          f = a.memoizedProps;
          try {
            e.nodeValue = f;
          } catch (t) {
            W(a, a.return, t);
          }
        }
        break;
      case 3:
        ck(b, a);
        ek(a);
        if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
          bd(b.containerInfo);
        } catch (t) {
          W(a, a.return, t);
        }
        break;
      case 4:
        ck(b, a);
        ek(a);
        break;
      case 13:
        ck(b, a);
        ek(a);
        e = a.child;
        e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
        d & 4 && ak(a);
        break;
      case 22:
        m = null !== c && null !== c.memoizedState;
        a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
        ek(a);
        if (d & 8192) {
          l = null !== a.memoizedState;
          if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
            for (q = V = m; null !== V; ) {
              r = V;
              y = r.child;
              switch (r.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Pj(4, r, r.return);
                  break;
                case 1:
                  Lj(r, r.return);
                  var n = r.stateNode;
                  if ("function" === typeof n.componentWillUnmount) {
                    d = r;
                    c = r.return;
                    try {
                      b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                    } catch (t) {
                      W(d, c, t);
                    }
                  }
                  break;
                case 5:
                  Lj(r, r.return);
                  break;
                case 22:
                  if (null !== r.memoizedState) {
                    gk(q);
                    continue;
                  }
              }
              null !== y ? (y.return = r, V = y) : gk(q);
            }
            m = m.sibling;
          }
          a: for (m = null, q = a; ; ) {
            if (5 === q.tag) {
              if (null === m) {
                m = q;
                try {
                  e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                } catch (t) {
                  W(a, a.return, t);
                }
              }
            } else if (6 === q.tag) {
              if (null === m) try {
                q.stateNode.nodeValue = l ? "" : q.memoizedProps;
              } catch (t) {
                W(a, a.return, t);
              }
            } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
              q.child.return = q;
              q = q.child;
              continue;
            }
            if (q === a) break a;
            for (; null === q.sibling; ) {
              if (null === q.return || q.return === a) break a;
              m === q && (m = null);
              q = q.return;
            }
            m === q && (m = null);
            q.sibling.return = q.return;
            q = q.sibling;
          }
        }
        break;
      case 19:
        ck(b, a);
        ek(a);
        d & 4 && ak(a);
        break;
      case 21:
        break;
      default:
        ck(
          b,
          a
        ), ek(a);
    }
  }
  function ek(a) {
    var b = a.flags;
    if (b & 2) {
      try {
        a: {
          for (var c = a.return; null !== c; ) {
            if (Tj(c)) {
              var d = c;
              break a;
            }
            c = c.return;
          }
          throw Error(p(160));
        }
        switch (d.tag) {
          case 5:
            var e = d.stateNode;
            d.flags & 32 && (ob(e, ""), d.flags &= -33);
            var f = Uj(a);
            Wj(a, f, e);
            break;
          case 3:
          case 4:
            var g = d.stateNode.containerInfo, h = Uj(a);
            Vj(a, h, g);
            break;
          default:
            throw Error(p(161));
        }
      } catch (k) {
        W(a, a.return, k);
      }
      a.flags &= -3;
    }
    b & 4096 && (a.flags &= -4097);
  }
  function hk(a, b, c) {
    V = a;
    ik(a);
  }
  function ik(a, b, c) {
    for (var d = 0 !== (a.mode & 1); null !== V; ) {
      var e = V, f = e.child;
      if (22 === e.tag && d) {
        var g = null !== e.memoizedState || Jj;
        if (!g) {
          var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
          h = Jj;
          var l = U;
          Jj = g;
          if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
          for (; null !== f; ) V = f, ik(f), f = f.sibling;
          V = e;
          Jj = h;
          U = l;
        }
        kk(a);
      } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a);
    }
  }
  function kk(a) {
    for (; null !== V; ) {
      var b = V;
      if (0 !== (b.flags & 8772)) {
        var c = b.alternate;
        try {
          if (0 !== (b.flags & 8772)) switch (b.tag) {
            case 0:
            case 11:
            case 15:
              U || Qj(5, b);
              break;
            case 1:
              var d = b.stateNode;
              if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
              else {
                var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
              }
              var f = b.updateQueue;
              null !== f && sh(b, f, d);
              break;
            case 3:
              var g = b.updateQueue;
              if (null !== g) {
                c = null;
                if (null !== b.child) switch (b.child.tag) {
                  case 5:
                    c = b.child.stateNode;
                    break;
                  case 1:
                    c = b.child.stateNode;
                }
                sh(b, g, c);
              }
              break;
            case 5:
              var h = b.stateNode;
              if (null === c && b.flags & 4) {
                c = h;
                var k = b.memoizedProps;
                switch (b.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    k.autoFocus && c.focus();
                    break;
                  case "img":
                    k.src && (c.src = k.src);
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
              if (null === b.memoizedState) {
                var l = b.alternate;
                if (null !== l) {
                  var m = l.memoizedState;
                  if (null !== m) {
                    var q = m.dehydrated;
                    null !== q && bd(q);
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
              throw Error(p(163));
          }
          U || b.flags & 512 && Rj(b);
        } catch (r) {
          W(b, b.return, r);
        }
      }
      if (b === a) {
        V = null;
        break;
      }
      c = b.sibling;
      if (null !== c) {
        c.return = b.return;
        V = c;
        break;
      }
      V = b.return;
    }
  }
  function gk(a) {
    for (; null !== V; ) {
      var b = V;
      if (b === a) {
        V = null;
        break;
      }
      var c = b.sibling;
      if (null !== c) {
        c.return = b.return;
        V = c;
        break;
      }
      V = b.return;
    }
  }
  function jk(a) {
    for (; null !== V; ) {
      var b = V;
      try {
        switch (b.tag) {
          case 0:
          case 11:
          case 15:
            var c = b.return;
            try {
              Qj(4, b);
            } catch (k) {
              W(b, c, k);
            }
            break;
          case 1:
            var d = b.stateNode;
            if ("function" === typeof d.componentDidMount) {
              var e = b.return;
              try {
                d.componentDidMount();
              } catch (k) {
                W(b, e, k);
              }
            }
            var f = b.return;
            try {
              Rj(b);
            } catch (k) {
              W(b, f, k);
            }
            break;
          case 5:
            var g = b.return;
            try {
              Rj(b);
            } catch (k) {
              W(b, g, k);
            }
        }
      } catch (k) {
        W(b, b.return, k);
      }
      if (b === a) {
        V = null;
        break;
      }
      var h = b.sibling;
      if (null !== h) {
        h.return = b.return;
        V = h;
        break;
      }
      V = b.return;
    }
  }
  var lk = Math.ceil, mk = ua.ReactCurrentDispatcher, nk = ua.ReactCurrentOwner, ok = ua.ReactCurrentBatchConfig, K = 0, Q = null, Y = null, Z = 0, fj = 0, ej = Uf(0), T = 0, pk = null, rh = 0, qk = 0, rk = 0, sk = null, tk = null, fk = 0, Gj = Infinity, uk = null, Oi = false, Pi = null, Ri = null, vk = false, wk = null, xk = 0, yk = 0, zk = null, Ak = -1, Bk = 0;
  function R() {
    return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
  }
  function yi(a) {
    if (0 === (a.mode & 1)) return 1;
    if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
    if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
    a = C;
    if (0 !== a) return a;
    a = window.event;
    a = void 0 === a ? 16 : jd(a.type);
    return a;
  }
  function gi(a, b, c, d) {
    if (50 < yk) throw yk = 0, zk = null, Error(p(185));
    Ac(a, c, d);
    if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
  }
  function Dk(a, b) {
    var c = a.callbackNode;
    wc(a, b);
    var d = uc(a, a === Q ? Z : 0);
    if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
    else if (b = d & -d, a.callbackPriority !== b) {
      null != c && bc(c);
      if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
        0 === (K & 6) && jg();
      }), c = null;
      else {
        switch (Dc(d)) {
          case 1:
            c = fc;
            break;
          case 4:
            c = gc;
            break;
          case 16:
            c = hc;
            break;
          case 536870912:
            c = jc;
            break;
          default:
            c = hc;
        }
        c = Fk(c, Gk.bind(null, a));
      }
      a.callbackPriority = b;
      a.callbackNode = c;
    }
  }
  function Gk(a, b) {
    Ak = -1;
    Bk = 0;
    if (0 !== (K & 6)) throw Error(p(327));
    var c = a.callbackNode;
    if (Hk() && a.callbackNode !== c) return null;
    var d = uc(a, a === Q ? Z : 0);
    if (0 === d) return null;
    if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
    else {
      b = d;
      var e = K;
      K |= 2;
      var f = Jk();
      if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
      do
        try {
          Lk();
          break;
        } catch (h) {
          Mk(a, h);
        }
      while (1);
      $g();
      mk.current = f;
      K = e;
      null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
    }
    if (0 !== b) {
      2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
      if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
      if (6 === b) Ck(a, d);
      else {
        e = a.current.alternate;
        if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
        a.finishedWork = e;
        a.finishedLanes = d;
        switch (b) {
          case 0:
          case 1:
            throw Error(p(345));
          case 2:
            Pk(a, tk, uk);
            break;
          case 3:
            Ck(a, d);
            if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
              if (0 !== uc(a, 0)) break;
              e = a.suspendedLanes;
              if ((e & d) !== d) {
                R();
                a.pingedLanes |= a.suspendedLanes & e;
                break;
              }
              a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
              break;
            }
            Pk(a, tk, uk);
            break;
          case 4:
            Ck(a, d);
            if ((d & 4194240) === d) break;
            b = a.eventTimes;
            for (e = -1; 0 < d; ) {
              var g = 31 - oc(d);
              f = 1 << g;
              g = b[g];
              g > e && (e = g);
              d &= ~f;
            }
            d = e;
            d = B() - d;
            d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
            if (10 < d) {
              a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
              break;
            }
            Pk(a, tk, uk);
            break;
          case 5:
            Pk(a, tk, uk);
            break;
          default:
            throw Error(p(329));
        }
      }
    }
    Dk(a, B());
    return a.callbackNode === c ? Gk.bind(null, a) : null;
  }
  function Nk(a, b) {
    var c = sk;
    a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
    a = Ik(a, b);
    2 !== a && (b = tk, tk = c, null !== b && Fj(b));
    return a;
  }
  function Fj(a) {
    null === tk ? tk = a : tk.push.apply(tk, a);
  }
  function Ok(a) {
    for (var b = a; ; ) {
      if (b.flags & 16384) {
        var c = b.updateQueue;
        if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
          var e = c[d], f = e.getSnapshot;
          e = e.value;
          try {
            if (!He(f(), e)) return false;
          } catch (g) {
            return false;
          }
        }
      }
      c = b.child;
      if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
      else {
        if (b === a) break;
        for (; null === b.sibling; ) {
          if (null === b.return || b.return === a) return true;
          b = b.return;
        }
        b.sibling.return = b.return;
        b = b.sibling;
      }
    }
    return true;
  }
  function Ck(a, b) {
    b &= ~rk;
    b &= ~qk;
    a.suspendedLanes |= b;
    a.pingedLanes &= ~b;
    for (a = a.expirationTimes; 0 < b; ) {
      var c = 31 - oc(b), d = 1 << c;
      a[c] = -1;
      b &= ~d;
    }
  }
  function Ek(a) {
    if (0 !== (K & 6)) throw Error(p(327));
    Hk();
    var b = uc(a, 0);
    if (0 === (b & 1)) return Dk(a, B()), null;
    var c = Ik(a, b);
    if (0 !== a.tag && 2 === c) {
      var d = xc(a);
      0 !== d && (b = d, c = Nk(a, d));
    }
    if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
    if (6 === c) throw Error(p(345));
    a.finishedWork = a.current.alternate;
    a.finishedLanes = b;
    Pk(a, tk, uk);
    Dk(a, B());
    return null;
  }
  function Qk(a, b) {
    var c = K;
    K |= 1;
    try {
      return a(b);
    } finally {
      K = c, 0 === K && (Gj = B() + 500, fg && jg());
    }
  }
  function Rk(a) {
    null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
    var b = K;
    K |= 1;
    var c = ok.transition, d = C;
    try {
      if (ok.transition = null, C = 1, a) return a();
    } finally {
      C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
    }
  }
  function Hj() {
    fj = ej.current;
    E(ej);
  }
  function Kk(a, b) {
    a.finishedWork = null;
    a.finishedLanes = 0;
    var c = a.timeoutHandle;
    -1 !== c && (a.timeoutHandle = -1, Gf(c));
    if (null !== Y) for (c = Y.return; null !== c; ) {
      var d = c;
      wg(d);
      switch (d.tag) {
        case 1:
          d = d.type.childContextTypes;
          null !== d && void 0 !== d && $f();
          break;
        case 3:
          zh();
          E(Wf);
          E(H);
          Eh();
          break;
        case 5:
          Bh(d);
          break;
        case 4:
          zh();
          break;
        case 13:
          E(L);
          break;
        case 19:
          E(L);
          break;
        case 10:
          ah(d.type._context);
          break;
        case 22:
        case 23:
          Hj();
      }
      c = c.return;
    }
    Q = a;
    Y = a = Pg(a.current, null);
    Z = fj = b;
    T = 0;
    pk = null;
    rk = qk = rh = 0;
    tk = sk = null;
    if (null !== fh) {
      for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
        c.interleaved = null;
        var e = d.next, f = c.pending;
        if (null !== f) {
          var g = f.next;
          f.next = e;
          d.next = g;
        }
        c.pending = d;
      }
      fh = null;
    }
    return a;
  }
  function Mk(a, b) {
    do {
      var c = Y;
      try {
        $g();
        Fh.current = Rh;
        if (Ih) {
          for (var d = M.memoizedState; null !== d; ) {
            var e = d.queue;
            null !== e && (e.pending = null);
            d = d.next;
          }
          Ih = false;
        }
        Hh = 0;
        O = N = M = null;
        Jh = false;
        Kh = 0;
        nk.current = null;
        if (null === c || null === c.return) {
          T = 1;
          pk = b;
          Y = null;
          break;
        }
        a: {
          var f = a, g = c.return, h = c, k = b;
          b = Z;
          h.flags |= 32768;
          if (null !== k && "object" === typeof k && "function" === typeof k.then) {
            var l = k, m = h, q = m.tag;
            if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
              var r = m.alternate;
              r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
            }
            var y = Ui(g);
            if (null !== y) {
              y.flags &= -257;
              Vi(y, g, h, f, b);
              y.mode & 1 && Si(f, l, b);
              b = y;
              k = l;
              var n = b.updateQueue;
              if (null === n) {
                var t = /* @__PURE__ */ new Set();
                t.add(k);
                b.updateQueue = t;
              } else n.add(k);
              break a;
            } else {
              if (0 === (b & 1)) {
                Si(f, l, b);
                tj();
                break a;
              }
              k = Error(p(426));
            }
          } else if (I && h.mode & 1) {
            var J = Ui(g);
            if (null !== J) {
              0 === (J.flags & 65536) && (J.flags |= 256);
              Vi(J, g, h, f, b);
              Jg(Ji(k, h));
              break a;
            }
          }
          f = k = Ji(k, h);
          4 !== T && (T = 2);
          null === sk ? sk = [f] : sk.push(f);
          f = g;
          do {
            switch (f.tag) {
              case 3:
                f.flags |= 65536;
                b &= -b;
                f.lanes |= b;
                var x = Ni(f, k, b);
                ph(f, x);
                break a;
              case 1:
                h = k;
                var w = f.type, u = f.stateNode;
                if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                  f.flags |= 65536;
                  b &= -b;
                  f.lanes |= b;
                  var F = Qi(f, h, b);
                  ph(f, F);
                  break a;
                }
            }
            f = f.return;
          } while (null !== f);
        }
        Sk(c);
      } catch (na) {
        b = na;
        Y === c && null !== c && (Y = c = c.return);
        continue;
      }
      break;
    } while (1);
  }
  function Jk() {
    var a = mk.current;
    mk.current = Rh;
    return null === a ? Rh : a;
  }
  function tj() {
    if (0 === T || 3 === T || 2 === T) T = 4;
    null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
  }
  function Ik(a, b) {
    var c = K;
    K |= 2;
    var d = Jk();
    if (Q !== a || Z !== b) uk = null, Kk(a, b);
    do
      try {
        Tk();
        break;
      } catch (e) {
        Mk(a, e);
      }
    while (1);
    $g();
    K = c;
    mk.current = d;
    if (null !== Y) throw Error(p(261));
    Q = null;
    Z = 0;
    return T;
  }
  function Tk() {
    for (; null !== Y; ) Uk(Y);
  }
  function Lk() {
    for (; null !== Y && !cc(); ) Uk(Y);
  }
  function Uk(a) {
    var b = Vk(a.alternate, a, fj);
    a.memoizedProps = a.pendingProps;
    null === b ? Sk(a) : Y = b;
    nk.current = null;
  }
  function Sk(a) {
    var b = a;
    do {
      var c = b.alternate;
      a = b.return;
      if (0 === (b.flags & 32768)) {
        if (c = Ej(c, b, fj), null !== c) {
          Y = c;
          return;
        }
      } else {
        c = Ij(c, b);
        if (null !== c) {
          c.flags &= 32767;
          Y = c;
          return;
        }
        if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
        else {
          T = 6;
          Y = null;
          return;
        }
      }
      b = b.sibling;
      if (null !== b) {
        Y = b;
        return;
      }
      Y = b = a;
    } while (null !== b);
    0 === T && (T = 5);
  }
  function Pk(a, b, c) {
    var d = C, e = ok.transition;
    try {
      ok.transition = null, C = 1, Wk(a, b, c, d);
    } finally {
      ok.transition = e, C = d;
    }
    return null;
  }
  function Wk(a, b, c, d) {
    do
      Hk();
    while (null !== wk);
    if (0 !== (K & 6)) throw Error(p(327));
    c = a.finishedWork;
    var e = a.finishedLanes;
    if (null === c) return null;
    a.finishedWork = null;
    a.finishedLanes = 0;
    if (c === a.current) throw Error(p(177));
    a.callbackNode = null;
    a.callbackPriority = 0;
    var f = c.lanes | c.childLanes;
    Bc(a, f);
    a === Q && (Y = Q = null, Z = 0);
    0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
      Hk();
      return null;
    }));
    f = 0 !== (c.flags & 15990);
    if (0 !== (c.subtreeFlags & 15990) || f) {
      f = ok.transition;
      ok.transition = null;
      var g = C;
      C = 1;
      var h = K;
      K |= 4;
      nk.current = null;
      Oj(a, c);
      dk(c, a);
      Oe(Df);
      dd = !!Cf;
      Df = Cf = null;
      a.current = c;
      hk(c);
      dc();
      K = h;
      C = g;
      ok.transition = f;
    } else a.current = c;
    vk && (vk = false, wk = a, xk = e);
    f = a.pendingLanes;
    0 === f && (Ri = null);
    mc(c.stateNode);
    Dk(a, B());
    if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
    if (Oi) throw Oi = false, a = Pi, Pi = null, a;
    0 !== (xk & 1) && 0 !== a.tag && Hk();
    f = a.pendingLanes;
    0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
    jg();
    return null;
  }
  function Hk() {
    if (null !== wk) {
      var a = Dc(xk), b = ok.transition, c = C;
      try {
        ok.transition = null;
        C = 16 > a ? 16 : a;
        if (null === wk) var d = false;
        else {
          a = wk;
          wk = null;
          xk = 0;
          if (0 !== (K & 6)) throw Error(p(331));
          var e = K;
          K |= 4;
          for (V = a.current; null !== V; ) {
            var f = V, g = f.child;
            if (0 !== (V.flags & 16)) {
              var h = f.deletions;
              if (null !== h) {
                for (var k = 0; k < h.length; k++) {
                  var l = h[k];
                  for (V = l; null !== V; ) {
                    var m = V;
                    switch (m.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Pj(8, m, f);
                    }
                    var q = m.child;
                    if (null !== q) q.return = m, V = q;
                    else for (; null !== V; ) {
                      m = V;
                      var r = m.sibling, y = m.return;
                      Sj(m);
                      if (m === l) {
                        V = null;
                        break;
                      }
                      if (null !== r) {
                        r.return = y;
                        V = r;
                        break;
                      }
                      V = y;
                    }
                  }
                }
                var n = f.alternate;
                if (null !== n) {
                  var t = n.child;
                  if (null !== t) {
                    n.child = null;
                    do {
                      var J = t.sibling;
                      t.sibling = null;
                      t = J;
                    } while (null !== t);
                  }
                }
                V = f;
              }
            }
            if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
            else b: for (; null !== V; ) {
              f = V;
              if (0 !== (f.flags & 2048)) switch (f.tag) {
                case 0:
                case 11:
                case 15:
                  Pj(9, f, f.return);
              }
              var x = f.sibling;
              if (null !== x) {
                x.return = f.return;
                V = x;
                break b;
              }
              V = f.return;
            }
          }
          var w = a.current;
          for (V = w; null !== V; ) {
            g = V;
            var u = g.child;
            if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
            else b: for (g = w; null !== V; ) {
              h = V;
              if (0 !== (h.flags & 2048)) try {
                switch (h.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Qj(9, h);
                }
              } catch (na) {
                W(h, h.return, na);
              }
              if (h === g) {
                V = null;
                break b;
              }
              var F = h.sibling;
              if (null !== F) {
                F.return = h.return;
                V = F;
                break b;
              }
              V = h.return;
            }
          }
          K = e;
          jg();
          if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
            lc.onPostCommitFiberRoot(kc, a);
          } catch (na) {
          }
          d = true;
        }
        return d;
      } finally {
        C = c, ok.transition = b;
      }
    }
    return false;
  }
  function Xk(a, b, c) {
    b = Ji(c, b);
    b = Ni(a, b, 1);
    a = nh(a, b, 1);
    b = R();
    null !== a && (Ac(a, 1, b), Dk(a, b));
  }
  function W(a, b, c) {
    if (3 === a.tag) Xk(a, a, c);
    else for (; null !== b; ) {
      if (3 === b.tag) {
        Xk(b, a, c);
        break;
      } else if (1 === b.tag) {
        var d = b.stateNode;
        if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
          a = Ji(c, a);
          a = Qi(b, a, 1);
          b = nh(b, a, 1);
          a = R();
          null !== b && (Ac(b, 1, a), Dk(b, a));
          break;
        }
      }
      b = b.return;
    }
  }
  function Ti(a, b, c) {
    var d = a.pingCache;
    null !== d && d.delete(b);
    b = R();
    a.pingedLanes |= a.suspendedLanes & c;
    Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
    Dk(a, b);
  }
  function Yk(a, b) {
    0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
    var c = R();
    a = ih(a, b);
    null !== a && (Ac(a, b, c), Dk(a, c));
  }
  function uj(a) {
    var b = a.memoizedState, c = 0;
    null !== b && (c = b.retryLane);
    Yk(a, c);
  }
  function bk(a, b) {
    var c = 0;
    switch (a.tag) {
      case 13:
        var d = a.stateNode;
        var e = a.memoizedState;
        null !== e && (c = e.retryLane);
        break;
      case 19:
        d = a.stateNode;
        break;
      default:
        throw Error(p(314));
    }
    null !== d && d.delete(b);
    Yk(a, c);
  }
  var Vk;
  Vk = function(a, b, c) {
    if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
    else {
      if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
      dh = 0 !== (a.flags & 131072) ? true : false;
    }
    else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
    b.lanes = 0;
    switch (b.tag) {
      case 2:
        var d = b.type;
        ij(a, b);
        a = b.pendingProps;
        var e = Yf(b, H.current);
        ch(b, c);
        e = Nh(null, b, d, a, e, c);
        var f = Sh();
        b.flags |= 1;
        "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
        return b;
      case 16:
        d = b.elementType;
        a: {
          ij(a, b);
          a = b.pendingProps;
          e = d._init;
          d = e(d._payload);
          b.type = d;
          e = b.tag = Zk(d);
          a = Ci(d, a);
          switch (e) {
            case 0:
              b = cj(null, b, d, a, c);
              break a;
            case 1:
              b = hj(null, b, d, a, c);
              break a;
            case 11:
              b = Yi(null, b, d, a, c);
              break a;
            case 14:
              b = $i(null, b, d, Ci(d.type, a), c);
              break a;
          }
          throw Error(p(
            306,
            d,
            ""
          ));
        }
        return b;
      case 0:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
      case 1:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
      case 3:
        a: {
          kj(b);
          if (null === a) throw Error(p(387));
          d = b.pendingProps;
          f = b.memoizedState;
          e = f.element;
          lh(a, b);
          qh(b, d, null, c);
          var g = b.memoizedState;
          d = g.element;
          if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
            e = Ji(Error(p(423)), b);
            b = lj(a, b, d, c, e);
            break a;
          } else if (d !== e) {
            e = Ji(Error(p(424)), b);
            b = lj(a, b, d, c, e);
            break a;
          } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
          else {
            Ig();
            if (d === e) {
              b = Zi(a, b, c);
              break a;
            }
            Xi(a, b, d, c);
          }
          b = b.child;
        }
        return b;
      case 5:
        return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
      case 6:
        return null === a && Eg(b), null;
      case 13:
        return oj(a, b, c);
      case 4:
        return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
      case 11:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
      case 7:
        return Xi(a, b, b.pendingProps, c), b.child;
      case 8:
        return Xi(a, b, b.pendingProps.children, c), b.child;
      case 12:
        return Xi(a, b, b.pendingProps.children, c), b.child;
      case 10:
        a: {
          d = b.type._context;
          e = b.pendingProps;
          f = b.memoizedProps;
          g = e.value;
          G(Wg, d._currentValue);
          d._currentValue = g;
          if (null !== f) if (He(f.value, g)) {
            if (f.children === e.children && !Wf.current) {
              b = Zi(a, b, c);
              break a;
            }
          } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
            var h = f.dependencies;
            if (null !== h) {
              g = f.child;
              for (var k = h.firstContext; null !== k; ) {
                if (k.context === d) {
                  if (1 === f.tag) {
                    k = mh(-1, c & -c);
                    k.tag = 2;
                    var l = f.updateQueue;
                    if (null !== l) {
                      l = l.shared;
                      var m = l.pending;
                      null === m ? k.next = k : (k.next = m.next, m.next = k);
                      l.pending = k;
                    }
                  }
                  f.lanes |= c;
                  k = f.alternate;
                  null !== k && (k.lanes |= c);
                  bh(
                    f.return,
                    c,
                    b
                  );
                  h.lanes |= c;
                  break;
                }
                k = k.next;
              }
            } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
            else if (18 === f.tag) {
              g = f.return;
              if (null === g) throw Error(p(341));
              g.lanes |= c;
              h = g.alternate;
              null !== h && (h.lanes |= c);
              bh(g, c, b);
              g = f.sibling;
            } else g = f.child;
            if (null !== g) g.return = f;
            else for (g = f; null !== g; ) {
              if (g === b) {
                g = null;
                break;
              }
              f = g.sibling;
              if (null !== f) {
                f.return = g.return;
                g = f;
                break;
              }
              g = g.return;
            }
            f = g;
          }
          Xi(a, b, e.children, c);
          b = b.child;
        }
        return b;
      case 9:
        return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
      case 14:
        return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
      case 15:
        return bj(a, b, b.type, b.pendingProps, c);
      case 17:
        return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
      case 19:
        return xj(a, b, c);
      case 22:
        return dj(a, b, c);
    }
    throw Error(p(156, b.tag));
  };
  function Fk(a, b) {
    return ac(a, b);
  }
  function $k(a, b, c, d) {
    this.tag = a;
    this.key = c;
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
    this.index = 0;
    this.ref = null;
    this.pendingProps = b;
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
    this.mode = d;
    this.subtreeFlags = this.flags = 0;
    this.deletions = null;
    this.childLanes = this.lanes = 0;
    this.alternate = null;
  }
  function Bg(a, b, c, d) {
    return new $k(a, b, c, d);
  }
  function aj(a) {
    a = a.prototype;
    return !(!a || !a.isReactComponent);
  }
  function Zk(a) {
    if ("function" === typeof a) return aj(a) ? 1 : 0;
    if (void 0 !== a && null !== a) {
      a = a.$$typeof;
      if (a === Da) return 11;
      if (a === Ga) return 14;
    }
    return 2;
  }
  function Pg(a, b) {
    var c = a.alternate;
    null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
    c.flags = a.flags & 14680064;
    c.childLanes = a.childLanes;
    c.lanes = a.lanes;
    c.child = a.child;
    c.memoizedProps = a.memoizedProps;
    c.memoizedState = a.memoizedState;
    c.updateQueue = a.updateQueue;
    b = a.dependencies;
    c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
    c.sibling = a.sibling;
    c.index = a.index;
    c.ref = a.ref;
    return c;
  }
  function Rg(a, b, c, d, e, f) {
    var g = 2;
    d = a;
    if ("function" === typeof a) aj(a) && (g = 1);
    else if ("string" === typeof a) g = 5;
    else a: switch (a) {
      case ya:
        return Tg(c.children, e, f, b);
      case za:
        g = 8;
        e |= 8;
        break;
      case Aa:
        return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
      case Ea:
        return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
      case Fa:
        return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
      case Ia:
        return pj(c, e, f, b);
      default:
        if ("object" === typeof a && null !== a) switch (a.$$typeof) {
          case Ba:
            g = 10;
            break a;
          case Ca:
            g = 9;
            break a;
          case Da:
            g = 11;
            break a;
          case Ga:
            g = 14;
            break a;
          case Ha:
            g = 16;
            d = null;
            break a;
        }
        throw Error(p(130, null == a ? a : typeof a, ""));
    }
    b = Bg(g, c, b, e);
    b.elementType = a;
    b.type = d;
    b.lanes = f;
    return b;
  }
  function Tg(a, b, c, d) {
    a = Bg(7, a, d, b);
    a.lanes = c;
    return a;
  }
  function pj(a, b, c, d) {
    a = Bg(22, a, d, b);
    a.elementType = Ia;
    a.lanes = c;
    a.stateNode = { isHidden: false };
    return a;
  }
  function Qg(a, b, c) {
    a = Bg(6, a, null, b);
    a.lanes = c;
    return a;
  }
  function Sg(a, b, c) {
    b = Bg(4, null !== a.children ? a.children : [], a.key, b);
    b.lanes = c;
    b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
    return b;
  }
  function al(a, b, c, d, e) {
    this.tag = b;
    this.containerInfo = a;
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
    this.timeoutHandle = -1;
    this.callbackNode = this.pendingContext = this.context = null;
    this.callbackPriority = 0;
    this.eventTimes = zc(0);
    this.expirationTimes = zc(-1);
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
    this.entanglements = zc(0);
    this.identifierPrefix = d;
    this.onRecoverableError = e;
    this.mutableSourceEagerHydrationData = null;
  }
  function bl(a, b, c, d, e, f, g, h, k) {
    a = new al(a, b, c, h, k);
    1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
    f = Bg(3, null, null, b);
    a.current = f;
    f.stateNode = a;
    f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
    kh(f);
    return a;
  }
  function cl(a, b, c) {
    var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
    return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
  }
  function dl(a) {
    if (!a) return Vf;
    a = a._reactInternals;
    a: {
      if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
      var b = a;
      do {
        switch (b.tag) {
          case 3:
            b = b.stateNode.context;
            break a;
          case 1:
            if (Zf(b.type)) {
              b = b.stateNode.__reactInternalMemoizedMergedChildContext;
              break a;
            }
        }
        b = b.return;
      } while (null !== b);
      throw Error(p(171));
    }
    if (1 === a.tag) {
      var c = a.type;
      if (Zf(c)) return bg(a, c, b);
    }
    return b;
  }
  function el(a, b, c, d, e, f, g, h, k) {
    a = bl(c, d, true, a, e, f, g, h, k);
    a.context = dl(null);
    c = a.current;
    d = R();
    e = yi(c);
    f = mh(d, e);
    f.callback = void 0 !== b && null !== b ? b : null;
    nh(c, f, e);
    a.current.lanes = e;
    Ac(a, e, d);
    Dk(a, d);
    return a;
  }
  function fl(a, b, c, d) {
    var e = b.current, f = R(), g = yi(e);
    c = dl(c);
    null === b.context ? b.context = c : b.pendingContext = c;
    b = mh(f, g);
    b.payload = { element: a };
    d = void 0 === d ? null : d;
    null !== d && (b.callback = d);
    a = nh(e, b, g);
    null !== a && (gi(a, e, g, f), oh(a, e, g));
    return g;
  }
  function gl(a) {
    a = a.current;
    if (!a.child) return null;
    switch (a.child.tag) {
      case 5:
        return a.child.stateNode;
      default:
        return a.child.stateNode;
    }
  }
  function hl(a, b) {
    a = a.memoizedState;
    if (null !== a && null !== a.dehydrated) {
      var c = a.retryLane;
      a.retryLane = 0 !== c && c < b ? c : b;
    }
  }
  function il(a, b) {
    hl(a, b);
    (a = a.alternate) && hl(a, b);
  }
  function jl() {
    return null;
  }
  var kl = "function" === typeof reportError ? reportError : function(a) {
    console.error(a);
  };
  function ll(a) {
    this._internalRoot = a;
  }
  ml.prototype.render = ll.prototype.render = function(a) {
    var b = this._internalRoot;
    if (null === b) throw Error(p(409));
    fl(a, b, null, null);
  };
  ml.prototype.unmount = ll.prototype.unmount = function() {
    var a = this._internalRoot;
    if (null !== a) {
      this._internalRoot = null;
      var b = a.containerInfo;
      Rk(function() {
        fl(null, a, null, null);
      });
      b[uf] = null;
    }
  };
  function ml(a) {
    this._internalRoot = a;
  }
  ml.prototype.unstable_scheduleHydration = function(a) {
    if (a) {
      var b = Hc();
      a = { blockedOn: null, target: a, priority: b };
      for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
      Qc.splice(c, 0, a);
      0 === c && Vc(a);
    }
  };
  function nl(a) {
    return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
  }
  function ol(a) {
    return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
  }
  function pl() {
  }
  function ql(a, b, c, d, e) {
    if (e) {
      if ("function" === typeof d) {
        var f = d;
        d = function() {
          var a2 = gl(g);
          f.call(a2);
        };
      }
      var g = el(b, d, a, 0, null, false, false, "", pl);
      a._reactRootContainer = g;
      a[uf] = g.current;
      sf(8 === a.nodeType ? a.parentNode : a);
      Rk();
      return g;
    }
    for (; e = a.lastChild; ) a.removeChild(e);
    if ("function" === typeof d) {
      var h = d;
      d = function() {
        var a2 = gl(k);
        h.call(a2);
      };
    }
    var k = bl(a, 0, false, null, null, false, false, "", pl);
    a._reactRootContainer = k;
    a[uf] = k.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    Rk(function() {
      fl(b, k, c, d);
    });
    return k;
  }
  function rl(a, b, c, d, e) {
    var f = c._reactRootContainer;
    if (f) {
      var g = f;
      if ("function" === typeof e) {
        var h = e;
        e = function() {
          var a2 = gl(g);
          h.call(a2);
        };
      }
      fl(b, g, a, e);
    } else g = ql(c, b, a, e, d);
    return gl(g);
  }
  Ec = function(a) {
    switch (a.tag) {
      case 3:
        var b = a.stateNode;
        if (b.current.memoizedState.isDehydrated) {
          var c = tc(b.pendingLanes);
          0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
        }
        break;
      case 13:
        Rk(function() {
          var b2 = ih(a, 1);
          if (null !== b2) {
            var c2 = R();
            gi(b2, a, 1, c2);
          }
        }), il(a, 1);
    }
  };
  Fc = function(a) {
    if (13 === a.tag) {
      var b = ih(a, 134217728);
      if (null !== b) {
        var c = R();
        gi(b, a, 134217728, c);
      }
      il(a, 134217728);
    }
  };
  Gc = function(a) {
    if (13 === a.tag) {
      var b = yi(a), c = ih(a, b);
      if (null !== c) {
        var d = R();
        gi(c, a, b, d);
      }
      il(a, b);
    }
  };
  Hc = function() {
    return C;
  };
  Ic = function(a, b) {
    var c = C;
    try {
      return C = a, b();
    } finally {
      C = c;
    }
  };
  yb = function(a, b, c) {
    switch (b) {
      case "input":
        bb(a, c);
        b = c.name;
        if ("radio" === c.type && null != b) {
          for (c = a; c.parentNode; ) c = c.parentNode;
          c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
          for (b = 0; b < c.length; b++) {
            var d = c[b];
            if (d !== a && d.form === a.form) {
              var e = Db(d);
              if (!e) throw Error(p(90));
              Wa(d);
              bb(d, e);
            }
          }
        }
        break;
      case "textarea":
        ib(a, c);
        break;
      case "select":
        b = c.value, null != b && fb(a, !!c.multiple, b, false);
    }
  };
  Gb = Qk;
  Hb = Rk;
  var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] }, tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
  var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
    a = Zb(a);
    return null === a ? null : a.stateNode;
  }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
    var vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!vl.isDisabled && vl.supportsFiber) try {
      kc = vl.inject(ul), lc = vl;
    } catch (a) {
    }
  }
  reactDom_production_min.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
  reactDom_production_min.createPortal = function(a, b) {
    var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
    if (!nl(b)) throw Error(p(200));
    return cl(a, b, null, c);
  };
  reactDom_production_min.createRoot = function(a, b) {
    if (!nl(a)) throw Error(p(299));
    var c = false, d = "", e = kl;
    null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
    b = bl(a, 1, false, null, null, c, false, d, e);
    a[uf] = b.current;
    sf(8 === a.nodeType ? a.parentNode : a);
    return new ll(b);
  };
  reactDom_production_min.findDOMNode = function(a) {
    if (null == a) return null;
    if (1 === a.nodeType) return a;
    var b = a._reactInternals;
    if (void 0 === b) {
      if ("function" === typeof a.render) throw Error(p(188));
      a = Object.keys(a).join(",");
      throw Error(p(268, a));
    }
    a = Zb(b);
    a = null === a ? null : a.stateNode;
    return a;
  };
  reactDom_production_min.flushSync = function(a) {
    return Rk(a);
  };
  reactDom_production_min.hydrate = function(a, b, c) {
    if (!ol(b)) throw Error(p(200));
    return rl(null, a, b, true, c);
  };
  reactDom_production_min.hydrateRoot = function(a, b, c) {
    if (!nl(a)) throw Error(p(405));
    var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
    null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
    b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
    a[uf] = b.current;
    sf(a);
    if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
      c,
      e
    );
    return new ml(b);
  };
  reactDom_production_min.render = function(a, b, c) {
    if (!ol(b)) throw Error(p(200));
    return rl(null, a, b, false, c);
  };
  reactDom_production_min.unmountComponentAtNode = function(a) {
    if (!ol(a)) throw Error(p(40));
    return a._reactRootContainer ? (Rk(function() {
      rl(null, null, a, false, function() {
        a._reactRootContainer = null;
        a[uf] = null;
      });
    }), true) : false;
  };
  reactDom_production_min.unstable_batchedUpdates = Qk;
  reactDom_production_min.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
    if (!ol(c)) throw Error(p(200));
    if (null == a || void 0 === a._reactInternals) throw Error(p(38));
    return rl(a, b, c, false, d);
  };
  reactDom_production_min.version = "18.3.1-next-f1338f8080-20240426";
  return reactDom_production_min;
}
var hasRequiredReactDom;
function requireReactDom() {
  if (hasRequiredReactDom) return reactDom.exports;
  hasRequiredReactDom = 1;
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  {
    checkDCE();
    reactDom.exports = requireReactDom_production_min();
  }
  return reactDom.exports;
}
var hasRequiredClient;
function requireClient() {
  if (hasRequiredClient) return client;
  hasRequiredClient = 1;
  var m = requireReactDom();
  {
    client.createRoot = m.createRoot;
    client.hydrateRoot = m.hydrateRoot;
  }
  return client;
}
var clientExports = requireClient();
const ReactDOM = /* @__PURE__ */ getDefaultExportFromCjs(clientExports);
const toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var defaultAttributes = {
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
const Icon = reactExports.forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => {
    return reactExports.createElement(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => reactExports.createElement(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);
const createLucideIcon = (iconName, iconNode) => {
  const Component = reactExports.forwardRef(
    ({ className, ...props }, ref) => reactExports.createElement(Icon, {
      ref,
      iconNode,
      className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
      ...props
    })
  );
  Component.displayName = `${iconName}`;
  return Component;
};
const Activity = createLucideIcon("Activity", [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
]);
const ArrowUp = createLucideIcon("ArrowUp", [
  ["path", { d: "m5 12 7-7 7 7", key: "hav0vg" }],
  ["path", { d: "M12 19V5", key: "x0mq9r" }]
]);
const CircleHelp = createLucideIcon("CircleHelp", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const ClipboardCheck = createLucideIcon("ClipboardCheck", [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "m9 14 2 2 4-4", key: "df797q" }]
]);
const Copy = createLucideIcon("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);
const Database = createLucideIcon("Database", [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
]);
const FileText = createLucideIcon("FileText", [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
]);
const History = createLucideIcon("History", [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
]);
const ListChecks = createLucideIcon("ListChecks", [
  ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
  ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
  ["path", { d: "M13 6h8", key: "15sg57" }],
  ["path", { d: "M13 12h8", key: "h98zly" }],
  ["path", { d: "M13 18h8", key: "oe0vm4" }]
]);
const MapPinned = createLucideIcon("MapPinned", [
  [
    "path",
    {
      d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",
      key: "11u0oz"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "2", key: "1822b1" }],
  [
    "path",
    {
      d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",
      key: "q8zwxj"
    }
  ]
]);
const Save = createLucideIcon("Save", [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
]);
const Stethoscope = createLucideIcon("Stethoscope", [
  ["path", { d: "M11 2v2", key: "1539x4" }],
  ["path", { d: "M5 2v2", key: "1yf1q8" }],
  ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
  ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
  ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
]);
const Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
const TriangleAlert = createLucideIcon("TriangleAlert", [
  [
    "path",
    {
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
]);
const X = createLucideIcon("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
const redFlagOptions = [
  { id: "fever", label: "发热或全身感染表现" },
  { id: "hot-swollen-joint", label: "明显红肿热痛或关节积液明显" },
  { id: "unable-weight-bearing", label: "不能负重或步行明显受限" },
  { id: "deformity", label: "明显畸形或疑似脱位/骨折" },
  { id: "neurovascular-deficit", label: "远端感觉、运动或血运异常" },
  { id: "rapid-progressive-pain", label: "疼痛快速进展或夜间静息痛明显" }
];
const exam = (id, name, purpose, positiveMeaning, negativeTemplate) => ({
  id,
  name,
  purpose,
  positiveMeaning,
  negativeTemplate
});
const commonNeurovascularNegative = exam(
  "neurovascular-normal",
  "远端神经血管检查",
  "排查急性损伤相关神经血管受累",
  "远端感觉、运动或血运异常，需优先处理",
  "远端感觉、运动及末梢循环未见明显异常"
);
function getJointOptions() {
  return [
    { id: "knee", name: "膝关节", enabled: true, note: "第一版已开放" },
    { id: "shoulder", name: "肩关节", enabled: false, note: "待完善" },
    { id: "elbow", name: "肘关节", enabled: false, note: "待完善" },
    { id: "wrist", name: "腕/手关节", enabled: false, note: "待完善" },
    { id: "hip", name: "髋关节", enabled: false, note: "待完善" },
    { id: "ankle", name: "踝/足关节", enabled: false, note: "待完善" }
  ];
}
const chiefComplaintTemplates = [
  { id: "oa-chronic-right", diseaseId: "knee-osteoarthritis", text: "右膝疼痛半年，加重1周" },
  { id: "oa-chronic-left", diseaseId: "knee-osteoarthritis", text: "左膝反复疼痛1年" },
  { id: "oa-bilateral", diseaseId: "knee-osteoarthritis", text: "双膝疼痛伴活动受限3月" },
  { id: "pf-anterior", diseaseId: "patellofemoral-pain", text: "右膝前方疼痛1月" },
  { id: "pf-stairs", diseaseId: "patellofemoral-pain", text: "左膝上下楼疼痛2月" },
  { id: "pf-squat", diseaseId: "patellofemoral-pain", text: "右膝蹲起时疼痛3周" },
  { id: "meniscus-acute-twist", diseaseId: "meniscus-injury", text: "右膝扭伤后疼痛2天" },
  { id: "meniscus-locking", diseaseId: "meniscus-injury", text: "左膝疼痛伴卡顿1月" },
  { id: "meniscus-chronic", diseaseId: "meniscus-injury", text: "右膝关节间隙疼痛3月" },
  { id: "cl-medial", diseaseId: "collateral-ligament-injury", text: "右膝内侧疼痛3天" },
  { id: "cl-lateral", diseaseId: "collateral-ligament-injury", text: "左膝外侧疼痛1周" },
  { id: "cl-instability", diseaseId: "collateral-ligament-injury", text: "右膝外伤后疼痛伴不稳2天" },
  { id: "acl-pop", diseaseId: "cruciate-ligament-injury", text: "右膝扭伤后疼痛肿胀1天" },
  { id: "acl-instability", diseaseId: "cruciate-ligament-injury", text: "左膝外伤后疼痛伴打软腿3天" },
  { id: "acl-sports", diseaseId: "cruciate-ligament-injury", text: "运动后右膝疼痛不稳2周" },
  { id: "pes-medial", diseaseId: "pes-anserine-bursitis", text: "右膝内下方疼痛2周" },
  { id: "pes-stairs", diseaseId: "pes-anserine-bursitis", text: "左膝上下楼时内侧疼痛1月" },
  { id: "pes-standing", diseaseId: "pes-anserine-bursitis", text: "右膝起立行走时内下方疼痛3周" },
  { id: "tendon-patellar", diseaseId: "patellar-quadriceps-tendinopathy", text: "右膝髌骨下方疼痛1月" },
  { id: "tendon-extension", diseaseId: "patellar-quadriceps-tendinopathy", text: "左膝伸膝用力时疼痛2周" },
  { id: "tendon-jump", diseaseId: "patellar-quadriceps-tendinopathy", text: "运动后右膝前方疼痛3周" },
  { id: "itb-lateral", diseaseId: "iliotibial-band-syndrome", text: "右膝外侧疼痛1月" },
  { id: "itb-running", diseaseId: "iliotibial-band-syndrome", text: "跑步后左膝外侧疼痛2周" },
  { id: "itb-repetitive", diseaseId: "iliotibial-band-syndrome", text: "右膝反复屈伸后外侧疼痛3周" },
  { id: "cyst-popliteal", diseaseId: "popliteal-cyst", text: "右膝后方胀痛1月" },
  { id: "cyst-mass", diseaseId: "popliteal-cyst", text: "左膝腘窝包块伴胀痛2周" },
  { id: "cyst-flexion", diseaseId: "popliteal-cyst", text: "右膝后方疼痛伴屈膝受限3周" },
  { id: "gout-acute", diseaseId: "gout-inflammatory-arthritis", text: "右膝红肿热痛1天" },
  { id: "gout-recurrent", diseaseId: "gout-inflammatory-arthritis", text: "左膝反复红肿疼痛半年" },
  { id: "gout-flare", diseaseId: "gout-inflammatory-arthritis", text: "右膝疼痛肿胀加重3天" },
  { id: "septic-acute", diseaseId: "septic-arthritis-warning", text: "右膝急性红肿热痛伴发热1天" },
  { id: "septic-passive", diseaseId: "septic-arthritis-warning", text: "左膝剧痛伴活动受限1天" },
  { id: "septic-procedure", diseaseId: "septic-arthritis-warning", text: "右膝术后疼痛红肿2天" }
];
function getChiefComplaintTemplates(diseaseId) {
  return chiefComplaintTemplates.filter((template) => template.diseaseId === diseaseId);
}
const painRegions = [
  {
    id: "patellofemoral",
    name: "髌前/髌周",
    view: "anterior",
    description: "髌骨周围或膝前方疼痛",
    commonDiagnosisIds: ["patellofemoral-pain", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["patellar-quadriceps-tendinopathy", "meniscus-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["pf-grind", "pf-tracking", "pf-squat-pain", "pf-no-effusion"]
  },
  {
    id: "suprapatellar",
    name: "髌上区",
    view: "anterior",
    description: "髌骨上方或股四头肌腱区域疼痛",
    commonDiagnosisIds: ["patellar-quadriceps-tendinopathy", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["gout-inflammatory-arthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["tendon-pole-tenderness", "tendon-resisted-extension", "tendon-no-extension-loss", "infl-effusion"]
  },
  {
    id: "patellar-tendon",
    name: "髌下/髌腱区",
    view: "anterior",
    description: "髌骨下极、髌腱或胫骨结节附近疼痛",
    commonDiagnosisIds: ["patellar-quadriceps-tendinopathy", "patellofemoral-pain"],
    differentialDiagnosisIds: ["knee-osteoarthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["tendon-pole-tenderness", "tendon-resisted-extension", "tendon-single-leg-squat", "tendon-no-extension-loss"]
  },
  {
    id: "medial-joint-line",
    name: "内侧关节间隙",
    view: "anterior",
    description: "内侧胫股关节线附近疼痛",
    commonDiagnosisIds: ["meniscus-injury", "knee-osteoarthritis", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["pes-anserine-bursitis", "gout-inflammatory-arthritis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["meniscus-mcmurray", "meniscus-joint-line", "meniscus-thessaly", "meniscus-no-lachman", "cl-varus-valgus"]
  },
  {
    id: "lateral-joint-line",
    name: "外侧关节间隙",
    view: "anterior",
    description: "外侧胫股关节线附近疼痛",
    commonDiagnosisIds: ["meniscus-injury", "iliotibial-band-syndrome", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["knee-osteoarthritis", "patellofemoral-pain"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["meniscus-mcmurray", "meniscus-joint-line", "meniscus-thessaly", "itb-lateral-epicondyle", "itb-noble", "cl-varus-valgus"]
  },
  {
    id: "pes-anserine",
    name: "鹅足区",
    view: "anterior",
    description: "膝内下方、胫骨内侧近端疼痛",
    commonDiagnosisIds: ["pes-anserine-bursitis", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury", "collateral-ligament-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["pes-local-tenderness", "pes-resisted-flexion", "pes-stair-pain", "pes-no-joint-line"]
  },
  {
    id: "it-band",
    name: "髂胫束区",
    view: "anterior",
    description: "膝外侧、股骨外上髁附近疼痛",
    commonDiagnosisIds: ["iliotibial-band-syndrome", "collateral-ligament-injury"],
    differentialDiagnosisIds: ["meniscus-injury", "patellofemoral-pain"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["itb-lateral-epicondyle", "itb-noble", "itb-ober", "itb-no-meniscus"]
  },
  {
    id: "popliteal",
    name: "腘窝区",
    view: "posterior",
    description: "膝后方、腘窝胀痛或包块感",
    commonDiagnosisIds: ["popliteal-cyst", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning", "gout-inflammatory-arthritis"],
    recommendedExamIds: ["cyst-popliteal-fullness", "cyst-flexion-tightness", "cyst-no-dvt-like", "cyst-no-neurovascular"]
  },
  {
    id: "diffuse-swelling",
    name: "全膝弥漫肿胀",
    view: "anterior",
    description: "全膝疼痛、明显肿胀或积液",
    commonDiagnosisIds: ["gout-inflammatory-arthritis", "knee-osteoarthritis"],
    differentialDiagnosisIds: ["meniscus-injury", "cruciate-ligament-injury"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["infl-hot-swollen", "infl-effusion", "infl-rom-pain", "infl-no-systemic", "septic-passive-pain"]
  },
  {
    id: "referred-hip-lumbar",
    name: "腰髋牵涉样膝痛",
    view: "posterior",
    description: "膝痛定位不清，伴腰髋痛、麻木或放射痛",
    commonDiagnosisIds: ["knee-osteoarthritis", "patellofemoral-pain"],
    differentialDiagnosisIds: ["meniscus-injury", "pes-anserine-bursitis"],
    redFlagDiagnosisIds: ["septic-arthritis-warning"],
    recommendedExamIds: ["neurovascular-normal", "oa-no-hot-swelling", "pf-no-joint-line-lock", "cyst-no-neurovascular"]
  }
];
const lastMedicalReviewDate = "2026-06-04";
const aafpKneePainSource = {
  title: "AAFP Knee Pain in Adults and Adolescents: The Initial Evaluation",
  url: "https://www.aafp.org/pubs/afp/issues/2018/1101/p576.html",
  note: "用于核对膝痛初评、McMurray、Thessaly、Lachman、内外翻应力及红旗评估要点。"
};
const aptaLigamentSource = {
  title: "APTA/JOSPT Knee Ligament Sprain Clinical Practice Guideline",
  url: "https://pubmed.ncbi.nlm.nih.gov/29089004/",
  note: "用于核对膝韧带损伤体查和稳定性评估框架。"
};
const aptaPatellofemoralSource = {
  title: "APTA Patellofemoral Pain Clinical Practice Guideline",
  url: "https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/patellofemoral-pain",
  note: "用于核对髌股疼痛体查和运动康复宣教方向。"
};
const aafpRunningInjuriesSource = {
  title: "AAFP Common Running Injuries: Evaluation and Management",
  url: "https://www.aafp.org/pubs/afp/issues/2018/0415/p510.html",
  note: "用于核对髌腱病的下极压痛、下蹲诱发痛和髌股疼痛鉴别要点。"
};
const josptPatellarTendinopathySource = {
  title: "JOSPT Patellar Tendinopathy: Clinical Diagnosis, Load Management, and Advice",
  url: "https://pubmed.ncbi.nlm.nih.gov/26390269/",
  note: "用于核对髌腱病以髌骨下极局限痛和伸膝装置负荷痛为核心的诊断表述。"
};
const niceOaSource = {
  title: "NICE NG226 Osteoarthritis in over 16s: diagnosis and management",
  url: "https://www.nice.org.uk/guidance/NG226/chapter/recommendations",
  note: "用于核对骨关节炎诊疗沟通、运动、体重管理和复诊宣教。"
};
const aaosOaSource = {
  title: "AAOS Osteoarthritis of the Knee Guideline Resources",
  url: "https://www.aaos.org/quality/quality-programs/osteoarthritis-of-the-knee/",
  note: "用于补充膝骨关节炎循证资源和患者教育方向。"
};
const ottawaKneeRuleSource = {
  title: "Ottawa Knee Rule validation and rule description",
  url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3523897/",
  note: "用于急性膝外伤影像筛查提醒。"
};
const sourceCheckedGuide = (guide) => ({
  ...guide,
  reviewStatus: "source-checked",
  lastReviewedAt: lastMedicalReviewDate
});
const placeholderImageAuditNote = "当前为本地占位线稿资产位，未由 imagegen 生成；正式示意图替换后仍需医生审核。";
const examGuides = [
  sourceCheckedGuide({
    id: "meniscus-mcmurray",
    title: "McMurray试验",
    purpose: "评估半月板相关疼痛、弹响或机械性卡顿。",
    indications: ["关节间隙疼痛", "扭转后疼痛", "疑似半月板损伤"],
    steps: [
      "患者仰卧，髋膝屈曲，检查者一手握足跟或小腿远端，另一手触诊内外侧关节间隙。",
      "评估内侧半月板时常配合胫骨外旋和外翻应力；评估外侧半月板时常配合胫骨内旋和内翻应力。",
      "在保持轻柔控制的同时逐渐伸膝，观察是否诱发患者熟悉的关节间隙疼痛、弹响或卡顿。"
    ],
    positiveFinding: "诱发对应关节间隙疼痛、可触及/可闻弹响或卡顿，提示半月板病变可能；需结合病史、其他体查和影像判断。",
    cautions: ["急性明显肿胀、剧痛、疑似骨折/脱位或不能配合时避免强行旋转。", "单个特殊试验不能作为最终诊断依据。"],
    diagramPath: "assets/exam-guides/generated/meniscus-mcmurray.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource]
  }),
  sourceCheckedGuide({
    id: "meniscus-thessaly",
    title: "Thessaly试验",
    purpose: "通过负重旋转诱发半月板症状。",
    indications: ["疑似半月板损伤", "关节间隙痛伴卡顿"],
    steps: [
      "患者单腿站立，检查者可扶持患者双手以防跌倒。",
      "受检膝屈曲约20度，足底保持接触地面。",
      "嘱患者在可控范围内向内、向外旋转身体和膝部，观察是否诱发关节间隙疼痛、卡顿或绞锁感。"
    ],
    positiveFinding: "负重旋转时诱发关节间隙疼痛、卡顿或绞锁感，提示半月板病变可能。",
    cautions: ["不能负重、明显不稳、急性剧痛或跌倒风险高时不做该试验。", "检查者应全程保护，避免患者失衡。"],
    diagramPath: "assets/exam-guides/generated/meniscus-thessaly.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource]
  }),
  sourceCheckedGuide({
    id: "acl-lachman",
    title: "Lachman试验",
    purpose: "评估前交叉韧带稳定性。",
    indications: ["急性扭伤后不稳", "短时间内明显肿胀", "疑似前交叉韧带损伤"],
    steps: [
      "患者仰卧，膝关节屈曲约20-30度，股四头肌尽量放松。",
      "检查者一手稳定股骨远端，另一手握持胫骨近端。",
      "沿胫骨近端向前牵拉，比较双侧胫骨前移量和终末感。"
    ],
    positiveFinding: "与健侧相比胫骨前移增加，或终末感变软/缺失，提示前交叉韧带损伤可能。",
    cautions: ["需与健侧比较；疼痛保护、肌肉紧张和急性肿胀会影响判断。", "疑似膝关节脱位或神经血管异常时先处理安全问题。"],
    diagramPath: "assets/exam-guides/generated/acl-lachman.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaLigamentSource]
  }),
  sourceCheckedGuide({
    id: "cl-varus-valgus",
    title: "内外翻应力试验",
    purpose: "评估内/外侧副韧带疼痛和松弛。",
    indications: ["膝内侧或外侧疼痛", "内翻/外翻外伤机制"],
    steps: [
      "患者仰卧，先在膝伸直位轻柔评估，再在膝屈曲约20-30度位重复检查。",
      "固定股骨远端，向小腿施加外翻应力评估内侧副韧带，施加内翻应力评估外侧副韧带。",
      "记录疼痛部位、关节间隙开口程度、终末感，并与健侧比较。"
    ],
    positiveFinding: "局部韧带走行区疼痛、关节间隙开口增大或终末感异常，提示侧副韧带损伤可能。",
    cautions: ["急性外伤明显畸形、骨性压痛显著或疑似骨折/脱位时先行影像和安全评估。", "伸直位明显松弛需警惕复合韧带损伤。"],
    diagramPath: "assets/exam-guides/generated/cl-varus-valgus.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaLigamentSource]
  }),
  sourceCheckedGuide({
    id: "pf-grind",
    title: "髌骨研磨/压迫试验",
    purpose: "评估髌股关节来源疼痛。",
    indications: ["膝前痛", "上下楼或蹲起疼痛"],
    steps: [
      "患者仰卧或坐位，膝关节伸直放松，先观察髌骨位置和活动度。",
      "检查者轻柔压迫髌骨并可轻推髌骨向远端或沿滑车方向活动。",
      "必要时嘱患者轻收缩股四头肌，观察是否诱发其熟悉的膝前痛或明显摩擦感。"
    ],
    positiveFinding: "诱发熟悉的膝前痛、明显髌股摩擦痛或不适，可支持髌股关节受累；该试验刺激性较强，不能单独确诊。",
    cautions: ["避免用力过大；髌骨研磨/Clarke类试验假阳性较多，应结合下蹲痛、髌骨轨迹和功能表现判断。"],
    diagramPath: "assets/exam-guides/generated/pf-grind.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpKneePainSource, aptaPatellofemoralSource]
  }),
  sourceCheckedGuide({
    id: "tendon-pole-tenderness",
    title: "髌骨下极/上极压痛",
    purpose: "定位髌腱、股四头肌腱及其附着点来源的膝前方疼痛。",
    indications: ["髌骨下极疼痛", "髌骨上极疼痛", "跳跃、下蹲、上下楼或抗阻伸膝疼痛"],
    steps: [
      "患者仰卧或坐位，膝关节放松，先观察有无肿胀、瘀斑、髌骨位置异常、伸膝装置凹陷或不能主动伸膝。",
      "请患者先指出最痛点，再用指腹轻柔触诊髌骨下极、近端髌腱、髌腱走行至胫骨结节，记录是否复现其熟悉疼痛。",
      "若疼痛位于髌骨上方，继续触诊髌骨上极、股四头肌腱附着点及股四头肌腱近端，必要时与健侧比较。",
      "结合抗阻伸膝、单腿下蹲或下斜板下蹲诱发痛，区分单纯局部压痛、髌腱病、股四头肌腱病及髌股疼痛。"
    ],
    positiveFinding: "髌骨下极或近端髌腱局限压痛并复现患者熟悉疼痛，支持髌腱病；髌骨上极或股四头肌腱附着点局限压痛并复现疼痛，支持股四头肌腱病。单纯弥漫性髌周痛或髌骨关节面痛需考虑髌股疼痛等鉴别。",
    cautions: [
      "急性外伤后不能主动伸膝、可触及腱性缺损、髌骨位置异常、明显瘀斑肿胀或不能负重时，先排除髌腱/股四头肌腱断裂、髌骨骨折或脱位。",
      "触诊应轻柔并与健侧比较，不能把单点压痛单独作为最终诊断。"
    ],
    diagramPath: "assets/exam-guides/generated/tendon-pole-tenderness.png",
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: [aafpRunningInjuriesSource, josptPatellarTendinopathySource, aafpKneePainSource]
  })
];
function getKneePainRegions() {
  return painRegions;
}
function getExamItemsByIds(ids) {
  const seen = /* @__PURE__ */ new Set();
  const all = getKneeDiseaseProfiles().flatMap((disease) => [...disease.supportiveSigns, ...disease.negativeSigns]);
  return ids.map((id) => all.find((item) => item.id === id)).filter((item) => Boolean(item)).filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}
function getRecommendedExamItems(regionIds) {
  const ids = painRegions.filter((region) => regionIds.includes(region.id)).flatMap((region) => region.recommendedExamIds);
  return getExamItemsByIds(ids);
}
const gentleExamCaution = "检查动作应轻柔并与健侧比较；急性外伤、明显畸形、不能负重或神经血管异常时先进行安全评估。";
function buildExamGuideForItem(item) {
  const protocol = getExamGuideProtocol(item);
  return sourceCheckedGuide({
    id: item.id,
    title: item.name,
    purpose: protocol.purpose ?? item.purpose,
    indications: protocol.indications ?? ["结合疼痛区域、病史和候选诊断选择使用"],
    steps: protocol.steps,
    positiveFinding: protocol.positiveFinding,
    cautions: protocol.cautions,
    diagramPath: `assets/exam-guides/generated/${item.id}.png`,
    imageAuditNote: placeholderImageAuditNote,
    sourceRefs: protocol.sourceRefs
  });
}
function getExamGuideProtocol(item) {
  const id = item.id;
  const name = item.name;
  if (id.includes("lachman")) {
    return {
      purpose: "评估或排除前交叉韧带前向稳定性异常。",
      indications: ["扭转伤后肿胀或不稳", "半月板/侧副韧带损伤需要鉴别", "前交叉韧带损伤排查"],
      steps: [
        "患者仰卧，膝关节屈曲约20-30度，股四头肌尽量放松。",
        "检查者一手稳定股骨远端，另一手握持胫骨近端，避免直接压迫疼痛点。",
        "沿胫骨近端向前牵拉，比较双侧胫骨前移量和终末感，并记录是否诱发疼痛或不稳感。"
      ],
      positiveFinding: "与健侧相比胫骨前移增加、终末感变软或缺失，提示前交叉韧带损伤可能；阴性记录应说明未见明显前向不稳。",
      cautions: ["疼痛保护、肌肉紧张和急性肿胀会影响判断。", "疑似膝关节脱位或远端神经血管异常时不应反复应力检查。"],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }
  if (id.includes("varus-valgus") || id.includes("instability") || id.includes("opening") || id.includes("lcl")) {
    return {
      purpose: "评估内外侧副韧带疼痛、松弛和侧向稳定性。",
      indications: ["膝内侧或外侧疼痛", "外翻/内翻应力后发病", "需要排除侧副韧带不稳"],
      steps: [
        "患者仰卧，先观察有无畸形、明显肿胀、局部瘀斑和不能负重表现。",
        "先在膝伸直位轻柔施加内翻和外翻应力，再在膝屈曲约20-30度位重复检查。",
        "记录疼痛部位、关节间隙开口程度、终末感，并与健侧比较；必要时结合韧带走行区压痛定位。"
      ],
      positiveFinding: "局部韧带走行区疼痛、关节间隙开口增大或终末感异常，提示侧副韧带损伤或复合稳定性异常；阴性记录应说明未见明显侧向不稳。",
      cautions: ["疑似骨折/脱位、明显畸形或神经血管异常时先行影像和安全评估。", "伸直位明显松弛需警惕复合韧带损伤。"],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }
  if (id.includes("anterior-drawer")) {
    return {
      purpose: "评估前交叉韧带相关前向不稳。",
      indications: ["Lachman受限或需补充稳定性评估", "前交叉韧带损伤怀疑"],
      steps: [
        "患者仰卧，髋关节屈曲约45度、膝关节屈曲约90度，足部稳定于检查床。",
        "双手握住胫骨近端，确认腘绳肌尽量放松。",
        "向前牵拉胫骨近端，比较双侧前移量和终末感。"
      ],
      positiveFinding: "胫骨前移增加或终末感变软，提示前交叉韧带损伤可能；急性期阴性不能完全排除。",
      cautions: ["腘绳肌紧张会造成假阴性。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }
  if (id.includes("posterior-drawer")) {
    return {
      purpose: "评估后交叉韧带相关后向不稳。",
      indications: ["仪表盘样撞击伤", "胫骨后坠或后向不稳怀疑", "交叉韧带损伤鉴别"],
      steps: [
        "患者仰卧，髋关节屈曲约45度、膝关节屈曲约90度，足部稳定。",
        "先从侧面观察胫骨平台是否后坠，再双手握胫骨近端。",
        "向后推胫骨近端，比较双侧后移量和终末感。"
      ],
      positiveFinding: "胫骨后移增加、后坠征明显或终末感异常，提示后交叉韧带损伤可能。",
      cautions: ["明显多向不稳或神经血管异常时避免反复应力检查。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource, aptaLigamentSource]
    };
  }
  if (id.includes("fracture-signs")) {
    return {
      purpose: "识别骨折、脱位或需要优先影像评估的骨性损伤表现。",
      indications: ["急性外伤", "不能负重", "局限骨性压痛或明显肿胀"],
      steps: [
        "观察膝关节力线、畸形、瘀斑、肿胀和皮肤破损情况。",
        "轻柔触诊髌骨、腓骨小头、胫骨平台、股骨髁及疼痛最明显骨性区域。",
        "核对 Ottawa Knee Rule：年龄、髌骨孤立压痛、腓骨小头压痛、屈膝90度能力和连续负重行走4步能力。"
      ],
      positiveFinding: "局限骨性压痛、畸形、不能负重或符合 Ottawa Knee Rule 任一影像筛查条件时，应优先考虑影像评估。",
      cautions: ["疑似骨折/脱位时不应强行完成疼痛性活动度或稳定性试验。"],
      sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
    };
  }
  if (id.includes("joint-line") || id.includes("meniscus") || id.includes("lock")) {
    return {
      purpose: "评估关节间隙压痛、半月板相关机械症状和关节内病变线索。",
      indications: ["内外侧关节间隙疼痛", "卡顿、弹响、绞锁", "半月板或关节内病变鉴别"],
      steps: [
        "患者坐位或仰卧，膝关节轻度屈曲，使内外侧关节间隙更易触及。",
        "沿内侧和外侧关节线从前向后轻柔触诊，询问是否复现患者熟悉疼痛。",
        "询问并记录是否存在真正绞锁、伸直受限、弹响或卡顿；可在安全时结合 McMurray 或 Thessaly 试验。"
      ],
      positiveFinding: "固定关节间隙压痛、复现熟悉疼痛，或伴绞锁/卡顿等机械症状，支持半月板或关节内病变可能。",
      cautions: ["急性肿胀剧痛或不能负重时避免强行旋转诱发试验。", "关节间隙压痛不等同于半月板确诊，需结合病史、其他体查和影像。"],
      sourceRefs: [aafpKneePainSource]
    };
  }
  if (id.includes("effusion")) {
    return {
      purpose: "评估膝关节积液，帮助鉴别炎症、关节内损伤或退变急性加重。",
      indications: ["明显肿胀", "活动度受限", "急性炎症或关节内损伤怀疑"],
      steps: [
        "患者仰卧，膝关节伸直或轻度屈曲放松，双侧对比观察髌上囊和关节周围肿胀。",
        "少量积液可用挤压/波动试验；中大量积液可轻压髌上囊后做浮髌试验。",
        "记录积液程度、皮温、疼痛和活动受限情况，并结合红肿热痛及外伤史判断。"
      ],
      positiveFinding: "出现液波、浮髌感或髌上囊饱满，提示关节积液；伴红热或被动活动剧痛时需警惕感染或急性炎症。",
      cautions: ["疑似感染性关节炎时不要用普通康复建议替代进一步评估。", gentleExamCaution],
      sourceRefs: [aafpKneePainSource]
    };
  }
  if (id.includes("hot") || id.includes("swollen") || id.includes("rom-pain") || id.includes("passive-pain")) {
    return {
      purpose: "识别急性炎症、感染性关节炎或晶体性关节炎的红旗体征。",
      indications: ["红肿热痛", "急性单关节剧痛", "被动活动痛明显"],
      steps: [
        "观察膝关节有无弥漫红斑、明显肿胀、皮肤破损或穿刺/手术痕迹。",
        "用手背比较双膝皮温，轻柔评估压痛范围和积液情况。",
        "在患者可耐受范围内小幅度被动屈伸膝关节，记录是否出现明显深部关节痛或保护性抗拒。"
      ],
      positiveFinding: "明显红肿热痛、积液伴被动活动剧痛或全身感染表现时，应优先考虑感染性或急性炎症性关节炎评估。",
      cautions: ["疑似感染时应优先进一步检查或转诊，不应反复刺激检查。", "急性剧痛时只做必要的轻柔评估。"],
      sourceRefs: [aafpKneePainSource]
    };
  }
  if (id.includes("systemic") || id.includes("fever") || id.includes("immunosuppression")) {
    return {
      purpose: "排查感染性关节炎和全身感染风险背景。",
      indications: ["急性红肿热痛", "发热或寒战", "近期穿刺/手术或免疫抑制"],
      steps: [
        "测量或询问体温，记录寒战、乏力、全身不适等全身感染表现。",
        "追问糖尿病、免疫抑制用药、近期关节穿刺/注射/手术、皮肤感染或菌血症风险。",
        "结合关节红热、积液和被动活动痛判断是否需要优先实验室、关节液或急诊评估。"
      ],
      positiveFinding: "发热、寒战、免疫抑制或近期关节操作背景合并急性单关节红肿热痛时，应高度警惕感染性关节炎。",
      cautions: ["红旗风险存在时不应仅按痛风、滑膜炎或劳损处理。"],
      sourceRefs: [aafpKneePainSource]
    };
  }
  if (id.includes("trauma-instability") || id.includes("trauma-only")) {
    return {
      purpose: "核对外伤机制、机械诱因和结构损伤线索，避免漏诊急性损伤或感染。",
      indications: ["急性疼痛", "病因不清", "炎症与结构损伤鉴别"],
      steps: [
        "询问是否存在扭转、摔倒、撞击、运动急停变向或直接外伤机制。",
        "观察肿胀出现时间、是否能负重、是否有不稳、卡顿或不能伸直。",
        "根据病史选择必要的韧带、半月板、骨性压痛和红旗排查，不把缺乏外伤简单等同于低风险。"
      ],
      positiveFinding: "明确外伤机制、短时间肿胀、不能负重、不稳或锁定提示结构损伤风险；缺乏机械诱因而炎症表现明显时需警惕感染或炎症性关节炎。",
      cautions: ["病史筛查不能替代体查和必要辅助检查。"],
      sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
    };
  }
  if (id.includes("crepitus")) {
    return {
      purpose: "评估膝关节活动时骨擦感或摩擦音，辅助判断退变性改变。",
      indications: ["慢性膝痛", "活动后加重", "疑似骨关节炎"],
      steps: [
        "患者坐位或仰卧，暴露双膝并先观察肿胀、力线和活动受限。",
        "一手轻扶髌骨或关节线区域，嘱患者主动屈伸膝关节，必要时检查者轻柔被动屈伸。",
        "记录是否出现可触及或可闻及摩擦感、粗糙感，并说明是否伴随患者熟悉疼痛。"
      ],
      positiveFinding: "活动中出现骨擦感/摩擦音并伴慢性负荷痛，可支持退变性关节病变；单独摩擦音不能作为诊断依据。",
      cautions: ["不要为了听到摩擦音而反复强行屈伸疼痛膝。"],
      sourceRefs: [niceOaSource, aafpKneePainSource]
    };
  }
  if (id.includes("rom-limited")) {
    return {
      purpose: "评估膝关节屈伸活动度和疼痛性受限。",
      indications: ["活动受限", "关节积液", "退变、炎症或结构损伤鉴别"],
      steps: [
        "先让患者主动伸膝、屈膝，观察是否能完全伸直及屈曲范围。",
        "在疼痛可耐受范围内轻柔被动屈伸，比较主动和被动活动差异。",
        "记录伸直缺失、屈曲角度、疼痛位置、是否机械性卡阻或因疼痛保护受限。"
      ],
      positiveFinding: "屈伸活动度下降、伸直缺失或机械性卡阻提示关节内病变、积液、退变或疼痛保护，需要结合其他体查判断。",
      cautions: ["急性外伤后不能伸直或怀疑锁定时不要强行被动伸直。"],
      sourceRefs: [aafpKneePainSource]
    };
  }
  if (id.includes("tracking")) {
    return {
      purpose: "观察髌骨运动轨迹和髌股关节控制。",
      indications: ["膝前痛", "上下楼或蹲起痛", "髌股疼痛或髌骨不稳鉴别"],
      steps: [
        "患者坐位或仰卧，膝从屈曲到伸直主动活动，观察髌骨是否偏移、跳动或倾斜。",
        "必要时在站立位做小幅下蹲或台阶下落，观察动态力线和膝前痛是否复现。",
        "记录髌骨轨迹、疼痛诱发角度、股四头肌控制和双侧差异。"
      ],
      positiveFinding: "髌骨轨迹异常、动态内扣或活动中复现熟悉膝前痛，可支持髌股疼痛或髌骨控制异常。",
      cautions: ["急性脱位后明显肿胀或不稳时避免反复诱发。"],
      sourceRefs: [aptaPatellofemoralSource, aafpKneePainSource]
    };
  }
  if (id.includes("squat")) {
    return {
      purpose: "通过负重屈膝动作复现膝前痛、伸膝装置痛或功能性疼痛。",
      indications: ["上下楼或蹲起痛", "髌股疼痛", "髌腱/股四头肌腱病"],
      steps: [
        "确认患者能安全站立并可扶持墙面或检查床防跌倒。",
        "嘱患者做小幅双腿下蹲；若安全且需要，可做单腿下蹲或台阶下落观察。",
        "记录疼痛部位、诱发角度、膝内扣、髌骨轨迹和能否完成动作。"
      ],
      positiveFinding: "下蹲或单腿下蹲复现熟悉膝前痛、髌腱区痛或功能受限，支持髌股疼痛或伸膝装置负荷痛。",
      cautions: ["明显不稳、不能负重、急性外伤剧痛或跌倒风险高时不做负重诱发试验。"],
      sourceRefs: [aptaPatellofemoralSource, aafpRunningInjuriesSource]
    };
  }
  if (id.includes("extension-loss")) {
    return {
      purpose: "排查伸膝装置断裂或严重伸膝功能障碍。",
      indications: ["髌骨上下极外伤痛", "不能主动伸膝", "伸膝装置腱病或断裂鉴别"],
      steps: [
        "患者坐位或仰卧，先观察髌骨位置、局部凹陷、肿胀和瘀斑。",
        "嘱患者主动伸直膝关节或完成直腿抬高，必要时与健侧比较。",
        "轻柔触诊髌腱、髌骨下极、髌骨上极和股四头肌腱连续性。"
      ],
      positiveFinding: "不能主动伸膝、不能直腿抬高或触及腱性缺损，需警惕髌腱/股四头肌腱断裂或髌骨骨折。",
      cautions: ["疑似断裂或骨折时不要强行抗阻伸膝。"],
      sourceRefs: [aafpRunningInjuriesSource, aafpKneePainSource]
    };
  }
  if (id.includes("resisted-extension")) {
    return {
      purpose: "评估伸膝装置负荷痛，辅助判断髌腱或股四头肌腱受累。",
      indications: ["髌骨下极或上极疼痛", "跳跃、上下楼或蹲起痛", "伸膝用力痛"],
      steps: [
        "患者坐位，膝关节屈曲约30-60度，先确认可主动伸膝且无断裂红旗。",
        "检查者在小腿远端施加轻到中等阻力，嘱患者缓慢伸膝。",
        "记录疼痛是否位于髌骨下极/髌腱或髌骨上极/股四头肌腱，并与健侧比较。"
      ],
      positiveFinding: "抗阻伸膝复现髌腱或股四头肌腱附着点熟悉疼痛，支持伸膝装置腱病或负荷痛。",
      cautions: ["急性外伤后不能主动伸膝、明显凹陷或髌骨位置异常时禁做抗阻诱发。"],
      sourceRefs: [aafpRunningInjuriesSource, josptPatellarTendinopathySource]
    };
  }
  if (id.includes("pes")) {
    return {
      purpose: "定位鹅足滑囊或鹅足肌腱区域疼痛，并与关节内病变鉴别。",
      indications: ["膝内下方疼痛", "上下楼或起立痛", "鹅足滑囊炎/肌腱痛鉴别"],
      steps: [
        "患者仰卧或坐位，膝轻度屈曲，先让患者指出内下方最痛点。",
        "在胫骨内侧近端、关节线下方约数厘米处轻柔触诊鹅足区，并与内侧关节间隙区分。",
        "可在安全时做抗阻屈膝或上下台阶动作，记录是否复现鹅足区熟悉疼痛。"
      ],
      positiveFinding: "鹅足区局限压痛或抗阻屈膝/上下楼复现内下方熟悉疼痛，支持鹅足滑囊炎或鹅足肌腱痛。",
      cautions: ["局部红热明显、发热或疼痛快速加重时需排除感染或其他急性炎症。"],
      sourceRefs: [aafpKneePainSource, niceOaSource]
    };
  }
  if (id.includes("itb") || id.includes("ober") || id.includes("noble")) {
    return {
      purpose: "评估膝外侧髂胫束相关压痛、摩擦痛和软组织紧张。",
      indications: ["膝外侧疼痛", "跑步或反复屈伸后加重", "髂胫束综合征鉴别"],
      steps: [
        "先触诊股骨外上髁、外侧关节间隙和外侧副韧带走行，明确最痛点。",
        "Noble压迫可在膝屈伸过程中轻压股骨外上髁附近，观察约30度屈膝附近是否复现外侧痛。",
        "Ober试验可侧卧评估髂胫束紧张，同时记录髋膝代偿和是否诱发外侧膝痛。"
      ],
      positiveFinding: "股骨外上髁附近局限压痛、Noble压迫复现外侧膝痛或髂胫束紧张，支持髂胫束综合征；需与外侧半月板和外侧副韧带病变鉴别。",
      cautions: ["急性外伤、腓骨小头压痛或足背伸无力/麻木时优先排除骨性或神经损伤。"],
      sourceRefs: [aafpRunningInjuriesSource, aafpKneePainSource]
    };
  }
  if (id.includes("popliteal") || id.includes("flexion-tightness") || id.includes("dvt") || id.includes("neurovascular")) {
    if (id.includes("neurovascular")) {
      return {
        purpose: "排查远端神经血管受累或压迫风险。",
        indications: ["急性外伤", "腘窝包块或小腿症状", "麻木、无力或血运异常"],
        steps: [
          "检查足背动脉和胫后动脉搏动、足趾毛细血管再充盈和皮温颜色。",
          "检查足背伸、足跖屈、足趾活动及小腿/足部主要感觉区域。",
          "询问麻木、刺痛、无力、足冷或进行性肿胀，并与健侧比较记录。"
        ],
        positiveFinding: "远端脉搏减弱、毛细血管再充盈延迟、感觉运动异常或足冷，提示神经血管受累风险，需优先处理。",
        cautions: ["任何神经血管异常都不应被普通膝痛流程覆盖。"],
        sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
      };
    }
    return {
      purpose: "评估腘窝囊肿、后方紧张以及小腿血管相关红旗鉴别。",
      indications: ["腘窝胀痛或包块感", "屈膝受限", "小腿突然肿痛"],
      steps: [
        "患者俯卧或站立放松，观察腘窝是否饱满、包块、红热或双侧不对称。",
        "轻柔触诊腘窝包块边界、压痛和张力，屈伸膝关节观察紧胀变化。",
        "若小腿弥漫肿胀、压痛、皮温改变或突发疼痛，记录并优先考虑血管问题或囊肿破裂鉴别。"
      ],
      positiveFinding: "腘窝饱满/包块、屈膝紧胀或伴关节积液支持腘窝囊肿可能；小腿弥漫肿痛需警惕血栓或囊肿破裂。",
      cautions: ["疑似DVT或神经血管受压时应优先进一步评估，不做用力按压或按摩。"],
      sourceRefs: [aafpKneePainSource]
    };
  }
  return {
    purpose: item.purpose,
    indications: ["结合疼痛区域、病史和候选诊断选择使用"],
    steps: [
      `核对${name}的适用场景、疼痛部位和红旗禁忌。`,
      "按该体查的解剖定位轻柔完成检查，并与健侧或邻近区域比较。",
      "记录是否复现患者熟悉疼痛、出现异常活动、明显功能受限或需要进一步评估的表现。"
    ],
    positiveFinding: `${item.positiveMeaning}；需结合病史、其他体查和必要辅助检查综合判断。`,
    cautions: [gentleExamCaution],
    sourceRefs: [aafpKneePainSource]
  };
}
function getExamGuide(examId) {
  const explicit = examGuides.find((guide) => guide.id === examId);
  if (explicit) return explicit;
  const item = getExamItemsByIds([examId])[0];
  if (!item) {
    throw new Error(`Unknown exam guide: ${examId}`);
  }
  return buildExamGuideForItem(item);
}
const layerWeight = {
  common: 5,
  differential: 2
};
function getDiagnosisCandidates(regionIds, findings = {}) {
  const selectedRegions = painRegions.filter((region) => regionIds.includes(region.id));
  const candidateLayers = /* @__PURE__ */ new Map();
  const scoreMap = /* @__PURE__ */ new Map();
  for (const region of selectedRegions) {
    for (const id of region.commonDiagnosisIds) {
      candidateLayers.set(id, candidateLayers.get(id) ?? "common");
      scoreMap.set(id, (scoreMap.get(id) ?? 0) + layerWeight.common);
    }
    for (const id of region.differentialDiagnosisIds) {
      if (!candidateLayers.has(id)) candidateLayers.set(id, "differential");
      scoreMap.set(id, (scoreMap.get(id) ?? 0) + layerWeight.differential);
    }
    for (const id of region.redFlagDiagnosisIds) {
      candidateLayers.set(id, "red-flag");
      scoreMap.set(id, scoreMap.get(id) ?? 0);
    }
  }
  if (candidateLayers.size === 0) {
    for (const disease of getKneeDiseaseProfiles().slice(0, 5)) {
      candidateLayers.set(disease.id, disease.category === "warning" ? "red-flag" : "common");
      scoreMap.set(disease.id, disease.category === "warning" ? 0 : 1);
    }
  }
  return Array.from(candidateLayers.entries()).map(([id, layer]) => {
    const disease = getDiseaseById(id);
    const supportEvidence = [];
    const againstEvidence = [];
    let score = scoreMap.get(id) ?? 0;
    for (const item of disease.supportiveSigns) {
      const status = findings[item.id];
      if (status === "positive") {
        score += 4;
        supportEvidence.push(`${item.name}阳性`);
      }
      if (status === "negative") {
        score -= 3;
        againstEvidence.push(`${item.name}阴性`);
      }
    }
    for (const item of disease.negativeSigns) {
      const status = findings[item.id];
      if (status === "negative") {
        score += 1;
        supportEvidence.push(`${item.name}阴性`);
      }
      if (status === "positive") {
        score -= 3;
        againstEvidence.push(`${item.name}阳性`);
      }
    }
    const matchTone = layer === "red-flag" ? "danger" : score >= 7 ? "strong" : score <= 4 ? "muted" : "normal";
    return {
      id,
      name: disease.name,
      layer,
      typicalSymptoms: disease.typicalSymptoms,
      score,
      matchTone,
      supportEvidence,
      againstEvidence,
      redFlags: disease.redFlags
    };
  }).sort((a, b) => {
    if (a.layer === "red-flag" && b.layer !== "red-flag") return 1;
    if (a.layer !== "red-flag" && b.layer === "red-flag") return -1;
    return b.score - a.score || a.name.localeCompare(b.name, "zh-CN");
  });
}
const sideText = {
  left: "左膝",
  right: "右膝",
  bilateral: "双膝"
};
const joinItems = (items) => items.filter(Boolean).join("、");
function buildStructuredHistory(input) {
  const regionText = joinItems(input.painRegions);
  const qualityText = joinItems(input.painQuality);
  const aggravatingText = joinItems(input.aggravatingFactors);
  const relievingText = joinItems(input.relievingFactors);
  const associatedText = joinItems(input.associatedSymptoms);
  const neuroText = joinItems(input.neurologicSymptoms);
  const skinText = joinItems(input.skinChanges);
  const dangerText = joinItems(input.dangerScreening);
  const scoreText = input.painScore ? `NRS ${input.painScore}分` : "疼痛评分未填";
  const parts = [
    `患者${input.onsetTime || "起病时间未填"}${input.onsetPattern || "起病情况未填"}`,
    input.trigger ? `，${input.trigger}` : "",
    `，主要表现为${sideText[input.kneeSide]}${regionText ? `${regionText}疼痛` : "疼痛"}`,
    qualityText ? `，性质为${qualityText}` : "",
    `，${scoreText}`,
    input.course ? `，病程特点为${input.course}` : "",
    aggravatingText ? `，${aggravatingText}时加重` : "",
    relievingText ? `，${relievingText}后缓解` : "",
    associatedText ? `，伴${associatedText}` : "",
    neuroText ? `，${neuroText}` : "",
    skinText ? `，局部皮肤情况：${skinText}` : "",
    input.functionalImpact ? `，功能影响：${input.functionalImpact}` : "",
    input.priorCare ? `，既往诊疗：${input.priorCare}` : "",
    dangerText ? `，危险情况排查：${dangerText}` : "",
    input.patientWords ? `。补充：${input.patientWords}` : ""
  ];
  return `${parts.join("")}。`.replace("。。", "。");
}
function getKneeDiseaseProfiles() {
  return [
    {
      id: "knee-osteoarthritis",
      name: "膝骨关节炎",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["中老年慢性膝痛", "活动后加重", "晨僵通常较短", "上下楼或久行疼痛"],
      supportiveSigns: [
        exam("oa-crepitus", "膝关节骨擦感/摩擦音", "支持退变性关节病变", "活动时骨擦感支持骨关节炎", "膝关节活动未闻及明显骨擦音"),
        exam("oa-joint-line-tenderness", "内/外侧关节间隙压痛", "定位胫股关节受累区域", "关节间隙压痛支持胫股关节退变或半月板病变", "内外侧关节间隙无明显压痛"),
        exam("oa-rom-limited", "屈伸活动度受限", "评估功能受限程度", "屈伸活动受限提示关节退变、积液或疼痛保护", "膝关节屈伸活动度基本可")
      ],
      negativeSigns: [
        exam("oa-no-hot-swelling", "关节红肿热痛", "排除感染或急性炎症", "红肿热痛需警惕感染性或晶体性关节炎", "膝关节局部无明显红肿热痛"),
        exam("oa-no-instability", "内外翻/前后抽屉不稳", "排除韧带不稳", "不稳提示韧带损伤或关节失稳", "内外翻及前后抽屉试验未见明显不稳"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "髌股疼痛综合征", "痛风或假性痛风", "感染性关节炎", "腰椎或髋关节来源牵涉痛"],
      redFlags: ["急性红肿热痛伴发热", "不能负重", "明显外伤后畸形", "夜间静息痛持续加重"]
    },
    {
      id: "patellofemoral-pain",
      name: "髌股疼痛综合征",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝前痛", "上下楼、蹲起或久坐后加重", "无明确急性外伤"],
      supportiveSigns: [
        exam("pf-grind", "髌骨研磨/压迫试验", "评估髌股关节疼痛来源", "诱发膝前痛支持髌股关节受累", "髌骨研磨/压迫试验未诱发明显疼痛"),
        exam("pf-tracking", "髌骨轨迹异常", "观察髌骨运动轨迹", "轨迹异常提示髌股力线或软组织控制问题", "屈伸时髌骨轨迹未见明显异常"),
        exam("pf-squat-pain", "下蹲诱发膝前痛", "复现负重屈膝痛", "下蹲诱发膝前痛支持髌股疼痛", "下蹲未明显诱发膝前痛")
      ],
      negativeSigns: [
        exam("pf-no-effusion", "关节积液", "排除明显关节腔炎症或结构损伤", "积液明显需考虑半月板、韧带或炎症病变", "浮髌试验阴性，未见明显关节积液"),
        exam("pf-no-joint-line-lock", "关节间隙压痛/绞锁", "排除半月板病变", "关节间隙压痛伴绞锁提示半月板损伤", "关节间隙无固定压痛，未诉绞锁"),
        commonNeurovascularNegative
      ],
      differentials: ["膝骨关节炎", "髌腱病", "半月板损伤", "髌骨不稳", "髋关节或腰椎牵涉痛"],
      redFlags: ["急性脱位史", "明显关节积液", "不能伸膝", "发热伴膝前红肿"]
    },
    {
      id: "meniscus-injury",
      name: "半月板损伤/退变",
      category: "trauma",
      painTypes: ["acute-trauma", "chronic", "chronic-flare"],
      typicalSymptoms: ["关节间隙痛", "扭转后疼痛", "可伴弹响、卡顿或绞锁", "下蹲或上下楼加重"],
      supportiveSigns: [
        exam("meniscus-mcmurray", "McMurray试验", "诱发半月板相关疼痛或弹响", "疼痛或弹响支持半月板损伤", "McMurray试验阴性"),
        exam("meniscus-joint-line", "关节间隙压痛", "定位内/外侧半月板区域", "固定关节间隙压痛支持半月板病变", "内外侧关节间隙未触及固定压痛"),
        exam("meniscus-thessaly", "Thessaly试验", "负重旋转诱发半月板症状", "诱发关节间隙痛或卡顿支持半月板病变", "Thessaly试验未诱发明显疼痛或卡顿")
      ],
      negativeSigns: [
        exam("meniscus-no-lachman", "Lachman试验", "排除前交叉韧带不稳", "阳性提示前交叉韧带损伤", "Lachman试验阴性"),
        exam("meniscus-no-varus-valgus", "内外翻应力试验", "排除侧副韧带不稳", "疼痛伴松弛提示侧副韧带损伤", "内外翻应力试验未见明显疼痛或松弛"),
        commonNeurovascularNegative
      ],
      differentials: ["膝骨关节炎", "前交叉韧带损伤", "内/外侧副韧带损伤", "游离体", "髌股疼痛综合征"],
      redFlags: ["急性外伤后不能负重", "明显肿胀快速出现", "关节锁定不能伸直", "神经血管异常"]
    },
    {
      id: "collateral-ligament-injury",
      name: "内/外侧副韧带损伤",
      category: "trauma",
      painTypes: ["acute-trauma", "chronic-flare"],
      typicalSymptoms: ["膝内侧或外侧疼痛", "外翻/内翻应力后发病", "可有局部肿胀和不稳感"],
      supportiveSigns: [
        exam("cl-varus-valgus", "内外翻应力试验", "评估侧副韧带疼痛和松弛", "局部疼痛或松弛支持侧副韧带损伤", "内外翻应力试验阴性"),
        exam("cl-local-tenderness", "侧副韧带走行区压痛", "定位韧带附着点或走行区域", "沿韧带压痛支持侧副韧带损伤", "侧副韧带走行区无明显压痛"),
        exam("cl-opening", "关节间隙开口感", "判断损伤程度", "开口感提示韧带稳定性受损", "应力下未见明显开口感")
      ],
      negativeSigns: [
        exam("cl-no-lachman", "Lachman/前抽屉试验", "排除合并前交叉韧带损伤", "阳性提示前交叉韧带受累", "Lachman及前抽屉试验阴性"),
        exam("cl-no-meniscus-lock", "绞锁或明显弹响", "排除半月板损伤", "绞锁或弹响需考虑半月板病变", "未诉明显绞锁，McMurray试验未见阳性"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "前交叉韧带损伤", "鹅足滑囊炎", "腓骨小头损伤", "骨折"],
      redFlags: ["明显不稳不能行走", "外伤后畸形", "腓骨小头压痛", "远端麻木或足背动脉异常"]
    },
    {
      id: "cruciate-ligament-injury",
      name: "前/后交叉韧带损伤",
      category: "trauma",
      painTypes: ["acute-trauma"],
      typicalSymptoms: ["扭伤时可有断裂感或响声", "短时间内肿胀", "不稳或打软腿", "运动损伤后发病"],
      supportiveSigns: [
        exam("acl-lachman", "Lachman试验", "评估前交叉韧带稳定性", "胫骨前移增加或终末感差支持前交叉韧带损伤", "Lachman试验阴性"),
        exam("acl-anterior-drawer", "前抽屉试验", "评估前向不稳", "前抽屉阳性支持前交叉韧带损伤", "前抽屉试验阴性"),
        exam("pcl-posterior-drawer", "后抽屉试验", "评估后交叉韧带稳定性", "后抽屉阳性支持后交叉韧带损伤", "后抽屉试验阴性")
      ],
      negativeSigns: [
        exam("acl-no-varus-valgus", "内外翻应力试验", "排除侧副韧带合并损伤", "阳性提示侧副韧带受累", "内外翻应力试验未见明显不稳"),
        exam("acl-no-fracture-signs", "骨性压痛和畸形", "排除骨折或脱位", "骨性压痛或畸形需优先影像评估", "未见明显畸形及局限骨性压痛"),
        commonNeurovascularNegative
      ],
      differentials: ["半月板损伤", "侧副韧带损伤", "髌骨脱位", "胫骨平台骨折", "膝关节脱位后自复位"],
      redFlags: ["膝关节脱位可能", "神经血管异常", "短时间大量积血", "不能负重"]
    },
    {
      id: "pes-anserine-bursitis",
      name: "鹅足滑囊炎/鹅足肌腱痛",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝内下方疼痛", "上下楼或起立时加重", "局部压痛明显"],
      supportiveSigns: [
        exam("pes-local-tenderness", "鹅足区压痛", "定位胫骨内侧近端鹅足区域", "鹅足区局限压痛支持鹅足滑囊炎或肌腱痛", "鹅足区无明显压痛"),
        exam("pes-resisted-flexion", "抗阻屈膝诱发痛", "评估鹅足肌腱受累", "抗阻屈膝诱发疼痛支持肌腱受累", "抗阻屈膝未诱发明显疼痛"),
        exam("pes-stair-pain", "上下楼诱发内下方痛", "复现功能性疼痛", "上下楼诱发内下方痛支持鹅足区域病变", "上下楼未明显诱发鹅足区疼痛")
      ],
      negativeSigns: [
        exam("pes-no-joint-line", "关节间隙压痛", "排除半月板或关节内病变", "关节间隙固定压痛提示关节内病变", "关节间隙无固定压痛"),
        exam("pes-no-instability", "韧带不稳试验", "排除侧副韧带损伤", "内外翻不稳提示侧副韧带损伤", "内外翻应力试验阴性"),
        commonNeurovascularNegative
      ],
      differentials: ["内侧半月板损伤", "膝骨关节炎", "内侧副韧带损伤", "隐神经痛", "腰椎牵涉痛"],
      redFlags: ["局部红热明显", "发热", "近期外伤后不能负重", "夜间痛快速加重"]
    },
    {
      id: "patellar-quadriceps-tendinopathy",
      name: "髌腱/股四头肌腱病",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare", "acute-trauma"],
      typicalSymptoms: ["髌骨下极或上极疼痛", "跳跃、上下楼、蹲起加重", "局部压痛"],
      supportiveSigns: [
        exam("tendon-pole-tenderness", "髌骨下极/上极压痛", "定位髌腱或股四头肌腱附着点", "附着点压痛支持伸膝装置腱病", "髌骨上下极无明显压痛"),
        exam("tendon-resisted-extension", "抗阻伸膝诱发痛", "评估伸膝装置负荷痛", "抗阻伸膝疼痛支持髌腱或股四头肌腱受累", "抗阻伸膝未诱发明显疼痛"),
        exam("tendon-single-leg-squat", "单腿下蹲诱发痛", "复现负重伸膝装置疼痛", "单腿下蹲诱发局部疼痛支持腱病", "单腿下蹲未明显诱发局部疼痛")
      ],
      negativeSigns: [
        exam("tendon-no-extension-loss", "主动伸膝功能", "排除伸膝装置断裂", "不能主动伸膝需警惕肌腱断裂", "可主动伸直膝关节"),
        exam("tendon-no-effusion", "关节积液", "排除关节内病变", "积液明显提示关节内损伤或炎症", "未见明显关节积液"),
        commonNeurovascularNegative
      ],
      differentials: ["髌股疼痛综合征", "髌骨骨折", "髌腱断裂", "胫骨结节病变", "滑囊炎"],
      redFlags: ["外伤后不能主动伸膝", "髌骨位置异常", "明显凹陷或断裂感", "不能负重"]
    },
    {
      id: "iliotibial-band-syndrome",
      name: "髂胫束综合征",
      category: "tendon-bursa",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["膝外侧疼痛", "跑步或反复屈伸后加重", "股骨外上髁附近压痛"],
      supportiveSigns: [
        exam("itb-lateral-epicondyle", "股骨外上髁压痛", "定位髂胫束摩擦区域", "局部压痛支持髂胫束综合征", "股骨外上髁附近无明显压痛"),
        exam("itb-noble", "Noble压迫试验", "诱发髂胫束摩擦痛", "诱发外侧膝痛支持髂胫束综合征", "Noble压迫试验阴性"),
        exam("itb-ober", "Ober试验", "评估髂胫束紧张", "髂胫束紧张可支持外侧负荷异常", "Ober试验未见明显紧张")
      ],
      negativeSigns: [
        exam("itb-no-lcl", "外侧副韧带应力痛", "排除外侧副韧带损伤", "外翻/内翻应力痛或松弛需考虑韧带损伤", "外侧副韧带应力试验未见明显阳性"),
        exam("itb-no-meniscus", "外侧关节间隙压痛/绞锁", "排除外侧半月板损伤", "外侧关节间隙痛伴绞锁提示半月板病变", "外侧关节间隙无固定压痛，未诉绞锁"),
        commonNeurovascularNegative
      ],
      differentials: ["外侧半月板损伤", "外侧副韧带损伤", "髌股疼痛综合征", "腓总神经卡压", "髋外侧疼痛综合征"],
      redFlags: ["急性外伤后不能负重", "腓骨小头压痛", "足背伸无力或麻木", "局部红肿热痛"]
    },
    {
      id: "popliteal-cyst",
      name: "腘窝囊肿",
      category: "degenerative",
      painTypes: ["chronic", "chronic-flare"],
      typicalSymptoms: ["腘窝胀痛或包块感", "屈膝受限", "常伴关节内退变或积液"],
      supportiveSigns: [
        exam("cyst-popliteal-fullness", "腘窝饱满/包块", "评估腘窝囊性占位", "腘窝饱满或包块支持腘窝囊肿可能", "腘窝未触及明显包块"),
        exam("cyst-flexion-tightness", "屈膝紧胀感", "评估后方占位对活动影响", "屈膝紧胀支持腘窝囊肿或后方病变", "屈膝未诉明显腘窝紧胀"),
        exam("cyst-effusion", "关节积液", "寻找关节内诱因", "积液提示关节内退变或炎症可伴发囊肿", "未见明显关节积液")
      ],
      negativeSigns: [
        exam("cyst-no-dvt-like", "小腿明显肿胀压痛", "排除血栓或囊肿破裂表现", "小腿肿胀压痛需警惕血栓或囊肿破裂", "小腿无明显弥漫肿胀及压痛"),
        exam("cyst-no-neurovascular", "远端神经血管受压", "排除压迫并发症", "远端麻木、无力或血运异常需优先评估", "远端神经血管检查未见明显异常"),
        exam("cyst-no-hot-joint", "关节红热", "排除感染或急性炎症", "红热明显需警惕感染或炎症", "膝关节无明显红热")
      ],
      differentials: ["深静脉血栓", "半月板损伤", "膝骨关节炎伴积液", "软组织肿物", "腓肠肌损伤"],
      redFlags: ["小腿突然肿痛", "远端神经血管异常", "发热伴关节红肿", "包块快速增大"]
    },
    {
      id: "gout-inflammatory-arthritis",
      name: "痛风/炎症性关节炎",
      category: "inflammatory",
      painTypes: ["acute-trauma", "chronic-flare", "chronic"],
      typicalSymptoms: ["急性或反复发作关节痛", "红肿热痛", "可有高尿酸或炎症病史", "也需与感染鉴别"],
      supportiveSigns: [
        exam("infl-hot-swollen", "关节红肿热痛", "识别急性炎症表现", "明显红肿热痛支持炎症性或感染性关节炎", "膝关节无明显红肿热痛"),
        exam("infl-effusion", "浮髌试验/积液", "评估关节腔炎症", "积液支持关节腔炎症或结构损伤", "浮髌试验阴性，未见明显积液"),
        exam("infl-rom-pain", "被动活动痛", "判断炎症或感染刺激", "被动活动明显痛需警惕急性炎症或感染", "被动活动未诱发明显剧痛")
      ],
      negativeSigns: [
        exam("infl-no-trauma-instability", "外伤和不稳试验", "排除急性结构损伤", "不稳或明确外伤机制提示韧带/骨性损伤", "未见明确外伤机制，稳定性试验未见明显异常"),
        exam("infl-no-systemic", "寒战/高热/全身中毒表现", "排除感染性关节炎", "寒战高热或全身症状需优先感染评估", "未诉寒战高热等明显全身感染表现"),
        commonNeurovascularNegative
      ],
      differentials: ["感染性关节炎", "膝骨关节炎急性滑膜炎", "半月板损伤", "类风湿关节炎", "反应性关节炎"],
      redFlags: ["发热或寒战", "单关节急性红肿热痛", "免疫抑制或近期穿刺/手术", "被动活动剧痛"]
    },
    {
      id: "septic-arthritis-warning",
      name: "感染性关节炎警示",
      category: "warning",
      painTypes: ["acute-trauma", "chronic-flare", "chronic"],
      typicalSymptoms: ["急性单关节剧痛", "发热或全身不适", "明显红肿热痛", "被动活动痛明显"],
      supportiveSigns: [
        exam("septic-fever", "体温/全身感染表现", "识别感染风险", "发热或全身感染表现支持感染性关节炎风险", "目前未见明确发热或全身感染表现"),
        exam("septic-passive-pain", "被动活动剧痛", "识别关节腔感染刺激", "被动活动剧痛需高度警惕感染性关节炎", "被动活动未诱发剧痛"),
        exam("septic-hot-effusion", "红热伴积液", "识别急性关节炎表现", "红热伴积液提示感染或晶体性关节炎，需进一步评估", "未见明显红热伴积液")
      ],
      negativeSigns: [
        exam("septic-no-trauma-only", "单纯机械诱因", "避免把感染误判为劳损", "缺乏机械诱因且炎症表现明显时不能按普通劳损处理", "症状可由机械负荷解释，但仍需结合感染风险判断"),
        exam("septic-no-immunosuppression", "免疫抑制/近期穿刺手术", "识别感染高危背景", "免疫抑制或近期穿刺手术增加感染风险", "未询及免疫抑制或近期关节穿刺/手术史"),
        commonNeurovascularNegative
      ],
      differentials: ["痛风或假性痛风", "蜂窝织炎", "膝骨关节炎急性滑膜炎", "化脓性滑囊炎", "外伤后血肿"],
      redFlags: ["感染性关节炎疑似时不应延误转诊或进一步检查", "发热", "被动活动剧痛", "免疫抑制"]
    }
  ];
}
function getDiseaseById(diseaseId) {
  const disease = getKneeDiseaseProfiles().find((item) => item.id === diseaseId);
  if (!disease) {
    throw new Error(`Unknown knee disease profile: ${diseaseId}`);
  }
  return disease;
}
function getSafetyAlerts(input) {
  const selectedLabels = redFlagOptions.filter((option) => input.redFlagIds.includes(option.id)).map((option) => option.label);
  const alerts = [];
  if (input.painType === "acute-trauma") {
    alerts.push({
      id: "ottawa-knee-rule",
      title: "Ottawa Knee Rule 影像筛查提醒",
      severity: "notice",
      detail: "急性膝外伤请核对：年龄≥55岁、髌骨孤立压痛、腓骨小头压痛、屈膝不能达90度、不能负重（伤后及门诊不能连续负重行走4步）。满足任一项时应考虑先行影像评估。"
    });
  }
  if (selectedLabels.length > 0) {
    const infectionRelated = input.redFlagIds.some((id) => id === "fever" || id === "hot-swollen-joint");
    const neurovascularRelated = input.redFlagIds.includes("neurovascular-deficit");
    alerts.push({
      id: "urgent-red-flags",
      title: "红旗征象优先处理",
      severity: "urgent",
      detail: `已勾选：${selectedLabels.join("、")}。请优先排除${infectionRelated ? "感染、" : ""}骨折/脱位${neurovascularRelated ? "及神经血管损伤" : ""}，必要时转急诊或进一步检查。`
    });
  }
  return alerts;
}
const patientEducationTemplates = [
  {
    diagnosisId: "knee-osteoarthritis",
    summary: "辅助宣教：膝骨关节炎多与退变、负荷和肌力控制相关，治疗目标是减痛、改善功能和减少急性加重。",
    activityAdvice: "活动调整：避免长时间连续上下楼、深蹲和负重久行；保留能耐受的日常活动，避免完全卧床。",
    exerciseAdvice: "运动/康复：建议在疼痛可耐受范围内进行治疗性运动，包括股四头肌和髋周肌力训练、关节活动度训练和低冲击有氧活动。",
    weightAdvice: "体重管理：如超重，建议逐步减重以降低膝关节负荷。",
    followUpAdvice: "复诊/检查：若疼痛持续、功能下降或反复积液，可结合病情完善负重位X线、超声或其他检查并复诊评估。",
    redFlagReturnAdvice: "急诊/提前复诊：出现发热、明显红肿热痛、不能负重、外伤后畸形或夜间静息痛明显加重时及时就医。",
    sourceRefs: [niceOaSource, aaosOaSource]
  },
  {
    diagnosisId: "patellofemoral-pain",
    summary: "辅助宣教：髌股疼痛常与髌股负荷、下肢力线控制和肌力耐力不足相关。",
    activityAdvice: "活动调整：短期减少反复深蹲、跑跳、长时间下楼和久坐后突然起立等诱发动作。",
    exerciseAdvice: "运动/康复：以髋周和股四头肌训练、髌股负荷管理、动作控制训练为主，循序渐进恢复上下楼和下蹲。",
    weightAdvice: "体重管理：如体重增加明显，建议配合体重管理以降低髌股关节负荷。",
    followUpAdvice: "复诊/检查：若规范活动调整和训练后仍持续疼痛、明显积液或不稳，应复诊评估是否存在半月板、韧带或髌骨不稳等问题。",
    redFlagReturnAdvice: "急诊/提前复诊：出现急性脱位、不能主动伸膝、明显红肿热痛或发热时及时就医。",
    sourceRefs: [aptaPatellofemoralSource, aafpKneePainSource]
  },
  {
    diagnosisId: "meniscus-injury",
    summary: "辅助宣教：半月板损伤/退变常表现为关节间隙痛，可伴卡顿、弹响或绞锁，需结合体查和影像判断。",
    activityAdvice: "活动调整：短期避免反复扭转、深蹲、跪地和突然变向；可按疼痛耐受保留平地短距离活动。",
    exerciseAdvice: "运动/康复：以恢复关节活动度、股四头肌激活和逐步负重训练为主，避免在明显绞锁或急性肿胀时强行训练。",
    weightAdvice: "体重管理：如合并退变或体重超标，建议控制体重以减少胫股关节负荷。",
    followUpAdvice: "复诊/检查：若反复绞锁、不能伸直、急性肿胀或保守处理后症状持续，建议复诊并考虑MRI等进一步评估。",
    redFlagReturnAdvice: "急诊/提前复诊：外伤后不能负重、关节锁定不能伸直、明显畸形或远端麻木血运异常时及时就医。",
    sourceRefs: [aafpKneePainSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "collateral-ligament-injury",
    summary: "辅助宣教：内/外侧副韧带损伤多与内翻或外翻应力有关，重点是保护稳定性和避免再次牵拉。",
    activityAdvice: "活动调整：急性期减少侧向应力、急转急停和不平地行走；必要时按医生判断使用保护性支具或辅助负重。",
    exerciseAdvice: "运动/康复：在疼痛和肿胀控制后逐步进行活动度、股四头肌和髋周稳定训练，再恢复变向运动。",
    weightAdvice: "体重管理：如超重，建议减轻体重以减少膝关节内外侧负荷。",
    followUpAdvice: "复诊/检查：若存在明显松弛、不稳、合并韧带损伤可能或急性外伤后不能负重，应复诊并考虑影像评估。",
    redFlagReturnAdvice: "急诊/提前复诊：明显畸形、神经血管异常、腓骨小头压痛或不能负重时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaLigamentSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "cruciate-ligament-injury",
    summary: "辅助宣教：前/后交叉韧带损伤常与扭转、急停或直接撞击有关，可出现快速肿胀和不稳。",
    activityAdvice: "活动调整：在明确稳定性前避免跑跳、变向、下蹲负重和自行测试不稳动作。",
    exerciseAdvice: "运动/康复：早期以消肿、恢复伸膝和股四头肌激活为主，后续是否进行渐进抗阻和运动重返训练需结合稳定性评估。",
    weightAdvice: "体重管理：保持合理体重有助于减轻膝关节负荷和康复压力。",
    followUpAdvice: "复诊/检查：明显不稳、快速积血、运动损伤后打软腿或合并半月板体征时，建议复诊并考虑MRI或专科评估。",
    redFlagReturnAdvice: "急诊/提前复诊：疑似膝关节脱位、自复位后麻木/血运异常、不能负重或明显畸形时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaLigamentSource, ottawaKneeRuleSource]
  },
  {
    diagnosisId: "pes-anserine-bursitis",
    summary: "辅助宣教：鹅足滑囊炎/鹅足肌腱痛常表现为膝内下方局限疼痛，与反复负荷、下肢力线和邻近退变有关。",
    activityAdvice: "活动调整：短期减少反复上下楼、久站后突然起步、深蹲和内侧受力明显的活动。",
    exerciseAdvice: "运动/康复：可逐步进行腘绳肌、股四头肌和髋周肌群训练，配合柔韧性和步态负荷调整。",
    weightAdvice: "体重管理：如超重，建议体重管理以减轻内侧膝负荷。",
    followUpAdvice: "复诊/检查：若局部红热明显、疼痛快速加重或与关节间隙痛难以区分，应复诊评估半月板、骨关节炎或炎症问题。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、局部红热明显、不能负重或夜间痛快速加重时及时就医。",
    sourceRefs: [aafpKneePainSource, niceOaSource]
  },
  {
    diagnosisId: "patellar-quadriceps-tendinopathy",
    summary: "辅助宣教：髌腱/股四头肌腱病多与伸膝装置反复负荷相关，疼痛常位于髌骨下极或上极。",
    activityAdvice: "活动调整：短期降低跳跃、跑步冲刺、深蹲和上下楼量，避免疼痛明显时硬撑训练。",
    exerciseAdvice: "运动/康复：在疼痛可控范围内逐步进行伸膝装置负荷训练和髋膝控制训练，训练量应分级递增。",
    weightAdvice: "体重管理：合理体重可降低伸膝装置和髌股关节负荷。",
    followUpAdvice: "复诊/检查：若外伤后不能主动伸膝、髌骨位置异常或持续疼痛影响功能，应复诊评估肌腱断裂或其他病变。",
    redFlagReturnAdvice: "急诊/提前复诊：突然不能主动伸膝、明显凹陷或断裂感、不能负重时及时就医。",
    sourceRefs: [aafpKneePainSource, aptaPatellofemoralSource]
  },
  {
    diagnosisId: "iliotibial-band-syndrome",
    summary: "辅助宣教：髂胫束综合征常见于跑步或反复屈伸后膝外侧疼痛，重点是负荷管理和髋膝控制。",
    activityAdvice: "活动调整：短期减少跑量、下坡跑、反复屈伸和引起膝外侧疼痛的训练内容。",
    exerciseAdvice: "运动/康复：逐步进行髋外展/外旋肌群力量、下肢力线控制和柔韧性训练，恢复跑步需循序渐进。",
    weightAdvice: "体重管理：如体重明显增加，建议控制体重以减少外侧膝负荷。",
    followUpAdvice: "复诊/检查：若伴外伤、关节间隙绞锁、外侧副韧带不稳或神经症状，应复诊排除其他疾病。",
    redFlagReturnAdvice: "急诊/提前复诊：腓骨小头压痛、足背伸无力/麻木、不能负重或局部红肿热痛时及时就医。",
    sourceRefs: [aafpKneePainSource]
  },
  {
    diagnosisId: "popliteal-cyst",
    summary: "辅助宣教：腘窝囊肿常与关节内积液或退变相关，表现为膝后方胀痛、包块感或屈膝紧张。",
    activityAdvice: "活动调整：避免长时间深屈膝、反复蹲跪和引起后方胀痛的活动。",
    exerciseAdvice: "运动/康复：在明确无红旗问题后，可围绕原发膝关节病变进行活动度和肌力训练，避免压迫包块。",
    weightAdvice: "体重管理：如合并退变和超重，建议体重管理以降低关节积液和负荷相关症状。",
    followUpAdvice: "复诊/检查：若包块增大、反复积液或需鉴别血栓/软组织肿物，可复诊完善超声等检查。",
    redFlagReturnAdvice: "急诊/提前复诊：小腿突然肿痛、远端麻木无力、血运异常、发热伴红肿时及时就医。",
    sourceRefs: [aafpKneePainSource, niceOaSource]
  },
  {
    diagnosisId: "gout-inflammatory-arthritis",
    summary: "辅助宣教：痛风/炎症性关节炎可表现为急性红肿热痛，也需与感染性关节炎鉴别。",
    activityAdvice: "活动调整：急性红肿热痛期减少负重和刺激，避免自行强行热敷或训练。",
    exerciseAdvice: "运动/康复：急性炎症控制后再逐步恢复活动度和低冲击运动，不在明显红肿热痛期进行强负荷训练。",
    weightAdvice: "体重管理：如合并肥胖或代谢异常，建议长期体重和生活方式管理，并由医生评估相关实验室检查。",
    followUpAdvice: "复诊/检查：反复发作、单关节明显积液或诊断不清时，建议复诊评估炎症指标、尿酸、关节液或影像。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、寒战、被动活动剧痛、免疫抑制或近期穿刺/手术后红肿热痛时及时就医。",
    sourceRefs: [aafpKneePainSource]
  },
  {
    diagnosisId: "septic-arthritis-warning",
    summary: "辅助宣教：感染性关节炎警示属于红旗层提示，疑似时应优先进一步评估或转诊。",
    activityAdvice: "活动调整：不要以普通劳损或退变处理替代感染排查，避免自行按摩、强行活动或延误就医。",
    exerciseAdvice: "运动/康复：不要以普通康复训练替代进一步评估；在感染排除或处理前不建议进行主动强化训练。",
    weightAdvice: "体重管理：当前重点不是体重管理，而是尽快明确是否存在感染或其他急症。",
    followUpAdvice: "复诊/检查：需根据医生判断尽快完善血常规、炎症指标、关节液检查、影像或急诊/专科评估。",
    redFlagReturnAdvice: "急诊/提前复诊：发热、寒战、明显红肿热痛、被动活动剧痛、免疫抑制或近期关节穿刺/手术后症状加重时立即就医。",
    sourceRefs: [aafpKneePainSource]
  }
];
function getPatientEducationTemplate(diagnosisId) {
  return patientEducationTemplates.find((template) => template.diagnosisId === diagnosisId);
}
function buildPatientEducation(confirmedDiagnoses = []) {
  if (confirmedDiagnoses.length === 0) {
    return "健康宣教：未确认最终诊断，暂不按候选诊断自动生成宣教。";
  }
  const hasRedFlagDiagnosis = confirmedDiagnoses.some((diagnosis) => getDiseaseById(diagnosis.id).category === "warning");
  const templates = confirmedDiagnoses.map((diagnosis) => ({ diagnosis, template: getPatientEducationTemplate(diagnosis.id) })).filter((item) => Boolean(item.template));
  if (hasRedFlagDiagnosis) {
    const redFlagTemplates = templates.filter((item) => getDiseaseById(item.diagnosis.id).category === "warning");
    const lines = redFlagTemplates.map(
      ({ diagnosis, template }, index) => `${index + 1}. ${diagnosis.name}：${template.summary}${template.activityAdvice}${template.exerciseAdvice}${template.followUpAdvice}${template.redFlagReturnAdvice}`
    );
    return ["健康宣教", ...lines].join("\n");
  }
  return [
    "健康宣教",
    ...templates.map(
      ({ diagnosis, template }, index) => `${index + 1}. ${diagnosis.name}：${template.summary}${template.activityAdvice}${template.exerciseAdvice}${template.weightAdvice}${template.followUpAdvice}${template.redFlagReturnAdvice}`
    )
  ].join("\n");
}
const formatList = (items) => items.length > 0 ? items.join("；") : "未填写";
const formatNumberedDiagnoses = (diagnoses) => diagnoses.map((diagnosis, index) => `${index + 1}. ${diagnosis.name}`).join("；");
function buildGeneratedRecord(input) {
  const disease = getDiseaseById(input.diseaseId);
  const baseExamItems = input.painRegionIds && input.painRegionIds.length > 0 ? getRecommendedExamItems(input.painRegionIds) : [
    ...disease.supportiveSigns,
    ...disease.negativeSigns
  ];
  const findingMap = input.examFindings ?? Object.fromEntries([
    ...input.positiveExamIds.map((id) => [id, "positive"]),
    ...input.negativeExamIds.map((id) => [id, "negative"])
  ]);
  const explicitFindingItems = getExamItemsByIds(Object.keys(findingMap));
  const allExamItems = [...explicitFindingItems, ...baseExamItems].filter(
    (item, index, items) => items.findIndex((candidate) => candidate.id === item.id) === index
  );
  const positiveLines = allExamItems.filter((item) => findingMap[item.id] === "positive").map((item) => `${item.name}阳性（${item.positiveMeaning}）`);
  const checkedNegativeLines = allExamItems.filter((item) => findingMap[item.id] === "negative").map((item) => `${item.name}阴性（${item.negativeTemplate}）`);
  const unconfirmedSupportive = baseExamItems.filter((item) => !findingMap[item.id] || findingMap[item.id] === "unknown").map((item) => `${item.name}未确认`);
  const redFlagLabels = redFlagOptions.filter((option) => input.redFlagIds.includes(option.id)).map((option) => option.label);
  const alerts = getSafetyAlerts({
    painType: input.painType,
    redFlagIds: input.redFlagIds
  });
  const patientLine = [input.patientName || "未填写姓名", input.gender || "未填写性别", input.age ? `${input.age}岁` : "未填写年龄"].join("，");
  const painTypeText = {
    chronic: "慢性膝痛",
    "acute-trauma": "急性外伤相关膝痛",
    "chronic-flare": "慢性膝痛近期加重"
  };
  const historyText = input.structuredHpi ? buildStructuredHistory(input.structuredHpi) : input.history || "未填写";
  const diagnosisText = input.confirmedDiagnoses && input.confirmedDiagnoses.length > 0 ? formatNumberedDiagnoses(input.confirmedDiagnoses) : `${disease.name}？（辅助提示，最终诊断由医生结合病史、查体及辅助检查确认）`;
  const confirmedDiagnosisNames = new Set((input.confirmedDiagnoses ?? []).map((diagnosis) => diagnosis.name));
  const candidateDifferentials = input.painRegionIds && input.painRegionIds.length > 0 ? getDiagnosisCandidates(input.painRegionIds, findingMap).filter((candidate) => !confirmedDiagnosisNames.has(candidate.name)).map((candidate) => candidate.name) : disease.differentials;
  const educationText = buildPatientEducation(input.confirmedDiagnoses ?? []);
  const recordText = [
    "门诊病历草稿（医生审核后复制）",
    "",
    `患者信息：${patientLine}`,
    `主诉：${input.chiefComplaint || "未填写"}`,
    `现病史：${historyText} 疼痛类型：${painTypeText[input.painType]}。疑似方向：${disease.name}。典型症状参考：${formatList(
      disease.typicalSymptoms
    )}。`,
    `既往史/相关病史：${input.pastHistory || "未填写"}`,
    "",
    "专科查体：",
    `阳性体征：${positiveLines.length > 0 ? positiveLines.join("；") : "本次尚未勾选明确阳性体征"}`,
    `阴性/排除体征：${checkedNegativeLines.length > 0 ? checkedNegativeLines.join("；") : "本次尚未勾选明确阴性体征"}`,
    `待补查体：${unconfirmedSupportive.length > 0 ? unconfirmedSupportive.join("；") : "疑似疾病相关支持体征均已确认"}`,
    `红旗征象：${redFlagLabels.length > 0 ? redFlagLabels.join("；") : "未勾选明显红旗征象"}`,
    "",
    `辅助检查：根据病情及医生判断完善影像、实验室或超声等检查。`,
    `初步诊断：${diagnosisText}`,
    `鉴别诊断提示：${formatList(candidateDifferentials)}`,
    `处理意见占位：本工具不生成处方剂量；请医生结合病情制定检查、治疗、宣教及复诊计划。`,
    educationText,
    alerts.length > 0 ? `安全提醒：${alerts.map((alert) => `${alert.title}：${alert.detail}`).join("；")}` : "安全提醒：无额外红旗提醒。",
    input.notes ? `医生补充：${input.notes}` : "医生补充：",
    "",
    "提示：以上内容为规则模板生成的辅助草稿，需医生逐项核对后再复制进正式门诊病历系统。"
  ].join("\n");
  return {
    recordText,
    copied: false,
    saved: false,
    requiresDoctorConfirmation: true,
    generatedAt: (/* @__PURE__ */ new Date()).toISOString()
  };
}
const painTypeLabels = {
  chronic: "慢性疼痛",
  "acute-trauma": "急性外伤",
  "chronic-flare": "慢性伴近期加重"
};
const sideLabels = {
  left: "左膝",
  right: "右膝",
  bilateral: "双膝"
};
const onsetPatternOptions = ["逐渐起病", "急性起病", "反复发作", "慢性迁延"];
const painQualityOptions = ["酸胀", "刺痛", "钝痛", "锐痛", "烧灼样痛", "胀痛"];
const factorOptions = ["行走", "上下楼", "下蹲", "久坐后起立", "跑跳", "负重"];
const reliefOptions = ["休息", "热敷", "制动", "减少活动", "口服止痛药后"];
const associatedOptions = ["卡顿", "弹响", "绞锁", "肿胀", "打软腿", "活动受限"];
const dangerOptions = ["无发热", "无不能负重", "无明显畸形", "无夜间静息痛", "无神经血管异常"];
const createStructuredHpi = (kneeSide = "right", painRegions2 = []) => ({
  kneeSide,
  onsetTime: "1周前",
  onsetPattern: "逐渐起病",
  trigger: "",
  painRegions: painRegions2,
  painQuality: ["酸胀"],
  painScore: "5",
  course: "",
  aggravatingFactors: [],
  relievingFactors: [],
  associatedSymptoms: [],
  neurologicSymptoms: ["无麻木无力"],
  skinChanges: ["无明显红肿热胀"],
  functionalImpact: "",
  priorCare: "",
  dangerScreening: [],
  patientWords: ""
});
const createEmptyInput = () => ({
  patientName: "",
  gender: "",
  age: "",
  chiefComplaint: "",
  history: "",
  pastHistory: "",
  painType: "chronic",
  diseaseId: "knee-osteoarthritis",
  positiveExamIds: [],
  negativeExamIds: [],
  redFlagIds: [],
  notes: "",
  kneeSide: "right",
  painRegionIds: [],
  examFindings: {},
  structuredHpi: createStructuredHpi()
});
const parseSavedInput = (record) => {
  try {
    const parsed = JSON.parse(record.inputJson);
    return {
      ...createEmptyInput(),
      ...parsed,
      structuredHpi: {
        ...createStructuredHpi(parsed.kneeSide ?? "right"),
        ...parsed.structuredHpi ?? {}
      },
      examFindings: parsed.examFindings ?? {}
    };
  } catch {
    return createEmptyInput();
  }
};
const regionNamesFor = (regionIds, regions) => regionIds.map((id) => regions.find((region) => region.id === id)?.name).filter((name) => Boolean(name));
const makeChiefComplaint = (kneeSide, regionNames) => {
  const regionText = regionNames.length > 0 ? `${regionNames.join("、")}` : "";
  return `${sideLabels[kneeSide]}${regionText}疼痛`;
};
function App() {
  const [selectedJointId, setSelectedJointId] = reactExports.useState(null);
  const [workflowMode, setWorkflowMode] = reactExports.useState("location");
  const [input, setInput] = reactExports.useState(() => createEmptyInput());
  const [recordText, setRecordText] = reactExports.useState("");
  const [savedCases, setSavedCases] = reactExports.useState([]);
  const [editingCaseId, setEditingCaseId] = reactExports.useState(null);
  const [databasePath, setDatabasePath] = reactExports.useState("浏览器预览模式不保存到本机数据库");
  const [saveStatus, setSaveStatus] = reactExports.useState("");
  const [copyStatus, setCopyStatus] = reactExports.useState("");
  const [selectedChiefComplaintTemplateId, setSelectedChiefComplaintTemplateId] = reactExports.useState("");
  const [activeExamGuide, setActiveExamGuide] = reactExports.useState(null);
  const [diagnosisDraft, setDiagnosisDraft] = reactExports.useState(null);
  const [diagnosisSelectValue, setDiagnosisSelectValue] = reactExports.useState("");
  const joints = getJointOptions();
  const regions = getKneePainRegions();
  const diseases = getKneeDiseaseProfiles();
  const selectedDisease = reactExports.useMemo(() => getDiseaseById(input.diseaseId), [input.diseaseId]);
  const selectedRegionIds = input.painRegionIds ?? [];
  const selectedRegionNames = reactExports.useMemo(() => regionNamesFor(selectedRegionIds, regions), [regions, selectedRegionIds]);
  const structuredHpi = input.structuredHpi ?? createStructuredHpi(input.kneeSide ?? "right", selectedRegionNames);
  const examFindings = input.examFindings ?? {};
  const recommendedExams = reactExports.useMemo(() => getRecommendedExamItems(selectedRegionIds), [selectedRegionIds]);
  const diagnosisCandidates = reactExports.useMemo(
    () => getDiagnosisCandidates(selectedRegionIds, examFindings),
    [selectedRegionIds, examFindings]
  );
  const chiefComplaintTemplates2 = reactExports.useMemo(() => getChiefComplaintTemplates(input.diseaseId), [input.diseaseId]);
  const alerts = reactExports.useMemo(
    () => getSafetyAlerts({ painType: input.painType, redFlagIds: input.redFlagIds }),
    [input.painType, input.redFlagIds]
  );
  const hpiPreview = reactExports.useMemo(() => buildStructuredHistory({ ...structuredHpi, painRegions: selectedRegionNames }), [structuredHpi, selectedRegionNames]);
  reactExports.useEffect(() => {
    void refreshSavedCases();
    void window.kneeAssistant?.getDatabasePath().then(setDatabasePath);
  }, []);
  const refreshSavedCases = async () => {
    const cases = await window.kneeAssistant?.listCases();
    if (cases) {
      setSavedCases(cases);
    }
  };
  const updateInput = (key, value) => {
    setInput((current) => ({ ...current, [key]: value }));
  };
  const updateStructuredHpi = (key, value) => {
    setInput((current) => ({
      ...current,
      structuredHpi: {
        ...current.structuredHpi ?? createStructuredHpi(current.kneeSide ?? "right", selectedRegionNames),
        [key]: value
      }
    }));
  };
  const setKneeSide = (kneeSide) => {
    setInput((current) => {
      const regionNames = regionNamesFor(current.painRegionIds ?? [], regions);
      const currentHpi = current.structuredHpi ?? createStructuredHpi(kneeSide, regionNames);
      const shouldReplaceComplaint = !current.chiefComplaint || current.chiefComplaint === makeChiefComplaint(current.kneeSide ?? "right", regionNames);
      return {
        ...current,
        kneeSide,
        chiefComplaint: shouldReplaceComplaint ? makeChiefComplaint(kneeSide, regionNames) : current.chiefComplaint,
        structuredHpi: {
          ...currentHpi,
          kneeSide,
          painRegions: regionNames
        }
      };
    });
  };
  const togglePainRegion = (regionId) => {
    setInput((current) => {
      const currentIds = current.painRegionIds ?? [];
      const nextIds = currentIds.includes(regionId) ? currentIds.filter((id) => id !== regionId) : [...currentIds, regionId];
      const currentRegionNames = regionNamesFor(currentIds, regions);
      const nextRegionNames = regionNamesFor(nextIds, regions);
      const kneeSide = current.kneeSide ?? "right";
      const shouldReplaceComplaint = !current.chiefComplaint || current.chiefComplaint === makeChiefComplaint(kneeSide, currentRegionNames);
      return {
        ...current,
        chiefComplaint: shouldReplaceComplaint ? makeChiefComplaint(kneeSide, nextRegionNames) : current.chiefComplaint,
        painRegionIds: nextIds,
        structuredHpi: {
          ...current.structuredHpi ?? createStructuredHpi(kneeSide, nextRegionNames),
          kneeSide,
          painRegions: nextRegionNames
        }
      };
    });
    setRecordText("");
  };
  const setExamFinding = (examId, status) => {
    setInput((current) => {
      const currentStatus = current.examFindings?.[examId] ?? "unknown";
      const nextStatus = currentStatus === status ? "unknown" : status;
      return {
        ...current,
        examFindings: {
          ...current.examFindings ?? {},
          [examId]: nextStatus
        }
      };
    });
    setRecordText("");
  };
  const toggleArrayField = (key, id) => {
    setInput((current) => {
      const exists = current[key].includes(id);
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== id) : [...current[key], id]
      };
    });
  };
  const toggleQuickExam = (key, id) => {
    setInput((current) => {
      const exists = current[key].includes(id);
      return {
        ...current,
        [key]: exists ? current[key].filter((item) => item !== id) : [...current[key], id]
      };
    });
  };
  const handleDiseaseChange = (diseaseId) => {
    setInput((current) => ({
      ...current,
      diseaseId,
      positiveExamIds: [],
      negativeExamIds: []
    }));
    setSelectedChiefComplaintTemplateId("");
    setRecordText("");
  };
  const handleChiefComplaintTemplateChange = (templateId) => {
    setSelectedChiefComplaintTemplateId(templateId);
    const template = chiefComplaintTemplates2.find((item) => item.id === templateId);
    if (template) {
      updateInput("chiefComplaint", template.text);
    }
  };
  const openDiagnosisConfirmation = () => {
    const firstCandidate = diagnosisCandidates.find((candidate) => candidate.layer !== "red-flag") ?? diagnosisCandidates[0];
    const fallback = firstCandidate ? { id: firstCandidate.id, name: firstCandidate.name } : { id: input.diseaseId, name: selectedDisease.name };
    setDiagnosisDraft(input.confirmedDiagnoses && input.confirmedDiagnoses.length > 0 ? input.confirmedDiagnoses : [fallback]);
    setDiagnosisSelectValue("");
  };
  const generateQuickRecord = () => {
    const generated = buildGeneratedRecord(input);
    setRecordText(generated.recordText);
    setSaveStatus("");
    setCopyStatus("");
  };
  const generateLocationRecord = (confirmedDiagnoses) => {
    const firstDiagnosis = confirmedDiagnoses[0];
    const nextInput = {
      ...input,
      diseaseId: firstDiagnosis?.id ?? input.diseaseId,
      chiefComplaint: input.chiefComplaint || makeChiefComplaint(input.kneeSide ?? "right", selectedRegionNames),
      kneeSide: input.kneeSide ?? "right",
      painRegionIds: selectedRegionIds,
      examFindings,
      structuredHpi: {
        ...structuredHpi,
        painRegions: selectedRegionNames
      },
      confirmedDiagnoses
    };
    const generated = buildGeneratedRecord(nextInput);
    setInput(nextInput);
    setRecordText(generated.recordText);
    setDiagnosisDraft(null);
    setSaveStatus("");
    setCopyStatus("");
  };
  const handleGenerateRecord = () => {
    if (workflowMode === "location") {
      openDiagnosisConfirmation();
      return;
    }
    generateQuickRecord();
  };
  const saveRecord = async () => {
    if (!window.kneeAssistant) {
      setSaveStatus("当前是浏览器预览模式，桌面版可保存到本机数据库。");
      return;
    }
    const text = recordText || buildGeneratedRecord(input).recordText;
    if (editingCaseId) {
      const updated = await window.kneeAssistant.updateCase(editingCaseId, input);
      setRecordText(updated.recordText);
      setSaveStatus("已更新本机病历。");
    } else {
      const created = await window.kneeAssistant.createCase(input);
      setEditingCaseId(created.id);
      setRecordText(created.recordText || text);
      setSaveStatus("已保存到本机数据库。");
    }
    await refreshSavedCases();
  };
  const copyRecord = async () => {
    const text = recordText || buildGeneratedRecord(input).recordText;
    await navigator.clipboard.writeText(text);
    setRecordText(text);
    setCopyStatus("已复制，可粘贴到正式门诊病历系统。");
  };
  const loadCase = (record) => {
    setSelectedJointId("knee");
    setInput(parseSavedInput(record));
    setRecordText(record.recordText);
    setEditingCaseId(record.id);
    setSelectedChiefComplaintTemplateId("");
    setWorkflowMode("location");
    setSaveStatus("已载入历史病历，可继续修改。");
  };
  const deleteCase = async (id) => {
    await window.kneeAssistant?.deleteCase(id);
    if (editingCaseId === id) {
      setEditingCaseId(null);
      setRecordText("");
      setInput(createEmptyInput());
      setSelectedChiefComplaintTemplateId("");
    }
    await refreshSavedCases();
  };
  const resetCase = () => {
    setInput(createEmptyInput());
    setRecordText("");
    setEditingCaseId(null);
    setSelectedChiefComplaintTemplateId("");
    setSaveStatus("");
    setCopyStatus("");
    setDiagnosisDraft(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "app-shell", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "topbar", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "本地单机 · 规则模板 · 医生确认" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "膝关节疼痛门诊助手" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "privacy-chip", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Database, { size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { title: databasePath, children: databasePath })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "joint-band", "aria-label": "关节选择", children: joints.map((joint) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        className: `joint-tile ${selectedJointId === joint.id ? "active" : ""}`,
        disabled: !joint.enabled,
        onClick: () => setSelectedJointId(joint.id),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: joint.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: joint.note })
        ]
      },
      joint.id
    )) }),
    selectedJointId === "knee" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mode-strip", role: "group", "aria-label": "工作流模式", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { "aria-pressed": workflowMode === "location", onClick: () => setWorkflowMode("location"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPinned, { size: 16 }),
          "按部位推理"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { "aria-pressed": workflowMode === "disease", onClick: () => setWorkflowMode("disease"), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ListChecks, { size: 16 }),
          "按疾病快捷"
        ] })
      ] }),
      workflowMode === "location" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "workspace location-workspace", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "left-panel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PanelTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 20 }), title: "患者与现病史" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PatientFields, { input, updateInput }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
            "疼痛类型",
            /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: input.painType, onChange: (event) => updateInput("painType", event.target.value), children: Object.entries(painTypeLabels).map(([value, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value, children: label }, value)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SideSelector, { selected: input.kneeSide ?? "right", onSelect: setKneeSide }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StructuredHpiForm, { hpi: structuredHpi, updateHpi: updateStructuredHpi, preview: hpiPreview }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RedFlagSection, { selectedIds: input.redFlagIds, onToggle: (id) => toggleArrayField("redFlagIds", id) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
            "既往史/相关病史",
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: input.pastHistory, onChange: (event) => updateInput("pastHistory", event.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
            "医生补充",
            /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: input.notes, onChange: (event) => updateInput("notes", event.target.value) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ActionRow, { onGenerate: handleGenerateRecord, onReset: resetCase })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "center-panel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(PainMap, { regions, selectedIds: selectedRegionIds, onToggle: togglePainRegion }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            ExamRecommendationPanel,
            {
              exams: recommendedExams,
              findings: examFindings,
              onSetFinding: setExamFinding,
              onOpenGuide: (examId) => setActiveExamGuide(getExamGuide(examId))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "right-panel", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DiagnosisPanel, { candidates: diagnosisCandidates }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            RecordPanel,
            {
              recordText,
              saveStatus,
              copyStatus,
              savedCases,
              onCopy: copyRecord,
              onSave: saveRecord,
              onLoad: loadCase,
              onDelete: deleteCase
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "workspace", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          DiseaseShortcutPanel,
          {
            input,
            diseases,
            selectedDisease,
            alerts,
            templates: chiefComplaintTemplates2,
            selectedTemplateId: selectedChiefComplaintTemplateId,
            updateInput,
            onDiseaseChange: handleDiseaseChange,
            onTemplateChange: handleChiefComplaintTemplateChange,
            onToggleExam: toggleQuickExam,
            onToggleRedFlag: (id) => toggleArrayField("redFlagIds", id),
            onGenerate: handleGenerateRecord,
            onReset: resetCase
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "right-panel", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          RecordPanel,
          {
            recordText,
            saveStatus,
            copyStatus,
            savedCases,
            onCopy: copyRecord,
            onSave: saveRecord,
            onLoad: loadCase,
            onDelete: deleteCase
          }
        ) })
      ] })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "empty-state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 42 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "请选择膝关节开始" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "第一版先把膝关节做深做准，其他关节保留入口但暂不开放。" })
    ] }),
    activeExamGuide && /* @__PURE__ */ jsxRuntimeExports.jsx(ExamGuideDialog, { guide: activeExamGuide, onClose: () => setActiveExamGuide(null) }),
    diagnosisDraft && /* @__PURE__ */ jsxRuntimeExports.jsx(
      DiagnosisConfirmDialog,
      {
        candidates: diagnosisCandidates,
        draft: diagnosisDraft,
        selectValue: diagnosisSelectValue,
        onSelectValueChange: setDiagnosisSelectValue,
        onChange: setDiagnosisDraft,
        onCancel: () => setDiagnosisDraft(null),
        onConfirm: generateLocationRecord
      }
    )
  ] });
}
function PanelTitle({ icon, title }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel-title", children: [
    icon,
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: title })
  ] });
}
function PatientFields({
  input,
  updateInput
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field-grid", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "姓名",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input.patientName, onChange: (event) => updateInput("patientName", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "性别",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input.gender, onChange: (event) => updateInput("gender", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "年龄",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input.age, onChange: (event) => updateInput("age", event.target.value) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "主诉",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: input.chiefComplaint, onChange: (event) => updateInput("chiefComplaint", event.target.value) })
    ] })
  ] });
}
function SideSelector({ selected, onSelect }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "compact-section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "患侧" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "segmented", children: Object.keys(sideLabels).map((side) => /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-pressed": selected === side, onClick: () => onSelect(side), children: sideLabels[side] }, side)) })
  ] });
}
function StructuredHpiForm({
  hpi,
  updateHpi,
  preview
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "structured-hpi", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "结构化现病史" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field-grid two", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "起病时间",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.onsetTime, onChange: (event) => updateHpi("onsetTime", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "起病缓急",
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: hpi.onsetPattern, onChange: (event) => updateHpi("onsetPattern", event.target.value), children: onsetPatternOptions.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: item, children: item }, item)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "诱因",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.trigger, onChange: (event) => updateHpi("trigger", event.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "field-grid two", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "疼痛性质",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChipMultiSelect, { label: "疼痛性质", options: painQualityOptions, values: hpi.painQuality, onChange: (values) => updateHpi("painQuality", values) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "疼痛评分",
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.painScore, onChange: (event) => updateHpi("painScore", event.target.value) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "病程特点",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.course, onChange: (event) => updateHpi("course", event.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChipMultiSelect, { label: "加重因素", options: factorOptions, values: hpi.aggravatingFactors, onChange: (values) => updateHpi("aggravatingFactors", values) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChipMultiSelect, { label: "缓解因素", options: reliefOptions, values: hpi.relievingFactors, onChange: (values) => updateHpi("relievingFactors", values) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChipMultiSelect, { label: "伴随症状", options: associatedOptions, values: hpi.associatedSymptoms, onChange: (values) => updateHpi("associatedSymptoms", values) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ChipMultiSelect, { label: "危险排查", options: dangerOptions, values: hpi.dangerScreening, onChange: (values) => updateHpi("dangerScreening", values) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "麻木/无力",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.neurologicSymptoms.join("、"), onChange: (event) => updateHpi("neurologicSymptoms", event.target.value ? [event.target.value] : []) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "皮肤红肿热胀",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.skinChanges.join("、"), onChange: (event) => updateHpi("skinChanges", event.target.value ? [event.target.value] : []) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "功能影响",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.functionalImpact, onChange: (event) => updateHpi("functionalImpact", event.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "既往检查治疗及效果",
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: hpi.priorCare, onChange: (event) => updateHpi("priorCare", event.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "患者自述补充",
      /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: hpi.patientWords, onChange: (event) => updateHpi("patientWords", event.target.value) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hpi-preview", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "现病史预览" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: preview })
    ] })
  ] });
}
function ChipMultiSelect({
  label,
  options,
  values,
  onChange
}) {
  const toggle = (option) => {
    onChange(values.includes(option) ? values.filter((value) => value !== option) : [...values, option]);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "chip-multiselect", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: options.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: `choice-chip ${values.includes(item) ? "checked" : ""}`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", "aria-label": `${label} ${item}`, checked: values.includes(item), onChange: () => toggle(item) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item })
    ] }, item)) })
  ] });
}
function PainMap({ regions, selectedIds, onToggle }) {
  const anterior = regions.filter((region) => region.view === "anterior");
  const posterior = regions.filter((region) => region.view === "posterior");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "pain-map-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "clinical-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "先定位，再体查" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "疼痛定位" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "count-chip", children: [
        selectedIds.length,
        " 个区域"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "knee-maps", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(KneeViewPanel, { title: "正面", regions: anterior, selectedIds, onToggle }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(KneeViewPanel, { title: "背面", regions: posterior, selectedIds, onToggle })
    ] })
  ] });
}
function KneeViewPanel({
  title,
  regions,
  selectedIds,
  onToggle
}) {
  const isAnterior = title === "正面";
  const imagePath = isAnterior ? "assets/knee-map/knee-anterior.png" : "assets/knee-map/knee-posterior.png";
  const altText = isAnterior ? "膝关节正面定位底图" : "膝关节背面定位底图";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "knee-view", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "knee-silhouette", "aria-label": `${title}膝关节疼痛区域`, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { className: "knee-map-image", src: imagePath, alt: altText }),
      regions.map((region) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "aria-label": region.name,
          className: `region-dot region-${region.id} ${selectedIds.includes(region.id) ? "selected" : ""}`,
          onClick: () => onToggle(region.id),
          title: region.description,
          children: region.name
        },
        region.id
      ))
    ] })
  ] });
}
function ExamRecommendationPanel({
  exams,
  findings,
  onSetFinding,
  onOpenGuide
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "exam-recommendation-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PanelTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { size: 18 }), title: "推荐体查" }),
    exams.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "empty-note", children: "请先在膝关节图上选择疼痛区域。" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "exam-table", children: exams.map((exam2) => {
      const status = findings[exam2.id] ?? "unknown";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: `exam-row status-${status}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: exam2.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: exam2.purpose })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "tri-state", role: "group", "aria-label": `${exam2.name}结果`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": `${exam2.name} 未查`, "aria-pressed": status === "unknown", onClick: () => onSetFinding(exam2.id, "unknown"), children: "未查" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": `${exam2.name} 阳性`, "aria-pressed": status === "positive", onClick: () => onSetFinding(exam2.id, "positive"), children: "阳性" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": `${exam2.name} 阴性`, "aria-pressed": status === "negative", onClick: () => onSetFinding(exam2.id, "negative"), children: "阴性" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "guide-button", "aria-label": `${exam2.name}说明`, onClick: () => onOpenGuide(exam2.id), title: "查看体查方法", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { size: 17 }) })
      ] }, exam2.id);
    }) })
  ] });
}
function DiagnosisPanel({ candidates }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "diagnosis-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PanelTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 18 }), title: "候选诊断" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "diagnosis-list", children: candidates.map((candidate) => {
      const tone = displayTone(candidate);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "article",
        {
          "data-testid": `diagnosis-${candidate.id}`,
          className: `diagnosis-card tone-${tone} layer-${candidate.layer}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "diagnosis-title", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: candidate.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: layerLabel(candidate.layer) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: candidate.typicalSymptoms.join("；") }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { children: [
              "匹配分：",
              candidate.score
            ] }),
            candidate.supportEvidence.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { children: [
              "支持：",
              candidate.supportEvidence.join("、")
            ] }),
            candidate.againstEvidence.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("em", { children: [
              "不支持：",
              candidate.againstEvidence.join("、")
            ] }),
            candidate.redFlags.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("small", { className: "danger-text", children: [
              "红旗：",
              candidate.redFlags.slice(0, 2).join("、")
            ] })
          ]
        },
        candidate.id
      );
    }) })
  ] });
}
function displayTone(candidate) {
  if (candidate.layer === "red-flag") return "danger";
  if (candidate.againstEvidence.length > 0) return "muted";
  if (candidate.supportEvidence.length > 0 && candidate.score >= 7) return "strong";
  return "normal";
}
function layerLabel(layer) {
  if (layer === "common") return "常见";
  if (layer === "differential") return "鉴别";
  return "红旗";
}
function reviewStatusLabel(status) {
  if (status === "doctor-approved") return "医生已审核";
  if (status === "source-checked") return "来源已核对，待医生审核";
  return "草稿，待来源核对";
}
function RedFlagSection({ selectedIds, onToggle }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "red-flags", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "红旗征象" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "check-grid", children: redFlagOptions.map((flag) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "check-card compact", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "checkbox", checked: selectedIds.includes(flag.id), onChange: () => onToggle(flag.id) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: flag.label })
    ] }, flag.id)) })
  ] });
}
function ActionRow({ onGenerate, onReset }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "action-row", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { className: "primary-action", onClick: onGenerate, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18 }),
      "生成病历"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ghost-action", onClick: onReset, children: "新建" })
  ] });
}
function DiseaseShortcutPanel({
  input,
  diseases,
  selectedDisease,
  alerts,
  templates,
  selectedTemplateId,
  updateInput,
  onDiseaseChange,
  onTemplateChange,
  onToggleExam,
  onToggleRedFlag,
  onGenerate,
  onReset
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "left-panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PanelTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 20 }), title: "按疾病快捷" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(PatientFields, { input, updateInput }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "疼痛类型",
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: input.painType, onChange: (event) => updateInput("painType", event.target.value), children: Object.entries(painTypeLabels).map(([value, label]) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value, children: label }, value)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "疑似疾病",
        /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: input.diseaseId, onChange: (event) => onDiseaseChange(event.target.value), children: diseases.map((disease) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: disease.id, children: disease.name }, disease.id)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "主诉模板",
        /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: selectedTemplateId, onChange: (event) => onTemplateChange(event.target.value), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "选择常见主诉模板" }),
          templates.map((template) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: template.id, children: template.text }, template.id))
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "现病史",
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: input.history, onChange: (event) => updateInput("history", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "既往史/相关病史",
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: input.pastHistory, onChange: (event) => updateInput("pastHistory", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
        "医生补充",
        /* @__PURE__ */ jsxRuntimeExports.jsx("textarea", { value: input.notes, onChange: (event) => updateInput("notes", event.target.value) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(ActionRow, { onGenerate, onReset })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "center-panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "clinical-header", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "当前方向" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: selectedDisease.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `category ${selectedDisease.category}`, children: selectedDisease.category })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "info-strip", children: selectedDisease.typicalSymptoms.map((symptom) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: symptom }, symptom)) }),
      alerts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "alert-stack", children: alerts.map((alert) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: `alert ${alert.severity}`, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 18 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: alert.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: alert.detail })
        ] })
      ] }, alert.id)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "exam-columns", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ExamChecklist,
          {
            title: "支持诊断的阳性体征",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardCheck, { size: 18 }),
            items: selectedDisease.supportiveSigns,
            selectedIds: input.positiveExamIds,
            suffix: "阳性",
            onToggle: (id) => onToggleExam("positiveExamIds", id)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ExamChecklist,
          {
            title: "应记录的阴性体征",
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 18 }),
            items: selectedDisease.negativeSigns,
            selectedIds: input.negativeExamIds,
            suffix: "阴性",
            onToggle: (id) => onToggleExam("negativeExamIds", id)
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(RedFlagSection, { selectedIds: input.redFlagIds, onToggle: onToggleRedFlag }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "differentials", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "易混淆诊断" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "tag-list", children: selectedDisease.differentials.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item }, item)) })
      ] })
    ] })
  ] });
}
function ExamChecklist({
  title,
  icon,
  items,
  selectedIds,
  suffix,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "exam-box", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { children: [
      icon,
      title
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "check-stack", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "check-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "checkbox",
          "aria-label": `${item.name}${suffix}`,
          checked: selectedIds.includes(item.id),
          onChange: () => onToggle(item.id)
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: suffix === "阳性" ? item.positiveMeaning : item.negativeTemplate })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("em", { children: suffix })
    ] }, item.id)) })
  ] });
}
function RecordPanel({
  recordText,
  saveStatus,
  copyStatus,
  savedCases,
  onCopy,
  onSave,
  onLoad,
  onDelete
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "record-panel", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "output-actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "icon-action", onClick: onCopy, title: "复制病历", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 18 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "icon-action", onClick: onSave, title: "保存到本机", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 18 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { "data-testid": "record-output", className: "record-output", children: recordText || "点击“生成病历”后，这里会出现可复制的门诊病历草稿。" }),
    (saveStatus || copyStatus) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "status-line", children: saveStatus || copyStatus }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "history-list", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(PanelTitle, { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 18 }), title: "本机历史" }),
      savedCases.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "empty-note", children: "暂无本机保存病历。" }) : savedCases.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "history-item", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => onLoad(item), children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: item.patientName || "未命名患者" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: item.chiefComplaint || "无主诉" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: new Date(item.updatedAt).toLocaleString("zh-CN") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "delete-button", onClick: () => onDelete(item.id), title: "删除病历", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 16 }) })
      ] }, item.id))
    ] })
  ] });
}
function ExamGuideDialog({ guide, onClose }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal-backdrop", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "modal-card exam-guide-modal", role: "dialog", "aria-modal": "true", "aria-label": guide.title, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "体查说明" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: guide.title })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "icon-action", onClick: onClose, title: "关闭", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "guide-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: guide.diagramPath, alt: `${guide.title}示意图` }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `review-badge status-${guide.reviewStatus}`, children: reviewStatusLabel(guide.reviewStatus) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: guide.purpose }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "操作步骤" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ol", { children: guide.steps.map((step) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: step }, step)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "阳性判断" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: guide.positiveFinding }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "注意事项" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: guide.cautions.map((caution) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: caution }, caution)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: "来源" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "source-list", children: guide.sourceRefs.map((source) => /* @__PURE__ */ jsxRuntimeExports.jsxs("li", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: source.url, target: "_blank", rel: "noreferrer", children: source.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: source.note })
        ] }, `${source.title}-${source.url}`)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "last-reviewed", children: [
          "最近来源核对：",
          guide.lastReviewedAt
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "audit-note", children: guide.imageAuditNote })
      ] })
    ] })
  ] }) });
}
function DiagnosisConfirmDialog({
  candidates,
  draft,
  selectValue,
  onSelectValueChange,
  onChange,
  onCancel,
  onConfirm
}) {
  const available = candidates.filter((candidate) => candidate.layer !== "red-flag" && !draft.some((item) => item.id === candidate.id));
  const addDiagnosis = (id) => {
    const candidate = candidates.find((item) => item.id === id);
    if (!candidate) return;
    onChange([...draft, { id: candidate.id, name: candidate.name }]);
    onSelectValueChange("");
  };
  const moveUp = (index) => {
    if (index === 0) return;
    const next = [...draft];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    onChange(next);
  };
  const remove = (id) => {
    const next = draft.filter((item) => item.id !== id);
    onChange(next.length > 0 ? next : draft);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "modal-backdrop", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "modal-card diagnosis-confirm-modal", role: "dialog", "aria-modal": "true", "aria-label": "确认诊断", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "生成病历前" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "确认诊断" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "icon-action", onClick: onCancel, title: "关闭", children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 18 }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "添加诊断",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("select", { value: selectValue, onChange: (event) => addDiagnosis(event.target.value), children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "选择候选诊断" }),
        available.map((candidate) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: candidate.id, children: candidate.name }, candidate.id))
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "confirmed-list", children: draft.map((diagnosis, index) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: index + 1 }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: diagnosis.name }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": `上移 ${diagnosis.name}`, disabled: index === 0, onClick: () => moveUp(index), children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowUp, { size: 16 }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { "aria-label": `移除 ${diagnosis.name}`, disabled: draft.length === 1, onClick: () => remove(diagnosis.id), children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16 }) })
    ] }, diagnosis.id)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "modal-actions", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "ghost-action", onClick: onCancel, children: "取消" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "primary-action", onClick: () => onConfirm(draft), children: "确认生成" })
    ] })
  ] }) });
}
ReactDOM.createRoot(document.getElementById("root")).render(
  /* @__PURE__ */ jsxRuntimeExports.jsx(React.StrictMode, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(App, {}) })
);
