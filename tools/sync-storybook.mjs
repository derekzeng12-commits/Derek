import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve(import.meta.dirname, '..');
const destination = path.join(root, 'client/public/storybook');
await rm(destination, { recursive: true, force: true });
await mkdir(destination, { recursive: true });
await cp(path.join(root, 'storybook-static'), destination, { recursive: true });
console.log('Storybook copied to /storybook/ for same-site coursework delivery.');
