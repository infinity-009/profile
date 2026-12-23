const t="d3192feb0b34",r=`def block(grid: list, top: int, left: int, low: int,
          right: int) -> int:
    rows, cols = len(grid), len(grid[0])
    t = [[0] * (cols + 1) for _ in range(rows + 1)]
    for r in range(rows):
        for c in range(cols):
            t[r + 1][c + 1] = (grid[r][c] + t[r][c + 1]
                               + t[r + 1][c] - t[r][c])
    total = t[low + 1][right + 1]
    total -= t[top][right + 1]
    total -= t[low + 1][left]
    total += t[top][left]
    return total`,o=[[4,"One row and one column more than the grid, full of 0, for whatever begins at the edge."],[7,"t[r + 1][c + 1] is the sum of everything from the top left corner to here. The piece that is in both neighbours is taken away once."]],e=[9,10,11,12],n=[1,9,10,11,12],i=`def block(grid: list, top: int, left: int, low: int,
          right: int) -> int:
    """SAY"""
    # your code here
`,a=["grid","top","left","low","right"],l=[{args:[[[2,1,3,4,1],[5,2,1,1,3],[1,4,2,6,2],[3,1,5,2,4]],1,2,2,3],answer:10,error:null,steps:[{l:1,say:"What do the numbers in rows 1 to 2, columns 2 to 3, add up to? The totals were written once, before anybody asked.",v:{grid:[[2,1,3,4,1],[5,2,1,1,3],[1,4,2,6,2],[3,1,5,2,4]],top:1,left:2,low:2,right:3}},{l:9,say:"Take everything from the top left corner to the last number of the block: 32. That is too much.",ran:[7,6,5,6,7,6,7,6,7,6,7,6,7,6,5,6,7,6,7,6,7,6,7,6,7,6,5,6,7,6,7,6,7,6,7,6,7,6,5,9],v:{total:32},m:[["r","grid",0],["r","grid",0,0],["r","grid",0,1],["r","grid",0,2],["r","grid",0,3],["r","grid",0,4],["r","grid",1,0],["r","grid",1,1],["r","grid",1,2],["r","grid",1,3],["r","grid",1,4],["r","grid",2,0],["r","grid",2,1],["r","grid",2,2],["r","grid",2,3],["r","grid",2,4],["r","grid",3,0],["r","grid",3,1],["r","grid",3,2],["r","grid",3,3],["r","grid",3,4]],k:1},{l:10,say:"Take away all that stands above the block, 10. Now 22.",v:{total:22},k:2},{l:11,say:"Take away all that stands to its left, 15. Now 7. But the corner was in both, so it has gone twice.",v:{total:7},k:3},{l:12,say:"Give the corner back once, 3. The block adds up to 10.",v:{total:10},k:4}],count:4,whole:5}],s={made:t,code:r,notes:o,counted:e,said:n,stub:i,params:a,runs:l};export{r as code,e as counted,s as default,t as made,o as notes,a as params,l as runs,n as said,i as stub};
