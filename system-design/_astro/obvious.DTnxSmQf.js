const e="b4863f9c34fb",a=`class Stations:
    def __init__(self):
        self.names = []

    def add(self, name: str) -> None:
        self.names.append(name)

    def has(self, name: str) -> bool:
        for other in self.names:
            if begins(other, name) and len(other) == len(name):
                return True
        return False

    def starts(self, letters: str) -> bool:
        for other in self.names:
            if begins(other, letters):
                return True
        return False


def begins(other: str, letters: str) -> bool:
    for i in range(len(letters)):
        if i == len(other) or other[i] != letters[i]:
            return False
    return True`,s=[],r=[23],t=[3,6,12,17,23],n=`class Stations:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def add(self, name: str) -> None:
            # your code here
        pass

    def has(self, name: str) -> bool:
            # your code here
        pass

    def starts(self, letters: str) -> bool:
            # your code here
        pass
`,l=[{args:[[["Stations"],["add","bari"],["add","bar"],["add","bath"],["add","rome"],["has","bat"],["starts","bat"]]],answer:[null,null,null,null,!1,!0],error:null,calls:[{label:"__init__()",born:0,done:0,ret:null,f:"__init__"},{label:"add(bari)",born:1,done:1,ret:null,args:{name:"bari"},f:"add"},{label:"add(bar)",born:2,done:2,ret:null,args:{name:"bar"},f:"add"},{label:"add(bath)",born:3,done:3,ret:null,args:{name:"bath"},f:"add"},{label:"add(rome)",born:4,done:4,ret:null,args:{name:"rome"},f:"add"},{label:"has(bat)",born:5,done:15,ret:!1,args:{name:"bat"},f:"has"},{label:"begins(bari, bat)",born:5,up:5,done:8,ret:!1,args:{other:"bari",letters:"bat"},f:"begins"},{label:"begins(bar, bat)",born:8,up:5,done:11,ret:!1,args:{other:"bar",letters:"bat"},f:"begins"},{label:"begins(bath, bat)",born:11,up:5,done:14,ret:!0,args:{other:"bath",letters:"bat"},f:"begins"},{label:"begins(rome, bat)",born:14,up:5,done:15,ret:!1,args:{other:"rome",letters:"bat"},f:"begins"},{label:"starts(bat)",born:16,done:25,ret:!0,args:{letters:"bat"},f:"starts"},{label:"begins(bari, bat)",born:16,up:10,done:19,ret:!1,args:{other:"bari",letters:"bat"},f:"begins",again:6},{label:"begins(bar, bat)",born:19,up:10,done:22,ret:!1,args:{other:"bar",letters:"bat"},f:"begins",again:7},{label:"begins(bath, bat)",born:22,up:10,done:25,ret:!0,args:{other:"bath",letters:"bat"},f:"begins",again:8}],steps:[{l:3,say:"An empty list of names.",ran:[2,3],v:{ops:["Stations()","add('bari')","add('bar')","add('bath')","add('rome')","has('bat')","starts('bat')"],op:0,"self.names":[]}},{l:6,say:"Put `bari` on the list.",ran:[5,6],v:{op:1,"self.names":["bari"],name:"bari"},c:1},{l:6,say:"Put `bar` on the list.",ran:[5,6],v:{op:2,"self.names":["bari","bar"],name:"bar"},c:2},{l:6,say:"Put `bath` on the list.",ran:[5,6],v:{op:3,"self.names":["bari","bar","bath"],name:"bath"},c:3},{l:6,say:"Put `rome` on the list.",ran:[5,6],v:{op:4,"self.names":["bari","bar","bath","rome"],name:"rome"},c:4},{l:23,say:"`b` against `bari`: the same.",ran:[8,9,21,22,23],v:{op:5,name:"bat",letters:"bat",other:"bari",i:0},m:[["r","self.names",0],["r","self.names",0,0],["r","name",0]],c:6,k:1},{l:23,say:"`a` against `bari`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",0,1],["r","name",1]],c:6,k:2},{l:23,say:"`t` against `bari`: there it is `r`. Not this one.",ran:[22,23],v:{i:2},m:[["r","self.names",0,2],["r","name",2]],c:6,k:3},{l:23,say:"`b` against `bar`: the same.",ran:[24,10,9,21,22,23],v:{other:"bar",i:0},m:[["r","self.names",1],["r","self.names",1,0],["r","name",0]],c:7,k:4},{l:23,say:"`a` against `bar`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",1,1],["r","name",1]],c:7,k:5},{l:23,say:"`t` against `bar`: there it is `r`. Not this one.",ran:[22,23],v:{i:2},m:[["r","self.names",1,2],["r","name",2]],c:7,k:6},{l:23,say:"`b` against `bath`: the same.",ran:[24,10,9,21,22,23],v:{other:"bath",i:0},m:[["r","self.names",2],["r","self.names",2,0],["r","name",0]],c:8,k:7},{l:23,say:"`a` against `bath`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",2,1],["r","name",1]],c:8,k:8},{l:23,say:"`t` against `bath`: the same.",ran:[22,23],v:{i:2},m:[["r","self.names",2,2],["r","name",2]],c:8,k:9},{l:23,say:"`b` against `rome`: there it is `r`. Not this one.",ran:[22,25,10,9,21,22,23],v:{other:"rome",i:0},m:[["r","self.names",3],["r","self.names",3,0],["r","name",0]],c:9,k:10},{l:12,say:"`bat` was held against every name, and none is the same.",ran:[24,10,9,12],gone:["letters","i"],c:5,ret:!1},{l:23,say:"`b` against `bari`: the same.",ran:[14,15,21,22,23],v:{op:6,letters:"bat",other:"bari",i:0},gone:["name"],m:[["r","self.names",0],["r","self.names",0,0],["r","letters",0]],c:11,k:11},{l:23,say:"`a` against `bari`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",0,1],["r","letters",1]],c:11,k:12},{l:23,say:"`t` against `bari`: there it is `r`. Not this one.",ran:[22,23],v:{i:2},m:[["r","self.names",0,2],["r","letters",2]],c:11,k:13},{l:23,say:"`b` against `bar`: the same.",ran:[24,16,15,21,22,23],v:{other:"bar",i:0},m:[["r","self.names",1],["r","self.names",1,0],["r","letters",0]],c:12,k:14},{l:23,say:"`a` against `bar`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",1,1],["r","letters",1]],c:12,k:15},{l:23,say:"`t` against `bar`: there it is `r`. Not this one.",ran:[22,23],v:{i:2},m:[["r","self.names",1,2],["r","letters",2]],c:12,k:16},{l:23,say:"`b` against `bath`: the same.",ran:[24,16,15,21,22,23],v:{other:"bath",i:0},m:[["r","self.names",2],["r","self.names",2,0],["r","letters",0]],c:13,k:17},{l:23,say:"`a` against `bath`: the same.",ran:[22,23],v:{i:1},m:[["r","self.names",2,1],["r","letters",1]],c:13,k:18},{l:23,say:"`t` against `bath`: the same.",ran:[22,23],v:{i:2},m:[["r","self.names",2,2],["r","letters",2]],c:13,k:19},{l:17,say:"Yes: `bath` begins with `bat`.",ran:[22,25,16,17],gone:["i"],c:10,ret:!0}],count:19,whole:26}],b={made:e,code:a,notes:s,counted:r,said:t,stub:n,runs:l};export{a as code,r as counted,b as default,e as made,s as notes,l as runs,t as said,n as stub};
