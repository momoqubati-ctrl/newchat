# uWebSockets.js staging runbook

This setup is disabled by default. Production keeps the current Node HTTP
Socket.IO transport unless `UWS_ENABLED=1` is explicitly set.

## Enable on staging

1. Install the native transport dependency:

   ```bash
   npm install uNetworking/uWebSockets.js#v20.64.0
   ```

2. Start PM2 with the staging environment:

   ```bash
   pm2 restart alhawia --env uws_staging --update-env
   pm2 logs alhawia
   ```

3. Confirm the log contains:

   ```text
   [uWS] uWebSockets.js is ACTIVE on port 9443
   [uWS] Socket.IO is running on the uWebSockets.js transport.
   ```

4. In the staging Nginx site only, replace the `/socket.io/` location with
   the snippet from `nginx-uws.conf`, then reload Nginx:

   ```bash
   nginx -t
   systemctl reload nginx
   ```

## Roll back

1. Restore the `/socket.io/` location to:

   ```nginx
   proxy_pass http://alhawia_upstream;
   ```

2. Restart the app with the normal environment:

   ```bash
   pm2 restart alhawia --env production --update-env
   ```

## Checks

- Login and reconnect from desktop and mobile.
- Join rooms and send room/private messages.
- Verify bot messages still arrive.
- Watch PM2 logs for disconnect loops or port `9443` listen failures.
- Compare CPU, memory, latency, and disconnect rate against the normal transport.
