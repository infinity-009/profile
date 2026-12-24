const e="622f37403836",l=`def least_cable(stalls: list[list]) -> int:
    pairs = []
    for a in range(len(stalls)):
        for b in range(a + 1, len(stalls)):
            pairs.append((distance(stalls[a], stalls[b]), a, b))
    follows = list(range(len(stalls)))

    def leader(i):
        while follows[i] != i:
            follows[i] = follows[follows[i]]
            i = follows[i]
        return i

    cables, total = [], 0
    for length, a, b in sorted(pairs):
        first, second = leader(a), leader(b)
        if first == second:
            continue
        follows[first] = second
        cables.append((a, b))
        total += length
        if len(cables) == len(stalls) - 1:
            break
    return total


def distance(p, q):
    return abs(p[0] - q[0]) + abs(p[1] - q[1])`,s=[[17,"Two stalls with the same leader are joined already. Another cable between them would close a loop."]],a=[5],t=[1,17,21,24],r=`def least_cable(stalls: list[list]) -> int:
    """SAY"""
    # your code here
`,n=["stalls"],o=[{args:[[[6,4],[9,1],[4,3],[0,5],[1,2],[2,0]]],answer:20,error:null,calls:[{label:"least_cable()",born:0,done:7,ret:20,f:"least_cable"},{label:"distance()",born:1,up:0,done:1,ret:6,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:3,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:7,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:7,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:8,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:7,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:13,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:9,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:8,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:6,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:4,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:5,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:4,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:7,f:"distance"},{label:"distance()",born:1,up:0,done:1,ret:3,f:"distance"},{label:"leader(0)",born:1,up:0,done:1,ret:0,args:{i:0},f:"leader"},{label:"leader(2)",born:1,up:0,done:1,ret:2,args:{i:2},f:"leader"},{label:"leader(4)",born:2,up:0,done:2,ret:4,args:{i:4},f:"leader"},{label:"leader(5)",born:2,up:0,done:2,ret:5,args:{i:5},f:"leader"},{label:"leader(2)",born:3,up:0,done:3,ret:2,args:{i:2},f:"leader",again:17},{label:"leader(4)",born:3,up:0,done:3,ret:5,args:{i:4},f:"leader",again:18},{label:"leader(3)",born:4,up:0,done:4,ret:3,args:{i:3},f:"leader"},{label:"leader(4)",born:4,up:0,done:4,ret:5,args:{i:4},f:"leader",again:18},{label:"leader(2)",born:5,up:0,done:5,ret:5,args:{i:2},f:"leader",again:17},{label:"leader(5)",born:5,up:0,done:5,ret:5,args:{i:5},f:"leader",again:19},{label:"leader(0)",born:6,up:0,done:6,ret:5,args:{i:0},f:"leader",again:16},{label:"leader(1)",born:6,up:0,done:6,ret:1,args:{i:1},f:"leader"}],steps:[{l:1,say:"The other way round. Forget where the light is, and take the shortest cables first, wherever they are.",v:{stalls:[[6,4],[9,1],[4,3],[0,5],[1,2],[2,0]]}},{l:21,say:"The shortest that is left is 3 metres long, between 0 and 2. They are not joined yet, so lay it.",ran:[5,4,27,28,5,4,3,4,27,28,5,4,27,28,5,4,3,4,27,28,5,4,3,4,3,6,8,14,15,8,9,12,8,9,12,16,17,19,20,21],v:{cables:[[0,2]],a:0,b:2,"first == second":!1},m:[["r","stalls",1],["r","stalls",2],["r","stalls",1,0],["r","stalls",2,0],["r","stalls",1,1],["r","stalls",2,1],["r","stalls",1],["r","stalls",3],["r","stalls",1,0],["r","stalls",3,0],["r","stalls",1,1],["r","stalls",3,1],["r","stalls",1],["r","stalls",4],["r","stalls",1,0],["r","stalls",4,0],["r","stalls",1,1],["r","stalls",4,1],["r","stalls",1],["r","stalls",5],["r","stalls",1,0],["r","stalls",5,0],["r","stalls",1,1],["r","stalls",5,1],["r","stalls",2],["r","stalls",3],["r","stalls",2,0],["r","stalls",3,0],["r","stalls",2,1],["r","stalls",3,1],["r","stalls",2],["r","stalls",4],["r","stalls",2,0],["r","stalls",4,0],["r","stalls",2,1],["r","stalls",4,1],["r","stalls",2],["r","stalls",5],["r","stalls",2,0],["r","stalls",5,0],["r","stalls",2,1],["r","stalls",5,1],["r","stalls",3],["r","stalls",4],["r","stalls",3,0],["r","stalls",4,0],["r","stalls",3,1],["r","stalls",4,1],["r","stalls",3],["r","stalls",5],["r","stalls",3,0],["r","stalls",5,0],["r","stalls",3,1],["r","stalls",5,1],["r","stalls",4],["r","stalls",5],["r","stalls",4,0],["r","stalls",5,0],["r","stalls",4,1],["r","stalls",5,1]],k:15},{l:21,say:"The shortest that is left is 3 metres long, between 4 and 5. They are not joined yet, so lay it.",ran:[22,15,8,9,12,8,9,12,16,17,19,20,21],v:{cables:[[0,2],[4,5]],a:4,b:5}},{l:21,say:"The shortest that is left is 4 metres long, between 2 and 4. They are not joined yet, so lay it.",ran:[22,15,8,9,12,8,9,10,11,9,12,16,17,19,20,21],v:{cables:[[0,2],[4,5],[2,4]],a:2,b:4}},{l:21,say:"The shortest that is left is 4 metres long, between 3 and 4. They are not joined yet, so lay it.",ran:[22,15,8,9,12,8,9,10,11,9,12,16,17,19,20,21],v:{cables:[[0,2],[4,5],[2,4],[3,4]],a:3}},{l:17,say:"The next one is 5 metres long, between 2 and 5. But they are joined already, so it would close a loop. Leave it.",ran:[22,15,8,9,10,11,9,12,8,9,12,16,17],v:{a:2,b:5,"first == second":!0}},{l:21,say:"The shortest that is left is 6 metres long, between 0 and 1. They are not joined yet, so lay it.",ran:[18,15,8,9,10,11,9,12,8,9,12,16,17,19,20,21],v:{cables:[[0,2],[4,5],[2,4],[3,4],[0,1]],a:0,b:1,"first == second":!1}},{l:24,say:"The same answer, 20 metres. 5 cables join 6 stalls.",ran:[22,23,24],ret:20}],count:15,whole:8}],d={made:e,code:l,notes:s,counted:a,said:t,stub:r,params:n,runs:o};export{l as code,a as counted,d as default,e as made,s as notes,n as params,o as runs,t as said,r as stub};
