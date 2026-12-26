'use client';
import {useState} from 'react';
import {Field,Fields,PrimaryAction} from '../Layout';
export default function ContactForm(){
 const [email,E]=useState(''),[message,M]=useState(''),[status,S]=useState('');
 return <form data-shipsite-contact="true" onSubmit={async e=>{e.preventDefault();S('Sending…');try{const r=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,message})});if(!r.ok||!(await r.json()).ok)throw Error();S('Message stored. Thank you.');M('');E('')}catch{S('Message not stored. Please try again later.')}}}>
 <Fields><Field label="Reply email" htmlFor="email"><input required type="email" name="email" id="email" value={email} onChange={e=>E(e.target.value)}/></Field><Field label="Message" htmlFor="message"><textarea rows={6} required maxLength={5000} name="message" id="message" value={message} onChange={e=>M(e.target.value)}/></Field></Fields>
 <p>Your email and message are kept indefinitely unless deleted. <a href="/privacy/"><u>Privacy Policy</u></a></p>
 <PrimaryAction type="submit" disabled={!email.trim()||!message.trim()||status==='Sending…'}>{status==='Sending…'?status:'Send message'}</PrimaryAction><p data-shipsite-status="true" role="status" aria-live="polite">{status}</p></form>
}
