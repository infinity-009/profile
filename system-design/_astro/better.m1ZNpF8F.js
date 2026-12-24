const e="303693ed86fb",l=`from heapq import heappop, heappush


class Screen:
    def __init__(self):
        self.low = []
        self.high = []

    def add(self, minutes: int) -> None:
        if not self.low or minutes <= -self.low[0]:
            heappush(self.low, -minutes)
        else:
            heappush(self.high, minutes)
        if len(self.low) > len(self.high) + 1:
            heappush(self.high, -heappop(self.low))
        elif len(self.high) > len(self.low):
            heappush(self.low, -heappop(self.high))

    def middle(self) -> float:
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (self.high[0] - self.low[0]) / 2`,s=[[6,"The shorter waits, with the longest of them on top. Python puts the smallest on top, so they go in with a minus."],[7,"The longer waits, with the shortest of them on top."],[10,"One look at one top says on which side of the middle the new number lies."],[14,"The lower half may have one more than the upper, and that is the only difference allowed. Then the middle can only be at a top."]],n=[11,13,15,17],o=[5,11,13,15,17,21,22],t=`class Screen:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def add(self, minutes: int) -> None:
            # your code here
        pass

    def middle(self) -> float:
            # your code here
        pass
`,a=`from heapq import heappop, heappush


class Screen:
    #: Nobody has been asked yet. There are two heaps, and both are empty.
    def __init__(self):
        #= The shorter waits, with the longest of them on top. Python puts the smallest on top, so they go in with a minus.
        self.low = []
        #= The longer waits, with the shortest of them on top.
        self.high = []

    def add(self, minutes: int) -> None:
        #= One look at one top says on which side of the middle the new number lies.
        if not self.low or minutes <= -self.low[0]:
            #+ (len(self.low) + 1).bit_length() - 1
            #: {f"{minutes} is not more than {-self.low[0]}, the largest in the lower half. So that is where it belongs." if len(self.low) > 1 else f"{minutes} is the first number. It goes into the lower half."}
            heappush(self.low, -minutes)
        else:
            #+ (len(self.high) + 1).bit_length() - 1
            #: {minutes} is more than {-self.low[0]}, the largest in the lower half. So it goes into the upper half.
            heappush(self.high, minutes)
        #= The lower half may have one more than the upper, and that is the only difference allowed. Then the middle can only be at a top.
        if len(self.low) > len(self.high) + 1:
            #+ len(self.low).bit_length() + (len(self.high) + 1).bit_length() - 2
            #: The lower half has two more now. Its largest, {self.high[0]}, moves across.
            heappush(self.high, -heappop(self.low))
        elif len(self.high) > len(self.low):
            #+ len(self.high).bit_length() + (len(self.low) + 1).bit_length() - 2
            #: The upper half has more now. Its smallest, {-self.low[0]}, moves across.
            heappush(self.low, -heappop(self.high))

    def middle(self) -> float:
        if len(self.low) > len(self.high):
            #: What is the middle? The lower half has one more, so it is the top of that half: {returned:g}.
            return -self.low[0]
        #: What is the middle? Both halves have {len(self.low)}. So it lies half way between the two tops, {-self.low[0]} and {self.high[0]}: {returned:g}.
        return (self.high[0] - self.low[0]) / 2
`,h=JSON.parse('[{"args":[[["Screen"],["add",30],["add",12],["add",45],["middle"],["add",8],["add",20],["middle"],["add",180],["middle"],["add",15],["middle"]]],"answer":[null,null,null,30,null,null,20,null,25,null,20],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"add(30)","born":1,"done":2,"ret":null,"args":{"minutes":30},"f":"add"},{"label":"add(12)","born":2,"done":3,"ret":null,"args":{"minutes":12},"f":"add"},{"label":"add(45)","born":4,"done":5,"ret":null,"args":{"minutes":45},"f":"add"},{"label":"middle()","born":6,"done":6,"ret":30,"f":"middle"},{"label":"add(8)","born":7,"done":8,"ret":null,"args":{"minutes":8},"f":"add"},{"label":"add(20)","born":9,"done":10,"ret":null,"args":{"minutes":20},"f":"add"},{"label":"middle()","born":11,"done":11,"ret":20,"f":"middle","again":4},{"label":"add(180)","born":12,"done":13,"ret":null,"args":{"minutes":180},"f":"add"},{"label":"middle()","born":13,"done":13,"ret":25,"f":"middle","again":4},{"label":"add(15)","born":14,"done":15,"ret":null,"args":{"minutes":15},"f":"add"},{"label":"middle()","born":15,"done":15,"ret":20,"f":"middle","again":4}],"steps":[{"l":5,"say":"Nobody has been asked yet. There are two heaps, and both are empty.","v":{"ops":["Screen()","add(30)","add(12)","add(45)","middle()","add(8)","add(20)","middle()","add(180)","middle()","add(15)","middle()"],"op":0}},{"l":11,"say":"30 is the first number. It goes into the lower half.","ran":[6,7,9,10,11],"v":{"op":1,"self.low":[-30],"self.high":[],"minutes":30},"c":1},{"l":11,"say":"12 is not more than 30, the largest in the lower half. So that is where it belongs.","ran":[14,16,9,10,11],"v":{"op":2,"self.low":[-30,-12],"minutes":12},"m":[["r","self.low",0]],"c":2,"k":1},{"l":15,"say":"The lower half has two more now. Its largest, 30, moves across.","ran":[14,15],"v":{"self.low":[-12],"self.high":[30]},"c":2,"k":2},{"l":13,"say":"45 is more than 12, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":3,"self.high":[30,45],"minutes":45},"m":[["r","self.low",0]],"c":3,"k":3},{"l":17,"say":"The upper half has more now. Its smallest, 30, moves across.","ran":[14,16,17],"v":{"self.low":[-30,-12],"self.high":[45]},"c":3,"k":5},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 30.","ran":[19,20,21],"v":{"op":4},"gone":["minutes"],"m":[["r","self.low",0]],"c":4,"ret":30},{"l":11,"say":"8 is not more than 30, the largest in the lower half. So that is where it belongs.","ran":[9,10,11],"v":{"op":5,"self.low":[-30,-12,-8],"minutes":8},"m":[["r","self.low",0]],"c":5,"k":6},{"l":15,"say":"The lower half has two more now. Its largest, 30, moves across.","ran":[14,15],"v":{"self.low":[-12,-8],"self.high":[30,45]},"c":5,"k":8},{"l":13,"say":"20 is more than 12, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":6,"self.high":[20,45,30],"minutes":20},"m":[["r","self.low",0]],"c":6,"k":9},{"l":17,"say":"The upper half has more now. Its smallest, 20, moves across.","ran":[14,16,17],"v":{"self.low":[-20,-8,-12],"self.high":[30,45]},"c":6,"k":11},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 20.","ran":[19,20,21],"v":{"op":7},"gone":["minutes"],"m":[["r","self.low",0]],"c":7,"ret":20},{"l":13,"say":"180 is more than 20, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":8,"self.high":[30,45,180],"minutes":180},"m":[["r","self.low",0]],"c":8,"k":12},{"l":22,"say":"What is the middle? Both halves have 3. So it lies half way between the two tops, 20 and 30: 25.","ran":[14,16,19,20,22],"v":{"op":9},"gone":["minutes"],"m":[["r","self.high",0],["r","self.low",0]],"c":9,"ret":25},{"l":11,"say":"15 is not more than 20, the largest in the lower half. So that is where it belongs.","ran":[9,10,11],"v":{"op":10,"self.low":[-20,-15,-12,-8],"minutes":15},"m":[["r","self.low",0]],"c":10,"k":14},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 20.","ran":[14,16,19,20,21],"v":{"op":11},"gone":["minutes"],"m":[["r","self.low",0]],"c":11,"ret":20}],"count":14,"whole":16},{"name":"Longer every time","args":[[["Screen"],["add",5],["add",10],["add",15],["add",20],["middle"],["add",25],["middle"]]],"answer":[null,null,null,null,12.5,null,15],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"add(5)","born":1,"done":2,"ret":null,"args":{"minutes":5},"f":"add"},{"label":"add(10)","born":2,"done":3,"ret":null,"args":{"minutes":10},"f":"add"},{"label":"add(15)","born":3,"done":4,"ret":null,"args":{"minutes":15},"f":"add"},{"label":"add(20)","born":5,"done":6,"ret":null,"args":{"minutes":20},"f":"add"},{"label":"middle()","born":6,"done":6,"ret":12.5,"f":"middle"},{"label":"add(25)","born":7,"done":8,"ret":null,"args":{"minutes":25},"f":"add"},{"label":"middle()","born":9,"done":9,"ret":15,"f":"middle","again":5}],"steps":[{"l":5,"say":"Nobody has been asked yet. There are two heaps, and both are empty.","v":{"ops":["Screen()","add(5)","add(10)","add(15)","add(20)","middle()","add(25)","middle()"],"op":0}},{"l":11,"say":"5 is the first number. It goes into the lower half.","ran":[6,7,9,10,11],"v":{"op":1,"self.low":[-5],"self.high":[],"minutes":5},"c":1},{"l":13,"say":"10 is more than 5, the largest in the lower half. So it goes into the upper half.","ran":[14,16,9,10,13],"v":{"op":2,"self.high":[10],"minutes":10},"m":[["r","self.low",0]],"c":2},{"l":13,"say":"15 is more than 5, the largest in the lower half. So it goes into the upper half.","ran":[14,16,9,10,13],"v":{"op":3,"self.high":[10,15],"minutes":15},"m":[["r","self.low",0]],"c":3,"k":1},{"l":17,"say":"The upper half has more now. Its smallest, 10, moves across.","ran":[14,16,17],"v":{"self.low":[-10,-5],"self.high":[15]},"c":3,"k":3},{"l":13,"say":"20 is more than 10, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":4,"self.high":[15,20],"minutes":20},"m":[["r","self.low",0]],"c":4,"k":4},{"l":22,"say":"What is the middle? Both halves have 2. So it lies half way between the two tops, 10 and 15: 12.5.","ran":[14,16,19,20,22],"v":{"op":5},"gone":["minutes"],"m":[["r","self.high",0],["r","self.low",0]],"c":5,"ret":12.5},{"l":13,"say":"25 is more than 10, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":6,"self.high":[15,20,25],"minutes":25},"m":[["r","self.low",0]],"c":6,"k":5},{"l":17,"say":"The upper half has more now. Its smallest, 15, moves across.","ran":[14,16,17],"v":{"self.low":[-15,-5,-10],"self.high":[20,25]},"c":6,"k":7},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 15.","ran":[19,20,21],"v":{"op":7},"gone":["minutes"],"m":[["r","self.low",0]],"c":7,"ret":15}],"count":7,"whole":10},{"name":"All the same","args":[[["Screen"],["add",10],["add",10],["middle"],["add",10],["middle"]]],"answer":[null,null,10,null,10],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"add(10)","born":1,"done":2,"ret":null,"args":{"minutes":10},"f":"add"},{"label":"add(10)","born":2,"done":3,"ret":null,"args":{"minutes":10},"f":"add","again":1},{"label":"middle()","born":4,"done":4,"ret":10,"f":"middle"},{"label":"add(10)","born":5,"done":6,"ret":null,"args":{"minutes":10},"f":"add","again":1},{"label":"middle()","born":6,"done":6,"ret":10,"f":"middle","again":3}],"steps":[{"l":5,"say":"Nobody has been asked yet. There are two heaps, and both are empty.","v":{"ops":["Screen()","add(10)","add(10)","middle()","add(10)","middle()"],"op":0}},{"l":11,"say":"10 is the first number. It goes into the lower half.","ran":[6,7,9,10,11],"v":{"op":1,"self.low":[-10],"self.high":[],"minutes":10},"c":1},{"l":11,"say":"10 is not more than 10, the largest in the lower half. So that is where it belongs.","ran":[14,16,9,10,11],"v":{"op":2,"self.low":[-10,-10]},"m":[["r","self.low",0]],"c":2,"k":1},{"l":15,"say":"The lower half has two more now. Its largest, 10, moves across.","ran":[14,15],"v":{"self.low":[-10],"self.high":[10]},"c":2,"k":2},{"l":22,"say":"What is the middle? Both halves have 1. So it lies half way between the two tops, 10 and 10: 10.","ran":[19,20,22],"v":{"op":3},"gone":["minutes"],"m":[["r","self.high",0],["r","self.low",0]],"c":3,"ret":10},{"l":11,"say":"10 is not more than 10, the largest in the lower half. So that is where it belongs.","ran":[9,10,11],"v":{"op":4,"self.low":[-10,-10],"minutes":10},"m":[["r","self.low",0]],"c":4,"k":3},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 10.","ran":[14,16,19,20,21],"v":{"op":5},"gone":["minutes"],"m":[["r","self.low",0]],"c":5,"ret":10}],"count":3,"whole":7},{"name":"One very long wait","args":[[["Screen"],["add",12],["add",15],["middle"],["add",240],["middle"]]],"answer":[null,null,13.5,null,15],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"add(12)","born":1,"done":2,"ret":null,"args":{"minutes":12},"f":"add"},{"label":"add(15)","born":2,"done":3,"ret":null,"args":{"minutes":15},"f":"add"},{"label":"middle()","born":3,"done":3,"ret":13.5,"f":"middle"},{"label":"add(240)","born":4,"done":5,"ret":null,"args":{"minutes":240},"f":"add"},{"label":"middle()","born":6,"done":6,"ret":15,"f":"middle","again":3}],"steps":[{"l":5,"say":"Nobody has been asked yet. There are two heaps, and both are empty.","v":{"ops":["Screen()","add(12)","add(15)","middle()","add(240)","middle()"],"op":0}},{"l":11,"say":"12 is the first number. It goes into the lower half.","ran":[6,7,9,10,11],"v":{"op":1,"self.low":[-12],"self.high":[],"minutes":12},"c":1},{"l":13,"say":"15 is more than 12, the largest in the lower half. So it goes into the upper half.","ran":[14,16,9,10,13],"v":{"op":2,"self.high":[15],"minutes":15},"m":[["r","self.low",0]],"c":2},{"l":22,"say":"What is the middle? Both halves have 1. So it lies half way between the two tops, 12 and 15: 13.5.","ran":[14,16,19,20,22],"v":{"op":3},"gone":["minutes"],"m":[["r","self.high",0],["r","self.low",0]],"c":3,"ret":13.5},{"l":13,"say":"240 is more than 12, the largest in the lower half. So it goes into the upper half.","ran":[9,10,13],"v":{"op":4,"self.high":[15,240],"minutes":240},"m":[["r","self.low",0]],"c":4,"k":1},{"l":17,"say":"The upper half has more now. Its smallest, 15, moves across.","ran":[14,16,17],"v":{"self.low":[-15,-12],"self.high":[240]},"c":4,"k":3},{"l":21,"say":"What is the middle? The lower half has one more, so it is the top of that half: 15.","ran":[19,20,21],"v":{"op":5},"gone":["minutes"],"m":[["r","self.low",0]],"c":5,"ret":15}],"count":3,"whole":7}]'),r={made:e,code:l,notes:s,counted:n,said:o,stub:t,source:a,runs:h};export{l as code,n as counted,r as default,e as made,s as notes,h as runs,o as said,a as source,t as stub};
