const {Telegraf}= require('telegraf')
let dotenv=require('dotenv')
dotenv.config()
let bot=new Telegraf(process.env.TOKEN)
bot.start((ctx)=>{
    ctx.reply('Hi there,I am a SECE counsellor bot')
})
bot. command('location',(ctx)=>{
    ctx.replyWithLocation(10.8269 ,77.0603  )

})

bot.launch();
console.log("bot started")
