import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import YAML from 'yaml';

const root = path.resolve(import.meta.dirname, '..');
const required = [
  'README.md', 'AGENTS.md', 'workspace-registry.yaml', 'framework-lock.yaml',
  'biozenses.code-workspace', 'product/README.md', 'product/specs/PE-BZS-002-mobile-first-mindfulness-mvp.md',
  'product/archive/PE-BZS-001-meditation-experience.md', 'engineering/README.md',
  'engineering/archive/TS-BZS-001-conflict-resolution-meditations.md',
  '.saas/local.example.json',
  'biozenses-api/toolkit-lock.yaml', 'tools/modelgen.ps1', 'biozenses-api/scripts/Modelgen.ps1',
  'biozenses-api/.config/modelgen/biozenses-ef8.json', 'engineering/verification/modelgen/README.md',
  'biozenses-api/tools/modelgen/consumer.mjs', 'biozenses-api/tools/modelgen/resolve.mjs',
  'biozenses-api/tools/modelgen/compare.mjs', 'biozenses-api/tools/modelgen/snapshot.mjs',
  'biozenses-api/tools/modelgen/adopt.mjs', 'biozenses-api/tools/modelgen/adopt.test.mjs',
  'biozenses-api/.config/modelgen/adoption-baseline.json', 'biozenses-api/.config/modelgen/application-manifest.json',
  'biozenses-api/tools/modelgen/package.json', 'biozenses-api/tools/modelgen/package-lock.json',
  'biozenses-api/tools/modelgen/verify/Verify.csproj', 'biozenses-api/tools/modelgen/README.md',
];
const fail = (message) => { throw new Error(message); };
const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');
for (const file of required) if (!fs.existsSync(path.join(root, file))) fail(`Missing required file: ${file}`);

let registry;
let lock;
try { registry = YAML.parse(read('workspace-registry.yaml')); lock = YAML.parse(read('framework-lock.yaml')); }
catch (error) { fail(`Invalid workspace YAML: ${error.message}`); }
const toolkitLock = YAML.parse(read('biozenses-api/toolkit-lock.yaml'), { uniqueKeys: true });
if (toolkitLock.schema_version !== 1 || toolkitLock.toolkit?.id !== 'saas-toolkit' || toolkitLock.toolkit.version !== '0.1.0' || toolkitLock.toolkit.target !== 'x86_64-pc-windows-gnu' || toolkitLock.toolkit.delivery !== 'verified_local_build' || toolkitLock.toolkit.remote_release !== null) fail('Invalid local toolkit consumer lock');
for (const key of ['artifact_sha256', 'generator_sha256']) if (!/^[0-9a-f]{64}$/.test(toolkitLock.toolkit[key])) fail(`Invalid toolkit ${key}`);
if (toolkitLock.toolkit.executable !== `.cache/toolkit/${toolkitLock.toolkit.artifact_sha256}/saas-toolkit.exe`) fail('Unsafe toolkit cache path');
if (registry.schema_version !== 1 || registry.product?.id !== 'biozenses') fail('Invalid Biozenses workspace identity');
if (registry.framework?.checkout !== '.saas/framework') fail('Framework must use .saas/framework alias');
if (registry.framework?.id !== lock.framework?.id || registry.framework?.version !== lock.framework?.version) fail('Framework registry and lock disagree');
if (JSON.stringify(registry.framework.adopted_profiles) !== JSON.stringify(lock.profiles.map((profile) => profile.id))) fail('Adopted profiles and lock profiles disagree');
if (registry.framework.adopted_profiles.length !== new Set(registry.framework.adopted_profiles).size) fail('Adopted profiles must be unique');
const targetProfiles = Array.isArray(registry.framework.target_profiles) ? registry.framework.target_profiles : [];
if (targetProfiles.length !== new Set(targetProfiles).size) fail('Target profiles must be unique');
if (lock.framework.ref === 'unreleased' || lock.framework.commit === 'unreleased') console.warn('Framework lock must be replaced with an immutable revision before release.');
else if (!/^[0-9a-f]{40}$/i.test(lock.framework.commit)) fail('Immutable framework commit must be a full 40-character Git SHA');
if (registry.workspace?.remote_status === 'planned_or_unconfirmed') console.warn('Workspace remote is planned or unconfirmed; confirm it before workspace publication.');

const workspace = JSON.parse(read(registry.workspace.file));
const paths = new Set(workspace.folders.map((folder) => folder.path.replaceAll('\\', '/')));
for (const folder of ['product', 'engineering', '.saas/framework', 'biozenses-web', 'biozenses-api', 'biozenses-db']) if (!paths.has(folder)) fail(`${registry.workspace.file} is missing ${folder}`);
const ignore = read('.gitignore').split(/\r?\n/);
for (const entry of ['/biozenses-web/', '/biozenses-api/', '/biozenses-db/', '/.saas/framework/', '/.saas/local.json']) if (!ignore.includes(entry)) fail(`.gitignore is missing ${entry}`);
for (const repo of Object.values(registry.repositories)) if (!fs.existsSync(path.join(root, repo.checkout))) fail(`Missing repository checkout ${repo.checkout}`);

const alias = path.join(root, '.saas', 'framework');
if (!fs.existsSync(alias)) fail('Missing local .saas/framework alias; create it following the framework adoption guide');
if (!fs.lstatSync(alias).isSymbolicLink()) fail('.saas/framework must be a junction or symbolic link, not a real directory');
if (!fs.existsSync(path.join(alias, 'manifest', 'standards-manifest.yaml'))) fail('Resolved framework is missing its manifest');
const manifest = YAML.parse(fs.readFileSync(path.join(alias, 'manifest', 'standards-manifest.yaml'), 'utf8'));
if (manifest.framework?.id !== registry.framework.id || manifest.framework?.version !== registry.framework.version) fail('Resolved framework identity/version mismatch');
const frameworkGit = (...args) => execFileSync('git', ['-C', alias, ...args], { encoding: 'utf8' }).trim();
if (frameworkGit('remote', 'get-url', 'origin') !== lock.framework.remote) fail('Resolved framework remote does not match the lock');
if (frameworkGit('rev-parse', 'HEAD') !== lock.framework.commit) fail('Resolved framework revision does not match the lock');
if (frameworkGit('status', '--porcelain')) fail('Resolved framework has local changes; use a clean checkout of the locked revision');
const manifestDocuments = new Map(manifest.documents.map((document) => [document.id, document]));
for (const profile of lock.profiles) {
  const manifestProfile = manifestDocuments.get(profile.id);
  if (!manifestProfile) fail(`Locked profile ${profile.id} is missing from the framework manifest`);
  if (manifestProfile.version !== profile.version) fail(`Locked profile ${profile.id} version does not match the framework manifest`);
  if (manifestProfile.status === 'Deprecated') console.warn(`Locked profile ${profile.id} is Deprecated and requires a time-bounded migration.`);
  if (manifestProfile.status === 'Superseded') fail(`Locked profile ${profile.id} is Superseded and cannot be adopted`);
}
for (const profileId of targetProfiles) {
  const manifestProfile = manifestDocuments.get(profileId);
  if (!manifestProfile) fail(`Target profile ${profileId} is missing from the framework manifest`);
  if (manifestProfile.status === 'Deprecated' || manifestProfile.status === 'Superseded') fail(`Target profile ${profileId} cannot have status ${manifestProfile.status}`);
}
const docs = [];
// Disposable dependency caches and executable pilot outputs are not workspace documentation.
const generatedDirectories = new Set([
  'engineering/experiments/rust-model-generator/target',
  'engineering/experiments/rust-model-generator/artifacts',
  'engineering/experiments/rust-model-generator/verify/bin',
  'engineering/experiments/rust-model-generator/verify/obj',
]);
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      const relative = path.relative(root, full).replaceAll('\\', '/');
      if (!['.git', 'node_modules', '.saas', '.cache'].includes(entry.name) && !generatedDirectories.has(relative)) walk(full);
    }
    else if (entry.name.endsWith('.md')) docs.push(full);
  }
}
walk(root);
const ids = new Set();
for (const file of docs) {
  const content = fs.readFileSync(file, 'utf8');
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (match) {
    const metadata = YAML.parse(match[1]);
    if (!metadata?.id || !metadata?.type) fail(`${path.relative(root, file)} requires id and type front matter`);
    if (ids.has(metadata.id)) fail(`Duplicate document id ${metadata.id}`);
    ids.add(metadata.id);
  }
  for (const link of content.matchAll(/!??\[[^\]]*\]\(([^)]+)\)/g)) {
    let target = link[1].trim().replace(/^<|>$/g, '').split('#')[0];
    if (!target || /^(https?:\/\/|mailto:)/i.test(target)) continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (!fs.existsSync(resolved) && !resolved.startsWith(path.join(root, 'biozenses-web')) && !resolved.startsWith(path.join(root, 'biozenses-api')) && !resolved.startsWith(path.join(root, 'biozenses-db'))) fail(`Broken link in ${path.relative(root, file)}: ${target}`);
  }
}
console.log(`Biozenses workspace validation passed: ${docs.length} Markdown files, ${ids.size} identified artifacts.`);
