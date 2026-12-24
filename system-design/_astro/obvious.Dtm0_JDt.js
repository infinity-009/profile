const a="c383c7b00e56",n=`class SalaryBook:
    def __init__(self):
        self.history = {}

    def change(self, name: str, day: int, pay: int) -> None:
        self.history.setdefault(name, []).append((day, pay))

    def on(self, name: str, day: int) -> int | None:
        answer = None
        changes = self.history.get(name, [])
        for start, pay in changes:
            if start > day:
                break
            answer = pay
        return answer`,e=[],o=[12],t=[6,8,12,15],s=`class SalaryBook:
    """SAY"""

    def __init__(self):
            # your code here
        pass

    def change(self, name: str, day: int, pay: int) -> None:
            # your code here
        pass

    def on(self, name: str, day: int) -> int | None:
            # your code here
        pass
`,r=[{args:[[["SalaryBook"],["change","Mia",10,30],["change","Mia",45,32],["change","Tom",60,28],["change","Mia",80,35],["change","Mia",120,36],["change","Mia",170,40],["change","Tom",200,31],["change","Mia",230,42],["change","Mia",300,45],["on","Mia",160],["on","Mia",310],["on","Tom",100]]],answer:[null,null,null,null,null,null,null,null,null,36,45,28],error:null,calls:[{label:"__init__()",born:0,done:0,ret:null,f:"__init__"},{label:"change(Mia, 10, 30)",born:0,done:0,ret:null,args:{name:"Mia",day:10,pay:30},f:"change"},{label:"change(Mia, 45, 32)",born:0,done:0,ret:null,args:{name:"Mia",day:45,pay:32},f:"change"},{label:"change(Tom, 60, 28)",born:0,done:0,ret:null,args:{name:"Tom",day:60,pay:28},f:"change"},{label:"change(Mia, 80, 35)",born:0,done:0,ret:null,args:{name:"Mia",day:80,pay:35},f:"change"},{label:"change(Mia, 120, 36)",born:0,done:0,ret:null,args:{name:"Mia",day:120,pay:36},f:"change"},{label:"change(Mia, 170, 40)",born:0,done:0,ret:null,args:{name:"Mia",day:170,pay:40},f:"change"},{label:"change(Tom, 200, 31)",born:0,done:0,ret:null,args:{name:"Tom",day:200,pay:31},f:"change"},{label:"change(Mia, 230, 42)",born:0,done:0,ret:null,args:{name:"Mia",day:230,pay:42},f:"change"},{label:"change(Mia, 300, 45)",born:0,done:0,ret:null,args:{name:"Mia",day:300,pay:45},f:"change"},{label:"on(Mia, 160)",born:1,done:7,ret:36,args:{name:"Mia",day:160},f:"on"},{label:"on(Mia, 310)",born:8,done:16,ret:45,args:{name:"Mia",day:310},f:"on"},{label:"on(Tom, 100)",born:17,done:20,ret:28,args:{name:"Tom",day:100},f:"on"}],steps:[{l:6,say:"9 changes by now. The last one says that Mia gets 45 from day 300 on.",ran:[2,3,5,6,5,6,5,6,5,6,5,6,5,6,5,6,5,6,5,6],v:{"self.history":{"%":[["Mia",[[10,30],[45,32],[80,35],[120,36],[170,40],[230,42],[300,45]]],["Tom",[[60,28],[200,31]]]]},name:"Mia",day:300,ops:["SalaryBook()","change('Mia', 10, 30)","change('Mia', 45, 32)","change('Tom', 60, 28)","change('Mia', 80, 35)","change('Mia', 120, 36)","change('Mia', 170, 40)","change('Tom', 200, 31)","change('Mia', 230, 42)","change('Mia', 300, 45)","on('Mia', 160)","on('Mia', 310)","on('Tom', 100)"],op:9},c:9},{l:8,say:"What did Mia earn on day 160? Begin at the first change on the page of Mia.",v:{day:160,op:10},c:10},{l:12,say:"The change of day 10 was not too late. 30, so far. Read on.",ran:[9,10,11,12],v:{start:10},m:[["r","self.history","Mia"],["r","self.history","Mia",0]],c:10,k:1},{l:12,say:"The change of day 45 was not too late. 32, so far. Read on.",ran:[14,11,12],v:{start:45},m:[["r","self.history","Mia",1]],c:10,k:2},{l:12,say:"The change of day 80 was not too late. 35, so far. Read on.",ran:[14,11,12],v:{start:80},m:[["r","self.history","Mia",2]],c:10,k:3},{l:12,say:"The change of day 120 was not too late. 36, so far. Read on.",ran:[14,11,12],v:{start:120},m:[["r","self.history","Mia",3]],c:10,k:4},{l:12,say:"The change of day 170 came too late. Stop.",ran:[14,11,12],v:{start:170},m:[["r","self.history","Mia",4]],c:10,k:5},{l:15,say:"The last one that was not too late said 36.",ran:[13,15],c:10,ret:36},{l:8,say:"What did Mia earn on day 310? Begin at the first change on the page of Mia.",v:{day:310,op:11},gone:["start"],c:11},{l:12,say:"The change of day 10 was not too late. 30, so far. Read on.",ran:[9,10,11,12],v:{start:10},m:[["r","self.history","Mia"],["r","self.history","Mia",0]],c:11,k:6},{l:12,say:"The change of day 45 was not too late. 32, so far. Read on.",ran:[14,11,12],v:{start:45},m:[["r","self.history","Mia",1]],c:11,k:7},{l:12,say:"The change of day 80 was not too late. 35, so far. Read on.",ran:[14,11,12],v:{start:80},m:[["r","self.history","Mia",2]],c:11,k:8},{l:12,say:"The change of day 120 was not too late. 36, so far. Read on.",ran:[14,11,12],v:{start:120},m:[["r","self.history","Mia",3]],c:11,k:9},{l:12,say:"The change of day 170 was not too late. 40, so far. Read on.",ran:[14,11,12],v:{start:170},m:[["r","self.history","Mia",4]],c:11,k:10},{l:12,say:"The change of day 230 was not too late. 42, so far. Read on.",ran:[14,11,12],v:{start:230},m:[["r","self.history","Mia",5]],c:11,k:11},{l:12,say:"The change of day 300 was not too late. 45, so far. Read on.",ran:[14,11,12],v:{start:300},m:[["r","self.history","Mia",6]],c:11,k:12},{l:15,say:"The last one that was not too late said 45.",ran:[14,11,15],c:11,ret:45},{l:8,say:"What did Tom earn on day 100? Begin at the first change on the page of Tom.",v:{name:"Tom",day:100,op:12},gone:["start"],c:12},{l:12,say:"The change of day 60 was not too late. 28, so far. Read on.",ran:[9,10,11,12],v:{start:60},m:[["r","self.history","Tom"],["r","self.history","Tom",0]],c:12,k:13},{l:12,say:"The change of day 200 came too late. Stop.",ran:[14,11,12],v:{start:200},m:[["r","self.history","Tom",1]],c:12,k:14},{l:15,say:"The last one that was not too late said 28.",ran:[13,15],c:12,ret:28}],count:14,whole:21}],l={made:a,code:n,notes:e,counted:o,said:t,stub:s,runs:r};export{n as code,o as counted,l as default,a as made,e as notes,r as runs,t as said,s as stub};
