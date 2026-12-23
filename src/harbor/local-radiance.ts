// Both board materials and the final image use view-space normals. The
// caller supplies the visible fraction from its own depth representation.
export const localRadiance = /* glsl */`
// Diffuse return from the underside of a dense crown. Fade it out within
// the original light volume, even where the crown occludes the lit fork.
vec3 canopyBounce(vec3 paint, float power, float d2, float radius2) {
  float edge = 1. - d2 / radius2;
  return (paint + .07) * vec3(1., .52, .13) * (.145 * power * edge * edge);
}
float lampFalloff(float d2, float radius2, float decay) {
  float q2 = d2 / radius2;
  if (decay > 0.) {
    // The portable lights retain their point-source range and decay.
    float cutoff = 1. - q2*q2;
    return cutoff*cutoff / max(pow(d2, .5*decay), .01);
  }
  float edge = 1. - q2;
  return edge*edge / (1. + 2.*q2);
}
vec3 lampRadiance(vec3 n, vec3 L, vec3 paint, vec3 color, float power,
                  float facing, float visibility, float attenuation) {
  vec3 h = L + vec3(0., 0., 1.);
  float spec = pow(max(0., dot(n,h) / max(.0001, length(h))), 24.);
  return color * (paint*1.7 + vec3(.17*spec)) * (power * attenuation * visibility * facing);
}
`
