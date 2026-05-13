import type { HardwareInfo } from '@/types';

/**
 * Detects available hardware info from the browser using standard APIs.
 * Uses navigator.hardwareConcurrency, navigator.deviceMemory, and WebGL for GPU info.
 */
export const detectHardware = (): HardwareInfo => {
  const nav = navigator as unknown as { hardwareConcurrency?: number; deviceMemory?: number };
  const cpuThreads = nav.hardwareConcurrency ?? 4;
  const ramGB = nav.deviceMemory ?? 8;

  // GPU detection via WebGL
  let gpuRenderer = 'Unknown GPU';
  let gpuVendor = 'Unknown';
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (gl) {
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      if (dbg) {
        gpuRenderer = gl.getParameter((dbg as { UNMASKED_RENDERER_WEBGL: number }).UNMASKED_RENDERER_WEBGL) || 'Unknown GPU';
        gpuVendor = gl.getParameter((dbg as { UNMASKED_VENDOR_WEBGL: number }).UNMASKED_VENDOR_WEBGL) || 'Unknown';
      }
    }
  } catch {
    // Ignore — privacy-restricted browsers may block this
  }

  const ua = navigator.userAgent;
  let browser = 'Unknown';
  if (/Edg/.test(ua)) browser = 'Edge';
  else if (/Chrome/.test(ua)) browser = 'Chrome';
  else if (/Firefox/.test(ua)) browser = 'Firefox';
  else if (/Safari/.test(ua)) browser = 'Safari';

  let os = 'Unknown';
  if (/Windows NT 10/.test(ua)) os = 'Windows 10/11';
  else if (/Windows/.test(ua)) os = 'Windows';
  else if (/Mac OS X/.test(ua)) os = 'macOS';
  else if (/Linux/.test(ua)) os = 'Linux';
  else if (/Android/.test(ua)) os = 'Android';
  else if (/iOS|iPhone|iPad/.test(ua)) os = 'iOS';

  let deviceType = 'Desktop';
  if (/Mobile|Android|iPhone/.test(ua)) deviceType = 'Mobile';
  else if (/iPad|Tablet/.test(ua)) deviceType = 'Tablet';

  return {
    cpuThreads,
    ramGB,
    gpuRenderer,
    gpuVendor,
    resolution: `${window.screen.width}×${window.screen.height}`,
    pixelRatio: window.devicePixelRatio,
    browser,
    os,
    deviceType,
    userAgent: ua,
  };
};
