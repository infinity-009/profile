const r="67830bf304f6",e=`def fill(numbers: list[int]) -> int:
    drawers = [[] for _ in range(4)]
    held = 0
    for number in numbers:
        if held == len(drawers):
            packed = [n for drawer in drawers for n in drawer]
            drawers = [[] for _ in range(2 * len(drawers))]
            for n in packed:
                drawers[n % len(drawers)].append(n)
        drawers[number % len(drawers)].append(number)
        held += 1
    return len(drawers)`,s=[[6,"As many things as drawers: from now on they would lie on top of each other more and more often."],[9,"Dividing by 8 leaves something else over than dividing by 4. So everything has to be sorted in anew."]],a=[9,10],n=[1,6,9,10,12],o=`def fill(numbers: list[int]) -> int:
    """SAY"""
    # your code here
`,d=["numbers"],t=[{args:[[5,12,3,9,17,30]],answer:8,error:null,steps:[{l:1,say:"6 numbers want a drawer, and there are only 4 drawers. What is left over after dividing by the number of drawers says which one."},{l:10,say:"5 % 4 is 1, so 5 goes into drawer 1.",ran:[2,3,4,5,10],v:{drawers:[[],[5],[],[]],number:5},m:[["r","drawers",1]],k:1},{l:10,say:"12 % 4 is 0, so 12 goes into drawer 0.",ran:[11,4,5,10],v:{drawers:[[12],[5],[],[]],number:12},m:[["r","drawers",0]],k:2},{l:10,say:"3 % 4 is 3, so 3 goes into drawer 3.",ran:[11,4,5,10],v:{drawers:[[12],[5],[],[3]],number:3},m:[["r","drawers",3]],k:3},{l:10,say:"9 % 4 is 1, so 9 goes into drawer 1. Somebody is there already, and that is allowed.",ran:[11,4,5,10],v:{drawers:[[12],[5,9],[],[3]],number:9},m:[["r","drawers",1]],k:4},{l:6,say:"4 things in 4 drawers. That is getting crowded, so stop and make twice as many.",ran:[11,4,5,6],v:{number:17}},{l:9,say:"12 % 8 is 4. Before, it was 0.",ran:[7,8,9],v:{drawers:[[],[],[],[],[12],[],[],[]]},m:[["r","drawers",4]],k:5},{l:9,say:"5 % 8 is 5. Before, it was 1.",ran:[8,9],v:{drawers:[[],[],[],[],[12],[5],[],[]]},m:[["r","drawers",5]],k:6},{l:9,say:"9 % 8 is 1. That is the same as before.",ran:[8,9],v:{drawers:[[],[9],[],[],[12],[5],[],[]]},m:[["r","drawers",1]],k:7},{l:9,say:"3 % 8 is 3. That is the same as before.",ran:[8,9],v:{drawers:[[],[9],[],[3],[12],[5],[],[]]},m:[["r","drawers",3]],k:8},{l:10,say:"17 % 8 is 1, so 17 goes into drawer 1. Somebody is there already, and that is allowed.",ran:[8,10],v:{drawers:[[],[9,17],[],[3],[12],[5],[],[]]},m:[["r","drawers",1]],k:9},{l:10,say:"30 % 8 is 6, so 30 goes into drawer 6.",ran:[11,4,5,10],v:{drawers:[[],[9,17],[],[3],[12],[5],[30],[]],number:30},m:[["r","drawers",6]],k:10},{l:12,say:"6 numbers in 8 drawers. A look into one of them is still about one step.",ran:[11,4,12],ret:8}],count:10,whole:13}],i={made:r,code:e,notes:s,counted:a,said:n,stub:o,params:d,runs:t};export{e as code,a as counted,i as default,r as made,s as notes,d as params,t as runs,n as said,o as stub};
