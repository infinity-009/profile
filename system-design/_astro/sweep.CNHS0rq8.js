const o="d91e7374149a",e=`def most_rooms(bookings: list[list[int]]) -> int:
    events = [(start, 1) for start, end in bookings]
    events += [(end, -1) for start, end in bookings]
    events.sort()
    busy = most = 0
    for time, change in events:
        busy += change
        most = max(most, busy)
    return most`,s=[[4,"Pairs are sorted by the first part, then by the second. At the same hour, −1 comes before 1. So a room is given back before the next guest takes it."]],t=[7],n=[1,7,9],r=`def most_rooms(bookings: list[list[int]]) -> int:
    """SAY"""
    # your code here
`,a=["bookings"],m=[{args:[[[9,12],[10,13],[11,14],[12,15]]],answer:3,error:null,steps:[{l:1,say:"4 bookings for the same kind of room. How many rooms are needed? Do not compare bookings. Sort the moments at which something changes.",v:{bookings:[[9,12],[10,13],[11,14],[12,15]]}},{l:7,say:"At 9 somebody arrives. Now 1 room is taken, more than ever before.",ran:[2,3,4,5,6,7],v:{time:9,busy:1,most:0},k:1},{l:7,say:"At 10 somebody arrives. Now 2 rooms are taken, more than ever before.",ran:[8,6,7],v:{time:10,busy:2,most:1},k:2},{l:7,say:"At 11 somebody arrives. Now 3 rooms are taken, more than ever before.",ran:[8,6,7],v:{time:11,busy:3,most:2},k:3},{l:7,say:"At 12 somebody leaves. Now 2 rooms are taken.",ran:[8,6,7],v:{time:12,busy:2,most:3},k:4},{l:7,say:"At 12 somebody arrives. Now 3 rooms are taken.",ran:[8,6,7],v:{busy:3},k:5},{l:7,say:"At 13 somebody leaves. Now 2 rooms are taken.",ran:[8,6,7],v:{time:13,busy:2},k:6},{l:7,say:"At 14 somebody leaves. Now 1 room is taken.",ran:[8,6,7],v:{time:14,busy:1},k:7},{l:7,say:"At 15 somebody leaves. Now 0 rooms are taken.",ran:[8,6,7],v:{time:15,busy:0},k:8},{l:9,say:"Everybody has left. 3 rooms are enough.",ran:[8,6,9],ret:3}],count:8,whole:10}],i={made:o,code:e,notes:s,counted:t,said:n,stub:r,params:a,runs:m};export{e as code,t as counted,i as default,o as made,s as notes,a as params,m as runs,n as said,r as stub};
