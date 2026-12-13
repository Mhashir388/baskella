export const P=[];

export const pr=id=>P.find(x=>x.id==id),tot=l=>l.reduce((s,x)=>s+pr(x.id).p*x.q,0);
