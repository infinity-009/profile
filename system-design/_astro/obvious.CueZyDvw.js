const n="560b64f37efa",e=`def still_inside(scans: list[int]) -> int:
    for here in range(len(scans)):
        number = scans[here]
        twin = False
        for other in range(len(scans)):
            if other == here:
                continue
            if scans[other] == number:
                twin = True
                break
        if not twin:
            return number
    return -1`,s=[],t=[3,8],a=[1,3,8,11],o=`def still_inside(scans: list[int]) -> int:
    """SAY"""
    # your code here
`,r=["scans"],i=[{args:[[9,5,12,5,3,9,3]],answer:12,error:null,steps:[{l:1,say:"7 scans, and nothing may be written down. Take each number, and walk through the list to find its twin.",v:{scans:[9,5,12,5,3,9,3]}},{l:3,say:"Take 9. Was it read at another moment too? Begin at the front again.",ran:[2,3],v:{here:0},m:[["r","scans",0]],k:1},{l:8,say:"5 is not 9.",ran:[4,5,6,7,5,6,8],v:{"None if twin else other":1},m:[["r","scans",1]],k:2},{l:8,say:"12 is not 9.",ran:[5,6,8],v:{"None if twin else other":2},m:[["r","scans",2]],k:3},{l:8,say:"5 is not 9.",ran:[5,6,8],v:{"None if twin else other":3},m:[["r","scans",3]],k:4},{l:8,say:"3 is not 9.",ran:[5,6,8],v:{"None if twin else other":4},m:[["r","scans",4]],k:5},{l:8,say:"9 is the twin, so 9 came in and went out.",ran:[5,6,8],v:{"None if twin else other":5},m:[["r","scans",5]],k:6},{l:3,say:"Take 5. Was it read at another moment too? Begin at the front again.",ran:[9,10,11,2,3],v:{here:1,"None if twin else other":null},m:[["r","scans",1]],k:7},{l:8,say:"9 is not 5.",ran:[4,5,6,8],v:{"None if twin else other":0},m:[["r","scans",0]],k:8},{l:8,say:"12 is not 5.",ran:[5,6,7,5,6,8],v:{"None if twin else other":2},m:[["r","scans",2]],k:9},{l:8,say:"5 is the twin, so 5 came in and went out.",ran:[5,6,8],v:{"None if twin else other":3},m:[["r","scans",3]],k:10},{l:3,say:"Take 12. Was it read at another moment too? Begin at the front again.",ran:[9,10,11,2,3],v:{here:2,"None if twin else other":null},m:[["r","scans",2]],k:11},{l:8,say:"9 is not 12.",ran:[4,5,6,8],v:{"None if twin else other":0},m:[["r","scans",0]],k:12},{l:8,say:"5 is not 12.",ran:[5,6,8],v:{"None if twin else other":1},m:[["r","scans",1]],k:13},{l:8,say:"5 is not 12.",ran:[5,6,7,5,6,8],v:{"None if twin else other":3},m:[["r","scans",3]],k:14},{l:8,say:"3 is not 12.",ran:[5,6,8],v:{"None if twin else other":4},m:[["r","scans",4]],k:15},{l:8,say:"9 is not 12.",ran:[5,6,8],v:{"None if twin else other":5},m:[["r","scans",5]],k:16},{l:8,say:"3 is not 12.",ran:[5,6,8],v:{"None if twin else other":6},m:[["r","scans",6]],k:17},{l:11,say:"Nobody else was 12. This one is still inside.",ran:[5,11]}],count:17,whole:19}],l={made:n,code:e,notes:s,counted:t,said:a,stub:o,params:r,runs:i};export{e as code,t as counted,l as default,n as made,s as notes,r as params,i as runs,a as said,o as stub};
