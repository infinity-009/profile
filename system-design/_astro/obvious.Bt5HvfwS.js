const s="948ab715f289",t=`from collections import Counter


def most_wanted(votes: str, k: int) -> list[str]:
    counts = Counter(votes)
    rest = list(counts)
    best = []
    for _ in range(k):
        top = rest[0]
        for wish in rest:
            if counts[wish] > counts[top]:
                top = wish
        best.append(top)
        rest.remove(top)
    return best`,n=[],o=[11],r=[4,5,11,14],a=`def most_wanted(votes: str, k: int) -> list[str]:
    """SAY"""
    # your code here
`,e=["votes","k"],h=[{args:["bdrdsdrkdsrd",3],answer:["d","r","s"],error:null,steps:[{l:4,say:"12 votes. Which 3 wishes have the most? Count them first.",v:{votes:"bdrdsdrkdsrd","len(votes)":12}},{l:5,say:"Counted in one go. Now find the 3 highest.",v:{counts:{"%":[["b",1],["d",5],["r",3],["s",2],["k",1]]}}},{l:11,say:"Begin with `b`, which has 1.",ran:[6,7,8,9,10,11],v:{best:[],wish:"b",top:"b"},m:[["r","counts","b"],["r","counts","b"]],k:1},{l:11,say:"`d` has 5, more than `b`. So `d` takes the lead.",ran:[10,11],v:{wish:"d"},m:[["r","counts","d"],["r","counts","b"]],k:2},{l:11,say:"`r` has 3, no more than `d`.",ran:[12,10,11],v:{wish:"r",top:"d"},m:[["r","counts","r"],["r","counts","d"]],k:3},{l:11,say:"`s` has 2, no more than `d`.",ran:[10,11],v:{wish:"s"},m:[["r","counts","s"],["r","counts","d"]],k:4},{l:11,say:"`k` has 1, no more than `d`.",ran:[10,11],v:{wish:"k"},m:[["r","counts","k"],["r","counts","d"]],k:5},{l:14,say:"`d` is the highest. Take it out, and ask all the others again.",ran:[10,13,14],v:{best:["d"]}},{l:11,say:"Begin with `b`, which has 1.",ran:[8,9,10,11],v:{wish:"b",top:"b"},m:[["r","counts","b"],["r","counts","b"]],k:6},{l:11,say:"`r` has 3, more than `b`. So `r` takes the lead.",ran:[10,11],v:{wish:"r"},m:[["r","counts","r"],["r","counts","b"]],k:7},{l:11,say:"`s` has 2, no more than `r`.",ran:[12,10,11],v:{wish:"s",top:"r"},m:[["r","counts","s"],["r","counts","r"]],k:8},{l:11,say:"`k` has 1, no more than `r`.",ran:[10,11],v:{wish:"k"},m:[["r","counts","k"],["r","counts","r"]],k:9},{l:14,say:"`r` is the highest. Take it out, and ask all the others again.",ran:[10,13,14],v:{best:["d","r"]}},{l:11,say:"Begin with `b`, which has 1.",ran:[8,9,10,11],v:{wish:"b",top:"b"},m:[["r","counts","b"],["r","counts","b"]],k:10},{l:11,say:"`s` has 2, more than `b`. So `s` takes the lead.",ran:[10,11],v:{wish:"s"},m:[["r","counts","s"],["r","counts","b"]],k:11},{l:11,say:"`k` has 1, no more than `s`.",ran:[12,10,11],v:{wish:"k",top:"s"},m:[["r","counts","k"],["r","counts","s"]],k:12},{l:14,say:"`s` is the highest. Take it out. That makes 3.",ran:[10,13,14],v:{best:["d","r","s"]}}],count:12,whole:17}],i={made:s,code:t,notes:n,counted:o,said:r,stub:a,params:e,runs:h};export{t as code,o as counted,i as default,s as made,n as notes,e as params,h as runs,r as said,a as stub};
