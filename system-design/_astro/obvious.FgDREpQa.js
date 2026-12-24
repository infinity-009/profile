const t="2b9e504a4332",o=`def total(thing: int | list) -> int:
    row = thing if isinstance(thing, list) else [thing]
    boxes = True
    while boxes:
        boxes = False
        out = []
        for part in row:
            if isinstance(part, list):
                boxes = True
                out += part
            else:
                out.append(part)
        row = out
    return sum(row)`,n=[],e=[8],s=[1,8,14],r=`def total(thing: int | list) -> int:
    """SAY"""
    # your code here
`,a=["thing"],i=[{args:[[5,[3,[1,4]],2]],answer:15,error:null,steps:[{l:1,say:"How much is in it? Tip the big box out into a row. If a box lies there, tip that out too, and go through the whole row again.",v:{thing:[5,[3,[1,4]],2]}},{l:8,say:"A note of 5. It moves to the next row as it is.",ran:[2,3,4,5,6,7,8],v:{row:[5,[3,[1,4]],2]},m:[["r","row",0]],k:1},{l:8,say:"Here lies a box. Tip it out into the next row: 2 things.",ran:[12,7,8],m:[["r","row",1]],k:2},{l:8,say:"A note of 2. It moves to the next row as it is.",ran:[9,10,7,8],m:[["r","row",2]],k:3},{l:8,say:"A note of 5. It moves to the next row as it is.",ran:[12,7,13,4,5,6,7,8],v:{row:[5,3,[1,4],2]},m:[["r","row",0]],k:4},{l:8,say:"A note of 3. It moves to the next row as it is.",ran:[12,7,8],m:[["r","row",1]],k:5},{l:8,say:"Here lies a box. Tip it out into the next row: 2 things.",ran:[12,7,8],m:[["r","row",2]],k:6},{l:8,say:"A note of 2. It moves to the next row as it is.",ran:[9,10,7,8],m:[["r","row",3]],k:7},{l:8,say:"A note of 5. It moves to the next row as it is.",ran:[12,7,13,4,5,6,7,8],v:{row:[5,3,1,4,2]},m:[["r","row",0]],k:8},{l:8,say:"A note of 3. It moves to the next row as it is.",ran:[12,7,8],m:[["r","row",1]],k:9},{l:8,say:"A note of 1. It moves to the next row as it is.",ran:[12,7,8],m:[["r","row",2]],k:10},{l:8,say:"A note of 4. It moves to the next row as it is.",ran:[12,7,8],m:[["r","row",3]],k:11},{l:8,say:"A note of 2. It moves to the next row as it is.",ran:[12,7,8],m:[["r","row",4]],k:12},{l:14,say:"The last row had no box in it. So now it can be added up: 15.",ran:[12,7,13,4,14],ret:15}],count:12,whole:14}],w={made:t,code:o,notes:n,counted:e,said:s,stub:r,params:a,runs:i};export{o as code,e as counted,w as default,t as made,n as notes,a as params,i as runs,s as said,r as stub};
