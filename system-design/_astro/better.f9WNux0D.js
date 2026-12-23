const e="48f2fcdf00f6",t=`def find(times: list[int], target: int) -> int:
    no, yes = -1, len(times) - 1
    while yes - no > 1:
        middle = (no + yes) // 2
        here = times[middle]
        first, last = times[no + 1], times[yes]
        if first <= here:
            go_left = first <= target <= here
        else:
            go_left = target <= here or target > last
        if go_left:
            yes = middle
        else:
            no = middle
    if times and times[yes] == target:
        return yes
    return -1`,s=[[2,"The question has changed a little: does the bus leave at this line, or before it? If there is such a bus, the last line has to say yes."],[7,"There is only one fall. If the left half does not end lower than it began, the fall is not in there."],[8,"A half in order can be asked by its two ends. What is not between them is not in it."],[10,"The same for the right half. Too low for it, or too high, and the bus must be on the left."],[15,"Only one line is left. Look whether the bus really stands there."]],i=[4],n=[1,2,7,12,14,16,17],l=`def find(times: list[int], target: int) -> int:
    """SAY"""
    # your code here
`,o=["times","target"],a=`#: Is there a bus at {target}? The board falls once, at midnight. So cut it in the middle: one half must be without the fall.
def find(times: list[int], target: int) -> int:
    #= The question has changed a little: does the bus leave at this line, or before it? If there is such a bus, the last line has to say yes.
    #: \`no\` stands before the board. \`yes\` may stand on its last line: if the bus is on the board at all, it is there or before.
    no, yes = -1, len(times) - 1
    while yes - no > 1:
        #+
        middle = (no + yes) // 2
        here = times[middle]
        first, last = times[no + 1], times[yes]
        #= There is only one fall. If the left half does not end lower than it began, the fall is not in there.
        #yes: {f"The middle is {here}. From {first} up to {here} nothing falls, so the left half is in order. Is {target} between those two?" if middle > no + 1 else f"The left half is a single line, {here}. A single line is always in order. Is it {target}?"}
        #no: The middle is {here}, which is less than {first}. So the fall is on the left, and the right half is in order. Is {target} between {here} and {last}?
        if first <= here:
            #= A half in order can be asked by its two ends. What is not between them is not in it.
            go_left = first <= target <= here
        else:
            #= The same for the right half. Too low for it, or too high, and the bus must be on the left.
            go_left = target <= here or target > last
        if go_left:
            #: {"Yes. So this is the half to look in." if first <= here else "No. So it can only be in the other half."} \`yes\` moves to line {middle}.
            yes = middle
        else:
            #: {"No. So it can only be in the other half." if first <= here else "Yes. So this is the half to look in."} \`no\` moves to line {middle}.
            no = middle
    #= Only one line is left. Look whether the bus really stands there.
    if times and times[yes] == target:
        #: Side by side. The only line left is {yes}, and there is the bus at {target}.
        return yes
    #: Side by side. The only line left says {times[yes] if times else "nothing"}, so there is no bus at {target}.
    return -1
`,r=[{args:[[11,13,14,16,18,20,22,0,5,7,9],5],answer:8,error:null,steps:[{l:1,say:"Is there a bus at 5? The board falls once, at midnight. So cut it in the middle: one half must be without the fall.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:5}},{l:2,say:"`no` stands before the board. `yes` may stand on its last line: if the bus is on the board at all, it is there or before.",v:{no:-1,yes:10}},{l:7,say:"The middle is 18. From 11 up to 18 nothing falls, so the left half is in order. Is 5 between those two?",ran:[3,4,5,6,7],v:{middle:4},m:[["r","times",4],["r","times",0],["r","times",10]],k:1},{l:14,say:"No. So it can only be in the other half. `no` moves to line 4.",ran:[8,11,14],v:{no:4}},{l:7,say:"The middle is 0, which is less than 20. So the fall is on the left, and the right half is in order. Is 5 between 0 and 9?",ran:[3,4,5,6,7],v:{middle:7},m:[["r","times",7],["r","times",5],["r","times",10]],k:2},{l:14,say:"Yes. So this is the half to look in. `no` moves to line 7.",ran:[10,11,14],v:{no:7}},{l:7,say:"The left half is a single line, 5. A single line is always in order. Is it 5?",ran:[3,4,5,6,7],v:{middle:8},m:[["r","times",8],["r","times",8],["r","times",10]],k:3},{l:12,say:"Yes. So this is the half to look in. `yes` moves to line 8.",ran:[8,11,12],v:{yes:8}},{l:16,say:"Side by side. The only line left is 8, and there is the bus at 5.",ran:[3,15,16],v:{returned:8},m:[["r","times",8]],ret:8}],count:3,whole:9},{name:"Before midnight",args:[[11,13,14,16,18,20,22,0,5,7,9],20],answer:5,error:null,steps:[{l:1,say:"Is there a bus at 20? The board falls once, at midnight. So cut it in the middle: one half must be without the fall.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:20}},{l:2,say:"`no` stands before the board. `yes` may stand on its last line: if the bus is on the board at all, it is there or before.",v:{no:-1,yes:10}},{l:7,say:"The middle is 18. From 11 up to 18 nothing falls, so the left half is in order. Is 20 between those two?",ran:[3,4,5,6,7],v:{middle:4},m:[["r","times",4],["r","times",0],["r","times",10]],k:1},{l:14,say:"No. So it can only be in the other half. `no` moves to line 4.",ran:[8,11,14],v:{no:4}},{l:7,say:"The middle is 0, which is less than 20. So the fall is on the left, and the right half is in order. Is 20 between 0 and 9?",ran:[3,4,5,6,7],v:{middle:7},m:[["r","times",7],["r","times",5],["r","times",10]],k:2},{l:12,say:"No. So it can only be in the other half. `yes` moves to line 7.",ran:[10,11,12],v:{yes:7}},{l:7,say:"The left half is a single line, 20. A single line is always in order. Is it 20?",ran:[3,4,5,6,7],v:{middle:5},m:[["r","times",5],["r","times",5],["r","times",7]],k:3},{l:12,say:"Yes. So this is the half to look in. `yes` moves to line 5.",ran:[8,11,12],v:{yes:5}},{l:16,say:"Side by side. The only line left is 5, and there is the bus at 20.",ran:[3,15,16],v:{returned:5},m:[["r","times",5]],ret:5}],count:3,whole:9},{name:"In the first half",args:[[11,13,14,16,18,20,22,0,5,7,9],14],answer:2,error:null,steps:[{l:1,say:"Is there a bus at 14? The board falls once, at midnight. So cut it in the middle: one half must be without the fall.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:14}},{l:2,say:"`no` stands before the board. `yes` may stand on its last line: if the bus is on the board at all, it is there or before.",v:{no:-1,yes:10}},{l:7,say:"The middle is 18. From 11 up to 18 nothing falls, so the left half is in order. Is 14 between those two?",ran:[3,4,5,6,7],v:{middle:4},m:[["r","times",4],["r","times",0],["r","times",10]],k:1},{l:12,say:"Yes. So this is the half to look in. `yes` moves to line 4.",ran:[8,11,12],v:{yes:4}},{l:7,say:"The middle is 13. From 11 up to 13 nothing falls, so the left half is in order. Is 14 between those two?",ran:[3,4,5,6,7],v:{middle:1},m:[["r","times",1],["r","times",0],["r","times",4]],k:2},{l:14,say:"No. So it can only be in the other half. `no` moves to line 1.",ran:[8,11,14],v:{no:1}},{l:7,say:"The left half is a single line, 14. A single line is always in order. Is it 14?",ran:[3,4,5,6,7],v:{middle:2},m:[["r","times",2],["r","times",2],["r","times",4]],k:3},{l:12,say:"Yes. So this is the half to look in. `yes` moves to line 2.",ran:[8,11,12],v:{yes:2}},{l:16,say:"Side by side. The only line left is 2, and there is the bus at 14.",ran:[3,15,16],v:{returned:2},m:[["r","times",2]],ret:2}],count:3,whole:9},{name:"No such bus",args:[[11,13,14,16,18,20,22,0,5,7,9],8],answer:-1,error:null,steps:[{l:1,say:"Is there a bus at 8? The board falls once, at midnight. So cut it in the middle: one half must be without the fall.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:8}},{l:2,say:"`no` stands before the board. `yes` may stand on its last line: if the bus is on the board at all, it is there or before.",v:{no:-1,yes:10}},{l:7,say:"The middle is 18. From 11 up to 18 nothing falls, so the left half is in order. Is 8 between those two?",ran:[3,4,5,6,7],v:{middle:4},m:[["r","times",4],["r","times",0],["r","times",10]],k:1},{l:14,say:"No. So it can only be in the other half. `no` moves to line 4.",ran:[8,11,14],v:{no:4}},{l:7,say:"The middle is 0, which is less than 20. So the fall is on the left, and the right half is in order. Is 8 between 0 and 9?",ran:[3,4,5,6,7],v:{middle:7},m:[["r","times",7],["r","times",5],["r","times",10]],k:2},{l:14,say:"Yes. So this is the half to look in. `no` moves to line 7.",ran:[10,11,14],v:{no:7}},{l:7,say:"The left half is a single line, 5. A single line is always in order. Is it 8?",ran:[3,4,5,6,7],v:{middle:8},m:[["r","times",8],["r","times",8],["r","times",10]],k:3},{l:14,say:"No. So it can only be in the other half. `no` moves to line 8.",ran:[8,11,14],v:{no:8}},{l:7,say:"The left half is a single line, 7. A single line is always in order. Is it 8?",ran:[3,4,5,6,7],v:{middle:9},m:[["r","times",9],["r","times",9],["r","times",10]],k:4},{l:14,say:"No. So it can only be in the other half. `no` moves to line 9.",ran:[8,11,14],v:{no:9}},{l:17,say:"Side by side. The only line left says 9, so there is no bus at 8.",ran:[3,15,17],v:{returned:-1},m:[["r","times",10]],ret:-1}],count:4,whole:11}],h={made:e,code:t,notes:s,counted:i,said:n,stub:l,params:o,source:a,runs:r};export{t as code,i as counted,h as default,e as made,s as notes,o as params,r as runs,n as said,a as source,l as stub};
