import type { Metadata } from "next";

export const metadata : Metadata = {
    title: 'SEO Pricing title',
    description: 'SEO Pricing description',
    keywords: ['Pricing page', 'info']
}

export default function PricingPage(){
    return(
        <>
        <span className="text-7xl">Pricing Page</span>
        </>
    )
}