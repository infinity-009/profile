const e="88a7417f68d7",t=`def find(times: list[int], target: int) -> int:
    for line in range(len(times)):
        if times[line] == target:
            return line
    return -1`,n=[],i=[3],s=[1,3,4],r=`def find(times: list[int], target: int) -> int:
    """SAY"""
    # your code here
`,a=["times","target"],l=[{args:[[11,13,14,16,18,20,22,0,5,7,9],5],answer:8,error:null,steps:[{l:1,say:"Is there a bus at 5? The board is not in order, so read it line by line.",v:{times:[11,13,14,16,18,20,22,0,5,7,9],target:5}},{l:3,say:"11 is not 5.",ran:[2,3],v:{line:0},m:[["r","times",0]],k:1},{l:3,say:"13 is not 5. The times are still going up.",ran:[2,3],v:{line:1},m:[["r","times",1]],k:2},{l:3,say:"14 is not 5. The times are still going up.",ran:[2,3],v:{line:2},m:[["r","times",2]],k:3},{l:3,say:"16 is not 5. The times are still going up.",ran:[2,3],v:{line:3},m:[["r","times",3]],k:4},{l:3,say:"18 is not 5. The times are still going up.",ran:[2,3],v:{line:4},m:[["r","times",4]],k:5},{l:3,say:"20 is not 5. The times are still going up.",ran:[2,3],v:{line:5},m:[["r","times",5]],k:6},{l:3,say:"22 is not 5. The times are still going up.",ran:[2,3],v:{line:6},m:[["r","times",6]],k:7},{l:3,say:"0 is not 5. But it is less than 22. Here the board falls.",ran:[2,3],v:{line:7},m:[["r","times",7]],k:8},{l:4,say:"Here is 5, in line 8.",ran:[2,3,4],v:{line:8,returned:8},m:[["r","times",8]],k:9,ret:8}],count:9,whole:10}],o={made:e,code:t,notes:n,counted:i,said:s,stub:r,params:a,runs:l};export{t as code,i as counted,o as default,e as made,n as notes,a as params,l as runs,s as said,r as stub};
