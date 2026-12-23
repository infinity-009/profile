const e="ac9dcb74a813",s=`from collections import OrderedDict


class Desk:
    def __init__(self, room: int):
        self.room = room
        self.cards = OrderedDict()

    def get(self, word: str) -> str | None:
        if word not in self.cards:
            return None
        self.cards.move_to_end(word)
        return self.cards[word]

    def put(self, word: str, meaning: str) -> None:
        self.cards[word] = meaning
        self.cards.move_to_end(word)
        if len(self.cards) > self.room:
            self.cards.popitem(last=False)`,a=[[12,"This is our `touch`. It costs one step, because inside there is a chain with arrows both ways."],[17,"A new word lands at the end by itself. A word that was there already keeps its old place, so it has to be moved."],[19,"`last=False` means the first item, the one left alone longest. Without it, the newest would go."]],n=[10,16],r=[5,10,12,17,19],l=`class Desk:
    """SAY"""

    def __init__(self, room: int):
            # your code here
        pass

    def get(self, word: str) -> str | None:
            # your code here
        pass

    def put(self, word: str, meaning: str) -> None:
            # your code here
        pass
`,t=[{args:[[["Desk",3],["put","sol","sun"],["put","mar","sea"],["put","pan","bread"],["get","sol"],["put","luz","light"],["get","mar"],["put","mar","sea"]]],answer:[null,null,null,"sun",null,null,null],error:null,calls:[{label:"__init__(3)",born:0,done:1,ret:null,args:{room:3},f:"__init__"},{label:"put(sol, sun)",born:1,done:2,ret:null,args:{word:"sol",meaning:"sun"},f:"put"},{label:"put(mar, sea)",born:2,done:3,ret:null,args:{word:"mar",meaning:"sea"},f:"put"},{label:"put(pan, bread)",born:3,done:4,ret:null,args:{word:"pan",meaning:"bread"},f:"put"},{label:"get(sol)",born:4,done:5,ret:"sun",args:{word:"sol"},f:"get"},{label:"put(luz, light)",born:5,done:6,ret:null,args:{word:"luz",meaning:"light"},f:"put"},{label:"get(mar)",born:7,done:8,ret:null,args:{word:"mar"},f:"get"},{label:"put(mar, sea)",born:8,done:9,ret:null,args:{word:"mar",meaning:"sea"},f:"put",again:2}],steps:[{l:5,say:"An `OrderedDict` with room for 3 cards. It is a map, and it knows the order of its items as well.",v:{ops:["Desk(3)","put('sol', 'sun')","put('mar', 'sea')","put('pan', 'bread')","get('sol')","put('luz', 'light')","get('mar')","put('mar', 'sea')"],op:0}},{l:17,say:"`sol` means sun. It lies at the end.",ran:[6,7,15,16,17],v:{op:1,"self.cards":{"%":[["sol","sun"]]}},m:[["w","self.cards","sol"]],c:1,k:1},{l:17,say:"`mar` means sea. It lies at the end.",ran:[18,15,16,17],v:{op:2,"self.cards":{"%":[["sol","sun"],["mar","sea"]]}},m:[["w","self.cards","mar"]],c:2,k:2},{l:17,say:"`pan` means bread. It lies at the end.",ran:[18,15,16,17],v:{op:3,"self.cards":{"%":[["sol","sun"],["mar","sea"],["pan","bread"]]}},m:[["w","self.cards","pan"]],c:3,k:3},{l:12,say:"`sol` is there. Move it to the end, because it was touched last.",ran:[18,9,10,12],v:{op:4,"self.cards":{"%":[["mar","sea"],["pan","bread"],["sol","sun"]]}},m:[["r","self.cards","sol"]],c:4,k:4},{l:17,say:"`luz` means light. It lies at the end.",ran:[13,15,16,17],v:{op:5,"self.cards":{"%":[["mar","sea"],["pan","bread"],["sol","sun"],["luz","light"]]}},m:[["r","self.cards","sol"],["w","self.cards","luz"]],c:5,k:5},{l:19,say:"That was one too many. The first one goes, and now `pan`, `sol` and `luz` are left.",ran:[18,19],v:{"self.cards":{"%":[["pan","bread"],["sol","sun"],["luz","light"]]}},c:5},{l:10,say:"Is there a card for `mar`? No.",ran:[9,10],v:{op:6},m:[["m","self.cards","mar"]],c:6,k:6},{l:17,say:"`mar` means sea. It lies at the end.",ran:[11,15,16,17],v:{op:7,"self.cards":{"%":[["pan","bread"],["sol","sun"],["luz","light"],["mar","sea"]]}},m:[["w","self.cards","mar"]],c:7,k:7},{l:19,say:"That was one too many. The first one goes, and now `sol`, `luz` and `mar` are left.",ran:[18,19],v:{"self.cards":{"%":[["sol","sun"],["luz","light"],["mar","sea"]]}},c:7}],count:7,whole:10}],o={made:e,code:s,notes:a,counted:n,said:r,stub:l,runs:t};export{s as code,n as counted,o as default,e as made,a as notes,t as runs,r as said,l as stub};
