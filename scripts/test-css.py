import urllib.request
import re

try:
    resp = urllib.request.urlopen('http://localhost:3000')
    html = resp.read().decode('utf-8')
    print('HTML length:', len(html))
    css_links = re.findall(r'href="(/_next/static/css/[^"]+)"', html)
    print('CSS links found:', css_links)
    for css in css_links:
        try:
            c_resp = urllib.request.urlopen('http://localhost:3000' + css)
            print(f'{css} -> Status: {c_resp.status}, Content-Type: {c_resp.headers.get("Content-Type")}')
        except Exception as e:
            print(f'{css} -> ERROR: {e}')
except Exception as e:
    print('Error loading home:', e)
