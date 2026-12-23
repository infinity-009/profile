const t="060f465b7a90",e=`def read_note(note: list[list[str]]) -> list[str]:
    text = []
    top, bottom = 0, len(note) - 1
    left, right = 0, len(note[0]) - 1
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            text.append(note[top][col])
        top += 1
        for row in range(top, bottom + 1):
            text.append(note[row][right])
        right -= 1
        if top <= bottom:
            for col in range(right, left - 1, -1):
                text.append(note[bottom][col])
            bottom -= 1
        if left <= right:
            for row in range(bottom, top - 1, -1):
                text.append(note[row][left])
            left += 1
    return text`,o=[[5,"Two walls that have passed each other have nothing between them."],[8,"Pull the wall in at once. The next side then begins below the corner, so no corner is read twice."],[12,"Was this the last row? Then it has been read already, on the way to the right."]],n=[5,12,16],a=[1,7,8,10,11,12,14,15,18,19,20],l=`def read_note(note: list[list[str]]) -> list[str]:
    """SAY"""
    # your code here
`,r=["note"],s=`#: The same note, and no second sheet. Four walls stand around everything that has not been read.
def read_note(note: list[list[str]]) -> list[str]:
    text = []
    top, bottom = 0, len(note) - 1
    left, right = 0, len(note[0]) - 1
    #= Two walls that have passed each other have nothing between them.
    #+
    while top <= bottom and left <= right:
        for col in range(left, right + 1):
            #: Along the top, to the right: \`{note[top][col]}\`.
            text.append(note[top][col])
        #= Pull the wall in at once. The next side then begins below the corner, so no corner is read twice.
        #: This side has been read. Fold it away: the \`top\` wall comes down.
        top += 1
        for row in range(top, bottom + 1):
            #: Down the right side: \`{note[row][right]}\`.
            text.append(note[row][right])
        #: {"Fold it away: the \`right\` wall moves in." if top <= bottom else ""}
        right -= 1
        #= Was this the last row? Then it has been read already, on the way to the right.
        #+
        #no: \`top\` has passed \`bottom\`. That was the last row, so there is no way back below it.
        if top <= bottom:
            for col in range(right, left - 1, -1):
                #: Back along the bottom: \`{note[bottom][col]}\`.
                text.append(note[bottom][col])
            #: Fold it away: the \`bottom\` wall comes up.
            bottom -= 1
        #+
        if left <= right:
            for row in range(bottom, top - 1, -1):
                #: Up the left side: \`{note[row][left]}\`.
                text.append(note[row][left])
            #: {"Fold it away: the \`left\` wall moves in. What is left is a smaller note, and it begins like the first." if top <= bottom else ""}
            left += 1
    #: Nothing is left between the walls. The note says \`{''.join(text)}\`.
    return text
`,h=[{args:[[["M","E","E","T","M"],["D","O","O","R","E"],["E","H","T","T","A"]]],answer:["M","E","E","T","M","E","A","T","T","H","E","D","O","O","R"],error:null,steps:[{l:1,say:"The same note, and no second sheet. Four walls stand around everything that has not been read.",v:{note:[["M","E","E","T","M"],["D","O","O","R","E"],["E","H","T","T","A"]]}},{l:7,say:"Along the top, to the right: `M`.",ran:[2,3,4,5,6,7],v:{text:["M"],top:0,bottom:2,left:0,right:4},m:[["r","note",0],["r","note",0,0]],k:1},{l:7,say:"Along the top, to the right: `E`.",ran:[6,7],v:{text:["M","E"]},m:[["r","note",0,1]]},{l:7,say:"Along the top, to the right: `E`.",ran:[6,7],v:{text:["M","E","E"]},m:[["r","note",0,2]]},{l:7,say:"Along the top, to the right: `T`.",ran:[6,7],v:{text:["M","E","E","T"]},m:[["r","note",0,3]]},{l:7,say:"Along the top, to the right: `M`.",ran:[6,7],v:{text:["M","E","E","T","M"]},m:[["r","note",0,4]]},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:1}},{l:10,say:"Down the right side: `E`.",ran:[9,10],v:{text:["M","E","E","T","M","E"]},m:[["r","note",1,4]]},{l:10,say:"Down the right side: `A`.",ran:[9,10],v:{text:["M","E","E","T","M","E","A"]},m:[["r","note",2,4]]},{l:11,say:"Fold it away: the `right` wall moves in.",ran:[9,11],v:{right:3}},{l:14,say:"Back along the bottom: `T`.",ran:[12,13,14],v:{text:["M","E","E","T","M","E","A","T"]},m:[["r","note",2,3]],k:2},{l:14,say:"Back along the bottom: `T`.",ran:[13,14],v:{text:["M","E","E","T","M","E","A","T","T"]},m:[["r","note",2,2]]},{l:14,say:"Back along the bottom: `H`.",ran:[13,14],v:{text:["M","E","E","T","M","E","A","T","T","H"]},m:[["r","note",2,1]]},{l:14,say:"Back along the bottom: `E`.",ran:[13,14],v:{text:["M","E","E","T","M","E","A","T","T","H","E"]},m:[["r","note",2,0]]},{l:15,say:"Fold it away: the `bottom` wall comes up.",ran:[13,15],v:{bottom:1}},{l:18,say:"Up the left side: `D`.",ran:[16,17,18],v:{text:["M","E","E","T","M","E","A","T","T","H","E","D"]},m:[["r","note",1,0]],k:3},{l:19,say:"Fold it away: the `left` wall moves in. What is left is a smaller note, and it begins like the first.",ran:[17,19],v:{left:1}},{l:7,say:"Along the top, to the right: `O`.",ran:[5,6,7],v:{text:["M","E","E","T","M","E","A","T","T","H","E","D","O"]},m:[["r","note",1,1]],k:4},{l:7,say:"Along the top, to the right: `O`.",ran:[6,7],v:{text:["M","E","E","T","M","E","A","T","T","H","E","D","O","O"]},m:[["r","note",1,2]]},{l:7,say:"Along the top, to the right: `R`.",ran:[6,7],v:{text:["M","E","E","T","M","E","A","T","T","H","E","D","O","O","R"]},m:[["r","note",1,3]]},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:2}},{l:12,say:"`top` has passed `bottom`. That was the last row, so there is no way back below it.",ran:[9,11,12],v:{right:2},k:5},{l:20,say:"Nothing is left between the walls. The note says `MEETMEATTHEDOOR`.",ran:[16,17,19,5,20],v:{left:2},k:6,ret:["M","E","E","T","M","E","A","T","T","H","E","D","O","O","R"]}],count:6,whole:23},{name:"Three by three",args:[[["f","o","l"],["g","o","w"],["n","i","l"]]],answer:["f","o","l","w","l","i","n","g","o"],error:null,steps:[{l:1,say:"The same note, and no second sheet. Four walls stand around everything that has not been read.",v:{note:[["f","o","l"],["g","o","w"],["n","i","l"]]}},{l:7,say:"Along the top, to the right: `f`.",ran:[2,3,4,5,6,7],v:{text:["f"],top:0,bottom:2,left:0,right:2},m:[["r","note",0],["r","note",0,0]],k:1},{l:7,say:"Along the top, to the right: `o`.",ran:[6,7],v:{text:["f","o"]},m:[["r","note",0,1]]},{l:7,say:"Along the top, to the right: `l`.",ran:[6,7],v:{text:["f","o","l"]},m:[["r","note",0,2]]},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:1}},{l:10,say:"Down the right side: `w`.",ran:[9,10],v:{text:["f","o","l","w"]},m:[["r","note",1,2]]},{l:10,say:"Down the right side: `l`.",ran:[9,10],v:{text:["f","o","l","w","l"]},m:[["r","note",2,2]]},{l:11,say:"Fold it away: the `right` wall moves in.",ran:[9,11],v:{right:1}},{l:14,say:"Back along the bottom: `i`.",ran:[12,13,14],v:{text:["f","o","l","w","l","i"]},m:[["r","note",2,1]],k:2},{l:14,say:"Back along the bottom: `n`.",ran:[13,14],v:{text:["f","o","l","w","l","i","n"]},m:[["r","note",2,0]]},{l:15,say:"Fold it away: the `bottom` wall comes up.",ran:[13,15],v:{bottom:1}},{l:18,say:"Up the left side: `g`.",ran:[16,17,18],v:{text:["f","o","l","w","l","i","n","g"]},m:[["r","note",1,0]],k:3},{l:19,say:"Fold it away: the `left` wall moves in. What is left is a smaller note, and it begins like the first.",ran:[17,19],v:{left:1}},{l:7,say:"Along the top, to the right: `o`.",ran:[5,6,7],v:{text:["f","o","l","w","l","i","n","g","o"]},m:[["r","note",1,1]],k:4},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:2}},{l:12,say:"`top` has passed `bottom`. That was the last row, so there is no way back below it.",ran:[9,11,12],v:{right:0},k:5},{l:20,say:"Nothing is left between the walls. The note says `folwlingo`.",ran:[16,5,20],k:6,ret:["f","o","l","w","l","i","n","g","o"]}],count:6,whole:17},{name:"One row",args:[[["s","h","o","r","t"]]],answer:["s","h","o","r","t"],error:null,steps:[{l:1,say:"The same note, and no second sheet. Four walls stand around everything that has not been read.",v:{note:[["s","h","o","r","t"]]}},{l:7,say:"Along the top, to the right: `s`.",ran:[2,3,4,5,6,7],v:{text:["s"],top:0,bottom:0,left:0,right:4},m:[["r","note",0],["r","note",0,0]],k:1},{l:7,say:"Along the top, to the right: `h`.",ran:[6,7],v:{text:["s","h"]},m:[["r","note",0,1]]},{l:7,say:"Along the top, to the right: `o`.",ran:[6,7],v:{text:["s","h","o"]},m:[["r","note",0,2]]},{l:7,say:"Along the top, to the right: `r`.",ran:[6,7],v:{text:["s","h","o","r"]},m:[["r","note",0,3]]},{l:7,say:"Along the top, to the right: `t`.",ran:[6,7],v:{text:["s","h","o","r","t"]},m:[["r","note",0,4]]},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:1}},{l:12,say:"`top` has passed `bottom`. That was the last row, so there is no way back below it.",ran:[9,11,12],v:{right:3},k:2},{l:20,say:"Nothing is left between the walls. The note says `short`.",ran:[16,17,19,5,20],v:{left:1},k:3,ret:["s","h","o","r","t"]}],count:3,whole:9},{name:"Taller than wide",args:[[["d","o"],["y","w"],["a","n"],["t","o"]]],answer:["d","o","w","n","o","t","a","y"],error:null,steps:[{l:1,say:"The same note, and no second sheet. Four walls stand around everything that has not been read.",v:{note:[["d","o"],["y","w"],["a","n"],["t","o"]]}},{l:7,say:"Along the top, to the right: `d`.",ran:[2,3,4,5,6,7],v:{text:["d"],top:0,bottom:3,left:0,right:1},m:[["r","note",0],["r","note",0,0]],k:1},{l:7,say:"Along the top, to the right: `o`.",ran:[6,7],v:{text:["d","o"]},m:[["r","note",0,1]]},{l:8,say:"This side has been read. Fold it away: the `top` wall comes down.",ran:[6,8],v:{top:1}},{l:10,say:"Down the right side: `w`.",ran:[9,10],v:{text:["d","o","w"]},m:[["r","note",1,1]]},{l:10,say:"Down the right side: `n`.",ran:[9,10],v:{text:["d","o","w","n"]},m:[["r","note",2,1]]},{l:10,say:"Down the right side: `o`.",ran:[9,10],v:{text:["d","o","w","n","o"]},m:[["r","note",3,1]]},{l:11,say:"Fold it away: the `right` wall moves in.",ran:[9,11],v:{right:0}},{l:14,say:"Back along the bottom: `t`.",ran:[12,13,14],v:{text:["d","o","w","n","o","t"]},m:[["r","note",3,0]],k:2},{l:15,say:"Fold it away: the `bottom` wall comes up.",ran:[13,15],v:{bottom:2}},{l:18,say:"Up the left side: `a`.",ran:[16,17,18],v:{text:["d","o","w","n","o","t","a"]},m:[["r","note",2,0]],k:3},{l:18,say:"Up the left side: `y`.",ran:[17,18],v:{text:["d","o","w","n","o","t","a","y"]},m:[["r","note",1,0]]},{l:19,say:"Fold it away: the `left` wall moves in. What is left is a smaller note, and it begins like the first.",ran:[17,19],v:{left:1}},{l:20,say:"Nothing is left between the walls. The note says `downotay`.",ran:[5,20],ret:["d","o","w","n","o","t","a","y"]}],count:3,whole:14}],i={made:t,code:e,notes:o,counted:n,said:a,stub:l,params:r,source:s,runs:h};export{e as code,n as counted,i as default,t as made,o as notes,r as params,h as runs,a as said,s as source,l as stub};
