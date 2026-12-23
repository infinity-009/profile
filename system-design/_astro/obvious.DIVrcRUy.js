const e="d9e8f6ae108a",n=`def add(a: ListNode | None,
        b: ListNode | None) -> ListNode | None:
    x = whole(a)
    y = whole(b)
    total = x + y
    first = last = ListNode(total % 10)
    while total > 9:
        total //= 10
        last.next = ListNode(total % 10)
        last = last.next
    return first


def whole(chain: ListNode | None) -> int:
    number = size = 0
    while chain:
        number += chain.val * 10 ** size
        size += 1
        chain = chain.next
    return number`,t=[],a=[6,9,17],s=[1,5,6,9,11,17],l=`def add(a: ListNode | None,
        b: ListNode | None) -> ListNode | None:
    """SAY"""
    # your code here
`,o=["a","b"],i=[{args:[[7,4,9],[5,8]],answer:[2,3,0,1],error:null,calls:[{label:"add(7, 5)",born:0,done:11,ret:{"@":6},node:1,f:"add"},{label:"whole(7)",born:1,up:0,done:4,ret:947,node:1,f:"whole"},{label:"whole(5)",born:4,up:0,done:6,ret:85,node:2,f:"whole"}],steps:[{l:1,say:"Put each number together, add the two, and take the sum apart again.",v:{a:{"@":1},b:{"@":2}},n:{1:["ListNode",{val:7,next:{"@":3}}],2:["ListNode",{val:5,next:{"@":4}}],3:["ListNode",{val:4,next:{"@":5}}],4:["ListNode",{val:8,next:null}],5:["ListNode",{val:9,next:null}]}},{l:17,say:"7 arrives first. The number is 7.",ran:[14,15,16,17],v:{chain:{"@":1},number:7},m:[["r","@1","val"]],c:1,k:1},{l:17,say:"4 arrives and goes in front. The whole number is written again: 47.",ran:[18,19,16,17],v:{chain:{"@":3},number:47},m:[["r","@1","next"],["r","@3","val"]],c:1,k:3},{l:17,say:"9 arrives and goes in front. The whole number is written again: 947.",ran:[18,19,16,17],v:{chain:{"@":5},number:947},m:[["r","@3","next"],["r","@5","val"]],c:1,k:6},{l:17,say:"5 arrives first. The number is 5.",ran:[18,19,16,20,3,14,15,16,17],v:{chain:{"@":2},number:5},m:[["r","@5","next"],["r","@2","val"]],c:2,k:7},{l:17,say:"8 arrives and goes in front. The whole number is written again: 85.",ran:[18,19,16,17],v:{chain:{"@":4},number:85},m:[["r","@2","next"],["r","@4","val"]],c:2,k:9},{l:5,say:"947 + 85 is 1,032. But the answer must be single digits, so take it apart again.",ran:[18,19,16,20,4,5],v:{total:1032},gone:["chain","number"],m:[["r","@4","next"]]},{l:6,say:"The last digit goes first: 2.",v:{first:{"@":6}},n:{6:["ListNode",{val:2,next:null}]},k:10},{l:9,say:"103 is left. Its last digit is 3.",ran:[7,8,9],v:{total:103},n:{6:["ListNode",{val:2,next:{"@":7}}],7:["ListNode",{val:3,next:null}]},m:[["w","@6","next"]],k:11},{l:9,say:"10 is left. Its last digit is 0.",ran:[10,7,8,9],v:{total:10},n:{7:["ListNode",{val:3,next:{"@":8}}],8:["ListNode",{val:0,next:null}]},m:[["r","@6","next"],["w","@7","next"]],k:12},{l:9,say:"1 is left. Its last digit is 1.",ran:[10,7,8,9],v:{total:1},n:{8:["ListNode",{val:0,next:{"@":9}}],9:["ListNode",{val:1,next:null}]},m:[["r","@7","next"],["w","@8","next"]],k:13},{l:11,say:"The sum leaves as 2, 3, 0 and 1.",ran:[10,7,11],m:[["r","@8","next"]],ret:{"@":6}}],count:13,whole:12}],r={made:e,code:n,notes:t,counted:a,said:s,stub:l,params:o,runs:i};export{n as code,a as counted,r as default,e as made,t as notes,o as params,i as runs,s as said,l as stub};
