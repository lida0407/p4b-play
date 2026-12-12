"""One-time vendor step. Runtime never calls the web."""
from fontTools.ttLib import TTFont
from fontTools import subset
import subprocess, re, io, pathlib
def get(url):
    return subprocess.check_output(['curl','-fsSL','--retry','2','--max-time','35',url])
for name,query in [('Fraunces','Fraunces:opsz,wght@72,600'),('Nunito','Nunito:wght@400..900')]:
    css=get('https://fonts.googleapis.com/css2?family='+query+'&display=swap').decode()
    url=re.search(r'url\((.+?)\)',css).group(1)
    if name=='Nunito': url='https://raw.githubusercontent.com/google/fonts/main/ofl/nunito/Nunito%5Bwght%5D.ttf'
    font=TTFont(io.BytesIO(get(url)))
    print(name, url, 'fvar' in font, [item for item in [0x142,0x141,0x17a] if item in font.getBestCmap()])
    ss=subset.Subsetter()
    ss.populate(unicodes=set(range(32,0x250))|set(range(0x2000,0x2070))|{0x20ac})
    ss.subset(font)
    font.flavor='woff2'
    font.save('fonts/'+name+'.woff2')
    pathlib.Path('fonts/OFL-'+name+'.txt').write_bytes(get('https://raw.githubusercontent.com/google/fonts/main/ofl/'+name.lower()+'/OFL.txt'))
