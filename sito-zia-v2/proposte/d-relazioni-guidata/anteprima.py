# Crea la copia in un solo file, da aprire con doppio clic: python3 anteprima.py percorso/home.html
import re,base64,sys,os
b=lambda p,m:f"data:{m};base64,"+base64.b64encode(open(p,'rb').read()).decode()
t=open('index.html').read(); c=open('stile.css').read(); j=open('sito.js').read()
c=re.sub(r"url\((font/[^)]+)\)",lambda m:f"url({b(m[1],'font/woff2')})",c)
c+="\n.avviso-copia{position:fixed;left:50%;bottom:calc(var(--barra) + 1rem);transform:translateX(-50%);z-index:30;width:max-content;max-width:calc(100% - 2rem);padding:.8rem 1.1rem;background:var(--burro);color:var(--verde);border:2px solid var(--verde);border-radius:.75rem;font:560 1rem/1.35 var(--titoli)}.avviso-copia:empty{display:none}\n"
j+="""
/* Solo in questa copia: le pagine interne non ci sono */
(function(){var n=document.querySelector('.avviso-copia'),t;document.querySelectorAll('[data-interna]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();n.textContent='Questa pagina non è inclusa nell’anteprima della home.';clearTimeout(t);t=setTimeout(function(){n.textContent=''},3500)})})})();
"""
t=re.sub(r'<link rel="preload"[^>]*>\n','',t)
t=t.replace('href="favicon.svg"',f'href="{b("favicon.svg","image/svg+xml")}"')
t=t.replace('<link rel="stylesheet" href="stile.css">',lambda:0) if 0 else t.replace('<link rel="stylesheet" href="stile.css">','<style>\n'+c+'</style>')
t=t.replace('<script src="sito.js" defer></script>\n','')
def pic(m):
    img=re.search(r'<img[^>]*>',m[0])[0]; src=re.search(r' src="([^"]+)\.jpg"',img)[1]
    img=re.sub(r' (srcset|sizes)="[^"]*"','',img)
    return re.sub(r' src="[^"]+"',lambda _:f' src="{b(src+".webp","image/webp")}"',img,count=1)
# il contenitore <picture> resta, serve allo stile
t=re.sub(r'<picture>.*?</picture>',lambda m:'<picture>'+pic(m)+'</picture>',t,flags=re.S)
t=re.sub(r'href="\.\./\.\./[^"]*"','href="#pagina-interna" data-interna',t)
t=t.replace('href="./"','href="#"')
t=t.replace('</body>','<div class="avviso-copia" role="status"></div>\n<script>\n'+j+'</script>\n</body>')
assert '../' not in re.sub(r'data:[^"\)]+','',t)
open(sys.argv[1],'w').write(t); print(os.path.getsize(sys.argv[1])//1024,'KB')
