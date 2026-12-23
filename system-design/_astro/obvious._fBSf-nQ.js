const e="5d2f7eb3aec2",t=`from collections import Counter


def find_shuffles(text: str, word: str) -> list[int]:
    size = len(word)
    need = Counter(word)
    found = []
    for start in range(len(text) - size + 1):
        have = Counter(text[start:start + size])
        if have == need:
            found.append(start)
    return found`,n=[],s=[9],a=[4,9,10,11,12],o=`def find_shuffles(text: str, word: str) -> list[int]:
    """SAY"""
    # your code here
`,r=["text","word"],l=[{args:["smetemmeet","meet"],answer:[1,2,6],error:null,steps:[{l:4,say:"Is a shuffle of `meet` hidden in here? Begin at every place, and count the next 4 letters.",v:{text:"smetemmeet",word:"meet"}},{l:9,say:"Begin at 0, and count all 4 letters of `smet`.",ran:[5,6,7,8,9],v:{start:0,"start + size - 1":3,found:[]},m:[["r","text",{":":[0,4]}]],k:4},{l:10,say:"`e` is missing. Forget these counts, and move on by one."},{l:9,say:"Begin at 1, and count all 4 letters of `mete`.",ran:[8,9],v:{start:1,"start + size - 1":4},m:[["r","text",{":":[1,5]}]],k:8},{l:11,say:"The same counts as `meet`. A shuffle begins at 1. Forget these counts, and move on by one.",ran:[10,11],v:{found:[1]}},{l:9,say:"Begin at 2, and count all 4 letters of `etem`.",ran:[8,9],v:{start:2,"start + size - 1":5},m:[["r","text",{":":[2,6]}]],k:12},{l:11,say:"The same counts as `meet`. A shuffle begins at 2. Forget these counts, and move on by one.",ran:[10,11],v:{found:[1,2]}},{l:9,say:"Begin at 3, and count all 4 letters of `temm`.",ran:[8,9],v:{start:3,"start + size - 1":6},m:[["r","text",{":":[3,7]}]],k:16},{l:10,say:"`e` is missing. Forget these counts, and move on by one."},{l:9,say:"Begin at 4, and count all 4 letters of `emme`.",ran:[8,9],v:{start:4,"start + size - 1":7},m:[["r","text",{":":[4,8]}]],k:20},{l:10,say:"`t` is missing. Forget these counts, and move on by one."},{l:9,say:"Begin at 5, and count all 4 letters of `mmee`.",ran:[8,9],v:{start:5,"start + size - 1":8},m:[["r","text",{":":[5,9]}]],k:24},{l:10,say:"`t` is missing. Forget these counts, and move on by one."},{l:9,say:"Begin at 6, and count all 4 letters of `meet`.",ran:[8,9],v:{start:6,"start + size - 1":9},m:[["r","text",{":":[6,10]}]],k:28},{l:11,say:"The same counts as `meet`. A shuffle begins at 6. Forget these counts, and move on by one.",ran:[10,11],v:{found:[1,2,6]}},{l:12,say:"Every place has been tried. Shuffles begin at 1, 2 and 6.",ran:[8,12],ret:[1,2,6]}],count:28,whole:16}],i={made:e,code:t,notes:n,counted:s,said:a,stub:o,params:r,runs:l};export{t as code,s as counted,i as default,e as made,n as notes,r as params,l as runs,a as said,o as stub};
