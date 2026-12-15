export const metadata = {
    title: "GoCart. - Privacy Policy",
    description: "GoCart privacy policy",
};

export default function PrivacyPage() {
    const sections = [
        { title: 'What we collect', text: 'We store the details you give us to place and deliver orders: your name, contact information, delivery addresses and order history. This demo build keeps everything in your browser — nothing is sent to a server.' },
        { title: 'How we use it', text: 'Your details are used to process orders, show your order history, and let stores you bought from fulfil your delivery. We do not sell personal data to anyone.' },
        { title: 'Payments', text: 'Checkout in this build runs in Stripe test mode with test cards only. No real payment data is collected or stored.' },
        { title: 'Your choices', text: 'You can log out any time from the navbar. Clearing your browser data removes every trace of your GoCart session.' },
    ];

    return (
        <div className='mx-6 mb-24'>
            <div className='max-w-3xl mx-auto my-14'>
                <h1 className='text-3xl font-semibold text-slate-800'>Privacy <span className='text-green-600'>Policy</span></h1>
                <p className='text-sm text-slate-500 mt-3'>Last updated: December 2026</p>
                <div className='flex flex-col gap-8 mt-10 text-sm text-slate-600'>
                    {sections.map((section) => (
                        <section key={section.title}>
                            <h2 className='text-lg font-semibold text-slate-800'>{section.title}</h2>
                            <p className='mt-2 leading-6'>{section.text}</p>
                        </section>
                    ))}
                </div>
            </div>
        </div>
    )
}
