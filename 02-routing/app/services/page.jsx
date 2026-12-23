import React from 'react'
import Link from "next/link"
function Services() {
    return (
        <>

            <nav>
                <h1>Services of Our agency</h1>    
            </nav>

            <p>
                <Link href= "/services/web-dev"> Web Services</Link>
            </p>
            <p>
                <Link href= "/services/app-web"> App Services</Link>
            </p>
           
        </>


    )
}

export default Services