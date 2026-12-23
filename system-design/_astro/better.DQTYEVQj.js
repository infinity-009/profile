const e="b02c48e273b1",a=`from random import choice


class House:
    def __init__(self):
        self.chairs = []
        self.chair_of = {}

    def add(self, name: str) -> bool:
        if name in self.chair_of:
            return False
        self.chair_of[name] = len(self.chairs)
        self.chairs.append(name)
        return True

    def remove(self, name: str) -> bool:
        if name not in self.chair_of:
            return False
        free = self.chair_of.pop(name)
        last = self.chairs.pop()
        if last != name:
            self.chairs[free] = last
            self.chair_of[last] = free
        return True

    def pick(self) -> str:
        return choice(self.chairs)`,n=[[7,"From a name to the number of a chair. This is what the row of chairs cannot do: find somebody by name."],[20,"Taking away the last item is the one thing a list can remove in a single step."],[21,"If the one who leaves sat on the last chair, there is no gap, and nothing to put right."],[23,"The line that people forget. The map and the row must tell the same story again before anybody asks."],[27,"The row has no gaps, so every chair that can be drawn has somebody on it, and everybody has the same chance."]],s=[10,17,22],r=[10,13,16,17,19,20,22,23,27],o=`class House:
    """SAY"""

    def __init__(self):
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
`,t=`from random import choice


class House:
    def __init__(self):
        self.chairs = []
        #= From a name to the number of a chair. This is what the row of chairs cannot do: find somebody by name.
        self.chair_of = {}

    def add(self, name: str) -> bool:
        #+
        #yes: Is {name} in the map? Yes, so {name} lives here already.
        if name in self.chair_of:
            return False
        self.chair_of[name] = len(self.chairs)
        #: {"" if ops[op + 1:op + 2] and (ops[op + 1].startswith("add") or len(self.chairs) == op) else f"{name} takes the next chair, number {len(self.chairs) - 1}. The map writes it down."}
        self.chairs.append(name)
        return True

    #: {f"{listed(self.chairs)} live in the house, each on a chair of their own, and the map knows which. " if len(self.chairs) == op - 1 else ""}{name} moves out.
    def remove(self, name: str) -> bool:
        #+
        #yes: Is {name} in the map? No, so there is nobody to take out.
        if name not in self.chair_of:
            return False
        #: Nobody is asked: the map knows that {name} had chair {free}. Now that chair is empty.
        free = self.chair_of.pop(name)
        #= Taking away the last item is the one thing a list can remove in a single step.
        #: {f"That was the last chair in the row, so it leaves no gap. Nobody has to move." if last == name else f"A gap would spoil the draw. {last} sits on the last chair, so {last} gets up."}
        last = self.chairs.pop()
        #= If the one who leaves sat on the last chair, there is no gap, and nothing to put right.
        if last != name:
            #+
            #: {last} takes chair {free}. One person has moved, and all the others stayed where they were. But the map still says chair {self.chair_of[last]}.
            self.chairs[free] = last
            #= The line that people forget. The map and the row must tell the same story again before anybody asks.
            #: Put the map right: {last} is on chair {free}.
            self.chair_of[last] = free
        return True

    def pick(self) -> str:
        #= The row has no gaps, so every chair that can be drawn has somebody on it, and everybody has the same chance.
        #: Draw one chair, each with the same chance. {returned} sits on it, and washes the dishes tonight.
        return choice(self.chairs)
`,i=JSON.parse(`[{"args":[[["House"],["add","Ana"],["add","Ben"],["add","Cem"],["add","Dia"],["add","Eli"],["remove","Ben"],["remove","Eli"],["add","Fay"],["pick"]]],"answer":[true,true,true,true,true,true,true,true,"Ana"],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Ana)","born":0,"done":0,"ret":true,"args":{"name":"Ana"},"f":"add"},{"label":"add(Ben)","born":0,"done":0,"ret":true,"args":{"name":"Ben"},"f":"add"},{"label":"add(Cem)","born":0,"done":0,"ret":true,"args":{"name":"Cem"},"f":"add"},{"label":"add(Dia)","born":0,"done":0,"ret":true,"args":{"name":"Dia"},"f":"add"},{"label":"add(Eli)","born":0,"done":0,"ret":true,"args":{"name":"Eli"},"f":"add"},{"label":"remove(Ben)","born":0,"done":5,"ret":true,"args":{"name":"Ben"},"f":"remove"},{"label":"remove(Eli)","born":5,"done":10,"ret":true,"args":{"name":"Eli"},"f":"remove"},{"label":"add(Fay)","born":10,"done":11,"ret":true,"args":{"name":"Fay"},"f":"add"},{"label":"pick()","born":11,"done":11,"ret":"Ana","f":"pick"}],"steps":[{"l":16,"say":"Ana, Ben, Cem, Dia and Eli live in the house, each on a chair of their own, and the map knows which. Ben moves out.","ran":[5,6,7,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,16],"v":{"ops":["House()","add('Ana')","add('Ben')","add('Cem')","add('Dia')","add('Eli')","remove('Ben')","remove('Eli')","add('Fay')","pick()"],"op":6,"self.chairs":["Ana","Ben","Cem","Dia","Eli"],"name":"Ben","self.chair_of":{"%":[["Ana",0],["Ben",1],["Cem",2],["Dia",3],["Eli",4]]}},"m":[["m","self.chair_of","Ana"],["w","self.chair_of","Ana"],["m","self.chair_of","Ben"],["w","self.chair_of","Ben"],["m","self.chair_of","Cem"],["w","self.chair_of","Cem"],["m","self.chair_of","Dia"],["w","self.chair_of","Dia"],["m","self.chair_of","Eli"],["w","self.chair_of","Eli"]],"c":6,"k":5},{"l":19,"say":"Nobody is asked: the map knows that Ben had chair 1. Now that chair is empty.","ran":[17,19],"v":{"free":1,"self.chair_of":{"%":[["Ana",0],["Cem",2],["Dia",3],["Eli",4]]}},"m":[["r","self.chair_of","Ben"]],"c":6,"k":6},{"l":20,"say":"A gap would spoil the draw. Eli sits on the last chair, so Eli gets up.","v":{"self.chairs":["Ana","Ben","Cem","Dia"],"last":"Eli"},"c":6},{"l":22,"say":"Eli takes chair 1. One person has moved, and all the others stayed where they were. But the map still says chair 4.","ran":[21,22],"v":{"self.chairs":["Ana","Eli","Cem","Dia"]},"m":[["w","self.chairs",1]],"c":6,"k":7},{"l":23,"say":"Put the map right: Eli is on chair 1.","v":{"self.chair_of":{"%":[["Ana",0],["Cem",2],["Dia",3],["Eli",1]]}},"m":[["w","self.chair_of","Eli"]],"c":6},{"l":16,"say":"Eli moves out.","ran":[24,16],"v":{"op":7,"name":"Eli"},"gone":["free","last"],"c":7},{"l":19,"say":"Nobody is asked: the map knows that Eli had chair 1. Now that chair is empty.","ran":[17,19],"v":{"free":1,"self.chair_of":{"%":[["Ana",0],["Cem",2],["Dia",3]]}},"m":[["r","self.chair_of","Eli"]],"c":7,"k":8},{"l":20,"say":"A gap would spoil the draw. Dia sits on the last chair, so Dia gets up.","v":{"self.chairs":["Ana","Eli","Cem"],"last":"Dia"},"c":7},{"l":22,"say":"Dia takes chair 1. One person has moved, and all the others stayed where they were. But the map still says chair 3.","ran":[21,22],"v":{"self.chairs":["Ana","Dia","Cem"]},"m":[["w","self.chairs",1]],"c":7,"k":9},{"l":23,"say":"Put the map right: Dia is on chair 1.","v":{"self.chair_of":{"%":[["Ana",0],["Cem",2],["Dia",1]]}},"m":[["w","self.chair_of","Dia"]],"c":7},{"l":13,"say":"Fay takes the next chair, number 3. The map writes it down.","ran":[24,9,10,12,13],"v":{"op":8,"self.chairs":["Ana","Dia","Cem","Fay"],"name":"Fay","self.chair_of":{"%":[["Ana",0],["Cem",2],["Dia",1],["Fay",3]]}},"gone":["free","last"],"m":[["m","self.chair_of","Fay"],["w","self.chair_of","Fay"]],"c":8,"k":10},{"l":27,"say":"Draw one chair, each with the same chance. Ana sits on it, and washes the dishes tonight.","ran":[14,26,27],"v":{"op":9},"gone":["name"],"c":9,"ret":"Ana"}],"count":10,"whole":12},{"name":"The last chair","args":[[["House"],["add","Ana"],["add","Ben"],["add","Cem"],["remove","Cem"],["pick"]]],"answer":[true,true,true,true,"Ana"],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Ana)","born":0,"done":0,"ret":true,"args":{"name":"Ana"},"f":"add"},{"label":"add(Ben)","born":0,"done":0,"ret":true,"args":{"name":"Ben"},"f":"add"},{"label":"add(Cem)","born":0,"done":0,"ret":true,"args":{"name":"Cem"},"f":"add"},{"label":"remove(Cem)","born":0,"done":3,"ret":true,"args":{"name":"Cem"},"f":"remove"},{"label":"pick()","born":3,"done":3,"ret":"Ana","f":"pick"}],"steps":[{"l":16,"say":"Ana, Ben and Cem live in the house, each on a chair of their own, and the map knows which. Cem moves out.","ran":[5,6,7,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,16],"v":{"ops":["House()","add('Ana')","add('Ben')","add('Cem')","remove('Cem')","pick()"],"op":4,"self.chairs":["Ana","Ben","Cem"],"name":"Cem","self.chair_of":{"%":[["Ana",0],["Ben",1],["Cem",2]]}},"m":[["m","self.chair_of","Ana"],["w","self.chair_of","Ana"],["m","self.chair_of","Ben"],["w","self.chair_of","Ben"],["m","self.chair_of","Cem"],["w","self.chair_of","Cem"]],"c":4,"k":3},{"l":19,"say":"Nobody is asked: the map knows that Cem had chair 2. Now that chair is empty.","ran":[17,19],"v":{"free":2,"self.chair_of":{"%":[["Ana",0],["Ben",1]]}},"m":[["r","self.chair_of","Cem"]],"c":4,"k":4},{"l":20,"say":"That was the last chair in the row, so it leaves no gap. Nobody has to move.","v":{"self.chairs":["Ana","Ben"],"last":"Cem"},"c":4},{"l":27,"say":"Draw one chair, each with the same chance. Ana sits on it, and washes the dishes tonight.","ran":[21,24,26,27],"v":{"op":5},"gone":["name","free","last"],"c":5,"ret":"Ana"}],"count":4,"whole":4},{"name":"Twice, and not at all","args":[[["House"],["add","Ana"],["add","Ana"],["add","Ben"],["remove","Cem"],["remove","Ana"],["remove","Ana"]]],"answer":[true,false,true,false,true,false],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Ana)","born":0,"done":0,"ret":true,"args":{"name":"Ana"},"f":"add"},{"label":"add(Ana)","born":0,"done":1,"ret":false,"args":{"name":"Ana"},"f":"add","again":1},{"label":"add(Ben)","born":1,"done":2,"ret":true,"args":{"name":"Ben"},"f":"add"},{"label":"remove(Cem)","born":2,"done":4,"ret":false,"args":{"name":"Cem"},"f":"remove"},{"label":"remove(Ana)","born":4,"done":9,"ret":true,"args":{"name":"Ana"},"f":"remove"},{"label":"remove(Ana)","born":9,"done":11,"ret":false,"args":{"name":"Ana"},"f":"remove","again":5}],"steps":[{"l":10,"say":"Is Ana in the map? Yes, so Ana lives here already.","ran":[5,6,7,9,10,12,13,14,9,10],"v":{"ops":["House()","add('Ana')","add('Ana')","add('Ben')","remove('Cem')","remove('Ana')","remove('Ana')"],"op":2,"self.chairs":["Ana"],"name":"Ana","self.chair_of":{"%":[["Ana",0]]}},"m":[["m","self.chair_of","Ana"],["w","self.chair_of","Ana"],["r","self.chair_of","Ana"]],"c":2,"k":2},{"l":13,"say":"Ben takes the next chair, number 1. The map writes it down.","ran":[11,9,10,12,13],"v":{"op":3,"self.chairs":["Ana","Ben"],"name":"Ben","self.chair_of":{"%":[["Ana",0],["Ben",1]]}},"m":[["m","self.chair_of","Ben"],["w","self.chair_of","Ben"]],"c":3,"k":3},{"l":16,"say":"Cem moves out.","ran":[14,16],"v":{"op":4,"name":"Cem"},"c":4},{"l":17,"say":"Is Cem in the map? No, so there is nobody to take out.","m":[["m","self.chair_of","Cem"]],"c":4,"k":4},{"l":16,"say":"Ana moves out.","ran":[18,16],"v":{"op":5,"name":"Ana"},"c":5},{"l":19,"say":"Nobody is asked: the map knows that Ana had chair 0. Now that chair is empty.","ran":[17,19],"v":{"free":0,"self.chair_of":{"%":[["Ben",1]]}},"m":[["r","self.chair_of","Ana"]],"c":5,"k":5},{"l":20,"say":"A gap would spoil the draw. Ben sits on the last chair, so Ben gets up.","v":{"self.chairs":["Ana"],"last":"Ben"},"c":5},{"l":22,"say":"Ben takes chair 0. One person has moved, and all the others stayed where they were. But the map still says chair 1.","ran":[21,22],"v":{"self.chairs":["Ben"]},"m":[["w","self.chairs",0]],"c":5,"k":6},{"l":23,"say":"Put the map right: Ben is on chair 0.","v":{"self.chair_of":{"%":[["Ben",0]]}},"m":[["w","self.chair_of","Ben"]],"c":5},{"l":16,"say":"Ana moves out.","ran":[24,16],"v":{"op":6},"gone":["free","last"],"c":6},{"l":17,"say":"Is Ana in the map? No, so there is nobody to take out.","m":[["m","self.chair_of","Ana"]],"c":6,"k":7}],"count":7,"whole":11},{"name":"The first to come leaves first","args":[[["House"],["add","Ana"],["add","Ben"],["add","Cem"],["add","Dia"],["remove","Ana"],["remove","Ben"],["remove","Cem"]]],"answer":[true,true,true,true,true,true,true],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Ana)","born":0,"done":0,"ret":true,"args":{"name":"Ana"},"f":"add"},{"label":"add(Ben)","born":0,"done":0,"ret":true,"args":{"name":"Ben"},"f":"add"},{"label":"add(Cem)","born":0,"done":0,"ret":true,"args":{"name":"Cem"},"f":"add"},{"label":"add(Dia)","born":0,"done":0,"ret":true,"args":{"name":"Dia"},"f":"add"},{"label":"remove(Ana)","born":0,"done":5,"ret":true,"args":{"name":"Ana"},"f":"remove"},{"label":"remove(Ben)","born":5,"done":10,"ret":true,"args":{"name":"Ben"},"f":"remove"},{"label":"remove(Cem)","born":10,"done":13,"ret":true,"args":{"name":"Cem"},"f":"remove"}],"steps":[{"l":16,"say":"Ana, Ben, Cem and Dia live in the house, each on a chair of their own, and the map knows which. Ana moves out.","ran":[5,6,7,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,9,10,12,13,14,16],"v":{"ops":["House()","add('Ana')","add('Ben')","add('Cem')","add('Dia')","remove('Ana')","remove('Ben')","remove('Cem')"],"op":5,"self.chairs":["Ana","Ben","Cem","Dia"],"name":"Ana","self.chair_of":{"%":[["Ana",0],["Ben",1],["Cem",2],["Dia",3]]}},"m":[["m","self.chair_of","Ana"],["w","self.chair_of","Ana"],["m","self.chair_of","Ben"],["w","self.chair_of","Ben"],["m","self.chair_of","Cem"],["w","self.chair_of","Cem"],["m","self.chair_of","Dia"],["w","self.chair_of","Dia"]],"c":5,"k":4},{"l":19,"say":"Nobody is asked: the map knows that Ana had chair 0. Now that chair is empty.","ran":[17,19],"v":{"free":0,"self.chair_of":{"%":[["Ben",1],["Cem",2],["Dia",3]]}},"m":[["r","self.chair_of","Ana"]],"c":5,"k":5},{"l":20,"say":"A gap would spoil the draw. Dia sits on the last chair, so Dia gets up.","v":{"self.chairs":["Ana","Ben","Cem"],"last":"Dia"},"c":5},{"l":22,"say":"Dia takes chair 0. One person has moved, and all the others stayed where they were. But the map still says chair 3.","ran":[21,22],"v":{"self.chairs":["Dia","Ben","Cem"]},"m":[["w","self.chairs",0]],"c":5,"k":6},{"l":23,"say":"Put the map right: Dia is on chair 0.","v":{"self.chair_of":{"%":[["Ben",1],["Cem",2],["Dia",0]]}},"m":[["w","self.chair_of","Dia"]],"c":5},{"l":16,"say":"Ben moves out.","ran":[24,16],"v":{"op":6,"name":"Ben"},"gone":["free","last"],"c":6},{"l":19,"say":"Nobody is asked: the map knows that Ben had chair 1. Now that chair is empty.","ran":[17,19],"v":{"free":1,"self.chair_of":{"%":[["Cem",2],["Dia",0]]}},"m":[["r","self.chair_of","Ben"]],"c":6,"k":7},{"l":20,"say":"A gap would spoil the draw. Cem sits on the last chair, so Cem gets up.","v":{"self.chairs":["Dia","Ben"],"last":"Cem"},"c":6},{"l":22,"say":"Cem takes chair 1. One person has moved, and all the others stayed where they were. But the map still says chair 2.","ran":[21,22],"v":{"self.chairs":["Dia","Cem"]},"m":[["w","self.chairs",1]],"c":6,"k":8},{"l":23,"say":"Put the map right: Cem is on chair 1.","v":{"self.chair_of":{"%":[["Cem",1],["Dia",0]]}},"m":[["w","self.chair_of","Cem"]],"c":6},{"l":16,"say":"Cem moves out.","ran":[24,16],"v":{"op":7,"name":"Cem"},"gone":["free","last"],"c":7},{"l":19,"say":"Nobody is asked: the map knows that Cem had chair 1. Now that chair is empty.","ran":[17,19],"v":{"free":1,"self.chair_of":{"%":[["Dia",0]]}},"m":[["r","self.chair_of","Cem"]],"c":7,"k":9},{"l":20,"say":"That was the last chair in the row, so it leaves no gap. Nobody has to move.","v":{"self.chairs":["Dia"],"last":"Cem"},"c":7}],"count":9,"whole":13}]`),l={made:e,code:a,notes:n,counted:s,said:r,stub:o,source:t,runs:i};export{a as code,s as counted,l as default,e as made,n as notes,i as runs,r as said,t as source,o as stub};
