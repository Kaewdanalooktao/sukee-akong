"""รวมไฟล์ใน src/ เป็น index.html ไฟล์เดียว: python3 build.py"""
import base64, pathlib
root = pathlib.Path(__file__).parent
r = lambda f: (root / 'src' / f).read_text(encoding='utf-8')
logo = base64.b64encode((root / 'src/logo.webp').read_bytes()).decode()
js = ''.join(r(f + '.js') for f in ['app', 'cloud', 'music', 'food', 'food2', 'food3', 'thumb', 'nature', 'city', 'mood', 'world', 'kitchen', 'backroom', 'jobs', 'jobs2', 'globe', 'sig', 'local', 'rail', 'market', 'grow', 'mini', 'role', 'trash', 'event', 'cust', 'hub', 'dapp', 'shop', 'bar', 'cash', 'member', 'game'])
html = f"""{r('head.html')}
<script src="config.js"></script>
<script>if(window.SUKEE_CONFIG&&SUKEE_CONFIG.supabaseUrl)document.write('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js"><\\/script>')</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
{{
const LOGO='data:image/webp;base64,{logo}';
{js}}}
</script>
</body>
</html>
"""
(root / 'index.html').write_text(html, encoding='utf-8')
print('index.html', len(html))
