const o="3db404dc381b",r=`def group_words(words: list[str]) -> list[list[str]]:
    groups = []
    done = set()
    for first in range(len(words)):
        if first in done:
            continue
        group = [words[first]]
        for second in range(first + 1, len(words)):
            other = words[second]
            if sorted(words[first]) == sorted(other):
                group.append(other)
                done.add(second)
        groups.append(group)
    return groups`,e=[],t=[7,10],s=[1,7,10],a=`def group_words(words: list[str]) -> list[list[str]]:
    """SAY"""
    # your code here
`,n=["words"],d=[{args:[["team","bat","meat","jam","tab","mate"]],answer:[["bat","tab"],["jam"],["mate","meat","team"]],error:null,steps:[{l:1,say:"6 breakfast orders. Which ones are the same? Compare every order with every other one.",v:{words:["team","bat","meat","jam","tab","mate"]}},{l:7,say:"`team` has no group yet, so it starts one.",ran:[2,3,4,5,7],v:{first:0},m:[["r","words",0]],k:1},{l:10,say:"Put `team` in order, and `bat` too. They come out different.",ran:[8,9,10],v:{second:1},m:[["r","words",1],["r","words",0]],k:3},{l:10,say:"Put `team` in order again, and `meat` too. They come out the same.",ran:[8,9,10],v:{second:2},m:[["r","words",2],["r","words",0]],k:5},{l:10,say:"Put `team` in order again, and `jam` too. They come out different.",ran:[11,12,8,9,10],v:{second:3},m:[["r","words",3],["r","words",0]],k:7},{l:10,say:"Put `team` in order again, and `tab` too. They come out different.",ran:[8,9,10],v:{second:4},m:[["r","words",4],["r","words",0]],k:9},{l:10,say:"Put `team` in order again, and `mate` too. They come out the same.",ran:[8,9,10],v:{second:5},m:[["r","words",5],["r","words",0]],k:11},{l:7,say:"`bat` has no group yet, so it starts one.",ran:[11,12,8,13,4,5,7],v:{first:1},m:[["r","words",1]],k:12},{l:10,say:"Put `bat` in order, and `meat` too. They come out different.",ran:[8,9,10],v:{second:2},m:[["r","words",2],["r","words",1]],k:14},{l:10,say:"Put `bat` in order again, and `jam` too. They come out different.",ran:[8,9,10],v:{second:3},m:[["r","words",3],["r","words",1]],k:16},{l:10,say:"Put `bat` in order again, and `tab` too. They come out the same.",ran:[8,9,10],v:{second:4},m:[["r","words",4],["r","words",1]],k:18},{l:10,say:"Put `bat` in order again, and `mate` too. They come out different.",ran:[11,12,8,9,10],v:{second:5},m:[["r","words",5],["r","words",1]],k:20},{l:7,say:"`jam` has no group yet, so it starts one.",ran:[8,13,4,5,6,4,5,7],v:{first:3},m:[["r","words",3]],k:21},{l:10,say:"Put `jam` in order, and `tab` too. They come out different.",ran:[8,9,10],v:{second:4},m:[["r","words",4],["r","words",3]],k:23},{l:10,say:"Put `jam` in order again, and `mate` too. They come out different.",ran:[8,9,10],v:{second:5},m:[["r","words",5],["r","words",3]],k:25}],count:25,whole:15}],m={made:o,code:r,notes:e,counted:t,said:s,stub:a,params:n,runs:d};export{r as code,t as counted,m as default,o as made,e as notes,n as params,d as runs,s as said,a as stub};
