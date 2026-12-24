const e="a003c61adeba",n=`def serve(items: list, order: str) -> list:
    line, lock, got = [], [], {}

    def enter(me):
        while lock:
            yield
        lock.append(me)
        yield

    def take(me):
        while me not in got:
            yield from enter(me)
            if line:
                got[me] = line.pop(0)
            lock.clear()
            yield

    def put():
        for item in items:
            yield from enter('P')
            line.append(item)
            lock.clear()
            yield

    run = {'A': take('A'), 'B': take('B'), 'P': put()}
    for turn, who in enumerate(order + 'ABP' * 20):
        next(run[who], None)
    return [got['A'], got['B']]`,t=[],a=[13],o=[1,6,8,15,22,28],l=`def serve(items: list, order: str) -> list:
    """SAY"""
    # your code here
`,r=["items","order"],s=[{args:[[7,4],"AABBAABBPPABABBPPBB"],answer:[7,4],error:null,calls:[{label:"serve(AABBAABBPPABABBPPBB)",born:0,done:20,ret:[7,4],f:"serve"},{label:"take(A)",born:1,up:0,done:20,ret:null,args:{me:"A"},f:"take"},{label:"enter(A)",born:1,up:1,done:2,ret:null,args:{me:"A"},f:"enter"},{label:"take(B)",born:3,up:0,done:20,ret:null,args:{me:"B"},f:"take"},{label:"enter(B)",born:3,up:3,done:4,ret:null,args:{me:"B"},f:"enter"},{label:"enter(A)",born:5,up:1,done:6,ret:null,args:{me:"A"},f:"enter",again:2},{label:"enter(B)",born:7,up:3,done:8,ret:null,args:{me:"B"},f:"enter",again:4},{label:"put()",born:9,up:0,done:20,ret:null,f:"put"},{label:"enter(P)",born:9,up:7,done:10,ret:null,args:{me:"P"},f:"enter"},{label:"enter(A)",born:11,up:1,done:13,ret:null,args:{me:"A"},f:"enter",again:2},{label:"enter(B)",born:12,up:3,done:15,ret:null,args:{me:"B"},f:"enter",again:4},{label:"enter(P)",born:16,up:7,done:17,ret:null,args:{me:"P"},f:"enter",again:8},{label:"enter(B)",born:18,up:3,done:19,ret:null,args:{me:"B"},f:"enter",again:4}],steps:[{l:1,say:"The same three: A and B take, P puts. Nobody can sleep here, so whoever finds nothing asks again.",v:{order:"AABBAABBPPABABBPPBB"}},{l:8,say:"A takes the lock.",ran:[2,4,10,18,25,26,10,11,4,5,7,8],v:{line:[],lock:["A"],got:{"%":[]},who:"A",turn:0},m:[["m","got","A"]],c:2},{l:15,say:"A looks at the line, finds nothing, and gives the lock back. In a moment A will ask again.",ran:[12,27,26,13,15],v:{lock:[],turn:1},c:1,k:1},{l:8,say:"B takes the lock.",ran:[16,27,26,10,11,4,5,7,8],v:{lock:["B"],who:"B",turn:2},m:[["m","got","B"]],c:4},{l:15,say:"B looks at the line, finds nothing, and gives the lock back. In a moment B will ask again.",ran:[12,27,26,13,15],v:{lock:[],turn:3},c:3,k:2},{l:8,say:"A takes the lock.",ran:[16,27,26,11,4,5,7,8],v:{lock:["A"],who:"A",turn:4},m:[["m","got","A"]],c:5},{l:15,say:"A looks at the line, finds nothing, and gives the lock back. In a moment A will ask again.",ran:[12,27,26,13,15],v:{lock:[],turn:5},c:1,k:3},{l:8,say:"B takes the lock.",ran:[16,27,26,11,4,5,7,8],v:{lock:["B"],who:"B",turn:6},m:[["m","got","B"]],c:6},{l:15,say:"B looks at the line, finds nothing, and gives the lock back. In a moment B will ask again.",ran:[12,27,26,13,15],v:{lock:[],turn:7},c:3,k:4},{l:8,say:"P takes the lock.",ran:[16,27,26,18,19,4,5,7,8],v:{lock:["P"],who:"P",turn:8},c:8},{l:22,say:"P puts 7 on the line and gives the lock back.",ran:[20,27,26,21,22],v:{line:[7],lock:[],turn:9},c:7},{l:8,say:"A takes the lock.",ran:[23,27,26,11,4,5,7,8],v:{lock:["A"],who:"A",turn:10},m:[["m","got","A"]],c:9},{l:6,say:"B wants the lock. A has it, so B can do nothing now.",ran:[12,27,26,11,4,5,6],v:{who:"B",turn:11},m:[["m","got","B"]],c:10},{l:15,say:"A looks at the line, takes 7, and gives the lock back.",ran:[12,27,26,13,14,15],v:{line:[],lock:[],got:{"%":[["A",7]]},who:"A",turn:12},m:[["w","got","A"]],c:1,k:5},{l:8,say:"B takes the lock.",ran:[16,27,26,5,7,8],v:{lock:["B"],who:"B",turn:13},c:10},{l:15,say:"B looks at the line, finds nothing, and gives the lock back. In a moment B will ask again.",ran:[27,26,13,15],v:{lock:[],turn:14},c:3,k:6},{l:8,say:"P takes the lock.",ran:[16,27,26,19,4,5,7,8],v:{lock:["P"],who:"P",turn:15},c:11},{l:22,say:"P puts 4 on the line and gives the lock back.",ran:[20,27,26,21,22],v:{line:[4],lock:[],turn:16},c:7},{l:8,say:"B takes the lock.",ran:[23,27,26,11,4,5,7,8],v:{lock:["B"],who:"B",turn:17},m:[["m","got","B"]],c:12},{l:15,say:"B looks at the line, takes 4, and gives the lock back.",ran:[12,27,26,13,14,15],v:{line:[],lock:[],got:{"%":[["A",7],["B",4]]},turn:18},m:[["w","got","B"]],c:3,k:7},{l:28,say:"A has 7 and B has 4.",ran:[26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,27,26,28],v:{who:"P",turn:78},m:[["r","got","A"],["r","got","B"],["r","got","A"],["r","got","B"]],ret:[7,4]}],count:7,whole:21}],k={made:e,code:n,notes:t,counted:a,said:o,stub:l,params:r,runs:s};export{n as code,a as counted,k as default,e as made,t as notes,r as params,s as runs,o as said,l as stub};
