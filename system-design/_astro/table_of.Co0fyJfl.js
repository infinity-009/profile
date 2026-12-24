const e="2d9195d419f7",t=`def table_of(word: str) -> list[int]:
    keep = [0] * len(word)
    start, matched = 1, 0
    while start + matched < len(word):
        if word[start + matched] == word[matched]:
            matched += 1
            keep[start + matched - 1] = matched
        elif matched:
            kept = keep[matched - 1]
            start += matched - kept
            matched = kept
        else:
            start += 1
    return keep`,a=[],r=[5],s=[1,5,7,9,14],n=`def table_of(word: str) -> list[int]:
    """SAY"""
    # your code here
`,o=["word"],d=[{args:["acacag"],answer:[0,0,1,2,3,0],error:null,steps:[{l:1,say:"Lay a copy of `acacag` under itself, moved on by one place. Where the two agree, an end is also a beginning.",v:{word:"acacag"}},{l:5,say:"`c` is not how the piece begins. The number stays 0. Move the copy by one.",ran:[2,3,4,5],v:{start:1,matched:0,keep:[0,0,0,0,0,0]},m:[["r","word",1],["r","word",0]],k:1},{l:7,say:"`a` lies on `a`. So `aca` ends as it begins, with 1 letter. Write 1 under it.",ran:[8,13,4,5,6,7],v:{start:2,matched:1,keep:[0,0,1,0,0,0]},m:[["r","word",2],["r","word",0],["w","keep",2]],k:2},{l:7,say:"`c` lies on `c`. So `acac` ends as it begins, with 2 letters. Write 2 under it.",ran:[4,5,6,7],v:{matched:2,keep:[0,0,1,2,0,0]},m:[["r","word",3],["r","word",1],["w","keep",3]],k:3},{l:7,say:"`a` lies on `a`. So `acaca` ends as it begins, with 3 letters. Write 3 under it.",ran:[4,5,6,7],v:{matched:3,keep:[0,0,1,2,3,0]},m:[["r","word",4],["r","word",2],["w","keep",4]],k:4},{l:5,say:"`g` is not `c`, so the overlap of 3 letters breaks.",ran:[4,5],m:[["r","word",5],["r","word",3]],k:5},{l:9,say:"`aca` had fitted, and its number is written already: 1. So keep 1, and slide by 2.",ran:[8,9],v:{kept:1},m:[["r","keep",2]]},{l:5,say:"`g` is not `c`, so the overlap of 1 letter breaks.",ran:[10,11,4,5],v:{start:4,matched:1},m:[["r","word",5],["r","word",1]],k:6},{l:9,say:"`a` had fitted, and its number is written already: 0. So keep 0, and slide by 1.",ran:[8,9],v:{kept:0},m:[["r","keep",0]]},{l:5,say:"`g` is not how the piece begins. The number stays 0. Move the copy by one.",ran:[10,11,4,5],v:{start:5,matched:0},m:[["r","word",5],["r","word",0]],k:7},{l:14,say:"The table is ready: 0, 0, 1, 2, 3 and 0. Nobody has looked at the text yet.",ran:[8,13,4,14],v:{start:6},ret:[0,0,1,2,3,0]}],count:7,whole:11}],c={made:e,code:t,notes:a,counted:r,said:s,stub:n,params:o,runs:d};export{t as code,r as counted,c as default,e as made,a as notes,o as params,d as runs,s as said,n as stub};
