const e="31006decf998",n=`from collections import deque

class Bank:
    def __init__(self, money: dict):
        self.money = dict(money)
        self.open, self.line = {}, deque()

    def settle(self, now) -> None:
        while self.line and self.line[0][0] <= now:
            end, number = self.line.popleft()
            if number in self.open:
                giver, _, amount = self.open.pop(number)
                self.money[giver] += amount

    def offer(self, now, number, giver, taker, amount) -> bool:
        self.settle(now)
        if self.money[giver] < amount:
            return False
        self.money[giver] -= amount
        self.open[number] = giver, taker, amount
        self.line.append((now + 24, number))
        return True

    def accept(self, now, number) -> bool:
        self.settle(now)
        if number not in self.open:
            return False
        _, taker, amount = self.open.pop(number)
        self.money[taker] += amount
        return True

    def balance(self, now, name) -> int:
        self.settle(now)
        return self.money[name]`,o=[[9,"The only line of the class that knows when an offer is over. All of them wait equally long, so the first in the line ends first, and nobody behind it has to be read."],[10,"Taken out for good. No later call looks at it again."],[16,"The first line of every method. After it, everything that fell due has happened, and no other line thinks about time."],[26,"Not open any more? It was accepted, or it ran out, or it never was. One question answers all three."]],a=[8,9],t=[4,11,13,21,26,29,34],r=`class Bank:
    """SAY"""

    def __init__(self, money: dict):
            # your code here
        pass

    def settle(self, now) -> None:
            # your code here
        pass

    def offer(self, now, number, giver, taker, amount) -> bool:
            # your code here
        pass

    def accept(self, now, number) -> bool:
            # your code here
        pass

    def balance(self, now, name) -> int:
            # your code here
        pass
`,l=`from collections import deque

class Bank:
    #: A bank opens. {listed([f'{k} has {v}' for k, v in money.items()])}, and there are no offers yet.
    def __init__(self, money: dict):
        self.money = dict(money)
        self.open, self.line = {}, deque()

    #+
    def settle(self, now) -> None:
        #= The only line of the class that knows when an offer is over. All of them wait equally long, so the first in the line ends first, and nobody behind it has to be read.
        #+
        while self.line and self.line[0][0] <= now:
            #= Taken out for good. No later call looks at it again.
            end, number = self.line.popleft()
            #no: Hour {now}. First settle what fell due. Offer {number} was over at hour {end}, but somebody had said yes before that. Nothing to give back.
            if number in self.open:
                giver, _, amount = self.open.pop(number)
                #: Hour {now}. First settle what fell due. Offer {number} was over at hour {end}, so {giver} gets {amount} back. From now on it is in the balance, and nobody adds it up again.
                self.money[giver] += amount

    def offer(self, now, number, giver, taker, amount) -> bool:
        #= The first line of every method. After it, everything that fell due has happened, and no other line thinks about time.
        self.settle(now)
        if self.money[giver] < amount:
            return False
        self.money[giver] -= amount
        self.open[number] = giver, taker, amount
        #: Hour {now}: {giver} offers {taker} {amount}. The money leaves {giver} at once, and offer {number} joins the end of the line, until hour {now + 24}.
        self.line.append((now + 24, number))
        return True

    def accept(self, now, number) -> bool:
        self.settle(now)
        #= Not open any more? It was accepted, or it ran out, or it never was. One question answers all three.
        #yes: Hour {now}: a yes to offer {number}. It is not open any more, so the answer is no.
        if number not in self.open:
            return False
        _, taker, amount = self.open.pop(number)
        #: Hour {now}: {taker} says yes to offer {number} and gets {amount}. It is not open any more.
        self.money[taker] += amount
        return True

    def balance(self, now, name) -> int:
        self.settle(now)
        #: Hour {now}: {name} has {returned}. One look at the front of the line, and nothing to add up.
        return self.money[name]
`,s=JSON.parse(`[{"args":[[["Bank",{"Mia":100,"Tom":50}],["offer",0,1,"Mia","Tom",60],["offer",6,2,"Mia","Tom",30],["accept",10,1],["balance",20,"Mia"],["balance",30,"Mia"],["offer",32,3,"Tom","Mia",70],["accept",56,3],["offer",57,4,"Mia","Tom",20],["balance",62,"Tom"],["balance",70,"Mia"],["balance",85,"Mia"]]],"answer":[true,true,true,10,40,true,false,true,110,20,40],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"offer(0, 1, Mia, Tom, 60)","born":1,"done":2,"ret":true,"args":{"now":0,"number":1,"giver":"Mia","taker":"Tom","amount":60},"f":"offer"},{"label":"settle(0)","born":1,"up":1,"done":1,"ret":null,"args":{"now":0},"f":"settle"},{"label":"offer(6, 2, Mia, Tom, 30)","born":2,"done":3,"ret":true,"args":{"now":6,"number":2,"giver":"Mia","taker":"Tom","amount":30},"f":"offer"},{"label":"settle(6)","born":2,"up":3,"done":2,"ret":null,"args":{"now":6},"f":"settle"},{"label":"accept(10, 1)","born":3,"done":4,"ret":true,"args":{"now":10,"number":1},"f":"accept"},{"label":"settle(10)","born":3,"up":5,"done":3,"ret":null,"args":{"now":10},"f":"settle"},{"label":"balance(20, Mia)","born":4,"done":4,"ret":10,"args":{"now":20,"name":"Mia"},"f":"balance"},{"label":"settle(20)","born":4,"up":7,"done":4,"ret":null,"args":{"now":20},"f":"settle"},{"label":"balance(30, Mia)","born":5,"done":7,"ret":40,"args":{"now":30,"name":"Mia"},"f":"balance"},{"label":"settle(30)","born":5,"up":9,"done":7,"ret":null,"args":{"now":30},"f":"settle"},{"label":"offer(32, 3, Tom, Mia, 70)","born":8,"done":9,"ret":true,"args":{"now":32,"number":3,"giver":"Tom","taker":"Mia","amount":70},"f":"offer"},{"label":"settle(32)","born":8,"up":11,"done":8,"ret":null,"args":{"now":32},"f":"settle"},{"label":"accept(56, 3)","born":9,"done":11,"ret":false,"args":{"now":56,"number":3},"f":"accept"},{"label":"settle(56)","born":9,"up":13,"done":10,"ret":null,"args":{"now":56},"f":"settle"},{"label":"offer(57, 4, Mia, Tom, 20)","born":11,"done":12,"ret":true,"args":{"now":57,"number":4,"giver":"Mia","taker":"Tom","amount":20},"f":"offer"},{"label":"settle(57)","born":11,"up":15,"done":11,"ret":null,"args":{"now":57},"f":"settle"},{"label":"balance(62, Tom)","born":12,"done":12,"ret":110,"args":{"now":62,"name":"Tom"},"f":"balance"},{"label":"settle(62)","born":12,"up":17,"done":12,"ret":null,"args":{"now":62},"f":"settle"},{"label":"balance(70, Mia)","born":13,"done":13,"ret":20,"args":{"now":70,"name":"Mia"},"f":"balance"},{"label":"settle(70)","born":13,"up":19,"done":13,"ret":null,"args":{"now":70},"f":"settle"},{"label":"balance(85, Mia)","born":14,"done":15,"ret":40,"args":{"now":85,"name":"Mia"},"f":"balance"},{"label":"settle(85)","born":14,"up":21,"done":15,"ret":null,"args":{"now":85},"f":"settle"}],"steps":[{"l":4,"say":"A bank opens. Mia has 100 and Tom has 50, and there are no offers yet.","v":{"money":{"%":[["Mia",100],["Tom",50]]},"ops":["Bank({'Mia': 100, 'Tom': 50})","offer(0, 1, 'Mia', 'Tom', 60)","offer(6, 2, 'Mia', 'Tom', 30)","accept(10, 1)","balance(20, 'Mia')","balance(30, 'Mia')","offer(32, 3, 'Tom', 'Mia', 70)","accept(56, 3)","offer(57, 4, 'Mia', 'Tom', 20)","balance(62, 'Tom')","balance(70, 'Mia')","balance(85, 'Mia')"],"op":0}},{"l":21,"say":"Hour 0: Mia offers Tom 60. The money leaves Mia at once, and offer 1 joins the end of the line, until hour 24.","ran":[5,6,15,8,9,16,17,19,20,21],"v":{"now":0,"self.money":{"%":[["Mia",40],["Tom",50]]},"self.open":{"%":[[1,["Mia","Tom",60]]]},"op":1},"gone":["money"],"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",1]],"c":1,"k":1},{"l":21,"say":"Hour 6: Mia offers Tom 30. The money leaves Mia at once, and offer 2 joins the end of the line, until hour 30.","ran":[22,15,8,9,16,17,19,20,21],"v":{"now":6,"self.money":{"%":[["Mia",10],["Tom",50]]},"self.open":{"%":[[1,["Mia","Tom",60]],[2,["Mia","Tom",30]]]},"op":2},"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",2]],"c":3,"k":2},{"l":29,"say":"Hour 10: Tom says yes to offer 1 and gets 60. It is not open any more.","ran":[22,24,8,9,25,26,28,29],"v":{"now":10,"self.money":{"%":[["Mia",10],["Tom",110]]},"self.open":{"%":[[2,["Mia","Tom",30]]]},"op":3},"m":[["r","self.open",1],["w","self.money","Tom"]],"c":5,"k":3},{"l":34,"say":"Hour 20: Mia has 10. One look at the front of the line, and nothing to add up.","ran":[30,32,8,9,33,34],"v":{"now":20,"op":4},"m":[["r","self.money","Mia"]],"c":7,"k":4,"ret":10},{"l":11,"say":"Hour 30. First settle what fell due. Offer 1 was over at hour 24, but somebody had said yes before that. Nothing to give back.","ran":[32,8,9,10,11],"v":{"now":30,"op":5},"m":[["m","self.open",1]],"c":10,"k":6},{"l":13,"say":"Hour 30. First settle what fell due. Offer 2 was over at hour 30, so Mia gets 30 back. From now on it is in the balance, and nobody adds it up again.","ran":[9,10,11,12,13],"v":{"self.money":{"%":[["Mia",40],["Tom",110]]},"self.open":{"%":[]}},"m":[["r","self.open",2],["w","self.money","Mia"]],"c":10,"k":7},{"l":34,"say":"Hour 30: Mia has 40. One look at the front of the line, and nothing to add up.","ran":[9,33,34],"m":[["r","self.money","Mia"]],"c":9,"ret":40},{"l":21,"say":"Hour 32: Tom offers Mia 70. The money leaves Tom at once, and offer 3 joins the end of the line, until hour 56.","ran":[15,8,9,16,17,19,20,21],"v":{"now":32,"self.money":{"%":[["Mia",40],["Tom",40]]},"self.open":{"%":[[3,["Tom","Mia",70]]]},"op":6},"m":[["r","self.money","Tom"],["w","self.money","Tom"],["w","self.open",3]],"c":11,"k":8},{"l":13,"say":"Hour 56. First settle what fell due. Offer 3 was over at hour 56, so Tom gets 70 back. From now on it is in the balance, and nobody adds it up again.","ran":[22,24,8,9,10,11,12,13],"v":{"now":56,"self.money":{"%":[["Mia",40],["Tom",110]]},"self.open":{"%":[]},"op":7},"m":[["r","self.open",3],["w","self.money","Tom"]],"c":14,"k":10},{"l":26,"say":"Hour 56: a yes to offer 3. It is not open any more, so the answer is no.","ran":[9,25,26],"m":[["m","self.open",3]],"c":13},{"l":21,"say":"Hour 57: Mia offers Tom 20. The money leaves Mia at once, and offer 4 joins the end of the line, until hour 81.","ran":[27,15,8,9,16,17,19,20,21],"v":{"now":57,"self.money":{"%":[["Mia",20],["Tom",110]]},"self.open":{"%":[[4,["Mia","Tom",20]]]},"op":8},"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",4]],"c":15,"k":11},{"l":34,"say":"Hour 62: Tom has 110. One look at the front of the line, and nothing to add up.","ran":[22,32,8,9,33,34],"v":{"now":62,"op":9},"m":[["r","self.money","Tom"]],"c":17,"k":12,"ret":110},{"l":34,"say":"Hour 70: Mia has 20. One look at the front of the line, and nothing to add up.","ran":[32,8,9,33,34],"v":{"now":70,"op":10},"m":[["r","self.money","Mia"]],"c":19,"k":13,"ret":20},{"l":13,"say":"Hour 85. First settle what fell due. Offer 4 was over at hour 81, so Mia gets 20 back. From now on it is in the balance, and nobody adds it up again.","ran":[32,8,9,10,11,12,13],"v":{"now":85,"self.money":{"%":[["Mia",40],["Tom",110]]},"self.open":{"%":[]},"op":11},"m":[["r","self.open",4],["w","self.money","Mia"]],"c":22,"k":15},{"l":34,"say":"Hour 85: Mia has 40. One look at the front of the line, and nothing to add up.","ran":[9,33,34],"m":[["r","self.money","Mia"]],"c":21,"ret":40}],"count":15,"whole":16},{"name":"Two run out together","args":[[["Bank",{"Mia":100,"Tom":50}],["offer",0,1,"Mia","Tom",40],["offer",0,2,"Mia","Tom",50],["balance",40,"Mia"]]],"answer":[true,true,100],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"offer(0, 1, Mia, Tom, 40)","born":1,"done":2,"ret":true,"args":{"now":0,"number":1,"giver":"Mia","taker":"Tom","amount":40},"f":"offer"},{"label":"settle(0)","born":1,"up":1,"done":1,"ret":null,"args":{"now":0},"f":"settle"},{"label":"offer(0, 2, Mia, Tom, 50)","born":2,"done":3,"ret":true,"args":{"now":0,"number":2,"giver":"Mia","taker":"Tom","amount":50},"f":"offer"},{"label":"settle(0)","born":2,"up":3,"done":2,"ret":null,"args":{"now":0},"f":"settle","again":2},{"label":"balance(40, Mia)","born":3,"done":5,"ret":100,"args":{"now":40,"name":"Mia"},"f":"balance"},{"label":"settle(40)","born":3,"up":5,"done":5,"ret":null,"args":{"now":40},"f":"settle"}],"steps":[{"l":4,"say":"A bank opens. Mia has 100 and Tom has 50, and there are no offers yet.","v":{"money":{"%":[["Mia",100],["Tom",50]]},"ops":["Bank({'Mia': 100, 'Tom': 50})","offer(0, 1, 'Mia', 'Tom', 40)","offer(0, 2, 'Mia', 'Tom', 50)","balance(40, 'Mia')"],"op":0}},{"l":21,"say":"Hour 0: Mia offers Tom 40. The money leaves Mia at once, and offer 1 joins the end of the line, until hour 24.","ran":[5,6,15,8,9,16,17,19,20,21],"v":{"now":0,"self.money":{"%":[["Mia",60],["Tom",50]]},"self.open":{"%":[[1,["Mia","Tom",40]]]},"op":1},"gone":["money"],"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",1]],"c":1,"k":1},{"l":21,"say":"Hour 0: Mia offers Tom 50. The money leaves Mia at once, and offer 2 joins the end of the line, until hour 24.","ran":[22,15,8,9,16,17,19,20,21],"v":{"self.money":{"%":[["Mia",10],["Tom",50]]},"self.open":{"%":[[1,["Mia","Tom",40]],[2,["Mia","Tom",50]]]},"op":2},"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",2]],"c":3,"k":2},{"l":13,"say":"Hour 40. First settle what fell due. Offer 1 was over at hour 24, so Mia gets 40 back. From now on it is in the balance, and nobody adds it up again.","ran":[22,32,8,9,10,11,12,13],"v":{"now":40,"self.money":{"%":[["Mia",50],["Tom",50]]},"self.open":{"%":[[2,["Mia","Tom",50]]]},"op":3},"m":[["r","self.open",1],["w","self.money","Mia"]],"c":6,"k":4},{"l":13,"say":"Hour 40. First settle what fell due. Offer 2 was over at hour 24, so Mia gets 50 back. From now on it is in the balance, and nobody adds it up again.","ran":[9,10,11,12,13],"v":{"self.money":{"%":[["Mia",100],["Tom",50]]},"self.open":{"%":[]}},"m":[["r","self.open",2],["w","self.money","Mia"]],"c":6,"k":5},{"l":34,"say":"Hour 40: Mia has 100. One look at the front of the line, and nothing to add up.","ran":[9,33,34],"m":[["r","self.money","Mia"]],"c":5,"ret":100}],"count":5,"whole":6},{"name":"One hour before the end","args":[[["Bank",{"Mia":100,"Tom":50}],["offer",0,1,"Mia","Tom",60],["accept",23,1],["accept",24,1],["balance",30,"Tom"]]],"answer":[true,true,false,110],"error":null,"calls":[{"label":"__init__()","born":0,"done":1,"ret":null,"f":"__init__"},{"label":"offer(0, 1, Mia, Tom, 60)","born":1,"done":2,"ret":true,"args":{"now":0,"number":1,"giver":"Mia","taker":"Tom","amount":60},"f":"offer"},{"label":"settle(0)","born":1,"up":1,"done":1,"ret":null,"args":{"now":0},"f":"settle"},{"label":"accept(23, 1)","born":2,"done":3,"ret":true,"args":{"now":23,"number":1},"f":"accept"},{"label":"settle(23)","born":2,"up":3,"done":2,"ret":null,"args":{"now":23},"f":"settle"},{"label":"accept(24, 1)","born":3,"done":5,"ret":false,"args":{"now":24,"number":1},"f":"accept"},{"label":"settle(24)","born":3,"up":5,"done":4,"ret":null,"args":{"now":24},"f":"settle"},{"label":"balance(30, Tom)","born":5,"done":5,"ret":110,"args":{"now":30,"name":"Tom"},"f":"balance"},{"label":"settle(30)","born":5,"up":7,"done":5,"ret":null,"args":{"now":30},"f":"settle"}],"steps":[{"l":4,"say":"A bank opens. Mia has 100 and Tom has 50, and there are no offers yet.","v":{"money":{"%":[["Mia",100],["Tom",50]]},"ops":["Bank({'Mia': 100, 'Tom': 50})","offer(0, 1, 'Mia', 'Tom', 60)","accept(23, 1)","accept(24, 1)","balance(30, 'Tom')"],"op":0}},{"l":21,"say":"Hour 0: Mia offers Tom 60. The money leaves Mia at once, and offer 1 joins the end of the line, until hour 24.","ran":[5,6,15,8,9,16,17,19,20,21],"v":{"now":0,"self.money":{"%":[["Mia",40],["Tom",50]]},"self.open":{"%":[[1,["Mia","Tom",60]]]},"op":1},"gone":["money"],"m":[["r","self.money","Mia"],["w","self.money","Mia"],["w","self.open",1]],"c":1,"k":1},{"l":29,"say":"Hour 23: Tom says yes to offer 1 and gets 60. It is not open any more.","ran":[22,24,8,9,25,26,28,29],"v":{"now":23,"self.money":{"%":[["Mia",40],["Tom",110]]},"self.open":{"%":[]},"op":2},"m":[["r","self.open",1],["w","self.money","Tom"]],"c":3,"k":2},{"l":11,"say":"Hour 24. First settle what fell due. Offer 1 was over at hour 24, but somebody had said yes before that. Nothing to give back.","ran":[30,24,8,9,10,11],"v":{"now":24,"op":3},"m":[["m","self.open",1]],"c":6,"k":4},{"l":26,"say":"Hour 24: a yes to offer 1. It is not open any more, so the answer is no.","ran":[9,25,26],"m":[["m","self.open",1]],"c":5},{"l":34,"say":"Hour 30: Tom has 110. One look at the front of the line, and nothing to add up.","ran":[27,32,8,9,33,34],"v":{"now":30,"op":4},"m":[["r","self.money","Tom"]],"c":7,"k":5,"ret":110}],"count":5,"whole":6}]`),f={made:e,code:n,notes:o,counted:a,said:t,stub:r,source:l,runs:s};export{n as code,a as counted,f as default,e as made,o as notes,s as runs,t as said,l as source,r as stub};
