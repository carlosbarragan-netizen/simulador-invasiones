import sys,os
R='/home/claude/test/'
SUF=os.environ.get('SUF','')
def build(chapter,out,title,ship=True):
    out=out.replace('.html',SUF+'.html')
    sh=open(R+'shell2.html').read().replace('/*TITLE*/',title)
    parts={'/*CORE*/':open(R+'core.js').read(),'/*ROD*/':open(R+'rod.js').read(),'/*SHIP*/':open(R+'ship.js').read() if ship else 'const SHIP=null;',
           '/*HEAD*/':open(R+'ct_head.js').read(),'/*MID*/':open(R+'ct_mid.js').read(),'/*CHAPTER*/':open(R+chapter).read().replace('/*FWORLD*/',open(R+'fw_world.js').read()).replace('/*FPEOPLE*/',open(R+'fw_people.js').read()),'/*BOTTOM*/':open(R+'cb_grp.js').read()+open(R+'cb.js').read()+open(R+'cb_vr.js').read()}
    for k,v in parts.items(): sh=sh.replace(k,v)
    if SUF:
        for nm in ['riachuelo3d','sobremonte3d']: sh=sh.replace("href:'"+nm+".html'","href:'"+nm+SUF+".html'")
    open('/home/claude/simulador-invasiones/'+out,'w').write(sh)
import os
build('ch_quilmes.js','desembarco3d.html','El desembarco en Quilmes · 1806')
if os.path.exists(R+'ch_riachuelo.js'): build('ch_riachuelo.js','riachuelo3d.html','Hacia el Riachuelo · 1806',ship=True)
build('ch_sobremonte.js','sobremonte3d.html','El virrey deja el Fuerte · 1806',ship=False)
print('ok')
