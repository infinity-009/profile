const t="3420a1aac71c",e=`def rolling(text: str, word: str) -> int:
    size = len(word)
    front = 10 ** (size - 1)
    want = int(word) % 11
    have = int(text[:size]) % 11
    for start in range(len(text) - size + 1):
        if start:
            have -= int(text[start - 1]) * front
            come = int(text[start + size - 1])
            have = (have * 10 + come) % 11
        if have == want:
            if text[start:start + size] == word:
                return start
    return -1`,a=[],n=[10],s=[1,4,5,10,11,12],r=`def rolling(text: str, word: str) -> int:
    """SAY"""
    # your code here
`,o=["text","word"],i=[{args:["4523147","314"],answer:3,error:null,steps:[{l:1,say:"Look for 314 in 4523147. The numbers are too long to compare, so keep only what is left after dividing by 11.",v:{text:"4523147"}},{l:4,say:"314 leaves 6. Only a place that leaves 6 as well can be the right one.",ran:[2,3,4],v:{want:6}},{l:5,say:"The first 3 digits are 452, and they leave 1.",v:{have:1},m:[["r","text",{":":[0,3]}]]},{l:11,say:"1 is not 6, so this cannot be 314. No digit was compared.",ran:[6,7,11],v:{start:0,"start + size - 1":2}},{l:10,say:"Take the 4 away in front, put the 3 on behind. Now it is 523, which leaves 6.",ran:[6,7,8,9,10],v:{start:1,"start + size - 1":3,have:6},m:[["r","text",0],["r","text",3]],k:1},{l:12,say:"Both leave 6, but 523 is not 314. That was luck, so go on.",ran:[11,12],m:[["r","text",{":":[1,4]}]]},{l:10,say:"Take the 5 away in front, put the 1 on behind. Now it is 231, which leaves 0.",ran:[6,7,8,9,10],v:{start:2,"start + size - 1":4,have:0},m:[["r","text",1],["r","text",4]],k:2},{l:11,say:"0 is not 6, so this cannot be 314. No digit was compared."},{l:10,say:"Take the 2 away in front, put the 4 on behind. Now it is 314, which leaves 6.",ran:[6,7,8,9,10],v:{start:3,"start + size - 1":5,have:6},m:[["r","text",2],["r","text",5]],k:3},{l:12,say:"Both leave 6, and the digits are the same too. Found at place 3.",ran:[11,12],m:[["r","text",{":":[3,6]}]]}],count:3,whole:10}],h={made:t,code:e,notes:a,counted:n,said:s,stub:r,params:o,runs:i};export{e as code,n as counted,h as default,t as made,a as notes,o as params,i as runs,s as said,r as stub};
