(() => {
  (() => {
    /**
    * @license
    * Copyright 2010-2026 Three.js Authors
    * SPDX-License-Identifier: MIT
    */
    var Gh = 0, Ul = 1, zh = 2;
    var ur = 1, Xh = 2, gs = 3, di = 0, Ft = 1, _t = 2, Ii = 0, _s = 1, cn = 2, Ll = 3, Fl = 4, $h = 5;
    var wi = 100, Qh = 101, Wh = 102, Yh = 103, Zh = 104, Jh = 200, jh = 201, Kh = 202, qh = 203, Dl = 204, Nl = 205, eu = 206, tu = 207, nu = 208, iu = 209, su = 210, ru = 211, au = 212, ou = 213, lu = 214, Sa = 0, va = 1, Ma = 2, ts = 3, ya = 4, Ta = 5, ba = 6, Ea = 7, Ol = 0, cu = 1, hu = 2, Nn = 0, Hl = 1, Bl = 2, kl = 3, dr = 4, Vl = 5, Gl = 6, zl = 7;
    var Xl = 300, Kn = 301, fi = 302, Ci = 303, fr = 304, Ri = 1e3, Rn = 1001, Aa = 1002, ut = 1003, Za = 1004;
    var $l = 1005;
    var gt = 1006, uu = 1007;
    var Pi = 1008;
    var Qt = 1009, Ql = 1010, Wl = 1011, xs = 1012, Ja = 1013, Sn = 1014, qt = 1015, vn = 1016, ja = 1017, Ka = 1018, Ui = 1020, Yl = 35902, Zl = 35899, Jl = 1021, jl = 1022, Mn = 1023, In = 1026, On = 1027, qa = 1028, eo = 1029, pi = 1030, to = 1031;
    var no = 1033, pr = 33776, mr = 33777, gr = 33778, _r = 33779, io = 35840, so = 35841, ro = 35842, ao = 35843, oo = 36196, lo = 37492, co = 37496, ho = 37488, uo = 37489, xr = 37490, fo = 37491, po = 37808, mo = 37809, go = 37810, _o = 37811, xo = 37812, So = 37813, vo = 37814, Mo = 37815, yo = 37816, To = 37817, bo = 37818, Eo = 37819, Ao = 37820, Ro = 37821, Io = 36492, wo = 36494, Co = 36495, Po = 36283, Uo = 36284, Sr = 36285, Lo = 36286;
    var ks = 2300, Ra = 2301, ga = 2302, El = 2303, Al = 2400, Rl = 2401, Il = 2402;
    var du = 3200;
    var Fo = 0, fu = 1, qn = "", mt = "srgb", Vs = "srgb-linear", Gs = "linear", Je = "srgb";
    var _a = 7680;
    var pu = 519, mu = 512, gu = 513, _u = 514, Kl = 515, xu = 516, Su = 517, ql = 518, ec = 519, tc = 35044;
    var nc = "300 es", an = 2e3, ns = 2001;
    function Bd(i) {
      for (let e = i.length - 1; e >= 0; --e) if (i[e] >= 65535) return true;
      return false;
    }
    var kd = { Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array };
    typeof Float16Array < "u" && (kd.Float16Array = Float16Array);
    function Vd(i) {
      return ArrayBuffer.isView(i) && !(i instanceof DataView);
    }
    function is(i) {
      return document.createElementNS("http://www.w3.org/1999/xhtml", i);
    }
    function vu() {
      let i = is("canvas");
      return i.style.display = "block", i;
    }
    var ch = {}, ss = null;
    function zs(...i) {
      let e = "THREE." + i.shift();
      ss ? ss("log", e, ...i) : console.log(e, ...i);
    }
    function Mu(i) {
      let e = i[0];
      if (typeof e == "string" && e.startsWith("TSL:")) {
        let t = i[1];
        t && t.isStackTrace ? i[0] += " " + t.getLocation() : i[1] = 'Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.';
      }
      return i;
    }
    function Pe(...i) {
      i = Mu(i);
      let e = "THREE." + i.shift();
      if (ss) ss("warn", e, ...i);
      else {
        let t = i[0];
        t && t.isStackTrace ? console.warn(t.getError(e)) : console.warn(e, ...i);
      }
    }
    function Ie(...i) {
      i = Mu(i);
      let e = "THREE." + i.shift();
      if (ss) ss("error", e, ...i);
      else {
        let t = i[0];
        t && t.isStackTrace ? console.error(t.getError(e)) : console.error(e, ...i);
      }
    }
    function on(...i) {
      let e = i.join(" ");
      e in ch || (ch[e] = true, Pe(...i));
    }
    function yu(i, e, t) {
      return new Promise(function(n, s) {
        function r() {
          switch (i.clientWaitSync(e, i.SYNC_FLUSH_COMMANDS_BIT, 0)) {
            case i.WAIT_FAILED:
              s();
              break;
            case i.TIMEOUT_EXPIRED:
              setTimeout(r, t);
              break;
            default:
              n();
          }
        }
        setTimeout(r, t);
      });
    }
    var Tu = { [Sa]: Sa, [Ma]: ba, [ya]: ya, [ts]: Ta, [va]: va, [ba]: Ma, [Ea]: Ea, [Ta]: ts }, wn = class {
      addEventListener(e, t) {
        this._listeners === void 0 && (this._listeners = {});
        let n = this._listeners;
        n[e] === void 0 && (n[e] = []), n[e].indexOf(t) === -1 && n[e].push(t);
      }
      hasEventListener(e, t) {
        let n = this._listeners;
        return n === void 0 ? false : n[e] !== void 0 && n[e].indexOf(t) !== -1;
      }
      removeEventListener(e, t) {
        let n = this._listeners;
        if (n === void 0) return;
        let s = n[e];
        if (s !== void 0) {
          let r = s.indexOf(t);
          r !== -1 && s.splice(r, 1);
        }
      }
      dispatchEvent(e) {
        let t = this._listeners;
        if (t === void 0) return;
        let n = t[e.type];
        if (n !== void 0) {
          e.target = this;
          let s = n.slice(0);
          for (let r = 0, a = s.length; r < a; r++) s[r].call(this, e);
          e.target = null;
        }
      }
    }, Ot = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], hh = 1234567, Hs = Math.PI / 180, rs = 180 / Math.PI;
    function mi() {
      let i = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
      return (Ot[i & 255] + Ot[i >> 8 & 255] + Ot[i >> 16 & 255] + Ot[i >> 24 & 255] + "-" + Ot[e & 255] + Ot[e >> 8 & 255] + "-" + Ot[e >> 16 & 15 | 64] + Ot[e >> 24 & 255] + "-" + Ot[t & 63 | 128] + Ot[t >> 8 & 255] + "-" + Ot[t >> 16 & 255] + Ot[t >> 24 & 255] + Ot[n & 255] + Ot[n >> 8 & 255] + Ot[n >> 16 & 255] + Ot[n >> 24 & 255]).toLowerCase();
    }
    function ze(i, e, t) {
      return Math.max(e, Math.min(t, i));
    }
    function ic(i, e) {
      return (i % e + e) % e;
    }
    function Gd(i, e, t, n, s) {
      return n + (i - e) * (s - n) / (t - e);
    }
    function zd(i, e, t) {
      return i !== e ? (t - i) / (e - i) : 0;
    }
    function Bs(i, e, t) {
      return (1 - t) * i + t * e;
    }
    function Xd(i, e, t, n) {
      return Bs(i, e, 1 - Math.exp(-t * n));
    }
    function $d(i, e = 1) {
      return e - Math.abs(ic(i, e * 2) - e);
    }
    function Qd(i, e, t) {
      return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * (3 - 2 * i));
    }
    function Wd(i, e, t) {
      return i <= e ? 0 : i >= t ? 1 : (i = (i - e) / (t - e), i * i * i * (i * (i * 6 - 15) + 10));
    }
    function Yd(i, e) {
      return i + Math.floor(Math.random() * (e - i + 1));
    }
    function Zd(i, e) {
      return i + Math.random() * (e - i);
    }
    function Jd(i) {
      return i * (0.5 - Math.random());
    }
    function jd(i) {
      i !== void 0 && (hh = i);
      let e = hh += 1831565813;
      return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
    }
    function Kd(i) {
      return i * Hs;
    }
    function qd(i) {
      return i * rs;
    }
    function ef(i) {
      return i > 0 && Number.isInteger(i) && 2 ** Math.round(Math.log2(i)) === i;
    }
    function tf(i) {
      return Math.pow(2, Math.ceil(Math.log2(i)));
    }
    function vr(i) {
      return Math.pow(2, Math.floor(Math.log2(i)));
    }
    function nf(i, e, t, n, s) {
      let r = Math.cos, a = Math.sin, o = r(t / 2), l = a(t / 2), c = r((e + n) / 2), h = a((e + n) / 2), f = r((e - n) / 2), u = a((e - n) / 2), g = r((n - e) / 2), _ = a((n - e) / 2);
      switch (s) {
        case "XYX":
          i.set(o * h, l * f, l * u, o * c);
          break;
        case "YZY":
          i.set(l * u, o * h, l * f, o * c);
          break;
        case "ZXZ":
          i.set(l * f, l * u, o * h, o * c);
          break;
        case "XZX":
          i.set(o * h, l * _, l * g, o * c);
          break;
        case "YXY":
          i.set(l * g, o * h, l * _, o * c);
          break;
        case "ZYZ":
          i.set(l * _, l * g, o * h, o * c);
          break;
        default:
          Pe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: " + s);
      }
    }
    function Do(i) {
      switch (i.constructor) {
        case Uint32Array:
          return 4294967295;
        case Uint16Array:
          return 65535;
        case Uint8Array:
        case Uint8ClampedArray:
          return 255;
        case Int32Array:
          return 2147483647;
        case Int16Array:
          return 32767;
        case Int8Array:
          return 127;
        default:
          return;
      }
    }
    function sc(i, e) {
      if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
      let t = Do(e);
      if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
      return Math.max(i / t, -1);
    }
    function rc(i, e) {
      if (e.constructor === Float32Array || typeof Float16Array < "u" && e.constructor === Float16Array) return i;
      let t = Do(e);
      if (t === void 0) throw new Error("THREE.MathUtils: Invalid component type.");
      return Math.round(i * t);
    }
    var No = { DEG2RAD: Hs, RAD2DEG: rs, generateUUID: mi, clamp: ze, euclideanModulo: ic, mapLinear: Gd, inverseLerp: zd, lerp: Bs, damp: Xd, pingpong: $d, smoothstep: Qd, smootherstep: Wd, randInt: Yd, randFloat: Zd, randFloatSpread: Jd, seededRandom: jd, degToRad: Kd, radToDeg: qd, isPowerOfTwo: ef, ceilPowerOfTwo: tf, floorPowerOfTwo: vr, setQuaternionFromProperEuler: nf, normalize: rc, denormalize: sc }, Le = class {
      static {
        this.prototype.isVector2 = true;
      }
      constructor(e = 0, t = 0) {
        this.x = e, this.y = t;
      }
      get width() {
        return this.x;
      }
      set width(e) {
        this.x = e;
      }
      get height() {
        return this.y;
      }
      set height(e) {
        this.y = e;
      }
      set(e, t) {
        return this.x = e, this.y = t, this;
      }
      setScalar(e) {
        return this.x = e, this.y = e, this;
      }
      setX(e) {
        return this.x = e, this;
      }
      setY(e) {
        return this.y = e, this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          default:
            throw new Error("THREE.Vector2: index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          default:
            throw new Error("THREE.Vector2: index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y);
      }
      copy(e) {
        return this.x = e.x, this.y = e.y, this;
      }
      add(e) {
        return this.x += e.x, this.y += e.y, this;
      }
      addScalar(e) {
        return this.x += e, this.y += e, this;
      }
      addVectors(e, t) {
        return this.x = e.x + t.x, this.y = e.y + t.y, this;
      }
      addScaledVector(e, t) {
        return this.x += e.x * t, this.y += e.y * t, this;
      }
      sub(e) {
        return this.x -= e.x, this.y -= e.y, this;
      }
      subScalar(e) {
        return this.x -= e, this.y -= e, this;
      }
      subVectors(e, t) {
        return this.x = e.x - t.x, this.y = e.y - t.y, this;
      }
      multiply(e) {
        return this.x *= e.x, this.y *= e.y, this;
      }
      multiplyScalar(e) {
        return this.x *= e, this.y *= e, this;
      }
      divide(e) {
        return this.x /= e.x, this.y /= e.y, this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      applyMatrix3(e) {
        let t = this.x, n = this.y, s = e.elements;
        return this.x = s[0] * t + s[3] * n + s[6], this.y = s[1] * t + s[4] * n + s[7], this;
      }
      min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this;
      }
      max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this;
      }
      clamp(e, t) {
        return this.x = ze(this.x, e.x, t.x), this.y = ze(this.y, e.y, t.y), this;
      }
      clampScalar(e, t) {
        return this.x = ze(this.x, e, t), this.y = ze(this.y, e, t), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(ze(n, e, t));
      }
      floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
      }
      ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
      }
      round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
      }
      roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
      }
      negate() {
        return this.x = -this.x, this.y = -this.y, this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y;
      }
      cross(e) {
        return this.x * e.y - this.y * e.x;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      angle() {
        return Math.atan2(-this.y, -this.x) + Math.PI;
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(ze(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x, n = this.y - e.y;
        return t * t + n * n;
      }
      manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this;
      }
      lerpVectors(e, t, n) {
        return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this;
      }
      equals(e) {
        return e.x === this.x && e.y === this.y;
      }
      fromArray(e, t = 0) {
        return this.x = e[t], this.y = e[t + 1], this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this.x, e[t + 1] = this.y, e;
      }
      fromBufferAttribute(e, t) {
        return this.x = e.getX(t), this.y = e.getY(t), this;
      }
      rotateAround(e, t) {
        let n = Math.cos(t), s = Math.sin(t), r = this.x - e.x, a = this.y - e.y;
        return this.x = r * n - a * s + e.x, this.y = r * s + a * n + e.y, this;
      }
      random() {
        return this.x = Math.random(), this.y = Math.random(), this;
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y;
      }
    }, Cn = class {
      constructor(e = 0, t = 0, n = 0, s = 1) {
        this.isQuaternion = true, this._x = e, this._y = t, this._z = n, this._w = s;
      }
      static slerpFlat(e, t, n, s, r, a, o) {
        let l = n[s + 0], c = n[s + 1], h = n[s + 2], f = n[s + 3], u = r[a + 0], g = r[a + 1], _ = r[a + 2], M = r[a + 3];
        if (f !== M || l !== u || c !== g || h !== _) {
          let m = l * u + c * g + h * _ + f * M;
          m < 0 && (u = -u, g = -g, _ = -_, M = -M, m = -m);
          let p = 1 - o;
          if (m < 0.9995) {
            let b = Math.acos(m), w = Math.sin(b);
            p = Math.sin(p * b) / w, o = Math.sin(o * b) / w, l = l * p + u * o, c = c * p + g * o, h = h * p + _ * o, f = f * p + M * o;
          } else {
            l = l * p + u * o, c = c * p + g * o, h = h * p + _ * o, f = f * p + M * o;
            let b = 1 / Math.sqrt(l * l + c * c + h * h + f * f);
            l *= b, c *= b, h *= b, f *= b;
          }
        }
        e[t] = l, e[t + 1] = c, e[t + 2] = h, e[t + 3] = f;
      }
      static multiplyQuaternionsFlat(e, t, n, s, r, a) {
        let o = n[s], l = n[s + 1], c = n[s + 2], h = n[s + 3], f = r[a], u = r[a + 1], g = r[a + 2], _ = r[a + 3];
        return e[t] = o * _ + h * f + l * g - c * u, e[t + 1] = l * _ + h * u + c * f - o * g, e[t + 2] = c * _ + h * g + o * u - l * f, e[t + 3] = h * _ - o * f - l * u - c * g, e;
      }
      get x() {
        return this._x;
      }
      set x(e) {
        this._x = e, this._onChangeCallback();
      }
      get y() {
        return this._y;
      }
      set y(e) {
        this._y = e, this._onChangeCallback();
      }
      get z() {
        return this._z;
      }
      set z(e) {
        this._z = e, this._onChangeCallback();
      }
      get w() {
        return this._w;
      }
      set w(e) {
        this._w = e, this._onChangeCallback();
      }
      set(e, t, n, s) {
        return this._x = e, this._y = t, this._z = n, this._w = s, this._onChangeCallback(), this;
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._w);
      }
      copy(e) {
        return this._x = e.x, this._y = e.y, this._z = e.z, this._w = e.w, this._onChangeCallback(), this;
      }
      setFromEuler(e, t = true) {
        let n = e._x, s = e._y, r = e._z, a = e._order, o = Math.cos, l = Math.sin, c = o(n / 2), h = o(s / 2), f = o(r / 2), u = l(n / 2), g = l(s / 2), _ = l(r / 2);
        switch (a) {
          case "XYZ":
            this._x = u * h * f + c * g * _, this._y = c * g * f - u * h * _, this._z = c * h * _ + u * g * f, this._w = c * h * f - u * g * _;
            break;
          case "YXZ":
            this._x = u * h * f + c * g * _, this._y = c * g * f - u * h * _, this._z = c * h * _ - u * g * f, this._w = c * h * f + u * g * _;
            break;
          case "ZXY":
            this._x = u * h * f - c * g * _, this._y = c * g * f + u * h * _, this._z = c * h * _ + u * g * f, this._w = c * h * f - u * g * _;
            break;
          case "ZYX":
            this._x = u * h * f - c * g * _, this._y = c * g * f + u * h * _, this._z = c * h * _ - u * g * f, this._w = c * h * f + u * g * _;
            break;
          case "YZX":
            this._x = u * h * f + c * g * _, this._y = c * g * f + u * h * _, this._z = c * h * _ - u * g * f, this._w = c * h * f - u * g * _;
            break;
          case "XZY":
            this._x = u * h * f - c * g * _, this._y = c * g * f - u * h * _, this._z = c * h * _ + u * g * f, this._w = c * h * f + u * g * _;
            break;
          default:
            Pe("Quaternion: .setFromEuler() encountered an unknown order: " + a);
        }
        return t === true && this._onChangeCallback(), this;
      }
      setFromAxisAngle(e, t) {
        let n = t / 2, s = Math.sin(n);
        return this._x = e.x * s, this._y = e.y * s, this._z = e.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
      }
      setFromRotationMatrix(e) {
        let t = e.elements, n = t[0], s = t[4], r = t[8], a = t[1], o = t[5], l = t[9], c = t[2], h = t[6], f = t[10], u = n + o + f;
        if (u > 0) {
          let g = 0.5 / Math.sqrt(u + 1);
          this._w = 0.25 / g, this._x = (h - l) * g, this._y = (r - c) * g, this._z = (a - s) * g;
        } else if (n > o && n > f) {
          let g = 2 * Math.sqrt(1 + n - o - f);
          this._w = (h - l) / g, this._x = 0.25 * g, this._y = (s + a) / g, this._z = (r + c) / g;
        } else if (o > f) {
          let g = 2 * Math.sqrt(1 + o - n - f);
          this._w = (r - c) / g, this._x = (s + a) / g, this._y = 0.25 * g, this._z = (l + h) / g;
        } else {
          let g = 2 * Math.sqrt(1 + f - n - o);
          this._w = (a - s) / g, this._x = (r + c) / g, this._y = (l + h) / g, this._z = 0.25 * g;
        }
        return this._onChangeCallback(), this;
      }
      setFromUnitVectors(e, t) {
        let n = e.dot(t) + 1;
        return n < 1e-8 ? (n = 0, Math.abs(e.x) > Math.abs(e.z) ? (this._x = -e.y, this._y = e.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -e.z, this._z = e.y, this._w = n)) : (this._x = e.y * t.z - e.z * t.y, this._y = e.z * t.x - e.x * t.z, this._z = e.x * t.y - e.y * t.x, this._w = n), this.normalize();
      }
      angleTo(e) {
        return 2 * Math.acos(Math.abs(ze(this.dot(e), -1, 1)));
      }
      rotateTowards(e, t) {
        let n = this.angleTo(e);
        if (n === 0) return this;
        let s = Math.min(1, t / n);
        return this.slerp(e, s), this;
      }
      identity() {
        return this.set(0, 0, 0, 1);
      }
      invert() {
        return this.conjugate();
      }
      conjugate() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
      }
      dot(e) {
        return this._x * e._x + this._y * e._y + this._z * e._z + this._w * e._w;
      }
      lengthSq() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
      }
      normalize() {
        let e = this.length();
        return e === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (e = 1 / e, this._x = this._x * e, this._y = this._y * e, this._z = this._z * e, this._w = this._w * e), this._onChangeCallback(), this;
      }
      multiply(e) {
        return this.multiplyQuaternions(this, e);
      }
      premultiply(e) {
        return this.multiplyQuaternions(e, this);
      }
      multiplyQuaternions(e, t) {
        let n = e._x, s = e._y, r = e._z, a = e._w, o = t._x, l = t._y, c = t._z, h = t._w;
        return this._x = n * h + a * o + s * c - r * l, this._y = s * h + a * l + r * o - n * c, this._z = r * h + a * c + n * l - s * o, this._w = a * h - n * o - s * l - r * c, this._onChangeCallback(), this;
      }
      slerp(e, t) {
        let n = e._x, s = e._y, r = e._z, a = e._w, o = this.dot(e);
        o < 0 && (n = -n, s = -s, r = -r, a = -a, o = -o);
        let l = 1 - t;
        if (o < 0.9995) {
          let c = Math.acos(o), h = Math.sin(c);
          l = Math.sin(l * c) / h, t = Math.sin(t * c) / h, this._x = this._x * l + n * t, this._y = this._y * l + s * t, this._z = this._z * l + r * t, this._w = this._w * l + a * t, this._onChangeCallback();
        } else this._x = this._x * l + n * t, this._y = this._y * l + s * t, this._z = this._z * l + r * t, this._w = this._w * l + a * t, this.normalize();
        return this;
      }
      slerpQuaternions(e, t, n) {
        return this.copy(e).slerp(t, n);
      }
      random() {
        let e = 2 * Math.PI * Math.random(), t = 2 * Math.PI * Math.random(), n = Math.random(), s = Math.sqrt(1 - n), r = Math.sqrt(n);
        return this.set(s * Math.sin(e), s * Math.cos(e), r * Math.sin(t), r * Math.cos(t));
      }
      equals(e) {
        return e._x === this._x && e._y === this._y && e._z === this._z && e._w === this._w;
      }
      fromArray(e, t = 0) {
        return this._x = e[t], this._y = e[t + 1], this._z = e[t + 2], this._w = e[t + 3], this._onChangeCallback(), this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._w, e;
      }
      fromBufferAttribute(e, t) {
        return this._x = e.getX(t), this._y = e.getY(t), this._z = e.getZ(t), this._w = e.getW(t), this._onChangeCallback(), this;
      }
      toJSON() {
        return this.toArray();
      }
      _onChange(e) {
        return this._onChangeCallback = e, this;
      }
      _onChangeCallback() {
      }
      *[Symbol.iterator]() {
        yield this._x, yield this._y, yield this._z, yield this._w;
      }
    }, B = class {
      static {
        this.prototype.isVector3 = true;
      }
      constructor(e = 0, t = 0, n = 0) {
        this.x = e, this.y = t, this.z = n;
      }
      set(e, t, n) {
        return n === void 0 && (n = this.z), this.x = e, this.y = t, this.z = n, this;
      }
      setScalar(e) {
        return this.x = e, this.y = e, this.z = e, this;
      }
      setX(e) {
        return this.x = e, this;
      }
      setY(e) {
        return this.y = e, this;
      }
      setZ(e) {
        return this.z = e, this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          default:
            throw new Error("THREE.Vector3: index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          default:
            throw new Error("THREE.Vector3: index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z);
      }
      copy(e) {
        return this.x = e.x, this.y = e.y, this.z = e.z, this;
      }
      add(e) {
        return this.x += e.x, this.y += e.y, this.z += e.z, this;
      }
      addScalar(e) {
        return this.x += e, this.y += e, this.z += e, this;
      }
      addVectors(e, t) {
        return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this;
      }
      addScaledVector(e, t) {
        return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this;
      }
      sub(e) {
        return this.x -= e.x, this.y -= e.y, this.z -= e.z, this;
      }
      subScalar(e) {
        return this.x -= e, this.y -= e, this.z -= e, this;
      }
      subVectors(e, t) {
        return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this;
      }
      multiply(e) {
        return this.x *= e.x, this.y *= e.y, this.z *= e.z, this;
      }
      multiplyScalar(e) {
        return this.x *= e, this.y *= e, this.z *= e, this;
      }
      multiplyVectors(e, t) {
        return this.x = e.x * t.x, this.y = e.y * t.y, this.z = e.z * t.z, this;
      }
      applyEuler(e) {
        return this.applyQuaternion(uh.setFromEuler(e));
      }
      applyAxisAngle(e, t) {
        return this.applyQuaternion(uh.setFromAxisAngle(e, t));
      }
      applyMatrix3(e) {
        let t = this.x, n = this.y, s = this.z, r = e.elements;
        return this.x = r[0] * t + r[3] * n + r[6] * s, this.y = r[1] * t + r[4] * n + r[7] * s, this.z = r[2] * t + r[5] * n + r[8] * s, this;
      }
      applyNormalMatrix(e) {
        return this.applyMatrix3(e).normalize();
      }
      applyMatrix4(e) {
        let t = this.x, n = this.y, s = this.z, r = e.elements, a = 1 / (r[3] * t + r[7] * n + r[11] * s + r[15]);
        return this.x = (r[0] * t + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * t + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * t + r[6] * n + r[10] * s + r[14]) * a, this;
      }
      applyQuaternion(e) {
        let t = this.x, n = this.y, s = this.z, r = e.x, a = e.y, o = e.z, l = e.w, c = 2 * (a * s - o * n), h = 2 * (o * t - r * s), f = 2 * (r * n - a * t);
        return this.x = t + l * c + a * f - o * h, this.y = n + l * h + o * c - r * f, this.z = s + l * f + r * h - a * c, this;
      }
      project(e) {
        return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix);
      }
      unproject(e) {
        return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld);
      }
      transformDirection(e) {
        let t = this.x, n = this.y, s = this.z, r = e.elements;
        return this.x = r[0] * t + r[4] * n + r[8] * s, this.y = r[1] * t + r[5] * n + r[9] * s, this.z = r[2] * t + r[6] * n + r[10] * s, this.normalize();
      }
      divide(e) {
        return this.x /= e.x, this.y /= e.y, this.z /= e.z, this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this;
      }
      max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this;
      }
      clamp(e, t) {
        return this.x = ze(this.x, e.x, t.x), this.y = ze(this.y, e.y, t.y), this.z = ze(this.z, e.z, t.z), this;
      }
      clampScalar(e, t) {
        return this.x = ze(this.x, e, t), this.y = ze(this.y, e, t), this.z = ze(this.z, e, t), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(ze(n, e, t));
      }
      floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
      }
      ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
      }
      round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
      }
      roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
      }
      negate() {
        return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this;
      }
      lerpVectors(e, t, n) {
        return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this;
      }
      cross(e) {
        return this.crossVectors(this, e);
      }
      crossVectors(e, t) {
        let n = e.x, s = e.y, r = e.z, a = t.x, o = t.y, l = t.z;
        return this.x = s * l - r * o, this.y = r * a - n * l, this.z = n * o - s * a, this;
      }
      projectOnVector(e) {
        let t = e.lengthSq();
        if (t === 0) return this.set(0, 0, 0);
        let n = e.dot(this) / t;
        return this.copy(e).multiplyScalar(n);
      }
      projectOnPlane(e) {
        return nl.copy(this).projectOnVector(e), this.sub(nl);
      }
      reflect(e) {
        return this.sub(nl.copy(e).multiplyScalar(2 * this.dot(e)));
      }
      angleTo(e) {
        let t = Math.sqrt(this.lengthSq() * e.lengthSq());
        if (t === 0) return Math.PI / 2;
        let n = this.dot(e) / t;
        return Math.acos(ze(n, -1, 1));
      }
      distanceTo(e) {
        return Math.sqrt(this.distanceToSquared(e));
      }
      distanceToSquared(e) {
        let t = this.x - e.x, n = this.y - e.y, s = this.z - e.z;
        return t * t + n * n + s * s;
      }
      manhattanDistanceTo(e) {
        return Math.abs(this.x - e.x) + Math.abs(this.y - e.y) + Math.abs(this.z - e.z);
      }
      setFromSpherical(e) {
        return this.setFromSphericalCoords(e.radius, e.phi, e.theta);
      }
      setFromSphericalCoords(e, t, n) {
        let s = Math.sin(t) * e;
        return this.x = s * Math.sin(n), this.y = Math.cos(t) * e, this.z = s * Math.cos(n), this;
      }
      setFromCylindrical(e) {
        return this.setFromCylindricalCoords(e.radius, e.theta, e.y);
      }
      setFromCylindricalCoords(e, t, n) {
        return this.x = e * Math.sin(t), this.y = n, this.z = e * Math.cos(t), this;
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return this.x = t[12], this.y = t[13], this.z = t[14], this;
      }
      setFromMatrixScale(e) {
        let t = this.setFromMatrixColumn(e, 0).length(), n = this.setFromMatrixColumn(e, 1).length(), s = this.setFromMatrixColumn(e, 2).length();
        return this.x = t, this.y = n, this.z = s, this;
      }
      setFromMatrixColumn(e, t) {
        return this.fromArray(e.elements, t * 4);
      }
      setFromMatrix3Column(e, t) {
        return this.fromArray(e.elements, t * 3);
      }
      setFromEuler(e) {
        return this.x = e._x, this.y = e._y, this.z = e._z, this;
      }
      setFromColor(e) {
        return this.x = e.r, this.y = e.g, this.z = e.b, this;
      }
      equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z;
      }
      fromArray(e, t = 0) {
        return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e;
      }
      fromBufferAttribute(e, t) {
        return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this;
      }
      random() {
        return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
      }
      randomDirection() {
        let e = Math.random() * Math.PI * 2, t = Math.random() * 2 - 1, n = Math.sqrt(1 - t * t);
        return this.x = n * Math.cos(e), this.y = t, this.z = n * Math.sin(e), this;
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z;
      }
    }, nl = new B(), uh = new Cn(), De = class {
      static {
        this.prototype.isMatrix3 = true;
      }
      constructor(e, t, n, s, r, a, o, l, c) {
        this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c);
      }
      set(e, t, n, s, r, a, o, l, c) {
        let h = this.elements;
        return h[0] = e, h[1] = s, h[2] = o, h[3] = t, h[4] = r, h[5] = l, h[6] = n, h[7] = a, h[8] = c, this;
      }
      identity() {
        return this.set(1, 0, 0, 0, 1, 0, 0, 0, 1), this;
      }
      copy(e) {
        let t = this.elements, n = e.elements;
        return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], this;
      }
      extractBasis(e, t, n) {
        return e.setFromMatrix3Column(this, 0), t.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
      }
      setFromMatrix4(e) {
        let t = e.elements;
        return this.set(t[0], t[4], t[8], t[1], t[5], t[9], t[2], t[6], t[10]), this;
      }
      multiply(e) {
        return this.multiplyMatrices(this, e);
      }
      premultiply(e) {
        return this.multiplyMatrices(e, this);
      }
      multiplyMatrices(e, t) {
        let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[3], l = n[6], c = n[1], h = n[4], f = n[7], u = n[2], g = n[5], _ = n[8], M = s[0], m = s[3], p = s[6], b = s[1], w = s[4], E = s[7], A = s[2], y = s[5], d = s[8];
        return r[0] = a * M + o * b + l * A, r[3] = a * m + o * w + l * y, r[6] = a * p + o * E + l * d, r[1] = c * M + h * b + f * A, r[4] = c * m + h * w + f * y, r[7] = c * p + h * E + f * d, r[2] = u * M + g * b + _ * A, r[5] = u * m + g * w + _ * y, r[8] = u * p + g * E + _ * d, this;
      }
      multiplyScalar(e) {
        let t = this.elements;
        return t[0] *= e, t[3] *= e, t[6] *= e, t[1] *= e, t[4] *= e, t[7] *= e, t[2] *= e, t[5] *= e, t[8] *= e, this;
      }
      determinant() {
        let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8];
        return t * a * h - t * o * c - n * r * h + n * o * l + s * r * c - s * a * l;
      }
      invert() {
        let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], f = h * a - o * c, u = o * l - h * r, g = c * r - a * l, _ = t * f + n * u + s * g;
        if (_ === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
        let M = 1 / _;
        return e[0] = f * M, e[1] = (s * c - h * n) * M, e[2] = (o * n - s * a) * M, e[3] = u * M, e[4] = (h * t - s * l) * M, e[5] = (s * r - o * t) * M, e[6] = g * M, e[7] = (n * l - c * t) * M, e[8] = (a * t - n * r) * M, this;
      }
      transpose() {
        let e, t = this.elements;
        return e = t[1], t[1] = t[3], t[3] = e, e = t[2], t[2] = t[6], t[6] = e, e = t[5], t[5] = t[7], t[7] = e, this;
      }
      getNormalMatrix(e) {
        return this.setFromMatrix4(e).invert().transpose();
      }
      transposeIntoArray(e) {
        let t = this.elements;
        return e[0] = t[0], e[1] = t[3], e[2] = t[6], e[3] = t[1], e[4] = t[4], e[5] = t[7], e[6] = t[2], e[7] = t[5], e[8] = t[8], this;
      }
      setUvTransform(e, t, n, s, r, a, o) {
        let l = Math.cos(r), c = Math.sin(r);
        return this.set(n * l, n * c, -n * (l * a + c * o) + a + e, -s * c, s * l, -s * (-c * a + l * o) + o + t, 0, 0, 1), this;
      }
      scale(e, t) {
        return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."), this.premultiply(il.makeScale(e, t)), this;
      }
      rotate(e) {
        return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."), this.premultiply(il.makeRotation(-e)), this;
      }
      translate(e, t) {
        return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."), this.premultiply(il.makeTranslation(e, t)), this;
      }
      makeTranslation(e, t) {
        return e.isVector2 ? this.set(1, 0, e.x, 0, 1, e.y, 0, 0, 1) : this.set(1, 0, e, 0, 1, t, 0, 0, 1), this;
      }
      makeRotation(e) {
        let t = Math.cos(e), n = Math.sin(e);
        return this.set(t, -n, 0, n, t, 0, 0, 0, 1), this;
      }
      makeScale(e, t) {
        return this.set(e, 0, 0, 0, t, 0, 0, 0, 1), this;
      }
      equals(e) {
        let t = this.elements, n = e.elements;
        for (let s = 0; s < 9; s++) if (t[s] !== n[s]) return false;
        return true;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 9; n++) this.elements[n] = e[n + t];
        return this;
      }
      toArray(e = [], t = 0) {
        let n = this.elements;
        return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e;
      }
      clone() {
        return new this.constructor().fromArray(this.elements);
      }
    }, il = new De(), dh = new De().set(0.4123908, 0.3575843, 0.1804808, 0.212639, 0.7151687, 0.0721923, 0.0193308, 0.1191948, 0.9505322), fh = new De().set(3.2409699, -1.5373832, -0.4986108, -0.9692436, 1.8759675, 0.0415551, 0.0556301, -0.203977, 1.0569715);
    function sf() {
      let i = { enabled: true, workingColorSpace: Vs, spaces: {}, convert: function(s, r, a) {
        return this.enabled === false || r === a || !r || !a || (this.spaces[r].transfer === Je && (s.r = Wn(s.r), s.g = Wn(s.g), s.b = Wn(s.b)), this.spaces[r].primaries !== this.spaces[a].primaries && (s.applyMatrix3(this.spaces[r].toXYZ), s.applyMatrix3(this.spaces[a].fromXYZ)), this.spaces[a].transfer === Je && (s.r = es(s.r), s.g = es(s.g), s.b = es(s.b))), s;
      }, workingToColorSpace: function(s, r) {
        return this.convert(s, this.workingColorSpace, r);
      }, colorSpaceToWorking: function(s, r) {
        return this.convert(s, r, this.workingColorSpace);
      }, getPrimaries: function(s) {
        return this.spaces[s].primaries;
      }, getTransfer: function(s) {
        return s === qn ? Gs : this.spaces[s].transfer;
      }, getToneMappingMode: function(s) {
        return this.spaces[s].outputColorSpaceConfig.toneMappingMode || "standard";
      }, getLuminanceCoefficients: function(s, r = this.workingColorSpace) {
        return s.fromArray(this.spaces[r].luminanceCoefficients);
      }, define: function(s) {
        Object.assign(this.spaces, s);
      }, _getMatrix: function(s, r, a) {
        return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ);
      }, _getDrawingBufferColorSpace: function(s) {
        return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace;
      }, _getUnpackColorSpace: function(s = this.workingColorSpace) {
        return this.spaces[s].workingColorSpaceConfig.unpackColorSpace;
      } }, e = [0.64, 0.33, 0.3, 0.6, 0.15, 0.06], t = [0.2126, 0.7152, 0.0722], n = [0.3127, 0.329];
      return i.define({ [Vs]: { primaries: e, whitePoint: n, transfer: Gs, toXYZ: dh, fromXYZ: fh, luminanceCoefficients: t, workingColorSpaceConfig: { unpackColorSpace: mt }, outputColorSpaceConfig: { drawingBufferColorSpace: mt } }, [mt]: { primaries: e, whitePoint: n, transfer: Je, toXYZ: dh, fromXYZ: fh, luminanceCoefficients: t, outputColorSpaceConfig: { drawingBufferColorSpace: mt } } }), i;
    }
    var Qe = sf();
    function Wn(i) {
      return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
    }
    function es(i) {
      return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
    }
    var Di, Ia = class {
      static getDataURL(e, t = "image/png") {
        if (/^data:/i.test(e.src) || typeof HTMLCanvasElement > "u") return e.src;
        let n;
        if (e instanceof HTMLCanvasElement) n = e;
        else {
          Di === void 0 && (Di = is("canvas")), Di.width = e.width, Di.height = e.height;
          let s = Di.getContext("2d");
          e instanceof ImageData ? s.putImageData(e, 0, 0) : s.drawImage(e, 0, 0, e.width, e.height), n = Di;
        }
        return n.toDataURL(t);
      }
      static sRGBToLinear(e) {
        if (typeof HTMLImageElement < "u" && e instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && e instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && e instanceof ImageBitmap) {
          let t = is("canvas");
          t.width = e.width, t.height = e.height;
          let n = t.getContext("2d");
          n.drawImage(e, 0, 0, e.width, e.height);
          let s = n.getImageData(0, 0, e.width, e.height), r = s.data;
          for (let a = 0; a < r.length; a++) r[a] = Wn(r[a] / 255) * 255;
          return n.putImageData(s, 0, 0), t;
        } else if (e.data) {
          let t = e.data.slice(0);
          for (let n = 0; n < t.length; n++) t instanceof Uint8Array || t instanceof Uint8ClampedArray ? t[n] = Math.floor(Wn(t[n] / 255) * 255) : t[n] = Wn(t[n]);
          return { data: t, width: e.width, height: e.height };
        } else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), e;
      }
    }, rf = 0, as = class {
      constructor(e = null) {
        this.isTextureSource = true, Object.defineProperty(this, "id", { value: rf++ }), this.uuid = mi(), this.data = e, this.dataReady = true, this.version = 0;
      }
      getSize(e) {
        let t = this.data;
        return typeof HTMLVideoElement < "u" && t instanceof HTMLVideoElement ? e.set(t.videoWidth, t.videoHeight, 0) : typeof VideoFrame < "u" && t instanceof VideoFrame ? e.set(t.displayWidth, t.displayHeight, 0) : t !== null ? e.set(t.width || 0, t.height || 0, t.depth || 0) : e.set(0, 0, 0), e;
      }
      set needsUpdate(e) {
        e === true && this.version++;
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        if (!t && e.images[this.uuid] !== void 0) return e.images[this.uuid];
        let n = { uuid: this.uuid, url: "" }, s = this.data;
        if (s !== null) {
          let r;
          if (Array.isArray(s)) {
            r = [];
            for (let a = 0, o = s.length; a < o; a++) s[a].isDataTexture ? r.push(sl(s[a].image)) : r.push(sl(s[a]));
          } else r = sl(s);
          n.url = r;
        }
        return t || (e.images[this.uuid] = n), n;
      }
    };
    function sl(i) {
      return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? Ia.getDataURL(i) : i.data ? { data: Array.from(i.data), width: i.width, height: i.height, type: i.data.constructor.name } : (Pe("Texture: Unable to serialize Texture."), {});
    }
    var af = 0, rl = new B(), Pt = class i extends wn {
      constructor(e = i.DEFAULT_IMAGE, t = i.DEFAULT_MAPPING, n = Rn, s = Rn, r = gt, a = Pi, o = Mn, l = Qt, c = i.DEFAULT_ANISOTROPY, h = qn) {
        super(), this.isTexture = true, Object.defineProperty(this, "id", { value: af++ }), this.uuid = mi(), this.name = "", this.source = new as(e), this.mipmaps = [], this.mapping = t, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = c, this.format = o, this.internalFormat = null, this.type = l, this.offset = new Le(0, 0), this.repeat = new Le(1, 1), this.center = new Le(0, 0), this.rotation = 0, this.matrixAutoUpdate = true, this.matrix = new De(), this.generateMipmaps = true, this.mipmapsAutoUpdate = true, this.premultiplyAlpha = false, this.flipY = true, this.unpackAlignment = 4, this.colorSpace = h, this.userData = {}, this.updateRanges = [], this.version = 0, this.onUpdate = null, this.renderTarget = null, this.isRenderTargetTexture = false, this.isArrayTexture = !!(e && e.depth && e.depth > 1), this.pmremVersion = 0, this.isPMREMTexture = false, this.normalized = false;
      }
      get width() {
        return this.source.getSize(rl).x;
      }
      get height() {
        return this.source.getSize(rl).y;
      }
      get depth() {
        return this.source.getSize(rl).z;
      }
      get image() {
        return this.source.data;
      }
      set image(e) {
        this.source.data = e;
      }
      updateMatrix() {
        this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return this.name = e.name, this.source = e.source, this.mipmaps = e.mipmaps.slice(0), this.mapping = e.mapping, this.channel = e.channel, this.wrapS = e.wrapS, this.wrapT = e.wrapT, this.magFilter = e.magFilter, this.minFilter = e.minFilter, this.anisotropy = e.anisotropy, this.format = e.format, this.internalFormat = e.internalFormat, this.type = e.type, this.normalized = e.normalized, this.offset.copy(e.offset), this.repeat.copy(e.repeat), this.center.copy(e.center), this.rotation = e.rotation, this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrix.copy(e.matrix), this.generateMipmaps = e.generateMipmaps, this.mipmapsAutoUpdate = e.mipmapsAutoUpdate, this.premultiplyAlpha = e.premultiplyAlpha, this.flipY = e.flipY, this.unpackAlignment = e.unpackAlignment, this.colorSpace = e.colorSpace, this.renderTarget = e.renderTarget, this.isRenderTargetTexture = e.isRenderTargetTexture, this.isPMREMTexture = e.isPMREMTexture, this.isArrayTexture = e.isArrayTexture, this.userData = JSON.parse(JSON.stringify(e.userData)), this.needsUpdate = true, this;
      }
      setValues(e) {
        for (let t in e) {
          let n = e[t];
          if (n === void 0) {
            Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);
            continue;
          }
          let s = this[t];
          if (s === void 0) {
            Pe(`Texture.setValues(): property '${t}' does not exist.`);
            continue;
          }
          s && n && s.isVector2 && n.isVector2 || s && n && s.isVector3 && n.isVector3 || s && n && s.isMatrix3 && n.isMatrix3 ? s.copy(n) : this[t] = n;
        }
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        if (!t && e.textures[this.uuid] !== void 0) return e.textures[this.uuid];
        let n = { metadata: { version: 4.7, type: "Texture", generator: "Texture.toJSON" }, uuid: this.uuid, name: this.name, image: this.source.toJSON(e).uuid, mapping: this.mapping, channel: this.channel, repeat: [this.repeat.x, this.repeat.y], offset: [this.offset.x, this.offset.y], center: [this.center.x, this.center.y], rotation: this.rotation, wrap: [this.wrapS, this.wrapT], format: this.format, internalFormat: this.internalFormat, type: this.type, normalized: this.normalized, colorSpace: this.colorSpace, minFilter: this.minFilter, magFilter: this.magFilter, anisotropy: this.anisotropy, flipY: this.flipY, generateMipmaps: this.generateMipmaps, mipmapsAutoUpdate: this.mipmapsAutoUpdate, premultiplyAlpha: this.premultiplyAlpha, unpackAlignment: this.unpackAlignment };
        return Object.keys(this.userData).length > 0 && (n.userData = this.userData), t || (e.textures[this.uuid] = n), n;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      transformUv(e) {
        if (this.mapping !== Xl) return e;
        if (e.applyMatrix3(this.matrix), e.x < 0 || e.x > 1) switch (this.wrapS) {
          case Ri:
            e.x = e.x - Math.floor(e.x);
            break;
          case Rn:
            e.x = e.x < 0 ? 0 : 1;
            break;
          case Aa:
            Math.abs(Math.floor(e.x) % 2) === 1 ? e.x = Math.ceil(e.x) - e.x : e.x = e.x - Math.floor(e.x);
            break;
        }
        if (e.y < 0 || e.y > 1) switch (this.wrapT) {
          case Ri:
            e.y = e.y - Math.floor(e.y);
            break;
          case Rn:
            e.y = e.y < 0 ? 0 : 1;
            break;
          case Aa:
            Math.abs(Math.floor(e.y) % 2) === 1 ? e.y = Math.ceil(e.y) - e.y : e.y = e.y - Math.floor(e.y);
            break;
        }
        return this.flipY && (e.y = 1 - e.y), e;
      }
      set needsUpdate(e) {
        e === true && (this.version++, this.source.needsUpdate = true);
      }
      set needsPMREMUpdate(e) {
        e === true && this.pmremVersion++;
      }
    };
    Pt.DEFAULT_IMAGE = null;
    Pt.DEFAULT_MAPPING = Xl;
    Pt.DEFAULT_ANISOTROPY = 1;
    var st = class {
      static {
        this.prototype.isVector4 = true;
      }
      constructor(e = 0, t = 0, n = 0, s = 1) {
        this.x = e, this.y = t, this.z = n, this.w = s;
      }
      get width() {
        return this.z;
      }
      set width(e) {
        this.z = e;
      }
      get height() {
        return this.w;
      }
      set height(e) {
        this.w = e;
      }
      set(e, t, n, s) {
        return this.x = e, this.y = t, this.z = n, this.w = s, this;
      }
      setScalar(e) {
        return this.x = e, this.y = e, this.z = e, this.w = e, this;
      }
      setX(e) {
        return this.x = e, this;
      }
      setY(e) {
        return this.y = e, this;
      }
      setZ(e) {
        return this.z = e, this;
      }
      setW(e) {
        return this.w = e, this;
      }
      setComponent(e, t) {
        switch (e) {
          case 0:
            this.x = t;
            break;
          case 1:
            this.y = t;
            break;
          case 2:
            this.z = t;
            break;
          case 3:
            this.w = t;
            break;
          default:
            throw new Error("THREE.Vector4: index is out of range: " + e);
        }
        return this;
      }
      getComponent(e) {
        switch (e) {
          case 0:
            return this.x;
          case 1:
            return this.y;
          case 2:
            return this.z;
          case 3:
            return this.w;
          default:
            throw new Error("THREE.Vector4: index is out of range: " + e);
        }
      }
      clone() {
        return new this.constructor(this.x, this.y, this.z, this.w);
      }
      copy(e) {
        return this.x = e.x, this.y = e.y, this.z = e.z, this.w = e.w !== void 0 ? e.w : 1, this;
      }
      add(e) {
        return this.x += e.x, this.y += e.y, this.z += e.z, this.w += e.w, this;
      }
      addScalar(e) {
        return this.x += e, this.y += e, this.z += e, this.w += e, this;
      }
      addVectors(e, t) {
        return this.x = e.x + t.x, this.y = e.y + t.y, this.z = e.z + t.z, this.w = e.w + t.w, this;
      }
      addScaledVector(e, t) {
        return this.x += e.x * t, this.y += e.y * t, this.z += e.z * t, this.w += e.w * t, this;
      }
      sub(e) {
        return this.x -= e.x, this.y -= e.y, this.z -= e.z, this.w -= e.w, this;
      }
      subScalar(e) {
        return this.x -= e, this.y -= e, this.z -= e, this.w -= e, this;
      }
      subVectors(e, t) {
        return this.x = e.x - t.x, this.y = e.y - t.y, this.z = e.z - t.z, this.w = e.w - t.w, this;
      }
      multiply(e) {
        return this.x *= e.x, this.y *= e.y, this.z *= e.z, this.w *= e.w, this;
      }
      multiplyScalar(e) {
        return this.x *= e, this.y *= e, this.z *= e, this.w *= e, this;
      }
      applyMatrix4(e) {
        let t = this.x, n = this.y, s = this.z, r = this.w, a = e.elements;
        return this.x = a[0] * t + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * t + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * t + a[6] * n + a[10] * s + a[14] * r, this.w = a[3] * t + a[7] * n + a[11] * s + a[15] * r, this;
      }
      divide(e) {
        return this.x /= e.x, this.y /= e.y, this.z /= e.z, this.w /= e.w, this;
      }
      divideScalar(e) {
        return this.multiplyScalar(1 / e);
      }
      setAxisAngleFromQuaternion(e) {
        let t = ze(e.w, -1, 1);
        this.w = 2 * Math.acos(t);
        let n = Math.sqrt(1 - t * t);
        return n < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = e.x / n, this.y = e.y / n, this.z = e.z / n), this;
      }
      setAxisAngleFromRotationMatrix(e) {
        let t, n, s, r, l = e.elements, c = l[0], h = l[4], f = l[8], u = l[1], g = l[5], _ = l[9], M = l[2], m = l[6], p = l[10];
        if (Math.abs(h - u) < 0.01 && Math.abs(f - M) < 0.01 && Math.abs(_ - m) < 0.01) {
          if (Math.abs(h + u) < 0.1 && Math.abs(f + M) < 0.1 && Math.abs(_ + m) < 0.1 && Math.abs(c + g + p - 3) < 0.1) return this.set(1, 0, 0, 0), this;
          t = Math.PI;
          let w = (c + 1) / 2, E = (g + 1) / 2, A = (p + 1) / 2, y = (h + u) / 4, d = (f + M) / 4, v = (_ + m) / 4;
          return w > E && w > A ? w < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(w), s = y / n, r = d / n) : E > A ? E < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(E), n = y / s, r = v / s) : A < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(A), n = d / r, s = v / r), this.set(n, s, r, t), this;
        }
        let b = Math.sqrt((m - _) * (m - _) + (f - M) * (f - M) + (u - h) * (u - h));
        return Math.abs(b) < 1e-3 && (b = 1), this.x = (m - _) / b, this.y = (f - M) / b, this.z = (u - h) / b, this.w = Math.acos((c + g + p - 1) / 2), this;
      }
      setFromMatrixPosition(e) {
        let t = e.elements;
        return this.x = t[12], this.y = t[13], this.z = t[14], this.w = t[15], this;
      }
      min(e) {
        return this.x = Math.min(this.x, e.x), this.y = Math.min(this.y, e.y), this.z = Math.min(this.z, e.z), this.w = Math.min(this.w, e.w), this;
      }
      max(e) {
        return this.x = Math.max(this.x, e.x), this.y = Math.max(this.y, e.y), this.z = Math.max(this.z, e.z), this.w = Math.max(this.w, e.w), this;
      }
      clamp(e, t) {
        return this.x = ze(this.x, e.x, t.x), this.y = ze(this.y, e.y, t.y), this.z = ze(this.z, e.z, t.z), this.w = ze(this.w, e.w, t.w), this;
      }
      clampScalar(e, t) {
        return this.x = ze(this.x, e, t), this.y = ze(this.y, e, t), this.z = ze(this.z, e, t), this.w = ze(this.w, e, t), this;
      }
      clampLength(e, t) {
        let n = this.length();
        return this.divideScalar(n || 1).multiplyScalar(ze(n, e, t));
      }
      floor() {
        return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
      }
      ceil() {
        return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
      }
      round() {
        return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
      }
      roundToZero() {
        return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
      }
      negate() {
        return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
      }
      dot(e) {
        return this.x * e.x + this.y * e.y + this.z * e.z + this.w * e.w;
      }
      lengthSq() {
        return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
      }
      manhattanLength() {
        return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
      }
      normalize() {
        return this.divideScalar(this.length() || 1);
      }
      setLength(e) {
        return this.normalize().multiplyScalar(e);
      }
      lerp(e, t) {
        return this.x += (e.x - this.x) * t, this.y += (e.y - this.y) * t, this.z += (e.z - this.z) * t, this.w += (e.w - this.w) * t, this;
      }
      lerpVectors(e, t, n) {
        return this.x = e.x + (t.x - e.x) * n, this.y = e.y + (t.y - e.y) * n, this.z = e.z + (t.z - e.z) * n, this.w = e.w + (t.w - e.w) * n, this;
      }
      equals(e) {
        return e.x === this.x && e.y === this.y && e.z === this.z && e.w === this.w;
      }
      fromArray(e, t = 0) {
        return this.x = e[t], this.y = e[t + 1], this.z = e[t + 2], this.w = e[t + 3], this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this.x, e[t + 1] = this.y, e[t + 2] = this.z, e[t + 3] = this.w, e;
      }
      fromBufferAttribute(e, t) {
        return this.x = e.getX(t), this.y = e.getY(t), this.z = e.getZ(t), this.w = e.getW(t), this;
      }
      random() {
        return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
      }
      *[Symbol.iterator]() {
        yield this.x, yield this.y, yield this.z, yield this.w;
      }
    }, wa = class extends wn {
      constructor(e = 1, t = 1, n = {}) {
        super(), n = Object.assign({ generateMipmaps: false, internalFormat: null, minFilter: gt, depthBuffer: true, stencilBuffer: false, resolveColorBuffer: true, resolveDepthBuffer: true, resolveStencilBuffer: true, storeMultisampledColorBuffer: true, storeMultisampledDepthBuffer: true, storeMultisampledStencilBuffer: true, depthTexture: null, samples: 0, count: 1, depth: 1, multiview: false, useArrayDepthTexture: false }, n), this.isRenderTarget = true, this.width = e, this.height = t, this.depth = n.depth, this.scissor = new st(0, 0, e, t), this.scissorTest = false, this.viewport = new st(0, 0, e, t), this.textures = [];
        let s = n.count;
        for (let r = 0; r < s; r++) this.textures[r] = new Pt({ width: e, height: t, depth: n.depth }), this.textures[r].isRenderTargetTexture = true, this.textures[r].renderTarget = this;
        this._setTextureOptions(n), this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.resolveColorBuffer = n.resolveColorBuffer, this.resolveDepthBuffer = n.resolveDepthBuffer, this.resolveStencilBuffer = n.resolveStencilBuffer, this.storeMultisampledColorBuffer = n.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = n.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = n.storeMultisampledStencilBuffer, this._depthTexture = null, this.depthTexture = n.depthTexture, this.samples = n.samples, this.multiview = n.multiview, this.useArrayDepthTexture = n.useArrayDepthTexture;
      }
      _setTextureOptions(e = {}) {
        let t = { minFilter: gt, generateMipmaps: false, flipY: false, internalFormat: null };
        e.mapping !== void 0 && (t.mapping = e.mapping), e.wrapS !== void 0 && (t.wrapS = e.wrapS), e.wrapT !== void 0 && (t.wrapT = e.wrapT), e.wrapR !== void 0 && (t.wrapR = e.wrapR), e.magFilter !== void 0 && (t.magFilter = e.magFilter), e.minFilter !== void 0 && (t.minFilter = e.minFilter), e.format !== void 0 && (t.format = e.format), e.type !== void 0 && (t.type = e.type), e.anisotropy !== void 0 && (t.anisotropy = e.anisotropy), e.colorSpace !== void 0 && (t.colorSpace = e.colorSpace), e.flipY !== void 0 && (t.flipY = e.flipY), e.generateMipmaps !== void 0 && (t.generateMipmaps = e.generateMipmaps), e.mipmapsAutoUpdate !== void 0 && (t.mipmapsAutoUpdate = e.mipmapsAutoUpdate), e.internalFormat !== void 0 && (t.internalFormat = e.internalFormat);
        for (let n = 0; n < this.textures.length; n++) this.textures[n].setValues(t);
      }
      get texture() {
        return this.textures[0];
      }
      set texture(e) {
        this.textures[0] = e;
      }
      set depthTexture(e) {
        this._depthTexture !== null && this._depthTexture.renderTarget === this && (this._depthTexture.renderTarget = null), e !== null && e.renderTarget === null && (e.renderTarget = this), this._depthTexture = e;
      }
      get depthTexture() {
        return this._depthTexture;
      }
      setSize(e, t, n = 1) {
        if (this.width !== e || this.height !== t || this.depth !== n) {
          this.width = e, this.height = t, this.depth = n;
          for (let r = 0, a = this.textures.length; r < a; r++) {
            let o = this.textures[r], l = o.images ? o.images[0] : o.image;
            l.width = e, l.height = t, l.depth = n, o.isData3DTexture !== true && (o.isArrayTexture = l.depth > 1);
          }
          let s = this._depthTexture;
          this.textures.length === 0 && s !== null && s.renderTarget === this && (s.image.width = e, s.image.height = t, s.image.depth = n), this.dispose();
        }
        this.viewport.set(0, 0, e, t), this.scissor.set(0, 0, e, t);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        this.width = e.width, this.height = e.height, this.depth = e.depth, this.scissor.copy(e.scissor), this.scissorTest = e.scissorTest, this.viewport.copy(e.viewport), this.textures.length = 0;
        for (let t = 0, n = e.textures.length; t < n; t++) {
          this.textures[t] = e.textures[t].clone(), this.textures[t].isRenderTargetTexture = true, this.textures[t].renderTarget = this;
          let s = Object.assign({}, e.textures[t].image);
          this.textures[t].source = new as(s);
        }
        if (this.depthBuffer = e.depthBuffer, this.stencilBuffer = e.stencilBuffer, this.resolveColorBuffer = e.resolveColorBuffer, this.resolveDepthBuffer = e.resolveDepthBuffer, this.resolveStencilBuffer = e.resolveStencilBuffer, this.storeMultisampledColorBuffer = e.storeMultisampledColorBuffer, this.storeMultisampledDepthBuffer = e.storeMultisampledDepthBuffer, this.storeMultisampledStencilBuffer = e.storeMultisampledStencilBuffer, e.depthTexture !== null) if (e.depthTexture.renderTarget === e) {
          let t = e.depthTexture.clone();
          t.renderTarget = null, this.depthTexture = t;
        } else this.depthTexture = e.depthTexture;
        else this.depthTexture = null;
        return this.samples = e.samples, this.multiview = e.multiview, this.useArrayDepthTexture = e.useArrayDepthTexture, this;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    }, jt = class extends wa {
      constructor(e = 1, t = 1, n = {}) {
        super(e, t, n), this.isWebGLRenderTarget = true;
      }
    }, Xs = class extends Pt {
      constructor(e = null, t = 1, n = 1, s = 1) {
        super(null), this.isDataArrayTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = ut, this.minFilter = ut, this.wrapR = Rn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1, this.layerUpdates = /* @__PURE__ */ new Set();
      }
      copy(e) {
        return super.copy(e), this.wrapR = e.wrapR, this;
      }
      addLayerUpdate(e) {
        this.layerUpdates.add(e);
      }
      clearLayerUpdates() {
        this.layerUpdates.clear();
      }
    };
    var Ca = class extends Pt {
      constructor(e = null, t = 1, n = 1, s = 1) {
        super(null), this.isData3DTexture = true, this.image = { data: e, width: t, height: n, depth: s }, this.magFilter = ut, this.minFilter = ut, this.wrapR = Rn, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
      }
      copy(e) {
        return super.copy(e), this.wrapR = e.wrapR, this;
      }
    };
    var je = class i {
      static {
        this.prototype.isMatrix4 = true;
      }
      constructor(e, t, n, s, r, a, o, l, c, h, f, u, g, _, M, m) {
        this.elements = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], e !== void 0 && this.set(e, t, n, s, r, a, o, l, c, h, f, u, g, _, M, m);
      }
      set(e, t, n, s, r, a, o, l, c, h, f, u, g, _, M, m) {
        let p = this.elements;
        return p[0] = e, p[4] = t, p[8] = n, p[12] = s, p[1] = r, p[5] = a, p[9] = o, p[13] = l, p[2] = c, p[6] = h, p[10] = f, p[14] = u, p[3] = g, p[7] = _, p[11] = M, p[15] = m, this;
      }
      identity() {
        return this.set(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
      }
      clone() {
        return new i().fromArray(this.elements);
      }
      copy(e) {
        let t = this.elements, n = e.elements;
        return t[0] = n[0], t[1] = n[1], t[2] = n[2], t[3] = n[3], t[4] = n[4], t[5] = n[5], t[6] = n[6], t[7] = n[7], t[8] = n[8], t[9] = n[9], t[10] = n[10], t[11] = n[11], t[12] = n[12], t[13] = n[13], t[14] = n[14], t[15] = n[15], this;
      }
      copyPosition(e) {
        let t = this.elements, n = e.elements;
        return t[12] = n[12], t[13] = n[13], t[14] = n[14], this;
      }
      setFromMatrix3(e) {
        let t = e.elements;
        return this.set(t[0], t[3], t[6], 0, t[1], t[4], t[7], 0, t[2], t[5], t[8], 0, 0, 0, 0, 1), this;
      }
      extractBasis(e, t, n) {
        return this.determinantAffine() === 0 ? (e.set(1, 0, 0), t.set(0, 1, 0), n.set(0, 0, 1), this) : (e.setFromMatrixColumn(this, 0), t.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this);
      }
      makeBasis(e, t, n) {
        return this.set(e.x, t.x, n.x, 0, e.y, t.y, n.y, 0, e.z, t.z, n.z, 0, 0, 0, 0, 1), this;
      }
      extractRotation(e) {
        if (e.determinantAffine() === 0) return this.identity();
        let t = this.elements, n = e.elements, s = 1 / Ni.setFromMatrixColumn(e, 0).length(), r = 1 / Ni.setFromMatrixColumn(e, 1).length(), a = 1 / Ni.setFromMatrixColumn(e, 2).length();
        return t[0] = n[0] * s, t[1] = n[1] * s, t[2] = n[2] * s, t[3] = 0, t[4] = n[4] * r, t[5] = n[5] * r, t[6] = n[6] * r, t[7] = 0, t[8] = n[8] * a, t[9] = n[9] * a, t[10] = n[10] * a, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
      }
      makeRotationFromEuler(e) {
        let t = this.elements, n = e.x, s = e.y, r = e.z, a = Math.cos(n), o = Math.sin(n), l = Math.cos(s), c = Math.sin(s), h = Math.cos(r), f = Math.sin(r);
        if (e.order === "XYZ") {
          let u = a * h, g = a * f, _ = o * h, M = o * f;
          t[0] = l * h, t[4] = -l * f, t[8] = c, t[1] = g + _ * c, t[5] = u - M * c, t[9] = -o * l, t[2] = M - u * c, t[6] = _ + g * c, t[10] = a * l;
        } else if (e.order === "YXZ") {
          let u = l * h, g = l * f, _ = c * h, M = c * f;
          t[0] = u + M * o, t[4] = _ * o - g, t[8] = a * c, t[1] = a * f, t[5] = a * h, t[9] = -o, t[2] = g * o - _, t[6] = M + u * o, t[10] = a * l;
        } else if (e.order === "ZXY") {
          let u = l * h, g = l * f, _ = c * h, M = c * f;
          t[0] = u - M * o, t[4] = -a * f, t[8] = _ + g * o, t[1] = g + _ * o, t[5] = a * h, t[9] = M - u * o, t[2] = -a * c, t[6] = o, t[10] = a * l;
        } else if (e.order === "ZYX") {
          let u = a * h, g = a * f, _ = o * h, M = o * f;
          t[0] = l * h, t[4] = _ * c - g, t[8] = u * c + M, t[1] = l * f, t[5] = M * c + u, t[9] = g * c - _, t[2] = -c, t[6] = o * l, t[10] = a * l;
        } else if (e.order === "YZX") {
          let u = a * l, g = a * c, _ = o * l, M = o * c;
          t[0] = l * h, t[4] = M - u * f, t[8] = _ * f + g, t[1] = f, t[5] = a * h, t[9] = -o * h, t[2] = -c * h, t[6] = g * f + _, t[10] = u - M * f;
        } else if (e.order === "XZY") {
          let u = a * l, g = a * c, _ = o * l, M = o * c;
          t[0] = l * h, t[4] = -f, t[8] = c * h, t[1] = u * f + M, t[5] = a * h, t[9] = g * f - _, t[2] = _ * f - g, t[6] = o * h, t[10] = M * f + u;
        }
        return t[3] = 0, t[7] = 0, t[11] = 0, t[12] = 0, t[13] = 0, t[14] = 0, t[15] = 1, this;
      }
      makeRotationFromQuaternion(e) {
        return this.compose(of, e, lf);
      }
      lookAt(e, t, n) {
        let s = this.elements;
        return Yt.subVectors(e, t), Yt.lengthSq() === 0 && (Yt.z = 1), Yt.normalize(), ni.crossVectors(n, Yt), ni.lengthSq() === 0 && (Math.abs(n.z) === 1 ? Yt.x += 1e-4 : Yt.z += 1e-4, Yt.normalize(), ni.crossVectors(n, Yt)), ni.normalize(), Vr.crossVectors(Yt, ni), s[0] = ni.x, s[4] = Vr.x, s[8] = Yt.x, s[1] = ni.y, s[5] = Vr.y, s[9] = Yt.y, s[2] = ni.z, s[6] = Vr.z, s[10] = Yt.z, this;
      }
      multiply(e) {
        return this.multiplyMatrices(this, e);
      }
      premultiply(e) {
        return this.multiplyMatrices(e, this);
      }
      multiplyMatrices(e, t) {
        let n = e.elements, s = t.elements, r = this.elements, a = n[0], o = n[4], l = n[8], c = n[12], h = n[1], f = n[5], u = n[9], g = n[13], _ = n[2], M = n[6], m = n[10], p = n[14], b = n[3], w = n[7], E = n[11], A = n[15], y = s[0], d = s[4], v = s[8], U = s[12], R = s[1], F = s[5], O = s[9], P = s[13], H = s[2], z = s[6], Z = s[10], V = s[14], j = s[3], $ = s[7], q = s[11], _e = s[15];
        return r[0] = a * y + o * R + l * H + c * j, r[4] = a * d + o * F + l * z + c * $, r[8] = a * v + o * O + l * Z + c * q, r[12] = a * U + o * P + l * V + c * _e, r[1] = h * y + f * R + u * H + g * j, r[5] = h * d + f * F + u * z + g * $, r[9] = h * v + f * O + u * Z + g * q, r[13] = h * U + f * P + u * V + g * _e, r[2] = _ * y + M * R + m * H + p * j, r[6] = _ * d + M * F + m * z + p * $, r[10] = _ * v + M * O + m * Z + p * q, r[14] = _ * U + M * P + m * V + p * _e, r[3] = b * y + w * R + E * H + A * j, r[7] = b * d + w * F + E * z + A * $, r[11] = b * v + w * O + E * Z + A * q, r[15] = b * U + w * P + E * V + A * _e, this;
      }
      multiplyScalar(e) {
        let t = this.elements;
        return t[0] *= e, t[4] *= e, t[8] *= e, t[12] *= e, t[1] *= e, t[5] *= e, t[9] *= e, t[13] *= e, t[2] *= e, t[6] *= e, t[10] *= e, t[14] *= e, t[3] *= e, t[7] *= e, t[11] *= e, t[15] *= e, this;
      }
      determinant() {
        let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[12], a = e[1], o = e[5], l = e[9], c = e[13], h = e[2], f = e[6], u = e[10], g = e[14], _ = e[3], M = e[7], m = e[11], p = e[15], b = l * g - c * u, w = o * g - c * f, E = o * u - l * f, A = a * g - c * h, y = a * u - l * h, d = a * f - o * h;
        return t * (M * b - m * w + p * E) - n * (_ * b - m * A + p * y) + s * (_ * w - M * A + p * d) - r * (_ * E - M * y + m * d);
      }
      determinantAffine() {
        let e = this.elements, t = e[0], n = e[4], s = e[8], r = e[1], a = e[5], o = e[9], l = e[2], c = e[6], h = e[10];
        return t * (a * h - o * c) - n * (r * h - o * l) + s * (r * c - a * l);
      }
      transpose() {
        let e = this.elements, t;
        return t = e[1], e[1] = e[4], e[4] = t, t = e[2], e[2] = e[8], e[8] = t, t = e[6], e[6] = e[9], e[9] = t, t = e[3], e[3] = e[12], e[12] = t, t = e[7], e[7] = e[13], e[13] = t, t = e[11], e[11] = e[14], e[14] = t, this;
      }
      setPosition(e, t, n) {
        let s = this.elements;
        return e.isVector3 ? (s[12] = e.x, s[13] = e.y, s[14] = e.z) : (s[12] = e, s[13] = t, s[14] = n), this;
      }
      invert() {
        let e = this.elements, t = e[0], n = e[1], s = e[2], r = e[3], a = e[4], o = e[5], l = e[6], c = e[7], h = e[8], f = e[9], u = e[10], g = e[11], _ = e[12], M = e[13], m = e[14], p = e[15], b = t * o - n * a, w = t * l - s * a, E = t * c - r * a, A = n * l - s * o, y = n * c - r * o, d = s * c - r * l, v = h * M - f * _, U = h * m - u * _, R = h * p - g * _, F = f * m - u * M, O = f * p - g * M, P = u * p - g * m, H = b * P - w * O + E * F + A * R - y * U + d * v;
        if (H === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        let z = 1 / H;
        return e[0] = (o * P - l * O + c * F) * z, e[1] = (s * O - n * P - r * F) * z, e[2] = (M * d - m * y + p * A) * z, e[3] = (u * y - f * d - g * A) * z, e[4] = (l * R - a * P - c * U) * z, e[5] = (t * P - s * R + r * U) * z, e[6] = (m * E - _ * d - p * w) * z, e[7] = (h * d - u * E + g * w) * z, e[8] = (a * O - o * R + c * v) * z, e[9] = (n * R - t * O - r * v) * z, e[10] = (_ * y - M * E + p * b) * z, e[11] = (f * E - h * y - g * b) * z, e[12] = (o * U - a * F - l * v) * z, e[13] = (t * F - n * U + s * v) * z, e[14] = (M * w - _ * A - m * b) * z, e[15] = (h * A - f * w + u * b) * z, this;
      }
      scale(e) {
        let t = this.elements, n = e.x, s = e.y, r = e.z;
        return t[0] *= n, t[4] *= s, t[8] *= r, t[1] *= n, t[5] *= s, t[9] *= r, t[2] *= n, t[6] *= s, t[10] *= r, t[3] *= n, t[7] *= s, t[11] *= r, this;
      }
      getMaxScaleOnAxis() {
        let e = this.elements, t = e[0] * e[0] + e[1] * e[1] + e[2] * e[2], n = e[4] * e[4] + e[5] * e[5] + e[6] * e[6], s = e[8] * e[8] + e[9] * e[9] + e[10] * e[10];
        return Math.sqrt(Math.max(t, n, s));
      }
      makeTranslation(e, t, n) {
        return e.isVector3 ? this.set(1, 0, 0, e.x, 0, 1, 0, e.y, 0, 0, 1, e.z, 0, 0, 0, 1) : this.set(1, 0, 0, e, 0, 1, 0, t, 0, 0, 1, n, 0, 0, 0, 1), this;
      }
      makeRotationX(e) {
        let t = Math.cos(e), n = Math.sin(e);
        return this.set(1, 0, 0, 0, 0, t, -n, 0, 0, n, t, 0, 0, 0, 0, 1), this;
      }
      makeRotationY(e) {
        let t = Math.cos(e), n = Math.sin(e);
        return this.set(t, 0, n, 0, 0, 1, 0, 0, -n, 0, t, 0, 0, 0, 0, 1), this;
      }
      makeRotationZ(e) {
        let t = Math.cos(e), n = Math.sin(e);
        return this.set(t, -n, 0, 0, n, t, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1), this;
      }
      makeRotationAxis(e, t) {
        let n = Math.cos(t), s = Math.sin(t), r = 1 - n, a = e.x, o = e.y, l = e.z, c = r * a, h = r * o;
        return this.set(c * a + n, c * o - s * l, c * l + s * o, 0, c * o + s * l, h * o + n, h * l - s * a, 0, c * l - s * o, h * l + s * a, r * l * l + n, 0, 0, 0, 0, 1), this;
      }
      makeScale(e, t, n) {
        return this.set(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1), this;
      }
      makeShear(e, t, n, s, r, a) {
        return this.set(1, n, r, 0, e, 1, a, 0, t, s, 1, 0, 0, 0, 0, 1), this;
      }
      compose(e, t, n) {
        let s = this.elements, r = t._x, a = t._y, o = t._z, l = t._w, c = r + r, h = a + a, f = o + o, u = r * c, g = r * h, _ = r * f, M = a * h, m = a * f, p = o * f, b = l * c, w = l * h, E = l * f, A = n.x, y = n.y, d = n.z;
        return s[0] = (1 - (M + p)) * A, s[1] = (g + E) * A, s[2] = (_ - w) * A, s[3] = 0, s[4] = (g - E) * y, s[5] = (1 - (u + p)) * y, s[6] = (m + b) * y, s[7] = 0, s[8] = (_ + w) * d, s[9] = (m - b) * d, s[10] = (1 - (u + M)) * d, s[11] = 0, s[12] = e.x, s[13] = e.y, s[14] = e.z, s[15] = 1, this;
      }
      decompose(e, t, n) {
        let s = this.elements;
        e.x = s[12], e.y = s[13], e.z = s[14];
        let r = this.determinantAffine();
        if (r === 0) return n.set(1, 1, 1), t.identity(), this;
        let a = Ni.set(s[0], s[1], s[2]).length(), o = Ni.set(s[4], s[5], s[6]).length(), l = Ni.set(s[8], s[9], s[10]).length();
        r < 0 && (a = -a), pn.copy(this);
        let c = 1 / a, h = 1 / o, f = 1 / l;
        return pn.elements[0] *= c, pn.elements[1] *= c, pn.elements[2] *= c, pn.elements[4] *= h, pn.elements[5] *= h, pn.elements[6] *= h, pn.elements[8] *= f, pn.elements[9] *= f, pn.elements[10] *= f, t.setFromRotationMatrix(pn), n.x = a, n.y = o, n.z = l, this;
      }
      makePerspective(e, t, n, s, r, a, o = an, l = false) {
        let c = this.elements, h = 2 * r / (t - e), f = 2 * r / (n - s), u = (t + e) / (t - e), g = (n + s) / (n - s), _, M;
        if (l) _ = r / (a - r), M = a * r / (a - r);
        else if (o === an) _ = -(a + r) / (a - r), M = -2 * a * r / (a - r);
        else if (o === ns) _ = -a / (a - r), M = -a * r / (a - r);
        else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
        return c[0] = h, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = f, c[9] = g, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = _, c[14] = M, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
      }
      makeOrthographic(e, t, n, s, r, a, o = an, l = false) {
        let c = this.elements, h = 2 / (t - e), f = 2 / (n - s), u = -(t + e) / (t - e), g = -(n + s) / (n - s), _, M;
        if (l) _ = 1 / (a - r), M = a / (a - r);
        else if (o === an) _ = -2 / (a - r), M = -(a + r) / (a - r);
        else if (o === ns) _ = -1 / (a - r), M = -r / (a - r);
        else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
        return c[0] = h, c[4] = 0, c[8] = 0, c[12] = u, c[1] = 0, c[5] = f, c[9] = 0, c[13] = g, c[2] = 0, c[6] = 0, c[10] = _, c[14] = M, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
      }
      equals(e) {
        let t = this.elements, n = e.elements;
        for (let s = 0; s < 16; s++) if (t[s] !== n[s]) return false;
        return true;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 16; n++) this.elements[n] = e[n + t];
        return this;
      }
      toArray(e = [], t = 0) {
        let n = this.elements;
        return e[t] = n[0], e[t + 1] = n[1], e[t + 2] = n[2], e[t + 3] = n[3], e[t + 4] = n[4], e[t + 5] = n[5], e[t + 6] = n[6], e[t + 7] = n[7], e[t + 8] = n[8], e[t + 9] = n[9], e[t + 10] = n[10], e[t + 11] = n[11], e[t + 12] = n[12], e[t + 13] = n[13], e[t + 14] = n[14], e[t + 15] = n[15], e;
      }
    }, Ni = new B(), pn = new je(), of = new B(0, 0, 0), lf = new B(1, 1, 1), ni = new B(), Vr = new B(), Yt = new B(), ph = new je(), mh = new Cn(), Yn = class i {
      constructor(e = 0, t = 0, n = 0, s = i.DEFAULT_ORDER) {
        this.isEuler = true, this._x = e, this._y = t, this._z = n, this._order = s;
      }
      get x() {
        return this._x;
      }
      set x(e) {
        this._x = e, this._onChangeCallback();
      }
      get y() {
        return this._y;
      }
      set y(e) {
        this._y = e, this._onChangeCallback();
      }
      get z() {
        return this._z;
      }
      set z(e) {
        this._z = e, this._onChangeCallback();
      }
      get order() {
        return this._order;
      }
      set order(e) {
        this._order = e, this._onChangeCallback();
      }
      set(e, t, n, s = this._order) {
        return this._x = e, this._y = t, this._z = n, this._order = s, this._onChangeCallback(), this;
      }
      clone() {
        return new this.constructor(this._x, this._y, this._z, this._order);
      }
      copy(e) {
        return this._x = e._x, this._y = e._y, this._z = e._z, this._order = e._order, this._onChangeCallback(), this;
      }
      setFromRotationMatrix(e, t = this._order, n = true) {
        let s = e.elements, r = s[0], a = s[4], o = s[8], l = s[1], c = s[5], h = s[9], f = s[2], u = s[6], g = s[10];
        switch (t) {
          case "XYZ":
            this._y = Math.asin(ze(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, g), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(u, c), this._z = 0);
            break;
          case "YXZ":
            this._x = Math.asin(-ze(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, g), this._z = Math.atan2(l, c)) : (this._y = Math.atan2(-f, r), this._z = 0);
            break;
          case "ZXY":
            this._x = Math.asin(ze(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._y = Math.atan2(-f, g), this._z = Math.atan2(-a, c)) : (this._y = 0, this._z = Math.atan2(l, r));
            break;
          case "ZYX":
            this._y = Math.asin(-ze(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._x = Math.atan2(u, g), this._z = Math.atan2(l, r)) : (this._x = 0, this._z = Math.atan2(-a, c));
            break;
          case "YZX":
            this._z = Math.asin(ze(l, -1, 1)), Math.abs(l) < 0.9999999 ? (this._x = Math.atan2(-h, c), this._y = Math.atan2(-f, r)) : (this._x = 0, this._y = Math.atan2(o, g));
            break;
          case "XZY":
            this._z = Math.asin(-ze(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(u, c), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, g), this._y = 0);
            break;
          default:
            Pe("Euler: .setFromRotationMatrix() encountered an unknown order: " + t);
        }
        return this._order = t, n === true && this._onChangeCallback(), this;
      }
      setFromQuaternion(e, t, n) {
        return ph.makeRotationFromQuaternion(e), this.setFromRotationMatrix(ph, t, n);
      }
      setFromVector3(e, t = this._order) {
        return this.set(e.x, e.y, e.z, t);
      }
      reorder(e) {
        return mh.setFromEuler(this), this.setFromQuaternion(mh, e);
      }
      equals(e) {
        return e._x === this._x && e._y === this._y && e._z === this._z && e._order === this._order;
      }
      fromArray(e) {
        return this._x = e[0], this._y = e[1], this._z = e[2], e[3] !== void 0 && (this._order = e[3]), this._onChangeCallback(), this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this._x, e[t + 1] = this._y, e[t + 2] = this._z, e[t + 3] = this._order, e;
      }
      _onChange(e) {
        return this._onChangeCallback = e, this;
      }
      _onChangeCallback() {
      }
      *[Symbol.iterator]() {
        yield this._x, yield this._y, yield this._z, yield this._order;
      }
    };
    Yn.DEFAULT_ORDER = "XYZ";
    var $s = class {
      constructor() {
        this.mask = 1;
      }
      set(e) {
        this.mask = (1 << e | 0) >>> 0;
      }
      enable(e) {
        this.mask |= 1 << e | 0;
      }
      enableAll() {
        this.mask = -1;
      }
      toggle(e) {
        this.mask ^= 1 << e | 0;
      }
      disable(e) {
        this.mask &= ~(1 << e | 0);
      }
      disableAll() {
        this.mask = 0;
      }
      test(e) {
        return (this.mask & e.mask) !== 0;
      }
      isEnabled(e) {
        return (this.mask & (1 << e | 0)) !== 0;
      }
    }, cf = 0, gh = new B(), Oi = new Cn(), Gn = new je(), Gr = new B(), ws = new B(), hf = new B(), uf = new Cn(), _h = new B(1, 0, 0), xh = new B(0, 1, 0), Sh = new B(0, 0, 1), vh = { type: "added" }, df = { type: "removed" }, Hi = { type: "childadded", child: null }, al = { type: "childremoved", child: null }, ol = true, ll = true, Ut = class i extends wn {
      constructor() {
        super(), this.isObject3D = true, Object.defineProperty(this, "id", { value: cf++ }), this.uuid = mi(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = i.DEFAULT_UP.clone();
        let e = new B(), t = new Yn(), n = new Cn(), s = new B(1, 1, 1);
        function r() {
          n.setFromEuler(t, false);
        }
        function a() {
          t.setFromQuaternion(n, void 0, false);
        }
        t._onChange(r), n._onChange(a), Object.defineProperties(this, { position: { configurable: true, enumerable: true, value: e }, rotation: { configurable: true, enumerable: true, value: t }, quaternion: { configurable: true, enumerable: true, value: n }, scale: { configurable: true, enumerable: true, value: s }, modelViewMatrix: { value: new je() }, normalMatrix: { value: new De() } }), this.matrix = new je(), this.matrixWorld = new je(), this.matrixAutoUpdate = ol, this.matrixWorldAutoUpdate = ll, this.matrixWorldNeedsUpdate = false, this.layers = new $s(), this.visible = true, this.castShadow = false, this.receiveShadow = false, this.frustumCulled = true, this.renderOrder = 0, this.animations = [], this.customDepthMaterial = void 0, this.customDistanceMaterial = void 0, this.static = false, this.userData = {}, this.pivot = null;
      }
      onBeforeShadow() {
      }
      onAfterShadow() {
      }
      onBeforeRender() {
      }
      onAfterRender() {
      }
      applyMatrix4(e) {
        this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(e), this.matrix.decompose(this.position, this.quaternion, this.scale), this.pivot !== null && this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot);
      }
      applyQuaternion(e) {
        return this.quaternion.premultiply(e), this;
      }
      setRotationFromAxisAngle(e, t) {
        this.quaternion.setFromAxisAngle(e, t);
      }
      setRotationFromEuler(e) {
        this.quaternion.setFromEuler(e, true);
      }
      setRotationFromMatrix(e) {
        this.quaternion.setFromRotationMatrix(e);
      }
      setRotationFromQuaternion(e) {
        this.quaternion.copy(e);
      }
      rotateOnAxis(e, t) {
        return Oi.setFromAxisAngle(e, t), this.quaternion.multiply(Oi), this;
      }
      rotateOnWorldAxis(e, t) {
        return Oi.setFromAxisAngle(e, t), this.quaternion.premultiply(Oi), this;
      }
      rotateX(e) {
        return this.rotateOnAxis(_h, e);
      }
      rotateY(e) {
        return this.rotateOnAxis(xh, e);
      }
      rotateZ(e) {
        return this.rotateOnAxis(Sh, e);
      }
      translateOnAxis(e, t) {
        return gh.copy(e).applyQuaternion(this.quaternion), this.position.add(gh.multiplyScalar(t)), this;
      }
      translateX(e) {
        return this.translateOnAxis(_h, e);
      }
      translateY(e) {
        return this.translateOnAxis(xh, e);
      }
      translateZ(e) {
        return this.translateOnAxis(Sh, e);
      }
      localToWorld(e) {
        return this.updateWorldMatrix(true, false), e.applyMatrix4(this.matrixWorld);
      }
      worldToLocal(e) {
        return this.updateWorldMatrix(true, false), e.applyMatrix4(Gn.copy(this.matrixWorld).invert());
      }
      lookAt(e, t, n) {
        e.isVector3 ? Gr.copy(e) : Gr.set(e, t, n);
        let s = this.parent;
        this.updateWorldMatrix(true, false), ws.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? Gn.lookAt(ws, Gr, this.up) : Gn.lookAt(Gr, ws, this.up), this.quaternion.setFromRotationMatrix(Gn), s && (Gn.extractRotation(s.matrixWorld), Oi.setFromRotationMatrix(Gn), this.quaternion.premultiply(Oi.invert()));
      }
      add(e) {
        if (arguments.length > 1) {
          for (let t = 0; t < arguments.length; t++) this.add(arguments[t]);
          return this;
        }
        return e === this ? (Ie("Object3D.add: object can't be added as a child of itself.", e), this) : (e && e.isObject3D ? (e.removeFromParent(), e.parent = this, this.children.push(e), e.dispatchEvent(vh), Hi.child = e, this.dispatchEvent(Hi), Hi.child = null) : Ie("Object3D.add: object not an instance of THREE.Object3D.", e), this);
      }
      remove(e) {
        if (arguments.length > 1) {
          for (let n = 0; n < arguments.length; n++) this.remove(arguments[n]);
          return this;
        }
        let t = this.children.indexOf(e);
        return t !== -1 && (e.parent = null, this.children.splice(t, 1), e.dispatchEvent(df), al.child = e, this.dispatchEvent(al), al.child = null), this;
      }
      removeFromParent() {
        let e = this.parent;
        return e !== null && e.remove(this), this;
      }
      clear() {
        return this.remove(...this.children);
      }
      attach(e) {
        return this.updateWorldMatrix(true, false), Gn.copy(this.matrixWorld).invert(), e.parent !== null && (e.parent.updateWorldMatrix(true, false), Gn.multiply(e.parent.matrixWorld)), e.applyMatrix4(Gn), e.removeFromParent(), e.parent = this, this.children.push(e), e.updateWorldMatrix(false, true), e.dispatchEvent(vh), Hi.child = e, this.dispatchEvent(Hi), Hi.child = null, this;
      }
      getObjectById(e) {
        return this.getObjectByProperty("id", e);
      }
      getObjectByName(e) {
        return this.getObjectByProperty("name", e);
      }
      getObjectByProperty(e, t) {
        if (this[e] === t) return this;
        for (let n = 0, s = this.children.length; n < s; n++) {
          let a = this.children[n].getObjectByProperty(e, t);
          if (a !== void 0) return a;
        }
      }
      getObjectsByProperty(e, t, n = []) {
        this[e] === t && n.push(this);
        let s = this.children;
        for (let r = 0, a = s.length; r < a; r++) s[r].getObjectsByProperty(e, t, n);
        return n;
      }
      getWorldPosition(e) {
        return this.updateWorldMatrix(true, false), e.setFromMatrixPosition(this.matrixWorld);
      }
      getWorldQuaternion(e) {
        return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(ws, e, hf), e;
      }
      getWorldScale(e) {
        return this.updateWorldMatrix(true, false), this.matrixWorld.decompose(ws, uf, e), e;
      }
      getWorldDirection(e) {
        this.updateWorldMatrix(true, false);
        let t = this.matrixWorld.elements;
        return e.set(t[8], t[9], t[10]).normalize();
      }
      raycast() {
      }
      intersectsFrustum() {
        return true;
      }
      traverse(e) {
        e(this);
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].traverse(e);
      }
      traverseVisible(e) {
        if (this.visible === false) return;
        e(this);
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].traverseVisible(e);
      }
      traverseAncestors(e) {
        let t = this.parent;
        t !== null && (e(t), t.traverseAncestors(e));
      }
      updateMatrix() {
        this.matrix.compose(this.position, this.quaternion, this.scale);
        let e = this.pivot;
        if (e !== null) {
          let t = e.x, n = e.y, s = e.z, r = this.matrix.elements;
          r[12] += t - r[0] * t - r[4] * n - r[8] * s, r[13] += n - r[1] * t - r[5] * n - r[9] * s, r[14] += s - r[2] * t - r[6] * n - r[10] * s;
        }
        this.matrixWorldNeedsUpdate = true;
      }
      updateMatrixWorld(e) {
        this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || e) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, e = true);
        let t = this.children;
        for (let n = 0, s = t.length; n < s; n++) t[n].updateMatrixWorld(e);
      }
      updateWorldMatrix(e, t, n = false) {
        let s = this.parent;
        if (e === true && s !== null && s.updateWorldMatrix(true, false) === true && (n = true), this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || n) && (this.matrixWorldAutoUpdate === true && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix)), this.matrixWorldNeedsUpdate = false, n = true), t === true) {
          let r = this.children;
          for (let a = 0, o = r.length; a < o; a++) r[a].updateWorldMatrix(false, true, n);
        }
        return n;
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string", n = {};
        t && (e = { geometries: {}, materials: {}, textures: {}, images: {}, shapes: {}, skeletons: {}, animations: {}, nodes: {} }, n.metadata = { version: 4.7, type: "Object", generator: "Object3D.toJSON" });
        let s = {};
        s.uuid = this.uuid, s.type = this.type, s.name = this.name, s.castShadow = this.castShadow, s.receiveShadow = this.receiveShadow, s.visible = this.visible, s.frustumCulled = this.frustumCulled, s.renderOrder = this.renderOrder, s.static = this.static, s.matrixAutoUpdate = this.matrixAutoUpdate, s.matrixWorldAutoUpdate = this.matrixWorldAutoUpdate, Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.pivot !== null && (s.pivot = this.pivot.toArray()), this.morphTargetDictionary !== void 0 && (s.morphTargetDictionary = Object.assign({}, this.morphTargetDictionary)), this.morphTargetInfluences !== void 0 && (s.morphTargetInfluences = this.morphTargetInfluences.slice()), this.isMesh && (s.count = this.count), this.isInstancedMesh && (s.type = "InstancedMesh", s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON()), this.morphTexture !== null && (s.morphTexture = this.morphTexture.toJSON(e))), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.geometryInfo = this._geometryInfo.map((o) => ({ ...o, boundingBox: o.boundingBox ? o.boundingBox.toJSON() : void 0, boundingSphere: o.boundingSphere ? o.boundingSphere.toJSON() : void 0 })), s.instanceInfo = this._instanceInfo.map((o) => ({ ...o })), s.availableInstanceIds = this._availableInstanceIds.slice(), s.availableGeometryIds = this._availableGeometryIds.slice(), s.nextIndexStart = this._nextIndexStart, s.nextVertexStart = this._nextVertexStart, s.geometryCount = this._geometryCount, s.maxInstanceCount = this._maxInstanceCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.matricesTexture = this._matricesTexture.toJSON(e), s.indirectTexture = this._indirectTexture.toJSON(e), this._colorsTexture !== null && (s.colorsTexture = this._colorsTexture.toJSON(e)), this.boundingSphere !== null && (s.boundingSphere = this.boundingSphere.toJSON()), this.boundingBox !== null && (s.boundingBox = this.boundingBox.toJSON()));
        function r(o, l) {
          return o[l.uuid] === void 0 && (o[l.uuid] = l.toJSON(e)), l.uuid;
        }
        if (this.isScene) this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(e).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== true && (s.environment = this.environment.toJSON(e).uuid);
        else if (this.isMesh || this.isLine || this.isPoints) {
          s.geometry = r(e.geometries, this.geometry);
          let o = this.geometry.parameters;
          if (o !== void 0 && o.shapes !== void 0) {
            let l = o.shapes;
            if (Array.isArray(l)) for (let c = 0, h = l.length; c < h; c++) {
              let f = l[c];
              r(e.shapes, f);
            }
            else r(e.shapes, l);
          }
        }
        if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(e.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0) if (Array.isArray(this.material)) {
          let o = [];
          for (let l = 0, c = this.material.length; l < c; l++) o.push(r(e.materials, this.material[l]));
          s.material = o;
        } else s.material = r(e.materials, this.material);
        if (this.children.length > 0) {
          s.children = [];
          for (let o = 0; o < this.children.length; o++) s.children.push(this.children[o].toJSON(e).object);
        }
        if (this.animations.length > 0) {
          s.animations = [];
          for (let o = 0; o < this.animations.length; o++) {
            let l = this.animations[o];
            s.animations.push(r(e.animations, l));
          }
        }
        if (t) {
          let o = a(e.geometries), l = a(e.materials), c = a(e.textures), h = a(e.images), f = a(e.shapes), u = a(e.skeletons), g = a(e.animations), _ = a(e.nodes);
          o.length > 0 && (n.geometries = o), l.length > 0 && (n.materials = l), c.length > 0 && (n.textures = c), h.length > 0 && (n.images = h), f.length > 0 && (n.shapes = f), u.length > 0 && (n.skeletons = u), g.length > 0 && (n.animations = g), _.length > 0 && (n.nodes = _);
        }
        return n.object = s, n;
        function a(o) {
          let l = [];
          for (let c in o) {
            let h = o[c];
            delete h.metadata, l.push(h);
          }
          return l;
        }
      }
      clone(e) {
        return new this.constructor().copy(this, e);
      }
      copy(e, t = true) {
        if (this.name = e.name, this.up.copy(e.up), this.position.copy(e.position), this.rotation.order = e.rotation.order, this.quaternion.copy(e.quaternion), this.scale.copy(e.scale), this.pivot = e.pivot !== null ? e.pivot.clone() : null, this.matrix.copy(e.matrix), this.matrixWorld.copy(e.matrixWorld), this.matrixAutoUpdate = e.matrixAutoUpdate, this.matrixWorldAutoUpdate = e.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = e.matrixWorldNeedsUpdate, this.layers.mask = e.layers.mask, this.visible = e.visible, this.castShadow = e.castShadow, this.receiveShadow = e.receiveShadow, this.frustumCulled = e.frustumCulled, this.renderOrder = e.renderOrder, this.static = e.static, this.animations = e.animations.slice(), this.userData = JSON.parse(JSON.stringify(e.userData)), t === true) for (let n = 0; n < e.children.length; n++) {
          let s = e.children[n];
          this.add(s.clone());
        }
        return this;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      static get DEFAULT_MATRIX_AUTO_UPDATE() {
        return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), ol;
      }
      static set DEFAULT_MATRIX_AUTO_UPDATE(e) {
        on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'), ol = e;
      }
      static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE() {
        return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), ll;
      }
      static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e) {
        on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'), ll = e;
      }
    };
    Ut.DEFAULT_UP = new B(0, 1, 0);
    var Jt = class extends Ut {
      constructor() {
        super(), this.isGroup = true, this.type = "Group";
      }
    }, ff = { type: "move" }, os = class {
      constructor() {
        this._targetRay = null, this._grip = null, this._hand = null;
      }
      getHandSpace() {
        return this._hand === null && (this._hand = new Jt(), this._hand.matrixAutoUpdate = false, this._hand.visible = false, this._hand.joints = {}, this._hand.inputState = { pinching: false }), this._hand;
      }
      getTargetRaySpace() {
        return this._targetRay === null && (this._targetRay = new Jt(), this._targetRay.matrixAutoUpdate = false, this._targetRay.visible = false, this._targetRay.hasLinearVelocity = false, this._targetRay.linearVelocity = new B(), this._targetRay.hasAngularVelocity = false, this._targetRay.angularVelocity = new B()), this._targetRay;
      }
      getGripSpace() {
        return this._grip === null && (this._grip = new Jt(), this._grip.matrixAutoUpdate = false, this._grip.visible = false, this._grip.hasLinearVelocity = false, this._grip.linearVelocity = new B(), this._grip.hasAngularVelocity = false, this._grip.angularVelocity = new B(), this._grip.eventsEnabled = false), this._grip;
      }
      dispatchEvent(e) {
        return this._targetRay !== null && this._targetRay.dispatchEvent(e), this._grip !== null && this._grip.dispatchEvent(e), this._hand !== null && this._hand.dispatchEvent(e), this;
      }
      connect(e) {
        if (e && e.hand) {
          let t = this._hand;
          if (t) for (let n of e.hand.values()) this._getHandJoint(t, n);
        }
        return this.dispatchEvent({ type: "connected", data: e }), this;
      }
      disconnect(e) {
        return this.dispatchEvent({ type: "disconnected", data: e }), this._targetRay !== null && (this._targetRay.visible = false), this._grip !== null && (this._grip.visible = false), this._hand !== null && (this._hand.visible = false), this;
      }
      update(e, t, n) {
        let s = null, r = null, a = null, o = this._targetRay, l = this._grip, c = this._hand;
        if (e && t.session.visibilityState !== "visible-blurred") {
          if (c && e.hand) {
            a = true;
            for (let M of e.hand.values()) {
              let m = t.getJointPose(M, n), p = this._getHandJoint(c, M);
              m !== null && (p.matrix.fromArray(m.transform.matrix), p.matrix.decompose(p.position, p.quaternion, p.scale), p.matrixWorldNeedsUpdate = true, p.jointRadius = m.radius), p.visible = m !== null;
            }
            let h = c.joints["index-finger-tip"], f = c.joints["thumb-tip"], u = h.position.distanceTo(f.position), g = 0.02, _ = 5e-3;
            c.inputState.pinching && u > g + _ ? (c.inputState.pinching = false, this.dispatchEvent({ type: "pinchend", handedness: e.handedness, target: this })) : !c.inputState.pinching && u <= g - _ && (c.inputState.pinching = true, this.dispatchEvent({ type: "pinchstart", handedness: e.handedness, target: this }));
          } else l !== null && e.gripSpace && (r = t.getPose(e.gripSpace, n), r !== null && (l.matrix.fromArray(r.transform.matrix), l.matrix.decompose(l.position, l.quaternion, l.scale), l.matrixWorldNeedsUpdate = true, r.linearVelocity ? (l.hasLinearVelocity = true, l.linearVelocity.copy(r.linearVelocity)) : l.hasLinearVelocity = false, r.angularVelocity ? (l.hasAngularVelocity = true, l.angularVelocity.copy(r.angularVelocity)) : l.hasAngularVelocity = false, l.eventsEnabled && l.dispatchEvent({ type: "gripUpdated", data: e, target: this })));
          o !== null && (s = t.getPose(e.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.quaternion, o.scale), o.matrixWorldNeedsUpdate = true, s.linearVelocity ? (o.hasLinearVelocity = true, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = false, s.angularVelocity ? (o.hasAngularVelocity = true, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = false, this.dispatchEvent(ff)));
        }
        return o !== null && (o.visible = s !== null), l !== null && (l.visible = r !== null), c !== null && (c.visible = a !== null), this;
      }
      _getHandJoint(e, t) {
        if (e.joints[t.jointName] === void 0) {
          let n = new Jt();
          n.matrixAutoUpdate = false, n.visible = false, e.joints[t.jointName] = n, e.add(n);
        }
        return e.joints[t.jointName];
      }
    }, bu = { aliceblue: 15792383, antiquewhite: 16444375, aqua: 65535, aquamarine: 8388564, azure: 15794175, beige: 16119260, bisque: 16770244, black: 0, blanchedalmond: 16772045, blue: 255, blueviolet: 9055202, brown: 10824234, burlywood: 14596231, cadetblue: 6266528, chartreuse: 8388352, chocolate: 13789470, coral: 16744272, cornflowerblue: 6591981, cornsilk: 16775388, crimson: 14423100, cyan: 65535, darkblue: 139, darkcyan: 35723, darkgoldenrod: 12092939, darkgray: 11119017, darkgreen: 25600, darkgrey: 11119017, darkkhaki: 12433259, darkmagenta: 9109643, darkolivegreen: 5597999, darkorange: 16747520, darkorchid: 10040012, darkred: 9109504, darksalmon: 15308410, darkseagreen: 9419919, darkslateblue: 4734347, darkslategray: 3100495, darkslategrey: 3100495, darkturquoise: 52945, darkviolet: 9699539, deeppink: 16716947, deepskyblue: 49151, dimgray: 6908265, dimgrey: 6908265, dodgerblue: 2003199, firebrick: 11674146, floralwhite: 16775920, forestgreen: 2263842, fuchsia: 16711935, gainsboro: 14474460, ghostwhite: 16316671, gold: 16766720, goldenrod: 14329120, gray: 8421504, green: 32768, greenyellow: 11403055, grey: 8421504, honeydew: 15794160, hotpink: 16738740, indianred: 13458524, indigo: 4915330, ivory: 16777200, khaki: 15787660, lavender: 15132410, lavenderblush: 16773365, lawngreen: 8190976, lemonchiffon: 16775885, lightblue: 11393254, lightcoral: 15761536, lightcyan: 14745599, lightgoldenrodyellow: 16448210, lightgray: 13882323, lightgreen: 9498256, lightgrey: 13882323, lightpink: 16758465, lightsalmon: 16752762, lightseagreen: 2142890, lightskyblue: 8900346, lightslategray: 7833753, lightslategrey: 7833753, lightsteelblue: 11584734, lightyellow: 16777184, lime: 65280, limegreen: 3329330, linen: 16445670, magenta: 16711935, maroon: 8388608, mediumaquamarine: 6737322, mediumblue: 205, mediumorchid: 12211667, mediumpurple: 9662683, mediumseagreen: 3978097, mediumslateblue: 8087790, mediumspringgreen: 64154, mediumturquoise: 4772300, mediumvioletred: 13047173, midnightblue: 1644912, mintcream: 16121850, mistyrose: 16770273, moccasin: 16770229, navajowhite: 16768685, navy: 128, oldlace: 16643558, olive: 8421376, olivedrab: 7048739, orange: 16753920, orangered: 16729344, orchid: 14315734, palegoldenrod: 15657130, palegreen: 10025880, paleturquoise: 11529966, palevioletred: 14381203, papayawhip: 16773077, peachpuff: 16767673, peru: 13468991, pink: 16761035, plum: 14524637, powderblue: 11591910, purple: 8388736, rebeccapurple: 6697881, red: 16711680, rosybrown: 12357519, royalblue: 4286945, saddlebrown: 9127187, salmon: 16416882, sandybrown: 16032864, seagreen: 3050327, seashell: 16774638, sienna: 10506797, silver: 12632256, skyblue: 8900331, slateblue: 6970061, slategray: 7372944, slategrey: 7372944, snow: 16775930, springgreen: 65407, steelblue: 4620980, tan: 13808780, teal: 32896, thistle: 14204888, tomato: 16737095, turquoise: 4251856, violet: 15631086, wheat: 16113331, white: 16777215, whitesmoke: 16119285, yellow: 16776960, yellowgreen: 10145074 }, mn = { h: 0, s: 0, l: 0 }, yi = { h: 0, s: 0, l: 0 };
    function cl(i, e, t) {
      return t < 0 && (t += 1), t > 1 && (t -= 1), t < 1 / 6 ? i + (e - i) * 6 * t : t < 1 / 2 ? e : t < 2 / 3 ? i + (e - i) * 6 * (2 / 3 - t) : i;
    }
    var Oe = class {
      constructor(e, t, n) {
        return this.isColor = true, this.r = 1, this.g = 1, this.b = 1, this.set(e, t, n);
      }
      set(e, t, n) {
        if (t === void 0 && n === void 0) {
          let s = e;
          s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
        } else this.setRGB(e, t, n);
        return this;
      }
      setScalar(e) {
        return this.r = e, this.g = e, this.b = e, this;
      }
      setHex(e, t = mt) {
        return e = Math.floor(e), this.r = (e >> 16 & 255) / 255, this.g = (e >> 8 & 255) / 255, this.b = (e & 255) / 255, Qe.colorSpaceToWorking(this, t), this;
      }
      setRGB(e, t, n, s = Qe.workingColorSpace) {
        return this.r = e, this.g = t, this.b = n, Qe.colorSpaceToWorking(this, s), this;
      }
      setHSL(e, t, n, s = Qe.workingColorSpace) {
        if (e = ic(e, 1), t = ze(t, 0, 1), n = ze(n, 0, 1), t === 0) this.r = this.g = this.b = n;
        else {
          let r = n <= 0.5 ? n * (1 + t) : n + t - n * t, a = 2 * n - r;
          this.r = cl(a, r, e + 1 / 3), this.g = cl(a, r, e), this.b = cl(a, r, e - 1 / 3);
        }
        return Qe.colorSpaceToWorking(this, s), this;
      }
      setStyle(e, t = mt) {
        function n(r) {
          r !== void 0 && parseFloat(r) < 1 && Pe("Color: Alpha component of " + e + " will be ignored.");
        }
        let s;
        if (s = /^(\w+)\(([^\)]*)\)/.exec(e)) {
          let r, a = s[1], o = s[2];
          switch (a) {
            case "rgb":
            case "rgba":
              if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(255, parseInt(r[1], 10)) / 255, Math.min(255, parseInt(r[2], 10)) / 255, Math.min(255, parseInt(r[3], 10)) / 255, t);
              if (r = /^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setRGB(Math.min(100, parseFloat(r[1])) / 100, Math.min(100, parseFloat(r[2])) / 100, Math.min(100, parseFloat(r[3])) / 100, t);
              break;
            case "hsl":
            case "hsla":
              if (r = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o)) return n(r[4]), this.setHSL(parseFloat(r[1]) / 360, parseFloat(r[2]) / 100, parseFloat(r[3]) / 100, t);
              break;
            default:
              Pe("Color: Unknown color model " + e);
          }
        } else if (s = /^\#([A-Fa-f\d]+)$/.exec(e)) {
          let r = s[1], a = r.length;
          if (a === 3) return this.setRGB(parseInt(r.charAt(0), 16) / 15, parseInt(r.charAt(1), 16) / 15, parseInt(r.charAt(2), 16) / 15, t);
          if (a === 6) return this.setHex(parseInt(r, 16), t);
          Pe("Color: Invalid hex color " + e);
        } else if (e && e.length > 0) return this.setColorName(e, t);
        return this;
      }
      setColorName(e, t = mt) {
        let n = bu[e.toLowerCase()];
        return n !== void 0 ? this.setHex(n, t) : Pe("Color: Unknown color " + e), this;
      }
      clone() {
        return new this.constructor(this.r, this.g, this.b);
      }
      copy(e) {
        return this.r = e.r, this.g = e.g, this.b = e.b, this;
      }
      copySRGBToLinear(e) {
        return this.r = Wn(e.r), this.g = Wn(e.g), this.b = Wn(e.b), this;
      }
      copyLinearToSRGB(e) {
        return this.r = es(e.r), this.g = es(e.g), this.b = es(e.b), this;
      }
      convertSRGBToLinear() {
        return this.copySRGBToLinear(this), this;
      }
      convertLinearToSRGB() {
        return this.copyLinearToSRGB(this), this;
      }
      getHex(e = mt) {
        return Qe.workingToColorSpace(Ht.copy(this), e), Math.round(ze(Ht.r * 255, 0, 255)) * 65536 + Math.round(ze(Ht.g * 255, 0, 255)) * 256 + Math.round(ze(Ht.b * 255, 0, 255));
      }
      getHexString(e = mt) {
        return ("000000" + this.getHex(e).toString(16)).slice(-6);
      }
      getHSL(e, t = Qe.workingColorSpace) {
        Qe.workingToColorSpace(Ht.copy(this), t);
        let n = Ht.r, s = Ht.g, r = Ht.b, a = Math.max(n, s, r), o = Math.min(n, s, r), l, c, h = (o + a) / 2;
        if (o === a) l = 0, c = 0;
        else {
          let f = a - o;
          switch (c = h <= 0.5 ? f / (a + o) : f / (2 - a - o), a) {
            case n:
              l = (s - r) / f + (s < r ? 6 : 0);
              break;
            case s:
              l = (r - n) / f + 2;
              break;
            case r:
              l = (n - s) / f + 4;
              break;
          }
          l /= 6;
        }
        return e.h = l, e.s = c, e.l = h, e;
      }
      getRGB(e, t = Qe.workingColorSpace) {
        return Qe.workingToColorSpace(Ht.copy(this), t), e.r = Ht.r, e.g = Ht.g, e.b = Ht.b, e;
      }
      getStyle(e = mt) {
        Qe.workingToColorSpace(Ht.copy(this), e);
        let t = Ht.r, n = Ht.g, s = Ht.b;
        return e !== mt ? `color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(t * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
      }
      offsetHSL(e, t, n) {
        return this.getHSL(mn), this.setHSL(mn.h + e, mn.s + t, mn.l + n);
      }
      add(e) {
        return this.r += e.r, this.g += e.g, this.b += e.b, this;
      }
      addColors(e, t) {
        return this.r = e.r + t.r, this.g = e.g + t.g, this.b = e.b + t.b, this;
      }
      addScalar(e) {
        return this.r += e, this.g += e, this.b += e, this;
      }
      sub(e) {
        return this.r = Math.max(0, this.r - e.r), this.g = Math.max(0, this.g - e.g), this.b = Math.max(0, this.b - e.b), this;
      }
      multiply(e) {
        return this.r *= e.r, this.g *= e.g, this.b *= e.b, this;
      }
      multiplyScalar(e) {
        return this.r *= e, this.g *= e, this.b *= e, this;
      }
      lerp(e, t) {
        return this.r += (e.r - this.r) * t, this.g += (e.g - this.g) * t, this.b += (e.b - this.b) * t, this;
      }
      lerpColors(e, t, n) {
        return this.r = e.r + (t.r - e.r) * n, this.g = e.g + (t.g - e.g) * n, this.b = e.b + (t.b - e.b) * n, this;
      }
      lerpHSL(e, t) {
        this.getHSL(mn), e.getHSL(yi), mn.s === 0 && (mn.h = yi.h), yi.s === 0 && (yi.h = mn.h);
        let n = Bs(mn.h, yi.h, t), s = Bs(mn.s, yi.s, t), r = Bs(mn.l, yi.l, t);
        return this.setHSL(n, s, r), this;
      }
      setFromVector3(e) {
        return this.r = e.x, this.g = e.y, this.b = e.z, this;
      }
      applyMatrix3(e) {
        let t = this.r, n = this.g, s = this.b, r = e.elements;
        return this.r = r[0] * t + r[3] * n + r[6] * s, this.g = r[1] * t + r[4] * n + r[7] * s, this.b = r[2] * t + r[5] * n + r[8] * s, this;
      }
      equals(e) {
        return e.r === this.r && e.g === this.g && e.b === this.b;
      }
      fromArray(e, t = 0) {
        return this.r = e[t], this.g = e[t + 1], this.b = e[t + 2], this;
      }
      toArray(e = [], t = 0) {
        return e[t] = this.r, e[t + 1] = this.g, e[t + 2] = this.b, e;
      }
      fromBufferAttribute(e, t) {
        return this.r = e.getX(t), this.g = e.getY(t), this.b = e.getZ(t), this;
      }
      toJSON() {
        return this.getHex();
      }
      *[Symbol.iterator]() {
        yield this.r, yield this.g, yield this.b;
      }
    }, Ht = new Oe();
    Oe.NAMES = bu;
    var Qs = class i {
      constructor(e, t = 25e-5) {
        this.isFogExp2 = true, this.name = "", this.color = new Oe(e), this.density = t;
      }
      clone() {
        return new i(this.color, this.density);
      }
      toJSON() {
        return { type: "FogExp2", name: this.name, color: this.color.getHex(), density: this.density };
      }
    };
    var Ws = class extends Ut {
      constructor() {
        super(), this.isScene = true, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.backgroundRotation = new Yn(), this.environmentIntensity = 1, this.environmentRotation = new Yn(), this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
      }
      copy(e, t) {
        return super.copy(e, t), this.background = e.background !== null ? e.background.clone() : null, this.environment = e.environment !== null ? e.environment.clone() : null, this.fog = e.fog !== null ? e.fog.clone() : null, this.backgroundBlurriness = e.backgroundBlurriness, this.backgroundIntensity = e.backgroundIntensity, this.backgroundRotation.copy(e.backgroundRotation), this.environmentIntensity = e.environmentIntensity, this.environmentRotation.copy(e.environmentRotation), this.overrideMaterial = e.overrideMaterial !== null ? e.overrideMaterial.clone() : null, this.matrixAutoUpdate = e.matrixAutoUpdate, this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return this.fog !== null && (t.object.fog = this.fog.toJSON()), t.object.backgroundBlurriness = this.backgroundBlurriness, t.object.backgroundIntensity = this.backgroundIntensity, t.object.backgroundRotation = this.backgroundRotation.toArray(), t.object.environmentIntensity = this.environmentIntensity, t.object.environmentRotation = this.environmentRotation.toArray(), t;
      }
    }, gn = new B(), zn = new B(), hl = new B(), Xn = new B(), Bi = new B(), ki = new B(), Mh = new B(), ul = new B(), dl = new B(), fl = new B(), pl = new st(), ml = new st(), gl = new st(), ls = class i {
      constructor(e = new B(), t = new B(), n = new B()) {
        this.a = e, this.b = t, this.c = n;
      }
      static getNormal(e, t, n, s) {
        s.subVectors(n, t), gn.subVectors(e, t), s.cross(gn);
        let r = s.lengthSq();
        return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
      }
      static getBarycoord(e, t, n, s, r) {
        gn.subVectors(s, t), zn.subVectors(n, t), hl.subVectors(e, t);
        let a = gn.dot(gn), o = gn.dot(zn), l = gn.dot(hl), c = zn.dot(zn), h = zn.dot(hl), f = a * c - o * o;
        if (f === 0) return r.set(0, 0, 0), null;
        let u = 1 / f, g = (c * l - o * h) * u, _ = (a * h - o * l) * u;
        return r.set(1 - g - _, _, g);
      }
      static containsPoint(e, t, n, s) {
        return this.getBarycoord(e, t, n, s, Xn) === null ? false : Xn.x >= 0 && Xn.y >= 0 && Xn.x + Xn.y <= 1;
      }
      static getInterpolation(e, t, n, s, r, a, o, l) {
        return this.getBarycoord(e, t, n, s, Xn) === null ? (l.x = 0, l.y = 0, "z" in l && (l.z = 0), "w" in l && (l.w = 0), null) : (l.setScalar(0), l.addScaledVector(r, Xn.x), l.addScaledVector(a, Xn.y), l.addScaledVector(o, Xn.z), l);
      }
      static getInterpolatedAttribute(e, t, n, s, r, a) {
        return pl.setScalar(0), ml.setScalar(0), gl.setScalar(0), pl.fromBufferAttribute(e, t), ml.fromBufferAttribute(e, n), gl.fromBufferAttribute(e, s), a.setScalar(0), a.addScaledVector(pl, r.x), a.addScaledVector(ml, r.y), a.addScaledVector(gl, r.z), a;
      }
      static isFrontFacing(e, t, n, s) {
        return gn.subVectors(n, t), zn.subVectors(e, t), gn.cross(zn).dot(s) < 0;
      }
      set(e, t, n) {
        return this.a.copy(e), this.b.copy(t), this.c.copy(n), this;
      }
      setFromPointsAndIndices(e, t, n, s) {
        return this.a.copy(e[t]), this.b.copy(e[n]), this.c.copy(e[s]), this;
      }
      setFromAttributeAndIndices(e, t, n, s) {
        return this.a.fromBufferAttribute(e, t), this.b.fromBufferAttribute(e, n), this.c.fromBufferAttribute(e, s), this;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return this.a.copy(e.a), this.b.copy(e.b), this.c.copy(e.c), this;
      }
      getArea() {
        return gn.subVectors(this.c, this.b), zn.subVectors(this.a, this.b), gn.cross(zn).length() * 0.5;
      }
      getMidpoint(e) {
        return e.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
      }
      getNormal(e) {
        return i.getNormal(this.a, this.b, this.c, e);
      }
      getPlane(e) {
        return e.setFromCoplanarPoints(this.a, this.b, this.c);
      }
      getBarycoord(e, t) {
        return i.getBarycoord(e, this.a, this.b, this.c, t);
      }
      getInterpolation(e, t, n, s, r) {
        return i.getInterpolation(e, this.a, this.b, this.c, t, n, s, r);
      }
      containsPoint(e) {
        return i.containsPoint(e, this.a, this.b, this.c);
      }
      isFrontFacing(e) {
        return i.isFrontFacing(this.a, this.b, this.c, e);
      }
      intersectsBox(e) {
        return e.intersectsTriangle(this);
      }
      closestPointToPoint(e, t) {
        let n = this.a, s = this.b, r = this.c, a, o;
        Bi.subVectors(s, n), ki.subVectors(r, n), ul.subVectors(e, n);
        let l = Bi.dot(ul), c = ki.dot(ul);
        if (l <= 0 && c <= 0) return t.copy(n);
        dl.subVectors(e, s);
        let h = Bi.dot(dl), f = ki.dot(dl);
        if (h >= 0 && f <= h) return t.copy(s);
        let u = l * f - h * c;
        if (u <= 0 && l >= 0 && h <= 0 && l - h > 0) return a = l / (l - h), t.copy(n).addScaledVector(Bi, a);
        fl.subVectors(e, r);
        let g = Bi.dot(fl), _ = ki.dot(fl);
        if (_ >= 0 && g <= _) return t.copy(r);
        let M = g * c - l * _;
        if (M <= 0 && c >= 0 && _ <= 0) return o = c / (c - _), t.copy(n).addScaledVector(ki, o);
        let m = h * _ - g * f;
        if (m <= 0 && f - h >= 0 && g - _ >= 0) return Mh.subVectors(r, s), o = (f - h) / (f - h + (g - _)), t.copy(s).addScaledVector(Mh, o);
        let p = 1 / (m + M + u);
        return a = M * p, o = u * p, t.copy(n).addScaledVector(Bi, a).addScaledVector(ki, o);
      }
      equals(e) {
        return e.a.equals(this.a) && e.b.equals(this.b) && e.c.equals(this.c);
      }
    }, Pn = class {
      constructor(e = new B(1 / 0, 1 / 0, 1 / 0), t = new B(-1 / 0, -1 / 0, -1 / 0)) {
        this.isBox3 = true, this.min = e, this.max = t;
      }
      set(e, t) {
        return this.min.copy(e), this.max.copy(t), this;
      }
      setFromArray(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t += 3) this.expandByPoint(_n.fromArray(e, t));
        return this;
      }
      setFromBufferAttribute(e) {
        this.makeEmpty();
        for (let t = 0, n = e.count; t < n; t++) this.expandByPoint(_n.fromBufferAttribute(e, t));
        return this;
      }
      setFromPoints(e) {
        this.makeEmpty();
        for (let t = 0, n = e.length; t < n; t++) this.expandByPoint(e[t]);
        return this;
      }
      setFromCenterAndSize(e, t) {
        let n = _n.copy(t).multiplyScalar(0.5);
        return this.min.copy(e).sub(n), this.max.copy(e).add(n), this;
      }
      setFromObject(e, t = false) {
        return this.makeEmpty(), this.expandByObject(e, t);
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        return this.min.copy(e.min), this.max.copy(e.max), this;
      }
      makeEmpty() {
        return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
      }
      isEmpty() {
        return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
      }
      getCenter(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.addVectors(this.min, this.max).multiplyScalar(0.5);
      }
      getSize(e) {
        return this.isEmpty() ? e.set(0, 0, 0) : e.subVectors(this.max, this.min);
      }
      expandByPoint(e) {
        return this.min.min(e), this.max.max(e), this;
      }
      expandByVector(e) {
        return this.min.sub(e), this.max.add(e), this;
      }
      expandByScalar(e) {
        return this.min.addScalar(-e), this.max.addScalar(e), this;
      }
      expandByObject(e, t = false) {
        e.updateWorldMatrix(false, false);
        let n = e.geometry;
        if (n !== void 0) {
          let r = n.getAttribute("position");
          if (t === true && r !== void 0 && e.isInstancedMesh !== true && e.isBatchedMesh !== true) for (let a = 0, o = r.count; a < o; a++) e.isMesh === true ? e.getVertexPosition(a, _n) : _n.fromBufferAttribute(r, a), _n.applyMatrix4(e.matrixWorld), this.expandByPoint(_n);
          else e.boundingBox !== void 0 ? (e.boundingBox === null && e.computeBoundingBox(), zr.copy(e.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), zr.copy(n.boundingBox)), zr.applyMatrix4(e.matrixWorld), this.union(zr);
        }
        let s = e.children;
        for (let r = 0, a = s.length; r < a; r++) this.expandByObject(s[r], t);
        return this;
      }
      containsPoint(e) {
        return e.x >= this.min.x && e.x <= this.max.x && e.y >= this.min.y && e.y <= this.max.y && e.z >= this.min.z && e.z <= this.max.z;
      }
      containsBox(e) {
        return this.min.x <= e.min.x && e.max.x <= this.max.x && this.min.y <= e.min.y && e.max.y <= this.max.y && this.min.z <= e.min.z && e.max.z <= this.max.z;
      }
      getParameter(e, t) {
        return t.set((e.x - this.min.x) / (this.max.x - this.min.x), (e.y - this.min.y) / (this.max.y - this.min.y), (e.z - this.min.z) / (this.max.z - this.min.z));
      }
      intersectsBox(e) {
        return e.max.x >= this.min.x && e.min.x <= this.max.x && e.max.y >= this.min.y && e.min.y <= this.max.y && e.max.z >= this.min.z && e.min.z <= this.max.z;
      }
      intersectsSphere(e) {
        return e.isEmpty() ? false : (this.clampPoint(e.center, _n), _n.distanceToSquared(e.center) <= e.radius * e.radius);
      }
      intersectsPlane(e) {
        let t, n;
        return e.normal.x > 0 ? (t = e.normal.x * this.min.x, n = e.normal.x * this.max.x) : (t = e.normal.x * this.max.x, n = e.normal.x * this.min.x), e.normal.y > 0 ? (t += e.normal.y * this.min.y, n += e.normal.y * this.max.y) : (t += e.normal.y * this.max.y, n += e.normal.y * this.min.y), e.normal.z > 0 ? (t += e.normal.z * this.min.z, n += e.normal.z * this.max.z) : (t += e.normal.z * this.max.z, n += e.normal.z * this.min.z), t <= -e.constant && n >= -e.constant;
      }
      intersectsTriangle(e) {
        if (this.isEmpty() || (this.getCenter(Cs), Xr.subVectors(this.max, Cs), Vi.subVectors(e.a, Cs), Gi.subVectors(e.b, Cs), zi.subVectors(e.c, Cs), !_l(pf, Vi, Gi, zi, Xr))) return false;
        ii.subVectors(Gi, Vi), si.subVectors(zi, Gi), Ti.subVectors(Vi, zi);
        let t = [0, -ii.z, ii.y, 0, -si.z, si.y, 0, -Ti.z, Ti.y, ii.z, 0, -ii.x, si.z, 0, -si.x, Ti.z, 0, -Ti.x, -ii.y, ii.x, 0, -si.y, si.x, 0, -Ti.y, Ti.x, 0];
        return _l(t, Vi, Gi, zi, Xr) ? ($r.crossVectors(ii, si), t = [$r.x, $r.y, $r.z], _l(t, Vi, Gi, zi, Xr)) : false;
      }
      clampPoint(e, t) {
        return t.copy(e).clamp(this.min, this.max);
      }
      distanceToPoint(e) {
        return this.clampPoint(e, _n).distanceTo(e);
      }
      getBoundingSphere(e) {
        return this.isEmpty() ? e.makeEmpty() : (this.getCenter(e.center), e.radius = this.getSize(_n).length() * 0.5), e;
      }
      intersect(e) {
        return this.min.max(e.min), this.max.min(e.max), this.isEmpty() && this.makeEmpty(), this;
      }
      union(e) {
        return this.min.min(e.min), this.max.max(e.max), this;
      }
      applyMatrix4(e) {
        return this.isEmpty() ? this : ($n[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(e), $n[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(e), $n[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(e), $n[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(e), $n[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(e), $n[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(e), $n[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(e), $n[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(e), this.setFromPoints($n), this);
      }
      translate(e) {
        return this.min.add(e), this.max.add(e), this;
      }
      equals(e) {
        return e.min.equals(this.min) && e.max.equals(this.max);
      }
      toJSON() {
        return { min: this.min.toArray(), max: this.max.toArray() };
      }
      fromJSON(e) {
        return this.min.fromArray(e.min), this.max.fromArray(e.max), this;
      }
    }, $n = [new B(), new B(), new B(), new B(), new B(), new B(), new B(), new B()], _n = new B(), zr = new Pn(), Vi = new B(), Gi = new B(), zi = new B(), ii = new B(), si = new B(), Ti = new B(), Cs = new B(), Xr = new B(), $r = new B(), bi = new B(), pf = [1, 0, 0, 0, 1, 0, 0, 0, 1];
    function _l(i, e, t, n, s) {
      for (let r = 0, a = i.length - 3; r <= a; r += 3) {
        bi.fromArray(i, r);
        let o = s.x * Math.abs(bi.x) + s.y * Math.abs(bi.y) + s.z * Math.abs(bi.z), l = e.dot(bi), c = t.dot(bi), h = n.dot(bi);
        if (Math.max(-Math.max(l, c, h), Math.min(l, c, h)) > o) return false;
      }
      return true;
    }
    var St = new B(), Qr = new Le(), mf = 0, ln = class extends wn {
      constructor(e, t, n = false) {
        if (super(), Array.isArray(e)) throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
        this.isBufferAttribute = true, Object.defineProperty(this, "id", { value: mf++ }), this.name = "", this.array = e, this.itemSize = t, this.count = e !== void 0 ? e.length / t : 0, this.normalized = n, this.usage = tc, this.updateRanges = [], this.gpuType = qt, this.version = 0, this._normalizationScale = e !== void 0 ? Do(e) : void 0;
      }
      onUploadCallback() {
      }
      set needsUpdate(e) {
        e === true && this.version++;
      }
      setUsage(e) {
        return this.usage = e, this;
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(e) {
        return this.name = e.name, this.array = new e.array.constructor(e.array), this.itemSize = e.itemSize, this.count = e.count, this.normalized = e.normalized, this.usage = e.usage, this.gpuType = e.gpuType, this._normalizationScale = e._normalizationScale, this;
      }
      copyAt(e, t, n) {
        e *= this.itemSize, n *= t.itemSize;
        for (let s = 0, r = this.itemSize; s < r; s++) this.array[e + s] = t.array[n + s];
        return this;
      }
      copyArray(e) {
        return this.array.set(e), this;
      }
      applyMatrix3(e) {
        if (this.itemSize === 2) for (let t = 0, n = this.count; t < n; t++) Qr.fromBufferAttribute(this, t), Qr.applyMatrix3(e), this.setXY(t, Qr.x, Qr.y);
        else if (this.itemSize === 3) for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyMatrix3(e), this.setXYZ(t, St.x, St.y, St.z);
        return this;
      }
      applyMatrix4(e) {
        for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyMatrix4(e), this.setXYZ(t, St.x, St.y, St.z);
        return this;
      }
      applyNormalMatrix(e) {
        for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.applyNormalMatrix(e), this.setXYZ(t, St.x, St.y, St.z);
        return this;
      }
      transformDirection(e) {
        for (let t = 0, n = this.count; t < n; t++) St.fromBufferAttribute(this, t), St.transformDirection(e), this.setXYZ(t, St.x, St.y, St.z);
        return this;
      }
      set(e, t = 0) {
        return this.array.set(e, t), this;
      }
      getComponent(e, t) {
        let n = this.array[e * this.itemSize + t];
        return this.normalized && (n = this._denormalize(n)), n;
      }
      setComponent(e, t, n) {
        return this.normalized && (n = this._normalize(n)), this.array[e * this.itemSize + t] = n, this;
      }
      getX(e) {
        let t = this.array[e * this.itemSize];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setX(e, t) {
        return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize] = t, this;
      }
      getY(e) {
        let t = this.array[e * this.itemSize + 1];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setY(e, t) {
        return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 1] = t, this;
      }
      getZ(e) {
        let t = this.array[e * this.itemSize + 2];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setZ(e, t) {
        return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 2] = t, this;
      }
      getW(e) {
        let t = this.array[e * this.itemSize + 3];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setW(e, t) {
        return this.normalized && (t = this._normalize(t)), this.array[e * this.itemSize + 3] = t, this;
      }
      setXY(e, t, n) {
        return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.array[e + 0] = t, this.array[e + 1] = n, this;
      }
      setXYZ(e, t, n, s) {
        return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this;
      }
      setXYZW(e, t, n, s, r) {
        return e *= this.itemSize, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s), r = this._normalize(r)), this.array[e + 0] = t, this.array[e + 1] = n, this.array[e + 2] = s, this.array[e + 3] = r, this;
      }
      onUpload(e) {
        return this.onUploadCallback = e, this;
      }
      clone() {
        return new this.constructor(this.array, this.itemSize).copy(this);
      }
      toJSON() {
        let e = { itemSize: this.itemSize, type: this.array.constructor.name, array: Array.from(this.array), normalized: this.normalized };
        return e.name = this.name, e.usage = this.usage, e.gpuType = this.gpuType, e;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      _denormalize(e) {
        let t = this._normalizationScale;
        return t !== void 0 ? Math.max(e / t, -1) : sc(e, this.array);
      }
      _normalize(e) {
        let t = this._normalizationScale;
        return t !== void 0 ? Math.round(e * t) : rc(e, this.array);
      }
    };
    var Ys = class extends ln {
      constructor(e, t, n) {
        super(new Uint16Array(e), t, n);
      }
    };
    var Zs = class extends ln {
      constructor(e, t, n) {
        super(new Uint32Array(e), t, n);
      }
    };
    var Ke = class extends ln {
      constructor(e, t, n) {
        super(new Float32Array(e), t, n);
      }
    }, gf = new Pn(), Ps = new B(), xl = new B(), ai = class {
      constructor(e = new B(), t = -1) {
        this.isSphere = true, this.center = e, this.radius = t;
      }
      set(e, t) {
        return this.center.copy(e), this.radius = t, this;
      }
      setFromPoints(e, t) {
        let n = this.center;
        t !== void 0 ? n.copy(t) : gf.setFromPoints(e).getCenter(n);
        let s = 0;
        for (let r = 0, a = e.length; r < a; r++) s = Math.max(s, n.distanceToSquared(e[r]));
        return this.radius = Math.sqrt(s), this;
      }
      copy(e) {
        return this.center.copy(e.center), this.radius = e.radius, this;
      }
      isEmpty() {
        return this.radius < 0;
      }
      makeEmpty() {
        return this.center.set(0, 0, 0), this.radius = -1, this;
      }
      containsPoint(e) {
        return this.radius >= 0 && e.distanceToSquared(this.center) <= this.radius * this.radius;
      }
      distanceToPoint(e) {
        return e.distanceTo(this.center) - this.radius;
      }
      intersectsSphere(e) {
        if (this.isEmpty() || e.isEmpty()) return false;
        let t = this.radius + e.radius;
        return e.center.distanceToSquared(this.center) <= t * t;
      }
      intersectsBox(e) {
        return e.intersectsSphere(this);
      }
      intersectsPlane(e) {
        return Math.abs(e.distanceToPoint(this.center)) <= this.radius;
      }
      clampPoint(e, t) {
        let n = this.center.distanceToSquared(e);
        return t.copy(e), n > this.radius * this.radius && (t.sub(this.center).normalize(), t.multiplyScalar(this.radius).add(this.center)), t;
      }
      getBoundingBox(e) {
        return this.isEmpty() ? (e.makeEmpty(), e) : (e.set(this.center, this.center), e.expandByScalar(this.radius), e);
      }
      applyMatrix4(e) {
        return this.center.applyMatrix4(e), this.radius = this.radius * e.getMaxScaleOnAxis(), this;
      }
      translate(e) {
        return this.center.add(e), this;
      }
      expandByPoint(e) {
        if (this.isEmpty()) return this.center.copy(e), this.radius = 0, this;
        Ps.subVectors(e, this.center);
        let t = Ps.lengthSq();
        if (t > this.radius * this.radius) {
          let n = Math.sqrt(t), s = (n - this.radius) * 0.5;
          this.center.addScaledVector(Ps, s / n), this.radius += s;
        }
        return this;
      }
      union(e) {
        return e.isEmpty() ? this : this.isEmpty() ? (this.copy(e), this) : (this.center.equals(e.center) === true ? this.radius = Math.max(this.radius, e.radius) : (xl.subVectors(e.center, this.center).setLength(e.radius), this.expandByPoint(Ps.copy(e.center).add(xl)), this.expandByPoint(Ps.copy(e.center).sub(xl))), this);
      }
      equals(e) {
        return e.center.equals(this.center) && e.radius === this.radius;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { radius: this.radius, center: this.center.toArray() };
      }
      fromJSON(e) {
        return this.radius = e.radius, this.center.fromArray(e.center), this;
      }
    }, _f = 0, rn = new je(), Sl = new Ut(), Xi = new B(), Zt = new Pn(), Us = new Pn(), En = new B(), Wr = new B(), Yr = new B(), Lt = class i extends wn {
      constructor() {
        super(), this.isBufferGeometry = true, Object.defineProperty(this, "id", { value: _f++ }), this.uuid = mi(), this.name = "", this.type = "BufferGeometry", this.index = null, this.indirect = null, this.indirectOffset = 0, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = false, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {}, this._transformed = false;
      }
      getIndex() {
        return this.index;
      }
      setIndex(e) {
        return Array.isArray(e) ? this.index = new (Bd(e) ? Zs : Ys)(e, 1) : this.index = e, this;
      }
      setIndirect(e, t = 0) {
        return this.indirect = e, this.indirectOffset = t, this;
      }
      getIndirect() {
        return this.indirect;
      }
      getAttribute(e) {
        return this.attributes[e];
      }
      setAttribute(e, t) {
        return this.attributes[e] = t, this;
      }
      deleteAttribute(e) {
        return delete this.attributes[e], this;
      }
      hasAttribute(e) {
        return this.attributes[e] !== void 0;
      }
      addGroup(e, t, n = 0) {
        this.groups.push({ start: e, count: t, materialIndex: n });
      }
      clearGroups() {
        this.groups = [];
      }
      setDrawRange(e, t) {
        this.drawRange.start = e, this.drawRange.count = t;
      }
      applyMatrix4(e) {
        let t = this.attributes.position;
        t !== void 0 && (t.applyMatrix4(e), t.needsUpdate = true);
        let n = this.attributes.normal;
        if (n !== void 0) {
          let r = new De().getNormalMatrix(e);
          n.applyNormalMatrix(r), n.needsUpdate = true;
        }
        let s = this.attributes.tangent;
        return s !== void 0 && (s.transformDirection(e), s.needsUpdate = true), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this._transformed = true, this;
      }
      applyQuaternion(e) {
        return rn.makeRotationFromQuaternion(e), this.applyMatrix4(rn), this;
      }
      rotateX(e) {
        return rn.makeRotationX(e), this.applyMatrix4(rn), this;
      }
      rotateY(e) {
        return rn.makeRotationY(e), this.applyMatrix4(rn), this;
      }
      rotateZ(e) {
        return rn.makeRotationZ(e), this.applyMatrix4(rn), this;
      }
      translate(e, t, n) {
        return rn.makeTranslation(e, t, n), this.applyMatrix4(rn), this;
      }
      scale(e, t, n) {
        return rn.makeScale(e, t, n), this.applyMatrix4(rn), this;
      }
      lookAt(e) {
        return Sl.lookAt(e), Sl.updateMatrix(), this.applyMatrix4(Sl.matrix), this;
      }
      center() {
        return this.computeBoundingBox(), this.boundingBox.getCenter(Xi).negate(), this.translate(Xi.x, Xi.y, Xi.z), this;
      }
      setFromPoints(e) {
        let t = this.getAttribute("position");
        if (t === void 0) {
          let n = [];
          for (let s = 0, r = e.length; s < r; s++) {
            let a = e[s];
            n.push(a.x, a.y, a.z || 0);
          }
          this.setAttribute("position", new Ke(n, 3));
        } else {
          let n = Math.min(e.length, t.count);
          for (let s = 0; s < n; s++) {
            let r = e[s];
            t.setXYZ(s, r.x, r.y, r.z || 0);
          }
          e.length > t.count && Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."), t.needsUpdate = true;
        }
        return this;
      }
      computeBoundingBox() {
        this.boundingBox === null && (this.boundingBox = new Pn());
        let e = this.attributes.position, t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
          Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.", this), this.boundingBox.set(new B(-1 / 0, -1 / 0, -1 / 0), new B(1 / 0, 1 / 0, 1 / 0));
          return;
        }
        if (e !== void 0) {
          if (this.boundingBox.setFromBufferAttribute(e), t) for (let n = 0, s = t.length; n < s; n++) {
            let r = t[n];
            Zt.setFromBufferAttribute(r), this.morphTargetsRelative ? (Wr.addVectors(this.boundingBox.min, Zt.min), Yr.addVectors(this.boundingBox.max, Zt.max), this.boundingBox.expandByPoint(Wr), this.boundingBox.expandByPoint(Yr)) : (this.boundingBox.expandByPoint(Zt.min), this.boundingBox.expandByPoint(Zt.max));
          }
        } else this.boundingBox.makeEmpty();
        (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
      }
      computeBoundingSphere() {
        this.boundingSphere === null && (this.boundingSphere = new ai());
        let e = this.attributes.position, t = this.morphAttributes.position;
        if (e && e.isGLBufferAttribute) {
          Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.", this), this.boundingSphere.set(new B(), 1 / 0);
          return;
        }
        if (e) {
          let n = this.boundingSphere.center;
          if (Zt.setFromBufferAttribute(e), t) for (let r = 0, a = t.length; r < a; r++) {
            let o = t[r];
            Us.setFromBufferAttribute(o), this.morphTargetsRelative ? (Wr.addVectors(Zt.min, Us.min), Yr.addVectors(Zt.max, Us.max), Zt.expandByPoint(Wr), Zt.expandByPoint(Yr)) : (Zt.expandByPoint(Us.min), Zt.expandByPoint(Us.max));
          }
          Zt.getCenter(n);
          let s = 0;
          for (let r = 0, a = e.count; r < a; r++) En.fromBufferAttribute(e, r), s = Math.max(s, n.distanceToSquared(En));
          if (t) for (let r = 0, a = t.length; r < a; r++) {
            let o = t[r], l = this.morphTargetsRelative;
            for (let c = 0, h = o.count; c < h; c++) En.fromBufferAttribute(o, c), l && (Xi.fromBufferAttribute(e, c), En.add(Xi)), s = Math.max(s, n.distanceToSquared(En));
          }
          this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
        }
      }
      computeTangents() {
        let e = this.index, t = this.attributes;
        if (e === null || t.position === void 0 || t.normal === void 0 || t.uv === void 0) {
          Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
          return;
        }
        let n = t.position, s = t.normal, r = t.uv, a = this.getAttribute("tangent");
        (a === void 0 || a.count !== n.count) && (a = new ln(new Float32Array(4 * n.count), 4), this.setAttribute("tangent", a));
        let o = [], l = [], c = new Uint8Array(n.count);
        for (let U = 0; U < n.count; U++) o[U] = new B(), l[U] = new B();
        let h = new B(), f = new B(), u = new B(), g = new Le(), _ = new Le(), M = new Le(), m = new B(), p = new B();
        function b(U, R, F) {
          c[U] = c[R] = c[F] = 1, h.fromBufferAttribute(n, U), f.fromBufferAttribute(n, R), u.fromBufferAttribute(n, F), g.fromBufferAttribute(r, U), _.fromBufferAttribute(r, R), M.fromBufferAttribute(r, F), f.sub(h), u.sub(h), _.sub(g), M.sub(g);
          let O = 1 / (_.x * M.y - M.x * _.y);
          isFinite(O) && (m.copy(f).multiplyScalar(M.y).addScaledVector(u, -_.y).multiplyScalar(O), p.copy(u).multiplyScalar(_.x).addScaledVector(f, -M.x).multiplyScalar(O), o[U].add(m), o[R].add(m), o[F].add(m), l[U].add(p), l[R].add(p), l[F].add(p));
        }
        let w = this.groups;
        w.length === 0 && (w = [{ start: 0, count: e.count }]);
        for (let U = 0, R = w.length; U < R; ++U) {
          let F = w[U], O = F.start, P = F.count;
          for (let H = O, z = Math.min(e.count, O + P); H < z; H += 3) b(e.getX(H + 0), e.getX(H + 1), e.getX(H + 2));
        }
        let E = new B(), A = new B(), y = new B(), d = new B();
        function v(U) {
          y.fromBufferAttribute(s, U), d.copy(y);
          let R = o[U];
          E.copy(R), E.sub(y.multiplyScalar(y.dot(R))).normalize(), E.lengthSq() === 0 && (Math.abs(d.x) < 0.9 ? E.set(1, 0, 0) : E.set(0, 1, 0), E.crossVectors(d, E).normalize()), A.crossVectors(d, R);
          let O = A.dot(l[U]) < 0 ? -1 : 1;
          a.setXYZW(U, E.x, E.y, E.z, O);
        }
        for (let U = 0, R = n.count; U < R; ++U) c[U] && v(U);
        this._transformed = true;
      }
      computeVertexNormals() {
        let e = this.index, t = this.getAttribute("position");
        if (t !== void 0) {
          let n = this.getAttribute("normal");
          if (n === void 0 || n.count !== t.count) n = new ln(new Float32Array(t.count * 3), 3), this.setAttribute("normal", n);
          else for (let u = 0, g = n.count; u < g; u++) n.setXYZ(u, 0, 0, 0);
          let s = new B(), r = new B(), a = new B(), o = new B(), l = new B(), c = new B(), h = new B(), f = new B();
          if (e) for (let u = 0, g = e.count; u < g; u += 3) {
            let _ = e.getX(u + 0), M = e.getX(u + 1), m = e.getX(u + 2);
            s.fromBufferAttribute(t, _), r.fromBufferAttribute(t, M), a.fromBufferAttribute(t, m), h.subVectors(a, r), f.subVectors(s, r), h.cross(f), o.fromBufferAttribute(n, _), l.fromBufferAttribute(n, M), c.fromBufferAttribute(n, m), o.add(h), l.add(h), c.add(h), n.setXYZ(_, o.x, o.y, o.z), n.setXYZ(M, l.x, l.y, l.z), n.setXYZ(m, c.x, c.y, c.z);
          }
          else for (let u = 0, g = t.count; u < g; u += 3) s.fromBufferAttribute(t, u + 0), r.fromBufferAttribute(t, u + 1), a.fromBufferAttribute(t, u + 2), h.subVectors(a, r), f.subVectors(s, r), h.cross(f), n.setXYZ(u + 0, h.x, h.y, h.z), n.setXYZ(u + 1, h.x, h.y, h.z), n.setXYZ(u + 2, h.x, h.y, h.z);
          this.normalizeNormals(), n.needsUpdate = true;
        }
      }
      normalizeNormals() {
        let e = this.attributes.normal;
        for (let t = 0, n = e.count; t < n; t++) En.fromBufferAttribute(e, t), En.normalize(), e.setXYZ(t, En.x, En.y, En.z);
      }
      toNonIndexed() {
        function e(o, l) {
          let c = o.array, h = o.itemSize, f = o.normalized, u = new c.constructor(l.length * h), g = 0, _ = 0;
          for (let M = 0, m = l.length; M < m; M++) {
            o.isInterleavedBufferAttribute ? g = l[M] * o.data.stride + o.offset : g = l[M] * h;
            for (let p = 0; p < h; p++) u[_++] = c[g++];
          }
          return new ln(u, h, f);
        }
        if (this.index === null) return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
        let t = new i(), n = this.index.array, s = this.attributes;
        for (let o in s) {
          let l = s[o], c = e(l, n);
          t.setAttribute(o, c);
        }
        let r = this.morphAttributes;
        for (let o in r) {
          let l = [], c = r[o];
          for (let h = 0, f = c.length; h < f; h++) {
            let u = c[h], g = e(u, n);
            l.push(g);
          }
          t.morphAttributes[o] = l;
        }
        t.morphTargetsRelative = this.morphTargetsRelative;
        let a = this.groups;
        for (let o = 0, l = a.length; o < l; o++) {
          let c = a[o];
          t.addGroup(c.start, c.count, c.materialIndex);
        }
        return t;
      }
      toJSON() {
        let e = { metadata: { version: 4.7, type: "BufferGeometry", generator: "BufferGeometry.toJSON" } };
        if (e.uuid = this.uuid, e.type = this.parameters !== void 0 && this._transformed === true ? "BufferGeometry" : this.type, e.name = this.name, Object.keys(this.userData).length > 0 && (e.userData = this.userData), this.parameters !== void 0 && this._transformed !== true) {
          let l = this.parameters;
          for (let c in l) l[c] !== void 0 && (e[c] = l[c]);
          return e;
        }
        e.data = { attributes: {} };
        let t = this.index;
        t !== null && (e.data.index = { type: t.array.constructor.name, array: Array.prototype.slice.call(t.array) });
        let n = this.attributes;
        for (let l in n) {
          let c = n[l];
          e.data.attributes[l] = c.toJSON(e.data);
        }
        let s = {}, r = false;
        for (let l in this.morphAttributes) {
          let c = this.morphAttributes[l], h = [];
          for (let f = 0, u = c.length; f < u; f++) {
            let g = c[f];
            h.push(g.toJSON(e.data));
          }
          h.length > 0 && (s[l] = h, r = true);
        }
        r && (e.data.morphAttributes = s, e.data.morphTargetsRelative = this.morphTargetsRelative);
        let a = this.groups;
        a.length > 0 && (e.data.groups = JSON.parse(JSON.stringify(a)));
        let o = this.boundingSphere;
        return o !== null && (e.data.boundingSphere = o.toJSON()), e;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
        let t = {};
        this.name = e.name;
        let n = e.index;
        n !== null && this.setIndex(n.clone());
        let s = e.attributes;
        for (let c in s) {
          let h = s[c];
          this.setAttribute(c, h.clone(t));
        }
        let r = e.morphAttributes;
        for (let c in r) {
          let h = [], f = r[c];
          for (let u = 0, g = f.length; u < g; u++) h.push(f[u].clone(t));
          this.morphAttributes[c] = h;
        }
        this.morphTargetsRelative = e.morphTargetsRelative;
        let a = e.groups;
        for (let c = 0, h = a.length; c < h; c++) {
          let f = a[c];
          this.addGroup(f.start, f.count, f.materialIndex);
        }
        let o = e.boundingBox;
        o !== null && (this.boundingBox = o.clone());
        let l = e.boundingSphere;
        return l !== null && (this.boundingSphere = l.clone()), this.drawRange.start = e.drawRange.start, this.drawRange.count = e.drawRange.count, this.userData = e.userData, this._transformed = e._transformed, this;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
    }, Pa = class {
      constructor(e, t) {
        this.isInterleavedBuffer = true, this.array = e, this.stride = t, this.count = e !== void 0 ? e.length / t : 0, this.usage = tc, this.updateRanges = [], this.version = 0, this.uuid = mi();
      }
      onUploadCallback() {
      }
      set needsUpdate(e) {
        e === true && this.version++;
      }
      setUsage(e) {
        return this.usage = e, this;
      }
      addUpdateRange(e, t) {
        this.updateRanges.push({ start: e, count: t });
      }
      clearUpdateRanges() {
        this.updateRanges.length = 0;
      }
      copy(e) {
        return this.array = new e.array.constructor(e.array), this.count = e.count, this.stride = e.stride, this.usage = e.usage, this;
      }
      copyAt(e, t, n) {
        e *= this.stride, n *= t.stride;
        for (let s = 0, r = this.stride; s < r; s++) this.array[e + s] = t.array[n + s];
        return this;
      }
      set(e, t = 0) {
        return this.array.set(e, t), this;
      }
      clone(e) {
        e.arrayBuffers === void 0 && (e.arrayBuffers = {});
        let t = yh(this.array);
        e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = this.array.slice(0).buffer);
        let n = new this.array.constructor(e.arrayBuffers[t]), s = new this.constructor(n, this.stride);
        return s.setUsage(this.usage), s;
      }
      onUpload(e) {
        return this.onUploadCallback = e, this;
      }
      toJSON(e) {
        e.arrayBuffers === void 0 && (e.arrayBuffers = {});
        let t = yh(this.array);
        e.arrayBuffers[t] === void 0 && (e.arrayBuffers[t] = Array.from(new Uint32Array(this.array.slice(0).buffer)));
        let n = { uuid: this.uuid, buffer: t, type: this.array.constructor.name, stride: this.stride };
        return n.usage = this.usage, n;
      }
    };
    function yh(i) {
      return i.buffer._uuid === void 0 && (i.buffer._uuid = mi()), i.byteOffset === 0 && i.byteLength === i.buffer.byteLength ? i.buffer._uuid : i.buffer._uuid + ":" + i.byteOffset + ":" + i.byteLength;
    }
    var Gt = new B(), Js = class i {
      constructor(e, t, n, s = false) {
        this.isInterleavedBufferAttribute = true, this.name = "", this.data = e, this.itemSize = t, this.offset = n, this.normalized = s, this._normalizationScale = e !== void 0 ? Do(e.array) : void 0;
      }
      get count() {
        return this.data.count;
      }
      get array() {
        return this.data.array;
      }
      set needsUpdate(e) {
        this.data.needsUpdate = e;
      }
      applyMatrix4(e) {
        for (let t = 0, n = this.data.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.applyMatrix4(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
        return this;
      }
      applyNormalMatrix(e) {
        for (let t = 0, n = this.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.applyNormalMatrix(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
        return this;
      }
      transformDirection(e) {
        for (let t = 0, n = this.count; t < n; t++) Gt.fromBufferAttribute(this, t), Gt.transformDirection(e), this.setXYZ(t, Gt.x, Gt.y, Gt.z);
        return this;
      }
      getComponent(e, t) {
        let n = this.array[e * this.data.stride + this.offset + t];
        return this.normalized && (n = this._denormalize(n)), n;
      }
      setComponent(e, t, n) {
        return this.normalized && (n = this._normalize(n)), this.data.array[e * this.data.stride + this.offset + t] = n, this;
      }
      setX(e, t) {
        return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset] = t, this;
      }
      setY(e, t) {
        return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 1] = t, this;
      }
      setZ(e, t) {
        return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 2] = t, this;
      }
      setW(e, t) {
        return this.normalized && (t = this._normalize(t)), this.data.array[e * this.data.stride + this.offset + 3] = t, this;
      }
      getX(e) {
        let t = this.data.array[e * this.data.stride + this.offset];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      getY(e) {
        let t = this.data.array[e * this.data.stride + this.offset + 1];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      getZ(e) {
        let t = this.data.array[e * this.data.stride + this.offset + 2];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      getW(e) {
        let t = this.data.array[e * this.data.stride + this.offset + 3];
        return this.normalized && (t = this._denormalize(t)), t;
      }
      setXY(e, t, n) {
        return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this;
      }
      setXYZ(e, t, n, s) {
        return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this;
      }
      setXYZW(e, t, n, s, r) {
        return e = e * this.data.stride + this.offset, this.normalized && (t = this._normalize(t), n = this._normalize(n), s = this._normalize(s), r = this._normalize(r)), this.data.array[e + 0] = t, this.data.array[e + 1] = n, this.data.array[e + 2] = s, this.data.array[e + 3] = r, this;
      }
      clone(e) {
        if (e === void 0) {
          zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
          let t = [];
          for (let n = 0; n < this.count; n++) {
            let s = n * this.data.stride + this.offset;
            for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
          }
          return new ln(new this.array.constructor(t), this.itemSize, this.normalized);
        } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.clone(e)), new i(e.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
      }
      toJSON(e) {
        if (e === void 0) {
          zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
          let t = [];
          for (let n = 0; n < this.count; n++) {
            let s = n * this.data.stride + this.offset;
            for (let r = 0; r < this.itemSize; r++) t.push(this.data.array[s + r]);
          }
          return { itemSize: this.itemSize, type: this.array.constructor.name, array: t, normalized: this.normalized };
        } else return e.interleavedBuffers === void 0 && (e.interleavedBuffers = {}), e.interleavedBuffers[this.data.uuid] === void 0 && (e.interleavedBuffers[this.data.uuid] = this.data.toJSON(e)), { isInterleavedBufferAttribute: true, itemSize: this.itemSize, data: this.data.uuid, offset: this.offset, normalized: this.normalized };
      }
      _denormalize(e) {
        let t = this._normalizationScale;
        return t !== void 0 ? Math.max(e / t, -1) : sc(e, this.data.array);
      }
      _normalize(e) {
        let t = this._normalizationScale;
        return t !== void 0 ? Math.round(e * t) : rc(e, this.data.array);
      }
    }, vl = new B(), xf = new B(), Sf = new De(), xn = class {
      constructor(e = new B(1, 0, 0), t = 0) {
        this.isPlane = true, this.normal = e, this.constant = t;
      }
      set(e, t) {
        return this.normal.copy(e), this.constant = t, this;
      }
      setComponents(e, t, n, s) {
        return this.normal.set(e, t, n), this.constant = s, this;
      }
      setFromNormalAndCoplanarPoint(e, t) {
        return this.normal.copy(e), this.constant = -t.dot(this.normal), this;
      }
      setFromCoplanarPoints(e, t, n) {
        let s = vl.subVectors(n, t).cross(xf.subVectors(e, t)).normalize();
        return this.setFromNormalAndCoplanarPoint(s, e), this;
      }
      copy(e) {
        return this.normal.copy(e.normal), this.constant = e.constant, this;
      }
      normalize() {
        let e = 1 / this.normal.length();
        return this.normal.multiplyScalar(e), this.constant *= e, this;
      }
      negate() {
        return this.constant *= -1, this.normal.negate(), this;
      }
      distanceToPoint(e) {
        return this.normal.dot(e) + this.constant;
      }
      distanceToSphere(e) {
        return this.distanceToPoint(e.center) - e.radius;
      }
      projectPoint(e, t) {
        return t.copy(e).addScaledVector(this.normal, -this.distanceToPoint(e));
      }
      intersectLine(e, t, n = true) {
        let s = e.delta(vl), r = this.normal.dot(s);
        if (r === 0) return this.distanceToPoint(e.start) === 0 ? t.copy(e.start) : null;
        let a = -(e.start.dot(this.normal) + this.constant) / r;
        return n === true && (a < 0 || a > 1) ? null : t.copy(e.start).addScaledVector(s, a);
      }
      intersectsLine(e) {
        let t = this.distanceToPoint(e.start), n = this.distanceToPoint(e.end);
        return t < 0 && n > 0 || n < 0 && t > 0;
      }
      intersectsBox(e) {
        return e.intersectsPlane(this);
      }
      intersectsSphere(e) {
        return e.intersectsPlane(this);
      }
      coplanarPoint(e) {
        return e.copy(this.normal).multiplyScalar(-this.constant);
      }
      applyMatrix4(e, t) {
        let n = t || Sf.getNormalMatrix(e), s = this.coplanarPoint(vl).applyMatrix4(e), r = this.normal.applyMatrix3(n).normalize();
        return this.constant = -s.dot(r), this;
      }
      translate(e) {
        return this.constant -= e.dot(this.normal), this;
      }
      equals(e) {
        return e.normal.equals(this.normal) && e.constant === this.constant;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        return { normal: this.normal.toArray(), constant: this.constant };
      }
      fromJSON(e) {
        return this.normal.fromArray(e.normal), this.constant = e.constant, this;
      }
    }, vf = 0, Zn = class extends wn {
      constructor() {
        super(), this.isMaterial = true, Object.defineProperty(this, "id", { value: vf++ }), this.uuid = mi(), this.name = "", this.type = "Material", this.blending = _s, this.side = di, this.vertexColors = false, this.opacity = 1, this.transparent = false, this.alphaHash = false, this.blendSrc = Dl, this.blendDst = Nl, this.blendEquation = wi, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Oe(0, 0, 0), this.blendAlpha = 0, this.depthFunc = ts, this.depthTest = true, this.depthWrite = true, this.stencilWriteMask = 255, this.stencilFunc = pu, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = _a, this.stencilZFail = _a, this.stencilZPass = _a, this.stencilWrite = false, this.clippingPlanes = null, this.clipIntersection = false, this.clipShadows = false, this.shadowSide = null, this.colorWrite = true, this.precision = null, this.polygonOffset = false, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = false, this.alphaToCoverage = false, this.premultipliedAlpha = false, this.forceSinglePass = false, this.allowOverride = true, this.visible = true, this.toneMapped = true, this.userData = {}, this.version = 0, this._alphaTest = 0;
      }
      get alphaTest() {
        return this._alphaTest;
      }
      set alphaTest(e) {
        this._alphaTest > 0 != e > 0 && this.version++, this._alphaTest = e;
      }
      onBeforeRender() {
      }
      onBeforeCompile() {
      }
      customProgramCacheKey() {
        return this.onBeforeCompile.toString();
      }
      setValues(e) {
        if (e !== void 0) for (let t in e) {
          let n = e[t];
          if (n === void 0) {
            Pe(`Material: parameter '${t}' has value of undefined.`);
            continue;
          }
          let s = this[t];
          if (s === void 0) {
            Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);
            continue;
          }
          s && s.isColor ? s.set(n) : s && s.isVector2 && n && n.isVector2 || s && s.isEuler && n && n.isEuler || s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[t] = n;
        }
      }
      toJSON(e) {
        let t = e === void 0 || typeof e == "string";
        t && (e = { textures: {}, images: {} });
        let n = { metadata: { version: 4.7, type: "Material", generator: "Material.toJSON" } };
        n.uuid = this.uuid, n.type = this.type, n.blending = this.blending, n.side = this.side, n.shadowSide = this.shadowSide, n.vertexColors = this.vertexColors, n.opacity = this.opacity, n.transparent = this.transparent, n.blendSrc = this.blendSrc, n.blendDst = this.blendDst, n.blendEquation = this.blendEquation, n.blendSrcAlpha = this.blendSrcAlpha, n.blendDstAlpha = this.blendDstAlpha, n.blendEquationAlpha = this.blendEquationAlpha, n.blendColor = this.blendColor.getHex(), n.blendAlpha = this.blendAlpha, n.depthFunc = this.depthFunc, n.depthTest = this.depthTest, n.depthWrite = this.depthWrite, n.colorWrite = this.colorWrite, n.clipIntersection = this.clipIntersection, n.clipShadows = this.clipShadows, n.stencilWriteMask = this.stencilWriteMask, n.stencilFunc = this.stencilFunc, n.stencilRef = this.stencilRef, n.stencilFuncMask = this.stencilFuncMask, n.stencilFail = this.stencilFail, n.stencilZFail = this.stencilZFail, n.stencilZPass = this.stencilZPass, n.stencilWrite = this.stencilWrite, n.polygonOffset = this.polygonOffset, n.polygonOffsetFactor = this.polygonOffsetFactor, n.polygonOffsetUnits = this.polygonOffsetUnits, n.dithering = this.dithering, n.alphaTest = this.alphaTest, n.alphaHash = this.alphaHash, n.alphaToCoverage = this.alphaToCoverage, n.premultipliedAlpha = this.premultipliedAlpha, n.forceSinglePass = this.forceSinglePass, n.allowOverride = this.allowOverride, n.visible = this.visible, n.toneMapped = this.toneMapped, n.name = this.name, this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity !== void 0 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.diffuseRoughness !== void 0 && (n.diffuseRoughness = this.diffuseRoughness), this.diffuseRoughnessMap && this.diffuseRoughnessMap.isTexture && (n.diffuseRoughnessMap = this.diffuseRoughnessMap.toJSON(e).uuid), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(e).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(e).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(e).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.sheenColorMap && this.sheenColorMap.isTexture && (n.sheenColorMap = this.sheenColorMap.toJSON(e).uuid), this.sheenRoughnessMap && this.sheenRoughnessMap.isTexture && (n.sheenRoughnessMap = this.sheenRoughnessMap.toJSON(e).uuid), this.dispersion !== void 0 && (n.dispersion = this.dispersion), this.retroreflectivity !== void 0 && (n.retroreflectivity = this.retroreflectivity), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessMinimum !== void 0 && (n.iridescenceThicknessMinimum = this.iridescenceThicknessMinimum), this.iridescenceThicknessMaximum !== void 0 && (n.iridescenceThicknessMaximum = this.iridescenceThicknessMaximum), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(e).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(e).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(e).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(e).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(e).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(e).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(e).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(e).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(e).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(e).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(e).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(e).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(e).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(e).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(e).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(e).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(e).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(e).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapRotation !== void 0 && (n.envMapRotation = this.envMapRotation.toArray()), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(e).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(e).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(e).uuid), this.attenuationDistance !== void 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), Array.isArray(this.clippingPlanes) && this.clippingPlanes.length > 0 && (n.clippingPlanes = this.clippingPlanes.map((r) => r.toJSON())), this.rotation !== void 0 && (n.rotation = this.rotation), this.depthPacking !== void 0 && (n.depthPacking = this.depthPacking), this.linewidth !== void 0 && (n.linewidth = this.linewidth), this.linecap !== void 0 && (n.linecap = this.linecap), this.linejoin !== void 0 && (n.linejoin = this.linejoin), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.wireframe !== void 0 && (n.wireframe = this.wireframe), this.wireframeLinewidth !== void 0 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== void 0 && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== void 0 && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading !== void 0 && (n.flatShading = this.flatShading), this.fog !== void 0 && (n.fog = this.fog), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
        function s(r) {
          let a = [];
          for (let o in r) {
            let l = r[o];
            delete l.metadata, a.push(l);
          }
          return a;
        }
        if (t) {
          let r = s(e.textures), a = s(e.images);
          r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
        }
        return n;
      }
      fromJSON(e, t) {
        if (e.uuid !== void 0 && (this.uuid = e.uuid), e.name !== void 0 && (this.name = e.name), e.color !== void 0 && this.color !== void 0 && this.color.setHex(e.color), e.roughness !== void 0 && (this.roughness = e.roughness), e.metalness !== void 0 && (this.metalness = e.metalness), e.sheen !== void 0 && (this.sheen = e.sheen), e.sheenColor !== void 0 && (this.sheenColor = new Oe().setHex(e.sheenColor)), e.sheenRoughness !== void 0 && (this.sheenRoughness = e.sheenRoughness), e.emissive !== void 0 && this.emissive !== void 0 && this.emissive.setHex(e.emissive), e.specular !== void 0 && this.specular !== void 0 && this.specular.setHex(e.specular), e.specularIntensity !== void 0 && (this.specularIntensity = e.specularIntensity), e.specularColor !== void 0 && this.specularColor !== void 0 && this.specularColor.setHex(e.specularColor), e.shininess !== void 0 && (this.shininess = e.shininess), e.clearcoat !== void 0 && (this.clearcoat = e.clearcoat), e.clearcoatRoughness !== void 0 && (this.clearcoatRoughness = e.clearcoatRoughness), e.diffuseRoughness !== void 0 && (this.diffuseRoughness = e.diffuseRoughness), e.dispersion !== void 0 && (this.dispersion = e.dispersion), e.retroreflectivity !== void 0 && (this.retroreflectivity = e.retroreflectivity), e.iridescence !== void 0 && (this.iridescence = e.iridescence), e.iridescenceIOR !== void 0 && (this.iridescenceIOR = e.iridescenceIOR), e.iridescenceThicknessMinimum !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum), e.iridescenceThicknessMaximum !== void 0 && (this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum), e.iridescenceThicknessRange !== void 0 && (this.iridescenceThicknessMinimum = e.iridescenceThicknessRange[0], this.iridescenceThicknessMaximum = e.iridescenceThicknessRange[1]), e.transmission !== void 0 && (this.transmission = e.transmission), e.thickness !== void 0 && (this.thickness = e.thickness), e.attenuationDistance !== void 0 && (this.attenuationDistance = e.attenuationDistance === null ? 1 / 0 : e.attenuationDistance), e.attenuationColor !== void 0 && this.attenuationColor !== void 0 && this.attenuationColor.setHex(e.attenuationColor), e.anisotropy !== void 0 && (this.anisotropy = e.anisotropy), e.anisotropyRotation !== void 0 && (this.anisotropyRotation = e.anisotropyRotation), e.fog !== void 0 && (this.fog = e.fog), e.flatShading !== void 0 && (this.flatShading = e.flatShading), e.blending !== void 0 && (this.blending = e.blending), e.combine !== void 0 && (this.combine = e.combine), e.side !== void 0 && (this.side = e.side), e.shadowSide !== void 0 && (this.shadowSide = e.shadowSide), e.opacity !== void 0 && (this.opacity = e.opacity), e.transparent !== void 0 && (this.transparent = e.transparent), e.alphaTest !== void 0 && (this.alphaTest = e.alphaTest), e.alphaHash !== void 0 && (this.alphaHash = e.alphaHash), e.depthFunc !== void 0 && (this.depthFunc = e.depthFunc), e.depthTest !== void 0 && (this.depthTest = e.depthTest), e.depthWrite !== void 0 && (this.depthWrite = e.depthWrite), e.colorWrite !== void 0 && (this.colorWrite = e.colorWrite), e.clippingPlanes !== void 0 && (this.clippingPlanes = e.clippingPlanes.map((n) => new xn().fromJSON(n))), e.clipIntersection !== void 0 && (this.clipIntersection = e.clipIntersection), e.clipShadows !== void 0 && (this.clipShadows = e.clipShadows), e.depthPacking !== void 0 && (this.depthPacking = e.depthPacking), e.blendSrc !== void 0 && (this.blendSrc = e.blendSrc), e.blendDst !== void 0 && (this.blendDst = e.blendDst), e.blendEquation !== void 0 && (this.blendEquation = e.blendEquation), e.blendSrcAlpha !== void 0 && (this.blendSrcAlpha = e.blendSrcAlpha), e.blendDstAlpha !== void 0 && (this.blendDstAlpha = e.blendDstAlpha), e.blendEquationAlpha !== void 0 && (this.blendEquationAlpha = e.blendEquationAlpha), e.blendColor !== void 0 && this.blendColor !== void 0 && this.blendColor.setHex(e.blendColor), e.blendAlpha !== void 0 && (this.blendAlpha = e.blendAlpha), e.stencilWriteMask !== void 0 && (this.stencilWriteMask = e.stencilWriteMask), e.stencilFunc !== void 0 && (this.stencilFunc = e.stencilFunc), e.stencilRef !== void 0 && (this.stencilRef = e.stencilRef), e.stencilFuncMask !== void 0 && (this.stencilFuncMask = e.stencilFuncMask), e.stencilFail !== void 0 && (this.stencilFail = e.stencilFail), e.stencilZFail !== void 0 && (this.stencilZFail = e.stencilZFail), e.stencilZPass !== void 0 && (this.stencilZPass = e.stencilZPass), e.stencilWrite !== void 0 && (this.stencilWrite = e.stencilWrite), e.wireframe !== void 0 && (this.wireframe = e.wireframe), e.wireframeLinewidth !== void 0 && (this.wireframeLinewidth = e.wireframeLinewidth), e.wireframeLinecap !== void 0 && (this.wireframeLinecap = e.wireframeLinecap), e.wireframeLinejoin !== void 0 && (this.wireframeLinejoin = e.wireframeLinejoin), e.rotation !== void 0 && (this.rotation = e.rotation), e.linewidth !== void 0 && (this.linewidth = e.linewidth), e.linecap !== void 0 && (this.linecap = e.linecap), e.linejoin !== void 0 && (this.linejoin = e.linejoin), e.dashSize !== void 0 && (this.dashSize = e.dashSize), e.gapSize !== void 0 && (this.gapSize = e.gapSize), e.scale !== void 0 && (this.scale = e.scale), e.polygonOffset !== void 0 && (this.polygonOffset = e.polygonOffset), e.polygonOffsetFactor !== void 0 && (this.polygonOffsetFactor = e.polygonOffsetFactor), e.polygonOffsetUnits !== void 0 && (this.polygonOffsetUnits = e.polygonOffsetUnits), e.dithering !== void 0 && (this.dithering = e.dithering), e.alphaToCoverage !== void 0 && (this.alphaToCoverage = e.alphaToCoverage), e.premultipliedAlpha !== void 0 && (this.premultipliedAlpha = e.premultipliedAlpha), e.forceSinglePass !== void 0 && (this.forceSinglePass = e.forceSinglePass), e.allowOverride !== void 0 && (this.allowOverride = e.allowOverride), e.visible !== void 0 && (this.visible = e.visible), e.toneMapped !== void 0 && (this.toneMapped = e.toneMapped), e.userData !== void 0 && (this.userData = e.userData), e.vertexColors !== void 0 && (typeof e.vertexColors == "number" ? this.vertexColors = e.vertexColors > 0 : this.vertexColors = e.vertexColors), e.size !== void 0 && (this.size = e.size), e.sizeAttenuation !== void 0 && (this.sizeAttenuation = e.sizeAttenuation), e.map !== void 0 && (this.map = t[e.map] || null), e.matcap !== void 0 && (this.matcap = t[e.matcap] || null), e.alphaMap !== void 0 && (this.alphaMap = t[e.alphaMap] || null), e.bumpMap !== void 0 && (this.bumpMap = t[e.bumpMap] || null), e.bumpScale !== void 0 && (this.bumpScale = e.bumpScale), e.normalMap !== void 0 && (this.normalMap = t[e.normalMap] || null), e.normalMapType !== void 0 && (this.normalMapType = e.normalMapType), e.normalScale !== void 0) {
          let n = e.normalScale;
          Array.isArray(n) === false && (n = [n, n]), this.normalScale = new Le().fromArray(n);
        }
        return e.displacementMap !== void 0 && (this.displacementMap = t[e.displacementMap] || null), e.displacementScale !== void 0 && (this.displacementScale = e.displacementScale), e.displacementBias !== void 0 && (this.displacementBias = e.displacementBias), e.roughnessMap !== void 0 && (this.roughnessMap = t[e.roughnessMap] || null), e.metalnessMap !== void 0 && (this.metalnessMap = t[e.metalnessMap] || null), e.emissiveMap !== void 0 && (this.emissiveMap = t[e.emissiveMap] || null), e.emissiveIntensity !== void 0 && (this.emissiveIntensity = e.emissiveIntensity), e.specularMap !== void 0 && (this.specularMap = t[e.specularMap] || null), e.specularIntensityMap !== void 0 && (this.specularIntensityMap = t[e.specularIntensityMap] || null), e.specularColorMap !== void 0 && (this.specularColorMap = t[e.specularColorMap] || null), e.envMap !== void 0 && (this.envMap = t[e.envMap] || null), e.envMapRotation !== void 0 && this.envMapRotation.fromArray(e.envMapRotation), e.envMapIntensity !== void 0 && (this.envMapIntensity = e.envMapIntensity), e.reflectivity !== void 0 && (this.reflectivity = e.reflectivity), e.refractionRatio !== void 0 && (this.refractionRatio = e.refractionRatio), e.lightMap !== void 0 && (this.lightMap = t[e.lightMap] || null), e.lightMapIntensity !== void 0 && (this.lightMapIntensity = e.lightMapIntensity), e.aoMap !== void 0 && (this.aoMap = t[e.aoMap] || null), e.aoMapIntensity !== void 0 && (this.aoMapIntensity = e.aoMapIntensity), e.gradientMap !== void 0 && (this.gradientMap = t[e.gradientMap] || null), e.clearcoatMap !== void 0 && (this.clearcoatMap = t[e.clearcoatMap] || null), e.clearcoatRoughnessMap !== void 0 && (this.clearcoatRoughnessMap = t[e.clearcoatRoughnessMap] || null), e.clearcoatNormalMap !== void 0 && (this.clearcoatNormalMap = t[e.clearcoatNormalMap] || null), e.clearcoatNormalScale !== void 0 && (this.clearcoatNormalScale = new Le().fromArray(e.clearcoatNormalScale)), e.diffuseRoughnessMap !== void 0 && (this.diffuseRoughnessMap = t[e.diffuseRoughnessMap] || null), e.iridescenceMap !== void 0 && (this.iridescenceMap = t[e.iridescenceMap] || null), e.iridescenceThicknessMap !== void 0 && (this.iridescenceThicknessMap = t[e.iridescenceThicknessMap] || null), e.transmissionMap !== void 0 && (this.transmissionMap = t[e.transmissionMap] || null), e.thicknessMap !== void 0 && (this.thicknessMap = t[e.thicknessMap] || null), e.anisotropyMap !== void 0 && (this.anisotropyMap = t[e.anisotropyMap] || null), e.sheenColorMap !== void 0 && (this.sheenColorMap = t[e.sheenColorMap] || null), e.sheenRoughnessMap !== void 0 && (this.sheenRoughnessMap = t[e.sheenRoughnessMap] || null), this;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      copy(e) {
        this.name = e.name, this.blending = e.blending, this.side = e.side, this.vertexColors = e.vertexColors, this.opacity = e.opacity, this.transparent = e.transparent, this.blendSrc = e.blendSrc, this.blendDst = e.blendDst, this.blendEquation = e.blendEquation, this.blendSrcAlpha = e.blendSrcAlpha, this.blendDstAlpha = e.blendDstAlpha, this.blendEquationAlpha = e.blendEquationAlpha, this.blendColor.copy(e.blendColor), this.blendAlpha = e.blendAlpha, this.depthFunc = e.depthFunc, this.depthTest = e.depthTest, this.depthWrite = e.depthWrite, this.stencilWriteMask = e.stencilWriteMask, this.stencilFunc = e.stencilFunc, this.stencilRef = e.stencilRef, this.stencilFuncMask = e.stencilFuncMask, this.stencilFail = e.stencilFail, this.stencilZFail = e.stencilZFail, this.stencilZPass = e.stencilZPass, this.stencilWrite = e.stencilWrite;
        let t = e.clippingPlanes, n = null;
        if (t !== null) {
          let s = t.length;
          n = new Array(s);
          for (let r = 0; r !== s; ++r) n[r] = t[r].clone();
        }
        return this.clippingPlanes = n, this.clipIntersection = e.clipIntersection, this.clipShadows = e.clipShadows, this.shadowSide = e.shadowSide, this.colorWrite = e.colorWrite, this.precision = e.precision, this.polygonOffset = e.polygonOffset, this.polygonOffsetFactor = e.polygonOffsetFactor, this.polygonOffsetUnits = e.polygonOffsetUnits, this.dithering = e.dithering, this.alphaTest = e.alphaTest, this.alphaHash = e.alphaHash, this.alphaToCoverage = e.alphaToCoverage, this.premultipliedAlpha = e.premultipliedAlpha, this.forceSinglePass = e.forceSinglePass, this.allowOverride = e.allowOverride, this.visible = e.visible, this.toneMapped = e.toneMapped, this.userData = JSON.parse(JSON.stringify(e.userData)), this;
      }
      dispose() {
        this.dispatchEvent({ type: "dispose" });
      }
      set needsUpdate(e) {
        e === true && this.version++;
      }
    }, Un = class extends Zn {
      constructor(e) {
        super(), this.isSpriteMaterial = true, this.type = "SpriteMaterial", this.color = new Oe(16777215), this.map = null, this.alphaMap = null, this.rotation = 0, this.sizeAttenuation = true, this.transparent = true, this.fog = true, this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.color.copy(e.color), this.map = e.map, this.alphaMap = e.alphaMap, this.rotation = e.rotation, this.sizeAttenuation = e.sizeAttenuation, this.fog = e.fog, this;
      }
    }, $i, Ls = new B(), Qi = new B(), Wi = new B(), Yi = new Le(), Fs = new Le(), Eu = new je(), Zr = new B(), Ds = new B(), Jr = new B(), Th = new Le(), Ml = new Le(), bh = new Le(), Jn = class extends Ut {
      constructor(e = new Un()) {
        if (super(), this.isSprite = true, this.type = "Sprite", $i === void 0) {
          $i = new Lt();
          let t = new Float32Array([-0.5, -0.5, 0, 0, 0, 0.5, -0.5, 0, 1, 0, 0.5, 0.5, 0, 1, 1, -0.5, 0.5, 0, 0, 1]), n = new Pa(t, 5);
          $i.setIndex([0, 1, 2, 0, 2, 3]), $i.setAttribute("position", new Js(n, 3, 0, false)), $i.setAttribute("uv", new Js(n, 2, 3, false));
        }
        this.geometry = $i, this.material = e, this.center = new Le(0.5, 0.5), this.count = 1;
      }
      intersectsFrustum(e) {
        return e.intersectsSprite(this);
      }
      raycast(e, t) {
        e.camera === null && Ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'), Qi.setFromMatrixScale(this.matrixWorld), Eu.copy(e.camera.matrixWorld), this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse, this.matrixWorld), Wi.setFromMatrixPosition(this.modelViewMatrix), e.camera.isPerspectiveCamera && this.material.sizeAttenuation === false && Qi.multiplyScalar(-Wi.z);
        let n = this.material.rotation, s, r;
        n !== 0 && (r = Math.cos(n), s = Math.sin(n));
        let a = this.center;
        jr(Zr.set(-0.5, -0.5, 0), Wi, a, Qi, s, r), jr(Ds.set(0.5, -0.5, 0), Wi, a, Qi, s, r), jr(Jr.set(0.5, 0.5, 0), Wi, a, Qi, s, r), Th.set(0, 0), Ml.set(1, 0), bh.set(1, 1);
        let o = e.ray.intersectTriangle(Zr, Ds, Jr, false, Ls);
        if (o === null && (jr(Ds.set(-0.5, 0.5, 0), Wi, a, Qi, s, r), Ml.set(0, 1), o = e.ray.intersectTriangle(Zr, Jr, Ds, false, Ls), o === null)) return;
        let l = e.ray.origin.distanceTo(Ls);
        l < e.near || l > e.far || t.push({ distance: l, point: Ls.clone(), uv: ls.getInterpolation(Ls, Zr, Ds, Jr, Th, Ml, bh, new Le()), face: null, object: this });
      }
      copy(e, t) {
        return super.copy(e, t), e.center !== void 0 && this.center.copy(e.center), this.material = e.material, this.count = e.count, this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.center = this.center.toArray(), t.object.count = this.count, t;
      }
    };
    function jr(i, e, t, n, s, r) {
      Yi.subVectors(i, t).addScalar(0.5).multiply(n), s !== void 0 ? (Fs.x = r * Yi.x - s * Yi.y, Fs.y = s * Yi.x + r * Yi.y) : Fs.copy(Yi), i.copy(e), i.x += Fs.x, i.y += Fs.y, i.applyMatrix4(Eu);
    }
    var Qn = new B(), yl = new B(), Kr = new B(), qr = new B(), Ua = class {
      constructor(e = new B(), t = new B(0, 0, -1)) {
        this.origin = e, this.direction = t;
      }
      set(e, t) {
        return this.origin.copy(e), this.direction.copy(t), this;
      }
      copy(e) {
        return this.origin.copy(e.origin), this.direction.copy(e.direction), this;
      }
      at(e, t) {
        return t.copy(this.origin).addScaledVector(this.direction, e);
      }
      lookAt(e) {
        return this.direction.copy(e).sub(this.origin).normalize(), this;
      }
      recast(e) {
        return this.origin.copy(this.at(e, Qn)), this;
      }
      closestPointToPoint(e, t) {
        t.subVectors(e, this.origin);
        let n = t.dot(this.direction);
        return n < 0 ? t.copy(this.origin) : t.copy(this.origin).addScaledVector(this.direction, n);
      }
      distanceToPoint(e) {
        return Math.sqrt(this.distanceSqToPoint(e));
      }
      distanceSqToPoint(e) {
        let t = Qn.subVectors(e, this.origin).dot(this.direction);
        return t < 0 ? this.origin.distanceToSquared(e) : (Qn.copy(this.origin).addScaledVector(this.direction, t), Qn.distanceToSquared(e));
      }
      distanceSqToSegment(e, t, n, s) {
        yl.copy(e).add(t).multiplyScalar(0.5), Kr.copy(t).sub(e).normalize(), qr.copy(this.origin).sub(yl);
        let r = e.distanceTo(t) * 0.5, a = -this.direction.dot(Kr), o = qr.dot(this.direction), l = -qr.dot(Kr), c = qr.lengthSq(), h = Math.abs(1 - a * a), f, u, g, _;
        if (h > 0) if (f = a * l - o, u = a * o - l, _ = r * h, f >= 0) if (u >= -_) if (u <= _) {
          let M = 1 / h;
          f *= M, u *= M, g = f * (f + a * u + 2 * o) + u * (a * f + u + 2 * l) + c;
        } else u = r, f = Math.max(0, -(a * u + o)), g = -f * f + u * (u + 2 * l) + c;
        else u = -r, f = Math.max(0, -(a * u + o)), g = -f * f + u * (u + 2 * l) + c;
        else u <= -_ ? (f = Math.max(0, -(-a * r + o)), u = f > 0 ? -r : Math.min(Math.max(-r, -l), r), g = -f * f + u * (u + 2 * l) + c) : u <= _ ? (f = 0, u = Math.min(Math.max(-r, -l), r), g = u * (u + 2 * l) + c) : (f = Math.max(0, -(a * r + o)), u = f > 0 ? r : Math.min(Math.max(-r, -l), r), g = -f * f + u * (u + 2 * l) + c);
        else u = a > 0 ? -r : r, f = Math.max(0, -(a * u + o)), g = -f * f + u * (u + 2 * l) + c;
        return n && n.copy(this.origin).addScaledVector(this.direction, f), s && s.copy(yl).addScaledVector(Kr, u), g;
      }
      intersectSphere(e, t) {
        if (e.radius < 0) return null;
        Qn.subVectors(e.center, this.origin);
        let n = Qn.dot(this.direction), s = Qn.dot(Qn) - n * n, r = e.radius * e.radius;
        if (s > r) return null;
        let a = Math.sqrt(r - s), o = n - a, l = n + a;
        return l < 0 ? null : o < 0 ? this.at(l, t) : this.at(o, t);
      }
      intersectsSphere(e) {
        return e.radius < 0 ? false : this.distanceSqToPoint(e.center) <= e.radius * e.radius;
      }
      distanceToPlane(e) {
        let t = e.normal.dot(this.direction);
        if (t === 0) return e.distanceToPoint(this.origin) === 0 ? 0 : null;
        let n = -(this.origin.dot(e.normal) + e.constant) / t;
        return n >= 0 ? n : null;
      }
      intersectPlane(e, t) {
        let n = this.distanceToPlane(e);
        return n === null ? null : this.at(n, t);
      }
      intersectsPlane(e) {
        let t = e.distanceToPoint(this.origin);
        return t === 0 || e.normal.dot(this.direction) * t < 0;
      }
      intersectBox(e, t) {
        let n, s, r, a, o, l, c = 1 / this.direction.x, h = 1 / this.direction.y, f = 1 / this.direction.z, u = this.origin;
        return c >= 0 ? (n = (e.min.x - u.x) * c, s = (e.max.x - u.x) * c) : (n = (e.max.x - u.x) * c, s = (e.min.x - u.x) * c), h >= 0 ? (r = (e.min.y - u.y) * h, a = (e.max.y - u.y) * h) : (r = (e.max.y - u.y) * h, a = (e.min.y - u.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a), f >= 0 ? (o = (e.min.z - u.z) * f, l = (e.max.z - u.z) * f) : (o = (e.max.z - u.z) * f, l = (e.min.z - u.z) * f), n > l || o > s) || ((o > n || n !== n) && (n = o), (l < s || s !== s) && (s = l), s < 0) ? null : this.at(n >= 0 ? n : s, t);
      }
      intersectsBox(e) {
        return this.intersectBox(e, Qn) !== null;
      }
      intersectTriangle(e, t, n, s, r) {
        let a = this.origin, o = this.direction, l = o.x, c = o.y, h = o.z, f = e.x - a.x, u = e.y - a.y, g = e.z - a.z, _ = t.x - a.x, M = t.y - a.y, m = t.z - a.z, p = n.x - a.x, b = n.y - a.y, w = n.z - a.z, E = Math.abs(l), A = Math.abs(c), y = Math.abs(h), d, v, U, R, F, O, P, H, z, Z, V, j;
        if (E >= A && E >= y ? (U = l, O = f, z = _, j = p, l >= 0 ? (d = c, v = h, R = u, F = g, P = M, H = m, Z = b, V = w) : (d = h, v = c, R = g, F = u, P = m, H = M, Z = w, V = b)) : A >= y ? (U = c, O = u, z = M, j = b, c >= 0 ? (d = h, v = l, R = g, F = f, P = m, H = _, Z = w, V = p) : (d = l, v = h, R = f, F = g, P = _, H = m, Z = p, V = w)) : (U = h, O = g, z = m, j = w, h >= 0 ? (d = l, v = c, R = f, F = u, P = _, H = M, Z = p, V = b) : (d = c, v = l, R = u, F = f, P = M, H = _, Z = b, V = p)), U === 0) return null;
        let $ = d / U, q = v / U, _e = 1 / U, K = R - $ * O, Ee = F - q * O, X = P - $ * z, oe = H - q * z, de = Z - $ * j, Se = V - q * j, se = de * oe - Se * X, Fe = K * Se - Ee * de, rt = X * Ee - oe * K;
        if (s) {
          if (se < 0 || Fe < 0 || rt < 0) return null;
        } else if ((se < 0 || Fe < 0 || rt < 0) && (se > 0 || Fe > 0 || rt > 0)) return null;
        let Re = se + Fe + rt;
        if (Re === 0) return null;
        let Ye = _e * (se * O + Fe * z + rt * j);
        return (Re > 0 ? Ye < 0 : Ye > 0) ? null : this.at(Ye / Re, r);
      }
      applyMatrix4(e) {
        return this.origin.applyMatrix4(e), this.direction.transformDirection(e), this;
      }
      equals(e) {
        return e.origin.equals(this.origin) && e.direction.equals(this.direction);
      }
      clone() {
        return new this.constructor().copy(this);
      }
    }, Ln = class extends Zn {
      constructor(e) {
        super(), this.isMeshBasicMaterial = true, this.type = "MeshBasicMaterial", this.color = new Oe(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Yn(), this.combine = Ol, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = true, this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.color.copy(e.color), this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.specularMap = e.specularMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.combine = e.combine, this.reflectivity = e.reflectivity, this.refractionRatio = e.refractionRatio, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.fog = e.fog, this;
      }
    }, Eh = new je(), Ei = new Ua(), ea = new ai(), Ah = new B(), ta = new B(), na = new B(), ia = new B(), Rh = new B(), Ih = new B(), wh = new B(), sa = new Le(), ra = new Le(), aa = new Le(), Tl = new st(), oa = new st(), Ch = new B(), la = new B(), nt = class extends Ut {
      constructor(e = new Lt(), t = new Ln()) {
        super(), this.isMesh = true, this.type = "Mesh", this.geometry = e, this.material = t, this.morphTargetDictionary = void 0, this.morphTargetInfluences = void 0, this.count = 1, this.updateMorphTargets();
      }
      copy(e, t) {
        return super.copy(e, t), e.morphTargetInfluences !== void 0 ? this.morphTargetInfluences = e.morphTargetInfluences.slice() : this.morphTargetInfluences = void 0, e.morphTargetDictionary !== void 0 ? this.morphTargetDictionary = Object.assign({}, e.morphTargetDictionary) : this.morphTargetDictionary = void 0, this.material = Array.isArray(e.material) ? e.material.slice() : e.material, this.geometry = e.geometry, this.count = e.count, this;
      }
      updateMorphTargets() {
        let t = this.geometry.morphAttributes, n = Object.keys(t);
        if (n.length > 0) {
          let s = t[n[0]];
          if (s !== void 0) {
            this.morphTargetInfluences = [], this.morphTargetDictionary = {};
            for (let r = 0, a = s.length; r < a; r++) {
              let o = s[r].name || String(r);
              this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
            }
          }
        }
      }
      getVertexPosition(e, t) {
        return this.getVertexAttribute("position", e, t);
      }
      getVertexAttribute(e, t, n) {
        let s = this.geometry, r = s.attributes[e], a = s.morphAttributes[e], o = s.morphTargetsRelative;
        n.fromBufferAttribute(r, t);
        let l = this.morphTargetInfluences;
        if (a && l) {
          oa.setScalar(0);
          for (let c = 0, h = a.length; c < h; c++) {
            let f = l[c];
            f !== 0 && (Tl.fromBufferAttribute(a[c], t), o ? oa.addScaledVector(Tl, f) : oa.addScaledVector(Tl.sub(n), f));
          }
          n.add(oa);
        }
        return n;
      }
      intersectsFrustum(e) {
        return e.intersectsObject(this);
      }
      raycast(e, t) {
        let n = this.geometry, s = this.material, r = this.matrixWorld;
        s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), ea.copy(n.boundingSphere), ea.applyMatrix4(r), Ei.copy(e.ray).recast(e.near), !(ea.containsPoint(Ei.origin) === false && (Ei.intersectSphere(ea, Ah) === null || Ei.origin.distanceToSquared(Ah) > (e.far - e.near) ** 2)) && (Eh.copy(r).invert(), Ei.copy(e.ray).applyMatrix4(Eh), !(n.boundingBox !== null && Ei.intersectsBox(n.boundingBox) === false) && this._computeIntersections(e, t, Ei)));
      }
      _computeIntersections(e, t, n) {
        let s, r = this.geometry, a = this.material, o = r.index, l = r.attributes.position, c = r.attributes.uv, h = r.attributes.uv1, f = r.attributes.normal, u = r.groups, g = r.drawRange;
        if (o !== null) if (Array.isArray(a)) for (let _ = 0, M = u.length; _ < M; _++) {
          let m = u[_], p = a[m.materialIndex], b = Math.max(m.start, g.start), w = Math.min(o.count, Math.min(m.start + m.count, g.start + g.count));
          for (let E = b, A = w; E < A; E += 3) {
            let y = o.getX(E), d = o.getX(E + 1), v = o.getX(E + 2);
            s = ca(this, p, e, n, c, h, f, y, d, v), s && (s.faceIndex = Math.floor(E / 3), s.face.materialIndex = m.materialIndex, t.push(s));
          }
        }
        else {
          let _ = Math.max(0, g.start), M = Math.min(o.count, g.start + g.count);
          for (let m = _, p = M; m < p; m += 3) {
            let b = o.getX(m), w = o.getX(m + 1), E = o.getX(m + 2);
            s = ca(this, a, e, n, c, h, f, b, w, E), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
          }
        }
        else if (l !== void 0) if (Array.isArray(a)) for (let _ = 0, M = u.length; _ < M; _++) {
          let m = u[_], p = a[m.materialIndex], b = Math.max(m.start, g.start), w = Math.min(l.count, Math.min(m.start + m.count, g.start + g.count));
          for (let E = b, A = w; E < A; E += 3) {
            let y = E, d = E + 1, v = E + 2;
            s = ca(this, p, e, n, c, h, f, y, d, v), s && (s.faceIndex = Math.floor(E / 3), s.face.materialIndex = m.materialIndex, t.push(s));
          }
        }
        else {
          let _ = Math.max(0, g.start), M = Math.min(l.count, g.start + g.count);
          for (let m = _, p = M; m < p; m += 3) {
            let b = m, w = m + 1, E = m + 2;
            s = ca(this, a, e, n, c, h, f, b, w, E), s && (s.faceIndex = Math.floor(m / 3), t.push(s));
          }
        }
      }
    };
    function Mf(i, e, t, n, s, r, a, o) {
      let l;
      if (e.side === Ft ? l = n.intersectTriangle(a, r, s, true, o) : l = n.intersectTriangle(s, r, a, e.side === di, o), l === null) return null;
      la.copy(o), la.applyMatrix4(i.matrixWorld);
      let c = t.ray.origin.distanceTo(la);
      return c < t.near || c > t.far ? null : { distance: c, point: la.clone(), object: i };
    }
    function ca(i, e, t, n, s, r, a, o, l, c) {
      i.getVertexAttribute("position", o, ta), i.getVertexAttribute("position", l, na), i.getVertexAttribute("position", c, ia);
      let h = Mf(i, e, t, n, ta, na, ia, Ch);
      if (h) {
        let f = new B();
        ls.getBarycoord(Ch, ta, na, ia, f), s && (i.getVertexAttribute("uv", o, sa), i.getVertexAttribute("uv", l, ra), i.getVertexAttribute("uv", c, aa), h.uv = new Le().addScaledVector(sa, f.x).addScaledVector(ra, f.y).addScaledVector(aa, f.z)), r && (i.getVertexAttribute("uv1", o, sa), i.getVertexAttribute("uv1", l, ra), i.getVertexAttribute("uv1", c, aa), h.uv1 = new Le().addScaledVector(sa, f.x).addScaledVector(ra, f.y).addScaledVector(aa, f.z)), a && (i.getVertexAttribute("normal", o, Rh), i.getVertexAttribute("normal", l, Ih), i.getVertexAttribute("normal", c, wh), h.normal = new B().addScaledVector(Rh, f.x).addScaledVector(Ih, f.y).addScaledVector(wh, f.z), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
        let u = { a: o, b: l, c, normal: new B(), materialIndex: 0 };
        ls.getNormal(ta, na, ia, u.normal), h.face = u, h.barycoord = f;
      }
      return h;
    }
    var js = class extends Pt {
      constructor(e = null, t = 1, n = 1, s, r, a, o, l, c = ut, h = ut, f, u) {
        super(null, a, o, l, c, h, s, r, f, u), this.isDataTexture = true, this.image = { data: e, width: t, height: n }, this.generateMipmaps = false, this.flipY = false, this.unpackAlignment = 1;
      }
    };
    var Ks = class extends ln {
      constructor(e, t, n, s = 1) {
        super(e, t, n), this.isInstancedBufferAttribute = true, this.meshPerAttribute = s;
      }
      copy(e) {
        return super.copy(e), this.meshPerAttribute = e.meshPerAttribute, this;
      }
      toJSON() {
        let e = super.toJSON();
        return e.meshPerAttribute = this.meshPerAttribute, e.isInstancedBufferAttribute = true, e;
      }
    }, Zi = new je(), Ph = new je(), ha = [], Uh = new Pn(), yf = new je(), Ns = new nt(), Os = new ai(), cs = class extends nt {
      constructor(e, t, n) {
        super(e, t), this.isInstancedMesh = true, this.instanceMatrix = new Ks(new Float32Array(n * 16), 16), this.instanceColor = null, this.morphTexture = null, this.previousMorphTexture = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
        for (let s = 0; s < n; s++) this.setMatrixAt(s, yf);
      }
      computeBoundingBox() {
        let e = this.geometry, t = this.count;
        this.boundingBox === null && (this.boundingBox = new Pn()), e.boundingBox === null && e.computeBoundingBox(), this.boundingBox.makeEmpty();
        for (let n = 0; n < t; n++) this.getMatrixAt(n, Zi), Uh.copy(e.boundingBox).applyMatrix4(Zi), this.boundingBox.union(Uh);
      }
      computeBoundingSphere() {
        let e = this.geometry, t = this.count;
        this.boundingSphere === null && (this.boundingSphere = new ai()), e.boundingSphere === null && e.computeBoundingSphere(), this.boundingSphere.makeEmpty();
        for (let n = 0; n < t; n++) this.getMatrixAt(n, Zi), Os.copy(e.boundingSphere).applyMatrix4(Zi), this.boundingSphere.union(Os);
      }
      copy(e, t) {
        return super.copy(e, t), this.instanceMatrix.copy(e.instanceMatrix), this.morphTexture = e.morphTexture !== null ? e.morphTexture.clone() : null, this.instanceColor = e.instanceColor !== null ? e.instanceColor.clone() : null, this.count = e.count, this.boundingBox = e.boundingBox !== null ? e.boundingBox.clone() : null, this.boundingSphere = e.boundingSphere !== null ? e.boundingSphere.clone() : null, this;
      }
      getColorAt(e, t) {
        return this.instanceColor === null ? t.setRGB(1, 1, 1) : t.fromArray(this.instanceColor.array, e * 3);
      }
      getMatrixAt(e, t) {
        return t.fromArray(this.instanceMatrix.array, e * 16);
      }
      getMorphAt(e, t) {
        let n = t.morphTargetInfluences, s = this.morphTexture.source.data.data, r = n.length + 1, a = e * r + 1;
        for (let o = 0; o < n.length; o++) n[o] = s[a + o];
      }
      raycast(e, t) {
        let n = this.matrixWorld, s = this.count;
        if (Ns.geometry = this.geometry, Ns.material = this.material, Ns.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), Os.copy(this.boundingSphere), Os.applyMatrix4(n), e.ray.intersectsSphere(Os) !== false)) for (let r = 0; r < s; r++) {
          this.getMatrixAt(r, Zi), Ph.multiplyMatrices(n, Zi), Ns.matrixWorld = Ph, Ns.raycast(e, ha);
          for (let a = 0, o = ha.length; a < o; a++) {
            let l = ha[a];
            l.instanceId = r, l.object = this, t.push(l);
          }
          ha.length = 0;
        }
      }
      setColorAt(e, t) {
        return this.instanceColor === null && (this.instanceColor = new Ks(new Float32Array(this.instanceMatrix.count * 3).fill(1), 3)), t.toArray(this.instanceColor.array, e * 3), this;
      }
      setMatrixAt(e, t) {
        return t.toArray(this.instanceMatrix.array, e * 16), this;
      }
      setMorphAt(e, t) {
        let n = t.morphTargetInfluences, s = n.length + 1;
        this.morphTexture === null && (this.morphTexture = new js(new Float32Array(s * this.count), s, this.count, qa, qt));
        let r = this.morphTexture.source.data.data, a = 0;
        for (let c = 0; c < n.length; c++) a += n[c];
        let o = this.geometry.morphTargetsRelative ? 1 : 1 - a, l = s * e;
        return r[l] = o, r.set(n, l + 1), this;
      }
      updateMorphTargets() {
      }
      dispose() {
        super.dispose(), this.instanceMatrix.dispose(), this.instanceColor !== null && this.instanceColor.dispose(), this.morphTexture !== null && (this.morphTexture.dispose(), this.morphTexture = null), this.previousMorphTexture !== null && (this.previousMorphTexture.dispose(), this.previousMorphTexture = null);
      }
    }, Ai = new ai(), Tf = new Le(0.5, 0.5), ua = new B(), oi = class {
      constructor(e = new xn(), t = new xn(), n = new xn(), s = new xn(), r = new xn(), a = new xn()) {
        this.planes = [e, t, n, s, r, a];
      }
      set(e, t, n, s, r, a) {
        let o = this.planes;
        return o[0].copy(e), o[1].copy(t), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
      }
      copy(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) t[n].copy(e.planes[n]);
        return this;
      }
      setFromProjectionMatrix(e, t = an, n = false) {
        let s = this.planes, r = e.elements, a = r[0], o = r[1], l = r[2], c = r[3], h = r[4], f = r[5], u = r[6], g = r[7], _ = r[8], M = r[9], m = r[10], p = r[11], b = r[12], w = r[13], E = r[14], A = r[15];
        if (s[0].setComponents(c - a, g - h, p - _, A - b).normalize(), s[1].setComponents(c + a, g + h, p + _, A + b).normalize(), s[2].setComponents(c + o, g + f, p + M, A + w).normalize(), s[3].setComponents(c - o, g - f, p - M, A - w).normalize(), n) s[4].setComponents(l, u, m, E).normalize(), s[5].setComponents(c - l, g - u, p - m, A - E).normalize();
        else if (s[4].setComponents(c - l, g - u, p - m, A - E).normalize(), t === an) s[5].setComponents(c + l, g + u, p + m, A + E).normalize();
        else if (t === ns) s[5].setComponents(l, u, m, E).normalize();
        else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + t);
        return this;
      }
      intersectsObject(e) {
        if (e.boundingSphere !== void 0) e.boundingSphere === null && e.computeBoundingSphere(), Ai.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);
        else {
          let t = e.geometry;
          t.boundingSphere === null && t.computeBoundingSphere(), Ai.copy(t.boundingSphere).applyMatrix4(e.matrixWorld);
        }
        return this.intersectsSphere(Ai);
      }
      intersectsSprite(e) {
        Ai.center.set(0, 0, 0);
        let t = Tf.distanceTo(e.center);
        return Ai.radius = 0.7071067811865476 + t, Ai.applyMatrix4(e.matrixWorld), this.intersectsSphere(Ai);
      }
      intersectsSphere(e) {
        let t = this.planes, n = e.center, s = -e.radius;
        for (let r = 0; r < 6; r++) if (t[r].distanceToPoint(n) < s) return false;
        return true;
      }
      intersectsBox(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) {
          let s = t[n];
          if (ua.x = s.normal.x > 0 ? e.max.x : e.min.x, ua.y = s.normal.y > 0 ? e.max.y : e.min.y, ua.z = s.normal.z > 0 ? e.max.z : e.min.z, s.distanceToPoint(ua) < 0) return false;
        }
        return true;
      }
      containsPoint(e) {
        let t = this.planes;
        for (let n = 0; n < 6; n++) if (t[n].distanceToPoint(e) < 0) return false;
        return true;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    }, Lh = new je(), La = class i {
      constructor() {
        this.coordinateSystem = an, this._frustums = [], this._count = 0;
      }
      setFromArrayCamera(e) {
        let t = e.cameras, n = this._frustums;
        for (let s = 0; s < t.length; s++) {
          let r = t[s];
          Lh.multiplyMatrices(r.projectionMatrix, r.matrixWorldInverse), n[s] === void 0 && (n[s] = new oi()), n[s].setFromProjectionMatrix(Lh, r.coordinateSystem, r.reversedDepth);
        }
        return this._count = t.length, this;
      }
      getFrustum(e) {
        return this._frustums[e];
      }
      intersectsObject(e) {
        let t = this._frustums;
        for (let n = 0; n < this._count; n++) if (t[n].intersectsObject(e)) return true;
        return false;
      }
      intersectsSprite(e) {
        let t = this._frustums;
        for (let n = 0; n < this._count; n++) if (t[n].intersectsSprite(e)) return true;
        return false;
      }
      intersectsSphere(e) {
        let t = this._frustums;
        for (let n = 0; n < this._count; n++) if (t[n].intersectsSphere(e)) return true;
        return false;
      }
      intersectsBox(e) {
        let t = this._frustums;
        for (let n = 0; n < this._count; n++) if (t[n].intersectsBox(e)) return true;
        return false;
      }
      containsPoint(e) {
        let t = this._frustums;
        for (let n = 0; n < this._count; n++) if (t[n].containsPoint(e)) return true;
        return false;
      }
      copy(e) {
        this.coordinateSystem = e.coordinateSystem;
        let t = this._frustums, n = e._frustums;
        for (let s = 0; s < e._count; s++) t[s] === void 0 && (t[s] = new oi()), t[s].copy(n[s]);
        return this._count = e._count, this;
      }
      clone() {
        return new i().copy(this);
      }
    };
    var qs = class extends Pt {
      constructor(e, t, n, s, r = gt, a = gt, o, l, c) {
        super(e, t, n, s, r, a, o, l, c), this.isVideoTexture = true, this.generateMipmaps = false, this._requestVideoFrameCallbackId = 0;
        let h = this;
        function f() {
          h.needsUpdate = true, h._requestVideoFrameCallbackId = e.requestVideoFrameCallback(f);
        }
        "requestVideoFrameCallback" in e && (this._requestVideoFrameCallbackId = e.requestVideoFrameCallback(f));
      }
      clone() {
        return new this.constructor(this.image).copy(this);
      }
      update() {
        let e = this.image;
        "requestVideoFrameCallback" in e === false && e.readyState >= e.HAVE_CURRENT_DATA && (this.needsUpdate = true);
      }
      dispose() {
        this._requestVideoFrameCallbackId !== 0 && (this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId), this._requestVideoFrameCallbackId = 0), super.dispose();
      }
    };
    var er = class extends Pt {
      constructor(e = [], t = Kn, n, s, r, a, o, l, c, h) {
        super(e, t, n, s, r, a, o, l, c, h), this.isCubeTexture = true, this.flipY = false;
      }
      get images() {
        return this.image;
      }
      set images(e) {
        this.image = e;
      }
    }, li = class extends Pt {
      constructor(e, t, n, s, r, a, o, l, c) {
        super(e, t, n, s, r, a, o, l, c), this.isCanvasTexture = true, this.needsUpdate = true;
      }
    };
    var jn = class extends Pt {
      constructor(e, t, n = Sn, s, r, a, o = ut, l = ut, c, h = In, f = 1) {
        if (h !== In && h !== On) throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
        let u = { width: e, height: t, depth: f };
        super(u, s, r, a, o, l, h, n, c), this.isDepthTexture = true, this.flipY = false, this.generateMipmaps = false, this.compareFunction = null;
      }
      copy(e) {
        return super.copy(e), this.source = new as(Object.assign({}, e.image)), this.compareFunction = e.compareFunction, this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.compareFunction = this.compareFunction, t;
      }
    }, tr = class extends jn {
      constructor(e, t = Sn, n = Kn, s, r, a = ut, o = ut, l, c = In) {
        let h = { width: e, height: e, depth: 1 }, f = [h, h, h, h, h, h];
        super(e, e, t, n, s, r, a, o, l, c), this.image = f, this.isCubeDepthTexture = true, this.isCubeTexture = true;
      }
      get images() {
        return this.image;
      }
      set images(e) {
        this.image = e;
      }
    }, nr = class extends Pt {
      constructor(e = null) {
        super(), this.sourceTexture = e, this.isExternalTexture = true;
      }
      copy(e) {
        return super.copy(e), this.sourceTexture = e.sourceTexture, this;
      }
    }, Fn = class i extends Lt {
      constructor(e = 1, t = 1, n = 1, s = 1, r = 1, a = 1) {
        super(), this.type = "BoxGeometry", this.parameters = { width: e, height: t, depth: n, widthSegments: s, heightSegments: r, depthSegments: a };
        let o = this;
        s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
        let l = [], c = [], h = [], f = [], u = 0, g = 0;
        _("z", "y", "x", -1, -1, n, t, e, a, r, 0), _("z", "y", "x", 1, -1, n, t, -e, a, r, 1), _("x", "z", "y", 1, 1, e, n, t, s, a, 2), _("x", "z", "y", 1, -1, e, n, -t, s, a, 3), _("x", "y", "z", 1, -1, e, t, n, s, r, 4), _("x", "y", "z", -1, -1, e, t, -n, s, r, 5), this.setIndex(l), this.setAttribute("position", new Ke(c, 3)), this.setAttribute("normal", new Ke(h, 3)), this.setAttribute("uv", new Ke(f, 2));
        function _(M, m, p, b, w, E, A, y, d, v, U) {
          let R = E / d, F = A / v, O = E / 2, P = A / 2, H = y / 2, z = d + 1, Z = v + 1, V = 0, j = 0, $ = new B();
          for (let q = 0; q < Z; q++) {
            let _e = q * F - P;
            for (let K = 0; K < z; K++) {
              let Ee = K * R - O;
              $[M] = Ee * b, $[m] = _e * w, $[p] = H, c.push($.x, $.y, $.z), $[M] = 0, $[m] = 0, $[p] = y > 0 ? 1 : -1, h.push($.x, $.y, $.z), f.push(K / d), f.push(1 - q / v), V += 1;
            }
          }
          for (let q = 0; q < v; q++) for (let _e = 0; _e < d; _e++) {
            let K = u + _e + z * q, Ee = u + _e + z * (q + 1), X = u + (_e + 1) + z * (q + 1), oe = u + (_e + 1) + z * q;
            l.push(K, Ee, oe), l.push(Ee, X, oe), j += 6;
          }
          o.addGroup(g, j, U), g += j, u += V;
        }
      }
      copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
      }
      static fromJSON(e) {
        return new i(e.width, e.height, e.depth, e.widthSegments, e.heightSegments, e.depthSegments);
      }
    };
    var ir = class i extends Lt {
      constructor(e = 1, t = 32, n = 0, s = Math.PI * 2) {
        super(), this.type = "CircleGeometry", this.parameters = { radius: e, segments: t, thetaStart: n, thetaLength: s }, t = Math.max(3, t);
        let r = [], a = [], o = [], l = [], c = new B(), h = new Le();
        a.push(0, 0, 0), o.push(0, 0, 1), l.push(0.5, 0.5);
        for (let f = 0, u = 3; f <= t; f++, u += 3) {
          let g = n + f / t * s;
          c.x = e * Math.cos(g), c.y = e * Math.sin(g), a.push(c.x, c.y, c.z), o.push(0, 0, 1), h.x = (a[u] / e + 1) / 2, h.y = (a[u + 1] / e + 1) / 2, l.push(h.x, h.y);
        }
        for (let f = 1; f <= t; f++) r.push(f, f + 1, 0);
        this.setIndex(r), this.setAttribute("position", new Ke(a, 3)), this.setAttribute("normal", new Ke(o, 3)), this.setAttribute("uv", new Ke(l, 2));
      }
      copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
      }
      static fromJSON(e) {
        return new i(e.radius, e.segments, e.thetaStart, e.thetaLength);
      }
    }, hs = class i extends Lt {
      constructor(e = 1, t = 1, n = 1, s = 32, r = 1, a = false, o = 0, l = Math.PI * 2) {
        super(), this.type = "CylinderGeometry", this.parameters = { radiusTop: e, radiusBottom: t, height: n, radialSegments: s, heightSegments: r, openEnded: a, thetaStart: o, thetaLength: l };
        let c = this;
        s = Math.floor(s), r = Math.floor(r);
        let h = [], f = [], u = [], g = [], _ = 0, M = [], m = n / 2, p = 0;
        b(), a === false && (e > 0 && w(true), t > 0 && w(false)), this.setIndex(h), this.setAttribute("position", new Ke(f, 3)), this.setAttribute("normal", new Ke(u, 3)), this.setAttribute("uv", new Ke(g, 2));
        function b() {
          let E = new B(), A = new B(), y = 0, d = (t - e) / n;
          for (let v = 0; v <= r; v++) {
            let U = [], R = v / r, F = R * (t - e) + e;
            for (let O = 0; O <= s; O++) {
              let P = O / s, H = P * l + o, z = Math.sin(H), Z = Math.cos(H);
              A.x = F * z, A.y = -R * n + m, A.z = F * Z, f.push(A.x, A.y, A.z), E.set(z, d, Z).normalize(), u.push(E.x, E.y, E.z), g.push(P, 1 - R), U.push(_++);
            }
            M.push(U);
          }
          for (let v = 0; v < s; v++) for (let U = 0; U < r; U++) {
            let R = M[U][v], F = M[U + 1][v], O = M[U + 1][v + 1], P = M[U][v + 1];
            (e > 0 || U !== 0) && (h.push(R, F, P), y += 3), (t > 0 || U !== r - 1) && (h.push(F, O, P), y += 3);
          }
          c.addGroup(p, y, 0), p += y;
        }
        function w(E) {
          let A = _, y = new Le(), d = new B(), v = 0, U = E === true ? e : t, R = E === true ? 1 : -1;
          for (let O = 1; O <= s; O++) f.push(0, m * R, 0), u.push(0, R, 0), g.push(0.5, 0.5), _++;
          let F = _;
          for (let O = 0; O <= s; O++) {
            let H = O / s * l + o, z = Math.cos(H), Z = Math.sin(H);
            d.x = U * Z, d.y = m * R, d.z = U * z, f.push(d.x, d.y, d.z), u.push(0, R, 0), y.x = z * 0.5 + 0.5, y.y = Z * 0.5 * R + 0.5, g.push(y.x, y.y), _++;
          }
          for (let O = 0; O < s; O++) {
            let P = A + O, H = F + O;
            E === true ? h.push(H, H + 1, P) : h.push(H + 1, H, P), v += 3;
          }
          c.addGroup(p, v, E === true ? 1 : 2), p += v;
        }
      }
      copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
      }
      static fromJSON(e) {
        return new i(e.radiusTop, e.radiusBottom, e.height, e.radialSegments, e.heightSegments, e.openEnded, e.thetaStart, e.thetaLength);
      }
    };
    var Dn = class i extends Lt {
      constructor(e = 1, t = 1, n = 1, s = 1) {
        super(), this.type = "PlaneGeometry", this.parameters = { width: e, height: t, widthSegments: n, heightSegments: s };
        let r = e / 2, a = t / 2, o = Math.floor(n), l = Math.floor(s), c = o + 1, h = l + 1, f = e / o, u = t / l, g = [], _ = [], M = [], m = [];
        for (let p = 0; p < h; p++) {
          let b = p * u - a;
          for (let w = 0; w < c; w++) {
            let E = w * f - r;
            _.push(E, -b, 0), M.push(0, 0, 1), m.push(w / o), m.push(1 - p / l);
          }
        }
        for (let p = 0; p < l; p++) for (let b = 0; b < o; b++) {
          let w = b + c * p, E = b + c * (p + 1), A = b + 1 + c * (p + 1), y = b + 1 + c * p;
          g.push(w, E, y), g.push(E, A, y);
        }
        this.setIndex(g), this.setAttribute("position", new Ke(_, 3)), this.setAttribute("normal", new Ke(M, 3)), this.setAttribute("uv", new Ke(m, 2));
      }
      copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
      }
      static fromJSON(e) {
        return new i(e.width, e.height, e.widthSegments, e.heightSegments);
      }
    };
    var us = class i extends Lt {
      constructor(e = 1, t = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
        super(), this.type = "SphereGeometry", this.parameters = { radius: e, widthSegments: t, heightSegments: n, phiStart: s, phiLength: r, thetaStart: a, thetaLength: o }, t = Math.max(3, Math.floor(t)), n = Math.max(2, Math.floor(n));
        let l = Math.min(a + o, Math.PI), c = 0, h = [], f = new B(), u = new B(), g = [], _ = [], M = [], m = [];
        for (let p = 0; p <= n; p++) {
          let b = [], w = p / n, E = a + w * o, A = e * Math.cos(E), y = Math.sqrt(e * e - A * A), d = 0;
          p === 0 && a === 0 ? d = 0.5 / t : p === n && l === Math.PI && (d = -0.5 / t);
          for (let v = 0; v <= t; v++) {
            let U = v / t, R = s + U * r;
            f.x = -y * Math.cos(R), f.y = A, f.z = y * Math.sin(R), _.push(f.x, f.y, f.z), u.copy(f).normalize(), M.push(u.x, u.y, u.z), m.push(U + d, 1 - w), b.push(c++);
          }
          h.push(b);
        }
        for (let p = 0; p < n; p++) for (let b = 0; b < t; b++) {
          let w = h[p][b + 1], E = h[p][b], A = h[p + 1][b], y = h[p + 1][b + 1];
          (p !== 0 || a > 0) && g.push(w, E, y), (p !== n - 1 || l < Math.PI) && g.push(E, A, y);
        }
        this.setIndex(g), this.setAttribute("position", new Ke(_, 3)), this.setAttribute("normal", new Ke(M, 3)), this.setAttribute("uv", new Ke(m, 2));
      }
      copy(e) {
        return super.copy(e), this.parameters = Object.assign({}, e.parameters), this;
      }
      static fromJSON(e) {
        return new i(e.radius, e.widthSegments, e.heightSegments, e.phiStart, e.phiLength, e.thetaStart, e.thetaLength);
      }
    };
    function Li(i) {
      let e = {};
      for (let t in i) {
        e[t] = {};
        for (let n in i[t]) {
          let s = i[t][n];
          if (Fh(s)) s.isRenderTargetTexture ? (Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), e[t][n] = null) : e[t][n] = s.clone();
          else if (Array.isArray(s)) if (Fh(s[0])) {
            let r = [];
            for (let a = 0, o = s.length; a < o; a++) r[a] = s[a].clone();
            e[t][n] = r;
          } else e[t][n] = s.slice();
          else e[t][n] = s;
        }
      }
      return e;
    }
    function kt(i) {
      let e = {};
      for (let t = 0; t < i.length; t++) {
        let n = Li(i[t]);
        for (let s in n) e[s] = n[s];
      }
      return e;
    }
    function Fh(i) {
      return i && (i.isColor || i.isMatrix3 || i.isMatrix4 || i.isVector2 || i.isVector3 || i.isVector4 || i.isTexture || i.isQuaternion);
    }
    function bf(i) {
      let e = [];
      for (let t = 0; t < i.length; t++) e.push(i[t].clone());
      return e;
    }
    function ac(i) {
      let e = i.getRenderTarget();
      return e === null ? i.outputColorSpace : e.isXRRenderTarget === true ? e.texture.colorSpace : Qe.workingColorSpace;
    }
    var Au = { clone: Li, merge: kt }, Ef = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, Af = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`, Bt = class extends Zn {
      constructor(e) {
        super(), this.isShaderMaterial = true, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = Ef, this.fragmentShader = Af, this.linewidth = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.fog = false, this.lights = false, this.clipping = false, this.forceSinglePass = true, this.extensions = { clipCullDistance: false, multiDraw: false }, this.defaultAttributeValues = { color: [1, 1, 1], uv: [0, 0], uv1: [0, 0] }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = false, this.glslVersion = null, e !== void 0 && this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.fragmentShader = e.fragmentShader, this.vertexShader = e.vertexShader, this.uniforms = Li(e.uniforms), this.uniformsGroups = bf(e.uniformsGroups), this.defines = Object.assign({}, e.defines), this.linewidth = e.linewidth, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.fog = e.fog, this.lights = e.lights, this.clipping = e.clipping, this.extensions = Object.assign({}, e.extensions), this.glslVersion = e.glslVersion, this.defaultAttributeValues = Object.assign({}, e.defaultAttributeValues), this.index0AttributeName = e.index0AttributeName, this.uniformsNeedUpdate = e.uniformsNeedUpdate, this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        t.glslVersion = this.glslVersion, t.uniforms = {};
        for (let s in this.uniforms) {
          let a = this.uniforms[s].value;
          a && a.isTexture ? t.uniforms[s] = { type: "t", value: a.toJSON(e).uuid } : a && a.isColor ? t.uniforms[s] = { type: "c", value: a.getHex() } : a && a.isVector2 ? t.uniforms[s] = { type: "v2", value: a.toArray() } : a && a.isVector3 ? t.uniforms[s] = { type: "v3", value: a.toArray() } : a && a.isVector4 ? t.uniforms[s] = { type: "v4", value: a.toArray() } : a && a.isMatrix3 ? t.uniforms[s] = { type: "m3", value: a.toArray() } : a && a.isMatrix4 ? t.uniforms[s] = { type: "m4", value: a.toArray() } : t.uniforms[s] = { value: a };
        }
        Object.keys(this.defines).length > 0 && (t.defines = this.defines), t.vertexShader = this.vertexShader, t.fragmentShader = this.fragmentShader, t.lights = this.lights, t.clipping = this.clipping;
        let n = {};
        for (let s in this.extensions) this.extensions[s] === true && (n[s] = true);
        return Object.keys(n).length > 0 && (t.extensions = n), t;
      }
      fromJSON(e, t) {
        if (super.fromJSON(e, t), e.uniforms !== void 0) for (let n in e.uniforms) {
          let s = e.uniforms[n];
          switch (this.uniforms[n] = {}, s.type) {
            case "t":
              this.uniforms[n].value = t[s.value] || null;
              break;
            case "c":
              this.uniforms[n].value = new Oe().setHex(s.value);
              break;
            case "v2":
              this.uniforms[n].value = new Le().fromArray(s.value);
              break;
            case "v3":
              this.uniforms[n].value = new B().fromArray(s.value);
              break;
            case "v4":
              this.uniforms[n].value = new st().fromArray(s.value);
              break;
            case "m3":
              this.uniforms[n].value = new De().fromArray(s.value);
              break;
            case "m4":
              this.uniforms[n].value = new je().fromArray(s.value);
              break;
            default:
              this.uniforms[n].value = s.value;
          }
        }
        if (e.defines !== void 0 && (this.defines = e.defines), e.vertexShader !== void 0 && (this.vertexShader = e.vertexShader), e.fragmentShader !== void 0 && (this.fragmentShader = e.fragmentShader), e.glslVersion !== void 0 && (this.glslVersion = e.glslVersion), e.extensions !== void 0) for (let n in e.extensions) this.extensions[n] = e.extensions[n];
        return e.lights !== void 0 && (this.lights = e.lights), e.clipping !== void 0 && (this.clipping = e.clipping), this;
      }
    }, Fa = class extends Bt {
      constructor(e) {
        super(e), this.isRawShaderMaterial = true, this.type = "RawShaderMaterial";
      }
    }, ds = class extends Zn {
      constructor(e) {
        super(), this.isMeshStandardMaterial = true, this.type = "MeshStandardMaterial", this.defines = { STANDARD: "" }, this.color = new Oe(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Oe(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Fo, this.normalScale = new Le(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapRotation = new Yn(), this.envMapIntensity = 1, this.wireframe = false, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = false, this.fog = true, this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.defines = { STANDARD: "" }, this.color.copy(e.color), this.roughness = e.roughness, this.metalness = e.metalness, this.map = e.map, this.lightMap = e.lightMap, this.lightMapIntensity = e.lightMapIntensity, this.aoMap = e.aoMap, this.aoMapIntensity = e.aoMapIntensity, this.emissive.copy(e.emissive), this.emissiveMap = e.emissiveMap, this.emissiveIntensity = e.emissiveIntensity, this.bumpMap = e.bumpMap, this.bumpScale = e.bumpScale, this.normalMap = e.normalMap, this.normalMapType = e.normalMapType, this.normalScale.copy(e.normalScale), this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.roughnessMap = e.roughnessMap, this.metalnessMap = e.metalnessMap, this.alphaMap = e.alphaMap, this.envMap = e.envMap, this.envMapRotation.copy(e.envMapRotation), this.envMapIntensity = e.envMapIntensity, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this.wireframeLinecap = e.wireframeLinecap, this.wireframeLinejoin = e.wireframeLinejoin, this.flatShading = e.flatShading, this.fog = e.fog, this;
      }
    }, sr = class extends ds {
      constructor(e) {
        super(), this.isMeshPhysicalMaterial = true, this.defines = { STANDARD: "", PHYSICAL: "" }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new Le(1, 1), this.clearcoatNormalMap = null, this.diffuseRoughnessMap = null, this.ior = 1.5, this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessMinimum = 100, this.iridescenceThicknessMaximum = 400, this.iridescenceThicknessMap = null, this.sheenColor = new Oe(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Oe(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new Oe(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._diffuseRoughness = 0, this._dispersion = 0, this._iridescence = 0, this._retroreflectivity = 0, this._sheen = 0, this._transmission = 0, this.setValues(e);
      }
      get anisotropy() {
        return this._anisotropy;
      }
      set anisotropy(e) {
        this._anisotropy > 0 != e > 0 && this.version++, this._anisotropy = e;
      }
      get clearcoat() {
        return this._clearcoat;
      }
      set clearcoat(e) {
        this._clearcoat > 0 != e > 0 && this.version++, this._clearcoat = e;
      }
      get diffuseRoughness() {
        return this._diffuseRoughness;
      }
      set diffuseRoughness(e) {
        this._diffuseRoughness > 0 != e > 0 && this.version++, this._diffuseRoughness = e;
      }
      get iridescence() {
        return this._iridescence;
      }
      set iridescence(e) {
        this._iridescence > 0 != e > 0 && this.version++, this._iridescence = e;
      }
      get dispersion() {
        return this._dispersion;
      }
      set dispersion(e) {
        this._dispersion > 0 != e > 0 && this.version++, this._dispersion = e;
      }
      get reflectivity() {
        return ze(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      }
      set reflectivity(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
      get retroreflectivity() {
        return this._retroreflectivity;
      }
      set retroreflectivity(e) {
        this._retroreflectivity > 0 != e > 0 && this.version++, this._retroreflectivity = e;
      }
      get sheen() {
        return this._sheen;
      }
      set sheen(e) {
        this._sheen > 0 != e > 0 && this.version++, this._sheen = e;
      }
      get transmission() {
        return this._transmission;
      }
      set transmission(e) {
        this._transmission > 0 != e > 0 && this.version++, this._transmission = e;
      }
      get iridescenceThicknessRange() {
        return on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), [this.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum];
      }
      set iridescenceThicknessRange(e) {
        on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'), this.iridescenceThicknessMinimum = e[0], this.iridescenceThicknessMaximum = e[1];
      }
      copy(e) {
        return super.copy(e), this.defines = { STANDARD: "", PHYSICAL: "" }, this.anisotropy = e.anisotropy, this.anisotropyRotation = e.anisotropyRotation, this.anisotropyMap = e.anisotropyMap, this.clearcoat = e.clearcoat, this.clearcoatMap = e.clearcoatMap, this.clearcoatRoughness = e.clearcoatRoughness, this.clearcoatRoughnessMap = e.clearcoatRoughnessMap, this.clearcoatNormalMap = e.clearcoatNormalMap, this.clearcoatNormalScale.copy(e.clearcoatNormalScale), this.diffuseRoughness = e.diffuseRoughness, this.diffuseRoughnessMap = e.diffuseRoughnessMap, this.dispersion = e.dispersion, this.ior = e.ior, this.iridescence = e.iridescence, this.iridescenceMap = e.iridescenceMap, this.iridescenceIOR = e.iridescenceIOR, this.iridescenceThicknessMinimum = e.iridescenceThicknessMinimum, this.iridescenceThicknessMaximum = e.iridescenceThicknessMaximum, this.iridescenceThicknessMap = e.iridescenceThicknessMap, this.retroreflectivity = e.retroreflectivity, this.sheen = e.sheen, this.sheenColor.copy(e.sheenColor), this.sheenColorMap = e.sheenColorMap, this.sheenRoughness = e.sheenRoughness, this.sheenRoughnessMap = e.sheenRoughnessMap, this.transmission = e.transmission, this.transmissionMap = e.transmissionMap, this.thickness = e.thickness, this.thicknessMap = e.thicknessMap, this.attenuationDistance = e.attenuationDistance, this.attenuationColor.copy(e.attenuationColor), this.specularIntensity = e.specularIntensity, this.specularIntensityMap = e.specularIntensityMap, this.specularColor.copy(e.specularColor), this.specularColorMap = e.specularColorMap, this;
      }
    };
    var Da = class extends Zn {
      constructor(e) {
        super(), this.isMeshDepthMaterial = true, this.type = "MeshDepthMaterial", this.depthPacking = du, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = false, this.wireframeLinewidth = 1, this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.depthPacking = e.depthPacking, this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this.wireframe = e.wireframe, this.wireframeLinewidth = e.wireframeLinewidth, this;
      }
    }, Na = class extends Zn {
      constructor(e) {
        super(), this.isMeshDistanceMaterial = true, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(e);
      }
      copy(e) {
        return super.copy(e), this.map = e.map, this.alphaMap = e.alphaMap, this.displacementMap = e.displacementMap, this.displacementScale = e.displacementScale, this.displacementBias = e.displacementBias, this;
      }
    };
    function Ji(i, e) {
      return !i || i.constructor === e ? i : typeof e.BYTES_PER_ELEMENT == "number" ? new e(i) : Array.prototype.slice.call(i);
    }
    function da(i) {
      return i !== void 0 && i.inTangents !== void 0 && i.outTangents !== void 0;
    }
    var ci = class {
      constructor(e, t, n, s) {
        this.parameterPositions = e, this._cachedIndex = 0, this.resultBuffer = s !== void 0 ? s : new t.constructor(n), this.sampleValues = t, this.valueSize = n, this.settings = null, this.DefaultSettings_ = {};
      }
      evaluate(e) {
        let t = this.parameterPositions, n = this._cachedIndex, s = t[n], r = t[n - 1];
        n: {
          e: {
            let a;
            t: {
              i: if (!(e < s)) {
                for (let o = n + 2; ; ) {
                  if (s === void 0) {
                    if (e < r) break i;
                    return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
                  }
                  if (n === o) break;
                  if (r = s, s = t[++n], e < s) break e;
                }
                a = t.length;
                break t;
              }
              if (!(e >= r)) {
                let o = t[1];
                e < o && (n = 2, r = o);
                for (let l = n - 2; ; ) {
                  if (r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
                  if (n === l) break;
                  if (s = r, r = t[--n - 1], e >= r) break e;
                }
                a = n, n = 0;
                break t;
              }
              break n;
            }
            for (; n < a; ) {
              let o = n + a >>> 1;
              e < t[o] ? a = o : n = o + 1;
            }
            if (s = t[n], r = t[n - 1], r === void 0) return this._cachedIndex = 0, this.copySampleValue_(0);
            if (s === void 0) return n = t.length, this._cachedIndex = n, this.copySampleValue_(n - 1);
          }
          this._cachedIndex = n, this.intervalChanged_(n, r, s);
        }
        return this.interpolate_(n, r, e, s);
      }
      getSettings_() {
        return this.settings || this.DefaultSettings_;
      }
      copySampleValue_(e) {
        let t = this.resultBuffer, n = this.sampleValues, s = this.valueSize, r = e * s;
        for (let a = 0; a !== s; ++a) t[a] = n[r + a];
        return t;
      }
      interpolate_() {
        throw new Error("THREE.Interpolant: Call to abstract method.");
      }
      intervalChanged_() {
      }
    }, Oa = class extends ci {
      constructor(e, t, n, s) {
        super(e, t, n, s), this._weightPrev = -0, this._offsetPrev = -0, this._weightNext = -0, this._offsetNext = -0, this.DefaultSettings_ = { endingStart: Al, endingEnd: Al };
      }
      intervalChanged_(e, t, n) {
        let s = this.parameterPositions, r = e - 2, a = e + 1, o = s[r], l = s[a];
        if (o === void 0) switch (this.getSettings_().endingStart) {
          case Rl:
            r = e, o = 2 * t - n;
            break;
          case Il:
            r = s.length - 2, o = t + s[r] - s[r + 1];
            break;
          default:
            r = e, o = n;
        }
        if (l === void 0) switch (this.getSettings_().endingEnd) {
          case Rl:
            a = e, l = 2 * n - t;
            break;
          case Il:
            a = 1, l = n + s[1] - s[0];
            break;
          default:
            a = e - 1, l = t;
        }
        let c = (n - t) * 0.5, h = this.valueSize;
        this._weightPrev = c / (t - o), this._weightNext = c / (l - n), this._offsetPrev = r * h, this._offsetNext = a * h;
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this._offsetPrev, f = this._offsetNext, u = this._weightPrev, g = this._weightNext, _ = (n - t) / (s - t), M = _ * _, m = M * _, p = -u * m + 2 * u * M - u * _, b = (1 + u) * m + (-1.5 - 2 * u) * M + (-0.5 + u) * _ + 1, w = (-1 - g) * m + (1.5 + g) * M + 0.5 * _, E = g * m - g * M;
        for (let A = 0; A !== o; ++A) r[A] = p * a[h + A] + b * a[c + A] + w * a[l + A] + E * a[f + A];
        return r;
      }
    }, Ha = class extends ci {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = (n - t) / (s - t), f = 1 - h;
        for (let u = 0; u !== o; ++u) r[u] = a[c + u] * f + a[l + u] * h;
        return r;
      }
    }, Ba = class extends ci {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e) {
        return this.copySampleValue_(e - 1);
      }
    }, ka = class extends ci {
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = e * o, c = l - o, h = this.inTangents, f = this.outTangents;
        if (!h || !f) {
          let _ = (n - t) / (s - t), M = 1 - _;
          for (let m = 0; m !== o; ++m) r[m] = a[c + m] * M + a[l + m] * _;
          return r;
        }
        let u = o * 2, g = e - 1;
        for (let _ = 0; _ !== o; ++_) {
          let M = a[c + _], m = a[l + _], p = g * u + _ * 2, b = f[p], w = f[p + 1], E = e * u + _ * 2, A = h[E], y = h[E + 1], d = If(n, t, b, A, s);
          r[_] = Ru(d, M, w, y, m);
        }
        return r;
      }
    };
    function Ru(i, e, t, n, s) {
      let r = 1 - i;
      return r * r * r * e + 3 * r * r * i * t + 3 * r * i * i * n + i * i * i * s;
    }
    function Rf(i, e, t, n, s) {
      let r = 1 - i;
      return 3 * r * r * (t - e) + 6 * r * i * (n - t) + 3 * i * i * (s - n);
    }
    function If(i, e, t, n, s) {
      let r = (i - e) / (s - e);
      for (let a = 0; a < 8; a++) {
        let o = Ru(r, e, t, n, s) - i;
        if (Math.abs(o) < 1e-10) break;
        let l = Rf(r, e, t, n, s);
        if (Math.abs(l) < 1e-10) break;
        r = Math.max(0, Math.min(1, r - o / l));
      }
      return r;
    }
    var Kt = class {
      constructor(e, t, n, s) {
        if (e === void 0) throw new Error("THREE.KeyframeTrack: track name is undefined");
        if (t === void 0 || t.length === 0) throw new Error("THREE.KeyframeTrack: no keyframes in track named " + e);
        this.name = e, this.times = Ji(t, this.TimeBufferType), this.values = Ji(n, this.ValueBufferType), this.setInterpolation(s || this.DefaultInterpolation);
      }
      static toJSON(e) {
        let t = e.constructor, n;
        if (t.toJSON !== this.toJSON) n = t.toJSON(e);
        else {
          n = { name: e.name, times: Ji(e.times, Array), values: Ji(e.values, Array) };
          let s = e.getInterpolation();
          s !== e.DefaultInterpolation && (n.interpolation = s), da(e.settings) && (n.settings = { inTangents: Ji(e.settings.inTangents, Array), outTangents: Ji(e.settings.outTangents, Array) });
        }
        return n.type = e.ValueTypeName, n;
      }
      InterpolantFactoryMethodDiscrete(e) {
        return new Ba(this.times, this.values, this.getValueSize(), e);
      }
      InterpolantFactoryMethodLinear(e) {
        return new Ha(this.times, this.values, this.getValueSize(), e);
      }
      InterpolantFactoryMethodSmooth(e) {
        return new Oa(this.times, this.values, this.getValueSize(), e);
      }
      InterpolantFactoryMethodBezier(e) {
        let t = new ka(this.times, this.values, this.getValueSize(), e);
        return this.settings && (t.inTangents = this.settings.inTangents, t.outTangents = this.settings.outTangents), t;
      }
      setInterpolation(e) {
        let t;
        switch (e) {
          case ks:
            t = this.InterpolantFactoryMethodDiscrete;
            break;
          case Ra:
            t = this.InterpolantFactoryMethodLinear;
            break;
          case ga:
            t = this.InterpolantFactoryMethodSmooth;
            break;
          case El:
            t = this.InterpolantFactoryMethodBezier;
            break;
        }
        if (t === void 0) {
          let n = "unsupported interpolation for " + this.ValueTypeName + " keyframe track named " + this.name;
          if (this.createInterpolant === void 0) if (e !== this.DefaultInterpolation) this.setInterpolation(this.DefaultInterpolation);
          else throw new Error(n);
          return Pe("KeyframeTrack:", n), this;
        }
        return this.createInterpolant = t, this;
      }
      getInterpolation() {
        switch (this.createInterpolant) {
          case this.InterpolantFactoryMethodDiscrete:
            return ks;
          case this.InterpolantFactoryMethodLinear:
            return Ra;
          case this.InterpolantFactoryMethodSmooth:
            return ga;
          case this.InterpolantFactoryMethodBezier:
            return El;
        }
      }
      getValueSize() {
        return this.values.length / this.times.length;
      }
      shift(e) {
        if (e !== 0) {
          let t = this.times;
          for (let n = 0, s = t.length; n !== s; ++n) t[n] += e;
          da(this.settings) && (Dh(this.settings.inTangents, e), Dh(this.settings.outTangents, e));
        }
        return this;
      }
      scale(e) {
        if (e !== 1) {
          let t = this.times;
          for (let n = 0, s = t.length; n !== s; ++n) t[n] *= e;
          da(this.settings) && (Nh(this.settings.inTangents, e), Nh(this.settings.outTangents, e));
        }
        return this;
      }
      trim(e, t) {
        let n = this.times, s = n.length, r = 0, a = s - 1;
        for (; r !== s && n[r] < e; ) ++r;
        for (; a !== -1 && n[a] > t; ) --a;
        if (++a, r !== 0 || a !== s) {
          r >= a && (a = Math.max(a, 1), r = a - 1);
          let o = this.getValueSize();
          this.times = n.slice(r, a), this.values = this.values.slice(r * o, a * o);
        }
        return this;
      }
      validate() {
        let e = true, t = this.getValueSize();
        t - Math.floor(t) !== 0 && (Ie("KeyframeTrack: Invalid value size in track.", this), e = false);
        let n = this.times, s = this.values, r = n.length;
        r === 0 && (Ie("KeyframeTrack: Track is empty.", this), e = false);
        let a = null;
        for (let o = 0; o !== r; o++) {
          let l = n[o];
          if (typeof l == "number" && isNaN(l)) {
            Ie("KeyframeTrack: Time is not a valid number.", this, o, l), e = false;
            break;
          }
          if (a !== null && a > l) {
            Ie("KeyframeTrack: Out of order keys.", this, o, l, a), e = false;
            break;
          }
          a = l;
        }
        if (s !== void 0 && Vd(s)) for (let o = 0, l = s.length; o !== l; ++o) {
          let c = s[o];
          if (isNaN(c)) {
            Ie("KeyframeTrack: Value is not a valid number.", this, o, c), e = false;
            break;
          }
        }
        return e;
      }
      optimize() {
        let e = this.times.slice(), t = this.values.slice(), n = this.getValueSize(), s = this.getInterpolation() === ga, r = e.length - 1, a = 1;
        for (let o = 1; o < r; ++o) {
          let l = false, c = e[o], h = e[o + 1];
          if (c !== h && (o !== 1 || c !== e[0])) if (s) l = true;
          else {
            let f = o * n, u = f - n, g = f + n;
            for (let _ = 0; _ !== n; ++_) {
              let M = t[f + _];
              if (M !== t[u + _] || M !== t[g + _]) {
                l = true;
                break;
              }
            }
          }
          if (l) {
            if (o !== a) {
              e[a] = e[o];
              let f = o * n, u = a * n;
              for (let g = 0; g !== n; ++g) t[u + g] = t[f + g];
            }
            ++a;
          }
        }
        if (r > 0) {
          e[a] = e[r];
          for (let o = r * n, l = a * n, c = 0; c !== n; ++c) t[l + c] = t[o + c];
          ++a;
        }
        return a !== e.length ? (this.times = e.slice(0, a), this.values = t.slice(0, a * n)) : (this.times = e, this.values = t), this;
      }
      clone() {
        let e = this.times.slice(), t = this.values.slice(), n = this.constructor, s = new n(this.name, e, t);
        return s.createInterpolant = this.createInterpolant, da(this.settings) && (s.settings = { inTangents: this.settings.inTangents.slice(), outTangents: this.settings.outTangents.slice() }), s;
      }
    };
    function Dh(i, e) {
      for (let t = 0, n = i.length; t !== n; t += 2) i[t] += e;
    }
    function Nh(i, e) {
      for (let t = 0, n = i.length; t !== n; t += 2) i[t] *= e;
    }
    Kt.prototype.ValueTypeName = "";
    Kt.prototype.TimeBufferType = Float32Array;
    Kt.prototype.ValueBufferType = Float32Array;
    Kt.prototype.DefaultInterpolation = Ra;
    var hi = class extends Kt {
      constructor(e, t, n) {
        super(e, t, n);
      }
    };
    hi.prototype.ValueTypeName = "bool";
    hi.prototype.ValueBufferType = Array;
    hi.prototype.DefaultInterpolation = ks;
    hi.prototype.InterpolantFactoryMethodLinear = void 0;
    hi.prototype.InterpolantFactoryMethodSmooth = void 0;
    var Va = class extends Kt {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
    };
    Va.prototype.ValueTypeName = "color";
    var Ga = class extends Kt {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
    };
    Ga.prototype.ValueTypeName = "number";
    var za = class extends ci {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      interpolate_(e, t, n, s) {
        let r = this.resultBuffer, a = this.sampleValues, o = this.valueSize, l = (n - t) / (s - t), c = e * o;
        for (let h = c + o; c !== h; c += 4) Cn.slerpFlat(r, 0, a, c - o, a, c, l);
        return r;
      }
    }, rr = class extends Kt {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
      InterpolantFactoryMethodLinear(e) {
        return new za(this.times, this.values, this.getValueSize(), e);
      }
    };
    rr.prototype.ValueTypeName = "quaternion";
    rr.prototype.InterpolantFactoryMethodSmooth = void 0;
    var ui = class extends Kt {
      constructor(e, t, n) {
        super(e, t, n);
      }
    };
    ui.prototype.ValueTypeName = "string";
    ui.prototype.ValueBufferType = Array;
    ui.prototype.DefaultInterpolation = ks;
    ui.prototype.InterpolantFactoryMethodLinear = void 0;
    ui.prototype.InterpolantFactoryMethodSmooth = void 0;
    var Xa = class extends Kt {
      constructor(e, t, n, s) {
        super(e, t, n, s);
      }
    };
    Xa.prototype.ValueTypeName = "vector";
    var xa = { enabled: false, files: {}, add: function(i, e) {
      this.enabled !== false && (Oh(i) || (this.files[i] = e));
    }, get: function(i) {
      if (this.enabled !== false && !Oh(i)) return this.files[i];
    }, remove: function(i) {
      delete this.files[i];
    }, clear: function() {
      this.files = {};
    } };
    function Oh(i) {
      try {
        let e = i.slice(i.indexOf(":") + 1);
        return new URL(e).protocol === "blob:";
      } catch {
        return false;
      }
    }
    var $a = class {
      constructor(e, t, n) {
        let s = this, r = false, a = 0, o = 0, l, c = [];
        this.onStart = void 0, this.onLoad = e, this.onProgress = t, this.onError = n, this._abortController = null, this.itemStart = function(h) {
          o++, r === false && s.onStart !== void 0 && s.onStart(h, a, o), r = true;
        }, this.itemEnd = function(h) {
          a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = false, s.onLoad !== void 0 && s.onLoad());
        }, this.itemError = function(h) {
          s.onError !== void 0 && s.onError(h);
        }, this.resolveURL = function(h) {
          return h = h.normalize("NFC"), l ? l(h) : h;
        }, this.setURLModifier = function(h) {
          return l = h, this;
        }, this.addHandler = function(h, f) {
          return c.push(h, f), this;
        }, this.removeHandler = function(h) {
          let f = c.indexOf(h);
          return f !== -1 && c.splice(f, 2), this;
        }, this.getHandler = function(h) {
          for (let f = 0, u = c.length; f < u; f += 2) {
            let g = c[f], _ = c[f + 1];
            if (g.global && (g.lastIndex = 0), g.test(h)) return _;
          }
          return null;
        }, this.abort = function() {
          return this.abortController.abort(), this._abortController = null, this;
        };
      }
      get abortController() {
        return this._abortController || (this._abortController = new AbortController()), this._abortController;
      }
    }, Iu = new $a(), fs = class {
      constructor(e) {
        this.manager = e !== void 0 ? e : Iu, this.crossOrigin = "anonymous", this.withCredentials = false, this.path = "", this.resourcePath = "", this.requestHeader = {}, this.priority = "auto", this.cache = "default", typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
      }
      load() {
      }
      loadAsync(e, t) {
        let n = this;
        return new Promise(function(s, r) {
          n.load(e, s, t, r);
        });
      }
      parse() {
      }
      setCrossOrigin(e) {
        return this.crossOrigin = e, this;
      }
      setWithCredentials(e) {
        return this.withCredentials = e, this;
      }
      setPath(e) {
        return this.path = e, this;
      }
      setResourcePath(e) {
        return this.resourcePath = e, this;
      }
      setRequestHeader(e) {
        return this.requestHeader = e, this;
      }
      setPriority(e) {
        return this.priority = e, this;
      }
      setCache(e) {
        return this.cache = e, this;
      }
      abort() {
        return this;
      }
    };
    fs.DEFAULT_MATERIAL_NAME = "__DEFAULT";
    var ji = /* @__PURE__ */ new WeakMap(), Qa = class extends fs {
      constructor(e) {
        super(e);
      }
      load(e, t, n, s) {
        this.path !== void 0 && (e = this.path + e), e = this.manager.resolveURL(e);
        let r = this, a = xa.get(`image:${e}`);
        if (a !== void 0) {
          if (a.complete === true) r.manager.itemStart(e), setTimeout(function() {
            t && t(a), r.manager.itemEnd(e);
          }, 0);
          else {
            let f = ji.get(a);
            f === void 0 && (f = [], ji.set(a, f)), f.push({ onLoad: t, onError: s });
          }
          return a;
        }
        let o = is("img");
        function l() {
          h(), t && t(this);
          let f = ji.get(this) || [];
          for (let u = 0; u < f.length; u++) {
            let g = f[u];
            g.onLoad && g.onLoad(this);
          }
          ji.delete(this), r.manager.itemEnd(e);
        }
        function c(f) {
          h(), s && s(f), xa.remove(`image:${e}`);
          let u = ji.get(this) || [];
          for (let g = 0; g < u.length; g++) {
            let _ = u[g];
            _.onError && _.onError(f);
          }
          ji.delete(this), r.manager.itemError(e), r.manager.itemEnd(e);
        }
        function h() {
          o.removeEventListener("load", l, false), o.removeEventListener("error", c, false);
        }
        return o.addEventListener("load", l, false), o.addEventListener("error", c, false), e.slice(0, 5) !== "data:" && this.crossOrigin !== void 0 && (o.crossOrigin = this.crossOrigin), xa.add(`image:${e}`, o), r.manager.itemStart(e), o.fetchPriority = this.priority, o.src = e, o;
      }
    };
    var ar = class extends fs {
      constructor(e) {
        super(e);
      }
      load(e, t, n, s) {
        let r = new Pt(), a = new Qa(this.manager);
        return a.setPriority(this.priority), a.setCache(this.cache), a.setCrossOrigin(this.crossOrigin), a.setPath(this.path), a.load(e, function(o) {
          r.image = o, r.needsUpdate = true, t !== void 0 && t(r);
        }, n, s), r;
      }
    }, or = class extends Ut {
      static registerNode(e) {
        this.prototype._lightNode = e;
      }
      constructor(e, t = 1) {
        super(), this.isLight = true, this.type = "Light", this.color = new Oe(e), this.intensity = t;
      }
      copy(e, t) {
        return super.copy(e, t), this.color.copy(e.color), this.intensity = e.intensity, this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.color = this.color.getHex(), t.object.intensity = this.intensity, t;
      }
    }, lr = class extends or {
      constructor(e, t, n) {
        super(e, n), this.isHemisphereLight = true, this.type = "HemisphereLight", this.position.copy(Ut.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Oe(t);
      }
      copy(e, t) {
        return super.copy(e, t), this.groundColor.copy(e.groundColor), this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.groundColor = this.groundColor.getHex(), t;
      }
    }, bl = new je(), Hh = new B(), Bh = new B(), Wa = class {
      constructor(e) {
        this.camera = e, this.intensity = 1, this.bias = 0, this.biasNode = null, this.filterNode = null, this.shadowNode = null, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new Le(512, 512), this.mapType = Qt, this.map = null, this.mapPass = null, this.matrix = new je(), this.autoUpdate = true, this.needsUpdate = false, this._frustum = new oi(), this._frameExtents = new Le(1, 1), this._viewportCount = 1, this._viewports = [new st(0, 0, 1, 1)];
      }
      getViewportCount() {
        return this._viewportCount;
      }
      getCamera() {
        return this.camera;
      }
      getFrustum() {
        return this._frustum;
      }
      updateMatrices(e) {
        let t = this.camera;
        Hh.setFromMatrixPosition(e.matrixWorld), t.position.copy(Hh), Bh.setFromMatrixPosition(e.target.matrixWorld), t.lookAt(Bh), t.updateMatrixWorld(), this._updateMatrix(t, this.matrix, this._frustum);
      }
      _updateMatrix(e, t, n, s) {
        bl.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), n.setFromProjectionMatrix(bl, e.coordinateSystem, e.reversedDepth);
        let r = this._frameExtents, a = s ? s.z / r.x : 1, o = s ? s.w / r.y : 1, l = s ? s.x / r.x : 0, c = s ? s.y / r.y : 0;
        e.coordinateSystem === ns || e.reversedDepth ? t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 1, 0, 0, 0, 0, 1) : t.set(0.5 * a, 0, 0, 0.5 * a + l, 0, 0.5 * o, 0, 0.5 * o + c, 0, 0, 0.5, 0.5, 0, 0, 0, 1), t.multiply(bl);
      }
      getViewport(e) {
        return this._viewports[e];
      }
      getFrameExtents() {
        return this._frameExtents;
      }
      dispose() {
        this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
      }
      copy(e) {
        return this.camera = e.camera.clone(), this.intensity = e.intensity, this.bias = e.bias, this.radius = e.radius, this.autoUpdate = e.autoUpdate, this.needsUpdate = e.needsUpdate, this.normalBias = e.normalBias, this.blurSamples = e.blurSamples, this.mapSize.copy(e.mapSize), this.mapType = e.mapType, this.biasNode = e.biasNode, this.filterNode = e.filterNode, this;
      }
      clone() {
        return new this.constructor().copy(this);
      }
      toJSON() {
        let e = {};
        return e.intensity = this.intensity, e.bias = this.bias, e.normalBias = this.normalBias, e.radius = this.radius, e.autoUpdate = this.autoUpdate, e.blurSamples = this.blurSamples, e.mapSize = this.mapSize.toArray(), e.mapType = this.mapType, e.camera = this.camera.toJSON(false).object, delete e.camera.matrix, e;
      }
    }, fa = new B(), pa = new Cn(), An = new B(), cr = class extends Ut {
      constructor() {
        super(), this.isCamera = true, this.type = "Camera", this.matrixWorldInverse = new je(), this.projectionMatrix = new je(), this.projectionMatrixInverse = new je(), this.coordinateSystem = an, this._reversedDepth = false;
      }
      get reversedDepth() {
        return this._reversedDepth;
      }
      copy(e, t) {
        return super.copy(e, t), this.matrixWorldInverse.copy(e.matrixWorldInverse), this.projectionMatrix.copy(e.projectionMatrix), this.projectionMatrixInverse.copy(e.projectionMatrixInverse), this.coordinateSystem = e.coordinateSystem, this;
      }
      getWorldDirection(e) {
        return super.getWorldDirection(e).negate();
      }
      updateMatrixWorld(e) {
        super.updateMatrixWorld(e), this.matrixWorld.decompose(fa, pa, An), An.x === 1 && An.y === 1 && An.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(fa, pa, An.set(1, 1, 1)).invert();
      }
      updateWorldMatrix(e, t, n = false) {
        let s = super.updateWorldMatrix(e, t, n);
        return this.matrixWorld.decompose(fa, pa, An), An.x === 1 && An.y === 1 && An.z === 1 ? this.matrixWorldInverse.copy(this.matrixWorld).invert() : this.matrixWorldInverse.compose(fa, pa, An.set(1, 1, 1)).invert(), s;
      }
      clone() {
        return new this.constructor().copy(this);
      }
    }, ri = new B(), kh = new Le(), Vh = new Le(), zt = class extends cr {
      constructor(e = 50, t = 1, n = 0.1, s = 2e3) {
        super(), this.isPerspectiveCamera = true, this.type = "PerspectiveCamera", this.fov = e, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = t, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
      }
      copy(e, t) {
        return super.copy(e, t), this.fov = e.fov, this.zoom = e.zoom, this.near = e.near, this.far = e.far, this.focus = e.focus, this.aspect = e.aspect, this.view = e.view === null ? null : Object.assign({}, e.view), this.filmGauge = e.filmGauge, this.filmOffset = e.filmOffset, this;
      }
      setFocalLength(e) {
        let t = 0.5 * this.getFilmHeight() / e;
        this.fov = rs * 2 * Math.atan(t), this.updateProjectionMatrix();
      }
      getFocalLength() {
        let e = Math.tan(Hs * 0.5 * this.fov);
        return 0.5 * this.getFilmHeight() / e;
      }
      getEffectiveFOV() {
        return rs * 2 * Math.atan(Math.tan(Hs * 0.5 * this.fov) / this.zoom);
      }
      getFilmWidth() {
        return this.filmGauge * Math.min(this.aspect, 1);
      }
      getFilmHeight() {
        return this.filmGauge / Math.max(this.aspect, 1);
      }
      getViewBounds(e, t, n) {
        ri.set(-1, -1, 0.5).applyMatrix4(this.projectionMatrixInverse), t.set(ri.x, ri.y).multiplyScalar(-e / ri.z), ri.set(1, 1, 0.5).applyMatrix4(this.projectionMatrixInverse), n.set(ri.x, ri.y).multiplyScalar(-e / ri.z);
      }
      getViewSize(e, t) {
        return this.getViewBounds(e, kh, Vh), t.subVectors(Vh, kh);
      }
      setViewOffset(e, t, n, s, r, a) {
        this.aspect = e / t, this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
      }
      clearViewOffset() {
        this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
      }
      updateProjectionMatrix() {
        let e = this.near, t = e * Math.tan(Hs * 0.5 * this.fov) / this.zoom, n = 2 * t, s = this.aspect * n, r = -0.5 * s, a = this.view;
        if (this.view !== null && this.view.enabled) {
          let l = a.fullWidth, c = a.fullHeight;
          r += a.offsetX * s / l, t -= a.offsetY * n / c, s *= a.width / l, n *= a.height / c;
        }
        let o = this.filmOffset;
        o !== 0 && (r += e * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, t, t - n, e, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.fov = this.fov, t.object.zoom = this.zoom, t.object.near = this.near, t.object.far = this.far, t.object.focus = this.focus, t.object.aspect = this.aspect, this.view !== null && (t.object.view = Object.assign({}, this.view)), t.object.filmGauge = this.filmGauge, t.object.filmOffset = this.filmOffset, t;
      }
    };
    var hr = class extends cr {
      constructor(e = -1, t = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
        super(), this.isOrthographicCamera = true, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = e, this.right = t, this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
      }
      copy(e, t) {
        return super.copy(e, t), this.left = e.left, this.right = e.right, this.top = e.top, this.bottom = e.bottom, this.near = e.near, this.far = e.far, this.zoom = e.zoom, this.view = e.view === null ? null : Object.assign({}, e.view), this;
      }
      setViewOffset(e, t, n, s, r, a) {
        this.view === null && (this.view = { enabled: true, fullWidth: 1, fullHeight: 1, offsetX: 0, offsetY: 0, width: 1, height: 1 }), this.view.enabled = true, this.view.fullWidth = e, this.view.fullHeight = t, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
      }
      clearViewOffset() {
        this.view !== null && (this.view.enabled = false), this.updateProjectionMatrix();
      }
      updateProjectionMatrix() {
        let e = (this.right - this.left) / (2 * this.zoom), t = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2, r = n - e, a = n + e, o = s + t, l = s - t;
        if (this.view !== null && this.view.enabled) {
          let c = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
          r += c * this.view.offsetX, a = r + c * this.view.width, o -= h * this.view.offsetY, l = o - h * this.view.height;
        }
        this.projectionMatrix.makeOrthographic(r, a, o, l, this.near, this.far, this.coordinateSystem, this.reversedDepth), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.zoom = this.zoom, t.object.left = this.left, t.object.right = this.right, t.object.top = this.top, t.object.bottom = this.bottom, t.object.near = this.near, t.object.far = this.far, this.view !== null && (t.object.view = Object.assign({}, this.view)), t;
      }
    }, wl = class extends Wa {
      constructor() {
        super(new hr(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = true;
      }
    }, ps = class extends or {
      constructor(e, t) {
        super(e, t), this.isDirectionalLight = true, this.type = "DirectionalLight", this.position.copy(Ut.DEFAULT_UP), this.updateMatrix(), this.target = new Ut(), this.shadow = new wl();
      }
      dispose() {
        super.dispose(), this.shadow.dispose();
      }
      copy(e, t) {
        return super.copy(e, t), this.target = e.target.clone(), this.shadow = e.shadow.clone(), this;
      }
      toJSON(e) {
        let t = super.toJSON(e);
        return t.object.shadow = this.shadow.toJSON(), t.object.target = this.target.uuid, t;
      }
    };
    var Ki = -90, qi = 1, ms = class extends Ut {
      constructor(e, t, n) {
        super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
        let s = new zt(Ki, qi, e, t);
        s.layers = this.layers, this.add(s);
        let r = new zt(Ki, qi, e, t);
        r.layers = this.layers, this.add(r);
        let a = new zt(Ki, qi, e, t);
        a.layers = this.layers, this.add(a);
        let o = new zt(Ki, qi, e, t);
        o.layers = this.layers, this.add(o);
        let l = new zt(Ki, qi, e, t);
        l.layers = this.layers, this.add(l);
        let c = new zt(Ki, qi, e, t);
        c.layers = this.layers, this.add(c);
      }
      updateCoordinateSystem() {
        let e = this.coordinateSystem, t = this.children.concat(), [n, s, r, a, o, l] = t;
        for (let c of t) this.remove(c);
        if (e === an) n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), l.up.set(0, 1, 0), l.lookAt(0, 0, -1);
        else if (e === ns) n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), l.up.set(0, -1, 0), l.lookAt(0, 0, -1);
        else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + e);
        for (let c of t) this.add(c), c.updateMatrixWorld();
      }
      update(e, t) {
        this.parent === null && this.updateMatrixWorld();
        let { renderTarget: n, activeMipmapLevel: s } = this;
        this.coordinateSystem !== e.coordinateSystem && (this.coordinateSystem = e.coordinateSystem, this.updateCoordinateSystem());
        let [r, a, o, l, c, h] = this.children, f = e.getRenderTarget(), u = e.getActiveCubeFace(), g = e.getActiveMipmapLevel(), _ = e.xr.enabled;
        e.xr.enabled = false;
        let M = n.texture.mipmapsAutoUpdate;
        n.texture.mipmapsAutoUpdate = false;
        let m = false;
        e.isWebGLRenderer === true ? m = e.state.buffers.depth.getReversed() : m = e.reversedDepthBuffer, e.setRenderTarget(n, 0, s), m && e.autoClear === false && e.clearDepth(), e.render(t, r), e.setRenderTarget(n, 1, s), m && e.autoClear === false && e.clearDepth(), e.render(t, a), e.setRenderTarget(n, 2, s), m && e.autoClear === false && e.clearDepth(), e.render(t, o), e.setRenderTarget(n, 3, s), m && e.autoClear === false && e.clearDepth(), e.render(t, l), e.setRenderTarget(n, 4, s), m && e.autoClear === false && e.clearDepth(), e.render(t, c), n.texture.mipmapsAutoUpdate = M, e.setRenderTarget(n, 5, s), m && e.autoClear === false && e.clearDepth(), e.render(t, h), e.setRenderTarget(f, u, g), e.xr.enabled = _, n.texture.needsPMREMUpdate = true;
      }
    }, Ya = class extends zt {
      constructor(e = []) {
        super(), this.isArrayCamera = true, this.isMultiViewCamera = false, this.cameras = e, this.perCameraFrustumCulled = false;
      }
    };
    var oc = "\\[\\]\\.:\\/", wf = new RegExp("[" + oc + "]", "g"), lc = "[^" + oc + "]", Cf = "[^" + oc.replace("\\.", "") + "]", Pf = /((?:WC+[\/:])*)/.source.replace("WC", lc), Uf = /(WCOD+)?/.source.replace("WCOD", Cf), Lf = /(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC", lc), Ff = /\.(WC+)(?:\[(.+)\])?/.source.replace("WC", lc), Df = new RegExp("^" + Pf + Uf + Lf + Ff + "$"), Nf = ["material", "materials", "bones", "map"], ma = ["__proto__", "constructor", "prototype"], Cl = class {
      constructor(e, t, n) {
        let s = n || ot.parseTrackName(t);
        this._targetGroup = e, this._bindings = e.subscribe_(t, s);
      }
      getValue(e, t) {
        this.bind();
        let n = this._targetGroup.nCachedObjects_, s = this._bindings[n];
        s !== void 0 && s.getValue(e, t);
      }
      setValue(e, t) {
        let n = this._bindings;
        for (let s = this._targetGroup.nCachedObjects_, r = n.length; s !== r; ++s) n[s].setValue(e, t);
      }
      bind() {
        let e = this._bindings;
        for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].bind();
      }
      unbind() {
        let e = this._bindings;
        for (let t = this._targetGroup.nCachedObjects_, n = e.length; t !== n; ++t) e[t].unbind();
      }
    }, ot = class i {
      constructor(e, t, n) {
        this.path = t, this.parsedPath = n || i.parseTrackName(t), this.node = i.findNode(e, this.parsedPath.nodeName), this.rootNode = e, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
      }
      static create(e, t, n) {
        return e && e.isAnimationObjectGroup ? new i.Composite(e, t, n) : new i(e, t, n);
      }
      static sanitizeNodeName(e) {
        return e.replace(/\s/g, "_").replace(wf, "");
      }
      static parseTrackName(e) {
        let t = Df.exec(e);
        if (t === null) throw new Error("THREE.PropertyBinding: Cannot parse trackName: " + e);
        let n = { nodeName: t[2], objectName: t[3], objectIndex: t[4], propertyName: t[5], propertyIndex: t[6] }, s = n.nodeName && n.nodeName.lastIndexOf(".");
        if (s !== void 0 && s !== -1) {
          let r = n.nodeName.substring(s + 1);
          Nf.indexOf(r) !== -1 && (n.nodeName = n.nodeName.substring(0, s), n.objectName = r);
        }
        if (n.propertyName === null || n.propertyName.length === 0) throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: " + e);
        return n;
      }
      static findNode(e, t) {
        if (t === void 0 || t === "" || t === "." || t === -1 || t === e.name || t === e.uuid) return e;
        if (e.skeleton) {
          let n = e.skeleton.getBoneByName(t);
          if (n !== void 0) return n;
        }
        if (e.children) {
          let n = function(r) {
            for (let a = 0; a < r.length; a++) {
              let o = r[a];
              if (o.name === t || o.uuid === t) return o;
              let l = n(o.children);
              if (l) return l;
            }
            return null;
          }, s = n(e.children);
          if (s) return s;
        }
        return null;
      }
      _getValue_unavailable() {
      }
      _setValue_unavailable() {
      }
      _getValue_direct(e, t) {
        e[t] = this.targetObject[this.propertyName];
      }
      _getValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) e[t++] = n[s];
      }
      _getValue_arrayElement(e, t) {
        e[t] = this.resolvedProperty[this.propertyIndex];
      }
      _getValue_toArray(e, t) {
        this.resolvedProperty.toArray(e, t);
      }
      _setValue_direct(e, t) {
        this.targetObject[this.propertyName] = e[t];
      }
      _setValue_direct_setNeedsUpdate(e, t) {
        this.targetObject[this.propertyName] = e[t], this.targetObject.needsUpdate = true;
      }
      _setValue_direct_setMatrixWorldNeedsUpdate(e, t) {
        this.targetObject[this.propertyName] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
      }
      _setValue_array(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
      }
      _setValue_array_setNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
        this.targetObject.needsUpdate = true;
      }
      _setValue_array_setMatrixWorldNeedsUpdate(e, t) {
        let n = this.resolvedProperty;
        for (let s = 0, r = n.length; s !== r; ++s) n[s] = e[t++];
        this.targetObject.matrixWorldNeedsUpdate = true;
      }
      _setValue_arrayElement(e, t) {
        this.resolvedProperty[this.propertyIndex] = e[t];
      }
      _setValue_arrayElement_setNeedsUpdate(e, t) {
        this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.needsUpdate = true;
      }
      _setValue_arrayElement_setMatrixWorldNeedsUpdate(e, t) {
        this.resolvedProperty[this.propertyIndex] = e[t], this.targetObject.matrixWorldNeedsUpdate = true;
      }
      _setValue_fromArray(e, t) {
        this.resolvedProperty.fromArray(e, t);
      }
      _setValue_fromArray_setNeedsUpdate(e, t) {
        this.resolvedProperty.fromArray(e, t), this.targetObject.needsUpdate = true;
      }
      _setValue_fromArray_setMatrixWorldNeedsUpdate(e, t) {
        this.resolvedProperty.fromArray(e, t), this.targetObject.matrixWorldNeedsUpdate = true;
      }
      _getValue_unbound(e, t) {
        this.bind(), this.getValue(e, t);
      }
      _setValue_unbound(e, t) {
        this.bind(), this.setValue(e, t);
      }
      bind() {
        let e = this.node, t = this.parsedPath, n = t.objectName, s = t.propertyName, r = t.propertyIndex;
        if (e || (e = i.findNode(this.rootNode, t.nodeName), this.node = e), this.getValue = this._getValue_unavailable, this.setValue = this._setValue_unavailable, !e) {
          Pe("PropertyBinding: No target node found for track: " + this.path + ".");
          return;
        }
        if (ma.includes(n) || ma.includes(t.objectIndex) || ma.includes(s) || ma.includes(r)) {
          Ie("PropertyBinding: Can not bind to unsafe property for track: " + this.path + ".");
          return;
        }
        if (n) {
          let c = t.objectIndex;
          switch (n) {
            case "materials":
              if (!e.material) {
                Ie("PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!e.material.materials) {
                Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.", this);
                return;
              }
              e = e.material.materials;
              break;
            case "bones":
              if (!e.skeleton) {
                Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.", this);
                return;
              }
              e = e.skeleton.bones;
              for (let h = 0; h < e.length; h++) if (e[h].name === c) {
                c = h;
                break;
              }
              break;
            case "map":
              if ("map" in e) {
                e = e.map;
                break;
              }
              if (!e.material) {
                Ie("PropertyBinding: Can not bind to material as node does not have a material.", this);
                return;
              }
              if (!e.material.map) {
                Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.", this);
                return;
              }
              e = e.material.map;
              break;
            default:
              if (e[n] === void 0) {
                Ie("PropertyBinding: Can not bind to objectName of node undefined.", this);
                return;
              }
              e = e[n];
          }
          if (c !== void 0) {
            if (e[c] === void 0) {
              Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.", this, e);
              return;
            }
            e = e[c];
          }
        }
        let a = e[s];
        if (a === void 0) {
          let c = t.nodeName;
          Ie("PropertyBinding: Trying to update property for track: " + c + "." + s + " but it wasn't found.", e);
          return;
        }
        let o = this.Versioning.None;
        this.targetObject = e, e.isMaterial === true ? o = this.Versioning.NeedsUpdate : e.isObject3D === true && (o = this.Versioning.MatrixWorldNeedsUpdate);
        let l = this.BindingType.Direct;
        if (r !== void 0) {
          if (s === "morphTargetInfluences") {
            if (!e.geometry) {
              Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.", this);
              return;
            }
            if (!e.geometry.morphAttributes) {
              Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.", this);
              return;
            }
            e.morphTargetDictionary[r] !== void 0 && (r = e.morphTargetDictionary[r]);
          }
          if (a[r] === void 0) {
            Ie("PropertyBinding: Trying to update property index for track: " + this.path + " but it wasn't found.", e);
            return;
          }
          l = this.BindingType.ArrayElement, this.resolvedProperty = a, this.propertyIndex = r;
        } else a.fromArray !== void 0 && a.toArray !== void 0 ? (l = this.BindingType.HasFromToArray, this.resolvedProperty = a) : Array.isArray(a) ? (l = this.BindingType.EntireArray, this.resolvedProperty = a) : this.propertyName = s;
        this.getValue = this.GetterByBindingType[l], this.setValue = this.SetterByBindingTypeAndVersioning[l][o];
      }
      unbind() {
        this.node = null, this.getValue = this._getValue_unbound, this.setValue = this._setValue_unbound;
      }
    };
    ot.Composite = Cl;
    ot.prototype.BindingType = { Direct: 0, EntireArray: 1, ArrayElement: 2, HasFromToArray: 3 };
    ot.prototype.Versioning = { None: 0, NeedsUpdate: 1, MatrixWorldNeedsUpdate: 2 };
    ot.prototype.GetterByBindingType = [ot.prototype._getValue_direct, ot.prototype._getValue_array, ot.prototype._getValue_arrayElement, ot.prototype._getValue_toArray];
    ot.prototype.SetterByBindingTypeAndVersioning = [[ot.prototype._setValue_direct, ot.prototype._setValue_direct_setNeedsUpdate, ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate], [ot.prototype._setValue_array, ot.prototype._setValue_array_setNeedsUpdate, ot.prototype._setValue_array_setMatrixWorldNeedsUpdate], [ot.prototype._setValue_arrayElement, ot.prototype._setValue_arrayElement_setNeedsUpdate, ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate], [ot.prototype._setValue_fromArray, ot.prototype._setValue_fromArray_setNeedsUpdate, ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];
    var j_ = new Float32Array(1);
    var Pl = class {
      static {
        this.prototype.isMatrix2 = true;
      }
      constructor(e, t, n, s) {
        this.elements = [1, 0, 0, 1], e !== void 0 && this.set(e, t, n, s);
      }
      identity() {
        return this.set(1, 0, 0, 1), this;
      }
      fromArray(e, t = 0) {
        for (let n = 0; n < 4; n++) this.elements[n] = e[n + t];
        return this;
      }
      set(e, t, n, s) {
        let r = this.elements;
        return r[0] = e, r[2] = t, r[1] = n, r[3] = s, this;
      }
    };
    function cc(i, e, t, n) {
      let s = Of(n);
      switch (t) {
        case Jl:
          return i * e;
        case qa:
          return i * e / s.components * s.byteLength;
        case eo:
          return i * e / s.components * s.byteLength;
        case pi:
          return i * e * 2 / s.components * s.byteLength;
        case to:
          return i * e * 2 / s.components * s.byteLength;
        case jl:
          return i * e * 3 / s.components * s.byteLength;
        case Mn:
          return i * e * 4 / s.components * s.byteLength;
        case no:
          return i * e * 4 / s.components * s.byteLength;
        case pr:
        case mr:
          return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
        case gr:
        case _r:
          return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case so:
        case ao:
          return Math.max(i, 16) * Math.max(e, 8) / 4;
        case io:
        case ro:
          return Math.max(i, 8) * Math.max(e, 8) / 2;
        case oo:
        case lo:
        case ho:
        case uo:
          return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 8;
        case co:
        case xr:
        case fo:
          return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case po:
          return Math.floor((i + 3) / 4) * Math.floor((e + 3) / 4) * 16;
        case mo:
          return Math.floor((i + 4) / 5) * Math.floor((e + 3) / 4) * 16;
        case go:
          return Math.floor((i + 4) / 5) * Math.floor((e + 4) / 5) * 16;
        case _o:
          return Math.floor((i + 5) / 6) * Math.floor((e + 4) / 5) * 16;
        case xo:
          return Math.floor((i + 5) / 6) * Math.floor((e + 5) / 6) * 16;
        case So:
          return Math.floor((i + 7) / 8) * Math.floor((e + 4) / 5) * 16;
        case vo:
          return Math.floor((i + 7) / 8) * Math.floor((e + 5) / 6) * 16;
        case Mo:
          return Math.floor((i + 7) / 8) * Math.floor((e + 7) / 8) * 16;
        case yo:
          return Math.floor((i + 9) / 10) * Math.floor((e + 4) / 5) * 16;
        case To:
          return Math.floor((i + 9) / 10) * Math.floor((e + 5) / 6) * 16;
        case bo:
          return Math.floor((i + 9) / 10) * Math.floor((e + 7) / 8) * 16;
        case Eo:
          return Math.floor((i + 9) / 10) * Math.floor((e + 9) / 10) * 16;
        case Ao:
          return Math.floor((i + 11) / 12) * Math.floor((e + 9) / 10) * 16;
        case Ro:
          return Math.floor((i + 11) / 12) * Math.floor((e + 11) / 12) * 16;
        case Io:
        case wo:
        case Co:
          return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
        case Po:
        case Uo:
          return Math.ceil(i / 4) * Math.ceil(e / 4) * 8;
        case Sr:
        case Lo:
          return Math.ceil(i / 4) * Math.ceil(e / 4) * 16;
      }
      throw new Error(`Unable to determine texture byte length for ${t} format.`);
    }
    function Of(i) {
      switch (i) {
        case Qt:
        case Ql:
          return { byteLength: 1, components: 1 };
        case xs:
        case Wl:
        case vn:
          return { byteLength: 2, components: 1 };
        case ja:
        case Ka:
          return { byteLength: 2, components: 4 };
        case Sn:
        case Ja:
        case qt:
          return { byteLength: 4, components: 1 };
        case Yl:
        case Zl:
          return { byteLength: 4, components: 3 };
      }
      throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`);
    }
    typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: { revision: "188" } }));
    typeof window < "u" && (window.__THREE__ ? Pe("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "188");
    /**
    * @license
    * Copyright 2010-2026 Three.js Authors
    * SPDX-License-Identifier: MIT
    */
    function Ju() {
      let i = null, e = false, t = null, n = null;
      function s(r, a) {
        n = i.requestAnimationFrame(s), t(r, a);
      }
      return { start: function() {
        e !== true && t !== null && i !== null && (n = i.requestAnimationFrame(s), e = true);
      }, stop: function() {
        i !== null && i.cancelAnimationFrame(n), e = false;
      }, setAnimationLoop: function(r) {
        t = r;
      }, setContext: function(r) {
        i = r;
      } };
    }
    function Bf(i) {
      let e = /* @__PURE__ */ new WeakMap();
      function t(l, c) {
        let h = l.array, f = l.usage, u = h.byteLength, g = i.createBuffer();
        i.bindBuffer(c, g), i.bufferData(c, h, f), l.onUploadCallback();
        let _;
        if (h instanceof Float32Array) _ = i.FLOAT;
        else if (typeof Float16Array < "u" && h instanceof Float16Array) _ = i.HALF_FLOAT;
        else if (h instanceof Uint16Array) _ = i.UNSIGNED_SHORT;
        else if (h instanceof Int16Array) _ = i.SHORT;
        else if (h instanceof Uint32Array) _ = i.UNSIGNED_INT;
        else if (h instanceof Int32Array) _ = i.INT;
        else if (h instanceof Int8Array) _ = i.BYTE;
        else if (h instanceof Uint8Array) _ = i.UNSIGNED_BYTE;
        else if (h instanceof Uint8ClampedArray) _ = i.UNSIGNED_BYTE;
        else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + h);
        return { buffer: g, type: _, bytesPerElement: h.BYTES_PER_ELEMENT, version: l.version, size: u };
      }
      function n(l, c, h) {
        let f = c.array, u = c.updateRanges;
        if (i.bindBuffer(h, l), u.length === 0) i.bufferSubData(h, 0, f);
        else {
          u.sort(s);
          let g = 0;
          for (let _ = 1; _ < u.length; _++) {
            let M = u[g], m = u[_];
            m.start <= M.start + M.count + 1 ? M.count = Math.max(M.count, m.start + m.count - M.start) : (++g, u[g] = m);
          }
          u.length = g + 1;
          for (let _ = 0, M = u.length; _ < M; _++) {
            let m = u[_];
            i.bufferSubData(h, m.start * f.BYTES_PER_ELEMENT, f, m.start, m.count);
          }
          c.clearUpdateRanges();
        }
        c.onUploadCallback();
      }
      function s(l, c) {
        return l.start - c.start;
      }
      function r(l) {
        return l.isInterleavedBufferAttribute && (l = l.data), e.get(l);
      }
      function a(l) {
        l.isInterleavedBufferAttribute && (l = l.data);
        let c = e.get(l);
        c && (i.deleteBuffer(c.buffer), e.delete(l));
      }
      function o(l, c) {
        if (l.isInterleavedBufferAttribute && (l = l.data), l.isGLBufferAttribute) {
          let f = e.get(l);
          (!f || f.version < l.version) && e.set(l, { buffer: l.buffer, type: l.type, bytesPerElement: l.elementSize, version: l.version });
          return;
        }
        let h = e.get(l);
        if (h === void 0) e.set(l, t(l, c));
        else if (h.version < l.version) {
          if (h.size !== l.array.byteLength) throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
          n(h.buffer, l, c), h.version = l.version;
        }
      }
      return { get: r, remove: a, update: o };
    }
    var kf = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, Vf = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, Gf = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, zf = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Xf = `#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`, $f = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, Qf = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`, Wf = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, Yf = `#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`, Zf = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`, Jf = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, jf = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Kf = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, qf = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, ep = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, tp = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`, np = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, ip = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, sp = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, rp = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`, ap = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`, op = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`, lp = `#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`, cp = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, hp = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`, up = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, dp = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, fp = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, pp = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, mp = "gl_FragColor = linearToOutputTexel( gl_FragColor );", gp = `vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`, _p = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`, xp = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`, Sp = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, vp = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, Mp = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, yp = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, Tp = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, bp = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Ep = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Ap = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Rp = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, Ip = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, wp = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, Cp = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`, Pp = `#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`, Up = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, Lp = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, Fp = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, Dp = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, Np = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, Op = `uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`, Hp = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, Bp = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, kp = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, Vp = `#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`, Gp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, zp = `#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, Xp = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, $p = `#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`, Qp = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, Wp = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, Yp = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Zp = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Jp = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, jp = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Kp = `#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`, qp = `#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, em = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, tm = `#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`, nm = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`, im = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, sm = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, rm = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, am = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, om = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`, lm = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, cm = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, hm = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, um = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, dm = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, fm = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, pm = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`, mm = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, gm = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, _m = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, xm = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Sm = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, vm = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, Mm = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`, ym = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, Tm = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, bm = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Em = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Am = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Rm = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Im = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, wm = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, Cm = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, Pm = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, Um = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, Lm = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, Fm = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, Dm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Nm = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, Om = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, Hm = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`, Bm = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, km = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Vm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Gm = `uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, zm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, Xm = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, $m = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, Qm = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`, Wm = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, Ym = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`, Zm = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Jm = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, jm = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Km = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, qm = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, eg = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, tg = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, ng = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ig = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, sg = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, rg = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, ag = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, og = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, lg = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, cg = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, hg = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, ug = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, dg = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, fg = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, pg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, mg = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, gg = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, _g = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, xg = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Ve = { alphahash_fragment: kf, alphahash_pars_fragment: Vf, alphamap_fragment: Gf, alphamap_pars_fragment: zf, alphatest_fragment: Xf, alphatest_pars_fragment: $f, aomap_fragment: Qf, aomap_pars_fragment: Wf, batching_pars_vertex: Yf, batching_vertex: Zf, begin_vertex: Jf, beginnormal_vertex: jf, bsdfs: Kf, iridescence_fragment: qf, bumpmap_pars_fragment: ep, clipping_planes_fragment: tp, clipping_planes_pars_fragment: np, clipping_planes_pars_vertex: ip, clipping_planes_vertex: sp, color_fragment: rp, color_pars_fragment: ap, color_pars_vertex: op, color_vertex: lp, common: cp, defaultnormal_vertex: hp, displacementmap_pars_vertex: up, displacementmap_vertex: dp, emissivemap_fragment: fp, emissivemap_pars_fragment: pp, colorspace_fragment: mp, colorspace_pars_fragment: gp, envmap_fragment: _p, envmap_common_pars_fragment: xp, envmap_pars_fragment: Sp, envmap_pars_vertex: vp, envmap_physical_pars_fragment: Pp, envmap_vertex: Mp, fog_vertex: yp, fog_pars_vertex: Tp, fog_fragment: bp, fog_pars_fragment: Ep, gradientmap_pars_fragment: Ap, lightmap_pars_fragment: Rp, lights_lambert_fragment: Ip, lights_lambert_pars_fragment: wp, lights_pars_begin: Cp, lights_toon_fragment: Up, lights_toon_pars_fragment: Lp, lights_phong_fragment: Fp, lights_phong_pars_fragment: Dp, lights_physical_fragment: Np, lights_physical_pars_fragment: Op, lights_fragment_begin: Hp, lights_fragment_maps: Bp, lights_fragment_end: kp, lightprobes_pars_fragment: Vp, logdepthbuf_fragment: Gp, logdepthbuf_pars_fragment: zp, logdepthbuf_pars_vertex: Xp, logdepthbuf_vertex: $p, map_fragment: Qp, map_pars_fragment: Wp, map_particle_fragment: Yp, map_particle_pars_fragment: Zp, metalnessmap_fragment: Jp, metalnessmap_pars_fragment: jp, morphinstance_vertex: Kp, morphcolor_vertex: qp, morphnormal_vertex: em, morphtarget_pars_vertex: tm, morphtarget_vertex: nm, normal_fragment_begin: im, normal_fragment_maps: sm, normal_pars_fragment: rm, normal_pars_vertex: am, normal_vertex: om, normalmap_pars_fragment: lm, clearcoat_normal_fragment_begin: cm, clearcoat_normal_fragment_maps: hm, clearcoat_pars_fragment: um, iridescence_pars_fragment: dm, opaque_fragment: fm, packing: pm, premultiplied_alpha_fragment: mm, project_vertex: gm, dithering_fragment: _m, dithering_pars_fragment: xm, roughnessmap_fragment: Sm, roughnessmap_pars_fragment: vm, shadowmap_pars_fragment: Mm, shadowmap_pars_vertex: ym, shadowmap_vertex: Tm, shadowmask_pars_fragment: bm, skinbase_vertex: Em, skinning_pars_vertex: Am, skinning_vertex: Rm, skinnormal_vertex: Im, specularmap_fragment: wm, specularmap_pars_fragment: Cm, tonemapping_fragment: Pm, tonemapping_pars_fragment: Um, transmission_fragment: Lm, transmission_pars_fragment: Fm, uv_pars_fragment: Dm, uv_pars_vertex: Nm, uv_vertex: Om, worldpos_vertex: Hm, background_vert: Bm, background_frag: km, backgroundCube_vert: Vm, backgroundCube_frag: Gm, cube_vert: zm, cube_frag: Xm, depth_vert: $m, depth_frag: Qm, distance_vert: Wm, distance_frag: Ym, equirect_vert: Zm, equirect_frag: Jm, linedashed_vert: jm, linedashed_frag: Km, meshbasic_vert: qm, meshbasic_frag: eg, meshlambert_vert: tg, meshlambert_frag: ng, meshmatcap_vert: ig, meshmatcap_frag: sg, meshnormal_vert: rg, meshnormal_frag: ag, meshphong_vert: og, meshphong_frag: lg, meshphysical_vert: cg, meshphysical_frag: hg, meshtoon_vert: ug, meshtoon_frag: dg, points_vert: fg, points_frag: pg, shadow_vert: mg, shadow_frag: gg, sprite_vert: _g, sprite_frag: xg }, Tr = class extends jt {
      constructor(e = 1, t = {}) {
        super(e, e, t), this.isWebGLCubeRenderTarget = true;
        let n = { width: e, height: e, depth: 1 }, s = [n, n, n, n, n, n];
        this.texture = new er(s), this._setTextureOptions(t), this.texture.isRenderTargetTexture = true;
      }
      fromEquirectangularTexture(e, t) {
        this.texture.type = t.type, this.texture.colorSpace = t.colorSpace, this.texture.generateMipmaps = t.generateMipmaps, this.texture.minFilter = t.minFilter, this.texture.magFilter = t.magFilter;
        let n = { uniforms: { tEquirect: { value: null } }, vertexShader: `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`, fragmentShader: `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			` }, s = new Fn(5, 5, 5), r = new Bt({ name: "CubemapFromEquirect", uniforms: Li(n.uniforms), vertexShader: n.vertexShader, fragmentShader: n.fragmentShader, side: Ft, blending: Ii });
        r.uniforms.tEquirect.value = t;
        let a = new nt(s, r), o = t.minFilter;
        return t.minFilter === Pi && (t.minFilter = gt), new ms(1, 10, this).update(e, a), t.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
      }
      clear(e, t = true, n = true, s = true) {
        let r = e.getRenderTarget();
        for (let a = 0; a < 6; a++) e.setRenderTarget(this, a), e.clear(t, n, s);
        e.setRenderTarget(r);
      }
    }, Bo = class {
      constructor(e, t) {
        this._renderer = e, this._name = t, this._cubeCamera = new ms(1, 10, null), this._boxMesh = new nt(new Fn(5, 5, 5), null), this._cubemapMaterial = null, this._equirectMaterial = null;
      }
      fromTexture(e, t) {
        let n;
        return e.mapping === Kn || e.mapping === fi ? (this._cubemapMaterial === null && (this._cubemapMaterial = Cu(this._name)), n = this._cubemapMaterial, n.uniforms.flipEnvMap.value = e.isRenderTargetTexture === false ? -1 : 1) : (this._equirectMaterial === null && (this._equirectMaterial = wu(this._name)), n = this._equirectMaterial), n.uniforms.envMap.value = e, this.render(t, 0, n), t;
      }
      render(e, t, n) {
        let s = this._boxMesh, r = this._cubeCamera;
        s.material = n, r.renderTarget = e, r.activeMipmapLevel = t;
        let a = e.width >> t;
        e.viewport.set(0, 0, a, a), r.update(this._renderer, s), e.viewport.set(0, 0, e.width, e.height);
      }
      compileCubemapShader() {
        this._cubemapMaterial === null && (this._cubemapMaterial = Cu(this._name), this._compileMaterial(this._cubemapMaterial));
      }
      compileEquirectangularShader() {
        this._equirectMaterial === null && (this._equirectMaterial = wu(this._name), this._compileMaterial(this._equirectMaterial));
      }
      dispose() {
        this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose(), this._boxMesh.geometry.dispose();
      }
      _compileMaterial(e) {
        this._boxMesh.material = e, this._renderer.compile(this._boxMesh, this._cubeCamera.children[0]);
      }
    };
    function ko(i, e, t) {
      return new Tr(i, { minFilter: Pi, generateMipmaps: e, type: vn, colorSpace: Vs, depthBuffer: t });
    }
    function vs(i, e, t) {
      return new Bt({ name: i, uniforms: e, vertexShader: Ve.cube_vert, fragmentShader: t, side: Ft, blending: Ii, depthTest: false, depthWrite: false });
    }
    function wu(i) {
      return vs(i + "EquirectangularToCubemap", { envMap: { value: null } }, `

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`);
    }
    function Cu(i) {
      return vs(i + "CubemapToCubemap", { envMap: { value: null }, flipEnvMap: { value: -1 } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`);
    }
    var Sg = 256, Pu = 256, vg = 512, dc = class {
      constructor(e) {
        this._cubeMapGenerator = new Bo(e, "BackgroundBlur"), this._sourceTarget = null, this._blurMaterial = null;
      }
      fromTexture(e, t, n = null) {
        let s = t * 9 - 1, r = (s < 0 ? Math.max(s + 1, 0) : Math.pow(2, s)) / 64, a = Math.min(Math.max(vr(6 / r), 16), Sg), o = Math.min(2 * a, Pu), l = 2 / o, c = 2 / a, h = Math.max(Math.sqrt(Math.max(r * r - c * c / 3 - l * l / 6, 0)), 0.25 * c);
        n !== null && n.width !== a && (n.dispose(), n = null), n === null && (n = ko(a, false, false), n.texture.minFilter = gt);
        let f = this._getSourceTarget(e);
        this._blurMaterial === null && (this._blurMaterial = Mg());
        let u = this._blurMaterial.uniforms;
        return u.envMap.value = f.texture, u.falloff.value = -0.5 / (h * h), u.level.value = Math.log2(f.width / o), u.sourceSize.value = o, u.radius.value = a > 16 ? Math.ceil(4 * h / l) : 0, this._cubeMapGenerator.render(n, 0, this._blurMaterial), n;
      }
      dispose() {
        this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._cubeMapGenerator.dispose();
      }
      _getSourceTarget(e) {
        let t = e.image, s = e.mapping === Kn || e.mapping === fi ? t[0].width || t[0].image.width : t.width / 8, r = Math.min(Math.max(vr(s), Pu), vg);
        return this._sourceTarget !== null && this._sourceTarget.width !== r && (this._sourceTarget.dispose(), this._sourceTarget = null), this._sourceTarget === null && (this._sourceTarget = ko(r, true, false)), this._cubeMapGenerator.fromTexture(e, this._sourceTarget), this._sourceTarget;
      }
    };
    function Mg() {
      return vs("BackgroundBlur", { envMap: { value: null }, falloff: { value: 0 }, level: { value: 0 }, sourceSize: { value: 0 }, radius: { value: 0 } }, `

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`);
    }
    var ge = { common: { diffuse: { value: new Oe(16777215) }, opacity: { value: 1 }, map: { value: null }, mapTransform: { value: new De() }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 } }, specularmap: { specularMap: { value: null }, specularMapTransform: { value: new De() } }, envmap: { envMap: { value: null }, envMapRotation: { value: new De() }, reflectivity: { value: 1 }, ior: { value: 1.5 }, refractionRatio: { value: 0.98 }, dfgLUT: { value: null } }, aomap: { aoMap: { value: null }, aoMapIntensity: { value: 1 }, aoMapTransform: { value: new De() } }, lightmap: { lightMap: { value: null }, lightMapIntensity: { value: 1 }, lightMapTransform: { value: new De() } }, bumpmap: { bumpMap: { value: null }, bumpMapTransform: { value: new De() }, bumpScale: { value: 1 } }, normalmap: { normalMap: { value: null }, normalMapTransform: { value: new De() }, normalScale: { value: new Le(1, 1) } }, displacementmap: { displacementMap: { value: null }, displacementMapTransform: { value: new De() }, displacementScale: { value: 1 }, displacementBias: { value: 0 } }, emissivemap: { emissiveMap: { value: null }, emissiveMapTransform: { value: new De() } }, metalnessmap: { metalnessMap: { value: null }, metalnessMapTransform: { value: new De() } }, roughnessmap: { roughnessMap: { value: null }, roughnessMapTransform: { value: new De() } }, gradientmap: { gradientMap: { value: null } }, fog: { fogDensity: { value: 25e-5 }, fogNear: { value: 1 }, fogFar: { value: 2e3 }, fogColor: { value: new Oe(16777215) } }, lights: { ambientLightColor: { value: [] }, sunLights: { value: [], properties: { direction: {}, color: {} } }, sunLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, sunShadowMatrix: { value: [] }, sunShadowCascade: { value: [] }, directionalLights: { value: [], properties: { direction: {}, color: {} } }, directionalLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, directionalShadowMatrix: { value: [] }, spotLights: { value: [], properties: { color: {}, position: {}, direction: {}, distance: {}, coneCos: {}, penumbraCos: {}, decay: {} } }, spotLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {} } }, spotLightMap: { value: [] }, spotLightMatrix: { value: [] }, pointLights: { value: [], properties: { color: {}, position: {}, decay: {}, distance: {} } }, pointLightShadows: { value: [], properties: { shadowIntensity: 1, shadowBias: {}, shadowNormalBias: {}, shadowRadius: {}, shadowMapSize: {}, shadowCameraNear: {}, shadowCameraFar: {} } }, pointShadowMatrix: { value: [] }, hemisphereLights: { value: [], properties: { direction: {}, skyColor: {}, groundColor: {} } }, rectAreaLights: { value: [], properties: { color: {}, position: {}, width: {}, height: {} } }, ltc_1: { value: null }, ltc_2: { value: null }, probesSH: { value: [] }, probesMin: { value: [] }, probesMax: { value: [] }, probesResolution: { value: [] }, probesIntensity: { value: [] } }, points: { diffuse: { value: new Oe(16777215) }, opacity: { value: 1 }, size: { value: 1 }, scale: { value: 1 }, map: { value: null }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 }, uvTransform: { value: new De() } }, sprite: { diffuse: { value: new Oe(16777215) }, opacity: { value: 1 }, center: { value: new Le(0.5, 0.5) }, rotation: { value: 0 }, map: { value: null }, mapTransform: { value: new De() }, alphaMap: { value: null }, alphaMapTransform: { value: new De() }, alphaTest: { value: 0 } } }, Bn = { basic: { uniforms: kt([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.fog]), vertexShader: Ve.meshbasic_vert, fragmentShader: Ve.meshbasic_frag }, lambert: { uniforms: kt([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, ge.lights, { emissive: { value: new Oe(0) }, envMapIntensity: { value: 1 } }]), vertexShader: Ve.meshlambert_vert, fragmentShader: Ve.meshlambert_frag }, phong: { uniforms: kt([ge.common, ge.specularmap, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, ge.lights, { emissive: { value: new Oe(0) }, specular: { value: new Oe(1118481) }, shininess: { value: 30 }, envMapIntensity: { value: 1 } }]), vertexShader: Ve.meshphong_vert, fragmentShader: Ve.meshphong_frag }, standard: { uniforms: kt([ge.common, ge.envmap, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.roughnessmap, ge.metalnessmap, ge.fog, ge.lights, { emissive: { value: new Oe(0) }, roughness: { value: 1 }, metalness: { value: 0 }, envMapIntensity: { value: 1 } }]), vertexShader: Ve.meshphysical_vert, fragmentShader: Ve.meshphysical_frag }, toon: { uniforms: kt([ge.common, ge.aomap, ge.lightmap, ge.emissivemap, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.gradientmap, ge.fog, ge.lights, { emissive: { value: new Oe(0) } }]), vertexShader: Ve.meshtoon_vert, fragmentShader: Ve.meshtoon_frag }, matcap: { uniforms: kt([ge.common, ge.bumpmap, ge.normalmap, ge.displacementmap, ge.fog, { matcap: { value: null } }]), vertexShader: Ve.meshmatcap_vert, fragmentShader: Ve.meshmatcap_frag }, points: { uniforms: kt([ge.points, ge.fog]), vertexShader: Ve.points_vert, fragmentShader: Ve.points_frag }, dashed: { uniforms: kt([ge.common, ge.fog, { scale: { value: 1 }, dashSize: { value: 1 }, totalSize: { value: 2 } }]), vertexShader: Ve.linedashed_vert, fragmentShader: Ve.linedashed_frag }, depth: { uniforms: kt([ge.common, ge.displacementmap]), vertexShader: Ve.depth_vert, fragmentShader: Ve.depth_frag }, normal: { uniforms: kt([ge.common, ge.bumpmap, ge.normalmap, ge.displacementmap, { opacity: { value: 1 } }]), vertexShader: Ve.meshnormal_vert, fragmentShader: Ve.meshnormal_frag }, sprite: { uniforms: kt([ge.sprite, ge.fog]), vertexShader: Ve.sprite_vert, fragmentShader: Ve.sprite_frag }, background: { uniforms: { uvTransform: { value: new De() }, t2D: { value: null }, backgroundIntensity: { value: 1 } }, vertexShader: Ve.background_vert, fragmentShader: Ve.background_frag }, backgroundCube: { uniforms: { envMap: { value: null }, backgroundBlurriness: { value: 0 }, backgroundIntensity: { value: 1 }, backgroundRotation: { value: new De() } }, vertexShader: Ve.backgroundCube_vert, fragmentShader: Ve.backgroundCube_frag }, cube: { uniforms: { tCube: { value: null }, tFlip: { value: -1 }, opacity: { value: 1 } }, vertexShader: Ve.cube_vert, fragmentShader: Ve.cube_frag }, equirect: { uniforms: { tEquirect: { value: null } }, vertexShader: Ve.equirect_vert, fragmentShader: Ve.equirect_frag }, distance: { uniforms: kt([ge.common, ge.displacementmap, { referencePosition: { value: new B() }, nearDistance: { value: 1 }, farDistance: { value: 1e3 } }]), vertexShader: Ve.distance_vert, fragmentShader: Ve.distance_frag }, shadow: { uniforms: kt([ge.lights, ge.fog, { color: { value: new Oe(0) }, opacity: { value: 1 } }]), vertexShader: Ve.shadow_vert, fragmentShader: Ve.shadow_frag } };
    Bn.physical = { uniforms: kt([Bn.standard.uniforms, { clearcoat: { value: 0 }, clearcoatMap: { value: null }, clearcoatMapTransform: { value: new De() }, clearcoatNormalMap: { value: null }, clearcoatNormalMapTransform: { value: new De() }, clearcoatNormalScale: { value: new Le(1, 1) }, clearcoatRoughness: { value: 0 }, clearcoatRoughnessMap: { value: null }, clearcoatRoughnessMapTransform: { value: new De() }, diffuseRoughness: { value: 0 }, diffuseRoughnessMap: { value: null }, diffuseRoughnessMapTransform: { value: new De() }, dispersion: { value: 0 }, retroreflectivity: { value: 0 }, iridescence: { value: 0 }, iridescenceMap: { value: null }, iridescenceMapTransform: { value: new De() }, iridescenceIOR: { value: 1.3 }, iridescenceThicknessMinimum: { value: 100 }, iridescenceThicknessMaximum: { value: 400 }, iridescenceThicknessMap: { value: null }, iridescenceThicknessMapTransform: { value: new De() }, sheen: { value: 0 }, sheenColor: { value: new Oe(0) }, sheenColorMap: { value: null }, sheenColorMapTransform: { value: new De() }, sheenRoughness: { value: 1 }, sheenRoughnessMap: { value: null }, sheenRoughnessMapTransform: { value: new De() }, transmission: { value: 0 }, transmissionMap: { value: null }, transmissionMapTransform: { value: new De() }, transmissionSamplerSize: { value: new Le() }, transmissionSamplerMap: { value: null }, thickness: { value: 0 }, thicknessMap: { value: null }, thicknessMapTransform: { value: new De() }, attenuationDistance: { value: 0 }, attenuationColor: { value: new Oe(0) }, specularColor: { value: new Oe(1, 1, 1) }, specularColorMap: { value: null }, specularColorMapTransform: { value: new De() }, specularIntensity: { value: 1 }, specularIntensityMap: { value: null }, specularIntensityMapTransform: { value: new De() }, anisotropyVector: { value: new Le() }, anisotropyMap: { value: null }, anisotropyMapTransform: { value: new De() } }]), vertexShader: Ve.meshphysical_vert, fragmentShader: Ve.meshphysical_frag };
    var Oo = { r: 0, b: 0, g: 0 }, yg = new je(), ju = new De();
    ju.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
    function Tg(i, e, t, n, s, r) {
      let a = new Oe(0), o = s === true ? 0 : 1, l, c, h = null, f = 0, u = null, g = /* @__PURE__ */ new WeakMap(), _ = null;
      function M(A) {
        let y = A.isScene === true ? A.background : null;
        if (y && y.isTexture) {
          let d = y.mapping;
          (d === Kn || d === fi || d === Ci || d === fr) && A.backgroundBlurriness > 0 && y.isPMREMTexture === false ? y = m(A) : y = e.get(y);
        }
        return y;
      }
      function m(A) {
        let y = A.background, d = g.get(A);
        d === void 0 && (d = { texture: null, version: 0, blurriness: 0, renderTarget: null, onTextureDispose: function() {
          d.texture.removeEventListener("dispose", d.onTextureDispose), d.texture = null, d.renderTarget.dispose(), d.renderTarget = null;
        } }, g.set(A, d));
        let v = A.backgroundBlurriness;
        if (d.texture !== y || d.version !== y.pmremVersion || d.blurriness !== v) {
          let U = y.image;
          if (!(U && (y.isCubeTexture === true ? U.length === 6 && U.includes(void 0) === false : U.height > 0))) return null;
          _ === null && (_ = new dc(i)), d.renderTarget = _.fromTexture(y, v, d.renderTarget), d.texture !== y && (d.texture !== null && d.texture.removeEventListener("dispose", d.onTextureDispose), y.addEventListener("dispose", d.onTextureDispose), d.texture = y), d.version = y.pmremVersion, d.blurriness = v;
        }
        return d.renderTarget.texture;
      }
      function p(A) {
        let y = false, d = M(A);
        d === null ? w(a, o) : d && d.isColor && (w(d, 1), y = true);
        let v = i.xr.getEnvironmentBlendMode();
        v === "additive" ? t.buffers.color.setClear(0, 0, 0, 1, r) : v === "alpha-blend" && t.buffers.color.setClear(0, 0, 0, 0, r), (i.autoClear || y) && (t.buffers.depth.setTest(true), t.buffers.depth.setMask(true), t.buffers.color.setMask(true), i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil));
      }
      function b(A, y) {
        let d = M(y);
        d && d.isCubeTexture ? (c === void 0 && (c = new nt(new Fn(1, 1, 1), new Bt({ name: "BackgroundCubeMaterial", uniforms: Li(Bn.backgroundCube.uniforms), vertexShader: Bn.backgroundCube.vertexShader, fragmentShader: Bn.backgroundCube.fragmentShader, side: Ft, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), c.geometry.deleteAttribute("normal"), c.geometry.deleteAttribute("uv"), c.onBeforeRender = function(v, U, R) {
          this.matrixWorld.copyPosition(R.matrixWorld);
        }, Object.defineProperty(c.material, "envMap", { get: function() {
          return this.uniforms.envMap.value;
        } }), n.update(c)), c.material.uniforms.envMap.value = d, c.material.uniforms.backgroundBlurriness.value = y.backgroundBlurriness, c.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(y.backgroundRotation)).transpose(), d.isRenderTargetTexture === false && c.material.uniforms.backgroundRotation.value.premultiply(ju), c.material.toneMapped = Qe.getTransfer(d.colorSpace) !== Je, (h !== d || f !== d.version || u !== i.toneMapping) && (c.material.needsUpdate = true, h = d, f = d.version, u = i.toneMapping), c.layers.enableAll(), A.unshift(c, c.geometry, c.material, 0, 0, null)) : d && d.isTexture && (l === void 0 && (l = new nt(new Dn(2, 2), new Bt({ name: "BackgroundMaterial", uniforms: Li(Bn.background.uniforms), vertexShader: Bn.background.vertexShader, fragmentShader: Bn.background.fragmentShader, side: di, depthTest: false, depthWrite: false, fog: false, allowOverride: false })), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", { get: function() {
          return this.uniforms.t2D.value;
        } }), n.update(l)), l.material.uniforms.t2D.value = d, l.material.uniforms.backgroundIntensity.value = y.backgroundIntensity, l.material.toneMapped = Qe.getTransfer(d.colorSpace) !== Je, d.matrixAutoUpdate === true && d.updateMatrix(), l.material.uniforms.uvTransform.value.copy(d.matrix), (h !== d || f !== d.version || u !== i.toneMapping) && (l.material.needsUpdate = true, h = d, f = d.version, u = i.toneMapping), l.layers.enableAll(), A.unshift(l, l.geometry, l.material, 0, 0, null));
      }
      function w(A, y) {
        A.getRGB(Oo, ac(i)), t.buffers.color.setClear(Oo.r, Oo.g, Oo.b, y, r);
      }
      function E() {
        c !== void 0 && (c.geometry.dispose(), c.material.dispose(), c = void 0), l !== void 0 && (l.geometry.dispose(), l.material.dispose(), l = void 0), g = /* @__PURE__ */ new WeakMap(), _ !== null && (_.dispose(), _ = null);
      }
      return { getClearColor: function() {
        return a;
      }, setClearColor: function(A, y = 1) {
        a.set(A), o = y, w(a, o);
      }, getClearAlpha: function() {
        return o;
      }, setClearAlpha: function(A) {
        o = A, w(a, o);
      }, render: p, addToRenderList: b, dispose: E };
    }
    function bg(i, e) {
      let t = i.getParameter(i.MAX_VERTEX_ATTRIBS), n = {}, s = u(null), r = s, a = false;
      function o(F, O, P, H, z) {
        let Z = false, V = f(F, H, P, O);
        r !== V && (r = V, c(r.object)), Z = g(F, H, P, z), Z && _(F, H, P, z), z !== null && e.update(z, i.ELEMENT_ARRAY_BUFFER), (Z || a) && (a = false, E(F, O, P, H), z !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(z).buffer));
      }
      function l() {
        return i.createVertexArray();
      }
      function c(F) {
        return i.bindVertexArray(F);
      }
      function h(F) {
        return i.deleteVertexArray(F);
      }
      function f(F, O, P, H) {
        let z = H.wireframe === true, Z = n[O.id];
        Z === void 0 && (Z = {}, n[O.id] = Z);
        let V = F.isInstancedMesh === true ? F.id : 0, j = Z[V];
        j === void 0 && (j = {}, Z[V] = j);
        let $ = j[P.id];
        $ === void 0 && ($ = {}, j[P.id] = $);
        let q = $[z];
        return q === void 0 && (q = u(l()), $[z] = q), q;
      }
      function u(F) {
        let O = [], P = [], H = [];
        for (let z = 0; z < t; z++) O[z] = 0, P[z] = 0, H[z] = 0;
        return { geometry: null, program: null, wireframe: false, newAttributes: O, enabledAttributes: P, attributeDivisors: H, object: F, attributes: {}, index: null };
      }
      function g(F, O, P, H) {
        let z = r.attributes, Z = O.attributes, V = 0, j = P.getAttributes();
        for (let $ in j) if (j[$].location >= 0) {
          let _e = z[$], K = Z[$];
          if (K === void 0 && ($ === "instanceMatrix" && F.instanceMatrix && (K = F.instanceMatrix), $ === "instanceColor" && F.instanceColor && (K = F.instanceColor)), _e === void 0 || _e.attribute !== K || K && _e.data !== K.data) return true;
          V++;
        }
        return r.attributesNum !== V || r.index !== H;
      }
      function _(F, O, P, H) {
        let z = {}, Z = O.attributes, V = 0, j = P.getAttributes();
        for (let $ in j) if (j[$].location >= 0) {
          let _e = Z[$];
          _e === void 0 && ($ === "instanceMatrix" && F.instanceMatrix && (_e = F.instanceMatrix), $ === "instanceColor" && F.instanceColor && (_e = F.instanceColor));
          let K = {};
          K.attribute = _e, _e && _e.data && (K.data = _e.data), z[$] = K, V++;
        }
        r.attributes = z, r.attributesNum = V, r.index = H;
      }
      function M() {
        let F = r.newAttributes;
        for (let O = 0, P = F.length; O < P; O++) F[O] = 0;
      }
      function m(F) {
        p(F, 0);
      }
      function p(F, O) {
        let P = r.newAttributes, H = r.enabledAttributes, z = r.attributeDivisors;
        P[F] = 1, H[F] === 0 && (i.enableVertexAttribArray(F), H[F] = 1), z[F] !== O && (i.vertexAttribDivisor(F, O), z[F] = O);
      }
      function b() {
        let F = r.newAttributes, O = r.enabledAttributes;
        for (let P = 0, H = O.length; P < H; P++) O[P] !== F[P] && (i.disableVertexAttribArray(P), O[P] = 0);
      }
      function w(F, O, P, H, z, Z, V) {
        V === true ? i.vertexAttribIPointer(F, O, P, z, Z) : i.vertexAttribPointer(F, O, P, H, z, Z);
      }
      function E(F, O, P, H) {
        M();
        let z = H.attributes, Z = P.getAttributes(), V = O.defaultAttributeValues;
        for (let j in Z) {
          let $ = Z[j];
          if ($.location >= 0) {
            let q = z[j];
            if (q === void 0 && (j === "instanceMatrix" && F.instanceMatrix && (q = F.instanceMatrix), j === "instanceColor" && F.instanceColor && (q = F.instanceColor)), q !== void 0) {
              let _e = q.normalized, K = q.itemSize, Ee = e.get(q);
              if (Ee === void 0) continue;
              let X = Ee.buffer, oe = Ee.type, de = Ee.bytesPerElement, Se = oe === i.INT || oe === i.UNSIGNED_INT || q.gpuType === Ja;
              if (q.isInterleavedBufferAttribute) {
                let se = q.data, Fe = se.isInterleavedBuffer === true ? se.stride : se.itemSize, rt = q.offset;
                if (se.isInstancedInterleavedBuffer || se.isInstancedBufferAttribute) {
                  for (let Re = 0; Re < $.locationSize; Re++) p($.location + Re, se.meshPerAttribute);
                  F.isInstancedMesh !== true && H._maxInstanceCount === void 0 && (H._maxInstanceCount = se.meshPerAttribute * se.count);
                } else for (let Re = 0; Re < $.locationSize; Re++) m($.location + Re);
                i.bindBuffer(i.ARRAY_BUFFER, X);
                for (let Re = 0; Re < $.locationSize; Re++) w($.location + Re, K / $.locationSize, oe, _e, Fe * de, (rt + K / $.locationSize * Re) * de, Se);
              } else {
                if (q.isInstancedBufferAttribute) {
                  for (let se = 0; se < $.locationSize; se++) p($.location + se, q.meshPerAttribute);
                  F.isInstancedMesh !== true && H._maxInstanceCount === void 0 && (H._maxInstanceCount = q.meshPerAttribute * q.count);
                } else for (let se = 0; se < $.locationSize; se++) m($.location + se);
                i.bindBuffer(i.ARRAY_BUFFER, X);
                for (let se = 0; se < $.locationSize; se++) w($.location + se, K / $.locationSize, oe, _e, K * de, K / $.locationSize * se * de, Se);
              }
            } else if (V !== void 0) {
              let _e = V[j];
              if (_e !== void 0) switch (_e.length) {
                case 2:
                  i.vertexAttrib2fv($.location, _e);
                  break;
                case 3:
                  i.vertexAttrib3fv($.location, _e);
                  break;
                case 4:
                  i.vertexAttrib4fv($.location, _e);
                  break;
                default:
                  i.vertexAttrib1fv($.location, _e);
              }
            }
          }
        }
        b();
      }
      function A() {
        U();
        for (let F in n) {
          let O = n[F];
          for (let P in O) {
            let H = O[P];
            for (let z in H) {
              let Z = H[z];
              for (let V in Z) h(Z[V].object), delete Z[V];
              delete H[z];
            }
          }
          delete n[F];
        }
      }
      function y(F) {
        if (n[F.id] === void 0) return;
        let O = n[F.id];
        for (let P in O) {
          let H = O[P];
          for (let z in H) {
            let Z = H[z];
            for (let V in Z) h(Z[V].object), delete Z[V];
            delete H[z];
          }
        }
        delete n[F.id];
      }
      function d(F) {
        for (let O in n) {
          let P = n[O];
          for (let H in P) {
            let z = P[H];
            if (z[F.id] === void 0) continue;
            let Z = z[F.id];
            for (let V in Z) h(Z[V].object), delete Z[V];
            delete z[F.id];
          }
        }
      }
      function v(F) {
        for (let O in n) {
          let P = n[O], H = F.isInstancedMesh === true ? F.id : 0, z = P[H];
          if (z !== void 0) {
            for (let Z in z) {
              let V = z[Z];
              for (let j in V) h(V[j].object), delete V[j];
              delete z[Z];
            }
            delete P[H], Object.keys(P).length === 0 && delete n[O];
          }
        }
      }
      function U() {
        R(), a = true, r !== s && (r = s, c(r.object));
      }
      function R() {
        s.geometry = null, s.program = null, s.wireframe = false;
      }
      return { setup: o, reset: U, resetDefaultState: R, dispose: A, releaseStatesOfGeometry: y, releaseStatesOfObject: v, releaseStatesOfProgram: d, initAttributes: M, enableAttribute: m, disableUnusedAttributes: b };
    }
    function Eg(i, e, t) {
      let n;
      function s(l) {
        n = l;
      }
      function r(l, c) {
        i.drawArrays(n, l, c), t.update(c, n, 1);
      }
      function a(l, c, h) {
        h !== 0 && (i.drawArraysInstanced(n, l, c, h), t.update(c, n, h));
      }
      function o(l, c, h) {
        if (h === 0) return;
        e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n, l, 0, c, 0, h);
        let u = 0;
        for (let g = 0; g < h; g++) u += c[g];
        t.update(u, n, 1);
      }
      this.setMode = s, this.render = r, this.renderInstances = a, this.renderMultiDraw = o;
    }
    function Ag(i, e, t, n) {
      let s;
      function r() {
        if (s !== void 0) return s;
        if (e.has("EXT_texture_filter_anisotropic") === true) {
          let d = e.get("EXT_texture_filter_anisotropic");
          s = i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        } else s = 0;
        return s;
      }
      function a(d) {
        return !(d !== Mn && n.convert(d) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT));
      }
      function o(d) {
        let v = d === vn && (e.has("EXT_color_buffer_half_float") || e.has("EXT_color_buffer_float"));
        return !(d !== Qt && d !== qt && !v && n.convert(d) !== i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE));
      }
      function l(d) {
        if (d === "highp") {
          if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0) return "highp";
          d = "mediump";
        }
        return d === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
      }
      let c = t.precision !== void 0 ? t.precision : "highp", h = l(c);
      h !== c && (Pe("WebGLRenderer:", c, "not supported, using", h, "instead."), c = h);
      let f = t.reversedDepthBuffer === true && e.has("EXT_clip_control"), u = t.logarithmicDepthBuffer === true && f === false;
      t.reversedDepthBuffer === true && f === false && Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."), t.logarithmicDepthBuffer === true && f === true && Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");
      let g = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), _ = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), M = i.getParameter(i.MAX_TEXTURE_SIZE), m = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), p = i.getParameter(i.MAX_VERTEX_ATTRIBS), b = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), w = i.getParameter(i.MAX_VARYING_VECTORS), E = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), A = i.getParameter(i.MAX_SAMPLES), y = i.getParameter(i.SAMPLES);
      return { isWebGL2: true, getMaxAnisotropy: r, getMaxPrecision: l, textureFormatReadable: a, textureTypeReadable: o, precision: c, logarithmicDepthBuffer: u, reversedDepthBuffer: f, maxTextures: g, maxVertexTextures: _, maxTextureSize: M, maxCubemapSize: m, maxAttributes: p, maxVertexUniforms: b, maxVaryings: w, maxFragmentUniforms: E, maxSamples: A, samples: y };
    }
    function Rg(i) {
      let e = this, t = null, n = 0, s = false, r = false, a = new xn(), o = new De(), l = { value: null, needsUpdate: false };
      this.uniform = l, this.numPlanes = 0, this.numIntersection = 0, this.init = function(f, u) {
        let g = f.length !== 0 || u || n !== 0 || s;
        return s = u, n = f.length, g;
      }, this.beginShadows = function() {
        r = true, h(null);
      }, this.endShadows = function() {
        r = false;
      }, this.setGlobalState = function(f, u) {
        t = h(f, u, 0);
      }, this.setState = function(f, u, g) {
        let _ = f.clippingPlanes, M = f.clipIntersection, m = f.clipShadows, p = i.get(f);
        if (!s || _ === null || _.length === 0 || r && !m) r ? h(null) : c();
        else {
          let b = r ? 0 : n, w = b * 4, E = p.clippingState || null;
          l.value = E, E = h(_, u, w, g);
          for (let A = 0; A !== w; ++A) E[A] = t[A];
          p.clippingState = E, this.numIntersection = M ? this.numPlanes : 0, this.numPlanes += b;
        }
      };
      function c() {
        l.value !== t && (l.value = t, l.needsUpdate = n > 0), e.numPlanes = n, e.numIntersection = 0;
      }
      function h(f, u, g, _) {
        let M = f !== null ? f.length : 0, m = null;
        if (M !== 0) {
          if (m = l.value, _ !== true || m === null) {
            let p = g + M * 4, b = u.matrixWorldInverse;
            o.getNormalMatrix(b), (m === null || m.length < p) && (m = new Float32Array(p));
            for (let w = 0, E = g; w !== M; ++w, E += 4) a.copy(f[w]).applyMatrix4(b, o), a.normal.toArray(m, E), m[E + 3] = a.constant;
          }
          l.value = m, l.needsUpdate = true;
        }
        return e.numPlanes = M, e.numIntersection = 0, m;
      }
    }
    var Uu = 256, Ig = 3, wg = 20, Ku = 256, qu = 16, Cg = 3, Pg = new B(), Ug = new Oe(), Vo = class i {
      constructor(e) {
        this._renderer = e, this._cubeSize = 0, this._sourceTarget = null, this._cubeMapGenerator = new Bo(e, "PMREM"), this._blurMaterial = null, this._ggxMaterial = null, this._integrationMaterial = null;
      }
      fromScene(e, t = 0, n = 0.1, s = 100, r = {}) {
        let { size: a = 256, position: o = Pg } = r, l = this._renderer;
        this._setSize(a);
        let c = this._allocateTarget(), h = this._getSourceTarget(true);
        t > 0 && (h.texture.mipmapsAutoUpdate = false);
        let f = l.autoClear, u = l.autoClearColor, g = l.autoClearDepth, _ = l.autoClearStencil, M = e.background;
        l.autoClear = true, l.autoClearColor = true, l.autoClearDepth = true, l.autoClearStencil = true, M === null && (e.background = l.getClearColor(Ug));
        let m = new ms(n, s, h);
        return m.position.copy(o), m.update(l, e), l.autoClear = f, l.autoClearColor = u, l.autoClearDepth = g, l.autoClearStencil = _, e.background = M, t > 0 && (h.texture.mipmapsAutoUpdate = true, this._blur(c, t)), this._applyPMREM(c), c;
      }
      fromEquirectangular(e, t = null) {
        return this._fromTexture(e, t);
      }
      fromCubemap(e, t = null) {
        return this._fromTexture(e, t);
      }
      compileCubemapShader() {
        this._cubeMapGenerator.compileCubemapShader();
      }
      compileEquirectangularShader() {
        this._cubeMapGenerator.compileEquirectangularShader();
      }
      dispose() {
        this._sourceTarget !== null && this._sourceTarget.dispose(), this._blurMaterial !== null && this._blurMaterial.dispose(), this._ggxMaterial !== null && this._ggxMaterial.dispose(), this._integrationMaterial !== null && this._integrationMaterial.dispose(), this._cubeMapGenerator.dispose();
      }
      static lodToRoughness(e, t) {
        return t > 0 ? 1 - Math.sqrt(1 - e / t) : 0;
      }
      _setSize(e) {
        this._cubeSize = Math.max(Uu, vr(e));
      }
      _fromTexture(e, t) {
        e.mapping === Kn || e.mapping === fi ? this._setSize(e.image.length === 0 ? Uu : e.image[0].width || e.image[0].image.width) : this._setSize(e.image.width / 4);
        let n = t || this._allocateTarget();
        return this._cubeMapGenerator.fromTexture(e, this._getSourceTarget()), this._applyPMREM(n), n;
      }
      _allocateTarget() {
        let e = this._cubeSize, t = ko(e, false, false), n = Math.log2(e) - Ig;
        for (let s = 0; s <= n; s++) t.texture.mipmaps.push({ width: e >> s, height: e >> s });
        return t.texture.name = "PMREM", t.texture.isPMREMTexture = true, t;
      }
      _getSourceTarget(e = false) {
        let t = this._cubeSize, n = this._sourceTarget;
        return (n === null || n.width !== t || e && n.depthBuffer === false) && (n !== null && n.dispose(), this._sourceTarget = ko(t, true, e)), this._sourceTarget;
      }
      _applyPMREM(e) {
        this._ggxMaterial === null && (this._ggxMaterial = Lg(), this._integrationMaterial = Fg());
        let t = this._cubeSize, n = e.texture.mipmaps.length - 1, s = this._ggxMaterial.uniforms;
        s.envMap.value = this._sourceTarget.texture;
        let r = this._integrationMaterial.uniforms;
        r.envMap.value = this._sourceTarget.texture, r.sourceLod.value = Math.log2(t / qu);
        for (let a = 0; a <= n; a++) {
          let o = i.lodToRoughness(a, n);
          if (a > n - Cg) r.roughness.value = o, this._cubeMapGenerator.render(e, a, this._integrationMaterial);
          else {
            let l = o > 0 ? Math.log2(t) + 0.5 * Math.log2(6 / (Ku * Math.pow(o, 4))) + 0.5 : 0;
            s.roughness.value = o, s.lodBias.value = l, this._cubeMapGenerator.render(e, a, this._ggxMaterial);
          }
        }
      }
      _blur(e, t) {
        this._blurMaterial === null && (this._blurMaterial = Dg());
        let n = this._blurMaterial, s = n.uniforms, r = this._sourceTarget;
        s.sigma.value = Math.min(t, Math.PI) / Math.SQRT2, s.envMap.value = r.texture, this._cubeMapGenerator.render(e, 0, n), s.envMap.value = e.texture, this._cubeMapGenerator.render(r, 0, n);
      }
    };
    function Lg() {
      return vs("PMREMGGXConvolution", { envMap: { value: null }, roughness: { value: 0 }, lodBias: { value: 0 } }, `

		#define GGX_SAMPLES ${Ku}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
    }
    function Fg() {
      return vs("PMREMGGXIntegration", { envMap: { value: null }, roughness: { value: 0 }, sourceLod: { value: 0 }, sourceSize: { value: qu } }, `

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`);
    }
    function Dg() {
      return vs("PMREMSphericalGaussianBlur", { envMap: { value: null }, sigma: { value: 0 } }, `

		#define SAMPLES ${wg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`);
    }
    function Ng(i) {
      let e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n = null;
      function s(u, g = false) {
        return u == null ? null : g ? a(u) : r(u);
      }
      function r(u) {
        if (u && u.isTexture) {
          let g = u.mapping;
          if (g === Ci || g === fr) if (e.has(u)) {
            let _ = e.get(u).texture;
            return o(_, u.mapping);
          } else {
            let _ = u.image;
            if (_ && _.height > 0) {
              let M = new Tr(_.height);
              return M.fromEquirectangularTexture(i, u), e.set(u, M), u.addEventListener("dispose", c), o(M.texture, u.mapping);
            } else return null;
          }
        }
        return u;
      }
      function a(u) {
        if (u && u.isTexture && u.isPMREMTexture !== true) {
          let g = u.mapping, _ = g === Ci || g === fr, M = g === Kn || g === fi;
          if (_ || M) {
            let m = t.get(u), p = m !== void 0 ? m.texture.pmremVersion : 0;
            if (u.isRenderTargetTexture && u.pmremVersion !== p) return n === null && (n = new Vo(i)), m = _ ? n.fromEquirectangular(u, m) : n.fromCubemap(u, m), m.texture.pmremVersion = u.pmremVersion, t.set(u, m), m.texture;
            if (m !== void 0) return m.texture;
            {
              let b = u.image;
              return _ && b && b.height > 0 || M && b && l(b) ? (n === null && (n = new Vo(i)), m = _ ? n.fromEquirectangular(u) : n.fromCubemap(u), m.texture.pmremVersion = u.pmremVersion, t.set(u, m), u.addEventListener("dispose", h), m.texture) : null;
            }
          }
        }
        return u;
      }
      function o(u, g) {
        return g === Ci ? u.mapping = Kn : g === fr && (u.mapping = fi), u;
      }
      function l(u) {
        let g = 0, _ = 6;
        for (let M = 0; M < _; M++) u[M] !== void 0 && g++;
        return g === _;
      }
      function c(u) {
        let g = u.target;
        g.removeEventListener("dispose", c);
        let _ = e.get(g);
        _ !== void 0 && (e.delete(g), _.dispose());
      }
      function h(u) {
        let g = u.target;
        g.removeEventListener("dispose", h);
        let _ = t.get(g);
        _ !== void 0 && (t.delete(g), _.dispose());
      }
      function f() {
        e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap(), n !== null && (n.dispose(), n = null);
      }
      return { get: s, dispose: f };
    }
    function Og(i) {
      let e = {};
      function t(n) {
        if (e[n] !== void 0) return e[n];
        let s = i.getExtension(n);
        return e[n] = s, s;
      }
      return { has: function(n) {
        return t(n) !== null;
      }, init: function() {
        t("EXT_color_buffer_float"), t("WEBGL_clip_cull_distance"), t("OES_texture_float_linear"), t("EXT_color_buffer_half_float"), t("WEBGL_multisampled_render_to_texture"), t("WEBGL_render_shared_exponent");
      }, get: function(n) {
        let s = t(n);
        return s === null && on("WebGLRenderer: " + n + " extension not supported."), s;
      } };
    }
    function Hg(i, e, t, n) {
      let s = {}, r = /* @__PURE__ */ new WeakMap(), a = new FinalizationRegistry((_) => delete s[_]);
      function o(_) {
        l(_.target);
      }
      function l(_) {
        _.index !== null && e.remove(_.index);
        for (let m in _.attributes) e.remove(_.attributes[m]);
        _.removeEventListener("dispose", o), delete s[_.id], a.unregister(_);
        let M = r.get(_);
        M && (e.remove(M), r.delete(_)), n.releaseStatesOfGeometry(_), _.isInstancedBufferGeometry === true && delete _._maxInstanceCount, t.memory.geometries--;
      }
      function c(_, M) {
        return s[M.id] !== void 0 || (M.addEventListener("dispose", o), s[M.id] = new WeakRef(M), a.register(M, M.id, M), t.memory.geometries++), M;
      }
      function h(_) {
        let M = _.attributes;
        for (let m in M) e.update(M[m], i.ARRAY_BUFFER);
      }
      function f(_) {
        let M = _.index, m = _.attributes.position, p = 0;
        if (m === void 0) return;
        let b = M !== null ? M.count : m.count - 1, w = m.count >= 65535 ? Zs : Ys, E = new w(Math.ceil(b / 3) * 6, 1), A = E.array;
        if (M !== null) {
          let d = M.array;
          p = M.version;
          for (let v = 0, U = 0; v < b; v += 3) {
            let R = d[v + 0], F = d[v + 1], O = d[v + 2];
            A[U++] = R, A[U++] = F, A[U++] = F, A[U++] = O, A[U++] = O, A[U++] = R;
          }
        } else {
          p = m.version;
          for (let d = 0, v = 0; d < b; d += 3) {
            let U = d + 0, R = d + 1, F = d + 2;
            A[v++] = U, A[v++] = R, A[v++] = R, A[v++] = F, A[v++] = F, A[v++] = U;
          }
        }
        E.version = p;
        let y = r.get(_);
        y && e.remove(y), r.set(_, E);
      }
      function u(_) {
        let M = r.get(_);
        if (M) {
          let m = _.index;
          m !== null && M.version < m.version && f(_);
        } else f(_);
        return r.get(_);
      }
      function g() {
        for (let _ in s) {
          let M = s[_].deref();
          M !== void 0 && l(M);
        }
      }
      return { get: c, update: h, getWireframeAttribute: u, dispose: g };
    }
    function Bg(i, e, t) {
      let n;
      function s(f) {
        n = f;
      }
      let r, a;
      function o(f) {
        r = f.type, a = f.bytesPerElement;
      }
      function l(f, u) {
        i.drawElements(n, u, r, f * a), t.update(u, n, 1);
      }
      function c(f, u, g) {
        g !== 0 && (i.drawElementsInstanced(n, u, r, f * a, g), t.update(u, n, g));
      }
      function h(f, u, g) {
        if (g === 0) return;
        e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n, u, 0, r, f, 0, g);
        let M = 0;
        for (let m = 0; m < g; m++) M += u[m];
        t.update(M, n, 1);
      }
      this.setMode = s, this.setIndex = o, this.render = l, this.renderInstances = c, this.renderMultiDraw = h;
    }
    function kg(i) {
      let e = { geometries: 0, textures: 0 }, t = { frame: 0, calls: 0, triangles: 0, points: 0, lines: 0 };
      function n(r, a, o) {
        switch (t.calls++, a) {
          case i.TRIANGLES:
            t.triangles += o * (r / 3);
            break;
          case i.LINES:
            t.lines += o * (r / 2);
            break;
          case i.LINE_STRIP:
            t.lines += o * (r - 1);
            break;
          case i.LINE_LOOP:
            t.lines += o * r;
            break;
          case i.POINTS:
            t.points += o * r;
            break;
          default:
            Ie("WebGLInfo: Unknown draw mode:", a);
            break;
        }
      }
      function s() {
        t.calls = 0, t.triangles = 0, t.points = 0, t.lines = 0;
      }
      return { memory: e, render: t, programs: null, autoReset: true, reset: s, update: n };
    }
    function Vg(i, e, t) {
      let n = /* @__PURE__ */ new WeakMap(), s = new st();
      function r(a, o, l) {
        let c = a.morphTargetInfluences, h = o.morphAttributes.position || o.morphAttributes.normal || o.morphAttributes.color, f = h !== void 0 ? h.length : 0, u = n.get(o);
        if (u === void 0 || u.count !== f) {
          let U = function() {
            d.dispose(), n.delete(o), o.removeEventListener("dispose", U);
          };
          u !== void 0 && u.texture.dispose();
          let g = o.morphAttributes.position !== void 0, _ = o.morphAttributes.normal !== void 0, M = o.morphAttributes.color !== void 0, m = o.morphAttributes.position || [], p = o.morphAttributes.normal || [], b = o.morphAttributes.color || [], w = 0;
          g === true && (w = 1), _ === true && (w = 2), M === true && (w = 3);
          let E = o.attributes.position.count * w, A = 1;
          E > e.maxTextureSize && (A = Math.ceil(E / e.maxTextureSize), E = e.maxTextureSize);
          let y = new Float32Array(E * A * 4 * f), d = new Xs(y, E, A, f);
          d.type = qt, d.needsUpdate = true;
          let v = w * 4;
          for (let R = 0; R < f; R++) {
            let F = m[R], O = p[R], P = b[R], H = E * A * 4 * R;
            for (let z = 0; z < F.count; z++) {
              let Z = z * v;
              g === true && (s.fromBufferAttribute(F, z), y[H + Z + 0] = s.x, y[H + Z + 1] = s.y, y[H + Z + 2] = s.z, y[H + Z + 3] = 0), _ === true && (s.fromBufferAttribute(O, z), y[H + Z + 4] = s.x, y[H + Z + 5] = s.y, y[H + Z + 6] = s.z, y[H + Z + 7] = 0), M === true && (s.fromBufferAttribute(P, z), y[H + Z + 8] = s.x, y[H + Z + 9] = s.y, y[H + Z + 10] = s.z, y[H + Z + 11] = P.itemSize === 4 ? s.w : 1);
            }
          }
          u = { count: f, texture: d, size: new Le(E, A) }, n.set(o, u), o.addEventListener("dispose", U);
        }
        if (a.isInstancedMesh === true && a.morphTexture !== null) l.getUniforms().setValue(i, "morphTexture", a.morphTexture, t);
        else {
          let g = 0;
          for (let M = 0; M < c.length; M++) g += c[M];
          let _ = o.morphTargetsRelative ? 1 : 1 - g;
          l.getUniforms().setValue(i, "morphTargetBaseInfluence", _), l.getUniforms().setValue(i, "morphTargetInfluences", c);
        }
        l.getUniforms().setValue(i, "morphTargetsTexture", u.texture, t), l.getUniforms().setValue(i, "morphTargetsTextureSize", u.size);
      }
      return { update: r };
    }
    function Gg(i, e, t, n, s) {
      let r = /* @__PURE__ */ new WeakMap();
      function a(c) {
        let h = s.render.frame, f = c.geometry, u = e.get(c, f);
        if (r.get(u) !== h && (e.update(u), r.set(u, h)), c.isInstancedMesh && (c.hasEventListener("dispose", l) === false && c.addEventListener("dispose", l), r.get(c) !== h && (t.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && t.update(c.instanceColor, i.ARRAY_BUFFER), r.set(c, h))), c.isSkinnedMesh) {
          let g = c.skeleton;
          r.get(g) !== h && (g.update(), r.set(g, h));
        }
        return u;
      }
      function o() {
        r = /* @__PURE__ */ new WeakMap();
      }
      function l(c) {
        let h = c.target;
        h.removeEventListener("dispose", l), n.releaseStatesOfObject(h), t.remove(h.instanceMatrix), h.instanceColor !== null && t.remove(h.instanceColor);
      }
      return { update: a, dispose: o };
    }
    var zg = { [Hl]: "LINEAR_TONE_MAPPING", [Bl]: "REINHARD_TONE_MAPPING", [kl]: "CINEON_TONE_MAPPING", [dr]: "ACES_FILMIC_TONE_MAPPING", [Gl]: "AGX_TONE_MAPPING", [zl]: "NEUTRAL_TONE_MAPPING", [Vl]: "CUSTOM_TONE_MAPPING" };
    function Xg(i, e, t, n, s, r) {
      let a = new jt(e, t, { type: i, depthBuffer: s, stencilBuffer: r, samples: n ? 4 : 0, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, resolveDepthBuffer: false, resolveStencilBuffer: false }), o = null, l = null, c = null, h = new Lt();
      h.setAttribute("position", new Ke([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3)), h.setAttribute("uv", new Ke([0, 2, 0, 0, 2, 0], 2));
      let f = new Fa({ uniforms: { tDiffuse: { value: null } }, vertexShader: `
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`, fragmentShader: `
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`, depthTest: false, depthWrite: false }), u = new nt(h, f), g = new hr(-1, 1, 1, -1, 0, 1), _ = null, M = null, m = false, p, b = null, w = [], E = false, A = performance.now();
      this.setSize = function(y, d) {
        a.setSize(y, d), o !== null && o.setSize(y, d), l !== null && l.setSize(y, d);
        for (let v = 0; v < w.length; v++) {
          let U = w[v];
          U.setSize && U.setSize(y, d);
        }
      }, this.setEffects = function(y) {
        w = y, E = w.length > 0 && w[0].isRenderPass === true;
        let d = a.width, v = a.height;
        w.length > 0 && o === null && (o = new jt(d, v, { type: vn, depthBuffer: false, stencilBuffer: false }), l = new jt(d, v, { type: vn, depthBuffer: false, stencilBuffer: false }));
        let U = s === true && w.some((R) => R.needsDepthTexture === true);
        U !== (a.depthTexture !== null) && (U === true && c === null && (c = new jn(d, v), r === true && (c.format = On, c.type = Ui)), a.dispose(), a.depthTexture = U ? c : null, a.resolveDepthBuffer = U, a.storeMultisampledDepthBuffer = U);
        for (let R = 0; R < w.length; R++) {
          let F = w[R];
          F.setSize && F.setSize(d, v), U && F.needsDepthTexture === true && F.setDepthTexture && F.setDepthTexture(c);
        }
      }, this.begin = function(y, d) {
        if (m || y.toneMapping === Nn && w.length === 0) return false;
        if (b = d, d !== null) {
          let v = d.width, U = d.height;
          (a.width !== v || a.height !== U) && this.setSize(v, U);
        }
        return E === false && y.setRenderTarget(a), p = y.toneMapping, y.toneMapping = Nn, true;
      }, this.hasRenderPass = function() {
        return E;
      }, this.end = function(y) {
        y.toneMapping = p, m = true;
        let d = performance.now(), v = (d - A) / 1e3;
        A = d;
        let U = a, R = o;
        for (let F = 0; F < w.length; F++) {
          let O = w[F];
          O.enabled !== false && (O.render(y, R, U, v), O.needsSwap !== false && (U = R, R = R === o ? l : o));
        }
        if (_ !== y.outputColorSpace || M !== y.toneMapping) {
          _ = y.outputColorSpace, M = y.toneMapping, f.defines = {}, Qe.getTransfer(_) === Je && (f.defines.SRGB_TRANSFER = "");
          let F = zg[M];
          F && (f.defines[F] = ""), f.needsUpdate = true;
        }
        f.uniforms.tDiffuse.value = U.texture, y.setRenderTarget(b), y.render(u, g), b = null, m = false;
      }, this.isCompositing = function() {
        return m;
      }, this.dispose = function() {
        a.dispose(), o !== null && o.dispose(), l !== null && l.dispose(), c !== null && c.dispose(), h.dispose(), f.dispose();
      };
    }
    var ed = new Pt(), td = new jn(1, 1), nd = new tr(1), id = new Xs(), sd = new Ca(), rd = new er(), Lu = [], Fu = [], Du = new Float32Array(16), Nu = new Float32Array(9), Ou = new Float32Array(4);
    function Ms(i, e, t) {
      let n = i[0];
      if (n <= 0 || n > 0) return i;
      let s = e * t, r = Lu[s];
      if (r === void 0 && (r = new Float32Array(s), Lu[s] = r), e !== 0) {
        n.toArray(r, 0);
        for (let a = 1, o = 0; a !== e; ++a) o += t, i[a].toArray(r, o);
      }
      return r;
    }
    function yt(i, e) {
      if (i.length !== e.length) return false;
      for (let t = 0, n = i.length; t < n; t++) if (i[t] !== e[t]) return false;
      return true;
    }
    function Tt(i, e) {
      for (let t = 0, n = e.length; t < n; t++) i[t] = e[t];
    }
    function zo(i, e) {
      let t = Fu[e];
      t === void 0 && (t = new Int32Array(e), Fu[e] = t);
      for (let n = 0; n !== e; ++n) t[n] = i.allocateTextureUnit();
      return t;
    }
    function $g(i, e) {
      let t = this.cache;
      t[0] !== e && (i.uniform1f(this.addr, e), t[0] = e);
    }
    function Qg(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2f(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
      else {
        if (yt(t, e)) return;
        i.uniform2fv(this.addr, e), Tt(t, e);
      }
    }
    function Wg(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3f(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
      else if (e.r !== void 0) (t[0] !== e.r || t[1] !== e.g || t[2] !== e.b) && (i.uniform3f(this.addr, e.r, e.g, e.b), t[0] = e.r, t[1] = e.g, t[2] = e.b);
      else {
        if (yt(t, e)) return;
        i.uniform3fv(this.addr, e), Tt(t, e);
      }
    }
    function Yg(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4f(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
      else {
        if (yt(t, e)) return;
        i.uniform4fv(this.addr, e), Tt(t, e);
      }
    }
    function Zg(i, e) {
      let t = this.cache, n = e.elements;
      if (n === void 0) {
        if (yt(t, e)) return;
        i.uniformMatrix2fv(this.addr, false, e), Tt(t, e);
      } else {
        if (yt(t, n)) return;
        Ou.set(n), i.uniformMatrix2fv(this.addr, false, Ou), Tt(t, n);
      }
    }
    function Jg(i, e) {
      let t = this.cache, n = e.elements;
      if (n === void 0) {
        if (yt(t, e)) return;
        i.uniformMatrix3fv(this.addr, false, e), Tt(t, e);
      } else {
        if (yt(t, n)) return;
        Nu.set(n), i.uniformMatrix3fv(this.addr, false, Nu), Tt(t, n);
      }
    }
    function jg(i, e) {
      let t = this.cache, n = e.elements;
      if (n === void 0) {
        if (yt(t, e)) return;
        i.uniformMatrix4fv(this.addr, false, e), Tt(t, e);
      } else {
        if (yt(t, n)) return;
        Du.set(n), i.uniformMatrix4fv(this.addr, false, Du), Tt(t, n);
      }
    }
    function Kg(i, e) {
      let t = this.cache;
      e = Number(e), t[0] !== e && (i.uniform1i(this.addr, e), t[0] = e);
    }
    function qg(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2i(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
      else {
        if (yt(t, e)) return;
        i.uniform2iv(this.addr, e), Tt(t, e);
      }
    }
    function e0(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3i(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
      else {
        if (yt(t, e)) return;
        i.uniform3iv(this.addr, e), Tt(t, e);
      }
    }
    function t0(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4i(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
      else {
        if (yt(t, e)) return;
        i.uniform4iv(this.addr, e), Tt(t, e);
      }
    }
    function n0(i, e) {
      let t = this.cache;
      t[0] !== e && (i.uniform1ui(this.addr, e), t[0] = e);
    }
    function i0(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y) && (i.uniform2ui(this.addr, e.x, e.y), t[0] = e.x, t[1] = e.y);
      else {
        if (yt(t, e)) return;
        i.uniform2uiv(this.addr, e), Tt(t, e);
      }
    }
    function s0(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z) && (i.uniform3ui(this.addr, e.x, e.y, e.z), t[0] = e.x, t[1] = e.y, t[2] = e.z);
      else {
        if (yt(t, e)) return;
        i.uniform3uiv(this.addr, e), Tt(t, e);
      }
    }
    function r0(i, e) {
      let t = this.cache;
      if (e.x !== void 0) (t[0] !== e.x || t[1] !== e.y || t[2] !== e.z || t[3] !== e.w) && (i.uniform4ui(this.addr, e.x, e.y, e.z, e.w), t[0] = e.x, t[1] = e.y, t[2] = e.z, t[3] = e.w);
      else {
        if (yt(t, e)) return;
        i.uniform4uiv(this.addr, e), Tt(t, e);
      }
    }
    function Xo(i) {
      return i.version === 0 && (i.compareFunction = ec, i.needsUpdate = true), i;
    }
    function a0(i, e, t) {
      let n = this.cache, s = t.allocateTextureUnit();
      n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
      let r;
      this.type === i.SAMPLER_2D_SHADOW ? r = Xo(td) : r = ed, t.setTexture2D(e || r, s);
    }
    function o0(i, e, t) {
      let n = this.cache, s = t.allocateTextureUnit();
      n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture3D(e || sd, s);
    }
    function l0(i, e, t) {
      let n = this.cache, s = t.allocateTextureUnit();
      n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
      let r;
      this.type === i.SAMPLER_CUBE_SHADOW ? r = Xo(nd) : r = rd, t.setTextureCube(e || r, s);
    }
    function c0(i, e, t) {
      let n = this.cache, s = t.allocateTextureUnit();
      n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), t.setTexture2DArray(e || id, s);
    }
    function h0(i) {
      switch (i) {
        case 5126:
          return $g;
        case 35664:
          return Qg;
        case 35665:
          return Wg;
        case 35666:
          return Yg;
        case 35674:
          return Zg;
        case 35675:
          return Jg;
        case 35676:
          return jg;
        case 5124:
        case 35670:
          return Kg;
        case 35667:
        case 35671:
          return qg;
        case 35668:
        case 35672:
          return e0;
        case 35669:
        case 35673:
          return t0;
        case 5125:
          return n0;
        case 36294:
          return i0;
        case 36295:
          return s0;
        case 36296:
          return r0;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return a0;
        case 35679:
        case 36299:
        case 36307:
          return o0;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return l0;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return c0;
      }
    }
    function u0(i, e) {
      i.uniform1fv(this.addr, e);
    }
    function d0(i, e) {
      let t = Ms(e, this.size, 2);
      i.uniform2fv(this.addr, t);
    }
    function f0(i, e) {
      let t = Ms(e, this.size, 3);
      i.uniform3fv(this.addr, t);
    }
    function p0(i, e) {
      let t = Ms(e, this.size, 4);
      i.uniform4fv(this.addr, t);
    }
    function m0(i, e) {
      let t = Ms(e, this.size, 4);
      i.uniformMatrix2fv(this.addr, false, t);
    }
    function g0(i, e) {
      let t = Ms(e, this.size, 9);
      i.uniformMatrix3fv(this.addr, false, t);
    }
    function _0(i, e) {
      let t = Ms(e, this.size, 16);
      i.uniformMatrix4fv(this.addr, false, t);
    }
    function x0(i, e) {
      i.uniform1iv(this.addr, e);
    }
    function S0(i, e) {
      i.uniform2iv(this.addr, e);
    }
    function v0(i, e) {
      i.uniform3iv(this.addr, e);
    }
    function M0(i, e) {
      i.uniform4iv(this.addr, e);
    }
    function y0(i, e) {
      i.uniform1uiv(this.addr, e);
    }
    function T0(i, e) {
      i.uniform2uiv(this.addr, e);
    }
    function b0(i, e) {
      i.uniform3uiv(this.addr, e);
    }
    function E0(i, e) {
      i.uniform4uiv(this.addr, e);
    }
    function A0(i, e, t) {
      let n = this.cache, s = e.length, r = zo(t, s);
      yt(n, r) || (i.uniform1iv(this.addr, r), Tt(n, r));
      let a;
      this.type === i.SAMPLER_2D_SHADOW ? a = Xo(td) : a = ed;
      for (let o = 0; o !== s; ++o) t.setTexture2D(e[o] || a, r[o]);
    }
    function R0(i, e, t) {
      let n = this.cache, s = e.length, r = zo(t, s);
      yt(n, r) || (i.uniform1iv(this.addr, r), Tt(n, r));
      for (let a = 0; a !== s; ++a) t.setTexture3D(e[a] || sd, r[a]);
    }
    function I0(i, e, t) {
      let n = this.cache, s = e.length, r = zo(t, s);
      yt(n, r) || (i.uniform1iv(this.addr, r), Tt(n, r));
      let a;
      this.type === i.SAMPLER_CUBE_SHADOW ? a = Xo(nd) : a = rd;
      for (let o = 0; o !== s; ++o) t.setTextureCube(e[o] || a, r[o]);
    }
    function w0(i, e, t) {
      let n = this.cache, s = e.length, r = zo(t, s);
      yt(n, r) || (i.uniform1iv(this.addr, r), Tt(n, r));
      for (let a = 0; a !== s; ++a) t.setTexture2DArray(e[a] || id, r[a]);
    }
    function C0(i) {
      switch (i) {
        case 5126:
          return u0;
        case 35664:
          return d0;
        case 35665:
          return f0;
        case 35666:
          return p0;
        case 35674:
          return m0;
        case 35675:
          return g0;
        case 35676:
          return _0;
        case 5124:
        case 35670:
          return x0;
        case 35667:
        case 35671:
          return S0;
        case 35668:
        case 35672:
          return v0;
        case 35669:
        case 35673:
          return M0;
        case 5125:
          return y0;
        case 36294:
          return T0;
        case 36295:
          return b0;
        case 36296:
          return E0;
        case 35678:
        case 36198:
        case 36298:
        case 36306:
        case 35682:
          return A0;
        case 35679:
        case 36299:
        case 36307:
          return R0;
        case 35680:
        case 36300:
        case 36308:
        case 36293:
          return I0;
        case 36289:
        case 36303:
        case 36311:
        case 36292:
          return w0;
      }
    }
    var fc = class {
      constructor(e, t, n) {
        this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.setValue = h0(t.type);
      }
    }, pc = class {
      constructor(e, t, n) {
        this.id = e, this.addr = n, this.cache = [], this.type = t.type, this.size = t.size, this.setValue = C0(t.type);
      }
    }, mc = class {
      constructor(e) {
        this.id = e, this.seq = [], this.map = {};
      }
      setValue(e, t, n) {
        let s = this.seq;
        for (let r = 0, a = s.length; r !== a; ++r) {
          let o = s[r];
          o.setValue(e, t[o.id], n);
        }
      }
    }, hc = /(\w+)(\])?(\[|\.)?/g;
    function Hu(i, e) {
      i.seq.push(e), i.map[e.id] = e;
    }
    function P0(i, e, t) {
      let n = i.name, s = n.length;
      for (hc.lastIndex = 0; ; ) {
        let r = hc.exec(n), a = hc.lastIndex, o = r[1], l = r[2] === "]", c = r[3];
        if (l && (o = o | 0), c === void 0 || c === "[" && a + 2 === s) {
          Hu(t, c === void 0 ? new fc(o, i, e) : new pc(o, i, e));
          break;
        } else {
          let f = t.map[o];
          f === void 0 && (f = new mc(o), Hu(t, f)), t = f;
        }
      }
    }
    var Ss = class {
      constructor(e, t) {
        this.seq = [], this.map = {};
        let n = e.getProgramParameter(t, e.ACTIVE_UNIFORMS);
        for (let a = 0; a < n; ++a) {
          let o = e.getActiveUniform(t, a), l = e.getUniformLocation(t, o.name);
          P0(o, l, this);
        }
        let s = [], r = [];
        for (let a of this.seq) a.type === e.SAMPLER_2D_SHADOW || a.type === e.SAMPLER_CUBE_SHADOW || a.type === e.SAMPLER_2D_ARRAY_SHADOW ? s.push(a) : r.push(a);
        s.length > 0 && (this.seq = s.concat(r));
      }
      setValue(e, t, n, s) {
        let r = this.map[t];
        r !== void 0 && r.setValue(e, n, s);
      }
      setOptional(e, t, n) {
        let s = t[n];
        s !== void 0 && this.setValue(e, n, s);
      }
      static upload(e, t, n, s) {
        for (let r = 0, a = t.length; r !== a; ++r) {
          let o = t[r], l = n[o.id];
          l.needsUpdate !== false && o.setValue(e, l.value, s);
        }
      }
      static seqWithValue(e, t) {
        let n = [];
        for (let s = 0, r = e.length; s !== r; ++s) {
          let a = e[s];
          a.id in t && n.push(a);
        }
        return n;
      }
    };
    function Bu(i, e, t) {
      let n = i.createShader(e);
      return i.shaderSource(n, t), i.compileShader(n), n;
    }
    var U0 = 37297, L0 = 0;
    function F0(i, e) {
      let t = i.split(`
`), n = [], s = Math.max(e - 6, 0), r = Math.min(e + 6, t.length);
      for (let a = s; a < r; a++) {
        let o = a + 1;
        n.push(`${o === e ? ">" : " "} ${o}: ${t[a]}`);
      }
      return n.join(`
`);
    }
    var ku = new De();
    function D0(i) {
      Qe._getMatrix(ku, Qe.workingColorSpace, i);
      let e = `mat3( ${ku.elements.map((t) => t.toFixed(4))} )`;
      switch (Qe.getTransfer(i)) {
        case Gs:
          return [e, "LinearTransferOETF"];
        case Je:
          return [e, "sRGBTransferOETF"];
        default:
          return Pe("WebGLProgram: Unsupported color space: ", i), [e, "LinearTransferOETF"];
      }
    }
    function Vu(i, e, t) {
      let n = i.getShaderParameter(e, i.COMPILE_STATUS), r = (i.getShaderInfoLog(e) || "").trim();
      if (n && r === "") return "";
      let a = /ERROR: 0:(\d+)/.exec(r);
      if (a) {
        let o = parseInt(a[1]);
        return t.toUpperCase() + `

` + r + `

` + F0(i.getShaderSource(e), o);
      } else return r;
    }
    function N0(i, e) {
      let t = D0(e);
      return [`vec4 ${i}( vec4 value ) {`, `	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`, "}"].join(`
`);
    }
    var O0 = { [Hl]: "Linear", [Bl]: "Reinhard", [kl]: "Cineon", [dr]: "ACESFilmic", [Gl]: "AgX", [zl]: "Neutral", [Vl]: "Custom" };
    function H0(i, e) {
      let t = O0[e];
      return t === void 0 ? (Pe("WebGLProgram: Unsupported toneMapping:", e), "vec3 " + i + "( vec3 color ) { return LinearToneMapping( color ); }") : "vec3 " + i + "( vec3 color ) { return " + t + "ToneMapping( color ); }";
    }
    var Ho = new B();
    function B0() {
      Qe.getLuminanceCoefficients(Ho);
      let i = Ho.x.toFixed(4), e = Ho.y.toFixed(4), t = Ho.z.toFixed(4);
      return ["float luminance( const in vec3 rgb ) {", `	const vec3 weights = vec3( ${i}, ${e}, ${t} );`, "	return dot( weights, rgb );", "}"].join(`
`);
    }
    function k0(i) {
      return [i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : "", i.extensionMultiDraw ? "#extension GL_ANGLE_multi_draw : require" : ""].filter(yr).join(`
`);
    }
    function V0(i) {
      let e = [];
      for (let t in i) {
        let n = i[t];
        n !== false && e.push("#define " + t + " " + n);
      }
      return e.join(`
`);
    }
    function G0(i, e) {
      let t = {}, n = i.getProgramParameter(e, i.ACTIVE_ATTRIBUTES);
      for (let s = 0; s < n; s++) {
        let r = i.getActiveAttrib(e, s), a = r.name, o = 1;
        r.type === i.FLOAT_MAT2 && (o = 2), r.type === i.FLOAT_MAT3 && (o = 3), r.type === i.FLOAT_MAT4 && (o = 4), t[a] = { type: r.type, location: i.getAttribLocation(e, a), locationSize: o };
      }
      return t;
    }
    function yr(i) {
      return i !== "";
    }
    function Gu(i, e) {
      let t = e.numSpotLightShadows + e.numSpotLightMaps - e.numSpotLightShadowsWithMaps;
      return i.replace(/NUM_SUN_LIGHTS/g, e.numSunLights).replace(/NUM_DIR_LIGHTS/g, e.numDirLights).replace(/NUM_SPOT_LIGHTS/g, e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, t).replace(/NUM_RECT_AREA_LIGHTS/g, e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, e.numPointLights).replace(/NUM_HEMI_LIGHTS/g, e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g, e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g, e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g, e.numLightProbeGrids);
    }
    function zu(i, e) {
      return i.replace(/NUM_CLIPPING_PLANES/g, e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, e.numClippingPlanes - e.numClipIntersection);
    }
    var z0 = /^[ \t]*#include +<([\w\d./]+)>/gm;
    function gc(i) {
      return i.replace(z0, X0);
    }
    function X0(i, e) {
      let t = Ve[e];
      if (t === void 0) throw new Error("THREE.WebGLProgram: Can not resolve #include <" + e + ">");
      return gc(t);
    }
    var $0 = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
    function Xu(i) {
      return i.replace($0, Q0);
    }
    function Q0(i, e, t, n) {
      let s = "";
      for (let r = parseInt(e); r < parseInt(t); r++) s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
      return s;
    }
    function $u(i) {
      let e = `precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;
      return i.precision === "highp" ? e += `
#define HIGH_PRECISION` : i.precision === "mediump" ? e += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (e += `
#define LOW_PRECISION`), e;
    }
    var W0 = { [ur]: "SHADOWMAP_TYPE_PCF", [gs]: "SHADOWMAP_TYPE_VSM" };
    function Y0(i) {
      return W0[i.shadowMapType] || "SHADOWMAP_TYPE_BASIC";
    }
    var Z0 = { [fi]: "ENVMAP_MODE_REFRACTION" };
    function J0(i) {
      return i.envMap === false ? "ENVMAP_MODE_REFLECTION" : Z0[i.envMapMode] || "ENVMAP_MODE_REFLECTION";
    }
    var j0 = { [Ol]: "ENVMAP_BLENDING_MULTIPLY", [cu]: "ENVMAP_BLENDING_MIX", [hu]: "ENVMAP_BLENDING_ADD" };
    function K0(i) {
      return i.envMap === false ? "ENVMAP_BLENDING_NONE" : j0[i.combine] || "ENVMAP_BLENDING_NONE";
    }
    function q0(i, e, t, n) {
      let s = i.getContext(), r = t.defines, a = t.vertexShader, o = t.fragmentShader, l = Y0(t), c = t.envMapPMREM === true ? "ENVMAP_TYPE_PMREM" : "ENVMAP_TYPE_CUBE", h = J0(t), f = K0(t), u = k0(t), g = V0(r), _ = s.createProgram(), M, m, p = t.glslVersion ? "#version " + t.glslVersion + `
` : "";
      t.isRawShaderMaterial ? (M = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(yr).join(`
`), M.length > 0 && (M += `
`), m = ["#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g].filter(yr).join(`
`), m.length > 0 && (m += `
`)) : (M = [$u(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "", t.batching ? "#define USE_BATCHING" : "", t.batchingColor ? "#define USE_BATCHING_COLOR" : "", t.instancing ? "#define USE_INSTANCING" : "", t.instancingColor ? "#define USE_INSTANCING_COLOR" : "", t.instancingMorph ? "#define USE_INSTANCING_MORPH" : "", t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.map ? "#define USE_MAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + h : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.displacementMap ? "#define USE_DISPLACEMENTMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.mapUv ? "#define MAP_UV " + t.mapUv : "", t.alphaMapUv ? "#define ALPHAMAP_UV " + t.alphaMapUv : "", t.lightMapUv ? "#define LIGHTMAP_UV " + t.lightMapUv : "", t.aoMapUv ? "#define AOMAP_UV " + t.aoMapUv : "", t.emissiveMapUv ? "#define EMISSIVEMAP_UV " + t.emissiveMapUv : "", t.bumpMapUv ? "#define BUMPMAP_UV " + t.bumpMapUv : "", t.normalMapUv ? "#define NORMALMAP_UV " + t.normalMapUv : "", t.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + t.displacementMapUv : "", t.metalnessMapUv ? "#define METALNESSMAP_UV " + t.metalnessMapUv : "", t.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + t.roughnessMapUv : "", t.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + t.anisotropyMapUv : "", t.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + t.clearcoatMapUv : "", t.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + t.clearcoatNormalMapUv : "", t.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + t.clearcoatRoughnessMapUv : "", t.diffuseRoughnessMapUv ? "#define DIFFUSE_ROUGHNESSMAP_UV " + t.diffuseRoughnessMapUv : "", t.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + t.iridescenceMapUv : "", t.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + t.iridescenceThicknessMapUv : "", t.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + t.sheenColorMapUv : "", t.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + t.sheenRoughnessMapUv : "", t.specularMapUv ? "#define SPECULARMAP_UV " + t.specularMapUv : "", t.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + t.specularColorMapUv : "", t.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + t.specularIntensityMapUv : "", t.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + t.transmissionMapUv : "", t.thicknessMapUv ? "#define THICKNESSMAP_UV " + t.thicknessMapUv : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexNormals ? "#define HAS_NORMAL" : "", t.vertexColors ? "#define USE_COLOR" : "", t.vertexAlphas ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.skinning ? "#define USE_SKINNING" : "", t.morphTargets ? "#define USE_MORPHTARGETS" : "", t.morphNormals && t.flatShading === false ? "#define USE_MORPHNORMALS" : "", t.morphColors ? "#define USE_MORPHCOLORS" : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + t.morphTextureStride : "", t.morphTargetsCount > 0 ? "#define MORPHTARGETS_COUNT " + t.morphTargetsCount : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 modelMatrix;", "uniform mat4 modelViewMatrix;", "uniform mat4 projectionMatrix;", "uniform mat4 viewMatrix;", "uniform mat3 normalMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", "#ifdef USE_INSTANCING", "	attribute mat4 instanceMatrix;", "#endif", "#ifdef USE_INSTANCING_COLOR", "	attribute vec3 instanceColor;", "#endif", "#ifdef USE_INSTANCING_MORPH", "	uniform sampler2D morphTexture;", "#endif", "attribute vec3 position;", "attribute vec3 normal;", "attribute vec2 uv;", "#ifdef USE_UV1", "	attribute vec2 uv1;", "#endif", "#ifdef USE_UV2", "	attribute vec2 uv2;", "#endif", "#ifdef USE_UV3", "	attribute vec2 uv3;", "#endif", "#ifdef USE_TANGENT", "	attribute vec4 tangent;", "#endif", "#if defined( USE_COLOR_ALPHA )", "	attribute vec4 color;", "#elif defined( USE_COLOR )", "	attribute vec3 color;", "#endif", "#ifdef USE_SKINNING", "	attribute vec4 skinIndex;", "	attribute vec4 skinWeight;", "#endif", `
`].filter(yr).join(`
`), m = [$u(t), "#define SHADER_TYPE " + t.shaderType, "#define SHADER_NAME " + t.shaderName, g, t.useFog && t.fog ? "#define USE_FOG" : "", t.useFog && t.fogExp2 ? "#define FOG_EXP2" : "", t.alphaToCoverage ? "#define ALPHA_TO_COVERAGE" : "", t.map ? "#define USE_MAP" : "", t.matcap ? "#define USE_MATCAP" : "", t.envMap ? "#define USE_ENVMAP" : "", t.envMap ? "#define " + c : "", t.envMap ? "#define " + h : "", t.envMap ? "#define " + f : "", t.envMapPMREM ? "#define ENVMAP_MAX_LOD " + t.envMapMaxLod + ".0" : "", t.envMapPMREM ? "#define ENVMAP_SIZE " + t.envMapSize + ".0" : "", t.lightMap ? "#define USE_LIGHTMAP" : "", t.aoMap ? "#define USE_AOMAP" : "", t.bumpMap ? "#define USE_BUMPMAP" : "", t.normalMap ? "#define USE_NORMALMAP" : "", t.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "", t.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "", t.packedNormalMap ? "#define USE_PACKED_NORMALMAP" : "", t.emissiveMap ? "#define USE_EMISSIVEMAP" : "", t.anisotropy ? "#define USE_ANISOTROPY" : "", t.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "", t.clearcoat ? "#define USE_CLEARCOAT" : "", t.clearcoatMap ? "#define USE_CLEARCOATMAP" : "", t.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "", t.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "", t.diffuseRoughness ? "#define USE_DIFFUSE_ROUGHNESS" : "", t.diffuseRoughnessMap ? "#define USE_DIFFUSE_ROUGHNESSMAP" : "", t.dispersion ? "#define USE_DISPERSION" : "", t.retroreflection ? "#define USE_RETROREFLECTION" : "", t.iridescence ? "#define USE_IRIDESCENCE" : "", t.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "", t.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "", t.specularMap ? "#define USE_SPECULARMAP" : "", t.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "", t.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "", t.roughnessMap ? "#define USE_ROUGHNESSMAP" : "", t.metalnessMap ? "#define USE_METALNESSMAP" : "", t.alphaMap ? "#define USE_ALPHAMAP" : "", t.alphaTest ? "#define USE_ALPHATEST" : "", t.alphaHash ? "#define USE_ALPHAHASH" : "", t.sheen ? "#define USE_SHEEN" : "", t.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "", t.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "", t.transmission ? "#define USE_TRANSMISSION" : "", t.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "", t.thicknessMap ? "#define USE_THICKNESSMAP" : "", t.vertexTangents && t.flatShading === false ? "#define USE_TANGENT" : "", t.vertexColors || t.instancingColor ? "#define USE_COLOR" : "", t.vertexAlphas || t.batchingColor ? "#define USE_COLOR_ALPHA" : "", t.vertexUv1s ? "#define USE_UV1" : "", t.vertexUv2s ? "#define USE_UV2" : "", t.vertexUv3s ? "#define USE_UV3" : "", t.pointsUvs ? "#define USE_POINTS_UV" : "", t.gradientMap ? "#define USE_GRADIENTMAP" : "", t.flatShading ? "#define FLAT_SHADED" : "", t.doubleSided ? "#define DOUBLE_SIDED" : "", t.flipSided ? "#define FLIP_SIDED" : "", t.shadowMapEnabled ? "#define USE_SHADOWMAP" : "", t.shadowMapEnabled ? "#define " + l : "", t.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "", t.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "", t.decodeVideoTextureEmissive ? "#define DECODE_VIDEO_TEXTURE_EMISSIVE" : "", t.logarithmicDepthBuffer ? "#define USE_LOGARITHMIC_DEPTH_BUFFER" : "", t.reversedDepthBuffer ? "#define USE_REVERSED_DEPTH_BUFFER" : "", "uniform mat4 viewMatrix;", "uniform vec3 cameraPosition;", "uniform bool isOrthographic;", t.toneMapping !== Nn ? "#define TONE_MAPPING" : "", t.toneMapping !== Nn ? Ve.tonemapping_pars_fragment : "", t.toneMapping !== Nn ? H0("toneMapping", t.toneMapping) : "", t.dithering ? "#define DITHERING" : "", t.opaque ? "#define OPAQUE" : "", Ve.colorspace_pars_fragment, N0("linearToOutputTexel", t.outputColorSpace), B0(), t.useDepthPacking ? "#define DEPTH_PACKING " + t.depthPacking : "", `
`].filter(yr).join(`
`)), a = gc(a), a = Gu(a, t), a = zu(a, t), o = gc(o), o = Gu(o, t), o = zu(o, t), a = Xu(a), o = Xu(o), t.isRawShaderMaterial !== true && (p = `#version 300 es
`, M = [u, "#define attribute in", "#define varying out", "#define texture2D texture"].join(`
`) + `
` + M, m = ["#define varying in", t.glslVersion === nc ? "" : "layout(location = 0) out highp vec4 pc_fragColor;", t.glslVersion === nc ? "" : "#define gl_FragColor pc_fragColor", "#define gl_FragDepthEXT gl_FragDepth", "#define texture2D texture", "#define textureCube texture", "#define texture2DProj textureProj", "#define texture2DLodEXT textureLod", "#define texture2DProjLodEXT textureProjLod", "#define textureCubeLodEXT textureLod", "#define texture2DGradEXT textureGrad", "#define texture2DProjGradEXT textureProjGrad", "#define textureCubeGradEXT textureGrad"].join(`
`) + `
` + m);
      let b = p + M + a, w = p + m + o, E = Bu(s, s.VERTEX_SHADER, b), A = Bu(s, s.FRAGMENT_SHADER, w);
      s.attachShader(_, E), s.attachShader(_, A), t.index0AttributeName !== void 0 ? s.bindAttribLocation(_, 0, t.index0AttributeName) : t.hasPositionAttribute === true && s.bindAttribLocation(_, 0, "position"), s.linkProgram(_);
      function y(R) {
        if (i.debug.checkShaderErrors) {
          let F = s.getProgramInfoLog(_) || "", O = s.getShaderInfoLog(E) || "", P = s.getShaderInfoLog(A) || "", H = F.trim(), z = O.trim(), Z = P.trim(), V = true, j = true;
          if (s.getProgramParameter(_, s.LINK_STATUS) === false) if (V = false, typeof i.debug.onShaderError == "function") i.debug.onShaderError(s, _, E, A);
          else {
            let $ = Vu(s, E, "vertex"), q = Vu(s, A, "fragment");
            Ie("WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(_, s.VALIDATE_STATUS) + `

Material Name: ` + R.name + `
Material Type: ` + R.type + `

Program Info Log: ` + H + `
` + $ + `
` + q);
          }
          else H !== "" ? Pe("WebGLProgram: Program Info Log:", H) : (z === "" || Z === "") && (j = false);
          j && (R.diagnostics = { runnable: V, programLog: H, vertexShader: { log: z, prefix: M }, fragmentShader: { log: Z, prefix: m } });
        }
        s.deleteShader(E), s.deleteShader(A), d = new Ss(s, _), v = G0(s, _);
      }
      let d;
      this.getUniforms = function() {
        return d === void 0 && y(this), d;
      };
      let v;
      this.getAttributes = function() {
        return v === void 0 && y(this), v;
      };
      let U = t.rendererExtensionParallelShaderCompile === false;
      return this.isReady = function() {
        return U === false && (U = s.getProgramParameter(_, U0)), U;
      }, this.destroy = function() {
        n.releaseStatesOfProgram(this), s.deleteProgram(_), this.program = void 0;
      }, this.type = t.shaderType, this.name = t.shaderName, this.id = L0++, this.cacheKey = e, this.usedTimes = 1, this.program = _, this.vertexShader = E, this.fragmentShader = A, this;
    }
    var e_ = 0, _c = class {
      constructor() {
        this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
      }
      update(e, t, n) {
        let s = this._getShaderCacheForMaterial(e);
        return s.has(t) === false && (s.add(t), t.usedTimes++), s.has(n) === false && (s.add(n), n.usedTimes++), this;
      }
      remove(e) {
        let t = this.materialCache.get(e);
        for (let n of t) n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
        return this.materialCache.delete(e), this;
      }
      getVertexShaderStage(e) {
        return this._getShaderStage(e.vertexShader);
      }
      getFragmentShaderStage(e) {
        return this._getShaderStage(e.fragmentShader);
      }
      dispose() {
        this.shaderCache.clear(), this.materialCache.clear();
      }
      _getShaderCacheForMaterial(e) {
        let t = this.materialCache, n = t.get(e);
        return n === void 0 && (n = /* @__PURE__ */ new Set(), t.set(e, n)), n;
      }
      _getShaderStage(e) {
        let t = this.shaderCache, n = t.get(e);
        return n === void 0 && (n = new xc(e), t.set(e, n)), n;
      }
    }, xc = class {
      constructor(e) {
        this.id = e_++, this.code = e, this.usedTimes = 0;
      }
    };
    function t_(i) {
      return i === pi || i === xr || i === Sr;
    }
    function n_(i, e, t, n, s, r) {
      let a = new $s(), o = new _c(), l = /* @__PURE__ */ new Set(), c = [], h = /* @__PURE__ */ new Map(), f = n.logarithmicDepthBuffer, u = { MeshDepthMaterial: "depth", MeshDistanceMaterial: "distance", MeshNormalMaterial: "normal", MeshBasicMaterial: "basic", MeshLambertMaterial: "lambert", MeshPhongMaterial: "phong", MeshToonMaterial: "toon", MeshStandardMaterial: "physical", MeshPhysicalMaterial: "physical", MeshMatcapMaterial: "matcap", LineBasicMaterial: "basic", LineDashedMaterial: "dashed", PointsMaterial: "points", ShadowMaterial: "shadow", SpriteMaterial: "sprite" };
      function g(d) {
        return l.add(d), d === 0 ? "uv" : `uv${d}`;
      }
      function _(d, v, U, R, F, O) {
        let P = R.fog, H = F.geometry, z = d.isMeshStandardMaterial || d.isMeshLambertMaterial || d.isMeshPhongMaterial ? R.environment : null, Z = d.isMeshStandardMaterial || d.isMeshLambertMaterial && !d.envMap || d.isMeshPhongMaterial && !d.envMap, V = e.get(d.envMap || z, Z), j = u[d.type], $ = n.precision;
        d.precision !== null && ($ = n.getMaxPrecision(d.precision), $ !== d.precision && Pe("WebGLProgram.getParameters:", d.precision, "not supported, using", $, "instead."));
        let q = H.morphAttributes.position || H.morphAttributes.normal || H.morphAttributes.color, _e = q !== void 0 ? q.length : 0, K = 0;
        H.morphAttributes.position !== void 0 && (K = 1), H.morphAttributes.normal !== void 0 && (K = 2), H.morphAttributes.color !== void 0 && (K = 3);
        let Ee, X, oe, de;
        if (j) {
          let me = Bn[j];
          Ee = me.vertexShader, X = me.fragmentShader;
        } else {
          Ee = d.vertexShader, X = d.fragmentShader;
          let me = o.getVertexShaderStage(d), ke = o.getFragmentShaderStage(d);
          o.update(d, me, ke), oe = me.id, de = ke.id;
        }
        let Se = i.getRenderTarget(), se = i.state.buffers.depth.getReversed(), Fe = F.isInstancedMesh === true, rt = F.isBatchedMesh === true, Re = !!d.map, Ye = !!d.matcap, et = !!V, Xe = et && V.isPMREMTexture === true, wt = !!d.aoMap, ft = !!d.lightMap, en = !!d.bumpMap && d.wireframe === false, lt = !!d.normalMap, un = !!d.displacementMap, Ct = !!d.emissiveMap, Wt = !!d.metalnessMap, tn = !!d.roughnessMap, nn = d.anisotropy > 0, L = d.clearcoat > 0, sn = d.diffuseRoughness > 0, ct = d.dispersion > 0, ht = d.retroreflectivity > 0, le = d.iridescence > 0, vt = d.sheen > 0, we = d.transmission > 0, Ne = nn && !!d.anisotropyMap, T = L && !!d.clearcoatMap, x = L && !!d.clearcoatNormalMap, D = L && !!d.clearcoatRoughnessMap, ee = sn && !!d.diffuseRoughnessMap, J = le && !!d.iridescenceMap, re = le && !!d.iridescenceThicknessMap, ce = vt && !!d.sheenColorMap, W = vt && !!d.sheenRoughnessMap, Y = !!d.specularMap, ae = !!d.specularColorMap, ve = !!d.specularIntensityMap, I = we && !!d.transmissionMap, Q = we && !!d.thicknessMap, te = !!d.gradientMap, ie = !!d.alphaMap, fe = d.alphaTest > 0, pe = !!d.alphaHash, Ce = !!d.extensions, ne = Nn;
        d.toneMapped && (Se === null || Se.isXRRenderTarget === true) && (ne = i.toneMapping);
        let Be = Xe ? V.isCompressedCubeTexture ? V.image[0].mipmaps : V.mipmaps : null, be = { shaderID: j, shaderType: d.type, shaderName: d.name, vertexShader: Ee, fragmentShader: X, defines: d.defines, customVertexShaderID: oe, customFragmentShaderID: de, isRawShaderMaterial: d.isRawShaderMaterial === true, glslVersion: d.glslVersion, precision: $, batching: rt, batchingColor: rt && F._colorsTexture !== null, instancing: Fe, instancingColor: Fe && F.instanceColor !== null, instancingMorph: Fe && F.morphTexture !== null, outputColorSpace: Se === null ? i.outputColorSpace : Se.isXRRenderTarget === true ? Se.texture.colorSpace : Qe.workingColorSpace, alphaToCoverage: !!d.alphaToCoverage, map: Re, matcap: Ye, envMap: et, envMapMode: et && V.mapping, envMapPMREM: Xe, envMapMaxLod: Xe ? Be.length - 1 : null, envMapSize: Xe ? Be[0].width : null, aoMap: wt, lightMap: ft, bumpMap: en, normalMap: lt, displacementMap: un, emissiveMap: Ct, normalMapObjectSpace: lt && d.normalMapType === fu, normalMapTangentSpace: lt && d.normalMapType === Fo, packedNormalMap: lt && d.normalMapType === Fo && t_(d.normalMap.format), metalnessMap: Wt, roughnessMap: tn, anisotropy: nn, anisotropyMap: Ne, clearcoat: L, clearcoatMap: T, clearcoatNormalMap: x, clearcoatRoughnessMap: D, diffuseRoughness: sn, diffuseRoughnessMap: ee, dispersion: ct, retroreflection: ht, iridescence: le, iridescenceMap: J, iridescenceThicknessMap: re, sheen: vt, sheenColorMap: ce, sheenRoughnessMap: W, specularMap: Y, specularColorMap: ae, specularIntensityMap: ve, transmission: we, transmissionMap: I, thicknessMap: Q, gradientMap: te, opaque: d.transparent === false && d.blending === _s && d.alphaToCoverage === false, alphaMap: ie, alphaTest: fe, alphaHash: pe, combine: d.combine, mapUv: Re && g(d.map.channel), aoMapUv: wt && g(d.aoMap.channel), lightMapUv: ft && g(d.lightMap.channel), bumpMapUv: en && g(d.bumpMap.channel), normalMapUv: lt && g(d.normalMap.channel), displacementMapUv: un && g(d.displacementMap.channel), emissiveMapUv: Ct && g(d.emissiveMap.channel), metalnessMapUv: Wt && g(d.metalnessMap.channel), roughnessMapUv: tn && g(d.roughnessMap.channel), anisotropyMapUv: Ne && g(d.anisotropyMap.channel), clearcoatMapUv: T && g(d.clearcoatMap.channel), clearcoatNormalMapUv: x && g(d.clearcoatNormalMap.channel), clearcoatRoughnessMapUv: D && g(d.clearcoatRoughnessMap.channel), diffuseRoughnessMapUv: ee && g(d.diffuseRoughnessMap.channel), iridescenceMapUv: J && g(d.iridescenceMap.channel), iridescenceThicknessMapUv: re && g(d.iridescenceThicknessMap.channel), sheenColorMapUv: ce && g(d.sheenColorMap.channel), sheenRoughnessMapUv: W && g(d.sheenRoughnessMap.channel), specularMapUv: Y && g(d.specularMap.channel), specularColorMapUv: ae && g(d.specularColorMap.channel), specularIntensityMapUv: ve && g(d.specularIntensityMap.channel), transmissionMapUv: I && g(d.transmissionMap.channel), thicknessMapUv: Q && g(d.thicknessMap.channel), alphaMapUv: ie && g(d.alphaMap.channel), vertexTangents: !!H.attributes.tangent && (lt || nn), vertexNormals: !!H.attributes.normal, vertexColors: d.vertexColors, vertexAlphas: d.vertexColors === true && !!H.attributes.color && H.attributes.color.itemSize === 4, pointsUvs: F.isPoints === true && !!H.attributes.uv && (Re || ie), fog: !!P, useFog: d.fog === true, fogExp2: !!P && P.isFogExp2, flatShading: d.wireframe === false && (d.flatShading === true || H.attributes.normal === void 0 && lt === false && (d.isMeshLambertMaterial || d.isMeshPhongMaterial || d.isMeshStandardMaterial || d.isMeshPhysicalMaterial)), sizeAttenuation: d.sizeAttenuation === true, logarithmicDepthBuffer: f, reversedDepthBuffer: se, skinning: F.isSkinnedMesh === true, hasPositionAttribute: H.attributes.position !== void 0, morphTargets: H.morphAttributes.position !== void 0, morphNormals: H.morphAttributes.normal !== void 0, morphColors: H.morphAttributes.color !== void 0, morphTargetsCount: _e, morphTextureStride: K, numSunLights: v.sun.length, numDirLights: v.directional.length, numPointLights: v.point.length, numSpotLights: v.spot.length, numSpotLightMaps: v.spotLightMap.length, numRectAreaLights: v.rectArea.length, numHemiLights: v.hemi.length, numSunLightShadows: v.sunShadowMap.length, numDirLightShadows: v.directionalShadowMap.length, numPointLightShadows: v.pointShadowMap.length, numSpotLightShadows: v.spotShadowMap.length, numSpotLightShadowsWithMaps: v.numSpotLightShadowsWithMaps, numLightProbeGrids: O.filter((me) => me.texture !== null).length, numClippingPlanes: r.numPlanes, numClipIntersection: r.numIntersection, dithering: d.dithering, shadowMapEnabled: i.shadowMap.enabled && U.length > 0, shadowMapType: i.shadowMap.type, toneMapping: ne, decodeVideoTexture: Re && d.map.isVideoTexture === true && Qe.getTransfer(d.map.colorSpace) === Je, decodeVideoTextureEmissive: Ct && d.emissiveMap.isVideoTexture === true && Qe.getTransfer(d.emissiveMap.colorSpace) === Je, premultipliedAlpha: d.premultipliedAlpha, doubleSided: d.side === _t, flipSided: d.side === Ft, useDepthPacking: d.depthPacking >= 0, depthPacking: d.depthPacking || 0, index0AttributeName: d.index0AttributeName, extensionClipCullDistance: Ce && d.extensions.clipCullDistance === true && t.has("WEBGL_clip_cull_distance"), extensionMultiDraw: (Ce && d.extensions.multiDraw === true || rt) && t.has("WEBGL_multi_draw"), rendererExtensionParallelShaderCompile: t.has("KHR_parallel_shader_compile"), customProgramCacheKey: d.customProgramCacheKey() };
        return be.vertexUv1s = l.has(1), be.vertexUv2s = l.has(2), be.vertexUv3s = l.has(3), l.clear(), be;
      }
      function M(d) {
        let v = [];
        if (d.shaderID ? v.push(d.shaderID) : (v.push(d.customVertexShaderID), v.push(d.customFragmentShaderID)), d.defines !== void 0) for (let U in d.defines) v.push(U), v.push(d.defines[U]);
        return d.isRawShaderMaterial === false && (m(v, d), p(v, d)), v.push(d.customProgramCacheKey), v.join();
      }
      function m(d, v) {
        d.push(v.precision), d.push(v.outputColorSpace), d.push(v.envMapMode), d.push(v.envMapPMREM), d.push(v.envMapMaxLod), d.push(v.envMapSize), d.push(v.mapUv), d.push(v.alphaMapUv), d.push(v.lightMapUv), d.push(v.aoMapUv), d.push(v.bumpMapUv), d.push(v.normalMapUv), d.push(v.displacementMapUv), d.push(v.emissiveMapUv), d.push(v.metalnessMapUv), d.push(v.roughnessMapUv), d.push(v.anisotropyMapUv), d.push(v.clearcoatMapUv), d.push(v.clearcoatNormalMapUv), d.push(v.clearcoatRoughnessMapUv), d.push(v.diffuseRoughnessMapUv), d.push(v.iridescenceMapUv), d.push(v.iridescenceThicknessMapUv), d.push(v.sheenColorMapUv), d.push(v.sheenRoughnessMapUv), d.push(v.specularMapUv), d.push(v.specularColorMapUv), d.push(v.specularIntensityMapUv), d.push(v.transmissionMapUv), d.push(v.thicknessMapUv), d.push(v.combine), d.push(v.fogExp2), d.push(v.sizeAttenuation), d.push(v.morphTargetsCount), d.push(v.numSunLights), d.push(v.numDirLights), d.push(v.numPointLights), d.push(v.numSpotLights), d.push(v.numSpotLightMaps), d.push(v.numHemiLights), d.push(v.numRectAreaLights), d.push(v.numSunLightShadows), d.push(v.numDirLightShadows), d.push(v.numPointLightShadows), d.push(v.numSpotLightShadows), d.push(v.numSpotLightShadowsWithMaps), d.push(v.numLightProbeGrids), d.push(v.shadowMapType), d.push(v.toneMapping), d.push(v.numClippingPlanes), d.push(v.numClipIntersection), d.push(v.depthPacking);
      }
      function p(d, v) {
        a.disableAll(), v.instancing && a.enable(0), v.instancingColor && a.enable(1), v.instancingMorph && a.enable(2), v.matcap && a.enable(3), v.envMap && a.enable(4), v.normalMapObjectSpace && a.enable(5), v.normalMapTangentSpace && a.enable(6), v.clearcoat && a.enable(7), v.iridescence && a.enable(8), v.alphaTest && a.enable(9), v.vertexColors && a.enable(10), v.vertexAlphas && a.enable(11), v.vertexUv1s && a.enable(12), v.vertexUv2s && a.enable(13), v.vertexUv3s && a.enable(14), v.vertexTangents && a.enable(15), v.anisotropy && a.enable(16), v.alphaHash && a.enable(17), v.batching && a.enable(18), v.dispersion && a.enable(19), v.retroreflection && a.enable(24), v.diffuseRoughness && a.enable(25), v.batchingColor && a.enable(20), v.gradientMap && a.enable(21), v.packedNormalMap && a.enable(22), v.vertexNormals && a.enable(23), d.push(a.mask), a.disableAll(), v.fog && a.enable(0), v.useFog && a.enable(1), v.flatShading && a.enable(2), v.logarithmicDepthBuffer && a.enable(3), v.reversedDepthBuffer && a.enable(4), v.skinning && a.enable(5), v.morphTargets && a.enable(6), v.morphNormals && a.enable(7), v.morphColors && a.enable(8), v.premultipliedAlpha && a.enable(9), v.shadowMapEnabled && a.enable(10), v.doubleSided && a.enable(11), v.flipSided && a.enable(12), v.useDepthPacking && a.enable(13), v.dithering && a.enable(14), v.transmission && a.enable(15), v.sheen && a.enable(16), v.opaque && a.enable(17), v.pointsUvs && a.enable(18), v.decodeVideoTexture && a.enable(19), v.decodeVideoTextureEmissive && a.enable(20), v.alphaToCoverage && a.enable(21), v.numLightProbeGrids > 0 && a.enable(22), v.hasPositionAttribute && a.enable(23), d.push(a.mask);
      }
      function b(d) {
        let v = u[d.type], U;
        if (v) {
          let R = Bn[v];
          U = Au.clone(R.uniforms);
        } else U = d.uniforms;
        return U;
      }
      function w(d, v) {
        let U = h.get(v);
        return U !== void 0 ? ++U.usedTimes : (U = new q0(i, v, d, s), c.push(U), h.set(v, U)), U;
      }
      function E(d) {
        if (--d.usedTimes === 0) {
          let v = c.indexOf(d);
          c[v] = c[c.length - 1], c.pop(), h.delete(d.cacheKey), d.destroy();
        }
      }
      function A(d) {
        o.remove(d);
      }
      function y() {
        o.dispose();
      }
      return { getParameters: _, getProgramCacheKey: M, getUniforms: b, acquireProgram: w, releaseProgram: E, releaseShaderCache: A, programs: c, dispose: y };
    }
    function i_() {
      let i = /* @__PURE__ */ new WeakMap();
      function e(a) {
        return i.has(a);
      }
      function t(a) {
        let o = i.get(a);
        return o === void 0 && (o = {}, i.set(a, o)), o;
      }
      function n(a) {
        i.delete(a);
      }
      function s(a, o, l) {
        i.get(a)[o] = l;
      }
      function r() {
        i = /* @__PURE__ */ new WeakMap();
      }
      return { has: e, get: t, remove: n, update: s, dispose: r };
    }
    function s_(i, e) {
      return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.material.id !== e.material.id ? i.material.id - e.material.id : i.materialVariant !== e.materialVariant ? i.materialVariant - e.materialVariant : i.z !== e.z ? i.z - e.z : i.id - e.id;
    }
    function Qu(i, e) {
      return i.groupOrder !== e.groupOrder ? i.groupOrder - e.groupOrder : i.renderOrder !== e.renderOrder ? i.renderOrder - e.renderOrder : i.z !== e.z ? e.z - i.z : i.id - e.id;
    }
    function Wu() {
      let i = [], e = 0, t = [], n = [], s = [];
      function r() {
        e = 0, t.length = 0, n.length = 0, s.length = 0;
      }
      function a(u) {
        let g = 0;
        return u.isInstancedMesh && (g += 2), u.isSkinnedMesh && (g += 1), g;
      }
      function o(u, g, _, M, m, p) {
        let b = i[e];
        return b === void 0 ? (b = { id: u.id, object: u, geometry: g, material: _, materialVariant: a(u), groupOrder: M, renderOrder: u.renderOrder, z: m, group: p }, i[e] = b) : (b.id = u.id, b.object = u, b.geometry = g, b.material = _, b.materialVariant = a(u), b.groupOrder = M, b.renderOrder = u.renderOrder, b.z = m, b.group = p), e++, b;
      }
      function l(u, g, _, M, m, p, b) {
        b.reversedDepth === true && (m = -m);
        let w = o(u, g, _, M, m, p);
        _.transmission > 0 ? n.push(w) : _.transparent === true ? s.push(w) : t.push(w);
      }
      function c(u, g, _, M, m, p) {
        let b = o(u, g, _, M, m, p);
        _.transmission > 0 ? n.unshift(b) : _.transparent === true ? s.unshift(b) : t.unshift(b);
      }
      function h(u, g) {
        t.length > 1 && t.sort(u || s_), n.length > 1 && n.sort(g || Qu), s.length > 1 && s.sort(g || Qu);
      }
      function f() {
        for (let u = e, g = i.length; u < g; u++) {
          let _ = i[u];
          if (_.id === null) break;
          _.id = null, _.object = null, _.geometry = null, _.material = null, _.group = null;
        }
      }
      return { opaque: t, transmissive: n, transparent: s, init: r, push: l, unshift: c, finish: f, sort: h };
    }
    function r_() {
      let i = /* @__PURE__ */ new WeakMap();
      function e(n, s) {
        let r = i.get(n), a;
        return r === void 0 ? (a = new Wu(), i.set(n, [a])) : s >= r.length ? (a = new Wu(), r.push(a)) : a = r[s], a;
      }
      function t() {
        i = /* @__PURE__ */ new WeakMap();
      }
      return { get: e, dispose: t };
    }
    function a_() {
      let i = {};
      return { get: function(e) {
        if (i[e.id] !== void 0) return i[e.id];
        let t;
        switch (e.type) {
          case "SunLight":
          case "DirectionalLight":
            t = { direction: new B(), color: new Oe() };
            break;
          case "SpotLight":
            t = { position: new B(), direction: new B(), color: new Oe(), distance: 0, coneCos: 0, penumbraCos: 0, decay: 0 };
            break;
          case "PointLight":
            t = { position: new B(), color: new Oe(), distance: 0, decay: 0 };
            break;
          case "HemisphereLight":
            t = { direction: new B(), skyColor: new Oe(), groundColor: new Oe() };
            break;
          case "RectAreaLight":
            t = { color: new Oe(), position: new B(), halfWidth: new B(), halfHeight: new B() };
            break;
        }
        return i[e.id] = t, t;
      } };
    }
    function o_() {
      let i = {};
      return { get: function(e) {
        if (i[e.id] !== void 0) return i[e.id];
        let t;
        switch (e.type) {
          case "SunLight":
          case "DirectionalLight":
            t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Le() };
            break;
          case "SpotLight":
            t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Le() };
            break;
          case "PointLight":
            t = { shadowIntensity: 1, shadowBias: 0, shadowNormalBias: 0, shadowRadius: 1, shadowMapSize: new Le(), shadowCameraNear: 1, shadowCameraFar: 1e3 };
            break;
        }
        return i[e.id] = t, t;
      } };
    }
    var l_ = 0;
    function c_(i, e) {
      return (e.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (e.map ? 1 : 0) - (i.map ? 1 : 0);
    }
    function h_(i) {
      let e = new a_(), t = o_(), n = { version: 0, hash: { sunLength: -1, directionalLength: -1, pointLength: -1, spotLength: -1, rectAreaLength: -1, hemiLength: -1, numSunShadows: -1, numDirectionalShadows: -1, numPointShadows: -1, numSpotShadows: -1, numSpotMaps: -1 }, ambient: [0, 0, 0], sun: [], sunShadow: [], sunShadowMap: [], sunShadowMatrix: [], sunShadowCascade: [], directional: [], directionalShadow: [], directionalShadowMap: [], directionalShadowMatrix: [], spot: [], spotLightMap: [], spotShadow: [], spotShadowMap: [], spotLightMatrix: [], rectArea: [], rectAreaLTC1: null, rectAreaLTC2: null, point: [], pointShadow: [], pointShadowMap: [], pointShadowMatrix: [], hemi: [], numSpotLightShadowsWithMaps: 0 }, s = new B(), r = new je(), a = new je();
      function o(c) {
        let h = 0, f = 0, u = 0, g = 0, _ = 0, M = 0, m = 0, p = 0, b = 0, w = 0, E = 0, A = 0, y = 0, d = 0, v = 0, U = 0;
        c.sort(c_);
        for (let F = 0, O = c.length; F < O; F++) {
          let P = c[F], H = P.color, z = P.intensity, Z = P.distance, V = null;
          if (P.shadow && P.shadow.map && (P.shadow.map.texture.format === pi ? V = P.shadow.map.texture : V = P.shadow.map.depthTexture || P.shadow.map.texture), P.isAmbientLight) h += H.r * z, f += H.g * z, u += H.b * z;
          else if (P.isSunLight) {
            let j = e.get(P);
            if (j.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
              let $ = P.shadow, q = t.get(P);
              q.shadowIntensity = $.intensity, q.shadowBias = $.bias, q.shadowNormalBias = $.normalBias, q.shadowRadius = $.radius, q.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()), n.sunShadow[_] = q, n.sunShadowMap[_] = V;
              let _e = $.getViewportCount();
              for (let K = 0; K < _e; K++) n.sunShadowMatrix[M + K] = $.getMatrix(K), n.sunShadowCascade[M + K] = $._cascadeData[K];
              M += _e, _++;
            }
            n.sun[g] = j, g++;
          } else if (P.isDirectionalLight) {
            let j = e.get(P);
            if (j.color.copy(P.color).multiplyScalar(P.intensity), P.castShadow) {
              let $ = P.shadow, q = t.get(P);
              q.shadowIntensity = $.intensity, q.shadowBias = $.bias, q.shadowNormalBias = $.normalBias, q.shadowRadius = $.radius, q.shadowMapSize = $.mapSize, n.directionalShadow[m] = q, n.directionalShadowMap[m] = V, n.directionalShadowMatrix[m] = P.shadow.matrix, A++;
            }
            n.directional[m] = j, m++;
          } else if (P.isSpotLight) {
            let j = e.get(P);
            j.position.setFromMatrixPosition(P.matrixWorld), j.color.copy(H).multiplyScalar(z), j.distance = Z, j.coneCos = Math.cos(P.angle), j.penumbraCos = Math.cos(P.angle * (1 - P.penumbra)), j.decay = P.decay, n.spot[b] = j;
            let $ = P.shadow;
            if (P.map && (n.spotLightMap[v] = P.map, v++, $.updateMatrices(P), P.castShadow && U++), n.spotLightMatrix[b] = $.matrix, P.castShadow) {
              let q = t.get(P);
              q.shadowIntensity = $.intensity, q.shadowBias = $.bias, q.shadowNormalBias = $.normalBias, q.shadowRadius = $.radius, q.shadowMapSize = $.mapSize, n.spotShadow[b] = q, n.spotShadowMap[b] = V, d++;
            }
            b++;
          } else if (P.isRectAreaLight) {
            let j = e.get(P);
            j.color.copy(H).multiplyScalar(z), j.halfWidth.set(P.width * 0.5, 0, 0), j.halfHeight.set(0, P.height * 0.5, 0), n.rectArea[w] = j, w++;
          } else if (P.isPointLight) {
            let j = e.get(P);
            if (j.color.copy(P.color).multiplyScalar(P.intensity), j.distance = P.distance, j.decay = P.decay, P.castShadow) {
              let $ = P.shadow, q = t.get(P);
              q.shadowIntensity = $.intensity, q.shadowBias = $.bias, q.shadowNormalBias = $.normalBias, q.shadowRadius = $.radius, q.shadowMapSize = $.mapSize, q.shadowCameraNear = $.camera.near, q.shadowCameraFar = $.camera.far, n.pointShadow[p] = q, n.pointShadowMap[p] = V, n.pointShadowMatrix[p] = P.shadow.matrix, y++;
            }
            n.point[p] = j, p++;
          } else if (P.isHemisphereLight) {
            let j = e.get(P);
            j.skyColor.copy(P.color).multiplyScalar(z), j.groundColor.copy(P.groundColor).multiplyScalar(z), n.hemi[E] = j, E++;
          }
        }
        w > 0 && (i.has("OES_texture_float_linear") === true ? (n.rectAreaLTC1 = ge.LTC_FLOAT_1, n.rectAreaLTC2 = ge.LTC_FLOAT_2) : (n.rectAreaLTC1 = ge.LTC_HALF_1, n.rectAreaLTC2 = ge.LTC_HALF_2)), n.ambient[0] = h, n.ambient[1] = f, n.ambient[2] = u;
        let R = n.hash;
        (R.sunLength !== g || R.directionalLength !== m || R.pointLength !== p || R.spotLength !== b || R.rectAreaLength !== w || R.hemiLength !== E || R.numSunShadows !== _ || R.numDirectionalShadows !== A || R.numPointShadows !== y || R.numSpotShadows !== d || R.numSpotMaps !== v) && (n.sun.length = g, n.directional.length = m, n.spot.length = b, n.rectArea.length = w, n.point.length = p, n.hemi.length = E, n.sunShadow.length = _, n.sunShadowMap.length = _, n.sunShadowMatrix.length = M, n.sunShadowCascade.length = M, n.directionalShadow.length = A, n.directionalShadowMap.length = A, n.directionalShadowMatrix.length = A, n.pointShadow.length = y, n.pointShadowMap.length = y, n.pointShadowMatrix.length = y, n.spotShadow.length = d, n.spotShadowMap.length = d, n.spotLightMatrix.length = d + v - U, n.spotLightMap.length = v, n.numSpotLightShadowsWithMaps = U, R.sunLength = g, R.directionalLength = m, R.pointLength = p, R.spotLength = b, R.rectAreaLength = w, R.hemiLength = E, R.numSunShadows = _, R.numDirectionalShadows = A, R.numPointShadows = y, R.numSpotShadows = d, R.numSpotMaps = v, n.version = l_++);
      }
      function l(c, h) {
        let f = 0, u = 0, g = 0, _ = 0, M = 0, m = 0, p = h.matrixWorldInverse;
        for (let b = 0, w = c.length; b < w; b++) {
          let E = c[b];
          if (E.isSunLight) {
            let A = n.sun[f];
            A.direction.setFromMatrixPosition(E.matrixWorld), A.direction.transformDirection(p), f++;
          } else if (E.isDirectionalLight) {
            let A = n.directional[u];
            A.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), A.direction.sub(s), A.direction.transformDirection(p), u++;
          } else if (E.isSpotLight) {
            let A = n.spot[_];
            A.position.setFromMatrixPosition(E.matrixWorld), A.position.applyMatrix4(p), A.direction.setFromMatrixPosition(E.matrixWorld), s.setFromMatrixPosition(E.target.matrixWorld), A.direction.sub(s), A.direction.transformDirection(p), _++;
          } else if (E.isRectAreaLight) {
            let A = n.rectArea[M];
            A.position.setFromMatrixPosition(E.matrixWorld), A.position.applyMatrix4(p), a.identity(), r.copy(E.matrixWorld), r.premultiply(p), a.extractRotation(r), A.halfWidth.set(E.width * 0.5, 0, 0), A.halfHeight.set(0, E.height * 0.5, 0), A.halfWidth.applyMatrix4(a), A.halfHeight.applyMatrix4(a), M++;
          } else if (E.isPointLight) {
            let A = n.point[g];
            A.position.setFromMatrixPosition(E.matrixWorld), A.position.applyMatrix4(p), g++;
          } else if (E.isHemisphereLight) {
            let A = n.hemi[m];
            A.direction.setFromMatrixPosition(E.matrixWorld), A.direction.transformDirection(p), m++;
          }
        }
      }
      return { setup: o, setupView: l, state: n };
    }
    function Yu(i) {
      let e = new h_(i), t = [], n = [], s = [];
      function r(f) {
        h.camera = f, t.length = 0, n.length = 0, s.length = 0;
      }
      function a(f) {
        f.isLightProbeGrid ? s.push(f) : t.push(f);
      }
      function o(f) {
        n.push(f);
      }
      function l() {
        e.setup(t), s.sort((f, u) => f.priority - u.priority || f.id - u.id);
      }
      function c(f) {
        e.setupView(t, f);
      }
      let h = { lightsArray: t, shadowsArray: n, lightProbeGridArray: s, camera: null, lights: e, transmissionRenderTarget: {}, textureUnits: 0 };
      return { init: r, state: h, setupLights: l, setupLightsView: c, pushLight: a, pushShadow: o };
    }
    function u_(i) {
      let e = /* @__PURE__ */ new WeakMap();
      function t(s, r = 0) {
        let a = e.get(s), o;
        return a === void 0 ? (o = new Yu(i), e.set(s, [o])) : r >= a.length ? (o = new Yu(i), a.push(o)) : o = a[r], o;
      }
      function n() {
        e = /* @__PURE__ */ new WeakMap();
      }
      return { get: t, dispose: n };
    }
    var d_ = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, f_ = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`, p_ = [new B(1, 0, 0), new B(-1, 0, 0), new B(0, 1, 0), new B(0, -1, 0), new B(0, 0, 1), new B(0, 0, -1)], m_ = [new B(0, -1, 0), new B(0, -1, 0), new B(0, 0, 1), new B(0, 0, -1), new B(0, -1, 0), new B(0, -1, 0)], Zu = new je(), Mr = new B(), uc = new B();
    function g_(i, e, t) {
      let n = new oi(), s = new Le(), r = new Le(), a = new st(), o = new Da(), l = new Na(), c = {}, h = t.maxTextureSize, f = { [di]: Ft, [Ft]: di, [_t]: _t }, u = new Bt({ defines: { VSM_SAMPLES: 8 }, uniforms: { shadow_pass: { value: null }, resolution: { value: new Le() }, radius: { value: 4 } }, vertexShader: d_, fragmentShader: f_ }), g = u.clone();
      g.defines.HORIZONTAL_PASS = 1;
      let _ = new Lt();
      _.setAttribute("position", new ln(new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]), 3));
      let M = new nt(_, u), m = this;
      this.enabled = false, this.autoUpdate = true, this.needsUpdate = false, this.type = ur;
      let p = this.type;
      this.render = function(y, d, v) {
        if (m.enabled === false || m.autoUpdate === false && m.needsUpdate === false || y.length === 0) return;
        this.type === Xh && (Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."), this.type = ur);
        let U = i.getRenderTarget(), R = i.getActiveCubeFace(), F = i.getActiveMipmapLevel(), O = i.state;
        O.setBlending(Ii), O.buffers.depth.getReversed() === true ? O.buffers.color.setClear(0, 0, 0, 0) : O.buffers.color.setClear(1, 1, 1, 1), O.buffers.depth.setTest(true), O.setScissorTest(false);
        let P = p !== this.type;
        P && d.traverse(function(H) {
          H.material && (Array.isArray(H.material) ? H.material.forEach((z) => z.needsUpdate = true) : H.material.needsUpdate = true);
        });
        for (let H = 0, z = y.length; H < z; H++) {
          let Z = y[H], V = Z.shadow;
          if (V === void 0) {
            Pe("WebGLShadowMap:", Z, "has no shadow.");
            continue;
          }
          if (V.autoUpdate === false && V.needsUpdate === false) continue;
          s.copy(V.mapSize);
          let j = V.getFrameExtents();
          s.multiply(j), r.copy(V.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / j.x), s.x = r.x * j.x, V.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / j.y), s.y = r.y * j.y, V.mapSize.y = r.y));
          let $ = i.state.buffers.depth.getReversed();
          if (V.camera._reversedDepth = $, V.map === null || P === true) {
            if (V.map !== null && (V.map.depthTexture !== null && (V.map.depthTexture.dispose(), V.map.depthTexture = null), V.map.dispose()), this.type === gs) {
              if (Z.isPointLight) {
                Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");
                continue;
              }
              V.map = new jt(s.x, s.y, { format: pi, type: vn, minFilter: gt, magFilter: gt, generateMipmaps: false }), V.map.texture.name = Z.name + ".shadowMap", V.map.depthTexture = new jn(s.x, s.y, qt), V.map.depthTexture.name = Z.name + ".shadowMapDepth", V.map.depthTexture.format = In, V.map.depthTexture.compareFunction = null, V.map.depthTexture.minFilter = ut, V.map.depthTexture.magFilter = ut;
            } else Z.isPointLight ? (V.map = new Tr(s.x), V.map.depthTexture = new tr(s.x, Sn)) : (V.map = new jt(s.x, s.y), V.map.depthTexture = new jn(s.x, s.y, Sn)), V.map.depthTexture.name = Z.name + ".shadowMap", V.map.depthTexture.format = In, this.type === ur ? (V.map.depthTexture.compareFunction = $ ? ql : Kl, V.map.depthTexture.minFilter = gt, V.map.depthTexture.magFilter = gt) : (V.map.depthTexture.compareFunction = null, V.map.depthTexture.minFilter = ut, V.map.depthTexture.magFilter = ut);
            V.camera.updateProjectionMatrix();
          }
          V.map.isWebGLCubeRenderTarget !== true && (V.map.width !== s.x || V.map.height !== s.y) && V.map.setSize(s.x, s.y);
          let q = V.map.isWebGLCubeRenderTarget ? 6 : V.getViewportCount();
          Z.isPointLight !== true && V.updateMatrices(Z, v);
          let _e = (V.camera.layers.mask & 4294967294) !== 0 ? V.camera.layers : v.layers;
          for (let K = 0; K < q; K++) {
            let Ee = V.getCamera(K);
            if (Z.isPointLight) {
              let X = V.camera, oe = V.matrix, de = Z.distance || X.far;
              de !== X.far && (X.far = de, X.updateProjectionMatrix()), Mr.setFromMatrixPosition(Z.matrixWorld), X.position.copy(Mr), uc.copy(X.position), uc.add(p_[K]), X.up.copy(m_[K]), X.lookAt(uc), X.updateMatrixWorld(), oe.makeTranslation(-Mr.x, -Mr.y, -Mr.z), Zu.multiplyMatrices(X.projectionMatrix, X.matrixWorldInverse), V._frustum.setFromProjectionMatrix(Zu, X.coordinateSystem, X.reversedDepth);
            }
            if (V.map.isWebGLCubeRenderTarget) i.setRenderTarget(V.map, K), i.clear();
            else {
              K === 0 && (i.setRenderTarget(V.map), i.clear());
              let X = V.getViewport(K);
              a.set(r.x * X.x, r.y * X.y, r.x * X.z, r.y * X.w), O.viewport(a);
            }
            n = V.getFrustum(K), E(d, v, Ee, Z, _e, this.type);
          }
          V.isPointLightShadow !== true && this.type === gs && b(V, v), V.needsUpdate = false;
        }
        p = this.type, m.needsUpdate = false, i.setRenderTarget(U, R, F);
      };
      function b(y, d) {
        let v = e.update(M);
        u.defines.VSM_SAMPLES !== y.blurSamples && (u.defines.VSM_SAMPLES = y.blurSamples, g.defines.VSM_SAMPLES = y.blurSamples, u.needsUpdate = true, g.needsUpdate = true), y.mapPass === null ? y.mapPass = new jt(s.x, s.y, { format: pi, type: vn }) : (y.mapPass.width !== y.map.width || y.mapPass.height !== y.map.height) && y.mapPass.setSize(y.map.width, y.map.height), u.uniforms.shadow_pass.value = y.map.depthTexture, u.uniforms.resolution.value.set(y.map.width, y.map.height), u.uniforms.radius.value = y.radius, i.setRenderTarget(y.mapPass), i.clear(), i.renderBufferDirect(d, null, v, u, M, null), g.uniforms.shadow_pass.value = y.mapPass.texture, g.uniforms.resolution.value.set(y.map.width, y.map.height), g.uniforms.radius.value = y.radius, i.setRenderTarget(y.map), i.clear(), i.renderBufferDirect(d, null, v, g, M, null);
      }
      function w(y, d, v, U) {
        let R = null, F = v.isPointLight === true ? y.customDistanceMaterial : y.customDepthMaterial;
        if (F !== void 0) R = F;
        else if (R = v.isPointLight === true ? l : o, i.localClippingEnabled && d.clipShadows === true && Array.isArray(d.clippingPlanes) && d.clippingPlanes.length !== 0 || d.displacementMap && d.displacementScale !== 0 || d.alphaMap && d.alphaTest > 0 || d.map && d.alphaTest > 0 || d.alphaToCoverage === true) {
          let O = R.uuid, P = d.uuid, H = c[O];
          H === void 0 && (H = {}, c[O] = H);
          let z = H[P];
          z === void 0 && (z = R.clone(), H[P] = z, d.addEventListener("dispose", A)), R = z;
        }
        if (R.visible = d.visible, R.wireframe = d.wireframe, U === gs ? R.side = d.shadowSide !== null ? d.shadowSide : d.side : R.side = d.shadowSide !== null ? d.shadowSide : f[d.side], R.alphaMap = d.alphaMap, R.alphaTest = d.alphaToCoverage === true ? 0.5 : d.alphaTest, R.map = d.map, R.clipShadows = d.clipShadows, R.clippingPlanes = d.clippingPlanes, R.clipIntersection = d.clipIntersection, R.displacementMap = d.displacementMap, R.displacementScale = d.displacementScale, R.displacementBias = d.displacementBias, R.wireframeLinewidth = d.wireframeLinewidth, R.linewidth = d.linewidth, v.isPointLight === true && R.isMeshDistanceMaterial === true) {
          let O = i.properties.get(R);
          O.light = v;
        }
        return R;
      }
      function E(y, d, v, U, R, F) {
        if (y.visible === false) return;
        if (y.layers.test(R) && (y.isMesh || y.isLine || y.isPoints) && (y.castShadow || y.receiveShadow && F === gs) && (!y.frustumCulled || y.intersectsFrustum(n))) {
          y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse, y.matrixWorld);
          let H = e.update(y), z = y.material;
          if (Array.isArray(z)) {
            let Z = H.groups;
            for (let V = 0, j = Z.length; V < j; V++) {
              let $ = Z[V], q = z[$.materialIndex];
              if (q && q.visible) {
                let _e = w(y, q, U, F);
                y.onBeforeShadow(i, y, d, v, H, _e, $), i.renderBufferDirect(v, null, H, _e, y, $), y.onAfterShadow(i, y, d, v, H, _e, $);
              }
            }
          } else if (z.visible) {
            let Z = w(y, z, U, F);
            y.onBeforeShadow(i, y, d, v, H, Z, null), i.renderBufferDirect(v, null, H, Z, y, null), y.onAfterShadow(i, y, d, v, H, Z, null);
          }
        }
        let P = y.children;
        for (let H = 0, z = P.length; H < z; H++) E(P[H], d, v, U, R, F);
      }
      function A(y) {
        y.target.removeEventListener("dispose", A);
        for (let v in c) {
          let U = c[v], R = y.target.uuid;
          R in U && (U[R].dispose(), delete U[R]);
        }
      }
    }
    function __(i, e) {
      function t() {
        let I = false, Q = new st(), te = null, ie = new st(0, 0, 0, 0);
        return { setMask: function(fe) {
          te !== fe && !I && (i.colorMask(fe, fe, fe, fe), te = fe);
        }, setLocked: function(fe) {
          I = fe;
        }, setClear: function(fe, pe, Ce, ne, Be) {
          Be === true && (fe *= ne, pe *= ne, Ce *= ne), Q.set(fe, pe, Ce, ne), ie.equals(Q) === false && (i.clearColor(fe, pe, Ce, ne), ie.copy(Q));
        }, reset: function() {
          I = false, te = null, ie.set(-1, 0, 0, 0);
        } };
      }
      function n() {
        let I = false, Q = false, te = null, ie = null, fe = null;
        return { setReversed: function(pe) {
          if (Q !== pe) {
            let Ce = e.get("EXT_clip_control");
            pe ? Ce.clipControlEXT(Ce.LOWER_LEFT_EXT, Ce.ZERO_TO_ONE_EXT) : Ce.clipControlEXT(Ce.LOWER_LEFT_EXT, Ce.NEGATIVE_ONE_TO_ONE_EXT), Q = pe;
            let ne = fe;
            fe = null, this.setClear(ne);
          }
        }, getReversed: function() {
          return Q;
        }, setTest: function(pe) {
          pe ? se(i.DEPTH_TEST) : Fe(i.DEPTH_TEST);
        }, setMask: function(pe) {
          te !== pe && !I && (i.depthMask(pe), te = pe);
        }, setFunc: function(pe) {
          if (Q && (pe = Tu[pe]), ie !== pe) {
            switch (pe) {
              case Sa:
                i.depthFunc(i.NEVER);
                break;
              case va:
                i.depthFunc(i.ALWAYS);
                break;
              case Ma:
                i.depthFunc(i.LESS);
                break;
              case ts:
                i.depthFunc(i.LEQUAL);
                break;
              case ya:
                i.depthFunc(i.EQUAL);
                break;
              case Ta:
                i.depthFunc(i.GEQUAL);
                break;
              case ba:
                i.depthFunc(i.GREATER);
                break;
              case Ea:
                i.depthFunc(i.NOTEQUAL);
                break;
              default:
                i.depthFunc(i.LEQUAL);
            }
            ie = pe;
          }
        }, setLocked: function(pe) {
          I = pe;
        }, setClear: function(pe) {
          fe !== pe && (fe = pe, Q && (pe = 1 - pe), i.clearDepth(pe));
        }, reset: function() {
          I = false, te = null, ie = null, fe = null, Q = false;
        } };
      }
      function s() {
        let I = false, Q = null, te = null, ie = null, fe = null, pe = null, Ce = null, ne = null, Be = null;
        return { setTest: function(be) {
          I || (be ? se(i.STENCIL_TEST) : Fe(i.STENCIL_TEST));
        }, setMask: function(be) {
          Q !== be && !I && (i.stencilMask(be), Q = be);
        }, setFunc: function(be, me, ke) {
          (te !== be || ie !== me || fe !== ke) && (i.stencilFunc(be, me, ke), te = be, ie = me, fe = ke);
        }, setOp: function(be, me, ke) {
          (pe !== be || Ce !== me || ne !== ke) && (i.stencilOp(be, me, ke), pe = be, Ce = me, ne = ke);
        }, setLocked: function(be) {
          I = be;
        }, setClear: function(be) {
          Be !== be && (i.clearStencil(be), Be = be);
        }, reset: function() {
          I = false, Q = null, te = null, ie = null, fe = null, pe = null, Ce = null, ne = null, Be = null;
        } };
      }
      let r = new t(), a = new n(), o = new s(), l = {}, c = /* @__PURE__ */ new WeakMap(), h = {}, f = {}, u = {}, g = /* @__PURE__ */ new WeakMap(), _ = [], M = null, m = false, p = null, b = null, w = null, E = null, A = null, y = null, d = null, v = new Oe(0, 0, 0), U = 0, R = false, F = null, O = null, P = null, H = null, z = null, Z = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS), V = false, j = 0, $ = i.getParameter(i.VERSION);
      $.indexOf("WebGL") !== -1 ? (j = parseFloat(/^WebGL (\d)/.exec($)[1]), V = j >= 1) : $.indexOf("OpenGL ES") !== -1 && (j = parseFloat(/^OpenGL ES (\d)/.exec($)[1]), V = j >= 2);
      let q = null, _e = {}, K = i.getParameter(i.SCISSOR_BOX), Ee = i.getParameter(i.VIEWPORT), X = new st().fromArray(K), oe = new st().fromArray(Ee);
      function de(I, Q, te, ie) {
        let fe = new Uint8Array(4), pe = i.createTexture();
        i.bindTexture(I, pe), i.texParameteri(I, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(I, i.TEXTURE_MAG_FILTER, i.NEAREST);
        for (let Ce = 0; Ce < te; Ce++) I === i.TEXTURE_3D || I === i.TEXTURE_2D_ARRAY ? i.texImage3D(Q, 0, i.RGBA, 1, 1, ie, 0, i.RGBA, i.UNSIGNED_BYTE, fe) : i.texImage2D(Q + Ce, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, fe);
        return pe;
      }
      let Se = {};
      Se[i.TEXTURE_2D] = de(i.TEXTURE_2D, i.TEXTURE_2D, 1), Se[i.TEXTURE_CUBE_MAP] = de(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), Se[i.TEXTURE_2D_ARRAY] = de(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), Se[i.TEXTURE_3D] = de(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1), r.setClear(0, 0, 0, 1), a.setClear(1), o.setClear(0), se(i.DEPTH_TEST), a.setFunc(ts), lt(false), un(Ul), se(i.CULL_FACE), ft(Ii);
      function se(I) {
        h[I] !== true && (i.enable(I), h[I] = true);
      }
      function Fe(I) {
        h[I] !== false && (i.disable(I), h[I] = false);
      }
      function rt(I, Q) {
        return I === i.FRAMEBUFFER ? u[i.DRAW_FRAMEBUFFER] === Q && u[i.READ_FRAMEBUFFER] === Q ? false : (i.bindFramebuffer(i.FRAMEBUFFER, Q), u[i.DRAW_FRAMEBUFFER] = Q, u[i.READ_FRAMEBUFFER] = Q, true) : u[I] === Q ? false : (i.bindFramebuffer(I, Q), u[I] = Q, true);
      }
      function Re(I) {
        return I === i.FRAMEBUFFER && (I = i.DRAW_FRAMEBUFFER), u[I] || null;
      }
      function Ye(I, Q) {
        let te = _, ie = false;
        if (I) {
          te = g.get(Q), te === void 0 && (te = [], g.set(Q, te));
          let fe = I.textures;
          if (te.length !== fe.length || te[0] !== i.COLOR_ATTACHMENT0) {
            for (let pe = 0, Ce = fe.length; pe < Ce; pe++) te[pe] = i.COLOR_ATTACHMENT0 + pe;
            te.length = fe.length, ie = true;
          }
        } else te[0] !== i.BACK && (te[0] = i.BACK, ie = true);
        ie && i.drawBuffers(te);
      }
      function et(I) {
        return M !== I ? (i.useProgram(I), M = I, true) : false;
      }
      let Xe = { [wi]: i.FUNC_ADD, [Qh]: i.FUNC_SUBTRACT, [Wh]: i.FUNC_REVERSE_SUBTRACT };
      Xe[Yh] = i.MIN, Xe[Zh] = i.MAX;
      let wt = { [Jh]: i.ZERO, [jh]: i.ONE, [Kh]: i.SRC_COLOR, [Dl]: i.SRC_ALPHA, [su]: i.SRC_ALPHA_SATURATE, [nu]: i.DST_COLOR, [eu]: i.DST_ALPHA, [qh]: i.ONE_MINUS_SRC_COLOR, [Nl]: i.ONE_MINUS_SRC_ALPHA, [iu]: i.ONE_MINUS_DST_COLOR, [tu]: i.ONE_MINUS_DST_ALPHA, [ru]: i.CONSTANT_COLOR, [au]: i.ONE_MINUS_CONSTANT_COLOR, [ou]: i.CONSTANT_ALPHA, [lu]: i.ONE_MINUS_CONSTANT_ALPHA };
      function ft(I, Q, te, ie, fe, pe, Ce, ne, Be, be) {
        if (I === Ii) {
          m === true && (Fe(i.BLEND), m = false);
          return;
        }
        if (m === false && (se(i.BLEND), m = true), I !== $h) {
          if (I !== p || be !== R) {
            if ((b !== wi || A !== wi) && (i.blendEquation(i.FUNC_ADD), b = wi, A = wi), be) switch (I) {
              case _s:
                i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                break;
              case cn:
                i.blendFunc(i.ONE, i.ONE);
                break;
              case Ll:
                i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
                break;
              case Fl:
                i.blendFuncSeparate(i.DST_COLOR, i.ONE_MINUS_SRC_ALPHA, i.ZERO, i.ONE);
                break;
              default:
                Ie("WebGLState: Invalid blending: ", I);
                break;
            }
            else switch (I) {
              case _s:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
                break;
              case cn:
                i.blendFuncSeparate(i.SRC_ALPHA, i.ONE, i.ONE, i.ONE);
                break;
              case Ll:
                Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");
                break;
              case Fl:
                Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");
                break;
              default:
                Ie("WebGLState: Invalid blending: ", I);
                break;
            }
            w = null, E = null, y = null, d = null, v.set(0, 0, 0), U = 0, p = I, R = be;
          }
          return;
        }
        fe = fe || Q, pe = pe || te, Ce = Ce || ie, (Q !== b || fe !== A) && (i.blendEquationSeparate(Xe[Q], Xe[fe]), b = Q, A = fe), (te !== w || ie !== E || pe !== y || Ce !== d) && (i.blendFuncSeparate(wt[te], wt[ie], wt[pe], wt[Ce]), w = te, E = ie, y = pe, d = Ce), (ne.equals(v) === false || Be !== U) && (i.blendColor(ne.r, ne.g, ne.b, Be), v.copy(ne), U = Be), p = I, R = false;
      }
      function en(I, Q) {
        I.side === _t ? Fe(i.CULL_FACE) : se(i.CULL_FACE);
        let te = I.side === Ft;
        Q && (te = !te), lt(te), I.blending === _s && I.transparent === false ? ft(Ii) : ft(I.blending, I.blendEquation, I.blendSrc, I.blendDst, I.blendEquationAlpha, I.blendSrcAlpha, I.blendDstAlpha, I.blendColor, I.blendAlpha, I.premultipliedAlpha), a.setFunc(I.depthFunc), a.setTest(I.depthTest), a.setMask(I.depthWrite), r.setMask(I.colorWrite);
        let ie = I.stencilWrite;
        o.setTest(ie), ie && (o.setMask(I.stencilWriteMask), o.setFunc(I.stencilFunc, I.stencilRef, I.stencilFuncMask), o.setOp(I.stencilFail, I.stencilZFail, I.stencilZPass)), Wt(I.polygonOffset, I.polygonOffsetFactor, I.polygonOffsetUnits), I.alphaToCoverage === true ? se(i.SAMPLE_ALPHA_TO_COVERAGE) : Fe(i.SAMPLE_ALPHA_TO_COVERAGE);
      }
      function lt(I) {
        F !== I && (I ? i.frontFace(i.CW) : i.frontFace(i.CCW), F = I);
      }
      function un(I) {
        I !== Gh ? (se(i.CULL_FACE), I !== O && (I === Ul ? i.cullFace(i.BACK) : I === zh ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : Fe(i.CULL_FACE), O = I;
      }
      function Ct(I) {
        I !== P && (V && i.lineWidth(I), P = I);
      }
      function Wt(I, Q, te) {
        I ? (se(i.POLYGON_OFFSET_FILL), (H !== Q || z !== te) && (H = Q, z = te, a.getReversed() && (Q = -Q, te = -te), i.polygonOffset(Q, te))) : Fe(i.POLYGON_OFFSET_FILL);
      }
      function tn(I) {
        I ? se(i.SCISSOR_TEST) : Fe(i.SCISSOR_TEST);
      }
      function nn(I) {
        I === void 0 && (I = i.TEXTURE0 + Z - 1), q !== I && (i.activeTexture(I), q = I);
      }
      function L(I, Q, te) {
        te === void 0 && (q === null ? te = i.TEXTURE0 + Z - 1 : te = q);
        let ie = _e[te];
        ie === void 0 && (ie = { type: void 0, texture: void 0 }, _e[te] = ie), (ie.type !== I || ie.texture !== Q) && (q !== te && (i.activeTexture(te), q = te), i.bindTexture(I, Q || Se[I]), ie.type = I, ie.texture = Q);
      }
      function sn() {
        let I = _e[q];
        I !== void 0 && I.type !== void 0 && (i.bindTexture(I.type, null), I.type = void 0, I.texture = void 0);
      }
      function ct() {
        try {
          i.compressedTexImage2D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function ht() {
        try {
          i.compressedTexImage3D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function le() {
        try {
          i.texSubImage2D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function vt() {
        try {
          i.texSubImage3D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function we() {
        try {
          i.compressedTexSubImage2D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function Ne() {
        try {
          i.compressedTexSubImage3D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function T() {
        try {
          i.texStorage2D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function x() {
        try {
          i.texStorage3D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function D() {
        try {
          i.texImage2D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function ee() {
        try {
          i.texImage3D(...arguments);
        } catch (I) {
          Ie("WebGLState:", I);
        }
      }
      function J(I) {
        return f[I] !== void 0 ? f[I] : i.getParameter(I);
      }
      function re(I, Q) {
        f[I] !== Q && (i.pixelStorei(I, Q), f[I] = Q);
      }
      function ce(I) {
        X.equals(I) === false && (i.scissor(I.x, I.y, I.z, I.w), X.copy(I));
      }
      function W(I) {
        oe.equals(I) === false && (i.viewport(I.x, I.y, I.z, I.w), oe.copy(I));
      }
      function Y(I, Q) {
        let te = c.get(Q);
        te === void 0 && (te = /* @__PURE__ */ new WeakMap(), c.set(Q, te));
        let ie = te.get(I);
        ie === void 0 && (ie = i.getUniformBlockIndex(Q, I.name), i.uniformBlockBinding(Q, ie, ie), te.set(I, ie));
      }
      function ae(I, Q, te) {
        let fe = c.get(Q).get(I);
        l[fe] !== te && (i.bindBufferBase(i.UNIFORM_BUFFER, fe, te), l[fe] = te);
      }
      function ve() {
        i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(true, true, true, true), i.clearColor(0, 0, 0, 0), i.depthMask(true), i.depthFunc(i.LESS), a.setReversed(false), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), i.pixelStorei(i.PACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_ALIGNMENT, 4), i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, false), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, i.BROWSER_DEFAULT_WEBGL), i.pixelStorei(i.PACK_ROW_LENGTH, 0), i.pixelStorei(i.PACK_SKIP_PIXELS, 0), i.pixelStorei(i.PACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_ROW_LENGTH, 0), i.pixelStorei(i.UNPACK_IMAGE_HEIGHT, 0), i.pixelStorei(i.UNPACK_SKIP_PIXELS, 0), i.pixelStorei(i.UNPACK_SKIP_ROWS, 0), i.pixelStorei(i.UNPACK_SKIP_IMAGES, 0), h = {}, f = {}, q = null, _e = {}, u = {}, l = {}, g = /* @__PURE__ */ new WeakMap(), _ = [], M = null, m = false, p = null, b = null, w = null, E = null, A = null, y = null, d = null, v = new Oe(0, 0, 0), U = 0, R = false, F = null, O = null, P = null, H = null, z = null, X.set(0, 0, i.canvas.width, i.canvas.height), oe.set(0, 0, i.canvas.width, i.canvas.height), r.reset(), a.reset(), o.reset();
      }
      return { buffers: { color: r, depth: a, stencil: o }, enable: se, disable: Fe, bindFramebuffer: rt, getBoundFramebuffer: Re, drawBuffers: Ye, useProgram: et, setBlending: ft, setMaterial: en, setFlipSided: lt, setCullFace: un, setLineWidth: Ct, setPolygonOffset: Wt, setScissorTest: tn, activeTexture: nn, bindTexture: L, unbindTexture: sn, compressedTexImage2D: ct, compressedTexImage3D: ht, texImage2D: D, texImage3D: ee, pixelStorei: re, getParameter: J, updateUBOMapping: Y, uniformBlockBinding: ae, texStorage2D: T, texStorage3D: x, texSubImage2D: le, texSubImage3D: vt, compressedTexSubImage2D: we, compressedTexSubImage3D: Ne, scissor: ce, viewport: W, reset: ve };
    }
    function x_(i, e, t, n, s, r, a) {
      let o = e.has("WEBGL_multisampled_render_to_texture") ? e.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? false : /OculusBrowser/g.test(navigator.userAgent), c = new Le(), h = /* @__PURE__ */ new WeakMap(), f = /* @__PURE__ */ new Set(), u, g = /* @__PURE__ */ new WeakMap(), _ = /* @__PURE__ */ new Set(), M = new FinalizationRegistry((T) => _.delete(T)), m = false;
      try {
        m = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
      } catch {
      }
      function p(T, x) {
        return m ? new OffscreenCanvas(T, x) : is("canvas");
      }
      function b(T, x, D) {
        let ee = 1, J = Ne(T);
        if ((J.width > D || J.height > D) && (ee = D / Math.max(J.width, J.height)), ee < 1) if (typeof HTMLImageElement < "u" && T instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && T instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && T instanceof ImageBitmap || typeof VideoFrame < "u" && T instanceof VideoFrame) {
          let re = Math.floor(ee * J.width), ce = Math.floor(ee * J.height);
          u === void 0 && (u = p(re, ce));
          let W = x ? p(re, ce) : u;
          return W.width = re, W.height = ce, W.getContext("2d").drawImage(T, 0, 0, re, ce), Pe("WebGLRenderer: Texture has been resized from (" + J.width + "x" + J.height + ") to (" + re + "x" + ce + ")."), W;
        } else return "data" in T && Pe("WebGLRenderer: Image in DataTexture is too big (" + J.width + "x" + J.height + ")."), T;
        return T;
      }
      function w(T) {
        return T.type === qt && (e.has("OES_texture_float_linear") === false || e.has("EXT_color_buffer_float") === false) ? false : T.generateMipmaps;
      }
      function E(T) {
        i.generateMipmap(T);
      }
      function A(T) {
        return T.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : T.isWebGL3DRenderTarget ? i.TEXTURE_3D : T.isWebGLArrayRenderTarget || T.isCompressedArrayTexture ? i.TEXTURE_2D_ARRAY : i.TEXTURE_2D;
      }
      function y(T, x, D, ee, J, re = false) {
        if (T !== null) {
          if (i[T] !== void 0) return i[T];
          Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '" + T + "'");
        }
        let ce;
        ee && (ce = e.get("EXT_texture_norm16"), ce || Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));
        let W = x;
        if (x === i.RED && (D === i.FLOAT && (W = i.R32F), D === i.HALF_FLOAT && (W = i.R16F), D === i.UNSIGNED_BYTE && (W = i.R8), D === i.UNSIGNED_SHORT && ce && (W = ce.R16_EXT), D === i.SHORT && ce && (W = ce.R16_SNORM_EXT)), x === i.RED_INTEGER && (D === i.UNSIGNED_BYTE && (W = i.R8UI), D === i.UNSIGNED_SHORT && (W = i.R16UI), D === i.UNSIGNED_INT && (W = i.R32UI), D === i.BYTE && (W = i.R8I), D === i.SHORT && (W = i.R16I), D === i.INT && (W = i.R32I)), x === i.RG && (D === i.FLOAT && (W = i.RG32F), D === i.HALF_FLOAT && (W = i.RG16F), D === i.UNSIGNED_BYTE && (W = i.RG8), D === i.UNSIGNED_SHORT && ce && (W = ce.RG16_EXT), D === i.SHORT && ce && (W = ce.RG16_SNORM_EXT)), x === i.RG_INTEGER && (D === i.UNSIGNED_BYTE && (W = i.RG8UI), D === i.UNSIGNED_SHORT && (W = i.RG16UI), D === i.UNSIGNED_INT && (W = i.RG32UI), D === i.BYTE && (W = i.RG8I), D === i.SHORT && (W = i.RG16I), D === i.INT && (W = i.RG32I)), x === i.RGB_INTEGER && (D === i.UNSIGNED_BYTE && (W = i.RGB8UI), D === i.UNSIGNED_SHORT && (W = i.RGB16UI), D === i.UNSIGNED_INT && (W = i.RGB32UI), D === i.BYTE && (W = i.RGB8I), D === i.SHORT && (W = i.RGB16I), D === i.INT && (W = i.RGB32I)), x === i.RGBA_INTEGER && (D === i.UNSIGNED_BYTE && (W = i.RGBA8UI), D === i.UNSIGNED_SHORT && (W = i.RGBA16UI), D === i.UNSIGNED_INT && (W = i.RGBA32UI), D === i.BYTE && (W = i.RGBA8I), D === i.SHORT && (W = i.RGBA16I), D === i.INT && (W = i.RGBA32I)), x === i.RGB && (D === i.UNSIGNED_SHORT && ce && (W = ce.RGB16_EXT), D === i.SHORT && ce && (W = ce.RGB16_SNORM_EXT), D === i.UNSIGNED_INT_5_9_9_9_REV && (W = i.RGB9_E5), D === i.UNSIGNED_INT_10F_11F_11F_REV && (W = i.R11F_G11F_B10F)), x === i.RGBA) {
          let Y = re ? Gs : Qe.getTransfer(J);
          D === i.FLOAT && (W = i.RGBA32F), D === i.HALF_FLOAT && (W = i.RGBA16F), D === i.UNSIGNED_BYTE && (W = Y === Je ? i.SRGB8_ALPHA8 : i.RGBA8), D === i.UNSIGNED_SHORT && ce && (W = ce.RGBA16_EXT), D === i.SHORT && ce && (W = ce.RGBA16_SNORM_EXT), D === i.UNSIGNED_SHORT_4_4_4_4 && (W = i.RGBA4), D === i.UNSIGNED_SHORT_5_5_5_1 && (W = i.RGB5_A1);
        }
        return (W === i.R16F || W === i.R32F || W === i.RG16F || W === i.RG32F || W === i.RGBA16F || W === i.RGBA32F) && e.get("EXT_color_buffer_float"), W;
      }
      function d(T, x) {
        let D;
        return T ? x === null || x === Sn || x === Ui ? D = i.DEPTH24_STENCIL8 : x === qt ? D = i.DEPTH32F_STENCIL8 : x === xs && (D = i.DEPTH24_STENCIL8, Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")) : x === null || x === Sn || x === Ui ? D = i.DEPTH_COMPONENT24 : x === qt ? D = i.DEPTH_COMPONENT32F : x === xs && (D = i.DEPTH_COMPONENT16), D;
      }
      function v(T, x) {
        return w(T) === true || T.isFramebufferTexture && T.minFilter !== ut && T.minFilter !== gt ? Math.log2(Math.max(x.width, x.height)) + 1 : T.mipmaps.length > 0 ? T.mipmaps.length : T.isCompressedTexture && Array.isArray(T.image) ? x.mipmaps.length : 1;
      }
      function U(T) {
        let x = new WeakRef(T);
        n.get(T).__ref = x, _.add(x), M.register(T, x, x);
      }
      function R(T) {
        let x = n.get(T).__ref;
        x !== void 0 && (_.delete(x), M.unregister(x));
      }
      function F(T) {
        P(T.target);
      }
      function O(T) {
        H(T.target);
      }
      function P(T) {
        T.removeEventListener("dispose", F), R(T), Z(T), T.isVideoTexture && h.delete(T), T.isHTMLTexture && f.delete(T);
      }
      function H(T) {
        T.removeEventListener("dispose", O), R(T), j(T);
      }
      function z() {
        for (let T of _) {
          let x = T.deref();
          x !== void 0 && (x.isRenderTarget === true ? H(x) : P(x));
        }
        _.clear(), f.clear();
      }
      function Z(T) {
        let x = n.get(T);
        if (x.__webglInit === void 0) return;
        let D = T.source, ee = g.get(D);
        if (ee) {
          let J = ee[x.__cacheKey];
          J.usedTimes--, J.usedTimes === 0 && V(T), Object.keys(ee).length === 0 && g.delete(D);
        }
        n.remove(T);
      }
      function V(T) {
        let x = n.get(T);
        i.deleteTexture(x.__webglTexture);
        let D = T.source, ee = g.get(D);
        delete ee[x.__cacheKey], a.memory.textures--;
      }
      function j(T) {
        let x = n.get(T);
        x.__depthDisposeCallback && x.__depthDisposeCallback();
        let D = T.depthTexture;
        if (D && D.renderTarget === T && P(D), T.isWebGLCubeRenderTarget) for (let J = 0; J < 6; J++) {
          if (Array.isArray(x.__webglFramebuffer[J])) for (let re = 0; re < x.__webglFramebuffer[J].length; re++) i.deleteFramebuffer(x.__webglFramebuffer[J][re]);
          else i.deleteFramebuffer(x.__webglFramebuffer[J]);
          x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer[J]);
        }
        else {
          if (Array.isArray(x.__webglFramebuffer)) for (let J = 0; J < x.__webglFramebuffer.length; J++) i.deleteFramebuffer(x.__webglFramebuffer[J]);
          else i.deleteFramebuffer(x.__webglFramebuffer);
          if (x.__webglDepthbuffer && i.deleteRenderbuffer(x.__webglDepthbuffer), x.__webglMultisampledFramebuffer && i.deleteFramebuffer(x.__webglMultisampledFramebuffer), x.__webglColorRenderbuffer) for (let J = 0; J < x.__webglColorRenderbuffer.length; J++) x.__webglColorRenderbuffer[J] && i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);
          x.__webglDepthRenderbuffer && i.deleteRenderbuffer(x.__webglDepthRenderbuffer);
        }
        let ee = T.textures;
        for (let J = 0, re = ee.length; J < re; J++) {
          let ce = n.get(ee[J]);
          ce.__webglTexture && (i.deleteTexture(ce.__webglTexture), a.memory.textures--), n.remove(ee[J]);
        }
        n.remove(T);
      }
      let $ = 0;
      function q() {
        $ = 0;
      }
      function _e() {
        return $;
      }
      function K(T) {
        $ = T;
      }
      function Ee() {
        let T = $;
        return T >= s.maxTextures && Pe("WebGLTextures: Trying to use " + (T + 1) + " texture units while this GPU supports only " + s.maxTextures), $ += 1, T;
      }
      function X(T) {
        let x = [];
        return x.push(T.wrapS), x.push(T.wrapT), x.push(T.wrapR || 0), x.push(T.magFilter), x.push(T.minFilter), x.push(T.anisotropy), x.push(T.internalFormat), x.push(T.format), x.push(T.type), x.push(T.generateMipmaps), x.push(T.mipmapsAutoUpdate), x.push(T.premultiplyAlpha), x.push(T.flipY), x.push(T.unpackAlignment), x.push(T.colorSpace), x.join();
      }
      function oe(T, x) {
        let D = n.get(T);
        if (T.isVideoTexture && vt(T), T.isRenderTargetTexture === false && T.isExternalTexture !== true && T.version > 0 && D.__version !== T.version) {
          let ee = T.image;
          if (ee === null) Pe("WebGLRenderer: Texture marked for update but no image data found.");
          else if (ee.complete === false) Pe("WebGLRenderer: Texture marked for update but image is incomplete");
          else {
            ft(D, T, x);
            return;
          }
        } else T.isExternalTexture && (D.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
        t.bindTexture(i.TEXTURE_2D, D.__webglTexture, i.TEXTURE0 + x);
      }
      function de(T, x) {
        let D = n.get(T);
        if (T.isRenderTargetTexture === false && T.version > 0 && D.__version !== T.version) {
          ft(D, T, x);
          return;
        } else T.isExternalTexture && (D.__webglTexture = T.sourceTexture ? T.sourceTexture : null);
        t.bindTexture(i.TEXTURE_2D_ARRAY, D.__webglTexture, i.TEXTURE0 + x);
      }
      function Se(T, x) {
        let D = n.get(T);
        if (T.isRenderTargetTexture === false && T.version > 0 && D.__version !== T.version) {
          ft(D, T, x);
          return;
        }
        t.bindTexture(i.TEXTURE_3D, D.__webglTexture, i.TEXTURE0 + x);
      }
      function se(T, x) {
        let D = n.get(T);
        if (T.version > 0 && D.__version !== T.version) {
          en(D, T, x);
          return;
        }
        t.bindTexture(i.TEXTURE_CUBE_MAP, D.__webglTexture, i.TEXTURE0 + x);
      }
      let Fe = { [Ri]: i.REPEAT, [Rn]: i.CLAMP_TO_EDGE, [Aa]: i.MIRRORED_REPEAT }, rt = { [ut]: i.NEAREST, [Za]: i.NEAREST_MIPMAP_NEAREST, [$l]: i.NEAREST_MIPMAP_LINEAR, [gt]: i.LINEAR, [uu]: i.LINEAR_MIPMAP_NEAREST, [Pi]: i.LINEAR_MIPMAP_LINEAR }, Re = { [mu]: i.NEVER, [ec]: i.ALWAYS, [gu]: i.LESS, [Kl]: i.LEQUAL, [_u]: i.EQUAL, [ql]: i.GEQUAL, [xu]: i.GREATER, [Su]: i.NOTEQUAL };
      function Ye(T, x) {
        let D = x.magFilter, ee = x.minFilter;
        if (x.type === qt && x.format !== In && x.format !== On && e.has("OES_texture_float_linear") === false && ((D !== ut || ee !== ut && ee !== Za) && on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."), D = ut, ee = ee !== ut && ee !== gt && x.mipmaps.length > 0 ? Za : ut), i.texParameteri(T, i.TEXTURE_WRAP_S, Fe[x.wrapS]), i.texParameteri(T, i.TEXTURE_WRAP_T, Fe[x.wrapT]), (T === i.TEXTURE_3D || T === i.TEXTURE_2D_ARRAY) && i.texParameteri(T, i.TEXTURE_WRAP_R, Fe[x.wrapR]), i.texParameteri(T, i.TEXTURE_MAG_FILTER, rt[D]), i.texParameteri(T, i.TEXTURE_MIN_FILTER, rt[ee]), x.compareFunction && (i.texParameteri(T, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(T, i.TEXTURE_COMPARE_FUNC, Re[x.compareFunction])), e.has("EXT_texture_filter_anisotropic") === true) {
          if (x.magFilter === ut || x.minFilter !== $l && x.minFilter !== Pi || x.type === qt && e.has("OES_texture_float_linear") === false) return;
          if (x.anisotropy > 1 || n.get(x).__currentAnisotropy) {
            let J = e.get("EXT_texture_filter_anisotropic");
            i.texParameterf(T, J.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(x.anisotropy, s.getMaxAnisotropy())), n.get(x).__currentAnisotropy = x.anisotropy;
          }
        }
      }
      function et(T, x) {
        let D = false;
        T.__webglInit === void 0 && (T.__webglInit = true, x.addEventListener("dispose", F), U(x));
        let ee = x.source, J = g.get(ee);
        J === void 0 && (J = {}, g.set(ee, J));
        let re = X(x);
        if (re !== T.__cacheKey) {
          J[re] === void 0 && (J[re] = { texture: i.createTexture(), usedTimes: 0 }, a.memory.textures++, D = true), J[re].usedTimes++;
          let ce = J[T.__cacheKey];
          ce !== void 0 && (J[T.__cacheKey].usedTimes--, ce.usedTimes === 0 && V(x)), T.__cacheKey = re, T.__webglTexture = J[re].texture;
        }
        return D;
      }
      function Xe(T, x, D) {
        return Math.floor(Math.floor(T / D) / x);
      }
      function wt(T, x, D, ee) {
        let re = T.updateRanges;
        if (re.length === 0) t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, x.width, x.height, D, ee, x.data);
        else {
          re.sort((ve, I) => ve.start - I.start);
          let ce = 0;
          for (let ve = 1; ve < re.length; ve++) {
            let I = re[ce], Q = re[ve], te = I.start + I.count, ie = Xe(Q.start, x.width, 4), fe = Xe(I.start, x.width, 4);
            Q.start <= te + 1 && ie === fe && Xe(Q.start + Q.count - 1, x.width, 4) === ie ? I.count = Math.max(I.count, Q.start + Q.count - I.start) : (++ce, re[ce] = Q);
          }
          re.length = ce + 1;
          let W = t.getParameter(i.UNPACK_ROW_LENGTH), Y = t.getParameter(i.UNPACK_SKIP_PIXELS), ae = t.getParameter(i.UNPACK_SKIP_ROWS);
          t.pixelStorei(i.UNPACK_ROW_LENGTH, x.width);
          for (let ve = 0, I = re.length; ve < I; ve++) {
            let Q = re[ve], te = Math.floor(Q.start / 4), ie = Math.ceil(Q.count / 4), fe = te % x.width, pe = Math.floor(te / x.width), Ce = ie, ne = 1;
            t.pixelStorei(i.UNPACK_SKIP_PIXELS, fe), t.pixelStorei(i.UNPACK_SKIP_ROWS, pe), t.texSubImage2D(i.TEXTURE_2D, 0, fe, pe, Ce, ne, D, ee, x.data);
          }
          T.clearUpdateRanges(), t.pixelStorei(i.UNPACK_ROW_LENGTH, W), t.pixelStorei(i.UNPACK_SKIP_PIXELS, Y), t.pixelStorei(i.UNPACK_SKIP_ROWS, ae);
        }
      }
      function ft(T, x, D) {
        let ee = i.TEXTURE_2D;
        (x.isDataArrayTexture || x.isCompressedArrayTexture) && (ee = i.TEXTURE_2D_ARRAY), x.isData3DTexture && (ee = i.TEXTURE_3D);
        let J = et(T, x), re = x.source;
        t.bindTexture(ee, T.__webglTexture, i.TEXTURE0 + D);
        let ce = n.get(re);
        if (re.version !== ce.__version || J === true) {
          if (t.activeTexture(i.TEXTURE0 + D), (typeof ImageBitmap < "u" && x.image instanceof ImageBitmap) === false) {
            let ne = Qe.getPrimaries(Qe.workingColorSpace), Be = x.colorSpace === qn ? null : Qe.getPrimaries(x.colorSpace), be = x.colorSpace === qn || ne === Be ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
            t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, be);
          }
          t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment);
          let Y = b(x.image, false, s.maxTextureSize);
          Y = we(x, Y);
          let ae = r.convert(x.format, x.colorSpace), ve = r.convert(x.type), I = y(x.internalFormat, ae, ve, x.normalized, x.colorSpace, x.isVideoTexture);
          Ye(ee, x);
          let Q, te = x.mipmaps, ie = x.isVideoTexture !== true, fe = ce.__version === void 0 || J === true, pe = re.dataReady, Ce = v(x, Y);
          if (x.isDepthTexture) I = d(x.format === On, x.type), fe && (ie ? t.texStorage2D(i.TEXTURE_2D, 1, I, Y.width, Y.height) : t.texImage2D(i.TEXTURE_2D, 0, I, Y.width, Y.height, 0, ae, ve, null));
          else if (x.isDataTexture) if (te.length > 0) {
            ie && fe && t.texStorage2D(i.TEXTURE_2D, Ce, I, te[0].width, te[0].height);
            for (let ne = 0, Be = te.length; ne < Be; ne++) Q = te[ne], ie ? pe && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, Q.width, Q.height, ae, ve, Q.data) : t.texImage2D(i.TEXTURE_2D, ne, I, Q.width, Q.height, 0, ae, ve, Q.data);
            x.generateMipmaps = false;
          } else ie ? (fe && t.texStorage2D(i.TEXTURE_2D, Ce, I, Y.width, Y.height), pe && wt(x, Y, ae, ve)) : t.texImage2D(i.TEXTURE_2D, 0, I, Y.width, Y.height, 0, ae, ve, Y.data);
          else if (x.isCompressedTexture) if (x.isCompressedArrayTexture) {
            ie && fe && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ce, I, te[0].width, te[0].height, Y.depth);
            for (let ne = 0, Be = te.length; ne < Be; ne++) if (Q = te[ne], x.format !== Mn) if (ae !== null) if (ie) {
              if (pe) if (x.layerUpdates.size > 0) {
                let be = cc(Q.width, Q.height, x.format, x.type);
                for (let me of x.layerUpdates) {
                  let ke = Q.data.subarray(me * be / Q.data.BYTES_PER_ELEMENT, (me + 1) * be / Q.data.BYTES_PER_ELEMENT);
                  t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, me, Q.width, Q.height, 1, ae, ke);
                }
              } else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, Q.width, Q.height, Y.depth, ae, Q.data);
            } else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY, ne, I, Q.width, Q.height, Y.depth, 0, Q.data, 0, 0);
            else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");
            else ie ? pe && t.texSubImage3D(i.TEXTURE_2D_ARRAY, ne, 0, 0, 0, Q.width, Q.height, Y.depth, ae, ve, Q.data) : t.texImage3D(i.TEXTURE_2D_ARRAY, ne, I, Q.width, Q.height, Y.depth, 0, ae, ve, Q.data);
            x.layerUpdates.size > 0 && x.clearLayerUpdates();
          } else {
            ie && fe && t.texStorage2D(i.TEXTURE_2D, Ce, I, te[0].width, te[0].height);
            for (let ne = 0, Be = te.length; ne < Be; ne++) Q = te[ne], x.format !== Mn ? ae !== null ? ie ? pe && t.compressedTexSubImage2D(i.TEXTURE_2D, ne, 0, 0, Q.width, Q.height, ae, Q.data) : t.compressedTexImage2D(i.TEXTURE_2D, ne, I, Q.width, Q.height, 0, Q.data) : Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : ie ? pe && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, Q.width, Q.height, ae, ve, Q.data) : t.texImage2D(i.TEXTURE_2D, ne, I, Q.width, Q.height, 0, ae, ve, Q.data);
          }
          else if (x.isDataArrayTexture) if (ie) {
            if (fe && t.texStorage3D(i.TEXTURE_2D_ARRAY, Ce, I, Y.width, Y.height, Y.depth), pe) if (x.layerUpdates.size > 0) {
              let ne = cc(Y.width, Y.height, x.format, x.type);
              for (let Be of x.layerUpdates) {
                let be = Y.data.subarray(Be * ne / Y.data.BYTES_PER_ELEMENT, (Be + 1) * ne / Y.data.BYTES_PER_ELEMENT);
                t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, Be, Y.width, Y.height, 1, ae, ve, be);
              }
              x.clearLayerUpdates();
            } else t.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, Y.width, Y.height, Y.depth, ae, ve, Y.data);
          } else t.texImage3D(i.TEXTURE_2D_ARRAY, 0, I, Y.width, Y.height, Y.depth, 0, ae, ve, Y.data);
          else if (x.isData3DTexture) ie ? (fe && t.texStorage3D(i.TEXTURE_3D, Ce, I, Y.width, Y.height, Y.depth), pe && t.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, Y.width, Y.height, Y.depth, ae, ve, Y.data)) : t.texImage3D(i.TEXTURE_3D, 0, I, Y.width, Y.height, Y.depth, 0, ae, ve, Y.data);
          else if (x.isFramebufferTexture) {
            if (fe) if (ie) t.texStorage2D(i.TEXTURE_2D, Ce, I, Y.width, Y.height);
            else {
              let ne = Y.width, Be = Y.height;
              for (let be = 0; be < Ce; be++) t.texImage2D(i.TEXTURE_2D, be, I, ne, Be, 0, ae, ve, null), ne >>= 1, Be >>= 1;
            }
          } else if (x.isHTMLTexture) {
            if (typeof i.texElementSubImage2D == "function") {
              let ne = i.canvas;
              if (ne.getAttribute("content") !== "drawable" && ne.setAttribute("content", "drawable"), Y.hasAttribute("drawable") || Y.setAttribute("drawable", ""), Y.parentNode !== ne) {
                ne.appendChild(Y), f.add(x), ne.onpaint = (ke) => {
                  let xt = ke.changedElements;
                  for (let dn of f) xt.includes(dn.image) && (dn.needsUpdate = true);
                }, ne.requestPaint();
                return;
              }
              let Be;
              try {
                Be = ne.getElementImageDefaultSize(Y);
              } catch (ke) {
                if (ke.name !== "InvalidStateError") throw ke;
                ne.requestPaint();
                return;
              }
              let be = Math.ceil(Be.width), me = Math.ceil(Be.height);
              if (be === 0 || me === 0) return;
              (fe || T.__width !== be || T.__height !== me) && (t.texImage2D(i.TEXTURE_2D, 0, i.RGBA8, be, me, 0, i.RGBA, i.UNSIGNED_BYTE, null), T.__width = be, T.__height = me), i.texElementSubImage2D(i.TEXTURE_2D, 0, 0, 0, Y, { width: be, height: me }), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_MIN_FILTER, i.LINEAR), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(i.TEXTURE_2D, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE);
            }
          } else if (te.length > 0) {
            if (ie && fe) {
              let ne = Ne(te[0]);
              t.texStorage2D(i.TEXTURE_2D, Ce, I, ne.width, ne.height);
            }
            for (let ne = 0, Be = te.length; ne < Be; ne++) Q = te[ne], ie ? pe && t.texSubImage2D(i.TEXTURE_2D, ne, 0, 0, ae, ve, Q) : t.texImage2D(i.TEXTURE_2D, ne, I, ae, ve, Q);
            x.generateMipmaps = false;
          } else if (ie) {
            if (fe) {
              let ne = Ne(Y);
              t.texStorage2D(i.TEXTURE_2D, Ce, I, ne.width, ne.height);
            }
            pe && t.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, ae, ve, Y);
          } else t.texImage2D(i.TEXTURE_2D, 0, I, ae, ve, Y);
          w(x) && x.mipmapsAutoUpdate === true && E(ee), ce.__version = re.version, x.onUpdate && x.onUpdate(x);
        }
        T.__version = x.version;
      }
      function en(T, x, D) {
        if (x.image.length !== 6) return;
        let ee = et(T, x), J = x.source;
        t.bindTexture(i.TEXTURE_CUBE_MAP, T.__webglTexture, i.TEXTURE0 + D);
        let re = n.get(J);
        if (J.version !== re.__version || ee === true) {
          t.activeTexture(i.TEXTURE0 + D);
          let ce = Qe.getPrimaries(Qe.workingColorSpace), W = x.colorSpace === qn ? null : Qe.getPrimaries(x.colorSpace), Y = x.colorSpace === qn || ce === W ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
          t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, x.flipY), t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, x.premultiplyAlpha), t.pixelStorei(i.UNPACK_ALIGNMENT, x.unpackAlignment), t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Y);
          let ae = x.isCompressedTexture || x.image[0].isCompressedTexture, ve = x.image[0] && x.image[0].isDataTexture, I = [];
          for (let me = 0; me < 6; me++) !ae && !ve ? I[me] = b(x.image[me], true, s.maxCubemapSize) : I[me] = ve ? x.image[me].image : x.image[me], I[me] = we(x, I[me]);
          let Q = I[0], te = r.convert(x.format, x.colorSpace), ie = r.convert(x.type), fe = y(x.internalFormat, te, ie, x.normalized, x.colorSpace), pe = x.isVideoTexture !== true, Ce = re.__version === void 0 || ee === true, ne = J.dataReady, Be = v(x, Q);
          Ye(i.TEXTURE_CUBE_MAP, x);
          let be;
          if (x.isDepthTexture) {
            if (fe = d(x.format === On, x.type), Ce) if (pe) t.texStorage2D(i.TEXTURE_CUBE_MAP, 1, fe, Q.width, Q.height);
            else for (let me = 0; me < 6; me++) t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, fe, Q.width, Q.height, 0, te, ie, null);
          } else if (ae) {
            pe && Ce && t.texStorage2D(i.TEXTURE_CUBE_MAP, Be, fe, Q.width, Q.height);
            for (let me = 0; me < 6; me++) {
              be = I[me].mipmaps;
              for (let ke = 0; ke < be.length; ke++) {
                let xt = be[ke];
                x.format !== Mn ? te !== null ? pe ? ne && t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke, 0, 0, xt.width, xt.height, te, xt.data) : t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke, fe, xt.width, xt.height, 0, xt.data) : Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : pe ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke, 0, 0, xt.width, xt.height, te, ie, xt.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke, fe, xt.width, xt.height, 0, te, ie, xt.data);
              }
            }
          } else {
            if (be = x.mipmaps, pe && Ce) {
              be.length > 0 && Be++;
              let me = Ne(I[0]);
              t.texStorage2D(i.TEXTURE_CUBE_MAP, Be, fe, me.width, me.height);
            }
            for (let me = 0; me < 6; me++) if (ve) {
              pe ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, 0, 0, I[me].width, I[me].height, te, ie, I[me].data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, fe, I[me].width, I[me].height, 0, te, ie, I[me].data);
              for (let ke = 0; ke < be.length; ke++) {
                let dn = be[ke].image[me].image;
                pe ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke + 1, 0, 0, dn.width, dn.height, te, ie, dn.data) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke + 1, fe, dn.width, dn.height, 0, te, ie, dn.data);
              }
            } else {
              pe ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, 0, 0, te, ie, I[me]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, 0, fe, te, ie, I[me]);
              for (let ke = 0; ke < be.length; ke++) {
                let xt = be[ke];
                pe ? ne && t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke + 1, 0, 0, te, ie, xt.image[me]) : t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + me, ke + 1, fe, te, ie, xt.image[me]);
              }
            }
          }
          w(x) && x.mipmapsAutoUpdate === true && E(i.TEXTURE_CUBE_MAP), re.__version = J.version, x.onUpdate && x.onUpdate(x);
        }
        T.__version = x.version;
      }
      function lt(T, x, D, ee, J, re) {
        let ce = r.convert(D.format, D.colorSpace), W = r.convert(D.type), Y = y(D.internalFormat, ce, W, D.normalized, D.colorSpace), ae = n.get(x), ve = n.get(D);
        if (ve.__renderTarget = x, !ae.__hasExternalTextures) {
          let I = Math.max(1, x.width >> re), Q = Math.max(1, x.height >> re);
          J === i.TEXTURE_3D || J === i.TEXTURE_2D_ARRAY ? t.texImage3D(J, re, Y, I, Q, x.depth, 0, ce, W, null) : t.texImage2D(J, re, Y, I, Q, 0, ce, W, null);
        }
        t.bindFramebuffer(i.FRAMEBUFFER, T), le(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, ee, J, ve.__webglTexture, 0, ht(x)) : (J === i.TEXTURE_2D || J >= i.TEXTURE_CUBE_MAP_POSITIVE_X && J <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, ee, J, ve.__webglTexture, re), t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
      function un(T, x, D) {
        if (i.bindRenderbuffer(i.RENDERBUFFER, T), x.depthBuffer) {
          let ee = x.depthTexture, J = ee && ee.isDepthTexture ? ee.type : null, re = d(x.stencilBuffer, J), ce = x.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
          le(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ht(x), re, x.width, x.height) : D ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ht(x), re, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, re, x.width, x.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, ce, i.RENDERBUFFER, T);
        } else {
          let ee = x.textures;
          for (let J = 0; J < ee.length; J++) {
            let re = ee[J], ce = r.convert(re.format, re.colorSpace), W = r.convert(re.type), Y = y(re.internalFormat, ce, W, re.normalized, re.colorSpace);
            le(x) ? o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, ht(x), Y, x.width, x.height) : D ? i.renderbufferStorageMultisample(i.RENDERBUFFER, ht(x), Y, x.width, x.height) : i.renderbufferStorage(i.RENDERBUFFER, Y, x.width, x.height);
          }
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null);
      }
      function Ct(T, x, D) {
        let ee = x.isWebGLCubeRenderTarget === true;
        if (t.bindFramebuffer(i.FRAMEBUFFER, T), !(x.depthTexture && x.depthTexture.isDepthTexture)) throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");
        let J = n.get(x.depthTexture);
        J.__renderTarget = x;
        let re = ee ? x.depthTexture.image[0] : x.depthTexture.image;
        (!J.__webglTexture || re.width !== x.width || re.height !== x.height) && (re.width = x.width, re.height = x.height, x.depthTexture.needsUpdate = true), ee ? se(x.depthTexture, 0) : oe(x.depthTexture, 0);
        let ce = J.__webglTexture, W = ht(x), Y = ee ? i.TEXTURE_CUBE_MAP_POSITIVE_X + D : i.TEXTURE_2D, ae = x.depthTexture.format === On ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
        if (x.depthTexture.format === In) le(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, ae, Y, ce, 0, W) : i.framebufferTexture2D(i.FRAMEBUFFER, ae, Y, ce, 0);
        else if (x.depthTexture.format === On) le(x) ? o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, ae, Y, ce, 0, W) : i.framebufferTexture2D(i.FRAMEBUFFER, ae, Y, ce, 0);
        else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");
      }
      function Wt(T) {
        let x = n.get(T), D = T.isWebGLCubeRenderTarget === true;
        if (x.__boundDepthTexture !== T.depthTexture) {
          let ee = T.depthTexture;
          if (x.__depthDisposeCallback && x.__depthDisposeCallback(), ee) {
            let J = () => {
              delete x.__boundDepthTexture, delete x.__depthDisposeCallback, ee.removeEventListener("dispose", J);
            };
            ee.addEventListener("dispose", J), x.__depthDisposeCallback = J;
          }
          x.__boundDepthTexture = ee;
        }
        if (T.depthTexture && !x.__autoAllocateDepthBuffer) if (D) for (let ee = 0; ee < 6; ee++) Ct(x.__webglFramebuffer[ee], T, ee);
        else T.texture.mipmaps.length > 0 ? Ct(x.__webglFramebuffer[0], T, 0) : Ct(x.__webglFramebuffer, T, 0);
        else if (D) {
          x.__webglDepthbuffer = [];
          for (let ee = 0; ee < 6; ee++) if (t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[ee]), x.__webglDepthbuffer[ee] === void 0) x.__webglDepthbuffer[ee] = i.createRenderbuffer(), un(x.__webglDepthbuffer[ee], T, false);
          else {
            let J = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = x.__webglDepthbuffer[ee];
            i.bindRenderbuffer(i.RENDERBUFFER, re), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, re);
          }
        } else if (T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer[0]) : t.bindFramebuffer(i.FRAMEBUFFER, x.__webglFramebuffer), x.__webglDepthbuffer === void 0) x.__webglDepthbuffer = i.createRenderbuffer(), un(x.__webglDepthbuffer, T, false);
        else {
          let J = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, re = x.__webglDepthbuffer;
          i.bindRenderbuffer(i.RENDERBUFFER, re), i.framebufferRenderbuffer(i.FRAMEBUFFER, J, i.RENDERBUFFER, re);
        }
        t.bindFramebuffer(i.FRAMEBUFFER, null);
      }
      function tn(T, x, D) {
        let ee = n.get(T);
        x !== void 0 && lt(ee.__webglFramebuffer, T, T.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), D !== void 0 && Wt(T);
      }
      function nn(T) {
        let x = T.texture, D = n.get(T), ee = n.get(x);
        T.addEventListener("dispose", O), U(T);
        let J = T.textures, re = T.isWebGLCubeRenderTarget === true, ce = J.length > 1;
        if (ce || (ee.__webglTexture === void 0 && (ee.__webglTexture = i.createTexture()), ee.__version = x.version, a.memory.textures++), re) {
          D.__webglFramebuffer = [];
          for (let W = 0; W < 6; W++) if (x.mipmaps.length > 0) {
            D.__webglFramebuffer[W] = [];
            for (let Y = 0; Y < x.mipmaps.length; Y++) D.__webglFramebuffer[W][Y] = i.createFramebuffer();
          } else D.__webglFramebuffer[W] = i.createFramebuffer();
        } else {
          if (x.mipmaps.length > 0) {
            D.__webglFramebuffer = [];
            for (let W = 0; W < x.mipmaps.length; W++) D.__webglFramebuffer[W] = i.createFramebuffer();
          } else D.__webglFramebuffer = i.createFramebuffer();
          if (ce) for (let W = 0, Y = J.length; W < Y; W++) {
            let ae = n.get(J[W]);
            ae.__webglTexture === void 0 && (ae.__webglTexture = i.createTexture(), a.memory.textures++);
          }
          if (T.samples > 0 && le(T) === false) {
            D.__webglMultisampledFramebuffer = i.createFramebuffer(), D.__webglColorRenderbuffer = [], t.bindFramebuffer(i.FRAMEBUFFER, D.__webglMultisampledFramebuffer);
            for (let W = 0; W < J.length; W++) {
              let Y = J[W];
              D.__webglColorRenderbuffer[W] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, D.__webglColorRenderbuffer[W]);
              let ae = r.convert(Y.format, Y.colorSpace), ve = r.convert(Y.type), I = y(Y.internalFormat, ae, ve, Y.normalized, Y.colorSpace, T.isXRRenderTarget === true), Q = ht(T);
              i.renderbufferStorageMultisample(i.RENDERBUFFER, Q, I, T.width, T.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + W, i.RENDERBUFFER, D.__webglColorRenderbuffer[W]);
            }
            i.bindRenderbuffer(i.RENDERBUFFER, null), T.depthBuffer && (D.__webglDepthRenderbuffer = i.createRenderbuffer(), un(D.__webglDepthRenderbuffer, T, true)), t.bindFramebuffer(i.FRAMEBUFFER, null);
          }
        }
        if (re) {
          t.bindTexture(i.TEXTURE_CUBE_MAP, ee.__webglTexture), Ye(i.TEXTURE_CUBE_MAP, x);
          for (let W = 0; W < 6; W++) if (x.mipmaps.length > 0) for (let Y = 0; Y < x.mipmaps.length; Y++) lt(D.__webglFramebuffer[W][Y], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + W, Y);
          else lt(D.__webglFramebuffer[W], T, x, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + W, 0);
          w(x) ? E(i.TEXTURE_CUBE_MAP) : x.mipmaps.length > 0 && i.texParameteri(i.TEXTURE_CUBE_MAP, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
        } else if (ce) {
          for (let W = 0, Y = J.length; W < Y; W++) {
            let ae = J[W], ve = n.get(ae), I = i.TEXTURE_2D;
            (T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (I = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(I, ve.__webglTexture), Ye(I, ae), lt(D.__webglFramebuffer, T, ae, i.COLOR_ATTACHMENT0 + W, I, 0), w(ae) && E(I);
          }
          t.unbindTexture();
        } else {
          let W = i.TEXTURE_2D;
          if ((T.isWebGL3DRenderTarget || T.isWebGLArrayRenderTarget) && (W = T.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY), t.bindTexture(W, ee.__webglTexture), Ye(W, x), x.mipmaps.length > 0) for (let Y = 0; Y < x.mipmaps.length; Y++) lt(D.__webglFramebuffer[Y], T, x, i.COLOR_ATTACHMENT0, W, Y);
          else lt(D.__webglFramebuffer, T, x, i.COLOR_ATTACHMENT0, W, 0);
          w(x) ? E(W) : x.mipmaps.length > 0 && i.texParameteri(W, i.TEXTURE_MAX_LEVEL, x.mipmaps.length - 1), t.unbindTexture();
        }
        T.depthBuffer && Wt(T);
      }
      function L(T) {
        let x = T.textures;
        for (let D = 0, ee = x.length; D < ee; D++) {
          let J = x[D];
          if (w(J) && J.mipmapsAutoUpdate === true) {
            let re = A(T), ce = n.get(J).__webglTexture;
            t.bindTexture(re, ce), E(re), t.unbindTexture();
          }
        }
      }
      let sn = [];
      function ct(T) {
        if (T.samples > 0) {
          if (le(T) === false) {
            let x = T.textures, D = T.width, ee = T.height, J = i.COLOR_BUFFER_BIT, re = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, ce = n.get(T), W = x.length > 1;
            if (W) for (let ae = 0; ae < x.length; ae++) t.bindFramebuffer(i.FRAMEBUFFER, ce.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ae, i.RENDERBUFFER, null), t.bindFramebuffer(i.FRAMEBUFFER, ce.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ae, i.TEXTURE_2D, null, 0);
            t.bindFramebuffer(i.READ_FRAMEBUFFER, ce.__webglMultisampledFramebuffer), T.texture.mipmaps.length > 0 ? t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ce.__webglFramebuffer[0]) : t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ce.__webglFramebuffer);
            for (let ae = 0; ae < x.length; ae++) {
              if (T.resolveDepthBuffer && (T.depthBuffer && (J |= i.DEPTH_BUFFER_BIT), T.stencilBuffer && T.resolveStencilBuffer && (J |= i.STENCIL_BUFFER_BIT)), W) {
                i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, ce.__webglColorRenderbuffer[ae]);
                let ve = n.get(x[ae]).__webglTexture;
                i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, ve, 0);
              }
              i.blitFramebuffer(0, 0, D, ee, 0, 0, D, ee, J, i.NEAREST), l === true && (sn.length = 0, sn.push(i.COLOR_ATTACHMENT0 + ae), T.depthBuffer && T.storeMultisampledDepthBuffer === false && sn.push(re), i.invalidateFramebuffer(i.READ_FRAMEBUFFER, sn));
            }
            if (t.bindFramebuffer(i.READ_FRAMEBUFFER, null), t.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), W) for (let ae = 0; ae < x.length; ae++) {
              t.bindFramebuffer(i.FRAMEBUFFER, ce.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ae, i.RENDERBUFFER, ce.__webglColorRenderbuffer[ae]);
              let ve = n.get(x[ae]).__webglTexture;
              t.bindFramebuffer(i.FRAMEBUFFER, ce.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + ae, i.TEXTURE_2D, ve, 0);
            }
            t.bindFramebuffer(i.DRAW_FRAMEBUFFER, ce.__webglMultisampledFramebuffer);
          } else if (T.depthBuffer && T.storeMultisampledDepthBuffer === false && l) {
            let x = T.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT;
            i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [x]);
          }
        }
      }
      function ht(T) {
        return Math.min(s.maxSamples, T.samples);
      }
      function le(T) {
        let x = n.get(T);
        return T.samples > 0 && e.has("WEBGL_multisampled_render_to_texture") === true && x.__useRenderToTexture !== false;
      }
      function vt(T) {
        let x = a.render.frame;
        h.get(T) !== x && (h.set(T, x), T.update());
      }
      function we(T, x) {
        let D = T.colorSpace, ee = T.format, J = T.type;
        return T.isCompressedTexture === true || T.isVideoTexture === true || D !== Vs && D !== qn && (Qe.getTransfer(D) === Je ? (ee !== Mn || J !== Qt) && Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : Ie("WebGLTextures: Unsupported texture color space:", D)), x;
      }
      function Ne(T) {
        return typeof HTMLImageElement < "u" && T instanceof HTMLImageElement ? (c.width = T.naturalWidth || T.width, c.height = T.naturalHeight || T.height) : typeof VideoFrame < "u" && T instanceof VideoFrame ? (c.width = T.displayWidth, c.height = T.displayHeight) : (c.width = T.width, c.height = T.height), c;
      }
      this.allocateTextureUnit = Ee, this.resetTextureUnits = q, this.getTextureUnits = _e, this.setTextureUnits = K, this.setTexture2D = oe, this.setTexture2DArray = de, this.setTexture3D = Se, this.setTextureCube = se, this.rebindTextures = tn, this.setupRenderTarget = nn, this.updateRenderTargetMipmap = L, this.updateMultisampleRenderTarget = ct, this.setupDepthRenderbuffer = Wt, this.setupFrameBufferTexture = lt, this.useMultisampledRTT = le, this.dispose = z;
    }
    function S_(i, e) {
      function t(n, s = qn) {
        let r, a = Qe.getTransfer(s);
        if (n === Qt) return i.UNSIGNED_BYTE;
        if (n === ja) return i.UNSIGNED_SHORT_4_4_4_4;
        if (n === Ka) return i.UNSIGNED_SHORT_5_5_5_1;
        if (n === Yl) return i.UNSIGNED_INT_5_9_9_9_REV;
        if (n === Zl) return i.UNSIGNED_INT_10F_11F_11F_REV;
        if (n === Ql) return i.BYTE;
        if (n === Wl) return i.SHORT;
        if (n === xs) return i.UNSIGNED_SHORT;
        if (n === Ja) return i.INT;
        if (n === Sn) return i.UNSIGNED_INT;
        if (n === qt) return i.FLOAT;
        if (n === vn) return i.HALF_FLOAT;
        if (n === Jl) return i.ALPHA;
        if (n === jl) return i.RGB;
        if (n === Mn) return i.RGBA;
        if (n === In) return i.DEPTH_COMPONENT;
        if (n === On) return i.DEPTH_STENCIL;
        if (n === qa) return i.RED;
        if (n === eo) return i.RED_INTEGER;
        if (n === pi) return i.RG;
        if (n === to) return i.RG_INTEGER;
        if (n === no) return i.RGBA_INTEGER;
        if (n === pr || n === mr || n === gr || n === _r) if (a === Je) if (r = e.get("WEBGL_compressed_texture_s3tc_srgb"), r !== null) {
          if (n === pr) return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (n === mr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (n === gr) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (n === _r) return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else return null;
        else if (r = e.get("WEBGL_compressed_texture_s3tc"), r !== null) {
          if (n === pr) return r.COMPRESSED_RGB_S3TC_DXT1_EXT;
          if (n === mr) return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;
          if (n === gr) return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;
          if (n === _r) return r.COMPRESSED_RGBA_S3TC_DXT5_EXT;
        } else return null;
        if (n === io || n === so || n === ro || n === ao) if (r = e.get("WEBGL_compressed_texture_pvrtc"), r !== null) {
          if (n === io) return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
          if (n === so) return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
          if (n === ro) return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
          if (n === ao) return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
        } else return null;
        if (n === oo || n === lo || n === co || n === ho || n === uo || n === xr || n === fo) if (r = e.get("WEBGL_compressed_texture_etc"), r !== null) {
          if (n === oo || n === lo) return a === Je ? r.COMPRESSED_SRGB8_ETC2 : r.COMPRESSED_RGB8_ETC2;
          if (n === co) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : r.COMPRESSED_RGBA8_ETC2_EAC;
          if (n === ho) return r.COMPRESSED_R11_EAC;
          if (n === uo) return r.COMPRESSED_SIGNED_R11_EAC;
          if (n === xr) return r.COMPRESSED_RG11_EAC;
          if (n === fo) return r.COMPRESSED_SIGNED_RG11_EAC;
        } else return null;
        if (n === po || n === mo || n === go || n === _o || n === xo || n === So || n === vo || n === Mo || n === yo || n === To || n === bo || n === Eo || n === Ao || n === Ro) if (r = e.get("WEBGL_compressed_texture_astc"), r !== null) {
          if (n === po) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : r.COMPRESSED_RGBA_ASTC_4x4_KHR;
          if (n === mo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : r.COMPRESSED_RGBA_ASTC_5x4_KHR;
          if (n === go) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : r.COMPRESSED_RGBA_ASTC_5x5_KHR;
          if (n === _o) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : r.COMPRESSED_RGBA_ASTC_6x5_KHR;
          if (n === xo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : r.COMPRESSED_RGBA_ASTC_6x6_KHR;
          if (n === So) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : r.COMPRESSED_RGBA_ASTC_8x5_KHR;
          if (n === vo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : r.COMPRESSED_RGBA_ASTC_8x6_KHR;
          if (n === Mo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : r.COMPRESSED_RGBA_ASTC_8x8_KHR;
          if (n === yo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : r.COMPRESSED_RGBA_ASTC_10x5_KHR;
          if (n === To) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : r.COMPRESSED_RGBA_ASTC_10x6_KHR;
          if (n === bo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : r.COMPRESSED_RGBA_ASTC_10x8_KHR;
          if (n === Eo) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : r.COMPRESSED_RGBA_ASTC_10x10_KHR;
          if (n === Ao) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : r.COMPRESSED_RGBA_ASTC_12x10_KHR;
          if (n === Ro) return a === Je ? r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : r.COMPRESSED_RGBA_ASTC_12x12_KHR;
        } else return null;
        if (n === Io || n === wo || n === Co) if (r = e.get("EXT_texture_compression_bptc"), r !== null) {
          if (n === Io) return a === Je ? r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : r.COMPRESSED_RGBA_BPTC_UNORM_EXT;
          if (n === wo) return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
          if (n === Co) return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
        } else return null;
        if (n === Po || n === Uo || n === Sr || n === Lo) if (r = e.get("EXT_texture_compression_rgtc"), r !== null) {
          if (n === Po) return r.COMPRESSED_RED_RGTC1_EXT;
          if (n === Uo) return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;
          if (n === Sr) return r.COMPRESSED_RED_GREEN_RGTC2_EXT;
          if (n === Lo) return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
        } else return null;
        return n === Ui ? i.UNSIGNED_INT_24_8 : i[n] !== void 0 ? i[n] : null;
      }
      return { convert: t };
    }
    var v_ = `
void main() {

	gl_Position = vec4( position, 1.0 );

}`, M_ = `
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`, Sc = class {
      constructor() {
        this.texture = null, this.mesh = null, this.depthNear = 0, this.depthFar = 0;
      }
      init(e, t) {
        if (this.texture === null) {
          let n = new nr(e.texture);
          (e.depthNear !== t.depthNear || e.depthFar !== t.depthFar) && (this.depthNear = e.depthNear, this.depthFar = e.depthFar), this.texture = n;
        }
      }
      getMesh(e) {
        if (this.texture !== null && this.mesh === null) {
          let t = e.cameras[0].viewport, n = new Bt({ vertexShader: v_, fragmentShader: M_, uniforms: { depthColor: { value: this.texture }, depthWidth: { value: t.z }, depthHeight: { value: t.w } } });
          this.mesh = new nt(new Dn(20, 20), n);
        }
        return this.mesh;
      }
      reset() {
        this.texture = null, this.mesh = null;
      }
      getDepthTexture() {
        return this.texture;
      }
    }, vc = class extends wn {
      constructor(e, t) {
        super();
        let n = this, s = null, r = 1, a = null, o = "local-floor", l = 1, c = null, h = null, f = null, u = null, g = null, _ = null, M = typeof XRWebGLBinding < "u", m = new Sc(), p = {}, b = t.getContextAttributes(), w = null, E = null, A = [], y = [], d = new Le(), v = null, U = null, R = new zt();
        R.viewport = new st();
        let F = new zt();
        F.viewport = new st();
        let O = [R, F], P = new Ya(), H = null, z = null;
        this.cameraAutoUpdate = true, this.enabled = false, this.isPresenting = false, this.getController = function(X) {
          let oe = A[X];
          return oe === void 0 && (oe = new os(), A[X] = oe), oe.getTargetRaySpace();
        }, this.getControllerGrip = function(X) {
          let oe = A[X];
          return oe === void 0 && (oe = new os(), A[X] = oe), oe.getGripSpace();
        }, this.getHand = function(X) {
          let oe = A[X];
          return oe === void 0 && (oe = new os(), A[X] = oe), oe.getHandSpace();
        };
        function Z(X) {
          let oe = y.indexOf(X.inputSource);
          if (oe === -1) return;
          let de = A[oe];
          de !== void 0 && (de.update(X.inputSource, X.frame, c || a), de.dispatchEvent({ type: X.type, data: X.inputSource }));
        }
        function V() {
          s.removeEventListener("select", Z), s.removeEventListener("selectstart", Z), s.removeEventListener("selectend", Z), s.removeEventListener("squeeze", Z), s.removeEventListener("squeezestart", Z), s.removeEventListener("squeezeend", Z), s.removeEventListener("end", V), s.removeEventListener("inputsourceschange", j);
          for (let X = 0; X < A.length; X++) {
            let oe = y[X];
            oe !== null && (y[X] = null, A[X].disconnect(oe));
          }
          H = null, z = null, m.reset();
          for (let X in p) delete p[X];
          if (e.setRenderTarget(w), g = null, u = null, f = null, s = null, E = null, Ee.stop(), n.isPresenting = false, e.setPixelRatio(v), e.setSize(d.width, d.height, false), U !== null) {
            let X = U.camera;
            X.fov = U.fov, X.zoom = U.zoom, X.updateProjectionMatrix(), U = null;
          }
          n.dispatchEvent({ type: "sessionend" });
        }
        this.setFramebufferScaleFactor = function(X) {
          r = X, n.isPresenting === true && Pe("WebXRManager: Cannot change framebuffer scale while presenting.");
        }, this.setReferenceSpaceType = function(X) {
          o = X, n.isPresenting === true && Pe("WebXRManager: Cannot change reference space type while presenting.");
        }, this.getReferenceSpace = function() {
          return c || a;
        }, this.setReferenceSpace = function(X) {
          c = X;
        }, this.getBaseLayer = function() {
          return u !== null ? u : g;
        }, this.getBinding = function() {
          return f === null && M && (f = new XRWebGLBinding(s, t)), f;
        }, this.getFrame = function() {
          return _;
        }, this.getSession = function() {
          return s;
        }, this.setSession = async function(X) {
          if (s = X, s !== null) {
            if (w = e.getRenderTarget(), s.addEventListener("select", Z), s.addEventListener("selectstart", Z), s.addEventListener("selectend", Z), s.addEventListener("squeeze", Z), s.addEventListener("squeezestart", Z), s.addEventListener("squeezeend", Z), s.addEventListener("end", V), s.addEventListener("inputsourceschange", j), b.xrCompatible !== true && await t.makeXRCompatible(), v = e.getPixelRatio(), e.getSize(d), M && "createProjectionLayer" in XRWebGLBinding.prototype) {
              let de = null, Se = null, se = null;
              b.depth && (se = b.stencil ? t.DEPTH24_STENCIL8 : t.DEPTH_COMPONENT24, de = b.stencil ? On : In, Se = b.stencil ? Ui : Sn);
              let Fe = { colorFormat: t.RGBA8, depthFormat: se, scaleFactor: r };
              f = this.getBinding(), u = f.createProjectionLayer(Fe), s.updateRenderState({ layers: [u] }), e.setPixelRatio(1), e.setSize(u.textureWidth, u.textureHeight, false), E = new jt(u.textureWidth, u.textureHeight, { format: Mn, type: Qt, depthTexture: new jn(u.textureWidth, u.textureHeight, Se, void 0, void 0, void 0, void 0, void 0, void 0, de), stencilBuffer: b.stencil, colorSpace: e.outputColorSpace, samples: b.antialias ? 4 : 0, resolveDepthBuffer: u.ignoreDepthValues === false, resolveStencilBuffer: u.ignoreDepthValues === false, storeMultisampledDepthBuffer: u.ignoreDepthValues === false, storeMultisampledStencilBuffer: u.ignoreDepthValues === false });
            } else {
              let de = { antialias: b.antialias, alpha: true, depth: b.depth, stencil: b.stencil, framebufferScaleFactor: r };
              g = new XRWebGLLayer(s, t, de), s.updateRenderState({ baseLayer: g }), e.setPixelRatio(1), e.setSize(g.framebufferWidth, g.framebufferHeight, false), E = new jt(g.framebufferWidth, g.framebufferHeight, { format: Mn, type: Qt, colorSpace: e.outputColorSpace, stencilBuffer: b.stencil, resolveDepthBuffer: g.ignoreDepthValues === false, resolveStencilBuffer: g.ignoreDepthValues === false, storeMultisampledDepthBuffer: g.ignoreDepthValues === false, storeMultisampledStencilBuffer: g.ignoreDepthValues === false });
            }
            E.isXRRenderTarget = true, this.setFoveation(l), c = null, a = await s.requestReferenceSpace(o), Ee.setContext(s), Ee.start(), n.isPresenting = true, n.dispatchEvent({ type: "sessionstart" });
          }
        }, this.getEnvironmentBlendMode = function() {
          if (s !== null) return s.environmentBlendMode;
        }, this.getDepthTexture = function() {
          return m.getDepthTexture();
        };
        function j(X) {
          for (let oe = 0; oe < X.removed.length; oe++) {
            let de = X.removed[oe], Se = y.indexOf(de);
            Se >= 0 && (y[Se] = null, A[Se].disconnect(de));
          }
          for (let oe = 0; oe < X.added.length; oe++) {
            let de = X.added[oe], Se = y.indexOf(de);
            if (Se === -1) {
              for (let Fe = 0; Fe < A.length; Fe++) if (Fe >= y.length) {
                y.push(de), Se = Fe;
                break;
              } else if (y[Fe] === null) {
                y[Fe] = de, Se = Fe;
                break;
              }
              if (Se === -1) break;
            }
            let se = A[Se];
            se && se.connect(de);
          }
        }
        function $(X, oe) {
          oe === null ? X.matrixWorld.copy(X.matrix) : X.matrixWorld.multiplyMatrices(oe.matrixWorld, X.matrix), X.matrixWorldInverse.copy(X.matrixWorld).invert();
        }
        this.updateCamera = function(X) {
          if (s === null) return;
          let oe = X.near, de = X.far;
          m.texture !== null && (m.depthNear > 0 && (oe = m.depthNear), m.depthFar > 0 && (de = m.depthFar)), P.near = F.near = R.near = oe, P.far = F.far = R.far = de, (H !== P.near || z !== P.far) && (s.updateRenderState({ depthNear: P.near, depthFar: P.far }), H = P.near, z = P.far), P.layers.mask = X.layers.mask | 6, R.layers.mask = P.layers.mask & -5, F.layers.mask = P.layers.mask & -3;
          let Se = X.parent, se = P.cameras;
          $(P, Se);
          for (let Fe = 0; Fe < se.length; Fe++) $(se[Fe], Se);
          P.projectionMatrix.copy(R.projectionMatrix), P.projectionMatrixInverse.copy(R.projectionMatrixInverse), U === null && X.isPerspectiveCamera && (U = { camera: X, fov: X.fov, zoom: X.zoom }), q(X, P, Se);
        };
        function q(X, oe, de) {
          de === null ? X.matrix.copy(oe.matrixWorld) : (X.matrix.copy(de.matrixWorld), X.matrix.invert(), X.matrix.multiply(oe.matrixWorld)), X.matrix.decompose(X.position, X.quaternion, X.scale), X.updateMatrixWorld(true), X.projectionMatrix.copy(oe.projectionMatrix), X.projectionMatrixInverse.copy(oe.projectionMatrixInverse), X.isPerspectiveCamera && (X.fov = rs * 2 * Math.atan(1 / X.projectionMatrix.elements[5]), X.zoom = 1);
        }
        this.getCamera = function() {
          return P;
        }, this.getFoveation = function() {
          if (!(u === null && g === null)) return l;
        }, this.setFoveation = function(X) {
          l = X, u !== null && (u.fixedFoveation = X), g !== null && g.fixedFoveation !== void 0 && (g.fixedFoveation = X);
        }, this.hasDepthSensing = function() {
          return m.texture !== null;
        }, this.getDepthSensingMesh = function() {
          return m.getMesh(P);
        }, this.getCameraTexture = function(X) {
          return p[X];
        };
        let _e = null;
        function K(X, oe) {
          if (h = oe.getViewerPose(c || a), _ = oe, h !== null) {
            let de = h.views;
            g !== null && (e.setRenderTargetFramebuffer(E, g.framebuffer), e.setRenderTarget(E));
            let Se = false;
            de.length !== P.cameras.length && (P.cameras.length = 0, Se = true);
            for (let Re = 0; Re < de.length; Re++) {
              let Ye = de[Re], et = null;
              if (g !== null) et = g.getViewport(Ye);
              else {
                let wt = f.getViewSubImage(u, Ye);
                et = wt.viewport, Re === 0 && (e.setRenderTargetTextures(E, wt.colorTexture, wt.depthStencilTexture), e.setRenderTarget(E));
              }
              let Xe = O[Re];
              Xe === void 0 && (Xe = new zt(), Xe.layers.enable(Re), Xe.viewport = new st(), O[Re] = Xe), Xe.matrix.fromArray(Ye.transform.matrix), Xe.matrix.decompose(Xe.position, Xe.quaternion, Xe.scale), Xe.projectionMatrix.fromArray(Ye.projectionMatrix), Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(), Xe.viewport.set(et.x, et.y, et.width, et.height), Re === 0 && (P.matrix.copy(Xe.matrix), P.matrix.decompose(P.position, P.quaternion, P.scale)), Se === true && P.cameras.push(Xe);
            }
            let se = s.enabledFeatures;
            if (se && se.includes("depth-sensing") && s.depthUsage == "gpu-optimized" && M) {
              f = n.getBinding();
              let Re = f.getDepthInformation(de[0]);
              Re && Re.isValid && Re.texture && m.init(Re, s.renderState);
            }
            if (se && se.includes("camera-access") && M) {
              e.state.unbindTexture(), f = n.getBinding();
              for (let Re = 0; Re < de.length; Re++) {
                let Ye = de[Re].camera;
                if (Ye) {
                  let et = p[Ye];
                  et || (et = new nr(), p[Ye] = et);
                  let Xe = f.getCameraImage(Ye);
                  et.sourceTexture = Xe;
                }
              }
            }
          }
          for (let de = 0; de < A.length; de++) {
            let Se = y[de], se = A[de];
            Se !== null && se !== void 0 && se.update(Se, oe, c || a);
          }
          _e && _e(X, oe), oe.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: oe }), _ = null;
        }
        let Ee = new Ju();
        Ee.setAnimationLoop(K), this.setAnimationLoop = function(X) {
          _e = X;
        }, this.dispose = function() {
        };
      }
    }, y_ = new je(), ad = new De();
    ad.set(-1, 0, 0, 0, 1, 0, 0, 0, 1);
    function T_(i, e) {
      function t(m, p) {
        m.matrixAutoUpdate === true && m.updateMatrix(), p.value.copy(m.matrix);
      }
      function n(m, p) {
        p.color.getRGB(m.fogColor.value, ac(i)), p.isFog ? (m.fogNear.value = p.near, m.fogFar.value = p.far) : p.isFogExp2 && (m.fogDensity.value = p.density);
      }
      function s(m, p, b, w, E) {
        p.isNodeMaterial ? p.uniformsNeedUpdate = false : p.isMeshBasicMaterial ? r(m, p) : p.isMeshLambertMaterial ? (r(m, p), p.envMap && (m.envMapIntensity.value = p.envMapIntensity)) : p.isMeshToonMaterial ? (r(m, p), f(m, p)) : p.isMeshPhongMaterial ? (r(m, p), h(m, p), p.envMap && (m.envMapIntensity.value = p.envMapIntensity)) : p.isMeshStandardMaterial ? (r(m, p), u(m, p), p.isMeshPhysicalMaterial && g(m, p, E)) : p.isMeshMatcapMaterial ? (r(m, p), _(m, p)) : p.isMeshDepthMaterial ? r(m, p) : p.isMeshDistanceMaterial ? (r(m, p), M(m, p)) : p.isMeshNormalMaterial ? r(m, p) : p.isLineBasicMaterial ? (a(m, p), p.isLineDashedMaterial && o(m, p)) : p.isPointsMaterial ? l(m, p, b, w) : p.isSpriteMaterial ? c(m, p) : p.isShadowMaterial ? (m.color.value.copy(p.color), m.opacity.value = p.opacity) : p.isShaderMaterial && (p.uniformsNeedUpdate = false);
      }
      function r(m, p) {
        m.opacity.value = p.opacity, p.color && m.diffuse.value.copy(p.color), p.emissive && m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity), p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.bumpMap && (m.bumpMap.value = p.bumpMap, t(p.bumpMap, m.bumpMapTransform), m.bumpScale.value = p.bumpScale, p.side === Ft && (m.bumpScale.value *= -1)), p.normalMap && (m.normalMap.value = p.normalMap, t(p.normalMap, m.normalMapTransform), m.normalScale.value.copy(p.normalScale), p.side === Ft && m.normalScale.value.negate()), p.displacementMap && (m.displacementMap.value = p.displacementMap, t(p.displacementMap, m.displacementMapTransform), m.displacementScale.value = p.displacementScale, m.displacementBias.value = p.displacementBias), p.emissiveMap && (m.emissiveMap.value = p.emissiveMap, t(p.emissiveMap, m.emissiveMapTransform)), p.specularMap && (m.specularMap.value = p.specularMap, t(p.specularMap, m.specularMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
        let b = e.get(p), w = b.envMap, E = b.envMapRotation;
        w && (m.envMap.value = w, m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(E)).transpose(), w.isCubeTexture && w.isRenderTargetTexture === false && m.envMapRotation.value.premultiply(ad), m.reflectivity.value = p.reflectivity, m.ior.value = p.ior, m.refractionRatio.value = p.refractionRatio), p.lightMap && (m.lightMap.value = p.lightMap, m.lightMapIntensity.value = p.lightMapIntensity, t(p.lightMap, m.lightMapTransform)), p.aoMap && (m.aoMap.value = p.aoMap, m.aoMapIntensity.value = p.aoMapIntensity, t(p.aoMap, m.aoMapTransform));
      }
      function a(m, p) {
        m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, p.map && (m.map.value = p.map, t(p.map, m.mapTransform));
      }
      function o(m, p) {
        m.dashSize.value = p.dashSize, m.totalSize.value = p.dashSize + p.gapSize, m.scale.value = p.scale;
      }
      function l(m, p, b, w) {
        m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.size.value = p.size * b, m.scale.value = w * 0.5, p.map && (m.map.value = p.map, t(p.map, m.uvTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
      }
      function c(m, p) {
        m.diffuse.value.copy(p.color), m.opacity.value = p.opacity, m.rotation.value = p.rotation, p.map && (m.map.value = p.map, t(p.map, m.mapTransform)), p.alphaMap && (m.alphaMap.value = p.alphaMap, t(p.alphaMap, m.alphaMapTransform)), p.alphaTest > 0 && (m.alphaTest.value = p.alphaTest);
      }
      function h(m, p) {
        m.specular.value.copy(p.specular), m.shininess.value = Math.max(p.shininess, 1e-4);
      }
      function f(m, p) {
        p.gradientMap && (m.gradientMap.value = p.gradientMap);
      }
      function u(m, p) {
        m.metalness.value = p.metalness, p.metalnessMap && (m.metalnessMap.value = p.metalnessMap, t(p.metalnessMap, m.metalnessMapTransform)), m.roughness.value = p.roughness, p.roughnessMap && (m.roughnessMap.value = p.roughnessMap, t(p.roughnessMap, m.roughnessMapTransform)), p.envMap && (m.envMapIntensity.value = p.envMapIntensity);
      }
      function g(m, p, b) {
        m.ior.value = p.ior, p.diffuseRoughness > 0 && (m.diffuseRoughness.value = p.diffuseRoughness, p.diffuseRoughnessMap && (m.diffuseRoughnessMap.value = p.diffuseRoughnessMap, t(p.diffuseRoughnessMap, m.diffuseRoughnessMapTransform))), p.sheen > 0 && (m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen), m.sheenRoughness.value = p.sheenRoughness, p.sheenColorMap && (m.sheenColorMap.value = p.sheenColorMap, t(p.sheenColorMap, m.sheenColorMapTransform)), p.sheenRoughnessMap && (m.sheenRoughnessMap.value = p.sheenRoughnessMap, t(p.sheenRoughnessMap, m.sheenRoughnessMapTransform))), p.clearcoat > 0 && (m.clearcoat.value = p.clearcoat, m.clearcoatRoughness.value = p.clearcoatRoughness, p.clearcoatMap && (m.clearcoatMap.value = p.clearcoatMap, t(p.clearcoatMap, m.clearcoatMapTransform)), p.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = p.clearcoatRoughnessMap, t(p.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), p.clearcoatNormalMap && (m.clearcoatNormalMap.value = p.clearcoatNormalMap, t(p.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale), p.side === Ft && m.clearcoatNormalScale.value.negate())), p.dispersion > 0 && (m.dispersion.value = p.dispersion), p.retroreflectivity > 0 && (m.retroreflectivity.value = p.retroreflectivity), p.iridescence > 0 && (m.iridescence.value = p.iridescence, m.iridescenceIOR.value = p.iridescenceIOR, m.iridescenceThicknessMinimum.value = p.iridescenceThicknessMinimum, m.iridescenceThicknessMaximum.value = p.iridescenceThicknessMaximum, p.iridescenceMap && (m.iridescenceMap.value = p.iridescenceMap, t(p.iridescenceMap, m.iridescenceMapTransform)), p.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = p.iridescenceThicknessMap, t(p.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), p.transmission > 0 && (m.transmission.value = p.transmission, m.transmissionSamplerMap.value = b.texture, m.transmissionSamplerSize.value.set(b.width, b.height), p.transmissionMap && (m.transmissionMap.value = p.transmissionMap, t(p.transmissionMap, m.transmissionMapTransform)), m.thickness.value = p.thickness, p.thicknessMap && (m.thicknessMap.value = p.thicknessMap, t(p.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = p.attenuationDistance, m.attenuationColor.value.copy(p.attenuationColor)), p.anisotropy > 0 && (m.anisotropyVector.value.set(p.anisotropy * Math.cos(p.anisotropyRotation), p.anisotropy * Math.sin(p.anisotropyRotation)), p.anisotropyMap && (m.anisotropyMap.value = p.anisotropyMap, t(p.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = p.specularIntensity, m.specularColor.value.copy(p.specularColor), p.specularColorMap && (m.specularColorMap.value = p.specularColorMap, t(p.specularColorMap, m.specularColorMapTransform)), p.specularIntensityMap && (m.specularIntensityMap.value = p.specularIntensityMap, t(p.specularIntensityMap, m.specularIntensityMapTransform));
      }
      function _(m, p) {
        p.matcap && (m.matcap.value = p.matcap);
      }
      function M(m, p) {
        let b = e.get(p).light;
        m.referencePosition.value.setFromMatrixPosition(b.matrixWorld), m.nearDistance.value = b.shadow.camera.near, m.farDistance.value = b.shadow.camera.far;
      }
      return { refreshFogUniforms: n, refreshMaterialUniforms: s };
    }
    function b_(i, e, t, n) {
      let s = {}, r = {};
      function a(b, w) {
        let E = w.program;
        n.uniformBlockBinding(b, E, s[b.id]);
      }
      function o(b, w) {
        let E = s[b.id];
        E === void 0 && (_(b), E = l(b), s[b.id] = E, b.addEventListener("dispose", m));
        let A = w.program;
        n.updateUBOMapping(b, A);
        let y = e.render.frame;
        r[b.id] !== y && (c(b), r[b.id] = y);
      }
      function l(b) {
        let w = i.createBuffer(), E = b.__size, A = b.usage;
        return i.bindBuffer(i.UNIFORM_BUFFER, w), i.bufferData(i.UNIFORM_BUFFER, E, A), i.bindBuffer(i.UNIFORM_BUFFER, null), w;
      }
      function c(b) {
        let w = s[b.id], E = b.uniforms, A = b.__cache;
        i.bindBuffer(i.UNIFORM_BUFFER, w);
        for (let y = 0, d = E.length; y < d; y++) {
          let v = E[y];
          if (Array.isArray(v)) for (let U = 0, R = v.length; U < R; U++) h(v[U], y, U, A);
          else h(v, y, 0, A);
        }
        i.bindBuffer(i.UNIFORM_BUFFER, null);
      }
      function h(b, w, E, A) {
        if (u(b, w, E, A) === true) {
          let y = b.__offset, d = b.value;
          if (Array.isArray(d)) {
            let v = 0;
            for (let U = 0; U < d.length; U++) {
              let R = d[U], F = M(R, true);
              f(R, b.__data, v), v += F.storage / Float32Array.BYTES_PER_ELEMENT;
            }
          } else f(d, b.__data, 0);
          i.bufferSubData(i.UNIFORM_BUFFER, y, b.__data);
        }
      }
      function f(b, w, E) {
        typeof b == "number" || typeof b == "boolean" ? w[E] = b : b.isMatrix3 ? (w[E] = b.elements[0], w[E + 1] = b.elements[1], w[E + 2] = b.elements[2], w[E + 3] = 0, w[E + 4] = b.elements[3], w[E + 5] = b.elements[4], w[E + 6] = b.elements[5], w[E + 7] = 0, w[E + 8] = b.elements[6], w[E + 9] = b.elements[7], w[E + 10] = b.elements[8], w[E + 11] = 0) : ArrayBuffer.isView(b) ? w.set(b.subarray(0, w.length - E), E) : b.toArray(w, E);
      }
      function u(b, w, E, A) {
        let y = b.value, d = w + "_" + E;
        if (Array.isArray(y)) {
          A[d] === void 0 && (A[d] = []);
          let v = A[d], U = false;
          for (let R = 0; R < y.length; R++) g(y[R], v, R) === true && (U = true);
          return U;
        }
        return g(y, A, d);
      }
      function g(b, w, E) {
        if (w[E] === void 0) return typeof b == "number" || typeof b == "boolean" ? w[E] = b : ArrayBuffer.isView(b) ? w[E] = b.slice() : w[E] = b.clone(), true;
        {
          let A = w[E];
          if (typeof b == "number" || typeof b == "boolean") {
            if (A !== b) return w[E] = b, true;
          } else {
            if (ArrayBuffer.isView(b)) return true;
            if (A.equals(b) === false) return A.copy(b), true;
          }
        }
        return false;
      }
      function _(b) {
        let w = b.uniforms, E = 0, A = 16;
        for (let d = 0, v = w.length; d < v; d++) {
          let U = Array.isArray(w[d]) ? w[d] : [w[d]];
          for (let R = 0, F = U.length; R < F; R++) {
            let O = U[R], P = Array.isArray(O.value) ? O.value : [O.value], H = Array.isArray(w[d]) || Array.isArray(O.value), z = E;
            for (let V = 0, j = P.length; V < j; V++) {
              let $ = P[V], q = M($, H), _e = E % A, K = _e % q.boundary, Ee = _e + K;
              E += K, Ee !== 0 && A - Ee < q.storage && (E += A - Ee), V === 0 && (z = E), E += q.storage;
            }
            let Z = O.type === "int" ? Int32Array : O.type === "uint" ? Uint32Array : Float32Array;
            O.__data = new Z((E - z) / Float32Array.BYTES_PER_ELEMENT), O.__offset = z;
          }
        }
        let y = E % A;
        return y > 0 && (E += A - y), b.__size = E, b.__cache = {}, this;
      }
      function M(b, w) {
        let E = { boundary: 0, storage: 0 };
        return typeof b == "number" || typeof b == "boolean" ? (E.boundary = 4, E.storage = 4) : b.isVector2 ? (E.boundary = 8, E.storage = 8) : b.isVector3 || b.isColor ? (E.boundary = 16, E.storage = 12) : b.isVector4 ? (E.boundary = 16, E.storage = 16) : b.isMatrix3 ? (E.boundary = 16, E.storage = 48) : b.isMatrix4 ? (E.boundary = 16, E.storage = 64) : b.isTexture ? Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group.") : ArrayBuffer.isView(b) ? (E.boundary = 16, E.storage = b.byteLength) : Pe("WebGLRenderer: Unsupported uniform value type.", b), w === true && (E.boundary = 16, E.storage = Math.ceil(E.storage / 16) * 16), E;
      }
      function m(b) {
        let w = b.target;
        w.removeEventListener("dispose", m), i.deleteBuffer(s[w.id]), delete s[w.id], delete r[w.id];
      }
      function p() {
        for (let b in s) i.deleteBuffer(s[b]);
        s = {}, r = {};
      }
      return { bind: a, update: o, dispose: p };
    }
    var E_ = new Uint16Array([12469, 15057, 12620, 14925, 13266, 14620, 13807, 14376, 14323, 13990, 14545, 13625, 14713, 13328, 14840, 12882, 14931, 12528, 14996, 12233, 15039, 11829, 15066, 11525, 15080, 11295, 15085, 10976, 15082, 10705, 15073, 10495, 13880, 14564, 13898, 14542, 13977, 14430, 14158, 14124, 14393, 13732, 14556, 13410, 14702, 12996, 14814, 12596, 14891, 12291, 14937, 11834, 14957, 11489, 14958, 11194, 14943, 10803, 14921, 10506, 14893, 10278, 14858, 9960, 14484, 14039, 14487, 14025, 14499, 13941, 14524, 13740, 14574, 13468, 14654, 13106, 14743, 12678, 14818, 12344, 14867, 11893, 14889, 11509, 14893, 11180, 14881, 10751, 14852, 10428, 14812, 10128, 14765, 9754, 14712, 9466, 14764, 13480, 14764, 13475, 14766, 13440, 14766, 13347, 14769, 13070, 14786, 12713, 14816, 12387, 14844, 11957, 14860, 11549, 14868, 11215, 14855, 10751, 14825, 10403, 14782, 10044, 14729, 9651, 14666, 9352, 14599, 9029, 14967, 12835, 14966, 12831, 14963, 12804, 14954, 12723, 14936, 12564, 14917, 12347, 14900, 11958, 14886, 11569, 14878, 11247, 14859, 10765, 14828, 10401, 14784, 10011, 14727, 9600, 14660, 9289, 14586, 8893, 14508, 8533, 15111, 12234, 15110, 12234, 15104, 12216, 15092, 12156, 15067, 12010, 15028, 11776, 14981, 11500, 14942, 11205, 14902, 10752, 14861, 10393, 14812, 9991, 14752, 9570, 14682, 9252, 14603, 8808, 14519, 8445, 14431, 8145, 15209, 11449, 15208, 11451, 15202, 11451, 15190, 11438, 15163, 11384, 15117, 11274, 15055, 10979, 14994, 10648, 14932, 10343, 14871, 9936, 14803, 9532, 14729, 9218, 14645, 8742, 14556, 8381, 14461, 8020, 14365, 7603, 15273, 10603, 15272, 10607, 15267, 10619, 15256, 10631, 15231, 10614, 15182, 10535, 15118, 10389, 15042, 10167, 14963, 9787, 14883, 9447, 14800, 9115, 14710, 8665, 14615, 8318, 14514, 7911, 14411, 7507, 14279, 7198, 15314, 9675, 15313, 9683, 15309, 9712, 15298, 9759, 15277, 9797, 15229, 9773, 15166, 9668, 15084, 9487, 14995, 9274, 14898, 8910, 14800, 8539, 14697, 8234, 14590, 7790, 14479, 7409, 14367, 7067, 14178, 6621, 15337, 8619, 15337, 8631, 15333, 8677, 15325, 8769, 15305, 8871, 15264, 8940, 15202, 8909, 15119, 8775, 15022, 8565, 14916, 8328, 14804, 8009, 14688, 7614, 14569, 7287, 14448, 6888, 14321, 6483, 14088, 6171, 15350, 7402, 15350, 7419, 15347, 7480, 15340, 7613, 15322, 7804, 15287, 7973, 15229, 8057, 15148, 8012, 15046, 7846, 14933, 7611, 14810, 7357, 14682, 7069, 14552, 6656, 14421, 6316, 14251, 5948, 14007, 5528, 15356, 5942, 15356, 5977, 15353, 6119, 15348, 6294, 15332, 6551, 15302, 6824, 15249, 7044, 15171, 7122, 15070, 7050, 14949, 6861, 14818, 6611, 14679, 6349, 14538, 6067, 14398, 5651, 14189, 5311, 13935, 4958, 15359, 4123, 15359, 4153, 15356, 4296, 15353, 4646, 15338, 5160, 15311, 5508, 15263, 5829, 15188, 6042, 15088, 6094, 14966, 6001, 14826, 5796, 14678, 5543, 14527, 5287, 14377, 4985, 14133, 4586, 13869, 4257, 15360, 1563, 15360, 1642, 15358, 2076, 15354, 2636, 15341, 3350, 15317, 4019, 15273, 4429, 15203, 4732, 15105, 4911, 14981, 4932, 14836, 4818, 14679, 4621, 14517, 4386, 14359, 4156, 14083, 3795, 13808, 3437, 15360, 122, 15360, 137, 15358, 285, 15355, 636, 15344, 1274, 15322, 2177, 15281, 2765, 15215, 3223, 15120, 3451, 14995, 3569, 14846, 3567, 14681, 3466, 14511, 3305, 14344, 3121, 14037, 2800, 13753, 2467, 15360, 0, 15360, 1, 15359, 21, 15355, 89, 15346, 253, 15325, 479, 15287, 796, 15225, 1148, 15133, 1492, 15008, 1749, 14856, 1882, 14685, 1886, 14506, 1783, 14324, 1608, 13996, 1398, 13702, 1183]), Hn = null;
    function A_() {
      return Hn === null && (Hn = new js(E_, 16, 16, pi, vn), Hn.name = "DFG_LUT", Hn.minFilter = gt, Hn.magFilter = gt, Hn.wrapS = Rn, Hn.wrapT = Rn, Hn.generateMipmaps = false, Hn.needsUpdate = true), Hn;
    }
    var Go = class {
      constructor(e = {}) {
        let { canvas: t = vu(), context: n = null, depth: s = true, stencil: r = false, alpha: a = false, antialias: o = false, premultipliedAlpha: l = true, preserveDrawingBuffer: c = false, powerPreference: h = "default", failIfMajorPerformanceCaveat: f = false, reversedDepthBuffer: u = false, outputBufferType: g = Qt } = e;
        this.isWebGLRenderer = true;
        let _;
        if (n !== null) {
          if (typeof WebGLRenderingContext < "u" && n instanceof WebGLRenderingContext) throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");
          _ = n.getContextAttributes().alpha;
        } else _ = a;
        let M = g, m = /* @__PURE__ */ new Set([no, to, eo]), p = /* @__PURE__ */ new Set([Qt, Sn, xs, Ui, ja, Ka]), b = new Uint32Array(4), w = new Int32Array(4), E = { textures: [], min: [], max: [], resolution: [], intensity: [] }, A = null, y = null, d = [], v = [], U = null;
        this.domElement = t, this.debug = { checkShaderErrors: true, diagnostics: { keywords: false }, onShaderError: null }, this.autoClear = true, this.autoClearColor = true, this.autoClearDepth = true, this.autoClearStencil = true, this.sortObjects = true, this.clippingPlanes = [], this.localClippingEnabled = false, this.toneMapping = Nn, this.toneMappingExposure = 1, this.transmissionResolutionScale = 1;
        let R = this, F = false, O = null, P = null, H = null, z = null;
        this._outputColorSpace = mt;
        let Z = 0, V = 0, j = null, $ = -1, q = null, _e = new st(), K = new st(), Ee = null, X = new Oe(0), oe = 0, de = t.width, Se = t.height, se = 1, Fe = null, rt = null, Re = new st(0, 0, de, Se), Ye = new st(0, 0, de, Se), et = false, Xe = new oi(), wt = new La(), ft = false, en = false, lt = new je(), un = new B(), Ct = new st(), Wt = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: true }, tn = false;
        function nn() {
          return j === null ? se : 1;
        }
        let L = n;
        function sn(S, C) {
          return t.getContext(S, C);
        }
        let ct, ht, le, vt, we, Ne, T, x, D, ee, J, re, ce, W, Y, ae, ve, I, Q, te, ie, fe, pe;
        try {
          let S = { alpha: true, depth: s, stencil: r, antialias: o, premultipliedAlpha: l, preserveDrawingBuffer: c, powerPreference: h, failIfMajorPerformanceCaveat: f };
          if ("setAttribute" in t && t.setAttribute("data-engine", `three.js r${"188"}`), t.addEventListener("webglcontextlost", Be, false), t.addEventListener("webglcontextrestored", be, false), t.addEventListener("webglcontextcreationerror", me, false), L === null) {
            let C = "webgl2";
            if (L = sn(C, S), L === null) throw sn(C) ? new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.") : new Error("THREE.WebGLRenderer: Error creating WebGL context.");
          }
          Ce();
        } catch (S) {
          throw t.removeEventListener("webglcontextlost", Be, false), t.removeEventListener("webglcontextrestored", be, false), t.removeEventListener("webglcontextcreationerror", me, false), Ie("WebGLRenderer: " + S.message), S;
        }
        function Ce() {
          ct = new Og(L), ct.init(), ie = new S_(L, ct), ht = new Ag(L, ct, e, ie), le = new __(L, ct), ht.reversedDepthBuffer && u && le.buffers.depth.setReversed(true), P = L.createFramebuffer(), H = L.createFramebuffer(), z = L.createFramebuffer(), vt = new kg(L), we = new i_(), Ne = new x_(L, ct, le, we, ht, ie, vt), T = new Ng(R), x = new Bf(L), fe = new bg(L, x), D = new Hg(L, x, vt, fe), ee = new Gg(L, D, x, fe, vt), I = new Vg(L, ht, Ne), Y = new Rg(we), J = new n_(R, T, ct, ht, fe, Y), re = new T_(R, we), ce = new r_(), W = new u_(ct), ve = new Tg(R, T, le, ee, _, l), ae = new g_(R, ee, ht), pe = new b_(L, vt, ht, le), Q = new Eg(L, ct, vt), te = new Bg(L, ct, vt), vt.programs = J.programs, R.capabilities = ht, R.extensions = ct, R.properties = we, R.renderLists = ce, R.shadowMap = ae, R.state = le, R.info = vt;
        }
        M !== Qt && (U = new Xg(M, t.width, t.height, o, s, r));
        let ne = new vc(R, L);
        this.xr = ne, this.getContext = function() {
          return L;
        }, this.getContextAttributes = function() {
          return L.getContextAttributes();
        }, this.forceContextLoss = function() {
          let S = ct.get("WEBGL_lose_context");
          S && S.loseContext();
        }, this.forceContextRestore = function() {
          let S = ct.get("WEBGL_lose_context");
          S && S.restoreContext();
        }, this.getPixelRatio = function() {
          return se;
        }, this.setPixelRatio = function(S) {
          S === void 0 || S === se || (se = S, this.setSize(de, Se, false));
        }, this.getSize = function(S) {
          return S.set(de, Se);
        }, this.setSize = function(S, C, G = true) {
          if (ne.isPresenting) {
            Pe("WebGLRenderer: Can't change size while VR device is presenting.");
            return;
          }
          de = S, Se = C, t.width = Math.floor(S * se), t.height = Math.floor(C * se), G === true && (t.style.width = S + "px", t.style.height = C + "px"), U !== null && U.setSize(t.width, t.height), this.setViewport(0, 0, S, C);
        }, this.getDrawingBufferSize = function(S) {
          return S.set(de * se, Se * se).floor();
        }, this.setDrawingBufferSize = function(S, C, G) {
          de = S, Se = C, se = G, t.width = Math.floor(S * G), t.height = Math.floor(C * G), U !== null && U.setSize(t.width, t.height), this.setViewport(0, 0, S, C);
        }, this.setEffects = function(S) {
          if (M === Qt) {
            Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");
            return;
          }
          if (S) {
            for (let C = 0; C < S.length; C++) if (S[C].isOutputPass === true) {
              Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");
              break;
            }
          }
          U.setEffects(S || []);
        }, this.getCurrentViewport = function(S) {
          return S.copy(_e);
        }, this.getViewport = function(S) {
          return S.copy(Re);
        }, this.setViewport = function(S, C, G, N) {
          S.isVector4 ? Re.set(S.x, S.y, S.z, S.w) : Re.set(S, C, G, N), le.viewport(_e.copy(Re).multiplyScalar(nn()).round());
        }, this.getScissor = function(S) {
          return S.copy(Ye);
        }, this.setScissor = function(S, C, G, N) {
          S.isVector4 ? Ye.set(S.x, S.y, S.z, S.w) : Ye.set(S, C, G, N), le.scissor(K.copy(Ye).multiplyScalar(nn()).round());
        }, this.getScissorTest = function() {
          return et;
        }, this.setScissorTest = function(S) {
          le.setScissorTest(et = S);
        }, this.setOpaqueSort = function(S) {
          Fe = S;
        }, this.setTransparentSort = function(S) {
          rt = S;
        }, this.getClearColor = function(S) {
          return S.copy(ve.getClearColor());
        }, this.setClearColor = function() {
          ve.setClearColor(...arguments);
        }, this.getClearAlpha = function() {
          return ve.getClearAlpha();
        }, this.setClearAlpha = function() {
          ve.setClearAlpha(...arguments);
        }, this.clear = function(S = true, C = true, G = true) {
          let N = 0;
          if (S) {
            let k = false;
            if (j !== null) {
              let he = j.texture.format;
              k = m.has(he);
            }
            if (k) {
              let he = j.texture.type, Me = p.has(he), ue = ve.getClearColor(), xe = ve.getClearAlpha(), Ae = ue.r, Ue = ue.g, $e = ue.b;
              Me ? (b[0] = Ae, b[1] = Ue, b[2] = $e, b[3] = xe, L.clearBufferuiv(L.COLOR, 0, b)) : (w[0] = Ae, w[1] = Ue, w[2] = $e, w[3] = xe, L.clearBufferiv(L.COLOR, 0, w));
            } else N |= L.COLOR_BUFFER_BIT;
          }
          C && (N |= L.DEPTH_BUFFER_BIT, this.state.buffers.depth.setMask(true)), G && (N |= L.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), N !== 0 && L.clear(N);
        }, this.clearColor = function() {
          this.clear(true, false, false);
        }, this.clearDepth = function() {
          this.clear(false, true, false);
        }, this.clearStencil = function() {
          this.clear(false, false, true);
        }, this.setNodesHandler = function(S) {
          S.setRenderer(this), O = S;
        }, this.dispose = function() {
          t.removeEventListener("webglcontextlost", Be, false), t.removeEventListener("webglcontextrestored", be, false), t.removeEventListener("webglcontextcreationerror", me, false), U !== null && U.dispose(), ve.dispose(), ce.dispose(), W.dispose(), Ne.dispose(), we.dispose(), T.dispose(), ee.dispose(), D.dispose(), fe.dispose(), pe.dispose(), J.dispose(), ne.dispose(), ne.removeEventListener("sessionstart", qc), ne.removeEventListener("sessionend", eh), Si.stop();
        };
        function Be(S) {
          S.preventDefault(), zs("WebGLRenderer: Context Lost."), F = true;
        }
        function be() {
          zs("WebGLRenderer: Context Restored."), F = false;
          let S = vt.autoReset, C = ae.enabled, G = ae.autoUpdate, N = ae.needsUpdate, k = ae.type;
          Ce(), vt.autoReset = S, ae.enabled = C, ae.autoUpdate = G, ae.needsUpdate = N, ae.type = k;
        }
        function me(S) {
          Ie("WebGLRenderer: A WebGL context could not be created. Reason: ", S.statusMessage);
        }
        function ke(S) {
          let C = S.target;
          C.removeEventListener("dispose", ke), xt(C);
        }
        function xt(S) {
          dn(S), we.remove(S);
        }
        function dn(S) {
          let C = we.get(S).programs;
          C !== void 0 && (C.forEach(function(G) {
            J.releaseProgram(G);
          }), (S.isShaderMaterial || S.isNodeMaterial) && J.releaseShaderCache(S));
        }
        this.renderBufferDirect = function(S, C, G, N, k, he) {
          C === null && (C = Wt);
          let Me = k.isMesh && k.matrixWorld.determinantAffine() < 0, ue = Nd(S, C, G, N, k);
          le.setMaterial(N, Me);
          let xe = G.index, Ae = 1;
          if (N.wireframe === true) {
            if (xe = D.getWireframeAttribute(G), xe === void 0) return;
            Ae = 2;
          }
          let Ue = G.drawRange, $e = G.attributes.position, Te = Ue.start * Ae, Ge = (Ue.start + Ue.count) * Ae;
          he !== null && (Te = Math.max(Te, he.start * Ae), Ge = Math.min(Ge, (he.start + he.count) * Ae)), xe !== null ? (Te = Math.max(Te, 0), Ge = Math.min(Ge, xe.count)) : $e != null && (Te = Math.max(Te, 0), Ge = Math.min(Ge, $e.count));
          let pt = Ge - Te;
          if (pt < 0 || pt === 1 / 0) return;
          fe.setup(k, N, ue, G, xe);
          let it, tt = Q;
          if (xe !== null && (it = x.get(xe), tt = te, tt.setIndex(it)), k.isMesh) N.wireframe === true ? (le.setLineWidth(N.wireframeLinewidth * nn()), tt.setMode(L.LINES)) : tt.setMode(L.TRIANGLES);
          else if (k.isLine) {
            let Dt = N.linewidth;
            Dt === void 0 && (Dt = 1), le.setLineWidth(Dt * nn()), k.isLineSegments ? tt.setMode(L.LINES) : k.isLineLoop ? tt.setMode(L.LINE_LOOP) : tt.setMode(L.LINE_STRIP);
          } else k.isPoints ? tt.setMode(L.POINTS) : k.isSprite && tt.setMode(L.TRIANGLES);
          if (k.isBatchedMesh) if (ct.get("WEBGL_multi_draw")) tt.renderMultiDraw(k._multiDrawStarts, k._multiDrawCounts, k._multiDrawCount);
          else {
            let Dt = k._multiDrawStarts, ye = k._multiDrawCounts, Vt = k._multiDrawCount, Ze = xe ? x.get(xe).bytesPerElement : 1, vi = we.get(N).currentProgram.getUniforms();
            for (let Nt = 0; Nt < Vt; Nt++) vi.setValue(L, "_gl_DrawID", Nt), tt.render(Dt[Nt] / Ze, ye[Nt]);
          }
          else if (k.isInstancedMesh) tt.renderInstances(Te, pt, k.count);
          else if (G.isInstancedBufferGeometry) {
            let Dt = G._maxInstanceCount !== void 0 ? G._maxInstanceCount : 1 / 0, ye = Math.min(G.instanceCount, Dt);
            tt.renderInstances(Te, pt, ye);
          } else tt.render(Te, pt);
        };
        function Kc(S, C, G, N) {
          O !== null && S.isNodeMaterial && O.setObject(N, S), ft === true && Y.setState(S, G, false), S.transparent === true && S.side === _t && S.forceSinglePass === false ? (S.side = Ft, S.needsUpdate = true, Is(S, C, N), S.side = di, S.needsUpdate = true, Is(S, C, N), S.side = _t) : Is(S, C, N);
        }
        this.compile = function(S, C, G = null) {
          G === null && (G = S), O !== null && O.renderStart(S, C, G), y = W.get(G), y.init(C), v.push(y), G.traverseVisible(function(k) {
            k.isLight && k.layers.test(C.layers) && (y.pushLight(k), k.castShadow && y.pushShadow(k));
          }), S !== G && S.traverseVisible(function(k) {
            k.isLight && k.layers.test(C.layers) && (y.pushLight(k), k.castShadow && y.pushShadow(k));
          }), y.setupLights(), O !== null && O.updateLights(y.state.lightsArray), en = this.localClippingEnabled, ft = Y.init(this.clippingPlanes, en), ft === true && Y.setGlobalState(this.clippingPlanes, C), O !== null && ae.render(y.state.shadowsArray, G, C);
          let N = /* @__PURE__ */ new Set();
          return S.traverse(function(k) {
            if (!(k.isMesh || k.isPoints || k.isLine || k.isSprite)) return;
            let he = k.material;
            if (he) if (Array.isArray(he)) for (let Me = 0; Me < he.length; Me++) {
              let ue = he[Me];
              Kc(ue, G, C, k), N.add(ue);
            }
            else Kc(he, G, C, k), N.add(he);
          }), y = v.pop(), O !== null && O.renderEnd(), N;
        }, this.compileAsync = function(S, C, G = null) {
          let N = this.compile(S, C, G);
          return new Promise((k) => {
            function he() {
              if (N.forEach(function(Me) {
                let xe = we.get(Me).currentProgram;
                (xe === void 0 || xe.isReady()) && N.delete(Me);
              }), N.size === 0) {
                k(S);
                return;
              }
              setTimeout(he, 10);
            }
            ct.get("KHR_parallel_shader_compile") !== null ? he() : setTimeout(he, 10);
          });
        };
        let el = null;
        function Fd(S) {
          el && el(S);
        }
        function qc() {
          Si.stop();
        }
        function eh() {
          Si.start();
        }
        let Si = new Ju();
        Si.setAnimationLoop(Fd), typeof self < "u" && Si.setContext(self), this.setAnimationLoop = function(S) {
          el = S, ne.setAnimationLoop(S), S === null ? Si.stop() : Si.start();
        }, ne.addEventListener("sessionstart", qc), ne.addEventListener("sessionend", eh), this.render = function(S, C) {
          if (C !== void 0 && C.isCamera !== true) {
            Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");
            return;
          }
          if (F === true) return;
          O !== null && O.renderStart(S, C);
          let G = ne.enabled === true && ne.isPresenting === true, N = U !== null && (j === null || G) && U.begin(R, j);
          if (S.matrixWorldAutoUpdate === true && S.updateMatrixWorld(), C.parent === null && C.matrixWorldAutoUpdate === true && C.updateMatrixWorld(), ne.enabled === true && ne.isPresenting === true && (U === null || U.isCompositing() === false) && (ne.cameraAutoUpdate === true && ne.updateCamera(C), C = ne.getCamera()), S.isScene === true && S.onBeforeRender(R, S, C, j), y = W.get(S, v.length), y.init(C), y.state.textureUnits = Ne.getTextureUnits(), v.push(y), lt.multiplyMatrices(C.projectionMatrix, C.matrixWorldInverse), C.isArrayCamera ? wt.setFromArrayCamera(C) : Xe.setFromProjectionMatrix(lt, an, C.reversedDepth), en = this.localClippingEnabled, ft = Y.init(this.clippingPlanes, en), A = ce.get(S, d.length), A.init(), d.push(A), this.info.render.frame++, ne.enabled === true && ne.isPresenting === true) {
            let Me = R.xr.getDepthSensingMesh();
            Me !== null && tl(Me, C, -1 / 0, R.sortObjects);
          }
          tl(S, C, 0, R.sortObjects), A.finish(), O !== null && O.updateLights(y.state.lightsArray), R.sortObjects === true && A.sort(Fe, rt), tn = ne.enabled === false || ne.isPresenting === false || ne.hasDepthSensing() === false, tn && ve.addToRenderList(A, S), this.info.autoReset === true && this.info.reset(), ft === true && Y.beginShadows();
          let k = y.state.shadowsArray;
          if (ae.render(k, S, C), ft === true && Y.endShadows(), (N && U.hasRenderPass()) === false) {
            let Me = A.opaque, ue = A.transmissive;
            if (y.setupLights(), C.isArrayCamera) {
              let xe = C.cameras;
              if (ue.length > 0) for (let Ae = 0, Ue = xe.length; Ae < Ue; Ae++) {
                let $e = xe[Ae];
                nh(Me, ue, S, $e);
              }
              tn && ve.render(S);
              for (let Ae = 0, Ue = xe.length; Ae < Ue; Ae++) {
                let $e = xe[Ae];
                th(A, S, $e, $e.viewport);
              }
            } else ue.length > 0 && nh(Me, ue, S, C), tn && ve.render(S), th(A, S, C);
          }
          j !== null && V === 0 && (Ne.updateMultisampleRenderTarget(j), Ne.updateRenderTargetMipmap(j)), N && U.end(R), S.isScene === true && S.onAfterRender(R, S, C), fe.resetDefaultState(), $ = -1, q = null, v.pop(), v.length > 0 ? (y = v[v.length - 1], Ne.setTextureUnits(y.state.textureUnits), ft === true && Y.setGlobalState(R.clippingPlanes, y.state.camera)) : y = null, d.pop(), d.length > 0 ? A = d[d.length - 1] : A = null, O !== null && O.renderEnd();
        };
        function tl(S, C, G, N) {
          if (S.visible === false) return;
          if (S.layers.test(C.layers)) {
            if (S.isGroup) G = S.renderOrder;
            else if (S.isLOD) S.autoUpdate === true && S.update(C);
            else if (S.isLight) y.pushLight(S), S.castShadow && y.pushShadow(S);
            else if (S.isSprite) {
              let Me = C.isArrayCamera ? wt : Xe;
              if (!S.frustumCulled || S.intersectsFrustum(Me)) {
                N && Ct.setFromMatrixPosition(S.matrixWorld).applyMatrix4(lt);
                let ue = ee.update(S), xe = S.material;
                xe.visible && A.push(S, ue, xe, G, Ct.z, null, C);
              }
            } else if (S.isMesh || S.isLine || S.isPoints) {
              let Me = C.isArrayCamera ? wt : Xe;
              if (!S.frustumCulled || S.intersectsFrustum(Me)) {
                let ue = ee.update(S), xe = S.material;
                if (N && (S.boundingSphere !== void 0 ? (S.boundingSphere === null && S.computeBoundingSphere(), Ct.copy(S.boundingSphere.center)) : (ue.boundingSphere === null && ue.computeBoundingSphere(), Ct.copy(ue.boundingSphere.center)), Ct.applyMatrix4(S.matrixWorld).applyMatrix4(lt)), Array.isArray(xe)) {
                  let Ae = ue.groups;
                  for (let Ue = 0, $e = Ae.length; Ue < $e; Ue++) {
                    let Te = Ae[Ue], Ge = xe[Te.materialIndex];
                    Ge && Ge.visible && A.push(S, ue, Ge, G, Ct.z, Te, C);
                  }
                } else xe.visible && A.push(S, ue, xe, G, Ct.z, null, C);
              }
            }
          }
          let he = S.children;
          for (let Me = 0, ue = he.length; Me < ue; Me++) tl(he[Me], C, G, N);
        }
        function th(S, C, G, N) {
          let { opaque: k, transmissive: he, transparent: Me } = S;
          y.setupLightsView(G), ft === true && Y.setGlobalState(R.clippingPlanes, G), N && le.viewport(_e.copy(N)), k.length > 0 && Br(k, C, G), he.length > 0 && Br(he, C, G), Me.length > 0 && Br(Me, C, G), le.buffers.depth.setTest(true), le.buffers.depth.setMask(true), le.buffers.color.setMask(true), le.setPolygonOffset(false);
        }
        function nh(S, C, G, N) {
          if ((G.isScene === true ? G.overrideMaterial : null) !== null) return;
          if (y.state.transmissionRenderTarget[N.id] === void 0) {
            let Te = ct.has("EXT_color_buffer_half_float") || ct.has("EXT_color_buffer_float");
            y.state.transmissionRenderTarget[N.id] = new jt(1, 1, { generateMipmaps: true, type: Te ? vn : Qt, minFilter: Pi, samples: Math.max(4, ht.samples), stencilBuffer: r, resolveDepthBuffer: false, resolveStencilBuffer: false, storeMultisampledDepthBuffer: false, storeMultisampledStencilBuffer: false, colorSpace: Qe.workingColorSpace });
          }
          let he = y.state.transmissionRenderTarget[N.id], Me = N.viewport || _e;
          he.setSize(Me.z * R.transmissionResolutionScale, Me.w * R.transmissionResolutionScale);
          let ue = R.getRenderTarget(), xe = R.getActiveCubeFace(), Ae = R.getActiveMipmapLevel();
          R.setRenderTarget(he), R.getClearColor(X), oe = R.getClearAlpha(), oe < 1 && R.setClearColor(16777215, 0.5), R.clear(), tn && ve.render(G);
          let Ue = R.toneMapping;
          R.toneMapping = Nn;
          let $e = N.viewport;
          if (N.viewport !== void 0 && (N.viewport = void 0), y.setupLightsView(N), ft === true && Y.setGlobalState(R.clippingPlanes, N), Br(S, G, N), Ne.updateMultisampleRenderTarget(he), Ne.updateRenderTargetMipmap(he), ct.has("WEBGL_multisampled_render_to_texture") === false) {
            let Te = false;
            for (let Ge = 0, pt = C.length; Ge < pt; Ge++) {
              let it = C[Ge], { object: tt, geometry: Dt, material: ye, group: Vt } = it;
              if (ye.side === _t && tt.layers.test(N.layers)) {
                let Ze = ye.side;
                ye.side = Ft, ye.needsUpdate = true, ih(tt, G, N, Dt, ye, Vt), ye.side = Ze, ye.needsUpdate = true, Te = true;
              }
            }
            Te === true && (Ne.updateMultisampleRenderTarget(he), Ne.updateRenderTargetMipmap(he));
          }
          R.setRenderTarget(ue, xe, Ae), R.setClearColor(X, oe), $e !== void 0 && (N.viewport = $e), R.toneMapping = Ue;
        }
        function Br(S, C, G) {
          let N = C.isScene === true ? C.overrideMaterial : null;
          for (let k = 0, he = S.length; k < he; k++) {
            let Me = S[k], { object: ue, geometry: xe, group: Ae } = Me, Ue = Me.material;
            Ue.allowOverride === true && N !== null && (Ue = N), ue.layers.test(G.layers) && ih(ue, C, G, xe, Ue, Ae);
          }
        }
        function ih(S, C, G, N, k, he) {
          O !== null && k.isNodeMaterial && O.setObject(S, k), S.onBeforeRender(R, C, G, N, k, he), S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse, S.matrixWorld), S.normalMatrix.getNormalMatrix(S.modelViewMatrix), k.onBeforeRender(R, C, G, N, S, he), k.transparent === true && k.side === _t && k.forceSinglePass === false ? (k.side = Ft, k.needsUpdate = true, R.renderBufferDirect(G, C, N, k, S, he), k.side = di, k.needsUpdate = true, R.renderBufferDirect(G, C, N, k, S, he), k.side = _t) : R.renderBufferDirect(G, C, N, k, S, he), S.onAfterRender(R, C, G, N, k, he);
        }
        function sh(S) {
          let C = 0;
          for (let G of S) G.texture !== null && C++;
          return C;
        }
        function Is(S, C, G) {
          C.isScene !== true && (C = Wt);
          let N = we.get(S), k = y.state.lights, he = y.state.shadowsArray, Me = k.state.version, ue = J.getParameters(S, k.state, he, C, G, y.state.lightProbeGridArray), xe = J.getProgramCacheKey(ue), Ae = N.programs;
          N.environment = S.isMeshStandardMaterial || S.isMeshLambertMaterial || S.isMeshPhongMaterial ? C.environment : null, N.fog = C.fog;
          let Ue = S.isMeshStandardMaterial || S.isMeshLambertMaterial && !S.envMap || S.isMeshPhongMaterial && !S.envMap;
          N.envMap = T.get(S.envMap || N.environment, Ue), N.envMapRotation = N.environment !== null && S.envMap === null ? C.environmentRotation : S.envMapRotation, Ae === void 0 && (S.addEventListener("dispose", ke), Ae = /* @__PURE__ */ new Map(), N.programs = Ae, N.programVariants = /* @__PURE__ */ new Map());
          let $e = Ae.get(xe);
          if ($e !== void 0) {
            if (N.currentProgram === $e && N.lightsStateVersion === Me) return ah(S, ue), $e;
          } else ue.uniforms = J.getUniforms(S), O !== null && S.isNodeMaterial && O.build(S, G, ue), S.onBeforeCompile(ue, R), $e = J.acquireProgram(ue, xe), Ae.set(xe, $e), N.uniforms = ue.uniforms;
          let Te = N.uniforms;
          return (!S.isShaderMaterial && !S.isRawShaderMaterial || S.clipping === true) && (Te.clippingPlanes = Y.uniform), ah(S, ue), N.needsLights = Hd(S), N.lightsStateVersion = Me, N.needsLights && (Te.ambientLightColor.value = k.state.ambient, Te.sunLights.value = k.state.sun, Te.sunLightShadows.value = k.state.sunShadow, Te.directionalLights.value = k.state.directional, Te.directionalLightShadows.value = k.state.directionalShadow, Te.spotLights.value = k.state.spot, Te.spotLightShadows.value = k.state.spotShadow, Te.rectAreaLights.value = k.state.rectArea, Te.ltc_1.value = k.state.rectAreaLTC1, Te.ltc_2.value = k.state.rectAreaLTC2, Te.pointLights.value = k.state.point, Te.pointLightShadows.value = k.state.pointShadow, Te.hemisphereLights.value = k.state.hemi, Te.sunShadowMatrix.value = k.state.sunShadowMatrix, Te.sunShadowCascade.value = k.state.sunShadowCascade, Te.directionalShadowMatrix.value = k.state.directionalShadowMatrix, Te.spotLightMatrix.value = k.state.spotLightMatrix, Te.spotLightMap.value = k.state.spotLightMap, Te.pointShadowMatrix.value = k.state.pointShadowMatrix), N.numLightProbeGrids = sh(y.state.lightProbeGridArray), N.currentProgram = $e, N.uniformsList = null, $e;
        }
        function Dd(S, C, G, N, k) {
          let he = we.get(S), Me = he.currentProgram.id + "," + N + "," + k, ue = he.programVariants.get(Me);
          return ue === void 0 ? (ue = Is(S, C, G), he.programVariants.set(Me, ue)) : (he.currentProgram = ue, he.uniformsList = null, he.outputColorSpace = N, he.toneMapping = k), ue;
        }
        function rh(S) {
          if (S.uniformsList === null) {
            let C = S.currentProgram.getUniforms();
            S.uniformsList = Ss.seqWithValue(C.seq, S.uniforms);
          }
          return S.uniformsList;
        }
        function ah(S, C) {
          let G = we.get(S);
          G.outputColorSpace = C.outputColorSpace, G.batching = C.batching, G.batchingColor = C.batchingColor, G.instancing = C.instancing, G.instancingColor = C.instancingColor, G.instancingMorph = C.instancingMorph, G.skinning = C.skinning, G.morphTargets = C.morphTargets, G.morphNormals = C.morphNormals, G.morphColors = C.morphColors, G.morphTargetsCount = C.morphTargetsCount, G.numClippingPlanes = C.numClippingPlanes, G.numIntersection = C.numClipIntersection, G.vertexAlphas = C.vertexAlphas, G.vertexTangents = C.vertexTangents, G.toneMapping = C.toneMapping;
        }
        function Nd(S, C, G, N, k) {
          C.isScene !== true && (C = Wt), Ne.resetTextureUnits();
          let he = C.fog, Me = N.isMeshStandardMaterial || N.isMeshLambertMaterial || N.isMeshPhongMaterial ? C.environment : null, ue = j === null ? R.outputColorSpace : j.isXRRenderTarget === true ? j.texture.colorSpace : Qe.workingColorSpace, xe = N.isMeshStandardMaterial || N.isMeshLambertMaterial && !N.envMap || N.isMeshPhongMaterial && !N.envMap, Ae = T.get(N.envMap || Me, xe), Ue = N.vertexColors === true && !!G.attributes.color && G.attributes.color.itemSize === 4, $e = !!G.attributes.tangent && (!!N.normalMap || N.anisotropy > 0), Te = !!G.morphAttributes.position, Ge = !!G.morphAttributes.normal, pt = !!G.morphAttributes.color, it = Nn;
          N.toneMapped && (j === null || j.isXRRenderTarget === true) && (it = R.toneMapping);
          let tt = G.morphAttributes.position || G.morphAttributes.normal || G.morphAttributes.color, Dt = tt !== void 0 ? tt.length : 0, ye = we.get(N), Vt = y.state.lights;
          if (ft === true && (en === true || S !== q)) {
            let at = S === q && N.id === $;
            Y.setState(N, S, at);
          }
          let Ze = false, vi = false;
          N.version === ye.__version ? ye.needsLights && ye.lightsStateVersion !== Vt.state.version || k.isBatchedMesh && ye.batching === false || !k.isBatchedMesh && ye.batching === true || k.isBatchedMesh && ye.batchingColor === true && k._colorsTexture === null || k.isBatchedMesh && ye.batchingColor === false && k._colorsTexture !== null || k.isInstancedMesh && ye.instancing === false || !k.isInstancedMesh && ye.instancing === true || k.isSkinnedMesh && ye.skinning === false || !k.isSkinnedMesh && ye.skinning === true || k.isInstancedMesh && ye.instancingColor === true && k.instanceColor === null || k.isInstancedMesh && ye.instancingColor === false && k.instanceColor !== null || k.isInstancedMesh && ye.instancingMorph === true && k.morphTexture === null || k.isInstancedMesh && ye.instancingMorph === false && k.morphTexture !== null || ye.envMap !== Ae || N.fog === true && ye.fog !== he || ye.numClippingPlanes !== void 0 && (ye.numClippingPlanes !== Y.numPlanes || ye.numIntersection !== Y.numIntersection) || ye.vertexAlphas !== Ue || ye.vertexTangents !== $e || ye.morphTargets !== Te || ye.morphNormals !== Ge || ye.morphColors !== pt || ye.morphTargetsCount !== Dt || ye.numLightProbeGrids !== sh(y.state.lightProbeGridArray) ? Ze = true : (ye.outputColorSpace !== ue || ye.toneMapping !== it) && (vi = true) : (Ze = true, ye.__version = N.version);
          let Nt = ye.currentProgram;
          (Ze === true || vi === true) && (Nt = vi === true ? Dd(N, C, k, ue, it) : Is(N, C, k), O && N.isNodeMaterial && O.onUpdateProgram(N, Nt, ye));
          let kr = false, ti = false, Mi = false, We = Nt.getUniforms(), Et = ye.uniforms;
          if (le.useProgram(Nt.program) && (kr = true, ti = true, Mi = true), N.id !== $ && ($ = N.id, ti = true), kr || q !== S) {
            le.buffers.depth.getReversed() && S.reversedDepth !== true && (S._reversedDepth = true, S.updateProjectionMatrix()), We.setValue(L, "projectionMatrix", S.projectionMatrix), We.setValue(L, "viewMatrix", S.matrixWorldInverse);
            let Mt = We.map.cameraPosition;
            Mt !== void 0 && Mt.setValue(L, un.setFromMatrixPosition(S.matrixWorld)), ht.logarithmicDepthBuffer && We.setValue(L, "logDepthBufFC", 2 / (Math.log(S.far + 1) / Math.LN2)), (N.isMeshPhongMaterial || N.isMeshToonMaterial || N.isMeshLambertMaterial || N.isMeshBasicMaterial || N.isMeshStandardMaterial || N.isShaderMaterial) && We.setValue(L, "isOrthographic", S.isOrthographicCamera === true), q !== S && (q = S, ti = true, Mi = true);
          }
          if (ye.needsLights && (Vt.state.sunShadowMap.length > 0 && We.setValue(L, "sunShadowMap", Vt.state.sunShadowMap, Ne), Vt.state.directionalShadowMap.length > 0 && We.setValue(L, "directionalShadowMap", Vt.state.directionalShadowMap, Ne), Vt.state.spotShadowMap.length > 0 && We.setValue(L, "spotShadowMap", Vt.state.spotShadowMap, Ne), Vt.state.pointShadowMap.length > 0 && We.setValue(L, "pointShadowMap", Vt.state.pointShadowMap, Ne)), k.isSkinnedMesh) {
            We.setOptional(L, k, "bindMatrix"), We.setOptional(L, k, "bindMatrixInverse");
            let at = k.skeleton;
            at && (at.boneTexture === null && at.computeBoneTexture(), We.setValue(L, "boneTexture", at.boneTexture, Ne));
          }
          k.isBatchedMesh && (We.setOptional(L, k, "batchingTexture"), We.setValue(L, "batchingTexture", k._matricesTexture, Ne), We.setOptional(L, k, "batchingIdTexture"), We.setValue(L, "batchingIdTexture", k._indirectTexture, Ne), We.setOptional(L, k, "batchingColorTexture"), k._colorsTexture !== null && We.setValue(L, "batchingColorTexture", k._colorsTexture, Ne));
          let fn = G.morphAttributes;
          if ((fn.position !== void 0 || fn.normal !== void 0 || fn.color !== void 0) && I.update(k, G, Nt), (ti || ye.receiveShadow !== k.receiveShadow) && (ye.receiveShadow = k.receiveShadow, We.setValue(L, "receiveShadow", k.receiveShadow)), (N.isMeshStandardMaterial || N.isMeshLambertMaterial || N.isMeshPhongMaterial) && N.envMap === null && C.environment !== null && (Et.envMapIntensity.value = C.environmentIntensity), Et.dfgLUT !== void 0 && (Et.dfgLUT.value = A_()), ti) {
            if (We.setValue(L, "toneMappingExposure", R.toneMappingExposure), ye.needsLights && Od(Et, Mi), he && N.fog === true && re.refreshFogUniforms(Et, he), re.refreshMaterialUniforms(Et, N, se, Se, y.state.transmissionRenderTarget[S.id]), ye.needsLights && ye.numLightProbeGrids > 0) {
              let at = E, Mt = 0;
              for (let bn of y.state.lightProbeGridArray) bn.texture !== null && (at.textures[Mt] = bn.texture, at.min[Mt] = bn.boundingBox.min, at.max[Mt] = bn.boundingBox.max, at.resolution[Mt] = bn.resolution, at.intensity[Mt] = bn.intensity, Mt++);
              for (let bn in at) at[bn].length = Mt;
              Et.probesSH.value = at.textures, Et.probesMin.value = at.min, Et.probesMax.value = at.max, Et.probesResolution.value = at.resolution, Et.probesIntensity.value = at.intensity;
            }
            Ss.upload(L, rh(ye), Et, Ne);
          }
          if (N.isShaderMaterial && N.uniformsNeedUpdate === true && (Ss.upload(L, rh(ye), Et, Ne), N.uniformsNeedUpdate = false), N.isSpriteMaterial && We.setValue(L, "center", k.center), We.setValue(L, "modelViewMatrix", k.modelViewMatrix), We.setValue(L, "normalMatrix", k.normalMatrix), We.setValue(L, "modelMatrix", k.matrixWorld), N.uniformsGroups !== void 0) {
            let at = N.uniformsGroups;
            for (let Mt = 0, bn = at.length; Mt < bn; Mt++) {
              let lh = at[Mt];
              pe.update(lh, Nt), pe.bind(lh, Nt);
            }
          }
          return Nt;
        }
        function Od(S, C) {
          S.ambientLightColor.needsUpdate = C, S.sunLights.needsUpdate = C, S.sunLightShadows.needsUpdate = C, S.directionalLights.needsUpdate = C, S.directionalLightShadows.needsUpdate = C, S.pointLights.needsUpdate = C, S.pointLightShadows.needsUpdate = C, S.spotLights.needsUpdate = C, S.spotLightShadows.needsUpdate = C, S.rectAreaLights.needsUpdate = C, S.hemisphereLights.needsUpdate = C;
        }
        function Hd(S) {
          return S.isMeshLambertMaterial || S.isMeshToonMaterial || S.isMeshPhongMaterial || S.isMeshStandardMaterial || S.isShadowMaterial || S.isShaderMaterial && S.lights === true;
        }
        this.getActiveCubeFace = function() {
          return Z;
        }, this.getActiveMipmapLevel = function() {
          return V;
        }, this.getRenderTarget = function() {
          return j;
        }, this.setRenderTargetTextures = function(S, C, G) {
          let N = we.get(S);
          N.__autoAllocateDepthBuffer = S.resolveDepthBuffer === false, N.__autoAllocateDepthBuffer === false && (N.__useRenderToTexture = false), we.get(S.texture).__webglTexture = C, we.get(S.depthTexture).__webglTexture = N.__autoAllocateDepthBuffer ? void 0 : G, N.__hasExternalTextures = true;
        }, this.setRenderTargetFramebuffer = function(S, C) {
          let G = we.get(S);
          G.__webglFramebuffer = C, G.__useDefaultFramebuffer = C === void 0;
        }, this.setRenderTarget = function(S, C = 0, G = 0) {
          j = S, Z = C, V = G;
          let N = null, k = false, he = false;
          if (S) {
            let ue = we.get(S);
            if (ue.__useDefaultFramebuffer !== void 0) {
              le.bindFramebuffer(L.FRAMEBUFFER, ue.__webglFramebuffer), _e.copy(S.viewport), K.copy(S.scissor), Ee = S.scissorTest, le.viewport(_e), le.scissor(K), le.setScissorTest(Ee), $ = -1;
              return;
            } else if (ue.__webglFramebuffer === void 0) Ne.setupRenderTarget(S);
            else if (ue.__hasExternalTextures) Ne.rebindTextures(S, we.get(S.texture).__webglTexture, we.get(S.depthTexture).__webglTexture);
            else if (S.depthBuffer) {
              let Ue = S.depthTexture;
              if (ue.__boundDepthTexture !== Ue) {
                if (Ue !== null && we.has(Ue) && (S.width !== Ue.image.width || S.height !== Ue.image.height)) throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");
                Ne.setupDepthRenderbuffer(S);
              }
            }
            let xe = S.texture;
            (xe.isData3DTexture || xe.isDataArrayTexture || xe.isCompressedArrayTexture) && (he = true);
            let Ae = we.get(S).__webglFramebuffer;
            S.isWebGLCubeRenderTarget ? (Array.isArray(Ae[C]) ? N = Ae[C][G] : N = Ae[C], k = true) : S.samples > 0 && Ne.useMultisampledRTT(S) === false ? N = we.get(S).__webglMultisampledFramebuffer : Array.isArray(Ae) ? N = Ae[G] : N = Ae, _e.copy(S.viewport), K.copy(S.scissor), Ee = S.scissorTest;
          } else _e.copy(Re).multiplyScalar(se).round(), K.copy(Ye).multiplyScalar(se).round(), Ee = et;
          if (G !== 0 && (N = P), le.bindFramebuffer(L.FRAMEBUFFER, N) && le.drawBuffers(S, N), le.viewport(_e), le.scissor(K), le.setScissorTest(Ee), k) {
            let ue = we.get(S.texture);
            L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_CUBE_MAP_POSITIVE_X + C, ue.__webglTexture, G);
          } else if (he) {
            let ue = C;
            for (let xe = 0; xe < S.textures.length; xe++) {
              let Ae = we.get(S.textures[xe]);
              L.framebufferTextureLayer(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0 + xe, Ae.__webglTexture, G, ue);
            }
          } else if (S !== null && G !== 0) {
            let ue = we.get(S.texture);
            L.framebufferTexture2D(L.FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, ue.__webglTexture, G);
          }
          $ = -1;
        };
        function oh(S) {
          let C = we.get(S);
          return (C.__readFormat !== S.format || C.__readType !== S.type) && (C.__readFormat = S.format, C.__readType = S.type, C.__formatReadable = ht.textureFormatReadable(S.format), C.__typeReadable = ht.textureTypeReadable(S.type)), C;
        }
        this.readRenderTargetPixels = function(S, C, G, N, k, he, Me, ue = 0) {
          if (!(S && S.isWebGLRenderTarget)) {
            Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
            return;
          }
          let xe = we.get(S).__webglFramebuffer;
          if (S.isWebGLCubeRenderTarget && Me !== void 0 && (xe = xe[Me]), Array.isArray(xe) && (xe = xe[0]), xe) {
            let Ae = le.getBoundFramebuffer(L.READ_FRAMEBUFFER);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, xe);
            try {
              let Ue = S.textures[ue], $e = Ue.format, Te = Ue.type;
              S.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + ue);
              let Ge = oh(Ue);
              if (Ge.__formatReadable === false) {
                Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
                return;
              }
              if (Ge.__typeReadable === false) {
                Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
                return;
              }
              C >= 0 && C <= S.width - N && G >= 0 && G <= S.height - k && L.readPixels(C, G, N, k, ie.convert($e), ie.convert(Te), he);
            } finally {
              le.bindFramebuffer(L.READ_FRAMEBUFFER, Ae);
            }
          }
        }, this.readRenderTargetPixelsAsync = async function(S, C, G, N, k, he, Me, ue = 0) {
          if (!(S && S.isWebGLRenderTarget)) throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
          let xe = we.get(S).__webglFramebuffer;
          if (S.isWebGLCubeRenderTarget && Me !== void 0 && (xe = xe[Me]), Array.isArray(xe) && (xe = xe[0]), xe) if (C >= 0 && C <= S.width - N && G >= 0 && G <= S.height - k) {
            let Ae = le.getBoundFramebuffer(L.READ_FRAMEBUFFER);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, xe);
            let Ue = S.textures[ue], $e = Ue.format, Te = Ue.type;
            S.textures.length > 1 && L.readBuffer(L.COLOR_ATTACHMENT0 + ue);
            let Ge = oh(Ue);
            if (Ge.__formatReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");
            if (Ge.__typeReadable === false) throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");
            let pt = L.createBuffer();
            L.bindBuffer(L.PIXEL_PACK_BUFFER, pt), L.bufferData(L.PIXEL_PACK_BUFFER, he.byteLength, L.STREAM_READ), L.readPixels(C, G, N, k, ie.convert($e), ie.convert(Te), 0), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), le.bindFramebuffer(L.READ_FRAMEBUFFER, Ae);
            let it = L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE, 0);
            return L.flush(), await yu(L, it, 4), L.bindBuffer(L.PIXEL_PACK_BUFFER, pt), L.getBufferSubData(L.PIXEL_PACK_BUFFER, 0, he), L.bindBuffer(L.PIXEL_PACK_BUFFER, null), L.deleteBuffer(pt), L.deleteSync(it), he;
          } else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.");
        }, this.copyFramebufferToTexture = function(S, C = null, G = 0) {
          let N = Math.pow(2, -G), k = Math.floor(S.image.width * N), he = Math.floor(S.image.height * N), Me = C !== null ? C.x : 0, ue = C !== null ? C.y : 0;
          Ne.setTexture2D(S, 0), le.activeTexture(L.TEXTURE0), L.copyTexSubImage2D(L.TEXTURE_2D, G, 0, 0, Me, ue, k, he), le.unbindTexture();
        }, this.copyTextureToTexture = function(S, C, G = null, N = null, k = 0, he = 0) {
          let Me, ue, xe, Ae, Ue, $e, Te, Ge, pt, it = S.isCompressedTexture ? S.mipmaps[he] : S.image;
          if (G !== null) Me = G.max.x - G.min.x, ue = G.max.y - G.min.y, xe = G.isBox3 ? G.max.z - G.min.z : 1, Ae = G.min.x, Ue = G.min.y, $e = G.isBox3 ? G.min.z : 0;
          else {
            let We = Math.pow(2, -k);
            Me = Math.floor(S.width * We), ue = Math.floor(S.height * We), S.isDataArrayTexture ? xe = it.depth : S.isData3DTexture ? xe = Math.floor(it.depth * We) : xe = 1, Ae = 0, Ue = 0, $e = 0;
          }
          N !== null ? (Te = N.x, Ge = N.y, pt = N.z) : (Te = 0, Ge = 0, pt = 0);
          let tt = ie.convert(C.format), Dt = ie.convert(C.type), ye;
          C.isData3DTexture ? (Ne.setTexture3D(C, 0), ye = L.TEXTURE_3D) : C.isDataArrayTexture || C.isCompressedArrayTexture ? (Ne.setTexture2DArray(C, 0), ye = L.TEXTURE_2D_ARRAY) : (Ne.setTexture2D(C, 0), ye = L.TEXTURE_2D), le.activeTexture(L.TEXTURE0), le.pixelStorei(L.UNPACK_FLIP_Y_WEBGL, C.flipY), le.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL, C.premultiplyAlpha), le.pixelStorei(L.UNPACK_ALIGNMENT, C.unpackAlignment);
          let Vt = le.getParameter(L.UNPACK_ROW_LENGTH), Ze = le.getParameter(L.UNPACK_IMAGE_HEIGHT), vi = le.getParameter(L.UNPACK_SKIP_PIXELS), Nt = le.getParameter(L.UNPACK_SKIP_ROWS), kr = le.getParameter(L.UNPACK_SKIP_IMAGES);
          le.pixelStorei(L.UNPACK_ROW_LENGTH, it.width), le.pixelStorei(L.UNPACK_IMAGE_HEIGHT, it.height), le.pixelStorei(L.UNPACK_SKIP_PIXELS, Ae), le.pixelStorei(L.UNPACK_SKIP_ROWS, Ue), le.pixelStorei(L.UNPACK_SKIP_IMAGES, $e);
          let ti = S.isDataArrayTexture || S.isData3DTexture, Mi = C.isDataArrayTexture || C.isData3DTexture;
          if (S.isDepthTexture) {
            let We = we.get(S), Et = we.get(C), fn = we.get(We.__renderTarget), at = we.get(Et.__renderTarget);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, fn.__webglFramebuffer), le.bindFramebuffer(L.DRAW_FRAMEBUFFER, at.__webglFramebuffer);
            for (let Mt = 0; Mt < xe; Mt++) ti && (L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, we.get(S).__webglTexture, k, $e + Mt), L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, we.get(C).__webglTexture, he, pt + Mt)), L.blitFramebuffer(Ae, Ue, Ae + Me, Ue + ue, Te, Ge, Te + Me, Ge + ue, L.DEPTH_BUFFER_BIT, L.NEAREST);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, null), le.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
          } else if (k !== 0 || S.isRenderTargetTexture || we.has(S)) {
            let We = we.get(S), Et = we.get(C);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, H), le.bindFramebuffer(L.DRAW_FRAMEBUFFER, z);
            for (let fn = 0; fn < xe; fn++) ti ? L.framebufferTextureLayer(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, We.__webglTexture, k, $e + fn) : L.framebufferTexture2D(L.READ_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, We.__webglTexture, k), Mi ? L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, Et.__webglTexture, he, pt + fn) : L.framebufferTexture2D(L.DRAW_FRAMEBUFFER, L.COLOR_ATTACHMENT0, L.TEXTURE_2D, Et.__webglTexture, he), k !== 0 ? L.blitFramebuffer(Ae, Ue, Ae + Me, Ue + ue, Te, Ge, Te + Me, Ge + ue, L.COLOR_BUFFER_BIT, L.NEAREST) : Mi ? L.copyTexSubImage3D(ye, he, Te, Ge, pt + fn, Ae, Ue, Me, ue) : L.copyTexSubImage2D(ye, he, Te, Ge, Ae, Ue, Me, ue);
            le.bindFramebuffer(L.READ_FRAMEBUFFER, null), le.bindFramebuffer(L.DRAW_FRAMEBUFFER, null);
          } else Mi ? S.isDataTexture || S.isData3DTexture ? L.texSubImage3D(ye, he, Te, Ge, pt, Me, ue, xe, tt, Dt, it.data) : C.isCompressedArrayTexture ? L.compressedTexSubImage3D(ye, he, Te, Ge, pt, it.width, it.height, xe, tt, it.data) : L.texSubImage3D(ye, he, Te, Ge, pt, Me, ue, xe, tt, Dt, it) : S.isDataTexture ? L.texSubImage2D(L.TEXTURE_2D, he, Te, Ge, Me, ue, tt, Dt, it.data) : S.isCompressedTexture ? L.compressedTexSubImage2D(L.TEXTURE_2D, he, Te, Ge, it.width, it.height, tt, it.data) : L.texSubImage2D(L.TEXTURE_2D, he, Te, Ge, Me, ue, tt, Dt, it);
          le.pixelStorei(L.UNPACK_ROW_LENGTH, Vt), le.pixelStorei(L.UNPACK_IMAGE_HEIGHT, Ze), le.pixelStorei(L.UNPACK_SKIP_PIXELS, vi), le.pixelStorei(L.UNPACK_SKIP_ROWS, Nt), le.pixelStorei(L.UNPACK_SKIP_IMAGES, kr), he === 0 && C.generateMipmaps === true && C.mipmapsAutoUpdate === true && L.generateMipmap(ye), le.unbindTexture();
        }, this.initRenderTarget = function(S) {
          we.get(S).__webglFramebuffer === void 0 && Ne.setupRenderTarget(S);
        }, this.initTexture = function(S) {
          S.isCubeTexture ? Ne.setTextureCube(S, 0) : S.isData3DTexture ? Ne.setTexture3D(S, 0) : S.isDataArrayTexture || S.isCompressedArrayTexture ? Ne.setTexture2DArray(S, 0) : Ne.setTexture2D(S, 0), le.unbindTexture();
        }, this.resetState = function() {
          Z = 0, V = 0, j = null, le.reset(), fe.reset();
        }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
      }
      get coordinateSystem() {
        return an;
      }
      get outputColorSpace() {
        return this._outputColorSpace;
      }
      set outputColorSpace(e) {
        this._outputColorSpace = e;
        let t = this.getContext();
        t.drawingBufferColorSpace = Qe._getDrawingBufferColorSpace(e), t.unpackColorSpace = Qe._getUnpackColorSpace();
      }
    };
    var ld = "./sky.jpg";
    var cd = "./rock.jpg";
    var hd = "";
    function ud({ scene: i, groupAt: e, frame: t, box: n, mat: s, flat: r, glowTex: a, onStatus: o }) {
      const W = 1920, H = 1080, cv = document.createElement("canvas");
      cv.width = W;
      cv.height = H;
      const x = cv.getContext("2d");
      const tex = new li(cv);
      tex.colorSpace = mt;
      const slide = (c1, c2, acc, title, sub) => {
        const c = document.createElement("canvas");
        c.width = W;
        c.height = H;
        const g = c.getContext("2d"), gr2 = g.createLinearGradient(0, 0, W, H);
        gr2.addColorStop(0, c1);
        gr2.addColorStop(1, c2);
        g.fillStyle = gr2;
        g.fillRect(0, 0, W, H);
        g.globalAlpha = 0.14;
        g.fillStyle = acc;
        for (let k = 0; k < 7; k++) {
          g.beginPath();
          g.arc(W * (k * 0.37 % 1), H * (k * 0.53 % 1), 40 + k * 22, 0, 7);
          g.fill();
        }
        g.globalAlpha = 1;
        g.fillRect(W * 0.38, H * 0.66, W * 0.24, 8);
        g.textAlign = "center";
        g.fillStyle = "#fff";
        g.font = "800 160px sans-serif";
        g.fillText(title, W / 2, H * 0.5);
        g.fillStyle = acc;
        g.font = "500 64px sans-serif";
        g.fillText(sub, W / 2, H * 0.8);
        return c;
      };
      const demo = [slide("#121a36", "#44246d", "#62ffd0", "TU MARCA", "EN MOVIMIENTO"), slide("#3b0d4f", "#b20de9", "#ffd36b", "IMMERSA RUSH", "JUEGA CON TODA LA SALA"), slide("#062b33", "#0f6f68", "#9effe7", "PATROCINA", "ESTE NIVEL")];
      let slots={},currentSlot=null,video=null,videoTex=null;
      let list = demo, label = "Im\xE1genes de muestra", last = -1, w = /* @__PURE__ */ new Map(), U = "ready", ver = 0;
      const HOLD = 4.2, FADE = 0.9;
      const cover = (img, p2, dir, alpha, dx) => {
        const iw = img.width, ih = img.height, k = Math.max(W / iw, H / ih) * (1.04 + 0.1 * (dir ? p2 : 1 - p2)), dw = iw * k, dh2 = ih * k;
        x.globalAlpha = alpha;
        x.drawImage(img, (W - dw) * (dir ? p2 : 1 - p2) + dx, (H - dh2) / 2, dw, dh2);
        x.globalAlpha = 1;
      };
      function draw(now) {
        if (now - last < 1 / 15 && ver === 0) return;
        last = now;
        ver = 0;
        const m2 = list.length, T = now / HOLD, k = Math.floor(T) % m2, p2 = T % 1, f = Math.max(0, (p2 * HOLD - (HOLD - FADE)) / FADE);
        x.fillStyle = "#0c1128";
        x.fillRect(0, 0, W, H);
        cover(list[k], 0.15 + p2 * 0.7, k % 2, 1, 0);
        if (f > 0) {
          const q = f * f * (3 - 2 * f);
          cover(list[(k + 1) % m2], 0.15 * q, (k + 1) % 2, q, (1 - q) * W * 0.12);
          x.fillStyle = "rgba(150,255,230," + 0.35 * Math.sin(q * Math.PI) + ")";
          x.fillRect(W * (q * 1.3 - 0.15), 0, W * 0.04, H);
        }
        const sh = now * 0.28 % 2.6 - 0.8, g = x.createLinearGradient(W * sh, 0, W * (sh + 0.22), H * 0.4);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.5, "rgba(255,255,255,.10)");
        g.addColorStop(1, "rgba(255,255,255,0)");
        x.fillStyle = g;
        x.fillRect(0, 0, W, H);
        tex.needsUpdate = true;
      }
      const M = s(1581101, { metalness: 0.76, roughness: 0.38 }), m = r(10383592), p = r(526864), b = new Dn(1, 1);
      function O(K, Ee, X, oe) {
        const de = 14.4 * oe, Se = 8.1 * oe, se = e(Ee, X, Se * 0.5 + 1.6);
        se.rotateY(X > 0 ? -0.22 : 0.22);
        se.add(n(de + 0.55, Se + 0.55, 0.55, M, 0, 0, -0.12), n(de + 0.04, Se + 0.04, 0.06, p, 0, 0, 0.2), n(de + 0.28, 0.085, 0.055, m, 0, Se * 0.5 + 0.12, 0.23), n(de + 0.28, 0.085, 0.055, m, 0, -Se * 0.5 - 0.12, 0.23));
        for (const et of [-1, 1]) se.add(n(0.08, Se + 0.15, 0.05, m, et * (de * 0.5 + 0.12), 0, 0.23), n(0.6, 34, 0.6, M, et * de * 0.31, -Se * 0.5 - 17, -0.35), n(1.4, 0.5, 1.2, M, et * de * 0.31, -Se * 0.5 - 0.5, -0.35));
        se.add(n(de * 0.62, 0.3, 0.3, M, 0, -Se * 0.5 - 2.6, -0.35));
        const sc2 = new nt(b, new Ln({ map: tex, toneMapped: false, fog: true }));
        sc2.scale.set(de, Se, 1);
        sc2.position.z = 0.26;
        se.add(sc2);
        const gl2 = new Jn(new Un({ map: a, color: 8938469, opacity: 0.21, depthWrite: false, transparent: true, blending: cn }));
        gl2.position.set(0, Se * 0.5, 0.3);
        gl2.scale.set(de * 0.94, 1.7, 1);
        se.add(gl2);
        i.add(se);
        w.set(K, { kind: K, distance: Ee, offset: X, scale: oe, group: se, material: sc2.material });
      }
      O("start", 32, 18.8, 1.12);
      O("course", 492, 18.8, 1.14);
      async function configure(config){
        const safe=url=>typeof url==="string"&&url.startsWith("/rush-assets/");
        const items=Object.entries(config||{}).filter(([key])=>["start","course","finish"].includes(key));
        await Promise.all(items.map(async ([key,media])=>{
          if(!Array.isArray(media))return;
          const loaded=await Promise.all(media.slice(0,6).map(async item=>{
            if(!safe(item.url))return null;
            if(item.type==="video/mp4")return {video:item.url};
            if(!["image/jpeg","image/png","image/webp"].includes(item.type))return null;
            const img=new Image();img.src=item.url;
            try{await img.decode();return img;}catch{return null;}
          }));
          slots[key]=loaded.filter(Boolean);currentSlot=null;
        }));
      }
      function stopVideo(){
        if(video){video.pause();video.removeAttribute("src");video.load();video=null;}
        if(videoTex){videoTex.dispose();videoTex=null;}
        for(const q of w.values()){q.material.map=tex;q.material.needsUpdate=true;}
      }
      function select(key){
        if(currentSlot===key)return;
        stopVideo();currentSlot=key;
        const selected=slots[key]||[];
        if(selected[0]?.video){
          video=document.createElement("video");video.muted=true;video.loop=true;video.playsInline=true;video.preload="auto";video.src=selected[0].video;
          const v=video;
          // Shared decoder: only the board currently visible runs a video.
          videoTex=new qs(video);videoTex.colorSpace=mt;
          for(const q of w.values())if(q.kind===key){q.material.map=videoTex;q.material.needsUpdate=true;}
          video.addEventListener("error",()=>{if(video===v){stopVideo();list=demo;ver=1;}},{once:true});
          video.play().catch(()=>{if(video===v){stopVideo();list=demo;ver=1;}});
        }else{list=selected.length?selected:demo;ver=1;}
        last=-1;
      }
      async function load(){}
      function j() {
        const K = w.get("finish");
        K && (i.remove(K.group), K.material.dispose(), K.group.traverse((q) => {
          q.isSprite && q.material.dispose();
        }), w.delete("finish"));
      }
      o?.(label);
      draw(0);
      return {
        load,configure,
        finish(K) {
          j();
          O("finish", K + 32, 0, 1.48);
          w.get("finish").group.position.addScaledVector(t(K + 32).u, 2.5);
        },
        reset() {
          j();currentSlot=null;stopVideo();
          // Reposition both sponsor boards for the current level's different track geometry.
          for (const q of w.values()){
            const transform=e(q.distance,q.offset,8.1*q.scale*.5+1.6);
            transform.rotateY(q.offset>0?-.22:.22);
            q.group.position.copy(transform.position);q.group.quaternion.copy(transform.quaternion);
            q.group.visible=true;
          }
        },
        update(K, phase) {
          U=phase;
          let key=phase==="complete"&&currentLevel===3?"finish":["training","ready","loading","countdown"].includes(phase)?"start":null;
          for(const q of w.values()){
            if(q.kind==="finish")continue;
            const d=q.distance-K;
            q.group.visible=phase!=="complete"&&d>=-24;
            if(phase==="running"||phase==="paused"){if(d>=-4&&d<=160)key=q.kind;}
            if(phase==="complete")q.group.visible=false;
          }
          if(key){select(key);if(!video)draw(performance.now()/1000);}
          else if(video){stopVideo();currentSlot=null;}
          if(video){if(phase==="paused")video.pause();else if(video.paused)video.play().catch(()=>{});}

        },
        info: () => ({ placements: [...w.keys()], visible: [...w.values()].filter(q=>q.group.visible).map(q=>q.kind), images: list.length, sourceName: label, phase: U })
      };
    }
    const LEVELS={1:Object.freeze({ goal: 10, speed: 29, roadWidth: 23, gateWidth: 7.4, gateHeight: 4.8, spacing: 90, shipHalfWidth: 1.55, maxLateral: 9, lateralSpeed: 7.8, steerTau: 0.105 })};
    LEVELS[2]=Object.freeze({...LEVELS[1],speed:35,gateWidth:6.2});
    LEVELS[3]=Object.freeze({...LEVELS[2]});
    const ice={value:0},clouds={value:0};
    const levelNames={1:"Coordinación",2:"Glaciar",3:"Sobre las nubes"};
    var currentLevel=1,hn=LEVELS[1], dd = [-2.7, 3.4, 0, -5.1, 4.3, -2.5, 5.2, 1, -4.3, 3, -5.2, 0.5, 5, -2];
    function br(i) {
      return { index: i, distance: 65 + i * hn.spacing, offset: dd[i % dd.length], width: hn.gateWidth };
    }
    // Moving gates are driven by travelled distance, so they freeze when play pauses.
    // Both the mesh and the collision use the same function; each gate has a different phase.
    function gateOffset(gate,distance){
      if(currentLevel!==3||gate.index<3)return gate.offset;
      return gate.offset+(gate.index%2?1:-1)*2.8*Math.sin(Math.max(0,gate.distance-distance)*.046+gate.index*1.1);
    }
    function Mc() {
      return { distance: 0, lateral: 0, steer: 0, hit: 0, miss: 0, attempts: 0, index: 0, complete: false };
    }
    function fd(i, e, t) {
      if (i.complete) return [];
      t = Math.max(0, Math.min(t, 0.05));
      let n = i.distance, s = i.lateral;
      i.steer += (Math.max(-1, Math.min(1, e)) - i.steer) * (1 - Math.exp(-t / hn.steerTau)), i.lateral = Math.max(-hn.maxLateral, Math.min(hn.maxLateral, i.lateral + i.steer * hn.lateralSpeed * t)), i.distance += hn.speed * t;
      let r = [];
      for (; i.distance >= br(i.index).distance && !i.complete; ) {
        let a = br(i.index++), o = Math.max(0, Math.min(1, (a.distance - n) / Math.max(1e-4, i.distance - n))), l = s + (i.lateral - s) * o, c = Math.abs(l - gateOffset(a,a.distance)) <= a.width / 2 - hn.shipHalfWidth;
        i.attempts++, c ? i.hit++ : i.miss++, i.complete = i.hit >= hn.goal, r.push({ gate: a, good: c, complete: i.complete });
      }
      return r;
    }
    var He = (i) => document.getElementById(i), { PI: _i, sin: $t, cos: Ir, abs: wM } = Math, Tn = (i = 0, e = 0, t = 0) => new B(i, e, t), CM = No.clamp, Dc = No.lerp, yc = (i, e) => 1 - Math.exp(-i * e), C_ = Array.from({ length: 10 }, () => {
      let i = document.createElement("i");
      return i.className = "bar", He("bars").appendChild(i), i;
    }), qe = Mc(), bt = "ready", Ts = 0, Tc = 0, wr = 0, gi = true, jo = false, Ko = false, Pc = false, Ur = /* @__PURE__ */ new Set();
    function Nc(i) {
      let e = i >>> 0;
      return () => {
        e += 1831565813;
        let t = e;
        return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }
    var Oc = () => {
      He("progress").textContent = String(qe.hit).padStart(2, "0") + " / 10", C_.forEach((i, e) => i.classList.toggle("on", e < qe.hit));
    };
    function Wo(i) {
      He("sponsor-select").disabled = i, He("pause").disabled = !i && bt !== "paused", He("pause").textContent = bt === "paused" ? "Continuar" : "Pausa", He("keys").hidden = !i, He("touch").hidden = !i, He("steermeter").hidden = !i;
    }
    function Hc(i, e, t, n) {
      let s = He("panel");
      s.classList.remove("welcome"), s.innerHTML = "";
      let r = document.createElement("h1");
      r.textContent = i;
      let a = document.createElement("p");
      a.innerHTML = e;
      let o = document.createElement("button");
      o.textContent = t, o.onclick = n, s.append(r, a, o), s.hidden = false;
    }
    var Xt, Cr, Er;
    function Bc() {
      if (gi) try {
        if (!Xt) {
          Xt = new (window.AudioContext || window.webkitAudioContext)(), Cr = Xt.createGain(), Cr.gain.value = 0;
          let i = Xt.createBiquadFilter();
          i.type = "lowpass", i.frequency.value = 145, Er = Xt.createOscillator(), Er.type = "sawtooth", Er.frequency.value = 48, Er.connect(i).connect(Cr).connect(Xt.destination), Er.start();
        }
        Xt.resume().catch(() => {
        });
      } catch {
      }
    }
    function Es(i) {
      Xt && Cr && Cr.gain.setTargetAtTime(i && gi ? 0.022 : 0, Xt.currentTime, 0.18);
    }
    function P_(i, e = false) {
      if (!gi || !Xt || Xt.state !== "running") return;
      let t = Xt.currentTime;
      (e ? [0.22, 0.45] : [i ? 0.2 : 0.29]).forEach((s, r) => {
        let a = Xt.createOscillator(), o = Xt.createGain();
        a.type = i ? "sine" : "triangle", a.frequency.setValueAtTime(i ? e ? 510 + r * 290 : 610 : 205, t + r * 0.12), a.frequency.exponentialRampToValueAtTime(i ? e ? 860 + r * 540 : 1210 : 82, t + r * 0.12 + s * 0.8), o.gain.setValueAtTime(1e-4, t + r * 0.12), o.gain.exponentialRampToValueAtTime(i ? 0.12 : 0.085, t + r * 0.12 + 0.025), o.gain.exponentialRampToValueAtTime(1e-4, t + r * 0.12 + s), a.connect(o).connect(Xt.destination), a.start(t + r * 0.12), a.stop(t + r * 0.12 + s + 0.02);
      });
    }
    var Rt;
    try {
      Rt = new Go({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch (i) {
      throw He("unsupported").classList.add("show"), i;
    }
    Rt.setSize(innerWidth, innerHeight);
    Rt.setPixelRatio(Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight)));
    Rt.outputColorSpace = mt;
    Rt.toneMapping = dr;
    Rt.toneMappingExposure = 1.24;
    He("view").appendChild(Rt.domElement);
    var It = new Ws();
    It.background = new Oe("#566f9d");
    It.fog = new Qs("#626683", 35e-4);
    var yn = new zt(62, innerWidth / innerHeight, 0.1, 1100), U_ = new lr(11653119, 3683916, 2.15);
    It.add(U_);
    var Md = new ps(16761762, 2.3);
    Md.position.set(78, 54, -40);
    It.add(Md);
    var yd = new ps(9552127, 1.45);
    yd.position.set(-65, 40, 70);
    It.add(yd);
    var kc = 0, Td = new ar(), Vc = Td.load(ld, (i) => {
      kc++;
      let e = i.clone();
      e.mapping = Ci, e.needsUpdate = true, It.environment = e, It.environmentIntensity = 0.22;
    });
    Vc.colorSpace = mt;
    Vc.minFilter = gt;
    var Lr = Td.load(cd, () => {
      kc++;
    });
    Lr.colorSpace = mt;
    Lr.wrapS = Lr.wrapT = Ri;
    Lr.anisotropy = Math.min(Rt.capabilities.getMaxAnisotropy(), 4);
    var Gc = new nt(new us(750, 40, 26), new Bt({ side: Ft, depthWrite: false, uniforms: { skyMap: { value: Vc }, ice, clouds }, vertexShader: "varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `uniform sampler2D skyMap;uniform float ice;uniform float clouds;varying vec3 d;void main(){
 vec3 n=normalize(d);float yaw=atan(n.x,-n.z);float pitch=asin(clamp(n.y,-1.,1.));
 vec2 uv=vec2(.54+yaw/3.8, .39+pitch*.57);uv=clamp(uv,vec2(.004),vec2(.996));
 vec3 base=texture2D(skyMap,uv).rgb;float l=dot(base,vec3(.299,.587,.114));vec3 sky=mix(mix(mix(vec3(.95,.52,.30),vec3(.72,.86,.98),ice),vec3(1.05,.68,.50),clouds),mix(mix(vec3(.24,.52,.95),vec3(.19,.50,.93),ice),vec3(.30,.42,.92),clouds),smoothstep(-.01,.11,n.y));sky=mix(sky,mix(mix(vec3(.025,.16,.62),vec3(.008,.085,.42),ice),vec3(.022,.055,.34),clouds),smoothstep(.09,.38,n.y));sky=mix(sky,mix(mix(vec3(.92,.74,.70),vec3(.95,.97,1.02),ice),vec3(1.08,.88,.80),clouds),smoothstep(.1,.55,l)*.65);float sd=distance(n,normalize(vec3(.16,.035,-1.)));sky+=mix(mix(vec3(.8,.42,.16),vec3(.5,.45,.35),ice),vec3(1.1,.66,.25),clouds)*exp(-sd*10.)+vec3(3.,2.4,1.6)*smoothstep(.028,.018,sd);gl_FragColor=vec4(sky,1.);
 #include <colorspace_fragment>
}` }));
    Gc.renderOrder = -100;
    It.add(Gc);
    var Fr = new nt(new Dn(550, 1600), new Bt({ uniforms: { time: { value: 0 } }, vertexShader: "varying vec3 P;void main(){P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}", fragmentShader: "varying vec3 P;uniform float time;void main(){float u=sin(P.x*.68+P.z*.062+time*.65)*.5+.5;float v=sin(P.z*.4+P.x*.19-time*.8)*.5+.5;vec3 col=mix(vec3(.08,.16,.29),vec3(.29,.43,.56),pow(u*v,4.));gl_FragColor=vec4(col,1.); }" }));
    Fr.rotation.x = -_i / 2;
    Fr.position.set(0, -25, -500);
    It.add(Fr);
    function trackX(i){return 24*$t(i/62)+13*$t(i/39);}
    function ei(i) {
      if(currentLevel>=2){
        let e=trackX(i),t=currentLevel===3?15+8*$t(i/72)+3.5*$t(i/43):15+4*$t(i/80)+2*$t(i/47),n=24/62*Ir(i/62)+13/39*Ir(i/39),s=currentLevel===3?8/72*Ir(i/72)+3.5/43*Ir(i/43):4/80*Ir(i/80)+2/47*Ir(i/47),r=Tn(n,s,-1).normalize(),a=Tn(1,0,n).normalize(),o=a.clone().cross(r).normalize(),l=.07*$t(i/62)+.05*$t(i/39);
        return a.applyAxisAngle(r,l),o.applyAxisAngle(r,l),{p:Tn(e,t,-i),f:r,r:a,u:o};
      }
      let e = 28 * $t(i / 105) + 15 * $t(i / 64), t = 15 + 3.2 * $t(i / 95) + 1.7 * $t(i / 56), n = 28 / 105 * Ir(i / 105) + 15 / 64 * Ir(i / 64), s = 3.2 / 95 * Ir(i / 95) + 1.7 / 56 * Ir(i / 56), r = Tn(n, s, -1).normalize(), a = Tn(1, 0, n).normalize(), o = a.clone().cross(r).normalize(), l = 0.045 * $t(i / 58) + 0.032 * $t(i / 115);
      return a.applyAxisAngle(r, l), o.applyAxisAngle(r, l), { p: Tn(e, t, -i), f: r, r: a, u: o };
    }
    function bc(i, e = 0, t = 0) {
      let n = ei(i);
      return n.p.addScaledVector(n.r, e).addScaledVector(n.u, t);
    }
    function Yo(i, e) {
      i.quaternion.setFromRotationMatrix(new je().makeBasis(e.r, e.u, e.f.clone().negate()));
    }
    function bs(i, e = 0, t = 0) {
      let n = new Jt(), s = ei(i);
      return n.position.copy(s.p).addScaledVector(s.r, e).addScaledVector(s.u, t), Yo(n, s), n;
    }
    var Vn = (i, e = {}) => new ds({ color: i, roughness: 0.72, metalness: 0.25, ...e }), Fi = (i, e = {}) => new Ln({ color: i, toneMapped: false, ...e }), L_ = (() => {
      let i = document.createElement("canvas");
      i.width = 512, i.height = 512;
      let e = i.getContext("2d"), t = e.createImageData(i.width, i.height), n = Nc(7423);
      for (let r = 0; r < i.height; r++) for (let a = 0; a < i.width; a++) {
        let o = 4 * (r * i.width + a), l = (n() - 0.5) * 6, c = r % 128 < 2 || r % 128 > 126 ? -12 : 0, h = Math.abs(a / 512 - 0.5) * 10;
        t.data[o] = 51 + l + c - h, t.data[o + 1] = 60 + l + c - h, t.data[o + 2] = 77 + l + c - h, t.data[o + 3] = 255;
      }
      e.putImageData(t, 0, 0), e.strokeStyle = "#8593ab22", e.lineWidth = 1;
      for (let r = 0; r < 512; r += 64) e.beginPath(), e.moveTo(r + 0.5, 0), e.lineTo(r + 0.5, 512), e.stroke();
      let s = new li(i);
      return s.colorSpace = mt, s.wrapT = Ri, s.anisotropy = Math.min(Rt.capabilities.getMaxAnisotropy(), 4), s;
    })(), F_ = Vn(16777215, { map: L_, roughness: 0.66, metalness: 0.27, envMapIntensity: 0.23 }), Ec = Vn(2502980, { roughness: 0.39, metalness: 0.66, side: _t }), pd = Fi(13671167), D_ = Fi(15265279), N_ = Fi(7701672), O_ = new Bt({ transparent: true, depthWrite: false, blending: cn, side: _t, vertexShader: "varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 V;void main(){float a=pow(1.-abs(V.x*2.-1.),3.)*.34;gl_FragColor=vec4(.55,.12,.95,a);}" }), ys = Vn(3421778, { roughness: 0.8, metalness: 0.4 }), Ar = [10400459, 11713480, 9150399, 12761533, 9477054];
    // Optional visual upgrades are loaded while the Screen loading overlay is visible.
    // The original scene and hull remain a safe fallback if an optional asset fails.
    let v13Canyon=false,roadV13=null,rockV13=null,waterRockV13=null,visualsReady=false,shipVariant="original";
    function bdV13(i,rkC,rkN){const m=Vn(i,{flatShading:!0,roughness:.92,metalness:0,vertexColors:!0});
m.onBeforeCompile=t=>{t.uniforms.rkC={value:rkC};t.uniforms.rkN={value:rkN};
t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 rockWorld;").replace("#include <begin_vertex>",`#include <begin_vertex>
vec4 rp=vec4(position,1.);
#ifdef USE_INSTANCING
rp=instanceMatrix*rp;
#endif
rockWorld=(modelMatrix*rp).xyz;`);
t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 rockWorld;uniform sampler2D rkC;uniform sampler2D rkN;`)
.replace("#include <color_fragment>",`#include <color_fragment>
vec3 gn=normalize(cross(dFdx(rockWorld),dFdy(rockWorld)));
vec3 bw=pow(abs(gn),vec3(4.));bw/=max(.001,bw.x+bw.y+bw.z);
vec3 q=rockWorld/13.;
vec3 sc=texture2D(rkC,q.zy).rgb*bw.x+texture2D(rkC,q.xz).rgb*bw.y+texture2D(rkC,q.xy).rgb*bw.z;
vec3 q2=rockWorld/3.4;
vec3 sd=texture2D(rkC,q2.zy).rgb*bw.x+texture2D(rkC,q2.xz).rgb*bw.y+texture2D(rkC,q2.xy).rgb*bw.z;
float lum=dot(sc,vec3(.3,.59,.11));
vec3 stone=mix(sc,lum*vec3(1.9,.92,.52),.6*(1.-smoothstep(.7,.95,gn.y)*.7));
stone*=.55+dot(sd,vec3(.3,.59,.11))*3.6;
stone*=mix(.6,1.,smoothstep(-26.,-3.,rockWorld.y));
diffuseColor.rgb*=stone*3.1;`)
.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
vec3 nx=texture2D(rkN,q.zy).xyz*2.-1.,ny=texture2D(rkN,q.xz).xyz*2.-1.,nz=texture2D(rkN,q.xy).xyz*2.-1.;
nx=vec3(nx.xy*1.5+gn.zy,abs(nx.z)*gn.x);ny=vec3(ny.xy*1.5+gn.xz,abs(ny.z)*gn.y);nz=vec3(nz.xy*1.5+gn.xy,abs(nz.z)*gn.z);
vec3 wn=normalize(nx.zyx*bw.x+ny.xzy*bw.y+nz.xyz*bw.z);
normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)};return m}
    function makeRoadV13(rkC,rkN){
      const material=F_.clone();
      material.onBeforeCompile=t=>{
t.vertexShader=t.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 rw;").replace("#include <begin_vertex>","#include <begin_vertex>\nrw=(modelMatrix*vec4(position,1.)).xyz;");
t.uniforms.rkC={value:rkC};t.uniforms.rkN={value:rkN};
t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 rw;uniform sampler2D rkC;uniform sampler2D rkN;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`)
.replace("#include <map_fragment>",`float lat=(vMapUv.x-.5)*23.;float dist=vMapUv.y*20.;
float brushed=n2(vec2(lat*7.,dist*.06));
float joint=1.-smoothstep(.0,.012,abs(fract(dist/11.)-.5));
float grain=dot(texture2D(rkC,rw.xz/2.3).rgb,vec3(.3,.59,.11));
float patchy=n2(vec2(lat*.22,dist*.035))*.65+n2(vec2(lat*.9,dist*.16))*.35;
float wear=exp(-pow((abs(lat)-1.7)*1.6,2.))+exp(-pow((abs(lat)-5.3)*1.6,2.));
diffuseColor.rgb=vec3(.012,.013,.017)*(.45+grain*6.)*(.6+.8*patchy)*(.9+.2*brushed)*(1.-wear*.28)*(1.-joint*.6);`)
.replace("#include <roughnessmap_fragment>",`float roughnessFactor=clamp(.82-.34*smoothstep(.45,.75,patchy)-wear*.16,.35,.95);`)
.replace("#include <normal_fragment_maps>",`vec2 bn=texture2D(rkN,rw.xz/2.3).xy*2.-1.;
normal=normalize(normal+(viewMatrix*vec4(bn.x,0.,bn.y,0.)).xyz*.4*(1.-smoothstep(25.,90.,length(vViewPosition))));`)
.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float aw=fwidth(lat);
float ln=(1.-smoothstep(.022,.022+aw,abs(abs(lat)-3.6)))+(1.-smoothstep(.018,.018+aw,abs(abs(lat)-7.1)));
totalEmissiveRadiance+=vec3(.012,.04,.26)*ln;
float lane=floor(lat*1.3),sd=fract(dist/17.+h2(vec2(lane,3.)));
float st=step(.9,h2(vec2(lane,9.)))*(1.-smoothstep(.04,.04+aw*2.,abs(fract(lat*1.3)-.5)))*smoothstep(0.,.3,sd)*(1.-smoothstep(.3,.34,sd));
totalEmissiveRadiance+=vec3(.32,.08,.75)*st*.35;`)};
      material.needsUpdate=true;return material;
    }
    function bd(i) {
      const m = Vn(i, { flatShading: true, roughness: 0.9, metalness: 0, vertexColors: true });
      m.onBeforeCompile = (t) => {
        t.uniforms.rockMap = { value: Lr };t.uniforms.ice=ice;
        t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 rockWorld;").replace("#include <begin_vertex>", `#include <begin_vertex>
vec4 rp=vec4(position,1.);
#ifdef USE_INSTANCING
rp=instanceMatrix*rp;
#endif
rockWorld=(modelMatrix*rp).xyz;`);
        t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 rockWorld;uniform sampler2D rockMap;uniform float ice;
vec3 tri(vec3 p,vec3 w,float s){return texture2D(rockMap,p.zy/s).rgb*w.x+texture2D(rockMap,p.xz/s).rgb*w.y+texture2D(rockMap,p.xy/s).rgb*w.z;}
float rh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float rn2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1,0)),f.x),mix(rh(i+vec2(0,1)),rh(i+1.),f.x),f.y);}`).replace("#include <color_fragment>", `#include <color_fragment>
vec3 gn=normalize(cross(dFdx(rockWorld),dFdy(rockWorld)));vec3 w=pow(abs(gn),vec3(5.));w/=max(.001,w.x+w.y+w.z);
vec3 sA=tri(rockWorld,w,17.),sB=texture2D(rockMap,(w.y>.5?rockWorld.xz:vec2(rockWorld.x+rockWorld.z,rockWorld.y))/3.7).rgb;
float la=dot(sA,vec3(.33)),lb=dot(sB,vec3(.33));
float warp=rn2(rockWorld.xz*.07)*3.;
float strata=rn2(vec2(rockWorld.y*.55+warp,1.))*.6+rn2(vec2(rockWorld.y*2.1+warp,7.))*.4;
vec3 stone=mix(mix(vec3(.20,.08,.045),vec3(.045,.07,.12),ice),mix(vec3(.62,.27,.11),vec3(.20,.36,.52),ice),smoothstep(.25,.8,strata));
stone=mix(stone,mix(vec3(.88,.55,.28),vec3(.55,.82,.95),ice),smoothstep(.62,.8,rn2(vec2(rockWorld.y*.9+warp,23.))));
stone*=(.45+la*1.7)*(.55+lb*1.35);
float top=smoothstep(.55,.9,abs(gn.y))*smoothstep(.3,.7,rn2(rockWorld.xz*.45));
float snow=smoothstep(.22,.6,abs(gn.y)+(rn2(rockWorld.xz*.4)-.5)*.5+smoothstep(-6.,22.,rockWorld.y)*.22);
stone=mix(mix(stone,vec3(.07,.15,.06)*(.6+lb*1.6),top*.85),mix(stone,vec3(.80,.86,.95)*(.82+lb*.36),snow),ice);
stone*=mix(.7,1.,smoothstep(-24.,-4.,rockWorld.y));
diffuseColor.rgb*=stone*1.9;`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
float detail=lb*.75+la*.9+rn2(rockWorld.xy*3.+rockWorld.z*2.)*.12;
vec3 dxp=dFdx(-vViewPosition),dyp=dFdy(-vViewPosition);vec3 r1=cross(dyp,normal),r2=cross(normal,dxp);float det=dot(dxp,r1);
normal=normalize(abs(det)*normal-sign(det)*(dFdx(detail)*r1+dFdy(detail)*r2));`);
      };
      return m;
    }
    var H_ = bd(16777215), B_ = bd(10595266), Ed = new Bt({ transparent: true, side: _t, depthWrite: false, uniforms: { time: { value: 0 } }, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: `varying vec2 v;uniform float time;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){float x=v.x,y=v.y;float edge=smoothstep(0.,.10,x)*smoothstep(1.,.90,x);
 float fall=noise(vec2(x*42.,y*3.+time*2.3))*.5+noise(vec2(x*104.,y*12.+time*6.))*.31+noise(vec2(x*13.,y*6.+time*2.8))*.19;
 float strand=pow(clamp(fall,0.,1.),2.);float spray=noise(vec2(x*130.,y*37.+time*12.5));
 vec3 c=mix(vec3(.04,.25,.46),vec3(.68,.94,1.),clamp(strand*1.5+spray*.25,0.,1.));
 float alpha=edge*(.50+.46*fall)*smoothstep(0.,.13,y);
 gl_FragColor=vec4(c,alpha);}` }), Ad = new Fn(1, 1, 1), Rd = new Fn(0.1, 0.025, 2.4), makeRock = (level) => {
      const R = Nc(5815), RINGS = 22, SEG = 30, P = [], T = [], pos = [], col = [];
      const h3 = (x, y, z) => {
        const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
        return s - Math.floor(s);
      };
      const vn2 = (x, y, z) => {
        const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
        let a = x - X, b = y - Y, c = z - Z;
        a = a * a * (3 - 2 * a);
        b = b * b * (3 - 2 * b);
        c = c * c * (3 - 2 * c);
        const L = (p, q, t) => p + (q - p) * t;
        return L(L(L(h3(X, Y, Z), h3(X + 1, Y, Z), a), L(h3(X, Y + 1, Z), h3(X + 1, Y + 1, Z), a), b), L(L(h3(X, Y, Z + 1), h3(X + 1, Y, Z + 1), a), L(h3(X, Y + 1, Z + 1), h3(X + 1, Y + 1, Z + 1), a), b), c);
      };
      const ridge = (x, y, z) => {
        let s = 0, a = 0.55, f = 1;
        for (let o = 0; o < 4; o++) {
          const n = 1 - Math.abs(vn2(x * f, y * f, z * f) * 2 - 1);
          s += n * n * a;
          a *= 0.52;
          f *= 2.13;
        }
        return s;
      };
      for (let c = 0; c < RINGS; c++) {
        const h = c / (RINGS - 1), band = h * 9 + vn2(h * 7, 1, 2) * 1.4, step = Math.floor(band), ledge = h3(step, 3, 9);
        for (let u = 0; u < SEG; u++) {
          const g2 = u * 2 * _i / SEG, x = Ir(g2), z = $t(g2);
          const big = vn2(x * 1.3 + 3, h * 2.2, z * 1.3) - 0.5, cr2 = ridge(x * 2.6 + 7, h * 3.4, z * 2.6), flute = ridge(x * 6.5, h * 0.9, z * 6.5);
          let r = (level===2?1.22-.95*Math.pow(h,1.25):1.04-.1*h) + big * 0.42 + (cr2 - 0.45) * 0.26 + (flute - 0.45) * 0.34 + (ledge - 0.5) * 0.11;
          if (c === RINGS - 1) r *= 0.86;
          P.push([r * x, h - 0.5 + (c === RINGS - 1 ? (vn2(x * 3, 5, z * 3) - 0.5) * 0.09 : 0), r * z]);
          const v = 0.62 + ledge * 0.48 + (cr2 - 0.45) * 0.35 + (R() - 0.5) * 0.07, warm = (h3(step, 8, 1) - 0.5) * 0.1;
          T.push([v * (1 + warm), v, v * (1 - warm)]);
        }
      }
      const tri = (a, b, c) => {
        for (const k of [a, b, c]) {
          pos.push(...P[k]);
          col.push(...T[k]);
        }
      };
      for (let c = 0; c < RINGS - 1; c++) for (let u = 0; u < SEG; u++) {
        const a = c * SEG + u, b = c * SEG + (u + 1) % SEG, d = (c + 1) * SEG + u, e = (c + 1) * SEG + (u + 1) % SEG;
        tri(a, d, b);
        tri(b, d, e);
      }
      for (let u = 1; u < SEG - 1; u++) {
        const t = (RINGS - 1) * SEG;
        tri(t, t + u + 1, t + u);
        tri(0, u, u + 1);
      }
      const g = new Lt();
      g.setAttribute("position", new Ke(pos, 3));
      g.setAttribute("color", new Ke(col, 3));
      g.computeVertexNormals();
      g.computeBoundingSphere();
      return g;
    }, Uc=makeRock(1), Id = new Dn(1, 1, 1, 1), wd = new ir(1, 32), k_ = new Fn(1, 1, 1), Or = (() => {
      let i = document.createElement("canvas");
      i.width = i.height = 128;
      let e = i.getContext("2d"), t = e.createRadialGradient(64, 64, 1, 64, 64, 62);
      return t.addColorStop(0, "rgba(255,255,255,1)"), t.addColorStop(0.25, "rgba(255,255,255,.42)"), t.addColorStop(1, "rgba(255,255,255,0)"), e.fillStyle = t, e.fillRect(0, 0, 128, 128), new li(i);
    })(), V_ = new Un({ map: Or, color: 6479871, transparent: true, opacity: 0.45, depthWrite: false, blending: cn });
    function dt(i, e, t, n, s = 0, r = 0, a = 0) {
      let o = new nt(Ad, n);
      return o.scale.set(i, e, t), o.position.set(s, r, a), o;
    }
    function Rr(i, e, t, n, s, r) {
      let a = [], o = [], l = [], c = [], h = Math.ceil((e - i) / 3);
      for (let u = 0; u <= h; u++) {
        let g = Dc(i, e, u / h), _ = ei(g);
        for (let M of [t, n]) {
          let m = _.p.clone().addScaledVector(_.r, M).addScaledVector(_.u, s);
          a.push(m.x, m.y, m.z), o.push(_.u.x, _.u.y, _.u.z), l.push(M === t ? 0 : 1, g / 20);
        }
        if (u < h) {
          let M = u * 2;
          c.push(M, M + 1, M + 2, M + 1, M + 3, M + 2);
        }
      }
      let f = new Lt();
      return f.setAttribute("position", new Ke(a, 3)), f.setAttribute("normal", new Ke(o, 3)), f.setAttribute("uv", new Ke(l, 2)), f.setIndex(c), f.computeBoundingSphere(), new nt(f, r);
    }
    function md(i, e, t, n, s, r) {
      let a = [], o = [], l = [], c = Math.ceil((e - i) / 3);
      for (let f = 0; f <= c; f++) {
        let u = Dc(i, e, f / c), g = ei(u);
        for (let _ of [n, s]) {
          let M = g.p.clone().addScaledVector(g.r, t).addScaledVector(g.u, _);
          a.push(M.x, M.y, M.z), o.push(_ === n ? 0 : 1, u / 20);
        }
        if (f < c) {
          let _ = f * 2;
          l.push(_, _ + 2, _ + 1, _ + 1, _ + 2, _ + 3);
        }
      }
      let h = new Lt();
      return h.setAttribute("position", new Ke(a, 3)), h.setAttribute("uv", new Ke(o, 2)), h.setIndex(l), h.computeVertexNormals(), new nt(h, r);
    }
    var concreteTex = (() => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 256;
      const g = c.getContext("2d"), R = Nc(77);
      g.fillStyle = "#8b8690";
      g.fillRect(0, 0, 256, 256);
      for (let k = 0; k < 5200; k++) {
        const v = 95 + R() * 90 | 0;
        g.fillStyle = "rgba(" + v + "," + v + "," + (v + 6) + ",.35)";
        g.fillRect(R() * 256, R() * 256, 1 + R() * 3, 1 + R() * 3);
      }
      for (let k = 0; k < 40; k++) {
        g.fillStyle = "rgba(30,22,30," + (0.05 + R() * 0.12) + ")";
        g.fillRect(R() * 256, 0, 1 + R() * 7, 90 + R() * 160);
      }
      g.fillStyle = "#2b2833";
      g.fillRect(0, 0, 256, 5);
      g.fillStyle = "#c9c4cc";
      g.fillRect(0, 5, 256, 2);
      const t = new li(c);
      t.colorSpace = mt;
      t.wrapS = t.wrapT = Ri;
      t.anisotropy = 4;
      return t;
    })();
    var wallMat = Vn(16777215, { map: concreteTex, roughness: 0.78, metalness: 0.08, side: _t }), steelMat = Vn(10134456, { roughness: 0.32, metalness: 0.85 });
    var aoMat = new Bt({ transparent: true, depthWrite: false, side: _t, vertexShader: "varying vec2 V;void main(){V=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 V;void main(){gl_FragColor=vec4(0.,0.,0.,pow(V.x,2.)*.72);}" });
    var postGeo = new Fn(0.14, 0.62, 0.14);
    function sweep(a, b, prof, sgn, mat, step) {
      const n = Math.ceil((b - a) / (step || 3)), P = [], UV = [], I = [];
      const F = [];
      for (let k = 0; k <= n; k++) F.push(ei(Dc(a, b, k / n)));
      let len = 0;
      for (let j = 0; j < prof.length - 1; j++) {
        const base = P.length / 3, l = Math.hypot(prof[j + 1][0] - prof[j][0], prof[j + 1][1] - prof[j][1]);
        for (let k = 0; k <= n; k++) {
          const f = F[k], d = Dc(a, b, k / n);
          for (let q = 0; q < 2; q++) {
            const [o, h] = prof[j + q];
            P.push(f.p.x + f.r.x * o * sgn + f.u.x * h, f.p.y + f.r.y * o * sgn + f.u.y * h, f.p.z + f.r.z * o * sgn + f.u.z * h);
            UV.push((len + q * l) / 3, d / 6);
          }
        }
        for (let k = 0; k < n; k++) {
          const m = base + k * 2;
          I.push(m, m + 1, m + 2, m + 1, m + 3, m + 2);
        }
        len += l;
      }
      const g = new Lt();
      g.setAttribute("position", new Ke(P, 3));
      g.setAttribute("uv", new Ke(UV, 2));
      g.setIndex(I);
      g.computeVertexNormals();
      g.computeBoundingSphere();
      return new nt(g, mat);
    }
    var darkMat = Vn(5591918, { roughness: 0.55, metalness: 0.45, side: _t }), dashMat = Fi(14268671), dashGeo = new Fn(0.08, 0.13, 1.7), lineW = Fi(15920383), lineP = Fi(10106367);
    function barriers(n, a, b, s) {
      for (const d of [-1, 1]) {
        n.add(sweep(a, b, [[s - 0.72, 0], [s - 0.48, 0.26], [s - 0.26, 0.8], [s - 0.1, 0.92], [s + 0.36, 0.92], [s + 0.46, 0.1], [s + 0.46, -1.25], [s + 0.12, -1.8], [s - 2.4, -2]], d, darkMat));
        n.add(sweep(a, b, [[s - 0.95, 0.045], [s - 0.78, 0.045]], d, lineW));
        n.add(sweep(a, b, [[s - 0.515, 0.27], [s - 0.45, 0.42]], d, lineP));
        n.add(sweep(a, b, [[s - 0.09, 0.935], [s + 0.05, 0.935]], d, lineP));
        const dash = new cs(dashGeo, dashMat, Math.ceil((b - a) / 9)), o = new Ut();
        let k = 0;
        for (let z = Math.ceil(a / 9) * 9; z < b && k < dash.count; z += 9) {
          const f = ei(z);
          o.position.copy(f.p).addScaledVector(f.r, d * (s - 0.34)).addScaledVector(f.u, 0.66);
          Yo(o, f);
          o.updateMatrix();
          dash.setMatrixAt(k++, o.matrix);
        }
        dash.count = k;
        dash.computeBoundingSphere();
        n.add(dash);
      }
      n.add(sweep(a, b, [[-(s - 2.4), -2], [s - 2.4, -2]], 1, darkMat, 6));
    }
    var towerMat = Vn(9078440, { roughness: 0.42, metalness: 0.55, flatShading: true, side: _t }), panelMat = Fi(11095551), panelHot = Fi(14857215), pierMat = Vn(4013404, { roughness: 0.7, metalness: 0.3, flatShading: true, side: _t });
    function prism(p, bw, bd2, tw, td2, h, lean, mat) {
      const v = [[-bw, 0, bd2], [bw, 0, bd2], [bw, 0, -bd2], [-bw, 0, -bd2], [lean - tw, h, td2], [lean + tw, h, td2], [lean + tw, h, -td2], [lean - tw, h, -td2]];
      return Zo(v, [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7], [4, 5, 6, 7]], mat, p);
    }
    function strip(p, bw, bd2, tw, td2, h, lean, mat, a, b, w) {
      const at = (t, q) => [lean * t + q * (bw + (tw - bw) * t), h * t, bd2 + (td2 - bd2) * t + 0.06];
      return Zo([at(a, -w), at(a, w), at(b, w), at(b, -w)], [[0, 1, 2, 3]], mat, p);
    }
    function tower(n, dist, side, scale) {
      const t = bs(dist, side * (17 + 4 * scale), -24), k = scale;
      for (const [x, h, lean, bw] of [[-3.6, 44, 3.2, 2.7], [4.2, 56, 7.5, 3.1]]) {
        const g = new Jt();
        g.position.x = side * x * k;
        g.scale.set(side * k, k, k);
        prism(g, bw, 3, bw * 0.28, 0.7, h, lean, towerMat);
        strip(g, bw, 3, bw * 0.28, 0.7, h, lean, panelMat, 0.45, 0.97, 0.62);
        strip(g, bw, 3.04, bw * 0.28, 0.74, h, lean, panelHot, 0.5, 0.92, 0.16);
        t.add(g);
      }
      prism(t, 8, 4, 6, 3, 9, 0, towerMat);
      n.add(t);
    }
    function pier(n, dist) {
      const v = bs(dist, 0, -2);
      const g = new Jt();
      g.position.y = -44;
      prism(g, 3.4, 2.2, 1.7, 1.4, 36, 0, pierMat);
      v.add(g);
      const c = new Jt();
      c.position.y = -8;
      prism(c, 1.7, 1.4, 10.5, 1.6, 8, 0, pierMat);
      v.add(c);
      for (const x of [-1, 1]) {
        const l = new Jn(new Un({ map: Or, color: 9071615, transparent: true, opacity: 0.5, depthWrite: false, blending: cn }));
        l.position.set(x * 2.4, -20, 2);
        l.scale.set(0.8, 14, 1);
        v.add(l);
      }
      n.add(v);
    }
    var mistMat = new Un({ map: Or, color: 7314392, transparent: true, opacity: 0.22, depthWrite: false });
    var archCache = /* @__PURE__ */ new Map();
    function miter(path, w, d, z) {
      const P = [], N = path.length, ring = path.map((p, i) => {
        const nrm = (a, b2) => {
          const x = b2[0] - a[0], y = b2[1] - a[1], l = Math.hypot(x, y);
          return [-y / l, x / l];
        };
        const n1 = i > 0 ? nrm(path[i - 1], p) : nrm(p, path[i + 1]), n2 = i < N - 1 ? nrm(p, path[i + 1]) : n1, k = 1 + n1[0] * n2[0] + n1[1] * n2[1], mx = (n1[0] + n2[0]) / k * w / 2, my = (n1[1] + n2[1]) / k * w / 2, b = Math.min(w, d) * 0.18, bx = mx * (1 - 2 * b / w), by = my * (1 - 2 * b / w);
        return [[p[0] + bx, p[1] + by, z + d / 2], [p[0] + mx, p[1] + my, z + d / 2 - b], [p[0] + mx, p[1] + my, z - d / 2 + b], [p[0] + bx, p[1] + by, z - d / 2], [p[0] - bx, p[1] - by, z - d / 2], [p[0] - mx, p[1] - my, z - d / 2 + b], [p[0] - mx, p[1] - my, z + d / 2 - b], [p[0] - bx, p[1] - by, z + d / 2]];
      });
      const q = (a, b, c, e) => P.push(...a, ...b, ...c, ...a, ...c, ...e);
      for (let i = 0; i < N - 1; i++) for (let j = 0; j < 8; j++) q(ring[i][j], ring[i + 1][j], ring[i + 1][(j + 1) % 8], ring[i][(j + 1) % 8]);
      for (const r of [ring[0], ring[N - 1]]) for (let j = 1; j < 7; j++) P.push(...r[0], ...r[j], ...r[j + 1]);
      const g = new Lt();
      g.setAttribute("position", new Ke(P, 3));
      g.computeVertexNormals();
      g.computeBoundingSphere();
      return g;
    }
    function archGeo(path, w, d, z) {
      const key = JSON.stringify([path, w, d, z]);
      let g = archCache.get(key);
      g || archCache.set(key, g = miter(path, w, d, z));
      return g;
    }
    var puffTex=(()=>{const c=document.createElement("canvas");c.width=256;c.height=128;const g=c.getContext("2d"),R=Nc(31);
for(let k=0;k<46;k++){const x=40+R()*176,y=52+R()*36-(1-Math.abs(x-128)/90)*16,r=14+R()*26,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,"rgba(255,255,255,.55)");q.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
const t=new li(c);t.colorSpace=mt;return t})();
var puffMats=[0xffffff,0xffe1cc,0xe4dcff].map(c=>new Un({map:puffTex,color:c,transparent:!0,opacity:.85,depthWrite:!1}));
var isleGeo=[new hs(1,1,1,10),new hs(1,.08,1,9),new hs(.55,.85,1,8),new ir(1,10)],ivory=Vn(0xf3ece4,{roughness:.45,metalness:.25,flatShading:!0}),gold=Vn(0xe0a93c,{roughness:.28,metalness:.85}),under=Vn(0x8d7f9e,{roughness:.8,metalness:.1,flatShading:!0}),windowMat=Fi(0xffd37a);
function skyCity(n,e,t,chunk){const R=Nc(9100+chunk*71),add=(g,m,p,sx,sy,sz,x,y,z)=>{const q=new nt(g,m);q.scale.set(sx,sy,sz);q.position.set(x,y,z);p.add(q);return q};
for(let k=0;k<4;k++){const side=k%2?1:-1,d=e+20+k*46+R()*20,lat=side*(k<2?44+R()*14:74+R()*40),y=-16+R()*18,size=(k<2?8:13)+R()*5,v=bs(d,lat,y);
if(Math.abs(v.position.x-trackX(-v.position.z))<size+18)continue;
add(isleGeo[0],ivory,v,size,1.4,size,0,0,0);add(isleGeo[0],gold,v,size*1.03,.35,size*1.03,0,.8,0);add(isleGeo[1],under,v,size*.95,size*1.4,size*.95,0,-.7-size*.7,0);
for(let j=0;j<3;j++){const a=j*2.2+R(),r=j?size*.55:0,h=(j?7:15)+R()*12,w=(j?1.5:2.6)+R(),x=Ir(a)*r,z=$t(a)*r;
add(isleGeo[2],ivory,v,w,h,w,x,h/2+.7,z);add(isleGeo[0],gold,v,w*.66,.5,w*.66,x,h+.9,z);add(isleGeo[1],gold,v,w*.3,-h*.28,w*.3,x,h+1+h*.14,z);add(isleGeo[0],windowMat,v,w*.74,.28,w*.74,x,h*.62,z)}
n.add(v)}
for(let k=0;k<9;k++){const side=R()<.5?-1:1,s=new Jn(puffMats[k%3]),f=bc(e+R()*190,side*(34+R()*80),-26+R()*14);if(Math.abs(f.x-trackX(-f.z))<30)continue;s.position.copy(f);const w=28+R()*40;s.scale.set(w,w*.42,1);n.add(s)}}

    var kn = new Ut(), gd = new Oe(), Dr = /* @__PURE__ */ new Map(), Nr = 190;
    function G_(i) {
      let e = i * Nr, t = e + Nr, n = new Jt(), s = hn.roadWidth / 2;
      n.add(Rr(e,t,-s,s,0,currentLevel===1&&v13Canyon?roadV13:F_));
      barriers(n, e, t, s);
      let r = [];
      for (let d = Math.ceil(e / 9) * 9; d < t; d += 9) for (let v of [-4, 4]) r.push([d, v]);
      let a = new cs(Rd, N_, r.length);
      r.forEach(([d, v], U) => {
        let R = ei(d);
        kn.position.copy(R.p).addScaledVector(R.r, v).addScaledVector(R.u, 0.023), Yo(kn, R), kn.scale.set(1, 1, 1), kn.updateMatrix(), a.setMatrixAt(U, kn.matrix);
      }), a.computeBoundingSphere();
      if(currentLevel===3){
        skyCity(n,e,t,i);
        const f=i%2===0?-1:1;tower(n,e+(i?70:62),f,i%3===0?1.15:.8);
        for(let d=Math.ceil(e/34)*34;d<t;d+=34)pier(n,d);
        It.add(n);Dr.set(i,n);return;
      }
      let o = Nc(4112 + i * 137), l = [];
      for (let d = e + 9; d < t + 4; d += 29) for (let v of [-1, 1]) {
        let U = v * (42 + o() * 24), R = 36 + o() * 24;
        l.push({ p: bc(d, U, -37 + R * 0.16), sz: [13 + o() * 12, R, 15 + o() * 10], c: Ar[o() * Ar.length | 0], r: o() * _i });
        let F = 56 + o() * 38;
        l.push({ p: bc(d + 7, v * (84 + o() * 31), -46 + F * 0.23), sz: [22 + o() * 15, F, 20 + o() * 21], c: Ar[o() * Ar.length | 0], r: o() * _i }), o() > 0.43 && l.push({ p: bc(d + 4, v * (27 + o() * 4), -22), sz: [5 + o() * 5, 18 + o() * 8, 8 + o() * 7], c: Ar[1], r: o() * _i });
      }
      if(currentLevel===2)l=l.filter(q=>{const R2=Math.max(q.sz[0],q.sz[2])*1.25+15;for(let k=-R2;k<=R2;k+=6){const dz=-q.p.z+k,dx=q.p.x-trackX(dz);if(Math.hypot(dx,k)<R2)return false}return true});
      let c = new cs(Uc,currentLevel===1&&v13Canyon?rockV13:H_,l.length);
      l.forEach((d, v) => {
        kn.position.copy(d.p), kn.rotation.set((o() - 0.5) * 0.14, d.r, (o() - 0.5) * 0.17), kn.scale.set(...d.sz), kn.updateMatrix(), c.setMatrixAt(v, kn.matrix), gd.set(d.c), c.setColorAt(v, gd);
      }), c.computeBoundingSphere(), n.add(c);
      let f = i % 2 === 0 ? -1 : 1;
      tower(n, e + (i ? 70 : 62), f, i % 3 === 0 ? 1.15 : 0.8);
      for (let d = Math.ceil(e / 34) * 34; d < t; d += 34) pier(n, d);
      let m = i % 2 === 0 ? 1 : -1, p = e + 48, b = currentLevel===2?bs(p,m*46,3):bs(p,m*33,7);
      b.rotateY(-m * 0.8);
      let w = new nt(Uc,currentLevel===1&&v13Canyon?waterRockV13:B_);
      if(currentLevel===2){w.scale.set(17,40,11);w.position.set(0,-4,-7);}else{w.scale.set(10.8,36,8);w.position.set(0,-4,-3.8);}b.add(w);
      let E = new nt(Id, Ed);
      E.scale.set(7.5, 35, 1), E.position.set(0, -3.7, 5.8), b.add(E);
      let A = dt(9, 0.85, 4.8, ys, 0, 13.3, 2.8);
      b.add(A);
      let y = new Jn(V_);
      y.position.set(0, -23, 6.5), y.scale.set(22, 10, 1), b.add(y);
      for (let q = 0; q < 5; q++) {
        const M2 = new Jn(mistMat);
        M2.position.set((q - 2) * 13, -20 - q % 2 * 3, 4 + q);
        M2.scale.set(30, 11, 1);
        b.add(M2);
      }
      n.add(b), It.add(n), Dr.set(i, n);
    }
    function z_(i) {
      let e = Dr.get(i);
      e && (e.traverse((t) => {
        t.isInstancedMesh && t.dispose(), t.isMesh && !t.isInstancedMesh && ![Ad, Rd, Uc, Id, wd, k_,dashGeo,...isleGeo].includes(t.geometry) && t.geometry.dispose();
      }), It.remove(e), Dr.delete(i));
    }
    function zc(i) {
      let e = Math.floor(i / Nr);
      for (let t = e - 1; t <= e + 3; t++) Dr.has(t) || G_(t);
      for (let t of Dr.keys()) (t < e - 1 || t > e + 3) && z_(t);
    }
    zc(0);
    var Cd = Vn(11713996, { metalness: 0.76, roughness: 0.24, envMapIntensity: 1.12, side: _t }), Lc = Vn(2701133, { metalness: 0.58, roughness: 0.35, side: _t }), Xc = Vn(1516606, { metalness: 0.66, roughness: 0.31, side: _t }), Pd = new sr({ color: 1714502, metalness: 0.65, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.3, side: _t }), Fc = Fi(15048959), X_ = Fi(12158719), At = new Jt();
    It.add(At);
    function Zo(i, e, t, n) {
      let s = [];
      for (let o of e) for (let l = 1; l < o.length - 1; l++) for (let c of [o[0], o[l], o[l + 1]]) s.push(...i[c]);
      let r = new Lt();
      r.setAttribute("position", new Ke(s, 3)), r.computeVertexNormals();
      let a = new nt(r, t);
      return n.add(a), a;
    }
    Zo([[0, 0.15, -2.2], [-0.65, 0.24, -0.88], [-0.72, 0.27, 0.76], [-0.4, 0.18, 1.42], [0.4, 0.18, 1.42], [0.72, 0.27, 0.76], [0.65, 0.24, -0.88], [0, 0.68, -0.48], [0, 0.5, 0.85], [0, -0.18, 0.85], [0, -0.12, -1.28]], [[0, 1, 7], [0, 7, 6], [7, 1, 2, 8], [7, 8, 5, 6], [2, 3, 8], [8, 3, 4], [8, 4, 5], [1, 0, 10, 9, 2], [6, 5, 9, 10, 0], [2, 9, 3], [3, 9, 4], [4, 9, 5]], Cd, At);
    for (let i of [-1, 1]) {
      let e = [[-0.45, 0.13, -0.95], [-1.65, -0.03, 0.67], [-1.76, -0.06, 1.2], [-0.95, 0.08, 0.81], [-0.54, 0.39, 0.5], [-0.48, -0.19, 0.67], [-1.12, -0.15, 0.89]].map(([s, r, a]) => [-i * s, r, a]);
      Zo(e, [[0, 1, 4], [1, 2, 3, 4], [4, 3, 0], [0, 5, 6, 1], [1, 6, 2], [2, 6, 5, 3], [3, 5, 0]], Cd, At), Zo([[-i * 0.67, 0.15, -0.45], [-i * 1.58, 0.01, 0.72], [-i * 1.24, 0.11, 0.65], [-i * 0.64, 0.37, 0.21]], [[0, 1, 2, 3]], Lc, At);
      let t = dt(0.065, 0.053, 0.76, X_, i * 1.25, 0.077, 0.65);
      t.rotation.y = i * 0.63, At.add(t);
      let n = dt(0.3, 0.16, 0.44, Xc, i * 0.57, 0.02, 1.12);
      At.add(n);
    }
    Zo([[0, 0.64, -0.91], [-0.32, 0.5, -0.36], [-0.3, 0.49, 0.45], [0, 0.47, 0.71], [0.3, 0.49, 0.45], [0.32, 0.5, -0.36], [0, 0.83, -0.14], [0, 0.76, 0.39]], [[0, 1, 6], [0, 6, 5], [1, 2, 7, 6], [5, 6, 7, 4], [2, 3, 7], [3, 4, 7]], Pd, At);
    var $c = new nt(new us(1, 24, 14), Pd);
    $c.scale.set(0.31, 0.16, 0.72);
    $c.position.set(0, 0.57, -0.17);
    At.add($c);
    for (let i of [-1, 1]) {
      let e = dt(0.3, 0.24, 0.95, Xc, i * 0.62, 0.01, 0.7);
      e.rotation.y = i * 0.08, At.add(e), At.add(dt(0.18, 0.11, 0.08, Fc, i * 0.62, 0.02, 1.19));
      for (let s = 0; s < 4; s++) At.add(dt(0.26, 0.031, 0.038, Lc, i * (0.68 + s * 0.15), 0.145 - s * 0.022, 0.52 + s * 0.095));
      let t = dt(0.031, 0.035, 1.12, Lc, i * 0.74, 0.172, 0.18);
      t.rotation.y = i * 0.5, At.add(t);
      let n = dt(0.05, 0.06, 0.36, Fc, i * 1.57, 0.015, 1.08);
      n.rotation.y = i * 0.38, At.add(n);
    }
    At.add(dt(0.57, 0.32, 0.46, Xc, 0, 0.03, 1.31), dt(0.41, 0.18, 0.08, Fc, 0, 0.03, 1.57));
    const originalHull=[...At.children];
    var As = new Jt(), Qc = new nt(new hs(0.27, 0.045, 4, 12, 1, true), new Bt({ transparent: true, depthWrite: false, blending: cn, side: _t, vertexShader: "varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}", fragmentShader: "varying vec2 v;void main(){float a=pow(v.y,2.4)*.58;gl_FragColor=vec4(.61,.25,1.,a);}" }));
    Qc.rotation.x = -_i / 2;
    Qc.position.set(0, 0, 2);
    As.add(Qc);
    var Wc = new nt(new hs(0.14, 0.015, 1.5, 8, 1, true), new Ln({ color: 16764159, transparent: true, opacity: 0.7, depthWrite: false, blending: cn, side: _t }));
    Wc.rotation.x = -_i / 2;
    Wc.position.z = 0.75;
    As.add(Wc);
    var Yc = new Jn(new Un({ map: Or, color: 13333503, transparent: true, opacity: 0.8, depthWrite: false, blending: cn }));
    Yc.scale.set(1.7, 1.35, 1);
    As.add(Yc);
    As.position.set(0, 0.03, 1.57);
    At.add(As);
    var Pr = new nt(wd, new Ln({ map: Or, color: 264217, transparent: true, opacity: 0.61, depthWrite: false, side: _t }));
    Pr.scale.set(2.1, 3.1, 1);
    It.add(Pr);
    var $_ = Vn(2504011, { metalness: 0.6, roughness: 0.39 }), xi = /* @__PURE__ */ new Map(), _d = 6356944, xd = 16728160;
    function Sd(i, e, t, n, s) {
      let r = Tn(...e).sub(Tn(...i)), a = dt(t, r.length(), n, s);
      return a.position.copy(Tn(...i).addScaledVector(r, 0.5)), a.quaternion.setFromUnitVectors(Tn(0, 1, 0), r.normalize()), a;
    }
    function Q_(i) {
      let e = bs(i.distance, i.offset, 0.02), t = i.width, n = t / 2 + 0.42, s = hn.gateHeight * 0.7, r = Fi(_d), a = Vn(1525311, { metalness: 0.4, roughness: 0.43, emissive: 1196856, emissiveIntensity: 0.5 }), o = [], l = [[-n, 0.2, 0], [-n, s - 0.8, 0], [-n + 0.85, s, 0], [n - 0.85, s, 0], [n, s - 0.8, 0], [n, 0.2, 0]];
      e.add(new nt(archGeo(l, 0.82, 0.62, 0), $_), new nt(archGeo(l, 0.56, 0.1, 0.33), r), new nt(archGeo(l, 0.05, 0.04, 0.4), $_));
      e.add(dt(1.15, 0.8, 1.15, $_, -n, 0.4, 0), dt(1.15, 0.8, 1.15, $_, n, 0.4, 0), dt(0.7, 0.1, 1.2, a, -n, 0.82, 0), dt(0.7, 0.1, 1.2, a, n, 0.82, 0));
      let c = dt(t, 0.025, 0.13, r, 0, 0.015, 0.28);
      e.add(c);
      let h = new Un({ map: Or, color: _d, opacity: 0.42, transparent: true, depthWrite: false, blending: cn });
      for (let M of [-n, n]) {
        let m = new Jn(h);
        m.position.set(M, s - 0.6, 0.48), m.scale.set(2.9, 2.9, 1), e.add(m);
      }
      let f = bs(i.distance - 3, i.offset, 0.045), u = new Jt(), g = dt(0.14, 0.055, 1.6, r, -0.44, 0, 0);
      g.rotation.y = -0.58;
      let _ = dt(0.14, 0.055, 1.6, r, 0.44, 0, 0);
      _.rotation.y = 0.58, u.add(g, _), f.add(u), It.add(e, f), xi.set(i.index, { group: e, pre: f, glow: r, gmat: h, shellMat: a, resolved: false });
    }
    function Zc(i) {
      let e = xi.get(i);
      e && (It.remove(e.group, e.pre), e.glow.dispose(), e.gmat.dispose(), e.shellMat.dispose(), xi.delete(i));
    }
    function positionMovingGates(){
      if(currentLevel!==3)return;
      for(const [i,g] of xi){
        if(g.resolved)continue;
        const gate=br(i),off=gateOffset(gate,qe.distance);
        for(const [obj,d,up] of [[g.group,gate.distance,.02],[g.pre,gate.distance-3,.045]]){
          const f=ei(d);obj.position.copy(f.p).addScaledVector(f.r,off).addScaledVector(f.u,up);
        }
        if(qe.hit>=8){g.glow.color.set(16761370);g.gmat.color.set(16761370);}
      }
    }
    function Jc() {
      for (let i = Math.max(0, qe.index - 1); i < qe.index + 6; i++) xi.has(i) || Q_(br(i));
      for (let [i] of xi) (br(i).distance < qe.distance - 38 || i > qe.index + 6) && Zc(i);
    }
    Jc();
    var Rs = ud({ scene: It, groupAt: bs, frame: ei, box: dt, mat: Vn, flat: Fi, glowTex: Or, onStatus: (i) => {
      He("sponsor-status").textContent = i;
    } });
    He("sponsor-select").onclick = () => He("sponsor-file").click();
    He("sponsor-file").onchange = (i) => {
      i.target.files.length && Rs.load([...i.target.files]), i.target.value = "";
    };
    var Ac = Tn(), Rc = Tn(), cameraLateral=0, aimLateral=0;
    function Ud(i, e) {
      let t = ei(qe.distance), n = qe.lateral;
      At.position.copy(t.p).addScaledVector(t.r, n).addScaledVector(t.u, 0.62 + $t(e * 3.4) * 0.045), Yo(At, t), At.rotateZ(-qe.steer * 0.22), Pr.position.copy(t.p).addScaledVector(t.r, n).addScaledVector(t.u, 0.018), Yo(Pr, t), Pr.rotateX(-_i / 2), As.scale.set(1, 1, Dc(0.72, 1.12, bt === "running" ? 1 : 0) + 0.08 * $t(e * 22)), Yc.material.opacity = 0.72 + $t(e * 32) * 0.12;
      // Use the previous cruise framing at every speed/phase. Smoothing world-space
      // positions made the ship recede abruptly when the countdown ended.
      // Along-track offsets stay constant; only lateral steering and roll are damped.
      let s = ei(qe.distance - (7.6 + hn.speed / 7.2)), r = ei(qe.distance + (25 - hn.speed / 6.3));
      if(Pc){
        cameraLateral=Dc(cameraLateral,n*0.32,yc(7.2,i));
        aimLateral=Dc(aimLateral,n*0.1,yc(6.3,i));
        yn.up.lerp(t.u,yc(3,i));
      }else{cameraLateral=n*0.32;aimLateral=n*0.1;yn.up.copy(t.u);Pc=true;}
      Ac.copy(s.p).addScaledVector(s.r,cameraLateral).addScaledVector(s.u,4.75);
      Rc.copy(r.p).addScaledVector(r.r,aimLateral).addScaledVector(r.u,1.75);
      yn.position.copy(Ac);yn.lookAt(Rc);Gc.position.copy(yn.position);
      let a = innerWidth / innerHeight < 0.85 ? 78 : 62;
      yn.fov !== a && (yn.fov = a, yn.updateProjectionMatrix()), Ed.uniforms.time.value = e, Fr.position.z = -qe.distance - 250, Fr.material.uniforms.time.value = e;
    }
    function W_(i, e) {
      let t = xi.get(i.gate.index);
      if(t&&currentLevel===3){
        const off=gateOffset(i.gate,i.gate.distance);
        for(const [obj,d,up] of [[t.group,i.gate.distance,.02],[t.pre,i.gate.distance-3,.045]]){
          const f=ei(d);obj.position.copy(f.p).addScaledVector(f.r,off).addScaledVector(f.u,up);
        }
      }
      if (t && (t.glow.color.set(i.good ? 12976044 : xd), t.gmat.color.set(i.good ? 12976044 : xd), t.resolved = true), He("message").className = (i.good ? "good" : "bad") + " show", He("message").textContent = i.good ? "\xA1ACIERTO!" : "ARCO PERDIDO", He("flash").className = (i.good ? "" : "bad ") + "on", wr = e, P_(i.good, i.complete), Oc(), i.complete) {
        if(currentLevel===3)Rs.finish(qe.distance);
        for (let n of [...xi.keys()]) Zc(n);
        bt = "complete", Ts = 0, Es(false), Wo(false), He("message").className = "", He("flash").className = "", Y_();
      }
    }
    function Y_() {
      document.body.classList.add("mission-complete");
      let i = He("confetti");
      i.innerHTML = "";
      for (let e = 0; e < 52; e++) {
        let t = document.createElement("span");
        t.style.left = e * 67 % 101 + "%", t.style.background = e % 3 === 0 ? "#b20de9" : e % 3 === 1 ? "#62ffd0" : "#f2f3ff", t.style.animationDelay = e % 13 * 0.035 + "s", i.appendChild(t);
      }
      freezeRaceClock();
      if(currentLevel===3){
        Hc("Lo lograron en", '<strong id="finish-stats"><span id="finish-time">'+formatRaceTime(raceElapsed())+'</span></strong><span class="result-units">MIN : SEG</span>', "Volver a jugar", jc);
        He("panel").classList.add("finished","final-result");
      }else{
        Hc("¡Nivel "+currentLevel+" superado!", '<strong id="finish-stats">Tiempo: <span id="finish-time">'+formatRaceTime(raceElapsed())+'</span></strong><br>Siguiente nivel: '+levelNames[currentLevel+1], "Volver a jugar", jc);
        He("panel").classList.add("finished");
      }
    }
    function Hr() {
      jo = Ko = false, Ur.clear(), Ts = 0, He("left").classList.remove("held"), He("right").classList.remove("held");
    }
    function Jo() {
      Ts = (Ko || Ur.has(1) ? 1 : 0) - (jo || Ur.has(-1) ? 1 : 0), He("left").classList.toggle("held", Ts < 0), He("right").classList.toggle("held", Ts > 0);
    }
    function jc() {
      document.body.classList.remove("mission-complete"), He("panel").classList.remove("finished","final-result"), Bc(), Rs.reset(), qe = Mc(), bt = "running", Z_(), zc(0), Jc(), Pc = false, Oc(), He("panel").hidden = true, He("confetti").innerHTML = "", Wo(true), Es(true), He("start")?.blur(), document.activeElement?.blur();
    }
    function Z_() {
      Hr();
      for (let i of [...xi.keys()]) Zc(i);
      He("message").className = "", He("flash").className = "", wr = 0;
    }
    function qo() {
      bt === "running" ? (bt = "paused", Hr(), Es(false), Wo(false), Hc("Pausa", "La misi\xF3n contin\xFAa cuando est\xE9n listos.", "Continuar", qo)) : bt === "paused" && (Bc(), bt = "running", Es(true), He("panel").hidden = true, Wo(true), document.activeElement?.blur());
    }
    He("start").onclick = jc;
    He("pause").onclick = qo;
    He("restart").onclick = jc;
    He("audio").onclick = () => {
      gi = !gi, He("audio").textContent = gi ? "Sonido \u2713" : "Sonido \u2715", He("audio").setAttribute("aria-pressed", String(gi)), gi && Bc(), Es(bt === "running");
    };
    function J_() {
      Rt.setPixelRatio(Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight))), Rt.setSize(innerWidth, innerHeight), yn.aspect = innerWidth / innerHeight, yn.updateProjectionMatrix();
    }
    window.addEventListener("resize", J_);
    Rt.domElement.addEventListener("webglcontextlost", (i) => {
      i.preventDefault(), Hr(), bt = "paused", Es(false), Hc("Gr\xE1ficos interrumpidos", "Recarga el archivo para reiniciar el motor 3D.", "Recargar", () => location.reload());
    });
    var vd = -1, Cc = 0, $o = 0, Qo = Rt.getPixelRatio();
    var FX = (() => {
      let HQ = new URLSearchParams(location.search).get("fx") !== "0";
      U_.color.set("#cfe4ff");
      U_.groundColor.set("#76535a");
      U_.intensity = 1.8;
      Md.color.set("#ffbc8c");
      Md.intensity = 2.9;
      Md.position.set(65, 48, 25);
      yd.color.set("#5a72ff");
      yd.intensity = 1.35;
      It.fog.color.set("#86a2cc");
      It.fog.density = 22e-4;
      F_.metalness = 0;
      F_.roughness = 0.9;
      F_.color.set("#ffffff");
      F_.envMapIntensity = 0;
      F_.onBeforeCompile = (t) => {
        t.uniforms.ice=ice;t.uniforms.clouds=clouds;
        t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 rw;").replace("#include <begin_vertex>", "#include <begin_vertex>\nrw=(modelMatrix*vec4(position,1.)).xyz;");
        t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 rw;uniform float ice;uniform float clouds;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}`).replace("#include <map_fragment>", `float lat=(vMapUv.x-.5)*23.;float dist=vMapUv.y*20.;
float brushed=n2(vec2(lat*7.,dist*.06));
float joint=1.-smoothstep(.0,.012,abs(fract(dist/11.)-.5));
diffuseColor.rgb=vec3(.011,.012,.016)*(.8+.45*brushed)*(1.-joint*.45);`).replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
float aw=fwidth(lat);
float ln=(1.-smoothstep(.022,.022+aw,abs(abs(lat)-3.6)))+(1.-smoothstep(.018,.018+aw,abs(abs(lat)-7.1)));
totalEmissiveRadiance+=mix(mix(vec3(.012,.04,.26),vec3(.0,.20,.30),ice),vec3(.17,.035,.45),clouds)*ln;
float lane=floor(lat*1.3),sd=fract(dist/17.+h2(vec2(lane,3.)));
float st=step(.9,h2(vec2(lane,9.)))*(1.-smoothstep(.04,.04+aw*2.,abs(fract(lat*1.3)-.5)))*smoothstep(0.,.3,sd)*(1.-smoothstep(.3,.34,sd));
totalEmissiveRadiance+=mix(vec3(.32,.08,.75),vec3(.9,.30,.02),max(ice,clouds))*st*.35;`);
      };
      F_.needsUpdate = true;
      Fr.material.uniforms.skyMap = { value: Vc };Fr.material.uniforms.ice=ice;
      Fr.material.fragmentShader = `varying vec3 P;uniform float time;uniform sampler2D skyMap;uniform float ice;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float w(vec2 p){return n(p*.12+time*.22)*1.2+n(p*.37-time*.45)*.45+n(p*1.1+time*.8)*.14;}
void main(){vec2 p=P.xz;float c=w(p);vec3 N=normalize(vec3(c-w(p+vec2(.6,0)),.75,c-w(p+vec2(0,.6))));
vec3 V=normalize(cameraPosition-P);vec3 r=reflect(-V,N);r.y=abs(r.y);
vec2 uv=clamp(vec2(.54+atan(r.x,-r.z)/3.8,.39+asin(clamp(r.y,-1.,1.))*.57),vec2(.004),vec2(.996));
float fr=.06+.94*pow(1.-max(dot(N,V),0.),4.);
vec3 col=mix(vec3(.006,.022,.04),texture2D(skyMap,uv).rgb,clamp(fr+.18,0.,1.));
col+=vec3(3.,1.5,.6)*pow(max(dot(r,normalize(vec3(.45,.22,-.85))),0.),260.);
float dist=length(cameraPosition-P);col=mix(col,vec3(.50,.55,.70),1.-exp(-dist*dist*.000012));
gl_FragColor=vec4(col*mix(vec3(.65,.85,1.2),vec3(.35,1.05,1.05),ice)+mix(vec3(.01,.04,.07),vec3(.0,.09,.10),ice),1.);}`;
      Fr.material.needsUpdate = true;
      Cd.onBeforeCompile = (t) => {
        t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 lp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nlp=position;");
        t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 lp;").replace("#include <color_fragment>", `#include <color_fragment>
vec2 g=abs(fract(vec2(lp.x*3.1+step(.5,fract(lp.z*1.6))*.5,lp.z*3.2))-.5);
float seam=smoothstep(.465,.49,max(g.x,g.y));
float tone=fract(sin(dot(floor(vec2(lp.x*3.1,lp.z*3.2)),vec2(12.9,78.2)))*43758.5);
diffuseColor.rgb*=(.84+.24*tone)*(1.-seam*.55);`);
      };
      Cd.needsUpdate = true;
      for (const s of [-1, 1]) {
        Zo([[s * 0.5, 0.22, 0.55], [s * 0.86, 0.72, 1.3], [s * 0.86, 0.66, 1.52], [s * 0.52, 0.2, 1.3]], [[0, 1, 2, 3]], Lc, At);
        const edge = dt(0.025, 0.04, 0.62, Fc, s * 0.69, 0.47, 0.95);
        edge.rotation.set(-0.55, s * 0.4, 0);
        At.add(edge);
        const noz = new nt(new hs(0.15, 0.19, 0.26, 20, 1, true), Xc);
        noz.rotation.x = _i / 2;
        noz.position.set(s * 0.62, 0.01, 1.28);
        At.add(noz);
        const core = new nt(new hs(0.02, 0.115, 0.85, 14, 1, true), new Ln({ color: s < 0 ? 9427199 : 9427199, transparent: true, opacity: 0.75, depthWrite: false, blending: cn, side: _t }));
        core.rotation.x = _i / 2;
        core.position.set(s * 0.62, 0.01, 1.78);
        At.add(core);
      }
      const nav = [-1, 1].map((s) => {
        const sp2 = new Jn(new Un({ map: Or, color: s < 0 ? 16724040 : 4259760, transparent: true, depthWrite: false, blending: cn }));
        sp2.position.set(s * 1.75, -0.03, 1.14);
        sp2.scale.set(0.34, 0.34, 1);
        At.add(sp2);
        return sp2;
      });
      const N = 110, rnd = Nc(991), seeds = Array.from({ length: N }, () => ({ x: (rnd() < 0.5 ? -1 : 1) * (5 + rnd() * 16), y: 0.4 + rnd() * 9, z: rnd() * 130, l: 0.4 + rnd() * 1.8 }));
      const streak = new cs(new Fn(0.022, 0.022, 1), new Ln({ color: 12571903, transparent: true, opacity: 0.34, depthWrite: false, blending: cn }), N);
      streak.frustumCulled = false;
      const snow=new cs(new Fn(.065,.065,.065),new Ln({color:0xffffff,transparent:true,opacity:.85,depthWrite:false}),N*4);
      snow.frustumCulled=false;snow.visible=false;It.add(streak,snow);
      const o = new Ut();
      const quadScene = new Ws(), quad = new nt(new Dn(2, 2), null);
      quad.frustumCulled = false;
      quadScene.add(quad);
      const V = "varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";
      const mk = (f, u) => new Bt({ uniforms: u, vertexShader: V, fragmentShader: "varying vec2 v;" + f, depthTest: false, depthWrite: false });
      const rt = (s) => new jt(4, 4, { type: 1016, samples: s || 0, depthBuffer: !!s });
      const scene = rt(2), mips = [[rt(), rt()], [rt(), rt()]];
      if (HQ) {
        const pr2 = Math.min(devicePixelRatio||1,1920/Math.max(1,innerWidth),1080/Math.max(1,innerHeight));
        Rt.setPixelRatio(pr2);
        Qo = pr2;
      }
      const bright = mk(`uniform sampler2D t;void main(){vec3 c=texture2D(t,v).rgb;if(any(isnan(c))||any(isinf(c)))c=vec3(0.);float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.72,1.5,l),1.);}`, { t: { value: null } });
      const blur = mk(`uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;
c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.23).rgb+texture2D(t,v-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`, { t: { value: null }, d: { value: new Le() } });
      const comp = mk(`uniform sampler2D s,b0,b1,b2;uniform float speed,time;
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec2 c=v-vec2(.5,.52);float r=dot(c,c);
float k=speed*smoothstep(.07,.5,r)*.038;vec3 col=vec3(0.);
vec2 ca=c*r*.008;col=texture2D(s,v-c*k*.5).rgb;col.r=mix(col.r,texture2D(s,v-ca).r,.5);col.b=mix(col.b,texture2D(s,v+ca).b,.5);
col+=texture2D(b0,v).rgb*.45+texture2D(b1,v).rgb*.6;
if(any(isnan(col))||any(isinf(col)))col=vec3(.5,.45,.55);col=aces(col*1.02);
float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.1);
col*=mix(vec3(.98,.99,1.03),vec3(1.05,1.,.96),smoothstep(.15,.75,l));
col*=1.-smoothstep(.18,.62,r)*.36;
col=pow(col,vec3(1./2.2));
col+=(fract(sin(dot(v*(time+1.),vec2(12.9898,78.233)))*43758.5453)-.5)*.022;
gl_FragColor=vec4(col,1.);}`, { s: { value: null }, b0: { value: null }, b1: { value: null }, b2: { value: null }, speed: { value: 0 }, time: { value: 0 } });
      const size = new Le();
      let W = 0, H = 0, spd = 0;
      const pass = (m, target) => {
        quad.material = m;
        Rt.setRenderTarget(target);
        Rt.render(quadScene, yn);
      };
      return { reduce(){if(!HQ)return false;HQ=false;scene.dispose();for(const pair of mips)for(const rt of pair)rt.dispose();return true;}, render(time) {
        const running = bt === "running";
        spd += ((running ? 1 : 0.12) - spd) * 0.04;
        streak.visible=currentLevel===1;snow.visible=currentLevel>=2;
        if(currentLevel>=2){snow.material.color.set(currentLevel===3?0xffd98a:0xffffff);for(let i=0;i<N*4;i++){
          const s=seeds[i%N],k=Math.floor(i/N),ahead=((s.z+k*33-qe.distance)%130+130)%130-6,f=ei(qe.distance+ahead);
          o.position.copy(f.p).addScaledVector(f.r,s.x*(1.15-k*.27)+$t(time*1.3+i)*1.4).addScaledVector(f.u,((s.y+k*2.3-time*(1.6+k*.3))%11+11)%11);o.quaternion.identity();o.scale.setScalar((currentLevel===3?.05/.065:1)*(.6+(i%5)*.25));o.updateMatrix();snow.setMatrixAt(i,o.matrix);
        }snow.instanceMatrix.needsUpdate=true;}else for (let i = 0; i < N; i++) {
          const s = seeds[i], ahead = ((s.z - qe.distance) % 130 + 130) % 130 - 10, f = ei(qe.distance + ahead);
          o.position.copy(f.p).addScaledVector(f.r, s.x).addScaledVector(f.u, s.y);
          Yo(o, f);
          o.scale.set(1, 1, s.l * (0.3 + spd * 2.2));
          o.updateMatrix();
          streak.setMatrixAt(i, o.matrix);
        }
        streak.instanceMatrix.needsUpdate = true;
        nav.forEach((n, i) => n.material.opacity = (time * 1.6 + i * 0.5) % 1 < 0.5 ? 1 : 0.15);
        if (running) {
          yn.position.x += $t(time * 37) * 0.016;
          yn.position.y += $t(time * 53) * 0.012;
        }
        if (!HQ) {
          Rt.setRenderTarget(null);
          Rt.render(It, yn);
          return;
        }
        Rt.getDrawingBufferSize(size);
        if (size.x !== W || size.y !== H) {
          W = size.x;
          H = size.y;
          scene.setSize(W, H);
          mips.forEach((m, i) => m.forEach((x) => x.setSize(Math.max(2, W >> i + 2), Math.max(2, H >> i + 2))));
        }
        Rt.setRenderTarget(scene);
        Rt.render(It, yn);
        let src = scene;
        mips.forEach(([a, b], i) => {
          const w = Math.max(2, W >> i + 2), h = Math.max(2, H >> i + 2);
          if (i === 0) {
            bright.uniforms.t.value = scene.texture;
            pass(bright, a);
          } else {
            blur.uniforms.t.value = src.texture;
            blur.uniforms.d.value.set(0, 0);
            pass(blur, a);
          }
          blur.uniforms.t.value = a.texture;
          blur.uniforms.d.value.set(1.4 / w, 0);
          pass(blur, b);
          blur.uniforms.t.value = b.texture;
          blur.uniforms.d.value.set(0, 1.4 / h);
          pass(blur, a);
          src = a;
        });
        const u = comp.uniforms;
        u.s.value = scene.texture;
        u.b0.value = mips[0][0].texture;
        u.b1.value = mips[1][0].texture;
        u.speed.value = spd;
        u.time.value = time % 10;
        pass(comp, null);
      } };
    })();
    (() => {
      let ac2, master, sfx, drive, engF, engO = [], wind, windF, pan, noise, lastSteer = 0, lastWhoosh = 0, an2;
      const T = () => ac2.currentTime, G = (v, d) => {
        const g = ac2.createGain();
        g.gain.value = v;
        d && g.connect(d);
        return g;
      }, F = (type, f, q, d) => {
        const x = ac2.createBiquadFilter();
        x.type = type;
        x.frequency.value = f;
        x.Q.value = q;
        d && x.connect(d);
        return x;
      }, O = (type, f, d) => {
        const o = ac2.createOscillator();
        o.type = type;
        o.frequency.value = f;
        o.connect(d);
        return o;
      };
      function env(g, t, a, v, r) {
        g.gain.setValueAtTime(1e-4, t);
        g.gain.exponentialRampToValueAtTime(v, t + a);
        g.gain.exponentialRampToValueAtTime(1e-4, t + a + r);
      }
      function tone(type, f02, f1, t, a, v, r, dest) {
        const g = G(0, dest || sfx), o = O(type, f02, g);
        f1 && o.frequency.exponentialRampToValueAtTime(f1, t + a + r);
        env(g, t, a, v, r);
        o.start(t);
        o.stop(t + a + r + 0.05);
      }
      function hiss(type, f02, f1, q, t, a, v, r, dest, p) {
        const s = ac2.createBufferSource(), g = G(0), x = F(type, f02, q, g);
        s.buffer = noise;
        s.loop = true;
        s.connect(x);
        if (p !== void 0 && ac2.createStereoPanner) {
          const sp2 = ac2.createStereoPanner();
          sp2.pan.value = p;
          g.connect(sp2);
          sp2.connect(dest || sfx);
        } else g.connect(dest || sfx);
        x.frequency.setValueAtTime(f02, t);
        x.frequency.exponentialRampToValueAtTime(f1, t + a + r);
        env(g, t, a, v, r);
        s.start(t);
        s.stop(t + a + r + 0.05);
      }
      function init() {
        const C = window.AudioContext || window.webkitAudioContext;
        ac2 = new C();
        const comp = ac2.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.ratio.value = 5;
        an2 = ac2.createAnalyser();
        comp.connect(an2);
        an2.connect(ac2.destination);
        master = G(1, comp);
        sfx = G(0.9, master);
        drive = G(0, master);
        
        noise = ac2.createBuffer(1, ac2.sampleRate * 2, ac2.sampleRate);
        const d = noise.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        pan = ac2.createStereoPanner ? ac2.createStereoPanner() : G(1);
        pan.connect(drive);
        engF = F("lowpass", 420, 3, pan);
        const eg2 = G(0.07, engF);
        for (const [type, f, v] of [["sawtooth", 55, 1], ["sawtooth", 55.7, 1], ["sine", 41, 2], ["triangle", 440, 0.12]]) {
          const g = G(v, eg2), o = O(type, f, g);
          o.start();
          engO.push([o, f]);
        }
        windF = F("bandpass", 900, 0.6);
        wind = G(0.05, pan);
        windF.connect(wind);
        const s = ac2.createBufferSource();
        s.buffer = noise;
        s.loop = true;
        s.connect(windF);
        s.start();
      }
      Bc = function() {
        if (!gi) return;
        try {
          ac2 || init();
          ac2.resume().catch(() => {
          });
        } catch {
        }
      };
      Es = function(on2) {
        if (!ac2) return;
        const t = T();
        master.gain.setTargetAtTime(gi ? 1 : 0, t, 0.04);
        drive.gain.setTargetAtTime(on2 && gi ? 1 : 0, t, 0.18);
        if (on2 && gi && !drive.on) {
          hiss("lowpass", 200, 3500, 1, t, 0.5, 0.25, 0.6);
        }
        drive.on = on2 && gi;
      };
      P_ = function(good, done) {
        if (!gi || !ac2 || ac2.state !== "running") return;
        const t = T();
        hiss("bandpass", 500, 4200, 1.2, t, 0.06, 0.22, 0.35);
        if (done) {
          [523.3, 659.3, 784, 1046.5, 1318.5].forEach((f, i) => {
            tone("triangle", f, 0, t + i * 0.11, 0.01, 0.2, 0.7);
            tone("sine", f * 2, 0, t + i * 0.11, 0.01, 0.06, 0.9);
          });
          for (const f of [523.3, 659.3, 784, 1046.5]) tone("sawtooth", f, 0, t + 0.6, 0.05, 0.05, 1.8);
          hiss("highpass", 3e3, 11e3, 0.7, t + 0.55, 0.02, 0.14, 1.6);
        } else if (good) {
          [784, 1046.5, 1568].forEach((f, i) => tone("sine", f, 0, t + i * 0.055, 6e-3, 0.2, 0.45));
          tone("triangle", 2093, 3136, t + 0.12, 0.01, 0.06, 0.4);
          tone("sine", 150, 60, t, 5e-3, 0.3, 0.18);
        } else {
          tone("sawtooth", 220, 70, t, 0.01, 0.14, 0.38);
          tone("square", 233, 74, t, 0.01, 0.07, 0.38);
          tone("sine", 95, 35, t, 4e-3, 0.5, 0.3);
        }
      };
      setInterval(() => {
        if (!ac2 || ac2.state !== "running" || !drive.on) return;
        const t = T(), s = qe.steer, a = Math.abs(s);
        engO.forEach(([o, f]) => o.frequency.setTargetAtTime(f * (1 + a * 0.22), t, 0.12));
        engF.frequency.setTargetAtTime(420 + a * 650, t, 0.12);
        wind.gain.setTargetAtTime(0.05 + a * 0.09, t, 0.1);
        windF.frequency.setTargetAtTime(900 + a * 900, t, 0.1);
        pan.pan && pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, qe.lateral / 12)), t, 0.1);
        if (a > 0.35 && Math.abs(lastSteer) <= 0.35 && t - lastWhoosh > 0.35) {
          lastWhoosh = t;
          hiss("bandpass", 400, 1900, 1.4, t, 0.09, 0.16, 0.25, sfx, Math.sign(s) * 0.7);
        }
        lastSteer = s;
      }, 50);
      window.__audio = { level() {
        if (!an2) return 0;
        const d = new Float32Array(an2.fftSize);
        an2.getFloatTimeDomainData(d);
        return Math.max(...d.map(Math.abs));
      }, state: () => ac2 && ac2.state };
    })();
    /* Celebración: la nave vuela por la pantalla con la cámara fija */
(()=>{const render=FX.render,trail=Array.from({length:28},(_,i)=>{const s=new Jn(new Un({map:Or,color:[0x62ffd0,0xb45cff,0xffd36b][i%3],transparent:!0,depthWrite:!1,blending:cn}));s.visible=!1;It.add(s);return s});
let cam=null,hist=[];
const path=(u,c)=>{const th=Math.tan(c.fov*_i/360),D=13+3.8*$t(u*.9+1),nx=.74*$t(u*1.25),ny=.36+.34*$t(u*2.5)+.05*$t(u*.7);
return Tn(nx*th*c.aspect*D,ny*th*D,-D).applyQuaternion(c.q).add(c.p)};
FX.render=function(time){
if(bt==="complete"){
cam||(cam={p:yn.position.clone(),q:yn.quaternion.clone(),fov:yn.fov,aspect:yn.aspect,from:At.position.clone(),fromQ:At.quaternion.clone(),t:time},hist=[]);
cam.aspect=yn.aspect;yn.position.copy(cam.p);yn.quaternion.copy(cam.q);
const u=time-cam.t,k=Math.min(1,u/1.4),m=k*k*(3-2*k),a=path(u,cam),b=path(u+.06,cam);
const pos=cam.from.clone().lerp(a,m),dir=b.clone().sub(a).normalize();
At.position.copy(pos);At.up.set(0,1,0).applyQuaternion(cam.q);At.lookAt(pos.clone().sub(dir));
At.rotateZ(-$t(u*1.25)*.9);const roll=(u%5)-3.6;roll>0&&roll<1&&At.rotateZ(roll*roll*(3-2*roll)*_i*2);
m<1&&At.quaternion.slerp(cam.fromQ,1-m);
As.scale.set(1,1,1.5);Pr.visible=!1;
hist.unshift(pos.clone().addScaledVector(dir,-1.5));hist.length>trail.length&&hist.pop();
trail.forEach((s,i)=>{s.visible=i<hist.length;if(!s.visible)return;const f=1-i/trail.length;s.position.copy(hist[i]);s.scale.set(.2+f*.6,.2+f*.6,1);s.material.opacity=f*.7});
}else if(cam){cam=null;Pr.visible=!0;At.up.set(0,1,0);trail.forEach(s=>s.visible=!1)}
render.call(this,time)}})();
    (()=>{const tag=document.createElement("div");tag.style.cssText="position:fixed;top:19%;left:0;right:0;text-align:center;font:800 clamp(30px,6vw,86px) sans-serif;color:#ffd35c;text-shadow:0 0 24px #ff9d00,0 3px 8px #0008;pointer-events:none;z-index:5;transition:opacity .4s;opacity:0";document.body.appendChild(tag);
let seen=0,hideAt=0,start=-1,nextBoom=0;
const N=360,sparks=new cs(new Fn(1,1,1),new Ln({color:0xffffff,toneMapped:!1,transparent:!0,depthWrite:!1,blending:cn}),N),o=new Ut,col=new Oe,S=Array.from({length:N},()=>({p:Tn(),v:Tn(),life:0}));
sparks.frustumCulled=!1;for(let i=0;i<N;i++){o.scale.setScalar(0);o.updateMatrix();sparks.setMatrixAt(i,o.matrix);sparks.setColorAt(i,col.set(0xffffff))}sparks.visible=false;It.add(sparks);
let cursor=0,last=0;
function boom(){const D=34,th=Math.tan(yn.fov*_i/360),c=Tn((Math.random()-.5)*1.6*th*yn.aspect*D,(.15+Math.random()*.65)*th*D,-D).applyQuaternion(yn.quaternion).add(yn.position),hex=[16765276,6356944,16739229,11558143,16777215][Math.random()*5|0];
for(let k=0;k<72;k++){const i=cursor++%N,s=S[i],a=Math.random()*_i*2,z=Math.random()*2-1,r=Math.sqrt(1-z*z),v=7+Math.random()*5;s.p.copy(c);s.v.set(r*Ir(a)*v,r*$t(a)*v,z*v);s.life=1.5;sparks.setColorAt(i,col.set(hex))}sparks.instanceColor.needsUpdate=!0}
const render=FX.render;
FX.render=function(time){const dt_=Math.min(.1,Math.max(0,time-last));last=time;if(currentLevel!==3){tag.style.opacity=0;sparks.visible=false;return render.call(this,time)}
const stage=bt==="running"&&qe.hit>=8?qe.hit:0;
if(stage!==seen){seen=stage;if(stage){tag.textContent=stage>=9?"¡ÚLTIMO ARCO!":"¡RECTA FINAL!";tag.style.opacity=1;hideAt=time+2.2}else tag.style.opacity=0}
if(hideAt&&time>hideAt){tag.style.opacity=0;hideAt=0}
sparks.visible=bt==="complete";if(bt==="complete"){if(start<0){start=time;nextBoom=time}if(time>nextBoom){boom();nextBoom=time+.55}}else if(start>=0){start=-1;S.forEach(s=>s.life=0)}
if(sparks.visible)for(let i=0;i<N;i++){const s=S[i];if(s.life>0){s.life-=dt_;s.v.y-=5*dt_;s.v.multiplyScalar(1-.9*dt_);s.p.addScaledVector(s.v,dt_)}o.position.copy(s.p);o.scale.setScalar(s.life>0?.22*Math.min(1,s.life):0);o.updateMatrix();sparks.setMatrixAt(i,o.matrix)}
if(sparks.visible)sparks.instanceMatrix.needsUpdate=!0;
render.call(this,time)}})();

    const waterShader=Fr.material.fragmentShader,cloudShader=`varying vec3 P;uniform float time;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int k=0;k<4;k++){s+=a*n(p);p*=2.15;a*=.5;}return s;}
void main(){vec2 p=P.xz*.022+vec2(time*.02,0.);float c=fb(p),lit=fb(p+vec2(.22,-.3));
vec3 col=mix(vec3(.22,.22,.52),vec3(.72,.55,.75),smoothstep(.25,.6,c));col=mix(col,vec3(1.25,1.02,.88),smoothstep(.48,.72,c)*clamp(.6+(c-lit)*3.,0.,1.));
float d=length(cameraPosition-P);col=mix(col,vec3(.90,.66,.62),1.-exp(-d*d*.0000022));gl_FragColor=vec4(col,1.);}`;
    let roundId=null,netStatus="ready",lastSteerPacket=-Infinity,remoteValue=0,reported=false,configured=false,assetsConfigured=false,screenReady=false,countdown=0,lastNetState=null,levelReadySent=1;
    const parentSend=(rush,extra={})=>parent.postMessage({rush,id:roundId,...extra},location.origin);
    let raceBase=0,raceAt=0,raceRunning=false;
    const raceElapsed=()=>Math.max(0,raceBase+(raceRunning?performance.now()-raceAt:0));
    function formatRaceTime(ms){const seconds=Math.floor(Math.max(0,ms)/1000);return String(Math.floor(seconds/60)).padStart(2,"0")+":"+String(seconds%60).padStart(2,"0");}
    function renderRaceClock(){const t=formatRaceTime(raceElapsed());const hud=He("race-time"),finish=He("finish-time");if(hud.textContent!==t)hud.textContent=t;if(finish&&finish.textContent!==t)finish.textContent=t;}
    function freezeRaceClock(){raceBase=raceElapsed();raceRunning=false;renderRaceClock();}
    function syncRaceClock(s){
      if(!Number.isFinite(s.elapsedMs))return;
      const authoritative=Math.max(0,s.elapsedMs);
      // Checkpoints correct drift without adding any network traffic.
      raceBase=s.status==="running"&&raceRunning?Math.max(raceElapsed(),authoritative):authoritative;
      raceAt=performance.now();raceRunning=s.status==="running"&&bt!=="complete";renderRaceClock();
    }
    const phaseLabel=He("rush-phase"),levelIntro=He("rush-level-intro");
    let goUntil=0,parentAudioUnlocked=false;
    function showLevelIntro(on){levelIntro.hidden=!on;levelIntro.textContent="NIVEL "+currentLevel;}
    function stopPhase(){goUntil=0;showLevelIntro(false);label("");}
    function refreshAudioButton(){He("rush-audio-unlock").hidden=parentAudioUnlocked&&window.__audio?.state?.()==="running";}
    function label(text,large=false){phaseLabel.textContent=text;phaseLabel.hidden=!text;phaseLabel.classList.toggle("countdown",large);}
    function unlock(){
      Bc();Es(["training","countdown","running"].includes(bt));
      // Same-origin call remains in the actual click's user-activation scope.
      try{parent.ImmersaRushUnlockAudio?.(roundId);}catch{}
      setTimeout(refreshAudioButton,300);
    }
    He("rush-audio-unlock").onclick=unlock;
    const audioAttempt=()=>{if(!parentAudioUnlocked||window.__audio?.state?.()!=="running")unlock();};
    function updateCanyonLighting(){
      const enhanced=currentLevel===1&&v13Canyon;
      U_.intensity=enhanced?1.35:1.8;
      Md.intensity=enhanced?4.2:2.9;
      Md.position.set(...(enhanced?[70,30,18]:[65,48,25]));
      yd.intensity=enhanced?1:1.35;
    }
    function switchLevel(level){
      if(level===currentLevel||!LEVELS[level])return;
      // Keep the renderer, assets, iframe and room alive; rebuild only the track.
      Z_();for(const k of [...Dr.keys()])z_(k);
      currentLevel=level;hn=LEVELS[level];ice.value=Number(level===2);clouds.value=Number(level===3);updateCanyonLighting();
      Uc.dispose();Uc=makeRock(level);
      U_.groundColor.set(level===3?"#a5849c":level===2?"#6d86a8":"#76535a");
      Md.color.set(level===3?"#ffd2a0":level===2?"#fff0da":"#ffbc8c");It.fog.color.set(level===3?"#d8afb8":level===2?"#a9c8e4":"#86a2cc");
      dashMat.color.set(level>=2?0xffc27a:0xd9b8ff);lineP.color.set(level===3?0xffb21e:level===2?0xff7a18:0x9a35ff);
      panelMat.color.set(level===3?0xffb21e:level===2?0xff7a18:0xa94dff);panelHot.color.set(level>=2?0xffd08a:0xe2b3ff);
      towerMat.color.set(level===3?0xf1e9e2:0x8a86a8);pierMat.color.set(level===3?0xd9d0de:0x3d3d5c);
      Fr.position.y=level===3?-32:-25;
      Fr.material.fragmentShader=level===3?cloudShader:waterShader;Fr.material.needsUpdate=true;
      qe=Mc();Rs.reset();zc(0);Jc();Pc=false;vd=-1;Oc();He("level").textContent=level+" / 3";
      remoteValue=Ts=0;lastSteerPacket=-Infinity;
      document.body.classList.remove("mission-complete");He("panel").classList.remove("finished","final-result");He("panel").hidden=true;He("confetti").innerHTML="";
    }
    function setNet(s){
      lastNetState=s;
      if(s.id!==roundId)return;
      const changedLevel=s.level!==currentLevel&&LEVELS[s.level];
      if(changedLevel)switchLevel(s.level);
      syncRaceClock(s);
      const prev=netStatus;netStatus=s.status;
      if(prev===netStatus&&!changedLevel)return;
      stopPhase();
      if(netStatus==="training"){
        qe=Mc();Rs.reset();Z_();zc(0);Jc();Pc=false;Oc();bt="training";He("panel").hidden=true;He("steermeter").hidden=false;label("ENTRENAMIENTO · MUEVAN LA NAVE");audioAttempt();Es(true);
      }else if(netStatus==="level_loading"){
        bt="loading";showLevelIntro(true);Es(false);He("steermeter").hidden=true;
      }else if(netStatus==="countdown"){
        bt="countdown";showLevelIntro(currentLevel>1);countdown=s.countdownMs??3000;label(String(Math.max(1,Math.ceil(countdown/1000))),true);He("panel").hidden=true;Es(true);
      }else if(netStatus==="running"){
        if(prev==="paused"||prev==="countdown"){bt="running";He("panel").hidden=true;Wo(true);Es(true);}else{const lateral=qe.lateral,steer=qe.steer;jc();qe.lateral=lateral;qe.steer=steer;bt="running";}
        if(prev==="countdown"){label("GO!",true);goUntil=performance.now()+1000;}
        else label("");
        He("steermeter").hidden=false;
      }else if(netStatus==="paused"){bt="paused";Ts=remoteValue=0;Es(false);label(s.notice||"MISIÓN PAUSADA");}
      else if(["level_complete","finished"].includes(netStatus)){
        Es(false);label("");if(bt!=="complete"){qe.hit=s.hit;qe.miss=s.miss;qe.complete=true;Oc();if(currentLevel===3)Rs.finish(qe.distance);Z_();bt="complete";Y_();}
      }
    }
    window.addEventListener("message",e=>{
      if(e.source!==parent||e.origin!==location.origin||!e.data)return;
      const m=e.data;
      if(m.rush==="config"&&!configured&&typeof m.id==="string"){
        configured=true;roundId=m.id;Rs.configure(m.sponsors).catch(()=>{}).finally(()=>{assetsConfigured=true;});
        if(lastNetState)setNet(lastNetState);
      }
      if(m.rush==="state"&&m.state)setNet(m.state);
      if(m.rush==="audio-status"&&m.id===roundId){parentAudioUnlocked=m.unlocked===true;refreshAudioButton();}
      if(m.rush==="steer"&&m.id===roundId){remoteValue=Math.max(-1,Math.min(1,Number(m.value)||0));lastSteerPacket=performance.now();if(netStatus==="countdown"){countdown=Number(m.countdownMs)||0;label(String(Math.max(1,Math.ceil(countdown/1000))),true);}}
    });
    window.addEventListener("error",()=>{if(roundId)parentSend("error");});
    Rt.domElement.addEventListener("webglcontextlost",()=>parentSend("error"));
    function Ld(i){
      const e=Tc?Math.min(.18,(i-Tc)/1000):.016;Tc=i;
      const active=["training","countdown","running"].includes(bt);
      Ts=active&&i-lastSteerPacket<350?remoteValue:0;
      if(active){
        Cc+=e;$o++;
        if($o>=45){if(Cc/$o>.029){if(!FX.reduce()&&Qo>.75){Qo=Math.max(.75,Qo*.9);Rt.setPixelRatio(Qo);}}Cc=$o=0;}
      }
      if(bt==="training"||bt==="countdown"){
        qe.steer+=(Ts-qe.steer)*(1-Math.exp(-e/hn.steerTau));qe.lateral=Math.max(-hn.maxLateral,Math.min(hn.maxLateral,qe.lateral+qe.steer*hn.lateralSpeed*e));
      }else if(bt==="running"){
        let t=e;
        while(t>0&&!qe.complete){const n=Math.min(t,.04);for(const s of fd(qe,Ts,n)){W_(s,i);parentSend("progress",{level:currentLevel,hit:qe.hit,miss:qe.miss});}t-=n;}
        if(Math.floor(qe.distance/Nr)!==vd){vd=Math.floor(qe.distance/Nr);zc(qe.distance);}
        if(!qe.complete)Jc();
        if(wr&&i-wr>700){He("message").className="";He("flash").className="";wr=0;}
      }
      if(goUntil&&i>=goUntil){goUntil=0;label("");}
      renderRaceClock();
      He("needle").style.left=50+qe.steer*48+"%";
      Ud(e,i/1000);positionMovingGates();Rs.update(qe.distance,bt);
      FX.render(i/1000);
      if(!screenReady&&roundId&&assetsConfigured&&kc===2&&visualsReady){screenReady=true;parentSend("ready");}
      if(screenReady&&netStatus==="level_loading"&&levelReadySent!==currentLevel&&kc===2){levelReadySent=currentLevel;parentSend("level-ready",{level:currentLevel});}
      requestAnimationFrame(Ld);
    }
    // Asset-specific mesh format produced by prepare-v13-assets.py from the supplied GLB.
    // Geometry is loaded once; physics, steering, camera, effects and celebration
    // still use the same At root across all levels.
    const visualBase="./assets/";
    function rushMap(file,{color=false,repeat=false,glb=false}={}){
      return new Promise((resolve,reject)=>{
        const texture=Td.load(visualBase+file,resolve,undefined,()=>reject(new Error("Missing RUSH asset: "+file)));
        if(color)texture.colorSpace=mt;
        if(repeat)texture.wrapS=texture.wrapT=Ri;
        if(glb)texture.flipY=false; // glTF uses top-left texture coordinates.
        texture.anisotropy=Math.min(8,Rt.capabilities.getMaxAnisotropy());
      });
    }
    function decodeShip(buffer){
      const view=new DataView(buffer);
      if(view.byteLength<12||view.getUint32(0,true)!==0x31485352)throw new Error("Invalid RUSH mesh");
      const n=view.getUint32(4,true),k=view.getUint32(8,true);
      if(n!==11812||k!==33438||buffer.byteLength!==12+n*48+k*2)throw new Error("Invalid CL505 mesh size");
      let offset=12;
      function attr(size){const a=new Float32Array(buffer,offset,n*size);offset+=a.byteLength;return new ln(a,size);}
      const geometry=new Lt();
      geometry.setAttribute("position",attr(3));
      geometry.setAttribute("normal",attr(3));
      geometry.setAttribute("uv",attr(2));
      geometry.setAttribute("tangent",attr(4));
      const indices=new Uint16Array(buffer,offset,k);
      for(const index of indices)if(index>=n){geometry.dispose();throw new Error("Invalid CL505 index");}
      geometry.setIndex(new ln(indices,1));geometry.computeBoundingSphere();
      return geometry;
    }
    async function prepareShip(){
      const [buffer,color,orm,normal]=await Promise.all([
        fetch(visualBase+"cl505.mesh").then(r=>{if(!r.ok)throw new Error("Ship HTTP "+r.status);return r.arrayBuffer();}),
        rushMap("cl505-color.webp",{color:true,glb:true}),
        rushMap("cl505-orm.webp",{glb:true}),
        rushMap("cl505-normal.webp",{glb:true})
      ]);
      const geometry=decodeShip(buffer);
      const material=new ds({map:color,normalMap:normal,roughnessMap:orm,metalnessMap:orm,aoMap:orm,roughness:1,metalness:1,side:_t,envMapIntensity:1.1});
      const hull=new nt(geometry,material);
      hull.name="CL505";hull.position.y=-0.12;
      return ()=>{
        // Keep the flight rig and old visual fallback; only one hull is visible.
        for(const part of originalHull)part.visible=false;
        At.add(hull);As.position.set(0,0.53,1.88);shipVariant="cl505";
      };
    }
    async function prepareCanyon(){
      const [color,normal]=await Promise.all([
        rushMap("canyon-color.jpg",{color:true,repeat:true}),
        rushMap("canyon-normal.jpg",{repeat:true})
      ]);
      return ()=>{
        rockV13=bdV13(16777215,color,normal);
        waterRockV13=bdV13(10595266,color,normal);
        roadV13=makeRoadV13(color,normal);v13Canyon=true;
        if(currentLevel===1){
          for(const chunk of Dr.values())chunk.traverse(obj=>{
            if(obj.material===H_)obj.material=rockV13;
            else if(obj.material===B_)obj.material=waterRockV13;
            else if(obj.material===F_)obj.material=roadV13;
          });
        }
        updateCanyonLighting();
      };
    }
    // Optional assets never prevent a race from starting. Once the timeout
    // elapses, late promises cannot swap the scene or hull during gameplay.
    async function prepareVisuals(){
      const tasks=[prepareCanyon(),prepareShip()];
      let timer;
      const results=await Promise.race([
        Promise.allSettled(tasks),
        new Promise(resolve=>{timer=setTimeout(()=>resolve(null),12000);})
      ]);
      clearTimeout(timer);
      if(results){
        for(const result of results)if(result.status==="fulfilled"){
          try{result.value();}catch(error){console.warn("[RUSH] visual fallback:",error);}
        }else console.warn("[RUSH] visual fallback:",result.reason);
      }else console.warn("[RUSH] visual assets timed out; original scene retained");
      visualsReady=true;
    }
    prepareVisuals();
    parentSend("loaded");
    window.__rushPreview = { getState: () => ({ ...qe }), getPhase: () => bt, assetsReady: () => kc === 2&&visualsReady, getVisualInfo:()=>({ship:shipVariant,canyon:v13Canyon&&currentLevel===1,optionalReady:visualsReady}), getSponsor: () => Rs.info(), getRendererInfo: () => ({ calls: Rt.info.render.calls, triangles: Rt.info.render.triangles }) };
    Oc();
    Ud(0.016, 0);
    Rs.update(0, "ready");
    Rt.render(It, yn);
    requestAnimationFrame(Ld);
  })();
})();
