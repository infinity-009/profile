const r="3c6a9d6a9d50",e=`def middle_of_both(a: list[int], b: list[int]) -> float:
    total = len(a) + len(b)
    row = []
    i = j = 0
    while len(row) <= total // 2:
        if j == len(b) or i < len(a) and a[i] <= b[j]:
            row.append(a[i])
            i += 1
        else:
            row.append(b[j])
            j += 1
    if total % 2:
        return row[-1]
    return (row[-2] + row[-1]) / 2`,a=[],n=[6],t=[1,8,11,13],o=`def middle_of_both(a: list[int], b: list[int]) -> float:
    """SAY"""
    # your code here
`,s=["a","b"],i=[{args:[[4,20,26,33,41],[2,7,11,13,17,29]],answer:17,error:null,steps:[{l:1,say:"Join the two lists. Always take the smaller of the two fronts, and stop when the middle is reached.",v:{a:[4,20,26,33,41],b:[2,7,11,13,17,29]}},{l:11,say:"2 is the smaller front. That makes 1 in order.",ran:[2,3,4,5,6,10,11],v:{i:0,j:1,"0 if i and row[-1] == a[i - 1] else 1":1},m:[["r","a",0],["r","b",0],["r","b",0]],k:1},{l:8,say:"4 is the smaller front. That makes 2 in order.",ran:[5,6,7,8],v:{i:1,"0 if i and row[-1] == a[i - 1] else 1":0},m:[["r","a",0],["r","b",1],["r","a",0]],k:2},{l:11,say:"7 is the smaller front. That makes 3 in order.",ran:[5,6,10,11],v:{j:2,"0 if i and row[-1] == a[i - 1] else 1":1},m:[["r","a",1],["r","b",1],["r","b",1]],k:3},{l:11,say:"11 is the smaller front. That makes 4 in order.",ran:[5,6,10,11],v:{j:3},m:[["r","a",1],["r","b",2],["r","b",2]],k:4},{l:11,say:"13 is the smaller front. That makes 5 in order.",ran:[5,6,10,11],v:{j:4},m:[["r","a",1],["r","b",3],["r","b",3]],k:5},{l:11,say:"17 is the smaller front. That makes 6 in order.",ran:[5,6,10,11],v:{j:5},m:[["r","a",1],["r","b",4],["r","b",4]],k:6},{l:13,say:"17 is number 6 of 11, so it is the middle. The 5 before it were put in order for nothing.",ran:[5,12,13],v:{returned:17},ret:17}],count:6,whole:8}],l={made:r,code:e,notes:a,counted:n,said:t,stub:o,params:s,runs:i};export{e as code,n as counted,l as default,r as made,a as notes,s as params,i as runs,t as said,o as stub};
