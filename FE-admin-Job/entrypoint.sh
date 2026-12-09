#!/bin/sh
set -e

envsubst '${BACKEND_URL} ${NEXTJS_URL}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf

exec nginx -g 'daemon off;'
