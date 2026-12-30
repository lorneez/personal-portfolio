import { useState, type FormEvent } from 'react'

export default function ContactForm(){
  const [status,setStatus]=useState<'idle'|'sending'|'sent'|'error'>('idle')
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault()
    if(status==='sending') return
    const form=e.currentTarget
    const data=new FormData(form)
    if(String(data.get('name')??'').trim().length<2 || String(data.get('message')??'').trim().length<10){setStatus('error');return}
    data.append('_subject','New message from lornezhang.me')
    setStatus('sending')
    try{
      const response=await fetch('https://formspree.io/f/xkognqeg',{method:'POST',body:data,headers:{Accept:'application/json'}})
      if(!response.ok)throw new Error('Send failed')
      form.reset();setStatus('sent')
    }catch{setStatus('error')}
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-fields"><label>Name<input name="name" placeholder="Your name" autoComplete="name" required minLength={2} maxLength={100}/></label><label>Email<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254}/></label></div>
    <label>Message<textarea name="message" placeholder="What's on your mind?" rows={5} required minLength={10} maxLength={2000}/></label>
    <div className="contact-actions"><button type="submit" className="button primary" disabled={status==='sending'}>{status==='sending'?'Sending…':'Send message ↗'}</button><span role="status">{status==='sent'?'Message sent. Thank you!':status==='error'?'Unable to send. Check your message and try again.':''}</span></div>
  </form>
}
