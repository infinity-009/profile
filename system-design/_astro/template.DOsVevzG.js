const e="41e91ec9f26b",n=`def serve(items: list, order: str) -> list:
    line, lock, asleep, got = [], [], set(), {}

    def enter(me):
        while lock:
            yield
        lock.append(me)
        yield

    def take(me):
        yield from enter(me)
        while not line:
            lock.clear()
            asleep.add(me)
            while me in asleep:
                yield
            yield from enter(me)
        got[me] = line.pop(0)
        lock.clear()

    def put():
        for item in items:
            yield from enter('P')
            line.append(item)
            asleep.clear()
            lock.clear()
            yield

    run = {'A': take('A'), 'B': take('B'), 'P': put()}
    for turn, who in enumerate(order + 'ABP' * 20):
        next(run[who], None)
    return [got['A'], got['B']]`,t=[[8,"The turn may end here, with the lock in the hand. That is allowed: nobody else can come in."],[12,"Ask again each time, and not once. Between the bell and the lock, somebody else may have been here."],[13,"wait() gives the lock back, sleeps, and takes the lock again. Whoever sleeps with the lock in the hand keeps out the one who could wake them."],[25,"notify_all(). The bell does not hand over the lock. It only says: look again."]],l=[12,18],o=[1,6,8,12,14,19,27,32],a=`def serve(items: list, order: str) -> list:
    """SAY"""
    # your code here
`,s=["items","order"],r=`#: Two takers, A and B, and P who puts things on a line. The order says whose turn it is: {order[:14]}{"…" if len(order) > 14 else ""}
def serve(items: list, order: str) -> list:
    line, lock, asleep, got = [], [], set(), {}

    def enter(me):
        while lock:
            #: {me} wants the lock. {lock[0]} has it, so {me} can do nothing now.
            yield
        lock.append(me)
        #= The turn may end here, with the lock in the hand. That is allowed: nobody else can come in.
        #: {me} takes the lock.
        yield

    def take(me):
        yield from enter(me)
        #= Ask again each time, and not once. Between the bell and the lock, somebody else may have been here.
        #+
        #yes: {me} looks at the line. It is empty.
        while not line:
            #= wait() gives the lock back, sleeps, and takes the lock again. Whoever sleeps with the lock in the hand keeps out the one who could wake them.
            lock.clear()
            #: {me} gives the lock back and goes to sleep. From now on its turns cost nothing.
            asleep.add(me)
            while me in asleep:
                yield
            yield from enter(me)
        #+
        got[me] = line.pop(0)
        #: {me} looks at the line, takes {got[me]}, and gives the lock back.
        lock.clear()

    def put():
        for item in items:
            yield from enter('P')
            line.append(item)
            #= notify_all(). The bell does not hand over the lock. It only says: look again.
            asleep.clear()
            lock.clear()
            #: P puts {item} on the line, rings the bell, and gives the lock back.
            yield

    run = {'A': take('A'), 'B': take('B'), 'P': put()}
    for turn, who in enumerate(order + 'ABP' * 20):
        next(run[who], None)
    #: Everybody is done. A has {got['A']} and B has {got['B']}. {plural(len(items), 'thing')} came, and each went to one of them.
    return [got['A'], got['B']]
`,c=JSON.parse('[{"args":[[7,4],"AABBAABBPPABABBPPBB"],"answer":[7,4],"error":null,"calls":[{"label":"serve(AABBAABBPPABABBPPBB)","born":0,"done":19,"ret":[7,4],"f":"serve"},{"label":"take(A)","born":1,"up":0,"done":11,"ret":null,"args":{"me":"A"},"f":"take"},{"label":"enter(A)","born":1,"up":1,"done":2,"ret":null,"args":{"me":"A"},"f":"enter"},{"label":"take(B)","born":4,"up":0,"done":18,"ret":null,"args":{"me":"B"},"f":"take"},{"label":"enter(B)","born":4,"up":3,"done":5,"ret":null,"args":{"me":"B"},"f":"enter"},{"label":"put()","born":7,"up":0,"done":19,"ret":null,"f":"put"},{"label":"enter(P)","born":7,"up":5,"done":8,"ret":null,"args":{"me":"P"},"f":"enter"},{"label":"enter(A)","born":9,"up":1,"done":11,"ret":null,"args":{"me":"A"},"f":"enter","again":2},{"label":"enter(B)","born":10,"up":3,"done":13,"ret":null,"args":{"me":"B"},"f":"enter","again":4},{"label":"enter(P)","born":15,"up":5,"done":16,"ret":null,"args":{"me":"P"},"f":"enter","again":6},{"label":"enter(B)","born":17,"up":3,"done":18,"ret":null,"args":{"me":"B"},"f":"enter","again":4}],"steps":[{"l":1,"say":"Two takers, A and B, and P who puts things on a line. The order says whose turn it is: AABBAABBPPABAB…","v":{"order":"AABBAABBPPABABBPPBB"}},{"l":8,"say":"A takes the lock.","ran":[2,4,10,21,29,30,10,4,5,7,8],"v":{"line":[],"lock":["A"],"asleep":{"&":[]},"got":{"%":[]},"who":"A","turn":0},"c":2},{"l":12,"say":"A looks at the line. It is empty.","ran":[11,31,30,12],"v":{"turn":1},"c":1,"k":1},{"l":14,"say":"A gives the lock back and goes to sleep. From now on its turns cost nothing.","ran":[13,14],"v":{"lock":[],"asleep":{"&":["A"]}},"c":1},{"l":8,"say":"B takes the lock.","ran":[15,16,31,30,10,4,5,7,8],"v":{"lock":["B"],"who":"B","turn":2},"m":[["r","asleep","A"]],"c":4},{"l":12,"say":"B looks at the line. It is empty.","ran":[11,31,30,12],"v":{"turn":3},"c":3,"k":2},{"l":14,"say":"B gives the lock back and goes to sleep. From now on its turns cost nothing.","ran":[13,14],"v":{"lock":[],"asleep":{"&":["A","B"]}},"c":3},{"l":8,"say":"P takes the lock.","ran":[15,16,31,30,15,16,31,30,15,16,31,30,15,16,31,30,15,16,31,30,21,22,4,5,7,8],"v":{"lock":["P"],"who":"P","turn":8},"m":[["r","asleep","B"],["r","asleep","A"],["r","asleep","A"],["r","asleep","B"],["r","asleep","B"]],"c":6},{"l":27,"say":"P puts 7 on the line, rings the bell, and gives the lock back.","ran":[23,31,30,24,25,26,27],"v":{"line":[7],"lock":[],"asleep":{"&":[]},"turn":9},"c":5},{"l":8,"say":"A takes the lock.","ran":[31,30,15,4,5,7,8],"v":{"lock":["A"],"who":"A","turn":10},"m":[["m","asleep","A"]],"c":7},{"l":6,"say":"B wants the lock. A has it, so B can do nothing now.","ran":[17,31,30,15,4,5,6],"v":{"who":"B","turn":11},"m":[["m","asleep","B"]],"c":8},{"l":19,"say":"A looks at the line, takes 7, and gives the lock back.","ran":[17,31,30,12,18,19],"v":{"line":[],"lock":[],"got":{"%":[["A",7]]},"who":"A","turn":12},"m":[["w","got","A"]],"c":1,"k":3},{"l":8,"say":"B takes the lock.","ran":[31,30,5,7,8],"v":{"lock":["B"],"who":"B","turn":13},"c":8},{"l":12,"say":"B looks at the line. It is empty.","ran":[31,30,12],"v":{"turn":14},"c":3,"k":4},{"l":14,"say":"B gives the lock back and goes to sleep. From now on its turns cost nothing.","ran":[13,14],"v":{"lock":[],"asleep":{"&":["B"]}},"c":3},{"l":8,"say":"P takes the lock.","ran":[15,16,31,30,22,4,5,7,8],"v":{"lock":["P"],"who":"P","turn":15},"m":[["r","asleep","B"]],"c":9},{"l":27,"say":"P puts 4 on the line, rings the bell, and gives the lock back.","ran":[23,31,30,24,25,26,27],"v":{"line":[4],"lock":[],"asleep":{"&":[]},"turn":16},"c":5},{"l":8,"say":"B takes the lock.","ran":[31,30,15,4,5,7,8],"v":{"lock":["B"],"who":"B","turn":17},"m":[["m","asleep","B"]],"c":10},{"l":19,"say":"B looks at the line, takes 4, and gives the lock back.","ran":[17,31,30,12,18,19],"v":{"line":[],"lock":[],"got":{"%":[["A",7],["B",4]]},"turn":18},"m":[["w","got","B"]],"c":3,"k":5},{"l":32,"say":"Everybody is done. A has 7 and B has 4. 2 things came, and each went to one of them.","ran":[30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,32],"v":{"who":"P","turn":78},"m":[["r","got","A"],["r","got","B"]],"ret":[7,4]}],"count":5,"whole":20},{"name":"The things come first","args":[[7,4],"PPPPAABB"],"answer":[7,4],"error":null,"calls":[{"label":"serve(PPPPAABB)","born":0,"done":9,"ret":[7,4],"args":{"order":"PPPPAABB"},"f":"serve"},{"label":"put()","born":1,"up":0,"done":9,"ret":null,"f":"put"},{"label":"enter(P)","born":1,"up":1,"done":2,"ret":null,"args":{"me":"P"},"f":"enter"},{"label":"enter(P)","born":3,"up":1,"done":4,"ret":null,"args":{"me":"P"},"f":"enter","again":2},{"label":"take(A)","born":5,"up":0,"done":6,"ret":null,"args":{"me":"A"},"f":"take"},{"label":"enter(A)","born":5,"up":4,"done":6,"ret":null,"args":{"me":"A"},"f":"enter"},{"label":"take(B)","born":7,"up":0,"done":8,"ret":null,"args":{"me":"B"},"f":"take"},{"label":"enter(B)","born":7,"up":6,"done":8,"ret":null,"args":{"me":"B"},"f":"enter"}],"steps":[{"l":1,"say":"Two takers, A and B, and P who puts things on a line. The order says whose turn it is: PPPPAABB","v":{"order":"PPPPAABB"}},{"l":8,"say":"P takes the lock.","ran":[2,4,10,21,29,30,21,22,4,5,7,8],"v":{"line":[],"lock":["P"],"asleep":{"&":[]},"got":{"%":[]},"who":"P","turn":0},"c":2},{"l":27,"say":"P puts 7 on the line, rings the bell, and gives the lock back.","ran":[23,31,30,24,25,26,27],"v":{"line":[7],"lock":[],"turn":1},"c":1},{"l":8,"say":"P takes the lock.","ran":[31,30,22,4,5,7,8],"v":{"lock":["P"],"turn":2},"c":3},{"l":27,"say":"P puts 4 on the line, rings the bell, and gives the lock back.","ran":[23,31,30,24,25,26,27],"v":{"line":[7,4],"lock":[],"turn":3},"c":1},{"l":8,"say":"A takes the lock.","ran":[31,30,10,4,5,7,8],"v":{"lock":["A"],"who":"A","turn":4},"c":5},{"l":19,"say":"A looks at the line, takes 7, and gives the lock back.","ran":[11,31,30,12,18,19],"v":{"line":[4],"lock":[],"got":{"%":[["A",7]]},"turn":5},"m":[["w","got","A"]],"c":4,"k":1},{"l":8,"say":"B takes the lock.","ran":[31,30,10,4,5,7,8],"v":{"lock":["B"],"who":"B","turn":6},"c":7},{"l":19,"say":"B looks at the line, takes 4, and gives the lock back.","ran":[11,31,30,12,18,19],"v":{"line":[],"lock":[],"got":{"%":[["A",7],["B",4]]},"turn":7},"m":[["w","got","B"]],"c":6,"k":2},{"l":32,"say":"Everybody is done. A has 7 and B has 4. 2 things came, and each went to one of them.","ran":[30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,32],"v":{"who":"P","turn":67},"m":[["r","got","A"],["r","got","B"]],"ret":[7,4]}],"count":2,"whole":10},{"name":"P waits at the door","args":[[7,4],"APPAPPBABAPPBB"],"answer":[4,7],"error":null,"calls":[{"label":"serve(APPAPPBABAPPBB)","born":0,"done":20,"ret":[4,7],"f":"serve"},{"label":"take(A)","born":1,"up":0,"done":19,"ret":null,"args":{"me":"A"},"f":"take"},{"label":"enter(A)","born":1,"up":1,"done":4,"ret":null,"args":{"me":"A"},"f":"enter"},{"label":"put()","born":2,"up":0,"done":19,"ret":null,"f":"put"},{"label":"enter(P)","born":2,"up":3,"done":7,"ret":null,"args":{"me":"P"},"f":"enter"},{"label":"take(B)","born":8,"up":0,"done":10,"ret":null,"args":{"me":"B"},"f":"take"},{"label":"enter(B)","born":8,"up":5,"done":10,"ret":null,"args":{"me":"B"},"f":"enter"},{"label":"enter(A)","born":9,"up":1,"done":14,"ret":null,"args":{"me":"A"},"f":"enter","again":2},{"label":"enter(P)","born":12,"up":3,"done":17,"ret":null,"args":{"me":"P"},"f":"enter","again":4},{"label":"enter(A)","born":18,"up":1,"done":19,"ret":null,"args":{"me":"A"},"f":"enter","again":2}],"steps":[{"l":1,"say":"Two takers, A and B, and P who puts things on a line. The order says whose turn it is: APPAPPBABAPPBB","v":{"order":"APPAPPBABAPPBB"}},{"l":8,"say":"A takes the lock.","ran":[2,4,10,21,29,30,10,4,5,7,8],"v":{"line":[],"lock":["A"],"asleep":{"&":[]},"got":{"%":[]},"who":"A","turn":0},"c":2},{"l":6,"say":"P wants the lock. A has it, so P can do nothing now.","ran":[11,31,30,21,22,4,5,6],"v":{"who":"P","turn":1},"c":4},{"l":6,"say":"P wants the lock. A has it, so P can do nothing now.","ran":[23,31,30,5,6],"v":{"turn":2},"c":4},{"l":12,"say":"A looks at the line. It is empty.","ran":[31,30,12],"v":{"who":"A","turn":3},"c":1,"k":1},{"l":14,"say":"A gives the lock back and goes to sleep. From now on its turns cost nothing.","ran":[13,14],"v":{"lock":[],"asleep":{"&":["A"]}},"c":1},{"l":8,"say":"P takes the lock.","ran":[15,16,31,30,5,7,8],"v":{"lock":["P"],"who":"P","turn":4},"m":[["r","asleep","A"]],"c":4},{"l":27,"say":"P puts 7 on the line, rings the bell, and gives the lock back.","ran":[31,30,24,25,26,27],"v":{"line":[7],"lock":[],"asleep":{"&":[]},"turn":5},"c":3},{"l":8,"say":"B takes the lock.","ran":[31,30,10,4,5,7,8],"v":{"lock":["B"],"who":"B","turn":6},"c":6},{"l":6,"say":"A wants the lock. B has it, so A can do nothing now.","ran":[11,31,30,15,4,5,6],"v":{"who":"A","turn":7},"m":[["m","asleep","A"]],"c":7},{"l":19,"say":"B looks at the line, takes 7, and gives the lock back.","ran":[17,31,30,12,18,19],"v":{"line":[],"lock":[],"got":{"%":[["B",7]]},"who":"B","turn":8},"m":[["w","got","B"]],"c":5,"k":2},{"l":8,"say":"A takes the lock.","ran":[31,30,5,7,8],"v":{"lock":["A"],"who":"A","turn":9},"c":7},{"l":6,"say":"P wants the lock. A has it, so P can do nothing now.","ran":[31,30,22,4,5,6],"v":{"who":"P","turn":10},"c":8},{"l":6,"say":"P wants the lock. A has it, so P can do nothing now.","ran":[23,31,30,5,6],"v":{"turn":11},"c":8},{"l":12,"say":"A looks at the line. It is empty.","ran":[31,30,31,30,31,30,12],"v":{"who":"A","turn":14},"c":1,"k":3},{"l":14,"say":"A gives the lock back and goes to sleep. From now on its turns cost nothing.","ran":[13,14],"v":{"lock":[],"asleep":{"&":["A"]}},"c":1},{"l":8,"say":"P takes the lock.","ran":[15,16,31,30,31,30,5,7,8],"v":{"lock":["P"],"who":"P","turn":16},"m":[["r","asleep","A"]],"c":8},{"l":27,"say":"P puts 4 on the line, rings the bell, and gives the lock back.","ran":[31,30,15,16,31,30,31,30,24,25,26,27],"v":{"line":[4],"lock":[],"asleep":{"&":[]},"turn":19},"m":[["r","asleep","A"]],"c":3},{"l":8,"say":"A takes the lock.","ran":[31,30,15,4,5,7,8],"v":{"lock":["A"],"who":"A","turn":20},"m":[["m","asleep","A"]],"c":9},{"l":19,"say":"A looks at the line, takes 4, and gives the lock back.","ran":[17,31,30,31,30,22,31,30,12,18,19],"v":{"line":[],"lock":[],"got":{"%":[["B",7],["A",4]]},"turn":23},"m":[["w","got","A"]],"c":1,"k":4},{"l":32,"say":"Everybody is done. A has 4 and B has 7. 2 things came, and each went to one of them.","ran":[30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,31,30,32],"v":{"who":"P","turn":73},"m":[["r","got","A"],["r","got","B"]],"ret":[4,7]}],"count":4,"whole":21}]'),h={made:e,code:n,notes:t,counted:l,said:o,stub:a,params:s,source:r,runs:c};export{n as code,l as counted,h as default,e as made,t as notes,s as params,c as runs,o as said,r as source,a as stub};
