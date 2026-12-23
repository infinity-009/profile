const e="ee5a9337409f",t=`def can_sail(weights: list[int]) -> bool:
    total = sum(weights)
    if total % 2 == 1:
        return False
    half = total // 2
    can = 1
    for weight in weights:
        can |= can << weight
    return can >> half & 1 == 1`,o=[],s=[8],l=[1,6,8,9],a=`def can_sail(weights: list[int]) -> bool:
    """SAY"""
    # your code here
`,n=["weights"],h=[{args:[[7,4,3,1,3]],answer:!1,error:null,steps:[{l:1,say:"The same lorries. This time the whole row is one whole number, and each box is one of its switches.",v:{weights:[7,4,3,1,3],"globals().get('half')":null,"globals().get('can')":null,"globals().get('lane')":null}},{l:6,say:"The number 1 has only switch 0 on: the lane can weigh 0.",ran:[2,3,5,6],v:{"globals().get('half')":9,"globals().get('can')":1}},{l:8,say:"Push the whole row 7 places to the right, and keep the old row too. Every weight grows by 7, all in one step.",ran:[7,8],v:{"globals().get('can')":129},m:[["r","weights",0]],k:1},{l:8,say:"Push the whole row 4 places to the right, and keep the old row too. Every weight grows by 4, all in one step.",ran:[7,8],v:{"globals().get('can')":2193},m:[["r","weights",1]],k:2},{l:8,say:"Push the whole row 3 places to the right, and keep the old row too. Every weight grows by 3, all in one step.",ran:[7,8],v:{"globals().get('can')":19609},m:[["r","weights",2]],k:3},{l:8,say:"Push the whole row 1 place to the right, and keep the old row too. Every weight grows by 1, all in one step.",ran:[7,8],v:{"globals().get('can')":56763},m:[["r","weights",3]],k:4},{l:8,say:"Push the whole row 3 places to the right, and keep the old row too. Every weight grows by 3, all in one step.",ran:[7,8],v:{"globals().get('can')":458235},m:[["r","weights",4]],k:5},{l:9,say:"Switch 9 is off. 9 cannot be made.",ran:[7,9],ret:!1}],count:5,whole:8}],r={made:e,code:t,notes:o,counted:s,said:l,stub:a,params:n,runs:h};export{t as code,s as counted,r as default,e as made,o as notes,n as params,h as runs,l as said,a as stub};
