set -eu
install -d -o vaylen -g vaylen -m 750 /var/www/vaylencommerce/build-20260928
tar -xzf /tmp/vaylen-payment-source.tar.gz -C /var/www/vaylencommerce/build-20260928
chown -R vaylen:vaylen /var/www/vaylencommerce/build-20260928
systemd-run --unit=vaylen-build-20260928 --property=User=vaylen --property=Group=vaylen --property=MemoryMax=1100M --property=CPUQuota=90% --property=WorkingDirectory=/var/www/vaylencommerce/build-20260928 --setenv=PATH=/opt/vaylen/node-v22.23.2-linux-x64/bin:/usr/bin:/bin --setenv=NODE_OPTIONS=--max-old-space-size=768 --setenv=NEXT_TELEMETRY_DISABLED=1 /bin/bash -c 'npm ci --no-audit --no-fund && npm run build'
