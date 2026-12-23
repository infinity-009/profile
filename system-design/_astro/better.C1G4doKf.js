const e="cbc28ca60af6",n=`def power(x: float, n: int) -> float:
    if n < 0:
        x, n = 1 / x, -n
    result = 1
    while n > 0:
        if n % 2 == 1:
            result *= x
        x *= x
        n //= 2
    return result`,t=[[2,"x to the −3 is 1 / x to the 3. Turn it round once, and after that n is never negative."],[6,"An odd number of tiles leaves one without a partner. Halving n would lose it, so put it aside first."],[8,"One multiplication, and it works out every pair in the row. This is the whole trick."]],r=[7,8],s=[1,3,6,7,9,10],a=`def power(x: float, n: int) -> float:
    """SAY"""
    # your code here
`,i=["x","n"],o=`#: {"The same row of tiles. They are all alike, so what is true for one pair is true for every pair." if n >= 0 else f"{x} to the {str(n).replace('-', '−')}. A negative power is turned round first."}
def power(x: float, n: int) -> float:
    #= x to the −3 is 1 / x to the 3. Turn it round once, and after that n is never negative.
    if n < 0:
        #: Take 1 / x in place of x. Now it is {plural(n, 'tile')} of {round(x, 4)}.
        x, n = 1 / x, -n
    result = 1
    while n > 0:
        #= An odd number of tiles leaves one without a partner. Halving n would lose it, so put it aside first.
        #no: {n} is even, so every tile has a partner.
        if n % 2 == 1:
            #+
            #: {n} is odd, so one tile has no partner. Put it into the result, which is now {round(result, 6):,}.
            result *= x
        #= One multiplication, and it works out every pair in the row. This is the whole trick.
        #+
        x *= x
        #: {f"One pair makes {round(x, 6):,}, and so does every other pair. {plural(n, 'tile')} of {round(x, 6):,} {'is' if n == 1 else 'are'} left." if n > 1 else f"The last pair makes {round(x, 6):,}. One tile is left." if n else "The row is empty."}
        n //= 2
    #: Everything is in the result: {round(result, 6):,}.
    return result
`,l=[{args:[3,13],answer:1594323,error:null,steps:[{l:1,say:"The same row of tiles. They are all alike, so what is true for one pair is true for every pair.",v:{x:3,n:13}},{l:7,say:"13 is odd, so one tile has no partner. Put it into the result, which is now 3.",ran:[2,4,5,6,7],v:{result:3},k:1},{l:9,say:"One pair makes 9, and so does every other pair. 6 tiles of 9 are left.",ran:[8,9],v:{x:9,n:6},k:2},{l:6,say:"6 is even, so every tile has a partner.",ran:[5,6]},{l:9,say:"One pair makes 81, and so does every other pair. 3 tiles of 81 are left.",ran:[8,9],v:{x:81,n:3},k:3},{l:7,say:"3 is odd, so one tile has no partner. Put it into the result, which is now 243.",ran:[5,6,7],v:{result:243},k:4},{l:9,say:"The last pair makes 6,561. One tile is left.",ran:[8,9],v:{x:6561,n:1},k:5},{l:7,say:"1 is odd, so one tile has no partner. Put it into the result, which is now 1,594,323.",ran:[5,6,7],v:{result:1594323},k:6},{l:9,say:"The row is empty.",ran:[8,9],v:{x:43046721,n:0},k:7},{l:10,say:"Everything is in the result: 1,594,323.",ran:[5,10],ret:1594323}],count:7,whole:10},{name:"A power of two",args:[2,8],answer:256,error:null,steps:[{l:1,say:"The same row of tiles. They are all alike, so what is true for one pair is true for every pair.",v:{x:2,n:8}},{l:6,say:"8 is even, so every tile has a partner.",ran:[2,4,5,6],v:{result:1}},{l:9,say:"One pair makes 4, and so does every other pair. 4 tiles of 4 are left.",ran:[8,9],v:{x:4,n:4},k:1},{l:6,say:"4 is even, so every tile has a partner.",ran:[5,6]},{l:9,say:"One pair makes 16, and so does every other pair. 2 tiles of 16 are left.",ran:[8,9],v:{x:16,n:2},k:2},{l:6,say:"2 is even, so every tile has a partner.",ran:[5,6]},{l:9,say:"The last pair makes 256. One tile is left.",ran:[8,9],v:{x:256,n:1},k:3},{l:7,say:"1 is odd, so one tile has no partner. Put it into the result, which is now 256.",ran:[5,6,7],v:{result:256},k:4},{l:9,say:"The row is empty.",ran:[8,9],v:{x:65536,n:0},k:5},{l:10,say:"Everything is in the result: 256.",ran:[5,10],ret:256}],count:5,whole:10},{name:"Always odd",args:[2,15],answer:32768,error:null,steps:[{l:1,say:"The same row of tiles. They are all alike, so what is true for one pair is true for every pair.",v:{x:2,n:15}},{l:7,say:"15 is odd, so one tile has no partner. Put it into the result, which is now 2.",ran:[2,4,5,6,7],v:{result:2},k:1},{l:9,say:"One pair makes 4, and so does every other pair. 7 tiles of 4 are left.",ran:[8,9],v:{x:4,n:7},k:2},{l:7,say:"7 is odd, so one tile has no partner. Put it into the result, which is now 8.",ran:[5,6,7],v:{result:8},k:3},{l:9,say:"One pair makes 16, and so does every other pair. 3 tiles of 16 are left.",ran:[8,9],v:{x:16,n:3},k:4},{l:7,say:"3 is odd, so one tile has no partner. Put it into the result, which is now 128.",ran:[5,6,7],v:{result:128},k:5},{l:9,say:"The last pair makes 256. One tile is left.",ran:[8,9],v:{x:256,n:1},k:6},{l:7,say:"1 is odd, so one tile has no partner. Put it into the result, which is now 32,768.",ran:[5,6,7],v:{result:32768},k:7},{l:9,say:"The row is empty.",ran:[8,9],v:{x:65536,n:0},k:8},{l:10,say:"Everything is in the result: 32,768.",ran:[5,10],ret:32768}],count:8,whole:10},{name:"A negative power",args:[2,-5],answer:.03125,error:null,steps:[{l:1,say:"2 to the −5. A negative power is turned round first.",v:{x:2,n:-5}},{l:3,say:"Take 1 / x in place of x. Now it is 5 tiles of 0.5.",ran:[2,3],v:{x:.5,n:5}},{l:7,say:"5 is odd, so one tile has no partner. Put it into the result, which is now 0.5.",ran:[4,5,6,7],v:{result:.5},k:1},{l:9,say:"One pair makes 0.25, and so does every other pair. 2 tiles of 0.25 are left.",ran:[8,9],v:{x:.25,n:2},k:2},{l:6,say:"2 is even, so every tile has a partner.",ran:[5,6]},{l:9,say:"The last pair makes 0.0625. One tile is left.",ran:[8,9],v:{x:.0625,n:1},k:3},{l:7,say:"1 is odd, so one tile has no partner. Put it into the result, which is now 0.03125.",ran:[5,6,7],v:{result:.03125},k:4},{l:9,say:"The row is empty.",ran:[8,9],v:{x:.00390625,n:0},k:5},{l:10,say:"Everything is in the result: 0.03125.",ran:[5,10],ret:.03125}],count:5,whole:9}],h={made:e,code:n,notes:t,counted:r,said:s,stub:a,params:i,source:o,runs:l};export{n as code,r as counted,h as default,e as made,t as notes,i as params,l as runs,s as said,o as source,a as stub};
