# Builds units.json from source.json — the units of the Destebaşı price lists as they were collected for the first portal
# (Excel price list 2026 on the developer's Drive, updated 14.10.2026). Run: python3 make_units.py && python3 build_data.py
import json,os,re
here=os.path.dirname(os.path.abspath(__file__))
D=json.load(open(os.path.join(here,'source.json')))
UPD=D['company']['updated']
ST={'available':'a','sold':'s','soon':'n','reserved':'r'}
TYPES={
 'c2':{'2+1 · type 1':('21a','2+1'),'2+1 · type 2':('21b','2+1'),'3+1':('31','3+1'),'3+1 penthouse':('p31','3+1')},
 'c1':{'2+1':('21','2+1'),'3+1':('31','3+1'),'2+1 penthouse':('p21','2+1'),'3+1 penthouse':('p31','3+1')},
 'vel':{'3+1 villa':('v31','3+1'),'2+1 apartment':('a21','2+1'),'1+1 penthouse':('p11','1+1')},
}
nums=lambda s:[float(x) for x in re.findall(r'\d+(?:\.\d+)?',s or '')]
out={}
for p in D['projects']:
    L=[]
    for u in p['units']:
        r={'id':u['id']}
        if u['kind']=='plot':
            r.update(t='pl',rooms='Участок')
            if u.get('area'): r['plot']=u['area']
        else:
            t,rooms=TYPES[p['id']][u['type']]
            r.update(t=t,rooms=rooms)
            if u.get('block'): r['blk']=u['block']
            if u['kind']=='villa': r['floor']='Отдельная вилла'; r['label']='Вилла '+u['id'][1:]
            else: r['floor']=('%d этаж'%u['floor']) if u.get('floor') else ''
            r['gross']=u['area']
            n=nums(u.get('out')); o=(u.get('out') or '').lower()
            if 'roof' in o and 'full roof' not in o and '+' in o: r['ter'],r['roof']=n[0],n[1]
            elif 'full roof' in o: r['ter'],r['roof']=n[0],n[1]
            elif 'garden' in o: r['ter'],r['garden']=n[0],n[1]
            elif 'roof' in o: r['roof']=n[0]
            elif n: r['ter']=n[0]
            if u.get('land'): r['plot']=u['land']
            if u.get('view'): r['view']={'Green area':'На зелёную зону','Pool view':'На бассейн'}[u['view']]
        if u.get('price'): r['price']=round(u['price'])
        r['st']=ST[u['status']]; r['upd']=UPD
        L.append(r)
    out[p['id']]=L
json.dump(out,open(os.path.join(here,'units.json'),'w'),ensure_ascii=False,indent=0)
print({k:len(v) for k,v in out.items()})
