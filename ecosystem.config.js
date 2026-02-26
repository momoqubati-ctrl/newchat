module.exports = {
  apps: [
    {
      name: "chetos-server",
      script: "server.js",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      interpreter: ".local-node/node-v20.19.0-win-x64/node.exe",
      env: {
        NODE_ENV: "development",
        PORT: 3002
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3002
      }
    }
  ]
};
