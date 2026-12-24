const e="783d45e063ab",t=`from collections import deque


def finish_order(pages: list[int]) -> list[int]:
    left = pages[:]
    waiting = deque(range(len(pages)))
    done = []
    while waiting:
        job = waiting.popleft()
        left[job] -= 1
        if left[job] > 0:
            waiting.append(job)
        else:
            done.append(job)
    return done`,o=[[5,"A copy. Without `[:]` we would count down the list of the caller."],[6,"A `deque` takes any row of things. Here it takes the numbers of the jobs, from 0 on."],[9,"The only line that has changed. Nobody moves up, because a `deque` remembers where its front is."]],n=[9],a=[4,9,12,14],s=`def finish_order(pages: list[int]) -> list[int]:
    """SAY"""
    # your code here
`,r=["pages"],i=`from collections import deque


#: The same {plural(len(pages), "job")} at the same printer. This time the line is a \`deque\`, which is open at both ends.
def finish_order(pages: list[int]) -> list[int]:
    #= A copy. Without \`[:]\` we would count down the list of the caller.
    left = pages[:]
    #= A \`deque\` takes any row of things. Here it takes the numbers of the jobs, from 0 on.
    waiting = deque(range(len(pages)))
    done = []
    while waiting:
        #= The only line that has changed. Nobody moves up, because a \`deque\` remembers where its front is.
        #+
        #: Take job {job} from the front. {"Everybody else stays where they are." if waiting else "Nobody is behind it."}
        job = waiting.popleft()
        left[job] -= 1
        if left[job] > 0:
            #: Job {job} needs {left[job]} more, so it goes to the back.
            waiting.append(job)
        else:
            #: Job {job} is finished.
            done.append(job)
    return done
`,l=[{args:[[2,1,3,1,2]],answer:[1,3,0,4,2],error:null,steps:[{l:4,say:"The same 5 jobs at the same printer. This time the line is a `deque`, which is open at both ends.",v:{pages:[2,1,3,1,2]}},{l:9,say:"Take job 0 from the front. Everybody else stays where they are.",ran:[5,6,7,8,9],v:{waiting:[1,2,3,4],left:[2,1,3,1,2],done:[],job:0},m:[["r","pages",{":":[0,5]}]],k:1},{l:12,say:"Job 0 needs 1 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[1,2,3,4,0],left:[1,1,3,1,2]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 1 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2,3,4,0],job:1},k:2},{l:14,say:"Job 1 is finished.",ran:[10,11,14],v:{left:[1,0,3,1,2],done:[1]},m:[["w","left",1],["r","left",1]]},{l:9,say:"Take job 2 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[3,4,0],job:2},k:3},{l:12,say:"Job 2 needs 2 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[3,4,0,2],left:[1,0,2,1,2]},m:[["w","left",2],["r","left",2]]},{l:9,say:"Take job 3 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[4,0,2],job:3},k:4},{l:14,say:"Job 3 is finished.",ran:[10,11,14],v:{left:[1,0,2,0,2],done:[1,3]},m:[["w","left",3],["r","left",3]]},{l:9,say:"Take job 4 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[0,2],job:4},k:5},{l:12,say:"Job 4 needs 1 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[0,2,4],left:[1,0,2,0,1]},m:[["w","left",4],["r","left",4]]},{l:9,say:"Take job 0 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2,4],job:0},k:6},{l:14,say:"Job 0 is finished.",ran:[10,11,14],v:{left:[0,0,2,0,1],done:[1,3,0]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 2 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[4],job:2},k:7},{l:12,say:"Job 2 needs 1 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[4,2],left:[0,0,1,0,1]},m:[["w","left",2],["r","left",2]]},{l:9,say:"Take job 4 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2],job:4},k:8},{l:14,say:"Job 4 is finished.",ran:[10,11,14],v:{left:[0,0,1,0,0],done:[1,3,0,4]},m:[["w","left",4],["r","left",4]]},{l:9,say:"Take job 2 from the front. Nobody is behind it.",ran:[8,9],v:{waiting:[],job:2},k:9},{l:14,say:"Job 2 is finished.",ran:[10,11,14],v:{left:[0,0,0,0,0],done:[1,3,0,4,2]},m:[["w","left",2],["r","left",2]]}],count:9,whole:19},{name:"One page each",args:[[1,1,1,1]],answer:[0,1,2,3],error:null,steps:[{l:4,say:"The same 4 jobs at the same printer. This time the line is a `deque`, which is open at both ends.",v:{pages:[1,1,1,1]}},{l:9,say:"Take job 0 from the front. Everybody else stays where they are.",ran:[5,6,7,8,9],v:{waiting:[1,2,3],left:[1,1,1,1],done:[],job:0},m:[["r","pages",{":":[0,4]}]],k:1},{l:14,say:"Job 0 is finished.",ran:[10,11,14],v:{left:[0,1,1,1],done:[0]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 1 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2,3],job:1},k:2},{l:14,say:"Job 1 is finished.",ran:[10,11,14],v:{left:[0,0,1,1],done:[0,1]},m:[["w","left",1],["r","left",1]]},{l:9,say:"Take job 2 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[3],job:2},k:3},{l:14,say:"Job 2 is finished.",ran:[10,11,14],v:{left:[0,0,0,1],done:[0,1,2]},m:[["w","left",2],["r","left",2]]},{l:9,say:"Take job 3 from the front. Nobody is behind it.",ran:[8,9],v:{waiting:[],job:3},k:4},{l:14,say:"Job 3 is finished.",ran:[10,11,14],v:{left:[0,0,0,0],done:[0,1,2,3]},m:[["w","left",3],["r","left",3]]}],count:4,whole:9},{name:"One long job",args:[[4,1,2]],answer:[1,2,0],error:null,steps:[{l:4,say:"The same 3 jobs at the same printer. This time the line is a `deque`, which is open at both ends.",v:{pages:[4,1,2]}},{l:9,say:"Take job 0 from the front. Everybody else stays where they are.",ran:[5,6,7,8,9],v:{waiting:[1,2],left:[4,1,2],done:[],job:0},m:[["r","pages",{":":[0,3]}]],k:1},{l:12,say:"Job 0 needs 3 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[1,2,0],left:[3,1,2]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 1 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2,0],job:1},k:2},{l:14,say:"Job 1 is finished.",ran:[10,11,14],v:{left:[3,0,2],done:[1]},m:[["w","left",1],["r","left",1]]},{l:9,say:"Take job 2 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[0],job:2},k:3},{l:12,say:"Job 2 needs 1 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[0,2],left:[3,0,1]},m:[["w","left",2],["r","left",2]]},{l:9,say:"Take job 0 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[2],job:0},k:4},{l:12,say:"Job 0 needs 2 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[2,0],left:[2,0,1]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 2 from the front. Everybody else stays where they are.",ran:[8,9],v:{waiting:[0],job:2},k:5},{l:14,say:"Job 2 is finished.",ran:[10,11,14],v:{left:[2,0,0],done:[1,2]},m:[["w","left",2],["r","left",2]]},{l:9,say:"Take job 0 from the front. Nobody is behind it.",ran:[8,9],v:{waiting:[],job:0},k:6},{l:12,say:"Job 0 needs 1 more, so it goes to the back.",ran:[10,11,12],v:{waiting:[0],left:[1,0,0]},m:[["w","left",0],["r","left",0]]},{l:9,say:"Take job 0 from the front. Nobody is behind it.",ran:[8,9],v:{waiting:[]},k:7},{l:14,say:"Job 0 is finished.",ran:[10,11,14],v:{left:[0,0,0],done:[1,2,0]},m:[["w","left",0],["r","left",0]]}],count:7,whole:15}],f={made:e,code:t,notes:o,counted:n,said:a,stub:s,params:r,source:i,runs:l};export{t as code,n as counted,f as default,e as made,o as notes,r as params,l as runs,a as said,i as source,s as stub};
