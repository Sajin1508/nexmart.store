import express from 'express'

const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/users',(req,res)=>{
    res.send({"message":"Users api working"});
})


app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})