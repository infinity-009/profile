const e="3d4e93d2f1b7",t=`def one_roof(
    size: int, first: int, last: int, more: int, place: int,
) -> int:
    note = [0] * (2 * size)
    left, right = first + size, last + size
    while left <= right:
        if left % 2 == 1:
            note[left] += more
            left += 1
        if right % 2 == 0:
            note[right] += more
            right -= 1
        left, right = left // 2, right // 2
    i, found = place + size, 0
    while i > 0:
        found += note[i]
        i //= 2
    return found`,o=[[7,"The very walk of a question. But where a question read a block, a change writes on it."]],n=[8,11,16],s=[1,8,11,14,16,18],r=`def one_roof(
    size: int, first: int, last: int, more: int, place: int,
) -> int:
    """SAY"""
    # your code here
`,i=["size","first","last","more","place"],l=[{args:[8,1,6,5,4],answer:5,error:null,steps:[{l:1,say:"8 roofs. The roofs 1 to 6 all get 5 more. Do not go to each of them: put a note on as few blocks as possible.",v:{first:1,last:6,place:4}},{l:8,say:"Block 9 lies inside the stretch, and the block above it does not. So the note goes here: 5 more for everybody below.",ran:[4,5,6,7,8],v:{note:[0,0,0,0,0,0,0,0,0,5,0,0,0,0,0,0],"left if left <= right else None":9,"right if left <= right else None":14},m:[["w","note",9]],k:1},{l:11,say:"At the right end, block 14 gets the same note.",ran:[9,10,11],v:{note:[0,0,0,0,0,0,0,0,0,5,0,0,0,0,5,0],"left if left <= right else None":10},m:[["w","note",14]],k:2},{l:8,say:"Block 5 lies inside the stretch, and the block above it does not. So the note goes here: 5 more for everybody below.",ran:[12,13,6,7,8],v:{note:[0,0,0,0,0,5,0,0,0,5,0,0,0,0,5,0],"left if left <= right else None":5,"right if left <= right else None":6},m:[["w","note",5]],k:3},{l:11,say:"At the right end, block 6 gets the same note.",ran:[9,10,11],v:{note:[0,0,0,0,0,5,5,0,0,5,0,0,0,0,5,0],"left if left <= right else None":6},m:[["w","note",6]],k:4},{l:14,say:"How much more has roof 4 got? Begin there and read every note on the way up.",ran:[12,13,6,14],v:{"left if left <= right else None":null,"right if left <= right else None":null,i:12}},{l:16,say:"Block 12: no note.",ran:[15,16],m:[["r","note",12]],k:5},{l:16,say:"Block 6: a note, 5 more.",ran:[17,15,16],v:{i:6},m:[["r","note",6]],k:6},{l:16,say:"Block 3: no note.",ran:[17,15,16],v:{i:3},m:[["r","note",3]],k:7},{l:16,say:"Block 1: no note.",ran:[17,15,16],v:{i:1},m:[["r","note",1]],k:8},{l:18,say:"Roof 4 has 5 more. One note was above it, and that one was enough.",ran:[17,15,18],v:{i:0},ret:5}],count:8,whole:11}],a={made:e,code:t,notes:o,counted:n,said:s,stub:r,params:i,runs:l};export{t as code,n as counted,a as default,e as made,o as notes,i as params,l as runs,s as said,r as stub};
