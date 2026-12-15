'use client'
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function ContactPage() {

    const [message, setMessage] = useState({ name: '', email: '', subject: '', message: '' })

    const handleChange = (e) => {
        setMessage({ ...message, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        await new Promise((resolve) => setTimeout(resolve, 600))
        setMessage({ name: '', email: '', subject: '', message: '' })
        toast.success('Message sent — our team will reply within 24 hours.')
    }

    return (
        <div className='mx-6 mb-24'>
            <div className='max-w-5xl mx-auto my-14 grid md:grid-cols-2 gap-12'>
                <div>
                    <h1 className='text-3xl sm:text-4xl font-semibold text-slate-800'>Talk to <span className='text-green-600'>us</span></h1>
                    <p className='text-sm text-slate-500 mt-4 leading-6'>
                        Questions about an order, a store application, or selling on GoCart? Write to us and a human will get back to you.
                    </p>
                    <div className='flex flex-col gap-4 text-sm text-slate-600 mt-8'>
                        <p className='flex items-center gap-3'><MailIcon aria-hidden="true" size={18} className='text-slate-400' /> support@gocart.example</p>
                        <p className='flex items-center gap-3'><PhoneIcon aria-hidden="true" size={18} className='text-slate-400' /> +91 90000 00000 (9am – 9pm IST)</p>
                        <p className='flex items-center gap-3'><MapPinIcon aria-hidden="true" size={18} className='text-slate-400' /> 5th Floor, Orion Tech Park, Bengaluru 560102</p>
                    </div>
                </div>

                <form onSubmit={(e) => toast.promise(handleSubmit(e), { loading: 'Sending message…' })} className='border border-slate-200 rounded-xl p-7 flex flex-col gap-4 text-sm'>
                    <label htmlFor="contact-name" className='flex flex-col gap-1 text-slate-600'>
                        Name
                        <input id="contact-name" name="name" onChange={handleChange} value={message.name} type="text" placeholder="Enter your name" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                    </label>
                    <label htmlFor="contact-email" className='flex flex-col gap-1 text-slate-600'>
                        Email
                        <input id="contact-email" name="email" onChange={handleChange} value={message.email} type="email" placeholder="you@example.com" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                    </label>
                    <label htmlFor="contact-subject" className='flex flex-col gap-1 text-slate-600'>
                        Subject
                        <input id="contact-subject" name="subject" onChange={handleChange} value={message.subject} type="text" placeholder="What is this about?" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200" />
                    </label>
                    <label htmlFor="contact-message" className='flex flex-col gap-1 text-slate-600'>
                        Message
                        <textarea id="contact-message" name="message" onChange={handleChange} value={message.message} rows={5} placeholder="Tell us more…" required className="border border-slate-200 rounded p-2 px-4 outline-none focus:ring-2 focus:ring-green-200 resize-none" />
                    </label>
                    <button type="submit" className="bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-md transition">Send message</button>
                </form>
            </div>
        </div>
    )
}
