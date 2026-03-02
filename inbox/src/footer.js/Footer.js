import React from 'react'
import "./Footer.css"

const FooterPage = () => {
    return (
        <div className='main'>
            <div className=' onee col-4'>
                <h5 className='first'><span className='newtwo'>Published by</span>
                    <span className='newone'> The Beautiful Truth.</span></h5>
                <p className='key'>We help organisations build trust, uncover
                    meaning and spark imagination; we are dedicated
                    to building new narratives of what business can and
                    should be about.</p>
                <button className='bt'>LEARN MORE</button>
                <p className='low'>© The Beautiful Truth 2025
                    Site Credits</p>
            </div>


            <div className=' two col-4'>
                <h5 className='first'>NEVER MISS A STORY</h5>
                <p>
                    Register for free today for weekly curated emails on purposeful life, work and leadership.
                </p>
                <button className='bt1'>REGISTER</button>
                <br />
                <br />
                <a className='logo'><svg xmlns="http://www.w3.org/2000/svg" width="30" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-linkedin-icon lucide-linkedin "><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg></a>
                <a className='logo'><svg xmlns="http://www.w3.org/2000/svg" width="50" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-twitter-icon lucide-twitter"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg></a>
                <a className='logo'><svg xmlns="http://www.w3.org/2000/svg" width="50" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram-icon lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg></a>
            </div>


            <div className=' three col-4'>
                <h5 className='first'>SPEAK WITH OUR TEAMS</h5>
                <p>
                    Find out more about what we do, how we think and how we can help you.
                </p>
                <button className='bt2'>MEDIA PARK 2025</button>
            </div>


        </div>
    )
}

export default FooterPage