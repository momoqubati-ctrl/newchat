module.exports = {
  apps: [
    {
      name: "alhawia",
      script: "server.js",
      cwd: __dirname,
     // instances: Number(process.env.PM2_INSTANCES || 2),
      instances: 1,
      exec_mode: "cluster",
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
        UWS_ENABLED: "0",
        UWS_PORT: 9443,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379",
        DDOS_GUARD_ENABLED: "1"
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3002,
        UWS_ENABLED: "0",
        UWS_PORT: 9443,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379",
        DDOS_GUARD_ENABLED: "1"
      },
      env_uws_staging: {
        NODE_ENV: "production",
        PORT: 3002,
        UWS_ENABLED: "1",
        UWS_PORT: 9443,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379",
        DDOS_GUARD_ENABLED: "1"
      },
      env_loadtest: {
        NODE_ENV: "production",
        PORT: 3002,
        UWS_ENABLED: "0",
        UWS_PORT: 9443,
        SOCKET_REDIS_ENABLED: "1",
        REDIS_URL: "redis://127.0.0.1:6379",
        DDOS_GUARD_ENABLED: "0"
      }
    }
  ]
};
