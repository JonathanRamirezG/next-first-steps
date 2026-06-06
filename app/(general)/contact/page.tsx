import type { Metadata } from "next";
 
export const metadata : Metadata = {
    title: 'SEO contact title',
    description: 'SEO contact description',
    keywords: ['Contact page', 'info']
}

export default function ContactPage(){
    return (
        <>
        <span className="text-7xl">Contact Page</span>
        </>
    )
}