const e="0cfe4174f17f",t=`from math import inf


def best_two(fees: list[int]) -> int:
    first = fees[0]
    best = -inf
    for here in range(1, len(fees)):
        first -= 1
        fee = fees[here]
        total = first + fee
        best = max(best, total)
        first = max(first, fee)
    return best`,s=[[8,"One road farther. Every town behind us loses 1, so their order stays the same. That is why one number is enough."],[10,"First the sum, and only then may this town become the first one. The other way round, a town plays with itself."]],o=[5,9],n=[4,10,12,13],r=`def best_two(fees: list[int]) -> int:
    """SAY"""
    # your code here
`,a=["fees"],h=`from math import inf


#: One walk along the road. Remember the best first town, and what it is worth seen from here.
def best_two(fees: list[int]) -> int:
    #+
    first = fees[0]
    best = -inf
    for here in range(1, len(fees)):
        #= One road farther. Every town behind us loses 1, so their order stays the same. That is why one number is enough.
        first -= 1
        #+
        fee = fees[here]
        #= First the sum, and only then may this town become the first one. The other way round, a town plays with itself.
        #: Town {here} pays {fee}. Seen from here, the best first town is worth {first}. Together {total}{", and that is the best so far." if total > best else f", not better than {best}."}
        total = first + fee
        best = max(best, total)
        #: {f"Now move on. Town {here} pays {fee}, and what is left of the old one is less. So town {here} is the first town from now on." if first == fee and total != 2 * fee else f"Now move on. Town {here} pays {fee}, and {first} is not less than that. So keep the old first town."}
        first = max(first, fee)
    #: The best two evenings bring {returned}. Every town was looked at once.
    return best
`,f=[{args:[[9,2,5,8,1,3,10]],answer:15,error:null,steps:[{l:4,say:"One walk along the road. Remember the best first town, and what it is worth seen from here.",v:{fees:[9,2,5,8,1,3,10]}},{l:10,say:"Town 1 pays 2. Seen from here, the best first town is worth 8. Together 10, and that is the best so far.",ran:[5,6,7,8,9,10],v:{here:1,first:8,fee:2,total:10,best:"−∞"},m:[["r","fees",0],["r","fees",1]],k:2},{l:12,say:"Now move on. Town 1 pays 2, and 8 is not less than that. So keep the old first town.",ran:[11,12],v:{best:10}},{l:10,say:"Town 2 pays 5. Seen from here, the best first town is worth 7. Together 12, and that is the best so far.",ran:[7,8,9,10],v:{here:2,first:7,fee:5,total:12},m:[["r","fees",2]],k:3},{l:12,say:"Now move on. Town 2 pays 5, and 7 is not less than that. So keep the old first town.",ran:[11,12],v:{best:12}},{l:10,say:"Town 3 pays 8. Seen from here, the best first town is worth 6. Together 14, and that is the best so far.",ran:[7,8,9,10],v:{here:3,first:6,fee:8,total:14},m:[["r","fees",3]],k:4},{l:12,say:"Now move on. Town 3 pays 8, and what is left of the old one is less. So town 3 is the first town from now on.",ran:[11,12],v:{first:8,best:14}},{l:10,say:"Town 4 pays 1. Seen from here, the best first town is worth 7. Together 8, not better than 14.",ran:[7,8,9,10],v:{here:4,first:7,fee:1,total:8},m:[["r","fees",4]],k:5},{l:12,say:"Now move on. Town 4 pays 1, and 7 is not less than that. So keep the old first town.",ran:[11,12]},{l:10,say:"Town 5 pays 3. Seen from here, the best first town is worth 6. Together 9, not better than 14.",ran:[7,8,9,10],v:{here:5,first:6,fee:3,total:9},m:[["r","fees",5]],k:6},{l:12,say:"Now move on. Town 5 pays 3, and 6 is not less than that. So keep the old first town.",ran:[11,12]},{l:10,say:"Town 6 pays 10. Seen from here, the best first town is worth 5. Together 15, and that is the best so far.",ran:[7,8,9,10],v:{here:6,first:5,fee:10,total:15},m:[["r","fees",6]],k:7},{l:12,say:"Now move on. Town 6 pays 10, and what is left of the old one is less. So town 6 is the first town from now on.",ran:[11,12],v:{first:10,best:15}},{l:13,say:"The best two evenings bring 15. Every town was looked at once.",ran:[7,13],ret:15}],count:7,whole:14},{name:"The first town stays the best",args:[[9,3,4,2,5]],answer:11,error:null,steps:[{l:4,say:"One walk along the road. Remember the best first town, and what it is worth seen from here.",v:{fees:[9,3,4,2,5]}},{l:10,say:"Town 1 pays 3. Seen from here, the best first town is worth 8. Together 11, and that is the best so far.",ran:[5,6,7,8,9,10],v:{here:1,first:8,fee:3,total:11,best:"−∞"},m:[["r","fees",0],["r","fees",1]],k:2},{l:12,say:"Now move on. Town 1 pays 3, and 8 is not less than that. So keep the old first town.",ran:[11,12],v:{best:11}},{l:10,say:"Town 2 pays 4. Seen from here, the best first town is worth 7. Together 11, not better than 11.",ran:[7,8,9,10],v:{here:2,first:7,fee:4},m:[["r","fees",2]],k:3},{l:12,say:"Now move on. Town 2 pays 4, and 7 is not less than that. So keep the old first town.",ran:[11,12]},{l:10,say:"Town 3 pays 2. Seen from here, the best first town is worth 6. Together 8, not better than 11.",ran:[7,8,9,10],v:{here:3,first:6,fee:2,total:8},m:[["r","fees",3]],k:4},{l:12,say:"Now move on. Town 3 pays 2, and 6 is not less than that. So keep the old first town.",ran:[11,12]},{l:10,say:"Town 4 pays 5. Seen from here, the best first town is worth 5. Together 10, not better than 11.",ran:[7,8,9,10],v:{here:4,first:5,fee:5,total:10},m:[["r","fees",4]],k:5},{l:12,say:"Now move on. Town 4 pays 5, and 5 is not less than that. So keep the old first town.",ran:[11,12]},{l:13,say:"The best two evenings bring 11. Every town was looked at once.",ran:[7,13],ret:11}],count:5,whole:10},{name:"A new first town each time",args:[[2,4,6,8]],answer:13,error:null,steps:[{l:4,say:"One walk along the road. Remember the best first town, and what it is worth seen from here.",v:{fees:[2,4,6,8]}},{l:10,say:"Town 1 pays 4. Seen from here, the best first town is worth 1. Together 5, and that is the best so far.",ran:[5,6,7,8,9,10],v:{here:1,first:1,fee:4,total:5,best:"−∞"},m:[["r","fees",0],["r","fees",1]],k:2},{l:12,say:"Now move on. Town 1 pays 4, and what is left of the old one is less. So town 1 is the first town from now on.",ran:[11,12],v:{first:4,best:5}},{l:10,say:"Town 2 pays 6. Seen from here, the best first town is worth 3. Together 9, and that is the best so far.",ran:[7,8,9,10],v:{here:2,first:3,fee:6,total:9},m:[["r","fees",2]],k:3},{l:12,say:"Now move on. Town 2 pays 6, and what is left of the old one is less. So town 2 is the first town from now on.",ran:[11,12],v:{first:6,best:9}},{l:10,say:"Town 3 pays 8. Seen from here, the best first town is worth 5. Together 13, and that is the best so far.",ran:[7,8,9,10],v:{here:3,first:5,fee:8,total:13},m:[["r","fees",3]],k:4},{l:12,say:"Now move on. Town 3 pays 8, and what is left of the old one is less. So town 3 is the first town from now on.",ran:[11,12],v:{first:8,best:13}},{l:13,say:"The best two evenings bring 13. Every town was looked at once.",ran:[7,13],ret:13}],count:4,whole:8}],i={made:e,code:t,notes:s,counted:o,said:n,stub:r,params:a,source:h,runs:f};export{t as code,o as counted,i as default,e as made,s as notes,a as params,f as runs,n as said,h as source,r as stub};
