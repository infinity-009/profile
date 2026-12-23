const s="3007eb3d3427",e=`class Pile:
    def __init__(self) -> None:
        self.slips = []

    def push(self, price: int) -> None:
        self.slips.append(price)

    def pop(self) -> int:
        return self.slips.pop()

    def smallest(self) -> int:
        lowest = self.slips[0]
        for price in self.slips:
            lowest = min(lowest, price)
        return lowest`,l=[],o=[14],n=[2,6,9,11,14,15],r=`class Pile:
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
`,a=[{args:[[["Pile"],["push",52],["push",47],["push",60],["smallest"],["push",41],["smallest"],["pop"],["smallest"],["pop"],["pop"],["smallest"]]],answer:[null,null,null,47,null,41,41,47,60,47,52],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"push(52)",born:1,done:1,ret:null,args:{price:52},f:"push"},{label:"push(47)",born:2,done:2,ret:null,args:{price:47},f:"push"},{label:"push(60)",born:3,done:3,ret:null,args:{price:60},f:"push"},{label:"smallest()",born:4,done:8,ret:47,f:"smallest"},{label:"push(41)",born:9,done:9,ret:null,args:{price:41},f:"push"},{label:"smallest()",born:10,done:15,ret:41,f:"smallest",again:4},{label:"pop()",born:16,done:16,ret:41,f:"pop"},{label:"smallest()",born:17,done:21,ret:47,f:"smallest",again:4},{label:"pop()",born:22,done:22,ret:60,f:"pop",again:7},{label:"pop()",born:23,done:23,ret:47,f:"pop",again:7},{label:"smallest()",born:24,done:26,ret:52,f:"smallest",again:4}],steps:[{l:2,say:"Nobody has rung yet. The pile is empty.",v:{ops:["Pile()","push(52)","push(47)","push(60)","smallest()","push(41)","smallest()","pop()","smallest()","pop()","pop()","smallest()"],op:0}},{l:6,say:"52 comes in and goes on top.",ran:[3,5,6],v:{"self.slips":[52],price:52,op:1},c:1},{l:6,say:"47 comes in and goes on top.",ran:[5,6],v:{"self.slips":[52,47],price:47,op:2},c:2},{l:6,say:"60 comes in and goes on top.",ran:[5,6],v:{"self.slips":[52,47,60],price:60,op:3},c:3},{l:11,say:"The cook asks for the lowest price. Nobody knows it, so go through the pile.",v:{op:4},gone:["price"],c:4},{l:14,say:"52 is the lowest so far.",ran:[12,13,14],v:{price:52,lowest:52},m:[["r","self.slips",0],["r","self.slips",0]],c:4,k:1},{l:14,say:"47 is the lowest so far.",ran:[13,14],v:{price:47,lowest:47},m:[["r","self.slips",1]],c:4,k:2},{l:14,say:"60 is not lower than 47.",ran:[13,14],v:{price:60},m:[["r","self.slips",2]],c:4,k:3},{l:15,say:"The whole pile has been read. The lowest is 47.",ran:[13,15],c:4,ret:47},{l:6,say:"41 comes in and goes on top.",ran:[5,6],v:{"self.slips":[52,47,60,41],price:41,op:5},gone:["lowest"],c:5},{l:11,say:"The cook asks for the lowest price. Nobody knows it, so go through the pile.",v:{op:6},gone:["price"],c:6},{l:14,say:"52 is the lowest so far.",ran:[12,13,14],v:{price:52,lowest:52},m:[["r","self.slips",0],["r","self.slips",0]],c:6,k:4},{l:14,say:"47 is the lowest so far.",ran:[13,14],v:{price:47,lowest:47},m:[["r","self.slips",1]],c:6,k:5},{l:14,say:"60 is not lower than 47.",ran:[13,14],v:{price:60},m:[["r","self.slips",2]],c:6,k:6},{l:14,say:"41 is the lowest so far.",ran:[13,14],v:{price:41,lowest:41},m:[["r","self.slips",3]],c:6,k:7},{l:15,say:"The whole pile has been read. The lowest is 41.",ran:[13,15],c:6,ret:41},{l:9,say:"The last caller takes 41 back. The slip comes off.",ran:[8,9],v:{"self.slips":[52,47,60],op:7},gone:["price","lowest"],c:7,ret:41},{l:11,say:"The cook asks for the lowest price. Nobody knows it, so go through the pile.",v:{op:8},c:8},{l:14,say:"52 is the lowest so far.",ran:[12,13,14],v:{price:52,lowest:52},m:[["r","self.slips",0],["r","self.slips",0]],c:8,k:8},{l:14,say:"47 is the lowest so far.",ran:[13,14],v:{price:47,lowest:47},m:[["r","self.slips",1]],c:8,k:9},{l:14,say:"60 is not lower than 47.",ran:[13,14],v:{price:60},m:[["r","self.slips",2]],c:8,k:10},{l:15,say:"The whole pile has been read. The lowest is 47.",ran:[13,15],c:8,ret:47},{l:9,say:"The last caller takes 60 back. The slip comes off.",ran:[8,9],v:{"self.slips":[52,47],op:9},gone:["price","lowest"],c:9,ret:60},{l:9,say:"The last caller takes 47 back. The slip comes off.",ran:[8,9],v:{"self.slips":[52],op:10},c:10,ret:47},{l:11,say:"The cook asks for the lowest price. Nobody knows it, so go through the pile.",v:{op:11},c:11},{l:14,say:"52 is the lowest so far.",ran:[12,13,14],v:{price:52,lowest:52},m:[["r","self.slips",0],["r","self.slips",0]],c:11,k:11},{l:15,say:"The whole pile has been read. The lowest is 52.",ran:[13,15],c:11,ret:52}],count:11,whole:27}],p={made:s,code:e,notes:l,counted:o,said:n,stub:r,runs:a};export{e as code,o as counted,p as default,s as made,l as notes,a as runs,n as said,r as stub};
