const { exec } = require('child_process');
const path = require('path');

console.log('Starting the development server...');

// Start the React development server
const reactServer = exec('npx react-scripts start', {
  cwd: __dirname,
  env: { ...process.env, FORCE_COLOR: 'true' }
});

// Pipe the output to the console
reactServer.stdout.pipe(process.stdout);
reactServer.stderr.pipe(process.stderr);

// Handle process termination
process.on('SIGINT', () => {
  console.log('\nStopping the development server...');
  reactServer.kill();
  process.exit();
});
