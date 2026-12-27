#!/usr/bin/env python3
# Resumo do pente-fino de carona (/tmp/carona/*.json): junta os achados de todos os roteiros, um por peça.
import json, glob, collections, sys
c = {}; est = 0; arq = sorted(glob.glob('/tmp/carona/*.json'))
for f in arq:
    d = json.load(open(f)); est += d['estados']; n = f.split('/')[-1][:-5]
    for k, v in d['erros'].items():
        x = c.setdefault(k, {'n': 0, 'v': v['v'], 'em': []}); x['n'] += 1; x['em'].append(f"{n}-{v['foto']}")
        if isinstance(v['v'], dict) and v['v'].get('k', 9) < (x['v'] or {}).get('k', 9): x['v'] = v['v']
print(len(arq), 'roteiros;', est, 'telas vistas;', len(c), 'achados')
lim = float(sys.argv[1]) if len(sys.argv) > 1 else 4.5
for k, x in sorted(c.items(), key=lambda z: (z[0].split()[0], z[1]['v'].get('k', 0) if isinstance(z[1]['v'], dict) else 0)):
    if k.startswith('LETRA') and x['v']['k'] >= lim: continue
    v = f"{x['v']['k']} {x['v']['px']}px “{x['v']['tx'][:40]}”" if isinstance(x['v'], dict) else str(x['v'])[:80]
    print(x['n'], k[:120], '|', v, '|', ' '.join(x['em'][:2]))
