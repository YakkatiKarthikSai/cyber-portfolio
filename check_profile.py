from PIL import Image
from urllib.request import urlopen
import os

path = 'public/profile.jpg'
print('exists', os.path.exists(path))
print('size', os.path.getsize(path) if os.path.exists(path) else None)
if os.path.exists(path):
    im = Image.open(path)
    print('format', im.format)
    print('size2', im.size)
    print('mode', im.mode)
    try:
        im.verify()
        print('verify ok')
    except Exception as e:
        print('verify failed', type(e).__name__, e)

for url in [
    'http://localhost:3000/profile.jpg',
    'http://localhost:3000/_next/image?url=%2Fprofile.jpg&w=256&q=75',
    'http://localhost:3000/_next/image?url=%2Fprofile.jpg&w=3840&q=75',
]:
    try:
        resp = urlopen(url)
        data = resp.read()
        print('URL', url)
        print(' status', resp.status)
        print(' content-type', resp.getheader('Content-Type'))
        print(' length', len(data))
    except Exception as e:
        print('URL', url, 'ERROR', e)
