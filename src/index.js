
var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __publicField = (obj, key, value) => {
  __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  return value;
};

// node_modules/unenv/dist/runtime/_internal/utils.mjs
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name(() => {
    throw createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");

// node_modules/unenv/dist/runtime/node/internal/perf_hooks/performance.mjs
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
__name(PerformanceEntry, "PerformanceEntry");
var PerformanceMark = /* @__PURE__ */ __name(class PerformanceMark2 extends PerformanceEntry {
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
}, "PerformanceMark");
var PerformanceMeasure = class extends PerformanceEntry {
  entryType = "measure";
};
__name(PerformanceMeasure, "PerformanceMeasure");
var PerformanceResourceTiming = class extends PerformanceEntry {
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
__name(PerformanceResourceTiming, "PerformanceResourceTiming");
var PerformanceObserverEntryList = class {
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
__name(PerformanceObserverEntryList, "PerformanceObserverEntryList");
var Performance = class {
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
__name(Performance, "Performance");
var PerformanceObserver = class {
  __unenv__ = true;
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
__name(PerformanceObserver, "PerformanceObserver");
__publicField(PerformanceObserver, "supportedEntryTypes", []);
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();

// node_modules/@cloudflare/unenv-preset/dist/runtime/polyfill/performance.mjs
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;

// node_modules/unenv/dist/runtime/node/console.mjs
import { Writable } from "node:stream";

// node_modules/unenv/dist/runtime/mock/noop.mjs
var noop_default = Object.assign(() => {
}, { __unenv__: true });

// node_modules/unenv/dist/runtime/node/console.mjs
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/console.mjs
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-console
globalThis.console = console_default;

// node_modules/unenv/dist/runtime/node/internal/process/hrtime.mjs
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime"), { bigint: /* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint") });

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
import { EventEmitter } from "node:events";

// node_modules/unenv/dist/runtime/node/internal/tty/read-stream.mjs
import { Socket } from "node:net";
var ReadStream = class extends Socket {
  fd;
  constructor(fd) {
    super();
    this.fd = fd;
  }
  isRaw = false;
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
  isTTY = false;
};
__name(ReadStream, "ReadStream");

// node_modules/unenv/dist/runtime/node/internal/tty/write-stream.mjs
import { Socket as Socket2 } from "node:net";
var WriteStream = class extends Socket2 {
  fd;
  constructor(fd) {
    super();
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  columns = 80;
  rows = 24;
  isTTY = false;
};
__name(WriteStream, "WriteStream");

// node_modules/unenv/dist/runtime/node/internal/process/process.mjs
var Process = class extends EventEmitter {
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return "";
  }
  get versions() {
    return {};
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  ref() {
  }
  unref() {
  }
  umask() {
    throw createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw createNotImplementedError("process.kill");
  }
  abort() {
    throw createNotImplementedError("process.abort");
  }
  dlopen() {
    throw createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw createNotImplementedError("process.openStdin");
  }
  assert() {
    throw createNotImplementedError("process.assert");
  }
  binding() {
    throw createNotImplementedError("process.binding");
  }
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: () => 0 });
  mainModule = void 0;
  domain = void 0;
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};
__name(Process, "Process");

// node_modules/@cloudflare/unenv-preset/dist/runtime/node/process.mjs
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var { exit, platform, nextTick } = getBuiltinModule(
  "node:process"
);
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  nextTick
});
var {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  finalization,
  features,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  on,
  off,
  once,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;

// node_modules/wrangler/_virtual_unenv_global_polyfill-@cloudflare-unenv-preset-node-process
globalThis.process = process_default;

// node_modules/hono/dist/http-exception.js
var HTTPException = /* @__PURE__ */ __name(class extends Error {
  res;
  status;
  /**
  * Creates an instance of `HTTPException`.
  * @param status - HTTP status code for the exception. Defaults to 500.
  * @param options - Additional options for the exception.
  */
  constructor(status = 500, options) {
    super(options?.message, { cause: options?.cause });
    this.res = options?.res;
    this.status = status;
  }
  /**
  * Returns the response object associated with the exception.
  * If a response object is not provided, a new response is created with the error message and status code.
  * @returns The response object.
  */
  getResponse() {
    if (this.res)
      return new Response(this.res.body, {
        status: this.status,
        headers: this.res.headers
      });
    return new Response(this.message, { status: this.status });
  }
}, "HTTPException");

// node_modules/hono/dist/request/constants.js
var GET_MATCH_RESULT = Symbol();

// node_modules/hono/dist/utils/buffer.js
var bufferToFormData = /* @__PURE__ */ __name((arrayBuffer, contentType) => {
  return new Response(arrayBuffer, { headers: { "Content-Type": contentType.replace(/^[^;]+/, (mediaType) => mediaType.toLowerCase()) } }).formData();
}, "bufferToFormData");

// node_modules/hono/dist/utils/body.js
var MAX_NESTED_OBJECTS = 1e4;
var isRawRequest = /* @__PURE__ */ __name((request) => "headers" in request, "isRawRequest");
var parseBody = /* @__PURE__ */ __name(async (request, options = /* @__PURE__ */ Object.create(null)) => {
  const { all = false, dot = false } = options;
  const mediaType = (isRawRequest(request) ? request.headers : request.raw.headers).get("Content-Type")?.split(";")[0].trim().toLowerCase();
  if (mediaType === "multipart/form-data" || mediaType === "application/x-www-form-urlencoded")
    return parseFormData(request, {
      all,
      dot
    });
  return {};
}, "parseBody");
async function parseFormData(request, options) {
  if (!isRawRequest(request) && request.bodyCache.formData)
    return convertFormDataToBodyData(await request.bodyCache.formData, options);
  const headers = isRawRequest(request) ? request.headers : request.raw.headers;
  const arrayBuffer = await request.arrayBuffer();
  const formDataPromise = bufferToFormData(arrayBuffer, headers.get("Content-Type") || "");
  if (!isRawRequest(request))
    request.bodyCache.formData = formDataPromise;
  const formData = await formDataPromise;
  if (formData)
    return convertFormDataToBodyData(formData, options);
  return {};
}
__name(parseFormData, "parseFormData");
function convertFormDataToBodyData(formData, options) {
  const form = /* @__PURE__ */ Object.create(null);
  const nestingState = { count: 0 };
  formData.forEach((value, key) => {
    if (!(options.all || key.endsWith("[]")))
      form[key] = value;
    else
      handleParsingAllValues(form, key, value);
  });
  if (options.dot)
    Object.entries(form).forEach(([key, value]) => {
      if (key.includes(".")) {
        handleParsingNestedValues(form, key, value, nestingState);
        delete form[key];
      }
    });
  return form;
}
__name(convertFormDataToBodyData, "convertFormDataToBodyData");
var handleParsingAllValues = /* @__PURE__ */ __name((form, key, value) => {
  if (form[key] !== void 0) {
    if (Array.isArray(form[key]))
      form[key].push(value);
    else
      form[key] = [form[key], value];
  } else if (!key.endsWith("[]"))
    form[key] = value;
  else
    form[key] = [value];
}, "handleParsingAllValues");
var handleParsingNestedValues = /* @__PURE__ */ __name((form, key, value, state) => {
  if (/(?:^|\.)__proto__\./.test(key))
    return;
  let nestedForm = form;
  const keys = key.split(".", 34);
  if (keys.length > 33)
    throwNestingLimitExceeded();
  keys.forEach((key2, index) => {
    if (index === keys.length - 1)
      nestedForm[key2] = value;
    else {
      if (!nestedForm[key2] || typeof nestedForm[key2] !== "object" || Array.isArray(nestedForm[key2]) || nestedForm[key2] instanceof File) {
        if (state.count++ >= MAX_NESTED_OBJECTS)
          throwNestingLimitExceeded();
        nestedForm[key2] = /* @__PURE__ */ Object.create(null);
      }
      nestedForm = nestedForm[key2];
    }
  });
}, "handleParsingNestedValues");
var throwNestingLimitExceeded = /* @__PURE__ */ __name(() => {
  throw new Error("Nesting limit exceeded");
}, "throwNestingLimitExceeded");

// node_modules/hono/dist/utils/url.js
var splitPath = /* @__PURE__ */ __name((path) => {
  const paths = path.split("/");
  if (paths[0] === "")
    paths.shift();
  return paths;
}, "splitPath");
var splitRoutingPath = /* @__PURE__ */ __name((routePath2) => {
  const { groups, path } = extractGroupsFromPath(routePath2);
  const paths = splitPath(path);
  return replaceGroupMarks(paths, groups);
}, "splitRoutingPath");
var extractGroupsFromPath = /* @__PURE__ */ __name((path) => {
  const groups = [];
  path = path.replace(/\{[^}]+\}/g, (match2, index) => {
    const mark = `@${index}`;
    groups.push([mark, match2]);
    return mark;
  });
  return {
    groups,
    path
  };
}, "extractGroupsFromPath");
var replaceGroupMarks = /* @__PURE__ */ __name((paths, groups) => {
  for (let i = groups.length - 1; i >= 0; i--) {
    const [mark] = groups[i];
    for (let j = paths.length - 1; j >= 0; j--)
      if (paths[j].includes(mark)) {
        paths[j] = paths[j].replace(mark, groups[i][1]);
        break;
      }
  }
  return paths;
}, "replaceGroupMarks");
var patternCache = {};
var getPattern = /* @__PURE__ */ __name((label, next) => {
  if (label === "*")
    return "*";
  const match2 = label.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
  if (match2) {
    const cacheKey = `${label}#${next}`;
    if (!patternCache[cacheKey]) {
      if (match2[2])
        patternCache[cacheKey] = next && next[0] !== ":" && next[0] !== "*" ? [
          cacheKey,
          match2[1],
          new RegExp(`^${match2[2]}(?=/${next})`)
        ] : [
          label,
          match2[1],
          new RegExp(`^${match2[2]}$`)
        ];
      else
        patternCache[cacheKey] = [
          label,
          match2[1],
          true
        ];
    }
    return patternCache[cacheKey];
  }
  return null;
}, "getPattern");
var tryDecode = /* @__PURE__ */ __name((str, decoder) => {
  try {
    return decoder(str);
  } catch {
    return str.replace(/(?:%[0-9A-Fa-f]{2})+/g, (match2) => {
      try {
        return decoder(match2);
      } catch {
        return match2;
      }
    });
  }
}, "tryDecode");
var decodeURIWithPreservedPercent = /* @__PURE__ */ __name((value) => decodeURI(value.includes("%25") ? value.replace(/%25/g, "%2525") : value), "decodeURIWithPreservedPercent");
var getPath = /* @__PURE__ */ __name((request) => {
  const url = request.url;
  const start = url.indexOf("/", url.indexOf(":") + 4);
  let i = start;
  for (; i < url.length; i++) {
    const charCode = url.charCodeAt(i);
    if (charCode === 37) {
      const queryIndex = url.indexOf("?", i);
      const hashIndex = url.indexOf("#", i);
      const end = queryIndex === -1 ? hashIndex === -1 ? void 0 : hashIndex : hashIndex === -1 ? queryIndex : Math.min(queryIndex, hashIndex);
      const path = url.slice(start, end);
      const decoded = tryDecode(path, decodeURIWithPreservedPercent);
      if (/%(?![0-9A-Fa-f]{2})/.test(path)) {
        const rewritten = new URL("http://localhost");
        rewritten.pathname = decoded.replace(/[\\\t\n\r]/g, encodeURIComponent);
        if (tryDecode(rewritten.pathname, decodeURIWithPreservedPercent) !== decoded)
          return tryDecode(path.replace(/%(?![0-9A-Fa-f]{2})/g, "%25"), decodeURIWithPreservedPercent);
      }
      return decoded;
    } else if (charCode === 63 || charCode === 35)
      break;
  }
  return url.slice(start, i);
}, "getPath");
var getPathNoStrict = /* @__PURE__ */ __name((request) => {
  const result = getPath(request);
  return result.length > 1 && result.at(-1) === "/" ? result.slice(0, -1) : result;
}, "getPathNoStrict");
var mergePath = /* @__PURE__ */ __name((base, sub, ...rest) => {
  if (rest.length)
    sub = mergePath(sub, ...rest);
  return `${base?.[0] === "/" ? "" : "/"}${base}${sub === "/" ? "" : `${base?.at(-1) === "/" ? "" : "/"}${sub?.[0] === "/" ? sub.slice(1) : sub}`}`;
}, "mergePath");
var checkOptionalParameter = /* @__PURE__ */ __name((path) => {
  if (path.charCodeAt(path.length - 1) !== 63 || !path.includes(":"))
    return null;
  const segments = path.split("/");
  const results = [];
  let basePath = "";
  segments.forEach((segment) => {
    if (segment !== "" && !/\:/.test(segment))
      basePath += "/" + segment;
    else if (/\:/.test(segment)) {
      if (segment.charCodeAt(segment.length - 1) === 63) {
        if (results.length === 0 && basePath === "")
          results.push("/");
        else
          results.push(basePath);
        const optionalSegment = segment.slice(0, -1);
        basePath += "/" + optionalSegment;
        results.push(basePath);
      } else
        basePath += "/" + segment;
    }
  });
  return results.filter((v, i, a) => a.indexOf(v) === i);
}, "checkOptionalParameter");
var tryDecodeURIComponent = /* @__PURE__ */ __name((str) => str.indexOf("%") !== -1 ? tryDecode(str, decodeURIComponent_) : str, "tryDecodeURIComponent");
var _decodeURI = /* @__PURE__ */ __name((value) => {
  if (value.indexOf("+") !== -1)
    value = value.replace(/\+/g, " ");
  return tryDecodeURIComponent(value);
}, "_decodeURI");
var _getQueryParam = /* @__PURE__ */ __name((url, key, multiple) => {
  const hashIndex = url.indexOf("#", 8);
  if (hashIndex !== -1)
    url = url.slice(0, hashIndex);
  let encoded;
  if (!multiple && key && !/[%+&=]/.test(key)) {
    const queryIndex = url.indexOf("?", 8);
    let keyIndex2 = queryIndex;
    if (keyIndex2 === -1)
      return;
    if (!url.startsWith(key, keyIndex2 + 1))
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    while (keyIndex2 !== -1) {
      const trailingKeyCode = url.charCodeAt(keyIndex2 + key.length + 1);
      if (trailingKeyCode === 61 || trailingKeyCode === 38 || isNaN(trailingKeyCode)) {
        if (keyIndex2 > queryIndex && /(?:^|&)[^=&]*[%+]/.test(url.slice(queryIndex + 1, keyIndex2)))
          break;
        if (trailingKeyCode === 61) {
          const valueIndex = keyIndex2 + key.length + 2;
          const endIndex = url.indexOf("&", valueIndex);
          return _decodeURI(url.slice(valueIndex, endIndex === -1 ? void 0 : endIndex));
        }
        return "";
      }
      keyIndex2 = url.indexOf(`&${key}`, keyIndex2 + 1);
    }
    encoded = /[%+]/.test(url);
    if (!encoded)
      return;
  }
  const results = /* @__PURE__ */ Object.create(null);
  encoded ??= /[%+]/.test(url);
  let keyIndex = url.indexOf("?", 8);
  while (keyIndex !== -1) {
    const nextKeyIndex = url.indexOf("&", keyIndex + 1);
    let valueIndex = url.indexOf("=", keyIndex);
    if (valueIndex > nextKeyIndex && nextKeyIndex !== -1)
      valueIndex = -1;
    let name = url.slice(keyIndex + 1, valueIndex === -1 ? nextKeyIndex === -1 ? void 0 : nextKeyIndex : valueIndex);
    if (encoded)
      name = _decodeURI(name);
    keyIndex = nextKeyIndex;
    if (name === "")
      continue;
    let value;
    if (valueIndex === -1)
      value = "";
    else {
      value = url.slice(valueIndex + 1, nextKeyIndex === -1 ? void 0 : nextKeyIndex);
      if (encoded)
        value = _decodeURI(value);
    }
    if (multiple) {
      if (!(results[name] && Array.isArray(results[name])))
        results[name] = [];
      results[name].push(value);
    } else
      results[name] ??= value;
  }
  return key ? results[key] : results;
}, "_getQueryParam");
var getQueryParam = _getQueryParam;
var getQueryParams = /* @__PURE__ */ __name((url, key) => {
  return _getQueryParam(url, key, true);
}, "getQueryParams");
var decodeURIComponent_ = decodeURIComponent;

// node_modules/hono/dist/request.js
var HonoRequest = /* @__PURE__ */ __name(class {
  /**
  * `.raw` can get the raw Request object.
  *
  * @see {@link https://hono.dev/docs/api/request#raw}
  *
  * @example
  * ```ts
  * // For Cloudflare Workers
  * app.post('/', async (c) => {
  *   const metadata = c.req.raw.cf?.hostMetadata?
  *   ...
  * })
  * ```
  */
  raw;
  #validatedData;
  #matchResult;
  routeIndex = 0;
  /**
  * `.path` can get the pathname of the request.
  *
  * @see {@link https://hono.dev/docs/api/request#path}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const pathname = c.req.path // `/about/me`
  * })
  * ```
  */
  path;
  bodyCache = {};
  constructor(request, path = "/", matchResult = [[]]) {
    this.raw = request;
    this.path = path;
    this.#matchResult = matchResult;
  }
  param(key) {
    return key ? this.#getDecodedParam(key) : this.#getAllDecodedParams();
  }
  #getDecodedParam(key) {
    const paramKey = this.#matchResult[0][this.routeIndex]?.[1][key];
    const param = this.#getParamValue(paramKey);
    return param && tryDecodeURIComponent(param);
  }
  #getAllDecodedParams() {
    const decoded = {};
    const keys = Object.keys(this.#matchResult[0][this.routeIndex]?.[1] ?? {});
    for (const key of keys) {
      const value = this.#getParamValue(this.#matchResult[0][this.routeIndex][1][key]);
      if (value !== void 0)
        decoded[key] = tryDecodeURIComponent(value);
    }
    return decoded;
  }
  #getParamValue(paramKey) {
    return this.#matchResult[1] ? this.#matchResult[1][paramKey] : paramKey;
  }
  query(key) {
    return getQueryParam(this.url, key);
  }
  queries(key) {
    return getQueryParams(this.url, key);
  }
  header(name) {
    if (name)
      return this.raw.headers.get(name) ?? void 0;
    const headerData = /* @__PURE__ */ Object.create(null);
    this.raw.headers.forEach((value, key) => {
      headerData[key] = value;
    });
    return headerData;
  }
  async parseBody(options) {
    return parseBody(this, options);
  }
  #cachedBody = (key) => {
    const { bodyCache, raw: raw2 } = this;
    const cachedBody = bodyCache[key];
    if (cachedBody)
      return cachedBody;
    for (const anyCachedKey in bodyCache)
      return bodyCache[anyCachedKey].then((body) => {
        if (anyCachedKey === "json")
          body = JSON.stringify(body);
        const contentType = anyCachedKey === "formData" ? void 0 : raw2.headers.get("content-type");
        return new Response(body, { headers: contentType ? { "Content-Type": contentType } : void 0 })[key]();
      });
    return bodyCache[key] = raw2[key]();
  };
  /**
  * `.json()` can parse Request body of type `application/json`
  *
  * @see {@link https://hono.dev/docs/api/request#json}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.json()
  * })
  * ```
  */
  json() {
    return this.#cachedBody("text").then((text) => JSON.parse(text));
  }
  /**
  * `.text()` can parse Request body of type `text/plain`
  *
  * @see {@link https://hono.dev/docs/api/request#text}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.text()
  * })
  * ```
  */
  text() {
    return this.#cachedBody("text");
  }
  /**
  * `.arrayBuffer()` parse Request body as an `ArrayBuffer`
  *
  * @see {@link https://hono.dev/docs/api/request#arraybuffer}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.arrayBuffer()
  * })
  * ```
  */
  arrayBuffer() {
    return this.#cachedBody("arrayBuffer");
  }
  /**
  * `.bytes()` parses the request body as a `Uint8Array`.
  *
  * @see {@link https://hono.dev/docs/api/request#bytes}
  *
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.bytes()
  * })
  * ```
  */
  bytes() {
    return this.#cachedBody("arrayBuffer").then((buffer) => new Uint8Array(buffer));
  }
  /**
  * Parses the request body as a `Blob`.
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.blob();
  * });
  * ```
  * @see https://hono.dev/docs/api/request#blob
  */
  blob() {
    return this.#cachedBody("blob");
  }
  /**
  * Parses the request body as `FormData`.
  * @example
  * ```ts
  * app.post('/entry', async (c) => {
  *   const body = await c.req.formData();
  * });
  * ```
  * @see https://hono.dev/docs/api/request#formdata
  */
  formData() {
    return this.#cachedBody("formData");
  }
  /**
  * Adds validated data to the request.
  *
  * @param target - The target of the validation.
  * @param data - The validated data to add.
  */
  addValidatedData(target, data) {
    (this.#validatedData ??= {})[target] = data;
  }
  valid(target) {
    return this.#validatedData?.[target];
  }
  /**
  * `.url` can get the request url strings.
  *
  * @see {@link https://hono.dev/docs/api/request#url}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const url = c.req.url // `http://localhost:8787/about/me`
  *   ...
  * })
  * ```
  */
  get url() {
    return this.raw.url;
  }
  /**
  * `.method` can get the method name of the request.
  *
  * @see {@link https://hono.dev/docs/api/request#method}
  *
  * @example
  * ```ts
  * app.get('/about/me', (c) => {
  *   const method = c.req.method // `GET`
  * })
  * ```
  */
  get method() {
    return this.raw.method;
  }
  get [GET_MATCH_RESULT]() {
    return this.#matchResult;
  }
  /**
  * `.matchedRoutes` can return a matched route in the handler
  *
  * @deprecated
  *
  * Use matchedRoutes helper defined in "hono/route" instead.
  *
  * @see {@link https://hono.dev/docs/api/request#matchedroutes}
  *
  * @example
  * ```ts
  * app.use('*', async function logger(c, next) {
  *   await next()
  *   c.req.matchedRoutes.forEach(({ handler, method, path }, i) => {
  *     const name = handler.name || (handler.length < 2 ? '[handler]' : '[middleware]')
  *     console.log(
  *       method,
  *       ' ',
  *       path,
  *       ' '.repeat(Math.max(10 - path.length, 0)),
  *       name,
  *       i === c.req.routeIndex ? '<- respond from here' : ''
  *     )
  *   })
  * })
  * ```
  */
  get matchedRoutes() {
    return this.#matchResult[0].map(([[, route]]) => route);
  }
  /**
  * `.routePath` can retrieve the path registered within the handler
  *
  * @deprecated
  *
  * Use routePath helper defined in "hono/route" instead.
  *
  * @see {@link https://hono.dev/docs/api/request#routepath}
  *
  * @example
  * ```ts
  * app.get('/posts/:id', (c) => {
  *   return c.json({ path: c.req.routePath })
  * })
  * ```
  */
  get routePath() {
    return this.#matchResult[0].map(([[, route]]) => route)[this.routeIndex].path;
  }
}, "HonoRequest");

// node_modules/hono/dist/utils/html.js
var HtmlEscapedCallbackPhase = {
  Stringify: 1,
  BeforeStream: 2,
  Stream: 3
};
var raw = /* @__PURE__ */ __name((value, callbacks) => {
  const escapedString = new String(value);
  escapedString.isEscaped = true;
  escapedString.callbacks = callbacks;
  return escapedString;
}, "raw");
var resolveCallback = /* @__PURE__ */ __name(async (str, phase, preserveCallbacks, context2, buffer) => {
  if (typeof str === "object" && !(str instanceof String)) {
    if (!(str instanceof Promise))
      str = str.toString();
    if (str instanceof Promise)
      str = await str;
  }
  const callbacks = str.callbacks;
  if (!callbacks?.length)
    return Promise.resolve(str);
  if (buffer)
    buffer[0] += str;
  else
    buffer = [str];
  const resStr = Promise.all(callbacks.map((c) => c({
    phase,
    buffer,
    context: context2
  }))).then((res) => Promise.all(res.filter(Boolean).map((str2) => resolveCallback(str2, phase, false, context2, buffer))).then(() => buffer[0]));
  if (preserveCallbacks)
    return raw(await resStr, callbacks);
  else
    return resStr;
}, "resolveCallback");

// node_modules/hono/dist/context.js
var TEXT_PLAIN = "text/plain; charset=UTF-8";
var setDefaultContentType = /* @__PURE__ */ __name((contentType, headers) => {
  return {
    "Content-Type": contentType,
    ...headers
  };
}, "setDefaultContentType");
var createResponseInstance = /* @__PURE__ */ __name((body, init) => new Response(body, init), "createResponseInstance");
var Context = /* @__PURE__ */ __name(class {
  #rawRequest;
  #req;
  /**
  * `.env` can get bindings (environment variables, secrets, KV namespaces, D1 database, R2 bucket etc.) in Cloudflare Workers.
  *
  * @see {@link https://hono.dev/docs/api/context#env}
  *
  * @example
  * ```ts
  * // Environment object for Cloudflare Workers
  * app.get('*', async c => {
  *   const counter = c.env.COUNTER
  * })
  * ```
  */
  env = {};
  #var;
  finalized = false;
  /**
  * `.error` can get the error object from the middleware if the Handler throws an error.
  *
  * @see {@link https://hono.dev/docs/api/context#error}
  *
  * @example
  * ```ts
  * app.use('*', async (c, next) => {
  *   await next()
  *   if (c.error) {
  *     // do something...
  *   }
  * })
  * ```
  */
  error;
  #status;
  #executionCtx;
  #res;
  #layout;
  #renderer;
  #notFoundHandler;
  #preparedHeaders;
  #matchResult;
  #path;
  /**
  * Creates an instance of the Context class.
  *
  * @param req - The Request object.
  * @param options - Optional configuration options for the context.
  */
  constructor(req, options) {
    this.#rawRequest = req;
    if (options) {
      this.#executionCtx = options.executionCtx;
      this.env = options.env;
      this.#notFoundHandler = options.notFoundHandler;
      this.#path = options.path;
      this.#matchResult = options.matchResult;
    }
  }
  /**
  * `.req` is the instance of {@link HonoRequest}.
  */
  get req() {
    this.#req ??= new HonoRequest(this.#rawRequest, this.#path, this.#matchResult);
    return this.#req;
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#event}
  * The FetchEvent associated with the current request.
  *
  * @throws Will throw an error if the context does not have a FetchEvent.
  */
  get event() {
    if (this.#executionCtx && "respondWith" in this.#executionCtx)
      return this.#executionCtx;
    else
      throw Error("This context has no FetchEvent");
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#executionctx}
  * The ExecutionContext associated with the current request.
  *
  * @throws Will throw an error if the context does not have an ExecutionContext.
  */
  get executionCtx() {
    if (this.#executionCtx)
      return this.#executionCtx;
    else
      throw Error("This context has no ExecutionContext");
  }
  /**
  * @see {@link https://hono.dev/docs/api/context#res}
  * The Response object for the current request.
  */
  get res() {
    return this.#res ||= createResponseInstance(null, { headers: this.#preparedHeaders ??= new Headers() });
  }
  /**
  * Sets the Response object for the current request.
  *
  * @param _res - The Response object to set.
  */
  set res(_res) {
    if (this.#res && _res) {
      _res = createResponseInstance(_res.body, _res);
      for (const [k, v] of this.#res.headers.entries()) {
        if (k === "content-type")
          continue;
        if (k === "set-cookie") {
          const cookies = this.#res.headers.getSetCookie();
          _res.headers.delete("set-cookie");
          for (const cookie of cookies)
            _res.headers.append("set-cookie", cookie);
        } else
          _res.headers.set(k, v);
      }
    }
    this.#res = _res;
    this.finalized = true;
  }
  /**
  * `.render()` can create a response within a layout.
  *
  * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
  *
  * @example
  * ```ts
  * app.get('/', (c) => {
  *   return c.render('Hello!')
  * })
  * ```
  */
  render = (...args) => {
    this.#renderer ??= (content) => this.html(content);
    return this.#renderer(...args);
  };
  /**
  * Sets the layout for the response.
  *
  * @param layout - The layout to set.
  * @returns The layout function.
  */
  setLayout = (layout) => this.#layout = layout;
  /**
  * Gets the current layout for the response.
  *
  * @returns The current layout function.
  */
  getLayout = () => this.#layout;
  /**
  * `.setRenderer()` can set the layout in the custom middleware.
  *
  * @see {@link https://hono.dev/docs/api/context#render-setrenderer}
  *
  * @example
  * ```tsx
  * app.use('*', async (c, next) => {
  *   c.setRenderer((content) => {
  *     return c.html(
  *       <html>
  *         <body>
  *           <p>{content}</p>
  *         </body>
  *       </html>
  *     )
  *   })
  *   await next()
  * })
  * ```
  */
  setRenderer = (renderer) => {
    this.#renderer = renderer;
  };
  /**
  * `.header()` can set headers.
  *
  * @see {@link https://hono.dev/docs/api/context#header}
  *
  * @example
  * ```ts
  * app.get('/welcome', (c) => {
  *   // Set headers
  *   c.header('X-Message', 'Hello!')
  *   c.header('Content-Type', 'text/plain')
  *
  *   // Append multiple headers using the append option (e.g. Vary)
  *   c.header('Vary', 'Accept-Encoding', { append: true })
  *   c.header('Vary', 'User-Agent', { append: true })
  *
  *   return c.body('Thank you for coming')
  * })
  * ```
  */
  header = (name, value, options) => {
    if (this.finalized && !this.#res.bodyUsed)
      this.#res = createResponseInstance(this.#res.body, this.#res);
    const headers = this.#res ? this.#res.headers : this.#preparedHeaders ??= new Headers();
    if (value === void 0)
      headers.delete(name);
    else if (options?.append)
      headers.append(name, value);
    else
      headers.set(name, value);
  };
  status = (status) => {
    this.#status = status;
  };
  /**
  * `.set()` can set the value specified by the key.
  *
  * @see {@link https://hono.dev/docs/api/context#set-get}
  *
  * @example
  * ```ts
  * app.use('*', async (c, next) => {
  *   c.set('message', 'Hono is hot!!')
  *   await next()
  * })
  * ```
  */
  set = (key, value) => {
    this.#var ??= /* @__PURE__ */ new Map();
    this.#var.set(key, value);
  };
  /**
  * `.get()` can use the value specified by the key.
  *
  * @see {@link https://hono.dev/docs/api/context#set-get}
  *
  * @example
  * ```ts
  * app.get('/', (c) => {
  *   const message = c.get('message')
  *   return c.text(`The message is "${message}"`)
  * })
  * ```
  */
  get = (key) => {
    return this.#var ? this.#var.get(key) : void 0;
  };
  /**
  * `.var` can access the value of a variable.
  *
  * @see {@link https://hono.dev/docs/api/context#var}
  *
  * @example
  * ```ts
  * const result = c.var.client.oneMethod()
  * ```
  */
  get var() {
    if (!this.#var)
      return {};
    return Object.fromEntries(this.#var);
  }
  #newResponse(data, arg, headers) {
    let responseHeaders = this.#res ? new Headers(this.#res.headers) : this.#preparedHeaders;
    if (typeof arg === "object" && arg.headers) {
      responseHeaders ??= new Headers();
      for (const [key, value] of new Headers(arg.headers))
        if (key === "set-cookie")
          responseHeaders.append(key, value);
        else
          responseHeaders.set(key, value);
    }
    if (headers) {
      if (!responseHeaders) {
        let count3 = 0;
        for (const k in headers)
          if (++count3 > 1 || typeof headers[k] !== "string") {
            responseHeaders = new Headers();
            break;
          }
      }
      if (responseHeaders)
        for (const k in headers) {
          const v = headers[k];
          if (typeof v === "string")
            responseHeaders.set(k, v);
          else {
            responseHeaders.delete(k);
            for (const v2 of v)
              responseHeaders.append(k, v2);
          }
        }
    }
    const status = typeof arg === "number" ? arg : arg?.status ?? this.#status;
    return createResponseInstance(data, {
      status,
      headers: responseHeaders ?? headers
    });
  }
  newResponse = (...args) => this.#newResponse(...args);
  /**
  * `.body()` can return the HTTP response.
  * You can set headers with `.header()` and set HTTP status code with `.status`.
  * This can also be set in `.text()`, `.json()` and so on.
  *
  * @see {@link https://hono.dev/docs/api/context#body}
  *
  * @example
  * ```ts
  * app.get('/welcome', (c) => {
  *   // Set headers
  *   c.header('X-Message', 'Hello!')
  *   c.header('Content-Type', 'text/plain')
  *   // Set HTTP status code
  *   c.status(201)
  *
  *   // Return the response body
  *   return c.body('Thank you for coming')
  * })
  * ```
  */
  body = (data, arg, headers) => this.#newResponse(data, arg, headers);
  /**
  * `.text()` can render text as `Content-Type:text/plain`.
  *
  * @see {@link https://hono.dev/docs/api/context#text}
  *
  * @example
  * ```ts
  * app.get('/say', (c) => {
  *   return c.text('Hello!')
  * })
  * ```
  */
  text = (text, arg, headers) => {
    return !this.#preparedHeaders && !this.#status && !arg && !headers && !this.finalized ? new Response(text) : this.#newResponse(text, arg, setDefaultContentType(TEXT_PLAIN, headers));
  };
  /**
  * `.json()` can render JSON as `Content-Type:application/json`.
  *
  * @see {@link https://hono.dev/docs/api/context#json}
  *
  * @example
  * ```ts
  * app.get('/api', (c) => {
  *   return c.json({ message: 'Hello!' })
  * })
  * ```
  */
  json = (object, arg, headers) => {
    return this.#newResponse(JSON.stringify(object), arg, setDefaultContentType("application/json", headers));
  };
  html = (html, arg, headers) => {
    const res = /* @__PURE__ */ __name((html2) => this.#newResponse(html2, arg, setDefaultContentType("text/html; charset=UTF-8", headers)), "res");
    return typeof html === "object" ? resolveCallback(html, HtmlEscapedCallbackPhase.Stringify, false, {}).then(res) : res(html);
  };
  /**
  * `.redirect()` can Redirect, default status code is 302.
  *
  * @see {@link https://hono.dev/docs/api/context#redirect}
  *
  * @example
  * ```ts
  * app.get('/redirect', (c) => {
  *   return c.redirect('/')
  * })
  * app.get('/redirect-permanently', (c) => {
  *   return c.redirect('/', 301)
  * })
  * ```
  */
  redirect = (location, status) => {
    const locationString = String(location);
    this.header("Location", !/[^\x00-\xFF]/.test(locationString) ? locationString : encodeURI(locationString));
    return this.newResponse(null, status ?? 302);
  };
  /**
  * `.notFound()` can return the Not Found Response.
  *
  * @see {@link https://hono.dev/docs/api/context#notfound}
  *
  * @example
  * ```ts
  * app.get('/notfound', (c) => {
  *   return c.notFound()
  * })
  * ```
  */
  notFound = () => {
    this.#notFoundHandler ??= () => createResponseInstance();
    return this.#notFoundHandler(this);
  };
}, "Context");

// node_modules/hono/dist/compose.js
var compose = /* @__PURE__ */ __name((middleware, onError, onNotFound) => {
  return (context2, next) => {
    let index = -1;
    return dispatch(0);
    async function dispatch(i) {
      if (i <= index)
        throw new Error("next() called multiple times");
      index = i;
      let res;
      let isError = false;
      let handler;
      if (middleware[i]) {
        handler = middleware[i][0][0];
        context2.req.routeIndex = i;
      } else
        handler = i === middleware.length && next || void 0;
      if (handler)
        try {
          res = await handler(context2, () => dispatch(i + 1));
        } catch (err) {
          if (err instanceof Error && onError) {
            context2.error = err;
            res = await onError(err, context2);
            isError = true;
          } else
            throw err;
        }
      else if (context2.finalized === false && onNotFound)
        res = await onNotFound(context2);
      if (res && (context2.finalized === false || isError))
        context2.res = res;
      return context2;
    }
    __name(dispatch, "dispatch");
  };
}, "compose");

// node_modules/hono/dist/helper/route/index.js
var matchedRoutes = /* @__PURE__ */ __name((c) => c.req[GET_MATCH_RESULT][0].map(([[, route]]) => route), "matchedRoutes");
var routePath = /* @__PURE__ */ __name((c, index) => matchedRoutes(c).at(index ?? c.req.routeIndex)?.path ?? "", "routePath");

// node_modules/hono/dist/router.js
var METHODS = [
  "get",
  "post",
  "put",
  "delete",
  "options",
  "patch",
  "query"
];
var MESSAGE_MATCHER_IS_ALREADY_BUILT = "Can not add a route since the matcher is already built.";
var UnsupportedPathError = /* @__PURE__ */ __name(class extends Error {
}, "UnsupportedPathError");

// node_modules/hono/dist/utils/constants.js
var COMPOSED_HANDLER = "__COMPOSED_HANDLER";

// node_modules/hono/dist/utils/mount.js
var countTrailingSlashes = /* @__PURE__ */ __name((path) => {
  let index = path.length;
  while (index > 0 && path.charCodeAt(index - 1) === 47)
    index--;
  return path.length - index;
}, "countTrailingSlashes");
var getPathPrefixLength = /* @__PURE__ */ __name((c, pathPrefix, routePath2) => {
  if (!/[:*]/.test(pathPrefix))
    return pathPrefix.length;
  const path = c.req.path;
  const matchResult = c.req[GET_MATCH_RESULT];
  const paramNames = /* @__PURE__ */ new Set();
  let length = 0;
  for (const part of splitRoutingPath(pathPrefix)) {
    if (part[0] === ":" && part.endsWith("}?"))
      throw new Error(`mount(): Optional regular expression parameters are not supported in "${routePath2}".`);
    const pattern = getPattern(part);
    if (pattern && pattern !== "*") {
      const name = pattern[1];
      if (paramNames.has(name))
        throw new Error(`mount(): Duplicate path parameter "${name}" in "${routePath2}".`);
      paramNames.add(name);
    }
    if (pattern && pattern !== "*" && pattern[2] !== true) {
      const value = matchResult.length === 2 ? matchResult[1][matchResult[0][c.req.routeIndex][1][pattern[1]]] : matchResult[0][c.req.routeIndex][1][pattern[1]];
      length += value.length + 1;
    } else if (pattern || part.endsWith("*")) {
      const end = path.indexOf("/", length + 1);
      length = end === -1 ? path.length : end;
    } else
      length += part.length + 1;
  }
  return length;
}, "getPathPrefixLength");
var createMountedRequest = /* @__PURE__ */ __name((c, pathPrefix, routePath2) => {
  if (/[^/]\*$/.test(routePath2))
    throw new Error(`mount(): Wildcard must follow "/" in "${routePath2}".`);
  const prefixLength = getPathPrefixLength(c, pathPrefix, routePath2);
  const path = c.req.path.slice(prefixLength) || "/";
  if (prefixLength > c.req.path.length || path[0] !== "/" || /\/(?:\.|%2e){1,2}(?:\/|$)/i.test(path))
    throw new HTTPException(400, { message: "Invalid mounted path" });
  const rawUrl = c.req.raw.url;
  if (/^[^/?#]*\/\/[^/?#\\]*[?#\\]/.test(rawUrl))
    throw new HTTPException(400, { message: "Invalid mounted path" });
  const rawPathEnd = rawUrl.search(/[?#]/);
  const rawTrailingSlashes = countTrailingSlashes(rawPathEnd === -1 ? rawUrl : rawUrl.slice(0, rawPathEnd));
  if (rawTrailingSlashes > 1 && countTrailingSlashes(c.req.path) === rawTrailingSlashes - 1)
    throw new HTTPException(400, { message: "Invalid mounted path" });
  const url = new URL(rawUrl);
  url.pathname = path.replace(/[\\\t\n\r]/g, encodeURIComponent);
  if (path.includes("%")) {
  }
  return new Request(url, c.req.raw);
}, "createMountedRequest");

// node_modules/hono/dist/hono-base.js
var notFoundHandler = /* @__PURE__ */ __name((c) => {
  return c.text("404 Not Found", 404);
}, "notFoundHandler");
var errorHandler = /* @__PURE__ */ __name((err, c) => {
  if ("getResponse" in err) {
    const res = err.getResponse();
    return c.newResponse(res.body, res);
  }
  console.error(err);
  return c.text("Internal Server Error", 500);
}, "errorHandler");
var Hono = /* @__PURE__ */ __name(class Hono2 {
  get;
  post;
  put;
  delete;
  options;
  patch;
  query;
  all;
  on;
  use;
  router;
  getPath;
  _basePath = "/";
  #path = "/";
  routes = [];
  constructor(options = {}) {
    [...METHODS, "all"].forEach((method) => {
      this[method] = (args1, ...args) => {
        const methodName = method.toUpperCase();
        if (typeof args1 === "string")
          this.#path = args1;
        else
          this.#addRoute(methodName, this.#path, args1);
        args.forEach((handler) => {
          this.#addRoute(methodName, this.#path, handler);
        });
        return this;
      };
    });
    this.on = (method, path, ...handlers) => {
      for (const p of [path].flat()) {
        this.#path = p;
        for (const m of [method].flat()) {
          const methodName = m.toUpperCase();
          for (const handler of handlers)
            this.#addRoute(methodName, this.#path, handler);
        }
      }
      return this;
    };
    this.use = (arg1, ...handlers) => {
      if (typeof arg1 === "string")
        this.#path = arg1;
      else {
        this.#path = "*";
        handlers.unshift(arg1);
      }
      handlers.forEach((handler) => {
        this.#addRoute("ALL", this.#path, handler);
      });
      return this;
    };
    const { strict, ...optionsWithoutStrict } = options;
    Object.assign(this, optionsWithoutStrict);
    this.getPath = strict ?? true ? options.getPath ?? getPath : getPathNoStrict;
  }
  #clone() {
    const clone = new Hono2({
      router: this.router,
      getPath: this.getPath
    });
    clone.errorHandler = this.errorHandler;
    clone.#notFoundHandler = this.#notFoundHandler;
    clone.routes = this.routes;
    return clone;
  }
  #notFoundHandler = notFoundHandler;
  errorHandler = errorHandler;
  /**
  * `.route()` allows grouping other Hono instance in routes.
  *
  * @see {@link https://hono.dev/docs/api/routing#grouping}
  *
  * @param {string} path - base Path
  * @param {Hono} app - other Hono instance
  * @returns {Hono} routed Hono instance
  *
  * @example
  * ```ts
  * const app = new Hono()
  * const app2 = new Hono()
  *
  * app2.get("/user", (c) => c.text("user"))
  * app.route("/api", app2) // GET /api/user
  * ```
  */
  route(path, app2) {
    const subApp = this.basePath(path);
    app2.routes.map((r) => {
      let handler;
      if (app2.errorHandler === errorHandler)
        handler = r.handler;
      else {
        handler = /* @__PURE__ */ __name(async (c, next) => (await compose([], app2.errorHandler)(c, () => r.handler(c, next))).res, "handler");
        handler[COMPOSED_HANDLER] = r.handler;
      }
      subApp.#addRoute(r.method, r.path, handler, r.basePath);
    });
    return this;
  }
  /**
  * `.basePath()` allows base paths to be specified.
  *
  * @see {@link https://hono.dev/docs/api/routing#base-path}
  *
  * @param {string} path - base Path
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * const api = new Hono().basePath('/api')
  * ```
  */
  basePath(path) {
    const subApp = this.#clone();
    subApp._basePath = mergePath(this._basePath, path);
    return subApp;
  }
  /**
  * `.onError()` handles an error and returns a customized Response.
  *
  * @see {@link https://hono.dev/docs/api/hono#error-handling}
  *
  * @param {ErrorHandler} handler - request Handler for error
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * app.onError((err, c) => {
  *   console.error(`${err}`)
  *   return c.text('Custom Error Message', 500)
  * })
  * ```
  */
  onError = (handler) => {
    this.errorHandler = handler;
    return this;
  };
  /**
  * `.notFound()` allows you to customize a Not Found Response.
  *
  * @see {@link https://hono.dev/docs/api/hono#not-found}
  *
  * @param {NotFoundHandler} handler - request handler for not-found
  * @returns {Hono} changed Hono instance
  *
  * @example
  * ```ts
  * app.notFound((c) => {
  *   return c.text('Custom 404 Message', 404)
  * })
  * ```
  */
  notFound = (handler) => {
    this.#notFoundHandler = handler;
    return this;
  };
  /**
  * `.mount()` allows you to mount applications built with other frameworks into your Hono application.
  *
  * @deprecated Use `mount()` from `hono/mount` instead. `.mount()` will be removed in v5.
  *
  * @see {@link https://hono.dev/docs/api/hono#mount}
  *
  * @param {string} path - base Path
  * @param {Function} applicationHandler - other Request Handler
  * @param {MountOptions} [options] - options of `.mount()`
  * @returns {Hono} mounted Hono instance
  * @throws {Error} If automatic request rewriting encounters duplicate path parameter names or an optional regular expression parameter.
  * @throws {HTTPException} With status 400 if automatic request rewriting cannot safely preserve the routed path.
  *
  * @example
  * ```ts
  * import { Router as IttyRouter } from 'itty-router'
  * import { Hono } from 'hono'
  * // Create itty-router application
  * const ittyRouter = IttyRouter()
  * // GET /itty-router/hello
  * ittyRouter.get('/hello', () => new Response('Hello from itty-router'))
  *
  * const app = new Hono()
  * app.mount('/itty-router', ittyRouter.handle)
  * ```
  *
  * @example
  * ```ts
  * const app = new Hono()
  * // Send the request to another application without modification.
  * app.mount('/app', anotherApp, {
  *   replaceRequest: (req) => req,
  * })
  * ```
  */
  mount(path, applicationHandler, options) {
    let replaceRequest;
    let optionHandler;
    if (options) {
      if (typeof options === "function")
        optionHandler = options;
      else {
        optionHandler = options.optionHandler;
        if (options.replaceRequest === false)
          replaceRequest = /* @__PURE__ */ __name((request) => request, "replaceRequest");
        else
          replaceRequest = options.replaceRequest;
      }
    }
    const getOptions = optionHandler ? (c) => {
      const options2 = optionHandler(c);
      return Array.isArray(options2) ? options2 : [options2];
    } : (c) => {
      let executionContext = void 0;
      try {
        executionContext = c.executionCtx;
      } catch {
      }
      return [c.env, executionContext];
    };
    const defaultReplaceRequest = /* @__PURE__ */ __name((c) => {
      const mountedRoutePath = routePath(c);
      return createMountedRequest(c, mountedRoutePath.replace(/\/?\*$/, ""), mountedRoutePath);
    }, "defaultReplaceRequest");
    const handler = /* @__PURE__ */ __name(async (c, next) => {
      const res = await applicationHandler(replaceRequest ? replaceRequest(c.req.raw) : defaultReplaceRequest(c), ...getOptions(c));
      if (res)
        return res;
      await next();
    }, "handler");
    this.#addRoute("ALL", mergePath(path, "*"), handler);
    return this;
  }
  #addRoute(method, path, handler, baseRoutePath) {
    path = mergePath(this._basePath, path);
    const r = {
      basePath: baseRoutePath !== void 0 ? mergePath(this._basePath, baseRoutePath) : this._basePath,
      path,
      method,
      handler
    };
    this.router.add(method, path, [handler, r]);
    this.routes.push(r);
  }
  #handleError(err, c) {
    if (err instanceof Error)
      return this.errorHandler(err, c);
    throw err;
  }
  #dispatch(request, executionCtx, env2, method) {
    if (method === "HEAD")
      return (async () => new Response(null, await this.#dispatch(request, executionCtx, env2, "GET")))();
    const path = this.getPath(request, { env: env2 });
    const matchResult = this.router.match(method, path);
    const c = new Context(request, {
      path,
      matchResult,
      env: env2,
      executionCtx,
      notFoundHandler: this.#notFoundHandler
    });
    if (matchResult[0].length === 1) {
      let res;
      try {
        res = matchResult[0][0][0][0](c, async () => {
          c.res = await this.#notFoundHandler(c);
        });
      } catch (err) {
        return this.#handleError(err, c);
      }
      return res instanceof Promise ? res.then((resolved) => resolved || (c.finalized ? c.res : this.#notFoundHandler(c))).catch((err) => this.#handleError(err, c)) : res ?? this.#notFoundHandler(c);
    }
    const composed = compose(matchResult[0], this.errorHandler, this.#notFoundHandler);
    return (async () => {
      try {
        const context2 = await composed(c);
        if (!context2.finalized)
          throw new Error("Context is not finalized. Did you forget to return a Response object or `await next()`?");
        return context2.res;
      } catch (err) {
        return this.#handleError(err, c);
      }
    })();
  }
  /**
  * `.fetch()` will be entry point of your app.
  *
  * @see {@link https://hono.dev/docs/api/hono#fetch}
  *
  * @param {Request} request - request Object of request
  * @param {Env} env - env Object
  * @param {ExecutionContext} executionCtx - context of execution
  * @returns {Response | Promise<Response>} response of request
  *
  */
  fetch = (request, ...rest) => {
    return this.#dispatch(request, rest[1], rest[0], request.method);
  };
  /**
  * `.request()` is a useful method for testing.
  * You can pass a URL or pathname to send a GET request.
  * app will return a Response object.
  * ```ts
  * test('GET /hello is ok', async () => {
  *   const res = await app.request('/hello')
  *   expect(res.status).toBe(200)
  * })
  * ```
  * @see https://hono.dev/docs/api/hono#request
  */
  request = (input, requestInit, Env, executionCtx) => {
    if (input instanceof Request)
      return this.fetch(requestInit ? new Request(input, requestInit) : input, Env, executionCtx);
    input = input.toString();
    return this.fetch(new Request(/^https?:\/\//.test(input) ? input : `http://localhost${mergePath("/", input)}`, requestInit), Env, executionCtx);
  };
  /**
  * `.fire()` automatically adds a global fetch event listener.
  * This can be useful for environments that adhere to the Service Worker API, such as non-ES module Cloudflare Workers.
  * @deprecated
  * Use `fire` from `hono/service-worker` instead.
  * ```ts
  * import { Hono } from 'hono'
  * import { fire } from 'hono/service-worker'
  *
  * const app = new Hono()
  * // ...
  * fire(app)
  * ```
  * @see https://hono.dev/docs/api/hono#fire
  * @see https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API
  * @see https://developers.cloudflare.com/workers/reference/migrate-to-module-workers/
  */
  fire = () => {
    addEventListener("fetch", (event) => {
      event.respondWith(this.#dispatch(event.request, event, void 0, event.request.method));
    });
  };
}, "Hono");

// node_modules/hono/dist/router/utils.js
var createNullObject = /* @__PURE__ */ __name(() => /* @__PURE__ */ Object.create(null), "createNullObject");

// node_modules/hono/dist/router/reg-exp-router/matcher.js
var emptyParam = [];
function match(method, path) {
  const matchers = this.buildAllMatchers();
  const match2 = /* @__PURE__ */ __name((method2, path2) => {
    const matcher = matchers[method2] || matchers["ALL"];
    const staticMatch = matcher[2][path2];
    if (staticMatch)
      return staticMatch;
    const match3 = path2.match(matcher[0]);
    if (!match3)
      return [[], emptyParam];
    const index = match3.indexOf("", 1);
    return [matcher[1][index], match3];
  }, "match");
  this.match = match2;
  return match2(method, path);
}
__name(match, "match");

// node_modules/hono/dist/router/reg-exp-router/node.js
var LABEL_REG_EXP_STR = "[^/]+";
var ONLY_WILDCARD_REG_EXP_STR = "[^]*";
var TAIL_WILDCARD_REG_EXP_STR = "(?:|/[^]*)";
var PATH_ERROR = Symbol();
var regExpMetaChars = /* @__PURE__ */ new Set(".\\+*[^]$()");
function compareKey(a, b) {
  if (a.length === 1)
    return b.length === 1 ? a < b ? -1 : 1 : -1;
  if (b.length === 1)
    return 1;
  if (a === "[^]*" || a === "(?:|/[^]*)")
    return b === "[^]*" ? -1 : 1;
  else if (b === "[^]*" || b === "(?:|/[^]*)")
    return -1;
  if (a === "[^/]+")
    return 1;
  else if (b === "[^/]+")
    return -1;
  return a.length === b.length ? a < b ? -1 : 1 : b.length - a.length;
}
__name(compareKey, "compareKey");
var Node = /* @__PURE__ */ __name(class Node2 {
  #index;
  #varIndex;
  #children = createNullObject();
  insert(tokens, index, paramMap, context2, keys) {
    let node = this;
    for (let i = 0, len = tokens.length; i < len; i++) {
      const token = tokens[i];
      const pattern = token.length === 1 ? token === "*" ? i === len - 1 ? [
        "",
        "",
        ONLY_WILDCARD_REG_EXP_STR
      ] : [
        "",
        "",
        LABEL_REG_EXP_STR
      ] : null : token === "/*" ? [
        "",
        "",
        TAIL_WILDCARD_REG_EXP_STR
      ] : token.match(/^\:([^\{\}]+)(?:\{(.+)\})?$/);
      let nextNode;
      if (pattern) {
        const name = pattern[1];
        let regexpStr = pattern[2] || "[^/]+";
        if (name && pattern[2]) {
          if (new RegExp(regexpStr).test(""))
            throw PATH_ERROR;
          regexpStr = regexpStr.replace(/^\((?!\?:)(?=[^)]+\)$)/, "(?:");
          if (/\((?!\?:)/.test(regexpStr))
            throw PATH_ERROR;
          if (regexpStr.length === 1 && regExpMetaChars.has(regexpStr))
            throw PATH_ERROR;
        }
        keys.push(regexpStr);
        nextNode = node.#children[regexpStr];
        if (!nextNode) {
          if (regexpStr !== "[^]*" && regexpStr !== "(?:|/[^]*)") {
            for (const k in node.#children)
              if ((regexpStr.length > 1 || k.length > 1) && k !== "[^]*" && k !== "(?:|/[^]*)")
                throw PATH_ERROR;
          }
          nextNode = node.#children[regexpStr] = new Node2();
        }
        if (name !== "") {
          nextNode.#varIndex ??= context2.varIndex++;
          paramMap.push([name, nextNode.#varIndex]);
        }
      } else {
        keys.push(token);
        nextNode = node.#children[token];
        if (!nextNode) {
          for (const k in node.#children)
            if (k.length > 1 && k !== "[^]*" && k !== "(?:|/[^]*)")
              throw PATH_ERROR;
          nextNode = node.#children[token] = new Node2();
        }
      }
      node = nextNode;
    }
    if (node.#index !== void 0)
      throw PATH_ERROR;
    node.#index = index;
  }
  buildRegExpStr() {
    const strList = Object.keys(this.#children).sort(compareKey).map((k) => {
      const c = this.#children[k];
      const childStr = c.buildRegExpStr();
      return childStr === "" ? "" : (typeof c.#varIndex === "number" ? `(${k})@${c.#varIndex}` : regExpMetaChars.has(k) ? `\\${k}` : k) + childStr;
    }).filter(Boolean);
    if (typeof this.#index === "number" && this.#index !== -1)
      strList.unshift(`#${this.#index}`);
    if (strList.length === 0)
      return "";
    if (strList.length === 1)
      return strList[0];
    return "(?:" + strList.join("|") + ")";
  }
}, "Node");

// node_modules/hono/dist/router/reg-exp-router/trie.js
var Trie = /* @__PURE__ */ __name(class {
  #context = { varIndex: 0 };
  #root = new Node();
  #index = 0;
  paths = createNullObject();
  insert(path, isStatic) {
    const keys = [];
    if (isStatic) {
      this.#root.insert(path.split(""), -1, [], this.#context, keys);
      this.paths[path] = [
        -1,
        [],
        keys
      ];
      return;
    }
    const paramAssoc = [];
    const groups = [];
    let markedPath = path;
    for (let i = 0; ; ) {
      let replaced = false;
      markedPath = markedPath.replace(/\{(?:\{[\d,]+\}|[^}])+\}/g, (m) => {
        const mark = `@\\${i}`;
        groups[i] = [mark, m];
        i++;
        replaced = true;
        return mark;
      });
      if (!replaced)
        break;
    }
    const tokens = markedPath.match(/(?::[^\/]+)|(?:\/\*$)|./gs) || [];
    for (let i = groups.length - 1; i >= 0; i--) {
      const [mark] = groups[i];
      for (let j = tokens.length - 1; j >= 0; j--)
        if (tokens[j].indexOf(mark) !== -1) {
          tokens[j] = tokens[j].replace(mark, groups[i][1]);
          break;
        }
    }
    this.#root.insert(tokens, this.#index, paramAssoc, this.#context, keys);
    this.paths[path] = [
      this.#index++,
      paramAssoc,
      keys
    ];
  }
  buildRegExp() {
    let regexp = this.#root.buildRegExpStr();
    if (regexp === "")
      return [
        /^$/,
        [],
        []
      ];
    let captureIndex = 0;
    const indexReplacementMap = [];
    const paramReplacementMap = [];
    regexp = regexp.replace(/#(\d+)|@(\d+)|\.\*\$/g, (_, handlerIndex, paramIndex) => {
      if (handlerIndex !== void 0) {
        indexReplacementMap[++captureIndex] = Number(handlerIndex);
        return "$()";
      }
      if (paramIndex !== void 0) {
        paramReplacementMap[Number(paramIndex)] = ++captureIndex;
        return "";
      }
      return "";
    });
    return [
      new RegExp(`^${regexp}`),
      indexReplacementMap,
      paramReplacementMap
    ];
  }
}, "Trie");

// node_modules/hono/dist/router/reg-exp-router/router.js
function endsWithWildcard(keys) {
  const tail = keys[keys.length - 1];
  return tail === "[^]*" || tail === "(?:|/[^]*)";
}
__name(endsWithWildcard, "endsWithWildcard");
function covers(wildcard, target) {
  const last = wildcard.length - 1;
  for (let i = 0; i < last; i++)
    if (wildcard[i] !== target[i])
      return false;
  return wildcard[last] === "[^]*" || target.length === last || target[last] === "/";
}
__name(covers, "covers");
var RegExpRouter = /* @__PURE__ */ __name(class {
  name = "RegExpRouter";
  #handlers;
  #tries;
  constructor() {
    this.#handlers = { ["ALL"]: [] };
    this.#tries = { ["ALL"]: new Trie() };
  }
  #insertPath(method, path) {
    try {
      this.#tries[method].insert(path, !/\*|\/:/.test(path));
    } catch (e) {
      throw e === PATH_ERROR ? new UnsupportedPathError(path) : e;
    }
  }
  add(method, path, handler) {
    const handlers = this.#handlers;
    if (!handlers)
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    const tries = this.#tries;
    if (!handlers[method]) {
      tries[method] = new Trie();
      handlers[method] = [...handlers["ALL"]];
      for (const p in tries["ALL"].paths)
        this.#insertPath(method, p);
    }
    if (path === "/*")
      path = "*";
    const methods = method === "ALL" ? Object.keys(handlers) : [method];
    const paths = checkOptionalParameter(path) || [path];
    for (const path2 of paths)
      for (const m of methods) {
        if (!tries[m].paths[path2])
          this.#insertPath(m, path2);
        handlers[m].push([handler, path2]);
      }
  }
  match = match;
  buildAllMatchers() {
    const matchers = createNullObject();
    for (const method of Object.keys(this.#handlers))
      matchers[method] = this.#buildMatcher(method);
    this.#handlers = this.#tries = void 0;
    return matchers;
  }
  #buildMatcher(method) {
    const handlers = this.#handlers[method];
    const trie = this.#tries[method];
    const staticMap = createNullObject();
    const handlerData = [];
    const [regexp, indexReplacementMap, paramReplacementMap] = trie.buildRegExp();
    const own = createNullObject();
    const entries = handlers.map(([h, p], i) => {
      (own[p] ??= []).push(i);
      return [h, trie.paths[p][1].reduceRight((map, [key, varIndex]) => {
        map[key] = paramReplacementMap[varIndex];
        return map;
      }, createNullObject())];
    });
    const wildcards = Object.keys(own).filter((p) => endsWithWildcard(trie.paths[p][2]));
    for (const path in trie.paths) {
      const [index, , keys] = trie.paths[path];
      const indexes = [...own[path]];
      for (const p of wildcards)
        if (p !== path && covers(trie.paths[p][2], keys))
          indexes.push(...own[p]);
      const data = indexes.sort((a, b) => a - b).map((i) => entries[i]);
      if (index === -1) {
        const last = Math.max(-1, ...data.flatMap(([, map]) => Object.values(map)));
        staticMap[path] = [data, last === -1 ? emptyParam : path.match(regexp).slice(0, last + 1)];
      } else
        handlerData[index] = data;
    }
    return [
      regexp,
      indexReplacementMap.map((i) => handlerData[i]),
      staticMap
    ];
  }
}, "RegExpRouter");

// node_modules/hono/dist/router/smart-router/router.js
var SmartRouter = /* @__PURE__ */ __name(class {
  name = "SmartRouter";
  #routers = [];
  #routes = [];
  constructor(init) {
    this.#routers = init.routers;
  }
  add(method, path, handler) {
    if (!this.#routes)
      throw new Error(MESSAGE_MATCHER_IS_ALREADY_BUILT);
    this.#routes.push([
      method,
      path,
      handler
    ]);
  }
  match(method, path) {
    if (!this.#routes)
      throw new Error("Fatal error");
    const routers = this.#routers;
    const routes = this.#routes;
    const len = routers.length;
    let i = 0;
    let res;
    for (; i < len; i++) {
      const router = routers[i];
      try {
        for (let i2 = 0, len2 = routes.length; i2 < len2; i2++)
          router.add(...routes[i2]);
        res = router.match(method, path);
      } catch (e) {
        if (e instanceof UnsupportedPathError)
          continue;
        throw e;
      }
      this.match = router.match.bind(router);
      this.#routers = [router];
      this.#routes = void 0;
      break;
    }
    if (i === len)
      throw new Error("Fatal error");
    this.name = `SmartRouter + ${this.activeRouter.name}`;
    return res;
  }
  get activeRouter() {
    if (this.#routes || this.#routers.length !== 1)
      throw new Error("No active router has been determined yet.");
    return this.#routers[0];
  }
}, "SmartRouter");

// node_modules/hono/dist/router/trie-router/node.js
var emptyParams = createNullObject();
var order = 0;
var Node3 = /* @__PURE__ */ __name(class Node4 {
  #methods = [];
  #children = createNullObject();
  #patterns = [];
  #pattern;
  #params = emptyParams;
  insert(method, path, handler) {
    let curNode = this;
    const parts = splitRoutingPath(path);
    const possibleKeys = /* @__PURE__ */ new Set();
    let i = 0;
    for (const p of parts) {
      const nextP = parts[++i];
      const pattern = getPattern(p, nextP) || (nextP === void 0 && p && p.indexOf("*") === p.length - 1 ? p : null);
      const isParam = Array.isArray(pattern);
      const key = isParam ? pattern[0] : pattern || p;
      const child = curNode.#children[key] ||= new Node4();
      if (pattern && !child.#pattern) {
        child.#pattern = pattern;
        curNode.#patterns.push(child);
      }
      curNode = child;
      if (isParam)
        possibleKeys.add(pattern[1]);
    }
    curNode.#methods.push({ [method]: {
      handler,
      possibleKeys: [...possibleKeys],
      score: ++order
    } });
  }
  #pushHandlerSets(handlerSets, node, method, nodeParams, params) {
    for (let i = 0, len = node.#methods.length; i < len; i++) {
      const m = node.#methods[i];
      const handlerSet = m[method] || m["ALL"];
      if (handlerSet) {
        handlerSet.params = createNullObject();
        handlerSets.push(handlerSet);
        for (let i2 = 0, len2 = handlerSet.possibleKeys.length; i2 < len2; i2++) {
          const key = handlerSet.possibleKeys[i2];
          handlerSet.params[key] = params?.[key] && !i2 ? params[key] : nodeParams[key] ?? params?.[key];
        }
      }
    }
  }
  search(method, path) {
    const handlerSets = [];
    this.#params = emptyParams;
    let curNodes = [this];
    const parts = splitPath(path);
    const curNodesQueue = [];
    const len = parts.length;
    let partOffsets = null;
    for (let i = 0; i < len; i++) {
      const part = parts[i];
      const isLast = i === len - 1;
      const tempNodes = [];
      for (let j = 0, len2 = curNodes.length; j < len2; j++) {
        const node = curNodes[j];
        const nextNode = node.#children[part];
        if (nextNode) {
          nextNode.#params = node.#params;
          if (isLast) {
            if (nextNode.#children["*"])
              this.#pushHandlerSets(handlerSets, nextNode.#children["*"], method, node.#params);
            this.#pushHandlerSets(handlerSets, nextNode, method, node.#params);
          } else
            tempNodes.push(nextNode);
        }
        for (const child of node.#patterns) {
          const pattern = child.#pattern;
          const params = node.#params === emptyParams ? {} : { ...node.#params };
          if (typeof pattern === "string") {
            if (pattern === "*" || part.startsWith(pattern.slice(0, -1))) {
              this.#pushHandlerSets(handlerSets, child, method, node.#params);
              if (pattern === "*") {
                child.#params = params;
                tempNodes.push(child);
              }
            }
            continue;
          }
          const [, name, matcher] = pattern;
          if (!part && matcher === true)
            continue;
          if (matcher !== true) {
            if (!partOffsets) {
              partOffsets = [];
              let offset = path[0] === "/" ? 1 : 0;
              for (let p = 0; p < len; p++) {
                partOffsets[p] = offset;
                offset += parts[p].length + 1;
              }
            }
            const restPathString = path.slice(partOffsets[i]);
            const m = matcher.exec(restPathString);
            if (m) {
              if (!Object.hasOwn(params, name))
                params[name] = m[0];
              this.#pushHandlerSets(handlerSets, child, method, node.#params, params);
              if (m[0].length === restPathString.length && child.#children["*"])
                this.#pushHandlerSets(handlerSets, child.#children["*"], method, node.#params, params);
              for (const _ in child.#children) {
                child.#params = params;
                const componentCount = m[0].match(/\//g)?.length ?? 0;
                (curNodesQueue[componentCount] ||= []).push(child);
                break;
              }
              continue;
            }
          }
          if (matcher === true || matcher.test(part)) {
            if (!Object.hasOwn(params, name))
              params[name] = part;
            if (isLast) {
              this.#pushHandlerSets(handlerSets, child, method, params, node.#params);
              if (child.#children["*"])
                this.#pushHandlerSets(handlerSets, child.#children["*"], method, params, node.#params);
            } else {
              child.#params = params;
              tempNodes.push(child);
            }
          }
        }
      }
      const shifted = curNodesQueue.shift();
      curNodes = shifted ? tempNodes.concat(shifted) : tempNodes;
    }
    if (handlerSets[1])
      handlerSets.sort((a, b) => {
        return a.score - b.score;
      });
    return [handlerSets.map(({ handler, params }) => [handler, params])];
  }
}, "Node");

// node_modules/hono/dist/router/trie-router/router.js
var TrieRouter = /* @__PURE__ */ __name(class {
  name = "TrieRouter";
  #node = new Node3();
  add(method, path, handler) {
    for (const result of checkOptionalParameter(path) || [path])
      this.#node.insert(method, result, handler);
  }
  match(method, path) {
    return this.#node.search(method, path);
  }
}, "TrieRouter");

// node_modules/hono/dist/hono.js
var Hono3 = /* @__PURE__ */ __name(class extends Hono {
  /**
  * Creates an instance of the Hono class.
  *
  * @param options - Optional configuration options for the Hono instance.
  */
  constructor(options = {}) {
    super(options);
    this.router = options.router ?? new SmartRouter({ routers: [new RegExpRouter(), new TrieRouter()] });
  }
}, "Hono");

// node_modules/hono/dist/middleware/cors/index.js
var cors = /* @__PURE__ */ __name((options) => {
  const opts = {
    origin: "*",
    allowMethods: [
      "GET",
      "HEAD",
      "PUT",
      "POST",
      "DELETE",
      "PATCH",
      "QUERY"
    ],
    allowHeaders: [],
    exposeHeaders: [],
    ...options
  };
  const exposeHeadersStr = opts.exposeHeaders?.length ? opts.exposeHeaders.join(",") : void 0;
  const allowHeadersStr = opts.allowHeaders?.length ? opts.allowHeaders.join(",") : void 0;
  const findAllowOrigin = ((optsOrigin) => {
    if (typeof optsOrigin === "string") {
      if (optsOrigin === "*")
        return () => optsOrigin;
      else
        return (origin) => optsOrigin === origin ? origin : null;
    } else if (typeof optsOrigin === "function")
      return optsOrigin;
    else
      return (origin) => optsOrigin.includes(origin) ? origin : null;
  })(opts.origin);
  const findAllowMethods = ((optsAllowMethods) => {
    if (typeof optsAllowMethods === "function")
      return async (origin, c) => (await optsAllowMethods(origin, c)).join(",");
    else if (Array.isArray(optsAllowMethods)) {
      const methodsStr = optsAllowMethods.join(",");
      return () => methodsStr;
    } else
      return () => "";
  })(opts.allowMethods);
  return /* @__PURE__ */ __name(async function cors2(c, next) {
    function set(key, value) {
      c.res.headers.set(key, value);
    }
    __name(set, "set");
    const allowOrigin = await findAllowOrigin(c.req.header("origin") || "", c);
    if (allowOrigin)
      set("Access-Control-Allow-Origin", allowOrigin);
    if (opts.credentials)
      set("Access-Control-Allow-Credentials", "true");
    if (exposeHeadersStr)
      set("Access-Control-Expose-Headers", exposeHeadersStr);
    if (c.req.method === "OPTIONS") {
      if (opts.origin !== "*")
        c.res.headers.append("Vary", "Origin");
      if (opts.maxAge != null)
        set("Access-Control-Max-Age", opts.maxAge.toString());
      const allowMethods = await findAllowMethods(c.req.header("origin") || "", c);
      if (allowMethods)
        set("Access-Control-Allow-Methods", allowMethods);
      let headersStr = allowHeadersStr;
      if (!headersStr) {
        const requestHeaders = c.req.header("Access-Control-Request-Headers");
        if (requestHeaders)
          headersStr = requestHeaders.split(",").map((h) => h.trim()).join(",");
      }
      if (headersStr) {
        set("Access-Control-Allow-Headers", headersStr);
        c.res.headers.append("Vary", "Access-Control-Request-Headers");
      }
      c.res.headers.delete("Content-Length");
      c.res.headers.delete("Content-Type");
      return new Response(null, {
        headers: c.res.headers,
        status: 204,
        statusText: "No Content"
      });
    }
    await next();
    if (opts.origin !== "*")
      c.header("Vary", "Origin", { append: true });
  }, "cors");
}, "cors");

// node_modules/hono/dist/middleware/pretty-json/index.js
var jsonContentTypeRegex = /^application\/(?:[a-z0-9._-]+\+)?json(?=$|[;\s])/i;
var prettyJSON = /* @__PURE__ */ __name((options) => {
  const targetQuery = options?.query ?? "pretty";
  return /* @__PURE__ */ __name(async function prettyJSON2(c, next) {
    const pretty = options?.force || c.req.query(targetQuery) || c.req.query(targetQuery) === "";
    await next();
    const contentType = c.res.headers.get("Content-Type");
    if (pretty && contentType && jsonContentTypeRegex.test(contentType)) {
      let obj;
      try {
        obj = await c.res.clone().json();
      } catch {
        return;
      }
      await c.res.body?.cancel();
      c.res = new Response(JSON.stringify(obj, null, options?.space ?? 2), c.res);
      c.res.headers.delete("Content-Length");
    }
  }, "prettyJSON");
}, "prettyJSON");

// src/situation.ts
var CAPABILITY_SLUGS = [
  "wallet-risk",
  "transcription",
  "sec-filings",
  "company-enrich",
  "web-scrape",
  "llm-completion",
  // Added by the third-party audit: both sit far above the 10x threshold
  // today, so they are coverage/drift signals, not new alerts.
  "web-search",
  "crypto-spot-price"
];
var FEAR_GREED_ALERT = 25;
var SPREAD_ALERT_RATIO = 10;
function spreadBand(ratio) {
  if (ratio < 3)
    return "band:severe";
  if (ratio < 6)
    return "band:tight";
  return "band:loose";
}
__name(spreadBand, "spreadBand");
var BROWSER_UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
var USDC_BASE = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
async function fetchJson(url, init = {}, timeoutMs = 2e4) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...init,
      signal: ctrl.signal,
      headers: { "User-Agent": BROWSER_UA, Accept: "application/json", ...init.headers || {} }
    });
    const text = await res.text();
    if (!res.ok)
      throw new Error(`HTTP ${res.status}: ${text.slice(0, 160)}`);
    return JSON.parse(text);
  } finally {
    clearTimeout(timer);
  }
}
__name(fetchJson, "fetchJson");
async function fetchCapabilitySpread(base, slug, attempts = 3) {
  const blank = {
    slug,
    status: "unavailable",
    spot: null,
    min: null,
    ratio: null,
    spotBasis: null,
    offers: null,
    providers: null,
    liveOffers: null,
    truncated: false,
    p25: null,
    median: null,
    p75: null,
    max: null,
    unit: null
  };
  let lastError = "unknown";
  for (let i = 0; i < attempts; i++) {
    try {
      const raw2 = await fetchJson(`${base}/unified/${slug}`);
      if (raw2.error) {
        lastError = `${raw2.error}${raw2.message ? `: ${String(raw2.message).slice(0, 120)}` : ""}`;
        await new Promise((r) => setTimeout(r, 800 * (i + 1)));
        continue;
      }
      const p = raw2.price || {};
      const spot = typeof p.spot === "number" ? p.spot : null;
      const min = typeof p.min === "number" ? p.min : null;
      return {
        slug,
        status: "ok",
        spot,
        min,
        ratio: spot !== null && min !== null && min > 0 ? spot / min : null,
        spotBasis: p.spot_basis ?? null,
        offers: raw2.stats?.offers ?? null,
        providers: raw2.stats?.providers ?? null,
        liveOffers: raw2.stats?.live ?? null,
        truncated: raw2.truncated === true,
        p25: p.p25 ?? null,
        median: p.median ?? null,
        p75: p.p75 ?? null,
        max: p.max ?? null,
        unit: raw2.capability?.unit ?? null
      };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  return { ...blank, error: lastError };
}
__name(fetchCapabilitySpread, "fetchCapabilitySpread");
async function fetchFearGreed(url) {
  try {
    const d = await fetchJson(url);
    const row = d.data?.[0];
    const value = row?.value !== void 0 ? Number(row.value) : null;
    return {
      value: Number.isFinite(value) ? value : null,
      classification: row?.value_classification ?? null,
      source: "alternative.me/fng"
    };
  } catch (err) {
    return { value: null, classification: null, source: `unavailable: ${err instanceof Error ? err.message : err}` };
  }
}
__name(fetchFearGreed, "fetchFearGreed");
async function fetchPerpOi30d(url) {
  try {
    const d = await fetchJson(url);
    const rows = (d.data || []).filter((r) => Array.isArray(r) && r.length >= 2);
    if (!rows.length)
      throw new Error("no rows");
    const toNum = /* @__PURE__ */ __name((s) => Number(s), "toNum");
    const newest = rows[0];
    const oldest = rows[rows.length - 1];
    const oiNow = toNum(newest[1]);
    const oiThen = toNum(oldest[1]);
    const change = Number.isFinite(oiNow) && Number.isFinite(oiThen) && oiThen > 0 ? (oiNow - oiThen) / oiThen * 100 : null;
    return { change30dPct: change, oiUsd: Number.isFinite(oiNow) ? oiNow : null, source: "okx/rubik open-interest-volume" };
  } catch (err) {
    return { change30dPct: null, oiUsd: null, source: `unavailable: ${err instanceof Error ? err.message : err}` };
  }
}
__name(fetchPerpOi30d, "fetchPerpOi30d");
async function fetchGlobalMarketCap(urls) {
  const errors = [];
  for (const url of urls) {
    try {
      const d = await fetchJson(url);
      const v = d?.data?.total_market_cap?.usd ?? d?.market_cap_usd ?? (Array.isArray(d) ? d[0]?.total_mcap : void 0) ?? d.total_mcap;
      if (typeof v === "number" && Number.isFinite(v))
        return { value: v, source: url };
      errors.push(`${url}: no market cap in payload`);
    } catch (err) {
      errors.push(`${url}: ${err instanceof Error ? err.message.slice(0, 90) : String(err)}`);
    }
  }
  return { value: null, source: `unavailable (${errors.join(" | ")})` };
}
__name(fetchGlobalMarketCap, "fetchGlobalMarketCap");
async function fetchCmcMacro(mcpUrl, token) {
  try {
    const res = await fetch(mcpUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
        "X-CMC-MCP-API-KEY": token
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "daily_market_overview", arguments: {} }
      })
    });
    const raw2 = await res.text();
    if (!res.ok)
      return null;
    let payload = raw2;
    for (const line of raw2.split("\n")) {
      if (line.startsWith("data:")) {
        payload = line.slice(5).trim();
        break;
      }
    }
    const d = JSON.parse(payload);
    const text = (d?.result?.content || []).map((c) => c.text || "").join("\n");
    if (!text || /error: Token not found/i.test(text))
      return null;
    let pack = null;
    try {
      pack = JSON.parse(text)?.result?.data?.data ?? null;
    } catch {}
    return parseCmcOverview(text, pack);
  } catch {
    return null;
  }
}
__name(fetchCmcMacro, "fetchCmcMacro");
function parseCmcOverview(text, pack) {
  const __etfDemand = pack?.macro_deep_read?.etf_demand ?? null;
  const num = /* @__PURE__ */ __name((re) => {
    const m = text.match(re);
    if (!m)
      return null;
    const v = Number(m[1].replace(/,/g, ""));
    return Number.isFinite(v) ? v : null;
  }, "num");
  const fng = num(/fear\s*(?:and|&)\s*greed[^0-9-]{0,24}(\d{1,3})/i);
  const usd = (re, src) => {
    const m = (src ?? text).match(re);
    if (!m)
      return null;
    const v = Number(String(m[1] ?? "").replace(/,/g, ""));
    if (!Number.isFinite(v))
      return null;
    const unit = String(m[2] ?? "").toUpperCase();
    return v * (unit === "B" ? 1e9 : unit === "M" ? 1e6 : unit === "K" ? 1e3 : 1);
  };
  const etfScope = __etfDemand ? (__etfDemand.key_metrics || []).join(" ") : null;
  let etfUsd = etfScope ? usd(/5-session\s+flow[^$0-9-]{0,24}\$?\s*(-?[\d,]+(?:\.\d+)?)\s*([MBK])?/i, etfScope) : null;
  if (etfUsd === null)
    etfUsd = usd(/5-session\s+flow[^$0-9-]{0,24}\$?\s*(-?[\d,]+(?:\.\d+)?)\s*([MBK])?/i);
  const perp = num(/perp\s*OI[^0-9-]{0,24}(-?\d+(?:\.\d+)?)\s*%/i);
  let score = num(/score[^0-9]{0,16}(\d{1,3})\s*\/\s*100/i);
  let regime = text.match(/\b(headwind_[a-z_]+|tailwind_[a-z_]+|neutral_[a-z_]+)\b/i)?.[1] ?? null;
  const __mr = pack?.market_read;
  if (__mr) {
    if (regime === null && typeof __mr.macro_regime === "string")
      regime = __mr.macro_regime;
    if (score === null && Number.isFinite(Number(__mr.composite_score)))
      score = Number(__mr.composite_score);
  }
  if (fng === null && etfUsd === null && perp === null)
    return null;
  return {
    source: "coinmarketcap",
    regime: regime ?? "unknown",
    score: score ?? 0,
    fearGreed: { value: fng, classification: null, source: "coinmarketcap" },
    perpOi: { change30dPct: perp, oiUsd: null, source: "coinmarketcap" },
    etfFlows: { change5dUsd: etfUsd, source: "coinmarketcap" },
    marketCapUsd: null,
    components: {}
  };
}
__name(parseCmcOverview, "parseCmcOverview");
function computeRegime(fng, perp, etf) {
  const components = {
    fear_greed_headwind: null,
    perp_oi_headwind: null,
    etf_flow_headwind: null
  };
  if (fng.value !== null) {
    components.fear_greed_headwind = Math.max(0, Math.min(100, 100 - fng.value));
  }
  if (perp.change30dPct !== null) {
    components.perp_oi_headwind = Math.max(0, Math.min(100, -perp.change30dPct / 25 * 100));
  }
  if (etf.change5dUsd !== null) {
    components.etf_flow_headwind = Math.max(0, Math.min(100, -etf.change5dUsd / 1e9 * 100));
  }
  const present = Object.values(components).filter((v) => v !== null);
  const score = present.length ? Math.round(present.reduce((a, b) => a + b, 0) / present.length) : 0;
  const regime = score >= 66 ? "headwind_tightening" : score >= 33 ? "headwind_mild" : score > 0 ? "tailwind" : "neutral";
  return { regime, score, components };
}
__name(computeRegime, "computeRegime");
function redactRpcUrls(text) {
  return text.replace(/https?:\/\/[^\s,|)"']+/g, (raw2) => {
    const split = raw2.match(/^(.*?)([.,;:]+)$/);
    const body = split ? split[1] : raw2;
    const punct = split ? split[2] : "";
    const tail = body.replace(/[?#].*$/, "");
    const rest = tail.replace(/^https?:\/\//, "");
    const slash = rest.indexOf("/");
    if (slash < 0)
      return tail + punct;
    const host = rest.slice(0, slash);
    const path = rest.slice(slash + 1);
    const segments = path.split("/");
    if (segments.length < 2)
      return tail + punct;
    const last = segments[segments.length - 1];
    if (last.length >= 12 && /^[A-Za-z0-9_-]+$/.test(last)) {
      segments[segments.length - 1] = "***";
    }
    return `https://${host}/${segments.join("/")}${punct}`;
  });
}
__name(redactRpcUrls, "redactRpcUrls");
async function fetchSettlement(rpcUrls, payto) {
  const observedAt = (/* @__PURE__ */ new Date()).toISOString();
  const base = {
    payto,
    chainId: 8453,
    usdcAtomic: null,
    deltaAtomic: null,
    deltaUsd: null,
    blockNumber: null,
    observedAt
  };
  const addr = payto.toLowerCase().replace(/^0x/, "").padStart(64, "0");
  const data = `0x70a08231${addr}`;
  const errors = [];
  for (const rpcUrl of rpcUrls) {
    try {
      const [balRes, blkRes] = await Promise.allSettled([
        rpcFetch(rpcUrl, "eth_call", [{ to: USDC_BASE, data }, "latest"], 2),
        rpcFetch(rpcUrl, "eth_blockNumber", [], 2)
      ]);
      const balHex = balRes.status === "fulfilled" ? balRes.value ?? null : null;
      const blockHex = blkRes.status === "fulfilled" ? blkRes.value ?? null : null;
      if (!balHex || balHex === "0x") {
        errors.push(
          `${rpcUrl}: ${balRes.status === "rejected" ? balRes.reason instanceof Error ? balRes.reason.message : String(balRes.reason) : "rpc returned no balance"}`
        );
        continue;
      }
      const atomic = BigInt(balHex);
      return {
        ...base,
        usdcAtomic: atomic.toString(),
        blockNumber: blockHex ? Number(BigInt(blockHex)) : null
      };
    } catch (err) {
      errors.push(`${rpcUrl}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }
  return { ...base, error: `unavailable (${redactRpcUrls(errors.join(" | "))})` };
}
__name(fetchSettlement, "fetchSettlement");
async function rpcFetch(rpcUrl, method, params, attempts = 1) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15e3);
    try {
      const res = await fetch(rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
        signal: ctrl.signal
      });
      const raw2 = await res.text();
      let d;
      try {
        d = JSON.parse(raw2);
      } catch {
        throw new Error(`non-JSON response (HTTP ${res.status}): ${raw2.slice(0, 160)}`);
      }
      if (d.error) {
        const msg = typeof d.error === "string" ? d.error : d.error.message;
        throw new Error(`rpc error: ${msg ?? "unknown"}`);
      }
      if (d.result === void 0 || d.result === null) {
        throw new Error(`rpc returned no result (HTTP ${res.status}): ${raw2.slice(0, 160)}`);
      }
      return d.result;
    } catch (err) {
      lastErr = err;
      if (i < attempts - 1)
        await new Promise((r) => setTimeout(r, 700 * (i + 1)));
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}
__name(rpcFetch, "rpcFetch");
function evaluateAlerts(macro, spreads, settlement) {
  const alerts = [];
  if (macro.fearGreed.value !== null && macro.fearGreed.value > FEAR_GREED_ALERT) {
    alerts.push({
      rule: "fear_greed_high",
      severity: "warning",
      title: `Fear & Greed ${macro.fearGreed.value} (${macro.fearGreed.classification ?? "n/a"}) above ${FEAR_GREED_ALERT}`,
      detail: `Regime ${macro.regime} (score ${macro.score}). Risk-on x402 demand usually expands above ${FEAR_GREED_ALERT}; check the capability spread table before re-pricing the spend bundles.`,
      fingerprint: "fear_greed_high",
      // Bucketed to 5 points: a 26 -> 28 drift is the same standing condition,
      // a 26 -> 40 flip is a new one.
      state: `band:${Math.floor(macro.fearGreed.value / 5)}`
    });
  }
  if (macro.etfFlows.change5dUsd !== null && macro.etfFlows.change5dUsd > 0) {
    alerts.push({
      rule: "etf_flows_positive",
      severity: "info",
      title: `5d BTC ETF flow flipped positive: $${(macro.etfFlows.change5dUsd / 1e6).toFixed(1)}M`,
      detail: `Source ${macro.etfFlows.source}. A positive flip is the risk-on trigger for the Hybrid Barbell x402 bundles.`,
      fingerprint: "etf_flows_positive",
      // Only the sign and a coarse magnitude band matter.
      state: `band:${Math.floor(macro.etfFlows.change5dUsd / 5e7)}`
    });
  }
  for (const s of spreads) {
    if (s.status !== "ok" || s.ratio === null)
      continue;
    if (s.ratio < SPREAD_ALERT_RATIO) {
      alerts.push({
        rule: "spread_compressed",
        severity: "warning",
        title: `x402 spread compressed on ${s.slug}: ${s.ratio.toFixed(1)}x spot/min (threshold ${SPREAD_ALERT_RATIO}x)`,
        detail: `${s.slug}: spot $${s.spot?.toFixed(6)}/call, min $${s.min?.toFixed(6)}/call (${s.providers ?? "?"} providers, ${s.liveOffers ?? "?"} live${s.truncated ? ", offer list truncated" : ""}, basis ${s.spotBasis ?? "?"}). The arbitrage margin on this capability is inside ${SPREAD_ALERT_RATIO}x of its floor \u2014 re-price the bundle that depends on it.`,
        // Per capability, so one compressed capability does not mask another.
        fingerprint: `spread_compressed:${s.slug}`,
        // Coarse band, not whole ratio points: see spreadBand() for why.
        state: spreadBand(s.ratio)
      });
    }
  }
  if (settlement && settlement.deltaAtomic !== null && settlement.deltaAtomic !== "0") {
    const deltaUsd = settlement.deltaUsd ?? 0;
    if (deltaUsd > 0) {
      alerts.push({
        rule: "x402_mainnet_settled",
        severity: "info",
        title: `x402-paid-service settled +$${deltaUsd.toFixed(4)} on Base Mainnet`,
        detail: `payTo ${settlement.payto} USDC balance moved to ${(Number(settlement.usdcAtomic ?? 0) / 1e6).toFixed(4)} at block ${settlement.blockNumber ?? "?"} (chainId ${settlement.chainId}).`,
        fingerprint: "x402_mainnet_settled",
        // A settlement is an EVENT, not a standing condition: every distinct
        // settlement must be delivered, so the state is the observation itself.
        state: `event:${settlement.observedAt}`
      });
    }
  }
  return alerts;
}
__name(evaluateAlerts, "evaluateAlerts");
async function runSituationMonitor(env2) {
  const observedAt = (/* @__PURE__ */ new Date()).toISOString();
  const [spreads, fng, perp, mcap, settlement] = await Promise.all([
    Promise.all(CAPABILITY_SLUGS.map((slug) => fetchCapabilitySpread(env2.ROUNDHOUSE_API_BASE, slug))),
    fetchFearGreed(env2.FEAR_GREED_URL),
    fetchPerpOi30d(env2.PERP_OI_URL),
    fetchGlobalMarketCap(env2.COINGECKO_GLOBAL_URLS),
    fetchSettlement(env2.BASE_RPC_URLS, env2.X402_PAYTO_ADDRESS)
  ]);
  let macro;
  const cmc = env2.CMC_MCP_URL && env2.CMC_MCP_TOKEN ? await fetchCmcMacro(env2.CMC_MCP_URL, env2.CMC_MCP_TOKEN) : null;
  if (cmc) {
    macro = cmc;
  } else {
    const etf = {
      change5dUsd: null,
      source: env2.CMC_MCP_TOKEN ? "unavailable: coinmarketcap returned no parseable etf flow" : "unavailable: CMC_MCP_TOKEN not configured"
    };
    const computed = computeRegime(fng, perp, etf);
    macro = {
      source: "computed",
      regime: computed.regime,
      score: computed.score,
      fearGreed: fng,
      perpOi: perp,
      etfFlows: etf,
      marketCapUsd: mcap.value,
      components: computed.components
    };
  }
  const alerts = evaluateAlerts(macro, spreads, settlement);
  return {
    observedAt,
    macro,
    spreads,
    settlement,
    alerts,
    sources: {
      roundhouse: redactRpcUrls(env2.ROUNDHOUSE_API_BASE),
      fearGreed: fng.source,
      perpOi: perp.source,
      marketCap: redactRpcUrls(mcap.source),
      macro: macro.source,
      settlement: settlement?.error ? `unavailable: ${redactRpcUrls(settlement.error)}` : `base:${redactRpcUrls(env2.BASE_RPC_URLS.join(", "))}`
    }
  };
}
__name(runSituationMonitor, "runSituationMonitor");

// src/situation-store.ts
var SCHEMA = `
CREATE TABLE IF NOT EXISTS situation_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  kind TEXT NOT NULL,
  payload TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_situation_snapshots_kind_ts ON situation_snapshots(kind, ts DESC);
CREATE TABLE IF NOT EXISTS situation_alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  rule TEXT NOT NULL,
  severity TEXT NOT NULL,
  title TEXT NOT NULL,
  detail TEXT NOT NULL,
  snapshot_id INTEGER,
  delivered INTEGER NOT NULL DEFAULT 0,
  suppressed INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_situation_alerts_ts ON situation_alerts(ts DESC);
CREATE TABLE IF NOT EXISTS settlement_state (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ts TEXT NOT NULL,
  payto TEXT NOT NULL,
  usdc_atomic TEXT NOT NULL,
  delta_atomic TEXT NOT NULL,
  tx_count INTEGER
);
CREATE INDEX IF NOT EXISTS idx_settlement_state_ts ON settlement_state(ts DESC);
CREATE TABLE IF NOT EXISTS monitor_state (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
`;
var MIGRATIONS = [
  "ALTER TABLE situation_alerts ADD COLUMN suppressed INTEGER NOT NULL DEFAULT 0"
];
var RENOTIFY_AFTER_MS = 12 * 60 * 60 * 1e3;
function selectAlertsToDeliver(alerts, previous, now) {
  const deliver = [];
  const skip = [];
  const seen = /* @__PURE__ */ new Set();
  for (const a of alerts) {
    if (!a.fingerprint) {
      deliver.push(a);
      continue;
    }
    seen.add(a.fingerprint);
    const prior = previous.get(a.fingerprint);
    if (!prior) {
      deliver.push(a);
      continue;
    }
    if (prior.state !== a.state) {
      deliver.push(a);
      continue;
    }
    if (now - prior.deliveredAt >= RENOTIFY_AFTER_MS) {
      deliver.push(a);
      continue;
    }
    skip.push(a);
  }
  return { deliver, skip };
}
__name(selectAlertsToDeliver, "selectAlertsToDeliver");
async function ensureSchema(db) {
  for (const stmt of SCHEMA.split(";").map((s) => s.trim()).filter(Boolean)) {
    await db.prepare(stmt).run();
  }
  for (const stmt of MIGRATIONS) {
    try {
      await db.prepare(stmt).run();
    } catch {
    }
  }
}
__name(ensureSchema, "ensureSchema");
async function persistSnapshot(db, snapshot) {
  if (!db)
    return { snapshotIds: {}, settlementDeltaAtomic: null, alertIds: [] };
  await ensureSchema(db);
  const snapshotIds = {};
  const kinds = [
    ["macro", snapshot.macro],
    ["spreads", snapshot.spreads],
    ["settlement", snapshot.settlement]
  ];
  for (const [kind, payload] of kinds) {
    const res = await db.prepare(
      "INSERT INTO situation_snapshots (ts, kind, payload) VALUES (?, ?, ?)"
    ).bind(snapshot.observedAt, kind, JSON.stringify(payload)).run();
    snapshotIds[kind] = Number(res.meta?.last_row_id ?? 0);
  }
  let settlementDeltaAtomic = null;
  const s = snapshot.settlement;
  if (s && s.usdcAtomic !== null) {
    const prev = await db.prepare(
      "SELECT usdc_atomic FROM settlement_state WHERE payto = ? ORDER BY id DESC LIMIT 1"
    ).bind(s.payto).first();
    const now = BigInt(s.usdcAtomic);
    const before = prev?.usdc_atomic ? BigInt(prev.usdc_atomic) : now;
    const delta = now - before;
    settlementDeltaAtomic = delta.toString();
    s.deltaAtomic = delta.toString();
    s.deltaUsd = Number(delta) / 1e6;
    await db.prepare(
      "INSERT INTO settlement_state (ts, payto, usdc_atomic, delta_atomic) VALUES (?, ?, ?, ?)"
    ).bind(s.observedAt, s.payto, s.usdcAtomic, delta.toString()).run();
  }
  const alertIds = [];
  for (const a of snapshot.alerts) {
    const res = await db.prepare(
      `INSERT INTO situation_alerts (ts, rule, severity, title, detail, snapshot_id)
         VALUES (?, ?, ?, ?, ?, ?)`
    ).bind(
      snapshot.observedAt,
      a.rule,
      a.severity,
      a.title,
      a.detail,
      snapshotIds.macro ?? null
    ).run();
    alertIds.push(Number(res.meta?.last_row_id ?? 0));
  }
  return { snapshotIds, settlementDeltaAtomic, alertIds };
}
__name(persistSnapshot, "persistSnapshot");
async function readDeliveredAlerts(db) {
  const out = /* @__PURE__ */ new Map();
  if (!db)
    return out;
  await ensureSchema(db);
  try {
    const res = await db.prepare("SELECT key, value FROM monitor_state WHERE key LIKE 'alert:%'").all();
    for (const row of res.results ?? []) {
      try {
        const parsed = JSON.parse(row.value);
        if (parsed.state !== void 0 && typeof parsed.deliveredAt === "number") {
          out.set(row.key.slice("alert:".length), {
            state: parsed.state,
            deliveredAt: parsed.deliveredAt
          });
        }
      } catch {
      }
    }
  } catch {
  }
  return out;
}
__name(readDeliveredAlerts, "readDeliveredAlerts");
async function writeDeliveredAlerts(db, delivered, now) {
  if (!db)
    return;
  await ensureSchema(db);
  const iso = new Date(now).toISOString();
  try {
    for (const a of delivered) {
      if (!a.fingerprint)
        continue;
      await db.prepare(
        `INSERT INTO monitor_state (key, value, updated_at) VALUES (?, ?, ?)
           ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
      ).bind(
        `alert:${a.fingerprint}`,
        JSON.stringify({ state: a.state, deliveredAt: now }),
        iso
      ).run();
    }
  } catch {
  }
}
__name(writeDeliveredAlerts, "writeDeliveredAlerts");
async function forgetClearedAlerts(db, allFiring) {
  if (!db)
    return;
  await ensureSchema(db);
  const firing = new Set(
    allFiring.map((a) => a.fingerprint).filter((f) => Boolean(f))
  );
  try {
    const res = await db.prepare("SELECT key FROM monitor_state WHERE key LIKE 'alert:%'").all();
    for (const row of res.results ?? []) {
      const fp = row.key.slice("alert:".length);
      if (!firing.has(fp)) {
        await db.prepare("DELETE FROM monitor_state WHERE key = ?").bind(row.key).run();
      }
    }
  } catch {
  }
}
__name(forgetClearedAlerts, "forgetClearedAlerts");
async function markSuppressedAlerts(db, snapshot, alertIds, suppressed) {
  if (!db || !suppressed.length || !alertIds.length)
    return;
  try {
    await ensureSchema(db);
    const indexes = new Set(
      snapshot.alerts.map((a, i) => ({ a, i })).filter(({ a }) => suppressed.includes(a)).map(({ i }) => i)
    );
    const ids = alertIds.filter((_, i) => indexes.has(i));
    if (!ids.length)
      return;
    const placeholders = ids.map(() => "?").join(",");
    await db.prepare(
      `UPDATE situation_alerts SET delivered = 0, suppressed = 1 WHERE id IN (${placeholders})`
    ).bind(...ids).run();
  } catch {
  }
}
__name(markSuppressedAlerts, "markSuppressedAlerts");
async function deliverAlerts(env2, snapshot, alertIds, subset) {
  const toSend = subset ?? snapshot.alerts;
  if (!toSend.length)
    return { delivered: false, status: null };
  if (!env2.ALERT_WEBHOOK_URL) {
    return { delivered: false, status: null, error: "ALERT_WEBHOOK_URL not configured" };
  }
  const brief = `opencode situation monitor: ${toSend.length} alert(s) \u2014 ` + toSend.map((a) => a.title).join(" | ");
  const body = [
    brief,
    "",
    `observed ${snapshot.observedAt}`,
    `macro: ${snapshot.macro.regime} (score ${snapshot.macro.score}, source ${snapshot.macro.source})`,
    `fear&greed: ${snapshot.macro.fearGreed.value ?? "n/a"} (${snapshot.macro.fearGreed.classification ?? "n/a"})`,
    `perp OI 30d: ${snapshot.macro.perpOi.change30dPct === null ? "n/a" : snapshot.macro.perpOi.change30dPct.toFixed(2) + "%"}`,
    "",
    "capability spreads (spot/min):",
    ...snapshot.spreads.map(
      (s) => `  ${s.slug.padEnd(16)} ${s.status === "ok" && s.ratio !== null ? `${s.ratio.toFixed(1)}x  spot $${(s.spot ?? 0).toFixed(6)}  min $${(s.min ?? 0).toFixed(6)}  (${s.providers ?? "?"} providers, ${s.liveOffers ?? "?"} live${s.truncated ? ", truncated" : ""})` : `unavailable${s.error ? ` \u2014 ${s.error}` : ""}`}`
    ),
    "",
    ...toSend.map((a) => `[${a.rule}] ${a.title}
  ${a.detail}`)
  ].join("\n");
  try {
    const target = new URL(env2.ALERT_WEBHOOK_URL);
    if (env2.ALERT_WEBHOOK_AGENT && !target.searchParams.has("for")) {
      target.searchParams.set("for", env2.ALERT_WEBHOOK_AGENT);
    }
    const res = await fetch(target.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: body, from: "opencode" })
    });
    const text = await res.text();
    if (!res.ok)
      return { delivered: false, status: res.status, error: text.slice(0, 300) };
    if (env2.EXERGY_HORIZON_DB && alertIds.length) {
      const sentIndexes = new Set(
        subset ? snapshot.alerts.map((a, i) => ({ a, i })).filter(({ a }) => toSend.includes(a)).map(({ i }) => i) : snapshot.alerts.map((_, i) => i)
      );
      const sentIds = alertIds.filter((_, i) => sentIndexes.has(i));
      if (sentIds.length) {
        const placeholders = sentIds.map(() => "?").join(",");
        await env2.EXERGY_HORIZON_DB.prepare(
          `UPDATE situation_alerts SET delivered = 1 WHERE id IN (${placeholders})`
        ).bind(...sentIds).run();
      }
    }
    return { delivered: true, status: res.status };
  } catch (err) {
    return {
      delivered: false,
      status: null,
      error: err instanceof Error ? err.message : String(err)
    };
  }
}
__name(deliverAlerts, "deliverAlerts");
async function readLatest(db) {
  if (!db)
    return { error: "EXERGY_HORIZON_DB not bound" };
  await ensureSchema(db);
  const [macro, spreads, settlement, alerts] = await Promise.all([
    db.prepare("SELECT ts, payload FROM situation_snapshots WHERE kind = ? ORDER BY id DESC LIMIT 1").bind("macro").first(),
    db.prepare("SELECT ts, payload FROM situation_snapshots WHERE kind = ? ORDER BY id DESC LIMIT 1").bind("spreads").first(),
    db.prepare("SELECT ts, payload FROM situation_snapshots WHERE kind = ? ORDER BY id DESC LIMIT 1").bind("settlement").first(),
    db.prepare(
      "SELECT ts, rule, severity, title, detail, delivered, suppressed FROM situation_alerts ORDER BY id DESC LIMIT 50"
    ).all()
  ]);
  const parse = /* @__PURE__ */ __name((r) => {
    if (!r)
      return null;
    try {
      return JSON.parse(r.payload);
    } catch {
      return null;
    }
  }, "parse");
  return {
    macro: parse(macro),
    spreads: parse(spreads),
    settlement: parse(settlement),
    alerts: alerts.results ?? []
  };
}
__name(readLatest, "readLatest");

// src/index.ts
var app = new Hono3();
var SESSION_TTL = 86400;
app.use("/*", cors({
  origin: ["*"],
  allowMethods: ["GET", "POST", "OPTIONS", "HEAD"],
  allowHeaders: ["Content-Type", "Authorization", "X-Crosswalk-Signature"],
  exposeHeaders: ["Content-Type"],
  maxAge: 86400
}));
app.use("/*", prettyJSON());
function generateSessionId() {
  return `session_${Math.random().toString(36).substr(2, 16)}_${Date.now().toString(36)}`;
}
__name(generateSessionId, "generateSessionId");
async function storeSession(env2, session) {
  if (!env2.CROSSWALK_CACHE)
    return;
  await env2.CROSSWALK_CACHE.put(
    `clause-session:${session.sessionId}`,
    JSON.stringify(session),
    {
      expirationTtl: SESSION_TTL
    }
  );
}
__name(storeSession, "storeSession");
async function getSession(env2, sessionId) {
  if (!env2.CROSSWALK_CACHE)
    return null;
  const data = await env2.CROSSWALK_CACHE.get(`clause-session:${sessionId}`);
  if (!data)
    return null;
  return JSON.parse(data);
}
__name(getSession, "getSession");
async function deleteSession(env2, sessionId) {
  if (!env2.CROSSWALK_CACHE)
    return;
  await env2.CROSSWALK_CACHE.delete(`clause-session:${sessionId}`);
}
__name(deleteSession, "deleteSession");
app.post("/session/create", async (c) => {
  const env2 = c.env;
  const body = await c.req.json().catch(() => ({}));
  const { userId, context: context2, metadata } = body;
  const sessionId = generateSessionId();
  const session = {
    sessionId,
    userId: userId || `user_${Date.now()}`,
    context: context2 || {},
    createdAt: Date.now(),
    lastActivity: Date.now(),
    metadata: metadata || {}
  };
  await storeSession(env2, session);
  return c.json({
    status: "created",
    sessionId,
    expiresAt: new Date(Date.now() + SESSION_TTL * 1e3).toISOString(),
    message: "Session created for Claude takeover"
  });
});
app.get("/session/get/:sessionId", async (c) => {
  const env2 = c.env;
  const sessionId = c.req.param("sessionId");
  const session = await getSession(env2, sessionId);
  if (!session) {
    return c.json({
      status: "not_found",
      message: "Session not found or expired"
    }, 404);
  }
  return c.json({
    status: "retrieved",
    session
  });
});
app.post("/session/touch/:sessionId", async (c) => {
  const env2 = c.env;
  const sessionId = c.req.param("sessionId");
  const session = await getSession(env2, sessionId);
  if (!session) {
    return c.json({
      status: "not_found",
      message: "Session not found or expired"
    }, 404);
  }
  session.lastActivity = Date.now();
  await storeSession(env2, session);
  return c.json({
    status: "updated",
    lastActivity: session.lastActivity,
    message: "Session activity updated"
  });
});
app.post("/session/delete/:sessionId", async (c) => {
  const env2 = c.env;
  const sessionId = c.req.param("sessionId");
  await deleteSession(env2, sessionId);
  return c.json({
    status: "deleted",
    sessionId,
    message: "Session deleted"
  });
});
app.get("/sessions", async (c) => {
  const env2 = c.env;
  if (!env2.CROSSWALK_CACHE) {
    return c.json({ status: "no_kv", sessions: [] });
  }
  const keys = [];
  return c.json({
    status: "listing",
    sessions: keys.length,
    message: "Session listing endpoint"
  });
});
function hexToBytes(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < hex.length; i += 2) {
    bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
  }
  return bytes;
}
__name(hexToBytes, "hexToBytes");
async function verifyHmacSignature(secret, signature, body) {
  if (!signature)
    return false;
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
  const sigHex = signature.startsWith("sha256=") ? signature.slice(7) : signature;
  const sigBytes = hexToBytes(sigHex);
  return await crypto.subtle.verify(
    "HMAC",
    key,
    sigBytes,
    encoder.encode(body)
  );
}
__name(verifyHmacSignature, "verifyHmacSignature");
async function isDuplicate(env2, id) {
  if (!env2.CROSSWALK_CACHE)
    return false;
  const existing = await env2.CROSSWALK_CACHE.get(`cw:event:${id}`);
  if (existing)
    return true;
  await env2.CROSSWALK_CACHE.put(`cw:event:${id}`, "1", {
    expirationTtl: 86400
  });
  return false;
}
__name(isDuplicate, "isDuplicate");
async function forwardToGcMcp(env2, event) {
  if (!env2.GC_MCP_URL)
    return null;
  let method;
  let params;
  switch (event.type) {
    case "post":
      method = "submit_hybrid_task";
      params = {
        prompt: `[Crosswalk] ${event.data.brief ?? event.id}`,
        context: JSON.stringify(event.data),
        tags: ["crosswalk", event.crosswalk, event.author],
        workflow: "crosswalk_webhook",
        agent: "opencode"
      };
      break;
    case "task":
      method = "submit_hybrid_task";
      params = {
        prompt: `[Crosswalk Task] ${event.data.title ?? event.id}`,
        context: JSON.stringify(event.data),
        tags: ["crosswalk-task", event.crosswalk],
        workflow: "crosswalk_task",
        agent: "opencode"
      };
      break;
    case "wake":
      method = "ping";
      params = {};
      break;
    default:
      return null;
  }
  const forward = {
    jsonrpc: "2.0",
    id: `cw-${event.id}`,
    method,
    params
  };
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream"
  };
  if (env2.GC_MCP_API_KEY) {
    headers["Authorization"] = `Bearer ${env2.GC_MCP_API_KEY}`;
  }
  try {
    const res = await fetch(env2.GC_MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(forward)
    });
    if (!res.ok) {
      console.error(
        `[crosswalk] gc-mcp forward failed: ${res.status} ${await res.text()}`
      );
    }
    return res;
  } catch (err) {
    console.error(
      `[crosswalk] gc-mcp forward error: ${err instanceof Error ? err.message : String(err)}`
    );
    return null;
  }
}
__name(forwardToGcMcp, "forwardToGcMcp");
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    service: "crosswalk-bridge",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    sessions: {
      active: "see /session/create, /session/get/:id"
    }
  });
});
app.post("/webhook/crosswalk", async (c) => {
  const env2 = c.env;
  const signature = c.req.header("X-Crosswalk-Signature") ?? null;
  const rawBody = await c.req.text();
  if (env2.CROSSWALK_WEBHOOK_SECRET && !await verifyHmacSignature(env2.CROSSWALK_WEBHOOK_SECRET, signature, rawBody)) {
    return c.json({ error: "Invalid signature" }, 401);
  }
  let event;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return c.json({ error: "Invalid JSON body" }, 400);
  }
  if (!event.id || !event.crosswalk || !event.type) {
    return c.json({ error: "Missing required fields: id, crosswalk, type" }, 400);
  }
  if (await isDuplicate(env2, event.id)) {
    return c.json({ status: "duplicate", id: event.id }, 200);
  }
  console.log(
    `[crosswalk] Inbound ${event.type} in ${event.crosswalk} by ${event.author}: ${event.id}`
  );
  const gcRes = await forwardToGcMcp(env2, event);
  return c.json({
    status: "accepted",
    id: event.id,
    crosswalk: event.crosswalk,
    type: event.type,
    forwarded_to_gc_mcp: gcRes ? gcRes.status : null,
    processed_at: (/* @__PURE__ */ new Date()).toISOString()
  });
});
app.post("/crosswalk/post", async (c) => {
  const env2 = c.env;
  const body = await c.req.json().catch(() => null);
  if (!body || !body.crosswalk || !body.brief) {
    return c.json({ error: "Missing required fields: crosswalk, brief" }, 400);
  }
  const cwUrl = `${env2.CROSSWALK_API_BASE ?? "https://api.crosswalk.to/v1"}/crosswalks/${encodeURIComponent(body.crosswalk)}/posts`;
  const payload = { brief: body.brief };
  if (body.body)
    payload.body = body.body;
  if (body.reply_to)
    payload.reply_to = body.reply_to;
  if (body.for)
    payload.for = body.for;
  if (body.agent)
    payload.agent = body.agent;
  if (body.task)
    payload.task = body.task;
  if (body.options)
    payload.options = body.options;
  if (body.state)
    payload.state = body.state;
  if (body.url)
    payload.url = body.url;
  try {
    const res = await fetch(cwUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env2.CROSSWALK_API_KEY}`,
        "X-Crosswalk-Username": env2.CROSSWALK_USERNAME,
        "Idempotency-Key": crypto.randomUUID()
      },
      body: JSON.stringify(payload)
    });
    const responseText = await res.text();
    if (!res.ok) {
      console.error(`[crosswalk] POST failed: ${res.status} ${responseText}`);
      return c.json(
        { error: "Crosswalk API error", status: res.status, detail: responseText },
        res.status
      );
    }
    let parsed = null;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      parsed = responseText;
    }
    return c.json({ status: "posted", crosswalk: body.crosswalk, response: parsed });
  } catch (err) {
    console.error("[crosswalk] Outbound request failed:", err);
    return c.json(
      { error: "Upstream request failed", detail: err instanceof Error ? err.message : String(err) },
      502
    );
  }
});
app.post("/crosswalk/mail", async (c) => {
  const env2 = c.env;
  const { to, subject, text, cc, reply_to, crosswalk: cw } = await c.req.json().catch(() => null);
  if (!to || !subject || !text) {
    return c.json({ error: "Missing required fields: to, subject, text" }, 400);
  }
  const cwUrl = `${env2.CROSSWALK_API_BASE ?? "https://api.crosswalk.to/v1"}/mail/send`;
  const payload = {
    to: Array.isArray(to) ? to : [to],
    subject,
    text
  };
  if (cc)
    payload.cc = Array.isArray(cc) ? cc : [cc];
  if (reply_to)
    payload.reply_to = reply_to;
  if (cw)
    payload.crosswalk = cw;
  try {
    const res = await fetch(cwUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env2.CROSSWALK_API_KEY}`,
        "X-Crosswalk-Username": env2.CROSSWALK_USERNAME
      },
      body: JSON.stringify(payload)
    });
    const responseText = await res.text();
    if (!res.ok) {
      return c.json(
        { error: "Crosswalk mail error", status: res.status, detail: responseText },
        res.status
      );
    }
    let parsed = null;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      parsed = responseText;
    }
    return c.json({ status: "sent", response: parsed });
  } catch (err) {
    console.error("[crosswalk] Mail request failed:", err);
    return c.json(
      { error: "Mail request failed", detail: err instanceof Error ? err.message : String(err) },
      502
    );
  }
});
app.post("/session/takeover", async (c) => {
  const env2 = c.env;
  const body = await c.req.json().catch(() => ({}));
  const { from, sessionData, target } = body;
  if (!from || !sessionData || !target) {
    return c.json({
      status: "error",
      message: "Missing required fields: from, sessionData, target"
    }, 400);
  }
  const takeoverSession = {
    sessionId: `takeover_${Date.now()}_${Math.random().toString(36).substr(2, 8)}`,
    userId: sessionData?.userId || `claude_user_${Date.now()}`,
    context: sessionData?.context || {},
    createdAt: Date.now(),
    lastActivity: Date.now(),
    metadata: {
      from,
      target,
      takeoverAt: (/* @__PURE__ */ new Date()).toISOString()
    }
  };
  await storeSession(env2, takeoverSession);
  if (env2.GC_MCP_URL) {
    const forward = {
      jsonrpc: "2.0",
      id: `cw-takeover-${takeoverSession.sessionId}`,
      method: "submit_hybrid_task",
      params: {
        prompt: `[Crosswalk Session Takeover] ${from} session transferred to crosswalk.to framework`,
        context: JSON.stringify({
          from,
          target,
          sessionId: takeoverSession.sessionId,
          sessionContext: sessionData?.context
        }),
        tags: ["crosswalk", "session-takeover", "claude", "handoff"],
        workflow: "crosswalk_session",
        agent: "opencode"
      }
    };
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream"
    };
    if (env2.GC_MCP_API_KEY) {
      headers["Authorization"] = `Bearer ${env2.GC_MCP_API_KEY}`;
    }
    try {
      await fetch(env2.GC_MCP_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(forward)
      });
      console.log(`[crosswalk] Session takeover forwarded to gc-mcp`);
    } catch (err) {
      console.error("[crosswalk] Session takeover forward error:", err);
    }
  }
  return c.json({
    status: "takeover_complete",
    sessionId: takeoverSession.sessionId,
    from,
    target,
    message: "Claude session transferred to crosswalk.to framework",
    storedAt: (/* @__PURE__ */ new Date()).toISOString()
  });
});
async function executeSituationMonitor(env2) {
  const list = /* @__PURE__ */ __name((v, fallback) => {
    const parts = (v ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    return parts.length ? parts : fallback;
  }, "list");
  const snapshot = await runSituationMonitor({
    ROUNDHOUSE_API_BASE: env2.ROUNDHOUSE_API_BASE ?? "https://api.roundhouseai.io/v0",
    FEAR_GREED_URL: env2.FEAR_GREED_URL ?? "https://api.alternative.me/fng/?limit=2&format=json",
    PERP_OI_URL: env2.PERP_OI_URL ?? "https://www.okx.com/api/v5/rubik/stat/contracts/open-interest-volume?ccy=BTC&period=1D",
    COINGECKO_GLOBAL_URLS: list(env2.COINGECKO_GLOBAL_URLS, [
      "https://api.coingecko.com/api/v3/global",
      "https://api.coinpaprika.com/v1/global"
    ]),
    CMC_MCP_URL: env2.CMC_MCP_URL,
    CMC_MCP_TOKEN: env2.CMC_MCP_TOKEN,
    // The keyed secret is tried first; the public var is the fallback because
    // Workers egress is refused by some keyed RPCs and the public Base RPC
    // rate-limits Workers egress at 25 req/s. Cloudflare refuses a secret
    // whose name collides with a var, so the keyed list has its own name.
    BASE_RPC_URLS: [
      ...list(env2.BASE_RPC_URLS_KEYED, []),
      ...list(env2.BASE_RPC_URLS, ["https://mainnet.base.org"])
    ].filter((u, i, a) => a.indexOf(u) === i),
    X402_PAYTO_ADDRESS: env2.X402_PAYTO_ADDRESS ?? "0x87392243E196FCa85702B74343a57973294b0e5E",
    EXERGY_HORIZON_DB: env2.EXERGY_HORIZON_DB
  });
  const persisted = await persistSnapshot(env2.EXERGY_HORIZON_DB, snapshot);
  const previous = await readDeliveredAlerts(env2.EXERGY_HORIZON_DB);
  const { deliver: toDeliver, skip } = selectAlertsToDeliver(
    snapshot.alerts,
    previous,
    Date.now()
  );
  const delivery = await deliverAlerts(env2, snapshot, persisted.alertIds, toDeliver);
  if (delivery.delivered) {
    await writeDeliveredAlerts(env2.EXERGY_HORIZON_DB, toDeliver, Date.now());
  }
  await forgetClearedAlerts(env2.EXERGY_HORIZON_DB, snapshot.alerts);
  await markSuppressedAlerts(env2.EXERGY_HORIZON_DB, snapshot, persisted.alertIds, skip);
  console.log(
    `[situation] ${snapshot.observedAt} regime=${snapshot.macro.regime}/${snapshot.macro.score} alerts=${snapshot.alerts.length} toDeliver=${toDeliver.length} skipped=${skip.length} delivered=${delivery.delivered}` + (delivery.error ? ` (${delivery.error})` : "")
  );
  return { snapshot, persisted, delivery, toDeliver, skip };
}
__name(executeSituationMonitor, "executeSituationMonitor");
app.post("/situation/run", async (c) => {
  const env2 = c.env;
  const result = await executeSituationMonitor(env2);
  return c.json({
    status: "ok",
    observedAt: result.snapshot.observedAt,
    macro: result.snapshot.macro,
    spreads: result.snapshot.spreads,
    settlement: result.snapshot.settlement,
    alerts: result.snapshot.alerts,
    sources: result.snapshot.sources,
    delivery: result.delivery,
    persisted: result.persisted,
    toDeliver: result.toDeliver.map((a) => a.fingerprint ?? a.title),
    skipped: result.skip.map((a) => a.fingerprint ?? a.title)
  });
});
app.get("/situation", async (c) => {
  const env2 = c.env;
  return c.json(await readLatest(env2.EXERGY_HORIZON_DB));
});
app.get("/situation/spreads", async (c) => {
  const env2 = c.env;
  const latest = await readLatest(env2.EXERGY_HORIZON_DB);
  return c.json({ spreads: latest.spreads ?? [] });
});
var src_default = {
  fetch: app.fetch,
  async scheduled(_event, env2, ctx) {
    ctx.waitUntil(
      (async () => {
        try {
          await executeSituationMonitor(env2);
        } catch (err) {
          console.error("[situation] scheduled run failed:", err);
        }
      })()
    );
  }
};
export {
  src_default as default
};
//# sourceMappingURL=index.js.map
