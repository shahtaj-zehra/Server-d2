const express = require("express")
const app =express()//express ko call krna means server instance create krna

app.get('/',(req,res)=>{
    res.send("hello world")
})
app.get('/about',(req,res)=>{
    res.send("About Page")
})
app.get('/service',(req,res)=>{
    res.send("Service Page")
})


app.listen(3000)//ye server ko actually start krta hai