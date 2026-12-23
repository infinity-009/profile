const t="acebf88bad29",e=`def find_two(numbers: list[int], target: int) -> list[int]:
    left = 0
    right = len(numbers) - 1
    while left < right:
        total = numbers[left] + numbers[right]
        if total == target:
            return [left, right]
        if total > target:
            right -= 1
        else:
            left += 1
    return []`,n=[[4,"It takes two planks. When both ends stand on the same one, there is no pair left."],[9,"Too long even with the shortest partner. So this plank fits with none of the others."],[11,"Too short even with the longest partner. So this one fits with none of the others."]],s=[5],a=[1,5,7,9,11,12],o=`def find_two(numbers: list[int], target: int) -> list[int]:
    """SAY"""
    # your code here
`,r=["numbers","target"],h=`#: The same {plural(len(numbers), 'plank')}. Begin with the shortest one on the left and the longest one on the right.
def find_two(numbers: list[int], target: int) -> list[int]:
    left = 0
    right = len(numbers) - 1
    #= It takes two planks. When both ends stand on the same one, there is no pair left.
    while left < right:
        #+
        #: {numbers[left]} + {numbers[right]} is {total}, {"and that fits." if total == target else f"{target - total} short." if total < target else f"{total - target} too long."}
        total = numbers[left] + numbers[right]
        if total == target:
            #: The gap is closed. Give back the two places, {left} and {right}.
            return [left, right]
        if total > target:
            #= Too long even with the shortest partner. So this plank fits with none of the others.
            #: The {numbers[right + 1]} was with the shortest plank that is left, and even that was too long. It fits with none, so put it away.
            right -= 1
        else:
            #= Too short even with the longest partner. So this one fits with none of the others.
            #: The {numbers[left - 1]} was with the longest plank that is left, and even that was too short. It fits with none, so put it away.
            left += 1
    #: Both ends have met, and one plank does not make a pair. No two of them fit.
    return []
`,i=[{args:[[4,9,13,16,22,27,35],38],answer:[3,4],error:null,steps:[{l:1,say:"The same 7 planks. Begin with the shortest one on the left and the longest one on the right.",v:{numbers:[4,9,13,16,22,27,35],target:38}},{l:5,say:"4 + 35 is 39, 1 too long.",ran:[2,3,4,5],v:{left:0,right:6},m:[["r","numbers",0],["r","numbers",6]],k:1},{l:9,say:"The 35 was with the shortest plank that is left, and even that was too long. It fits with none, so put it away.",ran:[6,8,9],v:{right:5}},{l:5,say:"4 + 27 is 31, 7 short.",ran:[4,5],m:[["r","numbers",0],["r","numbers",5]],k:2},{l:11,say:"The 4 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:1}},{l:5,say:"9 + 27 is 36, 2 short.",ran:[4,5],m:[["r","numbers",1],["r","numbers",5]],k:3},{l:11,say:"The 9 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:2}},{l:5,say:"13 + 27 is 40, 2 too long.",ran:[4,5],m:[["r","numbers",2],["r","numbers",5]],k:4},{l:9,say:"The 27 was with the shortest plank that is left, and even that was too long. It fits with none, so put it away.",ran:[6,8,9],v:{right:4}},{l:5,say:"13 + 22 is 35, 3 short.",ran:[4,5],m:[["r","numbers",2],["r","numbers",4]],k:5},{l:11,say:"The 13 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:3}},{l:5,say:"16 + 22 is 38, and that fits.",ran:[4,5],m:[["r","numbers",3],["r","numbers",4]],k:6},{l:7,say:"The gap is closed. Give back the two places, 3 and 4.",ran:[6,7],v:{returned:[3,4]},ret:[3,4]}],count:6,whole:13},{name:"No two fit",args:[[3,8,12,20],25],answer:[],error:null,steps:[{l:1,say:"The same 4 planks. Begin with the shortest one on the left and the longest one on the right.",v:{numbers:[3,8,12,20],target:25}},{l:5,say:"3 + 20 is 23, 2 short.",ran:[2,3,4,5],v:{left:0,right:3},m:[["r","numbers",0],["r","numbers",3]],k:1},{l:11,say:"The 3 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:1}},{l:5,say:"8 + 20 is 28, 3 too long.",ran:[4,5],m:[["r","numbers",1],["r","numbers",3]],k:2},{l:9,say:"The 20 was with the shortest plank that is left, and even that was too long. It fits with none, so put it away.",ran:[6,8,9],v:{right:2}},{l:5,say:"8 + 12 is 20, 5 short.",ran:[4,5],m:[["r","numbers",1],["r","numbers",2]],k:3},{l:11,say:"The 8 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:2}},{l:12,say:"Both ends have met, and one plank does not make a pair. No two of them fit.",ran:[4,12],v:{returned:[]},ret:[]}],count:3,whole:8},{name:"Two of the same",args:[[6,10,10,19],20],answer:[1,2],error:null,steps:[{l:1,say:"The same 4 planks. Begin with the shortest one on the left and the longest one on the right.",v:{numbers:[6,10,10,19],target:20}},{l:5,say:"6 + 19 is 25, 5 too long.",ran:[2,3,4,5],v:{left:0,right:3},m:[["r","numbers",0],["r","numbers",3]],k:1},{l:9,say:"The 19 was with the shortest plank that is left, and even that was too long. It fits with none, so put it away.",ran:[6,8,9],v:{right:2}},{l:5,say:"6 + 10 is 16, 4 short.",ran:[4,5],m:[["r","numbers",0],["r","numbers",2]],k:2},{l:11,say:"The 6 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:1}},{l:5,say:"10 + 10 is 20, and that fits.",ran:[4,5],m:[["r","numbers",1],["r","numbers",2]],k:3},{l:7,say:"The gap is closed. Give back the two places, 1 and 2.",ran:[6,7],v:{returned:[1,2]},ret:[1,2]}],count:3,whole:7},{name:"The two longest",args:[[5,9,14,21,24],45],answer:[3,4],error:null,steps:[{l:1,say:"The same 5 planks. Begin with the shortest one on the left and the longest one on the right.",v:{numbers:[5,9,14,21,24],target:45}},{l:5,say:"5 + 24 is 29, 16 short.",ran:[2,3,4,5],v:{left:0,right:4},m:[["r","numbers",0],["r","numbers",4]],k:1},{l:11,say:"The 5 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:1}},{l:5,say:"9 + 24 is 33, 12 short.",ran:[4,5],m:[["r","numbers",1],["r","numbers",4]],k:2},{l:11,say:"The 9 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:2}},{l:5,say:"14 + 24 is 38, 7 short.",ran:[4,5],m:[["r","numbers",2],["r","numbers",4]],k:3},{l:11,say:"The 14 was with the longest plank that is left, and even that was too short. It fits with none, so put it away.",ran:[6,8,11],v:{left:3}},{l:5,say:"21 + 24 is 45, and that fits.",ran:[4,5],m:[["r","numbers",3],["r","numbers",4]],k:4},{l:7,say:"The gap is closed. Give back the two places, 3 and 4.",ran:[6,7],v:{returned:[3,4]},ret:[3,4]}],count:4,whole:9}],l={made:t,code:e,notes:n,counted:s,said:a,stub:o,params:r,source:h,runs:i};export{e as code,s as counted,l as default,t as made,n as notes,r as params,i as runs,a as said,h as source,o as stub};
