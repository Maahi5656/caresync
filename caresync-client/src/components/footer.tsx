import Link from 'next/link'

const Footer = () => {
    return (
        <footer className="site-footer pt-14 pb-8">
            <div className="container grid gap-10 md:grid-cols-4">
                <div className="md:col-span-2">
                    <a href="index.html" className="text-2xl font-extrabold text-white">✚ CareSync</a>
                    <p className="mt-4 max-w-sm text-sm leading-7 text-blue-100/75">Better care. Clearer choices. Your health journey, connected with trusted medical professionals.</p>
                </div>
                <div>
                    <h3 className="font-bold text-white">Quick Links</h3>
                    <div className="mt-4 grid gap-3 text-sm text-blue-100/75">
                        <Link href="/">Home</Link>
                        <Link href="/about">About Us</Link>
                        <Link href="/doctor">Find Doctors</Link>
                        <Link href="/contact">Contact</Link>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-white">Get in touch</h3>
                    <div className="mt-4 space-y-3 text-sm text-blue-100/75"><p>☎ +880 1234 567890</p>
                        <p>✉ support@caresync.com</p>
                        <p>⌖ Dhaka, Bangladesh</p>
                    </div>
                </div>
            </div>
            <div className="container mt-12 border-t border-white/15 pt-6 flex flex-col gap-3 sm:flex-row sm:justify-between text-xs text-blue-100/60">
                <span>© 2026 CareSync. All rights reserved.</span>
                <span>Privacy Policy　 ·　 Terms of Service</span>
            </div>
        </footer>
    );
};

export default Footer;