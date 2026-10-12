set -eu
release=/var/www/vaylencommerce/releases/20260928-payments
previous=$(readlink -f /var/www/vaylencommerce/current)
test ! -e "$release"
backup=/var/backups/vaylencommerce/payments-20260928
install -d -m 700 "$backup"
cp -a /etc/nginx/conf.d/vaylencommerce.conf /etc/systemd/system/vaylencommerce.service "$backup/"
if [ -d /etc/systemd/system/vaylencommerce.service.d ]; then cp -a /etc/systemd/system/vaylencommerce.service.d "$backup/"; fi
install -d -m 755 "$release"
tar -xzf /tmp/vaylen-payments.tar.gz -C "$release"
chown -R vaylen:vaylen "$release"
chmod -R o-rwx "$release"
chmod 755 "$release"
install -d /etc/systemd/system/vaylencommerce.service.d
install -m 644 /tmp/payments-override.conf /etc/systemd/system/vaylencommerce.service.d/payments.conf
install -m 644 /tmp/payment-worker.py /opt/vaylen/payment-worker.py
install -m 644 /tmp/vaylen-payments.service /etc/systemd/system/vaylen-payments.service
install -m 644 /tmp/vaylen-payments.timer /etc/systemd/system/vaylen-payments.timer
ln -s "$release" /var/www/vaylencommerce/current-next
mv -Tf /var/www/vaylencommerce/current-next /var/www/vaylencommerce/current
systemctl daemon-reload
systemctl restart vaylencommerce
healthy=false
for attempt in 1 2 3 4 5 6; do
  if curl --fail -s http://127.0.0.1:3208/api/health >/dev/null; then healthy=true; break; fi
  sleep 2
done
if [ "$healthy" != true ]; then
  ln -s "$previous" /var/www/vaylencommerce/current-rollback
  mv -Tf /var/www/vaylencommerce/current-rollback /var/www/vaylencommerce/current
  systemctl restart vaylencommerce
  echo 'Health failed; previous release restored'
  exit 1
fi
systemctl enable --now vaylen-payments.timer
systemctl is-active vaylencommerce
curl -s http://127.0.0.1:3208/api/health
