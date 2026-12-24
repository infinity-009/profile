const o="bdfe1141c5ad",e=`def who_goes_next(events: str) -> list[str]:
    book = []
    out_of_lift, on_the_bus = set(), set()
    from_lift, from_bus = '', ''
    for event in events:
        if event != '-':
            book.append(event)
        elif len(out_of_lift) < len(book):
            newest = oldest = None
            for place in range(len(book)):
                name = book[place]
                if place not in out_of_lift:
                    newest = place, name
                if place not in on_the_bus and oldest is None:
                    oldest = place, name
            out_of_lift.add(newest[0])
            on_the_bus.add(oldest[0])
            from_lift += newest[1]
            from_bus += oldest[1]
    return [from_lift, from_bus]`,t=[[3,"The places in the book that are crossed out, for the lift and for the bus."]],n=[11],s=[1,7,19,20],a=`def who_goes_next(events: str) -> list[str]:
    """SAY"""
    # your code here
`,r=["events"],i=[{args:["AB-CD--E--"],answer:["BDCEA","ABCDE"],error:null,steps:[{l:1,say:"The same people come to a lift and to a bus stop. This time somebody keeps a book, and nobody has to stand in a line."},{l:7,say:"`A` comes. Write it into the book, at place 0.",ran:[2,3,4,5,6,7],v:{book:["A"],from_lift:"",from_bus:""}},{l:7,say:"`B` comes. Write it into the book, at place 1.",ran:[5,6,7],v:{book:["A","B"]}},{l:19,say:"Who is next? Read the whole book, 2 names. The newest one in the lift is `B`, and the oldest at the bus stop is `A`.",ran:[5,6,8,9,10,11,12,13,14,15,10,11,12,13,14,10,16,17,18,19],v:{from_lift:"B",from_bus:"A"},m:[["r","book",0],["r","book",1]],k:2},{l:7,say:"`C` comes. Write it into the book, at place 2.",ran:[5,6,7],v:{book:["A","B","C"]}},{l:7,say:"`D` comes. Write it into the book, at place 3.",ran:[5,6,7],v:{book:["A","B","C","D"]}},{l:19,say:"Who is next? Read the whole book, 4 names. The newest one in the lift is `D`, and the oldest at the bus stop is `B`.",ran:[5,6,8,9,10,11,12,13,14,10,11,12,14,15,10,11,12,13,14,10,11,12,13,14,10,16,17,18,19],v:{from_lift:"BD",from_bus:"AB"},m:[["r","book",0],["r","book",1],["r","book",2],["r","book",3]],k:6},{l:19,say:"Who is next? Read the whole book, 4 names. The newest one in the lift is `C`, and the oldest at the bus stop is `C`.",ran:[5,6,8,9,10,11,12,13,14,10,11,12,14,10,11,12,13,14,15,10,11,12,14,10,16,17,18,19],v:{from_lift:"BDC",from_bus:"ABC"},m:[["r","book",0],["r","book",1],["r","book",2],["r","book",3]],k:10},{l:7,say:"`E` comes. Write it into the book, at place 4.",ran:[5,6,7],v:{book:["A","B","C","D","E"]}},{l:19,say:"Who is next? Read the whole book, 5 names. The newest one in the lift is `E`, and the oldest at the bus stop is `D`.",ran:[5,6,8,9,10,11,12,13,14,10,11,12,14,10,11,12,14,10,11,12,14,15,10,11,12,13,14,10,16,17,18,19],v:{from_lift:"BDCE",from_bus:"ABCD"},m:[["r","book",0],["r","book",1],["r","book",2],["r","book",3],["r","book",4]],k:15},{l:19,say:"Who is next? Read the whole book, 5 names. The newest one in the lift is `A`, and the oldest at the bus stop is `E`.",ran:[5,6,8,9,10,11,12,13,14,10,11,12,14,10,11,12,14,10,11,12,14,10,11,12,14,15,10,16,17,18,19],v:{from_lift:"BDCEA",from_bus:"ABCDE"},m:[["r","book",0],["r","book",1],["r","book",2],["r","book",3],["r","book",4]],k:20},{l:20,say:"Out of the lift: B, D, C, E and A. Onto the bus: A, B, C, D and E.",ran:[5,20],ret:["BDCEA","ABCDE"]}],count:20,whole:12}],l={made:o,code:e,notes:t,counted:n,said:s,stub:a,params:r,runs:i};export{e as code,n as counted,l as default,o as made,t as notes,r as params,i as runs,s as said,a as stub};
