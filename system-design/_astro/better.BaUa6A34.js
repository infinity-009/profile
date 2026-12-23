const s="94412f5cdb7a",a=`def longest_run(numbers: list[int]) -> int:
    days = set(numbers)
    best = 0
    for day in days:
        if day - 1 in days:
            continue
        length = 1
        while day + length in days:
            length += 1
        best = max(best, length)
    return best`,e=[[2,'A set answers "is day 34 there?" in one step. A day that was listed twice is in it once.'],[4,"Over the set and not over the list, so that a day listed a hundred times does not start a hundred counts."],[5,"This line makes it fast. The first day of a run is the one whose day before is missing. All other days step aside."]],n=[7,8],t=[1,2,5,8,9,11],r=`def longest_run(numbers: list[int]) -> int:
    """SAY"""
    # your code here
`,y=["numbers"],i=`#: The same {plural(len(numbers), 'day')}. This time, count only from the first day of a run.
def longest_run(numbers: list[int]) -> int:
    #= A set answers "is day 34 there?" in one step. A day that was listed twice is in it once.
    #: Put them in a set, so that you can ask for any day in one step.
    days = set(numbers)
    best = 0
    #= Over the set and not over the list, so that a day listed a hundred times does not start a hundred counts.
    for day in days:
        #= This line makes it fast. The first day of a run is the one whose day before is missing. All other days step aside.
        #yes: Day {day - 1} is there, so {day} is not the first day of its run. It steps aside.
        #no: Day {day - 1} is missing, so a run begins at {day}. Count from here.
        if day - 1 in days:
            continue
        #+
        length = 1
        #+
        #no: Day {day + length} is missing. The run from {day} is {length} long.
        while day + length in days:
            #: Day {day + length - 1} is there. That makes {length}.
            length += 1
        best = max(best, length)
    #: Every day was counted once. The longest run is {plural(best, 'day')}.
    return best
`,o=[{args:[[33,37,31,36,30,32,38]],answer:4,error:null,steps:[{l:1,say:"The same 7 days. This time, count only from the first day of a run.",v:{numbers:[33,37,31,36,30,32,38]}},{l:2,say:"Put them in a set, so that you can ask for any day in one step.",v:{days:{"&":[30,31,32,33,36,37,38]}}},{l:5,say:"Day 31 is there, so 32 is not the first day of its run. It steps aside.",ran:[3,4,5],v:{day:32,best:0},m:[["r","days",31]]},{l:5,say:"Day 32 is there, so 33 is not the first day of its run. It steps aside.",ran:[6,4,5],v:{day:33},m:[["r","days",32]]},{l:5,say:"Day 35 is missing, so a run begins at 36. Count from here.",ran:[6,4,5],v:{day:36},m:[["m","days",35]]},{l:9,say:"Day 37 is there. That makes 2.",ran:[7,8,9],m:[["r","days",37]],k:2},{l:9,say:"Day 38 is there. That makes 3.",ran:[8,9],m:[["r","days",38]],k:3},{l:8,say:"Day 39 is missing. The run from 36 is 3 long.",m:[["m","days",39]]},{l:5,say:"Day 36 is there, so 37 is not the first day of its run. It steps aside.",ran:[10,4,5],v:{day:37,best:3},m:[["r","days",36]]},{l:5,say:"Day 37 is there, so 38 is not the first day of its run. It steps aside.",ran:[6,4,5],v:{day:38},m:[["r","days",37]]},{l:5,say:"Day 29 is missing, so a run begins at 30. Count from here.",ran:[6,4,5],v:{day:30},m:[["m","days",29]]},{l:9,say:"Day 31 is there. That makes 2.",ran:[7,8,9],m:[["r","days",31]],k:5},{l:9,say:"Day 32 is there. That makes 3.",ran:[8,9],m:[["r","days",32]],k:6},{l:9,say:"Day 33 is there. That makes 4.",ran:[8,9],m:[["r","days",33]],k:7},{l:8,say:"Day 34 is missing. The run from 30 is 4 long.",m:[["m","days",34]]},{l:5,say:"Day 30 is there, so 31 is not the first day of its run. It steps aside.",ran:[10,4,5],v:{day:31,best:4},m:[["r","days",30]]},{l:11,say:"Every day was counted once. The longest run is 4 days.",ran:[6,4,11],ret:4}],count:7,whole:17},{name:"No neighbours",args:[[12,20,4]],answer:1,error:null,steps:[{l:1,say:"The same 3 days. This time, count only from the first day of a run.",v:{numbers:[12,20,4]}},{l:2,say:"Put them in a set, so that you can ask for any day in one step.",v:{days:{"&":[4,12,20]}}},{l:5,say:"Day 3 is missing, so a run begins at 4. Count from here.",ran:[3,4,5],v:{day:4,best:0},m:[["m","days",3]]},{l:8,say:"Day 5 is missing. The run from 4 is 1 long.",ran:[7,8],m:[["m","days",5]],k:1},{l:5,say:"Day 11 is missing, so a run begins at 12. Count from here.",ran:[10,4,5],v:{day:12,best:1},m:[["m","days",11]]},{l:8,say:"Day 13 is missing. The run from 12 is 1 long.",ran:[7,8],m:[["m","days",13]],k:2},{l:5,say:"Day 19 is missing, so a run begins at 20. Count from here.",ran:[10,4,5],v:{day:20},m:[["m","days",19]]},{l:8,say:"Day 21 is missing. The run from 20 is 1 long.",ran:[7,8],m:[["m","days",21]],k:3},{l:11,say:"Every day was counted once. The longest run is 1 day.",ran:[10,4,11],ret:1}],count:3,whole:9},{name:"One long run",args:[[7,5,8,6,4]],answer:5,error:null,steps:[{l:1,say:"The same 5 days. This time, count only from the first day of a run.",v:{numbers:[7,5,8,6,4]}},{l:2,say:"Put them in a set, so that you can ask for any day in one step.",v:{days:{"&":[4,5,6,7,8]}}},{l:5,say:"Day 3 is missing, so a run begins at 4. Count from here.",ran:[3,4,5],v:{day:4,best:0},m:[["m","days",3]]},{l:9,say:"Day 5 is there. That makes 2.",ran:[7,8,9],m:[["r","days",5]],k:2},{l:9,say:"Day 6 is there. That makes 3.",ran:[8,9],m:[["r","days",6]],k:3},{l:9,say:"Day 7 is there. That makes 4.",ran:[8,9],m:[["r","days",7]],k:4},{l:9,say:"Day 8 is there. That makes 5.",ran:[8,9],m:[["r","days",8]],k:5},{l:8,say:"Day 9 is missing. The run from 4 is 5 long.",m:[["m","days",9]]},{l:5,say:"Day 4 is there, so 5 is not the first day of its run. It steps aside.",ran:[10,4,5],v:{day:5,best:5},m:[["r","days",4]]},{l:5,say:"Day 5 is there, so 6 is not the first day of its run. It steps aside.",ran:[6,4,5],v:{day:6},m:[["r","days",5]]},{l:5,say:"Day 6 is there, so 7 is not the first day of its run. It steps aside.",ran:[6,4,5],v:{day:7},m:[["r","days",6]]},{l:5,say:"Day 7 is there, so 8 is not the first day of its run. It steps aside.",ran:[6,4,5],v:{day:8},m:[["r","days",7]]},{l:11,say:"Every day was counted once. The longest run is 5 days.",ran:[6,4,11],ret:5}],count:5,whole:13},{name:"Listed twice",args:[[9,8,9,3,8]],answer:2,error:null,steps:[{l:1,say:"The same 5 days. This time, count only from the first day of a run.",v:{numbers:[9,8,9,3,8]}},{l:2,say:"Put them in a set, so that you can ask for any day in one step.",v:{days:{"&":[3,8,9]}}},{l:5,say:"Day 7 is missing, so a run begins at 8. Count from here.",ran:[3,4,5],v:{day:8,best:0},m:[["m","days",7]]},{l:9,say:"Day 9 is there. That makes 2.",ran:[7,8,9],m:[["r","days",9]],k:2},{l:8,say:"Day 10 is missing. The run from 8 is 2 long.",m:[["m","days",10]]},{l:5,say:"Day 8 is there, so 9 is not the first day of its run. It steps aside.",ran:[10,4,5],v:{day:9,best:2},m:[["r","days",8]]},{l:5,say:"Day 2 is missing, so a run begins at 3. Count from here.",ran:[6,4,5],v:{day:3},m:[["m","days",2]]},{l:8,say:"Day 4 is missing. The run from 3 is 1 long.",ran:[7,8],m:[["m","days",4]],k:3},{l:11,say:"Every day was counted once. The longest run is 2 days.",ran:[10,4,11],ret:2}],count:3,whole:9}],d={made:s,code:a,notes:e,counted:n,said:t,stub:r,params:y,source:i,runs:o};export{a as code,n as counted,d as default,s as made,e as notes,y as params,o as runs,t as said,i as source,r as stub};
