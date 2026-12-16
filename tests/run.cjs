const path = require('node:path');
const { spawnSync } = require('node:child_process');

const suites = {
  unit: ['tests/size-metrics.test.cjs'],
  rdf: ['tests/download-counts.test.cjs', 'tests/distribution-monitoring.test.cjs'],
  browser: ['tests/browser.test.cjs']
};
const files = suites[process.argv[2]];
if (!files) {
  console.error('Choose unit, rdf or browser.');
  process.exitCode = 1;
} else {
  const result = spawnSync(process.execPath, ['--test', ...files], {
    cwd: path.resolve(__dirname, '..'),
    stdio: 'inherit'
  });
  if (result.error) console.error(result.error.message);
  process.exitCode = result.status ?? 1;
}
