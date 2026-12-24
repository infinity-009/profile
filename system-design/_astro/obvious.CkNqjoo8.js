const e="585beafa36e5",a=`from random import choice


class House:
    def __init__(self):
        self.chairs = []

    def find(self, name: str) -> int:
        for chair in range(len(self.chairs)):
            if self.chairs[chair] == name:
                return chair
        return -1

    def add(self, name: str) -> bool:
        if self.find(name) >= 0:
            return False
        self.chairs.append(name)
        return True

    def remove(self, name: str) -> bool:
        free = self.find(name)
        if free < 0:
            return False
        for chair in range(free, len(self.chairs) - 1):
            self.chairs[chair] = self.chairs[chair + 1]
        self.chairs.pop()
        return True

    def pick(self) -> str:
        return choice(self.chairs)`,r=[],n=[10,25],s=[10,17,20,25,30],i=`class House:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def find(self, name: str) -> int:
            # your code here
        pass

    def add(self, name: str) -> bool:
            # your code here
        pass

    def remove(self, name: str) -> bool:
            # your code here
        pass

    def pick(self) -> str:
            # your code here
        pass
`,l=[{args:[[["House"],["add","Ana"],["add","Ben"],["add","Cem"],["add","Dia"],["add","Eli"],["remove","Ben"],["remove","Eli"],["add","Fay"],["pick"]]],answer:[!0,!0,!0,!0,!0,!0,!0,!0,"Fay"],error:null,calls:[{label:"__init__()",born:0,done:0,ret:null,f:"__init__"},{label:"add(Ana)",born:0,done:0,ret:!0,args:{name:"Ana"},f:"add"},{label:"find(Ana)",born:0,up:1,done:0,ret:-1,args:{name:"Ana"},f:"find"},{label:"add(Ben)",born:0,done:0,ret:!0,args:{name:"Ben"},f:"add"},{label:"find(Ben)",born:0,up:3,done:0,ret:-1,args:{name:"Ben"},f:"find"},{label:"add(Cem)",born:0,done:0,ret:!0,args:{name:"Cem"},f:"add"},{label:"find(Cem)",born:0,up:5,done:0,ret:-1,args:{name:"Cem"},f:"find"},{label:"add(Dia)",born:0,done:0,ret:!0,args:{name:"Dia"},f:"add"},{label:"find(Dia)",born:0,up:7,done:0,ret:-1,args:{name:"Dia"},f:"find"},{label:"add(Eli)",born:0,done:0,ret:!0,args:{name:"Eli"},f:"add"},{label:"find(Eli)",born:0,up:9,done:0,ret:-1,args:{name:"Eli"},f:"find"},{label:"remove(Ben)",born:0,done:6,ret:!0,args:{name:"Ben"},f:"remove"},{label:"find(Ben)",born:1,up:11,done:3,ret:1,args:{name:"Ben"},f:"find",again:4},{label:"remove(Eli)",born:6,done:11,ret:!0,args:{name:"Eli"},f:"remove"},{label:"find(Eli)",born:7,up:13,done:11,ret:3,args:{name:"Eli"},f:"find",again:10},{label:"add(Fay)",born:11,done:12,ret:!0,args:{name:"Fay"},f:"add"},{label:"find(Fay)",born:11,up:15,done:11,ret:-1,args:{name:"Fay"},f:"find"},{label:"pick()",born:12,done:12,ret:"Fay",f:"pick"}],steps:[{l:20,say:"5 people have moved in. Each time, all who were there already had to be asked whether the name was taken. Now Ben moves out. Go along the row and ask for Ben.",ran:[14,8,9,10,9,10,9,12,15,17,18,14,8,9,10,9,10,9,10,9,12,15,17,18,14,8,9,10,9,10,9,10,9,10,9,12,15,17,18,20],v:{ops:["House()","add('Ana')","add('Ben')","add('Cem')","add('Dia')","add('Eli')","remove('Ben')","remove('Eli')","add('Fay')","pick()"],op:6,"self.chairs":["Ana","Ben","Cem","Dia","Eli"],name:"Ben"},m:[["r","self.chairs",0],["r","self.chairs",0],["r","self.chairs",1],["r","self.chairs",0],["r","self.chairs",1],["r","self.chairs",2],["r","self.chairs",0],["r","self.chairs",1],["r","self.chairs",2],["r","self.chairs",3]],c:11,k:10},{l:10,say:"Chair 0: Ana. No.",ran:[8,9,10],v:{chair:0},m:[["r","self.chairs",0]],c:12,k:11},{l:10,say:"Chair 1: Ben. Found.",ran:[9,10],v:{chair:1},m:[["r","self.chairs",1]],c:12,k:12},{l:25,say:"Cem gets up and moves to chair 1, so that there is no gap.",ran:[11,21,22,24,25],v:{"self.chairs":["Ana","Cem","Cem","Dia","Eli"],free:1},m:[["r","self.chairs",2],["w","self.chairs",1]],c:11,k:13},{l:25,say:"Dia gets up and moves to chair 2, so that there is no gap.",ran:[24,25],v:{"self.chairs":["Ana","Cem","Dia","Dia","Eli"],chair:2},m:[["r","self.chairs",3],["w","self.chairs",2]],c:11,k:14},{l:25,say:"Eli gets up and moves to chair 3, so that there is no gap.",ran:[24,25],v:{"self.chairs":["Ana","Cem","Dia","Eli","Eli"],chair:3},m:[["r","self.chairs",4],["w","self.chairs",3]],c:11,k:15},{l:20,say:"Eli moves out. Go along the row and ask for Eli.",ran:[24,26,27,20],v:{op:7,"self.chairs":["Ana","Cem","Dia","Eli"],name:"Eli"},gone:["free","chair"],c:13},{l:10,say:"Chair 0: Ana. No.",ran:[8,9,10],v:{chair:0},m:[["r","self.chairs",0]],c:14,k:16},{l:10,say:"Chair 1: Cem. No.",ran:[9,10],v:{chair:1},m:[["r","self.chairs",1]],c:14,k:17},{l:10,say:"Chair 2: Dia. No.",ran:[9,10],v:{chair:2},m:[["r","self.chairs",2]],c:14,k:18},{l:10,say:"Chair 3: Eli. Found.",ran:[9,10],v:{chair:3},m:[["r","self.chairs",3]],c:14,k:19},{l:17,say:"Does Fay live here already? 3 people had to be asked. No. So Fay takes chair 3.",ran:[11,21,22,24,26,27,14,8,9,10,9,10,9,10,9,12,15,17],v:{op:8,"self.chairs":["Ana","Cem","Dia","Fay"],name:"Fay"},gone:["chair"],m:[["r","self.chairs",0],["r","self.chairs",1],["r","self.chairs",2]],c:15,k:22},{l:30,say:"Draw one chair, each with the same chance. Fay sits on it, and washes the dishes tonight.",ran:[18,29,30],v:{op:9},gone:["name"],c:17,ret:"Fay"}],count:22,whole:13}],o={made:e,code:a,notes:r,counted:n,said:s,stub:i,runs:l};export{a as code,n as counted,o as default,e as made,r as notes,l as runs,s as said,i as stub};
