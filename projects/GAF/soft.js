// CPU Gaussian splatting for browsers without WebGL2. All scratch space is reused.
window.makeSoft = function makeSoft(canvas) {
  'use strict';
  const ctx = canvas.getContext('2d', { alpha: true });
  const bins = new Int32Array(32768);
  const kernel = Float32Array.from({ length: 3585 }, (_, i) => Math.exp(-i / 1024));
  const extent = Float32Array.from({ length: 256 }, (_, i) => Math.min(7, 2 * Math.log(Math.max(1, i))));
  let link = new Int32Array(0), depth = new Float32Array(0), image, acc;

  function draw({ n, xyz, cov, rgba }, { eye, right, down, forward, focal }) {
    const w = canvas.width, h = canvas.height;
    if (!w || !h) return;
    if (!image || image.width !== w || image.height !== h) {
      image = ctx.createImageData(w, h);
      acc = new Float32Array(4 * w * h);
    }
    if (link.length < n) {
      link = new Int32Array(n);
      depth = new Float32Array(n);
    }
    const ex = eye[0], ey = eye[1], ez = eye[2];
    const fx = forward[0], fy = forward[1], fz = forward[2];
    const rx = right[0], ry = right[1], rz = right[2];
    const dx = down[0], dy = down[1], dz = down[2];
    const ox = (w - 1) / 2, oy = (h - 1) / 2;
    const out = image.data;
    bins.fill(-1);
    acc.fill(0);
    // Monotone depth buckets, with higher resolution near the camera.
    for (let i = n - 1; i >= 0; --i) {
      if (rgba[4 * i + 3] < 1 / 255) continue;
      const j = i * 3;
      const z = (xyz[j] - ex) * fx + (xyz[j+1] - ey) * fy + (xyz[j+2] - ez) * fz;
      if (!(z > 0.001)) continue;
      const k = (32767 * z / (z + 1)) | 0;
      depth[i] = z;
      link[i] = bins[k];
      bins[k] = i;
    }
    for (let k = 0; k < bins.length; ++k) {
      for (let i = bins[k]; i >= 0; i = link[i]) {
        const j = i * 3, q = i * 6, ci = i * 4;
        const x = xyz[j] - ex, y = xyz[j+1] - ey, z = xyz[j+2] - ez;
        const inv = 1 / depth[i], scale = focal * inv;
        const u = (x * rx + y * ry + z * rz) * inv;
        const v = (x * dx + y * dy + z * dz) * inv;
        const cx = ox + focal * u, cy = oy + focal * v;
        if (cx < -30 || cy < -30 || cx > w + 30 || cy > h + 30) continue;
        // Transform world covariance with the two rows of the projection Jacobian.
        const ax = rx - u * fx, ay = ry - u * fy, az = rz - u * fz;
        const bx = dx - v * fx, by = dy - v * fy, bz = dz - v * fz;
        const xx = cov[q], xy = cov[q+1], xz = cov[q+2];
        const yy = cov[q+3], yz = cov[q+4], zz = cov[q+5];
        const pa = xx*ax + xy*ay + xz*az;
        const pb = xy*ax + yy*ay + yz*az;
        const pc = xz*ax + yz*ay + zz*az;
        const aa = ax*pa + ay*pb + az*pc, ab = bx*pa + by*pb + bz*pc;
        const bb = bx*(xx*bx + xy*by + xz*bz) + by*(xy*bx + yy*by + yz*bz) + bz*(xz*bx + yz*by + zz*bz);
        // Limit the cost of outliers near the lens, preserving axis ratios.
        const s = Math.min(scale * scale, 96 / Math.max(aa, bb, 1e-20));
        const a = aa*s + 0.28, b = ab*s, c = bb*s + 0.28;
        const alpha = rgba[ci+3], limit = extent[Math.round(alpha * 255)];
        const radius = Math.sqrt(limit * c);
        const y0 = Math.max(0, Math.ceil(cy - radius));
        const y1 = Math.min(h - 1, Math.floor(cy + radius));
        if (y0 > y1) continue;
        // Conditional Gaussian in each scanline avoids testing the whole bounding box.
        const slope = b / c, varX = Math.max(0.28, a - b * slope), invX = 1 / varX;
        const r = rgba[ci], g = rgba[ci+1], bl = rgba[ci+2];
        for (let row = y0; row <= y1; ++row) {
          const py = row - cy, distY = py * py / c;
          const mid = cx + py * slope, range = Math.sqrt((limit - distY) * varX);
          const x0 = Math.max(0, Math.ceil(mid - range));
          const x1 = Math.min(w - 1, Math.floor(mid + range));
          let p = (row*w + x0) * 4;
          for (let col = x0; col <= x1; ++col, p += 4) {
            const remaining = 1 - acc[p+3];
            if (remaining < 0.008) continue;
            const px = col - mid;
            const weight = remaining * alpha * kernel[((distY + px*px*invX) * 512 + 0.5) | 0];
            acc[p] += weight * r;
            acc[p+1] += weight * g;
            acc[p+2] += weight * bl;
            acc[p+3] += weight;
          }
        }
      }
    }
    // ImageData expects unpremultiplied colors.
    for (let p = 0; p < out.length; p += 4) {
      const alpha = acc[p+3], mul = alpha > 0 ? 255 / alpha : 0;
      out[p] = acc[p] * mul;
      out[p+1] = acc[p+1] * mul;
      out[p+2] = acc[p+2] * mul;
      out[p+3] = alpha * 255;
    }
    ctx.putImageData(image, 0, 0);
  }
  return { draw };
};
