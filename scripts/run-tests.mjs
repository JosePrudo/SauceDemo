// Runs the test suite and always generates the Serenity report, even when tests fail,
// then exits with the test execution's exit code so CI still detects failures.
import { spawnSync } from 'node:child_process';

const run = (script) => spawnSync(`npm run ${ script }`, { stdio: 'inherit', shell: true }).status ?? 1;

run('clean');
const testExitCode = run('test:execute');
const reportExitCode = run('test:report');

process.exit(testExitCode || reportExitCode);
