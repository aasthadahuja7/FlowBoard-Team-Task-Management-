const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting FlowBoard Full-Stack Development Servers...');

// 1. Start the Express Backend Server
const backend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  shell: true
});

// 2. Start the Vite Frontend Client
const frontend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'frontend'),
  stdio: 'inherit',
  shell: true
});

// Handle termination signals to kill both child processes clean
const killChildren = () => {
  console.log('\nStopping active development processes...');
  backend.kill();
  frontend.kill();
  process.exit();
};

process.on('SIGINT', killChildren);
process.on('SIGTERM', killChildren);
process.on('exit', killChildren);
