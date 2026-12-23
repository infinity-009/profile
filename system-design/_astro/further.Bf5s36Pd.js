const o="2c294ea9ebd6",r=`def ways_across(rows: int, cols: int) -> int:
    row = [1] * cols
    for _ in range(1, rows):
        for col in range(1, cols):
            row[col] += row[col - 1]
    return row[-1]`,s=[],e=[5],t=[1,2,5,6],n=`def ways_across(rows: int, cols: int) -> int:
    """SAY"""
    # your code here
`,a=["rows","cols"],l=[{args:[3,4],answer:10,error:null,steps:[{l:1,say:"The same town, and one row of notes. It is used again for every row of the town."},{l:2,say:"The top edge: 1 way to each crossing.",v:{row:[1,1,1,1]}},{l:5,say:"Box 1 still held 1, from the crossing above. Add the 1 on its left: 2.",ran:[3,4,5],v:{row:[1,2,1,1]},m:[["r","row",0],["w","row",1]],k:1},{l:5,say:"Box 2 still held 1, from the crossing above. Add the 2 on its left: 3.",ran:[4,5],v:{row:[1,2,3,1]},m:[["r","row",1],["w","row",2]],k:2},{l:5,say:"Box 3 still held 1, from the crossing above. Add the 3 on its left: 4.",ran:[4,5],v:{row:[1,2,3,4]},m:[["r","row",2],["w","row",3]],k:3},{l:5,say:"Box 1 still held 2, from the crossing above. Add the 1 on its left: 3.",ran:[4,3,4,5],v:{row:[1,3,3,4]},m:[["r","row",0],["w","row",1]],k:4},{l:5,say:"Box 2 still held 3, from the crossing above. Add the 3 on its left: 6.",ran:[4,5],v:{row:[1,3,6,4]},m:[["r","row",1],["w","row",2]],k:5},{l:5,say:"Box 3 still held 4, from the crossing above. Add the 6 on its left: 10.",ran:[4,5],v:{row:[1,3,6,10]},m:[["r","row",2],["w","row",3]],k:6},{l:6,say:"The last box is the market: 10. There was never more than one row.",ran:[4,3,6],m:[["r","row",3]],ret:10}],count:6,whole:9}],w={made:o,code:r,notes:s,counted:e,said:t,stub:n,params:a,runs:l};export{r as code,e as counted,w as default,o as made,s as notes,a as params,l as runs,t as said,n as stub};
