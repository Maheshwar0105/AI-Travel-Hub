const { spawn, spawnSync } = require('child_process');
const path = require('path');

const mode = process.argv[2] === 'dev' ? 'dev' : 'start';

const services = [
  {
    name: 'BACKEND',
    color: '\x1b[36m',
    cwd: path.join(__dirname, 'backend'),
    args: mode === 'dev' ? ['run', 'dev'] : ['start']
  },
  {
    name: 'FRONTEND',
    color: '\x1b[35m',
    cwd: path.join(__dirname, 'travel-super-app'),
    args: ['start']
  }
];

const reset = '\x1b[0m';
const children = [];
let shuttingDown = false;

function prefixLines(stream, label, color) {
  let buffer = '';
  stream.on('data', (chunk) => {
    buffer += chunk.toString();
    const lines = buffer.split(/\r?\n/);
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (line.length > 0) {
        process.stdout.write(`${color}[${label}]${reset} ${line}\n`);
      }
    }
  });
  stream.on('end', () => {
    if (buffer.length > 0) {
      process.stdout.write(`${color}[${label}]${reset} ${buffer}\n`);
    }
  });
}

function stopAll() {
  if (shuttingDown) return;
  shuttingDown = true;
  for (const child of children) {
    if (!child.killed && child.pid) {
      if (process.platform === 'win32') {
        spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
      } else {
        try { child.kill('SIGTERM'); } catch {}
      }
    }
  }
}

for (const svc of services) {
  const child = process.platform === 'win32'
    ? spawn('cmd.exe', ['/d', '/s', '/c', 'npm', ...svc.args], {
        cwd: svc.cwd,
        stdio: ['pipe', 'pipe', 'pipe']
      })
    : spawn('npm', svc.args, {
        cwd: svc.cwd,
        stdio: ['pipe', 'pipe', 'pipe']
      });
  prefixLines(child.stdout, svc.name, svc.color);
  prefixLines(child.stderr, svc.name, svc.color);
  child.on('exit', (code) => {
    if (!shuttingDown) {
      console.log(`${svc.color}[${svc.name}]${reset} exited with code ${code}`);
    }
  });
  children.push(child);
}

process.on('SIGINT', () => {
  stopAll();
  process.exit(0);
});
process.on('SIGTERM', () => {
  stopAll();
  process.exit(0);
});

console.log(`Starting backend (${mode}) and frontend (start)... Press Ctrl+C to stop both.`);
