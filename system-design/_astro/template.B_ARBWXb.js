const e="7723d448eb53",a=`def cover(boards: list[int], length: int) -> list[int]:
    boards.sort(reverse=True)
    laid = []
    for board in boards:
        while board <= length:
            laid.append(board)
            length -= board
    return laid`,s=[[2,"**Put the best first.** What “best” means is the whole question, and the only thing you have to prove. Here it means the longest."],[5,"**Does it still fit?** One look at what is open, and no look at what comes later."],[6,"**Take it, for good.** Look for the line that takes it back. There is none."]],o=[5],t=[1,2,5,7,8],l=`def cover(boards: list[int], length: int) -> list[int]:
    """SAY"""
    # your code here
`,n=["boards","length"],r=`#: A wall of {length} metres, to be covered with as few boards as possible. Always lay the longest board that still fits.
def cover(boards: list[int], length: int) -> list[int]:
    #= **Put the best first.** What “best” means is the whole question, and the only thing you have to prove. Here it means the longest.
    #: The longest boards first: {listed(boards)}.
    boards.sort(reverse=True)
    laid = []
    for board in boards:
        #= **Does it still fit?** One look at what is open, and no look at what comes later.
        #+
        #no: {f"{plural(length, 'metre')} {'is' if length == 1 else 'are'} open, so a {board} is too long." if length else ""}
        while board <= length:
            #= **Take it, for good.** Look for the line that takes it back. There is none.
            laid.append(board)
            #: Lay a {board}. {f"{plural(length, 'metre')} {'is' if length == 1 else 'are'} still open." if length else "The wall is covered."}
            length -= board
    #: {plural(len(laid), 'board')}: {listed(laid)}. No board was ever taken off again.
    return laid
`,i=[{args:[[1,2,3,4],9],answer:[4,4,1],error:null,steps:[{l:1,say:"A wall of 9 metres, to be covered with as few boards as possible. Always lay the longest board that still fits.",v:{boards:[1,2,3,4],length:9}},{l:2,say:"The longest boards first: 4, 3, 2 and 1.",v:{boards:[4,3,2,1]}},{l:7,say:"Lay a 4. 5 metres are still open.",ran:[3,4,5,6,7],v:{length:5,laid:[4]},m:[["r","boards",0]],k:1},{l:7,say:"Lay a 4. 1 metre is still open.",ran:[5,6,7],v:{length:1,laid:[4,4]},k:2},{l:5,say:"1 metre is open, so a 4 is too long."},{l:5,say:"1 metre is open, so a 3 is too long.",ran:[4,5],m:[["r","boards",1]]},{l:5,say:"1 metre is open, so a 2 is too long.",ran:[4,5],m:[["r","boards",2]]},{l:7,say:"Lay a 1. The wall is covered.",ran:[4,5,6,7],v:{length:0,laid:[4,4,1]},m:[["r","boards",3]],k:3},{l:8,say:"3 boards: 4, 4 and 1. No board was ever taken off again.",ran:[5,4,8],ret:[4,4,1]}],count:3,whole:9},{name:"The 2 is sold out",args:[[1,3,4],6],answer:[4,1,1],error:null,steps:[{l:1,say:"A wall of 6 metres, to be covered with as few boards as possible. Always lay the longest board that still fits.",v:{boards:[1,3,4],length:6}},{l:2,say:"The longest boards first: 4, 3 and 1.",v:{boards:[4,3,1]}},{l:7,say:"Lay a 4. 2 metres are still open.",ran:[3,4,5,6,7],v:{length:2,laid:[4]},m:[["r","boards",0]],k:1},{l:5,say:"2 metres are open, so a 4 is too long."},{l:5,say:"2 metres are open, so a 3 is too long.",ran:[4,5],m:[["r","boards",1]]},{l:7,say:"Lay a 1. 1 metre is still open.",ran:[4,5,6,7],v:{length:1,laid:[4,1]},m:[["r","boards",2]],k:2},{l:7,say:"Lay a 1. The wall is covered.",ran:[5,6,7],v:{length:0,laid:[4,1,1]},k:3},{l:8,say:"3 boards: 4, 1 and 1. No board was ever taken off again.",ran:[5,4,8],ret:[4,1,1]}],count:3,whole:8},{name:"A longer wall",args:[[1,2,3,4],13],answer:[4,4,4,1],error:null,steps:[{l:1,say:"A wall of 13 metres, to be covered with as few boards as possible. Always lay the longest board that still fits.",v:{boards:[1,2,3,4],length:13}},{l:2,say:"The longest boards first: 4, 3, 2 and 1.",v:{boards:[4,3,2,1]}},{l:7,say:"Lay a 4. 9 metres are still open.",ran:[3,4,5,6,7],v:{length:9,laid:[4]},m:[["r","boards",0]],k:1},{l:7,say:"Lay a 4. 5 metres are still open.",ran:[5,6,7],v:{length:5,laid:[4,4]},k:2},{l:7,say:"Lay a 4. 1 metre is still open.",ran:[5,6,7],v:{length:1,laid:[4,4,4]},k:3},{l:5,say:"1 metre is open, so a 4 is too long."},{l:5,say:"1 metre is open, so a 3 is too long.",ran:[4,5],m:[["r","boards",1]]},{l:5,say:"1 metre is open, so a 2 is too long.",ran:[4,5],m:[["r","boards",2]]},{l:7,say:"Lay a 1. The wall is covered.",ran:[4,5,6,7],v:{length:0,laid:[4,4,4,1]},m:[["r","boards",3]],k:4},{l:8,say:"4 boards: 4, 4, 4 and 1. No board was ever taken off again.",ran:[5,4,8],ret:[4,4,4,1]}],count:4,whole:10}],d={made:e,code:a,notes:s,counted:o,said:t,stub:l,params:n,source:r,runs:i};export{a as code,o as counted,d as default,e as made,s as notes,n as params,i as runs,t as said,r as source,l as stub};
