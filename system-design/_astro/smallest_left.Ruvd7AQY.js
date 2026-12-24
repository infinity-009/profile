const t="76b293359604",e=`def smallest_left(digits: str, k: int) -> str:
    kept = []
    for digit in digits:
        while kept and k > 0 and kept[-1] > digit:
            kept.pop()
            k -= 1
        kept.append(digit)
    kept = kept[:len(kept) - k]
    return ''.join(kept).lstrip('0') or '0'`,a=[[8,"If digits may still go, they go at the end. There, the kept ones only go up, so the last are the largest."]],s=[6],i=[1,4,7,9],r=`def smallest_left(digits: str, k: int) -> str:
    """SAY"""
    # your code here
`,n=["digits","k"],o=[{args:["3715249",3],answer:"1249",error:null,steps:[{l:1,say:"Take 3 digits out of 3715249, so that the number that is left is as small as possible. The order stays.",v:{digits:"3715249"}},{l:7,say:"`3` is kept. We may take away 3 more.",ran:[2,3,4,7],v:{kept:["3"]},m:[["r","digits",0]]},{l:7,say:"`7` is kept. We may take away 3 more.",ran:[3,4,7],v:{kept:["3","7"]},m:[["r","digits",1],["r","kept",0]]},{l:4,say:"`1` comes, and `7` in front of it is larger. We may still take away 3, so `7` goes.",ran:[3,4],m:[["r","digits",2],["r","kept",1]]},{l:4,say:"`1` comes, and `3` in front of it is larger. We may still take away 2, so `3` goes.",ran:[5,6,4],v:{kept:["3"]},m:[["r","kept",0]],k:1},{l:7,say:"`1` is kept. We may take away 1 more.",ran:[5,6,4,7],v:{kept:["1"]},k:2},{l:7,say:"`5` is kept. We may take away 1 more.",ran:[3,4,7],v:{kept:["1","5"]},m:[["r","digits",3],["r","kept",0]]},{l:4,say:"`2` comes, and `5` in front of it is larger. We may still take away 1, so `5` goes.",ran:[3,4],m:[["r","digits",4],["r","kept",1]]},{l:7,say:"`2` is kept. Nothing more may be taken away.",ran:[5,6,4,7],v:{kept:["1","2"]},k:3},{l:7,say:"`4` is kept. Nothing more may be taken away.",ran:[3,4,7],v:{kept:["1","2","4"]},m:[["r","digits",5]]},{l:7,say:"`9` is kept. Nothing more may be taken away.",ran:[3,4,7],v:{kept:["1","2","4","9"]},m:[["r","digits",6]]},{l:9,say:"What is left is 1249.",ran:[3,8,9],m:[["r","kept",{":":[0,4]}]],ret:"1249"}],count:3,whole:12}],k={made:t,code:e,notes:a,counted:s,said:i,stub:r,params:n,runs:o};export{e as code,s as counted,k as default,t as made,a as notes,n as params,o as runs,i as said,r as stub};
