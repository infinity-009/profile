const t="ad0264b39e6c",e=`def longest_fit(numbers: list[int], limit: int) -> int:
    left = 0
    total = 0
    best = 0
    for right, number in enumerate(numbers):
        total += number
        while total > limit:
            total -= numbers[left]
            left += 1
        best = max(best, right - left + 1)
    return best`,n=[[3,"What the window knows about its inside. Here it is a sum. It can also be a set, or one count for each letter."],[5,"The right end lets every number in, once."],[7,"Why not an `if`? For the longest, an `if` would do as well. But then the window may still be broken, and counting in it goes wrong: on 1, 2 with limit 1 it counts 2 stretches, not 1."],[8,"Take the number out of the total first, and move the left end second. The other way round takes out the wrong one."],[10,"At this place in the loop the rule always holds. So this is where you look at the window."]],s=[6,8],o=[1,6,9,11],a=`def longest_fit(numbers: list[int], limit: int) -> int:
    """SAY"""
    # your code here
`,l=["numbers","limit"],r=`#: What is the longest stretch that adds up to {limit} at most? Let the window grow, and mend it whenever the rule breaks.
def longest_fit(numbers: list[int], limit: int) -> int:
    left = 0
    #= What the window knows about its inside. Here it is a sum. It can also be a set, or one count for each letter.
    total = 0
    best = 0
    #= The right end lets every number in, once.
    for right, number in enumerate(numbers):
        #+
        #: {number} comes in. The total is {total}{", and that is too much." if total > limit else "."}
        total += number
        #= Why not an \`if\`? For the longest, an \`if\` would do as well. But then the window may still be broken, and counting in it goes wrong: on 1, 2 with limit 1 it counts 2 stretches, not 1.
        while total > limit:
            #+
            #= Take the number out of the total first, and move the left end second. The other way round takes out the wrong one.
            total -= numbers[left]
            #: {numbers[left - 1]} goes out. The total is {total}{", still too much." if total > limit else ", and the rule holds again."}
            left += 1
        #= At this place in the loop the rule always holds. So this is where you look at the window.
        best = max(best, right - left + 1)
    #: Every number came in once, and went out at most once. The longest stretch has {plural(best, "number")}.
    return best
`,i=[{args:[[3,4,2,6,1,2,3,4],10],answer:4,error:null,steps:[{l:1,say:"What is the longest stretch that adds up to 10 at most? Let the window grow, and mend it whenever the rule breaks.",v:{numbers:[3,4,2,6,1,2,3,4]}},{l:6,say:"3 comes in. The total is 3.",ran:[2,3,4,5,6],v:{left:0,right:0,"total > limit":!1,total:3,best:0},m:[["r","numbers",0]],k:1},{l:6,say:"4 comes in. The total is 7.",ran:[7,10,5,6],v:{right:1,total:7,best:1},m:[["r","numbers",1]],k:2},{l:6,say:"2 comes in. The total is 9.",ran:[7,10,5,6],v:{right:2,total:9,best:2},m:[["r","numbers",2]],k:3},{l:6,say:"6 comes in. The total is 15, and that is too much.",ran:[7,10,5,6],v:{right:3,"total > limit":!0,total:15,best:3},m:[["r","numbers",3]],k:4},{l:9,say:"3 goes out. The total is 12, still too much.",ran:[7,8,9],v:{left:1,total:12},m:[["r","numbers",0]],k:5},{l:9,say:"4 goes out. The total is 8, and the rule holds again.",ran:[7,8,9],v:{left:2,"total > limit":!1,total:8},m:[["r","numbers",1]],k:6},{l:6,say:"1 comes in. The total is 9.",ran:[7,10,5,6],v:{right:4,total:9},m:[["r","numbers",4]],k:7},{l:6,say:"2 comes in. The total is 11, and that is too much.",ran:[7,10,5,6],v:{right:5,"total > limit":!0,total:11},m:[["r","numbers",5]],k:8},{l:9,say:"2 goes out. The total is 9, and the rule holds again.",ran:[7,8,9],v:{left:3,"total > limit":!1,total:9},m:[["r","numbers",2]],k:9},{l:6,say:"3 comes in. The total is 12, and that is too much.",ran:[7,10,5,6],v:{right:6,"total > limit":!0,total:12},m:[["r","numbers",6]],k:10},{l:9,say:"6 goes out. The total is 6, and the rule holds again.",ran:[7,8,9],v:{left:4,"total > limit":!1,total:6},m:[["r","numbers",3]],k:11},{l:6,say:"4 comes in. The total is 10.",ran:[7,10,5,6],v:{right:7,total:10},m:[["r","numbers",7]],k:12},{l:11,say:"Every number came in once, and went out at most once. The longest stretch has 4 numbers.",ran:[7,10,5,11],v:{best:4},ret:4}],count:12,whole:14},{name:"One is too big by itself",args:[[2,3,12,4,1,3],8],answer:3,error:null,steps:[{l:1,say:"What is the longest stretch that adds up to 8 at most? Let the window grow, and mend it whenever the rule breaks.",v:{numbers:[2,3,12,4,1,3]}},{l:6,say:"2 comes in. The total is 2.",ran:[2,3,4,5,6],v:{left:0,right:0,"total > limit":!1,total:2,best:0},m:[["r","numbers",0]],k:1},{l:6,say:"3 comes in. The total is 5.",ran:[7,10,5,6],v:{right:1,total:5,best:1},m:[["r","numbers",1]],k:2},{l:6,say:"12 comes in. The total is 17, and that is too much.",ran:[7,10,5,6],v:{right:2,"total > limit":!0,total:17,best:2},m:[["r","numbers",2]],k:3},{l:9,say:"2 goes out. The total is 15, still too much.",ran:[7,8,9],v:{left:1,total:15},m:[["r","numbers",0]],k:4},{l:9,say:"3 goes out. The total is 12, still too much.",ran:[7,8,9],v:{left:2,total:12},m:[["r","numbers",1]],k:5},{l:9,say:"12 goes out. The total is 0, and the rule holds again.",ran:[7,8,9],v:{left:3,"total > limit":!1,total:0},m:[["r","numbers",2]],k:6},{l:6,say:"4 comes in. The total is 4.",ran:[7,10,5,6],v:{right:3,total:4},m:[["r","numbers",3]],k:7},{l:6,say:"1 comes in. The total is 5.",ran:[7,10,5,6],v:{right:4,total:5},m:[["r","numbers",4]],k:8},{l:6,say:"3 comes in. The total is 8.",ran:[7,10,5,6],v:{right:5,total:8},m:[["r","numbers",5]],k:9},{l:11,say:"Every number came in once, and went out at most once. The longest stretch has 3 numbers.",ran:[7,10,5,11],v:{best:3},ret:3}],count:9,whole:11},{name:"Everything fits",args:[[2,1,3,2],10],answer:4,error:null,steps:[{l:1,say:"What is the longest stretch that adds up to 10 at most? Let the window grow, and mend it whenever the rule breaks.",v:{numbers:[2,1,3,2]}},{l:6,say:"2 comes in. The total is 2.",ran:[2,3,4,5,6],v:{left:0,right:0,"total > limit":!1,total:2,best:0},m:[["r","numbers",0]],k:1},{l:6,say:"1 comes in. The total is 3.",ran:[7,10,5,6],v:{right:1,total:3,best:1},m:[["r","numbers",1]],k:2},{l:6,say:"3 comes in. The total is 6.",ran:[7,10,5,6],v:{right:2,total:6,best:2},m:[["r","numbers",2]],k:3},{l:6,say:"2 comes in. The total is 8.",ran:[7,10,5,6],v:{right:3,total:8,best:3},m:[["r","numbers",3]],k:4},{l:11,say:"Every number came in once, and went out at most once. The longest stretch has 4 numbers.",ran:[7,10,5,11],v:{best:4},ret:4}],count:4,whole:6}],h={made:t,code:e,notes:n,counted:s,said:o,stub:a,params:l,source:r,runs:i};export{e as code,s as counted,h as default,t as made,n as notes,l as params,i as runs,o as said,r as source,a as stub};
