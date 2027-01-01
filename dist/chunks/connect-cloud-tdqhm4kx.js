import {
  __PENDING_BEST_KEY__,
  __SYNC_SINCE_KEY__,
  __LAST_PLAYER_KEY__,
  withTimeout,
  isScore,
  readLocalBest,
  pending_best_default
} from "./app-kf79nxhq.js";

// node_modules/@firebase/util/dist/postinstall.mjs
var getDefaultsFromPostinstall = () => {
  return;
};

// node_modules/@firebase/util/dist/index.esm.js
var stringToByteArray$1 = function(str) {
  const out = [];
  let p = 0;
  for (let i = 0;i < str.length; i++) {
    let c = str.charCodeAt(i);
    if (c < 128) {
      out[p++] = c;
    } else if (c < 2048) {
      out[p++] = c >> 6 | 192;
      out[p++] = c & 63 | 128;
    } else if ((c & 64512) === 55296 && i + 1 < str.length && (str.charCodeAt(i + 1) & 64512) === 56320) {
      c = 65536 + ((c & 1023) << 10) + (str.charCodeAt(++i) & 1023);
      out[p++] = c >> 18 | 240;
      out[p++] = c >> 12 & 63 | 128;
      out[p++] = c >> 6 & 63 | 128;
      out[p++] = c & 63 | 128;
    } else {
      out[p++] = c >> 12 | 224;
      out[p++] = c >> 6 & 63 | 128;
      out[p++] = c & 63 | 128;
    }
  }
  return out;
};
var byteArrayToString = function(bytes) {
  const out = [];
  let pos = 0, c = 0;
  while (pos < bytes.length) {
    const c1 = bytes[pos++];
    if (c1 < 128) {
      out[c++] = String.fromCharCode(c1);
    } else if (c1 > 191 && c1 < 224) {
      const c2 = bytes[pos++];
      out[c++] = String.fromCharCode((c1 & 31) << 6 | c2 & 63);
    } else if (c1 > 239 && c1 < 365) {
      const c2 = bytes[pos++];
      const c3 = bytes[pos++];
      const c4 = bytes[pos++];
      const u = ((c1 & 7) << 18 | (c2 & 63) << 12 | (c3 & 63) << 6 | c4 & 63) - 65536;
      out[c++] = String.fromCharCode(55296 + (u >> 10));
      out[c++] = String.fromCharCode(56320 + (u & 1023));
    } else {
      const c2 = bytes[pos++];
      const c3 = bytes[pos++];
      out[c++] = String.fromCharCode((c1 & 15) << 12 | (c2 & 63) << 6 | c3 & 63);
    }
  }
  return out.join("");
};
var base64 = {
  byteToCharMap_: null,
  charToByteMap_: null,
  byteToCharMapWebSafe_: null,
  charToByteMapWebSafe_: null,
  ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "abcdefghijklmnopqrstuvwxyz" + "0123456789",
  get ENCODED_VALS() {
    return this.ENCODED_VALS_BASE + "+/=";
  },
  get ENCODED_VALS_WEBSAFE() {
    return this.ENCODED_VALS_BASE + "-_.";
  },
  HAS_NATIVE_SUPPORT: typeof atob === "function",
  encodeByteArray(input, webSafe) {
    if (!Array.isArray(input)) {
      throw Error("encodeByteArray takes an array as a parameter");
    }
    this.init_();
    const byteToCharMap = webSafe ? this.byteToCharMapWebSafe_ : this.byteToCharMap_;
    const output = [];
    for (let i = 0;i < input.length; i += 3) {
      const byte1 = input[i];
      const haveByte2 = i + 1 < input.length;
      const byte2 = haveByte2 ? input[i + 1] : 0;
      const haveByte3 = i + 2 < input.length;
      const byte3 = haveByte3 ? input[i + 2] : 0;
      const outByte1 = byte1 >> 2;
      const outByte2 = (byte1 & 3) << 4 | byte2 >> 4;
      let outByte3 = (byte2 & 15) << 2 | byte3 >> 6;
      let outByte4 = byte3 & 63;
      if (!haveByte3) {
        outByte4 = 64;
        if (!haveByte2) {
          outByte3 = 64;
        }
      }
      output.push(byteToCharMap[outByte1], byteToCharMap[outByte2], byteToCharMap[outByte3], byteToCharMap[outByte4]);
    }
    return output.join("");
  },
  encodeString(input, webSafe) {
    if (this.HAS_NATIVE_SUPPORT && !webSafe) {
      return btoa(input);
    }
    return this.encodeByteArray(stringToByteArray$1(input), webSafe);
  },
  decodeString(input, webSafe) {
    if (this.HAS_NATIVE_SUPPORT && !webSafe) {
      return atob(input);
    }
    return byteArrayToString(this.decodeStringToByteArray(input, webSafe));
  },
  decodeStringToByteArray(input, webSafe) {
    this.init_();
    const charToByteMap = webSafe ? this.charToByteMapWebSafe_ : this.charToByteMap_;
    const output = [];
    for (let i = 0;i < input.length; ) {
      const byte1 = charToByteMap[input.charAt(i++)];
      const haveByte2 = i < input.length;
      const byte2 = haveByte2 ? charToByteMap[input.charAt(i)] : 0;
      ++i;
      const haveByte3 = i < input.length;
      const byte3 = haveByte3 ? charToByteMap[input.charAt(i)] : 64;
      ++i;
      const haveByte4 = i < input.length;
      const byte4 = haveByte4 ? charToByteMap[input.charAt(i)] : 64;
      ++i;
      if (byte1 == null || byte2 == null || byte3 == null || byte4 == null) {
        throw new DecodeBase64StringError;
      }
      const outByte1 = byte1 << 2 | byte2 >> 4;
      output.push(outByte1);
      if (byte3 !== 64) {
        const outByte2 = byte2 << 4 & 240 | byte3 >> 2;
        output.push(outByte2);
        if (byte4 !== 64) {
          const outByte3 = byte3 << 6 & 192 | byte4;
          output.push(outByte3);
        }
      }
    }
    return output;
  },
  init_() {
    if (!this.byteToCharMap_) {
      this.byteToCharMap_ = {};
      this.charToByteMap_ = {};
      this.byteToCharMapWebSafe_ = {};
      this.charToByteMapWebSafe_ = {};
      for (let i = 0;i < this.ENCODED_VALS.length; i++) {
        this.byteToCharMap_[i] = this.ENCODED_VALS.charAt(i);
        this.charToByteMap_[this.byteToCharMap_[i]] = i;
        this.byteToCharMapWebSafe_[i] = this.ENCODED_VALS_WEBSAFE.charAt(i);
        this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[i]] = i;
        if (i >= this.ENCODED_VALS_BASE.length) {
          this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(i)] = i;
          this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(i)] = i;
        }
      }
    }
  }
};

class DecodeBase64StringError extends Error {
  constructor() {
    super(...arguments);
    this.name = "DecodeBase64StringError";
  }
}
var base64Encode = function(str) {
  const utf8Bytes = stringToByteArray$1(str);
  return base64.encodeByteArray(utf8Bytes, true);
};
var base64urlEncodeWithoutPadding = function(str) {
  return base64Encode(str).replace(/\./g, "");
};
var base64Decode = function(str) {
  try {
    return base64.decodeString(str, true);
  } catch (e) {
    console.error("base64Decode failed: ", e);
  }
  return null;
};
function getGlobal() {
  if (typeof self !== "undefined") {
    return self;
  }
  if (typeof window !== "undefined") {
    return window;
  }
  if (typeof global !== "undefined") {
    return global;
  }
  throw new Error("Unable to locate global object.");
}
var getDefaultsFromGlobal = () => getGlobal().__FIREBASE_DEFAULTS__;
var getDefaultsFromEnvVariable = () => {
  if (typeof process === "undefined" || typeof process.env === "undefined") {
    return;
  }
  const defaultsJsonString = process.env.__FIREBASE_DEFAULTS__;
  if (defaultsJsonString) {
    return JSON.parse(defaultsJsonString);
  }
};
var LOOPBACK_HOSTNAME_RE = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i;
var LOOPBACK_HOST_RE = /^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i;
var loggedCookieWarnings = new Set;
function warnAboutCookieOnce(message) {
  if (!loggedCookieWarnings.has(message)) {
    loggedCookieWarnings.add(message);
    console.warn(`[@firebase/util] ${message}`);
  }
}
function isLoopbackHostWithPort(host) {
  if (typeof host !== "string") {
    return false;
  }
  const match = LOOPBACK_HOST_RE.exec(host);
  if (!match) {
    return false;
  }
  const port = Number(match[1]);
  return port >= 1 && port <= 65535;
}
function sanitizeCookieDefaults(defaults) {
  if (!defaults || typeof defaults !== "object" || Array.isArray(defaults)) {
    return;
  }
  const sanitized = defaults;
  if ("forceEnvironment" in sanitized) {
    warnAboutCookieOnce("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie.");
    delete sanitized.forceEnvironment;
  }
  if ("emulatorHosts" in sanitized) {
    const pageHostname = typeof location !== "undefined" && location ? location.hostname : document.location?.hostname;
    if (!pageHostname || !LOOPBACK_HOSTNAME_RE.test(pageHostname)) {
      warnAboutCookieOnce(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because ` + `'${pageHostname || "unknown"}' is not a loopback address, so the SDK ` + `will connect to production services. Call connect*Emulator() to use ` + `the emulators here.`);
      delete sanitized.emulatorHosts;
    } else if (!sanitized.emulatorHosts || typeof sanitized.emulatorHosts !== "object" || Array.isArray(sanitized.emulatorHosts)) {
      delete sanitized.emulatorHosts;
    } else {
      for (const product of Object.keys(sanitized.emulatorHosts)) {
        const host = sanitized.emulatorHosts[product];
        if (!isLoopbackHostWithPort(host)) {
          warnAboutCookieOnce(`Ignoring \`emulatorHosts.${product}\` in the __FIREBASE_DEFAULTS__ ` + `cookie because '${String(host)}' is not a loopback host, so ` + `'${product}' will connect to production. Call connect*Emulator() ` + `to use an emulator on another host.`);
          delete sanitized.emulatorHosts[product];
        }
      }
      if (Object.keys(sanitized.emulatorHosts).length === 0) {
        delete sanitized.emulatorHosts;
      }
    }
  }
  return Object.keys(sanitized).length > 0 ? sanitized : undefined;
}
var getDefaultsFromCookie = () => {
  if (typeof document === "undefined") {
    return;
  }
  let match;
  try {
    match = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/);
  } catch (e) {
    return;
  }
  const decoded = match && base64Decode(match[1]);
  return decoded ? sanitizeCookieDefaults(JSON.parse(decoded)) : undefined;
};
var getDefaults = () => {
  try {
    return getDefaultsFromPostinstall() || getDefaultsFromGlobal() || getDefaultsFromEnvVariable() || getDefaultsFromCookie();
  } catch (e) {
    console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${e}`);
    return;
  }
};
var getDefaultEmulatorHost = (productName) => getDefaults()?.emulatorHosts?.[productName];
var getDefaultEmulatorHostnameAndPort = (productName) => {
  const host = getDefaultEmulatorHost(productName);
  if (!host) {
    return;
  }
  const separatorIndex = host.lastIndexOf(":");
  if (separatorIndex <= 0 || separatorIndex + 1 === host.length) {
    throw new Error(`Invalid host ${host} with no separate hostname and port!`);
  }
  const port = parseInt(host.substring(separatorIndex + 1), 10);
  if (host[0] === "[") {
    return [host.substring(1, separatorIndex - 1), port];
  } else {
    return [host.substring(0, separatorIndex), port];
  }
};
var getDefaultAppConfig = () => getDefaults()?.config;
var getExperimentalSetting = (name) => getDefaults()?.[`_${name}`];

class Deferred {
  constructor() {
    this.reject = () => {};
    this.resolve = () => {};
    this.promise = new Promise((resolve, reject) => {
      this.resolve = resolve;
      this.reject = reject;
    });
  }
  wrapCallback(callback) {
    return (error, value) => {
      if (error) {
        this.reject(error);
      } else {
        this.resolve(value);
      }
      if (typeof callback === "function") {
        this.promise.catch(() => {});
        if (callback.length === 1) {
          callback(error);
        } else {
          callback(error, value);
        }
      }
    };
  }
}
function createMockUserToken(token, projectId) {
  if (token.uid) {
    throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');
  }
  const header = {
    alg: "none",
    type: "JWT"
  };
  const project = projectId || "demo-project";
  const iat = token.iat || 0;
  const sub = token.sub || token.user_id;
  if (!sub) {
    throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");
  }
  const payload = {
    iss: `https://securetoken.google.com/${project}`,
    aud: project,
    iat,
    exp: iat + 3600,
    auth_time: iat,
    sub,
    user_id: sub,
    firebase: {
      sign_in_provider: "custom",
      identities: {}
    },
    ...token
  };
  const signature = "";
  return [
    base64urlEncodeWithoutPadding(JSON.stringify(header)),
    base64urlEncodeWithoutPadding(JSON.stringify(payload)),
    signature
  ].join(".");
}
function getUA() {
  if (typeof navigator !== "undefined" && typeof navigator["userAgent"] === "string") {
    return navigator["userAgent"];
  } else {
    return "";
  }
}
function isMobileCordova() {
  return typeof window !== "undefined" && !!(window["cordova"] || window["phonegap"] || window["PhoneGap"]) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(getUA());
}
function isCloudflareWorker() {
  return typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
}
function isBrowserExtension() {
  const runtime = typeof chrome === "object" ? chrome.runtime : typeof browser === "object" ? browser.runtime : undefined;
  return typeof runtime === "object" && runtime.id !== undefined;
}
function isReactNative() {
  return typeof navigator === "object" && navigator["product"] === "ReactNative";
}
function isIE() {
  const ua = getUA();
  return ua.indexOf("MSIE ") >= 0 || ua.indexOf("Trident/") >= 0;
}
function isIndexedDBAvailable() {
  try {
    return typeof indexedDB === "object";
  } catch (e) {
    return false;
  }
}
function validateIndexedDBOpenable() {
  return new Promise((resolve, reject) => {
    try {
      let preExist = true;
      const DB_CHECK_NAME = "validate-browser-context-for-indexeddb-analytics-module";
      const request = self.indexedDB.open(DB_CHECK_NAME);
      request.onsuccess = () => {
        request.result.close();
        if (!preExist) {
          self.indexedDB.deleteDatabase(DB_CHECK_NAME);
        }
        resolve(true);
      };
      request.onupgradeneeded = () => {
        preExist = false;
      };
      request.onerror = () => {
        reject(request.error?.message || "");
      };
    } catch (error) {
      reject(error);
    }
  });
}
var ERROR_NAME = "FirebaseError";

class FirebaseError extends Error {
  constructor(code, message, customData) {
    super(message);
    this.code = code;
    this.customData = customData;
    this.name = ERROR_NAME;
    Object.setPrototypeOf(this, FirebaseError.prototype);
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ErrorFactory.prototype.create);
    }
  }
}

class ErrorFactory {
  constructor(service, serviceName, errors) {
    this.service = service;
    this.serviceName = serviceName;
    this.errors = errors;
  }
  create(code, ...data) {
    const customData = data[0] || {};
    const fullCode = `${this.service}/${code}`;
    const template = this.errors[code];
    const message = template ? replaceTemplate(template, customData) : "Error";
    const fullMessage = `${this.serviceName}: ${message} (${fullCode}).`;
    const error = new FirebaseError(fullCode, fullMessage, customData);
    return error;
  }
}
function replaceTemplate(template, data) {
  try {
    let ptr = 0;
    let result = "";
    while (ptr < template.length) {
      const start = template.indexOf("{$", ptr);
      if (start === -1) {
        result += template.substring(ptr);
        break;
      }
      const end = template.indexOf("}", start + 2);
      if (end === -1) {
        result += template.substring(ptr);
        break;
      }
      const key = template.substring(start + 2, end);
      const value = data[key];
      result += template.substring(ptr, start) + (value != null ? String(value) : `<${key}?>`);
      ptr = end + 1;
    }
    return result;
  } catch (e) {
    return template;
  }
}
function isEmpty(obj) {
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      return false;
    }
  }
  return true;
}
function deepEqual(a, b) {
  if (a === b) {
    return true;
  }
  const aKeys = Object.keys(a);
  const bKeys = Object.keys(b);
  for (const k of aKeys) {
    if (!bKeys.includes(k)) {
      return false;
    }
    const aProp = a[k];
    const bProp = b[k];
    if (isObject(aProp) && isObject(bProp)) {
      if (!deepEqual(aProp, bProp)) {
        return false;
      }
    } else if (aProp !== bProp) {
      return false;
    }
  }
  for (const k of bKeys) {
    if (!aKeys.includes(k)) {
      return false;
    }
  }
  return true;
}
function isObject(thing) {
  return thing !== null && typeof thing === "object";
}
function querystring(querystringParams) {
  const params = [];
  for (const [key, value] of Object.entries(querystringParams)) {
    if (Array.isArray(value)) {
      value.forEach((arrayVal) => {
        params.push(encodeURIComponent(key) + "=" + encodeURIComponent(arrayVal));
      });
    } else {
      params.push(encodeURIComponent(key) + "=" + encodeURIComponent(value));
    }
  }
  return params.length ? "&" + params.join("&") : "";
}
function querystringDecode(querystring) {
  const obj = {};
  const tokens = querystring.replace(/^\?/, "").split("&");
  tokens.forEach((token) => {
    if (token) {
      const [key, value] = token.split("=");
      obj[decodeURIComponent(key)] = decodeURIComponent(value);
    }
  });
  return obj;
}
function extractQuerystring(url) {
  const queryStart = url.indexOf("?");
  if (!queryStart) {
    return "";
  }
  const fragmentStart = url.indexOf("#", queryStart);
  return url.substring(queryStart, fragmentStart > 0 ? fragmentStart : undefined);
}
function createSubscribe(executor, onNoObservers) {
  const proxy = new ObserverProxy(executor, onNoObservers);
  return proxy.subscribe.bind(proxy);
}

class ObserverProxy {
  constructor(executor, onNoObservers) {
    this.observers = [];
    this.unsubscribes = [];
    this.observerCount = 0;
    this.task = Promise.resolve();
    this.finalized = false;
    this.onNoObservers = onNoObservers;
    this.task.then(() => {
      executor(this);
    }).catch((e) => {
      this.error(e);
    });
  }
  next(value) {
    this.forEachObserver((observer) => {
      observer.next(value);
    });
  }
  error(error) {
    this.forEachObserver((observer) => {
      observer.error(error);
    });
    this.close(error);
  }
  complete() {
    this.forEachObserver((observer) => {
      observer.complete();
    });
    this.close();
  }
  subscribe(nextOrObserver, error, complete) {
    let observer;
    if (nextOrObserver === undefined && error === undefined && complete === undefined) {
      throw new Error("Missing Observer.");
    }
    if (implementsAnyMethods(nextOrObserver, [
      "next",
      "error",
      "complete"
    ])) {
      observer = nextOrObserver;
    } else {
      observer = {
        next: nextOrObserver,
        error,
        complete
      };
    }
    if (observer.next === undefined) {
      observer.next = noop;
    }
    if (observer.error === undefined) {
      observer.error = noop;
    }
    if (observer.complete === undefined) {
      observer.complete = noop;
    }
    const unsub = this.unsubscribeOne.bind(this, this.observers.length);
    if (this.finalized) {
      this.task.then(() => {
        try {
          if (this.finalError) {
            observer.error(this.finalError);
          } else {
            observer.complete();
          }
        } catch (e) {}
        return;
      });
    }
    this.observers.push(observer);
    return unsub;
  }
  unsubscribeOne(i) {
    if (this.observers === undefined || this.observers[i] === undefined) {
      return;
    }
    delete this.observers[i];
    this.observerCount -= 1;
    if (this.observerCount === 0 && this.onNoObservers !== undefined) {
      this.onNoObservers(this);
    }
  }
  forEachObserver(fn) {
    if (this.finalized) {
      return;
    }
    for (let i = 0;i < this.observers.length; i++) {
      this.sendOne(i, fn);
    }
  }
  sendOne(i, fn) {
    this.task.then(() => {
      if (this.observers !== undefined && this.observers[i] !== undefined) {
        try {
          fn(this.observers[i]);
        } catch (e) {
          if (typeof console !== "undefined" && console.error) {
            console.error(e);
          }
        }
      }
    });
  }
  close(err) {
    if (this.finalized) {
      return;
    }
    this.finalized = true;
    if (err !== undefined) {
      this.finalError = err;
    }
    this.task.then(() => {
      this.observers = undefined;
      this.onNoObservers = undefined;
    });
  }
}
function implementsAnyMethods(obj, methods) {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }
  for (const method of methods) {
    if (method in obj && typeof obj[method] === "function") {
      return true;
    }
  }
  return false;
}
function noop() {}
var DEFAULT_INTERVAL_MILLIS = 1000;
var DEFAULT_BACKOFF_FACTOR = 2;
var MAX_VALUE_MILLIS = 4 * 60 * 60 * 1000;
var RANDOM_FACTOR = 0.5;
function calculateBackoffMillis(backoffCount, intervalMillis = DEFAULT_INTERVAL_MILLIS, backoffFactor = DEFAULT_BACKOFF_FACTOR) {
  const currBaseValue = intervalMillis * Math.pow(backoffFactor, backoffCount);
  const randomWait = Math.round(RANDOM_FACTOR * currBaseValue * (Math.random() - 0.5) * 2);
  return Math.min(MAX_VALUE_MILLIS, currBaseValue + randomWait);
}
function getModularInstance(service) {
  if (service && service._delegate) {
    return service._delegate;
  } else {
    return service;
  }
}
function isCloudWorkstation(url) {
  try {
    const host = url.startsWith("http://") || url.startsWith("https://") ? new URL(url).hostname : url;
    return host.endsWith(".cloudworkstations.dev");
  } catch {
    return false;
  }
}
async function pingServer(endpoint) {
  const result = await fetch(endpoint, {
    credentials: "include"
  });
  return result.ok;
}

// node_modules/@firebase/component/dist/esm/index.esm.js
class Component {
  constructor(name, instanceFactory, type) {
    this.name = name;
    this.instanceFactory = instanceFactory;
    this.type = type;
    this.multipleInstances = false;
    this.serviceProps = {};
    this.instantiationMode = "LAZY";
    this.onInstanceCreated = null;
  }
  setInstantiationMode(mode) {
    this.instantiationMode = mode;
    return this;
  }
  setMultipleInstances(multipleInstances) {
    this.multipleInstances = multipleInstances;
    return this;
  }
  setServiceProps(props) {
    this.serviceProps = props;
    return this;
  }
  setInstanceCreatedCallback(callback) {
    this.onInstanceCreated = callback;
    return this;
  }
}
var DEFAULT_ENTRY_NAME = "[DEFAULT]";

class Provider {
  constructor(name, container) {
    this.name = name;
    this.container = container;
    this.component = null;
    this.instances = new Map;
    this.instancesDeferred = new Map;
    this.instancesOptions = new Map;
    this.onInitCallbacks = new Map;
  }
  get(identifier) {
    const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
    if (!this.instancesDeferred.has(normalizedIdentifier)) {
      const deferred = new Deferred;
      this.instancesDeferred.set(normalizedIdentifier, deferred);
      if (this.isInitialized(normalizedIdentifier) || this.shouldAutoInitialize()) {
        try {
          const instance = this.getOrInitializeService({
            instanceIdentifier: normalizedIdentifier
          });
          if (instance) {
            deferred.resolve(instance);
          }
        } catch (e) {}
      }
    }
    return this.instancesDeferred.get(normalizedIdentifier).promise;
  }
  getImmediate(options) {
    const normalizedIdentifier = this.normalizeInstanceIdentifier(options?.identifier);
    const optional = options?.optional ?? false;
    if (this.isInitialized(normalizedIdentifier) || this.shouldAutoInitialize()) {
      try {
        return this.getOrInitializeService({
          instanceIdentifier: normalizedIdentifier
        });
      } catch (e) {
        if (optional) {
          return null;
        } else {
          throw e;
        }
      }
    } else {
      if (optional) {
        return null;
      } else {
        throw Error(`Service ${this.name} is not available`);
      }
    }
  }
  getComponent() {
    return this.component;
  }
  setComponent(component) {
    if (component.name !== this.name) {
      throw Error(`Mismatching Component ${component.name} for Provider ${this.name}.`);
    }
    if (this.component) {
      throw Error(`Component for ${this.name} has already been provided`);
    }
    this.component = component;
    if (!this.shouldAutoInitialize()) {
      return;
    }
    if (isComponentEager(component)) {
      try {
        this.getOrInitializeService({ instanceIdentifier: DEFAULT_ENTRY_NAME });
      } catch (e) {}
    }
    for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
      const normalizedIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
      try {
        const instance = this.getOrInitializeService({
          instanceIdentifier: normalizedIdentifier
        });
        instanceDeferred.resolve(instance);
      } catch (e) {}
    }
  }
  clearInstance(identifier = DEFAULT_ENTRY_NAME) {
    this.instancesDeferred.delete(identifier);
    this.instancesOptions.delete(identifier);
    this.instances.delete(identifier);
  }
  async delete() {
    const services = Array.from(this.instances.values());
    await Promise.all([
      ...services.filter((service) => ("INTERNAL" in service)).map((service) => service.INTERNAL.delete()),
      ...services.filter((service) => ("_delete" in service)).map((service) => service._delete())
    ]);
  }
  isComponentSet() {
    return this.component != null;
  }
  isInitialized(identifier = DEFAULT_ENTRY_NAME) {
    return this.instances.has(identifier);
  }
  getOptions(identifier = DEFAULT_ENTRY_NAME) {
    return this.instancesOptions.get(identifier) || {};
  }
  initialize(opts = {}) {
    const { options = {} } = opts;
    const normalizedIdentifier = this.normalizeInstanceIdentifier(opts.instanceIdentifier);
    if (this.isInitialized(normalizedIdentifier)) {
      throw Error(`${this.name}(${normalizedIdentifier}) has already been initialized`);
    }
    if (!this.isComponentSet()) {
      throw Error(`Component ${this.name} has not been registered yet`);
    }
    const instance = this.getOrInitializeService({
      instanceIdentifier: normalizedIdentifier,
      options
    });
    for (const [instanceIdentifier, instanceDeferred] of this.instancesDeferred.entries()) {
      const normalizedDeferredIdentifier = this.normalizeInstanceIdentifier(instanceIdentifier);
      if (normalizedIdentifier === normalizedDeferredIdentifier) {
        instanceDeferred.resolve(instance);
      }
    }
    return instance;
  }
  onInit(callback, identifier) {
    const normalizedIdentifier = this.normalizeInstanceIdentifier(identifier);
    const existingCallbacks = this.onInitCallbacks.get(normalizedIdentifier) ?? new Set;
    existingCallbacks.add(callback);
    this.onInitCallbacks.set(normalizedIdentifier, existingCallbacks);
    const existingInstance = this.instances.get(normalizedIdentifier);
    if (existingInstance) {
      callback(existingInstance, normalizedIdentifier);
    }
    return () => {
      existingCallbacks.delete(callback);
    };
  }
  invokeOnInitCallbacks(instance, identifier) {
    const callbacks = this.onInitCallbacks.get(identifier);
    if (!callbacks) {
      return;
    }
    for (const callback of callbacks) {
      try {
        callback(instance, identifier);
      } catch {}
    }
  }
  getOrInitializeService({ instanceIdentifier, options = {} }) {
    let instance = this.instances.get(instanceIdentifier);
    if (!instance && this.component) {
      instance = this.component.instanceFactory(this.container, {
        instanceIdentifier: normalizeIdentifierForFactory(instanceIdentifier),
        options
      });
      this.instances.set(instanceIdentifier, instance);
      this.instancesOptions.set(instanceIdentifier, options);
      this.invokeOnInitCallbacks(instance, instanceIdentifier);
      if (this.component.onInstanceCreated) {
        try {
          this.component.onInstanceCreated(this.container, instanceIdentifier, instance);
        } catch {}
      }
    }
    return instance || null;
  }
  normalizeInstanceIdentifier(identifier = DEFAULT_ENTRY_NAME) {
    if (this.component) {
      return this.component.multipleInstances ? identifier : DEFAULT_ENTRY_NAME;
    } else {
      return identifier;
    }
  }
  shouldAutoInitialize() {
    return !!this.component && this.component.instantiationMode !== "EXPLICIT";
  }
}
function normalizeIdentifierForFactory(identifier) {
  return identifier === DEFAULT_ENTRY_NAME ? undefined : identifier;
}
function isComponentEager(component) {
  return component.instantiationMode === "EAGER";
}

class ComponentContainer {
  constructor(name) {
    this.name = name;
    this.providers = new Map;
  }
  addComponent(component) {
    const provider = this.getProvider(component.name);
    if (provider.isComponentSet()) {
      throw new Error(`Component ${component.name} has already been registered with ${this.name}`);
    }
    provider.setComponent(component);
  }
  addOrOverwriteComponent(component) {
    const provider = this.getProvider(component.name);
    if (provider.isComponentSet()) {
      this.providers.delete(component.name);
    }
    this.addComponent(component);
  }
  getProvider(name) {
    if (this.providers.has(name)) {
      return this.providers.get(name);
    }
    const provider = new Provider(name, this);
    this.providers.set(name, provider);
    return provider;
  }
  getProviders() {
    return Array.from(this.providers.values());
  }
}
var InstantiationMode;
(function(InstantiationMode) {
  InstantiationMode["LAZY"] = "LAZY";
  InstantiationMode["EAGER"] = "EAGER";
  InstantiationMode["EXPLICIT"] = "EXPLICIT";
})(InstantiationMode || (InstantiationMode = {}));
var ComponentType;
(function(ComponentType) {
  ComponentType["PUBLIC"] = "PUBLIC";
  ComponentType["PRIVATE"] = "PRIVATE";
  ComponentType["VERSION"] = "VERSION";
})(ComponentType || (ComponentType = {}));

// node_modules/@firebase/logger/dist/esm/index.esm.js
var instances = [];
var LogLevel;
(function(LogLevel) {
  LogLevel[LogLevel["DEBUG"] = 0] = "DEBUG";
  LogLevel[LogLevel["VERBOSE"] = 1] = "VERBOSE";
  LogLevel[LogLevel["INFO"] = 2] = "INFO";
  LogLevel[LogLevel["WARN"] = 3] = "WARN";
  LogLevel[LogLevel["ERROR"] = 4] = "ERROR";
  LogLevel[LogLevel["SILENT"] = 5] = "SILENT";
})(LogLevel || (LogLevel = {}));
var levelStringToEnum = {
  debug: LogLevel.DEBUG,
  verbose: LogLevel.VERBOSE,
  info: LogLevel.INFO,
  warn: LogLevel.WARN,
  error: LogLevel.ERROR,
  silent: LogLevel.SILENT
};
var defaultLogLevel = LogLevel.INFO;
var ConsoleMethod = {
  [LogLevel.DEBUG]: "log",
  [LogLevel.VERBOSE]: "log",
  [LogLevel.INFO]: "info",
  [LogLevel.WARN]: "warn",
  [LogLevel.ERROR]: "error"
};
var defaultLogHandler = (instance, logType, ...args) => {
  if (logType < instance.logLevel) {
    return;
  }
  const now = new Date().toISOString();
  const method = ConsoleMethod[logType];
  if (method) {
    console[method](`[${now}]  ${instance.name}:`, ...args);
  } else {
    throw new Error(`Attempted to log a message with an invalid logType (value: ${logType})`);
  }
};

class Logger {
  constructor(name) {
    this.name = name;
    this._logLevel = defaultLogLevel;
    this._logHandler = defaultLogHandler;
    this._userLogHandler = null;
    instances.push(this);
  }
  get logLevel() {
    return this._logLevel;
  }
  set logLevel(val) {
    if (!(val in LogLevel)) {
      throw new TypeError(`Invalid value "${val}" assigned to \`logLevel\``);
    }
    this._logLevel = val;
  }
  setLogLevel(val) {
    this._logLevel = typeof val === "string" ? levelStringToEnum[val] : val;
  }
  get logHandler() {
    return this._logHandler;
  }
  set logHandler(val) {
    if (typeof val !== "function") {
      throw new TypeError("Value assigned to `logHandler` must be a function");
    }
    this._logHandler = val;
  }
  get userLogHandler() {
    return this._userLogHandler;
  }
  set userLogHandler(val) {
    this._userLogHandler = val;
  }
  debug(...args) {
    this._userLogHandler && this._userLogHandler(this, LogLevel.DEBUG, ...args);
    this._logHandler(this, LogLevel.DEBUG, ...args);
  }
  log(...args) {
    this._userLogHandler && this._userLogHandler(this, LogLevel.VERBOSE, ...args);
    this._logHandler(this, LogLevel.VERBOSE, ...args);
  }
  info(...args) {
    this._userLogHandler && this._userLogHandler(this, LogLevel.INFO, ...args);
    this._logHandler(this, LogLevel.INFO, ...args);
  }
  warn(...args) {
    this._userLogHandler && this._userLogHandler(this, LogLevel.WARN, ...args);
    this._logHandler(this, LogLevel.WARN, ...args);
  }
  error(...args) {
    this._userLogHandler && this._userLogHandler(this, LogLevel.ERROR, ...args);
    this._logHandler(this, LogLevel.ERROR, ...args);
  }
}
// node_modules/idb/build/wrap-idb-value.js
var instanceOfAny = (object, constructors) => constructors.some((c) => object instanceof c);
var idbProxyableTypes;
var cursorAdvanceMethods;
function getIdbProxyableTypes() {
  return idbProxyableTypes || (idbProxyableTypes = [
    IDBDatabase,
    IDBObjectStore,
    IDBIndex,
    IDBCursor,
    IDBTransaction
  ]);
}
function getCursorAdvanceMethods() {
  return cursorAdvanceMethods || (cursorAdvanceMethods = [
    IDBCursor.prototype.advance,
    IDBCursor.prototype.continue,
    IDBCursor.prototype.continuePrimaryKey
  ]);
}
var cursorRequestMap = new WeakMap;
var transactionDoneMap = new WeakMap;
var transactionStoreNamesMap = new WeakMap;
var transformCache = new WeakMap;
var reverseTransformCache = new WeakMap;
function promisifyRequest(request) {
  const promise = new Promise((resolve, reject) => {
    const unlisten = () => {
      request.removeEventListener("success", success);
      request.removeEventListener("error", error);
    };
    const success = () => {
      resolve(wrap(request.result));
      unlisten();
    };
    const error = () => {
      reject(request.error);
      unlisten();
    };
    request.addEventListener("success", success);
    request.addEventListener("error", error);
  });
  promise.then((value) => {
    if (value instanceof IDBCursor) {
      cursorRequestMap.set(value, request);
    }
  }).catch(() => {});
  reverseTransformCache.set(promise, request);
  return promise;
}
function cacheDonePromiseForTransaction(tx) {
  if (transactionDoneMap.has(tx))
    return;
  const done = new Promise((resolve, reject) => {
    const unlisten = () => {
      tx.removeEventListener("complete", complete);
      tx.removeEventListener("error", error);
      tx.removeEventListener("abort", error);
    };
    const complete = () => {
      resolve();
      unlisten();
    };
    const error = () => {
      reject(tx.error || new DOMException("AbortError", "AbortError"));
      unlisten();
    };
    tx.addEventListener("complete", complete);
    tx.addEventListener("error", error);
    tx.addEventListener("abort", error);
  });
  transactionDoneMap.set(tx, done);
}
var idbProxyTraps = {
  get(target, prop, receiver) {
    if (target instanceof IDBTransaction) {
      if (prop === "done")
        return transactionDoneMap.get(target);
      if (prop === "objectStoreNames") {
        return target.objectStoreNames || transactionStoreNamesMap.get(target);
      }
      if (prop === "store") {
        return receiver.objectStoreNames[1] ? undefined : receiver.objectStore(receiver.objectStoreNames[0]);
      }
    }
    return wrap(target[prop]);
  },
  set(target, prop, value) {
    target[prop] = value;
    return true;
  },
  has(target, prop) {
    if (target instanceof IDBTransaction && (prop === "done" || prop === "store")) {
      return true;
    }
    return prop in target;
  }
};
function replaceTraps(callback) {
  idbProxyTraps = callback(idbProxyTraps);
}
function wrapFunction(func) {
  if (func === IDBDatabase.prototype.transaction && !("objectStoreNames" in IDBTransaction.prototype)) {
    return function(storeNames, ...args) {
      const tx = func.call(unwrap(this), storeNames, ...args);
      transactionStoreNamesMap.set(tx, storeNames.sort ? storeNames.sort() : [storeNames]);
      return wrap(tx);
    };
  }
  if (getCursorAdvanceMethods().includes(func)) {
    return function(...args) {
      func.apply(unwrap(this), args);
      return wrap(cursorRequestMap.get(this));
    };
  }
  return function(...args) {
    return wrap(func.apply(unwrap(this), args));
  };
}
function transformCachableValue(value) {
  if (typeof value === "function")
    return wrapFunction(value);
  if (value instanceof IDBTransaction)
    cacheDonePromiseForTransaction(value);
  if (instanceOfAny(value, getIdbProxyableTypes()))
    return new Proxy(value, idbProxyTraps);
  return value;
}
function wrap(value) {
  if (value instanceof IDBRequest)
    return promisifyRequest(value);
  if (transformCache.has(value))
    return transformCache.get(value);
  const newValue = transformCachableValue(value);
  if (newValue !== value) {
    transformCache.set(value, newValue);
    reverseTransformCache.set(newValue, value);
  }
  return newValue;
}
var unwrap = (value) => reverseTransformCache.get(value);

// node_modules/idb/build/index.js
function openDB(name, version, { blocked, upgrade, blocking, terminated } = {}) {
  const request = indexedDB.open(name, version);
  const openPromise = wrap(request);
  if (upgrade) {
    request.addEventListener("upgradeneeded", (event) => {
      upgrade(wrap(request.result), event.oldVersion, event.newVersion, wrap(request.transaction), event);
    });
  }
  if (blocked) {
    request.addEventListener("blocked", (event) => blocked(event.oldVersion, event.newVersion, event));
  }
  openPromise.then((db) => {
    if (terminated)
      db.addEventListener("close", () => terminated());
    if (blocking) {
      db.addEventListener("versionchange", (event) => blocking(event.oldVersion, event.newVersion, event));
    }
  }).catch(() => {});
  return openPromise;
}
var readMethods = ["get", "getKey", "getAll", "getAllKeys", "count"];
var writeMethods = ["put", "add", "delete", "clear"];
var cachedMethods = new Map;
function getMethod(target, prop) {
  if (!(target instanceof IDBDatabase && !(prop in target) && typeof prop === "string")) {
    return;
  }
  if (cachedMethods.get(prop))
    return cachedMethods.get(prop);
  const targetFuncName = prop.replace(/FromIndex$/, "");
  const useIndex = prop !== targetFuncName;
  const isWrite = writeMethods.includes(targetFuncName);
  if (!(targetFuncName in (useIndex ? IDBIndex : IDBObjectStore).prototype) || !(isWrite || readMethods.includes(targetFuncName))) {
    return;
  }
  const method = async function(storeName, ...args) {
    const tx = this.transaction(storeName, isWrite ? "readwrite" : "readonly");
    let target = tx.store;
    if (useIndex)
      target = target.index(args.shift());
    return (await Promise.all([
      target[targetFuncName](...args),
      isWrite && tx.done
    ]))[0];
  };
  cachedMethods.set(prop, method);
  return method;
}
replaceTraps((oldTraps) => ({
  ...oldTraps,
  get: (target, prop, receiver) => getMethod(target, prop) || oldTraps.get(target, prop, receiver),
  has: (target, prop) => !!getMethod(target, prop) || oldTraps.has(target, prop)
}));

// node_modules/@firebase/app/dist/esm/index.esm.js
class PlatformLoggerServiceImpl {
  constructor(container) {
    this.container = container;
  }
  getPlatformInfoString() {
    const providers = this.container.getProviders();
    return providers.map((provider) => {
      if (isVersionServiceProvider(provider)) {
        const service = provider.getImmediate();
        return `${service.library}/${service.version}`;
      } else {
        return null;
      }
    }).filter((logString) => logString).join(" ");
  }
}
function isVersionServiceProvider(provider) {
  const component = provider.getComponent();
  return component?.type === "VERSION";
}
var name$r = "@firebase/app";
var version$1 = "0.16.8";
var logger = new Logger("@firebase/app");
var name$q = "@firebase/app-compat";
var name$p = "@firebase/analytics-compat";
var name$o = "@firebase/analytics";
var name$n = "@firebase/app-check-compat";
var name$m = "@firebase/app-check";
var name$l = "@firebase/auth";
var name$k = "@firebase/auth-compat";
var name$j = "@firebase/crashlytics";
var name$i = "@firebase/database";
var name$h = "@firebase/data-connect";
var name$g = "@firebase/database-compat";
var name$f = "@firebase/functions";
var name$e = "@firebase/functions-compat";
var name$d = "@firebase/installations";
var name$c = "@firebase/installations-compat";
var name$b = "@firebase/messaging";
var name$a = "@firebase/messaging-compat";
var name$9 = "@firebase/performance";
var name$8 = "@firebase/performance-compat";
var name$7 = "@firebase/remote-config";
var name$6 = "@firebase/remote-config-compat";
var name$5 = "@firebase/storage";
var name$4 = "@firebase/storage-compat";
var name$3 = "@firebase/firestore";
var name$2 = "@firebase/ai";
var name$1 = "@firebase/firestore-compat";
var name = "firebase";
var version = "13.5.0";
var DEFAULT_ENTRY_NAME2 = "[DEFAULT]";
var PLATFORM_LOG_STRING = {
  [name$r]: "fire-core",
  [name$q]: "fire-core-compat",
  [name$o]: "fire-analytics",
  [name$p]: "fire-analytics-compat",
  [name$m]: "fire-app-check",
  [name$n]: "fire-app-check-compat",
  [name$l]: "fire-auth",
  [name$k]: "fire-auth-compat",
  [name$j]: "fire-cls",
  [name$i]: "fire-rtdb",
  [name$h]: "fire-data-connect",
  [name$g]: "fire-rtdb-compat",
  [name$f]: "fire-fn",
  [name$e]: "fire-fn-compat",
  [name$d]: "fire-iid",
  [name$c]: "fire-iid-compat",
  [name$b]: "fire-fcm",
  [name$a]: "fire-fcm-compat",
  [name$9]: "fire-perf",
  [name$8]: "fire-perf-compat",
  [name$7]: "fire-rc",
  [name$6]: "fire-rc-compat",
  [name$5]: "fire-gcs",
  [name$4]: "fire-gcs-compat",
  [name$3]: "fire-fst",
  [name$1]: "fire-fst-compat",
  [name$2]: "fire-vertex",
  "fire-js": "fire-js",
  [name]: "fire-js-all"
};
var _apps = new Map;
var _serverApps = new Map;
var _components = new Map;
function _addComponent(app, component) {
  try {
    app.container.addComponent(component);
  } catch (e) {
    logger.debug(`Component ${component.name} failed to register with FirebaseApp ${app.name}`, e);
  }
}
function _registerComponent(component) {
  const componentName = component.name;
  if (_components.has(componentName)) {
    logger.debug(`There were multiple attempts to register component ${componentName}.`);
    return false;
  }
  _components.set(componentName, component);
  for (const app of _apps.values()) {
    _addComponent(app, component);
  }
  for (const serverApp of _serverApps.values()) {
    _addComponent(serverApp, component);
  }
  return true;
}
function _getProvider(app, name) {
  const heartbeatController = app.container.getProvider("heartbeat").getImmediate({ optional: true });
  if (heartbeatController) {
    heartbeatController.triggerHeartbeat();
  }
  return app.container.getProvider(name);
}
function _isFirebaseServerApp(obj) {
  if (obj === null || obj === undefined) {
    return false;
  }
  return obj.settings !== undefined;
}
var ERRORS = {
  ["no-app"]: "No Firebase App '{$appName}' has been created - " + "call initializeApp() first",
  ["bad-app-name"]: "Illegal App name: '{$appName}'",
  ["duplicate-app"]: "Firebase App named '{$appName}' already exists with different {$mismatchedParam}." + " Existing: '{$oldValue}'. New: '{$newValue}'.",
  ["app-deleted"]: "Firebase App named '{$appName}' already deleted",
  ["server-app-deleted"]: "Firebase Server App has been deleted",
  ["no-options"]: "Need to provide options, when not being deployed to hosting via source.",
  ["invalid-app-argument"]: "firebase.{$appName}() takes either no argument or a " + "Firebase App instance.",
  ["invalid-log-argument"]: "First argument to `onLog` must be null or a function.",
  ["idb-open"]: "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
  ["idb-get"]: "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
  ["idb-set"]: "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
  ["idb-delete"]: "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.",
  ["finalization-registry-not-supported"]: "FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.",
  ["invalid-server-app-environment"]: "FirebaseServerApp is not for use in browser environments."
};
var ERROR_FACTORY = new ErrorFactory("app", "Firebase", ERRORS);

class FirebaseAppImpl {
  constructor(options, config, container) {
    this._isDeleted = false;
    this._options = { ...options };
    this._config = { ...config };
    this._name = config.name;
    this._automaticDataCollectionEnabled = config.automaticDataCollectionEnabled;
    this._container = container;
    this.container.addComponent(new Component("app", () => this, "PUBLIC"));
  }
  get automaticDataCollectionEnabled() {
    this.checkDestroyed();
    return this._automaticDataCollectionEnabled;
  }
  set automaticDataCollectionEnabled(val) {
    this.checkDestroyed();
    this._automaticDataCollectionEnabled = val;
  }
  get name() {
    this.checkDestroyed();
    return this._name;
  }
  get options() {
    this.checkDestroyed();
    return this._options;
  }
  get config() {
    this.checkDestroyed();
    return this._config;
  }
  get container() {
    return this._container;
  }
  get isDeleted() {
    return this._isDeleted;
  }
  set isDeleted(val) {
    this._isDeleted = val;
  }
  checkDestroyed() {
    if (this.isDeleted) {
      throw ERROR_FACTORY.create("app-deleted", { appName: this._name });
    }
  }
}
var SDK_VERSION = version;
function initializeApp(_options, rawConfig = {}) {
  let options = _options;
  if (typeof rawConfig !== "object") {
    const name = rawConfig;
    rawConfig = { name };
  }
  const config = {
    name: DEFAULT_ENTRY_NAME2,
    automaticDataCollectionEnabled: true,
    ...rawConfig
  };
  const name = config.name;
  if (typeof name !== "string" || !name) {
    throw ERROR_FACTORY.create("bad-app-name", {
      appName: String(name)
    });
  }
  options || (options = getDefaultAppConfig());
  if (!options) {
    throw ERROR_FACTORY.create("no-options");
  }
  const existingApp = _apps.get(name);
  if (existingApp) {
    if (!deepEqual(options, existingApp.options)) {
      throw ERROR_FACTORY.create("duplicate-app", {
        appName: name,
        mismatchedParam: "options",
        oldValue: JSON.stringify(existingApp.options),
        newValue: JSON.stringify(options)
      });
    } else if (!deepEqual(config, existingApp.config)) {
      throw ERROR_FACTORY.create("duplicate-app", {
        appName: name,
        mismatchedParam: "config",
        oldValue: JSON.stringify(existingApp.config),
        newValue: JSON.stringify(config)
      });
    } else {
      return existingApp;
    }
  }
  const container = new ComponentContainer(name);
  for (const component of _components.values()) {
    container.addComponent(component);
  }
  const newApp = new FirebaseAppImpl(options, config, container);
  _apps.set(name, newApp);
  return newApp;
}
function getApp(name = DEFAULT_ENTRY_NAME2) {
  const app = _apps.get(name);
  if (!app && name === DEFAULT_ENTRY_NAME2 && getDefaultAppConfig()) {
    return initializeApp();
  }
  if (!app) {
    throw ERROR_FACTORY.create("no-app", { appName: name });
  }
  return app;
}
function registerVersion(libraryKeyOrName, version, variant) {
  let library = PLATFORM_LOG_STRING[libraryKeyOrName] ?? libraryKeyOrName;
  if (variant) {
    library += `-${variant}`;
  }
  const libraryMismatch = library.match(/\s|\//);
  const versionMismatch = version.match(/\s|\//);
  if (libraryMismatch || versionMismatch) {
    const warning = [
      `Unable to register library "${library}" with version "${version}":`
    ];
    if (libraryMismatch) {
      warning.push(`library name "${library}" contains illegal characters (whitespace or "/")`);
    }
    if (libraryMismatch && versionMismatch) {
      warning.push("and");
    }
    if (versionMismatch) {
      warning.push(`version name "${version}" contains illegal characters (whitespace or "/")`);
    }
    logger.warn(warning.join(" "));
    return;
  }
  _registerComponent(new Component(`${library}-version`, () => ({ library, version }), "VERSION"));
}
var DB_NAME = "firebase-heartbeat-database";
var DB_VERSION = 1;
var STORE_NAME = "firebase-heartbeat-store";
var dbPromise = null;
function getDbPromise() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade: (db, oldVersion) => {
        switch (oldVersion) {
          case 0:
            try {
              db.createObjectStore(STORE_NAME);
            } catch (e) {
              console.warn(e);
            }
        }
      }
    }).catch((e) => {
      throw ERROR_FACTORY.create("idb-open", {
        originalErrorMessage: e.message
      });
    });
  }
  return dbPromise;
}
async function readHeartbeatsFromIndexedDB(app) {
  try {
    const db = await getDbPromise();
    const tx = db.transaction(STORE_NAME);
    const result = await tx.objectStore(STORE_NAME).get(computeKey(app));
    await tx.done;
    return result;
  } catch (e) {
    if (e instanceof FirebaseError) {
      logger.warn(e.message);
    } else {
      const idbGetError = ERROR_FACTORY.create("idb-get", {
        originalErrorMessage: e?.message
      });
      logger.warn(idbGetError.message);
    }
  }
}
async function writeHeartbeatsToIndexedDB(app, heartbeatObject) {
  try {
    const db = await getDbPromise();
    const tx = db.transaction(STORE_NAME, "readwrite");
    const objectStore = tx.objectStore(STORE_NAME);
    await objectStore.put(heartbeatObject, computeKey(app));
    await tx.done;
  } catch (e) {
    if (e instanceof FirebaseError) {
      logger.warn(e.message);
    } else {
      const idbGetError = ERROR_FACTORY.create("idb-set", {
        originalErrorMessage: e?.message
      });
      logger.warn(idbGetError.message);
    }
  }
}
function computeKey(app) {
  return `${app.name}!${app.options.appId}`;
}
var MAX_HEADER_BYTES = 1024;
var MAX_NUM_STORED_HEARTBEATS = 30;

class HeartbeatServiceImpl {
  constructor(container) {
    this.container = container;
    this._heartbeatsCache = null;
    const app = this.container.getProvider("app").getImmediate();
    this._storage = new HeartbeatStorageImpl(app);
    this._heartbeatsCachePromise = this._storage.read().then((result) => {
      this._heartbeatsCache = result;
      return result;
    });
  }
  async triggerHeartbeat() {
    try {
      const platformLogger = this.container.getProvider("platform-logger").getImmediate();
      const agent = platformLogger.getPlatformInfoString();
      const date = getUTCDateString();
      if (this._heartbeatsCache?.heartbeats == null) {
        this._heartbeatsCache = await this._heartbeatsCachePromise;
        if (this._heartbeatsCache?.heartbeats == null) {
          return;
        }
      }
      if (this._heartbeatsCache.lastSentHeartbeatDate === date || this._heartbeatsCache.heartbeats.some((singleDateHeartbeat) => singleDateHeartbeat.date === date)) {
        return;
      } else {
        this._heartbeatsCache.heartbeats.push({ date, agent });
        if (this._heartbeatsCache.heartbeats.length > MAX_NUM_STORED_HEARTBEATS) {
          const earliestHeartbeatIdx = getEarliestHeartbeatIdx(this._heartbeatsCache.heartbeats);
          this._heartbeatsCache.heartbeats.splice(earliestHeartbeatIdx, 1);
        }
      }
      return this._storage.overwrite(this._heartbeatsCache);
    } catch (e) {
      logger.warn(e);
    }
  }
  async getHeartbeatsHeader() {
    try {
      if (this._heartbeatsCache === null) {
        await this._heartbeatsCachePromise;
      }
      if (this._heartbeatsCache?.heartbeats == null || this._heartbeatsCache.heartbeats.length === 0) {
        return "";
      }
      const date = getUTCDateString();
      const { heartbeatsToSend, unsentEntries } = extractHeartbeatsForHeader(this._heartbeatsCache.heartbeats);
      const headerString = base64urlEncodeWithoutPadding(JSON.stringify({ version: 2, heartbeats: heartbeatsToSend }));
      this._heartbeatsCache.lastSentHeartbeatDate = date;
      if (unsentEntries.length > 0) {
        this._heartbeatsCache.heartbeats = unsentEntries;
        await this._storage.overwrite(this._heartbeatsCache);
      } else {
        this._heartbeatsCache.heartbeats = [];
        this._storage.overwrite(this._heartbeatsCache);
      }
      return headerString;
    } catch (e) {
      logger.warn(e);
      return "";
    }
  }
}
function getUTCDateString() {
  const today = new Date;
  return today.toISOString().substring(0, 10);
}
function extractHeartbeatsForHeader(heartbeatsCache, maxSize = MAX_HEADER_BYTES) {
  const heartbeatsToSend = [];
  let unsentEntries = heartbeatsCache.slice();
  for (const singleDateHeartbeat of heartbeatsCache) {
    const heartbeatEntry = heartbeatsToSend.find((hb) => hb.agent === singleDateHeartbeat.agent);
    if (!heartbeatEntry) {
      heartbeatsToSend.push({
        agent: singleDateHeartbeat.agent,
        dates: [singleDateHeartbeat.date]
      });
      if (countBytes(heartbeatsToSend) > maxSize) {
        heartbeatsToSend.pop();
        break;
      }
    } else {
      heartbeatEntry.dates.push(singleDateHeartbeat.date);
      if (countBytes(heartbeatsToSend) > maxSize) {
        heartbeatEntry.dates.pop();
        break;
      }
    }
    unsentEntries = unsentEntries.slice(1);
  }
  return {
    heartbeatsToSend,
    unsentEntries
  };
}

class HeartbeatStorageImpl {
  constructor(app) {
    this.app = app;
    this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck();
  }
  async runIndexedDBEnvironmentCheck() {
    if (!isIndexedDBAvailable()) {
      return false;
    } else {
      return validateIndexedDBOpenable().then(() => true).catch(() => false);
    }
  }
  async read() {
    const canUseIndexedDB = await this._canUseIndexedDBPromise;
    if (!canUseIndexedDB) {
      return { heartbeats: [] };
    } else {
      const idbHeartbeatObject = await readHeartbeatsFromIndexedDB(this.app);
      if (idbHeartbeatObject?.heartbeats) {
        return idbHeartbeatObject;
      } else {
        return { heartbeats: [] };
      }
    }
  }
  async overwrite(heartbeatsObject) {
    const canUseIndexedDB = await this._canUseIndexedDBPromise;
    if (!canUseIndexedDB) {
      return;
    } else {
      const existingHeartbeatsObject = await this.read();
      return writeHeartbeatsToIndexedDB(this.app, {
        lastSentHeartbeatDate: heartbeatsObject.lastSentHeartbeatDate ?? existingHeartbeatsObject.lastSentHeartbeatDate,
        heartbeats: heartbeatsObject.heartbeats
      });
    }
  }
  async add(heartbeatsObject) {
    const canUseIndexedDB = await this._canUseIndexedDBPromise;
    if (!canUseIndexedDB) {
      return;
    } else {
      const existingHeartbeatsObject = await this.read();
      return writeHeartbeatsToIndexedDB(this.app, {
        lastSentHeartbeatDate: heartbeatsObject.lastSentHeartbeatDate ?? existingHeartbeatsObject.lastSentHeartbeatDate,
        heartbeats: [
          ...existingHeartbeatsObject.heartbeats,
          ...heartbeatsObject.heartbeats
        ]
      });
    }
  }
}
function countBytes(heartbeatsCache) {
  return base64urlEncodeWithoutPadding(JSON.stringify({ version: 2, heartbeats: heartbeatsCache })).length;
}
function getEarliestHeartbeatIdx(heartbeats) {
  if (heartbeats.length === 0) {
    return -1;
  }
  let earliestHeartbeatIdx = 0;
  let earliestHeartbeatDate = heartbeats[0].date;
  for (let i = 1;i < heartbeats.length; i++) {
    if (heartbeats[i].date < earliestHeartbeatDate) {
      earliestHeartbeatDate = heartbeats[i].date;
      earliestHeartbeatIdx = i;
    }
  }
  return earliestHeartbeatIdx;
}
function registerCoreComponents(variant) {
  _registerComponent(new Component("platform-logger", (container) => new PlatformLoggerServiceImpl(container), "PRIVATE"));
  _registerComponent(new Component("heartbeat", (container) => new HeartbeatServiceImpl(container), "PRIVATE"));
  registerVersion(name$r, version$1, variant);
  registerVersion(name$r, version$1, "esm2020");
  registerVersion("fire-js", "");
}
var _TRUSTED_TYPES_POLICY_NAME = "firebase-js-sdk-policy";
var ALLOWED_SCRIPT_URLS = [
  "https://www.googletagmanager.com/gtag/js",
  "https://apis.google.com/js/api.js",
  "https://www.google.com/recaptcha/api.js",
  "https://www.google.com/recaptcha/enterprise.js"
];
var trustedTypesPolicy;
var trustedTypesPolicyBlocked = false;
function _createTrustedScriptURL(url) {
  const allowed = ALLOWED_SCRIPT_URLS.some((allowedUrl) => url.startsWith(allowedUrl) && (url.length === allowedUrl.length || url.charAt(allowedUrl.length) === "?"));
  if (!allowed) {
    throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${url}`);
  }
  return url;
}
function getTrustedTypesPolicy() {
  if (trustedTypesPolicy === undefined) {
    trustedTypesPolicy = null;
    const trustedTypes = typeof window !== "undefined" ? window.trustedTypes : undefined;
    if (trustedTypes?.createPolicy) {
      try {
        trustedTypesPolicy = trustedTypes.createPolicy(_TRUSTED_TYPES_POLICY_NAME, { createScriptURL: _createTrustedScriptURL });
      } catch {
        trustedTypesPolicyBlocked = true;
      }
    }
  }
  return trustedTypesPolicy;
}
function _setTrustedScriptSrc(script, url) {
  _createTrustedScriptURL(url);
  const policy = getTrustedTypesPolicy();
  if (policy) {
    script.src = policy.createScriptURL(url);
    return;
  }
  try {
    script.src = url;
  } catch (e) {
    if (trustedTypesPolicyBlocked) {
      logger.error(`Unable to load ${url} because this page requires Trusted Types ` + `for scripts but does not allow the "${_TRUSTED_TYPES_POLICY_NAME}" ` + `Trusted Types policy. To fix this, add ` + `"${_TRUSTED_TYPES_POLICY_NAME}" to the trusted-types directive ` + `of the page's Content-Security-Policy.`);
    }
    throw e;
  }
}
registerCoreComponents("");

// node_modules/firebase/app/dist/esm/index.esm.js
var name2 = "firebase";
var version2 = "13.5.1";
registerVersion(name2, version2, "app");

// node_modules/@firebase/app-check/dist/esm/index.esm.js
var APP_CHECK_STATES = new Map;
var DEFAULT_STATE = {
  activated: false,
  tokenObservers: []
};
var DEBUG_STATE = {
  initialized: false,
  enabled: false
};
function getStateReference(app) {
  return APP_CHECK_STATES.get(app) || { ...DEFAULT_STATE };
}
function setInitialState(app, state) {
  APP_CHECK_STATES.set(app, state);
  return APP_CHECK_STATES.get(app);
}
function getDebugState() {
  return DEBUG_STATE;
}
var BASE_ENDPOINT = "https://content-firebaseappcheck.googleapis.com/v1";
var EXCHANGE_RECAPTCHA_TOKEN_METHOD = "exchangeRecaptchaV3Token";
var EXCHANGE_DEBUG_TOKEN_METHOD = "exchangeDebugToken";
var TOKEN_REFRESH_TIME = {
  RETRIAL_MIN_WAIT: 30 * 1000,
  RETRIAL_MAX_WAIT: 16 * 60 * 1000
};
var EXCHANGE_TOKEN_TIMEOUT = 60 * 1000;
var ONE_DAY = 24 * 60 * 60 * 1000;

class Refresher {
  constructor(operation, retryPolicy, getWaitDuration, lowerBound, upperBound) {
    this.operation = operation;
    this.retryPolicy = retryPolicy;
    this.getWaitDuration = getWaitDuration;
    this.lowerBound = lowerBound;
    this.upperBound = upperBound;
    this.generation = 0;
    this.running = false;
    this.timeoutId = null;
    this.dueAt = null;
    this.nextErrorWaitInterval = lowerBound;
    if (lowerBound > upperBound) {
      throw new Error("Proactive refresh lower bound greater than upper bound!");
    }
  }
  start() {
    this.stop();
    this.nextErrorWaitInterval = this.lowerBound;
    this.running = true;
    this.schedule(true, this.generation);
  }
  stop() {
    this.running = false;
    this.generation++;
    if (this.timeoutId !== null) {
      clearTimeout(this.timeoutId);
      this.timeoutId = null;
    }
    this.dueAt = null;
  }
  isRunning() {
    return this.running;
  }
  reschedule() {
    if (!this.running || this.timeoutId === null) {
      return;
    }
    clearTimeout(this.timeoutId);
    this.timeoutId = null;
    this.dueAt = null;
    this.schedule(true, this.generation);
  }
  syncTimer(minDueAt) {
    if (!this.running || this.timeoutId === null || this.dueAt === null) {
      return;
    }
    if (minDueAt !== undefined && minDueAt > this.dueAt) {
      this.dueAt = minDueAt;
    }
    clearTimeout(this.timeoutId);
    const remaining = this.dueAt - Date.now();
    if (remaining <= 0) {
      this.timeoutId = null;
      this.dueAt = null;
      this.run(this.generation);
      return;
    }
    const runGeneration = this.generation;
    this.timeoutId = setTimeout(() => {
      this.timeoutId = null;
      this.dueAt = null;
      this.run(runGeneration);
    }, remaining);
  }
  isCurrentRun(runGeneration) {
    return this.running && runGeneration === this.generation;
  }
  schedule(hasSucceeded, runGeneration) {
    if (!this.isCurrentRun(runGeneration)) {
      return;
    }
    const waitDuration = this.getNextRun(hasSucceeded);
    if (!this.isCurrentRun(runGeneration)) {
      return;
    }
    this.dueAt = Date.now() + waitDuration;
    this.timeoutId = setTimeout(() => {
      this.timeoutId = null;
      this.dueAt = null;
      this.run(runGeneration);
    }, waitDuration);
  }
  async run(runGeneration) {
    if (!this.isCurrentRun(runGeneration)) {
      return;
    }
    try {
      await this.operation(() => this.isCurrentRun(runGeneration));
      this.schedule(true, runGeneration);
    } catch (error) {
      if (!this.isCurrentRun(runGeneration)) {
        return;
      }
      if (this.retryPolicy(error)) {
        this.schedule(false, runGeneration);
      } else if (runGeneration === this.generation) {
        this.stop();
      }
    }
  }
  getNextRun(hasSucceeded) {
    if (hasSucceeded) {
      this.nextErrorWaitInterval = this.lowerBound;
      return this.getWaitDuration();
    } else {
      const currentErrorWaitInterval = this.nextErrorWaitInterval;
      this.nextErrorWaitInterval *= 2;
      if (this.nextErrorWaitInterval > this.upperBound) {
        this.nextErrorWaitInterval = this.upperBound;
      }
      return Math.max(currentErrorWaitInterval, this.getWaitDuration(currentErrorWaitInterval));
    }
  }
}
var ERRORS2 = {
  ["already-initialized"]: "You have already called initializeAppCheck() for FirebaseApp {$appName} with " + "different options. To avoid this error, call initializeAppCheck() with the " + "same options as when it was originally called. This will return the " + "already initialized instance.",
  ["use-before-activation"]: "App Check is being used before initializeAppCheck() is called for FirebaseApp {$appName}. " + "Call initializeAppCheck() before instantiating other Firebase services.",
  ["fetch-network-error"]: "Fetch failed to connect to a network. Check Internet connection. " + "Original error: {$originalErrorMessage}.",
  ["fetch-parse-error"]: "Fetch client could not parse response." + " Original error: {$originalErrorMessage}.",
  ["fetch-status-error"]: "Fetch server returned an HTTP error status. HTTP status: {$httpStatus}.",
  ["storage-open"]: "Error thrown when opening storage. Original error: {$originalErrorMessage}.",
  ["storage-get"]: "Error thrown when reading from storage. Original error: {$originalErrorMessage}.",
  ["storage-set"]: "Error thrown when writing to storage. Original error: {$originalErrorMessage}.",
  ["recaptcha-error"]: "ReCAPTCHA error.",
  ["initial-throttle"]: `{$httpStatus} error. Attempts allowed again after {$time}`,
  ["throttled"]: `Requests throttled due to previous {$httpStatus} error. Attempts allowed again after {$time}`,
  ["exchange-timeout"]: "Timed out after {$timeoutMillis} ms waiting for an App Check token.",
  ["app-deleted"]: "This App Check instance was deleted with deleteApp()."
};
var ERROR_FACTORY2 = new ErrorFactory("appCheck", "AppCheck", ERRORS2);
function getRecaptcha(isEnterprise = false) {
  const recaptcha = isEnterprise ? self.grecaptcha?.enterprise : self.grecaptcha;
  return typeof recaptcha?.ready === "function" ? recaptcha : undefined;
}
function isRecaptchaClientLoaded(grecaptcha) {
  return typeof grecaptcha?.render === "function" && typeof grecaptcha?.execute === "function";
}
function ensureActivated(app) {
  if (!getStateReference(app).activated) {
    throw ERROR_FACTORY2.create("use-before-activation", {
      appName: app.name
    });
  }
}
function exchangeTimeoutError() {
  return ERROR_FACTORY2.create("exchange-timeout", {
    timeoutMillis: EXCHANGE_TOKEN_TIMEOUT
  });
}
function throwIfGivenUp(signal) {
  if (signal?.aborted) {
    throw exchangeTimeoutError();
  }
}
function getDefaultEnv() {
  return {
    document: typeof document !== "undefined" ? document : undefined,
    navigator: typeof navigator !== "undefined" ? navigator : undefined,
    window: typeof window !== "undefined" ? window : undefined,
    self: typeof self !== "undefined" ? self : undefined,
    location: typeof location !== "undefined" ? location : undefined,
    isBrowserExtension: isBrowserExtension()
  };
}
function canTrustOnLine(env) {
  const protocol = env.location?.protocol;
  return protocol === "http:" || protocol === "https:" || !!env.isBrowserExtension || !!env.navigator && "connection" in env.navigator;
}
function isTabHidden(env = getDefaultEnv()) {
  return env.document?.visibilityState === "hidden";
}
function isOffline(env = getDefaultEnv()) {
  return env.navigator?.onLine === false && canTrustOnLine(env);
}
function isHiddenOrOffline(env = getDefaultEnv()) {
  return isTabHidden(env) || isOffline(env);
}
function getNetworkEventTarget(env) {
  if (env.window && typeof env.window.addEventListener === "function" && typeof env.window.removeEventListener === "function") {
    return env.window;
  }
  if (env.self && typeof env.self.addEventListener === "function" && typeof env.self.removeEventListener === "function") {
    return env.self;
  }
  return;
}
function subscribeVisibilityAndNetworkChanges(onChange, env = getDefaultEnv()) {
  const cleanups = [];
  if (env.document && typeof env.document.addEventListener === "function" && typeof env.document.removeEventListener === "function") {
    const doc = env.document;
    doc.addEventListener("visibilitychange", onChange);
    cleanups.push(() => {
      doc.removeEventListener("visibilitychange", onChange);
    });
  }
  const networkTarget = getNetworkEventTarget(env);
  if (networkTarget) {
    networkTarget.addEventListener("online", onChange);
    networkTarget.addEventListener("offline", onChange);
    cleanups.push(() => {
      networkTarget.removeEventListener("online", onChange);
      networkTarget.removeEventListener("offline", onChange);
    });
  }
  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}
function getDurationString(durationInMillis) {
  const totalSeconds = Math.round(durationInMillis / 1000);
  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds - days * 3600 * 24) / 3600);
  const minutes = Math.floor((totalSeconds - days * 3600 * 24 - hours * 3600) / 60);
  const seconds = totalSeconds - days * 3600 * 24 - hours * 3600 - minutes * 60;
  let result = "";
  if (days) {
    result += pad(days) + "d:";
  }
  if (hours) {
    result += pad(hours) + "h:";
  }
  result += pad(minutes) + "m:" + pad(seconds) + "s";
  return result;
}
function pad(value) {
  if (value === 0) {
    return "00";
  }
  return value >= 10 ? value.toString() : "0" + value;
}
async function exchangeToken({ url, body }, heartbeatServiceProvider, signal) {
  const headers = {
    "Content-Type": "application/json"
  };
  const heartbeatService = heartbeatServiceProvider.getImmediate({
    optional: true
  });
  if (heartbeatService) {
    const heartbeatsHeader = await heartbeatService.getHeartbeatsHeader();
    if (heartbeatsHeader) {
      headers["X-Firebase-Client"] = heartbeatsHeader;
    }
  }
  const options = {
    method: "POST",
    body: JSON.stringify(body),
    headers,
    signal
  };
  throwIfGivenUp(signal);
  let response;
  try {
    response = await fetch(url, options);
  } catch (originalError) {
    throw ERROR_FACTORY2.create("fetch-network-error", {
      originalErrorMessage: originalError?.message
    });
  }
  if (response.status !== 200) {
    throw ERROR_FACTORY2.create("fetch-status-error", {
      httpStatus: response.status
    });
  }
  let responseBody;
  try {
    responseBody = await response.json();
  } catch (originalError) {
    throw ERROR_FACTORY2.create("fetch-parse-error", {
      originalErrorMessage: originalError?.message
    });
  }
  const match = responseBody.ttl.match(/^([\d.]+)(s)$/);
  if (!match || !match[2] || isNaN(Number(match[1]))) {
    throw ERROR_FACTORY2.create("fetch-parse-error", {
      originalErrorMessage: `ttl field (timeToLive) is not in standard Protobuf Duration ` + `format: ${responseBody.ttl}`
    });
  }
  const timeToLiveAsNumber = Number(match[1]) * 1000;
  const now = Date.now();
  return {
    token: responseBody.token,
    expireTimeMillis: now + timeToLiveAsNumber,
    issuedAtTimeMillis: now
  };
}
function getExchangeRecaptchaV3TokenRequest(app, reCAPTCHAToken) {
  const { projectId, appId, apiKey } = app.options;
  return {
    url: `${BASE_ENDPOINT}/projects/${projectId}/apps/${appId}:${EXCHANGE_RECAPTCHA_TOKEN_METHOD}?key=${apiKey}`,
    body: {
      recaptcha_v3_token: reCAPTCHAToken
    }
  };
}
function getExchangeDebugTokenRequest(app, debugToken) {
  const { projectId, appId, apiKey } = app.options;
  return {
    url: `${BASE_ENDPOINT}/projects/${projectId}/apps/${appId}:${EXCHANGE_DEBUG_TOKEN_METHOD}?key=${apiKey}`,
    body: {
      debug_token: debugToken
    }
  };
}
var DB_NAME2 = "firebase-app-check-database";
var DB_VERSION2 = 1;
var STORE_NAME2 = "firebase-app-check-store";
var DEBUG_TOKEN_KEY = "debug-token";
var dbPromise2 = null;
function getDBPromise() {
  if (dbPromise2) {
    return dbPromise2;
  }
  dbPromise2 = new Promise((resolve, reject) => {
    try {
      const request = indexedDB.open(DB_NAME2, DB_VERSION2);
      request.onsuccess = (event) => {
        resolve(event.target.result);
      };
      request.onerror = (event) => {
        reject(ERROR_FACTORY2.create("storage-open", {
          originalErrorMessage: event.target.error?.message
        }));
      };
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        switch (event.oldVersion) {
          case 0:
            db.createObjectStore(STORE_NAME2, {
              keyPath: "compositeKey"
            });
        }
      };
    } catch (e) {
      reject(ERROR_FACTORY2.create("storage-open", {
        originalErrorMessage: e?.message
      }));
    }
  });
  return dbPromise2;
}
function readTokenFromIndexedDB(app) {
  return read(computeKey2(app));
}
function writeTokenToIndexedDB(app, token) {
  return write(computeKey2(app), token);
}
function writeDebugTokenToIndexedDB(token) {
  return write(DEBUG_TOKEN_KEY, token);
}
function readDebugTokenFromIndexedDB() {
  return read(DEBUG_TOKEN_KEY);
}
async function write(key, value) {
  const db = await getDBPromise();
  const transaction = db.transaction(STORE_NAME2, "readwrite");
  const store = transaction.objectStore(STORE_NAME2);
  const request = store.put({
    compositeKey: key,
    value
  });
  return new Promise((resolve, reject) => {
    request.onsuccess = (_event) => {
      resolve();
    };
    const onError = (event) => {
      reject(ERROR_FACTORY2.create("storage-set", {
        originalErrorMessage: event.target.error?.message
      }));
    };
    transaction.onerror = onError;
    transaction.onabort = onError;
  });
}
async function read(key) {
  const db = await getDBPromise();
  const transaction = db.transaction(STORE_NAME2, "readonly");
  const store = transaction.objectStore(STORE_NAME2);
  const request = store.get(key);
  return new Promise((resolve, reject) => {
    request.onsuccess = (event) => {
      const result = event.target.result;
      if (result) {
        resolve(result.value);
      } else {
        resolve(undefined);
      }
    };
    const onError = (event) => {
      reject(ERROR_FACTORY2.create("storage-get", {
        originalErrorMessage: event.target.error?.message
      }));
    };
    transaction.onerror = onError;
    transaction.onabort = onError;
  });
}
function computeKey2(app) {
  return `${app.options.appId}-${app.name}`;
}
var logger2 = new Logger("@firebase/app-check");
async function readTokenFromStorage(app) {
  if (isIndexedDBAvailable()) {
    let token = undefined;
    try {
      token = await readTokenFromIndexedDB(app);
    } catch (e) {
      logger2.warn(`Failed to read token from IndexedDB. Error: ${e}`);
    }
    return token;
  }
  return;
}
function writeTokenToStorage(app, token) {
  if (isIndexedDBAvailable()) {
    return writeTokenToIndexedDB(app, token).catch((e) => {
      logger2.warn(`Failed to write token to IndexedDB. Error: ${e}`);
    });
  }
  return Promise.resolve();
}
async function readOrCreateDebugTokenFromStorage(app) {
  let existingDebugToken = undefined;
  try {
    existingDebugToken = await readDebugTokenFromIndexedDB();
  } catch (_e) {}
  if (!existingDebugToken) {
    const newToken = crypto.randomUUID();
    let message = `To use this token for app debugging, register it with your project.

` + `Firebase App Check debug token: ${newToken}

`;
    const appId = app?.options.appId;
    const projectId = app?.options.projectId;
    if (projectId && appId) {
      message += `You can do so in the Firebase Console:
` + `https://console.firebase.google.com/project/${projectId}/appcheck/apps?selectedAppId=${appId}

` + `Or using the Firebase CLI:
` + `firebase appcheck:debugtokens:create ${newToken} --project ${projectId} --app ${appId}

`;
    } else {
      message += `You will need to add it to your app's App Check settings in the Firebase Console for it to work.

`;
    }
    message += `Note: To keep your project secure, please revoke and delete this token using the
` + `Firebase Console or the CLI (\`firebase appcheck:debugtokens:delete\`) when you finish debugging.

` + `Warning: This debug token is a secret and should not be shared or uploaded to source code.

` + `Debug Token Guide: https://firebase.google.com/docs/app-check/web/debug-provider
` + `Firebase CLI install instructions: https://firebase.google.com/docs/cli
`;
    console.log(message);
    writeDebugTokenToIndexedDB(newToken).catch((e) => logger2.warn(`Failed to persist debug token to IndexedDB. Error: ${e}`));
    return newToken;
  } else {
    return existingDebugToken;
  }
}
function isDebugMode() {
  const debugState = getDebugState();
  return debugState.enabled;
}
async function getDebugToken() {
  const state = getDebugState();
  if (state.enabled && state.token) {
    return state.token.promise;
  } else {
    throw Error(`
            Can't get debug token in production mode.
        `);
  }
}
function initializeDebugMode(app) {
  const globals = getGlobal();
  const debugState = getDebugState();
  debugState.initialized = true;
  if (typeof globals.FIREBASE_APPCHECK_DEBUG_TOKEN !== "string" && globals.FIREBASE_APPCHECK_DEBUG_TOKEN !== true) {
    return;
  }
  debugState.enabled = true;
  const deferredToken = new Deferred;
  debugState.token = deferredToken;
  if (typeof globals.FIREBASE_APPCHECK_DEBUG_TOKEN === "string") {
    deferredToken.resolve(globals.FIREBASE_APPCHECK_DEBUG_TOKEN);
  } else {
    deferredToken.resolve(readOrCreateDebugTokenFromStorage(app));
  }
}
var defaultTokenErrorData = { error: "UNKNOWN_ERROR" };
function formatDummyToken(tokenErrorData) {
  return base64.encodeString(JSON.stringify(tokenErrorData), false);
}
function updateToken(app, token, { fromExchange }) {
  const state = getStateReference(app);
  if (state.deleted) {
    return;
  }
  state.token = token;
  state.wasLastFailureWhenHiddenOrOffline = false;
  if (fromExchange) {
    state.allowRequestsAfter = undefined;
  }
  notifyTokenListeners(app, { token: token.token });
  state.tokenRefresher?.reschedule();
}
function getThrottleInfo(error) {
  if (error instanceof FirebaseError && (error.code === `appCheck/${"throttled"}` || error.code === `appCheck/${"initial-throttle"}`)) {
    const allowRequestsAfter = error.customData?.allowRequestsAfter;
    return {
      httpStatus: Number(error.customData?.httpStatus),
      allowRequestsAfter: typeof allowRequestsAfter === "number" ? allowRequestsAfter : undefined
    };
  }
  return;
}
function isLockoutError(error) {
  const throttle = getThrottleInfo(error);
  return throttle !== undefined && (throttle.httpStatus === 403 || throttle.httpStatus === 404);
}
function notifyFailure(app, error) {
  const { token } = getStateReference(app);
  notifyTokenListeners(app, token && isValid(token) ? { token: token.token, internalError: error } : makeDummyTokenResult(error));
}
function appDeletedError() {
  return ERROR_FACTORY2.create("app-deleted");
}
function startExchange(appCheck, exchange) {
  const { app } = appCheck;
  const state = getStateReference(app);
  const startedWhileHiddenOrOffline = isHiddenOrOffline();
  const result = new Deferred;
  const controller = new AbortController;
  const clearInFlight = () => {
    clearTimeout(timer);
    if (state.inFlightExchange === inFlight) {
      state.inFlightExchange = undefined;
    }
  };
  const timer = setTimeout(() => {
    clearInFlight();
    result.reject(exchangeTimeoutError());
    controller.abort();
  }, EXCHANGE_TOKEN_TIMEOUT);
  const cancel = () => {
    clearInFlight();
    result.reject(appDeletedError());
    controller.abort();
  };
  const inFlight = {
    promise: result.promise.catch((error) => {
      clearInFlight();
      if (!state.deleted) {
        const throttle = getThrottleInfo(error);
        if (throttle?.allowRequestsAfter !== undefined) {
          state.allowRequestsAfter = throttle.allowRequestsAfter;
        }
        const isLockout = isLockoutError(error);
        notifyFailure(app, error);
        if (!state.deleted) {
          if ((inFlight.onlineDuringExchange || startedWhileHiddenOrOffline && !isHiddenOrOffline()) && !isLockout && !isOffline() && state.tokenRefresher?.isRunning()) {
            state.wasLastFailureWhenHiddenOrOffline = false;
            state.tokenRefresher.start();
          } else if (throttle?.allowRequestsAfter !== undefined) {
            state.tokenRefresher?.syncTimer(throttle.allowRequestsAfter + 1);
          }
        }
      }
      throw error;
    }).finally(clearInFlight),
    cancel
  };
  state.inFlightExchange = inFlight;
  (async () => {
    try {
      const fresh = await exchange(controller.signal);
      if (controller.signal.aborted || state.deleted) {
        return;
      }
      clearInFlight();
      const writePromise = writeTokenToStorage(app, fresh);
      updateToken(app, fresh, { fromExchange: true });
      if (state.deleted) {
        result.reject(appDeletedError());
        return;
      }
      const cancels = state.pendingWriteCancels ?? (state.pendingWriteCancels = new Set);
      cancels.add(cancel);
      try {
        await writePromise;
      } finally {
        cancels.delete(cancel);
      }
      if (controller.signal.aborted || state.deleted) {
        result.reject(appDeletedError());
        return;
      }
      result.resolve(fresh);
    } catch (e) {
      result.reject(e);
    }
  })();
  return inFlight.promise;
}
async function getToken$2(appCheck, forceRefresh = false, shouldLogErrors = false) {
  const app = appCheck.app;
  ensureActivated(app);
  const state = getStateReference(app);
  if (state.deleted) {
    return makeDummyTokenResult(appDeletedError());
  }
  if (state.tokenRefresher) {
    syncTokenRefresher(appCheck);
  }
  let token = state.token;
  let error = undefined;
  if (token && !isValid(token)) {
    state.token = undefined;
    token = undefined;
  }
  if (!token && !forceRefresh) {
    if (state.cachedTokenPromise) {
      await state.cachedTokenPromise;
      token = state.token && isValid(state.token) ? state.token : undefined;
    } else if (!state.inFlightExchange) {
      const stored = await readTokenFromStorage(app);
      if (state.deleted) {
        return makeDummyTokenResult(appDeletedError());
      }
      if (state.token && isValid(state.token)) {
        token = state.token;
      } else if (stored && isValid(stored)) {
        updateToken(app, stored, { fromExchange: false });
        token = stored;
      }
    }
  }
  if (state.deleted) {
    return makeDummyTokenResult(appDeletedError());
  }
  if (!forceRefresh && token && isValid(token)) {
    return {
      token: token.token
    };
  }
  try {
    let exchangePromise = state.inFlightExchange?.promise;
    if (!exchangePromise) {
      if (isDebugMode()) {
        const debugToken = await getDebugToken();
        if (state.deleted) {
          return makeDummyTokenResult(appDeletedError());
        }
        exchangePromise = state.inFlightExchange?.promise ?? startExchange(appCheck, (signal) => exchangeToken(getExchangeDebugTokenRequest(app, debugToken), appCheck.heartbeatServiceProvider, signal));
      } else {
        exchangePromise = startExchange(appCheck, (signal) => state.provider.getToken(false, signal));
      }
    }
    token = await exchangePromise;
  } catch (e) {
    if (e.code === `appCheck/${"throttled"}` || e.code === `appCheck/${"initial-throttle"}`) {
      logger2.warn(e.message);
    } else if (shouldLogErrors && !state.deleted) {
      logger2.error(e);
    }
    error = e;
  }
  if (state.deleted) {
    return makeDummyTokenResult(appDeletedError());
  }
  if (!error && token) {
    return { token: token.token };
  }
  const fallback = state.token && isValid(state.token) ? state.token : token;
  if (fallback && isValid(fallback)) {
    return { token: fallback.token, internalError: error };
  }
  return makeDummyTokenResult(error);
}
async function getLimitedUseToken$1(appCheck) {
  const app = appCheck.app;
  ensureActivated(app);
  const { provider, deleted } = getStateReference(app);
  if (deleted) {
    throw appDeletedError();
  }
  if (isDebugMode()) {
    const debugToken = await getDebugToken();
    const request = getExchangeDebugTokenRequest(app, debugToken);
    request.body["limited_use"] = true;
    const { token } = await exchangeToken(request, appCheck.heartbeatServiceProvider);
    return { token };
  } else {
    const { token } = await provider.getToken(true);
    return { token };
  }
}
function addTokenListener(appCheck, type, listener, onError) {
  const { app } = appCheck;
  const state = getStateReference(app);
  if (state.deleted) {
    return;
  }
  const tokenObserver = {
    next: listener,
    error: onError,
    type
  };
  state.tokenObservers = [...state.tokenObservers, tokenObserver];
  if (state.token && isValid(state.token)) {
    const validToken = state.token;
    Promise.resolve().then(() => {
      if (state.deleted || !state.tokenObservers.includes(tokenObserver)) {
        return;
      }
      listener({ token: validToken.token });
      syncTokenRefresher(appCheck);
    }).catch(() => {});
  }
  Promise.resolve(state.cachedTokenPromise).then(() => syncTokenRefresher(appCheck));
}
function removeTokenListener(app, listener) {
  const state = getStateReference(app);
  const newObservers = state.tokenObservers.filter((tokenObserver) => tokenObserver.next !== listener);
  if (newObservers.length === 0 && state.tokenRefresher?.isRunning()) {
    state.tokenRefresher.stop();
  }
  state.tokenObservers = newObservers;
}
function registerEventListeners(appCheck) {
  const state = getStateReference(appCheck.app);
  if (state.deleted || state.eventListenersCleanup) {
    return;
  }
  state.eventListenersCleanup = subscribeVisibilityAndNetworkChanges((event) => {
    const currentState = getStateReference(appCheck.app);
    const trigger = event?.type === "online" ? "online" : event?.type === "visibilitychange" && !isTabHidden() ? "visible" : undefined;
    if (trigger === "online" && currentState.inFlightExchange) {
      currentState.inFlightExchange.onlineDuringExchange = true;
    }
    if (currentState.tokenRefresher) {
      syncTokenRefresher(appCheck, { trigger });
    }
  });
}
function syncTokenRefresher(appCheck, { trigger } = {}) {
  const { app } = appCheck;
  const state = getStateReference(app);
  if (state.deleted) {
    return;
  }
  const shouldBeActive = !!state.isTokenAutoRefreshEnabled && state.tokenObservers.length > 0;
  if (!shouldBeActive) {
    if (state.tokenRefresher?.isRunning()) {
      state.tokenRefresher.stop();
    }
    return;
  }
  if (!state.tokenRefresher) {
    state.tokenRefresher = createTokenRefresher(appCheck);
  }
  if (isOffline()) {
    if (state.tokenRefresher.isRunning()) {
      state.tokenRefresher.stop();
    }
    return;
  }
  if (!state.tokenRefresher.isRunning()) {
    state.wasLastFailureWhenHiddenOrOffline = false;
    state.tokenRefresher.start();
  } else if (trigger && !state.inFlightExchange) {
    if (trigger === "online" || state.wasLastFailureWhenHiddenOrOffline) {
      state.wasLastFailureWhenHiddenOrOffline = false;
      state.tokenRefresher.start();
    } else {
      state.tokenRefresher.syncTimer();
    }
  }
}
function cleanUpForDelete(app) {
  const state = getStateReference(app);
  state.deleted = true;
  state.token = undefined;
  state.cachedTokenPromise = undefined;
  state.eventListenersCleanup?.();
  state.eventListenersCleanup = undefined;
  if (state.tokenRefresher?.isRunning()) {
    state.tokenRefresher.stop();
  }
  state.tokenRefresher = undefined;
  state.inFlightExchange?.cancel();
  if (state.pendingWriteCancels) {
    for (const cancel of [...state.pendingWriteCancels]) {
      cancel();
    }
    state.pendingWriteCancels.clear();
  }
}
function getNextRefreshTimeMillis(token) {
  const nextRefreshTimeMillis = token.issuedAtTimeMillis + (token.expireTimeMillis - token.issuedAtTimeMillis) * 0.5 + 5 * 60 * 1000;
  const latestAllowableRefresh = token.expireTimeMillis - 5 * 60 * 1000;
  return Math.min(nextRefreshTimeMillis, latestAllowableRefresh);
}
function createTokenRefresher(appCheck) {
  const { app } = appCheck;
  return new Refresher(async (isCurrent) => {
    const state = getStateReference(app);
    const shouldStop = () => {
      if (state.deleted || !isCurrent()) {
        return true;
      }
      if (isOffline()) {
        state.tokenRefresher?.stop();
        return true;
      }
      return !!(state.token && isValid(state.token) && getNextRefreshTimeMillis(state.token) > Date.now());
    };
    if (shouldStop()) {
      return;
    }
    if (!state.inFlightExchange) {
      if (state.cachedTokenPromise) {
        await state.cachedTokenPromise;
        if (shouldStop()) {
          return;
        }
      } else {
        const tokenBeforeRead = state.token;
        const stored = await readTokenFromStorage(app);
        if (shouldStop()) {
          return;
        }
        if (stored && isValid(stored)) {
          const storedIsNotDue = getNextRefreshTimeMillis(stored) > Date.now();
          if (!state.token || !isValid(state.token) || storedIsNotDue && state.token === tokenBeforeRead && stored.expireTimeMillis > state.token.expireTimeMillis) {
            updateToken(app, stored, { fromExchange: false });
            if (storedIsNotDue || shouldStop()) {
              return;
            }
          }
        }
      }
      if (state.allowRequestsAfter !== undefined && Date.now() <= state.allowRequestsAfter) {
        return;
      }
    }
    const result = await getToken$2(appCheck, true);
    if (state.deleted || !isCurrent()) {
      return;
    }
    const error = result.error ?? result.internalError;
    if (error) {
      throw error;
    }
  }, (error) => {
    const state = getStateReference(app);
    if (isOffline()) {
      state.wasLastFailureWhenHiddenOrOffline = false;
      return false;
    }
    state.wasLastFailureWhenHiddenOrOffline = isLockoutError(error) ? false : isTabHidden();
    return true;
  }, (nextErrorWait) => {
    const state = getStateReference(app);
    const throttleWait = state.allowRequestsAfter !== undefined ? Math.max(0, state.allowRequestsAfter + 1 - Date.now()) : 0;
    if (nextErrorWait !== undefined) {
      return Math.max(nextErrorWait, throttleWait);
    }
    const normalRefreshWait = state.token ? Math.max(0, getNextRefreshTimeMillis(state.token) - Date.now()) : 0;
    return Math.max(throttleWait, normalRefreshWait);
  }, TOKEN_REFRESH_TIME.RETRIAL_MIN_WAIT, TOKEN_REFRESH_TIME.RETRIAL_MAX_WAIT);
}
function notifyTokenListeners(app, token) {
  const observers = getStateReference(app).tokenObservers;
  for (const observer of observers) {
    try {
      if (observer.type === "EXTERNAL" && token.error != null) {
        observer.error(token.error);
      } else if (observer.type === "INTERNAL" && (token.error != null || token.internalError != null)) {
        continue;
      } else {
        observer.next(token);
      }
    } catch (e) {}
  }
}
function isValid(token) {
  return token.expireTimeMillis - Date.now() > 0;
}
function makeDummyTokenResult(error) {
  return {
    token: formatDummyToken(defaultTokenErrorData),
    error
  };
}

class AppCheckService {
  constructor(app, heartbeatServiceProvider) {
    this.app = app;
    this.heartbeatServiceProvider = heartbeatServiceProvider;
  }
  _delete() {
    const { tokenObservers } = getStateReference(this.app);
    for (const tokenObserver of tokenObservers) {
      removeTokenListener(this.app, tokenObserver.next);
    }
    cleanUpForDelete(this.app);
    return Promise.resolve();
  }
}
function factory(app, heartbeatServiceProvider) {
  return new AppCheckService(app, heartbeatServiceProvider);
}
function internalFactory(appCheck) {
  return {
    getToken: (forceRefresh) => getToken$2(appCheck, forceRefresh),
    getLimitedUseToken: () => getLimitedUseToken$1(appCheck),
    addTokenListener: (listener) => addTokenListener(appCheck, "INTERNAL", listener),
    removeTokenListener: (listener) => removeTokenListener(appCheck.app, listener)
  };
}
var name3 = "@firebase/app-check";
var version3 = "0.14.0";
var RECAPTCHA_URL = "https://www.google.com/recaptcha/api.js";
var RECAPTCHA_ENTERPRISE_URL = "https://www.google.com/recaptcha/enterprise.js";
var RECAPTCHA_CLIENT_SCRIPT_ORIGIN = "https://www.gstatic.com/recaptcha/";
var INIT_FAIL_HANDLERS = new WeakMap;
function initializeV3(app, siteKey) {
  return initialize(app, siteKey, false);
}
function initialize(app, siteKey, isEnterprise, isRetry = false) {
  const initialized = new Deferred;
  initialized.promise.catch(() => {});
  const state = getStateReference(app);
  state.reCAPTCHAState = {
    initialized,
    siteKey,
    isEnterprise,
    successCount: 0,
    errorCount: 0,
    initFailed: false
  };
  let apiScript;
  let clientScript;
  let onClientScriptError;
  const cleanup = () => {
    INIT_FAIL_HANDLERS.delete(initialized);
    if (clientScript && onClientScriptError) {
      clientScript.removeEventListener("error", onClientScriptError);
      onClientScriptError = undefined;
    }
  };
  const fail = (removeApiScript) => {
    cleanup();
    if (getStateReference(app).reCAPTCHAState?.initialized === initialized) {
      if (removeApiScript) {
        apiScript?.remove();
      }
      clientScript?.remove();
    }
    apiScript = undefined;
    clientScript = undefined;
    failInitialization(app, initialized);
  };
  INIT_FAIL_HANDLERS.set(initialized, () => fail(true));
  const divId = makeDiv(app);
  const grecaptcha = getRecaptcha(isEnterprise);
  const canUseExisting = isRetry ? isRecaptchaClientLoaded(grecaptcha) : Boolean(grecaptcha);
  if (!canUseExisting) {
    const scriptUrl = isEnterprise ? RECAPTCHA_ENTERPRISE_URL + "?render=explicit" : RECAPTCHA_URL;
    const scriptsBefore = new Set(Array.from(document.scripts));
    apiScript = loadReCAPTCHAScript(scriptUrl, () => {
      if (getStateReference(app).reCAPTCHAState?.initialized !== initialized || getStateReference(app).reCAPTCHAState?.initFailed) {
        cleanup();
        return;
      }
      const loadedGrecaptcha = getRecaptcha(isEnterprise);
      if (!loadedGrecaptcha) {
        fail(true);
        return;
      }
      if (!isRecaptchaClientLoaded(loadedGrecaptcha)) {
        clientScript = Array.from(document.scripts).find((script) => !scriptsBefore.has(script) && script !== apiScript && script.src.startsWith(RECAPTCHA_CLIENT_SCRIPT_ORIGIN));
        if (clientScript) {
          onClientScriptError = () => {
            fail(true);
          };
          clientScript.addEventListener("error", onClientScriptError, {
            once: true
          });
        }
      }
      queueWidgetRender(app, siteKey, isEnterprise, loadedGrecaptcha, divId, initialized, cleanup, () => fail(true));
    }, () => {
      fail(false);
    });
  } else {
    queueWidgetRender(app, siteKey, isEnterprise, grecaptcha, divId, initialized, cleanup, () => fail(true));
  }
  return initialized.promise;
}
function failInitialization(app, initialized) {
  const reCAPTCHAState = getStateReference(app).reCAPTCHAState;
  if (reCAPTCHAState?.initialized === initialized) {
    reCAPTCHAState.initFailed = true;
  }
  initialized.reject(ERROR_FACTORY2.create("recaptcha-error"));
}
function queueWidgetRender(app, siteKey, isEnterprise, grecaptcha, container, initialized, onSettled, onFail) {
  grecaptcha.ready(() => {
    const currentState = getStateReference(app).reCAPTCHAState;
    if (currentState?.initialized !== initialized || currentState.initFailed) {
      return;
    }
    const activeGrecaptcha = isRecaptchaClientLoaded(grecaptcha) ? grecaptcha : getRecaptcha(isEnterprise) ?? grecaptcha;
    if (!isRecaptchaClientLoaded(activeGrecaptcha)) {
      onFail();
      return;
    }
    try {
      renderInvisibleWidget(app, siteKey, activeGrecaptcha, container);
      onSettled();
      initialized.resolve(activeGrecaptcha);
    } catch (e) {
      logger2.warn(`Failed to render reCAPTCHA widget: ${e?.message || e}`);
      onFail();
    }
  });
}
function awaitWithSignal(promise, signal, onAbortCallback) {
  if (!signal) {
    return promise;
  }
  if (signal.aborted) {
    promise.catch(() => {});
    return Promise.reject(exchangeTimeoutError());
  }
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      reject(exchangeTimeoutError());
      onAbortCallback?.();
    };
    signal.addEventListener("abort", onAbort, { once: true });
    promise.then((value) => {
      signal.removeEventListener("abort", onAbort);
      resolve(value);
    }, (err) => {
      signal.removeEventListener("abort", onAbort);
      reject(err);
    });
  });
}
function makeDiv(app) {
  const divId = `fire_app_check_${app.name}`;
  if (!document.getElementById(divId)) {
    const invisibleDiv = document.createElement("div");
    invisibleDiv.id = divId;
    invisibleDiv.style.display = "none";
    (document.body || document.documentElement).appendChild(invisibleDiv);
  }
  return divId;
}
async function getToken$1(app, signal) {
  ensureActivated(app);
  throwIfGivenUp(signal);
  let reCAPTCHAState = getStateReference(app).reCAPTCHAState;
  if (reCAPTCHAState.initFailed && reCAPTCHAState.siteKey) {
    initialize(app, reCAPTCHAState.siteKey, !!reCAPTCHAState.isEnterprise, true).catch(() => {});
    reCAPTCHAState = getStateReference(app).reCAPTCHAState;
  }
  const initialized = reCAPTCHAState.initialized;
  const recaptcha = await awaitWithSignal(initialized.promise, signal, () => {
    INIT_FAIL_HANDLERS.get(initialized)?.();
  });
  throwIfGivenUp(signal);
  const stateBefore = getStateReference(app).reCAPTCHAState;
  const successCountBefore = stateBefore.successCount ?? 0;
  const errorCountBefore = stateBefore.errorCount ?? 0;
  const token = await awaitWithSignal(new Promise((resolve, reject) => {
    const reCAPTCHAState = getStateReference(app).reCAPTCHAState;
    recaptcha.ready(() => {
      if (signal?.aborted) {
        reject(exchangeTimeoutError());
        return;
      }
      try {
        recaptcha.execute(reCAPTCHAState.widgetId, {
          action: "fire_app_check"
        }).then(resolve, (_e) => {
          reject(ERROR_FACTORY2.create("recaptcha-error"));
        });
      } catch (_e) {
        reject(ERROR_FACTORY2.create("recaptcha-error"));
      }
    });
  }), signal);
  throwIfGivenUp(signal);
  const stateAfter = getStateReference(app).reCAPTCHAState;
  if ((stateAfter?.successCount ?? 0) <= successCountBefore || (stateAfter?.errorCount ?? 0) !== errorCountBefore) {
    if (stateAfter && !stateAfter.hasWarnedOnRejectedToken) {
      stateAfter.hasWarnedOnRejectedToken = true;
      logger2.warn("reCAPTCHA did not report a successful attestation for this request; " + "skipping the App Check token exchange.");
    }
    throw ERROR_FACTORY2.create("recaptcha-error");
  }
  if (stateAfter) {
    stateAfter.hasWarnedOnRejectedToken = false;
  }
  return token;
}
function renderInvisibleWidget(app, siteKey, grecaptcha, container) {
  const widgetId = grecaptcha.render(container, {
    sitekey: siteKey,
    size: "invisible",
    callback: () => {
      const reCAPTCHAState = getStateReference(app).reCAPTCHAState;
      if (reCAPTCHAState) {
        reCAPTCHAState.successCount = (reCAPTCHAState.successCount ?? 0) + 1;
      }
    },
    "error-callback": () => {
      const reCAPTCHAState = getStateReference(app).reCAPTCHAState;
      if (reCAPTCHAState) {
        reCAPTCHAState.errorCount = (reCAPTCHAState.errorCount ?? 0) + 1;
      }
    }
  });
  const state = getStateReference(app);
  state.reCAPTCHAState = {
    ...state.reCAPTCHAState,
    widgetId
  };
}
function loadReCAPTCHAScript(url, onload, onerror) {
  const script = document.createElement("script");
  _setTrustedScriptSrc(script, url);
  script.onload = onload;
  script.onerror = () => {
    script.remove();
    onerror();
  };
  document.head.appendChild(script);
  return script;
}

class ReCaptchaV3Provider {
  constructor(_siteKey) {
    this._siteKey = _siteKey;
    this._throttleData = null;
  }
  async getToken(isLimitedUse = false, signal) {
    throwIfThrottled(this._throttleData);
    const attestedClaimsToken = await getToken$1(this._app, signal);
    throwIfGivenUp(signal);
    let result;
    try {
      const request = getExchangeRecaptchaV3TokenRequest(this._app, attestedClaimsToken);
      if (isLimitedUse) {
        request.body["limited_use"] = true;
      }
      result = await exchangeToken(request, this._heartbeatServiceProvider, signal);
    } catch (e) {
      if (!signal?.aborted && e.code?.includes("fetch-status-error")) {
        this._throttleData = setBackoff(Number(e.customData?.httpStatus), this._throttleData);
        throw ERROR_FACTORY2.create("initial-throttle", {
          time: getDurationString(this._throttleData.allowRequestsAfter - Date.now()),
          httpStatus: this._throttleData.httpStatus,
          allowRequestsAfter: this._throttleData.allowRequestsAfter
        });
      } else {
        throw e;
      }
    }
    if (!signal?.aborted) {
      this._throttleData = null;
    }
    return result;
  }
  initialize(app) {
    this._app = app;
    this._heartbeatServiceProvider = _getProvider(app, "heartbeat");
    initializeV3(app, this._siteKey).catch(() => {});
  }
  isEqual(otherProvider) {
    if (otherProvider instanceof ReCaptchaV3Provider) {
      return this._siteKey === otherProvider._siteKey;
    } else {
      return false;
    }
  }
}
function setBackoff(httpStatus, throttleData) {
  if (httpStatus === 404 || httpStatus === 403) {
    return {
      backoffCount: 1,
      allowRequestsAfter: Date.now() + ONE_DAY,
      httpStatus
    };
  } else {
    const backoffCount = throttleData ? throttleData.backoffCount : 0;
    const backoffMillis = calculateBackoffMillis(backoffCount, 1000, 2);
    return {
      backoffCount: backoffCount + 1,
      allowRequestsAfter: Date.now() + backoffMillis,
      httpStatus
    };
  }
}
function throwIfThrottled(throttleData) {
  if (throttleData) {
    if (Date.now() - throttleData.allowRequestsAfter <= 0) {
      throw ERROR_FACTORY2.create("throttled", {
        time: getDurationString(throttleData.allowRequestsAfter - Date.now()),
        httpStatus: throttleData.httpStatus,
        allowRequestsAfter: throttleData.allowRequestsAfter
      });
    }
  }
}
function initializeAppCheck(app = getApp(), options) {
  app = getModularInstance(app);
  const provider = _getProvider(app, "app-check");
  if (!getDebugState().initialized) {
    initializeDebugMode(app);
  }
  if (isDebugMode()) {
    getDebugToken().then((token) => {
      console.log(`Firebase App Check debug token: ${token}`);
    });
  }
  if (provider.isInitialized()) {
    const existingInstance = provider.getImmediate();
    const initialOptions = provider.getOptions();
    if (initialOptions && !!initialOptions.isTokenAutoRefreshEnabled === !!options.isTokenAutoRefreshEnabled && initialOptions.provider?.isEqual(options.provider)) {
      return existingInstance;
    } else {
      throw ERROR_FACTORY2.create("already-initialized", {
        appName: app.name
      });
    }
  }
  _activate(app, options.provider, options.isTokenAutoRefreshEnabled);
  const appCheck = provider.initialize({ options });
  registerEventListeners(appCheck);
  if (getStateReference(app).isTokenAutoRefreshEnabled) {
    addTokenListener(appCheck, "INTERNAL", () => {});
  }
  return appCheck;
}
function _activate(app, provider, isTokenAutoRefreshEnabled = false) {
  const state = setInitialState(app, { ...DEFAULT_STATE });
  state.activated = true;
  state.provider = provider;
  const p = readTokenFromStorage(app).then((cachedToken) => {
    if (!state.deleted && !state.token && cachedToken && isValid(cachedToken)) {
      updateToken(app, cachedToken, { fromExchange: false });
    }
    return cachedToken;
  }).finally(() => {
    if (state.cachedTokenPromise === p) {
      state.cachedTokenPromise = undefined;
    }
  });
  state.cachedTokenPromise = p;
  state.isTokenAutoRefreshEnabled = isTokenAutoRefreshEnabled && app.automaticDataCollectionEnabled;
  if (!app.automaticDataCollectionEnabled && isTokenAutoRefreshEnabled) {
    logger2.warn("`isTokenAutoRefreshEnabled` is true but " + "`automaticDataCollectionEnabled` was set to false during" + " `initializeApp()`. This blocks automatic token refresh.");
  }
  state.provider.initialize(app);
}
var APP_CHECK_NAME = "app-check";
var APP_CHECK_NAME_INTERNAL = "app-check-internal";
function registerAppCheck() {
  _registerComponent(new Component(APP_CHECK_NAME, (container) => {
    const app = container.getProvider("app").getImmediate();
    const heartbeatServiceProvider = container.getProvider("heartbeat");
    return factory(app, heartbeatServiceProvider);
  }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((container, _identifier, _appcheckService) => {
    container.getProvider(APP_CHECK_NAME_INTERNAL).initialize();
  }));
  _registerComponent(new Component(APP_CHECK_NAME_INTERNAL, (container) => {
    const appCheck = container.getProvider("app-check").getImmediate();
    return internalFactory(appCheck);
  }, "PUBLIC").setInstantiationMode("EXPLICIT"));
  registerVersion(name3, version3);
}
registerAppCheck();
// node_modules/@firebase/auth/dist/esm/index-C5ZymWcx.js
function _prodErrorMap() {
  return {
    ["dependent-sdk-initialized-before-auth"]: "Another Firebase SDK was initialized and is trying to use Auth before Auth is " + "initialized. Please be sure to call `initializeAuth` or `getAuth` before " + "starting any other Firebase SDK."
  };
}
var prodErrorMap = _prodErrorMap;
var _DEFAULT_AUTH_ERROR_FACTORY = new ErrorFactory("auth", "Firebase", _prodErrorMap());
var logClient = new Logger("@firebase/auth");
function _logWarn(msg, ...args) {
  if (logClient.logLevel <= LogLevel.WARN) {
    logClient.warn(`Auth (${SDK_VERSION}): ${msg}`, ...args);
  }
}
function _logError(msg, ...args) {
  if (logClient.logLevel <= LogLevel.ERROR) {
    logClient.error(`Auth (${SDK_VERSION}): ${msg}`, ...args);
  }
}
function _fail(authOrCode, ...rest) {
  throw createErrorInternal(authOrCode, ...rest);
}
function _createError(authOrCode, ...rest) {
  return createErrorInternal(authOrCode, ...rest);
}
function _errorWithCustomMessage(auth, code, message) {
  const errorMap = {
    ...prodErrorMap(),
    [code]: message
  };
  const factory = new ErrorFactory("auth", "Firebase", errorMap);
  return factory.create(code, {
    appName: auth.name
  });
}
function _serverAppCurrentUserOperationNotSupportedError(auth) {
  return _errorWithCustomMessage(auth, "operation-not-supported-in-this-environment", "Operations that alter the current user are not supported in conjunction with FirebaseServerApp");
}
function _assertInstanceOf(auth, object, instance) {
  const constructorInstance = instance;
  if (!(object instanceof constructorInstance)) {
    if (constructorInstance.name !== object.constructor.name) {
      _fail(auth, "argument-error");
    }
    throw _errorWithCustomMessage(auth, "argument-error", `Type of ${object.constructor.name} does not match expected instance.` + `Did you pass a reference from a different Auth SDK?`);
  }
}
function createErrorInternal(authOrCode, ...rest) {
  if (typeof authOrCode !== "string") {
    const code = rest[0];
    const fullParams = [...rest.slice(1)];
    if (fullParams[0]) {
      fullParams[0].appName = authOrCode.name;
    }
    return authOrCode._errorFactory.create(code, ...fullParams);
  }
  return _DEFAULT_AUTH_ERROR_FACTORY.create(authOrCode, ...rest);
}
function _assert(assertion, authOrCode, ...rest) {
  if (!assertion) {
    throw createErrorInternal(authOrCode, ...rest);
  }
}
function debugFail(failure) {
  const message = `INTERNAL ASSERTION FAILED: ` + failure;
  _logError(message);
  throw new Error(message);
}
function debugAssert(assertion, message) {
  if (!assertion) {
    debugFail(message);
  }
}
function _getCurrentUrl() {
  return typeof self !== "undefined" && self.location?.href || "";
}
function _isHttpOrHttps() {
  return _getCurrentScheme() === "http:" || _getCurrentScheme() === "https:";
}
function _getCurrentScheme() {
  return typeof self !== "undefined" && self.location?.protocol || null;
}
function _isOnline() {
  if (typeof navigator !== "undefined" && navigator && "onLine" in navigator && typeof navigator.onLine === "boolean" && (_isHttpOrHttps() || isBrowserExtension() || ("connection" in navigator))) {
    return navigator.onLine;
  }
  return true;
}
function _getUserLanguage() {
  if (typeof navigator === "undefined") {
    return null;
  }
  const navigatorLanguage = navigator;
  return navigatorLanguage.languages && navigatorLanguage.languages[0] || navigatorLanguage.language || null;
}

class Delay {
  constructor(shortDelay, longDelay) {
    this.shortDelay = shortDelay;
    this.longDelay = longDelay;
    debugAssert(longDelay > shortDelay, "Short delay should be less than long delay!");
    this.isMobile = isMobileCordova() || isReactNative();
  }
  get() {
    if (!_isOnline()) {
      return Math.min(5000, this.shortDelay);
    }
    return this.isMobile ? this.longDelay : this.shortDelay;
  }
}
function _emulatorUrl(config, path) {
  debugAssert(config.emulator, "Emulator should always be set here");
  const { url } = config.emulator;
  if (!path) {
    return url;
  }
  return `${url}${path.startsWith("/") ? path.slice(1) : path}`;
}

class FetchProvider {
  static initialize(fetchImpl, headersImpl, responseImpl) {
    this.fetchImpl = fetchImpl;
    if (headersImpl) {
      this.headersImpl = headersImpl;
    }
    if (responseImpl) {
      this.responseImpl = responseImpl;
    }
  }
  static fetch() {
    if (this.fetchImpl) {
      return this.fetchImpl;
    }
    if (typeof self !== "undefined" && "fetch" in self) {
      return self.fetch;
    }
    if (typeof globalThis !== "undefined" && globalThis.fetch) {
      return globalThis.fetch;
    }
    if (typeof fetch !== "undefined") {
      return fetch;
    }
    debugFail("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static headers() {
    if (this.headersImpl) {
      return this.headersImpl;
    }
    if (typeof self !== "undefined" && "Headers" in self) {
      return self.Headers;
    }
    if (typeof globalThis !== "undefined" && globalThis.Headers) {
      return globalThis.Headers;
    }
    if (typeof Headers !== "undefined") {
      return Headers;
    }
    debugFail("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
  static response() {
    if (this.responseImpl) {
      return this.responseImpl;
    }
    if (typeof self !== "undefined" && "Response" in self) {
      return self.Response;
    }
    if (typeof globalThis !== "undefined" && globalThis.Response) {
      return globalThis.Response;
    }
    if (typeof Response !== "undefined") {
      return Response;
    }
    debugFail("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill");
  }
}
var SERVER_ERROR_MAP = {
  ["CREDENTIAL_MISMATCH"]: "custom-token-mismatch",
  ["MISSING_CUSTOM_TOKEN"]: "internal-error",
  ["INVALID_IDENTIFIER"]: "invalid-email",
  ["MISSING_CONTINUE_URI"]: "internal-error",
  ["INVALID_PASSWORD"]: "wrong-password",
  ["MISSING_PASSWORD"]: "missing-password",
  ["INVALID_LOGIN_CREDENTIALS"]: "invalid-credential",
  ["EMAIL_EXISTS"]: "email-already-in-use",
  ["PASSWORD_LOGIN_DISABLED"]: "operation-not-allowed",
  ["INVALID_IDP_RESPONSE"]: "invalid-credential",
  ["INVALID_PENDING_TOKEN"]: "invalid-credential",
  ["FEDERATED_USER_ID_ALREADY_LINKED"]: "credential-already-in-use",
  ["MISSING_REQ_TYPE"]: "internal-error",
  ["EMAIL_NOT_FOUND"]: "user-not-found",
  ["RESET_PASSWORD_EXCEED_LIMIT"]: "too-many-requests",
  ["EXPIRED_OOB_CODE"]: "expired-action-code",
  ["INVALID_OOB_CODE"]: "invalid-action-code",
  ["MISSING_OOB_CODE"]: "internal-error",
  ["CREDENTIAL_TOO_OLD_LOGIN_AGAIN"]: "requires-recent-login",
  ["INVALID_ID_TOKEN"]: "invalid-user-token",
  ["TOKEN_EXPIRED"]: "user-token-expired",
  ["USER_NOT_FOUND"]: "user-token-expired",
  ["TOO_MANY_ATTEMPTS_TRY_LATER"]: "too-many-requests",
  ["PASSWORD_DOES_NOT_MEET_REQUIREMENTS"]: "password-does-not-meet-requirements",
  ["INVALID_CODE"]: "invalid-verification-code",
  ["INVALID_SESSION_INFO"]: "invalid-verification-id",
  ["INVALID_TEMPORARY_PROOF"]: "invalid-credential",
  ["MISSING_SESSION_INFO"]: "missing-verification-id",
  ["SESSION_EXPIRED"]: "code-expired",
  ["MISSING_ANDROID_PACKAGE_NAME"]: "missing-android-pkg-name",
  ["UNAUTHORIZED_DOMAIN"]: "unauthorized-continue-uri",
  ["INVALID_OAUTH_CLIENT_ID"]: "invalid-oauth-client-id",
  ["ADMIN_ONLY_OPERATION"]: "admin-restricted-operation",
  ["INVALID_MFA_PENDING_CREDENTIAL"]: "invalid-multi-factor-session",
  ["MFA_ENROLLMENT_NOT_FOUND"]: "multi-factor-info-not-found",
  ["MISSING_MFA_ENROLLMENT_ID"]: "missing-multi-factor-info",
  ["MISSING_MFA_PENDING_CREDENTIAL"]: "missing-multi-factor-session",
  ["SECOND_FACTOR_EXISTS"]: "second-factor-already-in-use",
  ["SECOND_FACTOR_LIMIT_EXCEEDED"]: "maximum-second-factor-count-exceeded",
  ["BLOCKING_FUNCTION_ERROR_RESPONSE"]: "internal-error",
  ["RECAPTCHA_NOT_ENABLED"]: "recaptcha-not-enabled",
  ["MISSING_RECAPTCHA_TOKEN"]: "missing-recaptcha-token",
  ["INVALID_RECAPTCHA_TOKEN"]: "invalid-recaptcha-token",
  ["INVALID_RECAPTCHA_ACTION"]: "invalid-recaptcha-action",
  ["MISSING_CLIENT_TYPE"]: "missing-client-type",
  ["MISSING_RECAPTCHA_VERSION"]: "missing-recaptcha-version",
  ["INVALID_RECAPTCHA_VERSION"]: "invalid-recaptcha-version",
  ["INVALID_REQ_TYPE"]: "invalid-req-type"
};
var CookieAuthProxiedEndpoints = [
  "/v1/accounts:signInWithCustomToken",
  "/v1/accounts:signInWithEmailLink",
  "/v1/accounts:signInWithIdp",
  "/v1/accounts:signInWithPassword",
  "/v1/accounts:signInWithPhoneNumber",
  "/v1/token"
];
var DEFAULT_API_TIMEOUT_MS = new Delay(30000, 60000);
var errorHttpStatusMap = new WeakMap;
function _getHttpStatus(error) {
  return error instanceof FirebaseError ? errorHttpStatusMap.get(error) : undefined;
}
function _addTidIfNecessary(auth, request) {
  if (auth.tenantId && !request.tenantId) {
    return {
      ...request,
      tenantId: auth.tenantId
    };
  }
  return request;
}
async function _performApiRequest(auth, method, path, request, customErrorMap = {}) {
  return _performFetchWithErrorHandling(auth, customErrorMap, async () => {
    let body = {};
    let params = {};
    if (request) {
      if (method === "GET") {
        params = request;
      } else {
        body = {
          body: JSON.stringify(request)
        };
      }
    }
    const query = querystring({
      ...params,
      key: auth.config.apiKey
    }).slice(1);
    const headers = await auth._getAdditionalHeaders();
    headers["Content-Type"] = "application/json";
    if (auth.languageCode) {
      headers["X-Firebase-Locale"] = auth.languageCode;
    }
    const fetchArgs = {
      method,
      headers,
      ...body
    };
    if (!isCloudflareWorker()) {
      fetchArgs.referrerPolicy = "strict-origin-when-cross-origin";
    }
    if (auth.emulatorConfig && isCloudWorkstation(auth.emulatorConfig.host)) {
      fetchArgs.credentials = "include";
    }
    return FetchProvider.fetch()(await _getFinalTarget(auth, auth.config.apiHost, path, query), fetchArgs);
  });
}
async function _performFetchWithErrorHandling(auth, customErrorMap, fetchFn) {
  auth._canInitEmulator = false;
  const errorMap = { ...SERVER_ERROR_MAP, ...customErrorMap };
  try {
    const networkTimeout = new NetworkTimeout(auth);
    const response = await Promise.race([
      fetchFn(),
      networkTimeout.promise
    ]);
    networkTimeout.clearNetworkTimeout();
    const json = await response.json();
    if ("needConfirmation" in json) {
      throw _makeTaggedError(auth, "account-exists-with-different-credential", json);
    }
    if (response.ok && !("errorMessage" in json)) {
      return json;
    } else {
      const errorMessage = response.ok ? json.errorMessage : json.error.message;
      const [serverErrorCode, serverErrorMessage] = errorMessage.split(" : ");
      let error;
      if (serverErrorCode === "FEDERATED_USER_ID_ALREADY_LINKED") {
        error = _makeTaggedError(auth, "credential-already-in-use", json);
      } else if (serverErrorCode === "EMAIL_EXISTS") {
        error = _makeTaggedError(auth, "email-already-in-use", json);
      } else if (serverErrorCode === "USER_DISABLED") {
        error = _makeTaggedError(auth, "user-disabled", json);
      } else {
        const authError = errorMap[serverErrorCode] || serverErrorCode.toLowerCase().replace(/[_\s]+/g, "-");
        error = serverErrorMessage ? _errorWithCustomMessage(auth, authError, serverErrorMessage) : _createError(auth, authError);
      }
      if (!response.ok) {
        errorHttpStatusMap.set(error, response.status);
      }
      throw error;
    }
  } catch (e) {
    if (e instanceof FirebaseError) {
      throw e;
    }
    _fail(auth, "network-request-failed", { message: String(e) });
  }
}
async function _performSignInRequest(auth, method, path, request, customErrorMap = {}) {
  const serverResponse = await _performApiRequest(auth, method, path, request, customErrorMap);
  if ("mfaPendingCredential" in serverResponse) {
    _fail(auth, "multi-factor-auth-required", {
      _serverResponse: serverResponse
    });
  }
  return serverResponse;
}
async function _getFinalTarget(auth, host, path, query) {
  const base = `${host}${path}?${query}`;
  const authInternal = auth;
  const finalTarget = authInternal.config.emulator ? _emulatorUrl(auth.config, base) : `${auth.config.apiScheme}://${base}`;
  if (CookieAuthProxiedEndpoints.includes(path)) {
    await authInternal._persistenceManagerAvailable;
    if (authInternal._getPersistenceType() === "COOKIE") {
      const cookiePersistence = authInternal._getPersistence();
      return cookiePersistence._getFinalTarget(finalTarget).toString();
    }
  }
  return finalTarget;
}
function _parseEnforcementState(enforcementStateStr) {
  switch (enforcementStateStr) {
    case "ENFORCE":
      return "ENFORCE";
    case "AUDIT":
      return "AUDIT";
    case "OFF":
      return "OFF";
    default:
      return "ENFORCEMENT_STATE_UNSPECIFIED";
  }
}

class NetworkTimeout {
  clearNetworkTimeout() {
    clearTimeout(this.timer);
  }
  constructor(auth) {
    this.auth = auth;
    this.timer = null;
    this.promise = new Promise((_, reject) => {
      this.timer = setTimeout(() => {
        return reject(_createError(this.auth, "network-request-failed"));
      }, DEFAULT_API_TIMEOUT_MS.get());
    });
  }
}
function _makeTaggedError(auth, code, response) {
  const errorParams = {
    appName: auth.name
  };
  if (response.email) {
    errorParams.email = response.email;
  }
  if (response.phoneNumber) {
    errorParams.phoneNumber = response.phoneNumber;
  }
  const error = _createError(auth, code, errorParams);
  error.customData._tokenResponse = response;
  return error;
}
function isEnterprise(grecaptcha) {
  return grecaptcha !== undefined && grecaptcha.enterprise !== undefined;
}

class RecaptchaConfig {
  constructor(response) {
    this.siteKey = "";
    this.recaptchaEnforcementState = [];
    if (response.recaptchaKey === undefined) {
      throw new Error("recaptchaKey undefined");
    }
    this.siteKey = response.recaptchaKey.split("/")[3];
    this.recaptchaEnforcementState = response.recaptchaEnforcementState;
  }
  getProviderEnforcementState(providerStr) {
    if (!this.recaptchaEnforcementState || this.recaptchaEnforcementState.length === 0) {
      return null;
    }
    for (const recaptchaEnforcementState of this.recaptchaEnforcementState) {
      if (recaptchaEnforcementState.provider && recaptchaEnforcementState.provider === providerStr) {
        return _parseEnforcementState(recaptchaEnforcementState.enforcementState);
      }
    }
    return null;
  }
  isProviderEnabled(providerStr) {
    return this.getProviderEnforcementState(providerStr) === "ENFORCE" || this.getProviderEnforcementState(providerStr) === "AUDIT";
  }
  isAnyProviderEnabled() {
    return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER") || this.isProviderEnabled("PHONE_PROVIDER");
  }
}
async function getRecaptchaConfig(auth, request) {
  return _performApiRequest(auth, "GET", "/v2/recaptchaConfig", _addTidIfNecessary(auth, request));
}
async function deleteAccount(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:delete", request);
}
async function getAccountInfo(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:lookup", request);
}
function utcTimestampToDateString(utcTimestamp) {
  if (!utcTimestamp) {
    return;
  }
  try {
    const date = new Date(Number(utcTimestamp));
    if (!isNaN(date.getTime())) {
      return date.toUTCString();
    }
  } catch (e) {}
  return;
}
async function getIdTokenResult(user, forceRefresh = false) {
  const userInternal = getModularInstance(user);
  const token = await userInternal.getIdToken(forceRefresh);
  const claims = _parseToken(token);
  _assert(claims && claims.exp && claims.auth_time && claims.iat, userInternal.auth, "internal-error");
  const firebase = typeof claims.firebase === "object" ? claims.firebase : undefined;
  const signInProvider = firebase?.["sign_in_provider"];
  return {
    claims,
    token,
    authTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.auth_time)),
    issuedAtTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.iat)),
    expirationTime: utcTimestampToDateString(secondsStringToMilliseconds(claims.exp)),
    signInProvider: signInProvider || null,
    signInSecondFactor: firebase?.["sign_in_second_factor"] || null
  };
}
function secondsStringToMilliseconds(seconds) {
  return Number(seconds) * 1000;
}
function _parseToken(token) {
  const [algorithm, payload, signature] = token.split(".");
  if (algorithm === undefined || payload === undefined || signature === undefined) {
    _logError("JWT malformed, contained fewer than 3 sections");
    return null;
  }
  try {
    const decoded = base64Decode(payload);
    if (!decoded) {
      _logError("Failed to decode base64 JWT payload");
      return null;
    }
    return JSON.parse(decoded);
  } catch (e) {
    _logError("Caught error parsing JWT payload as JSON", e?.toString());
    return null;
  }
}
function _tokenExpiresIn(token) {
  const parsedToken = _parseToken(token);
  _assert(parsedToken, "internal-error");
  _assert(typeof parsedToken.exp !== "undefined", "internal-error");
  _assert(typeof parsedToken.iat !== "undefined", "internal-error");
  return Number(parsedToken.exp) - Number(parsedToken.iat);
}
async function _logoutIfInvalidated(user, promise, bypassAuthState = false) {
  if (bypassAuthState) {
    return promise;
  }
  try {
    return await promise;
  } catch (e) {
    if (_isUserInvalidated(e)) {
      if (user.auth.currentUser === user) {
        await user.auth.signOut();
      }
    }
    throw e;
  }
}
function _isUserInvalidated(error) {
  if (error instanceof FirebaseError) {
    return error.code === `auth/${"user-disabled"}` || error.code === `auth/${"user-token-expired"}`;
  }
  return false;
}

class ProactiveRefresh {
  constructor(user) {
    this.user = user;
    this.isRunning = false;
    this.timerId = null;
    this.errorBackoff = 30000;
    this.runId = 0;
  }
  _start() {
    if (this.isRunning) {
      return;
    }
    this.isRunning = true;
    this.runId++;
    this.schedule(this.runId);
  }
  _stop() {
    if (!this.isRunning) {
      return;
    }
    this.isRunning = false;
    this.runId++;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
  getInterval(wasError) {
    if (wasError) {
      const interval = this.errorBackoff;
      this.errorBackoff = Math.min(this.errorBackoff * 2, 960000);
      return interval;
    } else {
      this.errorBackoff = 30000;
      const expTime = this.user.stsTokenManager.expirationTime ?? 0;
      const interval = expTime - Date.now() - 300000;
      return Math.max(0, interval);
    }
  }
  schedule(runId, wasError = false) {
    if (!this.isRunning || runId !== this.runId) {
      return;
    }
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    const interval = this.getInterval(wasError);
    this.timerId = setTimeout(async () => {
      this.timerId = null;
      await this.iteration(runId);
    }, interval);
  }
  isRetryableError(error) {
    if (_isUserInvalidated(error)) {
      return false;
    }
    const code = error?.code;
    if (code === `auth/${"network-request-failed"}` || code === `auth/${"too-many-requests"}` || code === `auth/${"quota-exceeded"}` || code === "auth/try-again-later") {
      return true;
    }
    const httpStatus = _getHttpStatus(error);
    return httpStatus !== undefined && (httpStatus === 429 || httpStatus >= 500 && httpStatus < 600);
  }
  async iteration(runId) {
    if (!this.isRunning || runId !== this.runId) {
      return;
    }
    try {
      await this.user.getIdToken(true);
    } catch (e) {
      if (!this.isRunning || runId !== this.runId) {
        return;
      }
      if (this.isRetryableError(e)) {
        this.schedule(runId, true);
      } else {
        this._stop();
      }
      return;
    }
    this.schedule(runId);
  }
}

class UserMetadata {
  constructor(createdAt, lastLoginAt) {
    this.createdAt = createdAt;
    this.lastLoginAt = lastLoginAt;
    this._initializeTime();
  }
  _initializeTime() {
    this.lastSignInTime = utcTimestampToDateString(this.lastLoginAt);
    this.creationTime = utcTimestampToDateString(this.createdAt);
  }
  _copy(metadata) {
    this.createdAt = metadata.createdAt;
    this.lastLoginAt = metadata.lastLoginAt;
    this._initializeTime();
  }
  toJSON() {
    return {
      createdAt: this.createdAt,
      lastLoginAt: this.lastLoginAt
    };
  }
}
async function _reloadWithoutSaving(user) {
  const auth = user.auth;
  const idToken = await user.getIdToken();
  const response = await _logoutIfInvalidated(user, getAccountInfo(auth, { idToken }));
  _assert(response?.users.length, auth, "internal-error");
  const coreAccount = response.users[0];
  user._notifyReloadListener(coreAccount);
  const newProviderData = coreAccount.providerUserInfo?.length ? extractProviderData(coreAccount.providerUserInfo) : [];
  const providerData = mergeProviderData(user.providerData, newProviderData);
  const oldIsAnonymous = user.isAnonymous;
  const newIsAnonymous = !(user.email && coreAccount.passwordHash) && !providerData?.length;
  const isAnonymous = !oldIsAnonymous ? false : newIsAnonymous;
  const updates = {
    uid: coreAccount.localId,
    displayName: coreAccount.displayName || null,
    photoURL: coreAccount.photoUrl || null,
    email: coreAccount.email || null,
    emailVerified: coreAccount.emailVerified || false,
    phoneNumber: coreAccount.phoneNumber || null,
    tenantId: coreAccount.tenantId || null,
    providerData,
    metadata: new UserMetadata(coreAccount.createdAt, coreAccount.lastLoginAt),
    isAnonymous
  };
  Object.assign(user, updates);
}
async function reload(user) {
  const userInternal = getModularInstance(user);
  await _reloadWithoutSaving(userInternal);
  await userInternal.auth._persistUserIfCurrent(userInternal);
  userInternal.auth._notifyListenersIfCurrent(userInternal);
}
function mergeProviderData(original, newData) {
  const deduped = original.filter((o) => !newData.some((n) => n.providerId === o.providerId));
  return [...deduped, ...newData];
}
function extractProviderData(providers) {
  return providers.map(({ providerId, ...provider }) => {
    return {
      providerId,
      uid: provider.rawId || "",
      displayName: provider.displayName || null,
      email: provider.email || null,
      phoneNumber: provider.phoneNumber || null,
      photoURL: provider.photoUrl || null
    };
  });
}
async function requestStsToken(auth, refreshToken) {
  const response = await _performFetchWithErrorHandling(auth, {}, async () => {
    const body = querystring({
      grant_type: "refresh_token",
      refresh_token: refreshToken
    }).slice(1);
    const { tokenApiHost, apiKey } = auth.config;
    const url = await _getFinalTarget(auth, tokenApiHost, "/v1/token", `key=${apiKey}`);
    const headers = await auth._getAdditionalHeaders();
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    const options = {
      method: "POST",
      headers,
      body
    };
    if (auth.emulatorConfig && isCloudWorkstation(auth.emulatorConfig.host)) {
      options.credentials = "include";
    }
    return FetchProvider.fetch()(url, options);
  });
  return {
    accessToken: response.access_token,
    expiresIn: response.expires_in,
    refreshToken: response.refresh_token
  };
}
async function revokeToken(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts:revokeToken", _addTidIfNecessary(auth, request));
}

class StsTokenManager {
  constructor() {
    this.refreshToken = null;
    this.accessToken = null;
    this.expirationTime = null;
  }
  get isExpired() {
    return !this.expirationTime || Date.now() > this.expirationTime - 300000;
  }
  updateFromServerResponse(response) {
    _assert(response.idToken, "internal-error");
    _assert(typeof response.idToken !== "undefined", "internal-error");
    _assert(typeof response.refreshToken !== "undefined", "internal-error");
    const expiresIn = "expiresIn" in response && typeof response.expiresIn !== "undefined" ? Number(response.expiresIn) : _tokenExpiresIn(response.idToken);
    this.updateTokensAndExpiration(response.idToken, response.refreshToken, expiresIn);
  }
  updateFromIdToken(idToken) {
    _assert(idToken.length !== 0, "internal-error");
    const expiresIn = _tokenExpiresIn(idToken);
    this.updateTokensAndExpiration(idToken, null, expiresIn);
  }
  async getToken(auth, forceRefresh = false) {
    if (!forceRefresh && this.accessToken && !this.isExpired) {
      return this.accessToken;
    }
    _assert(this.refreshToken, auth, "user-token-expired");
    if (this.refreshToken) {
      await this.refresh(auth, this.refreshToken);
      return this.accessToken;
    }
    return null;
  }
  clearRefreshToken() {
    this.refreshToken = null;
  }
  async refresh(auth, oldToken) {
    const { accessToken, refreshToken, expiresIn } = await requestStsToken(auth, oldToken);
    this.updateTokensAndExpiration(accessToken, refreshToken, Number(expiresIn));
  }
  updateTokensAndExpiration(accessToken, refreshToken, expiresInSec) {
    this.refreshToken = refreshToken || null;
    this.accessToken = accessToken || null;
    this.expirationTime = Date.now() + expiresInSec * 1000;
  }
  static fromJSON(appName, object) {
    const { refreshToken, accessToken, expirationTime } = object;
    const manager = new StsTokenManager;
    if (refreshToken) {
      _assert(typeof refreshToken === "string", "internal-error", {
        appName
      });
      manager.refreshToken = refreshToken;
    }
    if (accessToken) {
      _assert(typeof accessToken === "string", "internal-error", {
        appName
      });
      manager.accessToken = accessToken;
    }
    if (expirationTime) {
      _assert(typeof expirationTime === "number", "internal-error", {
        appName
      });
      manager.expirationTime = expirationTime;
    }
    return manager;
  }
  toJSON() {
    return {
      refreshToken: this.refreshToken,
      accessToken: this.accessToken,
      expirationTime: this.expirationTime
    };
  }
  _assign(stsTokenManager) {
    this.accessToken = stsTokenManager.accessToken;
    this.refreshToken = stsTokenManager.refreshToken;
    this.expirationTime = stsTokenManager.expirationTime;
  }
  _clone() {
    return Object.assign(new StsTokenManager, this.toJSON());
  }
  _performRefresh() {
    return debugFail("not implemented");
  }
}
function assertStringOrUndefined(assertion, appName) {
  _assert(typeof assertion === "string" || typeof assertion === "undefined", "internal-error", { appName });
}

class UserImpl {
  constructor({ uid, auth, stsTokenManager, ...opt }) {
    this.providerId = "firebase";
    this.proactiveRefresh = new ProactiveRefresh(this);
    this.reloadUserInfo = null;
    this.reloadListener = null;
    this.uid = uid;
    this.auth = auth;
    this.stsTokenManager = stsTokenManager;
    this.accessToken = stsTokenManager.accessToken;
    this.displayName = opt.displayName || null;
    this.email = opt.email || null;
    this.emailVerified = opt.emailVerified || false;
    this.phoneNumber = opt.phoneNumber || null;
    this.photoURL = opt.photoURL || null;
    this.isAnonymous = opt.isAnonymous || false;
    this.tenantId = opt.tenantId || null;
    this.providerData = opt.providerData ? [...opt.providerData] : [];
    this.metadata = new UserMetadata(opt.createdAt || undefined, opt.lastLoginAt || undefined);
  }
  async getIdToken(forceRefresh) {
    const accessToken = await _logoutIfInvalidated(this, this.stsTokenManager.getToken(this.auth, forceRefresh));
    _assert(accessToken, this.auth, "internal-error");
    if (this.accessToken !== accessToken) {
      this.accessToken = accessToken;
      try {
        await this.auth._persistUserIfCurrent(this);
      } catch (e) {
        _logWarn(`Failed to persist refreshed token: ${e}`);
      }
      this.auth._notifyListenersIfCurrent(this);
    }
    return accessToken;
  }
  getIdTokenResult(forceRefresh) {
    return getIdTokenResult(this, forceRefresh);
  }
  reload() {
    return reload(this);
  }
  _assign(user) {
    if (this === user) {
      return;
    }
    _assert(this.uid === user.uid, this.auth, "internal-error");
    this.displayName = user.displayName;
    this.photoURL = user.photoURL;
    this.email = user.email;
    this.emailVerified = user.emailVerified;
    this.phoneNumber = user.phoneNumber;
    this.isAnonymous = user.isAnonymous;
    this.tenantId = user.tenantId;
    this.providerData = user.providerData.map((userInfo) => ({ ...userInfo }));
    this.metadata._copy(user.metadata);
    this.stsTokenManager._assign(user.stsTokenManager);
    this.accessToken = this.stsTokenManager.accessToken;
  }
  _clone(auth) {
    const newUser = new UserImpl({
      ...this,
      auth,
      stsTokenManager: this.stsTokenManager._clone()
    });
    newUser.metadata._copy(this.metadata);
    return newUser;
  }
  _onReload(callback) {
    _assert(!this.reloadListener, this.auth, "internal-error");
    this.reloadListener = callback;
    if (this.reloadUserInfo) {
      this._notifyReloadListener(this.reloadUserInfo);
      this.reloadUserInfo = null;
    }
  }
  _notifyReloadListener(userInfo) {
    if (this.reloadListener) {
      this.reloadListener(userInfo);
    } else {
      this.reloadUserInfo = userInfo;
    }
  }
  _startProactiveRefresh() {
    this.proactiveRefresh._start();
  }
  _stopProactiveRefresh() {
    this.proactiveRefresh._stop();
  }
  async _updateTokensIfNecessary(response, reload = false) {
    let tokensRefreshed = false;
    if (response.idToken && response.idToken !== this.stsTokenManager.accessToken) {
      this.stsTokenManager.updateFromServerResponse(response);
      tokensRefreshed = true;
    }
    if (reload) {
      await _reloadWithoutSaving(this);
    }
    await this.auth._persistUserIfCurrent(this);
    if (tokensRefreshed) {
      this.auth._notifyListenersIfCurrent(this);
    }
  }
  async delete() {
    if (_isFirebaseServerApp(this.auth.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this.auth));
    }
    const idToken = await this.getIdToken();
    await _logoutIfInvalidated(this, deleteAccount(this.auth, { idToken }));
    this.stsTokenManager.clearRefreshToken();
    return this.auth.signOut();
  }
  toJSON() {
    return {
      uid: this.uid,
      email: this.email || undefined,
      emailVerified: this.emailVerified,
      displayName: this.displayName || undefined,
      isAnonymous: this.isAnonymous,
      photoURL: this.photoURL || undefined,
      phoneNumber: this.phoneNumber || undefined,
      tenantId: this.tenantId || undefined,
      providerData: this.providerData.map((userInfo) => ({ ...userInfo })),
      stsTokenManager: this.stsTokenManager.toJSON(),
      _redirectEventId: this._redirectEventId,
      ...this.metadata.toJSON(),
      apiKey: this.auth.config.apiKey,
      appName: this.auth.name
    };
  }
  get refreshToken() {
    return this.stsTokenManager.refreshToken || "";
  }
  static _fromJSON(auth, object) {
    const displayName = object.displayName ?? undefined;
    const email = object.email ?? undefined;
    const phoneNumber = object.phoneNumber ?? undefined;
    const photoURL = object.photoURL ?? undefined;
    const tenantId = object.tenantId ?? undefined;
    const _redirectEventId = object._redirectEventId ?? undefined;
    const createdAt = object.createdAt ?? undefined;
    const lastLoginAt = object.lastLoginAt ?? undefined;
    const { uid, emailVerified, isAnonymous, providerData, stsTokenManager: plainObjectTokenManager } = object;
    _assert(uid && plainObjectTokenManager, auth, "internal-error");
    const stsTokenManager = StsTokenManager.fromJSON(this.name, plainObjectTokenManager);
    _assert(typeof uid === "string", auth, "internal-error");
    assertStringOrUndefined(displayName, auth.name);
    assertStringOrUndefined(email, auth.name);
    _assert(typeof emailVerified === "boolean", auth, "internal-error");
    _assert(typeof isAnonymous === "boolean", auth, "internal-error");
    assertStringOrUndefined(phoneNumber, auth.name);
    assertStringOrUndefined(photoURL, auth.name);
    assertStringOrUndefined(tenantId, auth.name);
    assertStringOrUndefined(_redirectEventId, auth.name);
    assertStringOrUndefined(createdAt, auth.name);
    assertStringOrUndefined(lastLoginAt, auth.name);
    const user = new UserImpl({
      uid,
      auth,
      email,
      emailVerified,
      displayName,
      isAnonymous,
      photoURL,
      phoneNumber,
      tenantId,
      stsTokenManager,
      createdAt,
      lastLoginAt
    });
    if (providerData && Array.isArray(providerData)) {
      user.providerData = providerData.map((userInfo) => ({ ...userInfo }));
    }
    if (_redirectEventId) {
      user._redirectEventId = _redirectEventId;
    }
    return user;
  }
  static async _fromIdTokenResponse(auth, idTokenResponse, isAnonymous = false) {
    const stsTokenManager = new StsTokenManager;
    stsTokenManager.updateFromServerResponse(idTokenResponse);
    const user = new UserImpl({
      uid: idTokenResponse.localId,
      auth,
      stsTokenManager,
      isAnonymous
    });
    await _reloadWithoutSaving(user);
    return user;
  }
  static async _fromGetAccountInfoResponse(auth, response, idToken) {
    const coreAccount = response.users[0];
    _assert(coreAccount.localId !== undefined, "internal-error");
    const providerData = coreAccount.providerUserInfo !== undefined ? extractProviderData(coreAccount.providerUserInfo) : [];
    const isAnonymous = !(coreAccount.email && coreAccount.passwordHash) && !providerData?.length;
    const stsTokenManager = new StsTokenManager;
    stsTokenManager.updateFromIdToken(idToken);
    const user = new UserImpl({
      uid: coreAccount.localId,
      auth,
      stsTokenManager,
      isAnonymous
    });
    const updates = {
      uid: coreAccount.localId,
      displayName: coreAccount.displayName || null,
      photoURL: coreAccount.photoUrl || null,
      email: coreAccount.email || null,
      emailVerified: coreAccount.emailVerified || false,
      phoneNumber: coreAccount.phoneNumber || null,
      tenantId: coreAccount.tenantId || null,
      providerData,
      metadata: new UserMetadata(coreAccount.createdAt, coreAccount.lastLoginAt),
      isAnonymous: !(coreAccount.email && coreAccount.passwordHash) && !providerData?.length
    };
    Object.assign(user, updates);
    return user;
  }
}
var instanceCache = new Map;
function _getInstance(cls) {
  debugAssert(cls instanceof Function, "Expected a class definition");
  let instance = instanceCache.get(cls);
  if (instance) {
    debugAssert(instance instanceof cls, "Instance stored in cache mismatched with class");
    return instance;
  }
  instance = new cls;
  instanceCache.set(cls, instance);
  return instance;
}

class InMemoryPersistence {
  constructor() {
    this.type = "NONE";
    this.storage = {};
  }
  async _isAvailable() {
    return true;
  }
  async _set(key, value) {
    this.storage[key] = value;
  }
  async _get(key) {
    const value = this.storage[key];
    return value === undefined ? null : value;
  }
  async _remove(key) {
    delete this.storage[key];
  }
  _addListener(_key, _listener) {
    return;
  }
  _removeListener(_key, _listener) {
    return;
  }
}
InMemoryPersistence.type = "NONE";
var inMemoryPersistence = InMemoryPersistence;
function _persistenceKeyName(key, apiKey, appName) {
  return `${"firebase"}:${key}:${apiKey}:${appName}`;
}

class PersistenceUserManager {
  constructor(persistence, auth, userKey, initialUser = null) {
    this.persistence = persistence;
    this.auth = auth;
    this.userKey = userKey;
    const { config, name } = this.auth;
    this.fullUserKey = _persistenceKeyName(this.userKey, config.apiKey, name);
    this.fullPersistenceKey = _persistenceKeyName("persistence", config.apiKey, name);
    this.initialUser = initialUser;
    this.boundEventHandler = () => {
      Promise.resolve(auth._onStorageEvent()).catch(() => {});
    };
    try {
      this.persistence._addListener(this.fullUserKey, this.boundEventHandler);
    } catch {}
  }
  clearInitialUser() {
    this.initialUser = null;
  }
  _consumeInitialUser() {
    const user = this.initialUser;
    this.clearInitialUser();
    return user;
  }
  setCurrentUser(user) {
    this.clearInitialUser();
    return this.persistence._set(this.fullUserKey, user.toJSON());
  }
  async setCurrentUserIfSameUid(user) {
    this.clearInitialUser();
    if (!this.persistence._setIf) {
      await this.persistence._set(this.fullUserKey, user.toJSON());
      return { persisted: true };
    }
    const result = await this.persistence._setIf(this.fullUserKey, user.toJSON(), (existing) => typeof existing === "object" && existing !== null && existing.uid === user.uid);
    if (result.persisted) {
      return { persisted: true };
    }
    const existingValue = result.existingValue ?? null;
    if (!existingValue || typeof existingValue !== "object") {
      return { persisted: false, storedUser: null };
    }
    try {
      return {
        persisted: false,
        storedUser: UserImpl._fromJSON(this.auth, existingValue)
      };
    } catch {
      return { persisted: false, storedUser: null };
    }
  }
  async getCurrentUser() {
    this.clearInitialUser();
    const blob = await this.persistence._get(this.fullUserKey);
    if (!blob) {
      return null;
    }
    if (typeof blob === "string") {
      const response = await getAccountInfo(this.auth, { idToken: blob }).catch(() => {
        return;
      });
      if (!response) {
        return null;
      }
      return UserImpl._fromGetAccountInfoResponse(this.auth, response, blob);
    }
    return UserImpl._fromJSON(this.auth, blob);
  }
  removeCurrentUser() {
    this.clearInitialUser();
    return this.persistence._remove(this.fullUserKey);
  }
  savePersistenceForRedirect() {
    return this.persistence._set(this.fullPersistenceKey, this.persistence.type);
  }
  async setPersistence(newPersistence) {
    if (this.persistence === newPersistence) {
      return;
    }
    this.clearInitialUser();
    const currentUser = await this.getCurrentUser();
    await this.removeCurrentUser();
    this.persistence = newPersistence;
    if (currentUser) {
      return this.setCurrentUser(currentUser);
    }
  }
  delete() {
    this.clearInitialUser();
    try {
      this.persistence._removeListener(this.fullUserKey, this.boundEventHandler);
    } catch {}
  }
  static async create(auth, persistenceHierarchy, userKey = "authUser") {
    if (!persistenceHierarchy.length) {
      return new PersistenceUserManager(_getInstance(inMemoryPersistence), auth, userKey);
    }
    const key = _persistenceKeyName(userKey, auth.config.apiKey, auth.name);
    let foundUser = null;
    let foundPersistence = null;
    const unreadablePersistences = new Set;
    for (const persistence of persistenceHierarchy) {
      let blob = null;
      try {
        blob = await persistence._get(key);
      } catch {
        unreadablePersistences.add(persistence);
        continue;
      }
      if (!blob) {
        continue;
      }
      try {
        let user;
        if (typeof blob === "string") {
          const response = await getAccountInfo(auth, {
            idToken: blob
          }).catch(() => {
            return;
          });
          if (!response) {
            break;
          }
          user = await UserImpl._fromGetAccountInfoResponse(auth, response, blob);
        } else {
          user = UserImpl._fromJSON(auth, blob);
        }
        foundUser = user;
        foundPersistence = persistence;
        break;
      } catch {}
    }
    const timedOutPersistences = new Set;
    const availablePersistences = (await Promise.all(persistenceHierarchy.map(async (persistence) => {
      try {
        if (persistence._probeAvailability) {
          const { available, timedOut } = await persistence._probeAvailability();
          if (available) {
            return persistence;
          }
          if (timedOut) {
            unreadablePersistences.add(persistence);
            timedOutPersistences.add(persistence);
          }
          return;
        }
        if (await persistence._isAvailable()) {
          return persistence;
        }
      } catch {
        return;
      }
      return;
    }))).filter((persistence) => persistence);
    let selectedPersistence = availablePersistences[0] || _getInstance(inMemoryPersistence);
    let userToMigrate = null;
    if (foundPersistence && foundUser) {
      if (foundPersistence !== selectedPersistence) {
        userToMigrate = foundUser;
      }
      selectedPersistence = foundPersistence;
    }
    const initialUser = timedOutPersistences.has(selectedPersistence) ? foundUser : null;
    const migrationHierarchy = availablePersistences.filter((p) => p._shouldAllowMigration);
    if (!selectedPersistence._shouldAllowMigration || !migrationHierarchy.length && !timedOutPersistences.has(selectedPersistence)) {
      return new PersistenceUserManager(selectedPersistence, auth, userKey, initialUser);
    }
    if (!timedOutPersistences.has(selectedPersistence)) {
      selectedPersistence = migrationHierarchy[0];
      if (userToMigrate) {
        await selectedPersistence._set(key, userToMigrate.toJSON());
      }
    }
    await Promise.all(persistenceHierarchy.map(async (persistence) => {
      if (persistence !== selectedPersistence && !unreadablePersistences.has(persistence)) {
        try {
          await persistence._remove(key);
        } catch {}
      }
    }));
    return new PersistenceUserManager(selectedPersistence, auth, userKey, initialUser);
  }
}
function _getBrowserName(userAgent) {
  const ua = userAgent.toLowerCase();
  if (ua.includes("opera/") || ua.includes("opr/") || ua.includes("opios/")) {
    return "Opera";
  } else if (_isIEMobile(ua)) {
    return "IEMobile";
  } else if (ua.includes("msie") || ua.includes("trident/")) {
    return "IE";
  } else if (ua.includes("edge/")) {
    return "Edge";
  } else if (_isFirefox(ua)) {
    return "Firefox";
  } else if (ua.includes("silk/")) {
    return "Silk";
  } else if (_isBlackBerry(ua)) {
    return "Blackberry";
  } else if (_isWebOS(ua)) {
    return "Webos";
  } else if (_isSafari(ua)) {
    return "Safari";
  } else if ((ua.includes("chrome/") || _isChromeIOS(ua)) && !ua.includes("edge/")) {
    return "Chrome";
  } else if (_isAndroid(ua)) {
    return "Android";
  } else {
    const re = /([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/;
    const matches = userAgent.match(re);
    if (matches?.length === 2) {
      return matches[1];
    }
  }
  return "Other";
}
function _isFirefox(ua = getUA()) {
  return /firefox\//i.test(ua);
}
function _isSafari(userAgent = getUA()) {
  const ua = userAgent.toLowerCase();
  return ua.includes("safari/") && !ua.includes("chrome/") && !ua.includes("crios/") && !ua.includes("android");
}
function _isChromeIOS(ua = getUA()) {
  return /crios\//i.test(ua);
}
function _isIEMobile(ua = getUA()) {
  return /iemobile/i.test(ua);
}
function _isAndroid(ua = getUA()) {
  return /android/i.test(ua);
}
function _isBlackBerry(ua = getUA()) {
  return /blackberry/i.test(ua);
}
function _isWebOS(ua = getUA()) {
  return /webos/i.test(ua);
}
function _isIOS(ua = getUA()) {
  return /iphone|ipad|ipod/i.test(ua) || /macintosh/i.test(ua) && /mobile/i.test(ua);
}
function _isIOSStandalone(ua = getUA()) {
  return _isIOS(ua) && !!window.navigator?.standalone;
}
function _isIE10() {
  return isIE() && document.documentMode === 10;
}
function _isMobileBrowser(ua = getUA()) {
  return _isIOS(ua) || _isAndroid(ua) || _isWebOS(ua) || _isBlackBerry(ua) || /windows phone/i.test(ua) || _isIEMobile(ua);
}
function _getClientVersion(clientPlatform, frameworks = []) {
  let reportedPlatform;
  switch (clientPlatform) {
    case "Browser":
      reportedPlatform = _getBrowserName(getUA());
      break;
    case "Worker":
      reportedPlatform = `${_getBrowserName(getUA())}-${clientPlatform}`;
      break;
    default:
      reportedPlatform = clientPlatform;
  }
  const reportedFrameworks = frameworks.length ? frameworks.join(",") : "FirebaseCore-web";
  return `${reportedPlatform}/${"JsCore"}/${SDK_VERSION}/${reportedFrameworks}`;
}

class AuthMiddlewareQueue {
  constructor(auth) {
    this.auth = auth;
    this.queue = [];
  }
  pushCallback(callback, onAbort) {
    const wrappedCallback = (user) => new Promise((resolve, reject) => {
      try {
        const result = callback(user);
        resolve(result);
      } catch (e) {
        reject(e);
      }
    });
    wrappedCallback.onAbort = onAbort;
    this.queue.push(wrappedCallback);
    const index = this.queue.length - 1;
    return () => {
      this.queue[index] = () => Promise.resolve();
    };
  }
  async runMiddleware(nextUser) {
    if (this.auth.currentUser === nextUser) {
      return;
    }
    const onAbortStack = [];
    try {
      for (const beforeStateCallback of this.queue) {
        await beforeStateCallback(nextUser);
        if (beforeStateCallback.onAbort) {
          onAbortStack.push(beforeStateCallback.onAbort);
        }
      }
    } catch (e) {
      onAbortStack.reverse();
      for (const onAbort of onAbortStack) {
        try {
          onAbort();
        } catch (_) {}
      }
      throw this.auth._errorFactory.create("login-blocked", {
        originalMessage: e?.message
      });
    }
  }
}
async function _getPasswordPolicy(auth, request = {}) {
  return _performApiRequest(auth, "GET", "/v2/passwordPolicy", _addTidIfNecessary(auth, request));
}
var MINIMUM_MIN_PASSWORD_LENGTH = 6;

class PasswordPolicyImpl {
  constructor(response) {
    const responseOptions = response.customStrengthOptions;
    this.customStrengthOptions = {};
    this.customStrengthOptions.minPasswordLength = responseOptions.minPasswordLength ?? MINIMUM_MIN_PASSWORD_LENGTH;
    if (responseOptions.maxPasswordLength) {
      this.customStrengthOptions.maxPasswordLength = responseOptions.maxPasswordLength;
    }
    if (responseOptions.containsLowercaseCharacter !== undefined) {
      this.customStrengthOptions.containsLowercaseLetter = responseOptions.containsLowercaseCharacter;
    }
    if (responseOptions.containsUppercaseCharacter !== undefined) {
      this.customStrengthOptions.containsUppercaseLetter = responseOptions.containsUppercaseCharacter;
    }
    if (responseOptions.containsNumericCharacter !== undefined) {
      this.customStrengthOptions.containsNumericCharacter = responseOptions.containsNumericCharacter;
    }
    if (responseOptions.containsNonAlphanumericCharacter !== undefined) {
      this.customStrengthOptions.containsNonAlphanumericCharacter = responseOptions.containsNonAlphanumericCharacter;
    }
    this.enforcementState = response.enforcementState;
    if (this.enforcementState === "ENFORCEMENT_STATE_UNSPECIFIED") {
      this.enforcementState = "OFF";
    }
    this.allowedNonAlphanumericCharacters = response.allowedNonAlphanumericCharacters?.join("") ?? "";
    this.forceUpgradeOnSignin = response.forceUpgradeOnSignin ?? false;
    this.schemaVersion = response.schemaVersion;
  }
  validatePassword(password) {
    const status = {
      isValid: true,
      passwordPolicy: this
    };
    this.validatePasswordLengthOptions(password, status);
    this.validatePasswordCharacterOptions(password, status);
    status.isValid && (status.isValid = status.meetsMinPasswordLength ?? true);
    status.isValid && (status.isValid = status.meetsMaxPasswordLength ?? true);
    status.isValid && (status.isValid = status.containsLowercaseLetter ?? true);
    status.isValid && (status.isValid = status.containsUppercaseLetter ?? true);
    status.isValid && (status.isValid = status.containsNumericCharacter ?? true);
    status.isValid && (status.isValid = status.containsNonAlphanumericCharacter ?? true);
    return status;
  }
  validatePasswordLengthOptions(password, status) {
    const minPasswordLength = this.customStrengthOptions.minPasswordLength;
    const maxPasswordLength = this.customStrengthOptions.maxPasswordLength;
    if (minPasswordLength) {
      status.meetsMinPasswordLength = password.length >= minPasswordLength;
    }
    if (maxPasswordLength) {
      status.meetsMaxPasswordLength = password.length <= maxPasswordLength;
    }
  }
  validatePasswordCharacterOptions(password, status) {
    this.updatePasswordCharacterOptionsStatuses(status, false, false, false, false);
    let passwordChar;
    for (let i = 0;i < password.length; i++) {
      passwordChar = password.charAt(i);
      this.updatePasswordCharacterOptionsStatuses(status, passwordChar >= "a" && passwordChar <= "z", passwordChar >= "A" && passwordChar <= "Z", passwordChar >= "0" && passwordChar <= "9", this.allowedNonAlphanumericCharacters.includes(passwordChar));
    }
  }
  updatePasswordCharacterOptionsStatuses(status, containsLowercaseCharacter, containsUppercaseCharacter, containsNumericCharacter, containsNonAlphanumericCharacter) {
    if (this.customStrengthOptions.containsLowercaseLetter) {
      status.containsLowercaseLetter || (status.containsLowercaseLetter = containsLowercaseCharacter);
    }
    if (this.customStrengthOptions.containsUppercaseLetter) {
      status.containsUppercaseLetter || (status.containsUppercaseLetter = containsUppercaseCharacter);
    }
    if (this.customStrengthOptions.containsNumericCharacter) {
      status.containsNumericCharacter || (status.containsNumericCharacter = containsNumericCharacter);
    }
    if (this.customStrengthOptions.containsNonAlphanumericCharacter) {
      status.containsNonAlphanumericCharacter || (status.containsNonAlphanumericCharacter = containsNonAlphanumericCharacter);
    }
  }
}

class AuthImpl {
  constructor(app, heartbeatServiceProvider, appCheckServiceProvider, config) {
    this.app = app;
    this.heartbeatServiceProvider = heartbeatServiceProvider;
    this.appCheckServiceProvider = appCheckServiceProvider;
    this.config = config;
    this.currentUser = null;
    this.emulatorConfig = null;
    this.operations = Promise.resolve();
    this.authStateSubscription = new Subscription(this);
    this.idTokenSubscription = new Subscription(this);
    this.beforeStateQueue = new AuthMiddlewareQueue(this);
    this.redirectUser = null;
    this.isProactiveRefreshEnabled = false;
    this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION = 1;
    this._canInitEmulator = true;
    this._isInitialized = false;
    this._deleted = false;
    this._initializationPromise = null;
    this._popupRedirectResolver = null;
    this._errorFactory = _DEFAULT_AUTH_ERROR_FACTORY;
    this._agentRecaptchaConfig = null;
    this._tenantRecaptchaConfigs = {};
    this._projectPasswordPolicy = null;
    this._tenantPasswordPolicies = {};
    this._resolvePersistenceManagerAvailable = undefined;
    this.lastNotifiedUid = undefined;
    this.languageCode = null;
    this.tenantId = null;
    this.settings = { appVerificationDisabledForTesting: false };
    this.frameworks = [];
    this.name = app.name;
    this.clientVersion = config.sdkClientVersion;
    this._persistenceManagerAvailable = new Promise((resolve) => this._resolvePersistenceManagerAvailable = resolve);
  }
  _initializeWithPersistence(persistenceHierarchy, popupRedirectResolver) {
    if (popupRedirectResolver) {
      this._popupRedirectResolver = _getInstance(popupRedirectResolver);
    }
    this._initializationPromise = this.queue(async () => {
      if (this._deleted) {
        return;
      }
      try {
        this.persistenceManager = await PersistenceUserManager.create(this, persistenceHierarchy);
      } catch (e) {
        _logWarn(`Failed to initialize persistence: ${e}`);
        this.persistenceManager = await PersistenceUserManager.create(this, []);
      } finally {
        this._resolvePersistenceManagerAvailable?.();
      }
      if (this._deleted) {
        return;
      }
      if (this._popupRedirectResolver?._shouldInitProactively) {
        try {
          await this._popupRedirectResolver._initialize(this);
        } catch (e) {}
      }
      try {
        await this.initializeCurrentUser(popupRedirectResolver);
      } catch (e) {
        _logWarn(`Failed to initialize current user: ${e}`);
      }
      this.lastNotifiedUid = this.currentUser?.uid || null;
      if (this._deleted) {
        return;
      }
      this._isInitialized = true;
    });
    return this._initializationPromise;
  }
  async _onStorageEvent() {
    if (this._deleted) {
      return;
    }
    let sameUserToSync = null;
    await this.queue(async () => {
      if (this._deleted) {
        return;
      }
      const user = await this.assertedPersistence.getCurrentUser();
      if (this._deleted) {
        return;
      }
      if (!this.currentUser && !user) {
        return;
      }
      if (this.currentUser && user && this.currentUser.uid === user.uid) {
        const previousAccessToken = this._currentUser.stsTokenManager.accessToken;
        this._currentUser._assign(user);
        if (this._currentUser.stsTokenManager.accessToken && !this._currentUser.stsTokenManager.isExpired) {
          if (previousAccessToken !== this._currentUser.stsTokenManager.accessToken) {
            this.notifyAuthListeners();
          }
          return;
        }
        sameUserToSync = this._currentUser;
        return;
      }
      if (user) {
        _assert(this.tenantId === user.tenantId, this, "tenant-id-mismatch");
      }
      await this.directlySetCurrentUser(user, false, true);
      this.notifyAuthListeners();
    });
    if (sameUserToSync && !this._deleted) {
      await sameUserToSync.getIdToken();
    }
  }
  async initializeCurrentUserFromIdToken(idToken) {
    try {
      const response = await getAccountInfo(this, { idToken });
      const user = await UserImpl._fromGetAccountInfoResponse(this, response, idToken);
      await this.directlySetCurrentUser(user);
    } catch (err) {
      console.warn("FirebaseServerApp could not login user with provided authIdToken: ", err);
      await this.directlySetCurrentUser(null);
    }
  }
  async initializeCurrentUser(popupRedirectResolver) {
    if (_isFirebaseServerApp(this.app)) {
      const idToken = this.app.settings.authIdToken;
      if (idToken) {
        return new Promise((resolve) => {
          setTimeout(() => this.initializeCurrentUserFromIdToken(idToken).then(resolve, resolve));
        });
      } else {
        return this.directlySetCurrentUser(null);
      }
    }
    const previouslyStoredUser = this.assertedPersistence._consumeInitialUser() ?? await this.assertedPersistence.getCurrentUser();
    const initialUserJson = previouslyStoredUser ? JSON.stringify(previouslyStoredUser.toJSON()) : null;
    let futureCurrentUser = previouslyStoredUser;
    let needsTocheckMiddleware = false;
    if (popupRedirectResolver && this.config.authDomain) {
      await this.getOrInitRedirectPersistenceManager();
      const redirectUserEventId = this.redirectUser?._redirectEventId;
      const storedUserEventId = futureCurrentUser?._redirectEventId;
      const result = await this.tryRedirectSignIn(popupRedirectResolver);
      if ((!redirectUserEventId || redirectUserEventId === storedUserEventId) && result?.user) {
        futureCurrentUser = result.user;
        needsTocheckMiddleware = true;
      }
    }
    if (!futureCurrentUser) {
      return this.directlySetCurrentUser(null);
    }
    if (!futureCurrentUser._redirectEventId) {
      if (needsTocheckMiddleware) {
        try {
          await this.beforeStateQueue.runMiddleware(futureCurrentUser);
        } catch (e) {
          futureCurrentUser = previouslyStoredUser;
          this._popupRedirectResolver._overrideRedirectResult(this, () => Promise.reject(e));
        }
      }
      if (futureCurrentUser) {
        return this.reloadAndSetCurrentUserOrClear(futureCurrentUser, futureCurrentUser === previouslyStoredUser ? initialUserJson : null);
      } else {
        return this.directlySetCurrentUser(null);
      }
    }
    _assert(this._popupRedirectResolver, this, "argument-error");
    await this.getOrInitRedirectPersistenceManager();
    if (this.redirectUser && this.redirectUser._redirectEventId === futureCurrentUser._redirectEventId) {
      return this.directlySetCurrentUser(futureCurrentUser, false, futureCurrentUser === previouslyStoredUser);
    }
    return this.reloadAndSetCurrentUserOrClear(futureCurrentUser, futureCurrentUser === previouslyStoredUser ? initialUserJson : null);
  }
  async tryRedirectSignIn(redirectResolver) {
    let result = null;
    try {
      result = await this._popupRedirectResolver._completeRedirectFn(this, redirectResolver, true);
    } catch (e) {
      await this._setRedirectUser(null);
    }
    return result;
  }
  async reloadAndSetCurrentUserOrClear(user, persistedUserJson = null) {
    try {
      await _reloadWithoutSaving(user);
    } catch (e) {
      if (_isUserInvalidated(e)) {
        return this.directlySetCurrentUser(null);
      }
    }
    const fromStorage = persistedUserJson !== null;
    const unchanged = fromStorage && JSON.stringify(user.toJSON()) === persistedUserJson;
    if (!fromStorage || unchanged) {
      return this.directlySetCurrentUser(user, false, unchanged);
    }
    await this.directlySetCurrentUser(user, false, true);
    return this.directlyPersistUserIfSameUid(user);
  }
  useDeviceLanguage() {
    this.languageCode = _getUserLanguage();
  }
  async _delete() {
    this._deleted = true;
  }
  async updateCurrentUser(userExtern) {
    if (_isFirebaseServerApp(this.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
    }
    const user = userExtern ? getModularInstance(userExtern) : null;
    if (user) {
      _assert(user.auth.config.apiKey === this.config.apiKey, this, "invalid-user-token");
    }
    return this._updateCurrentUser(user && user._clone(this));
  }
  async _updateCurrentUser(user, skipBeforeStateCallbacks = false) {
    if (this._deleted) {
      return;
    }
    if (user) {
      _assert(this.tenantId === user.tenantId, this, "tenant-id-mismatch");
    }
    if (!skipBeforeStateCallbacks) {
      await this.beforeStateQueue.runMiddleware(user);
    }
    return this.queue(async () => {
      if (this._deleted) {
        return;
      }
      await this.directlySetCurrentUser(user, true);
      this.notifyAuthListeners();
    });
  }
  async signOut() {
    if (_isFirebaseServerApp(this.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
    }
    await this.beforeStateQueue.runMiddleware(null);
    if (this.redirectPersistenceManager || this._popupRedirectResolver) {
      await this._setRedirectUser(null);
    }
    return this._updateCurrentUser(null, true);
  }
  setPersistence(persistence) {
    if (_isFirebaseServerApp(this.app)) {
      return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(this));
    }
    return this.queue(async () => {
      await this.assertedPersistence.setPersistence(_getInstance(persistence));
    });
  }
  _getRecaptchaConfig() {
    if (this.tenantId == null) {
      return this._agentRecaptchaConfig;
    } else {
      return this._tenantRecaptchaConfigs[this.tenantId];
    }
  }
  async validatePassword(password) {
    if (!this._getPasswordPolicyInternal()) {
      await this._updatePasswordPolicy();
    }
    const passwordPolicy = this._getPasswordPolicyInternal();
    if (passwordPolicy.schemaVersion !== this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION) {
      return Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version", {}));
    }
    return passwordPolicy.validatePassword(password);
  }
  _getPasswordPolicyInternal() {
    if (this.tenantId === null) {
      return this._projectPasswordPolicy;
    } else {
      return this._tenantPasswordPolicies[this.tenantId];
    }
  }
  async _updatePasswordPolicy() {
    const response = await _getPasswordPolicy(this);
    const passwordPolicy = new PasswordPolicyImpl(response);
    if (this.tenantId === null) {
      this._projectPasswordPolicy = passwordPolicy;
    } else {
      this._tenantPasswordPolicies[this.tenantId] = passwordPolicy;
    }
  }
  _getPersistenceType() {
    return this.assertedPersistence.persistence.type;
  }
  _getPersistence() {
    return this.assertedPersistence.persistence;
  }
  _updateErrorMap(errorMap) {
    this._errorFactory = new ErrorFactory("auth", "Firebase", errorMap());
  }
  onAuthStateChanged(nextOrObserver, error, completed) {
    return this.registerStateListener(this.authStateSubscription, nextOrObserver, error, completed);
  }
  beforeAuthStateChanged(callback, onAbort) {
    return this.beforeStateQueue.pushCallback(callback, onAbort);
  }
  onIdTokenChanged(nextOrObserver, error, completed) {
    return this.registerStateListener(this.idTokenSubscription, nextOrObserver, error, completed);
  }
  authStateReady() {
    return new Promise((resolve, reject) => {
      if (this.currentUser) {
        resolve();
      } else {
        const unsubscribe = this.onAuthStateChanged(() => {
          unsubscribe();
          resolve();
        }, reject);
      }
    });
  }
  async revokeAccessToken(token) {
    if (this.currentUser) {
      const idToken = await this.currentUser.getIdToken();
      const request = {
        providerId: "apple.com",
        tokenType: "ACCESS_TOKEN",
        token,
        idToken
      };
      if (this.tenantId != null) {
        request.tenantId = this.tenantId;
      }
      await revokeToken(this, request);
    }
  }
  toJSON() {
    return {
      apiKey: this.config.apiKey,
      authDomain: this.config.authDomain,
      appName: this.name,
      currentUser: this._currentUser?.toJSON()
    };
  }
  async _setRedirectUser(user, popupRedirectResolver) {
    const redirectManager = await this.getOrInitRedirectPersistenceManager(popupRedirectResolver);
    return user === null ? redirectManager.removeCurrentUser() : redirectManager.setCurrentUser(user);
  }
  async getOrInitRedirectPersistenceManager(popupRedirectResolver) {
    if (!this.redirectPersistenceManager) {
      const resolver = popupRedirectResolver && _getInstance(popupRedirectResolver) || this._popupRedirectResolver;
      _assert(resolver, this, "argument-error");
      this.redirectPersistenceManager = await PersistenceUserManager.create(this, [_getInstance(resolver._redirectPersistence)], "redirectUser");
      this.redirectUser = await this.redirectPersistenceManager.getCurrentUser();
    }
    return this.redirectPersistenceManager;
  }
  async _redirectUserForId(id) {
    if (this._isInitialized) {
      await this.queue(async () => {});
    }
    if (this._currentUser?._redirectEventId === id) {
      return this._currentUser;
    }
    if (this.redirectUser?._redirectEventId === id) {
      return this.redirectUser;
    }
    return null;
  }
  async directlyPersistUserIfSameUid(user) {
    if (user !== this.currentUser || this._deleted) {
      return;
    }
    if (!this.persistenceManager) {
      return;
    }
    let result;
    try {
      result = await this.persistenceManager.setCurrentUserIfSameUid(user);
    } catch (e) {
      const originalMessage = e?.message || String(e);
      const error = _errorWithCustomMessage(this, "internal-error", `An internal AuthError has occurred: ${originalMessage}`);
      error.customData = { originalError: e };
      throw error;
    }
    if (this._deleted || user !== this.currentUser) {
      return;
    }
    if (!result.persisted) {
      const stored = result.storedUser ?? null;
      if (stored) {
        _assert(this.tenantId === stored.tenantId, this, "tenant-id-mismatch");
      }
      await this.directlySetCurrentUser(stored, false, true);
      this.notifyAuthListeners();
    }
  }
  async _persistUserIfCurrent(user) {
    if (user === this.currentUser) {
      return this.queue(() => this.directlyPersistUserIfSameUid(user));
    }
  }
  _notifyListenersIfCurrent(user) {
    if (user === this.currentUser) {
      this.notifyAuthListeners();
    }
  }
  _key() {
    return `${this.config.authDomain}:${this.config.apiKey}:${this.name}`;
  }
  _startProactiveRefresh() {
    this.isProactiveRefreshEnabled = true;
    if (this.currentUser) {
      this._currentUser._startProactiveRefresh();
    }
  }
  _stopProactiveRefresh() {
    this.isProactiveRefreshEnabled = false;
    if (this.currentUser) {
      this._currentUser._stopProactiveRefresh();
    }
  }
  get _currentUser() {
    return this.currentUser;
  }
  notifyAuthListeners() {
    if (!this._isInitialized || this._deleted) {
      return;
    }
    this.idTokenSubscription.next(this.currentUser);
    const currentUid = this.currentUser?.uid ?? null;
    if (this.lastNotifiedUid !== currentUid) {
      this.lastNotifiedUid = currentUid;
      this.authStateSubscription.next(this.currentUser);
    }
  }
  registerStateListener(subscription, nextOrObserver, error, completed) {
    if (this._deleted) {
      return () => {};
    }
    const cb = typeof nextOrObserver === "function" ? nextOrObserver : nextOrObserver.next.bind(nextOrObserver);
    let isUnsubscribed = false;
    const promise = this._isInitialized ? Promise.resolve() : this._initializationPromise;
    _assert(promise, this, "internal-error");
    promise.then(() => {
      if (isUnsubscribed) {
        return;
      }
      cb(this.currentUser);
    }).catch((err) => {
      if (isUnsubscribed) {
        return;
      }
      if (typeof nextOrObserver !== "function" && nextOrObserver.error) {
        nextOrObserver.error(err);
      } else if (error) {
        error(err);
      } else {
        throw err;
      }
    });
    if (typeof nextOrObserver === "function") {
      const unsubscribe = subscription.addObserver(nextOrObserver, error, completed);
      return () => {
        isUnsubscribed = true;
        unsubscribe();
      };
    } else {
      const unsubscribe = subscription.addObserver(nextOrObserver);
      return () => {
        isUnsubscribed = true;
        unsubscribe();
      };
    }
  }
  async directlySetCurrentUser(user, persistBeforeUpdatingState = false, skipPersistence = false) {
    const updateInMemoryState = () => {
      if (this.currentUser && this.currentUser !== user) {
        this._currentUser._stopProactiveRefresh();
      }
      if (user && this.isProactiveRefreshEnabled && !this._deleted) {
        user._startProactiveRefresh();
      }
      this.currentUser = user;
    };
    if (!persistBeforeUpdatingState || skipPersistence) {
      updateInMemoryState();
    }
    if (this.persistenceManager && !skipPersistence) {
      try {
        if (user) {
          await this.persistenceManager.setCurrentUser(user);
        } else {
          await this.persistenceManager.removeCurrentUser();
        }
      } catch (e) {
        const originalMessage = e?.message || String(e);
        const error = _errorWithCustomMessage(this, "internal-error", `An internal AuthError has occurred: ${originalMessage}`);
        error.customData = { originalError: e };
        throw error;
      }
    }
    if (persistBeforeUpdatingState && !skipPersistence) {
      if (this._deleted) {
        if (this.currentUser) {
          this._currentUser._stopProactiveRefresh();
        }
        return;
      }
      updateInMemoryState();
    }
  }
  queue(action) {
    this.operations = this.operations.then(action, action);
    return this.operations;
  }
  get assertedPersistence() {
    _assert(this.persistenceManager, this, "internal-error");
    return this.persistenceManager;
  }
  _logFramework(framework) {
    if (!framework || this.frameworks.includes(framework)) {
      return;
    }
    this.frameworks.push(framework);
    this.frameworks.sort();
    this.clientVersion = _getClientVersion(this.config.clientPlatform, this._getFrameworks());
  }
  _getFrameworks() {
    return this.frameworks;
  }
  async _getAdditionalHeaders() {
    const headers = {
      ["X-Client-Version"]: this.clientVersion
    };
    if (this.app.options.appId) {
      headers["X-Firebase-gmpid"] = this.app.options.appId;
    }
    const heartbeatsHeader = await this.heartbeatServiceProvider.getImmediate({
      optional: true
    })?.getHeartbeatsHeader();
    if (heartbeatsHeader) {
      headers["X-Firebase-Client"] = heartbeatsHeader;
    }
    const appCheckToken = await this._getAppCheckToken();
    if (appCheckToken) {
      headers["X-Firebase-AppCheck"] = appCheckToken;
    }
    return headers;
  }
  async _getAppCheckToken() {
    if (_isFirebaseServerApp(this.app) && this.app.settings.appCheckToken) {
      return this.app.settings.appCheckToken;
    }
    const appCheckTokenResult = await this.appCheckServiceProvider.getImmediate({ optional: true })?.getToken();
    if (appCheckTokenResult?.error) {
      _logWarn(`Error while retrieving App Check token: ${appCheckTokenResult.error}`);
    }
    return appCheckTokenResult?.token;
  }
}
function _castAuth(auth) {
  return getModularInstance(auth);
}

class Subscription {
  constructor(auth) {
    this.auth = auth;
    this.observer = null;
    this.addObserver = createSubscribe((observer) => this.observer = observer);
  }
  get next() {
    _assert(this.observer, this.auth, "internal-error");
    return this.observer.next.bind(this.observer);
  }
}
var externalJSProvider = {
  async loadJS() {
    throw new Error("Unable to load external scripts");
  },
  recaptchaV2Script: "",
  recaptchaEnterpriseScript: "",
  gapiScript: ""
};
function _setExternalJSProvider(p) {
  externalJSProvider = p;
}
function _loadJS(url) {
  return externalJSProvider.loadJS(url);
}
function _recaptchaEnterpriseScriptUrl() {
  return externalJSProvider.recaptchaEnterpriseScript;
}
function _gapiScriptUrl() {
  return externalJSProvider.gapiScript;
}
function _generateCallbackName(prefix) {
  return `__${prefix}${Math.floor(Math.random() * 1e6)}`;
}
class MockGreCAPTCHATopLevel {
  constructor() {
    this.enterprise = new MockGreCAPTCHA;
  }
  ready(callback) {
    callback();
  }
  execute(_siteKey, _options) {
    return Promise.resolve("token");
  }
  render(_container, _parameters) {
    return "";
  }
}

class MockGreCAPTCHA {
  ready(callback) {
    callback();
  }
  execute(_siteKey, _options) {
    return Promise.resolve("token");
  }
  render(_container, _parameters) {
    return "";
  }
}
var RECAPTCHA_ENTERPRISE_VERIFIER_TYPE = "recaptcha-enterprise";
var FAKE_TOKEN = "NO_RECAPTCHA";
var RECAPTCHA_ENTERPRISE_ONLOAD_CALLBACK_NAME = "onFirebaseAuthREInstanceReady";

class RecaptchaEnterpriseVerifier {
  constructor(authExtern) {
    this.type = RECAPTCHA_ENTERPRISE_VERIFIER_TYPE;
    this.auth = _castAuth(authExtern);
  }
  async verify(action = "verify", forceRefresh = false) {
    async function retrieveSiteKey(auth) {
      if (!forceRefresh) {
        if (auth.tenantId == null && auth._agentRecaptchaConfig != null) {
          return auth._agentRecaptchaConfig.siteKey;
        }
        if (auth.tenantId != null && auth._tenantRecaptchaConfigs[auth.tenantId] !== undefined) {
          return auth._tenantRecaptchaConfigs[auth.tenantId].siteKey;
        }
      }
      return new Promise(async (resolve, reject) => {
        getRecaptchaConfig(auth, {
          clientType: "CLIENT_TYPE_WEB",
          version: "RECAPTCHA_ENTERPRISE"
        }).then((response) => {
          if (response.recaptchaKey === undefined) {
            reject(new Error("recaptcha Enterprise site key undefined"));
          } else {
            const config = new RecaptchaConfig(response);
            if (auth.tenantId == null) {
              auth._agentRecaptchaConfig = config;
            } else {
              auth._tenantRecaptchaConfigs[auth.tenantId] = config;
            }
            return resolve(config.siteKey);
          }
        }).catch((error) => {
          reject(error);
        });
      });
    }
    function retrieveRecaptchaToken(siteKey, resolve, reject) {
      const grecaptcha = window.grecaptcha;
      if (isEnterprise(grecaptcha)) {
        grecaptcha.enterprise.ready(() => {
          grecaptcha.enterprise.execute(siteKey, { action }).then((token) => {
            resolve(token);
          }).catch(() => {
            resolve(FAKE_TOKEN);
          });
        });
      } else {
        reject(Error("No reCAPTCHA enterprise script loaded."));
      }
    }
    if (this.auth.settings.appVerificationDisabledForTesting) {
      const mockRecaptcha = new MockGreCAPTCHATopLevel;
      return mockRecaptcha.execute("siteKey", { action: "verify" });
    }
    return new Promise((resolve, reject) => {
      retrieveSiteKey(this.auth).then(async (siteKey) => {
        if (!forceRefresh && isEnterprise(window.grecaptcha) && RecaptchaEnterpriseVerifier.scriptInjectionDeferred) {
          await RecaptchaEnterpriseVerifier.scriptInjectionDeferred.promise;
          retrieveRecaptchaToken(siteKey, resolve, reject);
        } else {
          if (typeof window === "undefined") {
            reject(new Error("RecaptchaVerifier is only supported in browser"));
            return;
          }
          let url = _recaptchaEnterpriseScriptUrl();
          if (url.length !== 0) {
            url += siteKey + `&onload=${RECAPTCHA_ENTERPRISE_ONLOAD_CALLBACK_NAME}`;
          }
          RecaptchaEnterpriseVerifier.scriptInjectionDeferred = new Deferred;
          window[RECAPTCHA_ENTERPRISE_ONLOAD_CALLBACK_NAME] = () => {
            RecaptchaEnterpriseVerifier.scriptInjectionDeferred?.resolve();
          };
          _loadJS(url).then(() => RecaptchaEnterpriseVerifier.scriptInjectionDeferred?.promise).then(() => {
            retrieveRecaptchaToken(siteKey, resolve, reject);
          }).catch((error) => {
            reject(error);
          });
        }
      }).catch((error) => {
        reject(error);
      });
    });
  }
}
RecaptchaEnterpriseVerifier.scriptInjectionDeferred = null;
async function injectRecaptchaFields(auth, request, action, isCaptchaResp = false, isFakeToken = false) {
  const verifier = new RecaptchaEnterpriseVerifier(auth);
  let captchaResponse;
  if (isFakeToken) {
    captchaResponse = FAKE_TOKEN;
  } else {
    try {
      captchaResponse = await verifier.verify(action);
    } catch (error) {
      captchaResponse = await verifier.verify(action, true);
    }
  }
  const newRequest = { ...request };
  if (action === "mfaSmsEnrollment" || action === "mfaSmsSignIn") {
    if ("phoneEnrollmentInfo" in newRequest) {
      const phoneNumber = newRequest.phoneEnrollmentInfo.phoneNumber;
      const recaptchaToken = newRequest.phoneEnrollmentInfo.recaptchaToken;
      Object.assign(newRequest, {
        phoneEnrollmentInfo: {
          phoneNumber,
          recaptchaToken,
          captchaResponse,
          clientType: "CLIENT_TYPE_WEB",
          recaptchaVersion: "RECAPTCHA_ENTERPRISE"
        }
      });
    } else if ("phoneSignInInfo" in newRequest) {
      const recaptchaToken = newRequest.phoneSignInInfo.recaptchaToken;
      Object.assign(newRequest, {
        phoneSignInInfo: {
          recaptchaToken,
          captchaResponse,
          clientType: "CLIENT_TYPE_WEB",
          recaptchaVersion: "RECAPTCHA_ENTERPRISE"
        }
      });
    }
    return newRequest;
  }
  if (!isCaptchaResp) {
    Object.assign(newRequest, { captchaResponse });
  } else {
    Object.assign(newRequest, { captchaResp: captchaResponse });
  }
  Object.assign(newRequest, { clientType: "CLIENT_TYPE_WEB" });
  Object.assign(newRequest, {
    recaptchaVersion: "RECAPTCHA_ENTERPRISE"
  });
  return newRequest;
}
async function handleRecaptchaFlow(authInstance, request, actionName, actionMethod, recaptchaAuthProvider) {
  if (recaptchaAuthProvider === "EMAIL_PASSWORD_PROVIDER") {
    if (authInstance._getRecaptchaConfig()?.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")) {
      const requestWithRecaptcha = await injectRecaptchaFields(authInstance, request, actionName, actionName === "getOobCode");
      return actionMethod(authInstance, requestWithRecaptcha);
    } else {
      return actionMethod(authInstance, request).catch(async (error) => {
        if (error.code === `auth/${"missing-recaptcha-token"}`) {
          console.log(`${actionName} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);
          const requestWithRecaptcha = await injectRecaptchaFields(authInstance, request, actionName, actionName === "getOobCode");
          return actionMethod(authInstance, requestWithRecaptcha);
        } else {
          return Promise.reject(error);
        }
      });
    }
  } else if (recaptchaAuthProvider === "PHONE_PROVIDER") {
    if (authInstance._getRecaptchaConfig()?.isProviderEnabled("PHONE_PROVIDER")) {
      const requestWithRecaptcha = await injectRecaptchaFields(authInstance, request, actionName);
      return actionMethod(authInstance, requestWithRecaptcha).catch(async (error) => {
        if (authInstance._getRecaptchaConfig()?.getProviderEnforcementState("PHONE_PROVIDER") === "AUDIT") {
          if (error.code === `auth/${"missing-recaptcha-token"}` || error.code === `auth/${"invalid-app-credential"}`) {
            console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${actionName} flow.`);
            const requestWithRecaptchaFields = await injectRecaptchaFields(authInstance, request, actionName, false, true);
            return actionMethod(authInstance, requestWithRecaptchaFields);
          }
        }
        return Promise.reject(error);
      });
    } else {
      const requestWithRecaptchaFields = await injectRecaptchaFields(authInstance, request, actionName, false, true);
      return actionMethod(authInstance, requestWithRecaptchaFields);
    }
  } else {
    return Promise.reject(recaptchaAuthProvider + " provider is not supported.");
  }
}
async function _initializeRecaptchaConfig(auth) {
  const authInternal = _castAuth(auth);
  const response = await getRecaptchaConfig(authInternal, {
    clientType: "CLIENT_TYPE_WEB",
    version: "RECAPTCHA_ENTERPRISE"
  });
  const config = new RecaptchaConfig(response);
  if (authInternal.tenantId == null) {
    authInternal._agentRecaptchaConfig = config;
  } else {
    authInternal._tenantRecaptchaConfigs[authInternal.tenantId] = config;
  }
  if (config.isAnyProviderEnabled()) {
    const verifier = new RecaptchaEnterpriseVerifier(authInternal);
    verifier.verify().catch(() => {});
  }
}
function initializeAuth(app, deps) {
  const provider = _getProvider(app, "auth");
  if (provider.isInitialized()) {
    const auth = provider.getImmediate();
    const initialOptions = provider.getOptions();
    if (deepEqual(initialOptions, deps ?? {})) {
      return auth;
    } else {
      _fail(auth, "already-initialized");
    }
  }
  const auth = provider.initialize({ options: deps });
  return auth;
}
function _initializeAuthInstance(auth, deps) {
  const persistence = deps?.persistence || [];
  const hierarchy = (Array.isArray(persistence) ? persistence : [persistence]).map(_getInstance);
  if (deps?.errorMap) {
    auth._updateErrorMap(deps.errorMap);
  }
  auth._initializeWithPersistence(hierarchy, deps?.popupRedirectResolver);
}
function connectAuthEmulator(auth, url, options) {
  const authInternal = _castAuth(auth);
  _assert(/^https?:\/\//.test(url), authInternal, "invalid-emulator-scheme");
  const disableWarnings = !!options?.disableWarnings;
  const protocol = extractProtocol(url);
  const { host, port } = extractHostAndPort(url);
  const portStr = port === null ? "" : `:${port}`;
  const emulator = { url: `${protocol}//${host}${portStr}/` };
  const emulatorConfig = Object.freeze({
    host,
    port,
    protocol: protocol.replace(":", ""),
    options: Object.freeze({ disableWarnings })
  });
  if (!authInternal._canInitEmulator) {
    _assert(authInternal.config.emulator && authInternal.emulatorConfig, authInternal, "emulator-config-failed");
    _assert(deepEqual(emulator, authInternal.config.emulator) && deepEqual(emulatorConfig, authInternal.emulatorConfig), authInternal, "emulator-config-failed");
    return;
  }
  authInternal.config.emulator = emulator;
  authInternal.emulatorConfig = emulatorConfig;
  authInternal.settings.appVerificationDisabledForTesting = true;
  if (isCloudWorkstation(host)) {
    pingServer(`${protocol}//${host}${portStr}`);
  } else if (!disableWarnings) {
    emitEmulatorWarning();
  }
}
function extractProtocol(url) {
  const protocolEnd = url.indexOf(":");
  return protocolEnd < 0 ? "" : url.substr(0, protocolEnd + 1);
}
function extractHostAndPort(url) {
  const protocol = extractProtocol(url);
  const authority = /(\/\/)?([^?#/]+)/.exec(url.substr(protocol.length));
  if (!authority) {
    return { host: "", port: null };
  }
  const hostAndPort = authority[2].split("@").pop() || "";
  const bracketedIPv6 = /^(\[[^\]]+\])(:|$)/.exec(hostAndPort);
  if (bracketedIPv6) {
    const host = bracketedIPv6[1];
    return { host, port: parsePort(hostAndPort.substr(host.length + 1)) };
  } else {
    const [host, port] = hostAndPort.split(":");
    return { host, port: parsePort(port) };
  }
}
function parsePort(portStr) {
  if (!portStr) {
    return null;
  }
  const port = Number(portStr);
  if (isNaN(port)) {
    return null;
  }
  return port;
}
function emitEmulatorWarning() {
  function attachBanner() {
    const el = document.createElement("p");
    const sty = el.style;
    el.innerText = "Running in emulator mode. Do not use with production credentials.";
    sty.position = "fixed";
    sty.width = "100%";
    sty.backgroundColor = "#ffffff";
    sty.border = ".1em solid #000000";
    sty.color = "#b50000";
    sty.bottom = "0px";
    sty.left = "0px";
    sty.margin = "0px";
    sty.zIndex = "10000";
    sty.textAlign = "center";
    el.classList.add("firebase-emulator-warning");
    document.body.appendChild(el);
  }
  if (typeof console !== "undefined" && typeof console.info === "function") {
    console.info("WARNING: You are using the Auth Emulator," + " which is intended for local testing only.  Do not use with" + " production credentials.");
  }
  if (typeof window !== "undefined" && typeof document !== "undefined") {
    if (document.readyState === "loading") {
      window.addEventListener("DOMContentLoaded", attachBanner);
    } else {
      attachBanner();
    }
  }
}

class AuthCredential {
  constructor(providerId, signInMethod) {
    this.providerId = providerId;
    this.signInMethod = signInMethod;
  }
  toJSON() {
    return debugFail("not implemented");
  }
  _getIdTokenResponse(_auth) {
    return debugFail("not implemented");
  }
  _linkToIdToken(_auth, _idToken) {
    return debugFail("not implemented");
  }
  _getReauthenticationResolver(_auth) {
    return debugFail("not implemented");
  }
}
async function linkEmailPassword(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:signUp", request);
}
async function signInWithPassword(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPassword", _addTidIfNecessary(auth, request));
}
async function sendOobCode(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:sendOobCode", _addTidIfNecessary(auth, request));
}
async function sendEmailVerification$1(auth, request) {
  return sendOobCode(auth, request);
}
async function sendPasswordResetEmail$1(auth, request) {
  return sendOobCode(auth, request);
}
async function signInWithEmailLink$1(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(auth, request));
}
async function signInWithEmailLinkForLinking(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithEmailLink", _addTidIfNecessary(auth, request));
}

class EmailAuthCredential extends AuthCredential {
  constructor(_email, _password, signInMethod, _tenantId = null) {
    super("password", signInMethod);
    this._email = _email;
    this._password = _password;
    this._tenantId = _tenantId;
  }
  static _fromEmailAndPassword(email, password) {
    return new EmailAuthCredential(email, password, "password");
  }
  static _fromEmailAndCode(email, oobCode, tenantId = null) {
    return new EmailAuthCredential(email, oobCode, "emailLink", tenantId);
  }
  toJSON() {
    return {
      email: this._email,
      password: this._password,
      signInMethod: this.signInMethod,
      tenantId: this._tenantId
    };
  }
  static fromJSON(json) {
    const obj = typeof json === "string" ? JSON.parse(json) : json;
    if (obj?.email && obj?.password) {
      if (obj.signInMethod === "password") {
        return this._fromEmailAndPassword(obj.email, obj.password);
      } else if (obj.signInMethod === "emailLink") {
        return this._fromEmailAndCode(obj.email, obj.password, obj.tenantId);
      }
    }
    return null;
  }
  async _getIdTokenResponse(auth) {
    switch (this.signInMethod) {
      case "password":
        const request = {
          returnSecureToken: true,
          email: this._email,
          password: this._password,
          clientType: "CLIENT_TYPE_WEB"
        };
        return handleRecaptchaFlow(auth, request, "signInWithPassword", signInWithPassword, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return signInWithEmailLink$1(auth, {
          email: this._email,
          oobCode: this._password
        });
      default:
        _fail(auth, "internal-error");
    }
  }
  async _linkToIdToken(auth, idToken) {
    switch (this.signInMethod) {
      case "password":
        const request = {
          idToken,
          returnSecureToken: true,
          email: this._email,
          password: this._password,
          clientType: "CLIENT_TYPE_WEB"
        };
        return handleRecaptchaFlow(auth, request, "signUpPassword", linkEmailPassword, "EMAIL_PASSWORD_PROVIDER");
      case "emailLink":
        return signInWithEmailLinkForLinking(auth, {
          idToken,
          email: this._email,
          oobCode: this._password
        });
      default:
        _fail(auth, "internal-error");
    }
  }
  _getReauthenticationResolver(auth) {
    return this._getIdTokenResponse(auth);
  }
}
async function signInWithIdp(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithIdp", _addTidIfNecessary(auth, request));
}
var IDP_REQUEST_URI$1 = "http://localhost";

class OAuthCredential extends AuthCredential {
  constructor() {
    super(...arguments);
    this.pendingToken = null;
  }
  static _fromParams(params) {
    const cred = new OAuthCredential(params.providerId, params.signInMethod);
    if (params.idToken || params.accessToken) {
      if (params.idToken) {
        cred.idToken = params.idToken;
      }
      if (params.accessToken) {
        cred.accessToken = params.accessToken;
      }
      if (params.nonce && !params.pendingToken) {
        cred.nonce = params.nonce;
      }
      if (params.pendingToken) {
        cred.pendingToken = params.pendingToken;
      }
    } else if (params.oauthToken && params.oauthTokenSecret) {
      cred.accessToken = params.oauthToken;
      cred.secret = params.oauthTokenSecret;
    } else {
      _fail("argument-error");
    }
    return cred;
  }
  toJSON() {
    return {
      idToken: this.idToken,
      accessToken: this.accessToken,
      secret: this.secret,
      nonce: this.nonce,
      pendingToken: this.pendingToken,
      providerId: this.providerId,
      signInMethod: this.signInMethod
    };
  }
  static fromJSON(json) {
    const obj = typeof json === "string" ? JSON.parse(json) : json;
    const { providerId, signInMethod, ...rest } = obj;
    if (!providerId || !signInMethod) {
      return null;
    }
    const cred = new OAuthCredential(providerId, signInMethod);
    cred.idToken = rest.idToken || undefined;
    cred.accessToken = rest.accessToken || undefined;
    cred.secret = rest.secret;
    cred.nonce = rest.nonce;
    cred.pendingToken = rest.pendingToken || null;
    return cred;
  }
  _getIdTokenResponse(auth) {
    const request = this.buildRequest();
    return signInWithIdp(auth, request);
  }
  _linkToIdToken(auth, idToken) {
    const request = this.buildRequest();
    request.idToken = idToken;
    return signInWithIdp(auth, request);
  }
  _getReauthenticationResolver(auth) {
    const request = this.buildRequest();
    request.autoCreate = false;
    return signInWithIdp(auth, request);
  }
  buildRequest() {
    const request = {
      requestUri: IDP_REQUEST_URI$1,
      returnSecureToken: true
    };
    if (this.pendingToken) {
      request.pendingToken = this.pendingToken;
    } else {
      const postBody = {};
      if (this.idToken) {
        postBody["id_token"] = this.idToken;
      }
      if (this.accessToken) {
        postBody["access_token"] = this.accessToken;
      }
      if (this.secret) {
        postBody["oauth_token_secret"] = this.secret;
      }
      postBody["providerId"] = this.providerId;
      if (this.nonce && !this.pendingToken) {
        postBody["nonce"] = this.nonce;
      }
      request.postBody = querystring(postBody);
    }
    return request;
  }
}
async function sendPhoneVerificationCode(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:sendVerificationCode", _addTidIfNecessary(auth, request));
}
async function signInWithPhoneNumber$1(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, request));
}
async function linkWithPhoneNumber$1(auth, request) {
  const response = await _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, request));
  if (response.temporaryProof) {
    throw _makeTaggedError(auth, "account-exists-with-different-credential", response);
  }
  return response;
}
var VERIFY_PHONE_NUMBER_FOR_EXISTING_ERROR_MAP_ = {
  ["USER_NOT_FOUND"]: "user-not-found"
};
async function verifyPhoneNumberForExisting(auth, request) {
  const apiRequest = {
    ...request,
    operation: "REAUTH"
  };
  return _performSignInRequest(auth, "POST", "/v1/accounts:signInWithPhoneNumber", _addTidIfNecessary(auth, apiRequest), VERIFY_PHONE_NUMBER_FOR_EXISTING_ERROR_MAP_);
}

class PhoneAuthCredential extends AuthCredential {
  constructor(params) {
    super("phone", "phone");
    this.params = params;
  }
  static _fromVerification(verificationId, verificationCode) {
    return new PhoneAuthCredential({ verificationId, verificationCode });
  }
  static _fromTokenResponse(phoneNumber, temporaryProof) {
    return new PhoneAuthCredential({ phoneNumber, temporaryProof });
  }
  _getIdTokenResponse(auth) {
    return signInWithPhoneNumber$1(auth, this._makeVerificationRequest());
  }
  _linkToIdToken(auth, idToken) {
    return linkWithPhoneNumber$1(auth, {
      idToken,
      ...this._makeVerificationRequest()
    });
  }
  _getReauthenticationResolver(auth) {
    return verifyPhoneNumberForExisting(auth, this._makeVerificationRequest());
  }
  _makeVerificationRequest() {
    const { temporaryProof, phoneNumber, verificationId, verificationCode } = this.params;
    if (temporaryProof && phoneNumber) {
      return { temporaryProof, phoneNumber };
    }
    return {
      sessionInfo: verificationId,
      code: verificationCode
    };
  }
  toJSON() {
    const obj = {
      providerId: this.providerId
    };
    if (this.params.phoneNumber) {
      obj.phoneNumber = this.params.phoneNumber;
    }
    if (this.params.temporaryProof) {
      obj.temporaryProof = this.params.temporaryProof;
    }
    if (this.params.verificationCode) {
      obj.verificationCode = this.params.verificationCode;
    }
    if (this.params.verificationId) {
      obj.verificationId = this.params.verificationId;
    }
    return obj;
  }
  static fromJSON(json) {
    if (typeof json === "string") {
      json = JSON.parse(json);
    }
    const { verificationId, verificationCode, phoneNumber, temporaryProof } = json;
    if (!verificationCode && !verificationId && !phoneNumber && !temporaryProof) {
      return null;
    }
    return new PhoneAuthCredential({
      verificationId,
      verificationCode,
      phoneNumber,
      temporaryProof
    });
  }
}
function parseMode(mode) {
  switch (mode) {
    case "recoverEmail":
      return "RECOVER_EMAIL";
    case "resetPassword":
      return "PASSWORD_RESET";
    case "signIn":
      return "EMAIL_SIGNIN";
    case "verifyEmail":
      return "VERIFY_EMAIL";
    case "verifyAndChangeEmail":
      return "VERIFY_AND_CHANGE_EMAIL";
    case "revertSecondFactorAddition":
      return "REVERT_SECOND_FACTOR_ADDITION";
    default:
      return null;
  }
}
function parseDeepLink(url) {
  const link = querystringDecode(extractQuerystring(url))["link"];
  const doubleDeepLink = link ? querystringDecode(extractQuerystring(link))["deep_link_id"] : null;
  const iOSDeepLink = querystringDecode(extractQuerystring(url))["deep_link_id"];
  const iOSDoubleDeepLink = iOSDeepLink ? querystringDecode(extractQuerystring(iOSDeepLink))["link"] : null;
  return iOSDoubleDeepLink || iOSDeepLink || doubleDeepLink || link || url;
}

class ActionCodeURL {
  constructor(actionLink) {
    const searchParams = querystringDecode(extractQuerystring(actionLink));
    const apiKey = searchParams["apiKey"] ?? null;
    const code = searchParams["oobCode"] ?? null;
    const operation = parseMode(searchParams["mode"] ?? null);
    _assert(apiKey && code && operation, "argument-error");
    this.apiKey = apiKey;
    this.operation = operation;
    this.code = code;
    this.continueUrl = searchParams["continueUrl"] ?? null;
    this.languageCode = searchParams["lang"] ?? null;
    this.tenantId = searchParams["tenantId"] ?? null;
  }
  static parseLink(link) {
    const actionLink = parseDeepLink(link);
    try {
      return new ActionCodeURL(actionLink);
    } catch {
      return null;
    }
  }
}
class EmailAuthProvider {
  constructor() {
    this.providerId = EmailAuthProvider.PROVIDER_ID;
  }
  static credential(email, password) {
    return EmailAuthCredential._fromEmailAndPassword(email, password);
  }
  static credentialWithLink(email, emailLink) {
    const actionCodeUrl = ActionCodeURL.parseLink(emailLink);
    _assert(actionCodeUrl, "argument-error");
    return EmailAuthCredential._fromEmailAndCode(email, actionCodeUrl.code, actionCodeUrl.tenantId);
  }
}
EmailAuthProvider.PROVIDER_ID = "password";
EmailAuthProvider.EMAIL_PASSWORD_SIGN_IN_METHOD = "password";
EmailAuthProvider.EMAIL_LINK_SIGN_IN_METHOD = "emailLink";

class FederatedAuthProvider {
  constructor(providerId) {
    this.providerId = providerId;
    this.defaultLanguageCode = null;
    this.customParameters = {};
  }
  setDefaultLanguage(languageCode) {
    this.defaultLanguageCode = languageCode;
  }
  setCustomParameters(customOAuthParameters) {
    this.customParameters = customOAuthParameters;
    return this;
  }
  getCustomParameters() {
    return this.customParameters;
  }
}

class BaseOAuthProvider extends FederatedAuthProvider {
  constructor() {
    super(...arguments);
    this.scopes = [];
  }
  addScope(scope) {
    if (!this.scopes.includes(scope)) {
      this.scopes.push(scope);
    }
    return this;
  }
  getScopes() {
    return [...this.scopes];
  }
}
class FacebookAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("facebook.com");
  }
  static credential(accessToken) {
    return OAuthCredential._fromParams({
      providerId: FacebookAuthProvider.PROVIDER_ID,
      signInMethod: FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD,
      accessToken
    });
  }
  static credentialFromResult(userCredential) {
    return FacebookAuthProvider.credentialFromTaggedObject(userCredential);
  }
  static credentialFromError(error) {
    return FacebookAuthProvider.credentialFromTaggedObject(error.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
    if (!tokenResponse || !("oauthAccessToken" in tokenResponse)) {
      return null;
    }
    if (!tokenResponse.oauthAccessToken) {
      return null;
    }
    try {
      return FacebookAuthProvider.credential(tokenResponse.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
FacebookAuthProvider.FACEBOOK_SIGN_IN_METHOD = "facebook.com";
FacebookAuthProvider.PROVIDER_ID = "facebook.com";

class GoogleAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("google.com");
    this.addScope("profile");
  }
  static credential(idToken, accessToken) {
    return OAuthCredential._fromParams({
      providerId: GoogleAuthProvider.PROVIDER_ID,
      signInMethod: GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD,
      idToken,
      accessToken
    });
  }
  static credentialFromResult(userCredential) {
    return GoogleAuthProvider.credentialFromTaggedObject(userCredential);
  }
  static credentialFromError(error) {
    return GoogleAuthProvider.credentialFromTaggedObject(error.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
    if (!tokenResponse) {
      return null;
    }
    const { oauthIdToken, oauthAccessToken } = tokenResponse;
    if (!oauthIdToken && !oauthAccessToken) {
      return null;
    }
    try {
      return GoogleAuthProvider.credential(oauthIdToken, oauthAccessToken);
    } catch {
      return null;
    }
  }
}
GoogleAuthProvider.GOOGLE_SIGN_IN_METHOD = "google.com";
GoogleAuthProvider.PROVIDER_ID = "google.com";

class GithubAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("github.com");
  }
  static credential(accessToken) {
    return OAuthCredential._fromParams({
      providerId: GithubAuthProvider.PROVIDER_ID,
      signInMethod: GithubAuthProvider.GITHUB_SIGN_IN_METHOD,
      accessToken
    });
  }
  static credentialFromResult(userCredential) {
    return GithubAuthProvider.credentialFromTaggedObject(userCredential);
  }
  static credentialFromError(error) {
    return GithubAuthProvider.credentialFromTaggedObject(error.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
    if (!tokenResponse || !("oauthAccessToken" in tokenResponse)) {
      return null;
    }
    if (!tokenResponse.oauthAccessToken) {
      return null;
    }
    try {
      return GithubAuthProvider.credential(tokenResponse.oauthAccessToken);
    } catch {
      return null;
    }
  }
}
GithubAuthProvider.GITHUB_SIGN_IN_METHOD = "github.com";
GithubAuthProvider.PROVIDER_ID = "github.com";
class TwitterAuthProvider extends BaseOAuthProvider {
  constructor() {
    super("twitter.com");
  }
  static credential(token, secret) {
    return OAuthCredential._fromParams({
      providerId: TwitterAuthProvider.PROVIDER_ID,
      signInMethod: TwitterAuthProvider.TWITTER_SIGN_IN_METHOD,
      oauthToken: token,
      oauthTokenSecret: secret
    });
  }
  static credentialFromResult(userCredential) {
    return TwitterAuthProvider.credentialFromTaggedObject(userCredential);
  }
  static credentialFromError(error) {
    return TwitterAuthProvider.credentialFromTaggedObject(error.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
    if (!tokenResponse) {
      return null;
    }
    const { oauthAccessToken, oauthTokenSecret } = tokenResponse;
    if (!oauthAccessToken || !oauthTokenSecret) {
      return null;
    }
    try {
      return TwitterAuthProvider.credential(oauthAccessToken, oauthTokenSecret);
    } catch {
      return null;
    }
  }
}
TwitterAuthProvider.TWITTER_SIGN_IN_METHOD = "twitter.com";
TwitterAuthProvider.PROVIDER_ID = "twitter.com";
async function signUp(auth, request) {
  return _performSignInRequest(auth, "POST", "/v1/accounts:signUp", _addTidIfNecessary(auth, request));
}

class UserCredentialImpl {
  constructor(params) {
    this.user = params.user;
    this.providerId = params.providerId;
    this._tokenResponse = params._tokenResponse;
    this.operationType = params.operationType;
  }
  static async _fromIdTokenResponse(auth, operationType, idTokenResponse, isAnonymous = false) {
    const user = await UserImpl._fromIdTokenResponse(auth, idTokenResponse, isAnonymous);
    const providerId = providerIdForResponse(idTokenResponse);
    const userCred = new UserCredentialImpl({
      user,
      providerId,
      _tokenResponse: idTokenResponse,
      operationType
    });
    return userCred;
  }
  static async _forOperation(user, operationType, response) {
    await user._updateTokensIfNecessary(response, true);
    const providerId = providerIdForResponse(response);
    return new UserCredentialImpl({
      user,
      providerId,
      _tokenResponse: response,
      operationType
    });
  }
}
function providerIdForResponse(response) {
  if (response.providerId) {
    return response.providerId;
  }
  if ("phoneNumber" in response) {
    return "phone";
  }
  return null;
}
async function signInAnonymously(auth) {
  if (_isFirebaseServerApp(auth.app)) {
    return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
  }
  const authInternal = _castAuth(auth);
  await authInternal._initializationPromise;
  if (authInternal.currentUser?.isAnonymous) {
    return new UserCredentialImpl({
      user: authInternal.currentUser,
      providerId: null,
      operationType: "signIn"
    });
  }
  const response = await signUp(authInternal, {
    returnSecureToken: true
  });
  const userCredential = await UserCredentialImpl._fromIdTokenResponse(authInternal, "signIn", response, true);
  await authInternal._updateCurrentUser(userCredential.user);
  return userCredential;
}

class MultiFactorError extends FirebaseError {
  constructor(auth, error, operationType, user) {
    super(error.code, error.message);
    this.operationType = operationType;
    this.user = user;
    Object.setPrototypeOf(this, MultiFactorError.prototype);
    this.customData = {
      appName: auth.name,
      tenantId: auth.tenantId ?? undefined,
      _serverResponse: error.customData._serverResponse,
      operationType
    };
  }
  static _fromErrorAndOperation(auth, error, operationType, user) {
    return new MultiFactorError(auth, error, operationType, user);
  }
}
function _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential, user) {
  const idTokenProvider = operationType === "reauthenticate" ? credential._getReauthenticationResolver(auth) : credential._getIdTokenResponse(auth);
  return idTokenProvider.catch((error) => {
    if (error.code === `auth/${"multi-factor-auth-required"}`) {
      throw MultiFactorError._fromErrorAndOperation(auth, error, operationType, user);
    }
    throw error;
  });
}
function providerDataAsNames(providerData) {
  return new Set(providerData.map(({ providerId }) => providerId).filter((pid) => !!pid));
}
async function _link$1(user, credential, bypassAuthState = false) {
  const response = await _logoutIfInvalidated(user, credential._linkToIdToken(user.auth, await user.getIdToken()), bypassAuthState);
  return UserCredentialImpl._forOperation(user, "link", response);
}
async function _assertLinkedStatus(expected, user, provider) {
  await _reloadWithoutSaving(user);
  const providerIds = providerDataAsNames(user.providerData);
  const code = expected === false ? "provider-already-linked" : "no-such-provider";
  _assert(providerIds.has(provider) === expected, user.auth, code);
}
async function _reauthenticate(user, credential, bypassAuthState = false) {
  const { auth } = user;
  if (_isFirebaseServerApp(auth.app)) {
    return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
  }
  const operationType = "reauthenticate";
  try {
    const response = await _logoutIfInvalidated(user, _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential, user), bypassAuthState);
    _assert(response.idToken, auth, "internal-error");
    const parsed = _parseToken(response.idToken);
    _assert(parsed, auth, "internal-error");
    const { sub: localId } = parsed;
    _assert(user.uid === localId, auth, "user-mismatch");
    return UserCredentialImpl._forOperation(user, operationType, response);
  } catch (e) {
    if (e?.code === `auth/${"user-not-found"}`) {
      _fail(auth, "user-mismatch");
    }
    throw e;
  }
}
async function _signInWithCredential(auth, credential, bypassAuthState = false) {
  if (_isFirebaseServerApp(auth.app)) {
    return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
  }
  const operationType = "signIn";
  const response = await _processCredentialSavingMfaContextIfNecessary(auth, operationType, credential);
  const userCredential = await UserCredentialImpl._fromIdTokenResponse(auth, operationType, response);
  if (!bypassAuthState) {
    await auth._updateCurrentUser(userCredential.user);
  }
  return userCredential;
}
async function signInWithCredential(auth, credential) {
  return _signInWithCredential(_castAuth(auth), credential);
}
async function linkWithCredential(user, credential) {
  const userInternal = getModularInstance(user);
  await _assertLinkedStatus(false, userInternal, credential.providerId);
  return _link$1(userInternal, credential);
}
async function reauthenticateWithCredential(user, credential) {
  return _reauthenticate(getModularInstance(user), credential);
}
function _setActionCodeSettingsOnRequest(auth, request, actionCodeSettings) {
  _assert(actionCodeSettings.url?.length > 0, auth, "invalid-continue-uri");
  _assert(typeof actionCodeSettings.dynamicLinkDomain === "undefined" || actionCodeSettings.dynamicLinkDomain.length > 0, auth, "invalid-dynamic-link-domain");
  _assert(typeof actionCodeSettings.linkDomain === "undefined" || actionCodeSettings.linkDomain.length > 0, auth, "invalid-hosting-link-domain");
  request.continueUrl = actionCodeSettings.url;
  request.dynamicLinkDomain = actionCodeSettings.dynamicLinkDomain;
  request.linkDomain = actionCodeSettings.linkDomain;
  request.canHandleCodeInApp = actionCodeSettings.handleCodeInApp;
  if (actionCodeSettings.iOS) {
    _assert(actionCodeSettings.iOS.bundleId.length > 0, auth, "missing-ios-bundle-id");
    request.iOSBundleId = actionCodeSettings.iOS.bundleId;
  }
  if (actionCodeSettings.android) {
    _assert(actionCodeSettings.android.packageName.length > 0, auth, "missing-android-pkg-name");
    request.androidInstallApp = actionCodeSettings.android.installApp;
    request.androidMinimumVersionCode = actionCodeSettings.android.minimumVersion;
    request.androidPackageName = actionCodeSettings.android.packageName;
  }
}
async function sendPasswordResetEmail(auth, email, actionCodeSettings) {
  const authInternal = _castAuth(auth);
  const request = {
    requestType: "PASSWORD_RESET",
    email,
    clientType: "CLIENT_TYPE_WEB"
  };
  if (actionCodeSettings) {
    _setActionCodeSettingsOnRequest(authInternal, request, actionCodeSettings);
  }
  await handleRecaptchaFlow(authInternal, request, "getOobCode", sendPasswordResetEmail$1, "EMAIL_PASSWORD_PROVIDER");
}
async function sendEmailVerification(user, actionCodeSettings) {
  const userInternal = getModularInstance(user);
  const idToken = await user.getIdToken();
  const request = {
    requestType: "VERIFY_EMAIL",
    idToken
  };
  if (actionCodeSettings) {
    _setActionCodeSettingsOnRequest(userInternal.auth, request, actionCodeSettings);
  }
  const { email } = await sendEmailVerification$1(userInternal.auth, request);
  if (email !== user.email) {
    await user.reload();
  }
}
async function updateProfile$1(auth, request) {
  return _performApiRequest(auth, "POST", "/v1/accounts:update", request);
}
async function updateProfile(user, profile) {
  const { displayName, photoURL: photoUrl } = profile;
  if (displayName === undefined && photoUrl === undefined) {
    return;
  }
  const userInternal = getModularInstance(user);
  const idToken = await userInternal.getIdToken();
  const profileRequest = {
    idToken,
    displayName,
    photoUrl,
    returnSecureToken: true
  };
  const response = await _logoutIfInvalidated(userInternal, updateProfile$1(userInternal.auth, profileRequest));
  userInternal.displayName = response.displayName || null;
  userInternal.photoURL = response.photoUrl || null;
  const passwordProvider = userInternal.providerData.find(({ providerId }) => providerId === "password");
  if (passwordProvider) {
    passwordProvider.displayName = userInternal.displayName;
    passwordProvider.photoURL = userInternal.photoURL;
  }
  await userInternal._updateTokensIfNecessary(response);
}
function onIdTokenChanged(auth, nextOrObserver, error, completed) {
  return getModularInstance(auth).onIdTokenChanged(nextOrObserver, error, completed);
}
function beforeAuthStateChanged(auth, callback, onAbort) {
  return getModularInstance(auth).beforeAuthStateChanged(callback, onAbort);
}
function signOut(auth) {
  return getModularInstance(auth).signOut();
}
async function deleteUser(user) {
  return getModularInstance(user).delete();
}
function startEnrollPhoneMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(auth, request));
}
function finalizeEnrollPhoneMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(auth, request));
}
function startEnrollTotpMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:start", _addTidIfNecessary(auth, request));
}
function finalizeEnrollTotpMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaEnrollment:finalize", _addTidIfNecessary(auth, request));
}
var multiFactorUserCache = new WeakMap;
var STORAGE_AVAILABLE_KEY = "__sak";

class BrowserPersistenceClass {
  constructor(storageRetriever, type) {
    this.storageRetriever = storageRetriever;
    this.type = type;
  }
  _isAvailable() {
    try {
      if (!this.storage) {
        return Promise.resolve(false);
      }
      this.storage.setItem(STORAGE_AVAILABLE_KEY, "1");
      this.storage.removeItem(STORAGE_AVAILABLE_KEY);
      return Promise.resolve(true);
    } catch {
      return Promise.resolve(false);
    }
  }
  _set(key, value) {
    this.storage.setItem(key, JSON.stringify(value));
    return Promise.resolve();
  }
  _get(key) {
    const json = this.storage.getItem(key);
    return Promise.resolve(json ? JSON.parse(json) : null);
  }
  _remove(key) {
    this.storage.removeItem(key);
    return Promise.resolve();
  }
  get storage() {
    return this.storageRetriever();
  }
}
var _POLLING_INTERVAL_MS$1 = 1000;
var IE10_LOCAL_STORAGE_SYNC_DELAY = 10;

class BrowserLocalPersistence extends BrowserPersistenceClass {
  constructor() {
    super(() => window.localStorage, "LOCAL");
    this.boundEventHandler = (event, poll) => this.onStorageEvent(event, poll);
    this.listeners = {};
    this.localCache = {};
    this.pollTimer = null;
    this.fallbackToPolling = _isMobileBrowser();
    this._shouldAllowMigration = true;
  }
  forAllChangedKeys(cb) {
    for (const key of Object.keys(this.listeners)) {
      const newValue = this.storage.getItem(key);
      const oldValue = this.localCache[key];
      if (newValue !== oldValue) {
        cb(key, oldValue, newValue);
      }
    }
  }
  onStorageEvent(event, poll = false) {
    if (!event.key) {
      this.forAllChangedKeys((key, _oldValue, newValue) => {
        this.notifyListeners(key, newValue);
      });
      return;
    }
    const key = event.key;
    if (poll) {
      this.detachListener();
    } else {
      this.stopPolling();
    }
    const triggerListeners = () => {
      const storedValue = this.storage.getItem(key);
      if (!poll && this.localCache[key] === storedValue) {
        return;
      }
      this.notifyListeners(key, storedValue);
    };
    const storedValue = this.storage.getItem(key);
    if (_isIE10() && storedValue !== event.newValue && event.newValue !== event.oldValue) {
      setTimeout(triggerListeners, IE10_LOCAL_STORAGE_SYNC_DELAY);
    } else {
      triggerListeners();
    }
  }
  notifyListeners(key, value) {
    this.localCache[key] = value;
    const listeners = this.listeners[key];
    if (listeners) {
      for (const listener of Array.from(listeners)) {
        listener(value ? JSON.parse(value) : value);
      }
    }
  }
  startPolling() {
    this.stopPolling();
    this.pollTimer = setInterval(() => {
      this.forAllChangedKeys((key, oldValue, newValue) => {
        this.onStorageEvent(new StorageEvent("storage", {
          key,
          oldValue,
          newValue
        }), true);
      });
    }, _POLLING_INTERVAL_MS$1);
  }
  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }
  attachListener() {
    window.addEventListener("storage", this.boundEventHandler);
  }
  detachListener() {
    window.removeEventListener("storage", this.boundEventHandler);
  }
  _addListener(key, listener) {
    if (Object.keys(this.listeners).length === 0) {
      if (this.fallbackToPolling) {
        this.startPolling();
      } else {
        this.attachListener();
      }
    }
    if (!this.listeners[key]) {
      this.listeners[key] = new Set;
      this.localCache[key] = this.storage.getItem(key);
    }
    this.listeners[key].add(listener);
  }
  _removeListener(key, listener) {
    if (this.listeners[key]) {
      this.listeners[key].delete(listener);
      if (this.listeners[key].size === 0) {
        delete this.listeners[key];
      }
    }
    if (Object.keys(this.listeners).length === 0) {
      this.detachListener();
      this.stopPolling();
    }
  }
  async _set(key, value) {
    await super._set(key, value);
    this.localCache[key] = JSON.stringify(value);
  }
  async _get(key) {
    const value = await super._get(key);
    this.localCache[key] = JSON.stringify(value);
    return value;
  }
  async _remove(key) {
    await super._remove(key);
    delete this.localCache[key];
  }
}
BrowserLocalPersistence.type = "LOCAL";
var browserLocalPersistence = BrowserLocalPersistence;
var POLLING_INTERVAL_MS = 1000;
function getDocumentCookie(name) {
  const escapedName = name.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&");
  const matcher = RegExp(`${escapedName}=([^;]+)`);
  return document.cookie.match(matcher)?.[1] ?? null;
}
function getCookieName(key) {
  const isDevMode = window.location.protocol === "http:";
  return `${isDevMode ? "__dev_" : "__HOST-"}FIREBASE_${key.split(":")[3]}`;
}

class CookiePersistence {
  constructor() {
    this.type = "COOKIE";
    this.listenerUnsubscribes = new Map;
  }
  _getFinalTarget(originalUrl) {
    if (typeof window === undefined) {
      return originalUrl;
    }
    const url = new URL(`${window.location.origin}/__cookies__`);
    url.searchParams.set("finalTarget", originalUrl);
    return url;
  }
  async _isAvailable() {
    if (typeof isSecureContext === "boolean" && !isSecureContext) {
      return false;
    }
    if (typeof navigator === "undefined" || typeof document === "undefined") {
      return false;
    }
    return navigator.cookieEnabled ?? true;
  }
  async _set(_key, _value) {
    return;
  }
  async _get(key) {
    if (!this._isAvailable()) {
      return null;
    }
    const name = getCookieName(key);
    if (window.cookieStore) {
      const cookie = await window.cookieStore.get(name);
      return cookie?.value;
    }
    return getDocumentCookie(name);
  }
  async _remove(key) {
    if (!this._isAvailable()) {
      return;
    }
    const existingValue = await this._get(key);
    if (!existingValue) {
      return;
    }
    const name = getCookieName(key);
    document.cookie = `${name}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`;
    await fetch(`/__cookies__`, { method: "DELETE" }).catch(() => {
      return;
    });
  }
  _addListener(key, listener) {
    if (!this._isAvailable()) {
      return;
    }
    const name = getCookieName(key);
    if (window.cookieStore) {
      const cb = (event) => {
        const changedCookie = event.changed.find((change) => change.name === name);
        if (changedCookie) {
          listener(changedCookie.value);
        }
        const deletedCookie = event.deleted.find((change) => change.name === name);
        if (deletedCookie) {
          listener(null);
        }
      };
      const unsubscribe = () => window.cookieStore.removeEventListener("change", cb);
      this.listenerUnsubscribes.set(listener, unsubscribe);
      return window.cookieStore.addEventListener("change", cb);
    }
    let lastValue = getDocumentCookie(name);
    const interval = setInterval(() => {
      const currentValue = getDocumentCookie(name);
      if (currentValue !== lastValue) {
        listener(currentValue);
        lastValue = currentValue;
      }
    }, POLLING_INTERVAL_MS);
    const unsubscribe = () => clearInterval(interval);
    this.listenerUnsubscribes.set(listener, unsubscribe);
  }
  _removeListener(_key, listener) {
    const unsubscribe = this.listenerUnsubscribes.get(listener);
    if (!unsubscribe) {
      return;
    }
    unsubscribe();
    this.listenerUnsubscribes.delete(listener);
  }
}
CookiePersistence.type = "COOKIE";
class BrowserSessionPersistence extends BrowserPersistenceClass {
  constructor() {
    super(() => window.sessionStorage, "SESSION");
  }
  _addListener(_key, _listener) {
    return;
  }
  _removeListener(_key, _listener) {
    return;
  }
}
BrowserSessionPersistence.type = "SESSION";
var browserSessionPersistence = BrowserSessionPersistence;
function _allSettled(promises) {
  return Promise.all(promises.map(async (promise) => {
    try {
      const value = await promise;
      return {
        fulfilled: true,
        value
      };
    } catch (reason) {
      return {
        fulfilled: false,
        reason
      };
    }
  }));
}

class Receiver {
  constructor(eventTarget) {
    this.eventTarget = eventTarget;
    this.handlersMap = {};
    this.boundEventHandler = this.handleEvent.bind(this);
  }
  static _getInstance(eventTarget) {
    const existingInstance = this.receivers.find((receiver) => receiver.isListeningto(eventTarget));
    if (existingInstance) {
      return existingInstance;
    }
    const newInstance = new Receiver(eventTarget);
    this.receivers.push(newInstance);
    return newInstance;
  }
  isListeningto(eventTarget) {
    return this.eventTarget === eventTarget;
  }
  async handleEvent(event) {
    const messageEvent = event;
    const { eventId, eventType, data } = messageEvent.data;
    const handlers = this.handlersMap[eventType];
    if (!handlers?.size) {
      return;
    }
    messageEvent.ports[0].postMessage({
      status: "ack",
      eventId,
      eventType
    });
    const promises = Array.from(handlers).map(async (handler) => handler(messageEvent.origin, data));
    const response = await _allSettled(promises);
    messageEvent.ports[0].postMessage({
      status: "done",
      eventId,
      eventType,
      response
    });
  }
  _subscribe(eventType, eventHandler) {
    if (Object.keys(this.handlersMap).length === 0) {
      this.eventTarget.addEventListener("message", this.boundEventHandler);
    }
    if (!this.handlersMap[eventType]) {
      this.handlersMap[eventType] = new Set;
    }
    this.handlersMap[eventType].add(eventHandler);
  }
  _unsubscribe(eventType, eventHandler) {
    if (this.handlersMap[eventType] && eventHandler) {
      this.handlersMap[eventType].delete(eventHandler);
    }
    if (!eventHandler || this.handlersMap[eventType].size === 0) {
      delete this.handlersMap[eventType];
    }
    if (Object.keys(this.handlersMap).length === 0) {
      this.eventTarget.removeEventListener("message", this.boundEventHandler);
    }
  }
}
Receiver.receivers = [];
function _generateEventId(prefix = "", digits = 10) {
  let random = "";
  for (let i = 0;i < digits; i++) {
    random += Math.floor(Math.random() * 10);
  }
  return prefix + random;
}

class Sender {
  constructor(target) {
    this.target = target;
    this.handlers = new Set;
  }
  removeMessageHandler(handler) {
    if (handler.messageChannel) {
      handler.messageChannel.port1.removeEventListener("message", handler.onMessage);
      handler.messageChannel.port1.close();
    }
    this.handlers.delete(handler);
  }
  async _send(eventType, data, timeout = 50) {
    const messageChannel = typeof MessageChannel !== "undefined" ? new MessageChannel : null;
    if (!messageChannel) {
      throw new Error("connection_unavailable");
    }
    let completionTimer;
    let handler;
    return new Promise((resolve, reject) => {
      const eventId = _generateEventId("", 20);
      messageChannel.port1.start();
      const ackTimer = setTimeout(() => {
        reject(new Error("unsupported_event"));
      }, timeout);
      handler = {
        messageChannel,
        onMessage(event) {
          const messageEvent = event;
          if (messageEvent.data.eventId !== eventId) {
            return;
          }
          switch (messageEvent.data.status) {
            case "ack":
              clearTimeout(ackTimer);
              completionTimer = setTimeout(() => {
                reject(new Error("timeout"));
              }, 3000);
              break;
            case "done":
              clearTimeout(completionTimer);
              resolve(messageEvent.data.response);
              break;
            default:
              clearTimeout(ackTimer);
              clearTimeout(completionTimer);
              reject(new Error("invalid_response"));
              break;
          }
        }
      };
      this.handlers.add(handler);
      messageChannel.port1.addEventListener("message", handler.onMessage);
      this.target.postMessage({
        eventType,
        eventId,
        data
      }, [messageChannel.port2]);
    }).finally(() => {
      if (handler) {
        this.removeMessageHandler(handler);
      }
    });
  }
}
function _window() {
  return window;
}
function _setWindowLocation(url) {
  _window().location.href = url;
}
function _isWorker() {
  return typeof _window()["WorkerGlobalScope"] !== "undefined" && typeof _window()["importScripts"] === "function";
}
async function _getActiveServiceWorker() {
  if (!navigator?.serviceWorker) {
    return null;
  }
  try {
    const registration = await navigator.serviceWorker.ready;
    return registration.active;
  } catch {
    return null;
  }
}
function _getServiceWorkerController() {
  return navigator?.serviceWorker?.controller || null;
}
function _getWorkerGlobalScope() {
  return _isWorker() ? self : null;
}
var DB_NAME3 = "firebaseLocalStorageDb";
var DB_VERSION3 = 1;
var DB_OBJECTSTORE_NAME = "firebaseLocalStorage";
var DB_DATA_KEYPATH = "fbase_key";
var _BROADCAST_CHANNEL_NAME = "firebase:auth:idb";
var _POLLING_INTERVAL_MS = 800;
var _TRANSACTION_RETRY_COUNT = 3;
var _DB_PROBE_TIMEOUT_MS = 800;
var _DB_TIMEOUT_MS = 2500;
var DB_TIMEOUT_ERROR = "DB_TIMEOUT";

class DBPromise {
  constructor(request) {
    this.request = request;
  }
  toPromise(timeoutMs = _DB_TIMEOUT_MS) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          try {
            this.request.transaction?.abort();
          } catch {}
          reject(new Error(DB_TIMEOUT_ERROR));
        }
      }, timeoutMs);
      this.request.addEventListener("success", () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(this.request.result);
        }
      });
      this.request.addEventListener("error", () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(this.request.error);
        }
      });
    });
  }
}
function getObjectStore(db, isReadWrite) {
  return db.transaction([DB_OBJECTSTORE_NAME], isReadWrite ? "readwrite" : "readonly").objectStore(DB_OBJECTSTORE_NAME);
}
function _deleteDatabase() {
  const request = indexedDB.deleteDatabase(DB_NAME3);
  return new DBPromise(request).toPromise();
}
function _openDatabase() {
  const request = indexedDB.open(DB_NAME3, DB_VERSION3);
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error(DB_TIMEOUT_ERROR));
      }
    }, _DB_TIMEOUT_MS);
    request.addEventListener("error", () => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(request.error);
      }
    });
    request.addEventListener("upgradeneeded", () => {
      const db = request.result;
      try {
        db.createObjectStore(DB_OBJECTSTORE_NAME, { keyPath: DB_DATA_KEYPATH });
      } catch (e) {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          reject(e);
        }
      }
    });
    request.addEventListener("success", async () => {
      const db = request.result;
      if (settled) {
        db.close();
        return;
      }
      clearTimeout(timer);
      if (!db.objectStoreNames.contains(DB_OBJECTSTORE_NAME)) {
        db.close();
        try {
          await _deleteDatabase();
          const reopenedDb = await _openDatabase();
          settled = true;
          resolve(reopenedDb);
        } catch (e) {
          if (!settled) {
            settled = true;
            reject(e);
          }
        }
      } else {
        settled = true;
        resolve(db);
      }
    });
  });
}
async function _putObject(db, key, value, timeoutMs = _DB_TIMEOUT_MS) {
  const request = getObjectStore(db, true).put({
    [DB_DATA_KEYPATH]: key,
    value
  });
  return new DBPromise(request).toPromise(timeoutMs);
}
async function getObject(db, key) {
  const request = getObjectStore(db, false).get(key);
  const data = await new DBPromise(request).toPromise();
  return data === undefined ? null : data.value;
}
function _deleteObject(db, key, timeoutMs = _DB_TIMEOUT_MS) {
  const request = getObjectStore(db, true).delete(key);
  return new DBPromise(request).toPromise(timeoutMs);
}
function createTransactionAbortError(tx) {
  if (tx.error) {
    return tx.error;
  }
  return typeof DOMException === "function" ? new DOMException("Transaction aborted", "AbortError") : new Error("Transaction aborted");
}
function hasValueChanged(existing, value) {
  if (existing === undefined) {
    return true;
  }
  try {
    return JSON.stringify(existing.value) !== JSON.stringify(value);
  } catch {
    return true;
  }
}
function mutateObjectAndDetectChange(db, key, mutate, timeoutMs = _DB_TIMEOUT_MS) {
  const tx = db.transaction([DB_OBJECTSTORE_NAME], "readwrite");
  const store = tx.objectStore(DB_OBJECTSTORE_NAME);
  return new Promise((resolve, reject) => {
    let settled = false;
    let writeSucceeded = false;
    let outcome = {
      changed: true,
      skipped: false,
      existingValue: null
    };
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try {
          tx.abort();
        } catch {}
        reject(new Error(DB_TIMEOUT_ERROR));
      }
    }, timeoutMs);
    const finish = (result) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve(result);
      }
    };
    const fail = (err) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        reject(err);
      }
    };
    try {
      tx.addEventListener("complete", () => {
        if (writeSucceeded) {
          finish(outcome);
        }
      });
      tx.addEventListener("error", () => fail(tx.error ?? new Error("IndexedDB transaction error")));
      tx.addEventListener("abort", () => fail(createTransactionAbortError(tx)));
      const getRequest = store.get(key);
      getRequest.addEventListener("error", () => fail(getRequest.error));
      getRequest.addEventListener("success", () => {
        if (settled) {
          return;
        }
        try {
          const existing = getRequest.result;
          const existingValue = existing?.value ?? null;
          const { request, changed } = mutate(store, existing);
          if (!request) {
            outcome = { changed: false, skipped: true, existingValue };
            writeSucceeded = true;
            return;
          }
          outcome = { changed, skipped: false, existingValue };
          request.addEventListener("error", () => fail(request.error));
          request.addEventListener("success", () => {
            writeSucceeded = true;
          });
        } catch (e) {
          try {
            tx.abort();
          } catch {}
          fail(e);
        }
      });
    } catch (e) {
      fail(e);
    }
  });
}

class IndexedDBLocalPersistence {
  resumeSync() {
    this.isClosing = false;
    if (Object.keys(this.listeners).length > 0) {
      this.startSync();
      this.schedulePoll();
    }
  }
  registerLifecycleListeners() {
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("pagehide", this.onPageHide);
      window.addEventListener("pageshow", this.onPageShow);
      window.addEventListener("focus", this.onFocus);
    }
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
      document.addEventListener("visibilitychange", this.onVisibilityChange);
    }
  }
  unregisterLifecycleListeners() {
    if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
      window.removeEventListener("pagehide", this.onPageHide);
      window.removeEventListener("pageshow", this.onPageShow);
      window.removeEventListener("focus", this.onFocus);
    }
    if (typeof document !== "undefined" && typeof document.removeEventListener === "function") {
      document.removeEventListener("visibilitychange", this.onVisibilityChange);
    }
  }
  constructor() {
    this.type = "LOCAL";
    this.dbPromise = null;
    this._shouldAllowMigration = true;
    this.listeners = {};
    this.localCache = {};
    this.pollTimer = null;
    this.broadcastChannel = null;
    this.activePollPromise = null;
    this.pollQueued = false;
    this.pollPendingAfterWrite = false;
    this.pollGeneration = 0;
    this.isClosing = false;
    this.pendingWrites = 0;
    this.receiver = null;
    this.sender = null;
    this.serviceWorkerReceiverAvailable = false;
    this.activeServiceWorker = null;
    this.onPageHide = () => {
      this.isClosing = true;
      this.stopSync();
      if (this.dbPromise) {
        this.dbPromise.then((db) => db.close()).catch(() => {});
        this.dbPromise = null;
      }
    };
    this.onPageShow = () => {
      if (this.isClosing) {
        this.resumeSync();
      }
    };
    this.onVisibilityChange = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible" && Object.keys(this.listeners).length > 0) {
        if (this.isClosing) {
          this.resumeSync();
        } else if (this.broadcastChannel) {
          this.schedulePoll();
        }
      }
    };
    this.onFocus = () => {
      if (!this.isClosing && this.broadcastChannel && !this.activePollPromise && Object.keys(this.listeners).length > 0) {
        this.schedulePoll();
      }
    };
    this._workerInitializationPromise = this.initializeServiceWorkerMessaging().then(() => {}, () => {});
  }
  async _openDb() {
    if (this.dbPromise) {
      return this.dbPromise;
    }
    const dbPromise = _openDatabase();
    this.dbPromise = dbPromise;
    dbPromise.catch(() => {
      if (this.dbPromise === dbPromise) {
        this.dbPromise = null;
      }
    });
    return dbPromise;
  }
  async _withRetries(op, shouldContinue = () => true) {
    let numAttempts = 0;
    while (true) {
      if (!shouldContinue()) {
        return;
      }
      let db;
      let dbPromiseBeforeOp = null;
      try {
        const openPromise = this._openDb();
        dbPromiseBeforeOp = this.dbPromise;
        db = await openPromise;
        if (!shouldContinue()) {
          return;
        }
        return await op(db);
      } catch (e) {
        if (db) {
          db.close();
          if (dbPromiseBeforeOp && this.dbPromise === dbPromiseBeforeOp) {
            this.dbPromise = null;
          }
        } else if (this.dbPromise && this.dbPromise === dbPromiseBeforeOp) {
          const currentDbPromise = this.dbPromise;
          this.dbPromise = null;
          try {
            const openedDb = await currentDbPromise;
            openedDb.close();
          } catch {}
        }
        const isTimeout = e instanceof Error && e.message === DB_TIMEOUT_ERROR;
        if (isTimeout || !shouldContinue() || numAttempts++ > _TRANSACTION_RETRY_COUNT) {
          throw e;
        }
      }
    }
  }
  async initializeServiceWorkerMessaging() {
    return _isWorker() ? this.initializeReceiver() : this.initializeSender();
  }
  async initializeReceiver() {
    this.receiver = Receiver._getInstance(_getWorkerGlobalScope());
    this.receiver._subscribe("keyChanged", async (_origin, data) => {
      const keys = await this._poll();
      return {
        keyProcessed: keys.includes(data.key)
      };
    });
    this.receiver._subscribe("ping", async (_origin, _data) => {
      return ["keyChanged"];
    });
  }
  async initializeSender() {
    this.activeServiceWorker = await _getActiveServiceWorker();
    if (!this.activeServiceWorker) {
      return;
    }
    this.sender = new Sender(this.activeServiceWorker);
    const results = await this.sender._send("ping", {}, 800);
    if (!results) {
      return;
    }
    if (results[0]?.fulfilled && results[0]?.value.includes("keyChanged")) {
      this.serviceWorkerReceiverAvailable = true;
    }
  }
  async notifyServiceWorker(key) {
    if (!this.sender || !this.activeServiceWorker || _getServiceWorkerController() !== this.activeServiceWorker) {
      return;
    }
    try {
      await this.sender._send("keyChanged", { key }, this.serviceWorkerReceiverAvailable ? 800 : 50);
    } catch {}
  }
  async _probeAvailability() {
    try {
      if (typeof indexedDB === "undefined" || !indexedDB) {
        return { available: false, timedOut: false };
      }
      await this._withRetries(async (db) => {
        await _putObject(db, STORAGE_AVAILABLE_KEY, "1", _DB_PROBE_TIMEOUT_MS);
        await _deleteObject(db, STORAGE_AVAILABLE_KEY, _DB_PROBE_TIMEOUT_MS);
      });
      return { available: true, timedOut: false };
    } catch (e) {
      return {
        available: false,
        timedOut: e instanceof Error && e.message === DB_TIMEOUT_ERROR
      };
    }
  }
  async _isAvailable() {
    const { available } = await this._probeAvailability();
    return available;
  }
  async _withPendingWrite(write) {
    this.pendingWrites++;
    try {
      return await write();
    } finally {
      this.pendingWrites--;
      if (this.pendingWrites === 0 && this.pollPendingAfterWrite) {
        this.pollPendingAfterWrite = false;
        if (!this.isClosing && Object.keys(this.listeners).length > 0) {
          this.schedulePoll();
        }
      }
    }
  }
  async _set(key, value) {
    const outcome = await this._withPendingWrite(async () => {
      const res = await this._withRetries((db) => mutateObjectAndDetectChange(db, key, (store, existing) => ({
        changed: hasValueChanged(existing, value),
        request: store.put({
          [DB_DATA_KEYPATH]: key,
          value
        })
      })));
      this.localCache[key] = value;
      return res;
    });
    if (outcome.changed) {
      this.notifyBroadcastChannel(key);
    }
    return this.notifyServiceWorker(key);
  }
  async _setIf(key, value, condition) {
    const outcome = await this._withPendingWrite(async () => {
      const res = await this._withRetries((db) => mutateObjectAndDetectChange(db, key, (store, existing) => {
        const existingValue = existing?.value ?? null;
        if (!condition(existingValue)) {
          return { request: null, changed: false };
        }
        return {
          changed: hasValueChanged(existing, value),
          request: store.put({
            [DB_DATA_KEYPATH]: key,
            value
          })
        };
      }));
      this.localCache[key] = res.skipped ? res.existingValue : value;
      return res;
    });
    if (outcome.skipped) {
      return { persisted: false, existingValue: outcome.existingValue };
    }
    if (outcome.changed) {
      this.notifyBroadcastChannel(key);
    }
    await this.notifyServiceWorker(key);
    return { persisted: true };
  }
  async _get(key) {
    try {
      const obj = await this._withRetries((db) => getObject(db, key));
      this.localCache[key] = obj;
      return obj;
    } catch (e) {
      if (e instanceof Error && e.message === DB_TIMEOUT_ERROR && Object.prototype.hasOwnProperty.call(this.localCache, key)) {
        return this.localCache[key];
      }
      throw e;
    }
  }
  async _remove(key) {
    const outcome = await this._withPendingWrite(async () => {
      const res = await this._withRetries((db) => mutateObjectAndDetectChange(db, key, (store, existing) => ({
        changed: existing !== undefined,
        request: store.delete(key)
      })));
      delete this.localCache[key];
      return res;
    });
    if (outcome.changed) {
      this.notifyBroadcastChannel(key);
    }
    return this.notifyServiceWorker(key);
  }
  async _poll() {
    if (this.isClosing) {
      return [];
    }
    if (this.pendingWrites !== 0) {
      this.pollPendingAfterWrite = true;
      return [];
    }
    const generation = this.pollGeneration;
    try {
      const result = await this._withRetries((db) => {
        const getAllRequest = getObjectStore(db, false).getAll();
        return new DBPromise(getAllRequest).toPromise();
      }, () => !this.isClosing && generation === this.pollGeneration);
      if (this.isClosing || generation !== this.pollGeneration) {
        return [];
      }
      if (!result) {
        return [];
      }
      if (this.pendingWrites !== 0) {
        this.pollPendingAfterWrite = true;
        return [];
      }
      const keys = [];
      const keysInResult = new Set;
      if (result.length !== 0) {
        for (const { fbase_key: key, value } of result) {
          keysInResult.add(key);
          if (JSON.stringify(this.localCache[key]) !== JSON.stringify(value)) {
            this.notifyListeners(key, value);
            keys.push(key);
          }
        }
      }
      for (const localKey of Object.keys(this.localCache)) {
        if (this.localCache[localKey] && !keysInResult.has(localKey)) {
          this.notifyListeners(localKey, null);
          keys.push(localKey);
        }
      }
      return keys;
    } catch (e) {
      if (!this.isClosing && generation === this.pollGeneration) {
        _logWarn(`Firebase Auth cross-tab polling failed with error: ${e}`);
      }
      return [];
    }
  }
  notifyListeners(key, newValue) {
    this.localCache[key] = newValue;
    const listeners = this.listeners[key];
    if (listeners) {
      for (const listener of Array.from(listeners)) {
        listener(newValue);
      }
    }
  }
  schedulePoll() {
    if (this.isClosing || Object.keys(this.listeners).length === 0) {
      return;
    }
    if (this.activePollPromise) {
      this.pollQueued = true;
      return;
    }
    this.activePollPromise = this._poll().then(() => {}).finally(() => {
      this.activePollPromise = null;
      if (this.pollQueued && !this.isClosing && Object.keys(this.listeners).length > 0) {
        this.pollQueued = false;
        this.schedulePoll();
      }
    });
  }
  startBroadcastChannel() {
    if (typeof BroadcastChannel !== "function") {
      return false;
    }
    try {
      const channel = new BroadcastChannel(_BROADCAST_CHANNEL_NAME);
      channel.onmessage = (event) => {
        const changedKey = event.data?.key;
        if (typeof changedKey === "string" && !Object.prototype.hasOwnProperty.call(this.listeners, changedKey)) {
          return;
        }
        this.schedulePoll();
      };
      this.broadcastChannel = channel;
      return true;
    } catch {
      return false;
    }
  }
  stopBroadcastChannel() {
    if (this.broadcastChannel) {
      this.broadcastChannel.onmessage = null;
      this.broadcastChannel.close();
      this.broadcastChannel = null;
    }
  }
  notifyBroadcastChannel(key) {
    if (typeof BroadcastChannel !== "function") {
      return;
    }
    try {
      if (this.broadcastChannel) {
        this.broadcastChannel.postMessage({ key });
      } else {
        const channel = new BroadcastChannel(_BROADCAST_CHANNEL_NAME);
        try {
          channel.postMessage({ key });
        } finally {
          channel.close();
        }
      }
    } catch {}
  }
  startSync() {
    this.stopSync();
    if (this.startBroadcastChannel()) {
      return;
    }
    this.startPolling();
  }
  stopSync() {
    this.pollGeneration++;
    this.stopBroadcastChannel();
    this.stopPolling();
    this.pollQueued = false;
    this.pollPendingAfterWrite = false;
  }
  startPolling() {
    this.stopPolling();
    this.pollTimer = setInterval(() => {
      if (!this.activePollPromise) {
        this.schedulePoll();
      }
    }, _POLLING_INTERVAL_MS);
  }
  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }
  _addListener(key, listener) {
    if (Object.keys(this.listeners).length === 0) {
      this.isClosing = false;
      this.startSync();
      this.registerLifecycleListeners();
    }
    if (!this.listeners[key]) {
      this.listeners[key] = new Set;
      if (!(key in this.localCache)) {
        this._get(key).catch(() => {});
      }
    }
    this.listeners[key].add(listener);
  }
  _removeListener(key, listener) {
    if (this.listeners[key]) {
      this.listeners[key].delete(listener);
      if (this.listeners[key].size === 0) {
        delete this.listeners[key];
      }
    }
    if (Object.keys(this.listeners).length === 0) {
      this.stopSync();
      this.unregisterLifecycleListeners();
    }
  }
}
IndexedDBLocalPersistence.type = "LOCAL";
var indexedDBLocalPersistence = IndexedDBLocalPersistence;
function startSignInPhoneMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:start", _addTidIfNecessary(auth, request));
}
function finalizeSignInPhoneMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(auth, request));
}
function finalizeSignInTotpMfa(auth, request) {
  return _performApiRequest(auth, "POST", "/v2/accounts/mfaSignIn:finalize", _addTidIfNecessary(auth, request));
}
var _JSLOAD_CALLBACK = _generateCallbackName("rcb");
var NETWORK_TIMEOUT_DELAY = new Delay(30000, 60000);
var RECAPTCHA_VERIFIER_TYPE = "recaptcha";
async function _verifyPhoneNumber(auth, options, verifier) {
  if (!auth._getRecaptchaConfig()) {
    try {
      await _initializeRecaptchaConfig(auth);
    } catch (error) {
      console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.");
    }
  }
  try {
    let phoneInfoOptions;
    if (typeof options === "string") {
      phoneInfoOptions = {
        phoneNumber: options
      };
    } else {
      phoneInfoOptions = options;
    }
    if ("session" in phoneInfoOptions) {
      const session = phoneInfoOptions.session;
      if ("phoneNumber" in phoneInfoOptions) {
        _assert(session.type === "enroll", auth, "internal-error");
        const startPhoneMfaEnrollmentRequest = {
          idToken: session.credential,
          phoneEnrollmentInfo: {
            phoneNumber: phoneInfoOptions.phoneNumber,
            clientType: "CLIENT_TYPE_WEB"
          }
        };
        const startEnrollPhoneMfaActionCallback = async (authInstance, request) => {
          if (request.phoneEnrollmentInfo.captchaResponse === FAKE_TOKEN) {
            _assert(verifier?.type === RECAPTCHA_VERIFIER_TYPE, authInstance, "argument-error");
            const requestWithRecaptchaV2 = await injectRecaptchaV2Token(authInstance, request, verifier);
            return startEnrollPhoneMfa(authInstance, requestWithRecaptchaV2);
          }
          return startEnrollPhoneMfa(authInstance, request);
        };
        const startPhoneMfaEnrollmentResponse = handleRecaptchaFlow(auth, startPhoneMfaEnrollmentRequest, "mfaSmsEnrollment", startEnrollPhoneMfaActionCallback, "PHONE_PROVIDER");
        const response = await startPhoneMfaEnrollmentResponse.catch((error) => {
          return Promise.reject(error);
        });
        return response.phoneSessionInfo.sessionInfo;
      } else {
        _assert(session.type === "signin", auth, "internal-error");
        const mfaEnrollmentId = phoneInfoOptions.multiFactorHint?.uid || phoneInfoOptions.multiFactorUid;
        _assert(mfaEnrollmentId, auth, "missing-multi-factor-info");
        const startPhoneMfaSignInRequest = {
          mfaPendingCredential: session.credential,
          mfaEnrollmentId,
          phoneSignInInfo: {
            clientType: "CLIENT_TYPE_WEB"
          }
        };
        const startSignInPhoneMfaActionCallback = async (authInstance, request) => {
          if (request.phoneSignInInfo.captchaResponse === FAKE_TOKEN) {
            _assert(verifier?.type === RECAPTCHA_VERIFIER_TYPE, authInstance, "argument-error");
            const requestWithRecaptchaV2 = await injectRecaptchaV2Token(authInstance, request, verifier);
            return startSignInPhoneMfa(authInstance, requestWithRecaptchaV2);
          }
          return startSignInPhoneMfa(authInstance, request);
        };
        const startPhoneMfaSignInResponse = handleRecaptchaFlow(auth, startPhoneMfaSignInRequest, "mfaSmsSignIn", startSignInPhoneMfaActionCallback, "PHONE_PROVIDER");
        const response = await startPhoneMfaSignInResponse.catch((error) => {
          return Promise.reject(error);
        });
        return response.phoneResponseInfo.sessionInfo;
      }
    } else {
      const sendPhoneVerificationCodeRequest = {
        phoneNumber: phoneInfoOptions.phoneNumber,
        clientType: "CLIENT_TYPE_WEB"
      };
      const sendPhoneVerificationCodeActionCallback = async (authInstance, request) => {
        if (request.captchaResponse === FAKE_TOKEN) {
          _assert(verifier?.type === RECAPTCHA_VERIFIER_TYPE, authInstance, "argument-error");
          const requestWithRecaptchaV2 = await injectRecaptchaV2Token(authInstance, request, verifier);
          return sendPhoneVerificationCode(authInstance, requestWithRecaptchaV2);
        }
        return sendPhoneVerificationCode(authInstance, request);
      };
      const sendPhoneVerificationCodeResponse = handleRecaptchaFlow(auth, sendPhoneVerificationCodeRequest, "sendVerificationCode", sendPhoneVerificationCodeActionCallback, "PHONE_PROVIDER");
      const response = await sendPhoneVerificationCodeResponse.catch((error) => {
        return Promise.reject(error);
      });
      return response.sessionInfo;
    }
  } finally {
    verifier?._reset();
  }
}
async function injectRecaptchaV2Token(auth, request, recaptchaV2Verifier) {
  _assert(recaptchaV2Verifier.type === RECAPTCHA_VERIFIER_TYPE, auth, "argument-error");
  const recaptchaV2Token = await recaptchaV2Verifier.verify();
  _assert(typeof recaptchaV2Token === "string", auth, "argument-error");
  const newRequest = { ...request };
  if ("phoneEnrollmentInfo" in newRequest) {
    const phoneNumber = newRequest.phoneEnrollmentInfo.phoneNumber;
    const captchaResponse = newRequest.phoneEnrollmentInfo.captchaResponse;
    const clientType = newRequest.phoneEnrollmentInfo.clientType;
    const recaptchaVersion = newRequest.phoneEnrollmentInfo.recaptchaVersion;
    Object.assign(newRequest, {
      phoneEnrollmentInfo: {
        phoneNumber,
        recaptchaToken: recaptchaV2Token,
        captchaResponse,
        clientType,
        recaptchaVersion
      }
    });
    return newRequest;
  } else if ("phoneSignInInfo" in newRequest) {
    const captchaResponse = newRequest.phoneSignInInfo.captchaResponse;
    const clientType = newRequest.phoneSignInInfo.clientType;
    const recaptchaVersion = newRequest.phoneSignInInfo.recaptchaVersion;
    Object.assign(newRequest, {
      phoneSignInInfo: {
        recaptchaToken: recaptchaV2Token,
        captchaResponse,
        clientType,
        recaptchaVersion
      }
    });
    return newRequest;
  } else {
    Object.assign(newRequest, { recaptchaToken: recaptchaV2Token });
    return newRequest;
  }
}

class PhoneAuthProvider {
  constructor(auth) {
    this.providerId = PhoneAuthProvider.PROVIDER_ID;
    this.auth = _castAuth(auth);
  }
  verifyPhoneNumber(phoneOptions, applicationVerifier) {
    return _verifyPhoneNumber(this.auth, phoneOptions, getModularInstance(applicationVerifier));
  }
  static credential(verificationId, verificationCode) {
    return PhoneAuthCredential._fromVerification(verificationId, verificationCode);
  }
  static credentialFromResult(userCredential) {
    const credential = userCredential;
    return PhoneAuthProvider.credentialFromTaggedObject(credential);
  }
  static credentialFromError(error) {
    return PhoneAuthProvider.credentialFromTaggedObject(error.customData || {});
  }
  static credentialFromTaggedObject({ _tokenResponse: tokenResponse }) {
    if (!tokenResponse) {
      return null;
    }
    const { phoneNumber, temporaryProof } = tokenResponse;
    if (phoneNumber && temporaryProof) {
      return PhoneAuthCredential._fromTokenResponse(phoneNumber, temporaryProof);
    }
    return null;
  }
}
PhoneAuthProvider.PROVIDER_ID = "phone";
PhoneAuthProvider.PHONE_SIGN_IN_METHOD = "phone";
function _withDefaultResolver(auth, resolverOverride) {
  if (resolverOverride) {
    return _getInstance(resolverOverride);
  }
  _assert(auth._popupRedirectResolver, auth, "argument-error");
  return auth._popupRedirectResolver;
}

class IdpCredential extends AuthCredential {
  constructor(params) {
    super("custom", "custom");
    this.params = params;
  }
  _getIdTokenResponse(auth) {
    return signInWithIdp(auth, this._buildIdpRequest());
  }
  _linkToIdToken(auth, idToken) {
    return signInWithIdp(auth, this._buildIdpRequest(idToken));
  }
  _getReauthenticationResolver(auth) {
    return signInWithIdp(auth, this._buildIdpRequest());
  }
  _buildIdpRequest(idToken) {
    const request = {
      requestUri: this.params.requestUri,
      sessionId: this.params.sessionId,
      postBody: this.params.postBody,
      tenantId: this.params.tenantId,
      pendingToken: this.params.pendingToken,
      returnSecureToken: true,
      returnIdpCredential: true
    };
    if (idToken) {
      request.idToken = idToken;
    }
    return request;
  }
}
function _signIn(params) {
  return _signInWithCredential(params.auth, new IdpCredential(params), params.bypassAuthState);
}
function _reauth(params) {
  const { auth, user } = params;
  _assert(user, auth, "internal-error");
  return _reauthenticate(user, new IdpCredential(params), params.bypassAuthState);
}
async function _link(params) {
  const { auth, user } = params;
  _assert(user, auth, "internal-error");
  return _link$1(user, new IdpCredential(params), params.bypassAuthState);
}

class AbstractPopupRedirectOperation {
  constructor(auth, filter, resolver, user, bypassAuthState = false) {
    this.auth = auth;
    this.resolver = resolver;
    this.user = user;
    this.bypassAuthState = bypassAuthState;
    this.pendingPromise = null;
    this.eventManager = null;
    this.isProcessingEvent = false;
    this.filter = Array.isArray(filter) ? filter : [filter];
  }
  execute() {
    return new Promise(async (resolve, reject) => {
      this.pendingPromise = { resolve, reject };
      try {
        this.eventManager = await this.resolver._initialize(this.auth);
        if (!this.pendingPromise) {
          return;
        }
        await this.onExecution();
        if (!this.pendingPromise) {
          return;
        }
        this.eventManager.registerConsumer(this);
      } catch (e) {
        this.reject(e);
      }
    });
  }
  async onAuthEvent(event) {
    if (!this.pendingPromise || this.isProcessingEvent) {
      return;
    }
    this.isProcessingEvent = true;
    this.unregisterConsumer();
    const { urlResponse, sessionId, postBody, tenantId, error, type } = event;
    if (error) {
      this.reject(error);
      return;
    }
    const params = {
      auth: this.auth,
      requestUri: urlResponse,
      sessionId,
      tenantId: tenantId || undefined,
      postBody: postBody || undefined,
      user: this.user,
      bypassAuthState: this.bypassAuthState
    };
    let cred;
    try {
      cred = await this.getIdpTask(type)(params);
    } catch (e) {
      this.reject(e);
      return;
    }
    this.resolve(cred);
  }
  onError(error) {
    if (this.isProcessingEvent) {
      return;
    }
    this.reject(error);
  }
  getIdpTask(type) {
    switch (type) {
      case "signInViaPopup":
      case "signInViaRedirect":
        return _signIn;
      case "linkViaPopup":
      case "linkViaRedirect":
        return _link;
      case "reauthViaPopup":
      case "reauthViaRedirect":
        return _reauth;
      default:
        _fail(this.auth, "internal-error");
    }
  }
  resolve(cred) {
    if (!this.pendingPromise) {
      return;
    }
    const { resolve } = this.pendingPromise;
    this.pendingPromise = null;
    resolve(cred);
    this.unregisterAndCleanUp();
  }
  reject(error) {
    if (!this.pendingPromise) {
      return;
    }
    const { reject } = this.pendingPromise;
    this.pendingPromise = null;
    reject(error);
    this.unregisterAndCleanUp();
  }
  unregisterConsumer() {
    if (this.eventManager) {
      this.eventManager.unregisterConsumer(this);
      this.eventManager = null;
    }
  }
  unregisterAndCleanUp() {
    this.unregisterConsumer();
    this.pendingPromise = null;
    this.cleanUp();
  }
}
var _POLL_WINDOW_CLOSE_TIMEOUT = new Delay(2000, 1e4);
async function reauthenticateWithPopup(user, provider, resolver) {
  const userInternal = getModularInstance(user);
  if (_isFirebaseServerApp(userInternal.auth.app)) {
    return Promise.reject(_createError(userInternal.auth, "operation-not-supported-in-this-environment"));
  }
  _assertInstanceOf(userInternal.auth, provider, FederatedAuthProvider);
  const resolverInternal = _withDefaultResolver(userInternal.auth, resolver);
  const action = new PopupOperation(userInternal.auth, "reauthViaPopup", provider, resolverInternal, userInternal);
  return action.executeNotNull();
}
async function linkWithPopup(user, provider, resolver) {
  const userInternal = getModularInstance(user);
  _assertInstanceOf(userInternal.auth, provider, FederatedAuthProvider);
  const resolverInternal = _withDefaultResolver(userInternal.auth, resolver);
  const action = new PopupOperation(userInternal.auth, "linkViaPopup", provider, resolverInternal, userInternal);
  return action.executeNotNull();
}

class PopupOperation extends AbstractPopupRedirectOperation {
  constructor(auth, filter, provider, resolver, user) {
    super(auth, filter, resolver, user);
    this.provider = provider;
    this.authWindow = null;
    this.pollId = null;
    this.pollStopped = false;
    if (PopupOperation.currentPopupAction) {
      PopupOperation.currentPopupAction.cancel();
    }
    PopupOperation.currentPopupAction = this;
  }
  async executeNotNull() {
    const result = await this.execute();
    _assert(result, this.auth, "internal-error");
    return result;
  }
  async onExecution() {
    debugAssert(this.filter.length === 1, "Popup operations only handle one event");
    const eventId = _generateEventId();
    this.authWindow = await this.resolver._openPopup(this.auth, this.provider, this.filter[0], eventId);
    if (this.pollStopped) {
      this.authWindow.close();
      this.authWindow = null;
      return;
    }
    this.authWindow.associatedEvent = eventId;
    this.resolver._originValidation(this.auth).catch((e) => {
      this.reject(e);
    });
    this.resolver._isIframeWebStorageSupported(this.auth, (isSupported) => {
      if (!isSupported) {
        this.reject(_createError(this.auth, "web-storage-unsupported"));
      }
    });
    this.pollUserCancellation();
  }
  onAuthEvent(event) {
    this.stopPolling();
    return super.onAuthEvent(event);
  }
  get eventId() {
    return this.authWindow?.associatedEvent || null;
  }
  cancel() {
    this.reject(_createError(this.auth, "cancelled-popup-request"));
  }
  cleanUp() {
    if (this.authWindow) {
      this.authWindow.close();
    }
    this.stopPolling();
    this.authWindow = null;
    if (PopupOperation.currentPopupAction === this) {
      PopupOperation.currentPopupAction = null;
    }
  }
  stopPolling() {
    this.pollStopped = true;
    if (this.pollId !== null) {
      window.clearTimeout(this.pollId);
      this.pollId = null;
    }
  }
  pollUserCancellation() {
    const poll = () => {
      if (this.pollStopped) {
        return;
      }
      if (this.authWindow?.window?.closed) {
        this.pollId = window.setTimeout(() => {
          this.pollId = null;
          if (this.pollStopped) {
            return;
          }
          this.reject(_createError(this.auth, "popup-closed-by-user"));
        }, 2000);
        return;
      }
      this.pollId = window.setTimeout(poll, _POLL_WINDOW_CLOSE_TIMEOUT.get());
    };
    poll();
  }
}
PopupOperation.currentPopupAction = null;
var PENDING_REDIRECT_KEY = "pendingRedirect";
var redirectOutcomeMap = new Map;

class RedirectAction extends AbstractPopupRedirectOperation {
  constructor(auth, resolver, bypassAuthState = false) {
    super(auth, [
      "signInViaRedirect",
      "linkViaRedirect",
      "reauthViaRedirect",
      "unknown"
    ], resolver, undefined, bypassAuthState);
    this.eventId = null;
  }
  async execute() {
    let readyOutcome = redirectOutcomeMap.get(this.auth._key());
    if (!readyOutcome) {
      try {
        const hasPendingRedirect = await _getAndClearPendingRedirectStatus(this.resolver, this.auth);
        const result = hasPendingRedirect ? await super.execute() : null;
        readyOutcome = () => Promise.resolve(result);
      } catch (e) {
        readyOutcome = () => Promise.reject(e);
      }
      redirectOutcomeMap.set(this.auth._key(), readyOutcome);
    }
    if (!this.bypassAuthState) {
      redirectOutcomeMap.set(this.auth._key(), () => Promise.resolve(null));
    }
    return readyOutcome();
  }
  async onAuthEvent(event) {
    if (event.type === "signInViaRedirect") {
      return super.onAuthEvent(event);
    } else if (event.type === "unknown") {
      this.resolve(null);
      return;
    }
    if (event.eventId) {
      const user = await this.auth._redirectUserForId(event.eventId);
      if (user) {
        this.user = user;
        return super.onAuthEvent(event);
      } else {
        this.resolve(null);
      }
    }
  }
  async onExecution() {}
  cleanUp() {}
}
async function _getAndClearPendingRedirectStatus(resolver, auth) {
  const key = pendingRedirectKey(auth);
  const persistence = resolverPersistence(resolver);
  if (!await persistence._isAvailable()) {
    return false;
  }
  const hasPendingRedirect = await persistence._get(key) === "true";
  await persistence._remove(key);
  return hasPendingRedirect;
}
function _overrideRedirectResult(auth, result) {
  redirectOutcomeMap.set(auth._key(), result);
}
function resolverPersistence(resolver) {
  return _getInstance(resolver._redirectPersistence);
}
function pendingRedirectKey(auth) {
  return _persistenceKeyName(PENDING_REDIRECT_KEY, auth.config.apiKey, auth.name);
}
async function _getRedirectResult(auth, resolverExtern, bypassAuthState = false) {
  if (_isFirebaseServerApp(auth.app)) {
    return Promise.reject(_serverAppCurrentUserOperationNotSupportedError(auth));
  }
  const authInternal = _castAuth(auth);
  const resolver = _withDefaultResolver(authInternal, resolverExtern);
  const action = new RedirectAction(authInternal, resolver, bypassAuthState);
  const result = await action.execute();
  if (result && !bypassAuthState) {
    delete result.user._redirectEventId;
    await authInternal._persistUserIfCurrent(result.user);
    await authInternal._setRedirectUser(null, resolverExtern);
  }
  return result;
}
var EVENT_DUPLICATION_CACHE_DURATION_MS = 10 * 60 * 1000;

class AuthEventManager {
  constructor(auth) {
    this.auth = auth;
    this.cachedEventUids = new Set;
    this.consumers = new Set;
    this.queuedRedirectEvent = null;
    this.hasHandledPotentialRedirect = false;
    this.lastProcessedEventTime = Date.now();
  }
  registerConsumer(authEventConsumer) {
    this.consumers.add(authEventConsumer);
    if (this.queuedRedirectEvent && this.isEventForConsumer(this.queuedRedirectEvent, authEventConsumer)) {
      this.sendToConsumer(this.queuedRedirectEvent, authEventConsumer);
      this.saveEventToCache(this.queuedRedirectEvent);
      this.queuedRedirectEvent = null;
    }
  }
  unregisterConsumer(authEventConsumer) {
    this.consumers.delete(authEventConsumer);
  }
  onEvent(event) {
    if (this.hasEventBeenHandled(event)) {
      return false;
    }
    let handled = false;
    this.consumers.forEach((consumer) => {
      if (this.isEventForConsumer(event, consumer)) {
        handled = true;
        this.sendToConsumer(event, consumer);
        this.saveEventToCache(event);
      }
    });
    if (this.hasHandledPotentialRedirect || !isRedirectEvent(event)) {
      return handled;
    }
    this.hasHandledPotentialRedirect = true;
    if (!handled) {
      this.queuedRedirectEvent = event;
      handled = true;
    }
    return handled;
  }
  sendToConsumer(event, consumer) {
    if (event.error && !isNullRedirectEvent(event)) {
      const code = event.error.code?.split("auth/")[1] || "internal-error";
      consumer.onError(_createError(this.auth, code));
    } else {
      consumer.onAuthEvent(event);
    }
  }
  isEventForConsumer(event, consumer) {
    const eventIdMatches = consumer.eventId === null || !!event.eventId && event.eventId === consumer.eventId;
    return consumer.filter.includes(event.type) && eventIdMatches;
  }
  hasEventBeenHandled(event) {
    if (Date.now() - this.lastProcessedEventTime >= EVENT_DUPLICATION_CACHE_DURATION_MS) {
      this.cachedEventUids.clear();
    }
    return this.cachedEventUids.has(eventUid(event));
  }
  saveEventToCache(event) {
    this.cachedEventUids.add(eventUid(event));
    this.lastProcessedEventTime = Date.now();
  }
}
function eventUid(e) {
  return [e.type, e.eventId, e.sessionId, e.tenantId].filter((v) => v).join("-");
}
function isNullRedirectEvent({ type, error }) {
  return type === "unknown" && error?.code === `auth/${"no-auth-event"}`;
}
function isRedirectEvent(event) {
  switch (event.type) {
    case "signInViaRedirect":
    case "linkViaRedirect":
    case "reauthViaRedirect":
      return true;
    case "unknown":
      return isNullRedirectEvent(event);
    default:
      return false;
  }
}
async function _getProjectConfig(auth, request = {}) {
  return _performApiRequest(auth, "GET", "/v1/projects", request);
}
var IP_ADDRESS_REGEX = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
var HTTP_REGEX = /^https?/;
async function _validateOrigin(auth) {
  if (auth.config.emulator) {
    return;
  }
  const { authorizedDomains } = await _getProjectConfig(auth);
  for (const domain of authorizedDomains) {
    try {
      if (matchDomain(domain)) {
        return;
      }
    } catch {}
  }
  _fail(auth, "unauthorized-domain");
}
function matchDomain(expected) {
  const currentUrl = _getCurrentUrl();
  const { protocol, hostname } = new URL(currentUrl);
  if (expected.startsWith("chrome-extension://")) {
    const ceUrl = new URL(expected);
    if (ceUrl.hostname === "" && hostname === "") {
      return protocol === "chrome-extension:" && expected.replace("chrome-extension://", "") === currentUrl.replace("chrome-extension://", "");
    }
    return protocol === "chrome-extension:" && ceUrl.hostname === hostname;
  }
  if (!HTTP_REGEX.test(protocol)) {
    return false;
  }
  if (IP_ADDRESS_REGEX.test(expected)) {
    return hostname === expected;
  }
  const escapedDomainPattern = expected.replace(/\./g, "\\.");
  const re = new RegExp("^(.+\\." + escapedDomainPattern + "|" + escapedDomainPattern + ")$", "i");
  return re.test(hostname);
}
var NETWORK_TIMEOUT = new Delay(30000, 60000);
function resetUnloadedGapiModules() {
  const beacon = _window().___jsl;
  if (beacon?.H) {
    for (const hint of Object.keys(beacon.H)) {
      beacon.H[hint].r = beacon.H[hint].r || [];
      beacon.H[hint].L = beacon.H[hint].L || [];
      beacon.H[hint].r = [...beacon.H[hint].L];
      if (beacon.CP) {
        for (let i = 0;i < beacon.CP.length; i++) {
          beacon.CP[i] = null;
        }
      }
    }
  }
}
function loadGapi(auth) {
  return new Promise((resolve, reject) => {
    function loadGapiIframe() {
      resetUnloadedGapiModules();
      gapi.load("gapi.iframes", {
        callback: () => {
          resolve(gapi.iframes.getContext());
        },
        ontimeout: () => {
          resetUnloadedGapiModules();
          reject(_createError(auth, "network-request-failed"));
        },
        timeout: NETWORK_TIMEOUT.get()
      });
    }
    if (_window().gapi?.iframes?.Iframe) {
      resolve(gapi.iframes.getContext());
    } else if (!!_window().gapi?.load) {
      loadGapiIframe();
    } else {
      const cbName = _generateCallbackName("iframefcb");
      _window()[cbName] = () => {
        if (!!gapi.load) {
          loadGapiIframe();
        } else {
          reject(_createError(auth, "network-request-failed"));
        }
      };
      return _loadJS(`${_gapiScriptUrl()}?onload=${cbName}`).catch((e) => reject(e));
    }
  }).catch((error) => {
    cachedGApiLoader = null;
    throw error;
  });
}
var cachedGApiLoader = null;
function _loadGapi(auth) {
  cachedGApiLoader = cachedGApiLoader || loadGapi(auth);
  return cachedGApiLoader;
}
var PING_TIMEOUT = new Delay(5000, 15000);
var IFRAME_PATH = "__/auth/iframe";
var EMULATED_IFRAME_PATH = "emulator/auth/iframe";
var IFRAME_ATTRIBUTES = {
  style: {
    position: "absolute",
    top: "-100px",
    width: "1px",
    height: "1px"
  },
  "aria-hidden": "true",
  tabindex: "-1"
};
var EID_FROM_APIHOST = new Map([
  ["identitytoolkit.googleapis.com", "p"],
  ["staging-identitytoolkit.sandbox.googleapis.com", "s"],
  ["test-identitytoolkit.sandbox.googleapis.com", "t"]
]);
function getIframeUrl(auth) {
  const config = auth.config;
  _assert(config.authDomain, auth, "auth-domain-config-required");
  const url = config.emulator ? _emulatorUrl(config, EMULATED_IFRAME_PATH) : `https://${auth.config.authDomain}/${IFRAME_PATH}`;
  const params = {
    apiKey: config.apiKey,
    appName: auth.name,
    v: SDK_VERSION
  };
  const eid = EID_FROM_APIHOST.get(auth.config.apiHost);
  if (eid) {
    params.eid = eid;
  }
  const frameworks = auth._getFrameworks();
  if (frameworks.length) {
    params.fw = frameworks.join(",");
  }
  return `${url}?${querystring(params).slice(1)}`;
}
async function _openIframe(auth) {
  const context = await _loadGapi(auth);
  const gapi2 = _window().gapi;
  _assert(gapi2, auth, "internal-error");
  return context.open({
    where: document.body,
    url: getIframeUrl(auth),
    messageHandlersFilter: gapi2.iframes.CROSS_ORIGIN_IFRAMES_FILTER,
    attributes: IFRAME_ATTRIBUTES,
    dontclear: true
  }, (iframe) => new Promise(async (resolve, reject) => {
    await iframe.restyle({
      setHideOnLeave: false
    });
    const networkError = _createError(auth, "network-request-failed");
    const networkErrorTimer = _window().setTimeout(() => {
      reject(networkError);
    }, PING_TIMEOUT.get());
    function clearTimerAndResolve() {
      _window().clearTimeout(networkErrorTimer);
      resolve(iframe);
    }
    iframe.ping(clearTimerAndResolve).then(clearTimerAndResolve, () => {
      reject(networkError);
    });
  }));
}
var BASE_POPUP_OPTIONS = {
  location: "yes",
  resizable: "yes",
  statusbar: "yes",
  toolbar: "no"
};
var DEFAULT_WIDTH = 500;
var DEFAULT_HEIGHT = 600;
var TARGET_BLANK = "_blank";
var FIREFOX_EMPTY_URL = "http://localhost";

class AuthPopup {
  constructor(window2) {
    this.window = window2;
    this.associatedEvent = null;
  }
  close() {
    if (this.window) {
      try {
        this.window.close();
      } catch (e) {}
    }
  }
}
function _open(auth, url, name, width = DEFAULT_WIDTH, height = DEFAULT_HEIGHT) {
  const top = Math.max((window.screen.availHeight - height) / 2, 0).toString();
  const left = Math.max((window.screen.availWidth - width) / 2, 0).toString();
  let target = "";
  const options = {
    ...BASE_POPUP_OPTIONS,
    width: width.toString(),
    height: height.toString(),
    top,
    left
  };
  const ua = getUA().toLowerCase();
  if (name) {
    target = _isChromeIOS(ua) ? TARGET_BLANK : name;
  }
  if (_isFirefox(ua)) {
    url = url || FIREFOX_EMPTY_URL;
    options.scrollbars = "yes";
  }
  const optionsString = Object.entries(options).reduce((accum, [key, value]) => `${accum}${key}=${value},`, "");
  if (_isIOSStandalone(ua) && target !== "_self") {
    openAsNewWindowIOS(url || "", target);
    return new AuthPopup(null);
  }
  const newWin = window.open(url || "", target, optionsString);
  _assert(newWin, auth, "popup-blocked");
  try {
    newWin.focus();
  } catch (e) {}
  return new AuthPopup(newWin);
}
function openAsNewWindowIOS(url, target) {
  const el = document.createElement("a");
  el.href = url;
  el.target = target;
  const click = document.createEvent("MouseEvent");
  click.initMouseEvent("click", true, true, window, 1, 0, 0, 0, 0, false, false, false, false, 1, null);
  el.dispatchEvent(click);
}
var WIDGET_PATH = "__/auth/handler";
var EMULATOR_WIDGET_PATH = "emulator/auth/handler";
var FIREBASE_APP_CHECK_FRAGMENT_ID = encodeURIComponent("fac");
async function _getRedirectUrl(auth, provider, authType, redirectUrl, eventId, additionalParams) {
  _assert(auth.config.authDomain, auth, "auth-domain-config-required");
  _assert(auth.config.apiKey, auth, "invalid-api-key");
  const params = {
    apiKey: auth.config.apiKey,
    appName: auth.name,
    authType,
    redirectUrl,
    v: SDK_VERSION,
    eventId
  };
  if (provider instanceof FederatedAuthProvider) {
    provider.setDefaultLanguage(auth.languageCode);
    params.providerId = provider.providerId || "";
    if (!isEmpty(provider.getCustomParameters())) {
      params.customParameters = JSON.stringify(provider.getCustomParameters());
    }
    for (const [key, value] of Object.entries(additionalParams || {})) {
      params[key] = value;
    }
  }
  if (provider instanceof BaseOAuthProvider) {
    const scopes = provider.getScopes().filter((scope) => scope !== "");
    if (scopes.length > 0) {
      params.scopes = scopes.join(",");
    }
  }
  if (auth.tenantId) {
    params.tid = auth.tenantId;
  }
  const paramsDict = params;
  for (const key of Object.keys(paramsDict)) {
    if (paramsDict[key] === undefined) {
      delete paramsDict[key];
    }
  }
  const appCheckToken = await auth._getAppCheckToken();
  const appCheckTokenFragment = appCheckToken ? `#${FIREBASE_APP_CHECK_FRAGMENT_ID}=${encodeURIComponent(appCheckToken)}` : "";
  return `${getHandlerBase(auth)}?${querystring(paramsDict).slice(1)}${appCheckTokenFragment}`;
}
function getHandlerBase({ config }) {
  if (!config.emulator) {
    return `https://${config.authDomain}/${WIDGET_PATH}`;
  }
  return _emulatorUrl(config, EMULATOR_WIDGET_PATH);
}
var WEB_STORAGE_SUPPORT_KEY = "webStorageSupport";

class BrowserPopupRedirectResolver {
  constructor() {
    this.eventManagers = {};
    this.iframes = {};
    this.originValidationPromises = {};
    this._redirectPersistence = browserSessionPersistence;
    this._completeRedirectFn = _getRedirectResult;
    this._overrideRedirectResult = _overrideRedirectResult;
  }
  async _openPopup(auth, provider, authType, eventId) {
    debugAssert(this.eventManagers[auth._key()]?.manager, "_initialize() not called before _openPopup()");
    const url = await _getRedirectUrl(auth, provider, authType, _getCurrentUrl(), eventId);
    return _open(auth, url, _generateEventId());
  }
  async _openRedirect(auth, provider, authType, eventId) {
    await this._originValidation(auth);
    const url = await _getRedirectUrl(auth, provider, authType, _getCurrentUrl(), eventId);
    _setWindowLocation(url);
    return new Promise(() => {});
  }
  _initialize(auth) {
    const key = auth._key();
    if (this.eventManagers[key]) {
      const { manager, promise } = this.eventManagers[key];
      if (manager) {
        return Promise.resolve(manager);
      } else {
        debugAssert(promise, "If manager is not set, promise should be");
        return promise;
      }
    }
    const promise = this.initAndGetManager(auth);
    this.eventManagers[key] = { promise };
    promise.catch(() => {
      delete this.eventManagers[key];
    });
    return promise;
  }
  async initAndGetManager(auth) {
    const iframe = await _openIframe(auth);
    const manager = new AuthEventManager(auth);
    iframe.register("authEvent", (iframeEvent) => {
      _assert(iframeEvent?.authEvent, auth, "invalid-auth-event");
      const handled = manager.onEvent(iframeEvent.authEvent);
      return { status: handled ? "ACK" : "ERROR" };
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
    this.eventManagers[auth._key()] = { manager };
    this.iframes[auth._key()] = iframe;
    return manager;
  }
  _isIframeWebStorageSupported(auth, cb) {
    const iframe = this.iframes[auth._key()];
    iframe.send(WEB_STORAGE_SUPPORT_KEY, { type: WEB_STORAGE_SUPPORT_KEY }, (result) => {
      const isSupported = result?.[0]?.[WEB_STORAGE_SUPPORT_KEY];
      if (isSupported !== undefined) {
        cb(!!isSupported);
      }
      _fail(auth, "internal-error");
    }, gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER);
  }
  _originValidation(auth) {
    const key = auth._key();
    if (!this.originValidationPromises[key]) {
      this.originValidationPromises[key] = _validateOrigin(auth);
    }
    return this.originValidationPromises[key];
  }
  get _shouldInitProactively() {
    return _isMobileBrowser() || _isSafari() || _isIOS();
  }
}
var browserPopupRedirectResolver = BrowserPopupRedirectResolver;

class MultiFactorAssertionImpl {
  constructor(factorId) {
    this.factorId = factorId;
  }
  _process(auth, session, displayName) {
    switch (session.type) {
      case "enroll":
        return this._finalizeEnroll(auth, session.credential, displayName);
      case "signin":
        return this._finalizeSignIn(auth, session.credential);
      default:
        return debugFail("unexpected MultiFactorSessionType");
    }
  }
}

class PhoneMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
  constructor(credential) {
    super("phone");
    this.credential = credential;
  }
  static _fromCredential(credential) {
    return new PhoneMultiFactorAssertionImpl(credential);
  }
  _finalizeEnroll(auth, idToken, displayName) {
    return finalizeEnrollPhoneMfa(auth, {
      idToken,
      displayName,
      phoneVerificationInfo: this.credential._makeVerificationRequest()
    });
  }
  _finalizeSignIn(auth, mfaPendingCredential) {
    return finalizeSignInPhoneMfa(auth, {
      mfaPendingCredential,
      phoneVerificationInfo: this.credential._makeVerificationRequest()
    });
  }
}

class PhoneMultiFactorGenerator {
  constructor() {}
  static assertion(credential) {
    return PhoneMultiFactorAssertionImpl._fromCredential(credential);
  }
}
PhoneMultiFactorGenerator.FACTOR_ID = "phone";

class TotpMultiFactorGenerator {
  static assertionForEnrollment(secret, oneTimePassword) {
    return TotpMultiFactorAssertionImpl._fromSecret(secret, oneTimePassword);
  }
  static assertionForSignIn(enrollmentId, oneTimePassword) {
    return TotpMultiFactorAssertionImpl._fromEnrollmentId(enrollmentId, oneTimePassword);
  }
  static async generateSecret(session) {
    const mfaSession = session;
    _assert(typeof mfaSession.user?.auth !== "undefined", "internal-error");
    const response = await startEnrollTotpMfa(mfaSession.user.auth, {
      idToken: mfaSession.credential,
      totpEnrollmentInfo: {}
    });
    return TotpSecret._fromStartTotpMfaEnrollmentResponse(response, mfaSession.user.auth);
  }
}
TotpMultiFactorGenerator.FACTOR_ID = "totp";

class TotpMultiFactorAssertionImpl extends MultiFactorAssertionImpl {
  constructor(otp, enrollmentId, secret) {
    super("totp");
    this.otp = otp;
    this.enrollmentId = enrollmentId;
    this.secret = secret;
  }
  static _fromSecret(secret, otp) {
    return new TotpMultiFactorAssertionImpl(otp, undefined, secret);
  }
  static _fromEnrollmentId(enrollmentId, otp) {
    return new TotpMultiFactorAssertionImpl(otp, enrollmentId);
  }
  async _finalizeEnroll(auth, idToken, displayName) {
    _assert(typeof this.secret !== "undefined", auth, "argument-error");
    return finalizeEnrollTotpMfa(auth, {
      idToken,
      displayName,
      totpVerificationInfo: this.secret._makeTotpVerificationInfo(this.otp)
    });
  }
  async _finalizeSignIn(auth, mfaPendingCredential) {
    _assert(this.enrollmentId !== undefined && this.otp !== undefined, auth, "argument-error");
    const totpVerificationInfo = { verificationCode: this.otp };
    return finalizeSignInTotpMfa(auth, {
      mfaPendingCredential,
      mfaEnrollmentId: this.enrollmentId,
      totpVerificationInfo
    });
  }
}

class TotpSecret {
  constructor(secretKey, hashingAlgorithm, codeLength, codeIntervalSeconds, enrollmentCompletionDeadline, sessionInfo, auth) {
    this.sessionInfo = sessionInfo;
    this.auth = auth;
    this.secretKey = secretKey;
    this.hashingAlgorithm = hashingAlgorithm;
    this.codeLength = codeLength;
    this.codeIntervalSeconds = codeIntervalSeconds;
    this.enrollmentCompletionDeadline = enrollmentCompletionDeadline;
  }
  static _fromStartTotpMfaEnrollmentResponse(response, auth) {
    return new TotpSecret(response.totpSessionInfo.sharedSecretKey, response.totpSessionInfo.hashingAlgorithm, response.totpSessionInfo.verificationCodeLength, response.totpSessionInfo.periodSec, new Date(response.totpSessionInfo.finalizeEnrollmentTime).toUTCString(), response.totpSessionInfo.sessionInfo, auth);
  }
  _makeTotpVerificationInfo(otp) {
    return { sessionInfo: this.sessionInfo, verificationCode: otp };
  }
  generateQrCodeUrl(accountName, issuer) {
    let useDefaults = false;
    if (_isEmptyString(accountName) || _isEmptyString(issuer)) {
      useDefaults = true;
    }
    if (useDefaults) {
      if (_isEmptyString(accountName)) {
        accountName = this.auth.currentUser?.email || "unknownuser";
      }
      if (_isEmptyString(issuer)) {
        issuer = this.auth.name;
      }
    }
    return `otpauth://totp/${issuer}:${accountName}?secret=${this.secretKey}&issuer=${issuer}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`;
  }
}
function _isEmptyString(input) {
  return typeof input === "undefined" || input?.length === 0;
}
var name4 = "@firebase/auth";
var version4 = "1.13.13";

class AuthInterop {
  constructor(auth) {
    this.auth = auth;
    this.internalListeners = new Map;
  }
  getUid() {
    this.assertAuthConfigured();
    return this.auth.currentUser?.uid || null;
  }
  async getToken(forceRefresh) {
    this.assertAuthConfigured();
    await this.auth._initializationPromise;
    if (!this.auth.currentUser) {
      return null;
    }
    const accessToken = await this.auth.currentUser.getIdToken(forceRefresh);
    return { accessToken };
  }
  addAuthTokenListener(listener) {
    this.assertAuthConfigured();
    if (this.internalListeners.has(listener)) {
      return;
    }
    const unsubscribe = this.auth.onIdTokenChanged((user) => {
      listener(user?.stsTokenManager.accessToken || null);
    });
    this.internalListeners.set(listener, unsubscribe);
    this.updateProactiveRefresh();
  }
  removeAuthTokenListener(listener) {
    this.assertAuthConfigured();
    const unsubscribe = this.internalListeners.get(listener);
    if (!unsubscribe) {
      return;
    }
    this.internalListeners.delete(listener);
    unsubscribe();
    this.updateProactiveRefresh();
  }
  assertAuthConfigured() {
    _assert(this.auth._initializationPromise, "dependent-sdk-initialized-before-auth");
  }
  updateProactiveRefresh() {
    if (this.internalListeners.size > 0) {
      this.auth._startProactiveRefresh();
    } else {
      this.auth._stopProactiveRefresh();
    }
  }
}
function getVersionForPlatform(clientPlatform) {
  switch (clientPlatform) {
    case "Node":
      return "node";
    case "ReactNative":
      return "rn";
    case "Worker":
      return "webworker";
    case "Cordova":
      return "cordova";
    case "WebExtension":
      return "web-extension";
    default:
      return;
  }
}
function registerAuth(clientPlatform) {
  _registerComponent(new Component("auth", (container, { options: deps }) => {
    const app = container.getProvider("app").getImmediate();
    const heartbeatServiceProvider = container.getProvider("heartbeat");
    const appCheckServiceProvider = container.getProvider("app-check-internal");
    const { apiKey, authDomain } = app.options;
    _assert(apiKey && !apiKey.includes(":"), "invalid-api-key", { appName: app.name });
    const config = {
      apiKey,
      authDomain,
      clientPlatform,
      apiHost: "identitytoolkit.googleapis.com",
      tokenApiHost: "securetoken.googleapis.com",
      apiScheme: "https",
      sdkClientVersion: _getClientVersion(clientPlatform)
    };
    const authInstance = new AuthImpl(app, heartbeatServiceProvider, appCheckServiceProvider, config);
    _initializeAuthInstance(authInstance, deps);
    return authInstance;
  }, "PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((container, _instanceIdentifier, _instance) => {
    const authInternalProvider = container.getProvider("auth-internal");
    authInternalProvider.initialize();
  }));
  _registerComponent(new Component("auth-internal", (container) => {
    const auth = _castAuth(container.getProvider("auth").getImmediate());
    return ((auth) => new AuthInterop(auth))(auth);
  }, "PRIVATE").setInstantiationMode("EXPLICIT"));
  registerVersion(name4, version4, getVersionForPlatform(clientPlatform));
  registerVersion(name4, version4, "esm2020");
}
function getScriptParentElement() {
  return document.getElementsByTagName("head")?.[0] ?? document;
}
function _loadJSInBrowser(url) {
  return new Promise((resolve, reject) => {
    const el = document.createElement("script");
    try {
      _setTrustedScriptSrc(el, url);
    } catch (e) {
      reject(e);
      return;
    }
    el.onload = resolve;
    el.onerror = (e) => {
      const error = _createError("internal-error");
      error.customData = e;
      reject(error);
    };
    el.type = "text/javascript";
    el.charset = "UTF-8";
    getScriptParentElement().appendChild(el);
  });
}
var DEFAULT_ID_TOKEN_MAX_AGE = 5 * 60;
var authIdTokenMaxAge = getExperimentalSetting("authIdTokenMaxAge") || DEFAULT_ID_TOKEN_MAX_AGE;
var lastPostedIdToken = null;
var mintCookieFactory = (url) => async (user) => {
  const idTokenResult = user && await user.getIdTokenResult();
  const idTokenAge = idTokenResult && (new Date().getTime() - Date.parse(idTokenResult.issuedAtTime)) / 1000;
  if (idTokenAge && idTokenAge > authIdTokenMaxAge) {
    return;
  }
  const idToken = idTokenResult?.token;
  if (lastPostedIdToken === idToken) {
    return;
  }
  lastPostedIdToken = idToken;
  await fetch(url, {
    method: idToken ? "POST" : "DELETE",
    headers: idToken ? {
      Authorization: `Bearer ${idToken}`
    } : {}
  });
};
function getAuth(app = getApp()) {
  const provider = _getProvider(app, "auth");
  if (provider.isInitialized()) {
    return provider.getImmediate();
  }
  const auth = initializeAuth(app, {
    popupRedirectResolver: browserPopupRedirectResolver,
    persistence: [
      indexedDBLocalPersistence,
      browserLocalPersistence,
      browserSessionPersistence
    ]
  });
  const authTokenSyncPath = getExperimentalSetting("authTokenSyncURL");
  if (authTokenSyncPath && typeof isSecureContext === "boolean" && isSecureContext) {
    const authTokenSyncUrl = new URL(authTokenSyncPath, location.origin);
    if (location.origin === authTokenSyncUrl.origin) {
      const mintCookie = mintCookieFactory(authTokenSyncUrl.toString());
      beforeAuthStateChanged(auth, mintCookie, () => mintCookie(auth.currentUser));
      onIdTokenChanged(auth, (user) => mintCookie(user));
    }
  }
  const authEmulatorHost = getDefaultEmulatorHost("auth");
  if (authEmulatorHost) {
    connectAuthEmulator(auth, `http://${authEmulatorHost}`);
  }
  return auth;
}
_setExternalJSProvider({
  loadJS: _loadJSInBrowser,
  gapiScript: "https://apis.google.com/js/api.js",
  recaptchaV2Script: "https://www.google.com/recaptcha/api.js",
  recaptchaEnterpriseScript: "https://www.google.com/recaptcha/enterprise.js?render="
});
registerAuth("Browser");
// node_modules/@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js
var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var bloom_blob_es2018 = {};
var Integer;
var Md5;
(function() {
  var h;
  function k(d, a) {
    function c() {}
    c.prototype = a.prototype;
    d.F = a.prototype;
    d.prototype = new c;
    d.prototype.constructor = d;
    d.D = function(f, e, g) {
      for (var b = Array(arguments.length - 2), r = 2;r < arguments.length; r++)
        b[r - 2] = arguments[r];
      return a.prototype[e].apply(f, b);
    };
  }
  function l() {
    this.blockSize = -1;
  }
  function m() {
    this.blockSize = -1;
    this.blockSize = 64;
    this.g = Array(4);
    this.C = Array(this.blockSize);
    this.o = this.h = 0;
    this.u();
  }
  k(m, l);
  m.prototype.u = function() {
    this.g[0] = 1732584193;
    this.g[1] = 4023233417;
    this.g[2] = 2562383102;
    this.g[3] = 271733878;
    this.o = this.h = 0;
  };
  function n(d, a, c) {
    c || (c = 0);
    const f = Array(16);
    if (typeof a === "string")
      for (var e = 0;e < 16; ++e)
        f[e] = a.charCodeAt(c++) | a.charCodeAt(c++) << 8 | a.charCodeAt(c++) << 16 | a.charCodeAt(c++) << 24;
    else
      for (e = 0;e < 16; ++e)
        f[e] = a[c++] | a[c++] << 8 | a[c++] << 16 | a[c++] << 24;
    a = d.g[0];
    c = d.g[1];
    e = d.g[2];
    let g = d.g[3], b;
    b = a + (g ^ c & (e ^ g)) + f[0] + 3614090360 & 4294967295;
    a = c + (b << 7 & 4294967295 | b >>> 25);
    b = g + (e ^ a & (c ^ e)) + f[1] + 3905402710 & 4294967295;
    g = a + (b << 12 & 4294967295 | b >>> 20);
    b = e + (c ^ g & (a ^ c)) + f[2] + 606105819 & 4294967295;
    e = g + (b << 17 & 4294967295 | b >>> 15);
    b = c + (a ^ e & (g ^ a)) + f[3] + 3250441966 & 4294967295;
    c = e + (b << 22 & 4294967295 | b >>> 10);
    b = a + (g ^ c & (e ^ g)) + f[4] + 4118548399 & 4294967295;
    a = c + (b << 7 & 4294967295 | b >>> 25);
    b = g + (e ^ a & (c ^ e)) + f[5] + 1200080426 & 4294967295;
    g = a + (b << 12 & 4294967295 | b >>> 20);
    b = e + (c ^ g & (a ^ c)) + f[6] + 2821735955 & 4294967295;
    e = g + (b << 17 & 4294967295 | b >>> 15);
    b = c + (a ^ e & (g ^ a)) + f[7] + 4249261313 & 4294967295;
    c = e + (b << 22 & 4294967295 | b >>> 10);
    b = a + (g ^ c & (e ^ g)) + f[8] + 1770035416 & 4294967295;
    a = c + (b << 7 & 4294967295 | b >>> 25);
    b = g + (e ^ a & (c ^ e)) + f[9] + 2336552879 & 4294967295;
    g = a + (b << 12 & 4294967295 | b >>> 20);
    b = e + (c ^ g & (a ^ c)) + f[10] + 4294925233 & 4294967295;
    e = g + (b << 17 & 4294967295 | b >>> 15);
    b = c + (a ^ e & (g ^ a)) + f[11] + 2304563134 & 4294967295;
    c = e + (b << 22 & 4294967295 | b >>> 10);
    b = a + (g ^ c & (e ^ g)) + f[12] + 1804603682 & 4294967295;
    a = c + (b << 7 & 4294967295 | b >>> 25);
    b = g + (e ^ a & (c ^ e)) + f[13] + 4254626195 & 4294967295;
    g = a + (b << 12 & 4294967295 | b >>> 20);
    b = e + (c ^ g & (a ^ c)) + f[14] + 2792965006 & 4294967295;
    e = g + (b << 17 & 4294967295 | b >>> 15);
    b = c + (a ^ e & (g ^ a)) + f[15] + 1236535329 & 4294967295;
    c = e + (b << 22 & 4294967295 | b >>> 10);
    b = a + (e ^ g & (c ^ e)) + f[1] + 4129170786 & 4294967295;
    a = c + (b << 5 & 4294967295 | b >>> 27);
    b = g + (c ^ e & (a ^ c)) + f[6] + 3225465664 & 4294967295;
    g = a + (b << 9 & 4294967295 | b >>> 23);
    b = e + (a ^ c & (g ^ a)) + f[11] + 643717713 & 4294967295;
    e = g + (b << 14 & 4294967295 | b >>> 18);
    b = c + (g ^ a & (e ^ g)) + f[0] + 3921069994 & 4294967295;
    c = e + (b << 20 & 4294967295 | b >>> 12);
    b = a + (e ^ g & (c ^ e)) + f[5] + 3593408605 & 4294967295;
    a = c + (b << 5 & 4294967295 | b >>> 27);
    b = g + (c ^ e & (a ^ c)) + f[10] + 38016083 & 4294967295;
    g = a + (b << 9 & 4294967295 | b >>> 23);
    b = e + (a ^ c & (g ^ a)) + f[15] + 3634488961 & 4294967295;
    e = g + (b << 14 & 4294967295 | b >>> 18);
    b = c + (g ^ a & (e ^ g)) + f[4] + 3889429448 & 4294967295;
    c = e + (b << 20 & 4294967295 | b >>> 12);
    b = a + (e ^ g & (c ^ e)) + f[9] + 568446438 & 4294967295;
    a = c + (b << 5 & 4294967295 | b >>> 27);
    b = g + (c ^ e & (a ^ c)) + f[14] + 3275163606 & 4294967295;
    g = a + (b << 9 & 4294967295 | b >>> 23);
    b = e + (a ^ c & (g ^ a)) + f[3] + 4107603335 & 4294967295;
    e = g + (b << 14 & 4294967295 | b >>> 18);
    b = c + (g ^ a & (e ^ g)) + f[8] + 1163531501 & 4294967295;
    c = e + (b << 20 & 4294967295 | b >>> 12);
    b = a + (e ^ g & (c ^ e)) + f[13] + 2850285829 & 4294967295;
    a = c + (b << 5 & 4294967295 | b >>> 27);
    b = g + (c ^ e & (a ^ c)) + f[2] + 4243563512 & 4294967295;
    g = a + (b << 9 & 4294967295 | b >>> 23);
    b = e + (a ^ c & (g ^ a)) + f[7] + 1735328473 & 4294967295;
    e = g + (b << 14 & 4294967295 | b >>> 18);
    b = c + (g ^ a & (e ^ g)) + f[12] + 2368359562 & 4294967295;
    c = e + (b << 20 & 4294967295 | b >>> 12);
    b = a + (c ^ e ^ g) + f[5] + 4294588738 & 4294967295;
    a = c + (b << 4 & 4294967295 | b >>> 28);
    b = g + (a ^ c ^ e) + f[8] + 2272392833 & 4294967295;
    g = a + (b << 11 & 4294967295 | b >>> 21);
    b = e + (g ^ a ^ c) + f[11] + 1839030562 & 4294967295;
    e = g + (b << 16 & 4294967295 | b >>> 16);
    b = c + (e ^ g ^ a) + f[14] + 4259657740 & 4294967295;
    c = e + (b << 23 & 4294967295 | b >>> 9);
    b = a + (c ^ e ^ g) + f[1] + 2763975236 & 4294967295;
    a = c + (b << 4 & 4294967295 | b >>> 28);
    b = g + (a ^ c ^ e) + f[4] + 1272893353 & 4294967295;
    g = a + (b << 11 & 4294967295 | b >>> 21);
    b = e + (g ^ a ^ c) + f[7] + 4139469664 & 4294967295;
    e = g + (b << 16 & 4294967295 | b >>> 16);
    b = c + (e ^ g ^ a) + f[10] + 3200236656 & 4294967295;
    c = e + (b << 23 & 4294967295 | b >>> 9);
    b = a + (c ^ e ^ g) + f[13] + 681279174 & 4294967295;
    a = c + (b << 4 & 4294967295 | b >>> 28);
    b = g + (a ^ c ^ e) + f[0] + 3936430074 & 4294967295;
    g = a + (b << 11 & 4294967295 | b >>> 21);
    b = e + (g ^ a ^ c) + f[3] + 3572445317 & 4294967295;
    e = g + (b << 16 & 4294967295 | b >>> 16);
    b = c + (e ^ g ^ a) + f[6] + 76029189 & 4294967295;
    c = e + (b << 23 & 4294967295 | b >>> 9);
    b = a + (c ^ e ^ g) + f[9] + 3654602809 & 4294967295;
    a = c + (b << 4 & 4294967295 | b >>> 28);
    b = g + (a ^ c ^ e) + f[12] + 3873151461 & 4294967295;
    g = a + (b << 11 & 4294967295 | b >>> 21);
    b = e + (g ^ a ^ c) + f[15] + 530742520 & 4294967295;
    e = g + (b << 16 & 4294967295 | b >>> 16);
    b = c + (e ^ g ^ a) + f[2] + 3299628645 & 4294967295;
    c = e + (b << 23 & 4294967295 | b >>> 9);
    b = a + (e ^ (c | ~g)) + f[0] + 4096336452 & 4294967295;
    a = c + (b << 6 & 4294967295 | b >>> 26);
    b = g + (c ^ (a | ~e)) + f[7] + 1126891415 & 4294967295;
    g = a + (b << 10 & 4294967295 | b >>> 22);
    b = e + (a ^ (g | ~c)) + f[14] + 2878612391 & 4294967295;
    e = g + (b << 15 & 4294967295 | b >>> 17);
    b = c + (g ^ (e | ~a)) + f[5] + 4237533241 & 4294967295;
    c = e + (b << 21 & 4294967295 | b >>> 11);
    b = a + (e ^ (c | ~g)) + f[12] + 1700485571 & 4294967295;
    a = c + (b << 6 & 4294967295 | b >>> 26);
    b = g + (c ^ (a | ~e)) + f[3] + 2399980690 & 4294967295;
    g = a + (b << 10 & 4294967295 | b >>> 22);
    b = e + (a ^ (g | ~c)) + f[10] + 4293915773 & 4294967295;
    e = g + (b << 15 & 4294967295 | b >>> 17);
    b = c + (g ^ (e | ~a)) + f[1] + 2240044497 & 4294967295;
    c = e + (b << 21 & 4294967295 | b >>> 11);
    b = a + (e ^ (c | ~g)) + f[8] + 1873313359 & 4294967295;
    a = c + (b << 6 & 4294967295 | b >>> 26);
    b = g + (c ^ (a | ~e)) + f[15] + 4264355552 & 4294967295;
    g = a + (b << 10 & 4294967295 | b >>> 22);
    b = e + (a ^ (g | ~c)) + f[6] + 2734768916 & 4294967295;
    e = g + (b << 15 & 4294967295 | b >>> 17);
    b = c + (g ^ (e | ~a)) + f[13] + 1309151649 & 4294967295;
    c = e + (b << 21 & 4294967295 | b >>> 11);
    b = a + (e ^ (c | ~g)) + f[4] + 4149444226 & 4294967295;
    a = c + (b << 6 & 4294967295 | b >>> 26);
    b = g + (c ^ (a | ~e)) + f[11] + 3174756917 & 4294967295;
    g = a + (b << 10 & 4294967295 | b >>> 22);
    b = e + (a ^ (g | ~c)) + f[2] + 718787259 & 4294967295;
    e = g + (b << 15 & 4294967295 | b >>> 17);
    b = c + (g ^ (e | ~a)) + f[9] + 3951481745 & 4294967295;
    d.g[0] = d.g[0] + a & 4294967295;
    d.g[1] = d.g[1] + (e + (b << 21 & 4294967295 | b >>> 11)) & 4294967295;
    d.g[2] = d.g[2] + e & 4294967295;
    d.g[3] = d.g[3] + g & 4294967295;
  }
  m.prototype.v = function(d, a) {
    a === undefined && (a = d.length);
    const c = a - this.blockSize, f = this.C;
    let e = this.h, g = 0;
    for (;g < a; ) {
      if (e == 0)
        for (;g <= c; )
          n(this, d, g), g += this.blockSize;
      if (typeof d === "string")
        for (;g < a; ) {
          if (f[e++] = d.charCodeAt(g++), e == this.blockSize) {
            n(this, f);
            e = 0;
            break;
          }
        }
      else
        for (;g < a; )
          if (f[e++] = d[g++], e == this.blockSize) {
            n(this, f);
            e = 0;
            break;
          }
    }
    this.h = e;
    this.o += a;
  };
  m.prototype.A = function() {
    var d = Array((this.h < 56 ? this.blockSize : this.blockSize * 2) - this.h);
    d[0] = 128;
    for (var a = 1;a < d.length - 8; ++a)
      d[a] = 0;
    a = this.o * 8;
    for (var c = d.length - 8;c < d.length; ++c)
      d[c] = a & 255, a /= 256;
    this.v(d);
    d = Array(16);
    a = 0;
    for (c = 0;c < 4; ++c)
      for (let f = 0;f < 32; f += 8)
        d[a++] = this.g[c] >>> f & 255;
    return d;
  };
  function p(d, a) {
    var c = q;
    return Object.prototype.hasOwnProperty.call(c, d) ? c[d] : c[d] = a(d);
  }
  function t(d, a) {
    this.h = a;
    const c = [];
    let f = true;
    for (let e = d.length - 1;e >= 0; e--) {
      const g = d[e] | 0;
      f && g == a || (c[e] = g, f = false);
    }
    this.g = c;
  }
  var q = {};
  function u(d) {
    return -128 <= d && d < 128 ? p(d, function(a) {
      return new t([a | 0], a < 0 ? -1 : 0);
    }) : new t([d | 0], d < 0 ? -1 : 0);
  }
  function v(d) {
    if (isNaN(d) || !isFinite(d))
      return w;
    if (d < 0)
      return x(v(-d));
    const a = [];
    let c = 1;
    for (let f = 0;d >= c; f++)
      a[f] = d / c | 0, c *= 4294967296;
    return new t(a, 0);
  }
  function y(d, a) {
    if (d.length == 0)
      throw Error("number format error: empty string");
    a = a || 10;
    if (a < 2 || 36 < a)
      throw Error("radix out of range: " + a);
    if (d.charAt(0) == "-")
      return x(y(d.substring(1), a));
    if (d.indexOf("-") >= 0)
      throw Error('number format error: interior "-" character');
    const c = v(Math.pow(a, 8));
    let f = w;
    for (let g = 0;g < d.length; g += 8) {
      var e = Math.min(8, d.length - g);
      const b = parseInt(d.substring(g, g + e), a);
      e < 8 ? (e = v(Math.pow(a, e)), f = f.j(e).add(v(b))) : (f = f.j(c), f = f.add(v(b)));
    }
    return f;
  }
  var w = u(0), z = u(1), A = u(16777216);
  h = t.prototype;
  h.m = function() {
    if (B(this))
      return -x(this).m();
    let d = 0, a = 1;
    for (let c = 0;c < this.g.length; c++) {
      const f = this.i(c);
      d += (f >= 0 ? f : 4294967296 + f) * a;
      a *= 4294967296;
    }
    return d;
  };
  h.toString = function(d) {
    d = d || 10;
    if (d < 2 || 36 < d)
      throw Error("radix out of range: " + d);
    if (C(this))
      return "0";
    if (B(this))
      return "-" + x(this).toString(d);
    const a = v(Math.pow(d, 6));
    var c = this;
    let f = "";
    for (;; ) {
      const e = D(c, a).g;
      c = F(c, e.j(a));
      let g = ((c.g.length > 0 ? c.g[0] : c.h) >>> 0).toString(d);
      c = e;
      if (C(c))
        return g + f;
      for (;g.length < 6; )
        g = "0" + g;
      f = g + f;
    }
  };
  h.i = function(d) {
    return d < 0 ? 0 : d < this.g.length ? this.g[d] : this.h;
  };
  function C(d) {
    if (d.h != 0)
      return false;
    for (let a = 0;a < d.g.length; a++)
      if (d.g[a] != 0)
        return false;
    return true;
  }
  function B(d) {
    return d.h == -1;
  }
  h.l = function(d) {
    d = F(this, d);
    return B(d) ? -1 : C(d) ? 0 : 1;
  };
  function x(d) {
    const a = d.g.length, c = [];
    for (let f = 0;f < a; f++)
      c[f] = ~d.g[f];
    return new t(c, ~d.h).add(z);
  }
  h.abs = function() {
    return B(this) ? x(this) : this;
  };
  h.add = function(d) {
    const a = Math.max(this.g.length, d.g.length), c = [];
    let f = 0;
    for (let e = 0;e <= a; e++) {
      let g = f + (this.i(e) & 65535) + (d.i(e) & 65535), b = (g >>> 16) + (this.i(e) >>> 16) + (d.i(e) >>> 16);
      f = b >>> 16;
      g &= 65535;
      b &= 65535;
      c[e] = b << 16 | g;
    }
    return new t(c, c[c.length - 1] & -2147483648 ? -1 : 0);
  };
  function F(d, a) {
    return d.add(x(a));
  }
  h.j = function(d) {
    if (C(this) || C(d))
      return w;
    if (B(this))
      return B(d) ? x(this).j(x(d)) : x(x(this).j(d));
    if (B(d))
      return x(this.j(x(d)));
    if (this.l(A) < 0 && d.l(A) < 0)
      return v(this.m() * d.m());
    const a = this.g.length + d.g.length, c = [];
    for (var f = 0;f < 2 * a; f++)
      c[f] = 0;
    for (f = 0;f < this.g.length; f++)
      for (let e = 0;e < d.g.length; e++) {
        const g = this.i(f) >>> 16, b = this.i(f) & 65535, r = d.i(e) >>> 16, E = d.i(e) & 65535;
        c[2 * f + 2 * e] += b * E;
        G(c, 2 * f + 2 * e);
        c[2 * f + 2 * e + 1] += g * E;
        G(c, 2 * f + 2 * e + 1);
        c[2 * f + 2 * e + 1] += b * r;
        G(c, 2 * f + 2 * e + 1);
        c[2 * f + 2 * e + 2] += g * r;
        G(c, 2 * f + 2 * e + 2);
      }
    for (d = 0;d < a; d++)
      c[d] = c[2 * d + 1] << 16 | c[2 * d];
    for (d = a;d < 2 * a; d++)
      c[d] = 0;
    return new t(c, 0);
  };
  function G(d, a) {
    for (;(d[a] & 65535) != d[a]; )
      d[a + 1] += d[a] >>> 16, d[a] &= 65535, a++;
  }
  function H(d, a) {
    this.g = d;
    this.h = a;
  }
  function D(d, a) {
    if (C(a))
      throw Error("division by zero");
    if (C(d))
      return new H(w, w);
    if (B(d))
      return a = D(x(d), a), new H(x(a.g), x(a.h));
    if (B(a))
      return a = D(d, x(a)), new H(x(a.g), a.h);
    if (d.g.length > 30) {
      if (B(d) || B(a))
        throw Error("slowDivide_ only works with positive integers.");
      for (var c = z, f = a;f.l(d) <= 0; )
        c = I(c), f = I(f);
      var e = J(c, 1), g = J(f, 1);
      f = J(f, 2);
      for (c = J(c, 2);!C(f); ) {
        var b = g.add(f);
        b.l(d) <= 0 && (e = e.add(c), g = b);
        f = J(f, 1);
        c = J(c, 1);
      }
      a = F(d, e.j(a));
      return new H(e, a);
    }
    for (e = w;d.l(a) >= 0; ) {
      c = Math.max(1, Math.floor(d.m() / a.m()));
      f = Math.ceil(Math.log(c) / Math.LN2);
      f = f <= 48 ? 1 : Math.pow(2, f - 48);
      g = v(c);
      for (b = g.j(a);B(b) || b.l(d) > 0; )
        c -= f, g = v(c), b = g.j(a);
      C(g) && (g = z);
      e = e.add(g);
      d = F(d, b);
    }
    return new H(e, d);
  }
  h.B = function(d) {
    return D(this, d).h;
  };
  h.and = function(d) {
    const a = Math.max(this.g.length, d.g.length), c = [];
    for (let f = 0;f < a; f++)
      c[f] = this.i(f) & d.i(f);
    return new t(c, this.h & d.h);
  };
  h.or = function(d) {
    const a = Math.max(this.g.length, d.g.length), c = [];
    for (let f = 0;f < a; f++)
      c[f] = this.i(f) | d.i(f);
    return new t(c, this.h | d.h);
  };
  h.xor = function(d) {
    const a = Math.max(this.g.length, d.g.length), c = [];
    for (let f = 0;f < a; f++)
      c[f] = this.i(f) ^ d.i(f);
    return new t(c, this.h ^ d.h);
  };
  function I(d) {
    const a = d.g.length + 1, c = [];
    for (let f = 0;f < a; f++)
      c[f] = d.i(f) << 1 | d.i(f - 1) >>> 31;
    return new t(c, d.h);
  }
  function J(d, a) {
    const c = a >> 5;
    a %= 32;
    const f = d.g.length - c, e = [];
    for (let g = 0;g < f; g++)
      e[g] = a > 0 ? d.i(g + c) >>> a | d.i(g + c + 1) << 32 - a : d.i(g + c);
    return new t(e, d.h);
  }
  m.prototype.digest = m.prototype.A;
  m.prototype.reset = m.prototype.u;
  m.prototype.update = m.prototype.v;
  Md5 = bloom_blob_es2018.Md5 = m;
  t.prototype.add = t.prototype.add;
  t.prototype.multiply = t.prototype.j;
  t.prototype.modulo = t.prototype.B;
  t.prototype.compare = t.prototype.l;
  t.prototype.toNumber = t.prototype.m;
  t.prototype.toString = t.prototype.toString;
  t.prototype.getBits = t.prototype.i;
  t.fromNumber = v;
  t.fromString = y;
  Integer = bloom_blob_es2018.Integer = t;
}).apply(typeof commonjsGlobal !== "undefined" ? commonjsGlobal : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : {});

// node_modules/tslib/tslib.es6.mjs
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f)
    throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver))
    throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}

// node_modules/@firebase/firestore/dist/lite/common-jNXmquWZ.esm.js
class User {
  constructor(e) {
    this.uid = e;
  }
  isAuthenticated() {
    return this.uid != null;
  }
  toKey() {
    return this.isAuthenticated() ? "uid:" + this.uid : "anonymous-user";
  }
  isEqual(e) {
    return e.uid === this.uid;
  }
}
User.UNAUTHENTICATED = new User(null), User.GOOGLE_CREDENTIALS = new User("google-credentials-uid"), User.FIRST_PARTY = new User("first-party-uid"), User.MOCK_USER = new User("mock-user");
var s = "13.5.0";
function c(e) {
  s = e;
}
var Te = new Logger("@firebase/firestore");
function a(e, ...t) {
  if (Te.logLevel <= LogLevel.DEBUG) {
    const r = t.map(__PRIVATE_argToString);
    Te.debug(`Firestore (${s}): ${e}`, ...r);
  }
}
function st(e, ...t) {
  if (Te.logLevel <= LogLevel.ERROR) {
    const r = t.map(__PRIVATE_argToString);
    Te.error(`Firestore (${s}): ${e}`, ...r);
  }
}
function __PRIVATE_logWarn(e, ...t) {
  if (Te.logLevel <= LogLevel.WARN) {
    const r = t.map(__PRIVATE_argToString);
    Te.warn(`Firestore (${s}): ${e}`, ...r);
  }
}
function __PRIVATE_argToString(e) {
  if (typeof e == "string")
    return e;
  try {
    return function __PRIVATE_formatJSON(e) {
      return JSON.stringify(e);
    }(e);
  } catch (t) {
    return e;
  }
}
function z(e, t, r) {
  let n = "Unexpected state";
  typeof t == "string" ? n = t : r = t, __PRIVATE__fail(e, n, r);
}
function __PRIVATE__fail(e, t, r) {
  let n = `FIRESTORE (${s}) INTERNAL ASSERTION FAILED: ${t} (ID: ${e.toString(16)})`;
  if (r !== undefined)
    try {
      n += " CONTEXT: " + JSON.stringify(r);
    } catch (e) {
      n += " CONTEXT: " + r;
    }
  throw st(n), new Error(n);
}
function $(e, t, r, n) {
  let i = "Unexpected state";
  typeof r == "string" ? i = r : n = r, e || __PRIVATE__fail(t, i, n);
}
function __PRIVATE_debugCast(e, t) {
  return e;
}
var x = {
  OK: "ok",
  CANCELLED: "cancelled",
  UNKNOWN: "unknown",
  INVALID_ARGUMENT: "invalid-argument",
  DEADLINE_EXCEEDED: "deadline-exceeded",
  NOT_FOUND: "not-found",
  ALREADY_EXISTS: "already-exists",
  PERMISSION_DENIED: "permission-denied",
  UNAUTHENTICATED: "unauthenticated",
  RESOURCE_EXHAUSTED: "resource-exhausted",
  FAILED_PRECONDITION: "failed-precondition",
  ABORTED: "aborted",
  OUT_OF_RANGE: "out-of-range",
  UNIMPLEMENTED: "unimplemented",
  INTERNAL: "internal",
  UNAVAILABLE: "unavailable",
  DATA_LOSS: "data-loss"
};

class k extends FirebaseError {
  constructor(e, t) {
    super(e, t), this.code = e, this.message = t, this.toString = () => `${this.name}: [code=${this.code}]: ${this.message}`;
  }
}

class __PRIVATE_OAuthToken {
  constructor(e, t) {
    this.user = t, this.type = "OAuth", this.headers = new Map, this.headers.set("Authorization", `Bearer ${e}`);
  }
}

class __PRIVATE_EmptyAuthCredentialsProvider {
  getToken() {
    return Promise.resolve(null);
  }
  invalidateToken() {}
  start(e, t) {
    e.enqueueRetryable(() => t(User.UNAUTHENTICATED));
  }
  shutdown() {}
}

class __PRIVATE_EmulatorAuthCredentialsProvider {
  constructor(e) {
    this.token = e, this.changeListener = null;
  }
  getToken() {
    return Promise.resolve(this.token);
  }
  invalidateToken() {}
  start(e, t) {
    this.changeListener = t, e.enqueueRetryable(() => t(this.token.user));
  }
  shutdown() {
    this.changeListener = null;
  }
}

class r {
  constructor(e) {
    this.auth = null, e.onInit((e) => {
      this.auth = e;
    });
  }
  getToken() {
    return this.auth ? this.auth.getToken().then((e) => e ? ($(typeof e.accessToken == "string", 42297, {
      fe: e
    }), new __PRIVATE_OAuthToken(e.accessToken, new User(this.auth.getUid()))) : null) : Promise.resolve(null);
  }
  invalidateToken() {}
  start(e, t) {}
  shutdown() {}
}

class __PRIVATE_FirstPartyToken {
  constructor(e, t, r) {
    this.he = e, this.de = t, this.me = r, this.type = "FirstParty", this.user = User.FIRST_PARTY, this.Ee = new Map;
  }
  Ve() {
    return this.me ? this.me() : null;
  }
  get headers() {
    this.Ee.set("X-Goog-AuthUser", this.he);
    const e = this.Ve();
    return e && this.Ee.set("Authorization", e), this.de && this.Ee.set("X-Goog-Iam-Authorization-Token", this.de), this.Ee;
  }
}

class __PRIVATE_FirstPartyAuthCredentialsProvider {
  constructor(e, t, r) {
    this.he = e, this.de = t, this.me = r;
  }
  getToken() {
    return Promise.resolve(new __PRIVATE_FirstPartyToken(this.he, this.de, this.me));
  }
  start(e, t) {
    e.enqueueRetryable(() => t(User.FIRST_PARTY));
  }
  shutdown() {}
  invalidateToken() {}
}

class AppCheckToken {
  constructor(e) {
    this.value = e, this.type = "AppCheck", this.headers = new Map, e && e.length > 0 && this.headers.set("x-firebase-appcheck", this.value);
  }
}

class o {
  constructor(e, t) {
    this.Te = t, this.appCheck = null, this.Ie = null, _isFirebaseServerApp(e) && e.settings.appCheckToken && (this.Ie = e.settings.appCheckToken), t.onInit((e) => {
      this.appCheck = e;
    });
  }
  getToken() {
    return this.Ie ? Promise.resolve(new AppCheckToken(this.Ie)) : this.appCheck ? this.appCheck.getToken().then((e) => e ? ($(typeof e.token == "string", 3470, {
      tokenResult: e
    }), new AppCheckToken(e.token)) : null) : Promise.resolve(null);
  }
  invalidateToken() {}
  start(e, t) {}
  shutdown() {}
}

class DatabaseInfo {
  constructor(e, t, r, n, i, s, o, a, u, _, c, l, f) {
    this.databaseId = e, this.appId = t, this.persistenceKey = r, this.host = n, this.ssl = i, this.forceLongPolling = s, this.autoDetectLongPolling = o, this.longPollingOptions = a, this.useFetchStreams = u, this.isUsingEmulator = _, this.apiKey = c, this._customHeaders = l, this.grpcFlowControlWindow = f;
  }
}
var Ie = "(default)";

class DatabaseId {
  constructor(e, t) {
    this.projectId = e, this.database = t || Ie;
  }
  static empty() {
    return new DatabaseId("", "");
  }
  get isDefaultDatabase() {
    return this.database === Ie;
  }
  isEqual(e) {
    return e instanceof DatabaseId && e.projectId === this.projectId && e.database === this.database;
  }
}
function h(e, t) {
  if (!Object.prototype.hasOwnProperty.apply(e.options, ["projectId"]))
    throw new k(x.INVALID_ARGUMENT, '"projectId" not provided in firebase.initializeApp.');
  return new DatabaseId(e.options.projectId, t);
}
function __PRIVATE_randomBytes(e) {
  const t = typeof self != "undefined" && (self.crypto || self.msCrypto), r = new Uint8Array(e);
  if (t && typeof t.getRandomValues == "function")
    t.getRandomValues(r);
  else
    for (let t = 0;t < e; t++)
      r[t] = Math.floor(256 * Math.random());
  return r;
}

class __PRIVATE_AutoId {
  static newId() {
    const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", t = 62 * Math.floor(256 / 62);
    let r = "";
    for (;r.length < 20; ) {
      const n = __PRIVATE_randomBytes(40);
      for (let i = 0;i < n.length; ++i)
        r.length < 20 && n[i] < t && (r += e.charAt(n[i] % 62));
    }
    return r;
  }
}
function __PRIVATE_primitiveComparator(e, t) {
  return e < t ? -1 : e > t ? 1 : 0;
}
function __PRIVATE_compareUtf8Strings(e, t) {
  const r = Math.min(e.length, t.length);
  for (let n = 0;n < r; n++) {
    const r = e.charAt(n), i = t.charAt(n);
    if (r !== i)
      return __PRIVATE_isSurrogate(r) === __PRIVATE_isSurrogate(i) ? __PRIVATE_primitiveComparator(r, i) : __PRIVATE_isSurrogate(r) ? 1 : -1;
  }
  return __PRIVATE_primitiveComparator(e.length, t.length);
}
var Ae = 55296;
var Re = 57343;
function __PRIVATE_isSurrogate(e) {
  const t = e.charCodeAt(0);
  return t >= Ae && t <= Re;
}
function __PRIVATE_arrayEquals(e, t, r) {
  return e.length === t.length && e.every((e, n) => r(e, t[n]));
}
var H = "__name__";

class BasePath {
  constructor(e, t, r) {
    t === undefined ? t = 0 : t > e.length && z(637, {
      offset: t,
      range: e.length
    }), r === undefined ? r = e.length - t : r > e.length - t && z(1746, {
      length: r,
      range: e.length - t
    }), this.segments = e, this.offset = t, this.len = r;
  }
  get length() {
    return this.len;
  }
  isEqual(e) {
    return BasePath.comparator(this, e) === 0;
  }
  child(e) {
    const t = this.segments.slice(this.offset, this.limit());
    return e instanceof BasePath ? e.forEach((e) => {
      t.push(e);
    }) : t.push(e), this.construct(t);
  }
  limit() {
    return this.offset + this.length;
  }
  popFirst(e) {
    return e = e === undefined ? 1 : e, this.construct(this.segments, this.offset + e, this.length - e);
  }
  popLast() {
    return this.construct(this.segments, this.offset, this.length - 1);
  }
  firstSegment() {
    return this.segments[this.offset];
  }
  lastSegment() {
    return this.get(this.length - 1);
  }
  get(e) {
    return this.segments[this.offset + e];
  }
  isEmpty() {
    return this.length === 0;
  }
  isPrefixOf(e) {
    if (e.length < this.length)
      return false;
    for (let t = 0;t < this.length; t++)
      if (this.get(t) !== e.get(t))
        return false;
    return true;
  }
  isImmediateParentOf(e) {
    if (this.length + 1 !== e.length)
      return false;
    for (let t = 0;t < this.length; t++)
      if (this.get(t) !== e.get(t))
        return false;
    return true;
  }
  forEach(e) {
    for (let t = this.offset, r = this.limit();t < r; t++)
      e(this.segments[t]);
  }
  toArray() {
    return this.segments.slice(this.offset, this.limit());
  }
  static comparator(e, t) {
    const r = Math.min(e.length, t.length);
    for (let n = 0;n < r; n++) {
      const r = BasePath.compareSegments(e.get(n), t.get(n));
      if (r !== 0)
        return r;
    }
    return __PRIVATE_primitiveComparator(e.length, t.length);
  }
  static compareSegments(e, t) {
    const r = BasePath.isNumericId(e), n = BasePath.isNumericId(t);
    return r && !n ? -1 : !r && n ? 1 : r && n ? BasePath.extractNumericId(e).compare(BasePath.extractNumericId(t)) : __PRIVATE_compareUtf8Strings(e, t);
  }
  static isNumericId(e) {
    return e.startsWith("__id") && e.endsWith("__");
  }
  static extractNumericId(e) {
    return Integer.fromString(e.substring(4, e.length - 2));
  }
}

class ResourcePath extends BasePath {
  construct(e, t, r) {
    return new ResourcePath(e, t, r);
  }
  canonicalString() {
    return this.toArray().join("/");
  }
  toString() {
    return this.canonicalString();
  }
  toStringWithLeadingSlash() {
    return `/${this.canonicalString()}`;
  }
  toUriEncodedString() {
    return this.toArray().map(encodeURIComponent).join("/");
  }
  static fromString(...e) {
    const t = [];
    for (const r of e) {
      if (r.indexOf("//") >= 0)
        throw new k(x.INVALID_ARGUMENT, `Invalid segment (${r}). Paths must not contain // in them.`);
      t.push(...r.split("/").filter((e) => e.length > 0));
    }
    return new ResourcePath(t);
  }
  static emptyPath() {
    return new ResourcePath([]);
  }
}
var Pe = /^[_a-zA-Z][_a-zA-Z0-9]*$/;
var I = class FieldPath extends BasePath {
  construct(e, t, r) {
    return new FieldPath(e, t, r);
  }
  static isValidIdentifier(e) {
    return Pe.test(e);
  }
  canonicalString() {
    return this.toArray().map((e) => (e = e.replace(/\\/g, "\\\\").replace(/`/g, "\\`"), FieldPath.isValidIdentifier(e) || (e = "`" + e + "`"), e)).join(".");
  }
  toString() {
    return this.canonicalString();
  }
  isKeyField() {
    return this.length === 1 && this.get(0) === H;
  }
  static keyField() {
    return new FieldPath([H]);
  }
  static fromServerFormat(e) {
    const t = [];
    let r = "", n = 0;
    const __PRIVATE_addCurrentSegment = () => {
      if (r.length === 0)
        throw new k(x.INVALID_ARGUMENT, `Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);
      t.push(r), r = "";
    };
    let i = false;
    for (;n < e.length; ) {
      const t = e[n];
      if (t === "\\") {
        if (n + 1 === e.length)
          throw new k(x.INVALID_ARGUMENT, "Path has trailing escape character: " + e);
        const t = e[n + 1];
        if (t !== "\\" && t !== "." && t !== "`")
          throw new k(x.INVALID_ARGUMENT, "Path has invalid escape sequence: " + e);
        r += t, n += 2;
      } else
        t === "`" ? (i = !i, n++) : t !== "." || i ? (r += t, n++) : (__PRIVATE_addCurrentSegment(), n++);
    }
    if (__PRIVATE_addCurrentSegment(), i)
      throw new k(x.INVALID_ARGUMENT, "Unterminated ` in path: " + e);
    return new FieldPath(t);
  }
  static emptyPath() {
    return new FieldPath([]);
  }
};

class S {
  constructor(e) {
    this.path = e;
  }
  static fromPath(e) {
    return new S(ResourcePath.fromString(e));
  }
  static fromName(e) {
    return new S(ResourcePath.fromString(e).popFirst(5));
  }
  static empty() {
    return new S(ResourcePath.emptyPath());
  }
  get collectionGroup() {
    return this.path.popLast().lastSegment();
  }
  hasCollectionId(e) {
    return this.path.length >= 2 && this.path.get(this.path.length - 2) === e;
  }
  getCollectionGroup() {
    return this.path.get(this.path.length - 2);
  }
  getCollectionPath() {
    return this.path.popLast();
  }
  isEqual(e) {
    return e !== null && ResourcePath.comparator(this.path, e.path) === 0;
  }
  toString() {
    return this.path.toString();
  }
  static comparator(e, t) {
    return ResourcePath.comparator(e.path, t.path);
  }
  static isDocumentKey(e) {
    return e.length % 2 == 0;
  }
  static fromSegments(e) {
    return new S(new ResourcePath(e.slice()));
  }
}
function Y(e, t, r) {
  if (!r)
    throw new k(x.INVALID_ARGUMENT, `Function ${e}() cannot be called with an empty ${t}.`);
}
function __PRIVATE_validateDocumentPath(e) {
  if (!S.isDocumentKey(e))
    throw new k(x.INVALID_ARGUMENT, `Invalid document reference. Document references must have an even number of segments, but ${e} has ${e.length}.`);
}
function __PRIVATE_validateCollectionPath(e) {
  if (S.isDocumentKey(e))
    throw new k(x.INVALID_ARGUMENT, `Invalid collection reference. Collection references must have an odd number of segments, but ${e} has ${e.length}.`);
}
function E(e) {
  return typeof e == "object" && e !== null && (Object.getPrototypeOf(e) === Object.prototype || Object.getPrototypeOf(e) === null);
}
function __PRIVATE_valueDescription(e) {
  if (e === undefined)
    return "undefined";
  if (e === null)
    return "null";
  if (typeof e == "string")
    return e.length > 20 && (e = `${e.substring(0, 20)}...`), JSON.stringify(e);
  if (typeof e == "number" || typeof e == "boolean")
    return "" + e;
  if (typeof e == "object") {
    if (e instanceof Array)
      return "an array";
    {
      const t = function __PRIVATE_tryGetCustomObjectType(e) {
        if (e.constructor)
          return e.constructor.name;
        return null;
      }(e);
      return t ? `a custom ${t} object` : "an object";
    }
  }
  return typeof e == "function" ? "a function" : z(12329, {
    type: typeof e
  });
}
function f(e, t) {
  if ("_delegate" in e && (e = e._delegate), !(e instanceof t)) {
    if (t.name === e.constructor.name)
      throw new k(x.INVALID_ARGUMENT, "Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");
    {
      const r = __PRIVATE_valueDescription(e);
      throw new k(x.INVALID_ARGUMENT, `Expected type '${t.name}', but it was: ${r}`);
    }
  }
  return e;
}
function __PRIVATE_validatePositiveNumber(e, t) {
  if (t <= 0)
    throw new k(x.INVALID_ARGUMENT, `Function ${e}() requires a positive number, but it was: ${t}.`);
}
function __PRIVATE_cloneLongPollingOptions(e) {
  const t = {};
  return e.timeoutSeconds !== undefined && (t.timeoutSeconds = e.timeoutSeconds), t;
}
var pe = null;
function __PRIVATE_generateUniqueDebugId() {
  return pe === null ? pe = function __PRIVATE_generateInitialUniqueDebugId() {
    return 268435456 + Math.round(2147483648 * Math.random());
  }() : pe++, "0x" + pe.toString(16);
}
function tt(e) {
  return e == null;
}
function __PRIVATE_isNegativeZero(e) {
  return e === 0 && 1 / e == -1 / 0;
}
var ye = "RestConnection";
var be = {
  BatchGetDocuments: "batchGet",
  Commit: "commit",
  RunQuery: "runQuery",
  RunAggregationQuery: "runAggregationQuery",
  ExecutePipeline: "executePipeline"
};

class __PRIVATE_RestConnection {
  get Ae() {
    return false;
  }
  constructor(e) {
    this.databaseInfo = e, this.databaseId = e.databaseId;
    const t = e.ssl ? "https" : "http", r = encodeURIComponent(this.databaseId.projectId), n = encodeURIComponent(this.databaseId.database);
    this.Re = t + "://" + e.host, this.Pe = `projects/${r}/databases/${n}`, this.ye = this.databaseId.database === Ie ? `project_id=${r}` : `project_id=${r}&database_id=${n}`;
  }
  be(e, t, r, n, i) {
    const s = __PRIVATE_generateUniqueDebugId(), o = this.we(e, t.toUriEncodedString());
    a(ye, `Sending RPC '${e}' ${s}:`, o, r);
    const u = {
      "google-cloud-resource-prefix": this.Pe,
      "x-goog-request-params": this.ye
    };
    this.ge(u, n, i);
    const { host: _ } = new URL(o), c = isCloudWorkstation(_);
    return this.Fe(e, o, u, r, c).then((t) => (a(ye, `Received RPC '${e}' ${s}: `, t), t), (t) => {
      throw __PRIVATE_logWarn(ye, `RPC '${e}' ${s} failed with error: `, t, "url: ", o, "request:", r), t;
    });
  }
  ve(e, t, r, n, i, s) {
    return this.be(e, t, r, n, i);
  }
  ge(e, t, r) {
    if (e["X-Goog-Api-Client"] = function __PRIVATE_getGoogApiClientValue() {
      return "gl-js/ fire/" + s;
    }(), e["Content-Type"] = "text/plain", this.databaseInfo.appId && (e["X-Firebase-GMPID"] = this.databaseInfo.appId), t && t.headers.forEach((t, r) => e[r] = t), r && r.headers.forEach((t, r) => e[r] = t), this.databaseInfo._customHeaders)
      for (const t of Object.keys(this.databaseInfo._customHeaders))
        e[t] = this.databaseInfo._customHeaders[t];
  }
  we(e, t) {
    const r = be[e];
    let n = `${this.Re}/v1/${t}:${r}`;
    return this.databaseInfo.apiKey && (n = `${n}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`), n;
  }
  terminate() {}
}
var we;
var ge;
var Fe;
var ve;
var xe;
var De;
var Ne;
var Se;
function et(e) {
  switch (e) {
    case x.OK:
      return z(64938);
    case x.CANCELLED:
    case x.UNKNOWN:
    case x.DEADLINE_EXCEEDED:
    case x.RESOURCE_EXHAUSTED:
    case x.INTERNAL:
    case x.UNAVAILABLE:
    case x.UNAUTHENTICATED:
      return false;
    case x.INVALID_ARGUMENT:
    case x.NOT_FOUND:
    case x.ALREADY_EXISTS:
    case x.PERMISSION_DENIED:
    case x.FAILED_PRECONDITION:
    case x.ABORTED:
    case x.OUT_OF_RANGE:
    case x.UNIMPLEMENTED:
    case x.DATA_LOSS:
      return true;
    default:
      return z(15467, {
        code: e
      });
  }
}
function __PRIVATE_mapCodeFromHttpStatus(e) {
  if (e === undefined)
    return st("RPC_ERROR", "HTTP error has no status"), x.UNKNOWN;
  switch (e) {
    case 200:
      return x.OK;
    case 400:
      return x.FAILED_PRECONDITION;
    case 401:
      return x.UNAUTHENTICATED;
    case 403:
      return x.PERMISSION_DENIED;
    case 404:
      return x.NOT_FOUND;
    case 409:
      return x.ABORTED;
    case 416:
      return x.OUT_OF_RANGE;
    case 429:
      return x.RESOURCE_EXHAUSTED;
    case 499:
      return x.CANCELLED;
    case 500:
      return x.UNKNOWN;
    case 501:
      return x.UNIMPLEMENTED;
    case 503:
      return x.UNAVAILABLE;
    case 504:
      return x.DEADLINE_EXCEEDED;
    default:
      return e >= 200 && e < 300 ? x.OK : e >= 400 && e < 500 ? x.FAILED_PRECONDITION : e >= 500 && e < 600 ? x.INTERNAL : x.UNKNOWN;
  }
}
(ge = we || (we = {}))[ge.OK = 0] = "OK", ge[ge.CANCELLED = 1] = "CANCELLED", ge[ge.UNKNOWN = 2] = "UNKNOWN", ge[ge.INVALID_ARGUMENT = 3] = "INVALID_ARGUMENT", ge[ge.DEADLINE_EXCEEDED = 4] = "DEADLINE_EXCEEDED", ge[ge.NOT_FOUND = 5] = "NOT_FOUND", ge[ge.ALREADY_EXISTS = 6] = "ALREADY_EXISTS", ge[ge.PERMISSION_DENIED = 7] = "PERMISSION_DENIED", ge[ge.UNAUTHENTICATED = 16] = "UNAUTHENTICATED", ge[ge.RESOURCE_EXHAUSTED = 8] = "RESOURCE_EXHAUSTED", ge[ge.FAILED_PRECONDITION = 9] = "FAILED_PRECONDITION", ge[ge.ABORTED = 10] = "ABORTED", ge[ge.OUT_OF_RANGE = 11] = "OUT_OF_RANGE", ge[ge.UNIMPLEMENTED = 12] = "UNIMPLEMENTED", ge[ge.INTERNAL = 13] = "INTERNAL", ge[ge.UNAVAILABLE = 14] = "UNAVAILABLE", ge[ge.DATA_LOSS = 15] = "DATA_LOSS";

class __PRIVATE_FetchConnection extends __PRIVATE_RestConnection {
  xe(e, t) {
    throw new Error("Not supported by FetchConnection");
  }
  async Fe(e, t, r, n, i) {
    const s = JSON.stringify(n);
    let o;
    try {
      const e = {
        method: "POST",
        headers: r,
        body: s
      };
      i && (e.credentials = "include"), o = await fetch(t, e);
    } catch (e) {
      const t = e, r = t?.message, n = t?.cause ? String(t.cause) : undefined, i = (r && n ? `${r} (${n})` : r ?? n) ?? t?.statusText ?? String(e);
      throw new k(__PRIVATE_mapCodeFromHttpStatus(t?.status), `Request failed with error: ${i}`);
    }
    if (!o.ok) {
      let e = await o.json();
      Array.isArray(e) && (e = e[0]);
      const t = e?.error?.message;
      throw new k(__PRIVATE_mapCodeFromHttpStatus(o.status), `Request failed with error: ${t ?? o.statusText}`);
    }
    return o.json();
  }
}

class __PRIVATE_Base64DecodeError extends Error {
  constructor() {
    super(...arguments), this.name = "Base64DecodeError";
  }
}

class ByteString {
  constructor(e) {
    this.binaryString = e;
  }
  static fromBase64String(e) {
    const t = function __PRIVATE_decodeBase64(e) {
      try {
        return atob(e);
      } catch (e) {
        throw typeof DOMException != "undefined" && e instanceof DOMException ? new __PRIVATE_Base64DecodeError("Invalid base64 string: " + e) : e;
      }
    }(e);
    return new ByteString(t);
  }
  static fromUint8Array(e) {
    const t = function __PRIVATE_binaryStringFromUint8Array(e) {
      let t = "";
      for (let r = 0;r < e.length; ++r)
        t += String.fromCharCode(e[r]);
      return t;
    }(e);
    return new ByteString(t);
  }
  [Symbol.iterator]() {
    let e = 0;
    return {
      next: () => e < this.binaryString.length ? {
        value: this.binaryString.charCodeAt(e++),
        done: false
      } : {
        value: undefined,
        done: true
      }
    };
  }
  toBase64() {
    return function __PRIVATE_encodeBase64(e) {
      return btoa(e);
    }(this.binaryString);
  }
  toUint8Array() {
    return function __PRIVATE_uint8ArrayFromBinaryString(e) {
      const t = new Uint8Array(e.length);
      for (let r = 0;r < e.length; r++)
        t[r] = e.charCodeAt(r);
      return t;
    }(this.binaryString);
  }
  approximateByteSize() {
    return 2 * this.binaryString.length;
  }
  compareTo(e) {
    return __PRIVATE_primitiveComparator(this.binaryString, e.binaryString);
  }
  isEqual(e) {
    return this.binaryString === e.binaryString;
  }
}
function __PRIVATE_objectSize(e) {
  let t = 0;
  for (const r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t++;
  return t;
}
function forEach(e, t) {
  for (const r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t(r, e[r]);
}
ByteString.EMPTY_BYTE_STRING = new ByteString("");

class __PRIVATE_QuadrupleBuilder {
  constructor() {
    this.exponent = 0, this.De = 0n, this.Ne = 0n, this.Se = new Array(4).fill(0n), this.Ce = new Array(6).fill(0n), this.Be = new Array(6).fill(0n), this.Qe = new Array(6).fill(0n), this.Oe = new Array(12).fill(0n);
  }
  static Me(e, t) {
    let r = new __PRIVATE_QuadrupleBuilder;
    return r.parse(e, t), r;
  }
  parse(e, t) {
    t += e.length - 1, this.exponent = 0, this.De = 0n, this.Ne = 0n;
    let r = this.Qe, n = this.qe(e, r);
    if (n == 0 && this.isEmpty(r))
      return;
    if ((t += n) < __PRIVATE_QuadrupleBuilder.Le)
      return;
    if (t > __PRIVATE_QuadrupleBuilder.Ue)
      return void (this.exponent = Number(__PRIVATE_QuadrupleBuilder.$e));
    let i = this.ke(t, r);
    this.je(t, i, r);
  }
  qe(e, t) {
    for (let e = 0;e < 6; e++)
      t[e] = 0n;
    let r = 0;
    for (;r < e.length && e[r] == 0; )
      r += 1;
    if (r == e.length)
      return 0;
    let n = -r;
    if (e.length - r > __PRIVATE_QuadrupleBuilder.Ke) {
      let t = e[__PRIVATE_QuadrupleBuilder.Ke] >= 5, i = new Array(__PRIVATE_QuadrupleBuilder.Ke).fill(0);
      for (let t = 0;t < __PRIVATE_QuadrupleBuilder.Ke; t++)
        i[t] = e[t + r];
      t && (n += this.ze(i)), e = i, r = 0;
    }
    for (let n = e.length - 1;n >= r; n--)
      t[0] |= BigInt(e[n]) << 32n, this.We(t);
    return n;
  }
  We(e) {
    let t = e.length;
    for (let r = 0;r < t; r++) {
      let n = e[r] % 10n;
      e[r] = e[r] / 10n, r + 1 < t && (e[r + 1] += n << 32n);
    }
  }
  isEmpty(e) {
    for (let t = 0;t < e.length; t++)
      if (e[t] != 0n)
        return false;
    return true;
  }
  ze(e) {
    for (let t = e.length - 1;t >= 0; t--) {
      if (e[t] != 9)
        return e[t] = e[t] + 1, 0;
      e[t] = 0;
    }
    return e[0] = 1, 1;
  }
  ke(e, t) {
    let r = t[0] << 31n | t[1] >> 1n, n = Number(r) / __PRIVATE_QuadrupleBuilder.Ge;
    return Math.floor(Number(e) * __PRIVATE_QuadrupleBuilder.Je + this.log2(n));
  }
  log2(e) {
    return __PRIVATE_QuadrupleBuilder.He * Math.log(e);
  }
  je(e, t, r) {
    let n = this.Se;
    this.Ye(-t, n);
    let i = this.Oe;
    this.Xe(r, n, i), this.Ze(i), BigInt(n[0]) != BigInt(-e) && this.Ze(i), t += this.et(i), (t += __PRIVATE_QuadrupleBuilder.tt) <= 0 || (t += this.rt(i), BigInt(t) >= __PRIVATE_QuadrupleBuilder.$e ? this.exponent = Number(__PRIVATE_QuadrupleBuilder.$e) : (this.exponent = Number(t), this.De = (i[0] << 32n) + i[1] & 0xffffffffffffffffn, this.Ne = (i[2] << 32n) + i[3] & 0xffffffffffffffffn));
  }
  Ye(e, t) {
    if (e == 0)
      return void this.nt(__PRIVATE_QuadrupleBuilder.it[0], t);
    let r = __PRIVATE_QuadrupleBuilder.it;
    e < 0 && (e = -e, r = __PRIVATE_QuadrupleBuilder.st);
    let n = __PRIVATE_QuadrupleBuilder.ot, i = 32, s = true;
    for (;e > 0; )
      e >= n && (s ? (this.nt(r[i], t), s = false) : this.ut(t, r[i], t), e -= n), i -= 1, n *= 0.5;
  }
  nt(e, t) {
    for (let r = 0;r < t.length; r++)
      t[r] = e[r];
  }
  ut(e, t, r) {
    this._t(e, t, this.Oe);
    let n = this.ct(this.Oe);
    this.lt(this.Oe, r), r[0] = e[0] + t[0] + BigInt(n);
  }
  _t(e, t, r) {
    for (let e = 0;e < r.length; e++)
      r[e] = 0n;
    this.ft(e, this.Ce), this.ft(t, this.Be);
    for (let e = 5;e >= 0; e--)
      for (let t = 5;t >= 0; t--) {
        let n = this.Ce[e] * this.Be[t];
        r[t + e + 1] = r[t + e + 1] + (n & __PRIVATE_QuadrupleBuilder.ht) & 0xffffffffffffffffn, r[t + e] = r[t + e] + (n >> 32n) & 0xffffffffffffffffn;
      }
    for (let e = 11;e >= 1; e--)
      r[e - 1] = r[e - 1] + (r[e] >> 32n) & 0xffffffffffffffffn, r[e] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  ct(e) {
    let t = 0;
    for (;this.dt(e); )
      this.Ze(e), t -= 1;
    return t;
  }
  dt(e) {
    if (e[0] < 0x19999999n)
      return true;
    if (e[0] > 0x19999999n)
      return false;
    for (let t = 1;t < e.length; t++) {
      if (e[t] < 0x99999999n)
        return true;
      if (e[t] > 0x99999999n)
        return false;
    }
    return false;
  }
  Xe(e, t, r) {
    for (let e = 0;e < r.length; e++)
      r[e] = 0n;
    let n = this.Be;
    this.ft(t, n);
    let i = e.length;
    for (let t = i - 1;t >= 0; t--)
      for (let s = i - 1;s >= 0; s--) {
        let i = e[t] * n[s];
        r[s + t + 1] = r[s + t + 1] + (i & __PRIVATE_QuadrupleBuilder.ht) & 0xffffffffffffffffn, r[s + t] = r[s + t] + (i >> 32n) & 0xffffffffffffffffn;
      }
    for (let e = 11;e >= 1; e--)
      r[e - 1] = r[e - 1] + (r[e] >> 32n) & 0xffffffffffffffffn, r[e] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  Ze(e) {
    let t = e.length - 1;
    e[0] &= __PRIVATE_QuadrupleBuilder.ht, e[t] *= 10n;
    for (let r = t - 1;r >= 0; r--)
      e[r] = 10n * e[r] + (e[r + 1] >> 32n) & 0xffffffffffffffffn, e[r + 1] &= __PRIVATE_QuadrupleBuilder.ht;
  }
  et(e) {
    let t = 31 - __PRIVATE_QuadrupleBuilder.Et(e[0]);
    return t != 0 && this.Vt(e, t), t;
  }
  rt(e) {
    return this.Tt(e, 5, 100n), this.Tt(e, 4, 0x80000000n), (e[0] & __PRIVATE_QuadrupleBuilder.It << 1n) != 0n ? (this.Vt(e, 1), 1) : 0;
  }
  lt(e, t) {
    t[1] = (e[0] << 32n) + e[1], t[2] = (e[2] << 32n) + e[3], t[3] = (e[4] << 32n) + e[5];
  }
  ft(e, t) {
    t[0] = e[1] >> 32n, t[1] = e[1] & __PRIVATE_QuadrupleBuilder.ht, t[2] = e[2] >> 32n, t[3] = e[2] & __PRIVATE_QuadrupleBuilder.ht, t[4] = e[3] >> 32n, t[5] = e[3] & __PRIVATE_QuadrupleBuilder.ht;
  }
  Vt(e, t) {
    let r = e.length - 1, n = BigInt(32 - Math.abs(t));
    if (t > 0) {
      let i = BigInt(t);
      for (let t = r + 1 - 1;t >= 1; t--)
        e[t] = e[t] >> i | e[t - 1] << n & __PRIVATE_QuadrupleBuilder.ht;
      e[0] = e[0] >> i;
    } else if (t < 0) {
      let i = BigInt(-t);
      e[0] = 0xffffffffffffffffn & (e[0] << i | e[1] >> n);
      for (let t = 1;t < r; t++)
        e[t] = 0xffffffffffffffffn & (e[t] << i & __PRIVATE_QuadrupleBuilder.ht | e[t + 1] >> n);
      e[r] = e[r] << i & __PRIVATE_QuadrupleBuilder.ht;
    }
  }
  Tt(e, t, r) {
    let n = t;
    e[n] = e[n] + r & 0xffffffffffffffffn;
    for (let t = n + 1 - 1;t >= 1 && (e[t] & __PRIVATE_QuadrupleBuilder.It) != 0n; t--)
      e[t] &= __PRIVATE_QuadrupleBuilder.ht, e[t - 1] += 1n;
  }
  static Et(e) {
    let t = Number(e >> 32n);
    return t == 0 ? 32 + Math.clz32(Number(BigInt.asUintN(32, e))) : Math.clz32(t);
  }
}
__PRIVATE_QuadrupleBuilder.Ke = 59, __PRIVATE_QuadrupleBuilder.Ue = 646456993, __PRIVATE_QuadrupleBuilder.Le = -646457032, __PRIVATE_QuadrupleBuilder.Ge = 922337203685477600, __PRIVATE_QuadrupleBuilder.At = 0x8000000000000000n, __PRIVATE_QuadrupleBuilder.ot = 2147483648, __PRIVATE_QuadrupleBuilder.ht = 0x00000000ffffffffn, __PRIVATE_QuadrupleBuilder.It = 0xffffffff00000000n, __PRIVATE_QuadrupleBuilder.Je = Math.log(10) / Math.log(2), __PRIVATE_QuadrupleBuilder.He = 1 / Math.log(2), __PRIVATE_QuadrupleBuilder.tt = 2147483647, __PRIVATE_QuadrupleBuilder.$e = 0xffffffffn, __PRIVATE_QuadrupleBuilder.it = [
  [1n, 0x1999999999999999n, 0x9999999999999999n, 0x999999999999999an],
  [1n, 0x3333333333333333n, 0x3333333333333333n, 0x3333333333333334n],
  [1n, 0x6666666666666666n, 0x6666666666666666n, 0x6666666666666667n],
  [2n, 0x28f5c28f5c28f5c2n, 0x8f5c28f5c28f5c28n, 0xf5c28f5c28f5c290n],
  [3n, 0x4189374bc6a7ef9dn, 0xb22d0e5604189374n, 0xbc6a7ef9db22d0e6n],
  [5n, 0xa7c5ac471b478423n, 0x0fcf80dc33721d53n, 0xcddd6e04c0592104n],
  [10n, 0x6df37f675ef6eadfn, 0x5ab9a2072d44268dn, 0x97df837e6748956en],
  [20n, 0x2f394219248446ban, 0xa23d2ec729af3d61n, 0x0607aa0167dd94cbn],
  [39n, 0x571cbec554b60dbbn, 0xd5f64baf0506840dn, 0x451db70d5904029bn],
  [78n, 0x1da48ce468e7c702n, 0x6520247d3556476dn, 0x1469caf6db224cfan],
  [155n, 0x2252f0e5b39769dcn, 0x9ae2eea30ca3ade0n, 0xeeaa3c08dfe84e30n],
  [309n, 0x2e055c9a3f6ba793n, 0x16583a816eb60a59n, 0x22c4b0826cf1ebf7n],
  [617n, 0x52bb45e9cf23f17fn, 0x7688c07606e50364n, 0xb34479aa9d449a57n],
  [1234n, 0x1abc81c8ff5f846cn, 0x8f5e3c9853e38c97n, 0x45060097f3bf9296n],
  [2467n, 0x1bec53b510daa7b4n, 0x48369ed77dbb0eb1n, 0x3b05587b2187b41en],
  [4933n, 0x1e75063a5ba91326n, 0x8abfb8e460016ae3n, 0x28008702d29e8a3cn],
  [9865n, 0x243c5d8bb5c5fa55n, 0x40c6d248c5881915n, 0x4c0fd99fd5befc22n],
  [19729n, 0x334a5570c3f4ef3cn, 0xa13c36c43f979c90n, 0xda7ac473555fb7a8n],
  [39457n, 0x66c304445dd98f3bn, 0xa8c293a20e47a41bn, 0x4c5b03dc12604964n],
  [78914n, 0x293ffbf5fb028cc4n, 0x89d3e5ff44238406n, 0x369a339e1bfe8c9bn],
  [157827n, 0x427792fbb68e5d20n, 0x7b297cd9fc154b62n, 0xf09142114aa9a20cn],
  [315653n, 0xac92bc65ad5c08fcn, 0x00beeb115a566c19n, 0x4ba882d8a4622437n],
  [631306n, 0x745581440f92e80en, 0x4da822cf7f896f41n, 0x509d598678164ecdn],
  [1262612n, 0x34dd99b4c69523a5n, 0x64bc2e8f0d8b1044n, 0xb03b1c96da5dd349n],
  [2525223n, 0x6d2bbea9d6d25a08n, 0xa0a4606a88e96b70n, 0x182063bbc2fe8520n],
  [5050446n, 0x2e8e47d63bfdd6e3n, 0x2b55fa8976eaa3e9n, 0x1a6b9d3086412a73n],
  [10100891n, 0x54aa68efa1d719dfn, 0xd8505806612c5c8fn, 0xad068837fee8b43an],
  [20201782n, 0x1c00464ccb7bae77n, 0x9e3877784c77982cn, 0xd94af3b61717404fn],
  [40403563n, 0x1ea099c8be2b6cd0n, 0x8bfb6d539fa50466n, 0x6d3bc37e69a84218n],
  [80807125n, 0x24a457f466ce8d18n, 0xf2c8f3b81bc6bb59n, 0xa78c757692e02d49n],
  [161614249n, 0x347256677aba6b53n, 0x3fbf90d30611a67cn, 0x1e039d87e0bdb32bn],
  [323228497n, 0x6b727daf0fd3432an, 0x71f71121f9e4200fn, 0x8fcd9942d486c10cn],
  [646456994n, 0x2d18e84484d91f78n, 0x4079bfe7829dec6fn, 0x21551643e365abc6n]
], __PRIVATE_QuadrupleBuilder.st = [
  [1n, 0x1999999999999999n, 0x9999999999999999n, 0x999999999999999an],
  [0n, 0x8000000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  [0n, 0x4000000000000000n, 0x0000000000000000n, 0x0000000000000001n],
  [-1n, 0xa000000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  [-2n, 0x6400000000000000n, 0x0000000000000000n, 0x0000000000000000n],
  [-4n, 0x2710000000000000n, 0x0000000000000000n, 0x0000000000000001n],
  [-9n, 0x3b9aca0000000000n, 0x0000000000000000n, 0x0000000000000001n],
  [-19n, 0x8ac7230489e80000n, 0x0000000000000000n, 0x0000000000000000n],
  [-38n, 0x4b3b4ca85a86c47an, 0x098a224000000000n, 0x0000000000000001n],
  [-77n, 0xdd15fe86affad912n, 0x49ef0eb713f39eben, 0xaa987b6e6fd2a002n],
  [-154n, 0xbeeefb584aff8603n, 0xaafb550ffacfd8fan, 0x5ca47e4f88d45371n],
  [-308n, 0x8e679c2f5e44ff8fn, 0x570f09eaa7ea7648n, 0x5961db50c6d2b888n],
  [-616n, 0x4f371b3399fc2ab0n, 0x8170041c9feb05aan, 0xc7c343447c75bcf6n],
  [-1233n, 0xf51e928179013fd3n, 0xde4bd12cde4d985cn, 0x4a573ca6f94bff14n],
  [-2466n, 0xeab388127bccaff7n, 0x1667639142b9fbaen, 0x775ec9995e1039fbn],
  [-4932n, 0xd72cb2a95c7ef6ccn, 0xe81bf1e825ba7515n, 0xc2feb521d6cb5dcdn],
  [-9864n, 0xb4dc1be6604502dcn, 0xd491079b8eef6535n, 0x578d3965d24de84dn],
  [-19728n, 0x7fc6447bee60ea43n, 0x2548da5c8b125b27n, 0x5f42d1142f41d349n],
  [-39456n, 0x3fc65180f88af8fbn, 0x6a6915f383349413n, 0x063c3708b6ceb291n],
  [-78913n, 0x9ee0197c8dcd55bfn, 0x2b2b9b942c38f4a2n, 0x0f8ba634e9c706aen],
  [-157826n, 0x629963a25b8b2d79n, 0xd00b9d2286f70876n, 0xe97004700c3644fcn],
  [-315652n, 0x25f9cc308ceef4f3n, 0x40f19543911a4546n, 0xa2cd389452cfc366n],
  [-631305n, 0x385597b0d47e76b8n, 0x1b9f67e103bf2329n, 0xc3119848595985f7n],
  [-1262611n, 0x7bf795d276c12f66n, 0x66a61d62a446659an, 0xa1a4d73bebf093d5n],
  [-2525222n, 0x3c07d96ab1ed7799n, 0xcb7355c22cc05ac0n, 0x4ffc0ab73b1f6a49n],
  [-5050445n, 0x8cc4cd8c3edefb9an, 0x6c8ff86a90a97e0cn, 0x166cfddbf98b71bfn],
  [-10100890n, 0x4d67d81cc88e1228n, 0x1d7cfb06666b79b3n, 0x7b916728aaa4e70dn],
  [-20201781n, 0xea0c55494e7a552dn, 0xb88cb9484bb86c61n, 0x8d44893c610bb7dfn],
  [-40403562n, 0xd5fa8c821ec0c24an, 0xa80e46e764e0f8b0n, 0xa7276bfa432fac7en],
  [-80807124n, 0xb2dae307426f6791n, 0xc970b82f58b12918n, 0x0472592f7f39190en],
  [-161614248n, 0x7cf51edd8a15f1c9n, 0x656dab3498f8e697n, 0x12daa2a80e53c807n],
  [-323228496n, 0x3cfe609ab5883c50n, 0xbec8b5d22b198871n, 0xe18477703b4622b4n],
  [-646456993n, 0x9152447b9d7cda9an, 0x3b4d3f6110d77aadn, 0xfa81bad1c394adb4n]
];

class __PRIVATE_Quadruple {
  constructor(e, t, r, n) {
    this.negative = e, this.Rt = t, this.De = r, this.Ne = n;
  }
  exponent() {
    return this.Rt - __PRIVATE_QuadrupleBuilder.tt;
  }
  Pt() {
    return this.Rt === 0 && this.De === 0n && this.Ne === 0n;
  }
  yt() {
    return this.Rt === __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "f", ve) && this.De === 0n && this.Ne === 0n;
  }
  isNaN() {
    return this.Rt === __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "f", ve) && !(this.De === 0n && this.Ne === 0n);
  }
  compareTo(e) {
    if (this.isNaN())
      return e.isNaN() ? 0 : 1;
    if (e.isNaN())
      return -1;
    let t, r;
    if (this.negative) {
      if (!e.negative)
        return -1;
      t = 1, r = -1;
    } else {
      if (e.negative)
        return 1;
      t = -1, r = 1;
    }
    return this.Rt < e.Rt ? t : this.Rt > e.Rt ? r : this.De < e.De ? t : this.De > e.De ? r : this.Ne < e.Ne ? t : this.Ne > e.Ne ? r : 0;
  }
  debug() {
    return (this.negative ? "+" : "-") + __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", xe).call(__PRIVATE_Quadruple, this.De) + __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", xe).call(__PRIVATE_Quadruple, this.Ne) + "*2^" + this.exponent();
  }
  static fromNumber(e) {
    if (isNaN(e))
      return __PRIVATE_Quadruple.NaN;
    if (!isFinite(e))
      return e < 0 ? __PRIVATE_Quadruple.bt : __PRIVATE_Quadruple.wt;
    if (e === 0)
      return Math.sign(1 / e) > 0 ? __PRIVATE_Quadruple.gt : __PRIVATE_Quadruple.Ft;
    const t = new DataView(new ArrayBuffer(8));
    t.setFloat64(0, e);
    const r = t.getBigUint64(0);
    let n = BigInt.asUintN(64, r << 12n), i = 2047 & Number(r >> 52n);
    if (i === 0) {
      const e = __PRIVATE_QuadrupleBuilder.Et(n);
      n = e < 63 ? n << BigInt(e + 1) : 0n, i = -e;
    }
    return new __PRIVATE_Quadruple(e < 0, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Se).call(__PRIVATE_Quadruple, i - 1023), n, 0n);
  }
  static fromString(e) {
    if (e === "NaN")
      return __PRIVATE_Quadruple.NaN;
    if (e === "-Infinity")
      return __PRIVATE_Quadruple.bt;
    if (e === "Infinity" || e === "+Infinity")
      return __PRIVATE_Quadruple.wt;
    const t = new Array(e.length).fill(0);
    let r = 0, n = 0, i = 0, s = false;
    for (e[r] === "-" ? (s = true, r++) : e[r] === "+" && r++;__classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", De).call(__PRIVATE_Quadruple, e, r); )
      t[n++] = __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Ne).call(__PRIVATE_Quadruple, e, r++);
    if (e[r] === ".") {
      const s = ++r;
      for (;__classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", De).call(__PRIVATE_Quadruple, e, r); )
        t[n++] = __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Ne).call(__PRIVATE_Quadruple, e, r++);
      i = s - r;
    }
    if (e[r] === "e" || e[r] === "E") {
      let t = 0;
      r++;
      let n = 1;
      e[r] === "-" ? (n = -1, r++) : e[r] === "+" && r++;
      const s = r;
      for (;__classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", De).call(__PRIVATE_Quadruple, e, r); )
        if (t = 10 * t + __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Ne).call(__PRIVATE_Quadruple, e, r++), r - s > 9)
          throw new Error("Exponent too large " + e);
      if (r === s)
        throw new Error("Invalid number " + e);
      i += t * n;
    }
    if (n === 0 || r !== e.length)
      throw new Error("Invalid number " + e);
    const o = __PRIVATE_QuadrupleBuilder.Me(t.slice(0, n), i);
    return new __PRIVATE_Quadruple(s, o.exponent, o.De, o.Ne);
  }
}
Fe = __PRIVATE_Quadruple, xe = function ___PRIVATE_Quadruple_hex(e) {
  return e.toString(16).padStart(16, "0");
}, De = function ___PRIVATE_Quadruple_isDigit(e, t) {
  const r = e.codePointAt(t);
  return r !== undefined && r >= 48 && r <= 57;
}, Ne = function ___PRIVATE_Quadruple_digit(e, t) {
  return e.codePointAt(t) - 48;
}, Se = function ___PRIVATE_Quadruple_bias(e) {
  return e + __PRIVATE_QuadrupleBuilder.tt;
}, ve = {
  value: Number(__PRIVATE_QuadrupleBuilder.$e)
}, __PRIVATE_Quadruple.gt = new __PRIVATE_Quadruple(false, 0, 0n, 0n), __PRIVATE_Quadruple.Ft = new __PRIVATE_Quadruple(true, 0, 0n, 0n), __PRIVATE_Quadruple.NaN = new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "f", ve), 1n << 63n, 0n), __PRIVATE_Quadruple.bt = new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "f", ve), 0n, 0n), __PRIVATE_Quadruple.wt = new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "f", ve), 0n, 0n), new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Se).call(__PRIVATE_Quadruple, 63), 0n, 0n), new __PRIVATE_Quadruple(false, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Se).call(__PRIVATE_Quadruple, 0), 0n, 0n), new __PRIVATE_Quadruple(true, __classPrivateFieldGet(__PRIVATE_Quadruple, Fe, "m", Se).call(__PRIVATE_Quadruple, 0), 0n, 0n);
var Ce = new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);
function __PRIVATE_normalizeTimestamp(e) {
  if ($(!!e, 39018), typeof e == "string") {
    let t = 0;
    const r = Ce.exec(e);
    if ($(!!r, 46558, {
      timestamp: e
    }), r[1]) {
      let e = r[1];
      e = (e + "000000000").substr(0, 9), t = Number(e);
    }
    const n = new Date(e);
    return {
      seconds: Math.floor(n.getTime() / 1000),
      nanos: t
    };
  }
  return {
    seconds: __PRIVATE_normalizeNumber(e.seconds),
    nanos: __PRIVATE_normalizeNumber(e.nanos)
  };
}
function __PRIVATE_normalizeNumber(e) {
  return typeof e == "number" ? e : typeof e == "string" ? Number(e) : 0;
}
function __PRIVATE_normalizeByteString(e) {
  return typeof e == "string" ? ByteString.fromBase64String(e) : ByteString.fromUint8Array(e);
}
function property(e, t) {
  const r = {
    typeString: e
  };
  return t && (r.value = t), r;
}
function __PRIVATE_validateJSON(e, t) {
  if (!E(e))
    throw new k(x.INVALID_ARGUMENT, "JSON must be an object");
  let r;
  for (const n in t)
    if (t[n]) {
      const i = t[n].typeString, s = "value" in t[n] ? {
        value: t[n].value
      } : undefined, o = t[n].optional;
      if (!(n in e)) {
        if (o)
          continue;
        r = `JSON missing required field: '${n}'`;
        break;
      }
      const a = e[n];
      if (i && typeof a !== i) {
        r = `JSON field '${n}' must be a ${i}.`;
        break;
      }
      if (s !== undefined && a !== s.value) {
        r = `Expected '${n}' field to equal '${s.value}'`;
        break;
      }
    }
  if (r)
    throw new k(x.INVALID_ARGUMENT, r);
  return true;
}
var Be = -62135596800;
var Qe = 1e6;

class Timestamp {
  static now() {
    return Timestamp.fromMillis(Date.now());
  }
  static fromDate(e) {
    return Timestamp.fromMillis(e.getTime());
  }
  static fromMillis(e) {
    const t = Math.floor(e / 1000), r = Math.floor((e - 1000 * t) * Qe);
    return new Timestamp(t, r);
  }
  static fromInstant(e) {
    if (!e || typeof e.vt != "bigint")
      throw new k(x.INVALID_ARGUMENT, "Invalid Temporal.Instant object provided.");
    return Timestamp._fromEpochNanoseconds(e.vt);
  }
  static _fromEpochNanoseconds(e) {
    let t, r;
    if (e >= 0n)
      t = Number(e / 1000000000n), r = Number(e % 1000000000n);
    else {
      const n = e % 1000000000n;
      n === 0n ? (t = Number(e / 1000000000n), r = 0) : (t = Number(e / 1000000000n - 1n), r = Number(n + 1000000000n));
    }
    return new Timestamp(t, r);
  }
  constructor(e, t) {
    if (this.seconds = e, this.nanoseconds = t, t < 0)
      throw new k(x.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t);
    if (t >= 1e9)
      throw new k(x.INVALID_ARGUMENT, "Timestamp nanoseconds out of range: " + t);
    if (e < Be)
      throw new k(x.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
    if (e >= 253402300800)
      throw new k(x.INVALID_ARGUMENT, "Timestamp seconds out of range: " + e);
  }
  toDate() {
    return new Date(this.toMillis());
  }
  toMillis() {
    return 1000 * this.seconds + this.nanoseconds / Qe;
  }
  toInstant() {
    if (typeof Temporal == "undefined" || !Temporal.Instant)
      throw new k(x.FAILED_PRECONDITION, "The Temporal object is not available in the current environment.");
    const e = 1000000000n * BigInt(this.seconds) + BigInt(this.nanoseconds);
    return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e);
  }
  _compareTo(e) {
    return this.seconds === e.seconds ? __PRIVATE_primitiveComparator(this.nanoseconds, e.nanoseconds) : __PRIVATE_primitiveComparator(this.seconds, e.seconds);
  }
  isEqual(e) {
    return e.seconds === this.seconds && e.nanoseconds === this.nanoseconds;
  }
  toString() {
    return "Timestamp(seconds=" + this.seconds + ", nanoseconds=" + this.nanoseconds + ")";
  }
  toJSON() {
    return {
      type: Timestamp._jsonSchemaVersion,
      seconds: this.seconds,
      nanoseconds: this.nanoseconds
    };
  }
  static fromJSON(e) {
    if (__PRIVATE_validateJSON(e, Timestamp._jsonSchema))
      return new Timestamp(e.seconds, e.nanoseconds);
  }
  valueOf() {
    const e = this.seconds - Be;
    return String(e).padStart(12, "0") + "." + String(this.nanoseconds).padStart(9, "0");
  }
}
Timestamp._jsonSchemaVersion = "firestore/timestamp/1.0", Timestamp._jsonSchema = {
  type: property("string", Timestamp._jsonSchemaVersion),
  seconds: property("number"),
  nanoseconds: property("number")
};
function __PRIVATE_isServerTimestamp(e) {
  const t = (e?.mapValue?.fields || {}).__type__?.stringValue;
  return t === "server_timestamp";
}
function __PRIVATE_getPreviousValue(e) {
  const t = e.mapValue.fields.__previous_value__;
  return __PRIVATE_isServerTimestamp(t) ? __PRIVATE_getPreviousValue(t) : t;
}
function __PRIVATE_getLocalWriteTime(e) {
  const t = __PRIVATE_normalizeTimestamp(e.mapValue.fields.__local_write_time__.timestampValue);
  return new Timestamp(t.seconds, t.nanos);
}
var Oe = "__type__";
var Me = "__vector__";
var qe = "value";
var Le = "server_timestamp";
var Ue = "__min__";
var $e = "__max__";
var ke = "__regex__";
var je = "pattern";
var Ke = "options";
var ze = "__oid__";
var We = "__int__";
var Ge = "__decimal128__";
var Je = "__request_timestamp__";
var He = "seconds";
var Ye = "increment";
var Xe = "__binary__";
var Ze = {};
var at;
var _t;
(_t = at || (at = {})).xt = "regexValue", _t.Dt = "bsonObjectIdValue", _t.Nt = "int32Value", _t.St = "decimal128Value", _t.Ct = "bsonTimestampValue", _t.Bt = "bsonBinaryValue", _t.Qt = "minKeyValue", _t.Ot = "maxKeyValue", _t.Mt = "maxValue", _t.qt = "vectorValue", _t.Lt = "serverTimestampValue", _t.Ut = "regularMapValue";
var lt = {
  [Me]: at.qt,
  [$e]: at.Mt,
  [Le]: at.Lt
};
var ft = {
  [ke]: at.xt,
  [ze]: at.Dt,
  [We]: at.Nt,
  [Ge]: at.St,
  [Je]: at.Ct,
  [Xe]: at.Bt,
  [Ue]: at.Qt,
  [$e]: at.Ot
};
function __PRIVATE_typeOrder(e) {
  if ("nullValue" in e)
    return 0;
  if ("booleanValue" in e)
    return 2;
  if ("integerValue" in e || "doubleValue" in e)
    return 3;
  if ("timestampValue" in e)
    return 4;
  if ("stringValue" in e)
    return 7;
  if ("bytesValue" in e)
    return 8;
  if ("referenceValue" in e)
    return 9;
  if ("geoPointValue" in e)
    return 11;
  if ("arrayValue" in e)
    return 13;
  if (!("mapValue" in e))
    return z(28295, {
      value: e
    });
  {
    const t = function __PRIVATE_detectMapRepresentation(e) {
      if (!e.mapValue?.fields)
        return at.Ut;
      const t = e.mapValue.fields, r = t[Oe]?.stringValue;
      if (r && lt[r])
        return lt[r];
      if (__PRIVATE_objectSize(t) === 1) {
        const e = Object.keys(t);
        return ft[e[0]] ?? at.Ut;
      }
      return at.Ut;
    }(e);
    switch (t) {
      case at.Lt:
        return 6;
      case at.Mt:
        return 9007199254740991;
      case at.qt:
        return 14;
      case at.xt:
        return 12;
      case at.Dt:
        return 10;
      case at.Nt:
      case at.St:
        return 3;
      case at.Ct:
        return 5;
      case at.Bt:
        return 8;
      case at.Qt:
        return 1;
      case at.Ot:
        return 16;
      default:
        return 15;
    }
  }
}
function __PRIVATE_valueEquals(e, t, r) {
  if (e === t)
    return true;
  const n = __PRIVATE_typeOrder(e);
  if (n !== __PRIVATE_typeOrder(t))
    return false;
  switch (n) {
    case 0:
    case 9007199254740991:
    case 16:
    case 1:
      return true;
    case 2:
      return e.booleanValue === t.booleanValue;
    case 6:
      return __PRIVATE_getLocalWriteTime(e).isEqual(__PRIVATE_getLocalWriteTime(t));
    case 4:
      return function __PRIVATE_timestampEquals(e, t) {
        if (typeof e.timestampValue == "string" && typeof t.timestampValue == "string" && e.timestampValue.length === t.timestampValue.length)
          return e.timestampValue === t.timestampValue;
        const r = __PRIVATE_normalizeTimestamp(e.timestampValue), n = __PRIVATE_normalizeTimestamp(t.timestampValue);
        return r.seconds === n.seconds && r.nanos === n.nanos;
      }(e, t);
    case 7:
      return e.stringValue === t.stringValue;
    case 8:
      return function __PRIVATE_blobEquals(e, t) {
        return __PRIVATE_compareBlobsAndSubtype(e, t) === 0;
      }(e, t);
    case 9:
      return e.referenceValue === t.referenceValue;
    case 11:
      return function __PRIVATE_geoPointEquals(e, t) {
        return __PRIVATE_normalizeNumber(e.geoPointValue.latitude) === __PRIVATE_normalizeNumber(t.geoPointValue.latitude) && __PRIVATE_normalizeNumber(e.geoPointValue.longitude) === __PRIVATE_normalizeNumber(t.geoPointValue.longitude);
      }(e, t);
    case 3:
      return function __PRIVATE_numberEquals(e, t, r) {
        if (__PRIVATE_isDecimal128Value(e) && __PRIVATE_isDecimal128Value(t))
          return __PRIVATE_compareQuadruples(e, t) === 0;
        if ("integerValue" in e && "integerValue" in t || __PRIVATE_isInt32Value(e) && __PRIVATE_isInt32Value(t))
          return __PRIVATE_extractNumber(e) === __PRIVATE_extractNumber(t);
        let n, i;
        if (!("doubleValue" in e) || !("doubleValue" in t))
          return false;
        n = __PRIVATE_normalizeNumber(e.doubleValue), i = __PRIVATE_normalizeNumber(t.doubleValue);
        if (n === i)
          return __PRIVATE_isNegativeZero(n) === __PRIVATE_isNegativeZero(i);
        return !!(r === undefined || r.kt) && (isNaN(n) && isNaN(i));
      }(e, t, r);
    case 13:
      return __PRIVATE_arrayEquals(e.arrayValue.values || [], t.arrayValue.values || [], (e, t) => __PRIVATE_valueEquals(e, t, r));
    case 14:
    case 15:
      return function __PRIVATE_objectEquals(e, t, r) {
        const n = e.mapValue.fields || {}, i = t.mapValue.fields || {};
        if (__PRIVATE_objectSize(n) !== __PRIVATE_objectSize(i))
          return false;
        for (const e in n)
          if (n.hasOwnProperty(e) && (i[e] === undefined || !__PRIVATE_valueEquals(n[e], i[e], r)))
            return false;
        return true;
      }(e, t, r);
    case 5:
      return __PRIVATE_compareBsonTimestamps(e, t) === 0;
    case 12:
      return __PRIVATE_compareRegex(e, t) === 0;
    case 10:
      return __PRIVATE_compareBsonObjectIds(e, t) === 0;
    default:
      return z(52216, {
        left: e
      });
  }
}
function __PRIVATE_arrayValueContains(e, t) {
  return (e.values || []).find((e) => __PRIVATE_valueEquals(e, t)) !== undefined;
}
function __PRIVATE_valueCompare(e, t) {
  if (e === t)
    return 0;
  const r = __PRIVATE_typeOrder(e), n = __PRIVATE_typeOrder(t);
  if (r !== n)
    return __PRIVATE_primitiveComparator(r, n);
  switch (r) {
    case 0:
    case 1:
    case 16:
    case 9007199254740991:
      return 0;
    case 2:
      return __PRIVATE_primitiveComparator(e.booleanValue, t.booleanValue);
    case 3:
      return __PRIVATE_compareNumbers(e, t);
    case 4:
      return __PRIVATE_compareTimestamps(e.timestampValue, t.timestampValue);
    case 6:
      return __PRIVATE_compareTimestamps(__PRIVATE_getLocalWriteTime(e), __PRIVATE_getLocalWriteTime(t));
    case 7:
      return __PRIVATE_compareUtf8Strings(e.stringValue, t.stringValue);
    case 8:
      return __PRIVATE_compareBlobsAndSubtype(e, t);
    case 9:
      return function __PRIVATE_compareReferences(e, t) {
        const r = e.split("/"), n = t.split("/");
        for (let e = 0;e < r.length && e < n.length; e++) {
          const t = __PRIVATE_primitiveComparator(r[e], n[e]);
          if (t !== 0)
            return t;
        }
        return __PRIVATE_primitiveComparator(r.length, n.length);
      }(e.referenceValue, t.referenceValue);
    case 11:
      return function __PRIVATE_compareGeoPoints(e, t) {
        const r = __PRIVATE_primitiveComparator(__PRIVATE_normalizeNumber(e.latitude), __PRIVATE_normalizeNumber(t.latitude));
        if (r !== 0)
          return r;
        return __PRIVATE_primitiveComparator(__PRIVATE_normalizeNumber(e.longitude), __PRIVATE_normalizeNumber(t.longitude));
      }(e.geoPointValue, t.geoPointValue);
    case 13:
      return __PRIVATE_compareArrays(e.arrayValue, t.arrayValue);
    case 14:
      return function __PRIVATE_compareVectors(e, t) {
        const r = e.fields || {}, n = t.fields || {}, i = r[qe]?.arrayValue, s = n[qe]?.arrayValue, o = __PRIVATE_primitiveComparator(i?.values?.length || 0, s?.values?.length || 0);
        if (o !== 0)
          return o;
        return __PRIVATE_compareArrays(i, s);
      }(e.mapValue, t.mapValue);
    case 15:
      return function __PRIVATE_compareMaps(e, t) {
        if (e === Ze && t === Ze)
          return 0;
        if (e === Ze)
          return 1;
        if (t === Ze)
          return -1;
        const r = e.fields || {}, n = Object.keys(r), i = t.fields || {}, s = Object.keys(i);
        n.sort(), s.sort();
        for (let e = 0;e < n.length && e < s.length; ++e) {
          const t = __PRIVATE_compareUtf8Strings(n[e], s[e]);
          if (t !== 0)
            return t;
          const o = __PRIVATE_valueCompare(r[n[e]], i[s[e]]);
          if (o !== 0)
            return o;
        }
        return __PRIVATE_primitiveComparator(n.length, s.length);
      }(e.mapValue, t.mapValue);
    case 5:
      return __PRIVATE_compareBsonTimestamps(e, t);
    case 12:
      return __PRIVATE_compareRegex(e, t);
    case 10:
      return __PRIVATE_compareBsonObjectIds(e, t);
    default:
      throw z(23264, {
        jt: r
      });
  }
}
function __PRIVATE_extractNumber(e) {
  let t;
  return t = __PRIVATE_isInt32Value(e) ? e.mapValue.fields[We].integerValue : e.integerValue || e.doubleValue, __PRIVATE_normalizeNumber(t);
}
function __PRIVATE_getDecimal128StringValue(e) {
  return e.mapValue.fields[Ge].stringValue;
}
function __PRIVATE_compareNumbers(e, t) {
  if (__PRIVATE_isDecimal128Value(e) || __PRIVATE_isDecimal128Value(t))
    return __PRIVATE_compareQuadruples(e, t);
  const r = __PRIVATE_extractNumber(e), n = __PRIVATE_extractNumber(t);
  return isNaN(r) ? isNaN(n) ? 0 : -1 : isNaN(n) ? 1 : __PRIVATE_primitiveComparator(r, n);
}
function __PRIVATE_compareQuadruples(e, t) {
  const r = __PRIVATE_convertNumberToQuadruple(e), n = __PRIVATE_convertNumberToQuadruple(t);
  return r.Pt() && n.Pt() ? 0 : r.isNaN() ? n.isNaN() ? 0 : -1 : n.isNaN() ? 1 : r.compareTo(n);
}
function __PRIVATE_convertNumberToQuadruple(e) {
  return __PRIVATE_isDecimal128Value(e) ? __PRIVATE_Quadruple.fromString(__PRIVATE_getDecimal128StringValue(e)) : __PRIVATE_Quadruple.fromNumber(__PRIVATE_extractNumber(e));
}
function __PRIVATE_compareTimestamps(e, t) {
  if (typeof e == "string" && typeof t == "string" && e.length === t.length)
    return __PRIVATE_primitiveComparator(e, t);
  const r = __PRIVATE_normalizeTimestamp(e), n = __PRIVATE_normalizeTimestamp(t), i = __PRIVATE_primitiveComparator(r.seconds, n.seconds);
  return i !== 0 ? i : __PRIVATE_primitiveComparator(r.nanos, n.nanos);
}
function __PRIVATE_compareArrays(e, t) {
  const r = e.values || [], n = t.values || [];
  for (let e = 0;e < r.length && e < n.length; ++e) {
    const t = __PRIVATE_valueCompare(r[e], n[e]);
    if (t !== undefined && t !== 0)
      return t;
  }
  return __PRIVATE_primitiveComparator(r.length, n.length);
}
function __PRIVATE_compareBsonTimestamps(e, t) {
  const r = e.mapValue.fields?.[Je].mapValue?.fields?.[He], n = t.mapValue.fields?.[Je].mapValue?.fields?.[He], i = e.mapValue.fields?.[Je].mapValue?.fields?.[Ye], s = t.mapValue.fields?.[Je].mapValue?.fields?.[Ye], o = __PRIVATE_compareNumbers(r, n);
  return o !== 0 ? o : __PRIVATE_compareNumbers(i, s);
}
function __PRIVATE_getBytesAndSubtype(e) {
  if ("bytesValue" in e)
    return {
      subtype: 0,
      bytes: __PRIVATE_normalizeByteString(e.bytesValue)
    };
  const t = e.mapValue?.fields, r = t?.[Xe], n = r?.bytesValue;
  if (!n)
    throw new Error("Received incorrect value for BsonBinaryData");
  const i = __PRIVATE_normalizeByteString(n).toUint8Array();
  if (i.length === 0)
    throw new Error("Received empty bytesValue for BsonBinaryData");
  const s = i[0], o = i.slice(1);
  return {
    subtype: s,
    bytes: ByteString.fromUint8Array(o)
  };
}
function __PRIVATE_compareBlobsAndSubtype(e, t) {
  const r = __PRIVATE_getBytesAndSubtype(e), n = __PRIVATE_getBytesAndSubtype(t);
  return r.subtype !== n.subtype ? r.subtype < n.subtype ? -1 : 1 : r.bytes.compareTo(n.bytes);
}
function __PRIVATE_compareRegex(e, t) {
  const r = e.mapValue.fields, n = r?.[ke]?.mapValue?.fields?.[je]?.stringValue ?? "", i = r?.[ke]?.mapValue?.fields?.[Ke]?.stringValue ?? "", s = t.mapValue.fields, o = s?.[ke]?.mapValue?.fields?.[je]?.stringValue ?? "", a = s?.[ke]?.mapValue?.fields?.[Ke]?.stringValue ?? "", u = __PRIVATE_compareUtf8Strings(n, o);
  return u !== 0 ? u : __PRIVATE_primitiveComparator(i, a);
}
function __PRIVATE_compareBsonObjectIds(e, t) {
  return __PRIVATE_compareUtf8Strings(e.mapValue.fields?.[ze]?.stringValue ?? "", t.mapValue.fields?.[ze]?.stringValue ?? "");
}
function __PRIVATE_refValue(e, t) {
  return {
    referenceValue: `projects/${e.projectId}/databases/${e.database}/documents/${t.path.canonicalString()}`
  };
}
function __PRIVATE_isDecimal128Value(e) {
  if (!e.mapValue?.fields)
    return false;
  const t = e.mapValue.fields;
  return __PRIVATE_objectSize(t) === 1 && t[Ge] && !!t[Ge].stringValue;
}
function __PRIVATE_isInt32Value(e) {
  if (!e.mapValue?.fields)
    return false;
  const t = e.mapValue.fields;
  return __PRIVATE_objectSize(t) === 1 && t[We]?.integerValue !== undefined;
}
function isArray(e) {
  return !!e && "arrayValue" in e;
}
function __PRIVATE_isNullValue(e) {
  return !!e && "nullValue" in e;
}
function __PRIVATE_isNanValue(e) {
  return !(!function __PRIVATE_isDoubleValue(e) {
    return !!e && "doubleValue" in e;
  }(e) || !isNaN(Number(e.doubleValue))) || !(!__PRIVATE_isDecimal128Value(e) || __PRIVATE_getDecimal128StringValue(e) !== "NaN");
}
function __PRIVATE_isMapValue(e) {
  return !!e && "mapValue" in e;
}
function __PRIVATE_deepClone(e) {
  if (e.geoPointValue)
    return {
      geoPointValue: {
        ...e.geoPointValue
      }
    };
  if (e.timestampValue && typeof e.timestampValue == "object")
    return {
      timestampValue: {
        ...e.timestampValue
      }
    };
  if (e.mapValue) {
    const t = {
      mapValue: {
        fields: {}
      }
    };
    return forEach(e.mapValue.fields, (e, r) => t.mapValue.fields[e] = __PRIVATE_deepClone(r)), t;
  }
  if (e.arrayValue) {
    const t = {
      arrayValue: {
        values: []
      }
    };
    for (let r = 0;r < (e.arrayValue.values || []).length; ++r)
      t.arrayValue.values[r] = __PRIVATE_deepClone(e.arrayValue.values[r]);
    return t;
  }
  return {
    ...e
  };
}
new Set(Object.values(ft));

class Bound {
  constructor(e, t) {
    this.position = e, this.inclusive = t;
  }
}
class Filter {
}

class oe extends Filter {
  constructor(e, t, r) {
    super(), this.field = e, this.op = t, this.value = r;
  }
  static create(e, t, r) {
    return e.isKeyField() ? t === "in" || t === "not-in" ? this.createKeyFieldInFilter(e, t, r) : new __PRIVATE_KeyFieldFilter(e, t, r) : t === "array-contains" ? new __PRIVATE_ArrayContainsFilter(e, r) : t === "in" ? new __PRIVATE_InFilter(e, r) : t === "not-in" ? new __PRIVATE_NotInFilter(e, r) : t === "array-contains-any" ? new __PRIVATE_ArrayContainsAnyFilter(e, r) : new oe(e, t, r);
  }
  static createKeyFieldInFilter(e, t, r) {
    return t === "in" ? new __PRIVATE_KeyFieldInFilter(e, r) : new __PRIVATE_KeyFieldNotInFilter(e, r);
  }
  matches(e) {
    const t = e.data.field(this.field);
    return this.op === "!=" ? t !== null && t.nullValue === undefined && this.matchesComparison(__PRIVATE_valueCompare(t, this.value)) : t !== null && __PRIVATE_typeOrder(this.value) === __PRIVATE_typeOrder(t) && this.matchesComparison(__PRIVATE_valueCompare(t, this.value));
  }
  matchesComparison(e) {
    switch (this.op) {
      case "<":
        return e < 0;
      case "<=":
        return e <= 0;
      case "==":
        return e === 0;
      case "!=":
        return e !== 0;
      case ">":
        return e > 0;
      case ">=":
        return e >= 0;
      default:
        return z(47266, {
          operator: this.op
        });
    }
  }
  isInequality() {
    return ["<", "<=", ">", ">=", "!=", "not-in"].indexOf(this.op) >= 0;
  }
  getFlattenedFilters() {
    return [this];
  }
  getFilters() {
    return [this];
  }
}

class ae extends Filter {
  constructor(e, t) {
    super(), this.filters = e, this.op = t, this.Kt = null;
  }
  static create(e, t) {
    return new ae(e, t);
  }
  matches(e) {
    return function __PRIVATE_compositeFilterIsConjunction(e) {
      return e.op === "and";
    }(this) ? this.filters.find((t) => !t.matches(e)) === undefined : this.filters.find((t) => t.matches(e)) !== undefined;
  }
  getFlattenedFilters() {
    return this.Kt !== null || (this.Kt = this.filters.reduce((e, t) => e.concat(t.getFlattenedFilters()), [])), this.Kt;
  }
  getFilters() {
    return Object.assign([], this.filters);
  }
}
class __PRIVATE_KeyFieldFilter extends oe {
  constructor(e, t, r) {
    super(e, t, r), this.key = S.fromName(r.referenceValue);
  }
  matches(e) {
    const t = S.comparator(e.key, this.key);
    return this.matchesComparison(t);
  }
}

class __PRIVATE_KeyFieldInFilter extends oe {
  constructor(e, t) {
    super(e, "in", t), this.keys = __PRIVATE_extractDocumentKeysFromArrayValue("in", t);
  }
  matches(e) {
    return this.keys.some((t) => t.isEqual(e.key));
  }
}

class __PRIVATE_KeyFieldNotInFilter extends oe {
  constructor(e, t) {
    super(e, "not-in", t), this.keys = __PRIVATE_extractDocumentKeysFromArrayValue("not-in", t);
  }
  matches(e) {
    return !this.keys.some((t) => t.isEqual(e.key));
  }
}
function __PRIVATE_extractDocumentKeysFromArrayValue(e, t) {
  return (t.arrayValue?.values || []).map((e) => S.fromName(e.referenceValue));
}

class __PRIVATE_ArrayContainsFilter extends oe {
  constructor(e, t) {
    super(e, "array-contains", t);
  }
  matches(e) {
    const t = e.data.field(this.field);
    return isArray(t) && __PRIVATE_arrayValueContains(t.arrayValue, this.value);
  }
}

class __PRIVATE_InFilter extends oe {
  constructor(e, t) {
    super(e, "in", t);
  }
  matches(e) {
    const t = e.data.field(this.field);
    return t !== null && __PRIVATE_arrayValueContains(this.value.arrayValue, t);
  }
}

class __PRIVATE_NotInFilter extends oe {
  constructor(e, t) {
    super(e, "not-in", t);
  }
  matches(e) {
    if (__PRIVATE_arrayValueContains(this.value.arrayValue, {
      nullValue: "NULL_VALUE"
    }))
      return false;
    const t = e.data.field(this.field);
    return t !== null && t.nullValue === undefined && !__PRIVATE_arrayValueContains(this.value.arrayValue, t);
  }
}

class __PRIVATE_ArrayContainsAnyFilter extends oe {
  constructor(e, t) {
    super(e, "array-contains-any", t);
  }
  matches(e) {
    const t = e.data.field(this.field);
    return !(!isArray(t) || !t.arrayValue.values) && t.arrayValue.values.some((e) => __PRIVATE_arrayValueContains(this.value.arrayValue, e));
  }
}

class OrderBy {
  constructor(e, t = "asc") {
    this.field = e, this.dir = t;
  }
}
class j {
  static fromTimestamp(e) {
    return new j(e);
  }
  static min() {
    return new j(new Timestamp(0, 0));
  }
  static max() {
    return new j(new Timestamp(253402300799, 999999999));
  }
  constructor(e) {
    this.timestamp = e;
  }
  compareTo(e) {
    return this.timestamp._compareTo(e.timestamp);
  }
  isEqual(e) {
    return this.timestamp.isEqual(e.timestamp);
  }
  toMicroseconds() {
    return 1e6 * this.timestamp.seconds + this.timestamp.nanoseconds / 1000;
  }
  toString() {
    return "SnapshotVersion(" + this.timestamp.toString() + ")";
  }
  toTimestamp() {
    return this.timestamp;
  }
}

class SortedMap {
  constructor(e, t) {
    this.comparator = e, this.root = t || LLRBNode.EMPTY;
  }
  insert(e, t) {
    return new SortedMap(this.comparator, this.root.insert(e, t, this.comparator).copy(null, null, LLRBNode.BLACK, null, null));
  }
  remove(e) {
    return new SortedMap(this.comparator, this.root.remove(e, this.comparator).copy(null, null, LLRBNode.BLACK, null, null));
  }
  get(e) {
    let t = this.root;
    for (;!t.isEmpty(); ) {
      const r = this.comparator(e, t.key);
      if (r === 0)
        return t.value;
      r < 0 ? t = t.left : r > 0 && (t = t.right);
    }
    return null;
  }
  indexOf(e) {
    let t = 0, r = this.root;
    for (;!r.isEmpty(); ) {
      const n = this.comparator(e, r.key);
      if (n === 0)
        return t + r.left.size;
      n < 0 ? r = r.left : (t += r.left.size + 1, r = r.right);
    }
    return -1;
  }
  isEmpty() {
    return this.root.isEmpty();
  }
  get size() {
    return this.root.size;
  }
  minKey() {
    return this.root.minKey();
  }
  maxKey() {
    return this.root.maxKey();
  }
  inorderTraversal(e) {
    return this.root.inorderTraversal(e);
  }
  forEach(e) {
    this.inorderTraversal((t, r) => (e(t, r), false));
  }
  toString() {
    const e = [];
    return this.inorderTraversal((t, r) => (e.push(`${t}:${r}`), false)), `{${e.join(", ")}}`;
  }
  reverseTraversal(e) {
    return this.root.reverseTraversal(e);
  }
  getIterator() {
    return new SortedMapIterator(this.root, null, this.comparator, false);
  }
  getIteratorFrom(e) {
    return new SortedMapIterator(this.root, e, this.comparator, false);
  }
  getReverseIterator() {
    return new SortedMapIterator(this.root, null, this.comparator, true);
  }
  getReverseIteratorFrom(e) {
    return new SortedMapIterator(this.root, e, this.comparator, true);
  }
}

class SortedMapIterator {
  constructor(e, t, r, n) {
    this.isReverse = n, this.nodeStack = [];
    let i = 1;
    for (;!e.isEmpty(); )
      if (i = t ? r(e.key, t) : 1, t && n && (i *= -1), i < 0)
        e = this.isReverse ? e.left : e.right;
      else {
        if (i === 0) {
          this.nodeStack.push(e);
          break;
        }
        this.nodeStack.push(e), e = this.isReverse ? e.right : e.left;
      }
  }
  getNext() {
    let e = this.nodeStack.pop();
    const t = {
      key: e.key,
      value: e.value
    };
    if (this.isReverse)
      for (e = e.left;!e.isEmpty(); )
        this.nodeStack.push(e), e = e.right;
    else
      for (e = e.right;!e.isEmpty(); )
        this.nodeStack.push(e), e = e.left;
    return t;
  }
  hasNext() {
    return this.nodeStack.length > 0;
  }
  peek() {
    if (this.nodeStack.length === 0)
      return null;
    const e = this.nodeStack[this.nodeStack.length - 1];
    return {
      key: e.key,
      value: e.value
    };
  }
}

class LLRBNode {
  constructor(e, t, r, n, i) {
    this.key = e, this.value = t, this.color = r != null ? r : LLRBNode.RED, this.left = n != null ? n : LLRBNode.EMPTY, this.right = i != null ? i : LLRBNode.EMPTY, this.size = this.left.size + 1 + this.right.size;
  }
  copy(e, t, r, n, i) {
    return new LLRBNode(e != null ? e : this.key, t != null ? t : this.value, r != null ? r : this.color, n != null ? n : this.left, i != null ? i : this.right);
  }
  isEmpty() {
    return false;
  }
  inorderTraversal(e) {
    return this.left.inorderTraversal(e) || e(this.key, this.value) || this.right.inorderTraversal(e);
  }
  reverseTraversal(e) {
    return this.right.reverseTraversal(e) || e(this.key, this.value) || this.left.reverseTraversal(e);
  }
  min() {
    return this.left.isEmpty() ? this : this.left.min();
  }
  minKey() {
    return this.min().key;
  }
  maxKey() {
    return this.right.isEmpty() ? this.key : this.right.maxKey();
  }
  insert(e, t, r) {
    let n = this;
    const i = r(e, n.key);
    return n = i < 0 ? n.copy(null, null, null, n.left.insert(e, t, r), null) : i === 0 ? n.copy(null, t, null, null, null) : n.copy(null, null, null, null, n.right.insert(e, t, r)), n.fixUp();
  }
  removeMin() {
    if (this.left.isEmpty())
      return LLRBNode.EMPTY;
    let e = this;
    return e.left.isRed() || e.left.left.isRed() || (e = e.moveRedLeft()), e = e.copy(null, null, null, e.left.removeMin(), null), e.fixUp();
  }
  remove(e, t) {
    let r, n = this;
    if (t(e, n.key) < 0)
      n.left.isEmpty() || n.left.isRed() || n.left.left.isRed() || (n = n.moveRedLeft()), n = n.copy(null, null, null, n.left.remove(e, t), null);
    else {
      if (n.left.isRed() && (n = n.rotateRight()), n.right.isEmpty() || n.right.isRed() || n.right.left.isRed() || (n = n.moveRedRight()), t(e, n.key) === 0) {
        if (n.right.isEmpty())
          return LLRBNode.EMPTY;
        r = n.right.min(), n = n.copy(r.key, r.value, null, null, n.right.removeMin());
      }
      n = n.copy(null, null, null, null, n.right.remove(e, t));
    }
    return n.fixUp();
  }
  isRed() {
    return this.color;
  }
  fixUp() {
    let e = this;
    return e.right.isRed() && !e.left.isRed() && (e = e.rotateLeft()), e.left.isRed() && e.left.left.isRed() && (e = e.rotateRight()), e.left.isRed() && e.right.isRed() && (e = e.colorFlip()), e;
  }
  moveRedLeft() {
    let e = this.colorFlip();
    return e.right.left.isRed() && (e = e.copy(null, null, null, null, e.right.rotateRight()), e = e.rotateLeft(), e = e.colorFlip()), e;
  }
  moveRedRight() {
    let e = this.colorFlip();
    return e.left.left.isRed() && (e = e.rotateRight(), e = e.colorFlip()), e;
  }
  rotateLeft() {
    const e = this.copy(null, null, LLRBNode.RED, null, this.right.left);
    return this.right.copy(null, null, this.color, e, null);
  }
  rotateRight() {
    const e = this.copy(null, null, LLRBNode.RED, this.left.right, null);
    return this.left.copy(null, null, this.color, null, e);
  }
  colorFlip() {
    const e = this.left.copy(null, null, !this.left.color, null, null), t = this.right.copy(null, null, !this.right.color, null, null);
    return this.copy(null, null, !this.color, e, t);
  }
  checkMaxDepth() {
    const e = this.check();
    return Math.pow(2, e) <= this.size + 1;
  }
  check() {
    if (this.isRed() && this.left.isRed())
      throw z(43730, {
        key: this.key,
        value: this.value
      });
    if (this.right.isRed())
      throw z(14113, {
        key: this.key,
        value: this.value
      });
    const e = this.left.check();
    if (e !== this.right.check())
      throw z(27949);
    return e + (this.isRed() ? 0 : 1);
  }
}
LLRBNode.EMPTY = null, LLRBNode.RED = true, LLRBNode.BLACK = false;
LLRBNode.EMPTY = new class LLRBEmptyNode {
  constructor() {
    this.size = 0;
  }
  get key() {
    throw z(57766);
  }
  get value() {
    throw z(16141);
  }
  get color() {
    throw z(16727);
  }
  get left() {
    throw z(29726);
  }
  get right() {
    throw z(36894);
  }
  copy(e, t, r, n, i) {
    return this;
  }
  insert(e, t, r) {
    return new LLRBNode(e, t);
  }
  remove(e, t) {
    return this;
  }
  isEmpty() {
    return true;
  }
  inorderTraversal(e) {
    return false;
  }
  reverseTraversal(e) {
    return false;
  }
  minKey() {
    return null;
  }
  maxKey() {
    return null;
  }
  isRed() {
    return false;
  }
  checkMaxDepth() {
    return true;
  }
  check() {
    return 0;
  }
};

class SortedSet {
  constructor(e) {
    this.comparator = e, this.data = new SortedMap(this.comparator);
  }
  has(e) {
    return this.data.get(e) !== null;
  }
  first() {
    return this.data.minKey();
  }
  last() {
    return this.data.maxKey();
  }
  get size() {
    return this.data.size;
  }
  indexOf(e) {
    return this.data.indexOf(e);
  }
  forEach(e) {
    this.data.inorderTraversal((t, r) => (e(t), false));
  }
  forEachInRange(e, t) {
    const r = this.data.getIteratorFrom(e[0]);
    for (;r.hasNext(); ) {
      const n = r.getNext();
      if (this.comparator(n.key, e[1]) >= 0)
        return;
      t(n.key);
    }
  }
  forEachWhile(e, t) {
    let r;
    for (r = t !== undefined ? this.data.getIteratorFrom(t) : this.data.getIterator();r.hasNext(); ) {
      if (!e(r.getNext().key))
        return;
    }
  }
  firstAfterOrEqual(e) {
    const t = this.data.getIteratorFrom(e);
    return t.hasNext() ? t.getNext().key : null;
  }
  getIterator() {
    return new SortedSetIterator(this.data.getIterator());
  }
  getIteratorFrom(e) {
    return new SortedSetIterator(this.data.getIteratorFrom(e));
  }
  add(e) {
    return this.copy(this.data.remove(e).insert(e, true));
  }
  delete(e) {
    return this.has(e) ? this.copy(this.data.remove(e)) : this;
  }
  isEmpty() {
    return this.data.isEmpty();
  }
  unionWith(e) {
    let t = this;
    return t.size < e.size && (t = e, e = this), e.forEach((e) => {
      t = t.add(e);
    }), t;
  }
  isEqual(e) {
    if (!(e instanceof SortedSet))
      return false;
    if (this.size !== e.size)
      return false;
    const t = this.data.getIterator(), r = e.data.getIterator();
    for (;t.hasNext(); ) {
      const e = t.getNext().key, n = r.getNext().key;
      if (this.comparator(e, n) !== 0)
        return false;
    }
    return true;
  }
  toArray() {
    const e = [];
    return this.forEach((t) => {
      e.push(t);
    }), e;
  }
  toString() {
    const e = [];
    return this.forEach((t) => e.push(t)), "SortedSet(" + e.toString() + ")";
  }
  copy(e) {
    const t = new SortedSet(this.comparator);
    return t.data = e, t;
  }
}

class SortedSetIterator {
  constructor(e) {
    this.iter = e;
  }
  getNext() {
    return this.iter.getNext().key;
  }
  hasNext() {
    return this.iter.hasNext();
  }
}

class FieldMask {
  constructor(e) {
    this.fields = e, e.sort(I.comparator);
  }
  static empty() {
    return new FieldMask([]);
  }
  unionWith(e) {
    let t = new SortedSet(I.comparator);
    for (const e of this.fields)
      t = t.add(e);
    for (const r of e)
      t = t.add(r);
    return new FieldMask(t.toArray());
  }
  covers(e) {
    for (const t of this.fields)
      if (t.isPrefixOf(e))
        return true;
    return false;
  }
  isEqual(e) {
    return __PRIVATE_arrayEquals(this.fields, e.fields, (e, t) => e.isEqual(t));
  }
}

class u {
  constructor(e) {
    this.value = e;
  }
  static empty() {
    return new u({
      mapValue: {}
    });
  }
  field(e) {
    if (e.isEmpty())
      return this.value;
    {
      let t = this.value;
      for (let r = 0;r < e.length - 1; ++r)
        if (t = (t.mapValue.fields || {})[e.get(r)], !__PRIVATE_isMapValue(t))
          return null;
      return t = (t.mapValue.fields || {})[e.lastSegment()], t || null;
    }
  }
  set(e, t) {
    this.getFieldsMap(e.popLast())[e.lastSegment()] = __PRIVATE_deepClone(t);
  }
  setAll(e) {
    let t = I.emptyPath(), r = {}, n = [];
    e.forEach((e, i) => {
      if (!t.isImmediateParentOf(i)) {
        const e = this.getFieldsMap(t);
        this.applyChanges(e, r, n), r = {}, n = [], t = i.popLast();
      }
      e ? r[i.lastSegment()] = __PRIVATE_deepClone(e) : n.push(i.lastSegment());
    });
    const i = this.getFieldsMap(t);
    this.applyChanges(i, r, n);
  }
  delete(e) {
    const t = this.field(e.popLast());
    __PRIVATE_isMapValue(t) && t.mapValue.fields && delete t.mapValue.fields[e.lastSegment()];
  }
  isEqual(e) {
    return __PRIVATE_valueEquals(this.value, e.value);
  }
  getFieldsMap(e) {
    let t = this.value;
    t.mapValue.fields || (t.mapValue = {
      fields: {}
    });
    for (let r = 0;r < e.length; ++r) {
      let n = t.mapValue.fields[e.get(r)];
      __PRIVATE_isMapValue(n) && n.mapValue.fields || (n = {
        mapValue: {
          fields: {}
        }
      }, t.mapValue.fields[e.get(r)] = n), t = n;
    }
    return t.mapValue.fields;
  }
  applyChanges(e, t, r) {
    forEach(t, (t, r) => e[t] = r);
    for (const t of r)
      delete e[t];
  }
  clone() {
    return new u(__PRIVATE_deepClone(this.value));
  }
}

class MutableDocument {
  constructor(e, t, r, n, i, s, o) {
    this.key = e, this.documentType = t, this.version = r, this.readTime = n, this.createTime = i, this.data = s, this.documentState = o;
  }
  static newInvalidDocument(e) {
    return new MutableDocument(e, 0, j.min(), j.min(), j.min(), u.empty(), 0);
  }
  static newFoundDocument(e, t, r, n) {
    return new MutableDocument(e, 1, t, j.min(), r, n, 0);
  }
  static newNoDocument(e, t) {
    return new MutableDocument(e, 2, t, j.min(), j.min(), u.empty(), 0);
  }
  static newUnknownDocument(e, t) {
    return new MutableDocument(e, 3, t, j.min(), j.min(), u.empty(), 2);
  }
  convertToFoundDocument(e, t) {
    return !this.createTime.isEqual(j.min()) || this.documentType !== 2 && this.documentType !== 0 || (this.createTime = e), this.version = e, this.documentType = 1, this.data = t, this.documentState = 0, this;
  }
  convertToNoDocument(e) {
    return this.version = e, this.documentType = 2, this.data = u.empty(), this.documentState = 0, this;
  }
  convertToUnknownDocument(e) {
    return this.version = e, this.documentType = 3, this.data = u.empty(), this.documentState = 2, this;
  }
  setHasCommittedMutations() {
    return this.documentState = 2, this;
  }
  setHasLocalMutations() {
    return this.documentState = 1, this.version = j.min(), this;
  }
  setReadTime(e) {
    return this.readTime = e, this;
  }
  get hasLocalMutations() {
    return this.documentState === 1;
  }
  get hasCommittedMutations() {
    return this.documentState === 2;
  }
  get hasPendingWrites() {
    return this.hasLocalMutations || this.hasCommittedMutations;
  }
  isValidDocument() {
    return this.documentType !== 0;
  }
  isFoundDocument() {
    return this.documentType === 1;
  }
  isNoDocument() {
    return this.documentType === 2;
  }
  isUnknownDocument() {
    return this.documentType === 3;
  }
  isEqual(e) {
    return e instanceof MutableDocument && this.key.isEqual(e.key) && this.version.isEqual(e.version) && this.documentType === e.documentType && this.documentState === e.documentState && this.data.isEqual(e.data);
  }
  mutableCopy() {
    return new MutableDocument(this.key, this.documentType, this.version, this.readTime, this.createTime, this.data.clone(), this.documentState);
  }
  toString() {
    return `Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`;
  }
}

class __PRIVATE_TargetImpl {
  constructor(e, t = null, r = [], n = [], i = null, s = null, o = null) {
    this.path = e, this.collectionGroup = t, this.orderBy = r, this.filters = n, this.limit = i, this.startAt = s, this.endAt = o, this.zt = null;
  }
}
function __PRIVATE_newTarget(e, t = null, r = [], n = [], i = null, s = null, o = null) {
  return new __PRIVATE_TargetImpl(e, t, r, n, i, s, o);
}

class __PRIVATE_QueryImpl {
  constructor(e, t = null, r = [], n = [], i = null, s = "F", o = null, a = null) {
    this.path = e, this.collectionGroup = t, this.explicitOrderBy = r, this.filters = n, this.limit = i, this.limitType = s, this.startAt = o, this.endAt = a, this.Wt = null, this.Gt = null, this.Jt = null, this.startAt, this.endAt;
  }
}
function ne(e) {
  return e.collectionGroup !== null;
}
function ie(e) {
  const t = __PRIVATE_debugCast(e);
  if (t.Wt === null) {
    t.Wt = [];
    const e = new Set;
    for (const r of t.explicitOrderBy)
      t.Wt.push(r), e.add(r.field.canonicalString());
    const r = t.explicitOrderBy.length > 0 ? t.explicitOrderBy[t.explicitOrderBy.length - 1].dir : "asc", n = function __PRIVATE_getInequalityFilterFields(e) {
      let t = new SortedSet(I.comparator);
      return e.filters.forEach((e) => {
        e.getFlattenedFilters().forEach((e) => {
          e.isInequality() && (t = t.add(e.field));
        });
      }), t;
    }(t);
    n.forEach((n) => {
      e.has(n.canonicalString()) || n.isKeyField() || t.Wt.push(new OrderBy(n, r));
    }), e.has(I.keyField().canonicalString()) || t.Wt.push(new OrderBy(I.keyField(), r));
  }
  return t.Wt;
}
function __PRIVATE_queryToTarget(e) {
  const t = __PRIVATE_debugCast(e);
  return t.Gt || (t.Gt = __PRIVATE__queryToTarget(t, ie(e))), t.Gt;
}
function __PRIVATE__queryToTarget(e, t) {
  if (e.limitType === "F")
    return __PRIVATE_newTarget(e.path, e.collectionGroup, t, e.filters, e.limit, e.startAt, e.endAt);
  {
    t = t.map((e) => {
      const t = e.dir === "desc" ? "asc" : "desc";
      return new OrderBy(e.field, t);
    });
    const r = e.endAt ? new Bound(e.endAt.position, e.endAt.inclusive) : null, n = e.startAt ? new Bound(e.startAt.position, e.startAt.inclusive) : null;
    return __PRIVATE_newTarget(e.path, e.collectionGroup, t, e.filters, e.limit, r, n);
  }
}
function __PRIVATE_queryWithAddedFilter(e, t) {
  const r = e.filters.concat([t]);
  return new __PRIVATE_QueryImpl(e.path, e.collectionGroup, e.explicitOrderBy.slice(), r, e.limit, e.limitType, e.startAt, e.endAt);
}
function __PRIVATE_toDouble(e, t) {
  if (e.useProto3Json) {
    if (isNaN(t))
      return {
        doubleValue: "NaN"
      };
    if (t === 1 / 0)
      return {
        doubleValue: "Infinity"
      };
    if (t === -1 / 0)
      return {
        doubleValue: "-Infinity"
      };
  }
  return {
    doubleValue: __PRIVATE_isNegativeZero(t) ? "-0" : t
  };
}
function __PRIVATE_toInteger(e) {
  return {
    integerValue: "" + e
  };
}
function N(e, t, r) {
  return function isSafeInteger(e) {
    return typeof e == "number" && Number.isInteger(e) && !__PRIVATE_isNegativeZero(e) && e <= Number.MAX_SAFE_INTEGER && e >= Number.MIN_SAFE_INTEGER;
  }(t) ? __PRIVATE_toInteger(t) : __PRIVATE_toDouble(e, t);
}

class TransformOperation {
  constructor() {
    this._ = undefined;
  }
}

class __PRIVATE_ServerTimestampTransform extends TransformOperation {
}

class __PRIVATE_ArrayUnionTransformOperation extends TransformOperation {
  constructor(e) {
    super(), this.elements = e;
  }
}

class __PRIVATE_ArrayRemoveTransformOperation extends TransformOperation {
  constructor(e) {
    super(), this.elements = e;
  }
}

class __PRIVATE_NumericTransformOperation extends TransformOperation {
  constructor(e, t) {
    super(), this.serializer = e, this.Ht = t;
  }
}

class __PRIVATE_NumericIncrementTransformOperation extends __PRIVATE_NumericTransformOperation {
}

class __PRIVATE_NumericMinimumTransformOperation extends __PRIVATE_NumericTransformOperation {
}

class __PRIVATE_NumericMaximumTransformOperation extends __PRIVATE_NumericTransformOperation {
}

class FieldTransform {
  constructor(e, t) {
    this.field = e, this.transform = t;
  }
}

class P {
  constructor(e, t) {
    this.updateTime = e, this.exists = t;
  }
  static none() {
    return new P;
  }
  static exists(e) {
    return new P(undefined, e);
  }
  static updateTime(e) {
    return new P(e);
  }
  get isNone() {
    return this.updateTime === undefined && this.exists === undefined;
  }
  isEqual(e) {
    return this.exists === e.exists && (this.updateTime ? !!e.updateTime && this.updateTime.isEqual(e.updateTime) : !e.updateTime);
  }
}

class Mutation {
}

class __PRIVATE_SetMutation extends Mutation {
  constructor(e, t, r, n = []) {
    super(), this.key = e, this.value = t, this.precondition = r, this.fieldTransforms = n, this.type = 0;
  }
  getFieldMask() {
    return null;
  }
}

class __PRIVATE_PatchMutation extends Mutation {
  constructor(e, t, r, n, i = []) {
    super(), this.key = e, this.data = t, this.fieldMask = r, this.precondition = n, this.fieldTransforms = i, this.type = 1;
  }
  getFieldMask() {
    return this.fieldMask;
  }
}

class F extends Mutation {
  constructor(e, t) {
    super(), this.key = e, this.precondition = t, this.type = 2, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}

class q extends Mutation {
  constructor(e, t) {
    super(), this.key = e, this.precondition = t, this.type = 3, this.fieldTransforms = [];
  }
  getFieldMask() {
    return null;
  }
}
var dt = (() => {
  const e = {
    asc: "ASCENDING",
    desc: "DESCENDING"
  };
  return e;
})();
var mt = (() => {
  const e = {
    "<": "LESS_THAN",
    "<=": "LESS_THAN_OR_EQUAL",
    ">": "GREATER_THAN",
    ">=": "GREATER_THAN_OR_EQUAL",
    "==": "EQUAL",
    "!=": "NOT_EQUAL",
    "array-contains": "ARRAY_CONTAINS",
    in: "IN",
    "not-in": "NOT_IN",
    "array-contains-any": "ARRAY_CONTAINS_ANY"
  };
  return e;
})();
var Et = (() => {
  const e = {
    and: "AND",
    or: "OR"
  };
  return e;
})();

class JsonProtoSerializer {
  constructor(e, t) {
    this.databaseId = e, this.useProto3Json = t;
  }
}
function toTimestamp(e, t) {
  if (e.useProto3Json) {
    return `${new Date(1000 * t.seconds).toISOString().replace(/\.\d*/, "").replace("Z", "")}.${("000000000" + t.nanoseconds).slice(-9)}Z`;
  }
  return {
    seconds: "" + t.seconds,
    nanos: t.nanoseconds
  };
}
function __PRIVATE_toBytes(e, t) {
  return e.useProto3Json ? t.toBase64() : t.toUint8Array();
}
function __PRIVATE_toVersion(e, t) {
  return toTimestamp(e, t.toTimestamp());
}
function __PRIVATE_fromVersion(e) {
  return $(!!e, 49232), j.fromTimestamp(function fromTimestamp(e) {
    const t = __PRIVATE_normalizeTimestamp(e);
    return new Timestamp(t.seconds, t.nanos);
  }(e));
}
function __PRIVATE_toResourceName(e, t) {
  return __PRIVATE_toResourcePath(e, t).canonicalString();
}
function __PRIVATE_toResourcePath(e, t) {
  const r = function __PRIVATE_fullyQualifiedPrefixPath(e) {
    return new ResourcePath(["projects", e.projectId, "databases", e.database]);
  }(e).child("documents");
  return t === undefined ? r : r.child(t);
}
function __PRIVATE_toName(e, t) {
  return __PRIVATE_toResourceName(e.databaseId, t.path);
}
function fromName(e, t) {
  const r = function __PRIVATE_fromResourceName(e) {
    const t = ResourcePath.fromString(e);
    return $(__PRIVATE_isValidResourceName(t), 10190, {
      key: t.toString()
    }), t;
  }(t);
  if (r.get(1) !== e.databaseId.projectId)
    throw new k(x.INVALID_ARGUMENT, "Tried to deserialize key from different project: " + r.get(1) + " vs " + e.databaseId.projectId);
  if (r.get(3) !== e.databaseId.database)
    throw new k(x.INVALID_ARGUMENT, "Tried to deserialize key from different database: " + r.get(3) + " vs " + e.databaseId.database);
  return new S(function __PRIVATE_extractLocalPathFromResourceName(e) {
    return $(e.length > 4 && e.get(4) === "documents", 29091, {
      key: e.toString()
    }), e.popFirst(5);
  }(r));
}
function __PRIVATE_toMutationDocument(e, t, r) {
  return {
    name: __PRIVATE_toName(e, t),
    fields: r.value.mapValue.fields
  };
}
function __PRIVATE_fromBatchGetDocumentsResponse(e, t) {
  return "found" in t ? function __PRIVATE_fromFound(e, t) {
    $(!!t.found, 43571), t.found.name, t.found.updateTime;
    const r = fromName(e, t.found.name), n = __PRIVATE_fromVersion(t.found.updateTime), i = t.found.createTime ? __PRIVATE_fromVersion(t.found.createTime) : j.min(), s = new u({
      mapValue: {
        fields: t.found.fields
      }
    });
    return MutableDocument.newFoundDocument(r, n, i, s);
  }(e, t) : ("missing" in t) ? function __PRIVATE_fromMissing(e, t) {
    $(!!t.missing, 3894), $(!!t.readTime, 22933);
    const r = fromName(e, t.missing), n = __PRIVATE_fromVersion(t.readTime);
    return MutableDocument.newNoDocument(r, n);
  }(e, t) : z(7234, {
    result: t
  });
}
function toMutation(e, t) {
  let r;
  if (t instanceof __PRIVATE_SetMutation)
    r = {
      update: __PRIVATE_toMutationDocument(e, t.key, t.value)
    };
  else if (t instanceof F)
    r = {
      delete: __PRIVATE_toName(e, t.key)
    };
  else if (t instanceof __PRIVATE_PatchMutation)
    r = {
      update: __PRIVATE_toMutationDocument(e, t.key, t.data),
      updateMask: __PRIVATE_toDocumentMask(t.fieldMask)
    };
  else {
    if (!(t instanceof q))
      return z(16599, {
        Yt: t.type
      });
    r = {
      verify: __PRIVATE_toName(e, t.key)
    };
  }
  return t.fieldTransforms.length > 0 && (r.updateTransforms = t.fieldTransforms.map((e) => function __PRIVATE_toFieldTransform(e, t) {
    const r = t.transform;
    if (r instanceof __PRIVATE_ServerTimestampTransform)
      return {
        fieldPath: t.field.canonicalString(),
        setToServerValue: "REQUEST_TIME"
      };
    if (r instanceof __PRIVATE_ArrayUnionTransformOperation)
      return {
        fieldPath: t.field.canonicalString(),
        appendMissingElements: {
          values: r.elements
        }
      };
    if (r instanceof __PRIVATE_ArrayRemoveTransformOperation)
      return {
        fieldPath: t.field.canonicalString(),
        removeAllFromArray: {
          values: r.elements
        }
      };
    if (r instanceof __PRIVATE_NumericIncrementTransformOperation)
      return {
        fieldPath: t.field.canonicalString(),
        increment: r.Ht
      };
    if (r instanceof __PRIVATE_NumericMinimumTransformOperation)
      return {
        fieldPath: t.field.canonicalString(),
        minimum: r.Ht
      };
    if (r instanceof __PRIVATE_NumericMaximumTransformOperation)
      return {
        fieldPath: t.field.canonicalString(),
        maximum: r.Ht
      };
    throw z(20930, {
      transform: t.transform
    });
  }(0, e))), t.precondition.isNone || (r.currentDocument = function __PRIVATE_toPrecondition(e, t) {
    return t.updateTime !== undefined ? {
      updateTime: __PRIVATE_toVersion(e, t.updateTime)
    } : t.exists !== undefined ? {
      exists: t.exists
    } : z(27497);
  }(e, t.precondition)), r;
}
function __PRIVATE_toQueryTarget(e, t) {
  const r = {
    structuredQuery: {}
  }, n = t.path;
  let i;
  t.collectionGroup !== null ? (i = n, r.structuredQuery.from = [{
    collectionId: t.collectionGroup,
    allDescendants: true
  }]) : (i = n.popLast(), r.structuredQuery.from = [{
    collectionId: n.lastSegment()
  }]), r.parent = function __PRIVATE_toQueryPath(e, t) {
    return __PRIVATE_toResourceName(e.databaseId, t);
  }(e, i);
  const s = function __PRIVATE_toFilters(e) {
    if (e.length === 0)
      return;
    return __PRIVATE_toFilter(ae.create(e, "and"));
  }(t.filters);
  s && (r.structuredQuery.where = s);
  const o = function __PRIVATE_toOrder(e) {
    if (e.length === 0)
      return;
    return e.map((e) => function __PRIVATE_toPropertyOrder(e) {
      return {
        field: __PRIVATE_toFieldPathReference(e.field),
        direction: __PRIVATE_toDirection(e.dir)
      };
    }(e));
  }(t.orderBy);
  o && (r.structuredQuery.orderBy = o);
  const a = function __PRIVATE_toInt32Proto(e, t) {
    return e.useProto3Json || tt(t) ? t : {
      value: t
    };
  }(e, t.limit);
  return a !== null && (r.structuredQuery.limit = a), t.startAt && (r.structuredQuery.startAt = function __PRIVATE_toStartAtCursor(e) {
    return {
      before: e.inclusive,
      values: e.position
    };
  }(t.startAt)), t.endAt && (r.structuredQuery.endAt = function __PRIVATE_toEndAtCursor(e) {
    return {
      before: !e.inclusive,
      values: e.position
    };
  }(t.endAt)), {
    Xt: r,
    parent: i
  };
}
function __PRIVATE_toDirection(e) {
  return dt[e];
}
function __PRIVATE_toOperatorName(e) {
  return mt[e];
}
function __PRIVATE_toCompositeOperatorName(e) {
  return Et[e];
}
function __PRIVATE_toFieldPathReference(e) {
  return {
    fieldPath: e.canonicalString()
  };
}
function __PRIVATE_toFilter(e) {
  return e instanceof oe ? function __PRIVATE_toUnaryOrFieldFilter(e) {
    if (e.op === "==") {
      if (__PRIVATE_isNanValue(e.value))
        return {
          unaryFilter: {
            field: __PRIVATE_toFieldPathReference(e.field),
            op: "IS_NAN"
          }
        };
      if (__PRIVATE_isNullValue(e.value))
        return {
          unaryFilter: {
            field: __PRIVATE_toFieldPathReference(e.field),
            op: "IS_NULL"
          }
        };
    } else if (e.op === "!=") {
      if (__PRIVATE_isNanValue(e.value))
        return {
          unaryFilter: {
            field: __PRIVATE_toFieldPathReference(e.field),
            op: "IS_NOT_NAN"
          }
        };
      if (__PRIVATE_isNullValue(e.value))
        return {
          unaryFilter: {
            field: __PRIVATE_toFieldPathReference(e.field),
            op: "IS_NOT_NULL"
          }
        };
    }
    return {
      fieldFilter: {
        field: __PRIVATE_toFieldPathReference(e.field),
        op: __PRIVATE_toOperatorName(e.op),
        value: e.value
      }
    };
  }(e) : e instanceof ae ? function __PRIVATE_toCompositeFilter(e) {
    const t = e.getFilters().map((e) => __PRIVATE_toFilter(e));
    if (t.length === 1)
      return t[0];
    return {
      compositeFilter: {
        op: __PRIVATE_toCompositeOperatorName(e.op),
        filters: t
      }
    };
  }(e) : z(54877, {
    filter: e
  });
}
function __PRIVATE_toDocumentMask(e) {
  const t = [];
  return e.fields.forEach((e) => t.push(e.canonicalString())), {
    fieldPaths: t
  };
}
function __PRIVATE_isValidResourceName(e) {
  return e.length >= 4 && e.get(0) === "projects" && e.get(2) === "databases";
}
function __PRIVATE_isProtoValueSerializable(e) {
  return !!e && typeof e._toProto == "function" && e._protoValueType === "ProtoValue";
}
function __PRIVATE_newSerializer(e) {
  return new JsonProtoSerializer(e, true);
}

class Datastore {
}

class __PRIVATE_DatastoreImpl extends Datastore {
  constructor(e, t, r, n) {
    super(), this.authCredentials = e, this.appCheckCredentials = t, this.connection = r, this.serializer = n, this.Zt = false;
  }
  er() {
    if (this.Zt)
      throw new k(x.FAILED_PRECONDITION, "The client has already been terminated.");
  }
  be(e, t, r, n) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([i, s]) => this.connection.be(e, __PRIVATE_toResourcePath(t, r), n, i, s)).catch((e) => {
      throw e.name === "FirebaseError" ? (e.code === x.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new k(x.UNKNOWN, e.toString());
    });
  }
  ve(e, t, r, n, i) {
    return this.er(), Promise.all([this.authCredentials.getToken(), this.appCheckCredentials.getToken()]).then(([s, o]) => this.connection.ve(e, __PRIVATE_toResourcePath(t, r), n, s, o, i)).catch((e) => {
      throw e.name === "FirebaseError" ? (e.code === x.UNAUTHENTICATED && (this.authCredentials.invalidateToken(), this.appCheckCredentials.invalidateToken()), e) : new k(x.UNKNOWN, e.toString());
    });
  }
  terminate() {
    this.Zt = true, this.connection.terminate();
  }
}
async function O(e, t) {
  const r = __PRIVATE_debugCast(e), n = {
    writes: t.map((e) => toMutation(r.serializer, e))
  };
  await r.be("Commit", r.serializer.databaseId, ResourcePath.emptyPath(), n);
}
async function C(e, t) {
  const r = __PRIVATE_debugCast(e), n = {
    documents: t.map((e) => __PRIVATE_toName(r.serializer, e))
  }, i = await r.ve("BatchGetDocuments", r.serializer.databaseId, ResourcePath.emptyPath(), n, t.length), s = new Map;
  i.forEach((e) => {
    const t = __PRIVATE_fromBatchGetDocumentsResponse(r.serializer, e);
    s.set(t.key.toString(), t);
  });
  const o = [];
  return t.forEach((e) => {
    const t = s.get(e.toString());
    $(!!t, 55234, {
      key: e
    }), o.push(t);
  }), o;
}
async function __PRIVATE_invokeRunQueryRpc(e, t) {
  const r = __PRIVATE_debugCast(e), { Xt: n, parent: i } = __PRIVATE_toQueryTarget(r.serializer, __PRIVATE_queryToTarget(t));
  return (await r.ve("RunQuery", r.serializer.databaseId, i, {
    structuredQuery: n.structuredQuery
  })).filter((e) => !!e.document).map((e) => function fromDocument(e, t, r) {
    const n = fromName(e, t.name), i = __PRIVATE_fromVersion(t.updateTime), s = t.createTime ? __PRIVATE_fromVersion(t.createTime) : j.min(), o = new u({
      mapValue: {
        fields: t.fields
      }
    }), a = MutableDocument.newFoundDocument(n, i, s, o);
    return r ? a.setHasCommittedMutations() : a;
  }(r.serializer, e.document, undefined));
}
var ut = "ComponentProvider";
var Vt = new Map;
function d(e) {
  if (e._terminated)
    throw new k(x.FAILED_PRECONDITION, "The client has already been terminated.");
  if (!Vt.has(e)) {
    a(ut, "Initializing Datastore");
    const t = function __PRIVATE_newConnection(e) {
      return new __PRIVATE_FetchConnection(e);
    }(function __PRIVATE_makeDatabaseInfo(e, t, r, n, i) {
      return new DatabaseInfo(e, t, r, i.host, i.ssl, i.experimentalForceLongPolling, i.experimentalAutoDetectLongPolling, __PRIVATE_cloneLongPollingOptions(i.experimentalLongPollingOptions), i.useFetchStreams, i.isUsingEmulator, n, i._customHeaders, i.grpcFlowControlWindow);
    }(e._databaseId, e.app.options.appId || "", e._persistenceKey, e.app.options.apiKey, e._freezeSettings())), r = __PRIVATE_newSerializer(e._databaseId), n = function __PRIVATE_newDatastore(e, t, r, n) {
      return new __PRIVATE_DatastoreImpl(e, t, r, n);
    }(e._authCredentials, e._appCheckCredentials, t, r);
    Vt.set(e, n);
  }
  return Vt.get(e);
}
var Tt = 1048576;
var It = "firestore.googleapis.com";
var At = true;

class FirestoreSettingsImpl {
  constructor(e) {
    if (e.host === undefined) {
      if (e.ssl !== undefined)
        throw new k(x.INVALID_ARGUMENT, "Can't provide ssl option if host option is not set");
      this.host = It, this.ssl = At;
    } else
      this.host = e.host, this.ssl = e.ssl ?? At;
    if (this.isUsingEmulator = e.emulatorOptions !== undefined, this.credentials = e.credentials, this.ignoreUndefinedProperties = !!e.ignoreUndefinedProperties, this.localCache = e.localCache, e._customHeaders && (this._customHeaders = {
      ...e._customHeaders
    }), e.cacheSizeBytes === undefined)
      this.cacheSizeBytes = 41943040;
    else {
      if (e.cacheSizeBytes !== -1 && e.cacheSizeBytes < Tt)
        throw new k(x.INVALID_ARGUMENT, "cacheSizeBytes must be at least 1048576");
      this.cacheSizeBytes = e.cacheSizeBytes;
    }
    if (function __PRIVATE_validateIsNotUsedTogether(e, t, r, n) {
      if (t === true && n === true)
        throw new k(x.INVALID_ARGUMENT, `${e} and ${r} cannot be used together.`);
    }("experimentalForceLongPolling", e.experimentalForceLongPolling, "experimentalAutoDetectLongPolling", e.experimentalAutoDetectLongPolling), this.experimentalForceLongPolling = !!e.experimentalForceLongPolling, this.experimentalForceLongPolling ? this.experimentalAutoDetectLongPolling = false : e.experimentalAutoDetectLongPolling === undefined ? this.experimentalAutoDetectLongPolling = true : this.experimentalAutoDetectLongPolling = !!e.experimentalAutoDetectLongPolling, this.experimentalLongPollingOptions = __PRIVATE_cloneLongPollingOptions(e.experimentalLongPollingOptions ?? {}), function __PRIVATE_validateLongPollingOptions(e) {
      if (e.timeoutSeconds !== undefined) {
        if (isNaN(e.timeoutSeconds))
          throw new k(x.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (must not be NaN)`);
        if (e.timeoutSeconds < 5)
          throw new k(x.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (minimum allowed value is 5)`);
        if (e.timeoutSeconds > 30)
          throw new k(x.INVALID_ARGUMENT, `invalid long polling timeout: ${e.timeoutSeconds} (maximum allowed value is 30)`);
      }
    }(this.experimentalLongPollingOptions), this.useFetchStreams = !!e.useFetchStreams, e.grpcFlowControlWindow !== undefined) {
      if (typeof e.grpcFlowControlWindow != "number" || e.grpcFlowControlWindow <= 0 || e.grpcFlowControlWindow > 2147483647 || !Number.isInteger(e.grpcFlowControlWindow))
        throw new k(x.INVALID_ARGUMENT, "grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");
      this.grpcFlowControlWindow = e.grpcFlowControlWindow;
    }
  }
  isEqual(e) {
    return this.host === e.host && this.ssl === e.ssl && this.credentials === e.credentials && this.cacheSizeBytes === e.cacheSizeBytes && this.experimentalForceLongPolling === e.experimentalForceLongPolling && this.experimentalAutoDetectLongPolling === e.experimentalAutoDetectLongPolling && function __PRIVATE_longPollingOptionsEqual(e, t) {
      return e.timeoutSeconds === t.timeoutSeconds;
    }(this.experimentalLongPollingOptions, e.experimentalLongPollingOptions) && this.ignoreUndefinedProperties === e.ignoreUndefinedProperties && this.useFetchStreams === e.useFetchStreams && this.grpcFlowControlWindow === e.grpcFlowControlWindow && function __PRIVATE_customHeadersEqual(e, t) {
      if (e === t)
        return true;
      if (!e || !t)
        return false;
      const r = Object.keys(e), n = Object.keys(t);
      if (r.length !== n.length)
        return false;
      for (const n of r)
        if (e[n] !== t[n])
          return false;
      return true;
    }(this._customHeaders, e._customHeaders);
  }
}

class n {
  constructor(e, t, r, n) {
    this._authCredentials = e, this._appCheckCredentials = t, this._databaseId = r, this._app = n, this.type = "firestore-lite", this._persistenceKey = "(lite)", this._settings = new FirestoreSettingsImpl({}), this._settingsFrozen = false, this._emulatorOptions = {}, this._terminateTask = "notTerminated";
  }
  get app() {
    if (!this._app)
      throw new k(x.FAILED_PRECONDITION, "Firestore was not initialized using the Firebase SDK. 'app' is not available");
    return this._app;
  }
  get _initialized() {
    return this._settingsFrozen;
  }
  get _terminated() {
    return this._terminateTask !== "notTerminated";
  }
  _setSettings(e) {
    if (this._settingsFrozen)
      throw new k(x.FAILED_PRECONDITION, "Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");
    this._settings = new FirestoreSettingsImpl(e), this._emulatorOptions = e.emulatorOptions || {}, e.credentials !== undefined && (this._authCredentials = function __PRIVATE_makeAuthCredentialsProvider(e) {
      if (!e)
        return new __PRIVATE_EmptyAuthCredentialsProvider;
      switch (e.type) {
        case "firstParty":
          return new __PRIVATE_FirstPartyAuthCredentialsProvider(e.sessionIndex || "0", e.iamToken || null, e.authTokenFactory || null);
        case "provider":
          return e.client;
        default:
          throw new k(x.INVALID_ARGUMENT, "makeAuthCredentialsProvider failed due to invalid credential type");
      }
    }(e.credentials));
  }
  _getSettings() {
    return this._settings;
  }
  _getEmulatorOptions() {
    return this._emulatorOptions;
  }
  _freezeSettings() {
    return this._settingsFrozen = true, this._settings;
  }
  _delete() {
    return this._terminateTask === "notTerminated" && (this._terminateTask = this._terminate()), this._terminateTask;
  }
  async _restart() {
    this._terminateTask === "notTerminated" ? await this._terminate() : this._terminateTask = "notTerminated";
  }
  toJSON() {
    return {
      app: this._app,
      databaseId: this._databaseId,
      settings: this._settings
    };
  }
  _terminate() {
    return function __PRIVATE_removeComponents(e) {
      const t = Vt.get(e);
      t && (a(ut, "Removing Datastore"), Vt.delete(e), t.terminate());
    }(this), Promise.resolve();
  }
}
function getFirestore(e, t) {
  const r = typeof e == "object" ? e : getApp(), n = typeof e == "string" ? e : t || "(default)", i = _getProvider(r, "firestore/lite").getImmediate({
    identifier: n
  });
  if (!i._initialized) {
    const e = getDefaultEmulatorHostnameAndPort("firestore");
    e && connectFirestoreEmulator(i, ...e);
  }
  return i;
}
function connectFirestoreEmulator(e, t, r, i = {}) {
  e = f(e, n);
  const s = isCloudWorkstation(t), o = e._getSettings(), a = {
    ...o,
    emulatorOptions: e._getEmulatorOptions()
  }, u = `${t}:${r}`;
  s && pingServer(`https://${u}`), o.host !== It && o.host !== u && __PRIVATE_logWarn("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");
  const _ = {
    ...o,
    host: u,
    ssl: s,
    emulatorOptions: i
  };
  if (!deepEqual(_, a) && (e._setSettings(_), i.mockUserToken)) {
    let t, r;
    if (typeof i.mockUserToken == "string")
      t = i.mockUserToken, r = User.MOCK_USER;
    else {
      t = createMockUserToken(i.mockUserToken, e._app?.options.projectId);
      const n = i.mockUserToken.sub || i.mockUserToken.user_id;
      if (!n)
        throw new k(x.INVALID_ARGUMENT, "mockUserToken must contain 'sub' or 'user_id' field!");
      r = new User(n);
    }
    e._authCredentials = new __PRIVATE_EmulatorAuthCredentialsProvider(new __PRIVATE_OAuthToken(t, r));
  }
}
class Query {
  constructor(e, t, r) {
    this.converter = t, this._query = r, this.type = "query", this.firestore = e;
  }
  withConverter(e) {
    return new Query(this.firestore, e, this._query);
  }
}

class ue {
  constructor(e, t, r) {
    this.converter = t, this._key = r, this.type = "document", this.firestore = e;
  }
  get _path() {
    return this._key.path;
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get path() {
    return this._key.path.canonicalString();
  }
  get parent() {
    return new _e(this.firestore, this.converter, this._key.path.popLast());
  }
  withConverter(e) {
    return new ue(this.firestore, e, this._key);
  }
  toJSON() {
    return {
      type: ue._jsonSchemaVersion,
      referencePath: this._key.toString()
    };
  }
  static fromJSON(e, t, r) {
    if (__PRIVATE_validateJSON(t, ue._jsonSchema))
      return new ue(e, r || null, new S(ResourcePath.fromString(t.referencePath)));
  }
}
ue._jsonSchemaVersion = "firestore/documentReference/1.0", ue._jsonSchema = {
  type: property("string", ue._jsonSchemaVersion),
  referencePath: property("string")
};

class _e extends Query {
  constructor(e, t, r) {
    super(e, t, function __PRIVATE_newQueryForPath(e) {
      return new __PRIVATE_QueryImpl(e);
    }(r)), this._path = r, this.type = "collection";
  }
  get id() {
    return this._query.path.lastSegment();
  }
  get path() {
    return this._query.path.canonicalString();
  }
  get parent() {
    const e = this._path.popLast();
    return e.isEmpty() ? null : new ue(this.firestore, null, new S(e));
  }
  withConverter(e) {
    return new _e(this.firestore, e, this._path);
  }
}
function collection(e, t, ...r) {
  if (e = getModularInstance(e), Y("collection", "path", t), e instanceof n) {
    const n = ResourcePath.fromString(t, ...r);
    return __PRIVATE_validateCollectionPath(n), new _e(e, null, n);
  }
  {
    if (!(e instanceof ue || e instanceof _e))
      throw new k(x.INVALID_ARGUMENT, "Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const n = e._path.child(ResourcePath.fromString(t, ...r));
    return __PRIVATE_validateCollectionPath(n), new _e(e.firestore, null, n);
  }
}
function se(e, t, ...r) {
  if (e = getModularInstance(e), arguments.length === 1 && (t = __PRIVATE_AutoId.newId()), Y("doc", "path", t), e instanceof n) {
    const n = ResourcePath.fromString(t, ...r);
    return __PRIVATE_validateDocumentPath(n), new ue(e, null, new S(n));
  }
  {
    if (!(e instanceof ue || e instanceof _e))
      throw new k(x.INVALID_ARGUMENT, "Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");
    const n = e._path.child(ResourcePath.fromString(t, ...r));
    return __PRIVATE_validateDocumentPath(n), new ue(e.firestore, e instanceof _e ? e.converter : null, new S(n));
  }
}
class Bytes {
  constructor(e, t = 0) {
    if (this.subtype = t, !Number.isInteger(t) || t < 0 || t > 255)
      throw new k(x.INVALID_ARGUMENT, "The subtype for Bytes must be a value in the inclusive [0, 255] range.");
    this._byteString = e;
  }
  static fromBase64String(e, t = 0) {
    try {
      return new Bytes(ByteString.fromBase64String(e), t);
    } catch (e) {
      throw new k(x.INVALID_ARGUMENT, "Failed to construct data from Base64 string: " + e);
    }
  }
  static fromUint8Array(e, t = 0) {
    return new Bytes(ByteString.fromUint8Array(e), t);
  }
  toBase64() {
    return this._byteString.toBase64();
  }
  toUint8Array() {
    return this._byteString.toUint8Array();
  }
  get data() {
    return this.toUint8Array();
  }
  toString() {
    return "Bytes(base64: " + this.toBase64() + ", subtype: " + this.subtype + ")";
  }
  isEqual(e) {
    return this.subtype === e.subtype && this._byteString.isEqual(e._byteString);
  }
  toJSON() {
    const e = {
      type: Bytes._jsonSchemaVersion,
      bytes: this.toBase64()
    };
    return this.subtype !== 0 && (e.subtype = this.subtype), e;
  }
  static fromJSON(e) {
    if (__PRIVATE_validateJSON(e, Bytes._jsonSchema)) {
      const t = e.subtype ?? 0;
      return Bytes.fromBase64String(e.bytes, t);
    }
  }
}
Bytes._jsonSchemaVersion = "firestore/bytes/1.0", Bytes._jsonSchema = {
  type: property("string", Bytes._jsonSchemaVersion),
  bytes: property("string"),
  subtype: {
    ...property("number"),
    optional: true
  }
};

class D {
  constructor(...e) {
    for (let t = 0;t < e.length; ++t)
      if (e[t].length === 0)
        throw new k(x.INVALID_ARGUMENT, "Invalid field name at argument $(i + 1). Field names must not be empty.");
    this._internalPath = new I(e);
  }
  isEqual(e) {
    return this._internalPath.isEqual(e._internalPath);
  }
}
class BsonObjectId {
  constructor(e) {
    this.value = e;
  }
  isEqual(e) {
    return this.value === e.value;
  }
}

class BsonTimestamp {
  constructor(e, t) {
    if (this.seconds = e, this.increment = t, !Number.isInteger(e) || e < 0 || e > 4294967295)
      throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");
    if (!Number.isInteger(t) || t < 0 || t > 4294967295)
      throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).");
  }
  isEqual(e) {
    return this.seconds === e.seconds && this.increment === e.increment;
  }
}

class Decimal128Value {
  constructor(e) {
    this.stringValue = e, this.value = __PRIVATE_Quadruple.fromString(e);
  }
  isEqual(e) {
    return !(!this.value.Pt() || !e.value.Pt()) || this.value.compareTo(e.value) === 0;
  }
  toJSON() {
    return {
      rr: {
        stringValue: this.stringValue
      }
    };
  }
}

class FieldValue {
  constructor(e) {
    this._methodName = e;
  }
}

class GeoPoint {
  constructor(e, t) {
    if (!isFinite(e) || e < -90 || e > 90)
      throw new k(x.INVALID_ARGUMENT, "Latitude must be a number between -90 and 90, but was: " + e);
    if (!isFinite(t) || t < -180 || t > 180)
      throw new k(x.INVALID_ARGUMENT, "Longitude must be a number between -180 and 180, but was: " + t);
    this._lat = e, this._long = t;
  }
  get latitude() {
    return this._lat;
  }
  get longitude() {
    return this._long;
  }
  isEqual(e) {
    return this._lat === e._lat && this._long === e._long;
  }
  _compareTo(e) {
    return __PRIVATE_primitiveComparator(this._lat, e._lat) || __PRIVATE_primitiveComparator(this._long, e._long);
  }
  toJSON() {
    return {
      latitude: this._lat,
      longitude: this._long,
      type: GeoPoint._jsonSchemaVersion
    };
  }
  static fromJSON(e) {
    if (__PRIVATE_validateJSON(e, GeoPoint._jsonSchema))
      return new GeoPoint(e.latitude, e.longitude);
  }
}
GeoPoint._jsonSchemaVersion = "firestore/geoPoint/1.0", GeoPoint._jsonSchema = {
  type: property("string", GeoPoint._jsonSchemaVersion),
  latitude: property("number"),
  longitude: property("number")
};

class Int32Value {
  constructor(e) {
    this.value = e;
  }
  isEqual(e) {
    return this.value === e.value;
  }
}

class MaxKey {
  constructor() {
    this.type = "MaxKey";
  }
  static instance() {
    return MaxKey.MAX_KEY_VALUE_INSTANCE || (MaxKey.MAX_KEY_VALUE_INSTANCE = new MaxKey), MaxKey.MAX_KEY_VALUE_INSTANCE;
  }
}
MaxKey.MAX_KEY_VALUE_INSTANCE = null;

class MinKey {
  constructor() {
    this.type = "MinKey";
  }
  static instance() {
    return MinKey.MIN_KEY_VALUE_INSTANCE || (MinKey.MIN_KEY_VALUE_INSTANCE = new MinKey), MinKey.MIN_KEY_VALUE_INSTANCE;
  }
}
MinKey.MIN_KEY_VALUE_INSTANCE = null;

class RegexValue {
  constructor(e, t) {
    this.pattern = e, this.options = t;
  }
  isEqual(e) {
    return this.pattern === e.pattern && this.options === e.options;
  }
}

class W {
  constructor(e) {
    this._values = (e || []).map((e) => e);
  }
  toArray() {
    return this._values.map((e) => e);
  }
  isEqual(e) {
    return function __PRIVATE_isPrimitiveArrayEqual(e, t) {
      if (e.length !== t.length)
        return false;
      for (let r = 0;r < e.length; ++r)
        if (e[r] !== t[r])
          return false;
      return true;
    }(this._values, e._values);
  }
  toJSON() {
    return {
      type: W._jsonSchemaVersion,
      vectorValues: this._values
    };
  }
  static fromJSON(e) {
    if (__PRIVATE_validateJSON(e, W._jsonSchema)) {
      if (Array.isArray(e.vectorValues) && e.vectorValues.every((e) => typeof e == "number"))
        return new W(e.vectorValues);
      throw new k(x.INVALID_ARGUMENT, "Expected 'vectorValues' field to be a number array");
    }
  }
}
W._jsonSchemaVersion = "firestore/vectorValue/1.0", W._jsonSchema = {
  type: property("string", W._jsonSchemaVersion),
  vectorValues: property("object")
};
var Rt = /^__.*__$/;

class ParsedSetData {
  constructor(e, t, r) {
    this.data = e, this.fieldMask = t, this.fieldTransforms = r;
  }
  toMutation(e, t) {
    return this.fieldMask !== null ? new __PRIVATE_PatchMutation(e, this.data, this.fieldMask, t, this.fieldTransforms) : new __PRIVATE_SetMutation(e, this.data, t, this.fieldTransforms);
  }
}

class ParsedUpdateData {
  constructor(e, t, r) {
    this.data = e, this.fieldMask = t, this.fieldTransforms = r;
  }
  toMutation(e, t) {
    return new __PRIVATE_PatchMutation(e, this.data, this.fieldMask, t, this.fieldTransforms);
  }
}
function __PRIVATE_isWrite(e) {
  switch (e) {
    case 0:
    case 2:
    case 1:
      return true;
    case 3:
    case 4:
      return false;
    default:
      throw z(40011, {
        dataSource: e
      });
  }
}

class ParseContextImpl {
  constructor(e, t, r, n, i, s) {
    this.settings = e, this.databaseId = t, this.serializer = r, this.ignoreUndefinedProperties = n, i === undefined && this.validatePath(), this.fieldTransforms = i || [], this.fieldMask = s || [];
  }
  get path() {
    return this.settings.path;
  }
  get dataSource() {
    return this.settings.dataSource;
  }
  contextWith(e) {
    return new ParseContextImpl({
      ...this.settings,
      ...e
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties, this.fieldTransforms, this.fieldMask);
  }
  childContextForField(e) {
    const t = this.path?.child(e), r = this.contextWith({
      path: t,
      arrayElement: false
    });
    return r.validatePathSegment(e), r;
  }
  childContextForFieldPath(e) {
    const t = this.path?.child(e), r = this.contextWith({
      path: t,
      arrayElement: false
    });
    return r.validatePath(), r;
  }
  childContextForArray(e) {
    return this.contextWith({
      path: undefined,
      arrayElement: true
    });
  }
  createError(e) {
    return createError(e, this.settings.methodName, this.settings.hasConverter || false, this.path, this.settings.targetDoc);
  }
  contains(e) {
    return this.fieldMask.find((t) => e.isPrefixOf(t)) !== undefined || this.fieldTransforms.find((t) => e.isPrefixOf(t.field)) !== undefined;
  }
  validatePath() {
    if (this.path)
      for (let e = 0;e < this.path.length; e++)
        this.validatePathSegment(this.path.get(e));
  }
  validatePathSegment(e) {
    if (e.length === 0)
      throw this.createError("Document fields must not be empty");
    if (__PRIVATE_isWrite(this.dataSource) && Rt.test(e))
      throw this.createError('Document fields cannot begin and end with "__"');
  }
}

class UserDataReader {
  constructor(e, t, r) {
    this.databaseId = e, this.ignoreUndefinedProperties = t, this.serializer = r || __PRIVATE_newSerializer(e);
  }
  createContext(e, t, r, n = false) {
    return new ParseContextImpl({
      dataSource: e,
      methodName: t,
      targetDoc: r,
      path: I.emptyPath(),
      arrayElement: false,
      hasConverter: n
    }, this.databaseId, this.serializer, this.ignoreUndefinedProperties);
  }
}
function p(e) {
  const t = e._freezeSettings(), r = __PRIVATE_newSerializer(e._databaseId);
  return new UserDataReader(e._databaseId, !!t.ignoreUndefinedProperties, r);
}
function y(e, t, r, n, i, s = {}) {
  const o = e.createContext(s.merge || s.mergeFields ? 2 : 0, t, r, i);
  __PRIVATE_validatePlainObject("Data must be an object, but it was:", o, n);
  const a = __PRIVATE_parseObject(n, o);
  let c, l;
  if (s.merge)
    c = new FieldMask(o.fieldMask), l = o.fieldTransforms;
  else if (s.mergeFields) {
    const e = [];
    for (const n of s.mergeFields) {
      const i = _(t, n, r);
      if (!o.contains(i))
        throw new k(x.INVALID_ARGUMENT, `Field '${i}' is specified in your field mask but missing from your input data.`);
      __PRIVATE_fieldMaskContains(e, i) || e.push(i);
    }
    c = new FieldMask(e), l = o.fieldTransforms.filter((e) => c.covers(e.field));
  } else
    c = null, l = o.fieldTransforms;
  return new ParsedSetData(new u(a), c, l);
}

class __PRIVATE_DeleteFieldValueImpl extends FieldValue {
  _toFieldTransform(e) {
    if (e.dataSource !== 2)
      throw e.dataSource === 1 ? e.createError(`${this._methodName}() can only appear at the top level of your update data`) : e.createError(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);
    return e.fieldMask.push(e.path), null;
  }
  isEqual(e) {
    return e instanceof __PRIVATE_DeleteFieldValueImpl;
  }
}
class __PRIVATE_ServerTimestampFieldValueImpl extends FieldValue {
  _toFieldTransform(e) {
    return new FieldTransform(e.path, new __PRIVATE_ServerTimestampTransform);
  }
  isEqual(e) {
    return e instanceof __PRIVATE_ServerTimestampFieldValueImpl;
  }
}
function v(e, t, r, n) {
  const i = e.createContext(1, t, r);
  __PRIVATE_validatePlainObject("Data must be an object, but it was:", i, n);
  const s = [], o = u.empty();
  forEach(n, (e, n) => {
    const a = __PRIVATE_fieldPathFromDotSeparatedString(t, e, r);
    n = getModularInstance(n);
    const u = i.childContextForFieldPath(a);
    if (n instanceof __PRIVATE_DeleteFieldValueImpl)
      s.push(a);
    else {
      const e = T(n, u);
      e != null && (s.push(a), o.set(a, e));
    }
  });
  const a = new FieldMask(s);
  return new ParsedUpdateData(o, a, i.fieldTransforms);
}
function b(e, t, r, n, i, s) {
  const o = e.createContext(1, t, r), a = [_(t, n, r)], c = [i];
  if (s.length % 2 != 0)
    throw new k(x.INVALID_ARGUMENT, `Function ${t}() needs to be called with an even number of arguments that alternate between field names and values.`);
  for (let e = 0;e < s.length; e += 2)
    a.push(_(t, s[e])), c.push(s[e + 1]);
  const l = [], f = u.empty();
  for (let e = a.length - 1;e >= 0; --e)
    if (!__PRIVATE_fieldMaskContains(l, a[e])) {
      const t = a[e];
      let r = c[e];
      r = getModularInstance(r);
      const n = o.childContextForFieldPath(t);
      if (r instanceof __PRIVATE_DeleteFieldValueImpl)
        l.push(t);
      else {
        const e = T(r, n);
        e != null && (l.push(t), f.set(t, e));
      }
    }
  const h = new FieldMask(l);
  return new ParsedUpdateData(f, h, o.fieldTransforms);
}
function __PRIVATE_parseQueryValue(e, t, r, n = false) {
  return T(r, e.createContext(n ? 4 : 3, t));
}
function T(e, t, r) {
  if (__PRIVATE_looksLikeJsonObject(e = getModularInstance(e)))
    return __PRIVATE_validatePlainObject("Unsupported field value:", t, e), __PRIVATE_parseObject(e, t);
  if (e instanceof FieldValue)
    return function __PRIVATE_parseSentinelFieldValue(e, t) {
      if (!__PRIVATE_isWrite(t.dataSource))
        throw t.createError(`${e._methodName}() can only be used with update() and set()`);
      if (!t.path)
        throw t.createError(`${e._methodName}() is not currently supported inside arrays`);
      const r = e._toFieldTransform(t);
      r && t.fieldTransforms.push(r);
    }(e, t), null;
  if (e === undefined && t.ignoreUndefinedProperties)
    return null;
  if (t.path && t.fieldMask.push(t.path), e instanceof Array) {
    if (t.settings.arrayElement && t.dataSource !== 4)
      throw t.createError("Nested arrays are not supported");
    return function __PRIVATE_parseArray(e, t) {
      const r = [];
      let n = 0;
      for (const i of e) {
        let e = T(i, t.childContextForArray(n));
        e == null && (e = {
          nullValue: "NULL_VALUE"
        }), r.push(e), n++;
      }
      return {
        arrayValue: {
          values: r
        }
      };
    }(e, t);
  }
  return function __PRIVATE_parseScalarValue(e, t, r) {
    if ((e = getModularInstance(e)) === null)
      return {
        nullValue: "NULL_VALUE"
      };
    if (typeof e == "number")
      return N(t.serializer, e);
    if (typeof e == "boolean")
      return {
        booleanValue: e
      };
    if (typeof e == "string")
      return {
        stringValue: e
      };
    if (e instanceof Date) {
      const r = Timestamp.fromDate(e);
      return {
        timestampValue: toTimestamp(t.serializer, r)
      };
    }
    if (e instanceof Timestamp) {
      const r = new Timestamp(e.seconds, 1000 * Math.floor(e.nanoseconds / 1000));
      return {
        timestampValue: toTimestamp(t.serializer, r)
      };
    }
    if (__PRIVATE_isTemporalInstant(e)) {
      const r = Timestamp.fromInstant(e), n = new Timestamp(r.seconds, 1000 * Math.floor(r.nanoseconds / 1000));
      return {
        timestampValue: toTimestamp(t.serializer, n)
      };
    }
    if (e instanceof GeoPoint)
      return {
        geoPointValue: {
          latitude: e.latitude,
          longitude: e.longitude
        }
      };
    if (e instanceof Bytes)
      return e.subtype === 0 ? {
        bytesValue: __PRIVATE_toBytes(t.serializer, e._byteString)
      } : function __PRIVATE_parseBytesWithSubtype(e, t) {
        const r = t.toUint8Array(), n = new Uint8Array(r.length + 1);
        n[0] = t.subtype, n.set(r, 1);
        return {
          mapValue: {
            fields: {
              [Xe]: {
                bytesValue: __PRIVATE_toBytes(e, ByteString.fromUint8Array(n))
              }
            }
          }
        };
      }(t.serializer, e);
    if (e instanceof ue) {
      const r = t.databaseId, n = e.firestore._databaseId;
      if (!n.isEqual(r))
        throw t.createError(`Document reference is for database ${n.projectId}/${n.database} but should be for database ${r.projectId}/${r.database}`);
      return {
        referenceValue: __PRIVATE_toResourceName(e.firestore._databaseId || t.databaseId, e._key.path)
      };
    }
    if (e instanceof W)
      return function __PRIVATE_parseVectorValue(e, t) {
        const r = e instanceof W ? e.toArray() : e, n = {
          fields: {
            [Oe]: {
              stringValue: Me
            },
            [qe]: {
              arrayValue: {
                values: r.map((e) => {
                  if (typeof e != "number")
                    throw t.createError("VectorValues must only contain numeric values.");
                  return __PRIVATE_toDouble(t.serializer, e);
                })
              }
            }
          }
        };
        return {
          mapValue: n
        };
      }(e, t);
    if (e instanceof RegexValue)
      return function __PRIVATE_parseRegexValue(e) {
        const t = {
          fields: {
            [ke]: {
              mapValue: {
                fields: {
                  [je]: {
                    stringValue: e.pattern
                  },
                  [Ke]: {
                    stringValue: e.options
                  }
                }
              }
            }
          }
        };
        return {
          mapValue: t
        };
      }(e);
    if (e instanceof BsonObjectId)
      return function __PRIVATE_parseBsonObjectId(e) {
        const t = {
          fields: {
            [ze]: {
              stringValue: e.value
            }
          }
        };
        return {
          mapValue: t
        };
      }(e);
    if (e instanceof Int32Value)
      return function __PRIVATE_parseInt32Value(e) {
        const t = {
          fields: {
            [We]: __PRIVATE_toInteger(e.value)
          }
        };
        return {
          mapValue: t
        };
      }(e);
    if (e instanceof Decimal128Value)
      return function __PRIVATE_parseDecimal128Value(e) {
        const t = {
          fields: {
            [Ge]: {
              stringValue: e.stringValue
            }
          }
        };
        return {
          mapValue: t
        };
      }(e);
    if (e instanceof BsonTimestamp)
      return function __PRIVATE_parseBsonTimestamp(e) {
        const t = {
          fields: {
            [Je]: {
              mapValue: {
                fields: {
                  [He]: __PRIVATE_toInteger(e.seconds),
                  [Ye]: __PRIVATE_toInteger(e.increment)
                }
              }
            }
          }
        };
        return {
          mapValue: t
        };
      }(e);
    if (e instanceof MinKey)
      return function __PRIVATE_parseMinKey() {
        return {
          mapValue: {
            fields: {
              [Ue]: {
                nullValue: "NULL_VALUE"
              }
            }
          }
        };
      }();
    if (e instanceof MaxKey)
      return function __PRIVATE_parseMaxKey() {
        return {
          mapValue: {
            fields: {
              [$e]: {
                nullValue: "NULL_VALUE"
              }
            }
          }
        };
      }();
    if (__PRIVATE_isProtoValueSerializable(e))
      return e._toProto(t.serializer);
    throw t.createError(`Unsupported field value: ${__PRIVATE_valueDescription(e)}`);
  }(e, t);
}
function __PRIVATE_parseObject(e, t) {
  const r = {};
  return !function isEmpty(e) {
    for (const t in e)
      if (Object.prototype.hasOwnProperty.call(e, t))
        return false;
    return true;
  }(e) ? forEach(e, (e, n) => {
    const i = T(n, t.childContextForField(e));
    i != null && (r[e] = i);
  }) : t.path && t.path.length > 0 && t.fieldMask.push(t.path), {
    mapValue: {
      fields: r
    }
  };
}
function __PRIVATE_isTemporalInstant(e) {
  if (typeof e != "object" || e === null)
    return false;
  if (typeof Temporal != "undefined" && typeof Temporal.Instant == "function") {
    if (e instanceof Temporal.Instant)
      return true;
  }
  const t = e;
  return t[Symbol.toStringTag] === "Temporal.Instant" && typeof t.vt == "bigint";
}
function __PRIVATE_looksLikeJsonObject(e) {
  return !(typeof e != "object" || e === null || e instanceof Array || e instanceof Date || e instanceof Timestamp || e instanceof GeoPoint || e instanceof Bytes || e instanceof ue || e instanceof FieldValue || e instanceof W || e instanceof MinKey || e instanceof MaxKey || e instanceof Int32Value || e instanceof Decimal128Value || e instanceof RegexValue || e instanceof BsonObjectId || e instanceof BsonTimestamp || __PRIVATE_isTemporalInstant(e) || __PRIVATE_isProtoValueSerializable(e));
}
function __PRIVATE_validatePlainObject(e, t, r) {
  if (!__PRIVATE_looksLikeJsonObject(r) || !E(r)) {
    const n = __PRIVATE_valueDescription(r);
    throw n === "an object" ? t.createError(e + " a custom object") : t.createError(e + " " + n);
  }
}
function _(e, t, r) {
  if ((t = getModularInstance(t)) instanceof D)
    return t._internalPath;
  if (typeof t == "string")
    return __PRIVATE_fieldPathFromDotSeparatedString(e, t);
  throw createError("Field path arguments must be of type string or ", e, false, undefined, r);
}
var Pt = new RegExp("[~\\*/\\[\\]]");
function __PRIVATE_fieldPathFromDotSeparatedString(e, t, r) {
  if (t.search(Pt) >= 0)
    throw createError(`Invalid field path (${t}). Paths must not contain '~', '*', '/', '[', or ']'`, e, false, undefined, r);
  try {
    return new D(...t.split("."))._internalPath;
  } catch (n) {
    throw createError(`Invalid field path (${t}). Paths must not be empty, begin with '.', end with '.', or contain '..'`, e, false, undefined, r);
  }
}
function createError(e, t, r, n, i) {
  const s = n && !n.isEmpty(), o = i !== undefined;
  let a = `Function ${t}() called with invalid data`;
  r && (a += " (via `toFirestore()`)"), a += ". ";
  let u = "";
  return (s || o) && (u += " (found", s && (u += ` in field ${n}`), o && (u += ` in document ${i}`), u += ")"), new k(x.INVALID_ARGUMENT, a + e + u);
}
function __PRIVATE_fieldMaskContains(e, t) {
  return e.some((e) => e.isEqual(t));
}
class it {
  constructor(e, t, r, n, i) {
    this._firestore = e, this._userDataWriter = t, this._key = r, this._document = n, this._converter = i;
  }
  get id() {
    return this._key.path.lastSegment();
  }
  get ref() {
    return new ue(this._firestore, this._converter, this._key);
  }
  exists() {
    return this._document !== null;
  }
  data() {
    if (this._document) {
      if (this._converter) {
        const e = new QueryDocumentSnapshot(this._firestore, this._userDataWriter, this._key, this._document, null);
        return this._converter.fromFirestore(e);
      }
      return this._userDataWriter.convertValue(this._document.data.value);
    }
  }
  _fieldsProto() {
    return this._document?.data.clone().value.mapValue.fields ?? undefined;
  }
  get(e) {
    if (this._document) {
      const t = this._document.data.field(_("DocumentSnapshot.get", e));
      if (t !== null)
        return this._userDataWriter.convertValue(t);
    }
  }
}

class QueryDocumentSnapshot extends it {
  data() {
    return super.data();
  }
}

class QuerySnapshot {
  constructor(e, t) {
    this._docs = t, this.query = e;
  }
  get docs() {
    return [...this._docs];
  }
  get size() {
    return this.docs.length;
  }
  get empty() {
    return this.docs.length === 0;
  }
  forEach(e, t) {
    this._docs.forEach(e, t);
  }
}
class AppliableConstraint {
}

class QueryConstraint extends AppliableConstraint {
}
function query(e, t, ...r) {
  let n = [];
  t instanceof AppliableConstraint && n.push(t), n = n.concat(r), function __PRIVATE_validateQueryConstraintArray(e) {
    const t = e.filter((e) => e instanceof QueryCompositeFilterConstraint).length, r = e.filter((e) => e instanceof QueryFieldFilterConstraint).length;
    if (t > 1 || t > 0 && r > 0)
      throw new k(x.INVALID_ARGUMENT, "InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.");
  }(n);
  for (const t of n)
    e = t._apply(e);
  return e;
}

class QueryFieldFilterConstraint extends QueryConstraint {
  constructor(e, t, r) {
    super(), this._field = e, this._op = t, this._value = r, this.type = "where";
  }
  static _create(e, t, r) {
    return new QueryFieldFilterConstraint(e, t, r);
  }
  _apply(e) {
    const t = this._parse(e);
    return __PRIVATE_validateNewFieldFilter(e._query, t), new Query(e.firestore, e.converter, __PRIVATE_queryWithAddedFilter(e._query, t));
  }
  _parse(e) {
    const t = p(e.firestore), r = function __PRIVATE_newQueryFilter(e, t, r, n, i, s, o) {
      let a;
      if (function __PRIVATE_validateQueryOperator(e, t) {
        if (typeof e == "number" && isNaN(e) && t !== "==" && t !== "!=" && t !== "array-contains")
          throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on NaN.");
        if (e === null && t !== "==" && t !== "!=" && t !== "array-contains")
          throw new Error("Invalid query. You can only perform '==' and '!=' comparisons on Null.");
      }(o, s), i.isKeyField()) {
        if (s === "array-contains" || s === "array-contains-any")
          throw new k(x.INVALID_ARGUMENT, `Invalid Query. You can't perform '${s}' queries on documentId().`);
        if (s === "in" || s === "not-in") {
          __PRIVATE_validateDisjunctiveFilterElements(o, s);
          const t = [];
          for (const r of o)
            t.push(__PRIVATE_parseDocumentIdValue(n, e, r));
          a = {
            arrayValue: {
              values: t
            }
          };
        } else
          a = __PRIVATE_parseDocumentIdValue(n, e, o);
      } else
        s !== "in" && s !== "not-in" && s !== "array-contains-any" || __PRIVATE_validateDisjunctiveFilterElements(o, s), a = __PRIVATE_parseQueryValue(r, t, o, s === "in" || s === "not-in");
      const u = oe.create(i, s, a);
      return u;
    }(e._query, "where", t, e.firestore._databaseId, this._field, this._op, this._value);
    return r;
  }
}
class QueryCompositeFilterConstraint extends AppliableConstraint {
  constructor(e, t) {
    super(), this.type = e, this._queryConstraints = t;
  }
  static _create(e, t) {
    return new QueryCompositeFilterConstraint(e, t);
  }
  _parse(e) {
    const t = this._queryConstraints.map((t) => t._parse(e)).filter((e) => e.getFilters().length > 0);
    return t.length === 1 ? t[0] : ae.create(t, this._getOperator());
  }
  _apply(e) {
    const t = this._parse(e);
    return t.getFilters().length === 0 ? e : (function __PRIVATE_validateNewFilter(e, t) {
      let r = e;
      const n = t.getFlattenedFilters();
      for (const e of n)
        __PRIVATE_validateNewFieldFilter(r, e), r = __PRIVATE_queryWithAddedFilter(r, e);
    }(e._query, t), new Query(e.firestore, e.converter, __PRIVATE_queryWithAddedFilter(e._query, t)));
  }
  _getQueryConstraints() {
    return this._queryConstraints;
  }
  _getOperator() {
    return this.type === "and" ? "and" : "or";
  }
}
class QueryOrderByConstraint extends QueryConstraint {
  constructor(e, t) {
    super(), this._field = e, this._direction = t, this.type = "orderBy";
  }
  static _create(e, t) {
    return new QueryOrderByConstraint(e, t);
  }
  _apply(e) {
    const t = function __PRIVATE_newQueryOrderBy(e, t, r) {
      if (e.startAt !== null)
        throw new k(x.INVALID_ARGUMENT, "Invalid query. You must not call startAt() or startAfter() before calling orderBy().");
      if (e.endAt !== null)
        throw new k(x.INVALID_ARGUMENT, "Invalid query. You must not call endAt() or endBefore() before calling orderBy().");
      const n = new OrderBy(t, r);
      return n;
    }(e._query, this._field, this._direction);
    return new Query(e.firestore, e.converter, function __PRIVATE_queryWithAddedOrderBy(e, t) {
      const r = e.explicitOrderBy.concat([t]);
      return new __PRIVATE_QueryImpl(e.path, e.collectionGroup, r, e.filters.slice(), e.limit, e.limitType, e.startAt, e.endAt);
    }(e._query, t));
  }
}
function orderBy(e, t = "asc") {
  const r = t, n = _("orderBy", e);
  return QueryOrderByConstraint._create(n, r);
}

class QueryLimitConstraint extends QueryConstraint {
  constructor(e, t, r) {
    super(), this.type = e, this._limit = t, this._limitType = r;
  }
  static _create(e, t, r) {
    return new QueryLimitConstraint(e, t, r);
  }
  _apply(e) {
    return new Query(e.firestore, e.converter, function __PRIVATE_queryWithLimit(e, t, r) {
      return new __PRIVATE_QueryImpl(e.path, e.collectionGroup, e.explicitOrderBy.slice(), e.filters.slice(), t, r, e.startAt, e.endAt);
    }(e._query, this._limit, this._limitType));
  }
}
function limit(e) {
  return __PRIVATE_validatePositiveNumber("limit", e), QueryLimitConstraint._create("limit", e, "F");
}
function __PRIVATE_parseDocumentIdValue(e, t, r) {
  if (typeof (r = getModularInstance(r)) == "string") {
    if (r === "")
      throw new k(x.INVALID_ARGUMENT, "Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");
    if (!ne(t) && r.indexOf("/") !== -1)
      throw new k(x.INVALID_ARGUMENT, `Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${r}' contains a '/' character.`);
    const n = t.path.child(ResourcePath.fromString(r));
    if (!S.isDocumentKey(n))
      throw new k(x.INVALID_ARGUMENT, `Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);
    return __PRIVATE_refValue(e, new S(n));
  }
  if (r instanceof ue)
    return __PRIVATE_refValue(e, r._key);
  throw new k(x.INVALID_ARGUMENT, `Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${__PRIVATE_valueDescription(r)}.`);
}
function __PRIVATE_validateDisjunctiveFilterElements(e, t) {
  if (!Array.isArray(e) || e.length === 0)
    throw new k(x.INVALID_ARGUMENT, `Invalid Query. A non-empty array is required for '${t.toString()}' filters.`);
}
function __PRIVATE_validateNewFieldFilter(e, t) {
  const r = function __PRIVATE_findOpInsideFilters(e, t) {
    for (const r of e)
      for (const e of r.getFlattenedFilters())
        if (t.indexOf(e.op) >= 0)
          return e.op;
    return null;
  }(e.filters, function __PRIVATE_conflictingOps(e) {
    switch (e) {
      case "!=":
        return ["!=", "not-in"];
      case "array-contains-any":
      case "in":
        return ["not-in"];
      case "not-in":
        return ["array-contains-any", "in", "not-in", "!="];
      default:
        return [];
    }
  }(t.op));
  if (r !== null)
    throw r === t.op ? new k(x.INVALID_ARGUMENT, `Invalid query. You cannot use more than one '${t.op.toString()}' filter.`) : new k(x.INVALID_ARGUMENT, `Invalid query. You cannot use '${t.op.toString()}' filters with '${r.toString()}' filters.`);
}
class AbstractUserDataWriter {
  convertValue(e, t = "none") {
    switch (__PRIVATE_typeOrder(e)) {
      case 0:
        return null;
      case 2:
        return e.booleanValue;
      case 3:
        if ("mapValue" in e) {
          if (__PRIVATE_isInt32Value(e))
            return this.convertToInt32Value(e.mapValue);
          if (__PRIVATE_isDecimal128Value(e))
            return this.convertToDecimal128Value(e.mapValue);
        }
        return __PRIVATE_normalizeNumber(e.integerValue || e.doubleValue);
      case 4:
        return this.convertTimestamp(e.timestampValue);
      case 6:
        return this.convertServerTimestamp(e, t);
      case 7:
        return e.stringValue;
      case 8:
        return "bytesValue" in e ? this.convertBytes(__PRIVATE_normalizeByteString(e.bytesValue)) : this.convertToBytesWithSubtype(e.mapValue);
      case 9:
        return this.convertReference(e.referenceValue);
      case 11:
        return this.convertGeoPoint(e.geoPointValue);
      case 13:
        return this.convertArray(e.arrayValue, t);
      case 15:
        return this.convertObject(e.mapValue, t);
      case 14:
        return this.convertVectorValue(e.mapValue);
      case 12:
        return this.convertToRegexValue(e.mapValue);
      case 10:
        return this.convertToBsonObjectId(e.mapValue);
      case 5:
        return this.convertToBsonTimestamp(e.mapValue);
      case 16:
        return MaxKey.instance();
      case 1:
        return MinKey.instance();
      default:
        throw z(62114, {
          value: e
        });
    }
  }
  convertObject(e, t) {
    return this.convertObjectMap(e.fields, t);
  }
  convertObjectMap(e, t = "none") {
    const r = {};
    return forEach(e, (e, n) => {
      r[e] = this.convertValue(n, t);
    }), r;
  }
  convertVectorValue(e) {
    const t = e.fields?.[qe].arrayValue?.values?.map((e) => __PRIVATE_normalizeNumber(e.doubleValue));
    return new W(t);
  }
  convertToBsonObjectId(e) {
    const t = e.fields?.[ze]?.stringValue ?? "";
    return new BsonObjectId(t);
  }
  convertToBytesWithSubtype(e) {
    const t = e.fields?.[Xe], r = t?.bytesValue;
    if (!r)
      throw new Error("Received incorrect bytesValue for Bytes with subtype");
    const n = __PRIVATE_normalizeByteString(r).toUint8Array();
    if (n.length === 0)
      throw new Error("Received empty bytesValue for Bytes with subtype");
    const i = n[0], s = n.slice(1);
    return new Bytes(ByteString.fromUint8Array(s), i);
  }
  convertToBsonTimestamp(e) {
    const t = e.fields?.[Je], r = Number(t?.mapValue?.fields?.[He]?.integerValue), n = Number(t?.mapValue?.fields?.[Ye]?.integerValue);
    return new BsonTimestamp(r, n);
  }
  convertToRegexValue(e) {
    const t = e.fields?.[ke]?.mapValue?.fields?.[je]?.stringValue ?? "", r = e.fields?.[ke]?.mapValue?.fields?.[Ke]?.stringValue ?? "";
    return new RegexValue(t, r);
  }
  convertToInt32Value(e) {
    const t = Number(e.fields?.[We]?.integerValue);
    return new Int32Value(t);
  }
  convertToDecimal128Value(e) {
    const t = e.fields?.[Ge]?.stringValue ?? "";
    return new Decimal128Value(t);
  }
  convertGeoPoint(e) {
    return new GeoPoint(__PRIVATE_normalizeNumber(e.latitude), __PRIVATE_normalizeNumber(e.longitude));
  }
  convertArray(e, t) {
    return (e.values || []).map((e) => this.convertValue(e, t));
  }
  convertServerTimestamp(e, t) {
    switch (t) {
      case "previous":
        const r = __PRIVATE_getPreviousValue(e);
        return r == null ? null : this.convertValue(r, t);
      case "estimate":
        return this.convertTimestamp(__PRIVATE_getLocalWriteTime(e));
      default:
        return null;
    }
  }
  convertTimestamp(e) {
    const t = __PRIVATE_normalizeTimestamp(e);
    return new Timestamp(t.seconds, t.nanos);
  }
  convertDocumentKey(e, t) {
    const r = ResourcePath.fromString(e);
    $(__PRIVATE_isValidResourceName(r), 9688, {
      name: e
    });
    const n = new DatabaseId(r.get(1), r.get(3)), i = new S(r.popFirst(5));
    return n.isEqual(t) || st(`A document reference to ${i} refers to a different database (${n.projectId}/${n.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`), i;
  }
}
function w(e, t, r) {
  let n;
  return n = e ? r && (r.merge || r.mergeFields) ? e.toFirestore(t, r) : e.toFirestore(t) : t, n;
}

class A extends AbstractUserDataWriter {
  constructor(e) {
    super(), this.firestore = e;
  }
  convertBytes(e) {
    return new Bytes(e);
  }
  convertReference(e) {
    const t = this.convertDocumentKey(e, this.firestore._databaseId);
    return new ue(this.firestore, null, t);
  }
}
function getDocs(e) {
  (function __PRIVATE_validateHasExplicitOrderByForLimitToLast(e) {
    if (e.limitType === "L" && e.explicitOrderBy.length === 0)
      throw new k(x.UNIMPLEMENTED, "limitToLast() queries require specifying at least one orderBy() clause");
  })((e = f(e, Query))._query);
  const t = d(e.firestore), r = new A(e.firestore);
  return __PRIVATE_invokeRunQueryRpc(t, e._query).then((t) => {
    const n = t.map((t) => new QueryDocumentSnapshot(e.firestore, r, t.key, t, e.converter));
    return e._query.limitType === "L" && n.reverse(), new QuerySnapshot(e, n);
  });
}
function serverTimestamp() {
  return new __PRIVATE_ServerTimestampFieldValueImpl("serverTimestamp");
}
// node_modules/@firebase/firestore/dist/lite/index.browser.esm.js
var ot = "4.21.0";

class __PRIVATE_Deferred {
  constructor() {
    this.promise = new Promise((t, e) => {
      this.resolve = t, this.reject = e;
    });
  }
}
class __PRIVATE_ExponentialBackoff {
  constructor(t, e, s = 1000, i = 1.5, a = 60000) {
    this.t = t, this.timerId = e, this.i = s, this.o = i, this.h = a, this.u = 0, this.l = null, this._ = Date.now(), this.reset();
  }
  reset() {
    this.u = 0;
  }
  m() {
    this.u = this.h;
  }
  A(t) {
    this.cancel();
    const e = Math.floor(this.u + this.p()), s = Math.max(0, Date.now() - this._), i = Math.max(0, e - s);
    i > 0 && a("ExponentialBackoff", `Backing off for ${i} ms (base delay: ${this.u} ms, delay with jitter: ${e} ms, last attempt: ${s} ms ago)`), this.l = this.t.enqueueAfterDelay(this.timerId, i, () => (this._ = Date.now(), t())), this.u *= this.o, this.u < this.i && (this.u = this.i), this.u > this.h && (this.u = this.h);
  }
  T() {
    this.l !== null && (this.l.skipDelay(), this.l = null);
  }
  cancel() {
    this.l !== null && (this.l.cancel(), this.l = null);
  }
  p() {
    return (Math.random() - 0.5) * this.u;
  }
}
function __PRIVATE_validateReference(t, e) {
  if ((t = getModularInstance(t)).firestore !== e)
    throw new k(x.INVALID_ARGUMENT, "Provided document reference is from a different Firestore instance.");
  return t;
}
var ht = class Transaction {
  constructor(t) {
    this.datastore = t, this.readVersions = new Map, this.mutations = [], this.committed = false, this.lastTransactionError = null, this.writtenDocs = new Set;
  }
  async lookup(t) {
    if (this.ensureCommitNotCalled(), this.mutations.length > 0)
      throw this.lastTransactionError = new k(x.INVALID_ARGUMENT, "Firestore transactions require all reads to be executed before all writes."), this.lastTransactionError;
    const e = await C(this.datastore, t);
    return e.forEach((t) => this.recordVersion(t)), e;
  }
  set(t, e) {
    this.write(e.toMutation(t, this.precondition(t))), this.writtenDocs.add(t.toString());
  }
  update(t, e) {
    try {
      this.write(e.toMutation(t, this.preconditionForUpdate(t)));
    } catch (t) {
      this.lastTransactionError = t;
    }
    this.writtenDocs.add(t.toString());
  }
  delete(t) {
    this.write(new F(t, this.precondition(t))), this.writtenDocs.add(t.toString());
  }
  async commit() {
    if (this.ensureCommitNotCalled(), this.lastTransactionError)
      throw this.lastTransactionError;
    const t = this.readVersions;
    this.mutations.forEach((e) => {
      t.delete(e.key.toString());
    }), t.forEach((t, e) => {
      const s = S.fromPath(e);
      this.mutations.push(new q(s, this.precondition(s)));
    }), await O(this.datastore, this.mutations), this.committed = true;
  }
  recordVersion(t) {
    let e;
    if (t.isFoundDocument())
      e = t.version;
    else {
      if (!t.isNoDocument())
        throw z(50498, {
          R: t.constructor.name
        });
      e = j.min();
    }
    const s = this.readVersions.get(t.key.toString());
    if (s) {
      if (!e.isEqual(s))
        throw new k(x.ABORTED, "Document version changed between two reads.");
    } else
      this.readVersions.set(t.key.toString(), e);
  }
  precondition(t) {
    const e = this.readVersions.get(t.toString());
    return !this.writtenDocs.has(t.toString()) && e ? e.isEqual(j.min()) ? P.exists(false) : P.updateTime(e) : P.none();
  }
  preconditionForUpdate(t) {
    const e = this.readVersions.get(t.toString());
    if (!this.writtenDocs.has(t.toString()) && e) {
      if (e.isEqual(j.min()))
        throw new k(x.INVALID_ARGUMENT, "Can't update a document that doesn't exist.");
      return P.updateTime(e);
    }
    return P.exists(true);
  }
  write(t) {
    this.ensureCommitNotCalled(), this.mutations.push(t);
  }
  ensureCommitNotCalled() {}
};
var ct = {
  maxAttempts: 5
};

class __PRIVATE_TransactionRunner {
  constructor(t, e, s, i, a) {
    this.asyncQueue = t, this.datastore = e, this.options = s, this.updateFunction = i, this.deferred = a, this.I = s.maxAttempts, this.P = new __PRIVATE_ExponentialBackoff(this.asyncQueue, "transaction_retry");
  }
  V() {
    this.I -= 1, this.D();
  }
  D() {
    this.P.A(async () => {
      const t = new ht(this.datastore), e = this.v(t);
      e && e.then((e) => {
        this.asyncQueue.enqueueAndForget(() => t.commit().then(() => {
          this.deferred.resolve(e);
        }).catch((t) => {
          this.F(t);
        }));
      }).catch((t) => {
        this.F(t);
      });
    });
  }
  v(t) {
    try {
      const e = this.updateFunction(t);
      return !tt(e) && e.catch && e.then ? e : (this.deferred.reject(Error("Transaction callback must return a Promise")), null);
    } catch (t) {
      return this.deferred.reject(t), null;
    }
  }
  F(t) {
    this.I > 0 && this.B(t) ? (this.I -= 1, this.asyncQueue.enqueueAndForget(() => (this.D(), Promise.resolve()))) : this.deferred.reject(t);
  }
  B(t) {
    if (t?.name === "FirebaseError") {
      const e = t.code;
      return e === "aborted" || e === "failed-precondition" || e === "already-exists" || !et(e);
    }
    return false;
  }
}
function getDocument() {
  return typeof document != "undefined" ? document : null;
}

class DelayedOperation {
  constructor(t, e, s, i, a) {
    this.asyncQueue = t, this.timerId = e, this.targetTimeMs = s, this.op = i, this.removalCallback = a, this.deferred = new __PRIVATE_Deferred, this.then = this.deferred.promise.then.bind(this.deferred.promise), this.deferred.promise.catch((t) => {});
  }
  get promise() {
    return this.deferred.promise;
  }
  static createAndSchedule(t, e, s, i, a) {
    const n = Date.now() + s, r = new DelayedOperation(t, e, n, i, a);
    return r.start(s), r;
  }
  start(t) {
    this.timerHandle = setTimeout(() => this.handleDelayElapsed(), t);
  }
  skipDelay() {
    return this.handleDelayElapsed();
  }
  cancel(t) {
    this.timerHandle !== null && (this.clearTimeout(), this.deferred.reject(new k(x.CANCELLED, "Operation cancelled" + (t ? ": " + t : ""))));
  }
  handleDelayElapsed() {
    this.asyncQueue.enqueueAndForget(() => this.timerHandle !== null ? (this.clearTimeout(), this.op().then((t) => this.deferred.resolve(t))) : Promise.resolve());
  }
  clearTimeout() {
    this.timerHandle !== null && (this.removalCallback(this), clearTimeout(this.timerHandle), this.timerHandle = null);
  }
}
var ut2 = "AsyncQueue";

class __PRIVATE_AsyncQueueImpl {
  constructor(t = Promise.resolve()) {
    this.k = [], this.O = false, this.C = [], this.S = null, this.q = false, this.M = false, this.N = [], this.P = new __PRIVATE_ExponentialBackoff(this, "async_queue_retry"), this.L = () => {
      const t = getDocument();
      t && a(ut2, "Visibility state changed to " + t.visibilityState), this.P.T();
    }, this.W = t;
    const e = getDocument();
    e && typeof e.addEventListener == "function" && e.addEventListener("visibilitychange", this.L);
  }
  get isShuttingDown() {
    return this.O;
  }
  enqueueAndForget(t) {
    this.enqueue(t);
  }
  enqueueAndForgetEvenWhileRestricted(t) {
    this.U(), this.j(t);
  }
  enterRestrictedMode(t) {
    if (!this.O) {
      this.O = true, this.M = t || false;
      const e = getDocument();
      e && typeof e.removeEventListener == "function" && e.removeEventListener("visibilitychange", this.L);
    }
  }
  enqueue(t) {
    if (this.U(), this.O)
      return new Promise(() => {});
    const e = new __PRIVATE_Deferred;
    return this.j(() => this.O && this.M ? Promise.resolve() : (t().then(e.resolve, e.reject), e.promise)).then(() => e.promise);
  }
  enqueueRetryable(t) {
    this.enqueueAndForget(() => (this.k.push(t), this.$()));
  }
  async $() {
    if (this.k.length !== 0) {
      try {
        await this.k[0](), this.k.shift(), this.P.reset();
      } catch (t) {
        if (!function __PRIVATE_isIndexedDbTransactionError(t) {
          return t.name === "IndexedDbTransactionError";
        }(t))
          throw t;
        a(ut2, "Operation failed with retryable error: " + t);
      }
      this.k.length > 0 && this.P.A(() => this.$());
    }
  }
  j(t) {
    const e = this.W.then(() => (this.q = true, t().catch((t) => {
      this.S = t, this.q = false;
      const e = __PRIVATE_getMessageOrStack(t);
      throw st("INTERNAL UNHANDLED ERROR: ", e), t;
    }).then((t) => (this.q = false, t))));
    return this.W = e, e;
  }
  enqueueAfterDelay(t, e, s) {
    this.U(), this.N.indexOf(t) > -1 && (e = 0);
    const i = DelayedOperation.createAndSchedule(this, t, e, s, (t) => this.G(t));
    return this.C.push(i), i;
  }
  U() {
    this.S && z(47125, {
      K: __PRIVATE_getMessageOrStack(this.S)
    });
  }
  verifyOperationInProgress() {}
  async H() {
    let t;
    do {
      t = this.W, await t;
    } while (t !== this.W);
  }
  J(t) {
    for (const e of this.C)
      if (e.timerId === t)
        return true;
    return false;
  }
  X(t) {
    return this.H().then(() => {
      this.C.sort((t, e) => t.targetTimeMs - e.targetTimeMs);
      for (const e of this.C)
        if (e.skipDelay(), t !== "all" && e.timerId === t)
          break;
      return this.H();
    });
  }
  Y(t) {
    this.N.push(t);
  }
  G(t) {
    const e = this.C.indexOf(t);
    this.C.splice(e, 1);
  }
}
function __PRIVATE_getMessageOrStack(t) {
  let e = t.message || "";
  return t.stack && (e = t.stack.includes(t.message) ? t.stack : t.message + `
` + t.stack), e;
}

class Transaction {
  constructor(t, e) {
    this._firestore = t, this._transaction = e, this._dataReader = p(t);
  }
  get(t) {
    const e = __PRIVATE_validateReference(t, this._firestore), s = new A(this._firestore);
    return this._transaction.lookup([e._key]).then((t) => {
      if (!t || t.length !== 1)
        return z(24041);
      const i = t[0];
      if (i.isFoundDocument())
        return new it(this._firestore, s, i.key, i, e.converter);
      if (i.isNoDocument())
        return new it(this._firestore, s, e._key, null, e.converter);
      throw z(18433, {
        doc: i
      });
    });
  }
  set(t, e, s) {
    const i = __PRIVATE_validateReference(t, this._firestore), a = w(i.converter, e, s), n = y(this._dataReader, "Transaction.set", i._key, a, i.converter !== null, s);
    return this._transaction.set(i._key, n), this;
  }
  update(t, e, s, ...i) {
    const a = __PRIVATE_validateReference(t, this._firestore);
    let n;
    return n = typeof (e = getModularInstance(e)) == "string" || e instanceof D ? b(this._dataReader, "Transaction.update", a._key, e, s, i) : v(this._dataReader, "Transaction.update", a._key, e), this._transaction.update(a._key, n), this;
  }
  delete(t) {
    const e = __PRIVATE_validateReference(t, this._firestore);
    return this._transaction.delete(e._key), this;
  }
}
function runTransaction(t, e, s) {
  t = f(t, n);
  const i = d(t), a = {
    ...ct,
    ...s
  };
  (function __PRIVATE_validateTransactionOptions(t) {
    if (t.maxAttempts < 1)
      throw new k(x.INVALID_ARGUMENT, "Max attempts must be at least 1");
  })(a);
  const r = new __PRIVATE_Deferred;
  return new __PRIVATE_TransactionRunner(function __PRIVATE_newAsyncQueue() {
    return new __PRIVATE_AsyncQueueImpl;
  }(), i, a, (s) => e(new Transaction(t, s)), r).V(), r.promise;
}
(function __PRIVATE_registerFirestore() {
  c(`${SDK_VERSION}_lite`), _registerComponent(new Component("firestore/lite", (t, { instanceIdentifier: e, options: s }) => {
    const i = t.getProvider("app").getImmediate(), a = new n(new r(t.getProvider("auth-internal")), new o(i, t.getProvider("app-check-internal")), h(i, e), i);
    return s && a._setSettings(s), a;
  }, "PUBLIC").setMultipleInstances(true)), registerVersion("firestore-lite", ot, ""), registerVersion("firestore-lite", ot, "esm2020");
})();
// src/scripts/cloud/retry-if-denied.ts
function retryIfDenied(transact) {
  return transact().catch((error) => {
    if (error?.code !== "permission-denied")
      throw error;
    return transact();
  });
}

// src/scripts/cloud/delete-player-data.ts
async function deletePlayerData(db, uid) {
  const profile = se(db, "players", uid);
  await retryIfDenied(() => runTransaction(db, async (transaction) => {
    const data = (await transaction.get(profile)).data();
    if (data?.publicId) {
      transaction.delete(se(db, "leaderboard", data.publicId));
      transaction.delete(se(db, "publicIds", data.publicId));
    }
    if (data)
      transaction.delete(profile);
    transaction.set(se(db, "deletedPlayers", uid), { deletedAt: serverTimestamp() });
  }));
}

// src/scripts/cloud/forget-player.ts
function forgetPlayer() {
  localStorage.setItem(__SYNC_SINCE_KEY__, `${Date.now()}`);
  localStorage.removeItem(__PENDING_BEST_KEY__);
  localStorage.removeItem(__LAST_PLAYER_KEY__);
}

// src/scripts/cloud/delete-player.ts
async function deletePlayer(auth, db, password, timeoutMs) {
  const user = auth.currentUser;
  if (!user || user.isAnonymous)
    throw new Error("No Player to delete.");
  const emailAccount = user.providerData.find((provider) => provider.providerId === "password");
  if (emailAccount) {
    const email = user.email ?? emailAccount.email;
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(email, password));
  } else {
    await reauthenticateWithPopup(user, new GoogleAuthProvider);
  }
  await withTimeout(deletePlayerData(db, user.uid), timeoutMs);
  forgetPlayer();
  await deleteUser(user).catch((error) => {
    console.warn("Data deleted but the account remains.", error);
    throw Object.assign(new Error("Account kept"), { code: "cloud/account-kept" });
  });
}

// src/scripts/cloud/fetch-leaderboard.ts
async function fetchLeaderboard(db) {
  const top = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(10));
  return (await getDocs(top)).docs.map((entry) => ({
    id: entry.id,
    displayName: entry.data().displayName,
    score: entry.data().score
  })).filter(({ displayName, score }) => isScore(score) && Boolean(displayName?.trim()));
}

// src/scripts/cloud/has-verified-email.ts
async function hasVerifiedEmail(user) {
  if ((await user.getIdTokenResult()).claims.email_verified)
    return true;
  await user.reload();
  if (!user.emailVerified)
    return false;
  await user.getIdToken(true);
  return true;
}

// src/scripts/cloud/publish-leaderboard-entry.ts
var validDisplayName = (name) => Boolean(name) && Array.from(name).length <= 32;
async function publishLeaderboardEntry(db, user) {
  const googleName = user.providerData.find(({ providerId }) => providerId === "google.com")?.displayName;
  const source = user.displayName ?? googleName ?? "";
  let displayName = source.trim();
  if (user.isAnonymous && !validDisplayName(displayName))
    return;
  if (!validDisplayName(displayName)) {
    displayName = `Runner-${se(collection(db, "leaderboard")).id.slice(0, 6)}`;
  }
  if (user.displayName !== displayName) {
    await updateProfile(user, { displayName });
  }
  if (!user.isAnonymous && !await hasVerifiedEmail(user))
    return;
  const profile = se(db, "players", user.uid);
  return retryIfDenied(() => runTransaction(db, async (transaction) => {
    const data = (await transaction.get(profile)).data();
    if (!data)
      return;
    const publicId = data.publicId ?? se(collection(db, "leaderboard")).id;
    const entry = se(db, "leaderboard", publicId);
    const publishedEntry = (await transaction.get(entry)).data();
    const published = publishedEntry?.score ?? 0;
    if (!data.publicId) {
      transaction.update(profile, { publicId, updatedAt: serverTimestamp() });
      transaction.set(se(db, "publicIds", publicId), { uid: user.uid });
    }
    if (data.personalBest > 0 && (data.personalBest > published || data.personalBest === published && publishedEntry?.displayName !== displayName)) {
      transaction.set(entry, {
        displayName,
        score: data.personalBest,
        updatedAt: serverTimestamp()
      });
    }
  }));
}

// src/scripts/cloud/request-password-reset.ts
async function requestPasswordReset(auth, email) {
  await sendPasswordResetEmail(auth, email).catch((error) => {
    if (error?.code !== "auth/user-not-found")
      throw error;
  });
}

// src/scripts/cloud/save-personal-best.ts
var signingIn = new WeakMap;
var currentOrGuest = (auth) => {
  let user = signingIn.get(auth);
  if (!user) {
    user = auth.authStateReady().then(async () => auth.currentUser ?? (await signInAnonymously(auth)).user).finally(() => signingIn.delete(auth));
    signingIn.set(auth, user);
  }
  return user;
};
async function savePersonalBest(auth, db, best) {
  await auth.authStateReady();
  if (auth.currentUser?.isAnonymous !== false && localStorage.getItem(__LAST_PLAYER_KEY__)) {
    forgetPlayer();
    pending_best_default.keep(best);
  }
  const user = await currentOrGuest(auth);
  if (!user.isAnonymous)
    localStorage.setItem(__LAST_PLAYER_KEY__, user.uid);
  const profile = se(db, "players", user.uid);
  const wanted = Math.max(best, readLocalBest(), pending_best_default.read());
  const stored = await retryIfDenied(() => runTransaction(db, async (transaction) => {
    const current = (await transaction.get(profile)).data()?.personalBest ?? 0;
    if (wanted <= current)
      return current;
    transaction.set(profile, { personalBest: wanted, updatedAt: serverTimestamp() }, { merge: true });
    return wanted;
  }));
  if (!user.isAnonymous)
    pending_best_default.settle(stored);
  await publishLeaderboardEntry(db, user);
  return stored;
}

// src/scripts/cloud/sign-out-player.ts
async function signOutPlayer(auth) {
  forgetPlayer();
  await signOut(auth);
}

// src/scripts/cloud/upgrade-guest.ts
var TAKEN = ["auth/email-already-in-use", "auth/credential-already-in-use"];
async function upgradeGuest(auth, db, link, credentialForExistingPlayer, localBest, timeoutMs) {
  const user = auth.currentUser;
  if (!user)
    throw new Error("No Guest to upgrade yet.");
  const save = () => withTimeout(savePersonalBest(auth, db, localBest), timeoutMs);
  if (user.isAnonymous) {
    try {
      await link(user);
      await user.getIdToken(true);
    } catch (error) {
      const taken = TAKEN.includes(error.code ?? "");
      const credential = taken ? credentialForExistingPlayer(error) : null;
      if (!credential)
        throw error;
      pending_best_default.keep(await save());
      await signInWithCredential(auth, credential);
    }
  }
  return save();
}

// src/scripts/cloud/connect-cloud.ts
var NEW_PASSWORD_LENGTH = 8;
function connectCloud(config, appName, timeoutMs = 1e4) {
  const app = initializeApp(config, appName);
  const emulated = config.projectId.startsWith("demo-");
  if (config.appCheckSiteKey && !emulated) {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(config.appCheckSiteKey),
      isTokenAutoRefreshEnabled: true
    });
  }
  const auth = getAuth(app);
  const db = getFirestore(app);
  if (emulated) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  return {
    auth,
    db,
    savePersonalBest: (best) => savePersonalBest(auth, db, best),
    fetchLeaderboard: () => fetchLeaderboard(db),
    setDisplayName: async (value) => {
      const user = auth.currentUser;
      const displayName = value.trim();
      if (!user)
        throw new Error("Connect to the cloud before setting a public name.");
      if (!displayName || Array.from(displayName).length > 32) {
        throw new Error("Choose a public name from 1 to 32 characters.");
      }
      await updateProfile(user, { displayName });
      await publishLeaderboardEntry(db, user);
    },
    watchUser: (onUser) => onIdTokenChanged(auth, onUser),
    upgradeWithGoogle: (localBest) => upgradeGuest(auth, db, (guest) => linkWithPopup(guest, new GoogleAuthProvider), (error) => GoogleAuthProvider.credentialFromError(error), localBest, timeoutMs),
    upgradeWithEmail: (email, password, localBest) => {
      const credential = EmailAuthProvider.credential(email, password);
      return upgradeGuest(auth, db, async (guest) => {
        if (password.length < NEW_PASSWORD_LENGTH) {
          throw { code: "auth/email-already-in-use" };
        }
        await linkWithCredential(guest, credential);
        await sendEmailVerification(guest).catch((error) => console.warn("Verification email not sent; it can be resent.", error));
      }, () => credential, localBest, timeoutMs);
    },
    resendVerification: () => sendEmailVerification(auth.currentUser),
    requestPasswordReset: (email) => requestPasswordReset(auth, email),
    signOutPlayer: () => signOutPlayer(auth),
    deletePlayer: (password) => deletePlayer(auth, db, password, timeoutMs)
  };
}
export {
  connectCloud as default
};
