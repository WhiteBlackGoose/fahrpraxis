// Finds a Chromium with GPU support (NixOS store or $CHROMIUM).
import fs from 'node:fs';
import { chromium } from 'playwright-core';
export async function launch() {
  const store = fs.existsSync('/nix/store') ? fs.readdirSync('/nix/store') : [];
  const exe = process.env.CHROMIUM ?? store.filter((d) => /-chromium-1[45]\d\.[0-9.]+$/.test(d)).map((d) => `/nix/store/${d}/bin/chromium`)
    .filter((p) => fs.existsSync(p)).sort((a, b) => Number(b.match(/chromium-(\d+)/)[1]) - Number(a.match(/chromium-(\d+)/)[1]))[0];
  return chromium.launch({ executablePath: exe, args: ['--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu', '--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
}
