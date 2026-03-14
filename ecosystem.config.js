module.exports = {
  apps: [
    {
      name: "alhawia-1",
      script: "server.js",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "900M",
      node_args: "--max-old-space-size=1024",
      restart_delay: 5000,
      min_uptime: "15s",
      max_restarts: 10,
      kill_timeout: 5000,
      listen_timeout: 10000,
      merge_logs: true,
      time: true,
      interpreter: "node",
      env: {
        NODE_ENV: "production",
        PORT: 3002,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379"
      }
    },
    {
      name: "alhawia-2",
      script: "server.js",
      cwd: __dirname,
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      watch: false,
      max_memory_restart: "900M",
      node_args: "--max-old-space-size=1024",
      restart_delay: 5000,
      min_uptime: "15s",
      max_restarts: 10,
      kill_timeout: 5000,
      listen_timeout: 10000,
      merge_logs: true,
      time: true,
      interpreter: "node",
      env: {
        NODE_ENV: "production",
        PORT: 3003,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379"
      }
    }
  ]
};
