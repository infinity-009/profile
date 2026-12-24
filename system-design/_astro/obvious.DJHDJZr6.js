const s="95a6e491705f",e=`def party(guests: int) -> list[int]:
    signatures = 0
    for guest in range(guests):
        signatures += 1
    hands = 0
    for guest in range(guests):
        hands += sum(1 for other in range(guests)
                     if other != guest)
    return [signatures, hands // 2]`,a=[],t=[7],o=[1,4,7,9],n=`def party(guests: int) -> list[int]:
    """SAY"""
    # your code here
`,r=["guests"],u=[{args:[10],answer:[10,45],error:null,steps:[{l:1,say:"10 guests are invited. They all sign the book. After that, everybody goes round and shakes hands with all the others.",v:{guests:10}},{l:4,say:"All 10 have signed. That took 10 steps.",ran:[2,3,4,3,4,3,4,3,4,3,4,3,4,3,4,3,4,3,4,3,4],v:{guest:9}},{l:7,say:"Guest 1 goes round and shakes 9 hands.",ran:[3,5,6,7],v:{guest:0,hands:9},k:9},{l:7,say:"Guest 2 goes round too. 1 person had met this guest already. That makes 18 so far.",ran:[6,7],v:{guest:1,hands:18},k:18},{l:7,say:"Guest 3 goes round too. 2 people had met this guest already. That makes 27 so far.",ran:[6,7],v:{guest:2,hands:27},k:27},{l:7,say:"Guest 4 goes round too. 3 people had met this guest already. That makes 36 so far.",ran:[6,7],v:{guest:3,hands:36},k:36},{l:7,say:"Guest 5 goes round too. 4 people had met this guest already. That makes 45 so far.",ran:[6,7],v:{guest:4,hands:45},k:45},{l:7,say:"Guest 6 goes round too. 5 people had met this guest already. That makes 54 so far.",ran:[6,7],v:{guest:5,hands:54},k:54},{l:7,say:"Guest 7 goes round too. 6 people had met this guest already. That makes 63 so far.",ran:[6,7],v:{guest:6,hands:63},k:63},{l:7,say:"Guest 8 goes round too. 7 people had met this guest already. That makes 72 so far.",ran:[6,7],v:{guest:7,hands:72},k:72},{l:7,say:"Guest 9 goes round too. 8 people had met this guest already. That makes 81 so far.",ran:[6,7],v:{guest:8,hands:81},k:81},{l:7,say:"Guest 10 goes round too. 9 people had met this guest already. That makes 90 so far.",ran:[6,7],v:{guest:9,hands:90},k:90},{l:9,say:"90 times two hands met, but every pair met twice. There are only 45 pairs.",ran:[6,9],ret:[10,45]}],count:90,whole:13}],d={made:s,code:e,notes:a,counted:t,said:o,stub:n,params:r,runs:u};export{e as code,t as counted,d as default,s as made,a as notes,r as params,u as runs,o as said,n as stub};
