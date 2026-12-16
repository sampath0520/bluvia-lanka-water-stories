#!/usr/bin/env bash
# Pulls the site from GitHub, builds it and (re)deploys it on the VPS.
# First run:  bash deploy-from-git.sh      Later updates: run the same command again.
set -euo pipefail
REPO=https://github.com/sampath0520/bluvia-lanka-water-stories.git
SRC=/opt/naturallanka-src
APP_DIR=/var/www/naturallanka
PORT=3100
DOMAIN=naturallanka.lk

# Tools
apt-get update -y && apt-get install -y git curl
if ! command -v node >/dev/null || [ "$(node -p 'process.versions.node.split(".")[0]')" -lt 20 ]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y nodejs
fi
command -v nginx >/dev/null || apt-get install -y nginx
command -v bun >/dev/null || npm install -g bun

# Get / update source
if [ -d "$SRC/.git" ]; then git -C "$SRC" pull --ff-only; else git clone --depth 1 "$REPO" "$SRC"; fi

# Build (Node server target)
cd "$SRC"
bun install --frozen-lockfile || bun install
NITRO_PRESET=node-server bun run build

# Install build
mkdir -p "$APP_DIR"
rm -rf "$APP_DIR/.output"
cp -r "$SRC/.output" "$APP_DIR/.output"
chown -R www-data:www-data "$APP_DIR"

# systemd service
cat > /etc/systemd/system/naturallanka.service <<UNIT
[Unit]
Description=Natural Lanka website
After=network.target
[Service]
User=www-data
WorkingDirectory=$APP_DIR
Environment=PORT=$PORT
Environment=HOST=127.0.0.1
ExecStart=$(command -v node) $APP_DIR/.output/server/index.mjs
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable naturallanka
systemctl restart naturallanka

# nginx server block (leaves the existing admin site untouched)
cat > /etc/nginx/sites-available/naturallanka <<NGINX
server {
    listen 80;
    server_name $DOMAIN www.$DOMAIN;
    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX
ln -sf /etc/nginx/sites-available/naturallanka /etc/nginx/sites-enabled/naturallanka
nginx -t && systemctl reload nginx

echo "Done. Test: curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: $DOMAIN' http://127.0.0.1/"
echo "HTTPS (after DNS is live): apt-get install -y certbot python3-certbot-nginx && certbot --nginx -d $DOMAIN -d www.$DOMAIN"
