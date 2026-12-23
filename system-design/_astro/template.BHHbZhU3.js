const t="772d9749fbb4",e=`def find_pair(numbers: list[int], target: int) -> list[int]:
    left = 0
    right = len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left, right]
        if total < target:
            left += 1
        else:
            right -= 1
    return []`,n=[[2,"The widest pair there is. Every other pair lies between these two places."],[4,"Stop when they meet: a number may not be paired with itself."],[9,"The left number is too small even with the largest partner it still has. So it is finished."],[11,"The same argument from the other side: too big even with the smallest partner."]],r=[5],a=[1,4,5,9,11],s=`def find_pair(numbers: list[int], target: int) -> list[int]:
    """SAY"""
    # your code here
`,o=["numbers","target"],l=`#: The numbers are in order. Do two of them make {target}? Begin with the widest pair.
def find_pair(numbers: list[int], target: int) -> list[int]:
    #= The widest pair there is. Every other pair lies between these two places.
    left = 0
    right = len(numbers) - 1
    #= Stop when they meet: a number may not be paired with itself.
    #no: The two ends have met, and there is nothing left to try. No pair makes {target}.
    while left < right:
        #+
        #: Look at both ends. {numbers[left]} + {numbers[right]} is {total}. {"That is it." if total == target else "Too small." if total < target else "Too big."}
        total = numbers[left] + numbers[right]
        if total == target:
            return [left, right]
        if total < target:
            #= The left number is too small even with the largest partner it still has. So it is finished.
            #: {numbers[left - 1]} had the largest partner that was left, and even that was too little. It can never work, so \`left\` moves on.
            left += 1
        else:
            #= The same argument from the other side: too big even with the smallest partner.
            #: {numbers[right + 1]} had the smallest partner that was left, and even that was too much. It can never work, so \`right\` moves in.
            right -= 1
    return []
`,i=[{args:[[2,5,8,12,16,21,27],28],answer:[3,4],error:null,steps:[{l:1,say:"The numbers are in order. Do two of them make 28? Begin with the widest pair.",v:{numbers:[2,5,8,12,16,21,27]}},{l:5,say:"Look at both ends. 2 + 27 is 29. Too big.",ran:[2,3,4,5],v:{left:0,right:6,"total if total == numbers[left] + numbers[right] else None":29,total:29},m:[["r","numbers",0],["r","numbers",6]],k:1},{l:11,say:"27 had the smallest partner that was left, and even that was too much. It can never work, so `right` moves in.",ran:[6,8,11],v:{right:5,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 2 + 21 is 23. Too small.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":23,total:23},m:[["r","numbers",0],["r","numbers",5]],k:2},{l:9,say:"2 had the largest partner that was left, and even that was too little. It can never work, so `left` moves on.",ran:[6,8,9],v:{left:1,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 5 + 21 is 26. Too small.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":26,total:26},m:[["r","numbers",1],["r","numbers",5]],k:3},{l:9,say:"5 had the largest partner that was left, and even that was too little. It can never work, so `left` moves on.",ran:[6,8,9],v:{left:2,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 8 + 21 is 29. Too big.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":29,total:29},m:[["r","numbers",2],["r","numbers",5]],k:4},{l:11,say:"21 had the smallest partner that was left, and even that was too much. It can never work, so `right` moves in.",ran:[6,8,11],v:{right:4,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 8 + 16 is 24. Too small.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":24,total:24},m:[["r","numbers",2],["r","numbers",4]],k:5},{l:9,say:"8 had the largest partner that was left, and even that was too little. It can never work, so `left` moves on.",ran:[6,8,9],v:{left:3,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 12 + 16 is 28. That is it.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":28,total:28},m:[["r","numbers",3],["r","numbers",4]],k:6}],count:6,whole:12},{name:"No pair works",args:[[1,4,6,9,13],11],answer:[],error:null,steps:[{l:1,say:"The numbers are in order. Do two of them make 11? Begin with the widest pair.",v:{numbers:[1,4,6,9,13]}},{l:5,say:"Look at both ends. 1 + 13 is 14. Too big.",ran:[2,3,4,5],v:{left:0,right:4,"total if total == numbers[left] + numbers[right] else None":14,total:14},m:[["r","numbers",0],["r","numbers",4]],k:1},{l:11,say:"13 had the smallest partner that was left, and even that was too much. It can never work, so `right` moves in.",ran:[6,8,11],v:{right:3,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 1 + 9 is 10. Too small.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":10,total:10},m:[["r","numbers",0],["r","numbers",3]],k:2},{l:9,say:"1 had the largest partner that was left, and even that was too little. It can never work, so `left` moves on.",ran:[6,8,9],v:{left:1,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 4 + 9 is 13. Too big.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":13,total:13},m:[["r","numbers",1],["r","numbers",3]],k:3},{l:11,say:"9 had the smallest partner that was left, and even that was too much. It can never work, so `right` moves in.",ran:[6,8,11],v:{right:2,"total if total == numbers[left] + numbers[right] else None":null}},{l:5,say:"Look at both ends. 4 + 6 is 10. Too small.",ran:[4,5],v:{"total if total == numbers[left] + numbers[right] else None":10,total:10},m:[["r","numbers",1],["r","numbers",2]],k:4},{l:9,say:"4 had the largest partner that was left, and even that was too little. It can never work, so `left` moves on.",ran:[6,8,9],v:{left:2,"total if total == numbers[left] + numbers[right] else None":null}},{l:4,say:"The two ends have met, and there is nothing left to try. No pair makes 11."}],count:4,whole:10},{name:"Found at once",args:[[3,7,10,18],21],answer:[0,3],error:null,steps:[{l:1,say:"The numbers are in order. Do two of them make 21? Begin with the widest pair.",v:{numbers:[3,7,10,18]}},{l:5,say:"Look at both ends. 3 + 18 is 21. That is it.",ran:[2,3,4,5],v:{left:0,right:3,"total if total == numbers[left] + numbers[right] else None":21,total:21},m:[["r","numbers",0],["r","numbers",3]],k:1}],count:1,whole:2}],h={made:t,code:e,notes:n,counted:r,said:a,stub:s,params:o,source:l,runs:i};export{e as code,r as counted,h as default,t as made,n as notes,o as params,i as runs,a as said,l as source,s as stub};
