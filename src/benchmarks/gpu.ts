import type { DetailedMetrics } from '@/types';

/**
 * GPU benchmark: compiles a WebGL shader program and renders 30,000 triangles
 * for 2 seconds, sampling FPS every 100ms.
 */
export const runGpuBenchmark = async (
  onProgress: (p: number) => void,
  canvas: HTMLCanvasElement
): Promise<{ score: number; metrics: DetailedMetrics['gpu']; fpsHistory: number[] }> => {
  const gl = canvas.getContext('webgl');
  if (!gl) {
    return { score: 30, metrics: { fps: 30, trianglesPerSec: 1000000, shaderPerf: 30 }, fpsHistory: [30] };
  }

  const vs = `
    attribute vec2 a;
    uniform float t;
    varying vec2 v;
    void main(){
      float ang = t + a.x * 6.28;
      vec2 p = vec2(cos(ang), sin(ang)) * (0.3 + a.y * 0.6);
      gl_Position = vec4(p, 0.0, 1.0);
      v = a;
    }`;
  const fs = `
    precision mediump float;
    varying vec2 v;
    uniform float t;
    void main(){
      vec3 col = vec3(0.5 + 0.5*sin(v.x*10.0 + t), 0.5 + 0.5*cos(v.y*10.0 + t), 0.8);
      gl_FragColor = vec4(col, 1.0);
    }`;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };

  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vs));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(program);
  gl.useProgram(program);

  const N = 30000;
  const data = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < 3; j++) {
      data[i * 6 + j * 2] = Math.random();
      data[i * 6 + j * 2 + 1] = Math.random();
    }
  }
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const aLoc = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);
  const tLoc = gl.getUniformLocation(program, 't');

  const fpsHistory: number[] = [];
  let frames = 0;
  const start = performance.now();
  const duration = 2000;
  let lastSecond = start;
  let frameCountSec = 0;

  return new Promise(resolve => {
    const render = () => {
      const now = performance.now();
      const elapsed = now - start;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.04, 0.05, 0.1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(tLoc, elapsed * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, N * 3);
      frames++;
      frameCountSec++;
      if (now - lastSecond > 100) {
        fpsHistory.push(Math.round(frameCountSec * (1000 / (now - lastSecond))));
        if (fpsHistory.length > 50) fpsHistory.shift();
        frameCountSec = 0;
        lastSecond = now;
      }
      onProgress(Math.min(100, (elapsed / duration) * 100));
      if (elapsed < duration) requestAnimationFrame(render);
      else {
        const fps = Math.round(frames / (elapsed / 1000));
        const trianglesPerSec = N * fps;
        const shaderPerf = Math.min(100, Math.round(fps * 1.2));
        const score = Math.max(15, Math.min(99, Math.round(fps / 1.4 + 5)));
        resolve({ score, metrics: { fps, trianglesPerSec, shaderPerf }, fpsHistory: [...fpsHistory] });
      }
    };
    render();
  });
};
