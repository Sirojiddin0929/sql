let express=require("express")
let fs=require("fs")
let path=require("path")
let cors=require("cors")

let dataPath=path.join(__dirname,"data.json")

let app=express()
let PORT=3000

app.use(cors())
app.use(express.json())

function readData(){
    if(!fs.existsSync(dataPath)){
        fs.writeFileSync(dataPath,"[]")

    }
    let data=fs.readFileSync(dataPath,"utf-8")
    return JSON.parse(data)
}

function writeData(data){
    fs.writeFileSync(dataPath,JSON.stringify(data,null,2))
}

app.get("/expenses",(req,res)=>{
    let expenses=readData()
    res.json(expenses)
})

app.post("/expenses",(req,res)=>{
    let expenses=readData()
    let newExpense={id:Date.now(),...req.body}
    expenses.push(newExpense)
    writeData(expenses)
    res.json(newExpense)
})
app.put("/expenses/:id",(req,res)=>{
    let expenses=readData()
    let id=parseInt(req.params.id)
    let index=expenses.findIndex((i)=>i.id===id)

    if(index===-1){
        res.status(404).json({message:'Not found'})
    }
    expenses[index]={id,...req.body}
    writeData(expenses)
    res.json(expenses[index])
})

app.delete("/expenses/:id",(req,res)=>{
    let expenses=readData()
    let id=parseInt(req.params.id)
    expenses=expenses.filter((x)=>x.id !==id)
    writeData(expenses)
    res.json({message:'The element is deleted'})

})

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})



