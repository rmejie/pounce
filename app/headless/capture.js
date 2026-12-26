// Screen capture without Electron. Frames and crops come from system tools,
// geometry from the same API the input driver uses, so the 0–1000 grid maps
// onto the space that move() expects on each platform.
const { execFile } = require("node:child_process");
const fs = require("node:fs/promises");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { linux } = require("../linux");

// A cancel stops the helper, so the files it writes can be removed.
function run(file, args, signal) {
  return new Promise((resolve, reject) => {
    execFile(
      file,
      args,
      {
        encoding: "buffer",
        timeout: 15000,
        maxBuffer: 64 * 1024 * 1024,
        signal,
      },
      (error, out) => {
        if (!error) return resolve(out);
        if (signal?.aborted) return reject(Error("Cancelled"));
        if (error.code === "ENOENT")
          return reject(Error("Install " + file + " to use screen capture."));
        reject(
          Error(file + " failed. Check your desktop session and permissions."),
        );
      },
    );
  });
}

// Setup such as a geometry lookup can outlast a cancel, so the request's
// signal is checked right before each capture helper starts.
const guard = (exec, signal) => (file, args) => {
  if (signal?.aborted) throw Error("Cancelled");
  return exec(file, args, signal);
};

const jpeg = (buffer) =>
  "data:image/jpeg;base64," + Buffer.from(buffer).toString("base64");
const png = (buffer) =>
  "data:image/png;base64," + Buffer.from(buffer).toString("base64");

// Same scaling as bar.js media(): longest side at most 1440 px.
function fit(width, height) {
  const scale = Math.min(1, 1440 / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

// Map a 0–1000 grid rectangle onto a width × height area, kept inside it.
function region({ x, y, w, h }, width, height) {
  const left = Math.min(width - 1, Math.max(0, Math.floor((width * x) / 1000)));
  const top = Math.min(
    height - 1,
    Math.max(0, Math.floor((height * y) / 1000)),
  );
  return {
    x: left,
    y: top,
    width: Math.max(1, Math.min(width - left, Math.floor((width * w) / 1000))),
    height: Math.max(
      1,
      Math.min(height - top, Math.floor((height * h) / 1000)),
    ),
  };
}

// A window ID in the backend's format, or null when no window has focus or
// the answer can't be read. Zero means no window on both backends.
const windowId = (value, format) =>
  format.test(value) && !/^(0x)?0+$/i.test(value) ? value : null;

function x11(exec, env) {
  if (env.WAYLAND_DISPLAY)
    throw Error("Screen capture requires Hyprland or an X11 session.");
  if (!env.DISPLAY) throw Error("No X11 display. Set DISPLAY to capture.");
  async function bounds() {
    const [width, height] = String(
      await exec("xdotool", ["getdisplaygeometry"]),
    )
      .trim()
      .split(/\s+/)
      .map(Number);
    if (!(width > 0 && height > 0)) throw Error("Cannot read the X11 screen.");
    return { x: 0, y: 0, width, height };
  }
  const grab = (r) => [
    "-loglevel",
    "error",
    "-f",
    "x11grab",
    // The desktop app's captures don't include the pointer either.
    "-draw_mouse",
    "0",
    "-video_size",
    r.width + "x" + r.height,
    "-i",
    env.DISPLAY + "+" + r.x + "," + r.y,
    "-frames:v",
    "1",
  ];
  return {
    bounds,
    // The focused window's ID, as a decimal X11 window ID.
    focus: async () =>
      windowId(
        String(await exec("xdotool", ["getactivewindow"])).trim(),
        /^\d+$/,
      ),
    async cursor() {
      const out = String(
        await exec("xdotool", ["getmouselocation", "--shell"]),
      );
      const x = Number(/^X=(-?\d+)$/m.exec(out)?.[1]),
        y = Number(/^Y=(-?\d+)$/m.exec(out)?.[1]);
      if (!Number.isFinite(x) || !Number.isFinite(y))
        throw Error("Cannot read the X11 pointer.");
      return { x, y };
    },
    async frame(signal) {
      const b = await bounds();
      const size = fit(b.width, b.height);
      // mjpeg q:v 5 is close to JPEG quality 78 in size and detail.
      return jpeg(
        await guard(exec, signal)("ffmpeg", [
          ...grab(b),
          "-vf",
          "scale=" + size.width + ":" + size.height,
          "-q:v",
          "5",
          "-f",
          "mjpeg",
          "-",
        ]),
      );
    },
    async crop(arg, signal) {
      const b = await bounds();
      return png(
        await guard(exec, signal)("ffmpeg", [
          ...grab(region(arg, b.width, b.height)),
          "-c:v",
          "png",
          "-f",
          "image2pipe",
          "-",
        ]),
      );
    },
  };
}

// grim works in logical layout coordinates, like hyprctl and the driver.
function hyprland(exec, env) {
  const driver = linux(env, exec);
  return {
    bounds: async () => {
      const { x, y, width, height } = await driver.monitor();
      return { x, y, width, height };
    },
    cursor: () => driver.cursor(),
    focus: async () =>
      windowId(
        String(
          JSON.parse(await exec("hyprctl", ["-j", "activewindow"])).address,
        ),
        /^0x[0-9a-f]+$/i,
      ),
    async frame(signal) {
      const m = await driver.monitor();
      const scale = Math.min(1, 1440 / Math.max(m.width, m.height));
      return jpeg(
        await guard(exec, signal)("grim", [
          "-o",
          m.name,
          "-s",
          String(scale),
          "-t",
          "jpeg",
          "-q",
          "78",
          "-",
        ]),
      );
    },
    async crop(arg, signal) {
      const m = await driver.monitor();
      const r = region(arg, m.width, m.height);
      const geometry =
        m.x + r.x + "," + (m.y + r.y) + " " + r.width + "x" + r.height;
      return png(
        await guard(exec, signal)("grim", [
          "-g",
          geometry,
          "-t",
          "png",
          "-l",
          "1",
          "-",
        ]),
      );
    },
  };
}

function quartz() {
  const ffi = require("koffi");
  const lib = ffi.load(
    "/System/Library/Frameworks/ApplicationServices.framework/ApplicationServices",
  );
  const point = ffi.struct("SkyCapturePoint", { x: "double", y: "double" });
  const rect = ffi.struct("SkyCaptureRect", { origin: point, size: point });
  const main = lib.func("uint32_t CGMainDisplayID()");
  const displayBounds = lib.func("CGDisplayBounds", rect, ["uint32_t"]);
  const create = lib.func("void *CGEventCreate(void *)");
  const location = lib.func("CGEventGetLocation", point, ["void *"]);
  const release = lib.func("void CFRelease(void *)");
  return {
    bounds() {
      const { origin, size } = displayBounds(main());
      return { x: origin.x, y: origin.y, width: size.x, height: size.y };
    },
    cursor() {
      const e = create(null);
      if (!e) throw Error("Cannot read the pointer.");
      try {
        return location(e);
      } finally {
        release(e);
      }
    },
  };
}

// The PNG header stores the pixel size at a fixed offset.
const pngSize = (b) => ({
  width: b.readUInt32BE(16),
  height: b.readUInt32BE(20),
});

async function scratch(work) {
  const dir = await fs.mkdtemp(path.join(tmpdir(), "pounce-capture-"));
  try {
    return await work((name) => path.join(dir, name));
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
}

// Bounds and pointer are CoreGraphics points, the space CGEventCreateMouseEvent
// uses in native.js. screencapture -R also takes points.
function mac(exec, cg) {
  const bounds = async () => {
    const b = cg.bounds();
    return {
      x: Math.round(b.x),
      y: Math.round(b.y),
      width: Math.round(b.width),
      height: Math.round(b.height),
    };
  };
  return {
    bounds,
    async cursor() {
      const { x, y } = cg.cursor();
      return { x: Math.round(x), y: Math.round(y) };
    },
    frame: (signal) =>
      scratch(async (file) => {
        await guard(exec, signal)("/usr/sbin/screencapture", [
          "-x",
          "-m",
          "-t",
          "png",
          file("s.png"),
        ]);
        const { width, height } = pngSize(await fs.readFile(file("s.png")));
        const resize = Math.max(width, height) > 1440 ? ["-Z", "1440"] : [];
        await guard(exec, signal)("/usr/bin/sips", [
          "-s",
          "format",
          "jpeg",
          "-s",
          "formatOptions",
          "78",
          ...resize,
          file("s.png"),
          "--out",
          file("s.jpg"),
        ]);
        return jpeg(await fs.readFile(file("s.jpg")));
      }),
    crop: (arg, signal) =>
      scratch(async (file) => {
        const b = await bounds();
        const r = region(arg, b.width, b.height);
        const rect = [b.x + r.x, b.y + r.y, r.width, r.height].join(",");
        await guard(exec, signal)("/usr/sbin/screencapture", [
          "-x",
          "-R",
          rect,
          "-t",
          "png",
          file("c.png"),
        ]);
        return png(await fs.readFile(file("c.png")));
      }),
  };
}

// Per-monitor DPI awareness makes SetCursorPos, GetCursorPos and the screen
// metrics all use physical pixels, the same space grab() copies from.
// If awareness was already fixed by a manifest the call fails harmlessly and
// these calls still agree with each other.
function user32() {
  const ffi = require("koffi");
  const lib = ffi.load("user32.dll");
  const aware = lib.func("int SetProcessDpiAwarenessContext(intptr_t)");
  const metric = lib.func("int GetSystemMetrics(int)");
  const point = ffi.struct("SkyCapturePOINT", { x: "int32_t", y: "int32_t" });
  const active = lib.func("intptr_t GetForegroundWindow()");
  const where = lib.func("int GetCursorPos(_Out_ SkyCapturePOINT *)");
  aware(-4);
  return {
    bounds: () => ({ x: 0, y: 0, width: metric(0), height: metric(1) }),
    cursor() {
      const p = {};
      if (!where(p)) throw Error("Windows could not read the pointer.");
      return p;
    },
    focus: () => String(active()),
    grab,
  };
}

// Copy part of the primary display and compress it, all in memory. GDI scales
// it and GDI+ writes the JPEG or PNG. Everything stays inside this process.
let gdi;
function grab({ x, y, width, height }, size, format) {
  gdi ??= loadGdi();
  const { ffi, user, dc, plus, stream } = gdi;
  const undo = [];
  const need = (value) => {
    if (!value)
      throw Error("Windows could not capture the screen. Check your session.");
    return value;
  };
  const ok = (status) => need(status === 0);
  try {
    const source = need(user.get(null));
    undo.push(() => user.release(null, source));
    const target = need(dc.create(source));
    undo.push(() => dc.remove(target));
    const bitmap = need(dc.bitmap(source, size.width, size.height));
    undo.push(() => dc.drop(bitmap));
    const old = need(dc.select(target, bitmap));
    // Average the pixels. The default drops whole lines of small text.
    dc.mode(target, 4);
    const copied = dc.copy(
      target,
      0,
      0,
      size.width,
      size.height,
      source,
      x,
      y,
      width,
      height,
      0x00cc0020,
    );
    dc.select(target, old);
    need(copied);
    const token = [0];
    ok(plus.start(token, { version: 1 }, null));
    undo.push(() => plus.stop(token[0]));
    const image = [null];
    ok(plus.wrap(bitmap, null, image));
    undo.push(() => plus.drop(image[0]));
    const memory = need(stream.create(null, 0));
    undo.push(() => {
      // Release is the third method of every COM object.
      const methods = ffi.decode(memory, "void *");
      const release = ffi.decode(methods, 2 * ffi.sizeof("void *"), "void *");
      ffi.decode(release, gdi.Release)(memory);
    });
    ok(
      plus.save(
        image[0],
        memory,
        guid(`557cf40${format === "png" ? 6 : 1}-1a04-11d3-9a73-0000f81ef32e`),
        format === "png"
          ? null
          : {
              count: 1,
              kind: guid("1d5be4b5-fa4a-452d-9cdd-5db35105e7eb"),
              values: 1,
              type: 4,
              quality: [78],
            },
      ),
    );
    const length = [0];
    ok(stream.size(memory, length));
    ok(stream.reset(memory));
    const bytes = Buffer.alloc(Number(need(length[0])));
    ok(stream.read(memory, bytes, bytes.length));
    return bytes;
  } finally {
    for (const step of undo.reverse()) step();
  }
}
// The first three parts of a GUID are stored with the lowest byte first.
function guid(text) {
  const bytes = Buffer.from(text.replaceAll("-", ""), "hex");
  bytes.subarray(0, 4).reverse();
  bytes.subarray(4, 6).reverse();
  bytes.subarray(6, 8).reverse();
  return bytes;
}
function loadGdi() {
  const ffi = require("koffi");
  const user32 = ffi.load("user32.dll");
  const gdi32 = ffi.load("gdi32.dll");
  const gdiplus = ffi.load("gdiplus.dll");
  const shlwapi = ffi.load("shlwapi.dll");
  ffi.struct("SkyGdiplusInput", {
    version: "uint32_t",
    callback: "void *",
    noThread: "int",
    noCodecs: "int",
  });
  ffi.struct("SkyJpegQuality", {
    count: "uint32_t",
    padding: "uint32_t",
    kind: ffi.array("uint8_t", 16),
    values: "uint32_t",
    type: "uint32_t",
    quality: "int32_t *",
  });
  return {
    ffi,
    Release: ffi.proto("uint32_t SkyRelease(void *)"),
    user: {
      get: user32.func("void *GetDC(void *)"),
      release: user32.func("int ReleaseDC(void *, void *)"),
    },
    dc: {
      create: gdi32.func("void *CreateCompatibleDC(void *)"),
      remove: gdi32.func("int DeleteDC(void *)"),
      bitmap: gdi32.func("void *CreateCompatibleBitmap(void *, int, int)"),
      select: gdi32.func("void *SelectObject(void *, void *)"),
      drop: gdi32.func("int DeleteObject(void *)"),
      mode: gdi32.func("int SetStretchBltMode(void *, int)"),
      copy: gdi32.func(
        "int StretchBlt(void *, int, int, int, int, void *, int, int, int, int, uint32_t)",
      ),
    },
    plus: {
      start: gdiplus.func(
        "int GdiplusStartup(_Out_ uintptr_t *, SkyGdiplusInput *, void *)",
      ),
      stop: gdiplus.func("void GdiplusShutdown(uintptr_t)"),
      wrap: gdiplus.func(
        "int GdipCreateBitmapFromHBITMAP(void *, void *, _Out_ void **)",
      ),
      drop: gdiplus.func("int GdipDisposeImage(void *)"),
      save: gdiplus.func(
        "int GdipSaveImageToStream(void *, void *, const uint8_t *, SkyJpegQuality *)",
      ),
    },
    stream: {
      create: shlwapi.func("void *SHCreateMemStream(void *, uint32_t)"),
      size: shlwapi.func("int IStream_Size(void *, _Out_ uint64_t *)"),
      reset: shlwapi.func("int IStream_Reset(void *)"),
      read: shlwapi.func("int IStream_Read(void *, _Out_ uint8_t *, uint32_t)"),
    },
  };
}

function windows(win) {
  const take = (area, size, format, signal) => {
    if (signal?.aborted) throw Error("Cancelled");
    return win.grab(area, size, format);
  };
  return {
    bounds: async () => win.bounds(),
    cursor: async () => {
      const { x, y } = win.cursor();
      return { x, y };
    },
    // The focused window's handle, as a decimal number.
    focus: async () => windowId(win.focus(), /^-?\d+$/),
    async frame(signal) {
      const b = win.bounds();
      return jpeg(take(b, fit(b.width, b.height), "jpeg", signal));
    },
    async crop(arg, signal) {
      if (![arg.x, arg.y, arg.w, arg.h].every(Number.isFinite))
        throw Error("Invalid crop region.");
      const b = win.bounds();
      const r = region(arg, b.width, b.height);
      return png(take(r, r, "png", signal));
    },
  };
}

function createScreen({
  platform = process.platform,
  env = process.env,
  exec = run,
  native,
} = {}) {
  if (platform === "darwin") return mac(exec, native || quartz());
  if (platform === "win32") return windows(native || user32());
  if (platform === "linux")
    return env.HYPRLAND_INSTANCE_SIGNATURE
      ? hyprland(exec, env)
      : x11(exec, env);
  throw Error("Screen capture is not supported on " + platform + ".");
}

module.exports = { createScreen, fit, region, run };
