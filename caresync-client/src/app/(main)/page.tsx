"use client"

import Image from "next/image";
import Link from 'next/link'

import Banner from "@/components/homepage/Banner";
import Specialists from "@/components/homepage/Specialists";
import AboutUs from "@/components/homepage/AboutUs";
import Steps from "@/components/homepage/Steps";

export default function Home() {
    return (
        <>
            <Banner />
            <Specialists />
            <AboutUs />
            <Steps />
        </>
    );
}
