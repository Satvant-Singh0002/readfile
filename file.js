const http=require('http');
const fs=require('fs');
const server=http.createServer((req,res)=>{

     if(req.url=='/'){
        fs.readFile('formValues.txt',(err,data)=>{
            res.setHeader('Content-Type','text/html');
            let values='';
             if(!err){
                values=data.toString();
             }
       
       
       res.end(`
        <h2>data</h2>
        <pre>${values}</pre>
        <form action="/message" method="POST">
         <label>Name:</label>
         <input type="text" name="username">
         <button type="submit">Add</button>
        </form>
        `)
         })
     }else {
        if(req.url==='/message' && req.method==='POST'){
            res.setHeader('Content-Type','text/html');
            let body=[];
            req.on('data',(chunk)=>{
                body.push(chunk);
            })
            req.on('end',()=>{
                const buffer=Buffer.concat(body);
                const value=buffer.toString().split('=')[1];
                console.log(value);
                fs.writeFile('formValues.txt',value,(err)=>{
                    res.statusCode=302;//redirecting to home page
                    res.setHeader('Location','/');
                    res.end();
                })
            
            });
        }
     }

})
const port = 5000;
server.listen(port,()=>{
    console.log("server is listeninng");
})