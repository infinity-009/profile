const a="69f61acadfd5",e=`class Desk:
    def __init__(self, room: int):
        self.room = room
        self.cards = []

    def find(self, word: str) -> int:
        for place in range(len(self.cards)):
            seen = self.cards[place][0]
            if seen == word:
                return place
        return -1

    def get(self, word: str) -> str | None:
        place = self.find(word)
        if place < 0:
            return None
        card = self.cards.pop(place)
        self.cards.append(card)
        return card[1]

    def put(self, word: str, meaning: str) -> None:
        place = self.find(word)
        if place < 0 and len(self.cards) == self.room:
            place = 0
        if place >= 0:
            self.cards.pop(place)
        self.cards.append((word, meaning))`,n=[],r=[8,17,26],s=[9,13,17,18,21,24,26,27],l=`class Desk:
    """SAY"""

    def __init__(self, room: int):
            # your code here
        pass

    def find(self, word: str) -> int:
            # your code here
        pass

    def get(self, word: str) -> str | None:
            # your code here
        pass

    def put(self, word: str, meaning: str) -> None:
            # your code here
        pass
`,o=[{args:[[["Desk",3],["put","sol","sun"],["put","mar","sea"],["put","pan","bread"],["get","sol"],["put","luz","light"],["get","mar"],["put","mar","sea"]]],answer:[null,null,null,"sun",null,null,null],error:null,calls:[{label:"__init__(3)",born:0,done:0,ret:null,args:{room:3},f:"__init__"},{label:"put(sol, sun)",born:0,done:0,ret:null,args:{word:"sol",meaning:"sun"},f:"put"},{label:"find(sol)",born:0,up:1,done:0,ret:-1,args:{word:"sol"},f:"find"},{label:"put(mar, sea)",born:0,done:0,ret:null,args:{word:"mar",meaning:"sea"},f:"put"},{label:"find(mar)",born:0,up:3,done:0,ret:-1,args:{word:"mar"},f:"find"},{label:"put(pan, bread)",born:0,done:0,ret:null,args:{word:"pan",meaning:"bread"},f:"put"},{label:"find(pan)",born:0,up:5,done:0,ret:-1,args:{word:"pan"},f:"find"},{label:"get(sol)",born:1,done:5,ret:"sun",args:{word:"sol"},f:"get"},{label:"find(sol)",born:2,up:7,done:3,ret:0,args:{word:"sol"},f:"find",again:2},{label:"put(luz, light)",born:5,done:11,ret:null,args:{word:"luz",meaning:"light"},f:"put"},{label:"find(luz)",born:6,up:9,done:9,ret:-1,args:{word:"luz"},f:"find"},{label:"get(mar)",born:12,done:16,ret:null,args:{word:"mar"},f:"get"},{label:"find(mar)",born:13,up:11,done:16,ret:-1,args:{word:"mar"},f:"find",again:4},{label:"put(mar, sea)",born:16,done:22,ret:null,args:{word:"mar",meaning:"sea"},f:"put",again:3},{label:"find(mar)",born:17,up:13,done:20,ret:-1,args:{word:"mar"},f:"find",again:4}],steps:[{l:27,say:"`sol`, `mar` and `pan` lie in a row. Whatever was touched last lies at the right. Before a card is laid down, the row has to be read, in case it is there already.",ran:[2,3,4,21,6,7,11,22,23,25,27,21,6,7,8,9,7,11,22,23,25,27,21,6,7,8,9,7,8,9,7,11,22,23,25,27],v:{ops:["Desk(3)","put('sol', 'sun')","put('mar', 'sea')","put('pan', 'bread')","get('sol')","put('luz', 'light')","get('mar')","put('mar', 'sea')"],op:3,"self.cards":[["sol","sun"],["mar","sea"],["pan","bread"]],place:-1,word:"pan"},m:[["r","self.cards",0,0],["r","self.cards",0,0],["r","self.cards",1,0]],c:5,k:3},{l:13,say:"What does `sol` mean? Read along the row to find its card.",v:{op:4,word:"sol"},gone:["place"],c:7},{l:9,say:"`sol`. That is the one.",ran:[6,7,8,9],v:{place:0},m:[["r","self.cards",0,0]],c:8,k:4},{l:17,say:"Take the card out. 2 cards behind it had to move up.",ran:[10,14,15,17],v:{"self.cards":[["mar","sea"],["pan","bread"]],card:["sol","sun"]},c:7,k:6},{l:18,say:"Lay it down again at the right, because it was touched last.",v:{"self.cards":[["mar","sea"],["pan","bread"],["sol","sun"]]},c:7},{l:21,say:"A card for `luz`, please. Is there one already? Read along the row.",ran:[19,21],v:{op:5,word:"luz"},gone:["place","card"],m:[["r","card",1]],c:9},{l:9,say:"`mar`. Not the one.",ran:[6,7,8,9],v:{place:0},m:[["r","self.cards",0,0]],c:10,k:7},{l:9,say:"`pan`. Not the one.",ran:[7,8,9],v:{place:1},m:[["r","self.cards",1,0]],c:10,k:8},{l:9,say:"`sol`. Not the one.",ran:[7,8,9],v:{place:2},m:[["r","self.cards",2,0]],c:10,k:9},{l:24,say:"There is none, and the desk is full. The card at the left has been left alone longest, so `mar` has to go.",ran:[7,11,22,23,24],v:{place:0},c:9},{l:26,say:"Take it away. 2 cards behind it had to move up.",ran:[25,26],v:{"self.cards":[["pan","bread"],["sol","sun"]]},c:9,k:11},{l:27,say:"Lay `luz` down at the right.",v:{"self.cards":[["pan","bread"],["sol","sun"],["luz","light"]]},c:9},{l:13,say:"What does `mar` mean? Read along the row to find its card.",v:{op:6,word:"mar"},gone:["place"],c:11},{l:9,say:"`pan`. Not the one.",ran:[6,7,8,9],v:{place:0},m:[["r","self.cards",0,0]],c:12,k:12},{l:9,say:"`sol`. Not the one.",ran:[7,8,9],v:{place:1},m:[["r","self.cards",1,0]],c:12,k:13},{l:9,say:"`luz`. Not the one.",ran:[7,8,9],v:{place:2},m:[["r","self.cards",2,0]],c:12,k:14},{l:21,say:"A card for `mar`, please. Is there one already? Read along the row.",ran:[7,11,14,15,16,21],v:{op:7},gone:["place"],c:13},{l:9,say:"`pan`. Not the one.",ran:[6,7,8,9],v:{place:0},m:[["r","self.cards",0,0]],c:14,k:15},{l:9,say:"`sol`. Not the one.",ran:[7,8,9],v:{place:1},m:[["r","self.cards",1,0]],c:14,k:16},{l:9,say:"`luz`. Not the one.",ran:[7,8,9],v:{place:2},m:[["r","self.cards",2,0]],c:14,k:17},{l:24,say:"There is none, and the desk is full. The card at the left has been left alone longest, so `pan` has to go.",ran:[7,11,22,23,24],v:{place:0},c:13},{l:26,say:"Take it away. 2 cards behind it had to move up.",ran:[25,26],v:{"self.cards":[["sol","sun"],["luz","light"]]},c:13,k:19},{l:27,say:"Lay `mar` down at the right.",v:{"self.cards":[["sol","sun"],["luz","light"],["mar","sea"]]},c:13}],count:19,whole:23}],t={made:a,code:e,notes:n,counted:r,said:s,stub:l,runs:o};export{e as code,r as counted,t as default,a as made,n as notes,o as runs,s as said,l as stub};
