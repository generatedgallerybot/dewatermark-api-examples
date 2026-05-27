import os
import requests

api_key = os.environ.get("DEWATERMARK_API_KEY")
image = os.environ.get("IMAGE_URL")
mask = os.environ.get("MASK_URL")

if not api_key or not image or not mask:
    raise SystemExit("Set DEWATERMARK_API_KEY, IMAGE_URL, and MASK_URL first.")

response = requests.post(
    "https://dewatermark.com/api/v1/remove",
    headers={
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
    },
    json={"image": image, "mask": mask},
    timeout=120,
)

payload = response.json()
response.raise_for_status()
print(payload["result"])
