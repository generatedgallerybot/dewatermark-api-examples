const apiKey = process.env.DEWATERMARK_API_KEY;
const image = process.env.IMAGE_URL;
const mask = process.env.MASK_URL;

if (!apiKey || !image || !mask) {
  throw new Error("Set DEWATERMARK_API_KEY, IMAGE_URL, and MASK_URL first.");
}

const response = await fetch("https://dewatermark.com/api/v1/remove", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ image, mask }),
});

const data = await response.json();

if (!response.ok) {
  throw new Error(`DeWatermark API error ${response.status}: ${JSON.stringify(data)}`);
}

console.log(data.result);
