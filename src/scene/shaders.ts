import { BEZEL, DOTS, FINEST_GAP } from './drawing';
import { materialShine } from './look';
import { LINE } from './mesh';

type Source = { vertex: string; fragment: string };

const HEAD = `#version 300 es
precision highp float;
uniform mat4 view, place;
uniform vec3 eye, hot;
uniform vec2 canvas;
uniform float dim, seconds;
/** Pixels that one centimetre takes up at one centimetre from the eye. */
uniform float zoom;
`;

/** The two rooms behind everything, each in a soft and a clearer version. The dot screen fades back by turning into them. */
const ROOM = `
uniform sampler2D serverSoft, serverClear, homeSoft, homeClear;
uniform vec4 serverView, homeView;
uniform float roomFocus;
/** Share of the window where the server room ends and the warm room begins. The wall stands in front of it. */
uniform float seam;
vec3 behind() {
  vec2 at = gl_FragCoord.xy / canvas;
  vec2 server = at * serverView.zw + serverView.xy, home = at * homeView.zw + homeView.xy;
  return at.x < seam
    ? mix(texture(serverSoft, server).rgb, texture(serverClear, server).rgb, roomFocus)
    : mix(texture(homeSoft, home).rgb, texture(homeClear, home).rgb, roomFocus);
}
`;

const room: Source = {
  vertex: `${HEAD}
void main() { gl_Position = vec4(vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1., .999, 1.); }`,
  fragment: `${HEAD}${ROOM}
out vec4 color;
void main() { color = vec4(behind(), 1); }`,
};

const faces: Source = {
  vertex: `${HEAD}
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec2 surface;
uniform vec3 materials[${materialShine.length}];
uniform float shines[${materialShine.length}];
out vec3 facing, world, base, local;
out float light, shine;
void main() {
  vec4 at = place * vec4(position, 1);
  int material = int(surface.x + .5);
  world = at.xyz;
  local = position;
  facing = mat3(place) * normal;
  base = materials[material];
  shine = shines[material];
  light = surface.y;
  gl_Position = view * at;
}`,
  fragment: `${HEAD}
in vec3 facing, world, base, local;
in float light, shine;
uniform vec4 lamp, laptop;
uniform vec3 laptopFacing, laptopColor;
uniform float glow, shade;
uniform vec3 glowing, ground;
out vec4 color;
float hash(float x) { return fract(sin(x * 91.7) * 437.5); }
void main() {
  vec3 n = normalize(facing), v = normalize(eye - world);
  if (dot(n, v) < 0.) n = -n;

  // Brushed metal: fine grooves that fade out before they can shimmer.
  float groove = local.z * 9.;
  float brush = (hash(floor(groove)) - .5) * (1. - smoothstep(.25, .8, fwidth(groove))) * step(.6, shine);
  vec3 mirror = reflect(-v, normalize(n + vec3(brush * .05, 0, brush * .03)));

  float key = max(dot(n, normalize(vec3(-.5, .85, .45))), 0.);
  float fill = max(dot(n, normalize(vec3(.8, .25, .5))), 0.);
  float sky = .5 + .5 * n.y;

  // Two long soft lights above the rack, seen in the metal.
  float left = smoothstep(.15, .6, mirror.y) * smoothstep(.42, .12, abs(mirror.x + .42));
  float right = smoothstep(.2, .7, mirror.y) * smoothstep(.2, .05, abs(mirror.x - .5));
  float rim = pow(1. - max(dot(n, v), 0.), 5.);

  vec3 c = base * (.3 + .28 * sky + .66 * key + .22 * fill) * mix(.5, 1., light) * (1. + brush * .12);
  c += mix(vec3(.92, .97, 1), base * 2., .35) * ((left * .2 + right * .12) * shine + rim * .16);

  // The orange light shines on whatever it passes.
  vec3 toLamp = lamp.xyz - world;
  float reach = dot(toLamp, toLamp);
  c += (min(base, vec3(.26)) + .02) * hot * lamp.w * max(dot(n, normalize(toLamp)) * .75 + .25, 0.) / (1. + reach / 14.);

  // So does the page on the laptop, on whatever lies in front of it.
  if (laptop.w > 0.) {
    vec3 toLaptop = laptop.xyz - world;
    float before = max(dot(n, normalize(toLaptop)), 0.) * max(dot(normalize(-toLaptop), laptopFacing), 0.);
    c += (base + .015) * laptopColor * laptop.w * before / (1. + dot(toLaptop, toLaptop) / 260.);
  }

  c = mix(mix(c, glowing, glow), ground, shade);
  color = vec4(c, 1. - dim);
}`,
};

/** Half the width of an inked line and of a path in pixels, and the soft edge around them. */
const STROKE = `
const float HALF_WIDTH = .575, PATH_HALF_WIDTH = .95, FEATHER = .9;
`;

const lines: Source = {
  vertex: `${HEAD}${STROKE}
layout(location=0) in vec3 from;
layout(location=1) in vec3 to;
layout(location=2) in vec3 normal;
layout(location=3) in vec4 style; // gap, start and end along a trace, kind
uniform float pixelRatio;
uniform vec3 ink;
out float side, along, alpha;
flat out float path;
out vec3 tone;
const float NEAR = .2;
void main() {
  path = style.w == float(${LINE.path}) ? 1. : 0.;
  vec4 a = place * vec4(from, 1), b = place * vec4(to, 1);
  // A hair closer to the eye than the face it lies on.
  a.xyz += (eye - a.xyz) * .0006;
  b.xyz += (eye - b.xyz) * .0006;
  vec4 A = view * a, B = view * b;
  if (A.w < NEAR && B.w > NEAR) A = mix(A, B, (NEAR - A.w) / (B.w - A.w));
  if (B.w < NEAR && A.w > NEAR) B = mix(B, A, (NEAR - B.w) / (A.w - B.w));

  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1), half_ = canvas / 2.;
  vec2 direction = B.xy / B.w * half_ - A.xy / A.w * half_;
  direction = length(direction) > 1e-4 ? normalize(direction) : vec2(1, 0);
  vec4 P = corner.x < .5 ? A : B;
  side = corner.y * 2. - 1.;
  P.xy += vec2(-direction.y, direction.x) * side * (mix(HALF_WIDTH, PATH_HALF_WIDTH, path) * pixelRatio + FEATHER) / half_ * P.w;
  gl_Position = A.w < NEAR && B.w < NEAR ? vec4(2, 2, 2, 1) : P;

  along = style.y < 0. ? -1. : mix(style.y, style.z, corner.x);
  vec3 toEye = normalize(eye - mix(a, b, corner.x).xyz), n = normalize(mat3(place) * normal + 1e-5);
  float spark = pow(max(dot(reflect(-toEye, n), normalize(vec3(-.35, .7, -.6))), 0.), 5.);
  // Lines fade out when the gap to the next one gets too small to see.
  alpha = smoothstep(float(${FINEST_GAP}), 7., style.x * zoom / max(P.w, .01));
  alpha *= style.y >= 0. ? .45 : .3 + .7 * spark;
  if (style.w == float(${LINE.printed})) alpha *= 1.6;
  tone = style.w == float(${LINE.contact}) ? mix(ink, vec3(.85, .62, .28), .7) : ink;
  if (style.w == float(${LINE.dark})) {
    alpha = min(alpha * 3., .9);
    tone = vec3(.09, .06, .045);
  }
}`,
  fragment: `${HEAD}${STROKE}
uniform float pixelRatio, followed, lit;
in float side, along, alpha;
flat in float path;
in vec3 tone;
out vec4 color;
void main() {
  float reach = mix(HALF_WIDTH, PATH_HALF_WIDTH, path) * pixelRatio, edge = abs(side) * (reach + FEATHER);
  float cover = 1. - smoothstep(reach - .35, reach + .75, edge);
  vec3 c = mix(tone, hot, lit);
  float a = alpha * (1. + lit);
  if (path > 0.) {
    // Lit as far as it has been followed, brightest at that point.
    float passed = step(along, followed);
    c = mix(tone, hot, passed);
    a = mix(.35, 1., passed) + exp(-abs(along - followed) * 2.4) * step(.001, followed);
  } else if (along >= 0.) {
    float pulse = smoothstep(.9, 1., fract(along * .07 - seconds * .22));
    c = mix(c, hot, pulse);
    a += pulse * .8;
  }
  color = vec4(c, clamp(a, 0., 1.) * cover * (1. - dim));
}`,
};

const lights: Source = {
  vertex: `${HEAD}
layout(location=0) in vec4 lightAt;
uniform float size, pixelRatio;
out float phase;
void main() {
  vec4 at = place * vec4(lightAt.xyz, 1);
  at.xyz += (eye - at.xyz) * .002;
  gl_Position = view * at;
  phase = lightAt.w;
  gl_PointSize = clamp(size * 1.9 * zoom * pixelRatio / gl_Position.w, 3., 160.);
}`,
  fragment: `${HEAD}
in float phase;
out vec4 color;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  float blink = .35 + .65 * step(.35, fract(sin(floor(seconds * 5. + phase * 9.) * 12.9 + phase * 78.) * 437.));
  float on = phase < 0. ? 1. : blink;
  color = vec4(hot, (smoothstep(.26, .16, r) + .32 * pow(max(1. - r, 0.), 2.)) * on * (1. - dim));
}`,
};

/** The dot screen. It sits in the rack at `away` 0 and hangs in the corner of the window at 1. */
const screen: Source = {
  vertex: `${HEAD}
layout(location=0) in vec4 corner;
uniform vec4 dock; // middle and half size on the page, in CSS pixels
uniform vec3 tilt;
uniform vec2 windowSize;
uniform float away, seatZ;
out vec2 at;
void main() {
  vec4 seat = view * place * vec4(corner.xy, seatZ, 1);
  vec2 e = corner.zw * 2. - 1.;
  e += e * away * float(${BEZEL}) / dock.zw;
  at = e * .5 + .5;
  vec3 p = vec3(e * vec2(1, -1) * dock.zw, 0), c = cos(tilt), s = sin(tilt);
  p.xy = vec2(p.x * c.z - p.y * s.z, p.x * s.z + p.y * c.z);
  p = vec3(p.x * c.y, p.y, -p.x * s.y);
  p.yz = vec2(p.y * c.x - p.z * s.x, p.y * s.x + p.z * c.x);
  float depth = 1. - p.z / 620., w = mix(seat.w, depth, away);
  vec2 hung = vec2(dock.x + p.x / depth, -dock.y + p.y / depth) / windowSize * 2. + vec2(-1, 1);
  gl_Position = vec4(mix(seat.xyz / seat.w, vec3(hung, -.999), away) * w, w);
}`,
  fragment: `${HEAD}${ROOM}
uniform sampler2D dots;
uniform vec3 glass, unlit, lit;
uniform vec4 dock;
in vec2 at;
out vec4 color;
const vec2 GRID = vec2(${DOTS.width}, ${DOTS.height});
void main() {
  vec2 outside = (abs(at - .5) - .5) * dock.zw * 2.;
  float edge = max(outside.x, outside.y);
  if (edge > 0.) {
    float t = edge / float(${BEZEL});
    vec3 frame = mix(min(unlit * 1.5, unlit + .07), unlit, t) + (step(6.8, edge) * .16 - step(edge, 1.) * .05) + .05 * (1. - at.y);
    color = vec4(frame, 1);
    return;
  }
  vec2 cell = at * GRID, inCell = fract(cell) - .5;
  // Dots melt into a plain picture where they get too small to draw.
  float small = max(fwidth(cell.x), fwidth(cell.y)), melt = smoothstep(.36, .5, small);
  vec2 value = mix(texelFetch(dots, ivec2(clamp(cell, vec2(0), GRID - 1.)), 0).rg, texture(dots, at).rg, melt);
  float cover = mix(1. - smoothstep(.36 - small * .6, .36 + small * .6, length(inCell)), .85, melt);
  vec3 on = mix(lit, hot, value.g / max(value.r, .01) * step(.01, value.r));
  vec3 c = mix(glass, mix(unlit, on, clamp(value.r * mix(1., 1.5, melt), 0., 1.)), cover);
  c += on * value.r * .07 * (1. - cover);
  color = vec4(mix(c, behind(), dim), 1);
}`,
};

/** A page on the glass of the laptop or the phone, lying flat on its part. */
const display: Source = {
  vertex: `${HEAD}
uniform vec3 middle;
uniform vec2 size;
out vec2 at;
void main() {
  at = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  gl_Position = view * place * vec4(middle + vec3((at.x - .5) * size.x, 0, (at.y - .5) * size.y), 1);
}`,
  fragment: `${HEAD}
uniform sampler2D from, to;
uniform vec2 size;
uniform vec3 ground;
uniform vec3 written;
uniform float round, turned, glow, shade;
in vec2 at;
out vec4 color;
const vec3 GLASS = vec3(.035, .04, .045);
void main() {
  vec2 corner = (abs(at - .5) - .5) * abs(size) + round;
  if (length(max(corner, 0.)) > round) discard;
  // The line that is being written: its top, its bottom and where it ends so far.
  bool blank = at.y > written.y || (at.y > written.x && at.x > written.z);
  vec3 page = mix(blank ? ground : texture(from, at).rgb, texture(to, at).rgb, turned);
  float slant = at.x - at.y * .5 + .1, sheen = smoothstep(0., .5, slant) * smoothstep(.75, .4, slant);
  color = vec4(mix(mix(GLASS, page, glow) + sheen * .018, ground, shade), 1);
}`,
};

export const SHADERS = { room, faces, lines, lights, screen, display };
