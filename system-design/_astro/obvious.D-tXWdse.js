const e="0f808ffa7e98",r=`def insert(head: ListNode | None, value: int) -> list[int]:
    row = []
    while head:
        row.append(head.val)
        head = head.next
    here = len(row)
    row.append(None)
    while here > 0 and row[here - 1] > value:
        row[here] = row[here - 1]
        here -= 1
    row[here] = value
    return row`,o=[],n=[4,9,11],a=[1,7,8,9,11],t=`def insert(head: ListNode | None, value: int) -> list[int]:
    """SAY"""
    # your code here
`,l=["head","value"],s=[{args:[[7,12,18,31,44],15],answer:[7,12,15,18,31,44],error:null,steps:[{l:1,say:"Put 15 in where it belongs. In a row of numbered places this time, so copy the numbers first.",n:{1:["ListNode",{val:7,next:{"@":2}}],2:["ListNode",{val:12,next:{"@":3}}],3:["ListNode",{val:18,next:{"@":4}}],4:["ListNode",{val:31,next:{"@":5}}],5:["ListNode",{val:44,next:null}]}},{l:7,say:"5 numbers copied, one beside the other. Behind the last one, a place is free.",ran:[2,3,4,5,3,4,5,3,4,5,3,4,5,3,4,5,3,6,7],v:{row:[7,12,18,31,44,null],here:5},n:{1:null,2:null,3:null,4:null,5:null},m:[["r","@1","val"],["r","@1","next"],["r","@2","val"],["r","@2","next"],["r","@3","val"],["r","@3","next"],["r","@4","val"],["r","@4","next"],["r","@5","val"],["r","@5","next"]],k:5},{l:9,say:"44 is larger than 15. It has to move over, from place 4 to place 5.",ran:[8,9],v:{row:[7,12,18,31,44,44]},m:[["r","row",4],["r","row",4],["w","row",5]],k:6},{l:9,say:"31 is larger than 15. It has to move over, from place 3 to place 4.",ran:[10,8,9],v:{row:[7,12,18,31,31,44],here:4},m:[["r","row",3],["r","row",3],["w","row",4]],k:7},{l:9,say:"18 is larger than 15. It has to move over, from place 2 to place 3.",ran:[10,8,9],v:{row:[7,12,18,18,31,44],here:3},m:[["r","row",2],["r","row",2],["w","row",3]],k:8},{l:8,say:"12 is not larger than 15. So place 2 is the right one, and it is free now.",ran:[10,8],v:{here:2},m:[["r","row",1]]},{l:11,say:"Write 15 into place 2. To make room for it, 3 numbers had to move.",v:{row:[7,12,15,18,31,44]},m:[["w","row",2]],k:9}],count:9,whole:7}],h={made:e,code:r,notes:o,counted:n,said:a,stub:t,params:l,runs:s};export{r as code,n as counted,h as default,e as made,o as notes,l as params,s as runs,a as said,t as stub};
