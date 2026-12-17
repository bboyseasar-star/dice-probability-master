const id=3,title='表と「少なくとも」の確率',goal='表で目の組を調べ、反対の場合を使って確率を求めよう。',courses=['総合練習','表と反対の場合'],types=['和の表','差と大小','積の条件','少なくとも','式と条件'];
const stem='赤と青のさいころを１個ずつ投げる。';
function diceQ(text,test,h1,h2,grid=false,whole=false,why=''){
 const cells=dice.filter(([x,y])=>test(x,y)),yes=cells.map(a=>a.join('')),n=yes.length;
 const rows=seq(6).map(x=>count(cells,p=>p[0]===x));
 let v=q(stem+text+'確率は？'+(grid?' 当てはまるマスもすべて選ぼう。':''),[...(whole?[num('赤と青のさいころの目の組は全部で何通り？',36)]:[]),prob(n,36,text.split('。').at(-1)+'確率')],why+` 赤の目１〜６の各行で、該当する数は順に${rows.join('、')}。36通りのうち${n}通り。`,h1,h2,grid?{kind:'grid',correct:yes}:null);
 v.solution=table([['赤＼青',...seq(6)],...seq(6).map(x=>[x,...seq(6).map(y=>test(x,y)?'●':'・')])]);return v
}
function sumQ(t,grid,whole,mode=0){
 return diceQ(['和が'+t+'になる','和が'+t+'以上になる','和が'+t+'以下になる','和が素数になる'][mode],(x,y)=>[x+y===t,x+y>=t,x+y<=t,[2,3,5,7,11].includes(x+y)][mode],'行は赤、列は青。１マスが１つの組だよ。',mode===3?'２〜12の素数を挙げよう。':'赤を１に決めたときの青の目から調べよう。',grid,whole)
}
function productQ(k,mode){
 return diceQ('積が'+[k+'の倍数','奇数','偶数','平方数',String(k)][mode]+'になる',(x,y)=>[x*y%k===0,x*y%2===1,x*y%2===0,Number.isInteger(Math.sqrt(x*y)),x*y===k][mode],'かけ算の表を思い浮かべよう。',mode===0?'片方の目だけで判断せず、積を調べよう。':'赤が２の行ではどんな積になるかな？')
}
function standard(){
 let d=int(0,5),k=int(2,6),a=int(1,3),b=int(1,3),c=a*int(1,6)+b*int(1,6),j=int(0,2),mode=int(0,3),t=int(3,11),m=int(0,4),p=pick(dice),v=int(1,4),f=int(0,2);
 return [sumQ(int(3,11),true,false,pick([0,0,1,2,3])),
 diceQ(['２つの目の差（大きい方から小さい方を引く）が'+d+'になる','赤の目が青の目より大きくなる','赤の目が青の目より'+v+'大きくなる'][j],(x,y)=>[Math.abs(x-y)===d,x>y,x-y===v][j],'赤と青を交換した組も条件に合うかな？',j===0?(d===0?'同じ目の組は１回だけ数えよう。':'大小を逆にした組も調べよう。'):'赤の目が大きい組だけに絞ろう。'),
 productQ(m===4?p[0]*p[1]:int(2,6),m),
 diceQ(['少なくとも一方が'+k+'以上になる','同じ目にならない','和が'+t+'にならない','両方とも'+k+'未満になる'][mode],(x,y)=>[Math.max(x,y)>=k,x!==y,x+y!==t,Math.max(x,y)<k][mode],'条件に合わない場合も考えよう。',['両方とも'+(k-1)+'以下は何通り？','同じ目は何通り？','和が'+t+'の組を先に数えよう。','赤も青も１から'+(k-1)+'まで。'][mode],false,false,[`両方とも${k-1}以下の${(k-1)**2}通りを36から引く。`,'同じ目の６通りを除く。',`和が${t}の${6-Math.abs(t-7)}通りを除く。`,`${k-1}×${k-1}通り。`][mode]),
 diceQ('赤の目をx、青の目をyとする。'+[`${a===1?'':a}x＋${b===1?'':b}y＝${c}`,`y＝x＋${v}`,`和が${k}以上で積が偶数`][f]+'となる',(x,y)=>[a*x+b*y===c,y===x+v,x+y>=k&&x*y%2===0][f],'赤の目を固定して１行ずつ調べよう。','青の目は１〜６の整数だけを使おう。')]}
function sheet(){
 let k=int(4,11),n=int(2,4),face=pick(['表','裏']),den=2**n,prev=rat(count(dice,([x,y])=>x+y>=k),36),other=sumQ(k-1,false,false,2);
 other.text+=' 和が'+k+'以上の確率は '+prev+'。';other.explain='１から '+prev+' を引く。'+other.explain;
 return [sumQ(int(3,11),false,true),sumQ(k,false,false,1),other,productQ(pick([4,6]),0),
 q(`硬貨を${n}枚同時に投げる。少なくとも１枚が${face}になる確率は？`,[prob(den-1,den,'少なくとも１枚が'+face+'になる確率')],`${den}通りのうち、全部が${face==='表'?'裏':'表'}の１通りを除く。`,'少なくとも１枚の反対は？','１枚も出ないのは何通りかな？')]}

