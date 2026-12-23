const s="f5defb75c6fe",e=`class Pile:
    def __init__(self) -> None:
        self.slips = []

    def push(self, price: int) -> None:
        lowest = price
        if self.slips:
            lowest = min(price, self.slips[-1][1])
        self.slips.append((price, lowest))

    def pop(self) -> int:
        return self.slips.pop()[0]

    def smallest(self) -> int:
        return self.slips[-1][1]`,l=[[3,"Every slip carries two numbers: its own price, and the lowest price from here down to the floor."],[8,"One look is enough. The top slip was written when it was put there, and nothing below it has changed since."],[12,"Nothing has to be worked out again. The slip below still has the answer from the time when it was on top."]],t=[8,15],o=[2,8,9,12,15],n=`class Pile:
    """SAY"""

    def __init__(self) -> None:
            # your code here
        pass

    def push(self, price: int) -> None:
            # your code here
        pass

    def pop(self) -> int:
            # your code here
        pass

    def smallest(self) -> int:
            # your code here
        pass
`,i=`class Pile:
    #: Nobody has rung yet. The pile is empty.
    def __init__(self) -> None:
        #= Every slip carries two numbers: its own price, and the lowest price from here down to the floor.
        self.slips = []

    def push(self, price: int) -> None:
        lowest = price
        if self.slips:
            #= One look is enough. The top slip was written when it was put there, and nothing below it has changed since.
            #+
            #: {price} comes in. The top slip says that {self.slips[-1][1]} is the lowest so far. {f"{price} is lower, so now it is {price}" if lowest < self.slips[-1][1] else f"{price} is not lower, so it stays {lowest}"}.
            lowest = min(price, self.slips[-1][1])
        #: {f"Put it on top with both numbers: {price}, and the lowest, {lowest}." if len(self.slips) > 1 else f"{price} is the first slip. It is alone, so it is the lowest as well."}
        self.slips.append((price, lowest))

    def pop(self) -> int:
        #= Nothing has to be worked out again. The slip below still has the answer from the time when it was on top.
        #: The last caller takes {returned} back, and its note leaves with it. {f"The slip below still says {self.slips[-1][1]}." if self.slips else "The pile is empty."}
        return self.slips.pop()[0]

    def smallest(self) -> int:
        #+
        #: The cook asks for the lowest price. It is written on the top slip: {returned}.
        return self.slips[-1][1]
`,p=[{args:[[["Pile"],["push",52],["push",47],["push",60],["smallest"],["push",41],["smallest"],["pop"],["smallest"],["pop"],["pop"],["smallest"]]],answer:[null,null,null,47,null,41,41,47,60,47,52],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"push(52)",born:1,done:1,ret:null,args:{price:52},f:"push"},{label:"push(47)",born:2,done:3,ret:null,args:{price:47},f:"push"},{label:"push(60)",born:4,done:5,ret:null,args:{price:60},f:"push"},{label:"smallest()",born:6,done:6,ret:47,f:"smallest"},{label:"push(41)",born:7,done:8,ret:null,args:{price:41},f:"push"},{label:"smallest()",born:9,done:9,ret:41,f:"smallest",again:4},{label:"pop()",born:10,done:10,ret:41,f:"pop"},{label:"smallest()",born:11,done:11,ret:47,f:"smallest",again:4},{label:"pop()",born:12,done:12,ret:60,f:"pop",again:7},{label:"pop()",born:13,done:13,ret:47,f:"pop",again:7},{label:"smallest()",born:14,done:14,ret:52,f:"smallest",again:4}],steps:[{l:2,say:"Nobody has rung yet. The pile is empty.",v:{ops:["Pile()","push(52)","push(47)","push(60)","smallest()","push(41)","smallest()","pop()","smallest()","pop()","pop()","smallest()"],op:0}},{l:9,say:"52 is the first slip. It is alone, so it is the lowest as well.",ran:[3,5,6,7,9],v:{"self.slips":[[52,52]],price:52,lowest:52,op:1},c:1},{l:8,say:"47 comes in. The top slip says that 52 is the lowest so far. 47 is lower, so now it is 47.",ran:[5,6,7,8],v:{price:47,lowest:47,op:2},m:[["r","self.slips",0,1]],c:2,k:1},{l:9,say:"Put it on top with both numbers: 47, and the lowest, 47.",v:{"self.slips":[[52,52],[47,47]]},c:2},{l:8,say:"60 comes in. The top slip says that 47 is the lowest so far. 60 is not lower, so it stays 47.",ran:[5,6,7,8],v:{price:60,op:3},m:[["r","self.slips",1,1]],c:3,k:2},{l:9,say:"Put it on top with both numbers: 60, and the lowest, 47.",v:{"self.slips":[[52,52],[47,47],[60,47]]},c:3},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 47.",ran:[14,15],v:{op:4},gone:["price","lowest"],m:[["r","self.slips",2,1]],c:4,k:3,ret:47},{l:8,say:"41 comes in. The top slip says that 47 is the lowest so far. 41 is lower, so now it is 41.",ran:[5,6,7,8],v:{price:41,lowest:41,op:5},m:[["r","self.slips",2,1]],c:5,k:4},{l:9,say:"Put it on top with both numbers: 41, and the lowest, 41.",v:{"self.slips":[[52,52],[47,47],[60,47],[41,41]]},c:5},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 41.",ran:[14,15],v:{op:6},gone:["price","lowest"],m:[["r","self.slips",3,1]],c:6,k:5,ret:41},{l:12,say:"The last caller takes 41 back, and its note leaves with it. The slip below still says 47.",ran:[11,12],v:{"self.slips":[[52,52],[47,47],[60,47]],op:7},c:7,ret:41},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 47.",ran:[14,15],v:{op:8},m:[["r","self.slips",2,1]],c:8,k:6,ret:47},{l:12,say:"The last caller takes 60 back, and its note leaves with it. The slip below still says 47.",ran:[11,12],v:{"self.slips":[[52,52],[47,47]],op:9},c:9,ret:60},{l:12,say:"The last caller takes 47 back, and its note leaves with it. The slip below still says 52.",ran:[11,12],v:{"self.slips":[[52,52]],op:10},c:10,ret:47},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 52.",ran:[14,15],v:{op:11},m:[["r","self.slips",0,1]],c:11,k:7,ret:52}],count:7,whole:15},{name:"The lowest price twice",args:[[["Pile"],["push",30],["push",30],["smallest"],["pop"],["smallest"]]],answer:[null,null,30,30,30],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"push(30)",born:1,done:1,ret:null,args:{price:30},f:"push"},{label:"push(30)",born:2,done:3,ret:null,args:{price:30},f:"push",again:1},{label:"smallest()",born:4,done:4,ret:30,f:"smallest"},{label:"pop()",born:5,done:5,ret:30,f:"pop"},{label:"smallest()",born:6,done:6,ret:30,f:"smallest",again:3}],steps:[{l:2,say:"Nobody has rung yet. The pile is empty.",v:{ops:["Pile()","push(30)","push(30)","smallest()","pop()","smallest()"],op:0}},{l:9,say:"30 is the first slip. It is alone, so it is the lowest as well.",ran:[3,5,6,7,9],v:{"self.slips":[[30,30]],price:30,lowest:30,op:1},c:1},{l:8,say:"30 comes in. The top slip says that 30 is the lowest so far. 30 is not lower, so it stays 30.",ran:[5,6,7,8],v:{op:2},m:[["r","self.slips",0,1]],c:2,k:1},{l:9,say:"Put it on top with both numbers: 30, and the lowest, 30.",v:{"self.slips":[[30,30],[30,30]]},c:2},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 30.",ran:[14,15],v:{op:3},gone:["price","lowest"],m:[["r","self.slips",1,1]],c:3,k:2,ret:30},{l:12,say:"The last caller takes 30 back, and its note leaves with it. The slip below still says 30.",ran:[11,12],v:{"self.slips":[[30,30]],op:4},c:4,ret:30},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 30.",ran:[14,15],v:{op:5},m:[["r","self.slips",0,1]],c:5,k:3,ret:30}],count:3,whole:7},{name:"Lower every time",args:[[["Pile"],["push",9],["push",6],["push",4],["smallest"],["pop"],["smallest"],["pop"],["smallest"]]],answer:[null,null,null,4,4,6,6,9],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"push(9)",born:1,done:1,ret:null,args:{price:9},f:"push"},{label:"push(6)",born:2,done:3,ret:null,args:{price:6},f:"push"},{label:"push(4)",born:4,done:5,ret:null,args:{price:4},f:"push"},{label:"smallest()",born:6,done:6,ret:4,f:"smallest"},{label:"pop()",born:7,done:7,ret:4,f:"pop"},{label:"smallest()",born:8,done:8,ret:6,f:"smallest",again:4},{label:"pop()",born:9,done:9,ret:6,f:"pop",again:5},{label:"smallest()",born:10,done:10,ret:9,f:"smallest",again:4}],steps:[{l:2,say:"Nobody has rung yet. The pile is empty.",v:{ops:["Pile()","push(9)","push(6)","push(4)","smallest()","pop()","smallest()","pop()","smallest()"],op:0}},{l:9,say:"9 is the first slip. It is alone, so it is the lowest as well.",ran:[3,5,6,7,9],v:{"self.slips":[[9,9]],price:9,lowest:9,op:1},c:1},{l:8,say:"6 comes in. The top slip says that 9 is the lowest so far. 6 is lower, so now it is 6.",ran:[5,6,7,8],v:{price:6,lowest:6,op:2},m:[["r","self.slips",0,1]],c:2,k:1},{l:9,say:"Put it on top with both numbers: 6, and the lowest, 6.",v:{"self.slips":[[9,9],[6,6]]},c:2},{l:8,say:"4 comes in. The top slip says that 6 is the lowest so far. 4 is lower, so now it is 4.",ran:[5,6,7,8],v:{price:4,lowest:4,op:3},m:[["r","self.slips",1,1]],c:3,k:2},{l:9,say:"Put it on top with both numbers: 4, and the lowest, 4.",v:{"self.slips":[[9,9],[6,6],[4,4]]},c:3},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 4.",ran:[14,15],v:{op:4},gone:["price","lowest"],m:[["r","self.slips",2,1]],c:4,k:3,ret:4},{l:12,say:"The last caller takes 4 back, and its note leaves with it. The slip below still says 6.",ran:[11,12],v:{"self.slips":[[9,9],[6,6]],op:5},c:5,ret:4},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 6.",ran:[14,15],v:{op:6},m:[["r","self.slips",1,1]],c:6,k:4,ret:6},{l:12,say:"The last caller takes 6 back, and its note leaves with it. The slip below still says 9.",ran:[11,12],v:{"self.slips":[[9,9]],op:7},c:7,ret:6},{l:15,say:"The cook asks for the lowest price. It is written on the top slip: 9.",ran:[14,15],v:{op:8},m:[["r","self.slips",0,1]],c:8,k:5,ret:9}],count:5,whole:11}],a={made:s,code:e,notes:l,counted:t,said:o,stub:n,source:i,runs:p};export{e as code,t as counted,a as default,s as made,l as notes,p as runs,o as said,i as source,n as stub};
