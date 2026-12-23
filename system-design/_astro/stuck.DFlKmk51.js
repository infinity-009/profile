const n="ed5675762917",e=`def until_they_meet(answers: list[int]) -> int:
    no, yes = -1, len(answers)
    rounds = 0
    while no < yes:
        middle = (no + yes) // 2
        rounds += 1
        if rounds == 6:
            return -1
        if answers[middle]:
            yes = middle
        else:
            no = middle
    return yes`,s=[[7,"This line is ours, so that the page comes back to you. The real mistake has no such line."]],o=[6],a=[1,7,10,12],t=`def until_they_meet(answers: list[int]) -> int:
    """SAY"""
    # your code here
`,r=["answers"],d=[{args:[[0,0,1,1]],answer:-1,error:null,steps:[{l:1,say:"The same loop with one change: it goes on until the two fingers meet. Watch what happens near the end.",v:{answers:[0,0,1,1]}},{l:12,say:"Round 1. Box 1 says no, so `no` moves to 1.",ran:[2,3,4,5,6,7,9,12],v:{no:1,yes:4,middle:1,rounds:1},m:[["r","answers",1]],k:1},{l:10,say:"Round 2. Box 2 says yes, so `yes` moves to 2.",ran:[4,5,6,7,9,10],v:{yes:2,middle:2,rounds:2},m:[["r","answers",2]],k:2},{l:12,say:"Round 3. Half way between 1 and 2 is 1 again. `no` moves to where it stands already.",ran:[4,5,6,7,9,12],v:{middle:1,rounds:3},m:[["r","answers",1]],k:3},{l:12,say:"Round 4. Half way between 1 and 2 is 1 again. `no` moves to where it stands already.",ran:[4,5,6,7,9,12],v:{rounds:4},m:[["r","answers",1]],k:4},{l:12,say:"Round 5. Half way between 1 and 2 is 1 again. `no` moves to where it stands already.",ran:[4,5,6,7,9,12],v:{rounds:5},m:[["r","answers",1]],k:5},{l:7,say:"Round 6. Nothing has moved for three rounds, and nothing ever will. We stop it here.",ran:[4,5,6,7],v:{rounds:6},k:6}],count:6,whole:7}],i={made:n,code:e,notes:s,counted:o,said:a,stub:t,params:r,runs:d};export{e as code,o as counted,i as default,n as made,s as notes,r as params,d as runs,a as said,t as stub};
