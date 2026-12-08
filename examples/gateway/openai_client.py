# Call Models Through the Vectoree Gateway
# https://blog.vectoree.ai/posts/call-models-through-vectoree-gateway/
#
# sk-ve-v1-your-key is a placeholder. Replace it from .vectoree/ after
# `npx @vectoree/cli link`. Keep the key on the server.
# Do not use NEXT_PUBLIC_ and do not ship it in a browser bundle.

from openai import OpenAI

client = OpenAI(
    base_url="https://vectoree.ai/api/v1",
    api_key="sk-ve-v1-your-key",
)

resp = client.chat.completions.create(
    model="vectoree/auto",
    messages=[{"role": "user", "content": "Hello"}],
)
print(resp.choices[0].message.content)
