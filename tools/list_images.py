import json
import sys

sys.stdout.reconfigure(encoding="utf-8")
d = json.load(open("E:/python/iceland-winter/tools/images.json", encoding="utf-8"))
for k, v in d.items():
    title = str(v.get("title"))[:72]
    img = str(v.get("image"))[:55]
    print(f"{k:>18} | {title:<72} | {img}")
