const e="e15c37e74c7d",s=`import random


def kth_best(scores: list[int], k: int) -> int:
    while True:
        bigger, same, smaller = [], [], []
        pivot = random.choice(scores)
        for score in scores:
            if score > pivot:
                bigger.append(score)
            elif score < pivot:
                smaller.append(score)
            else:
                same.append(score)
        if k <= len(bigger):
            scores = bigger
        elif k <= len(bigger) + len(same):
            return pivot
        else:
            k -= len(bigger) + len(same)
            scores = smaller`,t=[[7,"Chosen by luck. Then nobody can prepare a list that is split badly every time."],[9,"Everybody is compared with the pivot, and with nobody else. The order inside a group stays unknown, because nobody needs it."],[15,"The size of a group is enough to know which places it fills."],[20,"Those in front are gone, so the place has to be counted from the new beginning."]],o=[9],r=[4,7,10,12,14,15,17],a=`def kth_best(scores: list[int], k: int) -> int:
    """SAY"""
    # your code here
`,n=["scores","k"],i=`import random


#: {plural(len(scores), 'score')}, in no order. Who stands on place {k}? Nobody asked about the other places.
def kth_best(scores: list[int], k: int) -> int:
    while True:
        bigger, same, smaller = [], [], []
        #= Chosen by luck. Then nobody can prepare a list that is split badly every time.
        #: Pick one by luck: {pivot}. This is the pivot. {f"Compare all {len(scores)} with it." if len(scores) > 1 else "Nobody else is left."}
        pivot = random.choice(scores)
        for score in scores:
            #= Everybody is compared with the pivot, and with nobody else. The order inside a group stays unknown, because nobody needs it.
            #+
            if score > pivot:
                #: {score} is bigger than {pivot}. So it stands somewhere in front of it.
                bigger.append(score)
            elif score < pivot:
                #: {score} is smaller than {pivot}. So it stands somewhere behind it.
                smaller.append(score)
            else:
                #: {f"{score} is the pivot itself." if len(same) == 1 else f"Another {score}. It will stand beside the pivot."}
                same.append(score)
        #= The size of a group is enough to know which places it fills.
        #yes: The gap that is left is the place of {pivot}, for good. But we want a place in front of it. So go on with the {plural(len(bigger), "bigger one")}, and send all the others home.
        if k <= len(bigger):
            scores = bigger
        #yes: The gap that is left is the very place we want. It belongs to {pivot}, and that is the answer.
        #no: The gap that is left is the place of {pivot}, for good. But we want a place behind it. So go on with the {plural(len(smaller), "smaller one")}, and send all the others home.
        elif k <= len(bigger) + len(same):
            return pivot
        else:
            #= Those in front are gone, so the place has to be counted from the new beginning.
            k -= len(bigger) + len(same)
            scores = smaller
`,l=[{args:[[41,67,23,88,52,75,9,60,34],3],answer:67,error:null,steps:[{l:4,say:"9 scores, in no order. Who stands on place 3? Nobody asked about the other places.",v:{scores:[41,67,23,88,52,75,9,60,34],k:3}},{l:7,say:"Pick one by luck: 52. This is the pivot. Compare all 9 with it.",ran:[5,6,7],v:{pivot:52,bigger:[],same:[],smaller:[]}},{l:12,say:"41 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41]},m:[["r","scores",0]],k:1},{l:10,say:"67 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67]},m:[["r","scores",1]],k:2},{l:12,say:"23 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23]},m:[["r","scores",2]],k:3},{l:10,say:"88 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88]},m:[["r","scores",3]],k:4},{l:14,say:"52 is the pivot itself.",ran:[8,9,11,14],v:{same:[52]},m:[["r","scores",4]],k:5},{l:10,say:"75 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88,75]},m:[["r","scores",5]],k:6},{l:12,say:"9 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23,9]},m:[["r","scores",6]],k:7},{l:10,say:"60 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88,75,60]},m:[["r","scores",7]],k:8},{l:12,say:"34 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23,9,34]},m:[["r","scores",8]],k:9},{l:15,say:"The gap that is left is the place of 52, for good. But we want a place in front of it. So go on with the 4 bigger ones, and send all the others home.",ran:[8,15]},{l:7,say:"Pick one by luck: 75. This is the pivot. Compare all 4 with it.",ran:[16,5,6,7],v:{scores:[67,88,75,60],pivot:75,bigger:[],same:[],smaller:[]}},{l:12,say:"67 is smaller than 75. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[67]},m:[["r","scores",0]],k:10},{l:10,say:"88 is bigger than 75. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[88]},m:[["r","scores",1]],k:11},{l:14,say:"75 is the pivot itself.",ran:[8,9,11,14],v:{same:[75]},m:[["r","scores",2]],k:12},{l:12,say:"60 is smaller than 75. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[67,60]},m:[["r","scores",3]],k:13},{l:17,say:"The gap that is left is the place of 75, for good. But we want a place behind it. So go on with the 2 smaller ones, and send all the others home.",ran:[8,15,17]},{l:7,say:"Pick one by luck: 67. This is the pivot. Compare all 2 with it.",ran:[20,21,5,6,7],v:{scores:[67,60],k:1,pivot:67,bigger:[],same:[],smaller:[]}},{l:14,say:"67 is the pivot itself.",ran:[8,9,11,14],v:{same:[67]},m:[["r","scores",0]],k:14},{l:12,say:"60 is smaller than 67. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[60]},m:[["r","scores",1]],k:15},{l:17,say:"The gap that is left is the very place we want. It belongs to 67, and that is the answer.",ran:[8,15,17]}],count:15,whole:22},{name:"The best of all",args:[[41,67,23,88,52],1],answer:88,error:null,steps:[{l:4,say:"5 scores, in no order. Who stands on place 1? Nobody asked about the other places.",v:{scores:[41,67,23,88,52],k:1}},{l:7,say:"Pick one by luck: 52. This is the pivot. Compare all 5 with it.",ran:[5,6,7],v:{pivot:52,bigger:[],same:[],smaller:[]}},{l:12,say:"41 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41]},m:[["r","scores",0]],k:1},{l:10,say:"67 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67]},m:[["r","scores",1]],k:2},{l:12,say:"23 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23]},m:[["r","scores",2]],k:3},{l:10,say:"88 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88]},m:[["r","scores",3]],k:4},{l:14,say:"52 is the pivot itself.",ran:[8,9,11,14],v:{same:[52]},m:[["r","scores",4]],k:5},{l:15,say:"The gap that is left is the place of 52, for good. But we want a place in front of it. So go on with the 2 bigger ones, and send all the others home.",ran:[8,15]},{l:7,say:"Pick one by luck: 88. This is the pivot. Compare all 2 with it.",ran:[16,5,6,7],v:{scores:[67,88],pivot:88,bigger:[],same:[],smaller:[]}},{l:12,say:"67 is smaller than 88. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[67]},m:[["r","scores",0]],k:6},{l:14,say:"88 is the pivot itself.",ran:[8,9,11,14],v:{same:[88]},m:[["r","scores",1]],k:7},{l:17,say:"The gap that is left is the very place we want. It belongs to 88, and that is the answer.",ran:[8,15,17]}],count:7,whole:12},{name:"Equal scores",args:[[70,90,50,90,70,80],4],answer:70,error:null,steps:[{l:4,say:"6 scores, in no order. Who stands on place 4? Nobody asked about the other places.",v:{scores:[70,90,50,90,70,80],k:4}},{l:7,say:"Pick one by luck: 70. This is the pivot. Compare all 6 with it.",ran:[5,6,7],v:{pivot:70,bigger:[],same:[],smaller:[]}},{l:14,say:"70 is the pivot itself.",ran:[8,9,11,14],v:{same:[70]},m:[["r","scores",0]],k:1},{l:10,say:"90 is bigger than 70. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[90]},m:[["r","scores",1]],k:2},{l:12,say:"50 is smaller than 70. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[50]},m:[["r","scores",2]],k:3},{l:10,say:"90 is bigger than 70. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[90,90]},m:[["r","scores",3]],k:4},{l:14,say:"Another 70. It will stand beside the pivot.",ran:[8,9,11,14],v:{same:[70,70]},m:[["r","scores",4]],k:5},{l:10,say:"80 is bigger than 70. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[90,90,80]},m:[["r","scores",5]],k:6},{l:17,say:"The gap that is left is the very place we want. It belongs to 70, and that is the answer.",ran:[8,15,17]}],count:6,whole:9},{name:"The one in the middle",args:[[41,67,23,88,52,75,9,60,34],5],answer:52,error:null,steps:[{l:4,say:"9 scores, in no order. Who stands on place 5? Nobody asked about the other places.",v:{scores:[41,67,23,88,52,75,9,60,34],k:5}},{l:7,say:"Pick one by luck: 52. This is the pivot. Compare all 9 with it.",ran:[5,6,7],v:{pivot:52,bigger:[],same:[],smaller:[]}},{l:12,say:"41 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41]},m:[["r","scores",0]],k:1},{l:10,say:"67 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67]},m:[["r","scores",1]],k:2},{l:12,say:"23 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23]},m:[["r","scores",2]],k:3},{l:10,say:"88 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88]},m:[["r","scores",3]],k:4},{l:14,say:"52 is the pivot itself.",ran:[8,9,11,14],v:{same:[52]},m:[["r","scores",4]],k:5},{l:10,say:"75 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88,75]},m:[["r","scores",5]],k:6},{l:12,say:"9 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23,9]},m:[["r","scores",6]],k:7},{l:10,say:"60 is bigger than 52. So it stands somewhere in front of it.",ran:[8,9,10],v:{bigger:[67,88,75,60]},m:[["r","scores",7]],k:8},{l:12,say:"34 is smaller than 52. So it stands somewhere behind it.",ran:[8,9,11,12],v:{smaller:[41,23,9,34]},m:[["r","scores",8]],k:9},{l:17,say:"The gap that is left is the very place we want. It belongs to 52, and that is the answer.",ran:[8,15,17]}],count:9,whole:12}],h={made:e,code:s,notes:t,counted:o,said:r,stub:a,params:n,source:i,runs:l};export{s as code,o as counted,h as default,e as made,t as notes,n as params,l as runs,r as said,i as source,a as stub};
