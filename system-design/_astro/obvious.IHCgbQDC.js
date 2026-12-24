const l="65f58f69a63f",e=`class Road:
    def __init__(self, litres: list[int]):
        self.litres = [0, *litres]

    def change(self, village: int, amount: int) -> None:
        self.litres[village] = amount

    def between(self, first: int, last: int) -> int:
        total = 0
        for village in range(first, last + 1):
            total += self.litres[village]
        return total`,a=[],s=[6,11],t=[2,6,8,11,12],i=`class Road:
    """SAY"""

    def __init__(self, litres: list[int]):
            # your code here
        pass

    def change(self, village: int, amount: int) -> None:
            # your code here
        pass

    def between(self, first: int, last: int) -> int:
            # your code here
        pass
`,n=[{args:[[["Road",[5,3,8,2,6,4,7,1]],["between",3,6],["change",5,9],["between",1,7],["between",1,8]]],answer:[20,null,38,39],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"between(3, 6)",born:1,done:6,ret:20,args:{first:3,last:6},f:"between"},{label:"change(5, 9)",born:7,done:7,ret:null,args:{village:5,amount:9},f:"change"},{label:"between(1, 7)",born:8,done:16,ret:38,args:{first:1,last:7},f:"between"},{label:"between(1, 8)",born:17,done:26,ret:39,args:{first:1,last:8},f:"between"}],steps:[{l:2,say:"8 villages along one road, and the litres of milk that wait at each of them.",v:{ops:["Road([5, 3, 8, 2, 6, 4, 7, 1])","between(3, 6)","change(5, 9)","between(1, 7)","between(1, 8)"],op:0,litres:[5,3,8,2,6,4,7,1]}},{l:8,say:"How much waits from village 3 to village 6? Drive along and add up.",ran:[3,8],v:{op:1,"self.litres":[0,5,3,8,2,6,4,7,1],first:3,last:6},gone:["litres"],c:1},{l:11,say:"Village 3 has 8. That makes 8.",ran:[9,10,11],v:{village:3},m:[["r","self.litres",3]],c:1,k:1},{l:11,say:"Village 4 has 2. That makes 10.",ran:[10,11],v:{village:4},m:[["r","self.litres",4]],c:1,k:2},{l:11,say:"Village 5 has 6. That makes 16.",ran:[10,11],v:{village:5},m:[["r","self.litres",5]],c:1,k:3},{l:11,say:"Village 6 has 4. That makes 20.",ran:[10,11],v:{village:6},m:[["r","self.litres",6]],c:1,k:4},{l:12,say:"From village 3 to village 6, 20 litres are waiting.",ran:[10,12],c:1,ret:20},{l:6,say:"Village 5 has 9 litres now. Write it down, and that is all.",ran:[5,6],v:{op:2,"self.litres":[0,5,3,8,2,9,4,7,1],village:5},gone:["first","last"],m:[["w","self.litres",5]],c:2,k:5},{l:8,say:"How much waits from village 1 to village 7? Drive along and add up.",v:{op:3,first:1,last:7},gone:["village"],c:3},{l:11,say:"Village 1 has 5. That makes 5.",ran:[9,10,11],v:{village:1},m:[["r","self.litres",1]],c:3,k:6},{l:11,say:"Village 2 has 3. That makes 8.",ran:[10,11],v:{village:2},m:[["r","self.litres",2]],c:3,k:7},{l:11,say:"Village 3 has 8. That makes 16.",ran:[10,11],v:{village:3},m:[["r","self.litres",3]],c:3,k:8},{l:11,say:"Village 4 has 2. That makes 18.",ran:[10,11],v:{village:4},m:[["r","self.litres",4]],c:3,k:9},{l:11,say:"Village 5 has 9. That makes 27.",ran:[10,11],v:{village:5},m:[["r","self.litres",5]],c:3,k:10},{l:11,say:"Village 6 has 4. That makes 31.",ran:[10,11],v:{village:6},m:[["r","self.litres",6]],c:3,k:11},{l:11,say:"Village 7 has 7. That makes 38.",ran:[10,11],v:{village:7},m:[["r","self.litres",7]],c:3,k:12},{l:12,say:"From village 1 to village 7, 38 litres are waiting.",ran:[10,12],c:3,ret:38},{l:8,say:"How much waits from village 1 to village 8? Drive along and add up.",v:{op:4,last:8},gone:["village"],c:4},{l:11,say:"Village 1 has 5. That makes 5.",ran:[9,10,11],v:{village:1},m:[["r","self.litres",1]],c:4,k:13},{l:11,say:"Village 2 has 3. That makes 8.",ran:[10,11],v:{village:2},m:[["r","self.litres",2]],c:4,k:14},{l:11,say:"Village 3 has 8. That makes 16.",ran:[10,11],v:{village:3},m:[["r","self.litres",3]],c:4,k:15},{l:11,say:"Village 4 has 2. That makes 18.",ran:[10,11],v:{village:4},m:[["r","self.litres",4]],c:4,k:16},{l:11,say:"Village 5 has 9. That makes 27.",ran:[10,11],v:{village:5},m:[["r","self.litres",5]],c:4,k:17},{l:11,say:"Village 6 has 4. That makes 31.",ran:[10,11],v:{village:6},m:[["r","self.litres",6]],c:4,k:18},{l:11,say:"Village 7 has 7. That makes 38.",ran:[10,11],v:{village:7},m:[["r","self.litres",7]],c:4,k:19},{l:11,say:"Village 8 has 1. That makes 39.",ran:[10,11],v:{village:8},m:[["r","self.litres",8]],c:4,k:20},{l:12,say:"From village 1 to village 8, 39 litres are waiting.",ran:[10,12],c:4,ret:39}],count:20,whole:27}],r={made:l,code:e,notes:a,counted:s,said:t,stub:i,runs:n};export{e as code,s as counted,r as default,l as made,a as notes,n as runs,t as said,i as stub};
