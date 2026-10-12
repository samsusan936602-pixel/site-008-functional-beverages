set -eu
release=/var/www/vaylencommerce/releases/20260928-signature-fix
previous=$(readlink -f /var/www/vaylencommerce/current)
client_ip=${SSH_CONNECTION%% *}
cleanup(){
 iptables -D INPUT -p tcp --dport 22 -m conntrack --ctstate NEW -j VAYLEN_SIG_FIX 2>/dev/null || true
 iptables -F VAYLEN_SIG_FIX 2>/dev/null || true
 iptables -X VAYLEN_SIG_FIX 2>/dev/null || true
}
trap cleanup EXIT
iptables -N VAYLEN_SIG_FIX
iptables -A VAYLEN_SIG_FIX -s "$client_ip" -j RETURN
iptables -A VAYLEN_SIG_FIX -j DROP
iptables -I INPUT 1 -p tcp --dport 22 -m conntrack --ctstate NEW -j VAYLEN_SIG_FIX
test ! -e "$release"
install -d -m 755 "$release"
cp -a "$previous/node_modules" "$release/"
tar -xzf /tmp/vaylen-signature-app.tar.gz -C "$release"
chown -R vaylen:vaylen "$release"
chmod -R o-rwx "$release"
chmod 755 "$release"
ln -s "$release" /var/www/vaylencommerce/current-next
mv -Tf /var/www/vaylencommerce/current-next /var/www/vaylencommerce/current
systemctl restart vaylencommerce
healthy=false
for attempt in 1 2 3 4 5; do
 if curl --fail -s http://127.0.0.1:3208/api/health >/dev/null; then healthy=true; break; fi
 sleep 2
done
if [ "$healthy" != true ]; then
 ln -s "$previous" /var/www/vaylencommerce/current-rollback
 mv -Tf /var/www/vaylencommerce/current-rollback /var/www/vaylencommerce/current
 systemctl restart vaylencommerce
 exit 1
fi
systemctl is-active vaylencommerce
