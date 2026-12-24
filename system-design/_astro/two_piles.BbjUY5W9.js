const n="4b5506d2f300",o=`def line(events: str) -> str:
    coming, going = [], []
    left = ''
    for event in events:
        if event != '-':
            coming.append(event)
            continue
        if not going:
            while coming:
                going.append(coming.pop())
        if going:
            left += going.pop()
    return left`,e=[[9,"Only when `going` is empty. Otherwise the newer ones would lie on top of the older ones."]],s=[6,10,12],i=[1,6,10,12,13],g=`def line(events: str) -> str:
    """SAY"""
    # your code here
`,a=["events"],t=[{args:["ABC--D--E-"],answer:"ABCDE",error:null,steps:[{l:1,say:"A line is wanted, and there are only piles. `coming` takes the arrivals, and `going` hands people out."},{l:6,say:"`A` comes, and goes on top of `coming`.",ran:[2,3,4,5,6],v:{coming:["A"],going:[],left:""},k:1},{l:6,say:"`B` comes, and goes on top of `coming`.",ran:[7,4,5,6],v:{coming:["A","B"]},k:2},{l:6,say:"`C` comes, and goes on top of `coming`.",ran:[7,4,5,6],v:{coming:["A","B","C"]},k:3},{l:10,say:"Nobody was left in `going`, so `coming` is turned over. `C` moves across.",ran:[7,4,5,8,9,10],v:{coming:["A","B"],going:["C"]},k:4},{l:10,say:"Nobody was left in `going`, so `coming` is turned over. `B` moves across.",ran:[9,10],v:{coming:["A"],going:["C","B"]},k:5},{l:10,say:"Nobody was left in `going`, so `coming` is turned over. `A` moves across.",ran:[9,10],v:{coming:[],going:["C","B","A"]},k:6},{l:12,say:"`A` is on top of `going`, and has waited longest. It leaves.",ran:[9,11,12],v:{going:["C","B"],left:"A"},k:7},{l:12,say:"`B` is on top of `going`, and has waited longest. It leaves.",ran:[4,5,8,11,12],v:{going:["C"],left:"AB"},k:8},{l:6,say:"`D` comes, and goes on top of `coming`.",ran:[4,5,6],v:{coming:["D"]},k:9},{l:12,say:"`C` is on top of `going`, and has waited longest. It leaves.",ran:[7,4,5,8,11,12],v:{going:[],left:"ABC"},k:10},{l:10,say:"Nobody was left in `going`, so `coming` is turned over. `D` moves across.",ran:[4,5,8,9,10],v:{coming:[],going:["D"]},k:11},{l:12,say:"`D` is on top of `going`, and has waited longest. It leaves.",ran:[9,11,12],v:{going:[],left:"ABCD"},k:12},{l:6,say:"`E` comes, and goes on top of `coming`.",ran:[4,5,6],v:{coming:["E"]},k:13},{l:10,say:"Nobody was left in `going`, so `coming` is turned over. `E` moves across.",ran:[7,4,5,8,9,10],v:{coming:[],going:["E"]},k:14},{l:12,say:"`E` is on top of `going`, and has waited longest. It leaves.",ran:[9,11,12],v:{going:[],left:"ABCDE"},k:15},{l:13,say:"They left as A, B, C, D and E, in the order in which they came.",ran:[4,13],ret:"ABCDE"}],count:15,whole:17}],l={made:n,code:o,notes:e,counted:s,said:i,stub:g,params:a,runs:t};export{o as code,s as counted,l as default,n as made,e as notes,a as params,t as runs,i as said,g as stub};
