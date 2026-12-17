import numpy as np, math, json
rng=np.random.default_rng(7)
LV=['A1','A2','B1','B2','C1','C2']
# grammar item deltas (difficulty shift in CEFR units, + = harder), index = item number 1..72
d_before={1:-.4,2:-.3,3:-.3,4:-.1,5:-.1,6:-.3,7:.2,8:-.1,9:-.4,10:.2,11:-.2,12:.5,
13:0,14:-.5,15:.2,16:-.2,17:-.5,18:0,19:-.1,20:.1,21:.6,22:-.2,23:.2,24:.2,
25:.2,26:-.8,27:-.1,28:-.8,29:0,30:.3,31:.1,32:-.2,33:.4,34:-.1,35:.5,36:0,
37:.3,38:-.1,39:-.1,40:.2,41:0,42:-.7,43:-.9,44:-.1,45:-.4,46:.4,47:-.1,48:-.1,
49:0,50:.2,51:-.3,52:-.1,53:0,54:-.9,55:.1,56:0,57:.4,58:0,59:-.2,60:.2,
61:-.8,62:.2,63:-.8,64:.3,65:.7,66:-.9,67:-.3,68:.2,69:.3,70:.5,71:.5,72:.1}
d_after=dict(d_before)
d_after.update({10:-.1,21:-.4,26:.1,28:0,30:-.1,42:.2,43:.1,54:-.3,60:.1,61:0,63:.2})
low_slope={35,44,57,59,62,63,64,65,66,67,69,70,71,56,30,40}
groups={'inv':[49,52,53,56,58,61,68],'subj':[50,60,69,70],'lex':[35,44,57,59,62,63,64,65,66,67,71],'art':[7,15]}
groups_after={'inv':[49,52,53,56,58,68],'subj':[50,69,70],'lex':[35,44,57,59,62,64,65,66,67,71],'art':[7]}
# listening: item delta, guess
dl={1:0,2:.1,3:.2,4:-.2,5:-.1, 6:0,7:0,8:-.2,9:-.3,10:.3, 11:-.2,12:0,13:.3,14:-.6,15:-.1,
16:0,17:-.2,18:-.5,19:.4,20:-.1, 21:.1,22:0,23:.2,24:.1,25:-.3, 26:.2,27:.2,28:.1,29:.3,30:.3}
gl={'A1':.25,'A2':.25,'B1':.3,'B2':.35,'C1':.4,'C2':.45}
dl_after=dict(dl)  # after: rewrite C1/C2 distractors (guess down), items 14,18 relabel
gl_after={'A1':.25,'A2':.25,'B1':.28,'B2':.28,'C1':.3,'C2':.3}
def sig(x): return 1/(1+np.exp(-x))
def pitem(theta,lvl,delta,slope,g,slip):
    b=lvl-0.5+delta
    p=g+(1-g)*sig(slope*(theta-b))
    return p*(1-slip)+ (1-p)*0 if False else p*(1-slip)+ (slip*g)
def gram_probs(theta,d,gdict,slip,eff,g=.2):
    # theta array (n,), eff dict group->(n,) shift; returns (n,72)
    out=np.zeros((len(theta),72))
    for i in range(1,73):
        lvl=(i-1)//12+1
        sh=0
        for gname,items in gdict.items():
            if i in items: sh=sh+eff[gname]
        slope=1.5 if i in low_slope else 2.2
        out[:,i-1]=pitem(theta+sh,lvl,d[i],slope,g,slip)
    return out
def listen_probs(theta,d,gd,slip):
    out=np.zeros((len(theta),30))
    for i in range(1,31):
        lvl=(i-1)//5+1
        out[:,i-1]=pitem(theta-0.3,lvl,d[i],2.0,gd[LV[lvl-1]],slip)
    return out
def simulate(theta,n,d,gdict,slip,need=9,per=12,probs_fn=None):
    th=np.full(n,theta) if np.isscalar(theta) else theta
    eff={g:rng.normal(0,.35,n) for g in ['inv','subj','lex','art']}
    P=gram_probs(th,d,gdict,slip,eff)
    X=rng.random(P.shape)<P
    sc=X.reshape(n,6,12).sum(2)
    return sc,P
def place(sc,need):
    n=len(sc); known=np.zeros(n,int)  # 0 = zero
    alive=np.ones(n,bool)
    for l in range(6):
        ok=alive&(sc[:,l]>=need); known[ok]=l+1; alive=ok
    return known
def run(label,d,gdict,slip,need):
    res={}
    for X in range(1,7):
        for name,off in (('strong',.35),('average',0),('weak',-.35)):
            sc,P=simulate(float(X+off),20000,d,gdict,slip)
            k=place(sc,need)
            exp=P.reshape(-1,6,12).sum(2).mean(0)
            res[(X,name)]=dict(exp=exp,under=(k<X).mean(),exact=(k==X).mean(),over=(k>X).mean(),dist=np.bincount(k,minlength=7)/len(k))
    # population: uniform level, theta ~ U[X-.5,X+.5), truth = X ; known==X correct, +-1 tolerance too
    pop={}
    for X in range(1,7):
        th=rng.uniform(X-.5,X+.5,20000)
        sc,P=simulate(th,20000,d,gdict,slip)
        k=place(sc,need)
        pop[X]=dict(exact=(k==X).mean(),within1=(abs(k-X)<=1).mean(),under=(k<X).mean(),over=(k>X).mean(),
          under2=(k<=X-2).mean())
    return res,pop
import sys
def show(title,res,pop):
    print('==',title)
    for X in range(1,7):
        for name in ('strong','average','weak'):
            r=res[(X,name)]
            print(LV[X-1],name.ljust(7),'E[score by test level]',' '.join(f'{e:4.1f}' for e in r['exp']),'| placed=X %.2f under %.2f over %.2f'%(r['exact'],r['under'],r['over']))
    for X in range(1,7):
        p=pop[X]; print(LV[X-1],'population(U[X-.5,X+.5]) exact %.2f within1 %.2f under %.2f over %.2f under2+ %.3f'%(p['exact'],p['within1'],p['under'],p['over'],p['under2']))
    print('mean exact',np.mean([pop[x]['exact'] for x in pop]),'mean under',np.mean([pop[x]['under'] for x in pop]),'mean over',np.mean([pop[x]['over'] for x in pop]))
out={}
for title,d,gd,slip,need in (('BEFORE need9 slip3%',d_before,groups,.03,9),('BEFORE need8',d_before,groups,.03,8),('AFTER items need9',d_after,groups_after,.03,9),('AFTER items need8',d_after,groups_after,.03,8),('AFTER items need8 slip8%',d_after,groups_after,.08,8),('BEFORE need9 slip8%',d_before,groups,.08,9)):
    r,p=run(title,d,gd,slip,need); show(title,r,p)
# complaint: A2/B1 average -> placed zero (study A1)
for title,d,gd,need in (('before',d_before,groups,9),('after',d_after,groups_after,8)):
    for slip in (.03,.08,.15):
        row=[]
        for X in (2,3):
            sc,P=simulate(float(X),30000,d,gd,slip); k=place(sc,need); row.append((k==0).mean())
        print('complaint',title,'slip',slip,'P(placed study A1 | avg A2, avg B1)=%.3f %.3f'%tuple(row))
# listening
def lsim(theta,n,d,gd,slip,need=4):
    th=np.full(n,theta); P=listen_probs(th,d,gd,slip); X=rng.random(P.shape)<P
    sc=X.reshape(n,6,5).sum(2); return sc,P
def lres(title,d,gd,slip,need):
    print('==LISTEN',title)
    for X in range(1,7):
        row=[]
        for off in (.35,0,-.35):
            sc,P=lsim(X+off,20000,d,gd,slip); k=place(sc,need)
            row.append('E=%.1f exact %.2f under %.2f over %.2f'%(P.reshape(-1,6,5).sum(2).mean(0)[X-1],(k==X).mean(),(k<X).mean(),(k>X).mean()))
        print(LV[X-1],'strong|avg|weak',' || '.join(row))
    # blind guessing (no audio) pass rate per level
    print('blind pass 4/5 per level:',[round(float(sum(math.comb(5,k)*gd[l]**k*(1-gd[l])**(5-k) for k in (4,5))),3) for l in LV])
lres('before need4',dl,gl,.03,4); lres('after (distractors fixed) need4',dl_after,gl_after,.03,4)
# sequential early decision cost for 8/12 rule: pass at 8 right, fail at 5 wrong
def seqcost(p):
    # expected items for level with constant p
    from functools import lru_cache
    @lru_cache(None)
    def E(c,w):
        if c>=8 or w>=5: return 0
        return 1+p*E(c+1,w)+(1-p)*E(c,w+1)
    return E(0,0)
print('seq expected items/level at p=.9,.8,.7,.5,.3',[round(seqcost(p),1) for p in (.9,.8,.7,.5,.3)])
