const s="d230fc6b9c4f",t=`def in_a_row(words: list[str], letters: str) -> list[str]:
    low, high = 0, len(words)
    while low < high:
        middle = (low + high) // 2
        if words[middle] < letters:
            low = middle + 1
        else:
            high = middle
    last = low
    while last < len(words) and words[last].startswith(letters):
        last += 1
    return words[low:last]`,r=[],e=[5,11],o=[1,5,11,12],a=`def in_a_row(words: list[str], letters: str) -> list[str]:
    """SAY"""
    # your code here
`,n=["words","letters"],i=[{args:[["lamp","sand","star","stare","stay","sun","tap"],"sta"],answer:["star","stare","stay"],error:null,steps:[{l:1,say:"The words are in order, so those that begin with `sta` stand side by side. Where is the first of them?",v:{words:["lamp","sand","star","stare","stay","sun","tap"]}},{l:5,say:"`stare` does not come before `sta`. So the first one is here or further left.",ran:[2,3,4,5],v:{low:0,high:7},m:[["r","words",3]],k:1},{l:5,say:"`sand` comes before `sta` in a dictionary. It is out, and so is everything on its left.",ran:[8,3,4,5],v:{high:3},m:[["r","words",1]],k:2},{l:5,say:"`star` does not come before `sta`. So the first one is here or further left.",ran:[6,3,4,5],v:{low:2},m:[["r","words",2]],k:3},{l:11,say:"`star` begins with `sta`. Look at its neighbour.",ran:[8,3,9,10,11],v:{high:2,last:3},m:[["r","words",2]],k:4},{l:11,say:"`stare` begins with `sta`. Look at its neighbour.",ran:[10,11],v:{last:4},m:[["r","words",3]],k:5},{l:11,say:"`stay` begins with `sta`. Look at its neighbour.",ran:[10,11],v:{last:5},m:[["r","words",4]],k:6},{l:12,say:"Here the row ends. Found: `star`, `stare` and `stay`.",ran:[10,12],m:[["r","words",5],["r","words",{":":[2,5]}]],ret:["star","stare","stay"]}],count:6,whole:8}],l={made:s,code:t,notes:r,counted:e,said:o,stub:a,params:n,runs:i};export{t as code,e as counted,l as default,s as made,r as notes,n as params,i as runs,o as said,a as stub};
