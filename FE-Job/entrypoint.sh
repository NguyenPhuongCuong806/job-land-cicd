#!/bin/sh
set -e

find /app/.next -type f -name "*.js" -exec sed -i \
  -e "s|__NEXT_PUBLIC_BACKEND_URL__|${NEXT_PUBLIC_BACKEND_URL}|g" \
  -e "s|__NEXT_PUBLIC_FE_EMPLOYEE__|${NEXT_PUBLIC_FE_EMPLOYEE}|g" \
  {} \;

exec node server.js
