import os
from openai import OpenAI

client = OpenAI(
    base_url="https://vectoree.ai/api/v1",
    api_key=os.environ["VECTOREE_API_KEY"],
    max_retries=0,
)
model = os.environ["VECTOREE_VISION_MODEL"]
prompt = (
    "Read the three upright screens on the circuit board from left to right. "
    "Copy the English label below each icon only if every letter is clearly visible. "
    "If any letter is hidden, missing or blurry, write [unreadable]. "
    "Do not infer words from icons or prior knowledge. "
    "Return one line with three results separated by |."
)
urls = [os.environ["FRAME_A_URL"], os.environ["FRAME_B_URL"]]
if urls[0] == urls[1] or not all(u.startswith("https://") for u in urls):
    raise ValueError("Provide two different HTTPS URLs, one per image.")

for label, url in zip(("A", "B"), urls):
    result = client.chat.completions.create(
        model=model,
        messages=[{"role": "user", "content": [
            {"type": "text", "text": prompt},
            {"type": "image_url", "image_url": {"url": url}},
        ]}],
    )
    print(label, result.choices[0].message.content)
    print("request:", result.id, "usage:", result.usage)
