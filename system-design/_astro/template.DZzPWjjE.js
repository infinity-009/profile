const e="6db8ab74d713",a=`class Playlist:
    def __init__(self):
        self.order = []
        self.place = {}

    def add(self, song: str) -> bool:
        if song in self.place:
            return False
        self.place[song] = len(self.order)
        self.order.append(song)
        return True

    def where(self, song: str) -> int | None:
        return self.place.get(song)

    def at(self, place: int) -> str:
        return self.order[place]

    def swap(self, a: str, b: str) -> None:
        i, j = self.place[a], self.place[b]
        self.order[i], self.order[j] = b, a
        self.place[a], self.place[b] = j, i`,n=[[3,"Quick at “what plays at place 3?”. Slow at “where is this song?”, because it has to be read from the beginning."],[4,"The other way round: quick at “where is this song?”, and it has no place 3 at all."],[7,"A question by name, so it goes to the map."],[10,"Every change is made in both, in the same method. Whoever changes only one of them has two tools that disagree."],[22,"Not finished before this line. The order of the two lines makes no difference, as long as nobody can ask in between."]],o=[7,14,17,20],l=[7,10,14,17,20,21,22],s=`class Playlist:
    """SAY"""

    def __init__(self):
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
`,r=`class Playlist:
    def __init__(self):
        #= Quick at “what plays at place 3?”. Slow at “where is this song?”, because it has to be read from the beginning.
        self.order = []
        #= The other way round: quick at “where is this song?”, and it has no place 3 at all.
        self.place = {}

    def add(self, song: str) -> bool:
        #= A question by name, so it goes to the map.
        #+
        #yes: Is \`{song}\` in there already? The map says yes, in one step. So it is not added again.
        if song in self.place:
            return False
        self.place[song] = len(self.order)
        #= Every change is made in both, in the same method. Whoever changes only one of them has two tools that disagree.
        #: {"The first song. " if len(self.order) == 1 else ""}\`{song}\` goes to the end of the row, and the map writes down its place: {len(self.order) - 1}.
        self.order.append(song)
        return True

    def where(self, song: str) -> int | None:
        #+
        #: Where is \`{song}\`? That is a question by name, so ask the map. One step: place {returned}.
        return self.place.get(song)

    def at(self, place: int) -> str:
        #+
        #: What plays at place {place}? That is a question by place, so ask the row. One step: \`{returned}\`.
        return self.order[place]

    def swap(self, a: str, b: str) -> None:
        #+
        #: \`{a}\` and \`{b}\` change places. The map knows where they are: {i} and {j}.
        i, j = self.place[a], self.place[b]
        #: The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.
        self.order[i], self.order[j] = b, a
        #= Not finished before this line. The order of the two lines makes no difference, as long as nobody can ask in between.
        #: Now the map has changed as well, and they agree again.
        self.place[a], self.place[b] = j, i
`,t=JSON.parse('[{"args":[[["Playlist"],["add","Rain"],["add","Blue"],["add","Home"],["add","Gold"],["add","Moon"],["where","Gold"],["at",1],["swap","Rain","Moon"],["where","Moon"]]],"answer":[true,true,true,true,true,3,"Blue",null,0],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Rain)","born":0,"done":1,"ret":true,"args":{"song":"Rain"},"f":"add"},{"label":"add(Blue)","born":1,"done":2,"ret":true,"args":{"song":"Blue"},"f":"add"},{"label":"add(Home)","born":2,"done":3,"ret":true,"args":{"song":"Home"},"f":"add"},{"label":"add(Gold)","born":3,"done":4,"ret":true,"args":{"song":"Gold"},"f":"add"},{"label":"add(Moon)","born":4,"done":5,"ret":true,"args":{"song":"Moon"},"f":"add"},{"label":"where(Gold)","born":5,"done":5,"ret":3,"args":{"song":"Gold"},"f":"where"},{"label":"at(1)","born":6,"done":6,"ret":"Blue","args":{"place":1},"f":"at"},{"label":"swap(Rain, Moon)","born":7,"done":9,"ret":null,"args":{"a":"Rain","b":"Moon"},"f":"swap"},{"label":"where(Moon)","born":10,"done":10,"ret":0,"args":{"song":"Moon"},"f":"where"}],"steps":[{"l":10,"say":"The first song. `Rain` goes to the end of the row, and the map writes down its place: 0.","ran":[2,3,4,6,7,9,10],"v":{"ops":["Playlist()","add(\'Rain\')","add(\'Blue\')","add(\'Home\')","add(\'Gold\')","add(\'Moon\')","where(\'Gold\')","at(1)","swap(\'Rain\', \'Moon\')","where(\'Moon\')"],"op":1,"self.order":["Rain"],"self.place":{"%":[["Rain",0]]},"song":"Rain"},"m":[["m","self.place","Rain"],["w","self.place","Rain"]],"c":1,"k":1},{"l":10,"say":"`Blue` goes to the end of the row, and the map writes down its place: 1.","ran":[11,6,7,9,10],"v":{"op":2,"self.order":["Rain","Blue"],"self.place":{"%":[["Rain",0],["Blue",1]]},"song":"Blue"},"m":[["m","self.place","Blue"],["w","self.place","Blue"]],"c":2,"k":2},{"l":10,"say":"`Home` goes to the end of the row, and the map writes down its place: 2.","ran":[11,6,7,9,10],"v":{"op":3,"self.order":["Rain","Blue","Home"],"self.place":{"%":[["Rain",0],["Blue",1],["Home",2]]},"song":"Home"},"m":[["m","self.place","Home"],["w","self.place","Home"]],"c":3,"k":3},{"l":10,"say":"`Gold` goes to the end of the row, and the map writes down its place: 3.","ran":[11,6,7,9,10],"v":{"op":4,"self.order":["Rain","Blue","Home","Gold"],"self.place":{"%":[["Rain",0],["Blue",1],["Home",2],["Gold",3]]},"song":"Gold"},"m":[["m","self.place","Gold"],["w","self.place","Gold"]],"c":4,"k":4},{"l":10,"say":"`Moon` goes to the end of the row, and the map writes down its place: 4.","ran":[11,6,7,9,10],"v":{"op":5,"self.order":["Rain","Blue","Home","Gold","Moon"],"self.place":{"%":[["Rain",0],["Blue",1],["Home",2],["Gold",3],["Moon",4]]},"song":"Moon"},"m":[["m","self.place","Moon"],["w","self.place","Moon"]],"c":5,"k":5},{"l":14,"say":"Where is `Gold`? That is a question by name, so ask the map. One step: place 3.","ran":[11,13,14],"v":{"op":6,"song":"Gold"},"m":[["r","self.place","Gold"]],"c":6,"k":6,"ret":3},{"l":17,"say":"What plays at place 1? That is a question by place, so ask the row. One step: `Blue`.","ran":[16,17],"v":{"op":7,"place":1},"gone":["song"],"m":[["r","self.order",1]],"c":7,"k":7,"ret":"Blue"},{"l":20,"say":"`Rain` and `Moon` change places. The map knows where they are: 0 and 4.","ran":[19,20],"v":{"op":8,"a":"Rain","b":"Moon"},"gone":["place"],"m":[["r","self.place","Rain"],["r","self.place","Moon"]],"c":8,"k":8},{"l":21,"say":"The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.","v":{"self.order":["Moon","Blue","Home","Gold","Rain"]},"m":[["w","self.order",0],["w","self.order",4]],"c":8},{"l":22,"say":"Now the map has changed as well, and they agree again.","v":{"self.place":{"%":[["Rain",4],["Blue",1],["Home",2],["Gold",3],["Moon",0]]}},"m":[["w","self.place","Rain"],["w","self.place","Moon"]],"c":8},{"l":14,"say":"Where is `Moon`? That is a question by name, so ask the map. One step: place 0.","ran":[13,14],"v":{"op":9,"song":"Moon"},"gone":["a","b"],"m":[["r","self.place","Moon"]],"c":9,"k":9,"ret":0}],"count":9,"whole":11},{"name":"The same song twice","args":[[["Playlist"],["add","Rain"],["add","Blue"],["add","Rain"],["at",1],["where","Home"],["swap","Rain","Blue"]]],"answer":[true,true,false,"Blue",null,null],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Rain)","born":0,"done":1,"ret":true,"args":{"song":"Rain"},"f":"add"},{"label":"add(Blue)","born":1,"done":2,"ret":true,"args":{"song":"Blue"},"f":"add"},{"label":"add(Rain)","born":2,"done":3,"ret":false,"args":{"song":"Rain"},"f":"add","again":1},{"label":"at(1)","born":3,"done":3,"ret":"Blue","args":{"place":1},"f":"at"},{"label":"where(Home)","born":4,"done":4,"ret":null,"args":{"song":"Home"},"f":"where"},{"label":"swap(Rain, Blue)","born":5,"done":7,"ret":null,"args":{"a":"Rain","b":"Blue"},"f":"swap"}],"steps":[{"l":10,"say":"The first song. `Rain` goes to the end of the row, and the map writes down its place: 0.","ran":[2,3,4,6,7,9,10],"v":{"ops":["Playlist()","add(\'Rain\')","add(\'Blue\')","add(\'Rain\')","at(1)","where(\'Home\')","swap(\'Rain\', \'Blue\')"],"op":1,"self.order":["Rain"],"self.place":{"%":[["Rain",0]]},"song":"Rain"},"m":[["m","self.place","Rain"],["w","self.place","Rain"]],"c":1,"k":1},{"l":10,"say":"`Blue` goes to the end of the row, and the map writes down its place: 1.","ran":[11,6,7,9,10],"v":{"op":2,"self.order":["Rain","Blue"],"self.place":{"%":[["Rain",0],["Blue",1]]},"song":"Blue"},"m":[["m","self.place","Blue"],["w","self.place","Blue"]],"c":2,"k":2},{"l":7,"say":"Is `Rain` in there already? The map says yes, in one step. So it is not added again.","ran":[11,6,7],"v":{"op":3,"song":"Rain"},"m":[["r","self.place","Rain"]],"c":3,"k":3},{"l":17,"say":"What plays at place 1? That is a question by place, so ask the row. One step: `Blue`.","ran":[8,16,17],"v":{"op":4,"place":1},"gone":["song"],"m":[["r","self.order",1]],"c":4,"k":4,"ret":"Blue"},{"l":14,"say":"Where is `Home`? That is a question by name, so ask the map. One step: place None.","ran":[13,14],"v":{"op":5,"song":"Home"},"gone":["place"],"m":[["m","self.place","Home"]],"c":5,"k":5,"ret":null},{"l":20,"say":"`Rain` and `Blue` change places. The map knows where they are: 0 and 1.","ran":[19,20],"v":{"op":6,"a":"Rain","b":"Blue"},"gone":["song"],"m":[["r","self.place","Rain"],["r","self.place","Blue"]],"c":6,"k":6},{"l":21,"say":"The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.","v":{"self.order":["Blue","Rain"]},"m":[["w","self.order",0],["w","self.order",1]],"c":6},{"l":22,"say":"Now the map has changed as well, and they agree again.","v":{"self.place":{"%":[["Rain",1],["Blue",0]]}},"m":[["w","self.place","Rain"],["w","self.place","Blue"]],"c":6}],"count":6,"whole":8},{"name":"Three changes in a row","args":[[["Playlist"],["add","Rain"],["add","Blue"],["add","Home"],["swap","Rain","Blue"],["swap","Rain","Home"],["swap","Blue","Home"],["where","Rain"],["at",0]]],"answer":[true,true,true,null,null,null,2,"Home"],"error":null,"calls":[{"label":"__init__()","born":0,"done":0,"ret":null,"f":"__init__"},{"label":"add(Rain)","born":0,"done":1,"ret":true,"args":{"song":"Rain"},"f":"add"},{"label":"add(Blue)","born":1,"done":2,"ret":true,"args":{"song":"Blue"},"f":"add"},{"label":"add(Home)","born":2,"done":3,"ret":true,"args":{"song":"Home"},"f":"add"},{"label":"swap(Rain, Blue)","born":3,"done":5,"ret":null,"args":{"a":"Rain","b":"Blue"},"f":"swap"},{"label":"swap(Rain, Home)","born":6,"done":8,"ret":null,"args":{"a":"Rain","b":"Home"},"f":"swap"},{"label":"swap(Blue, Home)","born":9,"done":11,"ret":null,"args":{"a":"Blue","b":"Home"},"f":"swap"},{"label":"where(Rain)","born":12,"done":12,"ret":2,"args":{"song":"Rain"},"f":"where"},{"label":"at(0)","born":13,"done":13,"ret":"Home","args":{"place":0},"f":"at"}],"steps":[{"l":10,"say":"The first song. `Rain` goes to the end of the row, and the map writes down its place: 0.","ran":[2,3,4,6,7,9,10],"v":{"ops":["Playlist()","add(\'Rain\')","add(\'Blue\')","add(\'Home\')","swap(\'Rain\', \'Blue\')","swap(\'Rain\', \'Home\')","swap(\'Blue\', \'Home\')","where(\'Rain\')","at(0)"],"op":1,"self.order":["Rain"],"self.place":{"%":[["Rain",0]]},"song":"Rain"},"m":[["m","self.place","Rain"],["w","self.place","Rain"]],"c":1,"k":1},{"l":10,"say":"`Blue` goes to the end of the row, and the map writes down its place: 1.","ran":[11,6,7,9,10],"v":{"op":2,"self.order":["Rain","Blue"],"self.place":{"%":[["Rain",0],["Blue",1]]},"song":"Blue"},"m":[["m","self.place","Blue"],["w","self.place","Blue"]],"c":2,"k":2},{"l":10,"say":"`Home` goes to the end of the row, and the map writes down its place: 2.","ran":[11,6,7,9,10],"v":{"op":3,"self.order":["Rain","Blue","Home"],"self.place":{"%":[["Rain",0],["Blue",1],["Home",2]]},"song":"Home"},"m":[["m","self.place","Home"],["w","self.place","Home"]],"c":3,"k":3},{"l":20,"say":"`Rain` and `Blue` change places. The map knows where they are: 0 and 1.","ran":[11,19,20],"v":{"op":4,"a":"Rain","b":"Blue"},"gone":["song"],"m":[["r","self.place","Rain"],["r","self.place","Blue"]],"c":4,"k":4},{"l":21,"say":"The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.","v":{"self.order":["Blue","Rain","Home"]},"m":[["w","self.order",0],["w","self.order",1]],"c":4},{"l":22,"say":"Now the map has changed as well, and they agree again.","v":{"self.place":{"%":[["Rain",1],["Blue",0],["Home",2]]}},"m":[["w","self.place","Rain"],["w","self.place","Blue"]],"c":4},{"l":20,"say":"`Rain` and `Home` change places. The map knows where they are: 1 and 2.","ran":[19,20],"v":{"op":5,"b":"Home"},"m":[["r","self.place","Rain"],["r","self.place","Home"]],"c":5,"k":5},{"l":21,"say":"The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.","v":{"self.order":["Blue","Home","Rain"]},"m":[["w","self.order",1],["w","self.order",2]],"c":5},{"l":22,"say":"Now the map has changed as well, and they agree again.","v":{"self.place":{"%":[["Rain",2],["Blue",0],["Home",1]]}},"m":[["w","self.place","Rain"],["w","self.place","Home"]],"c":5},{"l":20,"say":"`Blue` and `Home` change places. The map knows where they are: 0 and 1.","ran":[19,20],"v":{"op":6,"a":"Blue"},"m":[["r","self.place","Blue"],["r","self.place","Home"]],"c":6,"k":6},{"l":21,"say":"The row has changed. For a moment the two tools tell different stories, and the map is wrong about both songs.","v":{"self.order":["Home","Blue","Rain"]},"m":[["w","self.order",0],["w","self.order",1]],"c":6},{"l":22,"say":"Now the map has changed as well, and they agree again.","v":{"self.place":{"%":[["Rain",2],["Blue",1],["Home",0]]}},"m":[["w","self.place","Blue"],["w","self.place","Home"]],"c":6},{"l":14,"say":"Where is `Rain`? That is a question by name, so ask the map. One step: place 2.","ran":[13,14],"v":{"op":7,"song":"Rain"},"gone":["a","b"],"m":[["r","self.place","Rain"]],"c":7,"k":7,"ret":2},{"l":17,"say":"What plays at place 0? That is a question by place, so ask the row. One step: `Home`.","ran":[16,17],"v":{"op":8,"place":0},"gone":["song"],"m":[["r","self.order",0]],"c":8,"k":8,"ret":"Home"}],"count":8,"whole":14}]'),d={made:e,code:a,notes:n,counted:o,said:l,stub:s,source:r,runs:t};export{a as code,o as counted,d as default,e as made,n as notes,t as runs,l as said,r as source,s as stub};
