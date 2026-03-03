module.exports = {
  apps: [
    {
      name: "alhawia",
      script: "server.js",
      cwd: __dirname,
      instances: 2,
      exec_mode: "cluster",
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      interpreter: ".local-node/node-v20.19.0-win-x64/node.exe",
      env: {
        NODE_ENV: "development",
        PORT: 3002,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379"
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3002,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379"
      }
    }
  ]
};
