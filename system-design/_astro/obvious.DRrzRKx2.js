const e="fdf5dda28cbf",t=`from collections import deque


def cheapest(roads: list[list], start: str) -> dict:
    near = {start: []}
    for a, b, price in roads:
        near.setdefault(a, []).append((b, price))
        near.setdefault(b, [])
    best = {start: 0}
    queue = deque([start])
    while queue:
        place = queue.popleft()
        for other, price in near[place]:
            total = best[place] + price
            old = best.get(other)
            if old is None or total < old:
                best[other] = total
                queue.append(other)
    return best`,r=[],s=[14],a=[4,16,18,19],o=`def cheapest(roads: list[list], start: str) -> dict:
    """SAY"""
    # your code here
`,n=["roads","start"],b=[{args:[[["A","B",7],["A","C",2],["C","B",3],["C","D",6],["B","D",1],["B","E",8],["D","E",4]],"A"],answer:{A:0,B:5,C:2,D:6,E:10},error:null,steps:[{l:4,say:"From `A`, what is the lowest price to every other place? Go wherever a road leads, and correct a price when a cheaper way turns up.",v:{roads:[["A","B",7],["A","C",2],["C","B",3],["C","D",6],["B","D",1],["B","E",8],["D","E",4]]}},{l:18,say:"From `A` to `B`: 0 + 7 = 7. The first price for `B`.",ran:[5,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,7,8,6,9,10,11,12,13,14,15,16,17,18],v:{place:"A",other:"B",queue:["B"],best:{"%":[["A",0],["B",7]]}},m:[["r","roads",0],["r","roads",1],["r","roads",2],["r","roads",3],["r","roads",4],["r","roads",5],["r","roads",6],["r","best","A"],["m","best","B"],["w","best","B"]],k:1},{l:18,say:"From `A` to `C`: 0 + 2 = 2. The first price for `C`.",ran:[13,14,15,16,17,18],v:{other:"C",queue:["B","C"],best:{"%":[["A",0],["B",7],["C",2]]}},m:[["r","best","A"],["m","best","C"],["w","best","C"]],k:2},{l:18,say:"From `B` to `D`: 7 + 1 = 8. The first price for `D`.",ran:[13,11,12,13,14,15,16,17,18],v:{place:"B",other:"D",queue:["C","D"],best:{"%":[["A",0],["B",7],["C",2],["D",8]]}},m:[["r","best","B"],["m","best","D"],["w","best","D"]],k:3},{l:18,say:"From `B` to `E`: 7 + 8 = 15. The first price for `E`.",ran:[13,14,15,16,17,18],v:{other:"E",queue:["C","D","E"],best:{"%":[["A",0],["B",7],["C",2],["D",8],["E",15]]}},m:[["r","best","B"],["m","best","E"],["w","best","E"]],k:4},{l:18,say:"From `C` to `B`: 2 + 3 = 5. That beats 7. Correct it, and `B` has to tell its neighbours again.",ran:[13,11,12,13,14,15,16,17,18],v:{place:"C",other:"B",queue:["D","E","B"],best:{"%":[["A",0],["B",5],["C",2],["D",8],["E",15]]}},m:[["r","best","C"],["r","best","B"],["w","best","B"]],k:5},{l:16,say:"From `C` to `D`: 2 + 6 = 8. `D` has 8 already. No use.",ran:[13,14,15,16],v:{other:"D"},m:[["r","best","C"],["r","best","D"]],k:6},{l:18,say:"From `D` to `E`: 8 + 4 = 12. That beats 15. Correct it.",ran:[13,11,12,13,14,15,16,17,18],v:{place:"D",other:"E",queue:["E","B","E"],best:{"%":[["A",0],["B",5],["C",2],["D",8],["E",12]]}},m:[["r","best","D"],["r","best","E"],["w","best","E"]],k:7},{l:18,say:"From `B` to `D`: 5 + 1 = 6. That beats 8. Correct it, and `D` has to tell its neighbours again.",ran:[13,11,12,13,11,12,13,14,15,16,17,18],v:{place:"B",other:"D",queue:["E","D"],best:{"%":[["A",0],["B",5],["C",2],["D",6],["E",12]]}},m:[["r","best","B"],["r","best","D"],["w","best","D"]],k:8},{l:16,say:"From `B` to `E`: 5 + 8 = 13. `E` has 12 already. No use.",ran:[13,14,15,16],v:{other:"E"},m:[["r","best","B"],["r","best","E"]],k:9},{l:18,say:"From `D` to `E`: 6 + 4 = 10. That beats 12. Correct it.",ran:[13,11,12,13,11,12,13,14,15,16,17,18],v:{place:"D",queue:["E"],best:{"%":[["A",0],["B",5],["C",2],["D",6],["E",10]]}},m:[["r","best","D"],["r","best","E"],["w","best","E"]],k:10},{l:19,say:"Nothing is left to correct, so these are the lowest prices.",ran:[13,11,12,13,11,19],v:{place:"E",queue:[]},ret:{"%":[["A",0],["B",5],["C",2],["D",6],["E",10]]}}],count:10,whole:12}],l={made:e,code:t,notes:r,counted:s,said:a,stub:o,params:n,runs:b};export{t as code,s as counted,l as default,e as made,r as notes,n as params,b as runs,a as said,o as stub};
