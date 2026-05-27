#!/usr/bin/env bash
set -euo pipefail

: "${DEWATERMARK_API_KEY:?Set DEWATERMARK_API_KEY first}"
: "${IMAGE_URL:?Set IMAGE_URL to the image URL}"
: "${MASK_URL:?Set MASK_URL to the mask URL}"

curl -X POST "https://dewatermark.com/api/v1/remove" \
  -H "Authorization: Bearer ${DEWATERMARK_API_KEY}" \
  -H "Content-Type: application/json" \
  -d "{\"image\":\"${IMAGE_URL}\",\"mask\":\"${MASK_URL}\"}"
