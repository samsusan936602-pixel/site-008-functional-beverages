set -eu
install -d -m 755 /var/www/vaylencommerce/acme /var/www/vaylencommerce/releases /var/backups/vaylencommerce
if ! id vaylen >/dev/null 2>&1; then useradd --system --home /var/www/vaylencommerce --shell /sbin/nologin vaylen; fi
cp -a /etc/nginx/conf.d /var/backups/vaylencommerce/nginx-before-20260914
cat > /etc/nginx/conf.d/vaylencommerce.conf <<'NGINX'
server {
    listen 80;
    server_name vaylencommerce.com www.vaylencommerce.com;
    location /.well-known/acme-challenge/ { root /var/www/vaylencommerce/acme; }
    location / { add_header Retry-After 600 always; return 503; }
}
NGINX
nginx -t
systemctl reload nginx
