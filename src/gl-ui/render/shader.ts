/*
 * GLSL of the gl-ui batch shader, assembled like pixi.js 8.23.0 compiles its default batch shader:
 *   lib/high-shader/defaultProgramTemplate.mjs (vertexGlTemplate / fragmentGlTemplate),
 *   lib/high-shader/shader-bits/colorBit.mjs (colorBitGl), generateTextureBatchBit.mjs
 *   (generateTextureBatchBitGl), roundPixelsBit.mjs (roundPixelsBitGl), globalUniformsBit.mjs
 *   (globalUniformsBitGl), lib/rendering/renderers/gl/shader/program/preprocessors/ensurePrecision.mjs
 *   (vertex highp, fragment mediump).
 * Copyright (c) 2013-2023 Mathew Groves, Chad Engler — MIT License
 */

/** Attribute locations bound before linking. */
export const ATTRIBUTE_LOCATIONS = {
  aPosition: 0,
  aUV: 1,
  aColor: 2,
  aTextureIdAndRound: 3,
} as const

export function batchVertexSource(): string {
  return `#version 300 es
precision highp float;
in vec2 aPosition;
in vec2 aUV;
out vec4 vColor;
out vec2 vUV;
uniform mat3 uProjectionMatrix;
uniform mat3 uWorldTransformMatrix;
uniform vec4 uWorldColorAlpha;
uniform vec2 uResolution;
in vec4 aColor;
in vec2 aTextureIdAndRound;
out float vTextureId;
vec2 roundPixels(vec2 position, vec2 targetSize)
{
    return (floor(((position * 0.5 + 0.5) * targetSize) + 0.5) / targetSize) * 2.0 - 1.0;
}
void main(void){
    mat3 worldTransformMatrix = uWorldTransformMatrix;
    mat3 modelMatrix = mat3(
        1.0, 0.0, 0.0,
        0.0, 1.0, 0.0,
        0.0, 0.0, 1.0
    );
    vec2 position = aPosition;
    vec2 uv = aUV;
    vColor = vec4(1.);
    vColor *= vec4(aColor.rgb * aColor.a, aColor.a);
    vTextureId = aTextureIdAndRound.y;
    vUV = uv;
    mat3 modelViewProjectionMatrix = uProjectionMatrix * worldTransformMatrix * modelMatrix;
    gl_Position = vec4((modelViewProjectionMatrix * vec3(position, 1.0)).xy, 0.0, 1.0);
    vColor *= uWorldColorAlpha;
    if(aTextureIdAndRound.x == 1.)
    {
        gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
    }
}
`
}

export function batchFragmentSource(maxTextures: number): string {
  const sample: string[] = []
  for (let i = 0; i < maxTextures; i++) {
    if (i > 0) sample.push('else')
    if (i < maxTextures - 1) sample.push(`if(vTextureId < ${i}.5)`)
    sample.push('{')
    sample.push(`\toutColor = texture(uTextures[${i}], vUV);`)
    sample.push('}')
  }
  return `#version 300 es
precision mediump float;
in vec4 vColor;
in vec2 vUV;
out vec4 finalColor;
in float vTextureId;
uniform sampler2D uTextures[${maxTextures}];
void main(void) {
    vec4 outColor;
    ${sample.join('\n    ')}
    finalColor = outColor * vColor;
}
`
}
