const n="a78b6fefc36d",a=`def both_in(ana: int, ben: int) -> list[int]:
    days = []
    for k in range(7):
        day = 2 ** k
        ana_in = ana // day % 2 == 1
        ben_in = ben // day % 2 == 1
        if ana_in and ben_in:
            days.append(day)
    return days`,s=[],e=[7],o=[1,7,9],d=`def both_in(ana: int, ben: int) -> list[int]:
    """SAY"""
    # your code here
`,i=["ana","ben"],t=[{args:[27,58],answer:[2,8,16],error:null,steps:[{l:1,say:"Two cards, one for each person. Ana is 27, Ben is 58. Go through the week, one day after another.",v:{ana:27,ben:58}},{l:7,say:"Monday is 1. Only Ana is in.",ran:[2,3,4,5,6,7],v:{day:1,days:[]},k:1},{l:7,say:"Tuesday is 2. Both are in, so write it down.",ran:[3,4,5,6,7],v:{day:2},k:2},{l:7,say:"Wednesday is 4. Nobody is in.",ran:[8,3,4,5,6,7],v:{day:4,days:[2]},k:3},{l:7,say:"Thursday is 8. Both are in, so write it down.",ran:[3,4,5,6,7],v:{day:8},k:4},{l:7,say:"Friday is 16. Both are in, so write it down.",ran:[8,3,4,5,6,7],v:{day:16,days:[2,8]},k:5},{l:7,say:"Saturday is 32. Only Ben is in.",ran:[8,3,4,5,6,7],v:{day:32,days:[2,8,16]},k:6},{l:7,say:"Sunday is 64. Nobody is in.",ran:[3,4,5,6,7],v:{day:64},k:7},{l:9,say:"Seven days, seven looks. They meet on 3 days.",ran:[3,9],ret:[2,8,16]}],count:7,whole:9}],y={made:n,code:a,notes:s,counted:e,said:o,stub:d,params:i,runs:t};export{a as code,e as counted,y as default,n as made,s as notes,i as params,t as runs,o as said,d as stub};
