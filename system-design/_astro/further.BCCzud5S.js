const e="d8eb5774235c",t=`def find(times: list[int], target: int) -> int:
    def moment(time: int) -> tuple[bool, int]:
        return time < times[0], time

    no, yes = -1, len(times)
    while yes - no > 1:
        middle = (no + yes) // 2
        if moment(times[middle]) >= moment(target):
            yes = middle
        else:
            no = middle
    if yes < len(times) and times[yes] == target:
        return yes
    return -1`,n=[[3,"A pair: is it tomorrow, and at what hour? Python compares pairs by the first part, and False comes before True."]],o=[8],r=[1,5,8,13],s=`def find(times: list[int], target: int) -> int:
    """SAY"""
    # your code here
`,i=["times","target"],m=[{args:[[11,13,14,16,18,20,22,0,5,7,9],5],answer:8,error:null,calls:[{label:"find(5)",born:0,done:6,ret:8,args:{target:5},f:"find"},{label:"moment(20)",born:2,up:0,done:2,ret:[!1,20],args:{time:20},f:"moment"},{label:"moment(5)",born:2,up:0,done:2,ret:[!0,5],args:{time:5},f:"moment"},{label:"moment(5)",born:3,up:0,done:3,ret:[!0,5],args:{time:5},f:"moment",again:2},{label:"moment(5)",born:3,up:0,done:3,ret:[!0,5],args:{time:5},f:"moment",again:2},{label:"moment(22)",born:4,up:0,done:4,ret:[!1,22],args:{time:22},f:"moment"},{label:"moment(5)",born:4,up:0,done:4,ret:[!0,5],args:{time:5},f:"moment",again:2},{label:"moment(0)",born:5,up:0,done:5,ret:[!0,0],args:{time:0},f:"moment"},{label:"moment(5)",born:5,up:0,done:5,ret:[!0,5],args:{time:5},f:"moment",again:2}],steps:[{l:1,say:"The bus at 5, once more. What makes this board difficult is midnight, and nothing else.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:5,"[24 if t < times[0] else 0 for t in times] if 'no' in globals() else []":[]}},{l:5,say:"A small hour belongs to tomorrow, so it comes after every hour of today. Seen like this, the board climbs from its first line to its last.",ran:[2,5],v:{"[24 if t < times[0] else 0 for t in times] if 'no' in globals() else []":[0,0,0,0,0,0,0,24,24,24,24],no:-1,yes:11}},{l:8,say:"Line 5 is 20 today. Is that at least 5 tomorrow? No.",ran:[6,7,2,3,2,3,8],v:{middle:5},m:[["r","times",5],["r","times",0],["r","times",0]],k:1},{l:8,say:"Line 8 is 5 tomorrow. Is that at least 5 tomorrow? Yes.",ran:[11,6,7,2,3,2,3,8],v:{no:5,middle:8},m:[["r","times",8],["r","times",0],["r","times",0]],k:2},{l:8,say:"Line 6 is 22 today. Is that at least 5 tomorrow? No.",ran:[9,6,7,2,3,2,3,8],v:{yes:8,middle:6},m:[["r","times",6],["r","times",0],["r","times",0]],k:3},{l:8,say:"Line 7 is 0 tomorrow. Is that at least 5 tomorrow? No.",ran:[11,6,7,2,3,2,3,8],v:{no:6,middle:7},m:[["r","times",7],["r","times",0],["r","times",0]],k:4},{l:13,say:"Line 8. This is the loop for a list in order, letter for letter. Only the question knew about midnight.",ran:[11,6,12,13],v:{returned:8,no:7},m:[["r","times",8]],ret:8}],count:4,whole:7}],a={made:e,code:t,notes:n,counted:o,said:r,stub:s,params:i,runs:m};export{t as code,o as counted,a as default,e as made,n as notes,i as params,m as runs,r as said,s as stub};
