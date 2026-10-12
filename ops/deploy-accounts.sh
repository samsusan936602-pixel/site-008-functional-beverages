set -eu
release=/var/www/vaylencommerce/releases/20260914-02
previous=$(readlink -f /var/www/vaylencommerce/current)
test ! -e "$release"
install -d -m 755 "$release"
tar -xzf /tmp/vaylen-accounts.tar.gz -C "$release"
chown -R vaylen:vaylen "$release"
chmod -R o-rwx "$release"
chmod 755 "$release"
ln -s "$release" /var/www/vaylencommerce/current-next
mv -Tf /var/www/vaylencommerce/current-next /var/www/vaylencommerce/current
systemctl restart vaylencommerce
healthy=false
for attempt in 1 2 3 4 5; do
  if curl --fail -s http://127.0.0.1:3208/login >/dev/null; then healthy=true; break; fi
  sleep 2
done
if [ "$healthy" != true ]; then
  ln -s "$previous" /var/www/vaylencommerce/current-rollback
  mv -Tf /var/www/vaylencommerce/current-rollback /var/www/vaylencommerce/current
  systemctl restart vaylencommerce
  echo 'Deployment unhealthy; restored previous release'
  exit 1
fi
systemctl is-active vaylencommerce
curl -sI https://vaylencommerce.com/login | head -8
