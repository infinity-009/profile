const e="d3f4229009e9",n=`def cancel_out(numbers: list[int]) -> list[list[int]]:
    numbers = sorted(numbers)
    found = []
    for fixed in range(len(numbers) - 2):
        held = numbers[fixed]
        if held > 0:
            break
        if fixed > 0 and held == numbers[fixed - 1]:
            continue
        left = fixed + 1
        right = len(numbers) - 1
        while left < right:
            low = numbers[left]
            high = numbers[right]
            total = held + low + high
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                found.append([held, low, high])
                while left < right and numbers[left] == low:
                    left += 1
    return found`,t=[[2,"In order, one sum tells you which way to go, and equal numbers stand side by side. Sorting costs far less than what comes after it."],[8,"Look back, not ahead. The first copy is used, together with all the others. Later copies would only find the same sets again."],[22,"Move on, and go past all copies of this number. Any copy would give the same set again."]],o=[15],r=[1,2,6,8,11,15,21,24],s=`def cancel_out(numbers: list[int]) -> list[list[int]]:
    """SAY"""
    # your code here
`,a=["numbers"],i=`#: The same {plural(len(numbers), 'friend')}. This time, hold on to one of them, and ask which two make up for it.
def cancel_out(numbers: list[int]) -> list[list[int]]:
    #= In order, one sum tells you which way to go, and equal numbers stand side by side. Sorting costs far less than what comes after it.
    #: First put the numbers in order.
    numbers = sorted(numbers)
    found = []
    for fixed in range(len(numbers) - 2):
        held = numbers[fixed]
        #yes: {held} is above zero, and so is everything after it. Three of those can never cancel out, so stop here.
        if held > 0:
            break
        #= Look back, not ahead. The first copy is used, together with all the others. Later copies would only find the same sets again.
        #yes: Another {held}. It would find the same sets as the one before it, so skip it.
        if fixed > 0 and held == numbers[fixed - 1]:
            continue
        left = fixed + 1
        #: Hold on to {held}. The other two have to make {-held}. That is a pair in a sorted list, so begin at both ends.
        right = len(numbers) - 1
        while left < right:
            low = numbers[left]
            high = numbers[right]
            #+
            #: {listed([held, low, high])} make {total}. {"Too low, so \`left\` has to move on to a larger number." if total < 0 else "Too high, so \`right\` has to come in to a smaller one." if total > 0 else "They cancel out."}
            total = held + low + high
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                #: Write the set down. Then look for more partners of {held}.
                found.append([held, low, high])
                #= Move on, and go past all copies of this number. Any copy would give the same set again.
                while left < right and numbers[left] == low:
                    left += 1
    #: Every number has had its turn. {plural(len(found), "set cancels", "sets cancel")} out.
    return found
`,h=[{args:[[1,-4,3,1,-2,5,-4]],answer:[[-4,1,3],[-2,1,1]],error:null,steps:[{l:1,say:"The same 7 friends. This time, hold on to one of them, and ask which two make up for it.",v:{numbers:[1,-4,3,1,-2,5,-4]}},{l:2,say:"First put the numbers in order.",v:{numbers:[-4,-4,-2,1,1,3,5]}},{l:11,say:"Hold on to -4. The other two have to make 4. That is a pair in a sorted list, so begin at both ends.",ran:[3,4,5,6,8,10,11],v:{left:1,right:6,fixed:0,'", ".join(str(t) for t in found) or "none yet"':"none yet"},m:[["r","numbers",0]]},{l:15,say:"-4, -4 and 5 make -3. Too low, so `left` has to move on to a larger number.",ran:[12,13,14,15],m:[["r","numbers",1],["r","numbers",6]],k:1},{l:15,say:"-4, -2 and 5 make -1. Too low, so `left` has to move on to a larger number.",ran:[16,17,12,13,14,15],v:{left:2},m:[["r","numbers",2],["r","numbers",6]],k:2},{l:15,say:"-4, 1 and 5 make 2. Too high, so `right` has to come in to a smaller one.",ran:[16,17,12,13,14,15],v:{left:3},m:[["r","numbers",3],["r","numbers",6]],k:3},{l:15,say:"-4, 1 and 3 make 0. They cancel out.",ran:[16,18,19,12,13,14,15],v:{right:5},m:[["r","numbers",3],["r","numbers",5]],k:4},{l:21,say:"Write the set down. Then look for more partners of -4.",ran:[16,18,21],v:{'", ".join(str(t) for t in found) or "none yet"':"[-4, 1, 3]"}},{l:8,say:"Another -4. It would find the same sets as the one before it, so skip it.",ran:[22,23,22,23,22,12,4,5,6,8],v:{left:5,fixed:1},m:[["r","numbers",3],["r","numbers",4],["r","numbers",1],["r","numbers",0]]},{l:11,say:"Hold on to -2. The other two have to make 2. That is a pair in a sorted list, so begin at both ends.",ran:[9,4,5,6,8,10,11],v:{left:3,right:6,fixed:2},m:[["r","numbers",2],["r","numbers",1]]},{l:15,say:"-2, 1 and 5 make 4. Too high, so `right` has to come in to a smaller one.",ran:[12,13,14,15],m:[["r","numbers",3],["r","numbers",6]],k:5},{l:15,say:"-2, 1 and 3 make 2. Too high, so `right` has to come in to a smaller one.",ran:[16,18,19,12,13,14,15],v:{right:5},m:[["r","numbers",3],["r","numbers",5]],k:6},{l:15,say:"-2, 1 and 1 make 0. They cancel out.",ran:[16,18,19,12,13,14,15],v:{right:4},m:[["r","numbers",3],["r","numbers",4]],k:7},{l:21,say:"Write the set down. Then look for more partners of -2.",ran:[16,18,21],v:{'", ".join(str(t) for t in found) or "none yet"':"[-4, 1, 3], [-2, 1, 1]"}},{l:6,say:"1 is above zero, and so is everything after it. Three of those can never cancel out, so stop here.",ran:[22,23,22,12,4,5,6],v:{left:4,fixed:3},m:[["r","numbers",3],["r","numbers",3]]},{l:24,say:"Every number has had its turn. 2 sets cancel out.",ran:[7,24],ret:[[-4,1,3],[-2,1,1]]}],count:7,whole:16},{name:"Only zeros",args:[[0,0,0,0]],answer:[[0,0,0]],error:null,steps:[{l:1,say:"The same 4 friends. This time, hold on to one of them, and ask which two make up for it.",v:{numbers:[0,0,0,0]}},{l:2,say:"First put the numbers in order."},{l:11,say:"Hold on to 0. The other two have to make 0. That is a pair in a sorted list, so begin at both ends.",ran:[3,4,5,6,8,10,11],v:{left:1,right:3,fixed:0,'", ".join(str(t) for t in found) or "none yet"':"none yet"},m:[["r","numbers",0]]},{l:15,say:"0, 0 and 0 make 0. They cancel out.",ran:[12,13,14,15],m:[["r","numbers",1],["r","numbers",3]],k:1},{l:21,say:"Write the set down. Then look for more partners of 0.",ran:[16,18,21],v:{'", ".join(str(t) for t in found) or "none yet"':"[0, 0, 0]"}},{l:8,say:"Another 0. It would find the same sets as the one before it, so skip it.",ran:[22,23,22,23,22,12,4,5,6,8],v:{left:3,fixed:1},m:[["r","numbers",1],["r","numbers",2],["r","numbers",1],["r","numbers",0]]},{l:24,say:"Every number has had its turn. 1 set cancels out.",ran:[9,4,24],ret:[[0,0,0]]}],count:1,whole:7},{name:"Two sets with one number",args:[[-5,1,2,3,4]],answer:[[-5,1,4],[-5,2,3]],error:null,steps:[{l:1,say:"The same 5 friends. This time, hold on to one of them, and ask which two make up for it.",v:{numbers:[-5,1,2,3,4]}},{l:2,say:"First put the numbers in order."},{l:11,say:"Hold on to -5. The other two have to make 5. That is a pair in a sorted list, so begin at both ends.",ran:[3,4,5,6,8,10,11],v:{left:1,right:4,fixed:0,'", ".join(str(t) for t in found) or "none yet"':"none yet"},m:[["r","numbers",0]]},{l:15,say:"-5, 1 and 4 make 0. They cancel out.",ran:[12,13,14,15],m:[["r","numbers",1],["r","numbers",4]],k:1},{l:21,say:"Write the set down. Then look for more partners of -5.",ran:[16,18,21],v:{'", ".join(str(t) for t in found) or "none yet"':"[-5, 1, 4]"}},{l:15,say:"-5, 2 and 4 make 1. Too high, so `right` has to come in to a smaller one.",ran:[22,23,22,12,13,14,15],v:{left:2},m:[["r","numbers",1],["r","numbers",2],["r","numbers",2],["r","numbers",4]],k:2},{l:15,say:"-5, 2 and 3 make 0. They cancel out.",ran:[16,18,19,12,13,14,15],v:{right:3},m:[["r","numbers",2],["r","numbers",3]],k:3},{l:21,say:"Write the set down. Then look for more partners of -5.",ran:[16,18,21],v:{'", ".join(str(t) for t in found) or "none yet"':"[-5, 1, 4], [-5, 2, 3]"}},{l:6,say:"1 is above zero, and so is everything after it. Three of those can never cancel out, so stop here.",ran:[22,23,22,12,4,5,6],v:{left:3,fixed:1},m:[["r","numbers",2],["r","numbers",1]]},{l:24,say:"Every number has had its turn. 2 sets cancel out.",ran:[7,24],ret:[[-5,1,4],[-5,2,3]]}],count:3,whole:10},{name:"Nothing cancels",args:[[-1,4,7,-2]],answer:[],error:null,steps:[{l:1,say:"The same 4 friends. This time, hold on to one of them, and ask which two make up for it.",v:{numbers:[-1,4,7,-2]}},{l:2,say:"First put the numbers in order.",v:{numbers:[-2,-1,4,7]}},{l:11,say:"Hold on to -2. The other two have to make 2. That is a pair in a sorted list, so begin at both ends.",ran:[3,4,5,6,8,10,11],v:{left:1,right:3,fixed:0,'", ".join(str(t) for t in found) or "none yet"':"none yet"},m:[["r","numbers",0]]},{l:15,say:"-2, -1 and 7 make 4. Too high, so `right` has to come in to a smaller one.",ran:[12,13,14,15],m:[["r","numbers",1],["r","numbers",3]],k:1},{l:15,say:"-2, -1 and 4 make 1. Too high, so `right` has to come in to a smaller one.",ran:[16,18,19,12,13,14,15],v:{right:2},m:[["r","numbers",1],["r","numbers",2]],k:2},{l:11,say:"Hold on to -1. The other two have to make 1. That is a pair in a sorted list, so begin at both ends.",ran:[16,18,19,12,4,5,6,8,10,11],v:{left:2,right:3,fixed:1},m:[["r","numbers",1],["r","numbers",0]]},{l:15,say:"-1, 4 and 7 make 10. Too high, so `right` has to come in to a smaller one.",ran:[12,13,14,15],m:[["r","numbers",2],["r","numbers",3]],k:3},{l:24,say:"Every number has had its turn. 0 sets cancel out.",ran:[16,18,19,12,4,24],v:{right:2},ret:[]}],count:3,whole:8}],l={made:e,code:n,notes:t,counted:o,said:r,stub:s,params:a,source:i,runs:h};export{n as code,o as counted,l as default,e as made,t as notes,a as params,h as runs,r as said,i as source,s as stub};
