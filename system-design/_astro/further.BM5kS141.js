const n="00ba43148728",e=`class VisitCounter:
    def __init__(self):
        self.minute_in = [0] * 5
        self.count_in = [0] * 5

    def visit(self, minute: int) -> None:
        drawer = minute % 5
        if self.minute_in[drawer] != minute:
            self.minute_in[drawer] = minute
            self.count_in[drawer] = 0
        self.count_in[drawer] += 1

    def recent(self, minute: int) -> int:
        total = 0
        for drawer in range(5):
            if self.minute_in[drawer] > minute - 5:
                total += self.count_in[drawer]
        return total`,i=[[7,"What is left over after dividing by 5: 0, 1, 2, 3, 4, and then 0 again. So the hand goes round for ever."]],t=[16],s=[2,7,8,11,13,18],r=`class VisitCounter:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def visit(self, minute: int) -> None:
            # your code here
        pass

    def recent(self, minute: int) -> int:
            # your code here
        pass
`,o=[{args:[[["VisitCounter"],["visit",1],["visit",2],["visit",4],["recent",5],["visit",6],["recent",7],["visit",8],["visit",8],["recent",9]]],answer:[null,null,null,3,null,2,null,null,3],error:null,calls:[{label:"__init__()",born:0,done:1,ret:null,f:"__init__"},{label:"visit(1)",born:1,done:2,ret:null,args:{minute:1},f:"visit"},{label:"visit(2)",born:3,done:4,ret:null,args:{minute:2},f:"visit"},{label:"visit(4)",born:5,done:6,ret:null,args:{minute:4},f:"visit"},{label:"recent(5)",born:7,done:8,ret:3,args:{minute:5},f:"recent"},{label:"visit(6)",born:9,done:11,ret:null,args:{minute:6},f:"visit"},{label:"recent(7)",born:12,done:13,ret:2,args:{minute:7},f:"recent"},{label:"visit(8)",born:14,done:15,ret:null,args:{minute:8},f:"visit"},{label:"visit(8)",born:16,done:17,ret:null,args:{minute:8},f:"visit",again:7},{label:"recent(9)",born:18,done:19,ret:3,args:{minute:9},f:"recent"}],steps:[{l:2,say:"Five drawers in a circle. Each will hold one minute, and how many came in during it.",v:{ops:["VisitCounter()","visit(1)","visit(2)","visit(4)","recent(5)","visit(6)","recent(7)","visit(8)","visit(8)","recent(9)"],op:0}},{l:7,say:"Minute 1: somebody walks in. 1 % 5 is 1, so the hand points at drawer 1.",ran:[3,4,6,7],v:{op:1,"self.minute_in":[0,0,0,0,0],"self.count_in":[0,0,0,0,0],minute:1,drawer:1},c:1},{l:11,say:"The drawer of minute 1 now says 1.",ran:[8,9,10,11],v:{"self.minute_in":[0,1,0,0,0],"self.count_in":[0,1,0,0,0]},m:[["r","self.minute_in",1],["w","self.minute_in",1],["w","self.count_in",1],["w","self.count_in",1]],c:1},{l:7,say:"Minute 2: somebody walks in. 2 % 5 is 2, so the hand points at drawer 2.",ran:[6,7],v:{op:2,minute:2,drawer:2},c:2},{l:11,say:"The drawer of minute 2 now says 1.",ran:[8,9,10,11],v:{"self.minute_in":[0,1,2,0,0],"self.count_in":[0,1,1,0,0]},m:[["r","self.minute_in",2],["w","self.minute_in",2],["w","self.count_in",2],["w","self.count_in",2]],c:2},{l:7,say:"Minute 4: somebody walks in. 4 % 5 is 4, so the hand points at drawer 4.",ran:[6,7],v:{op:3,minute:4,drawer:4},c:3},{l:11,say:"The drawer of minute 4 now says 1.",ran:[8,9,10,11],v:{"self.minute_in":[0,1,2,0,4],"self.count_in":[0,1,1,0,1]},m:[["r","self.minute_in",4],["w","self.minute_in",4],["w","self.count_in",4],["w","self.count_in",4]],c:3},{l:13,say:"The radio asks at minute 5. Go round once, and leave out what is older than minute 1.",v:{op:4,minute:5},gone:["drawer"],c:4},{l:18,say:"Together that is 3. Five looks, however many people came in.",ran:[14,15,16,15,16,17,15,16,17,15,16,15,16,17,15,18],v:{drawer:4},m:[["r","self.minute_in",0],["r","self.minute_in",1],["r","self.count_in",1],["r","self.minute_in",2],["r","self.count_in",2],["r","self.minute_in",3],["r","self.minute_in",4],["r","self.count_in",4]],c:4,k:5,ret:3},{l:7,say:"Minute 6: somebody walks in. 6 % 5 is 1, so the hand points at drawer 1.",ran:[6,7],v:{op:5,minute:6,drawer:1},c:5},{l:8,say:"There is still something from minute 1 in it. The hand has been all the way round since then, so that is too old.",m:[["r","self.minute_in",1]],c:5},{l:11,say:"The drawer of minute 6 now says 1.",ran:[9,10,11],v:{"self.minute_in":[0,6,2,0,4]},m:[["w","self.minute_in",1],["w","self.count_in",1],["w","self.count_in",1]],c:5},{l:13,say:"The radio asks at minute 7. Go round once, and leave out what is older than minute 3.",v:{op:6,minute:7},gone:["drawer"],c:6},{l:18,say:"Together that is 2. Five looks, however many people came in.",ran:[14,15,16,15,16,17,15,16,15,16,15,16,17,15,18],v:{drawer:4},m:[["r","self.minute_in",0],["r","self.minute_in",1],["r","self.count_in",1],["r","self.minute_in",2],["r","self.minute_in",3],["r","self.minute_in",4],["r","self.count_in",4]],c:6,k:10,ret:2},{l:7,say:"Minute 8: somebody walks in. 8 % 5 is 3, so the hand points at drawer 3.",ran:[6,7],v:{op:7,minute:8,drawer:3},c:7},{l:11,say:"The drawer of minute 8 now says 1.",ran:[8,9,10,11],v:{"self.minute_in":[0,6,2,8,4],"self.count_in":[0,1,1,1,1]},m:[["r","self.minute_in",3],["w","self.minute_in",3],["w","self.count_in",3],["w","self.count_in",3]],c:7},{l:7,say:"Minute 8: somebody walks in. 8 % 5 is 3, so the hand points at drawer 3.",ran:[6,7],v:{op:8},c:8},{l:11,say:"The drawer of minute 8 now says 2.",ran:[8,11],v:{"self.count_in":[0,1,1,2,1]},m:[["r","self.minute_in",3],["w","self.count_in",3]],c:8},{l:13,say:"The radio asks at minute 9. Go round once, and leave out what is older than minute 5.",v:{op:9,minute:9},gone:["drawer"],c:9},{l:18,say:"Together that is 3. Five looks, however many people came in.",ran:[14,15,16,15,16,17,15,16,15,16,17,15,16,15,18],v:{drawer:4},m:[["r","self.minute_in",0],["r","self.minute_in",1],["r","self.count_in",1],["r","self.minute_in",2],["r","self.minute_in",3],["r","self.count_in",3],["r","self.minute_in",4]],c:9,k:15,ret:3}],count:15,whole:20}],a={made:n,code:e,notes:i,counted:t,said:s,stub:r,runs:o};export{e as code,t as counted,a as default,n as made,i as notes,o as runs,s as said,r as stub};
