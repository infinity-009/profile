const t="a00dcf71bc55",i=`class VisitCounter:
    def __init__(self):
        self.visits = []

    def visit(self, minute: int) -> None:
        self.visits.append(minute)

    def recent(self, minute: int) -> int:
        count = 0
        for visit in self.visits:
            if visit > minute - 5:
                count += 1
        return count`,e=[],s=[11],n=[6,8,11,13],l=`class VisitCounter:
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
`,r=[{args:[[["VisitCounter"],["visit",1],["visit",2],["visit",4],["recent",5],["visit",6],["recent",7],["visit",8],["visit",8],["recent",9]]],answer:[null,null,null,3,null,2,null,null,3],error:null,calls:[{label:"__init__()",born:0,done:0,ret:null,f:"__init__"},{label:"visit(1)",born:0,done:0,ret:null,args:{minute:1},f:"visit"},{label:"visit(2)",born:0,done:0,ret:null,args:{minute:2},f:"visit"},{label:"visit(4)",born:0,done:0,ret:null,args:{minute:4},f:"visit"},{label:"recent(5)",born:0,done:4,ret:3,args:{minute:5},f:"recent"},{label:"visit(6)",born:5,done:5,ret:null,args:{minute:6},f:"visit"},{label:"recent(7)",born:6,done:11,ret:2,args:{minute:7},f:"recent"},{label:"visit(8)",born:12,done:12,ret:null,args:{minute:8},f:"visit"},{label:"visit(8)",born:12,done:12,ret:null,args:{minute:8},f:"visit",again:7},{label:"recent(9)",born:13,done:20,ret:3,args:{minute:9},f:"recent"}],steps:[{l:8,say:"3 people walked in, and every visit was written down. The radio asks at minute 5. The last five minutes are 1 to 5. Read the list from the beginning.",ran:[2,3,5,6,5,6,5,6,8],v:{ops:["VisitCounter()","visit(1)","visit(2)","visit(4)","recent(5)","visit(6)","recent(7)","visit(8)","visit(8)","recent(9)"],op:4,"self.visits":[1,2,4],minute:5},c:4},{l:11,say:"A visit from minute 1. It counts.",ran:[9,10,11],m:[["r","self.visits",0]],c:4,k:1},{l:11,say:"A visit from minute 2. It counts.",ran:[12,10,11],m:[["r","self.visits",1]],c:4,k:2},{l:11,say:"A visit from minute 4. It counts.",ran:[12,10,11],m:[["r","self.visits",2]],c:4,k:3},{l:13,say:"That was the whole list. Tell the radio: 3.",ran:[12,10,13],c:4,ret:3},{l:6,say:"Minute 6: somebody walks in. Write it down at the end of the list.",ran:[5,6],v:{op:5,"self.visits":[1,2,4,6],minute:6},c:5},{l:8,say:"The radio asks at minute 7. The last five minutes are 3 to 7. Read the list from the beginning.",v:{op:6,minute:7},c:6},{l:11,say:"A visit from minute 1. Too long ago.",ran:[9,10,11],m:[["r","self.visits",0]],c:6,k:4},{l:11,say:"A visit from minute 2. Too long ago.",ran:[10,11],m:[["r","self.visits",1]],c:6,k:5},{l:11,say:"A visit from minute 4. It counts.",ran:[10,11],m:[["r","self.visits",2]],c:6,k:6},{l:11,say:"A visit from minute 6. It counts.",ran:[12,10,11],m:[["r","self.visits",3]],c:6,k:7},{l:13,say:"That was the whole list. Tell the radio: 2.",ran:[12,10,13],c:6,ret:2},{l:6,say:"2 people walk in. Write it down, twice. It is minute 8 now.",ran:[5,6,5,6],v:{op:8,"self.visits":[1,2,4,6,8,8],minute:8},c:8},{l:8,say:"The radio asks at minute 9. The last five minutes are 5 to 9. Read the list from the beginning.",v:{op:9,minute:9},c:9},{l:11,say:"A visit from minute 1. Too long ago.",ran:[9,10,11],m:[["r","self.visits",0]],c:9,k:8},{l:11,say:"A visit from minute 2. Too long ago.",ran:[10,11],m:[["r","self.visits",1]],c:9,k:9},{l:11,say:"A visit from minute 4. Too long ago.",ran:[10,11],m:[["r","self.visits",2]],c:9,k:10},{l:11,say:"A visit from minute 6. It counts.",ran:[10,11],m:[["r","self.visits",3]],c:9,k:11},{l:11,say:"A visit from minute 8. It counts.",ran:[12,10,11],m:[["r","self.visits",4]],c:9,k:12},{l:11,say:"A visit from minute 8. It counts.",ran:[12,10,11],m:[["r","self.visits",5]],c:9,k:13},{l:13,say:"That was the whole list. Tell the radio: 3.",ran:[12,10,13],c:9,ret:3}],count:13,whole:21}],o={made:t,code:i,notes:e,counted:s,said:n,stub:l,runs:r};export{i as code,s as counted,o as default,t as made,e as notes,r as runs,n as said,l as stub};
