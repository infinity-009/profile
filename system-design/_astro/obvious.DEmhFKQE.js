const s="ebedb8d83bb7",e=`def power(x: float, n: int) -> float:
    if n < 0:
        x, n = 1 / x, -n
    result = 1
    for _ in range(n):
        result *= x
    return result`,a=[],n=[6],t=[1,6,7],r=`def power(x: float, n: int) -> float:
    """SAY"""
    # your code here
`,l=["x","n"],i=[{args:[3,13],answer:1594323,error:null,steps:[{l:1,say:"13 tiles, and on each one stands 3. Multiply them into the result, one after the other.",v:{x:3,n:13}},{l:6,say:"Times 3. The result is 3.",ran:[2,4,5,6],v:{result:3},k:1},{l:6,say:"Times 3 again. The result is 9.",ran:[5,6],v:{result:9},k:2},{l:6,say:"Times 3 again. The result is 27.",ran:[5,6],v:{result:27},k:3},{l:6,say:"Times 3 again. The result is 81.",ran:[5,6],v:{result:81},k:4},{l:6,say:"Times 3 again. The result is 243.",ran:[5,6],v:{result:243},k:5},{l:6,say:"Times 3 again. The result is 729.",ran:[5,6],v:{result:729},k:6},{l:6,say:"Times 3 again. The result is 2,187.",ran:[5,6],v:{result:2187},k:7},{l:6,say:"Times 3 again. The result is 6,561.",ran:[5,6],v:{result:6561},k:8},{l:6,say:"Times 3 again. The result is 19,683.",ran:[5,6],v:{result:19683},k:9},{l:6,say:"Times 3 again. The result is 59,049.",ran:[5,6],v:{result:59049},k:10},{l:6,say:"Times 3 again. The result is 177,147.",ran:[5,6],v:{result:177147},k:11},{l:6,say:"Times 3 again. The result is 531,441.",ran:[5,6],v:{result:531441},k:12},{l:6,say:"Times 3 again. The result is 1,594,323.",ran:[5,6],v:{result:1594323},k:13},{l:7,say:"All tiles have been used. The result is 1,594,323.",ran:[5,7],ret:1594323}],count:13,whole:15}],u={made:s,code:e,notes:a,counted:n,said:t,stub:r,params:l,runs:i};export{e as code,n as counted,u as default,s as made,a as notes,l as params,i as runs,t as said,r as stub};
