const {BrevoClient}=require('@getbrevo/brevo')

const client= new BrevoClient({
    apiKey:process.env.BREVO
})

const sendEmail=async (content)=>{
try{
const response=await client.transactionalEmails.sendTransacEmail({
    sender:{
        name:'TIBU.ng',
        email:process.env.EMAIL
    },
    to:[{
       name:content.name,
       email:content.email
    }],
    subject:'Tibu.ng',
    htmlContent:content.htmlContent
})

console.log('email sent successfully',response.messageId)
}catch(e){
    console.log(e.message)
}
}

module.exports={sendEmail}