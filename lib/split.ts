export type Inputs=Record<string,string>
export const initial:Inputs={'canvas-w':'1920','canvas-h':'1080',gap:'20',direction:'1',mode:'2','src-a-w':'1920','src-a-h':'1080','src-b-w':'1920','src-b-h':'1080'}
// Long division avoids float rounding and retains repeating ratios as fractions.
function exact(n:number,d:number){
 let a=n,b=d
 while(b){[a,b]=[b,a%b]}
 n/=a;d/=a
 let r=n%d,s=String((n-r)/d),test=d
 for(const p of [2,5])while(test%p===0)test/=p
 if(test!==1)return `${n}/${d}`
 if(r)s+='.'
 while(r){r*=10;s+=Math.floor(r/d);r%=d}
 return s
}
export function split(v:Inputs){
 const vertical=v.direction==='2',fit=v.mode==='1',W=+v['canvas-w'],H=+v['canvas-h'],gap=+v.gap,total=vertical?H:W,left=total-gap,first=Math.floor(left/2)
 const bad=Object.keys(initial).find(k=>!/^\d+$/.test(v[k])||+v[k]<(k==='gap'?0:1)||+v[k]>9999999)
 if(bad||left<2)return {error:bad||'gap',space:!bad} as const
 const panes=['a','b'].map((k,i)=>{
 const length=i?left-first:first,start=i?first+gap:0,w=vertical?W:length,h=vertical?length:H,x=vertical?0:start,y=vertical?start:0,sw=+v[`src-${k}-w`],sh=+v[`src-${k}-h`]
 const byWidth=(w*sh<h*sw)===fit,n=byWidth?w:h,d=byWidth?sw:sh
 return {x,y,w,h,sw,sh,scale:exact(n,d),scaled:[exact(n*sw,d),exact(n*sh,d)],dw:n*sw/d,dh:n*sh/d}
 })
 return {W,H,total,gap,left,panes,fit,vertical}
}
