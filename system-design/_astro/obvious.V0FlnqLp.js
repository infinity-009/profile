const a="1befc381dc1f",e=`class Roofs:
    def __init__(self, numbers: list[int]):
        self.now = numbers

    def change(self, place: int, number: int) -> None:
        self.now[place] = number

    def ask(self, first: int, last: int) -> int:
        total = 0
        for place in range(first, last + 1):
            total += self.now[place]
        return total`,s=[],o=[11],n=[2,6,8,11,12],l=`class Roofs:
    """SAY"""

    def __init__(self, numbers: list[int]):
            # your code here
        pass

    def change(self, place: int, number: int) -> None:
            # your code here
        pass

    def ask(self, first: int, last: int) -> int:
            # your code here
        pass
`,r=[{args:[[["Roofs",[4,2,7,3,9,6,1,8]],["ask",1,6],["change",4,9],["ask",1,6],["ask",0,7]]],answer:[24,null,28,40],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"ask(1, 6)",born:1,done:8,ret:24,args:{first:1,last:6},f:"ask"},{label:"change(4, 9)",born:9,done:9,ret:null,args:{place:4,number:9},f:"change"},{label:"ask(1, 6)",born:10,done:17,ret:28,args:{first:1,last:6},f:"ask",again:1},{label:"ask(0, 7)",born:18,done:27,ret:40,args:{first:0,last:7},f:"ask"}],steps:[{l:2,say:"8 roofs with solar panels, and what each of them gives now.",v:{ops:["Roofs([4, 2, 7, 3, 5, 6, 1, 8])","ask(1, 6)","change(4, 9)","ask(1, 6)","ask(0, 7)"],op:0}},{l:8,say:"How much do the roofs 1 to 6 give together? Walk along and add up.",ran:[3,8],v:{op:1,"self.now":[4,2,7,3,5,6,1,8]},c:1},{l:11,say:"Roof 1 gives 2. That makes 2.",ran:[9,10,11],v:{place:1},m:[["r","self.now",1]],c:1,k:1},{l:11,say:"Roof 2 gives 7. That makes 9.",ran:[10,11],v:{place:2},m:[["r","self.now",2]],c:1,k:2},{l:11,say:"Roof 3 gives 3. That makes 12.",ran:[10,11],v:{place:3},m:[["r","self.now",3]],c:1,k:3},{l:11,say:"Roof 4 gives 5. That makes 17.",ran:[10,11],v:{place:4},m:[["r","self.now",4]],c:1,k:4},{l:11,say:"Roof 5 gives 6. That makes 23.",ran:[10,11],v:{place:5},m:[["r","self.now",5]],c:1,k:5},{l:11,say:"Roof 6 gives 1. That makes 24.",ran:[10,11],v:{place:6},m:[["r","self.now",6]],c:1,k:6},{l:12,say:"Together: 24.",ran:[10,12],c:1,ret:24},{l:6,say:"A cloud has moved. Roof 4 gives 9 now. Write it down, and that is all.",ran:[5,6],v:{op:2,"self.now":[4,2,7,3,9,6,1,8],place:4},m:[["w","self.now",4]],c:2},{l:8,say:"How much do the roofs 1 to 6 give together? Walk along and add up.",v:{op:3},gone:["place"],c:3},{l:11,say:"Roof 1 gives 2. That makes 2.",ran:[9,10,11],v:{place:1},m:[["r","self.now",1]],c:3,k:7},{l:11,say:"Roof 2 gives 7. That makes 9.",ran:[10,11],v:{place:2},m:[["r","self.now",2]],c:3,k:8},{l:11,say:"Roof 3 gives 3. That makes 12.",ran:[10,11],v:{place:3},m:[["r","self.now",3]],c:3,k:9},{l:11,say:"Roof 4 gives 9. That makes 21.",ran:[10,11],v:{place:4},m:[["r","self.now",4]],c:3,k:10},{l:11,say:"Roof 5 gives 6. That makes 27.",ran:[10,11],v:{place:5},m:[["r","self.now",5]],c:3,k:11},{l:11,say:"Roof 6 gives 1. That makes 28.",ran:[10,11],v:{place:6},m:[["r","self.now",6]],c:3,k:12},{l:12,say:"Together: 28.",ran:[10,12],c:3,ret:28},{l:8,say:"How much do the roofs 0 to 7 give together? Walk along and add up.",v:{op:4},gone:["place"],c:4},{l:11,say:"Roof 0 gives 4. That makes 4.",ran:[9,10,11],v:{place:0},m:[["r","self.now",0]],c:4,k:13},{l:11,say:"Roof 1 gives 2. That makes 6.",ran:[10,11],v:{place:1},m:[["r","self.now",1]],c:4,k:14},{l:11,say:"Roof 2 gives 7. That makes 13.",ran:[10,11],v:{place:2},m:[["r","self.now",2]],c:4,k:15},{l:11,say:"Roof 3 gives 3. That makes 16.",ran:[10,11],v:{place:3},m:[["r","self.now",3]],c:4,k:16},{l:11,say:"Roof 4 gives 9. That makes 25.",ran:[10,11],v:{place:4},m:[["r","self.now",4]],c:4,k:17},{l:11,say:"Roof 5 gives 6. That makes 31.",ran:[10,11],v:{place:5},m:[["r","self.now",5]],c:4,k:18},{l:11,say:"Roof 6 gives 1. That makes 32.",ran:[10,11],v:{place:6},m:[["r","self.now",6]],c:4,k:19},{l:11,say:"Roof 7 gives 8. That makes 40.",ran:[10,11],v:{place:7},m:[["r","self.now",7]],c:4,k:20},{l:12,say:"Together: 40.",ran:[10,12],c:4,ret:40}],count:20,whole:28}],t={made:a,code:e,notes:s,counted:o,said:n,stub:l,runs:r};export{e as code,o as counted,t as default,a as made,s as notes,r as runs,n as said,l as stub};
