const s="4f5a809052fd",t=`from collections import Counter


def longest_run(flags: str, spares: int) -> int:
    count = Counter()
    left = 0
    most = 0
    for right, flag in enumerate(flags):
        count[flag] += 1
        most = max(most, count[flag])
        if right - left + 1 - most > spares:
            count[flags[left]] -= 1
            left += 1
    return len(flags) - left`,n=[[7,"The most flags of one colour that any window has held. It is never corrected downwards."],[11,"One flag came in, so one goes out. An `if` is enough, because the window may stay too expensive for a while."],[14,"The window is still as long as the best one it has ever been."]],e=[9,12],o=[4,11,13,14],a=`def longest_run(flags: str, spares: int) -> int:
    """SAY"""
    # your code here
`,r=["flags","spares"],l=[{args:["gpgptppg",2],answer:6,error:null,steps:[{l:4,say:"The same flags. This time the window never gets smaller: it grows, or it slides.",v:{flags:"gpgptppg",spares:2}},{l:11,say:"`g` comes in, and the window grows to 1.",ran:[5,6,7,8,9,10,11],v:{left:0,right:0,most:1,"right - left + 1":1},m:[["r","flags",0]],k:1},{l:11,say:"`p` comes in, and the window grows to 2.",ran:[8,9,10,11],v:{right:1,"right - left + 1":2},m:[["r","flags",1]],k:2},{l:11,say:"`g` comes in, and the window grows to 3.",ran:[8,9,10,11],v:{right:2,most:2,"right - left + 1":3},m:[["r","flags",2]],k:3},{l:11,say:"`p` comes in, and the window grows to 4.",ran:[8,9,10,11],v:{right:3,"right - left + 1":4},m:[["r","flags",3]],k:4},{l:13,say:"`t` comes in and `g` goes out. The window slides, and stays 4 long.",ran:[8,9,10,11,12,13],v:{left:1,right:4},m:[["r","flags",4],["r","flags",0]],k:6},{l:11,say:"`p` comes in, and the window grows to 5.",ran:[8,9,10,11],v:{right:5,most:3,"right - left + 1":5},m:[["r","flags",5]],k:7},{l:11,say:"`p` comes in, and the window grows to 6.",ran:[8,9,10,11],v:{right:6,most:4,"right - left + 1":6},m:[["r","flags",6]],k:8},{l:13,say:"`g` comes in and `p` goes out. The window slides, and stays 6 long.",ran:[8,9,10,11,12,13],v:{left:2,right:7},m:[["r","flags",7],["r","flags",1]],k:10},{l:14,say:"The window ends with a length of 6, and that is the answer.",ran:[8,14],ret:6}],count:10,whole:10}],g={made:s,code:t,notes:n,counted:e,said:o,stub:a,params:r,runs:l};export{t as code,e as counted,g as default,s as made,n as notes,r as params,l as runs,o as said,a as stub};
