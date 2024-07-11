'use strict';

const path = require('path');
const childProcess = require('child_process');

const { dependencies } = require('./package.json');

const tsVersions = Object.keys(dependencies)
  .filter((pkg) => pkg.startsWith('typescript-'))
  .sort((a, b) => b.localeCompare(a));

for (const version of tsVersions) {
  console.log(`Testing on ${version} ...`);

  const tscPath = path.join(__dirname, 'node_modules', version, 'bin/tsc');
  childProcess.execSync(tscPath, { stdio: 'inherit' });
}

# updated 2024-04-03T11:01:43

# updated 2024-07-11T05:02:55
