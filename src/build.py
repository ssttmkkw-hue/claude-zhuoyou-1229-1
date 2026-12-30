# 把 src 里的几段拼成根目录的 index.html：python3 src/build.py
import base64,os,re
here=os.path.dirname(os.path.abspath(__file__))
rd=lambda n:open(os.path.join(here,n),encoding='utf-8').read()
b64=lambda m:base64.b64encode(open(os.path.join(here,'fonts',m[1]),'rb').read()).decode()
out=re.sub(r'\{\{([\w.]+\.woff2)\}\}',b64,rd('top.html'))+'<script>\n{\n'+''.join(rd(f) for f in ['game.js','room.js','net.js','ws.js','render.js','full.js','boot.js'])+'}\n</script>\n</body>\n</html>\n'
open(os.path.join(here,'..','index.html'),'w',encoding='utf-8').write(out)
print(len(out))
