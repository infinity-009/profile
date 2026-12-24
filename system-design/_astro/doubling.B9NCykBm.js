const e="4a7ea4f625b3",o=`def fill(appends: int) -> int:
    room = 1
    used = 0
    copied = 0
    for item in range(appends):
        if used == room:
            copied += used
            room *= 2
        used += 1
    return copied`,s=[[7,"Everything is carried over, so one append can be slow. But it buys as many free boxes as it has just copied."]],r=[7],a=[1,8,9,10],n=`def fill(appends: int) -> int:
    """SAY"""
    # your code here
`,t=["appends"],i=[{args:[9],answer:15,error:null,steps:[{l:1,say:"A list has room for 1 item. Now 9 items come, one after another. When there is no room left, take a place twice as large and carry everything over."},{l:9,say:"Item 1 goes into a free box. Now it is full.",ran:[2,3,4,5,6,9],v:{room:1,used:1,copied:0}},{l:8,say:"Full. Take room for 2, and carry 1 item over. 1 copied so far.",ran:[5,6,7,8],v:{room:2,copied:1},k:1},{l:9,say:"Item 2 goes into a free box. Now it is full.",v:{used:2}},{l:8,say:"Full. Take room for 4, and carry 2 items over. 3 copied so far.",ran:[5,6,7,8],v:{room:4,copied:3},k:3},{l:9,say:"Item 3 goes into a free box. 1 still free.",v:{used:3}},{l:9,say:"Item 4 goes into a free box. Now it is full.",ran:[5,6,9],v:{used:4}},{l:8,say:"Full. Take room for 8, and carry 4 items over. 7 copied so far.",ran:[5,6,7,8],v:{room:8,copied:7},k:7},{l:9,say:"Item 5 goes into a free box. 3 still free.",v:{used:5}},{l:9,say:"Item 6 goes into a free box. 2 still free.",ran:[5,6,9],v:{used:6}},{l:9,say:"Item 7 goes into a free box. 1 still free.",ran:[5,6,9],v:{used:7}},{l:9,say:"Item 8 goes into a free box. Now it is full.",ran:[5,6,9],v:{used:8}},{l:8,say:"Full. Take room for 16, and carry 8 items over. 15 copied so far.",ran:[5,6,7,8],v:{room:16,copied:15},k:15},{l:9,say:"Item 9 goes into a free box. 7 still free.",v:{used:9}},{l:10,say:"9 items came, and 15 were copied on the way. That is less than two for each item.",ran:[5,10],ret:15}],count:15,whole:15}],l={made:e,code:o,notes:s,counted:r,said:a,stub:n,params:t,runs:i};export{o as code,r as counted,l as default,e as made,s as notes,t as params,i as runs,a as said,n as stub};
