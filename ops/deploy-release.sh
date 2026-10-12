set -eu
release=/var/www/vaylencommerce/releases/20260914-01
if [ -e "$release" ]; then echo 'Release already exists; refusing overwrite'; exit 1; fi
install -d -m 755 "$release"
tar -xzf /tmp/vaylen-release.tar.gz -C "$release"
chown -R vaylen:vaylen "$release"
chmod -R o-rwx "$release"
chmod 755 /var/www/vaylencommerce /var/www/vaylencommerce/releases "$release"
ln -s "$release" /var/www/vaylencommerce/current
install -m 644 /tmp/vaylencommerce.service /etc/systemd/system/vaylencommerce.service
systemctl daemon-reload
systemctl enable --now vaylencommerce
for attempt in 1 2 3 4 5; do
  if curl --fail -s http://127.0.0.1:3208/ >/dev/null; then break; fi
  sleep 2
done
curl --fail -s http://127.0.0.1:3208/ >/dev/null
install -m 644 /tmp/vaylencommerce.conf /etc/nginx/conf.d/vaylencommerce.conf
nginx -t
systemctl reload nginx
systemctl is-active vaylencommerce
curl --fail -s --resolve vaylencommerce.com:443:127.0.0.1 https://vaylencommerce.com/ >/dev/null
