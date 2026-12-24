const e="9cca6f412fe3",n=`class Playlist:
    def __init__(self):
        self.order = []

    def find(self, song: str) -> int | None:
        for place in range(len(self.order)):
            if self.order[place] == song:
                return place
        return None

    def add(self, song: str) -> bool:
        if self.find(song) is not None:
            return False
        self.order.append(song)
        return True

    def where(self, song: str) -> int | None:
        return self.find(song)

    def at(self, place: int) -> str:
        return self.order[place]

    def swap(self, a: str, b: str) -> None:
        i, j = self.find(a), self.find(b)
        self.order[i], self.order[j] = b, a`,o=[],r=[7,21],a=[2,7,14,17,21,23,25],s=`class Playlist:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def find(self, song: str) -> int | None:
            # your code here
        pass

    def add(self, song: str) -> bool:
            # your code here
        pass

    def where(self, song: str) -> int | None:
            # your code here
        pass

    def at(self, place: int) -> str:
            # your code here
        pass

    def swap(self, a: str, b: str) -> None:
            # your code here
        pass
`,l=[{args:[[["Playlist"],["add","Rain"],["add","Blue"],["add","Home"],["add","Gold"],["add","Moon"],["where","Gold"],["at",1],["swap","Rain","Moon"],["where","Moon"]]],answer:[!0,!0,!0,!0,!0,3,"Blue",null,0],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"add(Rain)",born:1,done:2,ret:!0,args:{song:"Rain"},f:"add"},{label:"find(Rain)",born:1,up:1,done:1,ret:null,args:{song:"Rain"},f:"find"},{label:"add(Blue)",born:2,done:3,ret:!0,args:{song:"Blue"},f:"add"},{label:"find(Blue)",born:2,up:3,done:2,ret:null,args:{song:"Blue"},f:"find"},{label:"add(Home)",born:3,done:4,ret:!0,args:{song:"Home"},f:"add"},{label:"find(Home)",born:3,up:5,done:3,ret:null,args:{song:"Home"},f:"find"},{label:"add(Gold)",born:4,done:5,ret:!0,args:{song:"Gold"},f:"add"},{label:"find(Gold)",born:4,up:7,done:4,ret:null,args:{song:"Gold"},f:"find"},{label:"add(Moon)",born:5,done:6,ret:!0,args:{song:"Moon"},f:"add"},{label:"find(Moon)",born:5,up:9,done:5,ret:null,args:{song:"Moon"},f:"find"},{label:"where(Gold)",born:6,done:11,ret:3,args:{song:"Gold"},f:"where"},{label:"find(Gold)",born:7,up:11,done:11,ret:3,args:{song:"Gold"},f:"find",again:8},{label:"at(1)",born:11,done:11,ret:"Blue",args:{place:1},f:"at"},{label:"swap(Rain, Moon)",born:12,done:19,ret:null,args:{a:"Rain",b:"Moon"},f:"swap"},{label:"find(Rain)",born:13,up:14,done:14,ret:0,args:{song:"Rain"},f:"find",again:2},{label:"find(Moon)",born:14,up:14,done:19,ret:4,args:{song:"Moon"},f:"find",again:10},{label:"where(Moon)",born:20,done:22,ret:0,args:{song:"Moon"},f:"where"},{label:"find(Moon)",born:21,up:17,done:22,ret:0,args:{song:"Moon"},f:"find",again:10}],steps:[{l:2,say:"One row of songs, and nothing else. A song has a place, and nobody has written down which.",v:{ops:["Playlist()","add('Rain')","add('Blue')","add('Home')","add('Gold')","add('Moon')","where('Gold')","at(1)","swap('Rain', 'Moon')","where('Moon')"],op:0}},{l:14,say:"`Rain` goes to the end. The row was empty.",ran:[3,11,5,6,9,12,14],v:{op:1,"self.order":["Rain"]},c:1},{l:14,say:"`Blue` goes to the end. But first 1 song had to be read, in case it is there already.",ran:[15,11,5,6,7,6,9,12,14],v:{op:2,"self.order":["Rain","Blue"]},m:[["r","self.order",0]],c:3,k:1},{l:14,say:"`Home` goes to the end. But first 2 songs had to be read, in case it is there already.",ran:[15,11,5,6,7,6,7,6,9,12,14],v:{op:3,"self.order":["Rain","Blue","Home"]},m:[["r","self.order",0],["r","self.order",1]],c:5,k:3},{l:14,say:"`Gold` goes to the end. But first 3 songs had to be read, in case it is there already.",ran:[15,11,5,6,7,6,7,6,7,6,9,12,14],v:{op:4,"self.order":["Rain","Blue","Home","Gold"]},m:[["r","self.order",0],["r","self.order",1],["r","self.order",2]],c:7,k:6},{l:14,say:"`Moon` goes to the end. But first 4 songs had to be read, in case it is there already.",ran:[15,11,5,6,7,6,7,6,7,6,7,6,9,12,14],v:{op:5,"self.order":["Rain","Blue","Home","Gold","Moon"]},m:[["r","self.order",0],["r","self.order",1],["r","self.order",2],["r","self.order",3]],c:9,k:10},{l:17,say:"Where is `Gold`? Read the row from the beginning.",ran:[15,17],v:{op:6},c:11},{l:7,say:"Place 0: `Rain`. No.",ran:[5,6,7],m:[["r","self.order",0]],c:12,k:11},{l:7,say:"Place 1: `Blue`. No.",ran:[6,7],m:[["r","self.order",1]],c:12,k:12},{l:7,say:"Place 2: `Home`. No.",ran:[6,7],m:[["r","self.order",2]],c:12,k:13},{l:7,say:"Place 3: `Gold`. Found.",ran:[6,7],m:[["r","self.order",3]],c:12,k:14},{l:21,say:"What plays at place 1? Here the row is quick: `Blue`, in one step.",ran:[8,18,20,21],v:{op:7},m:[["r","self.order",1]],c:13,k:15,ret:"Blue"},{l:23,say:"`Rain` and `Moon` change places. To do that, both have to be found.",v:{op:8},c:14},{l:7,say:"Place 0: `Rain`. Found.",ran:[5,6,7],m:[["r","self.order",0]],c:15,k:16},{l:7,say:"Place 0: `Rain`. No.",ran:[8,5,6,7],m:[["r","self.order",0]],c:16,k:17},{l:7,say:"Place 1: `Blue`. No.",ran:[6,7],m:[["r","self.order",1]],c:16,k:18},{l:7,say:"Place 2: `Home`. No.",ran:[6,7],m:[["r","self.order",2]],c:16,k:19},{l:7,say:"Place 3: `Gold`. No.",ran:[6,7],m:[["r","self.order",3]],c:16,k:20},{l:7,say:"Place 4: `Moon`. Found.",ran:[6,7],m:[["r","self.order",4]],c:16,k:21},{l:25,say:"Now they have changed places. That was one step, after all the reading.",ran:[8,24,25],v:{"self.order":["Moon","Blue","Home","Gold","Rain"]},m:[["w","self.order",0],["w","self.order",4]],c:14},{l:17,say:"Where is `Moon`? Read the row from the beginning.",v:{op:9},c:17},{l:7,say:"Place 0: `Moon`. Found.",ran:[5,6,7],m:[["r","self.order",0]],c:18,k:22}],count:22,whole:22}],d={made:e,code:n,notes:o,counted:r,said:a,stub:s,runs:l};export{n as code,r as counted,d as default,e as made,o as notes,l as runs,a as said,s as stub};
