const e="7867be12229a",s=`def first_yes(answers: list[int]) -> int:
    no = -1
    yes = len(answers)
    while yes - no > 1:
        middle = (no + yes) // 2
        if answers[middle]:
            yes = middle
        else:
            no = middle
    return yes`,t=[[2,"Before the first place the answer is no, because we say so. Nobody ever looks there."],[3,"After the last place it is yes, for the same reason. If every single answer is no, this finger stays out here, and that is how you notice."],[4,"Stop when they stand side by side. If you wait until they meet, the loop never ends: the middle of two neighbours is the left one again, so nothing moves."],[5,"Strictly between the two, so it is always a place that has not answered yet. That is why there is no plus 1 and no minus 1 anywhere in this code."],[6,"Your question goes here, and it is the only line that changes from problem to problem. Is this number at least the target? Is this pace fast enough?"],[7,"Onto the middle, not beside it. A finger may only stand on a place that has answered."],[10,"The first yes. Right before it stands the last no, and sometimes that is the one you want."]],o=[6],a=[1,3,4,6,7,9],n=`def first_yes(answers: list[int]) -> int:
    """SAY"""
    # your code here
`,r=["answers"],h=`#: {plural(len(answers), "box", "boxes")} along one cable. From outside they all look the same. Which is the first one without power?
def first_yes(answers: list[int]) -> int:
    #= Before the first place the answer is no, because we say so. Nobody ever looks there.
    no = -1
    #= After the last place it is yes, for the same reason. If every single answer is no, this finger stays out here, and that is how you notice.
    #: Is the box dead? Before the first one, no: the power comes from there. After the last one, yes: the pump is dead. Between the two, nobody knows.
    yes = len(answers)
    #= Stop when they stand side by side. If you wait until they meet, the loop never ends: the middle of two neighbours is the left one again, so nothing moves.
    #no: Side by side. {f"Box {no} still has power, and" if no >= 0 else "There is no box before it, and"} {f"box {yes} is dead. The cable is broken between them." if yes < len(answers) else "no box is dead. So the break is after the last one."}
    while yes - no > 1:
        #= Strictly between the two, so it is always a place that has not answered yet. That is why there is no plus 1 and no minus 1 anywhere in this code.
        middle = (no + yes) // 2
        #= Your question goes here, and it is the only line that changes from problem to problem. Is this number at least the target? Is this pace fast enough?
        #+
        #yes: Walk half way and test box {middle}. Is it dead? Yes.
        #no: Walk half way and test box {middle}. Is it dead? No, there is power.
        if answers[middle]:
            #= Onto the middle, not beside it. A finger may only stand on a place that has answered.
            #: \`yes\` moves to {middle}. {"Every box after it is dead too, and nobody has to test them." if yes - no > 1 else "That was the last box between them."}
            yes = middle
        else:
            #: \`no\` moves to {middle}. {"Every box before it has power too, and nobody has to test them." if yes - no > 1 else "That was the last box between them."}
            no = middle
    #= The first yes. Right before it stands the last no, and sometimes that is the one you want.
    return yes
`,i=[{args:[[0,0,0,0,0,0,0,1,1,1,1]],answer:7,error:null,steps:[{l:1,say:"11 boxes along one cable. From outside they all look the same. Which is the first one without power?",v:{answers:[0,0,0,0,0,0,0,1,1,1,1]}},{l:3,say:"Is the box dead? Before the first one, no: the power comes from there. After the last one, yes: the pump is dead. Between the two, nobody knows.",ran:[2,3],v:{no:-1,yes:11}},{l:6,say:"Walk half way and test box 5. Is it dead? No, there is power.",ran:[4,5,6],v:{middle:5},m:[["r","answers",5]],k:1},{l:9,say:"`no` moves to 5. Every box before it has power too, and nobody has to test them.",v:{no:5}},{l:6,say:"Walk half way and test box 8. Is it dead? Yes.",ran:[4,5,6],v:{middle:8},m:[["r","answers",8]],k:2},{l:7,say:"`yes` moves to 8. Every box after it is dead too, and nobody has to test them.",v:{yes:8}},{l:6,say:"Walk half way and test box 6. Is it dead? No, there is power.",ran:[4,5,6],v:{middle:6},m:[["r","answers",6]],k:3},{l:9,say:"`no` moves to 6. Every box before it has power too, and nobody has to test them.",v:{no:6}},{l:6,say:"Walk half way and test box 7. Is it dead? Yes.",ran:[4,5,6],v:{middle:7},m:[["r","answers",7]],k:4},{l:7,say:"`yes` moves to 7. That was the last box between them.",v:{yes:7}},{l:4,say:"Side by side. Box 6 still has power, and box 7 is dead. The cable is broken between them."}],count:4,whole:11},{name:"Dead from the start",args:[[1,1,1,1,1,1]],answer:0,error:null,steps:[{l:1,say:"6 boxes along one cable. From outside they all look the same. Which is the first one without power?",v:{answers:[1,1,1,1,1,1]}},{l:3,say:"Is the box dead? Before the first one, no: the power comes from there. After the last one, yes: the pump is dead. Between the two, nobody knows.",ran:[2,3],v:{no:-1,yes:6}},{l:6,say:"Walk half way and test box 2. Is it dead? Yes.",ran:[4,5,6],v:{middle:2},m:[["r","answers",2]],k:1},{l:7,say:"`yes` moves to 2. Every box after it is dead too, and nobody has to test them.",v:{yes:2}},{l:6,say:"Walk half way and test box 0. Is it dead? Yes.",ran:[4,5,6],v:{middle:0},m:[["r","answers",0]],k:2},{l:7,say:"`yes` moves to 0. That was the last box between them.",v:{yes:0}},{l:4,say:"Side by side. There is no box before it, and box 0 is dead. The cable is broken between them."}],count:2,whole:7},{name:"The cable is fine",args:[[0,0,0,0,0,0,0]],answer:7,error:null,steps:[{l:1,say:"7 boxes along one cable. From outside they all look the same. Which is the first one without power?",v:{answers:[0,0,0,0,0,0,0]}},{l:3,say:"Is the box dead? Before the first one, no: the power comes from there. After the last one, yes: the pump is dead. Between the two, nobody knows.",ran:[2,3],v:{no:-1,yes:7}},{l:6,say:"Walk half way and test box 3. Is it dead? No, there is power.",ran:[4,5,6],v:{middle:3},m:[["r","answers",3]],k:1},{l:9,say:"`no` moves to 3. Every box before it has power too, and nobody has to test them.",v:{no:3}},{l:6,say:"Walk half way and test box 5. Is it dead? No, there is power.",ran:[4,5,6],v:{middle:5},m:[["r","answers",5]],k:2},{l:9,say:"`no` moves to 5. Every box before it has power too, and nobody has to test them.",v:{no:5}},{l:6,say:"Walk half way and test box 6. Is it dead? No, there is power.",ran:[4,5,6],v:{middle:6},m:[["r","answers",6]],k:3},{l:9,say:"`no` moves to 6. That was the last box between them.",v:{no:6}},{l:4,say:"Side by side. Box 6 still has power, and no box is dead. So the break is after the last one."}],count:3,whole:9}],d={made:e,code:s,notes:t,counted:o,said:a,stub:n,params:r,source:h,runs:i};export{s as code,o as counted,d as default,e as made,t as notes,r as params,i as runs,a as said,h as source,n as stub};
