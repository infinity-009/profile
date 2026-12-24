const e="a00ad64fef78",n=`class Heap:
    def __init__(self):
        self.waiting = []

    def push(self, item: int) -> None:
        place = len(self.waiting)
        while place > 0:
            if self.waiting[place - 1] >= item:
                break
            place -= 1
        self.waiting.insert(place, item)

    def pop(self) -> int:
        return self.waiting.pop()`,l=[],a=[8],s=[2,7,8,11,14],t=`class Heap:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def push(self, item: int) -> None:
            # your code here
        pass

    def pop(self) -> int:
            # your code here
        pass
`,o=[{args:[[["Heap"],["push",40],["push",25],["push",60],["push",15],["push",50],["push",30],["pop"],["pop"]]],answer:[null,null,null,null,null,null,15,25],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"push(40)",born:1,done:1,ret:null,args:{item:40},f:"push"},{label:"push(25)",born:2,done:4,ret:null,args:{item:25},f:"push"},{label:"push(60)",born:5,done:7,ret:null,args:{item:60},f:"push"},{label:"push(15)",born:8,done:10,ret:null,args:{item:15},f:"push"},{label:"push(50)",born:11,done:16,ret:null,args:{item:50},f:"push"},{label:"push(30)",born:17,done:21,ret:null,args:{item:30},f:"push"},{label:"pop()",born:22,done:22,ret:15,f:"pop"},{label:"pop()",born:23,done:23,ret:25,f:"pop",again:7}],steps:[{l:2,say:"An empty sky above the airport. The tower keeps a list, and the plane with the least fuel stands at its end.",v:{ops:["Heap()","push(40)","push(25)","push(60)","push(15)","push(50)","push(30)","pop()","pop()"],op:0}},{l:11,say:"40 goes in at place 0. Nobody had to move.",ran:[3,5,6,7,11],v:{op:1,"self.waiting":[40],"place - 1 if place else None":null},c:1},{l:7,say:"A plane with fuel for 25 minutes. Where does it belong? Walk in from the end.",ran:[5,6,7],v:{op:2,"place - 1 if place else None":0},c:2},{l:8,say:"It has less fuel than 40, or the same. So its place is behind that one.",m:[["r","self.waiting",0]],c:2,k:1},{l:11,say:"25 goes in at place 1. Nobody had to move.",ran:[9,11],v:{"self.waiting":[40,25]},c:2},{l:7,say:"A plane with fuel for 60 minutes. Where does it belong? Walk in from the end.",ran:[5,6,7],v:{op:3,"place - 1 if place else None":1},c:3},{l:7,say:"A plane with fuel for 60 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":0},m:[["r","self.waiting",1]],c:3,k:2},{l:11,say:"60 goes in at place 0. 2 planes had to move along for it.",ran:[8,10,7,11],v:{"self.waiting":[60,40,25],"place - 1 if place else None":null},m:[["r","self.waiting",0]],c:3,k:3},{l:7,say:"A plane with fuel for 15 minutes. Where does it belong? Walk in from the end.",ran:[5,6,7],v:{op:4,"place - 1 if place else None":2},c:4},{l:8,say:"It has less fuel than 25, or the same. So its place is behind that one.",m:[["r","self.waiting",2]],c:4,k:4},{l:11,say:"15 goes in at place 3. Nobody had to move.",ran:[9,11],v:{"self.waiting":[60,40,25,15]},c:4},{l:7,say:"A plane with fuel for 50 minutes. Where does it belong? Walk in from the end.",ran:[5,6,7],v:{op:5,"place - 1 if place else None":3},c:5},{l:7,say:"A plane with fuel for 50 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":2},m:[["r","self.waiting",3]],c:5,k:5},{l:7,say:"A plane with fuel for 50 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":1},m:[["r","self.waiting",2]],c:5,k:6},{l:7,say:"A plane with fuel for 50 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":0},m:[["r","self.waiting",1]],c:5,k:7},{l:8,say:"It has less fuel than 60, or the same. So its place is behind that one.",m:[["r","self.waiting",0]],c:5,k:8},{l:11,say:"50 goes in at place 1. 3 planes had to move along for it.",ran:[9,11],v:{"self.waiting":[60,50,40,25,15]},c:5},{l:7,say:"A plane with fuel for 30 minutes. Where does it belong? Walk in from the end.",ran:[5,6,7],v:{op:6,"place - 1 if place else None":4},c:6},{l:7,say:"A plane with fuel for 30 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":3},m:[["r","self.waiting",4]],c:6,k:9},{l:7,say:"A plane with fuel for 30 minutes. Where does it belong? Walk in from the end.",ran:[8,10,7],v:{"place - 1 if place else None":2},m:[["r","self.waiting",3]],c:6,k:10},{l:8,say:"It has less fuel than 40, or the same. So its place is behind that one.",m:[["r","self.waiting",2]],c:6,k:11},{l:11,say:"30 goes in at place 3. 2 planes had to move along for it.",ran:[9,11],v:{"self.waiting":[60,50,40,30,25,15]},c:6},{l:14,say:"Who lands next? The one at the end: 15. That is quick, because the list is in order.",ran:[13,14],v:{op:7,"self.waiting":[60,50,40,30,25]},gone:["place - 1 if place else None"],c:7,ret:15},{l:14,say:"Who lands next? The one at the end: 25. That is quick, because the list is in order.",ran:[13,14],v:{op:8,"self.waiting":[60,50,40,30]},c:8,ret:25}],count:11,whole:24}],i={made:e,code:n,notes:l,counted:a,said:s,stub:t,runs:o};export{n as code,a as counted,i as default,e as made,l as notes,o as runs,s as said,t as stub};
