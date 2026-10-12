set -eu
for path in / /shop /contact /about /robots.txt /sitemap.xml /api/products; do
  printf '%s ' "$path"
  curl -s -o /dev/null -w '%{http_code}\n' "https://vaylencommerce.com$path"
done
for agent in Googlebot GPTBot ClaudeBot; do
  printf '%s ' "$agent"
  curl -s -A "$agent" -o /dev/null -w '%{http_code}\n' https://vaylencommerce.com/
done
curl -s https://vaylencommerce.com/robots.txt
curl -sI http://vaylencommerce.com/ | head -5
curl -sI https://www.vaylencommerce.com/ | head -5
systemctl is-active nginx qelora trevonmerchants vaylencommerce
