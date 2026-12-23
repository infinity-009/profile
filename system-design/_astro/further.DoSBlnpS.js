const e="bae4107ed068",t=`from collections import Counter


def find_shuffles(text: str, word: str) -> list[int]:
    size = len(word)
    room = Counter(word)
    missing = size
    found = []
    for right, letter in enumerate(text):
        if room[letter] > 0:
            missing -= 1
        room[letter] -= 1
        if right >= size:
            gone = text[right - size]
            room[gone] += 1
            if room[gone] > 0:
                missing += 1
        if missing == 0:
            found.append(right - size + 1)
    return found`,s=[[6,"How many more of each letter the window could use. Below zero means that it holds too many."],[10,"Only a letter that finds an empty place makes `missing` smaller."],[16,"The window could use this letter again, so it has left a place empty."]],i=[12,15],n=[4,18,19,20],r=`def find_shuffles(text: str, word: str) -> list[int]:
    """SAY"""
    # your code here
`,o=["text","word"],a=[{args:["smetemmeet","meet"],answer:[1,2,6],error:null,steps:[{l:4,say:"The same window over `smetemmeet`. This time, one number says how many places are empty.",v:{text:"smetemmeet",word:"meet"}},{l:18,say:"`s` comes in. 4 places are empty.",ran:[5,6,7,8,9,10,12,13,18],v:{right:0,"max(0, right - size + 1)":0,"right - size + 1":-3,missing:4,found:[]},m:[["r","text",0]],k:1},{l:18,say:"`m` comes in. 3 places are empty.",ran:[9,10,11,12,13,18],v:{right:1,"right - size + 1":-2,missing:3},m:[["r","text",1]],k:2},{l:18,say:"`e` comes in. 2 places are empty.",ran:[9,10,11,12,13,18],v:{right:2,"right - size + 1":-1,missing:2},m:[["r","text",2]],k:3},{l:18,say:"`t` comes in. 1 place is empty.",ran:[9,10,11,12,13,18],v:{right:3,"right - size + 1":0,missing:1},m:[["r","text",3]],k:4},{l:19,say:"`e` comes in, and `s` goes out. No place is empty: a shuffle begins at 1.",ran:[9,10,11,12,13,14,15,16,18,19],v:{right:4,"max(0, right - size + 1)":1,"right - size + 1":1,missing:0,found:[1]},m:[["r","text",4],["r","text",0]],k:6},{l:19,say:"`m` comes in, and `m` goes out. No place is empty: a shuffle begins at 2.",ran:[9,10,12,13,14,15,16,18,19],v:{right:5,"max(0, right - size + 1)":2,"right - size + 1":2,found:[1,2]},m:[["r","text",5],["r","text",1]],k:8},{l:18,say:"`m` comes in, and `e` goes out. 1 place is empty.",ran:[9,10,12,13,14,15,16,17,18],v:{right:6,"max(0, right - size + 1)":3,"right - size + 1":3,missing:1},m:[["r","text",6],["r","text",2]],k:10},{l:18,say:"`e` comes in, and `t` goes out. 1 place is empty.",ran:[9,10,11,12,13,14,15,16,17,18],v:{right:7,"max(0, right - size + 1)":4,"right - size + 1":4},m:[["r","text",7],["r","text",3]],k:12},{l:18,say:"`e` comes in, and `e` goes out. 1 place is empty.",ran:[9,10,12,13,14,15,16,18],v:{right:8,"max(0, right - size + 1)":5,"right - size + 1":5},m:[["r","text",8],["r","text",4]],k:14},{l:19,say:"`t` comes in, and `m` goes out. No place is empty: a shuffle begins at 6.",ran:[9,10,11,12,13,14,15,16,18,19],v:{right:9,"max(0, right - size + 1)":6,"right - size + 1":6,missing:0,found:[1,2,6]},m:[["r","text",9],["r","text",5]],k:16},{l:20,say:"The same answer, and no map was ever compared with another.",ran:[9,20],ret:[1,2,6]}],count:16,whole:12}],m={made:e,code:t,notes:s,counted:i,said:n,stub:r,params:o,runs:a};export{t as code,i as counted,m as default,e as made,s as notes,o as params,a as runs,n as said,r as stub};
