const a="61f97c273d52",e=`def unpack(pattern: str) -> str:
    place = 0
    while place < len(pattern):
        sign = pattern[place]
        if sign == '[':
            opened = place
        if sign == ']':
            first = opened
            while first > 0 and pattern[first - 1].isdigit():
                first -= 1
            times = int(pattern[first:opened])
            written = times * pattern[opened + 1:place]
            rest = pattern[place + 1:]
            pattern = pattern[:first] + written + rest
            place = 0
        else:
            place += 1
    return pattern`,t=[],r=[4],n=[1,4,15,18],p=`def unpack(pattern: str) -> str:
    """SAY"""
    # your code here
`,k=["pattern"],s=[{args:["k2[p3[k]p]"],answer:"kpkkkppkkkp",error:null,steps:[{l:1,say:"Look for the first bracket that closes. Write it out, and begin again at the front.",v:{pattern:"k2[p3[k]p]"}},{l:4,say:"Read `k`.",ran:[2,3,4],v:{place:0},m:[["r","pattern",0]],k:1},{l:4,say:"Read `2`.",ran:[5,7,17,3,4],v:{place:1},m:[["r","pattern",1]],k:2},{l:4,say:"Read `[`.",ran:[5,7,17,3,4],v:{place:2},m:[["r","pattern",2]],k:3},{l:4,say:"Read `p`.",ran:[5,6,7,17,3,4],v:{place:3},m:[["r","pattern",3]],k:4},{l:4,say:"Read `3`.",ran:[5,7,17,3,4],v:{place:4},m:[["r","pattern",4]],k:5},{l:4,say:"Read `[`.",ran:[5,7,17,3,4],v:{place:5},m:[["r","pattern",5]],k:6},{l:4,say:"Read `k`.",ran:[5,6,7,17,3,4],v:{place:6},m:[["r","pattern",6]],k:7},{l:4,say:"`]` closes a bracket, and there is no other bracket inside it.",ran:[5,7,17,3,4],v:{place:7},m:[["r","pattern",7]],k:8},{l:15,say:"Put `kkk` in its place. The text has changed, so begin again at the front.",ran:[5,7,8,9,10,9,11,12,13,14,15],v:{pattern:"k2[pkkkp]",place:0},m:[["r","pattern",4],["r","pattern",3],["r","pattern",{":":[4,5]}],["r","pattern",{":":[6,7]}],["r","pattern",{":":[8,10]}],["r","pattern",{":":[0,4]}]]},{l:4,say:"Read `k`.",ran:[3,4],m:[["r","pattern",0]],k:9},{l:4,say:"Read `2`.",ran:[5,7,17,3,4],v:{place:1},m:[["r","pattern",1]],k:10},{l:4,say:"Read `[`.",ran:[5,7,17,3,4],v:{place:2},m:[["r","pattern",2]],k:11},{l:4,say:"Read `p`.",ran:[5,6,7,17,3,4],v:{place:3},m:[["r","pattern",3]],k:12},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:4},m:[["r","pattern",4]],k:13},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:5},m:[["r","pattern",5]],k:14},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:6},m:[["r","pattern",6]],k:15},{l:4,say:"Read `p`.",ran:[5,7,17,3,4],v:{place:7},m:[["r","pattern",7]],k:16},{l:4,say:"`]` closes a bracket, and there is no other bracket inside it.",ran:[5,7,17,3,4],v:{place:8},m:[["r","pattern",8]],k:17},{l:15,say:"Put `pkkkppkkkp` in its place. The text has changed, so begin again at the front.",ran:[5,7,8,9,10,9,11,12,13,14,15],v:{pattern:"kpkkkppkkkp",place:0},m:[["r","pattern",1],["r","pattern",0],["r","pattern",{":":[1,2]}],["r","pattern",{":":[3,8]}],["r","pattern",{":":[9,9]}],["r","pattern",{":":[0,1]}]]},{l:4,say:"Read `k`.",ran:[3,4],m:[["r","pattern",0]],k:18},{l:4,say:"Read `p`.",ran:[5,7,17,3,4],v:{place:1},m:[["r","pattern",1]],k:19},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:2},m:[["r","pattern",2]],k:20},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:3},m:[["r","pattern",3]],k:21},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:4},m:[["r","pattern",4]],k:22},{l:4,say:"Read `p`.",ran:[5,7,17,3,4],v:{place:5},m:[["r","pattern",5]],k:23},{l:4,say:"Read `p`.",ran:[5,7,17,3,4],v:{place:6},m:[["r","pattern",6]],k:24},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:7},m:[["r","pattern",7]],k:25},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:8},m:[["r","pattern",8]],k:26},{l:4,say:"Read `k`.",ran:[5,7,17,3,4],v:{place:9},m:[["r","pattern",9]],k:27},{l:4,say:"Read `p`.",ran:[5,7,17,3,4],v:{place:10},m:[["r","pattern",10]],k:28},{l:18,say:"No bracket is left. The row is finished: `kpkkkppkkkp`.",ran:[5,7,17,3,18],v:{place:11},ret:"kpkkkppkkkp"}],count:28,whole:32}],l={made:a,code:e,notes:t,counted:r,said:n,stub:p,params:k,runs:s};export{e as code,r as counted,l as default,a as made,t as notes,k as params,s as runs,n as said,p as stub};
