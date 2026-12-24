const t="d0790ccb9498",a=`def both_in(ana: int, ben: int) -> list[int]:
    both = ana & ben
    days = []
    while both > 0:
        last = both & -both
        days.append(last)
        both = both & (both - 1)
    return days`,e=[[2,"One step, and all places are compared at once. `&` lets through only what is on in both."],[5,"Only the last 1 stays. In `-both` everything in front of the last 1 is turned round, so that 1 is all they share."],[7,"Switch off the last 1. So the loop jumps from 1 to 1 and never looks at a 0."]],h=[2,5],s=[1,2,4,5,7],n=`def both_in(ana: int, ben: int) -> list[int]:
    """SAY"""
    # your code here
`,o=["ana","ben"],i=`#: Two cards, one for each person, with a hole for every working day. Ana is {ana}, Ben is {ben}. On which days are both in?
def both_in(ana: int, ben: int) -> list[int]:
    #+
    #= One step, and all places are compared at once. \`&\` lets through only what is on in both.
    #: Lay the cards on each other and hold them against the light. It comes through where both have a hole: {ana} & {ben} is {both}.
    both = ana & ben
    days = []
    #no: No light is left. {"They never meet." if not days else f"They meet on {plural(len(days), 'day')}."}
    while both > 0:
        #+
        #= Only the last 1 stays. In \`-both\` everything in front of the last 1 is turned round, so that 1 is all they share.
        #: The last light is at {last}, which is {'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split()[last.bit_length() - 1]}. Write it down.
        last = both & -both
        days.append(last)
        #= Switch off the last 1. So the loop jumps from 1 to 1 and never looks at a 0.
        #: Switch it off: {both + last} & {both + last - 1} is {both}.
        both = both & (both - 1)
    return days
`,r=[{args:[27,58],answer:[2,8,16],error:null,steps:[{l:1,say:"Two cards, one for each person, with a hole for every working day. Ana is 27, Ben is 58. On which days are both in?",v:{ana:27,ben:58}},{l:2,say:"Lay the cards on each other and hold them against the light. It comes through where both have a hole: 27 & 58 is 26.",v:{both:26},k:1},{l:5,say:"The last light is at 2, which is Tuesday. Write it down.",ran:[3,4,5],v:{days:[]},k:2},{l:7,say:"Switch it off: 26 & 25 is 24.",ran:[6,7],v:{both:24,days:[2]}},{l:5,say:"The last light is at 8, which is Thursday. Write it down.",ran:[4,5],k:3},{l:7,say:"Switch it off: 24 & 23 is 16.",ran:[6,7],v:{both:16,days:[2,8]}},{l:5,say:"The last light is at 16, which is Friday. Write it down.",ran:[4,5],k:4},{l:7,say:"Switch it off: 16 & 15 is 0.",ran:[6,7],v:{both:0,days:[2,8,16]}},{l:4,say:"No light is left. They meet on 3 days."}],count:4,whole:9},{name:"They never meet",args:[21,42],answer:[],error:null,steps:[{l:1,say:"Two cards, one for each person, with a hole for every working day. Ana is 21, Ben is 42. On which days are both in?",v:{ana:21,ben:42}},{l:2,say:"Lay the cards on each other and hold them against the light. It comes through where both have a hole: 21 & 42 is 0.",v:{both:0},k:1},{l:4,say:"No light is left. They never meet.",ran:[3,4],v:{days:[]}}],count:1,whole:3},{name:"The same card twice",args:[37,37],answer:[1,4,32],error:null,steps:[{l:1,say:"Two cards, one for each person, with a hole for every working day. Ana is 37, Ben is 37. On which days are both in?",v:{ana:37,ben:37}},{l:2,say:"Lay the cards on each other and hold them against the light. It comes through where both have a hole: 37 & 37 is 37.",v:{both:37},k:1},{l:5,say:"The last light is at 1, which is Monday. Write it down.",ran:[3,4,5],v:{days:[]},k:2},{l:7,say:"Switch it off: 37 & 36 is 36.",ran:[6,7],v:{both:36,days:[1]}},{l:5,say:"The last light is at 4, which is Wednesday. Write it down.",ran:[4,5],k:3},{l:7,say:"Switch it off: 36 & 35 is 32.",ran:[6,7],v:{both:32,days:[1,4]}},{l:5,say:"The last light is at 32, which is Saturday. Write it down.",ran:[4,5],k:4},{l:7,say:"Switch it off: 32 & 31 is 0.",ran:[6,7],v:{both:0,days:[1,4,32]}},{l:4,say:"No light is left. They meet on 3 days."}],count:4,whole:9},{name:"One of them is always there",args:[127,20],answer:[4,16],error:null,steps:[{l:1,say:"Two cards, one for each person, with a hole for every working day. Ana is 127, Ben is 20. On which days are both in?",v:{ana:127,ben:20}},{l:2,say:"Lay the cards on each other and hold them against the light. It comes through where both have a hole: 127 & 20 is 20.",v:{both:20},k:1},{l:5,say:"The last light is at 4, which is Wednesday. Write it down.",ran:[3,4,5],v:{days:[]},k:2},{l:7,say:"Switch it off: 20 & 19 is 16.",ran:[6,7],v:{both:16,days:[4]}},{l:5,say:"The last light is at 16, which is Friday. Write it down.",ran:[4,5],k:3},{l:7,say:"Switch it off: 16 & 15 is 0.",ran:[6,7],v:{both:0,days:[4,16]}},{l:4,say:"No light is left. They meet on 2 days."}],count:3,whole:7}],l={made:t,code:a,notes:e,counted:h,said:s,stub:n,params:o,source:i,runs:r};export{a as code,h as counted,l as default,t as made,e as notes,o as params,r as runs,s as said,i as source,n as stub};
