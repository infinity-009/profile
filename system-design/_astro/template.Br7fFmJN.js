const e="d438d20d974e",t=`from collections import deque


def who_goes_next(events: str) -> list[str]:
    lift = []
    bus = deque()
    from_lift, from_bus = '', ''
    for event in events:
        if event != '-':
            lift.append(event)
            bus.append(event)
        elif lift:
            from_lift += lift.pop()
            from_bus += bus.popleft()
    return [from_lift, from_bus]`,s=[[5,"A pile. Only the end of the list is ever touched, and there every step is quick. In an interview, call it a stack."],[6,"A line. A list would be slow here: when its first item leaves, all the others have to move up. In an interview, call it a queue."],[12,"Ask first. Taking from an empty pile or an empty line is an error."],[13,"`pop` takes from the end: whoever came last."],[14,"`popleft` takes from the front: whoever has waited longest."]],o=[13,14],n=[4,11,13,14,15],a=`def who_goes_next(events: str) -> list[str]:
    """SAY"""
    # your code here
`,r=["events"],l=`from collections import deque


#: The same people come to a narrow lift and to a bus stop. At every dash, one of them may leave.
def who_goes_next(events: str) -> list[str]:
    #= A pile. Only the end of the list is ever touched, and there every step is quick. In an interview, call it a stack.
    lift = []
    #= A line. A list would be slow here: when its first item leaves, all the others have to move up. In an interview, call it a queue.
    bus = deque()
    from_lift, from_bus = '', ''
    for event in events:
        if event != '-':
            lift.append(event)
            #: \`{event}\` comes{", and stands behind the others at both" if len(lift) > 1 and len(bus) > 1 else ". Nobody else is there" if len(lift) == 1 else ""}.
            bus.append(event)
        #= Ask first. Taking from an empty pile or an empty line is an error.
        elif lift:
            #= \`pop\` takes from the end: whoever came last.
            #: The door of the lift opens. \`{from_lift[-1]}\` stands right beside it and gets out: {"nobody came later" if len(lift) else "the last one left"}.
            #+
            from_lift += lift.pop()
            #= \`popleft\` takes from the front: whoever has waited longest.
            #: A bus comes. \`{from_bus[-1]}\` is in front and gets on: {"nobody has waited longer" if len(bus) else "the last one left"}.
            #+
            from_bus += bus.popleft()
    #: {f"Out of the lift: {listed(from_lift)}. Onto the bus: {listed(from_bus)}, exactly as they came." if from_lift else "Nobody has left yet."}
    return [from_lift, from_bus]
`,i=[{args:["AB-CD--E--"],answer:["BDCEA","ABCDE"],error:null,steps:[{l:4,say:"The same people come to a narrow lift and to a bus stop. At every dash, one of them may leave.",v:{events:"AB-CD--E--"}},{l:11,say:"`A` comes. Nobody else is there.",ran:[5,6,7,8,9,10,11],v:{lift:["A"],bus:["A"],from_lift:"",from_bus:""},m:[["r","events",0]]},{l:11,say:"`B` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","B"],bus:["A","B"]},m:[["r","events",1]]},{l:13,say:"The door of the lift opens. `B` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A"],from_lift:"B"},m:[["r","events",2]],k:1},{l:14,say:"A bus comes. `A` is in front and gets on: nobody has waited longer.",v:{bus:["B"],from_bus:"A"},k:2},{l:11,say:"`C` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","C"],bus:["B","C"]},m:[["r","events",3]]},{l:11,say:"`D` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","C","D"],bus:["B","C","D"]},m:[["r","events",4]]},{l:13,say:"The door of the lift opens. `D` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A","C"],from_lift:"BD"},m:[["r","events",5]],k:3},{l:14,say:"A bus comes. `B` is in front and gets on: nobody has waited longer.",v:{bus:["C","D"],from_bus:"AB"},k:4},{l:13,say:"The door of the lift opens. `C` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A"],from_lift:"BDC"},m:[["r","events",6]],k:5},{l:14,say:"A bus comes. `C` is in front and gets on: nobody has waited longer.",v:{bus:["D"],from_bus:"ABC"},k:6},{l:11,say:"`E` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","E"],bus:["D","E"]},m:[["r","events",7]]},{l:13,say:"The door of the lift opens. `E` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A"],from_lift:"BDCE"},m:[["r","events",8]],k:7},{l:14,say:"A bus comes. `D` is in front and gets on: nobody has waited longer.",v:{bus:["E"],from_bus:"ABCD"},k:8},{l:13,say:"The door of the lift opens. `A` stands right beside it and gets out: the last one left.",ran:[8,9,12,13],v:{lift:[],from_lift:"BDCEA"},m:[["r","events",9]],k:9},{l:14,say:"A bus comes. `E` is in front and gets on: the last one left.",v:{bus:[],from_bus:"ABCDE"},k:10},{l:15,say:"Out of the lift: B, D, C, E and A. Onto the bus: A, B, C, D and E, exactly as they came.",ran:[8,15],ret:["BDCEA","ABCDE"]}],count:10,whole:17},{name:"All come, then all go",args:["ABCD----"],answer:["DCBA","ABCD"],error:null,steps:[{l:4,say:"The same people come to a narrow lift and to a bus stop. At every dash, one of them may leave.",v:{events:"ABCD----"}},{l:11,say:"`A` comes. Nobody else is there.",ran:[5,6,7,8,9,10,11],v:{lift:["A"],bus:["A"],from_lift:"",from_bus:""},m:[["r","events",0]]},{l:11,say:"`B` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","B"],bus:["A","B"]},m:[["r","events",1]]},{l:11,say:"`C` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","B","C"],bus:["A","B","C"]},m:[["r","events",2]]},{l:11,say:"`D` comes, and stands behind the others at both.",ran:[8,9,10,11],v:{lift:["A","B","C","D"],bus:["A","B","C","D"]},m:[["r","events",3]]},{l:13,say:"The door of the lift opens. `D` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A","B","C"],from_lift:"D"},m:[["r","events",4]],k:1},{l:14,say:"A bus comes. `A` is in front and gets on: nobody has waited longer.",v:{bus:["B","C","D"],from_bus:"A"},k:2},{l:13,say:"The door of the lift opens. `C` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A","B"],from_lift:"DC"},m:[["r","events",5]],k:3},{l:14,say:"A bus comes. `B` is in front and gets on: nobody has waited longer.",v:{bus:["C","D"],from_bus:"AB"},k:4},{l:13,say:"The door of the lift opens. `B` stands right beside it and gets out: nobody came later.",ran:[8,9,12,13],v:{lift:["A"],from_lift:"DCB"},m:[["r","events",6]],k:5},{l:14,say:"A bus comes. `C` is in front and gets on: nobody has waited longer.",v:{bus:["D"],from_bus:"ABC"},k:6},{l:13,say:"The door of the lift opens. `A` stands right beside it and gets out: the last one left.",ran:[8,9,12,13],v:{lift:[],from_lift:"DCBA"},m:[["r","events",7]],k:7},{l:14,say:"A bus comes. `D` is in front and gets on: the last one left.",v:{bus:[],from_bus:"ABCD"},k:8},{l:15,say:"Out of the lift: D, C, B and A. Onto the bus: A, B, C and D, exactly as they came.",ran:[8,15],ret:["DCBA","ABCD"]}],count:8,whole:14},{name:"One after the other",args:["A-B-C-"],answer:["ABC","ABC"],error:null,steps:[{l:4,say:"The same people come to a narrow lift and to a bus stop. At every dash, one of them may leave.",v:{events:"A-B-C-"}},{l:11,say:"`A` comes. Nobody else is there.",ran:[5,6,7,8,9,10,11],v:{lift:["A"],bus:["A"],from_lift:"",from_bus:""},m:[["r","events",0]]},{l:13,say:"The door of the lift opens. `A` stands right beside it and gets out: the last one left.",ran:[8,9,12,13],v:{lift:[],from_lift:"A"},m:[["r","events",1]],k:1},{l:14,say:"A bus comes. `A` is in front and gets on: the last one left.",v:{bus:[],from_bus:"A"},k:2},{l:11,say:"`B` comes. Nobody else is there.",ran:[8,9,10,11],v:{lift:["B"],bus:["B"]},m:[["r","events",2]]},{l:13,say:"The door of the lift opens. `B` stands right beside it and gets out: the last one left.",ran:[8,9,12,13],v:{lift:[],from_lift:"AB"},m:[["r","events",3]],k:3},{l:14,say:"A bus comes. `B` is in front and gets on: the last one left.",v:{bus:[],from_bus:"AB"},k:4},{l:11,say:"`C` comes. Nobody else is there.",ran:[8,9,10,11],v:{lift:["C"],bus:["C"]},m:[["r","events",4]]},{l:13,say:"The door of the lift opens. `C` stands right beside it and gets out: the last one left.",ran:[8,9,12,13],v:{lift:[],from_lift:"ABC"},m:[["r","events",5]],k:5},{l:14,say:"A bus comes. `C` is in front and gets on: the last one left.",v:{bus:[],from_bus:"ABC"},k:6},{l:15,say:"Out of the lift: A, B and C. Onto the bus: A, B and C, exactly as they came.",ran:[8,15],ret:["ABC","ABC"]}],count:6,whole:11}],f={made:e,code:t,notes:s,counted:o,said:n,stub:a,params:r,source:l,runs:i};export{t as code,o as counted,f as default,e as made,s as notes,r as params,i as runs,n as said,l as source,a as stub};
