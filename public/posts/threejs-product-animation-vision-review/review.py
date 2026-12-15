import os
from openai import OpenAI

client = OpenAI(
    base_url="https://vectoree.ai/api/v1",
    api_key=os.environ["VECTOREE_API_KEY"],
    max_retries=0,
)
model = os.environ["VECTOREE_VISION_MODEL"]
prompt = (
    "只看电路板上从左到右排列的三块竖屏。逐块抄录图标下方的英文标签。"
    "只有全部字母都清楚可见时，才输出原文；被挡住、缺字或模糊时写 [不可读]。"
    "不要根据图标或常识补字。只输出一行，用 | 分隔三个结果。"
)
urls = [os.environ["FRAME_A_URL"], os.environ["FRAME_B_URL"]]
if urls[0] == urls[1] or not all(u.startswith("https://") for u in urls):
    raise ValueError("请提供两个不同的 HTTPS 单图地址")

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
