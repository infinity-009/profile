const e="ea8ecdc21800",t=`def turn(top: TreeNode) -> TreeNode:
    riser = top.right
    top.right = riser.left
    riser.left = top
    return riser`,l=[],o=[3,4],r=[1,2,3,4,5],n=`def turn(top: TreeNode) -> TreeNode:
    """SAY"""
    # your code here
`,s=["top"],a=[{args:[[20,10,40,null,null,30,50,null,null,null,60]],answer:[40,20,50,10,30,null,60],error:null,steps:[{l:1,say:"The right side of `20` is too deep. Its child on that side shall go up one level, and `20` down one.",v:{top:{"@":1}},n:{1:["TreeNode",{val:20,left:{"@":2},right:{"@":3}}],2:["TreeNode",{val:10,left:null,right:null}],3:["TreeNode",{val:40,left:{"@":4},right:{"@":5}}],4:["TreeNode",{val:30,left:null,right:null}],5:["TreeNode",{val:50,left:null,right:{"@":6}}],6:["TreeNode",{val:60,left:null,right:null}]}},{l:2,say:"The one that goes up is `40`. Everything on its left lies between 20 and 40.",v:{riser:{"@":3}},m:[["r","@1","right"]]},{l:3,say:"So that part can hang on the right of `20`. This is the first arrow that moves.",n:{1:["TreeNode",{val:20,left:{"@":2},right:{"@":4}}]},m:[["r","@3","left"],["w","@1","right"]],k:1},{l:4,say:"Now the left side of `40` is free, and `20` goes there with all it holds. The second arrow.",n:{3:["TreeNode",{val:40,left:{"@":1},right:{"@":5}}]},m:[["w","@3","left"]],k:2},{l:5,say:"`40` is at the top. From left to right nobody has changed places, so the order holds.",ret:{"@":3}}],count:2,whole:5}],h={made:e,code:t,notes:l,counted:o,said:r,stub:n,params:s,runs:a};export{t as code,o as counted,h as default,e as made,l as notes,s as params,a as runs,r as said,n as stub};
