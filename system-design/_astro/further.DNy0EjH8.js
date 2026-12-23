const e="3f8d0bcdefe2",s=`from collections import Counter


def shortest_clip(film: str, need: str) -> str:
    room = Counter(need)
    missing = len(need)
    left = 0
    best = None
    for right, minute in enumerate(film):
        if room[minute] > 0:
            missing -= 1
        room[minute] -= 1
        while missing == 0:
            size = right - left + 1
            if not best or size < best[1]:
                best = (left, size)
            room[film[left]] += 1
            if room[film[left]] > 0:
                missing += 1
            left += 1
    return film[best[0]:best[0] + best[1]] if best else ''`,t=[[5,"How many more of each letter the clip could use. Below zero means that it has some to spare."],[10,"Only a letter that finds an empty place makes the number smaller."],[18,"A letter that was to spare leaves no hole. Only one that the clip needed does."]],l=[12,17],n=[4,12,20,21],i=`def shortest_clip(film: str, need: str) -> str:
    """SAY"""
    # your code here
`,m=["film","need"],a=[{args:["dlbdbdhdh","ddh"],answer:"dhd",error:null,steps:[{l:4,say:"The same two handles. This time one number says how many places on the list are empty.",v:{film:"dlbdbdhdh",need:"ddh"}},{l:12,say:"`d` comes in and fills a place. 2 places are empty.",ran:[5,6,7,8,9,10,11,12],v:{left:0,right:0,missing:2,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"none yet"},m:[["r","film",0]],k:1},{l:12,say:"`l` comes in. 2 places are empty.",ran:[13,9,10,12],v:{right:1},m:[["r","film",1]],k:2},{l:12,say:"`b` comes in. 2 places are empty.",ran:[13,9,10,12],v:{right:2},m:[["r","film",2]],k:3},{l:12,say:"`d` comes in and fills a place. 1 place is empty.",ran:[13,9,10,11,12],v:{right:3,missing:1},m:[["r","film",3]],k:4},{l:12,say:"`b` comes in. 1 place is empty.",ran:[13,9,10,12],v:{right:4},m:[["r","film",4]],k:5},{l:12,say:"`d` comes in. 1 place is empty.",ran:[13,9,10,12],v:{right:5},m:[["r","film",5]],k:6},{l:12,say:"`h` comes in and fills a place. 0 places are empty.",ran:[13,9,10,11,12],v:{right:6,missing:0},m:[["r","film",6]],k:7},{l:20,say:"`dlbdbdh` was complete. Its first `d` goes out, and nobody misses it.",ran:[13,14,15,16,17,18,20],v:{left:1,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"dlbdbdh"},m:[["r","film",0],["r","film",0]],k:8},{l:20,say:"`lbdbdh` was complete. Its first `l` goes out, and nobody misses it.",ran:[13,14,15,16,17,18,20],v:{left:2,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"lbdbdh"},m:[["r","film",1],["r","film",1]],k:9},{l:20,say:"`bdbdh` was complete. Its first `b` goes out, and nobody misses it.",ran:[13,14,15,16,17,18,20],v:{left:3,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"bdbdh"},m:[["r","film",2],["r","film",2]],k:10},{l:20,say:"`dbdh` was complete. Its first `d` goes out, and leaves a place empty.",ran:[13,14,15,16,17,18,19,20],v:{left:4,missing:1,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"dbdh"},m:[["r","film",3],["r","film",3]],k:11},{l:12,say:"`d` comes in and fills a place. 0 places are empty.",ran:[13,9,10,11,12],v:{right:7,missing:0},m:[["r","film",7]],k:12},{l:20,say:"`bdhd` was complete. Its first `b` goes out, and nobody misses it.",ran:[13,14,15,17,18,20],v:{left:5},m:[["r","film",4],["r","film",4]],k:13},{l:20,say:"`dhd` was complete. Its first `d` goes out, and leaves a place empty.",ran:[13,14,15,16,17,18,19,20],v:{left:6,missing:1,"film[best[0]:best[0] + best[1]] if best else 'none yet'":"dhd"},m:[["r","film",5],["r","film",5]],k:14},{l:12,say:"`h` comes in. 1 place is empty.",ran:[13,9,10,12],v:{right:8},m:[["r","film",8]],k:15},{l:21,say:"The same clip, `dhd`, and no counts were ever compared.",ran:[13,9,21],m:[["r","film",{":":[5,8]}]],ret:"dhd"}],count:15,whole:17}],r={made:e,code:s,notes:t,counted:l,said:n,stub:i,params:m,runs:a};export{s as code,l as counted,r as default,e as made,t as notes,m as params,a as runs,n as said,i as stub};
