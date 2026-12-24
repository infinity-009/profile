const e="38de01e1a0fc",a=`def make_heap(heap: list[int]) -> list[int]:
    for start in range(len(heap) // 2 - 1, -1, -1):
        place = start
        while 2 * place + 1 < len(heap):
            child, other = 2 * place + 1, 2 * place + 2
            if other < len(heap) and heap[other] < heap[child]:
                child = other
            if heap[place] <= heap[child]:
                break
            heap[place], heap[child] = heap[child], heap[place]
            place = child
    return heap`,h=[[2,"Everybody behind this place has nobody below. That is half of them, and they need no work at all."]],n=[6,8],p=[1,8,11,12],t=`def make_heap(heap: list[int]) -> list[int]:
    """SAY"""
    # your code here
`,o=["heap"],r=[{args:[[20,50,60,30,40,70,10]],answer:[10,30,20,50,40,70,60],error:null,steps:[{l:1,say:"7 planes in any order. Must they climb one by one? No. Let them sink, and begin with the last one that has somebody below it.",v:{heap:[20,50,60,30,40,70,10]}},{l:11,say:"10 comes up, and 60 sinks to place 6.",ran:[2,3,4,5,6,7,8,10,11],v:{heap:[20,50,10,30,40,70,60]},m:[["r","heap",6],["r","heap",5],["r","heap",2],["r","heap",6],["r","heap",6],["r","heap",2],["w","heap",2],["w","heap",6]],k:2},{l:11,say:"30 comes up, and 50 sinks to place 3.",ran:[4,2,3,4,5,6,8,10,11],v:{heap:[20,30,10,50,40,70,60]},m:[["r","heap",4],["r","heap",3],["r","heap",1],["r","heap",3],["r","heap",3],["r","heap",1],["w","heap",1],["w","heap",3]],k:4},{l:11,say:"10 comes up, and 20 sinks to place 2.",ran:[4,2,3,4,5,6,7,8,10,11],v:{heap:[10,30,20,50,40,70,60]},m:[["r","heap",2],["r","heap",1],["r","heap",0],["r","heap",2],["r","heap",2],["r","heap",0],["w","heap",0],["w","heap",2]],k:6},{l:8,say:"Place 2: 20 is not more than 60, the better one below. It stays.",ran:[4,5,6,7,8],m:[["r","heap",6],["r","heap",5],["r","heap",2],["r","heap",6]],k:8},{l:12,say:"Now nobody stands above a better one. 10 is on top.",ran:[9,2,12],ret:[10,30,20,50,40,70,60]}],count:8,whole:6}],s={made:e,code:a,notes:h,counted:n,said:p,stub:t,params:o,runs:r};export{a as code,n as counted,s as default,e as made,h as notes,o as params,r as runs,p as said,t as stub};
