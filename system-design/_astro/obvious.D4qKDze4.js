const t="a048d38b3c65",e=`from collections import deque


def find(root: TreeNode | None, target: int) -> bool:
    waiting = deque([root] if root else [])
    while waiting:
        node = waiting.popleft()
        if node.val == target:
            return True
        if node.left:
            waiting.append(node.left)
        if node.right:
            waiting.append(node.right)
    return False`,o=[],r=[8],n=[4,8],l=`def find(root: TreeNode | None, target: int) -> bool:
    """SAY"""
    # your code here
`,a=["root","target"],i=[{args:[[50,24,73,11,38,61,90,null,null,31,45],45],answer:!0,error:null,steps:[{l:4,say:"Is 45 in the tree? Begin at the top and go through it row by row, until 45 turns up.",v:{target:45},n:{1:["TreeNode",{val:50,left:{"@":2},right:{"@":3}}],2:["TreeNode",{val:24,left:{"@":4},right:{"@":5}}],3:["TreeNode",{val:73,left:{"@":6},right:{"@":7}}],4:["TreeNode",{val:11,left:null,right:null}],5:["TreeNode",{val:38,left:{"@":8},right:{"@":9}}],6:["TreeNode",{val:61,left:null,right:null}],7:["TreeNode",{val:90,left:null,right:null}],8:["TreeNode",{val:31,left:null,right:null}],9:["TreeNode",{val:45,left:null,right:null}]}},{l:8,say:"Look at `50`. That is not 45. Its children go to the back of the queue.",ran:[5,6,7,8],v:{node:{"@":1}},m:[["r","@1","val"]],k:1},{l:8,say:"Look at `24`. That is not 45. Its children go to the back of the queue.",ran:[10,11,12,13,6,7,8],v:{node:{"@":2}},m:[["r","@1","left"],["r","@1","left"],["r","@1","right"],["r","@1","right"],["r","@2","val"]],k:2},{l:8,say:"Look at `73`. That is not 45. Its children go to the back of the queue.",ran:[10,11,12,13,6,7,8],v:{node:{"@":3}},m:[["r","@2","left"],["r","@2","left"],["r","@2","right"],["r","@2","right"],["r","@3","val"]],k:3},{l:8,say:"Look at `11`. That is not 45. Nothing hangs below it.",ran:[10,11,12,13,6,7,8],v:{node:{"@":4}},m:[["r","@3","left"],["r","@3","left"],["r","@3","right"],["r","@3","right"],["r","@4","val"]],k:4},{l:8,say:"Look at `38`. That is not 45. Its children go to the back of the queue.",ran:[10,12,6,7,8],v:{node:{"@":5}},m:[["r","@4","left"],["r","@4","right"],["r","@5","val"]],k:5},{l:8,say:"Look at `61`. That is not 45. Nothing hangs below it.",ran:[10,11,12,13,6,7,8],v:{node:{"@":6}},m:[["r","@5","left"],["r","@5","left"],["r","@5","right"],["r","@5","right"],["r","@6","val"]],k:6},{l:8,say:"Look at `90`. That is not 45. Nothing hangs below it.",ran:[10,12,6,7,8],v:{node:{"@":7}},m:[["r","@6","left"],["r","@6","right"],["r","@7","val"]],k:7},{l:8,say:"Look at `31`. That is not 45. Nothing hangs below it.",ran:[10,12,6,7,8],v:{node:{"@":8}},m:[["r","@7","left"],["r","@7","right"],["r","@8","val"]],k:8},{l:8,say:"Look at `45`. That is it, after all the others.",ran:[10,12,6,7,8],v:{node:{"@":9}},m:[["r","@8","left"],["r","@8","right"],["r","@9","val"]],k:9}],count:9,whole:10}],h={made:t,code:e,notes:o,counted:r,said:n,stub:l,params:a,runs:i};export{e as code,r as counted,h as default,t as made,o as notes,a as params,i as runs,n as said,l as stub};
