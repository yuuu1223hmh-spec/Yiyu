const L=require('./lib.js');L.run(async b=>{const c=L.drive();const N=await L.dev(b,L.P,c),O=await L.dev(b,L.O,c);
await L.open(O,'long.txt');await L.mark(O,5);await L.sync(O);await L.open(N,'long.txt');await L.mark(N,1);await L.sync(N);let n=await L.meta(N);L.ok('舊資料與新標記合併',n.hl.includes(1)&&n.hl.includes(5),n.hl);
await L.mark(O,6);await L.sync(O);await L.sync(N);n=await L.meta(N);L.ok('舊版裝置蓋掉雲端後，新版仍保有全部',[1,5,6].every(x=>n.hl.includes(x)),n.hl);
await L.sync(O);const o=await L.meta(O);console.log('舊版裝置最後看到',o.hl);console.log('errs',N.errs,O.errs)});
