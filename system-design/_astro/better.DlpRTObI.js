const e="ab1db05bb092",a=`import heapq


def all_heard(roads: list[list], start: str) -> int:
    near = {start: []}
    for a, b, minutes in roads:
        near.setdefault(a, []).append((b, minutes))
        near.setdefault(b, [])
    heard = {}
    waiting = [(0, start)]
    while waiting:
        time, village = heapq.heappop(waiting)
        if village in heard:
            continue
        heard[village] = time
        for other, minutes in near[village]:
            arrives = time + minutes
            if other not in heard:
                heapq.heappush(waiting, (arrives, other))
    if len(heard) < len(near):
        return -1
    return max(heard.values())`,r=[[9,"Only times that are final. A village that is in here will never be changed again."],[10,"Messengers on the road, as (when they arrive, where). A heap always hands over the earliest."],[13,"The same village may be in the heap several times. Only the first messenger brings news."],[15,"Nobody can come earlier: all others in the heap arrive later, and riding on takes more time, never less."],[20,"The heap can also run dry before everybody has heard: a village may lie at the wrong end of a one-way road."]],s=[17],t=[4,13,15,18,19,20,22],n=`def all_heard(roads: list[list], start: str) -> int:
    """SAY"""
    # your code here
`,i=["roads","start"],o=`import heapq


#: The same alarm in \`{start}\`. This time, always go on from the village that hears next.
def all_heard(roads: list[list], start: str) -> int:
    near = {start: []}
    for a, b, minutes in roads:
        near.setdefault(a, []).append((b, minutes))
        near.setdefault(b, [])
    #= Only times that are final. A village that is in here will never be changed again.
    heard = {}
    #= Messengers on the road, as (when they arrive, where). A heap always hands over the earliest.
    waiting = [(0, start)]
    while waiting:
        time, village = heapq.heappop(waiting)
        #= The same village may be in the heap several times. Only the first messenger brings news.
        #yes: A messenger reaches \`{village}\` at {time}. But \`{village}\` has known since {heard[village]}. Too late to matter.
        if village in heard:
            continue
        #= Nobody can come earlier: all others in the heap arrive later, and riding on takes more time, never less.
        #: \`{village}\` hears at {time}. {f"Whoever is still on the road arrives at {waiting[0][0]} or later. So {time} is final." if waiting else f"Nobody else is on the road. So {time} is final."}
        heard[village] = time
        for other, minutes in near[village]:
            #+
            arrives = time + minutes
            #no: From \`{village}\` to \`{other}\`? \`{other}\` has heard already, at {heard[other]}. Nobody rides there.
            if other not in heard:
                #: A messenger rides from \`{village}\` to \`{other}\`, and arrives at {time} + {minutes} = {arrives}.
                heapq.heappush(waiting, (arrives, other))
    #= The heap can also run dry before everybody has heard: a village may lie at the wrong end of a one-way road.
    #yes: Nobody is on the road any more, and {listed([f'\`{v}\`' for v in near if v not in heard])} never heard. No road leads there from \`{start}\`.
    if len(heard) < len(near):
        return -1
    #: Everybody has heard. The last one was \`{max(heard, key=heard.get)}\`, after {returned} minutes.
    return max(heard.values())
`,h=[{args:[[["A","B",8],["A","C",3],["C","B",1],["B","E",3],["B","D",7],["E","D",3],["E","F",5],["D","F",4]],"A"],answer:12,error:null,steps:[{l:4,say:"The same alarm in `A`. This time, always go on from the village that hears next.",v:{roads:[["A","B",8],["A","C",3],["C","B",1],["B","E",3],["B","D",7],["E","D",3],["E","F",5],["D","F",4]]}},{l:15,say:"`A` hears at 0. Nobody else is on the road. So 0 is final.",ran:[5,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,9,10,11,12,13,15],v:{village:"A",heard:{"%":[["A",0]]},waiting:[],time:0},m:[["r","roads",0],["r","roads",1],["r","roads",2],["r","roads",3],["r","roads",4],["r","roads",5],["r","roads",6],["r","roads",7],["m","heard","A"],["w","heard","A"]]},{l:19,say:"A messenger rides from `A` to `B`, and arrives at 0 + 8 = 8.",ran:[16,17,18,19],v:{other:"B",waiting:[[8,"B"]],arrives:8},m:[["m","heard","B"]],k:1},{l:19,say:"A messenger rides from `A` to `C`, and arrives at 0 + 3 = 3.",ran:[16,17,18,19],v:{other:"C",waiting:[[3,"C"],[8,"B"]],arrives:3},m:[["m","heard","C"]],k:2},{l:15,say:"`C` hears at 3. Whoever is still on the road arrives at 8 or later. So 3 is final.",ran:[16,11,12,13,15],v:{village:"C",heard:{"%":[["A",0],["C",3]]},waiting:[[8,"B"]],time:3},m:[["m","heard","C"],["w","heard","C"]]},{l:19,say:"A messenger rides from `C` to `B`, and arrives at 3 + 1 = 4.",ran:[16,17,18,19],v:{other:"B",waiting:[[4,"B"],[8,"B"]],arrives:4},m:[["m","heard","B"]],k:3},{l:15,say:"`B` hears at 4. Whoever is still on the road arrives at 8 or later. So 4 is final.",ran:[16,11,12,13,15],v:{village:"B",heard:{"%":[["A",0],["C",3],["B",4]]},waiting:[[8,"B"]],time:4},m:[["m","heard","B"],["w","heard","B"]]},{l:19,say:"A messenger rides from `B` to `E`, and arrives at 4 + 3 = 7.",ran:[16,17,18,19],v:{other:"E",waiting:[[7,"E"],[8,"B"]],arrives:7},m:[["m","heard","E"]],k:4},{l:19,say:"A messenger rides from `B` to `D`, and arrives at 4 + 7 = 11.",ran:[16,17,18,19],v:{other:"D",waiting:[[7,"E"],[8,"B"],[11,"D"]],arrives:11},m:[["m","heard","D"]],k:5},{l:15,say:"`E` hears at 7. Whoever is still on the road arrives at 8 or later. So 7 is final.",ran:[16,11,12,13,15],v:{village:"E",heard:{"%":[["A",0],["C",3],["B",4],["E",7]]},waiting:[[8,"B"],[11,"D"]],time:7},m:[["m","heard","E"],["w","heard","E"]]},{l:19,say:"A messenger rides from `E` to `D`, and arrives at 7 + 3 = 10.",ran:[16,17,18,19],v:{waiting:[[8,"B"],[11,"D"],[10,"D"]],arrives:10},m:[["m","heard","D"]],k:6},{l:19,say:"A messenger rides from `E` to `F`, and arrives at 7 + 5 = 12.",ran:[16,17,18,19],v:{other:"F",waiting:[[8,"B"],[11,"D"],[10,"D"],[12,"F"]],arrives:12},m:[["m","heard","F"]],k:7},{l:13,say:"A messenger reaches `B` at 8. But `B` has known since 4. Too late to matter.",ran:[16,11,12,13],v:{village:"B",waiting:[[10,"D"],[11,"D"],[12,"F"]],time:8},m:[["r","heard","B"]]},{l:15,say:"`D` hears at 10. Whoever is still on the road arrives at 11 or later. So 10 is final.",ran:[14,11,12,13,15],v:{village:"D",heard:{"%":[["A",0],["C",3],["B",4],["E",7],["D",10]]},waiting:[[11,"D"],[12,"F"]],time:10},m:[["m","heard","D"],["w","heard","D"]]},{l:19,say:"A messenger rides from `D` to `F`, and arrives at 10 + 4 = 14.",ran:[16,17,18,19],v:{waiting:[[11,"D"],[12,"F"],[14,"F"]],arrives:14},m:[["m","heard","F"]],k:8},{l:13,say:"A messenger reaches `D` at 11. But `D` has known since 10. Too late to matter.",ran:[16,11,12,13],v:{waiting:[[12,"F"],[14,"F"]],time:11},m:[["r","heard","D"]]},{l:15,say:"`F` hears at 12. Whoever is still on the road arrives at 14 or later. So 12 is final.",ran:[14,11,12,13,15],v:{village:"F",heard:{"%":[["A",0],["C",3],["B",4],["E",7],["D",10],["F",12]]},waiting:[[14,"F"]],time:12},m:[["m","heard","F"],["w","heard","F"]]},{l:13,say:"A messenger reaches `F` at 14. But `F` has known since 12. Too late to matter.",ran:[16,11,12,13],v:{waiting:[],time:14},m:[["r","heard","F"]]},{l:22,say:"Everybody has heard. The last one was `F`, after 12 minutes.",ran:[14,11,20,22],ret:12}],count:8,whole:19},{name:"A road that leads back",args:[[["A","B",2],["B","C",4],["C","A",1],["C","D",3],["B","D",8]],"A"],answer:9,error:null,steps:[{l:4,say:"The same alarm in `A`. This time, always go on from the village that hears next.",v:{roads:[["A","B",2],["B","C",4],["C","A",1],["C","D",3],["B","D",8]]}},{l:15,say:"`A` hears at 0. Nobody else is on the road. So 0 is final.",ran:[5,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,9,10,11,12,13,15],v:{village:"A",heard:{"%":[["A",0]]},waiting:[],time:0},m:[["r","roads",0],["r","roads",1],["r","roads",2],["r","roads",3],["r","roads",4],["m","heard","A"],["w","heard","A"]]},{l:19,say:"A messenger rides from `A` to `B`, and arrives at 0 + 2 = 2.",ran:[16,17,18,19],v:{other:"B",waiting:[[2,"B"]],arrives:2},m:[["m","heard","B"]],k:1},{l:15,say:"`B` hears at 2. Nobody else is on the road. So 2 is final.",ran:[16,11,12,13,15],v:{village:"B",heard:{"%":[["A",0],["B",2]]},waiting:[],time:2},m:[["m","heard","B"],["w","heard","B"]]},{l:19,say:"A messenger rides from `B` to `C`, and arrives at 2 + 4 = 6.",ran:[16,17,18,19],v:{other:"C",waiting:[[6,"C"]],arrives:6},m:[["m","heard","C"]],k:2},{l:19,say:"A messenger rides from `B` to `D`, and arrives at 2 + 8 = 10.",ran:[16,17,18,19],v:{other:"D",waiting:[[6,"C"],[10,"D"]],arrives:10},m:[["m","heard","D"]],k:3},{l:15,say:"`C` hears at 6. Whoever is still on the road arrives at 10 or later. So 6 is final.",ran:[16,11,12,13,15],v:{village:"C",heard:{"%":[["A",0],["B",2],["C",6]]},waiting:[[10,"D"]],time:6},m:[["m","heard","C"],["w","heard","C"]]},{l:18,say:"From `C` to `A`? `A` has heard already, at 0. Nobody rides there.",ran:[16,17,18],v:{other:"A",arrives:7},m:[["r","heard","A"]],k:4},{l:19,say:"A messenger rides from `C` to `D`, and arrives at 6 + 3 = 9.",ran:[16,17,18,19],v:{other:"D",waiting:[[9,"D"],[10,"D"]],arrives:9},m:[["m","heard","D"]],k:5},{l:15,say:"`D` hears at 9. Whoever is still on the road arrives at 10 or later. So 9 is final.",ran:[16,11,12,13,15],v:{village:"D",heard:{"%":[["A",0],["B",2],["C",6],["D",9]]},waiting:[[10,"D"]],time:9},m:[["m","heard","D"],["w","heard","D"]]},{l:13,say:"A messenger reaches `D` at 10. But `D` has known since 9. Too late to matter.",ran:[16,11,12,13],v:{waiting:[],time:10},m:[["r","heard","D"]]},{l:22,say:"Everybody has heard. The last one was `D`, after 9 minutes.",ran:[14,11,20,22],ret:9}],count:5,whole:12},{name:"One village never hears",args:[[["A","B",2],["B","C",1],["D","C",1],["A","C",5]],"A"],answer:-1,error:null,steps:[{l:4,say:"The same alarm in `A`. This time, always go on from the village that hears next.",v:{roads:[["A","B",2],["B","C",1],["D","C",1],["A","C",5]]}},{l:15,say:"`A` hears at 0. Nobody else is on the road. So 0 is final.",ran:[5,6,7,8,6,7,8,6,7,8,6,7,8,6,9,10,11,12,13,15],v:{village:"A",heard:{"%":[["A",0]]},waiting:[],time:0},m:[["r","roads",0],["r","roads",1],["r","roads",2],["r","roads",3],["m","heard","A"],["w","heard","A"]]},{l:19,say:"A messenger rides from `A` to `B`, and arrives at 0 + 2 = 2.",ran:[16,17,18,19],v:{other:"B",waiting:[[2,"B"]],arrives:2},m:[["m","heard","B"]],k:1},{l:19,say:"A messenger rides from `A` to `C`, and arrives at 0 + 5 = 5.",ran:[16,17,18,19],v:{other:"C",waiting:[[2,"B"],[5,"C"]],arrives:5},m:[["m","heard","C"]],k:2},{l:15,say:"`B` hears at 2. Whoever is still on the road arrives at 5 or later. So 2 is final.",ran:[16,11,12,13,15],v:{village:"B",heard:{"%":[["A",0],["B",2]]},waiting:[[5,"C"]],time:2},m:[["m","heard","B"],["w","heard","B"]]},{l:19,say:"A messenger rides from `B` to `C`, and arrives at 2 + 1 = 3.",ran:[16,17,18,19],v:{waiting:[[3,"C"],[5,"C"]],arrives:3},m:[["m","heard","C"]],k:3},{l:15,say:"`C` hears at 3. Whoever is still on the road arrives at 5 or later. So 3 is final.",ran:[16,11,12,13,15],v:{village:"C",heard:{"%":[["A",0],["B",2],["C",3]]},waiting:[[5,"C"]],time:3},m:[["m","heard","C"],["w","heard","C"]]},{l:13,say:"A messenger reaches `C` at 5. But `C` has known since 3. Too late to matter.",ran:[16,11,12,13],v:{waiting:[],time:5},m:[["r","heard","C"]]},{l:20,say:"Nobody is on the road any more, and `D` never heard. No road leads there from `A`.",ran:[14,11,20]}],count:3,whole:9}],l={made:e,code:a,notes:r,counted:s,said:t,stub:n,params:i,source:o,runs:h};export{a as code,s as counted,l as default,e as made,r as notes,i as params,h as runs,t as said,o as source,n as stub};
