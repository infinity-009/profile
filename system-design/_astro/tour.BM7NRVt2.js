const t="4c9fcff73e7b",e=`from collections import defaultdict


def every_road_once(roads: list[list],
                    start: str) -> list | None:
    out = defaultdict(list)
    for a, b in sorted(roads, reverse=True):
        out[a].append(b)
    waiting, walk = [start], []
    while waiting:
        here = waiting[-1]
        if out[here]:
            waiting.append(out[here].pop())
        else:
            walk.append(waiting.pop())
    walk.reverse()
    used = sorted(zip(walk, walk[1:]))
    return walk if used == sorted(map(tuple, roads)) else None`,o=[],r=[13],n=[4,13,15,17],a=`def every_road_once(roads: list[list],
                    start: str) -> list | None:
    """SAY"""
    # your code here
`,s=["roads","start"],i=[{args:[[["A","B"],["A","C"],["C","D"],["D","A"],["D","E"],["E","D"]],"A"],answer:["A","C","D","E","D","A","B"],error:null,steps:[{l:4,say:"A postman starts at `A` and must walk each of these 6 one-way streets once. Walk until you are stuck, and write down where.",v:{roads:[["A","B"],["A","C"],["C","D"],["D","A"],["D","E"],["E","D"]]}},{l:13,say:"From `A` take the street to `B`. It is used up now.",ran:[6,7,8,7,8,7,8,7,8,7,8,7,8,7,9,10,11,12,13],v:{here:"A",out:{"%":[["E",["D"]],["D",["E","A"]],["C",["D"]],["A",["C"]]]},walk:[]},m:[["r","out","E"],["r","out","D"],["r","out","D"],["r","out","C"],["r","out","A"],["r","out","A"],["r","out","A"],["r","out","A"]],k:1},{l:15,say:"Stuck in `B`: no street is left. So write `B` in front of what is written, and go back to `A`.",ran:[10,11,12,15],v:{here:"B",out:{"%":[["E",["D"]],["D",["E","A"]],["C",["D"]],["A",["C"]],["B",[]]]},walk:["B"]},m:[["m","out","B"]]},{l:13,say:"From `A` take the street to `C`. It is used up now.",ran:[10,11,12,13],v:{here:"A",out:{"%":[["E",["D"]],["D",["E","A"]],["C",["D"]],["A",[]],["B",[]]]}},m:[["r","out","A"],["r","out","A"]],k:2},{l:13,say:"From `C` take the street to `D`. It is used up now.",ran:[10,11,12,13],v:{here:"C",out:{"%":[["E",["D"]],["D",["E","A"]],["C",[]],["A",[]],["B",[]]]}},m:[["r","out","C"],["r","out","C"]],k:3},{l:13,say:"From `D` take the street to `A`. It is used up now.",ran:[10,11,12,13],v:{here:"D",out:{"%":[["E",["D"]],["D",["E"]],["C",[]],["A",[]],["B",[]]]}},m:[["r","out","D"],["r","out","D"]],k:4},{l:15,say:"Stuck in `A`: no street is left. So write `A` in front of what is written, and go back to `D`.",ran:[10,11,12,15],v:{here:"A",walk:["B","A"]},m:[["r","out","A"]]},{l:13,say:"From `D` take the street to `E`. It is used up now.",ran:[10,11,12,13],v:{here:"D",out:{"%":[["E",["D"]],["D",[]],["C",[]],["A",[]],["B",[]]]}},m:[["r","out","D"],["r","out","D"]],k:5},{l:13,say:"From `E` take the street to `D`. It is used up now.",ran:[10,11,12,13],v:{here:"E",out:{"%":[["E",[]],["D",[]],["C",[]],["A",[]],["B",[]]]}},m:[["r","out","E"],["r","out","E"]],k:6},{l:15,say:"Stuck in `D`: no street is left. So write `D` in front of what is written, and go back to `E`.",ran:[10,11,12,15],v:{here:"D",walk:["B","A","D"]},m:[["r","out","D"]]},{l:15,say:"Stuck in `E`: no street is left. So write `E` in front of what is written, and go back to `D`.",ran:[10,11,12,15],v:{here:"E",walk:["B","A","D","E"]},m:[["r","out","E"]]},{l:15,say:"Stuck in `D`: no street is left. So write `D` in front of what is written, and go back to `C`.",ran:[10,11,12,15],v:{here:"D",walk:["B","A","D","E","D"]},m:[["r","out","D"]]},{l:15,say:"Stuck in `C`: no street is left. So write `C` in front of what is written, and go back to `A`.",ran:[10,11,12,15],v:{here:"C",walk:["B","A","D","E","D","C"]},m:[["r","out","C"]]},{l:15,say:"Stuck in `A`: no street is left. So write `A` in front of what is written, and go back.",ran:[10,11,12,15],v:{here:"A",walk:["B","A","D","E","D","C","A"]},m:[["r","out","A"]]},{l:17,say:"Read it from the left: `A`, `C`, `D`, `E`, `D`, `A` and `B`. Compare its streets with the list, and only then believe it.",ran:[10,16,17],v:{walk:["A","C","D","E","D","A","B"]},m:[["r","walk",{":":[1,7]}]]}],count:6,whole:15}],u={made:t,code:e,notes:o,counted:r,said:n,stub:a,params:s,runs:i};export{e as code,r as counted,u as default,t as made,o as notes,s as params,i as runs,n as said,a as stub};
