const e="044a60c71a3e",s=`def smallest_failure(tries: list[list[int]]) -> list | None:
    worst = None
    for items in tries:
        got, want = quick(items), slow(items)
        if got == want:
            continue
        if worst is None or len(items) < len(worst):
            worst = items
    return worst


def quick(items: list[int]) -> int:
    best = total = 0
    for item in items:
        total = max(total + item, item)
        best = max(best, total)
    return best


def slow(items: list[int]) -> int:
    ends = range(len(items) + 1)
    return max(sum(items[a:b]) for b in ends for a in range(b))`,t=[[4,"The slow one is the judge. It has to be so plain that you can see it is right."],[7,"Do not stop at the first failure. A short one shows the mistake, and a long one hides it."],[22,"Every stretch there is, added up from nothing. Nobody would hand this in, and nobody can doubt it."]],r=[4],o=[1,4,8,9],n=`def smallest_failure(tries: list[list[int]]) -> list | None:
    """SAY"""
    # your code here
`,a=["tries"],i=`#: {plural(len(tries), 'short list')}, made by luck. Two programs answer each of them. On which short list do they not agree?
def smallest_failure(tries: list[list[int]]) -> list | None:
    worst = None
    for items in tries:
        #= The slow one is the judge. It has to be so plain that you can see it is right.
        #+
        #: {items}. The quick program says {got}, and the slow one says {want}. {"They agree." if got == want else "They do not agree, so one of them is wrong."}
        got, want = quick(items), slow(items)
        if got == want:
            continue
        #= Do not stop at the first failure. A short one shows the mistake, and a long one hides it.
        if worst is None or len(items) < len(worst):
            #: {"This is the shortest failure so far. Keep it, and look for a shorter one." if len(items) > 1 else "Only one number, and still wrong. No failure is easier to read than this."}
            worst = items
    #: {f"The smallest failure is {worst}. Now you can follow the quick program by hand." if worst else "They agreed on every list. That is no proof, but it is a good sign."}
    return worst


def quick(items: list[int]) -> int:
    best = total = 0
    for item in items:
        total = max(total + item, item)
        best = max(best, total)
    return best


def slow(items: list[int]) -> int:
    ends = range(len(items) + 1)
    #= Every stretch there is, added up from nothing. Nobody would hand this in, and nobody can doubt it.
    return max(sum(items[a:b]) for b in ends for a in range(b))
`,l=[{args:[[[3,-2,4],[5,1],[-3,-5,-1],[2,2,-9],[-2,-4],[6],[-2]]],answer:[-2],error:null,calls:[{label:"smallest_failure()",born:0,done:11,ret:[-2],f:"smallest_failure"},{label:"quick()",born:1,up:0,done:1,ret:5,f:"quick"},{label:"slow()",born:1,up:0,done:1,ret:5,f:"slow"},{label:"quick()",born:2,up:0,done:2,ret:6,f:"quick"},{label:"slow()",born:2,up:0,done:2,ret:6,f:"slow"},{label:"quick()",born:3,up:0,done:3,ret:0,f:"quick"},{label:"slow()",born:3,up:0,done:3,ret:-1,f:"slow"},{label:"quick()",born:5,up:0,done:5,ret:4,f:"quick"},{label:"slow()",born:5,up:0,done:5,ret:4,f:"slow"},{label:"quick()",born:6,up:0,done:6,ret:0,f:"quick"},{label:"slow()",born:6,up:0,done:6,ret:-2,f:"slow"},{label:"quick()",born:8,up:0,done:8,ret:6,f:"quick"},{label:"slow()",born:8,up:0,done:8,ret:6,f:"slow"},{label:"quick()",born:9,up:0,done:9,ret:0,f:"quick"},{label:"slow()",born:9,up:0,done:9,ret:-2,f:"slow"}],steps:[{l:1,say:"7 short lists, made by luck. Two programs answer each of them. On which short list do they not agree?",v:{tries:[[3,-2,4],[5,1],[-3,-5,-1],[2,2,-9],[-2,-4],[6],[-2]]}},{l:4,say:"[3, -2, 4]. The quick program says 5, and the slow one says 5. They agree.",ran:[2,3,12,13,14,15,16,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[3,-2,4],got:5,want:5,worst:null},m:[["r","tries",0],["r","tries",0,0],["r","tries",0,1],["r","tries",0,2]],k:1},{l:4,say:"[5, 1]. The quick program says 6, and the slow one says 6. They agree.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[5,1],got:6,want:6},m:[["r","tries",1],["r","tries",1,0],["r","tries",1,1]],k:2},{l:4,say:"[-3, -5, -1]. The quick program says 0, and the slow one says -1. They do not agree, so one of them is wrong.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[-3,-5,-1],got:0,want:-1},m:[["r","tries",2],["r","tries",2,0],["r","tries",2,1],["r","tries",2,2]],k:3},{l:8,say:"This is the shortest failure so far. Keep it, and look for a shorter one.",ran:[5,7,8],v:{worst:[-3,-5,-1]}},{l:4,say:"[2, 2, -9]. The quick program says 4, and the slow one says 4. They agree.",ran:[3,12,13,14,15,16,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[2,2,-9],got:4,want:4},m:[["r","tries",3],["r","tries",3,0],["r","tries",3,1],["r","tries",3,2]],k:4},{l:4,say:"[-2, -4]. The quick program says 0, and the slow one says -2. They do not agree, so one of them is wrong.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[-2,-4],got:0,want:-2},m:[["r","tries",4],["r","tries",4,0],["r","tries",4,1]],k:5},{l:8,say:"This is the shortest failure so far. Keep it, and look for a shorter one.",ran:[5,7,8],v:{worst:[-2,-4]}},{l:4,say:"[6]. The quick program says 6, and the slow one says 6. They agree.",ran:[3,12,13,14,15,16,14,17,20,21,22,4],v:{items:[6],got:6,want:6},m:[["r","tries",5],["r","tries",5,0]],k:6},{l:4,say:"[-2]. The quick program says 0, and the slow one says -2. They do not agree, so one of them is wrong.",ran:[5,6,3,12,13,14,15,16,14,17,20,21,22,4],v:{items:[-2],got:0,want:-2},m:[["r","tries",6],["r","tries",6,0]],k:7},{l:8,say:"Only one number, and still wrong. No failure is easier to read than this.",ran:[5,7,8],v:{worst:[-2]}},{l:9,say:"The smallest failure is [-2]. Now you can follow the quick program by hand.",ran:[3,9],ret:[-2]}],count:7,whole:12},{name:"They always agree",args:[[[1,2,3],[4,-1],[5],[2,-3,4]]],answer:null,error:null,calls:[{label:"smallest_failure()",born:0,done:5,ret:null,f:"smallest_failure"},{label:"quick()",born:1,up:0,done:1,ret:6,f:"quick"},{label:"slow()",born:1,up:0,done:1,ret:6,f:"slow"},{label:"quick()",born:2,up:0,done:2,ret:4,f:"quick"},{label:"slow()",born:2,up:0,done:2,ret:4,f:"slow"},{label:"quick()",born:3,up:0,done:3,ret:5,f:"quick"},{label:"slow()",born:3,up:0,done:3,ret:5,f:"slow"},{label:"quick()",born:4,up:0,done:4,ret:4,f:"quick"},{label:"slow()",born:4,up:0,done:4,ret:4,f:"slow"}],steps:[{l:1,say:"4 short lists, made by luck. Two programs answer each of them. On which short list do they not agree?",v:{tries:[[1,2,3],[4,-1],[5],[2,-3,4]]}},{l:4,say:"[1, 2, 3]. The quick program says 6, and the slow one says 6. They agree.",ran:[2,3,12,13,14,15,16,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[1,2,3],got:6,want:6,worst:null},m:[["r","tries",0],["r","tries",0,0],["r","tries",0,1],["r","tries",0,2]],k:1},{l:4,say:"[4, -1]. The quick program says 4, and the slow one says 4. They agree.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[4,-1],got:4,want:4},m:[["r","tries",1],["r","tries",1,0],["r","tries",1,1]],k:2},{l:4,say:"[5]. The quick program says 5, and the slow one says 5. They agree.",ran:[5,6,3,12,13,14,15,16,14,17,20,21,22,4],v:{items:[5],got:5,want:5},m:[["r","tries",2],["r","tries",2,0]],k:3},{l:4,say:"[2, -3, 4]. The quick program says 4, and the slow one says 4. They agree.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[2,-3,4],got:4,want:4},m:[["r","tries",3],["r","tries",3,0],["r","tries",3,1],["r","tries",3,2]],k:4},{l:9,say:"They agreed on every list. That is no proof, but it is a good sign.",ran:[5,6,3,9],ret:null}],count:4,whole:6},{name:"The first one is the smallest",args:[[[-1],[2,3],[-4,-2],[7,-1]]],answer:[-1],error:null,calls:[{label:"smallest_failure()",born:0,done:6,ret:[-1],f:"smallest_failure"},{label:"quick()",born:1,up:0,done:1,ret:0,f:"quick"},{label:"slow()",born:1,up:0,done:1,ret:-1,f:"slow"},{label:"quick()",born:3,up:0,done:3,ret:5,f:"quick"},{label:"slow()",born:3,up:0,done:3,ret:5,f:"slow"},{label:"quick()",born:4,up:0,done:4,ret:0,f:"quick"},{label:"slow()",born:4,up:0,done:4,ret:-2,f:"slow"},{label:"quick()",born:5,up:0,done:5,ret:7,f:"quick"},{label:"slow()",born:5,up:0,done:5,ret:7,f:"slow"}],steps:[{l:1,say:"4 short lists, made by luck. Two programs answer each of them. On which short list do they not agree?",v:{tries:[[-1],[2,3],[-4,-2],[7,-1]]}},{l:4,say:"[-1]. The quick program says 0, and the slow one says -1. They do not agree, so one of them is wrong.",ran:[2,3,12,13,14,15,16,14,17,20,21,22,4],v:{items:[-1],got:0,want:-1,worst:null},m:[["r","tries",0],["r","tries",0,0]],k:1},{l:8,say:"Only one number, and still wrong. No failure is easier to read than this.",ran:[5,7,8],v:{worst:[-1]}},{l:4,say:"[2, 3]. The quick program says 5, and the slow one says 5. They agree.",ran:[3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[2,3],got:5,want:5},m:[["r","tries",1],["r","tries",1,0],["r","tries",1,1]],k:2},{l:4,say:"[-4, -2]. The quick program says 0, and the slow one says -2. They do not agree, so one of them is wrong.",ran:[5,6,3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[-4,-2],got:0,want:-2},m:[["r","tries",2],["r","tries",2,0],["r","tries",2,1]],k:3},{l:4,say:"[7, -1]. The quick program says 7, and the slow one says 7. They agree.",ran:[5,7,3,12,13,14,15,16,14,15,16,14,17,20,21,22,4],v:{items:[7,-1],got:7,want:7},m:[["r","tries",3],["r","tries",3,0],["r","tries",3,1]],k:4},{l:9,say:"The smallest failure is [-1]. Now you can follow the quick program by hand.",ran:[5,6,3,9],ret:[-1]}],count:4,whole:7}],u={made:e,code:s,notes:t,counted:r,said:o,stub:n,params:a,source:i,runs:l};export{s as code,r as counted,u as default,e as made,t as notes,a as params,l as runs,o as said,i as source,n as stub};
