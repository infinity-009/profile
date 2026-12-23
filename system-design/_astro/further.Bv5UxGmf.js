const e="44a11b9537d3",t=`def find(text: str, word: str) -> int:
    keep = overlaps(word)
    start = matched = 0
    while start + len(word) <= len(text):
        if text[start + matched] == word[matched]:
            matched += 1
            if matched == len(word):
                return start
        elif matched:
            kept = keep[matched - 1]
            start += matched - kept
            matched = kept
        else:
            start += 1
    return -1


def overlaps(word: str) -> list[int]:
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
    return keep`,o=[[26,"The table is used while it is being made. The number needed here belongs to a shorter part, so it is there already."]],n=[22],r=[18,22,24,26,28,31],s=`def find(text: str, word: str) -> int:
    """SAY"""
    # your code here
`,a=["text","word"],d=[{args:["noonionions","onions"],answer:5,error:null,calls:[{label:"find(noonionions, onions)",born:0,done:10,ret:5,args:{text:"noonionions",word:"onions"},f:"find"},{label:"overlaps(onions)",born:0,up:0,done:9,ret:[0,0,0,1,2,0],args:{word:"onions"},f:"overlaps"}],steps:[{l:18,say:"Search for the word in itself. Lay a copy of `onions` under it, moved on by one place, or it would find itself at once.",ran:[1,18],v:{word:"onions"},c:1},{l:22,say:"`n` is not how the word begins. Nothing overlaps here, so the number stays 0. Move the copy by one.",ran:[19,20,21,22],v:{start:1,matched:0,keep:[0,0,0,0,0,0]},m:[["r","word",1],["r","word",0]],c:1,k:1},{l:22,say:"`i` is not how the word begins. Nothing overlaps here, so the number stays 0. Move the copy by one.",ran:[25,30,21,22],v:{start:2},m:[["r","word",2],["r","word",0]],c:1,k:2},{l:24,say:"`o` lies on `o`. So `onio` ends with the first 1 letter of the word. Write 1 under it.",ran:[25,30,21,22,23,24],v:{start:3,matched:1,keep:[0,0,0,1,0,0]},m:[["r","word",3],["r","word",0],["w","keep",3]],c:1,k:3},{l:24,say:"`n` lies on `n`. So `onion` ends with the first 2 letters of the word. Write 2 under it.",ran:[21,22,23,24],v:{matched:2,keep:[0,0,0,1,2,0]},m:[["r","word",4],["r","word",1],["w","keep",4]],c:1,k:4},{l:22,say:"`s` is not `i`, so the overlap of 2 letters breaks.",ran:[21,22],m:[["r","word",5],["r","word",2]],c:1,k:5},{l:26,say:"`on` had fitted. How much of that can be kept? Its number was written a while ago: 0. So slide by 2 − 0 = 2.",ran:[25,26],v:{kept:0},m:[["r","keep",1]],c:1},{l:28,say:"The copy has moved on. No place where something could overlap was passed over.",ran:[27,28],v:{start:5,matched:0},c:1},{l:22,say:"`s` is not how the word begins. Nothing overlaps here, so the number stays 0. Move the copy by one.",ran:[21,22],m:[["r","word",5],["r","word",0]],c:1,k:6},{l:31,say:"Every number is ready, and nobody has looked at the text yet.",ran:[25,30,21,31],v:{start:6},c:1,ret:[0,0,0,1,2,0]}],count:6,whole:10}],h={made:e,code:t,notes:o,counted:n,said:r,stub:s,params:a,runs:d};export{t as code,n as counted,h as default,e as made,o as notes,a as params,d as runs,r as said,s as stub};
