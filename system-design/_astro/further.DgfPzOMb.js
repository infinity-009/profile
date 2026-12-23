const s="76eeefb511e6",r=`import random


def kth_best(scores: list[int], k: int) -> int:
    row = scores
    first, last = 0, len(row) - 1
    while True:
        pivot = row[random.randint(first, last)]
        left, now, right = first, first, last
        while now <= right:
            if row[now] > pivot:
                row[left], row[now] = row[now], row[left]
                left += 1
                now += 1
            elif row[now] < pivot:
                row[now], row[right] = row[right], row[now]
                right -= 1
            else:
                now += 1
        if k - 1 < left:
            last = left - 1
        elif k - 1 <= right:
            return pivot
        else:
            first = right + 1`,e=[[5,"A second, shorter name for the same list. It is not a copy."]],t=[11],o=[4,9,14,17,19,20,22],a=`def kth_best(scores: list[int], k: int) -> int:
    """SAY"""
    # your code here
`,n=["scores","k"],i=[{args:[[41,67,23,88,52,75,9,60,34],3],answer:67,error:null,steps:[{l:4,say:"The same idea, and this time no new lists. The three groups stay inside `scores`, as the mangoes did in “Three colours in one pass”.",v:{0:0,scores:[41,67,23,88,52,75,9,60,34],"len(scores)":9}},{l:9,say:"Everything from 0 to 8 is still in the race. The pivot is 52.",ran:[5,6,7,8,9],v:{now:0,left:0,right:8,first:0,"right + 1":9,"last + 1":9}},{l:17,say:"41 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[34,67,23,88,52,75,9,60,41],right:7,"right + 1":8},m:[["r","scores",0],["r","scores",0],["r","scores",8],["r","scores",0],["w","scores",0],["w","scores",8]],k:1},{l:17,say:"34 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[60,67,23,88,52,75,9,34,41],right:6,"right + 1":7},m:[["r","scores",0],["r","scores",0],["r","scores",7],["r","scores",0],["w","scores",0],["w","scores",7]],k:2},{l:14,say:"60 is bigger. Swap it to the left part.",ran:[10,11,12,13,14],v:{now:1,left:1},m:[["r","scores",0],["r","scores",0],["r","scores",0],["w","scores",0],["w","scores",0]],k:3},{l:14,say:"67 is bigger. Swap it to the left part.",ran:[10,11,12,13,14],v:{now:2,left:2},m:[["r","scores",1],["r","scores",1],["r","scores",1],["w","scores",1],["w","scores",1]],k:4},{l:17,say:"23 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[60,67,9,88,52,75,23,34,41],right:5,"right + 1":6},m:[["r","scores",2],["r","scores",2],["r","scores",6],["r","scores",2],["w","scores",2],["w","scores",6]],k:5},{l:17,say:"9 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[60,67,75,88,52,9,23,34,41],right:4,"right + 1":5},m:[["r","scores",2],["r","scores",2],["r","scores",5],["r","scores",2],["w","scores",2],["w","scores",5]],k:6},{l:14,say:"75 is bigger. Swap it to the left part.",ran:[10,11,12,13,14],v:{now:3,left:3},m:[["r","scores",2],["r","scores",2],["r","scores",2],["w","scores",2],["w","scores",2]],k:7},{l:14,say:"88 is bigger. Swap it to the left part.",ran:[10,11,12,13,14],v:{now:4,left:4},m:[["r","scores",3],["r","scores",3],["r","scores",3],["w","scores",3],["w","scores",3]],k:8},{l:19,say:"52 is as big as the pivot. It stays.",ran:[10,11,15,19],v:{now:5},m:[["r","scores",4],["r","scores",4]],k:9},{l:20,say:"Place 3 is in the left part. Go on there, and do not touch the rest again.",ran:[10,20]},{l:9,say:"Everything from 0 to 3 is still in the race. The pivot is 75.",ran:[21,7,8,9],v:{now:0,left:0,right:3,"right + 1":4,"last + 1":4}},{l:17,say:"60 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[88,67,75,60,52,9,23,34,41],right:2,"right + 1":3},m:[["r","scores",0],["r","scores",0],["r","scores",3],["r","scores",0],["w","scores",0],["w","scores",3]],k:10},{l:14,say:"88 is bigger. Swap it to the left part.",ran:[10,11,12,13,14],v:{now:1,left:1},m:[["r","scores",0],["r","scores",0],["r","scores",0],["w","scores",0],["w","scores",0]],k:11},{l:17,say:"67 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{scores:[88,75,67,60,52,9,23,34,41],right:1,"right + 1":2},m:[["r","scores",1],["r","scores",1],["r","scores",2],["r","scores",1],["w","scores",1],["w","scores",2]],k:12},{l:19,say:"75 is as big as the pivot. It stays.",ran:[10,11,15,19],v:{now:2},m:[["r","scores",1],["r","scores",1]],k:13},{l:22,say:"Place 3 is in the right part. Go on there. `k` need not change, because nobody has left the list.",ran:[10,20,22]},{l:9,say:"Everything from 2 to 3 is still in the race. The pivot is 67.",ran:[25,7,8,9],v:{left:2,right:3,first:2,"right + 1":4}},{l:19,say:"67 is as big as the pivot. It stays.",ran:[10,11,15,19],v:{now:3},m:[["r","scores",2],["r","scores",2]],k:14},{l:17,say:"60 is smaller. Swap it to the right part. A new one came back, so `now` stays.",ran:[10,11,15,16,17],v:{right:2,"right + 1":3},m:[["r","scores",3],["r","scores",3],["r","scores",3],["r","scores",3],["w","scores",3],["w","scores",3]],k:15},{l:22,say:"Place 3 is in the middle part. The answer is 67.",ran:[10,20,22]}],count:15,whole:22}],c={made:s,code:r,notes:e,counted:t,said:o,stub:a,params:n,runs:i};export{r as code,t as counted,c as default,s as made,e as notes,n as params,i as runs,o as said,a as stub};
