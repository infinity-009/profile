const n="d3686ffc4fa3",e=`def find_ends(numbers: list[int], target: int) -> list[int]:
    start = find(numbers, target)
    if start == -1:
        return [-1, -1]
    end = start
    while end + 1 < len(numbers) and numbers[end + 1] == target:
        end += 1
    return [start, end]


def find(numbers: list[int], target: int) -> int:
    no, yes = -1, len(numbers)
    while yes - no > 1:
        middle = (no + yes) // 2
        if numbers[middle] >= target:
            yes = middle
        else:
            no = middle
    if yes < len(numbers) and numbers[yes] == target:
        return yes
    return -1`,s=[],t=[6,8,15],r=[1,6,8,15,20],o=`def find_ends(numbers: list[int], target: int) -> list[int]:
    """SAY"""
    # your code here
`,a=["numbers","target"],d=[{args:[[3,5,5,5,5,5,5,5,5,6,8],5],answer:[1,8],error:null,calls:[{label:"find_ends(5)",born:0,done:13,ret:[1,8],args:{target:5},f:"find_ends"},{label:"find(5)",born:1,up:0,done:5,ret:1,args:{target:5},f:"find"}],steps:[{l:1,say:"You already have `find`, and it gives the first row of grade 5. For the last row, walk on from there.",v:{numbers:[3,5,5,5,5,5,5,5,5,6,8],"locals().get('end')":null,None:null,"'find'":"find"}},{l:15,say:"Look at 5. 5 is big enough.",ran:[11,12,13,14,15],v:{no:-1,yes:11,middle:5},m:[["r","numbers",5]],c:1,k:1},{l:15,say:"Look at 2. 5 is big enough.",ran:[16,13,14,15],v:{yes:5,middle:2},m:[["r","numbers",2]],c:1,k:2},{l:15,say:"Look at 0. 3 is too small.",ran:[16,13,14,15],v:{yes:2,middle:0},m:[["r","numbers",0]],c:1,k:3},{l:15,say:"Look at 1. 5 is big enough.",ran:[18,13,14,15],v:{no:0,middle:1},m:[["r","numbers",1]],c:1,k:4},{l:20,say:"The first 5 is at 1. That was quick. Now for the last one.",ran:[16,13,19,20],v:{yes:1,returned:1},m:[["r","numbers",1]],c:1,ret:1},{l:6,say:"The next row is a 5 again. Go on.",ran:[2,3,5,6],v:{"locals().get('end')":1,start:1,"end + 1":2},gone:["no","yes","middle","returned"],m:[["r","numbers",2]],k:5},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":2,"end + 1":3},m:[["r","numbers",3]],k:6},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":3,"end + 1":4},m:[["r","numbers",4]],k:7},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":4,"end + 1":5},m:[["r","numbers",5]],k:8},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":5,"end + 1":6},m:[["r","numbers",6]],k:9},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":6,"end + 1":7},m:[["r","numbers",7]],k:10},{l:6,say:"The next row is a 5 again. So the ones before it told us nothing. Go on.",ran:[7,6],v:{"locals().get('end')":7,"end + 1":8},m:[["r","numbers",8]],k:11},{l:8,say:"The next row is 6. So grade 5 ends at 8.",ran:[7,6,8],v:{"locals().get('end')":8,"end + 1":9,returned:[1,8]},m:[["r","numbers",9]],k:12,ret:[1,8]}],count:12,whole:14}],i={made:n,code:e,notes:s,counted:t,said:r,stub:o,params:a,runs:d};export{e as code,t as counted,i as default,n as made,s as notes,a as params,d as runs,r as said,o as stub};
